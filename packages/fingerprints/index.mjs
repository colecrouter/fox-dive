// Keep the original 12-byte records in place. Each bucket links to offsets
// in the packed database. The full 96 bits must match before emitting a vote.
export function lookup(db) {
	const view = new DataView(db.buffer, db.byteOffset, db.byteLength);
	const decoder = new TextDecoder();
	const capacity = Math.floor(db.length / 12) + 1;
	const heads = new Uint32Array(2 ** Math.ceil(Math.log2(capacity)));
	const offsets = new Uint32Array(capacity),
		owners = new Uint32Array(capacity),
		next = new Uint32Array(capacity);
	const groups = [];
	let count = 0;
	for (let pos = 0; pos < db.length;) {
		const end = db.indexOf(0, pos);
		if (end <= pos) throw Error("Invalid fingerprint record");
		const name = decoder.decode(db.subarray(pos, end));
		pos = end + 1;
		for (const mask of [3, 1, 2]) {
			const length = view.getUint32(pos, true);
			pos += 4;
			if (pos + length * 12 > db.length) throw Error("Truncated fingerprint table");
			if (!length) continue;
			const group = groups.push({ name, mask }) - 1;
			for (let i = 0; i < length; i++, pos += 12) {
				const bucket = view.getUint32(pos) & (heads.length - 1);
				offsets[++count] = pos;
				owners[count] = group;
				next[count] = heads[bucket];
				heads[bucket] = count;
			}
		}
	}
	return (hash) => {
		const a = parseInt(hash.slice(0, 8), 16);
		let matches;
		for (let i = heads[a & (heads.length - 1)]; i; i = next[i]) {
			const p = offsets[i];
			if (
				view.getUint32(p) === a &&
				view.getUint32(p + 4) === parseInt(hash.slice(8, 16), 16) &&
				view.getUint32(p + 8) === parseInt(hash.slice(16), 16)
			) {
				(matches ??= []).unshift(groups[owners[i]]);
			}
		}
		return matches;
	};
}
