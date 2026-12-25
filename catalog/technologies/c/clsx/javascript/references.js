// Extracted from bundled and minified builds, then reformatted for review.
// See REFERENCES-LICENSE.txt for upstream copyright and license notices.
/**
 * @package clsx
 * @version 1.2.1
 * @source https://unpkg.com/clsx@1.2.1/dist/clsx.m.js
 * @license MIT
 */

/** @line 1 */
(function n() {
	for (var e, r, t = 0, f = ""; t < arguments.length;)
		(e = arguments[t++]) &&
			(r = (function e(r) {
				var t,
					f,
					n = "";
				if ("string" == typeof r || "number" == typeof r) n += r;
				else if ("object" == typeof r)
					if (Array.isArray(r))
						for (t = 0; t < r.length; t++) r[t] && (f = e(r[t])) && (n && (n += " "), (n += f));
					else for (t in r) r[t] && (n && (n += " "), (n += t));
				return n;
			})(e)) &&
			(f && (f += " "), (f += r));
	return f;
});

/** @line 1 */
(function r(e) {
	var t,
		f,
		n = "";
	if ("string" == typeof e || "number" == typeof e) n += e;
	else if ("object" == typeof e)
		if (Array.isArray(e))
			for (t = 0; t < e.length; t++) e[t] && (f = r(e[t])) && (n && (n += " "), (n += f));
		else for (t in e) e[t] && (n && (n += " "), (n += t));
	return n;
});
/**
 * @package clsx
 * @version 2.1.1
 * @source https://unpkg.com/clsx@2.1.1/dist/clsx.mjs
 * @license MIT
 */

/** @line 1 */
(function clsx() {
	for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++)
		(e = arguments[f]) && (t = r(e)) && (n && (n += " "), (n += t));
	return n;
});
(function n() {
	for (var e, r, t = 0, f = "", n = arguments.length; t < n; t++)
		(e = arguments[t]) &&
			(r = (function e(r) {
				var t,
					f,
					n = "";
				if ("string" == typeof r || "number" == typeof r) n += r;
				else if ("object" == typeof r)
					if (Array.isArray(r)) {
						var o = r.length;
						for (t = 0; t < o; t++) r[t] && (f = e(r[t])) && (n && (n += " "), (n += f));
					} else for (f in r) r[f] && (n && (n += " "), (n += f));
				return n;
			})(e)) &&
			(f && (f += " "), (f += r));
	return f;
});

/** @line 1 */
(function r(e) {
	var t,
		f,
		n = "";
	if ("string" == typeof e || "number" == typeof e) n += e;
	else if ("object" == typeof e)
		if (Array.isArray(e)) {
			var o = e.length;
			for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), (n += f));
		} else for (f in e) e[f] && (n && (n += " "), (n += f));
	return n;
});
