// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package pako
 * @version 3.0.3
 * @source https://unpkg.com/pako@3.0.3/dist/pako.mjs
 * @license (MIT AND Zlib)
 */
/** @line 145 */
({
	method(static_tree, extra_bits, extra_base, elems, max_length) {
		this.static_tree = static_tree;
		this.extra_bits = extra_bits;
		this.extra_base = extra_base;
		this.elems = elems;
		this.max_length = max_length;
		this.has_stree = static_tree && static_tree.length;
	},
});
/** @line 167 */
(s, w) => {
	s.pending_buf[s.pending++] = w & 255;
	s.pending_buf[s.pending++] = (w >>> 8) & 255;
};
/** @line 167 */
(e, a) => {
	((e.pending_buf[e.pending++] = a & 255), (e.pending_buf[e.pending++] = (a >>> 8) & 255));
};
/** @line 171 */
(s, value, length) => {
	if (s.bi_valid > Buf_size - length) {
		s.bi_buf |= (value << s.bi_valid) & 65535;
		put_short(s, s.bi_buf);
		s.bi_buf = value >> (Buf_size - s.bi_valid);
		s.bi_valid += length - Buf_size;
	} else {
		s.bi_buf |= (value << s.bi_valid) & 65535;
		s.bi_valid += length;
	}
};
/** @line 185 */
(code, len) => {
	let res = 0;
	do {
		res |= code & 1;
		code >>>= 1;
		res <<= 1;
	} while (--len > 0);
	return res >>> 1;
};
/** @line 185 */
(e, a) => {
	let t = 0;
	do ((t |= e & 1), (e >>>= 1), (t <<= 1));
	while (--a > 0);
	return t >>> 1;
};
/** @line 185 */
(t, e) => {
	let a = 0;
	do ((a |= 1 & t), (t >>>= 1), (a <<= 1));
	while (--e > 0);
	return a >>> 1;
};
/** @line 194 */
(s) => {
	if (s.bi_valid === 16) {
		put_short(s, s.bi_buf);
		s.bi_buf = 0;
		s.bi_valid = 0;
	} else if (s.bi_valid >= 8) {
		s.pending_buf[s.pending++] = s.bi_buf & 255;
		s.bi_buf >>= 8;
		s.bi_valid -= 8;
	}
};
/** @line 194 */
(e) => {
	e.bi_valid === 16
		? (se(e, e.bi_buf), (e.bi_buf = 0), (e.bi_valid = 0))
		: e.bi_valid >= 8 &&
			((e.pending_buf[e.pending++] = e.bi_buf & 255), (e.bi_buf >>= 8), (e.bi_valid -= 8));
};
/** @line 205 */
(s, desc) => {
	const tree = desc.dyn_tree;
	const max_code = desc.max_code;
	const stree = desc.stat_desc.static_tree;
	const has_stree = desc.stat_desc.has_stree;
	const extra = desc.stat_desc.extra_bits;
	const base = desc.stat_desc.extra_base;
	const max_length = desc.stat_desc.max_length;
	let h;
	let n, m;
	let bits;
	let xbits;
	let f;
	let overflow = 0;
	for (bits = 0; bits <= MAX_BITS; bits++) s.bl_count[bits] = 0;
	tree[s.heap[s.heap_max] * 2 + 1] = 0;
	for (h = s.heap_max + 1; h < HEAP_SIZE$1; h++) {
		n = s.heap[h];
		bits = tree[tree[n * 2 + 1] * 2 + 1] + 1;
		if (bits > max_length) {
			bits = max_length;
			overflow++;
		}
		tree[n * 2 + 1] = bits;
		if (n > max_code) continue;
		s.bl_count[bits]++;
		xbits = 0;
		if (n >= base) xbits = extra[n - base];
		f = tree[n * 2];
		s.opt_len += f * (bits + xbits);
		if (has_stree) s.static_len += f * (stree[n * 2 + 1] + xbits);
	}
	if (overflow === 0) return;
	do {
		bits = max_length - 1;
		while (s.bl_count[bits] === 0) bits--;
		s.bl_count[bits]--;
		s.bl_count[bits + 1] += 2;
		s.bl_count[max_length]--;
		overflow -= 2;
	} while (overflow > 0);
	for (bits = max_length; bits !== 0; bits--) {
		n = s.bl_count[bits];
		while (n !== 0) {
			m = s.heap[--h];
			if (m > max_code) continue;
			if (tree[m * 2 + 1] !== bits) {
				s.opt_len += (bits - tree[m * 2 + 1]) * tree[m * 2];
				tree[m * 2 + 1] = bits;
			}
			n--;
		}
	}
};
/** @line 205 */
(e, a) => {
	let t = a.dyn_tree,
		n = a.max_code,
		i = a.stat_desc.static_tree,
		r = a.stat_desc.has_stree,
		o = a.stat_desc.extra_bits,
		_ = a.stat_desc.extra_base,
		f = a.stat_desc.max_length,
		l,
		h,
		z,
		s,
		d,
		A,
		T = 0;
	for (s = 0; s <= he; s++) e.bl_count[s] = 0;
	for (t[e.heap[e.heap_max] * 2 + 1] = 0, l = e.heap_max + 1; l < jt; l++)
		((h = e.heap[l]),
			(s = t[t[h * 2 + 1] * 2 + 1] + 1),
			s > f && ((s = f), T++),
			(t[h * 2 + 1] = s),
			!(h > n) &&
				(e.bl_count[s]++,
				(d = 0),
				h >= _ && (d = o[h - _]),
				(A = t[h * 2]),
				(e.opt_len += A * (s + d)),
				r && (e.static_len += A * (i[h * 2 + 1] + d))));
	if (T !== 0) {
		do {
			for (s = f - 1; e.bl_count[s] === 0;) s--;
			(e.bl_count[s]--, (e.bl_count[s + 1] += 2), e.bl_count[f]--, (T -= 2));
		} while (T > 0);
		for (s = f; s !== 0; s--)
			for (h = e.bl_count[s]; h !== 0;)
				((z = e.heap[--l]),
					!(z > n) &&
						(t[z * 2 + 1] !== s &&
							((e.opt_len += (s - t[z * 2 + 1]) * t[z * 2]), (t[z * 2 + 1] = s)),
						h--));
	}
};
/** @line 205 */
(t, e) => {
	let a,
		i,
		s,
		r,
		n,
		l,
		h = e.dyn_tree,
		o = e.max_code,
		d = e.stat_desc.static_tree,
		_ = e.stat_desc.has_stree,
		f = e.stat_desc.extra_bits,
		u = e.stat_desc.extra_base,
		c = e.stat_desc.max_length,
		w = 0;
	for (r = 0; r <= 15; r++) t.bl_count[r] = 0;
	for (h[2 * t.heap[t.heap_max] + 1] = 0, a = t.heap_max + 1; a < 573; a++)
		((r = h[2 * h[2 * (i = t.heap[a]) + 1] + 1] + 1) > c && ((r = c), w++),
			(h[2 * i + 1] = r),
			!(i > o) &&
				(t.bl_count[r]++,
				(n = 0),
				i >= u && (n = f[i - u]),
				(l = h[2 * i]),
				(t.opt_len += l * (r + n)),
				_ && (t.static_len += l * (d[2 * i + 1] + n))));
	if (0 !== w) {
		do {
			for (r = c - 1; 0 === t.bl_count[r];) r--;
			(t.bl_count[r]--, (t.bl_count[r + 1] += 2), t.bl_count[c]--, (w -= 2));
		} while (w > 0);
		for (r = c; 0 !== r; r--)
			for (i = t.bl_count[r]; 0 !== i;)
				!((s = t.heap[--a]) > o) &&
					(h[2 * s + 1] !== r && ((t.opt_len += (r - h[2 * s + 1]) * h[2 * s]), (h[2 * s + 1] = r)),
					i--);
	}
};
/** @line 259 */
(tree, max_code, bl_count) => {
	const next_code = new Array(16);
	let code = 0;
	let bits;
	let n;
	for (bits = 1; bits <= MAX_BITS; bits++) {
		code = (code + bl_count[bits - 1]) << 1;
		next_code[bits] = code;
	}
	for (n = 0; n <= max_code; n++) {
		let len = tree[n * 2 + 1];
		if (len === 0) continue;
		tree[n * 2] = bi_reverse(next_code[len]++, len);
	}
};
/** @line 259 */
(e, a, t) => {
	let n = new Array(16),
		i = 0,
		r,
		o;
	for (r = 1; r <= he; r++) ((i = (i + t[r - 1]) << 1), (n[r] = i));
	for (o = 0; o <= a; o++) {
		let _ = e[o * 2 + 1];
		_ !== 0 && (e[o * 2] = ia(n[_]++, _));
	}
};
/** @line 259 */
(t, e, a) => {
	let i,
		s,
		r = Array(16),
		n = 0;
	for (i = 1; i <= 15; i++) ((n = (n + a[i - 1]) << 1), (r[i] = n));
	for (s = 0; s <= e; s++) {
		let e = t[2 * s + 1];
		0 !== e && (t[2 * s] = U(r[e]++, e));
	}
};
/** @line 274 */
() => {
	let n;
	let bits;
	let length;
	let code;
	let dist;
	const bl_count = new Array(16);
	length = 0;
	for (code = 0; code < LENGTH_CODES - 1; code++) {
		base_length[code] = length;
		for (n = 0; n < 1 << extra_lbits[code]; n++) _length_code[length++] = code;
	}
	_length_code[length - 1] = code;
	dist = 0;
	for (code = 0; code < 16; code++) {
		base_dist[code] = dist;
		for (n = 0; n < 1 << extra_dbits[code]; n++) _dist_code[dist++] = code;
	}
	dist >>= 7;
	for (; code < D_CODES; code++) {
		base_dist[code] = dist << 7;
		for (n = 0; n < 1 << (extra_dbits[code] - 7); n++) _dist_code[256 + dist++] = code;
	}
	for (bits = 0; bits <= MAX_BITS; bits++) bl_count[bits] = 0;
	n = 0;
	while (n <= 143) {
		static_ltree[n * 2 + 1] = 8;
		n++;
		bl_count[8]++;
	}
	while (n <= 255) {
		static_ltree[n * 2 + 1] = 9;
		n++;
		bl_count[9]++;
	}
	while (n <= 279) {
		static_ltree[n * 2 + 1] = 7;
		n++;
		bl_count[7]++;
	}
	while (n <= 287) {
		static_ltree[n * 2 + 1] = 8;
		n++;
		bl_count[8]++;
	}
	gen_codes(static_ltree, 287, bl_count);
	for (n = 0; n < D_CODES; n++) {
		static_dtree[n * 2 + 1] = 5;
		static_dtree[n * 2] = bi_reverse(n, 5);
	}
	static_l_desc = new StaticTreeDesc(static_ltree, extra_lbits, 257, L_CODES, MAX_BITS);
	static_d_desc = new StaticTreeDesc(static_dtree, extra_dbits, 0, D_CODES, MAX_BITS);
	static_bl_desc = new StaticTreeDesc(new Array(0), extra_blbits, 0, BL_CODES, MAX_BL_BITS);
};
/** @line 274 */
() => {
	let e,
		a,
		t,
		n,
		i,
		r = new Array(16);
	for (t = 0, n = 0; n < Kt - 1; n++) for (Je[n] = t, e = 0; e < 1 << Me[n]; e++) fe[t++] = n;
	for (fe[t - 1] = n, i = 0, n = 0; n < 16; n++)
		for (ye[n] = i, e = 0; e < 1 << me[n]; e++) de[i++] = n;
	for (i >>= 7; n < Q; n++)
		for (ye[n] = i << 7, e = 0; e < 1 << (me[n] - 7); e++) de[256 + i++] = n;
	for (a = 0; a <= he; a++) r[a] = 0;
	for (e = 0; e <= 143;) ((Z[e * 2 + 1] = 8), e++, r[8]++);
	for (; e <= 255;) ((Z[e * 2 + 1] = 9), e++, r[9]++);
	for (; e <= 279;) ((Z[e * 2 + 1] = 7), e++, r[7]++);
	for (; e <= 287;) ((Z[e * 2 + 1] = 8), e++, r[8]++);
	for (na(Z, 287, r), e = 0; e < Q; e++) ((oe[e * 2 + 1] = 5), (oe[e * 2] = ia(e, 5)));
	((qt = new Te(Z, Me, 257, Yt, he)),
		(ea = new Te(oe, me, 0, Q, he)),
		(ta = new Te(new Array(0), Ia, 0, We, Da)));
};
/** @line 274 */
() => {
	let i,
		s,
		r,
		n,
		l,
		h = Array(16);
	for (n = 0, r = 0; n < 28; n++) for (g[n] = r, i = 0; i < 1 << d[n]; i++) m[r++] = n;
	for (m[r - 1] = n, l = 0, n = 0; n < 16; n++)
		for (p[n] = l, i = 0; i < 1 << _[n]; i++) b[l++] = n;
	for (l >>= 7; n < 30; n++) for (p[n] = l << 7, i = 0; i < 1 << (_[n] - 7); i++) b[256 + l++] = n;
	for (s = 0; s <= 15; s++) h[s] = 0;
	for (i = 0; i <= 143;) ((c[2 * i + 1] = 8), i++, h[8]++);
	for (; i <= 255;) ((c[2 * i + 1] = 9), i++, h[9]++);
	for (; i <= 279;) ((c[2 * i + 1] = 7), i++, h[7]++);
	for (; i <= 287;) ((c[2 * i + 1] = 8), i++, h[8]++);
	for (E(c, 287, h), i = 0; i < 30; i++) ((w[2 * i + 1] = 5), (w[2 * i] = U(i, 5)));
	((t = new k(c, d, 257, 286, 15)), (e = new k(w, _, 0, 30, 15)), (a = new k([], f, 0, 19, 7)));
};
/** @line 328 */
(s) => {
	let n;
	for (n = 0; n < L_CODES; n++) s.dyn_ltree[n * 2] = 0;
	for (n = 0; n < D_CODES; n++) s.dyn_dtree[n * 2] = 0;
	for (n = 0; n < BL_CODES; n++) s.bl_tree[n * 2] = 0;
	s.dyn_ltree[END_BLOCK * 2] = 1;
	s.opt_len = s.static_len = 0;
	s.sym_next = s.matches = 0;
};
/** @line 328 */
(e) => {
	let a;
	for (a = 0; a < Yt; a++) e.dyn_ltree[a * 2] = 0;
	for (a = 0; a < Q; a++) e.dyn_dtree[a * 2] = 0;
	for (a = 0; a < We; a++) e.bl_tree[a * 2] = 0;
	((e.dyn_ltree[Ve * 2] = 1), (e.opt_len = e.static_len = 0), (e.sym_next = e.matches = 0));
};
/** @line 328 */
(t) => {
	let e;
	for (e = 0; e < 286; e++) t.dyn_ltree[2 * e] = 0;
	for (e = 0; e < 30; e++) t.dyn_dtree[2 * e] = 0;
	for (e = 0; e < 19; e++) t.bl_tree[2 * e] = 0;
	((t.dyn_ltree[512] = 1), (t.opt_len = t.static_len = 0), (t.sym_next = t.matches = 0));
};
/** @line 337 */
(s) => {
	if (s.bi_valid > 8) put_short(s, s.bi_buf);
	else if (s.bi_valid > 0) s.pending_buf[s.pending++] = s.bi_buf;
	s.bi_buf = 0;
	s.bi_valid = 0;
};
/** @line 337 */
(e) => {
	(e.bi_valid > 8 ? se(e, e.bi_buf) : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf),
		(e.bi_buf = 0),
		(e.bi_valid = 0));
};
/** @line 343 */
(tree, n, m, depth) => {
	const _n2 = n * 2;
	const _m2 = m * 2;
	return tree[_n2] < tree[_m2] || (tree[_n2] === tree[_m2] && depth[n] <= depth[m]);
};
/** @line 343 */
(e, a, t, n) => {
	let i = a * 2,
		r = t * 2;
	return e[i] < e[r] || (e[i] === e[r] && n[a] <= n[t]);
};
/** @line 348 */
(s, tree, k) => {
	const v = s.heap[k];
	let j = k << 1;
	while (j <= s.heap_len) {
		if (j < s.heap_len && smaller(tree, s.heap[j + 1], s.heap[j], s.depth)) j++;
		if (smaller(tree, v, s.heap[j], s.depth)) break;
		s.heap[k] = s.heap[j];
		k = j;
		j <<= 1;
	}
	s.heap[k] = v;
};
/** @line 360 */
(s, ltree, dtree) => {
	let dist;
	let lc;
	let sx = 0;
	let code;
	let extra;
	if (s.sym_next !== 0)
		do {
			dist = s.pending_buf[s.sym_buf + sx++] & 255;
			dist += (s.pending_buf[s.sym_buf + sx++] & 255) << 8;
			lc = s.pending_buf[s.sym_buf + sx++];
			if (dist === 0) send_code(s, lc, ltree);
			else {
				code = _length_code[lc];
				send_code(s, code + LITERALS + 1, ltree);
				extra = extra_lbits[code];
				if (extra !== 0) {
					lc -= base_length[code];
					send_bits(s, lc, extra);
				}
				dist--;
				code = d_code(dist);
				send_code(s, code, dtree);
				extra = extra_dbits[code];
				if (extra !== 0) {
					dist -= base_dist[code];
					send_bits(s, dist, extra);
				}
			}
		} while (sx < s.sym_next);
	send_code(s, END_BLOCK, ltree);
};
/** @line 360 */
(e, a, t) => {
	let n,
		i,
		r = 0,
		o,
		_;
	if (e.sym_next !== 0)
		do
			((n = e.pending_buf[e.sym_buf + r++] & 255),
				(n += (e.pending_buf[e.sym_buf + r++] & 255) << 8),
				(i = e.pending_buf[e.sym_buf + r++]),
				n === 0
					? H(e, i, a)
					: ((o = fe[i]),
						H(e, o + je + 1, a),
						(_ = Me[o]),
						_ !== 0 && ((i -= Je[o]), N(e, i, _)),
						n--,
						(o = aa(n)),
						H(e, o, t),
						(_ = me[o]),
						_ !== 0 && ((n -= ye[o]), N(e, n, _))));
		while (r < e.sym_next);
	H(e, Ve, a);
};
/** @line 360 */
(t, e, a) => {
	let i,
		s,
		r,
		n,
		l = 0;
	if (0 !== t.sym_next)
		do
			((i = (255 & t.pending_buf[t.sym_buf + l++]) + ((255 & t.pending_buf[t.sym_buf + l++]) << 8)),
				(s = t.pending_buf[t.sym_buf + l++]),
				0 === i
					? A(t, s, e)
					: (A(t, (r = m[s]) + 256 + 1, e),
						0 !== (n = d[r]) && z(t, (s -= g[r]), n),
						A(t, (r = y(--i)), a),
						0 !== (n = _[r]) && z(t, (i -= p[r]), n)));
		while (l < t.sym_next);
	A(t, 256, e);
};
/** @line 391 */
(s, desc) => {
	const tree = desc.dyn_tree;
	const stree = desc.stat_desc.static_tree;
	const has_stree = desc.stat_desc.has_stree;
	const elems = desc.stat_desc.elems;
	let n, m;
	let max_code = -1;
	let node;
	s.heap_len = 0;
	s.heap_max = HEAP_SIZE$1;
	for (n = 0; n < elems; n++)
		if (tree[n * 2] !== 0) {
			s.heap[++s.heap_len] = max_code = n;
			s.depth[n] = 0;
		} else tree[n * 2 + 1] = 0;
	while (s.heap_len < 2) {
		node = s.heap[++s.heap_len] = max_code < 2 ? ++max_code : 0;
		tree[node * 2] = 1;
		s.depth[node] = 0;
		s.opt_len--;
		if (has_stree) s.static_len -= stree[node * 2 + 1];
	}
	desc.max_code = max_code;
	for (n = s.heap_len >> 1; n >= 1; n--) pqdownheap(s, tree, n);
	node = elems;
	do {
		n = s.heap[1];
		s.heap[1] = s.heap[s.heap_len--];
		pqdownheap(s, tree, 1);
		m = s.heap[1];
		s.heap[--s.heap_max] = n;
		s.heap[--s.heap_max] = m;
		tree[node * 2] = tree[n * 2] + tree[m * 2];
		s.depth[node] = (s.depth[n] >= s.depth[m] ? s.depth[n] : s.depth[m]) + 1;
		tree[n * 2 + 1] = tree[m * 2 + 1] = node;
		s.heap[1] = node++;
		pqdownheap(s, tree, 1);
	} while (s.heap_len >= 2);
	s.heap[--s.heap_max] = s.heap[1];
	gen_bitlen(s, desc);
	gen_codes(tree, max_code, s.bl_count);
};
/** @line 391 */
(e, a) => {
	let t = a.dyn_tree,
		n = a.stat_desc.static_tree,
		i = a.stat_desc.has_stree,
		r = a.stat_desc.elems,
		o,
		_,
		f = -1,
		l;
	for (e.heap_len = 0, e.heap_max = jt, o = 0; o < r; o++)
		t[o * 2] !== 0 ? ((e.heap[++e.heap_len] = f = o), (e.depth[o] = 0)) : (t[o * 2 + 1] = 0);
	for (; e.heap_len < 2;)
		((l = e.heap[++e.heap_len] = f < 2 ? ++f : 0),
			(t[l * 2] = 1),
			(e.depth[l] = 0),
			e.opt_len--,
			i && (e.static_len -= n[l * 2 + 1]));
	for (a.max_code = f, o = e.heap_len >> 1; o >= 1; o--) Ie(e, t, o);
	l = r;
	do
		((o = e.heap[1]),
			(e.heap[1] = e.heap[e.heap_len--]),
			Ie(e, t, 1),
			(_ = e.heap[1]),
			(e.heap[--e.heap_max] = o),
			(e.heap[--e.heap_max] = _),
			(t[l * 2] = t[o * 2] + t[_ * 2]),
			(e.depth[l] = (e.depth[o] >= e.depth[_] ? e.depth[o] : e.depth[_]) + 1),
			(t[o * 2 + 1] = t[_ * 2 + 1] = l),
			(e.heap[1] = l++),
			Ie(e, t, 1));
	while (e.heap_len >= 2);
	((e.heap[--e.heap_max] = e.heap[1]), Na(e, a), na(t, f, e.bl_count));
};
/** @line 391 */
(t, e) => {
	let a,
		i,
		s,
		r = e.dyn_tree,
		n = e.stat_desc.static_tree,
		l = e.stat_desc.has_stree,
		h = e.stat_desc.elems,
		o = -1;
	for (t.heap_len = 0, t.heap_max = 573, a = 0; a < h; a++)
		0 !== r[2 * a] ? ((t.heap[++t.heap_len] = o = a), (t.depth[a] = 0)) : (r[2 * a + 1] = 0);
	for (; t.heap_len < 2;)
		((r[2 * (s = t.heap[++t.heap_len] = o < 2 ? ++o : 0)] = 1),
			(t.depth[s] = 0),
			t.opt_len--,
			l && (t.static_len -= n[2 * s + 1]));
	for (e.max_code = o, a = t.heap_len >> 1; a >= 1; a--) S(t, r, a);
	s = h;
	do
		((a = t.heap[1]),
			(t.heap[1] = t.heap[t.heap_len--]),
			S(t, r, 1),
			(i = t.heap[1]),
			(t.heap[--t.heap_max] = a),
			(t.heap[--t.heap_max] = i),
			(r[2 * s] = r[2 * a] + r[2 * i]),
			(t.depth[s] = (t.depth[a] >= t.depth[i] ? t.depth[a] : t.depth[i]) + 1),
			(r[2 * a + 1] = r[2 * i + 1] = s),
			(t.heap[1] = s++),
			S(t, r, 1));
	while (t.heap_len >= 2);
	((t.heap[--t.heap_max] = t.heap[1]),
		((t, e) => {
			let a,
				i,
				s,
				r,
				n,
				l,
				h = e.dyn_tree,
				o = e.max_code,
				d = e.stat_desc.static_tree,
				_ = e.stat_desc.has_stree,
				f = e.stat_desc.extra_bits,
				u = e.stat_desc.extra_base,
				c = e.stat_desc.max_length,
				w = 0;
			for (r = 0; r <= 15; r++) t.bl_count[r] = 0;
			for (h[2 * t.heap[t.heap_max] + 1] = 0, a = t.heap_max + 1; a < 573; a++)
				((r = h[2 * h[2 * (i = t.heap[a]) + 1] + 1] + 1) > c && ((r = c), w++),
					(h[2 * i + 1] = r),
					!(i > o) &&
						(t.bl_count[r]++,
						(n = 0),
						i >= u && (n = f[i - u]),
						(l = h[2 * i]),
						(t.opt_len += l * (r + n)),
						_ && (t.static_len += l * (d[2 * i + 1] + n))));
			if (0 !== w) {
				do {
					for (r = c - 1; 0 === t.bl_count[r];) r--;
					(t.bl_count[r]--, (t.bl_count[r + 1] += 2), t.bl_count[c]--, (w -= 2));
				} while (w > 0);
				for (r = c; 0 !== r; r--)
					for (i = t.bl_count[r]; 0 !== i;)
						!((s = t.heap[--a]) > o) &&
							(h[2 * s + 1] !== r &&
								((t.opt_len += (r - h[2 * s + 1]) * h[2 * s]), (h[2 * s + 1] = r)),
							i--);
			}
		})(t, e),
		E(r, o, t.bl_count));
};
/** @line 433 */
(s, tree, max_code) => {
	let n;
	let prevlen = -1;
	let curlen;
	let nextlen = tree[1];
	let count = 0;
	let max_count = 7;
	let min_count = 4;
	if (nextlen === 0) {
		max_count = 138;
		min_count = 3;
	}
	tree[(max_code + 1) * 2 + 1] = 65535;
	for (n = 0; n <= max_code; n++) {
		curlen = nextlen;
		nextlen = tree[(n + 1) * 2 + 1];
		if (++count < max_count && curlen === nextlen) continue;
		else if (count < min_count) s.bl_tree[curlen * 2] += count;
		else if (curlen !== 0) {
			if (curlen !== prevlen) s.bl_tree[curlen * 2]++;
			s.bl_tree[REP_3_6 * 2]++;
		} else if (count <= 10) s.bl_tree[REPZ_3_10 * 2]++;
		else s.bl_tree[REPZ_11_138 * 2]++;
		count = 0;
		prevlen = curlen;
		if (nextlen === 0) {
			max_count = 138;
			min_count = 3;
		} else if (curlen === nextlen) {
			max_count = 6;
			min_count = 3;
		} else {
			max_count = 7;
			min_count = 4;
		}
	}
};
/** @line 433 */
(e, a, t) => {
	let n,
		i = -1,
		r,
		o = a[1],
		_ = 0,
		f = 7,
		l = 4;
	for (o === 0 && ((f = 138), (l = 3)), a[(t + 1) * 2 + 1] = 65535, n = 0; n <= t; n++)
		((r = o),
			(o = a[(n + 1) * 2 + 1]),
			!(++_ < f && r === o) &&
				(_ < l
					? (e.bl_tree[r * 2] += _)
					: r !== 0
						? (r !== i && e.bl_tree[r * 2]++, e.bl_tree[Wt * 2]++)
						: _ <= 10
							? e.bl_tree[Vt * 2]++
							: e.bl_tree[Jt * 2]++,
				(_ = 0),
				(i = r),
				o === 0 ? ((f = 138), (l = 3)) : r === o ? ((f = 6), (l = 3)) : ((f = 7), (l = 4))));
};
/** @line 433 */
(t, e, a) => {
	let i,
		s,
		r = -1,
		n = e[1],
		l = 0,
		h = 7,
		o = 4;
	for (0 === n && ((h = 138), (o = 3)), e[(a + 1) * 2 + 1] = 65535, i = 0; i <= a; i++)
		((s = n),
			(n = e[(i + 1) * 2 + 1]),
			(++l < h && s === n) ||
				(l < o
					? (t.bl_tree[2 * s] += l)
					: 0 !== s
						? (s !== r && t.bl_tree[2 * s]++, t.bl_tree[32]++)
						: l <= 10
							? t.bl_tree[34]++
							: t.bl_tree[36]++,
				(l = 0),
				(r = s),
				0 === n ? ((h = 138), (o = 3)) : s === n ? ((h = 6), (o = 3)) : ((h = 7), (o = 4))));
};
/** @line 470 */
(s, tree, max_code) => {
	let n;
	let prevlen = -1;
	let curlen;
	let nextlen = tree[1];
	let count = 0;
	let max_count = 7;
	let min_count = 4;
	if (nextlen === 0) {
		max_count = 138;
		min_count = 3;
	}
	for (n = 0; n <= max_code; n++) {
		curlen = nextlen;
		nextlen = tree[(n + 1) * 2 + 1];
		if (++count < max_count && curlen === nextlen) continue;
		else if (count < min_count)
			do send_code(s, curlen, s.bl_tree);
			while (--count !== 0);
		else if (curlen !== 0) {
			if (curlen !== prevlen) {
				send_code(s, curlen, s.bl_tree);
				count--;
			}
			send_code(s, REP_3_6, s.bl_tree);
			send_bits(s, count - 3, 2);
		} else if (count <= 10) {
			send_code(s, REPZ_3_10, s.bl_tree);
			send_bits(s, count - 3, 3);
		} else {
			send_code(s, REPZ_11_138, s.bl_tree);
			send_bits(s, count - 11, 7);
		}
		count = 0;
		prevlen = curlen;
		if (nextlen === 0) {
			max_count = 138;
			min_count = 3;
		} else if (curlen === nextlen) {
			max_count = 6;
			min_count = 3;
		} else {
			max_count = 7;
			min_count = 4;
		}
	}
};
/** @line 470 */
(e, a, t) => {
	let n,
		i = -1,
		r,
		o = a[1],
		_ = 0,
		f = 7,
		l = 4;
	for (o === 0 && ((f = 138), (l = 3)), n = 0; n <= t; n++)
		if (((r = o), (o = a[(n + 1) * 2 + 1]), !(++_ < f && r === o))) {
			if (_ < l)
				do H(e, r, e.bl_tree);
				while (--_ !== 0);
			else
				r !== 0
					? (r !== i && (H(e, r, e.bl_tree), _--), H(e, Wt, e.bl_tree), N(e, _ - 3, 2))
					: _ <= 10
						? (H(e, Vt, e.bl_tree), N(e, _ - 3, 3))
						: (H(e, Jt, e.bl_tree), N(e, _ - 11, 7));
			((_ = 0),
				(i = r),
				o === 0 ? ((f = 138), (l = 3)) : r === o ? ((f = 6), (l = 3)) : ((f = 7), (l = 4)));
		}
};
/** @line 470 */
(t, e, a) => {
	let i,
		s,
		r = -1,
		n = e[1],
		l = 0,
		h = 7,
		o = 4;
	for (0 === n && ((h = 138), (o = 3)), i = 0; i <= a; i++)
		if (((s = n), (n = e[(i + 1) * 2 + 1]), !(++l < h) || s !== n)) {
			if (l < o)
				do A(t, s, t.bl_tree);
				while (0 != --l);
			else
				0 !== s
					? (s !== r && (A(t, s, t.bl_tree), l--), A(t, 16, t.bl_tree), z(t, l - 3, 2))
					: l <= 10
						? (A(t, 17, t.bl_tree), z(t, l - 3, 3))
						: (A(t, 18, t.bl_tree), z(t, l - 11, 7));
			((l = 0),
				(r = s),
				0 === n ? ((h = 138), (o = 3)) : s === n ? ((h = 6), (o = 3)) : ((h = 7), (o = 4)));
		}
};
/** @line 517 */
(s) => {
	let max_blindex;
	scan_tree(s, s.dyn_ltree, s.l_desc.max_code);
	scan_tree(s, s.dyn_dtree, s.d_desc.max_code);
	build_tree(s, s.bl_desc);
	for (max_blindex = BL_CODES - 1; max_blindex >= 3; max_blindex--)
		if (s.bl_tree[bl_order[max_blindex] * 2 + 1] !== 0) break;
	s.opt_len += 3 * (max_blindex + 1) + 5 + 5 + 4;
	return max_blindex;
};
/** @line 517 */
(e) => {
	let a;
	for (
		st(e, e.dyn_ltree, e.l_desc.max_code),
			st(e, e.dyn_dtree, e.d_desc.max_code),
			Be(e, e.bl_desc),
			a = We - 1;
		a >= 3 && e.bl_tree[Qt[a] * 2 + 1] === 0;
		a--
	);
	return ((e.opt_len += 3 * (a + 1) + 5 + 5 + 4), a);
};
/** @line 517 */
(t) => {
	let e;
	for (
		O(t, t.dyn_ltree, t.l_desc.max_code),
			O(t, t.dyn_dtree, t.d_desc.max_code),
			Z(t, t.bl_desc),
			e = 18;
		e >= 3 && 0 === t.bl_tree[2 * u[e] + 1];
		e--
	);
	return ((t.opt_len += 3 * (e + 1) + 5 + 5 + 4), e);
};
/** @line 526 */
(s, lcodes, dcodes, blcodes) => {
	let rank2;
	send_bits(s, lcodes - 257, 5);
	send_bits(s, dcodes - 1, 5);
	send_bits(s, blcodes - 4, 4);
	for (rank2 = 0; rank2 < blcodes; rank2++) send_bits(s, s.bl_tree[bl_order[rank2] * 2 + 1], 3);
	send_tree(s, s.dyn_ltree, lcodes - 1);
	send_tree(s, s.dyn_dtree, dcodes - 1);
};
/** @line 526 */
(e, a, t, n) => {
	let i;
	for (N(e, a - 257, 5), N(e, t - 1, 5), N(e, n - 4, 4), i = 0; i < n; i++)
		N(e, e.bl_tree[Qt[i] * 2 + 1], 3);
	(ut(e, e.dyn_ltree, a - 1), ut(e, e.dyn_dtree, t - 1));
};
/** @line 535 */
(s) => {
	let block_mask = 4093624447;
	let n;
	for (n = 0; n <= 31; n++, block_mask >>>= 1)
		if (block_mask & 1 && s.dyn_ltree[n * 2] !== 0) return Z_BINARY;
	if (s.dyn_ltree[18] !== 0 || s.dyn_ltree[20] !== 0 || s.dyn_ltree[26] !== 0) return Z_TEXT;
	for (n = 32; n < LITERALS; n++) if (s.dyn_ltree[n * 2] !== 0) return Z_TEXT;
	return Z_BINARY;
};
/** @line 535 */
(e) => {
	let a = 4093624447,
		t;
	for (t = 0; t <= 31; t++, a >>>= 1) if (a & 1 && e.dyn_ltree[t * 2] !== 0) return ot;
	if (e.dyn_ltree[18] !== 0 || e.dyn_ltree[20] !== 0 || e.dyn_ltree[26] !== 0) return _t;
	for (t = 32; t < je; t++) if (e.dyn_ltree[t * 2] !== 0) return _t;
	return ot;
};
/** @line 544 */
(s) => {
	if (!static_init_done) {
		tr_static_init();
		static_init_done = true;
	}
	s.l_desc = new TreeDesc(s.dyn_ltree, static_l_desc);
	s.d_desc = new TreeDesc(s.dyn_dtree, static_d_desc);
	s.bl_desc = new TreeDesc(s.bl_tree, static_bl_desc);
	s.bi_buf = 0;
	s.bi_valid = 0;
	init_block(s);
};
/** @line 544 */
(e) => {
	(ct || (Oa(), (ct = !0)),
		(e.l_desc = new De(e.dyn_ltree, qt)),
		(e.d_desc = new De(e.dyn_dtree, ea)),
		(e.bl_desc = new De(e.bl_tree, ta)),
		(e.bi_buf = 0),
		(e.bi_valid = 0),
		ra(e));
};
/** @line 556 */
(s, buf, stored_len, last) => {
	send_bits(s, (STORED_BLOCK << 1) + (last ? 1 : 0), 3);
	bi_windup(s);
	put_short(s, stored_len);
	put_short(s, ~stored_len);
	if (stored_len) s.pending_buf.set(s.window.subarray(buf, buf + stored_len), s.pending);
	s.pending += stored_len;
};
/** @line 556 */
(e, a, t, n) => {
	(N(e, (Sa << 1) + (n ? 1 : 0), 3),
		la(e),
		se(e, t),
		se(e, ~t),
		t && e.pending_buf.set(e.window.subarray(a, a + t), e.pending),
		(e.pending += t));
};
/** @line 556 */
(t, e, a, i) => {
	(z(t, 0 + +!!i, 3),
		R(t),
		x(t, a),
		x(t, ~a),
		a && t.pending_buf.set(t.window.subarray(e, e + a), t.pending),
		(t.pending += a));
};
/** @line 569 */
(s, buf, stored_len, last) => {
	let opt_lenb, static_lenb;
	let max_blindex = 0;
	if (s.level > 0) {
		if (s.strm.data_type === Z_UNKNOWN) s.strm.data_type = detect_data_type(s);
		build_tree(s, s.l_desc);
		build_tree(s, s.d_desc);
		max_blindex = build_bl_tree(s);
		opt_lenb = (s.opt_len + 3 + 7) >>> 3;
		static_lenb = (s.static_len + 3 + 7) >>> 3;
		if (static_lenb <= opt_lenb || s.strategy === Z_FIXED$1) opt_lenb = static_lenb;
	} else opt_lenb = static_lenb = stored_len + 5;
	if (stored_len + 4 <= opt_lenb && buf !== -1) _tr_stored_block(s, buf, stored_len, last);
	else if (s.strategy === Z_FIXED$1 || static_lenb === opt_lenb) {
		send_bits(s, (STATIC_TREES << 1) + (last ? 1 : 0), 3);
		compress_block(s, static_ltree, static_dtree);
	} else {
		send_bits(s, (DYN_TREES << 1) + (last ? 1 : 0), 3);
		send_all_trees(s, s.l_desc.max_code + 1, s.d_desc.max_code + 1, max_blindex + 1);
		compress_block(s, s.dyn_ltree, s.dyn_dtree);
	}
	init_block(s);
	if (last) bi_windup(s);
};
/** @line 569 */
(e, a, t, n) => {
	let i,
		r,
		o = 0;
	(e.level > 0
		? (e.strm.data_type === Aa && (e.strm.data_type = Ha(e)),
			Be(e, e.l_desc),
			Be(e, e.d_desc),
			(o = La(e)),
			(i = (e.opt_len + 3 + 7) >>> 3),
			(r = (e.static_len + 3 + 7) >>> 3),
			(r <= i || e.strategy === ht) && (i = r))
		: (i = r = t + 5),
		t + 4 <= i && a !== -1
			? ze(e, a, t, n)
			: e.strategy === ht || r === i
				? (N(e, (Pt << 1) + (n ? 1 : 0), 3), ft(e, Z, oe))
				: (N(e, (Ta << 1) + (n ? 1 : 0), 3),
					Ca(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, o + 1),
					ft(e, e.dyn_ltree, e.dyn_dtree)),
		ra(e),
		n && la(e));
};
/** @line 593 */
(s, dist, lc) => {
	s.pending_buf[s.sym_buf + s.sym_next++] = dist;
	s.pending_buf[s.sym_buf + s.sym_next++] = dist >> 8;
	s.pending_buf[s.sym_buf + s.sym_next++] = lc;
	if (dist === 0) s.dyn_ltree[lc * 2]++;
	else {
		s.matches++;
		dist--;
		s.dyn_ltree[(_length_code[lc] + LITERALS + 1) * 2]++;
		s.dyn_dtree[d_code(dist) * 2]++;
	}
	return s.sym_next === s.sym_end;
};
/** @line 593 */
(e, a, t) => (
	(e.pending_buf[e.sym_buf + e.sym_next++] = a),
	(e.pending_buf[e.sym_buf + e.sym_next++] = a >> 8),
	(e.pending_buf[e.sym_buf + e.sym_next++] = t),
	a === 0
		? e.dyn_ltree[t * 2]++
		: (e.matches++, a--, e.dyn_ltree[(fe[t] + je + 1) * 2]++, e.dyn_dtree[aa(a) * 2]++),
	e.sym_next === e.sym_end
);
/** @line 608 */
(adler, buf, len, pos) => {
	let s1 = (adler & 65535) | 0,
		s2 = ((adler >>> 16) & 65535) | 0,
		n = 0;
	while (len !== 0) {
		n = len > 2e3 ? 2e3 : len;
		len -= n;
		do {
			s1 = (s1 + buf[pos++]) | 0;
			s2 = (s2 + s1) | 0;
		} while (--n);
		s1 %= 65521;
		s2 %= 65521;
	}
	return s1 | (s2 << 16) | 0;
};
/** @line 608 */
(e, a, t, n) => {
	let i = (e & 65535) | 0,
		r = ((e >>> 16) & 65535) | 0,
		o = 0;
	for (; t !== 0;) {
		((o = t > 2e3 ? 2e3 : t), (t -= o));
		do ((i = (i + a[n++]) | 0), (r = (r + i) | 0));
		while (--o);
		((i %= 65521), (r %= 65521));
	}
	return i | (r << 16) | 0;
};
/** @line 608 */
(t, e, a, i) => {
	let s = 65535 & t,
		r = (t >>> 16) & 65535,
		n = 0;
	for (; 0 !== a;) {
		((n = a > 2e3 ? 2e3 : a), (a -= n));
		do r = (r + (s = (s + e[i++]) | 0)) | 0;
		while (--n);
		((s %= 65521), (r %= 65521));
	}
	return s | (r << 16);
};
/** @line 624 */
() => {
	const table = new Uint32Array(256 * 8);
	let c;
	for (let n = 0; n < 256; n++) {
		c = n;
		for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ (c >>> 1) : c >>> 1;
		table[n] = c;
	}
	for (let n = 0; n < 256; n++) {
		c = table[n];
		for (let k = 256; k < 256 * 8; k += 256) {
			c = table[c & 255] ^ (c >>> 8);
			table[k + n] = c;
		}
	}
	return table;
};
/** @line 624 */
() => {
	let e = new Uint32Array(2048),
		a;
	for (let t = 0; t < 256; t++) {
		a = t;
		for (let n = 0; n < 8; n++) a = a & 1 ? 3988292384 ^ (a >>> 1) : a >>> 1;
		e[t] = a;
	}
	for (let t = 0; t < 256; t++) {
		a = e[t];
		for (let n = 256; n < 256 * 8; n += 256) ((a = e[a & 255] ^ (a >>> 8)), (e[n + t] = a));
	}
	return e;
};
/** @line 624 */
() => {
	let t,
		e = new Uint32Array(2048);
	for (let a = 0; a < 256; a++) {
		t = a;
		for (let e = 0; e < 8; e++) t = 1 & t ? 0xedb88320 ^ (t >>> 1) : t >>> 1;
		e[a] = t;
	}
	for (let a = 0; a < 256; a++) {
		t = e[a];
		for (let i = 256; i < 2048; i += 256) ((t = e[255 & t] ^ (t >>> 8)), (e[i + a] = t));
	}
	return e;
};
/** @line 642 */
(crc, buf, len, pos) => {
	const t = crcTable;
	const end = pos + len;
	let i = pos;
	crc ^= -1;
	for (const end8 = end - 7; i < end8; i += 8) {
		crc ^= buf[i] | (buf[i + 1] << 8) | (buf[i + 2] << 16) | (buf[i + 3] << 24);
		crc =
			t[1792 + (crc & 255)] ^
			t[1536 + ((crc >>> 8) & 255)] ^
			t[1280 + ((crc >>> 16) & 255)] ^
			t[1024 + (crc >>> 24)] ^
			t[768 + buf[i + 4]] ^
			t[512 + buf[i + 5]] ^
			t[256 + buf[i + 6]] ^
			t[buf[i + 7]];
	}
	for (; i < end; i++) crc = (crc >>> 8) ^ t[(crc ^ buf[i]) & 255];
	return crc ^ -1;
};
/** @line 642 */
(e, a, t, n) => {
	let i = Xa,
		r = n + t,
		o = n;
	e ^= -1;
	for (let _ = r - 7; o < _; o += 8)
		((e ^= a[o] | (a[o + 1] << 8) | (a[o + 2] << 16) | (a[o + 3] << 24)),
			(e =
				i[1792 + (e & 255)] ^
				i[1536 + ((e >>> 8) & 255)] ^
				i[1280 + ((e >>> 16) & 255)] ^
				i[1024 + (e >>> 24)] ^
				i[768 + a[o + 4]] ^
				i[512 + a[o + 5]] ^
				i[256 + a[o + 6]] ^
				i[a[o + 7]]));
	for (; o < r; o++) e = (e >>> 8) ^ i[(e ^ a[o]) & 255];
	return e ^ -1;
};
/** @line 642 */
(t, e, a, i) => {
	let s = i + a,
		r = i;
	t ^= -1;
	for (let a = s - 7; r < a; r += 8)
		((t ^= e[r] | (e[r + 1] << 8) | (e[r + 2] << 16) | (e[r + 3] << 24)),
			(t =
				C[1792 + (255 & t)] ^
				C[1536 + ((t >>> 8) & 255)] ^
				C[1280 + ((t >>> 16) & 255)] ^
				C[1024 + (t >>> 24)] ^
				C[768 + e[r + 4]] ^
				C[512 + e[r + 5]] ^
				C[256 + e[r + 6]] ^
				C[e[r + 7]]));
	for (; r < s; r++) t = (t >>> 8) ^ C[(t ^ e[r]) & 255];
	return -1 ^ t;
};
/** @line 723 */
(s) => {
	let n, m;
	let p;
	let wsize = s.w_size;
	n = s.hash_size;
	p = n;
	do {
		m = s.head[--p];
		s.head[p] = m >= wsize ? m - wsize : 0;
	} while (--n);
	n = wsize;
	p = n;
	do {
		m = s.prev[--p];
		s.prev[p] = m >= wsize ? m - wsize : 0;
	} while (--n);
};
/** @line 723 */
(e) => {
	let a,
		t,
		n,
		i = e.w_size;
	((a = e.hash_size), (n = a));
	do ((t = e.head[--n]), (e.head[n] = t >= i ? t - i : 0));
	while (--a);
	((a = i), (n = a));
	do ((t = e.prev[--n]), (e.prev[n] = t >= i ? t - i : 0));
	while (--a);
};
/** @line 723 */
(t) => {
	let e,
		a,
		i,
		s = t.w_size;
	i = e = t.hash_size;
	do ((a = t.head[--i]), (t.head[i] = a >= s ? a - s : 0));
	while (--e);
	i = e = s;
	do ((a = t.prev[--i]), (t.prev[i] = a >= s ? a - s : 0));
	while (--e);
};
/** @line 741 */
(s, str) => {
	let h;
	if (s.legacy_hash) h = s.ins_h = HASH(s, s.ins_h, s.window[str + MIN_MATCH - 1]);
	else {
		const w = s.window;
		const value = w[str] | (w[str + 1] << 8) | (w[str + 2] << 16) | (w[str + 3] << 24);
		h = s.ins_h = ((Math.imul(value, 66521) + 66521) >>> 16) & s.hash_mask;
	}
	const hash_head = (s.prev[str & s.w_mask] = s.head[h]);
	s.head[h] = str;
	return hash_head;
};
/** @line 741 */
(e, a) => {
	let t;
	if (e.legacy_hash) t = e.ins_h = qe(e, e.ins_h, e.window[a + y - 1]);
	else {
		let i = e.window,
			r = i[a] | (i[a + 1] << 8) | (i[a + 2] << 16) | (i[a + 3] << 24);
		t = e.ins_h = ((Math.imul(r, 66521) + 66521) >>> 16) & e.hash_mask;
	}
	let n = (e.prev[a & e.w_mask] = e.head[t]);
	return ((e.head[t] = a), n);
};
/** @line 741 */
(t, e) => {
	let a;
	if (t.legacy_hash) a = t.ins_h = tu(t, t.ins_h, t.window[e + 3 - 1]);
	else {
		let i = t.window;
		a = t.ins_h =
			((Math.imul(i[e] | (i[e + 1] << 8) | (i[e + 2] << 16) | (i[e + 3] << 24), 66521) + 66521) >>>
				16) &
			t.hash_mask;
	}
	let i = (t.prev[e & t.w_mask] = t.head[a]);
	return ((t.head[a] = e), i);
};
/** @line 753 */
(strm) => {
	const s = strm.state;
	let len = s.pending;
	if (len > strm.avail_out) len = strm.avail_out;
	if (len === 0) return;
	strm.output.set(s.pending_buf.subarray(s.pending_out, s.pending_out + len), strm.next_out);
	strm.next_out += len;
	s.pending_out += len;
	strm.total_out += len;
	strm.avail_out -= len;
	s.pending -= len;
	if (s.pending === 0) s.pending_out = 0;
};
/** @line 753 */
(e) => {
	let a = e.state,
		t = a.pending;
	(t > e.avail_out && (t = e.avail_out),
		t !== 0 &&
			(e.output.set(a.pending_buf.subarray(a.pending_out, a.pending_out + t), e.next_out),
			(e.next_out += t),
			(a.pending_out += t),
			(e.total_out += t),
			(e.avail_out -= t),
			(a.pending -= t),
			a.pending === 0 && (a.pending_out = 0)));
};
/** @line 753 */
(t) => {
	let e = t.state,
		a = e.pending;
	(a > t.avail_out && (a = t.avail_out),
		0 !== a &&
			(t.output.set(e.pending_buf.subarray(e.pending_out, e.pending_out + a), t.next_out),
			(t.next_out += a),
			(e.pending_out += a),
			(t.total_out += a),
			(t.avail_out -= a),
			(e.pending -= a),
			0 === e.pending && (e.pending_out = 0)));
};
/** @line 766 */
(s, last) => {
	_tr_flush_block(s, s.block_start >= 0 ? s.block_start : -1, s.strstart - s.block_start, last);
	s.block_start = s.strstart;
	flush_pending(s.strm);
};
/** @line 766 */
(e, a) => {
	(Za(e, e.block_start >= 0 ? e.block_start : -1, e.strstart - e.block_start, a),
		(e.block_start = e.strstart),
		O(e.strm));
};
/** @line 766 */
(t, e) => {
	var a, i;
	let s, r, n;
	((a = t.block_start >= 0 ? t.block_start : -1),
		(i = t.strstart - t.block_start),
		(n = 0),
		t.level > 0
			? (2 === t.strm.data_type &&
					(t.strm.data_type = ((t) => {
						let e,
							a = 0xf3ffc07f;
						for (e = 0; e <= 31; e++, a >>>= 1) if (1 & a && 0 !== t.dyn_ltree[2 * e]) return 0;
						if (0 !== t.dyn_ltree[18] || 0 !== t.dyn_ltree[20] || 0 !== t.dyn_ltree[26]) return 1;
						for (e = 32; e < 256; e++) if (0 !== t.dyn_ltree[2 * e]) return 1;
						return 0;
					})(t)),
				Z(t, t.l_desc),
				Z(t, t.d_desc),
				(n = ((t) => {
					let e;
					for (
						O(t, t.dyn_ltree, t.l_desc.max_code),
							O(t, t.dyn_dtree, t.d_desc.max_code),
							Z(t, t.bl_desc),
							e = 18;
						e >= 3 && 0 === t.bl_tree[2 * u[e] + 1];
						e--
					);
					return ((t.opt_len += 3 * (e + 1) + 5 + 5 + 4), e);
				})(t)),
				(s = (t.opt_len + 3 + 7) >>> 3),
				((r = (t.static_len + 3 + 7) >>> 3) <= s || 4 === t.strategy) && (s = r))
			: (s = r = i + 5),
		i + 4 <= s && -1 !== a
			? F(t, a, i, e)
			: 4 === t.strategy || r === s
				? (z(t, 2 + +!!e, 3), I(t, c, w))
				: (z(t, 4 + +!!e, 3),
					((t, e, a, i) => {
						let s;
						for (z(t, e - 257, 5), z(t, a - 1, 5), z(t, i - 4, 4), s = 0; s < i; s++)
							z(t, t.bl_tree[2 * u[s] + 1], 3);
						(L(t, t.dyn_ltree, e - 1), L(t, t.dyn_dtree, a - 1));
					})(t, t.l_desc.max_code + 1, t.d_desc.max_code + 1, n + 1),
					I(t, t.dyn_ltree, t.dyn_dtree)),
		B(t),
		e && R(t),
		(t.block_start = t.strstart),
		tw(t.strm));
};
/** @line 774 */
(s, b) => {
	s.pending_buf[s.pending++] = (b >>> 8) & 255;
	s.pending_buf[s.pending++] = b & 255;
};
/** @line 774 */
(e, a) => {
	((e.pending_buf[e.pending++] = (a >>> 8) & 255), (e.pending_buf[e.pending++] = a & 255));
};
/** @line 778 */
(strm, buf, start, size) => {
	let len = strm.avail_in;
	if (len > size) len = size;
	if (len === 0) return 0;
	strm.avail_in -= len;
	buf.set(strm.input.subarray(strm.next_in, strm.next_in + len), start);
	if (strm.state.wrap === 1) strm.adler = adler32(strm.adler, buf, len, start);
	else if (strm.state.wrap === 2) strm.adler = crc32(strm.adler, buf, len, start);
	strm.next_in += len;
	strm.total_in += len;
	return len;
};
/** @line 778 */
(e, a, t, n) => {
	let i = e.avail_in;
	return (
		i > n && (i = n),
		i === 0
			? 0
			: ((e.avail_in -= i),
				a.set(e.input.subarray(e.next_in, e.next_in + i), t),
				e.state.wrap === 1
					? (e.adler = ue(e.adler, a, i, t))
					: e.state.wrap === 2 && (e.adler = I(e.adler, a, i, t)),
				(e.next_in += i),
				(e.total_in += i),
				i)
	);
};
/** @line 778 */
(t, e, a, i) => {
	let s = t.avail_in;
	return (s > i && (s = i), 0 === s)
		? 0
		: ((t.avail_in -= s),
			e.set(t.input.subarray(t.next_in, t.next_in + s), a),
			1 === t.state.wrap
				? (t.adler = H(t.adler, e, s, a))
				: 2 === t.state.wrap && (t.adler = N(t.adler, e, s, a)),
			(t.next_in += s),
			(t.total_in += s),
			s);
};
/** @line 790 */
(s, cur_match) => {
	let chain_length = s.max_chain_length;
	let scan = s.strstart;
	let match;
	let len;
	let best_len = s.prev_length;
	let nice_match = s.nice_match;
	const limit = s.strstart > s.w_size - MIN_LOOKAHEAD ? s.strstart - (s.w_size - MIN_LOOKAHEAD) : 0;
	const _win = s.window;
	const wmask = s.w_mask;
	const prev = s.prev;
	const strend = s.strstart + MAX_MATCH;
	let scan_end1 = _win[scan + best_len - 1];
	let scan_end = _win[scan + best_len];
	if (s.prev_length >= s.good_match) chain_length >>= 2;
	if (nice_match > s.lookahead) nice_match = s.lookahead;
	do {
		match = cur_match;
		if (
			_win[match + best_len] !== scan_end ||
			_win[match + best_len - 1] !== scan_end1 ||
			_win[match] !== _win[scan] ||
			_win[++match] !== _win[scan + 1]
		)
			continue;
		scan += 2;
		match++;
		do;
		while (
			_win[++scan] === _win[++match] &&
			_win[++scan] === _win[++match] &&
			_win[++scan] === _win[++match] &&
			_win[++scan] === _win[++match] &&
			_win[++scan] === _win[++match] &&
			_win[++scan] === _win[++match] &&
			_win[++scan] === _win[++match] &&
			_win[++scan] === _win[++match] &&
			scan < strend
		);
		len = MAX_MATCH - (strend - scan);
		scan = strend - MAX_MATCH;
		if (len > best_len) {
			s.match_start = cur_match;
			best_len = len;
			if (len >= nice_match) break;
			scan_end1 = _win[scan + best_len - 1];
			scan_end = _win[scan + best_len];
		}
	} while ((cur_match = prev[cur_match & wmask]) > limit && --chain_length !== 0);
	if (best_len <= s.lookahead) return best_len;
	return s.lookahead;
};
/** @line 790 */
(e, a) => {
	let t = e.max_chain_length,
		n = e.strstart,
		i,
		r,
		o = e.prev_length,
		_ = e.nice_match,
		f = e.strstart > e.w_size - M ? e.strstart - (e.w_size - M) : 0,
		l = e.window,
		h = e.w_mask,
		z = e.prev,
		s = e.strstart + G,
		d = l[n + o - 1],
		A = l[n + o];
	(e.prev_length >= e.good_match && (t >>= 2), _ > e.lookahead && (_ = e.lookahead));
	do
		if (
			((i = a), !(l[i + o] !== A || l[i + o - 1] !== d || l[i] !== l[n] || l[++i] !== l[n + 1]))
		) {
			((n += 2), i++);
			do;
			while (
				l[++n] === l[++i] &&
				l[++n] === l[++i] &&
				l[++n] === l[++i] &&
				l[++n] === l[++i] &&
				l[++n] === l[++i] &&
				l[++n] === l[++i] &&
				l[++n] === l[++i] &&
				l[++n] === l[++i] &&
				n < s
			);
			if (((r = G - (s - n)), (n = s - G), r > o)) {
				if (((e.match_start = a), (o = r), r >= _)) break;
				((d = l[n + o - 1]), (A = l[n + o]));
			}
		}
	while ((a = z[a & h]) > f && --t !== 0);
	return o <= e.lookahead ? o : e.lookahead;
};
/** @line 790 */
(t, e) => {
	let a,
		i,
		s = t.max_chain_length,
		r = t.strstart,
		n = t.prev_length,
		l = t.nice_match,
		h = t.strstart > t.w_size - 262 ? t.strstart - (t.w_size - 262) : 0,
		o = t.window,
		d = t.w_mask,
		_ = t.prev,
		f = t.strstart + 258,
		u = o[r + n - 1],
		c = o[r + n];
	(t.prev_length >= t.good_match && (s >>= 2), l > t.lookahead && (l = t.lookahead));
	do {
		if (o[(a = e) + n] !== c || o[a + n - 1] !== u || o[a] !== o[r] || o[++a] !== o[r + 1])
			continue;
		((r += 2), a++);
		do;
		while (
			o[++r] === o[++a] &&
			o[++r] === o[++a] &&
			o[++r] === o[++a] &&
			o[++r] === o[++a] &&
			o[++r] === o[++a] &&
			o[++r] === o[++a] &&
			o[++r] === o[++a] &&
			o[++r] === o[++a] &&
			r < f
		);
		if (((i = 258 - (f - r)), (r = f - 258), i > n)) {
			if (((t.match_start = e), (n = i), i >= l)) break;
			((u = o[r + n - 1]), (c = o[r + n]));
		}
	} while ((e = _[e & d]) > h && 0 != --s);
	return n <= t.lookahead ? n : t.lookahead;
};
/** @line 826 */
(s) => {
	const _w_size = s.w_size;
	let n, more, str;
	do {
		more = s.window_size - s.lookahead - s.strstart;
		if (s.strstart >= _w_size + (_w_size - MIN_LOOKAHEAD)) {
			s.window.set(s.window.subarray(_w_size, _w_size + _w_size - more), 0);
			s.match_start -= _w_size;
			s.strstart -= _w_size;
			s.block_start -= _w_size;
			if (s.insert > s.strstart) s.insert = s.strstart;
			slide_hash(s);
			more += _w_size;
		}
		if (s.strm.avail_in === 0) break;
		n = read_buf(s.strm, s.window, s.strstart + s.lookahead, more);
		s.lookahead += n;
		if (!s.legacy_hash) {
			if (s.lookahead + s.insert > MIN_MATCH) {
				str = s.strstart - s.insert;
				while (s.insert) {
					INSERT_STRING(s, str);
					str++;
					s.insert--;
					if (s.lookahead + s.insert <= MIN_MATCH) break;
				}
			}
		} else if (s.lookahead + s.insert >= MIN_MATCH) {
			str = s.strstart - s.insert;
			s.ins_h = s.window[str];
			s.ins_h = HASH(s, s.ins_h, s.window[str + 1]);
			while (s.insert) {
				INSERT_STRING(s, str);
				str++;
				s.insert--;
				if (s.lookahead + s.insert < MIN_MATCH) break;
			}
		}
	} while (s.lookahead < MIN_LOOKAHEAD && s.strm.avail_in !== 0);
};
/** @line 826 */
(e) => {
	let a = e.w_size,
		t,
		n,
		i;
	do {
		if (
			((n = e.window_size - e.lookahead - e.strstart),
			e.strstart >= a + (a - M) &&
				(e.window.set(e.window.subarray(a, a + a - n), 0),
				(e.match_start -= a),
				(e.strstart -= a),
				(e.block_start -= a),
				e.insert > e.strstart && (e.insert = e.strstart),
				wi(e),
				(n += a)),
			e.strm.avail_in === 0)
		)
			break;
		if (
			((t = Ge(e.strm, e.window, e.strstart + e.lookahead, n)), (e.lookahead += t), e.legacy_hash)
		) {
			if (e.lookahead + e.insert >= y)
				for (
					i = e.strstart - e.insert,
						e.ins_h = e.window[i],
						e.ins_h = qe(e, e.ins_h, e.window[i + 1]);
					e.insert && (W(e, i), i++, e.insert--, !(e.lookahead + e.insert < y));
				);
		} else if (e.lookahead + e.insert > y)
			for (
				i = e.strstart - e.insert;
				e.insert && (W(e, i), i++, e.insert--, !(e.lookahead + e.insert <= y));
			);
	} while (e.lookahead < M && e.strm.avail_in !== 0);
};
/** @line 826 */
(t) => {
	let e,
		a,
		i,
		s = t.w_size;
	do {
		if (
			((a = t.window_size - t.lookahead - t.strstart),
			t.strstart >= s + (s - 262) &&
				(t.window.set(t.window.subarray(s, s + s - a), 0),
				(t.match_start -= s),
				(t.strstart -= s),
				(t.block_start -= s),
				t.insert > t.strstart && (t.insert = t.strstart),
				tf(t),
				(a += s)),
			0 === t.strm.avail_in)
		)
			break;
		if (
			((e = tp(t.strm, t.window, t.strstart + t.lookahead, a)), (t.lookahead += e), t.legacy_hash)
		) {
			if (t.lookahead + t.insert >= 3)
				for (
					i = t.strstart - t.insert,
						t.ins_h = t.window[i],
						t.ins_h = tu(t, t.ins_h, t.window[i + 1]);
					t.insert && (tc(t, i), i++, t.insert--, !(t.lookahead + t.insert < 3));
				);
		} else if (t.lookahead + t.insert > 3)
			for (
				i = t.strstart - t.insert;
				t.insert && (tc(t, i), i++, t.insert--, !(t.lookahead + t.insert <= 3));
			);
	} while (t.lookahead < 262 && 0 !== t.strm.avail_in);
};
/** @line 866 */
(s, flush) => {
	let min_block = s.pending_buf_size - 5 > s.w_size ? s.w_size : s.pending_buf_size - 5;
	let len,
		left,
		have,
		last = 0;
	let used = s.strm.avail_in;
	do {
		len = 65535;
		have = (s.bi_valid + 42) >> 3;
		if (s.strm.avail_out < have) break;
		have = s.strm.avail_out - have;
		left = s.strstart - s.block_start;
		if (len > left + s.strm.avail_in) len = left + s.strm.avail_in;
		if (len > have) len = have;
		if (
			len < min_block &&
			((len === 0 && flush !== 4) || flush === 0 || len !== left + s.strm.avail_in)
		)
			break;
		last = flush === 4 && len === left + s.strm.avail_in ? 1 : 0;
		_tr_stored_block(s, 0, 0, last);
		s.pending_buf[s.pending - 4] = len;
		s.pending_buf[s.pending - 3] = len >> 8;
		s.pending_buf[s.pending - 2] = ~len;
		s.pending_buf[s.pending - 1] = ~len >> 8;
		flush_pending(s.strm);
		if (left) {
			if (left > len) left = len;
			s.strm.output.set(s.window.subarray(s.block_start, s.block_start + left), s.strm.next_out);
			s.strm.next_out += left;
			s.strm.avail_out -= left;
			s.strm.total_out += left;
			s.block_start += left;
			len -= left;
		}
		if (len) {
			read_buf(s.strm, s.strm.output, s.strm.next_out, len);
			s.strm.next_out += len;
			s.strm.avail_out -= len;
			s.strm.total_out += len;
		}
	} while (last === 0);
	used -= s.strm.avail_in;
	if (used) {
		if (used >= s.w_size) {
			s.matches = 2;
			s.window.set(s.strm.input.subarray(s.strm.next_in - s.w_size, s.strm.next_in), 0);
			s.strstart = s.w_size;
			s.insert = s.strstart;
		} else {
			if (s.window_size - s.strstart <= used) {
				s.strstart -= s.w_size;
				s.window.set(s.window.subarray(s.w_size, s.w_size + s.strstart), 0);
				if (s.matches < 2) s.matches++;
				if (s.insert > s.strstart) s.insert = s.strstart;
			}
			s.window.set(s.strm.input.subarray(s.strm.next_in - used, s.strm.next_in), s.strstart);
			s.strstart += used;
			s.insert += used > s.w_size - s.insert ? s.w_size - s.insert : used;
		}
		s.block_start = s.strstart;
	}
	if (s.high_water < s.strstart) s.high_water = s.strstart;
	if (last) return BS_FINISH_DONE;
	if (flush !== 0 && flush !== 4 && s.strm.avail_in === 0 && s.strstart === s.block_start)
		return BS_BLOCK_DONE;
	have = s.window_size - s.strstart;
	if (s.strm.avail_in > have && s.block_start >= s.w_size) {
		s.block_start -= s.w_size;
		s.strstart -= s.w_size;
		s.window.set(s.window.subarray(s.w_size, s.w_size + s.strstart), 0);
		if (s.matches < 2) s.matches++;
		have += s.w_size;
		if (s.insert > s.strstart) s.insert = s.strstart;
	}
	if (have > s.strm.avail_in) have = s.strm.avail_in;
	if (have) {
		read_buf(s.strm, s.window, s.strstart, have);
		s.strstart += have;
		s.insert += have > s.w_size - s.insert ? s.w_size - s.insert : have;
	}
	if (s.high_water < s.strstart) s.high_water = s.strstart;
	have = (s.bi_valid + 42) >> 3;
	have = s.pending_buf_size - have > 65535 ? 65535 : s.pending_buf_size - have;
	min_block = have > s.w_size ? s.w_size : have;
	left = s.strstart - s.block_start;
	if (
		left >= min_block ||
		((left || flush === 4) && flush !== 0 && s.strm.avail_in === 0 && left <= have)
	) {
		len = left > have ? have : left;
		last = flush === 4 && s.strm.avail_in === 0 && len === left ? 1 : 0;
		_tr_stored_block(s, s.block_start, len, last);
		s.block_start += len;
		flush_pending(s.strm);
	}
	return last ? BS_FINISH_STARTED : BS_NEED_MORE;
};
/** @line 866 */
(e, a) => {
	let t = e.pending_buf_size - 5 > e.w_size ? e.w_size : e.pending_buf_size - 5,
		n,
		i,
		r,
		o = 0,
		_ = e.strm.avail_in;
	do {
		if (
			((n = 65535),
			(r = (e.bi_valid + 42) >> 3),
			e.strm.avail_out < r ||
				((r = e.strm.avail_out - r),
				(i = e.strstart - e.block_start),
				n > i + e.strm.avail_in && (n = i + e.strm.avail_in),
				n > r && (n = r),
				n < t && ((n === 0 && a !== 4) || a === 0 || n !== i + e.strm.avail_in)))
		)
			break;
		((o = a === 4 && n === i + e.strm.avail_in ? 1 : 0),
			ze(e, 0, 0, o),
			(e.pending_buf[e.pending - 4] = n),
			(e.pending_buf[e.pending - 3] = n >> 8),
			(e.pending_buf[e.pending - 2] = ~n),
			(e.pending_buf[e.pending - 1] = ~n >> 8),
			O(e.strm),
			i &&
				(i > n && (i = n),
				e.strm.output.set(e.window.subarray(e.block_start, e.block_start + i), e.strm.next_out),
				(e.strm.next_out += i),
				(e.strm.avail_out -= i),
				(e.strm.total_out += i),
				(e.block_start += i),
				(n -= i)),
			n &&
				(Ge(e.strm, e.strm.output, e.strm.next_out, n),
				(e.strm.next_out += n),
				(e.strm.avail_out -= n),
				(e.strm.total_out += n)));
	} while (o === 0);
	return (
		(_ -= e.strm.avail_in),
		_ &&
			(_ >= e.w_size
				? ((e.matches = 2),
					e.window.set(e.strm.input.subarray(e.strm.next_in - e.w_size, e.strm.next_in), 0),
					(e.strstart = e.w_size),
					(e.insert = e.strstart))
				: (e.window_size - e.strstart <= _ &&
						((e.strstart -= e.w_size),
						e.window.set(e.window.subarray(e.w_size, e.w_size + e.strstart), 0),
						e.matches < 2 && e.matches++,
						e.insert > e.strstart && (e.insert = e.strstart)),
					e.window.set(e.strm.input.subarray(e.strm.next_in - _, e.strm.next_in), e.strstart),
					(e.strstart += _),
					(e.insert += _ > e.w_size - e.insert ? e.w_size - e.insert : _)),
			(e.block_start = e.strstart)),
		e.high_water < e.strstart && (e.high_water = e.strstart),
		o
			? ie
			: a !== 0 && a !== 4 && e.strm.avail_in === 0 && e.strstart === e.block_start
				? ae
				: ((r = e.window_size - e.strstart),
					e.strm.avail_in > r &&
						e.block_start >= e.w_size &&
						((e.block_start -= e.w_size),
						(e.strstart -= e.w_size),
						e.window.set(e.window.subarray(e.w_size, e.w_size + e.strstart), 0),
						e.matches < 2 && e.matches++,
						(r += e.w_size),
						e.insert > e.strstart && (e.insert = e.strstart)),
					r > e.strm.avail_in && (r = e.strm.avail_in),
					r &&
						(Ge(e.strm, e.window, e.strstart, r),
						(e.strstart += r),
						(e.insert += r > e.w_size - e.insert ? e.w_size - e.insert : r)),
					e.high_water < e.strstart && (e.high_water = e.strstart),
					(r = (e.bi_valid + 42) >> 3),
					(r = e.pending_buf_size - r > 65535 ? 65535 : e.pending_buf_size - r),
					(t = r > e.w_size ? e.w_size : r),
					(i = e.strstart - e.block_start),
					(i >= t || ((i || a === 4) && a !== 0 && e.strm.avail_in === 0 && i <= r)) &&
						((n = i > r ? r : i),
						(o = a === 4 && e.strm.avail_in === 0 && n === i ? 1 : 0),
						ze(e, e.block_start, n, o),
						(e.block_start += n),
						O(e.strm)),
					o ? j : R)
	);
};
/** @line 866 */
(t, e) => {
	let a = t.pending_buf_size - 5 > t.w_size ? t.w_size : t.pending_buf_size - 5,
		i,
		s,
		r,
		n = 0,
		l = t.strm.avail_in;
	do {
		if (
			((i = 65535),
			(r = (t.bi_valid + 42) >> 3),
			t.strm.avail_out < r ||
				((r = t.strm.avail_out - r),
				i > (s = t.strstart - t.block_start) + t.strm.avail_in && (i = s + t.strm.avail_in),
				i > r && (i = r),
				i < a && ((0 === i && 4 !== e) || 0 === e || i !== s + t.strm.avail_in)))
		)
			break;
		((n = +(4 === e && i === s + t.strm.avail_in)),
			F(t, 0, 0, n),
			(t.pending_buf[t.pending - 4] = i),
			(t.pending_buf[t.pending - 3] = i >> 8),
			(t.pending_buf[t.pending - 2] = ~i),
			(t.pending_buf[t.pending - 1] = ~i >> 8),
			tw(t.strm),
			s &&
				(s > i && (s = i),
				t.strm.output.set(t.window.subarray(t.block_start, t.block_start + s), t.strm.next_out),
				(t.strm.next_out += s),
				(t.strm.avail_out -= s),
				(t.strm.total_out += s),
				(t.block_start += s),
				(i -= s)),
			i &&
				(tp(t.strm, t.strm.output, t.strm.next_out, i),
				(t.strm.next_out += i),
				(t.strm.avail_out -= i),
				(t.strm.total_out += i)));
	} while (0 === n);
	return ((l -= t.strm.avail_in) &&
		(l >= t.w_size
			? ((t.matches = 2),
				t.window.set(t.strm.input.subarray(t.strm.next_in - t.w_size, t.strm.next_in), 0),
				(t.strstart = t.w_size),
				(t.insert = t.strstart))
			: (t.window_size - t.strstart <= l &&
					((t.strstart -= t.w_size),
					t.window.set(t.window.subarray(t.w_size, t.w_size + t.strstart), 0),
					t.matches < 2 && t.matches++,
					t.insert > t.strstart && (t.insert = t.strstart)),
				t.window.set(t.strm.input.subarray(t.strm.next_in - l, t.strm.next_in), t.strstart),
				(t.strstart += l),
				(t.insert += l > t.w_size - t.insert ? t.w_size - t.insert : l)),
		(t.block_start = t.strstart)),
	t.high_water < t.strstart && (t.high_water = t.strstart),
	n)
		? 4
		: 0 !== e && 4 !== e && 0 === t.strm.avail_in && t.strstart === t.block_start
			? 2
			: ((r = t.window_size - t.strstart),
				t.strm.avail_in > r &&
					t.block_start >= t.w_size &&
					((t.block_start -= t.w_size),
					(t.strstart -= t.w_size),
					t.window.set(t.window.subarray(t.w_size, t.w_size + t.strstart), 0),
					t.matches < 2 && t.matches++,
					(r += t.w_size),
					t.insert > t.strstart && (t.insert = t.strstart)),
				r > t.strm.avail_in && (r = t.strm.avail_in),
				r &&
					(tp(t.strm, t.window, t.strstart, r),
					(t.strstart += r),
					(t.insert += r > t.w_size - t.insert ? t.w_size - t.insert : r)),
				t.high_water < t.strstart && (t.high_water = t.strstart),
				(r = (t.bi_valid + 42) >> 3),
				(a =
					(r = t.pending_buf_size - r > 65535 ? 65535 : t.pending_buf_size - r) > t.w_size
						? t.w_size
						: r),
				((s = t.strstart - t.block_start) >= a ||
					((s || 4 === e) && 0 !== e && 0 === t.strm.avail_in && s <= r)) &&
					((i = s > r ? r : s),
					(n = +(4 === e && 0 === t.strm.avail_in && i === s)),
					F(t, t.block_start, i, n),
					(t.block_start += i),
					tw(t.strm)),
				n ? 3 : 1);
};
/** @line 954 */
(s, flush) => {
	let hash_head;
	let bflush;
	for (;;) {
		if (s.lookahead < MIN_LOOKAHEAD) {
			fill_window(s);
			if (s.lookahead < MIN_LOOKAHEAD && flush === 0) return BS_NEED_MORE;
			if (s.lookahead === 0) break;
		}
		hash_head = 0;
		if (s.lookahead >= MIN_MATCH) hash_head = INSERT_STRING(s, s.strstart);
		if (hash_head !== 0 && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD)
			s.match_length = longest_match(s, hash_head);
		if (s.match_length >= MIN_MATCH) {
			bflush = _tr_tally(s, s.strstart - s.match_start, s.match_length - MIN_MATCH);
			s.lookahead -= s.match_length;
			if (s.match_length <= s.max_lazy_match && s.lookahead >= MIN_MATCH) {
				s.match_length--;
				do {
					s.strstart++;
					hash_head = INSERT_STRING(s, s.strstart);
				} while (--s.match_length !== 0);
				s.strstart++;
			} else {
				s.strstart += s.match_length;
				s.match_length = 0;
				if (s.legacy_hash) {
					s.ins_h = s.window[s.strstart];
					s.ins_h = HASH(s, s.ins_h, s.window[s.strstart + 1]);
				}
			}
		} else {
			bflush = _tr_tally(s, 0, s.window[s.strstart]);
			s.lookahead--;
			s.strstart++;
		}
		if (bflush) {
			flush_block_only(s, false);
			if (s.strm.avail_out === 0) return BS_NEED_MORE;
		}
	}
	s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
	if (flush === 4) {
		flush_block_only(s, true);
		if (s.strm.avail_out === 0) return BS_FINISH_STARTED;
		return BS_FINISH_DONE;
	}
	if (s.sym_next) {
		flush_block_only(s, false);
		if (s.strm.avail_out === 0) return BS_NEED_MORE;
	}
	return BS_BLOCK_DONE;
};
/** @line 954 */
(e, a) => {
	let t, n;
	for (;;) {
		if (e.lookahead < M) {
			if ((ee(e), e.lookahead < M && a === 0)) return R;
			if (e.lookahead === 0) break;
		}
		if (
			((t = 0),
			e.lookahead >= y && (t = W(e, e.strstart)),
			t !== 0 && e.strstart - t <= e.w_size - M && (e.match_length = ha(e, t)),
			e.match_length >= y)
		)
			if (
				((n = X(e, e.strstart - e.match_start, e.match_length - y)),
				(e.lookahead -= e.match_length),
				e.match_length <= e.max_lazy_match && e.lookahead >= y)
			) {
				e.match_length--;
				do (e.strstart++, (t = W(e, e.strstart)));
				while (--e.match_length !== 0);
				e.strstart++;
			} else
				((e.strstart += e.match_length),
					(e.match_length = 0),
					e.legacy_hash &&
						((e.ins_h = e.window[e.strstart]),
						(e.ins_h = qe(e, e.ins_h, e.window[e.strstart + 1]))));
		else ((n = X(e, 0, e.window[e.strstart])), e.lookahead--, e.strstart++);
		if (n && (L(e, !1), e.strm.avail_out === 0)) return R;
	}
	return (
		(e.insert = e.strstart < y - 1 ? e.strstart : y - 1),
		a === 4
			? (L(e, !0), e.strm.avail_out === 0 ? j : ie)
			: e.sym_next && (L(e, !1), e.strm.avail_out === 0)
				? R
				: ae
	);
};
/** @line 954 */
(t, e) => {
	let a, i;
	for (;;) {
		if (t.lookahead < 262) {
			if ((tv(t), t.lookahead < 262 && 0 === e)) return 1;
			if (0 === t.lookahead) break;
		}
		if (
			((a = 0),
			t.lookahead >= 3 && (a = tc(t, t.strstart)),
			0 !== a && t.strstart - a <= t.w_size - 262 && (t.match_length = tk(t, a)),
			t.match_length >= 3)
		)
			if (
				((i = j(t, t.strstart - t.match_start, t.match_length - 3)),
				(t.lookahead -= t.match_length),
				t.match_length <= t.max_lazy_match && t.lookahead >= 3)
			) {
				t.match_length--;
				do (t.strstart++, (a = tc(t, t.strstart)));
				while (0 != --t.match_length);
				t.strstart++;
			} else
				((t.strstart += t.match_length),
					(t.match_length = 0),
					t.legacy_hash &&
						((t.ins_h = t.window[t.strstart]),
						(t.ins_h = tu(t, t.ins_h, t.window[t.strstart + 1]))));
		else ((i = j(t, 0, t.window[t.strstart])), t.lookahead--, t.strstart++);
		if (i && (tb(t, !1), 0 === t.strm.avail_out)) return 1;
	}
	return ((t.insert = t.strstart < 2 ? t.strstart : 2), 4 === e)
		? (tb(t, !0), 0 === t.strm.avail_out)
			? 3
			: 4
		: t.sym_next && (tb(t, !1), 0 === t.strm.avail_out)
			? 1
			: 2;
};
/** @line 1012 */
(s, flush) => {
	let hash_head;
	let bflush;
	let max_insert;
	for (;;) {
		if (s.lookahead < MIN_LOOKAHEAD) {
			fill_window(s);
			if (s.lookahead < MIN_LOOKAHEAD && flush === 0) return BS_NEED_MORE;
			if (s.lookahead === 0) break;
		}
		hash_head = 0;
		if (s.lookahead >= MIN_MATCH) hash_head = INSERT_STRING(s, s.strstart);
		s.prev_length = s.match_length;
		s.prev_match = s.match_start;
		s.match_length = MIN_MATCH - 1;
		if (
			hash_head !== 0 &&
			s.prev_length < s.max_lazy_match &&
			s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD
		) {
			s.match_length = longest_match(s, hash_head);
			if (
				s.match_length <= 5 &&
				(s.strategy === 1 || (s.match_length === MIN_MATCH && s.strstart - s.match_start > 4096))
			)
				s.match_length = MIN_MATCH - 1;
		}
		if (s.prev_length >= MIN_MATCH && s.match_length <= s.prev_length) {
			max_insert = s.strstart + s.lookahead - MIN_MATCH;
			bflush = _tr_tally(s, s.strstart - 1 - s.prev_match, s.prev_length - MIN_MATCH);
			s.lookahead -= s.prev_length - 1;
			s.prev_length -= 2;
			do if (++s.strstart <= max_insert) hash_head = INSERT_STRING(s, s.strstart);
			while (--s.prev_length !== 0);
			s.match_available = 0;
			s.match_length = MIN_MATCH - 1;
			s.strstart++;
			if (bflush) {
				flush_block_only(s, false);
				if (s.strm.avail_out === 0) return BS_NEED_MORE;
			}
		} else if (s.match_available) {
			bflush = _tr_tally(s, 0, s.window[s.strstart - 1]);
			if (bflush) flush_block_only(s, false);
			s.strstart++;
			s.lookahead--;
			if (s.strm.avail_out === 0) return BS_NEED_MORE;
		} else {
			s.match_available = 1;
			s.strstart++;
			s.lookahead--;
		}
	}
	if (s.match_available) {
		bflush = _tr_tally(s, 0, s.window[s.strstart - 1]);
		s.match_available = 0;
	}
	s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
	if (flush === 4) {
		flush_block_only(s, true);
		if (s.strm.avail_out === 0) return BS_FINISH_STARTED;
		return BS_FINISH_DONE;
	}
	if (s.sym_next) {
		flush_block_only(s, false);
		if (s.strm.avail_out === 0) return BS_NEED_MORE;
	}
	return BS_BLOCK_DONE;
};
/** @line 1012 */
(e, a) => {
	let t, n, i;
	for (;;) {
		if (e.lookahead < M) {
			if ((ee(e), e.lookahead < M && a === 0)) return R;
			if (e.lookahead === 0) break;
		}
		if (
			((t = 0),
			e.lookahead >= y && (t = W(e, e.strstart)),
			(e.prev_length = e.match_length),
			(e.prev_match = e.match_start),
			(e.match_length = y - 1),
			t !== 0 &&
				e.prev_length < e.max_lazy_match &&
				e.strstart - t <= e.w_size - M &&
				((e.match_length = ha(e, t)),
				e.match_length <= 5 &&
					(e.strategy === 1 || (e.match_length === y && e.strstart - e.match_start > 4096)) &&
					(e.match_length = y - 1)),
			e.prev_length >= y && e.match_length <= e.prev_length)
		) {
			((i = e.strstart + e.lookahead - y),
				(n = X(e, e.strstart - 1 - e.prev_match, e.prev_length - y)),
				(e.lookahead -= e.prev_length - 1),
				(e.prev_length -= 2));
			do ++e.strstart <= i && (t = W(e, e.strstart));
			while (--e.prev_length !== 0);
			if (
				((e.match_available = 0),
				(e.match_length = y - 1),
				e.strstart++,
				n && (L(e, !1), e.strm.avail_out === 0))
			)
				return R;
		} else if (e.match_available) {
			if (
				((n = X(e, 0, e.window[e.strstart - 1])),
				n && L(e, !1),
				e.strstart++,
				e.lookahead--,
				e.strm.avail_out === 0)
			)
				return R;
		} else ((e.match_available = 1), e.strstart++, e.lookahead--);
	}
	return (
		e.match_available && ((n = X(e, 0, e.window[e.strstart - 1])), (e.match_available = 0)),
		(e.insert = e.strstart < y - 1 ? e.strstart : y - 1),
		a === 4
			? (L(e, !0), e.strm.avail_out === 0 ? j : ie)
			: e.sym_next && (L(e, !1), e.strm.avail_out === 0)
				? R
				: ae
	);
};
/** @line 1012 */
(t, e) => {
	let a, i, s;
	for (;;) {
		if (t.lookahead < 262) {
			if ((tv(t), t.lookahead < 262 && 0 === e)) return 1;
			if (0 === t.lookahead) break;
		}
		if (
			((a = 0),
			t.lookahead >= 3 && (a = tc(t, t.strstart)),
			(t.prev_length = t.match_length),
			(t.prev_match = t.match_start),
			(t.match_length = 2),
			0 !== a &&
				t.prev_length < t.max_lazy_match &&
				t.strstart - a <= t.w_size - 262 &&
				((t.match_length = tk(t, a)),
				t.match_length <= 5 &&
					(1 === t.strategy || (3 === t.match_length && t.strstart - t.match_start > 4096)) &&
					(t.match_length = 2)),
			t.prev_length >= 3 && t.match_length <= t.prev_length)
		) {
			((s = t.strstart + t.lookahead - 3),
				(i = j(t, t.strstart - 1 - t.prev_match, t.prev_length - 3)),
				(t.lookahead -= t.prev_length - 1),
				(t.prev_length -= 2));
			do ++t.strstart <= s && (a = tc(t, t.strstart));
			while (0 != --t.prev_length);
			if (
				((t.match_available = 0),
				(t.match_length = 2),
				t.strstart++,
				i && (tb(t, !1), 0 === t.strm.avail_out))
			)
				return 1;
		} else if (t.match_available) {
			if (
				((i = j(t, 0, t.window[t.strstart - 1])) && tb(t, !1),
				t.strstart++,
				t.lookahead--,
				0 === t.strm.avail_out)
			)
				return 1;
		} else ((t.match_available = 1), t.strstart++, t.lookahead--);
	}
	return (t.match_available && ((i = j(t, 0, t.window[t.strstart - 1])), (t.match_available = 0)),
	(t.insert = t.strstart < 2 ? t.strstart : 2),
	4 === e)
		? (tb(t, !0), 0 === t.strm.avail_out)
			? 3
			: 4
		: t.sym_next && (tb(t, !1), 0 === t.strm.avail_out)
			? 1
			: 2;
};
/** @line 1083 */
(s, flush) => {
	let bflush;
	let prev;
	let scan, strend;
	const _win = s.window;
	for (;;) {
		if (s.lookahead <= MAX_MATCH) {
			fill_window(s);
			if (s.lookahead <= MAX_MATCH && flush === 0) return BS_NEED_MORE;
			if (s.lookahead === 0) break;
		}
		s.match_length = 0;
		if (s.lookahead >= MIN_MATCH && s.strstart > 0) {
			scan = s.strstart - 1;
			prev = _win[scan];
			if (prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan]) {
				strend = s.strstart + MAX_MATCH;
				do;
				while (
					prev === _win[++scan] &&
					prev === _win[++scan] &&
					prev === _win[++scan] &&
					prev === _win[++scan] &&
					prev === _win[++scan] &&
					prev === _win[++scan] &&
					prev === _win[++scan] &&
					prev === _win[++scan] &&
					scan < strend
				);
				s.match_length = MAX_MATCH - (strend - scan);
				if (s.match_length > s.lookahead) s.match_length = s.lookahead;
			}
		}
		if (s.match_length >= MIN_MATCH) {
			bflush = _tr_tally(s, 1, s.match_length - MIN_MATCH);
			s.lookahead -= s.match_length;
			s.strstart += s.match_length;
			s.match_length = 0;
		} else {
			bflush = _tr_tally(s, 0, s.window[s.strstart]);
			s.lookahead--;
			s.strstart++;
		}
		if (bflush) {
			flush_block_only(s, false);
			if (s.strm.avail_out === 0) return BS_NEED_MORE;
		}
	}
	s.insert = 0;
	if (flush === 4) {
		flush_block_only(s, true);
		if (s.strm.avail_out === 0) return BS_FINISH_STARTED;
		return BS_FINISH_DONE;
	}
	if (s.sym_next) {
		flush_block_only(s, false);
		if (s.strm.avail_out === 0) return BS_NEED_MORE;
	}
	return BS_BLOCK_DONE;
};
/** @line 1083 */
(e, a) => {
	let t,
		n,
		i,
		r,
		o = e.window;
	for (;;) {
		if (e.lookahead <= G) {
			if ((ee(e), e.lookahead <= G && a === 0)) return R;
			if (e.lookahead === 0) break;
		}
		if (
			((e.match_length = 0),
			e.lookahead >= y &&
				e.strstart > 0 &&
				((i = e.strstart - 1), (n = o[i]), n === o[++i] && n === o[++i] && n === o[++i]))
		) {
			r = e.strstart + G;
			do;
			while (
				n === o[++i] &&
				n === o[++i] &&
				n === o[++i] &&
				n === o[++i] &&
				n === o[++i] &&
				n === o[++i] &&
				n === o[++i] &&
				n === o[++i] &&
				i < r
			);
			((e.match_length = G - (r - i)),
				e.match_length > e.lookahead && (e.match_length = e.lookahead));
		}
		if (
			(e.match_length >= y
				? ((t = X(e, 1, e.match_length - y)),
					(e.lookahead -= e.match_length),
					(e.strstart += e.match_length),
					(e.match_length = 0))
				: ((t = X(e, 0, e.window[e.strstart])), e.lookahead--, e.strstart++),
			t && (L(e, !1), e.strm.avail_out === 0))
		)
			return R;
	}
	return (
		(e.insert = 0),
		a === 4
			? (L(e, !0), e.strm.avail_out === 0 ? j : ie)
			: e.sym_next && (L(e, !1), e.strm.avail_out === 0)
				? R
				: ae
	);
};
/** @line 1083 */
(t, e) => {
	let a,
		i,
		s,
		r,
		n = t.window;
	for (;;) {
		if (t.lookahead <= 258) {
			if ((tv(t), t.lookahead <= 258 && 0 === e)) return 1;
			if (0 === t.lookahead) break;
		}
		if (
			((t.match_length = 0),
			t.lookahead >= 3 &&
				t.strstart > 0 &&
				(i = n[(s = t.strstart - 1)]) === n[++s] &&
				i === n[++s] &&
				i === n[++s])
		) {
			r = t.strstart + 258;
			do;
			while (
				i === n[++s] &&
				i === n[++s] &&
				i === n[++s] &&
				i === n[++s] &&
				i === n[++s] &&
				i === n[++s] &&
				i === n[++s] &&
				i === n[++s] &&
				s < r
			);
			((t.match_length = 258 - (r - s)),
				t.match_length > t.lookahead && (t.match_length = t.lookahead));
		}
		if (
			(t.match_length >= 3
				? ((a = j(t, 1, t.match_length - 3)),
					(t.lookahead -= t.match_length),
					(t.strstart += t.match_length),
					(t.match_length = 0))
				: ((a = j(t, 0, t.window[t.strstart])), t.lookahead--, t.strstart++),
			a && (tb(t, !1), 0 === t.strm.avail_out))
		)
			return 1;
	}
	return ((t.insert = 0), 4 === e)
		? (tb(t, !0), 0 === t.strm.avail_out)
			? 3
			: 4
		: t.sym_next && (tb(t, !1), 0 === t.strm.avail_out)
			? 1
			: 2;
};
/** @line 1138 */
(s, flush) => {
	let bflush;
	for (;;) {
		if (s.lookahead === 0) {
			fill_window(s);
			if (s.lookahead === 0) {
				if (flush === 0) return BS_NEED_MORE;
				break;
			}
		}
		s.match_length = 0;
		bflush = _tr_tally(s, 0, s.window[s.strstart]);
		s.lookahead--;
		s.strstart++;
		if (bflush) {
			flush_block_only(s, false);
			if (s.strm.avail_out === 0) return BS_NEED_MORE;
		}
	}
	s.insert = 0;
	if (flush === 4) {
		flush_block_only(s, true);
		if (s.strm.avail_out === 0) return BS_FINISH_STARTED;
		return BS_FINISH_DONE;
	}
	if (s.sym_next) {
		flush_block_only(s, false);
		if (s.strm.avail_out === 0) return BS_NEED_MORE;
	}
	return BS_BLOCK_DONE;
};
/** @line 1138 */
(e, a) => {
	let t;
	for (;;) {
		if (e.lookahead === 0 && (ee(e), e.lookahead === 0)) {
			if (a === 0) return R;
			break;
		}
		if (
			((e.match_length = 0),
			(t = X(e, 0, e.window[e.strstart])),
			e.lookahead--,
			e.strstart++,
			t && (L(e, !1), e.strm.avail_out === 0))
		)
			return R;
	}
	return (
		(e.insert = 0),
		a === 4
			? (L(e, !0), e.strm.avail_out === 0 ? j : ie)
			: e.sym_next && (L(e, !1), e.strm.avail_out === 0)
				? R
				: ae
	);
};
/** @line 1138 */
(t, e) => {
	let a;
	for (;;) {
		if (0 === t.lookahead && (tv(t), 0 === t.lookahead)) {
			if (0 === e) return 1;
			break;
		}
		if (
			((t.match_length = 0),
			(a = j(t, 0, t.window[t.strstart])),
			t.lookahead--,
			t.strstart++,
			a && (tb(t, !1), 0 === t.strm.avail_out))
		)
			return 1;
	}
	return ((t.insert = 0), 4 === e)
		? (tb(t, !0), 0 === t.strm.avail_out)
			? 3
			: 4
		: t.sym_next && (tb(t, !1), 0 === t.strm.avail_out)
			? 1
			: 2;
};
/** @line 1174 */
({
	method(good_length, max_lazy, nice_length, max_chain, func) {
		this.good_length = good_length;
		this.max_lazy = max_lazy;
		this.nice_length = nice_length;
		this.max_chain = max_chain;
		this.func = func;
	},
});
/** @line 1194 */
(s) => {
	s.window_size = 2 * s.w_size;
	zero(s.head);
	s.max_lazy_match = configuration_table[s.level].max_lazy;
	s.good_match = configuration_table[s.level].good_length;
	s.nice_match = configuration_table[s.level].nice_length;
	s.max_chain_length = configuration_table[s.level].max_chain;
	s.strstart = 0;
	s.block_start = 0;
	s.lookahead = 0;
	s.insert = 0;
	s.match_length = s.prev_length = MIN_MATCH - 1;
	s.match_available = 0;
	s.ins_h = 0;
};
/** @line 1211 */
({
	method() {
		this.strm = null;
		this.status = 0;
		this.pending_buf = null;
		this.pending_buf_size = 0;
		this.pending_out = 0;
		this.pending = 0;
		this.wrap = 0;
		this.gzhead = null;
		this.gzindex = 0;
		this.method = 8;
		this.last_flush = -1;
		this.w_size = 0;
		this.w_bits = 0;
		this.w_mask = 0;
		this.window = null;
		this.window_size = 0;
		this.prev = null;
		this.head = null;
		this.ins_h = 0;
		this.legacy_hash = 0;
		this.hash_size = 0;
		this.hash_bits = 0;
		this.hash_mask = 0;
		this.hash_shift = 0;
		this.block_start = 0;
		this.match_length = 0;
		this.prev_match = 0;
		this.match_available = 0;
		this.strstart = 0;
		this.match_start = 0;
		this.lookahead = 0;
		this.prev_length = 0;
		this.max_chain_length = 0;
		this.max_lazy_match = 0;
		this.level = 0;
		this.strategy = 0;
		this.good_match = 0;
		this.nice_match = 0;
		this.dyn_ltree = new Uint16Array(HEAP_SIZE * 2);
		this.dyn_dtree = /* @__PURE__ */ new Uint16Array(122);
		this.bl_tree = /* @__PURE__ */ new Uint16Array(78);
		zero(this.dyn_ltree);
		zero(this.dyn_dtree);
		zero(this.bl_tree);
		this.l_desc = null;
		this.d_desc = null;
		this.bl_desc = null;
		this.bl_count = /* @__PURE__ */ new Uint16Array(16);
		this.heap = /* @__PURE__ */ new Uint16Array(573);
		zero(this.heap);
		this.heap_len = 0;
		this.heap_max = 0;
		this.depth = /* @__PURE__ */ new Uint16Array(573);
		zero(this.depth);
		this.sym_buf = 0;
		this.lit_bufsize = 0;
		this.sym_next = 0;
		this.sym_end = 0;
		this.opt_len = 0;
		this.static_len = 0;
		this.matches = 0;
		this.insert = 0;
		this.bi_buf = 0;
		this.bi_valid = 0;
	},
});
/** @line 1211 */
({
	method() {
		((this.strm = null),
			(this.status = 0),
			(this.pending_buf = null),
			(this.pending_buf_size = 0),
			(this.pending_out = 0),
			(this.pending = 0),
			(this.wrap = 0),
			(this.gzhead = null),
			(this.gzindex = 0),
			(this.method = 8),
			(this.last_flush = -1),
			(this.w_size = 0),
			(this.w_bits = 0),
			(this.w_mask = 0),
			(this.window = null),
			(this.window_size = 0),
			(this.prev = null),
			(this.head = null),
			(this.ins_h = 0),
			(this.legacy_hash = 0),
			(this.hash_size = 0),
			(this.hash_bits = 0),
			(this.hash_mask = 0),
			(this.hash_shift = 0),
			(this.block_start = 0),
			(this.match_length = 0),
			(this.prev_match = 0),
			(this.match_available = 0),
			(this.strstart = 0),
			(this.match_start = 0),
			(this.lookahead = 0),
			(this.prev_length = 0),
			(this.max_chain_length = 0),
			(this.max_lazy_match = 0),
			(this.level = 0),
			(this.strategy = 0),
			(this.good_match = 0),
			(this.nice_match = 0),
			(this.dyn_ltree = new Uint16Array(si * 2)),
			(this.dyn_dtree = new Uint16Array(122)),
			(this.bl_tree = new Uint16Array(78)),
			F(this.dyn_ltree),
			F(this.dyn_dtree),
			F(this.bl_tree),
			(this.l_desc = null),
			(this.d_desc = null),
			(this.bl_desc = null),
			(this.bl_count = new Uint16Array(16)),
			(this.heap = new Uint16Array(573)),
			F(this.heap),
			(this.heap_len = 0),
			(this.heap_max = 0),
			(this.depth = new Uint16Array(573)),
			F(this.depth),
			(this.sym_buf = 0),
			(this.lit_bufsize = 0),
			(this.sym_next = 0),
			(this.sym_end = 0),
			(this.opt_len = 0),
			(this.static_len = 0),
			(this.matches = 0),
			(this.insert = 0),
			(this.bi_buf = 0),
			(this.bi_valid = 0));
	},
});
/** @line 1211 */
({
	method() {
		((this.strm = null),
			(this.status = 0),
			(this.pending_buf = null),
			(this.pending_buf_size = 0),
			(this.pending_out = 0),
			(this.pending = 0),
			(this.wrap = 0),
			(this.gzhead = null),
			(this.gzindex = 0),
			(this.method = 8),
			(this.last_flush = -1),
			(this.w_size = 0),
			(this.w_bits = 0),
			(this.w_mask = 0),
			(this.window = null),
			(this.window_size = 0),
			(this.prev = null),
			(this.head = null),
			(this.ins_h = 0),
			(this.legacy_hash = 0),
			(this.hash_size = 0),
			(this.hash_bits = 0),
			(this.hash_mask = 0),
			(this.hash_shift = 0),
			(this.block_start = 0),
			(this.match_length = 0),
			(this.prev_match = 0),
			(this.match_available = 0),
			(this.strstart = 0),
			(this.match_start = 0),
			(this.lookahead = 0),
			(this.prev_length = 0),
			(this.max_chain_length = 0),
			(this.max_lazy_match = 0),
			(this.level = 0),
			(this.strategy = 0),
			(this.good_match = 0),
			(this.nice_match = 0),
			(this.dyn_ltree = new Uint16Array(1146)),
			(this.dyn_dtree = new Uint16Array(122)),
			(this.bl_tree = new Uint16Array(78)),
			t_(this.dyn_ltree),
			t_(this.dyn_dtree),
			t_(this.bl_tree),
			(this.l_desc = null),
			(this.d_desc = null),
			(this.bl_desc = null),
			(this.bl_count = new Uint16Array(16)),
			(this.heap = new Uint16Array(573)),
			t_(this.heap),
			(this.heap_len = 0),
			(this.heap_max = 0),
			(this.depth = new Uint16Array(573)),
			t_(this.depth),
			(this.sym_buf = 0),
			(this.lit_bufsize = 0),
			(this.sym_next = 0),
			(this.sym_end = 0),
			(this.opt_len = 0),
			(this.static_len = 0),
			(this.matches = 0),
			(this.insert = 0),
			(this.bi_buf = 0),
			(this.bi_valid = 0));
	},
});
/** @line 1278 */
(strm) => {
	if (!strm) return 1;
	const s = strm.state;
	if (
		!s ||
		s.strm !== strm ||
		(s.status !== INIT_STATE &&
			s.status !== GZIP_STATE &&
			s.status !== EXTRA_STATE &&
			s.status !== NAME_STATE &&
			s.status !== COMMENT_STATE &&
			s.status !== HCRC_STATE &&
			s.status !== BUSY_STATE &&
			s.status !== FINISH_STATE)
	)
		return 1;
	return 0;
};
/** @line 1278 */
(e) => {
	if (!e) return 1;
	let a = e.state;
	return !a ||
		a.strm !== e ||
		(a.status !== q &&
			a.status !== Qe &&
			a.status !== Ze &&
			a.status !== Fe &&
			a.status !== Xe &&
			a.status !== $e &&
			a.status !== P &&
			a.status !== re)
		? 1
		: 0;
};
/** @line 1278 */
(t) => {
	if (!t) return 1;
	let e = t.state;
	return e &&
		e.strm === t &&
		(42 === e.status ||
			57 === e.status ||
			69 === e.status ||
			73 === e.status ||
			91 === e.status ||
			103 === e.status ||
			113 === e.status ||
			666 === e.status)
		? 0
		: 1;
};
/** @line 1284 */
(strm) => {
	if (deflateStateCheck(strm)) return err(strm, -2);
	strm.total_in = strm.total_out = 0;
	strm.data_type = 2;
	const s = strm.state;
	s.pending = 0;
	s.pending_out = 0;
	if (s.wrap < 0) s.wrap = -s.wrap;
	s.status = s.wrap === 2 ? GZIP_STATE : s.wrap ? INIT_STATE : BUSY_STATE;
	strm.adler = s.wrap === 2 ? 0 : 1;
	s.last_flush = -2;
	_tr_init(s);
	return 0;
};
/** @line 1284 */
(e) => {
	if (ce(e)) return K(e, -2);
	((e.total_in = e.total_out = 0), (e.data_type = 2));
	let a = e.state;
	return (
		(a.pending = 0),
		(a.pending_out = 0),
		a.wrap < 0 && (a.wrap = -a.wrap),
		(a.status = a.wrap === 2 ? Qe : a.wrap ? q : P),
		(e.adler = a.wrap === 2 ? 0 : 1),
		(a.last_flush = -2),
		Ma(a),
		0
	);
};
/** @line 1284 */
(i) => {
	if (tB(i)) return to(i, -2);
	((i.total_in = i.total_out = 0), (i.data_type = 2));
	let s = i.state;
	return (
		(s.pending = 0),
		(s.pending_out = 0),
		s.wrap < 0 && (s.wrap = -s.wrap),
		(s.status = 2 === s.wrap ? 57 : s.wrap ? 42 : 113),
		(i.adler = +(2 !== s.wrap)),
		(s.last_flush = -2),
		T ||
			((() => {
				let i,
					s,
					r,
					n,
					l,
					h = Array(16);
				for (n = 0, r = 0; n < 28; n++) for (g[n] = r, i = 0; i < 1 << d[n]; i++) m[r++] = n;
				for (m[r - 1] = n, l = 0, n = 0; n < 16; n++)
					for (p[n] = l, i = 0; i < 1 << _[n]; i++) b[l++] = n;
				for (l >>= 7; n < 30; n++)
					for (p[n] = l << 7, i = 0; i < 1 << (_[n] - 7); i++) b[256 + l++] = n;
				for (s = 0; s <= 15; s++) h[s] = 0;
				for (i = 0; i <= 143;) ((c[2 * i + 1] = 8), i++, h[8]++);
				for (; i <= 255;) ((c[2 * i + 1] = 9), i++, h[9]++);
				for (; i <= 279;) ((c[2 * i + 1] = 7), i++, h[7]++);
				for (; i <= 287;) ((c[2 * i + 1] = 8), i++, h[8]++);
				for (E(c, 287, h), i = 0; i < 30; i++) ((w[2 * i + 1] = 5), (w[2 * i] = U(i, 5)));
				((t = new k(c, d, 257, 286, 15)),
					(e = new k(w, _, 0, 30, 15)),
					(a = new k([], f, 0, 19, 7)));
			})(),
			(T = !0)),
		(s.l_desc = new v(s.dyn_ltree, t)),
		(s.d_desc = new v(s.dyn_dtree, e)),
		(s.bl_desc = new v(s.bl_tree, a)),
		(s.bi_buf = 0),
		(s.bi_valid = 0),
		B(s),
		0
	);
};
/** @line 1298 */
(t) => {
	var e;
	let a = tR(t);
	return (
		0 === a &&
			(((e = t.state).window_size = 2 * e.w_size),
			t_(e.head),
			(e.max_lazy_match = tU[e.level].max_lazy),
			(e.good_match = tU[e.level].good_length),
			(e.nice_match = tU[e.level].nice_length),
			(e.max_chain_length = tU[e.level].max_chain),
			(e.strstart = 0),
			(e.block_start = 0),
			(e.lookahead = 0),
			(e.insert = 0),
			(e.match_length = e.prev_length = 2),
			(e.match_available = 0),
			(e.ins_h = 0)),
		a
	);
};
/** @line 1308 */
(strm, level, method, windowBits, memLevel, strategy, legacyHash) => {
	if (!strm) return -2;
	let wrap = 1;
	if (level === -1) level = 6;
	if (windowBits < 0) {
		wrap = 0;
		windowBits = -windowBits;
	} else if (windowBits > 15) {
		wrap = 2;
		windowBits -= 16;
	}
	if (
		memLevel < 1 ||
		memLevel > MAX_MEM_LEVEL ||
		method !== 8 ||
		windowBits < 8 ||
		windowBits > 15 ||
		level < 0 ||
		level > 9 ||
		strategy < 0 ||
		strategy > 4 ||
		(windowBits === 8 && wrap !== 1)
	)
		return err(strm, -2);
	if (windowBits === 8) windowBits = 9;
	const s = new DeflateState();
	strm.state = s;
	s.strm = strm;
	s.status = INIT_STATE;
	s.wrap = wrap;
	s.gzhead = null;
	s.w_bits = windowBits;
	s.w_size = 1 << s.w_bits;
	s.w_mask = s.w_size - 1;
	s.legacy_hash = legacyHash ? 1 : 0;
	s.hash_bits = memLevel + 7;
	if (!s.legacy_hash && s.hash_bits < 15) s.hash_bits = 15;
	s.hash_size = 1 << s.hash_bits;
	s.hash_mask = s.hash_size - 1;
	s.hash_shift = ~~((s.hash_bits + MIN_MATCH - 1) / MIN_MATCH);
	s.window = new Uint8Array(s.w_size * 2);
	s.head = new Uint16Array(s.hash_size);
	s.prev = new Uint16Array(s.w_size);
	s.lit_bufsize = 1 << (memLevel + 6);
	s.pending_buf_size = s.lit_bufsize * 4;
	s.pending_buf = new Uint8Array(s.pending_buf_size);
	s.sym_buf = s.lit_bufsize;
	s.sym_end = (s.lit_bufsize - 1) * 3;
	s.level = level;
	s.strategy = strategy;
	s.method = method;
	return deflateReset(strm);
};
/** @line 1308 */
(e, a, t, n, i, r, o) => {
	if (!e) return -2;
	let _ = 1;
	if (
		(a === -1 && (a = 6),
		n < 0 ? ((_ = 0), (n = -n)) : n > 15 && ((_ = 2), (n -= 16)),
		i < 1 ||
			i > _i ||
			t !== 8 ||
			n < 8 ||
			n > 15 ||
			a < 0 ||
			a > 9 ||
			r < 0 ||
			r > 4 ||
			(n === 8 && _ !== 1))
	)
		return K(e, -2);
	n === 8 && (n = 9);
	let f = new pi();
	return (
		(e.state = f),
		(f.strm = e),
		(f.status = q),
		(f.wrap = _),
		(f.gzhead = null),
		(f.w_bits = n),
		(f.w_size = 1 << f.w_bits),
		(f.w_mask = f.w_size - 1),
		(f.legacy_hash = o ? 1 : 0),
		(f.hash_bits = i + 7),
		!f.legacy_hash && f.hash_bits < 15 && (f.hash_bits = 15),
		(f.hash_size = 1 << f.hash_bits),
		(f.hash_mask = f.hash_size - 1),
		(f.hash_shift = ~~((f.hash_bits + y - 1) / y)),
		(f.window = new Uint8Array(f.w_size * 2)),
		(f.head = new Uint16Array(f.hash_size)),
		(f.prev = new Uint16Array(f.w_size)),
		(f.lit_bufsize = 1 << (i + 6)),
		(f.pending_buf_size = f.lit_bufsize * 4),
		(f.pending_buf = new Uint8Array(f.pending_buf_size)),
		(f.sym_buf = f.lit_bufsize),
		(f.sym_end = (f.lit_bufsize - 1) * 3),
		(f.level = a),
		(f.strategy = r),
		(f.method = t),
		da(e)
	);
};
/** @line 1308 */
(t, e, a, i, s, r, n) => {
	if (!t) return -2;
	let l = 1;
	if (
		(-1 === e && (e = 6),
		i < 0 ? ((l = 0), (i = -i)) : i > 15 && ((l = 2), (i -= 16)),
		s < 1 ||
			s > 9 ||
			8 !== a ||
			i < 8 ||
			i > 15 ||
			e < 0 ||
			e > 9 ||
			r < 0 ||
			r > 4 ||
			(8 === i && 1 !== l))
	)
		return to(t, -2);
	8 === i && (i = 9);
	let h = new tE();
	return (
		(t.state = h),
		(h.strm = t),
		(h.status = 42),
		(h.wrap = l),
		(h.gzhead = null),
		(h.w_bits = i),
		(h.w_size = 1 << h.w_bits),
		(h.w_mask = h.w_size - 1),
		(h.legacy_hash = +!!n),
		(h.hash_bits = s + 7),
		!h.legacy_hash && h.hash_bits < 15 && (h.hash_bits = 15),
		(h.hash_size = 1 << h.hash_bits),
		(h.hash_mask = h.hash_size - 1),
		(h.hash_shift = ~~((h.hash_bits + 3 - 1) / 3)),
		(h.window = new Uint8Array(2 * h.w_size)),
		(h.head = new Uint16Array(h.hash_size)),
		(h.prev = new Uint16Array(h.w_size)),
		(h.lit_bufsize = 1 << (s + 6)),
		(h.pending_buf_size = 4 * h.lit_bufsize),
		(h.pending_buf = new Uint8Array(h.pending_buf_size)),
		(h.sym_buf = h.lit_bufsize),
		(h.sym_end = (h.lit_bufsize - 1) * 3),
		(h.level = e),
		(h.strategy = r),
		(h.method = a),
		tD(t)
	);
};
/** @line 1352 */
(strm, flush) => {
	if (deflateStateCheck(strm) || flush > 5 || flush < 0) return strm ? err(strm, -2) : -2;
	const s = strm.state;
	if (
		!strm.output ||
		(strm.avail_in !== 0 && !strm.input) ||
		(s.status === FINISH_STATE && flush !== 4)
	)
		return err(strm, strm.avail_out === 0 ? -5 : -2);
	const old_flush = s.last_flush;
	s.last_flush = flush;
	if (s.pending !== 0) {
		flush_pending(strm);
		if (strm.avail_out === 0) {
			s.last_flush = -1;
			return 0;
		}
	} else if (strm.avail_in === 0 && rank(flush) <= rank(old_flush) && flush !== 4)
		return err(strm, -5);
	if (s.status === FINISH_STATE && strm.avail_in !== 0) return err(strm, -5);
	if (s.status === INIT_STATE && s.wrap === 0) s.status = BUSY_STATE;
	if (s.status === INIT_STATE) {
		let header = (8 + ((s.w_bits - 8) << 4)) << 8;
		let level_flags = -1;
		if (s.strategy >= 2 || s.level < 2) level_flags = 0;
		else if (s.level < 6) level_flags = 1;
		else if (s.level === 6) level_flags = 2;
		else level_flags = 3;
		header |= level_flags << 6;
		if (s.strstart !== 0) header |= PRESET_DICT;
		header += 31 - (header % 31);
		putShortMSB(s, header);
		if (s.strstart !== 0) {
			putShortMSB(s, strm.adler >>> 16);
			putShortMSB(s, strm.adler & 65535);
		}
		strm.adler = 1;
		s.status = BUSY_STATE;
		flush_pending(strm);
		if (s.pending !== 0) {
			s.last_flush = -1;
			return 0;
		}
	}
	if (s.status === GZIP_STATE) {
		strm.adler = 0;
		put_byte(s, 31);
		put_byte(s, 139);
		put_byte(s, 8);
		if (!s.gzhead) {
			put_byte(s, 0);
			put_byte(s, 0);
			put_byte(s, 0);
			put_byte(s, 0);
			put_byte(s, 0);
			put_byte(s, s.level === 9 ? 2 : s.strategy >= 2 || s.level < 2 ? 4 : 0);
			put_byte(s, OS_CODE);
			s.status = BUSY_STATE;
			flush_pending(strm);
			if (s.pending !== 0) {
				s.last_flush = -1;
				return 0;
			}
		} else {
			put_byte(
				s,
				(s.gzhead.text ? 1 : 0) +
					(s.gzhead.hcrc ? 2 : 0) +
					(!s.gzhead.extra ? 0 : 4) +
					(!s.gzhead.name ? 0 : 8) +
					(!s.gzhead.comment ? 0 : 16),
			);
			put_byte(s, s.gzhead.time & 255);
			put_byte(s, (s.gzhead.time >> 8) & 255);
			put_byte(s, (s.gzhead.time >> 16) & 255);
			put_byte(s, (s.gzhead.time >> 24) & 255);
			put_byte(s, s.level === 9 ? 2 : s.strategy >= 2 || s.level < 2 ? 4 : 0);
			put_byte(s, s.gzhead.os & 255);
			if (s.gzhead.extra && s.gzhead.extra.length) {
				put_byte(s, s.gzhead.extra.length & 255);
				put_byte(s, (s.gzhead.extra.length >> 8) & 255);
			}
			if (s.gzhead.hcrc) strm.adler = crc32(strm.adler, s.pending_buf, s.pending, 0);
			s.gzindex = 0;
			s.status = EXTRA_STATE;
		}
	}
	if (s.status === EXTRA_STATE) {
		if (s.gzhead.extra) {
			let beg = s.pending;
			let left = (s.gzhead.extra.length & 65535) - s.gzindex;
			while (s.pending + left > s.pending_buf_size) {
				let copy = s.pending_buf_size - s.pending;
				s.pending_buf.set(s.gzhead.extra.subarray(s.gzindex, s.gzindex + copy), s.pending);
				s.pending = s.pending_buf_size;
				if (s.gzhead.hcrc && s.pending > beg)
					strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
				s.gzindex += copy;
				flush_pending(strm);
				if (s.pending !== 0) {
					s.last_flush = -1;
					return 0;
				}
				beg = 0;
				left -= copy;
			}
			let gzhead_extra = new Uint8Array(s.gzhead.extra);
			s.pending_buf.set(gzhead_extra.subarray(s.gzindex, s.gzindex + left), s.pending);
			s.pending += left;
			if (s.gzhead.hcrc && s.pending > beg)
				strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
			s.gzindex = 0;
		}
		s.status = NAME_STATE;
	}
	if (s.status === NAME_STATE) {
		if (s.gzhead.name) {
			let beg = s.pending;
			let val;
			do {
				if (s.pending === s.pending_buf_size) {
					if (s.gzhead.hcrc && s.pending > beg)
						strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
					flush_pending(strm);
					if (s.pending !== 0) {
						s.last_flush = -1;
						return 0;
					}
					beg = 0;
				}
				if (s.gzindex < s.gzhead.name.length) val = s.gzhead.name.charCodeAt(s.gzindex++) & 255;
				else val = 0;
				put_byte(s, val);
			} while (val !== 0);
			if (s.gzhead.hcrc && s.pending > beg)
				strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
			s.gzindex = 0;
		}
		s.status = COMMENT_STATE;
	}
	if (s.status === COMMENT_STATE) {
		if (s.gzhead.comment) {
			let beg = s.pending;
			let val;
			do {
				if (s.pending === s.pending_buf_size) {
					if (s.gzhead.hcrc && s.pending > beg)
						strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
					flush_pending(strm);
					if (s.pending !== 0) {
						s.last_flush = -1;
						return 0;
					}
					beg = 0;
				}
				if (s.gzindex < s.gzhead.comment.length)
					val = s.gzhead.comment.charCodeAt(s.gzindex++) & 255;
				else val = 0;
				put_byte(s, val);
			} while (val !== 0);
			if (s.gzhead.hcrc && s.pending > beg)
				strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
		}
		s.status = HCRC_STATE;
	}
	if (s.status === HCRC_STATE) {
		if (s.gzhead.hcrc) {
			if (s.pending + 2 > s.pending_buf_size) {
				flush_pending(strm);
				if (s.pending !== 0) {
					s.last_flush = -1;
					return 0;
				}
			}
			put_byte(s, strm.adler & 255);
			put_byte(s, (strm.adler >> 8) & 255);
			strm.adler = 0;
		}
		s.status = BUSY_STATE;
		flush_pending(strm);
		if (s.pending !== 0) {
			s.last_flush = -1;
			return 0;
		}
	}
	if (strm.avail_in !== 0 || s.lookahead !== 0 || (flush !== 0 && s.status !== FINISH_STATE)) {
		let bstate =
			s.level === 0
				? deflate_stored(s, flush)
				: s.strategy === 2
					? deflate_huff(s, flush)
					: s.strategy === 3
						? deflate_rle(s, flush)
						: configuration_table[s.level].func(s, flush);
		if (bstate === BS_FINISH_STARTED || bstate === BS_FINISH_DONE) s.status = FINISH_STATE;
		if (bstate === BS_NEED_MORE || bstate === BS_FINISH_STARTED) {
			if (strm.avail_out === 0) s.last_flush = -1;
			return 0;
		}
		if (bstate === BS_BLOCK_DONE) {
			if (flush === 1) _tr_align(s);
			else if (flush !== 5) {
				_tr_stored_block(s, 0, 0, false);
				if (flush === 3) {
					zero(s.head);
					if (s.lookahead === 0) {
						s.strstart = 0;
						s.block_start = 0;
						s.insert = 0;
					}
				}
			}
			flush_pending(strm);
			if (strm.avail_out === 0) {
				s.last_flush = -1;
				return 0;
			}
		}
	}
	if (flush !== 4) return 0;
	if (s.wrap <= 0) return 1;
	if (s.wrap === 2) {
		put_byte(s, strm.adler & 255);
		put_byte(s, (strm.adler >> 8) & 255);
		put_byte(s, (strm.adler >> 16) & 255);
		put_byte(s, (strm.adler >> 24) & 255);
		put_byte(s, strm.total_in & 255);
		put_byte(s, (strm.total_in >> 8) & 255);
		put_byte(s, (strm.total_in >> 16) & 255);
		put_byte(s, (strm.total_in >> 24) & 255);
	} else {
		putShortMSB(s, strm.adler >>> 16);
		putShortMSB(s, strm.adler & 65535);
	}
	flush_pending(strm);
	if (s.wrap > 0) s.wrap = -s.wrap;
	return s.pending !== 0 ? 0 : 1;
};
/** @line 1352 */
(e, a) => {
	if (ce(e) || a > 5 || a < 0) return e ? K(e, -2) : -2;
	let t = e.state;
	if (!e.output || (e.avail_in !== 0 && !e.input) || (t.status === re && a !== 4))
		return K(e, e.avail_out === 0 ? -5 : -2);
	let n = t.last_flush;
	if (((t.last_flush = a), t.pending !== 0)) {
		if ((O(e), e.avail_out === 0)) return ((t.last_flush = -1), 0);
	} else if (e.avail_in === 0 && wt(a) <= wt(n) && a !== 4) return K(e, -5);
	if (t.status === re && e.avail_in !== 0) return K(e, -5);
	if ((t.status === q && t.wrap === 0 && (t.status = P), t.status === q)) {
		let i = (8 + ((t.w_bits - 8) << 4)) << 8,
			r = -1;
		if (
			(t.strategy >= 2 || t.level < 2
				? (r = 0)
				: t.level < 6
					? (r = 1)
					: t.level === 6
						? (r = 2)
						: (r = 3),
			(i |= r << 6),
			t.strstart !== 0 && (i |= ui),
			(i += 31 - (i % 31)),
			ne(t, i),
			t.strstart !== 0 && (ne(t, e.adler >>> 16), ne(t, e.adler & 65535)),
			(e.adler = 1),
			(t.status = P),
			O(e),
			t.pending !== 0)
		)
			return ((t.last_flush = -1), 0);
	}
	if (t.status === Qe) {
		if (((e.adler = 0), x(t, 31), x(t, 139), x(t, 8), t.gzhead))
			(x(
				t,
				(t.gzhead.text ? 1 : 0) +
					(t.gzhead.hcrc ? 2 : 0) +
					(t.gzhead.extra ? 4 : 0) +
					(t.gzhead.name ? 8 : 0) +
					(t.gzhead.comment ? 16 : 0),
			),
				x(t, t.gzhead.time & 255),
				x(t, (t.gzhead.time >> 8) & 255),
				x(t, (t.gzhead.time >> 16) & 255),
				x(t, (t.gzhead.time >> 24) & 255),
				x(t, t.level === 9 ? 2 : t.strategy >= 2 || t.level < 2 ? 4 : 0),
				x(t, t.gzhead.os & 255),
				t.gzhead.extra &&
					t.gzhead.extra.length &&
					(x(t, t.gzhead.extra.length & 255), x(t, (t.gzhead.extra.length >> 8) & 255)),
				t.gzhead.hcrc && (e.adler = I(e.adler, t.pending_buf, t.pending, 0)),
				(t.gzindex = 0),
				(t.status = Ze));
		else if (
			(x(t, 0),
			x(t, 0),
			x(t, 0),
			x(t, 0),
			x(t, 0),
			x(t, t.level === 9 ? 2 : t.strategy >= 2 || t.level < 2 ? 4 : 0),
			x(t, ci),
			(t.status = P),
			O(e),
			t.pending !== 0)
		)
			return ((t.last_flush = -1), 0);
	}
	if (t.status === Ze) {
		if (t.gzhead.extra) {
			let i = t.pending,
				r = (t.gzhead.extra.length & 65535) - t.gzindex;
			for (; t.pending + r > t.pending_buf_size;) {
				let _ = t.pending_buf_size - t.pending;
				if (
					(t.pending_buf.set(t.gzhead.extra.subarray(t.gzindex, t.gzindex + _), t.pending),
					(t.pending = t.pending_buf_size),
					t.gzhead.hcrc && t.pending > i && (e.adler = I(e.adler, t.pending_buf, t.pending - i, i)),
					(t.gzindex += _),
					O(e),
					t.pending !== 0)
				)
					return ((t.last_flush = -1), 0);
				((i = 0), (r -= _));
			}
			let o = new Uint8Array(t.gzhead.extra);
			(t.pending_buf.set(o.subarray(t.gzindex, t.gzindex + r), t.pending),
				(t.pending += r),
				t.gzhead.hcrc && t.pending > i && (e.adler = I(e.adler, t.pending_buf, t.pending - i, i)),
				(t.gzindex = 0));
		}
		t.status = Fe;
	}
	if (t.status === Fe) {
		if (t.gzhead.name) {
			let i = t.pending,
				r;
			do {
				if (t.pending === t.pending_buf_size) {
					if (
						(t.gzhead.hcrc &&
							t.pending > i &&
							(e.adler = I(e.adler, t.pending_buf, t.pending - i, i)),
						O(e),
						t.pending !== 0)
					)
						return ((t.last_flush = -1), 0);
					i = 0;
				}
				(t.gzindex < t.gzhead.name.length
					? (r = t.gzhead.name.charCodeAt(t.gzindex++) & 255)
					: (r = 0),
					x(t, r));
			} while (r !== 0);
			(t.gzhead.hcrc && t.pending > i && (e.adler = I(e.adler, t.pending_buf, t.pending - i, i)),
				(t.gzindex = 0));
		}
		t.status = Xe;
	}
	if (t.status === Xe) {
		if (t.gzhead.comment) {
			let i = t.pending,
				r;
			do {
				if (t.pending === t.pending_buf_size) {
					if (
						(t.gzhead.hcrc &&
							t.pending > i &&
							(e.adler = I(e.adler, t.pending_buf, t.pending - i, i)),
						O(e),
						t.pending !== 0)
					)
						return ((t.last_flush = -1), 0);
					i = 0;
				}
				(t.gzindex < t.gzhead.comment.length
					? (r = t.gzhead.comment.charCodeAt(t.gzindex++) & 255)
					: (r = 0),
					x(t, r));
			} while (r !== 0);
			t.gzhead.hcrc && t.pending > i && (e.adler = I(e.adler, t.pending_buf, t.pending - i, i));
		}
		t.status = $e;
	}
	if (t.status === $e) {
		if (t.gzhead.hcrc) {
			if (t.pending + 2 > t.pending_buf_size && (O(e), t.pending !== 0))
				return ((t.last_flush = -1), 0);
			(x(t, e.adler & 255), x(t, (e.adler >> 8) & 255), (e.adler = 0));
		}
		if (((t.status = P), O(e), t.pending !== 0)) return ((t.last_flush = -1), 0);
	}
	if (e.avail_in !== 0 || t.lookahead !== 0 || (a !== 0 && t.status !== re)) {
		let i =
			t.level === 0
				? oa(t, a)
				: t.strategy === 2
					? vi(t, a)
					: t.strategy === 3
						? bi(t, a)
						: le[t.level].func(t, a);
		if (((i === j || i === ie) && (t.status = re), i === R || i === j))
			return (e.avail_out === 0 && (t.last_flush = -1), 0);
		if (
			i === ae &&
			(a === 1
				? Ba(t)
				: a !== 5 &&
					(ze(t, 0, 0, !1),
					a === 3 &&
						(F(t.head),
						t.lookahead === 0 && ((t.strstart = 0), (t.block_start = 0), (t.insert = 0)))),
			O(e),
			e.avail_out === 0)
		)
			return ((t.last_flush = -1), 0);
	}
	return a !== 4
		? 0
		: t.wrap <= 0
			? 1
			: (t.wrap === 2
					? (x(t, e.adler & 255),
						x(t, (e.adler >> 8) & 255),
						x(t, (e.adler >> 16) & 255),
						x(t, (e.adler >> 24) & 255),
						x(t, e.total_in & 255),
						x(t, (e.total_in >> 8) & 255),
						x(t, (e.total_in >> 16) & 255),
						x(t, (e.total_in >> 24) & 255))
					: (ne(t, e.adler >>> 16), ne(t, e.adler & 65535)),
				O(e),
				t.wrap > 0 && (t.wrap = -t.wrap),
				t.pending !== 0 ? 0 : 1);
};
/** @line 1352 */
(t, e) => {
	if (tB(t) || e > 5 || e < 0) return t ? to(t, -2) : -2;
	let a = t.state;
	if (!t.output || (0 !== t.avail_in && !t.input) || (666 === a.status && 4 !== e))
		return to(t, 0 === t.avail_out ? -5 : -2);
	let i = a.last_flush;
	if (((a.last_flush = e), 0 !== a.pending)) {
		if ((tw(t), 0 === t.avail_out)) return ((a.last_flush = -1), 0);
	} else if (0 === t.avail_in && td(e) <= td(i) && 4 !== e) return to(t, -5);
	if (666 === a.status && 0 !== t.avail_in) return to(t, -5);
	if ((42 === a.status && 0 === a.wrap && (a.status = 113), 42 === a.status)) {
		let e = (8 + ((a.w_bits - 8) << 4)) << 8;
		if (
			((e |= (a.strategy >= 2 || a.level < 2 ? 0 : a.level < 6 ? 1 : 6 === a.level ? 2 : 3) << 6),
			0 !== a.strstart && (e |= 32),
			tg(a, (e += 31 - (e % 31))),
			0 !== a.strstart && (tg(a, t.adler >>> 16), tg(a, 65535 & t.adler)),
			(t.adler = 1),
			(a.status = 113),
			tw(t),
			0 !== a.pending)
		)
			return ((a.last_flush = -1), 0);
	}
	if (57 === a.status) {
		if (((t.adler = 0), tm(a, 31), tm(a, 139), tm(a, 8), a.gzhead))
			(tm(
				a,
				+!!a.gzhead.text +
					2 * !!a.gzhead.hcrc +
					4 * !!a.gzhead.extra +
					8 * !!a.gzhead.name +
					16 * !!a.gzhead.comment,
			),
				tm(a, 255 & a.gzhead.time),
				tm(a, (a.gzhead.time >> 8) & 255),
				tm(a, (a.gzhead.time >> 16) & 255),
				tm(a, (a.gzhead.time >> 24) & 255),
				tm(a, 9 === a.level ? 2 : 4 * (a.strategy >= 2 || a.level < 2)),
				tm(a, 255 & a.gzhead.os),
				a.gzhead.extra &&
					a.gzhead.extra.length &&
					(tm(a, 255 & a.gzhead.extra.length), tm(a, (a.gzhead.extra.length >> 8) & 255)),
				a.gzhead.hcrc && (t.adler = N(t.adler, a.pending_buf, a.pending, 0)),
				(a.gzindex = 0),
				(a.status = 69));
		else if (
			(tm(a, 0),
			tm(a, 0),
			tm(a, 0),
			tm(a, 0),
			tm(a, 0),
			tm(a, 9 === a.level ? 2 : 4 * (a.strategy >= 2 || a.level < 2)),
			tm(a, 3),
			(a.status = 113),
			tw(t),
			0 !== a.pending)
		)
			return ((a.last_flush = -1), 0);
	}
	if (69 === a.status) {
		if (a.gzhead.extra) {
			let e = a.pending,
				i = (65535 & a.gzhead.extra.length) - a.gzindex;
			for (; a.pending + i > a.pending_buf_size;) {
				let s = a.pending_buf_size - a.pending;
				if (
					(a.pending_buf.set(a.gzhead.extra.subarray(a.gzindex, a.gzindex + s), a.pending),
					(a.pending = a.pending_buf_size),
					a.gzhead.hcrc && a.pending > e && (t.adler = N(t.adler, a.pending_buf, a.pending - e, e)),
					(a.gzindex += s),
					tw(t),
					0 !== a.pending)
				)
					return ((a.last_flush = -1), 0);
				((e = 0), (i -= s));
			}
			let s = new Uint8Array(a.gzhead.extra);
			(a.pending_buf.set(s.subarray(a.gzindex, a.gzindex + i), a.pending),
				(a.pending += i),
				a.gzhead.hcrc && a.pending > e && (t.adler = N(t.adler, a.pending_buf, a.pending - e, e)),
				(a.gzindex = 0));
		}
		a.status = 73;
	}
	if (73 === a.status) {
		if (a.gzhead.name) {
			let e,
				i = a.pending;
			do {
				if (a.pending === a.pending_buf_size) {
					if (
						(a.gzhead.hcrc &&
							a.pending > i &&
							(t.adler = N(t.adler, a.pending_buf, a.pending - i, i)),
						tw(t),
						0 !== a.pending)
					)
						return ((a.last_flush = -1), 0);
					i = 0;
				}
				((e = a.gzindex < a.gzhead.name.length ? 255 & a.gzhead.name.charCodeAt(a.gzindex++) : 0),
					tm(a, e));
			} while (0 !== e);
			(a.gzhead.hcrc && a.pending > i && (t.adler = N(t.adler, a.pending_buf, a.pending - i, i)),
				(a.gzindex = 0));
		}
		a.status = 91;
	}
	if (91 === a.status) {
		if (a.gzhead.comment) {
			let e,
				i = a.pending;
			do {
				if (a.pending === a.pending_buf_size) {
					if (
						(a.gzhead.hcrc &&
							a.pending > i &&
							(t.adler = N(t.adler, a.pending_buf, a.pending - i, i)),
						tw(t),
						0 !== a.pending)
					)
						return ((a.last_flush = -1), 0);
					i = 0;
				}
				((e =
					a.gzindex < a.gzhead.comment.length ? 255 & a.gzhead.comment.charCodeAt(a.gzindex++) : 0),
					tm(a, e));
			} while (0 !== e);
			a.gzhead.hcrc && a.pending > i && (t.adler = N(t.adler, a.pending_buf, a.pending - i, i));
		}
		a.status = 103;
	}
	if (103 === a.status) {
		if (a.gzhead.hcrc) {
			if (a.pending + 2 > a.pending_buf_size && (tw(t), 0 !== a.pending))
				return ((a.last_flush = -1), 0);
			(tm(a, 255 & t.adler), tm(a, (t.adler >> 8) & 255), (t.adler = 0));
		}
		if (((a.status = 113), tw(t), 0 !== a.pending)) return ((a.last_flush = -1), 0);
	}
	if (0 !== t.avail_in || 0 !== a.lookahead || (0 !== e && 666 !== a.status)) {
		let i =
			0 === a.level
				? ty(a, e)
				: 2 === a.strategy
					? ((t, e) => {
							let a;
							for (;;) {
								if (0 === t.lookahead && (tv(t), 0 === t.lookahead)) {
									if (0 === e) return 1;
									break;
								}
								if (
									((t.match_length = 0),
									(a = j(t, 0, t.window[t.strstart])),
									t.lookahead--,
									t.strstart++,
									a && (tb(t, !1), 0 === t.strm.avail_out))
								)
									return 1;
							}
							return ((t.insert = 0), 4 === e)
								? (tb(t, !0), 0 === t.strm.avail_out)
									? 3
									: 4
								: t.sym_next && (tb(t, !1), 0 === t.strm.avail_out)
									? 1
									: 2;
						})(a, e)
					: 3 === a.strategy
						? ((t, e) => {
								let a,
									i,
									s,
									r,
									n = t.window;
								for (;;) {
									if (t.lookahead <= 258) {
										if ((tv(t), t.lookahead <= 258 && 0 === e)) return 1;
										if (0 === t.lookahead) break;
									}
									if (
										((t.match_length = 0),
										t.lookahead >= 3 &&
											t.strstart > 0 &&
											(i = n[(s = t.strstart - 1)]) === n[++s] &&
											i === n[++s] &&
											i === n[++s])
									) {
										r = t.strstart + 258;
										do;
										while (
											i === n[++s] &&
											i === n[++s] &&
											i === n[++s] &&
											i === n[++s] &&
											i === n[++s] &&
											i === n[++s] &&
											i === n[++s] &&
											i === n[++s] &&
											s < r
										);
										((t.match_length = 258 - (r - s)),
											t.match_length > t.lookahead && (t.match_length = t.lookahead));
									}
									if (
										(t.match_length >= 3
											? ((a = j(t, 1, t.match_length - 3)),
												(t.lookahead -= t.match_length),
												(t.strstart += t.match_length),
												(t.match_length = 0))
											: ((a = j(t, 0, t.window[t.strstart])), t.lookahead--, t.strstart++),
										a && (tb(t, !1), 0 === t.strm.avail_out))
									)
										return 1;
								}
								return ((t.insert = 0), 4 === e)
									? (tb(t, !0), 0 === t.strm.avail_out)
										? 3
										: 4
									: t.sym_next && (tb(t, !1), 0 === t.strm.avail_out)
										? 1
										: 2;
							})(a, e)
						: tU[a.level].func(a, e);
		if (((3 === i || 4 === i) && (a.status = 666), 1 === i || 3 === i))
			return (0 === t.avail_out && (a.last_flush = -1), 0);
		if (2 === i) {
			if (1 === e)
				(z(a, 2, 3),
					A(a, 256, c),
					16 === a.bi_valid
						? (x(a, a.bi_buf), (a.bi_buf = 0), (a.bi_valid = 0))
						: a.bi_valid >= 8 &&
							((a.pending_buf[a.pending++] = 255 & a.bi_buf), (a.bi_buf >>= 8), (a.bi_valid -= 8)));
			else
				5 !== e &&
					(F(a, 0, 0, !1),
					3 === e &&
						(t_(a.head),
						0 === a.lookahead && ((a.strstart = 0), (a.block_start = 0), (a.insert = 0))));
			if ((tw(t), 0 === t.avail_out)) return ((a.last_flush = -1), 0);
		}
	}
	return 4 !== e
		? 0
		: a.wrap <= 0
			? 1
			: (2 === a.wrap
					? (tm(a, 255 & t.adler),
						tm(a, (t.adler >> 8) & 255),
						tm(a, (t.adler >> 16) & 255),
						tm(a, (t.adler >> 24) & 255),
						tm(a, 255 & t.total_in),
						tm(a, (t.total_in >> 8) & 255),
						tm(a, (t.total_in >> 16) & 255),
						tm(a, (t.total_in >> 24) & 255))
					: (tg(a, t.adler >>> 16), tg(a, 65535 & t.adler)),
				tw(t),
				a.wrap > 0 && (a.wrap = -a.wrap),
				+(0 === a.pending));
};
/** @line 1563 */
(strm) => {
	if (deflateStateCheck(strm)) return -2;
	const status = strm.state.status;
	strm.state = null;
	return status === BUSY_STATE ? err(strm, -3) : 0;
};
/** @line 1563 */
(e) => {
	if (ce(e)) return -2;
	let a = e.state.status;
	return ((e.state = null), a === P ? K(e, -3) : 0);
};
/** @line 1563 */
(t) => {
	if (tB(t)) return -2;
	let e = t.state.status;
	return ((t.state = null), 113 === e ? to(t, -3) : 0);
};
/** @line 1569 */
(strm, dictionary) => {
	let dictLength = dictionary.length;
	if (deflateStateCheck(strm)) return -2;
	const s = strm.state;
	const wrap = s.wrap;
	if (wrap === 2 || (wrap === 1 && s.status !== INIT_STATE) || s.lookahead) return -2;
	if (wrap === 1) strm.adler = adler32(strm.adler, dictionary, dictLength, 0);
	s.wrap = 0;
	if (dictLength >= s.w_size) {
		if (wrap === 0) {
			zero(s.head);
			s.strstart = 0;
			s.block_start = 0;
			s.insert = 0;
		}
		let tmpDict = new Uint8Array(s.w_size);
		tmpDict.set(dictionary.subarray(dictLength - s.w_size, dictLength), 0);
		dictionary = tmpDict;
		dictLength = s.w_size;
	}
	const avail = strm.avail_in;
	const next = strm.next_in;
	const input = strm.input;
	strm.avail_in = dictLength;
	strm.next_in = 0;
	strm.input = dictionary;
	fill_window(s);
	while (s.lookahead >= MIN_MATCH) {
		let str = s.strstart;
		let n = s.lookahead - (MIN_MATCH - 1);
		do {
			INSERT_STRING(s, str);
			str++;
		} while (--n);
		s.strstart = str;
		s.lookahead = MIN_MATCH - 1;
		fill_window(s);
	}
	s.strstart += s.lookahead;
	s.block_start = s.strstart;
	s.insert = s.lookahead;
	s.lookahead = 0;
	s.match_length = s.prev_length = MIN_MATCH - 1;
	s.match_available = 0;
	strm.next_in = next;
	strm.input = input;
	strm.avail_in = avail;
	s.wrap = wrap;
	return 0;
};
/** @line 1569 */
(e, a) => {
	let t = a.length;
	if (ce(e)) return -2;
	let n = e.state,
		i = n.wrap;
	if (i === 2 || (i === 1 && n.status !== q) || n.lookahead) return -2;
	if ((i === 1 && (e.adler = ue(e.adler, a, t, 0)), (n.wrap = 0), t >= n.w_size)) {
		i === 0 && (F(n.head), (n.strstart = 0), (n.block_start = 0), (n.insert = 0));
		let f = new Uint8Array(n.w_size);
		(f.set(a.subarray(t - n.w_size, t), 0), (a = f), (t = n.w_size));
	}
	let r = e.avail_in,
		o = e.next_in,
		_ = e.input;
	for (e.avail_in = t, e.next_in = 0, e.input = a, ee(n); n.lookahead >= y;) {
		let f = n.strstart,
			l = n.lookahead - (y - 1);
		do (W(n, f), f++);
		while (--l);
		((n.strstart = f), (n.lookahead = y - 1), ee(n));
	}
	return (
		(n.strstart += n.lookahead),
		(n.block_start = n.strstart),
		(n.insert = n.lookahead),
		(n.lookahead = 0),
		(n.match_length = n.prev_length = y - 1),
		(n.match_available = 0),
		(e.next_in = o),
		(e.input = _),
		(e.avail_in = r),
		(n.wrap = i),
		0
	);
};
/** @line 1569 */
(t, e) => {
	let a = e.length;
	if (tB(t)) return -2;
	let i = t.state,
		s = i.wrap;
	if (2 === s || (1 === s && 42 !== i.status) || i.lookahead) return -2;
	if ((1 === s && (t.adler = H(t.adler, e, a, 0)), (i.wrap = 0), a >= i.w_size)) {
		0 === s && (t_(i.head), (i.strstart = 0), (i.block_start = 0), (i.insert = 0));
		let t = new Uint8Array(i.w_size);
		(t.set(e.subarray(a - i.w_size, a), 0), (e = t), (a = i.w_size));
	}
	let r = t.avail_in,
		n = t.next_in,
		l = t.input;
	for (t.avail_in = a, t.next_in = 0, t.input = e, tv(i); i.lookahead >= 3;) {
		let t = i.strstart,
			e = i.lookahead - 2;
		do (tc(i, t), t++);
		while (--e);
		((i.strstart = t), (i.lookahead = 2), tv(i));
	}
	return (
		(i.strstart += i.lookahead),
		(i.block_start = i.strstart),
		(i.insert = i.lookahead),
		(i.lookahead = 0),
		(i.match_length = i.prev_length = 2),
		(i.match_available = 0),
		(t.next_in = n),
		(t.input = l),
		(t.avail_in = r),
		(i.wrap = s),
		0
	);
};
/** @line 1624 */
(function inflate_fast(strm, start) {
	let _in;
	let last;
	let _out;
	let beg;
	let end;
	let dmax;
	let wsize;
	let whave;
	let wnext;
	let s_window;
	let hold;
	let bits;
	let lcode;
	let dcode;
	let lmask;
	let dmask;
	let here;
	let op;
	let len;
	let dist;
	let from;
	let from_source;
	let input, output;
	const state = strm.state;
	_in = strm.next_in;
	input = strm.input;
	last = _in + (strm.avail_in - 5);
	_out = strm.next_out;
	output = strm.output;
	beg = _out - (start - strm.avail_out);
	end = _out + (strm.avail_out - 257);
	dmax = state.dmax;
	wsize = state.wsize;
	whave = state.whave;
	wnext = state.wnext;
	s_window = state.window;
	hold = state.hold;
	bits = state.bits;
	lcode = state.lencode;
	dcode = state.distcode;
	lmask = (1 << state.lenbits) - 1;
	dmask = (1 << state.distbits) - 1;
	top: do {
		if (bits < 15) {
			hold += input[_in++] << bits;
			bits += 8;
			hold += input[_in++] << bits;
			bits += 8;
		}
		here = lcode[hold & lmask];
		dolen: for (;;) {
			op = here >>> 24;
			hold >>>= op;
			bits -= op;
			op = (here >>> 16) & 255;
			if (op === 0) output[_out++] = here & 65535;
			else if (op & 16) {
				len = here & 65535;
				op &= 15;
				if (op) {
					if (bits < op) {
						hold += input[_in++] << bits;
						bits += 8;
					}
					len += hold & ((1 << op) - 1);
					hold >>>= op;
					bits -= op;
				}
				if (bits < 15) {
					hold += input[_in++] << bits;
					bits += 8;
					hold += input[_in++] << bits;
					bits += 8;
				}
				here = dcode[hold & dmask];
				dodist: for (;;) {
					op = here >>> 24;
					hold >>>= op;
					bits -= op;
					op = (here >>> 16) & 255;
					if (op & 16) {
						dist = here & 65535;
						op &= 15;
						if (bits < op) {
							hold += input[_in++] << bits;
							bits += 8;
							if (bits < op) {
								hold += input[_in++] << bits;
								bits += 8;
							}
						}
						dist += hold & ((1 << op) - 1);
						if (dist > dmax) {
							strm.msg = "invalid distance too far back";
							state.mode = BAD$1;
							break top;
						}
						hold >>>= op;
						bits -= op;
						op = _out - beg;
						if (dist > op) {
							op = dist - op;
							if (op > whave) {
								if (state.sane) {
									strm.msg = "invalid distance too far back";
									state.mode = BAD$1;
									break top;
								}
							}
							from = 0;
							from_source = s_window;
							if (wnext === 0) {
								from += wsize - op;
								if (op < len) {
									len -= op;
									do output[_out++] = s_window[from++];
									while (--op);
									from = _out - dist;
									from_source = output;
								}
							} else if (wnext < op) {
								from += wsize + wnext - op;
								op -= wnext;
								if (op < len) {
									len -= op;
									do output[_out++] = s_window[from++];
									while (--op);
									from = 0;
									if (wnext < len) {
										op = wnext;
										len -= op;
										do output[_out++] = s_window[from++];
										while (--op);
										from = _out - dist;
										from_source = output;
									}
								}
							} else {
								from += wnext - op;
								if (op < len) {
									len -= op;
									do output[_out++] = s_window[from++];
									while (--op);
									from = _out - dist;
									from_source = output;
								}
							}
							while (len > 2) {
								output[_out++] = from_source[from++];
								output[_out++] = from_source[from++];
								output[_out++] = from_source[from++];
								len -= 3;
							}
							if (len) {
								output[_out++] = from_source[from++];
								if (len > 1) output[_out++] = from_source[from++];
							}
						} else {
							from = _out - dist;
							do {
								output[_out++] = output[from++];
								output[_out++] = output[from++];
								output[_out++] = output[from++];
								len -= 3;
							} while (len > 2);
							if (len) {
								output[_out++] = output[from++];
								if (len > 1) output[_out++] = output[from++];
							}
						}
					} else if ((op & 64) === 0) {
						here = dcode[(here & 65535) + (hold & ((1 << op) - 1))];
						continue dodist;
					} else {
						strm.msg = "invalid distance code";
						state.mode = BAD$1;
						break top;
					}
					break;
				}
			} else if ((op & 64) === 0) {
				here = lcode[(here & 65535) + (hold & ((1 << op) - 1))];
				continue dolen;
			} else if (op & 32) {
				state.mode = TYPE$1;
				break top;
			} else {
				strm.msg = "invalid literal/length code";
				state.mode = BAD$1;
				break top;
			}
			break;
		}
	} while (_in < last && _out < end);
	len = bits >> 3;
	_in -= len;
	bits -= len << 3;
	hold &= (1 << bits) - 1;
	strm.next_in = _in;
	strm.next_out = _out;
	strm.avail_in = _in < last ? 5 + (last - _in) : 5 - (_in - last);
	strm.avail_out = _out < end ? 257 + (end - _out) : 257 - (_out - end);
	state.hold = hold;
	state.bits = bits;
});
/** @line 1624 */
(function yi(e, a) {
	let t,
		n,
		i,
		r,
		o,
		_,
		f,
		l,
		h,
		z,
		s,
		d,
		A,
		T,
		k,
		v,
		b,
		u,
		w,
		D,
		m,
		p,
		E,
		c,
		g = e.state;
	((t = e.next_in),
		(E = e.input),
		(n = t + (e.avail_in - 5)),
		(i = e.next_out),
		(c = e.output),
		(r = i - (a - e.avail_out)),
		(o = i + (e.avail_out - 257)),
		(_ = g.dmax),
		(f = g.wsize),
		(l = g.whave),
		(h = g.wnext),
		(z = g.window),
		(s = g.hold),
		(d = g.bits),
		(A = g.lencode),
		(T = g.distcode),
		(k = (1 << g.lenbits) - 1),
		(v = (1 << g.distbits) - 1));
	e: do {
		(d < 15 && ((s += E[t++] << d), (d += 8), (s += E[t++] << d), (d += 8)), (b = A[s & k]));
		t: for (;;) {
			if (((u = b >>> 24), (s >>>= u), (d -= u), (u = (b >>> 16) & 255), u === 0))
				c[i++] = b & 65535;
			else if (u & 16) {
				((w = b & 65535),
					(u &= 15),
					u &&
						(d < u && ((s += E[t++] << d), (d += 8)),
						(w += s & ((1 << u) - 1)),
						(s >>>= u),
						(d -= u)),
					d < 15 && ((s += E[t++] << d), (d += 8), (s += E[t++] << d), (d += 8)),
					(b = T[s & v]));
				a: for (;;) {
					if (((u = b >>> 24), (s >>>= u), (d -= u), (u = (b >>> 16) & 255), u & 16)) {
						if (
							((D = b & 65535),
							(u &= 15),
							d < u && ((s += E[t++] << d), (d += 8), d < u && ((s += E[t++] << d), (d += 8))),
							(D += s & ((1 << u) - 1)),
							D > _)
						) {
							((e.msg = "invalid distance too far back"), (g.mode = ve));
							break e;
						}
						if (((s >>>= u), (d -= u), (u = i - r), D > u)) {
							if (((u = D - u), u > l && g.sane)) {
								((e.msg = "invalid distance too far back"), (g.mode = ve));
								break e;
							}
							if (((m = 0), (p = z), h === 0)) {
								if (((m += f - u), u < w)) {
									w -= u;
									do c[i++] = z[m++];
									while (--u);
									((m = i - D), (p = c));
								}
							} else if (h < u) {
								if (((m += f + h - u), (u -= h), u < w)) {
									w -= u;
									do c[i++] = z[m++];
									while (--u);
									if (((m = 0), h < w)) {
										((u = h), (w -= u));
										do c[i++] = z[m++];
										while (--u);
										((m = i - D), (p = c));
									}
								}
							} else if (((m += h - u), u < w)) {
								w -= u;
								do c[i++] = z[m++];
								while (--u);
								((m = i - D), (p = c));
							}
							for (; w > 2;) ((c[i++] = p[m++]), (c[i++] = p[m++]), (c[i++] = p[m++]), (w -= 3));
							w && ((c[i++] = p[m++]), w > 1 && (c[i++] = p[m++]));
						} else {
							m = i - D;
							do ((c[i++] = c[m++]), (c[i++] = c[m++]), (c[i++] = c[m++]), (w -= 3));
							while (w > 2);
							w && ((c[i++] = c[m++]), w > 1 && (c[i++] = c[m++]));
						}
					} else if ((u & 64) === 0) {
						b = T[(b & 65535) + (s & ((1 << u) - 1))];
						continue a;
					} else {
						((e.msg = "invalid distance code"), (g.mode = ve));
						break e;
					}
					break;
				}
			} else if ((u & 64) === 0) {
				b = A[(b & 65535) + (s & ((1 << u) - 1))];
				continue t;
			} else if (u & 32) {
				g.mode = xi;
				break e;
			} else {
				((e.msg = "invalid literal/length code"), (g.mode = ve));
				break e;
			}
			break;
		}
	} while (t < n && i < o);
	((w = d >> 3),
		(t -= w),
		(d -= w << 3),
		(s &= (1 << d) - 1),
		(e.next_in = t),
		(e.next_out = i),
		(e.avail_in = t < n ? 5 + (n - t) : 5 - (t - n)),
		(e.avail_out = i < o ? 257 + (o - i) : 257 - (i - o)),
		(g.hold = s),
		(g.bits = d));
});
/** @line 1976 */
(type, lens, lens_index, codes, table, table_index, work, opts) => {
	const bits = opts.bits;
	let len = 0;
	let sym = 0;
	let min = 0,
		max = 0;
	let root = 0;
	let curr = 0;
	let drop = 0;
	let left = 0;
	let used = 0;
	let huff = 0;
	let incr;
	let fill;
	let low;
	let mask;
	let next;
	let base = null;
	let match;
	const count = /* @__PURE__ */ new Uint16Array(16);
	const offs = /* @__PURE__ */ new Uint16Array(16);
	let extra = null;
	let here_bits, here_op, here_val;
	for (len = 0; len <= MAXBITS; len++) count[len] = 0;
	for (sym = 0; sym < codes; sym++) count[lens[lens_index + sym]]++;
	root = bits;
	for (max = MAXBITS; max >= 1; max--) if (count[max] !== 0) break;
	if (root > max) root = max;
	if (max === 0) {
		table[table_index++] = 20971520;
		table[table_index++] = 20971520;
		opts.bits = 1;
		return 0;
	}
	for (min = 1; min < max; min++) if (count[min] !== 0) break;
	if (root < min) root = min;
	left = 1;
	for (len = 1; len <= MAXBITS; len++) {
		left <<= 1;
		left -= count[len];
		if (left < 0) return -1;
	}
	if (left > 0 && (type === CODES$1 || max !== 1)) return -1;
	offs[1] = 0;
	for (len = 1; len < MAXBITS; len++) offs[len + 1] = offs[len] + count[len];
	for (sym = 0; sym < codes; sym++)
		if (lens[lens_index + sym] !== 0) work[offs[lens[lens_index + sym]]++] = sym;
	if (type === CODES$1) {
		base = extra = work;
		match = 20;
	} else if (type === LENS$1) {
		base = lbase;
		extra = lext;
		match = 257;
	} else {
		base = dbase;
		extra = dext;
		match = 0;
	}
	huff = 0;
	sym = 0;
	len = min;
	next = table_index;
	curr = root;
	drop = 0;
	low = -1;
	used = 1 << root;
	mask = used - 1;
	if ((type === LENS$1 && used > ENOUGH_LENS$1) || (type === DISTS$1 && used > ENOUGH_DISTS$1))
		return 1;
	for (;;) {
		here_bits = len - drop;
		if (work[sym] + 1 < match) {
			here_op = 0;
			here_val = work[sym];
		} else if (work[sym] >= match) {
			here_op = extra[work[sym] - match];
			here_val = base[work[sym] - match];
		} else {
			here_op = 96;
			here_val = 0;
		}
		incr = 1 << (len - drop);
		fill = 1 << curr;
		min = fill;
		do {
			fill -= incr;
			table[next + (huff >> drop) + fill] = (here_bits << 24) | (here_op << 16) | here_val | 0;
		} while (fill !== 0);
		incr = 1 << (len - 1);
		while (huff & incr) incr >>= 1;
		if (incr !== 0) {
			huff &= incr - 1;
			huff += incr;
		} else huff = 0;
		sym++;
		if (--count[len] === 0) {
			if (len === max) break;
			len = lens[lens_index + work[sym]];
		}
		if (len > root && (huff & mask) !== low) {
			if (drop === 0) drop = root;
			next += min;
			curr = len - drop;
			left = 1 << curr;
			while (curr + drop < max) {
				left -= count[curr + drop];
				if (left <= 0) break;
				curr++;
				left <<= 1;
			}
			used += 1 << curr;
			if ((type === LENS$1 && used > ENOUGH_LENS$1) || (type === DISTS$1 && used > ENOUGH_DISTS$1))
				return 1;
			low = huff & mask;
			table[low] = (root << 24) | (curr << 16) | (next - table_index) | 0;
		}
	}
	if (huff !== 0) table[next + huff] = ((len - drop) << 24) | 4194304;
	opts.bits = root;
	return 0;
};
/** @line 1976 */
(e, a, t, n, i, r, o, _) => {
	let f = _.bits,
		l = 0,
		h = 0,
		z = 0,
		s = 0,
		d = 0,
		A = 0,
		T = 0,
		k = 0,
		v = 0,
		b = 0,
		u,
		w,
		D,
		m,
		p,
		E = null,
		c,
		g = new Uint16Array(16),
		U = new Uint16Array(16),
		$ = null,
		lt,
		we,
		be;
	for (l = 0; l <= ge; l++) g[l] = 0;
	for (h = 0; h < n; h++) g[a[t + h]]++;
	for (d = f, s = ge; s >= 1 && g[s] === 0; s--);
	if ((d > s && (d = s), s === 0))
		return ((i[r++] = 20971520), (i[r++] = 20971520), (_.bits = 1), 0);
	for (z = 1; z < s && g[z] === 0; z++);
	for (d < z && (d = z), k = 1, l = 1; l <= ge; l++) if (((k <<= 1), (k -= g[l]), k < 0)) return -1;
	if (k > 0 && (e === gt || s !== 1)) return -1;
	for (U[1] = 0, l = 1; l < ge; l++) U[l + 1] = U[l] + g[l];
	for (h = 0; h < n; h++) a[t + h] !== 0 && (o[U[a[t + h]]++] = h);
	if (
		(e === gt
			? ((E = $ = o), (c = 20))
			: e === Re
				? ((E = zi), ($ = Ei), (c = 257))
				: ((E = Ai), ($ = Si), (c = 0)),
		(b = 0),
		(h = 0),
		(l = z),
		(p = r),
		(A = d),
		(T = 0),
		(D = -1),
		(v = 1 << d),
		(m = v - 1),
		(e === Re && v > bt) || (e === pt && v > vt))
	)
		return 1;
	for (;;) {
		((lt = l - T),
			o[h] + 1 < c
				? ((we = 0), (be = o[h]))
				: o[h] >= c
					? ((we = $[o[h] - c]), (be = E[o[h] - c]))
					: ((we = 96), (be = 0)),
			(u = 1 << (l - T)),
			(w = 1 << A),
			(z = w));
		do ((w -= u), (i[p + (b >> T) + w] = (lt << 24) | (we << 16) | be | 0));
		while (w !== 0);
		for (u = 1 << (l - 1); b & u;) u >>= 1;
		if ((u !== 0 ? ((b &= u - 1), (b += u)) : (b = 0), h++, --g[l] === 0)) {
			if (l === s) break;
			l = a[t + o[h]];
		}
		if (l > d && (b & m) !== D) {
			for (
				T === 0 && (T = d), p += z, A = l - T, k = 1 << A;
				A + T < s && ((k -= g[A + T]), !(k <= 0));
			)
				(A++, (k <<= 1));
			if (((v += 1 << A), (e === Re && v > bt) || (e === pt && v > vt))) return 1;
			((D = b & m), (i[D] = (d << 24) | (A << 16) | (p - r) | 0));
		}
	}
	return (b !== 0 && (i[p + b] = ((l - T) << 24) | 4194304), (_.bits = d), 0);
};
/** @line 1976 */
(t, e, a, i, s, r, n, l) => {
	let h,
		o,
		d,
		_,
		f,
		u,
		c,
		w,
		b,
		m = l.bits,
		g = 0,
		p = 0,
		k = 0,
		v = 0,
		y = 0,
		x = 0,
		z = 0,
		A = 0,
		U = 0,
		E = 0,
		B = null,
		R = new Uint16Array(16),
		D = new Uint16Array(16),
		S = null;
	for (g = 0; g <= 15; g++) R[g] = 0;
	for (p = 0; p < i; p++) R[e[a + p]]++;
	for (y = m, v = 15; v >= 1 && 0 === R[v]; v--);
	if ((y > v && (y = v), 0 === v))
		return ((s[r++] = 0x1400000), (s[r++] = 0x1400000), (l.bits = 1), 0);
	for (k = 1; k < v && 0 === R[k]; k++);
	for (y < k && (y = k), A = 1, g = 1; g <= 15; g++) if (((A <<= 1), (A -= R[g]) < 0)) return -1;
	if (A > 0 && (0 === t || 1 !== v)) return -1;
	for (D[1] = 0, g = 1; g < 15; g++) D[g + 1] = D[g] + R[g];
	for (p = 0; p < i; p++) 0 !== e[a + p] && (n[D[e[a + p]]++] = p);
	if (
		(0 === t
			? ((B = S = n), (u = 20))
			: 1 === t
				? ((B = tF), (S = tj), (u = 257))
				: ((B = tH), (S = tC), (u = 0)),
		(E = 0),
		(p = 0),
		(g = k),
		(f = r),
		(x = y),
		(z = 0),
		(d = -1),
		(_ = (U = 1 << y) - 1),
		(1 === t && U > 852) || (2 === t && U > 592))
	)
		return 1;
	for (;;) {
		((c = g - z),
			n[p] + 1 < u
				? ((w = 0), (b = n[p]))
				: n[p] >= u
					? ((w = S[n[p] - u]), (b = B[n[p] - u]))
					: ((w = 96), (b = 0)),
			(h = 1 << (g - z)),
			(k = o = 1 << x));
		do s[f + (E >> z) + (o -= h)] = (c << 24) | (w << 16) | b;
		while (0 !== o);
		for (h = 1 << (g - 1); E & h;) h >>= 1;
		if ((0 !== h ? ((E &= h - 1), (E += h)) : (E = 0), p++, 0 == --R[g])) {
			if (g === v) break;
			g = e[a + n[p]];
		}
		if (g > y && (E & _) !== d) {
			for (0 === z && (z = y), f += k, A = 1 << (x = g - z); x + z < v && !((A -= R[x + z]) <= 0);)
				(x++, (A <<= 1));
			if (((U += 1 << x), (1 === t && U > 852) || (2 === t && U > 592))) return 1;
			s[(d = E & _)] = (y << 24) | (x << 16) | (f - r);
		}
	}
	return (0 !== E && (s[f + E] = ((g - z) << 24) | 4194304), (l.bits = y), 0);
};
/** @line 2134 */
(q) => {
	return ((q >>> 24) & 255) + ((q >>> 8) & 65280) + ((q & 65280) << 8) + ((q & 255) << 24);
};
/** @line 2138 */
({
	method() {
		this.strm = null;
		this.mode = 0;
		this.last = false;
		this.wrap = 0;
		this.havedict = false;
		this.flags = 0;
		this.dmax = 0;
		this.check = 0;
		this.total = 0;
		this.head = null;
		this.wbits = 0;
		this.wsize = 0;
		this.whave = 0;
		this.wnext = 0;
		this.window = null;
		this.hold = 0;
		this.bits = 0;
		this.length = 0;
		this.offset = 0;
		this.extra = 0;
		this.lencode = null;
		this.distcode = null;
		this.lenbits = 0;
		this.distbits = 0;
		this.ncode = 0;
		this.nlen = 0;
		this.ndist = 0;
		this.have = 0;
		this.next = null;
		this.lens = /* @__PURE__ */ new Uint16Array(320);
		this.work = /* @__PURE__ */ new Uint16Array(288);
		this.lendyn = null;
		this.distdyn = null;
		this.sane = 0;
		this.back = 0;
		this.was = 0;
	},
});
/** @line 2138 */
({
	method() {
		((this.strm = null),
			(this.mode = 0),
			(this.last = !1),
			(this.wrap = 0),
			(this.havedict = !1),
			(this.flags = 0),
			(this.dmax = 0),
			(this.check = 0),
			(this.total = 0),
			(this.head = null),
			(this.wbits = 0),
			(this.wsize = 0),
			(this.whave = 0),
			(this.wnext = 0),
			(this.window = null),
			(this.hold = 0),
			(this.bits = 0),
			(this.length = 0),
			(this.offset = 0),
			(this.extra = 0),
			(this.lencode = null),
			(this.distcode = null),
			(this.lenbits = 0),
			(this.distbits = 0),
			(this.ncode = 0),
			(this.nlen = 0),
			(this.ndist = 0),
			(this.have = 0),
			(this.next = null),
			(this.lens = new Uint16Array(320)),
			(this.work = new Uint16Array(288)),
			(this.lendyn = null),
			(this.distdyn = null),
			(this.sane = 0),
			(this.back = 0),
			(this.was = 0));
	},
});
/** @line 2177 */
(strm) => {
	if (!strm) return 1;
	const state = strm.state;
	if (!state || state.strm !== strm || state.mode < HEAD || state.mode > SYNC) return 1;
	return 0;
};
/** @line 2177 */
(e) => {
	if (!e) return 1;
	let a = e.state;
	return !a || a.strm !== e || a.mode < Ae || a.mode > ba ? 1 : 0;
};
/** @line 2177 */
(t) => {
	if (!t) return 1;
	let e = t.state;
	return +(!e || e.strm !== t || e.mode < 16180 || e.mode > 16211);
};
/** @line 2183 */
(strm) => {
	if (inflateStateCheck(strm)) return -2;
	const state = strm.state;
	strm.total_in = strm.total_out = state.total = 0;
	strm.msg = "";
	if (state.wrap) strm.adler = state.wrap & 1;
	state.mode = HEAD;
	state.last = 0;
	state.havedict = 0;
	state.flags = -1;
	state.dmax = 32768;
	state.head = null;
	state.hold = 0;
	state.bits = 0;
	state.lencode = state.lendyn = new Int32Array(ENOUGH_LENS);
	state.distcode = state.distdyn = new Int32Array(ENOUGH_DISTS);
	state.sane = 1;
	state.back = -1;
	return 0;
};
/** @line 2183 */
(e) => {
	if (V(e)) return -2;
	let a = e.state;
	return (
		(e.total_in = e.total_out = a.total = 0),
		(e.msg = ""),
		a.wrap && (e.adler = a.wrap & 1),
		(a.mode = Ae),
		(a.last = 0),
		(a.havedict = 0),
		(a.flags = -1),
		(a.dmax = 32768),
		(a.head = null),
		(a.hold = 0),
		(a.bits = 0),
		(a.lencode = a.lendyn = new Int32Array(Di)),
		(a.distcode = a.distdyn = new Int32Array(Ii)),
		(a.sane = 1),
		(a.back = -1),
		0
	);
};
/** @line 2183 */
(t) => {
	if (tG(t)) return -2;
	let e = t.state;
	return (
		(t.total_in = t.total_out = e.total = 0),
		(t.msg = ""),
		e.wrap && (t.adler = 1 & e.wrap),
		(e.mode = 16180),
		(e.last = 0),
		(e.havedict = 0),
		(e.flags = -1),
		(e.dmax = 32768),
		(e.head = null),
		(e.hold = 0),
		(e.bits = 0),
		(e.lencode = e.lendyn = new Int32Array(852)),
		(e.distcode = e.distdyn = new Int32Array(592)),
		(e.sane = 1),
		(e.back = -1),
		0
	);
};
/** @line 2203 */
(strm) => {
	if (inflateStateCheck(strm)) return -2;
	const state = strm.state;
	state.wsize = 0;
	state.whave = 0;
	state.wnext = 0;
	return inflateResetKeep(strm);
};
/** @line 2203 */
(e) => {
	if (V(e)) return -2;
	let a = e.state;
	return ((a.wsize = 0), (a.whave = 0), (a.wnext = 0), va(e));
};
/** @line 2211 */
(strm, windowBits) => {
	let wrap;
	if (inflateStateCheck(strm)) return -2;
	const state = strm.state;
	if (windowBits < 0) {
		wrap = 0;
		windowBits = -windowBits;
	} else {
		wrap = (windowBits >> 4) + 5;
		if (windowBits < 48) windowBits &= 15;
	}
	if (windowBits && (windowBits < 8 || windowBits > 15)) return -2;
	if (state.window !== null && state.wbits !== windowBits) state.window = null;
	state.wrap = wrap;
	state.wbits = windowBits;
	return inflateReset(strm);
};
/** @line 2211 */
(e, a) => {
	let t;
	if (V(e)) return -2;
	let n = e.state;
	return (
		a < 0 ? ((t = 0), (a = -a)) : ((t = (a >> 4) + 5), a < 48 && (a &= 15)),
		a && (a < 8 || a > 15)
			? -2
			: (n.window !== null && n.wbits !== a && (n.window = null),
				(n.wrap = t),
				(n.wbits = a),
				tt(e))
	);
};
/** @line 2211 */
(t, e) => {
	let a;
	if (tG(t)) return -2;
	let i = t.state;
	return (e < 0 ? ((a = 0), (e = -e)) : ((a = (e >> 4) + 5), e < 48 && (e &= 15)),
	e && (e < 8 || e > 15))
		? -2
		: (null !== i.window && i.wbits !== e && (i.window = null), (i.wrap = a), (i.wbits = e), tP(t));
};
/** @line 2228 */
(strm, windowBits) => {
	if (!strm) return -2;
	const state = new InflateState();
	strm.state = state;
	state.strm = strm;
	state.window = null;
	state.mode = HEAD;
	const ret = inflateReset2(strm, windowBits);
	if (ret !== 0) strm.state = null;
	return ret;
};
/** @line 2228 */
(e, a) => {
	if (!e) return -2;
	let t = new Ri();
	((e.state = t), (t.strm = e), (t.window = null), (t.mode = Ae));
	let n = ga(e, a);
	return (n !== 0 && (e.state = null), n);
};
/** @line 2228 */
(t, e) => {
	if (!t) return -2;
	let a = new tK();
	((t.state = a), (a.strm = t), (a.window = null), (a.mode = 16180));
	let i = tX(t, e);
	return (0 !== i && (t.state = null), i);
};
/** @line 2244 */
(state) => {
	if (virgin) {
		lenfix = /* @__PURE__ */ new Int32Array(512);
		distfix = /* @__PURE__ */ new Int32Array(32);
		let sym = 0;
		while (sym < 144) state.lens[sym++] = 8;
		while (sym < 256) state.lens[sym++] = 9;
		while (sym < 280) state.lens[sym++] = 7;
		while (sym < 288) state.lens[sym++] = 8;
		inflate_table(LENS, state.lens, 0, 288, lenfix, 0, state.work, { bits: 9 });
		sym = 0;
		while (sym < 32) state.lens[sym++] = 5;
		inflate_table(DISTS, state.lens, 0, 32, distfix, 0, state.work, { bits: 5 });
		virgin = false;
	}
	state.lencode = lenfix;
	state.lenbits = 9;
	state.distcode = distfix;
	state.distbits = 5;
};
/** @line 2244 */
(e) => {
	if (Xt) {
		((Ce = new Int32Array(512)), (He = new Int32Array(32)));
		let a = 0;
		for (; a < 144;) e.lens[a++] = 8;
		for (; a < 256;) e.lens[a++] = 9;
		for (; a < 280;) e.lens[a++] = 7;
		for (; a < 288;) e.lens[a++] = 8;
		for (_e(ca, e.lens, 0, 288, Ce, 0, e.work, { bits: 9 }), a = 0; a < 32;) e.lens[a++] = 5;
		(_e(wa, e.lens, 0, 32, He, 0, e.work, { bits: 5 }), (Xt = !1));
	}
	((e.lencode = Ce), (e.lenbits = 9), (e.distcode = He), (e.distbits = 5));
};
/** @line 2244 */
(t) => {
	if (tQ) {
		((i = new Int32Array(512)), (s = new Int32Array(32)));
		let e = 0;
		for (; e < 144;) t.lens[e++] = 8;
		for (; e < 256;) t.lens[e++] = 9;
		for (; e < 280;) t.lens[e++] = 7;
		for (; e < 288;) t.lens[e++] = 8;
		for (tN(1, t.lens, 0, 288, i, 0, t.work, { bits: 9 }), e = 0; e < 32;) t.lens[e++] = 5;
		(tN(2, t.lens, 0, 32, s, 0, t.work, { bits: 5 }), (tQ = !1));
	}
	((t.lencode = i), (t.lenbits = 9), (t.distcode = s), (t.distbits = 5));
};
/** @line 2264 */
(strm, src, end, copy) => {
	let dist;
	const state = strm.state;
	if (state.window === null) state.window = new Uint8Array(1 << state.wbits);
	if (state.wsize === 0) {
		state.wsize = 1 << state.wbits;
		state.wnext = 0;
		state.whave = 0;
	}
	if (copy >= state.wsize) {
		state.window.set(src.subarray(end - state.wsize, end), 0);
		state.wnext = 0;
		state.whave = state.wsize;
	} else {
		dist = state.wsize - state.wnext;
		if (dist > copy) dist = copy;
		state.window.set(src.subarray(end - copy, end - copy + dist), state.wnext);
		copy -= dist;
		if (copy) {
			state.window.set(src.subarray(end - copy, end), 0);
			state.wnext = copy;
			state.whave = state.wsize;
		} else {
			state.wnext += dist;
			if (state.wnext === state.wsize) state.wnext = 0;
			if (state.whave < state.wsize) state.whave += dist;
		}
	}
	return 0;
};
/** @line 2264 */
(e, a, t, n) => {
	let i,
		r = e.state;
	return (
		r.window === null && (r.window = new Uint8Array(1 << r.wbits)),
		r.wsize === 0 && ((r.wsize = 1 << r.wbits), (r.wnext = 0), (r.whave = 0)),
		n >= r.wsize
			? (r.window.set(a.subarray(t - r.wsize, t), 0), (r.wnext = 0), (r.whave = r.wsize))
			: ((i = r.wsize - r.wnext),
				i > n && (i = n),
				r.window.set(a.subarray(t - n, t - n + i), r.wnext),
				(n -= i),
				n
					? (r.window.set(a.subarray(t - n, t), 0), (r.wnext = n), (r.whave = r.wsize))
					: ((r.wnext += i),
						r.wnext === r.wsize && (r.wnext = 0),
						r.whave < r.wsize && (r.whave += i))),
		0
	);
};
/** @line 2264 */
(t, e, a, i) => {
	let s,
		r = t.state;
	return (
		null === r.window && (r.window = new Uint8Array(1 << r.wbits)),
		0 === r.wsize && ((r.wsize = 1 << r.wbits), (r.wnext = 0), (r.whave = 0)),
		i >= r.wsize
			? (r.window.set(e.subarray(a - r.wsize, a), 0), (r.wnext = 0), (r.whave = r.wsize))
			: ((s = r.wsize - r.wnext) > i && (s = i),
				r.window.set(e.subarray(a - i, a - i + s), r.wnext),
				(i -= s)
					? (r.window.set(e.subarray(a - i, a), 0), (r.wnext = i), (r.whave = r.wsize))
					: ((r.wnext += s),
						r.wnext === r.wsize && (r.wnext = 0),
						r.whave < r.wsize && (r.whave += s))),
		0
	);
};
/** @line 2294 */
(strm, flush) => {
	let state;
	let input, output;
	let next;
	let put;
	let have, left;
	let hold;
	let bits;
	let _in, _out;
	let copy;
	let from;
	let from_source;
	let here = 0;
	let here_bits, here_op, here_val;
	let last_bits, last_op, last_val;
	let len;
	let ret;
	const hbuf = /* @__PURE__ */ new Uint8Array(4);
	let opts;
	let n;
	const order = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
	if (inflateStateCheck(strm) || !strm.output || (!strm.input && strm.avail_in !== 0)) return -2;
	state = strm.state;
	if (state.mode === TYPE) state.mode = TYPEDO;
	put = strm.next_out;
	output = strm.output;
	left = strm.avail_out;
	next = strm.next_in;
	input = strm.input;
	have = strm.avail_in;
	hold = state.hold;
	bits = state.bits;
	_in = have;
	_out = left;
	ret = 0;
	inf_leave: for (;;)
		switch (state.mode) {
			case HEAD:
				if (state.wrap === 0) {
					state.mode = TYPEDO;
					break;
				}
				while (bits < 16) {
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				if (state.wrap & 2 && hold === 35615) {
					if (state.wbits === 0) state.wbits = 15;
					state.check = 0;
					hbuf[0] = hold & 255;
					hbuf[1] = (hold >>> 8) & 255;
					state.check = crc32(state.check, hbuf, 2, 0);
					hold = 0;
					bits = 0;
					state.mode = FLAGS;
					break;
				}
				if (state.head) state.head.done = false;
				if (!(state.wrap & 1) || (((hold & 255) << 8) + (hold >> 8)) % 31) {
					strm.msg = "incorrect header check";
					state.mode = BAD;
					break;
				}
				if ((hold & 15) !== 8) {
					strm.msg = "unknown compression method";
					state.mode = BAD;
					break;
				}
				hold >>>= 4;
				bits -= 4;
				len = (hold & 15) + 8;
				if (state.wbits === 0) state.wbits = len;
				if (len > 15 || len > state.wbits) {
					strm.msg = "invalid window size";
					state.mode = BAD;
					break;
				}
				state.dmax = 1 << state.wbits;
				state.flags = 0;
				strm.adler = state.check = 1;
				state.mode = hold & 512 ? DICTID : TYPE;
				hold = 0;
				bits = 0;
				break;
			case FLAGS:
				while (bits < 16) {
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				state.flags = hold;
				if ((state.flags & 255) !== 8) {
					strm.msg = "unknown compression method";
					state.mode = BAD;
					break;
				}
				if (state.flags & 57344) {
					strm.msg = "unknown header flags set";
					state.mode = BAD;
					break;
				}
				if (state.head) state.head.text = (hold >> 8) & 1;
				if (state.flags & 512 && state.wrap & 4) {
					hbuf[0] = hold & 255;
					hbuf[1] = (hold >>> 8) & 255;
					state.check = crc32(state.check, hbuf, 2, 0);
				}
				hold = 0;
				bits = 0;
				state.mode = TIME;
			case TIME:
				while (bits < 32) {
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				if (state.head) state.head.time = hold >>> 0;
				if (state.flags & 512 && state.wrap & 4) {
					hbuf[0] = hold & 255;
					hbuf[1] = (hold >>> 8) & 255;
					hbuf[2] = (hold >>> 16) & 255;
					hbuf[3] = (hold >>> 24) & 255;
					state.check = crc32(state.check, hbuf, 4, 0);
				}
				hold = 0;
				bits = 0;
				state.mode = OS;
			case OS:
				while (bits < 16) {
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				if (state.head) {
					state.head.xflags = hold & 255;
					state.head.os = hold >> 8;
				}
				if (state.flags & 512 && state.wrap & 4) {
					hbuf[0] = hold & 255;
					hbuf[1] = (hold >>> 8) & 255;
					state.check = crc32(state.check, hbuf, 2, 0);
				}
				hold = 0;
				bits = 0;
				state.mode = EXLEN;
			case EXLEN:
				if (state.flags & 1024) {
					while (bits < 16) {
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					state.length = hold;
					if (state.head) state.head.extra_len = hold;
					if (state.flags & 512 && state.wrap & 4) {
						hbuf[0] = hold & 255;
						hbuf[1] = (hold >>> 8) & 255;
						state.check = crc32(state.check, hbuf, 2, 0);
					}
					hold = 0;
					bits = 0;
				} else if (state.head) state.head.extra = null;
				state.mode = EXTRA;
			case EXTRA:
				if (state.flags & 1024) {
					copy = state.length;
					if (copy > have) copy = have;
					if (copy) {
						if (state.head) {
							len = state.head.extra_len - state.length;
							if (!state.head.extra) state.head.extra = new Uint8Array(state.head.extra_len);
							state.head.extra.set(input.subarray(next, next + copy), len);
						}
						if (state.flags & 512 && state.wrap & 4)
							state.check = crc32(state.check, input, copy, next);
						have -= copy;
						next += copy;
						state.length -= copy;
					}
					if (state.length) break inf_leave;
				}
				state.length = 0;
				state.mode = NAME;
			case NAME:
				if (state.flags & 2048) {
					if (have === 0) break inf_leave;
					copy = 0;
					do {
						len = input[next + copy++];
						if (state.head && len && state.length < 65536) {
							state.head.name += String.fromCharCode(len);
							state.length++;
						}
					} while (len && copy < have);
					if (state.flags & 512 && state.wrap & 4)
						state.check = crc32(state.check, input, copy, next);
					have -= copy;
					next += copy;
					if (len) break inf_leave;
				} else if (state.head) state.head.name = null;
				state.length = 0;
				state.mode = COMMENT;
			case COMMENT:
				if (state.flags & 4096) {
					if (have === 0) break inf_leave;
					copy = 0;
					do {
						len = input[next + copy++];
						if (state.head && len && state.length < 65536) {
							state.head.comment += String.fromCharCode(len);
							state.length++;
						}
					} while (len && copy < have);
					if (state.flags & 512 && state.wrap & 4)
						state.check = crc32(state.check, input, copy, next);
					have -= copy;
					next += copy;
					if (len) break inf_leave;
				} else if (state.head) state.head.comment = null;
				state.mode = HCRC;
			case HCRC:
				if (state.flags & 512) {
					while (bits < 16) {
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					if (state.wrap & 4 && hold !== (state.check & 65535)) {
						strm.msg = "header crc mismatch";
						state.mode = BAD;
						break;
					}
					hold = 0;
					bits = 0;
				}
				if (state.head) {
					state.head.hcrc = (state.flags >> 9) & 1;
					state.head.done = true;
				}
				strm.adler = state.check = 0;
				state.mode = TYPE;
				break;
			case DICTID:
				while (bits < 32) {
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				strm.adler = state.check = zswap32(hold);
				hold = 0;
				bits = 0;
				state.mode = DICT;
			case DICT:
				if (state.havedict === 0) {
					strm.next_out = put;
					strm.avail_out = left;
					strm.next_in = next;
					strm.avail_in = have;
					state.hold = hold;
					state.bits = bits;
					return 2;
				}
				strm.adler = state.check = 1;
				state.mode = TYPE;
			case TYPE:
				if (flush === 5 || flush === 6) break inf_leave;
			case TYPEDO:
				if (state.last) {
					hold >>>= bits & 7;
					bits -= bits & 7;
					state.mode = CHECK;
					break;
				}
				while (bits < 3) {
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				state.last = hold & 1;
				hold >>>= 1;
				bits -= 1;
				switch (hold & 3) {
					case 0:
						state.mode = STORED;
						break;
					case 1:
						fixedtables(state);
						state.mode = LEN_;
						if (flush === 6) {
							hold >>>= 2;
							bits -= 2;
							break inf_leave;
						}
						break;
					case 2:
						state.mode = TABLE;
						break;
					case 3:
						strm.msg = "invalid block type";
						state.mode = BAD;
				}
				hold >>>= 2;
				bits -= 2;
				break;
			case STORED:
				hold >>>= bits & 7;
				bits -= bits & 7;
				while (bits < 32) {
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				if ((hold & 65535) !== ((hold >>> 16) ^ 65535)) {
					strm.msg = "invalid stored block lengths";
					state.mode = BAD;
					break;
				}
				state.length = hold & 65535;
				hold = 0;
				bits = 0;
				state.mode = COPY_;
				if (flush === 6) break inf_leave;
			case COPY_:
				state.mode = COPY;
			case COPY:
				copy = state.length;
				if (copy) {
					if (copy > have) copy = have;
					if (copy > left) copy = left;
					if (copy === 0) break inf_leave;
					output.set(input.subarray(next, next + copy), put);
					have -= copy;
					next += copy;
					left -= copy;
					put += copy;
					state.length -= copy;
					break;
				}
				state.mode = TYPE;
				break;
			case TABLE:
				while (bits < 14) {
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				state.nlen = (hold & 31) + 257;
				hold >>>= 5;
				bits -= 5;
				state.ndist = (hold & 31) + 1;
				hold >>>= 5;
				bits -= 5;
				state.ncode = (hold & 15) + 4;
				hold >>>= 4;
				bits -= 4;
				if (state.nlen > 286 || state.ndist > 30) {
					strm.msg = "too many length or distance symbols";
					state.mode = BAD;
					break;
				}
				state.have = 0;
				state.mode = LENLENS;
			case LENLENS:
				while (state.have < state.ncode) {
					while (bits < 3) {
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					state.lens[order[state.have++]] = hold & 7;
					hold >>>= 3;
					bits -= 3;
				}
				while (state.have < 19) state.lens[order[state.have++]] = 0;
				state.lencode = state.lendyn;
				state.lenbits = 7;
				opts = { bits: state.lenbits };
				ret = inflate_table(CODES, state.lens, 0, 19, state.lencode, 0, state.work, opts);
				state.lenbits = opts.bits;
				if (ret) {
					strm.msg = "invalid code lengths set";
					state.mode = BAD;
					break;
				}
				state.have = 0;
				state.mode = CODELENS;
			case CODELENS:
				while (state.have < state.nlen + state.ndist) {
					for (;;) {
						here = state.lencode[hold & ((1 << state.lenbits) - 1)];
						here_bits = here >>> 24;
						here_op = (here >>> 16) & 255;
						here_val = here & 65535;
						if (here_bits <= bits) break;
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					if (here_val < 16) {
						hold >>>= here_bits;
						bits -= here_bits;
						state.lens[state.have++] = here_val;
					} else {
						if (here_val === 16) {
							n = here_bits + 2;
							while (bits < n) {
								if (have === 0) break inf_leave;
								have--;
								hold += input[next++] << bits;
								bits += 8;
							}
							hold >>>= here_bits;
							bits -= here_bits;
							if (state.have === 0) {
								strm.msg = "invalid bit length repeat";
								state.mode = BAD;
								break;
							}
							len = state.lens[state.have - 1];
							copy = 3 + (hold & 3);
							hold >>>= 2;
							bits -= 2;
						} else if (here_val === 17) {
							n = here_bits + 3;
							while (bits < n) {
								if (have === 0) break inf_leave;
								have--;
								hold += input[next++] << bits;
								bits += 8;
							}
							hold >>>= here_bits;
							bits -= here_bits;
							len = 0;
							copy = 3 + (hold & 7);
							hold >>>= 3;
							bits -= 3;
						} else {
							n = here_bits + 7;
							while (bits < n) {
								if (have === 0) break inf_leave;
								have--;
								hold += input[next++] << bits;
								bits += 8;
							}
							hold >>>= here_bits;
							bits -= here_bits;
							len = 0;
							copy = 11 + (hold & 127);
							hold >>>= 7;
							bits -= 7;
						}
						if (state.have + copy > state.nlen + state.ndist) {
							strm.msg = "invalid bit length repeat";
							state.mode = BAD;
							break;
						}
						while (copy--) state.lens[state.have++] = len;
					}
				}
				if (state.mode === BAD) break;
				if (state.lens[256] === 0) {
					strm.msg = "invalid code -- missing end-of-block";
					state.mode = BAD;
					break;
				}
				state.lenbits = 9;
				opts = { bits: state.lenbits };
				ret = inflate_table(LENS, state.lens, 0, state.nlen, state.lencode, 0, state.work, opts);
				state.lenbits = opts.bits;
				if (ret) {
					strm.msg = "invalid literal/lengths set";
					state.mode = BAD;
					break;
				}
				state.distbits = 6;
				state.distcode = state.distdyn;
				opts = { bits: state.distbits };
				ret = inflate_table(
					DISTS,
					state.lens,
					state.nlen,
					state.ndist,
					state.distcode,
					0,
					state.work,
					opts,
				);
				state.distbits = opts.bits;
				if (ret) {
					strm.msg = "invalid distances set";
					state.mode = BAD;
					break;
				}
				state.mode = LEN_;
				if (flush === 6) break inf_leave;
			case LEN_:
				state.mode = LEN;
			case LEN:
				if (have >= 6 && left >= 258) {
					strm.next_out = put;
					strm.avail_out = left;
					strm.next_in = next;
					strm.avail_in = have;
					state.hold = hold;
					state.bits = bits;
					inflate_fast(strm, _out);
					put = strm.next_out;
					output = strm.output;
					left = strm.avail_out;
					next = strm.next_in;
					input = strm.input;
					have = strm.avail_in;
					hold = state.hold;
					bits = state.bits;
					if (state.mode === TYPE) state.back = -1;
					break;
				}
				state.back = 0;
				for (;;) {
					here = state.lencode[hold & ((1 << state.lenbits) - 1)];
					here_bits = here >>> 24;
					here_op = (here >>> 16) & 255;
					here_val = here & 65535;
					if (here_bits <= bits) break;
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				if (here_op && (here_op & 240) === 0) {
					last_bits = here_bits;
					last_op = here_op;
					last_val = here_val;
					for (;;) {
						here =
							state.lencode[last_val + ((hold & ((1 << (last_bits + last_op)) - 1)) >> last_bits)];
						here_bits = here >>> 24;
						here_op = (here >>> 16) & 255;
						here_val = here & 65535;
						if (last_bits + here_bits <= bits) break;
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					hold >>>= last_bits;
					bits -= last_bits;
					state.back += last_bits;
				}
				hold >>>= here_bits;
				bits -= here_bits;
				state.back += here_bits;
				state.length = here_val;
				if (here_op === 0) {
					state.mode = LIT;
					break;
				}
				if (here_op & 32) {
					state.back = -1;
					state.mode = TYPE;
					break;
				}
				if (here_op & 64) {
					strm.msg = "invalid literal/length code";
					state.mode = BAD;
					break;
				}
				state.extra = here_op & 15;
				state.mode = LENEXT;
			case LENEXT:
				if (state.extra) {
					n = state.extra;
					while (bits < n) {
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					state.length += hold & ((1 << state.extra) - 1);
					hold >>>= state.extra;
					bits -= state.extra;
					state.back += state.extra;
				}
				state.was = state.length;
				state.mode = DIST;
			case DIST:
				for (;;) {
					here = state.distcode[hold & ((1 << state.distbits) - 1)];
					here_bits = here >>> 24;
					here_op = (here >>> 16) & 255;
					here_val = here & 65535;
					if (here_bits <= bits) break;
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				if ((here_op & 240) === 0) {
					last_bits = here_bits;
					last_op = here_op;
					last_val = here_val;
					for (;;) {
						here =
							state.distcode[last_val + ((hold & ((1 << (last_bits + last_op)) - 1)) >> last_bits)];
						here_bits = here >>> 24;
						here_op = (here >>> 16) & 255;
						here_val = here & 65535;
						if (last_bits + here_bits <= bits) break;
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					hold >>>= last_bits;
					bits -= last_bits;
					state.back += last_bits;
				}
				hold >>>= here_bits;
				bits -= here_bits;
				state.back += here_bits;
				if (here_op & 64) {
					strm.msg = "invalid distance code";
					state.mode = BAD;
					break;
				}
				state.offset = here_val;
				state.extra = here_op & 15;
				state.mode = DISTEXT;
			case DISTEXT:
				if (state.extra) {
					n = state.extra;
					while (bits < n) {
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					state.offset += hold & ((1 << state.extra) - 1);
					hold >>>= state.extra;
					bits -= state.extra;
					state.back += state.extra;
				}
				if (state.offset > state.dmax) {
					strm.msg = "invalid distance too far back";
					state.mode = BAD;
					break;
				}
				state.mode = MATCH;
			case MATCH:
				if (left === 0) break inf_leave;
				copy = _out - left;
				if (state.offset > copy) {
					copy = state.offset - copy;
					if (copy > state.whave) {
						if (state.sane) {
							strm.msg = "invalid distance too far back";
							state.mode = BAD;
							break;
						}
					}
					if (copy > state.wnext) {
						copy -= state.wnext;
						from = state.wsize - copy;
					} else from = state.wnext - copy;
					if (copy > state.length) copy = state.length;
					from_source = state.window;
				} else {
					from_source = output;
					from = put - state.offset;
					copy = state.length;
				}
				if (copy > left) copy = left;
				left -= copy;
				state.length -= copy;
				do output[put++] = from_source[from++];
				while (--copy);
				if (state.length === 0) state.mode = LEN;
				break;
			case LIT:
				if (left === 0) break inf_leave;
				output[put++] = state.length;
				left--;
				state.mode = LEN;
				break;
			case CHECK:
				if (state.wrap) {
					while (bits < 32) {
						if (have === 0) break inf_leave;
						have--;
						hold |= input[next++] << bits;
						bits += 8;
					}
					_out -= left;
					strm.total_out += _out;
					state.total += _out;
					if (state.wrap & 4 && _out)
						strm.adler = state.check = state.flags
							? crc32(state.check, output, _out, put - _out)
							: adler32(state.check, output, _out, put - _out);
					_out = left;
					if (state.wrap & 4 && (state.flags ? hold : zswap32(hold)) !== state.check) {
						strm.msg = "incorrect data check";
						state.mode = BAD;
						break;
					}
					hold = 0;
					bits = 0;
				}
				state.mode = LENGTH;
			case LENGTH:
				if (state.wrap && state.flags) {
					while (bits < 32) {
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					if (state.wrap & 4 && hold !== (state.total & 4294967295)) {
						strm.msg = "incorrect length check";
						state.mode = BAD;
						break;
					}
					hold = 0;
					bits = 0;
				}
				state.mode = DONE;
			case DONE:
				ret = 1;
				break inf_leave;
			case BAD:
				ret = -3;
				break inf_leave;
			case MEM:
				return -4;
			case SYNC:
			default:
				return -2;
		}
	strm.next_out = put;
	strm.avail_out = left;
	strm.next_in = next;
	strm.avail_in = have;
	state.hold = hold;
	state.bits = bits;
	if (
		state.wsize ||
		(_out !== strm.avail_out && state.mode < BAD && (state.mode < CHECK || flush !== 4))
	) {
		if (updatewindow(strm, strm.output, strm.next_out, _out - strm.avail_out)) {
			state.mode = MEM;
			return -4;
		}
	}
	_in -= strm.avail_in;
	_out -= strm.avail_out;
	strm.total_in += _in;
	strm.total_out += _out;
	state.total += _out;
	if (state.wrap & 4 && _out)
		strm.adler = state.check = state.flags
			? crc32(state.check, output, _out, strm.next_out - _out)
			: adler32(state.check, output, _out, strm.next_out - _out);
	strm.data_type =
		state.bits +
		(state.last ? 64 : 0) +
		(state.mode === TYPE ? 128 : 0) +
		(state.mode === LEN_ || state.mode === COPY_ ? 256 : 0);
	if (((_in === 0 && _out === 0) || flush === 4) && ret === 0) ret = -5;
	return ret;
};
/** @line 2294 */
(e, a) => {
	let t,
		n,
		i,
		r,
		o,
		_,
		f,
		l,
		h,
		z,
		s,
		d,
		A,
		T,
		k = 0,
		v,
		b,
		u,
		w,
		D,
		m,
		p,
		E,
		c = new Uint8Array(4),
		g,
		U,
		$ = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
	if (V(e) || !e.output || (!e.input && e.avail_in !== 0)) return -2;
	((t = e.state),
		t.mode === B && (t.mode = Ne),
		(o = e.next_out),
		(i = e.output),
		(f = e.avail_out),
		(r = e.next_in),
		(n = e.input),
		(_ = e.avail_in),
		(l = t.hold),
		(h = t.bits),
		(z = _),
		(s = f),
		(E = 0));
	e: for (;;)
		switch (t.mode) {
			case Ae:
				if (t.wrap === 0) {
					t.mode = Ne;
					break;
				}
				for (; h < 16;) {
					if (_ === 0) break e;
					(_--, (l += n[r++] << h), (h += 8));
				}
				if (t.wrap & 2 && l === 35615) {
					(t.wbits === 0 && (t.wbits = 15),
						(t.check = 0),
						(c[0] = l & 255),
						(c[1] = (l >>> 8) & 255),
						(t.check = I(t.check, c, 2, 0)),
						(l = 0),
						(h = 0),
						(t.mode = kt));
					break;
				}
				if ((t.head && (t.head.done = !1), !(t.wrap & 1) || (((l & 255) << 8) + (l >> 8)) % 31)) {
					((e.msg = "incorrect header check"), (t.mode = S));
					break;
				}
				if ((l & 15) !== 8) {
					((e.msg = "unknown compression method"), (t.mode = S));
					break;
				}
				if (
					((l >>>= 4),
					(h -= 4),
					(p = (l & 15) + 8),
					t.wbits === 0 && (t.wbits = p),
					p > 15 || p > t.wbits)
				) {
					((e.msg = "invalid window size"), (t.mode = S));
					break;
				}
				((t.dmax = 1 << t.wbits),
					(t.flags = 0),
					(e.adler = t.check = 1),
					(t.mode = l & 512 ? Tt : B),
					(l = 0),
					(h = 0));
				break;
			case kt:
				for (; h < 16;) {
					if (_ === 0) break e;
					(_--, (l += n[r++] << h), (h += 8));
				}
				if (((t.flags = l), (t.flags & 255) !== 8)) {
					((e.msg = "unknown compression method"), (t.mode = S));
					break;
				}
				if (t.flags & 57344) {
					((e.msg = "unknown header flags set"), (t.mode = S));
					break;
				}
				(t.head && (t.head.text = (l >> 8) & 1),
					t.flags & 512 &&
						t.wrap & 4 &&
						((c[0] = l & 255), (c[1] = (l >>> 8) & 255), (t.check = I(t.check, c, 2, 0))),
					(l = 0),
					(h = 0),
					(t.mode = mt));
			case mt:
				for (; h < 32;) {
					if (_ === 0) break e;
					(_--, (l += n[r++] << h), (h += 8));
				}
				(t.head && (t.head.time = l >>> 0),
					t.flags & 512 &&
						t.wrap & 4 &&
						((c[0] = l & 255),
						(c[1] = (l >>> 8) & 255),
						(c[2] = (l >>> 16) & 255),
						(c[3] = (l >>> 24) & 255),
						(t.check = I(t.check, c, 4, 0))),
					(l = 0),
					(h = 0),
					(t.mode = xt));
			case xt:
				for (; h < 16;) {
					if (_ === 0) break e;
					(_--, (l += n[r++] << h), (h += 8));
				}
				(t.head && ((t.head.xflags = l & 255), (t.head.os = l >> 8)),
					t.flags & 512 &&
						t.wrap & 4 &&
						((c[0] = l & 255), (c[1] = (l >>> 8) & 255), (t.check = I(t.check, c, 2, 0))),
					(l = 0),
					(h = 0),
					(t.mode = yt));
			case yt:
				if (t.flags & 1024) {
					for (; h < 16;) {
						if (_ === 0) break e;
						(_--, (l += n[r++] << h), (h += 8));
					}
					((t.length = l),
						t.head && (t.head.extra_len = l),
						t.flags & 512 &&
							t.wrap & 4 &&
							((c[0] = l & 255), (c[1] = (l >>> 8) & 255), (t.check = I(t.check, c, 2, 0))),
						(l = 0),
						(h = 0));
				} else t.head && (t.head.extra = null);
				t.mode = zt;
			case zt:
				if (
					t.flags & 1024 &&
					((d = t.length),
					d > _ && (d = _),
					d &&
						(t.head &&
							((p = t.head.extra_len - t.length),
							t.head.extra || (t.head.extra = new Uint8Array(t.head.extra_len)),
							t.head.extra.set(n.subarray(r, r + d), p)),
						t.flags & 512 && t.wrap & 4 && (t.check = I(t.check, n, d, r)),
						(_ -= d),
						(r += d),
						(t.length -= d)),
					t.length)
				)
					break e;
				((t.length = 0), (t.mode = Et));
			case Et:
				if (t.flags & 2048) {
					if (_ === 0) break e;
					d = 0;
					do
						((p = n[r + d++]),
							t.head &&
								p &&
								t.length < 65536 &&
								((t.head.name += String.fromCharCode(p)), t.length++));
					while (p && d < _);
					if (
						(t.flags & 512 && t.wrap & 4 && (t.check = I(t.check, n, d, r)), (_ -= d), (r += d), p)
					)
						break e;
				} else t.head && (t.head.name = null);
				((t.length = 0), (t.mode = At));
			case At:
				if (t.flags & 4096) {
					if (_ === 0) break e;
					d = 0;
					do
						((p = n[r + d++]),
							t.head &&
								p &&
								t.length < 65536 &&
								((t.head.comment += String.fromCharCode(p)), t.length++));
					while (p && d < _);
					if (
						(t.flags & 512 && t.wrap & 4 && (t.check = I(t.check, n, d, r)), (_ -= d), (r += d), p)
					)
						break e;
				} else t.head && (t.head.comment = null);
				t.mode = St;
			case St:
				if (t.flags & 512) {
					for (; h < 16;) {
						if (_ === 0) break e;
						(_--, (l += n[r++] << h), (h += 8));
					}
					if (t.wrap & 4 && l !== (t.check & 65535)) {
						((e.msg = "header crc mismatch"), (t.mode = S));
						break;
					}
					((l = 0), (h = 0));
				}
				(t.head && ((t.head.hcrc = (t.flags >> 9) & 1), (t.head.done = !0)),
					(e.adler = t.check = 0),
					(t.mode = B));
				break;
			case Tt:
				for (; h < 32;) {
					if (_ === 0) break e;
					(_--, (l += n[r++] << h), (h += 8));
				}
				((e.adler = t.check = Ft(l)), (l = 0), (h = 0), (t.mode = Ee));
			case Ee:
				if (t.havedict === 0)
					return (
						(e.next_out = o),
						(e.avail_out = f),
						(e.next_in = r),
						(e.avail_in = _),
						(t.hold = l),
						(t.bits = h),
						2
					);
				((e.adler = t.check = 1), (t.mode = B));
			case B:
				if (a === 5 || a === 6) break e;
			case Ne:
				if (t.last) {
					((l >>>= h & 7), (h -= h & 7), (t.mode = Le));
					break;
				}
				for (; h < 3;) {
					if (_ === 0) break e;
					(_--, (l += n[r++] << h), (h += 8));
				}
				switch (((t.last = l & 1), (l >>>= 1), (h -= 1), l & 3)) {
					case 0:
						t.mode = Dt;
						break;
					case 1:
						if ((Oi(t), (t.mode = pe), a === 6)) {
							((l >>>= 2), (h -= 2));
							break e;
						}
						break;
					case 2:
						t.mode = Ut;
						break;
					case 3:
						((e.msg = "invalid block type"), (t.mode = S));
				}
				((l >>>= 2), (h -= 2));
				break;
			case Dt:
				for (l >>>= h & 7, h -= h & 7; h < 32;) {
					if (_ === 0) break e;
					(_--, (l += n[r++] << h), (h += 8));
				}
				if ((l & 65535) !== ((l >>> 16) ^ 65535)) {
					((e.msg = "invalid stored block lengths"), (t.mode = S));
					break;
				}
				if (((t.length = l & 65535), (l = 0), (h = 0), (t.mode = Oe), a === 6)) break e;
			case Oe:
				t.mode = It;
			case It:
				if (((d = t.length), d)) {
					if ((d > _ && (d = _), d > f && (d = f), d === 0)) break e;
					(i.set(n.subarray(r, r + d), o), (_ -= d), (r += d), (f -= d), (o += d), (t.length -= d));
					break;
				}
				t.mode = B;
				break;
			case Ut:
				for (; h < 14;) {
					if (_ === 0) break e;
					(_--, (l += n[r++] << h), (h += 8));
				}
				if (
					((t.nlen = (l & 31) + 257),
					(l >>>= 5),
					(h -= 5),
					(t.ndist = (l & 31) + 1),
					(l >>>= 5),
					(h -= 5),
					(t.ncode = (l & 15) + 4),
					(l >>>= 4),
					(h -= 4),
					t.nlen > 286 || t.ndist > 30)
				) {
					((e.msg = "too many length or distance symbols"), (t.mode = S));
					break;
				}
				((t.have = 0), (t.mode = Rt));
			case Rt:
				for (; t.have < t.ncode;) {
					for (; h < 3;) {
						if (_ === 0) break e;
						(_--, (l += n[r++] << h), (h += 8));
					}
					((t.lens[$[t.have++]] = l & 7), (l >>>= 3), (h -= 3));
				}
				for (; t.have < 19;) t.lens[$[t.have++]] = 0;
				if (
					((t.lencode = t.lendyn),
					(t.lenbits = 7),
					(g = { bits: t.lenbits }),
					(E = _e(Ti, t.lens, 0, 19, t.lencode, 0, t.work, g)),
					(t.lenbits = g.bits),
					E)
				) {
					((e.msg = "invalid code lengths set"), (t.mode = S));
					break;
				}
				((t.have = 0), (t.mode = Nt));
			case Nt:
				for (; t.have < t.nlen + t.ndist;) {
					for (
						;
						(k = t.lencode[l & ((1 << t.lenbits) - 1)]),
							(v = k >>> 24),
							(b = (k >>> 16) & 255),
							(u = k & 65535),
							!(v <= h);
					) {
						if (_ === 0) break e;
						(_--, (l += n[r++] << h), (h += 8));
					}
					if (u < 16) ((l >>>= v), (h -= v), (t.lens[t.have++] = u));
					else {
						if (u === 16) {
							for (U = v + 2; h < U;) {
								if (_ === 0) break e;
								(_--, (l += n[r++] << h), (h += 8));
							}
							if (((l >>>= v), (h -= v), t.have === 0)) {
								((e.msg = "invalid bit length repeat"), (t.mode = S));
								break;
							}
							((p = t.lens[t.have - 1]), (d = 3 + (l & 3)), (l >>>= 2), (h -= 2));
						} else if (u === 17) {
							for (U = v + 3; h < U;) {
								if (_ === 0) break e;
								(_--, (l += n[r++] << h), (h += 8));
							}
							((l >>>= v), (h -= v), (p = 0), (d = 3 + (l & 7)), (l >>>= 3), (h -= 3));
						} else {
							for (U = v + 7; h < U;) {
								if (_ === 0) break e;
								(_--, (l += n[r++] << h), (h += 8));
							}
							((l >>>= v), (h -= v), (p = 0), (d = 11 + (l & 127)), (l >>>= 7), (h -= 7));
						}
						if (t.have + d > t.nlen + t.ndist) {
							((e.msg = "invalid bit length repeat"), (t.mode = S));
							break;
						}
						for (; d--;) t.lens[t.have++] = p;
					}
				}
				if (t.mode === S) break;
				if (t.lens[256] === 0) {
					((e.msg = "invalid code -- missing end-of-block"), (t.mode = S));
					break;
				}
				if (
					((t.lenbits = 9),
					(g = { bits: t.lenbits }),
					(E = _e(ca, t.lens, 0, t.nlen, t.lencode, 0, t.work, g)),
					(t.lenbits = g.bits),
					E)
				) {
					((e.msg = "invalid literal/lengths set"), (t.mode = S));
					break;
				}
				if (
					((t.distbits = 6),
					(t.distcode = t.distdyn),
					(g = { bits: t.distbits }),
					(E = _e(wa, t.lens, t.nlen, t.ndist, t.distcode, 0, t.work, g)),
					(t.distbits = g.bits),
					E)
				) {
					((e.msg = "invalid distances set"), (t.mode = S));
					break;
				}
				if (((t.mode = pe), a === 6)) break e;
			case pe:
				t.mode = ke;
			case ke:
				if (_ >= 6 && f >= 258) {
					((e.next_out = o),
						(e.avail_out = f),
						(e.next_in = r),
						(e.avail_in = _),
						(t.hold = l),
						(t.bits = h),
						yi(e, s),
						(o = e.next_out),
						(i = e.output),
						(f = e.avail_out),
						(r = e.next_in),
						(n = e.input),
						(_ = e.avail_in),
						(l = t.hold),
						(h = t.bits),
						t.mode === B && (t.back = -1));
					break;
				}
				for (
					t.back = 0;
					(k = t.lencode[l & ((1 << t.lenbits) - 1)]),
						(v = k >>> 24),
						(b = (k >>> 16) & 255),
						(u = k & 65535),
						!(v <= h);
				) {
					if (_ === 0) break e;
					(_--, (l += n[r++] << h), (h += 8));
				}
				if (b && (b & 240) === 0) {
					for (
						w = v, D = b, m = u;
						(k = t.lencode[m + ((l & ((1 << (w + D)) - 1)) >> w)]),
							(v = k >>> 24),
							(b = (k >>> 16) & 255),
							(u = k & 65535),
							!(w + v <= h);
					) {
						if (_ === 0) break e;
						(_--, (l += n[r++] << h), (h += 8));
					}
					((l >>>= w), (h -= w), (t.back += w));
				}
				if (((l >>>= v), (h -= v), (t.back += v), (t.length = u), b === 0)) {
					t.mode = Mt;
					break;
				}
				if (b & 32) {
					((t.back = -1), (t.mode = B));
					break;
				}
				if (b & 64) {
					((e.msg = "invalid literal/length code"), (t.mode = S));
					break;
				}
				((t.extra = b & 15), (t.mode = Ot));
			case Ot:
				if (t.extra) {
					for (U = t.extra; h < U;) {
						if (_ === 0) break e;
						(_--, (l += n[r++] << h), (h += 8));
					}
					((t.length += l & ((1 << t.extra) - 1)),
						(l >>>= t.extra),
						(h -= t.extra),
						(t.back += t.extra));
				}
				((t.was = t.length), (t.mode = Lt));
			case Lt:
				for (
					;
					(k = t.distcode[l & ((1 << t.distbits) - 1)]),
						(v = k >>> 24),
						(b = (k >>> 16) & 255),
						(u = k & 65535),
						!(v <= h);
				) {
					if (_ === 0) break e;
					(_--, (l += n[r++] << h), (h += 8));
				}
				if ((b & 240) === 0) {
					for (
						w = v, D = b, m = u;
						(k = t.distcode[m + ((l & ((1 << (w + D)) - 1)) >> w)]),
							(v = k >>> 24),
							(b = (k >>> 16) & 255),
							(u = k & 65535),
							!(w + v <= h);
					) {
						if (_ === 0) break e;
						(_--, (l += n[r++] << h), (h += 8));
					}
					((l >>>= w), (h -= w), (t.back += w));
				}
				if (((l >>>= v), (h -= v), (t.back += v), b & 64)) {
					((e.msg = "invalid distance code"), (t.mode = S));
					break;
				}
				((t.offset = u), (t.extra = b & 15), (t.mode = Ct));
			case Ct:
				if (t.extra) {
					for (U = t.extra; h < U;) {
						if (_ === 0) break e;
						(_--, (l += n[r++] << h), (h += 8));
					}
					((t.offset += l & ((1 << t.extra) - 1)),
						(l >>>= t.extra),
						(h -= t.extra),
						(t.back += t.extra));
				}
				if (t.offset > t.dmax) {
					((e.msg = "invalid distance too far back"), (t.mode = S));
					break;
				}
				t.mode = Ht;
			case Ht:
				if (f === 0) break e;
				if (((d = s - f), t.offset > d)) {
					if (((d = t.offset - d), d > t.whave && t.sane)) {
						((e.msg = "invalid distance too far back"), (t.mode = S));
						break;
					}
					(d > t.wnext ? ((d -= t.wnext), (A = t.wsize - d)) : (A = t.wnext - d),
						d > t.length && (d = t.length),
						(T = t.window));
				} else ((T = i), (A = o - t.offset), (d = t.length));
				(d > f && (d = f), (f -= d), (t.length -= d));
				do i[o++] = T[A++];
				while (--d);
				t.length === 0 && (t.mode = ke);
				break;
			case Mt:
				if (f === 0) break e;
				((i[o++] = t.length), f--, (t.mode = ke));
				break;
			case Le:
				if (t.wrap) {
					for (; h < 32;) {
						if (_ === 0) break e;
						(_--, (l |= n[r++] << h), (h += 8));
					}
					if (
						((s -= f),
						(e.total_out += s),
						(t.total += s),
						t.wrap & 4 &&
							s &&
							(e.adler = t.check = t.flags ? I(t.check, i, s, o - s) : ue(t.check, i, s, o - s)),
						(s = f),
						t.wrap & 4 && (t.flags ? l : Ft(l)) !== t.check)
					) {
						((e.msg = "incorrect data check"), (t.mode = S));
						break;
					}
					((l = 0), (h = 0));
				}
				t.mode = Bt;
			case Bt:
				if (t.wrap && t.flags) {
					for (; h < 32;) {
						if (_ === 0) break e;
						(_--, (l += n[r++] << h), (h += 8));
					}
					if (t.wrap & 4 && l !== (t.total & 4294967295)) {
						((e.msg = "incorrect length check"), (t.mode = S));
						break;
					}
					((l = 0), (h = 0));
				}
				t.mode = Zt;
			case Zt:
				E = 1;
				break e;
			case S:
				E = -3;
				break e;
			case Pe:
				return -4;
			case ba:
			default:
				return -2;
		}
	return (
		(e.next_out = o),
		(e.avail_out = f),
		(e.next_in = r),
		(e.avail_in = _),
		(t.hold = l),
		(t.bits = h),
		(t.wsize || (s !== e.avail_out && t.mode < S && (t.mode < Le || a !== 4))) &&
		pa(e, e.output, e.next_out, s - e.avail_out)
			? ((t.mode = Pe), -4)
			: ((z -= e.avail_in),
				(s -= e.avail_out),
				(e.total_in += z),
				(e.total_out += s),
				(t.total += s),
				t.wrap & 4 &&
					s &&
					(e.adler = t.check =
						t.flags ? I(t.check, i, s, e.next_out - s) : ue(t.check, i, s, e.next_out - s)),
				(e.data_type =
					t.bits +
					(t.last ? 64 : 0) +
					(t.mode === B ? 128 : 0) +
					(t.mode === pe || t.mode === Oe ? 256 : 0)),
				((z === 0 && s === 0) || a === 4) && E === 0 && (E = -5),
				E)
	);
};
/** @line 2294 */
(t, e) => {
	let a,
		i,
		s,
		r,
		n,
		l,
		h,
		o,
		d,
		_,
		f,
		u,
		c,
		w,
		b,
		m,
		g,
		p,
		k,
		v,
		y,
		x,
		z,
		A,
		U = 0,
		E = new Uint8Array(4),
		B = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
	if (tG(t) || !t.output || (!t.input && 0 !== t.avail_in)) return -2;
	(16191 === (a = t.state).mode && (a.mode = 16192),
		(n = t.next_out),
		(s = t.output),
		(h = t.avail_out),
		(r = t.next_in),
		(i = t.input),
		(l = t.avail_in),
		(o = a.hold),
		(d = a.bits),
		(_ = l),
		(f = h),
		(x = 0));
	t: for (;;)
		switch (a.mode) {
			case 16180:
				if (0 === a.wrap) {
					a.mode = 16192;
					break;
				}
				for (; d < 16;) {
					if (0 === l) break t;
					(l--, (o += i[r++] << d), (d += 8));
				}
				if (2 & a.wrap && 35615 === o) {
					(0 === a.wbits && (a.wbits = 15),
						(a.check = 0),
						(E[0] = 255 & o),
						(E[1] = (o >>> 8) & 255),
						(a.check = N(a.check, E, 2, 0)),
						(o = 0),
						(d = 0),
						(a.mode = 16181));
					break;
				}
				if ((a.head && (a.head.done = !1), !(1 & a.wrap) || (((255 & o) << 8) + (o >> 8)) % 31)) {
					((t.msg = "incorrect header check"), (a.mode = 16209));
					break;
				}
				if ((15 & o) != 8) {
					((t.msg = "unknown compression method"), (a.mode = 16209));
					break;
				}
				if (
					((o >>>= 4),
					(d -= 4),
					(y = (15 & o) + 8),
					0 === a.wbits && (a.wbits = y),
					y > 15 || y > a.wbits)
				) {
					((t.msg = "invalid window size"), (a.mode = 16209));
					break;
				}
				((a.dmax = 1 << a.wbits),
					(a.flags = 0),
					(t.adler = a.check = 1),
					(a.mode = 512 & o ? 16189 : 16191),
					(o = 0),
					(d = 0));
				break;
			case 16181:
				for (; d < 16;) {
					if (0 === l) break t;
					(l--, (o += i[r++] << d), (d += 8));
				}
				if (((a.flags = o), (255 & a.flags) != 8)) {
					((t.msg = "unknown compression method"), (a.mode = 16209));
					break;
				}
				if (57344 & a.flags) {
					((t.msg = "unknown header flags set"), (a.mode = 16209));
					break;
				}
				(a.head && (a.head.text = (o >> 8) & 1),
					512 & a.flags &&
						4 & a.wrap &&
						((E[0] = 255 & o), (E[1] = (o >>> 8) & 255), (a.check = N(a.check, E, 2, 0))),
					(o = 0),
					(d = 0),
					(a.mode = 16182));
			case 16182:
				for (; d < 32;) {
					if (0 === l) break t;
					(l--, (o += i[r++] << d), (d += 8));
				}
				(a.head && (a.head.time = o >>> 0),
					512 & a.flags &&
						4 & a.wrap &&
						((E[0] = 255 & o),
						(E[1] = (o >>> 8) & 255),
						(E[2] = (o >>> 16) & 255),
						(E[3] = (o >>> 24) & 255),
						(a.check = N(a.check, E, 4, 0))),
					(o = 0),
					(d = 0),
					(a.mode = 16183));
			case 16183:
				for (; d < 16;) {
					if (0 === l) break t;
					(l--, (o += i[r++] << d), (d += 8));
				}
				(a.head && ((a.head.xflags = 255 & o), (a.head.os = o >> 8)),
					512 & a.flags &&
						4 & a.wrap &&
						((E[0] = 255 & o), (E[1] = (o >>> 8) & 255), (a.check = N(a.check, E, 2, 0))),
					(o = 0),
					(d = 0),
					(a.mode = 16184));
			case 16184:
				if (1024 & a.flags) {
					for (; d < 16;) {
						if (0 === l) break t;
						(l--, (o += i[r++] << d), (d += 8));
					}
					((a.length = o),
						a.head && (a.head.extra_len = o),
						512 & a.flags &&
							4 & a.wrap &&
							((E[0] = 255 & o), (E[1] = (o >>> 8) & 255), (a.check = N(a.check, E, 2, 0))),
						(o = 0),
						(d = 0));
				} else a.head && (a.head.extra = null);
				a.mode = 16185;
			case 16185:
				if (
					1024 & a.flags &&
					((u = a.length) > l && (u = l),
					u &&
						(a.head &&
							((y = a.head.extra_len - a.length),
							a.head.extra || (a.head.extra = new Uint8Array(a.head.extra_len)),
							a.head.extra.set(i.subarray(r, r + u), y)),
						512 & a.flags && 4 & a.wrap && (a.check = N(a.check, i, u, r)),
						(l -= u),
						(r += u),
						(a.length -= u)),
					a.length)
				)
					break t;
				((a.length = 0), (a.mode = 16186));
			case 16186:
				if (2048 & a.flags) {
					if (0 === l) break t;
					u = 0;
					do
						((y = i[r + u++]),
							a.head &&
								y &&
								a.length < 65536 &&
								((a.head.name += String.fromCharCode(y)), a.length++));
					while (y && u < l);
					if (
						(512 & a.flags && 4 & a.wrap && (a.check = N(a.check, i, u, r)), (l -= u), (r += u), y)
					)
						break t;
				} else a.head && (a.head.name = null);
				((a.length = 0), (a.mode = 16187));
			case 16187:
				if (4096 & a.flags) {
					if (0 === l) break t;
					u = 0;
					do
						((y = i[r + u++]),
							a.head &&
								y &&
								a.length < 65536 &&
								((a.head.comment += String.fromCharCode(y)), a.length++));
					while (y && u < l);
					if (
						(512 & a.flags && 4 & a.wrap && (a.check = N(a.check, i, u, r)), (l -= u), (r += u), y)
					)
						break t;
				} else a.head && (a.head.comment = null);
				a.mode = 16188;
			case 16188:
				if (512 & a.flags) {
					for (; d < 16;) {
						if (0 === l) break t;
						(l--, (o += i[r++] << d), (d += 8));
					}
					if (4 & a.wrap && o !== (65535 & a.check)) {
						((t.msg = "header crc mismatch"), (a.mode = 16209));
						break;
					}
					((o = 0), (d = 0));
				}
				(a.head && ((a.head.hcrc = (a.flags >> 9) & 1), (a.head.done = !0)),
					(t.adler = a.check = 0),
					(a.mode = 16191));
				break;
			case 16189:
				for (; d < 32;) {
					if (0 === l) break t;
					(l--, (o += i[r++] << d), (d += 8));
				}
				((t.adler = a.check = tM(o)), (o = 0), (d = 0), (a.mode = 16190));
			case 16190:
				if (0 === a.havedict)
					return (
						(t.next_out = n),
						(t.avail_out = h),
						(t.next_in = r),
						(t.avail_in = l),
						(a.hold = o),
						(a.bits = d),
						2
					);
				((t.adler = a.check = 1), (a.mode = 16191));
			case 16191:
				if (5 === e || 6 === e) break t;
			case 16192:
				if (a.last) {
					((o >>>= 7 & d), (d -= 7 & d), (a.mode = 16206));
					break;
				}
				for (; d < 3;) {
					if (0 === l) break t;
					(l--, (o += i[r++] << d), (d += 8));
				}
				switch (((a.last = 1 & o), (d -= 1), 3 & (o >>>= 1))) {
					case 0:
						a.mode = 16193;
						break;
					case 1:
						if ((tV(a), (a.mode = 16199), 6 === e)) {
							((o >>>= 2), (d -= 2));
							break t;
						}
						break;
					case 2:
						a.mode = 16196;
						break;
					case 3:
						((t.msg = "invalid block type"), (a.mode = 16209));
				}
				((o >>>= 2), (d -= 2));
				break;
			case 16193:
				for (o >>>= 7 & d, d -= 7 & d; d < 32;) {
					if (0 === l) break t;
					(l--, (o += i[r++] << d), (d += 8));
				}
				if ((65535 & o) != ((o >>> 16) ^ 65535)) {
					((t.msg = "invalid stored block lengths"), (a.mode = 16209));
					break;
				}
				if (((a.length = 65535 & o), (o = 0), (d = 0), (a.mode = 16194), 6 === e)) break t;
			case 16194:
				a.mode = 16195;
			case 16195:
				if ((u = a.length)) {
					if ((u > l && (u = l), u > h && (u = h), 0 === u)) break t;
					(s.set(i.subarray(r, r + u), n), (l -= u), (r += u), (h -= u), (n += u), (a.length -= u));
					break;
				}
				a.mode = 16191;
				break;
			case 16196:
				for (; d < 14;) {
					if (0 === l) break t;
					(l--, (o += i[r++] << d), (d += 8));
				}
				if (
					((a.nlen = (31 & o) + 257),
					(d -= 5),
					(a.ndist = (31 & (o >>>= 5)) + 1),
					(d -= 5),
					(a.ncode = (15 & (o >>>= 5)) + 4),
					(o >>>= 4),
					(d -= 4),
					a.nlen > 286 || a.ndist > 30)
				) {
					((t.msg = "too many length or distance symbols"), (a.mode = 16209));
					break;
				}
				((a.have = 0), (a.mode = 16197));
			case 16197:
				for (; a.have < a.ncode;) {
					for (; d < 3;) {
						if (0 === l) break t;
						(l--, (o += i[r++] << d), (d += 8));
					}
					((a.lens[B[a.have++]] = 7 & o), (o >>>= 3), (d -= 3));
				}
				for (; a.have < 19;) a.lens[B[a.have++]] = 0;
				if (
					((a.lencode = a.lendyn),
					(a.lenbits = 7),
					(z = { bits: a.lenbits }),
					(x = tN(0, a.lens, 0, 19, a.lencode, 0, a.work, z)),
					(a.lenbits = z.bits),
					x)
				) {
					((t.msg = "invalid code lengths set"), (a.mode = 16209));
					break;
				}
				((a.have = 0), (a.mode = 16198));
			case 16198:
				for (; a.have < a.nlen + a.ndist;) {
					for (
						;
						(b = (U = a.lencode[o & ((1 << a.lenbits) - 1)]) >>> 24),
							(m = (U >>> 16) & 255),
							(g = 65535 & U),
							!(b <= d);
					) {
						if (0 === l) break t;
						(l--, (o += i[r++] << d), (d += 8));
					}
					if (g < 16) ((o >>>= b), (d -= b), (a.lens[a.have++] = g));
					else {
						if (16 === g) {
							for (A = b + 2; d < A;) {
								if (0 === l) break t;
								(l--, (o += i[r++] << d), (d += 8));
							}
							if (((o >>>= b), (d -= b), 0 === a.have)) {
								((t.msg = "invalid bit length repeat"), (a.mode = 16209));
								break;
							}
							((y = a.lens[a.have - 1]), (u = 3 + (3 & o)), (o >>>= 2), (d -= 2));
						} else if (17 === g) {
							for (A = b + 3; d < A;) {
								if (0 === l) break t;
								(l--, (o += i[r++] << d), (d += 8));
							}
							((o >>>= b), (d -= b), (y = 0), (u = 3 + (7 & o)), (o >>>= 3), (d -= 3));
						} else {
							for (A = b + 7; d < A;) {
								if (0 === l) break t;
								(l--, (o += i[r++] << d), (d += 8));
							}
							((o >>>= b), (d -= b), (y = 0), (u = 11 + (127 & o)), (o >>>= 7), (d -= 7));
						}
						if (a.have + u > a.nlen + a.ndist) {
							((t.msg = "invalid bit length repeat"), (a.mode = 16209));
							break;
						}
						for (; u--;) a.lens[a.have++] = y;
					}
				}
				if (16209 === a.mode) break;
				if (0 === a.lens[256]) {
					((t.msg = "invalid code -- missing end-of-block"), (a.mode = 16209));
					break;
				}
				if (
					((a.lenbits = 9),
					(z = { bits: a.lenbits }),
					(x = tN(1, a.lens, 0, a.nlen, a.lencode, 0, a.work, z)),
					(a.lenbits = z.bits),
					x)
				) {
					((t.msg = "invalid literal/lengths set"), (a.mode = 16209));
					break;
				}
				if (
					((a.distbits = 6),
					(a.distcode = a.distdyn),
					(z = { bits: a.distbits }),
					(x = tN(2, a.lens, a.nlen, a.ndist, a.distcode, 0, a.work, z)),
					(a.distbits = z.bits),
					x)
				) {
					((t.msg = "invalid distances set"), (a.mode = 16209));
					break;
				}
				if (((a.mode = 16199), 6 === e)) break t;
			case 16199:
				a.mode = 16200;
			case 16200:
				if (l >= 6 && h >= 258) {
					((t.next_out = n),
						(t.avail_out = h),
						(t.next_in = r),
						(t.avail_in = l),
						(a.hold = o),
						(a.bits = d),
						(function (t, e) {
							let a,
								i,
								s,
								r,
								n,
								l,
								h,
								o,
								d,
								_,
								f,
								u,
								c,
								w,
								b,
								m,
								g,
								p,
								k,
								v,
								y,
								x,
								z,
								A,
								U = t.state;
							((a = t.next_in),
								(z = t.input),
								(i = a + (t.avail_in - 5)),
								(s = t.next_out),
								(A = t.output),
								(r = s - (e - t.avail_out)),
								(n = s + (t.avail_out - 257)),
								(l = U.dmax),
								(h = U.wsize),
								(o = U.whave),
								(d = U.wnext),
								(_ = U.window),
								(f = U.hold),
								(u = U.bits),
								(c = U.lencode),
								(w = U.distcode),
								(b = (1 << U.lenbits) - 1),
								(m = (1 << U.distbits) - 1));
							e: do
								for (
									u < 15 && ((f += z[a++] << u), (u += 8), (f += z[a++] << u), (u += 8)),
										g = c[f & b];
									;
								) {
									if (((f >>>= p = g >>> 24), (u -= p), 0 == (p = (g >>> 16) & 255)))
										A[s++] = 65535 & g;
									else if (16 & p)
										for (
											k = 65535 & g,
												(p &= 15) &&
													(u < p && ((f += z[a++] << u), (u += 8)),
													(k += f & ((1 << p) - 1)),
													(f >>>= p),
													(u -= p)),
												u < 15 && ((f += z[a++] << u), (u += 8), (f += z[a++] << u), (u += 8)),
												g = w[f & m];
											;
										) {
											if (((f >>>= p = g >>> 24), (u -= p), 16 & (p = (g >>> 16) & 255))) {
												if (
													((v = 65535 & g),
													u < (p &= 15) &&
														((f += z[a++] << u), (u += 8) < p && ((f += z[a++] << u), (u += 8))),
													(v += f & ((1 << p) - 1)) > l)
												) {
													((t.msg = "invalid distance too far back"), (U.mode = 16209));
													break e;
												}
												if (((f >>>= p), (u -= p), v > (p = s - r))) {
													if ((p = v - p) > o && U.sane) {
														((t.msg = "invalid distance too far back"), (U.mode = 16209));
														break e;
													}
													if (((y = 0), (x = _), 0 === d)) {
														if (((y += h - p), p < k)) {
															k -= p;
															do A[s++] = _[y++];
															while (--p);
															((y = s - v), (x = A));
														}
													} else if (d < p) {
														if (((y += h + d - p), (p -= d) < k)) {
															k -= p;
															do A[s++] = _[y++];
															while (--p);
															if (((y = 0), d < k)) {
																k -= p = d;
																do A[s++] = _[y++];
																while (--p);
																((y = s - v), (x = A));
															}
														}
													} else if (((y += d - p), p < k)) {
														k -= p;
														do A[s++] = _[y++];
														while (--p);
														((y = s - v), (x = A));
													}
													for (; k > 2;)
														((A[s++] = x[y++]), (A[s++] = x[y++]), (A[s++] = x[y++]), (k -= 3));
													k && ((A[s++] = x[y++]), k > 1 && (A[s++] = x[y++]));
												} else {
													y = s - v;
													do ((A[s++] = A[y++]), (A[s++] = A[y++]), (A[s++] = A[y++]), (k -= 3));
													while (k > 2);
													k && ((A[s++] = A[y++]), k > 1 && (A[s++] = A[y++]));
												}
											} else if ((64 & p) == 0) {
												g = w[(65535 & g) + (f & ((1 << p) - 1))];
												continue;
											} else {
												((t.msg = "invalid distance code"), (U.mode = 16209));
												break e;
											}
											break;
										}
									else if ((64 & p) == 0) {
										g = c[(65535 & g) + (f & ((1 << p) - 1))];
										continue;
									} else if (32 & p) {
										U.mode = 16191;
										break e;
									} else {
										((t.msg = "invalid literal/length code"), (U.mode = 16209));
										break e;
									}
									break;
								}
							while (a < i && s < n);
							((a -= k = u >> 3),
								(u -= k << 3),
								(f &= (1 << u) - 1),
								(t.next_in = a),
								(t.next_out = s),
								(t.avail_in = a < i ? 5 + (i - a) : 5 - (a - i)),
								(t.avail_out = s < n ? 257 + (n - s) : 257 - (s - n)),
								(U.hold = f),
								(U.bits = u));
						})(t, f),
						(n = t.next_out),
						(s = t.output),
						(h = t.avail_out),
						(r = t.next_in),
						(i = t.input),
						(l = t.avail_in),
						(o = a.hold),
						(d = a.bits),
						16191 === a.mode && (a.back = -1));
					break;
				}
				for (
					a.back = 0;
					(b = (U = a.lencode[o & ((1 << a.lenbits) - 1)]) >>> 24),
						(m = (U >>> 16) & 255),
						(g = 65535 & U),
						!(b <= d);
				) {
					if (0 === l) break t;
					(l--, (o += i[r++] << d), (d += 8));
				}
				if (m && (240 & m) == 0) {
					for (
						p = b, k = m, v = g;
						(b = (U = a.lencode[v + ((o & ((1 << (p + k)) - 1)) >> p)]) >>> 24),
							(m = (U >>> 16) & 255),
							(g = 65535 & U),
							!(p + b <= d);
					) {
						if (0 === l) break t;
						(l--, (o += i[r++] << d), (d += 8));
					}
					((o >>>= p), (d -= p), (a.back += p));
				}
				if (((o >>>= b), (d -= b), (a.back += b), (a.length = g), 0 === m)) {
					a.mode = 16205;
					break;
				}
				if (32 & m) {
					((a.back = -1), (a.mode = 16191));
					break;
				}
				if (64 & m) {
					((t.msg = "invalid literal/length code"), (a.mode = 16209));
					break;
				}
				((a.extra = 15 & m), (a.mode = 16201));
			case 16201:
				if (a.extra) {
					for (A = a.extra; d < A;) {
						if (0 === l) break t;
						(l--, (o += i[r++] << d), (d += 8));
					}
					((a.length += o & ((1 << a.extra) - 1)),
						(o >>>= a.extra),
						(d -= a.extra),
						(a.back += a.extra));
				}
				((a.was = a.length), (a.mode = 16202));
			case 16202:
				for (
					;
					(b = (U = a.distcode[o & ((1 << a.distbits) - 1)]) >>> 24),
						(m = (U >>> 16) & 255),
						(g = 65535 & U),
						!(b <= d);
				) {
					if (0 === l) break t;
					(l--, (o += i[r++] << d), (d += 8));
				}
				if ((240 & m) == 0) {
					for (
						p = b, k = m, v = g;
						(b = (U = a.distcode[v + ((o & ((1 << (p + k)) - 1)) >> p)]) >>> 24),
							(m = (U >>> 16) & 255),
							(g = 65535 & U),
							!(p + b <= d);
					) {
						if (0 === l) break t;
						(l--, (o += i[r++] << d), (d += 8));
					}
					((o >>>= p), (d -= p), (a.back += p));
				}
				if (((o >>>= b), (d -= b), (a.back += b), 64 & m)) {
					((t.msg = "invalid distance code"), (a.mode = 16209));
					break;
				}
				((a.offset = g), (a.extra = 15 & m), (a.mode = 16203));
			case 16203:
				if (a.extra) {
					for (A = a.extra; d < A;) {
						if (0 === l) break t;
						(l--, (o += i[r++] << d), (d += 8));
					}
					((a.offset += o & ((1 << a.extra) - 1)),
						(o >>>= a.extra),
						(d -= a.extra),
						(a.back += a.extra));
				}
				if (a.offset > a.dmax) {
					((t.msg = "invalid distance too far back"), (a.mode = 16209));
					break;
				}
				a.mode = 16204;
			case 16204:
				if (0 === h) break t;
				if (((u = f - h), a.offset > u)) {
					if ((u = a.offset - u) > a.whave && a.sane) {
						((t.msg = "invalid distance too far back"), (a.mode = 16209));
						break;
					}
					(u > a.wnext ? ((u -= a.wnext), (c = a.wsize - u)) : (c = a.wnext - u),
						u > a.length && (u = a.length),
						(w = a.window));
				} else ((w = s), (c = n - a.offset), (u = a.length));
				(u > h && (u = h), (h -= u), (a.length -= u));
				do s[n++] = w[c++];
				while (--u);
				0 === a.length && (a.mode = 16200);
				break;
			case 16205:
				if (0 === h) break t;
				((s[n++] = a.length), h--, (a.mode = 16200));
				break;
			case 16206:
				if (a.wrap) {
					for (; d < 32;) {
						if (0 === l) break t;
						(l--, (o |= i[r++] << d), (d += 8));
					}
					if (
						((f -= h),
						(t.total_out += f),
						(a.total += f),
						4 & a.wrap &&
							f &&
							(t.adler = a.check = a.flags ? N(a.check, s, f, n - f) : H(a.check, s, f, n - f)),
						(f = h),
						4 & a.wrap && (a.flags ? o : tM(o)) !== a.check)
					) {
						((t.msg = "incorrect data check"), (a.mode = 16209));
						break;
					}
					((o = 0), (d = 0));
				}
				a.mode = 16207;
			case 16207:
				if (a.wrap && a.flags) {
					for (; d < 32;) {
						if (0 === l) break t;
						(l--, (o += i[r++] << d), (d += 8));
					}
					if (4 & a.wrap && o !== (0 | a.total)) {
						((t.msg = "incorrect length check"), (a.mode = 16209));
						break;
					}
					((o = 0), (d = 0));
				}
				a.mode = 16208;
			case 16208:
				x = 1;
				break t;
			case 16209:
				x = -3;
				break t;
			case 16210:
				return -4;
			default:
				return -2;
		}
	return ((t.next_out = n),
	(t.avail_out = h),
	(t.next_in = r),
	(t.avail_in = l),
	(a.hold = o),
	(a.bits = d),
	(a.wsize || (f !== t.avail_out && a.mode < 16209 && (a.mode < 16206 || 4 !== e))) &&
		tW(t, t.output, t.next_out, f - t.avail_out))
		? ((a.mode = 16210), -4)
		: ((_ -= t.avail_in),
			(f -= t.avail_out),
			(t.total_in += _),
			(t.total_out += f),
			(a.total += f),
			4 & a.wrap &&
				f &&
				(t.adler = a.check =
					a.flags ? N(a.check, s, f, t.next_out - f) : H(a.check, s, f, t.next_out - f)),
			(t.data_type =
				a.bits +
				64 * !!a.last +
				128 * (16191 === a.mode) +
				256 * (16199 === a.mode || 16194 === a.mode)),
			((0 === _ && 0 === f) || 4 === e) && 0 === x && (x = -5),
			x);
};
/** @line 3065 */
(strm) => {
	if (inflateStateCheck(strm)) return -2;
	let state = strm.state;
	if (state.window) state.window = null;
	strm.state = null;
	return 0;
};
/** @line 3065 */
(e) => {
	if (V(e)) return -2;
	let a = e.state;
	return (a.window && (a.window = null), (e.state = null), 0);
};
/** @line 3072 */
(strm, head) => {
	if (inflateStateCheck(strm)) return -2;
	const state = strm.state;
	if ((state.wrap & 2) === 0) return -2;
	state.head = head;
	head.done = false;
	return 0;
};
/** @line 3072 */
(e, a) => {
	if (V(e)) return -2;
	let t = e.state;
	return (t.wrap & 2) === 0 ? -2 : ((t.head = a), (a.done = !1), 0);
};
/** @line 3072 */
(t, e) => {
	if (tG(t)) return -2;
	let a = t.state;
	return (2 & a.wrap) == 0 ? -2 : ((a.head = e), (e.done = !1), 0);
};
/** @line 3080 */
(strm, dictionary) => {
	const dictLength = dictionary.length;
	let state;
	let dictid;
	let ret;
	if (inflateStateCheck(strm)) return -2;
	state = strm.state;
	if (state.wrap !== 0 && state.mode !== DICT) return -2;
	if (state.mode === DICT) {
		dictid = 1;
		dictid = adler32(dictid, dictionary, dictLength, 0);
		if (dictid !== state.check) return -3;
	}
	ret = updatewindow(strm, dictionary, dictLength, dictLength);
	if (ret) {
		state.mode = MEM;
		return -4;
	}
	state.havedict = 1;
	return 0;
};
/** @line 3080 */
(e, a) => {
	let t = a.length,
		n,
		i,
		r;
	return V(e) || ((n = e.state), n.wrap !== 0 && n.mode !== Ee)
		? -2
		: n.mode === Ee && ((i = 1), (i = ue(i, a, t, 0)), i !== n.check)
			? -3
			: ((r = pa(e, a, t, t)), r ? ((n.mode = Pe), -4) : ((n.havedict = 1), 0));
};
/** @line 3080 */
(t, e) => {
	let a,
		i = e.length;
	return tG(t) || (0 !== (a = t.state).wrap && 16190 !== a.mode)
		? -2
		: 16190 === a.mode && H(1, e, i, 0) !== a.check
			? -3
			: tW(t, e, i, i)
				? ((a.mode = 16210), -4)
				: ((a.havedict = 1), 0);
};
/** @line 3104 */
({
	method() {
		this.input = null;
		this.next_in = 0;
		this.avail_in = 0;
		this.total_in = 0;
		this.output = null;
		this.next_out = 0;
		this.avail_out = 0;
		this.total_out = 0;
		this.msg = "";
		this.state = null;
		this.data_type = 2;
		this.adler = 0;
	},
});
/** @line 3122 */
({
	method() {
		this.text = 0;
		this.time = 0;
		this.xflags = 0;
		this.os = 0;
		this.extra = null;
		this.extra_len = 0;
		this.name = "";
		this.comment = "";
		this.hcrc = 0;
		this.done = false;
	},
});
/** @line 3137 */
(chunks) => {
	const result = new Uint8Array(chunks.reduce((len, chunk) => len + chunk.length, 0));
	let pos = 0;
	for (const chunk of chunks) {
		result.set(chunk, pos);
		pos += chunk.length;
	}
	return result;
};
/** @line 3212 */
({
	method(options = {}) {
		this.options = Object.assign({}, defaultOptions$1, options);
		const opt = this.options;
		if (opt.raw && opt.windowBits > 0) opt.windowBits = -opt.windowBits;
		else if (opt.gzip && opt.windowBits > 0 && opt.windowBits < 16) opt.windowBits += 16;
		this.err = 0;
		this.msg = "";
		this.ended = false;
		this.started = false;
		this.chunks = [];
		this.result = /* @__PURE__ */ new Uint8Array(0);
		this.strm = new ZStream();
		this.strm.avail_out = 0;
		let status = deflateInit2(
			this.strm,
			opt.level,
			8,
			opt.windowBits,
			opt.memLevel,
			opt.strategy,
			opt.legacyHash,
		);
		if (status !== 0) throw new Error(messages_default[status]);
		if (toString$1.call(opt.dictionary) === "[object ArrayBuffer]")
			opt.dictionary = new Uint8Array(opt.dictionary);
		const dictionary = opt.dictionary;
		if (dictionary.length) {
			if (opt.gzip) throw new Error("dictionary is not supported with gzip");
			status = deflateSetDictionary(this.strm, dictionary);
			if (status !== 0) throw new Error(messages_default[status]);
		}
	},
});
/** @line 3212 */
({
	method(e = {}) {
		this.options = Object.assign({}, Hi, e);
		let a = this.options;
		(a.raw && a.windowBits > 0
			? (a.windowBits = -a.windowBits)
			: a.gzip && a.windowBits > 0 && a.windowBits < 16 && (a.windowBits += 16),
			(this.err = 0),
			(this.msg = ""),
			(this.ended = !1),
			(this.started = !1),
			(this.chunks = []),
			(this.result = new Uint8Array(0)),
			(this.strm = new it()),
			(this.strm.avail_out = 0));
		let t = et(this.strm, a.level, 8, a.windowBits, a.memLevel, a.strategy, a.legacyHash);
		if (t !== 0) throw new Error(Y[t]);
		$t.call(a.dictionary) === "[object ArrayBuffer]" &&
			(a.dictionary = new Uint8Array(a.dictionary));
		let n = a.dictionary;
		if (n.length) {
			if (a.gzip) throw new Error("dictionary is not supported with gzip");
			if (((t = ua(this.strm, n)), t !== 0)) throw new Error(Y[t]);
		}
	},
});
/** @line 3212 */
({
	method(t = {}) {
		this.options = Object.assign({}, t4, t);
		let e = this.options;
		(e.raw && e.windowBits > 0
			? (e.windowBits = -e.windowBits)
			: e.gzip && e.windowBits > 0 && e.windowBits < 16 && (e.windowBits += 16),
			(this.err = 0),
			(this.msg = ""),
			(this.ended = !1),
			(this.started = !1),
			(this.chunks = []),
			(this.result = new Uint8Array(0)),
			(this.strm = new t5()),
			(this.strm.avail_out = 0));
		let a = tI(this.strm, e.level, 8, e.windowBits, e.memLevel, e.strategy, e.legacyHash);
		if (0 !== a) throw Error(M[a]);
		"[object ArrayBuffer]" === t8.call(e.dictionary) &&
			(e.dictionary = new Uint8Array(e.dictionary));
		let i = e.dictionary;
		if (i.length) {
			if (e.gzip) throw Error("dictionary is not supported with gzip");
			if (0 !== (a = tT(this.strm, i))) throw Error(M[a]);
		}
	},
});
/** @line 3254 */
({
	method(data, flush_mode = false) {
		const strm = this.strm;
		const chunkSize = this.options.chunkSize;
		let status;
		let _flush_mode;
		if (this.ended) return false;
		if (typeof flush_mode === "number") _flush_mode = flush_mode;
		else _flush_mode = flush_mode === true ? 4 : 0;
		if (typeof data === "string") strm.input = new TextEncoder().encode(data);
		else if (toString$1.call(data) === "[object ArrayBuffer]") strm.input = new Uint8Array(data);
		else strm.input = data;
		strm.next_in = 0;
		strm.avail_in = strm.input.length;
		if (!this.started) {
			this.started = true;
			this.onStart(strm);
		}
		for (;;) {
			if (strm.avail_out === 0) {
				strm.output = new Uint8Array(chunkSize);
				strm.next_out = 0;
				strm.avail_out = chunkSize;
			}
			if ((_flush_mode === 2 || _flush_mode === 3) && strm.avail_out <= 6) {
				this.onData(strm.output.subarray(0, strm.next_out));
				strm.avail_out = 0;
				continue;
			}
			status = deflate$1(strm, _flush_mode);
			if (status === -2) break;
			if (status === 1) {
				if (strm.next_out > 0) this.onData(strm.output.subarray(0, strm.next_out));
				status = deflateEnd(this.strm);
				break;
			}
			if (strm.avail_out === 0) {
				this.onData(strm.output);
				continue;
			}
			if (_flush_mode > 0 && strm.next_out > 0) {
				this.onData(strm.output.subarray(0, strm.next_out));
				strm.avail_out = 0;
				continue;
			}
			if (strm.avail_in === 0) return true;
		}
		this.err = status;
		this.msg = strm.msg || messages_default[status];
		this.ended = true;
		this.onEnd(status);
		return status === 0;
	},
});
/** @line 3254 */
({
	method(e, a = !1) {
		let t = this.strm,
			n = this.options.chunkSize,
			i,
			r;
		if (this.ended) return !1;
		for (
			typeof a == "number" ? (r = a) : (r = a === !0 ? 4 : 0),
				typeof e == "string"
					? (t.input = new TextEncoder().encode(e))
					: $t.call(e) === "[object ArrayBuffer]"
						? (t.input = new Uint8Array(e))
						: (t.input = e),
				t.next_in = 0,
				t.avail_in = t.input.length,
				this.started || ((this.started = !0), this.onStart(t));
			;
		) {
			if (
				(t.avail_out === 0 && ((t.output = new Uint8Array(n)), (t.next_out = 0), (t.avail_out = n)),
				(r === 2 || r === 3) && t.avail_out <= 6)
			) {
				(this.onData(t.output.subarray(0, t.next_out)), (t.avail_out = 0));
				continue;
			}
			if (((i = fa(t, r)), i === -2)) break;
			if (i === 1) {
				(t.next_out > 0 && this.onData(t.output.subarray(0, t.next_out)), (i = sa(this.strm)));
				break;
			}
			if (t.avail_out === 0) {
				this.onData(t.output);
				continue;
			}
			if (r > 0 && t.next_out > 0) {
				(this.onData(t.output.subarray(0, t.next_out)), (t.avail_out = 0));
				continue;
			}
			if (t.avail_in === 0) return !0;
		}
		return ((this.err = i), (this.msg = t.msg || Y[i]), (this.ended = !0), this.onEnd(i), i === 0);
	},
});
/** @line 3254 */
({
	method(t, e = !1) {
		let a,
			i,
			s = this.strm,
			r = this.options.chunkSize;
		if (this.ended) return !1;
		for (
			i = "number" == typeof e ? e : 4 * (!0 === e),
				"string" == typeof t
					? (s.input = new TextEncoder().encode(t))
					: "[object ArrayBuffer]" === t8.call(t)
						? (s.input = new Uint8Array(t))
						: (s.input = t),
				s.next_in = 0,
				s.avail_in = s.input.length,
				this.started || ((this.started = !0), this.onStart(s));
			;
		) {
			if (
				(0 === s.avail_out && ((s.output = new Uint8Array(r)), (s.next_out = 0), (s.avail_out = r)),
				(2 === i || 3 === i) && s.avail_out <= 6)
			) {
				(this.onData(s.output.subarray(0, s.next_out)), (s.avail_out = 0));
				continue;
			}
			if (-2 === (a = tO(s, i))) break;
			if (1 === a) {
				(s.next_out > 0 && this.onData(s.output.subarray(0, s.next_out)), (a = tL(this.strm)));
				break;
			}
			if (0 === s.avail_out) {
				this.onData(s.output);
				continue;
			}
			if (i > 0 && s.next_out > 0) {
				(this.onData(s.output.subarray(0, s.next_out)), (s.avail_out = 0));
				continue;
			}
			if (0 === s.avail_in) return !0;
		}
		return ((this.err = a), (this.msg = s.msg || M[a]), (this.ended = !0), this.onEnd(a), 0 === a);
	},
});
/** @line 3342 */
(function deflate(input, options = {}) {
	const deflator = new Deflate(options);
	deflator.push(input, true);
	if (deflator.err) throw new Error(deflator.msg);
	return deflator.result;
});
/** @line 3342 */
(function nt(e, a = {}) {
	let t = new ma(a);
	if ((t.push(e, !0), t.err)) throw new Error(t.msg);
	return t.result;
});
/** @line 3342 */
(function t7(t, e = {}) {
	let a = new t9(e);
	if ((a.push(t, !0), a.err)) throw Error(a.msg);
	return a.result;
});
/** @line 3429 */
({
	method(options = {}) {
		this.options = Object.assign({}, defaultOptions, options);
		const opt = this.options;
		if (opt.raw && opt.windowBits >= 0 && opt.windowBits < 16) {
			opt.windowBits = -opt.windowBits;
			if (opt.windowBits === 0) opt.windowBits = -15;
		}
		if (opt.windowBits >= 0 && opt.windowBits < 16 && !options.windowBits) opt.windowBits += 32;
		if (opt.windowBits > 15 && opt.windowBits < 48) {
			if ((opt.windowBits & 15) === 0) opt.windowBits |= 15;
		}
		this.err = 0;
		this.msg = "";
		this.ended = false;
		this.started = false;
		this.chunks = [];
		this.result = /* @__PURE__ */ new Uint8Array(0);
		this.strm = new ZStream();
		this.strm.avail_out = 0;
		let status = inflateInit2(this.strm, opt.windowBits);
		if (status !== 0) throw new Error(messages_default[status]);
		if (toString.call(opt.dictionary) === "[object ArrayBuffer]")
			opt.dictionary = new Uint8Array(opt.dictionary);
		const dictionary = opt.dictionary;
		if (opt.raw && dictionary.length) {
			status = inflateSetDictionary(this.strm, dictionary);
			if (status !== 0) throw new Error(messages_default[status]);
		}
	},
});
/** @line 3429 */
({
	method(e = {}) {
		this.options = Object.assign({}, Zi, e);
		let a = this.options;
		(a.raw &&
			a.windowBits >= 0 &&
			a.windowBits < 16 &&
			((a.windowBits = -a.windowBits), a.windowBits === 0 && (a.windowBits = -15)),
			a.windowBits >= 0 && a.windowBits < 16 && !e.windowBits && (a.windowBits += 32),
			a.windowBits > 15 && a.windowBits < 48 && (a.windowBits & 15) === 0 && (a.windowBits |= 15),
			(this.err = 0),
			(this.msg = ""),
			(this.ended = !1),
			(this.started = !1),
			(this.chunks = []),
			(this.result = new Uint8Array(0)),
			(this.strm = new it()),
			(this.strm.avail_out = 0));
		let t = at(this.strm, a.windowBits);
		if (t !== 0) throw new Error(Y[t]);
		Gt.call(a.dictionary) === "[object ArrayBuffer]" &&
			(a.dictionary = new Uint8Array(a.dictionary));
		let n = a.dictionary;
		if (a.raw && n.length && ((t = Ye(this.strm, n)), t !== 0)) throw new Error(Y[t]);
	},
});
/** @line 3429 */
({
	method(t = {}) {
		this.options = Object.assign({}, ei, t);
		let e = this.options;
		(e.raw &&
			e.windowBits >= 0 &&
			e.windowBits < 16 &&
			((e.windowBits = -e.windowBits), 0 === e.windowBits && (e.windowBits = -15)),
			e.windowBits >= 0 && e.windowBits < 16 && !t.windowBits && (e.windowBits += 32),
			e.windowBits > 15 && e.windowBits < 48 && (15 & e.windowBits) == 0 && (e.windowBits |= 15),
			(this.err = 0),
			(this.msg = ""),
			(this.ended = !1),
			(this.started = !1),
			(this.chunks = []),
			(this.result = new Uint8Array(0)),
			(this.strm = new t5()),
			(this.strm.avail_out = 0));
		let a = tq(this.strm, e.windowBits);
		if (0 !== a) throw Error(M[a]);
		"[object ArrayBuffer]" === ea.call(e.dictionary) &&
			(e.dictionary = new Uint8Array(e.dictionary));
		let i = e.dictionary;
		if (e.raw && i.length && 0 !== (a = t2(this.strm, i))) throw Error(M[a]);
	},
});
/** @line 3485 */
({
	method(data, flush_mode = false) {
		const strm = this.strm;
		const chunkSize = this.options.chunkSize;
		let status;
		let _flush_mode;
		let last_avail_out;
		if (this.ended) return this.err === 0;
		if (typeof flush_mode === "number") _flush_mode = flush_mode;
		else _flush_mode = flush_mode === true ? 4 : 0;
		if (toString.call(data) === "[object ArrayBuffer]") strm.input = new Uint8Array(data);
		else strm.input = data;
		strm.next_in = 0;
		strm.avail_in = strm.input.length;
		if (!this.started) {
			this.started = true;
			this.onStart(strm);
		}
		for (;;) {
			if (strm.avail_out === 0) {
				strm.output = new Uint8Array(chunkSize);
				strm.next_out = 0;
				strm.avail_out = chunkSize;
			}
			status = inflate$1(strm, _flush_mode);
			if (status === 2) {
				const dictionary = this.options.dictionary;
				if (dictionary.length) {
					status = inflateSetDictionary(strm, dictionary);
					if (status === 0) status = inflate$1(strm, _flush_mode);
					else if (status === -3) status = 2;
				}
			}
			while (
				strm.avail_in > 0 &&
				status === 1 &&
				strm.state.wrap & 2 &&
				strm.state.flags !== 0 &&
				strm.input[strm.next_in] !== 0
			) {
				inflateReset(strm);
				status = inflate$1(strm, _flush_mode);
			}
			if (status === -2 || status === -3 || status === 2 || status === -4) break;
			last_avail_out = strm.avail_out;
			if (strm.next_out) {
				if (strm.avail_out === 0 || status === 1 || _flush_mode > 0) {
					this.onData(
						strm.output.length === strm.next_out
							? strm.output
							: strm.output.subarray(0, strm.next_out),
					);
					strm.avail_out = 0;
					strm.next_out = 0;
				}
			}
			if ((status === 0 || status === -5) && last_avail_out === 0) continue;
			if (status === 1) {
				status = inflateEnd(this.strm);
				break;
			}
			if (strm.avail_in === 0) {
				if (_flush_mode === 4) {
					status = inflateEnd(this.strm);
					if (status === 0) status = -5;
					break;
				}
				return true;
			}
		}
		this.err = status;
		this.msg = strm.msg || messages_default[status];
		this.ended = true;
		this.onEnd(status);
		return status === 0;
	},
});
/** @line 3485 */
({
	method(e, a = !1) {
		let t = this.strm,
			n = this.options.chunkSize,
			i,
			r,
			o;
		if (this.ended) return this.err === 0;
		for (
			typeof a == "number" ? (r = a) : (r = a === !0 ? 4 : 0),
				Gt.call(e) === "[object ArrayBuffer]" ? (t.input = new Uint8Array(e)) : (t.input = e),
				t.next_in = 0,
				t.avail_in = t.input.length,
				this.started || ((this.started = !0), this.onStart(t));
			;
		) {
			if (
				(t.avail_out === 0 && ((t.output = new Uint8Array(n)), (t.next_out = 0), (t.avail_out = n)),
				(i = xe(t, r)),
				i === 2)
			) {
				let _ = this.options.dictionary;
				_.length && ((i = Ye(t, _)), i === 0 ? (i = xe(t, r)) : i === -3 && (i = 2));
			}
			for (
				;
				t.avail_in > 0 &&
				i === 1 &&
				t.state.wrap & 2 &&
				t.state.flags !== 0 &&
				t.input[t.next_in] !== 0;
			)
				(tt(t), (i = xe(t, r)));
			if (i === -2 || i === -3 || i === 2 || i === -4) break;
			if (
				((o = t.avail_out),
				t.next_out &&
					(t.avail_out === 0 || i === 1 || r > 0) &&
					(this.onData(
						t.output.length === t.next_out ? t.output : t.output.subarray(0, t.next_out),
					),
					(t.avail_out = 0),
					(t.next_out = 0)),
				!((i === 0 || i === -5) && o === 0))
			) {
				if (i === 1) {
					i = Ke(this.strm);
					break;
				}
				if (t.avail_in === 0) {
					if (r === 4) {
						((i = Ke(this.strm)), i === 0 && (i = -5));
						break;
					}
					return !0;
				}
			}
		}
		return ((this.err = i), (this.msg = t.msg || Y[i]), (this.ended = !0), this.onEnd(i), i === 0);
	},
});
/** @line 3485 */
({
	method(t, e = !1) {
		let a,
			i,
			s,
			r = this.strm,
			n = this.options.chunkSize;
		if (this.ended) return 0 === this.err;
		for (
			i = "number" == typeof e ? e : 4 * (!0 === e),
				"[object ArrayBuffer]" === ea.call(t) ? (r.input = new Uint8Array(t)) : (r.input = t),
				r.next_in = 0,
				r.avail_in = r.input.length,
				this.started || ((this.started = !0), this.onStart(r));
			;
		) {
			if (
				(0 === r.avail_out && ((r.output = new Uint8Array(n)), (r.next_out = 0), (r.avail_out = n)),
				2 === (a = t$(r, i)))
			) {
				let t = this.options.dictionary;
				t.length && (0 === (a = t2(r, t)) ? (a = t$(r, i)) : -3 === a && (a = 2));
			}
			for (
				;
				r.avail_in > 0 &&
				1 === a &&
				2 & r.state.wrap &&
				0 !== r.state.flags &&
				0 !== r.input[r.next_in];
			)
				(tP(r), (a = t$(r, i)));
			if (-2 === a || -3 === a || 2 === a || -4 === a) break;
			if (
				((s = r.avail_out),
				r.next_out &&
					(0 === r.avail_out || 1 === a || i > 0) &&
					(this.onData(
						r.output.length === r.next_out ? r.output : r.output.subarray(0, r.next_out),
					),
					(r.avail_out = 0),
					(r.next_out = 0)),
				(0 !== a && -5 !== a) || 0 !== s)
			) {
				if (1 === a) {
					a = t0(this.strm);
					break;
				}
				if (0 === r.avail_in) {
					if (4 === i) {
						0 === (a = t0(this.strm)) && (a = -5);
						break;
					}
					return !0;
				}
			}
		}
		return ((this.err = a), (this.msg = r.msg || M[a]), (this.ended = !0), this.onEnd(a), 0 === a);
	},
});
/** @line 3612 */
(function inflate(input, options = {}) {
	const inflator = new Inflate(options);
	inflator.push(input, true);
	if (inflator.err) throw new Error(inflator.msg);
	const result = inflator.result;
	return options.toText ? new TextDecoder().decode(result) : result;
});
/** @line 3612 */
(function ya(e, a = {}) {
	let t = new xa(a);
	if ((t.push(e, !0), t.err)) throw new Error(t.msg);
	let n = t.result;
	return a.toText ? new TextDecoder().decode(n) : n;
});
/** @line 3612 */
(function er(t, e = {}) {
	let a = new es(e);
	if ((a.push(t, !0), a.err)) throw Error(a.msg);
	let i = a.result;
	return e.toText ? new TextDecoder().decode(i) : i;
});
