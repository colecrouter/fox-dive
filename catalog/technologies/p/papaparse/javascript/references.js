// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package papaparse
 * @version 5.7.2
 * @source https://unpkg.com/papaparse@5.7.2/papaparse.min.js
 * @license MIT
 */
/** @line 7 */
(e, t) => {
	"function" == typeof define && define.amd
		? define([], t)
		: "object" == typeof module && "undefined" != typeof exports
			? (module.exports = t())
			: (e.Papa = t());
};
/** @line 7 */
(I, c) => {
	typeof define == "function" && define.amd
		? define([], c)
		: typeof ue == "object" && typeof he < "u"
			? (ue.exports = c())
			: (I.Papa = c());
};
/** @line 7 */
(function r() {
	var n =
		"undefined" != typeof self
			? self
			: "undefined" != typeof window
				? window
				: void 0 !== n
					? n
					: {};
	var s = !n.document && !!n.postMessage,
		a = n.IS_PAPA_WORKER || false,
		o = {},
		h = 0,
		w = {};
	function q(e) {
		return 65279 === e.charCodeAt(0) ? e.slice(1) : e;
	}
	function u(e) {
		((this._handle = null),
			(this._finished = false),
			(this._completed = false),
			(this._halted = false),
			(this._input = null),
			(this._baseIndex = 0),
			(this._partialLine = ""),
			(this._rowCount = 0),
			(this._start = 0),
			(this._nextChunk = null),
			(this.isFirstChunk = true),
			(this._completeResults = { data: [], errors: [], meta: {} }),
			function (e2) {
				var t = E(e2);
				((t.chunkSize = parseInt(t.chunkSize)), e2.step || e2.chunk || (t.chunkSize = null));
				((this._handle = new i(t)), ((this._handle.streamer = this)._config = t));
			}.call(this, e),
			(this.parseChunk = function (t, e2) {
				var i2 = parseInt(this._config.skipFirstNLines) || 0;
				if (this.isFirstChunk && 0 < i2) {
					let e3 = this._config.newline;
					(e3 ||
						((r2 = this._config.quoteChar || '"'), (e3 = this._handle.guessLineEndings(t, r2))),
						(t = [...t.split(e3).slice(i2)].join(e3)));
				}
				(this.isFirstChunk &&
					U(this._config.beforeFirstChunk) &&
					void 0 !== (r2 = this._config.beforeFirstChunk(t)) &&
					(t = r2),
					(this.isFirstChunk = false),
					(this._halted = false));
				var i2 = this._partialLine + t,
					r2 = ((this._partialLine = ""), this._handle.parse(i2, this._baseIndex, !this._finished));
				if (!this._handle.paused() && !this._handle.aborted()) {
					((t = r2.meta.cursor),
						(i2 =
							(this._finished ||
								((this._partialLine = i2.substring(t - this._baseIndex)), (this._baseIndex = t)),
							r2 && r2.data && (this._rowCount += r2.data.length),
							this._finished || (this._config.preview && this._rowCount >= this._config.preview))));
					if (a) n.postMessage({ results: r2, workerId: w.WORKER_ID, finished: i2 });
					else if (U(this._config.chunk) && !e2) {
						if (
							(this._config.chunk(r2, this._handle),
							this._handle.paused() || this._handle.aborted())
						)
							return void (this._halted = true);
						this._completeResults = r2 = void 0;
					}
					return (
						this._config.step ||
							this._config.chunk ||
							((this._completeResults.data = this._completeResults.data.concat(r2.data)),
							(this._completeResults.errors = this._completeResults.errors.concat(r2.errors)),
							(this._completeResults.meta = r2.meta)),
						this._completed ||
							!i2 ||
							!U(this._config.complete) ||
							(r2 && r2.meta.aborted) ||
							(this._config.complete(this._completeResults, this._input), (this._completed = true)),
						i2 || (r2 && r2.meta.paused) || this._nextChunk(),
						r2
					);
				}
				this._halted = true;
			}),
			(this._sendError = function (e2) {
				U(this._config.error)
					? this._config.error(e2)
					: a &&
						this._config.error &&
						n.postMessage({ workerId: w.WORKER_ID, error: e2, finished: false });
			}));
	}
	function d(e) {
		var r2;
		((e = e || {}).chunkSize || (e.chunkSize = w.RemoteChunkSize),
			u.call(this, e),
			(this._nextChunk = s
				? function () {
						(this._readChunk(), this._chunkLoaded());
					}
				: function () {
						this._readChunk();
					}),
			(this.stream = function (e2) {
				((this._input = e2), this._nextChunk());
			}),
			(this._readChunk = function () {
				if (this._finished) this._chunkLoaded();
				else {
					if (
						((r2 = new XMLHttpRequest()),
						this._config.withCredentials && (r2.withCredentials = this._config.withCredentials),
						s ||
							((r2.onload = m(this._chunkLoaded, this)), (r2.onerror = m(this._chunkError, this))),
						(r2.ontimeout = m(this._chunkTimeout, this)),
						r2.open(this._config.downloadRequestBody ? "POST" : "GET", this._input, !s),
						this._config.downloadTimeout && !s && (r2.timeout = this._config.downloadTimeout),
						this._config.downloadRequestHeaders)
					) {
						var e2,
							t = this._config.downloadRequestHeaders;
						for (e2 in t) r2.setRequestHeader(e2, t[e2]);
					}
					var i2;
					this._config.chunkSize &&
						((i2 = this._start + this._config.chunkSize - 1),
						r2.setRequestHeader("Range", "bytes=" + this._start + "-" + i2));
					try {
						r2.send(this._config.downloadRequestBody);
					} catch (e3) {
						this._chunkError(e3.message);
					}
					s && 0 === r2.status && this._chunkError();
				}
			}),
			(this._chunkLoaded = function () {
				4 === r2.readyState &&
					(r2.status < 200 || 400 <= r2.status
						? this._chunkError()
						: ((this._start += this._config.chunkSize || r2.responseText.length),
							(this._finished =
								!this._config.chunkSize ||
								this._start >=
									((e2) =>
										null !== (e2 = e2.getResponseHeader("Content-Range"))
											? parseInt(e2.substring(e2.lastIndexOf("/") + 1))
											: -1)(r2)),
							this.parseChunk(r2.responseText)));
			}),
			(this._chunkError = function (e2) {
				e2 = r2.statusText || e2;
				this._sendError(new Error(e2));
			}),
			(this._chunkTimeout = function () {
				this._chunkError("Request timed out after " + this._config.downloadTimeout + "ms");
			}));
	}
	function l(e) {
		((e = e || {}).chunkSize || (e.chunkSize = w.LocalChunkSize), u.call(this, e));
		var i2,
			r2,
			n2 = "undefined" != typeof FileReader;
		((this.stream = function (e2) {
			((this._input = e2),
				(r2 = e2.slice || e2.webkitSlice || e2.mozSlice),
				n2
					? (((i2 = new FileReader()).onload = m(this._chunkLoaded, this)),
						(i2.onerror = m(this._chunkError, this)))
					: (i2 = new FileReaderSync()),
				this._nextChunk());
		}),
			(this._nextChunk = function () {
				this._finished ||
					(this._config.preview && !(this._rowCount < this._config.preview)) ||
					this._readChunk();
			}),
			(this._readChunk = function () {
				var e2 = this._input,
					t =
						(this._config.chunkSize &&
							((t = Math.min(this._start + this._config.chunkSize, this._input.size)),
							(e2 = r2.call(e2, this._start, t))),
						i2.readAsText(e2, this._config.encoding));
				n2 || this._chunkLoaded({ target: { result: t } });
			}),
			(this._chunkLoaded = function (e2) {
				((this._start += this._config.chunkSize),
					(this._finished = !this._config.chunkSize || this._start >= this._input.size),
					this.parseChunk(e2.target.result));
			}),
			(this._chunkError = function () {
				this._sendError(i2.error);
			}));
	}
	function f(e) {
		var i2;
		(u.call(this, (e = e || {})),
			(this.stream = function (e2) {
				return ((i2 = e2), this._nextChunk());
			}),
			(this._nextChunk = function () {
				var e2, t;
				if (!this._finished)
					return (
						(e2 = this._config.chunkSize),
						(i2 = e2 ? ((t = i2.substring(0, e2)), i2.substring(e2)) : ((t = i2), "")),
						(this._finished = !i2),
						this.parseChunk(t)
					);
			}));
	}
	function c(e) {
		u.call(this, (e = e || {}));
		var t = [],
			i2 = true,
			r2 = false;
		((this.pause = function () {
			(u.prototype.pause.apply(this, arguments), this._input.pause());
		}),
			(this.resume = function () {
				(u.prototype.resume.apply(this, arguments), this._input.resume());
			}),
			(this.stream = function (e2) {
				((this._input = e2),
					this._input.on("data", this._streamData),
					this._input.on("end", this._streamEnd),
					this._input.on("error", this._streamError));
			}),
			(this._checkIsFinished = function () {
				r2 && 1 === t.length && (this._finished = true);
			}),
			(this._nextChunk = function () {
				(this._checkIsFinished(), t.length ? this.parseChunk(t.shift()) : (i2 = true));
			}),
			(this._streamData = m(function (e2) {
				try {
					(t.push("string" == typeof e2 ? e2 : e2.toString(this._config.encoding)),
						i2 && ((i2 = false), this._checkIsFinished(), this.parseChunk(t.shift())));
				} catch (e3) {
					this._streamError(e3);
				}
			}, this)),
			(this._streamError = m(function (e2) {
				(this._streamCleanUp(), this._sendError(e2));
			}, this)),
			(this._streamEnd = m(function () {
				(this._streamCleanUp(), (r2 = true), this._streamData(""));
			}, this)),
			(this._streamCleanUp = m(function () {
				(this._input.removeListener("data", this._streamData),
					this._input.removeListener("end", this._streamEnd),
					this._input.removeListener("error", this._streamError));
			}, this)));
	}
	function i(m2) {
		var n2,
			s2,
			a2,
			t,
			o2 = Math.pow(2, 53),
			h2 = -o2,
			u2 = /^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,
			d2 =
				/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,
			i2 = this,
			r2 = 0,
			l2 = 0,
			f2 = false,
			e = false,
			c2 = [],
			p2 = { data: [], errors: [], meta: {} };
		function y(e2) {
			return "greedy" === m2.skipEmptyLines
				? "" === e2.join("").trim()
				: 1 === e2.length && 0 === e2[0].length;
		}
		function _2() {
			if (
				(p2 &&
					a2 &&
					(k(
						"Delimiter",
						"UndetectableDelimiter",
						"Unable to auto-detect delimiting character; defaulted to '" + w.DefaultDelimiter + "'",
					),
					(a2 = false)),
				m2.skipEmptyLines &&
					(p2.data = p2.data.filter(function (e3) {
						return !y(e3);
					})),
				g2())
			) {
				let t3 = function (e3) {
					c2.push(e3);
				};
				var t2 = t3;
				if (p2)
					if (Array.isArray(p2.data[0])) {
						for (var e2 = 0; g2() && e2 < p2.data.length; e2++) p2.data[e2].forEach(t3);
						p2.data.splice(0, 1);
					} else p2.data.forEach(t3);
			}
			function i3(e3, t3) {
				for (var i4 = m2.header ? {} : [], r4 = 0; r4 < e3.length; r4++) {
					var n3 = r4,
						s3 = e3[r4],
						s3 = ((e4, t4) =>
							((e5) => (
								m2.dynamicTypingFunction &&
									void 0 === m2.dynamicTyping[e5] &&
									(m2.dynamicTyping[e5] = m2.dynamicTypingFunction(e5)),
								true === (m2.dynamicTyping[e5] || m2.dynamicTyping)
							))(e4)
								? "true" === t4 ||
									"TRUE" === t4 ||
									("false" !== t4 &&
										"FALSE" !== t4 &&
										(((e5) => {
											if (u2.test(e5)) {
												e5 = parseFloat(e5);
												if (h2 < e5 && e5 < o2) return 1;
											}
										})(t4)
											? parseFloat(t4)
											: d2.test(t4)
												? new Date(t4)
												: "" === t4
													? null
													: t4))
								: t4)(
							(n3 = m2.header ? (r4 >= c2.length ? "__parsed_extra" : c2[r4]) : n3),
							(s3 = m2.transform ? m2.transform(s3, n3) : s3),
						);
					"__parsed_extra" === n3 ? ((i4[n3] = i4[n3] || []), i4[n3].push(s3)) : (i4[n3] = s3);
				}
				return (
					m2.header &&
						(r4 > c2.length
							? k(
									"FieldMismatch",
									"TooManyFields",
									"Too many fields: expected " + c2.length + " fields but parsed " + r4,
									l2 + t3,
								)
							: r4 < c2.length &&
								k(
									"FieldMismatch",
									"TooFewFields",
									"Too few fields: expected " + c2.length + " fields but parsed " + r4,
									l2 + t3,
								)),
					i4
				);
			}
			var r3;
			p2 &&
				(m2.header || m2.dynamicTyping || m2.transform) &&
				((r3 = 1),
				!p2.data.length || Array.isArray(p2.data[0])
					? ((p2.data = p2.data.map(i3)), (r3 = p2.data.length))
					: (p2.data = i3(p2.data, 0)),
				m2.header && p2.meta && (p2.meta.fields = c2),
				(l2 += r3));
		}
		function g2() {
			return m2.header && 0 === c2.length;
		}
		function k(e2, t2, i3, r3) {
			e2 = { type: e2, code: t2, message: i3 };
			(void 0 !== r3 && (e2.row = r3), p2.errors.push(e2));
		}
		(U(m2.step) &&
			((t = m2.step),
			(m2.step = function (e2) {
				((p2 = e2),
					g2()
						? _2()
						: (_2(),
							0 !== p2.data.length &&
								((r2 += e2.data.length),
								m2.preview && r2 > m2.preview ? s2.abort() : ((p2.data = p2.data[0]), t(p2, i2)))));
			})),
			(this.parse = function (e2, t2, i3) {
				var r3 = m2.quoteChar || '"',
					r3 =
						(m2.newline || (m2.newline = this.guessLineEndings(e2, r3)),
						(a2 = false),
						m2.delimiter
							? U(m2.delimiter) &&
								((m2.delimiter = m2.delimiter(e2)), (p2.meta.delimiter = m2.delimiter))
							: ((r3 = ((e3, t3, i4, r4, n3) => {
									var s3, a3, o3, h3;
									n3 = n3 || [",", "	", "|", ";", w.RECORD_SEP, w.UNIT_SEP];
									for (var u3 = 0; u3 < n3.length; u3++) {
										for (
											var d3,
												l3 = n3[u3],
												f3 = 0,
												c3 = 0,
												p3 = 0,
												_3 =
													((o3 = void 0),
													new b({ comments: r4, delimiter: l3, newline: t3, preview: 10 }).parse(
														e3,
													)),
												g3 = 0;
											g3 < _3.data.length;
											g3++
										)
											i4 && y(_3.data[g3])
												? p3++
												: ((d3 = _3.data[g3].length),
													(c3 += d3),
													void 0 === o3
														? (o3 = d3)
														: 0 < d3 && ((f3 += Math.abs(d3 - o3)), (o3 = d3)));
										(0 < _3.data.length && (c3 /= _3.data.length - p3),
											1.99 < c3 &&
												(void 0 === a3 || f3 < a3 || (f3 === a3 && h3 < c3)) &&
												((a3 = f3), (s3 = l3), (h3 = c3)));
									}
									return { successful: !!(m2.delimiter = s3), bestDelimiter: s3 };
								})(e2, m2.newline, m2.skipEmptyLines, m2.comments, m2.delimitersToGuess)).successful
									? (m2.delimiter = r3.bestDelimiter)
									: ((a2 = true), (m2.delimiter = w.DefaultDelimiter)),
								(p2.meta.delimiter = m2.delimiter)),
						E(m2));
				return (
					(r3.header = g2()),
					m2.preview && m2.header && r3.preview++,
					(n2 = e2),
					(s2 = new b(r3)),
					(p2 = s2.parse(n2, t2, i3)),
					_2(),
					f2 ? { meta: { paused: true } } : p2 || { meta: { paused: false } }
				);
			}),
			(this.paused = function () {
				return f2;
			}),
			(this.pause = function () {
				((f2 = true), s2.abort(), (n2 = U(m2.chunk) ? "" : n2.substring(s2.getCharIndex())));
			}),
			(this.resume = function () {
				i2.streamer._halted
					? ((f2 = false), i2.streamer.parseChunk(n2, true))
					: setTimeout(i2.resume, 3);
			}),
			(this.aborted = function () {
				return e;
			}),
			(this.abort = function () {
				((e = true),
					s2.abort(),
					(p2.meta.aborted = true),
					U(m2.complete) && m2.complete(p2),
					(n2 = ""));
			}),
			(this.guessLineEndings = function (e2, t2) {
				e2 = e2.substring(0, 1048576);
				var t2 = new RegExp(P(t2) + "([^]*?)" + P(t2), "gm"),
					i3 = (e2 = e2.replace(t2, "")).split("\r"),
					t2 = e2.split("\n"),
					e2 = 1 < t2.length && t2[0].length < i3[0].length;
				if (1 === i3.length || e2) return "\n";
				for (var r3 = 0, n3 = 0; n3 < i3.length; n3++) "\n" === i3[n3][0] && r3++;
				return r3 >= i3.length / 2 ? "\r\n" : "\r";
			}));
	}
	function P(e) {
		return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	}
	function b(C) {
		var S = (C = C || {}).delimiter,
			O = C.newline,
			x2 = C.comments,
			T = C.step,
			I = C.preview,
			A = C.fastMode,
			D = null,
			L = false,
			F = null == C.quoteChar ? '"' : C.quoteChar,
			z = F;
		if (
			(void 0 !== C.escapeChar && (z = C.escapeChar),
			("string" != typeof S || "" === S || -1 < w.BAD_DELIMITERS.indexOf(S)) && (S = ","),
			x2 === S)
		)
			throw new Error("Comment character same as delimiter");
		(true === x2
			? (x2 = "#")
			: ("string" != typeof x2 || -1 < w.BAD_DELIMITERS.indexOf(x2)) && (x2 = false),
			"\n" !== O && "\r" !== O && "\r\n" !== O && (O = "\n"));
		var M = 0,
			j = false;
		((this.parse = function (i2, t, r2) {
			if ("string" != typeof i2) throw new Error("Input must be a string");
			var n2 = i2.length,
				e = S.length,
				s2 = O.length,
				a2 = x2.length,
				o2 = U(T),
				h2 = [],
				u2 = [],
				d2 = [],
				l2 = (M = 0);
			if (!i2) return v();
			if (A || (false !== A && -1 === i2.indexOf(F))) {
				for (var f2 = i2.split(O), c2 = 0; c2 < f2.length; c2++) {
					if (((d2 = f2[c2]), (M += d2.length), c2 !== f2.length - 1)) M += O.length;
					else if (r2) return v();
					if (!x2 || d2.substring(0, a2) !== x2) {
						if (o2) {
							if (((h2 = []), k(d2.split(S)), R(), j)) return v();
						} else k(d2.split(S));
						if (I && I <= c2) return ((h2 = h2.slice(0, I)), v(true));
					}
				}
				return v();
			}
			for (
				var p2 = i2.indexOf(S, M),
					_2 = i2.indexOf(O, M),
					g2 = new RegExp(P(z) + P(F), "g"),
					m2 = i2.indexOf(F, M);
				;
			)
				if (i2[M] === F)
					for (m2 = M, M++; ;) {
						if (-1 === (m2 = i2.indexOf(F, m2 + 1)))
							return (
								r2 ||
									u2.push({
										type: "Quotes",
										code: "MissingQuotes",
										message: "Quoted field unterminated",
										row: h2.length,
										index: M,
									}),
								b2()
							);
						if (m2 === n2 - 1) return b2(i2.substring(M, m2).replace(g2, F));
						if (F === z && i2[m2 + 1] === z) m2++;
						else if (F === z || 0 === m2 || i2[m2 - 1] !== z) {
							-1 !== p2 && p2 < m2 + 1 && (p2 = i2.indexOf(S, m2 + 1));
							var y = w2(
								-1 === (_2 = -1 !== _2 && _2 < m2 + 1 ? i2.indexOf(O, m2 + 1) : _2)
									? p2
									: Math.min(p2, _2),
							);
							if (i2.substr(m2 + 1 + y, e) === S) {
								(d2.push(i2.substring(M, m2).replace(g2, F)),
									i2[(M = m2 + 1 + y + e)] !== F && (m2 = i2.indexOf(F, M)),
									-1 !== p2 && p2 < M && (p2 = i2.indexOf(S, M)),
									-1 !== _2 && _2 < M && (_2 = i2.indexOf(O, M)));
								break;
							}
							y = w2(_2);
							if (i2.substring(m2 + 1 + y, m2 + 1 + y + s2) === O) {
								if (
									(d2.push(i2.substring(M, m2).replace(g2, F)),
									E2(m2 + 1 + y + s2),
									-1 !== p2 && p2 < M && (p2 = i2.indexOf(S, M)),
									(m2 = i2.indexOf(F, M)),
									o2 && (R(), j))
								)
									return v();
								if (I && h2.length >= I) return v(true);
								break;
							}
							(u2.push({
								type: "Quotes",
								code: "InvalidQuotes",
								message: "Trailing quote on quoted field is malformed",
								row: h2.length,
								index: M,
							}),
								m2++);
						}
					}
				else if (x2 && 0 === d2.length && i2.substring(M, M + a2) === x2) {
					if (-1 === _2) return v();
					((M = _2 + s2), (_2 = i2.indexOf(O, M)), -1 !== p2 && p2 < M && (p2 = i2.indexOf(S, M)));
				} else if (-1 !== p2 && (p2 < _2 || -1 === _2))
					(d2.push(i2.substring(M, p2)), (M = p2 + e), (p2 = i2.indexOf(S, M)));
				else {
					if (-1 === _2) break;
					if ((d2.push(i2.substring(M, _2)), E2(_2 + s2), o2 && (R(), j))) return v();
					if (I && h2.length >= I) return v(true);
				}
			return b2();
			function k(e2) {
				(h2.push(e2), (l2 = M));
			}
			function w2(e2) {
				var t2 = 0;
				return (t2 =
					-1 !== e2 && (e2 = i2.substring(m2 + 1, e2)) && "" === e2.trimStart() ? e2.length : t2);
			}
			function b2(e2) {
				return (
					r2 || (void 0 === e2 && (e2 = i2.substring(M)), d2.push(e2), (M = n2), k(d2), o2 && R()),
					v()
				);
			}
			function E2(e2) {
				((M = e2), k(d2), (d2 = []), (_2 = i2.indexOf(O, M)));
			}
			function v(e2) {
				if (C.header && !t && h2.length && !L) {
					var s3 = h2[0],
						a3 = /* @__PURE__ */ Object.create(null),
						o3 = new Set(s3);
					let n3 = false;
					for (let r3 = 0; r3 < s3.length; r3++) {
						let i3 = q(s3[r3]);
						if (a3[(i3 = U(C.transformHeader) ? C.transformHeader(i3, r3) : i3)]) {
							let e3,
								t2 = a3[i3];
							for (; (e3 = i3 + "_" + t2), t2++, o3.has(e3););
							(o3.add(e3),
								(s3[r3] = e3),
								(a3[i3] = t2),
								(n3 = true),
								((D = null === D ? {} : D)[e3] = i3));
						} else ((a3[i3] = 1), (s3[r3] = i3));
						o3.add(i3);
					}
					(n3 && console.warn("Duplicate headers found and renamed."), (L = true));
				}
				return {
					data: h2,
					errors: u2,
					meta: {
						delimiter: S,
						linebreak: O,
						aborted: j,
						truncated: !!e2,
						cursor: l2 + (t || 0),
						renamedHeaders: D,
					},
				};
			}
			function R() {
				(T(v()), (h2 = []), (u2 = []));
			}
		}),
			(this.abort = function () {
				j = true;
			}),
			(this.getCharIndex = function () {
				return M;
			}));
	}
	function p(e) {
		var t = e.data,
			i2 = o[t.workerId],
			r2 = false;
		if (t.error) i2.userError(t.error, t.file);
		else if (t.results && t.results.data) {
			var n2 = {
				abort: function () {
					((r2 = true), _(t.workerId, { data: [], errors: [], meta: { aborted: true } }));
				},
				pause: g,
				resume: g,
			};
			if (U(i2.userStep)) {
				for (
					var s2 = 0;
					s2 < t.results.data.length &&
					(i2.userStep(
						{ data: t.results.data[s2], errors: t.results.errors, meta: t.results.meta },
						n2,
					),
					!r2);
					s2++
				);
				delete t.results;
			} else U(i2.userChunk) && (i2.userChunk(t.results, n2, t.file), delete t.results);
		}
		t.finished && !r2 && _(t.workerId, t.results);
	}
	function _(e, t) {
		var i2 = o[e];
		(U(i2.userComplete) && i2.userComplete(t), i2.terminate(), delete o[e]);
	}
	function g() {
		throw new Error("Not implemented.");
	}
	function E(e) {
		if ("object" != typeof e || null === e) return e;
		var t,
			i2 = Array.isArray(e) ? [] : {};
		for (t in e) i2[t] = E(e[t]);
		return i2;
	}
	function m(e, t) {
		return function () {
			e.apply(t, arguments);
		};
	}
	function U(e) {
		return "function" == typeof e;
	}
	return (
		(w.parse = function (e, t) {
			var i2 = (t = t || {}).dynamicTyping || false;
			U(i2) && ((t.dynamicTypingFunction = i2), (i2 = {}));
			if (
				((t.dynamicTyping = i2),
				(t.transform = !!U(t.transform) && t.transform),
				void 0 !== t.downloadTimeout)
			) {
				var i2 = parseInt(t.downloadTimeout);
				if (isNaN(i2))
					throw new Error(
						"Config downloadTimeout value (" +
							t.downloadTimeout +
							") not parsable by parseInt(val).",
					);
				t.downloadTimeout = i2;
			}
			if (!t.worker || !w.WORKERS_SUPPORTED)
				return (
					(i2 = null),
					w.NODE_STREAM_INPUT,
					"string" == typeof e
						? ((e = q(e)), (i2 = new (t.download ? d : f)(t)))
						: true === e.readable && U(e.read) && U(e.on)
							? (i2 = new c(t))
							: ((n.File && e instanceof File) || e instanceof Object) && (i2 = new l(t)),
					i2.stream(e)
				);
			(((i2 = (() => {
				var e2;
				return (
					!!w.WORKERS_SUPPORTED &&
					((e2 = (() => {
						var e3 = n.URL || n.webkitURL || null,
							t2 = r.toString();
						return (
							w.BLOB_URL ||
							(w.BLOB_URL = e3.createObjectURL(
								new Blob(
									[
										"var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ",
										"(",
										t2,
										")();",
									],
									{ type: "text/javascript" },
								),
							))
						);
					})()),
					((e2 = new n.Worker(e2)).onmessage = p),
					(e2.id = h++),
					(o[e2.id] = e2))
				);
			})()).userStep = t.step),
				(i2.userChunk = t.chunk),
				(i2.userComplete = t.complete),
				(i2.userError = t.error),
				(t.step = U(t.step)),
				(t.chunk = U(t.chunk)),
				(t.complete = U(t.complete)),
				(t.error = U(t.error)),
				delete t.worker,
				i2.postMessage({ input: e, config: t, workerId: i2.id }));
		}),
		(w.unparse = function (e, t) {
			var s2 = false,
				g2 = true,
				m2 = ",",
				y = "\r\n",
				a2 = '"',
				o2 = a2 + a2,
				i2 = false,
				r2 = null,
				h2 = false,
				u2 =
					((() => {
						if ("object" == typeof t) {
							if (
								("string" != typeof t.delimiter ||
									w.BAD_DELIMITERS.filter(function (e2) {
										return -1 !== t.delimiter.indexOf(e2);
									}).length ||
									(m2 = t.delimiter),
								("boolean" != typeof t.quotes &&
									"function" != typeof t.quotes &&
									!Array.isArray(t.quotes)) ||
									(s2 = t.quotes),
								("boolean" != typeof t.skipEmptyLines && "string" != typeof t.skipEmptyLines) ||
									(i2 = t.skipEmptyLines),
								"string" == typeof t.newline && (y = t.newline),
								"string" == typeof t.quoteChar && ((a2 = t.quoteChar), (o2 = a2 + a2)),
								"boolean" == typeof t.header && (g2 = t.header),
								Array.isArray(t.columns))
							) {
								if (0 === t.columns.length) throw new Error("Option columns is empty");
								r2 = t.columns;
							}
							(void 0 !== t.escapeChar && (o2 = t.escapeChar + a2),
								t.escapeFormulae instanceof RegExp
									? (h2 = t.escapeFormulae)
									: "boolean" == typeof t.escapeFormulae &&
										t.escapeFormulae &&
										(h2 = /^[=+\-@\t\r].*$/));
						}
					})(),
					new RegExp(P(a2), "g"));
			"string" == typeof e && (e = JSON.parse(e));
			if (Array.isArray(e)) {
				if (!e.length) return n2(r2, e, i2);
				if (Array.isArray(e[0])) return n2(null, e, i2);
				if ("object" == typeof e[0]) return n2(r2 || Object.keys(e[0]), e, i2);
			} else if ("object" == typeof e)
				return (
					"string" == typeof e.data && (e.data = JSON.parse(e.data)),
					Array.isArray(e.data) &&
						(e.fields || (e.fields = (e.meta && e.meta.fields) || r2),
						e.fields ||
							(e.fields = Array.isArray(e.data[0])
								? e.fields
								: "object" == typeof e.data[0]
									? Object.keys(e.data[0])
									: []),
						Array.isArray(e.data[0]) || "object" == typeof e.data[0] || (e.data = [e.data])),
					n2(e.fields || [], e.data || [], i2)
				);
			throw new Error("Unable to serialize unrecognized input");
			function n2(e2, t2, i3) {
				var r3 = "",
					n3 =
						("string" == typeof e2 && (e2 = JSON.parse(e2)),
						"string" == typeof t2 && (t2 = JSON.parse(t2)),
						Array.isArray(e2) && 0 < e2.length),
					s3 = !Array.isArray(t2[0]);
				if (n3 && g2) {
					for (var a3 = 0; a3 < e2.length; a3++) (0 < a3 && (r3 += m2), (r3 += k(e2[a3], a3)));
					0 < t2.length && (r3 += y);
				}
				for (var o3 = 0; o3 < t2.length; o3++) {
					var h3 = (n3 ? e2 : t2[o3]).length,
						u3 = false,
						d2 = n3 ? 0 === Object.keys(t2[o3]).length : 0 === t2[o3].length;
					if (
						(i3 &&
							!n3 &&
							(u3 =
								"greedy" === i3
									? "" === t2[o3].join("").trim()
									: 1 === t2[o3].length && (null == t2[o3][0] || 0 === t2[o3][0].length)),
						"greedy" === i3 && n3)
					) {
						for (var l2 = [], f2 = 0; f2 < h3; f2++) {
							var c2 = s3 ? e2[f2] : f2;
							l2.push(t2[o3][c2]);
						}
						u3 = "" === l2.join("").trim();
					}
					if (!u3) {
						for (var p2 = 0; p2 < h3; p2++) {
							0 < p2 && !d2 && (r3 += m2);
							var _2 = n3 && s3 ? e2[p2] : p2;
							r3 += k(t2[o3][_2], p2);
						}
						o3 < t2.length - 1 && (!i3 || (0 < h3 && !d2)) && (r3 += y);
					}
				}
				return r3;
			}
			function k(e2, t2) {
				var i3, r3, n3;
				return null == e2
					? ""
					: e2.constructor === Date
						? isNaN(e2.getTime())
							? ""
							: e2.toISOString()
						: ((n3 = false),
							(i3 = e2.toString()),
							h2 &&
								"number" != typeof e2 &&
								"bigint" != typeof e2 &&
								"boolean" != typeof e2 &&
								h2.test(i3) &&
								((e2 = i3 = "'" + i3), (n3 = true)),
							(r3 = i3.replace(u2, o2)),
							(n3 =
								n3 ||
								true === s2 ||
								("function" == typeof s2 && s2(e2, t2)) ||
								(Array.isArray(s2) && s2[t2]) ||
								((e3, t3) => {
									for (var i4 = 0; i4 < t3.length; i4++) if (-1 < e3.indexOf(t3[i4])) return true;
									return false;
								})(r3, w.BAD_DELIMITERS) ||
								-1 < r3.indexOf(m2) ||
								-1 < i3.indexOf(a2) ||
								" " === r3.charAt(0) ||
								" " === r3.charAt(r3.length - 1))
								? a2 + r3 + a2
								: r3);
			}
		}),
		(w.RECORD_SEP = String.fromCharCode(30)),
		(w.UNIT_SEP = String.fromCharCode(31)),
		(w.BYTE_ORDER_MARK = "\uFEFF"),
		(w.BAD_DELIMITERS = ["\r", "\n", '"', w.BYTE_ORDER_MARK]),
		(w.WORKERS_SUPPORTED = !s && !!n.Worker),
		(w.NODE_STREAM_INPUT = 1),
		(w.LocalChunkSize = 10485760),
		(w.RemoteChunkSize = 5242880),
		(w.DefaultDelimiter = ","),
		(w.Parser = b),
		(w.ParserHandle = i),
		(w.NetworkStreamer = d),
		(w.FileStreamer = l),
		(w.StringStreamer = f),
		(w.ReadableStreamStreamer = c),
		a &&
			(n.onmessage = function (e) {
				e = e.data;
				void 0 === w.WORKER_ID && e && (w.WORKER_ID = e.workerId);
				"string" == typeof e.input
					? n.postMessage({
							workerId: w.WORKER_ID,
							results: w.parse(e.input, e.config),
							finished: true,
						})
					: ((n.File && e.input instanceof File) || e.input instanceof Object) &&
						(e = w.parse(e.input, e.config)) &&
						n.postMessage({ workerId: w.WORKER_ID, results: e, finished: true });
			}),
		((d.prototype = Object.create(u.prototype)).constructor = d),
		((l.prototype = Object.create(u.prototype)).constructor = l),
		((f.prototype = Object.create(f.prototype)).constructor = f),
		((c.prototype = Object.create(u.prototype)).constructor = c),
		w
	);
});
/** @line 7 */
(function I() {
	var c = typeof self < "u" ? self : typeof window < "u" ? window : c !== void 0 ? c : {},
		z = !c.document && !!c.postMessage,
		J = c.IS_PAPA_WORKER || !1,
		P = {},
		me = 0,
		o = {};
	function de(t) {
		return t.charCodeAt(0) === 65279 ? t.slice(1) : t;
	}
	function H(t) {
		((this._handle = null),
			(this._finished = !1),
			(this._completed = !1),
			(this._halted = !1),
			(this._input = null),
			(this._baseIndex = 0),
			(this._partialLine = ""),
			(this._rowCount = 0),
			(this._start = 0),
			(this._nextChunk = null),
			(this.isFirstChunk = !0),
			(this._completeResults = { data: [], errors: [], meta: {} }),
			function (e) {
				var i = se(e);
				((i.chunkSize = parseInt(i.chunkSize)),
					e.step || e.chunk || (i.chunkSize = null),
					(this._handle = new le(i)),
					((this._handle.streamer = this)._config = i));
			}.call(this, t),
			(this.parseChunk = function (e, i) {
				var s = parseInt(this._config.skipFirstNLines) || 0;
				if (this.isFirstChunk && 0 < s) {
					let _ = this._config.newline;
					(_ || ((r = this._config.quoteChar || '"'), (_ = this._handle.guessLineEndings(e, r))),
						(e = [...e.split(_).slice(s)].join(_)));
				}
				(this.isFirstChunk &&
					R(this._config.beforeFirstChunk) &&
					(r = this._config.beforeFirstChunk(e)) !== void 0 &&
					(e = r),
					(this.isFirstChunk = !1),
					(this._halted = !1));
				var s = this._partialLine + e,
					r = ((this._partialLine = ""), this._handle.parse(s, this._baseIndex, !this._finished));
				if (!this._handle.paused() && !this._handle.aborted()) {
					if (
						((e = r.meta.cursor),
						(s =
							(this._finished ||
								((this._partialLine = s.substring(e - this._baseIndex)), (this._baseIndex = e)),
							r && r.data && (this._rowCount += r.data.length),
							this._finished || (this._config.preview && this._rowCount >= this._config.preview))),
						J)
					)
						c.postMessage({ results: r, workerId: o.WORKER_ID, finished: s });
					else if (R(this._config.chunk) && !i) {
						if (
							(this._config.chunk(r, this._handle), this._handle.paused() || this._handle.aborted())
						)
							return void (this._halted = !0);
						this._completeResults = r = void 0;
					}
					return (
						this._config.step ||
							this._config.chunk ||
							((this._completeResults.data = this._completeResults.data.concat(r.data)),
							(this._completeResults.errors = this._completeResults.errors.concat(r.errors)),
							(this._completeResults.meta = r.meta)),
						this._completed ||
							!s ||
							!R(this._config.complete) ||
							(r && r.meta.aborted) ||
							(this._config.complete(this._completeResults, this._input), (this._completed = !0)),
						s || (r && r.meta.paused) || this._nextChunk(),
						r
					);
				}
				this._halted = !0;
			}),
			(this._sendError = function (e) {
				R(this._config.error)
					? this._config.error(e)
					: J &&
						this._config.error &&
						c.postMessage({ workerId: o.WORKER_ID, error: e, finished: !1 });
			}));
	}
	function te(t) {
		var e;
		((t = t || {}).chunkSize || (t.chunkSize = o.RemoteChunkSize),
			H.call(this, t),
			(this._nextChunk = z
				? function () {
						(this._readChunk(), this._chunkLoaded());
					}
				: function () {
						this._readChunk();
					}),
			(this.stream = function (i) {
				((this._input = i), this._nextChunk());
			}),
			(this._readChunk = function () {
				if (this._finished) this._chunkLoaded();
				else {
					if (
						((e = new XMLHttpRequest()),
						this._config.withCredentials && (e.withCredentials = this._config.withCredentials),
						z || ((e.onload = Q(this._chunkLoaded, this)), (e.onerror = Q(this._chunkError, this))),
						(e.ontimeout = Q(this._chunkTimeout, this)),
						e.open(this._config.downloadRequestBody ? "POST" : "GET", this._input, !z),
						this._config.downloadTimeout && !z && (e.timeout = this._config.downloadTimeout),
						this._config.downloadRequestHeaders)
					) {
						var i,
							s = this._config.downloadRequestHeaders;
						for (i in s) e.setRequestHeader(i, s[i]);
					}
					var r;
					this._config.chunkSize &&
						((r = this._start + this._config.chunkSize - 1),
						e.setRequestHeader("Range", "bytes=" + this._start + "-" + r));
					try {
						e.send(this._config.downloadRequestBody);
					} catch (_) {
						this._chunkError(_.message);
					}
					z && e.status === 0 && this._chunkError();
				}
			}),
			(this._chunkLoaded = function () {
				e.readyState === 4 &&
					(e.status < 200 || 400 <= e.status
						? this._chunkError()
						: ((this._start += this._config.chunkSize || e.responseText.length),
							(this._finished =
								!this._config.chunkSize ||
								this._start >=
									((i) =>
										(i = i.getResponseHeader("Content-Range")) !== null
											? parseInt(i.substring(i.lastIndexOf("/") + 1))
											: -1)(e)),
							this.parseChunk(e.responseText)));
			}),
			(this._chunkError = function (i) {
				((i = e.statusText || i), this._sendError(new Error(i)));
			}),
			(this._chunkTimeout = function () {
				this._chunkError("Request timed out after " + this._config.downloadTimeout + "ms");
			}));
	}
	function ie(t) {
		((t = t || {}).chunkSize || (t.chunkSize = o.LocalChunkSize), H.call(this, t));
		var e,
			i,
			s = typeof FileReader < "u";
		((this.stream = function (r) {
			((this._input = r),
				(i = r.slice || r.webkitSlice || r.mozSlice),
				s
					? (((e = new FileReader()).onload = Q(this._chunkLoaded, this)),
						(e.onerror = Q(this._chunkError, this)))
					: (e = new FileReaderSync()),
				this._nextChunk());
		}),
			(this._nextChunk = function () {
				this._finished ||
					(this._config.preview && !(this._rowCount < this._config.preview)) ||
					this._readChunk();
			}),
			(this._readChunk = function () {
				var r = this._input,
					_ =
						(this._config.chunkSize &&
							((_ = Math.min(this._start + this._config.chunkSize, this._input.size)),
							(r = i.call(r, this._start, _))),
						e.readAsText(r, this._config.encoding));
				s || this._chunkLoaded({ target: { result: _ } });
			}),
			(this._chunkLoaded = function (r) {
				((this._start += this._config.chunkSize),
					(this._finished = !this._config.chunkSize || this._start >= this._input.size),
					this.parseChunk(r.target.result));
			}),
			(this._chunkError = function () {
				this._sendError(e.error);
			}));
	}
	function Y(t) {
		var e;
		(H.call(this, (t = t || {})),
			(this.stream = function (i) {
				return ((e = i), this._nextChunk());
			}),
			(this._nextChunk = function () {
				var i, s;
				if (!this._finished)
					return (
						(i = this._config.chunkSize),
						(e = i ? ((s = e.substring(0, i)), e.substring(i)) : ((s = e), "")),
						(this._finished = !e),
						this.parseChunk(s)
					);
			}));
	}
	function re(t) {
		H.call(this, (t = t || {}));
		var e = [],
			i = !0,
			s = !1;
		((this.pause = function () {
			(H.prototype.pause.apply(this, arguments), this._input.pause());
		}),
			(this.resume = function () {
				(H.prototype.resume.apply(this, arguments), this._input.resume());
			}),
			(this.stream = function (r) {
				((this._input = r),
					this._input.on("data", this._streamData),
					this._input.on("end", this._streamEnd),
					this._input.on("error", this._streamError));
			}),
			(this._checkIsFinished = function () {
				s && e.length === 1 && (this._finished = !0);
			}),
			(this._nextChunk = function () {
				(this._checkIsFinished(), e.length ? this.parseChunk(e.shift()) : (i = !0));
			}),
			(this._streamData = Q(function (r) {
				try {
					(e.push(typeof r == "string" ? r : r.toString(this._config.encoding)),
						i && ((i = !1), this._checkIsFinished(), this.parseChunk(e.shift())));
				} catch (_) {
					this._streamError(_);
				}
			}, this)),
			(this._streamError = Q(function (r) {
				(this._streamCleanUp(), this._sendError(r));
			}, this)),
			(this._streamEnd = Q(function () {
				(this._streamCleanUp(), (s = !0), this._streamData(""));
			}, this)),
			(this._streamCleanUp = Q(function () {
				(this._input.removeListener("data", this._streamData),
					this._input.removeListener("end", this._streamEnd),
					this._input.removeListener("error", this._streamError));
			}, this)));
	}
	function le(t) {
		var e,
			i,
			s,
			r,
			_ = Math.pow(2, 53),
			L = -_,
			U = /^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,
			N =
				/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,
			y = this,
			M = 0,
			a = 0,
			F = !1,
			h = !1,
			l = [],
			n = { data: [], errors: [], meta: {} };
		function T(p) {
			return t.skipEmptyLines === "greedy"
				? p.join("").trim() === ""
				: p.length === 1 && p[0].length === 0;
		}
		function k() {
			if (
				(n &&
					s &&
					(q(
						"Delimiter",
						"UndetectableDelimiter",
						"Unable to auto-detect delimiting character; defaulted to '" + o.DefaultDelimiter + "'",
					),
					(s = !1)),
				t.skipEmptyLines &&
					(n.data = n.data.filter(function (w) {
						return !T(w);
					})),
				S())
			) {
				let w = function (A) {
					l.push(A);
				};
				var d = w;
				if (n)
					if (Array.isArray(n.data[0])) {
						for (var p = 0; S() && p < n.data.length; p++) n.data[p].forEach(w);
						n.data.splice(0, 1);
					} else n.data.forEach(w);
			}
			function f(w, A) {
				for (var v = t.header ? {} : [], g = 0; g < w.length; g++) {
					var u = g,
						D = w[g],
						D = ((m, b) =>
							((O) => (
								t.dynamicTypingFunction &&
									t.dynamicTyping[O] === void 0 &&
									(t.dynamicTyping[O] = t.dynamicTypingFunction(O)),
								(t.dynamicTyping[O] || t.dynamicTyping) === !0
							))(m)
								? b === "true" ||
									b === "TRUE" ||
									(b !== "false" &&
										b !== "FALSE" &&
										(((O) => {
											if (U.test(O) && ((O = parseFloat(O)), L < O && O < _)) return 1;
										})(b)
											? parseFloat(b)
											: N.test(b)
												? new Date(b)
												: b === ""
													? null
													: b))
								: b)(
							(u = t.header ? (g >= l.length ? "__parsed_extra" : l[g]) : u),
							(D = t.transform ? t.transform(D, u) : D),
						);
					u === "__parsed_extra" ? ((v[u] = v[u] || []), v[u].push(D)) : (v[u] = D);
				}
				return (
					t.header &&
						(g > l.length
							? q(
									"FieldMismatch",
									"TooManyFields",
									"Too many fields: expected " + l.length + " fields but parsed " + g,
									a + A,
								)
							: g < l.length &&
								q(
									"FieldMismatch",
									"TooFewFields",
									"Too few fields: expected " + l.length + " fields but parsed " + g,
									a + A,
								)),
					v
				);
			}
			var E;
			n &&
				(t.header || t.dynamicTyping || t.transform) &&
				((E = 1),
				!n.data.length || Array.isArray(n.data[0])
					? ((n.data = n.data.map(f)), (E = n.data.length))
					: (n.data = f(n.data, 0)),
				t.header && n.meta && (n.meta.fields = l),
				(a += E));
		}
		function S() {
			return t.header && l.length === 0;
		}
		function q(p, f, E, d) {
			((p = { type: p, code: f, message: E }), d !== void 0 && (p.row = d), n.errors.push(p));
		}
		(R(t.step) &&
			((r = t.step),
			(t.step = function (p) {
				((n = p),
					S()
						? k()
						: (k(),
							n.data.length !== 0 &&
								((M += p.data.length),
								t.preview && M > t.preview ? i.abort() : ((n.data = n.data[0]), r(n, y)))));
			})),
			(this.parse = function (p, f, E) {
				var d = t.quoteChar || '"',
					d =
						(t.newline || (t.newline = this.guessLineEndings(p, d)),
						(s = !1),
						t.delimiter
							? R(t.delimiter) && ((t.delimiter = t.delimiter(p)), (n.meta.delimiter = t.delimiter))
							: ((d = ((w, A, v, g, u) => {
									var D, m, b, O;
									u = u || [",", "	", "|", ";", o.RECORD_SEP, o.UNIT_SEP];
									for (var Z = 0; Z < u.length; Z++) {
										for (
											var B,
												V = u[Z],
												x = 0,
												K = 0,
												C = 0,
												j =
													((b = void 0),
													new ne({ comments: g, delimiter: V, newline: A, preview: 10 }).parse(w)),
												$ = 0;
											$ < j.data.length;
											$++
										)
											v && T(j.data[$])
												? C++
												: ((B = j.data[$].length),
													(K += B),
													b === void 0 ? (b = B) : 0 < B && ((x += Math.abs(B - b)), (b = B)));
										(0 < j.data.length && (K /= j.data.length - C),
											1.99 < K &&
												(m === void 0 || x < m || (x === m && O < K)) &&
												((m = x), (D = V), (O = K)));
									}
									return { successful: !!(t.delimiter = D), bestDelimiter: D };
								})(p, t.newline, t.skipEmptyLines, t.comments, t.delimitersToGuess)).successful
									? (t.delimiter = d.bestDelimiter)
									: ((s = !0), (t.delimiter = o.DefaultDelimiter)),
								(n.meta.delimiter = t.delimiter)),
						se(t));
				return (
					(d.header = S()),
					t.preview && t.header && d.preview++,
					(e = p),
					(i = new ne(d)),
					(n = i.parse(e, f, E)),
					k(),
					F ? { meta: { paused: !0 } } : n || { meta: { paused: !1 } }
				);
			}),
			(this.paused = function () {
				return F;
			}),
			(this.pause = function () {
				((F = !0), i.abort(), (e = R(t.chunk) ? "" : e.substring(i.getCharIndex())));
			}),
			(this.resume = function () {
				y.streamer._halted ? ((F = !1), y.streamer.parseChunk(e, !0)) : setTimeout(y.resume, 3);
			}),
			(this.aborted = function () {
				return h;
			}),
			(this.abort = function () {
				((h = !0), i.abort(), (n.meta.aborted = !0), R(t.complete) && t.complete(n), (e = ""));
			}),
			(this.guessLineEndings = function (w, d) {
				w = w.substring(0, 1048576);
				var d = new RegExp(X(d) + "([^]*?)" + X(d), "gm"),
					E = (w = w.replace(d, "")).split("\r"),
					d = w.split(`
`),
					w = 1 < d.length && d[0].length < E[0].length;
				if (E.length === 1 || w)
					return `
`;
				for (var A = 0, v = 0; v < E.length; v++)
					E[v][0] ===
						`
` && A++;
				return A >= E.length / 2
					? `\r
`
					: "\r";
			}));
	}
	function X(t) {
		return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	}
	function ne(t) {
		var e = (t = t || {}).delimiter,
			i = t.newline,
			s = t.comments,
			r = t.step,
			_ = t.preview,
			L = t.fastMode,
			U = null,
			N = !1,
			y = t.quoteChar == null ? '"' : t.quoteChar,
			M = y;
		if (
			(t.escapeChar !== void 0 && (M = t.escapeChar),
			(typeof e != "string" || e === "" || -1 < o.BAD_DELIMITERS.indexOf(e)) && (e = ","),
			s === e)
		)
			throw new Error("Comment character same as delimiter");
		(s === !0 ? (s = "#") : (typeof s != "string" || -1 < o.BAD_DELIMITERS.indexOf(s)) && (s = !1),
			i !==
				`
` &&
				i !== "\r" &&
				i !==
					`\r
` &&
				(i = `
`));
		var a = 0,
			F = !1;
		((this.parse = function (h, l, n) {
			if (typeof h != "string") throw new Error("Input must be a string");
			var T = h.length,
				k = e.length,
				S = i.length,
				q = s.length,
				p = R(r),
				f = [],
				E = [],
				d = [],
				w = (a = 0);
			if (!h) return x();
			if (L || (L !== !1 && h.indexOf(y) === -1)) {
				for (var A = h.split(i), v = 0; v < A.length; v++) {
					if (((d = A[v]), (a += d.length), v !== A.length - 1)) a += i.length;
					else if (n) return x();
					if (!s || d.substring(0, q) !== s) {
						if (p) {
							if (((f = []), O(d.split(e)), K(), F)) return x();
						} else O(d.split(e));
						if (_ && _ <= v) return ((f = f.slice(0, _)), x(!0));
					}
				}
				return x();
			}
			for (
				var g = h.indexOf(e, a),
					u = h.indexOf(i, a),
					D = new RegExp(X(M) + X(y), "g"),
					m = h.indexOf(y, a);
				;
			)
				if (h[a] === y)
					for (m = a, a++; ;) {
						if ((m = h.indexOf(y, m + 1)) === -1)
							return (
								n ||
									E.push({
										type: "Quotes",
										code: "MissingQuotes",
										message: "Quoted field unterminated",
										row: f.length,
										index: a,
									}),
								B()
							);
						if (m === T - 1) return B(h.substring(a, m).replace(D, y));
						if (y === M && h[m + 1] === M) m++;
						else if (y === M || m === 0 || h[m - 1] !== M) {
							g !== -1 && g < m + 1 && (g = h.indexOf(e, m + 1));
							var b = Z(
								(u = u !== -1 && u < m + 1 ? h.indexOf(i, m + 1) : u) === -1 ? g : Math.min(g, u),
							);
							if (h.substr(m + 1 + b, k) === e) {
								(d.push(h.substring(a, m).replace(D, y)),
									h[(a = m + 1 + b + k)] !== y && (m = h.indexOf(y, a)),
									g !== -1 && g < a && (g = h.indexOf(e, a)),
									u !== -1 && u < a && (u = h.indexOf(i, a)));
								break;
							}
							if (((b = Z(u)), h.substring(m + 1 + b, m + 1 + b + S) === i)) {
								if (
									(d.push(h.substring(a, m).replace(D, y)),
									V(m + 1 + b + S),
									g !== -1 && g < a && (g = h.indexOf(e, a)),
									(m = h.indexOf(y, a)),
									p && (K(), F))
								)
									return x();
								if (_ && f.length >= _) return x(!0);
								break;
							}
							(E.push({
								type: "Quotes",
								code: "InvalidQuotes",
								message: "Trailing quote on quoted field is malformed",
								row: f.length,
								index: a,
							}),
								m++);
						}
					}
				else if (s && d.length === 0 && h.substring(a, a + q) === s) {
					if (u === -1) return x();
					((a = u + S), (u = h.indexOf(i, a)), g !== -1 && g < a && (g = h.indexOf(e, a)));
				} else if (g !== -1 && (g < u || u === -1))
					(d.push(h.substring(a, g)), (a = g + k), (g = h.indexOf(e, a)));
				else {
					if (u === -1) break;
					if ((d.push(h.substring(a, u)), V(u + S), p && (K(), F))) return x();
					if (_ && f.length >= _) return x(!0);
				}
			return B();
			function O(C) {
				(f.push(C), (w = a));
			}
			function Z(C) {
				var j = 0;
				return (j = C !== -1 && (C = h.substring(m + 1, C)) && C.trimStart() === "" ? C.length : j);
			}
			function B(C) {
				return (
					n || (C === void 0 && (C = h.substring(a)), d.push(C), (a = T), O(d), p && K()), x()
				);
			}
			function V(C) {
				((a = C), O(d), (d = []), (u = h.indexOf(i, a)));
			}
			function x(C) {
				if (t.header && !l && f.length && !N) {
					var j = f[0],
						$ = Object.create(null),
						ae = new Set(j);
					let pe = !1;
					for (let G = 0; G < j.length; G++) {
						let W = de(j[G]);
						if ($[(W = R(t.transformHeader) ? t.transformHeader(W, G) : W)]) {
							let ee,
								oe = $[W];
							for (; (ee = W + "_" + oe), oe++, ae.has(ee););
							(ae.add(ee),
								(j[G] = ee),
								($[W] = oe),
								(pe = !0),
								((U = U === null ? {} : U)[ee] = W));
						} else (($[W] = 1), (j[G] = W));
						ae.add(W);
					}
					(pe && console.warn("Duplicate headers found and renamed."), (N = !0));
				}
				return {
					data: f,
					errors: E,
					meta: {
						delimiter: e,
						linebreak: i,
						aborted: F,
						truncated: !!C,
						cursor: w + (l || 0),
						renamedHeaders: U,
					},
				};
			}
			function K() {
				(r(x()), (f = []), (E = []));
			}
		}),
			(this.abort = function () {
				F = !0;
			}),
			(this.getCharIndex = function () {
				return a;
			}));
	}
	function ye(t) {
		var e = t.data,
			i = P[e.workerId],
			s = !1;
		if (e.error) i.userError(e.error, e.file);
		else if (e.results && e.results.data) {
			var r = {
				abort: function () {
					((s = !0), fe(e.workerId, { data: [], errors: [], meta: { aborted: !0 } }));
				},
				pause: ce,
				resume: ce,
			};
			if (R(i.userStep)) {
				for (
					var _ = 0;
					_ < e.results.data.length &&
					(i.userStep(
						{ data: e.results.data[_], errors: e.results.errors, meta: e.results.meta },
						r,
					),
					!s);
					_++
				);
				delete e.results;
			} else R(i.userChunk) && (i.userChunk(e.results, r, e.file), delete e.results);
		}
		e.finished && !s && fe(e.workerId, e.results);
	}
	function fe(t, e) {
		var i = P[t];
		(R(i.userComplete) && i.userComplete(e), i.terminate(), delete P[t]);
	}
	function ce() {
		throw new Error("Not implemented.");
	}
	function se(t) {
		if (typeof t != "object" || t === null) return t;
		var e,
			i = Array.isArray(t) ? [] : {};
		for (e in t) i[e] = se(t[e]);
		return i;
	}
	function Q(t, e) {
		return function () {
			t.apply(e, arguments);
		};
	}
	function R(t) {
		return typeof t == "function";
	}
	return (
		(o.parse = function (t, e) {
			var i = (e = e || {}).dynamicTyping || !1;
			if (
				(R(i) && ((e.dynamicTypingFunction = i), (i = {})),
				(e.dynamicTyping = i),
				(e.transform = !!R(e.transform) && e.transform),
				e.downloadTimeout !== void 0)
			) {
				var i = parseInt(e.downloadTimeout);
				if (isNaN(i))
					throw new Error(
						"Config downloadTimeout value (" +
							e.downloadTimeout +
							") not parsable by parseInt(val).",
					);
				e.downloadTimeout = i;
			}
			if (!e.worker || !o.WORKERS_SUPPORTED)
				return (
					(i = null),
					o.NODE_STREAM_INPUT,
					typeof t == "string"
						? ((t = de(t)), (i = new (e.download ? te : Y)(e)))
						: t.readable === !0 && R(t.read) && R(t.on)
							? (i = new re(e))
							: ((c.File && t instanceof File) || t instanceof Object) && (i = new ie(e)),
					i.stream(t)
				);
			(((i = (() => {
				var s;
				return (
					!!o.WORKERS_SUPPORTED &&
					((s = (() => {
						var r = c.URL || c.webkitURL || null,
							_ = I.toString();
						return (
							o.BLOB_URL ||
							(o.BLOB_URL = r.createObjectURL(
								new Blob(
									[
										"var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ",
										"(",
										_,
										")();",
									],
									{ type: "text/javascript" },
								),
							))
						);
					})()),
					((s = new c.Worker(s)).onmessage = ye),
					(s.id = me++),
					(P[s.id] = s))
				);
			})()).userStep = e.step),
				(i.userChunk = e.chunk),
				(i.userComplete = e.complete),
				(i.userError = e.error),
				(e.step = R(e.step)),
				(e.chunk = R(e.chunk)),
				(e.complete = R(e.complete)),
				(e.error = R(e.error)),
				delete e.worker,
				i.postMessage({ input: t, config: e, workerId: i.id }));
		}),
		(o.unparse = function (t, e) {
			var i = !1,
				s = !0,
				r = ",",
				_ = `\r
`,
				L = '"',
				U = L + L,
				N = !1,
				y = null,
				M = !1,
				a =
					((() => {
						if (typeof e == "object") {
							if (
								(typeof e.delimiter != "string" ||
									o.BAD_DELIMITERS.filter(function (l) {
										return e.delimiter.indexOf(l) !== -1;
									}).length ||
									(r = e.delimiter),
								(typeof e.quotes != "boolean" &&
									typeof e.quotes != "function" &&
									!Array.isArray(e.quotes)) ||
									(i = e.quotes),
								(typeof e.skipEmptyLines != "boolean" && typeof e.skipEmptyLines != "string") ||
									(N = e.skipEmptyLines),
								typeof e.newline == "string" && (_ = e.newline),
								typeof e.quoteChar == "string" && ((L = e.quoteChar), (U = L + L)),
								typeof e.header == "boolean" && (s = e.header),
								Array.isArray(e.columns))
							) {
								if (e.columns.length === 0) throw new Error("Option columns is empty");
								y = e.columns;
							}
							(e.escapeChar !== void 0 && (U = e.escapeChar + L),
								e.escapeFormulae instanceof RegExp
									? (M = e.escapeFormulae)
									: typeof e.escapeFormulae == "boolean" &&
										e.escapeFormulae &&
										(M = /^[=+\-@\t\r].*$/));
						}
					})(),
					new RegExp(X(L), "g"));
			if ((typeof t == "string" && (t = JSON.parse(t)), Array.isArray(t))) {
				if (!t.length) return F(y, t, N);
				if (Array.isArray(t[0])) return F(null, t, N);
				if (typeof t[0] == "object") return F(y || Object.keys(t[0]), t, N);
			} else if (typeof t == "object")
				return (
					typeof t.data == "string" && (t.data = JSON.parse(t.data)),
					Array.isArray(t.data) &&
						(t.fields || (t.fields = (t.meta && t.meta.fields) || y),
						t.fields ||
							(t.fields = Array.isArray(t.data[0])
								? t.fields
								: typeof t.data[0] == "object"
									? Object.keys(t.data[0])
									: []),
						Array.isArray(t.data[0]) || typeof t.data[0] == "object" || (t.data = [t.data])),
					F(t.fields || [], t.data || [], N)
				);
			throw new Error("Unable to serialize unrecognized input");
			function F(l, n, T) {
				var k = "",
					S =
						(typeof l == "string" && (l = JSON.parse(l)),
						typeof n == "string" && (n = JSON.parse(n)),
						Array.isArray(l) && 0 < l.length),
					q = !Array.isArray(n[0]);
				if (S && s) {
					for (var p = 0; p < l.length; p++) (0 < p && (k += r), (k += h(l[p], p)));
					0 < n.length && (k += _);
				}
				for (var f = 0; f < n.length; f++) {
					var E = (S ? l : n[f]).length,
						d = !1,
						w = S ? Object.keys(n[f]).length === 0 : n[f].length === 0;
					if (
						(T &&
							!S &&
							(d =
								T === "greedy"
									? n[f].join("").trim() === ""
									: n[f].length === 1 && (n[f][0] == null || n[f][0].length === 0)),
						T === "greedy" && S)
					) {
						for (var A = [], v = 0; v < E; v++) {
							var g = q ? l[v] : v;
							A.push(n[f][g]);
						}
						d = A.join("").trim() === "";
					}
					if (!d) {
						for (var u = 0; u < E; u++) {
							0 < u && !w && (k += r);
							var D = S && q ? l[u] : u;
							k += h(n[f][D], u);
						}
						f < n.length - 1 && (!T || (0 < E && !w)) && (k += _);
					}
				}
				return k;
			}
			function h(l, n) {
				var T, k, S;
				return l == null
					? ""
					: l.constructor === Date
						? isNaN(l.getTime())
							? ""
							: l.toISOString()
						: ((S = !1),
							(T = l.toString()),
							M &&
								typeof l != "number" &&
								typeof l != "bigint" &&
								typeof l != "boolean" &&
								M.test(T) &&
								((l = T = "'" + T), (S = !0)),
							(k = T.replace(a, U)),
							(S =
								S ||
								i === !0 ||
								(typeof i == "function" && i(l, n)) ||
								(Array.isArray(i) && i[n]) ||
								((q, p) => {
									for (var f = 0; f < p.length; f++) if (-1 < q.indexOf(p[f])) return !0;
									return !1;
								})(k, o.BAD_DELIMITERS) ||
								-1 < k.indexOf(r) ||
								-1 < T.indexOf(L) ||
								k.charAt(0) === " " ||
								k.charAt(k.length - 1) === " ")
								? L + k + L
								: k);
			}
		}),
		(o.RECORD_SEP = ""),
		(o.UNIT_SEP = ""),
		(o.BYTE_ORDER_MARK = "\uFEFF"),
		(o.BAD_DELIMITERS = [
			"\r",
			`
`,
			'"',
			o.BYTE_ORDER_MARK,
		]),
		(o.WORKERS_SUPPORTED = !z && !!c.Worker),
		(o.NODE_STREAM_INPUT = 1),
		(o.LocalChunkSize = 10485760),
		(o.RemoteChunkSize = 5242880),
		(o.DefaultDelimiter = ","),
		(o.Parser = ne),
		(o.ParserHandle = le),
		(o.NetworkStreamer = te),
		(o.FileStreamer = ie),
		(o.StringStreamer = Y),
		(o.ReadableStreamStreamer = re),
		J &&
			(c.onmessage = function (t) {
				((t = t.data),
					o.WORKER_ID === void 0 && t && (o.WORKER_ID = t.workerId),
					typeof t.input == "string"
						? c.postMessage({
								workerId: o.WORKER_ID,
								results: o.parse(t.input, t.config),
								finished: !0,
							})
						: ((c.File && t.input instanceof File) || t.input instanceof Object) &&
							(t = o.parse(t.input, t.config)) &&
							c.postMessage({ workerId: o.WORKER_ID, results: t, finished: !0 }));
			}),
		((te.prototype = Object.create(H.prototype)).constructor = te),
		((ie.prototype = Object.create(H.prototype)).constructor = ie),
		((Y.prototype = Object.create(Y.prototype)).constructor = Y),
		((re.prototype = Object.create(H.prototype)).constructor = re),
		o
	);
});
/** @line 7 */
(function e() {
	var t = "u" > typeof self ? self : "u" > typeof window ? window : void 0 !== t ? t : {},
		i = !t.document && !!t.postMessage,
		r = t.IS_PAPA_WORKER || !1,
		n = {},
		s = 0,
		a = {};
	function o(e) {
		return 65279 === e.charCodeAt(0) ? e.slice(1) : e;
	}
	function h(e) {
		((this._handle = null),
			(this._finished = !1),
			(this._completed = !1),
			(this._halted = !1),
			(this._input = null),
			(this._baseIndex = 0),
			(this._partialLine = ""),
			(this._rowCount = 0),
			(this._start = 0),
			(this._nextChunk = null),
			(this.isFirstChunk = !0),
			(this._completeResults = { data: [], errors: [], meta: {} }),
			function (e) {
				var t = k(e);
				((t.chunkSize = parseInt(t.chunkSize)),
					e.step || e.chunk || (t.chunkSize = null),
					(this._handle = new c(t)),
					((this._handle.streamer = this)._config = t));
			}.call(this, e),
			(this.parseChunk = function (e, i) {
				var n = parseInt(this._config.skipFirstNLines) || 0;
				if (this.isFirstChunk && 0 < n) {
					let t = this._config.newline;
					(t || ((s = this._config.quoteChar || '"'), (t = this._handle.guessLineEndings(e, s))),
						(e = [...e.split(t).slice(n)].join(t)));
				}
				(this.isFirstChunk &&
					w(this._config.beforeFirstChunk) &&
					void 0 !== (s = this._config.beforeFirstChunk(e)) &&
					(e = s),
					(this.isFirstChunk = !1),
					(this._halted = !1));
				var n = this._partialLine + e,
					s = ((this._partialLine = ""), this._handle.parse(n, this._baseIndex, !this._finished));
				if (!this._handle.paused() && !this._handle.aborted()) {
					if (
						((e = s.meta.cursor),
						this._finished ||
							((this._partialLine = n.substring(e - this._baseIndex)), (this._baseIndex = e)),
						s && s.data && (this._rowCount += s.data.length),
						(n =
							this._finished || (this._config.preview && this._rowCount >= this._config.preview)),
						r)
					)
						t.postMessage({ results: s, workerId: a.WORKER_ID, finished: n });
					else if (w(this._config.chunk) && !i) {
						if (
							(this._config.chunk(s, this._handle), this._handle.paused() || this._handle.aborted())
						)
							return void (this._halted = !0);
						this._completeResults = s = void 0;
					}
					return (
						this._config.step ||
							this._config.chunk ||
							((this._completeResults.data = this._completeResults.data.concat(s.data)),
							(this._completeResults.errors = this._completeResults.errors.concat(s.errors)),
							(this._completeResults.meta = s.meta)),
						this._completed ||
							!n ||
							!w(this._config.complete) ||
							(s && s.meta.aborted) ||
							(this._config.complete(this._completeResults, this._input), (this._completed = !0)),
						n || (s && s.meta.paused) || this._nextChunk(),
						s
					);
				}
				this._halted = !0;
			}),
			(this._sendError = function (e) {
				w(this._config.error)
					? this._config.error(e)
					: r &&
						this._config.error &&
						t.postMessage({ workerId: a.WORKER_ID, error: e, finished: !1 });
			}));
	}
	function u(e) {
		var t;
		((e = e || {}).chunkSize || (e.chunkSize = a.RemoteChunkSize),
			h.call(this, e),
			(this._nextChunk = i
				? function () {
						(this._readChunk(), this._chunkLoaded());
					}
				: function () {
						this._readChunk();
					}),
			(this.stream = function (e) {
				((this._input = e), this._nextChunk());
			}),
			(this._readChunk = function () {
				if (this._finished) this._chunkLoaded();
				else {
					if (
						((t = new XMLHttpRequest()),
						this._config.withCredentials && (t.withCredentials = this._config.withCredentials),
						i || ((t.onload = b(this._chunkLoaded, this)), (t.onerror = b(this._chunkError, this))),
						(t.ontimeout = b(this._chunkTimeout, this)),
						t.open(this._config.downloadRequestBody ? "POST" : "GET", this._input, !i),
						this._config.downloadTimeout && !i && (t.timeout = this._config.downloadTimeout),
						this._config.downloadRequestHeaders)
					) {
						var e,
							r,
							n = this._config.downloadRequestHeaders;
						for (r in n) t.setRequestHeader(r, n[r]);
					}
					this._config.chunkSize &&
						((e = this._start + this._config.chunkSize - 1),
						t.setRequestHeader("Range", "bytes=" + this._start + "-" + e));
					try {
						t.send(this._config.downloadRequestBody);
					} catch (e) {
						this._chunkError(e.message);
					}
					i && 0 === t.status && this._chunkError();
				}
			}),
			(this._chunkLoaded = function () {
				let e;
				4 === t.readyState &&
					(t.status < 200 || 400 <= t.status
						? this._chunkError()
						: ((this._start += this._config.chunkSize || t.responseText.length),
							(this._finished =
								!this._config.chunkSize ||
								this._start >=
									(null !== (e = (e = t).getResponseHeader("Content-Range"))
										? parseInt(e.substring(e.lastIndexOf("/") + 1))
										: -1)),
							this.parseChunk(t.responseText)));
			}),
			(this._chunkError = function (e) {
				((e = t.statusText || e), this._sendError(Error(e)));
			}),
			(this._chunkTimeout = function () {
				this._chunkError("Request timed out after " + this._config.downloadTimeout + "ms");
			}));
	}
	function d(e) {
		((e = e || {}).chunkSize || (e.chunkSize = a.LocalChunkSize), h.call(this, e));
		var t,
			i,
			r = "u" > typeof FileReader;
		((this.stream = function (e) {
			((this._input = e),
				(i = e.slice || e.webkitSlice || e.mozSlice),
				r
					? (((t = new FileReader()).onload = b(this._chunkLoaded, this)),
						(t.onerror = b(this._chunkError, this)))
					: (t = new FileReaderSync()),
				this._nextChunk());
		}),
			(this._nextChunk = function () {
				this._finished ||
					(this._config.preview && !(this._rowCount < this._config.preview)) ||
					this._readChunk();
			}),
			(this._readChunk = function () {
				var e = this._input,
					n =
						(this._config.chunkSize &&
							((n = Math.min(this._start + this._config.chunkSize, this._input.size)),
							(e = i.call(e, this._start, n))),
						t.readAsText(e, this._config.encoding));
				r || this._chunkLoaded({ target: { result: n } });
			}),
			(this._chunkLoaded = function (e) {
				((this._start += this._config.chunkSize),
					(this._finished = !this._config.chunkSize || this._start >= this._input.size),
					this.parseChunk(e.target.result));
			}),
			(this._chunkError = function () {
				this._sendError(t.error);
			}));
	}
	function l(e) {
		var t;
		(h.call(this, (e = e || {})),
			(this.stream = function (e) {
				return ((t = e), this._nextChunk());
			}),
			(this._nextChunk = function () {
				var e, i;
				if (!this._finished)
					return (
						(t = (e = this._config.chunkSize)
							? ((i = t.substring(0, e)), t.substring(e))
							: ((i = t), "")),
						(this._finished = !t),
						this.parseChunk(i)
					);
			}));
	}
	function f(e) {
		h.call(this, (e = e || {}));
		var t = [],
			i = !0,
			r = !1;
		((this.pause = function () {
			(h.prototype.pause.apply(this, arguments), this._input.pause());
		}),
			(this.resume = function () {
				(h.prototype.resume.apply(this, arguments), this._input.resume());
			}),
			(this.stream = function (e) {
				((this._input = e),
					this._input.on("data", this._streamData),
					this._input.on("end", this._streamEnd),
					this._input.on("error", this._streamError));
			}),
			(this._checkIsFinished = function () {
				r && 1 === t.length && (this._finished = !0);
			}),
			(this._nextChunk = function () {
				(this._checkIsFinished(), t.length ? this.parseChunk(t.shift()) : (i = !0));
			}),
			(this._streamData = b(function (e) {
				try {
					(t.push("string" == typeof e ? e : e.toString(this._config.encoding)),
						i && ((i = !1), this._checkIsFinished(), this.parseChunk(t.shift())));
				} catch (e) {
					this._streamError(e);
				}
			}, this)),
			(this._streamError = b(function (e) {
				(this._streamCleanUp(), this._sendError(e));
			}, this)),
			(this._streamEnd = b(function () {
				(this._streamCleanUp(), (r = !0), this._streamData(""));
			}, this)),
			(this._streamCleanUp = b(function () {
				(this._input.removeListener("data", this._streamData),
					this._input.removeListener("end", this._streamEnd),
					this._input.removeListener("error", this._streamError));
			}, this)));
	}
	function c(e) {
		var t,
			i,
			r,
			n,
			s = /^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,
			o =
				/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,
			h = this,
			u = 0,
			d = 0,
			l = !1,
			f = !1,
			c = [],
			g = { data: [], errors: [], meta: {} };
		function m(t) {
			return "greedy" === e.skipEmptyLines
				? "" === t.join("").trim()
				: 1 === t.length && 0 === t[0].length;
		}
		function y() {
			if (
				(g &&
					r &&
					(E(
						"Delimiter",
						"UndetectableDelimiter",
						"Unable to auto-detect delimiting character; defaulted to '" + a.DefaultDelimiter + "'",
					),
					(r = !1)),
				e.skipEmptyLines &&
					(g.data = g.data.filter(function (e) {
						return !m(e);
					})),
				b())
			) {
				let e = function (e) {
					c.push(e);
				};
				if (g)
					if (Array.isArray(g.data[0])) {
						for (var t, i = 0; b() && i < g.data.length; i++) g.data[i].forEach(e);
						g.data.splice(0, 1);
					} else g.data.forEach(e);
			}
			function n(t, i) {
				for (var r = e.header ? {} : [], n = 0; n < t.length; n++) {
					var a,
						h,
						u = n,
						l = t[n],
						l =
							((a = u = e.header ? (n >= c.length ? "__parsed_extra" : c[n]) : u),
							(h = l = e.transform ? e.transform(l, u) : l),
							(e.dynamicTypingFunction &&
								void 0 === e.dynamicTyping[a] &&
								(e.dynamicTyping[a] = e.dynamicTypingFunction(a)),
							!0 === (e.dynamicTyping[a] || e.dynamicTyping))
								? "true" === h ||
									"TRUE" === h ||
									("false" !== h &&
										"FALSE" !== h &&
										(((e) => {
											if (
												s.test(e) &&
												-0x20000000000000 < (e = parseFloat(e)) &&
												e < 0x20000000000000
											)
												return 1;
										})(h)
											? parseFloat(h)
											: o.test(h)
												? new Date(h)
												: "" === h
													? null
													: h))
								: h);
					"__parsed_extra" === u ? ((r[u] = r[u] || []), r[u].push(l)) : (r[u] = l);
				}
				return (
					e.header &&
						(n > c.length
							? E(
									"FieldMismatch",
									"TooManyFields",
									"Too many fields: expected " + c.length + " fields but parsed " + n,
									d + i,
								)
							: n < c.length &&
								E(
									"FieldMismatch",
									"TooFewFields",
									"Too few fields: expected " + c.length + " fields but parsed " + n,
									d + i,
								)),
					r
				);
			}
			g &&
				(e.header || e.dynamicTyping || e.transform) &&
				((t = 1),
				!g.data.length || Array.isArray(g.data[0])
					? ((g.data = g.data.map(n)), (t = g.data.length))
					: (g.data = n(g.data, 0)),
				e.header && g.meta && (g.meta.fields = c),
				(d += t));
		}
		function b() {
			return e.header && 0 === c.length;
		}
		function E(e, t, i, r) {
			((e = { type: e, code: t, message: i }), void 0 !== r && (e.row = r), g.errors.push(e));
		}
		(w(e.step) &&
			((n = e.step),
			(e.step = function (t) {
				((g = t),
					b()
						? y()
						: (y(),
							0 !== g.data.length &&
								((u += t.data.length),
								e.preview && u > e.preview ? i.abort() : ((g.data = g.data[0]), n(g, h)))));
			})),
			(this.parse = function (n, s, o) {
				var h = e.quoteChar || '"',
					h =
						(e.newline || (e.newline = this.guessLineEndings(n, h)),
						(r = !1),
						e.delimiter
							? w(e.delimiter) && ((e.delimiter = e.delimiter(n)), (g.meta.delimiter = e.delimiter))
							: ((h = ((t, i, r, n, s) => {
									var o, h, u, d;
									s = s || [",", "	", "|", ";", a.RECORD_SEP, a.UNIT_SEP];
									for (var l = 0; l < s.length; l++) {
										for (
											var f,
												c = s[l],
												p = 0,
												g = 0,
												y = 0,
												k =
													((u = void 0),
													new _({ comments: n, delimiter: c, newline: i, preview: 10 }).parse(t)),
												b = 0;
											b < k.data.length;
											b++
										)
											r && m(k.data[b])
												? y++
												: ((g += f = k.data[b].length),
													void 0 === u ? (u = f) : 0 < f && ((p += Math.abs(f - u)), (u = f)));
										(0 < k.data.length && (g /= k.data.length - y),
											1.99 < g &&
												(void 0 === h || p < h || (p === h && d < g)) &&
												((h = p), (o = c), (d = g)));
									}
									return { successful: !!(e.delimiter = o), bestDelimiter: o };
								})(n, e.newline, e.skipEmptyLines, e.comments, e.delimitersToGuess)).successful
									? (e.delimiter = h.bestDelimiter)
									: ((r = !0), (e.delimiter = a.DefaultDelimiter)),
								(g.meta.delimiter = e.delimiter)),
						k(e));
				return (
					(h.header = b()),
					e.preview && e.header && h.preview++,
					(t = n),
					(g = (i = new _(h)).parse(t, s, o)),
					y(),
					l ? { meta: { paused: !0 } } : g || { meta: { paused: !1 } }
				);
			}),
			(this.paused = function () {
				return l;
			}),
			(this.pause = function () {
				((l = !0), i.abort(), (t = w(e.chunk) ? "" : t.substring(i.getCharIndex())));
			}),
			(this.resume = function () {
				h.streamer._halted ? ((l = !1), h.streamer.parseChunk(t, !0)) : setTimeout(h.resume, 3);
			}),
			(this.aborted = function () {
				return f;
			}),
			(this.abort = function () {
				((f = !0), i.abort(), (g.meta.aborted = !0), w(e.complete) && e.complete(g), (t = ""));
			}),
			(this.guessLineEndings = function (e, t) {
				e = e.substring(0, 1048576);
				var t = RegExp(p(t) + "([^]*?)" + p(t), "gm"),
					i = (e = e.replace(t, "")).split("\r"),
					t = e.split("\n"),
					e = 1 < t.length && t[0].length < i[0].length;
				if (1 === i.length || e) return "\n";
				for (var r = 0, n = 0; n < i.length; n++) "\n" === i[n][0] && r++;
				return r >= i.length / 2 ? "\r\n" : "\r";
			}));
	}
	function p(e) {
		return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	}
	function _(e) {
		var t = (e = e || {}).delimiter,
			i = e.newline,
			r = e.comments,
			n = e.step,
			s = e.preview,
			h = e.fastMode,
			u = null,
			d = !1,
			l = null == e.quoteChar ? '"' : e.quoteChar,
			f = l;
		if (
			(void 0 !== e.escapeChar && (f = e.escapeChar),
			("string" != typeof t || "" === t || -1 < a.BAD_DELIMITERS.indexOf(t)) && (t = ","),
			r === t)
		)
			throw Error("Comment character same as delimiter");
		(!0 === r ? (r = "#") : ("string" != typeof r || -1 < a.BAD_DELIMITERS.indexOf(r)) && (r = !1),
			"\n" !== i && "\r" !== i && "\r\n" !== i && (i = "\n"));
		var c = 0,
			_ = !1;
		((this.parse = function (a, g, m) {
			if ("string" != typeof a) throw Error("Input must be a string");
			var y = a.length,
				k = t.length,
				b = i.length,
				E = r.length,
				v = w(n),
				R = [],
				O = [],
				C = [],
				S = (c = 0);
			if (!a) return q();
			if (h || (!1 !== h && -1 === a.indexOf(l))) {
				for (var x = a.split(i), T = 0; T < x.length; T++) {
					if (((C = x[T]), (c += C.length), T !== x.length - 1)) c += i.length;
					else if (m) break;
					if (!r || C.substring(0, E) !== r) {
						if (v) {
							if (((R = []), j(C.split(t)), U(), _)) return q();
						} else j(C.split(t));
						if (s && s <= T) return ((R = R.slice(0, s)), q(!0));
					}
				}
				return q();
			}
			for (
				var I = a.indexOf(t, c),
					A = a.indexOf(i, c),
					D = RegExp(p(f) + p(l), "g"),
					L = a.indexOf(l, c);
				;
			)
				if (a[c] === l)
					for (L = c, c++; ;) {
						if (-1 === (L = a.indexOf(l, L + 1)))
							return (
								m ||
									O.push({
										type: "Quotes",
										code: "MissingQuotes",
										message: "Quoted field unterminated",
										row: R.length,
										index: c,
									}),
								M()
							);
						if (L === y - 1) return M(a.substring(c, L).replace(D, l));
						if (l === f && a[L + 1] === f) L++;
						else if (l === f || 0 === L || a[L - 1] !== f) {
							-1 !== I && I < L + 1 && (I = a.indexOf(t, L + 1));
							var F = z(
								-1 === (A = -1 !== A && A < L + 1 ? a.indexOf(i, L + 1) : A) ? I : Math.min(I, A),
							);
							if (a.substr(L + 1 + F, k) === t) {
								(C.push(a.substring(c, L).replace(D, l)),
									a[(c = L + 1 + F + k)] !== l && (L = a.indexOf(l, c)),
									-1 !== I && I < c && (I = a.indexOf(t, c)),
									-1 !== A && A < c && (A = a.indexOf(i, c)));
								break;
							}
							if (((F = z(A)), a.substring(L + 1 + F, L + 1 + F + b) === i)) {
								if (
									(C.push(a.substring(c, L).replace(D, l)),
									P(L + 1 + F + b),
									-1 !== I && I < c && (I = a.indexOf(t, c)),
									(L = a.indexOf(l, c)),
									v && (U(), _))
								)
									return q();
								if (s && R.length >= s) return q(!0);
								break;
							}
							(O.push({
								type: "Quotes",
								code: "InvalidQuotes",
								message: "Trailing quote on quoted field is malformed",
								row: R.length,
								index: c,
							}),
								L++);
						}
					}
				else if (r && 0 === C.length && a.substring(c, c + E) === r) {
					if (-1 === A) return q();
					((c = A + b), (A = a.indexOf(i, c)), -1 !== I && I < c && (I = a.indexOf(t, c)));
				} else if (-1 !== I && (I < A || -1 === A))
					(C.push(a.substring(c, I)), (c = I + k), (I = a.indexOf(t, c)));
				else {
					if (-1 === A) break;
					if ((C.push(a.substring(c, A)), P(A + b), v && (U(), _))) return q();
					if (s && R.length >= s) return q(!0);
				}
			return M();
			function j(e) {
				(R.push(e), (S = c));
			}
			function z(e) {
				return -1 !== e && (e = a.substring(L + 1, e)) && "" === e.trimStart() ? e.length : 0;
			}
			function M(e) {
				return (
					m || (void 0 === e && (e = a.substring(c)), C.push(e), (c = y), j(C), v && U()), q()
				);
			}
			function P(e) {
				((c = e), j(C), (C = []), (A = a.indexOf(i, c)));
			}
			function q(r) {
				if (e.header && !g && R.length && !d) {
					var n = R[0],
						s = Object.create(null),
						a = new Set(n);
					let t = !1;
					for (let i = 0; i < n.length; i++) {
						let r = o(n[i]);
						if (s[(r = w(e.transformHeader) ? e.transformHeader(r, i) : r)]) {
							let e,
								o = s[r];
							for (; (e = r + "_" + o), o++, a.has(e););
							(a.add(e), (n[i] = e), (s[r] = o), (t = !0), ((u = null === u ? {} : u)[e] = r));
						} else ((s[r] = 1), (n[i] = r));
						a.add(r);
					}
					(t && console.warn("Duplicate headers found and renamed."), (d = !0));
				}
				return {
					data: R,
					errors: O,
					meta: {
						delimiter: t,
						linebreak: i,
						aborted: _,
						truncated: !!r,
						cursor: S + (g || 0),
						renamedHeaders: u,
					},
				};
			}
			function U() {
				(n(q()), (R = []), (O = []));
			}
		}),
			(this.abort = function () {
				_ = !0;
			}),
			(this.getCharIndex = function () {
				return c;
			}));
	}
	function g(e) {
		var t = e.data,
			i = n[t.workerId],
			r = !1;
		if (t.error) i.userError(t.error, t.file);
		else if (t.results && t.results.data) {
			var s = {
				abort: function () {
					((r = !0), m(t.workerId, { data: [], errors: [], meta: { aborted: !0 } }));
				},
				pause: y,
				resume: y,
			};
			if (w(i.userStep)) {
				for (
					var a = 0;
					a < t.results.data.length &&
					(i.userStep(
						{ data: t.results.data[a], errors: t.results.errors, meta: t.results.meta },
						s,
					),
					!r);
					a++
				);
				delete t.results;
			} else w(i.userChunk) && (i.userChunk(t.results, s, t.file), delete t.results);
		}
		t.finished && !r && m(t.workerId, t.results);
	}
	function m(e, t) {
		var i = n[e];
		(w(i.userComplete) && i.userComplete(t), i.terminate(), delete n[e]);
	}
	function y() {
		throw Error("Not implemented.");
	}
	function k(e) {
		if ("object" != typeof e || null === e) return e;
		var t,
			i = Array.isArray(e) ? [] : {};
		for (t in e) i[t] = k(e[t]);
		return i;
	}
	function b(e, t) {
		return function () {
			e.apply(t, arguments);
		};
	}
	function w(e) {
		return "function" == typeof e;
	}
	return (
		(a.parse = function (i, r) {
			var h,
				c,
				p,
				_ = (r = r || {}).dynamicTyping || !1;
			if (
				(w(_) && ((r.dynamicTypingFunction = _), (_ = {})),
				(r.dynamicTyping = _),
				(r.transform = !!w(r.transform) && r.transform),
				void 0 !== r.downloadTimeout)
			) {
				var _ = parseInt(r.downloadTimeout);
				if (isNaN(_))
					throw Error(
						"Config downloadTimeout value (" +
							r.downloadTimeout +
							") not parsable by parseInt(val).",
					);
				r.downloadTimeout = _;
			}
			if (!r.worker || !a.WORKERS_SUPPORTED)
				return (
					(_ = null),
					a.NODE_STREAM_INPUT,
					"string" == typeof i
						? ((i = o(i)), (_ = new (r.download ? u : l)(r)))
						: !0 === i.readable && w(i.read) && w(i.on)
							? (_ = new f(r))
							: ((t.File && i instanceof File) || i instanceof Object) && (_ = new d(r)),
					_.stream(i)
				);
			(((_ =
				!!a.WORKERS_SUPPORTED &&
				((c = t.URL || t.webkitURL || null),
				(p = e.toString()),
				(h =
					a.BLOB_URL ||
					(a.BLOB_URL = c.createObjectURL(
						new Blob(
							[
								"var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ",
								"(",
								p,
								")();",
							],
							{ type: "text/javascript" },
						),
					))),
				((h = new t.Worker(h)).onmessage = g),
				(h.id = s++),
				(n[h.id] = h))).userStep = r.step),
				(_.userChunk = r.chunk),
				(_.userComplete = r.complete),
				(_.userError = r.error),
				(r.step = w(r.step)),
				(r.chunk = w(r.chunk)),
				(r.complete = w(r.complete)),
				(r.error = w(r.error)),
				delete r.worker,
				_.postMessage({ input: i, config: r, workerId: _.id }));
		}),
		(a.unparse = function (e, t) {
			var i = !1,
				r = !0,
				n = ",",
				s = "\r\n",
				o = '"',
				h = o + o,
				u = !1,
				d = null,
				l = !1,
				f =
					((() => {
						if ("object" == typeof t) {
							if (
								("string" != typeof t.delimiter ||
									a.BAD_DELIMITERS.filter(function (e) {
										return -1 !== t.delimiter.indexOf(e);
									}).length ||
									(n = t.delimiter),
								("boolean" == typeof t.quotes ||
									"function" == typeof t.quotes ||
									Array.isArray(t.quotes)) &&
									(i = t.quotes),
								("boolean" != typeof t.skipEmptyLines && "string" != typeof t.skipEmptyLines) ||
									(u = t.skipEmptyLines),
								"string" == typeof t.newline && (s = t.newline),
								"string" == typeof t.quoteChar && (h = (o = t.quoteChar) + o),
								"boolean" == typeof t.header && (r = t.header),
								Array.isArray(t.columns))
							) {
								if (0 === t.columns.length) throw Error("Option columns is empty");
								d = t.columns;
							}
							(void 0 !== t.escapeChar && (h = t.escapeChar + o),
								t.escapeFormulae instanceof RegExp
									? (l = t.escapeFormulae)
									: "boolean" == typeof t.escapeFormulae &&
										t.escapeFormulae &&
										(l = /^[=+\-@\t\r].*$/));
						}
					})(),
					RegExp(p(o), "g"));
			if (("string" == typeof e && (e = JSON.parse(e)), Array.isArray(e))) {
				if (!e.length) return c(d, e, u);
				if (Array.isArray(e[0])) return c(null, e, u);
				if ("object" == typeof e[0]) return c(d || Object.keys(e[0]), e, u);
			} else if ("object" == typeof e)
				return (
					"string" == typeof e.data && (e.data = JSON.parse(e.data)),
					Array.isArray(e.data) &&
						(e.fields || (e.fields = (e.meta && e.meta.fields) || d),
						e.fields ||
							(e.fields = Array.isArray(e.data[0])
								? e.fields
								: "object" == typeof e.data[0]
									? Object.keys(e.data[0])
									: []),
						Array.isArray(e.data[0]) || "object" == typeof e.data[0] || (e.data = [e.data])),
					c(e.fields || [], e.data || [], u)
				);
			throw Error("Unable to serialize unrecognized input");
			function c(e, t, i) {
				var a = "",
					o =
						("string" == typeof e && (e = JSON.parse(e)),
						"string" == typeof t && (t = JSON.parse(t)),
						Array.isArray(e) && 0 < e.length),
					h = !Array.isArray(t[0]);
				if (o && r) {
					for (var u = 0; u < e.length; u++) (0 < u && (a += n), (a += _(e[u], u)));
					0 < t.length && (a += s);
				}
				for (var d = 0; d < t.length; d++) {
					var l = (o ? e : t[d]).length,
						f = !1,
						c = o ? 0 === Object.keys(t[d]).length : 0 === t[d].length;
					if (
						(i &&
							!o &&
							(f =
								"greedy" === i
									? "" === t[d].join("").trim()
									: 1 === t[d].length && (null == t[d][0] || 0 === t[d][0].length)),
						"greedy" === i && o)
					) {
						for (var p = [], g = 0; g < l; g++) {
							var m = h ? e[g] : g;
							p.push(t[d][m]);
						}
						f = "" === p.join("").trim();
					}
					if (!f) {
						for (var y = 0; y < l; y++) {
							0 < y && !c && (a += n);
							var k = o && h ? e[y] : y;
							a += _(t[d][k], y);
						}
						d < t.length - 1 && (!i || (0 < l && !c)) && (a += s);
					}
				}
				return a;
			}
			function _(e, t) {
				var r, s, u;
				return null == e
					? ""
					: e.constructor === Date
						? isNaN(e.getTime())
							? ""
							: e.toISOString()
						: ((u = !1),
							(r = e.toString()),
							l &&
								"number" != typeof e &&
								"bigint" != typeof e &&
								"boolean" != typeof e &&
								l.test(r) &&
								((e = r = "'" + r), (u = !0)),
							(s = r.replace(f, h)),
							(u =
								u ||
								!0 === i ||
								("function" == typeof i && i(e, t)) ||
								(Array.isArray(i) && i[t]) ||
								((e, t) => {
									for (var i = 0; i < t.length; i++) if (-1 < e.indexOf(t[i])) return !0;
									return !1;
								})(s, a.BAD_DELIMITERS) ||
								-1 < s.indexOf(n) ||
								-1 < r.indexOf(o) ||
								" " === s.charAt(0) ||
								" " === s.charAt(s.length - 1))
								? o + s + o
								: s);
			}
		}),
		(a.RECORD_SEP = "\x1e"),
		(a.UNIT_SEP = "\x1f"),
		(a.BYTE_ORDER_MARK = "\uFEFF"),
		(a.BAD_DELIMITERS = ["\r", "\n", '"', a.BYTE_ORDER_MARK]),
		(a.WORKERS_SUPPORTED = !i && !!t.Worker),
		(a.NODE_STREAM_INPUT = 1),
		(a.LocalChunkSize = 0xa00000),
		(a.RemoteChunkSize = 5242880),
		(a.DefaultDelimiter = ","),
		(a.Parser = _),
		(a.ParserHandle = c),
		(a.NetworkStreamer = u),
		(a.FileStreamer = d),
		(a.StringStreamer = l),
		(a.ReadableStreamStreamer = f),
		r &&
			(t.onmessage = function (e) {
				((e = e.data),
					void 0 === a.WORKER_ID && e && (a.WORKER_ID = e.workerId),
					"string" == typeof e.input
						? t.postMessage({
								workerId: a.WORKER_ID,
								results: a.parse(e.input, e.config),
								finished: !0,
							})
						: ((t.File && e.input instanceof File) || e.input instanceof Object) &&
							(e = a.parse(e.input, e.config)) &&
							t.postMessage({ workerId: a.WORKER_ID, results: e, finished: !0 }));
			}),
		((u.prototype = Object.create(h.prototype)).constructor = u),
		((d.prototype = Object.create(h.prototype)).constructor = d),
		((l.prototype = Object.create(l.prototype)).constructor = l),
		((f.prototype = Object.create(h.prototype)).constructor = f),
		a
	);
});
/** @line 7 */
(function E(e) {
	if ("object" != typeof e || null === e) return e;
	var t,
		i2 = Array.isArray(e) ? [] : {};
	for (t in e) i2[t] = E(e[t]);
	return i2;
});
/** @line 7 */
(function se(t) {
	if (typeof t != "object" || t === null) return t;
	var e,
		i = Array.isArray(t) ? [] : {};
	for (e in t) i[e] = se(t[e]);
	return i;
});
/** @line 7 */
(function _(e, t) {
	var i2 = o[e];
	(U(i2.userComplete) && i2.userComplete(t), i2.terminate(), delete o[e]);
});
/** @line 7 */
(function b(C) {
	var S = (C = C || {}).delimiter,
		O = C.newline,
		x2 = C.comments,
		T = C.step,
		I = C.preview,
		A = C.fastMode,
		D = null,
		L = false,
		F = null == C.quoteChar ? '"' : C.quoteChar,
		z = F;
	if (
		(void 0 !== C.escapeChar && (z = C.escapeChar),
		("string" != typeof S || "" === S || -1 < w.BAD_DELIMITERS.indexOf(S)) && (S = ","),
		x2 === S)
	)
		throw new Error("Comment character same as delimiter");
	(true === x2
		? (x2 = "#")
		: ("string" != typeof x2 || -1 < w.BAD_DELIMITERS.indexOf(x2)) && (x2 = false),
		"\n" !== O && "\r" !== O && "\r\n" !== O && (O = "\n"));
	var M = 0,
		j = false;
	((this.parse = function (i2, t, r2) {
		if ("string" != typeof i2) throw new Error("Input must be a string");
		var n2 = i2.length,
			e = S.length,
			s2 = O.length,
			a2 = x2.length,
			o2 = U(T),
			h2 = [],
			u2 = [],
			d2 = [],
			l2 = (M = 0);
		if (!i2) return v();
		if (A || (false !== A && -1 === i2.indexOf(F))) {
			for (var f2 = i2.split(O), c2 = 0; c2 < f2.length; c2++) {
				if (((d2 = f2[c2]), (M += d2.length), c2 !== f2.length - 1)) M += O.length;
				else if (r2) return v();
				if (!x2 || d2.substring(0, a2) !== x2) {
					if (o2) {
						if (((h2 = []), k(d2.split(S)), R(), j)) return v();
					} else k(d2.split(S));
					if (I && I <= c2) return ((h2 = h2.slice(0, I)), v(true));
				}
			}
			return v();
		}
		for (
			var p2 = i2.indexOf(S, M),
				_2 = i2.indexOf(O, M),
				g2 = new RegExp(P(z) + P(F), "g"),
				m2 = i2.indexOf(F, M);
			;
		)
			if (i2[M] === F)
				for (m2 = M, M++; ;) {
					if (-1 === (m2 = i2.indexOf(F, m2 + 1)))
						return (
							r2 ||
								u2.push({
									type: "Quotes",
									code: "MissingQuotes",
									message: "Quoted field unterminated",
									row: h2.length,
									index: M,
								}),
							b2()
						);
					if (m2 === n2 - 1) return b2(i2.substring(M, m2).replace(g2, F));
					if (F === z && i2[m2 + 1] === z) m2++;
					else if (F === z || 0 === m2 || i2[m2 - 1] !== z) {
						-1 !== p2 && p2 < m2 + 1 && (p2 = i2.indexOf(S, m2 + 1));
						var y = w2(
							-1 === (_2 = -1 !== _2 && _2 < m2 + 1 ? i2.indexOf(O, m2 + 1) : _2)
								? p2
								: Math.min(p2, _2),
						);
						if (i2.substr(m2 + 1 + y, e) === S) {
							(d2.push(i2.substring(M, m2).replace(g2, F)),
								i2[(M = m2 + 1 + y + e)] !== F && (m2 = i2.indexOf(F, M)),
								-1 !== p2 && p2 < M && (p2 = i2.indexOf(S, M)),
								-1 !== _2 && _2 < M && (_2 = i2.indexOf(O, M)));
							break;
						}
						y = w2(_2);
						if (i2.substring(m2 + 1 + y, m2 + 1 + y + s2) === O) {
							if (
								(d2.push(i2.substring(M, m2).replace(g2, F)),
								E2(m2 + 1 + y + s2),
								-1 !== p2 && p2 < M && (p2 = i2.indexOf(S, M)),
								(m2 = i2.indexOf(F, M)),
								o2 && (R(), j))
							)
								return v();
							if (I && h2.length >= I) return v(true);
							break;
						}
						(u2.push({
							type: "Quotes",
							code: "InvalidQuotes",
							message: "Trailing quote on quoted field is malformed",
							row: h2.length,
							index: M,
						}),
							m2++);
					}
				}
			else if (x2 && 0 === d2.length && i2.substring(M, M + a2) === x2) {
				if (-1 === _2) return v();
				((M = _2 + s2), (_2 = i2.indexOf(O, M)), -1 !== p2 && p2 < M && (p2 = i2.indexOf(S, M)));
			} else if (-1 !== p2 && (p2 < _2 || -1 === _2))
				(d2.push(i2.substring(M, p2)), (M = p2 + e), (p2 = i2.indexOf(S, M)));
			else {
				if (-1 === _2) break;
				if ((d2.push(i2.substring(M, _2)), E2(_2 + s2), o2 && (R(), j))) return v();
				if (I && h2.length >= I) return v(true);
			}
		return b2();
		function k(e2) {
			(h2.push(e2), (l2 = M));
		}
		function w2(e2) {
			var t2 = 0;
			return (t2 =
				-1 !== e2 && (e2 = i2.substring(m2 + 1, e2)) && "" === e2.trimStart() ? e2.length : t2);
		}
		function b2(e2) {
			return (
				r2 || (void 0 === e2 && (e2 = i2.substring(M)), d2.push(e2), (M = n2), k(d2), o2 && R()),
				v()
			);
		}
		function E2(e2) {
			((M = e2), k(d2), (d2 = []), (_2 = i2.indexOf(O, M)));
		}
		function v(e2) {
			if (C.header && !t && h2.length && !L) {
				var s3 = h2[0],
					a3 = /* @__PURE__ */ Object.create(null),
					o3 = new Set(s3);
				let n3 = false;
				for (let r3 = 0; r3 < s3.length; r3++) {
					let i3 = q(s3[r3]);
					if (a3[(i3 = U(C.transformHeader) ? C.transformHeader(i3, r3) : i3)]) {
						let e3,
							t2 = a3[i3];
						for (; (e3 = i3 + "_" + t2), t2++, o3.has(e3););
						(o3.add(e3),
							(s3[r3] = e3),
							(a3[i3] = t2),
							(n3 = true),
							((D = null === D ? {} : D)[e3] = i3));
					} else ((a3[i3] = 1), (s3[r3] = i3));
					o3.add(i3);
				}
				(n3 && console.warn("Duplicate headers found and renamed."), (L = true));
			}
			return {
				data: h2,
				errors: u2,
				meta: {
					delimiter: S,
					linebreak: O,
					aborted: j,
					truncated: !!e2,
					cursor: l2 + (t || 0),
					renamedHeaders: D,
				},
			};
		}
		function R() {
			(T(v()), (h2 = []), (u2 = []));
		}
	}),
		(this.abort = function () {
			j = true;
		}),
		(this.getCharIndex = function () {
			return M;
		}));
});
/** @line 7 */
(function ne(t) {
	var e = (t = t || {}).delimiter,
		i = t.newline,
		s = t.comments,
		r = t.step,
		_ = t.preview,
		L = t.fastMode,
		U = null,
		N = !1,
		y = t.quoteChar == null ? '"' : t.quoteChar,
		M = y;
	if (
		(t.escapeChar !== void 0 && (M = t.escapeChar),
		(typeof e != "string" || e === "" || -1 < o.BAD_DELIMITERS.indexOf(e)) && (e = ","),
		s === e)
	)
		throw new Error("Comment character same as delimiter");
	(s === !0 ? (s = "#") : (typeof s != "string" || -1 < o.BAD_DELIMITERS.indexOf(s)) && (s = !1),
		i !==
			`
` &&
			i !== "\r" &&
			i !==
				`\r
` &&
			(i = `
`));
	var a = 0,
		F = !1;
	((this.parse = function (h, l, n) {
		if (typeof h != "string") throw new Error("Input must be a string");
		var T = h.length,
			k = e.length,
			S = i.length,
			q = s.length,
			p = R(r),
			f = [],
			E = [],
			d = [],
			w = (a = 0);
		if (!h) return x();
		if (L || (L !== !1 && h.indexOf(y) === -1)) {
			for (var A = h.split(i), v = 0; v < A.length; v++) {
				if (((d = A[v]), (a += d.length), v !== A.length - 1)) a += i.length;
				else if (n) return x();
				if (!s || d.substring(0, q) !== s) {
					if (p) {
						if (((f = []), O(d.split(e)), K(), F)) return x();
					} else O(d.split(e));
					if (_ && _ <= v) return ((f = f.slice(0, _)), x(!0));
				}
			}
			return x();
		}
		for (
			var g = h.indexOf(e, a),
				u = h.indexOf(i, a),
				D = new RegExp(X(M) + X(y), "g"),
				m = h.indexOf(y, a);
			;
		)
			if (h[a] === y)
				for (m = a, a++; ;) {
					if ((m = h.indexOf(y, m + 1)) === -1)
						return (
							n ||
								E.push({
									type: "Quotes",
									code: "MissingQuotes",
									message: "Quoted field unterminated",
									row: f.length,
									index: a,
								}),
							B()
						);
					if (m === T - 1) return B(h.substring(a, m).replace(D, y));
					if (y === M && h[m + 1] === M) m++;
					else if (y === M || m === 0 || h[m - 1] !== M) {
						g !== -1 && g < m + 1 && (g = h.indexOf(e, m + 1));
						var b = Z(
							(u = u !== -1 && u < m + 1 ? h.indexOf(i, m + 1) : u) === -1 ? g : Math.min(g, u),
						);
						if (h.substr(m + 1 + b, k) === e) {
							(d.push(h.substring(a, m).replace(D, y)),
								h[(a = m + 1 + b + k)] !== y && (m = h.indexOf(y, a)),
								g !== -1 && g < a && (g = h.indexOf(e, a)),
								u !== -1 && u < a && (u = h.indexOf(i, a)));
							break;
						}
						if (((b = Z(u)), h.substring(m + 1 + b, m + 1 + b + S) === i)) {
							if (
								(d.push(h.substring(a, m).replace(D, y)),
								V(m + 1 + b + S),
								g !== -1 && g < a && (g = h.indexOf(e, a)),
								(m = h.indexOf(y, a)),
								p && (K(), F))
							)
								return x();
							if (_ && f.length >= _) return x(!0);
							break;
						}
						(E.push({
							type: "Quotes",
							code: "InvalidQuotes",
							message: "Trailing quote on quoted field is malformed",
							row: f.length,
							index: a,
						}),
							m++);
					}
				}
			else if (s && d.length === 0 && h.substring(a, a + q) === s) {
				if (u === -1) return x();
				((a = u + S), (u = h.indexOf(i, a)), g !== -1 && g < a && (g = h.indexOf(e, a)));
			} else if (g !== -1 && (g < u || u === -1))
				(d.push(h.substring(a, g)), (a = g + k), (g = h.indexOf(e, a)));
			else {
				if (u === -1) break;
				if ((d.push(h.substring(a, u)), V(u + S), p && (K(), F))) return x();
				if (_ && f.length >= _) return x(!0);
			}
		return B();
		function O(C) {
			(f.push(C), (w = a));
		}
		function Z(C) {
			var j = 0;
			return (j = C !== -1 && (C = h.substring(m + 1, C)) && C.trimStart() === "" ? C.length : j);
		}
		function B(C) {
			return (n || (C === void 0 && (C = h.substring(a)), d.push(C), (a = T), O(d), p && K()), x());
		}
		function V(C) {
			((a = C), O(d), (d = []), (u = h.indexOf(i, a)));
		}
		function x(C) {
			if (t.header && !l && f.length && !N) {
				var j = f[0],
					$ = Object.create(null),
					ae = new Set(j);
				let pe = !1;
				for (let G = 0; G < j.length; G++) {
					let W = de(j[G]);
					if ($[(W = R(t.transformHeader) ? t.transformHeader(W, G) : W)]) {
						let ee,
							oe = $[W];
						for (; (ee = W + "_" + oe), oe++, ae.has(ee););
						(ae.add(ee), (j[G] = ee), ($[W] = oe), (pe = !0), ((U = U === null ? {} : U)[ee] = W));
					} else (($[W] = 1), (j[G] = W));
					ae.add(W);
				}
				(pe && console.warn("Duplicate headers found and renamed."), (N = !0));
			}
			return {
				data: f,
				errors: E,
				meta: {
					delimiter: e,
					linebreak: i,
					aborted: F,
					truncated: !!C,
					cursor: w + (l || 0),
					renamedHeaders: U,
				},
			};
		}
		function K() {
			(r(x()), (f = []), (E = []));
		}
	}),
		(this.abort = function () {
			F = !0;
		}),
		(this.getCharIndex = function () {
			return a;
		}));
});
/** @line 7 */
(function _(e) {
	var t = (e = e || {}).delimiter,
		i = e.newline,
		r = e.comments,
		n = e.step,
		s = e.preview,
		h = e.fastMode,
		u = null,
		d = !1,
		l = null == e.quoteChar ? '"' : e.quoteChar,
		f = l;
	if (
		(void 0 !== e.escapeChar && (f = e.escapeChar),
		("string" != typeof t || "" === t || -1 < a.BAD_DELIMITERS.indexOf(t)) && (t = ","),
		r === t)
	)
		throw Error("Comment character same as delimiter");
	(!0 === r ? (r = "#") : ("string" != typeof r || -1 < a.BAD_DELIMITERS.indexOf(r)) && (r = !1),
		"\n" !== i && "\r" !== i && "\r\n" !== i && (i = "\n"));
	var c = 0,
		_ = !1;
	((this.parse = function (a, g, m) {
		if ("string" != typeof a) throw Error("Input must be a string");
		var y = a.length,
			k = t.length,
			b = i.length,
			E = r.length,
			v = w(n),
			R = [],
			O = [],
			C = [],
			S = (c = 0);
		if (!a) return q();
		if (h || (!1 !== h && -1 === a.indexOf(l))) {
			for (var x = a.split(i), T = 0; T < x.length; T++) {
				if (((C = x[T]), (c += C.length), T !== x.length - 1)) c += i.length;
				else if (m) break;
				if (!r || C.substring(0, E) !== r) {
					if (v) {
						if (((R = []), j(C.split(t)), U(), _)) return q();
					} else j(C.split(t));
					if (s && s <= T) return ((R = R.slice(0, s)), q(!0));
				}
			}
			return q();
		}
		for (
			var I = a.indexOf(t, c),
				A = a.indexOf(i, c),
				D = RegExp(p(f) + p(l), "g"),
				L = a.indexOf(l, c);
			;
		)
			if (a[c] === l)
				for (L = c, c++; ;) {
					if (-1 === (L = a.indexOf(l, L + 1)))
						return (
							m ||
								O.push({
									type: "Quotes",
									code: "MissingQuotes",
									message: "Quoted field unterminated",
									row: R.length,
									index: c,
								}),
							M()
						);
					if (L === y - 1) return M(a.substring(c, L).replace(D, l));
					if (l === f && a[L + 1] === f) L++;
					else if (l === f || 0 === L || a[L - 1] !== f) {
						-1 !== I && I < L + 1 && (I = a.indexOf(t, L + 1));
						var F = z(
							-1 === (A = -1 !== A && A < L + 1 ? a.indexOf(i, L + 1) : A) ? I : Math.min(I, A),
						);
						if (a.substr(L + 1 + F, k) === t) {
							(C.push(a.substring(c, L).replace(D, l)),
								a[(c = L + 1 + F + k)] !== l && (L = a.indexOf(l, c)),
								-1 !== I && I < c && (I = a.indexOf(t, c)),
								-1 !== A && A < c && (A = a.indexOf(i, c)));
							break;
						}
						if (((F = z(A)), a.substring(L + 1 + F, L + 1 + F + b) === i)) {
							if (
								(C.push(a.substring(c, L).replace(D, l)),
								P(L + 1 + F + b),
								-1 !== I && I < c && (I = a.indexOf(t, c)),
								(L = a.indexOf(l, c)),
								v && (U(), _))
							)
								return q();
							if (s && R.length >= s) return q(!0);
							break;
						}
						(O.push({
							type: "Quotes",
							code: "InvalidQuotes",
							message: "Trailing quote on quoted field is malformed",
							row: R.length,
							index: c,
						}),
							L++);
					}
				}
			else if (r && 0 === C.length && a.substring(c, c + E) === r) {
				if (-1 === A) return q();
				((c = A + b), (A = a.indexOf(i, c)), -1 !== I && I < c && (I = a.indexOf(t, c)));
			} else if (-1 !== I && (I < A || -1 === A))
				(C.push(a.substring(c, I)), (c = I + k), (I = a.indexOf(t, c)));
			else {
				if (-1 === A) break;
				if ((C.push(a.substring(c, A)), P(A + b), v && (U(), _))) return q();
				if (s && R.length >= s) return q(!0);
			}
		return M();
		function j(e) {
			(R.push(e), (S = c));
		}
		function z(e) {
			return -1 !== e && (e = a.substring(L + 1, e)) && "" === e.trimStart() ? e.length : 0;
		}
		function M(e) {
			return (m || (void 0 === e && (e = a.substring(c)), C.push(e), (c = y), j(C), v && U()), q());
		}
		function P(e) {
			((c = e), j(C), (C = []), (A = a.indexOf(i, c)));
		}
		function q(r) {
			if (e.header && !g && R.length && !d) {
				var n = R[0],
					s = Object.create(null),
					a = new Set(n);
				let t = !1;
				for (let i = 0; i < n.length; i++) {
					let r = o(n[i]);
					if (s[(r = w(e.transformHeader) ? e.transformHeader(r, i) : r)]) {
						let e,
							o = s[r];
						for (; (e = r + "_" + o), o++, a.has(e););
						(a.add(e), (n[i] = e), (s[r] = o), (t = !0), ((u = null === u ? {} : u)[e] = r));
					} else ((s[r] = 1), (n[i] = r));
					a.add(r);
				}
				(t && console.warn("Duplicate headers found and renamed."), (d = !0));
			}
			return {
				data: R,
				errors: O,
				meta: {
					delimiter: t,
					linebreak: i,
					aborted: _,
					truncated: !!r,
					cursor: S + (g || 0),
					renamedHeaders: u,
				},
			};
		}
		function U() {
			(n(q()), (R = []), (O = []));
		}
	}),
		(this.abort = function () {
			_ = !0;
		}),
		(this.getCharIndex = function () {
			return c;
		}));
});
/** @line 7 */
(function (i2, t, r2) {
	if ("string" != typeof i2) throw new Error("Input must be a string");
	var n2 = i2.length,
		e = S.length,
		s2 = O.length,
		a2 = x2.length,
		o2 = U(T),
		h2 = [],
		u2 = [],
		d2 = [],
		l2 = (M = 0);
	if (!i2) return v();
	if (A || (false !== A && -1 === i2.indexOf(F))) {
		for (var f2 = i2.split(O), c2 = 0; c2 < f2.length; c2++) {
			if (((d2 = f2[c2]), (M += d2.length), c2 !== f2.length - 1)) M += O.length;
			else if (r2) return v();
			if (!x2 || d2.substring(0, a2) !== x2) {
				if (o2) {
					if (((h2 = []), k(d2.split(S)), R(), j)) return v();
				} else k(d2.split(S));
				if (I && I <= c2) return ((h2 = h2.slice(0, I)), v(true));
			}
		}
		return v();
	}
	for (
		var p2 = i2.indexOf(S, M),
			_2 = i2.indexOf(O, M),
			g2 = new RegExp(P(z) + P(F), "g"),
			m2 = i2.indexOf(F, M);
		;
	)
		if (i2[M] === F)
			for (m2 = M, M++; ;) {
				if (-1 === (m2 = i2.indexOf(F, m2 + 1)))
					return (
						r2 ||
							u2.push({
								type: "Quotes",
								code: "MissingQuotes",
								message: "Quoted field unterminated",
								row: h2.length,
								index: M,
							}),
						b2()
					);
				if (m2 === n2 - 1) return b2(i2.substring(M, m2).replace(g2, F));
				if (F === z && i2[m2 + 1] === z) m2++;
				else if (F === z || 0 === m2 || i2[m2 - 1] !== z) {
					-1 !== p2 && p2 < m2 + 1 && (p2 = i2.indexOf(S, m2 + 1));
					var y = w2(
						-1 === (_2 = -1 !== _2 && _2 < m2 + 1 ? i2.indexOf(O, m2 + 1) : _2)
							? p2
							: Math.min(p2, _2),
					);
					if (i2.substr(m2 + 1 + y, e) === S) {
						(d2.push(i2.substring(M, m2).replace(g2, F)),
							i2[(M = m2 + 1 + y + e)] !== F && (m2 = i2.indexOf(F, M)),
							-1 !== p2 && p2 < M && (p2 = i2.indexOf(S, M)),
							-1 !== _2 && _2 < M && (_2 = i2.indexOf(O, M)));
						break;
					}
					y = w2(_2);
					if (i2.substring(m2 + 1 + y, m2 + 1 + y + s2) === O) {
						if (
							(d2.push(i2.substring(M, m2).replace(g2, F)),
							E2(m2 + 1 + y + s2),
							-1 !== p2 && p2 < M && (p2 = i2.indexOf(S, M)),
							(m2 = i2.indexOf(F, M)),
							o2 && (R(), j))
						)
							return v();
						if (I && h2.length >= I) return v(true);
						break;
					}
					(u2.push({
						type: "Quotes",
						code: "InvalidQuotes",
						message: "Trailing quote on quoted field is malformed",
						row: h2.length,
						index: M,
					}),
						m2++);
				}
			}
		else if (x2 && 0 === d2.length && i2.substring(M, M + a2) === x2) {
			if (-1 === _2) return v();
			((M = _2 + s2), (_2 = i2.indexOf(O, M)), -1 !== p2 && p2 < M && (p2 = i2.indexOf(S, M)));
		} else if (-1 !== p2 && (p2 < _2 || -1 === _2))
			(d2.push(i2.substring(M, p2)), (M = p2 + e), (p2 = i2.indexOf(S, M)));
		else {
			if (-1 === _2) break;
			if ((d2.push(i2.substring(M, _2)), E2(_2 + s2), o2 && (R(), j))) return v();
			if (I && h2.length >= I) return v(true);
		}
	return b2();
	function k(e2) {
		(h2.push(e2), (l2 = M));
	}
	function w2(e2) {
		var t2 = 0;
		return (t2 =
			-1 !== e2 && (e2 = i2.substring(m2 + 1, e2)) && "" === e2.trimStart() ? e2.length : t2);
	}
	function b2(e2) {
		return (
			r2 || (void 0 === e2 && (e2 = i2.substring(M)), d2.push(e2), (M = n2), k(d2), o2 && R()), v()
		);
	}
	function E2(e2) {
		((M = e2), k(d2), (d2 = []), (_2 = i2.indexOf(O, M)));
	}
	function v(e2) {
		if (C.header && !t && h2.length && !L) {
			var s3 = h2[0],
				a3 = /* @__PURE__ */ Object.create(null),
				o3 = new Set(s3);
			let n3 = false;
			for (let r3 = 0; r3 < s3.length; r3++) {
				let i3 = q(s3[r3]);
				if (a3[(i3 = U(C.transformHeader) ? C.transformHeader(i3, r3) : i3)]) {
					let e3,
						t2 = a3[i3];
					for (; (e3 = i3 + "_" + t2), t2++, o3.has(e3););
					(o3.add(e3),
						(s3[r3] = e3),
						(a3[i3] = t2),
						(n3 = true),
						((D = null === D ? {} : D)[e3] = i3));
				} else ((a3[i3] = 1), (s3[r3] = i3));
				o3.add(i3);
			}
			(n3 && console.warn("Duplicate headers found and renamed."), (L = true));
		}
		return {
			data: h2,
			errors: u2,
			meta: {
				delimiter: S,
				linebreak: O,
				aborted: j,
				truncated: !!e2,
				cursor: l2 + (t || 0),
				renamedHeaders: D,
			},
		};
	}
	function R() {
		(T(v()), (h2 = []), (u2 = []));
	}
});
/** @line 7 */
(function (h, l, n) {
	if (typeof h != "string") throw new Error("Input must be a string");
	var T = h.length,
		k = e.length,
		S = i.length,
		q = s.length,
		p = R(r),
		f = [],
		E = [],
		d = [],
		w = (a = 0);
	if (!h) return x();
	if (L || (L !== !1 && h.indexOf(y) === -1)) {
		for (var A = h.split(i), v = 0; v < A.length; v++) {
			if (((d = A[v]), (a += d.length), v !== A.length - 1)) a += i.length;
			else if (n) return x();
			if (!s || d.substring(0, q) !== s) {
				if (p) {
					if (((f = []), O(d.split(e)), K(), F)) return x();
				} else O(d.split(e));
				if (_ && _ <= v) return ((f = f.slice(0, _)), x(!0));
			}
		}
		return x();
	}
	for (
		var g = h.indexOf(e, a),
			u = h.indexOf(i, a),
			D = new RegExp(X(M) + X(y), "g"),
			m = h.indexOf(y, a);
		;
	)
		if (h[a] === y)
			for (m = a, a++; ;) {
				if ((m = h.indexOf(y, m + 1)) === -1)
					return (
						n ||
							E.push({
								type: "Quotes",
								code: "MissingQuotes",
								message: "Quoted field unterminated",
								row: f.length,
								index: a,
							}),
						B()
					);
				if (m === T - 1) return B(h.substring(a, m).replace(D, y));
				if (y === M && h[m + 1] === M) m++;
				else if (y === M || m === 0 || h[m - 1] !== M) {
					g !== -1 && g < m + 1 && (g = h.indexOf(e, m + 1));
					var b = Z(
						(u = u !== -1 && u < m + 1 ? h.indexOf(i, m + 1) : u) === -1 ? g : Math.min(g, u),
					);
					if (h.substr(m + 1 + b, k) === e) {
						(d.push(h.substring(a, m).replace(D, y)),
							h[(a = m + 1 + b + k)] !== y && (m = h.indexOf(y, a)),
							g !== -1 && g < a && (g = h.indexOf(e, a)),
							u !== -1 && u < a && (u = h.indexOf(i, a)));
						break;
					}
					if (((b = Z(u)), h.substring(m + 1 + b, m + 1 + b + S) === i)) {
						if (
							(d.push(h.substring(a, m).replace(D, y)),
							V(m + 1 + b + S),
							g !== -1 && g < a && (g = h.indexOf(e, a)),
							(m = h.indexOf(y, a)),
							p && (K(), F))
						)
							return x();
						if (_ && f.length >= _) return x(!0);
						break;
					}
					(E.push({
						type: "Quotes",
						code: "InvalidQuotes",
						message: "Trailing quote on quoted field is malformed",
						row: f.length,
						index: a,
					}),
						m++);
				}
			}
		else if (s && d.length === 0 && h.substring(a, a + q) === s) {
			if (u === -1) return x();
			((a = u + S), (u = h.indexOf(i, a)), g !== -1 && g < a && (g = h.indexOf(e, a)));
		} else if (g !== -1 && (g < u || u === -1))
			(d.push(h.substring(a, g)), (a = g + k), (g = h.indexOf(e, a)));
		else {
			if (u === -1) break;
			if ((d.push(h.substring(a, u)), V(u + S), p && (K(), F))) return x();
			if (_ && f.length >= _) return x(!0);
		}
	return B();
	function O(C) {
		(f.push(C), (w = a));
	}
	function Z(C) {
		var j = 0;
		return (j = C !== -1 && (C = h.substring(m + 1, C)) && C.trimStart() === "" ? C.length : j);
	}
	function B(C) {
		return (n || (C === void 0 && (C = h.substring(a)), d.push(C), (a = T), O(d), p && K()), x());
	}
	function V(C) {
		((a = C), O(d), (d = []), (u = h.indexOf(i, a)));
	}
	function x(C) {
		if (t.header && !l && f.length && !N) {
			var j = f[0],
				$ = Object.create(null),
				ae = new Set(j);
			let pe = !1;
			for (let G = 0; G < j.length; G++) {
				let W = de(j[G]);
				if ($[(W = R(t.transformHeader) ? t.transformHeader(W, G) : W)]) {
					let ee,
						oe = $[W];
					for (; (ee = W + "_" + oe), oe++, ae.has(ee););
					(ae.add(ee), (j[G] = ee), ($[W] = oe), (pe = !0), ((U = U === null ? {} : U)[ee] = W));
				} else (($[W] = 1), (j[G] = W));
				ae.add(W);
			}
			(pe && console.warn("Duplicate headers found and renamed."), (N = !0));
		}
		return {
			data: f,
			errors: E,
			meta: {
				delimiter: e,
				linebreak: i,
				aborted: F,
				truncated: !!C,
				cursor: w + (l || 0),
				renamedHeaders: U,
			},
		};
	}
	function K() {
		(r(x()), (f = []), (E = []));
	}
});
/** @line 7 */
(function (a, g, m) {
	if ("string" != typeof a) throw Error("Input must be a string");
	var y = a.length,
		k = t.length,
		b = i.length,
		E = r.length,
		v = w(n),
		R = [],
		O = [],
		C = [],
		S = (c = 0);
	if (!a) return q();
	if (h || (!1 !== h && -1 === a.indexOf(l))) {
		for (var x = a.split(i), T = 0; T < x.length; T++) {
			if (((C = x[T]), (c += C.length), T !== x.length - 1)) c += i.length;
			else if (m) break;
			if (!r || C.substring(0, E) !== r) {
				if (v) {
					if (((R = []), j(C.split(t)), U(), _)) return q();
				} else j(C.split(t));
				if (s && s <= T) return ((R = R.slice(0, s)), q(!0));
			}
		}
		return q();
	}
	for (
		var I = a.indexOf(t, c), A = a.indexOf(i, c), D = RegExp(p(f) + p(l), "g"), L = a.indexOf(l, c);
		;
	)
		if (a[c] === l)
			for (L = c, c++; ;) {
				if (-1 === (L = a.indexOf(l, L + 1)))
					return (
						m ||
							O.push({
								type: "Quotes",
								code: "MissingQuotes",
								message: "Quoted field unterminated",
								row: R.length,
								index: c,
							}),
						M()
					);
				if (L === y - 1) return M(a.substring(c, L).replace(D, l));
				if (l === f && a[L + 1] === f) L++;
				else if (l === f || 0 === L || a[L - 1] !== f) {
					-1 !== I && I < L + 1 && (I = a.indexOf(t, L + 1));
					var F = z(
						-1 === (A = -1 !== A && A < L + 1 ? a.indexOf(i, L + 1) : A) ? I : Math.min(I, A),
					);
					if (a.substr(L + 1 + F, k) === t) {
						(C.push(a.substring(c, L).replace(D, l)),
							a[(c = L + 1 + F + k)] !== l && (L = a.indexOf(l, c)),
							-1 !== I && I < c && (I = a.indexOf(t, c)),
							-1 !== A && A < c && (A = a.indexOf(i, c)));
						break;
					}
					if (((F = z(A)), a.substring(L + 1 + F, L + 1 + F + b) === i)) {
						if (
							(C.push(a.substring(c, L).replace(D, l)),
							P(L + 1 + F + b),
							-1 !== I && I < c && (I = a.indexOf(t, c)),
							(L = a.indexOf(l, c)),
							v && (U(), _))
						)
							return q();
						if (s && R.length >= s) return q(!0);
						break;
					}
					(O.push({
						type: "Quotes",
						code: "InvalidQuotes",
						message: "Trailing quote on quoted field is malformed",
						row: R.length,
						index: c,
					}),
						L++);
				}
			}
		else if (r && 0 === C.length && a.substring(c, c + E) === r) {
			if (-1 === A) return q();
			((c = A + b), (A = a.indexOf(i, c)), -1 !== I && I < c && (I = a.indexOf(t, c)));
		} else if (-1 !== I && (I < A || -1 === A))
			(C.push(a.substring(c, I)), (c = I + k), (I = a.indexOf(t, c)));
		else {
			if (-1 === A) break;
			if ((C.push(a.substring(c, A)), P(A + b), v && (U(), _))) return q();
			if (s && R.length >= s) return q(!0);
		}
	return M();
	function j(e) {
		(R.push(e), (S = c));
	}
	function z(e) {
		return -1 !== e && (e = a.substring(L + 1, e)) && "" === e.trimStart() ? e.length : 0;
	}
	function M(e) {
		return (m || (void 0 === e && (e = a.substring(c)), C.push(e), (c = y), j(C), v && U()), q());
	}
	function P(e) {
		((c = e), j(C), (C = []), (A = a.indexOf(i, c)));
	}
	function q(r) {
		if (e.header && !g && R.length && !d) {
			var n = R[0],
				s = Object.create(null),
				a = new Set(n);
			let t = !1;
			for (let i = 0; i < n.length; i++) {
				let r = o(n[i]);
				if (s[(r = w(e.transformHeader) ? e.transformHeader(r, i) : r)]) {
					let e,
						o = s[r];
					for (; (e = r + "_" + o), o++, a.has(e););
					(a.add(e), (n[i] = e), (s[r] = o), (t = !0), ((u = null === u ? {} : u)[e] = r));
				} else ((s[r] = 1), (n[i] = r));
				a.add(r);
			}
			(t && console.warn("Duplicate headers found and renamed."), (d = !0));
		}
		return {
			data: R,
			errors: O,
			meta: {
				delimiter: t,
				linebreak: i,
				aborted: _,
				truncated: !!r,
				cursor: S + (g || 0),
				renamedHeaders: u,
			},
		};
	}
	function U() {
		(n(q()), (R = []), (O = []));
	}
});
/** @line 7 */
(function b2(e2) {
	return (
		r2 || (void 0 === e2 && (e2 = i2.substring(M)), d2.push(e2), (M = n2), k(d2), o2 && R()), v()
	);
});
/** @line 7 */
(function B(C) {
	return (n || (C === void 0 && (C = h.substring(a)), d.push(C), (a = T), O(d), p && K()), x());
});
/** @line 7 */
(function v(e2) {
	if (C.header && !t && h2.length && !L) {
		var s3 = h2[0],
			a3 = /* @__PURE__ */ Object.create(null),
			o3 = new Set(s3);
		let n3 = false;
		for (let r3 = 0; r3 < s3.length; r3++) {
			let i3 = q(s3[r3]);
			if (a3[(i3 = U(C.transformHeader) ? C.transformHeader(i3, r3) : i3)]) {
				let e3,
					t2 = a3[i3];
				for (; (e3 = i3 + "_" + t2), t2++, o3.has(e3););
				(o3.add(e3),
					(s3[r3] = e3),
					(a3[i3] = t2),
					(n3 = true),
					((D = null === D ? {} : D)[e3] = i3));
			} else ((a3[i3] = 1), (s3[r3] = i3));
			o3.add(i3);
		}
		(n3 && console.warn("Duplicate headers found and renamed."), (L = true));
	}
	return {
		data: h2,
		errors: u2,
		meta: {
			delimiter: S,
			linebreak: O,
			aborted: j,
			truncated: !!e2,
			cursor: l2 + (t || 0),
			renamedHeaders: D,
		},
	};
});
/** @line 7 */
(function x(C) {
	if (t.header && !l && f.length && !N) {
		var j = f[0],
			$ = Object.create(null),
			ae = new Set(j);
		let pe = !1;
		for (let G = 0; G < j.length; G++) {
			let W = de(j[G]);
			if ($[(W = R(t.transformHeader) ? t.transformHeader(W, G) : W)]) {
				let ee,
					oe = $[W];
				for (; (ee = W + "_" + oe), oe++, ae.has(ee););
				(ae.add(ee), (j[G] = ee), ($[W] = oe), (pe = !0), ((U = U === null ? {} : U)[ee] = W));
			} else (($[W] = 1), (j[G] = W));
			ae.add(W);
		}
		(pe && console.warn("Duplicate headers found and renamed."), (N = !0));
	}
	return {
		data: f,
		errors: E,
		meta: {
			delimiter: e,
			linebreak: i,
			aborted: F,
			truncated: !!C,
			cursor: w + (l || 0),
			renamedHeaders: U,
		},
	};
});
/** @line 7 */
(function q(r) {
	if (e.header && !g && R.length && !d) {
		var n = R[0],
			s = Object.create(null),
			a = new Set(n);
		let t = !1;
		for (let i = 0; i < n.length; i++) {
			let r = o(n[i]);
			if (s[(r = w(e.transformHeader) ? e.transformHeader(r, i) : r)]) {
				let e,
					o = s[r];
				for (; (e = r + "_" + o), o++, a.has(e););
				(a.add(e), (n[i] = e), (s[r] = o), (t = !0), ((u = null === u ? {} : u)[e] = r));
			} else ((s[r] = 1), (n[i] = r));
			a.add(r);
		}
		(t && console.warn("Duplicate headers found and renamed."), (d = !0));
	}
	return {
		data: R,
		errors: O,
		meta: {
			delimiter: t,
			linebreak: i,
			aborted: _,
			truncated: !!r,
			cursor: S + (g || 0),
			renamedHeaders: u,
		},
	};
});
/** @line 7 */
(function w2(e2) {
	var t2 = 0;
	return (t2 =
		-1 !== e2 && (e2 = i2.substring(m2 + 1, e2)) && "" === e2.trimStart() ? e2.length : t2);
});
/** @line 7 */
(function Z(C) {
	var j = 0;
	return (j = C !== -1 && (C = h.substring(m + 1, C)) && C.trimStart() === "" ? C.length : j);
});
/** @line 7 */
(function z(e) {
	return -1 !== e && (e = a.substring(L + 1, e)) && "" === e.trimStart() ? e.length : 0;
});
/** @line 7 */
(function c(e) {
	u.call(this, (e = e || {}));
	var t = [],
		i2 = true,
		r2 = false;
	((this.pause = function () {
		(u.prototype.pause.apply(this, arguments), this._input.pause());
	}),
		(this.resume = function () {
			(u.prototype.resume.apply(this, arguments), this._input.resume());
		}),
		(this.stream = function (e2) {
			((this._input = e2),
				this._input.on("data", this._streamData),
				this._input.on("end", this._streamEnd),
				this._input.on("error", this._streamError));
		}),
		(this._checkIsFinished = function () {
			r2 && 1 === t.length && (this._finished = true);
		}),
		(this._nextChunk = function () {
			(this._checkIsFinished(), t.length ? this.parseChunk(t.shift()) : (i2 = true));
		}),
		(this._streamData = m(function (e2) {
			try {
				(t.push("string" == typeof e2 ? e2 : e2.toString(this._config.encoding)),
					i2 && ((i2 = false), this._checkIsFinished(), this.parseChunk(t.shift())));
			} catch (e3) {
				this._streamError(e3);
			}
		}, this)),
		(this._streamError = m(function (e2) {
			(this._streamCleanUp(), this._sendError(e2));
		}, this)),
		(this._streamEnd = m(function () {
			(this._streamCleanUp(), (r2 = true), this._streamData(""));
		}, this)),
		(this._streamCleanUp = m(function () {
			(this._input.removeListener("data", this._streamData),
				this._input.removeListener("end", this._streamEnd),
				this._input.removeListener("error", this._streamError));
		}, this)));
});
/** @line 7 */
(function re(t) {
	H.call(this, (t = t || {}));
	var e = [],
		i = !0,
		s = !1;
	((this.pause = function () {
		(H.prototype.pause.apply(this, arguments), this._input.pause());
	}),
		(this.resume = function () {
			(H.prototype.resume.apply(this, arguments), this._input.resume());
		}),
		(this.stream = function (r) {
			((this._input = r),
				this._input.on("data", this._streamData),
				this._input.on("end", this._streamEnd),
				this._input.on("error", this._streamError));
		}),
		(this._checkIsFinished = function () {
			s && e.length === 1 && (this._finished = !0);
		}),
		(this._nextChunk = function () {
			(this._checkIsFinished(), e.length ? this.parseChunk(e.shift()) : (i = !0));
		}),
		(this._streamData = Q(function (r) {
			try {
				(e.push(typeof r == "string" ? r : r.toString(this._config.encoding)),
					i && ((i = !1), this._checkIsFinished(), this.parseChunk(e.shift())));
			} catch (_) {
				this._streamError(_);
			}
		}, this)),
		(this._streamError = Q(function (r) {
			(this._streamCleanUp(), this._sendError(r));
		}, this)),
		(this._streamEnd = Q(function () {
			(this._streamCleanUp(), (s = !0), this._streamData(""));
		}, this)),
		(this._streamCleanUp = Q(function () {
			(this._input.removeListener("data", this._streamData),
				this._input.removeListener("end", this._streamEnd),
				this._input.removeListener("error", this._streamError));
		}, this)));
});
/** @line 7 */
(function f(e) {
	h.call(this, (e = e || {}));
	var t = [],
		i = !0,
		r = !1;
	((this.pause = function () {
		(h.prototype.pause.apply(this, arguments), this._input.pause());
	}),
		(this.resume = function () {
			(h.prototype.resume.apply(this, arguments), this._input.resume());
		}),
		(this.stream = function (e) {
			((this._input = e),
				this._input.on("data", this._streamData),
				this._input.on("end", this._streamEnd),
				this._input.on("error", this._streamError));
		}),
		(this._checkIsFinished = function () {
			r && 1 === t.length && (this._finished = !0);
		}),
		(this._nextChunk = function () {
			(this._checkIsFinished(), t.length ? this.parseChunk(t.shift()) : (i = !0));
		}),
		(this._streamData = b(function (e) {
			try {
				(t.push("string" == typeof e ? e : e.toString(this._config.encoding)),
					i && ((i = !1), this._checkIsFinished(), this.parseChunk(t.shift())));
			} catch (e) {
				this._streamError(e);
			}
		}, this)),
		(this._streamError = b(function (e) {
			(this._streamCleanUp(), this._sendError(e));
		}, this)),
		(this._streamEnd = b(function () {
			(this._streamCleanUp(), (r = !0), this._streamData(""));
		}, this)),
		(this._streamCleanUp = b(function () {
			(this._input.removeListener("data", this._streamData),
				this._input.removeListener("end", this._streamEnd),
				this._input.removeListener("error", this._streamError));
		}, this)));
});
/** @line 7 */
(function (e2) {
	try {
		(t.push("string" == typeof e2 ? e2 : e2.toString(this._config.encoding)),
			i2 && ((i2 = false), this._checkIsFinished(), this.parseChunk(t.shift())));
	} catch (e3) {
		this._streamError(e3);
	}
});
/** @line 7 */
(function () {
	(this._input.removeListener("data", this._streamData),
		this._input.removeListener("end", this._streamEnd),
		this._input.removeListener("error", this._streamError));
});
/** @line 7 */
(function (r) {
	try {
		(e.push(typeof r == "string" ? r : r.toString(this._config.encoding)),
			i && ((i = !1), this._checkIsFinished(), this.parseChunk(e.shift())));
	} catch (_) {
		this._streamError(_);
	}
});
/** @line 7 */
(function (e) {
	try {
		(t.push("string" == typeof e ? e : e.toString(this._config.encoding)),
			i && ((i = !1), this._checkIsFinished(), this.parseChunk(t.shift())));
	} catch (e) {
		this._streamError(e);
	}
});
/** @line 7 */
(function (e2) {
	((this._input = e2),
		this._input.on("data", this._streamData),
		this._input.on("end", this._streamEnd),
		this._input.on("error", this._streamError));
});
/** @line 7 */
(function d(e) {
	var r2;
	((e = e || {}).chunkSize || (e.chunkSize = w.RemoteChunkSize),
		u.call(this, e),
		(this._nextChunk = s
			? function () {
					(this._readChunk(), this._chunkLoaded());
				}
			: function () {
					this._readChunk();
				}),
		(this.stream = function (e2) {
			((this._input = e2), this._nextChunk());
		}),
		(this._readChunk = function () {
			if (this._finished) this._chunkLoaded();
			else {
				if (
					((r2 = new XMLHttpRequest()),
					this._config.withCredentials && (r2.withCredentials = this._config.withCredentials),
					s || ((r2.onload = m(this._chunkLoaded, this)), (r2.onerror = m(this._chunkError, this))),
					(r2.ontimeout = m(this._chunkTimeout, this)),
					r2.open(this._config.downloadRequestBody ? "POST" : "GET", this._input, !s),
					this._config.downloadTimeout && !s && (r2.timeout = this._config.downloadTimeout),
					this._config.downloadRequestHeaders)
				) {
					var e2,
						t = this._config.downloadRequestHeaders;
					for (e2 in t) r2.setRequestHeader(e2, t[e2]);
				}
				var i2;
				this._config.chunkSize &&
					((i2 = this._start + this._config.chunkSize - 1),
					r2.setRequestHeader("Range", "bytes=" + this._start + "-" + i2));
				try {
					r2.send(this._config.downloadRequestBody);
				} catch (e3) {
					this._chunkError(e3.message);
				}
				s && 0 === r2.status && this._chunkError();
			}
		}),
		(this._chunkLoaded = function () {
			4 === r2.readyState &&
				(r2.status < 200 || 400 <= r2.status
					? this._chunkError()
					: ((this._start += this._config.chunkSize || r2.responseText.length),
						(this._finished =
							!this._config.chunkSize ||
							this._start >=
								((e2) =>
									null !== (e2 = e2.getResponseHeader("Content-Range"))
										? parseInt(e2.substring(e2.lastIndexOf("/") + 1))
										: -1)(r2)),
						this.parseChunk(r2.responseText)));
		}),
		(this._chunkError = function (e2) {
			e2 = r2.statusText || e2;
			this._sendError(new Error(e2));
		}),
		(this._chunkTimeout = function () {
			this._chunkError("Request timed out after " + this._config.downloadTimeout + "ms");
		}));
});
/** @line 7 */
(function te(t) {
	var e;
	((t = t || {}).chunkSize || (t.chunkSize = o.RemoteChunkSize),
		H.call(this, t),
		(this._nextChunk = z
			? function () {
					(this._readChunk(), this._chunkLoaded());
				}
			: function () {
					this._readChunk();
				}),
		(this.stream = function (i) {
			((this._input = i), this._nextChunk());
		}),
		(this._readChunk = function () {
			if (this._finished) this._chunkLoaded();
			else {
				if (
					((e = new XMLHttpRequest()),
					this._config.withCredentials && (e.withCredentials = this._config.withCredentials),
					z || ((e.onload = Q(this._chunkLoaded, this)), (e.onerror = Q(this._chunkError, this))),
					(e.ontimeout = Q(this._chunkTimeout, this)),
					e.open(this._config.downloadRequestBody ? "POST" : "GET", this._input, !z),
					this._config.downloadTimeout && !z && (e.timeout = this._config.downloadTimeout),
					this._config.downloadRequestHeaders)
				) {
					var i,
						s = this._config.downloadRequestHeaders;
					for (i in s) e.setRequestHeader(i, s[i]);
				}
				var r;
				this._config.chunkSize &&
					((r = this._start + this._config.chunkSize - 1),
					e.setRequestHeader("Range", "bytes=" + this._start + "-" + r));
				try {
					e.send(this._config.downloadRequestBody);
				} catch (_) {
					this._chunkError(_.message);
				}
				z && e.status === 0 && this._chunkError();
			}
		}),
		(this._chunkLoaded = function () {
			e.readyState === 4 &&
				(e.status < 200 || 400 <= e.status
					? this._chunkError()
					: ((this._start += this._config.chunkSize || e.responseText.length),
						(this._finished =
							!this._config.chunkSize ||
							this._start >=
								((i) =>
									(i = i.getResponseHeader("Content-Range")) !== null
										? parseInt(i.substring(i.lastIndexOf("/") + 1))
										: -1)(e)),
						this.parseChunk(e.responseText)));
		}),
		(this._chunkError = function (i) {
			((i = e.statusText || i), this._sendError(new Error(i)));
		}),
		(this._chunkTimeout = function () {
			this._chunkError("Request timed out after " + this._config.downloadTimeout + "ms");
		}));
});
/** @line 7 */
(function u(e) {
	var t;
	((e = e || {}).chunkSize || (e.chunkSize = a.RemoteChunkSize),
		h.call(this, e),
		(this._nextChunk = i
			? function () {
					(this._readChunk(), this._chunkLoaded());
				}
			: function () {
					this._readChunk();
				}),
		(this.stream = function (e) {
			((this._input = e), this._nextChunk());
		}),
		(this._readChunk = function () {
			if (this._finished) this._chunkLoaded();
			else {
				if (
					((t = new XMLHttpRequest()),
					this._config.withCredentials && (t.withCredentials = this._config.withCredentials),
					i || ((t.onload = b(this._chunkLoaded, this)), (t.onerror = b(this._chunkError, this))),
					(t.ontimeout = b(this._chunkTimeout, this)),
					t.open(this._config.downloadRequestBody ? "POST" : "GET", this._input, !i),
					this._config.downloadTimeout && !i && (t.timeout = this._config.downloadTimeout),
					this._config.downloadRequestHeaders)
				) {
					var e,
						r,
						n = this._config.downloadRequestHeaders;
					for (r in n) t.setRequestHeader(r, n[r]);
				}
				this._config.chunkSize &&
					((e = this._start + this._config.chunkSize - 1),
					t.setRequestHeader("Range", "bytes=" + this._start + "-" + e));
				try {
					t.send(this._config.downloadRequestBody);
				} catch (e) {
					this._chunkError(e.message);
				}
				i && 0 === t.status && this._chunkError();
			}
		}),
		(this._chunkLoaded = function () {
			let e;
			4 === t.readyState &&
				(t.status < 200 || 400 <= t.status
					? this._chunkError()
					: ((this._start += this._config.chunkSize || t.responseText.length),
						(this._finished =
							!this._config.chunkSize ||
							this._start >=
								(null !== (e = (e = t).getResponseHeader("Content-Range"))
									? parseInt(e.substring(e.lastIndexOf("/") + 1))
									: -1)),
						this.parseChunk(t.responseText)));
		}),
		(this._chunkError = function (e) {
			((e = t.statusText || e), this._sendError(Error(e)));
		}),
		(this._chunkTimeout = function () {
			this._chunkError("Request timed out after " + this._config.downloadTimeout + "ms");
		}));
});
/** @line 7 */
(function () {
	4 === r2.readyState &&
		(r2.status < 200 || 400 <= r2.status
			? this._chunkError()
			: ((this._start += this._config.chunkSize || r2.responseText.length),
				(this._finished =
					!this._config.chunkSize ||
					this._start >=
						((e2) =>
							null !== (e2 = e2.getResponseHeader("Content-Range"))
								? parseInt(e2.substring(e2.lastIndexOf("/") + 1))
								: -1)(r2)),
				this.parseChunk(r2.responseText)));
});
/** @line 7 */
(function () {
	e.readyState === 4 &&
		(e.status < 200 || 400 <= e.status
			? this._chunkError()
			: ((this._start += this._config.chunkSize || e.responseText.length),
				(this._finished =
					!this._config.chunkSize ||
					this._start >=
						((i) =>
							(i = i.getResponseHeader("Content-Range")) !== null
								? parseInt(i.substring(i.lastIndexOf("/") + 1))
								: -1)(e)),
				this.parseChunk(e.responseText)));
});
/** @line 7 */
(function () {
	let e;
	4 === t.readyState &&
		(t.status < 200 || 400 <= t.status
			? this._chunkError()
			: ((this._start += this._config.chunkSize || t.responseText.length),
				(this._finished =
					!this._config.chunkSize ||
					this._start >=
						(null !== (e = (e = t).getResponseHeader("Content-Range"))
							? parseInt(e.substring(e.lastIndexOf("/") + 1))
							: -1)),
				this.parseChunk(t.responseText)));
});
/** @line 7 */
(function () {
	if (this._finished) this._chunkLoaded();
	else {
		if (
			((r2 = new XMLHttpRequest()),
			this._config.withCredentials && (r2.withCredentials = this._config.withCredentials),
			s || ((r2.onload = m(this._chunkLoaded, this)), (r2.onerror = m(this._chunkError, this))),
			(r2.ontimeout = m(this._chunkTimeout, this)),
			r2.open(this._config.downloadRequestBody ? "POST" : "GET", this._input, !s),
			this._config.downloadTimeout && !s && (r2.timeout = this._config.downloadTimeout),
			this._config.downloadRequestHeaders)
		) {
			var e2,
				t = this._config.downloadRequestHeaders;
			for (e2 in t) r2.setRequestHeader(e2, t[e2]);
		}
		var i2;
		this._config.chunkSize &&
			((i2 = this._start + this._config.chunkSize - 1),
			r2.setRequestHeader("Range", "bytes=" + this._start + "-" + i2));
		try {
			r2.send(this._config.downloadRequestBody);
		} catch (e3) {
			this._chunkError(e3.message);
		}
		s && 0 === r2.status && this._chunkError();
	}
});
/** @line 7 */
(function () {
	if (this._finished) this._chunkLoaded();
	else {
		if (
			((e = new XMLHttpRequest()),
			this._config.withCredentials && (e.withCredentials = this._config.withCredentials),
			z || ((e.onload = Q(this._chunkLoaded, this)), (e.onerror = Q(this._chunkError, this))),
			(e.ontimeout = Q(this._chunkTimeout, this)),
			e.open(this._config.downloadRequestBody ? "POST" : "GET", this._input, !z),
			this._config.downloadTimeout && !z && (e.timeout = this._config.downloadTimeout),
			this._config.downloadRequestHeaders)
		) {
			var i,
				s = this._config.downloadRequestHeaders;
			for (i in s) e.setRequestHeader(i, s[i]);
		}
		var r;
		this._config.chunkSize &&
			((r = this._start + this._config.chunkSize - 1),
			e.setRequestHeader("Range", "bytes=" + this._start + "-" + r));
		try {
			e.send(this._config.downloadRequestBody);
		} catch (_) {
			this._chunkError(_.message);
		}
		z && e.status === 0 && this._chunkError();
	}
});
/** @line 7 */
(function () {
	if (this._finished) this._chunkLoaded();
	else {
		if (
			((t = new XMLHttpRequest()),
			this._config.withCredentials && (t.withCredentials = this._config.withCredentials),
			i || ((t.onload = b(this._chunkLoaded, this)), (t.onerror = b(this._chunkError, this))),
			(t.ontimeout = b(this._chunkTimeout, this)),
			t.open(this._config.downloadRequestBody ? "POST" : "GET", this._input, !i),
			this._config.downloadTimeout && !i && (t.timeout = this._config.downloadTimeout),
			this._config.downloadRequestHeaders)
		) {
			var e,
				r,
				n = this._config.downloadRequestHeaders;
			for (r in n) t.setRequestHeader(r, n[r]);
		}
		this._config.chunkSize &&
			((e = this._start + this._config.chunkSize - 1),
			t.setRequestHeader("Range", "bytes=" + this._start + "-" + e));
		try {
			t.send(this._config.downloadRequestBody);
		} catch (e) {
			this._chunkError(e.message);
		}
		i && 0 === t.status && this._chunkError();
	}
});
/** @line 7 */
(function f(e) {
	var i2;
	(u.call(this, (e = e || {})),
		(this.stream = function (e2) {
			return ((i2 = e2), this._nextChunk());
		}),
		(this._nextChunk = function () {
			var e2, t;
			if (!this._finished)
				return (
					(e2 = this._config.chunkSize),
					(i2 = e2 ? ((t = i2.substring(0, e2)), i2.substring(e2)) : ((t = i2), "")),
					(this._finished = !i2),
					this.parseChunk(t)
				);
		}));
});
/** @line 7 */
(function l(e) {
	var t;
	(h.call(this, (e = e || {})),
		(this.stream = function (e) {
			return ((t = e), this._nextChunk());
		}),
		(this._nextChunk = function () {
			var e, i;
			if (!this._finished)
				return (
					(t = (e = this._config.chunkSize)
						? ((i = t.substring(0, e)), t.substring(e))
						: ((i = t), "")),
					(this._finished = !t),
					this.parseChunk(i)
				);
		}));
});
/** @line 7 */
(function () {
	var e2, t;
	if (!this._finished)
		return (
			(e2 = this._config.chunkSize),
			(i2 = e2 ? ((t = i2.substring(0, e2)), i2.substring(e2)) : ((t = i2), "")),
			(this._finished = !i2),
			this.parseChunk(t)
		);
});
/** @line 7 */
(function () {
	var e, i;
	if (!this._finished)
		return (
			(t = (e = this._config.chunkSize)
				? ((i = t.substring(0, e)), t.substring(e))
				: ((i = t), "")),
			(this._finished = !t),
			this.parseChunk(i)
		);
});
/** @line 7 */
(function i(m2) {
	var n2,
		s2,
		a2,
		t,
		o2 = Math.pow(2, 53),
		h2 = -o2,
		u2 = /^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,
		d2 =
			/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,
		i2 = this,
		r2 = 0,
		l2 = 0,
		f2 = false,
		e = false,
		c2 = [],
		p2 = { data: [], errors: [], meta: {} };
	function y(e2) {
		return "greedy" === m2.skipEmptyLines
			? "" === e2.join("").trim()
			: 1 === e2.length && 0 === e2[0].length;
	}
	function _2() {
		if (
			(p2 &&
				a2 &&
				(k(
					"Delimiter",
					"UndetectableDelimiter",
					"Unable to auto-detect delimiting character; defaulted to '" + w.DefaultDelimiter + "'",
				),
				(a2 = false)),
			m2.skipEmptyLines &&
				(p2.data = p2.data.filter(function (e3) {
					return !y(e3);
				})),
			g2())
		) {
			let t3 = function (e3) {
				c2.push(e3);
			};
			var t2 = t3;
			if (p2)
				if (Array.isArray(p2.data[0])) {
					for (var e2 = 0; g2() && e2 < p2.data.length; e2++) p2.data[e2].forEach(t3);
					p2.data.splice(0, 1);
				} else p2.data.forEach(t3);
		}
		function i3(e3, t3) {
			for (var i4 = m2.header ? {} : [], r4 = 0; r4 < e3.length; r4++) {
				var n3 = r4,
					s3 = e3[r4],
					s3 = ((e4, t4) =>
						((e5) => (
							m2.dynamicTypingFunction &&
								void 0 === m2.dynamicTyping[e5] &&
								(m2.dynamicTyping[e5] = m2.dynamicTypingFunction(e5)),
							true === (m2.dynamicTyping[e5] || m2.dynamicTyping)
						))(e4)
							? "true" === t4 ||
								"TRUE" === t4 ||
								("false" !== t4 &&
									"FALSE" !== t4 &&
									(((e5) => {
										if (u2.test(e5)) {
											e5 = parseFloat(e5);
											if (h2 < e5 && e5 < o2) return 1;
										}
									})(t4)
										? parseFloat(t4)
										: d2.test(t4)
											? new Date(t4)
											: "" === t4
												? null
												: t4))
							: t4)(
						(n3 = m2.header ? (r4 >= c2.length ? "__parsed_extra" : c2[r4]) : n3),
						(s3 = m2.transform ? m2.transform(s3, n3) : s3),
					);
				"__parsed_extra" === n3 ? ((i4[n3] = i4[n3] || []), i4[n3].push(s3)) : (i4[n3] = s3);
			}
			return (
				m2.header &&
					(r4 > c2.length
						? k(
								"FieldMismatch",
								"TooManyFields",
								"Too many fields: expected " + c2.length + " fields but parsed " + r4,
								l2 + t3,
							)
						: r4 < c2.length &&
							k(
								"FieldMismatch",
								"TooFewFields",
								"Too few fields: expected " + c2.length + " fields but parsed " + r4,
								l2 + t3,
							)),
				i4
			);
		}
		var r3;
		p2 &&
			(m2.header || m2.dynamicTyping || m2.transform) &&
			((r3 = 1),
			!p2.data.length || Array.isArray(p2.data[0])
				? ((p2.data = p2.data.map(i3)), (r3 = p2.data.length))
				: (p2.data = i3(p2.data, 0)),
			m2.header && p2.meta && (p2.meta.fields = c2),
			(l2 += r3));
	}
	function g2() {
		return m2.header && 0 === c2.length;
	}
	function k(e2, t2, i3, r3) {
		e2 = { type: e2, code: t2, message: i3 };
		(void 0 !== r3 && (e2.row = r3), p2.errors.push(e2));
	}
	(U(m2.step) &&
		((t = m2.step),
		(m2.step = function (e2) {
			((p2 = e2),
				g2()
					? _2()
					: (_2(),
						0 !== p2.data.length &&
							((r2 += e2.data.length),
							m2.preview && r2 > m2.preview ? s2.abort() : ((p2.data = p2.data[0]), t(p2, i2)))));
		})),
		(this.parse = function (e2, t2, i3) {
			var r3 = m2.quoteChar || '"',
				r3 =
					(m2.newline || (m2.newline = this.guessLineEndings(e2, r3)),
					(a2 = false),
					m2.delimiter
						? U(m2.delimiter) &&
							((m2.delimiter = m2.delimiter(e2)), (p2.meta.delimiter = m2.delimiter))
						: ((r3 = ((e3, t3, i4, r4, n3) => {
								var s3, a3, o3, h3;
								n3 = n3 || [",", "	", "|", ";", w.RECORD_SEP, w.UNIT_SEP];
								for (var u3 = 0; u3 < n3.length; u3++) {
									for (
										var d3,
											l3 = n3[u3],
											f3 = 0,
											c3 = 0,
											p3 = 0,
											_3 =
												((o3 = void 0),
												new b({ comments: r4, delimiter: l3, newline: t3, preview: 10 }).parse(e3)),
											g3 = 0;
										g3 < _3.data.length;
										g3++
									)
										i4 && y(_3.data[g3])
											? p3++
											: ((d3 = _3.data[g3].length),
												(c3 += d3),
												void 0 === o3
													? (o3 = d3)
													: 0 < d3 && ((f3 += Math.abs(d3 - o3)), (o3 = d3)));
									(0 < _3.data.length && (c3 /= _3.data.length - p3),
										1.99 < c3 &&
											(void 0 === a3 || f3 < a3 || (f3 === a3 && h3 < c3)) &&
											((a3 = f3), (s3 = l3), (h3 = c3)));
								}
								return { successful: !!(m2.delimiter = s3), bestDelimiter: s3 };
							})(e2, m2.newline, m2.skipEmptyLines, m2.comments, m2.delimitersToGuess)).successful
								? (m2.delimiter = r3.bestDelimiter)
								: ((a2 = true), (m2.delimiter = w.DefaultDelimiter)),
							(p2.meta.delimiter = m2.delimiter)),
					E(m2));
			return (
				(r3.header = g2()),
				m2.preview && m2.header && r3.preview++,
				(n2 = e2),
				(s2 = new b(r3)),
				(p2 = s2.parse(n2, t2, i3)),
				_2(),
				f2 ? { meta: { paused: true } } : p2 || { meta: { paused: false } }
			);
		}),
		(this.paused = function () {
			return f2;
		}),
		(this.pause = function () {
			((f2 = true), s2.abort(), (n2 = U(m2.chunk) ? "" : n2.substring(s2.getCharIndex())));
		}),
		(this.resume = function () {
			i2.streamer._halted
				? ((f2 = false), i2.streamer.parseChunk(n2, true))
				: setTimeout(i2.resume, 3);
		}),
		(this.aborted = function () {
			return e;
		}),
		(this.abort = function () {
			((e = true),
				s2.abort(),
				(p2.meta.aborted = true),
				U(m2.complete) && m2.complete(p2),
				(n2 = ""));
		}),
		(this.guessLineEndings = function (e2, t2) {
			e2 = e2.substring(0, 1048576);
			var t2 = new RegExp(P(t2) + "([^]*?)" + P(t2), "gm"),
				i3 = (e2 = e2.replace(t2, "")).split("\r"),
				t2 = e2.split("\n"),
				e2 = 1 < t2.length && t2[0].length < i3[0].length;
			if (1 === i3.length || e2) return "\n";
			for (var r3 = 0, n3 = 0; n3 < i3.length; n3++) "\n" === i3[n3][0] && r3++;
			return r3 >= i3.length / 2 ? "\r\n" : "\r";
		}));
});
/** @line 7 */
(function le(t) {
	var e,
		i,
		s,
		r,
		_ = Math.pow(2, 53),
		L = -_,
		U = /^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,
		N =
			/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,
		y = this,
		M = 0,
		a = 0,
		F = !1,
		h = !1,
		l = [],
		n = { data: [], errors: [], meta: {} };
	function T(p) {
		return t.skipEmptyLines === "greedy"
			? p.join("").trim() === ""
			: p.length === 1 && p[0].length === 0;
	}
	function k() {
		if (
			(n &&
				s &&
				(q(
					"Delimiter",
					"UndetectableDelimiter",
					"Unable to auto-detect delimiting character; defaulted to '" + o.DefaultDelimiter + "'",
				),
				(s = !1)),
			t.skipEmptyLines &&
				(n.data = n.data.filter(function (w) {
					return !T(w);
				})),
			S())
		) {
			let w = function (A) {
				l.push(A);
			};
			var d = w;
			if (n)
				if (Array.isArray(n.data[0])) {
					for (var p = 0; S() && p < n.data.length; p++) n.data[p].forEach(w);
					n.data.splice(0, 1);
				} else n.data.forEach(w);
		}
		function f(w, A) {
			for (var v = t.header ? {} : [], g = 0; g < w.length; g++) {
				var u = g,
					D = w[g],
					D = ((m, b) =>
						((O) => (
							t.dynamicTypingFunction &&
								t.dynamicTyping[O] === void 0 &&
								(t.dynamicTyping[O] = t.dynamicTypingFunction(O)),
							(t.dynamicTyping[O] || t.dynamicTyping) === !0
						))(m)
							? b === "true" ||
								b === "TRUE" ||
								(b !== "false" &&
									b !== "FALSE" &&
									(((O) => {
										if (U.test(O) && ((O = parseFloat(O)), L < O && O < _)) return 1;
									})(b)
										? parseFloat(b)
										: N.test(b)
											? new Date(b)
											: b === ""
												? null
												: b))
							: b)(
						(u = t.header ? (g >= l.length ? "__parsed_extra" : l[g]) : u),
						(D = t.transform ? t.transform(D, u) : D),
					);
				u === "__parsed_extra" ? ((v[u] = v[u] || []), v[u].push(D)) : (v[u] = D);
			}
			return (
				t.header &&
					(g > l.length
						? q(
								"FieldMismatch",
								"TooManyFields",
								"Too many fields: expected " + l.length + " fields but parsed " + g,
								a + A,
							)
						: g < l.length &&
							q(
								"FieldMismatch",
								"TooFewFields",
								"Too few fields: expected " + l.length + " fields but parsed " + g,
								a + A,
							)),
				v
			);
		}
		var E;
		n &&
			(t.header || t.dynamicTyping || t.transform) &&
			((E = 1),
			!n.data.length || Array.isArray(n.data[0])
				? ((n.data = n.data.map(f)), (E = n.data.length))
				: (n.data = f(n.data, 0)),
			t.header && n.meta && (n.meta.fields = l),
			(a += E));
	}
	function S() {
		return t.header && l.length === 0;
	}
	function q(p, f, E, d) {
		((p = { type: p, code: f, message: E }), d !== void 0 && (p.row = d), n.errors.push(p));
	}
	(R(t.step) &&
		((r = t.step),
		(t.step = function (p) {
			((n = p),
				S()
					? k()
					: (k(),
						n.data.length !== 0 &&
							((M += p.data.length),
							t.preview && M > t.preview ? i.abort() : ((n.data = n.data[0]), r(n, y)))));
		})),
		(this.parse = function (p, f, E) {
			var d = t.quoteChar || '"',
				d =
					(t.newline || (t.newline = this.guessLineEndings(p, d)),
					(s = !1),
					t.delimiter
						? R(t.delimiter) && ((t.delimiter = t.delimiter(p)), (n.meta.delimiter = t.delimiter))
						: ((d = ((w, A, v, g, u) => {
								var D, m, b, O;
								u = u || [",", "	", "|", ";", o.RECORD_SEP, o.UNIT_SEP];
								for (var Z = 0; Z < u.length; Z++) {
									for (
										var B,
											V = u[Z],
											x = 0,
											K = 0,
											C = 0,
											j =
												((b = void 0),
												new ne({ comments: g, delimiter: V, newline: A, preview: 10 }).parse(w)),
											$ = 0;
										$ < j.data.length;
										$++
									)
										v && T(j.data[$])
											? C++
											: ((B = j.data[$].length),
												(K += B),
												b === void 0 ? (b = B) : 0 < B && ((x += Math.abs(B - b)), (b = B)));
									(0 < j.data.length && (K /= j.data.length - C),
										1.99 < K &&
											(m === void 0 || x < m || (x === m && O < K)) &&
											((m = x), (D = V), (O = K)));
								}
								return { successful: !!(t.delimiter = D), bestDelimiter: D };
							})(p, t.newline, t.skipEmptyLines, t.comments, t.delimitersToGuess)).successful
								? (t.delimiter = d.bestDelimiter)
								: ((s = !0), (t.delimiter = o.DefaultDelimiter)),
							(n.meta.delimiter = t.delimiter)),
					se(t));
			return (
				(d.header = S()),
				t.preview && t.header && d.preview++,
				(e = p),
				(i = new ne(d)),
				(n = i.parse(e, f, E)),
				k(),
				F ? { meta: { paused: !0 } } : n || { meta: { paused: !1 } }
			);
		}),
		(this.paused = function () {
			return F;
		}),
		(this.pause = function () {
			((F = !0), i.abort(), (e = R(t.chunk) ? "" : e.substring(i.getCharIndex())));
		}),
		(this.resume = function () {
			y.streamer._halted ? ((F = !1), y.streamer.parseChunk(e, !0)) : setTimeout(y.resume, 3);
		}),
		(this.aborted = function () {
			return h;
		}),
		(this.abort = function () {
			((h = !0), i.abort(), (n.meta.aborted = !0), R(t.complete) && t.complete(n), (e = ""));
		}),
		(this.guessLineEndings = function (w, d) {
			w = w.substring(0, 1048576);
			var d = new RegExp(X(d) + "([^]*?)" + X(d), "gm"),
				E = (w = w.replace(d, "")).split("\r"),
				d = w.split(`
`),
				w = 1 < d.length && d[0].length < E[0].length;
			if (E.length === 1 || w)
				return `
`;
			for (var A = 0, v = 0; v < E.length; v++)
				E[v][0] ===
					`
` && A++;
			return A >= E.length / 2
				? `\r
`
				: "\r";
		}));
});
/** @line 7 */
(function c(e) {
	var t,
		i,
		r,
		n,
		s = /^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,
		o =
			/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,
		h = this,
		u = 0,
		d = 0,
		l = !1,
		f = !1,
		c = [],
		g = { data: [], errors: [], meta: {} };
	function m(t) {
		return "greedy" === e.skipEmptyLines
			? "" === t.join("").trim()
			: 1 === t.length && 0 === t[0].length;
	}
	function y() {
		if (
			(g &&
				r &&
				(E(
					"Delimiter",
					"UndetectableDelimiter",
					"Unable to auto-detect delimiting character; defaulted to '" + a.DefaultDelimiter + "'",
				),
				(r = !1)),
			e.skipEmptyLines &&
				(g.data = g.data.filter(function (e) {
					return !m(e);
				})),
			b())
		) {
			let e = function (e) {
				c.push(e);
			};
			if (g)
				if (Array.isArray(g.data[0])) {
					for (var t, i = 0; b() && i < g.data.length; i++) g.data[i].forEach(e);
					g.data.splice(0, 1);
				} else g.data.forEach(e);
		}
		function n(t, i) {
			for (var r = e.header ? {} : [], n = 0; n < t.length; n++) {
				var a,
					h,
					u = n,
					l = t[n],
					l =
						((a = u = e.header ? (n >= c.length ? "__parsed_extra" : c[n]) : u),
						(h = l = e.transform ? e.transform(l, u) : l),
						(e.dynamicTypingFunction &&
							void 0 === e.dynamicTyping[a] &&
							(e.dynamicTyping[a] = e.dynamicTypingFunction(a)),
						!0 === (e.dynamicTyping[a] || e.dynamicTyping))
							? "true" === h ||
								"TRUE" === h ||
								("false" !== h &&
									"FALSE" !== h &&
									(((e) => {
										if (
											s.test(e) &&
											-0x20000000000000 < (e = parseFloat(e)) &&
											e < 0x20000000000000
										)
											return 1;
									})(h)
										? parseFloat(h)
										: o.test(h)
											? new Date(h)
											: "" === h
												? null
												: h))
							: h);
				"__parsed_extra" === u ? ((r[u] = r[u] || []), r[u].push(l)) : (r[u] = l);
			}
			return (
				e.header &&
					(n > c.length
						? E(
								"FieldMismatch",
								"TooManyFields",
								"Too many fields: expected " + c.length + " fields but parsed " + n,
								d + i,
							)
						: n < c.length &&
							E(
								"FieldMismatch",
								"TooFewFields",
								"Too few fields: expected " + c.length + " fields but parsed " + n,
								d + i,
							)),
				r
			);
		}
		g &&
			(e.header || e.dynamicTyping || e.transform) &&
			((t = 1),
			!g.data.length || Array.isArray(g.data[0])
				? ((g.data = g.data.map(n)), (t = g.data.length))
				: (g.data = n(g.data, 0)),
			e.header && g.meta && (g.meta.fields = c),
			(d += t));
	}
	function b() {
		return e.header && 0 === c.length;
	}
	function E(e, t, i, r) {
		((e = { type: e, code: t, message: i }), void 0 !== r && (e.row = r), g.errors.push(e));
	}
	(w(e.step) &&
		((n = e.step),
		(e.step = function (t) {
			((g = t),
				b()
					? y()
					: (y(),
						0 !== g.data.length &&
							((u += t.data.length),
							e.preview && u > e.preview ? i.abort() : ((g.data = g.data[0]), n(g, h)))));
		})),
		(this.parse = function (n, s, o) {
			var h = e.quoteChar || '"',
				h =
					(e.newline || (e.newline = this.guessLineEndings(n, h)),
					(r = !1),
					e.delimiter
						? w(e.delimiter) && ((e.delimiter = e.delimiter(n)), (g.meta.delimiter = e.delimiter))
						: ((h = ((t, i, r, n, s) => {
								var o, h, u, d;
								s = s || [",", "	", "|", ";", a.RECORD_SEP, a.UNIT_SEP];
								for (var l = 0; l < s.length; l++) {
									for (
										var f,
											c = s[l],
											p = 0,
											g = 0,
											y = 0,
											k =
												((u = void 0),
												new _({ comments: n, delimiter: c, newline: i, preview: 10 }).parse(t)),
											b = 0;
										b < k.data.length;
										b++
									)
										r && m(k.data[b])
											? y++
											: ((g += f = k.data[b].length),
												void 0 === u ? (u = f) : 0 < f && ((p += Math.abs(f - u)), (u = f)));
									(0 < k.data.length && (g /= k.data.length - y),
										1.99 < g &&
											(void 0 === h || p < h || (p === h && d < g)) &&
											((h = p), (o = c), (d = g)));
								}
								return { successful: !!(e.delimiter = o), bestDelimiter: o };
							})(n, e.newline, e.skipEmptyLines, e.comments, e.delimitersToGuess)).successful
								? (e.delimiter = h.bestDelimiter)
								: ((r = !0), (e.delimiter = a.DefaultDelimiter)),
							(g.meta.delimiter = e.delimiter)),
					k(e));
			return (
				(h.header = b()),
				e.preview && e.header && h.preview++,
				(t = n),
				(g = (i = new _(h)).parse(t, s, o)),
				y(),
				l ? { meta: { paused: !0 } } : g || { meta: { paused: !1 } }
			);
		}),
		(this.paused = function () {
			return l;
		}),
		(this.pause = function () {
			((l = !0), i.abort(), (t = w(e.chunk) ? "" : t.substring(i.getCharIndex())));
		}),
		(this.resume = function () {
			h.streamer._halted ? ((l = !1), h.streamer.parseChunk(t, !0)) : setTimeout(h.resume, 3);
		}),
		(this.aborted = function () {
			return f;
		}),
		(this.abort = function () {
			((f = !0), i.abort(), (g.meta.aborted = !0), w(e.complete) && e.complete(g), (t = ""));
		}),
		(this.guessLineEndings = function (e, t) {
			e = e.substring(0, 1048576);
			var t = RegExp(p(t) + "([^]*?)" + p(t), "gm"),
				i = (e = e.replace(t, "")).split("\r"),
				t = e.split("\n"),
				e = 1 < t.length && t[0].length < i[0].length;
			if (1 === i.length || e) return "\n";
			for (var r = 0, n = 0; n < i.length; n++) "\n" === i[n][0] && r++;
			return r >= i.length / 2 ? "\r\n" : "\r";
		}));
});
/** @line 7 */
(function _2() {
	if (
		(p2 &&
			a2 &&
			(k(
				"Delimiter",
				"UndetectableDelimiter",
				"Unable to auto-detect delimiting character; defaulted to '" + w.DefaultDelimiter + "'",
			),
			(a2 = false)),
		m2.skipEmptyLines &&
			(p2.data = p2.data.filter(function (e3) {
				return !y(e3);
			})),
		g2())
	) {
		let t3 = function (e3) {
			c2.push(e3);
		};
		var t2 = t3;
		if (p2)
			if (Array.isArray(p2.data[0])) {
				for (var e2 = 0; g2() && e2 < p2.data.length; e2++) p2.data[e2].forEach(t3);
				p2.data.splice(0, 1);
			} else p2.data.forEach(t3);
	}
	function i3(e3, t3) {
		for (var i4 = m2.header ? {} : [], r4 = 0; r4 < e3.length; r4++) {
			var n3 = r4,
				s3 = e3[r4],
				s3 = ((e4, t4) =>
					((e5) => (
						m2.dynamicTypingFunction &&
							void 0 === m2.dynamicTyping[e5] &&
							(m2.dynamicTyping[e5] = m2.dynamicTypingFunction(e5)),
						true === (m2.dynamicTyping[e5] || m2.dynamicTyping)
					))(e4)
						? "true" === t4 ||
							"TRUE" === t4 ||
							("false" !== t4 &&
								"FALSE" !== t4 &&
								(((e5) => {
									if (u2.test(e5)) {
										e5 = parseFloat(e5);
										if (h2 < e5 && e5 < o2) return 1;
									}
								})(t4)
									? parseFloat(t4)
									: d2.test(t4)
										? new Date(t4)
										: "" === t4
											? null
											: t4))
						: t4)(
					(n3 = m2.header ? (r4 >= c2.length ? "__parsed_extra" : c2[r4]) : n3),
					(s3 = m2.transform ? m2.transform(s3, n3) : s3),
				);
			"__parsed_extra" === n3 ? ((i4[n3] = i4[n3] || []), i4[n3].push(s3)) : (i4[n3] = s3);
		}
		return (
			m2.header &&
				(r4 > c2.length
					? k(
							"FieldMismatch",
							"TooManyFields",
							"Too many fields: expected " + c2.length + " fields but parsed " + r4,
							l2 + t3,
						)
					: r4 < c2.length &&
						k(
							"FieldMismatch",
							"TooFewFields",
							"Too few fields: expected " + c2.length + " fields but parsed " + r4,
							l2 + t3,
						)),
			i4
		);
	}
	var r3;
	p2 &&
		(m2.header || m2.dynamicTyping || m2.transform) &&
		((r3 = 1),
		!p2.data.length || Array.isArray(p2.data[0])
			? ((p2.data = p2.data.map(i3)), (r3 = p2.data.length))
			: (p2.data = i3(p2.data, 0)),
		m2.header && p2.meta && (p2.meta.fields = c2),
		(l2 += r3));
});
/** @line 7 */
(function k() {
	if (
		(n &&
			s &&
			(q(
				"Delimiter",
				"UndetectableDelimiter",
				"Unable to auto-detect delimiting character; defaulted to '" + o.DefaultDelimiter + "'",
			),
			(s = !1)),
		t.skipEmptyLines &&
			(n.data = n.data.filter(function (w) {
				return !T(w);
			})),
		S())
	) {
		let w = function (A) {
			l.push(A);
		};
		var d = w;
		if (n)
			if (Array.isArray(n.data[0])) {
				for (var p = 0; S() && p < n.data.length; p++) n.data[p].forEach(w);
				n.data.splice(0, 1);
			} else n.data.forEach(w);
	}
	function f(w, A) {
		for (var v = t.header ? {} : [], g = 0; g < w.length; g++) {
			var u = g,
				D = w[g],
				D = ((m, b) =>
					((O) => (
						t.dynamicTypingFunction &&
							t.dynamicTyping[O] === void 0 &&
							(t.dynamicTyping[O] = t.dynamicTypingFunction(O)),
						(t.dynamicTyping[O] || t.dynamicTyping) === !0
					))(m)
						? b === "true" ||
							b === "TRUE" ||
							(b !== "false" &&
								b !== "FALSE" &&
								(((O) => {
									if (U.test(O) && ((O = parseFloat(O)), L < O && O < _)) return 1;
								})(b)
									? parseFloat(b)
									: N.test(b)
										? new Date(b)
										: b === ""
											? null
											: b))
						: b)(
					(u = t.header ? (g >= l.length ? "__parsed_extra" : l[g]) : u),
					(D = t.transform ? t.transform(D, u) : D),
				);
			u === "__parsed_extra" ? ((v[u] = v[u] || []), v[u].push(D)) : (v[u] = D);
		}
		return (
			t.header &&
				(g > l.length
					? q(
							"FieldMismatch",
							"TooManyFields",
							"Too many fields: expected " + l.length + " fields but parsed " + g,
							a + A,
						)
					: g < l.length &&
						q(
							"FieldMismatch",
							"TooFewFields",
							"Too few fields: expected " + l.length + " fields but parsed " + g,
							a + A,
						)),
			v
		);
	}
	var E;
	n &&
		(t.header || t.dynamicTyping || t.transform) &&
		((E = 1),
		!n.data.length || Array.isArray(n.data[0])
			? ((n.data = n.data.map(f)), (E = n.data.length))
			: (n.data = f(n.data, 0)),
		t.header && n.meta && (n.meta.fields = l),
		(a += E));
});
/** @line 7 */
(function y() {
	if (
		(g &&
			r &&
			(E(
				"Delimiter",
				"UndetectableDelimiter",
				"Unable to auto-detect delimiting character; defaulted to '" + a.DefaultDelimiter + "'",
			),
			(r = !1)),
		e.skipEmptyLines &&
			(g.data = g.data.filter(function (e) {
				return !m(e);
			})),
		b())
	) {
		let e = function (e) {
			c.push(e);
		};
		if (g)
			if (Array.isArray(g.data[0])) {
				for (var t, i = 0; b() && i < g.data.length; i++) g.data[i].forEach(e);
				g.data.splice(0, 1);
			} else g.data.forEach(e);
	}
	function n(t, i) {
		for (var r = e.header ? {} : [], n = 0; n < t.length; n++) {
			var a,
				h,
				u = n,
				l = t[n],
				l =
					((a = u = e.header ? (n >= c.length ? "__parsed_extra" : c[n]) : u),
					(h = l = e.transform ? e.transform(l, u) : l),
					(e.dynamicTypingFunction &&
						void 0 === e.dynamicTyping[a] &&
						(e.dynamicTyping[a] = e.dynamicTypingFunction(a)),
					!0 === (e.dynamicTyping[a] || e.dynamicTyping))
						? "true" === h ||
							"TRUE" === h ||
							("false" !== h &&
								"FALSE" !== h &&
								(((e) => {
									if (s.test(e) && -0x20000000000000 < (e = parseFloat(e)) && e < 0x20000000000000)
										return 1;
								})(h)
									? parseFloat(h)
									: o.test(h)
										? new Date(h)
										: "" === h
											? null
											: h))
						: h);
			"__parsed_extra" === u ? ((r[u] = r[u] || []), r[u].push(l)) : (r[u] = l);
		}
		return (
			e.header &&
				(n > c.length
					? E(
							"FieldMismatch",
							"TooManyFields",
							"Too many fields: expected " + c.length + " fields but parsed " + n,
							d + i,
						)
					: n < c.length &&
						E(
							"FieldMismatch",
							"TooFewFields",
							"Too few fields: expected " + c.length + " fields but parsed " + n,
							d + i,
						)),
			r
		);
	}
	g &&
		(e.header || e.dynamicTyping || e.transform) &&
		((t = 1),
		!g.data.length || Array.isArray(g.data[0])
			? ((g.data = g.data.map(n)), (t = g.data.length))
			: (g.data = n(g.data, 0)),
		e.header && g.meta && (g.meta.fields = c),
		(d += t));
});
/** @line 7 */
(function i3(e3, t3) {
	for (var i4 = m2.header ? {} : [], r4 = 0; r4 < e3.length; r4++) {
		var n3 = r4,
			s3 = e3[r4],
			s3 = ((e4, t4) =>
				((e5) => (
					m2.dynamicTypingFunction &&
						void 0 === m2.dynamicTyping[e5] &&
						(m2.dynamicTyping[e5] = m2.dynamicTypingFunction(e5)),
					true === (m2.dynamicTyping[e5] || m2.dynamicTyping)
				))(e4)
					? "true" === t4 ||
						"TRUE" === t4 ||
						("false" !== t4 &&
							"FALSE" !== t4 &&
							(((e5) => {
								if (u2.test(e5)) {
									e5 = parseFloat(e5);
									if (h2 < e5 && e5 < o2) return 1;
								}
							})(t4)
								? parseFloat(t4)
								: d2.test(t4)
									? new Date(t4)
									: "" === t4
										? null
										: t4))
					: t4)(
				(n3 = m2.header ? (r4 >= c2.length ? "__parsed_extra" : c2[r4]) : n3),
				(s3 = m2.transform ? m2.transform(s3, n3) : s3),
			);
		"__parsed_extra" === n3 ? ((i4[n3] = i4[n3] || []), i4[n3].push(s3)) : (i4[n3] = s3);
	}
	return (
		m2.header &&
			(r4 > c2.length
				? k(
						"FieldMismatch",
						"TooManyFields",
						"Too many fields: expected " + c2.length + " fields but parsed " + r4,
						l2 + t3,
					)
				: r4 < c2.length &&
					k(
						"FieldMismatch",
						"TooFewFields",
						"Too few fields: expected " + c2.length + " fields but parsed " + r4,
						l2 + t3,
					)),
		i4
	);
});
/** @line 7 */
(function f(w, A) {
	for (var v = t.header ? {} : [], g = 0; g < w.length; g++) {
		var u = g,
			D = w[g],
			D = ((m, b) =>
				((O) => (
					t.dynamicTypingFunction &&
						t.dynamicTyping[O] === void 0 &&
						(t.dynamicTyping[O] = t.dynamicTypingFunction(O)),
					(t.dynamicTyping[O] || t.dynamicTyping) === !0
				))(m)
					? b === "true" ||
						b === "TRUE" ||
						(b !== "false" &&
							b !== "FALSE" &&
							(((O) => {
								if (U.test(O) && ((O = parseFloat(O)), L < O && O < _)) return 1;
							})(b)
								? parseFloat(b)
								: N.test(b)
									? new Date(b)
									: b === ""
										? null
										: b))
					: b)(
				(u = t.header ? (g >= l.length ? "__parsed_extra" : l[g]) : u),
				(D = t.transform ? t.transform(D, u) : D),
			);
		u === "__parsed_extra" ? ((v[u] = v[u] || []), v[u].push(D)) : (v[u] = D);
	}
	return (
		t.header &&
			(g > l.length
				? q(
						"FieldMismatch",
						"TooManyFields",
						"Too many fields: expected " + l.length + " fields but parsed " + g,
						a + A,
					)
				: g < l.length &&
					q(
						"FieldMismatch",
						"TooFewFields",
						"Too few fields: expected " + l.length + " fields but parsed " + g,
						a + A,
					)),
		v
	);
});
/** @line 7 */
(function n(t, i) {
	for (var r = e.header ? {} : [], n = 0; n < t.length; n++) {
		var a,
			h,
			u = n,
			l = t[n],
			l =
				((a = u = e.header ? (n >= c.length ? "__parsed_extra" : c[n]) : u),
				(h = l = e.transform ? e.transform(l, u) : l),
				(e.dynamicTypingFunction &&
					void 0 === e.dynamicTyping[a] &&
					(e.dynamicTyping[a] = e.dynamicTypingFunction(a)),
				!0 === (e.dynamicTyping[a] || e.dynamicTyping))
					? "true" === h ||
						"TRUE" === h ||
						("false" !== h &&
							"FALSE" !== h &&
							(((e) => {
								if (s.test(e) && -0x20000000000000 < (e = parseFloat(e)) && e < 0x20000000000000)
									return 1;
							})(h)
								? parseFloat(h)
								: o.test(h)
									? new Date(h)
									: "" === h
										? null
										: h))
					: h);
		"__parsed_extra" === u ? ((r[u] = r[u] || []), r[u].push(l)) : (r[u] = l);
	}
	return (
		e.header &&
			(n > c.length
				? E(
						"FieldMismatch",
						"TooManyFields",
						"Too many fields: expected " + c.length + " fields but parsed " + n,
						d + i,
					)
				: n < c.length &&
					E(
						"FieldMismatch",
						"TooFewFields",
						"Too few fields: expected " + c.length + " fields but parsed " + n,
						d + i,
					)),
		r
	);
});
/** @line 7 */
(e4, t4) =>
	((e5) => (
		m2.dynamicTypingFunction &&
			void 0 === m2.dynamicTyping[e5] &&
			(m2.dynamicTyping[e5] = m2.dynamicTypingFunction(e5)),
		true === (m2.dynamicTyping[e5] || m2.dynamicTyping)
	))(e4)
		? "true" === t4 ||
			"TRUE" === t4 ||
			("false" !== t4 &&
				"FALSE" !== t4 &&
				(((e5) => {
					if (u2.test(e5)) {
						e5 = parseFloat(e5);
						if (h2 < e5 && e5 < o2) return 1;
					}
				})(t4)
					? parseFloat(t4)
					: d2.test(t4)
						? new Date(t4)
						: "" === t4
							? null
							: t4))
		: t4;
/** @line 7 */
(m, b) =>
	((O) => (
		t.dynamicTypingFunction &&
			t.dynamicTyping[O] === void 0 &&
			(t.dynamicTyping[O] = t.dynamicTypingFunction(O)),
		(t.dynamicTyping[O] || t.dynamicTyping) === !0
	))(m)
		? b === "true" ||
			b === "TRUE" ||
			(b !== "false" &&
				b !== "FALSE" &&
				(((O) => {
					if (U.test(O) && ((O = parseFloat(O)), L < O && O < _)) return 1;
				})(b)
					? parseFloat(b)
					: N.test(b)
						? new Date(b)
						: b === ""
							? null
							: b))
		: b;
/** @line 7 */
(e5) => (
	m2.dynamicTypingFunction &&
		void 0 === m2.dynamicTyping[e5] &&
		(m2.dynamicTyping[e5] = m2.dynamicTypingFunction(e5)),
	true === (m2.dynamicTyping[e5] || m2.dynamicTyping)
);
/** @line 7 */
(O) => (
	t.dynamicTypingFunction &&
		t.dynamicTyping[O] === void 0 &&
		(t.dynamicTyping[O] = t.dynamicTypingFunction(O)),
	(t.dynamicTyping[O] || t.dynamicTyping) === !0
);
/** @line 7 */
(function () {
	((e = true), s2.abort(), (p2.meta.aborted = true), U(m2.complete) && m2.complete(p2), (n2 = ""));
});
/** @line 7 */
(function () {
	((h = !0), i.abort(), (n.meta.aborted = !0), R(t.complete) && t.complete(n), (e = ""));
});
/** @line 7 */
(function (e2, t2) {
	e2 = e2.substring(0, 1048576);
	var t2 = new RegExp(P(t2) + "([^]*?)" + P(t2), "gm"),
		i3 = (e2 = e2.replace(t2, "")).split("\r"),
		t2 = e2.split("\n"),
		e2 = 1 < t2.length && t2[0].length < i3[0].length;
	if (1 === i3.length || e2) return "\n";
	for (var r3 = 0, n3 = 0; n3 < i3.length; n3++) "\n" === i3[n3][0] && r3++;
	return r3 >= i3.length / 2 ? "\r\n" : "\r";
});
/** @line 7 */
(function (w, d) {
	w = w.substring(0, 1048576);
	var d = new RegExp(X(d) + "([^]*?)" + X(d), "gm"),
		E = (w = w.replace(d, "")).split("\r"),
		d = w.split(`
`),
		w = 1 < d.length && d[0].length < E[0].length;
	if (E.length === 1 || w)
		return `
`;
	for (var A = 0, v = 0; v < E.length; v++)
		E[v][0] ===
			`
` && A++;
	return A >= E.length / 2
		? `\r
`
		: "\r";
});
/** @line 7 */
(function (e, t) {
	e = e.substring(0, 1048576);
	var t = RegExp(p(t) + "([^]*?)" + p(t), "gm"),
		i = (e = e.replace(t, "")).split("\r"),
		t = e.split("\n"),
		e = 1 < t.length && t[0].length < i[0].length;
	if (1 === i.length || e) return "\n";
	for (var r = 0, n = 0; n < i.length; n++) "\n" === i[n][0] && r++;
	return r >= i.length / 2 ? "\r\n" : "\r";
});
/** @line 7 */
(function k(e2, t2, i3, r3) {
	e2 = { type: e2, code: t2, message: i3 };
	(void 0 !== r3 && (e2.row = r3), p2.errors.push(e2));
});
/** @line 7 */
(function q(p, f, E, d) {
	((p = { type: p, code: f, message: E }), d !== void 0 && (p.row = d), n.errors.push(p));
});
/** @line 7 */
(function E(e, t, i, r) {
	((e = { type: e, code: t, message: i }), void 0 !== r && (e.row = r), g.errors.push(e));
});
/** @line 7 */
(function (e2, t2, i3) {
	var r3 = m2.quoteChar || '"',
		r3 =
			(m2.newline || (m2.newline = this.guessLineEndings(e2, r3)),
			(a2 = false),
			m2.delimiter
				? U(m2.delimiter) && ((m2.delimiter = m2.delimiter(e2)), (p2.meta.delimiter = m2.delimiter))
				: ((r3 = ((e3, t3, i4, r4, n3) => {
						var s3, a3, o3, h3;
						n3 = n3 || [",", "	", "|", ";", w.RECORD_SEP, w.UNIT_SEP];
						for (var u3 = 0; u3 < n3.length; u3++) {
							for (
								var d3,
									l3 = n3[u3],
									f3 = 0,
									c3 = 0,
									p3 = 0,
									_3 =
										((o3 = void 0),
										new b({ comments: r4, delimiter: l3, newline: t3, preview: 10 }).parse(e3)),
									g3 = 0;
								g3 < _3.data.length;
								g3++
							)
								i4 && y(_3.data[g3])
									? p3++
									: ((d3 = _3.data[g3].length),
										(c3 += d3),
										void 0 === o3 ? (o3 = d3) : 0 < d3 && ((f3 += Math.abs(d3 - o3)), (o3 = d3)));
							(0 < _3.data.length && (c3 /= _3.data.length - p3),
								1.99 < c3 &&
									(void 0 === a3 || f3 < a3 || (f3 === a3 && h3 < c3)) &&
									((a3 = f3), (s3 = l3), (h3 = c3)));
						}
						return { successful: !!(m2.delimiter = s3), bestDelimiter: s3 };
					})(e2, m2.newline, m2.skipEmptyLines, m2.comments, m2.delimitersToGuess)).successful
						? (m2.delimiter = r3.bestDelimiter)
						: ((a2 = true), (m2.delimiter = w.DefaultDelimiter)),
					(p2.meta.delimiter = m2.delimiter)),
			E(m2));
	return (
		(r3.header = g2()),
		m2.preview && m2.header && r3.preview++,
		(n2 = e2),
		(s2 = new b(r3)),
		(p2 = s2.parse(n2, t2, i3)),
		_2(),
		f2 ? { meta: { paused: true } } : p2 || { meta: { paused: false } }
	);
});
/** @line 7 */
(function (p, f, E) {
	var d = t.quoteChar || '"',
		d =
			(t.newline || (t.newline = this.guessLineEndings(p, d)),
			(s = !1),
			t.delimiter
				? R(t.delimiter) && ((t.delimiter = t.delimiter(p)), (n.meta.delimiter = t.delimiter))
				: ((d = ((w, A, v, g, u) => {
						var D, m, b, O;
						u = u || [",", "	", "|", ";", o.RECORD_SEP, o.UNIT_SEP];
						for (var Z = 0; Z < u.length; Z++) {
							for (
								var B,
									V = u[Z],
									x = 0,
									K = 0,
									C = 0,
									j =
										((b = void 0),
										new ne({ comments: g, delimiter: V, newline: A, preview: 10 }).parse(w)),
									$ = 0;
								$ < j.data.length;
								$++
							)
								v && T(j.data[$])
									? C++
									: ((B = j.data[$].length),
										(K += B),
										b === void 0 ? (b = B) : 0 < B && ((x += Math.abs(B - b)), (b = B)));
							(0 < j.data.length && (K /= j.data.length - C),
								1.99 < K &&
									(m === void 0 || x < m || (x === m && O < K)) &&
									((m = x), (D = V), (O = K)));
						}
						return { successful: !!(t.delimiter = D), bestDelimiter: D };
					})(p, t.newline, t.skipEmptyLines, t.comments, t.delimitersToGuess)).successful
						? (t.delimiter = d.bestDelimiter)
						: ((s = !0), (t.delimiter = o.DefaultDelimiter)),
					(n.meta.delimiter = t.delimiter)),
			se(t));
	return (
		(d.header = S()),
		t.preview && t.header && d.preview++,
		(e = p),
		(i = new ne(d)),
		(n = i.parse(e, f, E)),
		k(),
		F ? { meta: { paused: !0 } } : n || { meta: { paused: !1 } }
	);
});
/** @line 7 */
(function (n, s, o) {
	var h = e.quoteChar || '"',
		h =
			(e.newline || (e.newline = this.guessLineEndings(n, h)),
			(r = !1),
			e.delimiter
				? w(e.delimiter) && ((e.delimiter = e.delimiter(n)), (g.meta.delimiter = e.delimiter))
				: ((h = ((t, i, r, n, s) => {
						var o, h, u, d;
						s = s || [",", "	", "|", ";", a.RECORD_SEP, a.UNIT_SEP];
						for (var l = 0; l < s.length; l++) {
							for (
								var f,
									c = s[l],
									p = 0,
									g = 0,
									y = 0,
									k =
										((u = void 0),
										new _({ comments: n, delimiter: c, newline: i, preview: 10 }).parse(t)),
									b = 0;
								b < k.data.length;
								b++
							)
								r && m(k.data[b])
									? y++
									: ((g += f = k.data[b].length),
										void 0 === u ? (u = f) : 0 < f && ((p += Math.abs(f - u)), (u = f)));
							(0 < k.data.length && (g /= k.data.length - y),
								1.99 < g &&
									(void 0 === h || p < h || (p === h && d < g)) &&
									((h = p), (o = c), (d = g)));
						}
						return { successful: !!(e.delimiter = o), bestDelimiter: o };
					})(n, e.newline, e.skipEmptyLines, e.comments, e.delimitersToGuess)).successful
						? (e.delimiter = h.bestDelimiter)
						: ((r = !0), (e.delimiter = a.DefaultDelimiter)),
					(g.meta.delimiter = e.delimiter)),
			k(e));
	return (
		(h.header = b()),
		e.preview && e.header && h.preview++,
		(t = n),
		(g = (i = new _(h)).parse(t, s, o)),
		y(),
		l ? { meta: { paused: !0 } } : g || { meta: { paused: !1 } }
	);
});
/** @line 7 */
(e3, t3, i4, r4, n3) => {
	var s3, a3, o3, h3;
	n3 = n3 || [",", "	", "|", ";", w.RECORD_SEP, w.UNIT_SEP];
	for (var u3 = 0; u3 < n3.length; u3++) {
		for (
			var d3,
				l3 = n3[u3],
				f3 = 0,
				c3 = 0,
				p3 = 0,
				_3 =
					((o3 = void 0),
					new b({ comments: r4, delimiter: l3, newline: t3, preview: 10 }).parse(e3)),
				g3 = 0;
			g3 < _3.data.length;
			g3++
		)
			i4 && y(_3.data[g3])
				? p3++
				: ((d3 = _3.data[g3].length),
					(c3 += d3),
					void 0 === o3 ? (o3 = d3) : 0 < d3 && ((f3 += Math.abs(d3 - o3)), (o3 = d3)));
		(0 < _3.data.length && (c3 /= _3.data.length - p3),
			1.99 < c3 &&
				(void 0 === a3 || f3 < a3 || (f3 === a3 && h3 < c3)) &&
				((a3 = f3), (s3 = l3), (h3 = c3)));
	}
	return { successful: !!(m2.delimiter = s3), bestDelimiter: s3 };
};
/** @line 7 */
(w, A, v, g, u) => {
	var D, m, b, O;
	u = u || [",", "	", "|", ";", o.RECORD_SEP, o.UNIT_SEP];
	for (var Z = 0; Z < u.length; Z++) {
		for (
			var B,
				V = u[Z],
				x = 0,
				K = 0,
				C = 0,
				j = ((b = void 0), new ne({ comments: g, delimiter: V, newline: A, preview: 10 }).parse(w)),
				$ = 0;
			$ < j.data.length;
			$++
		)
			v && T(j.data[$])
				? C++
				: ((B = j.data[$].length),
					(K += B),
					b === void 0 ? (b = B) : 0 < B && ((x += Math.abs(B - b)), (b = B)));
		(0 < j.data.length && (K /= j.data.length - C),
			1.99 < K && (m === void 0 || x < m || (x === m && O < K)) && ((m = x), (D = V), (O = K)));
	}
	return { successful: !!(t.delimiter = D), bestDelimiter: D };
};
/** @line 7 */
(t, i, r, n, s) => {
	var o, h, u, d;
	s = s || [",", "	", "|", ";", a.RECORD_SEP, a.UNIT_SEP];
	for (var l = 0; l < s.length; l++) {
		for (
			var f,
				c = s[l],
				p = 0,
				g = 0,
				y = 0,
				k = ((u = void 0), new _({ comments: n, delimiter: c, newline: i, preview: 10 }).parse(t)),
				b = 0;
			b < k.data.length;
			b++
		)
			r && m(k.data[b])
				? y++
				: ((g += f = k.data[b].length),
					void 0 === u ? (u = f) : 0 < f && ((p += Math.abs(f - u)), (u = f)));
		(0 < k.data.length && (g /= k.data.length - y),
			1.99 < g && (void 0 === h || p < h || (p === h && d < g)) && ((h = p), (o = c), (d = g)));
	}
	return { successful: !!(e.delimiter = o), bestDelimiter: o };
};
/** @line 7 */
(function () {
	((F = !0), i.abort(), (e = R(t.chunk) ? "" : e.substring(i.getCharIndex())));
});
/** @line 7 */
(function (e2) {
	((p2 = e2),
		g2()
			? _2()
			: (_2(),
				0 !== p2.data.length &&
					((r2 += e2.data.length),
					m2.preview && r2 > m2.preview ? s2.abort() : ((p2.data = p2.data[0]), t(p2, i2)))));
});
/** @line 7 */
(function (p) {
	((n = p),
		S()
			? k()
			: (k(),
				n.data.length !== 0 &&
					((M += p.data.length),
					t.preview && M > t.preview ? i.abort() : ((n.data = n.data[0]), r(n, y)))));
});
/** @line 7 */
(function y(e2) {
	return "greedy" === m2.skipEmptyLines
		? "" === e2.join("").trim()
		: 1 === e2.length && 0 === e2[0].length;
});
/** @line 7 */
(function T(p) {
	return t.skipEmptyLines === "greedy"
		? p.join("").trim() === ""
		: p.length === 1 && p[0].length === 0;
});
/** @line 7 */
(function l(e) {
	((e = e || {}).chunkSize || (e.chunkSize = w.LocalChunkSize), u.call(this, e));
	var i2,
		r2,
		n2 = "undefined" != typeof FileReader;
	((this.stream = function (e2) {
		((this._input = e2),
			(r2 = e2.slice || e2.webkitSlice || e2.mozSlice),
			n2
				? (((i2 = new FileReader()).onload = m(this._chunkLoaded, this)),
					(i2.onerror = m(this._chunkError, this)))
				: (i2 = new FileReaderSync()),
			this._nextChunk());
	}),
		(this._nextChunk = function () {
			this._finished ||
				(this._config.preview && !(this._rowCount < this._config.preview)) ||
				this._readChunk();
		}),
		(this._readChunk = function () {
			var e2 = this._input,
				t =
					(this._config.chunkSize &&
						((t = Math.min(this._start + this._config.chunkSize, this._input.size)),
						(e2 = r2.call(e2, this._start, t))),
					i2.readAsText(e2, this._config.encoding));
			n2 || this._chunkLoaded({ target: { result: t } });
		}),
		(this._chunkLoaded = function (e2) {
			((this._start += this._config.chunkSize),
				(this._finished = !this._config.chunkSize || this._start >= this._input.size),
				this.parseChunk(e2.target.result));
		}),
		(this._chunkError = function () {
			this._sendError(i2.error);
		}));
});
/** @line 7 */
(function ie(t) {
	((t = t || {}).chunkSize || (t.chunkSize = o.LocalChunkSize), H.call(this, t));
	var e,
		i,
		s = typeof FileReader < "u";
	((this.stream = function (r) {
		((this._input = r),
			(i = r.slice || r.webkitSlice || r.mozSlice),
			s
				? (((e = new FileReader()).onload = Q(this._chunkLoaded, this)),
					(e.onerror = Q(this._chunkError, this)))
				: (e = new FileReaderSync()),
			this._nextChunk());
	}),
		(this._nextChunk = function () {
			this._finished ||
				(this._config.preview && !(this._rowCount < this._config.preview)) ||
				this._readChunk();
		}),
		(this._readChunk = function () {
			var r = this._input,
				_ =
					(this._config.chunkSize &&
						((_ = Math.min(this._start + this._config.chunkSize, this._input.size)),
						(r = i.call(r, this._start, _))),
					e.readAsText(r, this._config.encoding));
			s || this._chunkLoaded({ target: { result: _ } });
		}),
		(this._chunkLoaded = function (r) {
			((this._start += this._config.chunkSize),
				(this._finished = !this._config.chunkSize || this._start >= this._input.size),
				this.parseChunk(r.target.result));
		}),
		(this._chunkError = function () {
			this._sendError(e.error);
		}));
});
/** @line 7 */
(function d(e) {
	((e = e || {}).chunkSize || (e.chunkSize = a.LocalChunkSize), h.call(this, e));
	var t,
		i,
		r = "u" > typeof FileReader;
	((this.stream = function (e) {
		((this._input = e),
			(i = e.slice || e.webkitSlice || e.mozSlice),
			r
				? (((t = new FileReader()).onload = b(this._chunkLoaded, this)),
					(t.onerror = b(this._chunkError, this)))
				: (t = new FileReaderSync()),
			this._nextChunk());
	}),
		(this._nextChunk = function () {
			this._finished ||
				(this._config.preview && !(this._rowCount < this._config.preview)) ||
				this._readChunk();
		}),
		(this._readChunk = function () {
			var e = this._input,
				n =
					(this._config.chunkSize &&
						((n = Math.min(this._start + this._config.chunkSize, this._input.size)),
						(e = i.call(e, this._start, n))),
					t.readAsText(e, this._config.encoding));
			r || this._chunkLoaded({ target: { result: n } });
		}),
		(this._chunkLoaded = function (e) {
			((this._start += this._config.chunkSize),
				(this._finished = !this._config.chunkSize || this._start >= this._input.size),
				this.parseChunk(e.target.result));
		}),
		(this._chunkError = function () {
			this._sendError(t.error);
		}));
});
/** @line 7 */
(function (e2) {
	((this._start += this._config.chunkSize),
		(this._finished = !this._config.chunkSize || this._start >= this._input.size),
		this.parseChunk(e2.target.result));
});
/** @line 7 */
(function () {
	var e2 = this._input,
		t =
			(this._config.chunkSize &&
				((t = Math.min(this._start + this._config.chunkSize, this._input.size)),
				(e2 = r2.call(e2, this._start, t))),
			i2.readAsText(e2, this._config.encoding));
	n2 || this._chunkLoaded({ target: { result: t } });
});
/** @line 7 */
(function (e2) {
	((this._input = e2),
		(r2 = e2.slice || e2.webkitSlice || e2.mozSlice),
		n2
			? (((i2 = new FileReader()).onload = m(this._chunkLoaded, this)),
				(i2.onerror = m(this._chunkError, this)))
			: (i2 = new FileReaderSync()),
		this._nextChunk());
});
/** @line 7 */
(function (e) {
	e = e.data;
	void 0 === w.WORKER_ID && e && (w.WORKER_ID = e.workerId);
	"string" == typeof e.input
		? n.postMessage({ workerId: w.WORKER_ID, results: w.parse(e.input, e.config), finished: true })
		: ((n.File && e.input instanceof File) || e.input instanceof Object) &&
			(e = w.parse(e.input, e.config)) &&
			n.postMessage({ workerId: w.WORKER_ID, results: e, finished: true });
});
/** @line 7 */
(function (t) {
	((t = t.data),
		o.WORKER_ID === void 0 && t && (o.WORKER_ID = t.workerId),
		typeof t.input == "string"
			? c.postMessage({ workerId: o.WORKER_ID, results: o.parse(t.input, t.config), finished: !0 })
			: ((c.File && t.input instanceof File) || t.input instanceof Object) &&
				(t = o.parse(t.input, t.config)) &&
				c.postMessage({ workerId: o.WORKER_ID, results: t, finished: !0 }));
});
/** @line 7 */
(function (e) {
	((e = e.data),
		void 0 === a.WORKER_ID && e && (a.WORKER_ID = e.workerId),
		"string" == typeof e.input
			? t.postMessage({ workerId: a.WORKER_ID, results: a.parse(e.input, e.config), finished: !0 })
			: ((t.File && e.input instanceof File) || e.input instanceof Object) &&
				(e = a.parse(e.input, e.config)) &&
				t.postMessage({ workerId: a.WORKER_ID, results: e, finished: !0 }));
});
/** @line 7 */
(function p(e) {
	var t = e.data,
		i2 = o[t.workerId],
		r2 = false;
	if (t.error) i2.userError(t.error, t.file);
	else if (t.results && t.results.data) {
		var n2 = {
			abort: function () {
				((r2 = true), _(t.workerId, { data: [], errors: [], meta: { aborted: true } }));
			},
			pause: g,
			resume: g,
		};
		if (U(i2.userStep)) {
			for (
				var s2 = 0;
				s2 < t.results.data.length &&
				(i2.userStep(
					{ data: t.results.data[s2], errors: t.results.errors, meta: t.results.meta },
					n2,
				),
				!r2);
				s2++
			);
			delete t.results;
		} else U(i2.userChunk) && (i2.userChunk(t.results, n2, t.file), delete t.results);
	}
	t.finished && !r2 && _(t.workerId, t.results);
});
/** @line 7 */
(function ye(t) {
	var e = t.data,
		i = P[e.workerId],
		s = !1;
	if (e.error) i.userError(e.error, e.file);
	else if (e.results && e.results.data) {
		var r = {
			abort: function () {
				((s = !0), fe(e.workerId, { data: [], errors: [], meta: { aborted: !0 } }));
			},
			pause: ce,
			resume: ce,
		};
		if (R(i.userStep)) {
			for (
				var _ = 0;
				_ < e.results.data.length &&
				(i.userStep({ data: e.results.data[_], errors: e.results.errors, meta: e.results.meta }, r),
				!s);
				_++
			);
			delete e.results;
		} else R(i.userChunk) && (i.userChunk(e.results, r, e.file), delete e.results);
	}
	e.finished && !s && fe(e.workerId, e.results);
});
/** @line 7 */
(function (e, t) {
	var i2 = (t = t || {}).dynamicTyping || false;
	U(i2) && ((t.dynamicTypingFunction = i2), (i2 = {}));
	if (
		((t.dynamicTyping = i2),
		(t.transform = !!U(t.transform) && t.transform),
		void 0 !== t.downloadTimeout)
	) {
		var i2 = parseInt(t.downloadTimeout);
		if (isNaN(i2))
			throw new Error(
				"Config downloadTimeout value (" + t.downloadTimeout + ") not parsable by parseInt(val).",
			);
		t.downloadTimeout = i2;
	}
	if (!t.worker || !w.WORKERS_SUPPORTED)
		return (
			(i2 = null),
			w.NODE_STREAM_INPUT,
			"string" == typeof e
				? ((e = q(e)), (i2 = new (t.download ? d : f)(t)))
				: true === e.readable && U(e.read) && U(e.on)
					? (i2 = new c(t))
					: ((n.File && e instanceof File) || e instanceof Object) && (i2 = new l(t)),
			i2.stream(e)
		);
	(((i2 = (() => {
		var e2;
		return (
			!!w.WORKERS_SUPPORTED &&
			((e2 = (() => {
				var e3 = n.URL || n.webkitURL || null,
					t2 = r.toString();
				return (
					w.BLOB_URL ||
					(w.BLOB_URL = e3.createObjectURL(
						new Blob(
							[
								"var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ",
								"(",
								t2,
								")();",
							],
							{ type: "text/javascript" },
						),
					))
				);
			})()),
			((e2 = new n.Worker(e2)).onmessage = p),
			(e2.id = h++),
			(o[e2.id] = e2))
		);
	})()).userStep = t.step),
		(i2.userChunk = t.chunk),
		(i2.userComplete = t.complete),
		(i2.userError = t.error),
		(t.step = U(t.step)),
		(t.chunk = U(t.chunk)),
		(t.complete = U(t.complete)),
		(t.error = U(t.error)),
		delete t.worker,
		i2.postMessage({ input: e, config: t, workerId: i2.id }));
});
/** @line 7 */
(function (t, e) {
	var i = (e = e || {}).dynamicTyping || !1;
	if (
		(R(i) && ((e.dynamicTypingFunction = i), (i = {})),
		(e.dynamicTyping = i),
		(e.transform = !!R(e.transform) && e.transform),
		e.downloadTimeout !== void 0)
	) {
		var i = parseInt(e.downloadTimeout);
		if (isNaN(i))
			throw new Error(
				"Config downloadTimeout value (" + e.downloadTimeout + ") not parsable by parseInt(val).",
			);
		e.downloadTimeout = i;
	}
	if (!e.worker || !o.WORKERS_SUPPORTED)
		return (
			(i = null),
			o.NODE_STREAM_INPUT,
			typeof t == "string"
				? ((t = de(t)), (i = new (e.download ? te : Y)(e)))
				: t.readable === !0 && R(t.read) && R(t.on)
					? (i = new re(e))
					: ((c.File && t instanceof File) || t instanceof Object) && (i = new ie(e)),
			i.stream(t)
		);
	(((i = (() => {
		var s;
		return (
			!!o.WORKERS_SUPPORTED &&
			((s = (() => {
				var r = c.URL || c.webkitURL || null,
					_ = I.toString();
				return (
					o.BLOB_URL ||
					(o.BLOB_URL = r.createObjectURL(
						new Blob(
							[
								"var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ",
								"(",
								_,
								")();",
							],
							{ type: "text/javascript" },
						),
					))
				);
			})()),
			((s = new c.Worker(s)).onmessage = ye),
			(s.id = me++),
			(P[s.id] = s))
		);
	})()).userStep = e.step),
		(i.userChunk = e.chunk),
		(i.userComplete = e.complete),
		(i.userError = e.error),
		(e.step = R(e.step)),
		(e.chunk = R(e.chunk)),
		(e.complete = R(e.complete)),
		(e.error = R(e.error)),
		delete e.worker,
		i.postMessage({ input: t, config: e, workerId: i.id }));
});
/** @line 7 */
(function (i, r) {
	var h,
		c,
		p,
		_ = (r = r || {}).dynamicTyping || !1;
	if (
		(w(_) && ((r.dynamicTypingFunction = _), (_ = {})),
		(r.dynamicTyping = _),
		(r.transform = !!w(r.transform) && r.transform),
		void 0 !== r.downloadTimeout)
	) {
		var _ = parseInt(r.downloadTimeout);
		if (isNaN(_))
			throw Error(
				"Config downloadTimeout value (" + r.downloadTimeout + ") not parsable by parseInt(val).",
			);
		r.downloadTimeout = _;
	}
	if (!r.worker || !a.WORKERS_SUPPORTED)
		return (
			(_ = null),
			a.NODE_STREAM_INPUT,
			"string" == typeof i
				? ((i = o(i)), (_ = new (r.download ? u : l)(r)))
				: !0 === i.readable && w(i.read) && w(i.on)
					? (_ = new f(r))
					: ((t.File && i instanceof File) || i instanceof Object) && (_ = new d(r)),
			_.stream(i)
		);
	(((_ =
		!!a.WORKERS_SUPPORTED &&
		((c = t.URL || t.webkitURL || null),
		(p = e.toString()),
		(h =
			a.BLOB_URL ||
			(a.BLOB_URL = c.createObjectURL(
				new Blob(
					[
						"var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ",
						"(",
						p,
						")();",
					],
					{ type: "text/javascript" },
				),
			))),
		((h = new t.Worker(h)).onmessage = g),
		(h.id = s++),
		(n[h.id] = h))).userStep = r.step),
		(_.userChunk = r.chunk),
		(_.userComplete = r.complete),
		(_.userError = r.error),
		(r.step = w(r.step)),
		(r.chunk = w(r.chunk)),
		(r.complete = w(r.complete)),
		(r.error = w(r.error)),
		delete r.worker,
		_.postMessage({ input: i, config: r, workerId: _.id }));
});
/** @line 7 */
() => {
	var e2;
	return (
		!!w.WORKERS_SUPPORTED &&
		((e2 = (() => {
			var e3 = n.URL || n.webkitURL || null,
				t2 = r.toString();
			return (
				w.BLOB_URL ||
				(w.BLOB_URL = e3.createObjectURL(
					new Blob(
						[
							"var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ",
							"(",
							t2,
							")();",
						],
						{ type: "text/javascript" },
					),
				))
			);
		})()),
		((e2 = new n.Worker(e2)).onmessage = p),
		(e2.id = h++),
		(o[e2.id] = e2))
	);
};
/** @line 7 */
() => {
	var e3 = n.URL || n.webkitURL || null,
		t2 = r.toString();
	return (
		w.BLOB_URL ||
		(w.BLOB_URL = e3.createObjectURL(
			new Blob(
				[
					"var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ",
					"(",
					t2,
					")();",
				],
				{ type: "text/javascript" },
			),
		))
	);
};
/** @line 7 */
(function u(e) {
	((this._handle = null),
		(this._finished = false),
		(this._completed = false),
		(this._halted = false),
		(this._input = null),
		(this._baseIndex = 0),
		(this._partialLine = ""),
		(this._rowCount = 0),
		(this._start = 0),
		(this._nextChunk = null),
		(this.isFirstChunk = true),
		(this._completeResults = { data: [], errors: [], meta: {} }),
		function (e2) {
			var t = E(e2);
			((t.chunkSize = parseInt(t.chunkSize)), e2.step || e2.chunk || (t.chunkSize = null));
			((this._handle = new i(t)), ((this._handle.streamer = this)._config = t));
		}.call(this, e),
		(this.parseChunk = function (t, e2) {
			var i2 = parseInt(this._config.skipFirstNLines) || 0;
			if (this.isFirstChunk && 0 < i2) {
				let e3 = this._config.newline;
				(e3 || ((r2 = this._config.quoteChar || '"'), (e3 = this._handle.guessLineEndings(t, r2))),
					(t = [...t.split(e3).slice(i2)].join(e3)));
			}
			(this.isFirstChunk &&
				U(this._config.beforeFirstChunk) &&
				void 0 !== (r2 = this._config.beforeFirstChunk(t)) &&
				(t = r2),
				(this.isFirstChunk = false),
				(this._halted = false));
			var i2 = this._partialLine + t,
				r2 = ((this._partialLine = ""), this._handle.parse(i2, this._baseIndex, !this._finished));
			if (!this._handle.paused() && !this._handle.aborted()) {
				((t = r2.meta.cursor),
					(i2 =
						(this._finished ||
							((this._partialLine = i2.substring(t - this._baseIndex)), (this._baseIndex = t)),
						r2 && r2.data && (this._rowCount += r2.data.length),
						this._finished || (this._config.preview && this._rowCount >= this._config.preview))));
				if (a) n.postMessage({ results: r2, workerId: w.WORKER_ID, finished: i2 });
				else if (U(this._config.chunk) && !e2) {
					if (
						(this._config.chunk(r2, this._handle), this._handle.paused() || this._handle.aborted())
					)
						return void (this._halted = true);
					this._completeResults = r2 = void 0;
				}
				return (
					this._config.step ||
						this._config.chunk ||
						((this._completeResults.data = this._completeResults.data.concat(r2.data)),
						(this._completeResults.errors = this._completeResults.errors.concat(r2.errors)),
						(this._completeResults.meta = r2.meta)),
					this._completed ||
						!i2 ||
						!U(this._config.complete) ||
						(r2 && r2.meta.aborted) ||
						(this._config.complete(this._completeResults, this._input), (this._completed = true)),
					i2 || (r2 && r2.meta.paused) || this._nextChunk(),
					r2
				);
			}
			this._halted = true;
		}),
		(this._sendError = function (e2) {
			U(this._config.error)
				? this._config.error(e2)
				: a &&
					this._config.error &&
					n.postMessage({ workerId: w.WORKER_ID, error: e2, finished: false });
		}));
});
/** @line 7 */
(function H(t) {
	((this._handle = null),
		(this._finished = !1),
		(this._completed = !1),
		(this._halted = !1),
		(this._input = null),
		(this._baseIndex = 0),
		(this._partialLine = ""),
		(this._rowCount = 0),
		(this._start = 0),
		(this._nextChunk = null),
		(this.isFirstChunk = !0),
		(this._completeResults = { data: [], errors: [], meta: {} }),
		function (e) {
			var i = se(e);
			((i.chunkSize = parseInt(i.chunkSize)),
				e.step || e.chunk || (i.chunkSize = null),
				(this._handle = new le(i)),
				((this._handle.streamer = this)._config = i));
		}.call(this, t),
		(this.parseChunk = function (e, i) {
			var s = parseInt(this._config.skipFirstNLines) || 0;
			if (this.isFirstChunk && 0 < s) {
				let _ = this._config.newline;
				(_ || ((r = this._config.quoteChar || '"'), (_ = this._handle.guessLineEndings(e, r))),
					(e = [...e.split(_).slice(s)].join(_)));
			}
			(this.isFirstChunk &&
				R(this._config.beforeFirstChunk) &&
				(r = this._config.beforeFirstChunk(e)) !== void 0 &&
				(e = r),
				(this.isFirstChunk = !1),
				(this._halted = !1));
			var s = this._partialLine + e,
				r = ((this._partialLine = ""), this._handle.parse(s, this._baseIndex, !this._finished));
			if (!this._handle.paused() && !this._handle.aborted()) {
				if (
					((e = r.meta.cursor),
					(s =
						(this._finished ||
							((this._partialLine = s.substring(e - this._baseIndex)), (this._baseIndex = e)),
						r && r.data && (this._rowCount += r.data.length),
						this._finished || (this._config.preview && this._rowCount >= this._config.preview))),
					J)
				)
					c.postMessage({ results: r, workerId: o.WORKER_ID, finished: s });
				else if (R(this._config.chunk) && !i) {
					if (
						(this._config.chunk(r, this._handle), this._handle.paused() || this._handle.aborted())
					)
						return void (this._halted = !0);
					this._completeResults = r = void 0;
				}
				return (
					this._config.step ||
						this._config.chunk ||
						((this._completeResults.data = this._completeResults.data.concat(r.data)),
						(this._completeResults.errors = this._completeResults.errors.concat(r.errors)),
						(this._completeResults.meta = r.meta)),
					this._completed ||
						!s ||
						!R(this._config.complete) ||
						(r && r.meta.aborted) ||
						(this._config.complete(this._completeResults, this._input), (this._completed = !0)),
					s || (r && r.meta.paused) || this._nextChunk(),
					r
				);
			}
			this._halted = !0;
		}),
		(this._sendError = function (e) {
			R(this._config.error)
				? this._config.error(e)
				: J &&
					this._config.error &&
					c.postMessage({ workerId: o.WORKER_ID, error: e, finished: !1 });
		}));
});
/** @line 7 */
(function h(e) {
	((this._handle = null),
		(this._finished = !1),
		(this._completed = !1),
		(this._halted = !1),
		(this._input = null),
		(this._baseIndex = 0),
		(this._partialLine = ""),
		(this._rowCount = 0),
		(this._start = 0),
		(this._nextChunk = null),
		(this.isFirstChunk = !0),
		(this._completeResults = { data: [], errors: [], meta: {} }),
		function (e) {
			var t = k(e);
			((t.chunkSize = parseInt(t.chunkSize)),
				e.step || e.chunk || (t.chunkSize = null),
				(this._handle = new c(t)),
				((this._handle.streamer = this)._config = t));
		}.call(this, e),
		(this.parseChunk = function (e, i) {
			var n = parseInt(this._config.skipFirstNLines) || 0;
			if (this.isFirstChunk && 0 < n) {
				let t = this._config.newline;
				(t || ((s = this._config.quoteChar || '"'), (t = this._handle.guessLineEndings(e, s))),
					(e = [...e.split(t).slice(n)].join(t)));
			}
			(this.isFirstChunk &&
				w(this._config.beforeFirstChunk) &&
				void 0 !== (s = this._config.beforeFirstChunk(e)) &&
				(e = s),
				(this.isFirstChunk = !1),
				(this._halted = !1));
			var n = this._partialLine + e,
				s = ((this._partialLine = ""), this._handle.parse(n, this._baseIndex, !this._finished));
			if (!this._handle.paused() && !this._handle.aborted()) {
				if (
					((e = s.meta.cursor),
					this._finished ||
						((this._partialLine = n.substring(e - this._baseIndex)), (this._baseIndex = e)),
					s && s.data && (this._rowCount += s.data.length),
					(n = this._finished || (this._config.preview && this._rowCount >= this._config.preview)),
					r)
				)
					t.postMessage({ results: s, workerId: a.WORKER_ID, finished: n });
				else if (w(this._config.chunk) && !i) {
					if (
						(this._config.chunk(s, this._handle), this._handle.paused() || this._handle.aborted())
					)
						return void (this._halted = !0);
					this._completeResults = s = void 0;
				}
				return (
					this._config.step ||
						this._config.chunk ||
						((this._completeResults.data = this._completeResults.data.concat(s.data)),
						(this._completeResults.errors = this._completeResults.errors.concat(s.errors)),
						(this._completeResults.meta = s.meta)),
					this._completed ||
						!n ||
						!w(this._config.complete) ||
						(s && s.meta.aborted) ||
						(this._config.complete(this._completeResults, this._input), (this._completed = !0)),
					n || (s && s.meta.paused) || this._nextChunk(),
					s
				);
			}
			this._halted = !0;
		}),
		(this._sendError = function (e) {
			w(this._config.error)
				? this._config.error(e)
				: r &&
					this._config.error &&
					t.postMessage({ workerId: a.WORKER_ID, error: e, finished: !1 });
		}));
});
/** @line 7 */
(function (e2) {
	var t = E(e2);
	((t.chunkSize = parseInt(t.chunkSize)), e2.step || e2.chunk || (t.chunkSize = null));
	((this._handle = new i(t)), ((this._handle.streamer = this)._config = t));
});
/** @line 7 */
(function (e) {
	var i = se(e);
	((i.chunkSize = parseInt(i.chunkSize)),
		e.step || e.chunk || (i.chunkSize = null),
		(this._handle = new le(i)),
		((this._handle.streamer = this)._config = i));
});
/** @line 7 */
(function (e2) {
	U(this._config.error)
		? this._config.error(e2)
		: a &&
			this._config.error &&
			n.postMessage({ workerId: w.WORKER_ID, error: e2, finished: false });
});
/** @line 7 */
(function (e) {
	R(this._config.error)
		? this._config.error(e)
		: J && this._config.error && c.postMessage({ workerId: o.WORKER_ID, error: e, finished: !1 });
});
/** @line 7 */
(function (t, e2) {
	var i2 = parseInt(this._config.skipFirstNLines) || 0;
	if (this.isFirstChunk && 0 < i2) {
		let e3 = this._config.newline;
		(e3 || ((r2 = this._config.quoteChar || '"'), (e3 = this._handle.guessLineEndings(t, r2))),
			(t = [...t.split(e3).slice(i2)].join(e3)));
	}
	(this.isFirstChunk &&
		U(this._config.beforeFirstChunk) &&
		void 0 !== (r2 = this._config.beforeFirstChunk(t)) &&
		(t = r2),
		(this.isFirstChunk = false),
		(this._halted = false));
	var i2 = this._partialLine + t,
		r2 = ((this._partialLine = ""), this._handle.parse(i2, this._baseIndex, !this._finished));
	if (!this._handle.paused() && !this._handle.aborted()) {
		((t = r2.meta.cursor),
			(i2 =
				(this._finished ||
					((this._partialLine = i2.substring(t - this._baseIndex)), (this._baseIndex = t)),
				r2 && r2.data && (this._rowCount += r2.data.length),
				this._finished || (this._config.preview && this._rowCount >= this._config.preview))));
		if (a) n.postMessage({ results: r2, workerId: w.WORKER_ID, finished: i2 });
		else if (U(this._config.chunk) && !e2) {
			if ((this._config.chunk(r2, this._handle), this._handle.paused() || this._handle.aborted()))
				return void (this._halted = true);
			this._completeResults = r2 = void 0;
		}
		return (
			this._config.step ||
				this._config.chunk ||
				((this._completeResults.data = this._completeResults.data.concat(r2.data)),
				(this._completeResults.errors = this._completeResults.errors.concat(r2.errors)),
				(this._completeResults.meta = r2.meta)),
			this._completed ||
				!i2 ||
				!U(this._config.complete) ||
				(r2 && r2.meta.aborted) ||
				(this._config.complete(this._completeResults, this._input), (this._completed = true)),
			i2 || (r2 && r2.meta.paused) || this._nextChunk(),
			r2
		);
	}
	this._halted = true;
});
/** @line 7 */
(function (e, i) {
	var s = parseInt(this._config.skipFirstNLines) || 0;
	if (this.isFirstChunk && 0 < s) {
		let _ = this._config.newline;
		(_ || ((r = this._config.quoteChar || '"'), (_ = this._handle.guessLineEndings(e, r))),
			(e = [...e.split(_).slice(s)].join(_)));
	}
	(this.isFirstChunk &&
		R(this._config.beforeFirstChunk) &&
		(r = this._config.beforeFirstChunk(e)) !== void 0 &&
		(e = r),
		(this.isFirstChunk = !1),
		(this._halted = !1));
	var s = this._partialLine + e,
		r = ((this._partialLine = ""), this._handle.parse(s, this._baseIndex, !this._finished));
	if (!this._handle.paused() && !this._handle.aborted()) {
		if (
			((e = r.meta.cursor),
			(s =
				(this._finished ||
					((this._partialLine = s.substring(e - this._baseIndex)), (this._baseIndex = e)),
				r && r.data && (this._rowCount += r.data.length),
				this._finished || (this._config.preview && this._rowCount >= this._config.preview))),
			J)
		)
			c.postMessage({ results: r, workerId: o.WORKER_ID, finished: s });
		else if (R(this._config.chunk) && !i) {
			if ((this._config.chunk(r, this._handle), this._handle.paused() || this._handle.aborted()))
				return void (this._halted = !0);
			this._completeResults = r = void 0;
		}
		return (
			this._config.step ||
				this._config.chunk ||
				((this._completeResults.data = this._completeResults.data.concat(r.data)),
				(this._completeResults.errors = this._completeResults.errors.concat(r.errors)),
				(this._completeResults.meta = r.meta)),
			this._completed ||
				!s ||
				!R(this._config.complete) ||
				(r && r.meta.aborted) ||
				(this._config.complete(this._completeResults, this._input), (this._completed = !0)),
			s || (r && r.meta.paused) || this._nextChunk(),
			r
		);
	}
	this._halted = !0;
});
/** @line 7 */
(function (e, i) {
	var n = parseInt(this._config.skipFirstNLines) || 0;
	if (this.isFirstChunk && 0 < n) {
		let t = this._config.newline;
		(t || ((s = this._config.quoteChar || '"'), (t = this._handle.guessLineEndings(e, s))),
			(e = [...e.split(t).slice(n)].join(t)));
	}
	(this.isFirstChunk &&
		w(this._config.beforeFirstChunk) &&
		void 0 !== (s = this._config.beforeFirstChunk(e)) &&
		(e = s),
		(this.isFirstChunk = !1),
		(this._halted = !1));
	var n = this._partialLine + e,
		s = ((this._partialLine = ""), this._handle.parse(n, this._baseIndex, !this._finished));
	if (!this._handle.paused() && !this._handle.aborted()) {
		if (
			((e = s.meta.cursor),
			this._finished ||
				((this._partialLine = n.substring(e - this._baseIndex)), (this._baseIndex = e)),
			s && s.data && (this._rowCount += s.data.length),
			(n = this._finished || (this._config.preview && this._rowCount >= this._config.preview)),
			r)
		)
			t.postMessage({ results: s, workerId: a.WORKER_ID, finished: n });
		else if (w(this._config.chunk) && !i) {
			if ((this._config.chunk(s, this._handle), this._handle.paused() || this._handle.aborted()))
				return void (this._halted = !0);
			this._completeResults = s = void 0;
		}
		return (
			this._config.step ||
				this._config.chunk ||
				((this._completeResults.data = this._completeResults.data.concat(s.data)),
				(this._completeResults.errors = this._completeResults.errors.concat(s.errors)),
				(this._completeResults.meta = s.meta)),
			this._completed ||
				!n ||
				!w(this._config.complete) ||
				(s && s.meta.aborted) ||
				(this._config.complete(this._completeResults, this._input), (this._completed = !0)),
			n || (s && s.meta.paused) || this._nextChunk(),
			s
		);
	}
	this._halted = !0;
});
/** @line 7 */
(function (e, t) {
	var s2 = false,
		g2 = true,
		m2 = ",",
		y = "\r\n",
		a2 = '"',
		o2 = a2 + a2,
		i2 = false,
		r2 = null,
		h2 = false,
		u2 =
			((() => {
				if ("object" == typeof t) {
					if (
						("string" != typeof t.delimiter ||
							w.BAD_DELIMITERS.filter(function (e2) {
								return -1 !== t.delimiter.indexOf(e2);
							}).length ||
							(m2 = t.delimiter),
						("boolean" != typeof t.quotes &&
							"function" != typeof t.quotes &&
							!Array.isArray(t.quotes)) ||
							(s2 = t.quotes),
						("boolean" != typeof t.skipEmptyLines && "string" != typeof t.skipEmptyLines) ||
							(i2 = t.skipEmptyLines),
						"string" == typeof t.newline && (y = t.newline),
						"string" == typeof t.quoteChar && ((a2 = t.quoteChar), (o2 = a2 + a2)),
						"boolean" == typeof t.header && (g2 = t.header),
						Array.isArray(t.columns))
					) {
						if (0 === t.columns.length) throw new Error("Option columns is empty");
						r2 = t.columns;
					}
					(void 0 !== t.escapeChar && (o2 = t.escapeChar + a2),
						t.escapeFormulae instanceof RegExp
							? (h2 = t.escapeFormulae)
							: "boolean" == typeof t.escapeFormulae &&
								t.escapeFormulae &&
								(h2 = /^[=+\-@\t\r].*$/));
				}
			})(),
			new RegExp(P(a2), "g"));
	"string" == typeof e && (e = JSON.parse(e));
	if (Array.isArray(e)) {
		if (!e.length) return n2(r2, e, i2);
		if (Array.isArray(e[0])) return n2(null, e, i2);
		if ("object" == typeof e[0]) return n2(r2 || Object.keys(e[0]), e, i2);
	} else if ("object" == typeof e)
		return (
			"string" == typeof e.data && (e.data = JSON.parse(e.data)),
			Array.isArray(e.data) &&
				(e.fields || (e.fields = (e.meta && e.meta.fields) || r2),
				e.fields ||
					(e.fields = Array.isArray(e.data[0])
						? e.fields
						: "object" == typeof e.data[0]
							? Object.keys(e.data[0])
							: []),
				Array.isArray(e.data[0]) || "object" == typeof e.data[0] || (e.data = [e.data])),
			n2(e.fields || [], e.data || [], i2)
		);
	throw new Error("Unable to serialize unrecognized input");
	function n2(e2, t2, i3) {
		var r3 = "",
			n3 =
				("string" == typeof e2 && (e2 = JSON.parse(e2)),
				"string" == typeof t2 && (t2 = JSON.parse(t2)),
				Array.isArray(e2) && 0 < e2.length),
			s3 = !Array.isArray(t2[0]);
		if (n3 && g2) {
			for (var a3 = 0; a3 < e2.length; a3++) (0 < a3 && (r3 += m2), (r3 += k(e2[a3], a3)));
			0 < t2.length && (r3 += y);
		}
		for (var o3 = 0; o3 < t2.length; o3++) {
			var h3 = (n3 ? e2 : t2[o3]).length,
				u3 = false,
				d2 = n3 ? 0 === Object.keys(t2[o3]).length : 0 === t2[o3].length;
			if (
				(i3 &&
					!n3 &&
					(u3 =
						"greedy" === i3
							? "" === t2[o3].join("").trim()
							: 1 === t2[o3].length && (null == t2[o3][0] || 0 === t2[o3][0].length)),
				"greedy" === i3 && n3)
			) {
				for (var l2 = [], f2 = 0; f2 < h3; f2++) {
					var c2 = s3 ? e2[f2] : f2;
					l2.push(t2[o3][c2]);
				}
				u3 = "" === l2.join("").trim();
			}
			if (!u3) {
				for (var p2 = 0; p2 < h3; p2++) {
					0 < p2 && !d2 && (r3 += m2);
					var _2 = n3 && s3 ? e2[p2] : p2;
					r3 += k(t2[o3][_2], p2);
				}
				o3 < t2.length - 1 && (!i3 || (0 < h3 && !d2)) && (r3 += y);
			}
		}
		return r3;
	}
	function k(e2, t2) {
		var i3, r3, n3;
		return null == e2
			? ""
			: e2.constructor === Date
				? isNaN(e2.getTime())
					? ""
					: e2.toISOString()
				: ((n3 = false),
					(i3 = e2.toString()),
					h2 &&
						"number" != typeof e2 &&
						"bigint" != typeof e2 &&
						"boolean" != typeof e2 &&
						h2.test(i3) &&
						((e2 = i3 = "'" + i3), (n3 = true)),
					(r3 = i3.replace(u2, o2)),
					(n3 =
						n3 ||
						true === s2 ||
						("function" == typeof s2 && s2(e2, t2)) ||
						(Array.isArray(s2) && s2[t2]) ||
						((e3, t3) => {
							for (var i4 = 0; i4 < t3.length; i4++) if (-1 < e3.indexOf(t3[i4])) return true;
							return false;
						})(r3, w.BAD_DELIMITERS) ||
						-1 < r3.indexOf(m2) ||
						-1 < i3.indexOf(a2) ||
						" " === r3.charAt(0) ||
						" " === r3.charAt(r3.length - 1))
						? a2 + r3 + a2
						: r3);
	}
});
/** @line 7 */
(function (t, e) {
	var i = !1,
		s = !0,
		r = ",",
		_ = `\r
`,
		L = '"',
		U = L + L,
		N = !1,
		y = null,
		M = !1,
		a =
			((() => {
				if (typeof e == "object") {
					if (
						(typeof e.delimiter != "string" ||
							o.BAD_DELIMITERS.filter(function (l) {
								return e.delimiter.indexOf(l) !== -1;
							}).length ||
							(r = e.delimiter),
						(typeof e.quotes != "boolean" &&
							typeof e.quotes != "function" &&
							!Array.isArray(e.quotes)) ||
							(i = e.quotes),
						(typeof e.skipEmptyLines != "boolean" && typeof e.skipEmptyLines != "string") ||
							(N = e.skipEmptyLines),
						typeof e.newline == "string" && (_ = e.newline),
						typeof e.quoteChar == "string" && ((L = e.quoteChar), (U = L + L)),
						typeof e.header == "boolean" && (s = e.header),
						Array.isArray(e.columns))
					) {
						if (e.columns.length === 0) throw new Error("Option columns is empty");
						y = e.columns;
					}
					(e.escapeChar !== void 0 && (U = e.escapeChar + L),
						e.escapeFormulae instanceof RegExp
							? (M = e.escapeFormulae)
							: typeof e.escapeFormulae == "boolean" &&
								e.escapeFormulae &&
								(M = /^[=+\-@\t\r].*$/));
				}
			})(),
			new RegExp(X(L), "g"));
	if ((typeof t == "string" && (t = JSON.parse(t)), Array.isArray(t))) {
		if (!t.length) return F(y, t, N);
		if (Array.isArray(t[0])) return F(null, t, N);
		if (typeof t[0] == "object") return F(y || Object.keys(t[0]), t, N);
	} else if (typeof t == "object")
		return (
			typeof t.data == "string" && (t.data = JSON.parse(t.data)),
			Array.isArray(t.data) &&
				(t.fields || (t.fields = (t.meta && t.meta.fields) || y),
				t.fields ||
					(t.fields = Array.isArray(t.data[0])
						? t.fields
						: typeof t.data[0] == "object"
							? Object.keys(t.data[0])
							: []),
				Array.isArray(t.data[0]) || typeof t.data[0] == "object" || (t.data = [t.data])),
			F(t.fields || [], t.data || [], N)
		);
	throw new Error("Unable to serialize unrecognized input");
	function F(l, n, T) {
		var k = "",
			S =
				(typeof l == "string" && (l = JSON.parse(l)),
				typeof n == "string" && (n = JSON.parse(n)),
				Array.isArray(l) && 0 < l.length),
			q = !Array.isArray(n[0]);
		if (S && s) {
			for (var p = 0; p < l.length; p++) (0 < p && (k += r), (k += h(l[p], p)));
			0 < n.length && (k += _);
		}
		for (var f = 0; f < n.length; f++) {
			var E = (S ? l : n[f]).length,
				d = !1,
				w = S ? Object.keys(n[f]).length === 0 : n[f].length === 0;
			if (
				(T &&
					!S &&
					(d =
						T === "greedy"
							? n[f].join("").trim() === ""
							: n[f].length === 1 && (n[f][0] == null || n[f][0].length === 0)),
				T === "greedy" && S)
			) {
				for (var A = [], v = 0; v < E; v++) {
					var g = q ? l[v] : v;
					A.push(n[f][g]);
				}
				d = A.join("").trim() === "";
			}
			if (!d) {
				for (var u = 0; u < E; u++) {
					0 < u && !w && (k += r);
					var D = S && q ? l[u] : u;
					k += h(n[f][D], u);
				}
				f < n.length - 1 && (!T || (0 < E && !w)) && (k += _);
			}
		}
		return k;
	}
	function h(l, n) {
		var T, k, S;
		return l == null
			? ""
			: l.constructor === Date
				? isNaN(l.getTime())
					? ""
					: l.toISOString()
				: ((S = !1),
					(T = l.toString()),
					M &&
						typeof l != "number" &&
						typeof l != "bigint" &&
						typeof l != "boolean" &&
						M.test(T) &&
						((l = T = "'" + T), (S = !0)),
					(k = T.replace(a, U)),
					(S =
						S ||
						i === !0 ||
						(typeof i == "function" && i(l, n)) ||
						(Array.isArray(i) && i[n]) ||
						((q, p) => {
							for (var f = 0; f < p.length; f++) if (-1 < q.indexOf(p[f])) return !0;
							return !1;
						})(k, o.BAD_DELIMITERS) ||
						-1 < k.indexOf(r) ||
						-1 < T.indexOf(L) ||
						k.charAt(0) === " " ||
						k.charAt(k.length - 1) === " ")
						? L + k + L
						: k);
	}
});
/** @line 7 */
(function (e, t) {
	var i = !1,
		r = !0,
		n = ",",
		s = "\r\n",
		o = '"',
		h = o + o,
		u = !1,
		d = null,
		l = !1,
		f =
			((() => {
				if ("object" == typeof t) {
					if (
						("string" != typeof t.delimiter ||
							a.BAD_DELIMITERS.filter(function (e) {
								return -1 !== t.delimiter.indexOf(e);
							}).length ||
							(n = t.delimiter),
						("boolean" == typeof t.quotes ||
							"function" == typeof t.quotes ||
							Array.isArray(t.quotes)) &&
							(i = t.quotes),
						("boolean" != typeof t.skipEmptyLines && "string" != typeof t.skipEmptyLines) ||
							(u = t.skipEmptyLines),
						"string" == typeof t.newline && (s = t.newline),
						"string" == typeof t.quoteChar && (h = (o = t.quoteChar) + o),
						"boolean" == typeof t.header && (r = t.header),
						Array.isArray(t.columns))
					) {
						if (0 === t.columns.length) throw Error("Option columns is empty");
						d = t.columns;
					}
					(void 0 !== t.escapeChar && (h = t.escapeChar + o),
						t.escapeFormulae instanceof RegExp
							? (l = t.escapeFormulae)
							: "boolean" == typeof t.escapeFormulae &&
								t.escapeFormulae &&
								(l = /^[=+\-@\t\r].*$/));
				}
			})(),
			RegExp(p(o), "g"));
	if (("string" == typeof e && (e = JSON.parse(e)), Array.isArray(e))) {
		if (!e.length) return c(d, e, u);
		if (Array.isArray(e[0])) return c(null, e, u);
		if ("object" == typeof e[0]) return c(d || Object.keys(e[0]), e, u);
	} else if ("object" == typeof e)
		return (
			"string" == typeof e.data && (e.data = JSON.parse(e.data)),
			Array.isArray(e.data) &&
				(e.fields || (e.fields = (e.meta && e.meta.fields) || d),
				e.fields ||
					(e.fields = Array.isArray(e.data[0])
						? e.fields
						: "object" == typeof e.data[0]
							? Object.keys(e.data[0])
							: []),
				Array.isArray(e.data[0]) || "object" == typeof e.data[0] || (e.data = [e.data])),
			c(e.fields || [], e.data || [], u)
		);
	throw Error("Unable to serialize unrecognized input");
	function c(e, t, i) {
		var a = "",
			o =
				("string" == typeof e && (e = JSON.parse(e)),
				"string" == typeof t && (t = JSON.parse(t)),
				Array.isArray(e) && 0 < e.length),
			h = !Array.isArray(t[0]);
		if (o && r) {
			for (var u = 0; u < e.length; u++) (0 < u && (a += n), (a += _(e[u], u)));
			0 < t.length && (a += s);
		}
		for (var d = 0; d < t.length; d++) {
			var l = (o ? e : t[d]).length,
				f = !1,
				c = o ? 0 === Object.keys(t[d]).length : 0 === t[d].length;
			if (
				(i &&
					!o &&
					(f =
						"greedy" === i
							? "" === t[d].join("").trim()
							: 1 === t[d].length && (null == t[d][0] || 0 === t[d][0].length)),
				"greedy" === i && o)
			) {
				for (var p = [], g = 0; g < l; g++) {
					var m = h ? e[g] : g;
					p.push(t[d][m]);
				}
				f = "" === p.join("").trim();
			}
			if (!f) {
				for (var y = 0; y < l; y++) {
					0 < y && !c && (a += n);
					var k = o && h ? e[y] : y;
					a += _(t[d][k], y);
				}
				d < t.length - 1 && (!i || (0 < l && !c)) && (a += s);
			}
		}
		return a;
	}
	function _(e, t) {
		var r, s, u;
		return null == e
			? ""
			: e.constructor === Date
				? isNaN(e.getTime())
					? ""
					: e.toISOString()
				: ((u = !1),
					(r = e.toString()),
					l &&
						"number" != typeof e &&
						"bigint" != typeof e &&
						"boolean" != typeof e &&
						l.test(r) &&
						((e = r = "'" + r), (u = !0)),
					(s = r.replace(f, h)),
					(u =
						u ||
						!0 === i ||
						("function" == typeof i && i(e, t)) ||
						(Array.isArray(i) && i[t]) ||
						((e, t) => {
							for (var i = 0; i < t.length; i++) if (-1 < e.indexOf(t[i])) return !0;
							return !1;
						})(s, a.BAD_DELIMITERS) ||
						-1 < s.indexOf(n) ||
						-1 < r.indexOf(o) ||
						" " === s.charAt(0) ||
						" " === s.charAt(s.length - 1))
						? o + s + o
						: s);
	}
});
/** @line 7 */
() => {
	if ("object" == typeof t) {
		if (
			("string" != typeof t.delimiter ||
				w.BAD_DELIMITERS.filter(function (e2) {
					return -1 !== t.delimiter.indexOf(e2);
				}).length ||
				(m2 = t.delimiter),
			("boolean" != typeof t.quotes && "function" != typeof t.quotes && !Array.isArray(t.quotes)) ||
				(s2 = t.quotes),
			("boolean" != typeof t.skipEmptyLines && "string" != typeof t.skipEmptyLines) ||
				(i2 = t.skipEmptyLines),
			"string" == typeof t.newline && (y = t.newline),
			"string" == typeof t.quoteChar && ((a2 = t.quoteChar), (o2 = a2 + a2)),
			"boolean" == typeof t.header && (g2 = t.header),
			Array.isArray(t.columns))
		) {
			if (0 === t.columns.length) throw new Error("Option columns is empty");
			r2 = t.columns;
		}
		(void 0 !== t.escapeChar && (o2 = t.escapeChar + a2),
			t.escapeFormulae instanceof RegExp
				? (h2 = t.escapeFormulae)
				: "boolean" == typeof t.escapeFormulae && t.escapeFormulae && (h2 = /^[=+\-@\t\r].*$/));
	}
};
/** @line 7 */
() => {
	if (typeof e == "object") {
		if (
			(typeof e.delimiter != "string" ||
				o.BAD_DELIMITERS.filter(function (l) {
					return e.delimiter.indexOf(l) !== -1;
				}).length ||
				(r = e.delimiter),
			(typeof e.quotes != "boolean" && typeof e.quotes != "function" && !Array.isArray(e.quotes)) ||
				(i = e.quotes),
			(typeof e.skipEmptyLines != "boolean" && typeof e.skipEmptyLines != "string") ||
				(N = e.skipEmptyLines),
			typeof e.newline == "string" && (_ = e.newline),
			typeof e.quoteChar == "string" && ((L = e.quoteChar), (U = L + L)),
			typeof e.header == "boolean" && (s = e.header),
			Array.isArray(e.columns))
		) {
			if (e.columns.length === 0) throw new Error("Option columns is empty");
			y = e.columns;
		}
		(e.escapeChar !== void 0 && (U = e.escapeChar + L),
			e.escapeFormulae instanceof RegExp
				? (M = e.escapeFormulae)
				: typeof e.escapeFormulae == "boolean" && e.escapeFormulae && (M = /^[=+\-@\t\r].*$/));
	}
};
/** @line 7 */
() => {
	if ("object" == typeof t) {
		if (
			("string" != typeof t.delimiter ||
				a.BAD_DELIMITERS.filter(function (e) {
					return -1 !== t.delimiter.indexOf(e);
				}).length ||
				(n = t.delimiter),
			("boolean" == typeof t.quotes || "function" == typeof t.quotes || Array.isArray(t.quotes)) &&
				(i = t.quotes),
			("boolean" != typeof t.skipEmptyLines && "string" != typeof t.skipEmptyLines) ||
				(u = t.skipEmptyLines),
			"string" == typeof t.newline && (s = t.newline),
			"string" == typeof t.quoteChar && (h = (o = t.quoteChar) + o),
			"boolean" == typeof t.header && (r = t.header),
			Array.isArray(t.columns))
		) {
			if (0 === t.columns.length) throw Error("Option columns is empty");
			d = t.columns;
		}
		(void 0 !== t.escapeChar && (h = t.escapeChar + o),
			t.escapeFormulae instanceof RegExp
				? (l = t.escapeFormulae)
				: "boolean" == typeof t.escapeFormulae && t.escapeFormulae && (l = /^[=+\-@\t\r].*$/));
	}
};
/** @line 7 */
(function k(e2, t2) {
	var i3, r3, n3;
	return null == e2
		? ""
		: e2.constructor === Date
			? isNaN(e2.getTime())
				? ""
				: e2.toISOString()
			: ((n3 = false),
				(i3 = e2.toString()),
				h2 &&
					"number" != typeof e2 &&
					"bigint" != typeof e2 &&
					"boolean" != typeof e2 &&
					h2.test(i3) &&
					((e2 = i3 = "'" + i3), (n3 = true)),
				(r3 = i3.replace(u2, o2)),
				(n3 =
					n3 ||
					true === s2 ||
					("function" == typeof s2 && s2(e2, t2)) ||
					(Array.isArray(s2) && s2[t2]) ||
					((e3, t3) => {
						for (var i4 = 0; i4 < t3.length; i4++) if (-1 < e3.indexOf(t3[i4])) return true;
						return false;
					})(r3, w.BAD_DELIMITERS) ||
					-1 < r3.indexOf(m2) ||
					-1 < i3.indexOf(a2) ||
					" " === r3.charAt(0) ||
					" " === r3.charAt(r3.length - 1))
					? a2 + r3 + a2
					: r3);
});
/** @line 7 */
(function h(l, n) {
	var T, k, S;
	return l == null
		? ""
		: l.constructor === Date
			? isNaN(l.getTime())
				? ""
				: l.toISOString()
			: ((S = !1),
				(T = l.toString()),
				M &&
					typeof l != "number" &&
					typeof l != "bigint" &&
					typeof l != "boolean" &&
					M.test(T) &&
					((l = T = "'" + T), (S = !0)),
				(k = T.replace(a, U)),
				(S =
					S ||
					i === !0 ||
					(typeof i == "function" && i(l, n)) ||
					(Array.isArray(i) && i[n]) ||
					((q, p) => {
						for (var f = 0; f < p.length; f++) if (-1 < q.indexOf(p[f])) return !0;
						return !1;
					})(k, o.BAD_DELIMITERS) ||
					-1 < k.indexOf(r) ||
					-1 < T.indexOf(L) ||
					k.charAt(0) === " " ||
					k.charAt(k.length - 1) === " ")
					? L + k + L
					: k);
});
/** @line 7 */
(function _(e, t) {
	var r, s, u;
	return null == e
		? ""
		: e.constructor === Date
			? isNaN(e.getTime())
				? ""
				: e.toISOString()
			: ((u = !1),
				(r = e.toString()),
				l &&
					"number" != typeof e &&
					"bigint" != typeof e &&
					"boolean" != typeof e &&
					l.test(r) &&
					((e = r = "'" + r), (u = !0)),
				(s = r.replace(f, h)),
				(u =
					u ||
					!0 === i ||
					("function" == typeof i && i(e, t)) ||
					(Array.isArray(i) && i[t]) ||
					((e, t) => {
						for (var i = 0; i < t.length; i++) if (-1 < e.indexOf(t[i])) return !0;
						return !1;
					})(s, a.BAD_DELIMITERS) ||
					-1 < s.indexOf(n) ||
					-1 < r.indexOf(o) ||
					" " === s.charAt(0) ||
					" " === s.charAt(s.length - 1))
					? o + s + o
					: s);
});
/** @line 7 */
(e3, t3) => {
	for (var i4 = 0; i4 < t3.length; i4++) if (-1 < e3.indexOf(t3[i4])) return true;
	return false;
};
/** @line 7 */
(q, p) => {
	for (var f = 0; f < p.length; f++) if (-1 < q.indexOf(p[f])) return !0;
	return !1;
};
/** @line 7 */
(function n2(e2, t2, i3) {
	var r3 = "",
		n3 =
			("string" == typeof e2 && (e2 = JSON.parse(e2)),
			"string" == typeof t2 && (t2 = JSON.parse(t2)),
			Array.isArray(e2) && 0 < e2.length),
		s3 = !Array.isArray(t2[0]);
	if (n3 && g2) {
		for (var a3 = 0; a3 < e2.length; a3++) (0 < a3 && (r3 += m2), (r3 += k(e2[a3], a3)));
		0 < t2.length && (r3 += y);
	}
	for (var o3 = 0; o3 < t2.length; o3++) {
		var h3 = (n3 ? e2 : t2[o3]).length,
			u3 = false,
			d2 = n3 ? 0 === Object.keys(t2[o3]).length : 0 === t2[o3].length;
		if (
			(i3 &&
				!n3 &&
				(u3 =
					"greedy" === i3
						? "" === t2[o3].join("").trim()
						: 1 === t2[o3].length && (null == t2[o3][0] || 0 === t2[o3][0].length)),
			"greedy" === i3 && n3)
		) {
			for (var l2 = [], f2 = 0; f2 < h3; f2++) {
				var c2 = s3 ? e2[f2] : f2;
				l2.push(t2[o3][c2]);
			}
			u3 = "" === l2.join("").trim();
		}
		if (!u3) {
			for (var p2 = 0; p2 < h3; p2++) {
				0 < p2 && !d2 && (r3 += m2);
				var _2 = n3 && s3 ? e2[p2] : p2;
				r3 += k(t2[o3][_2], p2);
			}
			o3 < t2.length - 1 && (!i3 || (0 < h3 && !d2)) && (r3 += y);
		}
	}
	return r3;
});
/** @line 7 */
(function F(l, n, T) {
	var k = "",
		S =
			(typeof l == "string" && (l = JSON.parse(l)),
			typeof n == "string" && (n = JSON.parse(n)),
			Array.isArray(l) && 0 < l.length),
		q = !Array.isArray(n[0]);
	if (S && s) {
		for (var p = 0; p < l.length; p++) (0 < p && (k += r), (k += h(l[p], p)));
		0 < n.length && (k += _);
	}
	for (var f = 0; f < n.length; f++) {
		var E = (S ? l : n[f]).length,
			d = !1,
			w = S ? Object.keys(n[f]).length === 0 : n[f].length === 0;
		if (
			(T &&
				!S &&
				(d =
					T === "greedy"
						? n[f].join("").trim() === ""
						: n[f].length === 1 && (n[f][0] == null || n[f][0].length === 0)),
			T === "greedy" && S)
		) {
			for (var A = [], v = 0; v < E; v++) {
				var g = q ? l[v] : v;
				A.push(n[f][g]);
			}
			d = A.join("").trim() === "";
		}
		if (!d) {
			for (var u = 0; u < E; u++) {
				0 < u && !w && (k += r);
				var D = S && q ? l[u] : u;
				k += h(n[f][D], u);
			}
			f < n.length - 1 && (!T || (0 < E && !w)) && (k += _);
		}
	}
	return k;
});
/** @line 7 */
(function c(e, t, i) {
	var a = "",
		o =
			("string" == typeof e && (e = JSON.parse(e)),
			"string" == typeof t && (t = JSON.parse(t)),
			Array.isArray(e) && 0 < e.length),
		h = !Array.isArray(t[0]);
	if (o && r) {
		for (var u = 0; u < e.length; u++) (0 < u && (a += n), (a += _(e[u], u)));
		0 < t.length && (a += s);
	}
	for (var d = 0; d < t.length; d++) {
		var l = (o ? e : t[d]).length,
			f = !1,
			c = o ? 0 === Object.keys(t[d]).length : 0 === t[d].length;
		if (
			(i &&
				!o &&
				(f =
					"greedy" === i
						? "" === t[d].join("").trim()
						: 1 === t[d].length && (null == t[d][0] || 0 === t[d][0].length)),
			"greedy" === i && o)
		) {
			for (var p = [], g = 0; g < l; g++) {
				var m = h ? e[g] : g;
				p.push(t[d][m]);
			}
			f = "" === p.join("").trim();
		}
		if (!f) {
			for (var y = 0; y < l; y++) {
				0 < y && !c && (a += n);
				var k = o && h ? e[y] : y;
				a += _(t[d][k], y);
			}
			d < t.length - 1 && (!i || (0 < l && !c)) && (a += s);
		}
	}
	return a;
});
