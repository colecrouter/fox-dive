type Match = { name: string; mask: number; vote?: number };

/** Index a packed database without copying its keys. Keep the supplied byte view unchanged for the lifetime of the returned lookup. Mask bits 1 and 2 select base and expanded evidence. */
export function lookup(db: Uint8Array) {
	const view = new DataView(db.buffer, db.byteOffset, db.byteLength);
	const decoder = new TextDecoder();

	// Reserve slot zero as the end of a bucket chain. Even a database made
	// entirely of 12-byte keys would fit in the remaining slots.
	const capacity = Math.floor(db.length / 12) + 1;
	const heads = new Uint32Array(2 ** Math.ceil(Math.log2(capacity)));
	const offsets = new Uint32Array(capacity),
		owners = new Uint32Array(capacity),
		next = new Uint32Array(capacity);
	const groups: (Match & { grouped?: boolean })[] = [];
	// Group IDs are local to one base record. Zero is a valid ID.
	let votes: Uint16Array | undefined;
	let count = 0;

	// Mirror pack() in tools/fingerprints/index.mts. Each record has three
	// tables in fixed order, even when one or more have no keys.
	for (let pos = 0; pos < db.length;) {
		const end = db.indexOf(0, pos);
		if (end <= pos) throw Error("Invalid fingerprint record");
		const name = decoder.decode(db.subarray(pos, end));
		pos = end + 1;
		for (const mask of [3, 1, 2]) {
			const header = view.getUint32(pos, true);
			const width = header >>> 30;
			if (width === 3 || (width && mask !== 1)) throw Error("Invalid fingerprint group width");
			const length = header & 0x3fffffff;
			pos += 4;
			if (pos + length * (12 + width) > db.length) throw Error("Truncated fingerprint table");
			if (!length) continue;

			// Read the parallel ID table without moving the key cursor past it.
			let ids = pos + 12 * length;
			if (width) votes ??= new Uint16Array(capacity);
			const group = groups.push({ name, mask }) - 1;
			for (let i = 0; i < length; i++, pos += 12) {
				const bucket = view.getUint32(pos) & (heads.length - 1);
				offsets[++count] = pos;
				owners[count] = group;
				if (width) {
					const id = width === 1 ? view.getUint8(ids) : view.getUint16(ids, true);
					if (id >= length) throw Error("Invalid fingerprint group ID");
					votes![count] = id;
					ids += width;
				}
				next[count] = heads[bucket];
				heads[bucket] = count;
			}
			if (width) {
				groups[group].grouped = true;
				pos = ids;
			}
		}
	}

	// The prefix locates candidates only. Compare all 96 bits before returning
	// an owner, including when several records share the same key.
	return (hash: string) => {
		const a = parseInt(hash.slice(0, 8), 16);
		let matches: Match[] | undefined;
		for (let i = heads[a & (heads.length - 1)]; i; i = next[i]) {
			const p = offsets[i];
			if (
				view.getUint32(p) === a &&
				view.getUint32(p + 4) === parseInt(hash.slice(8, 16), 16) &&
				view.getUint32(p + 8) === parseInt(hash.slice(16), 16)
			) {
				const record = groups[owners[i]];

				// Head insertion reverses the chain. Restore database order for callers.
				(matches ??= []).unshift(
					record.grouped ? { name: record.name, mask: record.mask, vote: votes![i] } : record,
				);
			}
		}
		return matches;
	};
}
