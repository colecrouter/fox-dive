// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package fast-xml-parser
 * @version 5.12.1
 * @source https://unpkg.com/fast-xml-parser@5.12.1/src/util.js
 * @license MIT
 */
/** @line 8 */
(function getAllMatches(string, regex) {
	const matches = [];
	let match = regex.exec(string);
	while (match) {
		const allmatches = [];
		allmatches.startIndex = regex.lastIndex - match[0].length;
		const len = match.length;
		for (let index = 0; index < len; index++) {
			allmatches.push(match[index]);
		}
		matches.push(allmatches);
		match = regex.exec(string);
	}
	return matches;
});
/**
 * @package fast-xml-parser
 * @version 5.12.1
 * @source https://unpkg.com/fast-xml-parser@5.12.1/src/validator.js
 * @license MIT
 */
/** @line 11 */
(function validate(xmlData, options) {
	options = Object.assign({}, defaultOptions, options);
	const tags = [];
	let tagFound = false;
	let reachedRoot = false;
	if (xmlData[0] === "\uFEFF") {
		xmlData = xmlData.substr(1);
	}
	for (let i = 0; i < xmlData.length; i++) {
		if (xmlData[i] === "<" && xmlData[i + 1] === "?") {
			i += 2;
			i = readPI(xmlData, i);
			if (i.err) return i;
		} else if (xmlData[i] === "<") {
			let tagStartPos = i;
			i++;
			if (xmlData[i] === "!") {
				i = readCommentAndCDATA(xmlData, i);
				continue;
			} else {
				let closingTag = false;
				if (xmlData[i] === "/") {
					closingTag = true;
					i++;
				}
				let tagName = "";
				for (
					;
					i < xmlData.length &&
					xmlData[i] !== ">" &&
					xmlData[i] !== " " &&
					xmlData[i] !== "	" &&
					xmlData[i] !== "\n" &&
					xmlData[i] !== "\r";
					i++
				) {
					tagName += xmlData[i];
				}
				tagName = tagName.trim();
				if (tagName[tagName.length - 1] === "/") {
					tagName = tagName.substring(0, tagName.length - 1);
					i--;
				}
				if (!validateTagName(tagName)) {
					let msg;
					if (tagName.trim().length === 0) {
						msg = "Invalid space after '<'.";
					} else {
						msg = "Tag '" + tagName + "' is an invalid name.";
					}
					return getErrorObject("InvalidTag", msg, getLineNumberForPosition(xmlData, i));
				}
				const result = readAttributeStr(xmlData, i);
				if (result === false) {
					return getErrorObject(
						"InvalidAttr",
						"Attributes for '" + tagName + "' have open quote.",
						getLineNumberForPosition(xmlData, i),
					);
				}
				let attrStr = result.value;
				i = result.index;
				if (attrStr[attrStr.length - 1] === "/") {
					const attrStrStart = i - attrStr.length;
					attrStr = attrStr.substring(0, attrStr.length - 1);
					const isValid = validateAttributeString(attrStr, options);
					if (isValid === true) {
						tagFound = true;
					} else {
						return getErrorObject(
							isValid.err.code,
							isValid.err.msg,
							getLineNumberForPosition(xmlData, attrStrStart + isValid.err.line),
						);
					}
				} else if (closingTag) {
					if (!result.tagClosed) {
						return getErrorObject(
							"InvalidTag",
							"Closing tag '" + tagName + "' doesn't have proper closing.",
							getLineNumberForPosition(xmlData, i),
						);
					} else if (attrStr.trim().length > 0) {
						return getErrorObject(
							"InvalidTag",
							"Closing tag '" + tagName + "' can't have attributes or invalid starting.",
							getLineNumberForPosition(xmlData, tagStartPos),
						);
					} else if (tags.length === 0) {
						return getErrorObject(
							"InvalidTag",
							"Closing tag '" + tagName + "' has not been opened.",
							getLineNumberForPosition(xmlData, tagStartPos),
						);
					} else {
						const otg = tags.pop();
						if (tagName !== otg.tagName) {
							let openPos = getLineNumberForPosition(xmlData, otg.tagStartPos);
							return getErrorObject(
								"InvalidTag",
								"Expected closing tag '" +
									otg.tagName +
									"' (opened in line " +
									openPos.line +
									", col " +
									openPos.col +
									") instead of closing tag '" +
									tagName +
									"'.",
								getLineNumberForPosition(xmlData, tagStartPos),
							);
						}
						if (tags.length == 0) {
							reachedRoot = true;
						}
					}
				} else {
					const isValid = validateAttributeString(attrStr, options);
					if (isValid !== true) {
						return getErrorObject(
							isValid.err.code,
							isValid.err.msg,
							getLineNumberForPosition(xmlData, i - attrStr.length + isValid.err.line),
						);
					}
					if (reachedRoot === true) {
						return getErrorObject(
							"InvalidXml",
							"Multiple possible root nodes found.",
							getLineNumberForPosition(xmlData, i),
						);
					} else if (options.unpairedTags.indexOf(tagName) !== -1) {
					} else {
						tags.push({ tagName, tagStartPos });
					}
					tagFound = true;
				}
				for (i++; i < xmlData.length; i++) {
					if (xmlData[i] === "<") {
						if (xmlData[i + 1] === "!") {
							i++;
							i = readCommentAndCDATA(xmlData, i);
							continue;
						} else if (xmlData[i + 1] === "?") {
							i = readPI(xmlData, ++i);
							if (i.err) return i;
						} else {
							break;
						}
					} else if (xmlData[i] === "&") {
						const afterAmp = validateAmpersand(xmlData, i);
						if (afterAmp == -1)
							return getErrorObject(
								"InvalidChar",
								"char '&' is not expected.",
								getLineNumberForPosition(xmlData, i),
							);
						i = afterAmp;
					} else {
						if (reachedRoot === true && !isWhiteSpace(xmlData[i])) {
							return getErrorObject(
								"InvalidXml",
								"Extra text at the end",
								getLineNumberForPosition(xmlData, i),
							);
						}
					}
				}
				if (xmlData[i] === "<") {
					i--;
				}
			}
		} else {
			if (isWhiteSpace(xmlData[i])) {
				continue;
			}
			return getErrorObject(
				"InvalidChar",
				"char '" + xmlData[i] + "' is not expected.",
				getLineNumberForPosition(xmlData, i),
			);
		}
	}
	if (!tagFound) {
		return getErrorObject("InvalidXml", "Start tag expected.", 1);
	} else if (tags.length == 1) {
		return getErrorObject(
			"InvalidTag",
			"Unclosed tag '" + tags[0].tagName + "'.",
			getLineNumberForPosition(xmlData, tags[0].tagStartPos),
		);
	} else if (tags.length > 0) {
		return getErrorObject(
			"InvalidXml",
			"Invalid '" +
				JSON.stringify(
					tags.map((t) => t.tagName),
					null,
					4,
				).replace(/\r?\n/g, "") +
				"' found.",
			{ line: 1, col: 1 },
		);
	}
	return true;
});
/** @line 11 */
(function ie(r, e) {
	e = Object.assign({}, At, e);
	let t = [],
		n = !1,
		s = !1;
	r[0] === "\uFEFF" && (r = r.substr(1));
	for (let i = 0; i < r.length; i++)
		if (r[i] === "<" && r[i + 1] === "?") {
			if (((i += 2), (i = Xe(r, i)), i.err)) return i;
		} else if (r[i] === "<") {
			let a = i;
			if ((i++, r[i] === "!")) {
				i = Ye(r, i);
				continue;
			} else {
				let l = !1;
				r[i] === "/" && ((l = !0), i++);
				let o = "";
				for (
					;
					i < r.length &&
					r[i] !== ">" &&
					r[i] !== " " &&
					r[i] !== "	" &&
					r[i] !==
						`
` &&
					r[i] !== "\r";
					i++
				)
					o += r[i];
				if (
					((o = o.trim()),
					o[o.length - 1] === "/" && ((o = o.substring(0, o.length - 1)), i--),
					!Ot(o))
				) {
					let p;
					return (
						o.trim().length === 0
							? (p = "Invalid space after '<'.")
							: (p = "Tag '" + o + "' is an invalid name."),
						x("InvalidTag", p, w(r, i))
					);
				}
				let c = St(r, i);
				if (c === !1)
					return x("InvalidAttr", "Attributes for '" + o + "' have open quote.", w(r, i));
				let d = c.value;
				if (((i = c.index), d[d.length - 1] === "/")) {
					let p = i - d.length;
					d = d.substring(0, d.length - 1);
					let u = ze(d, e);
					if (u === !0) n = !0;
					else return x(u.err.code, u.err.msg, w(r, p + u.err.line));
				} else if (l)
					if (c.tagClosed) {
						if (d.trim().length > 0)
							return x(
								"InvalidTag",
								"Closing tag '" + o + "' can't have attributes or invalid starting.",
								w(r, a),
							);
						if (t.length === 0)
							return x("InvalidTag", "Closing tag '" + o + "' has not been opened.", w(r, a));
						{
							let p = t.pop();
							if (o !== p.tagName) {
								let u = w(r, p.tagStartPos);
								return x(
									"InvalidTag",
									"Expected closing tag '" +
										p.tagName +
										"' (opened in line " +
										u.line +
										", col " +
										u.col +
										") instead of closing tag '" +
										o +
										"'.",
									w(r, a),
								);
							}
							t.length == 0 && (s = !0);
						}
					} else
						return x("InvalidTag", "Closing tag '" + o + "' doesn't have proper closing.", w(r, i));
				else {
					let p = ze(d, e);
					if (p !== !0) return x(p.err.code, p.err.msg, w(r, i - d.length + p.err.line));
					if (s === !0) return x("InvalidXml", "Multiple possible root nodes found.", w(r, i));
					(e.unpairedTags.indexOf(o) !== -1 || t.push({ tagName: o, tagStartPos: a }), (n = !0));
				}
				for (i++; i < r.length; i++)
					if (r[i] === "<")
						if (r[i + 1] === "!") {
							(i++, (i = Ye(r, i)));
							continue;
						} else if (r[i + 1] === "?") {
							if (((i = Xe(r, ++i)), i.err)) return i;
						} else break;
					else if (r[i] === "&") {
						let p = It(r, i);
						if (p == -1) return x("InvalidChar", "char '&' is not expected.", w(r, i));
						i = p;
					} else if (s === !0 && !j(r[i])) return x("InvalidXml", "Extra text at the end", w(r, i));
				r[i] === "<" && i--;
			}
		} else {
			if (j(r[i])) continue;
			return x("InvalidChar", "char '" + r[i] + "' is not expected.", w(r, i));
		}
	if (n) {
		if (t.length == 1)
			return x("InvalidTag", "Unclosed tag '" + t[0].tagName + "'.", w(r, t[0].tagStartPos));
		if (t.length > 0)
			return x(
				"InvalidXml",
				"Invalid '" +
					JSON.stringify(
						t.map((i) => i.tagName),
						null,
						4,
					).replace(/\r?\n/g, "") +
					"' found.",
				{ line: 1, col: 1 },
			);
	} else return x("InvalidXml", "Start tag expected.", 1);
	return !0;
});
/** @line 11 */
(function d(t, e) {
	e = Object.assign({}, h, e);
	let i = [],
		r = !1,
		n = !1;
	"\uFEFF" === t[0] && (t = t.substr(1));
	for (let s = 0; s < t.length; s++)
		if ("<" === t[s] && "?" === t[s + 1]) {
			if (((s += 2), (s = c(t, s)).err)) return s;
		} else if ("<" === t[s]) {
			let a = s;
			if ("!" === t[++s]) {
				s = f(t, s);
				continue;
			}
			{
				let l = !1;
				"/" === t[s] && ((l = !0), s++);
				let p = "";
				for (
					;
					s < t.length &&
					">" !== t[s] &&
					" " !== t[s] &&
					"	" !== t[s] &&
					"\n" !== t[s] &&
					"\r" !== t[s];
					s++
				)
					p += t[s];
				if (
					("/" === (p = p.trim())[p.length - 1] && ((p = p.substring(0, p.length - 1)), s--), !o(p))
				)
					return m(
						"InvalidTag",
						0 === p.trim().length
							? "Invalid space after '<'."
							: "Tag '" + p + "' is an invalid name.",
						x(t, s),
					);
				let h = (function (t, e) {
					let i = "",
						r = "",
						n = !1;
					for (; e < t.length; e++) {
						if ('"' === t[e] || "'" === t[e]) "" === r ? (r = t[e]) : r !== t[e] || (r = "");
						else if (">" === t[e] && "" === r) {
							n = !0;
							break;
						}
						i += t[e];
					}
					return "" === r && { value: i, index: e, tagClosed: n };
				})(t, s);
				if (!1 === h)
					return m("InvalidAttr", "Attributes for '" + p + "' have open quote.", x(t, s));
				let d = h.value;
				if (((s = h.index), "/" === d[d.length - 1])) {
					let i = s - d.length,
						n = g((d = d.substring(0, d.length - 1)), e);
					if (!0 !== n) return m(n.err.code, n.err.msg, x(t, i + n.err.line));
					r = !0;
				} else if (l)
					if (!h.tagClosed)
						return m("InvalidTag", "Closing tag '" + p + "' doesn't have proper closing.", x(t, s));
					else {
						if (d.trim().length > 0)
							return m(
								"InvalidTag",
								"Closing tag '" + p + "' can't have attributes or invalid starting.",
								x(t, a),
							);
						if (0 === i.length)
							return m("InvalidTag", "Closing tag '" + p + "' has not been opened.", x(t, a));
						let e = i.pop();
						if (p !== e.tagName) {
							let i = x(t, e.tagStartPos);
							return m(
								"InvalidTag",
								"Expected closing tag '" +
									e.tagName +
									"' (opened in line " +
									i.line +
									", col " +
									i.col +
									") instead of closing tag '" +
									p +
									"'.",
								x(t, a),
							);
						}
						0 == i.length && (n = !0);
					}
				else {
					let o = g(d, e);
					if (!0 !== o) return m(o.err.code, o.err.msg, x(t, s - d.length + o.err.line));
					if (!0 === n) return m("InvalidXml", "Multiple possible root nodes found.", x(t, s));
					(-1 !== e.unpairedTags.indexOf(p) || i.push({ tagName: p, tagStartPos: a }), (r = !0));
				}
				for (s++; s < t.length; s++)
					if ("<" === t[s])
						if ("!" === t[s + 1]) {
							s = f(t, ++s);
							continue;
						} else if ("?" === t[s + 1]) {
							if ((s = c(t, ++s)).err) return s;
						} else break;
					else if ("&" === t[s]) {
						let e = (function (t, e) {
							if (";" === t[++e]) return -1;
							if ("#" === t[e]) {
								var i = ++e;
								let r = /\d/;
								for ("x" === t[i] && (i++, (r = /[\da-fA-F]/)); i < t.length; i++) {
									if (";" === t[i]) return i;
									if (!t[i].match(r)) break;
								}
								return -1;
							}
							let r = 0;
							for (; e < t.length; e++, r++)
								if (!t[e].match(/\w/) || !(r < 20)) {
									if (";" === t[e]) break;
									return -1;
								}
							return e;
						})(t, s);
						if (-1 == e) return m("InvalidChar", "char '&' is not expected.", x(t, s));
						s = e;
					} else if (!0 === n && !u(t[s])) return m("InvalidXml", "Extra text at the end", x(t, s));
				"<" === t[s] && s--;
			}
		} else {
			if (u(t[s])) continue;
			return m("InvalidChar", "char '" + t[s] + "' is not expected.", x(t, s));
		}
	return r
		? 1 == i.length
			? m("InvalidTag", "Unclosed tag '" + i[0].tagName + "'.", x(t, i[0].tagStartPos))
			: !(i.length > 0) ||
				m(
					"InvalidXml",
					"Invalid '" +
						JSON.stringify(
							i.map((t) => t.tagName),
							null,
							4,
						).replace(/\r?\n/g, "") +
						"' found.",
					{ line: 1, col: 1 },
				)
		: m("InvalidXml", "Start tag expected.", 1);
});
/** @line 201 */
(function readPI(xmlData, i) {
	const start = i;
	for (; i < xmlData.length; i++) {
		if (xmlData[i] == "?" || xmlData[i] == " ") {
			const tagname = xmlData.substr(start, i - start);
			if (i > 5 && tagname === "xml") {
				return getErrorObject(
					"InvalidXml",
					"XML declaration allowed only at the start of the document.",
					getLineNumberForPosition(xmlData, i),
				);
			} else if (xmlData[i] == "?" && xmlData[i + 1] == ">") {
				i++;
				break;
			} else {
				continue;
			}
		}
	}
	return i;
});
/** @line 201 */
(function Xe(r, e) {
	let t = e;
	for (; e < r.length; e++)
		if (r[e] == "?" || r[e] == " ") {
			let n = r.substr(t, e - t);
			if (e > 5 && n === "xml")
				return x(
					"InvalidXml",
					"XML declaration allowed only at the start of the document.",
					w(r, e),
				);
			if (r[e] == "?" && r[e + 1] == ">") {
				e++;
				break;
			} else continue;
		}
	return e;
});
/** @line 201 */
(function c(t, e) {
	let i = e;
	for (; e < t.length; e++)
		if ("?" == t[e] || " " == t[e]) {
			let r = t.substr(i, e - i);
			if (e > 5 && "xml" === r)
				return m(
					"InvalidXml",
					"XML declaration allowed only at the start of the document.",
					x(t, e),
				);
			if ("?" != t[e] || ">" != t[e + 1]) continue;
			e++;
			break;
		}
	return e;
});
/** @line 221 */
(function readCommentAndCDATA(xmlData, i) {
	if (xmlData.length > i + 5 && xmlData[i + 1] === "-" && xmlData[i + 2] === "-") {
		for (i += 3; i < xmlData.length; i++) {
			if (xmlData[i] === "-" && xmlData[i + 1] === "-" && xmlData[i + 2] === ">") {
				i += 2;
				break;
			}
		}
	} else if (
		xmlData.length > i + 8 &&
		xmlData[i + 1] === "D" &&
		xmlData[i + 2] === "O" &&
		xmlData[i + 3] === "C" &&
		xmlData[i + 4] === "T" &&
		xmlData[i + 5] === "Y" &&
		xmlData[i + 6] === "P" &&
		xmlData[i + 7] === "E"
	) {
		let angleBracketsCount = 1;
		for (i += 8; i < xmlData.length; i++) {
			if (xmlData[i] === "<") {
				angleBracketsCount++;
			} else if (xmlData[i] === ">") {
				angleBracketsCount--;
				if (angleBracketsCount === 0) {
					break;
				}
			}
		}
	} else if (
		xmlData.length > i + 9 &&
		xmlData[i + 1] === "[" &&
		xmlData[i + 2] === "C" &&
		xmlData[i + 3] === "D" &&
		xmlData[i + 4] === "A" &&
		xmlData[i + 5] === "T" &&
		xmlData[i + 6] === "A" &&
		xmlData[i + 7] === "["
	) {
		for (i += 8; i < xmlData.length; i++) {
			if (xmlData[i] === "]" && xmlData[i + 1] === "]" && xmlData[i + 2] === ">") {
				i += 2;
				break;
			}
		}
	}
	return i;
});
/** @line 221 */
(function Ye(r, e) {
	if (r.length > e + 5 && r[e + 1] === "-" && r[e + 2] === "-") {
		for (e += 3; e < r.length; e++)
			if (r[e] === "-" && r[e + 1] === "-" && r[e + 2] === ">") {
				e += 2;
				break;
			}
	} else if (
		r.length > e + 8 &&
		r[e + 1] === "D" &&
		r[e + 2] === "O" &&
		r[e + 3] === "C" &&
		r[e + 4] === "T" &&
		r[e + 5] === "Y" &&
		r[e + 6] === "P" &&
		r[e + 7] === "E"
	) {
		let t = 1;
		for (e += 8; e < r.length; e++)
			if (r[e] === "<") t++;
			else if (r[e] === ">" && (t--, t === 0)) break;
	} else if (
		r.length > e + 9 &&
		r[e + 1] === "[" &&
		r[e + 2] === "C" &&
		r[e + 3] === "D" &&
		r[e + 4] === "A" &&
		r[e + 5] === "T" &&
		r[e + 6] === "A" &&
		r[e + 7] === "["
	) {
		for (e += 8; e < r.length; e++)
			if (r[e] === "]" && r[e + 1] === "]" && r[e + 2] === ">") {
				e += 2;
				break;
			}
	}
	return e;
});
/** @line 221 */
(function f(t, e) {
	if (t.length > e + 5 && "-" === t[e + 1] && "-" === t[e + 2]) {
		for (e += 3; e < t.length; e++)
			if ("-" === t[e] && "-" === t[e + 1] && ">" === t[e + 2]) {
				e += 2;
				break;
			}
	} else if (
		t.length > e + 8 &&
		"D" === t[e + 1] &&
		"O" === t[e + 2] &&
		"C" === t[e + 3] &&
		"T" === t[e + 4] &&
		"Y" === t[e + 5] &&
		"P" === t[e + 6] &&
		"E" === t[e + 7]
	) {
		let i = 1;
		for (e += 8; e < t.length; e++)
			if ("<" === t[e]) i++;
			else if (">" === t[e] && 0 == --i) break;
	} else if (
		t.length > e + 9 &&
		"[" === t[e + 1] &&
		"C" === t[e + 2] &&
		"D" === t[e + 3] &&
		"A" === t[e + 4] &&
		"T" === t[e + 5] &&
		"A" === t[e + 6] &&
		"[" === t[e + 7]
	) {
		for (e += 8; e < t.length; e++)
			if ("]" === t[e] && "]" === t[e + 1] && ">" === t[e + 2]) {
				e += 2;
				break;
			}
	}
	return e;
});
/** @line 280 */
(function readAttributeStr(xmlData, i) {
	let attrStr = "";
	let startChar = "";
	let tagClosed = false;
	for (; i < xmlData.length; i++) {
		if (xmlData[i] === doubleQuote || xmlData[i] === singleQuote) {
			if (startChar === "") {
				startChar = xmlData[i];
			} else if (startChar !== xmlData[i]) {
			} else {
				startChar = "";
			}
		} else if (xmlData[i] === ">") {
			if (startChar === "") {
				tagClosed = true;
				break;
			}
		}
		attrStr += xmlData[i];
	}
	if (startChar !== "") {
		return false;
	}
	return {
		value: attrStr,
		index: i,
		tagClosed,
	};
});
/** @line 280 */
(function St(r, e) {
	let t = "",
		n = "",
		s = !1;
	for (; e < r.length; e++) {
		if (r[e] === Tt || r[e] === Ct) n === "" ? (n = r[e]) : n !== r[e] || (n = "");
		else if (r[e] === ">" && n === "") {
			s = !0;
			break;
		}
		t += r[e];
	}
	return n !== "" ? !1 : { value: t, index: e, tagClosed: s };
});
/** @line 344 */
(function scanAttributeTokens(attrStr) {
	const tokens = [];
	const len = attrStr.length;
	let i = 0;
	while (i < len) {
		const tokenStart = i;
		while (i < len && isWhiteSpace(attrStr[i])) i++;
		if (i >= len) break;
		if (attrStr[i] === "=") {
			i++;
			continue;
		}
		const leadingWs = attrStr.slice(tokenStart, i);
		const nameStart = i;
		while (i < len && !isWhiteSpace(attrStr[i]) && attrStr[i] !== "=") i++;
		const name = attrStr.slice(nameStart, i);
		let equalsGroup;
		let j = i;
		while (j < len && isWhiteSpace(attrStr[j])) j++;
		if (j < len && attrStr[j] === "=") {
			equalsGroup = attrStr.slice(i, j + 1);
			i = j + 1;
		}
		let quoteChar;
		let value;
		let k = i;
		while (k < len && isWhiteSpace(attrStr[k])) k++;
		if (k < len && (attrStr[k] === '"' || attrStr[k] === "'")) {
			const valueStart = k + 1;
			const closeIdx = attrStr.indexOf(attrStr[k], valueStart);
			if (closeIdx !== -1) {
				quoteChar = attrStr[k];
				value = attrStr.slice(valueStart, closeIdx);
				i = closeIdx + 1;
			}
		}
		const token = { startIndex: tokenStart };
		token[1] = leadingWs;
		token[2] = name;
		token[3] = equalsGroup;
		token[4] = quoteChar !== void 0 ? true : void 0;
		token[5] = quoteChar;
		token[6] = value;
		tokens.push(token);
	}
	return tokens;
});
/** @line 344 */
(function _t(r) {
	let e = [],
		t = r.length,
		n = 0;
	for (; n < t;) {
		let s = n;
		for (; n < t && j(r[n]);) n++;
		if (n >= t) break;
		if (r[n] === "=") {
			n++;
			continue;
		}
		let i = r.slice(s, n),
			a = n;
		for (; n < t && !j(r[n]) && r[n] !== "=";) n++;
		let l = r.slice(a, n),
			o,
			c = n;
		for (; c < t && j(r[c]);) c++;
		c < t && r[c] === "=" && ((o = r.slice(n, c + 1)), (n = c + 1));
		let d,
			p,
			u = n;
		for (; u < t && j(r[u]);) u++;
		if (u < t && (r[u] === '"' || r[u] === "'")) {
			let f = u + 1,
				g = r.indexOf(r[u], f);
			g !== -1 && ((d = r[u]), (p = r.slice(f, g)), (n = g + 1));
		}
		let h = { startIndex: s };
		((h[1] = i),
			(h[2] = l),
			(h[3] = o),
			(h[4] = d !== void 0 ? !0 : void 0),
			(h[5] = d),
			(h[6] = p),
			e.push(h));
	}
	return e;
});
/** @line 411 */
(function validateAttributeString(attrStr, options) {
	const matches = scanAttributeTokens(attrStr);
	const attrNames = {};
	for (let i = 0; i < matches.length; i++) {
		if (matches[i][1].length === 0) {
			return getErrorObject(
				"InvalidAttr",
				"Attribute '" + matches[i][2] + "' has no space in starting.",
				getPositionFromMatch(matches[i]),
			);
		} else if (matches[i][3] !== void 0 && matches[i][4] === void 0) {
			return getErrorObject(
				"InvalidAttr",
				"Attribute '" + matches[i][2] + "' is without value.",
				getPositionFromMatch(matches[i]),
			);
		} else if (matches[i][3] === void 0 && !options.allowBooleanAttributes) {
			return getErrorObject(
				"InvalidAttr",
				"boolean attribute '" + matches[i][2] + "' is not allowed.",
				getPositionFromMatch(matches[i]),
			);
		}
		const attrName = matches[i][2];
		if (!validateAttrName(attrName)) {
			return getErrorObject(
				"InvalidAttr",
				"Attribute '" + attrName + "' is an invalid name.",
				getPositionFromMatch(matches[i]),
			);
		}
		if (!Object.prototype.hasOwnProperty.call(attrNames, attrName)) {
			attrNames[attrName] = 1;
		} else {
			return getErrorObject(
				"InvalidAttr",
				"Attribute '" + attrName + "' is repeated.",
				getPositionFromMatch(matches[i]),
			);
		}
	}
	return true;
});
/** @line 411 */
(function ze(r, e) {
	let t = _t(r),
		n = {};
	for (let s = 0; s < t.length; s++) {
		if (t[s][1].length === 0)
			return x("InvalidAttr", "Attribute '" + t[s][2] + "' has no space in starting.", z(t[s]));
		if (t[s][3] !== void 0 && t[s][4] === void 0)
			return x("InvalidAttr", "Attribute '" + t[s][2] + "' is without value.", z(t[s]));
		if (t[s][3] === void 0 && !e.allowBooleanAttributes)
			return x("InvalidAttr", "boolean attribute '" + t[s][2] + "' is not allowed.", z(t[s]));
		let i = t[s][2];
		if (!Lt(i)) return x("InvalidAttr", "Attribute '" + i + "' is an invalid name.", z(t[s]));
		if (!Object.prototype.hasOwnProperty.call(n, i)) n[i] = 1;
		else return x("InvalidAttr", "Attribute '" + i + "' is repeated.", z(t[s]));
	}
	return !0;
});
/** @line 411 */
(function g(t, e) {
	let i = (function (t) {
			let e = [],
				i = t.length,
				r = 0;
			for (; r < i;) {
				let n,
					s,
					a,
					o = r;
				for (; r < i && u(t[r]);) r++;
				if (r >= i) break;
				if ("=" === t[r]) {
					r++;
					continue;
				}
				let l = t.slice(o, r),
					p = r;
				for (; r < i && !u(t[r]) && "=" !== t[r];) r++;
				let h = t.slice(p, r),
					d = r;
				for (; d < i && u(t[d]);) d++;
				d < i && "=" === t[d] && ((n = t.slice(r, d + 1)), (r = d + 1));
				let c = r;
				for (; c < i && u(t[c]);) c++;
				if (c < i && ('"' === t[c] || "'" === t[c])) {
					let e = c + 1,
						i = t.indexOf(t[c], e);
					-1 !== i && ((s = t[c]), (a = t.slice(e, i)), (r = i + 1));
				}
				let f = { startIndex: o };
				((f[1] = l),
					(f[2] = h),
					(f[3] = n),
					(f[4] = void 0 !== s || void 0),
					(f[5] = s),
					(f[6] = a),
					e.push(f));
			}
			return e;
		})(t),
		r = {};
	for (let t = 0; t < i.length; t++) {
		if (0 === i[t][1].length)
			return m("InvalidAttr", "Attribute '" + i[t][2] + "' has no space in starting.", b(i[t]));
		if (void 0 !== i[t][3] && void 0 === i[t][4])
			return m("InvalidAttr", "Attribute '" + i[t][2] + "' is without value.", b(i[t]));
		if (void 0 === i[t][3] && !e.allowBooleanAttributes)
			return m("InvalidAttr", "boolean attribute '" + i[t][2] + "' is not allowed.", b(i[t]));
		let n = i[t][2];
		if (!o(n)) return m("InvalidAttr", "Attribute '" + n + "' is an invalid name.", b(i[t]));
		if (Object.prototype.hasOwnProperty.call(r, n))
			return m("InvalidAttr", "Attribute '" + n + "' is repeated.", b(i[t]));
		r[n] = 1;
	}
	return !0;
});
/** @line 447 */
(function validateNumberAmpersand(xmlData, i) {
	let re = /\d/;
	if (xmlData[i] === "x") {
		i++;
		re = /[\da-fA-F]/;
	}
	for (; i < xmlData.length; i++) {
		if (xmlData[i] === ";") return i;
		if (!xmlData[i].match(re)) break;
	}
	return -1;
});
/** @line 447 */
(function vt(r, e) {
	let t = /\d/;
	for (r[e] === "x" && (e++, (t = /[\da-fA-F]/)); e < r.length; e++) {
		if (r[e] === ";") return e;
		if (!r[e].match(t)) break;
	}
	return -1;
});
/** @line 462 */
(function validateAmpersand(xmlData, i) {
	i++;
	if (xmlData[i] === ";") return -1;
	if (xmlData[i] === "#") {
		i++;
		return validateNumberAmpersand(xmlData, i);
	}
	let count = 0;
	for (; i < xmlData.length; i++, count++) {
		if (xmlData[i].match(/\w/) && count < 20) continue;
		if (xmlData[i] === ";") break;
		return -1;
	}
	return i;
});
/** @line 462 */
(function It(r, e) {
	if ((e++, r[e] === ";")) return -1;
	if (r[e] === "#") return (e++, vt(r, e));
	let t = 0;
	for (; e < r.length; e++, t++)
		if (!(r[e].match(/\w/) && t < 20)) {
			if (r[e] === ";") break;
			return -1;
		}
	return e;
});
/** @line 504 */
(function getLineNumberForPosition(xmlData, index) {
	const lines = xmlData.substring(0, index).split(/\r?\n/);
	return {
		line: lines.length,
		// column number is last line's length + 1, because column numbering starts at 1:
		col: lines[lines.length - 1].length + 1,
	};
});
/**
 * @package fast-xml-parser
 * @version 5.12.1
 * @source https://unpkg.com/fast-xml-parser@5.12.1/src/xmlparser/DocTypeReader.js
 * @license MIT
 */
/** @line 13 */
({
	method(xmlData, i) {
		const entities = /* @__PURE__ */ Object.create(null);
		let entityCount = 0;
		if (
			xmlData[i + 3] === "O" &&
			xmlData[i + 4] === "C" &&
			xmlData[i + 5] === "T" &&
			xmlData[i + 6] === "Y" &&
			xmlData[i + 7] === "P" &&
			xmlData[i + 8] === "E"
		) {
			i = i + 9;
			let angleBracketsCount = 1;
			let hasBody = false,
				comment = false;
			let quoteChar = null;
			let exp = "";
			for (; i < xmlData.length; i++) {
				if (quoteChar !== null) {
					if (xmlData[i] === quoteChar) quoteChar = null;
					exp += xmlData[i];
					continue;
				}
				if (!hasBody && !comment && (xmlData[i] === '"' || xmlData[i] === "'")) {
					quoteChar = xmlData[i];
					exp += xmlData[i];
					continue;
				}
				if (xmlData[i] === "<" && !comment) {
					if (hasBody && hasSeq(xmlData, "!ENTITY", i)) {
						i += 7;
						let entityName, val;
						[entityName, val, i] = this.readEntityExp(xmlData, i + 1, this.suppressValidationErr);
						if (val.indexOf("&") === -1) {
							if (
								this.options.enabled !== false &&
								this.options.maxEntityCount != null &&
								entityCount >= this.options.maxEntityCount
							) {
								throw new Error(
									`Entity count (${entityCount + 1}) exceeds maximum allowed (${this.options.maxEntityCount})`,
								);
							}
							entities[entityName] = val;
							entityCount++;
						}
					} else if (hasBody && hasSeq(xmlData, "!ELEMENT", i)) {
						i += 8;
						const { index } = this.readElementExp(xmlData, i + 1);
						i = index;
					} else if (hasBody && hasSeq(xmlData, "!ATTLIST", i)) {
						i += 8;
					} else if (hasBody && hasSeq(xmlData, "!NOTATION", i)) {
						i += 9;
						const { index } = this.readNotationExp(xmlData, i + 1, this.suppressValidationErr);
						i = index;
					} else if (hasSeq(xmlData, "!--", i)) comment = true;
					else throw new Error(`Invalid DOCTYPE`);
					angleBracketsCount++;
					exp = "";
				} else if (xmlData[i] === ">") {
					if (comment) {
						if (xmlData[i - 1] === "-" && xmlData[i - 2] === "-") {
							comment = false;
							angleBracketsCount--;
						}
					} else {
						angleBracketsCount--;
					}
					if (angleBracketsCount === 0) {
						break;
					}
				} else if (xmlData[i] === "[") {
					hasBody = true;
				} else {
					exp += xmlData[i];
				}
			}
			if (quoteChar !== null || angleBracketsCount !== 0) {
				throw new Error(`Unclosed DOCTYPE`);
			}
		} else {
			throw new Error(`Invalid Tag instead of DOCTYPE`);
		}
		return { entities, i };
	},
});
/** @line 13 */
({
	method(e, t) {
		let n = Object.create(null),
			s = 0;
		if (
			e[t + 3] === "O" &&
			e[t + 4] === "C" &&
			e[t + 5] === "T" &&
			e[t + 6] === "Y" &&
			e[t + 7] === "P" &&
			e[t + 8] === "E"
		) {
			t = t + 9;
			let i = 1,
				a = !1,
				l = !1,
				o = null,
				c = "";
			for (; t < e.length; t++) {
				if (o !== null) {
					(e[t] === o && (o = null), (c += e[t]));
					continue;
				}
				if (!a && !l && (e[t] === '"' || e[t] === "'")) {
					((o = e[t]), (c += e[t]));
					continue;
				}
				if (e[t] === "<" && !l) {
					if (a && M(e, "!ENTITY", t)) {
						t += 7;
						let d, p;
						if (
							(([d, p, t] = this.readEntityExp(e, t + 1, this.suppressValidationErr)),
							p.indexOf("&") === -1)
						) {
							if (
								this.options.enabled !== !1 &&
								this.options.maxEntityCount != null &&
								s >= this.options.maxEntityCount
							)
								throw new Error(
									`Entity count (${s + 1}) exceeds maximum allowed (${this.options.maxEntityCount})`,
								);
							((n[d] = p), s++);
						}
					} else if (a && M(e, "!ELEMENT", t)) {
						t += 8;
						let { index: d } = this.readElementExp(e, t + 1);
						t = d;
					} else if (a && M(e, "!ATTLIST", t)) t += 8;
					else if (a && M(e, "!NOTATION", t)) {
						t += 9;
						let { index: d } = this.readNotationExp(e, t + 1, this.suppressValidationErr);
						t = d;
					} else if (M(e, "!--", t)) l = !0;
					else throw new Error("Invalid DOCTYPE");
					(i++, (c = ""));
				} else if (e[t] === ">") {
					if ((l ? e[t - 1] === "-" && e[t - 2] === "-" && ((l = !1), i--) : i--, i === 0)) break;
				} else e[t] === "[" ? (a = !0) : (c += e[t]);
			}
			if (o !== null || i !== 0) throw new Error("Unclosed DOCTYPE");
		} else throw new Error("Invalid Tag instead of DOCTYPE");
		return { entities: n, i: t };
	},
});
/** @line 13 */
({
	method(t, e) {
		let i = Object.create(null),
			r = 0;
		if (
			"O" === t[e + 3] &&
			"C" === t[e + 4] &&
			"T" === t[e + 5] &&
			"Y" === t[e + 6] &&
			"P" === t[e + 7] &&
			"E" === t[e + 8]
		) {
			e += 9;
			let n = 1,
				s = !1,
				a = !1,
				o = null,
				l = "";
			for (; e < t.length; e++) {
				if (null !== o) {
					(t[e] === o && (o = null), (l += t[e]));
					continue;
				}
				if (!s && !a && ('"' === t[e] || "'" === t[e])) {
					((o = t[e]), (l += t[e]));
					continue;
				}
				if ("<" !== t[e] || a)
					if (">" === t[e]) {
						if ((a ? "-" === t[e - 1] && "-" === t[e - 2] && ((a = !1), n--) : n--, 0 === n)) break;
					} else "[" === t[e] ? (s = !0) : (l += t[e]);
				else {
					if (s && Y(t, "!ENTITY", e)) {
						let n, s;
						if (
							((e += 7),
							([n, s, e] = this.readEntityExp(t, e + 1, this.suppressValidationErr)),
							-1 === s.indexOf("&"))
						) {
							if (
								!1 !== this.options.enabled &&
								null != this.options.maxEntityCount &&
								r >= this.options.maxEntityCount
							)
								throw Error(
									`Entity count (${r + 1}) exceeds maximum allowed (${this.options.maxEntityCount})`,
								);
							((i[n] = s), r++);
						}
					} else if (s && Y(t, "!ELEMENT", e)) {
						e += 8;
						let { index: i } = this.readElementExp(t, e + 1);
						e = i;
					} else if (s && Y(t, "!ATTLIST", e)) e += 8;
					else if (s && Y(t, "!NOTATION", e)) {
						e += 9;
						let { index: i } = this.readNotationExp(t, e + 1, this.suppressValidationErr);
						e = i;
					} else if (Y(t, "!--", e)) a = !0;
					else throw Error("Invalid DOCTYPE");
					(n++, (l = ""));
				}
			}
			if (null !== o || 0 !== n) throw Error("Unclosed DOCTYPE");
		} else throw Error("Invalid Tag instead of DOCTYPE");
		return { entities: i, i: e };
	},
});
/** @line 105 */
({
	method(xmlData, i) {
		i = skipWhitespace(xmlData, i);
		const startIndex = i;
		while (
			i < xmlData.length &&
			!/\s/.test(xmlData[i]) &&
			xmlData[i] !== '"' &&
			xmlData[i] !== "'"
		) {
			i++;
		}
		let entityName = xmlData.substring(startIndex, i);
		validateEntityName2(entityName, { xmlVersion: this.xmlVersion });
		i = skipWhitespace(xmlData, i);
		if (!this.suppressValidationErr) {
			if (xmlData.substring(i, i + 6).toUpperCase() === "SYSTEM") {
				throw new Error("External entities are not supported");
			} else if (xmlData[i] === "%") {
				throw new Error("Parameter entities are not supported");
			}
		}
		let entityValue = "";
		[i, entityValue] = this.readIdentifierVal(xmlData, i, "entity");
		if (
			this.options.enabled !== false &&
			this.options.maxEntitySize != null &&
			entityValue.length > this.options.maxEntitySize
		) {
			throw new Error(
				`Entity "${entityName}" size (${entityValue.length}) exceeds maximum allowed size (${this.options.maxEntitySize})`,
			);
		}
		i--;
		return [entityName, entityValue, i];
	},
});
/** @line 105 */
({
	method(e, t) {
		t = S(e, t);
		let n = t;
		for (; t < e.length && !/\s/.test(e[t]) && e[t] !== '"' && e[t] !== "'";) t++;
		let s = e.substring(n, t);
		if ((Q(s, { xmlVersion: this.xmlVersion }), (t = S(e, t)), !this.suppressValidationErr)) {
			if (e.substring(t, t + 6).toUpperCase() === "SYSTEM")
				throw new Error("External entities are not supported");
			if (e[t] === "%") throw new Error("Parameter entities are not supported");
		}
		let i = "";
		if (
			(([t, i] = this.readIdentifierVal(e, t, "entity")),
			this.options.enabled !== !1 &&
				this.options.maxEntitySize != null &&
				i.length > this.options.maxEntitySize)
		)
			throw new Error(
				`Entity "${s}" size (${i.length}) exceeds maximum allowed size (${this.options.maxEntitySize})`,
			);
		return (t--, [s, i, t]);
	},
});
/** @line 105 */
({
	method(t, e) {
		let i = (e = z(t, e));
		for (; e < t.length && !/\s/.test(t[e]) && '"' !== t[e] && "'" !== t[e];) e++;
		let r = t.substring(i, e);
		if ((H(r, { xmlVersion: this.xmlVersion }), (e = z(t, e)), !this.suppressValidationErr)) {
			if ("SYSTEM" === t.substring(e, e + 6).toUpperCase())
				throw Error("External entities are not supported");
			else if ("%" === t[e]) throw Error("Parameter entities are not supported");
		}
		let n = "";
		if (
			(([e, n] = this.readIdentifierVal(t, e, "entity")),
			!1 !== this.options.enabled &&
				null != this.options.maxEntitySize &&
				n.length > this.options.maxEntitySize)
		)
			throw Error(
				`Entity "${r}" size (${n.length}) exceeds maximum allowed size (${this.options.maxEntitySize})`,
			);
		return [r, n, --e];
	},
});
/** @line 156 */
({
	method(xmlData, i) {
		i = skipWhitespace(xmlData, i);
		const startIndex = i;
		while (i < xmlData.length && !/\s/.test(xmlData[i])) {
			i++;
		}
		let notationName = xmlData.substring(startIndex, i);
		!this.suppressValidationErr &&
			validateEntityName2(notationName, { xmlVersion: this.xmlVersion });
		i = skipWhitespace(xmlData, i);
		const identifierType = xmlData.substring(i, i + 6).toUpperCase();
		if (!this.suppressValidationErr && identifierType !== "SYSTEM" && identifierType !== "PUBLIC") {
			throw new Error(`Expected SYSTEM or PUBLIC, found "${identifierType}"`);
		}
		i += identifierType.length;
		i = skipWhitespace(xmlData, i);
		let publicIdentifier = null;
		let systemIdentifier = null;
		if (identifierType === "PUBLIC") {
			[i, publicIdentifier] = this.readIdentifierVal(xmlData, i, "publicIdentifier");
			i = skipWhitespace(xmlData, i);
			if (xmlData[i] === '"' || xmlData[i] === "'") {
				[i, systemIdentifier] = this.readIdentifierVal(xmlData, i, "systemIdentifier");
			}
		} else if (identifierType === "SYSTEM") {
			[i, systemIdentifier] = this.readIdentifierVal(xmlData, i, "systemIdentifier");
			if (!this.suppressValidationErr && !systemIdentifier) {
				throw new Error("Missing mandatory system identifier for SYSTEM notation");
			}
		}
		return { notationName, publicIdentifier, systemIdentifier, index: --i };
	},
});
/** @line 156 */
({
	method(e, t) {
		t = S(e, t);
		let n = t;
		for (; t < e.length && !/\s/.test(e[t]);) t++;
		let s = e.substring(n, t);
		(!this.suppressValidationErr && Q(s, { xmlVersion: this.xmlVersion }), (t = S(e, t)));
		let i = e.substring(t, t + 6).toUpperCase();
		if (!this.suppressValidationErr && i !== "SYSTEM" && i !== "PUBLIC")
			throw new Error(`Expected SYSTEM or PUBLIC, found "${i}"`);
		((t += i.length), (t = S(e, t)));
		let a = null,
			l = null;
		if (i === "PUBLIC")
			(([t, a] = this.readIdentifierVal(e, t, "publicIdentifier")),
				(t = S(e, t)),
				(e[t] === '"' || e[t] === "'") &&
					([t, l] = this.readIdentifierVal(e, t, "systemIdentifier")));
		else if (
			i === "SYSTEM" &&
			(([t, l] = this.readIdentifierVal(e, t, "systemIdentifier")),
			!this.suppressValidationErr && !l)
		)
			throw new Error("Missing mandatory system identifier for SYSTEM notation");
		return { notationName: s, publicIdentifier: a, systemIdentifier: l, index: --t };
	},
});
/** @line 156 */
({
	method(t, e) {
		let i = (e = z(t, e));
		for (; e < t.length && !/\s/.test(t[e]);) e++;
		let r = t.substring(i, e);
		(this.suppressValidationErr || H(r, { xmlVersion: this.xmlVersion }), (e = z(t, e)));
		let n = t.substring(e, e + 6).toUpperCase();
		if (!this.suppressValidationErr && "SYSTEM" !== n && "PUBLIC" !== n)
			throw Error(`Expected SYSTEM or PUBLIC, found "${n}"`);
		((e += n.length), (e = z(t, e)));
		let s = null,
			a = null;
		if ("PUBLIC" === n)
			(([e, s] = this.readIdentifierVal(t, e, "publicIdentifier")),
				(e = z(t, e)),
				('"' === t[e] || "'" === t[e]) &&
					([e, a] = this.readIdentifierVal(t, e, "systemIdentifier")));
		else if (
			"SYSTEM" === n &&
			(([e, a] = this.readIdentifierVal(t, e, "systemIdentifier")),
			!this.suppressValidationErr && !a)
		)
			throw Error("Missing mandatory system identifier for SYSTEM notation");
		return { notationName: r, publicIdentifier: s, systemIdentifier: a, index: --e };
	},
});
/** @line 209 */
({
	method(xmlData, i, type) {
		let identifierVal = "";
		const startChar = xmlData[i];
		if (startChar !== '"' && startChar !== "'") {
			throw new Error(`Expected quoted string, found "${startChar}"`);
		}
		i++;
		const startIndex = i;
		while (i < xmlData.length && xmlData[i] !== startChar) {
			i++;
		}
		identifierVal = xmlData.substring(startIndex, i);
		if (xmlData[i] !== startChar) {
			throw new Error(`Unterminated ${type} value`);
		}
		i++;
		return [i, identifierVal];
	},
});
/** @line 209 */
({
	method(e, t, n) {
		let s = "",
			i = e[t];
		if (i !== '"' && i !== "'") throw new Error(`Expected quoted string, found "${i}"`);
		t++;
		let a = t;
		for (; t < e.length && e[t] !== i;) t++;
		if (((s = e.substring(a, t)), e[t] !== i)) throw new Error(`Unterminated ${n} value`);
		return (t++, [t, s]);
	},
});
/** @line 209 */
({
	method(t, e, i) {
		let r = "",
			n = t[e];
		if ('"' !== n && "'" !== n) throw Error(`Expected quoted string, found "${n}"`);
		let s = ++e;
		for (; e < t.length && t[e] !== n;) e++;
		if (((r = t.substring(s, e)), t[e] !== n)) throw Error(`Unterminated ${i} value`);
		return [++e, r];
	},
});
/** @line 230 */
({
	method(xmlData, i) {
		i = skipWhitespace(xmlData, i);
		const startIndex = i;
		while (i < xmlData.length && !/\s/.test(xmlData[i])) {
			i++;
		}
		let elementName = xmlData.substring(startIndex, i);
		if (!this.suppressValidationErr && !qName(elementName, { xmlVersion: this.xmlVersion })) {
			throw new Error(`Invalid element name: "${elementName}"`);
		}
		i = skipWhitespace(xmlData, i);
		let contentModel = "";
		if (xmlData[i] === "E" && hasSeq(xmlData, "MPTY", i)) i += 4;
		else if (xmlData[i] === "A" && hasSeq(xmlData, "NY", i)) i += 2;
		else if (xmlData[i] === "(") {
			i++;
			const startIndex2 = i;
			while (i < xmlData.length && xmlData[i] !== ")") {
				i++;
			}
			contentModel = xmlData.substring(startIndex2, i);
			if (xmlData[i] !== ")") {
				throw new Error("Unterminated content model");
			}
		} else if (!this.suppressValidationErr) {
			throw new Error(`Invalid Element Expression, found "${xmlData[i]}"`);
		}
		return {
			elementName,
			contentModel: contentModel.trim(),
			index: i,
		};
	},
});
/** @line 230 */
({
	method(e, t) {
		t = S(e, t);
		let n = t;
		for (; t < e.length && !/\s/.test(e[t]);) t++;
		let s = e.substring(n, t);
		if (!this.suppressValidationErr && !Ee(s, { xmlVersion: this.xmlVersion }))
			throw new Error(`Invalid element name: "${s}"`);
		t = S(e, t);
		let i = "";
		if (e[t] === "E" && M(e, "MPTY", t)) t += 4;
		else if (e[t] === "A" && M(e, "NY", t)) t += 2;
		else if (e[t] === "(") {
			t++;
			let a = t;
			for (; t < e.length && e[t] !== ")";) t++;
			if (((i = e.substring(a, t)), e[t] !== ")")) throw new Error("Unterminated content model");
		} else if (!this.suppressValidationErr)
			throw new Error(`Invalid Element Expression, found "${e[t]}"`);
		return { elementName: s, contentModel: i.trim(), index: t };
	},
});
/** @line 230 */
({
	method(t, e) {
		let i = (e = z(t, e));
		for (; e < t.length && !/\s/.test(t[e]);) e++;
		let r = t.substring(i, e);
		if (!this.suppressValidationErr && !B(r, { xmlVersion: this.xmlVersion }))
			throw Error(`Invalid element name: "${r}"`);
		e = z(t, e);
		let n = "";
		if ("E" === t[e] && Y(t, "MPTY", e)) e += 4;
		else if ("A" === t[e] && Y(t, "NY", e)) e += 2;
		else if ("(" === t[e]) {
			let i = ++e;
			for (; e < t.length && ")" !== t[e];) e++;
			if (((n = t.substring(i, e)), ")" !== t[e])) throw Error("Unterminated content model");
		} else if (!this.suppressValidationErr)
			throw Error(`Invalid Element Expression, found "${t[e]}"`);
		return { elementName: r, contentModel: n.trim(), index: e };
	},
});
/** @line 283 */
({
	method(xmlData, i) {
		i = skipWhitespace(xmlData, i);
		let startIndex = i;
		while (i < xmlData.length && !/\s/.test(xmlData[i])) {
			i++;
		}
		let elementName = xmlData.substring(startIndex, i);
		validateEntityName2(elementName, { xmlVersion: this.xmlVersion });
		i = skipWhitespace(xmlData, i);
		startIndex = i;
		while (i < xmlData.length && !/\s/.test(xmlData[i])) {
			i++;
		}
		let attributeName = xmlData.substring(startIndex, i);
		if (!validateEntityName2(attributeName, { xmlVersion: this.xmlVersion })) {
			throw new Error(`Invalid attribute name: "${attributeName}"`);
		}
		i = skipWhitespace(xmlData, i);
		let attributeType = "";
		if (xmlData.substring(i, i + 8).toUpperCase() === "NOTATION") {
			attributeType = "NOTATION";
			i += 8;
			i = skipWhitespace(xmlData, i);
			if (xmlData[i] !== "(") {
				throw new Error(`Expected '(', found "${xmlData[i]}"`);
			}
			i++;
			let allowedNotations = [];
			while (i < xmlData.length && xmlData[i] !== ")") {
				const startIndex2 = i;
				while (i < xmlData.length && xmlData[i] !== "|" && xmlData[i] !== ")") {
					i++;
				}
				let notation = xmlData.substring(startIndex2, i);
				notation = notation.trim();
				if (!validateEntityName2(notation, { xmlVersion: this.xmlVersion })) {
					throw new Error(`Invalid notation name: "${notation}"`);
				}
				allowedNotations.push(notation);
				if (xmlData[i] === "|") {
					i++;
					i = skipWhitespace(xmlData, i);
				}
			}
			if (xmlData[i] !== ")") {
				throw new Error("Unterminated list of notations");
			}
			i++;
			attributeType += " (" + allowedNotations.join("|") + ")";
		} else {
			const startIndex2 = i;
			while (i < xmlData.length && !/\s/.test(xmlData[i])) {
				i++;
			}
			attributeType += xmlData.substring(startIndex2, i);
			const validTypes = [
				"CDATA",
				"ID",
				"IDREF",
				"IDREFS",
				"ENTITY",
				"ENTITIES",
				"NMTOKEN",
				"NMTOKENS",
			];
			if (!this.suppressValidationErr && !validTypes.includes(attributeType.toUpperCase())) {
				throw new Error(`Invalid attribute type: "${attributeType}"`);
			}
		}
		i = skipWhitespace(xmlData, i);
		let defaultValue = "";
		if (xmlData.substring(i, i + 8).toUpperCase() === "#REQUIRED") {
			defaultValue = "#REQUIRED";
			i += 8;
		} else if (xmlData.substring(i, i + 7).toUpperCase() === "#IMPLIED") {
			defaultValue = "#IMPLIED";
			i += 7;
		} else {
			[i, defaultValue] = this.readIdentifierVal(xmlData, i, "ATTLIST");
		}
		return {
			elementName,
			attributeName,
			attributeType,
			defaultValue,
			index: i,
		};
	},
});
/** @line 283 */
({
	method(e, t) {
		t = S(e, t);
		let n = t;
		for (; t < e.length && !/\s/.test(e[t]);) t++;
		let s = e.substring(n, t);
		for (
			Q(s, { xmlVersion: this.xmlVersion }), t = S(e, t), n = t;
			t < e.length && !/\s/.test(e[t]);
		)
			t++;
		let i = e.substring(n, t);
		if (!Q(i, { xmlVersion: this.xmlVersion })) throw new Error(`Invalid attribute name: "${i}"`);
		t = S(e, t);
		let a = "";
		if (e.substring(t, t + 8).toUpperCase() === "NOTATION") {
			if (((a = "NOTATION"), (t += 8), (t = S(e, t)), e[t] !== "("))
				throw new Error(`Expected '(', found "${e[t]}"`);
			t++;
			let o = [];
			for (; t < e.length && e[t] !== ")";) {
				let c = t;
				for (; t < e.length && e[t] !== "|" && e[t] !== ")";) t++;
				let d = e.substring(c, t);
				if (((d = d.trim()), !Q(d, { xmlVersion: this.xmlVersion })))
					throw new Error(`Invalid notation name: "${d}"`);
				(o.push(d), e[t] === "|" && (t++, (t = S(e, t))));
			}
			if (e[t] !== ")") throw new Error("Unterminated list of notations");
			(t++, (a += " (" + o.join("|") + ")"));
		} else {
			let o = t;
			for (; t < e.length && !/\s/.test(e[t]);) t++;
			a += e.substring(o, t);
			let c = ["CDATA", "ID", "IDREF", "IDREFS", "ENTITY", "ENTITIES", "NMTOKEN", "NMTOKENS"];
			if (!this.suppressValidationErr && !c.includes(a.toUpperCase()))
				throw new Error(`Invalid attribute type: "${a}"`);
		}
		t = S(e, t);
		let l = "";
		return (
			e.substring(t, t + 8).toUpperCase() === "#REQUIRED"
				? ((l = "#REQUIRED"), (t += 8))
				: e.substring(t, t + 7).toUpperCase() === "#IMPLIED"
					? ((l = "#IMPLIED"), (t += 7))
					: ([t, l] = this.readIdentifierVal(e, t, "ATTLIST")),
			{ elementName: s, attributeName: i, attributeType: a, defaultValue: l, index: t }
		);
	},
});
/** @line 283 */
({
	method(t, e) {
		let i = (e = z(t, e));
		for (; e < t.length && !/\s/.test(t[e]);) e++;
		let r = t.substring(i, e);
		for (H(r, { xmlVersion: this.xmlVersion }), i = e = z(t, e); e < t.length && !/\s/.test(t[e]);)
			e++;
		let n = t.substring(i, e);
		if (!H(n, { xmlVersion: this.xmlVersion })) throw Error(`Invalid attribute name: "${n}"`);
		e = z(t, e);
		let s = "";
		if ("NOTATION" === t.substring(e, e + 8).toUpperCase()) {
			if (((s = "NOTATION"), (e += 8), (e = z(t, e)), "(" !== t[e]))
				throw Error(`Expected '(', found "${t[e]}"`);
			e++;
			let i = [];
			for (; e < t.length && ")" !== t[e];) {
				let r = e;
				for (; e < t.length && "|" !== t[e] && ")" !== t[e];) e++;
				let n = t.substring(r, e);
				if (!H((n = n.trim()), { xmlVersion: this.xmlVersion }))
					throw Error(`Invalid notation name: "${n}"`);
				(i.push(n), "|" === t[e] && (e = z(t, ++e)));
			}
			if (")" !== t[e]) throw Error("Unterminated list of notations");
			(e++, (s += " (" + i.join("|") + ")"));
		} else {
			let i = e;
			for (; e < t.length && !/\s/.test(t[e]);) e++;
			if (
				((s += t.substring(i, e)),
				!this.suppressValidationErr &&
					!["CDATA", "ID", "IDREF", "IDREFS", "ENTITY", "ENTITIES", "NMTOKEN", "NMTOKENS"].includes(
						s.toUpperCase(),
					))
			)
				throw Error(`Invalid attribute type: "${s}"`);
		}
		e = z(t, e);
		let a = "";
		return (
			"#REQUIRED" === t.substring(e, e + 8).toUpperCase()
				? ((a = "#REQUIRED"), (e += 8))
				: "#IMPLIED" === t.substring(e, e + 7).toUpperCase()
					? ((a = "#IMPLIED"), (e += 7))
					: ([e, a] = this.readIdentifierVal(t, e, "ATTLIST")),
			{ elementName: r, attributeName: n, attributeType: s, defaultValue: a, index: e }
		);
	},
});
/** @line 414 */
(function hasSeq(data, seq, i) {
	for (let j = 0; j < seq.length; j++) {
		if (seq[j] !== data[i + j + 1]) return false;
	}
	return true;
});
/** @line 414 */
(function M(r, e, t) {
	for (let n = 0; n < e.length; n++) if (e[n] !== r[t + n + 1]) return !1;
	return !0;
});
/**
 * @package fast-xml-parser
 * @version 5.12.1
 * @source https://unpkg.com/fast-xml-parser@5.12.1/src/xmlparser/OptionsBuilder.js
 * @license MIT
 */
/** @line 67 */
(function validatePropertyName(propertyName, optionName) {
	if (typeof propertyName !== "string") {
		return;
	}
	const normalized = propertyName.toLowerCase();
	if (DANGEROUS_PROPERTY_NAMES.some((dangerous) => normalized === dangerous.toLowerCase())) {
		throw new Error(
			`[SECURITY] Invalid ${optionName}: "${propertyName}" is a reserved JavaScript keyword that could cause prototype pollution`,
		);
	}
	if (criticalProperties.some((dangerous) => normalized === dangerous.toLowerCase())) {
		throw new Error(
			`[SECURITY] Invalid ${optionName}: "${propertyName}" is a reserved JavaScript keyword that could cause prototype pollution`,
		);
	}
});
/** @line 67 */
(function Ft(r, e) {
	if (typeof r != "string") return;
	let t = r.toLowerCase();
	if (Y.some((n) => t === n.toLowerCase()))
		throw new Error(
			`[SECURITY] Invalid ${e}: "${r}" is a reserved JavaScript keyword that could cause prototype pollution`,
		);
	if (ne.some((n) => t === n.toLowerCase()))
		throw new Error(
			`[SECURITY] Invalid ${e}: "${r}" is a reserved JavaScript keyword that could cause prototype pollution`,
		);
});
/** @line 91 */
(function normalizeProcessEntities(value, htmlEntities) {
	if (typeof value === "boolean") {
		return {
			enabled: value,
			// true or false
			maxEntitySize: 1e4,
			maxExpansionDepth: 1e4,
			maxTotalExpansions: Infinity,
			maxExpandedLength: 1e5,
			maxEntityCount: 1e3,
			allowedTags: null,
			tagFilter: null,
			appliesTo: "all",
		};
	}
	if (typeof value === "object" && value !== null) {
		return {
			enabled: value.enabled !== false,
			maxEntitySize: Math.max(1, value.maxEntitySize ?? 1e4),
			maxExpansionDepth: Math.max(1, value.maxExpansionDepth ?? 1e4),
			maxTotalExpansions: Math.max(1, value.maxTotalExpansions ?? Infinity),
			maxExpandedLength: Math.max(1, value.maxExpandedLength ?? 1e5),
			maxEntityCount: Math.max(1, value.maxEntityCount ?? 1e3),
			allowedTags: value.allowedTags ?? null,
			tagFilter: value.tagFilter ?? null,
			appliesTo: value.appliesTo ?? "all",
		};
	}
	return normalizeProcessEntities(true);
});
/** @line 91 */
(function Qe(r, e) {
	return typeof r == "boolean"
		? {
				enabled: r,
				maxEntitySize: 1e4,
				maxExpansionDepth: 1e4,
				maxTotalExpansions: 1 / 0,
				maxExpandedLength: 1e5,
				maxEntityCount: 1e3,
				allowedTags: null,
				tagFilter: null,
				appliesTo: "all",
			}
		: typeof r == "object" && r !== null
			? {
					enabled: r.enabled !== !1,
					maxEntitySize: Math.max(1, r.maxEntitySize ?? 1e4),
					maxExpansionDepth: Math.max(1, r.maxExpansionDepth ?? 1e4),
					maxTotalExpansions: Math.max(1, r.maxTotalExpansions ?? 1 / 0),
					maxExpandedLength: Math.max(1, r.maxExpandedLength ?? 1e5),
					maxEntityCount: Math.max(1, r.maxEntityCount ?? 1e3),
					allowedTags: r.allowedTags ?? null,
					tagFilter: r.tagFilter ?? null,
					appliesTo: r.appliesTo ?? "all",
				}
			: Qe(!0);
});
/** @line 126 */
(function (options) {
	const built = Object.assign({}, defaultOptions2, options);
	const propertyNameOptions = [
		{ value: built.attributeNamePrefix, name: "attributeNamePrefix" },
		{ value: built.attributesGroupName, name: "attributesGroupName" },
		{ value: built.textNodeName, name: "textNodeName" },
		{ value: built.cdataPropName, name: "cdataPropName" },
		{ value: built.commentPropName, name: "commentPropName" },
	];
	for (const { value, name } of propertyNameOptions) {
		if (value) {
			validatePropertyName(value, name);
		}
	}
	if (built.onDangerousProperty === null) {
		built.onDangerousProperty = defaultOnDangerousProperty;
	}
	built.processEntities = normalizeProcessEntities(built.processEntities, built.htmlEntities);
	built.unpairedTagsSet = new Set(built.unpairedTags);
	if (built.stopNodes && Array.isArray(built.stopNodes)) {
		built.stopNodes = built.stopNodes.map((node) => {
			if (typeof node === "string" && node.startsWith("*.")) {
				return ".." + node.substring(2);
			}
			return node;
		});
	}
	return built;
});
/** @line 126 */
(function (r) {
	let e = Object.assign({}, $t, r),
		t = [
			{ value: e.attributeNamePrefix, name: "attributeNamePrefix" },
			{ value: e.attributesGroupName, name: "attributesGroupName" },
			{ value: e.textNodeName, name: "textNodeName" },
			{ value: e.cdataPropName, name: "cdataPropName" },
			{ value: e.commentPropName, name: "commentPropName" },
		];
	for (let { value: n, name: s } of t) n && Ft(n, s);
	return (
		e.onDangerousProperty === null && (e.onDangerousProperty = Ke),
		(e.processEntities = Qe(e.processEntities, e.htmlEntities)),
		(e.unpairedTagsSet = new Set(e.unpairedTags)),
		e.stopNodes &&
			Array.isArray(e.stopNodes) &&
			(e.stopNodes = e.stopNodes.map((n) =>
				typeof n == "string" && n.startsWith("*.") ? ".." + n.substring(2) : n,
			)),
		e
	);
});
/** @line 126 */
(function (t) {
	let e = Object.assign({}, j, t);
	for (let { value: t, name: i } of [
		{ value: e.attributeNamePrefix, name: "attributeNamePrefix" },
		{ value: e.attributesGroupName, name: "attributesGroupName" },
		{ value: e.textNodeName, name: "textNodeName" },
		{ value: e.cdataPropName, name: "cdataPropName" },
		{ value: e.commentPropName, name: "commentPropName" },
	])
		t &&
			(function (t, e) {
				if ("string" != typeof t) return;
				let i = t.toLowerCase();
				if (l.some((t) => i === t.toLowerCase()) || p.some((t) => i === t.toLowerCase()))
					throw Error(
						`[SECURITY] Invalid ${e}: "${t}" is a reserved JavaScript keyword that could cause prototype pollution`,
					);
			})(t, i);
	return (
		null === e.onDangerousProperty && (e.onDangerousProperty = P),
		(e.processEntities = (function t(e, i) {
			return "boolean" == typeof e
				? {
						enabled: e,
						maxEntitySize: 1e4,
						maxExpansionDepth: 1e4,
						maxTotalExpansions: 1 / 0,
						maxExpandedLength: 1e5,
						maxEntityCount: 1e3,
						allowedTags: null,
						tagFilter: null,
						appliesTo: "all",
					}
				: "object" == typeof e && null !== e
					? {
							enabled: !1 !== e.enabled,
							maxEntitySize: Math.max(1, e.maxEntitySize ?? 1e4),
							maxExpansionDepth: Math.max(1, e.maxExpansionDepth ?? 1e4),
							maxTotalExpansions: Math.max(1, e.maxTotalExpansions ?? 1 / 0),
							maxExpandedLength: Math.max(1, e.maxExpandedLength ?? 1e5),
							maxEntityCount: Math.max(1, e.maxEntityCount ?? 1e3),
							allowedTags: e.allowedTags ?? null,
							tagFilter: e.tagFilter ?? null,
							appliesTo: e.appliesTo ?? "all",
						}
					: t(!0);
		})(e.processEntities, e.htmlEntities)),
		(e.unpairedTagsSet = new Set(e.unpairedTags)),
		e.stopNodes &&
			Array.isArray(e.stopNodes) &&
			(e.stopNodes = e.stopNodes.map((t) =>
				"string" == typeof t && t.startsWith("*.") ? ".." + t.substring(2) : t,
			)),
		e
	);
});
/**
 * @package fast-xml-parser
 * @version 5.12.1
 * @source https://unpkg.com/fast-xml-parser@5.12.1/src/xmlparser/OrderedObjParser.js
 * @license MIT
 */
/** @line 30 */
(function extractRawAttributes(prefixedAttrs, options) {
	if (!prefixedAttrs) return {};
	const attrs = options.attributesGroupName
		? prefixedAttrs[options.attributesGroupName]
		: prefixedAttrs;
	if (!attrs) return {};
	const rawAttrs = {};
	for (const key in attrs) {
		if (key.startsWith(options.attributeNamePrefix)) {
			const rawName = key.substring(options.attributeNamePrefix.length);
			rawAttrs[rawName] = attrs[key];
		} else {
			rawAttrs[key] = attrs[key];
		}
	}
	return rawAttrs;
});
/** @line 30 */
(function Er(r, e) {
	if (!r) return {};
	let t = e.attributesGroupName ? r[e.attributesGroupName] : r;
	if (!t) return {};
	let n = {};
	for (let s in t)
		if (s.startsWith(e.attributeNamePrefix)) {
			let i = s.substring(e.attributeNamePrefix.length);
			n[i] = t[s];
		} else n[s] = t[s];
	return n;
});
/** @line 59 */
(function extractNamespace(rawTagName) {
	if (!rawTagName || typeof rawTagName !== "string") return void 0;
	const colonIndex = rawTagName.indexOf(":");
	if (colonIndex !== -1 && colonIndex > 0) {
		const ns = rawTagName.substring(0, colonIndex);
		if (ns !== "xmlns") {
			return ns;
		}
	}
	return void 0;
});
/** @line 59 */
(function Nr(r) {
	if (!r || typeof r != "string") return;
	let e = r.indexOf(":");
	if (e !== -1 && e > 0) {
		let t = r.substring(0, e);
		if (t !== "xmlns") return t;
	}
});
/** @line 74 */
({
	method(options, externalEntities) {
		this.options = options;
		this.currentNode = null;
		this.tagsNodeStack = [];
		this.parseXml = parseXml;
		this.parseTextData = parseTextData;
		this.resolveNameSpace = resolveNameSpace;
		this.buildAttributesMap = buildAttributesMap;
		this.isItStopNode = isItStopNode;
		this.replaceEntitiesValue = replaceEntitiesValue;
		this.readStopNodeData = readStopNodeData;
		this.saveTextToParentTag = saveTextToParentTag;
		this.addChild = addChild;
		this.ignoreAttributesFn = getIgnoreAttributesFn(this.options.ignoreAttributes);
		this.entityExpansionCount = 0;
		this.currentExpandedLength = 0;
		this.doctypefound = false;
		let namedEntities = { ...XML };
		if (this.options.entityDecoder) {
			this.entityDecoder = this.options.entityDecoder;
		} else {
			if (typeof this.options.htmlEntities === "object") namedEntities = this.options.htmlEntities;
			else if (this.options.htmlEntities === true) namedEntities = { ...COMMON_HTML, ...CURRENCY };
			this.entityDecoder = new EntityDecoder({
				namedEntities: { ...namedEntities, ...externalEntities },
				numericAllowed: this.options.htmlEntities,
				limit: {
					maxTotalExpansions: this.options.processEntities.maxTotalExpansions,
					maxExpandedLength: this.options.processEntities.maxExpandedLength,
					applyLimitsTo: this.options.processEntities.appliesTo,
				},
				// onExternalEntity: (name, value) => isUnsafe(value) ? 'block' : 'allow',
				onInputEntity: (name, value) =>
					//TODO: VALID_CONTEXTS.HTML should be set only if this.options.htmlEntities
					isUnsafe(value, [html_default, xml_default]) ? ENTITY_ACTION.BLOCK : ENTITY_ACTION.ALLOW,
				//postCheck: resolved => resolved
			});
		}
		this.matcher = new Matcher();
		this.readonlyMatcher = this.matcher.readOnly();
		this.isCurrentNodeStopNode = false;
		this.stopNodeExpressionsSet = new ExpressionSet();
		const stopNodesOpts = this.options.stopNodes;
		if (stopNodesOpts && stopNodesOpts.length > 0) {
			for (let i = 0; i < stopNodesOpts.length; i++) {
				const stopNodeExp = stopNodesOpts[i];
				if (typeof stopNodeExp === "string") {
					this.stopNodeExpressionsSet.add(new Expression(stopNodeExp));
				} else if (stopNodeExp instanceof Expression) {
					this.stopNodeExpressionsSet.add(stopNodeExp);
				}
			}
			this.stopNodeExpressionsSet.seal();
		}
	},
});
/** @line 74 */
({
	method(e, t) {
		((this.options = e),
			(this.currentNode = null),
			(this.tagsNodeStack = []),
			(this.parseXml = Sr),
			(this.parseTextData = wr),
			(this.resolveNameSpace = Ar),
			(this.buildAttributesMap = Cr),
			(this.isItStopNode = Lr),
			(this.replaceEntitiesValue = vr),
			(this.readStopNodeData = Rr),
			(this.saveTextToParentTag = Ir),
			(this.addChild = _r),
			(this.ignoreAttributesFn = Ae(this.options.ignoreAttributes)),
			(this.entityExpansionCount = 0),
			(this.currentExpandedLength = 0),
			(this.doctypefound = !1));
		let n = { ...W };
		(this.options.entityDecoder
			? (this.entityDecoder = this.options.entityDecoder)
			: (typeof this.options.htmlEntities == "object"
					? (n = this.options.htmlEntities)
					: this.options.htmlEntities === !0 && (n = { ...be, ...me }),
				(this.entityDecoder = new B({
					namedEntities: { ...n, ...t },
					numericAllowed: this.options.htmlEntities,
					limit: {
						maxTotalExpansions: this.options.processEntities.maxTotalExpansions,
						maxExpandedLength: this.options.processEntities.maxExpandedLength,
						applyLimitsTo: this.options.processEntities.appliesTo,
					},
					onInputEntity: (i, a) => (ut(a, [k, $]) ? U.BLOCK : U.ALLOW),
				}))),
			(this.matcher = new L()),
			(this.readonlyMatcher = this.matcher.readOnly()),
			(this.isCurrentNodeStopNode = !1),
			(this.stopNodeExpressionsSet = new H()));
		let s = this.options.stopNodes;
		if (s && s.length > 0) {
			for (let i = 0; i < s.length; i++) {
				let a = s[i];
				typeof a == "string"
					? this.stopNodeExpressionsSet.add(new v(a))
					: a instanceof v && this.stopNodeExpressionsSet.add(a);
			}
			this.stopNodeExpressionsSet.seal();
		}
	},
});
/** @line 151 */
(function parseTextData(val, tagName, jPath, dontTrim, hasAttributes, isLeafNode, escapeEntities) {
	const options = this.options;
	if (val !== void 0) {
		if (options.trimValues && !dontTrim) {
			val = val.trim();
		}
		if (val.length > 0) {
			if (!escapeEntities) val = this.replaceEntitiesValue(val, tagName, jPath);
			const jPathOrMatcher = options.jPath ? jPath.toString() : jPath;
			const newval = options.tagValueProcessor(
				tagName,
				val,
				jPathOrMatcher,
				hasAttributes,
				isLeafNode,
			);
			if (newval === null || newval === void 0) {
				return val;
			} else if (typeof newval !== typeof val || newval !== val) {
				return newval;
			} else if (options.trimValues) {
				return parseValue(val, options.parseTagValue, options.numberParseOptions);
			} else {
				const trimmedVal = val.trim();
				if (trimmedVal === val) {
					return parseValue(val, options.parseTagValue, options.numberParseOptions);
				} else {
					return val;
				}
			}
		}
	}
});
/** @line 151 */
(function wr(r, e, t, n, s, i, a) {
	let l = this.options;
	if (r !== void 0 && (l.trimValues && !n && (r = r.trim()), r.length > 0)) {
		a || (r = this.replaceEntitiesValue(r, e, t));
		let o = l.jPath ? t.toString() : t,
			c = l.tagValueProcessor(e, r, o, s, i);
		return c == null
			? r
			: typeof c != typeof r || c !== r
				? c
				: l.trimValues || r.trim() === r
					? Re(r, l.parseTagValue, l.numberParseOptions)
					: r;
	}
});
/** @line 151 */
(function tS(t, e, i, r, n, s, a) {
	let o = this.options;
	if (void 0 !== t && (o.trimValues && !r && (t = t.trim()), t.length > 0)) {
		a || (t = this.replaceEntitiesValue(t, e, i));
		let r = o.jPath ? i.toString() : i,
			l = o.tagValueProcessor(e, t, r, n, s);
		return null == l
			? t
			: typeof l != typeof t || l !== t
				? l
				: o.trimValues || t.trim() === t
					? tR(t, o.parseTagValue, o.numberParseOptions)
					: t;
	}
});
/** @line 183 */
(function resolveNameSpace(tagname) {
	if (this.options.removeNSPrefix) {
		const tags = tagname.split(":");
		const prefix = tagname.charAt(0) === "/" ? "/" : "";
		if (tags[0] === "xmlns") {
			return "";
		}
		if (tags.length === 2) {
			tagname = prefix + tags[1];
		}
	}
	return tagname;
});
/** @line 183 */
(function Ar(r) {
	if (this.options.removeNSPrefix) {
		let e = r.split(":"),
			t = r.charAt(0) === "/" ? "/" : "";
		if (e[0] === "xmlns") return "";
		e.length === 2 && (r = t + e[1]);
	}
	return r;
});
/** @line 183 */
(function tT(t) {
	if (this.options.removeNSPrefix) {
		let e = t.split(":"),
			i = "/" === t.charAt(0) ? "/" : "";
		if ("xmlns" === e[0]) return "";
		2 === e.length && (t = i + e[1]);
	}
	return t;
});
/** @line 208 */
(function buildAttributesMap(attrStr, jPath, tagName, force = false) {
	const options = this.options;
	if (force === true || (options.ignoreAttributes !== true && typeof attrStr === "string")) {
		const matches = getAllMatches(attrStr, attrsRegx);
		const len = matches.length;
		const attrs = {};
		const processedVals = new Array(len);
		let hasRawAttrs = false;
		const rawAttrsForMatcher = {};
		for (let i = 0; i < len; i++) {
			const attrName = this.resolveNameSpace(matches[i][1]);
			const oldVal = attrValue(matches[i]);
			if (attrName.length && oldVal !== void 0) {
				let val = oldVal;
				if (options.trimValues) val = val.trim();
				val = this.replaceEntitiesValue(val, tagName, this.readonlyMatcher);
				processedVals[i] = val;
				rawAttrsForMatcher[attrName] = val;
				hasRawAttrs = true;
			}
		}
		if (hasRawAttrs && typeof jPath === "object" && jPath.updateCurrent) {
			jPath.updateCurrent(rawAttrsForMatcher);
		}
		const jPathStr = options.jPath ? jPath.toString() : this.readonlyMatcher;
		let hasAttrs = false;
		for (let i = 0; i < len; i++) {
			const attrName = this.resolveNameSpace(matches[i][1]);
			if (this.ignoreAttributesFn(attrName, jPathStr)) continue;
			let aName = options.attributeNamePrefix + attrName;
			if (attrName.length) {
				if (options.transformAttributeName) {
					aName = options.transformAttributeName(aName);
				}
				aName = sanitizeName(aName, options);
				if (attrValue(matches[i]) !== void 0) {
					const oldVal = processedVals[i];
					const newVal = options.attributeValueProcessor(attrName, oldVal, jPathStr);
					if (newVal === null || newVal === void 0) {
						attrs[aName] = oldVal;
					} else if (typeof newVal !== typeof oldVal || newVal !== oldVal) {
						attrs[aName] = newVal;
					} else {
						attrs[aName] = parseValue(
							oldVal,
							options.parseAttributeValue,
							options.numberParseOptions,
						);
					}
					hasAttrs = true;
				} else if (options.allowBooleanAttributes) {
					attrs[aName] = true;
					hasAttrs = true;
				}
			}
		}
		if (!hasAttrs) return;
		if (options.attributesGroupName && !options.preserveOrder) {
			const attrCollection = {};
			attrCollection[options.attributesGroupName] = attrs;
			return attrCollection;
		}
		return attrs;
	}
});
/** @line 208 */
(function Cr(r, e, t, n = !1) {
	let s = this.options;
	if (n === !0 || (s.ignoreAttributes !== !0 && typeof r == "string")) {
		let i = Ge(r, Tr),
			a = i.length,
			l = {},
			o = new Array(a),
			c = !1,
			d = {};
		for (let h = 0; h < a; h++) {
			let f = this.resolveNameSpace(i[h][1]),
				g = dt(i[h]);
			if (f.length && g !== void 0) {
				let m = g;
				(s.trimValues && (m = m.trim()),
					(m = this.replaceEntitiesValue(m, t, this.readonlyMatcher)),
					(o[h] = m),
					(d[f] = m),
					(c = !0));
			}
		}
		c && typeof e == "object" && e.updateCurrent && e.updateCurrent(d);
		let p = s.jPath ? e.toString() : this.readonlyMatcher,
			u = !1;
		for (let h = 0; h < a; h++) {
			let f = this.resolveNameSpace(i[h][1]);
			if (this.ignoreAttributesFn(f, p)) continue;
			let g = s.attributeNamePrefix + f;
			if (f.length)
				if (
					(s.transformAttributeName && (g = s.transformAttributeName(g)),
					(g = pt(g, s)),
					dt(i[h]) !== void 0)
				) {
					let m = o[h],
						y = s.attributeValueProcessor(f, m, p);
					(y == null
						? (l[g] = m)
						: typeof y != typeof m || y !== m
							? (l[g] = y)
							: (l[g] = Re(m, s.parseAttributeValue, s.numberParseOptions)),
						(u = !0));
				} else s.allowBooleanAttributes && ((l[g] = !0), (u = !0));
		}
		if (!u) return;
		if (s.attributesGroupName && !s.preserveOrder) {
			let h = {};
			return ((h[s.attributesGroupName] = l), h);
		}
		return l;
	}
});
/** @line 292 */
(function (xmlData) {
	const options = this.options;
	const crlfPositions = options.captureMetaData ? [] : void 0;
	xmlData = xmlData.replace(
		/\r\n?/g,
		options.captureMetaData
			? (newline, index) => {
					if (newline.length === 2) {
						crlfPositions.push(index - crlfPositions.length);
					}
					return "\n";
				}
			: "\n",
	);
	const xmlObj = new XmlNode("!xml");
	let currentNode = xmlObj;
	let textData = "";
	this.matcher.reset();
	this.entityDecoder.reset();
	this.entityExpansionCount = 0;
	this.currentExpandedLength = 0;
	this.doctypefound = false;
	const docTypeReader = new DocTypeReader(options.processEntities);
	const xmlLen = xmlData.length;
	for (let i = 0; i < xmlLen; i++) {
		const ch = xmlData[i];
		if (ch === "<") {
			const c1 = xmlData.charCodeAt(i + 1);
			if (c1 === 47) {
				const closeIndex = findClosingIndex(xmlData, ">", i, "Closing Tag is not closed.");
				let tagName = xmlData.substring(i + 2, closeIndex).trim();
				if (options.removeNSPrefix) {
					const colonIndex = tagName.indexOf(":");
					if (colonIndex !== -1) {
						tagName = tagName.substr(colonIndex + 1);
					}
				}
				tagName = transformTagName(options.transformTagName, tagName, "", options).tagName;
				if (currentNode) {
					textData = this.saveTextToParentTag(textData, currentNode, this.readonlyMatcher);
				}
				const lastTagName = this.matcher.getCurrentTag();
				if (tagName && options.unpairedTagsSet.has(tagName)) {
					throw new Error(`Unpaired tag can not be used as closing tag: </${tagName}>`);
				}
				if (lastTagName && options.unpairedTagsSet.has(lastTagName)) {
					this.matcher.pop();
					this.tagsNodeStack.pop();
				}
				this.matcher.pop();
				this.isCurrentNodeStopNode = false;
				currentNode = this.tagsNodeStack.pop() || xmlObj;
				if (options.captureMetaData && currentNode) {
					currentNode.addEndIndex(getOriginalIndex(closeIndex + 1, crlfPositions));
				}
				textData = "";
				i = closeIndex;
			} else if (c1 === 63) {
				let tagData = readTagExp(xmlData, i, false, "?>");
				if (!tagData) throw new Error("Pi Tag is not closed.");
				textData = this.saveTextToParentTag(textData, currentNode, this.readonlyMatcher);
				const attsMap = this.buildAttributesMap(
					tagData.tagExp,
					this.matcher,
					tagData.tagName,
					true,
				);
				if (attsMap) {
					const ver = attsMap[this.options.attributeNamePrefix + "version"];
					this.entityDecoder.setXmlVersion(Number(ver) || 1);
					docTypeReader.setXmlVersion(Number(ver) || 1);
				}
				if ((options.ignoreDeclaration && tagData.tagName === "?xml") || options.ignorePiTags) {
				} else {
					const childNode = new XmlNode(tagData.tagName);
					childNode.add(options.textNodeName, "");
					if (
						tagData.tagName !== tagData.tagExp &&
						tagData.attrExpPresent &&
						options.ignoreAttributes !== true
					) {
						childNode[":@"] = attsMap;
					}
					const startIndex = options.captureMetaData ? getOriginalIndex(i, crlfPositions) : i;
					this.addChild(currentNode, childNode, this.readonlyMatcher, startIndex);
					if (options.captureMetaData) {
						currentNode.addEndIndex(getOriginalIndex(tagData.closeIndex + 2, crlfPositions));
					}
				}
				i = tagData.closeIndex + 1;
			} else if (
				c1 === 33 &&
				xmlData.charCodeAt(i + 2) === 45 &&
				xmlData.charCodeAt(i + 3) === 45
			) {
				const endIndex = findClosingIndex(xmlData, "-->", i + 4, "Comment is not closed.");
				if (options.commentPropName) {
					const comment = xmlData.substring(i + 4, endIndex - 2);
					textData = this.saveTextToParentTag(textData, currentNode, this.readonlyMatcher);
					currentNode.add(options.commentPropName, [{ [options.textNodeName]: comment }]);
				}
				i = endIndex;
			} else if (c1 === 33 && xmlData.charCodeAt(i + 2) === 68) {
				if (this.doctypefound) throw new Error("Multiple DOCTYPE declarations found.");
				this.doctypefound = true;
				const result = docTypeReader.readDocType(xmlData, i);
				this.entityDecoder.addInputEntities(result.entities);
				i = result.i;
			} else if (c1 === 33 && xmlData.charCodeAt(i + 2) === 91) {
				const closeIndex = findClosingIndex(xmlData, "]]>", i, "CDATA is not closed.") - 2;
				const tagExp = xmlData.substring(i + 9, closeIndex);
				textData = this.saveTextToParentTag(textData, currentNode, this.readonlyMatcher);
				let val = this.parseTextData(
					tagExp,
					currentNode.tagname,
					this.readonlyMatcher,
					true,
					false,
					true,
					true,
				);
				if (val == void 0) val = "";
				if (options.cdataPropName) {
					currentNode.add(options.cdataPropName, [{ [options.textNodeName]: tagExp }]);
				} else {
					currentNode.add(options.textNodeName, val);
				}
				i = closeIndex + 2;
			} else {
				let result = readTagExp(xmlData, i, options.removeNSPrefix);
				if (!result) {
					const context = xmlData.substring(Math.max(0, i - 50), Math.min(xmlLen, i + 50));
					throw new Error(`readTagExp returned undefined at position ${i}. Context: "${context}"`);
				}
				let tagName = result.tagName;
				const rawTagName = result.rawTagName;
				let tagExp = result.tagExp;
				let attrExpPresent = result.attrExpPresent;
				let closeIndex = result.closeIndex;
				({ tagName, tagExp } = transformTagName(
					options.transformTagName,
					tagName,
					tagExp,
					options,
				));
				if (
					options.strictReservedNames &&
					(tagName === options.commentPropName ||
						tagName === options.cdataPropName ||
						tagName === options.textNodeName ||
						tagName === options.attributesGroupName)
				) {
					throw new Error(`Invalid tag name: ${tagName}`);
				}
				if (currentNode && textData) {
					if (currentNode.tagname !== "!xml") {
						textData = this.saveTextToParentTag(textData, currentNode, this.readonlyMatcher, false);
					}
				}
				const lastTag = currentNode;
				if (lastTag && options.unpairedTagsSet.has(lastTag.tagname)) {
					currentNode = this.tagsNodeStack.pop();
					this.matcher.pop();
				}
				let isSelfClosing = false;
				if (tagExp.length > 0 && tagExp.lastIndexOf("/") === tagExp.length - 1) {
					isSelfClosing = true;
					if (tagName[tagName.length - 1] === "/") {
						tagName = tagName.substr(0, tagName.length - 1);
						tagExp = tagName;
					} else {
						tagExp = tagExp.substr(0, tagExp.length - 1);
					}
					attrExpPresent = tagName !== tagExp;
				}
				let prefixedAttrs = null;
				let rawAttrs = {};
				let namespace = void 0;
				namespace = extractNamespace(rawTagName);
				if (tagName !== xmlObj.tagname) {
					this.matcher.push(tagName, {}, namespace);
				}
				if (tagName !== tagExp && attrExpPresent) {
					prefixedAttrs = this.buildAttributesMap(tagExp, this.matcher, tagName);
					if (prefixedAttrs) {
						rawAttrs = extractRawAttributes(prefixedAttrs, options);
					}
				}
				if (tagName !== xmlObj.tagname) {
					this.isCurrentNodeStopNode = this.isItStopNode();
				}
				const startIndex = options.captureMetaData ? getOriginalIndex(i, crlfPositions) : i;
				if (this.isCurrentNodeStopNode) {
					let tagContent = "";
					if (isSelfClosing) {
						i = result.closeIndex;
					} else if (options.unpairedTagsSet.has(tagName)) {
						i = result.closeIndex;
					} else {
						const result2 = this.readStopNodeData(xmlData, rawTagName, closeIndex + 1);
						if (!result2) throw new Error(`Unexpected end of ${rawTagName}`);
						i = result2.i;
						tagContent = result2.tagContent;
					}
					const childNode = new XmlNode(tagName);
					if (prefixedAttrs) {
						childNode[":@"] = prefixedAttrs;
					}
					childNode.add(options.textNodeName, tagContent);
					this.matcher.pop();
					this.isCurrentNodeStopNode = false;
					this.addChild(currentNode, childNode, this.readonlyMatcher, startIndex);
					if (options.captureMetaData) {
						currentNode.addEndIndex(getOriginalIndex(i + 1, crlfPositions));
					}
				} else {
					if (isSelfClosing) {
						({ tagName, tagExp } = transformTagName(
							options.transformTagName,
							tagName,
							tagExp,
							options,
						));
						const childNode = new XmlNode(tagName);
						if (prefixedAttrs) {
							childNode[":@"] = prefixedAttrs;
						}
						this.addChild(currentNode, childNode, this.readonlyMatcher, startIndex);
						if (options.captureMetaData) {
							currentNode.addEndIndex(getOriginalIndex(closeIndex + 1, crlfPositions));
						}
						this.matcher.pop();
						this.isCurrentNodeStopNode = false;
					} else if (options.unpairedTagsSet.has(tagName)) {
						const childNode = new XmlNode(tagName);
						if (prefixedAttrs) {
							childNode[":@"] = prefixedAttrs;
						}
						this.addChild(currentNode, childNode, this.readonlyMatcher, startIndex);
						if (options.captureMetaData) {
							currentNode.addEndIndex(getOriginalIndex(result.closeIndex + 1, crlfPositions));
						}
						this.matcher.pop();
						this.isCurrentNodeStopNode = false;
						i = result.closeIndex;
						continue;
					} else {
						const childNode = new XmlNode(tagName);
						if (this.tagsNodeStack.length > options.maxNestedTags) {
							throw new Error("Maximum nested tags exceeded");
						}
						this.tagsNodeStack.push(currentNode);
						if (prefixedAttrs) {
							childNode[":@"] = prefixedAttrs;
						}
						this.addChild(currentNode, childNode, this.readonlyMatcher, startIndex);
						currentNode = childNode;
					}
					textData = "";
					i = closeIndex;
				}
			}
		} else {
			textData += xmlData[i];
		}
	}
	return xmlObj.child;
});
/** @line 292 */
(function (r) {
	let e = this.options,
		t = e.captureMetaData ? [] : void 0;
	r = r.replace(
		/\r\n?/g,
		e.captureMetaData
			? (o, c) => (
					o.length === 2 && t.push(c - t.length),
					`
`
				)
			: `
`,
	);
	let n = new C("!xml"),
		s = n,
		i = "";
	(this.matcher.reset(),
		this.entityDecoder.reset(),
		(this.entityExpansionCount = 0),
		(this.currentExpandedLength = 0),
		(this.doctypefound = !1));
	let a = new Z(e.processEntities),
		l = r.length;
	for (let o = 0; o < l; o++)
		if (r[o] === "<") {
			let d = r.charCodeAt(o + 1);
			if (d === 47) {
				let p = X(r, ">", o, "Closing Tag is not closed."),
					u = r.substring(o + 2, p).trim();
				if (e.removeNSPrefix) {
					let f = u.indexOf(":");
					f !== -1 && (u = u.substr(f + 1));
				}
				((u = Oe(e.transformTagName, u, "", e).tagName),
					s && (i = this.saveTextToParentTag(i, s, this.readonlyMatcher)));
				let h = this.matcher.getCurrentTag();
				if (u && e.unpairedTagsSet.has(u))
					throw new Error(`Unpaired tag can not be used as closing tag: </${u}>`);
				(h && e.unpairedTagsSet.has(h) && (this.matcher.pop(), this.tagsNodeStack.pop()),
					this.matcher.pop(),
					(this.isCurrentNodeStopNode = !1),
					(s = this.tagsNodeStack.pop() || n),
					e.captureMetaData && s && s.addEndIndex(F(p + 1, t)),
					(i = ""),
					(o = p));
			} else if (d === 63) {
				let p = Pe(r, o, !1, "?>");
				if (!p) throw new Error("Pi Tag is not closed.");
				i = this.saveTextToParentTag(i, s, this.readonlyMatcher);
				let u = this.buildAttributesMap(p.tagExp, this.matcher, p.tagName, !0);
				if (u) {
					let h = u[this.options.attributeNamePrefix + "version"];
					(this.entityDecoder.setXmlVersion(Number(h) || 1), a.setXmlVersion(Number(h) || 1));
				}
				if (!((e.ignoreDeclaration && p.tagName === "?xml") || e.ignorePiTags)) {
					let h = new C(p.tagName);
					(h.add(e.textNodeName, ""),
						p.tagName !== p.tagExp &&
							p.attrExpPresent &&
							e.ignoreAttributes !== !0 &&
							(h[":@"] = u));
					let f = e.captureMetaData ? F(o, t) : o;
					(this.addChild(s, h, this.readonlyMatcher, f),
						e.captureMetaData && s.addEndIndex(F(p.closeIndex + 2, t)));
				}
				o = p.closeIndex + 1;
			} else if (d === 33 && r.charCodeAt(o + 2) === 45 && r.charCodeAt(o + 3) === 45) {
				let p = X(r, "-->", o + 4, "Comment is not closed.");
				if (e.commentPropName) {
					let u = r.substring(o + 4, p - 2);
					((i = this.saveTextToParentTag(i, s, this.readonlyMatcher)),
						s.add(e.commentPropName, [{ [e.textNodeName]: u }]));
				}
				o = p;
			} else if (d === 33 && r.charCodeAt(o + 2) === 68) {
				if (this.doctypefound) throw new Error("Multiple DOCTYPE declarations found.");
				this.doctypefound = !0;
				let p = a.readDocType(r, o);
				(this.entityDecoder.addInputEntities(p.entities), (o = p.i));
			} else if (d === 33 && r.charCodeAt(o + 2) === 91) {
				let p = X(r, "]]>", o, "CDATA is not closed.") - 2,
					u = r.substring(o + 9, p);
				i = this.saveTextToParentTag(i, s, this.readonlyMatcher);
				let h = this.parseTextData(u, s.tagname, this.readonlyMatcher, !0, !1, !0, !0);
				(h == null && (h = ""),
					e.cdataPropName
						? s.add(e.cdataPropName, [{ [e.textNodeName]: u }])
						: s.add(e.textNodeName, h),
					(o = p + 2));
			} else {
				let p = Pe(r, o, e.removeNSPrefix);
				if (!p) {
					let A = r.substring(Math.max(0, o - 50), Math.min(l, o + 50));
					throw new Error(`readTagExp returned undefined at position ${o}. Context: "${A}"`);
				}
				let u = p.tagName,
					h = p.rawTagName,
					f = p.tagExp,
					g = p.attrExpPresent,
					m = p.closeIndex;
				if (
					(({ tagName: u, tagExp: f } = Oe(e.transformTagName, u, f, e)),
					e.strictReservedNames &&
						(u === e.commentPropName ||
							u === e.cdataPropName ||
							u === e.textNodeName ||
							u === e.attributesGroupName))
				)
					throw new Error(`Invalid tag name: ${u}`);
				s &&
					i &&
					s.tagname !== "!xml" &&
					(i = this.saveTextToParentTag(i, s, this.readonlyMatcher, !1));
				let y = s;
				y &&
					e.unpairedTagsSet.has(y.tagname) &&
					((s = this.tagsNodeStack.pop()), this.matcher.pop());
				let N = !1;
				f.length > 0 &&
					f.lastIndexOf("/") === f.length - 1 &&
					((N = !0),
					u[u.length - 1] === "/"
						? ((u = u.substr(0, u.length - 1)), (f = u))
						: (f = f.substr(0, f.length - 1)),
					(g = u !== f));
				let b = null,
					q = {},
					Ue;
				((Ue = Nr(h)),
					u !== n.tagname && this.matcher.push(u, {}, Ue),
					u !== f && g && ((b = this.buildAttributesMap(f, this.matcher, u)), b && (q = Er(b, e))),
					u !== n.tagname && (this.isCurrentNodeStopNode = this.isItStopNode()));
				let re = e.captureMetaData ? F(o, t) : o;
				if (this.isCurrentNodeStopNode) {
					let A = "";
					if (N) o = p.closeIndex;
					else if (e.unpairedTagsSet.has(u)) o = p.closeIndex;
					else {
						let fe = this.readStopNodeData(r, h, m + 1);
						if (!fe) throw new Error(`Unexpected end of ${h}`);
						((o = fe.i), (A = fe.tagContent));
					}
					let he = new C(u);
					(b && (he[":@"] = b),
						he.add(e.textNodeName, A),
						this.matcher.pop(),
						(this.isCurrentNodeStopNode = !1),
						this.addChild(s, he, this.readonlyMatcher, re),
						e.captureMetaData && s.addEndIndex(F(o + 1, t)));
				} else {
					if (N) {
						({ tagName: u, tagExp: f } = Oe(e.transformTagName, u, f, e));
						let A = new C(u);
						(b && (A[":@"] = b),
							this.addChild(s, A, this.readonlyMatcher, re),
							e.captureMetaData && s.addEndIndex(F(m + 1, t)),
							this.matcher.pop(),
							(this.isCurrentNodeStopNode = !1));
					} else if (e.unpairedTagsSet.has(u)) {
						let A = new C(u);
						(b && (A[":@"] = b),
							this.addChild(s, A, this.readonlyMatcher, re),
							e.captureMetaData && s.addEndIndex(F(p.closeIndex + 1, t)),
							this.matcher.pop(),
							(this.isCurrentNodeStopNode = !1),
							(o = p.closeIndex));
						continue;
					} else {
						let A = new C(u);
						if (this.tagsNodeStack.length > e.maxNestedTags)
							throw new Error("Maximum nested tags exceeded");
						(this.tagsNodeStack.push(s),
							b && (A[":@"] = b),
							this.addChild(s, A, this.readonlyMatcher, re),
							(s = A));
					}
					((i = ""), (o = m));
				}
			}
		} else i += r[o];
	return n.child;
});
/** @line 292 */
(function (t) {
	let e = this.options,
		i = e.captureMetaData ? [] : void 0;
	t = t.replace(
		/\r\n?/g,
		e.captureMetaData ? (t, e) => (2 === t.length && i.push(e - i.length), "\n") : "\n",
	);
	let r = new L("!xml"),
		n = r,
		s = "";
	(this.matcher.reset(),
		this.entityDecoder.reset(),
		(this.entityExpansionCount = 0),
		(this.currentExpandedLength = 0),
		(this.doctypefound = !1));
	let a = new W(e.processEntities),
		o = t.length;
	for (let l = 0; l < o; l++)
		if ("<" === t[l]) {
			let p = t.charCodeAt(l + 1);
			if (47 === p) {
				let a = tk(t, ">", l, "Closing Tag is not closed."),
					o = t.substring(l + 2, a).trim();
				if (e.removeNSPrefix) {
					let t = o.indexOf(":");
					-1 !== t && (o = o.substr(t + 1));
				}
				((o = tV(e.transformTagName, o, "", e).tagName),
					n && (s = this.saveTextToParentTag(s, n, this.readonlyMatcher)));
				let p = this.matcher.getCurrentTag();
				if (o && e.unpairedTagsSet.has(o))
					throw Error(`Unpaired tag can not be used as closing tag: </${o}>`);
				(p && e.unpairedTagsSet.has(p) && (this.matcher.pop(), this.tagsNodeStack.pop()),
					this.matcher.pop(),
					(this.isCurrentNodeStopNode = !1),
					(n = this.tagsNodeStack.pop() || r),
					e.captureMetaData && n && n.addEndIndex(tO(a + 1, i)),
					(s = ""),
					(l = a));
			} else if (63 === p) {
				let r = tD(t, l, !1, "?>");
				if (!r) throw Error("Pi Tag is not closed.");
				s = this.saveTextToParentTag(s, n, this.readonlyMatcher);
				let o = this.buildAttributesMap(r.tagExp, this.matcher, r.tagName, !0);
				if (o) {
					let t = o[this.options.attributeNamePrefix + "version"];
					(this.entityDecoder.setXmlVersion(Number(t) || 1), a.setXmlVersion(Number(t) || 1));
				}
				if ((e.ignoreDeclaration && "?xml" === r.tagName) || e.ignorePiTags);
				else {
					let t = new L(r.tagName);
					(t.add(e.textNodeName, ""),
						r.tagName !== r.tagExp &&
							r.attrExpPresent &&
							!0 !== e.ignoreAttributes &&
							(t[":@"] = o));
					let s = e.captureMetaData ? tO(l, i) : l;
					(this.addChild(n, t, this.readonlyMatcher, s),
						e.captureMetaData && n.addEndIndex(tO(r.closeIndex + 2, i)));
				}
				l = r.closeIndex + 1;
			} else if (33 === p && 45 === t.charCodeAt(l + 2) && 45 === t.charCodeAt(l + 3)) {
				let i = tk(t, "--\x3e", l + 4, "Comment is not closed.");
				if (e.commentPropName) {
					let r = t.substring(l + 4, i - 2);
					((s = this.saveTextToParentTag(s, n, this.readonlyMatcher)),
						n.add(e.commentPropName, [{ [e.textNodeName]: r }]));
				}
				l = i;
			} else if (33 === p && 68 === t.charCodeAt(l + 2)) {
				if (this.doctypefound) throw Error("Multiple DOCTYPE declarations found.");
				this.doctypefound = !0;
				let e = a.readDocType(t, l);
				(this.entityDecoder.addInputEntities(e.entities), (l = e.i));
			} else if (33 === p && 91 === t.charCodeAt(l + 2)) {
				let i = tk(t, "]]>", l, "CDATA is not closed.") - 2,
					r = t.substring(l + 9, i);
				s = this.saveTextToParentTag(s, n, this.readonlyMatcher);
				let a = this.parseTextData(r, n.tagname, this.readonlyMatcher, !0, !1, !0, !0);
				(void 0 == a && (a = ""),
					e.cdataPropName
						? n.add(e.cdataPropName, [{ [e.textNodeName]: r }])
						: n.add(e.textNodeName, a),
					(l = i + 2));
			} else {
				let a,
					p = tD(t, l, e.removeNSPrefix);
				if (!p) {
					let e = t.substring(Math.max(0, l - 50), Math.min(o, l + 50));
					throw Error(`readTagExp returned undefined at position ${l}. Context: "${e}"`);
				}
				let h = p.tagName,
					d = p.rawTagName,
					u = p.tagExp,
					c = p.attrExpPresent,
					f = p.closeIndex;
				if (
					(({ tagName: h, tagExp: u } = tV(e.transformTagName, h, u, e)),
					e.strictReservedNames &&
						(h === e.commentPropName ||
							h === e.cdataPropName ||
							h === e.textNodeName ||
							h === e.attributesGroupName))
				)
					throw Error(`Invalid tag name: ${h}`);
				n &&
					s &&
					"!xml" !== n.tagname &&
					(s = this.saveTextToParentTag(s, n, this.readonlyMatcher, !1));
				let g = n;
				g &&
					e.unpairedTagsSet.has(g.tagname) &&
					((n = this.tagsNodeStack.pop()), this.matcher.pop());
				let m = !1;
				u.length > 0 &&
					u.lastIndexOf("/") === u.length - 1 &&
					((m = !0),
					(u =
						"/" === h[h.length - 1] ? (h = h.substr(0, h.length - 1)) : u.substr(0, u.length - 1)),
					(c = h !== u));
				let x = null;
				((a = (function (t) {
					if (!t || "string" != typeof t) return;
					let e = t.indexOf(":");
					if (-1 !== e && e > 0) {
						let i = t.substring(0, e);
						if ("xmlns" !== i) return i;
					}
				})(d)),
					h !== r.tagname && this.matcher.push(h, {}, a),
					h !== u &&
						c &&
						(x = this.buildAttributesMap(u, this.matcher, h)) &&
						(function (t, e) {
							if (!t) return;
							let i = e.attributesGroupName ? t[e.attributesGroupName] : t;
							if (!i) return;
							let r = {};
							for (let t in i)
								t.startsWith(e.attributeNamePrefix)
									? (r[t.substring(e.attributeNamePrefix.length)] = i[t])
									: (r[t] = i[t]);
						})(x, e),
					h !== r.tagname && (this.isCurrentNodeStopNode = this.isItStopNode()));
				let b = e.captureMetaData ? tO(l, i) : l;
				if (this.isCurrentNodeStopNode) {
					let r = "";
					if (m) l = p.closeIndex;
					else if (e.unpairedTagsSet.has(h)) l = p.closeIndex;
					else {
						let e = this.readStopNodeData(t, d, f + 1);
						if (!e) throw Error(`Unexpected end of ${d}`);
						((l = e.i), (r = e.tagContent));
					}
					let s = new L(h);
					(x && (s[":@"] = x),
						s.add(e.textNodeName, r),
						this.matcher.pop(),
						(this.isCurrentNodeStopNode = !1),
						this.addChild(n, s, this.readonlyMatcher, b),
						e.captureMetaData && n.addEndIndex(tO(l + 1, i)));
				} else {
					if (m) {
						({ tagName: h, tagExp: u } = tV(e.transformTagName, h, u, e));
						let t = new L(h);
						(x && (t[":@"] = x),
							this.addChild(n, t, this.readonlyMatcher, b),
							e.captureMetaData && n.addEndIndex(tO(f + 1, i)),
							this.matcher.pop(),
							(this.isCurrentNodeStopNode = !1));
					} else if (e.unpairedTagsSet.has(h)) {
						let t = new L(h);
						(x && (t[":@"] = x),
							this.addChild(n, t, this.readonlyMatcher, b),
							e.captureMetaData && n.addEndIndex(tO(p.closeIndex + 1, i)),
							this.matcher.pop(),
							(this.isCurrentNodeStopNode = !1),
							(l = p.closeIndex));
						continue;
					} else {
						let t = new L(h);
						if (this.tagsNodeStack.length > e.maxNestedTags)
							throw Error("Maximum nested tags exceeded");
						(this.tagsNodeStack.push(n),
							x && (t[":@"] = x),
							this.addChild(n, t, this.readonlyMatcher, b),
							(n = t));
					}
					((s = ""), (l = f));
				}
			}
		} else s += t[l];
	return r.child;
});
/** @line 616 */
(function getOriginalIndex(index, crlfPositions) {
	let low = 0;
	let high = crlfPositions.length;
	while (low < high) {
		const middle = Math.floor((low + high) / 2);
		if (crlfPositions[middle] < index) low = middle + 1;
		else high = middle;
	}
	return index + low;
});
/** @line 616 */
(function F(r, e) {
	let t = 0,
		n = e.length;
	for (; t < n;) {
		let s = Math.floor((t + n) / 2);
		e[s] < r ? (t = s + 1) : (n = s);
	}
	return r + t;
});
/** @line 627 */
(function addChild(currentNode, childNode, matcher, startIndex) {
	if (!this.options.captureMetaData) startIndex = void 0;
	const jPathOrMatcher = this.options.jPath ? matcher.toString() : matcher;
	const result = this.options.updateTag(childNode.tagname, jPathOrMatcher, childNode[":@"]);
	if (result === false) {
	} else if (typeof result === "string") {
		childNode.tagname = result;
		currentNode.addChild(childNode, startIndex);
	} else {
		currentNode.addChild(childNode, startIndex);
	}
});
/** @line 627 */
(function _r(r, e, t, n) {
	this.options.captureMetaData || (n = void 0);
	let s = this.options.jPath ? t.toString() : t,
		i = this.options.updateTag(e.tagname, s, e[":@"]);
	i === !1 || (typeof i == "string" && (e.tagname = i), r.addChild(e, n));
});
/** @line 627 */
(function tP(t, e, i, r) {
	this.options.captureMetaData || (r = void 0);
	let n = this.options.jPath ? i.toString() : i,
		s = this.options.updateTag(e.tagname, n, e[":@"]);
	!1 === s || ("string" == typeof s && (e.tagname = s), t.addChild(e, r));
});
/** @line 649 */
(function replaceEntitiesValue(val, tagName, jPath) {
	const entityConfig = this.options.processEntities;
	if (!entityConfig || !entityConfig.enabled) {
		return val;
	}
	if (entityConfig.allowedTags) {
		const jPathOrMatcher = this.options.jPath ? jPath.toString() : jPath;
		const allowed = Array.isArray(entityConfig.allowedTags)
			? entityConfig.allowedTags.includes(tagName)
			: entityConfig.allowedTags(tagName, jPathOrMatcher);
		if (!allowed) {
			return val;
		}
	}
	if (entityConfig.tagFilter) {
		const jPathOrMatcher = this.options.jPath ? jPath.toString() : jPath;
		if (!entityConfig.tagFilter(tagName, jPathOrMatcher)) {
			return val;
		}
	}
	return this.entityDecoder.decode(val);
});
/** @line 649 */
(function vr(r, e, t) {
	let n = this.options.processEntities;
	if (!n || !n.enabled) return r;
	if (n.allowedTags) {
		let s = this.options.jPath ? t.toString() : t;
		if (!(Array.isArray(n.allowedTags) ? n.allowedTags.includes(e) : n.allowedTags(e, s))) return r;
	}
	if (n.tagFilter) {
		let s = this.options.jPath ? t.toString() : t;
		if (!n.tagFilter(e, s)) return r;
	}
	return this.entityDecoder.decode(r);
});
/** @line 680 */
(function saveTextToParentTag(textData, parentNode, matcher, isLeafNode) {
	if (textData) {
		if (isLeafNode === void 0) isLeafNode = parentNode.child.length === 0;
		textData = this.parseTextData(
			textData,
			parentNode.tagname,
			matcher,
			false,
			parentNode[":@"] ? Object.keys(parentNode[":@"]).length !== 0 : false,
			isLeafNode,
		);
		if (textData !== void 0 && textData !== "") parentNode.add(this.options.textNodeName, textData);
		textData = "";
	}
	return textData;
});
/** @line 680 */
(function Ir(r, e, t, n) {
	return (
		r &&
			(n === void 0 && (n = e.child.length === 0),
			(r = this.parseTextData(
				r,
				e.tagname,
				t,
				!1,
				e[":@"] ? Object.keys(e[":@"]).length !== 0 : !1,
				n,
			)),
			r !== void 0 && r !== "" && e.add(this.options.textNodeName, r),
			(r = "")),
		r
	);
});
/** @line 680 */
(function tI(t, e, i, r) {
	return (
		t &&
			(void 0 === r && (r = 0 === e.child.length),
			void 0 !==
				(t = this.parseTextData(
					t,
					e.tagname,
					i,
					!1,
					!!e[":@"] && 0 !== Object.keys(e[":@"]).length,
					r,
				)) &&
				"" !== t &&
				e.add(this.options.textNodeName, t),
			(t = "")),
		t
	);
});
/** @line 714 */
(function tagExpWithClosingIndex(xmlData, i, closingChar = ">") {
	const len = xmlData.length;
	const closeCode0 = closingChar.charCodeAt(0);
	const closeCode1 = closingChar.length > 1 ? closingChar.charCodeAt(1) : -1;
	let result = "";
	let segmentStart = i;
	for (let index = i; index < len; index++) {
		const code = xmlData.charCodeAt(index);
		if (code === 34 || code === 39) {
			index = xmlData.indexOf(xmlData[index], index + 1);
			if (index === -1) return;
		} else if (code === closeCode0) {
			if (closeCode1 !== -1) {
				if (xmlData.charCodeAt(index + 1) === closeCode1) {
					result += xmlData.substring(segmentStart, index);
					return { data: result, index };
				}
			} else {
				result += xmlData.substring(segmentStart, index);
				return { data: result, index };
			}
		} else if (code === 9) {
			result += xmlData.substring(segmentStart, index) + " ";
			segmentStart = index + 1;
		}
	}
});
/** @line 714 */
(function Or(r, e, t = ">") {
	let n = r.length,
		s = t.charCodeAt(0),
		i = t.length > 1 ? t.charCodeAt(1) : -1,
		a = "",
		l = e;
	for (let o = e; o < n; o++) {
		let c = r.charCodeAt(o);
		if (c === 34 || c === 39) {
			if (((o = r.indexOf(r[o], o + 1)), o === -1)) return;
		} else if (c === s)
			if (i !== -1) {
				if (r.charCodeAt(o + 1) === i) return ((a += r.substring(l, o)), { data: a, index: o });
			} else return ((a += r.substring(l, o)), { data: a, index: o });
		else c === 9 && ((a += r.substring(l, o) + " "), (l = o + 1));
	}
});
/** @line 749 */
(function findClosingIndex(xmlData, str, i, errMsg) {
	const closingIndex = xmlData.indexOf(str, i);
	if (closingIndex === -1) {
		throw new Error(errMsg);
	} else {
		return closingIndex + str.length - 1;
	}
});
/** @line 749 */
(function X(r, e, t, n) {
	let s = r.indexOf(e, t);
	if (s === -1) throw new Error(n);
	return s + e.length - 1;
});
/** @line 749 */
(function tk(t, e, i, r) {
	let n = t.indexOf(e, i);
	if (-1 !== n) return n + e.length - 1;
	throw Error(r);
});
/** @line 764 */
(function readTagExp(xmlData, i, removeNSPrefix, closingChar = ">") {
	const result = tagExpWithClosingIndex(xmlData, i + 1, closingChar);
	if (!result) return;
	let tagExp = result.data;
	const closeIndex = result.index;
	const separatorIndex = tagExp.search(/\s/);
	let tagName = tagExp;
	let attrExpPresent = true;
	if (separatorIndex !== -1) {
		tagName = tagExp.substring(0, separatorIndex);
		tagExp = tagExp.substring(separatorIndex + 1).trimStart();
	}
	const rawTagName = tagName;
	if (removeNSPrefix) {
		const colonIndex = tagName.indexOf(":");
		if (colonIndex !== -1) {
			tagName = tagName.substr(colonIndex + 1);
			attrExpPresent = tagName !== result.data.substr(colonIndex + 1);
		}
	}
	return {
		tagName,
		tagExp,
		closeIndex,
		attrExpPresent,
		rawTagName,
	};
});
/** @line 764 */
(function Pe(r, e, t, n = ">") {
	let s = Or(r, e + 1, n);
	if (!s) return;
	let i = s.data,
		a = s.index,
		l = i.search(/\s/),
		o = i,
		c = !0;
	l !== -1 && ((o = i.substring(0, l)), (i = i.substring(l + 1).trimStart()));
	let d = o;
	if (t) {
		let p = o.indexOf(":");
		p !== -1 && ((o = o.substr(p + 1)), (c = o !== s.data.substr(p + 1)));
	}
	return { tagName: o, tagExp: i, closeIndex: a, attrExpPresent: c, rawTagName: d };
});
/** @line 764 */
(function tD(t, e, i, r = ">") {
	let n = (function (t, e, i = ">") {
		let r = t.length,
			n = i.charCodeAt(0),
			s = i.length > 1 ? i.charCodeAt(1) : -1,
			a = "",
			o = e;
		for (let i = e; i < r; i++) {
			let e = t.charCodeAt(i);
			if (34 === e || 39 === e) {
				if (-1 === (i = t.indexOf(t[i], i + 1))) return;
			} else if (e === n) {
				if (-1 === s) return { data: (a += t.substring(o, i)), index: i };
				else if (t.charCodeAt(i + 1) === s) return { data: (a += t.substring(o, i)), index: i };
			} else 9 === e && ((a += t.substring(o, i) + " "), (o = i + 1));
		}
	})(t, e + 1, r);
	if (!n) return;
	let s = n.data,
		a = n.index,
		o = s.search(/\s/),
		l = s,
		p = !0;
	-1 !== o && ((l = s.substring(0, o)), (s = s.substring(o + 1).trimStart()));
	let h = l;
	if (i) {
		let t = l.indexOf(":");
		-1 !== t && (p = (l = l.substr(t + 1)) !== n.data.substr(t + 1));
	}
	return { tagName: l, tagExp: s, closeIndex: a, attrExpPresent: p, rawTagName: h };
});
/** @line 800 */
(function readStopNodeData(xmlData, tagName, i) {
	const startIndex = i;
	let openTagCount = 1;
	let lenient = false;
	let nextGt = -1;
	const xmllen = xmlData.length;
	for (; i < xmllen; i++) {
		if (xmlData[i] === "<") {
			const c1 = xmlData.charCodeAt(i + 1);
			if (c1 === 47) {
				const closeIndex = findClosingChar(xmlData, ">", i, `${tagName} is not closed`);
				let closeTagName = xmlData.substring(i + 2, closeIndex).trim();
				if (closeTagName === tagName) {
					openTagCount--;
					if (openTagCount === 0) {
						return {
							tagContent: xmlData.substring(startIndex, i),
							i: closeIndex,
						};
					}
				}
				i = closeIndex;
			} else if (c1 === 63) {
				const closeIndex = findClosingIndex(xmlData, "?>", i + 1, "StopNode is not closed.");
				i = closeIndex;
			} else if (
				c1 === 33 &&
				xmlData.charCodeAt(i + 2) === 45 &&
				xmlData.charCodeAt(i + 3) === 45
			) {
				const closeIndex = findClosingIndex(xmlData, "-->", i + 3, "StopNode is not closed.");
				i = closeIndex;
			} else if (c1 === 33 && xmlData.charCodeAt(i + 2) === 91) {
				const closeIndex = findClosingIndex(xmlData, "]]>", i, "StopNode is not closed.") - 2;
				i = closeIndex;
			} else {
				const tagData = lenient ? void 0 : readTagExp(xmlData, i, false);
				if (tagData) {
					const openTagName = tagData.tagName;
					if (openTagName === tagName && tagData.tagExp[tagData.tagExp.length - 1] !== "/") {
						openTagCount++;
					}
					i = tagData.closeIndex;
				} else {
					lenient = true;
					if (nextGt < i) {
						nextGt = xmlData.indexOf(">", i);
						if (nextGt === -1) return;
					}
					const nextLt = xmlData.indexOf("<", i + 1);
					if (nextLt === -1 || nextLt > nextGt) {
						const exp = xmlData.substring(i + 1, nextGt);
						const sep2 = exp.search(/\s/);
						const name = sep2 === -1 ? exp : exp.substring(0, sep2);
						if (name === tagName && exp[exp.length - 1] !== "/") openTagCount++;
						i = nextGt;
					}
				}
			}
		}
	}
});
/** @line 800 */
(function Rr(r, e, t) {
	let n = t,
		s = 1,
		i = !1,
		a = -1,
		l = r.length;
	for (; t < l; t++)
		if (r[t] === "<") {
			let o = r.charCodeAt(t + 1);
			if (o === 47) {
				let c = Pr(r, ">", t, `${e} is not closed`);
				if (r.substring(t + 2, c).trim() === e && (s--, s === 0))
					return { tagContent: r.substring(n, t), i: c };
				t = c;
			} else if (o === 63) t = X(r, "?>", t + 1, "StopNode is not closed.");
			else if (o === 33 && r.charCodeAt(t + 2) === 45 && r.charCodeAt(t + 3) === 45)
				t = X(r, "-->", t + 3, "StopNode is not closed.");
			else if (o === 33 && r.charCodeAt(t + 2) === 91)
				t = X(r, "]]>", t, "StopNode is not closed.") - 2;
			else {
				let c = i ? void 0 : Pe(r, t, !1);
				if (c)
					(c.tagName === e && c.tagExp[c.tagExp.length - 1] !== "/" && s++, (t = c.closeIndex));
				else {
					if (((i = !0), a < t && ((a = r.indexOf(">", t)), a === -1))) return;
					let d = r.indexOf("<", t + 1);
					if (d === -1 || d > a) {
						let p = r.substring(t + 1, a),
							u = p.search(/\s/);
						((u === -1 ? p : p.substring(0, u)) === e && p[p.length - 1] !== "/" && s++, (t = a));
					}
				}
			}
		}
});
/** @line 800 */
(function tM(t, e, i) {
	let r = i,
		n = 1,
		s = !1,
		a = -1,
		o = t.length;
	for (; i < o; i++)
		if ("<" === t[i]) {
			let o = t.charCodeAt(i + 1);
			if (47 === o) {
				let s = (function (t, e, i) {
					let r = t.indexOf(">", e);
					if (-1 === r) throw Error(i);
					return r;
				})(t, i, `${e} is not closed`);
				if (t.substring(i + 2, s).trim() === e && 0 == --n)
					return { tagContent: t.substring(r, i), i: s };
				i = s;
			} else if (63 === o) i = tk(t, "?>", i + 1, "StopNode is not closed.");
			else if (33 === o && 45 === t.charCodeAt(i + 2) && 45 === t.charCodeAt(i + 3))
				i = tk(t, "--\x3e", i + 3, "StopNode is not closed.");
			else if (33 === o && 91 === t.charCodeAt(i + 2))
				i = tk(t, "]]>", i, "StopNode is not closed.") - 2;
			else {
				let r = s ? void 0 : tD(t, i, !1);
				if (r)
					(r.tagName === e && "/" !== r.tagExp[r.tagExp.length - 1] && n++, (i = r.closeIndex));
				else {
					if (((s = !0), a < i && -1 === (a = t.indexOf(">", i)))) return;
					let r = t.indexOf("<", i + 1);
					if (-1 === r || r > a) {
						let r = t.substring(i + 1, a),
							s = r.search(/\s/);
						((-1 === s ? r : r.substring(0, s)) === e && "/" !== r[r.length - 1] && n++, (i = a));
					}
				}
			}
		}
});
/** @line 866 */
(function parseValue(val, shouldParse, options) {
	if (shouldParse && typeof val === "string") {
		const newval = val.trim();
		if (newval === "true") return true;
		else if (newval === "false") return false;
		else return toNumber(val, options);
	} else {
		if (isExist(val)) {
			return val;
		} else {
			return "";
		}
	}
});
/** @line 866 */
(function Re(r, e, t) {
	if (e && typeof r == "string") {
		let n = r.trim();
		return n === "true" ? !0 : n === "false" ? !1 : we(r, t);
	} else return He(r) ? r : "";
});
/** @line 892 */
(function transformTagName(fn, tagName, tagExp, options) {
	if (fn) {
		const newTagName = fn(tagName);
		if (tagExp === tagName) {
			tagExp = newTagName;
		}
		tagName = newTagName;
	}
	tagName = sanitizeName(tagName, options);
	return { tagName, tagExp };
});
/** @line 892 */
(function Oe(r, e, t, n) {
	if (r) {
		let s = r(e);
		(t === e && (t = s), (e = s));
	}
	return ((e = pt(e, n)), { tagName: e, tagExp: t });
});
/** @line 892 */
(function tV(t, e, i, r) {
	if (t) {
		let r = t(e);
		(i === e && (i = r), (e = r));
	}
	return { tagName: (e = tq(e, r)), tagExp: i };
});
/** @line 906 */
(function sanitizeName(name, options) {
	if (criticalProperties.includes(name)) {
		throw new Error(
			`[SECURITY] Invalid name: "${name}" is a reserved JavaScript keyword that could cause prototype pollution`,
		);
	} else if (DANGEROUS_PROPERTY_NAMES.includes(name)) {
		return options.onDangerousProperty(name);
	}
	return name;
});
/** @line 906 */
(function pt(r, e) {
	if (ne.includes(r))
		throw new Error(
			`[SECURITY] Invalid name: "${r}" is a reserved JavaScript keyword that could cause prototype pollution`,
		);
	return Y.includes(r) ? e.onDangerousProperty(r) : r;
});
/** @line 906 */
(function tq(t, e) {
	if (p.includes(t))
		throw Error(
			`[SECURITY] Invalid name: "${t}" is a reserved JavaScript keyword that could cause prototype pollution`,
		);
	return l.includes(t) ? e.onDangerousProperty(t) : t;
});
/**
 * @package fast-xml-parser
 * @version 5.12.1
 * @source https://unpkg.com/fast-xml-parser@5.12.1/src/xmlparser/XMLParser.js
 * @license MIT
 */
/** @line 20 */
({
	method(xmlData, validationOption) {
		if (typeof xmlData !== "string" && xmlData.toString) {
			if (
				xmlData instanceof Uint8Array &&
				!(typeof Buffer !== "undefined" && Buffer.isBuffer(xmlData))
			) {
				xmlData = new TextDecoder("utf-8", { ignoreBOM: true }).decode(xmlData);
			} else {
				xmlData = xmlData.toString();
			}
		} else if (typeof xmlData !== "string") {
			throw new Error("XML data is accepted in String or Bytes[] form.");
		}
		if (validationOption) {
			if (validationOption === true) validationOption = {};
			const result = validate(xmlData, validationOption);
			if (result !== true) {
				throw Error(`${result.err.msg}:${result.err.line}:${result.err.col}`);
			}
		}
		const orderedObjParser = new OrderedObjParser(this.options, this.externalEntities);
		const orderedResult = orderedObjParser.parseXml(xmlData);
		if (this.options.preserveOrder || orderedResult === void 0) return orderedResult;
		else
			return prettify(
				orderedResult,
				this.options,
				orderedObjParser.matcher,
				orderedObjParser.readonlyMatcher,
			);
	},
});
/** @line 20 */
({
	method(e, t) {
		if (typeof e != "string" && e.toString)
			e instanceof Uint8Array && !(typeof Buffer < "u" && Buffer.isBuffer(e))
				? (e = new TextDecoder("utf-8", { ignoreBOM: !0 }).decode(e))
				: (e = e.toString());
		else if (typeof e != "string")
			throw new Error("XML data is accepted in String or Bytes[] form.");
		if (t) {
			t === !0 && (t = {});
			let i = ie(e, t);
			if (i !== !0) throw Error(`${i.err.msg}:${i.err.line}:${i.err.col}`);
		}
		let n = new D(this.options, this.externalEntities),
			s = n.parseXml(e);
		return this.options.preserveOrder || s === void 0
			? s
			: ke(s, this.options, n.matcher, n.readonlyMatcher);
	},
});
/** @line 52 */
({
	method(key, value) {
		if (value.indexOf("&") !== -1) {
			throw new Error("Entity value can't have '&'");
		} else if (key.indexOf("&") !== -1 || key.indexOf(";") !== -1) {
			throw new Error("An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'");
		} else if (value === "&") {
			throw new Error("An entity with value '&' is not permitted");
		} else {
			this.externalEntities[key] = value;
		}
	},
});
/** @line 52 */
({
	method(e, t) {
		if (t.indexOf("&") !== -1) throw new Error("Entity value can't have '&'");
		if (e.indexOf("&") !== -1 || e.indexOf(";") !== -1)
			throw new Error("An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'");
		if (t === "&") throw new Error("An entity with value '&' is not permitted");
		this.externalEntities[e] = t;
	},
});
/** @line 52 */
({
	method(t, e) {
		if (-1 !== e.indexOf("&")) throw Error("Entity value can't have '&'");
		if (-1 !== t.indexOf("&") || -1 !== t.indexOf(";"))
			throw Error("An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'");
		if ("&" === e) throw Error("An entity with value '&' is not permitted");
		this.externalEntities[t] = e;
	},
});
/**
 * @package fast-xml-parser
 * @version 5.12.1
 * @source https://unpkg.com/fast-xml-parser@5.12.1/src/xmlparser/node2json.js
 * @license MIT
 */
/** @line 14 */
(function stripAttributePrefix(attrs, prefix) {
	if (!attrs || typeof attrs !== "object") return {};
	if (!prefix) return attrs;
	const rawAttrs = {};
	for (const key in attrs) {
		if (key.startsWith(prefix)) {
			const rawName = key.substring(prefix.length);
			rawAttrs[rawName] = attrs[key];
		} else {
			rawAttrs[key] = attrs[key];
		}
	}
	return rawAttrs;
});
/** @line 14 */
(function Mr(r, e) {
	if (!r || typeof r != "object") return {};
	if (!e) return r;
	let t = {};
	for (let n in r)
		if (n.startsWith(e)) {
			let s = n.substring(e.length);
			t[s] = r[n];
		} else t[n] = r[n];
	return t;
});
/** @line 48 */
(function compress(arr, options, matcher, readonlyMatcher) {
	let text;
	const compressedObj = {};
	for (let i = 0; i < arr.length; i++) {
		const tagObj = arr[i];
		const property = propName(tagObj);
		if (property !== void 0 && property !== options.textNodeName) {
			const rawAttrs = stripAttributePrefix(tagObj[":@"] || {}, options.attributeNamePrefix);
			matcher.push(property, rawAttrs);
		}
		if (property === options.textNodeName) {
			if (text === void 0) text = tagObj[property];
			else text += "" + tagObj[property];
		} else if (property === void 0) {
			continue;
		} else if (tagObj[property]) {
			let val = compress(tagObj[property], options, matcher, readonlyMatcher);
			const isLeaf = isLeafTag(val, options);
			if (Object.keys(val).length === 0 && options.alwaysCreateTextNode) {
				val[options.textNodeName] = "";
			}
			if (tagObj[":@"]) {
				assignAttributes(val, tagObj[":@"], readonlyMatcher, options);
			} else if (
				Object.keys(val).length === 1 &&
				val[options.textNodeName] !== void 0 &&
				!options.alwaysCreateTextNode
			) {
				val = val[options.textNodeName];
			} else if (Object.keys(val).length === 0) {
				if (options.alwaysCreateTextNode) val[options.textNodeName] = "";
				else val = "";
			}
			if (tagObj[METADATA_SYMBOL2] !== void 0 && typeof val === "object" && val !== null) {
				val[METADATA_SYMBOL2] = tagObj[METADATA_SYMBOL2];
			}
			if (
				compressedObj[property] !== void 0 &&
				Object.prototype.hasOwnProperty.call(compressedObj, property)
			) {
				if (!Array.isArray(compressedObj[property])) {
					compressedObj[property] = [compressedObj[property]];
				}
				compressedObj[property].push(val);
			} else {
				const jPathOrMatcher = options.jPath ? readonlyMatcher.toString() : readonlyMatcher;
				if (options.isArray(property, jPathOrMatcher, isLeaf)) {
					compressedObj[property] = [val];
				} else {
					compressedObj[property] = val;
				}
			}
			if (property !== void 0 && property !== options.textNodeName) {
				matcher.pop();
			}
		}
	}
	if (typeof text === "string") {
		if (text.length > 0) compressedObj[options.textNodeName] = text;
	} else if (text !== void 0) compressedObj[options.textNodeName] = text;
	return compressedObj;
});
/** @line 48 */
(function ht(r, e, t, n) {
	let s,
		i = {};
	for (let a = 0; a < r.length; a++) {
		let l = r[a],
			o = kr(l);
		if (o !== void 0 && o !== e.textNodeName) {
			let c = Mr(l[":@"] || {}, e.attributeNamePrefix);
			t.push(o, c);
		}
		if (o === e.textNodeName) s === void 0 ? (s = l[o]) : (s += "" + l[o]);
		else {
			if (o === void 0) continue;
			if (l[o]) {
				let c = ht(l[o], e, t, n),
					d = Fr(c, e);
				if (
					(Object.keys(c).length === 0 && e.alwaysCreateTextNode && (c[e.textNodeName] = ""),
					l[":@"]
						? $r(c, l[":@"], n, e)
						: Object.keys(c).length === 1 && c[e.textNodeName] !== void 0 && !e.alwaysCreateTextNode
							? (c = c[e.textNodeName])
							: Object.keys(c).length === 0 &&
								(e.alwaysCreateTextNode ? (c[e.textNodeName] = "") : (c = "")),
					l[Me] !== void 0 && typeof c == "object" && c !== null && (c[Me] = l[Me]),
					i[o] !== void 0 && Object.prototype.hasOwnProperty.call(i, o))
				)
					(Array.isArray(i[o]) || (i[o] = [i[o]]), i[o].push(c));
				else {
					let p = e.jPath ? n.toString() : n;
					e.isArray(o, p, d) ? (i[o] = [c]) : (i[o] = c);
				}
				o !== void 0 && o !== e.textNodeName && t.pop();
			}
		}
	}
	return (
		typeof s == "string"
			? s.length > 0 && (i[e.textNodeName] = s)
			: s !== void 0 && (i[e.textNodeName] = s),
		i
	);
});
/** @line 126 */
(function propName(obj) {
	const keys = Object.keys(obj);
	for (let i = 0; i < keys.length; i++) {
		const key = keys[i];
		if (key !== ":@") return key;
	}
});
/** @line 134 */
(function assignAttributes(obj, attrMap, readonlyMatcher, options) {
	if (attrMap) {
		const keys = Object.keys(attrMap);
		const len = keys.length;
		for (let i = 0; i < len; i++) {
			const atrrName = keys[i];
			const rawAttrName = atrrName.startsWith(options.attributeNamePrefix)
				? atrrName.substring(options.attributeNamePrefix.length)
				: atrrName;
			const jPathOrMatcher = options.jPath
				? readonlyMatcher.toString() + "." + rawAttrName
				: readonlyMatcher;
			if (options.isArray(atrrName, jPathOrMatcher, true, true)) {
				obj[atrrName] = [attrMap[atrrName]];
			} else {
				obj[atrrName] = attrMap[atrrName];
			}
		}
	}
});
/** @line 161 */
(function isLeafTag(obj, options) {
	const { textNodeName } = options;
	const propCount = Object.keys(obj).length;
	if (propCount === 0) {
		return true;
	}
	if (
		propCount === 1 &&
		(obj[textNodeName] || typeof obj[textNodeName] === "boolean" || obj[textNodeName] === 0)
	) {
		return true;
	}
	return false;
});
/** @line 161 */
(function Fr(r, e) {
	let { textNodeName: t } = e,
		n = Object.keys(r).length;
	return !!(n === 0 || (n === 1 && (r[t] || typeof r[t] == "boolean" || r[t] === 0)));
});
/**
 * @package fast-xml-parser
 * @version 5.12.1
 * @source https://unpkg.com/fast-xml-parser@5.12.1/src/xmlparser/xmlNode.js
 * @license MIT
 */
/** @line 22 */
({
	method(node, startIndex) {
		if (node.tagname === "__proto__") node.tagname = "#__proto__";
		if (node[":@"] && Object.keys(node[":@"]).length > 0) {
			this.child.push({ [node.tagname]: node.child, [":@"]: node[":@"] });
		} else {
			this.child.push({ [node.tagname]: node.child });
		}
		this.addStartIndex(startIndex);
	},
});
/** @line 22 */
({
	method(e, t) {
		(e.tagname === "__proto__" && (e.tagname = "#__proto__"),
			e[":@"] && Object.keys(e[":@"]).length > 0
				? this.child.push({ [e.tagname]: e.child, ":@": e[":@"] })
				: this.child.push({ [e.tagname]: e.child }),
			this.addStartIndex(t));
	},
});
/** @line 22 */
({
	method(t, e) {
		("__proto__" === t.tagname && (t.tagname = "#__proto__"),
			t[":@"] && Object.keys(t[":@"]).length > 0
				? this.child.push({ [t.tagname]: t.child, ":@": t[":@"] })
				: this.child.push({ [t.tagname]: t.child }),
			this.addStartIndex(e));
	},
});
/** @line 41 */
({
	method(endIndex) {
		const lastChild = this.child[this.child.length - 1];
		if (
			lastChild !== void 0 &&
			lastChild[METADATA_SYMBOL] !== void 0 &&
			lastChild[METADATA_SYMBOL].endIndex === void 0
		) {
			lastChild[METADATA_SYMBOL].endIndex = endIndex;
		}
	},
});
/** @line 41 */
({
	method(e) {
		let t = this.child[this.child.length - 1];
		t !== void 0 && t[R] !== void 0 && t[R].endIndex === void 0 && (t[R].endIndex = e);
	},
});
/** @line 41 */
({
	method(e) {
		let i = this.child[this.child.length - 1];
		void 0 !== i && void 0 !== i[t] && void 0 === i[t].endIndex && (i[t].endIndex = e);
	},
});
