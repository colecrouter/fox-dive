// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package sanitize-html
 * @version 2.19.0
 * @source https://unpkg.com/sanitize-html@2.19.0/index.js
 * @license MIT
 */
/** @line 30 */
(function loggerFor(options) {
	const source = (options && options.logger) || console;
	const logger = {};
	for (const severity of severities) {
		logger[severity] =
			typeof source[severity] === "function"
				? (...args) => source[severity](...args)
				: (...args) => console[severity](...args);
	}
	return logger;
});
/** @line 30 */
(function Ac(i) {
	let e = (i && i.logger) || console,
		t = {};
	for (let r of gc)
		t[r] = typeof e[r] == "function" ? (...n) => e[r](...n) : (...n) => console[r](...n);
	return t;
});
/** @line 66 */
(function mergeStyles(specific, wildcard) {
	const merged = /* @__PURE__ */ Object.create(null);
	for (const rules of [specific, wildcard]) {
		for (const prop of Object.keys(rules)) {
			merged[prop] = has(merged, prop) ? merged[prop].concat(rules[prop]) : rules[prop];
		}
	}
	return merged;
});
/** @line 79 */
(function filter2(a, cb) {
	const n = [];
	each(a, function (v) {
		if (cb(v)) {
			n.push(v);
		}
	});
	return n;
});
/** @line 98 */
(function stringifySrcset(parsedSrcset) {
	return parsedSrcset
		.map(function (part) {
			if (!part.url) {
				throw new Error("URL missing");
			}
			return (
				part.url +
				(part.w ? ` ${part.w}w` : "") +
				(part.h ? ` ${part.h}h` : "") +
				(part.d ? ` ${part.d}x` : "")
			);
		})
		.join(", ");
});
/** @line 98 */
(function Dc(i) {
	return i
		.map(function (e) {
			if (!e.url) throw new Error("URL missing");
			return e.url + (e.w ? ` ${e.w}w` : "") + (e.h ? ` ${e.h}h` : "") + (e.d ? ` ${e.d}x` : "");
		})
		.join(", ");
});
/** @line 99 */
(function (part) {
	if (!part.url) {
		throw new Error("URL missing");
	}
	return (
		part.url +
		(part.w ? ` ${part.w}w` : "") +
		(part.h ? ` ${part.h}h` : "") +
		(part.d ? ` ${part.d}x` : "")
	);
});
/** @line 99 */
(function (e) {
	if (!e.url) throw new Error("URL missing");
	return e.url + (e.w ? ` ${e.w}w` : "") + (e.h ? ` ${e.h}h` : "") + (e.d ? ` ${e.d}x` : "");
});
/** @line 99 */
(function (e) {
	if (!e.url) throw Error("URL missing");
	return e.url + (e.w ? ` ${e.w}w` : "") + (e.h ? ` ${e.h}h` : "") + (e.d ? ` ${e.d}x` : "");
});
/** @line 145 */
(function sanitizeHtml(html, options, _fallback) {
	if (html == null) {
		return "";
	}
	const baseDepth = (_fallback && _fallback.depth) || 0;
	const iframeFallbackDepth = (_fallback && _fallback.iframeFallbackDepth) || 0;
	const inheritedForeignContent = !!(_fallback && _fallback.foreignContent);
	if (typeof html === "number") {
		html = html.toString();
	}
	let result = "";
	let tempResult = "";
	function Frame(tag, attribs) {
		const that = this;
		this.tag = tag;
		this.attribs = attribs || {};
		this.tagPosition = result.length;
		this.text = "";
		this.openingTagLength = 0;
		this.mediaChildren = [];
		this.updateParentNodeText = function () {
			if (stack.length) {
				const parentFrame = stack[stack.length - 1];
				parentFrame.text += that.text;
			}
		};
		this.updateParentNodeMediaChildren = function () {
			if (stack.length && mediaTags.includes(this.tag)) {
				const parentFrame = stack[stack.length - 1];
				parentFrame.mediaChildren.push(this.tag);
			}
		};
	}
	options = Object.assign({}, sanitizeHtml.defaults, options);
	options.parser = Object.assign({}, htmlParserDefaults, options.parser);
	if (options.escapeHtml !== void 0 && typeof options.escapeHtml !== "function") {
		throw new TypeError("escapeHtml must be a function");
	}
	if (typeof html === "string" && !options.parser.xmlMode) {
		html = html.replaceAll("<![CDATA[", "<!&#91;CDATA[");
	}
	const logger = loggerFor(options);
	const tagAllowed = function (name) {
		return options.allowedTags === false || (options.allowedTags || []).indexOf(name) > -1;
	};
	vulnerableTags.forEach(function (tag) {
		if (tagAllowed(tag) && !options.allowVulnerableTags) {
			logger.warn(
				`Your \`allowedTags\` option includes \`${tag}\`, which is inherently vulnerable to XSS attacks. Please remove it from \`allowedTags\`, or, to disable this warning, add the \`allowVulnerableTags\` option and ensure you are accounting for this risk.`,
			);
		}
	});
	const nonTextTagsArray = (
		options.nonTextTags || ["script", "style", "textarea", "option", "xmp"]
	).map((tag) => tag.toLowerCase());
	const schemeCheckedAttributes = (options.allowedSchemesAppliedToAttributes || []).map(
		(attribute) => attribute.toLowerCase(),
	);
	let allowedAttributesMap;
	let allowedAttributesGlobMap;
	if (options.allowedAttributes) {
		allowedAttributesMap = {};
		allowedAttributesGlobMap = {};
		each(options.allowedAttributes, function (attributes, tag) {
			allowedAttributesMap[tag] = [];
			const globRegex = [];
			attributes.forEach(function (obj) {
				if (typeof obj === "string" && obj.indexOf("*") >= 0) {
					globRegex.push(escapeStringRegexp(obj).replace(/\\\*/g, ".*"));
				} else {
					allowedAttributesMap[tag].push(obj);
				}
			});
			if (globRegex.length) {
				allowedAttributesGlobMap[tag] = new RegExp("^(" + globRegex.join("|") + ")$");
			}
		});
	}
	const allowedClassesMap = {};
	const allowedClassesGlobMap = {};
	const allowedClassesRegexMap = {};
	each(options.allowedClasses, function (classes, tag) {
		if (allowedAttributesMap) {
			if (!has(allowedAttributesMap, tag)) {
				allowedAttributesMap[tag] = [];
			}
			allowedAttributesMap[tag].push("class");
		}
		allowedClassesMap[tag] = classes;
		if (Array.isArray(classes)) {
			const globRegex = [];
			allowedClassesMap[tag] = [];
			allowedClassesRegexMap[tag] = [];
			classes.forEach(function (obj) {
				if (typeof obj === "string" && obj.indexOf("*") >= 0) {
					globRegex.push(escapeStringRegexp(obj).replace(/\\\*/g, ".*"));
				} else if (obj instanceof RegExp) {
					allowedClassesRegexMap[tag].push(obj);
				} else {
					allowedClassesMap[tag].push(obj);
				}
			});
			if (globRegex.length) {
				allowedClassesGlobMap[tag] = new RegExp("^(" + globRegex.join("|") + ")$");
			}
		}
	});
	const transformTagsMap = {};
	let transformTagsAll;
	each(options.transformTags, function (transform, tag) {
		let transFun;
		if (typeof transform === "function") {
			transFun = transform;
		} else if (typeof transform === "string") {
			transFun = sanitizeHtml.simpleTransform(transform);
		}
		if (tag === "*") {
			transformTagsAll = transFun;
		} else {
			transformTagsMap[tag] = transFun;
		}
	});
	let depth;
	let stack;
	let skipMap;
	let transformMap;
	let skipText;
	let skipTextDepth;
	let rawTextEnd;
	let skipRawText;
	let rawTextFrame;
	let addedText = false;
	let parserDepth = 0;
	let parserStopped = false;
	initializeState();
	const handlers = {
		onopentag: function (name, attribs) {
			if (parserStopped) {
				return;
			}
			if (++parserDepth > MAX_PARSER_DEPTH) {
				parserStopped = true;
				parser.pause();
				return;
			}
			if (options.onOpenTag) {
				options.onOpenTag(name, attribs);
			}
			updateRawTextRegion();
			if (options.enforceHtmlBoundary && name === "html") {
				initializeState();
			}
			if (skipRawText) {
				return;
			}
			if (skipText) {
				skipTextDepth++;
				if (rawTextEnd === null && name.toLowerCase() === "noscript") {
					rawTextEnd = findRawTextEnd("noscript", parser.endIndex + 1);
				}
				return;
			}
			const frame = new Frame(name, attribs);
			stack.push(frame);
			let skip = false;
			const hasText = !!frame.text;
			let transformedTag;
			if (has(transformTagsMap, name)) {
				transformedTag = transformTagsMap[name](name, attribs);
				frame.attribs = attribs = transformedTag.attribs;
				if (transformedTag.text !== void 0) {
					frame.innerText = transformedTag.text;
				}
				if (name !== transformedTag.tagName) {
					frame.name = name = transformedTag.tagName;
					transformMap[depth] = transformedTag.tagName;
				}
			}
			if (transformTagsAll) {
				transformedTag = transformTagsAll(name, attribs);
				frame.attribs = attribs = transformedTag.attribs;
				if (name !== transformedTag.tagName) {
					frame.name = name = transformedTag.tagName;
					transformMap[depth] = transformedTag.tagName;
				}
			}
			const lowerName = (name || "").toLowerCase();
			if (
				!tagAllowed(name) ||
				animatesUrlAttribute(name, attribs) ||
				(options.disallowedTagsMode === "recursiveEscape" && !isEmptyObject(skipMap)) ||
				(options.nestingLimit != null && depth >= options.nestingLimit)
			) {
				skip = true;
				skipMap[depth] = true;
				if (
					options.disallowedTagsMode === "discard" ||
					options.disallowedTagsMode === "completelyDiscard"
				) {
					if (nonTextTagsArray.indexOf(lowerName) !== -1) {
						skipText = true;
						skipTextDepth = 1;
						if (frame.tag.toLowerCase() === "noscript") {
							rawTextEnd = findRawTextEnd("noscript", parser.endIndex + 1);
						}
					}
				} else if (
					options.disallowedTagsMode === "recursiveEscape" &&
					rawTextEnd === null &&
					frame.tag.toLowerCase() === "noscript"
				) {
					rawTextEnd = findRawTextEnd("noscript", parser.endIndex + 1);
					rawTextFrame = frame;
				}
			}
			depth++;
			if (skip) {
				if (
					options.disallowedTagsMode === "discard" ||
					options.disallowedTagsMode === "completelyDiscard"
				) {
					if (frame.innerText && !hasText) {
						const escaped = escapeHtml(frame.innerText);
						if (options.textFilter) {
							result += options.textFilter(escaped, name);
						} else {
							result += escaped;
						}
						addedText = true;
					}
					return;
				}
				tempResult = result;
				result = "";
			}
			result += "<" + name;
			if (lowerName === "script") {
				if (options.allowedScriptHostnames || options.allowedScriptDomains) {
					frame.innerText = "";
				}
			}
			const isBeingEscaped =
				skip &&
				(options.disallowedTagsMode === "escape" ||
					options.disallowedTagsMode === "recursiveEscape");
			const shouldPreserveEscapedAttributes = isBeingEscaped && options.preserveEscapedAttributes;
			if (shouldPreserveEscapedAttributes) {
				each(attribs, function (value, a) {
					result += " " + a + '="' + escapeHtml(value || "", true) + '"';
				});
			} else if (
				!allowedAttributesMap ||
				has(allowedAttributesMap, name) ||
				allowedAttributesMap["*"]
			) {
				each(attribs, function (value, a) {
					if (!VALID_HTML_ATTRIBUTE_NAME.test(a)) {
						delete frame.attribs[a];
						return;
					}
					if (
						value === "" &&
						!options.allowedEmptyAttributes.includes(a) &&
						(options.nonBooleanAttributes.includes(a) || options.nonBooleanAttributes.includes("*"))
					) {
						delete frame.attribs[a];
						return;
					}
					let passedAllowedAttributesMapCheck = false;
					if (
						!allowedAttributesMap ||
						(has(allowedAttributesMap, name) && allowedAttributesMap[name].indexOf(a) !== -1) ||
						(allowedAttributesMap["*"] && allowedAttributesMap["*"].indexOf(a) !== -1) ||
						(has(allowedAttributesGlobMap, name) && allowedAttributesGlobMap[name].test(a)) ||
						(allowedAttributesGlobMap["*"] && allowedAttributesGlobMap["*"].test(a))
					) {
						passedAllowedAttributesMapCheck = true;
					} else if (allowedAttributesMap) {
						const valueRules = []
							.concat(
								(has(allowedAttributesMap, name) && allowedAttributesMap[name]) || [],
								allowedAttributesMap["*"] || [],
							)
							.filter((o) => isPlainObject(o) && o.name && o.name === a);
						if (valueRules.length) {
							passedAllowedAttributesMapCheck = true;
							let allowedValue = "";
							for (const o of valueRules) {
								let newValue = "";
								if (o.multiple === true) {
									const splitStrArray = value.split(" ");
									for (const s of splitStrArray) {
										if (o.values.indexOf(s) !== -1) {
											if (newValue === "") {
												newValue = s;
											} else {
												newValue += " " + s;
											}
										}
									}
								} else if (o.values.indexOf(value) >= 0) {
									newValue = value;
								}
								if (newValue !== "") {
									allowedValue = newValue;
									break;
								}
							}
							value = allowedValue;
						}
					}
					if (passedAllowedAttributesMapCheck) {
						const lowerA = a.toLowerCase();
						if (schemeCheckedAttributes.indexOf(lowerA) !== -1) {
							if (naughtyHref(name, value)) {
								delete frame.attribs[a];
								return;
							}
						}
						if (
							lowerName === "meta" &&
							lowerA === "content" &&
							isRefresh(attribs) &&
							naughtyRefresh(value)
						) {
							delete frame.attribs[a];
							return;
						}
						if (lowerName === "script" && lowerA === "src") {
							let allowed = true;
							try {
								const parsed = parseUrl(value);
								if (options.allowedScriptHostnames || options.allowedScriptDomains) {
									const allowedHostname = (options.allowedScriptHostnames || []).find(
										function (hostname) {
											return hostname === parsed.url.hostname;
										},
									);
									const allowedDomain = (options.allowedScriptDomains || []).find(
										function (domain) {
											return (
												parsed.url.hostname === domain || parsed.url.hostname.endsWith(`.${domain}`)
											);
										},
									);
									allowed = allowedHostname || allowedDomain;
								}
							} catch (e) {
								allowed = false;
							}
							if (!allowed) {
								delete frame.attribs[a];
								return;
							}
						}
						if (lowerName === "iframe" && lowerA === "src") {
							let allowed = true;
							try {
								const parsed = parseUrl(value);
								if (parsed.isRelativeUrl) {
									allowed = has(options, "allowIframeRelativeUrls")
										? options.allowIframeRelativeUrls
										: !options.allowedIframeHostnames && !options.allowedIframeDomains;
								} else if (options.allowedIframeHostnames || options.allowedIframeDomains) {
									const allowedHostname = (options.allowedIframeHostnames || []).find(
										function (hostname) {
											return hostname === parsed.url.hostname;
										},
									);
									const allowedDomain = (options.allowedIframeDomains || []).find(
										function (domain) {
											return (
												parsed.url.hostname === domain || parsed.url.hostname.endsWith(`.${domain}`)
											);
										},
									);
									allowed = allowedHostname || allowedDomain;
								}
							} catch (e) {
								allowed = false;
							}
							if (!allowed) {
								delete frame.attribs[a];
								return;
							}
						}
						if (lowerA === "srcset" || lowerA === "imagesrcset") {
							try {
								let parsed = parseSrcset(value);
								parsed.forEach(function (value2) {
									if (naughtyHref(name, value2.url)) {
										value2.evil = true;
									}
								});
								parsed = filter2(parsed, function (v) {
									return !v.evil;
								});
								if (!parsed.length) {
									delete frame.attribs[a];
									return;
								} else {
									value = stringifySrcset(
										filter2(parsed, function (v) {
											return !v.evil;
										}),
									);
									frame.attribs[a] = value;
								}
							} catch (e) {
								delete frame.attribs[a];
								return;
							}
						}
						if (lowerA === "class") {
							const allowedSpecificClasses = allowedClassesMap[name];
							const allowedWildcardClasses = allowedClassesMap["*"];
							const allowedSpecificClassesGlob = allowedClassesGlobMap[name];
							const allowedSpecificClassesRegex = allowedClassesRegexMap[name];
							const allowedWildcardClassesRegex = allowedClassesRegexMap["*"];
							const allowedWildcardClassesGlob = allowedClassesGlobMap["*"];
							const allowedClassesGlobs = [allowedSpecificClassesGlob, allowedWildcardClassesGlob]
								.concat(allowedSpecificClassesRegex, allowedWildcardClassesRegex)
								.filter(function (t) {
									return t;
								});
							if (allowedSpecificClasses && allowedWildcardClasses) {
								value = filterClasses(
									value,
									mergeClasses(allowedSpecificClasses, allowedWildcardClasses),
									allowedClassesGlobs,
								);
							} else {
								value = filterClasses(
									value,
									allowedSpecificClasses || allowedWildcardClasses,
									allowedClassesGlobs,
								);
							}
							if (!value.length) {
								delete frame.attribs[a];
								return;
							}
						}
						if (lowerA === "style") {
							if (options.parseStyleAttributes) {
								try {
									const abstractSyntaxTree = postcssParse(name + " {" + value + "}", {
										map: false,
									});
									const filteredAST = filterCss(abstractSyntaxTree, options.allowedStyles);
									value = stringifyStyleAttributes(filteredAST);
									if (value.length === 0) {
										delete frame.attribs[a];
										return;
									}
								} catch (e) {
									if (typeof window !== "undefined") {
										logger.warn(
											`Failed to parse "${name} {${value}}". If you are running this in a browser, we recommend disabling style parsing with the parseStyleAttributes option, since it only works in a node environment due to a postcss dependency. More info: https://github.com/apostrophecms/sanitize-html/issues/547`,
										);
									}
									delete frame.attribs[a];
									return;
								}
							} else if (options.allowedStyles) {
								throw new Error(
									"allowedStyles option cannot be used together with parseStyleAttributes: false.",
								);
							}
						}
						result += " " + a;
						if (value && value.length) {
							result += '="' + escapeHtml(value, true) + '"';
						} else if (options.allowedEmptyAttributes.includes(a)) {
							result += '=""';
						}
					} else {
						delete frame.attribs[a];
					}
				});
			}
			if (options.selfClosing.indexOf(name) !== -1) {
				result += " />";
			} else {
				result += ">";
				if (frame.innerText && !hasText) {
					const escaped = escapeHtml(frame.innerText);
					if (options.textFilter) {
						result += options.textFilter(escaped, name);
					} else {
						result += escaped;
					}
					addedText = true;
				}
			}
			if (skip) {
				result = tempResult + escapeHtml(result);
				tempResult = "";
			}
			frame.openingTagLength = result.length - frame.tagPosition;
		},
		ontext: function (text) {
			updateRawTextRegion();
			if (skipText || skipRawText) {
				return;
			}
			const lastFrame = stack[stack.length - 1];
			let tag;
			if (lastFrame) {
				tag = lastFrame.tag;
				text = lastFrame.innerText !== void 0 ? lastFrame.innerText : text;
			}
			if (options.disallowedTagsMode === "completelyDiscard" && !tagAllowed(tag)) {
				text = "";
			} else if (
				tag &&
				tagAllowed(tag) &&
				(options.disallowedTagsMode === "discard" ||
					options.disallowedTagsMode === "completelyDiscard") &&
				tag === "script"
			) {
				result += text;
			} else if (
				tag &&
				tagAllowed(tag) &&
				(options.disallowedTagsMode === "discard" ||
					options.disallowedTagsMode === "completelyDiscard") &&
				tag === "style"
			) {
				result += inForeignContent() ? text.replace(/</g, "\\3c ") : text;
			} else if (
				tag &&
				tagAllowed(tag) &&
				(options.disallowedTagsMode === "discard" ||
					options.disallowedTagsMode === "completelyDiscard") &&
				(tag === "textarea" || tag === "xmp")
			) {
				if (tag === "xmp") {
					result += text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
				} else {
					result += escapeHtml(text, false);
				}
			} else if (
				// htmlparser2 treats <iframe> as a raw-text element, so markup inside
				// (including after an unclosed <iframe>) arrives as a single text node.
				// When the iframe is discarded, re-sanitize that fallback markup as HTML
				// instead of escaping it as plain text (issue #5550).
				// The nested call continues from the current depth so that
				// `nestingLimit` applies to the whole output.
				tag === "iframe" &&
				!tagAllowed(tag) &&
				options.disallowedTagsMode === "discard" &&
				iframeFallbackDepth < MAX_IFRAME_FALLBACK_DEPTH
			) {
				result += sanitizeHtml(text, options, {
					depth,
					iframeFallbackDepth: iframeFallbackDepth + 1,
					foreignContent: inForeignContent(),
				});
			} else if (!addedText) {
				const escaped = escapeHtml(text, false);
				if (options.textFilter) {
					result += options.textFilter(escaped, tag);
				} else {
					result += escaped;
				}
			}
			if (stack.length) {
				const frame = stack[stack.length - 1];
				frame.text += text;
			}
		},
		onclosetag: function (name, isImplied) {
			if (parserStopped) {
				return;
			}
			parserDepth--;
			if (options.onCloseTag) {
				options.onCloseTag(name, isImplied);
			}
			updateRawTextRegion();
			if (
				rawTextFrame &&
				!skipRawText &&
				stack[stack.length - 1] === rawTextFrame &&
				rawTextFrame.tag === name
			) {
				const escaped = escapeHtml(html.substring(parser.startIndex, rawTextEnd), false);
				result += options.textFilter ? options.textFilter(escaped, name) : escaped;
				skipRawText = true;
			}
			if (skipRawText) {
				const lastFrame = stack[stack.length - 1];
				if (!lastFrame || lastFrame.tag !== name) {
					return;
				}
			} else if (skipText) {
				skipTextDepth--;
				if (!skipTextDepth) {
					skipText = false;
					if (rawTextEnd !== null) {
						skipRawText = true;
					}
				} else {
					return;
				}
			}
			const frame = stack.pop();
			if (!frame) {
				return;
			}
			if (frame.tag !== name) {
				stack.push(frame);
				return;
			}
			if (frame === rawTextFrame) {
				rawTextFrame = null;
			}
			skipText = options.enforceHtmlBoundary ? name === "html" : false;
			depth--;
			if (transformMap[depth]) {
				name = transformMap[depth];
				delete transformMap[depth];
			}
			const skip = skipMap[depth];
			if (skip) {
				delete skipMap[depth];
				if (
					options.disallowedTagsMode === "discard" ||
					options.disallowedTagsMode === "completelyDiscard"
				) {
					frame.updateParentNodeText();
					return;
				}
				tempResult = result;
				result = "";
			}
			if (options.exclusiveFilter) {
				const filterResult = options.exclusiveFilter(frame);
				if (filterResult === "excludeTag") {
					if (skip) {
						result = tempResult;
						tempResult = "";
					}
					result =
						result.substring(0, frame.tagPosition) +
						result.substring(frame.tagPosition + frame.openingTagLength);
					return;
				} else if (filterResult) {
					result = result.substring(0, frame.tagPosition);
					return;
				}
			}
			frame.updateParentNodeMediaChildren();
			frame.updateParentNodeText();
			if (
				// Already output />
				options.selfClosing.indexOf(name) !== -1 || // Escaped tag, closing tag is implied
				(isImplied &&
					!tagAllowed(name) &&
					["escape", "recursiveEscape"].indexOf(options.disallowedTagsMode) >= 0)
			) {
				if (skip) {
					result = tempResult;
					tempResult = "";
				}
				return;
			}
			result += "</" + name + ">";
			if (skip) {
				result = tempResult + escapeHtml(result);
				tempResult = "";
			}
			addedText = false;
		},
	};
	const parser = new htmlparser.Parser(handlers, options.parser);
	parser.write(html);
	const stopped = parserStopped;
	if (stopped) {
		parserStopped = false;
		while (stack.length) {
			handlers.onclosetag(stack[stack.length - 1].tag, true);
		}
	} else {
		parser.end();
	}
	if (
		!stopped &&
		(options.disallowedTagsMode === "escape" || options.disallowedTagsMode === "recursiveEscape")
	) {
		const lastParsedIndex = parser.endIndex;
		if (lastParsedIndex != null && lastParsedIndex >= 0 && lastParsedIndex < html.length) {
			const unparsed = html.substring(lastParsedIndex);
			result += escapeHtml(unparsed);
		} else if (
			(lastParsedIndex == null || lastParsedIndex < 0) &&
			html.length > 0 &&
			result === ""
		) {
			result = escapeHtml(html);
		}
	}
	return result;
	function initializeState() {
		result = "";
		depth = baseDepth;
		stack = [];
		skipMap = {};
		transformMap = {};
		skipText = false;
		skipTextDepth = 0;
		rawTextEnd = null;
		skipRawText = false;
		rawTextFrame = null;
	}
	function inForeignContent() {
		return (
			inheritedForeignContent ||
			stack.some((frame) => [frame.tag, frame.name].some((name) => /^(svg|math)$/i.test(name)))
		);
	}
	function updateRawTextRegion() {
		if (rawTextEnd !== null && parser.startIndex >= rawTextEnd) {
			rawTextEnd = null;
			skipRawText = false;
			rawTextFrame = null;
		}
	}
	function findRawTextEnd(tagName, from) {
		const re = new RegExp("</" + tagName + "[\\t\\n\\f\\r />]", "ig");
		re.lastIndex = from;
		const match = re.exec(html);
		return match ? match.index : Infinity;
	}
	function escapeHtml(s, quote) {
		if (typeof s !== "string") {
			s = s + "";
		}
		if (options.escapeHtml) {
			const escaped = options.escapeHtml(s, !!quote);
			if (typeof escaped !== "string") {
				throw new TypeError("escapeHtml must return a string");
			}
			return escaped;
		}
		if (options.parser.decodeEntities) {
			s = s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
			if (quote) {
				s = s.replace(/"/g, "&quot;");
			}
		}
		s = s
			.replace(/&(?![a-zA-Z0-9#]+;)/g, "&amp;")
			.replace(/</g, "&lt;")
			.replace(/>/g, "&gt;");
		if (quote) {
			s = s.replace(/"/g, "&quot;");
		}
		return s;
	}
	function naughtyHref(name, href) {
		const allowedSchemes = has(options.allowedSchemesByTag, name)
			? options.allowedSchemesByTag[name]
			: options.allowedSchemes || [];
		return launderNaughtyHref(href, {
			allowedSchemes,
			allowProtocolRelative: options.allowProtocolRelative,
		});
	}
	function isRefresh(attribs) {
		return Object.keys(attribs).some(function (a) {
			return (
				a.toLowerCase() === "http-equiv" && String(attribs[a]).trim().toLowerCase() === "refresh"
			);
		});
	}
	function naughtyRefresh(content) {
		const input = String(content);
		const isWhitespace2 = function (c) {
			return c === " " || c === "	" || c === "\n" || c === "\f" || c === "\r";
		};
		let position = 0;
		const skipWhitespace = function () {
			while (position < input.length && isWhitespace2(input[position])) {
				position++;
			}
		};
		const lowerAt = function (i) {
			return (input[i] || "").toLowerCase();
		};
		skipWhitespace();
		const timeStart = position;
		while (position < input.length && /[0-9.]/.test(input[position])) {
			position++;
		}
		if (position === timeStart) {
			return true;
		}
		if (position < input.length) {
			const c = input[position];
			if (c !== ";" && c !== "," && !isWhitespace2(c)) {
				return true;
			}
			skipWhitespace();
			if (input[position] === ";" || input[position] === ",") {
				position++;
			}
			skipWhitespace();
		}
		if (position >= input.length) {
			return false;
		}
		let url = input.slice(position);
		let quoted = true;
		if (lowerAt(position) === "u") {
			quoted = false;
			if (lowerAt(position + 1) === "r" && lowerAt(position + 2) === "l") {
				position += 3;
				skipWhitespace();
				if (input[position] === "=") {
					position++;
					skipWhitespace();
					quoted = true;
				}
			}
		}
		if (quoted) {
			const quote = input[position];
			if (quote === '"' || quote === "'") {
				position++;
			}
			url = input.slice(position);
			if (quote === '"' || quote === "'") {
				const end = url.indexOf(quote);
				if (end !== -1) {
					url = url.slice(0, end);
				}
			}
		}
		return naughtyHref("meta", url);
	}
	function animatesUrlAttribute(name, attribs) {
		if (!nameParts(name).some((part) => svgAnimationTags.includes(part))) {
			return false;
		}
		return Object.keys(attribs || {}).some(function (attributeName) {
			if (!nameParts(attributeName).includes("attributename")) {
				return false;
			}
			const target = (attribs[attributeName] || "").trim().toLowerCase();
			return (
				schemeCheckedAttributes.includes(target) ||
				nameParts(target).some(
					(part) => alwaysUrlAttributes.includes(part) || schemeCheckedAttributes.includes(part),
				)
			);
		});
	}
	function nameParts(name) {
		return name
			.toLowerCase()
			.split(":")
			.map((part) => part.trim());
	}
	function parseUrl(value) {
		value = value.replace(/^(\w+:)?\s*[\\/]\s*[\\/]/, "$1//");
		if (value.startsWith("relative:")) {
			throw new Error("relative: exploit attempt");
		}
		let path = "";
		for (let i = 0; i < 100; i++) {
			path += `/${i}`;
		}
		const parsed = new URL(value, `https://relative-site.invalid${path}`);
		const parsedHttp = new URL(value, `http://relative-site.invalid${path}`);
		const isRelativeUrl =
			parsed.origin === "https://relative-site.invalid" &&
			parsedHttp.origin === "http://relative-site.invalid";
		return {
			isRelativeUrl,
			url: parsed,
		};
	}
	function filterCss(abstractSyntaxTree, allowedStyles) {
		if (!allowedStyles) {
			return abstractSyntaxTree;
		}
		const astRules = abstractSyntaxTree.nodes[0];
		let selectedRule;
		if (allowedStyles[astRules.selector] && allowedStyles["*"]) {
			selectedRule = mergeStyles(allowedStyles[astRules.selector], allowedStyles["*"]);
		} else {
			selectedRule = allowedStyles[astRules.selector] || allowedStyles["*"];
		}
		if (selectedRule) {
			abstractSyntaxTree.nodes[0].nodes = astRules.nodes.reduce(
				filterDeclarations(selectedRule),
				[],
			);
		}
		return abstractSyntaxTree;
	}
	function stringifyStyleAttributes(filteredAST) {
		return filteredAST.nodes[0].nodes
			.reduce(function (extractedAttributes, attrObject) {
				extractedAttributes.push(
					`${attrObject.prop}:${attrObject.value}${attrObject.important ? " !important" : ""}`,
				);
				return extractedAttributes;
			}, [])
			.join(";");
	}
	function filterDeclarations(selectedRule) {
		return function (allowedDeclarationsList, attributeObject) {
			if (has(selectedRule, attributeObject.prop)) {
				const matchesRegex = selectedRule[attributeObject.prop].some(function (regularExpression) {
					return regularExpression.test(attributeObject.value);
				});
				if (matchesRegex) {
					allowedDeclarationsList.push(attributeObject);
				}
			}
			return allowedDeclarationsList;
		};
	}
	function filterClasses(classes, allowed, allowedGlobs) {
		if (!allowed) {
			return classes;
		}
		classes = classes.split(/\s+/);
		return classes
			.filter(function (clss) {
				return (
					allowed.indexOf(clss) !== -1 ||
					allowedGlobs.some(function (glob) {
						return glob.test(clss);
					})
				);
			})
			.join(" ");
	}
});
/** @line 145 */
(function ot(i, e, t) {
	if (i == null) return "";
	let r = (t && t.depth) || 0,
		n = (t && t.iframeFallbackDepth) || 0,
		s = !!(t && t.foreignContent);
	typeof i == "number" && (i = i.toString());
	let u = "",
		o = "";
	function a(h, w) {
		let A = this;
		((this.tag = h),
			(this.attribs = w || {}),
			(this.tagPosition = u.length),
			(this.text = ""),
			(this.openingTagLength = 0),
			(this.mediaChildren = []),
			(this.updateParentNodeText = function () {
				if (I.length) {
					let C = I[I.length - 1];
					C.text += A.text;
				}
			}),
			(this.updateParentNodeMediaChildren = function () {
				I.length && hc.includes(this.tag) && I[I.length - 1].mediaChildren.push(this.tag);
			}));
	}
	if (
		((e = Object.assign({}, ot.defaults, e)),
		(e.parser = Object.assign({}, $c, e.parser)),
		e.escapeHtml !== void 0 && typeof e.escapeHtml != "function")
	)
		throw new TypeError("escapeHtml must be a function");
	typeof i == "string" && !e.parser.xmlMode && (i = i.replaceAll("<![CDATA[", "<!&#91;CDATA["));
	let l = Ac(e),
		c = function (h) {
			return e.allowedTags === !1 || (e.allowedTags || []).indexOf(h) > -1;
		};
	dc.forEach(function (h) {
		c(h) &&
			!e.allowVulnerableTags &&
			l.warn(
				`Your \`allowedTags\` option includes \`${h}\`, which is inherently vulnerable to XSS attacks. Please remove it from \`allowedTags\`, or, to disable this warning, add the \`allowVulnerableTags\` option and ensure you are accounting for this risk.`,
			);
	});
	let g = (e.nonTextTags || ["script", "style", "textarea", "option", "xmp"]).map((h) =>
			h.toLowerCase(),
		),
		p = (e.allowedSchemesAppliedToAttributes || []).map((h) => h.toLowerCase()),
		f,
		d;
	e.allowedAttributes &&
		((f = {}),
		(d = {}),
		at(e.allowedAttributes, function (h, w) {
			f[w] = [];
			let A = [];
			(h.forEach(function (C) {
				typeof C == "string" && C.indexOf("*") >= 0
					? A.push(Mu(C).replace(/\\\*/g, ".*"))
					: f[w].push(C);
			}),
				A.length && (d[w] = new RegExp("^(" + A.join("|") + ")$")));
		}));
	let D = {},
		B = {},
		J = {};
	at(e.allowedClasses, function (h, w) {
		if ((f && (De(f, w) || (f[w] = []), f[w].push("class")), (D[w] = h), Array.isArray(h))) {
			let A = [];
			((D[w] = []),
				(J[w] = []),
				h.forEach(function (C) {
					typeof C == "string" && C.indexOf("*") >= 0
						? A.push(Mu(C).replace(/\\\*/g, ".*"))
						: C instanceof RegExp
							? J[w].push(C)
							: D[w].push(C);
				}),
				A.length && (B[w] = new RegExp("^(" + A.join("|") + ")$")));
		}
	});
	let j = {},
		_;
	at(e.transformTags, function (h, w) {
		let A;
		(typeof h == "function" ? (A = h) : typeof h == "string" && (A = ot.simpleTransform(h)),
			w === "*" ? (_ = A) : (j[w] = A));
	});
	let F,
		I,
		H,
		X,
		q,
		R,
		O,
		P,
		y,
		b = !1,
		x = 0,
		$ = !1;
	W();
	let E = {
			onopentag: function (h, w) {
				if ($) return;
				if (++x > Ec) {
					(($ = !0), S.pause());
					return;
				}
				if (
					(e.onOpenTag && e.onOpenTag(h, w), re(), e.enforceHtmlBoundary && h === "html" && W(), P)
				)
					return;
				if (q) {
					(R++,
						O === null && h.toLowerCase() === "noscript" && (O = ne("noscript", S.endIndex + 1)));
					return;
				}
				let A = new a(h, w);
				I.push(A);
				let C = !1,
					K = !!A.text,
					se;
				(De(j, h) &&
					((se = j[h](h, w)),
					(A.attribs = w = se.attribs),
					se.text !== void 0 && (A.innerText = se.text),
					h !== se.tagName && ((A.name = h = se.tagName), (X[F] = se.tagName))),
					_ &&
						((se = _(h, w)),
						(A.attribs = w = se.attribs),
						h !== se.tagName && ((A.name = h = se.tagName), (X[F] = se.tagName))));
				let Me = (h || "").toLowerCase();
				if (
					((!c(h) ||
						$e(h, w) ||
						(e.disallowedTagsMode === "recursiveEscape" && !bc(H)) ||
						(e.nestingLimit != null && F >= e.nestingLimit)) &&
						((C = !0),
						(H[F] = !0),
						e.disallowedTagsMode === "discard" || e.disallowedTagsMode === "completelyDiscard"
							? g.indexOf(Me) !== -1 &&
								((q = !0),
								(R = 1),
								A.tag.toLowerCase() === "noscript" && (O = ne("noscript", S.endIndex + 1)))
							: e.disallowedTagsMode === "recursiveEscape" &&
								O === null &&
								A.tag.toLowerCase() === "noscript" &&
								((O = ne("noscript", S.endIndex + 1)), (y = A))),
					F++,
					C)
				) {
					if (e.disallowedTagsMode === "discard" || e.disallowedTagsMode === "completelyDiscard") {
						if (A.innerText && !K) {
							let T = ee(A.innerText);
							(e.textFilter ? (u += e.textFilter(T, h)) : (u += T), (b = !0));
						}
						return;
					}
					((o = u), (u = ""));
				}
				if (
					((u += "<" + h),
					Me === "script" &&
						(e.allowedScriptHostnames || e.allowedScriptDomains) &&
						(A.innerText = ""),
					C &&
					(e.disallowedTagsMode === "escape" || e.disallowedTagsMode === "recursiveEscape") &&
					e.preserveEscapedAttributes
						? at(w, function (T, z) {
								u += " " + z + '="' + ee(T || "", !0) + '"';
							})
						: (!f || De(f, h) || f["*"]) &&
							at(w, function (T, z) {
								if (!yc.test(z)) {
									delete A.attribs[z];
									return;
								}
								if (
									T === "" &&
									!e.allowedEmptyAttributes.includes(z) &&
									(e.nonBooleanAttributes.includes(z) || e.nonBooleanAttributes.includes("*"))
								) {
									delete A.attribs[z];
									return;
								}
								let xr = !1;
								if (
									!f ||
									(De(f, h) && f[h].indexOf(z) !== -1) ||
									(f["*"] && f["*"].indexOf(z) !== -1) ||
									(De(d, h) && d[h].test(z)) ||
									(d["*"] && d["*"].test(z))
								)
									xr = !0;
								else if (f) {
									let Ae = []
										.concat((De(f, h) && f[h]) || [], f["*"] || [])
										.filter((V) => oc(V) && V.name && V.name === z);
									if (Ae.length) {
										xr = !0;
										let V = "";
										for (let Z of Ae) {
											let pe = "";
											if (Z.multiple === !0) {
												let _e = T.split(" ");
												for (let fe of _e)
													Z.values.indexOf(fe) !== -1 && (pe === "" ? (pe = fe) : (pe += " " + fe));
											} else Z.values.indexOf(T) >= 0 && (pe = T);
											if (pe !== "") {
												V = pe;
												break;
											}
										}
										T = V;
									}
								}
								if (xr) {
									let Ae = z.toLowerCase();
									if (p.indexOf(Ae) !== -1 && ye(h, T)) {
										delete A.attribs[z];
										return;
									}
									if (Me === "meta" && Ae === "content" && Ee(w) && Le(T)) {
										delete A.attribs[z];
										return;
									}
									if (Me === "script" && Ae === "src") {
										let V = !0;
										try {
											let Z = ge(T);
											if (e.allowedScriptHostnames || e.allowedScriptDomains) {
												let pe = (e.allowedScriptHostnames || []).find(function (fe) {
														return fe === Z.url.hostname;
													}),
													_e = (e.allowedScriptDomains || []).find(function (fe) {
														return Z.url.hostname === fe || Z.url.hostname.endsWith(`.${fe}`);
													});
												V = pe || _e;
											}
										} catch {
											V = !1;
										}
										if (!V) {
											delete A.attribs[z];
											return;
										}
									}
									if (Me === "iframe" && Ae === "src") {
										let V = !0;
										try {
											let Z = ge(T);
											if (Z.isRelativeUrl)
												V = De(e, "allowIframeRelativeUrls")
													? e.allowIframeRelativeUrls
													: !e.allowedIframeHostnames && !e.allowedIframeDomains;
											else if (e.allowedIframeHostnames || e.allowedIframeDomains) {
												let pe = (e.allowedIframeHostnames || []).find(function (fe) {
														return fe === Z.url.hostname;
													}),
													_e = (e.allowedIframeDomains || []).find(function (fe) {
														return Z.url.hostname === fe || Z.url.hostname.endsWith(`.${fe}`);
													});
												V = pe || _e;
											}
										} catch {
											V = !1;
										}
										if (!V) {
											delete A.attribs[z];
											return;
										}
									}
									if (Ae === "srcset" || Ae === "imagesrcset")
										try {
											let V = lc(T);
											if (
												(V.forEach(function (Z) {
													ye(h, Z.url) && (Z.evil = !0);
												}),
												(V = _u(V, function (Z) {
													return !Z.evil;
												})),
												V.length)
											)
												((T = Dc(
													_u(V, function (Z) {
														return !Z.evil;
													}),
												)),
													(A.attribs[z] = T));
											else {
												delete A.attribs[z];
												return;
											}
										} catch {
											delete A.attribs[z];
											return;
										}
									if (Ae === "class") {
										let V = D[h],
											Z = D["*"],
											pe = B[h],
											_e = J[h],
											fe = J["*"],
											ju = B["*"],
											Ri = [pe, ju].concat(_e, fe).filter(function (Ju) {
												return Ju;
											});
										if ((V && Z ? (T = $i(T, wc(V, Z), Ri)) : (T = $i(T, V || Z, Ri)), !T.length)) {
											delete A.attribs[z];
											return;
										}
									}
									if (Ae === "style") {
										if (e.parseStyleAttributes)
											try {
												let V = cc(h + " {" + T + "}", { map: !1 }),
													Z = Oe(V, e.allowedStyles);
												if (((T = ze(Z)), T.length === 0)) {
													delete A.attribs[z];
													return;
												}
											} catch {
												(typeof window < "u" &&
													l.warn(
														`Failed to parse "${h} {${T}}". If you are running this in a browser, we recommend disabling style parsing with the parseStyleAttributes option, since it only works in a node environment due to a postcss dependency. More info: https://github.com/apostrophecms/sanitize-html/issues/547`,
													),
													delete A.attribs[z]);
												return;
											}
										else if (e.allowedStyles)
											throw new Error(
												"allowedStyles option cannot be used together with parseStyleAttributes: false.",
											);
									}
									((u += " " + z),
										T && T.length
											? (u += '="' + ee(T, !0) + '"')
											: e.allowedEmptyAttributes.includes(z) && (u += '=""'));
								} else delete A.attribs[z];
							}),
					e.selfClosing.indexOf(h) !== -1)
				)
					u += " />";
				else if (((u += ">"), A.innerText && !K)) {
					let T = ee(A.innerText);
					(e.textFilter ? (u += e.textFilter(T, h)) : (u += T), (b = !0));
				}
				(C && ((u = o + ee(u)), (o = "")), (A.openingTagLength = u.length - A.tagPosition));
			},
			ontext: function (h) {
				if ((re(), q || P)) return;
				let w = I[I.length - 1],
					A;
				if (
					(w && ((A = w.tag), (h = w.innerText !== void 0 ? w.innerText : h)),
					e.disallowedTagsMode === "completelyDiscard" && !c(A))
				)
					h = "";
				else if (
					A &&
					c(A) &&
					(e.disallowedTagsMode === "discard" || e.disallowedTagsMode === "completelyDiscard") &&
					A === "script"
				)
					u += h;
				else if (
					A &&
					c(A) &&
					(e.disallowedTagsMode === "discard" || e.disallowedTagsMode === "completelyDiscard") &&
					A === "style"
				)
					u += Q() ? h.replace(/</g, "\\3c ") : h;
				else if (
					A &&
					c(A) &&
					(e.disallowedTagsMode === "discard" || e.disallowedTagsMode === "completelyDiscard") &&
					(A === "textarea" || A === "xmp")
				)
					A === "xmp" ? (u += h.replace(/</g, "&lt;").replace(/>/g, "&gt;")) : (u += ee(h, !1));
				else if (A === "iframe" && !c(A) && e.disallowedTagsMode === "discard" && n < Cc)
					u += ot(h, e, { depth: F, iframeFallbackDepth: n + 1, foreignContent: Q() });
				else if (!b) {
					let C = ee(h, !1);
					e.textFilter ? (u += e.textFilter(C, A)) : (u += C);
				}
				if (I.length) {
					let C = I[I.length - 1];
					C.text += h;
				}
			},
			onclosetag: function (h, w) {
				if ($) return;
				if (
					(x--,
					e.onCloseTag && e.onCloseTag(h, w),
					re(),
					y && !P && I[I.length - 1] === y && y.tag === h)
				) {
					let K = ee(i.substring(S.startIndex, O), !1);
					((u += e.textFilter ? e.textFilter(K, h) : K), (P = !0));
				}
				if (P) {
					let K = I[I.length - 1];
					if (!K || K.tag !== h) return;
				} else if (q)
					if ((R--, !R)) ((q = !1), O !== null && (P = !0));
					else return;
				let A = I.pop();
				if (!A) return;
				if (A.tag !== h) {
					I.push(A);
					return;
				}
				(A === y && (y = null),
					(q = e.enforceHtmlBoundary ? h === "html" : !1),
					F--,
					X[F] && ((h = X[F]), delete X[F]));
				let C = H[F];
				if (C) {
					if (
						(delete H[F],
						e.disallowedTagsMode === "discard" || e.disallowedTagsMode === "completelyDiscard")
					) {
						A.updateParentNodeText();
						return;
					}
					((o = u), (u = ""));
				}
				if (e.exclusiveFilter) {
					let K = e.exclusiveFilter(A);
					if (K === "excludeTag") {
						(C && ((u = o), (o = "")),
							(u =
								u.substring(0, A.tagPosition) + u.substring(A.tagPosition + A.openingTagLength)));
						return;
					} else if (K) {
						u = u.substring(0, A.tagPosition);
						return;
					}
				}
				if (
					(A.updateParentNodeMediaChildren(),
					A.updateParentNodeText(),
					e.selfClosing.indexOf(h) !== -1 ||
						(w && !c(h) && ["escape", "recursiveEscape"].indexOf(e.disallowedTagsMode) >= 0))
				) {
					C && ((u = o), (o = ""));
					return;
				}
				((u += "</" + h + ">"), C && ((u = o + ee(u)), (o = "")), (b = !1));
			},
		},
		S = new ac.Parser(E, e.parser);
	S.write(i);
	let N = $;
	if (N) for ($ = !1; I.length;) E.onclosetag(I[I.length - 1].tag, !0);
	else S.end();
	if (!N && (e.disallowedTagsMode === "escape" || e.disallowedTagsMode === "recursiveEscape")) {
		let h = S.endIndex;
		if (h != null && h >= 0 && h < i.length) {
			let w = i.substring(h);
			u += ee(w);
		} else (h == null || h < 0) && i.length > 0 && u === "" && (u = ee(i));
	}
	return u;
	function W() {
		((u = ""),
			(F = r),
			(I = []),
			(H = {}),
			(X = {}),
			(q = !1),
			(R = 0),
			(O = null),
			(P = !1),
			(y = null));
	}
	function Q() {
		return s || I.some((h) => [h.tag, h.name].some((w) => /^(svg|math)$/i.test(w)));
	}
	function re() {
		O !== null && S.startIndex >= O && ((O = null), (P = !1), (y = null));
	}
	function ne(h, w) {
		let A = new RegExp("</" + h + "[\\t\\n\\f\\r />]", "ig");
		A.lastIndex = w;
		let C = A.exec(i);
		return C ? C.index : 1 / 0;
	}
	function ee(h, w) {
		if ((typeof h != "string" && (h = h + ""), e.escapeHtml)) {
			let A = e.escapeHtml(h, !!w);
			if (typeof A != "string") throw new TypeError("escapeHtml must return a string");
			return A;
		}
		return (
			e.parser.decodeEntities &&
				((h = h.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")),
				w && (h = h.replace(/"/g, "&quot;"))),
			(h = h
				.replace(/&(?![a-zA-Z0-9#]+;)/g, "&amp;")
				.replace(/</g, "&lt;")
				.replace(/>/g, "&gt;")),
			w && (h = h.replace(/"/g, "&quot;")),
			h
		);
	}
	function ye(h, w) {
		let A = De(e.allowedSchemesByTag, h) ? e.allowedSchemesByTag[h] : e.allowedSchemes || [];
		return fc(w, { allowedSchemes: A, allowProtocolRelative: e.allowProtocolRelative });
	}
	function Ee(h) {
		return Object.keys(h).some(function (w) {
			return w.toLowerCase() === "http-equiv" && String(h[w]).trim().toLowerCase() === "refresh";
		});
	}
	function Le(h) {
		let w = String(h),
			A = function (T) {
				return (
					T === " " ||
					T === "	" ||
					T ===
						`
` ||
					T === "\f" ||
					T === "\r"
				);
			},
			C = 0,
			K = function () {
				for (; C < w.length && A(w[C]);) C++;
			},
			se = function (T) {
				return (w[T] || "").toLowerCase();
			};
		K();
		let Me = C;
		for (; C < w.length && /[0-9.]/.test(w[C]);) C++;
		if (C === Me) return !0;
		if (C < w.length) {
			let T = w[C];
			if (T !== ";" && T !== "," && !A(T)) return !0;
			(K(), (w[C] === ";" || w[C] === ",") && C++, K());
		}
		if (C >= w.length) return !1;
		let Ve = w.slice(C),
			Ot = !0;
		if (
			(se(C) === "u" &&
				((Ot = !1),
				se(C + 1) === "r" &&
					se(C + 2) === "l" &&
					((C += 3), K(), w[C] === "=" && (C++, K(), (Ot = !0)))),
			Ot)
		) {
			let T = w[C];
			if (((T === '"' || T === "'") && C++, (Ve = w.slice(C)), T === '"' || T === "'")) {
				let z = Ve.indexOf(T);
				z !== -1 && (Ve = Ve.slice(0, z));
			}
		}
		return ye("meta", Ve);
	}
	function $e(h, w) {
		return ae(h).some((A) => pc.includes(A))
			? Object.keys(w || {}).some(function (A) {
					if (!ae(A).includes("attributename")) return !1;
					let C = (w[A] || "").trim().toLowerCase();
					return p.includes(C) || ae(C).some((K) => mc.includes(K) || p.includes(K));
				})
			: !1;
	}
	function ae(h) {
		return h
			.toLowerCase()
			.split(":")
			.map((w) => w.trim());
	}
	function ge(h) {
		if (((h = h.replace(/^(\w+:)?\s*[\\/]\s*[\\/]/, "$1//")), h.startsWith("relative:")))
			throw new Error("relative: exploit attempt");
		let w = "";
		for (let se = 0; se < 100; se++) w += `/${se}`;
		let A = new URL(h, `https://relative-site.invalid${w}`),
			C = new URL(h, `http://relative-site.invalid${w}`);
		return {
			isRelativeUrl:
				A.origin === "https://relative-site.invalid" && C.origin === "http://relative-site.invalid",
			url: A,
		};
	}
	function Oe(h, w) {
		if (!w) return h;
		let A = h.nodes[0],
			C;
		return (
			w[A.selector] && w["*"] ? (C = xc(w[A.selector], w["*"])) : (C = w[A.selector] || w["*"]),
			C && (h.nodes[0].nodes = A.nodes.reduce(Hu(C), [])),
			h
		);
	}
	function ze(h) {
		return h.nodes[0].nodes
			.reduce(function (w, A) {
				return (w.push(`${A.prop}:${A.value}${A.important ? " !important" : ""}`), w);
			}, [])
			.join(";");
	}
	function Hu(h) {
		return function (w, A) {
			return (
				De(h, A.prop) &&
					h[A.prop].some(function (K) {
						return K.test(A.value);
					}) &&
					w.push(A),
				w
			);
		};
	}
	function $i(h, w, A) {
		return w
			? ((h = h.split(/\s+/)),
				h
					.filter(function (C) {
						return (
							w.indexOf(C) !== -1 ||
							A.some(function (K) {
								return K.test(C);
							})
						);
					})
					.join(" "))
			: h;
	}
});
/** @line 145 */
(function w(e, t, y) {
	let $, x, v, R, S, A, C, E, T, k, D, I;
	if (null == e) return "";
	let q = (y && y.depth) || 0,
		N = (y && y.iframeFallbackDepth) || 0,
		j = !!(y && y.foreignContent);
	"number" == typeof e && (e = e.toString());
	let B = "",
		O = "";
	function M(e, t) {
		let r = this;
		((this.tag = e),
			(this.attribs = t || {}),
			(this.tagPosition = B.length),
			(this.text = ""),
			(this.openingTagLength = 0),
			(this.mediaChildren = []),
			(this.updateParentNodeText = function () {
				if (S.length) {
					let e = S[S.length - 1];
					e.text += r.text;
				}
			}),
			(this.updateParentNodeMediaChildren = function () {
				S.length && l.includes(this.tag) && S[S.length - 1].mediaChildren.push(this.tag);
			}));
	}
	if (
		(((t = Object.assign({}, w.defaults, t)).parser = Object.assign({}, b, t.parser)),
		void 0 !== t.escapeHtml && "function" != typeof t.escapeHtml)
	)
		throw TypeError("escapeHtml must be a function");
	"string" != typeof e || t.parser.xmlMode || (e = e.replaceAll("<![CDATA[", "<!&#91;CDATA["));
	let F = (function (e) {
			let t = (e && e.logger) || console,
				r = {};
			for (let e of d)
				r[e] = "function" == typeof t[e] ? (...r) => t[e](...r) : (...t) => console[e](...t);
			return r;
		})(t),
		L = function (e) {
			return !1 === t.allowedTags || (t.allowedTags || []).indexOf(e) > -1;
		};
	u.forEach(function (e) {
		L(e) &&
			!t.allowVulnerableTags &&
			F.warn(
				`Your \`allowedTags\` option includes \`${e}\`, which is inherently vulnerable to XSS attacks. Please remove it from \`allowedTags\`, or, to disable this warning, add the \`allowVulnerableTags\` option and ensure you are accounting for this risk.`,
			);
	});
	let J = (t.nonTextTags || ["script", "style", "textarea", "option", "xmp"]).map((e) =>
			e.toLowerCase(),
		),
		U = (t.allowedSchemesAppliedToAttributes || []).map((e) => e.toLowerCase());
	t.allowedAttributes &&
		(($ = {}),
		(x = {}),
		f(t.allowedAttributes, function (e, t) {
			$[t] = [];
			let r = [];
			(e.forEach(function (e) {
				"string" == typeof e && e.indexOf("*") >= 0
					? r.push(i(e).replace(/\\\*/g, ".*"))
					: $[t].push(e);
			}),
				r.length && (x[t] = RegExp("^(" + r.join("|") + ")$")));
		}));
	let P = {},
		_ = {},
		z = {};
	f(t.allowedClasses, function (e, t) {
		if (($ && (p($, t) || ($[t] = []), $[t].push("class")), (P[t] = e), Array.isArray(e))) {
			let r = [];
			((P[t] = []),
				(z[t] = []),
				e.forEach(function (e) {
					"string" == typeof e && e.indexOf("*") >= 0
						? r.push(i(e).replace(/\\\*/g, ".*"))
						: e instanceof RegExp
							? z[t].push(e)
							: P[t].push(e);
				}),
				r.length && (_[t] = RegExp("^(" + r.join("|") + ")$")));
		}
	});
	let W = {};
	f(t.transformTags, function (e, t) {
		let r;
		("function" == typeof e ? (r = e) : "string" == typeof e && (r = w.simpleTransform(e)),
			"*" === t ? (v = r) : (W[t] = r));
	});
	let V = !1,
		H = 0,
		G = !1;
	K();
	let Y = {
			onopentag: function (e, r) {
				var i, a;
				let l;
				if (G) return;
				if (++H > 1e3) {
					((G = !0), X.pause());
					return;
				}
				if (
					(t.onOpenTag && t.onOpenTag(e, r), ee(), t.enforceHtmlBoundary && "html" === e && K(), D)
				)
					return;
				if (E) {
					(T++,
						null === k && "noscript" === e.toLowerCase() && (k = et("noscript", X.endIndex + 1)));
					return;
				}
				let u = new M(e, r);
				S.push(u);
				let d = !1,
					w = !!u.text;
				(p(W, e) &&
					((u.attribs = r = (l = W[e](e, r)).attribs),
					void 0 !== l.text && (u.innerText = l.text),
					e !== l.tagName && ((u.name = e = l.tagName), (C[R] = l.tagName))),
					v &&
						((u.attribs = r = (l = v(e, r)).attribs),
						e !== l.tagName && ((u.name = e = l.tagName), (C[R] = l.tagName))));
				let b = (e || "").toLowerCase();
				if (
					((!L(e) ||
						((i = e),
						(a = r),
						es(i).some((e) => c.includes(e)) &&
							Object.keys(a || {}).some(function (e) {
								if (!es(e).includes("attributename")) return !1;
								let t = (a[e] || "").trim().toLowerCase();
								return U.includes(t) || es(t).some((e) => h.includes(e) || U.includes(e));
							})) ||
						("recursiveEscape" === t.disallowedTagsMode &&
							!(function (e) {
								for (let t in e) if (p(e, t)) return !1;
								return !0;
							})(A)) ||
						(null != t.nestingLimit && R >= t.nestingLimit)) &&
						((d = !0),
						(A[R] = !0),
						"discard" === t.disallowedTagsMode || "completelyDiscard" === t.disallowedTagsMode
							? -1 !== J.indexOf(b) &&
								((E = !0),
								(T = 1),
								"noscript" === u.tag.toLowerCase() && (k = et("noscript", X.endIndex + 1)))
							: "recursiveEscape" === t.disallowedTagsMode &&
								null === k &&
								"noscript" === u.tag.toLowerCase() &&
								((k = et("noscript", X.endIndex + 1)), (I = u))),
					R++,
					d)
				) {
					if ("discard" === t.disallowedTagsMode || "completelyDiscard" === t.disallowedTagsMode) {
						if (u.innerText && !w) {
							let r = er(u.innerText);
							(t.textFilter ? (B += t.textFilter(r, e)) : (B += r), (V = !0));
						}
						return;
					}
					((O = B), (B = ""));
				}
				if (
					((B += "<" + e),
					"script" === b &&
						(t.allowedScriptHostnames || t.allowedScriptDomains) &&
						(u.innerText = ""),
					d &&
					("escape" === t.disallowedTagsMode || "recursiveEscape" === t.disallowedTagsMode) &&
					t.preserveEscapedAttributes
						? f(r, function (e, t) {
								B += " " + t + '="' + er(e || "", !0) + '"';
							})
						: (!$ || p($, e) || $["*"]) &&
							f(r, function (i, a) {
								if (
									!g.test(a) ||
									("" === i &&
										!t.allowedEmptyAttributes.includes(a) &&
										(t.nonBooleanAttributes.includes(a) || t.nonBooleanAttributes.includes("*")))
								)
									return void delete u.attribs[a];
								let l = !1;
								if (
									!$ ||
									(p($, e) && -1 !== $[e].indexOf(a)) ||
									($["*"] && -1 !== $["*"].indexOf(a)) ||
									(p(x, e) && x[e].test(a)) ||
									(x["*"] && x["*"].test(a))
								)
									l = !0;
								else if ($) {
									let t = []
										.concat((p($, e) && $[e]) || [], $["*"] || [])
										.filter((e) => s(e) && e.name && e.name === a);
									if (t.length) {
										l = !0;
										let e = "";
										for (let r of t) {
											let t = "";
											if (!0 === r.multiple)
												for (let e of i.split(" "))
													-1 !== r.values.indexOf(e) && ("" === t ? (t = e) : (t += " " + e));
											else r.values.indexOf(i) >= 0 && (t = i);
											if ("" !== t) {
												e = t;
												break;
											}
										}
										i = e;
									}
								}
								if (l) {
									var c;
									let s = a.toLowerCase();
									if (
										(-1 !== U.indexOf(s) && ei(e, i)) ||
										("meta" === b &&
											"content" === s &&
											Object.keys((c = r)).some(function (e) {
												return (
													"http-equiv" === e.toLowerCase() &&
													"refresh" === String(c[e]).trim().toLowerCase()
												);
											}) &&
											(function (e) {
												let t = String(e),
													r = function (e) {
														return (
															" " === e || "	" === e || "\n" === e || "\f" === e || "\r" === e
														);
													},
													i = 0,
													s = function () {
														for (; i < t.length && r(t[i]);) i++;
													},
													n = function (e) {
														return (t[e] || "").toLowerCase();
													};
												s();
												let o = i;
												for (; i < t.length && /[0-9.]/.test(t[i]);) i++;
												if (i === o) return !0;
												if (i < t.length) {
													let e = t[i];
													if (";" !== e && "," !== e && !r(e)) return !0;
													(s(), (";" === t[i] || "," === t[i]) && i++, s());
												}
												if (i >= t.length) return !1;
												let a = t.slice(i),
													l = !0;
												if (
													("u" === n(i) &&
														((l = !1),
														"r" === n(i + 1) &&
															"l" === n(i + 2) &&
															((i += 3), s(), "=" === t[i] && (i++, s(), (l = !0)))),
													l)
												) {
													let e = t[i];
													if (
														(('"' === e || "'" === e) && i++,
														(a = t.slice(i)),
														'"' === e || "'" === e)
													) {
														let t = a.indexOf(e);
														-1 !== t && (a = a.slice(0, t));
													}
												}
												return ei("meta", a);
											})(i))
									)
										return void delete u.attribs[a];
									if ("script" === b && "src" === s) {
										let e = !0;
										try {
											let r = en(i);
											if (t.allowedScriptHostnames || t.allowedScriptDomains) {
												let i = (t.allowedScriptHostnames || []).find(function (e) {
														return e === r.url.hostname;
													}),
													s = (t.allowedScriptDomains || []).find(function (e) {
														return r.url.hostname === e || r.url.hostname.endsWith(`.${e}`);
													});
												e = i || s;
											}
										} catch (t) {
											e = !1;
										}
										if (!e) return void delete u.attribs[a];
									}
									if ("iframe" === b && "src" === s) {
										let e = !0;
										try {
											let r = en(i);
											if (r.isRelativeUrl)
												e = p(t, "allowIframeRelativeUrls")
													? t.allowIframeRelativeUrls
													: !t.allowedIframeHostnames && !t.allowedIframeDomains;
											else if (t.allowedIframeHostnames || t.allowedIframeDomains) {
												let i = (t.allowedIframeHostnames || []).find(function (e) {
														return e === r.url.hostname;
													}),
													s = (t.allowedIframeDomains || []).find(function (e) {
														return r.url.hostname === e || r.url.hostname.endsWith(`.${e}`);
													});
												e = i || s;
											}
										} catch (t) {
											e = !1;
										}
										if (!e) return void delete u.attribs[a];
									}
									if ("srcset" === s || "imagesrcset" === s)
										try {
											let t = n(i);
											if (
												(t.forEach(function (t) {
													ei(e, t.url) && (t.evil = !0);
												}),
												!(t = m(t, function (e) {
													return !e.evil;
												})).length)
											)
												return void delete u.attribs[a];
											((i = m(t, function (e) {
												return !e.evil;
											})
												.map(function (e) {
													if (!e.url) throw Error("URL missing");
													return (
														e.url +
														(e.w ? ` ${e.w}w` : "") +
														(e.h ? ` ${e.h}h` : "") +
														(e.d ? ` ${e.d}x` : "")
													);
												})
												.join(", ")),
												(u.attribs[a] = i));
										} catch (e) {
											delete u.attribs[a];
											return;
										}
									if ("class" === s) {
										let t = P[e],
											r = P["*"],
											s = _[e],
											n = z[e],
											o = z["*"],
											l = [s, _["*"]].concat(n, o).filter(function (e) {
												return e;
											});
										if (t && r)
											i = eo(i, Array.isArray(t) && Array.isArray(r) ? t.concat(r) : r, l);
										else i = eo(i, t || r, l);
										if (!i.length) return void delete u.attribs[a];
									}
									if ("style" === s) {
										if (t.parseStyleAttributes)
											try {
												let r = o(e + " {" + i + "}", { map: !1 });
												if (
													((i = (function (e, t) {
														var r;
														let i;
														if (!t) return e;
														let s = e.nodes[0];
														return (
															(i =
																t[s.selector] && t["*"]
																	? (function (e, t) {
																			let r = Object.create(null);
																			for (let i of [e, t])
																				for (let e of Object.keys(i))
																					r[e] = p(r, e) ? r[e].concat(i[e]) : i[e];
																			return r;
																		})(t[s.selector], t["*"])
																	: t[s.selector] || t["*"]) &&
																(e.nodes[0].nodes = s.nodes.reduce(
																	((r = i),
																	function (e, t) {
																		return (
																			p(r, t.prop) &&
																				r[t.prop].some(function (e) {
																					return e.test(t.value);
																				}) &&
																				e.push(t),
																			e
																		);
																	}),
																	[],
																)),
															e
														);
													})(r, t.allowedStyles)
														.nodes[0].nodes.reduce(function (e, t) {
															return (
																e.push(`${t.prop}:${t.value}${t.important ? " !important" : ""}`), e
															);
														}, [])
														.join(";")),
													0 === i.length)
												)
													return void delete u.attribs[a];
											} catch (t) {
												("u" > typeof window &&
													F.warn(
														`Failed to parse "${e} {${i}}". If you are running this in a browser, we recommend disabling style parsing with the parseStyleAttributes option, since it only works in a node environment due to a postcss dependency. More info: https://github.com/apostrophecms/sanitize-html/issues/547`,
													),
													delete u.attribs[a]);
												return;
											}
										else if (t.allowedStyles)
											throw Error(
												"allowedStyles option cannot be used together with parseStyleAttributes: false.",
											);
									}
									((B += " " + a),
										i && i.length
											? (B += '="' + er(i, !0) + '"')
											: t.allowedEmptyAttributes.includes(a) && (B += '=""'));
								} else delete u.attribs[a];
							}),
					-1 !== t.selfClosing.indexOf(e))
				)
					B += " />";
				else if (((B += ">"), u.innerText && !w)) {
					let r = er(u.innerText);
					(t.textFilter ? (B += t.textFilter(r, e)) : (B += r), (V = !0));
				}
				(d && ((B = O + er(B)), (O = "")), (u.openingTagLength = B.length - u.tagPosition));
			},
			ontext: function (e) {
				let r;
				if ((ee(), E || D)) return;
				let i = S[S.length - 1];
				if (
					(i && ((r = i.tag), (e = void 0 !== i.innerText ? i.innerText : e)),
					"completelyDiscard" !== t.disallowedTagsMode || L(r))
				) {
					if (
						r &&
						L(r) &&
						("discard" === t.disallowedTagsMode || "completelyDiscard" === t.disallowedTagsMode) &&
						"script" === r
					)
						B += e;
					else if (
						r &&
						L(r) &&
						("discard" === t.disallowedTagsMode || "completelyDiscard" === t.disallowedTagsMode) &&
						"style" === r
					)
						B += Q() ? e.replace(/</g, "\\3c ") : e;
					else if (
						r &&
						L(r) &&
						("discard" === t.disallowedTagsMode || "completelyDiscard" === t.disallowedTagsMode) &&
						("textarea" === r || "xmp" === r)
					)
						"xmp" === r ? (B += e.replace(/</g, "&lt;").replace(/>/g, "&gt;")) : (B += er(e, !1));
					else if ("iframe" === r && !L(r) && "discard" === t.disallowedTagsMode && N < 8)
						B += w(e, t, { depth: R, iframeFallbackDepth: N + 1, foreignContent: Q() });
					else if (!V) {
						let i = er(e, !1);
						t.textFilter ? (B += t.textFilter(i, r)) : (B += i);
					}
				} else e = "";
				if (S.length) {
					let t = S[S.length - 1];
					t.text += e;
				}
			},
			onclosetag: function (r, i) {
				if (G) return;
				if (
					(H--,
					t.onCloseTag && t.onCloseTag(r, i),
					ee(),
					I && !D && S[S.length - 1] === I && I.tag === r)
				) {
					let i = er(e.substring(X.startIndex, k), !1);
					((B += t.textFilter ? t.textFilter(i, r) : i), (D = !0));
				}
				if (D) {
					let e = S[S.length - 1];
					if (!e || e.tag !== r) return;
				} else if (E) {
					if (--T) return;
					((E = !1), null !== k && (D = !0));
				}
				let s = S.pop();
				if (!s) return;
				if (s.tag !== r) return void S.push(s);
				(s === I && (I = null),
					(E = !!t.enforceHtmlBoundary && "html" === r),
					C[--R] && ((r = C[R]), delete C[R]));
				let n = A[R];
				if (n) {
					if (
						(delete A[R],
						"discard" === t.disallowedTagsMode || "completelyDiscard" === t.disallowedTagsMode)
					)
						return void s.updateParentNodeText();
					((O = B), (B = ""));
				}
				if (t.exclusiveFilter) {
					let e = t.exclusiveFilter(s);
					if ("excludeTag" === e) {
						(n && ((B = O), (O = "")),
							(B =
								B.substring(0, s.tagPosition) + B.substring(s.tagPosition + s.openingTagLength)));
						return;
					}
					if (e) {
						B = B.substring(0, s.tagPosition);
						return;
					}
				}
				if (
					(s.updateParentNodeMediaChildren(),
					s.updateParentNodeText(),
					-1 !== t.selfClosing.indexOf(r) ||
						(i && !L(r) && ["escape", "recursiveEscape"].indexOf(t.disallowedTagsMode) >= 0))
				) {
					n && ((B = O), (O = ""));
					return;
				}
				((B += "</" + r + ">"), n && ((B = O + er(B)), (O = "")), (V = !1));
			},
		},
		X = new r.Parser(Y, t.parser);
	X.write(e);
	let Z = G;
	if (Z) for (G = !1; S.length;) Y.onclosetag(S[S.length - 1].tag, !0);
	else X.end();
	if (!Z && ("escape" === t.disallowedTagsMode || "recursiveEscape" === t.disallowedTagsMode)) {
		let t = X.endIndex;
		if (null != t && t >= 0 && t < e.length) {
			let r = e.substring(t);
			B += er(r);
		} else (null == t || t < 0) && e.length > 0 && "" === B && (B = er(e));
	}
	return B;
	function K() {
		((B = ""),
			(R = q),
			(S = []),
			(A = {}),
			(C = {}),
			(E = !1),
			(T = 0),
			(k = null),
			(D = !1),
			(I = null));
	}
	function Q() {
		return j || S.some((e) => [e.tag, e.name].some((e) => /^(svg|math)$/i.test(e)));
	}
	function ee() {
		null !== k && X.startIndex >= k && ((k = null), (D = !1), (I = null));
	}
	function et(t, r) {
		let i = RegExp("</" + t + "[\\t\\n\\f\\r />]", "ig");
		i.lastIndex = r;
		let s = i.exec(e);
		return s ? s.index : 1 / 0;
	}
	function er(e, r) {
		if (("string" != typeof e && (e += ""), t.escapeHtml)) {
			let i = t.escapeHtml(e, !!r);
			if ("string" != typeof i) throw TypeError("escapeHtml must return a string");
			return i;
		}
		return (
			t.parser.decodeEntities &&
				((e = e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")),
				r && (e = e.replace(/"/g, "&quot;"))),
			(e = e
				.replace(/&(?![a-zA-Z0-9#]+;)/g, "&amp;")
				.replace(/</g, "&lt;")
				.replace(/>/g, "&gt;")),
			r && (e = e.replace(/"/g, "&quot;")),
			e
		);
	}
	function ei(e, r) {
		return a(r, {
			allowedSchemes: p(t.allowedSchemesByTag, e)
				? t.allowedSchemesByTag[e]
				: t.allowedSchemes || [],
			allowProtocolRelative: t.allowProtocolRelative,
		});
	}
	function es(e) {
		return e
			.toLowerCase()
			.split(":")
			.map((e) => e.trim());
	}
	function en(e) {
		if ((e = e.replace(/^(\w+:)?\s*[\\/]\s*[\\/]/, "$1//")).startsWith("relative:"))
			throw Error("relative: exploit attempt");
		let t = "";
		for (let e = 0; e < 100; e++) t += `/${e}`;
		let r = new URL(e, `https://relative-site.invalid${t}`),
			i = new URL(e, `http://relative-site.invalid${t}`);
		return {
			isRelativeUrl:
				"https://relative-site.invalid" === r.origin && "http://relative-site.invalid" === i.origin,
			url: r,
		};
	}
	function eo(e, t, r) {
		return t
			? (e = e.split(/\s+/))
					.filter(function (e) {
						return (
							-1 !== t.indexOf(e) ||
							r.some(function (t) {
								return t.test(e);
							})
						);
					})
					.join(" ")
			: e;
	}
});
/** @line 145 */
(function (e) {
	let t = String(e),
		r = function (e) {
			return " " === e || "	" === e || "\n" === e || "\f" === e || "\r" === e;
		},
		i = 0,
		s = function () {
			for (; i < t.length && r(t[i]);) i++;
		},
		n = function (e) {
			return (t[e] || "").toLowerCase();
		};
	s();
	let o = i;
	for (; i < t.length && /[0-9.]/.test(t[i]);) i++;
	if (i === o) return !0;
	if (i < t.length) {
		let e = t[i];
		if (";" !== e && "," !== e && !r(e)) return !0;
		(s(), (";" === t[i] || "," === t[i]) && i++, s());
	}
	if (i >= t.length) return !1;
	let a = t.slice(i),
		l = !0;
	if (
		("u" === n(i) &&
			((l = !1),
			"r" === n(i + 1) &&
				"l" === n(i + 2) &&
				((i += 3), s(), "=" === t[i] && (i++, s(), (l = !0)))),
		l)
	) {
		let e = t[i];
		if ((('"' === e || "'" === e) && i++, (a = t.slice(i)), '"' === e || "'" === e)) {
			let t = a.indexOf(e);
			-1 !== t && (a = a.slice(0, t));
		}
	}
	return ei("meta", a);
});
/** @line 161 */
(function Frame(tag, attribs) {
	const that = this;
	this.tag = tag;
	this.attribs = attribs || {};
	this.tagPosition = result.length;
	this.text = "";
	this.openingTagLength = 0;
	this.mediaChildren = [];
	this.updateParentNodeText = function () {
		if (stack.length) {
			const parentFrame = stack[stack.length - 1];
			parentFrame.text += that.text;
		}
	};
	this.updateParentNodeMediaChildren = function () {
		if (stack.length && mediaTags.includes(this.tag)) {
			const parentFrame = stack[stack.length - 1];
			parentFrame.mediaChildren.push(this.tag);
		}
	};
});
/** @line 161 */
(function a(h, w) {
	let A = this;
	((this.tag = h),
		(this.attribs = w || {}),
		(this.tagPosition = u.length),
		(this.text = ""),
		(this.openingTagLength = 0),
		(this.mediaChildren = []),
		(this.updateParentNodeText = function () {
			if (I.length) {
				let C = I[I.length - 1];
				C.text += A.text;
			}
		}),
		(this.updateParentNodeMediaChildren = function () {
			I.length && hc.includes(this.tag) && I[I.length - 1].mediaChildren.push(this.tag);
		}));
});
/** @line 177 */
(function () {
	if (stack.length && mediaTags.includes(this.tag)) {
		const parentFrame = stack[stack.length - 1];
		parentFrame.mediaChildren.push(this.tag);
	}
});
/** @line 248 */
(function (attributes, tag) {
	allowedAttributesMap[tag] = [];
	const globRegex = [];
	attributes.forEach(function (obj) {
		if (typeof obj === "string" && obj.indexOf("*") >= 0) {
			globRegex.push(escapeStringRegexp(obj).replace(/\\\*/g, ".*"));
		} else {
			allowedAttributesMap[tag].push(obj);
		}
	});
	if (globRegex.length) {
		allowedAttributesGlobMap[tag] = new RegExp("^(" + globRegex.join("|") + ")$");
	}
});
/** @line 248 */
(function (h, w) {
	f[w] = [];
	let A = [];
	(h.forEach(function (C) {
		typeof C == "string" && C.indexOf("*") >= 0
			? A.push(Mu(C).replace(/\\\*/g, ".*"))
			: f[w].push(C);
	}),
		A.length && (d[w] = new RegExp("^(" + A.join("|") + ")$")));
});
/** @line 248 */
(function (e, t) {
	$[t] = [];
	let r = [];
	(e.forEach(function (e) {
		"string" == typeof e && e.indexOf("*") >= 0
			? r.push(i(e).replace(/\\\*/g, ".*"))
			: $[t].push(e);
	}),
		r.length && (x[t] = RegExp("^(" + r.join("|") + ")$")));
});
/** @line 251 */
(function (obj) {
	if (typeof obj === "string" && obj.indexOf("*") >= 0) {
		globRegex.push(escapeStringRegexp(obj).replace(/\\\*/g, ".*"));
	} else {
		allowedAttributesMap[tag].push(obj);
	}
});
/** @line 251 */
(function (C) {
	typeof C == "string" && C.indexOf("*") >= 0 ? A.push(Mu(C).replace(/\\\*/g, ".*")) : f[w].push(C);
});
/** @line 251 */
(function (e) {
	"string" == typeof e && e.indexOf("*") >= 0 ? r.push(i(e).replace(/\\\*/g, ".*")) : $[t].push(e);
});
/** @line 266 */
(function (classes, tag) {
	if (allowedAttributesMap) {
		if (!has(allowedAttributesMap, tag)) {
			allowedAttributesMap[tag] = [];
		}
		allowedAttributesMap[tag].push("class");
	}
	allowedClassesMap[tag] = classes;
	if (Array.isArray(classes)) {
		const globRegex = [];
		allowedClassesMap[tag] = [];
		allowedClassesRegexMap[tag] = [];
		classes.forEach(function (obj) {
			if (typeof obj === "string" && obj.indexOf("*") >= 0) {
				globRegex.push(escapeStringRegexp(obj).replace(/\\\*/g, ".*"));
			} else if (obj instanceof RegExp) {
				allowedClassesRegexMap[tag].push(obj);
			} else {
				allowedClassesMap[tag].push(obj);
			}
		});
		if (globRegex.length) {
			allowedClassesGlobMap[tag] = new RegExp("^(" + globRegex.join("|") + ")$");
		}
	}
});
/** @line 266 */
(function (h, w) {
	if ((f && (De(f, w) || (f[w] = []), f[w].push("class")), (D[w] = h), Array.isArray(h))) {
		let A = [];
		((D[w] = []),
			(J[w] = []),
			h.forEach(function (C) {
				typeof C == "string" && C.indexOf("*") >= 0
					? A.push(Mu(C).replace(/\\\*/g, ".*"))
					: C instanceof RegExp
						? J[w].push(C)
						: D[w].push(C);
			}),
			A.length && (B[w] = new RegExp("^(" + A.join("|") + ")$")));
	}
});
/** @line 266 */
(function (e, t) {
	if (($ && (p($, t) || ($[t] = []), $[t].push("class")), (P[t] = e), Array.isArray(e))) {
		let r = [];
		((P[t] = []),
			(z[t] = []),
			e.forEach(function (e) {
				"string" == typeof e && e.indexOf("*") >= 0
					? r.push(i(e).replace(/\\\*/g, ".*"))
					: e instanceof RegExp
						? z[t].push(e)
						: P[t].push(e);
			}),
			r.length && (_[t] = RegExp("^(" + r.join("|") + ")$")));
	}
});
/** @line 281 */
(function (obj) {
	if (typeof obj === "string" && obj.indexOf("*") >= 0) {
		globRegex.push(escapeStringRegexp(obj).replace(/\\\*/g, ".*"));
	} else if (obj instanceof RegExp) {
		allowedClassesRegexMap[tag].push(obj);
	} else {
		allowedClassesMap[tag].push(obj);
	}
});
/** @line 281 */
(function (C) {
	typeof C == "string" && C.indexOf("*") >= 0
		? A.push(Mu(C).replace(/\\\*/g, ".*"))
		: C instanceof RegExp
			? J[w].push(C)
			: D[w].push(C);
});
/** @line 281 */
(function (e) {
	"string" == typeof e && e.indexOf("*") >= 0
		? r.push(i(e).replace(/\\\*/g, ".*"))
		: e instanceof RegExp
			? z[t].push(e)
			: P[t].push(e);
});
/** @line 298 */
(function (transform, tag) {
	let transFun;
	if (typeof transform === "function") {
		transFun = transform;
	} else if (typeof transform === "string") {
		transFun = sanitizeHtml.simpleTransform(transform);
	}
	if (tag === "*") {
		transformTagsAll = transFun;
	} else {
		transformTagsMap[tag] = transFun;
	}
});
/** @line 298 */
(function (h, w) {
	let A;
	(typeof h == "function" ? (A = h) : typeof h == "string" && (A = ot.simpleTransform(h)),
		w === "*" ? (_ = A) : (j[w] = A));
});
/** @line 298 */
(function (e, t) {
	let r;
	("function" == typeof e ? (r = e) : "string" == typeof e && (r = w.simpleTransform(e)),
		"*" === t ? (v = r) : (W[t] = r));
});
/** @line 340 */
(function (name, attribs) {
	if (parserStopped) {
		return;
	}
	if (++parserDepth > MAX_PARSER_DEPTH) {
		parserStopped = true;
		parser.pause();
		return;
	}
	if (options.onOpenTag) {
		options.onOpenTag(name, attribs);
	}
	updateRawTextRegion();
	if (options.enforceHtmlBoundary && name === "html") {
		initializeState();
	}
	if (skipRawText) {
		return;
	}
	if (skipText) {
		skipTextDepth++;
		if (rawTextEnd === null && name.toLowerCase() === "noscript") {
			rawTextEnd = findRawTextEnd("noscript", parser.endIndex + 1);
		}
		return;
	}
	const frame = new Frame(name, attribs);
	stack.push(frame);
	let skip = false;
	const hasText = !!frame.text;
	let transformedTag;
	if (has(transformTagsMap, name)) {
		transformedTag = transformTagsMap[name](name, attribs);
		frame.attribs = attribs = transformedTag.attribs;
		if (transformedTag.text !== void 0) {
			frame.innerText = transformedTag.text;
		}
		if (name !== transformedTag.tagName) {
			frame.name = name = transformedTag.tagName;
			transformMap[depth] = transformedTag.tagName;
		}
	}
	if (transformTagsAll) {
		transformedTag = transformTagsAll(name, attribs);
		frame.attribs = attribs = transformedTag.attribs;
		if (name !== transformedTag.tagName) {
			frame.name = name = transformedTag.tagName;
			transformMap[depth] = transformedTag.tagName;
		}
	}
	const lowerName = (name || "").toLowerCase();
	if (
		!tagAllowed(name) ||
		animatesUrlAttribute(name, attribs) ||
		(options.disallowedTagsMode === "recursiveEscape" && !isEmptyObject(skipMap)) ||
		(options.nestingLimit != null && depth >= options.nestingLimit)
	) {
		skip = true;
		skipMap[depth] = true;
		if (
			options.disallowedTagsMode === "discard" ||
			options.disallowedTagsMode === "completelyDiscard"
		) {
			if (nonTextTagsArray.indexOf(lowerName) !== -1) {
				skipText = true;
				skipTextDepth = 1;
				if (frame.tag.toLowerCase() === "noscript") {
					rawTextEnd = findRawTextEnd("noscript", parser.endIndex + 1);
				}
			}
		} else if (
			options.disallowedTagsMode === "recursiveEscape" &&
			rawTextEnd === null &&
			frame.tag.toLowerCase() === "noscript"
		) {
			rawTextEnd = findRawTextEnd("noscript", parser.endIndex + 1);
			rawTextFrame = frame;
		}
	}
	depth++;
	if (skip) {
		if (
			options.disallowedTagsMode === "discard" ||
			options.disallowedTagsMode === "completelyDiscard"
		) {
			if (frame.innerText && !hasText) {
				const escaped = escapeHtml(frame.innerText);
				if (options.textFilter) {
					result += options.textFilter(escaped, name);
				} else {
					result += escaped;
				}
				addedText = true;
			}
			return;
		}
		tempResult = result;
		result = "";
	}
	result += "<" + name;
	if (lowerName === "script") {
		if (options.allowedScriptHostnames || options.allowedScriptDomains) {
			frame.innerText = "";
		}
	}
	const isBeingEscaped =
		skip &&
		(options.disallowedTagsMode === "escape" || options.disallowedTagsMode === "recursiveEscape");
	const shouldPreserveEscapedAttributes = isBeingEscaped && options.preserveEscapedAttributes;
	if (shouldPreserveEscapedAttributes) {
		each(attribs, function (value, a) {
			result += " " + a + '="' + escapeHtml(value || "", true) + '"';
		});
	} else if (
		!allowedAttributesMap ||
		has(allowedAttributesMap, name) ||
		allowedAttributesMap["*"]
	) {
		each(attribs, function (value, a) {
			if (!VALID_HTML_ATTRIBUTE_NAME.test(a)) {
				delete frame.attribs[a];
				return;
			}
			if (
				value === "" &&
				!options.allowedEmptyAttributes.includes(a) &&
				(options.nonBooleanAttributes.includes(a) || options.nonBooleanAttributes.includes("*"))
			) {
				delete frame.attribs[a];
				return;
			}
			let passedAllowedAttributesMapCheck = false;
			if (
				!allowedAttributesMap ||
				(has(allowedAttributesMap, name) && allowedAttributesMap[name].indexOf(a) !== -1) ||
				(allowedAttributesMap["*"] && allowedAttributesMap["*"].indexOf(a) !== -1) ||
				(has(allowedAttributesGlobMap, name) && allowedAttributesGlobMap[name].test(a)) ||
				(allowedAttributesGlobMap["*"] && allowedAttributesGlobMap["*"].test(a))
			) {
				passedAllowedAttributesMapCheck = true;
			} else if (allowedAttributesMap) {
				const valueRules = []
					.concat(
						(has(allowedAttributesMap, name) && allowedAttributesMap[name]) || [],
						allowedAttributesMap["*"] || [],
					)
					.filter((o) => isPlainObject(o) && o.name && o.name === a);
				if (valueRules.length) {
					passedAllowedAttributesMapCheck = true;
					let allowedValue = "";
					for (const o of valueRules) {
						let newValue = "";
						if (o.multiple === true) {
							const splitStrArray = value.split(" ");
							for (const s of splitStrArray) {
								if (o.values.indexOf(s) !== -1) {
									if (newValue === "") {
										newValue = s;
									} else {
										newValue += " " + s;
									}
								}
							}
						} else if (o.values.indexOf(value) >= 0) {
							newValue = value;
						}
						if (newValue !== "") {
							allowedValue = newValue;
							break;
						}
					}
					value = allowedValue;
				}
			}
			if (passedAllowedAttributesMapCheck) {
				const lowerA = a.toLowerCase();
				if (schemeCheckedAttributes.indexOf(lowerA) !== -1) {
					if (naughtyHref(name, value)) {
						delete frame.attribs[a];
						return;
					}
				}
				if (
					lowerName === "meta" &&
					lowerA === "content" &&
					isRefresh(attribs) &&
					naughtyRefresh(value)
				) {
					delete frame.attribs[a];
					return;
				}
				if (lowerName === "script" && lowerA === "src") {
					let allowed = true;
					try {
						const parsed = parseUrl(value);
						if (options.allowedScriptHostnames || options.allowedScriptDomains) {
							const allowedHostname = (options.allowedScriptHostnames || []).find(
								function (hostname) {
									return hostname === parsed.url.hostname;
								},
							);
							const allowedDomain = (options.allowedScriptDomains || []).find(function (domain) {
								return parsed.url.hostname === domain || parsed.url.hostname.endsWith(`.${domain}`);
							});
							allowed = allowedHostname || allowedDomain;
						}
					} catch (e) {
						allowed = false;
					}
					if (!allowed) {
						delete frame.attribs[a];
						return;
					}
				}
				if (lowerName === "iframe" && lowerA === "src") {
					let allowed = true;
					try {
						const parsed = parseUrl(value);
						if (parsed.isRelativeUrl) {
							allowed = has(options, "allowIframeRelativeUrls")
								? options.allowIframeRelativeUrls
								: !options.allowedIframeHostnames && !options.allowedIframeDomains;
						} else if (options.allowedIframeHostnames || options.allowedIframeDomains) {
							const allowedHostname = (options.allowedIframeHostnames || []).find(
								function (hostname) {
									return hostname === parsed.url.hostname;
								},
							);
							const allowedDomain = (options.allowedIframeDomains || []).find(function (domain) {
								return parsed.url.hostname === domain || parsed.url.hostname.endsWith(`.${domain}`);
							});
							allowed = allowedHostname || allowedDomain;
						}
					} catch (e) {
						allowed = false;
					}
					if (!allowed) {
						delete frame.attribs[a];
						return;
					}
				}
				if (lowerA === "srcset" || lowerA === "imagesrcset") {
					try {
						let parsed = parseSrcset(value);
						parsed.forEach(function (value2) {
							if (naughtyHref(name, value2.url)) {
								value2.evil = true;
							}
						});
						parsed = filter2(parsed, function (v) {
							return !v.evil;
						});
						if (!parsed.length) {
							delete frame.attribs[a];
							return;
						} else {
							value = stringifySrcset(
								filter2(parsed, function (v) {
									return !v.evil;
								}),
							);
							frame.attribs[a] = value;
						}
					} catch (e) {
						delete frame.attribs[a];
						return;
					}
				}
				if (lowerA === "class") {
					const allowedSpecificClasses = allowedClassesMap[name];
					const allowedWildcardClasses = allowedClassesMap["*"];
					const allowedSpecificClassesGlob = allowedClassesGlobMap[name];
					const allowedSpecificClassesRegex = allowedClassesRegexMap[name];
					const allowedWildcardClassesRegex = allowedClassesRegexMap["*"];
					const allowedWildcardClassesGlob = allowedClassesGlobMap["*"];
					const allowedClassesGlobs = [allowedSpecificClassesGlob, allowedWildcardClassesGlob]
						.concat(allowedSpecificClassesRegex, allowedWildcardClassesRegex)
						.filter(function (t) {
							return t;
						});
					if (allowedSpecificClasses && allowedWildcardClasses) {
						value = filterClasses(
							value,
							mergeClasses(allowedSpecificClasses, allowedWildcardClasses),
							allowedClassesGlobs,
						);
					} else {
						value = filterClasses(
							value,
							allowedSpecificClasses || allowedWildcardClasses,
							allowedClassesGlobs,
						);
					}
					if (!value.length) {
						delete frame.attribs[a];
						return;
					}
				}
				if (lowerA === "style") {
					if (options.parseStyleAttributes) {
						try {
							const abstractSyntaxTree = postcssParse(name + " {" + value + "}", { map: false });
							const filteredAST = filterCss(abstractSyntaxTree, options.allowedStyles);
							value = stringifyStyleAttributes(filteredAST);
							if (value.length === 0) {
								delete frame.attribs[a];
								return;
							}
						} catch (e) {
							if (typeof window !== "undefined") {
								logger.warn(
									`Failed to parse "${name} {${value}}". If you are running this in a browser, we recommend disabling style parsing with the parseStyleAttributes option, since it only works in a node environment due to a postcss dependency. More info: https://github.com/apostrophecms/sanitize-html/issues/547`,
								);
							}
							delete frame.attribs[a];
							return;
						}
					} else if (options.allowedStyles) {
						throw new Error(
							"allowedStyles option cannot be used together with parseStyleAttributes: false.",
						);
					}
				}
				result += " " + a;
				if (value && value.length) {
					result += '="' + escapeHtml(value, true) + '"';
				} else if (options.allowedEmptyAttributes.includes(a)) {
					result += '=""';
				}
			} else {
				delete frame.attribs[a];
			}
		});
	}
	if (options.selfClosing.indexOf(name) !== -1) {
		result += " />";
	} else {
		result += ">";
		if (frame.innerText && !hasText) {
			const escaped = escapeHtml(frame.innerText);
			if (options.textFilter) {
				result += options.textFilter(escaped, name);
			} else {
				result += escaped;
			}
			addedText = true;
		}
	}
	if (skip) {
		result = tempResult + escapeHtml(result);
		tempResult = "";
	}
	frame.openingTagLength = result.length - frame.tagPosition;
});
/** @line 340 */
(function (h, w) {
	if ($) return;
	if (++x > Ec) {
		(($ = !0), S.pause());
		return;
	}
	if ((e.onOpenTag && e.onOpenTag(h, w), re(), e.enforceHtmlBoundary && h === "html" && W(), P))
		return;
	if (q) {
		(R++, O === null && h.toLowerCase() === "noscript" && (O = ne("noscript", S.endIndex + 1)));
		return;
	}
	let A = new a(h, w);
	I.push(A);
	let C = !1,
		K = !!A.text,
		se;
	(De(j, h) &&
		((se = j[h](h, w)),
		(A.attribs = w = se.attribs),
		se.text !== void 0 && (A.innerText = se.text),
		h !== se.tagName && ((A.name = h = se.tagName), (X[F] = se.tagName))),
		_ &&
			((se = _(h, w)),
			(A.attribs = w = se.attribs),
			h !== se.tagName && ((A.name = h = se.tagName), (X[F] = se.tagName))));
	let Me = (h || "").toLowerCase();
	if (
		((!c(h) ||
			$e(h, w) ||
			(e.disallowedTagsMode === "recursiveEscape" && !bc(H)) ||
			(e.nestingLimit != null && F >= e.nestingLimit)) &&
			((C = !0),
			(H[F] = !0),
			e.disallowedTagsMode === "discard" || e.disallowedTagsMode === "completelyDiscard"
				? g.indexOf(Me) !== -1 &&
					((q = !0),
					(R = 1),
					A.tag.toLowerCase() === "noscript" && (O = ne("noscript", S.endIndex + 1)))
				: e.disallowedTagsMode === "recursiveEscape" &&
					O === null &&
					A.tag.toLowerCase() === "noscript" &&
					((O = ne("noscript", S.endIndex + 1)), (y = A))),
		F++,
		C)
	) {
		if (e.disallowedTagsMode === "discard" || e.disallowedTagsMode === "completelyDiscard") {
			if (A.innerText && !K) {
				let T = ee(A.innerText);
				(e.textFilter ? (u += e.textFilter(T, h)) : (u += T), (b = !0));
			}
			return;
		}
		((o = u), (u = ""));
	}
	if (
		((u += "<" + h),
		Me === "script" && (e.allowedScriptHostnames || e.allowedScriptDomains) && (A.innerText = ""),
		C &&
		(e.disallowedTagsMode === "escape" || e.disallowedTagsMode === "recursiveEscape") &&
		e.preserveEscapedAttributes
			? at(w, function (T, z) {
					u += " " + z + '="' + ee(T || "", !0) + '"';
				})
			: (!f || De(f, h) || f["*"]) &&
				at(w, function (T, z) {
					if (!yc.test(z)) {
						delete A.attribs[z];
						return;
					}
					if (
						T === "" &&
						!e.allowedEmptyAttributes.includes(z) &&
						(e.nonBooleanAttributes.includes(z) || e.nonBooleanAttributes.includes("*"))
					) {
						delete A.attribs[z];
						return;
					}
					let xr = !1;
					if (
						!f ||
						(De(f, h) && f[h].indexOf(z) !== -1) ||
						(f["*"] && f["*"].indexOf(z) !== -1) ||
						(De(d, h) && d[h].test(z)) ||
						(d["*"] && d["*"].test(z))
					)
						xr = !0;
					else if (f) {
						let Ae = []
							.concat((De(f, h) && f[h]) || [], f["*"] || [])
							.filter((V) => oc(V) && V.name && V.name === z);
						if (Ae.length) {
							xr = !0;
							let V = "";
							for (let Z of Ae) {
								let pe = "";
								if (Z.multiple === !0) {
									let _e = T.split(" ");
									for (let fe of _e)
										Z.values.indexOf(fe) !== -1 && (pe === "" ? (pe = fe) : (pe += " " + fe));
								} else Z.values.indexOf(T) >= 0 && (pe = T);
								if (pe !== "") {
									V = pe;
									break;
								}
							}
							T = V;
						}
					}
					if (xr) {
						let Ae = z.toLowerCase();
						if (p.indexOf(Ae) !== -1 && ye(h, T)) {
							delete A.attribs[z];
							return;
						}
						if (Me === "meta" && Ae === "content" && Ee(w) && Le(T)) {
							delete A.attribs[z];
							return;
						}
						if (Me === "script" && Ae === "src") {
							let V = !0;
							try {
								let Z = ge(T);
								if (e.allowedScriptHostnames || e.allowedScriptDomains) {
									let pe = (e.allowedScriptHostnames || []).find(function (fe) {
											return fe === Z.url.hostname;
										}),
										_e = (e.allowedScriptDomains || []).find(function (fe) {
											return Z.url.hostname === fe || Z.url.hostname.endsWith(`.${fe}`);
										});
									V = pe || _e;
								}
							} catch {
								V = !1;
							}
							if (!V) {
								delete A.attribs[z];
								return;
							}
						}
						if (Me === "iframe" && Ae === "src") {
							let V = !0;
							try {
								let Z = ge(T);
								if (Z.isRelativeUrl)
									V = De(e, "allowIframeRelativeUrls")
										? e.allowIframeRelativeUrls
										: !e.allowedIframeHostnames && !e.allowedIframeDomains;
								else if (e.allowedIframeHostnames || e.allowedIframeDomains) {
									let pe = (e.allowedIframeHostnames || []).find(function (fe) {
											return fe === Z.url.hostname;
										}),
										_e = (e.allowedIframeDomains || []).find(function (fe) {
											return Z.url.hostname === fe || Z.url.hostname.endsWith(`.${fe}`);
										});
									V = pe || _e;
								}
							} catch {
								V = !1;
							}
							if (!V) {
								delete A.attribs[z];
								return;
							}
						}
						if (Ae === "srcset" || Ae === "imagesrcset")
							try {
								let V = lc(T);
								if (
									(V.forEach(function (Z) {
										ye(h, Z.url) && (Z.evil = !0);
									}),
									(V = _u(V, function (Z) {
										return !Z.evil;
									})),
									V.length)
								)
									((T = Dc(
										_u(V, function (Z) {
											return !Z.evil;
										}),
									)),
										(A.attribs[z] = T));
								else {
									delete A.attribs[z];
									return;
								}
							} catch {
								delete A.attribs[z];
								return;
							}
						if (Ae === "class") {
							let V = D[h],
								Z = D["*"],
								pe = B[h],
								_e = J[h],
								fe = J["*"],
								ju = B["*"],
								Ri = [pe, ju].concat(_e, fe).filter(function (Ju) {
									return Ju;
								});
							if ((V && Z ? (T = $i(T, wc(V, Z), Ri)) : (T = $i(T, V || Z, Ri)), !T.length)) {
								delete A.attribs[z];
								return;
							}
						}
						if (Ae === "style") {
							if (e.parseStyleAttributes)
								try {
									let V = cc(h + " {" + T + "}", { map: !1 }),
										Z = Oe(V, e.allowedStyles);
									if (((T = ze(Z)), T.length === 0)) {
										delete A.attribs[z];
										return;
									}
								} catch {
									(typeof window < "u" &&
										l.warn(
											`Failed to parse "${h} {${T}}". If you are running this in a browser, we recommend disabling style parsing with the parseStyleAttributes option, since it only works in a node environment due to a postcss dependency. More info: https://github.com/apostrophecms/sanitize-html/issues/547`,
										),
										delete A.attribs[z]);
									return;
								}
							else if (e.allowedStyles)
								throw new Error(
									"allowedStyles option cannot be used together with parseStyleAttributes: false.",
								);
						}
						((u += " " + z),
							T && T.length
								? (u += '="' + ee(T, !0) + '"')
								: e.allowedEmptyAttributes.includes(z) && (u += '=""'));
					} else delete A.attribs[z];
				}),
		e.selfClosing.indexOf(h) !== -1)
	)
		u += " />";
	else if (((u += ">"), A.innerText && !K)) {
		let T = ee(A.innerText);
		(e.textFilter ? (u += e.textFilter(T, h)) : (u += T), (b = !0));
	}
	(C && ((u = o + ee(u)), (o = "")), (A.openingTagLength = u.length - A.tagPosition));
});
/** @line 340 */
(function (e, r) {
	var i, a;
	let l;
	if (G) return;
	if (++H > 1e3) {
		((G = !0), X.pause());
		return;
	}
	if ((t.onOpenTag && t.onOpenTag(e, r), ee(), t.enforceHtmlBoundary && "html" === e && K(), D))
		return;
	if (E) {
		(T++, null === k && "noscript" === e.toLowerCase() && (k = et("noscript", X.endIndex + 1)));
		return;
	}
	let u = new M(e, r);
	S.push(u);
	let d = !1,
		w = !!u.text;
	(p(W, e) &&
		((u.attribs = r = (l = W[e](e, r)).attribs),
		void 0 !== l.text && (u.innerText = l.text),
		e !== l.tagName && ((u.name = e = l.tagName), (C[R] = l.tagName))),
		v &&
			((u.attribs = r = (l = v(e, r)).attribs),
			e !== l.tagName && ((u.name = e = l.tagName), (C[R] = l.tagName))));
	let b = (e || "").toLowerCase();
	if (
		((!L(e) ||
			((i = e),
			(a = r),
			es(i).some((e) => c.includes(e)) &&
				Object.keys(a || {}).some(function (e) {
					if (!es(e).includes("attributename")) return !1;
					let t = (a[e] || "").trim().toLowerCase();
					return U.includes(t) || es(t).some((e) => h.includes(e) || U.includes(e));
				})) ||
			("recursiveEscape" === t.disallowedTagsMode &&
				!(function (e) {
					for (let t in e) if (p(e, t)) return !1;
					return !0;
				})(A)) ||
			(null != t.nestingLimit && R >= t.nestingLimit)) &&
			((d = !0),
			(A[R] = !0),
			"discard" === t.disallowedTagsMode || "completelyDiscard" === t.disallowedTagsMode
				? -1 !== J.indexOf(b) &&
					((E = !0),
					(T = 1),
					"noscript" === u.tag.toLowerCase() && (k = et("noscript", X.endIndex + 1)))
				: "recursiveEscape" === t.disallowedTagsMode &&
					null === k &&
					"noscript" === u.tag.toLowerCase() &&
					((k = et("noscript", X.endIndex + 1)), (I = u))),
		R++,
		d)
	) {
		if ("discard" === t.disallowedTagsMode || "completelyDiscard" === t.disallowedTagsMode) {
			if (u.innerText && !w) {
				let r = er(u.innerText);
				(t.textFilter ? (B += t.textFilter(r, e)) : (B += r), (V = !0));
			}
			return;
		}
		((O = B), (B = ""));
	}
	if (
		((B += "<" + e),
		"script" === b && (t.allowedScriptHostnames || t.allowedScriptDomains) && (u.innerText = ""),
		d &&
		("escape" === t.disallowedTagsMode || "recursiveEscape" === t.disallowedTagsMode) &&
		t.preserveEscapedAttributes
			? f(r, function (e, t) {
					B += " " + t + '="' + er(e || "", !0) + '"';
				})
			: (!$ || p($, e) || $["*"]) &&
				f(r, function (i, a) {
					if (
						!g.test(a) ||
						("" === i &&
							!t.allowedEmptyAttributes.includes(a) &&
							(t.nonBooleanAttributes.includes(a) || t.nonBooleanAttributes.includes("*")))
					)
						return void delete u.attribs[a];
					let l = !1;
					if (
						!$ ||
						(p($, e) && -1 !== $[e].indexOf(a)) ||
						($["*"] && -1 !== $["*"].indexOf(a)) ||
						(p(x, e) && x[e].test(a)) ||
						(x["*"] && x["*"].test(a))
					)
						l = !0;
					else if ($) {
						let t = []
							.concat((p($, e) && $[e]) || [], $["*"] || [])
							.filter((e) => s(e) && e.name && e.name === a);
						if (t.length) {
							l = !0;
							let e = "";
							for (let r of t) {
								let t = "";
								if (!0 === r.multiple)
									for (let e of i.split(" "))
										-1 !== r.values.indexOf(e) && ("" === t ? (t = e) : (t += " " + e));
								else r.values.indexOf(i) >= 0 && (t = i);
								if ("" !== t) {
									e = t;
									break;
								}
							}
							i = e;
						}
					}
					if (l) {
						var c;
						let s = a.toLowerCase();
						if (
							(-1 !== U.indexOf(s) && ei(e, i)) ||
							("meta" === b &&
								"content" === s &&
								Object.keys((c = r)).some(function (e) {
									return (
										"http-equiv" === e.toLowerCase() &&
										"refresh" === String(c[e]).trim().toLowerCase()
									);
								}) &&
								(function (e) {
									let t = String(e),
										r = function (e) {
											return " " === e || "	" === e || "\n" === e || "\f" === e || "\r" === e;
										},
										i = 0,
										s = function () {
											for (; i < t.length && r(t[i]);) i++;
										},
										n = function (e) {
											return (t[e] || "").toLowerCase();
										};
									s();
									let o = i;
									for (; i < t.length && /[0-9.]/.test(t[i]);) i++;
									if (i === o) return !0;
									if (i < t.length) {
										let e = t[i];
										if (";" !== e && "," !== e && !r(e)) return !0;
										(s(), (";" === t[i] || "," === t[i]) && i++, s());
									}
									if (i >= t.length) return !1;
									let a = t.slice(i),
										l = !0;
									if (
										("u" === n(i) &&
											((l = !1),
											"r" === n(i + 1) &&
												"l" === n(i + 2) &&
												((i += 3), s(), "=" === t[i] && (i++, s(), (l = !0)))),
										l)
									) {
										let e = t[i];
										if (
											(('"' === e || "'" === e) && i++, (a = t.slice(i)), '"' === e || "'" === e)
										) {
											let t = a.indexOf(e);
											-1 !== t && (a = a.slice(0, t));
										}
									}
									return ei("meta", a);
								})(i))
						)
							return void delete u.attribs[a];
						if ("script" === b && "src" === s) {
							let e = !0;
							try {
								let r = en(i);
								if (t.allowedScriptHostnames || t.allowedScriptDomains) {
									let i = (t.allowedScriptHostnames || []).find(function (e) {
											return e === r.url.hostname;
										}),
										s = (t.allowedScriptDomains || []).find(function (e) {
											return r.url.hostname === e || r.url.hostname.endsWith(`.${e}`);
										});
									e = i || s;
								}
							} catch (t) {
								e = !1;
							}
							if (!e) return void delete u.attribs[a];
						}
						if ("iframe" === b && "src" === s) {
							let e = !0;
							try {
								let r = en(i);
								if (r.isRelativeUrl)
									e = p(t, "allowIframeRelativeUrls")
										? t.allowIframeRelativeUrls
										: !t.allowedIframeHostnames && !t.allowedIframeDomains;
								else if (t.allowedIframeHostnames || t.allowedIframeDomains) {
									let i = (t.allowedIframeHostnames || []).find(function (e) {
											return e === r.url.hostname;
										}),
										s = (t.allowedIframeDomains || []).find(function (e) {
											return r.url.hostname === e || r.url.hostname.endsWith(`.${e}`);
										});
									e = i || s;
								}
							} catch (t) {
								e = !1;
							}
							if (!e) return void delete u.attribs[a];
						}
						if ("srcset" === s || "imagesrcset" === s)
							try {
								let t = n(i);
								if (
									(t.forEach(function (t) {
										ei(e, t.url) && (t.evil = !0);
									}),
									!(t = m(t, function (e) {
										return !e.evil;
									})).length)
								)
									return void delete u.attribs[a];
								((i = m(t, function (e) {
									return !e.evil;
								})
									.map(function (e) {
										if (!e.url) throw Error("URL missing");
										return (
											e.url +
											(e.w ? ` ${e.w}w` : "") +
											(e.h ? ` ${e.h}h` : "") +
											(e.d ? ` ${e.d}x` : "")
										);
									})
									.join(", ")),
									(u.attribs[a] = i));
							} catch (e) {
								delete u.attribs[a];
								return;
							}
						if ("class" === s) {
							let t = P[e],
								r = P["*"],
								s = _[e],
								n = z[e],
								o = z["*"],
								l = [s, _["*"]].concat(n, o).filter(function (e) {
									return e;
								});
							if (t && r) i = eo(i, Array.isArray(t) && Array.isArray(r) ? t.concat(r) : r, l);
							else i = eo(i, t || r, l);
							if (!i.length) return void delete u.attribs[a];
						}
						if ("style" === s) {
							if (t.parseStyleAttributes)
								try {
									let r = o(e + " {" + i + "}", { map: !1 });
									if (
										((i = (function (e, t) {
											var r;
											let i;
											if (!t) return e;
											let s = e.nodes[0];
											return (
												(i =
													t[s.selector] && t["*"]
														? (function (e, t) {
																let r = Object.create(null);
																for (let i of [e, t])
																	for (let e of Object.keys(i))
																		r[e] = p(r, e) ? r[e].concat(i[e]) : i[e];
																return r;
															})(t[s.selector], t["*"])
														: t[s.selector] || t["*"]) &&
													(e.nodes[0].nodes = s.nodes.reduce(
														((r = i),
														function (e, t) {
															return (
																p(r, t.prop) &&
																	r[t.prop].some(function (e) {
																		return e.test(t.value);
																	}) &&
																	e.push(t),
																e
															);
														}),
														[],
													)),
												e
											);
										})(r, t.allowedStyles)
											.nodes[0].nodes.reduce(function (e, t) {
												return (
													e.push(`${t.prop}:${t.value}${t.important ? " !important" : ""}`), e
												);
											}, [])
											.join(";")),
										0 === i.length)
									)
										return void delete u.attribs[a];
								} catch (t) {
									("u" > typeof window &&
										F.warn(
											`Failed to parse "${e} {${i}}". If you are running this in a browser, we recommend disabling style parsing with the parseStyleAttributes option, since it only works in a node environment due to a postcss dependency. More info: https://github.com/apostrophecms/sanitize-html/issues/547`,
										),
										delete u.attribs[a]);
									return;
								}
							else if (t.allowedStyles)
								throw Error(
									"allowedStyles option cannot be used together with parseStyleAttributes: false.",
								);
						}
						((B += " " + a),
							i && i.length
								? (B += '="' + er(i, !0) + '"')
								: t.allowedEmptyAttributes.includes(a) && (B += '=""'));
					} else delete u.attribs[a];
				}),
		-1 !== t.selfClosing.indexOf(e))
	)
		B += " />";
	else if (((B += ">"), u.innerText && !w)) {
		let r = er(u.innerText);
		(t.textFilter ? (B += t.textFilter(r, e)) : (B += r), (V = !0));
	}
	(d && ((B = O + er(B)), (O = "")), (u.openingTagLength = B.length - u.tagPosition));
});
/** @line 459 */
(function (value, a) {
	if (!VALID_HTML_ATTRIBUTE_NAME.test(a)) {
		delete frame.attribs[a];
		return;
	}
	if (
		value === "" &&
		!options.allowedEmptyAttributes.includes(a) &&
		(options.nonBooleanAttributes.includes(a) || options.nonBooleanAttributes.includes("*"))
	) {
		delete frame.attribs[a];
		return;
	}
	let passedAllowedAttributesMapCheck = false;
	if (
		!allowedAttributesMap ||
		(has(allowedAttributesMap, name) && allowedAttributesMap[name].indexOf(a) !== -1) ||
		(allowedAttributesMap["*"] && allowedAttributesMap["*"].indexOf(a) !== -1) ||
		(has(allowedAttributesGlobMap, name) && allowedAttributesGlobMap[name].test(a)) ||
		(allowedAttributesGlobMap["*"] && allowedAttributesGlobMap["*"].test(a))
	) {
		passedAllowedAttributesMapCheck = true;
	} else if (allowedAttributesMap) {
		const valueRules = []
			.concat(
				(has(allowedAttributesMap, name) && allowedAttributesMap[name]) || [],
				allowedAttributesMap["*"] || [],
			)
			.filter((o) => isPlainObject(o) && o.name && o.name === a);
		if (valueRules.length) {
			passedAllowedAttributesMapCheck = true;
			let allowedValue = "";
			for (const o of valueRules) {
				let newValue = "";
				if (o.multiple === true) {
					const splitStrArray = value.split(" ");
					for (const s of splitStrArray) {
						if (o.values.indexOf(s) !== -1) {
							if (newValue === "") {
								newValue = s;
							} else {
								newValue += " " + s;
							}
						}
					}
				} else if (o.values.indexOf(value) >= 0) {
					newValue = value;
				}
				if (newValue !== "") {
					allowedValue = newValue;
					break;
				}
			}
			value = allowedValue;
		}
	}
	if (passedAllowedAttributesMapCheck) {
		const lowerA = a.toLowerCase();
		if (schemeCheckedAttributes.indexOf(lowerA) !== -1) {
			if (naughtyHref(name, value)) {
				delete frame.attribs[a];
				return;
			}
		}
		if (
			lowerName === "meta" &&
			lowerA === "content" &&
			isRefresh(attribs) &&
			naughtyRefresh(value)
		) {
			delete frame.attribs[a];
			return;
		}
		if (lowerName === "script" && lowerA === "src") {
			let allowed = true;
			try {
				const parsed = parseUrl(value);
				if (options.allowedScriptHostnames || options.allowedScriptDomains) {
					const allowedHostname = (options.allowedScriptHostnames || []).find(function (hostname) {
						return hostname === parsed.url.hostname;
					});
					const allowedDomain = (options.allowedScriptDomains || []).find(function (domain) {
						return parsed.url.hostname === domain || parsed.url.hostname.endsWith(`.${domain}`);
					});
					allowed = allowedHostname || allowedDomain;
				}
			} catch (e) {
				allowed = false;
			}
			if (!allowed) {
				delete frame.attribs[a];
				return;
			}
		}
		if (lowerName === "iframe" && lowerA === "src") {
			let allowed = true;
			try {
				const parsed = parseUrl(value);
				if (parsed.isRelativeUrl) {
					allowed = has(options, "allowIframeRelativeUrls")
						? options.allowIframeRelativeUrls
						: !options.allowedIframeHostnames && !options.allowedIframeDomains;
				} else if (options.allowedIframeHostnames || options.allowedIframeDomains) {
					const allowedHostname = (options.allowedIframeHostnames || []).find(function (hostname) {
						return hostname === parsed.url.hostname;
					});
					const allowedDomain = (options.allowedIframeDomains || []).find(function (domain) {
						return parsed.url.hostname === domain || parsed.url.hostname.endsWith(`.${domain}`);
					});
					allowed = allowedHostname || allowedDomain;
				}
			} catch (e) {
				allowed = false;
			}
			if (!allowed) {
				delete frame.attribs[a];
				return;
			}
		}
		if (lowerA === "srcset" || lowerA === "imagesrcset") {
			try {
				let parsed = parseSrcset(value);
				parsed.forEach(function (value2) {
					if (naughtyHref(name, value2.url)) {
						value2.evil = true;
					}
				});
				parsed = filter2(parsed, function (v) {
					return !v.evil;
				});
				if (!parsed.length) {
					delete frame.attribs[a];
					return;
				} else {
					value = stringifySrcset(
						filter2(parsed, function (v) {
							return !v.evil;
						}),
					);
					frame.attribs[a] = value;
				}
			} catch (e) {
				delete frame.attribs[a];
				return;
			}
		}
		if (lowerA === "class") {
			const allowedSpecificClasses = allowedClassesMap[name];
			const allowedWildcardClasses = allowedClassesMap["*"];
			const allowedSpecificClassesGlob = allowedClassesGlobMap[name];
			const allowedSpecificClassesRegex = allowedClassesRegexMap[name];
			const allowedWildcardClassesRegex = allowedClassesRegexMap["*"];
			const allowedWildcardClassesGlob = allowedClassesGlobMap["*"];
			const allowedClassesGlobs = [allowedSpecificClassesGlob, allowedWildcardClassesGlob]
				.concat(allowedSpecificClassesRegex, allowedWildcardClassesRegex)
				.filter(function (t) {
					return t;
				});
			if (allowedSpecificClasses && allowedWildcardClasses) {
				value = filterClasses(
					value,
					mergeClasses(allowedSpecificClasses, allowedWildcardClasses),
					allowedClassesGlobs,
				);
			} else {
				value = filterClasses(
					value,
					allowedSpecificClasses || allowedWildcardClasses,
					allowedClassesGlobs,
				);
			}
			if (!value.length) {
				delete frame.attribs[a];
				return;
			}
		}
		if (lowerA === "style") {
			if (options.parseStyleAttributes) {
				try {
					const abstractSyntaxTree = postcssParse(name + " {" + value + "}", { map: false });
					const filteredAST = filterCss(abstractSyntaxTree, options.allowedStyles);
					value = stringifyStyleAttributes(filteredAST);
					if (value.length === 0) {
						delete frame.attribs[a];
						return;
					}
				} catch (e) {
					if (typeof window !== "undefined") {
						logger.warn(
							`Failed to parse "${name} {${value}}". If you are running this in a browser, we recommend disabling style parsing with the parseStyleAttributes option, since it only works in a node environment due to a postcss dependency. More info: https://github.com/apostrophecms/sanitize-html/issues/547`,
						);
					}
					delete frame.attribs[a];
					return;
				}
			} else if (options.allowedStyles) {
				throw new Error(
					"allowedStyles option cannot be used together with parseStyleAttributes: false.",
				);
			}
		}
		result += " " + a;
		if (value && value.length) {
			result += '="' + escapeHtml(value, true) + '"';
		} else if (options.allowedEmptyAttributes.includes(a)) {
			result += '=""';
		}
	} else {
		delete frame.attribs[a];
	}
});
/** @line 459 */
(function (T, z) {
	if (!yc.test(z)) {
		delete A.attribs[z];
		return;
	}
	if (
		T === "" &&
		!e.allowedEmptyAttributes.includes(z) &&
		(e.nonBooleanAttributes.includes(z) || e.nonBooleanAttributes.includes("*"))
	) {
		delete A.attribs[z];
		return;
	}
	let xr = !1;
	if (
		!f ||
		(De(f, h) && f[h].indexOf(z) !== -1) ||
		(f["*"] && f["*"].indexOf(z) !== -1) ||
		(De(d, h) && d[h].test(z)) ||
		(d["*"] && d["*"].test(z))
	)
		xr = !0;
	else if (f) {
		let Ae = []
			.concat((De(f, h) && f[h]) || [], f["*"] || [])
			.filter((V) => oc(V) && V.name && V.name === z);
		if (Ae.length) {
			xr = !0;
			let V = "";
			for (let Z of Ae) {
				let pe = "";
				if (Z.multiple === !0) {
					let _e = T.split(" ");
					for (let fe of _e)
						Z.values.indexOf(fe) !== -1 && (pe === "" ? (pe = fe) : (pe += " " + fe));
				} else Z.values.indexOf(T) >= 0 && (pe = T);
				if (pe !== "") {
					V = pe;
					break;
				}
			}
			T = V;
		}
	}
	if (xr) {
		let Ae = z.toLowerCase();
		if (p.indexOf(Ae) !== -1 && ye(h, T)) {
			delete A.attribs[z];
			return;
		}
		if (Me === "meta" && Ae === "content" && Ee(w) && Le(T)) {
			delete A.attribs[z];
			return;
		}
		if (Me === "script" && Ae === "src") {
			let V = !0;
			try {
				let Z = ge(T);
				if (e.allowedScriptHostnames || e.allowedScriptDomains) {
					let pe = (e.allowedScriptHostnames || []).find(function (fe) {
							return fe === Z.url.hostname;
						}),
						_e = (e.allowedScriptDomains || []).find(function (fe) {
							return Z.url.hostname === fe || Z.url.hostname.endsWith(`.${fe}`);
						});
					V = pe || _e;
				}
			} catch {
				V = !1;
			}
			if (!V) {
				delete A.attribs[z];
				return;
			}
		}
		if (Me === "iframe" && Ae === "src") {
			let V = !0;
			try {
				let Z = ge(T);
				if (Z.isRelativeUrl)
					V = De(e, "allowIframeRelativeUrls")
						? e.allowIframeRelativeUrls
						: !e.allowedIframeHostnames && !e.allowedIframeDomains;
				else if (e.allowedIframeHostnames || e.allowedIframeDomains) {
					let pe = (e.allowedIframeHostnames || []).find(function (fe) {
							return fe === Z.url.hostname;
						}),
						_e = (e.allowedIframeDomains || []).find(function (fe) {
							return Z.url.hostname === fe || Z.url.hostname.endsWith(`.${fe}`);
						});
					V = pe || _e;
				}
			} catch {
				V = !1;
			}
			if (!V) {
				delete A.attribs[z];
				return;
			}
		}
		if (Ae === "srcset" || Ae === "imagesrcset")
			try {
				let V = lc(T);
				if (
					(V.forEach(function (Z) {
						ye(h, Z.url) && (Z.evil = !0);
					}),
					(V = _u(V, function (Z) {
						return !Z.evil;
					})),
					V.length)
				)
					((T = Dc(
						_u(V, function (Z) {
							return !Z.evil;
						}),
					)),
						(A.attribs[z] = T));
				else {
					delete A.attribs[z];
					return;
				}
			} catch {
				delete A.attribs[z];
				return;
			}
		if (Ae === "class") {
			let V = D[h],
				Z = D["*"],
				pe = B[h],
				_e = J[h],
				fe = J["*"],
				ju = B["*"],
				Ri = [pe, ju].concat(_e, fe).filter(function (Ju) {
					return Ju;
				});
			if ((V && Z ? (T = $i(T, wc(V, Z), Ri)) : (T = $i(T, V || Z, Ri)), !T.length)) {
				delete A.attribs[z];
				return;
			}
		}
		if (Ae === "style") {
			if (e.parseStyleAttributes)
				try {
					let V = cc(h + " {" + T + "}", { map: !1 }),
						Z = Oe(V, e.allowedStyles);
					if (((T = ze(Z)), T.length === 0)) {
						delete A.attribs[z];
						return;
					}
				} catch {
					(typeof window < "u" &&
						l.warn(
							`Failed to parse "${h} {${T}}". If you are running this in a browser, we recommend disabling style parsing with the parseStyleAttributes option, since it only works in a node environment due to a postcss dependency. More info: https://github.com/apostrophecms/sanitize-html/issues/547`,
						),
						delete A.attribs[z]);
					return;
				}
			else if (e.allowedStyles)
				throw new Error(
					"allowedStyles option cannot be used together with parseStyleAttributes: false.",
				);
		}
		((u += " " + z),
			T && T.length
				? (u += '="' + ee(T, !0) + '"')
				: e.allowedEmptyAttributes.includes(z) && (u += '=""'));
	} else delete A.attribs[z];
});
/** @line 459 */
(function (i, a) {
	if (
		!g.test(a) ||
		("" === i &&
			!t.allowedEmptyAttributes.includes(a) &&
			(t.nonBooleanAttributes.includes(a) || t.nonBooleanAttributes.includes("*")))
	)
		return void delete u.attribs[a];
	let l = !1;
	if (
		!$ ||
		(p($, e) && -1 !== $[e].indexOf(a)) ||
		($["*"] && -1 !== $["*"].indexOf(a)) ||
		(p(x, e) && x[e].test(a)) ||
		(x["*"] && x["*"].test(a))
	)
		l = !0;
	else if ($) {
		let t = []
			.concat((p($, e) && $[e]) || [], $["*"] || [])
			.filter((e) => s(e) && e.name && e.name === a);
		if (t.length) {
			l = !0;
			let e = "";
			for (let r of t) {
				let t = "";
				if (!0 === r.multiple)
					for (let e of i.split(" "))
						-1 !== r.values.indexOf(e) && ("" === t ? (t = e) : (t += " " + e));
				else r.values.indexOf(i) >= 0 && (t = i);
				if ("" !== t) {
					e = t;
					break;
				}
			}
			i = e;
		}
	}
	if (l) {
		var c;
		let s = a.toLowerCase();
		if (
			(-1 !== U.indexOf(s) && ei(e, i)) ||
			("meta" === b &&
				"content" === s &&
				Object.keys((c = r)).some(function (e) {
					return (
						"http-equiv" === e.toLowerCase() && "refresh" === String(c[e]).trim().toLowerCase()
					);
				}) &&
				(function (e) {
					let t = String(e),
						r = function (e) {
							return " " === e || "	" === e || "\n" === e || "\f" === e || "\r" === e;
						},
						i = 0,
						s = function () {
							for (; i < t.length && r(t[i]);) i++;
						},
						n = function (e) {
							return (t[e] || "").toLowerCase();
						};
					s();
					let o = i;
					for (; i < t.length && /[0-9.]/.test(t[i]);) i++;
					if (i === o) return !0;
					if (i < t.length) {
						let e = t[i];
						if (";" !== e && "," !== e && !r(e)) return !0;
						(s(), (";" === t[i] || "," === t[i]) && i++, s());
					}
					if (i >= t.length) return !1;
					let a = t.slice(i),
						l = !0;
					if (
						("u" === n(i) &&
							((l = !1),
							"r" === n(i + 1) &&
								"l" === n(i + 2) &&
								((i += 3), s(), "=" === t[i] && (i++, s(), (l = !0)))),
						l)
					) {
						let e = t[i];
						if ((('"' === e || "'" === e) && i++, (a = t.slice(i)), '"' === e || "'" === e)) {
							let t = a.indexOf(e);
							-1 !== t && (a = a.slice(0, t));
						}
					}
					return ei("meta", a);
				})(i))
		)
			return void delete u.attribs[a];
		if ("script" === b && "src" === s) {
			let e = !0;
			try {
				let r = en(i);
				if (t.allowedScriptHostnames || t.allowedScriptDomains) {
					let i = (t.allowedScriptHostnames || []).find(function (e) {
							return e === r.url.hostname;
						}),
						s = (t.allowedScriptDomains || []).find(function (e) {
							return r.url.hostname === e || r.url.hostname.endsWith(`.${e}`);
						});
					e = i || s;
				}
			} catch (t) {
				e = !1;
			}
			if (!e) return void delete u.attribs[a];
		}
		if ("iframe" === b && "src" === s) {
			let e = !0;
			try {
				let r = en(i);
				if (r.isRelativeUrl)
					e = p(t, "allowIframeRelativeUrls")
						? t.allowIframeRelativeUrls
						: !t.allowedIframeHostnames && !t.allowedIframeDomains;
				else if (t.allowedIframeHostnames || t.allowedIframeDomains) {
					let i = (t.allowedIframeHostnames || []).find(function (e) {
							return e === r.url.hostname;
						}),
						s = (t.allowedIframeDomains || []).find(function (e) {
							return r.url.hostname === e || r.url.hostname.endsWith(`.${e}`);
						});
					e = i || s;
				}
			} catch (t) {
				e = !1;
			}
			if (!e) return void delete u.attribs[a];
		}
		if ("srcset" === s || "imagesrcset" === s)
			try {
				let t = n(i);
				if (
					(t.forEach(function (t) {
						ei(e, t.url) && (t.evil = !0);
					}),
					!(t = m(t, function (e) {
						return !e.evil;
					})).length)
				)
					return void delete u.attribs[a];
				((i = m(t, function (e) {
					return !e.evil;
				})
					.map(function (e) {
						if (!e.url) throw Error("URL missing");
						return (
							e.url + (e.w ? ` ${e.w}w` : "") + (e.h ? ` ${e.h}h` : "") + (e.d ? ` ${e.d}x` : "")
						);
					})
					.join(", ")),
					(u.attribs[a] = i));
			} catch (e) {
				delete u.attribs[a];
				return;
			}
		if ("class" === s) {
			let t = P[e],
				r = P["*"],
				s = _[e],
				n = z[e],
				o = z["*"],
				l = [s, _["*"]].concat(n, o).filter(function (e) {
					return e;
				});
			if (t && r) i = eo(i, Array.isArray(t) && Array.isArray(r) ? t.concat(r) : r, l);
			else i = eo(i, t || r, l);
			if (!i.length) return void delete u.attribs[a];
		}
		if ("style" === s) {
			if (t.parseStyleAttributes)
				try {
					let r = o(e + " {" + i + "}", { map: !1 });
					if (
						((i = (function (e, t) {
							var r;
							let i;
							if (!t) return e;
							let s = e.nodes[0];
							return (
								(i =
									t[s.selector] && t["*"]
										? (function (e, t) {
												let r = Object.create(null);
												for (let i of [e, t])
													for (let e of Object.keys(i)) r[e] = p(r, e) ? r[e].concat(i[e]) : i[e];
												return r;
											})(t[s.selector], t["*"])
										: t[s.selector] || t["*"]) &&
									(e.nodes[0].nodes = s.nodes.reduce(
										((r = i),
										function (e, t) {
											return (
												p(r, t.prop) &&
													r[t.prop].some(function (e) {
														return e.test(t.value);
													}) &&
													e.push(t),
												e
											);
										}),
										[],
									)),
								e
							);
						})(r, t.allowedStyles)
							.nodes[0].nodes.reduce(function (e, t) {
								return (e.push(`${t.prop}:${t.value}${t.important ? " !important" : ""}`), e);
							}, [])
							.join(";")),
						0 === i.length)
					)
						return void delete u.attribs[a];
				} catch (t) {
					("u" > typeof window &&
						F.warn(
							`Failed to parse "${e} {${i}}". If you are running this in a browser, we recommend disabling style parsing with the parseStyleAttributes option, since it only works in a node environment due to a postcss dependency. More info: https://github.com/apostrophecms/sanitize-html/issues/547`,
						),
						delete u.attribs[a]);
					return;
				}
			else if (t.allowedStyles)
				throw Error(
					"allowedStyles option cannot be used together with parseStyleAttributes: false.",
				);
		}
		((B += " " + a),
			i && i.length
				? (B += '="' + er(i, !0) + '"')
				: t.allowedEmptyAttributes.includes(a) && (B += '=""'));
	} else delete u.attribs[a];
});
/** @line 728 */
(function (text) {
	updateRawTextRegion();
	if (skipText || skipRawText) {
		return;
	}
	const lastFrame = stack[stack.length - 1];
	let tag;
	if (lastFrame) {
		tag = lastFrame.tag;
		text = lastFrame.innerText !== void 0 ? lastFrame.innerText : text;
	}
	if (options.disallowedTagsMode === "completelyDiscard" && !tagAllowed(tag)) {
		text = "";
	} else if (
		tag &&
		tagAllowed(tag) &&
		(options.disallowedTagsMode === "discard" ||
			options.disallowedTagsMode === "completelyDiscard") &&
		tag === "script"
	) {
		result += text;
	} else if (
		tag &&
		tagAllowed(tag) &&
		(options.disallowedTagsMode === "discard" ||
			options.disallowedTagsMode === "completelyDiscard") &&
		tag === "style"
	) {
		result += inForeignContent() ? text.replace(/</g, "\\3c ") : text;
	} else if (
		tag &&
		tagAllowed(tag) &&
		(options.disallowedTagsMode === "discard" ||
			options.disallowedTagsMode === "completelyDiscard") &&
		(tag === "textarea" || tag === "xmp")
	) {
		if (tag === "xmp") {
			result += text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
		} else {
			result += escapeHtml(text, false);
		}
	} else if (
		// htmlparser2 treats <iframe> as a raw-text element, so markup inside
		// (including after an unclosed <iframe>) arrives as a single text node.
		// When the iframe is discarded, re-sanitize that fallback markup as HTML
		// instead of escaping it as plain text (issue #5550).
		// The nested call continues from the current depth so that
		// `nestingLimit` applies to the whole output.
		tag === "iframe" &&
		!tagAllowed(tag) &&
		options.disallowedTagsMode === "discard" &&
		iframeFallbackDepth < MAX_IFRAME_FALLBACK_DEPTH
	) {
		result += sanitizeHtml(text, options, {
			depth,
			iframeFallbackDepth: iframeFallbackDepth + 1,
			foreignContent: inForeignContent(),
		});
	} else if (!addedText) {
		const escaped = escapeHtml(text, false);
		if (options.textFilter) {
			result += options.textFilter(escaped, tag);
		} else {
			result += escaped;
		}
	}
	if (stack.length) {
		const frame = stack[stack.length - 1];
		frame.text += text;
	}
});
/** @line 728 */
(function (h) {
	if ((re(), q || P)) return;
	let w = I[I.length - 1],
		A;
	if (
		(w && ((A = w.tag), (h = w.innerText !== void 0 ? w.innerText : h)),
		e.disallowedTagsMode === "completelyDiscard" && !c(A))
	)
		h = "";
	else if (
		A &&
		c(A) &&
		(e.disallowedTagsMode === "discard" || e.disallowedTagsMode === "completelyDiscard") &&
		A === "script"
	)
		u += h;
	else if (
		A &&
		c(A) &&
		(e.disallowedTagsMode === "discard" || e.disallowedTagsMode === "completelyDiscard") &&
		A === "style"
	)
		u += Q() ? h.replace(/</g, "\\3c ") : h;
	else if (
		A &&
		c(A) &&
		(e.disallowedTagsMode === "discard" || e.disallowedTagsMode === "completelyDiscard") &&
		(A === "textarea" || A === "xmp")
	)
		A === "xmp" ? (u += h.replace(/</g, "&lt;").replace(/>/g, "&gt;")) : (u += ee(h, !1));
	else if (A === "iframe" && !c(A) && e.disallowedTagsMode === "discard" && n < Cc)
		u += ot(h, e, { depth: F, iframeFallbackDepth: n + 1, foreignContent: Q() });
	else if (!b) {
		let C = ee(h, !1);
		e.textFilter ? (u += e.textFilter(C, A)) : (u += C);
	}
	if (I.length) {
		let C = I[I.length - 1];
		C.text += h;
	}
});
/** @line 728 */
(function (e) {
	let r;
	if ((ee(), E || D)) return;
	let i = S[S.length - 1];
	if (
		(i && ((r = i.tag), (e = void 0 !== i.innerText ? i.innerText : e)),
		"completelyDiscard" !== t.disallowedTagsMode || L(r))
	) {
		if (
			r &&
			L(r) &&
			("discard" === t.disallowedTagsMode || "completelyDiscard" === t.disallowedTagsMode) &&
			"script" === r
		)
			B += e;
		else if (
			r &&
			L(r) &&
			("discard" === t.disallowedTagsMode || "completelyDiscard" === t.disallowedTagsMode) &&
			"style" === r
		)
			B += Q() ? e.replace(/</g, "\\3c ") : e;
		else if (
			r &&
			L(r) &&
			("discard" === t.disallowedTagsMode || "completelyDiscard" === t.disallowedTagsMode) &&
			("textarea" === r || "xmp" === r)
		)
			"xmp" === r ? (B += e.replace(/</g, "&lt;").replace(/>/g, "&gt;")) : (B += er(e, !1));
		else if ("iframe" === r && !L(r) && "discard" === t.disallowedTagsMode && N < 8)
			B += w(e, t, { depth: R, iframeFallbackDepth: N + 1, foreignContent: Q() });
		else if (!V) {
			let i = er(e, !1);
			t.textFilter ? (B += t.textFilter(i, r)) : (B += i);
		}
	} else e = "";
	if (S.length) {
		let t = S[S.length - 1];
		t.text += e;
	}
});
/** @line 826 */
(function (name, isImplied) {
	if (parserStopped) {
		return;
	}
	parserDepth--;
	if (options.onCloseTag) {
		options.onCloseTag(name, isImplied);
	}
	updateRawTextRegion();
	if (
		rawTextFrame &&
		!skipRawText &&
		stack[stack.length - 1] === rawTextFrame &&
		rawTextFrame.tag === name
	) {
		const escaped = escapeHtml(html.substring(parser.startIndex, rawTextEnd), false);
		result += options.textFilter ? options.textFilter(escaped, name) : escaped;
		skipRawText = true;
	}
	if (skipRawText) {
		const lastFrame = stack[stack.length - 1];
		if (!lastFrame || lastFrame.tag !== name) {
			return;
		}
	} else if (skipText) {
		skipTextDepth--;
		if (!skipTextDepth) {
			skipText = false;
			if (rawTextEnd !== null) {
				skipRawText = true;
			}
		} else {
			return;
		}
	}
	const frame = stack.pop();
	if (!frame) {
		return;
	}
	if (frame.tag !== name) {
		stack.push(frame);
		return;
	}
	if (frame === rawTextFrame) {
		rawTextFrame = null;
	}
	skipText = options.enforceHtmlBoundary ? name === "html" : false;
	depth--;
	if (transformMap[depth]) {
		name = transformMap[depth];
		delete transformMap[depth];
	}
	const skip = skipMap[depth];
	if (skip) {
		delete skipMap[depth];
		if (
			options.disallowedTagsMode === "discard" ||
			options.disallowedTagsMode === "completelyDiscard"
		) {
			frame.updateParentNodeText();
			return;
		}
		tempResult = result;
		result = "";
	}
	if (options.exclusiveFilter) {
		const filterResult = options.exclusiveFilter(frame);
		if (filterResult === "excludeTag") {
			if (skip) {
				result = tempResult;
				tempResult = "";
			}
			result =
				result.substring(0, frame.tagPosition) +
				result.substring(frame.tagPosition + frame.openingTagLength);
			return;
		} else if (filterResult) {
			result = result.substring(0, frame.tagPosition);
			return;
		}
	}
	frame.updateParentNodeMediaChildren();
	frame.updateParentNodeText();
	if (
		// Already output />
		options.selfClosing.indexOf(name) !== -1 || // Escaped tag, closing tag is implied
		(isImplied &&
			!tagAllowed(name) &&
			["escape", "recursiveEscape"].indexOf(options.disallowedTagsMode) >= 0)
	) {
		if (skip) {
			result = tempResult;
			tempResult = "";
		}
		return;
	}
	result += "</" + name + ">";
	if (skip) {
		result = tempResult + escapeHtml(result);
		tempResult = "";
	}
	addedText = false;
});
/** @line 826 */
(function (h, w) {
	if ($) return;
	if (
		(x--, e.onCloseTag && e.onCloseTag(h, w), re(), y && !P && I[I.length - 1] === y && y.tag === h)
	) {
		let K = ee(i.substring(S.startIndex, O), !1);
		((u += e.textFilter ? e.textFilter(K, h) : K), (P = !0));
	}
	if (P) {
		let K = I[I.length - 1];
		if (!K || K.tag !== h) return;
	} else if (q)
		if ((R--, !R)) ((q = !1), O !== null && (P = !0));
		else return;
	let A = I.pop();
	if (!A) return;
	if (A.tag !== h) {
		I.push(A);
		return;
	}
	(A === y && (y = null),
		(q = e.enforceHtmlBoundary ? h === "html" : !1),
		F--,
		X[F] && ((h = X[F]), delete X[F]));
	let C = H[F];
	if (C) {
		if (
			(delete H[F],
			e.disallowedTagsMode === "discard" || e.disallowedTagsMode === "completelyDiscard")
		) {
			A.updateParentNodeText();
			return;
		}
		((o = u), (u = ""));
	}
	if (e.exclusiveFilter) {
		let K = e.exclusiveFilter(A);
		if (K === "excludeTag") {
			(C && ((u = o), (o = "")),
				(u = u.substring(0, A.tagPosition) + u.substring(A.tagPosition + A.openingTagLength)));
			return;
		} else if (K) {
			u = u.substring(0, A.tagPosition);
			return;
		}
	}
	if (
		(A.updateParentNodeMediaChildren(),
		A.updateParentNodeText(),
		e.selfClosing.indexOf(h) !== -1 ||
			(w && !c(h) && ["escape", "recursiveEscape"].indexOf(e.disallowedTagsMode) >= 0))
	) {
		C && ((u = o), (o = ""));
		return;
	}
	((u += "</" + h + ">"), C && ((u = o + ee(u)), (o = "")), (b = !1));
});
/** @line 826 */
(function (r, i) {
	if (G) return;
	if (
		(H--, t.onCloseTag && t.onCloseTag(r, i), ee(), I && !D && S[S.length - 1] === I && I.tag === r)
	) {
		let i = er(e.substring(X.startIndex, k), !1);
		((B += t.textFilter ? t.textFilter(i, r) : i), (D = !0));
	}
	if (D) {
		let e = S[S.length - 1];
		if (!e || e.tag !== r) return;
	} else if (E) {
		if (--T) return;
		((E = !1), null !== k && (D = !0));
	}
	let s = S.pop();
	if (!s) return;
	if (s.tag !== r) return void S.push(s);
	(s === I && (I = null),
		(E = !!t.enforceHtmlBoundary && "html" === r),
		C[--R] && ((r = C[R]), delete C[R]));
	let n = A[R];
	if (n) {
		if (
			(delete A[R],
			"discard" === t.disallowedTagsMode || "completelyDiscard" === t.disallowedTagsMode)
		)
			return void s.updateParentNodeText();
		((O = B), (B = ""));
	}
	if (t.exclusiveFilter) {
		let e = t.exclusiveFilter(s);
		if ("excludeTag" === e) {
			(n && ((B = O), (O = "")),
				(B = B.substring(0, s.tagPosition) + B.substring(s.tagPosition + s.openingTagLength)));
			return;
		}
		if (e) {
			B = B.substring(0, s.tagPosition);
			return;
		}
	}
	if (
		(s.updateParentNodeMediaChildren(),
		s.updateParentNodeText(),
		-1 !== t.selfClosing.indexOf(r) ||
			(i && !L(r) && ["escape", "recursiveEscape"].indexOf(t.disallowedTagsMode) >= 0))
	) {
		n && ((B = O), (O = ""));
		return;
	}
	((B += "</" + r + ">"), n && ((B = O + er(B)), (O = "")), (V = !1));
});
/** @line 973 */
(function initializeState() {
	result = "";
	depth = baseDepth;
	stack = [];
	skipMap = {};
	transformMap = {};
	skipText = false;
	skipTextDepth = 0;
	rawTextEnd = null;
	skipRawText = false;
	rawTextFrame = null;
});
/** @line 973 */
(function W() {
	((u = ""),
		(F = r),
		(I = []),
		(H = {}),
		(X = {}),
		(q = !1),
		(R = 0),
		(O = null),
		(P = !1),
		(y = null));
});
/** @line 1007 */
(function findRawTextEnd(tagName, from) {
	const re = new RegExp("</" + tagName + "[\\t\\n\\f\\r />]", "ig");
	re.lastIndex = from;
	const match = re.exec(html);
	return match ? match.index : Infinity;
});
/** @line 1007 */
(function ne(h, w) {
	let A = new RegExp("</" + h + "[\\t\\n\\f\\r />]", "ig");
	A.lastIndex = w;
	let C = A.exec(i);
	return C ? C.index : 1 / 0;
});
/** @line 1007 */
(function et(t, r) {
	let i = RegExp("</" + t + "[\\t\\n\\f\\r />]", "ig");
	i.lastIndex = r;
	let s = i.exec(e);
	return s ? s.index : 1 / 0;
});
/** @line 1014 */
(function escapeHtml(s, quote) {
	if (typeof s !== "string") {
		s = s + "";
	}
	if (options.escapeHtml) {
		const escaped = options.escapeHtml(s, !!quote);
		if (typeof escaped !== "string") {
			throw new TypeError("escapeHtml must return a string");
		}
		return escaped;
	}
	if (options.parser.decodeEntities) {
		s = s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
		if (quote) {
			s = s.replace(/"/g, "&quot;");
		}
	}
	s = s
		.replace(/&(?![a-zA-Z0-9#]+;)/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;");
	if (quote) {
		s = s.replace(/"/g, "&quot;");
	}
	return s;
});
/** @line 1014 */
(function ee(h, w) {
	if ((typeof h != "string" && (h = h + ""), e.escapeHtml)) {
		let A = e.escapeHtml(h, !!w);
		if (typeof A != "string") throw new TypeError("escapeHtml must return a string");
		return A;
	}
	return (
		e.parser.decodeEntities &&
			((h = h.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")),
			w && (h = h.replace(/"/g, "&quot;"))),
		(h = h
			.replace(/&(?![a-zA-Z0-9#]+;)/g, "&amp;")
			.replace(/</g, "&lt;")
			.replace(/>/g, "&gt;")),
		w && (h = h.replace(/"/g, "&quot;")),
		h
	);
});
/** @line 1014 */
(function er(e, r) {
	if (("string" != typeof e && (e += ""), t.escapeHtml)) {
		let i = t.escapeHtml(e, !!r);
		if ("string" != typeof i) throw TypeError("escapeHtml must return a string");
		return i;
	}
	return (
		t.parser.decodeEntities &&
			((e = e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")),
			r && (e = e.replace(/"/g, "&quot;"))),
		(e = e
			.replace(/&(?![a-zA-Z0-9#]+;)/g, "&amp;")
			.replace(/</g, "&lt;")
			.replace(/>/g, "&gt;")),
		r && (e = e.replace(/"/g, "&quot;")),
		e
	);
});
/** @line 1045 */
(function naughtyHref(name, href) {
	const allowedSchemes = has(options.allowedSchemesByTag, name)
		? options.allowedSchemesByTag[name]
		: options.allowedSchemes || [];
	return launderNaughtyHref(href, {
		allowedSchemes,
		allowProtocolRelative: options.allowProtocolRelative,
	});
});
/** @line 1045 */
(function ei(e, r) {
	return a(r, {
		allowedSchemes: p(t.allowedSchemesByTag, e) ? t.allowedSchemesByTag[e] : t.allowedSchemes || [],
		allowProtocolRelative: t.allowProtocolRelative,
	});
});
/** @line 1057 */
(function isRefresh(attribs) {
	return Object.keys(attribs).some(function (a) {
		return (
			a.toLowerCase() === "http-equiv" && String(attribs[a]).trim().toLowerCase() === "refresh"
		);
	});
});
/** @line 1070 */
(function naughtyRefresh(content) {
	const input = String(content);
	const isWhitespace2 = function (c) {
		return c === " " || c === "	" || c === "\n" || c === "\f" || c === "\r";
	};
	let position = 0;
	const skipWhitespace = function () {
		while (position < input.length && isWhitespace2(input[position])) {
			position++;
		}
	};
	const lowerAt = function (i) {
		return (input[i] || "").toLowerCase();
	};
	skipWhitespace();
	const timeStart = position;
	while (position < input.length && /[0-9.]/.test(input[position])) {
		position++;
	}
	if (position === timeStart) {
		return true;
	}
	if (position < input.length) {
		const c = input[position];
		if (c !== ";" && c !== "," && !isWhitespace2(c)) {
			return true;
		}
		skipWhitespace();
		if (input[position] === ";" || input[position] === ",") {
			position++;
		}
		skipWhitespace();
	}
	if (position >= input.length) {
		return false;
	}
	let url = input.slice(position);
	let quoted = true;
	if (lowerAt(position) === "u") {
		quoted = false;
		if (lowerAt(position + 1) === "r" && lowerAt(position + 2) === "l") {
			position += 3;
			skipWhitespace();
			if (input[position] === "=") {
				position++;
				skipWhitespace();
				quoted = true;
			}
		}
	}
	if (quoted) {
		const quote = input[position];
		if (quote === '"' || quote === "'") {
			position++;
		}
		url = input.slice(position);
		if (quote === '"' || quote === "'") {
			const end = url.indexOf(quote);
			if (end !== -1) {
				url = url.slice(0, end);
			}
		}
	}
	return naughtyHref("meta", url);
});
/** @line 1070 */
(function Le(h) {
	let w = String(h),
		A = function (T) {
			return (
				T === " " ||
				T === "	" ||
				T ===
					`
` ||
				T === "\f" ||
				T === "\r"
			);
		},
		C = 0,
		K = function () {
			for (; C < w.length && A(w[C]);) C++;
		},
		se = function (T) {
			return (w[T] || "").toLowerCase();
		};
	K();
	let Me = C;
	for (; C < w.length && /[0-9.]/.test(w[C]);) C++;
	if (C === Me) return !0;
	if (C < w.length) {
		let T = w[C];
		if (T !== ";" && T !== "," && !A(T)) return !0;
		(K(), (w[C] === ";" || w[C] === ",") && C++, K());
	}
	if (C >= w.length) return !1;
	let Ve = w.slice(C),
		Ot = !0;
	if (
		(se(C) === "u" &&
			((Ot = !1),
			se(C + 1) === "r" &&
				se(C + 2) === "l" &&
				((C += 3), K(), w[C] === "=" && (C++, K(), (Ot = !0)))),
		Ot)
	) {
		let T = w[C];
		if (((T === '"' || T === "'") && C++, (Ve = w.slice(C)), T === '"' || T === "'")) {
			let z = Ve.indexOf(T);
			z !== -1 && (Ve = Ve.slice(0, z));
		}
	}
	return ye("meta", Ve);
});
/** @line 1151 */
(function animatesUrlAttribute(name, attribs) {
	if (!nameParts(name).some((part) => svgAnimationTags.includes(part))) {
		return false;
	}
	return Object.keys(attribs || {}).some(function (attributeName) {
		if (!nameParts(attributeName).includes("attributename")) {
			return false;
		}
		const target = (attribs[attributeName] || "").trim().toLowerCase();
		return (
			schemeCheckedAttributes.includes(target) ||
			nameParts(target).some(
				(part) => alwaysUrlAttributes.includes(part) || schemeCheckedAttributes.includes(part),
			)
		);
	});
});
/** @line 1151 */
(function $e(h, w) {
	return ae(h).some((A) => pc.includes(A))
		? Object.keys(w || {}).some(function (A) {
				if (!ae(A).includes("attributename")) return !1;
				let C = (w[A] || "").trim().toLowerCase();
				return p.includes(C) || ae(C).some((K) => mc.includes(K) || p.includes(K));
			})
		: !1;
});
/** @line 1158 */
(function (attributeName) {
	if (!nameParts(attributeName).includes("attributename")) {
		return false;
	}
	const target = (attribs[attributeName] || "").trim().toLowerCase();
	return (
		schemeCheckedAttributes.includes(target) ||
		nameParts(target).some(
			(part) => alwaysUrlAttributes.includes(part) || schemeCheckedAttributes.includes(part),
		)
	);
});
/** @line 1158 */
(function (A) {
	if (!ae(A).includes("attributename")) return !1;
	let C = (w[A] || "").trim().toLowerCase();
	return p.includes(C) || ae(C).some((K) => mc.includes(K) || p.includes(K));
});
/** @line 1180 */
(function parseUrl(value) {
	value = value.replace(/^(\w+:)?\s*[\\/]\s*[\\/]/, "$1//");
	if (value.startsWith("relative:")) {
		throw new Error("relative: exploit attempt");
	}
	let path = "";
	for (let i = 0; i < 100; i++) {
		path += `/${i}`;
	}
	const parsed = new URL(value, `https://relative-site.invalid${path}`);
	const parsedHttp = new URL(value, `http://relative-site.invalid${path}`);
	const isRelativeUrl =
		parsed.origin === "https://relative-site.invalid" &&
		parsedHttp.origin === "http://relative-site.invalid";
	return {
		isRelativeUrl,
		url: parsed,
	};
});
/** @line 1180 */
(function ge(h) {
	if (((h = h.replace(/^(\w+:)?\s*[\\/]\s*[\\/]/, "$1//")), h.startsWith("relative:")))
		throw new Error("relative: exploit attempt");
	let w = "";
	for (let se = 0; se < 100; se++) w += `/${se}`;
	let A = new URL(h, `https://relative-site.invalid${w}`),
		C = new URL(h, `http://relative-site.invalid${w}`);
	return {
		isRelativeUrl:
			A.origin === "https://relative-site.invalid" && C.origin === "http://relative-site.invalid",
		url: A,
	};
});
/** @line 1180 */
(function en(e) {
	if ((e = e.replace(/^(\w+:)?\s*[\\/]\s*[\\/]/, "$1//")).startsWith("relative:"))
		throw Error("relative: exploit attempt");
	let t = "";
	for (let e = 0; e < 100; e++) t += `/${e}`;
	let r = new URL(e, `https://relative-site.invalid${t}`),
		i = new URL(e, `http://relative-site.invalid${t}`);
	return {
		isRelativeUrl:
			"https://relative-site.invalid" === r.origin && "http://relative-site.invalid" === i.origin,
		url: r,
	};
});
/** @line 1224 */
(function filterCss(abstractSyntaxTree, allowedStyles) {
	if (!allowedStyles) {
		return abstractSyntaxTree;
	}
	const astRules = abstractSyntaxTree.nodes[0];
	let selectedRule;
	if (allowedStyles[astRules.selector] && allowedStyles["*"]) {
		selectedRule = mergeStyles(allowedStyles[astRules.selector], allowedStyles["*"]);
	} else {
		selectedRule = allowedStyles[astRules.selector] || allowedStyles["*"];
	}
	if (selectedRule) {
		abstractSyntaxTree.nodes[0].nodes = astRules.nodes.reduce(filterDeclarations(selectedRule), []);
	}
	return abstractSyntaxTree;
});
/** @line 1224 */
(function Oe(h, w) {
	if (!w) return h;
	let A = h.nodes[0],
		C;
	return (
		w[A.selector] && w["*"] ? (C = xc(w[A.selector], w["*"])) : (C = w[A.selector] || w["*"]),
		C && (h.nodes[0].nodes = A.nodes.reduce(Hu(C), [])),
		h
	);
});
/** @line 1224 */
(function (e, t) {
	var r;
	let i;
	if (!t) return e;
	let s = e.nodes[0];
	return (
		(i =
			t[s.selector] && t["*"]
				? (function (e, t) {
						let r = Object.create(null);
						for (let i of [e, t])
							for (let e of Object.keys(i)) r[e] = p(r, e) ? r[e].concat(i[e]) : i[e];
						return r;
					})(t[s.selector], t["*"])
				: t[s.selector] || t["*"]) &&
			(e.nodes[0].nodes = s.nodes.reduce(
				((r = i),
				function (e, t) {
					return (
						p(r, t.prop) &&
							r[t.prop].some(function (e) {
								return e.test(t.value);
							}) &&
							e.push(t),
						e
					);
				}),
				[],
			)),
		e
	);
});
/** @line 1258 */
(function stringifyStyleAttributes(filteredAST) {
	return filteredAST.nodes[0].nodes
		.reduce(function (extractedAttributes, attrObject) {
			extractedAttributes.push(
				`${attrObject.prop}:${attrObject.value}${attrObject.important ? " !important" : ""}`,
			);
			return extractedAttributes;
		}, [])
		.join(";");
});
/** @line 1258 */
(function ze(h) {
	return h.nodes[0].nodes
		.reduce(function (w, A) {
			return (w.push(`${A.prop}:${A.value}${A.important ? " !important" : ""}`), w);
		}, [])
		.join(";");
});
/** @line 1284 */
(function filterDeclarations(selectedRule) {
	return function (allowedDeclarationsList, attributeObject) {
		if (has(selectedRule, attributeObject.prop)) {
			const matchesRegex = selectedRule[attributeObject.prop].some(function (regularExpression) {
				return regularExpression.test(attributeObject.value);
			});
			if (matchesRegex) {
				allowedDeclarationsList.push(attributeObject);
			}
		}
		return allowedDeclarationsList;
	};
});
/** @line 1284 */
(function Hu(h) {
	return function (w, A) {
		return (
			De(h, A.prop) &&
				h[A.prop].some(function (K) {
					return K.test(A.value);
				}) &&
				w.push(A),
			w
		);
	};
});
/** @line 1285 */
(function (allowedDeclarationsList, attributeObject) {
	if (has(selectedRule, attributeObject.prop)) {
		const matchesRegex = selectedRule[attributeObject.prop].some(function (regularExpression) {
			return regularExpression.test(attributeObject.value);
		});
		if (matchesRegex) {
			allowedDeclarationsList.push(attributeObject);
		}
	}
	return allowedDeclarationsList;
});
/** @line 1285 */
(function (w, A) {
	return (
		De(h, A.prop) &&
			h[A.prop].some(function (K) {
				return K.test(A.value);
			}) &&
			w.push(A),
		w
	);
});
/** @line 1301 */
(function filterClasses(classes, allowed, allowedGlobs) {
	if (!allowed) {
		return classes;
	}
	classes = classes.split(/\s+/);
	return classes
		.filter(function (clss) {
			return (
				allowed.indexOf(clss) !== -1 ||
				allowedGlobs.some(function (glob) {
					return glob.test(clss);
				})
			);
		})
		.join(" ");
});
/** @line 1301 */
(function $i(h, w, A) {
	return w
		? ((h = h.split(/\s+/)),
			h
				.filter(function (C) {
					return (
						w.indexOf(C) !== -1 ||
						A.some(function (K) {
							return K.test(C);
						})
					);
				})
				.join(" "))
		: h;
});
/** @line 1301 */
(function eo(e, t, r) {
	return t
		? (e = e.split(/\s+/))
				.filter(function (e) {
					return (
						-1 !== t.indexOf(e) ||
						r.some(function (t) {
							return t.test(e);
						})
					);
				})
				.join(" ")
		: e;
});
/** @line 1414 */
(function (newTagName, newAttribs, merge) {
	merge = merge === void 0 ? true : merge;
	newAttribs = newAttribs || {};
	return function (tagName, attribs) {
		let attrib;
		if (merge) {
			for (attrib in newAttribs) {
				attribs[attrib] = newAttribs[attrib];
			}
		} else {
			attribs = newAttribs;
		}
		return {
			tagName: newTagName,
			attribs,
		};
	};
});
/** @line 1414 */
(function (i, e, t) {
	return (
		(t = t === void 0 ? !0 : t),
		(e = e || {}),
		function (r, n) {
			let s;
			if (t) for (s in e) n[s] = e[s];
			else n = e;
			return { tagName: i, attribs: n };
		}
	);
});
/** @line 1414 */
(function (e, t, r) {
	return (
		(r = void 0 === r || r),
		(t = t || {}),
		function (i, s) {
			let n;
			if (r) for (n in t) s[n] = t[n];
			else s = t;
			return { tagName: e, attribs: s };
		}
	);
});
/** @line 1418 */
(function (tagName, attribs) {
	let attrib;
	if (merge) {
		for (attrib in newAttribs) {
			attribs[attrib] = newAttribs[attrib];
		}
	} else {
		attribs = newAttribs;
	}
	return {
		tagName: newTagName,
		attribs,
	};
});
/** @line 1418 */
(function (r, n) {
	let s;
	if (t) for (s in e) n[s] = e[s];
	else n = e;
	return { tagName: i, attribs: n };
});
/**
 * @package sanitize-html
 * @version 2.19.0
 * @source https://unpkg.com/sanitize-html@2.19.0/lib/parse-srcset.js
 * @license MIT
 */
/** @line 44 */
(function (root, factory) {
	if (typeof define === "function" && define.amd) {
		define([], factory);
	} else if (typeof module === "object" && module.exports) {
		module.exports = factory();
	} else {
		root.parseSrcset = factory();
	}
});
/** @line 44 */
(function (i, e) {
	typeof define == "function" && define.amd
		? define([], e)
		: typeof Qt == "object" && Qt.exports
			? (Qt.exports = e())
			: (i.parseSrcset = e());
});
/** @line 57 */
(function () {
	return function (input) {
		function isSpace(c2) {
			return (
				c2 === " " || // space
				c2 === "	" || // horizontal tab
				c2 === "\n" || // new line
				c2 === "\f" || // form feed
				c2 === "\r"
			);
		}
		function collectCharacters(regEx) {
			var chars,
				match = regEx.exec(input.substring(pos));
			if (match) {
				chars = match[0];
				pos += chars.length;
				return chars;
			}
		}
		var inputLength = input.length,
			regexLeadingSpaces = /^[ \t\n\r\u000c]+/,
			regexLeadingCommasOrSpaces = /^[, \t\n\r\u000c]+/,
			regexLeadingNotSpaces = /^[^ \t\n\r\u000c]+/,
			regexNonNegativeInteger = /^\d+$/,
			regexFloatingPoint = /^-?(?:[0-9]+|[0-9]*\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/,
			url,
			descriptors,
			currentDescriptor,
			state,
			c,
			pos = 0,
			candidates = [];
		while (true) {
			collectCharacters(regexLeadingCommasOrSpaces);
			if (pos >= inputLength) {
				return candidates;
			}
			url = collectCharacters(regexLeadingNotSpaces);
			descriptors = [];
			if (url.slice(-1) === ",") {
				var end = url.length;
				while (end > 0 && url.charAt(end - 1) === ",") {
					end--;
				}
				url = url.slice(0, end);
				parseDescriptors();
			} else {
				tokenize();
			}
		}
		function tokenize() {
			collectCharacters(regexLeadingSpaces);
			currentDescriptor = "";
			state = "in descriptor";
			while (true) {
				c = input.charAt(pos);
				if (state === "in descriptor") {
					if (isSpace(c)) {
						if (currentDescriptor) {
							descriptors.push(currentDescriptor);
							currentDescriptor = "";
							state = "after descriptor";
						}
					} else if (c === ",") {
						pos += 1;
						if (currentDescriptor) {
							descriptors.push(currentDescriptor);
						}
						parseDescriptors();
						return;
					} else if (c === "(") {
						currentDescriptor = currentDescriptor + c;
						state = "in parens";
					} else if (c === "") {
						if (currentDescriptor) {
							descriptors.push(currentDescriptor);
						}
						parseDescriptors();
						return;
					} else {
						currentDescriptor = currentDescriptor + c;
					}
				} else if (state === "in parens") {
					if (c === ")") {
						currentDescriptor = currentDescriptor + c;
						state = "in descriptor";
					} else if (c === "") {
						descriptors.push(currentDescriptor);
						parseDescriptors();
						return;
					} else {
						currentDescriptor = currentDescriptor + c;
					}
				} else if (state === "after descriptor") {
					if (isSpace(c)) {
					} else if (c === "") {
						parseDescriptors();
						return;
					} else {
						state = "in descriptor";
						pos -= 1;
					}
				}
				pos += 1;
			}
		}
		function parseDescriptors() {
			var pError = false,
				w,
				d,
				h,
				i,
				candidate = {},
				desc,
				lastChar,
				value,
				intVal,
				floatVal;
			for (i = 0; i < descriptors.length; i++) {
				desc = descriptors[i];
				lastChar = desc[desc.length - 1];
				value = desc.substring(0, desc.length - 1);
				intVal = parseInt(value, 10);
				floatVal = parseFloat(value);
				if (regexNonNegativeInteger.test(value) && lastChar === "w") {
					if (w || d) {
						pError = true;
					}
					if (intVal === 0) {
						pError = true;
					} else {
						w = intVal;
					}
				} else if (regexFloatingPoint.test(value) && lastChar === "x") {
					if (w || d || h) {
						pError = true;
					}
					if (floatVal < 0) {
						pError = true;
					} else {
						d = floatVal;
					}
				} else if (regexNonNegativeInteger.test(value) && lastChar === "h") {
					if (h || d) {
						pError = true;
					}
					if (intVal === 0) {
						pError = true;
					} else {
						h = intVal;
					}
				} else {
					pError = true;
				}
			}
			if (!pError) {
				candidate.url = url;
				if (w) {
					candidate.w = w;
				}
				if (d) {
					candidate.d = d;
				}
				if (h) {
					candidate.h = h;
				}
				candidates.push(candidate);
			} else if (console && console.log) {
				console.log("Invalid srcset descriptor found in '" + input + "' at '" + desc + "'.");
			}
		}
	};
});
/** @line 57 */
(function () {
	return function (i) {
		function e(_) {
			return (
				_ === " " ||
				_ === "	" ||
				_ ===
					`
` ||
				_ === "\f" ||
				_ === "\r"
			);
		}
		function t(_) {
			var F,
				I = _.exec(i.substring(d));
			if (I) return ((F = I[0]), (d += F.length), F);
		}
		for (
			var r = i.length,
				n = /^[ \t\n\r\u000c]+/,
				s = /^[, \t\n\r\u000c]+/,
				u = /^[^ \t\n\r\u000c]+/,
				o = /^\d+$/,
				a = /^-?(?:[0-9]+|[0-9]*\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/,
				l,
				c,
				g,
				p,
				f,
				d = 0,
				D = [];
			;
		) {
			if ((t(s), d >= r)) return D;
			if (((l = t(u)), (c = []), l.slice(-1) === ",")) {
				for (var B = l.length; B > 0 && l.charAt(B - 1) === ",";) B--;
				((l = l.slice(0, B)), j());
			} else J();
		}
		function J() {
			for (t(n), g = "", p = "in descriptor"; ;) {
				if (((f = i.charAt(d)), p === "in descriptor"))
					if (e(f)) g && (c.push(g), (g = ""), (p = "after descriptor"));
					else if (f === ",") {
						((d += 1), g && c.push(g), j());
						return;
					} else if (f === "(") ((g = g + f), (p = "in parens"));
					else if (f === "") {
						(g && c.push(g), j());
						return;
					} else g = g + f;
				else if (p === "in parens")
					if (f === ")") ((g = g + f), (p = "in descriptor"));
					else if (f === "") {
						(c.push(g), j());
						return;
					} else g = g + f;
				else if (p === "after descriptor" && !e(f))
					if (f === "") {
						j();
						return;
					} else ((p = "in descriptor"), (d -= 1));
				d += 1;
			}
		}
		function j() {
			var _ = !1,
				F,
				I,
				H,
				X,
				q = {},
				R,
				O,
				P,
				y,
				b;
			for (X = 0; X < c.length; X++)
				((R = c[X]),
					(O = R[R.length - 1]),
					(P = R.substring(0, R.length - 1)),
					(y = parseInt(P, 10)),
					(b = parseFloat(P)),
					o.test(P) && O === "w"
						? ((F || I) && (_ = !0), y === 0 ? (_ = !0) : (F = y))
						: a.test(P) && O === "x"
							? ((F || I || H) && (_ = !0), b < 0 ? (_ = !0) : (I = b))
							: o.test(P) && O === "h"
								? ((H || I) && (_ = !0), y === 0 ? (_ = !0) : (H = y))
								: (_ = !0));
			_
				? console &&
					console.log &&
					console.log("Invalid srcset descriptor found in '" + i + "' at '" + R + "'.")
				: ((q.url = l), F && (q.w = F), I && (q.d = I), H && (q.h = H), D.push(q));
		}
	};
});
/** @line 57 */
(function () {
	return function (e) {
		function t(e) {
			return " " === e || "	" === e || "\n" === e || "\f" === e || "\r" === e;
		}
		function r(t) {
			var r,
				i = t.exec(e.substring(p));
			if (i) return ((r = i[0]), (p += r.length), r);
		}
		for (
			var i,
				s,
				n,
				o,
				a,
				l = e.length,
				u = /^[ \t\n\r\u000c]+/,
				c = /^[, \t\n\r\u000c]+/,
				h = /^[^ \t\n\r\u000c]+/,
				d = /^\d+$/,
				f = /^-?(?:[0-9]+|[0-9]*\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/,
				p = 0,
				m = [];
			;
		) {
			if ((r(c), p >= l)) return m;
			if (((i = r(h)), (s = []), "," === i.slice(-1))) {
				for (var g = i.length; g > 0 && "," === i.charAt(g - 1);) g--;
				((i = i.slice(0, g)), w());
			} else
				!(function () {
					for (r(u), n = "", o = "in descriptor"; ;) {
						if (((a = e.charAt(p)), "in descriptor" === o))
							if (t(a)) n && (s.push(n), (n = ""), (o = "after descriptor"));
							else if ("," === a) {
								((p += 1), n && s.push(n), w());
								return;
							} else if ("(" === a) ((n += a), (o = "in parens"));
							else if ("" === a) {
								(n && s.push(n), w());
								return;
							} else n += a;
						else if ("in parens" === o)
							if (")" === a) ((n += a), (o = "in descriptor"));
							else if ("" === a) {
								(s.push(n), w());
								return;
							} else n += a;
						else if ("after descriptor" === o)
							if (t(a));
							else {
								if ("" === a) return void w();
								((o = "in descriptor"), (p -= 1));
							}
						p += 1;
					}
				})();
		}
		function w() {
			var t,
				r,
				n,
				o,
				a,
				l,
				u,
				c,
				h,
				p = !1,
				g = {};
			for (o = 0; o < s.length; o++)
				((l = (a = s[o])[a.length - 1]),
					(c = parseInt((u = a.substring(0, a.length - 1)), 10)),
					(h = parseFloat(u)),
					d.test(u) && "w" === l
						? ((t || r) && (p = !0), 0 === c ? (p = !0) : (t = c))
						: f.test(u) && "x" === l
							? ((t || r || n) && (p = !0), h < 0 ? (p = !0) : (r = h))
							: d.test(u) && "h" === l
								? ((n || r) && (p = !0), 0 === c ? (p = !0) : (n = c))
								: (p = !0));
			p
				? console &&
					console.log &&
					console.log("Invalid srcset descriptor found in '" + e + "' at '" + a + "'.")
				: ((g.url = i), t && (g.w = t), r && (g.d = r), n && (g.h = n), m.push(g));
		}
	};
});
/** @line 60 */
(function (input) {
	function isSpace(c2) {
		return (
			c2 === " " || // space
			c2 === "	" || // horizontal tab
			c2 === "\n" || // new line
			c2 === "\f" || // form feed
			c2 === "\r"
		);
	}
	function collectCharacters(regEx) {
		var chars,
			match = regEx.exec(input.substring(pos));
		if (match) {
			chars = match[0];
			pos += chars.length;
			return chars;
		}
	}
	var inputLength = input.length,
		regexLeadingSpaces = /^[ \t\n\r\u000c]+/,
		regexLeadingCommasOrSpaces = /^[, \t\n\r\u000c]+/,
		regexLeadingNotSpaces = /^[^ \t\n\r\u000c]+/,
		regexNonNegativeInteger = /^\d+$/,
		regexFloatingPoint = /^-?(?:[0-9]+|[0-9]*\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/,
		url,
		descriptors,
		currentDescriptor,
		state,
		c,
		pos = 0,
		candidates = [];
	while (true) {
		collectCharacters(regexLeadingCommasOrSpaces);
		if (pos >= inputLength) {
			return candidates;
		}
		url = collectCharacters(regexLeadingNotSpaces);
		descriptors = [];
		if (url.slice(-1) === ",") {
			var end = url.length;
			while (end > 0 && url.charAt(end - 1) === ",") {
				end--;
			}
			url = url.slice(0, end);
			parseDescriptors();
		} else {
			tokenize();
		}
	}
	function tokenize() {
		collectCharacters(regexLeadingSpaces);
		currentDescriptor = "";
		state = "in descriptor";
		while (true) {
			c = input.charAt(pos);
			if (state === "in descriptor") {
				if (isSpace(c)) {
					if (currentDescriptor) {
						descriptors.push(currentDescriptor);
						currentDescriptor = "";
						state = "after descriptor";
					}
				} else if (c === ",") {
					pos += 1;
					if (currentDescriptor) {
						descriptors.push(currentDescriptor);
					}
					parseDescriptors();
					return;
				} else if (c === "(") {
					currentDescriptor = currentDescriptor + c;
					state = "in parens";
				} else if (c === "") {
					if (currentDescriptor) {
						descriptors.push(currentDescriptor);
					}
					parseDescriptors();
					return;
				} else {
					currentDescriptor = currentDescriptor + c;
				}
			} else if (state === "in parens") {
				if (c === ")") {
					currentDescriptor = currentDescriptor + c;
					state = "in descriptor";
				} else if (c === "") {
					descriptors.push(currentDescriptor);
					parseDescriptors();
					return;
				} else {
					currentDescriptor = currentDescriptor + c;
				}
			} else if (state === "after descriptor") {
				if (isSpace(c)) {
				} else if (c === "") {
					parseDescriptors();
					return;
				} else {
					state = "in descriptor";
					pos -= 1;
				}
			}
			pos += 1;
		}
	}
	function parseDescriptors() {
		var pError = false,
			w,
			d,
			h,
			i,
			candidate = {},
			desc,
			lastChar,
			value,
			intVal,
			floatVal;
		for (i = 0; i < descriptors.length; i++) {
			desc = descriptors[i];
			lastChar = desc[desc.length - 1];
			value = desc.substring(0, desc.length - 1);
			intVal = parseInt(value, 10);
			floatVal = parseFloat(value);
			if (regexNonNegativeInteger.test(value) && lastChar === "w") {
				if (w || d) {
					pError = true;
				}
				if (intVal === 0) {
					pError = true;
				} else {
					w = intVal;
				}
			} else if (regexFloatingPoint.test(value) && lastChar === "x") {
				if (w || d || h) {
					pError = true;
				}
				if (floatVal < 0) {
					pError = true;
				} else {
					d = floatVal;
				}
			} else if (regexNonNegativeInteger.test(value) && lastChar === "h") {
				if (h || d) {
					pError = true;
				}
				if (intVal === 0) {
					pError = true;
				} else {
					h = intVal;
				}
			} else {
				pError = true;
			}
		}
		if (!pError) {
			candidate.url = url;
			if (w) {
				candidate.w = w;
			}
			if (d) {
				candidate.d = d;
			}
			if (h) {
				candidate.h = h;
			}
			candidates.push(candidate);
		} else if (console && console.log) {
			console.log("Invalid srcset descriptor found in '" + input + "' at '" + desc + "'.");
		}
	}
});
/** @line 60 */
(function (i) {
	function e(_) {
		return (
			_ === " " ||
			_ === "	" ||
			_ ===
				`
` ||
			_ === "\f" ||
			_ === "\r"
		);
	}
	function t(_) {
		var F,
			I = _.exec(i.substring(d));
		if (I) return ((F = I[0]), (d += F.length), F);
	}
	for (
		var r = i.length,
			n = /^[ \t\n\r\u000c]+/,
			s = /^[, \t\n\r\u000c]+/,
			u = /^[^ \t\n\r\u000c]+/,
			o = /^\d+$/,
			a = /^-?(?:[0-9]+|[0-9]*\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/,
			l,
			c,
			g,
			p,
			f,
			d = 0,
			D = [];
		;
	) {
		if ((t(s), d >= r)) return D;
		if (((l = t(u)), (c = []), l.slice(-1) === ",")) {
			for (var B = l.length; B > 0 && l.charAt(B - 1) === ",";) B--;
			((l = l.slice(0, B)), j());
		} else J();
	}
	function J() {
		for (t(n), g = "", p = "in descriptor"; ;) {
			if (((f = i.charAt(d)), p === "in descriptor"))
				if (e(f)) g && (c.push(g), (g = ""), (p = "after descriptor"));
				else if (f === ",") {
					((d += 1), g && c.push(g), j());
					return;
				} else if (f === "(") ((g = g + f), (p = "in parens"));
				else if (f === "") {
					(g && c.push(g), j());
					return;
				} else g = g + f;
			else if (p === "in parens")
				if (f === ")") ((g = g + f), (p = "in descriptor"));
				else if (f === "") {
					(c.push(g), j());
					return;
				} else g = g + f;
			else if (p === "after descriptor" && !e(f))
				if (f === "") {
					j();
					return;
				} else ((p = "in descriptor"), (d -= 1));
			d += 1;
		}
	}
	function j() {
		var _ = !1,
			F,
			I,
			H,
			X,
			q = {},
			R,
			O,
			P,
			y,
			b;
		for (X = 0; X < c.length; X++)
			((R = c[X]),
				(O = R[R.length - 1]),
				(P = R.substring(0, R.length - 1)),
				(y = parseInt(P, 10)),
				(b = parseFloat(P)),
				o.test(P) && O === "w"
					? ((F || I) && (_ = !0), y === 0 ? (_ = !0) : (F = y))
					: a.test(P) && O === "x"
						? ((F || I || H) && (_ = !0), b < 0 ? (_ = !0) : (I = b))
						: o.test(P) && O === "h"
							? ((H || I) && (_ = !0), y === 0 ? (_ = !0) : (H = y))
							: (_ = !0));
		_
			? console &&
				console.log &&
				console.log("Invalid srcset descriptor found in '" + i + "' at '" + R + "'.")
			: ((q.url = l), F && (q.w = F), I && (q.d = I), H && (q.h = H), D.push(q));
	}
});
/** @line 60 */
(function (e) {
	function t(e) {
		return " " === e || "	" === e || "\n" === e || "\f" === e || "\r" === e;
	}
	function r(t) {
		var r,
			i = t.exec(e.substring(p));
		if (i) return ((r = i[0]), (p += r.length), r);
	}
	for (
		var i,
			s,
			n,
			o,
			a,
			l = e.length,
			u = /^[ \t\n\r\u000c]+/,
			c = /^[, \t\n\r\u000c]+/,
			h = /^[^ \t\n\r\u000c]+/,
			d = /^\d+$/,
			f = /^-?(?:[0-9]+|[0-9]*\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/,
			p = 0,
			m = [];
		;
	) {
		if ((r(c), p >= l)) return m;
		if (((i = r(h)), (s = []), "," === i.slice(-1))) {
			for (var g = i.length; g > 0 && "," === i.charAt(g - 1);) g--;
			((i = i.slice(0, g)), w());
		} else
			!(function () {
				for (r(u), n = "", o = "in descriptor"; ;) {
					if (((a = e.charAt(p)), "in descriptor" === o))
						if (t(a)) n && (s.push(n), (n = ""), (o = "after descriptor"));
						else if ("," === a) {
							((p += 1), n && s.push(n), w());
							return;
						} else if ("(" === a) ((n += a), (o = "in parens"));
						else if ("" === a) {
							(n && s.push(n), w());
							return;
						} else n += a;
					else if ("in parens" === o)
						if (")" === a) ((n += a), (o = "in descriptor"));
						else if ("" === a) {
							(s.push(n), w());
							return;
						} else n += a;
					else if ("after descriptor" === o)
						if (t(a));
						else {
							if ("" === a) return void w();
							((o = "in descriptor"), (p -= 1));
						}
					p += 1;
				}
			})();
	}
	function w() {
		var t,
			r,
			n,
			o,
			a,
			l,
			u,
			c,
			h,
			p = !1,
			g = {};
		for (o = 0; o < s.length; o++)
			((l = (a = s[o])[a.length - 1]),
				(c = parseInt((u = a.substring(0, a.length - 1)), 10)),
				(h = parseFloat(u)),
				d.test(u) && "w" === l
					? ((t || r) && (p = !0), 0 === c ? (p = !0) : (t = c))
					: f.test(u) && "x" === l
						? ((t || r || n) && (p = !0), h < 0 ? (p = !0) : (r = h))
						: d.test(u) && "h" === l
							? ((n || r) && (p = !0), 0 === c ? (p = !0) : (n = c))
							: (p = !0));
		p
			? console &&
				console.log &&
				console.log("Invalid srcset descriptor found in '" + e + "' at '" + a + "'.")
			: ((g.url = i), t && (g.w = t), r && (g.d = r), n && (g.h = n), m.push(g));
	}
});
/** @line 60 */
(function () {
	for (r(u), n = "", o = "in descriptor"; ;) {
		if (((a = e.charAt(p)), "in descriptor" === o))
			if (t(a)) n && (s.push(n), (n = ""), (o = "after descriptor"));
			else if ("," === a) {
				((p += 1), n && s.push(n), w());
				return;
			} else if ("(" === a) ((n += a), (o = "in parens"));
			else if ("" === a) {
				(n && s.push(n), w());
				return;
			} else n += a;
		else if ("in parens" === o)
			if (")" === a) ((n += a), (o = "in descriptor"));
			else if ("" === a) {
				(s.push(n), w());
				return;
			} else n += a;
		else if ("after descriptor" === o)
			if (t(a));
			else {
				if ("" === a) return void w();
				((o = "in descriptor"), (p -= 1));
			}
		p += 1;
	}
});
/** @line 75 */
(function collectCharacters(regEx) {
	var chars,
		match = regEx.exec(input.substring(pos));
	if (match) {
		chars = match[0];
		pos += chars.length;
		return chars;
	}
});
/** @line 75 */
(function t(_) {
	var F,
		I = _.exec(i.substring(d));
	if (I) return ((F = I[0]), (d += F.length), F);
});
/** @line 157 */
(function tokenize() {
	collectCharacters(regexLeadingSpaces);
	currentDescriptor = "";
	state = "in descriptor";
	while (true) {
		c = input.charAt(pos);
		if (state === "in descriptor") {
			if (isSpace(c)) {
				if (currentDescriptor) {
					descriptors.push(currentDescriptor);
					currentDescriptor = "";
					state = "after descriptor";
				}
			} else if (c === ",") {
				pos += 1;
				if (currentDescriptor) {
					descriptors.push(currentDescriptor);
				}
				parseDescriptors();
				return;
			} else if (c === "(") {
				currentDescriptor = currentDescriptor + c;
				state = "in parens";
			} else if (c === "") {
				if (currentDescriptor) {
					descriptors.push(currentDescriptor);
				}
				parseDescriptors();
				return;
			} else {
				currentDescriptor = currentDescriptor + c;
			}
		} else if (state === "in parens") {
			if (c === ")") {
				currentDescriptor = currentDescriptor + c;
				state = "in descriptor";
			} else if (c === "") {
				descriptors.push(currentDescriptor);
				parseDescriptors();
				return;
			} else {
				currentDescriptor = currentDescriptor + c;
			}
		} else if (state === "after descriptor") {
			if (isSpace(c)) {
			} else if (c === "") {
				parseDescriptors();
				return;
			} else {
				state = "in descriptor";
				pos -= 1;
			}
		}
		pos += 1;
	}
});
/** @line 157 */
(function J() {
	for (t(n), g = "", p = "in descriptor"; ;) {
		if (((f = i.charAt(d)), p === "in descriptor"))
			if (e(f)) g && (c.push(g), (g = ""), (p = "after descriptor"));
			else if (f === ",") {
				((d += 1), g && c.push(g), j());
				return;
			} else if (f === "(") ((g = g + f), (p = "in parens"));
			else if (f === "") {
				(g && c.push(g), j());
				return;
			} else g = g + f;
		else if (p === "in parens")
			if (f === ")") ((g = g + f), (p = "in descriptor"));
			else if (f === "") {
				(c.push(g), j());
				return;
			} else g = g + f;
		else if (p === "after descriptor" && !e(f))
			if (f === "") {
				j();
				return;
			} else ((p = "in descriptor"), (d -= 1));
		d += 1;
	}
});
/** @line 283 */
(function parseDescriptors() {
	var pError = false,
		w,
		d,
		h,
		i,
		candidate = {},
		desc,
		lastChar,
		value,
		intVal,
		floatVal;
	for (i = 0; i < descriptors.length; i++) {
		desc = descriptors[i];
		lastChar = desc[desc.length - 1];
		value = desc.substring(0, desc.length - 1);
		intVal = parseInt(value, 10);
		floatVal = parseFloat(value);
		if (regexNonNegativeInteger.test(value) && lastChar === "w") {
			if (w || d) {
				pError = true;
			}
			if (intVal === 0) {
				pError = true;
			} else {
				w = intVal;
			}
		} else if (regexFloatingPoint.test(value) && lastChar === "x") {
			if (w || d || h) {
				pError = true;
			}
			if (floatVal < 0) {
				pError = true;
			} else {
				d = floatVal;
			}
		} else if (regexNonNegativeInteger.test(value) && lastChar === "h") {
			if (h || d) {
				pError = true;
			}
			if (intVal === 0) {
				pError = true;
			} else {
				h = intVal;
			}
		} else {
			pError = true;
		}
	}
	if (!pError) {
		candidate.url = url;
		if (w) {
			candidate.w = w;
		}
		if (d) {
			candidate.d = d;
		}
		if (h) {
			candidate.h = h;
		}
		candidates.push(candidate);
	} else if (console && console.log) {
		console.log("Invalid srcset descriptor found in '" + input + "' at '" + desc + "'.");
	}
});
/** @line 283 */
(function j() {
	var _ = !1,
		F,
		I,
		H,
		X,
		q = {},
		R,
		O,
		P,
		y,
		b;
	for (X = 0; X < c.length; X++)
		((R = c[X]),
			(O = R[R.length - 1]),
			(P = R.substring(0, R.length - 1)),
			(y = parseInt(P, 10)),
			(b = parseFloat(P)),
			o.test(P) && O === "w"
				? ((F || I) && (_ = !0), y === 0 ? (_ = !0) : (F = y))
				: a.test(P) && O === "x"
					? ((F || I || H) && (_ = !0), b < 0 ? (_ = !0) : (I = b))
					: o.test(P) && O === "h"
						? ((H || I) && (_ = !0), y === 0 ? (_ = !0) : (H = y))
						: (_ = !0));
	_
		? console &&
			console.log &&
			console.log("Invalid srcset descriptor found in '" + i + "' at '" + R + "'.")
		: ((q.url = l), F && (q.w = F), I && (q.d = I), H && (q.h = H), D.push(q));
});
/** @line 283 */
(function w() {
	var t,
		r,
		n,
		o,
		a,
		l,
		u,
		c,
		h,
		p = !1,
		g = {};
	for (o = 0; o < s.length; o++)
		((l = (a = s[o])[a.length - 1]),
			(c = parseInt((u = a.substring(0, a.length - 1)), 10)),
			(h = parseFloat(u)),
			d.test(u) && "w" === l
				? ((t || r) && (p = !0), 0 === c ? (p = !0) : (t = c))
				: f.test(u) && "x" === l
					? ((t || r || n) && (p = !0), h < 0 ? (p = !0) : (r = h))
					: d.test(u) && "h" === l
						? ((n || r) && (p = !0), 0 === c ? (p = !0) : (n = c))
						: (p = !0));
	p
		? console &&
			console.log &&
			console.log("Invalid srcset descriptor found in '" + e + "' at '" + a + "'.")
		: ((g.url = i), t && (g.w = t), r && (g.d = r), n && (g.h = n), m.push(g));
});
