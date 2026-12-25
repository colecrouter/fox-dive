import type { ScanRequest, WorkerReply } from "./messages.mts";
import { engine } from "@fox-dive/parser";
import { inspect } from "@fox-dive/engine";

const reply = (message: WorkerReply) => self.postMessage(message);
const clock = () => performance.now();

async function load(name: string) {
	const r = await fetch(new URL(name, self.location.href));
	if (!r.ok) throw Error("Missing engine resource");
	return new Uint8Array(await r.arrayBuffer());
}

let ready: ReturnType<typeof engine> | undefined;

type AcquiredScript = ScanRequest["scripts"][number] & { bytes?: number };

/** Acquisition annotates the original array so file indexes remain stable even on failure. */
async function acquire(scripts: AcquiredScript[]) {
	const limit = 12 * 1024 * 1024;
	let remaining = 32 * 1024 * 1024,
		next = 0;
	const deadline = clock() + 15000;
	for (const item of scripts)
		if (item.code) {
			item.bytes = new TextEncoder().encode(item.code).length;
			remaining -= item.bytes;
		}

	// Consumers share a scan budget and reserve each script before awaiting I/O.
	async function nextScript() {
		while (next < scripts.length) {
			const item = scripts[next++];
			if (!item.url) continue;
			// Keep HTTP references as page evidence without repeating a potentially
			// sensitive path or query over an unencrypted connection.
			if (!item.url.startsWith("https://")) {
				item.error = "HTTPS required";
				continue;
			}
			if (remaining <= 0) {
				item.error = "Scan size limit";
				continue;
			}
			if (clock() >= deadline) {
				item.error = "Scan time limit";
				continue;
			}
			const controller = new AbortController();
			const timer = setTimeout(() => controller.abort(), Math.min(6000, deadline - clock()));
			try {
				const response = await fetch(item.url, {
					credentials: "omit",
					cache: "force-cache",
					redirect: "error",
					referrerPolicy: "no-referrer",
					signal: controller.signal,
				});
				if (!response.ok || !response.body) {
					item.error = "HTTP " + response.status;
					continue;
				}
				const type = response.headers.get("content-type") || "";
				if (/^(text\/html|application\/(json|xml)|image\/|audio\/|video\/)/i.test(type)) {
					item.error = "Non-script response";
					continue;
				}
				const reader = response.body.getReader(),
					decoder = new TextDecoder();
				let size = 0,
					code = "";
				while (true) {
					const { value, done } = await reader.read();
					if (done) break;

					// Charge bytes as they arrive, including partial downloads that later
					// fail. Only publish code after the stream finishes within budget.
					size += value.length;
					remaining -= value.length;
					if (size > limit || remaining < 0) {
						item.error = size > limit ? "Script size limit" : "Scan size limit";
						break;
					}
					code += decoder.decode(value, { stream: true });
				}
				if (!item.error) {
					item.code = code + decoder.decode();
					item.bytes = size;
				}
			} catch {
				item.error = controller.signal.aborted ? "Timed out" : "Blocked or unavailable";
			} finally {
				clearTimeout(timer);
				controller.abort();
			}
		}
	}
	await Promise.all(Array.from({ length: 6 }, nextScript));
}

/** Downloads and engine startup run concurrently. Acquisition measures the
 * downloads, while analysis starts when both are ready. Their sum can omit
 * cold startup time. Return script metadata only, leaving source in the worker. */
export async function analyze({ data }: MessageEvent<ScanRequest>) {
	const scripts: AcquiredScript[] = data.scripts;

	try {
		const start = clock();
		// Reuse the engine across rescans and overlap initialization with script downloads.
		ready ??= Promise.all([load("engine.wasm"), load("db.bin"), load("signals.json")]).then(
			([wasm, db, signals]) => engine(wasm, db, JSON.parse(new TextDecoder().decode(signals))),
		);
		// Skip the extra rule pass for fast scans. Never parse a partial script or
		// merge provisional findings into the final evidence.
		const preview = setTimeout(() => {
			const findings = inspect(null, [], data.page);
			if (findings.length) reply({ preview: findings });
		}, 300);
		const [scan, acquisition] = await Promise.all([
			ready,
			acquire(scripts).then(() => clock() - start),
		]).finally(() => clearTimeout(preview));

		const acquired = clock();
		reply({ stage: "Analyzing JavaScript" });
		const findings = inspect(scan, scripts, data.page);
		reply({
			findings,
			acquisition,
			analysis: clock() - acquired,
			scripts: scripts.map(({ label, error, bytes }) => ({
				label,
				error,
				bytes: bytes ?? 0,
			})),
		});
	} catch {
		ready = undefined;
		reply({ error: "Analysis failed. Try scanning again." });
	}
}
