// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package uuid
 * @version 14.0.3
 * @source https://unpkg.com/uuid@14.0.3/dist/md5.js
 * @license MIT
 */
/** @line 1 */
(function (e) {
	var r = (function (e, r) {
		let t = new Uint32Array(U(r)).fill(0);
		(t.set(e), (t[r >> 5] |= 128 << (r % 32)), (t[t.length - 1] = r), (e = t));
		let n = 0x67452301,
			f = -0x10325477,
			o = -0x67452302,
			a = 0x10325476;
		for (let r = 0; r < e.length; r += 16) {
			let t = n,
				c = f,
				i = o,
				s = a;
			((n = m(n, f, o, a, e[r], 7, -0x28955b88)),
				(a = m(a, n, f, o, e[r + 1], 12, -0x173848aa)),
				(o = m(o, a, n, f, e[r + 2], 17, 0x242070db)),
				(f = m(f, o, a, n, e[r + 3], 22, -0x3e423112)),
				(n = m(n, f, o, a, e[r + 4], 7, -0xa83f051)),
				(a = m(a, n, f, o, e[r + 5], 12, 0x4787c62a)),
				(o = m(o, a, n, f, e[r + 6], 17, -0x57cfb9ed)),
				(f = m(f, o, a, n, e[r + 7], 22, -0x2b96aff)),
				(n = m(n, f, o, a, e[r + 8], 7, 0x698098d8)),
				(a = m(a, n, f, o, e[r + 9], 12, -0x74bb0851)),
				(o = m(o, a, n, f, e[r + 10], 17, -42063)),
				(f = m(f, o, a, n, e[r + 11], 22, -0x76a32842)),
				(n = m(n, f, o, a, e[r + 12], 7, 0x6b901122)),
				(a = m(a, n, f, o, e[r + 13], 12, -0x2678e6d)),
				(o = m(o, a, n, f, e[r + 14], 17, -0x5986bc72)),
				(f = m(f, o, a, n, e[r + 15], 22, 0x49b40821)),
				(n = p(n, f, o, a, e[r + 1], 5, -0x9e1da9e)),
				(a = p(a, n, f, o, e[r + 6], 9, -0x3fbf4cc0)),
				(o = p(o, a, n, f, e[r + 11], 14, 0x265e5a51)),
				(f = p(f, o, a, n, e[r], 20, -0x16493856)),
				(n = p(n, f, o, a, e[r + 5], 5, -0x29d0efa3)),
				(a = p(a, n, f, o, e[r + 10], 9, 0x2441453)),
				(o = p(o, a, n, f, e[r + 15], 14, -0x275e197f)),
				(f = p(f, o, a, n, e[r + 4], 20, -0x182c0438)),
				(n = p(n, f, o, a, e[r + 9], 5, 0x21e1cde6)),
				(a = p(a, n, f, o, e[r + 14], 9, -0x3cc8f82a)),
				(o = p(o, a, n, f, e[r + 3], 14, -0xb2af279)),
				(f = p(f, o, a, n, e[r + 8], 20, 0x455a14ed)),
				(n = p(n, f, o, a, e[r + 13], 5, -0x561c16fb)),
				(a = p(a, n, f, o, e[r + 2], 9, -0x3105c08)),
				(o = p(o, a, n, f, e[r + 7], 14, 0x676f02d9)),
				(f = p(f, o, a, n, e[r + 12], 20, -0x72d5b376)),
				(n = A(n, f, o, a, e[r + 5], 4, -378558)),
				(a = A(a, n, f, o, e[r + 8], 11, -0x788e097f)),
				(o = A(o, a, n, f, e[r + 11], 16, 0x6d9d6122)),
				(f = A(f, o, a, n, e[r + 14], 23, -0x21ac7f4)),
				(n = A(n, f, o, a, e[r + 1], 4, -0x5b4115bc)),
				(a = A(a, n, f, o, e[r + 4], 11, 0x4bdecfa9)),
				(o = A(o, a, n, f, e[r + 7], 16, -0x944b4a0)),
				(f = A(f, o, a, n, e[r + 10], 23, -0x41404390)),
				(n = A(n, f, o, a, e[r + 13], 4, 0x289b7ec6)),
				(a = A(a, n, f, o, e[r], 11, -0x155ed806)),
				(o = A(o, a, n, f, e[r + 3], 16, -0x2b10cf7b)),
				(f = A(f, o, a, n, e[r + 6], 23, 0x4881d05)),
				(n = A(n, f, o, a, e[r + 9], 4, -0x262b2fc7)),
				(a = A(a, n, f, o, e[r + 12], 11, -0x1924661b)),
				(o = A(o, a, n, f, e[r + 15], 16, 0x1fa27cf8)),
				(f = A(f, o, a, n, e[r + 2], 23, -0x3b53a99b)),
				(n = I(n, f, o, a, e[r], 6, -0xbd6ddbc)),
				(a = I(a, n, f, o, e[r + 7], 10, 0x432aff97)),
				(o = I(o, a, n, f, e[r + 14], 15, -0x546bdc59)),
				(f = I(f, o, a, n, e[r + 5], 21, -0x36c5fc7)),
				(n = I(n, f, o, a, e[r + 12], 6, 0x655b59c3)),
				(a = I(a, n, f, o, e[r + 3], 10, -0x70f3336e)),
				(o = I(o, a, n, f, e[r + 10], 15, -1051523)),
				(f = I(f, o, a, n, e[r + 1], 21, -0x7a7ba22f)),
				(n = I(n, f, o, a, e[r + 8], 6, 0x6fa87e4f)),
				(a = I(a, n, f, o, e[r + 15], 10, -0x1d31920)),
				(o = I(o, a, n, f, e[r + 6], 15, -0x5cfebcec)),
				(f = I(f, o, a, n, e[r + 13], 21, 0x4e0811a1)),
				(n = I(n, f, o, a, e[r + 4], 6, -0x8ac817e)),
				(a = I(a, n, f, o, e[r + 11], 10, -0x42c50dcb)),
				(o = I(o, a, n, f, e[r + 2], 15, 0x2ad7d2bb)),
				(f = I(f, o, a, n, e[r + 9], 21, -0x14792c6f)),
				(n = v(n, t)),
				(f = v(f, c)),
				(o = v(o, i)),
				(a = v(a, s)));
		}
		return Uint32Array.of(n, f, o, a);
	})(
		(function (e) {
			if (0 === e.length) return new Uint32Array();
			let r = new Uint32Array(U(8 * e.length)).fill(0);
			for (let t = 0; t < e.length; t++) r[t >> 2] |= (255 & e[t]) << ((t % 4) * 8);
			return r;
		})(e),
		8 * e.length,
	);
	let t = new Uint8Array(4 * r.length);
	for (let e = 0; e < 4 * r.length; e++) t[e] = (r[e >> 2] >>> ((e % 4) * 8)) & 255;
	return t;
});
/** @line 6 */
(function uint32ToUint8(input) {
	const bytes = new Uint8Array(input.length * 4);
	for (let i = 0; i < input.length * 4; i++) {
		bytes[i] = (input[i >> 2] >>> ((i % 4) * 8)) & 255;
	}
	return bytes;
});
/** @line 6 */
(function d0(r) {
	let f = new Uint8Array(r.length * 4);
	for (let e = 0; e < r.length * 4; e++) f[e] = (r[e >> 2] >>> ((e % 4) * 8)) & 255;
	return f;
});
/** @line 16 */
(function wordsToMd5(x, len) {
	const xpad = new Uint32Array(getOutputLength(len)).fill(0);
	xpad.set(x);
	xpad[len >> 5] |= 128 << (len % 32);
	xpad[xpad.length - 1] = len;
	x = xpad;
	let a = 1732584193;
	let b = -271733879;
	let c = -1732584194;
	let d = 271733878;
	for (let i = 0; i < x.length; i += 16) {
		const olda = a;
		const oldb = b;
		const oldc = c;
		const oldd = d;
		a = md5ff(a, b, c, d, x[i], 7, -680876936);
		d = md5ff(d, a, b, c, x[i + 1], 12, -389564586);
		c = md5ff(c, d, a, b, x[i + 2], 17, 606105819);
		b = md5ff(b, c, d, a, x[i + 3], 22, -1044525330);
		a = md5ff(a, b, c, d, x[i + 4], 7, -176418897);
		d = md5ff(d, a, b, c, x[i + 5], 12, 1200080426);
		c = md5ff(c, d, a, b, x[i + 6], 17, -1473231341);
		b = md5ff(b, c, d, a, x[i + 7], 22, -45705983);
		a = md5ff(a, b, c, d, x[i + 8], 7, 1770035416);
		d = md5ff(d, a, b, c, x[i + 9], 12, -1958414417);
		c = md5ff(c, d, a, b, x[i + 10], 17, -42063);
		b = md5ff(b, c, d, a, x[i + 11], 22, -1990404162);
		a = md5ff(a, b, c, d, x[i + 12], 7, 1804603682);
		d = md5ff(d, a, b, c, x[i + 13], 12, -40341101);
		c = md5ff(c, d, a, b, x[i + 14], 17, -1502002290);
		b = md5ff(b, c, d, a, x[i + 15], 22, 1236535329);
		a = md5gg(a, b, c, d, x[i + 1], 5, -165796510);
		d = md5gg(d, a, b, c, x[i + 6], 9, -1069501632);
		c = md5gg(c, d, a, b, x[i + 11], 14, 643717713);
		b = md5gg(b, c, d, a, x[i], 20, -373897302);
		a = md5gg(a, b, c, d, x[i + 5], 5, -701558691);
		d = md5gg(d, a, b, c, x[i + 10], 9, 38016083);
		c = md5gg(c, d, a, b, x[i + 15], 14, -660478335);
		b = md5gg(b, c, d, a, x[i + 4], 20, -405537848);
		a = md5gg(a, b, c, d, x[i + 9], 5, 568446438);
		d = md5gg(d, a, b, c, x[i + 14], 9, -1019803690);
		c = md5gg(c, d, a, b, x[i + 3], 14, -187363961);
		b = md5gg(b, c, d, a, x[i + 8], 20, 1163531501);
		a = md5gg(a, b, c, d, x[i + 13], 5, -1444681467);
		d = md5gg(d, a, b, c, x[i + 2], 9, -51403784);
		c = md5gg(c, d, a, b, x[i + 7], 14, 1735328473);
		b = md5gg(b, c, d, a, x[i + 12], 20, -1926607734);
		a = md5hh(a, b, c, d, x[i + 5], 4, -378558);
		d = md5hh(d, a, b, c, x[i + 8], 11, -2022574463);
		c = md5hh(c, d, a, b, x[i + 11], 16, 1839030562);
		b = md5hh(b, c, d, a, x[i + 14], 23, -35309556);
		a = md5hh(a, b, c, d, x[i + 1], 4, -1530992060);
		d = md5hh(d, a, b, c, x[i + 4], 11, 1272893353);
		c = md5hh(c, d, a, b, x[i + 7], 16, -155497632);
		b = md5hh(b, c, d, a, x[i + 10], 23, -1094730640);
		a = md5hh(a, b, c, d, x[i + 13], 4, 681279174);
		d = md5hh(d, a, b, c, x[i], 11, -358537222);
		c = md5hh(c, d, a, b, x[i + 3], 16, -722521979);
		b = md5hh(b, c, d, a, x[i + 6], 23, 76029189);
		a = md5hh(a, b, c, d, x[i + 9], 4, -640364487);
		d = md5hh(d, a, b, c, x[i + 12], 11, -421815835);
		c = md5hh(c, d, a, b, x[i + 15], 16, 530742520);
		b = md5hh(b, c, d, a, x[i + 2], 23, -995338651);
		a = md5ii(a, b, c, d, x[i], 6, -198630844);
		d = md5ii(d, a, b, c, x[i + 7], 10, 1126891415);
		c = md5ii(c, d, a, b, x[i + 14], 15, -1416354905);
		b = md5ii(b, c, d, a, x[i + 5], 21, -57434055);
		a = md5ii(a, b, c, d, x[i + 12], 6, 1700485571);
		d = md5ii(d, a, b, c, x[i + 3], 10, -1894986606);
		c = md5ii(c, d, a, b, x[i + 10], 15, -1051523);
		b = md5ii(b, c, d, a, x[i + 1], 21, -2054922799);
		a = md5ii(a, b, c, d, x[i + 8], 6, 1873313359);
		d = md5ii(d, a, b, c, x[i + 15], 10, -30611744);
		c = md5ii(c, d, a, b, x[i + 6], 15, -1560198380);
		b = md5ii(b, c, d, a, x[i + 13], 21, 1309151649);
		a = md5ii(a, b, c, d, x[i + 4], 6, -145523070);
		d = md5ii(d, a, b, c, x[i + 11], 10, -1120210379);
		c = md5ii(c, d, a, b, x[i + 2], 15, 718787259);
		b = md5ii(b, c, d, a, x[i + 9], 21, -343485551);
		a = safeAdd(a, olda);
		b = safeAdd(b, oldb);
		c = safeAdd(c, oldc);
		d = safeAdd(d, oldd);
	}
	return Uint32Array.of(a, b, c, d);
});
/** @line 102 */
(function uint8ToUint32(input) {
	if (input.length === 0) {
		return new Uint32Array();
	}
	const output = new Uint32Array(getOutputLength(input.length * 8)).fill(0);
	for (let i = 0; i < input.length; i++) {
		output[i >> 2] |= (input[i] & 255) << ((i % 4) * 8);
	}
	return output;
});
/** @line 102 */
(function g0(r) {
	if (r.length === 0) return new Uint32Array();
	let f = new Uint32Array(W(r.length * 8)).fill(0);
	for (let e = 0; e < r.length; e++) f[e >> 2] |= (r[e] & 255) << ((e % 4) * 8);
	return f;
});
/** @line 112 */
(function safeAdd(x, y) {
	const lsw = (x & 65535) + (y & 65535);
	const msw = (x >> 16) + (y >> 16) + (lsw >> 16);
	return (msw << 16) | (lsw & 65535);
});
/** @line 112 */
(function D(r, f) {
	let e = (r & 65535) + (f & 65535);
	return (((r >> 16) + (f >> 16) + (e >> 16)) << 16) | (e & 65535);
});
/** @line 112 */
(function v(e, r) {
	let t = (65535 & e) + (65535 & r);
	return (((e >> 16) + (r >> 16) + (t >> 16)) << 16) | (65535 & t);
});
/** @line 120 */
(function w(e, r, t, n, f, o) {
	var a;
	return v(((a = v(v(r, e), v(n, o))) << f) | (a >>> (32 - f)), t);
});
/**
 * @package uuid
 * @version 14.0.3
 * @source https://unpkg.com/uuid@14.0.3/dist/parse.js
 * @license MIT
 */
/** @line 2 */
(function parse(uuid) {
	if (!validate_default(uuid)) {
		throw TypeError("Invalid UUID");
	}
	let v;
	return Uint8Array.of(
		(v = parseInt(uuid.slice(0, 8), 16)) >>> 24,
		(v >>> 16) & 255,
		(v >>> 8) & 255,
		v & 255,
		(v = parseInt(uuid.slice(9, 13), 16)) >>> 8,
		v & 255,
		(v = parseInt(uuid.slice(14, 18), 16)) >>> 8,
		v & 255,
		(v = parseInt(uuid.slice(19, 23), 16)) >>> 8,
		v & 255,
		((v = parseInt(uuid.slice(24, 36), 16)) / 1099511627776) & 255,
		(v / 4294967296) & 255,
		(v >>> 24) & 255,
		(v >>> 16) & 255,
		(v >>> 8) & 255,
		v & 255,
	);
});
/** @line 2 */
(function o0(r) {
	if (!I(r)) throw TypeError("Invalid UUID");
	let f;
	return Uint8Array.of(
		(f = parseInt(r.slice(0, 8), 16)) >>> 24,
		(f >>> 16) & 255,
		(f >>> 8) & 255,
		f & 255,
		(f = parseInt(r.slice(9, 13), 16)) >>> 8,
		f & 255,
		(f = parseInt(r.slice(14, 18), 16)) >>> 8,
		f & 255,
		(f = parseInt(r.slice(19, 23), 16)) >>> 8,
		f & 255,
		((f = parseInt(r.slice(24, 36), 16)) / 1099511627776) & 255,
		(f / 4294967296) & 255,
		(f >>> 24) & 255,
		(f >>> 16) & 255,
		(f >>> 8) & 255,
		f & 255,
	);
});
/** @line 2 */
(function (e) {
	let r;
	if (!c(e)) throw TypeError("Invalid UUID");
	return Uint8Array.of(
		(r = parseInt(e.slice(0, 8), 16)) >>> 24,
		(r >>> 16) & 255,
		(r >>> 8) & 255,
		255 & r,
		(r = parseInt(e.slice(9, 13), 16)) >>> 8,
		255 & r,
		(r = parseInt(e.slice(14, 18), 16)) >>> 8,
		255 & r,
		(r = parseInt(e.slice(19, 23), 16)) >>> 8,
		255 & r,
		((r = parseInt(e.slice(24, 36), 16)) / 0x10000000000) & 255,
		(r / 0x100000000) & 255,
		(r >>> 24) & 255,
		(r >>> 16) & 255,
		(r >>> 8) & 255,
		255 & r,
	);
});
/**
 * @package uuid
 * @version 14.0.3
 * @source https://unpkg.com/uuid@14.0.3/dist/sha1.js
 * @license MIT
 */
/** @line 1 */
(function f(s, x, y, z) {
	switch (s) {
		case 0:
			return (x & y) ^ (~x & z);
		case 1:
			return x ^ y ^ z;
		case 2:
			return (x & y) ^ (x & z) ^ (y & z);
		case 3:
			return x ^ y ^ z;
	}
});
/** @line 16 */
(function sha1(bytes) {
	const K = [1518500249, 1859775393, 2400959708, 3395469782];
	const H = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
	const newBytes = new Uint8Array(bytes.length + 1);
	newBytes.set(bytes);
	newBytes[bytes.length] = 128;
	bytes = newBytes;
	const l = bytes.length / 4 + 2;
	const N = Math.ceil(l / 16);
	const M = new Array(N);
	for (let i = 0; i < N; ++i) {
		const arr = new Uint32Array(16);
		for (let j = 0; j < 16; ++j) {
			arr[j] =
				(bytes[i * 64 + j * 4] << 24) |
				(bytes[i * 64 + j * 4 + 1] << 16) |
				(bytes[i * 64 + j * 4 + 2] << 8) |
				bytes[i * 64 + j * 4 + 3];
		}
		M[i] = arr;
	}
	M[N - 1][14] = ((bytes.length - 1) * 8) / 2 ** 32;
	M[N - 1][14] = Math.floor(M[N - 1][14]);
	M[N - 1][15] = ((bytes.length - 1) * 8) & 4294967295;
	for (let i = 0; i < N; ++i) {
		const W = new Uint32Array(80);
		for (let t = 0; t < 16; ++t) {
			W[t] = M[i][t];
		}
		for (let t = 16; t < 80; ++t) {
			W[t] = ROTL(W[t - 3] ^ W[t - 8] ^ W[t - 14] ^ W[t - 16], 1);
		}
		let a = H[0];
		let b = H[1];
		let c = H[2];
		let d = H[3];
		let e = H[4];
		for (let t = 0; t < 80; ++t) {
			const s = Math.floor(t / 20);
			const T = (ROTL(a, 5) + f(s, b, c, d) + e + K[s] + W[t]) >>> 0;
			e = d;
			d = c;
			c = ROTL(b, 30) >>> 0;
			b = a;
			a = T;
		}
		H[0] = (H[0] + a) >>> 0;
		H[1] = (H[1] + b) >>> 0;
		H[2] = (H[2] + c) >>> 0;
		H[3] = (H[3] + d) >>> 0;
		H[4] = (H[4] + e) >>> 0;
	}
	return Uint8Array.of(
		H[0] >> 24,
		H[0] >> 16,
		H[0] >> 8,
		H[0],
		H[1] >> 24,
		H[1] >> 16,
		H[1] >> 8,
		H[1],
		H[2] >> 24,
		H[2] >> 16,
		H[2] >> 8,
		H[2],
		H[3] >> 24,
		H[3] >> 16,
		H[3] >> 8,
		H[3],
		H[4] >> 24,
		H[4] >> 16,
		H[4] >> 8,
		H[4],
	);
});
/** @line 16 */
(function I0(r) {
	let f = [1518500249, 1859775393, 2400959708, 3395469782],
		e = [1732584193, 4023233417, 2562383102, 271733878, 3285377520],
		n = new Uint8Array(r.length + 1);
	(n.set(r), (n[r.length] = 128), (r = n));
	let t = r.length / 4 + 2,
		o = Math.ceil(t / 16),
		i = new Array(o);
	for (let l = 0; l < o; ++l) {
		let c = new Uint32Array(16);
		for (let a = 0; a < 16; ++a)
			c[a] =
				(r[l * 64 + a * 4] << 24) |
				(r[l * 64 + a * 4 + 1] << 16) |
				(r[l * 64 + a * 4 + 2] << 8) |
				r[l * 64 + a * 4 + 3];
		i[l] = c;
	}
	((i[o - 1][14] = ((r.length - 1) * 8) / 2 ** 32),
		(i[o - 1][14] = Math.floor(i[o - 1][14])),
		(i[o - 1][15] = ((r.length - 1) * 8) & 4294967295));
	for (let l = 0; l < o; ++l) {
		let c = new Uint32Array(80);
		for (let m = 0; m < 16; ++m) c[m] = i[l][m];
		for (let m = 16; m < 80; ++m) c[m] = M(c[m - 3] ^ c[m - 8] ^ c[m - 14] ^ c[m - 16], 1);
		let a = e[0],
			U = e[1],
			R = e[2],
			s = e[3],
			N = e[4];
		for (let m = 0; m < 80; ++m) {
			let O = Math.floor(m / 20),
				n0 = (M(a, 5) + A0(O, U, R, s) + N + f[O] + c[m]) >>> 0;
			((N = s), (s = R), (R = M(U, 30) >>> 0), (U = a), (a = n0));
		}
		((e[0] = (e[0] + a) >>> 0),
			(e[1] = (e[1] + U) >>> 0),
			(e[2] = (e[2] + R) >>> 0),
			(e[3] = (e[3] + s) >>> 0),
			(e[4] = (e[4] + N) >>> 0));
	}
	return Uint8Array.of(
		e[0] >> 24,
		e[0] >> 16,
		e[0] >> 8,
		e[0],
		e[1] >> 24,
		e[1] >> 16,
		e[1] >> 8,
		e[1],
		e[2] >> 24,
		e[2] >> 16,
		e[2] >> 8,
		e[2],
		e[3] >> 24,
		e[3] >> 16,
		e[3] >> 8,
		e[3],
		e[4] >> 24,
		e[4] >> 16,
		e[4] >> 8,
		e[4],
	);
});
/** @line 16 */
(function (e) {
	let r = [0x5a827999, 0x6ed9eba1, 0x8f1bbcdc, 0xca62c1d6],
		t = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0],
		n = new Uint8Array(e.length + 1);
	(n.set(e), (n[e.length] = 128));
	let f = Math.ceil(((e = n).length / 4 + 2) / 16),
		o = Array(f);
	for (let r = 0; r < f; ++r) {
		let t = new Uint32Array(16);
		for (let n = 0; n < 16; ++n)
			t[n] =
				(e[64 * r + 4 * n] << 24) |
				(e[64 * r + 4 * n + 1] << 16) |
				(e[64 * r + 4 * n + 2] << 8) |
				e[64 * r + 4 * n + 3];
		o[r] = t;
	}
	((o[f - 1][14] = ((e.length - 1) * 8) / 0x100000000),
		(o[f - 1][14] = Math.floor(o[f - 1][14])),
		(o[f - 1][15] = ((e.length - 1) * 8) | 0));
	for (let e = 0; e < f; ++e) {
		let n = new Uint32Array(80);
		for (let r = 0; r < 16; ++r) n[r] = o[e][r];
		for (let e = 16; e < 80; ++e) n[e] = L(n[e - 3] ^ n[e - 8] ^ n[e - 14] ^ n[e - 16], 1);
		let f = t[0],
			a = t[1],
			c = t[2],
			i = t[3],
			s = t[4];
		for (let e = 0; e < 80; ++e) {
			let t = Math.floor(e / 20),
				o =
					(L(f, 5) +
						(function (e, r, t, n) {
							switch (e) {
								case 0:
									return (r & t) ^ (~r & n);
								case 1:
								case 3:
									return r ^ t ^ n;
								case 2:
									return (r & t) ^ (r & n) ^ (t & n);
							}
						})(t, a, c, i) +
						s +
						r[t] +
						n[e]) >>>
					0;
			((s = i), (i = c), (c = L(a, 30) >>> 0), (a = f), (f = o));
		}
		((t[0] = (t[0] + f) >>> 0),
			(t[1] = (t[1] + a) >>> 0),
			(t[2] = (t[2] + c) >>> 0),
			(t[3] = (t[3] + i) >>> 0),
			(t[4] = (t[4] + s) >>> 0));
	}
	return Uint8Array.of(
		t[0] >> 24,
		t[0] >> 16,
		t[0] >> 8,
		t[0],
		t[1] >> 24,
		t[1] >> 16,
		t[1] >> 8,
		t[1],
		t[2] >> 24,
		t[2] >> 16,
		t[2] >> 8,
		t[2],
		t[3] >> 24,
		t[3] >> 16,
		t[3] >> 8,
		t[3],
		t[4] >> 24,
		t[4] >> 16,
		t[4] >> 8,
		t[4],
	);
});
/**
 * @package uuid
 * @version 14.0.3
 * @source https://unpkg.com/uuid@14.0.3/dist/stringify.js
 * @license MIT
 */
/** @line 6 */
(function unsafeStringify(arr, offset = 0) {
	return (
		byteToHex[arr[offset + 0]] +
		byteToHex[arr[offset + 1]] +
		byteToHex[arr[offset + 2]] +
		byteToHex[arr[offset + 3]] +
		"-" +
		byteToHex[arr[offset + 4]] +
		byteToHex[arr[offset + 5]] +
		"-" +
		byteToHex[arr[offset + 6]] +
		byteToHex[arr[offset + 7]] +
		"-" +
		byteToHex[arr[offset + 8]] +
		byteToHex[arr[offset + 9]] +
		"-" +
		byteToHex[arr[offset + 10]] +
		byteToHex[arr[offset + 11]] +
		byteToHex[arr[offset + 12]] +
		byteToHex[arr[offset + 13]] +
		byteToHex[arr[offset + 14]] +
		byteToHex[arr[offset + 15]]
	).toLowerCase();
});
/**
 * @package uuid
 * @version 14.0.3
 * @source https://unpkg.com/uuid@14.0.3/dist/v1.js
 * @license MIT
 */
/** @line 4 */
(function v1(options, buf, offset) {
	let bytes;
	const isV6 = options?._v6 ?? false;
	if (options) {
		const optionsKeys = Object.keys(options);
		if (optionsKeys.length === 1 && optionsKeys[0] === "_v6") {
			options = void 0;
		}
	}
	if (options) {
		bytes = v1Bytes(
			options.random ?? options.rng?.() ?? rng(),
			options.msecs,
			options.nsecs,
			options.clockseq,
			options.node,
			buf,
			offset,
		);
	} else {
		const now = Date.now();
		const rnds = rng();
		updateV1State(_state, now, rnds);
		bytes = v1Bytes(
			rnds,
			_state.msecs,
			_state.nsecs,
			isV6 ? void 0 : _state.clockseq,
			isV6 ? void 0 : _state.node,
			buf,
			offset,
		);
	}
	return buf ?? unsafeStringify(bytes);
});
/** @line 4 */
(function c0(r, f, e) {
	let n,
		t = r?._v6 ?? !1;
	if (r) {
		let o = Object.keys(r);
		o.length === 1 && o[0] === "_v6" && (r = void 0);
	}
	if (r) n = G(r.random ?? r.rng?.() ?? A(), r.msecs, r.nsecs, r.clockseq, r.node, f, e);
	else {
		let o = Date.now(),
			i = A();
		(a0(S, o, i), (n = G(i, S.msecs, S.nsecs, t ? void 0 : S.clockseq, t ? void 0 : S.node, f, e)));
	}
	return f ?? h(n);
});
/** @line 4 */
(function (e, r, t) {
	let n,
		f = e?._v6 ?? !1;
	if (e) {
		let r = Object.keys(e);
		1 === r.length && "_v6" === r[0] && (e = void 0);
	}
	if (e) n = g(e.random ?? e.rng?.() ?? b(), e.msecs, e.nsecs, e.clockseq, e.node, r, t);
	else {
		let e = Date.now(),
			o = b();
		((d.msecs ??= -1 / 0),
			(d.nsecs ??= 0),
			e === d.msecs
				? (d.nsecs++, d.nsecs >= 1e4 && ((d.node = void 0), (d.nsecs = 0)))
				: e > d.msecs
					? (d.nsecs = 0)
					: e < d.msecs && (d.node = void 0),
			d.node ||
				((d.node = o.slice(10, 16)), (d.node[0] |= 1), (d.clockseq = ((o[8] << 8) | o[9]) & 16383)),
			(d.msecs = e),
			(n = g(o, d.msecs, d.nsecs, f ? void 0 : d.clockseq, f ? void 0 : d.node, r, t)));
	}
	return r ?? l(n);
});
/** @line 24 */
(function updateV1State(state, now, rnds) {
	state.msecs ??= -Infinity;
	state.nsecs ??= 0;
	if (now === state.msecs) {
		state.nsecs++;
		if (state.nsecs >= 1e4) {
			state.node = void 0;
			state.nsecs = 0;
		}
	} else if (now > state.msecs) {
		state.nsecs = 0;
	} else if (now < state.msecs) {
		state.node = void 0;
	}
	if (!state.node) {
		state.node = rnds.slice(10, 16);
		state.node[0] |= 1;
		state.clockseq = ((rnds[8] << 8) | rnds[9]) & 16383;
	}
	state.msecs = now;
	return state;
});
/** @line 24 */
(function a0(r, f, e) {
	return (
		(r.msecs ??= -1 / 0),
		(r.nsecs ??= 0),
		f === r.msecs
			? (r.nsecs++, r.nsecs >= 1e4 && ((r.node = void 0), (r.nsecs = 0)))
			: f > r.msecs
				? (r.nsecs = 0)
				: f < r.msecs && (r.node = void 0),
		r.node ||
			((r.node = e.slice(10, 16)), (r.node[0] |= 1), (r.clockseq = ((e[8] << 8) | e[9]) & 16383)),
		(r.msecs = f),
		r
	);
});
/** @line 48 */
(function v1Bytes(rnds, msecs, nsecs, clockseq, node, buf, offset = 0) {
	if (rnds.length < 16) {
		throw new Error("Random bytes length must be >= 16");
	}
	if (!buf) {
		buf = new Uint8Array(16);
		offset = 0;
	} else {
		if (offset < 0 || offset + 16 > buf.length) {
			throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);
		}
	}
	msecs ??= Date.now();
	nsecs ??= 0;
	clockseq ??= ((rnds[8] << 8) | rnds[9]) & 16383;
	if (node == null) {
		node = rnds.slice(10, 16);
		node[0] |= 1;
	}
	msecs += 122192928e5;
	const t = (msecs & 268435455) * 1e4 + nsecs;
	const tl = t >>> 0;
	buf[offset++] = (tl >>> 24) & 255;
	buf[offset++] = (tl >>> 16) & 255;
	buf[offset++] = (tl >>> 8) & 255;
	buf[offset++] = tl & 255;
	const tmh = (((msecs / 268435456) | 0) * 625 + ((t / 4294967296) | 0)) & 268435455;
	buf[offset++] = (tmh >>> 8) & 255;
	buf[offset++] = tmh & 255;
	buf[offset++] = ((tmh >>> 24) & 15) | 16;
	buf[offset++] = (tmh >>> 16) & 255;
	buf[offset++] = (clockseq >>> 8) | 128;
	buf[offset++] = clockseq & 255;
	for (let n = 0; n < 6; ++n) {
		buf[offset++] = node[n];
	}
	return buf;
});
/** @line 48 */
(function G(r, f, e, n, t, o, i = 0) {
	if (r.length < 16) throw new Error("Random bytes length must be >= 16");
	if (!o) ((o = new Uint8Array(16)), (i = 0));
	else if (i < 0 || i + 16 > o.length)
		throw new RangeError(`UUID byte range ${i}:${i + 15} is out of buffer bounds`);
	((f ??= Date.now()),
		(e ??= 0),
		(n ??= ((r[8] << 8) | r[9]) & 16383),
		t == null && ((t = r.slice(10, 16)), (t[0] |= 1)),
		(f += 122192928e5));
	let l = (f & 268435455) * 1e4 + e,
		c = l >>> 0;
	((o[i++] = (c >>> 24) & 255),
		(o[i++] = (c >>> 16) & 255),
		(o[i++] = (c >>> 8) & 255),
		(o[i++] = c & 255));
	let a = (((f / 268435456) | 0) * 625 + ((l / 4294967296) | 0)) & 268435455;
	((o[i++] = (a >>> 8) & 255),
		(o[i++] = a & 255),
		(o[i++] = ((a >>> 24) & 15) | 16),
		(o[i++] = (a >>> 16) & 255),
		(o[i++] = (n >>> 8) | 128),
		(o[i++] = n & 255));
	for (let U = 0; U < 6; ++U) o[i++] = t[U];
	return o;
});
/** @line 48 */
(function g(e, r, t, n, f, o, a = 0) {
	if (e.length < 16) throw Error("Random bytes length must be >= 16");
	if (o) {
		if (a < 0 || a + 16 > o.length)
			throw RangeError(`UUID byte range ${a}:${a + 15} is out of buffer bounds`);
	} else ((o = new Uint8Array(16)), (a = 0));
	((r ??= Date.now()),
		(t ??= 0),
		(n ??= ((e[8] << 8) | e[9]) & 16383),
		null == f && ((f = e.slice(10, 16)), (f[0] |= 1)));
	let c = (0xfffffff & (r += 122192928e5)) * 1e4 + t,
		i = c >>> 0;
	((o[a++] = (i >>> 24) & 255),
		(o[a++] = (i >>> 16) & 255),
		(o[a++] = (i >>> 8) & 255),
		(o[a++] = 255 & i));
	let s = (((r / 0x10000000) | 0) * 625 + ((c / 0x100000000) | 0)) & 0xfffffff;
	((o[a++] = (s >>> 8) & 255),
		(o[a++] = 255 & s),
		(o[a++] = ((s >>> 24) & 15) | 16),
		(o[a++] = (s >>> 16) & 255),
		(o[a++] = (n >>> 8) | 128),
		(o[a++] = 255 & n));
	for (let e = 0; e < 6; ++e) o[a++] = f[e];
	return o;
});
/**
 * @package uuid
 * @version 14.0.3
 * @source https://unpkg.com/uuid@14.0.3/dist/v1ToV6.js
 * @license MIT
 */
/** @line 3 */
(function y(e) {
	var r;
	let t =
		((r = "string" == typeof e ? i(e) : e),
		Uint8Array.of(
			((15 & r[6]) << 4) | ((r[7] >> 4) & 15),
			((15 & r[7]) << 4) | ((240 & r[4]) >> 4),
			((15 & r[4]) << 4) | ((240 & r[5]) >> 4),
			((15 & r[5]) << 4) | ((240 & r[0]) >> 4),
			((15 & r[0]) << 4) | ((240 & r[1]) >> 4),
			((15 & r[1]) << 4) | ((240 & r[2]) >> 4),
			96 | (15 & r[2]),
			r[3],
			r[8],
			r[9],
			r[10],
			r[11],
			r[12],
			r[13],
			r[14],
			r[15],
		));
	return "string" == typeof e ? l(t) : t;
});
/** @line 8 */
(function _v1ToV6(v1Bytes2) {
	return Uint8Array.of(
		((v1Bytes2[6] & 15) << 4) | ((v1Bytes2[7] >> 4) & 15),
		((v1Bytes2[7] & 15) << 4) | ((v1Bytes2[4] & 240) >> 4),
		((v1Bytes2[4] & 15) << 4) | ((v1Bytes2[5] & 240) >> 4),
		((v1Bytes2[5] & 15) << 4) | ((v1Bytes2[0] & 240) >> 4),
		((v1Bytes2[0] & 15) << 4) | ((v1Bytes2[1] & 240) >> 4),
		((v1Bytes2[1] & 15) << 4) | ((v1Bytes2[2] & 240) >> 4),
		96 | (v1Bytes2[2] & 15),
		v1Bytes2[3],
		v1Bytes2[8],
		v1Bytes2[9],
		v1Bytes2[10],
		v1Bytes2[11],
		v1Bytes2[12],
		v1Bytes2[13],
		v1Bytes2[14],
		v1Bytes2[15],
	);
});
/**
 * @package uuid
 * @version 14.0.3
 * @source https://unpkg.com/uuid@14.0.3/dist/v35.js
 * @license MIT
 */
/** @line 3 */
(function stringToBytes(str) {
	str = unescape(encodeURIComponent(str));
	const bytes = new Uint8Array(str.length);
	for (let i = 0; i < str.length; ++i) {
		bytes[i] = str.charCodeAt(i);
	}
	return bytes;
});
/** @line 3 */
(function h0(r) {
	r = unescape(encodeURIComponent(r));
	let f = new Uint8Array(r.length);
	for (let e = 0; e < r.length; ++e) f[e] = r.charCodeAt(e);
	return f;
});
/** @line 13 */
(function y(r, f, e, n, t, o) {
	let i = typeof e == "string" ? h0(e) : e,
		l = typeof n == "string" ? w(n) : n;
	if ((typeof n == "string" && (n = w(n)), n?.length !== 16))
		throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
	let c = new Uint8Array(16 + i.length);
	if (
		(c.set(l),
		c.set(i, l.length),
		(c = f(c)),
		(c[6] = (c[6] & 15) | r),
		(c[8] = (c[8] & 63) | 128),
		t)
	) {
		if (((o ??= 0), o < 0 || o + 16 > t.length))
			throw new RangeError(`UUID byte range ${o}:${o + 15} is out of buffer bounds`);
		for (let a = 0; a < 16; ++a) t[o + a] = c[a];
		return t;
	}
	return h(c);
});
/** @line 13 */
(function $(e, r, t, n, f, o) {
	let a =
			"string" == typeof t
				? (function (e) {
						let r = new Uint8Array((e = unescape(encodeURIComponent(e))).length);
						for (let t = 0; t < e.length; ++t) r[t] = e.charCodeAt(t);
						return r;
					})(t)
				: t,
		c = "string" == typeof n ? i(n) : n;
	if (("string" == typeof n && (n = i(n)), n?.length !== 16))
		throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
	let s = new Uint8Array(16 + a.length);
	if (
		(s.set(c), s.set(a, c.length), ((s = r(s))[6] = (15 & s[6]) | e), (s[8] = (63 & s[8]) | 128), f)
	) {
		if ((o ??= 0) < 0 || o + 16 > f.length)
			throw RangeError(`UUID byte range ${o}:${o + 15} is out of buffer bounds`);
		for (let e = 0; e < 16; ++e) f[o + e] = s[e];
		return f;
	}
	return l(s);
});
/**
 * @package uuid
 * @version 14.0.3
 * @source https://unpkg.com/uuid@14.0.3/dist/v4.js
 * @license MIT
 */
/** @line 3 */
(function (e, r, t) {
	return r || e || !crypto.randomUUID
		? (function (e, r, t) {
				let n = (e = e || {}).random ?? e.rng?.() ?? b();
				if (n.length < 16) throw Error("Random bytes length must be >= 16");
				if (((n[6] = (15 & n[6]) | 64), (n[8] = (63 & n[8]) | 128), r)) {
					if ((t = t || 0) < 0 || t + 16 > r.length)
						throw RangeError(`UUID byte range ${t}:${t + 15} is out of buffer bounds`);
					for (let e = 0; e < 16; ++e) r[t + e] = n[e];
					return r;
				}
				return l(n);
			})(e, r, t)
		: crypto.randomUUID();
});
/** @line 9 */
(function _v4(options, buf, offset) {
	options = options || {};
	const rnds = options.random ?? options.rng?.() ?? rng();
	if (rnds.length < 16) {
		throw new Error("Random bytes length must be >= 16");
	}
	rnds[6] = (rnds[6] & 15) | 64;
	rnds[8] = (rnds[8] & 63) | 128;
	if (buf) {
		offset = offset || 0;
		if (offset < 0 || offset + 16 > buf.length) {
			throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);
		}
		for (let i = 0; i < 16; ++i) {
			buf[offset + i] = rnds[i];
		}
		return buf;
	}
	return unsafeStringify(rnds);
});
/** @line 9 */
(function w0(r, f, e) {
	r = r || {};
	let n = r.random ?? r.rng?.() ?? A();
	if (n.length < 16) throw new Error("Random bytes length must be >= 16");
	if (((n[6] = (n[6] & 15) | 64), (n[8] = (n[8] & 63) | 128), f)) {
		if (((e = e || 0), e < 0 || e + 16 > f.length))
			throw new RangeError(`UUID byte range ${e}:${e + 15} is out of buffer bounds`);
		for (let t = 0; t < 16; ++t) f[e + t] = n[t];
		return f;
	}
	return h(n);
});
/**
 * @package uuid
 * @version 14.0.3
 * @source https://unpkg.com/uuid@14.0.3/dist/v6.js
 * @license MIT
 */
/** @line 4 */
(function v6(options, buf, offset) {
	options ??= {};
	offset ??= 0;
	let bytes = v1_default({ ...options, _v6: true }, new Uint8Array(16));
	bytes = v1ToV6(bytes);
	if (buf) {
		if (offset < 0 || offset + 16 > buf.length) {
			throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);
		}
		for (let i = 0; i < 16; i++) {
			buf[offset + i] = bytes[i];
		}
		return buf;
	}
	return unsafeStringify(bytes);
});
/** @line 4 */
(function D0(r, f, e) {
	((r ??= {}), (e ??= 0));
	let n = E({ ...r, _v6: !0 }, new Uint8Array(16));
	if (((n = T(n)), f)) {
		if (e < 0 || e + 16 > f.length)
			throw new RangeError(`UUID byte range ${e}:${e + 15} is out of buffer bounds`);
		for (let t = 0; t < 16; t++) f[e + t] = n[t];
		return f;
	}
	return h(n);
});
/** @line 4 */
(function (e, r, t) {
	t ??= 0;
	let n = h({ ...(e ??= {}), _v6: !0 }, new Uint8Array(16));
	if (((n = y(n)), r)) {
		if (t < 0 || t + 16 > r.length)
			throw RangeError(`UUID byte range ${t}:${t + 15} is out of buffer bounds`);
		for (let e = 0; e < 16; e++) r[t + e] = n[e];
		return r;
	}
	return l(n);
});
/**
 * @package uuid
 * @version 14.0.3
 * @source https://unpkg.com/uuid@14.0.3/dist/v6ToV1.js
 * @license MIT
 */
/** @line 3 */
(function V(e) {
	var r;
	let t =
		((r = "string" == typeof e ? i(e) : e),
		Uint8Array.of(
			((15 & r[3]) << 4) | ((r[4] >> 4) & 15),
			((15 & r[4]) << 4) | ((240 & r[5]) >> 4),
			((15 & r[5]) << 4) | (15 & r[6]),
			r[7],
			((15 & r[1]) << 4) | ((240 & r[2]) >> 4),
			((15 & r[2]) << 4) | ((240 & r[3]) >> 4),
			16 | ((240 & r[0]) >> 4),
			((15 & r[0]) << 4) | ((240 & r[1]) >> 4),
			r[8],
			r[9],
			r[10],
			r[11],
			r[12],
			r[13],
			r[14],
			r[15],
		));
	return "string" == typeof e ? l(t) : t;
});
/** @line 8 */
(function _v6ToV1(v6Bytes) {
	return Uint8Array.of(
		((v6Bytes[3] & 15) << 4) | ((v6Bytes[4] >> 4) & 15),
		((v6Bytes[4] & 15) << 4) | ((v6Bytes[5] & 240) >> 4),
		((v6Bytes[5] & 15) << 4) | (v6Bytes[6] & 15),
		v6Bytes[7],
		((v6Bytes[1] & 15) << 4) | ((v6Bytes[2] & 240) >> 4),
		((v6Bytes[2] & 15) << 4) | ((v6Bytes[3] & 240) >> 4),
		16 | ((v6Bytes[0] & 240) >> 4),
		((v6Bytes[0] & 15) << 4) | ((v6Bytes[1] & 240) >> 4),
		v6Bytes[8],
		v6Bytes[9],
		v6Bytes[10],
		v6Bytes[11],
		v6Bytes[12],
		v6Bytes[13],
		v6Bytes[14],
		v6Bytes[15],
	);
});
/**
 * @package uuid
 * @version 14.0.3
 * @source https://unpkg.com/uuid@14.0.3/dist/v7.js
 * @license MIT
 */
/** @line 4 */
(function v7(options, buf, offset) {
	let bytes;
	if (options) {
		bytes = v7Bytes(
			options.random ?? options.rng?.() ?? rng(),
			options.msecs,
			options.seq,
			buf,
			offset,
		);
	} else {
		const now = Date.now();
		const rnds = rng();
		updateV7State(_state2, now, rnds);
		bytes = v7Bytes(rnds, _state2.msecs, _state2.seq, buf, offset);
	}
	return buf ?? unsafeStringify(bytes);
});
/** @line 4 */
(function S0(r, f, e) {
	let n;
	if (r) n = z(r.random ?? r.rng?.() ?? A(), r.msecs, r.seq, f, e);
	else {
		let t = Date.now(),
			o = A();
		(T0(v, t, o), (n = z(o, v.msecs, v.seq, f, e)));
	}
	return f ?? h(n);
});
/** @line 4 */
(function (e, r, t) {
	let n;
	if (e) n = j(e.random ?? e.rng?.() ?? b(), e.msecs, e.seq, r, t);
	else {
		let e = Date.now(),
			f = b();
		((_.msecs ??= -1 / 0),
			(_.seq ??= 0),
			e > _.msecs
				? ((_.seq = O(f)), (_.msecs = e))
				: ((_.seq = (_.seq + 1) | 0), 0 === _.seq && _.msecs++),
			(n = j(f, _.msecs, _.seq, r, t)));
	}
	return r ?? l(n);
});
/** @line 17 */
(function updateV7State(state, now, rnds) {
	state.msecs ??= -Infinity;
	state.seq ??= 0;
	if (now > state.msecs) {
		state.seq = v7Sequence(rnds);
		state.msecs = now;
	} else {
		state.seq = (state.seq + 1) | 0;
		if (state.seq === 0) {
			state.msecs++;
		}
	}
	return state;
});
/** @line 17 */
(function T0(r, f, e) {
	return (
		(r.msecs ??= -1 / 0),
		(r.seq ??= 0),
		f > r.msecs
			? ((r.seq = b(e)), (r.msecs = f))
			: ((r.seq = (r.seq + 1) | 0), r.seq === 0 && r.msecs++),
		r
	);
});
/** @line 32 */
(function v7Bytes(rnds, msecs, seq, buf, offset = 0) {
	if (rnds.length < 16) {
		throw new Error("Random bytes length must be >= 16");
	}
	if (!buf) {
		buf = new Uint8Array(16);
		offset = 0;
	} else {
		if (offset < 0 || offset + 16 > buf.length) {
			throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);
		}
	}
	msecs ??= Date.now();
	seq ??= v7Sequence(rnds);
	buf[offset++] = (msecs / 1099511627776) & 255;
	buf[offset++] = (msecs / 4294967296) & 255;
	buf[offset++] = (msecs / 16777216) & 255;
	buf[offset++] = (msecs / 65536) & 255;
	buf[offset++] = (msecs / 256) & 255;
	buf[offset++] = msecs & 255;
	buf[offset++] = 112 | ((seq >>> 28) & 15);
	buf[offset++] = (seq >>> 20) & 255;
	buf[offset++] = 128 | ((seq >>> 14) & 63);
	buf[offset++] = (seq >>> 6) & 255;
	buf[offset++] = ((seq << 2) & 255) | (rnds[10] & 3);
	buf[offset++] = rnds[11];
	buf[offset++] = rnds[12];
	buf[offset++] = rnds[13];
	buf[offset++] = rnds[14];
	buf[offset++] = rnds[15];
	return buf;
});
/** @line 32 */
(function z(r, f, e, n, t = 0) {
	if (r.length < 16) throw new Error("Random bytes length must be >= 16");
	if (!n) ((n = new Uint8Array(16)), (t = 0));
	else if (t < 0 || t + 16 > n.length)
		throw new RangeError(`UUID byte range ${t}:${t + 15} is out of buffer bounds`);
	return (
		(f ??= Date.now()),
		(e ??= b(r)),
		(n[t++] = (f / 1099511627776) & 255),
		(n[t++] = (f / 4294967296) & 255),
		(n[t++] = (f / 16777216) & 255),
		(n[t++] = (f / 65536) & 255),
		(n[t++] = (f / 256) & 255),
		(n[t++] = f & 255),
		(n[t++] = 112 | ((e >>> 28) & 15)),
		(n[t++] = (e >>> 20) & 255),
		(n[t++] = 128 | ((e >>> 14) & 63)),
		(n[t++] = (e >>> 6) & 255),
		(n[t++] = ((e << 2) & 255) | (r[10] & 3)),
		(n[t++] = r[11]),
		(n[t++] = r[12]),
		(n[t++] = r[13]),
		(n[t++] = r[14]),
		(n[t++] = r[15]),
		n
	);
});
/** @line 32 */
(function j(e, r, t, n, f = 0) {
	if (e.length < 16) throw Error("Random bytes length must be >= 16");
	if (n) {
		if (f < 0 || f + 16 > n.length)
			throw RangeError(`UUID byte range ${f}:${f + 15} is out of buffer bounds`);
	} else ((n = new Uint8Array(16)), (f = 0));
	return (
		(r ??= Date.now()),
		(t ??= O(e)),
		(n[f++] = (r / 0x10000000000) & 255),
		(n[f++] = (r / 0x100000000) & 255),
		(n[f++] = (r / 0x1000000) & 255),
		(n[f++] = (r / 65536) & 255),
		(n[f++] = (r / 256) & 255),
		(n[f++] = 255 & r),
		(n[f++] = 112 | ((t >>> 28) & 15)),
		(n[f++] = (t >>> 20) & 255),
		(n[f++] = 128 | ((t >>> 14) & 63)),
		(n[f++] = (t >>> 6) & 255),
		(n[f++] = ((t << 2) & 255) | (3 & e[10])),
		(n[f++] = e[11]),
		(n[f++] = e[12]),
		(n[f++] = e[13]),
		(n[f++] = e[14]),
		(n[f++] = e[15]),
		n
	);
});
/** @line 65 */
(function v7Sequence(rnds) {
	return ((rnds[6] & 127) << 24) | (rnds[7] << 16) | (rnds[8] << 8) | rnds[9];
});
/** @line 65 */
(function O(e) {
	return ((127 & e[6]) << 24) | (e[7] << 16) | (e[8] << 8) | e[9];
});
