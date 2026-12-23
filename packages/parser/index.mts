import { lookup } from "@fox-dive/fingerprints";

const enc = new TextEncoder(),
	dec = new TextDecoder();

/** Create a reusable scanner over one WASM instance. Each call resets its buffers. Copy evidence before another scan reuses the output memory. */
export async function engine(
	bytes: Uint8Array,
	db: Uint8Array,
	signals: readonly string[],
	legacy?: {
		store: (source: string) => boolean;
		structure: (source: string, known: Set<string>) => string[];
	},
) {
	const {
		instance: { exports: wasm },
	} = await WebAssembly.instantiate(bytes as Uint8Array<ArrayBuffer>, {});
	const w = wasm as {
		reset(): void;
		reserve(size: number): number;
		memory: WebAssembly.Memory;
		chunk(size: number): number;
		hashes(): number;
		output(): number;
		candidates(): number;
		finish(full: boolean): number;
		shape_names(): number;
	};
	const index = lookup(db);
	const family = new Set(signals);
	return (
		chunks: string[],
		evidence?: (name: string, hash: string, mask: number, vote?: number) => void,
	) => {
		const start = performance.now();
		let store = false;
		w.reset();
		for (const src of chunks) {
			// Three bytes per UTF-16 code unit bounds UTF-8 output. A surrogate pair
			// uses two units. Create the view after reserve(), which can grow memory.
			const cap = src.length * 3,
				p = w.reserve(cap);
			const { written } = enc.encodeInto(src, new Uint8Array(w.memory.buffer, p, cap));
			if (w.chunk(written)) throw Error("Oxc diagnostic");
			if (legacy && !store) {
				const length = w.candidates();
				if (length) {
					const ranges = JSON.parse(
						dec.decode(new Uint8Array(w.memory.buffer, w.output(), length)),
					);
					for (const [a, b] of ranges) {
						const fn = dec.decode(new Uint8Array(w.memory.buffer, p + a, b - a));
						try {
							store = legacy.store("(" + fn + ")");
						} catch (e) {
							if (!(e instanceof SyntaxError)) throw e;
							store = legacy.store(src);
						}
						if (store) break;
					}
				}
			}
		}

		const parsed = performance.now();
		const len = legacy ? w.finish(true) : w.hashes();
		const data = JSON.parse(dec.decode(new Uint8Array(w.memory.buffer, w.output(), len)));
		const hashes: string[] = legacy ? data.functions : data;
		// The registry returns technology labels and two non-match evidence
		// flags. Read the names before another WASM call reuses the output buffer.
		const length = legacy ? 0 : w.shape_names();
		const names: string[] = legacy
			? []
			: JSON.parse(dec.decode(new Uint8Array(w.memory.buffer, w.output(), length)));
		const memoHint = names.includes("memoHint");
		const svelteEffects = names.includes("svelteEffects");
		const counts: Record<string, [number, number]> = {},
			shapes = legacy
				? store
					? ["Zustand"]
					: []
				: names.filter((name) => name !== "svelteEffects" && name !== "memoHint");

		// Group numbers are local to a package. Collapse build variants within
		// this call, then pass the ID on so inspect() can deduplicate across files.
		const seenVotes = new Map();
		let signalCount = 0;
		for (const hash of hashes) {
			if (family.has(hash)) {
				signalCount++;
				evidence?.("@solidjs/signals", hash, 1);
			}
			for (const { name, mask, vote } of index(hash) ?? []) {
				if (vote !== undefined) {
					let seen = seenVotes.get(name);
					if (!seen) seenVotes.set(name, (seen = new Set()));
					if (seen.has(vote)) continue;
					seen.add(vote);
					evidence?.(name, hash, mask, vote);
				} else evidence?.(name, hash, mask);
				const c = (counts[name] ??= [0, 0]);
				if (mask & 1) c[0]++;
				if (mask & 2) c[1]++;
			}
		}

		// These hits describe this invocation. The page engine uses the evidence
		// callback instead so two files can jointly meet a threshold.
		const exact = Object.keys(counts).filter((k) => counts[k][0] >= 2 || counts[k][1] >= 8);
		if (legacy) {
			const known = new Set(exact);
			for (const src of chunks)
				for (const name of legacy.structure(src, known))
					if (!shapes.includes(name)) shapes.push(name);
		}
		const hits = [...new Set([...exact, ...shapes])].sort();
		return {
			hits,
			shapes,
			svelteEffects,
			memoHint,
			solidReview: !!(!legacy && signalCount >= 8 && memoHint && !hits.includes("Solid")),
			signalCount,
			signals: signalCount >= 8,
			parseMs: parsed - start,
			ms: performance.now() - start,
		};
	};
}
