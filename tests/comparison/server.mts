import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { X509Certificate, createHash } from "node:crypto";
import { createServer } from "node:https";
import { digest } from "../../tools/evaluation/deployments/cohort.mts";

/** Replay the captured bytes under their original origins in a disposable profile. */
export async function replay(
	dir: string,
	prefix: "fox" | "wappalyzer" | "benchmark",
	allowed?: ReadonlySet<string>,
) {
	const cache: Record<string, { sha256: string; type: string; cors: string | null } | null> =
		JSON.parse(readFileSync(join(dir, "cache.json"), "utf8"));
	const hosts = new Set(Object.keys(cache).map((u) => new URL(u).hostname));

	// Preserve original origins, including cross-origin fetch restrictions. Only
	// this temporary browser profile trusts the short-lived replay certificate.

	const key = join(dir, prefix + ".key.pem"),
		cert = join(dir, prefix + ".cert.pem");
	execFileSync(
		"openssl",
		[
			"req",
			"-x509",
			"-newkey",
			"rsa:2048",
			"-nodes",
			"-days",
			"1",
			"-subj",
			"/CN=localhost",
			"-keyout",
			key,
			"-out",
			cert,
		],
		{ stdio: "ignore" },
	);
	const spki = createHash("sha256")
		.update(
			new X509Certificate(readFileSync(cert)).publicKey.export({ format: "der", type: "spki" }),
		)
		.digest("base64");
	const served = new Set<string>();
	const server = createServer({ key: readFileSync(key), cert: readFileSync(cert) }, (req, res) => {
		const url = "https://" + req.headers.host + req.url;
		const asset = (!allowed || allowed.has(url)) && cache[url];
		if (!asset || req.method !== "GET") {
			res.writeHead(404).end();
			return;
		}
		assert.match(asset.sha256, /^[0-9a-f]{64}$/);
		const bytes = readFileSync(join(dir, asset.sha256));
		assert.equal(digest(bytes), asset.sha256);
		if (asset.cors) res.setHeader("Access-Control-Allow-Origin", asset.cors);
		res.setHeader("Content-Type", asset.type);
		served.add(url);
		res.end(bytes);
	});
	await new Promise<void>((ok) => server.listen(0, "127.0.0.1", ok));
	const address = server.address();
	assert(address && typeof address !== "string");
	const mappings = [...hosts]
		.map((h) => "MAP " + h + " 127.0.0.1:" + address.port)
		.concat("MAP * ~NOTFOUND");
	return {
		cache,
		served,
		args: [
			"--no-proxy-server",
			"--disable-quic",
			"--host-resolver-rules=" + mappings.join(","),
			"--ignore-certificate-errors-spki-list=" + spki,
		],
		close() {
			server.close();
			rmSync(key);
			rmSync(cert);
		},
	};
}
