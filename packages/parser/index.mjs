import { lookup } from "@fox-dive/fingerprints";
const enc = new TextEncoder(),
	dec = new TextDecoder();
export async function engine(bytes, db, signals, legacy) {
	const {
		instance: { exports: w },
	} = await WebAssembly.instantiate(bytes, {});
	const index = lookup(db);
	const family = new Set(signals);
	return (chunks, evidence) => {
		const start = performance.now();
		let store = false;
		w.reset();
		for (const src of chunks) {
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
		const hashes = legacy ? data.functions : data;
		// The registry returns technology labels and two non-match evidence
		// flags. Read the names before another WASM call reuses the output buffer.
		const length = legacy ? 0 : w.shape_names();
		const names = legacy
			? []
			: JSON.parse(dec.decode(new Uint8Array(w.memory.buffer, w.output(), length)));
		const memoHint = names.includes("memoHint");
		const svelteEffects = names.includes("svelteEffects");
		const counts = {},
			shapes = legacy
				? store
					? ["Zustand"]
					: []
				: names.filter((name) => name !== "svelteEffects" && name !== "memoHint");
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
