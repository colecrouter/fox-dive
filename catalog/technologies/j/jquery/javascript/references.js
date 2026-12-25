// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package jquery
 * @version 4.1.0
 * @source https://unpkg.com/jquery@4.1.0/dist-module/jquery.module.js
 * @license MIT
 */
/** @line 13 */
(function jQueryFactory(window2, noGlobal) {
	if (typeof window2 === "undefined" || !window2.document) {
		throw new Error("jQuery requires a window with a document");
	}
	var arr = [];
	var getProto = Object.getPrototypeOf;
	var slice = arr.slice;
	var flat = arr.flat
		? function (array) {
				return arr.flat.call(array);
			}
		: function (array) {
				return arr.concat.apply([], array);
			};
	var push = arr.push;
	var indexOf = arr.indexOf;
	var class2type = {};
	var toString = class2type.toString;
	var hasOwn = class2type.hasOwnProperty;
	var fnToString = hasOwn.toString;
	var ObjectFunctionString = fnToString.call(Object);
	var support = {};
	function toType(obj) {
		if (obj == null) {
			return obj + "";
		}
		return typeof obj === "object" ? class2type[toString.call(obj)] || "object" : typeof obj;
	}
	function isWindow(obj) {
		return obj != null && obj === obj.window;
	}
	function isArrayLike(obj) {
		var length = !!obj && obj.length,
			type = toType(obj);
		if (typeof obj === "function" || isWindow(obj)) {
			return false;
		}
		return (
			type === "array" ||
			length === 0 ||
			(typeof length === "number" && length > 0 && length - 1 in obj)
		);
	}
	var document$1 = window2.document;
	var preservedScriptAttributes = {
		type: true,
		src: true,
		nonce: true,
		noModule: true,
	};
	function DOMEval(code, node, doc) {
		doc = doc || document$1;
		var i2,
			script = doc.createElement("script");
		script.text = code;
		for (i2 in preservedScriptAttributes) {
			if (node && node[i2]) {
				script[i2] = node[i2];
			}
		}
		if (doc.head.appendChild(script).parentNode) {
			script.parentNode.removeChild(script);
		}
	}
	var version = "4.1.0",
		rhtmlSuffix = /HTML$/i,
		jQuery2 = function (selector, context) {
			return new jQuery2.fn.init(selector, context);
		};
	jQuery2.fn = jQuery2.prototype = {
		// The current version of jQuery being used
		jquery: version,
		constructor: jQuery2,
		// The default length of a jQuery object is 0
		length: 0,
		toArray: function () {
			return slice.call(this);
		},
		// Get the Nth element in the matched element set OR
		// Get the whole matched element set as a clean array
		get: function (num) {
			if (num == null) {
				return slice.call(this);
			}
			return num < 0 ? this[num + this.length] : this[num];
		},
		// Take an array of elements and push it onto the stack
		// (returning the new matched element set)
		pushStack: function (elems) {
			var ret = jQuery2.merge(this.constructor(), elems);
			ret.prevObject = this;
			return ret;
		},
		// Execute a callback for every element in the matched set.
		each: function (callback) {
			return jQuery2.each(this, callback);
		},
		map: function (callback) {
			return this.pushStack(
				jQuery2.map(this, function (elem, i2) {
					return callback.call(elem, i2, elem);
				}),
			);
		},
		slice: function () {
			return this.pushStack(slice.apply(this, arguments));
		},
		first: function () {
			return this.eq(0);
		},
		last: function () {
			return this.eq(-1);
		},
		even: function () {
			return this.pushStack(
				jQuery2.grep(this, function (_elem, i2) {
					return (i2 + 1) % 2;
				}),
			);
		},
		odd: function () {
			return this.pushStack(
				jQuery2.grep(this, function (_elem, i2) {
					return i2 % 2;
				}),
			);
		},
		eq: function (i2) {
			var len = this.length,
				j = +i2 + (i2 < 0 ? len : 0);
			return this.pushStack(j >= 0 && j < len ? [this[j]] : []);
		},
		end: function () {
			return this.prevObject || this.constructor();
		},
	};
	jQuery2.extend = jQuery2.fn.extend = function () {
		var options,
			name,
			src,
			copy,
			copyIsArray,
			clone,
			target = arguments[0] || {},
			i2 = 1,
			length = arguments.length,
			deep = false;
		if (typeof target === "boolean") {
			deep = target;
			target = arguments[i2] || {};
			i2++;
		}
		if (typeof target !== "object" && typeof target !== "function") {
			target = {};
		}
		if (i2 === length) {
			target = this;
			i2--;
		}
		for (; i2 < length; i2++) {
			if ((options = arguments[i2]) != null) {
				for (name in options) {
					copy = options[name];
					if (name === "__proto__" || target === copy) {
						continue;
					}
					if (
						deep &&
						copy &&
						(jQuery2.isPlainObject(copy) || (copyIsArray = Array.isArray(copy)))
					) {
						src = target[name];
						if (copyIsArray && !Array.isArray(src)) {
							clone = [];
						} else if (!copyIsArray && !jQuery2.isPlainObject(src)) {
							clone = {};
						} else {
							clone = src;
						}
						copyIsArray = false;
						target[name] = jQuery2.extend(deep, clone, copy);
					} else if (copy !== void 0) {
						target[name] = copy;
					}
				}
			}
		}
		return target;
	};
	jQuery2.extend({
		// Unique for each copy of jQuery on the page
		expando: "jQuery" + (version + Math.random()).replace(/\D/g, ""),
		// Assume jQuery is ready without the ready module
		isReady: true,
		error: function (msg) {
			throw new Error(msg);
		},
		noop: function () {},
		isPlainObject: function (obj) {
			var proto, Ctor;
			if (!obj || toString.call(obj) !== "[object Object]") {
				return false;
			}
			proto = getProto(obj);
			if (!proto) {
				return true;
			}
			Ctor = hasOwn.call(proto, "constructor") && proto.constructor;
			return typeof Ctor === "function" && fnToString.call(Ctor) === ObjectFunctionString;
		},
		isEmptyObject: function (obj) {
			var name;
			for (name in obj) {
				return false;
			}
			return true;
		},
		// Evaluates a script in a provided context; falls back to the global one
		// if not specified.
		globalEval: function (code, options, doc) {
			DOMEval(code, { nonce: options && options.nonce }, doc);
		},
		each: function (obj, callback) {
			var length,
				i2 = 0;
			if (isArrayLike(obj)) {
				length = obj.length;
				for (; i2 < length; i2++) {
					if (callback.call(obj[i2], i2, obj[i2]) === false) {
						break;
					}
				}
			} else {
				for (i2 in obj) {
					if (callback.call(obj[i2], i2, obj[i2]) === false) {
						break;
					}
				}
			}
			return obj;
		},
		// Retrieve the text value of an array of DOM nodes
		text: function (elem) {
			var i2,
				node,
				ret = "",
				nodeType = elem.nodeType;
			if (!nodeType) {
				for (i2 = 0; i2 < elem.length; i2++) {
					node = elem[i2];
					ret += jQuery2.text(node);
				}
			}
			if (nodeType === 1 || nodeType === 11) {
				return elem.textContent;
			}
			if (nodeType === 9) {
				return elem.documentElement.textContent;
			}
			if (nodeType === 3 || nodeType === 4) {
				return elem.nodeValue;
			}
			return ret;
		},
		// results is for internal usage only
		makeArray: function (arr2, results) {
			var ret = results || [];
			if (arr2 != null) {
				if (isArrayLike(Object(arr2))) {
					jQuery2.merge(ret, typeof arr2 === "string" ? [arr2] : arr2);
				} else {
					push.call(ret, arr2);
				}
			}
			return ret;
		},
		inArray: function (elem, arr2, i2) {
			return arr2 == null ? -1 : indexOf.call(arr2, elem, i2);
		},
		isXMLDoc: function (elem) {
			var namespace = elem && elem.namespaceURI,
				docElem = elem && (elem.ownerDocument || elem).documentElement;
			return !rhtmlSuffix.test(namespace || (docElem && docElem.nodeName) || "HTML");
		},
		// Note: an element does not contain itself
		contains: function (a, b) {
			var bup = b && b.parentNode;
			return (
				a === bup ||
				!!(
					bup &&
					bup.nodeType === 1 && // Support: IE 9 - 11+
					// IE doesn't have `contains` on SVG.
					(a.contains
						? a.contains(bup)
						: a.compareDocumentPosition && a.compareDocumentPosition(bup) & 16)
				)
			);
		},
		merge: function (first, second) {
			var len = +second.length,
				j = 0,
				i2 = first.length;
			for (; j < len; j++) {
				first[i2++] = second[j];
			}
			first.length = i2;
			return first;
		},
		grep: function (elems, callback, invert) {
			var callbackInverse,
				matches2 = [],
				i2 = 0,
				length = elems.length,
				callbackExpect = !invert;
			for (; i2 < length; i2++) {
				callbackInverse = !callback(elems[i2], i2);
				if (callbackInverse !== callbackExpect) {
					matches2.push(elems[i2]);
				}
			}
			return matches2;
		},
		// arg is for internal usage only
		map: function (elems, callback, arg) {
			var length,
				value,
				i2 = 0,
				ret = [];
			if (isArrayLike(elems)) {
				length = elems.length;
				for (; i2 < length; i2++) {
					value = callback(elems[i2], i2, arg);
					if (value != null) {
						ret.push(value);
					}
				}
			} else {
				for (i2 in elems) {
					value = callback(elems[i2], i2, arg);
					if (value != null) {
						ret.push(value);
					}
				}
			}
			return flat(ret);
		},
		// A global GUID counter for objects
		guid: 1,
		// jQuery.support is not used in Core but other projects attach their
		// properties to it so it needs to exist.
		support,
	});
	if (typeof Symbol === "function") {
		jQuery2.fn[Symbol.iterator] = arr[Symbol.iterator];
	}
	jQuery2.each(
		"Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),
		function (_i, name) {
			class2type["[object " + name + "]"] = name.toLowerCase();
		},
	);
	function nodeName(elem, name) {
		return elem.nodeName && elem.nodeName.toLowerCase() === name.toLowerCase();
	}
	var pop = arr.pop;
	var whitespace = "[\\x20\\t\\r\\n\\f]";
	var rdoubleDash = /^--/;
	var isIE = document$1.documentMode;
	var rbuggyQSA =
		isIE &&
		new RegExp(
			// Support: IE 9 - 11+
			// IE's :disabled selector does not pick up the children of disabled fieldsets
			":enabled|:disabled|\\[" +
				whitespace +
				"*name" +
				whitespace +
				"*=" +
				whitespace +
				`*(?:''|"")`,
		);
	var rtrimCSS = new RegExp(
		"^" + whitespace + "+|((?:^|[^\\\\])(?:\\\\.)*)" + whitespace + "+$",
		"g",
	);
	var escape = "\\\\[\\da-fA-F]{1,6}" + whitespace + "?|\\\\[^\\da-fA-F\\r\\n\\f]";
	var identifier = "(?:" + escape + "|[\\w-]|[^\\0-\\x7f])+";
	var rleadingCombinator = new RegExp(
		"^" + whitespace + "*([>+~]|" + whitespace + ")" + whitespace + "*",
	);
	var rdescend = new RegExp(whitespace + "|>");
	var rsibling = /[+~]/;
	var documentElement$1 = document$1.documentElement;
	var matches = documentElement$1.matches || documentElement$1.msMatchesSelector;
	function createCache() {
		var keys = [];
		function cache(key, value) {
			if (keys.push(key + " ") > jQuery2.expr.cacheLength) {
				delete cache[keys.shift()];
			}
			return (cache[key + " "] = value);
		}
		return cache;
	}
	function testContext(context) {
		return context && typeof context.querySelectorAll !== "undefined" && context;
	}
	var attributes =
		"\\[" +
		whitespace +
		"*(" +
		identifier +
		")(?:" +
		whitespace + // Operator (capture 2)
		"*([*^$|!~]?=)" +
		whitespace + // "Attribute values must be CSS identifiers [capture 5] or strings [capture 3 or capture 4]"
		`*(?:'((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)"|(` +
		identifier +
		"))|)" +
		whitespace +
		"*\\]";
	var pseudos =
		":(" +
		identifier +
		`)(?:\\((('((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)")|((?:\\\\.|[^\\\\()[\\]]|` +
		attributes +
		")*)|.*)\\)|)";
	var filterMatchExpr = {
		ID: new RegExp("^#(" + identifier + ")"),
		CLASS: new RegExp("^\\.(" + identifier + ")"),
		TAG: new RegExp("^(" + identifier + "|[*])"),
		ATTR: new RegExp("^" + attributes),
		PSEUDO: new RegExp("^" + pseudos),
		CHILD: new RegExp(
			"^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" +
				whitespace +
				"*(even|odd|(([+-]|)(\\d*)n|)" +
				whitespace +
				"*(?:([+-]|)" +
				whitespace +
				"*(\\d+)|))" +
				whitespace +
				"*\\)|)",
			"i",
		),
	};
	var rpseudo = new RegExp(pseudos);
	var runescape = new RegExp(
			"\\\\[\\da-fA-F]{1,6}" + whitespace + "?|\\\\([^\\da-fA-F\\r\\n\\f])",
			"g",
		),
		funescape = function (escape2, nonHex) {
			var codePoint = "0x" + escape2.slice(1) - 0;
			if (nonHex) {
				return nonHex;
			}
			if (!codePoint || codePoint > 1114111 || (codePoint >= 55296 && codePoint < 57344)) {
				return "\uFFFD";
			}
			return codePoint < 65536
				? String.fromCharCode(codePoint)
				: String.fromCharCode(
						((codePoint - 65536) >> 10) | 55296,
						((codePoint - 65536) & 1023) | 56320,
					);
		};
	function unescapeSelector(sel) {
		return sel.replace(runescape, funescape);
	}
	function selectorError(msg) {
		jQuery2.error("Syntax error, unrecognized expression: " + msg);
	}
	var rcomma = new RegExp("^" + whitespace + "*," + whitespace + "*");
	var tokenCache = createCache();
	function tokenize(selector, parseOnly) {
		var matched,
			match,
			tokens,
			type,
			soFar,
			groups,
			preFilters,
			cached = tokenCache[selector + " "];
		if (cached) {
			return parseOnly ? 0 : cached.slice(0);
		}
		soFar = selector;
		groups = [];
		preFilters = jQuery2.expr.preFilter;
		while (soFar) {
			if (!matched || (match = rcomma.exec(soFar))) {
				if (match) {
					soFar = soFar.slice(match[0].length) || soFar;
				}
				groups.push((tokens = []));
			}
			matched = false;
			if ((match = rleadingCombinator.exec(soFar))) {
				matched = match.shift();
				tokens.push({
					value: matched,
					// Cast descendant combinators to space
					type: match[0].replace(rtrimCSS, " "),
				});
				soFar = soFar.slice(matched.length);
			}
			for (type in filterMatchExpr) {
				if (
					(match = jQuery2.expr.match[type].exec(soFar)) &&
					(!preFilters[type] || (match = preFilters[type](match)))
				) {
					matched = match.shift();
					tokens.push({
						value: matched,
						type,
						matches: match,
					});
					soFar = soFar.slice(matched.length);
				}
			}
			if (!matched) {
				break;
			}
		}
		if (parseOnly) {
			return soFar.length;
		}
		return soFar
			? selectorError(selector)
			: // Cache the tokens
				tokenCache(selector, groups).slice(0);
	}
	var preFilter = {
		ATTR: function (match) {
			match[1] = unescapeSelector(match[1]);
			match[3] = unescapeSelector(match[3] || match[4] || match[5] || "");
			if (match[2] === "~=") {
				match[3] = " " + match[3] + " ";
			}
			return match.slice(0, 4);
		},
		CHILD: function (match) {
			match[1] = match[1].toLowerCase();
			if (match[1].slice(0, 3) === "nth") {
				if (!match[3]) {
					selectorError(match[0]);
				}
				match[4] = +(match[4]
					? match[5] + (match[6] || 1)
					: 2 * (match[3] === "even" || match[3] === "odd"));
				match[5] = +(match[7] + match[8] || match[3] === "odd");
			} else if (match[3]) {
				selectorError(match[0]);
			}
			return match;
		},
		PSEUDO: function (match) {
			var excess,
				unquoted = !match[6] && match[2];
			if (filterMatchExpr.CHILD.test(match[0])) {
				return null;
			}
			if (match[3]) {
				match[2] = match[4] || match[5] || "";
			} else if (
				unquoted &&
				rpseudo.test(unquoted) && // Get excess from tokenize (recursively)
				(excess = tokenize(unquoted, true)) && // advance to the next closing parenthesis
				(excess = unquoted.indexOf(")", unquoted.length - excess) - unquoted.length)
			) {
				match[0] = match[0].slice(0, excess);
				match[2] = unquoted.slice(0, excess);
			}
			return match.slice(0, 3);
		},
	};
	function toSelector(tokens) {
		var i2 = 0,
			len = tokens.length,
			selector = "";
		for (; i2 < len; i2++) {
			selector += tokens[i2].value;
		}
		return selector;
	}
	function access(elems, fn, key, value, chainable, emptyGet, raw) {
		var i2 = 0,
			len = elems.length,
			bulk = key == null;
		if (toType(key) === "object") {
			chainable = true;
			for (i2 in key) {
				access(elems, fn, i2, key[i2], true, emptyGet, raw);
			}
		} else if (value !== void 0) {
			chainable = true;
			if (typeof value !== "function") {
				raw = true;
			}
			if (bulk) {
				if (raw) {
					fn.call(elems, value);
					fn = null;
				} else {
					bulk = fn;
					fn = function (elem, _key, value2) {
						return bulk.call(jQuery2(elem), value2);
					};
				}
			}
			if (fn) {
				for (; i2 < len; i2++) {
					fn(elems[i2], key, raw ? value : value.call(elems[i2], i2, fn(elems[i2], key)));
				}
			}
		}
		if (chainable) {
			return elems;
		}
		if (bulk) {
			return fn.call(elems);
		}
		return len ? fn(elems[0], key) : emptyGet;
	}
	var rnothtmlwhite = /[^\x20\t\r\n\f]+/g;
	jQuery2.fn.extend({
		attr: function (name, value) {
			return access(this, jQuery2.attr, name, value, arguments.length > 1);
		},
		removeAttr: function (name) {
			return this.each(function () {
				jQuery2.removeAttr(this, name);
			});
		},
	});
	jQuery2.extend({
		attr: function (elem, name, value) {
			var ret,
				hooks,
				nType = elem.nodeType;
			if (nType === 3 || nType === 8 || nType === 2) {
				return;
			}
			if (typeof elem.getAttribute === "undefined") {
				return jQuery2.prop(elem, name, value);
			}
			if (nType !== 1 || !jQuery2.isXMLDoc(elem)) {
				hooks = jQuery2.attrHooks[name.toLowerCase()];
			}
			if (value !== void 0) {
				if (
					value === null || // For compat with previous handling of boolean attributes,
					// remove when `false` passed. For ARIA attributes -
					// many of which recognize a `"false"` value - continue to
					// set the `"false"` value as jQuery <4 did.
					(value === false && name.toLowerCase().indexOf("aria-") !== 0)
				) {
					jQuery2.removeAttr(elem, name);
					return;
				}
				if (hooks && "set" in hooks && (ret = hooks.set(elem, value, name)) !== void 0) {
					return ret;
				}
				elem.setAttribute(name, value);
				return value;
			}
			if (hooks && "get" in hooks && (ret = hooks.get(elem, name)) !== null) {
				return ret;
			}
			ret = elem.getAttribute(name);
			return ret == null ? void 0 : ret;
		},
		attrHooks: {},
		removeAttr: function (elem, value) {
			var i2,
				attrNames = value && value.match(rnothtmlwhite);
			if (attrNames && elem.nodeType === 1) {
				for (i2 = 0; i2 < attrNames.length; i2++) {
					elem.removeAttribute(attrNames[i2]);
				}
			}
		},
	});
	if (isIE) {
		jQuery2.attrHooks.type = {
			set: function (elem, value) {
				if (value === "radio" && nodeName(elem, "input")) {
					var val = elem.value;
					elem.setAttribute("type", value);
					if (val) {
						elem.value = val;
					}
					return value;
				}
			},
		};
	}
	var rcssescape = /^-$|([\0-\x1f\x7f]|^-?\d)|[^\x80-\uFFFF\w-]/g;
	function fcssescape(ch, asCodePoint) {
		if (asCodePoint) {
			if (ch === "\0") {
				return "\uFFFD";
			}
			return ch.slice(0, -1) + "\\" + ch.charCodeAt(ch.length - 1).toString(16) + " ";
		}
		return "\\" + ch;
	}
	jQuery2.escapeSelector = function (sel) {
		return (sel + "").replace(rcssescape, fcssescape);
	};
	var sort = arr.sort;
	var splice = arr.splice;
	var hasDuplicate;
	function sortOrder(a, b) {
		if (a == b) {
			hasDuplicate = true;
			return 0;
		}
		var compare = !a.compareDocumentPosition - !b.compareDocumentPosition;
		if (compare) {
			return compare;
		}
		compare =
			(a.ownerDocument || a) == (b.ownerDocument || b)
				? a.compareDocumentPosition(b)
				: // Otherwise we know they are disconnected
					1;
		if (compare & 1) {
			if (a == document$1 || (a.ownerDocument == document$1 && jQuery2.contains(document$1, a))) {
				return -1;
			}
			if (b == document$1 || (b.ownerDocument == document$1 && jQuery2.contains(document$1, b))) {
				return 1;
			}
			return 0;
		}
		return compare & 4 ? -1 : 1;
	}
	jQuery2.uniqueSort = function (results) {
		var i2,
			j = 1;
		hasDuplicate = false;
		sort.call(results, sortOrder);
		if (hasDuplicate) {
			for (i2 = 1; i2 < results.length; i2++) {
				if (results[i2] !== results[i2 - 1]) {
					results[j++] = results[i2];
				}
			}
			if (Array.isArray(results)) {
				results.length = j;
			} else {
				splice.call(results, j);
			}
		}
		return results;
	};
	jQuery2.fn.uniqueSort = function () {
		return this.pushStack(jQuery2.uniqueSort(slice.apply(this)));
	};
	var i,
		outermostContext,
		document,
		documentElement,
		documentIsHTML,
		dirruns = 0,
		done = 0,
		classCache = createCache(),
		compilerCache = createCache(),
		nonnativeSelectorCache = createCache(),
		rwhitespace = new RegExp(whitespace + "+", "g"),
		ridentifier = new RegExp("^" + identifier + "$"),
		matchExpr = jQuery2.extend(
			{
				// For use in libraries implementing .is()
				// We use this for POS matching in `select`
				needsContext: new RegExp(
					"^" +
						whitespace +
						"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" +
						whitespace +
						"*((?:-\\d)?\\d*)" +
						whitespace +
						"*\\)|)(?=[^-]|$)",
					"i",
				),
			},
			filterMatchExpr,
		),
		rinputs = /^(?:input|select|textarea|button)$/i,
		rheader = /^h\d$/i,
		rquickExpr = /^(?:#([\w-]+)|(\.?[a-z][\w-]*))$/i,
		unloadHandler = function () {
			setDocument();
		},
		inDisabledFieldset = addCombinator(
			function (elem) {
				return elem.disabled === true && nodeName(elem, "fieldset");
			},
			{ dir: "parentNode", next: "legend" },
		);
	function find(selector, context, results, seed) {
		var m,
			i2,
			elem,
			nid,
			match,
			groups,
			newSelector,
			newContext = context && context.ownerDocument,
			nodeType = context ? context.nodeType : 9;
		results = results || [];
		if (
			typeof selector !== "string" ||
			!selector ||
			(nodeType !== 1 && nodeType !== 9 && nodeType !== 11)
		) {
			return results;
		}
		if (!seed) {
			setDocument(context);
			context = context || document;
			if (documentIsHTML) {
				if (nodeType !== 11 && (match = rquickExpr.exec(selector))) {
					if ((m = match[1])) {
						if (nodeType === 9) {
							if ((elem = context.getElementById(m))) {
								push.call(results, elem);
							}
							return results;
						} else {
							if (
								newContext &&
								(elem = newContext.getElementById(m)) &&
								jQuery2.contains(context, elem)
							) {
								push.call(results, elem);
								return results;
							}
						}
					} else if (match[2]) {
						push.apply(results, context.querySelectorAll(selector));
						return results;
					}
				}
				if (!nonnativeSelectorCache[selector + " "] && (!rbuggyQSA || !rbuggyQSA.test(selector))) {
					newSelector = selector;
					newContext = context;
					if (nodeType === 1 && (rdescend.test(selector) || rleadingCombinator.test(selector))) {
						newContext = (rsibling.test(selector) && testContext(context.parentNode)) || context;
						if (newContext != context || isIE) {
							if ((nid = context.getAttribute("id"))) {
								nid = jQuery2.escapeSelector(nid);
							} else {
								context.setAttribute("id", (nid = jQuery2.expando));
							}
						}
						groups = tokenize(selector);
						i2 = groups.length;
						while (i2--) {
							groups[i2] = (nid ? "#" + nid : ":scope") + " " + toSelector(groups[i2]);
						}
						newSelector = groups.join(",");
					}
					try {
						push.apply(results, newContext.querySelectorAll(newSelector));
						return results;
					} catch (_qsaError) {
						nonnativeSelectorCache(selector, true);
					} finally {
						if (nid === jQuery2.expando) {
							context.removeAttribute("id");
						}
					}
				}
			}
		}
		return select(selector.replace(rtrimCSS, "$1"), context, results, seed);
	}
	function markFunction(fn) {
		fn[jQuery2.expando] = true;
		return fn;
	}
	function createInputPseudo(type) {
		return function (elem) {
			return nodeName(elem, "input") && elem.type === type;
		};
	}
	function createButtonPseudo(type) {
		return function (elem) {
			return (nodeName(elem, "input") || nodeName(elem, "button")) && elem.type === type;
		};
	}
	function createDisabledPseudo(disabled) {
		return function (elem) {
			if ("form" in elem) {
				if (elem.parentNode && elem.disabled === false) {
					if ("label" in elem) {
						if ("label" in elem.parentNode) {
							return elem.parentNode.disabled === disabled;
						} else {
							return elem.disabled === disabled;
						}
					}
					return (
						elem.isDisabled === disabled || // Where there is no isDisabled, check manually
						(elem.isDisabled !== !disabled && inDisabledFieldset(elem) === disabled)
					);
				}
				return elem.disabled === disabled;
			} else if ("label" in elem) {
				return elem.disabled === disabled;
			}
			return false;
		};
	}
	function createPositionalPseudo(fn) {
		return markFunction(function (argument) {
			argument = +argument;
			return markFunction(function (seed, matches2) {
				var j,
					matchIndexes = fn([], seed.length, argument),
					i2 = matchIndexes.length;
				while (i2--) {
					if (seed[(j = matchIndexes[i2])]) {
						seed[j] = !(matches2[j] = seed[j]);
					}
				}
			});
		});
	}
	function setDocument(node) {
		var subWindow,
			doc = node ? node.ownerDocument || node : document$1;
		if (doc == document || doc.nodeType !== 9) {
			return;
		}
		document = doc;
		documentElement = document.documentElement;
		documentIsHTML = !jQuery2.isXMLDoc(document);
		if (
			isIE &&
			document$1 != document &&
			(subWindow = document.defaultView) &&
			subWindow.top !== subWindow
		) {
			subWindow.addEventListener("unload", unloadHandler);
		}
	}
	find.matches = function (expr, elements) {
		return find(expr, null, null, elements);
	};
	find.matchesSelector = function (elem, expr) {
		setDocument(elem);
		if (
			documentIsHTML &&
			!nonnativeSelectorCache[expr + " "] &&
			(!rbuggyQSA || !rbuggyQSA.test(expr))
		) {
			try {
				return matches.call(elem, expr);
			} catch (e) {
				nonnativeSelectorCache(expr, true);
			}
		}
		return find(expr, document, null, [elem]).length > 0;
	};
	jQuery2.expr = {
		// Can be adjusted by the user
		cacheLength: 50,
		createPseudo: markFunction,
		match: matchExpr,
		find: {
			ID: function (id, context) {
				if (typeof context.getElementById !== "undefined" && documentIsHTML) {
					var elem = context.getElementById(id);
					return elem ? [elem] : [];
				}
			},
			TAG: function (tag, context) {
				if (isIE && rdoubleDash.test(tag)) {
					return [];
				}
				return context.querySelectorAll(tag === "*" ? tag : jQuery2.escapeSelector(tag));
			},
			CLASS: function (className, context) {
				if (documentIsHTML) {
					if (isIE && rdoubleDash.test(className)) {
						return context.getElementsByClassName(className);
					}
					return context.querySelectorAll("." + jQuery2.escapeSelector(className));
				}
			},
		},
		relative: {
			">": { dir: "parentNode", first: true },
			" ": { dir: "parentNode" },
			"+": { dir: "previousSibling", first: true },
			"~": { dir: "previousSibling" },
		},
		preFilter,
		filter: {
			ID: function (id) {
				var attrId = unescapeSelector(id);
				return function (elem) {
					return elem.getAttribute("id") === attrId;
				};
			},
			TAG: function (nodeNameSelector) {
				var expectedNodeName = unescapeSelector(nodeNameSelector).toLowerCase();
				return nodeNameSelector === "*"
					? function () {
							return true;
						}
					: function (elem) {
							return nodeName(elem, expectedNodeName);
						};
			},
			CLASS: function (className) {
				var pattern = classCache[className + " "];
				return (
					pattern ||
					((pattern = new RegExp(
						"(^|" + whitespace + ")" + className + "(" + whitespace + "|$)",
					)) &&
						classCache(className, function (elem) {
							return pattern.test(
								(typeof elem.className === "string" && elem.className) ||
									(typeof elem.getAttribute !== "undefined" && elem.getAttribute("class")) ||
									"",
							);
						}))
				);
			},
			ATTR: function (name, operator, check) {
				return function (elem) {
					var result = jQuery2.attr(elem, name);
					if (result == null) {
						return operator === "!=";
					}
					if (!operator) {
						return true;
					}
					result += "";
					if (operator === "=") {
						return result === check;
					}
					if (operator === "!=") {
						return result !== check;
					}
					if (operator === "^=") {
						return check && result.indexOf(check) === 0;
					}
					if (operator === "*=") {
						return check && result.indexOf(check) > -1;
					}
					if (operator === "$=") {
						return check && result.slice(-check.length) === check;
					}
					if (operator === "~=") {
						return (" " + result.replace(rwhitespace, " ") + " ").indexOf(check) > -1;
					}
					if (operator === "|=") {
						return result === check || result.slice(0, check.length + 1) === check + "-";
					}
					return false;
				};
			},
			CHILD: function (type, what, _argument, first, last) {
				var simple = type.slice(0, 3) !== "nth",
					forward = type.slice(-4) !== "last",
					ofType = what === "of-type";
				return first === 1 && last === 0
					? // Shortcut for :nth-*(n)
						function (elem) {
							return !!elem.parentNode;
						}
					: function (elem, _context, xml) {
							var cache,
								outerCache,
								node,
								nodeIndex,
								start,
								dir2 = simple !== forward ? "nextSibling" : "previousSibling",
								parent = elem.parentNode,
								name = ofType && elem.nodeName.toLowerCase(),
								useCache = !xml && !ofType,
								diff = false;
							if (parent) {
								if (simple) {
									while (dir2) {
										node = elem;
										while ((node = node[dir2])) {
											if (ofType ? nodeName(node, name) : node.nodeType === 1) {
												return false;
											}
										}
										start = dir2 = type === "only" && !start && "nextSibling";
									}
									return true;
								}
								start = [forward ? parent.firstChild : parent.lastChild];
								if (forward && useCache) {
									outerCache = parent[jQuery2.expando] || (parent[jQuery2.expando] = {});
									cache = outerCache[type] || [];
									nodeIndex = cache[0] === dirruns && cache[1];
									diff = nodeIndex && cache[2];
									node = nodeIndex && parent.childNodes[nodeIndex];
									while (
										(node =
											(++nodeIndex && node && node[dir2]) || // Fallback to seeking `elem` from the start
											(diff = nodeIndex = 0) ||
											start.pop())
									) {
										if (node.nodeType === 1 && ++diff && node === elem) {
											outerCache[type] = [dirruns, nodeIndex, diff];
											break;
										}
									}
								} else {
									if (useCache) {
										outerCache = elem[jQuery2.expando] || (elem[jQuery2.expando] = {});
										cache = outerCache[type] || [];
										nodeIndex = cache[0] === dirruns && cache[1];
										diff = nodeIndex;
									}
									if (diff === false) {
										while (
											(node =
												(++nodeIndex && node && node[dir2]) ||
												(diff = nodeIndex = 0) ||
												start.pop())
										) {
											if ((ofType ? nodeName(node, name) : node.nodeType === 1) && ++diff) {
												if (useCache) {
													outerCache = node[jQuery2.expando] || (node[jQuery2.expando] = {});
													outerCache[type] = [dirruns, diff];
												}
												if (node === elem) {
													break;
												}
											}
										}
									}
								}
								diff -= last;
								return diff === first || (diff % first === 0 && diff / first >= 0);
							}
						};
			},
			PSEUDO: function (pseudo, argument) {
				var fn =
					jQuery2.expr.pseudos[pseudo] ||
					jQuery2.expr.setFilters[pseudo.toLowerCase()] ||
					selectorError("unsupported pseudo: " + pseudo);
				if (fn[jQuery2.expando]) {
					return fn(argument);
				}
				return fn;
			},
		},
		pseudos: {
			// Potentially complex pseudos
			not: markFunction(function (selector) {
				var input = [],
					results = [],
					matcher = compile(selector.replace(rtrimCSS, "$1"));
				return matcher[jQuery2.expando]
					? markFunction(function (seed, matches2, _context, xml) {
							var elem,
								unmatched = matcher(seed, null, xml, []),
								i2 = seed.length;
							while (i2--) {
								if ((elem = unmatched[i2])) {
									seed[i2] = !(matches2[i2] = elem);
								}
							}
						})
					: function (elem, _context, xml) {
							input[0] = elem;
							matcher(input, null, xml, results);
							input[0] = null;
							return !results.pop();
						};
			}),
			has: markFunction(function (selector) {
				return function (elem) {
					return find(selector, elem).length > 0;
				};
			}),
			contains: markFunction(function (text) {
				text = unescapeSelector(text);
				return function (elem) {
					return (elem.textContent || jQuery2.text(elem)).indexOf(text) > -1;
				};
			}),
			// "Whether an element is represented by a :lang() selector
			// is based solely on the element's language value
			// being equal to the identifier C,
			// or beginning with the identifier C immediately followed by "-".
			// The matching of C against the element's language value is performed case-insensitively.
			// The identifier C does not have to be a valid language name."
			// https://www.w3.org/TR/selectors/#lang-pseudo
			lang: markFunction(function (lang) {
				if (!ridentifier.test(lang || "")) {
					selectorError("unsupported lang: " + lang);
				}
				lang = unescapeSelector(lang).toLowerCase();
				return function (elem) {
					var elemLang;
					do {
						if (
							(elemLang = documentIsHTML
								? elem.lang
								: elem.getAttribute("xml:lang") || elem.getAttribute("lang"))
						) {
							elemLang = elemLang.toLowerCase();
							return elemLang === lang || elemLang.indexOf(lang + "-") === 0;
						}
					} while ((elem = elem.parentNode) && elem.nodeType === 1);
					return false;
				};
			}),
			// Miscellaneous
			target: function (elem) {
				var hash = window2.location && window2.location.hash;
				return hash && hash.slice(1) === elem.id;
			},
			root: function (elem) {
				return elem === documentElement;
			},
			focus: function (elem) {
				return (
					elem === document.activeElement &&
					document.hasFocus() &&
					!!(elem.type || elem.href || ~elem.tabIndex)
				);
			},
			// Boolean properties
			enabled: createDisabledPseudo(false),
			disabled: createDisabledPseudo(true),
			checked: function (elem) {
				return (
					(nodeName(elem, "input") && !!elem.checked) ||
					(nodeName(elem, "option") && !!elem.selected)
				);
			},
			selected: function (elem) {
				if (isIE && elem.parentNode) {
					elem.parentNode.selectedIndex;
				}
				return elem.selected === true;
			},
			// Contents
			empty: function (elem) {
				for (elem = elem.firstChild; elem; elem = elem.nextSibling) {
					if (elem.nodeType < 6) {
						return false;
					}
				}
				return true;
			},
			parent: function (elem) {
				return !jQuery2.expr.pseudos.empty(elem);
			},
			// Element/input types
			header: function (elem) {
				return rheader.test(elem.nodeName);
			},
			input: function (elem) {
				return rinputs.test(elem.nodeName);
			},
			button: function (elem) {
				return (nodeName(elem, "input") && elem.type === "button") || nodeName(elem, "button");
			},
			text: function (elem) {
				return nodeName(elem, "input") && elem.type === "text";
			},
			// Position-in-collection
			first: createPositionalPseudo(function () {
				return [0];
			}),
			last: createPositionalPseudo(function (_matchIndexes, length) {
				return [length - 1];
			}),
			eq: createPositionalPseudo(function (_matchIndexes, length, argument) {
				return [argument < 0 ? argument + length : argument];
			}),
			even: createPositionalPseudo(function (matchIndexes, length) {
				var i2 = 0;
				for (; i2 < length; i2 += 2) {
					matchIndexes.push(i2);
				}
				return matchIndexes;
			}),
			odd: createPositionalPseudo(function (matchIndexes, length) {
				var i2 = 1;
				for (; i2 < length; i2 += 2) {
					matchIndexes.push(i2);
				}
				return matchIndexes;
			}),
			lt: createPositionalPseudo(function (matchIndexes, length, argument) {
				var i2;
				if (argument < 0) {
					i2 = argument + length;
				} else if (argument > length) {
					i2 = length;
				} else {
					i2 = argument;
				}
				for (; --i2 >= 0;) {
					matchIndexes.push(i2);
				}
				return matchIndexes;
			}),
			gt: createPositionalPseudo(function (matchIndexes, length, argument) {
				var i2 = argument < 0 ? argument + length : argument;
				for (; ++i2 < length;) {
					matchIndexes.push(i2);
				}
				return matchIndexes;
			}),
		},
	};
	jQuery2.expr.pseudos.nth = jQuery2.expr.pseudos.eq;
	for (i in { radio: true, checkbox: true, file: true, password: true, image: true }) {
		jQuery2.expr.pseudos[i] = createInputPseudo(i);
	}
	for (i in { submit: true, reset: true }) {
		jQuery2.expr.pseudos[i] = createButtonPseudo(i);
	}
	function setFilters() {}
	setFilters.prototype = jQuery2.expr.pseudos;
	jQuery2.expr.setFilters = new setFilters();
	function addCombinator(matcher, combinator, base) {
		var dir2 = combinator.dir,
			skip = combinator.next,
			key = skip || dir2,
			checkNonElements = base && key === "parentNode",
			doneName = done++;
		return combinator.first
			? // Check against closest ancestor/preceding element
				function (elem, context, xml) {
					while ((elem = elem[dir2])) {
						if (elem.nodeType === 1 || checkNonElements) {
							return matcher(elem, context, xml);
						}
					}
					return false;
				}
			: // Check against all ancestor/preceding elements
				function (elem, context, xml) {
					var oldCache,
						outerCache,
						newCache = [dirruns, doneName];
					if (xml) {
						while ((elem = elem[dir2])) {
							if (elem.nodeType === 1 || checkNonElements) {
								if (matcher(elem, context, xml)) {
									return true;
								}
							}
						}
					} else {
						while ((elem = elem[dir2])) {
							if (elem.nodeType === 1 || checkNonElements) {
								outerCache = elem[jQuery2.expando] || (elem[jQuery2.expando] = {});
								if (skip && nodeName(elem, skip)) {
									elem = elem[dir2] || elem;
								} else if (
									(oldCache = outerCache[key]) &&
									oldCache[0] === dirruns &&
									oldCache[1] === doneName
								) {
									return (newCache[2] = oldCache[2]);
								} else {
									outerCache[key] = newCache;
									if ((newCache[2] = matcher(elem, context, xml))) {
										return true;
									}
								}
							}
						}
					}
					return false;
				};
	}
	function elementMatcher(matchers) {
		return matchers.length > 1
			? function (elem, context, xml) {
					var i2 = matchers.length;
					while (i2--) {
						if (!matchers[i2](elem, context, xml)) {
							return false;
						}
					}
					return true;
				}
			: matchers[0];
	}
	function multipleContexts(selector, contexts, results) {
		var i2 = 0,
			len = contexts.length;
		for (; i2 < len; i2++) {
			find(selector, contexts[i2], results);
		}
		return results;
	}
	function condense(unmatched, map, filter, context, xml) {
		var elem,
			newUnmatched = [],
			i2 = 0,
			len = unmatched.length,
			mapped = map != null;
		for (; i2 < len; i2++) {
			if ((elem = unmatched[i2])) {
				if (!filter || filter(elem, context, xml)) {
					newUnmatched.push(elem);
					if (mapped) {
						map.push(i2);
					}
				}
			}
		}
		return newUnmatched;
	}
	function setMatcher(preFilter2, selector, matcher, postFilter, postFinder, postSelector) {
		if (postFilter && !postFilter[jQuery2.expando]) {
			postFilter = setMatcher(postFilter);
		}
		if (postFinder && !postFinder[jQuery2.expando]) {
			postFinder = setMatcher(postFinder, postSelector);
		}
		return markFunction(function (seed, results, context, xml) {
			var temp,
				i2,
				elem,
				matcherOut,
				preMap = [],
				postMap = [],
				preexisting = results.length,
				elems =
					seed || multipleContexts(selector || "*", context.nodeType ? [context] : context, []),
				matcherIn =
					preFilter2 && (seed || !selector)
						? condense(elems, preMap, preFilter2, context, xml)
						: elems;
			if (matcher) {
				matcherOut =
					postFinder || (seed ? preFilter2 : preexisting || postFilter)
						? // ...intermediate processing is necessary
							[]
						: // ...otherwise use results directly
							results;
				matcher(matcherIn, matcherOut, context, xml);
			} else {
				matcherOut = matcherIn;
			}
			if (postFilter) {
				temp = condense(matcherOut, postMap);
				postFilter(temp, [], context, xml);
				i2 = temp.length;
				while (i2--) {
					if ((elem = temp[i2])) {
						matcherOut[postMap[i2]] = !(matcherIn[postMap[i2]] = elem);
					}
				}
			}
			if (seed) {
				if (postFinder || preFilter2) {
					if (postFinder) {
						temp = [];
						i2 = matcherOut.length;
						while (i2--) {
							if ((elem = matcherOut[i2])) {
								temp.push((matcherIn[i2] = elem));
							}
						}
						postFinder(null, (matcherOut = []), temp, xml);
					}
					i2 = matcherOut.length;
					while (i2--) {
						if (
							(elem = matcherOut[i2]) &&
							(temp = postFinder ? indexOf.call(seed, elem) : preMap[i2]) > -1
						) {
							seed[temp] = !(results[temp] = elem);
						}
					}
				}
			} else {
				matcherOut = condense(
					matcherOut === results ? matcherOut.splice(preexisting, matcherOut.length) : matcherOut,
				);
				if (postFinder) {
					postFinder(null, results, matcherOut, xml);
				} else {
					push.apply(results, matcherOut);
				}
			}
		});
	}
	function matcherFromTokens(tokens) {
		var checkContext,
			matcher,
			j,
			len = tokens.length,
			leadingRelative = jQuery2.expr.relative[tokens[0].type],
			implicitRelative = leadingRelative || jQuery2.expr.relative[" "],
			i2 = leadingRelative ? 1 : 0,
			matchContext = addCombinator(
				function (elem) {
					return elem === checkContext;
				},
				implicitRelative,
				true,
			),
			matchAnyContext = addCombinator(
				function (elem) {
					return indexOf.call(checkContext, elem) > -1;
				},
				implicitRelative,
				true,
			),
			matchers = [
				function (elem, context, xml) {
					var ret =
						(!leadingRelative && (xml || context != outermostContext)) ||
						((checkContext = context).nodeType
							? matchContext(elem, context, xml)
							: matchAnyContext(elem, context, xml));
					checkContext = null;
					return ret;
				},
			];
		for (; i2 < len; i2++) {
			if ((matcher = jQuery2.expr.relative[tokens[i2].type])) {
				matchers = [addCombinator(elementMatcher(matchers), matcher)];
			} else {
				matcher = jQuery2.expr.filter[tokens[i2].type].apply(null, tokens[i2].matches);
				if (matcher[jQuery2.expando]) {
					j = ++i2;
					for (; j < len; j++) {
						if (jQuery2.expr.relative[tokens[j].type]) {
							break;
						}
					}
					return setMatcher(
						i2 > 1 && elementMatcher(matchers),
						i2 > 1 &&
							toSelector(
								// If the preceding token was a descendant combinator, insert an implicit any-element `*`
								tokens.slice(0, i2 - 1).concat({ value: tokens[i2 - 2].type === " " ? "*" : "" }),
							).replace(rtrimCSS, "$1"),
						matcher,
						i2 < j && matcherFromTokens(tokens.slice(i2, j)),
						j < len && matcherFromTokens((tokens = tokens.slice(j))),
						j < len && toSelector(tokens),
					);
				}
				matchers.push(matcher);
			}
		}
		return elementMatcher(matchers);
	}
	function matcherFromGroupMatchers(elementMatchers, setMatchers) {
		var bySet = setMatchers.length > 0,
			byElement = elementMatchers.length > 0,
			superMatcher = function (seed, context, xml, results, outermost) {
				var elem,
					j = 0,
					i2 = "0",
					matchedCount = 0,
					unmatched = seed && [],
					setMatched = [],
					contextBackup = outermostContext,
					elems = seed || (byElement && jQuery2.expr.find.TAG("*", outermost)),
					dirrunsUnique = (dirruns += contextBackup == null ? 1 : Math.random() || 0.1);
				if (outermost) {
					outermostContext = context == document || context || outermost;
				}
				for (; i2 < elems.length; i2++) {
					elem = elems[i2];
					if (byElement && elem) {
						if (!context && elem.ownerDocument != document) {
							setDocument(elem);
							xml = !documentIsHTML;
						}
						for (j = 0; j < elementMatchers.length; j++) {
							if (elementMatchers[j](elem, context || document, xml)) {
								push.call(results, elem);
								break;
							}
						}
						if (outermost) {
							dirruns = dirrunsUnique;
						}
					}
					if (bySet) {
						if ((elem = j >= elementMatchers.length && elem)) {
							matchedCount--;
						}
						if (seed) {
							unmatched.push(elem);
						}
					}
				}
				matchedCount += i2;
				if (bySet && i2 !== matchedCount) {
					for (j = 0; j < setMatchers.length; j++) {
						setMatchers[j](unmatched, setMatched, context, xml);
					}
					if (seed) {
						if (matchedCount > 0) {
							while (i2--) {
								if (!(unmatched[i2] || setMatched[i2])) {
									setMatched[i2] = pop.call(results);
								}
							}
						}
						setMatched = condense(setMatched);
					}
					push.apply(results, setMatched);
					if (
						outermost &&
						!seed &&
						setMatched.length > 0 &&
						matchedCount + setMatchers.length > 1
					) {
						jQuery2.uniqueSort(results);
					}
				}
				if (outermost) {
					dirruns = dirrunsUnique;
					outermostContext = contextBackup;
				}
				return unmatched;
			};
		return bySet ? markFunction(superMatcher) : superMatcher;
	}
	function compile(selector, match) {
		var i2,
			setMatchers = [],
			elementMatchers = [],
			cached = compilerCache[selector + " "];
		if (!cached) {
			if (!match) {
				match = tokenize(selector);
			}
			i2 = match.length;
			while (i2--) {
				cached = matcherFromTokens(match[i2]);
				if (cached[jQuery2.expando]) {
					setMatchers.push(cached);
				} else {
					elementMatchers.push(cached);
				}
			}
			cached = compilerCache(selector, matcherFromGroupMatchers(elementMatchers, setMatchers));
			cached.selector = selector;
		}
		return cached;
	}
	function select(selector, context, results, seed) {
		var i2,
			tokens,
			token,
			type,
			find2,
			compiled = typeof selector === "function" && selector,
			match = !seed && tokenize((selector = compiled.selector || selector));
		results = results || [];
		if (match.length === 1) {
			tokens = match[0] = match[0].slice(0);
			if (
				tokens.length > 2 &&
				(token = tokens[0]).type === "ID" &&
				context.nodeType === 9 &&
				documentIsHTML &&
				jQuery2.expr.relative[tokens[1].type]
			) {
				context = (jQuery2.expr.find.ID(unescapeSelector(token.matches[0]), context) || [])[0];
				if (!context) {
					return results;
				} else if (compiled) {
					context = context.parentNode;
				}
				selector = selector.slice(tokens.shift().value.length);
			}
			i2 = matchExpr.needsContext.test(selector) ? 0 : tokens.length;
			while (i2--) {
				token = tokens[i2];
				if (jQuery2.expr.relative[(type = token.type)]) {
					break;
				}
				if ((find2 = jQuery2.expr.find[type])) {
					if (
						(seed = find2(
							unescapeSelector(token.matches[0]),
							(rsibling.test(tokens[0].type) && testContext(context.parentNode)) || context,
						))
					) {
						tokens.splice(i2, 1);
						selector = seed.length && toSelector(tokens);
						if (!selector) {
							push.apply(results, seed);
							return results;
						}
						break;
					}
				}
			}
		}
		(compiled || compile(selector, match))(
			seed,
			context,
			!documentIsHTML,
			results,
			!context || (rsibling.test(selector) && testContext(context.parentNode)) || context,
		);
		return results;
	}
	setDocument();
	jQuery2.find = find;
	find.compile = compile;
	find.select = select;
	find.setDocument = setDocument;
	find.tokenize = tokenize;
	function dir(elem, dir2, until) {
		var matched = [],
			truncate = until !== void 0;
		while ((elem = elem[dir2]) && elem.nodeType !== 9) {
			if (elem.nodeType === 1) {
				if (truncate && jQuery2(elem).is(until)) {
					break;
				}
				matched.push(elem);
			}
		}
		return matched;
	}
	function siblings(n, elem) {
		var matched = [];
		for (; n; n = n.nextSibling) {
			if (n.nodeType === 1 && n !== elem) {
				matched.push(n);
			}
		}
		return matched;
	}
	var rneedsContext = jQuery2.expr.match.needsContext;
	var rsingleTag = /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;
	function isObviousHtml(input) {
		return input[0] === "<" && input[input.length - 1] === ">" && input.length >= 3;
	}
	function winnow(elements, qualifier, not) {
		if (typeof qualifier === "function") {
			return jQuery2.grep(elements, function (elem, i2) {
				return !!qualifier.call(elem, i2, elem) !== not;
			});
		}
		if (qualifier.nodeType) {
			return jQuery2.grep(elements, function (elem) {
				return (elem === qualifier) !== not;
			});
		}
		if (typeof qualifier !== "string") {
			return jQuery2.grep(elements, function (elem) {
				return indexOf.call(qualifier, elem) > -1 !== not;
			});
		}
		return jQuery2.filter(qualifier, elements, not);
	}
	jQuery2.filter = function (expr, elems, not) {
		var elem = elems[0];
		if (not) {
			expr = ":not(" + expr + ")";
		}
		if (elems.length === 1 && elem.nodeType === 1) {
			return jQuery2.find.matchesSelector(elem, expr) ? [elem] : [];
		}
		return jQuery2.find.matches(
			expr,
			jQuery2.grep(elems, function (elem2) {
				return elem2.nodeType === 1;
			}),
		);
	};
	jQuery2.fn.extend({
		find: function (selector) {
			var i2,
				ret,
				len = this.length,
				self = this;
			if (typeof selector !== "string") {
				return this.pushStack(
					jQuery2(selector).filter(function () {
						for (i2 = 0; i2 < len; i2++) {
							if (jQuery2.contains(self[i2], this)) {
								return true;
							}
						}
					}),
				);
			}
			ret = this.pushStack([]);
			for (i2 = 0; i2 < len; i2++) {
				jQuery2.find(selector, self[i2], ret);
			}
			return len > 1 ? jQuery2.uniqueSort(ret) : ret;
		},
		filter: function (selector) {
			return this.pushStack(winnow(this, selector || [], false));
		},
		not: function (selector) {
			return this.pushStack(winnow(this, selector || [], true));
		},
		is: function (selector) {
			return !!winnow(
				this,
				// If this is a positional/relative selector, check membership in the returned set
				// so $("p:first").is("p:last") won't return true for a doc with two "p".
				typeof selector === "string" && rneedsContext.test(selector)
					? jQuery2(selector)
					: selector || [],
				false,
			).length;
		},
	});
	var rootjQuery,
		rhtmlOrId = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/,
		init = (jQuery2.fn.init = function (selector, context) {
			var match, elem;
			if (!selector) {
				return this;
			}
			if (selector.nodeType) {
				this[0] = selector;
				this.length = 1;
				return this;
			} else if (typeof selector === "function") {
				return rootjQuery.ready !== void 0
					? rootjQuery.ready(selector)
					: // Execute immediately if ready is not present
						selector(jQuery2);
			} else {
				match = selector + "";
				if (isObviousHtml(match)) {
					match = [null, selector, null];
				} else if (typeof selector === "string") {
					match = rhtmlOrId.exec(selector);
				} else {
					return jQuery2.makeArray(selector, this);
				}
				if (match && (match[1] || !context)) {
					if (match[1]) {
						context = context instanceof jQuery2 ? context[0] : context;
						jQuery2.merge(
							this,
							jQuery2.parseHTML(
								match[1],
								context && context.nodeType ? context.ownerDocument || context : document$1,
								true,
							),
						);
						if (rsingleTag.test(match[1]) && jQuery2.isPlainObject(context)) {
							for (match in context) {
								if (typeof this[match] === "function") {
									this[match](context[match]);
								} else {
									this.attr(match, context[match]);
								}
							}
						}
						return this;
					} else {
						elem = document$1.getElementById(match[2]);
						if (elem) {
							this[0] = elem;
							this.length = 1;
						}
						return this;
					}
				} else if (!context || context.jquery) {
					return (context || rootjQuery).find(selector);
				} else {
					return this.constructor(context).find(selector);
				}
			}
		});
	init.prototype = jQuery2.fn;
	rootjQuery = jQuery2(document$1);
	var rparentsprev = /^(?:parents|prev(?:Until|All))/,
		guaranteedUnique = {
			children: true,
			contents: true,
			next: true,
			prev: true,
		};
	jQuery2.fn.extend({
		has: function (target) {
			var targets = jQuery2(target, this),
				l = targets.length;
			return this.filter(function () {
				var i2 = 0;
				for (; i2 < l; i2++) {
					if (jQuery2.contains(this, targets[i2])) {
						return true;
					}
				}
			});
		},
		closest: function (selectors, context) {
			var cur,
				i2 = 0,
				l = this.length,
				matched = [],
				targets = typeof selectors !== "string" && jQuery2(selectors);
			if (!rneedsContext.test(selectors)) {
				for (; i2 < l; i2++) {
					for (cur = this[i2]; cur && cur !== context; cur = cur.parentNode) {
						if (
							cur.nodeType < 11 &&
							(targets
								? targets.index(cur) > -1
								: // Don't pass non-elements to jQuery#find
									cur.nodeType === 1 && jQuery2.find.matchesSelector(cur, selectors))
						) {
							matched.push(cur);
							break;
						}
					}
				}
			}
			return this.pushStack(matched.length > 1 ? jQuery2.uniqueSort(matched) : matched);
		},
		// Determine the position of an element within the set
		index: function (elem) {
			if (!elem) {
				return this[0] && this[0].parentNode ? this.first().prevAll().length : -1;
			}
			if (typeof elem === "string") {
				return indexOf.call(jQuery2(elem), this[0]);
			}
			return indexOf.call(
				this,
				// If it receives a jQuery object, the first element is used
				elem.jquery ? elem[0] : elem,
			);
		},
		add: function (selector, context) {
			return this.pushStack(
				jQuery2.uniqueSort(jQuery2.merge(this.get(), jQuery2(selector, context))),
			);
		},
		addBack: function (selector) {
			return this.add(selector == null ? this.prevObject : this.prevObject.filter(selector));
		},
	});
	function sibling(cur, dir2) {
		while ((cur = cur[dir2]) && cur.nodeType !== 1) {}
		return cur;
	}
	jQuery2.each(
		{
			parent: function (elem) {
				var parent = elem.parentNode;
				return parent && parent.nodeType !== 11 ? parent : null;
			},
			parents: function (elem) {
				return dir(elem, "parentNode");
			},
			parentsUntil: function (elem, _i, until) {
				return dir(elem, "parentNode", until);
			},
			next: function (elem) {
				return sibling(elem, "nextSibling");
			},
			prev: function (elem) {
				return sibling(elem, "previousSibling");
			},
			nextAll: function (elem) {
				return dir(elem, "nextSibling");
			},
			prevAll: function (elem) {
				return dir(elem, "previousSibling");
			},
			nextUntil: function (elem, _i, until) {
				return dir(elem, "nextSibling", until);
			},
			prevUntil: function (elem, _i, until) {
				return dir(elem, "previousSibling", until);
			},
			siblings: function (elem) {
				return siblings((elem.parentNode || {}).firstChild, elem);
			},
			children: function (elem) {
				return siblings(elem.firstChild);
			},
			contents: function (elem) {
				if (
					elem.contentDocument != null && // Support: IE 11+
					// <object> elements with no `data` attribute has an object
					// `contentDocument` with a `null` prototype.
					getProto(elem.contentDocument)
				) {
					return elem.contentDocument;
				}
				if (nodeName(elem, "template")) {
					elem = elem.content || elem;
				}
				return jQuery2.merge([], elem.childNodes);
			},
		},
		function (name, fn) {
			jQuery2.fn[name] = function (until, selector) {
				var matched = jQuery2.map(this, fn, until);
				if (name.slice(-5) !== "Until") {
					selector = until;
				}
				if (selector && typeof selector === "string") {
					matched = jQuery2.filter(selector, matched);
				}
				if (this.length > 1) {
					if (!guaranteedUnique[name]) {
						jQuery2.uniqueSort(matched);
					}
					if (rparentsprev.test(name)) {
						matched.reverse();
					}
				}
				return this.pushStack(matched);
			};
		},
	);
	function createOptions(options) {
		var object = {};
		jQuery2.each(options.match(rnothtmlwhite) || [], function (_, flag) {
			object[flag] = true;
		});
		return object;
	}
	jQuery2.Callbacks = function (options) {
		options = typeof options === "string" ? createOptions(options) : jQuery2.extend({}, options);
		var firing,
			memory,
			fired,
			locked,
			list = [],
			queue = [],
			firingIndex = -1,
			fire = function () {
				locked = locked || options.once;
				fired = firing = true;
				for (; queue.length; firingIndex = -1) {
					memory = queue.shift();
					while (++firingIndex < list.length) {
						if (list[firingIndex].apply(memory[0], memory[1]) === false && options.stopOnFalse) {
							firingIndex = list.length;
							memory = false;
						}
					}
				}
				if (!options.memory) {
					memory = false;
				}
				firing = false;
				if (locked) {
					if (memory) {
						list = [];
					} else {
						list = "";
					}
				}
			},
			self = {
				// Add a callback or a collection of callbacks to the list
				add: function () {
					if (list) {
						if (memory && !firing) {
							firingIndex = list.length - 1;
							queue.push(memory);
						}
						(function add(args) {
							jQuery2.each(args, function (_, arg) {
								if (typeof arg === "function") {
									if (!options.unique || !self.has(arg)) {
										list.push(arg);
									}
								} else if (arg && arg.length && toType(arg) !== "string") {
									add(arg);
								}
							});
						})(arguments);
						if (memory && !firing) {
							fire();
						}
					}
					return this;
				},
				// Remove a callback from the list
				remove: function () {
					jQuery2.each(arguments, function (_, arg) {
						var index;
						while ((index = jQuery2.inArray(arg, list, index)) > -1) {
							list.splice(index, 1);
							if (index <= firingIndex) {
								firingIndex--;
							}
						}
					});
					return this;
				},
				// Check if a given callback is in the list.
				// If no argument is given, return whether or not list has callbacks attached.
				has: function (fn) {
					return fn ? jQuery2.inArray(fn, list) > -1 : list.length > 0;
				},
				// Remove all callbacks from the list
				empty: function () {
					if (list) {
						list = [];
					}
					return this;
				},
				// Disable .fire and .add
				// Abort any current/pending executions
				// Clear all callbacks and values
				disable: function () {
					locked = queue = [];
					list = memory = "";
					return this;
				},
				disabled: function () {
					return !list;
				},
				// Disable .fire
				// Also disable .add unless we have memory (since it would have no effect)
				// Abort any pending executions
				lock: function () {
					locked = queue = [];
					if (!memory && !firing) {
						list = memory = "";
					}
					return this;
				},
				locked: function () {
					return !!locked;
				},
				// Call all callbacks with the given context and arguments
				fireWith: function (context, args) {
					if (!locked) {
						args = args || [];
						args = [context, args.slice ? args.slice() : args];
						queue.push(args);
						if (!firing) {
							fire();
						}
					}
					return this;
				},
				// Call all the callbacks with the given arguments
				fire: function () {
					self.fireWith(this, arguments);
					return this;
				},
				// To know if the callbacks have already been called at least once
				fired: function () {
					return !!fired;
				},
			};
		return self;
	};
	function Identity(v) {
		return v;
	}
	function Thrower(ex) {
		throw ex;
	}
	function adoptValue(value, resolve, reject, noValue) {
		var method;
		try {
			if (value && typeof (method = value.promise) === "function") {
				method.call(value).done(resolve).fail(reject);
			} else if (value && typeof (method = value.then) === "function") {
				method.call(value, resolve, reject);
			} else {
				resolve.apply(void 0, [value].slice(noValue));
			}
		} catch (value2) {
			reject(value2);
		}
	}
	jQuery2.extend({
		Deferred: function (func) {
			var tuples = [
					// action, add listener, callbacks,
					// ... .then handlers, argument index, [final state]
					["notify", "progress", jQuery2.Callbacks("memory"), jQuery2.Callbacks("memory"), 2],
					[
						"resolve",
						"done",
						jQuery2.Callbacks("once memory"),
						jQuery2.Callbacks("once memory"),
						0,
						"resolved",
					],
					[
						"reject",
						"fail",
						jQuery2.Callbacks("once memory"),
						jQuery2.Callbacks("once memory"),
						1,
						"rejected",
					],
				],
				state = "pending",
				promise = {
					state: function () {
						return state;
					},
					always: function () {
						deferred.done(arguments).fail(arguments);
						return this;
					},
					catch: function (fn) {
						return promise.then(null, fn);
					},
					// Keep pipe for back-compat
					pipe: function () {
						var fns = arguments;
						return jQuery2
							.Deferred(function (newDefer) {
								jQuery2.each(tuples, function (_i, tuple) {
									var fn = typeof fns[tuple[4]] === "function" && fns[tuple[4]];
									deferred[tuple[1]](function () {
										var returned = fn && fn.apply(this, arguments);
										if (returned && typeof returned.promise === "function") {
											returned
												.promise()
												.progress(newDefer.notify)
												.done(newDefer.resolve)
												.fail(newDefer.reject);
										} else {
											newDefer[tuple[0] + "With"](this, fn ? [returned] : arguments);
										}
									});
								});
								fns = null;
							})
							.promise();
					},
					then: function (onFulfilled, onRejected, onProgress) {
						var maxDepth = 0;
						function resolve(depth, deferred2, handler, special) {
							return function () {
								var that = this,
									args = arguments,
									mightThrow = function () {
										var returned, then;
										if (depth < maxDepth) {
											return;
										}
										returned = handler.apply(that, args);
										if (returned === deferred2.promise()) {
											throw new TypeError("Thenable self-resolution");
										}
										then =
											returned && // Support: Promises/A+ section 2.3.4
											// https://promisesaplus.com/#point-64
											// Only check objects and functions for thenability
											(typeof returned === "object" || typeof returned === "function") &&
											returned.then;
										if (typeof then === "function") {
											if (special) {
												then.call(
													returned,
													resolve(maxDepth, deferred2, Identity, special),
													resolve(maxDepth, deferred2, Thrower, special),
												);
											} else {
												maxDepth++;
												then.call(
													returned,
													resolve(maxDepth, deferred2, Identity, special),
													resolve(maxDepth, deferred2, Thrower, special),
													resolve(maxDepth, deferred2, Identity, deferred2.notifyWith),
												);
											}
										} else {
											if (handler !== Identity) {
												that = void 0;
												args = [returned];
											}
											(special || deferred2.resolveWith)(that, args);
										}
									},
									process = special
										? mightThrow
										: function () {
												try {
													mightThrow();
												} catch (e) {
													if (jQuery2.Deferred.exceptionHook) {
														jQuery2.Deferred.exceptionHook(e, process.error);
													}
													if (depth + 1 >= maxDepth) {
														if (handler !== Thrower) {
															that = void 0;
															args = [e];
														}
														deferred2.rejectWith(that, args);
													}
												}
											};
								if (depth) {
									process();
								} else {
									if (jQuery2.Deferred.getErrorHook) {
										process.error = jQuery2.Deferred.getErrorHook();
									}
									window2.setTimeout(process);
								}
							};
						}
						return jQuery2
							.Deferred(function (newDefer) {
								tuples[0][3].add(
									resolve(
										0,
										newDefer,
										typeof onProgress === "function" ? onProgress : Identity,
										newDefer.notifyWith,
									),
								);
								tuples[1][3].add(
									resolve(0, newDefer, typeof onFulfilled === "function" ? onFulfilled : Identity),
								);
								tuples[2][3].add(
									resolve(0, newDefer, typeof onRejected === "function" ? onRejected : Thrower),
								);
							})
							.promise();
					},
					// Get a promise for this deferred
					// If obj is provided, the promise aspect is added to the object
					promise: function (obj) {
						return obj != null ? jQuery2.extend(obj, promise) : promise;
					},
				},
				deferred = {};
			jQuery2.each(tuples, function (i2, tuple) {
				var list = tuple[2],
					stateString = tuple[5];
				promise[tuple[1]] = list.add;
				if (stateString) {
					list.add(
						function () {
							state = stateString;
						},
						// rejected_callbacks.disable
						// fulfilled_callbacks.disable
						tuples[3 - i2][2].disable,
						// rejected_handlers.disable
						// fulfilled_handlers.disable
						tuples[3 - i2][3].disable,
						// progress_callbacks.lock
						tuples[0][2].lock,
						// progress_handlers.lock
						tuples[0][3].lock,
					);
				}
				list.add(tuple[3].fire);
				deferred[tuple[0]] = function () {
					deferred[tuple[0] + "With"](this === deferred ? void 0 : this, arguments);
					return this;
				};
				deferred[tuple[0] + "With"] = list.fireWith;
			});
			promise.promise(deferred);
			if (func) {
				func.call(deferred, deferred);
			}
			return deferred;
		},
		// Deferred helper
		when: function (singleValue) {
			var remaining = arguments.length,
				i2 = remaining,
				resolveContexts = Array(i2),
				resolveValues = slice.call(arguments),
				primary = jQuery2.Deferred(),
				updateFunc = function (i3) {
					return function (value) {
						resolveContexts[i3] = this;
						resolveValues[i3] = arguments.length > 1 ? slice.call(arguments) : value;
						if (!--remaining) {
							primary.resolveWith(resolveContexts, resolveValues);
						}
					};
				};
			if (remaining <= 1) {
				adoptValue(singleValue, primary.done(updateFunc(i2)).resolve, primary.reject, !remaining);
				if (
					primary.state() === "pending" ||
					typeof (resolveValues[i2] && resolveValues[i2].then) === "function"
				) {
					return primary.then();
				}
			}
			while (i2--) {
				adoptValue(resolveValues[i2], updateFunc(i2), primary.reject);
			}
			return primary.promise();
		},
	});
	var rerrorNames = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
	jQuery2.Deferred.exceptionHook = function (error, asyncError) {
		if (error && rerrorNames.test(error.name)) {
			window2.console.warn("jQuery.Deferred exception", error, asyncError);
		}
	};
	jQuery2.readyException = function (error) {
		window2.setTimeout(function () {
			throw error;
		});
	};
	var readyList = jQuery2.Deferred();
	jQuery2.fn.ready = function (fn) {
		readyList.then(fn).catch(function (error) {
			jQuery2.readyException(error);
		});
		return this;
	};
	jQuery2.extend({
		// Is the DOM ready to be used? Set to true once it occurs.
		isReady: false,
		// A counter to track how many items to wait for before
		// the ready event fires. See trac-6781
		readyWait: 1,
		// Handle when the DOM is ready
		ready: function (wait) {
			if (wait === true ? --jQuery2.readyWait : jQuery2.isReady) {
				return;
			}
			jQuery2.isReady = true;
			if (wait !== true && --jQuery2.readyWait > 0) {
				return;
			}
			readyList.resolveWith(document$1, [jQuery2]);
		},
	});
	jQuery2.ready.then = readyList.then;
	function completed() {
		document$1.removeEventListener("DOMContentLoaded", completed);
		window2.removeEventListener("load", completed);
		jQuery2.ready();
	}
	if (document$1.readyState !== "loading") {
		window2.setTimeout(jQuery2.ready);
	} else {
		document$1.addEventListener("DOMContentLoaded", completed);
		window2.addEventListener("load", completed);
	}
	var rdashAlpha = /-([a-z])/g;
	function fcamelCase(_all, letter) {
		return letter.toUpperCase();
	}
	function camelCase(string) {
		return string.replace(rdashAlpha, fcamelCase);
	}
	function acceptData(owner) {
		return owner.nodeType === 1 || owner.nodeType === 9 || !+owner.nodeType;
	}
	function Data() {
		this.expando = jQuery2.expando + Data.uid++;
	}
	Data.uid = 1;
	Data.prototype = {
		cache: function (owner) {
			var value = owner[this.expando];
			if (!value) {
				value = /* @__PURE__ */ Object.create(null);
				if (acceptData(owner)) {
					if (owner.nodeType) {
						owner[this.expando] = value;
					} else {
						Object.defineProperty(owner, this.expando, {
							value,
							configurable: true,
						});
					}
				}
			}
			return value;
		},
		set: function (owner, data, value) {
			var prop,
				cache = this.cache(owner);
			if (typeof data === "string") {
				cache[camelCase(data)] = value;
			} else {
				for (prop in data) {
					cache[camelCase(prop)] = data[prop];
				}
			}
			return value;
		},
		get: function (owner, key) {
			return key === void 0
				? this.cache(owner)
				: // Always use camelCase key (gh-2257)
					owner[this.expando] && owner[this.expando][camelCase(key)];
		},
		access: function (owner, key, value) {
			if (key === void 0 || (key && typeof key === "string" && value === void 0)) {
				return this.get(owner, key);
			}
			this.set(owner, key, value);
			return value !== void 0 ? value : key;
		},
		remove: function (owner, key) {
			var i2,
				cache = owner[this.expando];
			if (cache === void 0) {
				return;
			}
			if (key !== void 0) {
				if (Array.isArray(key)) {
					key = key.map(camelCase);
				} else {
					key = camelCase(key);
					key = key in cache ? [key] : key.match(rnothtmlwhite) || [];
				}
				i2 = key.length;
				while (i2--) {
					delete cache[key[i2]];
				}
			}
			if (key === void 0 || jQuery2.isEmptyObject(cache)) {
				if (owner.nodeType) {
					owner[this.expando] = void 0;
				} else {
					delete owner[this.expando];
				}
			}
		},
		hasData: function (owner) {
			var cache = owner[this.expando];
			return cache !== void 0 && !jQuery2.isEmptyObject(cache);
		},
	};
	var dataPriv = new Data();
	var dataUser = new Data();
	var rbrace = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,
		rmultiDash = /[A-Z]/g;
	function getData(data) {
		if (data === "true") {
			return true;
		}
		if (data === "false") {
			return false;
		}
		if (data === "null") {
			return null;
		}
		if (data === +data + "") {
			return +data;
		}
		if (rbrace.test(data)) {
			return JSON.parse(data);
		}
		return data;
	}
	function dataAttr(elem, key, data) {
		var name;
		if (data === void 0 && elem.nodeType === 1) {
			name = "data-" + key.replace(rmultiDash, "-$&").toLowerCase();
			data = elem.getAttribute(name);
			if (typeof data === "string") {
				try {
					data = getData(data);
				} catch (e) {}
				dataUser.set(elem, key, data);
			} else {
				data = void 0;
			}
		}
		return data;
	}
	jQuery2.extend({
		hasData: function (elem) {
			return dataUser.hasData(elem) || dataPriv.hasData(elem);
		},
		data: function (elem, name, data) {
			return dataUser.access(elem, name, data);
		},
		removeData: function (elem, name) {
			dataUser.remove(elem, name);
		},
		// TODO: Now that all calls to _data and _removeData have been replaced
		// with direct calls to dataPriv methods, these can be deprecated.
		_data: function (elem, name, data) {
			return dataPriv.access(elem, name, data);
		},
		_removeData: function (elem, name) {
			dataPriv.remove(elem, name);
		},
	});
	jQuery2.fn.extend({
		data: function (key, value) {
			var i2,
				name,
				data,
				elem = this[0],
				attrs = elem && elem.attributes;
			if (key === void 0) {
				if (this.length) {
					data = dataUser.get(elem);
					if (elem.nodeType === 1 && !dataPriv.get(elem, "hasDataAttrs")) {
						i2 = attrs.length;
						while (i2--) {
							if (attrs[i2]) {
								name = attrs[i2].name;
								if (name.indexOf("data-") === 0) {
									name = camelCase(name.slice(5));
									dataAttr(elem, name, data[name]);
								}
							}
						}
						dataPriv.set(elem, "hasDataAttrs", true);
					}
				}
				return data;
			}
			if (typeof key === "object") {
				return this.each(function () {
					dataUser.set(this, key);
				});
			}
			return access(
				this,
				function (value2) {
					if (elem && value2 === void 0) {
						return dataAttr(elem, key, dataUser.get(elem, key));
					}
					this.each(function () {
						dataUser.set(this, key, value2);
					});
				},
				null,
				value,
				arguments.length > 1,
				null,
				true,
			);
		},
		removeData: function (key) {
			return this.each(function () {
				dataUser.remove(this, key);
			});
		},
	});
	jQuery2.extend({
		queue: function (elem, type, data) {
			var queue;
			if (elem) {
				type = (type || "fx") + "queue";
				queue = dataPriv.get(elem, type);
				if (data) {
					if (!queue || Array.isArray(data)) {
						queue = dataPriv.set(elem, type, jQuery2.makeArray(data));
					} else {
						queue.push(data);
					}
				}
				return queue || [];
			}
		},
		dequeue: function (elem, type) {
			type = type || "fx";
			var queue = jQuery2.queue(elem, type),
				startLength = queue.length,
				fn = queue.shift(),
				hooks = jQuery2._queueHooks(elem, type),
				next = function () {
					jQuery2.dequeue(elem, type);
				};
			if (fn === "inprogress") {
				fn = queue.shift();
				startLength--;
			}
			if (fn) {
				if (type === "fx") {
					queue.unshift("inprogress");
				}
				delete hooks.stop;
				fn.call(elem, next, hooks);
			}
			if (!startLength && hooks) {
				hooks.empty.fire();
			}
		},
		// Not public - generate a queueHooks object, or return the current one
		_queueHooks: function (elem, type) {
			var key = type + "queueHooks";
			return (
				dataPriv.get(elem, key) ||
				dataPriv.set(elem, key, {
					empty: jQuery2.Callbacks("once memory").add(function () {
						dataPriv.remove(elem, [type + "queue", key]);
					}),
				})
			);
		},
	});
	jQuery2.fn.extend({
		queue: function (type, data) {
			var setter = 2;
			if (typeof type !== "string") {
				data = type;
				type = "fx";
				setter--;
			}
			if (arguments.length < setter) {
				return jQuery2.queue(this[0], type);
			}
			return data === void 0
				? this
				: this.each(function () {
						var queue = jQuery2.queue(this, type, data);
						jQuery2._queueHooks(this, type);
						if (type === "fx" && queue[0] !== "inprogress") {
							jQuery2.dequeue(this, type);
						}
					});
		},
		dequeue: function (type) {
			return this.each(function () {
				jQuery2.dequeue(this, type);
			});
		},
		clearQueue: function (type) {
			return this.queue(type || "fx", []);
		},
		// Get a promise resolved when queues of a certain type
		// are emptied (fx is the type by default)
		promise: function (type, obj) {
			var tmp,
				count = 1,
				defer = jQuery2.Deferred(),
				elements = this,
				i2 = this.length,
				resolve = function () {
					if (!--count) {
						defer.resolveWith(elements, [elements]);
					}
				};
			if (typeof type !== "string") {
				obj = type;
				type = void 0;
			}
			type = type || "fx";
			while (i2--) {
				tmp = dataPriv.get(elements[i2], type + "queueHooks");
				if (tmp && tmp.empty) {
					count++;
					tmp.empty.add(resolve);
				}
			}
			resolve();
			return defer.promise(obj);
		},
	});
	var pnum = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source;
	var rcssNum = new RegExp("^(?:([+-])=|)(" + pnum + ")([a-z%]*)$", "i");
	var cssExpand = ["Top", "Right", "Bottom", "Left"];
	function isHiddenWithinTree(elem, el) {
		elem = el || elem;
		return (
			elem.style.display === "none" ||
			(elem.style.display === "" && jQuery2.css(elem, "display") === "none")
		);
	}
	var ralphaStart = /^[a-z]/,
		rautoPx =
			/^(?:Border(?:Top|Right|Bottom|Left)?(?:Width|)|(?:Margin|Padding)?(?:Top|Right|Bottom|Left)?|(?:Min|Max)?(?:Width|Height))$/;
	function isAutoPx(prop) {
		return ralphaStart.test(prop) && rautoPx.test(prop[0].toUpperCase() + prop.slice(1));
	}
	function adjustCSS(elem, prop, valueParts, tween) {
		var adjusted,
			scale,
			maxIterations = 20,
			currentValue = tween
				? function () {
						return tween.cur();
					}
				: function () {
						return jQuery2.css(elem, prop, "");
					},
			initial = currentValue(),
			unit = (valueParts && valueParts[3]) || (isAutoPx(prop) ? "px" : ""),
			initialInUnit =
				elem.nodeType &&
				(!isAutoPx(prop) || (unit !== "px" && +initial)) &&
				rcssNum.exec(jQuery2.css(elem, prop));
		if (initialInUnit && initialInUnit[3] !== unit) {
			initial = initial / 2;
			unit = unit || initialInUnit[3];
			initialInUnit = +initial || 1;
			while (maxIterations--) {
				jQuery2.style(elem, prop, initialInUnit + unit);
				if ((1 - scale) * (1 - (scale = currentValue() / initial || 0.5)) <= 0) {
					maxIterations = 0;
				}
				initialInUnit = initialInUnit / scale;
			}
			initialInUnit = initialInUnit * 2;
			jQuery2.style(elem, prop, initialInUnit + unit);
			valueParts = valueParts || [];
		}
		if (valueParts) {
			initialInUnit = +initialInUnit || +initial || 0;
			adjusted = valueParts[1]
				? initialInUnit + (valueParts[1] + 1) * valueParts[2]
				: +valueParts[2];
			if (tween) {
				tween.unit = unit;
				tween.start = initialInUnit;
				tween.end = adjusted;
			}
		}
		return adjusted;
	}
	var rmsPrefix = /^-ms-/;
	function cssCamelCase(string) {
		return camelCase(string.replace(rmsPrefix, "ms-"));
	}
	var defaultDisplayMap = {};
	function getDefaultDisplay(elem) {
		var temp,
			doc = elem.ownerDocument,
			nodeName2 = elem.nodeName,
			display = defaultDisplayMap[nodeName2];
		if (display) {
			return display;
		}
		temp = doc.body.appendChild(doc.createElement(nodeName2));
		display = jQuery2.css(temp, "display");
		temp.parentNode.removeChild(temp);
		if (display === "none") {
			display = "block";
		}
		defaultDisplayMap[nodeName2] = display;
		return display;
	}
	function showHide(elements, show) {
		var display,
			elem,
			values = [],
			index = 0,
			length = elements.length;
		for (; index < length; index++) {
			elem = elements[index];
			if (!elem.style) {
				continue;
			}
			display = elem.style.display;
			if (show) {
				if (display === "none") {
					values[index] = dataPriv.get(elem, "display") || null;
					if (!values[index]) {
						elem.style.display = "";
					}
				}
				if (elem.style.display === "" && isHiddenWithinTree(elem)) {
					values[index] = getDefaultDisplay(elem);
				}
			} else {
				if (display !== "none") {
					values[index] = "none";
					dataPriv.set(elem, "display", display);
				}
			}
		}
		for (index = 0; index < length; index++) {
			if (values[index] != null) {
				elements[index].style.display = values[index];
			}
		}
		return elements;
	}
	jQuery2.fn.extend({
		show: function () {
			return showHide(this, true);
		},
		hide: function () {
			return showHide(this);
		},
		toggle: function (state) {
			if (typeof state === "boolean") {
				return state ? this.show() : this.hide();
			}
			return this.each(function () {
				if (isHiddenWithinTree(this)) {
					jQuery2(this).show();
				} else {
					jQuery2(this).hide();
				}
			});
		},
	});
	var isAttached = function (elem) {
			return (
				jQuery2.contains(elem.ownerDocument, elem) ||
				elem.getRootNode(composed) === elem.ownerDocument
			);
		},
		composed = { composed: true };
	if (!documentElement$1.getRootNode) {
		isAttached = function (elem) {
			return jQuery2.contains(elem.ownerDocument, elem);
		};
	}
	var rtagName = /<([a-z][^\/\0>\x20\t\r\n\f]*)/i;
	var wrapMap = {
		// Table parts need to be wrapped with `<table>` or they're
		// stripped to their contents when put in a div.
		// XHTML parsers do not magically insert elements in the
		// same way that tag soup parsers do, so we cannot shorten
		// this by omitting <tbody> or other required elements.
		thead: ["table"],
		col: ["colgroup", "table"],
		tr: ["tbody", "table"],
		td: ["tr", "tbody", "table"],
	};
	wrapMap.tbody = wrapMap.tfoot = wrapMap.colgroup = wrapMap.caption = wrapMap.thead;
	wrapMap.th = wrapMap.td;
	function getAll(context, tag) {
		var ret;
		if (typeof context.querySelectorAll !== "undefined") {
			ret = context.querySelectorAll(tag || "*");
		} else {
			ret = [];
		}
		if (tag === void 0 || (tag && nodeName(context, tag))) {
			return jQuery2.merge([context], ret);
		}
		return ret;
	}
	var rscriptType = /^$|^module$|\/(?:java|ecma)script/i;
	function setGlobalEval(elems, refElements) {
		var i2 = 0,
			l = elems.length;
		for (; i2 < l; i2++) {
			dataPriv.set(
				elems[i2],
				"globalEval",
				!refElements || dataPriv.get(refElements[i2], "globalEval"),
			);
		}
	}
	var rhtml = /<|&#?\w+;/;
	function buildFragment(elems, context, scripts, selection, ignored) {
		var elem,
			tmp,
			tag,
			wrap,
			attached,
			i2,
			j,
			fragment = context.createDocumentFragment(),
			nodes = [],
			l = elems.length;
		for (i2 = 0; i2 < l; i2++) {
			elem = elems[i2];
			if (elem || elem === 0) {
				if (toType(elem) === "object" && (elem.nodeType || isArrayLike(elem))) {
					jQuery2.merge(nodes, elem.nodeType ? [elem] : elem);
				} else if (!rhtml.test(elem)) {
					nodes.push(context.createTextNode(elem));
				} else {
					tmp = tmp || fragment.appendChild(context.createElement("div"));
					tag = (rtagName.exec(elem) || ["", ""])[1].toLowerCase();
					wrap = wrapMap[tag] || arr;
					j = wrap.length;
					while (--j > -1) {
						tmp = tmp.appendChild(context.createElement(wrap[j]));
					}
					tmp.innerHTML = jQuery2.htmlPrefilter(elem);
					jQuery2.merge(nodes, tmp.childNodes);
					tmp = fragment.firstChild;
					tmp.textContent = "";
				}
			}
		}
		fragment.textContent = "";
		for (i2 = 0; i2 < nodes.length; i2++) {
			elem = nodes[i2];
			if (selection && jQuery2.inArray(elem, selection) > -1) {
				if (ignored) {
					ignored.push(elem);
				}
				continue;
			}
			attached = isAttached(elem);
			tmp = getAll(fragment.appendChild(elem), "script");
			if (attached) {
				setGlobalEval(tmp);
			}
			if (scripts) {
				for (j = 0; j < tmp.length; j++) {
					elem = tmp[j];
					if (rscriptType.test(elem.type || "")) {
						scripts.push(elem);
					}
				}
			}
		}
		return fragment;
	}
	function disableScript(elem) {
		elem.type = (elem.getAttribute("type") !== null) + "/" + elem.type;
		return elem;
	}
	function restoreScript(elem) {
		if ((elem.type || "").slice(0, 5) === "true/") {
			elem.type = elem.type.slice(5);
		} else {
			elem.removeAttribute("type");
		}
		return elem;
	}
	function domManip(collection, args, callback, ignored) {
		args = flat(args);
		var fragment,
			first,
			scripts,
			hasScripts,
			node,
			doc,
			i2 = 0,
			l = collection.length,
			iNoClone = l - 1,
			value = args[0],
			valueIsFunction = typeof value === "function";
		if (valueIsFunction) {
			return collection.each(function (index) {
				var self = collection.eq(index);
				args[0] = value.call(this, index, self.html());
				domManip(self, args, callback, ignored);
			});
		}
		if (l) {
			fragment = buildFragment(args, collection[0].ownerDocument, false, collection, ignored);
			first = fragment.firstChild;
			if (fragment.childNodes.length === 1) {
				fragment = first;
			}
			if (first || ignored) {
				scripts = jQuery2.map(getAll(fragment, "script"), disableScript);
				hasScripts = scripts.length;
				for (; i2 < l; i2++) {
					node = fragment;
					if (i2 !== iNoClone) {
						node = jQuery2.clone(node, true, true);
						if (hasScripts) {
							jQuery2.merge(scripts, getAll(node, "script"));
						}
					}
					callback.call(collection[i2], node, i2);
				}
				if (hasScripts) {
					doc = scripts[scripts.length - 1].ownerDocument;
					jQuery2.map(scripts, restoreScript);
					for (i2 = 0; i2 < hasScripts; i2++) {
						node = scripts[i2];
						if (
							rscriptType.test(node.type || "") &&
							!dataPriv.get(node, "globalEval") &&
							jQuery2.contains(doc, node)
						) {
							if (node.src && (node.type || "").toLowerCase() !== "module") {
								if (jQuery2._evalUrl && !node.noModule) {
									jQuery2._evalUrl(
										node.src,
										{
											nonce: node.nonce,
											crossOrigin: node.crossOrigin,
										},
										doc,
									);
								}
							} else {
								DOMEval(node.textContent, node, doc);
							}
						}
					}
				}
			}
		}
		return collection;
	}
	var rcheckableType = /^(?:checkbox|radio)$/i;
	var rtypenamespace = /^([^.]*)(?:\.(.+)|)/;
	function returnTrue() {
		return true;
	}
	function returnFalse() {
		return false;
	}
	function on(elem, types, selector, data, fn, one) {
		var origFn, type;
		if (typeof types === "object") {
			if (typeof selector !== "string") {
				data = data || selector;
				selector = void 0;
			}
			for (type in types) {
				on(elem, type, selector, data, types[type], one);
			}
			return elem;
		}
		if (data == null && fn == null) {
			fn = selector;
			data = selector = void 0;
		} else if (fn == null) {
			if (typeof selector === "string") {
				fn = data;
				data = void 0;
			} else {
				fn = data;
				data = selector;
				selector = void 0;
			}
		}
		if (fn === false) {
			fn = returnFalse;
		} else if (!fn) {
			return elem;
		}
		if (one === 1) {
			origFn = fn;
			fn = function (event) {
				jQuery2().off(event);
				return origFn.apply(this, arguments);
			};
			fn.guid = origFn.guid || (origFn.guid = jQuery2.guid++);
		}
		return elem.each(function () {
			jQuery2.event.add(this, types, fn, data, selector);
		});
	}
	jQuery2.event = {
		add: function (elem, types, handler, data, selector) {
			var handleObjIn,
				eventHandle,
				tmp,
				events,
				t,
				handleObj,
				special,
				handlers,
				type,
				namespaces,
				origType,
				elemData = dataPriv.get(elem);
			if (!acceptData(elem)) {
				return;
			}
			if (handler.handler) {
				handleObjIn = handler;
				handler = handleObjIn.handler;
				selector = handleObjIn.selector;
			}
			if (selector) {
				jQuery2.find.matchesSelector(documentElement$1, selector);
			}
			if (!handler.guid) {
				handler.guid = jQuery2.guid++;
			}
			if (!(events = elemData.events)) {
				events = elemData.events = /* @__PURE__ */ Object.create(null);
			}
			if (!(eventHandle = elemData.handle)) {
				eventHandle = elemData.handle = function (e) {
					return typeof jQuery2 !== "undefined" && jQuery2.event.triggered !== e.type
						? jQuery2.event.dispatch.apply(elem, arguments)
						: void 0;
				};
			}
			types = (types || "").match(rnothtmlwhite) || [""];
			t = types.length;
			while (t--) {
				tmp = rtypenamespace.exec(types[t]) || [];
				type = origType = tmp[1];
				namespaces = (tmp[2] || "").split(".").sort();
				if (!type) {
					continue;
				}
				special = jQuery2.event.special[type] || {};
				type = (selector ? special.delegateType : special.bindType) || type;
				special = jQuery2.event.special[type] || {};
				handleObj = jQuery2.extend(
					{
						type,
						origType,
						data,
						handler,
						guid: handler.guid,
						selector,
						needsContext: selector && jQuery2.expr.match.needsContext.test(selector),
						namespace: namespaces.join("."),
					},
					handleObjIn,
				);
				if (!(handlers = events[type])) {
					handlers = events[type] = [];
					handlers.delegateCount = 0;
					if (!special.setup || special.setup.call(elem, data, namespaces, eventHandle) === false) {
						if (elem.addEventListener) {
							elem.addEventListener(type, eventHandle);
						}
					}
				}
				if (special.add) {
					special.add.call(elem, handleObj);
					if (!handleObj.handler.guid) {
						handleObj.handler.guid = handler.guid;
					}
				}
				if (selector) {
					handlers.splice(handlers.delegateCount++, 0, handleObj);
				} else {
					handlers.push(handleObj);
				}
			}
		},
		// Detach an event or set of events from an element
		remove: function (elem, types, handler, selector, mappedTypes) {
			var j,
				origCount,
				tmp,
				events,
				t,
				handleObj,
				special,
				handlers,
				type,
				namespaces,
				origType,
				elemData = dataPriv.hasData(elem) && dataPriv.get(elem);
			if (!elemData || !(events = elemData.events)) {
				return;
			}
			types = (types || "").match(rnothtmlwhite) || [""];
			t = types.length;
			while (t--) {
				tmp = rtypenamespace.exec(types[t]) || [];
				type = origType = tmp[1];
				namespaces = (tmp[2] || "").split(".").sort();
				if (!type) {
					for (type in events) {
						jQuery2.event.remove(elem, type + types[t], handler, selector, true);
					}
					continue;
				}
				special = jQuery2.event.special[type] || {};
				type = (selector ? special.delegateType : special.bindType) || type;
				handlers = events[type] || [];
				tmp = tmp[2] && new RegExp("(^|\\.)" + namespaces.join("\\.(?:.*\\.|)") + "(\\.|$)");
				origCount = j = handlers.length;
				while (j--) {
					handleObj = handlers[j];
					if (
						(mappedTypes || origType === handleObj.origType) &&
						(!handler || handler.guid === handleObj.guid) &&
						(!tmp || tmp.test(handleObj.namespace)) &&
						(!selector ||
							selector === handleObj.selector ||
							(selector === "**" && handleObj.selector))
					) {
						handlers.splice(j, 1);
						if (handleObj.selector) {
							handlers.delegateCount--;
						}
						if (special.remove) {
							special.remove.call(elem, handleObj);
						}
					}
				}
				if (origCount && !handlers.length) {
					if (
						!special.teardown ||
						special.teardown.call(elem, namespaces, elemData.handle) === false
					) {
						jQuery2.removeEvent(elem, type, elemData.handle);
					}
					delete events[type];
				}
			}
			if (jQuery2.isEmptyObject(events)) {
				dataPriv.remove(elem, "handle events");
			}
		},
		dispatch: function (nativeEvent) {
			var event,
				ret,
				matched,
				handleObj,
				i2,
				j,
				special,
				handlerQueue,
				handlers,
				args = new Array(arguments.length);
			event = jQuery2.event.fix(nativeEvent);
			handlers =
				(dataPriv.get(this, "events") || /* @__PURE__ */ Object.create(null))[event.type] || [];
			special = jQuery2.event.special[event.type] || {};
			for (i2 = 0; i2 < arguments.length; i2++) {
				args[i2] = arguments[i2];
			}
			args[0] = event;
			event.delegateTarget = this;
			if (special.preDispatch && special.preDispatch.call(this, event) === false) {
				return;
			}
			handlerQueue = jQuery2.event.handlers.call(this, event, handlers);
			for (i2 = 0; i2 < handlerQueue.length && !event.isPropagationStopped(); i2++) {
				matched = handlerQueue[i2];
				event.currentTarget = matched.elem;
				for (j = 0; j < matched.handlers.length && !event.isImmediatePropagationStopped(); j++) {
					handleObj = matched.handlers[j];
					if (
						!event.rnamespace ||
						handleObj.namespace === false ||
						event.rnamespace.test(handleObj.namespace)
					) {
						event.handleObj = handleObj;
						event.data = handleObj.data;
						ret = (
							(jQuery2.event.special[handleObj.origType] || {}).handle || handleObj.handler
						).apply(matched.elem, args);
						if (ret !== void 0) {
							if ((event.result = ret) === false) {
								event.preventDefault();
								event.stopPropagation();
							}
						}
					}
				}
			}
			if (special.postDispatch) {
				special.postDispatch.call(this, event);
			}
			return event.result;
		},
		handlers: function (event, handlers) {
			var i2,
				handleObj,
				sel,
				matchedHandlers,
				matchedSelectors,
				handlerQueue = [],
				delegateCount = handlers.delegateCount,
				cur = event.target;
			if (
				delegateCount && // Support: Firefox <=42 - 66+
				// Suppress spec-violating clicks indicating a non-primary pointer button (trac-3861)
				// https://www.w3.org/TR/DOM-Level-3-Events/#event-type-click
				// Support: IE 11+
				// ...but not arrow key "clicks" of radio inputs, which can have `button` -1 (gh-2343)
				!(event.type === "click" && event.button >= 1)
			) {
				for (; cur !== this; cur = cur.parentNode || this) {
					if (cur.nodeType === 1 && !(event.type === "click" && cur.disabled === true)) {
						matchedHandlers = [];
						matchedSelectors = {};
						for (i2 = 0; i2 < delegateCount; i2++) {
							handleObj = handlers[i2];
							sel = handleObj.selector + " ";
							if (matchedSelectors[sel] === void 0) {
								matchedSelectors[sel] = handleObj.needsContext
									? jQuery2(sel, this).index(cur) > -1
									: jQuery2.find(sel, this, null, [cur]).length;
							}
							if (matchedSelectors[sel]) {
								matchedHandlers.push(handleObj);
							}
						}
						if (matchedHandlers.length) {
							handlerQueue.push({ elem: cur, handlers: matchedHandlers });
						}
					}
				}
			}
			cur = this;
			if (delegateCount < handlers.length) {
				handlerQueue.push({ elem: cur, handlers: handlers.slice(delegateCount) });
			}
			return handlerQueue;
		},
		addProp: function (name, hook) {
			Object.defineProperty(jQuery2.Event.prototype, name, {
				enumerable: true,
				configurable: true,
				get:
					typeof hook === "function"
						? function () {
								if (this.originalEvent) {
									return hook(this.originalEvent);
								}
							}
						: function () {
								if (this.originalEvent) {
									return this.originalEvent[name];
								}
							},
				set: function (value) {
					Object.defineProperty(this, name, {
						enumerable: true,
						configurable: true,
						writable: true,
						value,
					});
				},
			});
		},
		fix: function (originalEvent) {
			return originalEvent[jQuery2.expando] ? originalEvent : new jQuery2.Event(originalEvent);
		},
		special: jQuery2.extend(/* @__PURE__ */ Object.create(null), {
			load: {
				// Prevent triggered image.load events from bubbling to window.load
				noBubble: true,
			},
			click: {
				// Utilize native event to ensure correct state for checkable inputs
				setup: function (data) {
					var el = this || data;
					if (rcheckableType.test(el.type) && el.click && nodeName(el, "input")) {
						leverageNative(el, "click", true);
					}
					return false;
				},
				trigger: function (data) {
					var el = this || data;
					if (rcheckableType.test(el.type) && el.click && nodeName(el, "input")) {
						leverageNative(el, "click");
					}
					return true;
				},
				// For cross-browser consistency, suppress native .click() on links
				// Also prevent it if we're currently inside a leveraged native-event stack
				_default: function (event) {
					var target = event.target;
					return (
						(rcheckableType.test(target.type) &&
							target.click &&
							nodeName(target, "input") &&
							dataPriv.get(target, "click")) ||
						nodeName(target, "a")
					);
				},
			},
			beforeunload: {
				postDispatch: function (event) {
					if (event.result !== void 0) {
						event.preventDefault();
					}
				},
			},
		}),
	};
	function leverageNative(el, type, isSetup) {
		if (!isSetup) {
			if (dataPriv.get(el, type) === void 0) {
				jQuery2.event.add(el, type, returnTrue);
			}
			return;
		}
		dataPriv.set(el, type, false);
		jQuery2.event.add(el, type, {
			namespace: false,
			handler: function (event) {
				var result,
					saved = dataPriv.get(this, type);
				if (event.isTrigger & 1 && this[type]) {
					if (!saved.length) {
						saved = slice.call(arguments);
						dataPriv.set(this, type, saved);
						this[type]();
						result = dataPriv.get(this, type);
						dataPriv.set(this, type, false);
						if (saved !== result) {
							event.stopImmediatePropagation();
							event.preventDefault();
							return result && result.value;
						}
					} else if ((jQuery2.event.special[type] || {}).delegateType) {
						event.stopPropagation();
					}
				} else if (saved.length) {
					dataPriv.set(this, type, {
						value: jQuery2.event.trigger(saved[0], saved.slice(1), this),
					});
					event.stopPropagation();
					event.isImmediatePropagationStopped = returnTrue;
				}
			},
		});
	}
	jQuery2.removeEvent = function (elem, type, handle) {
		if (elem.removeEventListener) {
			elem.removeEventListener(type, handle);
		}
	};
	jQuery2.Event = function (src, props) {
		if (!(this instanceof jQuery2.Event)) {
			return new jQuery2.Event(src, props);
		}
		if (src && src.type) {
			this.originalEvent = src;
			this.type = src.type;
			this.isDefaultPrevented = src.defaultPrevented ? returnTrue : returnFalse;
			this.target = src.target;
			this.currentTarget = src.currentTarget;
			this.relatedTarget = src.relatedTarget;
		} else {
			this.type = src;
		}
		if (props) {
			jQuery2.extend(this, props);
		}
		this.timeStamp = (src && src.timeStamp) || Date.now();
		this[jQuery2.expando] = true;
	};
	jQuery2.Event.prototype = {
		constructor: jQuery2.Event,
		isDefaultPrevented: returnFalse,
		isPropagationStopped: returnFalse,
		isImmediatePropagationStopped: returnFalse,
		isSimulated: false,
		preventDefault: function () {
			var e = this.originalEvent;
			this.isDefaultPrevented = returnTrue;
			if (e && !this.isSimulated) {
				e.preventDefault();
			}
		},
		stopPropagation: function () {
			var e = this.originalEvent;
			this.isPropagationStopped = returnTrue;
			if (e && !this.isSimulated) {
				e.stopPropagation();
			}
		},
		stopImmediatePropagation: function () {
			var e = this.originalEvent;
			this.isImmediatePropagationStopped = returnTrue;
			if (e && !this.isSimulated) {
				e.stopImmediatePropagation();
			}
			this.stopPropagation();
		},
	};
	jQuery2.each(
		{
			altKey: true,
			bubbles: true,
			cancelable: true,
			changedTouches: true,
			ctrlKey: true,
			detail: true,
			eventPhase: true,
			metaKey: true,
			pageX: true,
			pageY: true,
			shiftKey: true,
			view: true,
			char: true,
			code: true,
			charCode: true,
			key: true,
			keyCode: true,
			button: true,
			buttons: true,
			clientX: true,
			clientY: true,
			offsetX: true,
			offsetY: true,
			pointerId: true,
			pointerType: true,
			screenX: true,
			screenY: true,
			targetTouches: true,
			toElement: true,
			touches: true,
			which: true,
		},
		jQuery2.event.addProp,
	);
	jQuery2.each({ focus: "focusin", blur: "focusout" }, function (type, delegateType) {
		function focusMappedHandler(nativeEvent) {
			var event = jQuery2.event.fix(nativeEvent);
			event.type = nativeEvent.type === "focusin" ? "focus" : "blur";
			event.isSimulated = true;
			if (event.target === event.currentTarget) {
				dataPriv.get(this, "handle")(event);
			}
		}
		jQuery2.event.special[type] = {
			// Utilize native event if possible so blur/focus sequence is correct
			setup: function () {
				leverageNative(this, type, true);
				if (isIE) {
					this.addEventListener(delegateType, focusMappedHandler);
				} else {
					return false;
				}
			},
			trigger: function () {
				leverageNative(this, type);
				return true;
			},
			teardown: function () {
				if (isIE) {
					this.removeEventListener(delegateType, focusMappedHandler);
				} else {
					return false;
				}
			},
			// Suppress native focus or blur if we're currently inside
			// a leveraged native-event stack
			_default: function (event) {
				return dataPriv.get(event.target, type);
			},
			delegateType,
		};
	});
	jQuery2.each(
		{
			mouseenter: "mouseover",
			mouseleave: "mouseout",
			pointerenter: "pointerover",
			pointerleave: "pointerout",
		},
		function (orig, fix) {
			jQuery2.event.special[orig] = {
				delegateType: fix,
				bindType: fix,
				handle: function (event) {
					var ret,
						target = this,
						related = event.relatedTarget,
						handleObj = event.handleObj;
					if (!related || (related !== target && !jQuery2.contains(target, related))) {
						event.type = handleObj.origType;
						ret = handleObj.handler.apply(this, arguments);
						event.type = fix;
					}
					return ret;
				},
			};
		},
	);
	jQuery2.fn.extend({
		on: function (types, selector, data, fn) {
			return on(this, types, selector, data, fn);
		},
		one: function (types, selector, data, fn) {
			return on(this, types, selector, data, fn, 1);
		},
		off: function (types, selector, fn) {
			var handleObj, type;
			if (types && types.preventDefault && types.handleObj) {
				handleObj = types.handleObj;
				jQuery2(types.delegateTarget).off(
					handleObj.namespace ? handleObj.origType + "." + handleObj.namespace : handleObj.origType,
					handleObj.selector,
					handleObj.handler,
				);
				return this;
			}
			if (typeof types === "object") {
				for (type in types) {
					this.off(type, selector, types[type]);
				}
				return this;
			}
			if (selector === false || typeof selector === "function") {
				fn = selector;
				selector = void 0;
			}
			if (fn === false) {
				fn = returnFalse;
			}
			return this.each(function () {
				jQuery2.event.remove(this, types, fn, selector);
			});
		},
	});
	var rnoInnerhtml = /<script|<style|<link/i;
	function manipulationTarget(elem, content) {
		if (
			nodeName(elem, "table") &&
			nodeName(content.nodeType !== 11 ? content : content.firstChild, "tr")
		) {
			return jQuery2(elem).children("tbody")[0] || elem;
		}
		return elem;
	}
	function cloneCopyEvent(src, dest) {
		var type,
			i2,
			l,
			events = dataPriv.get(src, "events");
		if (dest.nodeType !== 1) {
			return;
		}
		if (events) {
			dataPriv.remove(dest, "handle events");
			for (type in events) {
				for (i2 = 0, l = events[type].length; i2 < l; i2++) {
					jQuery2.event.add(dest, type, events[type][i2]);
				}
			}
		}
		if (dataUser.hasData(src)) {
			dataUser.set(dest, jQuery2.extend({}, dataUser.get(src)));
		}
	}
	function remove(elem, selector, keepData) {
		var node,
			i2,
			nodes = selector ? jQuery2.filter(selector, elem) : elem;
		for (i2 = 0; i2 < nodes.length; i2++) {
			node = nodes[i2];
			if (!keepData && node.nodeType === 1) {
				jQuery2.cleanData(getAll(node));
			}
			if (node.parentNode) {
				if (keepData && isAttached(node)) {
					setGlobalEval(getAll(node, "script"));
				}
				node.parentNode.removeChild(node);
			}
		}
		return elem;
	}
	jQuery2.extend({
		htmlPrefilter: function (html) {
			return html;
		},
		clone: function (elem, dataAndEvents, deepDataAndEvents) {
			var i2,
				l,
				srcElements,
				destElements,
				clone = elem.cloneNode(true),
				inPage = isAttached(elem);
			if (isIE && (elem.nodeType === 1 || elem.nodeType === 11) && !jQuery2.isXMLDoc(elem)) {
				destElements = getAll(clone);
				srcElements = getAll(elem);
				for (i2 = 0, l = srcElements.length; i2 < l; i2++) {
					if (nodeName(destElements[i2], "textarea")) {
						destElements[i2].defaultValue = srcElements[i2].defaultValue;
					}
				}
			}
			if (dataAndEvents) {
				if (deepDataAndEvents) {
					srcElements = srcElements || getAll(elem);
					destElements = destElements || getAll(clone);
					for (i2 = 0, l = srcElements.length; i2 < l; i2++) {
						cloneCopyEvent(srcElements[i2], destElements[i2]);
					}
				} else {
					cloneCopyEvent(elem, clone);
				}
			}
			destElements = getAll(clone, "script");
			if (destElements.length > 0) {
				setGlobalEval(destElements, !inPage && getAll(elem, "script"));
			}
			return clone;
		},
		cleanData: function (elems) {
			var data,
				elem,
				type,
				i2,
				special = jQuery2.event.special;
			for (i2 = 0; i2 < elems.length; i2++) {
				elem = elems[i2];
				if (acceptData(elem)) {
					if ((data = elem[dataPriv.expando])) {
						if (data.events) {
							for (type in data.events) {
								if (special[type]) {
									jQuery2.event.remove(elem, type);
								} else {
									jQuery2.removeEvent(elem, type, data.handle);
								}
							}
						}
						elem[dataPriv.expando] = void 0;
					}
					if (elem[dataUser.expando]) {
						elem[dataUser.expando] = void 0;
					}
				}
			}
		},
	});
	jQuery2.fn.extend({
		detach: function (selector) {
			return remove(this, selector, true);
		},
		remove: function (selector) {
			return remove(this, selector);
		},
		text: function (value) {
			return access(
				this,
				function (value2) {
					return value2 === void 0
						? jQuery2.text(this)
						: this.empty().each(function () {
								if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
									this.textContent = value2;
								}
							});
				},
				null,
				value,
				arguments.length,
			);
		},
		append: function () {
			return domManip(this, arguments, function (elem) {
				if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
					var target = manipulationTarget(this, elem);
					target.appendChild(elem);
				}
			});
		},
		prepend: function () {
			return domManip(this, arguments, function (elem) {
				if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
					var target = manipulationTarget(this, elem);
					target.insertBefore(elem, target.firstChild);
				}
			});
		},
		before: function () {
			return domManip(this, arguments, function (elem) {
				if (this.parentNode) {
					this.parentNode.insertBefore(elem, this);
				}
			});
		},
		after: function () {
			return domManip(this, arguments, function (elem) {
				if (this.parentNode) {
					this.parentNode.insertBefore(elem, this.nextSibling);
				}
			});
		},
		empty: function () {
			var elem, i2;
			for (i2 = 0; i2 < this.length; i2++) {
				elem = this[i2];
				if (elem.nodeType === 1) {
					jQuery2.cleanData(getAll(elem, false));
					elem.textContent = "";
				}
			}
			return this;
		},
		clone: function (dataAndEvents, deepDataAndEvents) {
			dataAndEvents = dataAndEvents == null ? false : dataAndEvents;
			deepDataAndEvents = deepDataAndEvents == null ? dataAndEvents : deepDataAndEvents;
			return this.map(function () {
				return jQuery2.clone(this, dataAndEvents, deepDataAndEvents);
			});
		},
		html: function (value) {
			return access(
				this,
				function (value2) {
					var elem = this[0] || {},
						i2 = 0,
						l = this.length;
					if (value2 === void 0 && elem.nodeType === 1) {
						return elem.innerHTML;
					}
					if (
						typeof value2 === "string" &&
						!rnoInnerhtml.test(value2) &&
						!wrapMap[(rtagName.exec(value2) || ["", ""])[1].toLowerCase()]
					) {
						value2 = jQuery2.htmlPrefilter(value2);
						try {
							for (; i2 < l; i2++) {
								elem = this[i2] || {};
								if (elem.nodeType === 1) {
									jQuery2.cleanData(getAll(elem, false));
									elem.innerHTML = value2;
								}
							}
							elem = 0;
						} catch (e) {}
					}
					if (elem) {
						this.empty().append(value2);
					}
				},
				null,
				value,
				arguments.length,
			);
		},
		replaceWith: function () {
			var ignored = [];
			return domManip(
				this,
				arguments,
				function (elem) {
					var parent = this.parentNode;
					if (jQuery2.inArray(this, ignored) < 0) {
						jQuery2.cleanData(getAll(this));
						if (parent) {
							parent.replaceChild(elem, this);
						}
					}
				},
				ignored,
			);
		},
	});
	jQuery2.each(
		{
			appendTo: "append",
			prependTo: "prepend",
			insertBefore: "before",
			insertAfter: "after",
			replaceAll: "replaceWith",
		},
		function (name, original) {
			jQuery2.fn[name] = function (selector) {
				var elems,
					ret = [],
					insert = jQuery2(selector),
					last = insert.length - 1,
					i2 = 0;
				for (; i2 <= last; i2++) {
					elems = i2 === last ? this : this.clone(true);
					jQuery2(insert[i2])[original](elems);
					push.apply(ret, elems);
				}
				return this.pushStack(ret);
			};
		},
	);
	var rnumnonpx = new RegExp("^(" + pnum + ")(?!px)[a-z%]+$", "i");
	function getStyles(elem) {
		var view = elem.ownerDocument.defaultView;
		if (!view) {
			view = window2;
		}
		return view.getComputedStyle(elem);
	}
	function swap(elem, options, callback) {
		var ret,
			name,
			old = {};
		for (name in options) {
			old[name] = elem.style[name];
			elem.style[name] = options[name];
		}
		ret = callback.call(elem);
		for (name in options) {
			elem.style[name] = old[name];
		}
		return ret;
	}
	function curCSS(elem, name, computed) {
		var ret,
			isCustomProp = rdoubleDash.test(name);
		computed = computed || getStyles(elem);
		if (computed) {
			ret = computed.getPropertyValue(name) || computed[name];
			if (isCustomProp && ret) {
				ret = ret.replace(rtrimCSS, "$1") || void 0;
			}
			if (ret === "" && !isAttached(elem)) {
				ret = jQuery2.style(elem, name);
			}
		}
		return ret !== void 0
			? // Support: IE <=9 - 11+
				// IE returns zIndex value as an integer.
				ret + ""
			: ret;
	}
	function createElement(tag) {
		return document$1.createElementNS("http://www.w3.org/1999/xhtml", tag);
	}
	var cssPrefixes = ["Webkit", "Moz", "ms"],
		emptyStyle = createElement("div").style;
	function vendorPropName(name) {
		var capName = name[0].toUpperCase() + name.slice(1),
			i2 = cssPrefixes.length;
		while (i2--) {
			name = cssPrefixes[i2] + capName;
			if (name in emptyStyle) {
				return name;
			}
		}
	}
	function finalPropName(name) {
		if (name in emptyStyle) {
			return name;
		}
		return vendorPropName(name) || name;
	}
	var reliableTrDimensionsVal,
		reliableColDimensionsVal,
		table = createElement("table");
	function computeTableStyleTests() {
		if (
			// This is a singleton, we need to execute it only once
			!table || // Finish early in limited (non-browser) environments
			!table.style
		) {
			return;
		}
		var trStyle,
			col = createElement("col"),
			tr = createElement("tr"),
			td = createElement("td");
		table.style.cssText =
			"position:absolute;left:-11111px;border-collapse:separate;border-spacing:0";
		tr.style.cssText = "box-sizing:content-box;border:1px solid;height:1px";
		td.style.cssText = "height:9px;width:9px;padding:0";
		col.span = 2;
		documentElement$1
			.appendChild(table)
			.appendChild(col)
			.parentNode.appendChild(tr)
			.appendChild(td)
			.parentNode.appendChild(td.cloneNode(true));
		if (table.offsetWidth === 0) {
			documentElement$1.removeChild(table).textContent = "";
			return;
		}
		trStyle = window2.getComputedStyle(tr);
		reliableColDimensionsVal =
			isIE || Math.round(parseFloat(window2.getComputedStyle(col).width)) === 18;
		reliableTrDimensionsVal =
			Math.round(
				parseFloat(trStyle.height) +
					parseFloat(trStyle.borderTopWidth) +
					parseFloat(trStyle.borderBottomWidth),
			) === tr.offsetHeight;
		documentElement$1.removeChild(table);
		table = null;
	}
	jQuery2.extend(support, {
		reliableTrDimensions: function () {
			computeTableStyleTests();
			return reliableTrDimensionsVal;
		},
		reliableColDimensions: function () {
			computeTableStyleTests();
			return reliableColDimensionsVal;
		},
	});
	var cssShow = { position: "absolute", visibility: "hidden", display: "block" },
		cssNormalTransform = {
			letterSpacing: "0",
			fontWeight: "400",
		};
	function setPositiveNumber(_elem, value, subtract) {
		var matches2 = rcssNum.exec(value);
		return matches2
			? // Guard against undefined "subtract", e.g., when used as in cssHooks
				Math.max(0, matches2[2] - (subtract || 0)) + (matches2[3] || "px")
			: value;
	}
	function boxModelAdjustment(elem, dimension, box, isBorderBox, styles, computedVal) {
		var i2 = dimension === "width" ? 1 : 0,
			extra = 0,
			delta = 0,
			marginDelta = 0;
		if (box === (isBorderBox ? "border" : "content")) {
			return 0;
		}
		for (; i2 < 4; i2 += 2) {
			if (box === "margin") {
				marginDelta += jQuery2.css(elem, box + cssExpand[i2], true, styles);
			}
			if (!isBorderBox) {
				delta += jQuery2.css(elem, "padding" + cssExpand[i2], true, styles);
				if (box !== "padding") {
					delta += jQuery2.css(elem, "border" + cssExpand[i2] + "Width", true, styles);
				} else {
					extra += jQuery2.css(elem, "border" + cssExpand[i2] + "Width", true, styles);
				}
			} else {
				if (box === "content") {
					delta -= jQuery2.css(elem, "padding" + cssExpand[i2], true, styles);
				}
				if (box !== "margin") {
					delta -= jQuery2.css(elem, "border" + cssExpand[i2] + "Width", true, styles);
				}
			}
		}
		if (!isBorderBox && computedVal >= 0) {
			delta +=
				Math.max(
					0,
					Math.ceil(
						elem["offset" + dimension[0].toUpperCase() + dimension.slice(1)] -
							computedVal -
							delta -
							extra -
							0.5,
						// If offsetWidth/offsetHeight is unknown, then we can't determine content-box scroll gutter
						// Use an explicit zero to avoid NaN (gh-3964)
					),
				) || 0;
		}
		return delta + marginDelta;
	}
	function getWidthOrHeight(elem, dimension, extra) {
		var styles = getStyles(elem),
			boxSizingNeeded = isIE || extra,
			isBorderBox =
				boxSizingNeeded && jQuery2.css(elem, "boxSizing", false, styles) === "border-box",
			valueIsBorderBox = isBorderBox,
			val = curCSS(elem, dimension, styles),
			offsetProp = "offset" + dimension[0].toUpperCase() + dimension.slice(1);
		if (rnumnonpx.test(val)) {
			if (!extra) {
				return val;
			}
			val = "auto";
		}
		if (
			// Fall back to offsetWidth/offsetHeight when value is "auto"
			// This happens for inline elements with no explicit setting (gh-3571)
			(val === "auto" || // Support: IE 9 - 11+
				// Use offsetWidth/offsetHeight for when box sizing is unreliable.
				// In those cases, the computed value can be trusted to be border-box.
				(isIE && isBorderBox) ||
				(!support.reliableColDimensions() && nodeName(elem, "col")) ||
				(!support.reliableTrDimensions() && nodeName(elem, "tr"))) && // Make sure the element is visible & connected
			elem.getClientRects().length
		) {
			isBorderBox = jQuery2.css(elem, "boxSizing", false, styles) === "border-box";
			valueIsBorderBox = offsetProp in elem;
			if (valueIsBorderBox) {
				val = elem[offsetProp];
			}
		}
		val = parseFloat(val) || 0;
		return (
			val +
			boxModelAdjustment(
				elem,
				dimension,
				extra || (isBorderBox ? "border" : "content"),
				valueIsBorderBox,
				styles,
				// Provide the current computed size to request scroll gutter calculation (gh-3589)
				val,
			) +
			"px"
		);
	}
	jQuery2.extend({
		// Add in style property hooks for overriding the default
		// behavior of getting and setting a style property
		cssHooks: {},
		// Get and set the style property on a DOM Node
		style: function (elem, name, value, extra) {
			if (!elem || elem.nodeType === 3 || elem.nodeType === 8 || !elem.style) {
				return;
			}
			var ret,
				type,
				hooks,
				origName = cssCamelCase(name),
				isCustomProp = rdoubleDash.test(name),
				style = elem.style;
			if (!isCustomProp) {
				name = finalPropName(origName);
			}
			hooks = jQuery2.cssHooks[name] || jQuery2.cssHooks[origName];
			if (value !== void 0) {
				type = typeof value;
				if (type === "string" && (ret = rcssNum.exec(value)) && ret[1]) {
					value = adjustCSS(elem, name, ret);
					type = "number";
				}
				if (value == null || value !== value) {
					return;
				}
				if (type === "number") {
					value += (ret && ret[3]) || (isAutoPx(origName) ? "px" : "");
				}
				if (isIE && value === "" && name.indexOf("background") === 0) {
					style[name] = "inherit";
				}
				if (!hooks || !("set" in hooks) || (value = hooks.set(elem, value, extra)) !== void 0) {
					if (isCustomProp) {
						style.setProperty(name, value);
					} else {
						style[name] = value;
					}
				}
			} else {
				if (hooks && "get" in hooks && (ret = hooks.get(elem, false, extra)) !== void 0) {
					return ret;
				}
				return style[name];
			}
		},
		css: function (elem, name, extra, styles) {
			var val,
				num,
				hooks,
				origName = cssCamelCase(name),
				isCustomProp = rdoubleDash.test(name);
			if (!isCustomProp) {
				name = finalPropName(origName);
			}
			hooks = jQuery2.cssHooks[name] || jQuery2.cssHooks[origName];
			if (hooks && "get" in hooks) {
				val = hooks.get(elem, true, extra);
			}
			if (val === void 0) {
				val = curCSS(elem, name, styles);
			}
			if (val === "normal" && name in cssNormalTransform) {
				val = cssNormalTransform[name];
			}
			if (extra === "" || extra) {
				num = parseFloat(val);
				return extra === true || isFinite(num) ? num || 0 : val;
			}
			return val;
		},
	});
	jQuery2.each(["height", "width"], function (_i, dimension) {
		jQuery2.cssHooks[dimension] = {
			get: function (elem, computed, extra) {
				if (computed) {
					return jQuery2.css(elem, "display") === "none"
						? swap(elem, cssShow, function () {
								return getWidthOrHeight(elem, dimension, extra);
							})
						: getWidthOrHeight(elem, dimension, extra);
				}
			},
			set: function (elem, value, extra) {
				var matches2,
					styles = getStyles(elem),
					isBorderBox = extra && jQuery2.css(elem, "boxSizing", false, styles) === "border-box",
					subtract = extra ? boxModelAdjustment(elem, dimension, extra, isBorderBox, styles) : 0;
				if (subtract && (matches2 = rcssNum.exec(value)) && (matches2[3] || "px") !== "px") {
					elem.style[dimension] = value;
					value = jQuery2.css(elem, dimension);
				}
				return setPositiveNumber(elem, value, subtract);
			},
		};
	});
	jQuery2.each(
		{
			margin: "",
			padding: "",
			border: "Width",
		},
		function (prefix, suffix) {
			jQuery2.cssHooks[prefix + suffix] = {
				expand: function (value) {
					var i2 = 0,
						expanded = {},
						parts = typeof value === "string" ? value.split(" ") : [value];
					for (; i2 < 4; i2++) {
						expanded[prefix + cssExpand[i2] + suffix] = parts[i2] || parts[i2 - 2] || parts[0];
					}
					return expanded;
				},
			};
			if (prefix !== "margin") {
				jQuery2.cssHooks[prefix + suffix].set = setPositiveNumber;
			}
		},
	);
	jQuery2.fn.extend({
		css: function (name, value) {
			return access(
				this,
				function (elem, name2, value2) {
					var styles,
						len,
						map = {},
						i2 = 0;
					if (Array.isArray(name2)) {
						styles = getStyles(elem);
						len = name2.length;
						for (; i2 < len; i2++) {
							map[name2[i2]] = jQuery2.css(elem, name2[i2], false, styles);
						}
						return map;
					}
					return value2 !== void 0 ? jQuery2.style(elem, name2, value2) : jQuery2.css(elem, name2);
				},
				name,
				value,
				arguments.length > 1,
			);
		},
	});
	function Tween(elem, options, prop, end, easing) {
		return new Tween.prototype.init(elem, options, prop, end, easing);
	}
	jQuery2.Tween = Tween;
	Tween.prototype = {
		constructor: Tween,
		init: function (elem, options, prop, end, easing, unit) {
			this.elem = elem;
			this.prop = prop;
			this.easing = easing || jQuery2.easing._default;
			this.options = options;
			this.start = this.now = this.cur();
			this.end = end;
			this.unit = unit || (isAutoPx(prop) ? "px" : "");
		},
		cur: function () {
			var hooks = Tween.propHooks[this.prop];
			return hooks && hooks.get ? hooks.get(this) : Tween.propHooks._default.get(this);
		},
		run: function (percent) {
			var eased,
				hooks = Tween.propHooks[this.prop];
			if (this.options.duration) {
				this.pos = eased = jQuery2.easing[this.easing](
					percent,
					this.options.duration * percent,
					0,
					1,
					this.options.duration,
				);
			} else {
				this.pos = eased = percent;
			}
			this.now = (this.end - this.start) * eased + this.start;
			if (this.options.step) {
				this.options.step.call(this.elem, this.now, this);
			}
			if (hooks && hooks.set) {
				hooks.set(this);
			} else {
				Tween.propHooks._default.set(this);
			}
			return this;
		},
	};
	Tween.prototype.init.prototype = Tween.prototype;
	Tween.propHooks = {
		_default: {
			get: function (tween) {
				var result;
				if (
					tween.elem.nodeType !== 1 ||
					(tween.elem[tween.prop] != null && tween.elem.style[tween.prop] == null)
				) {
					return tween.elem[tween.prop];
				}
				result = jQuery2.css(tween.elem, tween.prop, "");
				return !result || result === "auto" ? 0 : result;
			},
			set: function (tween) {
				if (jQuery2.fx.step[tween.prop]) {
					jQuery2.fx.step[tween.prop](tween);
				} else if (
					tween.elem.nodeType === 1 &&
					(jQuery2.cssHooks[tween.prop] || tween.elem.style[finalPropName(tween.prop)] != null)
				) {
					jQuery2.style(tween.elem, tween.prop, tween.now + tween.unit);
				} else {
					tween.elem[tween.prop] = tween.now;
				}
			},
		},
	};
	jQuery2.easing = {
		linear: function (p) {
			return p;
		},
		swing: function (p) {
			return 0.5 - Math.cos(p * Math.PI) / 2;
		},
		_default: "swing",
	};
	jQuery2.fx = Tween.prototype.init;
	jQuery2.fx.step = {};
	var fxNow,
		inProgress,
		rfxtypes = /^(?:toggle|show|hide)$/,
		rrun = /queueHooks$/;
	function schedule() {
		if (inProgress) {
			if (document$1.hidden === false && window2.requestAnimationFrame) {
				window2.requestAnimationFrame(schedule);
			} else {
				window2.setTimeout(schedule, 13);
			}
			jQuery2.fx.tick();
		}
	}
	function createFxNow() {
		window2.setTimeout(function () {
			fxNow = void 0;
		});
		return (fxNow = Date.now());
	}
	function genFx(type, includeWidth) {
		var which,
			i2 = 0,
			attrs = { height: type };
		includeWidth = includeWidth ? 1 : 0;
		for (; i2 < 4; i2 += 2 - includeWidth) {
			which = cssExpand[i2];
			attrs["margin" + which] = attrs["padding" + which] = type;
		}
		if (includeWidth) {
			attrs.opacity = attrs.width = type;
		}
		return attrs;
	}
	function createTween(value, prop, animation) {
		var tween,
			collection = (Animation.tweeners[prop] || []).concat(Animation.tweeners["*"]),
			index = 0,
			length = collection.length;
		for (; index < length; index++) {
			if ((tween = collection[index].call(animation, prop, value))) {
				return tween;
			}
		}
	}
	function defaultPrefilter(elem, props, opts) {
		var prop,
			value,
			toggle,
			hooks,
			oldfire,
			propTween,
			restoreDisplay,
			display,
			isBox = "width" in props || "height" in props,
			anim = this,
			orig = {},
			style = elem.style,
			hidden = elem.nodeType && isHiddenWithinTree(elem),
			dataShow = dataPriv.get(elem, "fxshow");
		if (!opts.queue) {
			hooks = jQuery2._queueHooks(elem, "fx");
			if (hooks.unqueued == null) {
				hooks.unqueued = 0;
				oldfire = hooks.empty.fire;
				hooks.empty.fire = function () {
					if (!hooks.unqueued) {
						oldfire();
					}
				};
			}
			hooks.unqueued++;
			anim.always(function () {
				anim.always(function () {
					hooks.unqueued--;
					if (!jQuery2.queue(elem, "fx").length) {
						hooks.empty.fire();
					}
				});
			});
		}
		for (prop in props) {
			value = props[prop];
			if (rfxtypes.test(value)) {
				delete props[prop];
				toggle = toggle || value === "toggle";
				if (value === (hidden ? "hide" : "show")) {
					if (value === "show" && dataShow && dataShow[prop] !== void 0) {
						hidden = true;
					} else {
						continue;
					}
				}
				orig[prop] = (dataShow && dataShow[prop]) || jQuery2.style(elem, prop);
			}
		}
		propTween = !jQuery2.isEmptyObject(props);
		if (!propTween && jQuery2.isEmptyObject(orig)) {
			return;
		}
		if (isBox && elem.nodeType === 1) {
			opts.overflow = [style.overflow, style.overflowX, style.overflowY];
			restoreDisplay = dataShow && dataShow.display;
			if (restoreDisplay == null) {
				restoreDisplay = dataPriv.get(elem, "display");
			}
			display = jQuery2.css(elem, "display");
			if (display === "none") {
				if (restoreDisplay) {
					display = restoreDisplay;
				} else {
					showHide([elem], true);
					restoreDisplay = elem.style.display || restoreDisplay;
					display = jQuery2.css(elem, "display");
					showHide([elem]);
				}
			}
			if (display === "inline" || (display === "inline-block" && restoreDisplay != null)) {
				if (jQuery2.css(elem, "float") === "none") {
					if (!propTween) {
						anim.done(function () {
							style.display = restoreDisplay;
						});
						if (restoreDisplay == null) {
							display = style.display;
							restoreDisplay = display === "none" ? "" : display;
						}
					}
					style.display = "inline-block";
				}
			}
		}
		if (opts.overflow) {
			style.overflow = "hidden";
			anim.always(function () {
				style.overflow = opts.overflow[0];
				style.overflowX = opts.overflow[1];
				style.overflowY = opts.overflow[2];
			});
		}
		propTween = false;
		for (prop in orig) {
			if (!propTween) {
				if (dataShow) {
					if ("hidden" in dataShow) {
						hidden = dataShow.hidden;
					}
				} else {
					dataShow = dataPriv.set(elem, "fxshow", { display: restoreDisplay });
				}
				if (toggle) {
					dataShow.hidden = !hidden;
				}
				if (hidden) {
					showHide([elem], true);
				}
				anim.done(function () {
					if (!hidden) {
						showHide([elem]);
					}
					dataPriv.remove(elem, "fxshow");
					for (prop in orig) {
						jQuery2.style(elem, prop, orig[prop]);
					}
				});
			}
			propTween = createTween(hidden ? dataShow[prop] : 0, prop, anim);
			if (!(prop in dataShow)) {
				dataShow[prop] = propTween.start;
				if (hidden) {
					propTween.end = propTween.start;
					propTween.start = 0;
				}
			}
		}
	}
	function propFilter(props, specialEasing) {
		var index, name, easing, value, hooks;
		for (index in props) {
			name = cssCamelCase(index);
			easing = specialEasing[name];
			value = props[index];
			if (Array.isArray(value)) {
				easing = value[1];
				value = props[index] = value[0];
			}
			if (index !== name) {
				props[name] = value;
				delete props[index];
			}
			hooks = jQuery2.cssHooks[name];
			if (hooks && "expand" in hooks) {
				value = hooks.expand(value);
				delete props[name];
				for (index in value) {
					if (!(index in props)) {
						props[index] = value[index];
						specialEasing[index] = easing;
					}
				}
			} else {
				specialEasing[name] = easing;
			}
		}
	}
	function Animation(elem, properties, options) {
		var result,
			stopped,
			index = 0,
			length = Animation.prefilters.length,
			deferred = jQuery2.Deferred().always(function () {
				delete tick.elem;
			}),
			tick = function () {
				if (stopped) {
					return false;
				}
				var currentTime = fxNow || createFxNow(),
					remaining = Math.max(0, animation.startTime + animation.duration - currentTime),
					percent = 1 - (remaining / animation.duration || 0),
					index2 = 0,
					length2 = animation.tweens.length;
				for (; index2 < length2; index2++) {
					animation.tweens[index2].run(percent);
				}
				deferred.notifyWith(elem, [animation, percent, remaining]);
				if (percent < 1 && length2) {
					return remaining;
				}
				if (!length2) {
					deferred.notifyWith(elem, [animation, 1, 0]);
				}
				deferred.resolveWith(elem, [animation]);
				return false;
			},
			animation = deferred.promise({
				elem,
				props: jQuery2.extend({}, properties),
				opts: jQuery2.extend(
					true,
					{
						specialEasing: {},
						easing: jQuery2.easing._default,
					},
					options,
				),
				originalProperties: properties,
				originalOptions: options,
				startTime: fxNow || createFxNow(),
				duration: options.duration,
				tweens: [],
				createTween: function (prop, end) {
					var tween = jQuery2.Tween(
						elem,
						animation.opts,
						prop,
						end,
						animation.opts.specialEasing[prop] || animation.opts.easing,
					);
					animation.tweens.push(tween);
					return tween;
				},
				stop: function (gotoEnd) {
					var index2 = 0,
						length2 = gotoEnd ? animation.tweens.length : 0;
					if (stopped) {
						return this;
					}
					stopped = true;
					for (; index2 < length2; index2++) {
						animation.tweens[index2].run(1);
					}
					if (gotoEnd) {
						deferred.notifyWith(elem, [animation, 1, 0]);
						deferred.resolveWith(elem, [animation, gotoEnd]);
					} else {
						deferred.rejectWith(elem, [animation, gotoEnd]);
					}
					return this;
				},
			}),
			props = animation.props;
		propFilter(props, animation.opts.specialEasing);
		for (; index < length; index++) {
			result = Animation.prefilters[index].call(animation, elem, props, animation.opts);
			if (result) {
				if (typeof result.stop === "function") {
					jQuery2._queueHooks(animation.elem, animation.opts.queue).stop = result.stop.bind(result);
				}
				return result;
			}
		}
		jQuery2.map(props, createTween, animation);
		if (typeof animation.opts.start === "function") {
			animation.opts.start.call(elem, animation);
		}
		animation
			.progress(animation.opts.progress)
			.done(animation.opts.done, animation.opts.complete)
			.fail(animation.opts.fail)
			.always(animation.opts.always);
		jQuery2.fx.timer(
			jQuery2.extend(tick, {
				elem,
				anim: animation,
				queue: animation.opts.queue,
			}),
		);
		return animation;
	}
	jQuery2.Animation = jQuery2.extend(Animation, {
		tweeners: {
			"*": [
				function (prop, value) {
					var tween = this.createTween(prop, value);
					adjustCSS(tween.elem, prop, rcssNum.exec(value), tween);
					return tween;
				},
			],
		},
		tweener: function (props, callback) {
			if (typeof props === "function") {
				callback = props;
				props = ["*"];
			} else {
				props = props.match(rnothtmlwhite);
			}
			var prop,
				index = 0,
				length = props.length;
			for (; index < length; index++) {
				prop = props[index];
				Animation.tweeners[prop] = Animation.tweeners[prop] || [];
				Animation.tweeners[prop].unshift(callback);
			}
		},
		prefilters: [defaultPrefilter],
		prefilter: function (callback, prepend) {
			if (prepend) {
				Animation.prefilters.unshift(callback);
			} else {
				Animation.prefilters.push(callback);
			}
		},
	});
	jQuery2.speed = function (speed, easing, fn) {
		var opt =
			speed && typeof speed === "object"
				? jQuery2.extend({}, speed)
				: {
						complete: fn || easing || (typeof speed === "function" && speed),
						duration: speed,
						easing: (fn && easing) || (easing && typeof easing !== "function" && easing),
					};
		if (jQuery2.fx.off) {
			opt.duration = 0;
		} else {
			if (typeof opt.duration !== "number") {
				if (opt.duration in jQuery2.fx.speeds) {
					opt.duration = jQuery2.fx.speeds[opt.duration];
				} else {
					opt.duration = jQuery2.fx.speeds._default;
				}
			}
		}
		if (opt.queue == null || opt.queue === true) {
			opt.queue = "fx";
		}
		opt.old = opt.complete;
		opt.complete = function () {
			if (typeof opt.old === "function") {
				opt.old.call(this);
			}
			if (opt.queue) {
				jQuery2.dequeue(this, opt.queue);
			}
		};
		return opt;
	};
	jQuery2.fn.extend({
		fadeTo: function (speed, to, easing, callback) {
			return this.filter(isHiddenWithinTree)
				.css("opacity", 0)
				.show()
				.end()
				.animate({ opacity: to }, speed, easing, callback);
		},
		animate: function (prop, speed, easing, callback) {
			var empty = jQuery2.isEmptyObject(prop),
				optall = jQuery2.speed(speed, easing, callback),
				doAnimation = function () {
					var anim = Animation(this, jQuery2.extend({}, prop), optall);
					if (empty || dataPriv.get(this, "finish")) {
						anim.stop(true);
					}
				};
			doAnimation.finish = doAnimation;
			return empty || optall.queue === false
				? this.each(doAnimation)
				: this.queue(optall.queue, doAnimation);
		},
		stop: function (type, clearQueue, gotoEnd) {
			var stopQueue = function (hooks) {
				var stop = hooks.stop;
				delete hooks.stop;
				stop(gotoEnd);
			};
			if (typeof type !== "string") {
				gotoEnd = clearQueue;
				clearQueue = type;
				type = void 0;
			}
			if (clearQueue) {
				this.queue(type || "fx", []);
			}
			return this.each(function () {
				var dequeue = true,
					index = type != null && type + "queueHooks",
					timers = jQuery2.timers,
					data = dataPriv.get(this);
				if (index) {
					if (data[index] && data[index].stop) {
						stopQueue(data[index]);
					}
				} else {
					for (index in data) {
						if (data[index] && data[index].stop && rrun.test(index)) {
							stopQueue(data[index]);
						}
					}
				}
				for (index = timers.length; index--;) {
					if (timers[index].elem === this && (type == null || timers[index].queue === type)) {
						timers[index].anim.stop(gotoEnd);
						dequeue = false;
						timers.splice(index, 1);
					}
				}
				if (dequeue || !gotoEnd) {
					jQuery2.dequeue(this, type);
				}
			});
		},
		finish: function (type) {
			if (type !== false) {
				type = type || "fx";
			}
			return this.each(function () {
				var index,
					data = dataPriv.get(this),
					queue = data[type + "queue"],
					hooks = data[type + "queueHooks"],
					timers = jQuery2.timers,
					length = queue ? queue.length : 0;
				data.finish = true;
				jQuery2.queue(this, type, []);
				if (hooks && hooks.stop) {
					hooks.stop.call(this, true);
				}
				for (index = timers.length; index--;) {
					if (timers[index].elem === this && timers[index].queue === type) {
						timers[index].anim.stop(true);
						timers.splice(index, 1);
					}
				}
				for (index = 0; index < length; index++) {
					if (queue[index] && queue[index].finish) {
						queue[index].finish.call(this);
					}
				}
				delete data.finish;
			});
		},
	});
	jQuery2.each(["toggle", "show", "hide"], function (_i, name) {
		var cssFn = jQuery2.fn[name];
		jQuery2.fn[name] = function (speed, easing, callback) {
			return speed == null || typeof speed === "boolean"
				? cssFn.apply(this, arguments)
				: this.animate(genFx(name, true), speed, easing, callback);
		};
	});
	jQuery2.each(
		{
			slideDown: genFx("show"),
			slideUp: genFx("hide"),
			slideToggle: genFx("toggle"),
			fadeIn: { opacity: "show" },
			fadeOut: { opacity: "hide" },
			fadeToggle: { opacity: "toggle" },
		},
		function (name, props) {
			jQuery2.fn[name] = function (speed, easing, callback) {
				return this.animate(props, speed, easing, callback);
			};
		},
	);
	jQuery2.timers = [];
	jQuery2.fx.tick = function () {
		var timer,
			i2 = 0,
			timers = jQuery2.timers;
		fxNow = Date.now();
		for (; i2 < timers.length; i2++) {
			timer = timers[i2];
			if (!timer() && timers[i2] === timer) {
				timers.splice(i2--, 1);
			}
		}
		if (!timers.length) {
			jQuery2.fx.stop();
		}
		fxNow = void 0;
	};
	jQuery2.fx.timer = function (timer) {
		jQuery2.timers.push(timer);
		jQuery2.fx.start();
	};
	jQuery2.fx.start = function () {
		if (inProgress) {
			return;
		}
		inProgress = true;
		schedule();
	};
	jQuery2.fx.stop = function () {
		inProgress = null;
	};
	jQuery2.fx.speeds = {
		slow: 600,
		fast: 200,
		// Default speed
		_default: 400,
	};
	jQuery2.fn.delay = function (time, type) {
		time = jQuery2.fx ? jQuery2.fx.speeds[time] || time : time;
		type = type || "fx";
		return this.queue(type, function (next, hooks) {
			var timeout = window2.setTimeout(next, time);
			hooks.stop = function () {
				window2.clearTimeout(timeout);
			};
		});
	};
	var rfocusable = /^(?:input|select|textarea|button)$/i,
		rclickable = /^(?:a|area)$/i;
	jQuery2.fn.extend({
		prop: function (name, value) {
			return access(this, jQuery2.prop, name, value, arguments.length > 1);
		},
		removeProp: function (name) {
			return this.each(function () {
				delete this[jQuery2.propFix[name] || name];
			});
		},
	});
	jQuery2.extend({
		prop: function (elem, name, value) {
			var ret,
				hooks,
				nType = elem.nodeType;
			if (nType === 3 || nType === 8 || nType === 2) {
				return;
			}
			if (nType !== 1 || !jQuery2.isXMLDoc(elem)) {
				name = jQuery2.propFix[name] || name;
				hooks = jQuery2.propHooks[name];
			}
			if (value !== void 0) {
				if (hooks && "set" in hooks && (ret = hooks.set(elem, value, name)) !== void 0) {
					return ret;
				}
				return (elem[name] = value);
			}
			if (hooks && "get" in hooks && (ret = hooks.get(elem, name)) !== null) {
				return ret;
			}
			return elem[name];
		},
		propHooks: {
			tabIndex: {
				get: function (elem) {
					var tabindex = elem.getAttribute("tabindex");
					if (tabindex) {
						return parseInt(tabindex, 10);
					}
					if (
						rfocusable.test(elem.nodeName) || // href-less anchor's `tabIndex` property value is `0` and
						// the `tabindex` attribute value: `null`. We want `-1`.
						(rclickable.test(elem.nodeName) && elem.href)
					) {
						return 0;
					}
					return -1;
				},
			},
		},
		propFix: {
			for: "htmlFor",
			class: "className",
		},
	});
	if (isIE) {
		jQuery2.propHooks.selected = {
			get: function (elem) {
				var parent = elem.parentNode;
				if (parent && parent.parentNode) {
					parent.parentNode.selectedIndex;
				}
				return null;
			},
			set: function (elem) {
				var parent = elem.parentNode;
				if (parent) {
					parent.selectedIndex;
					if (parent.parentNode) {
						parent.parentNode.selectedIndex;
					}
				}
			},
		};
	}
	jQuery2.each(
		[
			"tabIndex",
			"readOnly",
			"maxLength",
			"cellSpacing",
			"cellPadding",
			"rowSpan",
			"colSpan",
			"useMap",
			"frameBorder",
			"contentEditable",
		],
		function () {
			jQuery2.propFix[this.toLowerCase()] = this;
		},
	);
	function stripAndCollapse(value) {
		var tokens = value.match(rnothtmlwhite) || [];
		return tokens.join(" ");
	}
	function getClass(elem) {
		return (elem.getAttribute && elem.getAttribute("class")) || "";
	}
	function classesToArray(value) {
		if (Array.isArray(value)) {
			return value;
		}
		if (typeof value === "string") {
			return value.match(rnothtmlwhite) || [];
		}
		return [];
	}
	jQuery2.fn.extend({
		addClass: function (value) {
			var classNames, cur, curValue, i2, finalValue;
			if (typeof value === "function") {
				return this.each(function (j) {
					jQuery2(this).addClass(value.call(this, j, getClass(this)));
				});
			}
			classNames = classesToArray(value);
			if (classNames.length) {
				return this.each(function () {
					curValue = getClass(this);
					cur = this.nodeType === 1 && " " + stripAndCollapse(curValue) + " ";
					if (cur) {
						for (i2 = 0; i2 < classNames.length; i2++) {
							if (cur.indexOf(" " + classNames[i2] + " ") < 0) {
								cur += classNames[i2] + " ";
							}
						}
						finalValue = stripAndCollapse(cur);
						if (curValue !== finalValue) {
							this.setAttribute("class", finalValue);
						}
					}
				});
			}
			return this;
		},
		removeClass: function (value) {
			var classNames, cur, curValue, i2, finalValue;
			if (typeof value === "function") {
				return this.each(function (j) {
					jQuery2(this).removeClass(value.call(this, j, getClass(this)));
				});
			}
			if (!arguments.length) {
				return this.attr("class", "");
			}
			classNames = classesToArray(value);
			if (classNames.length) {
				return this.each(function () {
					curValue = getClass(this);
					cur = this.nodeType === 1 && " " + stripAndCollapse(curValue) + " ";
					if (cur) {
						for (i2 = 0; i2 < classNames.length; i2++) {
							while (cur.indexOf(" " + classNames[i2] + " ") > -1) {
								cur = cur.replace(" " + classNames[i2] + " ", " ");
							}
						}
						finalValue = stripAndCollapse(cur);
						if (curValue !== finalValue) {
							this.setAttribute("class", finalValue);
						}
					}
				});
			}
			return this;
		},
		toggleClass: function (value, stateVal) {
			var classNames, i2, self;
			if (typeof value === "function") {
				return this.each(function (i3) {
					jQuery2(this).toggleClass(value.call(this, i3, getClass(this), stateVal), stateVal);
				});
			}
			if (typeof stateVal === "boolean") {
				return stateVal ? this.addClass(value) : this.removeClass(value);
			}
			classNames = classesToArray(value);
			if (classNames.length) {
				return this.each(function () {
					self = jQuery2(this);
					for (i2 = 0; i2 < classNames.length; i2++) {
						if (self.hasClass(classNames[i2])) {
							self.removeClass(classNames[i2]);
						} else {
							self.addClass(classNames[i2]);
						}
					}
				});
			}
			return this;
		},
		hasClass: function (selector) {
			var className, i2;
			className = " " + selector + " ";
			for (i2 = 0; i2 < this.length; i2++) {
				if (
					this[i2].nodeType === 1 &&
					(" " + stripAndCollapse(getClass(this[i2])) + " ").indexOf(className) > -1
				) {
					return true;
				}
			}
			return false;
		},
	});
	jQuery2.fn.extend({
		val: function (value) {
			var hooks,
				ret,
				valueIsFunction,
				elem = this[0];
			if (!arguments.length) {
				if (elem) {
					hooks = jQuery2.valHooks[elem.type] || jQuery2.valHooks[elem.nodeName.toLowerCase()];
					if (hooks && "get" in hooks && (ret = hooks.get(elem, "value")) !== void 0) {
						return ret;
					}
					ret = elem.value;
					return ret == null ? "" : ret;
				}
				return;
			}
			valueIsFunction = typeof value === "function";
			return this.each(function (i2) {
				var val;
				if (this.nodeType !== 1) {
					return;
				}
				if (valueIsFunction) {
					val = value.call(this, i2, jQuery2(this).val());
				} else {
					val = value;
				}
				if (val == null) {
					val = "";
				} else if (typeof val === "number") {
					val += "";
				} else if (Array.isArray(val)) {
					val = jQuery2.map(val, function (value2) {
						return value2 == null ? "" : value2 + "";
					});
				}
				hooks = jQuery2.valHooks[this.type] || jQuery2.valHooks[this.nodeName.toLowerCase()];
				if (!hooks || !("set" in hooks) || hooks.set(this, val, "value") === void 0) {
					this.value = val;
				}
			});
		},
	});
	jQuery2.extend({
		valHooks: {
			select: {
				get: function (elem) {
					var value,
						option,
						i2,
						options = elem.options,
						index = elem.selectedIndex,
						one = elem.type === "select-one",
						values = one ? null : [],
						max = one ? index + 1 : options.length;
					if (index < 0) {
						i2 = max;
					} else {
						i2 = one ? index : 0;
					}
					for (; i2 < max; i2++) {
						option = options[i2];
						if (
							option.selected && // Don't return options that are disabled or in a disabled optgroup
							!option.disabled &&
							(!option.parentNode.disabled || !nodeName(option.parentNode, "optgroup"))
						) {
							value = jQuery2(option).val();
							if (one) {
								return value;
							}
							values.push(value);
						}
					}
					return values;
				},
				set: function (elem, value) {
					var optionSet,
						option,
						options = elem.options,
						values = jQuery2.makeArray(value),
						i2 = options.length;
					while (i2--) {
						option = options[i2];
						if ((option.selected = jQuery2.inArray(jQuery2(option).val(), values) > -1)) {
							optionSet = true;
						}
					}
					if (!optionSet) {
						elem.selectedIndex = -1;
					}
					return values;
				},
			},
		},
	});
	if (isIE) {
		jQuery2.valHooks.option = {
			get: function (elem) {
				var val = elem.getAttribute("value");
				return val != null
					? val
					: // Support: IE <=10 - 11+
						// option.text throws exceptions (trac-14686, trac-14858)
						// Strip and collapse whitespace
						// https://html.spec.whatwg.org/#strip-and-collapse-whitespace
						stripAndCollapse(jQuery2.text(elem));
			},
		};
	}
	jQuery2.each(["radio", "checkbox"], function () {
		jQuery2.valHooks[this] = {
			set: function (elem, value) {
				if (Array.isArray(value)) {
					return (elem.checked = jQuery2.inArray(jQuery2(elem).val(), value) > -1);
				}
			},
		};
	});
	var rfocusMorph = /^(?:focusinfocus|focusoutblur)$/,
		stopPropagationCallback = function (e) {
			e.stopPropagation();
		};
	jQuery2.extend(jQuery2.event, {
		trigger: function (event, data, elem, onlyHandlers) {
			var i2,
				cur,
				tmp,
				eventPath,
				bubbleType,
				ontype,
				handle,
				special,
				lastElement,
				type = hasOwn.call(event, "type") ? event.type : event,
				namespaces = hasOwn.call(event, "namespace") ? event.namespace.split(".") : [];
			cur = lastElement = tmp = elem = elem || document$1;
			eventPath = [cur];
			if (elem.nodeType === 3 || elem.nodeType === 8) {
				return;
			}
			if (rfocusMorph.test(type + jQuery2.event.triggered)) {
				return;
			}
			if (type.indexOf(".") > -1) {
				namespaces = type.split(".");
				type = namespaces.shift();
				namespaces.sort();
			}
			ontype = type.indexOf(":") < 0 && "on" + type;
			event = event[jQuery2.expando]
				? event
				: new jQuery2.Event(type, typeof event === "object" && event);
			event.isTrigger = onlyHandlers ? 2 : 3;
			event.namespace = namespaces.join(".");
			event.rnamespace = event.namespace
				? new RegExp("(^|\\.)" + namespaces.join("\\.(?:.*\\.|)") + "(\\.|$)")
				: null;
			event.result = void 0;
			if (!event.target) {
				event.target = elem;
			}
			data = data == null ? [event] : jQuery2.makeArray(data, [event]);
			special = jQuery2.event.special[type] || {};
			if (!onlyHandlers && special.trigger && special.trigger.apply(elem, data) === false) {
				return;
			}
			if (!onlyHandlers && !special.noBubble && !isWindow(elem)) {
				bubbleType = special.delegateType || type;
				if (!rfocusMorph.test(bubbleType + type)) {
					cur = cur.parentNode;
				}
				for (; cur; cur = cur.parentNode) {
					eventPath.push(cur);
					tmp = cur;
				}
				if (tmp === (elem.ownerDocument || document$1)) {
					eventPath.push(tmp.defaultView || tmp.parentWindow || window2);
				}
			}
			for (i2 = 0; i2 < eventPath.length && !event.isPropagationStopped(); i2++) {
				cur = eventPath[i2];
				lastElement = cur;
				event.type = i2 ? bubbleType : special.bindType || type;
				handle =
					(dataPriv.get(cur, "events") || /* @__PURE__ */ Object.create(null))[event.type] &&
					dataPriv.get(cur, "handle");
				if (handle) {
					handle.apply(cur, data);
				}
				handle = ontype && cur[ontype];
				if (handle && handle.apply && acceptData(cur)) {
					event.result = handle.apply(cur, data);
					if (event.result === false) {
						event.preventDefault();
					}
				}
			}
			event.type = type;
			if (!onlyHandlers && !event.isDefaultPrevented()) {
				if (
					(!special._default || special._default.apply(eventPath.pop(), data) === false) &&
					acceptData(elem)
				) {
					if (ontype && typeof elem[type] === "function" && !isWindow(elem)) {
						tmp = elem[ontype];
						if (tmp) {
							elem[ontype] = null;
						}
						jQuery2.event.triggered = type;
						if (event.isPropagationStopped()) {
							lastElement.addEventListener(type, stopPropagationCallback);
						}
						elem[type]();
						if (event.isPropagationStopped()) {
							lastElement.removeEventListener(type, stopPropagationCallback);
						}
						jQuery2.event.triggered = void 0;
						if (tmp) {
							elem[ontype] = tmp;
						}
					}
				}
			}
			return event.result;
		},
		// Piggyback on a donor event to simulate a different one
		// Used only for `focus(in | out)` events
		simulate: function (type, elem, event) {
			var e = jQuery2.extend(new jQuery2.Event(), event, {
				type,
				isSimulated: true,
			});
			jQuery2.event.trigger(e, null, elem);
		},
	});
	jQuery2.fn.extend({
		trigger: function (type, data) {
			return this.each(function () {
				jQuery2.event.trigger(type, data, this);
			});
		},
		triggerHandler: function (type, data) {
			var elem = this[0];
			if (elem) {
				return jQuery2.event.trigger(type, data, elem, true);
			}
		},
	});
	var location = window2.location;
	var nonce = { guid: Date.now() };
	var rquery = /\?/;
	jQuery2.parseXML = function (data) {
		var xml, parserErrorElem;
		if (!data || typeof data !== "string") {
			return null;
		}
		try {
			xml = new window2.DOMParser().parseFromString(data, "text/xml");
		} catch (e) {}
		parserErrorElem = xml && xml.querySelector("parsererror");
		if (!xml || parserErrorElem) {
			jQuery2.error(
				"Invalid XML: " +
					(parserErrorElem
						? jQuery2
								.map(parserErrorElem.childNodes, function (el) {
									return el.textContent;
								})
								.join("\n")
						: data),
			);
		}
		return xml;
	};
	var rbracket = /\[\]$/,
		rCRLF = /\r?\n/g,
		rsubmitterTypes = /^(?:submit|button|image|reset|file)$/i,
		rsubmittable = /^(?:input|select|textarea|keygen)/i;
	function buildParams(prefix, obj, traditional, add) {
		var name;
		if (Array.isArray(obj)) {
			jQuery2.each(obj, function (i2, v) {
				if (traditional || rbracket.test(prefix)) {
					add(prefix, v);
				} else {
					buildParams(
						prefix + "[" + (typeof v === "object" && v != null ? i2 : "") + "]",
						v,
						traditional,
						add,
					);
				}
			});
		} else if (!traditional && toType(obj) === "object") {
			for (name in obj) {
				buildParams(prefix + "[" + name + "]", obj[name], traditional, add);
			}
		} else {
			add(prefix, obj);
		}
	}
	jQuery2.param = function (a, traditional) {
		var prefix,
			s = [],
			add = function (key, valueOrFunction) {
				var value = typeof valueOrFunction === "function" ? valueOrFunction() : valueOrFunction;
				s[s.length] =
					encodeURIComponent(key) + "=" + encodeURIComponent(value == null ? "" : value);
			};
		if (a == null) {
			return "";
		}
		if (Array.isArray(a) || (a.jquery && !jQuery2.isPlainObject(a))) {
			jQuery2.each(a, function () {
				add(this.name, this.value);
			});
		} else {
			for (prefix in a) {
				buildParams(prefix, a[prefix], traditional, add);
			}
		}
		return s.join("&");
	};
	jQuery2.fn.extend({
		serialize: function () {
			return jQuery2.param(this.serializeArray());
		},
		serializeArray: function () {
			return this.map(function () {
				var elements = jQuery2.prop(this, "elements");
				if (elements) {
					return jQuery2.makeArray(elements);
				}
				if (rsubmittable.test(this.nodeName)) {
					return this;
				}
				return [];
			})
				.filter(function () {
					var type = this.type;
					return (
						this.name &&
						!jQuery2(this).is(":disabled") &&
						!rsubmitterTypes.test(type) &&
						(this.checked || !rcheckableType.test(type))
					);
				})
				.map(function (_i, elem) {
					var val = jQuery2(this).val();
					if (val == null) {
						return null;
					}
					if (Array.isArray(val)) {
						return jQuery2.map(val, function (val2) {
							return { name: elem.name, value: val2.replace(rCRLF, "\r\n") };
						});
					}
					return { name: elem.name, value: val.replace(rCRLF, "\r\n") };
				})
				.get();
		},
	});
	var r20 = /%20/g,
		rhash = /#.*$/,
		rantiCache = /([?&])_=[^&]*/,
		rheaders = /^(.*?):[ \t]*([^\r\n]*)$/gm,
		rlocalProtocol = /^(?:about|app|app-storage|.+-extension|file|res|widget):$/,
		rnoContent = /^(?:GET|HEAD)$/,
		rprotocol = /^\/\//,
		prefilters = {},
		transports = {},
		allTypes = "*/".concat("*"),
		originAnchor = createElement("a");
	originAnchor.href = location.href;
	function addToPrefiltersOrTransports(structure) {
		return function (dataTypeExpression, func) {
			if (typeof dataTypeExpression !== "string") {
				func = dataTypeExpression;
				dataTypeExpression = "*";
			}
			var dataType,
				i2,
				dataTypes = dataTypeExpression.toLowerCase().match(rnothtmlwhite) || [];
			if (typeof func === "function") {
				for (i2 = 0; i2 < dataTypes.length; i2++) {
					dataType = dataTypes[i2];
					if (dataType[0] === "+") {
						dataType = dataType.slice(1) || "*";
						(structure[dataType] = structure[dataType] || []).unshift(func);
					} else {
						(structure[dataType] = structure[dataType] || []).push(func);
					}
				}
			}
		};
	}
	function inspectPrefiltersOrTransports(structure, options, originalOptions, jqXHR) {
		var inspected = {},
			seekingTransport = structure === transports;
		function inspect(dataType) {
			var selected;
			inspected[dataType] = true;
			jQuery2.each(structure[dataType] || [], function (_, prefilterOrFactory) {
				var dataTypeOrTransport = prefilterOrFactory(options, originalOptions, jqXHR);
				if (
					typeof dataTypeOrTransport === "string" &&
					!seekingTransport &&
					!inspected[dataTypeOrTransport]
				) {
					options.dataTypes.unshift(dataTypeOrTransport);
					inspect(dataTypeOrTransport);
					return false;
				} else if (seekingTransport) {
					return !(selected = dataTypeOrTransport);
				}
			});
			return selected;
		}
		return inspect(options.dataTypes[0]) || (!inspected["*"] && inspect("*"));
	}
	function ajaxExtend(target, src) {
		var key,
			deep,
			flatOptions = jQuery2.ajaxSettings.flatOptions || {};
		for (key in src) {
			if (src[key] !== void 0) {
				(flatOptions[key] ? target : deep || (deep = {}))[key] = src[key];
			}
		}
		if (deep) {
			jQuery2.extend(true, target, deep);
		}
		return target;
	}
	function ajaxHandleResponses(s, jqXHR, responses) {
		var ct,
			type,
			finalDataType,
			firstDataType,
			contents = s.contents,
			dataTypes = s.dataTypes;
		while (dataTypes.length && dataTypes[0] === "*") {
			dataTypes.shift();
			if (ct === void 0) {
				ct = s.mimeType || jqXHR.getResponseHeader("Content-Type");
			}
		}
		if (ct) {
			for (type in contents) {
				if (contents[type] && contents[type].test(ct)) {
					dataTypes.unshift(type);
					break;
				}
			}
		}
		if (dataTypes[0] in responses) {
			finalDataType = dataTypes[0];
		} else {
			for (type in responses) {
				if (!dataTypes[0] || s.converters[type + " " + dataTypes[0]]) {
					finalDataType = type;
					break;
				}
				if (!firstDataType) {
					firstDataType = type;
				}
			}
			finalDataType = finalDataType || firstDataType;
		}
		if (finalDataType) {
			if (finalDataType !== dataTypes[0]) {
				dataTypes.unshift(finalDataType);
			}
			return responses[finalDataType];
		}
	}
	function ajaxConvert(s, response, jqXHR, isSuccess) {
		var conv2,
			current,
			conv,
			tmp,
			prev,
			converters = {},
			dataTypes = s.dataTypes.slice();
		if (dataTypes[1]) {
			for (conv in s.converters) {
				converters[conv.toLowerCase()] = s.converters[conv];
			}
		}
		current = dataTypes.shift();
		while (current) {
			if (s.responseFields[current]) {
				jqXHR[s.responseFields[current]] = response;
			}
			if (!prev && isSuccess && s.dataFilter) {
				response = s.dataFilter(response, s.dataType);
			}
			prev = current;
			current = dataTypes.shift();
			if (current) {
				if (current === "*") {
					current = prev;
				} else if (prev !== "*" && prev !== current) {
					conv = converters[prev + " " + current] || converters["* " + current];
					if (!conv) {
						for (conv2 in converters) {
							tmp = conv2.split(" ");
							if (tmp[1] === current) {
								conv = converters[prev + " " + tmp[0]] || converters["* " + tmp[0]];
								if (conv) {
									if (conv === true) {
										conv = converters[conv2];
									} else if (converters[conv2] !== true) {
										current = tmp[0];
										dataTypes.unshift(tmp[1]);
									}
									break;
								}
							}
						}
					}
					if (conv !== true) {
						if (conv && s.throws) {
							response = conv(response);
						} else {
							try {
								response = conv(response);
							} catch (e) {
								return {
									state: "parsererror",
									error: conv ? e : "No conversion from " + prev + " to " + current,
								};
							}
						}
					}
				}
			}
		}
		return { state: "success", data: response };
	}
	jQuery2.extend({
		// Counter for holding the number of active queries
		active: 0,
		// Last-Modified header cache for next request
		lastModified: {},
		etag: {},
		ajaxSettings: {
			url: location.href,
			type: "GET",
			isLocal: rlocalProtocol.test(location.protocol),
			global: true,
			processData: true,
			async: true,
			contentType: "application/x-www-form-urlencoded; charset=UTF-8",
			/*
        timeout: 0,
        data: null,
        dataType: null,
        username: null,
        password: null,
        cache: null,
        throws: false,
        traditional: false,
        headers: {},
        */
			accepts: {
				"*": allTypes,
				text: "text/plain",
				html: "text/html",
				xml: "application/xml, text/xml",
				json: "application/json, text/javascript",
			},
			contents: {
				xml: /\bxml\b/,
				html: /\bhtml/,
				json: /\bjson\b/,
			},
			responseFields: {
				xml: "responseXML",
				text: "responseText",
				json: "responseJSON",
			},
			// Data converters
			// Keys separate source (or catchall "*") and destination types with a single space
			converters: {
				// Convert anything to text
				"* text": String,
				// Text to html (true = no transformation)
				"text html": true,
				// Evaluate text as a json expression
				"text json": JSON.parse,
				// Parse text as xml
				"text xml": jQuery2.parseXML,
			},
			// For options that shouldn't be deep extended:
			// you can add your own custom options here if
			// and when you create one that shouldn't be
			// deep extended (see ajaxExtend)
			flatOptions: {
				url: true,
				context: true,
			},
		},
		// Creates a full fledged settings object into target
		// with both ajaxSettings and settings fields.
		// If target is omitted, writes into ajaxSettings.
		ajaxSetup: function (target, settings) {
			return settings
				? // Building a settings object
					ajaxExtend(ajaxExtend(target, jQuery2.ajaxSettings), settings)
				: // Extending ajaxSettings
					ajaxExtend(jQuery2.ajaxSettings, target);
		},
		ajaxPrefilter: addToPrefiltersOrTransports(prefilters),
		ajaxTransport: addToPrefiltersOrTransports(transports),
		// Main method
		ajax: function (url, options) {
			if (typeof url === "object") {
				options = url;
				url = void 0;
			}
			options = options || {};
			var transport,
				cacheURL,
				responseHeadersString,
				responseHeaders,
				timeoutTimer,
				urlAnchor,
				completed2,
				fireGlobals,
				i2,
				uncached,
				s = jQuery2.ajaxSetup({}, options),
				callbackContext = s.context || s,
				globalEventContext =
					s.context && (callbackContext.nodeType || callbackContext.jquery)
						? jQuery2(callbackContext)
						: jQuery2.event,
				deferred = jQuery2.Deferred(),
				completeDeferred = jQuery2.Callbacks("once memory"),
				statusCode = s.statusCode || {},
				requestHeaders = {},
				requestHeadersNames = {},
				strAbort = "canceled",
				jqXHR = {
					readyState: 0,
					// Builds headers hashtable if needed
					getResponseHeader: function (key) {
						var match;
						if (completed2) {
							if (!responseHeaders) {
								responseHeaders = {};
								while ((match = rheaders.exec(responseHeadersString))) {
									responseHeaders[match[1].toLowerCase() + " "] = (
										responseHeaders[match[1].toLowerCase() + " "] || []
									).concat(match[2]);
								}
							}
							match = responseHeaders[key.toLowerCase() + " "];
						}
						return match == null ? null : match.join(", ");
					},
					// Raw string
					getAllResponseHeaders: function () {
						return completed2 ? responseHeadersString : null;
					},
					// Caches the header
					setRequestHeader: function (name, value) {
						if (completed2 == null) {
							name = requestHeadersNames[name.toLowerCase()] =
								requestHeadersNames[name.toLowerCase()] || name;
							requestHeaders[name] = value;
						}
						return this;
					},
					// Overrides response content-type header
					overrideMimeType: function (type) {
						if (completed2 == null) {
							s.mimeType = type;
						}
						return this;
					},
					// Status-dependent callbacks
					statusCode: function (map) {
						var code;
						if (map) {
							if (completed2) {
								jqXHR.always(map[jqXHR.status]);
							} else {
								for (code in map) {
									statusCode[code] = [statusCode[code], map[code]];
								}
							}
						}
						return this;
					},
					// Cancel the request
					abort: function (statusText) {
						var finalText = statusText || strAbort;
						if (transport) {
							transport.abort(finalText);
						}
						done2(0, finalText);
						return this;
					},
				};
			deferred.promise(jqXHR);
			s.url = ((url || s.url || location.href) + "").replace(rprotocol, location.protocol + "//");
			s.type = options.method || options.type || s.method || s.type;
			s.dataTypes = (s.dataType || "*").toLowerCase().match(rnothtmlwhite) || [""];
			if (s.crossDomain == null) {
				urlAnchor = createElement("a");
				try {
					urlAnchor.href = s.url;
					urlAnchor.href = urlAnchor.href;
					s.crossDomain =
						originAnchor.protocol + "//" + originAnchor.host !==
						urlAnchor.protocol + "//" + urlAnchor.host;
				} catch (e) {
					s.crossDomain = true;
				}
			}
			inspectPrefiltersOrTransports(prefilters, s, options, jqXHR);
			if (s.data && s.processData && typeof s.data !== "string") {
				s.data = jQuery2.param(s.data, s.traditional);
			}
			if (completed2) {
				return jqXHR;
			}
			fireGlobals = jQuery2.event && s.global;
			if (fireGlobals && jQuery2.active++ === 0) {
				jQuery2.event.trigger("ajaxStart");
			}
			s.type = s.type.toUpperCase();
			s.hasContent = !rnoContent.test(s.type);
			cacheURL = s.url.replace(rhash, "");
			if (!s.hasContent) {
				uncached = s.url.slice(cacheURL.length);
				if (s.data && (s.processData || typeof s.data === "string")) {
					cacheURL += (rquery.test(cacheURL) ? "&" : "?") + s.data;
					delete s.data;
				}
				if (s.cache === false) {
					cacheURL = cacheURL.replace(rantiCache, "$1");
					uncached = (rquery.test(cacheURL) ? "&" : "?") + "_=" + nonce.guid++ + uncached;
				}
				s.url = cacheURL + uncached;
			} else if (
				s.data &&
				s.processData &&
				(s.contentType || "").indexOf("application/x-www-form-urlencoded") === 0
			) {
				s.data = s.data.replace(r20, "+");
			}
			if (s.ifModified) {
				if (jQuery2.lastModified[cacheURL]) {
					jqXHR.setRequestHeader("If-Modified-Since", jQuery2.lastModified[cacheURL]);
				}
				if (jQuery2.etag[cacheURL]) {
					jqXHR.setRequestHeader("If-None-Match", jQuery2.etag[cacheURL]);
				}
			}
			if ((s.data && s.hasContent && s.contentType !== false) || options.contentType) {
				jqXHR.setRequestHeader("Content-Type", s.contentType);
			}
			jqXHR.setRequestHeader(
				"Accept",
				s.dataTypes[0] && s.accepts[s.dataTypes[0]]
					? s.accepts[s.dataTypes[0]] + (s.dataTypes[0] !== "*" ? ", " + allTypes + "; q=0.01" : "")
					: s.accepts["*"],
			);
			for (i2 in s.headers) {
				jqXHR.setRequestHeader(i2, s.headers[i2]);
			}
			if (s.beforeSend && (s.beforeSend.call(callbackContext, jqXHR, s) === false || completed2)) {
				return jqXHR.abort();
			}
			strAbort = "abort";
			completeDeferred.add(s.complete);
			jqXHR.done(s.success);
			jqXHR.fail(s.error);
			transport = inspectPrefiltersOrTransports(transports, s, options, jqXHR);
			if (!transport) {
				done2(-1, "No Transport");
			} else {
				jqXHR.readyState = 1;
				if (fireGlobals) {
					globalEventContext.trigger("ajaxSend", [jqXHR, s]);
				}
				if (completed2) {
					return jqXHR;
				}
				if (s.async && s.timeout > 0) {
					timeoutTimer = window2.setTimeout(function () {
						jqXHR.abort("timeout");
					}, s.timeout);
				}
				try {
					completed2 = false;
					transport.send(requestHeaders, done2);
				} catch (e) {
					if (completed2) {
						throw e;
					}
					done2(-1, e);
				}
			}
			function done2(status, nativeStatusText, responses, headers) {
				var isSuccess, success, error, response, modified, statusText, responseURL;
				if (typeof status === "object") {
					nativeStatusText = status.statusText;
					responses = status.responses;
					headers = status.headers;
					responseURL = status.responseURL;
					status = status.status;
				}
				statusText = nativeStatusText;
				if (completed2) {
					return;
				}
				completed2 = true;
				if (timeoutTimer) {
					window2.clearTimeout(timeoutTimer);
				}
				transport = void 0;
				responseHeadersString = headers || "";
				jqXHR.readyState = status > 0 ? 4 : 0;
				isSuccess = (status >= 200 && status < 300) || status === 304;
				if (responses) {
					response = ajaxHandleResponses(s, jqXHR, responses);
				}
				if (
					!isSuccess &&
					jQuery2.inArray("script", s.dataTypes) > -1 &&
					jQuery2.inArray("json", s.dataTypes) < 0
				) {
					s.converters["text script"] = function () {};
				}
				response = ajaxConvert(s, response, jqXHR, isSuccess);
				if (isSuccess) {
					if (s.ifModified) {
						modified = jqXHR.getResponseHeader("Last-Modified");
						if (modified) {
							jQuery2.lastModified[cacheURL] = modified;
						}
						modified = jqXHR.getResponseHeader("etag");
						if (modified) {
							jQuery2.etag[cacheURL] = modified;
						}
					}
					if (status === 204 || s.type === "HEAD") {
						statusText = "nocontent";
					} else if (status === 304) {
						statusText = "notmodified";
					} else {
						statusText = response.state;
						success = response.data;
						error = response.error;
						isSuccess = !error;
					}
				} else {
					error = statusText;
					if (status || !statusText) {
						statusText = "error";
						if (status < 0) {
							status = 0;
						}
					}
				}
				jqXHR.status = status;
				jqXHR.statusText = (nativeStatusText || statusText) + "";
				jqXHR.responseURL = responseURL;
				if (isSuccess) {
					deferred.resolveWith(callbackContext, [success, statusText, jqXHR]);
				} else {
					deferred.rejectWith(callbackContext, [jqXHR, statusText, error]);
				}
				jqXHR.statusCode(statusCode);
				statusCode = void 0;
				if (fireGlobals) {
					globalEventContext.trigger(isSuccess ? "ajaxSuccess" : "ajaxError", [
						jqXHR,
						s,
						isSuccess ? success : error,
					]);
				}
				completeDeferred.fireWith(callbackContext, [jqXHR, statusText]);
				if (fireGlobals) {
					globalEventContext.trigger("ajaxComplete", [jqXHR, s]);
					if (!--jQuery2.active) {
						jQuery2.event.trigger("ajaxStop");
					}
				}
			}
			return jqXHR;
		},
		getJSON: function (url, data, callback) {
			return jQuery2.get(url, data, callback, "json");
		},
		getScript: function (url, callback) {
			return jQuery2.get(url, void 0, callback, "script");
		},
	});
	jQuery2.each(["get", "post"], function (_i, method) {
		jQuery2[method] = function (url, data, callback, type) {
			if (typeof data === "function" || data === null) {
				type = type || callback;
				callback = data;
				data = void 0;
			}
			return jQuery2.ajax(
				jQuery2.extend(
					{
						url,
						type: method,
						dataType: type,
						data,
						success: callback,
					},
					jQuery2.isPlainObject(url) && url,
				),
			);
		};
	});
	jQuery2.ajaxPrefilter(function (s) {
		var i2;
		for (i2 in s.headers) {
			if (i2.toLowerCase() === "content-type") {
				s.contentType = s.headers[i2] || "";
			}
		}
	});
	jQuery2._evalUrl = function (url, options, doc) {
		return jQuery2.ajax({
			url,
			// Make this explicit, since user can override this through ajaxSetup (trac-11264)
			type: "GET",
			dataType: "script",
			cache: true,
			async: false,
			global: false,
			scriptAttrs: options.crossOrigin ? { crossOrigin: options.crossOrigin } : void 0,
			// Only evaluate the response if it is successful (gh-4126)
			// dataFilter is not invoked for failure responses, so using it instead
			// of the default converter is kludgy but it works.
			converters: {
				"text script": function () {},
			},
			dataFilter: function (response) {
				jQuery2.globalEval(response, options, doc);
			},
		});
	};
	jQuery2.fn.extend({
		wrapAll: function (html) {
			var wrap;
			if (this[0]) {
				if (typeof html === "function") {
					html = html.call(this[0]);
				}
				wrap = jQuery2(html, this[0].ownerDocument).eq(0).clone(true);
				if (this[0].parentNode) {
					wrap.insertBefore(this[0]);
				}
				wrap
					.map(function () {
						var elem = this;
						while (elem.firstElementChild) {
							elem = elem.firstElementChild;
						}
						return elem;
					})
					.append(this);
			}
			return this;
		},
		wrapInner: function (html) {
			if (typeof html === "function") {
				return this.each(function (i2) {
					jQuery2(this).wrapInner(html.call(this, i2));
				});
			}
			return this.each(function () {
				var self = jQuery2(this),
					contents = self.contents();
				if (contents.length) {
					contents.wrapAll(html);
				} else {
					self.append(html);
				}
			});
		},
		wrap: function (html) {
			var htmlIsFunction = typeof html === "function";
			return this.each(function (i2) {
				jQuery2(this).wrapAll(htmlIsFunction ? html.call(this, i2) : html);
			});
		},
		unwrap: function (selector) {
			this.parent(selector)
				.not("body")
				.each(function () {
					jQuery2(this).replaceWith(this.childNodes);
				});
			return this;
		},
	});
	jQuery2.expr.pseudos.hidden = function (elem) {
		return !jQuery2.expr.pseudos.visible(elem);
	};
	jQuery2.expr.pseudos.visible = function (elem) {
		return !!(elem.offsetWidth || elem.offsetHeight || elem.getClientRects().length);
	};
	jQuery2.ajaxSettings.xhr = function () {
		return new window2.XMLHttpRequest();
	};
	var xhrSuccessStatus = {
		// File protocol always yields status code 0, assume 200
		0: 200,
	};
	jQuery2.ajaxTransport(function (options) {
		var callback;
		return {
			send: function (headers, complete) {
				var i2,
					xhr = options.xhr();
				xhr.open(options.type, options.url, options.async, options.username, options.password);
				if (options.xhrFields) {
					for (i2 in options.xhrFields) {
						xhr[i2] = options.xhrFields[i2];
					}
				}
				if (options.mimeType && xhr.overrideMimeType) {
					xhr.overrideMimeType(options.mimeType);
				}
				if (!options.crossDomain && !headers["X-Requested-With"]) {
					headers["X-Requested-With"] = "XMLHttpRequest";
				}
				for (i2 in headers) {
					xhr.setRequestHeader(i2, headers[i2]);
				}
				callback = function (type) {
					return function () {
						if (callback) {
							callback = xhr.onload = xhr.onerror = xhr.onabort = xhr.ontimeout = null;
							if (type === "abort") {
								xhr.abort();
							} else if (type === "error") {
								complete({
									// File: protocol always yields status 0; see trac-8605, trac-14207
									status: xhr.status,
									statusText: xhr.statusText,
									responseURL: xhr.responseURL,
								});
							} else {
								complete({
									status: xhrSuccessStatus[xhr.status] || xhr.status,
									statusText: xhr.statusText,
									// For XHR2 non-text, let the caller handle it (gh-2498)
									responses:
										(xhr.responseType || "text") === "text"
											? { text: xhr.responseText }
											: { binary: xhr.response },
									headers: xhr.getAllResponseHeaders(),
									responseURL: xhr.responseURL,
								});
							}
						}
					};
				};
				xhr.onload = callback();
				xhr.onabort = xhr.onerror = xhr.ontimeout = callback("error");
				callback = callback("abort");
				try {
					xhr.send((options.hasContent && options.data) || null);
				} catch (e) {
					if (callback) {
						throw e;
					}
				}
			},
			abort: function () {
				if (callback) {
					callback();
				}
			},
		};
	});
	function canUseScriptTag(s) {
		return (
			s.scriptAttrs ||
			(!s.headers &&
				(s.crossDomain || // When dealing with JSONP (`s.dataTypes` include "json" then)
					// don't use a script tag so that error responses still may have
					// `responseJSON` set. Continue using a script tag for JSONP requests that:
					//   * are cross-domain as AJAX requests won't work without a CORS setup
					//   * have `scriptAttrs` set as that's a script-only functionality
					// Note that this means JSONP requests violate strict CSP script-src settings.
					// A proper solution is to migrate from using JSONP to a CORS setup.
					(s.async && jQuery2.inArray("json", s.dataTypes) < 0)))
		);
	}
	jQuery2.ajaxSetup({
		accepts: {
			script:
				"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript",
		},
		converters: {
			"text script": function (text) {
				jQuery2.globalEval(text);
				return text;
			},
		},
	});
	jQuery2.ajaxPrefilter("script", function (s) {
		if (s.cache === void 0) {
			s.cache = false;
		}
		if (canUseScriptTag(s)) {
			s.type = "GET";
		}
	});
	jQuery2.ajaxTransport("script", function (s) {
		if (canUseScriptTag(s)) {
			var script, callback;
			return {
				send: function (_, complete) {
					script = jQuery2("<script>")
						.attr(s.scriptAttrs || {})
						.prop({ charset: s.scriptCharset, src: s.url })
						.on(
							"load error",
							(callback = function (evt) {
								script.remove();
								callback = null;
								if (evt) {
									complete(evt.type === "error" ? 404 : 200, evt.type);
								}
							}),
						);
					document$1.head.appendChild(script[0]);
				},
				abort: function () {
					if (callback) {
						callback();
					}
				},
			};
		}
	});
	var oldCallbacks = [],
		rjsonp = /(=)\?(?=&|$)|\?\?/;
	jQuery2.ajaxSetup({
		jsonp: "callback",
		jsonpCallback: function () {
			var callback = oldCallbacks.pop() || jQuery2.expando + "_" + nonce.guid++;
			this[callback] = true;
			return callback;
		},
	});
	jQuery2.ajaxPrefilter("jsonp", function (s, originalSettings, jqXHR) {
		var callbackName,
			overwritten,
			responseContainer,
			jsonProp =
				s.jsonp !== false &&
				(rjsonp.test(s.url)
					? "url"
					: typeof s.data === "string" &&
						(s.contentType || "").indexOf("application/x-www-form-urlencoded") === 0 &&
						rjsonp.test(s.data) &&
						"data");
		callbackName = s.jsonpCallback =
			typeof s.jsonpCallback === "function" ? s.jsonpCallback() : s.jsonpCallback;
		if (jsonProp) {
			s[jsonProp] = s[jsonProp].replace(rjsonp, "$1" + callbackName);
		} else if (s.jsonp !== false) {
			s.url += (rquery.test(s.url) ? "&" : "?") + s.jsonp + "=" + callbackName;
		}
		s.converters["script json"] = function () {
			if (!responseContainer) {
				jQuery2.error(callbackName + " was not called");
			}
			return responseContainer[0];
		};
		s.dataTypes[0] = "json";
		overwritten = window2[callbackName];
		window2[callbackName] = function () {
			responseContainer = arguments;
		};
		jqXHR.always(function () {
			if (overwritten === void 0) {
				jQuery2(window2).removeProp(callbackName);
			} else {
				window2[callbackName] = overwritten;
			}
			if (s[callbackName]) {
				s.jsonpCallback = originalSettings.jsonpCallback;
				oldCallbacks.push(callbackName);
			}
			if (responseContainer && typeof overwritten === "function") {
				overwritten(responseContainer[0]);
			}
			responseContainer = overwritten = void 0;
		});
		return "script";
	});
	jQuery2.ajaxPrefilter(function (s, origOptions) {
		if (
			typeof s.data !== "string" &&
			!jQuery2.isPlainObject(s.data) &&
			!Array.isArray(s.data) && // Don't disable data processing if explicitly set by the user.
			!("processData" in origOptions)
		) {
			s.processData = false;
		}
		if (s.data instanceof window2.FormData) {
			s.contentType = false;
		}
	});
	jQuery2.parseHTML = function (data, context, keepScripts) {
		if (typeof data !== "string" && !isObviousHtml(data + "")) {
			return [];
		}
		if (typeof context === "boolean") {
			keepScripts = context;
			context = false;
		}
		var parsed, scripts;
		if (!context) {
			context = new window2.DOMParser().parseFromString("", "text/html");
		}
		parsed = rsingleTag.exec(data);
		scripts = !keepScripts && [];
		if (parsed) {
			return [context.createElement(parsed[1])];
		}
		parsed = buildFragment([data], context, scripts);
		if (scripts && scripts.length) {
			jQuery2(scripts).remove();
		}
		return jQuery2.merge([], parsed.childNodes);
	};
	jQuery2.fn.load = function (url, params, callback) {
		var selector,
			type,
			response,
			self = this,
			off = url.indexOf(" ");
		if (off > -1) {
			selector = stripAndCollapse(url.slice(off));
			url = url.slice(0, off);
		}
		if (typeof params === "function") {
			callback = params;
			params = void 0;
		} else if (params && typeof params === "object") {
			type = "POST";
		}
		if (self.length > 0) {
			jQuery2
				.ajax({
					url,
					// If "type" variable is undefined, then "GET" method will be used.
					// Make value of this field explicit since
					// user can override it through ajaxSetup method
					type: type || "GET",
					dataType: "html",
					data: params,
				})
				.done(function (responseText) {
					response = arguments;
					self.html(
						selector
							? // If a selector was specified, locate the right elements in a dummy div
								// Exclude scripts to avoid IE 'Permission Denied' errors
								jQuery2("<div>").append(jQuery2.parseHTML(responseText)).find(selector)
							: // Otherwise use the full result
								responseText,
					);
				})
				.always(
					callback &&
						function (jqXHR, status) {
							self.each(function () {
								callback.apply(this, response || [jqXHR.responseText, status, jqXHR]);
							});
						},
				);
		}
		return this;
	};
	jQuery2.expr.pseudos.animated = function (elem) {
		return jQuery2.grep(jQuery2.timers, function (fn) {
			return elem === fn.elem;
		}).length;
	};
	jQuery2.offset = {
		setOffset: function (elem, options, i2) {
			var curPosition,
				curLeft,
				curCSSTop,
				curTop,
				curOffset,
				curCSSLeft,
				calculatePosition,
				position = jQuery2.css(elem, "position"),
				curElem = jQuery2(elem),
				props = {};
			if (position === "static") {
				elem.style.position = "relative";
			}
			curOffset = curElem.offset();
			curCSSTop = jQuery2.css(elem, "top");
			curCSSLeft = jQuery2.css(elem, "left");
			calculatePosition =
				(position === "absolute" || position === "fixed") &&
				(curCSSTop + curCSSLeft).indexOf("auto") > -1;
			if (calculatePosition) {
				curPosition = curElem.position();
				curTop = curPosition.top;
				curLeft = curPosition.left;
			} else {
				curTop = parseFloat(curCSSTop) || 0;
				curLeft = parseFloat(curCSSLeft) || 0;
			}
			if (typeof options === "function") {
				options = options.call(elem, i2, jQuery2.extend({}, curOffset));
			}
			if (options.top != null) {
				props.top = options.top - curOffset.top + curTop;
			}
			if (options.left != null) {
				props.left = options.left - curOffset.left + curLeft;
			}
			if ("using" in options) {
				options.using.call(elem, props);
			} else {
				curElem.css(props);
			}
		},
	};
	jQuery2.fn.extend({
		// offset() relates an element's border box to the document origin
		offset: function (options) {
			if (arguments.length) {
				return options === void 0
					? this
					: this.each(function (i2) {
							jQuery2.offset.setOffset(this, options, i2);
						});
			}
			var rect,
				win,
				elem = this[0];
			if (!elem) {
				return;
			}
			if (!elem.getClientRects().length) {
				return { top: 0, left: 0 };
			}
			rect = elem.getBoundingClientRect();
			win = elem.ownerDocument.defaultView;
			return {
				top: rect.top + win.pageYOffset,
				left: rect.left + win.pageXOffset,
			};
		},
		// position() relates an element's margin box to its offset parent's padding box
		// This corresponds to the behavior of CSS absolute positioning
		position: function () {
			if (!this[0]) {
				return;
			}
			var offsetParent,
				offset,
				doc,
				elem = this[0],
				parentOffset = { top: 0, left: 0 };
			if (jQuery2.css(elem, "position") === "fixed") {
				offset = elem.getBoundingClientRect();
			} else {
				offset = this.offset();
				doc = elem.ownerDocument;
				offsetParent = elem.offsetParent || doc.documentElement;
				while (
					offsetParent &&
					offsetParent !== doc.documentElement &&
					jQuery2.css(offsetParent, "position") === "static"
				) {
					offsetParent = offsetParent.offsetParent || doc.documentElement;
				}
				if (
					offsetParent &&
					offsetParent !== elem &&
					offsetParent.nodeType === 1 &&
					jQuery2.css(offsetParent, "position") !== "static"
				) {
					parentOffset = jQuery2(offsetParent).offset();
					parentOffset.top += jQuery2.css(offsetParent, "borderTopWidth", true);
					parentOffset.left += jQuery2.css(offsetParent, "borderLeftWidth", true);
				}
			}
			return {
				top: offset.top - parentOffset.top - jQuery2.css(elem, "marginTop", true),
				left: offset.left - parentOffset.left - jQuery2.css(elem, "marginLeft", true),
			};
		},
		// This method will return documentElement in the following cases:
		// 1) For the element inside the iframe without offsetParent, this method will return
		//    documentElement of the parent window
		// 2) For the hidden or detached element
		// 3) For body or html element, i.e. in case of the html node - it will return itself
		//
		// but those exceptions were never presented as a real life use-cases
		// and might be considered as more preferable results.
		//
		// This logic, however, is not guaranteed and can change at any point in the future
		offsetParent: function () {
			return this.map(function () {
				var offsetParent = this.offsetParent;
				while (offsetParent && jQuery2.css(offsetParent, "position") === "static") {
					offsetParent = offsetParent.offsetParent;
				}
				return offsetParent || documentElement$1;
			});
		},
	});
	jQuery2.each({ scrollLeft: "pageXOffset", scrollTop: "pageYOffset" }, function (method, prop) {
		var top = "pageYOffset" === prop;
		jQuery2.fn[method] = function (val) {
			return access(
				this,
				function (elem, method2, val2) {
					var win;
					if (isWindow(elem)) {
						win = elem;
					} else if (elem.nodeType === 9) {
						win = elem.defaultView;
					}
					if (val2 === void 0) {
						return win ? win[prop] : elem[method2];
					}
					if (win) {
						win.scrollTo(!top ? val2 : win.pageXOffset, top ? val2 : win.pageYOffset);
					} else {
						elem[method2] = val2;
					}
				},
				method,
				val,
				arguments.length,
			);
		};
	});
	jQuery2.each({ Height: "height", Width: "width" }, function (name, type) {
		jQuery2.each(
			{
				padding: "inner" + name,
				content: type,
				"": "outer" + name,
			},
			function (defaultExtra, funcName) {
				jQuery2.fn[funcName] = function (margin, value) {
					var chainable = arguments.length && (defaultExtra || typeof margin !== "boolean"),
						extra = defaultExtra || (margin === true || value === true ? "margin" : "border");
					return access(
						this,
						function (elem, type2, value2) {
							var doc;
							if (isWindow(elem)) {
								return funcName.indexOf("outer") === 0
									? elem["inner" + name]
									: elem.document.documentElement["client" + name];
							}
							if (elem.nodeType === 9) {
								doc = elem.documentElement;
								return Math.max(
									elem.body["scroll" + name],
									doc["scroll" + name],
									elem.body["offset" + name],
									doc["offset" + name],
									doc["client" + name],
								);
							}
							return value2 === void 0
								? // Get width or height on the element, requesting but not forcing parseFloat
									jQuery2.css(elem, type2, extra)
								: // Set width or height on the element
									jQuery2.style(elem, type2, value2, extra);
						},
						type,
						chainable ? margin : void 0,
						chainable,
					);
				};
			},
		);
	});
	jQuery2.each(
		["ajaxStart", "ajaxStop", "ajaxComplete", "ajaxError", "ajaxSuccess", "ajaxSend"],
		function (_i, type) {
			jQuery2.fn[type] = function (fn) {
				return this.on(type, fn);
			};
		},
	);
	jQuery2.fn.extend({
		bind: function (types, data, fn) {
			return this.on(types, null, data, fn);
		},
		unbind: function (types, fn) {
			return this.off(types, null, fn);
		},
		delegate: function (selector, types, data, fn) {
			return this.on(types, selector, data, fn);
		},
		undelegate: function (selector, types, fn) {
			return arguments.length === 1
				? this.off(selector, "**")
				: this.off(types, selector || "**", fn);
		},
		hover: function (fnOver, fnOut) {
			return this.on("mouseenter", fnOver).on("mouseleave", fnOut || fnOver);
		},
	});
	jQuery2.each(
		"blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(
			" ",
		),
		function (_i, name) {
			jQuery2.fn[name] = function (data, fn) {
				return arguments.length > 0 ? this.on(name, null, data, fn) : this.trigger(name);
			};
		},
	);
	jQuery2.proxy = function (fn, context) {
		var tmp, args, proxy;
		if (typeof context === "string") {
			tmp = fn[context];
			context = fn;
			fn = tmp;
		}
		if (typeof fn !== "function") {
			return void 0;
		}
		args = slice.call(arguments, 2);
		proxy = function () {
			return fn.apply(context || this, args.concat(slice.call(arguments)));
		};
		proxy.guid = fn.guid = fn.guid || jQuery2.guid++;
		return proxy;
	};
	jQuery2.holdReady = function (hold) {
		if (hold) {
			jQuery2.readyWait++;
		} else {
			jQuery2.ready(true);
		}
	};
	jQuery2.expr[":"] = jQuery2.expr.filters = jQuery2.expr.pseudos;
	if (typeof define === "function" && define.amd) {
		define("jquery", [], function () {
			return jQuery2;
		});
	}
	var _jQuery = window2.jQuery,
		_$ = window2.$;
	jQuery2.noConflict = function (deep) {
		if (window2.$ === jQuery2) {
			window2.$ = _$;
		}
		if (deep && window2.jQuery === jQuery2) {
			window2.jQuery = _jQuery;
		}
		return jQuery2;
	};
	if (typeof noGlobal === "undefined") {
		window2.jQuery = window2.$ = jQuery2;
	}
	return jQuery2;
});
/** @line 13 */
(function Yr(b, Ee) {
	if (typeof b > "u" || !b.document) throw new Error("jQuery requires a window with a document");
	var O = [],
		Ct = Object.getPrototypeOf,
		$ = O.slice,
		St = O.flat
			? function (e) {
					return O.flat.call(e);
				}
			: function (e) {
					return O.concat.apply([], e);
				},
		_ = O.push,
		re = O.indexOf,
		ke = {},
		wt = ke.toString,
		Oe = ke.hasOwnProperty,
		jt = Oe.toString,
		En = jt.call(Object),
		Ne = {};
	function ye(e) {
		return e == null ? e + "" : typeof e == "object" ? ke[wt.call(e)] || "object" : typeof e;
	}
	function ve(e) {
		return e != null && e === e.window;
	}
	function qe(e) {
		var t = !!e && e.length,
			n = ye(e);
		return typeof e == "function" || ve(e)
			? !1
			: n === "array" || t === 0 || (typeof t == "number" && t > 0 && t - 1 in e);
	}
	var D = b.document,
		kn = { type: !0, src: !0, nonce: !0, noModule: !0 };
	function Dt(e, t, n) {
		n = n || D;
		var r,
			o = n.createElement("script");
		o.text = e;
		for (r in kn) t && t[r] && (o[r] = t[r]);
		n.head.appendChild(o).parentNode && o.parentNode.removeChild(o);
	}
	var At = "4.1.0",
		On = /HTML$/i,
		i = function (e, t) {
			return new i.fn.init(e, t);
		};
	((i.fn = i.prototype =
		{
			jquery: At,
			constructor: i,
			length: 0,
			toArray: function () {
				return $.call(this);
			},
			get: function (e) {
				return e == null ? $.call(this) : e < 0 ? this[e + this.length] : this[e];
			},
			pushStack: function (e) {
				var t = i.merge(this.constructor(), e);
				return ((t.prevObject = this), t);
			},
			each: function (e) {
				return i.each(this, e);
			},
			map: function (e) {
				return this.pushStack(
					i.map(this, function (t, n) {
						return e.call(t, n, t);
					}),
				);
			},
			slice: function () {
				return this.pushStack($.apply(this, arguments));
			},
			first: function () {
				return this.eq(0);
			},
			last: function () {
				return this.eq(-1);
			},
			even: function () {
				return this.pushStack(
					i.grep(this, function (e, t) {
						return (t + 1) % 2;
					}),
				);
			},
			odd: function () {
				return this.pushStack(
					i.grep(this, function (e, t) {
						return t % 2;
					}),
				);
			},
			eq: function (e) {
				var t = this.length,
					n = +e + (e < 0 ? t : 0);
				return this.pushStack(n >= 0 && n < t ? [this[n]] : []);
			},
			end: function () {
				return this.prevObject || this.constructor();
			},
		}),
		(i.extend = i.fn.extend =
			function () {
				var e,
					t,
					n,
					r,
					o,
					f,
					u = arguments[0] || {},
					a = 1,
					s = arguments.length,
					c = !1;
				for (
					typeof u == "boolean" && ((c = u), (u = arguments[a] || {}), a++),
						typeof u != "object" && typeof u != "function" && (u = {}),
						a === s && ((u = this), a--);
					a < s;
					a++
				)
					if ((e = arguments[a]) != null)
						for (t in e)
							((r = e[t]),
								!(t === "__proto__" || u === r) &&
									(c && r && (i.isPlainObject(r) || (o = Array.isArray(r)))
										? ((n = u[t]),
											o && !Array.isArray(n)
												? (f = [])
												: !o && !i.isPlainObject(n)
													? (f = {})
													: (f = n),
											(o = !1),
											(u[t] = i.extend(c, f, r)))
										: r !== void 0 && (u[t] = r)));
				return u;
			}),
		i.extend({
			expando: "jQuery" + (At + Math.random()).replace(/\D/g, ""),
			isReady: !0,
			error: function (e) {
				throw new Error(e);
			},
			noop: function () {},
			isPlainObject: function (e) {
				var t, n;
				return !e || wt.call(e) !== "[object Object]"
					? !1
					: ((t = Ct(e)),
						t
							? ((n = Oe.call(t, "constructor") && t.constructor),
								typeof n == "function" && jt.call(n) === En)
							: !0);
			},
			isEmptyObject: function (e) {
				var t;
				for (t in e) return !1;
				return !0;
			},
			globalEval: function (e, t, n) {
				Dt(e, { nonce: t && t.nonce }, n);
			},
			each: function (e, t) {
				var n,
					r = 0;
				if (qe(e)) for (n = e.length; r < n && t.call(e[r], r, e[r]) !== !1; r++);
				else for (r in e) if (t.call(e[r], r, e[r]) === !1) break;
				return e;
			},
			text: function (e) {
				var t,
					n,
					r = "",
					o = e.nodeType;
				if (!o) for (t = 0; t < e.length; t++) ((n = e[t]), (r += i.text(n)));
				return o === 1 || o === 11
					? e.textContent
					: o === 9
						? e.documentElement.textContent
						: o === 3 || o === 4
							? e.nodeValue
							: r;
			},
			makeArray: function (e, t) {
				var n = t || [];
				return (
					e != null && (qe(Object(e)) ? i.merge(n, typeof e == "string" ? [e] : e) : _.call(n, e)),
					n
				);
			},
			inArray: function (e, t, n) {
				return t == null ? -1 : re.call(t, e, n);
			},
			isXMLDoc: function (e) {
				var t = e && e.namespaceURI,
					n = e && (e.ownerDocument || e).documentElement;
				return !On.test(t || (n && n.nodeName) || "HTML");
			},
			contains: function (e, t) {
				var n = t && t.parentNode;
				return (
					e === n ||
					!!(
						n &&
						n.nodeType === 1 &&
						(e.contains
							? e.contains(n)
							: e.compareDocumentPosition && e.compareDocumentPosition(n) & 16)
					)
				);
			},
			merge: function (e, t) {
				for (var n = +t.length, r = 0, o = e.length; r < n; r++) e[o++] = t[r];
				return ((e.length = o), e);
			},
			grep: function (e, t, n) {
				for (var r, o = [], f = 0, u = e.length, a = !n; f < u; f++)
					((r = !t(e[f], f)), r !== a && o.push(e[f]));
				return o;
			},
			map: function (e, t, n) {
				var r,
					o,
					f = 0,
					u = [];
				if (qe(e)) for (r = e.length; f < r; f++) ((o = t(e[f], f, n)), o != null && u.push(o));
				else for (f in e) ((o = t(e[f], f, n)), o != null && u.push(o));
				return St(u);
			},
			guid: 1,
			support: Ne,
		}),
		typeof Symbol == "function" && (i.fn[Symbol.iterator] = O[Symbol.iterator]),
		i.each(
			"Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),
			function (e, t) {
				ke["[object " + t + "]"] = t.toLowerCase();
			},
		));
	function S(e, t) {
		return e.nodeName && e.nodeName.toLowerCase() === t.toLowerCase();
	}
	var Nn = O.pop,
		C = "[\\x20\\t\\r\\n\\f]",
		xe = /^--/,
		E = D.documentMode,
		Pe = E && new RegExp(":enabled|:disabled|\\[" + C + "*name" + C + "*=" + C + `*(?:''|"")`),
		be = new RegExp("^" + C + "+|((?:^|[^\\\\])(?:\\\\.)*)" + C + "+$", "g"),
		qn = "\\\\[\\da-fA-F]{1,6}" + C + "?|\\\\[^\\da-fA-F\\r\\n\\f]",
		K = "(?:" + qn + "|[\\w-]|[^\\0-\\x7f])+",
		Et = new RegExp("^" + C + "*([>+~]|" + C + ")" + C + "*"),
		Pn = new RegExp(C + "|>"),
		Je = /[+~]/,
		Q = D.documentElement,
		Ln = Q.matches || Q.msMatchesSelector;
	function Le() {
		var e = [];
		function t(n, r) {
			return (e.push(n + " ") > i.expr.cacheLength && delete t[e.shift()], (t[n + " "] = r));
		}
		return t;
	}
	function Ke(e) {
		return e && typeof e.querySelectorAll < "u" && e;
	}
	var kt =
			"\\[" +
			C +
			"*(" +
			K +
			")(?:" +
			C +
			"*([*^$|!~]?=)" +
			C +
			`*(?:'((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)"|(` +
			K +
			"))|)" +
			C +
			"*\\]",
		Ot =
			":(" +
			K +
			`)(?:\\((('((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)")|((?:\\\\.|[^\\\\()[\\]]|` +
			kt +
			")*)|.*)\\)|)",
		Ze = {
			ID: new RegExp("^#(" + K + ")"),
			CLASS: new RegExp("^\\.(" + K + ")"),
			TAG: new RegExp("^(" + K + "|[*])"),
			ATTR: new RegExp("^" + kt),
			PSEUDO: new RegExp("^" + Ot),
			CHILD: new RegExp(
				"^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" +
					C +
					"*(even|odd|(([+-]|)(\\d*)n|)" +
					C +
					"*(?:([+-]|)" +
					C +
					"*(\\d+)|))" +
					C +
					"*\\)|)",
				"i",
			),
		},
		Hn = new RegExp(Ot),
		Rn = new RegExp("\\\\[\\da-fA-F]{1,6}" + C + "?|\\\\([^\\da-fA-F\\r\\n\\f])", "g"),
		Mn = function (e, t) {
			var n = "0x" + e.slice(1) - 0;
			return (
				t ||
				(!n || n > 1114111 || (n >= 55296 && n < 57344)
					? "\uFFFD"
					: n < 65536
						? String.fromCharCode(n)
						: String.fromCharCode(((n - 65536) >> 10) | 55296, ((n - 65536) & 1023) | 56320))
			);
		};
	function V(e) {
		return e.replace(Rn, Mn);
	}
	function Te(e) {
		i.error("Syntax error, unrecognized expression: " + e);
	}
	var In = new RegExp("^" + C + "*," + C + "*"),
		Nt = Le();
	function me(e, t) {
		var n,
			r,
			o,
			f,
			u,
			a,
			s,
			c = Nt[e + " "];
		if (c) return t ? 0 : c.slice(0);
		for (u = e, a = [], s = i.expr.preFilter; u;) {
			((!n || (r = In.exec(u))) && (r && (u = u.slice(r[0].length) || u), a.push((o = []))),
				(n = !1),
				(r = Et.exec(u)) &&
					((n = r.shift()),
					o.push({ value: n, type: r[0].replace(be, " ") }),
					(u = u.slice(n.length))));
			for (f in Ze)
				(r = i.expr.match[f].exec(u)) &&
					(!s[f] || (r = s[f](r))) &&
					((n = r.shift()), o.push({ value: n, type: f, matches: r }), (u = u.slice(n.length)));
			if (!n) break;
		}
		return t ? u.length : u ? Te(e) : Nt(e, a).slice(0);
	}
	var _n = {
		ATTR: function (e) {
			return (
				(e[1] = V(e[1])),
				(e[3] = V(e[3] || e[4] || e[5] || "")),
				e[2] === "~=" && (e[3] = " " + e[3] + " "),
				e.slice(0, 4)
			);
		},
		CHILD: function (e) {
			return (
				(e[1] = e[1].toLowerCase()),
				e[1].slice(0, 3) === "nth"
					? (e[3] || Te(e[0]),
						(e[4] = +(e[4] ? e[5] + (e[6] || 1) : 2 * (e[3] === "even" || e[3] === "odd"))),
						(e[5] = +(e[7] + e[8] || e[3] === "odd")))
					: e[3] && Te(e[0]),
				e
			);
		},
		PSEUDO: function (e) {
			var t,
				n = !e[6] && e[2];
			return Ze.CHILD.test(e[0])
				? null
				: (e[3]
						? (e[2] = e[4] || e[5] || "")
						: n &&
							Hn.test(n) &&
							(t = me(n, !0)) &&
							(t = n.indexOf(")", n.length - t) - n.length) &&
							((e[0] = e[0].slice(0, t)), (e[2] = n.slice(0, t))),
					e.slice(0, 3));
		},
	};
	function He(e) {
		for (var t = 0, n = e.length, r = ""; t < n; t++) r += e[t].value;
		return r;
	}
	function U(e, t, n, r, o, f, u) {
		var a = 0,
			s = e.length,
			c = n == null;
		if (ye(n) === "object") {
			o = !0;
			for (a in n) U(e, t, a, n[a], !0, f, u);
		} else if (
			r !== void 0 &&
			((o = !0),
			typeof r != "function" && (u = !0),
			c &&
				(u
					? (t.call(e, r), (t = null))
					: ((c = t),
						(t = function (p, d, l) {
							return c.call(i(p), l);
						}))),
			t)
		)
			for (; a < s; a++) t(e[a], n, u ? r : r.call(e[a], a, t(e[a], n)));
		return o ? e : c ? t.call(e) : s ? t(e[0], n) : f;
	}
	var F = /[^\x20\t\r\n\f]+/g;
	(i.fn.extend({
		attr: function (e, t) {
			return U(this, i.attr, e, t, arguments.length > 1);
		},
		removeAttr: function (e) {
			return this.each(function () {
				i.removeAttr(this, e);
			});
		},
	}),
		i.extend({
			attr: function (e, t, n) {
				var r,
					o,
					f = e.nodeType;
				if (!(f === 3 || f === 8 || f === 2)) {
					if (typeof e.getAttribute > "u") return i.prop(e, t, n);
					if (((f !== 1 || !i.isXMLDoc(e)) && (o = i.attrHooks[t.toLowerCase()]), n !== void 0)) {
						if (n === null || (n === !1 && t.toLowerCase().indexOf("aria-") !== 0)) {
							i.removeAttr(e, t);
							return;
						}
						return o && "set" in o && (r = o.set(e, n, t)) !== void 0
							? r
							: (e.setAttribute(t, n), n);
					}
					return o && "get" in o && (r = o.get(e, t)) !== null
						? r
						: ((r = e.getAttribute(t)), r ?? void 0);
				}
			},
			attrHooks: {},
			removeAttr: function (e, t) {
				var n,
					r = t && t.match(F);
				if (r && e.nodeType === 1) for (n = 0; n < r.length; n++) e.removeAttribute(r[n]);
			},
		}),
		E &&
			(i.attrHooks.type = {
				set: function (e, t) {
					if (t === "radio" && S(e, "input")) {
						var n = e.value;
						return (e.setAttribute("type", t), n && (e.value = n), t);
					}
				},
			}));
	var Fn = /^-$|([\0-\x1f\x7f]|^-?\d)|[^\x80-\uFFFF\w-]/g;
	function Wn(e, t) {
		return t
			? e === "\0"
				? "\uFFFD"
				: e.slice(0, -1) + "\\" + e.charCodeAt(e.length - 1).toString(16) + " "
			: "\\" + e;
	}
	i.escapeSelector = function (e) {
		return (e + "").replace(Fn, Wn);
	};
	var $n = O.sort,
		Un = O.splice,
		et;
	function Bn(e, t) {
		if (e == t) return ((et = !0), 0);
		var n = !e.compareDocumentPosition - !t.compareDocumentPosition;
		return (
			n ||
			((n = (e.ownerDocument || e) == (t.ownerDocument || t) ? e.compareDocumentPosition(t) : 1),
			n & 1
				? e == D || (e.ownerDocument == D && i.contains(D, e))
					? -1
					: t == D || (t.ownerDocument == D && i.contains(D, t))
						? 1
						: 0
				: n & 4
					? -1
					: 1)
		);
	}
	((i.uniqueSort = function (e) {
		var t,
			n = 1;
		if (((et = !1), $n.call(e, Bn), et)) {
			for (t = 1; t < e.length; t++) e[t] !== e[t - 1] && (e[n++] = e[t]);
			Array.isArray(e) ? (e.length = n) : Un.call(e, n);
		}
		return e;
	}),
		(i.fn.uniqueSort = function () {
			return this.pushStack(i.uniqueSort($.apply(this)));
		}));
	var ie,
		Re,
		P,
		qt,
		B,
		X = 0,
		Xn = 0,
		Pt = Le(),
		Lt = Le(),
		Me = Le(),
		zn = new RegExp(C + "+", "g"),
		Qn = new RegExp("^" + K + "$"),
		Ht = i.extend(
			{
				needsContext: new RegExp(
					"^" +
						C +
						"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" +
						C +
						"*((?:-\\d)?\\d*)" +
						C +
						"*\\)|)(?=[^-]|$)",
					"i",
				),
			},
			Ze,
		),
		Vn = /^(?:input|select|textarea|button)$/i,
		Gn = /^h\d$/i,
		Yn = /^(?:#([\w-]+)|(\.?[a-z][\w-]*))$/i,
		Jn = function () {
			oe();
		},
		Kn = Ie(
			function (e) {
				return e.disabled === !0 && S(e, "fieldset");
			},
			{ dir: "parentNode", next: "legend" },
		);
	function H(e, t, n, r) {
		var o,
			f,
			u,
			a,
			s,
			c,
			p,
			d = t && t.ownerDocument,
			l = t ? t.nodeType : 9;
		if (((n = n || []), typeof e != "string" || !e || (l !== 1 && l !== 9 && l !== 11))) return n;
		if (!r && (oe(t), (t = t || P), B)) {
			if (l !== 11 && (s = Yn.exec(e))) {
				if ((o = s[1])) {
					if (l === 9) return ((u = t.getElementById(o)) && _.call(n, u), n);
					if (d && (u = d.getElementById(o)) && i.contains(t, u)) return (_.call(n, u), n);
				} else if (s[2]) return (_.apply(n, t.querySelectorAll(e)), n);
			}
			if (!Me[e + " "] && (!Pe || !Pe.test(e))) {
				if (((p = e), (d = t), l === 1 && (Pn.test(e) || Et.test(e)))) {
					for (
						d = (Je.test(e) && Ke(t.parentNode)) || t,
							(d != t || E) &&
								((a = t.getAttribute("id"))
									? (a = i.escapeSelector(a))
									: t.setAttribute("id", (a = i.expando))),
							c = me(e),
							f = c.length;
						f--;
					)
						c[f] = (a ? "#" + a : ":scope") + " " + He(c[f]);
					p = c.join(",");
				}
				try {
					return (_.apply(n, d.querySelectorAll(p)), n);
				} catch {
					Me(e, !0);
				} finally {
					a === i.expando && t.removeAttribute("id");
				}
			}
		}
		return It(e.replace(be, "$1"), t, n, r);
	}
	function W(e) {
		return ((e[i.expando] = !0), e);
	}
	function Zn(e) {
		return function (t) {
			return S(t, "input") && t.type === e;
		};
	}
	function er(e) {
		return function (t) {
			return (S(t, "input") || S(t, "button")) && t.type === e;
		};
	}
	function Rt(e) {
		return function (t) {
			return "form" in t
				? t.parentNode && t.disabled === !1
					? "label" in t
						? "label" in t.parentNode
							? t.parentNode.disabled === e
							: t.disabled === e
						: t.isDisabled === e || (t.isDisabled !== !e && Kn(t) === e)
					: t.disabled === e
				: "label" in t
					? t.disabled === e
					: !1;
		};
	}
	function Z(e) {
		return W(function (t) {
			return (
				(t = +t),
				W(function (n, r) {
					for (var o, f = e([], n.length, t), u = f.length; u--;)
						n[(o = f[u])] && (n[o] = !(r[o] = n[o]));
				})
			);
		});
	}
	function oe(e) {
		var t,
			n = e ? e.ownerDocument || e : D;
		n == P ||
			n.nodeType !== 9 ||
			((P = n),
			(qt = P.documentElement),
			(B = !i.isXMLDoc(P)),
			E && D != P && (t = P.defaultView) && t.top !== t && t.addEventListener("unload", Jn));
	}
	((H.matches = function (e, t) {
		return H(e, null, null, t);
	}),
		(H.matchesSelector = function (e, t) {
			if ((oe(e), B && !Me[t + " "] && (!Pe || !Pe.test(t))))
				try {
					return Ln.call(e, t);
				} catch {
					Me(t, !0);
				}
			return H(t, P, null, [e]).length > 0;
		}),
		(i.expr = {
			cacheLength: 50,
			createPseudo: W,
			match: Ht,
			find: {
				ID: function (e, t) {
					if (typeof t.getElementById < "u" && B) {
						var n = t.getElementById(e);
						return n ? [n] : [];
					}
				},
				TAG: function (e, t) {
					return E && xe.test(e) ? [] : t.querySelectorAll(e === "*" ? e : i.escapeSelector(e));
				},
				CLASS: function (e, t) {
					if (B)
						return E && xe.test(e)
							? t.getElementsByClassName(e)
							: t.querySelectorAll("." + i.escapeSelector(e));
				},
			},
			relative: {
				">": { dir: "parentNode", first: !0 },
				" ": { dir: "parentNode" },
				"+": { dir: "previousSibling", first: !0 },
				"~": { dir: "previousSibling" },
			},
			preFilter: _n,
			filter: {
				ID: function (e) {
					var t = V(e);
					return function (n) {
						return n.getAttribute("id") === t;
					};
				},
				TAG: function (e) {
					var t = V(e).toLowerCase();
					return e === "*"
						? function () {
								return !0;
							}
						: function (n) {
								return S(n, t);
							};
				},
				CLASS: function (e) {
					var t = Pt[e + " "];
					return (
						t ||
						((t = new RegExp("(^|" + C + ")" + e + "(" + C + "|$)")) &&
							Pt(e, function (n) {
								return t.test(
									(typeof n.className == "string" && n.className) ||
										(typeof n.getAttribute < "u" && n.getAttribute("class")) ||
										"",
								);
							}))
					);
				},
				ATTR: function (e, t, n) {
					return function (r) {
						var o = i.attr(r, e);
						return o == null
							? t === "!="
							: t
								? ((o += ""),
									t === "="
										? o === n
										: t === "!="
											? o !== n
											: t === "^="
												? n && o.indexOf(n) === 0
												: t === "*="
													? n && o.indexOf(n) > -1
													: t === "$="
														? n && o.slice(-n.length) === n
														: t === "~="
															? (" " + o.replace(zn, " ") + " ").indexOf(n) > -1
															: t === "|="
																? o === n || o.slice(0, n.length + 1) === n + "-"
																: !1)
								: !0;
					};
				},
				CHILD: function (e, t, n, r, o) {
					var f = e.slice(0, 3) !== "nth",
						u = e.slice(-4) !== "last",
						a = t === "of-type";
					return r === 1 && o === 0
						? function (s) {
								return !!s.parentNode;
							}
						: function (s, c, p) {
								var d,
									l,
									h,
									g,
									y,
									v = f !== u ? "nextSibling" : "previousSibling",
									j = s.parentNode,
									w = a && s.nodeName.toLowerCase(),
									M = !p && !a,
									k = !1;
								if (j) {
									if (f) {
										for (; v;) {
											for (h = s; (h = h[v]);) if (a ? S(h, w) : h.nodeType === 1) return !1;
											y = v = e === "only" && !y && "nextSibling";
										}
										return !0;
									}
									if (((y = [u ? j.firstChild : j.lastChild]), u && M)) {
										for (
											l = j[i.expando] || (j[i.expando] = {}),
												d = l[e] || [],
												g = d[0] === X && d[1],
												k = g && d[2],
												h = g && j.childNodes[g];
											(h = (++g && h && h[v]) || (k = g = 0) || y.pop());
										)
											if (h.nodeType === 1 && ++k && h === s) {
												l[e] = [X, g, k];
												break;
											}
									} else if (
										(M &&
											((l = s[i.expando] || (s[i.expando] = {})),
											(d = l[e] || []),
											(g = d[0] === X && d[1]),
											(k = g)),
										k === !1)
									)
										for (
											;
											(h = (++g && h && h[v]) || (k = g = 0) || y.pop()) &&
											!(
												(a ? S(h, w) : h.nodeType === 1) &&
												++k &&
												(M && ((l = h[i.expando] || (h[i.expando] = {})), (l[e] = [X, k])), h === s)
											);
										);
									return ((k -= o), k === r || (k % r === 0 && k / r >= 0));
								}
							};
				},
				PSEUDO: function (e, t) {
					var n =
						i.expr.pseudos[e] ||
						i.expr.setFilters[e.toLowerCase()] ||
						Te("unsupported pseudo: " + e);
					return n[i.expando] ? n(t) : n;
				},
			},
			pseudos: {
				not: W(function (e) {
					var t = [],
						n = [],
						r = it(e.replace(be, "$1"));
					return r[i.expando]
						? W(function (o, f, u, a) {
								for (var s, c = r(o, null, a, []), p = o.length; p--;)
									(s = c[p]) && (o[p] = !(f[p] = s));
							})
						: function (o, f, u) {
								return ((t[0] = o), r(t, null, u, n), (t[0] = null), !n.pop());
							};
				}),
				has: W(function (e) {
					return function (t) {
						return H(e, t).length > 0;
					};
				}),
				contains: W(function (e) {
					return (
						(e = V(e)),
						function (t) {
							return (t.textContent || i.text(t)).indexOf(e) > -1;
						}
					);
				}),
				lang: W(function (e) {
					return (
						Qn.test(e || "") || Te("unsupported lang: " + e),
						(e = V(e).toLowerCase()),
						function (t) {
							var n;
							do
								if ((n = B ? t.lang : t.getAttribute("xml:lang") || t.getAttribute("lang")))
									return ((n = n.toLowerCase()), n === e || n.indexOf(e + "-") === 0);
							while ((t = t.parentNode) && t.nodeType === 1);
							return !1;
						}
					);
				}),
				target: function (e) {
					var t = b.location && b.location.hash;
					return t && t.slice(1) === e.id;
				},
				root: function (e) {
					return e === qt;
				},
				focus: function (e) {
					return e === P.activeElement && P.hasFocus() && !!(e.type || e.href || ~e.tabIndex);
				},
				enabled: Rt(!1),
				disabled: Rt(!0),
				checked: function (e) {
					return (S(e, "input") && !!e.checked) || (S(e, "option") && !!e.selected);
				},
				selected: function (e) {
					return (E && e.parentNode && e.parentNode.selectedIndex, e.selected === !0);
				},
				empty: function (e) {
					for (e = e.firstChild; e; e = e.nextSibling) if (e.nodeType < 6) return !1;
					return !0;
				},
				parent: function (e) {
					return !i.expr.pseudos.empty(e);
				},
				header: function (e) {
					return Gn.test(e.nodeName);
				},
				input: function (e) {
					return Vn.test(e.nodeName);
				},
				button: function (e) {
					return (S(e, "input") && e.type === "button") || S(e, "button");
				},
				text: function (e) {
					return S(e, "input") && e.type === "text";
				},
				first: Z(function () {
					return [0];
				}),
				last: Z(function (e, t) {
					return [t - 1];
				}),
				eq: Z(function (e, t, n) {
					return [n < 0 ? n + t : n];
				}),
				even: Z(function (e, t) {
					for (var n = 0; n < t; n += 2) e.push(n);
					return e;
				}),
				odd: Z(function (e, t) {
					for (var n = 1; n < t; n += 2) e.push(n);
					return e;
				}),
				lt: Z(function (e, t, n) {
					var r;
					for (n < 0 ? (r = n + t) : n > t ? (r = t) : (r = n); --r >= 0;) e.push(r);
					return e;
				}),
				gt: Z(function (e, t, n) {
					for (var r = n < 0 ? n + t : n; ++r < t;) e.push(r);
					return e;
				}),
			},
		}),
		(i.expr.pseudos.nth = i.expr.pseudos.eq));
	for (ie in { radio: !0, checkbox: !0, file: !0, password: !0, image: !0 })
		i.expr.pseudos[ie] = Zn(ie);
	for (ie in { submit: !0, reset: !0 }) i.expr.pseudos[ie] = er(ie);
	function Mt() {}
	((Mt.prototype = i.expr.pseudos), (i.expr.setFilters = new Mt()));
	function Ie(e, t, n) {
		var r = t.dir,
			o = t.next,
			f = o || r,
			u = n && f === "parentNode",
			a = Xn++;
		return t.first
			? function (s, c, p) {
					for (; (s = s[r]);) if (s.nodeType === 1 || u) return e(s, c, p);
					return !1;
				}
			: function (s, c, p) {
					var d,
						l,
						h = [X, a];
					if (p) {
						for (; (s = s[r]);) if ((s.nodeType === 1 || u) && e(s, c, p)) return !0;
					} else
						for (; (s = s[r]);)
							if (s.nodeType === 1 || u)
								if (((l = s[i.expando] || (s[i.expando] = {})), o && S(s, o))) s = s[r] || s;
								else {
									if ((d = l[f]) && d[0] === X && d[1] === a) return (h[2] = d[2]);
									if (((l[f] = h), (h[2] = e(s, c, p)))) return !0;
								}
					return !1;
				};
	}
	function tt(e) {
		return e.length > 1
			? function (t, n, r) {
					for (var o = e.length; o--;) if (!e[o](t, n, r)) return !1;
					return !0;
				}
			: e[0];
	}
	function tr(e, t, n) {
		for (var r = 0, o = t.length; r < o; r++) H(e, t[r], n);
		return n;
	}
	function _e(e, t, n, r, o) {
		for (var f, u = [], a = 0, s = e.length, c = t != null; a < s; a++)
			(f = e[a]) && (!n || n(f, r, o)) && (u.push(f), c && t.push(a));
		return u;
	}
	function nt(e, t, n, r, o, f) {
		return (
			r && !r[i.expando] && (r = nt(r)),
			o && !o[i.expando] && (o = nt(o, f)),
			W(function (u, a, s, c) {
				var p,
					d,
					l,
					h,
					g = [],
					y = [],
					v = a.length,
					j = u || tr(t || "*", s.nodeType ? [s] : s, []),
					w = e && (u || !t) ? _e(j, g, e, s, c) : j;
				if ((n ? ((h = o || (u ? e : v || r) ? [] : a), n(w, h, s, c)) : (h = w), r))
					for (p = _e(h, y), r(p, [], s, c), d = p.length; d--;)
						(l = p[d]) && (h[y[d]] = !(w[y[d]] = l));
				if (u) {
					if (o || e) {
						if (o) {
							for (p = [], d = h.length; d--;) (l = h[d]) && p.push((w[d] = l));
							o(null, (h = []), p, c);
						}
						for (d = h.length; d--;)
							(l = h[d]) && (p = o ? re.call(u, l) : g[d]) > -1 && (u[p] = !(a[p] = l));
					}
				} else
					((h = _e(h === a ? h.splice(v, h.length) : h)), o ? o(null, a, h, c) : _.apply(a, h));
			})
		);
	}
	function rt(e) {
		for (
			var t,
				n,
				r,
				o = e.length,
				f = i.expr.relative[e[0].type],
				u = f || i.expr.relative[" "],
				a = f ? 1 : 0,
				s = Ie(
					function (d) {
						return d === t;
					},
					u,
					!0,
				),
				c = Ie(
					function (d) {
						return re.call(t, d) > -1;
					},
					u,
					!0,
				),
				p = [
					function (d, l, h) {
						var g = (!f && (h || l != Re)) || ((t = l).nodeType ? s(d, l, h) : c(d, l, h));
						return ((t = null), g);
					},
				];
			a < o;
			a++
		)
			if ((n = i.expr.relative[e[a].type])) p = [Ie(tt(p), n)];
			else {
				if (((n = i.expr.filter[e[a].type].apply(null, e[a].matches)), n[i.expando])) {
					for (r = ++a; r < o && !i.expr.relative[e[r].type]; r++);
					return nt(
						a > 1 && tt(p),
						a > 1 &&
							He(e.slice(0, a - 1).concat({ value: e[a - 2].type === " " ? "*" : "" })).replace(
								be,
								"$1",
							),
						n,
						a < r && rt(e.slice(a, r)),
						r < o && rt((e = e.slice(r))),
						r < o && He(e),
					);
				}
				p.push(n);
			}
		return tt(p);
	}
	function nr(e, t) {
		var n = t.length > 0,
			r = e.length > 0,
			o = function (f, u, a, s, c) {
				var p,
					d = 0,
					l = "0",
					h = 0,
					g = f && [],
					y = [],
					v = Re,
					j = f || (r && i.expr.find.TAG("*", c)),
					w = (X += v == null ? 1 : Math.random() || 0.1);
				for (c && (Re = u == P || u || c); l < j.length; l++) {
					if (((p = j[l]), r && p)) {
						for (!u && p.ownerDocument != P && (oe(p), (a = !B)), d = 0; d < e.length; d++)
							if (e[d](p, u || P, a)) {
								_.call(s, p);
								break;
							}
						c && (X = w);
					}
					n && ((p = d >= e.length && p) && h--, f && g.push(p));
				}
				if (((h += l), n && l !== h)) {
					for (d = 0; d < t.length; d++) t[d](g, y, u, a);
					if (f) {
						if (h > 0) for (; l--;) g[l] || y[l] || (y[l] = Nn.call(s));
						y = _e(y);
					}
					(_.apply(s, y), c && !f && y.length > 0 && h + t.length > 1 && i.uniqueSort(s));
				}
				return (c && ((X = w), (Re = v)), g);
			};
		return n ? W(o) : o;
	}
	function it(e, t) {
		var n,
			r = [],
			o = [],
			f = Lt[e + " "];
		if (!f) {
			for (t || (t = me(e)), n = t.length; n--;)
				((f = rt(t[n])), f[i.expando] ? r.push(f) : o.push(f));
			((f = Lt(e, nr(o, r))), (f.selector = e));
		}
		return f;
	}
	function It(e, t, n, r) {
		var o,
			f,
			u,
			a,
			s,
			c = typeof e == "function" && e,
			p = !r && me((e = c.selector || e));
		if (((n = n || []), p.length === 1)) {
			if (
				((f = p[0] = p[0].slice(0)),
				f.length > 2 &&
					(u = f[0]).type === "ID" &&
					t.nodeType === 9 &&
					B &&
					i.expr.relative[f[1].type])
			) {
				if (((t = (i.expr.find.ID(V(u.matches[0]), t) || [])[0]), t)) c && (t = t.parentNode);
				else return n;
				e = e.slice(f.shift().value.length);
			}
			for (
				o = Ht.needsContext.test(e) ? 0 : f.length;
				o-- && ((u = f[o]), !i.expr.relative[(a = u.type)]);
			)
				if (
					(s = i.expr.find[a]) &&
					(r = s(V(u.matches[0]), (Je.test(f[0].type) && Ke(t.parentNode)) || t))
				) {
					if ((f.splice(o, 1), (e = r.length && He(f)), !e)) return (_.apply(n, r), n);
					break;
				}
		}
		return ((c || it(e, p))(r, t, !B, n, !t || (Je.test(e) && Ke(t.parentNode)) || t), n);
	}
	(oe(), (i.find = H), (H.compile = it), (H.select = It), (H.setDocument = oe), (H.tokenize = me));
	function fe(e, t, n) {
		for (var r = [], o = n !== void 0; (e = e[t]) && e.nodeType !== 9;)
			if (e.nodeType === 1) {
				if (o && i(e).is(n)) break;
				r.push(e);
			}
		return r;
	}
	function _t(e, t) {
		for (var n = []; e; e = e.nextSibling) e.nodeType === 1 && e !== t && n.push(e);
		return n;
	}
	var Ft = i.expr.match.needsContext,
		Wt = /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;
	function $t(e) {
		return e[0] === "<" && e[e.length - 1] === ">" && e.length >= 3;
	}
	function ot(e, t, n) {
		return typeof t == "function"
			? i.grep(e, function (r, o) {
					return !!t.call(r, o, r) !== n;
				})
			: t.nodeType
				? i.grep(e, function (r) {
						return (r === t) !== n;
					})
				: typeof t != "string"
					? i.grep(e, function (r) {
							return re.call(t, r) > -1 !== n;
						})
					: i.filter(t, e, n);
	}
	((i.filter = function (e, t, n) {
		var r = t[0];
		return (
			n && (e = ":not(" + e + ")"),
			t.length === 1 && r.nodeType === 1
				? i.find.matchesSelector(r, e)
					? [r]
					: []
				: i.find.matches(
						e,
						i.grep(t, function (o) {
							return o.nodeType === 1;
						}),
					)
		);
	}),
		i.fn.extend({
			find: function (e) {
				var t,
					n,
					r = this.length,
					o = this;
				if (typeof e != "string")
					return this.pushStack(
						i(e).filter(function () {
							for (t = 0; t < r; t++) if (i.contains(o[t], this)) return !0;
						}),
					);
				for (n = this.pushStack([]), t = 0; t < r; t++) i.find(e, o[t], n);
				return r > 1 ? i.uniqueSort(n) : n;
			},
			filter: function (e) {
				return this.pushStack(ot(this, e || [], !1));
			},
			not: function (e) {
				return this.pushStack(ot(this, e || [], !0));
			},
			is: function (e) {
				return !!ot(this, typeof e == "string" && Ft.test(e) ? i(e) : e || [], !1).length;
			},
		}));
	var Fe,
		rr = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/,
		ir = (i.fn.init = function (e, t) {
			var n, r;
			if (!e) return this;
			if (e.nodeType) return ((this[0] = e), (this.length = 1), this);
			if (typeof e == "function") return Fe.ready !== void 0 ? Fe.ready(e) : e(i);
			if (((n = e + ""), $t(n))) n = [null, e, null];
			else if (typeof e == "string") n = rr.exec(e);
			else return i.makeArray(e, this);
			if (n && (n[1] || !t))
				if (n[1]) {
					if (
						((t = t instanceof i ? t[0] : t),
						i.merge(this, i.parseHTML(n[1], t && t.nodeType ? t.ownerDocument || t : D, !0)),
						Wt.test(n[1]) && i.isPlainObject(t))
					)
						for (n in t) typeof this[n] == "function" ? this[n](t[n]) : this.attr(n, t[n]);
					return this;
				} else return ((r = D.getElementById(n[2])), r && ((this[0] = r), (this.length = 1)), this);
			else return !t || t.jquery ? (t || Fe).find(e) : this.constructor(t).find(e);
		});
	((ir.prototype = i.fn), (Fe = i(D)));
	var or = /^(?:parents|prev(?:Until|All))/,
		fr = { children: !0, contents: !0, next: !0, prev: !0 };
	i.fn.extend({
		has: function (e) {
			var t = i(e, this),
				n = t.length;
			return this.filter(function () {
				for (var r = 0; r < n; r++) if (i.contains(this, t[r])) return !0;
			});
		},
		closest: function (e, t) {
			var n,
				r = 0,
				o = this.length,
				f = [],
				u = typeof e != "string" && i(e);
			if (!Ft.test(e)) {
				for (; r < o; r++)
					for (n = this[r]; n && n !== t; n = n.parentNode)
						if (
							n.nodeType < 11 &&
							(u ? u.index(n) > -1 : n.nodeType === 1 && i.find.matchesSelector(n, e))
						) {
							f.push(n);
							break;
						}
			}
			return this.pushStack(f.length > 1 ? i.uniqueSort(f) : f);
		},
		index: function (e) {
			return e
				? typeof e == "string"
					? re.call(i(e), this[0])
					: re.call(this, e.jquery ? e[0] : e)
				: this[0] && this[0].parentNode
					? this.first().prevAll().length
					: -1;
		},
		add: function (e, t) {
			return this.pushStack(i.uniqueSort(i.merge(this.get(), i(e, t))));
		},
		addBack: function (e) {
			return this.add(e == null ? this.prevObject : this.prevObject.filter(e));
		},
	});
	function Ut(e, t) {
		for (; (e = e[t]) && e.nodeType !== 1;);
		return e;
	}
	i.each(
		{
			parent: function (e) {
				var t = e.parentNode;
				return t && t.nodeType !== 11 ? t : null;
			},
			parents: function (e) {
				return fe(e, "parentNode");
			},
			parentsUntil: function (e, t, n) {
				return fe(e, "parentNode", n);
			},
			next: function (e) {
				return Ut(e, "nextSibling");
			},
			prev: function (e) {
				return Ut(e, "previousSibling");
			},
			nextAll: function (e) {
				return fe(e, "nextSibling");
			},
			prevAll: function (e) {
				return fe(e, "previousSibling");
			},
			nextUntil: function (e, t, n) {
				return fe(e, "nextSibling", n);
			},
			prevUntil: function (e, t, n) {
				return fe(e, "previousSibling", n);
			},
			siblings: function (e) {
				return _t((e.parentNode || {}).firstChild, e);
			},
			children: function (e) {
				return _t(e.firstChild);
			},
			contents: function (e) {
				return e.contentDocument != null && Ct(e.contentDocument)
					? e.contentDocument
					: (S(e, "template") && (e = e.content || e), i.merge([], e.childNodes));
			},
		},
		function (e, t) {
			i.fn[e] = function (n, r) {
				var o = i.map(this, t, n);
				return (
					e.slice(-5) !== "Until" && (r = n),
					r && typeof r == "string" && (o = i.filter(r, o)),
					this.length > 1 && (fr[e] || i.uniqueSort(o), or.test(e) && o.reverse()),
					this.pushStack(o)
				);
			};
		},
	);
	function ur(e) {
		var t = {};
		return (
			i.each(e.match(F) || [], function (n, r) {
				t[r] = !0;
			}),
			t
		);
	}
	i.Callbacks = function (e) {
		e = typeof e == "string" ? ur(e) : i.extend({}, e);
		var t,
			n,
			r,
			o,
			f = [],
			u = [],
			a = -1,
			s = function () {
				for (o = o || e.once, r = t = !0; u.length; a = -1)
					for (n = u.shift(); ++a < f.length;)
						f[a].apply(n[0], n[1]) === !1 && e.stopOnFalse && ((a = f.length), (n = !1));
				(e.memory || (n = !1), (t = !1), o && (n ? (f = []) : (f = "")));
			},
			c = {
				add: function () {
					return (
						f &&
							(n && !t && ((a = f.length - 1), u.push(n)),
							(function p(d) {
								i.each(d, function (l, h) {
									typeof h == "function"
										? (!e.unique || !c.has(h)) && f.push(h)
										: h && h.length && ye(h) !== "string" && p(h);
								});
							})(arguments),
							n && !t && s()),
						this
					);
				},
				remove: function () {
					return (
						i.each(arguments, function (p, d) {
							for (var l; (l = i.inArray(d, f, l)) > -1;) (f.splice(l, 1), l <= a && a--);
						}),
						this
					);
				},
				has: function (p) {
					return p ? i.inArray(p, f) > -1 : f.length > 0;
				},
				empty: function () {
					return (f && (f = []), this);
				},
				disable: function () {
					return ((o = u = []), (f = n = ""), this);
				},
				disabled: function () {
					return !f;
				},
				lock: function () {
					return ((o = u = []), !n && !t && (f = n = ""), this);
				},
				locked: function () {
					return !!o;
				},
				fireWith: function (p, d) {
					return (
						o || ((d = d || []), (d = [p, d.slice ? d.slice() : d]), u.push(d), t || s()), this
					);
				},
				fire: function () {
					return (c.fireWith(this, arguments), this);
				},
				fired: function () {
					return !!r;
				},
			};
		return c;
	};
	function ue(e) {
		return e;
	}
	function We(e) {
		throw e;
	}
	function Bt(e, t, n, r) {
		var o;
		try {
			e && typeof (o = e.promise) == "function"
				? o.call(e).done(t).fail(n)
				: e && typeof (o = e.then) == "function"
					? o.call(e, t, n)
					: t.apply(void 0, [e].slice(r));
		} catch (f) {
			n(f);
		}
	}
	i.extend({
		Deferred: function (e) {
			var t = [
					["notify", "progress", i.Callbacks("memory"), i.Callbacks("memory"), 2],
					[
						"resolve",
						"done",
						i.Callbacks("once memory"),
						i.Callbacks("once memory"),
						0,
						"resolved",
					],
					["reject", "fail", i.Callbacks("once memory"), i.Callbacks("once memory"), 1, "rejected"],
				],
				n = "pending",
				r = {
					state: function () {
						return n;
					},
					always: function () {
						return (o.done(arguments).fail(arguments), this);
					},
					catch: function (f) {
						return r.then(null, f);
					},
					pipe: function () {
						var f = arguments;
						return i
							.Deferred(function (u) {
								(i.each(t, function (a, s) {
									var c = typeof f[s[4]] == "function" && f[s[4]];
									o[s[1]](function () {
										var p = c && c.apply(this, arguments);
										p && typeof p.promise == "function"
											? p.promise().progress(u.notify).done(u.resolve).fail(u.reject)
											: u[s[0] + "With"](this, c ? [p] : arguments);
									});
								}),
									(f = null));
							})
							.promise();
					},
					then: function (f, u, a) {
						var s = 0;
						function c(p, d, l, h) {
							return function () {
								var g = this,
									y = arguments,
									v = function () {
										var w, M;
										if (!(p < s)) {
											if (((w = l.apply(g, y)), w === d.promise()))
												throw new TypeError("Thenable self-resolution");
											((M = w && (typeof w == "object" || typeof w == "function") && w.then),
												typeof M == "function"
													? h
														? M.call(w, c(s, d, ue, h), c(s, d, We, h))
														: (s++,
															M.call(w, c(s, d, ue, h), c(s, d, We, h), c(s, d, ue, d.notifyWith)))
													: (l !== ue && ((g = void 0), (y = [w])), (h || d.resolveWith)(g, y)));
										}
									},
									j = h
										? v
										: function () {
												try {
													v();
												} catch (w) {
													(i.Deferred.exceptionHook && i.Deferred.exceptionHook(w, j.error),
														p + 1 >= s &&
															(l !== We && ((g = void 0), (y = [w])), d.rejectWith(g, y)));
												}
											};
								p
									? j()
									: (i.Deferred.getErrorHook && (j.error = i.Deferred.getErrorHook()),
										b.setTimeout(j));
							};
						}
						return i
							.Deferred(function (p) {
								(t[0][3].add(c(0, p, typeof a == "function" ? a : ue, p.notifyWith)),
									t[1][3].add(c(0, p, typeof f == "function" ? f : ue)),
									t[2][3].add(c(0, p, typeof u == "function" ? u : We)));
							})
							.promise();
					},
					promise: function (f) {
						return f != null ? i.extend(f, r) : r;
					},
				},
				o = {};
			return (
				i.each(t, function (f, u) {
					var a = u[2],
						s = u[5];
					((r[u[1]] = a.add),
						s &&
							a.add(
								function () {
									n = s;
								},
								t[3 - f][2].disable,
								t[3 - f][3].disable,
								t[0][2].lock,
								t[0][3].lock,
							),
						a.add(u[3].fire),
						(o[u[0]] = function () {
							return (o[u[0] + "With"](this === o ? void 0 : this, arguments), this);
						}),
						(o[u[0] + "With"] = a.fireWith));
				}),
				r.promise(o),
				e && e.call(o, o),
				o
			);
		},
		when: function (e) {
			var t = arguments.length,
				n = t,
				r = Array(n),
				o = $.call(arguments),
				f = i.Deferred(),
				u = function (a) {
					return function (s) {
						((r[a] = this),
							(o[a] = arguments.length > 1 ? $.call(arguments) : s),
							--t || f.resolveWith(r, o));
					};
				};
			if (
				t <= 1 &&
				(Bt(e, f.done(u(n)).resolve, f.reject, !t),
				f.state() === "pending" || typeof (o[n] && o[n].then) == "function")
			)
				return f.then();
			for (; n--;) Bt(o[n], u(n), f.reject);
			return f.promise();
		},
	});
	var ar = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
	((i.Deferred.exceptionHook = function (e, t) {
		e && ar.test(e.name) && b.console.warn("jQuery.Deferred exception", e, t);
	}),
		(i.readyException = function (e) {
			b.setTimeout(function () {
				throw e;
			});
		}));
	var ft = i.Deferred();
	((i.fn.ready = function (e) {
		return (
			ft.then(e).catch(function (t) {
				i.readyException(t);
			}),
			this
		);
	}),
		i.extend({
			isReady: !1,
			readyWait: 1,
			ready: function (e) {
				(e === !0 ? --i.readyWait : i.isReady) ||
					((i.isReady = !0), !(e !== !0 && --i.readyWait > 0) && ft.resolveWith(D, [i]));
			},
		}),
		(i.ready.then = ft.then));
	function $e() {
		(D.removeEventListener("DOMContentLoaded", $e), b.removeEventListener("load", $e), i.ready());
	}
	D.readyState !== "loading"
		? b.setTimeout(i.ready)
		: (D.addEventListener("DOMContentLoaded", $e), b.addEventListener("load", $e));
	var sr = /-([a-z])/g;
	function cr(e, t) {
		return t.toUpperCase();
	}
	function ee(e) {
		return e.replace(sr, cr);
	}
	function Ce(e) {
		return e.nodeType === 1 || e.nodeType === 9 || !+e.nodeType;
	}
	function Se() {
		this.expando = i.expando + Se.uid++;
	}
	((Se.uid = 1),
		(Se.prototype = {
			cache: function (e) {
				var t = e[this.expando];
				return (
					t ||
						((t = Object.create(null)),
						Ce(e) &&
							(e.nodeType
								? (e[this.expando] = t)
								: Object.defineProperty(e, this.expando, { value: t, configurable: !0 }))),
					t
				);
			},
			set: function (e, t, n) {
				var r,
					o = this.cache(e);
				if (typeof t == "string") o[ee(t)] = n;
				else for (r in t) o[ee(r)] = t[r];
				return n;
			},
			get: function (e, t) {
				return t === void 0 ? this.cache(e) : e[this.expando] && e[this.expando][ee(t)];
			},
			access: function (e, t, n) {
				return t === void 0 || (t && typeof t == "string" && n === void 0)
					? this.get(e, t)
					: (this.set(e, t, n), n !== void 0 ? n : t);
			},
			remove: function (e, t) {
				var n,
					r = e[this.expando];
				if (r !== void 0) {
					if (t !== void 0)
						for (
							Array.isArray(t)
								? (t = t.map(ee))
								: ((t = ee(t)), (t = (t in r) ? [t] : t.match(F) || [])),
								n = t.length;
							n--;
						)
							delete r[t[n]];
					(t === void 0 || i.isEmptyObject(r)) &&
						(e.nodeType ? (e[this.expando] = void 0) : delete e[this.expando]);
				}
			},
			hasData: function (e) {
				var t = e[this.expando];
				return t !== void 0 && !i.isEmptyObject(t);
			},
		}));
	var x = new Se(),
		N = new Se(),
		lr = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,
		pr = /[A-Z]/g;
	function dr(e) {
		return e === "true"
			? !0
			: e === "false"
				? !1
				: e === "null"
					? null
					: e === +e + ""
						? +e
						: lr.test(e)
							? JSON.parse(e)
							: e;
	}
	function Xt(e, t, n) {
		var r;
		if (n === void 0 && e.nodeType === 1)
			if (
				((r = "data-" + t.replace(pr, "-$&").toLowerCase()),
				(n = e.getAttribute(r)),
				typeof n == "string")
			) {
				try {
					n = dr(n);
				} catch {}
				N.set(e, t, n);
			} else n = void 0;
		return n;
	}
	(i.extend({
		hasData: function (e) {
			return N.hasData(e) || x.hasData(e);
		},
		data: function (e, t, n) {
			return N.access(e, t, n);
		},
		removeData: function (e, t) {
			N.remove(e, t);
		},
		_data: function (e, t, n) {
			return x.access(e, t, n);
		},
		_removeData: function (e, t) {
			x.remove(e, t);
		},
	}),
		i.fn.extend({
			data: function (e, t) {
				var n,
					r,
					o,
					f = this[0],
					u = f && f.attributes;
				if (e === void 0) {
					if (this.length && ((o = N.get(f)), f.nodeType === 1 && !x.get(f, "hasDataAttrs"))) {
						for (n = u.length; n--;)
							u[n] &&
								((r = u[n].name),
								r.indexOf("data-") === 0 && ((r = ee(r.slice(5))), Xt(f, r, o[r])));
						x.set(f, "hasDataAttrs", !0);
					}
					return o;
				}
				return typeof e == "object"
					? this.each(function () {
							N.set(this, e);
						})
					: U(
							this,
							function (a) {
								if (f && a === void 0) return Xt(f, e, N.get(f, e));
								this.each(function () {
									N.set(this, e, a);
								});
							},
							null,
							t,
							arguments.length > 1,
							null,
							!0,
						);
			},
			removeData: function (e) {
				return this.each(function () {
					N.remove(this, e);
				});
			},
		}),
		i.extend({
			queue: function (e, t, n) {
				var r;
				if (e)
					return (
						(t = (t || "fx") + "queue"),
						(r = x.get(e, t)),
						n && (!r || Array.isArray(n) ? (r = x.set(e, t, i.makeArray(n))) : r.push(n)),
						r || []
					);
			},
			dequeue: function (e, t) {
				t = t || "fx";
				var n = i.queue(e, t),
					r = n.length,
					o = n.shift(),
					f = i._queueHooks(e, t),
					u = function () {
						i.dequeue(e, t);
					};
				(o === "inprogress" && ((o = n.shift()), r--),
					o && (t === "fx" && n.unshift("inprogress"), delete f.stop, o.call(e, u, f)),
					!r && f && f.empty.fire());
			},
			_queueHooks: function (e, t) {
				var n = t + "queueHooks";
				return (
					x.get(e, n) ||
					x.set(e, n, {
						empty: i.Callbacks("once memory").add(function () {
							x.remove(e, [t + "queue", n]);
						}),
					})
				);
			},
		}),
		i.fn.extend({
			queue: function (e, t) {
				var n = 2;
				return (
					typeof e != "string" && ((t = e), (e = "fx"), n--),
					arguments.length < n
						? i.queue(this[0], e)
						: t === void 0
							? this
							: this.each(function () {
									var r = i.queue(this, e, t);
									(i._queueHooks(this, e),
										e === "fx" && r[0] !== "inprogress" && i.dequeue(this, e));
								})
				);
			},
			dequeue: function (e) {
				return this.each(function () {
					i.dequeue(this, e);
				});
			},
			clearQueue: function (e) {
				return this.queue(e || "fx", []);
			},
			promise: function (e, t) {
				var n,
					r = 1,
					o = i.Deferred(),
					f = this,
					u = this.length,
					a = function () {
						--r || o.resolveWith(f, [f]);
					};
				for (typeof e != "string" && ((t = e), (e = void 0)), e = e || "fx"; u--;)
					((n = x.get(f[u], e + "queueHooks")), n && n.empty && (r++, n.empty.add(a)));
				return (a(), o.promise(t));
			},
		}));
	var zt = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,
		we = new RegExp("^(?:([+-])=|)(" + zt + ")([a-z%]*)$", "i"),
		G = ["Top", "Right", "Bottom", "Left"];
	function Ue(e, t) {
		return (
			(e = t || e),
			e.style.display === "none" || (e.style.display === "" && i.css(e, "display") === "none")
		);
	}
	var hr = /^[a-z]/,
		gr =
			/^(?:Border(?:Top|Right|Bottom|Left)?(?:Width|)|(?:Margin|Padding)?(?:Top|Right|Bottom|Left)?|(?:Min|Max)?(?:Width|Height))$/;
	function Be(e) {
		return hr.test(e) && gr.test(e[0].toUpperCase() + e.slice(1));
	}
	function Qt(e, t, n, r) {
		var o,
			f,
			u = 20,
			a = r
				? function () {
						return r.cur();
					}
				: function () {
						return i.css(e, t, "");
					},
			s = a(),
			c = (n && n[3]) || (Be(t) ? "px" : ""),
			p = e.nodeType && (!Be(t) || (c !== "px" && +s)) && we.exec(i.css(e, t));
		if (p && p[3] !== c) {
			for (s = s / 2, c = c || p[3], p = +s || 1; u--;)
				(i.style(e, t, p + c), (1 - f) * (1 - (f = a() / s || 0.5)) <= 0 && (u = 0), (p = p / f));
			((p = p * 2), i.style(e, t, p + c), (n = n || []));
		}
		return (
			n &&
				((p = +p || +s || 0),
				(o = n[1] ? p + (n[1] + 1) * n[2] : +n[2]),
				r && ((r.unit = c), (r.start = p), (r.end = o))),
			o
		);
	}
	var yr = /^-ms-/;
	function ut(e) {
		return ee(e.replace(yr, "ms-"));
	}
	var Vt = {};
	function vr(e) {
		var t,
			n = e.ownerDocument,
			r = e.nodeName,
			o = Vt[r];
		return (
			o ||
			((t = n.body.appendChild(n.createElement(r))),
			(o = i.css(t, "display")),
			t.parentNode.removeChild(t),
			o === "none" && (o = "block"),
			(Vt[r] = o),
			o)
		);
	}
	function ae(e, t) {
		for (var n, r, o = [], f = 0, u = e.length; f < u; f++)
			((r = e[f]),
				r.style &&
					((n = r.style.display),
					t
						? (n === "none" &&
								((o[f] = x.get(r, "display") || null), o[f] || (r.style.display = "")),
							r.style.display === "" && Ue(r) && (o[f] = vr(r)))
						: n !== "none" && ((o[f] = "none"), x.set(r, "display", n))));
		for (f = 0; f < u; f++) o[f] != null && (e[f].style.display = o[f]);
		return e;
	}
	i.fn.extend({
		show: function () {
			return ae(this, !0);
		},
		hide: function () {
			return ae(this);
		},
		toggle: function (e) {
			return typeof e == "boolean"
				? e
					? this.show()
					: this.hide()
				: this.each(function () {
						Ue(this) ? i(this).show() : i(this).hide();
					});
		},
	});
	var je = function (e) {
			return i.contains(e.ownerDocument, e) || e.getRootNode(xr) === e.ownerDocument;
		},
		xr = { composed: !0 };
	Q.getRootNode ||
		(je = function (e) {
			return i.contains(e.ownerDocument, e);
		});
	var Gt = /<([a-z][^\/\0>\x20\t\r\n\f]*)/i,
		z = {
			thead: ["table"],
			col: ["colgroup", "table"],
			tr: ["tbody", "table"],
			td: ["tr", "tbody", "table"],
		};
	((z.tbody = z.tfoot = z.colgroup = z.caption = z.thead), (z.th = z.td));
	function q(e, t) {
		var n;
		return (
			typeof e.querySelectorAll < "u" ? (n = e.querySelectorAll(t || "*")) : (n = []),
			t === void 0 || (t && S(e, t)) ? i.merge([e], n) : n
		);
	}
	var Yt = /^$|^module$|\/(?:java|ecma)script/i;
	function at(e, t) {
		for (var n = 0, r = e.length; n < r; n++)
			x.set(e[n], "globalEval", !t || x.get(t[n], "globalEval"));
	}
	var br = /<|&#?\w+;/;
	function Jt(e, t, n, r, o) {
		var f,
			u,
			a,
			s,
			c,
			p,
			d,
			l = t.createDocumentFragment(),
			h = [],
			g = e.length;
		for (p = 0; p < g; p++)
			if (((f = e[p]), f || f === 0))
				if (ye(f) === "object" && (f.nodeType || qe(f))) i.merge(h, f.nodeType ? [f] : f);
				else if (!br.test(f)) h.push(t.createTextNode(f));
				else {
					for (
						u = u || l.appendChild(t.createElement("div")),
							a = (Gt.exec(f) || ["", ""])[1].toLowerCase(),
							s = z[a] || O,
							d = s.length;
						--d > -1;
					)
						u = u.appendChild(t.createElement(s[d]));
					((u.innerHTML = i.htmlPrefilter(f)),
						i.merge(h, u.childNodes),
						(u = l.firstChild),
						(u.textContent = ""));
				}
		for (l.textContent = "", p = 0; p < h.length; p++) {
			if (((f = h[p]), r && i.inArray(f, r) > -1)) {
				o && o.push(f);
				continue;
			}
			if (((c = je(f)), (u = q(l.appendChild(f), "script")), c && at(u), n))
				for (d = 0; d < u.length; d++) ((f = u[d]), Yt.test(f.type || "") && n.push(f));
		}
		return l;
	}
	function Tr(e) {
		return ((e.type = (e.getAttribute("type") !== null) + "/" + e.type), e);
	}
	function mr(e) {
		return (
			(e.type || "").slice(0, 5) === "true/"
				? (e.type = e.type.slice(5))
				: e.removeAttribute("type"),
			e
		);
	}
	function se(e, t, n, r) {
		t = St(t);
		var o,
			f,
			u,
			a,
			s,
			c,
			p = 0,
			d = e.length,
			l = d - 1,
			h = t[0],
			g = typeof h == "function";
		if (g)
			return e.each(function (y) {
				var v = e.eq(y);
				((t[0] = h.call(this, y, v.html())), se(v, t, n, r));
			});
		if (
			d &&
			((o = Jt(t, e[0].ownerDocument, !1, e, r)),
			(f = o.firstChild),
			o.childNodes.length === 1 && (o = f),
			f || r)
		) {
			for (u = i.map(q(o, "script"), Tr), a = u.length; p < d; p++)
				((s = o),
					p !== l && ((s = i.clone(s, !0, !0)), a && i.merge(u, q(s, "script"))),
					n.call(e[p], s, p));
			if (a)
				for (c = u[u.length - 1].ownerDocument, i.map(u, mr), p = 0; p < a; p++)
					((s = u[p]),
						Yt.test(s.type || "") &&
							!x.get(s, "globalEval") &&
							i.contains(c, s) &&
							(s.src && (s.type || "").toLowerCase() !== "module"
								? i._evalUrl &&
									!s.noModule &&
									i._evalUrl(s.src, { nonce: s.nonce, crossOrigin: s.crossOrigin }, c)
								: Dt(s.textContent, s, c)));
		}
		return e;
	}
	var Xe = /^(?:checkbox|radio)$/i,
		Kt = /^([^.]*)(?:\.(.+)|)/;
	function ce() {
		return !0;
	}
	function le() {
		return !1;
	}
	function st(e, t, n, r, o, f) {
		var u, a;
		if (typeof t == "object") {
			typeof n != "string" && ((r = r || n), (n = void 0));
			for (a in t) st(e, a, n, r, t[a], f);
			return e;
		}
		if (
			(r == null && o == null
				? ((o = n), (r = n = void 0))
				: o == null &&
					(typeof n == "string" ? ((o = r), (r = void 0)) : ((o = r), (r = n), (n = void 0))),
			o === !1)
		)
			o = le;
		else if (!o) return e;
		return (
			f === 1 &&
				((u = o),
				(o = function (s) {
					return (i().off(s), u.apply(this, arguments));
				}),
				(o.guid = u.guid || (u.guid = i.guid++))),
			e.each(function () {
				i.event.add(this, t, o, r, n);
			})
		);
	}
	i.event = {
		add: function (e, t, n, r, o) {
			var f,
				u,
				a,
				s,
				c,
				p,
				d,
				l,
				h,
				g,
				y,
				v = x.get(e);
			if (Ce(e))
				for (
					n.handler && ((f = n), (n = f.handler), (o = f.selector)),
						o && i.find.matchesSelector(Q, o),
						n.guid || (n.guid = i.guid++),
						(s = v.events) || (s = v.events = Object.create(null)),
						(u = v.handle) ||
							(u = v.handle =
								function (j) {
									return typeof i < "u" && i.event.triggered !== j.type
										? i.event.dispatch.apply(e, arguments)
										: void 0;
								}),
						t = (t || "").match(F) || [""],
						c = t.length;
					c--;
				)
					((a = Kt.exec(t[c]) || []),
						(h = y = a[1]),
						(g = (a[2] || "").split(".").sort()),
						h &&
							((d = i.event.special[h] || {}),
							(h = (o ? d.delegateType : d.bindType) || h),
							(d = i.event.special[h] || {}),
							(p = i.extend(
								{
									type: h,
									origType: y,
									data: r,
									handler: n,
									guid: n.guid,
									selector: o,
									needsContext: o && i.expr.match.needsContext.test(o),
									namespace: g.join("."),
								},
								f,
							)),
							(l = s[h]) ||
								((l = s[h] = []),
								(l.delegateCount = 0),
								(!d.setup || d.setup.call(e, r, g, u) === !1) &&
									e.addEventListener &&
									e.addEventListener(h, u)),
							d.add && (d.add.call(e, p), p.handler.guid || (p.handler.guid = n.guid)),
							o ? l.splice(l.delegateCount++, 0, p) : l.push(p)));
		},
		remove: function (e, t, n, r, o) {
			var f,
				u,
				a,
				s,
				c,
				p,
				d,
				l,
				h,
				g,
				y,
				v = x.hasData(e) && x.get(e);
			if (!(!v || !(s = v.events))) {
				for (t = (t || "").match(F) || [""], c = t.length; c--;) {
					if (
						((a = Kt.exec(t[c]) || []), (h = y = a[1]), (g = (a[2] || "").split(".").sort()), !h)
					) {
						for (h in s) i.event.remove(e, h + t[c], n, r, !0);
						continue;
					}
					for (
						d = i.event.special[h] || {},
							h = (r ? d.delegateType : d.bindType) || h,
							l = s[h] || [],
							a = a[2] && new RegExp("(^|\\.)" + g.join("\\.(?:.*\\.|)") + "(\\.|$)"),
							u = f = l.length;
						f--;
					)
						((p = l[f]),
							(o || y === p.origType) &&
								(!n || n.guid === p.guid) &&
								(!a || a.test(p.namespace)) &&
								(!r || r === p.selector || (r === "**" && p.selector)) &&
								(l.splice(f, 1), p.selector && l.delegateCount--, d.remove && d.remove.call(e, p)));
					u &&
						!l.length &&
						((!d.teardown || d.teardown.call(e, g, v.handle) === !1) &&
							i.removeEvent(e, h, v.handle),
						delete s[h]);
				}
				i.isEmptyObject(s) && x.remove(e, "handle events");
			}
		},
		dispatch: function (e) {
			var t,
				n,
				r,
				o,
				f,
				u,
				a,
				s,
				c,
				p = new Array(arguments.length);
			for (
				t = i.event.fix(e),
					c = (x.get(this, "events") || Object.create(null))[t.type] || [],
					a = i.event.special[t.type] || {},
					f = 0;
				f < arguments.length;
				f++
			)
				p[f] = arguments[f];
			if (
				((p[0] = t),
				(t.delegateTarget = this),
				!(a.preDispatch && a.preDispatch.call(this, t) === !1))
			) {
				for (
					s = i.event.handlers.call(this, t, c), f = 0;
					f < s.length && !t.isPropagationStopped();
					f++
				)
					for (
						r = s[f], t.currentTarget = r.elem, u = 0;
						u < r.handlers.length && !t.isImmediatePropagationStopped();
						u++
					)
						((o = r.handlers[u]),
							(!t.rnamespace || o.namespace === !1 || t.rnamespace.test(o.namespace)) &&
								((t.handleObj = o),
								(t.data = o.data),
								(n = ((i.event.special[o.origType] || {}).handle || o.handler).apply(r.elem, p)),
								n !== void 0 &&
									(t.result = n) === !1 &&
									(t.preventDefault(), t.stopPropagation())));
				return (a.postDispatch && a.postDispatch.call(this, t), t.result);
			}
		},
		handlers: function (e, t) {
			var n,
				r,
				o,
				f,
				u,
				a = [],
				s = t.delegateCount,
				c = e.target;
			if (s && !(e.type === "click" && e.button >= 1)) {
				for (; c !== this; c = c.parentNode || this)
					if (c.nodeType === 1 && !(e.type === "click" && c.disabled === !0)) {
						for (f = [], u = {}, n = 0; n < s; n++)
							((r = t[n]),
								(o = r.selector + " "),
								u[o] === void 0 &&
									(u[o] = r.needsContext
										? i(o, this).index(c) > -1
										: i.find(o, this, null, [c]).length),
								u[o] && f.push(r));
						f.length && a.push({ elem: c, handlers: f });
					}
			}
			return ((c = this), s < t.length && a.push({ elem: c, handlers: t.slice(s) }), a);
		},
		addProp: function (e, t) {
			Object.defineProperty(i.Event.prototype, e, {
				enumerable: !0,
				configurable: !0,
				get:
					typeof t == "function"
						? function () {
								if (this.originalEvent) return t(this.originalEvent);
							}
						: function () {
								if (this.originalEvent) return this.originalEvent[e];
							},
				set: function (n) {
					Object.defineProperty(this, e, {
						enumerable: !0,
						configurable: !0,
						writable: !0,
						value: n,
					});
				},
			});
		},
		fix: function (e) {
			return e[i.expando] ? e : new i.Event(e);
		},
		special: i.extend(Object.create(null), {
			load: { noBubble: !0 },
			click: {
				setup: function (e) {
					var t = this || e;
					return (Xe.test(t.type) && t.click && S(t, "input") && ze(t, "click", !0), !1);
				},
				trigger: function (e) {
					var t = this || e;
					return (Xe.test(t.type) && t.click && S(t, "input") && ze(t, "click"), !0);
				},
				_default: function (e) {
					var t = e.target;
					return (Xe.test(t.type) && t.click && S(t, "input") && x.get(t, "click")) || S(t, "a");
				},
			},
			beforeunload: {
				postDispatch: function (e) {
					e.result !== void 0 && e.preventDefault();
				},
			},
		}),
	};
	function ze(e, t, n) {
		if (!n) {
			x.get(e, t) === void 0 && i.event.add(e, t, ce);
			return;
		}
		(x.set(e, t, !1),
			i.event.add(e, t, {
				namespace: !1,
				handler: function (r) {
					var o,
						f = x.get(this, t);
					if (r.isTrigger & 1 && this[t]) {
						if (f.length) (i.event.special[t] || {}).delegateType && r.stopPropagation();
						else if (
							((f = $.call(arguments)),
							x.set(this, t, f),
							this[t](),
							(o = x.get(this, t)),
							x.set(this, t, !1),
							f !== o)
						)
							return (r.stopImmediatePropagation(), r.preventDefault(), o && o.value);
					} else
						f.length &&
							(x.set(this, t, { value: i.event.trigger(f[0], f.slice(1), this) }),
							r.stopPropagation(),
							(r.isImmediatePropagationStopped = ce));
				},
			}));
	}
	((i.removeEvent = function (e, t, n) {
		e.removeEventListener && e.removeEventListener(t, n);
	}),
		(i.Event = function (e, t) {
			if (!(this instanceof i.Event)) return new i.Event(e, t);
			(e && e.type
				? ((this.originalEvent = e),
					(this.type = e.type),
					(this.isDefaultPrevented = e.defaultPrevented ? ce : le),
					(this.target = e.target),
					(this.currentTarget = e.currentTarget),
					(this.relatedTarget = e.relatedTarget))
				: (this.type = e),
				t && i.extend(this, t),
				(this.timeStamp = (e && e.timeStamp) || Date.now()),
				(this[i.expando] = !0));
		}),
		(i.Event.prototype = {
			constructor: i.Event,
			isDefaultPrevented: le,
			isPropagationStopped: le,
			isImmediatePropagationStopped: le,
			isSimulated: !1,
			preventDefault: function () {
				var e = this.originalEvent;
				((this.isDefaultPrevented = ce), e && !this.isSimulated && e.preventDefault());
			},
			stopPropagation: function () {
				var e = this.originalEvent;
				((this.isPropagationStopped = ce), e && !this.isSimulated && e.stopPropagation());
			},
			stopImmediatePropagation: function () {
				var e = this.originalEvent;
				((this.isImmediatePropagationStopped = ce),
					e && !this.isSimulated && e.stopImmediatePropagation(),
					this.stopPropagation());
			},
		}),
		i.each(
			{
				altKey: !0,
				bubbles: !0,
				cancelable: !0,
				changedTouches: !0,
				ctrlKey: !0,
				detail: !0,
				eventPhase: !0,
				metaKey: !0,
				pageX: !0,
				pageY: !0,
				shiftKey: !0,
				view: !0,
				char: !0,
				code: !0,
				charCode: !0,
				key: !0,
				keyCode: !0,
				button: !0,
				buttons: !0,
				clientX: !0,
				clientY: !0,
				offsetX: !0,
				offsetY: !0,
				pointerId: !0,
				pointerType: !0,
				screenX: !0,
				screenY: !0,
				targetTouches: !0,
				toElement: !0,
				touches: !0,
				which: !0,
			},
			i.event.addProp,
		),
		i.each({ focus: "focusin", blur: "focusout" }, function (e, t) {
			function n(r) {
				var o = i.event.fix(r);
				((o.type = r.type === "focusin" ? "focus" : "blur"),
					(o.isSimulated = !0),
					o.target === o.currentTarget && x.get(this, "handle")(o));
			}
			i.event.special[e] = {
				setup: function () {
					if ((ze(this, e, !0), E)) this.addEventListener(t, n);
					else return !1;
				},
				trigger: function () {
					return (ze(this, e), !0);
				},
				teardown: function () {
					if (E) this.removeEventListener(t, n);
					else return !1;
				},
				_default: function (r) {
					return x.get(r.target, e);
				},
				delegateType: t,
			};
		}),
		i.each(
			{
				mouseenter: "mouseover",
				mouseleave: "mouseout",
				pointerenter: "pointerover",
				pointerleave: "pointerout",
			},
			function (e, t) {
				i.event.special[e] = {
					delegateType: t,
					bindType: t,
					handle: function (n) {
						var r,
							o = this,
							f = n.relatedTarget,
							u = n.handleObj;
						return (
							(!f || (f !== o && !i.contains(o, f))) &&
								((n.type = u.origType), (r = u.handler.apply(this, arguments)), (n.type = t)),
							r
						);
					},
				};
			},
		),
		i.fn.extend({
			on: function (e, t, n, r) {
				return st(this, e, t, n, r);
			},
			one: function (e, t, n, r) {
				return st(this, e, t, n, r, 1);
			},
			off: function (e, t, n) {
				var r, o;
				if (e && e.preventDefault && e.handleObj)
					return (
						(r = e.handleObj),
						i(e.delegateTarget).off(
							r.namespace ? r.origType + "." + r.namespace : r.origType,
							r.selector,
							r.handler,
						),
						this
					);
				if (typeof e == "object") {
					for (o in e) this.off(o, t, e[o]);
					return this;
				}
				return (
					(t === !1 || typeof t == "function") && ((n = t), (t = void 0)),
					n === !1 && (n = le),
					this.each(function () {
						i.event.remove(this, e, n, t);
					})
				);
			},
		}));
	var Cr = /<script|<style|<link/i;
	function Zt(e, t) {
		return (
			(S(e, "table") &&
				S(t.nodeType !== 11 ? t : t.firstChild, "tr") &&
				i(e).children("tbody")[0]) ||
			e
		);
	}
	function en(e, t) {
		var n,
			r,
			o,
			f = x.get(e, "events");
		if (t.nodeType === 1) {
			if (f) {
				x.remove(t, "handle events");
				for (n in f) for (r = 0, o = f[n].length; r < o; r++) i.event.add(t, n, f[n][r]);
			}
			N.hasData(e) && N.set(t, i.extend({}, N.get(e)));
		}
	}
	function tn(e, t, n) {
		var r,
			o,
			f = t ? i.filter(t, e) : e;
		for (o = 0; o < f.length; o++)
			((r = f[o]),
				!n && r.nodeType === 1 && i.cleanData(q(r)),
				r.parentNode && (n && je(r) && at(q(r, "script")), r.parentNode.removeChild(r)));
		return e;
	}
	(i.extend({
		htmlPrefilter: function (e) {
			return e;
		},
		clone: function (e, t, n) {
			var r,
				o,
				f,
				u,
				a = e.cloneNode(!0),
				s = je(e);
			if (E && (e.nodeType === 1 || e.nodeType === 11) && !i.isXMLDoc(e))
				for (u = q(a), f = q(e), r = 0, o = f.length; r < o; r++)
					S(u[r], "textarea") && (u[r].defaultValue = f[r].defaultValue);
			if (t)
				if (n) for (f = f || q(e), u = u || q(a), r = 0, o = f.length; r < o; r++) en(f[r], u[r]);
				else en(e, a);
			return ((u = q(a, "script")), u.length > 0 && at(u, !s && q(e, "script")), a);
		},
		cleanData: function (e) {
			var t,
				n,
				r,
				o,
				f = i.event.special;
			for (o = 0; o < e.length; o++)
				if (((n = e[o]), Ce(n))) {
					if ((t = n[x.expando])) {
						if (t.events)
							for (r in t.events) f[r] ? i.event.remove(n, r) : i.removeEvent(n, r, t.handle);
						n[x.expando] = void 0;
					}
					n[N.expando] && (n[N.expando] = void 0);
				}
		},
	}),
		i.fn.extend({
			detach: function (e) {
				return tn(this, e, !0);
			},
			remove: function (e) {
				return tn(this, e);
			},
			text: function (e) {
				return U(
					this,
					function (t) {
						return t === void 0
							? i.text(this)
							: this.empty().each(function () {
									(this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) &&
										(this.textContent = t);
								});
					},
					null,
					e,
					arguments.length,
				);
			},
			append: function () {
				return se(this, arguments, function (e) {
					if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
						var t = Zt(this, e);
						t.appendChild(e);
					}
				});
			},
			prepend: function () {
				return se(this, arguments, function (e) {
					if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
						var t = Zt(this, e);
						t.insertBefore(e, t.firstChild);
					}
				});
			},
			before: function () {
				return se(this, arguments, function (e) {
					this.parentNode && this.parentNode.insertBefore(e, this);
				});
			},
			after: function () {
				return se(this, arguments, function (e) {
					this.parentNode && this.parentNode.insertBefore(e, this.nextSibling);
				});
			},
			empty: function () {
				var e, t;
				for (t = 0; t < this.length; t++)
					((e = this[t]), e.nodeType === 1 && (i.cleanData(q(e, !1)), (e.textContent = "")));
				return this;
			},
			clone: function (e, t) {
				return (
					(e = e ?? !1),
					(t = t ?? e),
					this.map(function () {
						return i.clone(this, e, t);
					})
				);
			},
			html: function (e) {
				return U(
					this,
					function (t) {
						var n = this[0] || {},
							r = 0,
							o = this.length;
						if (t === void 0 && n.nodeType === 1) return n.innerHTML;
						if (
							typeof t == "string" &&
							!Cr.test(t) &&
							!z[(Gt.exec(t) || ["", ""])[1].toLowerCase()]
						) {
							t = i.htmlPrefilter(t);
							try {
								for (; r < o; r++)
									((n = this[r] || {}),
										n.nodeType === 1 && (i.cleanData(q(n, !1)), (n.innerHTML = t)));
								n = 0;
							} catch {}
						}
						n && this.empty().append(t);
					},
					null,
					e,
					arguments.length,
				);
			},
			replaceWith: function () {
				var e = [];
				return se(
					this,
					arguments,
					function (t) {
						var n = this.parentNode;
						i.inArray(this, e) < 0 && (i.cleanData(q(this)), n && n.replaceChild(t, this));
					},
					e,
				);
			},
		}),
		i.each(
			{
				appendTo: "append",
				prependTo: "prepend",
				insertBefore: "before",
				insertAfter: "after",
				replaceAll: "replaceWith",
			},
			function (e, t) {
				i.fn[e] = function (n) {
					for (var r, o = [], f = i(n), u = f.length - 1, a = 0; a <= u; a++)
						((r = a === u ? this : this.clone(!0)), i(f[a])[t](r), _.apply(o, r));
					return this.pushStack(o);
				};
			},
		));
	var Sr = new RegExp("^(" + zt + ")(?!px)[a-z%]+$", "i");
	function Qe(e) {
		var t = e.ownerDocument.defaultView;
		return (t || (t = b), t.getComputedStyle(e));
	}
	function wr(e, t, n) {
		var r,
			o,
			f = {};
		for (o in t) ((f[o] = e.style[o]), (e.style[o] = t[o]));
		r = n.call(e);
		for (o in t) e.style[o] = f[o];
		return r;
	}
	function nn(e, t, n) {
		var r,
			o = xe.test(t);
		return (
			(n = n || Qe(e)),
			n &&
				((r = n.getPropertyValue(t) || n[t]),
				o && r && (r = r.replace(be, "$1") || void 0),
				r === "" && !je(e) && (r = i.style(e, t))),
			r !== void 0 ? r + "" : r
		);
	}
	function te(e) {
		return D.createElementNS("http://www.w3.org/1999/xhtml", e);
	}
	var rn = ["Webkit", "Moz", "ms"],
		on = te("div").style;
	function jr(e) {
		for (var t = e[0].toUpperCase() + e.slice(1), n = rn.length; n--;)
			if (((e = rn[n] + t), e in on)) return e;
	}
	function ct(e) {
		return e in on ? e : jr(e) || e;
	}
	var fn,
		un,
		Y = te("table");
	function an() {
		if (!(!Y || !Y.style)) {
			var e,
				t = te("col"),
				n = te("tr"),
				r = te("td");
			if (
				((Y.style.cssText =
					"position:absolute;left:-11111px;border-collapse:separate;border-spacing:0"),
				(n.style.cssText = "box-sizing:content-box;border:1px solid;height:1px"),
				(r.style.cssText = "height:9px;width:9px;padding:0"),
				(t.span = 2),
				Q.appendChild(Y)
					.appendChild(t)
					.parentNode.appendChild(n)
					.appendChild(r)
					.parentNode.appendChild(r.cloneNode(!0)),
				Y.offsetWidth === 0)
			) {
				Q.removeChild(Y).textContent = "";
				return;
			}
			((e = b.getComputedStyle(n)),
				(un = E || Math.round(parseFloat(b.getComputedStyle(t).width)) === 18),
				(fn =
					Math.round(
						parseFloat(e.height) + parseFloat(e.borderTopWidth) + parseFloat(e.borderBottomWidth),
					) === n.offsetHeight),
				Q.removeChild(Y),
				(Y = null));
		}
	}
	i.extend(Ne, {
		reliableTrDimensions: function () {
			return (an(), fn);
		},
		reliableColDimensions: function () {
			return (an(), un);
		},
	});
	var Dr = { position: "absolute", visibility: "hidden", display: "block" },
		sn = { letterSpacing: "0", fontWeight: "400" };
	function cn(e, t, n) {
		var r = we.exec(t);
		return r ? Math.max(0, r[2] - (n || 0)) + (r[3] || "px") : t;
	}
	function ln(e, t, n, r, o, f) {
		var u = t === "width" ? 1 : 0,
			a = 0,
			s = 0,
			c = 0;
		if (n === (r ? "border" : "content")) return 0;
		for (; u < 4; u += 2)
			(n === "margin" && (c += i.css(e, n + G[u], !0, o)),
				r
					? (n === "content" && (s -= i.css(e, "padding" + G[u], !0, o)),
						n !== "margin" && (s -= i.css(e, "border" + G[u] + "Width", !0, o)))
					: ((s += i.css(e, "padding" + G[u], !0, o)),
						n !== "padding"
							? (s += i.css(e, "border" + G[u] + "Width", !0, o))
							: (a += i.css(e, "border" + G[u] + "Width", !0, o))));
		return (
			!r &&
				f >= 0 &&
				(s +=
					Math.max(0, Math.ceil(e["offset" + t[0].toUpperCase() + t.slice(1)] - f - s - a - 0.5)) ||
					0),
			s + c
		);
	}
	function pn(e, t, n) {
		var r = Qe(e),
			o = E || n,
			f = o && i.css(e, "boxSizing", !1, r) === "border-box",
			u = f,
			a = nn(e, t, r),
			s = "offset" + t[0].toUpperCase() + t.slice(1);
		if (Sr.test(a)) {
			if (!n) return a;
			a = "auto";
		}
		return (
			(a === "auto" ||
				(E && f) ||
				(!Ne.reliableColDimensions() && S(e, "col")) ||
				(!Ne.reliableTrDimensions() && S(e, "tr"))) &&
				e.getClientRects().length &&
				((f = i.css(e, "boxSizing", !1, r) === "border-box"), (u = s in e), u && (a = e[s])),
			(a = parseFloat(a) || 0),
			a + ln(e, t, n || (f ? "border" : "content"), u, r, a) + "px"
		);
	}
	(i.extend({
		cssHooks: {},
		style: function (e, t, n, r) {
			if (!(!e || e.nodeType === 3 || e.nodeType === 8 || !e.style)) {
				var o,
					f,
					u,
					a = ut(t),
					s = xe.test(t),
					c = e.style;
				if ((s || (t = ct(a)), (u = i.cssHooks[t] || i.cssHooks[a]), n !== void 0)) {
					if (
						((f = typeof n),
						f === "string" && (o = we.exec(n)) && o[1] && ((n = Qt(e, t, o)), (f = "number")),
						n == null || n !== n)
					)
						return;
					(f === "number" && (n += (o && o[3]) || (Be(a) ? "px" : "")),
						E && n === "" && t.indexOf("background") === 0 && (c[t] = "inherit"),
						(!u || !("set" in u) || (n = u.set(e, n, r)) !== void 0) &&
							(s ? c.setProperty(t, n) : (c[t] = n)));
				} else return u && "get" in u && (o = u.get(e, !1, r)) !== void 0 ? o : c[t];
			}
		},
		css: function (e, t, n, r) {
			var o,
				f,
				u,
				a = ut(t),
				s = xe.test(t);
			return (
				s || (t = ct(a)),
				(u = i.cssHooks[t] || i.cssHooks[a]),
				u && "get" in u && (o = u.get(e, !0, n)),
				o === void 0 && (o = nn(e, t, r)),
				o === "normal" && t in sn && (o = sn[t]),
				n === "" || n ? ((f = parseFloat(o)), n === !0 || isFinite(f) ? f || 0 : o) : o
			);
		},
	}),
		i.each(["height", "width"], function (e, t) {
			i.cssHooks[t] = {
				get: function (n, r, o) {
					if (r)
						return i.css(n, "display") === "none"
							? wr(n, Dr, function () {
									return pn(n, t, o);
								})
							: pn(n, t, o);
				},
				set: function (n, r, o) {
					var f,
						u = Qe(n),
						a = o && i.css(n, "boxSizing", !1, u) === "border-box",
						s = o ? ln(n, t, o, a, u) : 0;
					return (
						s &&
							(f = we.exec(r)) &&
							(f[3] || "px") !== "px" &&
							((n.style[t] = r), (r = i.css(n, t))),
						cn(n, r, s)
					);
				},
			};
		}),
		i.each({ margin: "", padding: "", border: "Width" }, function (e, t) {
			((i.cssHooks[e + t] = {
				expand: function (n) {
					for (var r = 0, o = {}, f = typeof n == "string" ? n.split(" ") : [n]; r < 4; r++)
						o[e + G[r] + t] = f[r] || f[r - 2] || f[0];
					return o;
				},
			}),
				e !== "margin" && (i.cssHooks[e + t].set = cn));
		}),
		i.fn.extend({
			css: function (e, t) {
				return U(
					this,
					function (n, r, o) {
						var f,
							u,
							a = {},
							s = 0;
						if (Array.isArray(r)) {
							for (f = Qe(n), u = r.length; s < u; s++) a[r[s]] = i.css(n, r[s], !1, f);
							return a;
						}
						return o !== void 0 ? i.style(n, r, o) : i.css(n, r);
					},
					e,
					t,
					arguments.length > 1,
				);
			},
		}));
	function L(e, t, n, r, o) {
		return new L.prototype.init(e, t, n, r, o);
	}
	((i.Tween = L),
		(L.prototype = {
			constructor: L,
			init: function (e, t, n, r, o, f) {
				((this.elem = e),
					(this.prop = n),
					(this.easing = o || i.easing._default),
					(this.options = t),
					(this.start = this.now = this.cur()),
					(this.end = r),
					(this.unit = f || (Be(n) ? "px" : "")));
			},
			cur: function () {
				var e = L.propHooks[this.prop];
				return e && e.get ? e.get(this) : L.propHooks._default.get(this);
			},
			run: function (e) {
				var t,
					n = L.propHooks[this.prop];
				return (
					this.options.duration
						? (this.pos = t =
								i.easing[this.easing](e, this.options.duration * e, 0, 1, this.options.duration))
						: (this.pos = t = e),
					(this.now = (this.end - this.start) * t + this.start),
					this.options.step && this.options.step.call(this.elem, this.now, this),
					n && n.set ? n.set(this) : L.propHooks._default.set(this),
					this
				);
			},
		}),
		(L.prototype.init.prototype = L.prototype),
		(L.propHooks = {
			_default: {
				get: function (e) {
					var t;
					return e.elem.nodeType !== 1 || (e.elem[e.prop] != null && e.elem.style[e.prop] == null)
						? e.elem[e.prop]
						: ((t = i.css(e.elem, e.prop, "")), !t || t === "auto" ? 0 : t);
				},
				set: function (e) {
					i.fx.step[e.prop]
						? i.fx.step[e.prop](e)
						: e.elem.nodeType === 1 && (i.cssHooks[e.prop] || e.elem.style[ct(e.prop)] != null)
							? i.style(e.elem, e.prop, e.now + e.unit)
							: (e.elem[e.prop] = e.now);
				},
			},
		}),
		(i.easing = {
			linear: function (e) {
				return e;
			},
			swing: function (e) {
				return 0.5 - Math.cos(e * Math.PI) / 2;
			},
			_default: "swing",
		}),
		(i.fx = L.prototype.init),
		(i.fx.step = {}));
	var pe,
		Ve,
		Ar = /^(?:toggle|show|hide)$/,
		Er = /queueHooks$/;
	function lt() {
		Ve &&
			(D.hidden === !1 && b.requestAnimationFrame
				? b.requestAnimationFrame(lt)
				: b.setTimeout(lt, 13),
			i.fx.tick());
	}
	function dn() {
		return (
			b.setTimeout(function () {
				pe = void 0;
			}),
			(pe = Date.now())
		);
	}
	function Ge(e, t) {
		var n,
			r = 0,
			o = { height: e };
		for (t = t ? 1 : 0; r < 4; r += 2 - t) ((n = G[r]), (o["margin" + n] = o["padding" + n] = e));
		return (t && (o.opacity = o.width = e), o);
	}
	function hn(e, t, n) {
		for (var r, o = (R.tweeners[t] || []).concat(R.tweeners["*"]), f = 0, u = o.length; f < u; f++)
			if ((r = o[f].call(n, t, e))) return r;
	}
	function kr(e, t, n) {
		var r,
			o,
			f,
			u,
			a,
			s,
			c,
			p,
			d = "width" in t || "height" in t,
			l = this,
			h = {},
			g = e.style,
			y = e.nodeType && Ue(e),
			v = x.get(e, "fxshow");
		n.queue ||
			((u = i._queueHooks(e, "fx")),
			u.unqueued == null &&
				((u.unqueued = 0),
				(a = u.empty.fire),
				(u.empty.fire = function () {
					u.unqueued || a();
				})),
			u.unqueued++,
			l.always(function () {
				l.always(function () {
					(u.unqueued--, i.queue(e, "fx").length || u.empty.fire());
				});
			}));
		for (r in t)
			if (((o = t[r]), Ar.test(o))) {
				if ((delete t[r], (f = f || o === "toggle"), o === (y ? "hide" : "show")))
					if (o === "show" && v && v[r] !== void 0) y = !0;
					else continue;
				h[r] = (v && v[r]) || i.style(e, r);
			}
		if (((s = !i.isEmptyObject(t)), !(!s && i.isEmptyObject(h)))) {
			(d &&
				e.nodeType === 1 &&
				((n.overflow = [g.overflow, g.overflowX, g.overflowY]),
				(c = v && v.display),
				c == null && (c = x.get(e, "display")),
				(p = i.css(e, "display")),
				p === "none" &&
					(c
						? (p = c)
						: (ae([e], !0), (c = e.style.display || c), (p = i.css(e, "display")), ae([e]))),
				(p === "inline" || (p === "inline-block" && c != null)) &&
					i.css(e, "float") === "none" &&
					(s ||
						(l.done(function () {
							g.display = c;
						}),
						c == null && ((p = g.display), (c = p === "none" ? "" : p))),
					(g.display = "inline-block"))),
				n.overflow &&
					((g.overflow = "hidden"),
					l.always(function () {
						((g.overflow = n.overflow[0]),
							(g.overflowX = n.overflow[1]),
							(g.overflowY = n.overflow[2]));
					})),
				(s = !1));
			for (r in h)
				(s ||
					(v ? "hidden" in v && (y = v.hidden) : (v = x.set(e, "fxshow", { display: c })),
					f && (v.hidden = !y),
					y && ae([e], !0),
					l.done(function () {
						(y || ae([e]), x.remove(e, "fxshow"));
						for (r in h) i.style(e, r, h[r]);
					})),
					(s = hn(y ? v[r] : 0, r, l)),
					r in v || ((v[r] = s.start), y && ((s.end = s.start), (s.start = 0))));
		}
	}
	function Or(e, t) {
		var n, r, o, f, u;
		for (n in e)
			if (
				((r = ut(n)),
				(o = t[r]),
				(f = e[n]),
				Array.isArray(f) && ((o = f[1]), (f = e[n] = f[0])),
				n !== r && ((e[r] = f), delete e[n]),
				(u = i.cssHooks[r]),
				u && "expand" in u)
			) {
				((f = u.expand(f)), delete e[r]);
				for (n in f) n in e || ((e[n] = f[n]), (t[n] = o));
			} else t[r] = o;
	}
	function R(e, t, n) {
		var r,
			o,
			f = 0,
			u = R.prefilters.length,
			a = i.Deferred().always(function () {
				delete s.elem;
			}),
			s = function () {
				if (o) return !1;
				for (
					var d = pe || dn(),
						l = Math.max(0, c.startTime + c.duration - d),
						h = 1 - (l / c.duration || 0),
						g = 0,
						y = c.tweens.length;
					g < y;
					g++
				)
					c.tweens[g].run(h);
				return (
					a.notifyWith(e, [c, h, l]),
					h < 1 && y ? l : (y || a.notifyWith(e, [c, 1, 0]), a.resolveWith(e, [c]), !1)
				);
			},
			c = a.promise({
				elem: e,
				props: i.extend({}, t),
				opts: i.extend(!0, { specialEasing: {}, easing: i.easing._default }, n),
				originalProperties: t,
				originalOptions: n,
				startTime: pe || dn(),
				duration: n.duration,
				tweens: [],
				createTween: function (d, l) {
					var h = i.Tween(e, c.opts, d, l, c.opts.specialEasing[d] || c.opts.easing);
					return (c.tweens.push(h), h);
				},
				stop: function (d) {
					var l = 0,
						h = d ? c.tweens.length : 0;
					if (o) return this;
					for (o = !0; l < h; l++) c.tweens[l].run(1);
					return (
						d ? (a.notifyWith(e, [c, 1, 0]), a.resolveWith(e, [c, d])) : a.rejectWith(e, [c, d]),
						this
					);
				},
			}),
			p = c.props;
		for (Or(p, c.opts.specialEasing); f < u; f++)
			if (((r = R.prefilters[f].call(c, e, p, c.opts)), r))
				return (
					typeof r.stop == "function" &&
						(i._queueHooks(c.elem, c.opts.queue).stop = r.stop.bind(r)),
					r
				);
		return (
			i.map(p, hn, c),
			typeof c.opts.start == "function" && c.opts.start.call(e, c),
			c
				.progress(c.opts.progress)
				.done(c.opts.done, c.opts.complete)
				.fail(c.opts.fail)
				.always(c.opts.always),
			i.fx.timer(i.extend(s, { elem: e, anim: c, queue: c.opts.queue })),
			c
		);
	}
	((i.Animation = i.extend(R, {
		tweeners: {
			"*": [
				function (e, t) {
					var n = this.createTween(e, t);
					return (Qt(n.elem, e, we.exec(t), n), n);
				},
			],
		},
		tweener: function (e, t) {
			typeof e == "function" ? ((t = e), (e = ["*"])) : (e = e.match(F));
			for (var n, r = 0, o = e.length; r < o; r++)
				((n = e[r]), (R.tweeners[n] = R.tweeners[n] || []), R.tweeners[n].unshift(t));
		},
		prefilters: [kr],
		prefilter: function (e, t) {
			t ? R.prefilters.unshift(e) : R.prefilters.push(e);
		},
	})),
		(i.speed = function (e, t, n) {
			var r =
				e && typeof e == "object"
					? i.extend({}, e)
					: {
							complete: n || t || (typeof e == "function" && e),
							duration: e,
							easing: (n && t) || (t && typeof t != "function" && t),
						};
			return (
				i.fx.off
					? (r.duration = 0)
					: typeof r.duration != "number" &&
						(r.duration in i.fx.speeds
							? (r.duration = i.fx.speeds[r.duration])
							: (r.duration = i.fx.speeds._default)),
				(r.queue == null || r.queue === !0) && (r.queue = "fx"),
				(r.old = r.complete),
				(r.complete = function () {
					(typeof r.old == "function" && r.old.call(this), r.queue && i.dequeue(this, r.queue));
				}),
				r
			);
		}),
		i.fn.extend({
			fadeTo: function (e, t, n, r) {
				return this.filter(Ue).css("opacity", 0).show().end().animate({ opacity: t }, e, n, r);
			},
			animate: function (e, t, n, r) {
				var o = i.isEmptyObject(e),
					f = i.speed(t, n, r),
					u = function () {
						var a = R(this, i.extend({}, e), f);
						(o || x.get(this, "finish")) && a.stop(!0);
					};
				return ((u.finish = u), o || f.queue === !1 ? this.each(u) : this.queue(f.queue, u));
			},
			stop: function (e, t, n) {
				var r = function (o) {
					var f = o.stop;
					(delete o.stop, f(n));
				};
				return (
					typeof e != "string" && ((n = t), (t = e), (e = void 0)),
					t && this.queue(e || "fx", []),
					this.each(function () {
						var o = !0,
							f = e != null && e + "queueHooks",
							u = i.timers,
							a = x.get(this);
						if (f) a[f] && a[f].stop && r(a[f]);
						else for (f in a) a[f] && a[f].stop && Er.test(f) && r(a[f]);
						for (f = u.length; f--;)
							u[f].elem === this &&
								(e == null || u[f].queue === e) &&
								(u[f].anim.stop(n), (o = !1), u.splice(f, 1));
						(o || !n) && i.dequeue(this, e);
					})
				);
			},
			finish: function (e) {
				return (
					e !== !1 && (e = e || "fx"),
					this.each(function () {
						var t,
							n = x.get(this),
							r = n[e + "queue"],
							o = n[e + "queueHooks"],
							f = i.timers,
							u = r ? r.length : 0;
						for (
							n.finish = !0,
								i.queue(this, e, []),
								o && o.stop && o.stop.call(this, !0),
								t = f.length;
							t--;
						)
							f[t].elem === this && f[t].queue === e && (f[t].anim.stop(!0), f.splice(t, 1));
						for (t = 0; t < u; t++) r[t] && r[t].finish && r[t].finish.call(this);
						delete n.finish;
					})
				);
			},
		}),
		i.each(["toggle", "show", "hide"], function (e, t) {
			var n = i.fn[t];
			i.fn[t] = function (r, o, f) {
				return r == null || typeof r == "boolean"
					? n.apply(this, arguments)
					: this.animate(Ge(t, !0), r, o, f);
			};
		}),
		i.each(
			{
				slideDown: Ge("show"),
				slideUp: Ge("hide"),
				slideToggle: Ge("toggle"),
				fadeIn: { opacity: "show" },
				fadeOut: { opacity: "hide" },
				fadeToggle: { opacity: "toggle" },
			},
			function (e, t) {
				i.fn[e] = function (n, r, o) {
					return this.animate(t, n, r, o);
				};
			},
		),
		(i.timers = []),
		(i.fx.tick = function () {
			var e,
				t = 0,
				n = i.timers;
			for (pe = Date.now(); t < n.length; t++) ((e = n[t]), !e() && n[t] === e && n.splice(t--, 1));
			(n.length || i.fx.stop(), (pe = void 0));
		}),
		(i.fx.timer = function (e) {
			(i.timers.push(e), i.fx.start());
		}),
		(i.fx.start = function () {
			Ve || ((Ve = !0), lt());
		}),
		(i.fx.stop = function () {
			Ve = null;
		}),
		(i.fx.speeds = { slow: 600, fast: 200, _default: 400 }),
		(i.fn.delay = function (e, t) {
			return (
				(e = (i.fx && i.fx.speeds[e]) || e),
				(t = t || "fx"),
				this.queue(t, function (n, r) {
					var o = b.setTimeout(n, e);
					r.stop = function () {
						b.clearTimeout(o);
					};
				})
			);
		}));
	var Nr = /^(?:input|select|textarea|button)$/i,
		qr = /^(?:a|area)$/i;
	(i.fn.extend({
		prop: function (e, t) {
			return U(this, i.prop, e, t, arguments.length > 1);
		},
		removeProp: function (e) {
			return this.each(function () {
				delete this[i.propFix[e] || e];
			});
		},
	}),
		i.extend({
			prop: function (e, t, n) {
				var r,
					o,
					f = e.nodeType;
				if (!(f === 3 || f === 8 || f === 2))
					return (
						(f !== 1 || !i.isXMLDoc(e)) && ((t = i.propFix[t] || t), (o = i.propHooks[t])),
						n !== void 0
							? o && "set" in o && (r = o.set(e, n, t)) !== void 0
								? r
								: (e[t] = n)
							: o && "get" in o && (r = o.get(e, t)) !== null
								? r
								: e[t]
					);
			},
			propHooks: {
				tabIndex: {
					get: function (e) {
						var t = e.getAttribute("tabindex");
						return t
							? parseInt(t, 10)
							: Nr.test(e.nodeName) || (qr.test(e.nodeName) && e.href)
								? 0
								: -1;
					},
				},
			},
			propFix: { for: "htmlFor", class: "className" },
		}),
		E &&
			(i.propHooks.selected = {
				get: function (e) {
					var t = e.parentNode;
					return (t && t.parentNode && t.parentNode.selectedIndex, null);
				},
				set: function (e) {
					var t = e.parentNode;
					t && (t.selectedIndex, t.parentNode && t.parentNode.selectedIndex);
				},
			}),
		i.each(
			[
				"tabIndex",
				"readOnly",
				"maxLength",
				"cellSpacing",
				"cellPadding",
				"rowSpan",
				"colSpan",
				"useMap",
				"frameBorder",
				"contentEditable",
			],
			function () {
				i.propFix[this.toLowerCase()] = this;
			},
		));
	function ne(e) {
		var t = e.match(F) || [];
		return t.join(" ");
	}
	function de(e) {
		return (e.getAttribute && e.getAttribute("class")) || "";
	}
	function pt(e) {
		return Array.isArray(e) ? e : typeof e == "string" ? e.match(F) || [] : [];
	}
	(i.fn.extend({
		addClass: function (e) {
			var t, n, r, o, f;
			return typeof e == "function"
				? this.each(function (u) {
						i(this).addClass(e.call(this, u, de(this)));
					})
				: ((t = pt(e)),
					t.length
						? this.each(function () {
								if (((r = de(this)), (n = this.nodeType === 1 && " " + ne(r) + " "), n)) {
									for (o = 0; o < t.length; o++)
										n.indexOf(" " + t[o] + " ") < 0 && (n += t[o] + " ");
									((f = ne(n)), r !== f && this.setAttribute("class", f));
								}
							})
						: this);
		},
		removeClass: function (e) {
			var t, n, r, o, f;
			return typeof e == "function"
				? this.each(function (u) {
						i(this).removeClass(e.call(this, u, de(this)));
					})
				: arguments.length
					? ((t = pt(e)),
						t.length
							? this.each(function () {
									if (((r = de(this)), (n = this.nodeType === 1 && " " + ne(r) + " "), n)) {
										for (o = 0; o < t.length; o++)
											for (; n.indexOf(" " + t[o] + " ") > -1;)
												n = n.replace(" " + t[o] + " ", " ");
										((f = ne(n)), r !== f && this.setAttribute("class", f));
									}
								})
							: this)
					: this.attr("class", "");
		},
		toggleClass: function (e, t) {
			var n, r, o;
			return typeof e == "function"
				? this.each(function (f) {
						i(this).toggleClass(e.call(this, f, de(this), t), t);
					})
				: typeof t == "boolean"
					? t
						? this.addClass(e)
						: this.removeClass(e)
					: ((n = pt(e)),
						n.length
							? this.each(function () {
									for (o = i(this), r = 0; r < n.length; r++)
										o.hasClass(n[r]) ? o.removeClass(n[r]) : o.addClass(n[r]);
								})
							: this);
		},
		hasClass: function (e) {
			var t, n;
			for (t = " " + e + " ", n = 0; n < this.length; n++)
				if (this[n].nodeType === 1 && (" " + ne(de(this[n])) + " ").indexOf(t) > -1) return !0;
			return !1;
		},
	}),
		i.fn.extend({
			val: function (e) {
				var t,
					n,
					r,
					o = this[0];
				return arguments.length
					? ((r = typeof e == "function"),
						this.each(function (f) {
							var u;
							this.nodeType === 1 &&
								(r ? (u = e.call(this, f, i(this).val())) : (u = e),
								u == null
									? (u = "")
									: typeof u == "number"
										? (u += "")
										: Array.isArray(u) &&
											(u = i.map(u, function (a) {
												return a == null ? "" : a + "";
											})),
								(t = i.valHooks[this.type] || i.valHooks[this.nodeName.toLowerCase()]),
								(!t || !("set" in t) || t.set(this, u, "value") === void 0) && (this.value = u));
						}))
					: o
						? ((t = i.valHooks[o.type] || i.valHooks[o.nodeName.toLowerCase()]),
							t && "get" in t && (n = t.get(o, "value")) !== void 0 ? n : ((n = o.value), n ?? ""))
						: void 0;
			},
		}),
		i.extend({
			valHooks: {
				select: {
					get: function (e) {
						var t,
							n,
							r,
							o = e.options,
							f = e.selectedIndex,
							u = e.type === "select-one",
							a = u ? null : [],
							s = u ? f + 1 : o.length;
						for (f < 0 ? (r = s) : (r = u ? f : 0); r < s; r++)
							if (
								((n = o[r]),
								n.selected &&
									!n.disabled &&
									(!n.parentNode.disabled || !S(n.parentNode, "optgroup")))
							) {
								if (((t = i(n).val()), u)) return t;
								a.push(t);
							}
						return a;
					},
					set: function (e, t) {
						for (var n, r, o = e.options, f = i.makeArray(t), u = o.length; u--;)
							((r = o[u]), (r.selected = i.inArray(i(r).val(), f) > -1) && (n = !0));
						return (n || (e.selectedIndex = -1), f);
					},
				},
			},
		}),
		E &&
			(i.valHooks.option = {
				get: function (e) {
					var t = e.getAttribute("value");
					return t ?? ne(i.text(e));
				},
			}),
		i.each(["radio", "checkbox"], function () {
			i.valHooks[this] = {
				set: function (e, t) {
					if (Array.isArray(t)) return (e.checked = i.inArray(i(e).val(), t) > -1);
				},
			};
		}));
	var gn = /^(?:focusinfocus|focusoutblur)$/,
		yn = function (e) {
			e.stopPropagation();
		};
	(i.extend(i.event, {
		trigger: function (e, t, n, r) {
			var o,
				f,
				u,
				a,
				s,
				c,
				p,
				d,
				l,
				h = Oe.call(e, "type") ? e.type : e,
				g = Oe.call(e, "namespace") ? e.namespace.split(".") : [];
			if (
				((f = l = u = n = n || D),
				(a = [f]),
				!(n.nodeType === 3 || n.nodeType === 8) &&
					!gn.test(h + i.event.triggered) &&
					(h.indexOf(".") > -1 && ((g = h.split(".")), (h = g.shift()), g.sort()),
					(c = h.indexOf(":") < 0 && "on" + h),
					(e = e[i.expando] ? e : new i.Event(h, typeof e == "object" && e)),
					(e.isTrigger = r ? 2 : 3),
					(e.namespace = g.join(".")),
					(e.rnamespace = e.namespace
						? new RegExp("(^|\\.)" + g.join("\\.(?:.*\\.|)") + "(\\.|$)")
						: null),
					(e.result = void 0),
					e.target || (e.target = n),
					(t = t == null ? [e] : i.makeArray(t, [e])),
					(d = i.event.special[h] || {}),
					!(!r && d.trigger && d.trigger.apply(n, t) === !1)))
			) {
				if (!r && !d.noBubble && !ve(n)) {
					for (s = d.delegateType || h, gn.test(s + h) || (f = f.parentNode); f; f = f.parentNode)
						(a.push(f), (u = f));
					u === (n.ownerDocument || D) && a.push(u.defaultView || u.parentWindow || b);
				}
				for (o = 0; o < a.length && !e.isPropagationStopped(); o++)
					((f = a[o]),
						(l = f),
						(e.type = o ? s : d.bindType || h),
						(p = (x.get(f, "events") || Object.create(null))[e.type] && x.get(f, "handle")),
						p && p.apply(f, t),
						(p = c && f[c]),
						p &&
							p.apply &&
							Ce(f) &&
							((e.result = p.apply(f, t)), e.result === !1 && e.preventDefault()));
				return (
					(e.type = h),
					!r &&
						!e.isDefaultPrevented() &&
						(!d._default || d._default.apply(a.pop(), t) === !1) &&
						Ce(n) &&
						c &&
						typeof n[h] == "function" &&
						!ve(n) &&
						((u = n[c]),
						u && (n[c] = null),
						(i.event.triggered = h),
						e.isPropagationStopped() && l.addEventListener(h, yn),
						n[h](),
						e.isPropagationStopped() && l.removeEventListener(h, yn),
						(i.event.triggered = void 0),
						u && (n[c] = u)),
					e.result
				);
			}
		},
		simulate: function (e, t, n) {
			var r = i.extend(new i.Event(), n, { type: e, isSimulated: !0 });
			i.event.trigger(r, null, t);
		},
	}),
		i.fn.extend({
			trigger: function (e, t) {
				return this.each(function () {
					i.event.trigger(e, t, this);
				});
			},
			triggerHandler: function (e, t) {
				var n = this[0];
				if (n) return i.event.trigger(e, t, n, !0);
			},
		}));
	var De = b.location,
		vn = { guid: Date.now() },
		dt = /\?/;
	i.parseXML = function (e) {
		var t, n;
		if (!e || typeof e != "string") return null;
		try {
			t = new b.DOMParser().parseFromString(e, "text/xml");
		} catch {}
		return (
			(n = t && t.querySelector("parsererror")),
			(!t || n) &&
				i.error(
					"Invalid XML: " +
						(n
							? i.map(n.childNodes, function (r) {
									return r.textContent;
								}).join(`
`)
							: e),
				),
			t
		);
	};
	var Pr = /\[\]$/,
		xn = /\r?\n/g,
		Lr = /^(?:submit|button|image|reset|file)$/i,
		Hr = /^(?:input|select|textarea|keygen)/i;
	function ht(e, t, n, r) {
		var o;
		if (Array.isArray(t))
			i.each(t, function (f, u) {
				n || Pr.test(e)
					? r(e, u)
					: ht(e + "[" + (typeof u == "object" && u != null ? f : "") + "]", u, n, r);
			});
		else if (!n && ye(t) === "object") for (o in t) ht(e + "[" + o + "]", t[o], n, r);
		else r(e, t);
	}
	((i.param = function (e, t) {
		var n,
			r = [],
			o = function (f, u) {
				var a = typeof u == "function" ? u() : u;
				r[r.length] = encodeURIComponent(f) + "=" + encodeURIComponent(a ?? "");
			};
		if (e == null) return "";
		if (Array.isArray(e) || (e.jquery && !i.isPlainObject(e)))
			i.each(e, function () {
				o(this.name, this.value);
			});
		else for (n in e) ht(n, e[n], t, o);
		return r.join("&");
	}),
		i.fn.extend({
			serialize: function () {
				return i.param(this.serializeArray());
			},
			serializeArray: function () {
				return this.map(function () {
					var e = i.prop(this, "elements");
					return e ? i.makeArray(e) : Hr.test(this.nodeName) ? this : [];
				})
					.filter(function () {
						var e = this.type;
						return (
							this.name && !i(this).is(":disabled") && !Lr.test(e) && (this.checked || !Xe.test(e))
						);
					})
					.map(function (e, t) {
						var n = i(this).val();
						return n == null
							? null
							: Array.isArray(n)
								? i.map(n, function (r) {
										return {
											name: t.name,
											value: r.replace(
												xn,
												`\r
`,
											),
										};
									})
								: {
										name: t.name,
										value: n.replace(
											xn,
											`\r
`,
										),
									};
					})
					.get();
			},
		}));
	var Rr = /%20/g,
		Mr = /#.*$/,
		Ir = /([?&])_=[^&]*/,
		_r = /^(.*?):[ \t]*([^\r\n]*)$/gm,
		Fr = /^(?:about|app|app-storage|.+-extension|file|res|widget):$/,
		Wr = /^(?:GET|HEAD)$/,
		$r = /^\/\//,
		bn = {},
		gt = {},
		Tn = "*/".concat("*"),
		yt = te("a");
	yt.href = De.href;
	function mn(e) {
		return function (t, n) {
			typeof t != "string" && ((n = t), (t = "*"));
			var r,
				o,
				f = t.toLowerCase().match(F) || [];
			if (typeof n == "function")
				for (o = 0; o < f.length; o++)
					((r = f[o]),
						r[0] === "+"
							? ((r = r.slice(1) || "*"), (e[r] = e[r] || []).unshift(n))
							: (e[r] = e[r] || []).push(n));
		};
	}
	function Cn(e, t, n, r) {
		var o = {},
			f = e === gt;
		function u(a) {
			var s;
			return (
				(o[a] = !0),
				i.each(e[a] || [], function (c, p) {
					var d = p(t, n, r);
					if (typeof d == "string" && !f && !o[d]) return (t.dataTypes.unshift(d), u(d), !1);
					if (f) return !(s = d);
				}),
				s
			);
		}
		return u(t.dataTypes[0]) || (!o["*"] && u("*"));
	}
	function vt(e, t) {
		var n,
			r,
			o = i.ajaxSettings.flatOptions || {};
		for (n in t) t[n] !== void 0 && ((o[n] ? e : r || (r = {}))[n] = t[n]);
		return (r && i.extend(!0, e, r), e);
	}
	function Ur(e, t, n) {
		for (var r, o, f, u, a = e.contents, s = e.dataTypes; s.length && s[0] === "*";)
			(s.shift(), r === void 0 && (r = e.mimeType || t.getResponseHeader("Content-Type")));
		if (r) {
			for (o in a)
				if (a[o] && a[o].test(r)) {
					s.unshift(o);
					break;
				}
		}
		if (s[0] in n) f = s[0];
		else {
			for (o in n) {
				if (!s[0] || e.converters[o + " " + s[0]]) {
					f = o;
					break;
				}
				u || (u = o);
			}
			f = f || u;
		}
		if (f) return (f !== s[0] && s.unshift(f), n[f]);
	}
	function Br(e, t, n, r) {
		var o,
			f,
			u,
			a,
			s,
			c = {},
			p = e.dataTypes.slice();
		if (p[1]) for (u in e.converters) c[u.toLowerCase()] = e.converters[u];
		for (f = p.shift(); f;)
			if (
				(e.responseFields[f] && (n[e.responseFields[f]] = t),
				!s && r && e.dataFilter && (t = e.dataFilter(t, e.dataType)),
				(s = f),
				(f = p.shift()),
				f)
			) {
				if (f === "*") f = s;
				else if (s !== "*" && s !== f) {
					if (((u = c[s + " " + f] || c["* " + f]), !u)) {
						for (o in c)
							if (
								((a = o.split(" ")), a[1] === f && ((u = c[s + " " + a[0]] || c["* " + a[0]]), u))
							) {
								u === !0 ? (u = c[o]) : c[o] !== !0 && ((f = a[0]), p.unshift(a[1]));
								break;
							}
					}
					if (u !== !0)
						if (u && e.throws) t = u(t);
						else
							try {
								t = u(t);
							} catch (d) {
								return {
									state: "parsererror",
									error: u ? d : "No conversion from " + s + " to " + f,
								};
							}
				}
			}
		return { state: "success", data: t };
	}
	(i.extend({
		active: 0,
		lastModified: {},
		etag: {},
		ajaxSettings: {
			url: De.href,
			type: "GET",
			isLocal: Fr.test(De.protocol),
			global: !0,
			processData: !0,
			async: !0,
			contentType: "application/x-www-form-urlencoded; charset=UTF-8",
			accepts: {
				"*": Tn,
				text: "text/plain",
				html: "text/html",
				xml: "application/xml, text/xml",
				json: "application/json, text/javascript",
			},
			contents: { xml: /\bxml\b/, html: /\bhtml/, json: /\bjson\b/ },
			responseFields: { xml: "responseXML", text: "responseText", json: "responseJSON" },
			converters: {
				"* text": String,
				"text html": !0,
				"text json": JSON.parse,
				"text xml": i.parseXML,
			},
			flatOptions: { url: !0, context: !0 },
		},
		ajaxSetup: function (e, t) {
			return t ? vt(vt(e, i.ajaxSettings), t) : vt(i.ajaxSettings, e);
		},
		ajaxPrefilter: mn(bn),
		ajaxTransport: mn(gt),
		ajax: function (e, t) {
			(typeof e == "object" && ((t = e), (e = void 0)), (t = t || {}));
			var n,
				r,
				o,
				f,
				u,
				a,
				s,
				c,
				p,
				d,
				l = i.ajaxSetup({}, t),
				h = l.context || l,
				g = l.context && (h.nodeType || h.jquery) ? i(h) : i.event,
				y = i.Deferred(),
				v = i.Callbacks("once memory"),
				j = l.statusCode || {},
				w = {},
				M = {},
				k = "canceled",
				m = {
					readyState: 0,
					getResponseHeader: function (T) {
						var A;
						if (s) {
							if (!f)
								for (f = {}; (A = _r.exec(o));)
									f[A[1].toLowerCase() + " "] = (f[A[1].toLowerCase() + " "] || []).concat(A[2]);
							A = f[T.toLowerCase() + " "];
						}
						return A == null ? null : A.join(", ");
					},
					getAllResponseHeaders: function () {
						return s ? o : null;
					},
					setRequestHeader: function (T, A) {
						return (
							s == null && ((T = M[T.toLowerCase()] = M[T.toLowerCase()] || T), (w[T] = A)), this
						);
					},
					overrideMimeType: function (T) {
						return (s == null && (l.mimeType = T), this);
					},
					statusCode: function (T) {
						var A;
						if (T)
							if (s) m.always(T[m.status]);
							else for (A in T) j[A] = [j[A], T[A]];
						return this;
					},
					abort: function (T) {
						var A = T || k;
						return (n && n.abort(A), Ye(0, A), this);
					},
				};
			if (
				(y.promise(m),
				(l.url = ((e || l.url || De.href) + "").replace($r, De.protocol + "//")),
				(l.type = t.method || t.type || l.method || l.type),
				(l.dataTypes = (l.dataType || "*").toLowerCase().match(F) || [""]),
				l.crossDomain == null)
			) {
				a = te("a");
				try {
					((a.href = l.url),
						(a.href = a.href),
						(l.crossDomain = yt.protocol + "//" + yt.host != a.protocol + "//" + a.host));
				} catch {
					l.crossDomain = !0;
				}
			}
			if (
				(Cn(bn, l, t, m),
				l.data &&
					l.processData &&
					typeof l.data != "string" &&
					(l.data = i.param(l.data, l.traditional)),
				s)
			)
				return m;
			((c = i.event && l.global),
				c && i.active++ === 0 && i.event.trigger("ajaxStart"),
				(l.type = l.type.toUpperCase()),
				(l.hasContent = !Wr.test(l.type)),
				(r = l.url.replace(Mr, "")),
				l.hasContent
					? l.data &&
						l.processData &&
						(l.contentType || "").indexOf("application/x-www-form-urlencoded") === 0 &&
						(l.data = l.data.replace(Rr, "+"))
					: ((d = l.url.slice(r.length)),
						l.data &&
							(l.processData || typeof l.data == "string") &&
							((r += (dt.test(r) ? "&" : "?") + l.data), delete l.data),
						l.cache === !1 &&
							((r = r.replace(Ir, "$1")), (d = (dt.test(r) ? "&" : "?") + "_=" + vn.guid++ + d)),
						(l.url = r + d)),
				l.ifModified &&
					(i.lastModified[r] && m.setRequestHeader("If-Modified-Since", i.lastModified[r]),
					i.etag[r] && m.setRequestHeader("If-None-Match", i.etag[r])),
				((l.data && l.hasContent && l.contentType !== !1) || t.contentType) &&
					m.setRequestHeader("Content-Type", l.contentType),
				m.setRequestHeader(
					"Accept",
					l.dataTypes[0] && l.accepts[l.dataTypes[0]]
						? l.accepts[l.dataTypes[0]] + (l.dataTypes[0] !== "*" ? ", " + Tn + "; q=0.01" : "")
						: l.accepts["*"],
				));
			for (p in l.headers) m.setRequestHeader(p, l.headers[p]);
			if (l.beforeSend && (l.beforeSend.call(h, m, l) === !1 || s)) return m.abort();
			if (
				((k = "abort"),
				v.add(l.complete),
				m.done(l.success),
				m.fail(l.error),
				(n = Cn(gt, l, t, m)),
				!n)
			)
				Ye(-1, "No Transport");
			else {
				if (((m.readyState = 1), c && g.trigger("ajaxSend", [m, l]), s)) return m;
				l.async &&
					l.timeout > 0 &&
					(u = b.setTimeout(function () {
						m.abort("timeout");
					}, l.timeout));
				try {
					((s = !1), n.send(w, Ye));
				} catch (T) {
					if (s) throw T;
					Ye(-1, T);
				}
			}
			function Ye(T, A, bt, jn) {
				var J, Tt, Ae, he, ge, I, Dn;
				(typeof T == "object" &&
					((A = T.statusText),
					(bt = T.responses),
					(jn = T.headers),
					(Dn = T.responseURL),
					(T = T.status)),
					(I = A),
					!s &&
						((s = !0),
						u && b.clearTimeout(u),
						(n = void 0),
						(o = jn || ""),
						(m.readyState = T > 0 ? 4 : 0),
						(J = (T >= 200 && T < 300) || T === 304),
						bt && (he = Ur(l, m, bt)),
						!J &&
							i.inArray("script", l.dataTypes) > -1 &&
							i.inArray("json", l.dataTypes) < 0 &&
							(l.converters["text script"] = function () {}),
						(he = Br(l, he, m, J)),
						J
							? (l.ifModified &&
									((ge = m.getResponseHeader("Last-Modified")),
									ge && (i.lastModified[r] = ge),
									(ge = m.getResponseHeader("etag")),
									ge && (i.etag[r] = ge)),
								T === 204 || l.type === "HEAD"
									? (I = "nocontent")
									: T === 304
										? (I = "notmodified")
										: ((I = he.state), (Tt = he.data), (Ae = he.error), (J = !Ae)))
							: ((Ae = I), (T || !I) && ((I = "error"), T < 0 && (T = 0))),
						(m.status = T),
						(m.statusText = (A || I) + ""),
						(m.responseURL = Dn),
						J ? y.resolveWith(h, [Tt, I, m]) : y.rejectWith(h, [m, I, Ae]),
						m.statusCode(j),
						(j = void 0),
						c && g.trigger(J ? "ajaxSuccess" : "ajaxError", [m, l, J ? Tt : Ae]),
						v.fireWith(h, [m, I]),
						c && (g.trigger("ajaxComplete", [m, l]), --i.active || i.event.trigger("ajaxStop"))));
			}
			return m;
		},
		getJSON: function (e, t, n) {
			return i.get(e, t, n, "json");
		},
		getScript: function (e, t) {
			return i.get(e, void 0, t, "script");
		},
	}),
		i.each(["get", "post"], function (e, t) {
			i[t] = function (n, r, o, f) {
				return (
					(typeof r == "function" || r === null) && ((f = f || o), (o = r), (r = void 0)),
					i.ajax(
						i.extend(
							{ url: n, type: t, dataType: f, data: r, success: o },
							i.isPlainObject(n) && n,
						),
					)
				);
			};
		}),
		i.ajaxPrefilter(function (e) {
			var t;
			for (t in e.headers)
				t.toLowerCase() === "content-type" && (e.contentType = e.headers[t] || "");
		}),
		(i._evalUrl = function (e, t, n) {
			return i.ajax({
				url: e,
				type: "GET",
				dataType: "script",
				cache: !0,
				async: !1,
				global: !1,
				scriptAttrs: t.crossOrigin ? { crossOrigin: t.crossOrigin } : void 0,
				converters: { "text script": function () {} },
				dataFilter: function (r) {
					i.globalEval(r, t, n);
				},
			});
		}),
		i.fn.extend({
			wrapAll: function (e) {
				var t;
				return (
					this[0] &&
						(typeof e == "function" && (e = e.call(this[0])),
						(t = i(e, this[0].ownerDocument).eq(0).clone(!0)),
						this[0].parentNode && t.insertBefore(this[0]),
						t
							.map(function () {
								for (var n = this; n.firstElementChild;) n = n.firstElementChild;
								return n;
							})
							.append(this)),
					this
				);
			},
			wrapInner: function (e) {
				return typeof e == "function"
					? this.each(function (t) {
							i(this).wrapInner(e.call(this, t));
						})
					: this.each(function () {
							var t = i(this),
								n = t.contents();
							n.length ? n.wrapAll(e) : t.append(e);
						});
			},
			wrap: function (e) {
				var t = typeof e == "function";
				return this.each(function (n) {
					i(this).wrapAll(t ? e.call(this, n) : e);
				});
			},
			unwrap: function (e) {
				return (
					this.parent(e)
						.not("body")
						.each(function () {
							i(this).replaceWith(this.childNodes);
						}),
					this
				);
			},
		}),
		(i.expr.pseudos.hidden = function (e) {
			return !i.expr.pseudos.visible(e);
		}),
		(i.expr.pseudos.visible = function (e) {
			return !!(e.offsetWidth || e.offsetHeight || e.getClientRects().length);
		}),
		(i.ajaxSettings.xhr = function () {
			return new b.XMLHttpRequest();
		}));
	var Xr = { 0: 200 };
	i.ajaxTransport(function (e) {
		var t;
		return {
			send: function (n, r) {
				var o,
					f = e.xhr();
				if ((f.open(e.type, e.url, e.async, e.username, e.password), e.xhrFields))
					for (o in e.xhrFields) f[o] = e.xhrFields[o];
				(e.mimeType && f.overrideMimeType && f.overrideMimeType(e.mimeType),
					!e.crossDomain && !n["X-Requested-With"] && (n["X-Requested-With"] = "XMLHttpRequest"));
				for (o in n) f.setRequestHeader(o, n[o]);
				((t = function (u) {
					return function () {
						t &&
							((t = f.onload = f.onerror = f.onabort = f.ontimeout = null),
							u === "abort"
								? f.abort()
								: r(
										u === "error"
											? { status: f.status, statusText: f.statusText, responseURL: f.responseURL }
											: {
													status: Xr[f.status] || f.status,
													statusText: f.statusText,
													responses:
														(f.responseType || "text") === "text"
															? { text: f.responseText }
															: { binary: f.response },
													headers: f.getAllResponseHeaders(),
													responseURL: f.responseURL,
												},
									));
					};
				}),
					(f.onload = t()),
					(f.onabort = f.onerror = f.ontimeout = t("error")),
					(t = t("abort")));
				try {
					f.send((e.hasContent && e.data) || null);
				} catch (u) {
					if (t) throw u;
				}
			},
			abort: function () {
				t && t();
			},
		};
	});
	function Sn(e) {
		return (
			e.scriptAttrs ||
			(!e.headers && (e.crossDomain || (e.async && i.inArray("json", e.dataTypes) < 0)))
		);
	}
	(i.ajaxSetup({
		accepts: {
			script:
				"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript",
		},
		converters: {
			"text script": function (e) {
				return (i.globalEval(e), e);
			},
		},
	}),
		i.ajaxPrefilter("script", function (e) {
			(e.cache === void 0 && (e.cache = !1), Sn(e) && (e.type = "GET"));
		}),
		i.ajaxTransport("script", function (e) {
			if (Sn(e)) {
				var t, n;
				return {
					send: function (r, o) {
						((t = i("<script>")
							.attr(e.scriptAttrs || {})
							.prop({ charset: e.scriptCharset, src: e.url })
							.on(
								"load error",
								(n = function (f) {
									(t.remove(), (n = null), f && o(f.type === "error" ? 404 : 200, f.type));
								}),
							)),
							D.head.appendChild(t[0]));
					},
					abort: function () {
						n && n();
					},
				};
			}
		}));
	var wn = [],
		xt = /(=)\?(?=&|$)|\?\?/;
	(i.ajaxSetup({
		jsonp: "callback",
		jsonpCallback: function () {
			var e = wn.pop() || i.expando + "_" + vn.guid++;
			return ((this[e] = !0), e);
		},
	}),
		i.ajaxPrefilter("jsonp", function (e, t, n) {
			var r,
				o,
				f,
				u =
					e.jsonp !== !1 &&
					(xt.test(e.url)
						? "url"
						: typeof e.data == "string" &&
							(e.contentType || "").indexOf("application/x-www-form-urlencoded") === 0 &&
							xt.test(e.data) &&
							"data");
			return (
				(r = e.jsonpCallback =
					typeof e.jsonpCallback == "function" ? e.jsonpCallback() : e.jsonpCallback),
				u
					? (e[u] = e[u].replace(xt, "$1" + r))
					: e.jsonp !== !1 && (e.url += (dt.test(e.url) ? "&" : "?") + e.jsonp + "=" + r),
				(e.converters["script json"] = function () {
					return (f || i.error(r + " was not called"), f[0]);
				}),
				(e.dataTypes[0] = "json"),
				(o = b[r]),
				(b[r] = function () {
					f = arguments;
				}),
				n.always(function () {
					(o === void 0 ? i(b).removeProp(r) : (b[r] = o),
						e[r] && ((e.jsonpCallback = t.jsonpCallback), wn.push(r)),
						f && typeof o == "function" && o(f[0]),
						(f = o = void 0));
				}),
				"script"
			);
		}),
		i.ajaxPrefilter(function (e, t) {
			(typeof e.data != "string" &&
				!i.isPlainObject(e.data) &&
				!Array.isArray(e.data) &&
				!("processData" in t) &&
				(e.processData = !1),
				e.data instanceof b.FormData && (e.contentType = !1));
		}),
		(i.parseHTML = function (e, t, n) {
			if (typeof e != "string" && !$t(e + "")) return [];
			typeof t == "boolean" && ((n = t), (t = !1));
			var r, o;
			return (
				t || (t = new b.DOMParser().parseFromString("", "text/html")),
				(r = Wt.exec(e)),
				(o = !n && []),
				r
					? [t.createElement(r[1])]
					: ((r = Jt([e], t, o)), o && o.length && i(o).remove(), i.merge([], r.childNodes))
			);
		}),
		(i.fn.load = function (e, t, n) {
			var r,
				o,
				f,
				u = this,
				a = e.indexOf(" ");
			return (
				a > -1 && ((r = ne(e.slice(a))), (e = e.slice(0, a))),
				typeof t == "function"
					? ((n = t), (t = void 0))
					: t && typeof t == "object" && (o = "POST"),
				u.length > 0 &&
					i
						.ajax({ url: e, type: o || "GET", dataType: "html", data: t })
						.done(function (s) {
							((f = arguments), u.html(r ? i("<div>").append(i.parseHTML(s)).find(r) : s));
						})
						.always(
							n &&
								function (s, c) {
									u.each(function () {
										n.apply(this, f || [s.responseText, c, s]);
									});
								},
						),
				this
			);
		}),
		(i.expr.pseudos.animated = function (e) {
			return i.grep(i.timers, function (t) {
				return e === t.elem;
			}).length;
		}),
		(i.offset = {
			setOffset: function (e, t, n) {
				var r,
					o,
					f,
					u,
					a,
					s,
					c,
					p = i.css(e, "position"),
					d = i(e),
					l = {};
				(p === "static" && (e.style.position = "relative"),
					(a = d.offset()),
					(f = i.css(e, "top")),
					(s = i.css(e, "left")),
					(c = (p === "absolute" || p === "fixed") && (f + s).indexOf("auto") > -1),
					c
						? ((r = d.position()), (u = r.top), (o = r.left))
						: ((u = parseFloat(f) || 0), (o = parseFloat(s) || 0)),
					typeof t == "function" && (t = t.call(e, n, i.extend({}, a))),
					t.top != null && (l.top = t.top - a.top + u),
					t.left != null && (l.left = t.left - a.left + o),
					"using" in t ? t.using.call(e, l) : d.css(l));
			},
		}),
		i.fn.extend({
			offset: function (e) {
				if (arguments.length)
					return e === void 0
						? this
						: this.each(function (o) {
								i.offset.setOffset(this, e, o);
							});
				var t,
					n,
					r = this[0];
				if (r)
					return r.getClientRects().length
						? ((t = r.getBoundingClientRect()),
							(n = r.ownerDocument.defaultView),
							{ top: t.top + n.pageYOffset, left: t.left + n.pageXOffset })
						: { top: 0, left: 0 };
			},
			position: function () {
				if (this[0]) {
					var e,
						t,
						n,
						r = this[0],
						o = { top: 0, left: 0 };
					if (i.css(r, "position") === "fixed") t = r.getBoundingClientRect();
					else {
						for (
							t = this.offset(), n = r.ownerDocument, e = r.offsetParent || n.documentElement;
							e && e !== n.documentElement && i.css(e, "position") === "static";
						)
							e = e.offsetParent || n.documentElement;
						e &&
							e !== r &&
							e.nodeType === 1 &&
							i.css(e, "position") !== "static" &&
							((o = i(e).offset()),
							(o.top += i.css(e, "borderTopWidth", !0)),
							(o.left += i.css(e, "borderLeftWidth", !0)));
					}
					return {
						top: t.top - o.top - i.css(r, "marginTop", !0),
						left: t.left - o.left - i.css(r, "marginLeft", !0),
					};
				}
			},
			offsetParent: function () {
				return this.map(function () {
					for (var e = this.offsetParent; e && i.css(e, "position") === "static";)
						e = e.offsetParent;
					return e || Q;
				});
			},
		}),
		i.each({ scrollLeft: "pageXOffset", scrollTop: "pageYOffset" }, function (e, t) {
			var n = t === "pageYOffset";
			i.fn[e] = function (r) {
				return U(
					this,
					function (o, f, u) {
						var a;
						if ((ve(o) ? (a = o) : o.nodeType === 9 && (a = o.defaultView), u === void 0))
							return a ? a[t] : o[f];
						a ? a.scrollTo(n ? a.pageXOffset : u, n ? u : a.pageYOffset) : (o[f] = u);
					},
					e,
					r,
					arguments.length,
				);
			};
		}),
		i.each({ Height: "height", Width: "width" }, function (e, t) {
			i.each({ padding: "inner" + e, content: t, "": "outer" + e }, function (n, r) {
				i.fn[r] = function (o, f) {
					var u = arguments.length && (n || typeof o != "boolean"),
						a = n || (o === !0 || f === !0 ? "margin" : "border");
					return U(
						this,
						function (s, c, p) {
							var d;
							return ve(s)
								? r.indexOf("outer") === 0
									? s["inner" + e]
									: s.document.documentElement["client" + e]
								: s.nodeType === 9
									? ((d = s.documentElement),
										Math.max(
											s.body["scroll" + e],
											d["scroll" + e],
											s.body["offset" + e],
											d["offset" + e],
											d["client" + e],
										))
									: p === void 0
										? i.css(s, c, a)
										: i.style(s, c, p, a);
						},
						t,
						u ? o : void 0,
						u,
					);
				};
			});
		}),
		i.each(
			["ajaxStart", "ajaxStop", "ajaxComplete", "ajaxError", "ajaxSuccess", "ajaxSend"],
			function (e, t) {
				i.fn[t] = function (n) {
					return this.on(t, n);
				};
			},
		),
		i.fn.extend({
			bind: function (e, t, n) {
				return this.on(e, null, t, n);
			},
			unbind: function (e, t) {
				return this.off(e, null, t);
			},
			delegate: function (e, t, n, r) {
				return this.on(t, e, n, r);
			},
			undelegate: function (e, t, n) {
				return arguments.length === 1 ? this.off(e, "**") : this.off(t, e || "**", n);
			},
			hover: function (e, t) {
				return this.on("mouseenter", e).on("mouseleave", t || e);
			},
		}),
		i.each(
			"blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(
				" ",
			),
			function (e, t) {
				i.fn[t] = function (n, r) {
					return arguments.length > 0 ? this.on(t, null, n, r) : this.trigger(t);
				};
			},
		),
		(i.proxy = function (e, t) {
			var n, r, o;
			if ((typeof t == "string" && ((n = e[t]), (t = e), (e = n)), typeof e == "function"))
				return (
					(r = $.call(arguments, 2)),
					(o = function () {
						return e.apply(t || this, r.concat($.call(arguments)));
					}),
					(o.guid = e.guid = e.guid || i.guid++),
					o
				);
		}),
		(i.holdReady = function (e) {
			e ? i.readyWait++ : i.ready(!0);
		}),
		(i.expr[":"] = i.expr.filters = i.expr.pseudos),
		typeof define == "function" &&
			define.amd &&
			define("jquery", [], function () {
				return i;
			}));
	var zr = b.jQuery,
		Qr = b.$;
	return (
		(i.noConflict = function (e) {
			return (b.$ === i && (b.$ = Qr), e && b.jQuery === i && (b.jQuery = zr), i);
		}),
		typeof Ee > "u" && (b.jQuery = b.$ = i),
		i
	);
});
/** @line 13 */
(function e(t) {
	for (
		var n,
			r,
			i,
			o = t.length,
			u = w.expr.relative[t[0].type],
			c = u || w.expr.relative[" "],
			l = +!!u,
			f = eA(
				function (e) {
					return e === n;
				},
				c,
				!0,
			),
			p = eA(
				function (e) {
					return a.call(n, e) > -1;
				},
				c,
				!0,
			),
			d = [
				function (e, t, r) {
					var i = (!u && (r || t != eo)) || ((n = t).nodeType ? f(e, t, r) : p(e, t, r));
					return ((n = null), i);
				},
			];
		l < o;
		l++
	)
		if ((r = w.expr.relative[t[l].type])) d = [eA(eE(d), r)];
		else {
			if ((r = w.expr.filter[t[l].type].apply(null, t[l].matches))[w.expando]) {
				for (i = ++l; i < o && !w.expr.relative[t[i].type]; i++);
				return (function e(t, n, r, i, o, u) {
					return (
						i && !i[w.expando] && (i = e(i)),
						o && !o[w.expando] && (o = e(o, u)),
						eC(function (e, u, c, l) {
							var f,
								p,
								d,
								h,
								g = [],
								v = [],
								y = u.length,
								m =
									e ||
									(function (e, t, n) {
										for (var r = 0, i = t.length; r < i; r++) ew(e, t[r], n);
										return n;
									})(n || "*", c.nodeType ? [c] : c, []),
								x = t && (e || !n) ? eq(m, g, t, c, l) : m;
							if ((r ? r(x, (h = o || (e ? t : y || i) ? [] : u), c, l) : (h = x), i))
								for (f = eq(h, v), i(f, [], c, l), p = f.length; p--;)
									(d = f[p]) && (h[v[p]] = !(x[v[p]] = d));
							if (e) {
								if (o || t) {
									if (o) {
										for (f = [], p = h.length; p--;) (d = h[p]) && f.push((x[p] = d));
										o(null, (h = []), f, l);
									}
									for (p = h.length; p--;)
										(d = h[p]) && (f = o ? a.call(e, d) : g[p]) > -1 && (e[f] = !(u[f] = d));
								}
							} else
								((h = eq(h === u ? h.splice(y, h.length) : h)),
									o ? o(null, u, h, l) : s.apply(u, h));
						})
					);
				})(
					l > 1 && eE(d),
					l > 1 &&
						Q(t.slice(0, l - 1).concat({ value: " " === t[l - 2].type ? "*" : "" })).replace(
							E,
							"$1",
						),
					r,
					l < i && e(t.slice(l, i)),
					i < o && e((t = t.slice(i))),
					i < o && Q(t),
				);
			}
			d.push(r);
		}
	return eE(d);
});
/** @line 13 */
(function e(t, n, r, i, o, u) {
	return (
		i && !i[w.expando] && (i = e(i)),
		o && !o[w.expando] && (o = e(o, u)),
		eC(function (e, u, c, l) {
			var f,
				p,
				d,
				h,
				g = [],
				v = [],
				y = u.length,
				m =
					e ||
					(function (e, t, n) {
						for (var r = 0, i = t.length; r < i; r++) ew(e, t[r], n);
						return n;
					})(n || "*", c.nodeType ? [c] : c, []),
				x = t && (e || !n) ? eq(m, g, t, c, l) : m;
			if ((r ? r(x, (h = o || (e ? t : y || i) ? [] : u), c, l) : (h = x), i))
				for (f = eq(h, v), i(f, [], c, l), p = f.length; p--;)
					(d = f[p]) && (h[v[p]] = !(x[v[p]] = d));
			if (e) {
				if (o || t) {
					if (o) {
						for (f = [], p = h.length; p--;) (d = h[p]) && f.push((x[p] = d));
						o(null, (h = []), f, l);
					}
					for (p = h.length; p--;)
						(d = h[p]) && (f = o ? a.call(e, d) : g[p]) > -1 && (e[f] = !(u[f] = d));
				}
			} else ((h = eq(h === u ? h.splice(y, h.length) : h)), o ? o(null, u, h, l) : s.apply(u, h));
		})
	);
});
/** @line 13 */
(function (e) {
	var t,
		n = e.ownerDocument,
		r = e.nodeName,
		i = ts[r];
	return (
		i ||
			((t = n.body.appendChild(n.createElement(r))),
			(i = w.css(t, "display")),
			t.parentNode.removeChild(t),
			"none" === i && (i = "block"),
			(ts[r] = i)),
		i
	);
});
/** @line 13 */
(function (e) {
	for (var t = e[0].toUpperCase() + e.slice(1), n = tH.length; n--;)
		if ((e = tH[n] + t) in tP) return e;
});
/** @line 13 */
(function (e, t, n) {
	var r,
		i,
		o = {};
	for (i in t) ((o[i] = e.style[i]), (e.style[i] = t[i]));
	for (i in ((r = n.call(e)), t)) e.style[i] = o[i];
	return r;
});
/** @line 13 */
(function (e, t) {
	var n, r, i, o, s;
	for (n in e)
		if (
			((i = t[(r = to(n))]),
			Array.isArray((o = e[n])) && ((i = o[1]), (o = e[n] = o[0])),
			n !== r && ((e[r] = o), delete e[n]),
			(s = w.cssHooks[r]) && "expand" in s)
		)
			for (n in ((o = s.expand(o)), delete e[r], o)) n in e || ((e[n] = o[n]), (t[n] = i));
		else t[r] = i;
});
/** @line 13 */
(function t() {
	tG &&
		(!1 === y.hidden && e.requestAnimationFrame ? e.requestAnimationFrame(t) : e.setTimeout(t, 13),
		w.fx.tick());
});
/** @line 13 */
(function e(t, n, r, i) {
	var o;
	if (Array.isArray(n))
		w.each(n, function (n, o) {
			r || nt.test(t)
				? i(t, o)
				: e(t + "[" + ("object" == typeof o && null != o ? n : "") + "]", o, r, i);
		});
	else if (r || "object" !== h(n)) i(t, n);
	else for (o in n) e(t + "[" + o + "]", n[o], r, i);
});
/** @line 13 */
(function (e, t, n) {
	for (var r, i, o, s, a = e.contents, u = e.dataTypes; u.length && "*" === u[0];)
		(u.shift(), void 0 === r && (r = e.mimeType || t.getResponseHeader("Content-Type")));
	if (r) {
		for (i in a)
			if (a[i] && a[i].test(r)) {
				u.unshift(i);
				break;
			}
	}
	if (u[0] in n) o = u[0];
	else {
		for (i in n) {
			if (!u[0] || e.converters[i + " " + u[0]]) {
				o = i;
				break;
			}
			s || (s = i);
		}
		o = o || s;
	}
	if (o) return (o !== u[0] && u.unshift(o), n[o]);
});
/** @line 13 */
(function (e, t, n, r) {
	var i,
		o,
		s,
		a,
		u,
		c = {},
		l = e.dataTypes.slice();
	if (l[1]) for (s in e.converters) c[s.toLowerCase()] = e.converters[s];
	for (o = l.shift(); o;)
		if (
			(e.responseFields[o] && (n[e.responseFields[o]] = t),
			!u && r && e.dataFilter && (t = e.dataFilter(t, e.dataType)),
			(u = o),
			(o = l.shift()))
		) {
			if ("*" === o) o = u;
			else if ("*" !== u && u !== o) {
				if (!(s = c[u + " " + o] || c["* " + o])) {
					for (i in c)
						if ((a = i.split(" "))[1] === o && (s = c[u + " " + a[0]] || c["* " + a[0]])) {
							!0 === s ? (s = c[i]) : !0 !== c[i] && ((o = a[0]), l.unshift(a[1]));
							break;
						}
				}
				if (!0 !== s)
					if (s && e.throws) t = s(t);
					else
						try {
							t = s(t);
						} catch (e) {
							return {
								state: "parsererror",
								error: s ? e : "No conversion from " + u + " to " + o,
							};
						}
			}
		}
	return { state: "success", data: t };
});
/** @line 51 */
(function toType(obj) {
	if (obj == null) {
		return obj + "";
	}
	return typeof obj === "object" ? class2type[toString.call(obj)] || "object" : typeof obj;
});
/** @line 51 */
(function ye(e) {
	return e == null ? e + "" : typeof e == "object" ? ke[wt.call(e)] || "object" : typeof e;
});
/** @line 51 */
(function h(e) {
	return null == e ? e + "" : "object" == typeof e ? u[c.call(e)] || "object" : typeof e;
});
/** @line 65 */
(function isArrayLike(obj) {
	var length = !!obj && obj.length,
		type = toType(obj);
	if (typeof obj === "function" || isWindow(obj)) {
		return false;
	}
	return (
		type === "array" ||
		length === 0 ||
		(typeof length === "number" && length > 0 && length - 1 in obj)
	);
});
/** @line 65 */
(function qe(e) {
	var t = !!e && e.length,
		n = ye(e);
	return typeof e == "function" || ve(e)
		? !1
		: n === "array" || t === 0 || (typeof t == "number" && t > 0 && t - 1 in e);
});
/** @line 65 */
(function v(e) {
	var t = !!e && e.length,
		n = h(e);
	return (
		!("function" == typeof e || g(e)) &&
		("array" === n || 0 === t || ("number" == typeof t && t > 0 && t - 1 in e))
	);
});
/** @line 87 */
(function DOMEval(code, node, doc) {
	doc = doc || document$1;
	var i2,
		script = doc.createElement("script");
	script.text = code;
	for (i2 in preservedScriptAttributes) {
		if (node && node[i2]) {
			script[i2] = node[i2];
		}
	}
	if (doc.head.appendChild(script).parentNode) {
		script.parentNode.removeChild(script);
	}
});
/** @line 87 */
(function Dt(e, t, n) {
	n = n || D;
	var r,
		o = n.createElement("script");
	o.text = e;
	for (r in kn) t && t[r] && (o[r] = t[r]);
	n.head.appendChild(o).parentNode && o.parentNode.removeChild(o);
});
/** @line 87 */
(function x(e, t, n) {
	var r,
		i = (n = n || y).createElement("script");
	for (r in ((i.text = e), m)) t && t[r] && (i[r] = t[r]);
	n.head.appendChild(i).parentNode && i.parentNode.removeChild(i);
});
/** @line 133 */
(function (num) {
	if (num == null) {
		return slice.call(this);
	}
	return num < 0 ? this[num + this.length] : this[num];
});
/** @line 193 */
(function (i2) {
	var len = this.length,
		j = +i2 + (i2 < 0 ? len : 0);
	return this.pushStack(j >= 0 && j < len ? [this[j]] : []);
});
/** @line 204 */
(function () {
	var options,
		name,
		src,
		copy,
		copyIsArray,
		clone,
		target = arguments[0] || {},
		i2 = 1,
		length = arguments.length,
		deep = false;
	if (typeof target === "boolean") {
		deep = target;
		target = arguments[i2] || {};
		i2++;
	}
	if (typeof target !== "object" && typeof target !== "function") {
		target = {};
	}
	if (i2 === length) {
		target = this;
		i2--;
	}
	for (; i2 < length; i2++) {
		if ((options = arguments[i2]) != null) {
			for (name in options) {
				copy = options[name];
				if (name === "__proto__" || target === copy) {
					continue;
				}
				if (deep && copy && (jQuery2.isPlainObject(copy) || (copyIsArray = Array.isArray(copy)))) {
					src = target[name];
					if (copyIsArray && !Array.isArray(src)) {
						clone = [];
					} else if (!copyIsArray && !jQuery2.isPlainObject(src)) {
						clone = {};
					} else {
						clone = src;
					}
					copyIsArray = false;
					target[name] = jQuery2.extend(deep, clone, copy);
				} else if (copy !== void 0) {
					target[name] = copy;
				}
			}
		}
	}
	return target;
});
/** @line 204 */
(function () {
	var e,
		t,
		n,
		r,
		o,
		f,
		u = arguments[0] || {},
		a = 1,
		s = arguments.length,
		c = !1;
	for (
		typeof u == "boolean" && ((c = u), (u = arguments[a] || {}), a++),
			typeof u != "object" && typeof u != "function" && (u = {}),
			a === s && ((u = this), a--);
		a < s;
		a++
	)
		if ((e = arguments[a]) != null)
			for (t in e)
				((r = e[t]),
					!(t === "__proto__" || u === r) &&
						(c && r && (i.isPlainObject(r) || (o = Array.isArray(r)))
							? ((n = u[t]),
								o && !Array.isArray(n) ? (f = []) : !o && !i.isPlainObject(n) ? (f = {}) : (f = n),
								(o = !1),
								(u[t] = i.extend(c, f, r)))
							: r !== void 0 && (u[t] = r)));
	return u;
});
/** @line 204 */
(function () {
	var e,
		t,
		n,
		r,
		i,
		o,
		s = arguments[0] || {},
		a = 1,
		u = arguments.length,
		c = !1;
	for (
		"boolean" == typeof s && ((c = s), (s = arguments[a] || {}), a++),
			"object" != typeof s && "function" != typeof s && (s = {}),
			a === u && ((s = this), a--);
		a < u;
		a++
	)
		if (null != (e = arguments[a]))
			for (t in e)
				((r = e[t]),
					"__proto__" !== t &&
						s !== r &&
						(c && r && (w.isPlainObject(r) || (i = Array.isArray(r)))
							? ((n = s[t]),
								(o = i && !Array.isArray(n) ? [] : i || w.isPlainObject(n) ? n : {}),
								(i = !1),
								(s[t] = w.extend(c, o, r)))
							: void 0 !== r && (s[t] = r)));
	return s;
});
/** @line 290 */
(function (obj) {
	var proto, Ctor;
	if (!obj || toString.call(obj) !== "[object Object]") {
		return false;
	}
	proto = getProto(obj);
	if (!proto) {
		return true;
	}
	Ctor = hasOwn.call(proto, "constructor") && proto.constructor;
	return typeof Ctor === "function" && fnToString.call(Ctor) === ObjectFunctionString;
});
/** @line 290 */
(function (e) {
	var t, n;
	return !e || wt.call(e) !== "[object Object]"
		? !1
		: ((t = Ct(e)),
			t
				? ((n = Oe.call(t, "constructor") && t.constructor),
					typeof n == "function" && jt.call(n) === En)
				: !0);
});
/** @line 290 */
(function (e) {
	var t, n;
	return (
		!!e &&
		"[object Object]" === c.call(e) &&
		(!(t = r(e)) ||
			("function" == typeof (n = l.call(t, "constructor") && t.constructor) && f.call(n) === p))
	);
});
/** @line 326 */
(function (obj, callback) {
	var length,
		i2 = 0;
	if (isArrayLike(obj)) {
		length = obj.length;
		for (; i2 < length; i2++) {
			if (callback.call(obj[i2], i2, obj[i2]) === false) {
				break;
			}
		}
	} else {
		for (i2 in obj) {
			if (callback.call(obj[i2], i2, obj[i2]) === false) {
				break;
			}
		}
	}
	return obj;
});
/** @line 326 */
(function (e, t) {
	var n,
		r = 0;
	if (qe(e)) for (n = e.length; r < n && t.call(e[r], r, e[r]) !== !1; r++);
	else for (r in e) if (t.call(e[r], r, e[r]) === !1) break;
	return e;
});
/** @line 326 */
(function (e, t) {
	var n,
		r = 0;
	if (v(e)) for (n = e.length; r < n && !1 !== t.call(e[r], r, e[r]); r++);
	else for (r in e) if (!1 === t.call(e[r], r, e[r])) break;
	return e;
});
/** @line 349 */
(function (elem) {
	var i2,
		node,
		ret = "",
		nodeType = elem.nodeType;
	if (!nodeType) {
		for (i2 = 0; i2 < elem.length; i2++) {
			node = elem[i2];
			ret += jQuery2.text(node);
		}
	}
	if (nodeType === 1 || nodeType === 11) {
		return elem.textContent;
	}
	if (nodeType === 9) {
		return elem.documentElement.textContent;
	}
	if (nodeType === 3 || nodeType === 4) {
		return elem.nodeValue;
	}
	return ret;
});
/** @line 349 */
(function (e) {
	var t,
		n,
		r = "",
		o = e.nodeType;
	if (!o) for (t = 0; t < e.length; t++) ((n = e[t]), (r += i.text(n)));
	return o === 1 || o === 11
		? e.textContent
		: o === 9
			? e.documentElement.textContent
			: o === 3 || o === 4
				? e.nodeValue
				: r;
});
/** @line 349 */
(function (e) {
	var t,
		n,
		r = "",
		i = e.nodeType;
	if (!i) for (t = 0; t < e.length; t++) ((n = e[t]), (r += w.text(n)));
	return 1 === i || 11 === i
		? e.textContent
		: 9 === i
			? e.documentElement.textContent
			: 3 === i || 4 === i
				? e.nodeValue
				: r;
});
/** @line 381 */
(function (arr2, results) {
	var ret = results || [];
	if (arr2 != null) {
		if (isArrayLike(Object(arr2))) {
			jQuery2.merge(ret, typeof arr2 === "string" ? [arr2] : arr2);
		} else {
			push.call(ret, arr2);
		}
	}
	return ret;
});
/** @line 381 */
(function (e, t) {
	var n = t || [];
	return (
		e != null && (qe(Object(e)) ? i.merge(n, typeof e == "string" ? [e] : e) : _.call(n, e)), n
	);
});
/** @line 381 */
(function (e, t) {
	var n = t || [];
	return (
		null != e && (v(Object(e)) ? w.merge(n, "string" == typeof e ? [e] : e) : s.call(n, e)), n
	);
});
/** @line 402 */
(function (elem) {
	var namespace = elem && elem.namespaceURI,
		docElem = elem && (elem.ownerDocument || elem).documentElement;
	return !rhtmlSuffix.test(namespace || (docElem && docElem.nodeName) || "HTML");
});
/** @line 412 */
(function (a, b) {
	var bup = b && b.parentNode;
	return (
		a === bup ||
		!!(
			bup &&
			bup.nodeType === 1 && // Support: IE 9 - 11+
			// IE doesn't have `contains` on SVG.
			(a.contains
				? a.contains(bup)
				: a.compareDocumentPosition && a.compareDocumentPosition(bup) & 16)
		)
	);
});
/** @line 412 */
(function (e, t) {
	var n = t && t.parentNode;
	return (
		e === n ||
		!!(
			n &&
			1 === n.nodeType &&
			(e.contains ? e.contains(n) : e.compareDocumentPosition && 16 & e.compareDocumentPosition(n))
		)
	);
});
/** @line 425 */
(function (first, second) {
	var len = +second.length,
		j = 0,
		i2 = first.length;
	for (; j < len; j++) {
		first[i2++] = second[j];
	}
	first.length = i2;
	return first;
});
/** @line 425 */
(function (e, t) {
	for (var n = +t.length, r = 0, o = e.length; r < n; r++) e[o++] = t[r];
	return ((e.length = o), e);
});
/** @line 439 */
(function (elems, callback, invert) {
	var callbackInverse,
		matches2 = [],
		i2 = 0,
		length = elems.length,
		callbackExpect = !invert;
	for (; i2 < length; i2++) {
		callbackInverse = !callback(elems[i2], i2);
		if (callbackInverse !== callbackExpect) {
			matches2.push(elems[i2]);
		}
	}
	return matches2;
});
/** @line 439 */
(function (e, t, n) {
	for (var r, o = [], f = 0, u = e.length, a = !n; f < u; f++)
		((r = !t(e[f], f)), r !== a && o.push(e[f]));
	return o;
});
/** @line 439 */
(function (e, t, n) {
	for (var r = [], i = 0, o = e.length, s = !n; i < o; i++) !t(e[i], i) !== s && r.push(e[i]);
	return r;
});
/** @line 459 */
(function (elems, callback, arg) {
	var length,
		value,
		i2 = 0,
		ret = [];
	if (isArrayLike(elems)) {
		length = elems.length;
		for (; i2 < length; i2++) {
			value = callback(elems[i2], i2, arg);
			if (value != null) {
				ret.push(value);
			}
		}
	} else {
		for (i2 in elems) {
			value = callback(elems[i2], i2, arg);
			if (value != null) {
				ret.push(value);
			}
		}
	}
	return flat(ret);
});
/** @line 459 */
(function (e, t, n) {
	var r,
		o,
		f = 0,
		u = [];
	if (qe(e)) for (r = e.length; f < r; f++) ((o = t(e[f], f, n)), o != null && u.push(o));
	else for (f in e) ((o = t(e[f], f, n)), o != null && u.push(o));
	return St(u);
});
/** @line 459 */
(function (e, t, n) {
	var r,
		i,
		s = 0,
		a = [];
	if (v(e)) for (r = e.length; s < r; s++) null != (i = t(e[s], s, n)) && a.push(i);
	else for (s in e) null != (i = t(e[s], s, n)) && a.push(i);
	return o(a);
});
/** @line 572 */
(function createCache() {
	var keys = [];
	function cache(key, value) {
		if (keys.push(key + " ") > jQuery2.expr.cacheLength) {
			delete cache[keys.shift()];
		}
		return (cache[key + " "] = value);
	}
	return cache;
});
/** @line 572 */
(function Le() {
	var e = [];
	function t(n, r) {
		return (e.push(n + " ") > i.expr.cacheLength && delete t[e.shift()], (t[n + " "] = r));
	}
	return t;
});
/** @line 575 */
(function cache(key, value) {
	if (keys.push(key + " ") > jQuery2.expr.cacheLength) {
		delete cache[keys.shift()];
	}
	return (cache[key + " "] = value);
});
/** @line 575 */
(function t(n, r) {
	return (e.push(n + " ") > i.expr.cacheLength && delete t[e.shift()], (t[n + " "] = r));
});
/** @line 640 */
(function (escape2, nonHex) {
	var codePoint = "0x" + escape2.slice(1) - 0;
	if (nonHex) {
		return nonHex;
	}
	if (!codePoint || codePoint > 1114111 || (codePoint >= 55296 && codePoint < 57344)) {
		return "\uFFFD";
	}
	return codePoint < 65536
		? String.fromCharCode(codePoint)
		: String.fromCharCode(
				((codePoint - 65536) >> 10) | 55296,
				((codePoint - 65536) & 1023) | 56320,
			);
});
/** @line 640 */
(function (e, t) {
	var n = "0x" + e.slice(1) - 0;
	return (
		t ||
		(!n || n > 1114111 || (n >= 55296 && n < 57344)
			? "\uFFFD"
			: n < 65536
				? String.fromCharCode(n)
				: String.fromCharCode(((n - 65536) >> 10) | 55296, ((n - 65536) & 1023) | 56320))
	);
});
/** @line 681 */
(function tokenize(selector, parseOnly) {
	var matched,
		match,
		tokens,
		type,
		soFar,
		groups,
		preFilters,
		cached = tokenCache[selector + " "];
	if (cached) {
		return parseOnly ? 0 : cached.slice(0);
	}
	soFar = selector;
	groups = [];
	preFilters = jQuery2.expr.preFilter;
	while (soFar) {
		if (!matched || (match = rcomma.exec(soFar))) {
			if (match) {
				soFar = soFar.slice(match[0].length) || soFar;
			}
			groups.push((tokens = []));
		}
		matched = false;
		if ((match = rleadingCombinator.exec(soFar))) {
			matched = match.shift();
			tokens.push({
				value: matched,
				// Cast descendant combinators to space
				type: match[0].replace(rtrimCSS, " "),
			});
			soFar = soFar.slice(matched.length);
		}
		for (type in filterMatchExpr) {
			if (
				(match = jQuery2.expr.match[type].exec(soFar)) &&
				(!preFilters[type] || (match = preFilters[type](match)))
			) {
				matched = match.shift();
				tokens.push({
					value: matched,
					type,
					matches: match,
				});
				soFar = soFar.slice(matched.length);
			}
		}
		if (!matched) {
			break;
		}
	}
	if (parseOnly) {
		return soFar.length;
	}
	return soFar
		? selectorError(selector)
		: // Cache the tokens
			tokenCache(selector, groups).slice(0);
});
/** @line 681 */
(function me(e, t) {
	var n,
		r,
		o,
		f,
		u,
		a,
		s,
		c = Nt[e + " "];
	if (c) return t ? 0 : c.slice(0);
	for (u = e, a = [], s = i.expr.preFilter; u;) {
		((!n || (r = In.exec(u))) && (r && (u = u.slice(r[0].length) || u), a.push((o = []))),
			(n = !1),
			(r = Et.exec(u)) &&
				((n = r.shift()),
				o.push({ value: n, type: r[0].replace(be, " ") }),
				(u = u.slice(n.length))));
		for (f in Ze)
			(r = i.expr.match[f].exec(u)) &&
				(!s[f] || (r = s[f](r))) &&
				((n = r.shift()), o.push({ value: n, type: f, matches: r }), (u = u.slice(n.length)));
		if (!n) break;
	}
	return t ? u.length : u ? Te(e) : Nt(e, a).slice(0);
});
/** @line 681 */
(function G(e, t) {
	var n,
		r,
		i,
		o,
		s,
		a,
		u,
		c = Y[e + " "];
	if (c) return t ? 0 : c.slice(0);
	for (s = e, a = [], u = w.expr.preFilter; s;) {
		for (o in ((!n || (r = z.exec(s))) && (r && (s = s.slice(r[0].length) || s), a.push((i = []))),
		(n = !1),
		(r = O.exec(s)) &&
			((n = r.shift()), i.push({ value: n, type: r[0].replace(E, " ") }), (s = s.slice(n.length))),
		F))
			(r = w.expr.match[o].exec(s)) &&
				(!u[o] || (r = u[o](r))) &&
				((n = r.shift()), i.push({ value: n, type: o, matches: r }), (s = s.slice(n.length)));
		if (!n) break;
	}
	return t ? s.length : s ? X(e) : Y(e, a).slice(0);
});
/** @line 754 */
(function (match) {
	match[1] = unescapeSelector(match[1]);
	match[3] = unescapeSelector(match[3] || match[4] || match[5] || "");
	if (match[2] === "~=") {
		match[3] = " " + match[3] + " ";
	}
	return match.slice(0, 4);
});
/** @line 754 */
(function (e) {
	return (
		(e[1] = V(e[1])),
		(e[3] = V(e[3] || e[4] || e[5] || "")),
		e[2] === "~=" && (e[3] = " " + e[3] + " "),
		e.slice(0, 4)
	);
});
/** @line 754 */
(function (e) {
	return (
		(e[1] = B(e[1])),
		(e[3] = B(e[3] || e[4] || e[5] || "")),
		"~=" === e[2] && (e[3] = " " + e[3] + " "),
		e.slice(0, 4)
	);
});
/** @line 767 */
(function (match) {
	match[1] = match[1].toLowerCase();
	if (match[1].slice(0, 3) === "nth") {
		if (!match[3]) {
			selectorError(match[0]);
		}
		match[4] = +(match[4]
			? match[5] + (match[6] || 1)
			: 2 * (match[3] === "even" || match[3] === "odd"));
		match[5] = +(match[7] + match[8] || match[3] === "odd");
	} else if (match[3]) {
		selectorError(match[0]);
	}
	return match;
});
/** @line 767 */
(function (e) {
	return (
		(e[1] = e[1].toLowerCase()),
		e[1].slice(0, 3) === "nth"
			? (e[3] || Te(e[0]),
				(e[4] = +(e[4] ? e[5] + (e[6] || 1) : 2 * (e[3] === "even" || e[3] === "odd"))),
				(e[5] = +(e[7] + e[8] || e[3] === "odd")))
			: e[3] && Te(e[0]),
		e
	);
});
/** @line 767 */
(function (e) {
	return (
		(e[1] = e[1].toLowerCase()),
		"nth" === e[1].slice(0, 3)
			? (e[3] || X(e[0]),
				(e[4] = +(e[4] ? e[5] + (e[6] || 1) : 2 * ("even" === e[3] || "odd" === e[3]))),
				(e[5] = +(e[7] + e[8] || "odd" === e[3])))
			: e[3] && X(e[0]),
		e
	);
});
/** @line 804 */
(function (match) {
	var excess,
		unquoted = !match[6] && match[2];
	if (filterMatchExpr.CHILD.test(match[0])) {
		return null;
	}
	if (match[3]) {
		match[2] = match[4] || match[5] || "";
	} else if (
		unquoted &&
		rpseudo.test(unquoted) && // Get excess from tokenize (recursively)
		(excess = tokenize(unquoted, true)) && // advance to the next closing parenthesis
		(excess = unquoted.indexOf(")", unquoted.length - excess) - unquoted.length)
	) {
		match[0] = match[0].slice(0, excess);
		match[2] = unquoted.slice(0, excess);
	}
	return match.slice(0, 3);
});
/** @line 804 */
(function (e) {
	var t,
		n = !e[6] && e[2];
	return Ze.CHILD.test(e[0])
		? null
		: (e[3]
				? (e[2] = e[4] || e[5] || "")
				: n &&
					Hn.test(n) &&
					(t = me(n, !0)) &&
					(t = n.indexOf(")", n.length - t) - n.length) &&
					((e[0] = e[0].slice(0, t)), (e[2] = n.slice(0, t))),
			e.slice(0, 3));
});
/** @line 836 */
(function toSelector(tokens) {
	var i2 = 0,
		len = tokens.length,
		selector = "";
	for (; i2 < len; i2++) {
		selector += tokens[i2].value;
	}
	return selector;
});
/** @line 836 */
(function He(e) {
	for (var t = 0, n = e.length, r = ""; t < n; t++) r += e[t].value;
	return r;
});
/** @line 848 */
(function access(elems, fn, key, value, chainable, emptyGet, raw) {
	var i2 = 0,
		len = elems.length,
		bulk = key == null;
	if (toType(key) === "object") {
		chainable = true;
		for (i2 in key) {
			access(elems, fn, i2, key[i2], true, emptyGet, raw);
		}
	} else if (value !== void 0) {
		chainable = true;
		if (typeof value !== "function") {
			raw = true;
		}
		if (bulk) {
			if (raw) {
				fn.call(elems, value);
				fn = null;
			} else {
				bulk = fn;
				fn = function (elem, _key, value2) {
					return bulk.call(jQuery2(elem), value2);
				};
			}
		}
		if (fn) {
			for (; i2 < len; i2++) {
				fn(elems[i2], key, raw ? value : value.call(elems[i2], i2, fn(elems[i2], key)));
			}
		}
	}
	if (chainable) {
		return elems;
	}
	if (bulk) {
		return fn.call(elems);
	}
	return len ? fn(elems[0], key) : emptyGet;
});
/** @line 848 */
(function U(e, t, n, r, o, f, u) {
	var a = 0,
		s = e.length,
		c = n == null;
	if (ye(n) === "object") {
		o = !0;
		for (a in n) U(e, t, a, n[a], !0, f, u);
	} else if (
		r !== void 0 &&
		((o = !0),
		typeof r != "function" && (u = !0),
		c &&
			(u
				? (t.call(e, r), (t = null))
				: ((c = t),
					(t = function (p, d, l) {
						return c.call(i(p), l);
					}))),
		t)
	)
		for (; a < s; a++) t(e[a], n, u ? r : r.call(e[a], a, t(e[a], n)));
	return o ? e : c ? t.call(e) : s ? t(e[0], n) : f;
});
/** @line 848 */
(function V(e, t, n, r, i, o, s) {
	var a = 0,
		u = e.length,
		c = null == n;
	if ("object" === h(n)) for (a in ((i = !0), n)) V(e, t, a, n[a], !0, o, s);
	else if (
		void 0 !== r &&
		((i = !0),
		"function" != typeof r && (s = !0),
		c &&
			(s
				? (t.call(e, r), (t = null))
				: ((c = t),
					(t = function (e, t, n) {
						return c.call(w(e), n);
					}))),
		t)
	)
		for (; a < u; a++) t(e[a], n, s ? r : r.call(e[a], a, t(e[a], n)));
	return i ? e : c ? t.call(e) : u ? t(e[0], n) : o;
});
/** @line 925 */
(function (elem, name, value) {
	var ret,
		hooks,
		nType = elem.nodeType;
	if (nType === 3 || nType === 8 || nType === 2) {
		return;
	}
	if (typeof elem.getAttribute === "undefined") {
		return jQuery2.prop(elem, name, value);
	}
	if (nType !== 1 || !jQuery2.isXMLDoc(elem)) {
		hooks = jQuery2.attrHooks[name.toLowerCase()];
	}
	if (value !== void 0) {
		if (
			value === null || // For compat with previous handling of boolean attributes,
			// remove when `false` passed. For ARIA attributes -
			// many of which recognize a `"false"` value - continue to
			// set the `"false"` value as jQuery <4 did.
			(value === false && name.toLowerCase().indexOf("aria-") !== 0)
		) {
			jQuery2.removeAttr(elem, name);
			return;
		}
		if (hooks && "set" in hooks && (ret = hooks.set(elem, value, name)) !== void 0) {
			return ret;
		}
		elem.setAttribute(name, value);
		return value;
	}
	if (hooks && "get" in hooks && (ret = hooks.get(elem, name)) !== null) {
		return ret;
	}
	ret = elem.getAttribute(name);
	return ret == null ? void 0 : ret;
});
/** @line 925 */
(function (e, t, n) {
	var r,
		o,
		f = e.nodeType;
	if (!(f === 3 || f === 8 || f === 2)) {
		if (typeof e.getAttribute > "u") return i.prop(e, t, n);
		if (((f !== 1 || !i.isXMLDoc(e)) && (o = i.attrHooks[t.toLowerCase()]), n !== void 0)) {
			if (n === null || (n === !1 && t.toLowerCase().indexOf("aria-") !== 0)) {
				i.removeAttr(e, t);
				return;
			}
			return o && "set" in o && (r = o.set(e, n, t)) !== void 0 ? r : (e.setAttribute(t, n), n);
		}
		return o && "get" in o && (r = o.get(e, t)) !== null
			? r
			: ((r = e.getAttribute(t)), r ?? void 0);
	}
});
/** @line 925 */
(function (e, t, n) {
	var r,
		i,
		o = e.nodeType;
	if (3 !== o && 8 !== o && 2 !== o)
		return void 0 === e.getAttribute
			? w.prop(e, t, n)
			: ((1 === o && w.isXMLDoc(e)) || (i = w.attrHooks[t.toLowerCase()]), void 0 !== n)
				? null === n || (!1 === n && 0 !== t.toLowerCase().indexOf("aria-"))
					? void w.removeAttr(e, t)
					: i && "set" in i && void 0 !== (r = i.set(e, n, t))
						? r
						: (e.setAttribute(t, n), n)
				: i && "get" in i && null !== (r = i.get(e, t))
					? r
					: null == (r = e.getAttribute(t))
						? void 0
						: r;
});
/** @line 979 */
(function (elem, value) {
	var i2,
		attrNames = value && value.match(rnothtmlwhite);
	if (attrNames && elem.nodeType === 1) {
		for (i2 = 0; i2 < attrNames.length; i2++) {
			elem.removeAttribute(attrNames[i2]);
		}
	}
});
/** @line 979 */
(function (e, t) {
	var n,
		r = t && t.match(F);
	if (r && e.nodeType === 1) for (n = 0; n < r.length; n++) e.removeAttribute(r[n]);
});
/** @line 979 */
(function (e, t) {
	var n,
		r = t && t.match(J);
	if (r && 1 === e.nodeType) for (n = 0; n < r.length; n++) e.removeAttribute(r[n]);
});
/** @line 998 */
(function (elem, value) {
	if (value === "radio" && nodeName(elem, "input")) {
		var val = elem.value;
		elem.setAttribute("type", value);
		if (val) {
			elem.value = val;
		}
		return value;
	}
});
/** @line 998 */
(function (e, t) {
	if (t === "radio" && S(e, "input")) {
		var n = e.value;
		return (e.setAttribute("type", t), n && (e.value = n), t);
	}
});
/** @line 998 */
(function (e, t) {
	if ("radio" === t && C(e, "input")) {
		var n = e.value;
		return (e.setAttribute("type", t), n && (e.value = n), t);
	}
});
/** @line 1021 */
(function fcssescape(ch, asCodePoint) {
	if (asCodePoint) {
		if (ch === "\0") {
			return "\uFFFD";
		}
		return ch.slice(0, -1) + "\\" + ch.charCodeAt(ch.length - 1).toString(16) + " ";
	}
	return "\\" + ch;
});
/** @line 1021 */
(function Wn(e, t) {
	return t
		? e === "\0"
			? "\uFFFD"
			: e.slice(0, -1) + "\\" + e.charCodeAt(e.length - 1).toString(16) + " "
		: "\\" + e;
});
/** @line 1021 */
(function Z(e, t) {
	return t
		? "\0" === e
			? "�"
			: e.slice(0, -1) + "\\" + e.charCodeAt(e.length - 1).toString(16) + " "
		: "\\" + e;
});
/** @line 1048 */
(function sortOrder(a, b) {
	if (a == b) {
		hasDuplicate = true;
		return 0;
	}
	var compare = !a.compareDocumentPosition - !b.compareDocumentPosition;
	if (compare) {
		return compare;
	}
	compare =
		(a.ownerDocument || a) == (b.ownerDocument || b)
			? a.compareDocumentPosition(b)
			: // Otherwise we know they are disconnected
				1;
	if (compare & 1) {
		if (a == document$1 || (a.ownerDocument == document$1 && jQuery2.contains(document$1, a))) {
			return -1;
		}
		if (b == document$1 || (b.ownerDocument == document$1 && jQuery2.contains(document$1, b))) {
			return 1;
		}
		return 0;
	}
	return compare & 4 ? -1 : 1;
});
/** @line 1048 */
(function Bn(e, t) {
	if (e == t) return ((et = !0), 0);
	var n = !e.compareDocumentPosition - !t.compareDocumentPosition;
	return (
		n ||
		((n = (e.ownerDocument || e) == (t.ownerDocument || t) ? e.compareDocumentPosition(t) : 1),
		n & 1
			? e == D || (e.ownerDocument == D && i.contains(D, e))
				? -1
				: t == D || (t.ownerDocument == D && i.contains(D, t))
					? 1
					: 0
			: n & 4
				? -1
				: 1)
	);
});
/** @line 1048 */
(function en(e, t) {
	if (e == t) return ((er = !0), 0);
	var n = !e.compareDocumentPosition - !t.compareDocumentPosition;
	return n
		? n
		: 1 & (n = (e.ownerDocument || e) == (t.ownerDocument || t) ? e.compareDocumentPosition(t) : 1)
			? e == y || (e.ownerDocument == y && w.contains(y, e))
				? -1
				: t == y || (t.ownerDocument == y && w.contains(y, t))
					? 1
					: 0
			: 4 & n
				? -1
				: 1;
});
/** @line 1110 */
(function (results) {
	var i2,
		j = 1;
	hasDuplicate = false;
	sort.call(results, sortOrder);
	if (hasDuplicate) {
		for (i2 = 1; i2 < results.length; i2++) {
			if (results[i2] !== results[i2 - 1]) {
				results[j++] = results[i2];
			}
		}
		if (Array.isArray(results)) {
			results.length = j;
		} else {
			splice.call(results, j);
		}
	}
	return results;
});
/** @line 1110 */
(function (e) {
	var t,
		n = 1;
	if (((et = !1), $n.call(e, Bn), et)) {
		for (t = 1; t < e.length; t++) e[t] !== e[t - 1] && (e[n++] = e[t]);
		Array.isArray(e) ? (e.length = n) : Un.call(e, n);
	}
	return e;
});
/** @line 1195 */
(function find(selector, context, results, seed) {
	var m,
		i2,
		elem,
		nid,
		match,
		groups,
		newSelector,
		newContext = context && context.ownerDocument,
		nodeType = context ? context.nodeType : 9;
	results = results || [];
	if (
		typeof selector !== "string" ||
		!selector ||
		(nodeType !== 1 && nodeType !== 9 && nodeType !== 11)
	) {
		return results;
	}
	if (!seed) {
		setDocument(context);
		context = context || document;
		if (documentIsHTML) {
			if (nodeType !== 11 && (match = rquickExpr.exec(selector))) {
				if ((m = match[1])) {
					if (nodeType === 9) {
						if ((elem = context.getElementById(m))) {
							push.call(results, elem);
						}
						return results;
					} else {
						if (
							newContext &&
							(elem = newContext.getElementById(m)) &&
							jQuery2.contains(context, elem)
						) {
							push.call(results, elem);
							return results;
						}
					}
				} else if (match[2]) {
					push.apply(results, context.querySelectorAll(selector));
					return results;
				}
			}
			if (!nonnativeSelectorCache[selector + " "] && (!rbuggyQSA || !rbuggyQSA.test(selector))) {
				newSelector = selector;
				newContext = context;
				if (nodeType === 1 && (rdescend.test(selector) || rleadingCombinator.test(selector))) {
					newContext = (rsibling.test(selector) && testContext(context.parentNode)) || context;
					if (newContext != context || isIE) {
						if ((nid = context.getAttribute("id"))) {
							nid = jQuery2.escapeSelector(nid);
						} else {
							context.setAttribute("id", (nid = jQuery2.expando));
						}
					}
					groups = tokenize(selector);
					i2 = groups.length;
					while (i2--) {
						groups[i2] = (nid ? "#" + nid : ":scope") + " " + toSelector(groups[i2]);
					}
					newSelector = groups.join(",");
				}
				try {
					push.apply(results, newContext.querySelectorAll(newSelector));
					return results;
				} catch (_qsaError) {
					nonnativeSelectorCache(selector, true);
				} finally {
					if (nid === jQuery2.expando) {
						context.removeAttribute("id");
					}
				}
			}
		}
	}
	return select(selector.replace(rtrimCSS, "$1"), context, results, seed);
});
/** @line 1195 */
(function H(e, t, n, r) {
	var o,
		f,
		u,
		a,
		s,
		c,
		p,
		d = t && t.ownerDocument,
		l = t ? t.nodeType : 9;
	if (((n = n || []), typeof e != "string" || !e || (l !== 1 && l !== 9 && l !== 11))) return n;
	if (!r && (oe(t), (t = t || P), B)) {
		if (l !== 11 && (s = Yn.exec(e))) {
			if ((o = s[1])) {
				if (l === 9) return ((u = t.getElementById(o)) && _.call(n, u), n);
				if (d && (u = d.getElementById(o)) && i.contains(t, u)) return (_.call(n, u), n);
			} else if (s[2]) return (_.apply(n, t.querySelectorAll(e)), n);
		}
		if (!Me[e + " "] && (!Pe || !Pe.test(e))) {
			if (((p = e), (d = t), l === 1 && (Pn.test(e) || Et.test(e)))) {
				for (
					d = (Je.test(e) && Ke(t.parentNode)) || t,
						(d != t || E) &&
							((a = t.getAttribute("id"))
								? (a = i.escapeSelector(a))
								: t.setAttribute("id", (a = i.expando))),
						c = me(e),
						f = c.length;
					f--;
				)
					c[f] = (a ? "#" + a : ":scope") + " " + He(c[f]);
				p = c.join(",");
			}
			try {
				return (_.apply(n, d.querySelectorAll(p)), n);
			} catch {
				Me(e, !0);
			} finally {
				a === i.expando && t.removeAttribute("id");
			}
		}
	}
	return It(e.replace(be, "$1"), t, n, r);
});
/** @line 1195 */
(function ew(e, t, n, r) {
	var i,
		o,
		a,
		u,
		c,
		l,
		f,
		p = t && t.ownerDocument,
		d = t ? t.nodeType : 9;
	if (((n = n || []), "string" != typeof e || !e || (1 !== d && 9 !== d && 11 !== d))) return n;
	if (!r && (ek(t), (t = t || es), eu)) {
		if (11 !== d && (c = ex.exec(e))) {
			if ((i = c[1])) {
				if (9 === d) return ((a = t.getElementById(i)) && s.call(n, a), n);
				else if (p && (a = p.getElementById(i)) && w.contains(t, a)) return (s.call(n, a), n);
			} else if (c[2]) return (s.apply(n, t.querySelectorAll(e)), n);
		}
		if (!ed[e + " "] && (!A || !A.test(e))) {
			if (((f = e), (p = t), 1 === d && (L.test(e) || O.test(e)))) {
				for (
					((p = (N.test(e) && M(t.parentNode)) || t) != t || D) &&
						((u = t.getAttribute("id"))
							? (u = w.escapeSelector(u))
							: t.setAttribute("id", (u = w.expando))),
						o = (l = G(e)).length;
					o--;
				)
					l[o] = (u ? "#" + u : ":scope") + " " + Q(l[o]);
				f = l.join(",");
			}
			try {
				return (s.apply(n, p.querySelectorAll(f)), n);
			} catch (t) {
				ed(e, !0);
			} finally {
				u === w.expando && t.removeAttribute("id");
			}
		}
	}
	return eL(e.replace(E, "$1"), t, n, r);
});
/** @line 1357 */
(function createDisabledPseudo(disabled) {
	return function (elem) {
		if ("form" in elem) {
			if (elem.parentNode && elem.disabled === false) {
				if ("label" in elem) {
					if ("label" in elem.parentNode) {
						return elem.parentNode.disabled === disabled;
					} else {
						return elem.disabled === disabled;
					}
				}
				return (
					elem.isDisabled === disabled || // Where there is no isDisabled, check manually
					(elem.isDisabled !== !disabled && inDisabledFieldset(elem) === disabled)
				);
			}
			return elem.disabled === disabled;
		} else if ("label" in elem) {
			return elem.disabled === disabled;
		}
		return false;
	};
});
/** @line 1357 */
(function Rt(e) {
	return function (t) {
		return "form" in t
			? t.parentNode && t.disabled === !1
				? "label" in t
					? "label" in t.parentNode
						? t.parentNode.disabled === e
						: t.disabled === e
					: t.isDisabled === e || (t.isDisabled !== !e && Kn(t) === e)
				: t.disabled === e
			: "label" in t
				? t.disabled === e
				: !1;
	};
});
/** @line 1357 */
(function ej(e) {
	return function (t) {
		if ("form" in t) {
			if (t.parentNode && !1 === t.disabled) {
				if ("label" in t)
					if ("label" in t.parentNode) return t.parentNode.disabled === e;
					else return t.disabled === e;
				return t.isDisabled === e || (!e !== t.isDisabled && eT(t) === e);
			}
			return t.disabled === e;
		}
		return "label" in t && t.disabled === e;
	};
});
/** @line 1360 */
(function (elem) {
	if ("form" in elem) {
		if (elem.parentNode && elem.disabled === false) {
			if ("label" in elem) {
				if ("label" in elem.parentNode) {
					return elem.parentNode.disabled === disabled;
				} else {
					return elem.disabled === disabled;
				}
			}
			return (
				elem.isDisabled === disabled || // Where there is no isDisabled, check manually
				(elem.isDisabled !== !disabled && inDisabledFieldset(elem) === disabled)
			);
		}
		return elem.disabled === disabled;
	} else if ("label" in elem) {
		return elem.disabled === disabled;
	}
	return false;
});
/** @line 1360 */
(function (t) {
	return "form" in t
		? t.parentNode && t.disabled === !1
			? "label" in t
				? "label" in t.parentNode
					? t.parentNode.disabled === e
					: t.disabled === e
				: t.isDisabled === e || (t.isDisabled !== !e && Kn(t) === e)
			: t.disabled === e
		: "label" in t
			? t.disabled === e
			: !1;
});
/** @line 1360 */
(function (t) {
	if ("form" in t) {
		if (t.parentNode && !1 === t.disabled) {
			if ("label" in t)
				if ("label" in t.parentNode) return t.parentNode.disabled === e;
				else return t.disabled === e;
			return t.isDisabled === e || (!e !== t.isDisabled && eT(t) === e);
		}
		return t.disabled === e;
	}
	return "label" in t && t.disabled === e;
});
/** @line 1412 */
(function createPositionalPseudo(fn) {
	return markFunction(function (argument) {
		argument = +argument;
		return markFunction(function (seed, matches2) {
			var j,
				matchIndexes = fn([], seed.length, argument),
				i2 = matchIndexes.length;
			while (i2--) {
				if (seed[(j = matchIndexes[i2])]) {
					seed[j] = !(matches2[j] = seed[j]);
				}
			}
		});
	});
});
/** @line 1412 */
(function Z(e) {
	return W(function (t) {
		return (
			(t = +t),
			W(function (n, r) {
				for (var o, f = e([], n.length, t), u = f.length; u--;)
					n[(o = f[u])] && (n[o] = !(r[o] = n[o]));
			})
		);
	});
});
/** @line 1412 */
(function eS(e) {
	return eC(function (t) {
		return (
			(t *= 1),
			eC(function (n, r) {
				for (var i, o = e([], n.length, t), s = o.length; s--;)
					n[(i = o[s])] && (n[i] = !(r[i] = n[i]));
			})
		);
	});
});
/** @line 1413 */
(function (argument) {
	argument = +argument;
	return markFunction(function (seed, matches2) {
		var j,
			matchIndexes = fn([], seed.length, argument),
			i2 = matchIndexes.length;
		while (i2--) {
			if (seed[(j = matchIndexes[i2])]) {
				seed[j] = !(matches2[j] = seed[j]);
			}
		}
	});
});
/** @line 1413 */
(function (t) {
	return (
		(t = +t),
		W(function (n, r) {
			for (var o, f = e([], n.length, t), u = f.length; u--;)
				n[(o = f[u])] && (n[o] = !(r[o] = n[o]));
		})
	);
});
/** @line 1413 */
(function (t) {
	return (
		(t *= 1),
		eC(function (n, r) {
			for (var i, o = e([], n.length, t), s = o.length; s--;)
				n[(i = o[s])] && (n[i] = !(r[i] = n[i]));
		})
	);
});
/** @line 1415 */
(function (seed, matches2) {
	var j,
		matchIndexes = fn([], seed.length, argument),
		i2 = matchIndexes.length;
	while (i2--) {
		if (seed[(j = matchIndexes[i2])]) {
			seed[j] = !(matches2[j] = seed[j]);
		}
	}
});
/** @line 1415 */
(function (n, r) {
	for (var o, f = e([], n.length, t), u = f.length; u--;) n[(o = f[u])] && (n[o] = !(r[o] = n[o]));
});
/** @line 1434 */
(function setDocument(node) {
	var subWindow,
		doc = node ? node.ownerDocument || node : document$1;
	if (doc == document || doc.nodeType !== 9) {
		return;
	}
	document = doc;
	documentElement = document.documentElement;
	documentIsHTML = !jQuery2.isXMLDoc(document);
	if (
		isIE &&
		document$1 != document &&
		(subWindow = document.defaultView) &&
		subWindow.top !== subWindow
	) {
		subWindow.addEventListener("unload", unloadHandler);
	}
});
/** @line 1434 */
(function oe(e) {
	var t,
		n = e ? e.ownerDocument || e : D;
	n == P ||
		n.nodeType !== 9 ||
		((P = n),
		(qt = P.documentElement),
		(B = !i.isXMLDoc(P)),
		E && D != P && (t = P.defaultView) && t.top !== t && t.addEventListener("unload", Jn));
});
/** @line 1434 */
(function ek(e) {
	var t,
		n = e ? e.ownerDocument || e : y;
	n != es &&
		9 === n.nodeType &&
		((ea = (es = n).documentElement),
		(eu = !w.isXMLDoc(es)),
		D && y != es && (t = es.defaultView) && t.top !== t && t.addEventListener("unload", eb));
});
/** @line 1468 */
(function (elem, expr) {
	setDocument(elem);
	if (
		documentIsHTML &&
		!nonnativeSelectorCache[expr + " "] &&
		(!rbuggyQSA || !rbuggyQSA.test(expr))
	) {
		try {
			return matches.call(elem, expr);
		} catch (e) {
			nonnativeSelectorCache(expr, true);
		}
	}
	return find(expr, document, null, [elem]).length > 0;
});
/** @line 1468 */
(function (e, t) {
	if ((oe(e), B && !Me[t + " "] && (!Pe || !Pe.test(t))))
		try {
			return Ln.call(e, t);
		} catch {
			Me(t, !0);
		}
	return H(t, P, null, [e]).length > 0;
});
/** @line 1468 */
(function (e, t) {
	if ((ek(e), eu && !ed[t + " "] && (!A || !A.test(t))))
		try {
			return P.call(e, t);
		} catch (e) {
			ed(t, !0);
		}
	return ew(t, es, null, [e]).length > 0;
});
/** @line 1502 */
(function (tag, context) {
	if (isIE && rdoubleDash.test(tag)) {
		return [];
	}
	return context.querySelectorAll(tag === "*" ? tag : jQuery2.escapeSelector(tag));
});
/** @line 1519 */
(function (className, context) {
	if (documentIsHTML) {
		if (isIE && rdoubleDash.test(className)) {
			return context.getElementsByClassName(className);
		}
		return context.querySelectorAll("." + jQuery2.escapeSelector(className));
	}
});
/** @line 1519 */
(function (e, t) {
	if (B)
		return E && xe.test(e)
			? t.getElementsByClassName(e)
			: t.querySelectorAll("." + i.escapeSelector(e));
});
/** @line 1554 */
(function (nodeNameSelector) {
	var expectedNodeName = unescapeSelector(nodeNameSelector).toLowerCase();
	return nodeNameSelector === "*"
		? function () {
				return true;
			}
		: function (elem) {
				return nodeName(elem, expectedNodeName);
			};
});
/** @line 1554 */
(function (e) {
	var t = V(e).toLowerCase();
	return e === "*"
		? function () {
				return !0;
			}
		: function (n) {
				return S(n, t);
			};
});
/** @line 1554 */
(function (e) {
	var t = B(e).toLowerCase();
	return "*" === e
		? function () {
				return !0;
			}
		: function (e) {
				return C(e, t);
			};
});
/** @line 1567 */
(function (className) {
	var pattern = classCache[className + " "];
	return (
		pattern ||
		((pattern = new RegExp("(^|" + whitespace + ")" + className + "(" + whitespace + "|$)")) &&
			classCache(className, function (elem) {
				return pattern.test(
					(typeof elem.className === "string" && elem.className) ||
						(typeof elem.getAttribute !== "undefined" && elem.getAttribute("class")) ||
						"",
				);
			}))
	);
});
/** @line 1567 */
(function (e) {
	var t = Pt[e + " "];
	return (
		t ||
		((t = new RegExp("(^|" + C + ")" + e + "(" + C + "|$)")) &&
			Pt(e, function (n) {
				return t.test(
					(typeof n.className == "string" && n.className) ||
						(typeof n.getAttribute < "u" && n.getAttribute("class")) ||
						"",
				);
			}))
	);
});
/** @line 1567 */
(function (e) {
	var t = ef[e + " "];
	return (
		t ||
		((t = RegExp("(^|" + S + ")" + e + "(" + S + "|$)")) &&
			ef(e, function (e) {
				return t.test(
					("string" == typeof e.className && e.className) ||
						(void 0 !== e.getAttribute && e.getAttribute("class")) ||
						"",
				);
			}))
	);
});
/** @line 1573 */
(function (elem) {
	return pattern.test(
		(typeof elem.className === "string" && elem.className) ||
			(typeof elem.getAttribute !== "undefined" && elem.getAttribute("class")) ||
			"",
	);
});
/** @line 1573 */
(function (n) {
	return t.test(
		(typeof n.className == "string" && n.className) ||
			(typeof n.getAttribute < "u" && n.getAttribute("class")) ||
			"",
	);
});
/** @line 1573 */
(function (e) {
	return t.test(
		("string" == typeof e.className && e.className) ||
			(void 0 !== e.getAttribute && e.getAttribute("class")) ||
			"",
	);
});
/** @line 1583 */
(function (name, operator, check) {
	return function (elem) {
		var result = jQuery2.attr(elem, name);
		if (result == null) {
			return operator === "!=";
		}
		if (!operator) {
			return true;
		}
		result += "";
		if (operator === "=") {
			return result === check;
		}
		if (operator === "!=") {
			return result !== check;
		}
		if (operator === "^=") {
			return check && result.indexOf(check) === 0;
		}
		if (operator === "*=") {
			return check && result.indexOf(check) > -1;
		}
		if (operator === "$=") {
			return check && result.slice(-check.length) === check;
		}
		if (operator === "~=") {
			return (" " + result.replace(rwhitespace, " ") + " ").indexOf(check) > -1;
		}
		if (operator === "|=") {
			return result === check || result.slice(0, check.length + 1) === check + "-";
		}
		return false;
	};
});
/** @line 1583 */
(function (e, t, n) {
	return function (r) {
		var o = i.attr(r, e);
		return o == null
			? t === "!="
			: t
				? ((o += ""),
					t === "="
						? o === n
						: t === "!="
							? o !== n
							: t === "^="
								? n && o.indexOf(n) === 0
								: t === "*="
									? n && o.indexOf(n) > -1
									: t === "$="
										? n && o.slice(-n.length) === n
										: t === "~="
											? (" " + o.replace(zn, " ") + " ").indexOf(n) > -1
											: t === "|="
												? o === n || o.slice(0, n.length + 1) === n + "-"
												: !1)
				: !0;
	};
});
/** @line 1583 */
(function (e, t, n) {
	return function (r) {
		var i = w.attr(r, e);
		return null == i
			? "!=" === t
			: !t ||
					(((i += ""), "=" === t)
						? i === n
						: "!=" === t
							? i !== n
							: "^=" === t
								? n && 0 === i.indexOf(n)
								: "*=" === t
									? n && i.indexOf(n) > -1
									: "$=" === t
										? n && i.slice(-n.length) === n
										: "~=" === t
											? (" " + i.replace(eh, " ") + " ").indexOf(n) > -1
											: "|=" === t && (i === n || i.slice(0, n.length + 1) === n + "-"));
	};
});
/** @line 1584 */
(function (elem) {
	var result = jQuery2.attr(elem, name);
	if (result == null) {
		return operator === "!=";
	}
	if (!operator) {
		return true;
	}
	result += "";
	if (operator === "=") {
		return result === check;
	}
	if (operator === "!=") {
		return result !== check;
	}
	if (operator === "^=") {
		return check && result.indexOf(check) === 0;
	}
	if (operator === "*=") {
		return check && result.indexOf(check) > -1;
	}
	if (operator === "$=") {
		return check && result.slice(-check.length) === check;
	}
	if (operator === "~=") {
		return (" " + result.replace(rwhitespace, " ") + " ").indexOf(check) > -1;
	}
	if (operator === "|=") {
		return result === check || result.slice(0, check.length + 1) === check + "-";
	}
	return false;
});
/** @line 1584 */
(function (r) {
	var o = i.attr(r, e);
	return o == null
		? t === "!="
		: t
			? ((o += ""),
				t === "="
					? o === n
					: t === "!="
						? o !== n
						: t === "^="
							? n && o.indexOf(n) === 0
							: t === "*="
								? n && o.indexOf(n) > -1
								: t === "$="
									? n && o.slice(-n.length) === n
									: t === "~="
										? (" " + o.replace(zn, " ") + " ").indexOf(n) > -1
										: t === "|="
											? o === n || o.slice(0, n.length + 1) === n + "-"
											: !1)
			: !0;
});
/** @line 1584 */
(function (r) {
	var i = w.attr(r, e);
	return null == i
		? "!=" === t
		: !t ||
				(((i += ""), "=" === t)
					? i === n
					: "!=" === t
						? i !== n
						: "^=" === t
							? n && 0 === i.indexOf(n)
							: "*=" === t
								? n && i.indexOf(n) > -1
								: "$=" === t
									? n && i.slice(-n.length) === n
									: "~=" === t
										? (" " + i.replace(eh, " ") + " ").indexOf(n) > -1
										: "|=" === t && (i === n || i.slice(0, n.length + 1) === n + "-"));
});
/** @line 1623 */
(function (type, what, _argument, first, last) {
	var simple = type.slice(0, 3) !== "nth",
		forward = type.slice(-4) !== "last",
		ofType = what === "of-type";
	return first === 1 && last === 0
		? // Shortcut for :nth-*(n)
			function (elem) {
				return !!elem.parentNode;
			}
		: function (elem, _context, xml) {
				var cache,
					outerCache,
					node,
					nodeIndex,
					start,
					dir2 = simple !== forward ? "nextSibling" : "previousSibling",
					parent = elem.parentNode,
					name = ofType && elem.nodeName.toLowerCase(),
					useCache = !xml && !ofType,
					diff = false;
				if (parent) {
					if (simple) {
						while (dir2) {
							node = elem;
							while ((node = node[dir2])) {
								if (ofType ? nodeName(node, name) : node.nodeType === 1) {
									return false;
								}
							}
							start = dir2 = type === "only" && !start && "nextSibling";
						}
						return true;
					}
					start = [forward ? parent.firstChild : parent.lastChild];
					if (forward && useCache) {
						outerCache = parent[jQuery2.expando] || (parent[jQuery2.expando] = {});
						cache = outerCache[type] || [];
						nodeIndex = cache[0] === dirruns && cache[1];
						diff = nodeIndex && cache[2];
						node = nodeIndex && parent.childNodes[nodeIndex];
						while (
							(node =
								(++nodeIndex && node && node[dir2]) || // Fallback to seeking `elem` from the start
								(diff = nodeIndex = 0) ||
								start.pop())
						) {
							if (node.nodeType === 1 && ++diff && node === elem) {
								outerCache[type] = [dirruns, nodeIndex, diff];
								break;
							}
						}
					} else {
						if (useCache) {
							outerCache = elem[jQuery2.expando] || (elem[jQuery2.expando] = {});
							cache = outerCache[type] || [];
							nodeIndex = cache[0] === dirruns && cache[1];
							diff = nodeIndex;
						}
						if (diff === false) {
							while (
								(node =
									(++nodeIndex && node && node[dir2]) || (diff = nodeIndex = 0) || start.pop())
							) {
								if ((ofType ? nodeName(node, name) : node.nodeType === 1) && ++diff) {
									if (useCache) {
										outerCache = node[jQuery2.expando] || (node[jQuery2.expando] = {});
										outerCache[type] = [dirruns, diff];
									}
									if (node === elem) {
										break;
									}
								}
							}
						}
					}
					diff -= last;
					return diff === first || (diff % first === 0 && diff / first >= 0);
				}
			};
});
/** @line 1623 */
(function (e, t, n, r, o) {
	var f = e.slice(0, 3) !== "nth",
		u = e.slice(-4) !== "last",
		a = t === "of-type";
	return r === 1 && o === 0
		? function (s) {
				return !!s.parentNode;
			}
		: function (s, c, p) {
				var d,
					l,
					h,
					g,
					y,
					v = f !== u ? "nextSibling" : "previousSibling",
					j = s.parentNode,
					w = a && s.nodeName.toLowerCase(),
					M = !p && !a,
					k = !1;
				if (j) {
					if (f) {
						for (; v;) {
							for (h = s; (h = h[v]);) if (a ? S(h, w) : h.nodeType === 1) return !1;
							y = v = e === "only" && !y && "nextSibling";
						}
						return !0;
					}
					if (((y = [u ? j.firstChild : j.lastChild]), u && M)) {
						for (
							l = j[i.expando] || (j[i.expando] = {}),
								d = l[e] || [],
								g = d[0] === X && d[1],
								k = g && d[2],
								h = g && j.childNodes[g];
							(h = (++g && h && h[v]) || (k = g = 0) || y.pop());
						)
							if (h.nodeType === 1 && ++k && h === s) {
								l[e] = [X, g, k];
								break;
							}
					} else if (
						(M &&
							((l = s[i.expando] || (s[i.expando] = {})),
							(d = l[e] || []),
							(g = d[0] === X && d[1]),
							(k = g)),
						k === !1)
					)
						for (
							;
							(h = (++g && h && h[v]) || (k = g = 0) || y.pop()) &&
							!(
								(a ? S(h, w) : h.nodeType === 1) &&
								++k &&
								(M && ((l = h[i.expando] || (h[i.expando] = {})), (l[e] = [X, k])), h === s)
							);
						);
					return ((k -= o), k === r || (k % r === 0 && k / r >= 0));
				}
			};
});
/** @line 1623 */
(function (e, t, n, r, i) {
	var o = "nth" !== e.slice(0, 3),
		s = "last" !== e.slice(-4),
		a = "of-type" === t;
	return 1 === r && 0 === i
		? function (e) {
				return !!e.parentNode;
			}
		: function (t, n, u) {
				var c,
					l,
					f,
					p,
					d,
					h = o !== s ? "nextSibling" : "previousSibling",
					g = t.parentNode,
					v = a && t.nodeName.toLowerCase(),
					y = !u && !a,
					m = !1;
				if (g) {
					if (o) {
						for (; h;) {
							for (f = t; (f = f[h]);) if (a ? C(f, v) : 1 === f.nodeType) return !1;
							d = h = "only" === e && !d && "nextSibling";
						}
						return !0;
					}
					if (((d = [s ? g.firstChild : g.lastChild]), s && y)) {
						for (
							m =
								(p = (c = (l = g[w.expando] || (g[w.expando] = {}))[e] || [])[0] === ec && c[1]) &&
								c[2],
								f = p && g.childNodes[p];
							(f = (++p && f && f[h]) || (m = p = 0) || d.pop());
						)
							if (1 === f.nodeType && ++m && f === t) {
								l[e] = [ec, p, m];
								break;
							}
					} else if (
						(y &&
							(m = p = (c = (l = t[w.expando] || (t[w.expando] = {}))[e] || [])[0] === ec && c[1]),
						!1 === m)
					)
						for (
							;
							(f = (++p && f && f[h]) || (m = p = 0) || d.pop()) &&
							(!((a ? C(f, v) : 1 === f.nodeType) && ++m) ||
								(y && ((l = f[w.expando] || (f[w.expando] = {}))[e] = [ec, m]), f !== t));
						);
					return (m -= i) === r || (m % r == 0 && m / r >= 0);
				}
			};
});
/** @line 1635 */
(function (elem, _context, xml) {
	var cache,
		outerCache,
		node,
		nodeIndex,
		start,
		dir2 = simple !== forward ? "nextSibling" : "previousSibling",
		parent = elem.parentNode,
		name = ofType && elem.nodeName.toLowerCase(),
		useCache = !xml && !ofType,
		diff = false;
	if (parent) {
		if (simple) {
			while (dir2) {
				node = elem;
				while ((node = node[dir2])) {
					if (ofType ? nodeName(node, name) : node.nodeType === 1) {
						return false;
					}
				}
				start = dir2 = type === "only" && !start && "nextSibling";
			}
			return true;
		}
		start = [forward ? parent.firstChild : parent.lastChild];
		if (forward && useCache) {
			outerCache = parent[jQuery2.expando] || (parent[jQuery2.expando] = {});
			cache = outerCache[type] || [];
			nodeIndex = cache[0] === dirruns && cache[1];
			diff = nodeIndex && cache[2];
			node = nodeIndex && parent.childNodes[nodeIndex];
			while (
				(node =
					(++nodeIndex && node && node[dir2]) || // Fallback to seeking `elem` from the start
					(diff = nodeIndex = 0) ||
					start.pop())
			) {
				if (node.nodeType === 1 && ++diff && node === elem) {
					outerCache[type] = [dirruns, nodeIndex, diff];
					break;
				}
			}
		} else {
			if (useCache) {
				outerCache = elem[jQuery2.expando] || (elem[jQuery2.expando] = {});
				cache = outerCache[type] || [];
				nodeIndex = cache[0] === dirruns && cache[1];
				diff = nodeIndex;
			}
			if (diff === false) {
				while (
					(node = (++nodeIndex && node && node[dir2]) || (diff = nodeIndex = 0) || start.pop())
				) {
					if ((ofType ? nodeName(node, name) : node.nodeType === 1) && ++diff) {
						if (useCache) {
							outerCache = node[jQuery2.expando] || (node[jQuery2.expando] = {});
							outerCache[type] = [dirruns, diff];
						}
						if (node === elem) {
							break;
						}
					}
				}
			}
		}
		diff -= last;
		return diff === first || (diff % first === 0 && diff / first >= 0);
	}
});
/** @line 1635 */
(function (s, c, p) {
	var d,
		l,
		h,
		g,
		y,
		v = f !== u ? "nextSibling" : "previousSibling",
		j = s.parentNode,
		w = a && s.nodeName.toLowerCase(),
		M = !p && !a,
		k = !1;
	if (j) {
		if (f) {
			for (; v;) {
				for (h = s; (h = h[v]);) if (a ? S(h, w) : h.nodeType === 1) return !1;
				y = v = e === "only" && !y && "nextSibling";
			}
			return !0;
		}
		if (((y = [u ? j.firstChild : j.lastChild]), u && M)) {
			for (
				l = j[i.expando] || (j[i.expando] = {}),
					d = l[e] || [],
					g = d[0] === X && d[1],
					k = g && d[2],
					h = g && j.childNodes[g];
				(h = (++g && h && h[v]) || (k = g = 0) || y.pop());
			)
				if (h.nodeType === 1 && ++k && h === s) {
					l[e] = [X, g, k];
					break;
				}
		} else if (
			(M &&
				((l = s[i.expando] || (s[i.expando] = {})),
				(d = l[e] || []),
				(g = d[0] === X && d[1]),
				(k = g)),
			k === !1)
		)
			for (
				;
				(h = (++g && h && h[v]) || (k = g = 0) || y.pop()) &&
				!(
					(a ? S(h, w) : h.nodeType === 1) &&
					++k &&
					(M && ((l = h[i.expando] || (h[i.expando] = {})), (l[e] = [X, k])), h === s)
				);
			);
		return ((k -= o), k === r || (k % r === 0 && k / r >= 0));
	}
});
/** @line 1635 */
(function (t, n, u) {
	var c,
		l,
		f,
		p,
		d,
		h = o !== s ? "nextSibling" : "previousSibling",
		g = t.parentNode,
		v = a && t.nodeName.toLowerCase(),
		y = !u && !a,
		m = !1;
	if (g) {
		if (o) {
			for (; h;) {
				for (f = t; (f = f[h]);) if (a ? C(f, v) : 1 === f.nodeType) return !1;
				d = h = "only" === e && !d && "nextSibling";
			}
			return !0;
		}
		if (((d = [s ? g.firstChild : g.lastChild]), s && y)) {
			for (
				m =
					(p = (c = (l = g[w.expando] || (g[w.expando] = {}))[e] || [])[0] === ec && c[1]) && c[2],
					f = p && g.childNodes[p];
				(f = (++p && f && f[h]) || (m = p = 0) || d.pop());
			)
				if (1 === f.nodeType && ++m && f === t) {
					l[e] = [ec, p, m];
					break;
				}
		} else if (
			(y && (m = p = (c = (l = t[w.expando] || (t[w.expando] = {}))[e] || [])[0] === ec && c[1]),
			!1 === m)
		)
			for (
				;
				(f = (++p && f && f[h]) || (m = p = 0) || d.pop()) &&
				(!((a ? C(f, v) : 1 === f.nodeType) && ++m) ||
					(y && ((l = f[w.expando] || (f[w.expando] = {}))[e] = [ec, m]), f !== t));
			);
		return (m -= i) === r || (m % r == 0 && m / r >= 0);
	}
});
/** @line 1735 */
(function (pseudo, argument) {
	var fn =
		jQuery2.expr.pseudos[pseudo] ||
		jQuery2.expr.setFilters[pseudo.toLowerCase()] ||
		selectorError("unsupported pseudo: " + pseudo);
	if (fn[jQuery2.expando]) {
		return fn(argument);
	}
	return fn;
});
/** @line 1735 */
(function (e, t) {
	var n = i.expr.pseudos[e] || i.expr.setFilters[e.toLowerCase()] || Te("unsupported pseudo: " + e);
	return n[i.expando] ? n(t) : n;
});
/** @line 1759 */
(function (selector) {
	var input = [],
		results = [],
		matcher = compile(selector.replace(rtrimCSS, "$1"));
	return matcher[jQuery2.expando]
		? markFunction(function (seed, matches2, _context, xml) {
				var elem,
					unmatched = matcher(seed, null, xml, []),
					i2 = seed.length;
				while (i2--) {
					if ((elem = unmatched[i2])) {
						seed[i2] = !(matches2[i2] = elem);
					}
				}
			})
		: function (elem, _context, xml) {
				input[0] = elem;
				matcher(input, null, xml, results);
				input[0] = null;
				return !results.pop();
			};
});
/** @line 1759 */
(function (e) {
	var t = [],
		n = [],
		r = it(e.replace(be, "$1"));
	return r[i.expando]
		? W(function (o, f, u, a) {
				for (var s, c = r(o, null, a, []), p = o.length; p--;) (s = c[p]) && (o[p] = !(f[p] = s));
			})
		: function (o, f, u) {
				return ((t[0] = o), r(t, null, u, n), (t[0] = null), !n.pop());
			};
});
/** @line 1769 */
(function (seed, matches2, _context, xml) {
	var elem,
		unmatched = matcher(seed, null, xml, []),
		i2 = seed.length;
	while (i2--) {
		if ((elem = unmatched[i2])) {
			seed[i2] = !(matches2[i2] = elem);
		}
	}
});
/** @line 1769 */
(function (o, f, u, a) {
	for (var s, c = r(o, null, a, []), p = o.length; p--;) (s = c[p]) && (o[p] = !(f[p] = s));
});
/** @line 1781 */
(function (elem, _context, xml) {
	input[0] = elem;
	matcher(input, null, xml, results);
	input[0] = null;
	return !results.pop();
});
/** @line 1798 */
(function (text) {
	text = unescapeSelector(text);
	return function (elem) {
		return (elem.textContent || jQuery2.text(elem)).indexOf(text) > -1;
	};
});
/** @line 1798 */
(function (e) {
	return (
		(e = V(e)),
		function (t) {
			return (t.textContent || i.text(t)).indexOf(e) > -1;
		}
	);
});
/** @line 1812 */
(function (lang) {
	if (!ridentifier.test(lang || "")) {
		selectorError("unsupported lang: " + lang);
	}
	lang = unescapeSelector(lang).toLowerCase();
	return function (elem) {
		var elemLang;
		do {
			if (
				(elemLang = documentIsHTML
					? elem.lang
					: elem.getAttribute("xml:lang") || elem.getAttribute("lang"))
			) {
				elemLang = elemLang.toLowerCase();
				return elemLang === lang || elemLang.indexOf(lang + "-") === 0;
			}
		} while ((elem = elem.parentNode) && elem.nodeType === 1);
		return false;
	};
});
/** @line 1812 */
(function (e) {
	return (
		Qn.test(e || "") || Te("unsupported lang: " + e),
		(e = V(e).toLowerCase()),
		function (t) {
			var n;
			do
				if ((n = B ? t.lang : t.getAttribute("xml:lang") || t.getAttribute("lang")))
					return ((n = n.toLowerCase()), n === e || n.indexOf(e + "-") === 0);
			while ((t = t.parentNode) && t.nodeType === 1);
			return !1;
		}
	);
});
/** @line 1812 */
(function (e) {
	return (
		eg.test(e || "") || X("unsupported lang: " + e),
		(e = B(e).toLowerCase()),
		function (t) {
			var n;
			do
				if ((n = eu ? t.lang : t.getAttribute("xml:lang") || t.getAttribute("lang")))
					return (n = n.toLowerCase()) === e || 0 === n.indexOf(e + "-");
			while ((t = t.parentNode) && 1 === t.nodeType);
			return !1;
		}
	);
});
/** @line 1819 */
(function (elem) {
	var elemLang;
	do {
		if (
			(elemLang = documentIsHTML
				? elem.lang
				: elem.getAttribute("xml:lang") || elem.getAttribute("lang"))
		) {
			elemLang = elemLang.toLowerCase();
			return elemLang === lang || elemLang.indexOf(lang + "-") === 0;
		}
	} while ((elem = elem.parentNode) && elem.nodeType === 1);
	return false;
});
/** @line 1819 */
(function (t) {
	var n;
	do
		if ((n = B ? t.lang : t.getAttribute("xml:lang") || t.getAttribute("lang")))
			return ((n = n.toLowerCase()), n === e || n.indexOf(e + "-") === 0);
	while ((t = t.parentNode) && t.nodeType === 1);
	return !1;
});
/** @line 1819 */
(function (t) {
	var n;
	do
		if ((n = eu ? t.lang : t.getAttribute("xml:lang") || t.getAttribute("lang")))
			return (n = n.toLowerCase()) === e || 0 === n.indexOf(e + "-");
	while ((t = t.parentNode) && 1 === t.nodeType);
	return !1;
});
/** @line 1942 */
(function (matchIndexes, length, argument) {
	var i2;
	if (argument < 0) {
		i2 = argument + length;
	} else if (argument > length) {
		i2 = length;
	} else {
		i2 = argument;
	}
	for (; --i2 >= 0;) {
		matchIndexes.push(i2);
	}
	return matchIndexes;
});
/** @line 1942 */
(function (e, t, n) {
	var r;
	for (n < 0 ? (r = n + t) : n > t ? (r = t) : (r = n); --r >= 0;) e.push(r);
	return e;
});
/** @line 1942 */
(function (e, t, n) {
	var r;
	for (r = n < 0 ? n + t : n > t ? t : n; --r >= 0;) e.push(r);
	return e;
});
/** @line 1959 */
(function (matchIndexes, length, argument) {
	var i2 = argument < 0 ? argument + length : argument;
	for (; ++i2 < length;) {
		matchIndexes.push(i2);
	}
	return matchIndexes;
});
/** @line 1959 */
(function (e, t, n) {
	for (var r = n < 0 ? n + t : n; ++r < t;) e.push(r);
	return e;
});
/** @line 1984 */
(function addCombinator(matcher, combinator, base) {
	var dir2 = combinator.dir,
		skip = combinator.next,
		key = skip || dir2,
		checkNonElements = base && key === "parentNode",
		doneName = done++;
	return combinator.first
		? // Check against closest ancestor/preceding element
			function (elem, context, xml) {
				while ((elem = elem[dir2])) {
					if (elem.nodeType === 1 || checkNonElements) {
						return matcher(elem, context, xml);
					}
				}
				return false;
			}
		: // Check against all ancestor/preceding elements
			function (elem, context, xml) {
				var oldCache,
					outerCache,
					newCache = [dirruns, doneName];
				if (xml) {
					while ((elem = elem[dir2])) {
						if (elem.nodeType === 1 || checkNonElements) {
							if (matcher(elem, context, xml)) {
								return true;
							}
						}
					}
				} else {
					while ((elem = elem[dir2])) {
						if (elem.nodeType === 1 || checkNonElements) {
							outerCache = elem[jQuery2.expando] || (elem[jQuery2.expando] = {});
							if (skip && nodeName(elem, skip)) {
								elem = elem[dir2] || elem;
							} else if (
								(oldCache = outerCache[key]) &&
								oldCache[0] === dirruns &&
								oldCache[1] === doneName
							) {
								return (newCache[2] = oldCache[2]);
							} else {
								outerCache[key] = newCache;
								if ((newCache[2] = matcher(elem, context, xml))) {
									return true;
								}
							}
						}
					}
				}
				return false;
			};
});
/** @line 1984 */
(function Ie(e, t, n) {
	var r = t.dir,
		o = t.next,
		f = o || r,
		u = n && f === "parentNode",
		a = Xn++;
	return t.first
		? function (s, c, p) {
				for (; (s = s[r]);) if (s.nodeType === 1 || u) return e(s, c, p);
				return !1;
			}
		: function (s, c, p) {
				var d,
					l,
					h = [X, a];
				if (p) {
					for (; (s = s[r]);) if ((s.nodeType === 1 || u) && e(s, c, p)) return !0;
				} else
					for (; (s = s[r]);)
						if (s.nodeType === 1 || u)
							if (((l = s[i.expando] || (s[i.expando] = {})), o && S(s, o))) s = s[r] || s;
							else {
								if ((d = l[f]) && d[0] === X && d[1] === a) return (h[2] = d[2]);
								if (((l[f] = h), (h[2] = e(s, c, p)))) return !0;
							}
				return !1;
			};
});
/** @line 1984 */
(function eA(e, t, n) {
	var r = t.dir,
		i = t.next,
		o = i || r,
		s = n && "parentNode" === o,
		a = el++;
	return t.first
		? function (t, n, i) {
				for (; (t = t[r]);) if (1 === t.nodeType || s) return e(t, n, i);
				return !1;
			}
		: function (t, n, u) {
				var c,
					l,
					f = [ec, a];
				if (u) {
					for (; (t = t[r]);) if ((1 === t.nodeType || s) && e(t, n, u)) return !0;
				} else
					for (; (t = t[r]);)
						if (1 === t.nodeType || s)
							if (((l = t[w.expando] || (t[w.expando] = {})), i && C(t, i))) t = t[r] || t;
							else {
								if ((c = l[o]) && c[0] === ec && c[1] === a) return (f[2] = c[2]);
								if (((l[o] = f), (f[2] = e(t, n, u)))) return !0;
							}
				return !1;
			};
});
/** @line 1994 */
(function (elem, context, xml) {
	while ((elem = elem[dir2])) {
		if (elem.nodeType === 1 || checkNonElements) {
			return matcher(elem, context, xml);
		}
	}
	return false;
});
/** @line 2004 */
(function (elem, context, xml) {
	var oldCache,
		outerCache,
		newCache = [dirruns, doneName];
	if (xml) {
		while ((elem = elem[dir2])) {
			if (elem.nodeType === 1 || checkNonElements) {
				if (matcher(elem, context, xml)) {
					return true;
				}
			}
		}
	} else {
		while ((elem = elem[dir2])) {
			if (elem.nodeType === 1 || checkNonElements) {
				outerCache = elem[jQuery2.expando] || (elem[jQuery2.expando] = {});
				if (skip && nodeName(elem, skip)) {
					elem = elem[dir2] || elem;
				} else if (
					(oldCache = outerCache[key]) &&
					oldCache[0] === dirruns &&
					oldCache[1] === doneName
				) {
					return (newCache[2] = oldCache[2]);
				} else {
					outerCache[key] = newCache;
					if ((newCache[2] = matcher(elem, context, xml))) {
						return true;
					}
				}
			}
		}
	}
	return false;
});
/** @line 2004 */
(function (s, c, p) {
	var d,
		l,
		h = [X, a];
	if (p) {
		for (; (s = s[r]);) if ((s.nodeType === 1 || u) && e(s, c, p)) return !0;
	} else
		for (; (s = s[r]);)
			if (s.nodeType === 1 || u)
				if (((l = s[i.expando] || (s[i.expando] = {})), o && S(s, o))) s = s[r] || s;
				else {
					if ((d = l[f]) && d[0] === X && d[1] === a) return (h[2] = d[2]);
					if (((l[f] = h), (h[2] = e(s, c, p)))) return !0;
				}
	return !1;
});
/** @line 2004 */
(function (t, n, u) {
	var c,
		l,
		f = [ec, a];
	if (u) {
		for (; (t = t[r]);) if ((1 === t.nodeType || s) && e(t, n, u)) return !0;
	} else
		for (; (t = t[r]);)
			if (1 === t.nodeType || s)
				if (((l = t[w.expando] || (t[w.expando] = {})), i && C(t, i))) t = t[r] || t;
				else {
					if ((c = l[o]) && c[0] === ec && c[1] === a) return (f[2] = c[2]);
					if (((l[o] = f), (f[2] = e(t, n, u)))) return !0;
				}
	return !1;
});
/** @line 2046 */
(function elementMatcher(matchers) {
	return matchers.length > 1
		? function (elem, context, xml) {
				var i2 = matchers.length;
				while (i2--) {
					if (!matchers[i2](elem, context, xml)) {
						return false;
					}
				}
				return true;
			}
		: matchers[0];
});
/** @line 2046 */
(function tt(e) {
	return e.length > 1
		? function (t, n, r) {
				for (var o = e.length; o--;) if (!e[o](t, n, r)) return !1;
				return !0;
			}
		: e[0];
});
/** @line 2048 */
(function (elem, context, xml) {
	var i2 = matchers.length;
	while (i2--) {
		if (!matchers[i2](elem, context, xml)) {
			return false;
		}
	}
	return true;
});
/** @line 2048 */
(function (t, n, r) {
	for (var o = e.length; o--;) if (!e[o](t, n, r)) return !1;
	return !0;
});
/** @line 2060 */
(function multipleContexts(selector, contexts, results) {
	var i2 = 0,
		len = contexts.length;
	for (; i2 < len; i2++) {
		find(selector, contexts[i2], results);
	}
	return results;
});
/** @line 2069 */
(function condense(unmatched, map, filter, context, xml) {
	var elem,
		newUnmatched = [],
		i2 = 0,
		len = unmatched.length,
		mapped = map != null;
	for (; i2 < len; i2++) {
		if ((elem = unmatched[i2])) {
			if (!filter || filter(elem, context, xml)) {
				newUnmatched.push(elem);
				if (mapped) {
					map.push(i2);
				}
			}
		}
	}
	return newUnmatched;
});
/** @line 2069 */
(function _e(e, t, n, r, o) {
	for (var f, u = [], a = 0, s = e.length, c = t != null; a < s; a++)
		(f = e[a]) && (!n || n(f, r, o)) && (u.push(f), c && t.push(a));
	return u;
});
/** @line 2069 */
(function eq(e, t, n, r, i) {
	for (var o, s = [], a = 0, u = e.length, c = null != t; a < u; a++)
		(o = e[a]) && (!n || n(o, r, i)) && (s.push(o), c && t.push(a));
	return s;
});
/** @line 2090 */
(function setMatcher(preFilter2, selector, matcher, postFilter, postFinder, postSelector) {
	if (postFilter && !postFilter[jQuery2.expando]) {
		postFilter = setMatcher(postFilter);
	}
	if (postFinder && !postFinder[jQuery2.expando]) {
		postFinder = setMatcher(postFinder, postSelector);
	}
	return markFunction(function (seed, results, context, xml) {
		var temp,
			i2,
			elem,
			matcherOut,
			preMap = [],
			postMap = [],
			preexisting = results.length,
			elems = seed || multipleContexts(selector || "*", context.nodeType ? [context] : context, []),
			matcherIn =
				preFilter2 && (seed || !selector)
					? condense(elems, preMap, preFilter2, context, xml)
					: elems;
		if (matcher) {
			matcherOut =
				postFinder || (seed ? preFilter2 : preexisting || postFilter)
					? // ...intermediate processing is necessary
						[]
					: // ...otherwise use results directly
						results;
			matcher(matcherIn, matcherOut, context, xml);
		} else {
			matcherOut = matcherIn;
		}
		if (postFilter) {
			temp = condense(matcherOut, postMap);
			postFilter(temp, [], context, xml);
			i2 = temp.length;
			while (i2--) {
				if ((elem = temp[i2])) {
					matcherOut[postMap[i2]] = !(matcherIn[postMap[i2]] = elem);
				}
			}
		}
		if (seed) {
			if (postFinder || preFilter2) {
				if (postFinder) {
					temp = [];
					i2 = matcherOut.length;
					while (i2--) {
						if ((elem = matcherOut[i2])) {
							temp.push((matcherIn[i2] = elem));
						}
					}
					postFinder(null, (matcherOut = []), temp, xml);
				}
				i2 = matcherOut.length;
				while (i2--) {
					if (
						(elem = matcherOut[i2]) &&
						(temp = postFinder ? indexOf.call(seed, elem) : preMap[i2]) > -1
					) {
						seed[temp] = !(results[temp] = elem);
					}
				}
			}
		} else {
			matcherOut = condense(
				matcherOut === results ? matcherOut.splice(preexisting, matcherOut.length) : matcherOut,
			);
			if (postFinder) {
				postFinder(null, results, matcherOut, xml);
			} else {
				push.apply(results, matcherOut);
			}
		}
	});
});
/** @line 2090 */
(function nt(e, t, n, r, o, f) {
	return (
		r && !r[i.expando] && (r = nt(r)),
		o && !o[i.expando] && (o = nt(o, f)),
		W(function (u, a, s, c) {
			var p,
				d,
				l,
				h,
				g = [],
				y = [],
				v = a.length,
				j = u || tr(t || "*", s.nodeType ? [s] : s, []),
				w = e && (u || !t) ? _e(j, g, e, s, c) : j;
			if ((n ? ((h = o || (u ? e : v || r) ? [] : a), n(w, h, s, c)) : (h = w), r))
				for (p = _e(h, y), r(p, [], s, c), d = p.length; d--;)
					(l = p[d]) && (h[y[d]] = !(w[y[d]] = l));
			if (u) {
				if (o || e) {
					if (o) {
						for (p = [], d = h.length; d--;) (l = h[d]) && p.push((w[d] = l));
						o(null, (h = []), p, c);
					}
					for (d = h.length; d--;)
						(l = h[d]) && (p = o ? re.call(u, l) : g[d]) > -1 && (u[p] = !(a[p] = l));
				}
			} else ((h = _e(h === a ? h.splice(v, h.length) : h)), o ? o(null, a, h, c) : _.apply(a, h));
		})
	);
});
/** @line 2097 */
(function (seed, results, context, xml) {
	var temp,
		i2,
		elem,
		matcherOut,
		preMap = [],
		postMap = [],
		preexisting = results.length,
		elems = seed || multipleContexts(selector || "*", context.nodeType ? [context] : context, []),
		matcherIn =
			preFilter2 && (seed || !selector) ? condense(elems, preMap, preFilter2, context, xml) : elems;
	if (matcher) {
		matcherOut =
			postFinder || (seed ? preFilter2 : preexisting || postFilter)
				? // ...intermediate processing is necessary
					[]
				: // ...otherwise use results directly
					results;
		matcher(matcherIn, matcherOut, context, xml);
	} else {
		matcherOut = matcherIn;
	}
	if (postFilter) {
		temp = condense(matcherOut, postMap);
		postFilter(temp, [], context, xml);
		i2 = temp.length;
		while (i2--) {
			if ((elem = temp[i2])) {
				matcherOut[postMap[i2]] = !(matcherIn[postMap[i2]] = elem);
			}
		}
	}
	if (seed) {
		if (postFinder || preFilter2) {
			if (postFinder) {
				temp = [];
				i2 = matcherOut.length;
				while (i2--) {
					if ((elem = matcherOut[i2])) {
						temp.push((matcherIn[i2] = elem));
					}
				}
				postFinder(null, (matcherOut = []), temp, xml);
			}
			i2 = matcherOut.length;
			while (i2--) {
				if (
					(elem = matcherOut[i2]) &&
					(temp = postFinder ? indexOf.call(seed, elem) : preMap[i2]) > -1
				) {
					seed[temp] = !(results[temp] = elem);
				}
			}
		}
	} else {
		matcherOut = condense(
			matcherOut === results ? matcherOut.splice(preexisting, matcherOut.length) : matcherOut,
		);
		if (postFinder) {
			postFinder(null, results, matcherOut, xml);
		} else {
			push.apply(results, matcherOut);
		}
	}
});
/** @line 2097 */
(function (u, a, s, c) {
	var p,
		d,
		l,
		h,
		g = [],
		y = [],
		v = a.length,
		j = u || tr(t || "*", s.nodeType ? [s] : s, []),
		w = e && (u || !t) ? _e(j, g, e, s, c) : j;
	if ((n ? ((h = o || (u ? e : v || r) ? [] : a), n(w, h, s, c)) : (h = w), r))
		for (p = _e(h, y), r(p, [], s, c), d = p.length; d--;) (l = p[d]) && (h[y[d]] = !(w[y[d]] = l));
	if (u) {
		if (o || e) {
			if (o) {
				for (p = [], d = h.length; d--;) (l = h[d]) && p.push((w[d] = l));
				o(null, (h = []), p, c);
			}
			for (d = h.length; d--;)
				(l = h[d]) && (p = o ? re.call(u, l) : g[d]) > -1 && (u[p] = !(a[p] = l));
		}
	} else ((h = _e(h === a ? h.splice(v, h.length) : h)), o ? o(null, a, h, c) : _.apply(a, h));
});
/** @line 2097 */
(function (e, u, c, l) {
	var f,
		p,
		d,
		h,
		g = [],
		v = [],
		y = u.length,
		m =
			e ||
			(function (e, t, n) {
				for (var r = 0, i = t.length; r < i; r++) ew(e, t[r], n);
				return n;
			})(n || "*", c.nodeType ? [c] : c, []),
		x = t && (e || !n) ? eq(m, g, t, c, l) : m;
	if ((r ? r(x, (h = o || (e ? t : y || i) ? [] : u), c, l) : (h = x), i))
		for (f = eq(h, v), i(f, [], c, l), p = f.length; p--;) (d = f[p]) && (h[v[p]] = !(x[v[p]] = d));
	if (e) {
		if (o || t) {
			if (o) {
				for (f = [], p = h.length; p--;) (d = h[p]) && f.push((x[p] = d));
				o(null, (h = []), f, l);
			}
			for (p = h.length; p--;)
				(d = h[p]) && (f = o ? a.call(e, d) : g[p]) > -1 && (e[f] = !(u[f] = d));
		}
	} else ((h = eq(h === u ? h.splice(y, h.length) : h)), o ? o(null, u, h, l) : s.apply(u, h));
});
/** @line 2189 */
(function matcherFromTokens(tokens) {
	var checkContext,
		matcher,
		j,
		len = tokens.length,
		leadingRelative = jQuery2.expr.relative[tokens[0].type],
		implicitRelative = leadingRelative || jQuery2.expr.relative[" "],
		i2 = leadingRelative ? 1 : 0,
		matchContext = addCombinator(
			function (elem) {
				return elem === checkContext;
			},
			implicitRelative,
			true,
		),
		matchAnyContext = addCombinator(
			function (elem) {
				return indexOf.call(checkContext, elem) > -1;
			},
			implicitRelative,
			true,
		),
		matchers = [
			function (elem, context, xml) {
				var ret =
					(!leadingRelative && (xml || context != outermostContext)) ||
					((checkContext = context).nodeType
						? matchContext(elem, context, xml)
						: matchAnyContext(elem, context, xml));
				checkContext = null;
				return ret;
			},
		];
	for (; i2 < len; i2++) {
		if ((matcher = jQuery2.expr.relative[tokens[i2].type])) {
			matchers = [addCombinator(elementMatcher(matchers), matcher)];
		} else {
			matcher = jQuery2.expr.filter[tokens[i2].type].apply(null, tokens[i2].matches);
			if (matcher[jQuery2.expando]) {
				j = ++i2;
				for (; j < len; j++) {
					if (jQuery2.expr.relative[tokens[j].type]) {
						break;
					}
				}
				return setMatcher(
					i2 > 1 && elementMatcher(matchers),
					i2 > 1 &&
						toSelector(
							// If the preceding token was a descendant combinator, insert an implicit any-element `*`
							tokens.slice(0, i2 - 1).concat({ value: tokens[i2 - 2].type === " " ? "*" : "" }),
						).replace(rtrimCSS, "$1"),
					matcher,
					i2 < j && matcherFromTokens(tokens.slice(i2, j)),
					j < len && matcherFromTokens((tokens = tokens.slice(j))),
					j < len && toSelector(tokens),
				);
			}
			matchers.push(matcher);
		}
	}
	return elementMatcher(matchers);
});
/** @line 2189 */
(function rt(e) {
	for (
		var t,
			n,
			r,
			o = e.length,
			f = i.expr.relative[e[0].type],
			u = f || i.expr.relative[" "],
			a = f ? 1 : 0,
			s = Ie(
				function (d) {
					return d === t;
				},
				u,
				!0,
			),
			c = Ie(
				function (d) {
					return re.call(t, d) > -1;
				},
				u,
				!0,
			),
			p = [
				function (d, l, h) {
					var g = (!f && (h || l != Re)) || ((t = l).nodeType ? s(d, l, h) : c(d, l, h));
					return ((t = null), g);
				},
			];
		a < o;
		a++
	)
		if ((n = i.expr.relative[e[a].type])) p = [Ie(tt(p), n)];
		else {
			if (((n = i.expr.filter[e[a].type].apply(null, e[a].matches)), n[i.expando])) {
				for (r = ++a; r < o && !i.expr.relative[e[r].type]; r++);
				return nt(
					a > 1 && tt(p),
					a > 1 &&
						He(e.slice(0, a - 1).concat({ value: e[a - 2].type === " " ? "*" : "" })).replace(
							be,
							"$1",
						),
					n,
					a < r && rt(e.slice(a, r)),
					r < o && rt((e = e.slice(r))),
					r < o && He(e),
				);
			}
			p.push(n);
		}
	return tt(p);
});
/** @line 2203 */
(function (elem, context, xml) {
	var ret =
		(!leadingRelative && (xml || context != outermostContext)) ||
		((checkContext = context).nodeType
			? matchContext(elem, context, xml)
			: matchAnyContext(elem, context, xml));
	checkContext = null;
	return ret;
});
/** @line 2203 */
(function (d, l, h) {
	var g = (!f && (h || l != Re)) || ((t = l).nodeType ? s(d, l, h) : c(d, l, h));
	return ((t = null), g);
});
/** @line 2257 */
(function matcherFromGroupMatchers(elementMatchers, setMatchers) {
	var bySet = setMatchers.length > 0,
		byElement = elementMatchers.length > 0,
		superMatcher = function (seed, context, xml, results, outermost) {
			var elem,
				j = 0,
				i2 = "0",
				matchedCount = 0,
				unmatched = seed && [],
				setMatched = [],
				contextBackup = outermostContext,
				elems = seed || (byElement && jQuery2.expr.find.TAG("*", outermost)),
				dirrunsUnique = (dirruns += contextBackup == null ? 1 : Math.random() || 0.1);
			if (outermost) {
				outermostContext = context == document || context || outermost;
			}
			for (; i2 < elems.length; i2++) {
				elem = elems[i2];
				if (byElement && elem) {
					if (!context && elem.ownerDocument != document) {
						setDocument(elem);
						xml = !documentIsHTML;
					}
					for (j = 0; j < elementMatchers.length; j++) {
						if (elementMatchers[j](elem, context || document, xml)) {
							push.call(results, elem);
							break;
						}
					}
					if (outermost) {
						dirruns = dirrunsUnique;
					}
				}
				if (bySet) {
					if ((elem = j >= elementMatchers.length && elem)) {
						matchedCount--;
					}
					if (seed) {
						unmatched.push(elem);
					}
				}
			}
			matchedCount += i2;
			if (bySet && i2 !== matchedCount) {
				for (j = 0; j < setMatchers.length; j++) {
					setMatchers[j](unmatched, setMatched, context, xml);
				}
				if (seed) {
					if (matchedCount > 0) {
						while (i2--) {
							if (!(unmatched[i2] || setMatched[i2])) {
								setMatched[i2] = pop.call(results);
							}
						}
					}
					setMatched = condense(setMatched);
				}
				push.apply(results, setMatched);
				if (outermost && !seed && setMatched.length > 0 && matchedCount + setMatchers.length > 1) {
					jQuery2.uniqueSort(results);
				}
			}
			if (outermost) {
				dirruns = dirrunsUnique;
				outermostContext = contextBackup;
			}
			return unmatched;
		};
	return bySet ? markFunction(superMatcher) : superMatcher;
});
/** @line 2257 */
(function nr(e, t) {
	var n = t.length > 0,
		r = e.length > 0,
		o = function (f, u, a, s, c) {
			var p,
				d = 0,
				l = "0",
				h = 0,
				g = f && [],
				y = [],
				v = Re,
				j = f || (r && i.expr.find.TAG("*", c)),
				w = (X += v == null ? 1 : Math.random() || 0.1);
			for (c && (Re = u == P || u || c); l < j.length; l++) {
				if (((p = j[l]), r && p)) {
					for (!u && p.ownerDocument != P && (oe(p), (a = !B)), d = 0; d < e.length; d++)
						if (e[d](p, u || P, a)) {
							_.call(s, p);
							break;
						}
					c && (X = w);
				}
				n && ((p = d >= e.length && p) && h--, f && g.push(p));
			}
			if (((h += l), n && l !== h)) {
				for (d = 0; d < t.length; d++) t[d](g, y, u, a);
				if (f) {
					if (h > 0) for (; l--;) g[l] || y[l] || (y[l] = Nn.call(s));
					y = _e(y);
				}
				(_.apply(s, y), c && !f && y.length > 0 && h + t.length > 1 && i.uniqueSort(s));
			}
			return (c && ((X = w), (Re = v)), g);
		};
	return n ? W(o) : o;
});
/** @line 2260 */
(function (seed, context, xml, results, outermost) {
	var elem,
		j = 0,
		i2 = "0",
		matchedCount = 0,
		unmatched = seed && [],
		setMatched = [],
		contextBackup = outermostContext,
		elems = seed || (byElement && jQuery2.expr.find.TAG("*", outermost)),
		dirrunsUnique = (dirruns += contextBackup == null ? 1 : Math.random() || 0.1);
	if (outermost) {
		outermostContext = context == document || context || outermost;
	}
	for (; i2 < elems.length; i2++) {
		elem = elems[i2];
		if (byElement && elem) {
			if (!context && elem.ownerDocument != document) {
				setDocument(elem);
				xml = !documentIsHTML;
			}
			for (j = 0; j < elementMatchers.length; j++) {
				if (elementMatchers[j](elem, context || document, xml)) {
					push.call(results, elem);
					break;
				}
			}
			if (outermost) {
				dirruns = dirrunsUnique;
			}
		}
		if (bySet) {
			if ((elem = j >= elementMatchers.length && elem)) {
				matchedCount--;
			}
			if (seed) {
				unmatched.push(elem);
			}
		}
	}
	matchedCount += i2;
	if (bySet && i2 !== matchedCount) {
		for (j = 0; j < setMatchers.length; j++) {
			setMatchers[j](unmatched, setMatched, context, xml);
		}
		if (seed) {
			if (matchedCount > 0) {
				while (i2--) {
					if (!(unmatched[i2] || setMatched[i2])) {
						setMatched[i2] = pop.call(results);
					}
				}
			}
			setMatched = condense(setMatched);
		}
		push.apply(results, setMatched);
		if (outermost && !seed && setMatched.length > 0 && matchedCount + setMatchers.length > 1) {
			jQuery2.uniqueSort(results);
		}
	}
	if (outermost) {
		dirruns = dirrunsUnique;
		outermostContext = contextBackup;
	}
	return unmatched;
});
/** @line 2260 */
(function (f, u, a, s, c) {
	var p,
		d = 0,
		l = "0",
		h = 0,
		g = f && [],
		y = [],
		v = Re,
		j = f || (r && i.expr.find.TAG("*", c)),
		w = (X += v == null ? 1 : Math.random() || 0.1);
	for (c && (Re = u == P || u || c); l < j.length; l++) {
		if (((p = j[l]), r && p)) {
			for (!u && p.ownerDocument != P && (oe(p), (a = !B)), d = 0; d < e.length; d++)
				if (e[d](p, u || P, a)) {
					_.call(s, p);
					break;
				}
			c && (X = w);
		}
		n && ((p = d >= e.length && p) && h--, f && g.push(p));
	}
	if (((h += l), n && l !== h)) {
		for (d = 0; d < t.length; d++) t[d](g, y, u, a);
		if (f) {
			if (h > 0) for (; l--;) g[l] || y[l] || (y[l] = Nn.call(s));
			y = _e(y);
		}
		(_.apply(s, y), c && !f && y.length > 0 && h + t.length > 1 && i.uniqueSort(s));
	}
	return (c && ((X = w), (Re = v)), g);
});
/** @line 2260 */
(function (e, t, i, o, a) {
	var l,
		f = 0,
		p = "0",
		d = 0,
		h = e && [],
		g = [],
		v = eo,
		y = e || (r && w.expr.find.TAG("*", a)),
		m = (ec += null == v ? 1 : Math.random() || 0.1);
	for (a && (eo = t == es || t || a); p < y.length; p++) {
		if (((l = y[p]), r && l)) {
			for (t || l.ownerDocument == es || (ek(l), (i = !eu)), f = 0; f < c.length; f++)
				if (c[f](l, t || es, i)) {
					s.call(o, l);
					break;
				}
			a && (ec = m);
		}
		n && ((l = f >= c.length && l) && d--, e && h.push(l));
	}
	if (((d += p), n && p !== d)) {
		for (f = 0; f < u.length; f++) u[f](h, g, t, i);
		if (e) {
			if (d > 0) for (; p--;) h[p] || g[p] || (g[p] = j.call(o));
			g = eq(g);
		}
		(s.apply(o, g), a && !e && g.length > 0 && d + u.length > 1 && w.uniqueSort(o));
	}
	return (a && ((ec = m), (eo = v)), h);
});
/** @line 2379 */
(function compile(selector, match) {
	var i2,
		setMatchers = [],
		elementMatchers = [],
		cached = compilerCache[selector + " "];
	if (!cached) {
		if (!match) {
			match = tokenize(selector);
		}
		i2 = match.length;
		while (i2--) {
			cached = matcherFromTokens(match[i2]);
			if (cached[jQuery2.expando]) {
				setMatchers.push(cached);
			} else {
				elementMatchers.push(cached);
			}
		}
		cached = compilerCache(selector, matcherFromGroupMatchers(elementMatchers, setMatchers));
		cached.selector = selector;
	}
	return cached;
});
/** @line 2379 */
(function it(e, t) {
	var n,
		r = [],
		o = [],
		f = Lt[e + " "];
	if (!f) {
		for (t || (t = me(e)), n = t.length; n--;)
			((f = rt(t[n])), f[i.expando] ? r.push(f) : o.push(f));
		((f = Lt(e, nr(o, r))), (f.selector = e));
	}
	return f;
});
/** @line 2379 */
(function eO(e, t) {
	var n,
		r,
		i,
		o,
		u = [],
		c = [],
		l = ep[e + " "];
	if (!l) {
		for (t || (t = G(e)), o = t.length; o--;)
			(l = (function e(t) {
				for (
					var n,
						r,
						i,
						o = t.length,
						u = w.expr.relative[t[0].type],
						c = u || w.expr.relative[" "],
						l = +!!u,
						f = eA(
							function (e) {
								return e === n;
							},
							c,
							!0,
						),
						p = eA(
							function (e) {
								return a.call(n, e) > -1;
							},
							c,
							!0,
						),
						d = [
							function (e, t, r) {
								var i = (!u && (r || t != eo)) || ((n = t).nodeType ? f(e, t, r) : p(e, t, r));
								return ((n = null), i);
							},
						];
					l < o;
					l++
				)
					if ((r = w.expr.relative[t[l].type])) d = [eA(eE(d), r)];
					else {
						if ((r = w.expr.filter[t[l].type].apply(null, t[l].matches))[w.expando]) {
							for (i = ++l; i < o && !w.expr.relative[t[i].type]; i++);
							return (function e(t, n, r, i, o, u) {
								return (
									i && !i[w.expando] && (i = e(i)),
									o && !o[w.expando] && (o = e(o, u)),
									eC(function (e, u, c, l) {
										var f,
											p,
											d,
											h,
											g = [],
											v = [],
											y = u.length,
											m =
												e ||
												(function (e, t, n) {
													for (var r = 0, i = t.length; r < i; r++) ew(e, t[r], n);
													return n;
												})(n || "*", c.nodeType ? [c] : c, []),
											x = t && (e || !n) ? eq(m, g, t, c, l) : m;
										if ((r ? r(x, (h = o || (e ? t : y || i) ? [] : u), c, l) : (h = x), i))
											for (f = eq(h, v), i(f, [], c, l), p = f.length; p--;)
												(d = f[p]) && (h[v[p]] = !(x[v[p]] = d));
										if (e) {
											if (o || t) {
												if (o) {
													for (f = [], p = h.length; p--;) (d = h[p]) && f.push((x[p] = d));
													o(null, (h = []), f, l);
												}
												for (p = h.length; p--;)
													(d = h[p]) && (f = o ? a.call(e, d) : g[p]) > -1 && (e[f] = !(u[f] = d));
											}
										} else
											((h = eq(h === u ? h.splice(y, h.length) : h)),
												o ? o(null, u, h, l) : s.apply(u, h));
									})
								);
							})(
								l > 1 && eE(d),
								l > 1 &&
									Q(t.slice(0, l - 1).concat({ value: " " === t[l - 2].type ? "*" : "" })).replace(
										E,
										"$1",
									),
								r,
								l < i && e(t.slice(l, i)),
								i < o && e((t = t.slice(i))),
								i < o && Q(t),
							);
						}
						d.push(r);
					}
				return eE(d);
			})(t[o]))[w.expando]
				? u.push(l)
				: c.push(l);
		(l = ep(
			e,
			((n = u.length > 0),
			(r = c.length > 0),
			(i = function (e, t, i, o, a) {
				var l,
					f = 0,
					p = "0",
					d = 0,
					h = e && [],
					g = [],
					v = eo,
					y = e || (r && w.expr.find.TAG("*", a)),
					m = (ec += null == v ? 1 : Math.random() || 0.1);
				for (a && (eo = t == es || t || a); p < y.length; p++) {
					if (((l = y[p]), r && l)) {
						for (t || l.ownerDocument == es || (ek(l), (i = !eu)), f = 0; f < c.length; f++)
							if (c[f](l, t || es, i)) {
								s.call(o, l);
								break;
							}
						a && (ec = m);
					}
					n && ((l = f >= c.length && l) && d--, e && h.push(l));
				}
				if (((d += p), n && p !== d)) {
					for (f = 0; f < u.length; f++) u[f](h, g, t, i);
					if (e) {
						if (d > 0) for (; p--;) h[p] || g[p] || (g[p] = j.call(o));
						g = eq(g);
					}
					(s.apply(o, g), a && !e && g.length > 0 && d + u.length > 1 && w.uniqueSort(o));
				}
				return (a && ((ec = m), (eo = v)), h);
			}),
			n ? eC(i) : i),
		)).selector = e;
	}
	return l;
});
/** @line 2420 */
(function select(selector, context, results, seed) {
	var i2,
		tokens,
		token,
		type,
		find2,
		compiled = typeof selector === "function" && selector,
		match = !seed && tokenize((selector = compiled.selector || selector));
	results = results || [];
	if (match.length === 1) {
		tokens = match[0] = match[0].slice(0);
		if (
			tokens.length > 2 &&
			(token = tokens[0]).type === "ID" &&
			context.nodeType === 9 &&
			documentIsHTML &&
			jQuery2.expr.relative[tokens[1].type]
		) {
			context = (jQuery2.expr.find.ID(unescapeSelector(token.matches[0]), context) || [])[0];
			if (!context) {
				return results;
			} else if (compiled) {
				context = context.parentNode;
			}
			selector = selector.slice(tokens.shift().value.length);
		}
		i2 = matchExpr.needsContext.test(selector) ? 0 : tokens.length;
		while (i2--) {
			token = tokens[i2];
			if (jQuery2.expr.relative[(type = token.type)]) {
				break;
			}
			if ((find2 = jQuery2.expr.find[type])) {
				if (
					(seed = find2(
						unescapeSelector(token.matches[0]),
						(rsibling.test(tokens[0].type) && testContext(context.parentNode)) || context,
					))
				) {
					tokens.splice(i2, 1);
					selector = seed.length && toSelector(tokens);
					if (!selector) {
						push.apply(results, seed);
						return results;
					}
					break;
				}
			}
		}
	}
	(compiled || compile(selector, match))(
		seed,
		context,
		!documentIsHTML,
		results,
		!context || (rsibling.test(selector) && testContext(context.parentNode)) || context,
	);
	return results;
});
/** @line 2420 */
(function It(e, t, n, r) {
	var o,
		f,
		u,
		a,
		s,
		c = typeof e == "function" && e,
		p = !r && me((e = c.selector || e));
	if (((n = n || []), p.length === 1)) {
		if (
			((f = p[0] = p[0].slice(0)),
			f.length > 2 &&
				(u = f[0]).type === "ID" &&
				t.nodeType === 9 &&
				B &&
				i.expr.relative[f[1].type])
		) {
			if (((t = (i.expr.find.ID(V(u.matches[0]), t) || [])[0]), t)) c && (t = t.parentNode);
			else return n;
			e = e.slice(f.shift().value.length);
		}
		for (
			o = Ht.needsContext.test(e) ? 0 : f.length;
			o-- && ((u = f[o]), !i.expr.relative[(a = u.type)]);
		)
			if (
				(s = i.expr.find[a]) &&
				(r = s(V(u.matches[0]), (Je.test(f[0].type) && Ke(t.parentNode)) || t))
			) {
				if ((f.splice(o, 1), (e = r.length && He(f)), !e)) return (_.apply(n, r), n);
				break;
			}
	}
	return ((c || it(e, p))(r, t, !B, n, !t || (Je.test(e) && Ke(t.parentNode)) || t), n);
});
/** @line 2420 */
(function eL(e, t, n, r) {
	var i,
		o,
		a,
		u,
		c,
		l = "function" == typeof e && e,
		f = !r && G((e = l.selector || e));
	if (((n = n || []), 1 === f.length)) {
		if (
			(o = f[0] = f[0].slice(0)).length > 2 &&
			"ID" === (a = o[0]).type &&
			9 === t.nodeType &&
			eu &&
			w.expr.relative[o[1].type]
		) {
			if (!(t = (w.expr.find.ID(B(a.matches[0]), t) || [])[0])) return n;
			(l && (t = t.parentNode), (e = e.slice(o.shift().value.length)));
		}
		for (
			i = ev.needsContext.test(e) ? 0 : o.length;
			i-- && ((a = o[i]), !w.expr.relative[(u = a.type)]);
		)
			if (
				(c = w.expr.find[u]) &&
				(r = c(B(a.matches[0]), (N.test(o[0].type) && M(t.parentNode)) || t))
			) {
				if ((o.splice(i, 1), !(e = r.length && Q(o)))) return (s.apply(n, r), n);
				break;
			}
	}
	return ((l || eO(e, f))(r, t, !eu, n, !t || (N.test(e) && M(t.parentNode)) || t), n);
});
/** @line 2508 */
(function dir(elem, dir2, until) {
	var matched = [],
		truncate = until !== void 0;
	while ((elem = elem[dir2]) && elem.nodeType !== 9) {
		if (elem.nodeType === 1) {
			if (truncate && jQuery2(elem).is(until)) {
				break;
			}
			matched.push(elem);
		}
	}
	return matched;
});
/** @line 2508 */
(function fe(e, t, n) {
	for (var r = [], o = n !== void 0; (e = e[t]) && e.nodeType !== 9;)
		if (e.nodeType === 1) {
			if (o && i(e).is(n)) break;
			r.push(e);
		}
	return r;
});
/** @line 2508 */
(function eN(e, t, n) {
	for (var r = [], i = void 0 !== n; (e = e[t]) && 9 !== e.nodeType;)
		if (1 === e.nodeType) {
			if (i && w(e).is(n)) break;
			r.push(e);
		}
	return r;
});
/** @line 2523 */
(function siblings(n, elem) {
	var matched = [];
	for (; n; n = n.nextSibling) {
		if (n.nodeType === 1 && n !== elem) {
			matched.push(n);
		}
	}
	return matched;
});
/** @line 2523 */
(function _t(e, t) {
	for (var n = []; e; e = e.nextSibling) e.nodeType === 1 && e !== t && n.push(e);
	return n;
});
/** @line 2523 */
(function eH(e, t) {
	for (var n = []; e; e = e.nextSibling) 1 === e.nodeType && e !== t && n.push(e);
	return n;
});
/** @line 2548 */
(function winnow(elements, qualifier, not) {
	if (typeof qualifier === "function") {
		return jQuery2.grep(elements, function (elem, i2) {
			return !!qualifier.call(elem, i2, elem) !== not;
		});
	}
	if (qualifier.nodeType) {
		return jQuery2.grep(elements, function (elem) {
			return (elem === qualifier) !== not;
		});
	}
	if (typeof qualifier !== "string") {
		return jQuery2.grep(elements, function (elem) {
			return indexOf.call(qualifier, elem) > -1 !== not;
		});
	}
	return jQuery2.filter(qualifier, elements, not);
});
/** @line 2548 */
(function ot(e, t, n) {
	return typeof t == "function"
		? i.grep(e, function (r, o) {
				return !!t.call(r, o, r) !== n;
			})
		: t.nodeType
			? i.grep(e, function (r) {
					return (r === t) !== n;
				})
			: typeof t != "string"
				? i.grep(e, function (r) {
						return re.call(t, r) > -1 !== n;
					})
				: i.filter(t, e, n);
});
/** @line 2548 */
(function eW(e, t, n) {
	return "function" == typeof t
		? w.grep(e, function (e, r) {
				return !!t.call(e, r, e) !== n;
			})
		: t.nodeType
			? w.grep(e, function (e) {
					return (e === t) !== n;
				})
			: "string" != typeof t
				? w.grep(e, function (e) {
						return a.call(t, e) > -1 !== n;
					})
				: w.filter(t, e, n);
});
/** @line 2573 */
(function (expr, elems, not) {
	var elem = elems[0];
	if (not) {
		expr = ":not(" + expr + ")";
	}
	if (elems.length === 1 && elem.nodeType === 1) {
		return jQuery2.find.matchesSelector(elem, expr) ? [elem] : [];
	}
	return jQuery2.find.matches(
		expr,
		jQuery2.grep(elems, function (elem2) {
			return elem2.nodeType === 1;
		}),
	);
});
/** @line 2573 */
(function (e, t, n) {
	var r = t[0];
	return (
		n && (e = ":not(" + e + ")"),
		t.length === 1 && r.nodeType === 1
			? i.find.matchesSelector(r, e)
				? [r]
				: []
			: i.find.matches(
					e,
					i.grep(t, function (o) {
						return o.nodeType === 1;
					}),
				)
	);
});
/** @line 2573 */
(function (e, t, n) {
	var r = t[0];
	return (n && (e = ":not(" + e + ")"), 1 === t.length && 1 === r.nodeType)
		? w.find.matchesSelector(r, e)
			? [r]
			: []
		: w.find.matches(
				e,
				w.grep(t, function (e) {
					return 1 === e.nodeType;
				}),
			);
});
/** @line 2590 */
(function (selector) {
	var i2,
		ret,
		len = this.length,
		self = this;
	if (typeof selector !== "string") {
		return this.pushStack(
			jQuery2(selector).filter(function () {
				for (i2 = 0; i2 < len; i2++) {
					if (jQuery2.contains(self[i2], this)) {
						return true;
					}
				}
			}),
		);
	}
	ret = this.pushStack([]);
	for (i2 = 0; i2 < len; i2++) {
		jQuery2.find(selector, self[i2], ret);
	}
	return len > 1 ? jQuery2.uniqueSort(ret) : ret;
});
/** @line 2590 */
(function (e) {
	var t,
		n,
		r = this.length,
		o = this;
	if (typeof e != "string")
		return this.pushStack(
			i(e).filter(function () {
				for (t = 0; t < r; t++) if (i.contains(o[t], this)) return !0;
			}),
		);
	for (n = this.pushStack([]), t = 0; t < r; t++) i.find(e, o[t], n);
	return r > 1 ? i.uniqueSort(n) : n;
});
/** @line 2590 */
(function (e) {
	var t,
		n,
		r = this.length,
		i = this;
	if ("string" != typeof e)
		return this.pushStack(
			w(e).filter(function () {
				for (t = 0; t < r; t++) if (w.contains(i[t], this)) return !0;
			}),
		);
	for (n = this.pushStack([]), t = 0; t < r; t++) w.find(e, i[t], n);
	return r > 1 ? w.uniqueSort(n) : n;
});
/** @line 2619 */
(function (selector) {
	return !!winnow(
		this,
		// If this is a positional/relative selector, check membership in the returned set
		// so $("p:first").is("p:last") won't return true for a doc with two "p".
		typeof selector === "string" && rneedsContext.test(selector)
			? jQuery2(selector)
			: selector || [],
		false,
	).length;
});
/** @line 2619 */
(function (e) {
	return !!ot(this, typeof e == "string" && Ft.test(e) ? i(e) : e || [], !1).length;
});
/** @line 2619 */
(function (e) {
	return !!eW(this, "string" == typeof e && eP.test(e) ? w(e) : e || [], !1).length;
});
/** @line 2644 */
(function (selector, context) {
	var match, elem;
	if (!selector) {
		return this;
	}
	if (selector.nodeType) {
		this[0] = selector;
		this.length = 1;
		return this;
	} else if (typeof selector === "function") {
		return rootjQuery.ready !== void 0
			? rootjQuery.ready(selector)
			: // Execute immediately if ready is not present
				selector(jQuery2);
	} else {
		match = selector + "";
		if (isObviousHtml(match)) {
			match = [null, selector, null];
		} else if (typeof selector === "string") {
			match = rhtmlOrId.exec(selector);
		} else {
			return jQuery2.makeArray(selector, this);
		}
		if (match && (match[1] || !context)) {
			if (match[1]) {
				context = context instanceof jQuery2 ? context[0] : context;
				jQuery2.merge(
					this,
					jQuery2.parseHTML(
						match[1],
						context && context.nodeType ? context.ownerDocument || context : document$1,
						true,
					),
				);
				if (rsingleTag.test(match[1]) && jQuery2.isPlainObject(context)) {
					for (match in context) {
						if (typeof this[match] === "function") {
							this[match](context[match]);
						} else {
							this.attr(match, context[match]);
						}
					}
				}
				return this;
			} else {
				elem = document$1.getElementById(match[2]);
				if (elem) {
					this[0] = elem;
					this.length = 1;
				}
				return this;
			}
		} else if (!context || context.jquery) {
			return (context || rootjQuery).find(selector);
		} else {
			return this.constructor(context).find(selector);
		}
	}
});
/** @line 2644 */
(function (e, t) {
	var n, r;
	if (!e) return this;
	if (e.nodeType) return ((this[0] = e), (this.length = 1), this);
	if (typeof e == "function") return Fe.ready !== void 0 ? Fe.ready(e) : e(i);
	if (((n = e + ""), $t(n))) n = [null, e, null];
	else if (typeof e == "string") n = rr.exec(e);
	else return i.makeArray(e, this);
	if (n && (n[1] || !t))
		if (n[1]) {
			if (
				((t = t instanceof i ? t[0] : t),
				i.merge(this, i.parseHTML(n[1], t && t.nodeType ? t.ownerDocument || t : D, !0)),
				Wt.test(n[1]) && i.isPlainObject(t))
			)
				for (n in t) typeof this[n] == "function" ? this[n](t[n]) : this.attr(n, t[n]);
			return this;
		} else return ((r = D.getElementById(n[2])), r && ((this[0] = r), (this.length = 1)), this);
	else return !t || t.jquery ? (t || Fe).find(e) : this.constructor(t).find(e);
});
/** @line 2644 */
(function (e, t) {
	var n, r;
	if (!e) return this;
	if (e.nodeType) return ((this[0] = e), (this.length = 1), this);
	if ("function" == typeof e) return void 0 !== e$.ready ? e$.ready(e) : e(w);
	if (eM((n = e + ""))) n = [null, e, null];
	else {
		if ("string" != typeof e) return w.makeArray(e, this);
		n = eF.exec(e);
	}
	if (n && (n[1] || !t))
		if (!n[1]) return ((r = y.getElementById(n[2])) && ((this[0] = r), (this.length = 1)), this);
		else {
			if (
				((t = t instanceof w ? t[0] : t),
				w.merge(this, w.parseHTML(n[1], t && t.nodeType ? t.ownerDocument || t : y, !0)),
				eR.test(n[1]) && w.isPlainObject(t))
			)
				for (n in t) "function" == typeof this[n] ? this[n](t[n]) : this.attr(n, t[n]);
			return this;
		}
	return !t || t.jquery ? (t || e$).find(e) : this.constructor(t).find(e);
});
/** @line 2761 */
(function (target) {
	var targets = jQuery2(target, this),
		l = targets.length;
	return this.filter(function () {
		var i2 = 0;
		for (; i2 < l; i2++) {
			if (jQuery2.contains(this, targets[i2])) {
				return true;
			}
		}
	});
});
/** @line 2761 */
(function (e) {
	var t = i(e, this),
		n = t.length;
	return this.filter(function () {
		for (var r = 0; r < n; r++) if (i.contains(this, t[r])) return !0;
	});
});
/** @line 2775 */
(function (selectors, context) {
	var cur,
		i2 = 0,
		l = this.length,
		matched = [],
		targets = typeof selectors !== "string" && jQuery2(selectors);
	if (!rneedsContext.test(selectors)) {
		for (; i2 < l; i2++) {
			for (cur = this[i2]; cur && cur !== context; cur = cur.parentNode) {
				if (
					cur.nodeType < 11 &&
					(targets
						? targets.index(cur) > -1
						: // Don't pass non-elements to jQuery#find
							cur.nodeType === 1 && jQuery2.find.matchesSelector(cur, selectors))
				) {
					matched.push(cur);
					break;
				}
			}
		}
	}
	return this.pushStack(matched.length > 1 ? jQuery2.uniqueSort(matched) : matched);
});
/** @line 2775 */
(function (e, t) {
	var n,
		r = 0,
		o = this.length,
		f = [],
		u = typeof e != "string" && i(e);
	if (!Ft.test(e)) {
		for (; r < o; r++)
			for (n = this[r]; n && n !== t; n = n.parentNode)
				if (
					n.nodeType < 11 &&
					(u ? u.index(n) > -1 : n.nodeType === 1 && i.find.matchesSelector(n, e))
				) {
					f.push(n);
					break;
				}
	}
	return this.pushStack(f.length > 1 ? i.uniqueSort(f) : f);
});
/** @line 2775 */
(function (e, t) {
	var n,
		r = 0,
		i = this.length,
		o = [],
		s = "string" != typeof e && w(e);
	if (!eP.test(e)) {
		for (; r < i; r++)
			for (n = this[r]; n && n !== t; n = n.parentNode)
				if (
					n.nodeType < 11 &&
					(s ? s.index(n) > -1 : 1 === n.nodeType && w.find.matchesSelector(n, e))
				) {
					o.push(n);
					break;
				}
	}
	return this.pushStack(o.length > 1 ? w.uniqueSort(o) : o);
});
/** @line 2806 */
(function (elem) {
	if (!elem) {
		return this[0] && this[0].parentNode ? this.first().prevAll().length : -1;
	}
	if (typeof elem === "string") {
		return indexOf.call(jQuery2(elem), this[0]);
	}
	return indexOf.call(
		this,
		// If it receives a jQuery object, the first element is used
		elem.jquery ? elem[0] : elem,
	);
});
/** @line 2806 */
(function (e) {
	return e
		? typeof e == "string"
			? re.call(i(e), this[0])
			: re.call(this, e.jquery ? e[0] : e)
		: this[0] && this[0].parentNode
			? this.first().prevAll().length
			: -1;
});
/** @line 2806 */
(function (e) {
	return e
		? "string" == typeof e
			? a.call(w(e), this[0])
			: a.call(this, e.jquery ? e[0] : e)
		: this[0] && this[0].parentNode
			? this.first().prevAll().length
			: -1;
});
/** @line 2881 */
(function (elem) {
	if (
		elem.contentDocument != null && // Support: IE 11+
		// <object> elements with no `data` attribute has an object
		// `contentDocument` with a `null` prototype.
		getProto(elem.contentDocument)
	) {
		return elem.contentDocument;
	}
	if (nodeName(elem, "template")) {
		elem = elem.content || elem;
	}
	return jQuery2.merge([], elem.childNodes);
});
/** @line 2881 */
(function (e) {
	return e.contentDocument != null && Ct(e.contentDocument)
		? e.contentDocument
		: (S(e, "template") && (e = e.content || e), i.merge([], e.childNodes));
});
/** @line 2881 */
(function (e) {
	return null != e.contentDocument && r(e.contentDocument)
		? e.contentDocument
		: (C(e, "template") && (e = e.content || e), w.merge([], e.childNodes));
});
/** @line 2901 */
(function (name, fn) {
	jQuery2.fn[name] = function (until, selector) {
		var matched = jQuery2.map(this, fn, until);
		if (name.slice(-5) !== "Until") {
			selector = until;
		}
		if (selector && typeof selector === "string") {
			matched = jQuery2.filter(selector, matched);
		}
		if (this.length > 1) {
			if (!guaranteedUnique[name]) {
				jQuery2.uniqueSort(matched);
			}
			if (rparentsprev.test(name)) {
				matched.reverse();
			}
		}
		return this.pushStack(matched);
	};
});
/** @line 2901 */
(function (e, t) {
	i.fn[e] = function (n, r) {
		var o = i.map(this, t, n);
		return (
			e.slice(-5) !== "Until" && (r = n),
			r && typeof r == "string" && (o = i.filter(r, o)),
			this.length > 1 && (fr[e] || i.uniqueSort(o), or.test(e) && o.reverse()),
			this.pushStack(o)
		);
	};
});
/** @line 2901 */
(function (e, t) {
	w.fn[e] = function (n, r) {
		var i = w.map(this, t, n);
		return (
			"Until" !== e.slice(-5) && (r = n),
			r && "string" == typeof r && (i = w.filter(r, i)),
			this.length > 1 && (e_[e] || w.uniqueSort(i), eI.test(e) && i.reverse()),
			this.pushStack(i)
		);
	};
});
/** @line 2902 */
(function (until, selector) {
	var matched = jQuery2.map(this, fn, until);
	if (name.slice(-5) !== "Until") {
		selector = until;
	}
	if (selector && typeof selector === "string") {
		matched = jQuery2.filter(selector, matched);
	}
	if (this.length > 1) {
		if (!guaranteedUnique[name]) {
			jQuery2.uniqueSort(matched);
		}
		if (rparentsprev.test(name)) {
			matched.reverse();
		}
	}
	return this.pushStack(matched);
});
/** @line 2902 */
(function (n, r) {
	var o = i.map(this, t, n);
	return (
		e.slice(-5) !== "Until" && (r = n),
		r && typeof r == "string" && (o = i.filter(r, o)),
		this.length > 1 && (fr[e] || i.uniqueSort(o), or.test(e) && o.reverse()),
		this.pushStack(o)
	);
});
/** @line 2902 */
(function (n, r) {
	var i = w.map(this, t, n);
	return (
		"Until" !== e.slice(-5) && (r = n),
		r && "string" == typeof r && (i = w.filter(r, i)),
		this.length > 1 && (e_[e] || w.uniqueSort(i), eI.test(e) && i.reverse()),
		this.pushStack(i)
	);
});
/** @line 2931 */
(function createOptions(options) {
	var object = {};
	jQuery2.each(options.match(rnothtmlwhite) || [], function (_, flag) {
		object[flag] = true;
	});
	return object;
});
/** @line 2931 */
(function ur(e) {
	var t = {};
	return (
		i.each(e.match(F) || [], function (n, r) {
			t[r] = !0;
		}),
		t
	);
});
/** @line 2961 */
(function (options) {
	options = typeof options === "string" ? createOptions(options) : jQuery2.extend({}, options);
	var firing,
		memory,
		fired,
		locked,
		list = [],
		queue = [],
		firingIndex = -1,
		fire = function () {
			locked = locked || options.once;
			fired = firing = true;
			for (; queue.length; firingIndex = -1) {
				memory = queue.shift();
				while (++firingIndex < list.length) {
					if (list[firingIndex].apply(memory[0], memory[1]) === false && options.stopOnFalse) {
						firingIndex = list.length;
						memory = false;
					}
				}
			}
			if (!options.memory) {
				memory = false;
			}
			firing = false;
			if (locked) {
				if (memory) {
					list = [];
				} else {
					list = "";
				}
			}
		},
		self = {
			// Add a callback or a collection of callbacks to the list
			add: function () {
				if (list) {
					if (memory && !firing) {
						firingIndex = list.length - 1;
						queue.push(memory);
					}
					(function add(args) {
						jQuery2.each(args, function (_, arg) {
							if (typeof arg === "function") {
								if (!options.unique || !self.has(arg)) {
									list.push(arg);
								}
							} else if (arg && arg.length && toType(arg) !== "string") {
								add(arg);
							}
						});
					})(arguments);
					if (memory && !firing) {
						fire();
					}
				}
				return this;
			},
			// Remove a callback from the list
			remove: function () {
				jQuery2.each(arguments, function (_, arg) {
					var index;
					while ((index = jQuery2.inArray(arg, list, index)) > -1) {
						list.splice(index, 1);
						if (index <= firingIndex) {
							firingIndex--;
						}
					}
				});
				return this;
			},
			// Check if a given callback is in the list.
			// If no argument is given, return whether or not list has callbacks attached.
			has: function (fn) {
				return fn ? jQuery2.inArray(fn, list) > -1 : list.length > 0;
			},
			// Remove all callbacks from the list
			empty: function () {
				if (list) {
					list = [];
				}
				return this;
			},
			// Disable .fire and .add
			// Abort any current/pending executions
			// Clear all callbacks and values
			disable: function () {
				locked = queue = [];
				list = memory = "";
				return this;
			},
			disabled: function () {
				return !list;
			},
			// Disable .fire
			// Also disable .add unless we have memory (since it would have no effect)
			// Abort any pending executions
			lock: function () {
				locked = queue = [];
				if (!memory && !firing) {
					list = memory = "";
				}
				return this;
			},
			locked: function () {
				return !!locked;
			},
			// Call all callbacks with the given context and arguments
			fireWith: function (context, args) {
				if (!locked) {
					args = args || [];
					args = [context, args.slice ? args.slice() : args];
					queue.push(args);
					if (!firing) {
						fire();
					}
				}
				return this;
			},
			// Call all the callbacks with the given arguments
			fire: function () {
				self.fireWith(this, arguments);
				return this;
			},
			// To know if the callbacks have already been called at least once
			fired: function () {
				return !!fired;
			},
		};
	return self;
});
/** @line 2961 */
(function (e) {
	e = typeof e == "string" ? ur(e) : i.extend({}, e);
	var t,
		n,
		r,
		o,
		f = [],
		u = [],
		a = -1,
		s = function () {
			for (o = o || e.once, r = t = !0; u.length; a = -1)
				for (n = u.shift(); ++a < f.length;)
					f[a].apply(n[0], n[1]) === !1 && e.stopOnFalse && ((a = f.length), (n = !1));
			(e.memory || (n = !1), (t = !1), o && (n ? (f = []) : (f = "")));
		},
		c = {
			add: function () {
				return (
					f &&
						(n && !t && ((a = f.length - 1), u.push(n)),
						(function p(d) {
							i.each(d, function (l, h) {
								typeof h == "function"
									? (!e.unique || !c.has(h)) && f.push(h)
									: h && h.length && ye(h) !== "string" && p(h);
							});
						})(arguments),
						n && !t && s()),
					this
				);
			},
			remove: function () {
				return (
					i.each(arguments, function (p, d) {
						for (var l; (l = i.inArray(d, f, l)) > -1;) (f.splice(l, 1), l <= a && a--);
					}),
					this
				);
			},
			has: function (p) {
				return p ? i.inArray(p, f) > -1 : f.length > 0;
			},
			empty: function () {
				return (f && (f = []), this);
			},
			disable: function () {
				return ((o = u = []), (f = n = ""), this);
			},
			disabled: function () {
				return !f;
			},
			lock: function () {
				return ((o = u = []), !n && !t && (f = n = ""), this);
			},
			locked: function () {
				return !!o;
			},
			fireWith: function (p, d) {
				return (
					o || ((d = d || []), (d = [p, d.slice ? d.slice() : d]), u.push(d), t || s()), this
				);
			},
			fire: function () {
				return (c.fireWith(this, arguments), this);
			},
			fired: function () {
				return !!r;
			},
		};
	return c;
});
/** @line 2961 */
(function (e) {
	e =
		"string" == typeof e
			? ((t = e),
				(n = {}),
				w.each(t.match(J) || [], function (e, t) {
					n[t] = !0;
				}),
				n)
			: w.extend({}, e);
	var t,
		n,
		r,
		i,
		o,
		s,
		a = [],
		u = [],
		c = -1,
		l = function () {
			for (s = s || e.once, o = r = !0; u.length; c = -1)
				for (i = u.shift(); ++c < a.length;)
					!1 === a[c].apply(i[0], i[1]) && e.stopOnFalse && ((c = a.length), (i = !1));
			(e.memory || (i = !1), (r = !1), s && (a = i ? [] : ""));
		},
		f = {
			add: function () {
				return (
					a &&
						(i && !r && ((c = a.length - 1), u.push(i)),
						!(function t(n) {
							w.each(n, function (n, r) {
								"function" == typeof r
									? (e.unique && f.has(r)) || a.push(r)
									: r && r.length && "string" !== h(r) && t(r);
							});
						})(arguments),
						i && !r && l()),
					this
				);
			},
			remove: function () {
				return (
					w.each(arguments, function (e, t) {
						for (var n; (n = w.inArray(t, a, n)) > -1;) (a.splice(n, 1), n <= c && c--);
					}),
					this
				);
			},
			has: function (e) {
				return e ? w.inArray(e, a) > -1 : a.length > 0;
			},
			empty: function () {
				return (a && (a = []), this);
			},
			disable: function () {
				return ((s = u = []), (a = i = ""), this);
			},
			disabled: function () {
				return !a;
			},
			lock: function () {
				return ((s = u = []), i || r || (a = i = ""), this);
			},
			locked: function () {
				return !!s;
			},
			fireWith: function (e, t) {
				return (!s && ((t = [e, (t = t || []).slice ? t.slice() : t]), u.push(t), r || l()), this);
			},
			fire: function () {
				return (f.fireWith(this, arguments), this);
			},
			fired: function () {
				return !!o;
			},
		};
	return f;
});
/** @line 2991 */
(function () {
	locked = locked || options.once;
	fired = firing = true;
	for (; queue.length; firingIndex = -1) {
		memory = queue.shift();
		while (++firingIndex < list.length) {
			if (list[firingIndex].apply(memory[0], memory[1]) === false && options.stopOnFalse) {
				firingIndex = list.length;
				memory = false;
			}
		}
	}
	if (!options.memory) {
		memory = false;
	}
	firing = false;
	if (locked) {
		if (memory) {
			list = [];
		} else {
			list = "";
		}
	}
});
/** @line 2991 */
(function () {
	for (o = o || e.once, r = t = !0; u.length; a = -1)
		for (n = u.shift(); ++a < f.length;)
			f[a].apply(n[0], n[1]) === !1 && e.stopOnFalse && ((a = f.length), (n = !1));
	(e.memory || (n = !1), (t = !1), o && (n ? (f = []) : (f = "")));
});
/** @line 2991 */
(function () {
	for (s = s || e.once, o = r = !0; u.length; c = -1)
		for (i = u.shift(); ++c < a.length;)
			!1 === a[c].apply(i[0], i[1]) && e.stopOnFalse && ((c = a.length), (i = !1));
	(e.memory || (i = !1), (r = !1), s && (a = i ? [] : ""));
});
/** @line 3039 */
(function () {
	if (list) {
		if (memory && !firing) {
			firingIndex = list.length - 1;
			queue.push(memory);
		}
		(function add(args) {
			jQuery2.each(args, function (_, arg) {
				if (typeof arg === "function") {
					if (!options.unique || !self.has(arg)) {
						list.push(arg);
					}
				} else if (arg && arg.length && toType(arg) !== "string") {
					add(arg);
				}
			});
		})(arguments);
		if (memory && !firing) {
			fire();
		}
	}
	return this;
});
/** @line 3039 */
(function () {
	return (
		f &&
			(n && !t && ((a = f.length - 1), u.push(n)),
			(function p(d) {
				i.each(d, function (l, h) {
					typeof h == "function"
						? (!e.unique || !c.has(h)) && f.push(h)
						: h && h.length && ye(h) !== "string" && p(h);
				});
			})(arguments),
			n && !t && s()),
		this
	);
});
/** @line 3039 */
(function () {
	return (
		a &&
			(i && !r && ((c = a.length - 1), u.push(i)),
			!(function t(n) {
				w.each(n, function (n, r) {
					"function" == typeof r
						? (e.unique && f.has(r)) || a.push(r)
						: r && r.length && "string" !== h(r) && t(r);
				});
			})(arguments),
			i && !r && l()),
		this
	);
});
/** @line 3039 */
(function t(n) {
	w.each(n, function (n, r) {
		"function" == typeof r
			? (e.unique && f.has(r)) || a.push(r)
			: r && r.length && "string" !== h(r) && t(r);
	});
});
/** @line 3048 */
(function add(args) {
	jQuery2.each(args, function (_, arg) {
		if (typeof arg === "function") {
			if (!options.unique || !self.has(arg)) {
				list.push(arg);
			}
		} else if (arg && arg.length && toType(arg) !== "string") {
			add(arg);
		}
	});
});
/** @line 3048 */
(function p(d) {
	i.each(d, function (l, h) {
		typeof h == "function"
			? (!e.unique || !c.has(h)) && f.push(h)
			: h && h.length && ye(h) !== "string" && p(h);
	});
});
/** @line 3049 */
(function (_, arg) {
	if (typeof arg === "function") {
		if (!options.unique || !self.has(arg)) {
			list.push(arg);
		}
	} else if (arg && arg.length && toType(arg) !== "string") {
		add(arg);
	}
});
/** @line 3049 */
(function (l, h) {
	typeof h == "function"
		? (!e.unique || !c.has(h)) && f.push(h)
		: h && h.length && ye(h) !== "string" && p(h);
});
/** @line 3049 */
(function (n, r) {
	"function" == typeof r
		? (e.unique && f.has(r)) || a.push(r)
		: r && r.length && "string" !== h(r) && t(r);
});
/** @line 3070 */
(function () {
	jQuery2.each(arguments, function (_, arg) {
		var index;
		while ((index = jQuery2.inArray(arg, list, index)) > -1) {
			list.splice(index, 1);
			if (index <= firingIndex) {
				firingIndex--;
			}
		}
	});
	return this;
});
/** @line 3070 */
(function () {
	return (
		i.each(arguments, function (p, d) {
			for (var l; (l = i.inArray(d, f, l)) > -1;) (f.splice(l, 1), l <= a && a--);
		}),
		this
	);
});
/** @line 3071 */
(function (_, arg) {
	var index;
	while ((index = jQuery2.inArray(arg, list, index)) > -1) {
		list.splice(index, 1);
		if (index <= firingIndex) {
			firingIndex--;
		}
	}
});
/** @line 3071 */
(function (p, d) {
	for (var l; (l = i.inArray(d, f, l)) > -1;) (f.splice(l, 1), l <= a && a--);
});
/** @line 3128 */
(function (context, args) {
	if (!locked) {
		args = args || [];
		args = [context, args.slice ? args.slice() : args];
		queue.push(args);
		if (!firing) {
			fire();
		}
	}
	return this;
});
/** @line 3128 */
(function (p, d) {
	return (o || ((d = d || []), (d = [p, d.slice ? d.slice() : d]), u.push(d), t || s()), this);
});
/** @line 3128 */
(function (e, t) {
	return (!s && ((t = [e, (t = t || []).slice ? t.slice() : t]), u.push(t), r || l()), this);
});
/** @line 3162 */
(function adoptValue(value, resolve, reject, noValue) {
	var method;
	try {
		if (value && typeof (method = value.promise) === "function") {
			method.call(value).done(resolve).fail(reject);
		} else if (value && typeof (method = value.then) === "function") {
			method.call(value, resolve, reject);
		} else {
			resolve.apply(void 0, [value].slice(noValue));
		}
	} catch (value2) {
		reject(value2);
	}
});
/** @line 3162 */
(function Bt(e, t, n, r) {
	var o;
	try {
		e && typeof (o = e.promise) == "function"
			? o.call(e).done(t).fail(n)
			: e && typeof (o = e.then) == "function"
				? o.call(e, t, n)
				: t.apply(void 0, [e].slice(r));
	} catch (f) {
		n(f);
	}
});
/** @line 3162 */
(function ez(e, t, n, r) {
	var i;
	try {
		e && "function" == typeof (i = e.promise)
			? i.call(e).done(t).fail(n)
			: e && "function" == typeof (i = e.then)
				? i.call(e, t, n)
				: t.apply(void 0, [e].slice(r));
	} catch (e) {
		n(e);
	}
});
/** @line 3194 */
(function (func) {
	var tuples = [
			// action, add listener, callbacks,
			// ... .then handlers, argument index, [final state]
			["notify", "progress", jQuery2.Callbacks("memory"), jQuery2.Callbacks("memory"), 2],
			[
				"resolve",
				"done",
				jQuery2.Callbacks("once memory"),
				jQuery2.Callbacks("once memory"),
				0,
				"resolved",
			],
			[
				"reject",
				"fail",
				jQuery2.Callbacks("once memory"),
				jQuery2.Callbacks("once memory"),
				1,
				"rejected",
			],
		],
		state = "pending",
		promise = {
			state: function () {
				return state;
			},
			always: function () {
				deferred.done(arguments).fail(arguments);
				return this;
			},
			catch: function (fn) {
				return promise.then(null, fn);
			},
			// Keep pipe for back-compat
			pipe: function () {
				var fns = arguments;
				return jQuery2
					.Deferred(function (newDefer) {
						jQuery2.each(tuples, function (_i, tuple) {
							var fn = typeof fns[tuple[4]] === "function" && fns[tuple[4]];
							deferred[tuple[1]](function () {
								var returned = fn && fn.apply(this, arguments);
								if (returned && typeof returned.promise === "function") {
									returned
										.promise()
										.progress(newDefer.notify)
										.done(newDefer.resolve)
										.fail(newDefer.reject);
								} else {
									newDefer[tuple[0] + "With"](this, fn ? [returned] : arguments);
								}
							});
						});
						fns = null;
					})
					.promise();
			},
			then: function (onFulfilled, onRejected, onProgress) {
				var maxDepth = 0;
				function resolve(depth, deferred2, handler, special) {
					return function () {
						var that = this,
							args = arguments,
							mightThrow = function () {
								var returned, then;
								if (depth < maxDepth) {
									return;
								}
								returned = handler.apply(that, args);
								if (returned === deferred2.promise()) {
									throw new TypeError("Thenable self-resolution");
								}
								then =
									returned && // Support: Promises/A+ section 2.3.4
									// https://promisesaplus.com/#point-64
									// Only check objects and functions for thenability
									(typeof returned === "object" || typeof returned === "function") &&
									returned.then;
								if (typeof then === "function") {
									if (special) {
										then.call(
											returned,
											resolve(maxDepth, deferred2, Identity, special),
											resolve(maxDepth, deferred2, Thrower, special),
										);
									} else {
										maxDepth++;
										then.call(
											returned,
											resolve(maxDepth, deferred2, Identity, special),
											resolve(maxDepth, deferred2, Thrower, special),
											resolve(maxDepth, deferred2, Identity, deferred2.notifyWith),
										);
									}
								} else {
									if (handler !== Identity) {
										that = void 0;
										args = [returned];
									}
									(special || deferred2.resolveWith)(that, args);
								}
							},
							process = special
								? mightThrow
								: function () {
										try {
											mightThrow();
										} catch (e) {
											if (jQuery2.Deferred.exceptionHook) {
												jQuery2.Deferred.exceptionHook(e, process.error);
											}
											if (depth + 1 >= maxDepth) {
												if (handler !== Thrower) {
													that = void 0;
													args = [e];
												}
												deferred2.rejectWith(that, args);
											}
										}
									};
						if (depth) {
							process();
						} else {
							if (jQuery2.Deferred.getErrorHook) {
								process.error = jQuery2.Deferred.getErrorHook();
							}
							window2.setTimeout(process);
						}
					};
				}
				return jQuery2
					.Deferred(function (newDefer) {
						tuples[0][3].add(
							resolve(
								0,
								newDefer,
								typeof onProgress === "function" ? onProgress : Identity,
								newDefer.notifyWith,
							),
						);
						tuples[1][3].add(
							resolve(0, newDefer, typeof onFulfilled === "function" ? onFulfilled : Identity),
						);
						tuples[2][3].add(
							resolve(0, newDefer, typeof onRejected === "function" ? onRejected : Thrower),
						);
					})
					.promise();
			},
			// Get a promise for this deferred
			// If obj is provided, the promise aspect is added to the object
			promise: function (obj) {
				return obj != null ? jQuery2.extend(obj, promise) : promise;
			},
		},
		deferred = {};
	jQuery2.each(tuples, function (i2, tuple) {
		var list = tuple[2],
			stateString = tuple[5];
		promise[tuple[1]] = list.add;
		if (stateString) {
			list.add(
				function () {
					state = stateString;
				},
				// rejected_callbacks.disable
				// fulfilled_callbacks.disable
				tuples[3 - i2][2].disable,
				// rejected_handlers.disable
				// fulfilled_handlers.disable
				tuples[3 - i2][3].disable,
				// progress_callbacks.lock
				tuples[0][2].lock,
				// progress_handlers.lock
				tuples[0][3].lock,
			);
		}
		list.add(tuple[3].fire);
		deferred[tuple[0]] = function () {
			deferred[tuple[0] + "With"](this === deferred ? void 0 : this, arguments);
			return this;
		};
		deferred[tuple[0] + "With"] = list.fireWith;
	});
	promise.promise(deferred);
	if (func) {
		func.call(deferred, deferred);
	}
	return deferred;
});
/** @line 3194 */
(function (e) {
	var t = [
			["notify", "progress", i.Callbacks("memory"), i.Callbacks("memory"), 2],
			["resolve", "done", i.Callbacks("once memory"), i.Callbacks("once memory"), 0, "resolved"],
			["reject", "fail", i.Callbacks("once memory"), i.Callbacks("once memory"), 1, "rejected"],
		],
		n = "pending",
		r = {
			state: function () {
				return n;
			},
			always: function () {
				return (o.done(arguments).fail(arguments), this);
			},
			catch: function (f) {
				return r.then(null, f);
			},
			pipe: function () {
				var f = arguments;
				return i
					.Deferred(function (u) {
						(i.each(t, function (a, s) {
							var c = typeof f[s[4]] == "function" && f[s[4]];
							o[s[1]](function () {
								var p = c && c.apply(this, arguments);
								p && typeof p.promise == "function"
									? p.promise().progress(u.notify).done(u.resolve).fail(u.reject)
									: u[s[0] + "With"](this, c ? [p] : arguments);
							});
						}),
							(f = null));
					})
					.promise();
			},
			then: function (f, u, a) {
				var s = 0;
				function c(p, d, l, h) {
					return function () {
						var g = this,
							y = arguments,
							v = function () {
								var w, M;
								if (!(p < s)) {
									if (((w = l.apply(g, y)), w === d.promise()))
										throw new TypeError("Thenable self-resolution");
									((M = w && (typeof w == "object" || typeof w == "function") && w.then),
										typeof M == "function"
											? h
												? M.call(w, c(s, d, ue, h), c(s, d, We, h))
												: (s++,
													M.call(w, c(s, d, ue, h), c(s, d, We, h), c(s, d, ue, d.notifyWith)))
											: (l !== ue && ((g = void 0), (y = [w])), (h || d.resolveWith)(g, y)));
								}
							},
							j = h
								? v
								: function () {
										try {
											v();
										} catch (w) {
											(i.Deferred.exceptionHook && i.Deferred.exceptionHook(w, j.error),
												p + 1 >= s && (l !== We && ((g = void 0), (y = [w])), d.rejectWith(g, y)));
										}
									};
						p
							? j()
							: (i.Deferred.getErrorHook && (j.error = i.Deferred.getErrorHook()), b.setTimeout(j));
					};
				}
				return i
					.Deferred(function (p) {
						(t[0][3].add(c(0, p, typeof a == "function" ? a : ue, p.notifyWith)),
							t[1][3].add(c(0, p, typeof f == "function" ? f : ue)),
							t[2][3].add(c(0, p, typeof u == "function" ? u : We)));
					})
					.promise();
			},
			promise: function (f) {
				return f != null ? i.extend(f, r) : r;
			},
		},
		o = {};
	return (
		i.each(t, function (f, u) {
			var a = u[2],
				s = u[5];
			((r[u[1]] = a.add),
				s &&
					a.add(
						function () {
							n = s;
						},
						t[3 - f][2].disable,
						t[3 - f][3].disable,
						t[0][2].lock,
						t[0][3].lock,
					),
				a.add(u[3].fire),
				(o[u[0]] = function () {
					return (o[u[0] + "With"](this === o ? void 0 : this, arguments), this);
				}),
				(o[u[0] + "With"] = a.fireWith));
		}),
		r.promise(o),
		e && e.call(o, o),
		o
	);
});
/** @line 3194 */
(function (t) {
	var n = [
			["notify", "progress", w.Callbacks("memory"), w.Callbacks("memory"), 2],
			["resolve", "done", w.Callbacks("once memory"), w.Callbacks("once memory"), 0, "resolved"],
			["reject", "fail", w.Callbacks("once memory"), w.Callbacks("once memory"), 1, "rejected"],
		],
		r = "pending",
		i = {
			state: function () {
				return r;
			},
			always: function () {
				return (o.done(arguments).fail(arguments), this);
			},
			catch: function (e) {
				return i.then(null, e);
			},
			pipe: function () {
				var e = arguments;
				return w
					.Deferred(function (t) {
						(w.each(n, function (n, r) {
							var i = "function" == typeof e[r[4]] && e[r[4]];
							o[r[1]](function () {
								var e = i && i.apply(this, arguments);
								e && "function" == typeof e.promise
									? e.promise().progress(t.notify).done(t.resolve).fail(t.reject)
									: t[r[0] + "With"](this, i ? [e] : arguments);
							});
						}),
							(e = null));
					})
					.promise();
			},
			then: function (t, r, i) {
				var o = 0;
				function s(t, n, r, i) {
					return function () {
						var a = this,
							u = arguments,
							c = function () {
								var e, c;
								if (!(t < o)) {
									if ((e = r.apply(a, u)) === n.promise())
										throw TypeError("Thenable self-resolution");
									"function" ==
									typeof (c = e && ("object" == typeof e || "function" == typeof e) && e.then)
										? i
											? c.call(e, s(o, n, eB, i), s(o, n, eX, i))
											: (o++, c.call(e, s(o, n, eB, i), s(o, n, eX, i), s(o, n, eB, n.notifyWith)))
										: (r !== eB && ((a = void 0), (u = [e])), (i || n.resolveWith)(a, u));
								}
							},
							l = i
								? c
								: function () {
										try {
											c();
										} catch (e) {
											(w.Deferred.exceptionHook && w.Deferred.exceptionHook(e, l.error),
												t + 1 >= o && (r !== eX && ((a = void 0), (u = [e])), n.rejectWith(a, u)));
										}
									};
						t
							? l()
							: (w.Deferred.getErrorHook && (l.error = w.Deferred.getErrorHook()), e.setTimeout(l));
					};
				}
				return w
					.Deferred(function (e) {
						(n[0][3].add(s(0, e, "function" == typeof i ? i : eB, e.notifyWith)),
							n[1][3].add(s(0, e, "function" == typeof t ? t : eB)),
							n[2][3].add(s(0, e, "function" == typeof r ? r : eX)));
					})
					.promise();
			},
			promise: function (e) {
				return null != e ? w.extend(e, i) : i;
			},
		},
		o = {};
	return (
		w.each(n, function (e, t) {
			var s = t[2],
				a = t[5];
			((i[t[1]] = s.add),
				a &&
					s.add(
						function () {
							r = a;
						},
						n[3 - e][2].disable,
						n[3 - e][3].disable,
						n[0][2].lock,
						n[0][3].lock,
					),
				s.add(t[3].fire),
				(o[t[0]] = function () {
					return (o[t[0] + "With"](this === o ? void 0 : this, arguments), this);
				}),
				(o[t[0] + "With"] = s.fireWith));
		}),
		i.promise(o),
		t && t.call(o, o),
		o
	);
});
/** @line 3220 */
(function () {
	var fns = arguments;
	return jQuery2
		.Deferred(function (newDefer) {
			jQuery2.each(tuples, function (_i, tuple) {
				var fn = typeof fns[tuple[4]] === "function" && fns[tuple[4]];
				deferred[tuple[1]](function () {
					var returned = fn && fn.apply(this, arguments);
					if (returned && typeof returned.promise === "function") {
						returned
							.promise()
							.progress(newDefer.notify)
							.done(newDefer.resolve)
							.fail(newDefer.reject);
					} else {
						newDefer[tuple[0] + "With"](this, fn ? [returned] : arguments);
					}
				});
			});
			fns = null;
		})
		.promise();
});
/** @line 3220 */
(function () {
	var f = arguments;
	return i
		.Deferred(function (u) {
			(i.each(t, function (a, s) {
				var c = typeof f[s[4]] == "function" && f[s[4]];
				o[s[1]](function () {
					var p = c && c.apply(this, arguments);
					p && typeof p.promise == "function"
						? p.promise().progress(u.notify).done(u.resolve).fail(u.reject)
						: u[s[0] + "With"](this, c ? [p] : arguments);
				});
			}),
				(f = null));
		})
		.promise();
});
/** @line 3220 */
(function () {
	var e = arguments;
	return w
		.Deferred(function (t) {
			(w.each(n, function (n, r) {
				var i = "function" == typeof e[r[4]] && e[r[4]];
				o[r[1]](function () {
					var e = i && i.apply(this, arguments);
					e && "function" == typeof e.promise
						? e.promise().progress(t.notify).done(t.resolve).fail(t.reject)
						: t[r[0] + "With"](this, i ? [e] : arguments);
				});
			}),
				(e = null));
		})
		.promise();
});
/** @line 3223 */
(function (newDefer) {
	jQuery2.each(tuples, function (_i, tuple) {
		var fn = typeof fns[tuple[4]] === "function" && fns[tuple[4]];
		deferred[tuple[1]](function () {
			var returned = fn && fn.apply(this, arguments);
			if (returned && typeof returned.promise === "function") {
				returned.promise().progress(newDefer.notify).done(newDefer.resolve).fail(newDefer.reject);
			} else {
				newDefer[tuple[0] + "With"](this, fn ? [returned] : arguments);
			}
		});
	});
	fns = null;
});
/** @line 3223 */
(function (u) {
	(i.each(t, function (a, s) {
		var c = typeof f[s[4]] == "function" && f[s[4]];
		o[s[1]](function () {
			var p = c && c.apply(this, arguments);
			p && typeof p.promise == "function"
				? p.promise().progress(u.notify).done(u.resolve).fail(u.reject)
				: u[s[0] + "With"](this, c ? [p] : arguments);
		});
	}),
		(f = null));
});
/** @line 3223 */
(function (t) {
	(w.each(n, function (n, r) {
		var i = "function" == typeof e[r[4]] && e[r[4]];
		o[r[1]](function () {
			var e = i && i.apply(this, arguments);
			e && "function" == typeof e.promise
				? e.promise().progress(t.notify).done(t.resolve).fail(t.reject)
				: t[r[0] + "With"](this, i ? [e] : arguments);
		});
	}),
		(e = null));
});
/** @line 3224 */
(function (_i, tuple) {
	var fn = typeof fns[tuple[4]] === "function" && fns[tuple[4]];
	deferred[tuple[1]](function () {
		var returned = fn && fn.apply(this, arguments);
		if (returned && typeof returned.promise === "function") {
			returned.promise().progress(newDefer.notify).done(newDefer.resolve).fail(newDefer.reject);
		} else {
			newDefer[tuple[0] + "With"](this, fn ? [returned] : arguments);
		}
	});
});
/** @line 3224 */
(function (a, s) {
	var c = typeof f[s[4]] == "function" && f[s[4]];
	o[s[1]](function () {
		var p = c && c.apply(this, arguments);
		p && typeof p.promise == "function"
			? p.promise().progress(u.notify).done(u.resolve).fail(u.reject)
			: u[s[0] + "With"](this, c ? [p] : arguments);
	});
});
/** @line 3224 */
(function (n, r) {
	var i = "function" == typeof e[r[4]] && e[r[4]];
	o[r[1]](function () {
		var e = i && i.apply(this, arguments);
		e && "function" == typeof e.promise
			? e.promise().progress(t.notify).done(t.resolve).fail(t.reject)
			: t[r[0] + "With"](this, i ? [e] : arguments);
	});
});
/** @line 3233 */
(function () {
	var returned = fn && fn.apply(this, arguments);
	if (returned && typeof returned.promise === "function") {
		returned.promise().progress(newDefer.notify).done(newDefer.resolve).fail(newDefer.reject);
	} else {
		newDefer[tuple[0] + "With"](this, fn ? [returned] : arguments);
	}
});
/** @line 3233 */
(function () {
	var p = c && c.apply(this, arguments);
	p && typeof p.promise == "function"
		? p.promise().progress(u.notify).done(u.resolve).fail(u.reject)
		: u[s[0] + "With"](this, c ? [p] : arguments);
});
/** @line 3233 */
(function () {
	var e = i && i.apply(this, arguments);
	e && "function" == typeof e.promise
		? e.promise().progress(t.notify).done(t.resolve).fail(t.reject)
		: t[r[0] + "With"](this, i ? [e] : arguments);
});
/** @line 3251 */
(function (onFulfilled, onRejected, onProgress) {
	var maxDepth = 0;
	function resolve(depth, deferred2, handler, special) {
		return function () {
			var that = this,
				args = arguments,
				mightThrow = function () {
					var returned, then;
					if (depth < maxDepth) {
						return;
					}
					returned = handler.apply(that, args);
					if (returned === deferred2.promise()) {
						throw new TypeError("Thenable self-resolution");
					}
					then =
						returned && // Support: Promises/A+ section 2.3.4
						// https://promisesaplus.com/#point-64
						// Only check objects and functions for thenability
						(typeof returned === "object" || typeof returned === "function") &&
						returned.then;
					if (typeof then === "function") {
						if (special) {
							then.call(
								returned,
								resolve(maxDepth, deferred2, Identity, special),
								resolve(maxDepth, deferred2, Thrower, special),
							);
						} else {
							maxDepth++;
							then.call(
								returned,
								resolve(maxDepth, deferred2, Identity, special),
								resolve(maxDepth, deferred2, Thrower, special),
								resolve(maxDepth, deferred2, Identity, deferred2.notifyWith),
							);
						}
					} else {
						if (handler !== Identity) {
							that = void 0;
							args = [returned];
						}
						(special || deferred2.resolveWith)(that, args);
					}
				},
				process = special
					? mightThrow
					: function () {
							try {
								mightThrow();
							} catch (e) {
								if (jQuery2.Deferred.exceptionHook) {
									jQuery2.Deferred.exceptionHook(e, process.error);
								}
								if (depth + 1 >= maxDepth) {
									if (handler !== Thrower) {
										that = void 0;
										args = [e];
									}
									deferred2.rejectWith(that, args);
								}
							}
						};
			if (depth) {
				process();
			} else {
				if (jQuery2.Deferred.getErrorHook) {
					process.error = jQuery2.Deferred.getErrorHook();
				}
				window2.setTimeout(process);
			}
		};
	}
	return jQuery2
		.Deferred(function (newDefer) {
			tuples[0][3].add(
				resolve(
					0,
					newDefer,
					typeof onProgress === "function" ? onProgress : Identity,
					newDefer.notifyWith,
				),
			);
			tuples[1][3].add(
				resolve(0, newDefer, typeof onFulfilled === "function" ? onFulfilled : Identity),
			);
			tuples[2][3].add(
				resolve(0, newDefer, typeof onRejected === "function" ? onRejected : Thrower),
			);
		})
		.promise();
});
/** @line 3251 */
(function (f, u, a) {
	var s = 0;
	function c(p, d, l, h) {
		return function () {
			var g = this,
				y = arguments,
				v = function () {
					var w, M;
					if (!(p < s)) {
						if (((w = l.apply(g, y)), w === d.promise()))
							throw new TypeError("Thenable self-resolution");
						((M = w && (typeof w == "object" || typeof w == "function") && w.then),
							typeof M == "function"
								? h
									? M.call(w, c(s, d, ue, h), c(s, d, We, h))
									: (s++, M.call(w, c(s, d, ue, h), c(s, d, We, h), c(s, d, ue, d.notifyWith)))
								: (l !== ue && ((g = void 0), (y = [w])), (h || d.resolveWith)(g, y)));
					}
				},
				j = h
					? v
					: function () {
							try {
								v();
							} catch (w) {
								(i.Deferred.exceptionHook && i.Deferred.exceptionHook(w, j.error),
									p + 1 >= s && (l !== We && ((g = void 0), (y = [w])), d.rejectWith(g, y)));
							}
						};
			p ? j() : (i.Deferred.getErrorHook && (j.error = i.Deferred.getErrorHook()), b.setTimeout(j));
		};
	}
	return i
		.Deferred(function (p) {
			(t[0][3].add(c(0, p, typeof a == "function" ? a : ue, p.notifyWith)),
				t[1][3].add(c(0, p, typeof f == "function" ? f : ue)),
				t[2][3].add(c(0, p, typeof u == "function" ? u : We)));
		})
		.promise();
});
/** @line 3251 */
(function (t, r, i) {
	var o = 0;
	function s(t, n, r, i) {
		return function () {
			var a = this,
				u = arguments,
				c = function () {
					var e, c;
					if (!(t < o)) {
						if ((e = r.apply(a, u)) === n.promise()) throw TypeError("Thenable self-resolution");
						"function" ==
						typeof (c = e && ("object" == typeof e || "function" == typeof e) && e.then)
							? i
								? c.call(e, s(o, n, eB, i), s(o, n, eX, i))
								: (o++, c.call(e, s(o, n, eB, i), s(o, n, eX, i), s(o, n, eB, n.notifyWith)))
							: (r !== eB && ((a = void 0), (u = [e])), (i || n.resolveWith)(a, u));
					}
				},
				l = i
					? c
					: function () {
							try {
								c();
							} catch (e) {
								(w.Deferred.exceptionHook && w.Deferred.exceptionHook(e, l.error),
									t + 1 >= o && (r !== eX && ((a = void 0), (u = [e])), n.rejectWith(a, u)));
							}
						};
			t ? l() : (w.Deferred.getErrorHook && (l.error = w.Deferred.getErrorHook()), e.setTimeout(l));
		};
	}
	return w
		.Deferred(function (e) {
			(n[0][3].add(s(0, e, "function" == typeof i ? i : eB, e.notifyWith)),
				n[1][3].add(s(0, e, "function" == typeof t ? t : eB)),
				n[2][3].add(s(0, e, "function" == typeof r ? r : eX)));
		})
		.promise();
});
/** @line 3253 */
(function resolve(depth, deferred2, handler, special) {
	return function () {
		var that = this,
			args = arguments,
			mightThrow = function () {
				var returned, then;
				if (depth < maxDepth) {
					return;
				}
				returned = handler.apply(that, args);
				if (returned === deferred2.promise()) {
					throw new TypeError("Thenable self-resolution");
				}
				then =
					returned && // Support: Promises/A+ section 2.3.4
					// https://promisesaplus.com/#point-64
					// Only check objects and functions for thenability
					(typeof returned === "object" || typeof returned === "function") &&
					returned.then;
				if (typeof then === "function") {
					if (special) {
						then.call(
							returned,
							resolve(maxDepth, deferred2, Identity, special),
							resolve(maxDepth, deferred2, Thrower, special),
						);
					} else {
						maxDepth++;
						then.call(
							returned,
							resolve(maxDepth, deferred2, Identity, special),
							resolve(maxDepth, deferred2, Thrower, special),
							resolve(maxDepth, deferred2, Identity, deferred2.notifyWith),
						);
					}
				} else {
					if (handler !== Identity) {
						that = void 0;
						args = [returned];
					}
					(special || deferred2.resolveWith)(that, args);
				}
			},
			process = special
				? mightThrow
				: function () {
						try {
							mightThrow();
						} catch (e) {
							if (jQuery2.Deferred.exceptionHook) {
								jQuery2.Deferred.exceptionHook(e, process.error);
							}
							if (depth + 1 >= maxDepth) {
								if (handler !== Thrower) {
									that = void 0;
									args = [e];
								}
								deferred2.rejectWith(that, args);
							}
						}
					};
		if (depth) {
			process();
		} else {
			if (jQuery2.Deferred.getErrorHook) {
				process.error = jQuery2.Deferred.getErrorHook();
			}
			window2.setTimeout(process);
		}
	};
});
/** @line 3253 */
(function c(p, d, l, h) {
	return function () {
		var g = this,
			y = arguments,
			v = function () {
				var w, M;
				if (!(p < s)) {
					if (((w = l.apply(g, y)), w === d.promise()))
						throw new TypeError("Thenable self-resolution");
					((M = w && (typeof w == "object" || typeof w == "function") && w.then),
						typeof M == "function"
							? h
								? M.call(w, c(s, d, ue, h), c(s, d, We, h))
								: (s++, M.call(w, c(s, d, ue, h), c(s, d, We, h), c(s, d, ue, d.notifyWith)))
							: (l !== ue && ((g = void 0), (y = [w])), (h || d.resolveWith)(g, y)));
				}
			},
			j = h
				? v
				: function () {
						try {
							v();
						} catch (w) {
							(i.Deferred.exceptionHook && i.Deferred.exceptionHook(w, j.error),
								p + 1 >= s && (l !== We && ((g = void 0), (y = [w])), d.rejectWith(g, y)));
						}
					};
		p ? j() : (i.Deferred.getErrorHook && (j.error = i.Deferred.getErrorHook()), b.setTimeout(j));
	};
});
/** @line 3253 */
(function s(t, n, r, i) {
	return function () {
		var a = this,
			u = arguments,
			c = function () {
				var e, c;
				if (!(t < o)) {
					if ((e = r.apply(a, u)) === n.promise()) throw TypeError("Thenable self-resolution");
					"function" == typeof (c = e && ("object" == typeof e || "function" == typeof e) && e.then)
						? i
							? c.call(e, s(o, n, eB, i), s(o, n, eX, i))
							: (o++, c.call(e, s(o, n, eB, i), s(o, n, eX, i), s(o, n, eB, n.notifyWith)))
						: (r !== eB && ((a = void 0), (u = [e])), (i || n.resolveWith)(a, u));
				}
			},
			l = i
				? c
				: function () {
						try {
							c();
						} catch (e) {
							(w.Deferred.exceptionHook && w.Deferred.exceptionHook(e, l.error),
								t + 1 >= o && (r !== eX && ((a = void 0), (u = [e])), n.rejectWith(a, u)));
						}
					};
		t ? l() : (w.Deferred.getErrorHook && (l.error = w.Deferred.getErrorHook()), e.setTimeout(l));
	};
});
/** @line 3254 */
(function () {
	var that = this,
		args = arguments,
		mightThrow = function () {
			var returned, then;
			if (depth < maxDepth) {
				return;
			}
			returned = handler.apply(that, args);
			if (returned === deferred2.promise()) {
				throw new TypeError("Thenable self-resolution");
			}
			then =
				returned && // Support: Promises/A+ section 2.3.4
				// https://promisesaplus.com/#point-64
				// Only check objects and functions for thenability
				(typeof returned === "object" || typeof returned === "function") &&
				returned.then;
			if (typeof then === "function") {
				if (special) {
					then.call(
						returned,
						resolve(maxDepth, deferred2, Identity, special),
						resolve(maxDepth, deferred2, Thrower, special),
					);
				} else {
					maxDepth++;
					then.call(
						returned,
						resolve(maxDepth, deferred2, Identity, special),
						resolve(maxDepth, deferred2, Thrower, special),
						resolve(maxDepth, deferred2, Identity, deferred2.notifyWith),
					);
				}
			} else {
				if (handler !== Identity) {
					that = void 0;
					args = [returned];
				}
				(special || deferred2.resolveWith)(that, args);
			}
		},
		process = special
			? mightThrow
			: function () {
					try {
						mightThrow();
					} catch (e) {
						if (jQuery2.Deferred.exceptionHook) {
							jQuery2.Deferred.exceptionHook(e, process.error);
						}
						if (depth + 1 >= maxDepth) {
							if (handler !== Thrower) {
								that = void 0;
								args = [e];
							}
							deferred2.rejectWith(that, args);
						}
					}
				};
	if (depth) {
		process();
	} else {
		if (jQuery2.Deferred.getErrorHook) {
			process.error = jQuery2.Deferred.getErrorHook();
		}
		window2.setTimeout(process);
	}
});
/** @line 3254 */
(function () {
	var g = this,
		y = arguments,
		v = function () {
			var w, M;
			if (!(p < s)) {
				if (((w = l.apply(g, y)), w === d.promise()))
					throw new TypeError("Thenable self-resolution");
				((M = w && (typeof w == "object" || typeof w == "function") && w.then),
					typeof M == "function"
						? h
							? M.call(w, c(s, d, ue, h), c(s, d, We, h))
							: (s++, M.call(w, c(s, d, ue, h), c(s, d, We, h), c(s, d, ue, d.notifyWith)))
						: (l !== ue && ((g = void 0), (y = [w])), (h || d.resolveWith)(g, y)));
			}
		},
		j = h
			? v
			: function () {
					try {
						v();
					} catch (w) {
						(i.Deferred.exceptionHook && i.Deferred.exceptionHook(w, j.error),
							p + 1 >= s && (l !== We && ((g = void 0), (y = [w])), d.rejectWith(g, y)));
					}
				};
	p ? j() : (i.Deferred.getErrorHook && (j.error = i.Deferred.getErrorHook()), b.setTimeout(j));
});
/** @line 3254 */
(function () {
	var a = this,
		u = arguments,
		c = function () {
			var e, c;
			if (!(t < o)) {
				if ((e = r.apply(a, u)) === n.promise()) throw TypeError("Thenable self-resolution");
				"function" == typeof (c = e && ("object" == typeof e || "function" == typeof e) && e.then)
					? i
						? c.call(e, s(o, n, eB, i), s(o, n, eX, i))
						: (o++, c.call(e, s(o, n, eB, i), s(o, n, eX, i), s(o, n, eB, n.notifyWith)))
					: (r !== eB && ((a = void 0), (u = [e])), (i || n.resolveWith)(a, u));
			}
		},
		l = i
			? c
			: function () {
					try {
						c();
					} catch (e) {
						(w.Deferred.exceptionHook && w.Deferred.exceptionHook(e, l.error),
							t + 1 >= o && (r !== eX && ((a = void 0), (u = [e])), n.rejectWith(a, u)));
					}
				};
	t ? l() : (w.Deferred.getErrorHook && (l.error = w.Deferred.getErrorHook()), e.setTimeout(l));
});
/** @line 3257 */
(function () {
	var returned, then;
	if (depth < maxDepth) {
		return;
	}
	returned = handler.apply(that, args);
	if (returned === deferred2.promise()) {
		throw new TypeError("Thenable self-resolution");
	}
	then =
		returned && // Support: Promises/A+ section 2.3.4
		// https://promisesaplus.com/#point-64
		// Only check objects and functions for thenability
		(typeof returned === "object" || typeof returned === "function") &&
		returned.then;
	if (typeof then === "function") {
		if (special) {
			then.call(
				returned,
				resolve(maxDepth, deferred2, Identity, special),
				resolve(maxDepth, deferred2, Thrower, special),
			);
		} else {
			maxDepth++;
			then.call(
				returned,
				resolve(maxDepth, deferred2, Identity, special),
				resolve(maxDepth, deferred2, Thrower, special),
				resolve(maxDepth, deferred2, Identity, deferred2.notifyWith),
			);
		}
	} else {
		if (handler !== Identity) {
			that = void 0;
			args = [returned];
		}
		(special || deferred2.resolveWith)(that, args);
	}
});
/** @line 3257 */
(function () {
	var w, M;
	if (!(p < s)) {
		if (((w = l.apply(g, y)), w === d.promise())) throw new TypeError("Thenable self-resolution");
		((M = w && (typeof w == "object" || typeof w == "function") && w.then),
			typeof M == "function"
				? h
					? M.call(w, c(s, d, ue, h), c(s, d, We, h))
					: (s++, M.call(w, c(s, d, ue, h), c(s, d, We, h), c(s, d, ue, d.notifyWith)))
				: (l !== ue && ((g = void 0), (y = [w])), (h || d.resolveWith)(g, y)));
	}
});
/** @line 3257 */
(function () {
	var e, c;
	if (!(t < o)) {
		if ((e = r.apply(a, u)) === n.promise()) throw TypeError("Thenable self-resolution");
		"function" == typeof (c = e && ("object" == typeof e || "function" == typeof e) && e.then)
			? i
				? c.call(e, s(o, n, eB, i), s(o, n, eX, i))
				: (o++, c.call(e, s(o, n, eB, i), s(o, n, eX, i), s(o, n, eB, n.notifyWith)))
			: (r !== eB && ((a = void 0), (u = [e])), (i || n.resolveWith)(a, u));
	}
});
/** @line 3333 */
(function () {
	try {
		mightThrow();
	} catch (e) {
		if (jQuery2.Deferred.exceptionHook) {
			jQuery2.Deferred.exceptionHook(e, process.error);
		}
		if (depth + 1 >= maxDepth) {
			if (handler !== Thrower) {
				that = void 0;
				args = [e];
			}
			deferred2.rejectWith(that, args);
		}
	}
});
/** @line 3333 */
(function () {
	try {
		v();
	} catch (w) {
		(i.Deferred.exceptionHook && i.Deferred.exceptionHook(w, j.error),
			p + 1 >= s && (l !== We && ((g = void 0), (y = [w])), d.rejectWith(g, y)));
	}
});
/** @line 3378 */
(function (newDefer) {
	tuples[0][3].add(
		resolve(
			0,
			newDefer,
			typeof onProgress === "function" ? onProgress : Identity,
			newDefer.notifyWith,
		),
	);
	tuples[1][3].add(
		resolve(0, newDefer, typeof onFulfilled === "function" ? onFulfilled : Identity),
	);
	tuples[2][3].add(resolve(0, newDefer, typeof onRejected === "function" ? onRejected : Thrower));
});
/** @line 3378 */
(function (p) {
	(t[0][3].add(c(0, p, typeof a == "function" ? a : ue, p.notifyWith)),
		t[1][3].add(c(0, p, typeof f == "function" ? f : ue)),
		t[2][3].add(c(0, p, typeof u == "function" ? u : We)));
});
/** @line 3378 */
(function (e) {
	(n[0][3].add(s(0, e, "function" == typeof i ? i : eB, e.notifyWith)),
		n[1][3].add(s(0, e, "function" == typeof t ? t : eB)),
		n[2][3].add(s(0, e, "function" == typeof r ? r : eX)));
});
/** @line 3425 */
(function (i2, tuple) {
	var list = tuple[2],
		stateString = tuple[5];
	promise[tuple[1]] = list.add;
	if (stateString) {
		list.add(
			function () {
				state = stateString;
			},
			// rejected_callbacks.disable
			// fulfilled_callbacks.disable
			tuples[3 - i2][2].disable,
			// rejected_handlers.disable
			// fulfilled_handlers.disable
			tuples[3 - i2][3].disable,
			// progress_callbacks.lock
			tuples[0][2].lock,
			// progress_handlers.lock
			tuples[0][3].lock,
		);
	}
	list.add(tuple[3].fire);
	deferred[tuple[0]] = function () {
		deferred[tuple[0] + "With"](this === deferred ? void 0 : this, arguments);
		return this;
	};
	deferred[tuple[0] + "With"] = list.fireWith;
});
/** @line 3425 */
(function (f, u) {
	var a = u[2],
		s = u[5];
	((r[u[1]] = a.add),
		s &&
			a.add(
				function () {
					n = s;
				},
				t[3 - f][2].disable,
				t[3 - f][3].disable,
				t[0][2].lock,
				t[0][3].lock,
			),
		a.add(u[3].fire),
		(o[u[0]] = function () {
			return (o[u[0] + "With"](this === o ? void 0 : this, arguments), this);
		}),
		(o[u[0] + "With"] = a.fireWith));
});
/** @line 3492 */
(function (singleValue) {
	var remaining = arguments.length,
		i2 = remaining,
		resolveContexts = Array(i2),
		resolveValues = slice.call(arguments),
		primary = jQuery2.Deferred(),
		updateFunc = function (i3) {
			return function (value) {
				resolveContexts[i3] = this;
				resolveValues[i3] = arguments.length > 1 ? slice.call(arguments) : value;
				if (!--remaining) {
					primary.resolveWith(resolveContexts, resolveValues);
				}
			};
		};
	if (remaining <= 1) {
		adoptValue(singleValue, primary.done(updateFunc(i2)).resolve, primary.reject, !remaining);
		if (
			primary.state() === "pending" ||
			typeof (resolveValues[i2] && resolveValues[i2].then) === "function"
		) {
			return primary.then();
		}
	}
	while (i2--) {
		adoptValue(resolveValues[i2], updateFunc(i2), primary.reject);
	}
	return primary.promise();
});
/** @line 3492 */
(function (e) {
	var t = arguments.length,
		n = t,
		r = Array(n),
		o = $.call(arguments),
		f = i.Deferred(),
		u = function (a) {
			return function (s) {
				((r[a] = this),
					(o[a] = arguments.length > 1 ? $.call(arguments) : s),
					--t || f.resolveWith(r, o));
			};
		};
	if (
		t <= 1 &&
		(Bt(e, f.done(u(n)).resolve, f.reject, !t),
		f.state() === "pending" || typeof (o[n] && o[n].then) == "function")
	)
		return f.then();
	for (; n--;) Bt(o[n], u(n), f.reject);
	return f.promise();
});
/** @line 3492 */
(function (e) {
	var t = arguments.length,
		n = t,
		r = Array(n),
		o = i.call(arguments),
		s = w.Deferred(),
		a = function (e) {
			return function (n) {
				((r[e] = this),
					(o[e] = arguments.length > 1 ? i.call(arguments) : n),
					--t || s.resolveWith(r, o));
			};
		};
	if (
		t <= 1 &&
		(ez(e, s.done(a(n)).resolve, s.reject, !t),
		"pending" === s.state() || "function" == typeof (o[n] && o[n].then))
	)
		return s.then();
	for (; n--;) ez(o[n], a(n), s.reject);
	return s.promise();
});
/** @line 3509 */
(function (i3) {
	return function (value) {
		resolveContexts[i3] = this;
		resolveValues[i3] = arguments.length > 1 ? slice.call(arguments) : value;
		if (!--remaining) {
			primary.resolveWith(resolveContexts, resolveValues);
		}
	};
});
/** @line 3509 */
(function (a) {
	return function (s) {
		((r[a] = this),
			(o[a] = arguments.length > 1 ? $.call(arguments) : s),
			--t || f.resolveWith(r, o));
	};
});
/** @line 3510 */
(function (value) {
	resolveContexts[i3] = this;
	resolveValues[i3] = arguments.length > 1 ? slice.call(arguments) : value;
	if (!--remaining) {
		primary.resolveWith(resolveContexts, resolveValues);
	}
});
/** @line 3510 */
(function (s) {
	((r[a] = this),
		(o[a] = arguments.length > 1 ? $.call(arguments) : s),
		--t || f.resolveWith(r, o));
});
/** @line 3593 */
(function (wait) {
	if (wait === true ? --jQuery2.readyWait : jQuery2.isReady) {
		return;
	}
	jQuery2.isReady = true;
	if (wait !== true && --jQuery2.readyWait > 0) {
		return;
	}
	readyList.resolveWith(document$1, [jQuery2]);
});
/** @line 3593 */
(function (e) {
	(e === !0 ? --i.readyWait : i.isReady) ||
		((i.isReady = !0), !(e !== !0 && --i.readyWait > 0) && ft.resolveWith(D, [i]));
});
/** @line 3593 */
(function (e) {
	(!0 === e ? --w.readyWait : w.isReady) ||
		((w.isReady = !0), (!0 !== e && --w.readyWait > 0) || eG.resolveWith(y, [w]));
});
/** @line 3673 */
(function (owner) {
	var value = owner[this.expando];
	if (!value) {
		value = /* @__PURE__ */ Object.create(null);
		if (acceptData(owner)) {
			if (owner.nodeType) {
				owner[this.expando] = value;
			} else {
				Object.defineProperty(owner, this.expando, {
					value,
					configurable: true,
				});
			}
		}
	}
	return value;
});
/** @line 3673 */
(function (e) {
	var t = e[this.expando];
	return (
		t ||
			((t = Object.create(null)),
			Ce(e) &&
				(e.nodeType
					? (e[this.expando] = t)
					: Object.defineProperty(e, this.expando, { value: t, configurable: !0 }))),
		t
	);
});
/** @line 3673 */
(function (e) {
	var t = e[this.expando];
	return (
		!t &&
			((t = Object.create(null)),
			eZ(e) &&
				(e.nodeType
					? (e[this.expando] = t)
					: Object.defineProperty(e, this.expando, { value: t, configurable: !0 }))),
		t
	);
});
/** @line 3706 */
(function (owner, data, value) {
	var prop,
		cache = this.cache(owner);
	if (typeof data === "string") {
		cache[camelCase(data)] = value;
	} else {
		for (prop in data) {
			cache[camelCase(prop)] = data[prop];
		}
	}
	return value;
});
/** @line 3706 */
(function (e, t, n) {
	var r,
		o = this.cache(e);
	if (typeof t == "string") o[ee(t)] = n;
	else for (r in t) o[ee(r)] = t[r];
	return n;
});
/** @line 3706 */
(function (e, t, n) {
	var r,
		i = this.cache(e);
	if ("string" == typeof t) i[eK(t)] = n;
	else for (r in t) i[eK(r)] = t[r];
	return n;
});
/** @line 3725 */
(function (owner, key) {
	return key === void 0
		? this.cache(owner)
		: // Always use camelCase key (gh-2257)
			owner[this.expando] && owner[this.expando][camelCase(key)];
});
/** @line 3725 */
(function (e, t) {
	return void 0 === t ? this.cache(e) : e[this.expando] && e[this.expando][eK(t)];
});
/** @line 3732 */
(function (owner, key, value) {
	if (key === void 0 || (key && typeof key === "string" && value === void 0)) {
		return this.get(owner, key);
	}
	this.set(owner, key, value);
	return value !== void 0 ? value : key;
});
/** @line 3732 */
(function (e, t, n) {
	return t === void 0 || (t && typeof t == "string" && n === void 0)
		? this.get(e, t)
		: (this.set(e, t, n), n !== void 0 ? n : t);
});
/** @line 3732 */
(function (e, t, n) {
	return void 0 === t || (t && "string" == typeof t && void 0 === n)
		? this.get(e, t)
		: (this.set(e, t, n), void 0 !== n ? n : t);
});
/** @line 3763 */
(function (owner, key) {
	var i2,
		cache = owner[this.expando];
	if (cache === void 0) {
		return;
	}
	if (key !== void 0) {
		if (Array.isArray(key)) {
			key = key.map(camelCase);
		} else {
			key = camelCase(key);
			key = key in cache ? [key] : key.match(rnothtmlwhite) || [];
		}
		i2 = key.length;
		while (i2--) {
			delete cache[key[i2]];
		}
	}
	if (key === void 0 || jQuery2.isEmptyObject(cache)) {
		if (owner.nodeType) {
			owner[this.expando] = void 0;
		} else {
			delete owner[this.expando];
		}
	}
});
/** @line 3763 */
(function (e, t) {
	var n,
		r = e[this.expando];
	if (r !== void 0) {
		if (t !== void 0)
			for (
				Array.isArray(t) ? (t = t.map(ee)) : ((t = ee(t)), (t = (t in r) ? [t] : t.match(F) || [])),
					n = t.length;
				n--;
			)
				delete r[t[n]];
		(t === void 0 || i.isEmptyObject(r)) &&
			(e.nodeType ? (e[this.expando] = void 0) : delete e[this.expando]);
	}
});
/** @line 3763 */
(function (e, t) {
	var n,
		r = e[this.expando];
	if (void 0 !== r) {
		if (void 0 !== t)
			for (
				n = (t = Array.isArray(t) ? t.map(eK) : ((t = eK(t)) in r) ? [t] : t.match(J) || []).length;
				n--;
			)
				delete r[t[n]];
		(void 0 === t || w.isEmptyObject(r)) &&
			(e.nodeType ? (e[this.expando] = void 0) : delete e[this.expando]);
	}
});
/** @line 3833 */
(function getData(data) {
	if (data === "true") {
		return true;
	}
	if (data === "false") {
		return false;
	}
	if (data === "null") {
		return null;
	}
	if (data === +data + "") {
		return +data;
	}
	if (rbrace.test(data)) {
		return JSON.parse(data);
	}
	return data;
});
/** @line 3833 */
(function dr(e) {
	return e === "true"
		? !0
		: e === "false"
			? !1
			: e === "null"
				? null
				: e === +e + ""
					? +e
					: lr.test(e)
						? JSON.parse(e)
						: e;
});
/** @line 3858 */
(function dataAttr(elem, key, data) {
	var name;
	if (data === void 0 && elem.nodeType === 1) {
		name = "data-" + key.replace(rmultiDash, "-$&").toLowerCase();
		data = elem.getAttribute(name);
		if (typeof data === "string") {
			try {
				data = getData(data);
			} catch (e) {}
			dataUser.set(elem, key, data);
		} else {
			data = void 0;
		}
	}
	return data;
});
/** @line 3858 */
(function Xt(e, t, n) {
	var r;
	if (n === void 0 && e.nodeType === 1)
		if (
			((r = "data-" + t.replace(pr, "-$&").toLowerCase()),
			(n = e.getAttribute(r)),
			typeof n == "string")
		) {
			try {
				n = dr(n);
			} catch {}
			N.set(e, t, n);
		} else n = void 0;
	return n;
});
/** @line 3858 */
(function e5(e, t, n) {
	var r, i;
	if (void 0 === n && 1 === e.nodeType)
		if (
			((r = "data-" + t.replace(e4, "-$&").toLowerCase()),
			"string" == typeof (n = e.getAttribute(r)))
		) {
			try {
				((i = n),
					(n =
						"true" === i ||
						("false" !== i &&
							("null" === i ? null : i === +i + "" ? +i : e3.test(i) ? JSON.parse(i) : i))));
			} catch (e) {}
			e2.set(e, t, n);
		} else n = void 0;
	return n;
});
/** @line 3906 */
(function (key, value) {
	var i2,
		name,
		data,
		elem = this[0],
		attrs = elem && elem.attributes;
	if (key === void 0) {
		if (this.length) {
			data = dataUser.get(elem);
			if (elem.nodeType === 1 && !dataPriv.get(elem, "hasDataAttrs")) {
				i2 = attrs.length;
				while (i2--) {
					if (attrs[i2]) {
						name = attrs[i2].name;
						if (name.indexOf("data-") === 0) {
							name = camelCase(name.slice(5));
							dataAttr(elem, name, data[name]);
						}
					}
				}
				dataPriv.set(elem, "hasDataAttrs", true);
			}
		}
		return data;
	}
	if (typeof key === "object") {
		return this.each(function () {
			dataUser.set(this, key);
		});
	}
	return access(
		this,
		function (value2) {
			if (elem && value2 === void 0) {
				return dataAttr(elem, key, dataUser.get(elem, key));
			}
			this.each(function () {
				dataUser.set(this, key, value2);
			});
		},
		null,
		value,
		arguments.length > 1,
		null,
		true,
	);
});
/** @line 3906 */
(function (e, t) {
	var n,
		r,
		o,
		f = this[0],
		u = f && f.attributes;
	if (e === void 0) {
		if (this.length && ((o = N.get(f)), f.nodeType === 1 && !x.get(f, "hasDataAttrs"))) {
			for (n = u.length; n--;)
				u[n] &&
					((r = u[n].name), r.indexOf("data-") === 0 && ((r = ee(r.slice(5))), Xt(f, r, o[r])));
			x.set(f, "hasDataAttrs", !0);
		}
		return o;
	}
	return typeof e == "object"
		? this.each(function () {
				N.set(this, e);
			})
		: U(
				this,
				function (a) {
					if (f && a === void 0) return Xt(f, e, N.get(f, e));
					this.each(function () {
						N.set(this, e, a);
					});
				},
				null,
				t,
				arguments.length > 1,
				null,
				!0,
			);
});
/** @line 3906 */
(function (e, t) {
	var n,
		r,
		i,
		o = this[0],
		s = o && o.attributes;
	if (void 0 === e) {
		if (this.length && ((i = e2.get(o)), 1 === o.nodeType && !e1.get(o, "hasDataAttrs"))) {
			for (n = s.length; n--;)
				s[n] && 0 === (r = s[n].name).indexOf("data-") && e5(o, (r = eK(r.slice(5))), i[r]);
			e1.set(o, "hasDataAttrs", !0);
		}
		return i;
	}
	return "object" == typeof e
		? this.each(function () {
				e2.set(this, e);
			})
		: V(
				this,
				function (t) {
					if (o && void 0 === t) return e5(o, e, e2.get(o, e));
					this.each(function () {
						e2.set(this, e, t);
					});
				},
				null,
				t,
				arguments.length > 1,
				null,
				!0,
			);
});
/** @line 3944 */
(function (value2) {
	if (elem && value2 === void 0) {
		return dataAttr(elem, key, dataUser.get(elem, key));
	}
	this.each(function () {
		dataUser.set(this, key, value2);
	});
});
/** @line 3944 */
(function (a) {
	if (f && a === void 0) return Xt(f, e, N.get(f, e));
	this.each(function () {
		N.set(this, e, a);
	});
});
/** @line 3944 */
(function (t) {
	if (o && void 0 === t) return e5(o, e, e2.get(o, e));
	this.each(function () {
		e2.set(this, e, t);
	});
});
/** @line 3979 */
(function (elem, type, data) {
	var queue;
	if (elem) {
		type = (type || "fx") + "queue";
		queue = dataPriv.get(elem, type);
		if (data) {
			if (!queue || Array.isArray(data)) {
				queue = dataPriv.set(elem, type, jQuery2.makeArray(data));
			} else {
				queue.push(data);
			}
		}
		return queue || [];
	}
});
/** @line 3979 */
(function (e, t, n) {
	var r;
	if (e)
		return (
			(t = (t || "fx") + "queue"),
			(r = x.get(e, t)),
			n && (!r || Array.isArray(n) ? (r = x.set(e, t, i.makeArray(n))) : r.push(n)),
			r || []
		);
});
/** @line 3998 */
(function (elem, type) {
	type = type || "fx";
	var queue = jQuery2.queue(elem, type),
		startLength = queue.length,
		fn = queue.shift(),
		hooks = jQuery2._queueHooks(elem, type),
		next = function () {
			jQuery2.dequeue(elem, type);
		};
	if (fn === "inprogress") {
		fn = queue.shift();
		startLength--;
	}
	if (fn) {
		if (type === "fx") {
			queue.unshift("inprogress");
		}
		delete hooks.stop;
		fn.call(elem, next, hooks);
	}
	if (!startLength && hooks) {
		hooks.empty.fire();
	}
});
/** @line 3998 */
(function (e, t) {
	t = t || "fx";
	var n = i.queue(e, t),
		r = n.length,
		o = n.shift(),
		f = i._queueHooks(e, t),
		u = function () {
			i.dequeue(e, t);
		};
	(o === "inprogress" && ((o = n.shift()), r--),
		o && (t === "fx" && n.unshift("inprogress"), delete f.stop, o.call(e, u, f)),
		!r && f && f.empty.fire());
});
/** @line 3998 */
(function (e, t) {
	t = t || "fx";
	var n = w.queue(e, t),
		r = n.length,
		i = n.shift(),
		o = w._queueHooks(e, t);
	("inprogress" === i && ((i = n.shift()), r--),
		i &&
			("fx" === t && n.unshift("inprogress"),
			delete o.stop,
			i.call(
				e,
				function () {
					w.dequeue(e, t);
				},
				o,
			)),
		!r && o && o.empty.fire());
});
/** @line 4034 */
(function (elem, type) {
	var key = type + "queueHooks";
	return (
		dataPriv.get(elem, key) ||
		dataPriv.set(elem, key, {
			empty: jQuery2.Callbacks("once memory").add(function () {
				dataPriv.remove(elem, [type + "queue", key]);
			}),
		})
	);
});
/** @line 4045 */
(function (type, data) {
	var setter = 2;
	if (typeof type !== "string") {
		data = type;
		type = "fx";
		setter--;
	}
	if (arguments.length < setter) {
		return jQuery2.queue(this[0], type);
	}
	return data === void 0
		? this
		: this.each(function () {
				var queue = jQuery2.queue(this, type, data);
				jQuery2._queueHooks(this, type);
				if (type === "fx" && queue[0] !== "inprogress") {
					jQuery2.dequeue(this, type);
				}
			});
});
/** @line 4045 */
(function (e, t) {
	var n = 2;
	return (
		typeof e != "string" && ((t = e), (e = "fx"), n--),
		arguments.length < n
			? i.queue(this[0], e)
			: t === void 0
				? this
				: this.each(function () {
						var r = i.queue(this, e, t);
						(i._queueHooks(this, e), e === "fx" && r[0] !== "inprogress" && i.dequeue(this, e));
					})
	);
});
/** @line 4045 */
(function (e, t) {
	var n = 2;
	return ("string" != typeof e && ((t = e), (e = "fx"), n--), arguments.length < n)
		? w.queue(this[0], e)
		: void 0 === t
			? this
			: this.each(function () {
					var n = w.queue(this, e, t);
					(w._queueHooks(this, e), "fx" === e && "inprogress" !== n[0] && w.dequeue(this, e));
				});
});
/** @line 4060 */
(function () {
	var queue = jQuery2.queue(this, type, data);
	jQuery2._queueHooks(this, type);
	if (type === "fx" && queue[0] !== "inprogress") {
		jQuery2.dequeue(this, type);
	}
});
/** @line 4060 */
(function () {
	var r = i.queue(this, e, t);
	(i._queueHooks(this, e), e === "fx" && r[0] !== "inprogress" && i.dequeue(this, e));
});
/** @line 4060 */
(function () {
	var n = w.queue(this, e, t);
	(w._queueHooks(this, e), "fx" === e && "inprogress" !== n[0] && w.dequeue(this, e));
});
/** @line 4082 */
(function (type, obj) {
	var tmp,
		count = 1,
		defer = jQuery2.Deferred(),
		elements = this,
		i2 = this.length,
		resolve = function () {
			if (!--count) {
				defer.resolveWith(elements, [elements]);
			}
		};
	if (typeof type !== "string") {
		obj = type;
		type = void 0;
	}
	type = type || "fx";
	while (i2--) {
		tmp = dataPriv.get(elements[i2], type + "queueHooks");
		if (tmp && tmp.empty) {
			count++;
			tmp.empty.add(resolve);
		}
	}
	resolve();
	return defer.promise(obj);
});
/** @line 4082 */
(function (e, t) {
	var n,
		r = 1,
		o = i.Deferred(),
		f = this,
		u = this.length,
		a = function () {
			--r || o.resolveWith(f, [f]);
		};
	for (typeof e != "string" && ((t = e), (e = void 0)), e = e || "fx"; u--;)
		((n = x.get(f[u], e + "queueHooks")), n && n.empty && (r++, n.empty.add(a)));
	return (a(), o.promise(t));
});
/** @line 4082 */
(function (e, t) {
	var n,
		r = 1,
		i = w.Deferred(),
		o = this,
		s = this.length,
		a = function () {
			--r || i.resolveWith(o, [o]);
		};
	for ("string" != typeof e && ((t = e), (e = void 0)), e = e || "fx"; s--;)
		(n = e1.get(o[s], e + "queueHooks")) && n.empty && (r++, n.empty.add(a));
	return (a(), i.promise(t));
});
/** @line 4125 */
(function isHiddenWithinTree(elem, el) {
	elem = el || elem;
	return (
		elem.style.display === "none" ||
		(elem.style.display === "" && jQuery2.css(elem, "display") === "none")
	);
});
/** @line 4125 */
(function Ue(e, t) {
	return (
		(e = t || e),
		e.style.display === "none" || (e.style.display === "" && i.css(e, "display") === "none")
	);
});
/** @line 4125 */
(function e7(e, t) {
	return (
		"none" === (e = t || e).style.display ||
		("" === e.style.display && "none" === w.css(e, "display"))
	);
});
/** @line 4171 */
(function adjustCSS(elem, prop, valueParts, tween) {
	var adjusted,
		scale,
		maxIterations = 20,
		currentValue = tween
			? function () {
					return tween.cur();
				}
			: function () {
					return jQuery2.css(elem, prop, "");
				},
		initial = currentValue(),
		unit = (valueParts && valueParts[3]) || (isAutoPx(prop) ? "px" : ""),
		initialInUnit =
			elem.nodeType &&
			(!isAutoPx(prop) || (unit !== "px" && +initial)) &&
			rcssNum.exec(jQuery2.css(elem, prop));
	if (initialInUnit && initialInUnit[3] !== unit) {
		initial = initial / 2;
		unit = unit || initialInUnit[3];
		initialInUnit = +initial || 1;
		while (maxIterations--) {
			jQuery2.style(elem, prop, initialInUnit + unit);
			if ((1 - scale) * (1 - (scale = currentValue() / initial || 0.5)) <= 0) {
				maxIterations = 0;
			}
			initialInUnit = initialInUnit / scale;
		}
		initialInUnit = initialInUnit * 2;
		jQuery2.style(elem, prop, initialInUnit + unit);
		valueParts = valueParts || [];
	}
	if (valueParts) {
		initialInUnit = +initialInUnit || +initial || 0;
		adjusted = valueParts[1] ? initialInUnit + (valueParts[1] + 1) * valueParts[2] : +valueParts[2];
		if (tween) {
			tween.unit = unit;
			tween.start = initialInUnit;
			tween.end = adjusted;
		}
	}
	return adjusted;
});
/** @line 4171 */
(function Qt(e, t, n, r) {
	var o,
		f,
		u = 20,
		a = r
			? function () {
					return r.cur();
				}
			: function () {
					return i.css(e, t, "");
				},
		s = a(),
		c = (n && n[3]) || (Be(t) ? "px" : ""),
		p = e.nodeType && (!Be(t) || (c !== "px" && +s)) && we.exec(i.css(e, t));
	if (p && p[3] !== c) {
		for (s = s / 2, c = c || p[3], p = +s || 1; u--;)
			(i.style(e, t, p + c), (1 - f) * (1 - (f = a() / s || 0.5)) <= 0 && (u = 0), (p = p / f));
		((p = p * 2), i.style(e, t, p + c), (n = n || []));
	}
	return (
		n &&
			((p = +p || +s || 0),
			(o = n[1] ? p + (n[1] + 1) * n[2] : +n[2]),
			r && ((r.unit = c), (r.start = p), (r.end = o))),
		o
	);
});
/** @line 4171 */
(function tr(e, t, n, r) {
	var i,
		o,
		s = 20,
		a = r
			? function () {
					return r.cur();
				}
			: function () {
					return w.css(e, t, "");
				},
		u = a(),
		c = (n && n[3]) || (tn(t) ? "px" : ""),
		l = e.nodeType && (!tn(t) || ("px" !== c && +u)) && e6.exec(w.css(e, t));
	if (l && l[3] !== c) {
		for (u /= 2, c = c || l[3], l = +u || 1; s--;)
			(w.style(e, t, l + c), (1 - o) * (1 - (o = a() / u || 0.5)) <= 0 && (s = 0), (l /= o));
		((l *= 2), w.style(e, t, l + c), (n = n || []));
	}
	return (
		n &&
			((l = +l || +u || 0),
			(i = n[1] ? l + (n[1] + 1) * n[2] : +n[2]),
			r && ((r.unit = c), (r.start = l), (r.end = i))),
		i
	);
});
/** @line 4249 */
(function getDefaultDisplay(elem) {
	var temp,
		doc = elem.ownerDocument,
		nodeName2 = elem.nodeName,
		display = defaultDisplayMap[nodeName2];
	if (display) {
		return display;
	}
	temp = doc.body.appendChild(doc.createElement(nodeName2));
	display = jQuery2.css(temp, "display");
	temp.parentNode.removeChild(temp);
	if (display === "none") {
		display = "block";
	}
	defaultDisplayMap[nodeName2] = display;
	return display;
});
/** @line 4249 */
(function vr(e) {
	var t,
		n = e.ownerDocument,
		r = e.nodeName,
		o = Vt[r];
	return (
		o ||
		((t = n.body.appendChild(n.createElement(r))),
		(o = i.css(t, "display")),
		t.parentNode.removeChild(t),
		o === "none" && (o = "block"),
		(Vt[r] = o),
		o)
	);
});
/** @line 4272 */
(function showHide(elements, show) {
	var display,
		elem,
		values = [],
		index = 0,
		length = elements.length;
	for (; index < length; index++) {
		elem = elements[index];
		if (!elem.style) {
			continue;
		}
		display = elem.style.display;
		if (show) {
			if (display === "none") {
				values[index] = dataPriv.get(elem, "display") || null;
				if (!values[index]) {
					elem.style.display = "";
				}
			}
			if (elem.style.display === "" && isHiddenWithinTree(elem)) {
				values[index] = getDefaultDisplay(elem);
			}
		} else {
			if (display !== "none") {
				values[index] = "none";
				dataPriv.set(elem, "display", display);
			}
		}
	}
	for (index = 0; index < length; index++) {
		if (values[index] != null) {
			elements[index].style.display = values[index];
		}
	}
	return elements;
});
/** @line 4272 */
(function ae(e, t) {
	for (var n, r, o = [], f = 0, u = e.length; f < u; f++)
		((r = e[f]),
			r.style &&
				((n = r.style.display),
				t
					? (n === "none" && ((o[f] = x.get(r, "display") || null), o[f] || (r.style.display = "")),
						r.style.display === "" && Ue(r) && (o[f] = vr(r)))
					: n !== "none" && ((o[f] = "none"), x.set(r, "display", n))));
	for (f = 0; f < u; f++) o[f] != null && (e[f].style.display = o[f]);
	return e;
});
/** @line 4272 */
(function ta(e, t) {
	for (var n, r, i = [], o = 0, s = e.length; o < s; o++)
		(r = e[o]).style &&
			((n = r.style.display),
			t
				? ("none" === n && ((i[o] = e1.get(r, "display") || null), i[o] || (r.style.display = "")),
					"" === r.style.display &&
						e7(r) &&
						(i[o] = (function (e) {
							var t,
								n = e.ownerDocument,
								r = e.nodeName,
								i = ts[r];
							return (
								i ||
									((t = n.body.appendChild(n.createElement(r))),
									(i = w.css(t, "display")),
									t.parentNode.removeChild(t),
									"none" === i && (i = "block"),
									(ts[r] = i)),
								i
							);
						})(r)))
				: "none" !== n && ((i[o] = "none"), e1.set(r, "display", n)));
	for (o = 0; o < s; o++) null != i[o] && (e[o].style.display = i[o]);
	return e;
});
/** @line 4327 */
(function (state) {
	if (typeof state === "boolean") {
		return state ? this.show() : this.hide();
	}
	return this.each(function () {
		if (isHiddenWithinTree(this)) {
			jQuery2(this).show();
		} else {
			jQuery2(this).hide();
		}
	});
});
/** @line 4327 */
(function (e) {
	return typeof e == "boolean"
		? e
			? this.show()
			: this.hide()
		: this.each(function () {
				Ue(this) ? i(this).show() : i(this).hide();
			});
});
/** @line 4327 */
(function (e) {
	return "boolean" == typeof e
		? e
			? this.show()
			: this.hide()
		: this.each(function () {
				e7(this) ? w(this).show() : w(this).hide();
			});
});
/** @line 4378 */
(function getAll(context, tag) {
	var ret;
	if (typeof context.querySelectorAll !== "undefined") {
		ret = context.querySelectorAll(tag || "*");
	} else {
		ret = [];
	}
	if (tag === void 0 || (tag && nodeName(context, tag))) {
		return jQuery2.merge([context], ret);
	}
	return ret;
});
/** @line 4378 */
(function q(e, t) {
	var n;
	return (
		typeof e.querySelectorAll < "u" ? (n = e.querySelectorAll(t || "*")) : (n = []),
		t === void 0 || (t && S(e, t)) ? i.merge([e], n) : n
	);
});
/** @line 4378 */
(function tp(e, t) {
	var n;
	return ((n = void 0 !== e.querySelectorAll ? e.querySelectorAll(t || "*") : []),
	void 0 === t || (t && C(e, t)))
		? w.merge([e], n)
		: n;
});
/** @line 4405 */
(function setGlobalEval(elems, refElements) {
	var i2 = 0,
		l = elems.length;
	for (; i2 < l; i2++) {
		dataPriv.set(
			elems[i2],
			"globalEval",
			!refElements || dataPriv.get(refElements[i2], "globalEval"),
		);
	}
});
/** @line 4405 */
(function at(e, t) {
	for (var n = 0, r = e.length; n < r; n++)
		x.set(e[n], "globalEval", !t || x.get(t[n], "globalEval"));
});
/** @line 4420 */
(function buildFragment(elems, context, scripts, selection, ignored) {
	var elem,
		tmp,
		tag,
		wrap,
		attached,
		i2,
		j,
		fragment = context.createDocumentFragment(),
		nodes = [],
		l = elems.length;
	for (i2 = 0; i2 < l; i2++) {
		elem = elems[i2];
		if (elem || elem === 0) {
			if (toType(elem) === "object" && (elem.nodeType || isArrayLike(elem))) {
				jQuery2.merge(nodes, elem.nodeType ? [elem] : elem);
			} else if (!rhtml.test(elem)) {
				nodes.push(context.createTextNode(elem));
			} else {
				tmp = tmp || fragment.appendChild(context.createElement("div"));
				tag = (rtagName.exec(elem) || ["", ""])[1].toLowerCase();
				wrap = wrapMap[tag] || arr;
				j = wrap.length;
				while (--j > -1) {
					tmp = tmp.appendChild(context.createElement(wrap[j]));
				}
				tmp.innerHTML = jQuery2.htmlPrefilter(elem);
				jQuery2.merge(nodes, tmp.childNodes);
				tmp = fragment.firstChild;
				tmp.textContent = "";
			}
		}
	}
	fragment.textContent = "";
	for (i2 = 0; i2 < nodes.length; i2++) {
		elem = nodes[i2];
		if (selection && jQuery2.inArray(elem, selection) > -1) {
			if (ignored) {
				ignored.push(elem);
			}
			continue;
		}
		attached = isAttached(elem);
		tmp = getAll(fragment.appendChild(elem), "script");
		if (attached) {
			setGlobalEval(tmp);
		}
		if (scripts) {
			for (j = 0; j < tmp.length; j++) {
				elem = tmp[j];
				if (rscriptType.test(elem.type || "")) {
					scripts.push(elem);
				}
			}
		}
	}
	return fragment;
});
/** @line 4420 */
(function Jt(e, t, n, r, o) {
	var f,
		u,
		a,
		s,
		c,
		p,
		d,
		l = t.createDocumentFragment(),
		h = [],
		g = e.length;
	for (p = 0; p < g; p++)
		if (((f = e[p]), f || f === 0))
			if (ye(f) === "object" && (f.nodeType || qe(f))) i.merge(h, f.nodeType ? [f] : f);
			else if (!br.test(f)) h.push(t.createTextNode(f));
			else {
				for (
					u = u || l.appendChild(t.createElement("div")),
						a = (Gt.exec(f) || ["", ""])[1].toLowerCase(),
						s = z[a] || O,
						d = s.length;
					--d > -1;
				)
					u = u.appendChild(t.createElement(s[d]));
				((u.innerHTML = i.htmlPrefilter(f)),
					i.merge(h, u.childNodes),
					(u = l.firstChild),
					(u.textContent = ""));
			}
	for (l.textContent = "", p = 0; p < h.length; p++) {
		if (((f = h[p]), r && i.inArray(f, r) > -1)) {
			o && o.push(f);
			continue;
		}
		if (((c = je(f)), (u = q(l.appendChild(f), "script")), c && at(u), n))
			for (d = 0; d < u.length; d++) ((f = u[d]), Yt.test(f.type || "") && n.push(f));
	}
	return l;
});
/** @line 4420 */
(function tv(e, t, r, i, o) {
	var s,
		a,
		u,
		c,
		l,
		f,
		p = t.createDocumentFragment(),
		d = [],
		g = e.length;
	for (l = 0; l < g; l++)
		if ((s = e[l]) || 0 === s)
			if ("object" === h(s) && (s.nodeType || v(s))) w.merge(d, s.nodeType ? [s] : s);
			else if (tg.test(s)) {
				for (
					a = a || p.appendChild(t.createElement("div")),
						f = (u = tf[(tl.exec(s) || ["", ""])[1].toLowerCase()] || n).length;
					--f > -1;
				)
					a = a.appendChild(t.createElement(u[f]));
				((a.innerHTML = w.htmlPrefilter(s)),
					w.merge(d, a.childNodes),
					((a = p.firstChild).textContent = ""));
			} else d.push(t.createTextNode(s));
	for (p.textContent = "", l = 0; l < d.length; l++) {
		if (((s = d[l]), i && w.inArray(s, i) > -1)) {
			o && o.push(s);
			continue;
		}
		if (((c = tu(s)), (a = tp(p.appendChild(s), "script")), c && th(a), r))
			for (f = 0; f < a.length; f++) ((s = a[f]), td.test(s.type || "") && r.push(s));
	}
	return p;
});
/** @line 4509 */
(function restoreScript(elem) {
	if ((elem.type || "").slice(0, 5) === "true/") {
		elem.type = elem.type.slice(5);
	} else {
		elem.removeAttribute("type");
	}
	return elem;
});
/** @line 4509 */
(function mr(e) {
	return (
		(e.type || "").slice(0, 5) === "true/" ? (e.type = e.type.slice(5)) : e.removeAttribute("type"),
		e
	);
});
/** @line 4509 */
(function tm(e) {
	return (
		"true/" === (e.type || "").slice(0, 5) ? (e.type = e.type.slice(5)) : e.removeAttribute("type"),
		e
	);
});
/** @line 4519 */
(function domManip(collection, args, callback, ignored) {
	args = flat(args);
	var fragment,
		first,
		scripts,
		hasScripts,
		node,
		doc,
		i2 = 0,
		l = collection.length,
		iNoClone = l - 1,
		value = args[0],
		valueIsFunction = typeof value === "function";
	if (valueIsFunction) {
		return collection.each(function (index) {
			var self = collection.eq(index);
			args[0] = value.call(this, index, self.html());
			domManip(self, args, callback, ignored);
		});
	}
	if (l) {
		fragment = buildFragment(args, collection[0].ownerDocument, false, collection, ignored);
		first = fragment.firstChild;
		if (fragment.childNodes.length === 1) {
			fragment = first;
		}
		if (first || ignored) {
			scripts = jQuery2.map(getAll(fragment, "script"), disableScript);
			hasScripts = scripts.length;
			for (; i2 < l; i2++) {
				node = fragment;
				if (i2 !== iNoClone) {
					node = jQuery2.clone(node, true, true);
					if (hasScripts) {
						jQuery2.merge(scripts, getAll(node, "script"));
					}
				}
				callback.call(collection[i2], node, i2);
			}
			if (hasScripts) {
				doc = scripts[scripts.length - 1].ownerDocument;
				jQuery2.map(scripts, restoreScript);
				for (i2 = 0; i2 < hasScripts; i2++) {
					node = scripts[i2];
					if (
						rscriptType.test(node.type || "") &&
						!dataPriv.get(node, "globalEval") &&
						jQuery2.contains(doc, node)
					) {
						if (node.src && (node.type || "").toLowerCase() !== "module") {
							if (jQuery2._evalUrl && !node.noModule) {
								jQuery2._evalUrl(
									node.src,
									{
										nonce: node.nonce,
										crossOrigin: node.crossOrigin,
									},
									doc,
								);
							}
						} else {
							DOMEval(node.textContent, node, doc);
						}
					}
				}
			}
		}
	}
	return collection;
});
/** @line 4519 */
(function se(e, t, n, r) {
	t = St(t);
	var o,
		f,
		u,
		a,
		s,
		c,
		p = 0,
		d = e.length,
		l = d - 1,
		h = t[0],
		g = typeof h == "function";
	if (g)
		return e.each(function (y) {
			var v = e.eq(y);
			((t[0] = h.call(this, y, v.html())), se(v, t, n, r));
		});
	if (
		d &&
		((o = Jt(t, e[0].ownerDocument, !1, e, r)),
		(f = o.firstChild),
		o.childNodes.length === 1 && (o = f),
		f || r)
	) {
		for (u = i.map(q(o, "script"), Tr), a = u.length; p < d; p++)
			((s = o),
				p !== l && ((s = i.clone(s, !0, !0)), a && i.merge(u, q(s, "script"))),
				n.call(e[p], s, p));
		if (a)
			for (c = u[u.length - 1].ownerDocument, i.map(u, mr), p = 0; p < a; p++)
				((s = u[p]),
					Yt.test(s.type || "") &&
						!x.get(s, "globalEval") &&
						i.contains(c, s) &&
						(s.src && (s.type || "").toLowerCase() !== "module"
							? i._evalUrl &&
								!s.noModule &&
								i._evalUrl(s.src, { nonce: s.nonce, crossOrigin: s.crossOrigin }, c)
							: Dt(s.textContent, s, c)));
	}
	return e;
});
/** @line 4519 */
(function tx(e, t, n, r) {
	t = o(t);
	var i,
		s,
		a,
		u,
		c,
		l,
		f = 0,
		p = e.length,
		d = p - 1,
		h = t[0];
	if ("function" == typeof h)
		return e.each(function (i) {
			var o = e.eq(i);
			((t[0] = h.call(this, i, o.html())), tx(o, t, n, r));
		});
	if (
		p &&
		((s = (i = tv(t, e[0].ownerDocument, !1, e, r)).firstChild),
		1 === i.childNodes.length && (i = s),
		s || r)
	) {
		for (u = (a = w.map(tp(i, "script"), ty)).length; f < p; f++)
			((c = i),
				f !== d && ((c = w.clone(c, !0, !0)), u && w.merge(a, tp(c, "script"))),
				n.call(e[f], c, f));
		if (u)
			for (l = a[a.length - 1].ownerDocument, w.map(a, tm), f = 0; f < u; f++)
				((c = a[f]),
					td.test(c.type || "") &&
						!e1.get(c, "globalEval") &&
						w.contains(l, c) &&
						(c.src && "module" !== (c.type || "").toLowerCase()
							? w._evalUrl &&
								!c.noModule &&
								w._evalUrl(c.src, { nonce: c.nonce, crossOrigin: c.crossOrigin }, l)
							: x(c.textContent, c, l)));
	}
	return e;
});
/** @line 4532 */
(function (index) {
	var self = collection.eq(index);
	args[0] = value.call(this, index, self.html());
	domManip(self, args, callback, ignored);
});
/** @line 4532 */
(function (y) {
	var v = e.eq(y);
	((t[0] = h.call(this, y, v.html())), se(v, t, n, r));
});
/** @line 4616 */
(function on(elem, types, selector, data, fn, one) {
	var origFn, type;
	if (typeof types === "object") {
		if (typeof selector !== "string") {
			data = data || selector;
			selector = void 0;
		}
		for (type in types) {
			on(elem, type, selector, data, types[type], one);
		}
		return elem;
	}
	if (data == null && fn == null) {
		fn = selector;
		data = selector = void 0;
	} else if (fn == null) {
		if (typeof selector === "string") {
			fn = data;
			data = void 0;
		} else {
			fn = data;
			data = selector;
			selector = void 0;
		}
	}
	if (fn === false) {
		fn = returnFalse;
	} else if (!fn) {
		return elem;
	}
	if (one === 1) {
		origFn = fn;
		fn = function (event) {
			jQuery2().off(event);
			return origFn.apply(this, arguments);
		};
		fn.guid = origFn.guid || (origFn.guid = jQuery2.guid++);
	}
	return elem.each(function () {
		jQuery2.event.add(this, types, fn, data, selector);
	});
});
/** @line 4616 */
(function st(e, t, n, r, o, f) {
	var u, a;
	if (typeof t == "object") {
		typeof n != "string" && ((r = r || n), (n = void 0));
		for (a in t) st(e, a, n, r, t[a], f);
		return e;
	}
	if (
		(r == null && o == null
			? ((o = n), (r = n = void 0))
			: o == null &&
				(typeof n == "string" ? ((o = r), (r = void 0)) : ((o = r), (r = n), (n = void 0))),
		o === !1)
	)
		o = le;
	else if (!o) return e;
	return (
		f === 1 &&
			((u = o),
			(o = function (s) {
				return (i().off(s), u.apply(this, arguments));
			}),
			(o.guid = u.guid || (u.guid = i.guid++))),
		e.each(function () {
			i.event.add(this, t, o, r, n);
		})
	);
});
/** @line 4616 */
(function tj(e, t, n, r, i, o) {
	var s, a;
	if ("object" == typeof t) {
		for (a in ("string" != typeof n && ((r = r || n), (n = void 0)), t)) tj(e, a, n, r, t[a], o);
		return e;
	}
	if (
		(null == r && null == i
			? ((i = n), (r = n = void 0))
			: null == i &&
				("string" == typeof n ? ((i = r), (r = void 0)) : ((i = r), (r = n), (n = void 0))),
		!1 === i)
	)
		i = tC;
	else if (!i) return e;
	return (
		1 === o &&
			((s = i),
			((i = function (e) {
				return (w().off(e), s.apply(this, arguments));
			}).guid = s.guid || (s.guid = w.guid++))),
		e.each(function () {
			w.event.add(this, t, i, r, n);
		})
	);
});
/** @line 4683 */
(function (elem, types, handler, data, selector) {
	var handleObjIn,
		eventHandle,
		tmp,
		events,
		t,
		handleObj,
		special,
		handlers,
		type,
		namespaces,
		origType,
		elemData = dataPriv.get(elem);
	if (!acceptData(elem)) {
		return;
	}
	if (handler.handler) {
		handleObjIn = handler;
		handler = handleObjIn.handler;
		selector = handleObjIn.selector;
	}
	if (selector) {
		jQuery2.find.matchesSelector(documentElement$1, selector);
	}
	if (!handler.guid) {
		handler.guid = jQuery2.guid++;
	}
	if (!(events = elemData.events)) {
		events = elemData.events = /* @__PURE__ */ Object.create(null);
	}
	if (!(eventHandle = elemData.handle)) {
		eventHandle = elemData.handle = function (e) {
			return typeof jQuery2 !== "undefined" && jQuery2.event.triggered !== e.type
				? jQuery2.event.dispatch.apply(elem, arguments)
				: void 0;
		};
	}
	types = (types || "").match(rnothtmlwhite) || [""];
	t = types.length;
	while (t--) {
		tmp = rtypenamespace.exec(types[t]) || [];
		type = origType = tmp[1];
		namespaces = (tmp[2] || "").split(".").sort();
		if (!type) {
			continue;
		}
		special = jQuery2.event.special[type] || {};
		type = (selector ? special.delegateType : special.bindType) || type;
		special = jQuery2.event.special[type] || {};
		handleObj = jQuery2.extend(
			{
				type,
				origType,
				data,
				handler,
				guid: handler.guid,
				selector,
				needsContext: selector && jQuery2.expr.match.needsContext.test(selector),
				namespace: namespaces.join("."),
			},
			handleObjIn,
		);
		if (!(handlers = events[type])) {
			handlers = events[type] = [];
			handlers.delegateCount = 0;
			if (!special.setup || special.setup.call(elem, data, namespaces, eventHandle) === false) {
				if (elem.addEventListener) {
					elem.addEventListener(type, eventHandle);
				}
			}
		}
		if (special.add) {
			special.add.call(elem, handleObj);
			if (!handleObj.handler.guid) {
				handleObj.handler.guid = handler.guid;
			}
		}
		if (selector) {
			handlers.splice(handlers.delegateCount++, 0, handleObj);
		} else {
			handlers.push(handleObj);
		}
	}
});
/** @line 4683 */
(function (e, t, n, r, o) {
	var f,
		u,
		a,
		s,
		c,
		p,
		d,
		l,
		h,
		g,
		y,
		v = x.get(e);
	if (Ce(e))
		for (
			n.handler && ((f = n), (n = f.handler), (o = f.selector)),
				o && i.find.matchesSelector(Q, o),
				n.guid || (n.guid = i.guid++),
				(s = v.events) || (s = v.events = Object.create(null)),
				(u = v.handle) ||
					(u = v.handle =
						function (j) {
							return typeof i < "u" && i.event.triggered !== j.type
								? i.event.dispatch.apply(e, arguments)
								: void 0;
						}),
				t = (t || "").match(F) || [""],
				c = t.length;
			c--;
		)
			((a = Kt.exec(t[c]) || []),
				(h = y = a[1]),
				(g = (a[2] || "").split(".").sort()),
				h &&
					((d = i.event.special[h] || {}),
					(h = (o ? d.delegateType : d.bindType) || h),
					(d = i.event.special[h] || {}),
					(p = i.extend(
						{
							type: h,
							origType: y,
							data: r,
							handler: n,
							guid: n.guid,
							selector: o,
							needsContext: o && i.expr.match.needsContext.test(o),
							namespace: g.join("."),
						},
						f,
					)),
					(l = s[h]) ||
						((l = s[h] = []),
						(l.delegateCount = 0),
						(!d.setup || d.setup.call(e, r, g, u) === !1) &&
							e.addEventListener &&
							e.addEventListener(h, u)),
					d.add && (d.add.call(e, p), p.handler.guid || (p.handler.guid = n.guid)),
					o ? l.splice(l.delegateCount++, 0, p) : l.push(p)));
});
/** @line 4683 */
(function (e, t, n, r, i) {
	var o,
		s,
		a,
		u,
		c,
		l,
		f,
		p,
		d,
		h,
		g,
		v = e1.get(e);
	if (eZ(e))
		for (
			n.handler && ((n = (o = n).handler), (i = o.selector)),
				i && w.find.matchesSelector(H, i),
				n.guid || (n.guid = w.guid++),
				(u = v.events) || (u = v.events = Object.create(null)),
				(s = v.handle) ||
					(s = v.handle =
						function (t) {
							return w.event.triggered !== t.type ? w.event.dispatch.apply(e, arguments) : void 0;
						}),
				c = (t = (t || "").match(J) || [""]).length;
			c--;
		)
			((d = g = (a = tT.exec(t[c]) || [])[1]),
				(h = (a[2] || "").split(".").sort()),
				d &&
					((f = w.event.special[d] || {}),
					(d = (i ? f.delegateType : f.bindType) || d),
					(f = w.event.special[d] || {}),
					(l = w.extend(
						{
							type: d,
							origType: g,
							data: r,
							handler: n,
							guid: n.guid,
							selector: i,
							needsContext: i && w.expr.match.needsContext.test(i),
							namespace: h.join("."),
						},
						o,
					)),
					(p = u[d]) ||
						(((p = u[d] = []).delegateCount = 0),
						(!f.setup || !1 === f.setup.call(e, r, h, s)) &&
							e.addEventListener &&
							e.addEventListener(d, s)),
					f.add && (f.add.call(e, l), l.handler.guid || (l.handler.guid = n.guid)),
					i ? p.splice(p.delegateCount++, 0, l) : p.push(l)));
});
/** @line 4795 */
(function (elem, types, handler, selector, mappedTypes) {
	var j,
		origCount,
		tmp,
		events,
		t,
		handleObj,
		special,
		handlers,
		type,
		namespaces,
		origType,
		elemData = dataPriv.hasData(elem) && dataPriv.get(elem);
	if (!elemData || !(events = elemData.events)) {
		return;
	}
	types = (types || "").match(rnothtmlwhite) || [""];
	t = types.length;
	while (t--) {
		tmp = rtypenamespace.exec(types[t]) || [];
		type = origType = tmp[1];
		namespaces = (tmp[2] || "").split(".").sort();
		if (!type) {
			for (type in events) {
				jQuery2.event.remove(elem, type + types[t], handler, selector, true);
			}
			continue;
		}
		special = jQuery2.event.special[type] || {};
		type = (selector ? special.delegateType : special.bindType) || type;
		handlers = events[type] || [];
		tmp = tmp[2] && new RegExp("(^|\\.)" + namespaces.join("\\.(?:.*\\.|)") + "(\\.|$)");
		origCount = j = handlers.length;
		while (j--) {
			handleObj = handlers[j];
			if (
				(mappedTypes || origType === handleObj.origType) &&
				(!handler || handler.guid === handleObj.guid) &&
				(!tmp || tmp.test(handleObj.namespace)) &&
				(!selector || selector === handleObj.selector || (selector === "**" && handleObj.selector))
			) {
				handlers.splice(j, 1);
				if (handleObj.selector) {
					handlers.delegateCount--;
				}
				if (special.remove) {
					special.remove.call(elem, handleObj);
				}
			}
		}
		if (origCount && !handlers.length) {
			if (!special.teardown || special.teardown.call(elem, namespaces, elemData.handle) === false) {
				jQuery2.removeEvent(elem, type, elemData.handle);
			}
			delete events[type];
		}
	}
	if (jQuery2.isEmptyObject(events)) {
		dataPriv.remove(elem, "handle events");
	}
});
/** @line 4795 */
(function (e, t, n, r, o) {
	var f,
		u,
		a,
		s,
		c,
		p,
		d,
		l,
		h,
		g,
		y,
		v = x.hasData(e) && x.get(e);
	if (!(!v || !(s = v.events))) {
		for (t = (t || "").match(F) || [""], c = t.length; c--;) {
			if (((a = Kt.exec(t[c]) || []), (h = y = a[1]), (g = (a[2] || "").split(".").sort()), !h)) {
				for (h in s) i.event.remove(e, h + t[c], n, r, !0);
				continue;
			}
			for (
				d = i.event.special[h] || {},
					h = (r ? d.delegateType : d.bindType) || h,
					l = s[h] || [],
					a = a[2] && new RegExp("(^|\\.)" + g.join("\\.(?:.*\\.|)") + "(\\.|$)"),
					u = f = l.length;
				f--;
			)
				((p = l[f]),
					(o || y === p.origType) &&
						(!n || n.guid === p.guid) &&
						(!a || a.test(p.namespace)) &&
						(!r || r === p.selector || (r === "**" && p.selector)) &&
						(l.splice(f, 1), p.selector && l.delegateCount--, d.remove && d.remove.call(e, p)));
			u &&
				!l.length &&
				((!d.teardown || d.teardown.call(e, g, v.handle) === !1) && i.removeEvent(e, h, v.handle),
				delete s[h]);
		}
		i.isEmptyObject(s) && x.remove(e, "handle events");
	}
});
/** @line 4795 */
(function (e, t, n, r, i) {
	var o,
		s,
		a,
		u,
		c,
		l,
		f,
		p,
		d,
		h,
		g,
		v = e1.hasData(e) && e1.get(e);
	if (v && (u = v.events)) {
		for (c = (t = (t || "").match(J) || [""]).length; c--;) {
			if (((d = g = (a = tT.exec(t[c]) || [])[1]), (h = (a[2] || "").split(".").sort()), !d)) {
				for (d in u) w.event.remove(e, d + t[c], n, r, !0);
				continue;
			}
			for (
				f = w.event.special[d] || {},
					p = u[(d = (r ? f.delegateType : f.bindType) || d)] || [],
					a = a[2] && RegExp("(^|\\.)" + h.join("\\.(?:.*\\.|)") + "(\\.|$)"),
					s = o = p.length;
				o--;
			)
				((l = p[o]),
					(i || g === l.origType) &&
						(!n || n.guid === l.guid) &&
						(!a || a.test(l.namespace)) &&
						(!r || r === l.selector || ("**" === r && l.selector)) &&
						(p.splice(o, 1), l.selector && p.delegateCount--, f.remove && f.remove.call(e, l)));
			s &&
				!p.length &&
				((f.teardown && !1 !== f.teardown.call(e, h, v.handle)) || w.removeEvent(e, d, v.handle),
				delete u[d]);
		}
		w.isEmptyObject(u) && e1.remove(e, "handle events");
	}
});
/** @line 4868 */
(function (nativeEvent) {
	var event,
		ret,
		matched,
		handleObj,
		i2,
		j,
		special,
		handlerQueue,
		handlers,
		args = new Array(arguments.length);
	event = jQuery2.event.fix(nativeEvent);
	handlers =
		(dataPriv.get(this, "events") || /* @__PURE__ */ Object.create(null))[event.type] || [];
	special = jQuery2.event.special[event.type] || {};
	for (i2 = 0; i2 < arguments.length; i2++) {
		args[i2] = arguments[i2];
	}
	args[0] = event;
	event.delegateTarget = this;
	if (special.preDispatch && special.preDispatch.call(this, event) === false) {
		return;
	}
	handlerQueue = jQuery2.event.handlers.call(this, event, handlers);
	for (i2 = 0; i2 < handlerQueue.length && !event.isPropagationStopped(); i2++) {
		matched = handlerQueue[i2];
		event.currentTarget = matched.elem;
		for (j = 0; j < matched.handlers.length && !event.isImmediatePropagationStopped(); j++) {
			handleObj = matched.handlers[j];
			if (
				!event.rnamespace ||
				handleObj.namespace === false ||
				event.rnamespace.test(handleObj.namespace)
			) {
				event.handleObj = handleObj;
				event.data = handleObj.data;
				ret = ((jQuery2.event.special[handleObj.origType] || {}).handle || handleObj.handler).apply(
					matched.elem,
					args,
				);
				if (ret !== void 0) {
					if ((event.result = ret) === false) {
						event.preventDefault();
						event.stopPropagation();
					}
				}
			}
		}
	}
	if (special.postDispatch) {
		special.postDispatch.call(this, event);
	}
	return event.result;
});
/** @line 4868 */
(function (e) {
	var t,
		n,
		r,
		o,
		f,
		u,
		a,
		s,
		c,
		p = new Array(arguments.length);
	for (
		t = i.event.fix(e),
			c = (x.get(this, "events") || Object.create(null))[t.type] || [],
			a = i.event.special[t.type] || {},
			f = 0;
		f < arguments.length;
		f++
	)
		p[f] = arguments[f];
	if (
		((p[0] = t), (t.delegateTarget = this), !(a.preDispatch && a.preDispatch.call(this, t) === !1))
	) {
		for (
			s = i.event.handlers.call(this, t, c), f = 0;
			f < s.length && !t.isPropagationStopped();
			f++
		)
			for (
				r = s[f], t.currentTarget = r.elem, u = 0;
				u < r.handlers.length && !t.isImmediatePropagationStopped();
				u++
			)
				((o = r.handlers[u]),
					(!t.rnamespace || o.namespace === !1 || t.rnamespace.test(o.namespace)) &&
						((t.handleObj = o),
						(t.data = o.data),
						(n = ((i.event.special[o.origType] || {}).handle || o.handler).apply(r.elem, p)),
						n !== void 0 && (t.result = n) === !1 && (t.preventDefault(), t.stopPropagation())));
		return (a.postDispatch && a.postDispatch.call(this, t), t.result);
	}
});
/** @line 4868 */
(function (e) {
	var t,
		n,
		r,
		i,
		o,
		s,
		a,
		u,
		c,
		l = Array(arguments.length);
	for (
		t = w.event.fix(e),
			c = (e1.get(this, "events") || Object.create(null))[t.type] || [],
			a = w.event.special[t.type] || {},
			o = 0;
		o < arguments.length;
		o++
	)
		l[o] = arguments[o];
	if (
		((l[0] = t), (t.delegateTarget = this), !a.preDispatch || !1 !== a.preDispatch.call(this, t))
	) {
		for (
			u = w.event.handlers.call(this, t, c), o = 0;
			o < u.length && !t.isPropagationStopped();
			o++
		)
			for (
				t.currentTarget = (r = u[o]).elem, s = 0;
				s < r.handlers.length && !t.isImmediatePropagationStopped();
				s++
			)
				((i = r.handlers[s]),
					(!t.rnamespace || !1 === i.namespace || t.rnamespace.test(i.namespace)) &&
						((t.handleObj = i),
						(t.data = i.data),
						void 0 !==
							(n = ((w.event.special[i.origType] || {}).handle || i.handler).apply(r.elem, l)) &&
							!1 === (t.result = n) &&
							(t.preventDefault(), t.stopPropagation())));
		return (a.postDispatch && a.postDispatch.call(this, t), t.result);
	}
});
/** @line 4940 */
(function (event, handlers) {
	var i2,
		handleObj,
		sel,
		matchedHandlers,
		matchedSelectors,
		handlerQueue = [],
		delegateCount = handlers.delegateCount,
		cur = event.target;
	if (
		delegateCount && // Support: Firefox <=42 - 66+
		// Suppress spec-violating clicks indicating a non-primary pointer button (trac-3861)
		// https://www.w3.org/TR/DOM-Level-3-Events/#event-type-click
		// Support: IE 11+
		// ...but not arrow key "clicks" of radio inputs, which can have `button` -1 (gh-2343)
		!(event.type === "click" && event.button >= 1)
	) {
		for (; cur !== this; cur = cur.parentNode || this) {
			if (cur.nodeType === 1 && !(event.type === "click" && cur.disabled === true)) {
				matchedHandlers = [];
				matchedSelectors = {};
				for (i2 = 0; i2 < delegateCount; i2++) {
					handleObj = handlers[i2];
					sel = handleObj.selector + " ";
					if (matchedSelectors[sel] === void 0) {
						matchedSelectors[sel] = handleObj.needsContext
							? jQuery2(sel, this).index(cur) > -1
							: jQuery2.find(sel, this, null, [cur]).length;
					}
					if (matchedSelectors[sel]) {
						matchedHandlers.push(handleObj);
					}
				}
				if (matchedHandlers.length) {
					handlerQueue.push({ elem: cur, handlers: matchedHandlers });
				}
			}
		}
	}
	cur = this;
	if (delegateCount < handlers.length) {
		handlerQueue.push({ elem: cur, handlers: handlers.slice(delegateCount) });
	}
	return handlerQueue;
});
/** @line 4940 */
(function (e, t) {
	var n,
		r,
		o,
		f,
		u,
		a = [],
		s = t.delegateCount,
		c = e.target;
	if (s && !(e.type === "click" && e.button >= 1)) {
		for (; c !== this; c = c.parentNode || this)
			if (c.nodeType === 1 && !(e.type === "click" && c.disabled === !0)) {
				for (f = [], u = {}, n = 0; n < s; n++)
					((r = t[n]),
						(o = r.selector + " "),
						u[o] === void 0 &&
							(u[o] = r.needsContext
								? i(o, this).index(c) > -1
								: i.find(o, this, null, [c]).length),
						u[o] && f.push(r));
				f.length && a.push({ elem: c, handlers: f });
			}
	}
	return ((c = this), s < t.length && a.push({ elem: c, handlers: t.slice(s) }), a);
});
/** @line 4940 */
(function (e, t) {
	var n,
		r,
		i,
		o,
		s,
		a = [],
		u = t.delegateCount,
		c = e.target;
	if (u && !("click" === e.type && e.button >= 1)) {
		for (; c !== this; c = c.parentNode || this)
			if (1 === c.nodeType && ("click" !== e.type || !0 !== c.disabled)) {
				for (n = 0, o = [], s = {}; n < u; n++)
					(void 0 === s[(i = (r = t[n]).selector + " ")] &&
						(s[i] = r.needsContext ? w(i, this).index(c) > -1 : w.find(i, this, null, [c]).length),
						s[i] && o.push(r));
				o.length && a.push({ elem: c, handlers: o });
			}
	}
	return ((c = this), u < t.length && a.push({ elem: c, handlers: t.slice(u) }), a);
});
/** @line 4994 */
(function (name, hook) {
	Object.defineProperty(jQuery2.Event.prototype, name, {
		enumerable: true,
		configurable: true,
		get:
			typeof hook === "function"
				? function () {
						if (this.originalEvent) {
							return hook(this.originalEvent);
						}
					}
				: function () {
						if (this.originalEvent) {
							return this.originalEvent[name];
						}
					},
		set: function (value) {
			Object.defineProperty(this, name, {
				enumerable: true,
				configurable: true,
				writable: true,
				value,
			});
		},
	});
});
/** @line 4994 */
(function (e, t) {
	Object.defineProperty(i.Event.prototype, e, {
		enumerable: !0,
		configurable: !0,
		get:
			typeof t == "function"
				? function () {
						if (this.originalEvent) return t(this.originalEvent);
					}
				: function () {
						if (this.originalEvent) return this.originalEvent[e];
					},
		set: function (n) {
			Object.defineProperty(this, e, { enumerable: !0, configurable: !0, writable: !0, value: n });
		},
	});
});
/** @line 4994 */
(function (e, t) {
	Object.defineProperty(w.Event.prototype, e, {
		enumerable: !0,
		configurable: !0,
		get:
			"function" == typeof t
				? function () {
						if (this.originalEvent) return t(this.originalEvent);
					}
				: function () {
						if (this.originalEvent) return this.originalEvent[e];
					},
		set: function (t) {
			Object.defineProperty(this, e, { enumerable: !0, configurable: !0, writable: !0, value: t });
		},
	});
});
/** @line 5037 */
(function (data) {
	var el = this || data;
	if (rcheckableType.test(el.type) && el.click && nodeName(el, "input")) {
		leverageNative(el, "click", true);
	}
	return false;
});
/** @line 5037 */
(function (e) {
	var t = this || e;
	return (Xe.test(t.type) && t.click && S(t, "input") && ze(t, "click", !0), !1);
});
/** @line 5054 */
(function (data) {
	var el = this || data;
	if (rcheckableType.test(el.type) && el.click && nodeName(el, "input")) {
		leverageNative(el, "click");
	}
	return true;
});
/** @line 5054 */
(function (e) {
	var t = this || e;
	return (Xe.test(t.type) && t.click && S(t, "input") && ze(t, "click"), !0);
});
/** @line 5073 */
(function (event) {
	var target = event.target;
	return (
		(rcheckableType.test(target.type) &&
			target.click &&
			nodeName(target, "input") &&
			dataPriv.get(target, "click")) ||
		nodeName(target, "a")
	);
});
/** @line 5105 */
(function leverageNative(el, type, isSetup) {
	if (!isSetup) {
		if (dataPriv.get(el, type) === void 0) {
			jQuery2.event.add(el, type, returnTrue);
		}
		return;
	}
	dataPriv.set(el, type, false);
	jQuery2.event.add(el, type, {
		namespace: false,
		handler: function (event) {
			var result,
				saved = dataPriv.get(this, type);
			if (event.isTrigger & 1 && this[type]) {
				if (!saved.length) {
					saved = slice.call(arguments);
					dataPriv.set(this, type, saved);
					this[type]();
					result = dataPriv.get(this, type);
					dataPriv.set(this, type, false);
					if (saved !== result) {
						event.stopImmediatePropagation();
						event.preventDefault();
						return result && result.value;
					}
				} else if ((jQuery2.event.special[type] || {}).delegateType) {
					event.stopPropagation();
				}
			} else if (saved.length) {
				dataPriv.set(this, type, {
					value: jQuery2.event.trigger(saved[0], saved.slice(1), this),
				});
				event.stopPropagation();
				event.isImmediatePropagationStopped = returnTrue;
			}
		},
	});
});
/** @line 5105 */
(function ze(e, t, n) {
	if (!n) {
		x.get(e, t) === void 0 && i.event.add(e, t, ce);
		return;
	}
	(x.set(e, t, !1),
		i.event.add(e, t, {
			namespace: !1,
			handler: function (r) {
				var o,
					f = x.get(this, t);
				if (r.isTrigger & 1 && this[t]) {
					if (f.length) (i.event.special[t] || {}).delegateType && r.stopPropagation();
					else if (
						((f = $.call(arguments)),
						x.set(this, t, f),
						this[t](),
						(o = x.get(this, t)),
						x.set(this, t, !1),
						f !== o)
					)
						return (r.stopImmediatePropagation(), r.preventDefault(), o && o.value);
				} else
					f.length &&
						(x.set(this, t, { value: i.event.trigger(f[0], f.slice(1), this) }),
						r.stopPropagation(),
						(r.isImmediatePropagationStopped = ce));
			},
		}));
});
/** @line 5105 */
(function tS(e, t, n) {
	if (!n) {
		void 0 === e1.get(e, t) && w.event.add(e, t, tw);
		return;
	}
	(e1.set(e, t, !1),
		w.event.add(e, t, {
			namespace: !1,
			handler: function (e) {
				var n,
					r = e1.get(this, t);
				if (1 & e.isTrigger && this[t]) {
					if (r.length) (w.event.special[t] || {}).delegateType && e.stopPropagation();
					else if (
						((r = i.call(arguments)),
						e1.set(this, t, r),
						this[t](),
						(n = e1.get(this, t)),
						e1.set(this, t, !1),
						r !== n)
					)
						return (e.stopImmediatePropagation(), e.preventDefault(), n && n.value);
				} else
					r.length &&
						(e1.set(this, t, { value: w.event.trigger(r[0], r.slice(1), this) }),
						e.stopPropagation(),
						(e.isImmediatePropagationStopped = tw));
			},
		}));
});
/** @line 5119 */
(function (event) {
	var result,
		saved = dataPriv.get(this, type);
	if (event.isTrigger & 1 && this[type]) {
		if (!saved.length) {
			saved = slice.call(arguments);
			dataPriv.set(this, type, saved);
			this[type]();
			result = dataPriv.get(this, type);
			dataPriv.set(this, type, false);
			if (saved !== result) {
				event.stopImmediatePropagation();
				event.preventDefault();
				return result && result.value;
			}
		} else if ((jQuery2.event.special[type] || {}).delegateType) {
			event.stopPropagation();
		}
	} else if (saved.length) {
		dataPriv.set(this, type, {
			value: jQuery2.event.trigger(saved[0], saved.slice(1), this),
		});
		event.stopPropagation();
		event.isImmediatePropagationStopped = returnTrue;
	}
});
/** @line 5119 */
(function (r) {
	var o,
		f = x.get(this, t);
	if (r.isTrigger & 1 && this[t]) {
		if (f.length) (i.event.special[t] || {}).delegateType && r.stopPropagation();
		else if (
			((f = $.call(arguments)),
			x.set(this, t, f),
			this[t](),
			(o = x.get(this, t)),
			x.set(this, t, !1),
			f !== o)
		)
			return (r.stopImmediatePropagation(), r.preventDefault(), o && o.value);
	} else
		f.length &&
			(x.set(this, t, { value: i.event.trigger(f[0], f.slice(1), this) }),
			r.stopPropagation(),
			(r.isImmediatePropagationStopped = ce));
});
/** @line 5119 */
(function (e) {
	var n,
		r = e1.get(this, t);
	if (1 & e.isTrigger && this[t]) {
		if (r.length) (w.event.special[t] || {}).delegateType && e.stopPropagation();
		else if (
			((r = i.call(arguments)),
			e1.set(this, t, r),
			this[t](),
			(n = e1.get(this, t)),
			e1.set(this, t, !1),
			r !== n)
		)
			return (e.stopImmediatePropagation(), e.preventDefault(), n && n.value);
	} else
		r.length &&
			(e1.set(this, t, { value: w.event.trigger(r[0], r.slice(1), this) }),
			e.stopPropagation(),
			(e.isImmediatePropagationStopped = tw));
});
/** @line 5213 */
(function (src, props) {
	if (!(this instanceof jQuery2.Event)) {
		return new jQuery2.Event(src, props);
	}
	if (src && src.type) {
		this.originalEvent = src;
		this.type = src.type;
		this.isDefaultPrevented = src.defaultPrevented ? returnTrue : returnFalse;
		this.target = src.target;
		this.currentTarget = src.currentTarget;
		this.relatedTarget = src.relatedTarget;
	} else {
		this.type = src;
	}
	if (props) {
		jQuery2.extend(this, props);
	}
	this.timeStamp = (src && src.timeStamp) || Date.now();
	this[jQuery2.expando] = true;
});
/** @line 5213 */
(function (e, t) {
	if (!(this instanceof i.Event)) return new i.Event(e, t);
	(e && e.type
		? ((this.originalEvent = e),
			(this.type = e.type),
			(this.isDefaultPrevented = e.defaultPrevented ? ce : le),
			(this.target = e.target),
			(this.currentTarget = e.currentTarget),
			(this.relatedTarget = e.relatedTarget))
		: (this.type = e),
		t && i.extend(this, t),
		(this.timeStamp = (e && e.timeStamp) || Date.now()),
		(this[i.expando] = !0));
});
/** @line 5280 */
(function () {
	var e = this.originalEvent;
	this.isImmediatePropagationStopped = returnTrue;
	if (e && !this.isSimulated) {
		e.stopImmediatePropagation();
	}
	this.stopPropagation();
});
/** @line 5280 */
(function () {
	var e = this.originalEvent;
	((this.isImmediatePropagationStopped = ce),
		e && !this.isSimulated && e.stopImmediatePropagation(),
		this.stopPropagation());
});
/** @line 5328 */
(function (type, delegateType) {
	function focusMappedHandler(nativeEvent) {
		var event = jQuery2.event.fix(nativeEvent);
		event.type = nativeEvent.type === "focusin" ? "focus" : "blur";
		event.isSimulated = true;
		if (event.target === event.currentTarget) {
			dataPriv.get(this, "handle")(event);
		}
	}
	jQuery2.event.special[type] = {
		// Utilize native event if possible so blur/focus sequence is correct
		setup: function () {
			leverageNative(this, type, true);
			if (isIE) {
				this.addEventListener(delegateType, focusMappedHandler);
			} else {
				return false;
			}
		},
		trigger: function () {
			leverageNative(this, type);
			return true;
		},
		teardown: function () {
			if (isIE) {
				this.removeEventListener(delegateType, focusMappedHandler);
			} else {
				return false;
			}
		},
		// Suppress native focus or blur if we're currently inside
		// a leveraged native-event stack
		_default: function (event) {
			return dataPriv.get(event.target, type);
		},
		delegateType,
	};
});
/** @line 5328 */
(function (e, t) {
	function n(r) {
		var o = i.event.fix(r);
		((o.type = r.type === "focusin" ? "focus" : "blur"),
			(o.isSimulated = !0),
			o.target === o.currentTarget && x.get(this, "handle")(o));
	}
	i.event.special[e] = {
		setup: function () {
			if ((ze(this, e, !0), E)) this.addEventListener(t, n);
			else return !1;
		},
		trigger: function () {
			return (ze(this, e), !0);
		},
		teardown: function () {
			if (E) this.removeEventListener(t, n);
			else return !1;
		},
		_default: function (r) {
			return x.get(r.target, e);
		},
		delegateType: t,
	};
});
/** @line 5328 */
(function (e, t) {
	function n(e) {
		var t = w.event.fix(e);
		((t.type = "focusin" === e.type ? "focus" : "blur"),
			(t.isSimulated = !0),
			t.target === t.currentTarget && e1.get(this, "handle")(t));
	}
	w.event.special[e] = {
		setup: function () {
			if ((tS(this, e, !0), !D)) return !1;
			this.addEventListener(t, n);
		},
		trigger: function () {
			return (tS(this, e), !0);
		},
		teardown: function () {
			if (!D) return !1;
			this.removeEventListener(t, n);
		},
		_default: function (t) {
			return e1.get(t.target, e);
		},
		delegateType: t,
	};
});
/** @line 5334 */
(function focusMappedHandler(nativeEvent) {
	var event = jQuery2.event.fix(nativeEvent);
	event.type = nativeEvent.type === "focusin" ? "focus" : "blur";
	event.isSimulated = true;
	if (event.target === event.currentTarget) {
		dataPriv.get(this, "handle")(event);
	}
});
/** @line 5334 */
(function n(r) {
	var o = i.event.fix(r);
	((o.type = r.type === "focusin" ? "focus" : "blur"),
		(o.isSimulated = !0),
		o.target === o.currentTarget && x.get(this, "handle")(o));
});
/** @line 5334 */
(function n(e) {
	var t = w.event.fix(e);
	((t.type = "focusin" === e.type ? "focus" : "blur"),
		(t.isSimulated = !0),
		t.target === t.currentTarget && e1.get(this, "handle")(t));
});
/** @line 5407 */
(function (orig, fix) {
	jQuery2.event.special[orig] = {
		delegateType: fix,
		bindType: fix,
		handle: function (event) {
			var ret,
				target = this,
				related = event.relatedTarget,
				handleObj = event.handleObj;
			if (!related || (related !== target && !jQuery2.contains(target, related))) {
				event.type = handleObj.origType;
				ret = handleObj.handler.apply(this, arguments);
				event.type = fix;
			}
			return ret;
		},
	};
});
/** @line 5407 */
(function (e, t) {
	i.event.special[e] = {
		delegateType: t,
		bindType: t,
		handle: function (n) {
			var r,
				o = this,
				f = n.relatedTarget,
				u = n.handleObj;
			return (
				(!f || (f !== o && !i.contains(o, f))) &&
					((n.type = u.origType), (r = u.handler.apply(this, arguments)), (n.type = t)),
				r
			);
		},
	};
});
/** @line 5407 */
(function (e, t) {
	w.event.special[e] = {
		delegateType: t,
		bindType: t,
		handle: function (e) {
			var n,
				r = e.relatedTarget,
				i = e.handleObj;
			return (
				(r && (r === this || w.contains(this, r))) ||
					((e.type = i.origType), (n = i.handler.apply(this, arguments)), (e.type = t)),
				n
			);
		},
	};
});
/** @line 5412 */
(function (event) {
	var ret,
		target = this,
		related = event.relatedTarget,
		handleObj = event.handleObj;
	if (!related || (related !== target && !jQuery2.contains(target, related))) {
		event.type = handleObj.origType;
		ret = handleObj.handler.apply(this, arguments);
		event.type = fix;
	}
	return ret;
});
/** @line 5412 */
(function (n) {
	var r,
		o = this,
		f = n.relatedTarget,
		u = n.handleObj;
	return (
		(!f || (f !== o && !i.contains(o, f))) &&
			((n.type = u.origType), (r = u.handler.apply(this, arguments)), (n.type = t)),
		r
	);
});
/** @line 5412 */
(function (e) {
	var n,
		r = e.relatedTarget,
		i = e.handleObj;
	return (
		(r && (r === this || w.contains(this, r))) ||
			((e.type = i.origType), (n = i.handler.apply(this, arguments)), (e.type = t)),
		n
	);
});
/** @line 5438 */
(function (types, selector, fn) {
	var handleObj, type;
	if (types && types.preventDefault && types.handleObj) {
		handleObj = types.handleObj;
		jQuery2(types.delegateTarget).off(
			handleObj.namespace ? handleObj.origType + "." + handleObj.namespace : handleObj.origType,
			handleObj.selector,
			handleObj.handler,
		);
		return this;
	}
	if (typeof types === "object") {
		for (type in types) {
			this.off(type, selector, types[type]);
		}
		return this;
	}
	if (selector === false || typeof selector === "function") {
		fn = selector;
		selector = void 0;
	}
	if (fn === false) {
		fn = returnFalse;
	}
	return this.each(function () {
		jQuery2.event.remove(this, types, fn, selector);
	});
});
/** @line 5438 */
(function (e, t, n) {
	var r, o;
	if (e && e.preventDefault && e.handleObj)
		return (
			(r = e.handleObj),
			i(e.delegateTarget).off(
				r.namespace ? r.origType + "." + r.namespace : r.origType,
				r.selector,
				r.handler,
			),
			this
		);
	if (typeof e == "object") {
		for (o in e) this.off(o, t, e[o]);
		return this;
	}
	return (
		(t === !1 || typeof t == "function") && ((n = t), (t = void 0)),
		n === !1 && (n = le),
		this.each(function () {
			i.event.remove(this, e, n, t);
		})
	);
});
/** @line 5438 */
(function (e, t, n) {
	var r, i;
	if (e && e.preventDefault && e.handleObj)
		return (
			(r = e.handleObj),
			w(e.delegateTarget).off(
				r.namespace ? r.origType + "." + r.namespace : r.origType,
				r.selector,
				r.handler,
			),
			this
		);
	if ("object" == typeof e) {
		for (i in e) this.off(i, t, e[i]);
		return this;
	}
	return (
		(!1 === t || "function" == typeof t) && ((n = t), (t = void 0)),
		!1 === n && (n = tC),
		this.each(function () {
			w.event.remove(this, e, n, t);
		})
	);
});
/** @line 5483 */
(function manipulationTarget(elem, content) {
	if (
		nodeName(elem, "table") &&
		nodeName(content.nodeType !== 11 ? content : content.firstChild, "tr")
	) {
		return jQuery2(elem).children("tbody")[0] || elem;
	}
	return elem;
});
/** @line 5483 */
(function Zt(e, t) {
	return (
		(S(e, "table") && S(t.nodeType !== 11 ? t : t.firstChild, "tr") && i(e).children("tbody")[0]) ||
		e
	);
});
/** @line 5483 */
(function tD(e, t) {
	return (
		(C(e, "table") && C(11 !== t.nodeType ? t : t.firstChild, "tr") && w(e).children("tbody")[0]) ||
		e
	);
});
/** @line 5493 */
(function cloneCopyEvent(src, dest) {
	var type,
		i2,
		l,
		events = dataPriv.get(src, "events");
	if (dest.nodeType !== 1) {
		return;
	}
	if (events) {
		dataPriv.remove(dest, "handle events");
		for (type in events) {
			for (i2 = 0, l = events[type].length; i2 < l; i2++) {
				jQuery2.event.add(dest, type, events[type][i2]);
			}
		}
	}
	if (dataUser.hasData(src)) {
		dataUser.set(dest, jQuery2.extend({}, dataUser.get(src)));
	}
});
/** @line 5493 */
(function en(e, t) {
	var n,
		r,
		o,
		f = x.get(e, "events");
	if (t.nodeType === 1) {
		if (f) {
			x.remove(t, "handle events");
			for (n in f) for (r = 0, o = f[n].length; r < o; r++) i.event.add(t, n, f[n][r]);
		}
		N.hasData(e) && N.set(t, i.extend({}, N.get(e)));
	}
});
/** @line 5493 */
(function tA(e, t) {
	var n,
		r,
		i,
		o = e1.get(e, "events");
	if (1 === t.nodeType) {
		if (o)
			for (n in (e1.remove(t, "handle events"), o))
				for (r = 0, i = o[n].length; r < i; r++) w.event.add(t, n, o[n][r]);
		e2.hasData(e) && e2.set(t, w.extend({}, e2.get(e)));
	}
});
/** @line 5517 */
(function remove(elem, selector, keepData) {
	var node,
		i2,
		nodes = selector ? jQuery2.filter(selector, elem) : elem;
	for (i2 = 0; i2 < nodes.length; i2++) {
		node = nodes[i2];
		if (!keepData && node.nodeType === 1) {
			jQuery2.cleanData(getAll(node));
		}
		if (node.parentNode) {
			if (keepData && isAttached(node)) {
				setGlobalEval(getAll(node, "script"));
			}
			node.parentNode.removeChild(node);
		}
	}
	return elem;
});
/** @line 5517 */
(function tn(e, t, n) {
	var r,
		o,
		f = t ? i.filter(t, e) : e;
	for (o = 0; o < f.length; o++)
		((r = f[o]),
			!n && r.nodeType === 1 && i.cleanData(q(r)),
			r.parentNode && (n && je(r) && at(q(r, "script")), r.parentNode.removeChild(r)));
	return e;
});
/** @line 5517 */
(function tE(e, t, n) {
	var r,
		i,
		o = t ? w.filter(t, e) : e;
	for (i = 0; i < o.length; i++)
		((r = o[i]),
			n || 1 !== r.nodeType || w.cleanData(tp(r)),
			r.parentNode && (n && tu(r) && th(tp(r, "script")), r.parentNode.removeChild(r)));
	return e;
});
/** @line 5543 */
(function (elem, dataAndEvents, deepDataAndEvents) {
	var i2,
		l,
		srcElements,
		destElements,
		clone = elem.cloneNode(true),
		inPage = isAttached(elem);
	if (isIE && (elem.nodeType === 1 || elem.nodeType === 11) && !jQuery2.isXMLDoc(elem)) {
		destElements = getAll(clone);
		srcElements = getAll(elem);
		for (i2 = 0, l = srcElements.length; i2 < l; i2++) {
			if (nodeName(destElements[i2], "textarea")) {
				destElements[i2].defaultValue = srcElements[i2].defaultValue;
			}
		}
	}
	if (dataAndEvents) {
		if (deepDataAndEvents) {
			srcElements = srcElements || getAll(elem);
			destElements = destElements || getAll(clone);
			for (i2 = 0, l = srcElements.length; i2 < l; i2++) {
				cloneCopyEvent(srcElements[i2], destElements[i2]);
			}
		} else {
			cloneCopyEvent(elem, clone);
		}
	}
	destElements = getAll(clone, "script");
	if (destElements.length > 0) {
		setGlobalEval(destElements, !inPage && getAll(elem, "script"));
	}
	return clone;
});
/** @line 5543 */
(function (e, t, n) {
	var r,
		o,
		f,
		u,
		a = e.cloneNode(!0),
		s = je(e);
	if (E && (e.nodeType === 1 || e.nodeType === 11) && !i.isXMLDoc(e))
		for (u = q(a), f = q(e), r = 0, o = f.length; r < o; r++)
			S(u[r], "textarea") && (u[r].defaultValue = f[r].defaultValue);
	if (t)
		if (n) for (f = f || q(e), u = u || q(a), r = 0, o = f.length; r < o; r++) en(f[r], u[r]);
		else en(e, a);
	return ((u = q(a, "script")), u.length > 0 && at(u, !s && q(e, "script")), a);
});
/** @line 5543 */
(function (e, t, n) {
	var r,
		i,
		o,
		s,
		a = e.cloneNode(!0),
		u = tu(e);
	if (D && (1 === e.nodeType || 11 === e.nodeType) && !w.isXMLDoc(e))
		for (s = tp(a), r = 0, i = (o = tp(e)).length; r < i; r++)
			C(s[r], "textarea") && (s[r].defaultValue = o[r].defaultValue);
	if (t)
		if (n) for (o = o || tp(e), s = s || tp(a), r = 0, i = o.length; r < i; r++) tA(o[r], s[r]);
		else tA(e, a);
	return ((s = tp(a, "script")).length > 0 && th(s, !u && tp(e, "script")), a);
});
/** @line 5592 */
(function (elems) {
	var data,
		elem,
		type,
		i2,
		special = jQuery2.event.special;
	for (i2 = 0; i2 < elems.length; i2++) {
		elem = elems[i2];
		if (acceptData(elem)) {
			if ((data = elem[dataPriv.expando])) {
				if (data.events) {
					for (type in data.events) {
						if (special[type]) {
							jQuery2.event.remove(elem, type);
						} else {
							jQuery2.removeEvent(elem, type, data.handle);
						}
					}
				}
				elem[dataPriv.expando] = void 0;
			}
			if (elem[dataUser.expando]) {
				elem[dataUser.expando] = void 0;
			}
		}
	}
});
/** @line 5592 */
(function (e) {
	var t,
		n,
		r,
		o,
		f = i.event.special;
	for (o = 0; o < e.length; o++)
		if (((n = e[o]), Ce(n))) {
			if ((t = n[x.expando])) {
				if (t.events)
					for (r in t.events) f[r] ? i.event.remove(n, r) : i.removeEvent(n, r, t.handle);
				n[x.expando] = void 0;
			}
			n[N.expando] && (n[N.expando] = void 0);
		}
});
/** @line 5592 */
(function (e) {
	var t,
		n,
		r,
		i,
		o = w.event.special;
	for (i = 0; i < e.length; i++)
		if (eZ((n = e[i]))) {
			if ((t = n[e1.expando])) {
				if (t.events)
					for (r in t.events) o[r] ? w.event.remove(n, r) : w.removeEvent(n, r, t.handle);
				n[e1.expando] = void 0;
			}
			n[e2.expando] && (n[e2.expando] = void 0);
		}
});
/** @line 5636 */
(function (value) {
	return access(
		this,
		function (value2) {
			return value2 === void 0
				? jQuery2.text(this)
				: this.empty().each(function () {
						if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
							this.textContent = value2;
						}
					});
		},
		null,
		value,
		arguments.length,
	);
});
/** @line 5636 */
(function (e) {
	return U(
		this,
		function (t) {
			return t === void 0
				? i.text(this)
				: this.empty().each(function () {
						(this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) &&
							(this.textContent = t);
					});
		},
		null,
		e,
		arguments.length,
	);
});
/** @line 5636 */
(function (e) {
	return V(
		this,
		function (e) {
			return void 0 === e
				? w.text(this)
				: this.empty().each(function () {
						(1 === this.nodeType || 11 === this.nodeType || 9 === this.nodeType) &&
							(this.textContent = e);
					});
		},
		null,
		e,
		arguments.length,
	);
});
/** @line 5637 */
(function (value2) {
	return value2 === void 0
		? jQuery2.text(this)
		: this.empty().each(function () {
				if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
					this.textContent = value2;
				}
			});
});
/** @line 5637 */
(function (t) {
	return t === void 0
		? i.text(this)
		: this.empty().each(function () {
				(this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) &&
					(this.textContent = t);
			});
});
/** @line 5637 */
(function (e) {
	return void 0 === e
		? w.text(this)
		: this.empty().each(function () {
				(1 === this.nodeType || 11 === this.nodeType || 9 === this.nodeType) &&
					(this.textContent = e);
			});
});
/** @line 5648 */
(function () {
	return domManip(this, arguments, function (elem) {
		if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
			var target = manipulationTarget(this, elem);
			target.appendChild(elem);
		}
	});
});
/** @line 5648 */
(function () {
	return tx(this, arguments, function (e) {
		(1 === this.nodeType || 11 === this.nodeType || 9 === this.nodeType) &&
			tD(this, e).appendChild(e);
	});
});
/** @line 5649 */
(function (elem) {
	if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
		var target = manipulationTarget(this, elem);
		target.appendChild(elem);
	}
});
/** @line 5649 */
(function (e) {
	(1 === this.nodeType || 11 === this.nodeType || 9 === this.nodeType) &&
		tD(this, e).appendChild(e);
});
/** @line 5657 */
(function () {
	return domManip(this, arguments, function (elem) {
		if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
			var target = manipulationTarget(this, elem);
			target.insertBefore(elem, target.firstChild);
		}
	});
});
/** @line 5657 */
(function () {
	return tx(this, arguments, function (e) {
		if (1 === this.nodeType || 11 === this.nodeType || 9 === this.nodeType) {
			var t = tD(this, e);
			t.insertBefore(e, t.firstChild);
		}
	});
});
/** @line 5658 */
(function (elem) {
	if (this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9) {
		var target = manipulationTarget(this, elem);
		target.insertBefore(elem, target.firstChild);
	}
});
/** @line 5658 */
(function (e) {
	if (1 === this.nodeType || 11 === this.nodeType || 9 === this.nodeType) {
		var t = tD(this, e);
		t.insertBefore(e, t.firstChild);
	}
});
/** @line 5682 */
(function () {
	var elem, i2;
	for (i2 = 0; i2 < this.length; i2++) {
		elem = this[i2];
		if (elem.nodeType === 1) {
			jQuery2.cleanData(getAll(elem, false));
			elem.textContent = "";
		}
	}
	return this;
});
/** @line 5682 */
(function () {
	var e, t;
	for (t = 0; t < this.length; t++)
		((e = this[t]), e.nodeType === 1 && (i.cleanData(q(e, !1)), (e.textContent = "")));
	return this;
});
/** @line 5682 */
(function () {
	var e, t;
	for (t = 0; t < this.length; t++)
		1 === (e = this[t]).nodeType && (w.cleanData(tp(e, !1)), (e.textContent = ""));
	return this;
});
/** @line 5700 */
(function (dataAndEvents, deepDataAndEvents) {
	dataAndEvents = dataAndEvents == null ? false : dataAndEvents;
	deepDataAndEvents = deepDataAndEvents == null ? dataAndEvents : deepDataAndEvents;
	return this.map(function () {
		return jQuery2.clone(this, dataAndEvents, deepDataAndEvents);
	});
});
/** @line 5700 */
(function (e, t) {
	return (
		(e = e ?? !1),
		(t = t ?? e),
		this.map(function () {
			return i.clone(this, e, t);
		})
	);
});
/** @line 5700 */
(function (e, t) {
	return (
		(e = null != e && e),
		(t = null == t ? e : t),
		this.map(function () {
			return w.clone(this, e, t);
		})
	);
});
/** @line 5709 */
(function (value) {
	return access(
		this,
		function (value2) {
			var elem = this[0] || {},
				i2 = 0,
				l = this.length;
			if (value2 === void 0 && elem.nodeType === 1) {
				return elem.innerHTML;
			}
			if (
				typeof value2 === "string" &&
				!rnoInnerhtml.test(value2) &&
				!wrapMap[(rtagName.exec(value2) || ["", ""])[1].toLowerCase()]
			) {
				value2 = jQuery2.htmlPrefilter(value2);
				try {
					for (; i2 < l; i2++) {
						elem = this[i2] || {};
						if (elem.nodeType === 1) {
							jQuery2.cleanData(getAll(elem, false));
							elem.innerHTML = value2;
						}
					}
					elem = 0;
				} catch (e) {}
			}
			if (elem) {
				this.empty().append(value2);
			}
		},
		null,
		value,
		arguments.length,
	);
});
/** @line 5709 */
(function (e) {
	return U(
		this,
		function (t) {
			var n = this[0] || {},
				r = 0,
				o = this.length;
			if (t === void 0 && n.nodeType === 1) return n.innerHTML;
			if (typeof t == "string" && !Cr.test(t) && !z[(Gt.exec(t) || ["", ""])[1].toLowerCase()]) {
				t = i.htmlPrefilter(t);
				try {
					for (; r < o; r++)
						((n = this[r] || {}), n.nodeType === 1 && (i.cleanData(q(n, !1)), (n.innerHTML = t)));
					n = 0;
				} catch {}
			}
			n && this.empty().append(t);
		},
		null,
		e,
		arguments.length,
	);
});
/** @line 5709 */
(function (e) {
	return V(
		this,
		function (e) {
			var t = this[0] || {},
				n = 0,
				r = this.length;
			if (void 0 === e && 1 === t.nodeType) return t.innerHTML;
			if ("string" == typeof e && !tk.test(e) && !tf[(tl.exec(e) || ["", ""])[1].toLowerCase()]) {
				e = w.htmlPrefilter(e);
				try {
					for (; n < r; n++)
						((t = this[n] || {}), 1 === t.nodeType && (w.cleanData(tp(t, !1)), (t.innerHTML = e)));
					t = 0;
				} catch (e) {}
			}
			t && this.empty().append(e);
		},
		null,
		e,
		arguments.length,
	);
});
/** @line 5710 */
(function (value2) {
	var elem = this[0] || {},
		i2 = 0,
		l = this.length;
	if (value2 === void 0 && elem.nodeType === 1) {
		return elem.innerHTML;
	}
	if (
		typeof value2 === "string" &&
		!rnoInnerhtml.test(value2) &&
		!wrapMap[(rtagName.exec(value2) || ["", ""])[1].toLowerCase()]
	) {
		value2 = jQuery2.htmlPrefilter(value2);
		try {
			for (; i2 < l; i2++) {
				elem = this[i2] || {};
				if (elem.nodeType === 1) {
					jQuery2.cleanData(getAll(elem, false));
					elem.innerHTML = value2;
				}
			}
			elem = 0;
		} catch (e) {}
	}
	if (elem) {
		this.empty().append(value2);
	}
});
/** @line 5710 */
(function (t) {
	var n = this[0] || {},
		r = 0,
		o = this.length;
	if (t === void 0 && n.nodeType === 1) return n.innerHTML;
	if (typeof t == "string" && !Cr.test(t) && !z[(Gt.exec(t) || ["", ""])[1].toLowerCase()]) {
		t = i.htmlPrefilter(t);
		try {
			for (; r < o; r++)
				((n = this[r] || {}), n.nodeType === 1 && (i.cleanData(q(n, !1)), (n.innerHTML = t)));
			n = 0;
		} catch {}
	}
	n && this.empty().append(t);
});
/** @line 5710 */
(function (e) {
	var t = this[0] || {},
		n = 0,
		r = this.length;
	if (void 0 === e && 1 === t.nodeType) return t.innerHTML;
	if ("string" == typeof e && !tk.test(e) && !tf[(tl.exec(e) || ["", ""])[1].toLowerCase()]) {
		e = w.htmlPrefilter(e);
		try {
			for (; n < r; n++)
				((t = this[n] || {}), 1 === t.nodeType && (w.cleanData(tp(t, !1)), (t.innerHTML = e)));
			t = 0;
		} catch (e) {}
	}
	t && this.empty().append(e);
});
/** @line 5748 */
(function () {
	var ignored = [];
	return domManip(
		this,
		arguments,
		function (elem) {
			var parent = this.parentNode;
			if (jQuery2.inArray(this, ignored) < 0) {
				jQuery2.cleanData(getAll(this));
				if (parent) {
					parent.replaceChild(elem, this);
				}
			}
		},
		ignored,
	);
});
/** @line 5748 */
(function () {
	var e = [];
	return se(
		this,
		arguments,
		function (t) {
			var n = this.parentNode;
			i.inArray(this, e) < 0 && (i.cleanData(q(this)), n && n.replaceChild(t, this));
		},
		e,
	);
});
/** @line 5748 */
(function () {
	var e = [];
	return tx(
		this,
		arguments,
		function (t) {
			var n = this.parentNode;
			0 > w.inArray(this, e) && (w.cleanData(tp(this)), n && n.replaceChild(t, this));
		},
		e,
	);
});
/** @line 5752 */
(function (elem) {
	var parent = this.parentNode;
	if (jQuery2.inArray(this, ignored) < 0) {
		jQuery2.cleanData(getAll(this));
		if (parent) {
			parent.replaceChild(elem, this);
		}
	}
});
/** @line 5752 */
(function (t) {
	var n = this.parentNode;
	i.inArray(this, e) < 0 && (i.cleanData(q(this)), n && n.replaceChild(t, this));
});
/** @line 5752 */
(function (t) {
	var n = this.parentNode;
	0 > w.inArray(this, e) && (w.cleanData(tp(this)), n && n.replaceChild(t, this));
});
/** @line 5773 */
(function (name, original) {
	jQuery2.fn[name] = function (selector) {
		var elems,
			ret = [],
			insert = jQuery2(selector),
			last = insert.length - 1,
			i2 = 0;
		for (; i2 <= last; i2++) {
			elems = i2 === last ? this : this.clone(true);
			jQuery2(insert[i2])[original](elems);
			push.apply(ret, elems);
		}
		return this.pushStack(ret);
	};
});
/** @line 5773 */
(function (e, t) {
	i.fn[e] = function (n) {
		for (var r, o = [], f = i(n), u = f.length - 1, a = 0; a <= u; a++)
			((r = a === u ? this : this.clone(!0)), i(f[a])[t](r), _.apply(o, r));
		return this.pushStack(o);
	};
});
/** @line 5774 */
(function (selector) {
	var elems,
		ret = [],
		insert = jQuery2(selector),
		last = insert.length - 1,
		i2 = 0;
	for (; i2 <= last; i2++) {
		elems = i2 === last ? this : this.clone(true);
		jQuery2(insert[i2])[original](elems);
		push.apply(ret, elems);
	}
	return this.pushStack(ret);
});
/** @line 5774 */
(function (n) {
	for (var r, o = [], f = i(n), u = f.length - 1, a = 0; a <= u; a++)
		((r = a === u ? this : this.clone(!0)), i(f[a])[t](r), _.apply(o, r));
	return this.pushStack(o);
});
/** @line 5810 */
(function swap(elem, options, callback) {
	var ret,
		name,
		old = {};
	for (name in options) {
		old[name] = elem.style[name];
		elem.style[name] = options[name];
	}
	ret = callback.call(elem);
	for (name in options) {
		elem.style[name] = old[name];
	}
	return ret;
});
/** @line 5810 */
(function wr(e, t, n) {
	var r,
		o,
		f = {};
	for (o in t) ((f[o] = e.style[o]), (e.style[o] = t[o]));
	r = n.call(e);
	for (o in t) e.style[o] = f[o];
	return r;
});
/** @line 5830 */
(function curCSS(elem, name, computed) {
	var ret,
		isCustomProp = rdoubleDash.test(name);
	computed = computed || getStyles(elem);
	if (computed) {
		ret = computed.getPropertyValue(name) || computed[name];
		if (isCustomProp && ret) {
			ret = ret.replace(rtrimCSS, "$1") || void 0;
		}
		if (ret === "" && !isAttached(elem)) {
			ret = jQuery2.style(elem, name);
		}
	}
	return ret !== void 0
		? // Support: IE <=9 - 11+
			// IE returns zIndex value as an integer.
			ret + ""
		: ret;
});
/** @line 5830 */
(function nn(e, t, n) {
	var r,
		o = xe.test(t);
	return (
		(n = n || Qe(e)),
		n &&
			((r = n.getPropertyValue(t) || n[t]),
			o && r && (r = r.replace(be, "$1") || void 0),
			r === "" && !je(e) && (r = i.style(e, t))),
		r !== void 0 ? r + "" : r
	);
});
/** @line 5830 */
(function tL(e, t, n) {
	var r,
		i = k.test(t);
	return (
		(n = n || tO(e)) &&
			((r = n.getPropertyValue(t) || n[t]),
			i && r && (r = r.replace(E, "$1") || void 0),
			"" !== r || tu(e) || (r = w.style(e, t))),
		void 0 !== r ? r + "" : r
	);
});
/** @line 5899 */
(function vendorPropName(name) {
	var capName = name[0].toUpperCase() + name.slice(1),
		i2 = cssPrefixes.length;
	while (i2--) {
		name = cssPrefixes[i2] + capName;
		if (name in emptyStyle) {
			return name;
		}
	}
});
/** @line 5899 */
(function jr(e) {
	for (var t = e[0].toUpperCase() + e.slice(1), n = rn.length; n--;)
		if (((e = rn[n] + t), e in on)) return e;
});
/** @line 5914 */
(function tR(e) {
	return e in tP
		? e
		: (function (e) {
				for (var t = e[0].toUpperCase() + e.slice(1), n = tH.length; n--;)
					if ((e = tH[n] + t) in tP) return e;
			})(e) || e;
});
/** @line 5926 */
(function computeTableStyleTests() {
	if (
		// This is a singleton, we need to execute it only once
		!table || // Finish early in limited (non-browser) environments
		!table.style
	) {
		return;
	}
	var trStyle,
		col = createElement("col"),
		tr = createElement("tr"),
		td = createElement("td");
	table.style.cssText = "position:absolute;left:-11111px;border-collapse:separate;border-spacing:0";
	tr.style.cssText = "box-sizing:content-box;border:1px solid;height:1px";
	td.style.cssText = "height:9px;width:9px;padding:0";
	col.span = 2;
	documentElement$1
		.appendChild(table)
		.appendChild(col)
		.parentNode.appendChild(tr)
		.appendChild(td)
		.parentNode.appendChild(td.cloneNode(true));
	if (table.offsetWidth === 0) {
		documentElement$1.removeChild(table).textContent = "";
		return;
	}
	trStyle = window2.getComputedStyle(tr);
	reliableColDimensionsVal =
		isIE || Math.round(parseFloat(window2.getComputedStyle(col).width)) === 18;
	reliableTrDimensionsVal =
		Math.round(
			parseFloat(trStyle.height) +
				parseFloat(trStyle.borderTopWidth) +
				parseFloat(trStyle.borderBottomWidth),
		) === tr.offsetHeight;
	documentElement$1.removeChild(table);
	table = null;
});
/** @line 5926 */
(function an() {
	if (!(!Y || !Y.style)) {
		var e,
			t = te("col"),
			n = te("tr"),
			r = te("td");
		if (
			((Y.style.cssText =
				"position:absolute;left:-11111px;border-collapse:separate;border-spacing:0"),
			(n.style.cssText = "box-sizing:content-box;border:1px solid;height:1px"),
			(r.style.cssText = "height:9px;width:9px;padding:0"),
			(t.span = 2),
			Q.appendChild(Y)
				.appendChild(t)
				.parentNode.appendChild(n)
				.appendChild(r)
				.parentNode.appendChild(r.cloneNode(!0)),
			Y.offsetWidth === 0)
		) {
			Q.removeChild(Y).textContent = "";
			return;
		}
		((e = b.getComputedStyle(n)),
			(un = E || Math.round(parseFloat(b.getComputedStyle(t).width)) === 18),
			(fn =
				Math.round(
					parseFloat(e.height) + parseFloat(e.borderTopWidth) + parseFloat(e.borderBottomWidth),
				) === n.offsetHeight),
			Q.removeChild(Y),
			(Y = null));
	}
});
/** @line 5926 */
(function tF() {
	if (t$ && t$.style) {
		var t,
			n = tN("col"),
			r = tN("tr"),
			i = tN("td");
		if (
			((t$.style.cssText =
				"position:absolute;left:-11111px;border-collapse:separate;border-spacing:0"),
			(r.style.cssText = "box-sizing:content-box;border:1px solid;height:1px"),
			(i.style.cssText = "height:9px;width:9px;padding:0"),
			(n.span = 2),
			H.appendChild(t$)
				.appendChild(n)
				.parentNode.appendChild(r)
				.appendChild(i)
				.parentNode.appendChild(i.cloneNode(!0)),
			0 === t$.offsetWidth)
		) {
			H.removeChild(t$).textContent = "";
			return;
		}
		((t = e.getComputedStyle(r)),
			(tW = D || 18 === Math.round(parseFloat(e.getComputedStyle(n).width))),
			(tM =
				Math.round(
					parseFloat(t.height) + parseFloat(t.borderTopWidth) + parseFloat(t.borderBottomWidth),
				) === r.offsetHeight),
			H.removeChild(t$),
			(t$ = null));
	}
});
/** @line 6016 */
(function setPositiveNumber(_elem, value, subtract) {
	var matches2 = rcssNum.exec(value);
	return matches2
		? // Guard against undefined "subtract", e.g., when used as in cssHooks
			Math.max(0, matches2[2] - (subtract || 0)) + (matches2[3] || "px")
		: value;
});
/** @line 6028 */
(function boxModelAdjustment(elem, dimension, box, isBorderBox, styles, computedVal) {
	var i2 = dimension === "width" ? 1 : 0,
		extra = 0,
		delta = 0,
		marginDelta = 0;
	if (box === (isBorderBox ? "border" : "content")) {
		return 0;
	}
	for (; i2 < 4; i2 += 2) {
		if (box === "margin") {
			marginDelta += jQuery2.css(elem, box + cssExpand[i2], true, styles);
		}
		if (!isBorderBox) {
			delta += jQuery2.css(elem, "padding" + cssExpand[i2], true, styles);
			if (box !== "padding") {
				delta += jQuery2.css(elem, "border" + cssExpand[i2] + "Width", true, styles);
			} else {
				extra += jQuery2.css(elem, "border" + cssExpand[i2] + "Width", true, styles);
			}
		} else {
			if (box === "content") {
				delta -= jQuery2.css(elem, "padding" + cssExpand[i2], true, styles);
			}
			if (box !== "margin") {
				delta -= jQuery2.css(elem, "border" + cssExpand[i2] + "Width", true, styles);
			}
		}
	}
	if (!isBorderBox && computedVal >= 0) {
		delta +=
			Math.max(
				0,
				Math.ceil(
					elem["offset" + dimension[0].toUpperCase() + dimension.slice(1)] -
						computedVal -
						delta -
						extra -
						0.5,
					// If offsetWidth/offsetHeight is unknown, then we can't determine content-box scroll gutter
					// Use an explicit zero to avoid NaN (gh-3964)
				),
			) || 0;
	}
	return delta + marginDelta;
});
/** @line 6028 */
(function ln(e, t, n, r, o, f) {
	var u = t === "width" ? 1 : 0,
		a = 0,
		s = 0,
		c = 0;
	if (n === (r ? "border" : "content")) return 0;
	for (; u < 4; u += 2)
		(n === "margin" && (c += i.css(e, n + G[u], !0, o)),
			r
				? (n === "content" && (s -= i.css(e, "padding" + G[u], !0, o)),
					n !== "margin" && (s -= i.css(e, "border" + G[u] + "Width", !0, o)))
				: ((s += i.css(e, "padding" + G[u], !0, o)),
					n !== "padding"
						? (s += i.css(e, "border" + G[u] + "Width", !0, o))
						: (a += i.css(e, "border" + G[u] + "Width", !0, o))));
	return (
		!r &&
			f >= 0 &&
			(s +=
				Math.max(0, Math.ceil(e["offset" + t[0].toUpperCase() + t.slice(1)] - f - s - a - 0.5)) ||
				0),
		s + c
	);
});
/** @line 6028 */
(function tB(e, t, n, r, i, o) {
	var s = +("width" === t),
		a = 0,
		u = 0,
		c = 0;
	if (n === (r ? "border" : "content")) return 0;
	for (; s < 4; s += 2)
		("margin" === n && (c += w.css(e, n + e8[s], !0, i)),
			r
				? ("content" === n && (u -= w.css(e, "padding" + e8[s], !0, i)),
					"margin" !== n && (u -= w.css(e, "border" + e8[s] + "Width", !0, i)))
				: ((u += w.css(e, "padding" + e8[s], !0, i)),
					"padding" !== n
						? (u += w.css(e, "border" + e8[s] + "Width", !0, i))
						: (a += w.css(e, "border" + e8[s] + "Width", !0, i))));
	return (
		!r &&
			o >= 0 &&
			(u +=
				Math.max(0, Math.ceil(e["offset" + t[0].toUpperCase() + t.slice(1)] - o - u - a - 0.5)) ||
				0),
		u + c
	);
});
/** @line 6099 */
(function getWidthOrHeight(elem, dimension, extra) {
	var styles = getStyles(elem),
		boxSizingNeeded = isIE || extra,
		isBorderBox = boxSizingNeeded && jQuery2.css(elem, "boxSizing", false, styles) === "border-box",
		valueIsBorderBox = isBorderBox,
		val = curCSS(elem, dimension, styles),
		offsetProp = "offset" + dimension[0].toUpperCase() + dimension.slice(1);
	if (rnumnonpx.test(val)) {
		if (!extra) {
			return val;
		}
		val = "auto";
	}
	if (
		// Fall back to offsetWidth/offsetHeight when value is "auto"
		// This happens for inline elements with no explicit setting (gh-3571)
		(val === "auto" || // Support: IE 9 - 11+
			// Use offsetWidth/offsetHeight for when box sizing is unreliable.
			// In those cases, the computed value can be trusted to be border-box.
			(isIE && isBorderBox) ||
			(!support.reliableColDimensions() && nodeName(elem, "col")) ||
			(!support.reliableTrDimensions() && nodeName(elem, "tr"))) && // Make sure the element is visible & connected
		elem.getClientRects().length
	) {
		isBorderBox = jQuery2.css(elem, "boxSizing", false, styles) === "border-box";
		valueIsBorderBox = offsetProp in elem;
		if (valueIsBorderBox) {
			val = elem[offsetProp];
		}
	}
	val = parseFloat(val) || 0;
	return (
		val +
		boxModelAdjustment(
			elem,
			dimension,
			extra || (isBorderBox ? "border" : "content"),
			valueIsBorderBox,
			styles,
			// Provide the current computed size to request scroll gutter calculation (gh-3589)
			val,
		) +
		"px"
	);
});
/** @line 6099 */
(function pn(e, t, n) {
	var r = Qe(e),
		o = E || n,
		f = o && i.css(e, "boxSizing", !1, r) === "border-box",
		u = f,
		a = nn(e, t, r),
		s = "offset" + t[0].toUpperCase() + t.slice(1);
	if (Sr.test(a)) {
		if (!n) return a;
		a = "auto";
	}
	return (
		(a === "auto" ||
			(E && f) ||
			(!Ne.reliableColDimensions() && S(e, "col")) ||
			(!Ne.reliableTrDimensions() && S(e, "tr"))) &&
			e.getClientRects().length &&
			((f = i.css(e, "boxSizing", !1, r) === "border-box"), (u = s in e), u && (a = e[s])),
		(a = parseFloat(a) || 0),
		a + ln(e, t, n || (f ? "border" : "content"), u, r, a) + "px"
	);
});
/** @line 6099 */
(function tX(e, t, n) {
	var r = tO(e),
		i = (D || n) && "border-box" === w.css(e, "boxSizing", !1, r),
		o = i,
		s = tL(e, t, r),
		a = "offset" + t[0].toUpperCase() + t.slice(1);
	if (tq.test(s)) {
		if (!n) return s;
		s = "auto";
	}
	return (
		("auto" === s ||
			(D && i) ||
			(!d.reliableColDimensions() && C(e, "col")) ||
			(!d.reliableTrDimensions() && C(e, "tr"))) &&
			e.getClientRects().length &&
			((i = "border-box" === w.css(e, "boxSizing", !1, r)), (o = a in e) && (s = e[a])),
		(s = parseFloat(s) || 0) + tB(e, t, n || (i ? "border" : "content"), o, r, s) + "px"
	);
});
/** @line 6179 */
(function (elem, name, value, extra) {
	if (!elem || elem.nodeType === 3 || elem.nodeType === 8 || !elem.style) {
		return;
	}
	var ret,
		type,
		hooks,
		origName = cssCamelCase(name),
		isCustomProp = rdoubleDash.test(name),
		style = elem.style;
	if (!isCustomProp) {
		name = finalPropName(origName);
	}
	hooks = jQuery2.cssHooks[name] || jQuery2.cssHooks[origName];
	if (value !== void 0) {
		type = typeof value;
		if (type === "string" && (ret = rcssNum.exec(value)) && ret[1]) {
			value = adjustCSS(elem, name, ret);
			type = "number";
		}
		if (value == null || value !== value) {
			return;
		}
		if (type === "number") {
			value += (ret && ret[3]) || (isAutoPx(origName) ? "px" : "");
		}
		if (isIE && value === "" && name.indexOf("background") === 0) {
			style[name] = "inherit";
		}
		if (!hooks || !("set" in hooks) || (value = hooks.set(elem, value, extra)) !== void 0) {
			if (isCustomProp) {
				style.setProperty(name, value);
			} else {
				style[name] = value;
			}
		}
	} else {
		if (hooks && "get" in hooks && (ret = hooks.get(elem, false, extra)) !== void 0) {
			return ret;
		}
		return style[name];
	}
});
/** @line 6179 */
(function (e, t, n, r) {
	if (!(!e || e.nodeType === 3 || e.nodeType === 8 || !e.style)) {
		var o,
			f,
			u,
			a = ut(t),
			s = xe.test(t),
			c = e.style;
		if ((s || (t = ct(a)), (u = i.cssHooks[t] || i.cssHooks[a]), n !== void 0)) {
			if (
				((f = typeof n),
				f === "string" && (o = we.exec(n)) && o[1] && ((n = Qt(e, t, o)), (f = "number")),
				n == null || n !== n)
			)
				return;
			(f === "number" && (n += (o && o[3]) || (Be(a) ? "px" : "")),
				E && n === "" && t.indexOf("background") === 0 && (c[t] = "inherit"),
				(!u || !("set" in u) || (n = u.set(e, n, r)) !== void 0) &&
					(s ? c.setProperty(t, n) : (c[t] = n)));
		} else return u && "get" in u && (o = u.get(e, !1, r)) !== void 0 ? o : c[t];
	}
});
/** @line 6179 */
(function (e, t, n, r) {
	if (e && 3 !== e.nodeType && 8 !== e.nodeType && e.style) {
		var i,
			o,
			s,
			a = to(t),
			u = k.test(t),
			c = e.style;
		if ((u || (t = tR(a)), (s = w.cssHooks[t] || w.cssHooks[a]), void 0 === n))
			return s && "get" in s && void 0 !== (i = s.get(e, !1, r)) ? i : c[t];
		if (
			("string" == (o = typeof n) &&
				(i = e6.exec(n)) &&
				i[1] &&
				((n = tr(e, t, i)), (o = "number")),
			null != n && n == n)
		)
			("number" === o && (n += (i && i[3]) || (tn(a) ? "px" : "")),
				D && "" === n && 0 === t.indexOf("background") && (c[t] = "inherit"),
				(s && "set" in s && void 0 === (n = s.set(e, n, r))) ||
					(u ? c.setProperty(t, n) : (c[t] = n)));
	}
});
/** @line 6255 */
(function (elem, name, extra, styles) {
	var val,
		num,
		hooks,
		origName = cssCamelCase(name),
		isCustomProp = rdoubleDash.test(name);
	if (!isCustomProp) {
		name = finalPropName(origName);
	}
	hooks = jQuery2.cssHooks[name] || jQuery2.cssHooks[origName];
	if (hooks && "get" in hooks) {
		val = hooks.get(elem, true, extra);
	}
	if (val === void 0) {
		val = curCSS(elem, name, styles);
	}
	if (val === "normal" && name in cssNormalTransform) {
		val = cssNormalTransform[name];
	}
	if (extra === "" || extra) {
		num = parseFloat(val);
		return extra === true || isFinite(num) ? num || 0 : val;
	}
	return val;
});
/** @line 6255 */
(function (e, t, n, r) {
	var o,
		f,
		u,
		a = ut(t),
		s = xe.test(t);
	return (
		s || (t = ct(a)),
		(u = i.cssHooks[t] || i.cssHooks[a]),
		u && "get" in u && (o = u.get(e, !0, n)),
		o === void 0 && (o = nn(e, t, r)),
		o === "normal" && t in sn && (o = sn[t]),
		n === "" || n ? ((f = parseFloat(o)), n === !0 || isFinite(f) ? f || 0 : o) : o
	);
});
/** @line 6255 */
(function (e, t, n, r) {
	var i,
		o,
		s,
		a = to(t);
	return (k.test(t) || (t = tR(a)),
	(s = w.cssHooks[t] || w.cssHooks[a]) && "get" in s && (i = s.get(e, !0, n)),
	void 0 === i && (i = tL(e, t, r)),
	"normal" === i && t in t_ && (i = t_[t]),
	"" === n || n)
		? ((o = parseFloat(i)), !0 === n || isFinite(o) ? o || 0 : i)
		: i;
});
/** @line 6295 */
(function (_i, dimension) {
	jQuery2.cssHooks[dimension] = {
		get: function (elem, computed, extra) {
			if (computed) {
				return jQuery2.css(elem, "display") === "none"
					? swap(elem, cssShow, function () {
							return getWidthOrHeight(elem, dimension, extra);
						})
					: getWidthOrHeight(elem, dimension, extra);
			}
		},
		set: function (elem, value, extra) {
			var matches2,
				styles = getStyles(elem),
				isBorderBox = extra && jQuery2.css(elem, "boxSizing", false, styles) === "border-box",
				subtract = extra ? boxModelAdjustment(elem, dimension, extra, isBorderBox, styles) : 0;
			if (subtract && (matches2 = rcssNum.exec(value)) && (matches2[3] || "px") !== "px") {
				elem.style[dimension] = value;
				value = jQuery2.css(elem, dimension);
			}
			return setPositiveNumber(elem, value, subtract);
		},
	};
});
/** @line 6295 */
(function (e, t) {
	i.cssHooks[t] = {
		get: function (n, r, o) {
			if (r)
				return i.css(n, "display") === "none"
					? wr(n, Dr, function () {
							return pn(n, t, o);
						})
					: pn(n, t, o);
		},
		set: function (n, r, o) {
			var f,
				u = Qe(n),
				a = o && i.css(n, "boxSizing", !1, u) === "border-box",
				s = o ? ln(n, t, o, a, u) : 0;
			return (
				s && (f = we.exec(r)) && (f[3] || "px") !== "px" && ((n.style[t] = r), (r = i.css(n, t))),
				cn(n, r, s)
			);
		},
	};
});
/** @line 6295 */
(function (e, t) {
	w.cssHooks[t] = {
		get: function (e, n, r) {
			if (n)
				return "none" === w.css(e, "display")
					? (function (e, t, n) {
							var r,
								i,
								o = {};
							for (i in t) ((o[i] = e.style[i]), (e.style[i] = t[i]));
							for (i in ((r = n.call(e)), t)) e.style[i] = o[i];
							return r;
						})(e, tI, function () {
							return tX(e, t, r);
						})
					: tX(e, t, r);
		},
		set: function (e, n, r) {
			var i,
				o = tO(e),
				s = r && "border-box" === w.css(e, "boxSizing", !1, o),
				a = r ? tB(e, t, r, s, o) : 0;
			return (
				a && (i = e6.exec(n)) && "px" !== (i[3] || "px") && ((e.style[t] = n), (n = w.css(e, t))),
				tU(e, n, a)
			);
		},
	};
});
/** @line 6297 */
(function (elem, computed, extra) {
	if (computed) {
		return jQuery2.css(elem, "display") === "none"
			? swap(elem, cssShow, function () {
					return getWidthOrHeight(elem, dimension, extra);
				})
			: getWidthOrHeight(elem, dimension, extra);
	}
});
/** @line 6297 */
(function (n, r, o) {
	if (r)
		return i.css(n, "display") === "none"
			? wr(n, Dr, function () {
					return pn(n, t, o);
				})
			: pn(n, t, o);
});
/** @line 6297 */
(function (e, n, r) {
	if (n)
		return "none" === w.css(e, "display")
			? (function (e, t, n) {
					var r,
						i,
						o = {};
					for (i in t) ((o[i] = e.style[i]), (e.style[i] = t[i]));
					for (i in ((r = n.call(e)), t)) e.style[i] = o[i];
					return r;
				})(e, tI, function () {
					return tX(e, t, r);
				})
			: tX(e, t, r);
});
/** @line 6310 */
(function (elem, value, extra) {
	var matches2,
		styles = getStyles(elem),
		isBorderBox = extra && jQuery2.css(elem, "boxSizing", false, styles) === "border-box",
		subtract = extra ? boxModelAdjustment(elem, dimension, extra, isBorderBox, styles) : 0;
	if (subtract && (matches2 = rcssNum.exec(value)) && (matches2[3] || "px") !== "px") {
		elem.style[dimension] = value;
		value = jQuery2.css(elem, dimension);
	}
	return setPositiveNumber(elem, value, subtract);
});
/** @line 6310 */
(function (n, r, o) {
	var f,
		u = Qe(n),
		a = o && i.css(n, "boxSizing", !1, u) === "border-box",
		s = o ? ln(n, t, o, a, u) : 0;
	return (
		s && (f = we.exec(r)) && (f[3] || "px") !== "px" && ((n.style[t] = r), (r = i.css(n, t))),
		cn(n, r, s)
	);
});
/** @line 6310 */
(function (e, n, r) {
	var i,
		o = tO(e),
		s = r && "border-box" === w.css(e, "boxSizing", !1, o),
		a = r ? tB(e, t, r, s, o) : 0;
	return (
		a && (i = e6.exec(n)) && "px" !== (i[3] || "px") && ((e.style[t] = n), (n = w.css(e, t))),
		tU(e, n, a)
	);
});
/** @line 6345 */
(function (prefix, suffix) {
	jQuery2.cssHooks[prefix + suffix] = {
		expand: function (value) {
			var i2 = 0,
				expanded = {},
				parts = typeof value === "string" ? value.split(" ") : [value];
			for (; i2 < 4; i2++) {
				expanded[prefix + cssExpand[i2] + suffix] = parts[i2] || parts[i2 - 2] || parts[0];
			}
			return expanded;
		},
	};
	if (prefix !== "margin") {
		jQuery2.cssHooks[prefix + suffix].set = setPositiveNumber;
	}
});
/** @line 6345 */
(function (e, t) {
	((i.cssHooks[e + t] = {
		expand: function (n) {
			for (var r = 0, o = {}, f = typeof n == "string" ? n.split(" ") : [n]; r < 4; r++)
				o[e + G[r] + t] = f[r] || f[r - 2] || f[0];
			return o;
		},
	}),
		e !== "margin" && (i.cssHooks[e + t].set = cn));
});
/** @line 6345 */
(function (e, t) {
	((w.cssHooks[e + t] = {
		expand: function (n) {
			for (var r = 0, i = {}, o = "string" == typeof n ? n.split(" ") : [n]; r < 4; r++)
				i[e + e8[r] + t] = o[r] || o[r - 2] || o[0];
			return i;
		},
	}),
		"margin" !== e && (w.cssHooks[e + t].set = tU));
});
/** @line 6347 */
(function (value) {
	var i2 = 0,
		expanded = {},
		parts = typeof value === "string" ? value.split(" ") : [value];
	for (; i2 < 4; i2++) {
		expanded[prefix + cssExpand[i2] + suffix] = parts[i2] || parts[i2 - 2] || parts[0];
	}
	return expanded;
});
/** @line 6347 */
(function (n) {
	for (var r = 0, o = {}, f = typeof n == "string" ? n.split(" ") : [n]; r < 4; r++)
		o[e + G[r] + t] = f[r] || f[r - 2] || f[0];
	return o;
});
/** @line 6347 */
(function (n) {
	for (var r = 0, i = {}, o = "string" == typeof n ? n.split(" ") : [n]; r < 4; r++)
		i[e + e8[r] + t] = o[r] || o[r - 2] || o[0];
	return i;
});
/** @line 6369 */
(function (name, value) {
	return access(
		this,
		function (elem, name2, value2) {
			var styles,
				len,
				map = {},
				i2 = 0;
			if (Array.isArray(name2)) {
				styles = getStyles(elem);
				len = name2.length;
				for (; i2 < len; i2++) {
					map[name2[i2]] = jQuery2.css(elem, name2[i2], false, styles);
				}
				return map;
			}
			return value2 !== void 0 ? jQuery2.style(elem, name2, value2) : jQuery2.css(elem, name2);
		},
		name,
		value,
		arguments.length > 1,
	);
});
/** @line 6369 */
(function (e, t) {
	return U(
		this,
		function (n, r, o) {
			var f,
				u,
				a = {},
				s = 0;
			if (Array.isArray(r)) {
				for (f = Qe(n), u = r.length; s < u; s++) a[r[s]] = i.css(n, r[s], !1, f);
				return a;
			}
			return o !== void 0 ? i.style(n, r, o) : i.css(n, r);
		},
		e,
		t,
		arguments.length > 1,
	);
});
/** @line 6369 */
(function (e, t) {
	return V(
		this,
		function (e, t, n) {
			var r,
				i,
				o = {},
				s = 0;
			if (Array.isArray(t)) {
				for (r = tO(e), i = t.length; s < i; s++) o[t[s]] = w.css(e, t[s], !1, r);
				return o;
			}
			return void 0 !== n ? w.style(e, t, n) : w.css(e, t);
		},
		e,
		t,
		arguments.length > 1,
	);
});
/** @line 6370 */
(function (elem, name2, value2) {
	var styles,
		len,
		map = {},
		i2 = 0;
	if (Array.isArray(name2)) {
		styles = getStyles(elem);
		len = name2.length;
		for (; i2 < len; i2++) {
			map[name2[i2]] = jQuery2.css(elem, name2[i2], false, styles);
		}
		return map;
	}
	return value2 !== void 0 ? jQuery2.style(elem, name2, value2) : jQuery2.css(elem, name2);
});
/** @line 6370 */
(function (n, r, o) {
	var f,
		u,
		a = {},
		s = 0;
	if (Array.isArray(r)) {
		for (f = Qe(n), u = r.length; s < u; s++) a[r[s]] = i.css(n, r[s], !1, f);
		return a;
	}
	return o !== void 0 ? i.style(n, r, o) : i.css(n, r);
});
/** @line 6370 */
(function (e, t, n) {
	var r,
		i,
		o = {},
		s = 0;
	if (Array.isArray(t)) {
		for (r = tO(e), i = t.length; s < i; s++) o[t[s]] = w.css(e, t[s], !1, r);
		return o;
	}
	return void 0 !== n ? w.style(e, t, n) : w.css(e, t);
});
/** @line 6400 */
(function (elem, options, prop, end, easing, unit) {
	this.elem = elem;
	this.prop = prop;
	this.easing = easing || jQuery2.easing._default;
	this.options = options;
	this.start = this.now = this.cur();
	this.end = end;
	this.unit = unit || (isAutoPx(prop) ? "px" : "");
});
/** @line 6400 */
(function (e, t, n, r, o, f) {
	((this.elem = e),
		(this.prop = n),
		(this.easing = o || i.easing._default),
		(this.options = t),
		(this.start = this.now = this.cur()),
		(this.end = r),
		(this.unit = f || (Be(n) ? "px" : "")));
});
/** @line 6409 */
(function () {
	var hooks = Tween.propHooks[this.prop];
	return hooks && hooks.get ? hooks.get(this) : Tween.propHooks._default.get(this);
});
/** @line 6416 */
(function (percent) {
	var eased,
		hooks = Tween.propHooks[this.prop];
	if (this.options.duration) {
		this.pos = eased = jQuery2.easing[this.easing](
			percent,
			this.options.duration * percent,
			0,
			1,
			this.options.duration,
		);
	} else {
		this.pos = eased = percent;
	}
	this.now = (this.end - this.start) * eased + this.start;
	if (this.options.step) {
		this.options.step.call(this.elem, this.now, this);
	}
	if (hooks && hooks.set) {
		hooks.set(this);
	} else {
		Tween.propHooks._default.set(this);
	}
	return this;
});
/** @line 6416 */
(function (e) {
	var t,
		n = L.propHooks[this.prop];
	return (
		this.options.duration
			? (this.pos = t =
					i.easing[this.easing](e, this.options.duration * e, 0, 1, this.options.duration))
			: (this.pos = t = e),
		(this.now = (this.end - this.start) * t + this.start),
		this.options.step && this.options.step.call(this.elem, this.now, this),
		n && n.set ? n.set(this) : L.propHooks._default.set(this),
		this
	);
});
/** @line 6446 */
(function (tween) {
	var result;
	if (
		tween.elem.nodeType !== 1 ||
		(tween.elem[tween.prop] != null && tween.elem.style[tween.prop] == null)
	) {
		return tween.elem[tween.prop];
	}
	result = jQuery2.css(tween.elem, tween.prop, "");
	return !result || result === "auto" ? 0 : result;
});
/** @line 6446 */
(function (e) {
	var t;
	return e.elem.nodeType !== 1 || (e.elem[e.prop] != null && e.elem.style[e.prop] == null)
		? e.elem[e.prop]
		: ((t = i.css(e.elem, e.prop, "")), !t || t === "auto" ? 0 : t);
});
/** @line 6446 */
(function (e) {
	var t;
	return 1 !== e.elem.nodeType || (null != e.elem[e.prop] && null == e.elem.style[e.prop])
		? e.elem[e.prop]
		: (t = w.css(e.elem, e.prop, "")) && "auto" !== t
			? t
			: 0;
});
/** @line 6465 */
(function (tween) {
	if (jQuery2.fx.step[tween.prop]) {
		jQuery2.fx.step[tween.prop](tween);
	} else if (
		tween.elem.nodeType === 1 &&
		(jQuery2.cssHooks[tween.prop] || tween.elem.style[finalPropName(tween.prop)] != null)
	) {
		jQuery2.style(tween.elem, tween.prop, tween.now + tween.unit);
	} else {
		tween.elem[tween.prop] = tween.now;
	}
});
/** @line 6465 */
(function (e) {
	i.fx.step[e.prop]
		? i.fx.step[e.prop](e)
		: e.elem.nodeType === 1 && (i.cssHooks[e.prop] || e.elem.style[ct(e.prop)] != null)
			? i.style(e.elem, e.prop, e.now + e.unit)
			: (e.elem[e.prop] = e.now);
});
/** @line 6465 */
(function (e) {
	w.fx.step[e.prop]
		? w.fx.step[e.prop](e)
		: 1 === e.elem.nodeType && (w.cssHooks[e.prop] || null != e.elem.style[tR(e.prop)])
			? w.style(e.elem, e.prop, e.now + e.unit)
			: (e.elem[e.prop] = e.now);
});
/** @line 6503 */
(function schedule() {
	if (inProgress) {
		if (document$1.hidden === false && window2.requestAnimationFrame) {
			window2.requestAnimationFrame(schedule);
		} else {
			window2.setTimeout(schedule, 13);
		}
		jQuery2.fx.tick();
	}
});
/** @line 6503 */
(function lt() {
	Ve &&
		(D.hidden === !1 && b.requestAnimationFrame
			? b.requestAnimationFrame(lt)
			: b.setTimeout(lt, 13),
		i.fx.tick());
});
/** @line 6524 */
(function genFx(type, includeWidth) {
	var which,
		i2 = 0,
		attrs = { height: type };
	includeWidth = includeWidth ? 1 : 0;
	for (; i2 < 4; i2 += 2 - includeWidth) {
		which = cssExpand[i2];
		attrs["margin" + which] = attrs["padding" + which] = type;
	}
	if (includeWidth) {
		attrs.opacity = attrs.width = type;
	}
	return attrs;
});
/** @line 6524 */
(function Ge(e, t) {
	var n,
		r = 0,
		o = { height: e };
	for (t = t ? 1 : 0; r < 4; r += 2 - t) ((n = G[r]), (o["margin" + n] = o["padding" + n] = e));
	return (t && (o.opacity = o.width = e), o);
});
/** @line 6524 */
(function tK(e, t) {
	var n,
		r = 0,
		i = { height: e };
	for (t = +!!t; r < 4; r += 2 - t) i["margin" + (n = e8[r])] = i["padding" + n] = e;
	return (t && (i.opacity = i.width = e), i);
});
/** @line 6544 */
(function createTween(value, prop, animation) {
	var tween,
		collection = (Animation.tweeners[prop] || []).concat(Animation.tweeners["*"]),
		index = 0,
		length = collection.length;
	for (; index < length; index++) {
		if ((tween = collection[index].call(animation, prop, value))) {
			return tween;
		}
	}
});
/** @line 6544 */
(function hn(e, t, n) {
	for (var r, o = (R.tweeners[t] || []).concat(R.tweeners["*"]), f = 0, u = o.length; f < u; f++)
		if ((r = o[f].call(n, t, e))) return r;
});
/** @line 6558 */
(function defaultPrefilter(elem, props, opts) {
	var prop,
		value,
		toggle,
		hooks,
		oldfire,
		propTween,
		restoreDisplay,
		display,
		isBox = "width" in props || "height" in props,
		anim = this,
		orig = {},
		style = elem.style,
		hidden = elem.nodeType && isHiddenWithinTree(elem),
		dataShow = dataPriv.get(elem, "fxshow");
	if (!opts.queue) {
		hooks = jQuery2._queueHooks(elem, "fx");
		if (hooks.unqueued == null) {
			hooks.unqueued = 0;
			oldfire = hooks.empty.fire;
			hooks.empty.fire = function () {
				if (!hooks.unqueued) {
					oldfire();
				}
			};
		}
		hooks.unqueued++;
		anim.always(function () {
			anim.always(function () {
				hooks.unqueued--;
				if (!jQuery2.queue(elem, "fx").length) {
					hooks.empty.fire();
				}
			});
		});
	}
	for (prop in props) {
		value = props[prop];
		if (rfxtypes.test(value)) {
			delete props[prop];
			toggle = toggle || value === "toggle";
			if (value === (hidden ? "hide" : "show")) {
				if (value === "show" && dataShow && dataShow[prop] !== void 0) {
					hidden = true;
				} else {
					continue;
				}
			}
			orig[prop] = (dataShow && dataShow[prop]) || jQuery2.style(elem, prop);
		}
	}
	propTween = !jQuery2.isEmptyObject(props);
	if (!propTween && jQuery2.isEmptyObject(orig)) {
		return;
	}
	if (isBox && elem.nodeType === 1) {
		opts.overflow = [style.overflow, style.overflowX, style.overflowY];
		restoreDisplay = dataShow && dataShow.display;
		if (restoreDisplay == null) {
			restoreDisplay = dataPriv.get(elem, "display");
		}
		display = jQuery2.css(elem, "display");
		if (display === "none") {
			if (restoreDisplay) {
				display = restoreDisplay;
			} else {
				showHide([elem], true);
				restoreDisplay = elem.style.display || restoreDisplay;
				display = jQuery2.css(elem, "display");
				showHide([elem]);
			}
		}
		if (display === "inline" || (display === "inline-block" && restoreDisplay != null)) {
			if (jQuery2.css(elem, "float") === "none") {
				if (!propTween) {
					anim.done(function () {
						style.display = restoreDisplay;
					});
					if (restoreDisplay == null) {
						display = style.display;
						restoreDisplay = display === "none" ? "" : display;
					}
				}
				style.display = "inline-block";
			}
		}
	}
	if (opts.overflow) {
		style.overflow = "hidden";
		anim.always(function () {
			style.overflow = opts.overflow[0];
			style.overflowX = opts.overflow[1];
			style.overflowY = opts.overflow[2];
		});
	}
	propTween = false;
	for (prop in orig) {
		if (!propTween) {
			if (dataShow) {
				if ("hidden" in dataShow) {
					hidden = dataShow.hidden;
				}
			} else {
				dataShow = dataPriv.set(elem, "fxshow", { display: restoreDisplay });
			}
			if (toggle) {
				dataShow.hidden = !hidden;
			}
			if (hidden) {
				showHide([elem], true);
			}
			anim.done(function () {
				if (!hidden) {
					showHide([elem]);
				}
				dataPriv.remove(elem, "fxshow");
				for (prop in orig) {
					jQuery2.style(elem, prop, orig[prop]);
				}
			});
		}
		propTween = createTween(hidden ? dataShow[prop] : 0, prop, anim);
		if (!(prop in dataShow)) {
			dataShow[prop] = propTween.start;
			if (hidden) {
				propTween.end = propTween.start;
				propTween.start = 0;
			}
		}
	}
});
/** @line 6558 */
(function kr(e, t, n) {
	var r,
		o,
		f,
		u,
		a,
		s,
		c,
		p,
		d = "width" in t || "height" in t,
		l = this,
		h = {},
		g = e.style,
		y = e.nodeType && Ue(e),
		v = x.get(e, "fxshow");
	n.queue ||
		((u = i._queueHooks(e, "fx")),
		u.unqueued == null &&
			((u.unqueued = 0),
			(a = u.empty.fire),
			(u.empty.fire = function () {
				u.unqueued || a();
			})),
		u.unqueued++,
		l.always(function () {
			l.always(function () {
				(u.unqueued--, i.queue(e, "fx").length || u.empty.fire());
			});
		}));
	for (r in t)
		if (((o = t[r]), Ar.test(o))) {
			if ((delete t[r], (f = f || o === "toggle"), o === (y ? "hide" : "show")))
				if (o === "show" && v && v[r] !== void 0) y = !0;
				else continue;
			h[r] = (v && v[r]) || i.style(e, r);
		}
	if (((s = !i.isEmptyObject(t)), !(!s && i.isEmptyObject(h)))) {
		(d &&
			e.nodeType === 1 &&
			((n.overflow = [g.overflow, g.overflowX, g.overflowY]),
			(c = v && v.display),
			c == null && (c = x.get(e, "display")),
			(p = i.css(e, "display")),
			p === "none" &&
				(c
					? (p = c)
					: (ae([e], !0), (c = e.style.display || c), (p = i.css(e, "display")), ae([e]))),
			(p === "inline" || (p === "inline-block" && c != null)) &&
				i.css(e, "float") === "none" &&
				(s ||
					(l.done(function () {
						g.display = c;
					}),
					c == null && ((p = g.display), (c = p === "none" ? "" : p))),
				(g.display = "inline-block"))),
			n.overflow &&
				((g.overflow = "hidden"),
				l.always(function () {
					((g.overflow = n.overflow[0]),
						(g.overflowX = n.overflow[1]),
						(g.overflowY = n.overflow[2]));
				})),
			(s = !1));
		for (r in h)
			(s ||
				(v ? "hidden" in v && (y = v.hidden) : (v = x.set(e, "fxshow", { display: c })),
				f && (v.hidden = !y),
				y && ae([e], !0),
				l.done(function () {
					(y || ae([e]), x.remove(e, "fxshow"));
					for (r in h) i.style(e, r, h[r]);
				})),
				(s = hn(y ? v[r] : 0, r, l)),
				r in v || ((v[r] = s.start), y && ((s.end = s.start), (s.start = 0))));
	}
});
/** @line 6558 */
(function (e, t, n) {
	var r,
		i,
		o,
		s,
		a,
		u,
		c,
		l,
		f = "width" in t || "height" in t,
		p = this,
		d = {},
		h = e.style,
		g = e.nodeType && e7(e),
		v = e1.get(e, "fxshow");
	for (r in (n.queue ||
		(null == (s = w._queueHooks(e, "fx")).unqueued &&
			((s.unqueued = 0),
			(a = s.empty.fire),
			(s.empty.fire = function () {
				s.unqueued || a();
			})),
		s.unqueued++,
		p.always(function () {
			p.always(function () {
				(s.unqueued--, w.queue(e, "fx").length || s.empty.fire());
			});
		})),
	t))
		if (((i = t[r]), tQ.test(i))) {
			if ((delete t[r], (o = o || "toggle" === i), i === (g ? "hide" : "show")))
				if ("show" !== i || !v || void 0 === v[r]) continue;
				else g = !0;
			d[r] = (v && v[r]) || w.style(e, r);
		}
	if (!(!(u = !w.isEmptyObject(t)) && w.isEmptyObject(d)))
		for (r in (f &&
			1 === e.nodeType &&
			((n.overflow = [h.overflow, h.overflowX, h.overflowY]),
			null == (c = v && v.display) && (c = e1.get(e, "display")),
			"none" === (l = w.css(e, "display")) &&
				(c
					? (l = c)
					: (ta([e], !0), (c = e.style.display || c), (l = w.css(e, "display")), ta([e]))),
			("inline" === l || ("inline-block" === l && null != c)) &&
				"none" === w.css(e, "float") &&
				(u ||
					(p.done(function () {
						h.display = c;
					}),
					null == c && (c = "none" === (l = h.display) ? "" : l)),
				(h.display = "inline-block"))),
		n.overflow &&
			((h.overflow = "hidden"),
			p.always(function () {
				((h.overflow = n.overflow[0]),
					(h.overflowX = n.overflow[1]),
					(h.overflowY = n.overflow[2]));
			})),
		(u = !1),
		d))
			(u ||
				(v ? "hidden" in v && (g = v.hidden) : (v = e1.set(e, "fxshow", { display: c })),
				o && (v.hidden = !g),
				g && ta([e], !0),
				p.done(function () {
					for (r in (g || ta([e]), e1.remove(e, "fxshow"), d)) w.style(e, r, d[r]);
				})),
				(u = tZ(g ? v[r] : 0, r, p)),
				r in v || ((v[r] = u.start), g && ((u.end = u.start), (u.start = 0))));
});
/** @line 6581 */
(function () {
	anim.always(function () {
		hooks.unqueued--;
		if (!jQuery2.queue(elem, "fx").length) {
			hooks.empty.fire();
		}
	});
});
/** @line 6669 */
(function () {
	style.overflow = opts.overflow[0];
	style.overflowX = opts.overflow[1];
	style.overflowY = opts.overflow[2];
});
/** @line 6669 */
(function () {
	((g.overflow = n.overflow[0]), (g.overflowX = n.overflow[1]), (g.overflowY = n.overflow[2]));
});
/** @line 6701 */
(function () {
	if (!hidden) {
		showHide([elem]);
	}
	dataPriv.remove(elem, "fxshow");
	for (prop in orig) {
		jQuery2.style(elem, prop, orig[prop]);
	}
});
/** @line 6701 */
(function () {
	(y || ae([e]), x.remove(e, "fxshow"));
	for (r in h) i.style(e, r, h[r]);
});
/** @line 6701 */
(function () {
	for (r in (g || ta([e]), e1.remove(e, "fxshow"), d)) w.style(e, r, d[r]);
});
/** @line 6726 */
(function propFilter(props, specialEasing) {
	var index, name, easing, value, hooks;
	for (index in props) {
		name = cssCamelCase(index);
		easing = specialEasing[name];
		value = props[index];
		if (Array.isArray(value)) {
			easing = value[1];
			value = props[index] = value[0];
		}
		if (index !== name) {
			props[name] = value;
			delete props[index];
		}
		hooks = jQuery2.cssHooks[name];
		if (hooks && "expand" in hooks) {
			value = hooks.expand(value);
			delete props[name];
			for (index in value) {
				if (!(index in props)) {
					props[index] = value[index];
					specialEasing[index] = easing;
				}
			}
		} else {
			specialEasing[name] = easing;
		}
	}
});
/** @line 6726 */
(function Or(e, t) {
	var n, r, o, f, u;
	for (n in e)
		if (
			((r = ut(n)),
			(o = t[r]),
			(f = e[n]),
			Array.isArray(f) && ((o = f[1]), (f = e[n] = f[0])),
			n !== r && ((e[r] = f), delete e[n]),
			(u = i.cssHooks[r]),
			u && "expand" in u)
		) {
			((f = u.expand(f)), delete e[r]);
			for (n in f) n in e || ((e[n] = f[n]), (t[n] = o));
		} else t[r] = o;
});
/** @line 6763 */
(function Animation(elem, properties, options) {
	var result,
		stopped,
		index = 0,
		length = Animation.prefilters.length,
		deferred = jQuery2.Deferred().always(function () {
			delete tick.elem;
		}),
		tick = function () {
			if (stopped) {
				return false;
			}
			var currentTime = fxNow || createFxNow(),
				remaining = Math.max(0, animation.startTime + animation.duration - currentTime),
				percent = 1 - (remaining / animation.duration || 0),
				index2 = 0,
				length2 = animation.tweens.length;
			for (; index2 < length2; index2++) {
				animation.tweens[index2].run(percent);
			}
			deferred.notifyWith(elem, [animation, percent, remaining]);
			if (percent < 1 && length2) {
				return remaining;
			}
			if (!length2) {
				deferred.notifyWith(elem, [animation, 1, 0]);
			}
			deferred.resolveWith(elem, [animation]);
			return false;
		},
		animation = deferred.promise({
			elem,
			props: jQuery2.extend({}, properties),
			opts: jQuery2.extend(
				true,
				{
					specialEasing: {},
					easing: jQuery2.easing._default,
				},
				options,
			),
			originalProperties: properties,
			originalOptions: options,
			startTime: fxNow || createFxNow(),
			duration: options.duration,
			tweens: [],
			createTween: function (prop, end) {
				var tween = jQuery2.Tween(
					elem,
					animation.opts,
					prop,
					end,
					animation.opts.specialEasing[prop] || animation.opts.easing,
				);
				animation.tweens.push(tween);
				return tween;
			},
			stop: function (gotoEnd) {
				var index2 = 0,
					length2 = gotoEnd ? animation.tweens.length : 0;
				if (stopped) {
					return this;
				}
				stopped = true;
				for (; index2 < length2; index2++) {
					animation.tweens[index2].run(1);
				}
				if (gotoEnd) {
					deferred.notifyWith(elem, [animation, 1, 0]);
					deferred.resolveWith(elem, [animation, gotoEnd]);
				} else {
					deferred.rejectWith(elem, [animation, gotoEnd]);
				}
				return this;
			},
		}),
		props = animation.props;
	propFilter(props, animation.opts.specialEasing);
	for (; index < length; index++) {
		result = Animation.prefilters[index].call(animation, elem, props, animation.opts);
		if (result) {
			if (typeof result.stop === "function") {
				jQuery2._queueHooks(animation.elem, animation.opts.queue).stop = result.stop.bind(result);
			}
			return result;
		}
	}
	jQuery2.map(props, createTween, animation);
	if (typeof animation.opts.start === "function") {
		animation.opts.start.call(elem, animation);
	}
	animation
		.progress(animation.opts.progress)
		.done(animation.opts.done, animation.opts.complete)
		.fail(animation.opts.fail)
		.always(animation.opts.always);
	jQuery2.fx.timer(
		jQuery2.extend(tick, {
			elem,
			anim: animation,
			queue: animation.opts.queue,
		}),
	);
	return animation;
});
/** @line 6763 */
(function R(e, t, n) {
	var r,
		o,
		f = 0,
		u = R.prefilters.length,
		a = i.Deferred().always(function () {
			delete s.elem;
		}),
		s = function () {
			if (o) return !1;
			for (
				var d = pe || dn(),
					l = Math.max(0, c.startTime + c.duration - d),
					h = 1 - (l / c.duration || 0),
					g = 0,
					y = c.tweens.length;
				g < y;
				g++
			)
				c.tweens[g].run(h);
			return (
				a.notifyWith(e, [c, h, l]),
				h < 1 && y ? l : (y || a.notifyWith(e, [c, 1, 0]), a.resolveWith(e, [c]), !1)
			);
		},
		c = a.promise({
			elem: e,
			props: i.extend({}, t),
			opts: i.extend(!0, { specialEasing: {}, easing: i.easing._default }, n),
			originalProperties: t,
			originalOptions: n,
			startTime: pe || dn(),
			duration: n.duration,
			tweens: [],
			createTween: function (d, l) {
				var h = i.Tween(e, c.opts, d, l, c.opts.specialEasing[d] || c.opts.easing);
				return (c.tweens.push(h), h);
			},
			stop: function (d) {
				var l = 0,
					h = d ? c.tweens.length : 0;
				if (o) return this;
				for (o = !0; l < h; l++) c.tweens[l].run(1);
				return (
					d ? (a.notifyWith(e, [c, 1, 0]), a.resolveWith(e, [c, d])) : a.rejectWith(e, [c, d]), this
				);
			},
		}),
		p = c.props;
	for (Or(p, c.opts.specialEasing); f < u; f++)
		if (((r = R.prefilters[f].call(c, e, p, c.opts)), r))
			return (
				typeof r.stop == "function" && (i._queueHooks(c.elem, c.opts.queue).stop = r.stop.bind(r)),
				r
			);
	return (
		i.map(p, hn, c),
		typeof c.opts.start == "function" && c.opts.start.call(e, c),
		c
			.progress(c.opts.progress)
			.done(c.opts.done, c.opts.complete)
			.fail(c.opts.fail)
			.always(c.opts.always),
		i.fx.timer(i.extend(s, { elem: e, anim: c, queue: c.opts.queue })),
		c
	);
});
/** @line 6763 */
(function t0(e, t, n) {
	var r,
		i,
		o = 0,
		s = t0.prefilters.length,
		a = w.Deferred().always(function () {
			delete u.elem;
		}),
		u = function () {
			if (i) return !1;
			for (
				var t = tY || tJ(),
					n = Math.max(0, c.startTime + c.duration - t),
					r = 1 - (n / c.duration || 0),
					o = 0,
					s = c.tweens.length;
				o < s;
				o++
			)
				c.tweens[o].run(r);
			return (a.notifyWith(e, [c, r, n]), r < 1 && s)
				? n
				: (s || a.notifyWith(e, [c, 1, 0]), a.resolveWith(e, [c]), !1);
		},
		c = a.promise({
			elem: e,
			props: w.extend({}, t),
			opts: w.extend(!0, { specialEasing: {}, easing: w.easing._default }, n),
			originalProperties: t,
			originalOptions: n,
			startTime: tY || tJ(),
			duration: n.duration,
			tweens: [],
			createTween: function (t, n) {
				var r = w.Tween(e, c.opts, t, n, c.opts.specialEasing[t] || c.opts.easing);
				return (c.tweens.push(r), r);
			},
			stop: function (t) {
				var n = 0,
					r = t ? c.tweens.length : 0;
				if (i) return this;
				for (i = !0; n < r; n++) c.tweens[n].run(1);
				return (
					t ? (a.notifyWith(e, [c, 1, 0]), a.resolveWith(e, [c, t])) : a.rejectWith(e, [c, t]), this
				);
			},
		}),
		l = c.props;
	for (
		!(function (e, t) {
			var n, r, i, o, s;
			for (n in e)
				if (
					((i = t[(r = to(n))]),
					Array.isArray((o = e[n])) && ((i = o[1]), (o = e[n] = o[0])),
					n !== r && ((e[r] = o), delete e[n]),
					(s = w.cssHooks[r]) && "expand" in s)
				)
					for (n in ((o = s.expand(o)), delete e[r], o)) n in e || ((e[n] = o[n]), (t[n] = i));
				else t[r] = i;
		})(l, c.opts.specialEasing);
		o < s;
		o++
	)
		if ((r = t0.prefilters[o].call(c, e, l, c.opts)))
			return (
				"function" == typeof r.stop && (w._queueHooks(c.elem, c.opts.queue).stop = r.stop.bind(r)),
				r
			);
	return (
		w.map(l, tZ, c),
		"function" == typeof c.opts.start && c.opts.start.call(e, c),
		c
			.progress(c.opts.progress)
			.done(c.opts.done, c.opts.complete)
			.fail(c.opts.fail)
			.always(c.opts.always),
		w.fx.timer(w.extend(u, { elem: e, anim: c, queue: c.opts.queue })),
		c
	);
});
/** @line 6773 */
(function () {
	if (stopped) {
		return false;
	}
	var currentTime = fxNow || createFxNow(),
		remaining = Math.max(0, animation.startTime + animation.duration - currentTime),
		percent = 1 - (remaining / animation.duration || 0),
		index2 = 0,
		length2 = animation.tweens.length;
	for (; index2 < length2; index2++) {
		animation.tweens[index2].run(percent);
	}
	deferred.notifyWith(elem, [animation, percent, remaining]);
	if (percent < 1 && length2) {
		return remaining;
	}
	if (!length2) {
		deferred.notifyWith(elem, [animation, 1, 0]);
	}
	deferred.resolveWith(elem, [animation]);
	return false;
});
/** @line 6773 */
(function () {
	if (o) return !1;
	for (
		var d = pe || dn(),
			l = Math.max(0, c.startTime + c.duration - d),
			h = 1 - (l / c.duration || 0),
			g = 0,
			y = c.tweens.length;
		g < y;
		g++
	)
		c.tweens[g].run(h);
	return (
		a.notifyWith(e, [c, h, l]),
		h < 1 && y ? l : (y || a.notifyWith(e, [c, 1, 0]), a.resolveWith(e, [c]), !1)
	);
});
/** @line 6773 */
(function () {
	if (i) return !1;
	for (
		var t = tY || tJ(),
			n = Math.max(0, c.startTime + c.duration - t),
			r = 1 - (n / c.duration || 0),
			o = 0,
			s = c.tweens.length;
		o < s;
		o++
	)
		c.tweens[o].run(r);
	return (a.notifyWith(e, [c, r, n]), r < 1 && s)
		? n
		: (s || a.notifyWith(e, [c, 1, 0]), a.resolveWith(e, [c]), !1);
});
/** @line 6816 */
(function (prop, end) {
	var tween = jQuery2.Tween(
		elem,
		animation.opts,
		prop,
		end,
		animation.opts.specialEasing[prop] || animation.opts.easing,
	);
	animation.tweens.push(tween);
	return tween;
});
/** @line 6816 */
(function (d, l) {
	var h = i.Tween(e, c.opts, d, l, c.opts.specialEasing[d] || c.opts.easing);
	return (c.tweens.push(h), h);
});
/** @line 6822 */
(function (gotoEnd) {
	var index2 = 0,
		length2 = gotoEnd ? animation.tweens.length : 0;
	if (stopped) {
		return this;
	}
	stopped = true;
	for (; index2 < length2; index2++) {
		animation.tweens[index2].run(1);
	}
	if (gotoEnd) {
		deferred.notifyWith(elem, [animation, 1, 0]);
		deferred.resolveWith(elem, [animation, gotoEnd]);
	} else {
		deferred.rejectWith(elem, [animation, gotoEnd]);
	}
	return this;
});
/** @line 6822 */
(function (d) {
	var l = 0,
		h = d ? c.tweens.length : 0;
	if (o) return this;
	for (o = !0; l < h; l++) c.tweens[l].run(1);
	return (
		d ? (a.notifyWith(e, [c, 1, 0]), a.resolveWith(e, [c, d])) : a.rejectWith(e, [c, d]), this
	);
});
/** @line 6895 */
(function (props, callback) {
	if (typeof props === "function") {
		callback = props;
		props = ["*"];
	} else {
		props = props.match(rnothtmlwhite);
	}
	var prop,
		index = 0,
		length = props.length;
	for (; index < length; index++) {
		prop = props[index];
		Animation.tweeners[prop] = Animation.tweeners[prop] || [];
		Animation.tweeners[prop].unshift(callback);
	}
});
/** @line 6895 */
(function (e, t) {
	typeof e == "function" ? ((t = e), (e = ["*"])) : (e = e.match(F));
	for (var n, r = 0, o = e.length; r < o; r++)
		((n = e[r]), (R.tweeners[n] = R.tweeners[n] || []), R.tweeners[n].unshift(t));
});
/** @line 6895 */
(function (e, t) {
	"function" == typeof e ? ((t = e), (e = ["*"])) : (e = e.match(J));
	for (var n, r = 0, i = e.length; r < i; r++)
		((n = e[r]), (t0.tweeners[n] = t0.tweeners[n] || []), t0.tweeners[n].unshift(t));
});
/** @line 6925 */
(function (speed, easing, fn) {
	var opt =
		speed && typeof speed === "object"
			? jQuery2.extend({}, speed)
			: {
					complete: fn || easing || (typeof speed === "function" && speed),
					duration: speed,
					easing: (fn && easing) || (easing && typeof easing !== "function" && easing),
				};
	if (jQuery2.fx.off) {
		opt.duration = 0;
	} else {
		if (typeof opt.duration !== "number") {
			if (opt.duration in jQuery2.fx.speeds) {
				opt.duration = jQuery2.fx.speeds[opt.duration];
			} else {
				opt.duration = jQuery2.fx.speeds._default;
			}
		}
	}
	if (opt.queue == null || opt.queue === true) {
		opt.queue = "fx";
	}
	opt.old = opt.complete;
	opt.complete = function () {
		if (typeof opt.old === "function") {
			opt.old.call(this);
		}
		if (opt.queue) {
			jQuery2.dequeue(this, opt.queue);
		}
	};
	return opt;
});
/** @line 6925 */
(function (e, t, n) {
	var r =
		e && typeof e == "object"
			? i.extend({}, e)
			: {
					complete: n || t || (typeof e == "function" && e),
					duration: e,
					easing: (n && t) || (t && typeof t != "function" && t),
				};
	return (
		i.fx.off
			? (r.duration = 0)
			: typeof r.duration != "number" &&
				(r.duration in i.fx.speeds
					? (r.duration = i.fx.speeds[r.duration])
					: (r.duration = i.fx.speeds._default)),
		(r.queue == null || r.queue === !0) && (r.queue = "fx"),
		(r.old = r.complete),
		(r.complete = function () {
			(typeof r.old == "function" && r.old.call(this), r.queue && i.dequeue(this, r.queue));
		}),
		r
	);
});
/** @line 6925 */
(function (e, t, n) {
	var r =
		e && "object" == typeof e
			? w.extend({}, e)
			: {
					complete: n || t || ("function" == typeof e && e),
					duration: e,
					easing: (n && t) || (t && "function" != typeof t && t),
				};
	return (
		w.fx.off
			? (r.duration = 0)
			: "number" != typeof r.duration &&
				(r.duration in w.fx.speeds
					? (r.duration = w.fx.speeds[r.duration])
					: (r.duration = w.fx.speeds._default)),
		(null == r.queue || !0 === r.queue) && (r.queue = "fx"),
		(r.old = r.complete),
		(r.complete = function () {
			("function" == typeof r.old && r.old.call(this), r.queue && w.dequeue(this, r.queue));
		}),
		r
	);
});
/** @line 6956 */
(function () {
	if (typeof opt.old === "function") {
		opt.old.call(this);
	}
	if (opt.queue) {
		jQuery2.dequeue(this, opt.queue);
	}
});
/** @line 6978 */
(function (prop, speed, easing, callback) {
	var empty = jQuery2.isEmptyObject(prop),
		optall = jQuery2.speed(speed, easing, callback),
		doAnimation = function () {
			var anim = Animation(this, jQuery2.extend({}, prop), optall);
			if (empty || dataPriv.get(this, "finish")) {
				anim.stop(true);
			}
		};
	doAnimation.finish = doAnimation;
	return empty || optall.queue === false
		? this.each(doAnimation)
		: this.queue(optall.queue, doAnimation);
});
/** @line 6978 */
(function (e, t, n, r) {
	var o = i.isEmptyObject(e),
		f = i.speed(t, n, r),
		u = function () {
			var a = R(this, i.extend({}, e), f);
			(o || x.get(this, "finish")) && a.stop(!0);
		};
	return ((u.finish = u), o || f.queue === !1 ? this.each(u) : this.queue(f.queue, u));
});
/** @line 6978 */
(function (e, t, n, r) {
	var i = w.isEmptyObject(e),
		o = w.speed(t, n, r),
		s = function () {
			var t = t0(this, w.extend({}, e), o);
			(i || e1.get(this, "finish")) && t.stop(!0);
		};
	return ((s.finish = s), i || !1 === o.queue ? this.each(s) : this.queue(o.queue, s));
});
/** @line 6981 */
(function () {
	var anim = Animation(this, jQuery2.extend({}, prop), optall);
	if (empty || dataPriv.get(this, "finish")) {
		anim.stop(true);
	}
});
/** @line 6981 */
(function () {
	var a = R(this, i.extend({}, e), f);
	(o || x.get(this, "finish")) && a.stop(!0);
});
/** @line 6998 */
(function (type, clearQueue, gotoEnd) {
	var stopQueue = function (hooks) {
		var stop = hooks.stop;
		delete hooks.stop;
		stop(gotoEnd);
	};
	if (typeof type !== "string") {
		gotoEnd = clearQueue;
		clearQueue = type;
		type = void 0;
	}
	if (clearQueue) {
		this.queue(type || "fx", []);
	}
	return this.each(function () {
		var dequeue = true,
			index = type != null && type + "queueHooks",
			timers = jQuery2.timers,
			data = dataPriv.get(this);
		if (index) {
			if (data[index] && data[index].stop) {
				stopQueue(data[index]);
			}
		} else {
			for (index in data) {
				if (data[index] && data[index].stop && rrun.test(index)) {
					stopQueue(data[index]);
				}
			}
		}
		for (index = timers.length; index--;) {
			if (timers[index].elem === this && (type == null || timers[index].queue === type)) {
				timers[index].anim.stop(gotoEnd);
				dequeue = false;
				timers.splice(index, 1);
			}
		}
		if (dequeue || !gotoEnd) {
			jQuery2.dequeue(this, type);
		}
	});
});
/** @line 6998 */
(function (e, t, n) {
	var r = function (o) {
		var f = o.stop;
		(delete o.stop, f(n));
	};
	return (
		typeof e != "string" && ((n = t), (t = e), (e = void 0)),
		t && this.queue(e || "fx", []),
		this.each(function () {
			var o = !0,
				f = e != null && e + "queueHooks",
				u = i.timers,
				a = x.get(this);
			if (f) a[f] && a[f].stop && r(a[f]);
			else for (f in a) a[f] && a[f].stop && Er.test(f) && r(a[f]);
			for (f = u.length; f--;)
				u[f].elem === this &&
					(e == null || u[f].queue === e) &&
					(u[f].anim.stop(n), (o = !1), u.splice(f, 1));
			(o || !n) && i.dequeue(this, e);
		})
	);
});
/** @line 6998 */
(function (e, t, n) {
	var r = function (e) {
		var t = e.stop;
		(delete e.stop, t(n));
	};
	return (
		"string" != typeof e && ((n = t), (t = e), (e = void 0)),
		t && this.queue(e || "fx", []),
		this.each(function () {
			var t = !0,
				i = null != e && e + "queueHooks",
				o = w.timers,
				s = e1.get(this);
			if (i) s[i] && s[i].stop && r(s[i]);
			else for (i in s) s[i] && s[i].stop && tV.test(i) && r(s[i]);
			for (i = o.length; i--;)
				o[i].elem === this &&
					(null == e || o[i].queue === e) &&
					(o[i].anim.stop(n), (t = !1), o.splice(i, 1));
			(t || !n) && w.dequeue(this, e);
		})
	);
});
/** @line 7014 */
(function () {
	var dequeue = true,
		index = type != null && type + "queueHooks",
		timers = jQuery2.timers,
		data = dataPriv.get(this);
	if (index) {
		if (data[index] && data[index].stop) {
			stopQueue(data[index]);
		}
	} else {
		for (index in data) {
			if (data[index] && data[index].stop && rrun.test(index)) {
				stopQueue(data[index]);
			}
		}
	}
	for (index = timers.length; index--;) {
		if (timers[index].elem === this && (type == null || timers[index].queue === type)) {
			timers[index].anim.stop(gotoEnd);
			dequeue = false;
			timers.splice(index, 1);
		}
	}
	if (dequeue || !gotoEnd) {
		jQuery2.dequeue(this, type);
	}
});
/** @line 7014 */
(function () {
	var o = !0,
		f = e != null && e + "queueHooks",
		u = i.timers,
		a = x.get(this);
	if (f) a[f] && a[f].stop && r(a[f]);
	else for (f in a) a[f] && a[f].stop && Er.test(f) && r(a[f]);
	for (f = u.length; f--;)
		u[f].elem === this &&
			(e == null || u[f].queue === e) &&
			(u[f].anim.stop(n), (o = !1), u.splice(f, 1));
	(o || !n) && i.dequeue(this, e);
});
/** @line 7014 */
(function () {
	var t = !0,
		i = null != e && e + "queueHooks",
		o = w.timers,
		s = e1.get(this);
	if (i) s[i] && s[i].stop && r(s[i]);
	else for (i in s) s[i] && s[i].stop && tV.test(i) && r(s[i]);
	for (i = o.length; i--;)
		o[i].elem === this &&
			(null == e || o[i].queue === e) &&
			(o[i].anim.stop(n), (t = !1), o.splice(i, 1));
	(t || !n) && w.dequeue(this, e);
});
/** @line 7050 */
(function (type) {
	if (type !== false) {
		type = type || "fx";
	}
	return this.each(function () {
		var index,
			data = dataPriv.get(this),
			queue = data[type + "queue"],
			hooks = data[type + "queueHooks"],
			timers = jQuery2.timers,
			length = queue ? queue.length : 0;
		data.finish = true;
		jQuery2.queue(this, type, []);
		if (hooks && hooks.stop) {
			hooks.stop.call(this, true);
		}
		for (index = timers.length; index--;) {
			if (timers[index].elem === this && timers[index].queue === type) {
				timers[index].anim.stop(true);
				timers.splice(index, 1);
			}
		}
		for (index = 0; index < length; index++) {
			if (queue[index] && queue[index].finish) {
				queue[index].finish.call(this);
			}
		}
		delete data.finish;
	});
});
/** @line 7050 */
(function (e) {
	return (
		e !== !1 && (e = e || "fx"),
		this.each(function () {
			var t,
				n = x.get(this),
				r = n[e + "queue"],
				o = n[e + "queueHooks"],
				f = i.timers,
				u = r ? r.length : 0;
			for (
				n.finish = !0, i.queue(this, e, []), o && o.stop && o.stop.call(this, !0), t = f.length;
				t--;
			)
				f[t].elem === this && f[t].queue === e && (f[t].anim.stop(!0), f.splice(t, 1));
			for (t = 0; t < u; t++) r[t] && r[t].finish && r[t].finish.call(this);
			delete n.finish;
		})
	);
});
/** @line 7050 */
(function (e) {
	return (
		!1 !== e && (e = e || "fx"),
		this.each(function () {
			var t,
				n = e1.get(this),
				r = n[e + "queue"],
				i = n[e + "queueHooks"],
				o = w.timers,
				s = r ? r.length : 0;
			for (
				n.finish = !0, w.queue(this, e, []), i && i.stop && i.stop.call(this, !0), t = o.length;
				t--;
			)
				o[t].elem === this && o[t].queue === e && (o[t].anim.stop(!0), o.splice(t, 1));
			for (t = 0; t < s; t++) r[t] && r[t].finish && r[t].finish.call(this);
			delete n.finish;
		})
	);
});
/** @line 7054 */
(function () {
	var index,
		data = dataPriv.get(this),
		queue = data[type + "queue"],
		hooks = data[type + "queueHooks"],
		timers = jQuery2.timers,
		length = queue ? queue.length : 0;
	data.finish = true;
	jQuery2.queue(this, type, []);
	if (hooks && hooks.stop) {
		hooks.stop.call(this, true);
	}
	for (index = timers.length; index--;) {
		if (timers[index].elem === this && timers[index].queue === type) {
			timers[index].anim.stop(true);
			timers.splice(index, 1);
		}
	}
	for (index = 0; index < length; index++) {
		if (queue[index] && queue[index].finish) {
			queue[index].finish.call(this);
		}
	}
	delete data.finish;
});
/** @line 7054 */
(function () {
	var t,
		n = x.get(this),
		r = n[e + "queue"],
		o = n[e + "queueHooks"],
		f = i.timers,
		u = r ? r.length : 0;
	for (
		n.finish = !0, i.queue(this, e, []), o && o.stop && o.stop.call(this, !0), t = f.length;
		t--;
	)
		f[t].elem === this && f[t].queue === e && (f[t].anim.stop(!0), f.splice(t, 1));
	for (t = 0; t < u; t++) r[t] && r[t].finish && r[t].finish.call(this);
	delete n.finish;
});
/** @line 7093 */
(function (_i, name) {
	var cssFn = jQuery2.fn[name];
	jQuery2.fn[name] = function (speed, easing, callback) {
		return speed == null || typeof speed === "boolean"
			? cssFn.apply(this, arguments)
			: this.animate(genFx(name, true), speed, easing, callback);
	};
});
/** @line 7093 */
(function (e, t) {
	var n = i.fn[t];
	i.fn[t] = function (r, o, f) {
		return r == null || typeof r == "boolean"
			? n.apply(this, arguments)
			: this.animate(Ge(t, !0), r, o, f);
	};
});
/** @line 7093 */
(function (e, t) {
	var n = w.fn[t];
	w.fn[t] = function (e, r, i) {
		return null == e || "boolean" == typeof e
			? n.apply(this, arguments)
			: this.animate(tK(t, !0), e, r, i);
	};
});
/** @line 7095 */
(function (speed, easing, callback) {
	return speed == null || typeof speed === "boolean"
		? cssFn.apply(this, arguments)
		: this.animate(genFx(name, true), speed, easing, callback);
});
/** @line 7095 */
(function (r, o, f) {
	return r == null || typeof r == "boolean"
		? n.apply(this, arguments)
		: this.animate(Ge(t, !0), r, o, f);
});
/** @line 7095 */
(function (e, r, i) {
	return null == e || "boolean" == typeof e
		? n.apply(this, arguments)
		: this.animate(tK(t, !0), e, r, i);
});
/** @line 7117 */
(function () {
	var timer,
		i2 = 0,
		timers = jQuery2.timers;
	fxNow = Date.now();
	for (; i2 < timers.length; i2++) {
		timer = timers[i2];
		if (!timer() && timers[i2] === timer) {
			timers.splice(i2--, 1);
		}
	}
	if (!timers.length) {
		jQuery2.fx.stop();
	}
	fxNow = void 0;
});
/** @line 7117 */
(function () {
	var e,
		t = 0,
		n = i.timers;
	for (pe = Date.now(); t < n.length; t++) ((e = n[t]), !e() && n[t] === e && n.splice(t--, 1));
	(n.length || i.fx.stop(), (pe = void 0));
});
/** @line 7117 */
(function () {
	var e,
		t = 0,
		n = w.timers;
	for (tY = Date.now(); t < n.length; t++) (e = n[t])() || n[t] !== e || n.splice(t--, 1);
	(n.length || w.fx.stop(), (tY = void 0));
});
/** @line 7144 */
(function () {
	tG ||
		((tG = !0),
		(function t() {
			tG &&
				(!1 === y.hidden && e.requestAnimationFrame
					? e.requestAnimationFrame(t)
					: e.setTimeout(t, 13),
				w.fx.tick());
		})());
});
/** @line 7166 */
(function (time, type) {
	time = jQuery2.fx ? jQuery2.fx.speeds[time] || time : time;
	type = type || "fx";
	return this.queue(type, function (next, hooks) {
		var timeout = window2.setTimeout(next, time);
		hooks.stop = function () {
			window2.clearTimeout(timeout);
		};
	});
});
/** @line 7166 */
(function (e, t) {
	return (
		(e = (i.fx && i.fx.speeds[e]) || e),
		(t = t || "fx"),
		this.queue(t, function (n, r) {
			var o = b.setTimeout(n, e);
			r.stop = function () {
				b.clearTimeout(o);
			};
		})
	);
});
/** @line 7194 */
(function (elem, name, value) {
	var ret,
		hooks,
		nType = elem.nodeType;
	if (nType === 3 || nType === 8 || nType === 2) {
		return;
	}
	if (nType !== 1 || !jQuery2.isXMLDoc(elem)) {
		name = jQuery2.propFix[name] || name;
		hooks = jQuery2.propHooks[name];
	}
	if (value !== void 0) {
		if (hooks && "set" in hooks && (ret = hooks.set(elem, value, name)) !== void 0) {
			return ret;
		}
		return (elem[name] = value);
	}
	if (hooks && "get" in hooks && (ret = hooks.get(elem, name)) !== null) {
		return ret;
	}
	return elem[name];
});
/** @line 7194 */
(function (e, t, n) {
	var r,
		o,
		f = e.nodeType;
	if (!(f === 3 || f === 8 || f === 2))
		return (
			(f !== 1 || !i.isXMLDoc(e)) && ((t = i.propFix[t] || t), (o = i.propHooks[t])),
			n !== void 0
				? o && "set" in o && (r = o.set(e, n, t)) !== void 0
					? r
					: (e[t] = n)
				: o && "get" in o && (r = o.get(e, t)) !== null
					? r
					: e[t]
		);
});
/** @line 7194 */
(function (e, t, n) {
	var r,
		i,
		o = e.nodeType;
	if (3 !== o && 8 !== o && 2 !== o)
		return ((1 === o && w.isXMLDoc(e)) || ((t = w.propFix[t] || t), (i = w.propHooks[t])),
		void 0 !== n)
			? i && "set" in i && void 0 !== (r = i.set(e, n, t))
				? r
				: (e[t] = n)
			: i && "get" in i && null !== (r = i.get(e, t))
				? r
				: e[t];
});
/** @line 7228 */
(function (elem) {
	var tabindex = elem.getAttribute("tabindex");
	if (tabindex) {
		return parseInt(tabindex, 10);
	}
	if (
		rfocusable.test(elem.nodeName) || // href-less anchor's `tabIndex` property value is `0` and
		// the `tabindex` attribute value: `null`. We want `-1`.
		(rclickable.test(elem.nodeName) && elem.href)
	) {
		return 0;
	}
	return -1;
});
/** @line 7228 */
(function (e) {
	var t = e.getAttribute("tabindex");
	return t ? parseInt(t, 10) : Nr.test(e.nodeName) || (qr.test(e.nodeName) && e.href) ? 0 : -1;
});
/** @line 7320 */
(function classesToArray(value) {
	if (Array.isArray(value)) {
		return value;
	}
	if (typeof value === "string") {
		return value.match(rnothtmlwhite) || [];
	}
	return [];
});
/** @line 7331 */
(function (value) {
	var classNames, cur, curValue, i2, finalValue;
	if (typeof value === "function") {
		return this.each(function (j) {
			jQuery2(this).addClass(value.call(this, j, getClass(this)));
		});
	}
	classNames = classesToArray(value);
	if (classNames.length) {
		return this.each(function () {
			curValue = getClass(this);
			cur = this.nodeType === 1 && " " + stripAndCollapse(curValue) + " ";
			if (cur) {
				for (i2 = 0; i2 < classNames.length; i2++) {
					if (cur.indexOf(" " + classNames[i2] + " ") < 0) {
						cur += classNames[i2] + " ";
					}
				}
				finalValue = stripAndCollapse(cur);
				if (curValue !== finalValue) {
					this.setAttribute("class", finalValue);
				}
			}
		});
	}
	return this;
});
/** @line 7331 */
(function (e) {
	var t, n, r, o, f;
	return typeof e == "function"
		? this.each(function (u) {
				i(this).addClass(e.call(this, u, de(this)));
			})
		: ((t = pt(e)),
			t.length
				? this.each(function () {
						if (((r = de(this)), (n = this.nodeType === 1 && " " + ne(r) + " "), n)) {
							for (o = 0; o < t.length; o++) n.indexOf(" " + t[o] + " ") < 0 && (n += t[o] + " ");
							((f = ne(n)), r !== f && this.setAttribute("class", f));
						}
					})
				: this);
});
/** @line 7331 */
(function (e) {
	var t, n, r, i, o;
	return "function" == typeof e
		? this.each(function (t) {
				w(this).addClass(e.call(this, t, t4(this)));
			})
		: (t = t5(e)).length
			? this.each(function () {
					if (((r = t4(this)), (n = 1 === this.nodeType && " " + t3(r) + " "))) {
						for (i = 0; i < t.length; i++) 0 > n.indexOf(" " + t[i] + " ") && (n += t[i] + " ");
						r !== (o = t3(n)) && this.setAttribute("class", o);
					}
				})
			: this;
});
/** @line 7343 */
(function () {
	curValue = getClass(this);
	cur = this.nodeType === 1 && " " + stripAndCollapse(curValue) + " ";
	if (cur) {
		for (i2 = 0; i2 < classNames.length; i2++) {
			if (cur.indexOf(" " + classNames[i2] + " ") < 0) {
				cur += classNames[i2] + " ";
			}
		}
		finalValue = stripAndCollapse(cur);
		if (curValue !== finalValue) {
			this.setAttribute("class", finalValue);
		}
	}
});
/** @line 7343 */
(function () {
	if (((r = de(this)), (n = this.nodeType === 1 && " " + ne(r) + " "), n)) {
		for (o = 0; o < t.length; o++) n.indexOf(" " + t[o] + " ") < 0 && (n += t[o] + " ");
		((f = ne(n)), r !== f && this.setAttribute("class", f));
	}
});
/** @line 7343 */
(function () {
	if (((r = t4(this)), (n = 1 === this.nodeType && " " + t3(r) + " "))) {
		for (i = 0; i < t.length; i++) 0 > n.indexOf(" " + t[i] + " ") && (n += t[i] + " ");
		r !== (o = t3(n)) && this.setAttribute("class", o);
	}
});
/** @line 7366 */
(function (value) {
	var classNames, cur, curValue, i2, finalValue;
	if (typeof value === "function") {
		return this.each(function (j) {
			jQuery2(this).removeClass(value.call(this, j, getClass(this)));
		});
	}
	if (!arguments.length) {
		return this.attr("class", "");
	}
	classNames = classesToArray(value);
	if (classNames.length) {
		return this.each(function () {
			curValue = getClass(this);
			cur = this.nodeType === 1 && " " + stripAndCollapse(curValue) + " ";
			if (cur) {
				for (i2 = 0; i2 < classNames.length; i2++) {
					while (cur.indexOf(" " + classNames[i2] + " ") > -1) {
						cur = cur.replace(" " + classNames[i2] + " ", " ");
					}
				}
				finalValue = stripAndCollapse(cur);
				if (curValue !== finalValue) {
					this.setAttribute("class", finalValue);
				}
			}
		});
	}
	return this;
});
/** @line 7366 */
(function (e) {
	var t, n, r, o, f;
	return typeof e == "function"
		? this.each(function (u) {
				i(this).removeClass(e.call(this, u, de(this)));
			})
		: arguments.length
			? ((t = pt(e)),
				t.length
					? this.each(function () {
							if (((r = de(this)), (n = this.nodeType === 1 && " " + ne(r) + " "), n)) {
								for (o = 0; o < t.length; o++)
									for (; n.indexOf(" " + t[o] + " ") > -1;) n = n.replace(" " + t[o] + " ", " ");
								((f = ne(n)), r !== f && this.setAttribute("class", f));
							}
						})
					: this)
			: this.attr("class", "");
});
/** @line 7366 */
(function (e) {
	var t, n, r, i, o;
	return "function" == typeof e
		? this.each(function (t) {
				w(this).removeClass(e.call(this, t, t4(this)));
			})
		: arguments.length
			? (t = t5(e)).length
				? this.each(function () {
						if (((r = t4(this)), (n = 1 === this.nodeType && " " + t3(r) + " "))) {
							for (i = 0; i < t.length; i++)
								for (; n.indexOf(" " + t[i] + " ") > -1;) n = n.replace(" " + t[i] + " ", " ");
							r !== (o = t3(n)) && this.setAttribute("class", o);
						}
					})
				: this
			: this.attr("class", "");
});
/** @line 7382 */
(function () {
	curValue = getClass(this);
	cur = this.nodeType === 1 && " " + stripAndCollapse(curValue) + " ";
	if (cur) {
		for (i2 = 0; i2 < classNames.length; i2++) {
			while (cur.indexOf(" " + classNames[i2] + " ") > -1) {
				cur = cur.replace(" " + classNames[i2] + " ", " ");
			}
		}
		finalValue = stripAndCollapse(cur);
		if (curValue !== finalValue) {
			this.setAttribute("class", finalValue);
		}
	}
});
/** @line 7382 */
(function () {
	if (((r = de(this)), (n = this.nodeType === 1 && " " + ne(r) + " "), n)) {
		for (o = 0; o < t.length; o++)
			for (; n.indexOf(" " + t[o] + " ") > -1;) n = n.replace(" " + t[o] + " ", " ");
		((f = ne(n)), r !== f && this.setAttribute("class", f));
	}
});
/** @line 7382 */
(function () {
	if (((r = t4(this)), (n = 1 === this.nodeType && " " + t3(r) + " "))) {
		for (i = 0; i < t.length; i++)
			for (; n.indexOf(" " + t[i] + " ") > -1;) n = n.replace(" " + t[i] + " ", " ");
		r !== (o = t3(n)) && this.setAttribute("class", o);
	}
});
/** @line 7409 */
(function (value, stateVal) {
	var classNames, i2, self;
	if (typeof value === "function") {
		return this.each(function (i3) {
			jQuery2(this).toggleClass(value.call(this, i3, getClass(this), stateVal), stateVal);
		});
	}
	if (typeof stateVal === "boolean") {
		return stateVal ? this.addClass(value) : this.removeClass(value);
	}
	classNames = classesToArray(value);
	if (classNames.length) {
		return this.each(function () {
			self = jQuery2(this);
			for (i2 = 0; i2 < classNames.length; i2++) {
				if (self.hasClass(classNames[i2])) {
					self.removeClass(classNames[i2]);
				} else {
					self.addClass(classNames[i2]);
				}
			}
		});
	}
	return this;
});
/** @line 7409 */
(function (e, t) {
	var n, r, o;
	return typeof e == "function"
		? this.each(function (f) {
				i(this).toggleClass(e.call(this, f, de(this), t), t);
			})
		: typeof t == "boolean"
			? t
				? this.addClass(e)
				: this.removeClass(e)
			: ((n = pt(e)),
				n.length
					? this.each(function () {
							for (o = i(this), r = 0; r < n.length; r++)
								o.hasClass(n[r]) ? o.removeClass(n[r]) : o.addClass(n[r]);
						})
					: this);
});
/** @line 7409 */
(function (e, t) {
	var n, r, i;
	return "function" == typeof e
		? this.each(function (n) {
				w(this).toggleClass(e.call(this, n, t4(this), t), t);
			})
		: "boolean" == typeof t
			? t
				? this.addClass(e)
				: this.removeClass(e)
			: (n = t5(e)).length
				? this.each(function () {
						for (i = w(this), r = 0; r < n.length; r++)
							i.hasClass(n[r]) ? i.removeClass(n[r]) : i.addClass(n[r]);
					})
				: this;
});
/** @line 7428 */
(function () {
	self = jQuery2(this);
	for (i2 = 0; i2 < classNames.length; i2++) {
		if (self.hasClass(classNames[i2])) {
			self.removeClass(classNames[i2]);
		} else {
			self.addClass(classNames[i2]);
		}
	}
});
/** @line 7428 */
(function () {
	for (o = i(this), r = 0; r < n.length; r++)
		o.hasClass(n[r]) ? o.removeClass(n[r]) : o.addClass(n[r]);
});
/** @line 7448 */
(function (selector) {
	var className, i2;
	className = " " + selector + " ";
	for (i2 = 0; i2 < this.length; i2++) {
		if (
			this[i2].nodeType === 1 &&
			(" " + stripAndCollapse(getClass(this[i2])) + " ").indexOf(className) > -1
		) {
			return true;
		}
	}
	return false;
});
/** @line 7448 */
(function (e) {
	var t, n;
	for (t = " " + e + " ", n = 0; n < this.length; n++)
		if (this[n].nodeType === 1 && (" " + ne(de(this[n])) + " ").indexOf(t) > -1) return !0;
	return !1;
});
/** @line 7448 */
(function (e) {
	var t, n;
	for (t = " " + e + " ", n = 0; n < this.length; n++)
		if (1 === this[n].nodeType && (" " + t3(t4(this[n])) + " ").indexOf(t) > -1) return !0;
	return !1;
});
/** @line 7465 */
(function (value) {
	var hooks,
		ret,
		valueIsFunction,
		elem = this[0];
	if (!arguments.length) {
		if (elem) {
			hooks = jQuery2.valHooks[elem.type] || jQuery2.valHooks[elem.nodeName.toLowerCase()];
			if (hooks && "get" in hooks && (ret = hooks.get(elem, "value")) !== void 0) {
				return ret;
			}
			ret = elem.value;
			return ret == null ? "" : ret;
		}
		return;
	}
	valueIsFunction = typeof value === "function";
	return this.each(function (i2) {
		var val;
		if (this.nodeType !== 1) {
			return;
		}
		if (valueIsFunction) {
			val = value.call(this, i2, jQuery2(this).val());
		} else {
			val = value;
		}
		if (val == null) {
			val = "";
		} else if (typeof val === "number") {
			val += "";
		} else if (Array.isArray(val)) {
			val = jQuery2.map(val, function (value2) {
				return value2 == null ? "" : value2 + "";
			});
		}
		hooks = jQuery2.valHooks[this.type] || jQuery2.valHooks[this.nodeName.toLowerCase()];
		if (!hooks || !("set" in hooks) || hooks.set(this, val, "value") === void 0) {
			this.value = val;
		}
	});
});
/** @line 7465 */
(function (e) {
	var t,
		n,
		r,
		o = this[0];
	return arguments.length
		? ((r = typeof e == "function"),
			this.each(function (f) {
				var u;
				this.nodeType === 1 &&
					(r ? (u = e.call(this, f, i(this).val())) : (u = e),
					u == null
						? (u = "")
						: typeof u == "number"
							? (u += "")
							: Array.isArray(u) &&
								(u = i.map(u, function (a) {
									return a == null ? "" : a + "";
								})),
					(t = i.valHooks[this.type] || i.valHooks[this.nodeName.toLowerCase()]),
					(!t || !("set" in t) || t.set(this, u, "value") === void 0) && (this.value = u));
			}))
		: o
			? ((t = i.valHooks[o.type] || i.valHooks[o.nodeName.toLowerCase()]),
				t && "get" in t && (n = t.get(o, "value")) !== void 0 ? n : ((n = o.value), n ?? ""))
			: void 0;
});
/** @line 7465 */
(function (e) {
	var t,
		n,
		r,
		i = this[0];
	if (!arguments.length)
		return i
			? (t = w.valHooks[i.type] || w.valHooks[i.nodeName.toLowerCase()]) &&
				"get" in t &&
				void 0 !== (n = t.get(i, "value"))
				? n
				: null == (n = i.value)
					? ""
					: n
			: void 0;
	return (
		(r = "function" == typeof e),
		this.each(function (n) {
			var i;
			1 === this.nodeType &&
				(null == (i = r ? e.call(this, n, w(this).val()) : e)
					? (i = "")
					: "number" == typeof i
						? (i += "")
						: Array.isArray(i) &&
							(i = w.map(i, function (e) {
								return null == e ? "" : e + "";
							})),
				((t = w.valHooks[this.type] || w.valHooks[this.nodeName.toLowerCase()]) &&
					"set" in t &&
					void 0 !== t.set(this, i, "value")) ||
					(this.value = i));
		})
	);
});
/** @line 7492 */
(function (i2) {
	var val;
	if (this.nodeType !== 1) {
		return;
	}
	if (valueIsFunction) {
		val = value.call(this, i2, jQuery2(this).val());
	} else {
		val = value;
	}
	if (val == null) {
		val = "";
	} else if (typeof val === "number") {
		val += "";
	} else if (Array.isArray(val)) {
		val = jQuery2.map(val, function (value2) {
			return value2 == null ? "" : value2 + "";
		});
	}
	hooks = jQuery2.valHooks[this.type] || jQuery2.valHooks[this.nodeName.toLowerCase()];
	if (!hooks || !("set" in hooks) || hooks.set(this, val, "value") === void 0) {
		this.value = val;
	}
});
/** @line 7492 */
(function (f) {
	var u;
	this.nodeType === 1 &&
		(r ? (u = e.call(this, f, i(this).val())) : (u = e),
		u == null
			? (u = "")
			: typeof u == "number"
				? (u += "")
				: Array.isArray(u) &&
					(u = i.map(u, function (a) {
						return a == null ? "" : a + "";
					})),
		(t = i.valHooks[this.type] || i.valHooks[this.nodeName.toLowerCase()]),
		(!t || !("set" in t) || t.set(this, u, "value") === void 0) && (this.value = u));
});
/** @line 7492 */
(function (n) {
	var i;
	1 === this.nodeType &&
		(null == (i = r ? e.call(this, n, w(this).val()) : e)
			? (i = "")
			: "number" == typeof i
				? (i += "")
				: Array.isArray(i) &&
					(i = w.map(i, function (e) {
						return null == e ? "" : e + "";
					})),
		((t = w.valHooks[this.type] || w.valHooks[this.nodeName.toLowerCase()]) &&
			"set" in t &&
			void 0 !== t.set(this, i, "value")) ||
			(this.value = i));
});
/** @line 7531 */
(function (elem) {
	var value,
		option,
		i2,
		options = elem.options,
		index = elem.selectedIndex,
		one = elem.type === "select-one",
		values = one ? null : [],
		max = one ? index + 1 : options.length;
	if (index < 0) {
		i2 = max;
	} else {
		i2 = one ? index : 0;
	}
	for (; i2 < max; i2++) {
		option = options[i2];
		if (
			option.selected && // Don't return options that are disabled or in a disabled optgroup
			!option.disabled &&
			(!option.parentNode.disabled || !nodeName(option.parentNode, "optgroup"))
		) {
			value = jQuery2(option).val();
			if (one) {
				return value;
			}
			values.push(value);
		}
	}
	return values;
});
/** @line 7531 */
(function (e) {
	var t,
		n,
		r,
		o = e.options,
		f = e.selectedIndex,
		u = e.type === "select-one",
		a = u ? null : [],
		s = u ? f + 1 : o.length;
	for (f < 0 ? (r = s) : (r = u ? f : 0); r < s; r++)
		if (
			((n = o[r]),
			n.selected && !n.disabled && (!n.parentNode.disabled || !S(n.parentNode, "optgroup")))
		) {
			if (((t = i(n).val()), u)) return t;
			a.push(t);
		}
	return a;
});
/** @line 7531 */
(function (e) {
	var t,
		n,
		r,
		i = e.options,
		o = e.selectedIndex,
		s = "select-one" === e.type,
		a = s ? null : [],
		u = s ? o + 1 : i.length;
	for (r = o < 0 ? u : s ? o : 0; r < u; r++)
		if (
			(n = i[r]).selected &&
			!n.disabled &&
			(!n.parentNode.disabled || !C(n.parentNode, "optgroup"))
		) {
			if (((t = w(n).val()), s)) return t;
			a.push(t);
		}
	return a;
});
/** @line 7573 */
(function (elem, value) {
	var optionSet,
		option,
		options = elem.options,
		values = jQuery2.makeArray(value),
		i2 = options.length;
	while (i2--) {
		option = options[i2];
		if ((option.selected = jQuery2.inArray(jQuery2(option).val(), values) > -1)) {
			optionSet = true;
		}
	}
	if (!optionSet) {
		elem.selectedIndex = -1;
	}
	return values;
});
/** @line 7573 */
(function (e, t) {
	for (var n, r, o = e.options, f = i.makeArray(t), u = o.length; u--;)
		((r = o[u]), (r.selected = i.inArray(i(r).val(), f) > -1) && (n = !0));
	return (n || (e.selectedIndex = -1), f);
});
/** @line 7573 */
(function (e, t) {
	for (var n, r, i = e.options, o = w.makeArray(t), s = i.length; s--;)
		((r = i[s]).selected = w.inArray(w(r).val(), o) > -1) && (n = !0);
	return (n || (e.selectedIndex = -1), o);
});
/** @line 7617 */
(function () {
	jQuery2.valHooks[this] = {
		set: function (elem, value) {
			if (Array.isArray(value)) {
				return (elem.checked = jQuery2.inArray(jQuery2(elem).val(), value) > -1);
			}
		},
	};
});
/** @line 7617 */
(function () {
	i.valHooks[this] = {
		set: function (e, t) {
			if (Array.isArray(t)) return (e.checked = i.inArray(i(e).val(), t) > -1);
		},
	};
});
/** @line 7634 */
(function (event, data, elem, onlyHandlers) {
	var i2,
		cur,
		tmp,
		eventPath,
		bubbleType,
		ontype,
		handle,
		special,
		lastElement,
		type = hasOwn.call(event, "type") ? event.type : event,
		namespaces = hasOwn.call(event, "namespace") ? event.namespace.split(".") : [];
	cur = lastElement = tmp = elem = elem || document$1;
	eventPath = [cur];
	if (elem.nodeType === 3 || elem.nodeType === 8) {
		return;
	}
	if (rfocusMorph.test(type + jQuery2.event.triggered)) {
		return;
	}
	if (type.indexOf(".") > -1) {
		namespaces = type.split(".");
		type = namespaces.shift();
		namespaces.sort();
	}
	ontype = type.indexOf(":") < 0 && "on" + type;
	event = event[jQuery2.expando]
		? event
		: new jQuery2.Event(type, typeof event === "object" && event);
	event.isTrigger = onlyHandlers ? 2 : 3;
	event.namespace = namespaces.join(".");
	event.rnamespace = event.namespace
		? new RegExp("(^|\\.)" + namespaces.join("\\.(?:.*\\.|)") + "(\\.|$)")
		: null;
	event.result = void 0;
	if (!event.target) {
		event.target = elem;
	}
	data = data == null ? [event] : jQuery2.makeArray(data, [event]);
	special = jQuery2.event.special[type] || {};
	if (!onlyHandlers && special.trigger && special.trigger.apply(elem, data) === false) {
		return;
	}
	if (!onlyHandlers && !special.noBubble && !isWindow(elem)) {
		bubbleType = special.delegateType || type;
		if (!rfocusMorph.test(bubbleType + type)) {
			cur = cur.parentNode;
		}
		for (; cur; cur = cur.parentNode) {
			eventPath.push(cur);
			tmp = cur;
		}
		if (tmp === (elem.ownerDocument || document$1)) {
			eventPath.push(tmp.defaultView || tmp.parentWindow || window2);
		}
	}
	for (i2 = 0; i2 < eventPath.length && !event.isPropagationStopped(); i2++) {
		cur = eventPath[i2];
		lastElement = cur;
		event.type = i2 ? bubbleType : special.bindType || type;
		handle =
			(dataPriv.get(cur, "events") || /* @__PURE__ */ Object.create(null))[event.type] &&
			dataPriv.get(cur, "handle");
		if (handle) {
			handle.apply(cur, data);
		}
		handle = ontype && cur[ontype];
		if (handle && handle.apply && acceptData(cur)) {
			event.result = handle.apply(cur, data);
			if (event.result === false) {
				event.preventDefault();
			}
		}
	}
	event.type = type;
	if (!onlyHandlers && !event.isDefaultPrevented()) {
		if (
			(!special._default || special._default.apply(eventPath.pop(), data) === false) &&
			acceptData(elem)
		) {
			if (ontype && typeof elem[type] === "function" && !isWindow(elem)) {
				tmp = elem[ontype];
				if (tmp) {
					elem[ontype] = null;
				}
				jQuery2.event.triggered = type;
				if (event.isPropagationStopped()) {
					lastElement.addEventListener(type, stopPropagationCallback);
				}
				elem[type]();
				if (event.isPropagationStopped()) {
					lastElement.removeEventListener(type, stopPropagationCallback);
				}
				jQuery2.event.triggered = void 0;
				if (tmp) {
					elem[ontype] = tmp;
				}
			}
		}
	}
	return event.result;
});
/** @line 7634 */
(function (e, t, n, r) {
	var o,
		f,
		u,
		a,
		s,
		c,
		p,
		d,
		l,
		h = Oe.call(e, "type") ? e.type : e,
		g = Oe.call(e, "namespace") ? e.namespace.split(".") : [];
	if (
		((f = l = u = n = n || D),
		(a = [f]),
		!(n.nodeType === 3 || n.nodeType === 8) &&
			!gn.test(h + i.event.triggered) &&
			(h.indexOf(".") > -1 && ((g = h.split(".")), (h = g.shift()), g.sort()),
			(c = h.indexOf(":") < 0 && "on" + h),
			(e = e[i.expando] ? e : new i.Event(h, typeof e == "object" && e)),
			(e.isTrigger = r ? 2 : 3),
			(e.namespace = g.join(".")),
			(e.rnamespace = e.namespace
				? new RegExp("(^|\\.)" + g.join("\\.(?:.*\\.|)") + "(\\.|$)")
				: null),
			(e.result = void 0),
			e.target || (e.target = n),
			(t = t == null ? [e] : i.makeArray(t, [e])),
			(d = i.event.special[h] || {}),
			!(!r && d.trigger && d.trigger.apply(n, t) === !1)))
	) {
		if (!r && !d.noBubble && !ve(n)) {
			for (s = d.delegateType || h, gn.test(s + h) || (f = f.parentNode); f; f = f.parentNode)
				(a.push(f), (u = f));
			u === (n.ownerDocument || D) && a.push(u.defaultView || u.parentWindow || b);
		}
		for (o = 0; o < a.length && !e.isPropagationStopped(); o++)
			((f = a[o]),
				(l = f),
				(e.type = o ? s : d.bindType || h),
				(p = (x.get(f, "events") || Object.create(null))[e.type] && x.get(f, "handle")),
				p && p.apply(f, t),
				(p = c && f[c]),
				p &&
					p.apply &&
					Ce(f) &&
					((e.result = p.apply(f, t)), e.result === !1 && e.preventDefault()));
		return (
			(e.type = h),
			!r &&
				!e.isDefaultPrevented() &&
				(!d._default || d._default.apply(a.pop(), t) === !1) &&
				Ce(n) &&
				c &&
				typeof n[h] == "function" &&
				!ve(n) &&
				((u = n[c]),
				u && (n[c] = null),
				(i.event.triggered = h),
				e.isPropagationStopped() && l.addEventListener(h, yn),
				n[h](),
				e.isPropagationStopped() && l.removeEventListener(h, yn),
				(i.event.triggered = void 0),
				u && (n[c] = u)),
			e.result
		);
	}
});
/** @line 7634 */
(function (t, n, r, i) {
	var o,
		s,
		a,
		u,
		c,
		f,
		p,
		d,
		h,
		v = l.call(t, "type") ? t.type : t,
		m = l.call(t, "namespace") ? t.namespace.split(".") : [];
	if (
		((u = [(s = h = a = r = r || y)]),
		!(3 === r.nodeType || 8 === r.nodeType || t9.test(v + w.event.triggered))) &&
		(v.indexOf(".") > -1 && ((v = (m = v.split(".")).shift()), m.sort()),
		(f = 0 > v.indexOf(":") && "on" + v),
		((t = t[w.expando] ? t : new w.Event(v, "object" == typeof t && t)).isTrigger = i ? 2 : 3),
		(t.namespace = m.join(".")),
		(t.rnamespace = t.namespace ? RegExp("(^|\\.)" + m.join("\\.(?:.*\\.|)") + "(\\.|$)") : null),
		(t.result = void 0),
		t.target || (t.target = r),
		(n = null == n ? [t] : w.makeArray(n, [t])),
		(d = w.event.special[v] || {}),
		i || !d.trigger || !1 !== d.trigger.apply(r, n))
	) {
		if (!i && !d.noBubble && !g(r)) {
			for (c = d.delegateType || v, t9.test(c + v) || (s = s.parentNode); s; s = s.parentNode)
				(u.push(s), (a = s));
			a === (r.ownerDocument || y) && u.push(a.defaultView || a.parentWindow || e);
		}
		for (o = 0; o < u.length && !t.isPropagationStopped(); o++)
			((h = s = u[o]),
				(t.type = o ? c : d.bindType || v),
				(p = (e1.get(s, "events") || Object.create(null))[t.type] && e1.get(s, "handle")) &&
					p.apply(s, n),
				(p = f && s[f]) &&
					p.apply &&
					eZ(s) &&
					((t.result = p.apply(s, n)), !1 === t.result && t.preventDefault()));
		return (
			(t.type = v),
			!i &&
				!t.isDefaultPrevented() &&
				(!d._default || !1 === d._default.apply(u.pop(), n)) &&
				eZ(r) &&
				f &&
				"function" == typeof r[v] &&
				!g(r) &&
				((a = r[f]) && (r[f] = null),
				(w.event.triggered = v),
				t.isPropagationStopped() && h.addEventListener(v, t6),
				r[v](),
				t.isPropagationStopped() && h.removeEventListener(v, t6),
				(w.event.triggered = void 0),
				a && (r[f] = a)),
			t.result
		);
	}
});
/** @line 7781 */
(function (type, elem, event) {
	var e = jQuery2.extend(new jQuery2.Event(), event, {
		type,
		isSimulated: true,
	});
	jQuery2.event.trigger(e, null, elem);
});
/** @line 7781 */
(function (e, t, n) {
	var r = i.extend(new i.Event(), n, { type: e, isSimulated: !0 });
	i.event.trigger(r, null, t);
});
/** @line 7818 */
(function (data) {
	var xml, parserErrorElem;
	if (!data || typeof data !== "string") {
		return null;
	}
	try {
		xml = new window2.DOMParser().parseFromString(data, "text/xml");
	} catch (e) {}
	parserErrorElem = xml && xml.querySelector("parsererror");
	if (!xml || parserErrorElem) {
		jQuery2.error(
			"Invalid XML: " +
				(parserErrorElem
					? jQuery2
							.map(parserErrorElem.childNodes, function (el) {
								return el.textContent;
							})
							.join("\n")
					: data),
		);
	}
	return xml;
});
/** @line 7818 */
(function (e) {
	var t, n;
	if (!e || typeof e != "string") return null;
	try {
		t = new b.DOMParser().parseFromString(e, "text/xml");
	} catch {}
	return (
		(n = t && t.querySelector("parsererror")),
		(!t || n) &&
			i.error(
				"Invalid XML: " +
					(n
						? i.map(n.childNodes, function (r) {
								return r.textContent;
							}).join(`
`)
						: e),
			),
		t
	);
});
/** @line 7818 */
(function (t) {
	var n, r;
	if (!t || "string" != typeof t) return null;
	try {
		n = new e.DOMParser().parseFromString(t, "text/xml");
	} catch (e) {}
	return (
		(r = n && n.querySelector("parsererror")),
		(!n || r) &&
			w.error(
				"Invalid XML: " +
					(r
						? w
								.map(r.childNodes, function (e) {
									return e.textContent;
								})
								.join("\n")
						: t),
			),
		n
	);
});
/** @line 7849 */
(function buildParams(prefix, obj, traditional, add) {
	var name;
	if (Array.isArray(obj)) {
		jQuery2.each(obj, function (i2, v) {
			if (traditional || rbracket.test(prefix)) {
				add(prefix, v);
			} else {
				buildParams(
					prefix + "[" + (typeof v === "object" && v != null ? i2 : "") + "]",
					v,
					traditional,
					add,
				);
			}
		});
	} else if (!traditional && toType(obj) === "object") {
		for (name in obj) {
			buildParams(prefix + "[" + name + "]", obj[name], traditional, add);
		}
	} else {
		add(prefix, obj);
	}
});
/** @line 7849 */
(function ht(e, t, n, r) {
	var o;
	if (Array.isArray(t))
		i.each(t, function (f, u) {
			n || Pr.test(e)
				? r(e, u)
				: ht(e + "[" + (typeof u == "object" && u != null ? f : "") + "]", u, n, r);
		});
	else if (!n && ye(t) === "object") for (o in t) ht(e + "[" + o + "]", t[o], n, r);
	else r(e, t);
});
/** @line 7855 */
(function (i2, v) {
	if (traditional || rbracket.test(prefix)) {
		add(prefix, v);
	} else {
		buildParams(
			prefix + "[" + (typeof v === "object" && v != null ? i2 : "") + "]",
			v,
			traditional,
			add,
		);
	}
});
/** @line 7855 */
(function (f, u) {
	n || Pr.test(e)
		? r(e, u)
		: ht(e + "[" + (typeof u == "object" && u != null ? f : "") + "]", u, n, r);
});
/** @line 7855 */
(function (n, o) {
	r || nt.test(t)
		? i(t, o)
		: e(t + "[" + ("object" == typeof o && null != o ? n : "") + "]", o, r, i);
});
/** @line 7889 */
(function (a, traditional) {
	var prefix,
		s = [],
		add = function (key, valueOrFunction) {
			var value = typeof valueOrFunction === "function" ? valueOrFunction() : valueOrFunction;
			s[s.length] = encodeURIComponent(key) + "=" + encodeURIComponent(value == null ? "" : value);
		};
	if (a == null) {
		return "";
	}
	if (Array.isArray(a) || (a.jquery && !jQuery2.isPlainObject(a))) {
		jQuery2.each(a, function () {
			add(this.name, this.value);
		});
	} else {
		for (prefix in a) {
			buildParams(prefix, a[prefix], traditional, add);
		}
	}
	return s.join("&");
});
/** @line 7889 */
(function (e, t) {
	var n,
		r = [],
		o = function (f, u) {
			var a = typeof u == "function" ? u() : u;
			r[r.length] = encodeURIComponent(f) + "=" + encodeURIComponent(a ?? "");
		};
	if (e == null) return "";
	if (Array.isArray(e) || (e.jquery && !i.isPlainObject(e)))
		i.each(e, function () {
			o(this.name, this.value);
		});
	else for (n in e) ht(n, e[n], t, o);
	return r.join("&");
});
/** @line 7889 */
(function (e, t) {
	var n,
		r = [],
		i = function (e, t) {
			var n = "function" == typeof t ? t() : t;
			r[r.length] = encodeURIComponent(e) + "=" + encodeURIComponent(null == n ? "" : n);
		};
	if (null == e) return "";
	if (Array.isArray(e) || (e.jquery && !w.isPlainObject(e)))
		w.each(e, function () {
			i(this.name, this.value);
		});
	else
		for (n in e)
			!(function e(t, n, r, i) {
				var o;
				if (Array.isArray(n))
					w.each(n, function (n, o) {
						r || nt.test(t)
							? i(t, o)
							: e(t + "[" + ("object" == typeof o && null != o ? n : "") + "]", o, r, i);
					});
				else if (r || "object" !== h(n)) i(t, n);
				else for (o in n) e(t + "[" + o + "]", n[o], r, i);
			})(n, e[n], t, i);
	return r.join("&");
});
/** @line 7892 */
(function (key, valueOrFunction) {
	var value = typeof valueOrFunction === "function" ? valueOrFunction() : valueOrFunction;
	s[s.length] = encodeURIComponent(key) + "=" + encodeURIComponent(value == null ? "" : value);
});
/** @line 7892 */
(function (f, u) {
	var a = typeof u == "function" ? u() : u;
	r[r.length] = encodeURIComponent(f) + "=" + encodeURIComponent(a ?? "");
});
/** @line 7892 */
(function (e, t) {
	var n = "function" == typeof t ? t() : t;
	r[r.length] = encodeURIComponent(e) + "=" + encodeURIComponent(null == n ? "" : n);
});
/** @line 7932 */
(function () {
	return this.map(function () {
		var elements = jQuery2.prop(this, "elements");
		if (elements) {
			return jQuery2.makeArray(elements);
		}
		if (rsubmittable.test(this.nodeName)) {
			return this;
		}
		return [];
	})
		.filter(function () {
			var type = this.type;
			return (
				this.name &&
				!jQuery2(this).is(":disabled") &&
				!rsubmitterTypes.test(type) &&
				(this.checked || !rcheckableType.test(type))
			);
		})
		.map(function (_i, elem) {
			var val = jQuery2(this).val();
			if (val == null) {
				return null;
			}
			if (Array.isArray(val)) {
				return jQuery2.map(val, function (val2) {
					return { name: elem.name, value: val2.replace(rCRLF, "\r\n") };
				});
			}
			return { name: elem.name, value: val.replace(rCRLF, "\r\n") };
		})
		.get();
});
/** @line 7932 */
(function () {
	return this.map(function () {
		var e = i.prop(this, "elements");
		return e ? i.makeArray(e) : Hr.test(this.nodeName) ? this : [];
	})
		.filter(function () {
			var e = this.type;
			return this.name && !i(this).is(":disabled") && !Lr.test(e) && (this.checked || !Xe.test(e));
		})
		.map(function (e, t) {
			var n = i(this).val();
			return n == null
				? null
				: Array.isArray(n)
					? i.map(n, function (r) {
							return {
								name: t.name,
								value: r.replace(
									xn,
									`\r
`,
								),
							};
						})
					: {
							name: t.name,
							value: n.replace(
								xn,
								`\r
`,
							),
						};
		})
		.get();
});
/** @line 7932 */
(function () {
	return this.map(function () {
		var e = w.prop(this, "elements");
		return e ? w.makeArray(e) : ni.test(this.nodeName) ? this : [];
	})
		.filter(function () {
			var e = this.type;
			return this.name && !w(this).is(":disabled") && !nr.test(e) && (this.checked || !tb.test(e));
		})
		.map(function (e, t) {
			var n = w(this).val();
			return null == n
				? null
				: Array.isArray(n)
					? w.map(n, function (e) {
							return { name: t.name, value: e.replace(nn, "\r\n") };
						})
					: { name: t.name, value: n.replace(nn, "\r\n") };
		})
		.get();
});
/** @line 7933 */
(function () {
	var elements = jQuery2.prop(this, "elements");
	if (elements) {
		return jQuery2.makeArray(elements);
	}
	if (rsubmittable.test(this.nodeName)) {
		return this;
	}
	return [];
});
/** @line 7933 */
(function () {
	var e = i.prop(this, "elements");
	return e ? i.makeArray(e) : Hr.test(this.nodeName) ? this : [];
});
/** @line 7949 */
(function () {
	var type = this.type;
	return (
		this.name &&
		!jQuery2(this).is(":disabled") &&
		!rsubmitterTypes.test(type) &&
		(this.checked || !rcheckableType.test(type))
	);
});
/** @line 7956 */
(function (_i, elem) {
	var val = jQuery2(this).val();
	if (val == null) {
		return null;
	}
	if (Array.isArray(val)) {
		return jQuery2.map(val, function (val2) {
			return { name: elem.name, value: val2.replace(rCRLF, "\r\n") };
		});
	}
	return { name: elem.name, value: val.replace(rCRLF, "\r\n") };
});
/** @line 7956 */
(function (e, t) {
	var n = i(this).val();
	return n == null
		? null
		: Array.isArray(n)
			? i.map(n, function (r) {
					return {
						name: t.name,
						value: r.replace(
							xn,
							`\r
`,
						),
					};
				})
			: {
					name: t.name,
					value: n.replace(
						xn,
						`\r
`,
					),
				};
});
/** @line 7956 */
(function (e, t) {
	var n = w(this).val();
	return null == n
		? null
		: Array.isArray(n)
			? w.map(n, function (e) {
					return { name: t.name, value: e.replace(nn, "\r\n") };
				})
			: { name: t.name, value: n.replace(nn, "\r\n") };
});
/** @line 8012 */
(function addToPrefiltersOrTransports(structure) {
	return function (dataTypeExpression, func) {
		if (typeof dataTypeExpression !== "string") {
			func = dataTypeExpression;
			dataTypeExpression = "*";
		}
		var dataType,
			i2,
			dataTypes = dataTypeExpression.toLowerCase().match(rnothtmlwhite) || [];
		if (typeof func === "function") {
			for (i2 = 0; i2 < dataTypes.length; i2++) {
				dataType = dataTypes[i2];
				if (dataType[0] === "+") {
					dataType = dataType.slice(1) || "*";
					(structure[dataType] = structure[dataType] || []).unshift(func);
				} else {
					(structure[dataType] = structure[dataType] || []).push(func);
				}
			}
		}
	};
});
/** @line 8012 */
(function mn(e) {
	return function (t, n) {
		typeof t != "string" && ((n = t), (t = "*"));
		var r,
			o,
			f = t.toLowerCase().match(F) || [];
		if (typeof n == "function")
			for (o = 0; o < f.length; o++)
				((r = f[o]),
					r[0] === "+"
						? ((r = r.slice(1) || "*"), (e[r] = e[r] || []).unshift(n))
						: (e[r] = e[r] || []).push(n));
	};
});
/** @line 8012 */
(function ng(e) {
	return function (t, n) {
		"string" != typeof t && ((n = t), (t = "*"));
		var r,
			i,
			o = t.toLowerCase().match(J) || [];
		if ("function" == typeof n)
			for (i = 0; i < o.length; i++)
				"+" === (r = o[i])[0]
					? (e[(r = r.slice(1) || "*")] = e[r] || []).unshift(n)
					: (e[r] = e[r] || []).push(n);
	};
});
/** @line 8015 */
(function (dataTypeExpression, func) {
	if (typeof dataTypeExpression !== "string") {
		func = dataTypeExpression;
		dataTypeExpression = "*";
	}
	var dataType,
		i2,
		dataTypes = dataTypeExpression.toLowerCase().match(rnothtmlwhite) || [];
	if (typeof func === "function") {
		for (i2 = 0; i2 < dataTypes.length; i2++) {
			dataType = dataTypes[i2];
			if (dataType[0] === "+") {
				dataType = dataType.slice(1) || "*";
				(structure[dataType] = structure[dataType] || []).unshift(func);
			} else {
				(structure[dataType] = structure[dataType] || []).push(func);
			}
		}
	}
});
/** @line 8015 */
(function (t, n) {
	typeof t != "string" && ((n = t), (t = "*"));
	var r,
		o,
		f = t.toLowerCase().match(F) || [];
	if (typeof n == "function")
		for (o = 0; o < f.length; o++)
			((r = f[o]),
				r[0] === "+"
					? ((r = r.slice(1) || "*"), (e[r] = e[r] || []).unshift(n))
					: (e[r] = e[r] || []).push(n));
});
/** @line 8015 */
(function (t, n) {
	"string" != typeof t && ((n = t), (t = "*"));
	var r,
		i,
		o = t.toLowerCase().match(J) || [];
	if ("function" == typeof n)
		for (i = 0; i < o.length; i++)
			"+" === (r = o[i])[0]
				? (e[(r = r.slice(1) || "*")] = e[r] || []).unshift(n)
				: (e[r] = e[r] || []).push(n);
});
/** @line 8046 */
(function inspectPrefiltersOrTransports(structure, options, originalOptions, jqXHR) {
	var inspected = {},
		seekingTransport = structure === transports;
	function inspect(dataType) {
		var selected;
		inspected[dataType] = true;
		jQuery2.each(structure[dataType] || [], function (_, prefilterOrFactory) {
			var dataTypeOrTransport = prefilterOrFactory(options, originalOptions, jqXHR);
			if (
				typeof dataTypeOrTransport === "string" &&
				!seekingTransport &&
				!inspected[dataTypeOrTransport]
			) {
				options.dataTypes.unshift(dataTypeOrTransport);
				inspect(dataTypeOrTransport);
				return false;
			} else if (seekingTransport) {
				return !(selected = dataTypeOrTransport);
			}
		});
		return selected;
	}
	return inspect(options.dataTypes[0]) || (!inspected["*"] && inspect("*"));
});
/** @line 8046 */
(function Cn(e, t, n, r) {
	var o = {},
		f = e === gt;
	function u(a) {
		var s;
		return (
			(o[a] = !0),
			i.each(e[a] || [], function (c, p) {
				var d = p(t, n, r);
				if (typeof d == "string" && !f && !o[d]) return (t.dataTypes.unshift(d), u(d), !1);
				if (f) return !(s = d);
			}),
			s
		);
	}
	return u(t.dataTypes[0]) || (!o["*"] && u("*"));
});
/** @line 8046 */
(function nv(e, t, n, r) {
	var i = {},
		o = e === np;
	function s(a) {
		var u;
		return (
			(i[a] = !0),
			w.each(e[a] || [], function (e, a) {
				var c = a(t, n, r);
				return "string" != typeof c || o || i[c]
					? o
						? !(u = c)
						: void 0
					: (t.dataTypes.unshift(c), s(c), !1);
			}),
			u
		);
	}
	return s(t.dataTypes[0]) || (!i["*"] && s("*"));
});
/** @line 8051 */
(function inspect(dataType) {
	var selected;
	inspected[dataType] = true;
	jQuery2.each(structure[dataType] || [], function (_, prefilterOrFactory) {
		var dataTypeOrTransport = prefilterOrFactory(options, originalOptions, jqXHR);
		if (
			typeof dataTypeOrTransport === "string" &&
			!seekingTransport &&
			!inspected[dataTypeOrTransport]
		) {
			options.dataTypes.unshift(dataTypeOrTransport);
			inspect(dataTypeOrTransport);
			return false;
		} else if (seekingTransport) {
			return !(selected = dataTypeOrTransport);
		}
	});
	return selected;
});
/** @line 8051 */
(function u(a) {
	var s;
	return (
		(o[a] = !0),
		i.each(e[a] || [], function (c, p) {
			var d = p(t, n, r);
			if (typeof d == "string" && !f && !o[d]) return (t.dataTypes.unshift(d), u(d), !1);
			if (f) return !(s = d);
		}),
		s
	);
});
/** @line 8051 */
(function s(a) {
	var u;
	return (
		(i[a] = !0),
		w.each(e[a] || [], function (e, a) {
			var c = a(t, n, r);
			return "string" != typeof c || o || i[c]
				? o
					? !(u = c)
					: void 0
				: (t.dataTypes.unshift(c), s(c), !1);
		}),
		u
	);
});
/** @line 8054 */
(function (_, prefilterOrFactory) {
	var dataTypeOrTransport = prefilterOrFactory(options, originalOptions, jqXHR);
	if (
		typeof dataTypeOrTransport === "string" &&
		!seekingTransport &&
		!inspected[dataTypeOrTransport]
	) {
		options.dataTypes.unshift(dataTypeOrTransport);
		inspect(dataTypeOrTransport);
		return false;
	} else if (seekingTransport) {
		return !(selected = dataTypeOrTransport);
	}
});
/** @line 8054 */
(function (c, p) {
	var d = p(t, n, r);
	if (typeof d == "string" && !f && !o[d]) return (t.dataTypes.unshift(d), u(d), !1);
	if (f) return !(s = d);
});
/** @line 8054 */
(function (e, a) {
	var c = a(t, n, r);
	return "string" != typeof c || o || i[c]
		? o
			? !(u = c)
			: void 0
		: (t.dataTypes.unshift(c), s(c), !1);
});
/** @line 8075 */
(function ajaxExtend(target, src) {
	var key,
		deep,
		flatOptions = jQuery2.ajaxSettings.flatOptions || {};
	for (key in src) {
		if (src[key] !== void 0) {
			(flatOptions[key] ? target : deep || (deep = {}))[key] = src[key];
		}
	}
	if (deep) {
		jQuery2.extend(true, target, deep);
	}
	return target;
});
/** @line 8075 */
(function vt(e, t) {
	var n,
		r,
		o = i.ajaxSettings.flatOptions || {};
	for (n in t) t[n] !== void 0 && ((o[n] ? e : r || (r = {}))[n] = t[n]);
	return (r && i.extend(!0, e, r), e);
});
/** @line 8075 */
(function ny(e, t) {
	var n,
		r,
		i = w.ajaxSettings.flatOptions || {};
	for (n in t) void 0 !== t[n] && ((i[n] ? e : r || (r = {}))[n] = t[n]);
	return (r && w.extend(!0, e, r), e);
});
/** @line 8095 */
(function ajaxHandleResponses(s, jqXHR, responses) {
	var ct,
		type,
		finalDataType,
		firstDataType,
		contents = s.contents,
		dataTypes = s.dataTypes;
	while (dataTypes.length && dataTypes[0] === "*") {
		dataTypes.shift();
		if (ct === void 0) {
			ct = s.mimeType || jqXHR.getResponseHeader("Content-Type");
		}
	}
	if (ct) {
		for (type in contents) {
			if (contents[type] && contents[type].test(ct)) {
				dataTypes.unshift(type);
				break;
			}
		}
	}
	if (dataTypes[0] in responses) {
		finalDataType = dataTypes[0];
	} else {
		for (type in responses) {
			if (!dataTypes[0] || s.converters[type + " " + dataTypes[0]]) {
				finalDataType = type;
				break;
			}
			if (!firstDataType) {
				firstDataType = type;
			}
		}
		finalDataType = finalDataType || firstDataType;
	}
	if (finalDataType) {
		if (finalDataType !== dataTypes[0]) {
			dataTypes.unshift(finalDataType);
		}
		return responses[finalDataType];
	}
});
/** @line 8095 */
(function Ur(e, t, n) {
	for (var r, o, f, u, a = e.contents, s = e.dataTypes; s.length && s[0] === "*";)
		(s.shift(), r === void 0 && (r = e.mimeType || t.getResponseHeader("Content-Type")));
	if (r) {
		for (o in a)
			if (a[o] && a[o].test(r)) {
				s.unshift(o);
				break;
			}
	}
	if (s[0] in n) f = s[0];
	else {
		for (o in n) {
			if (!s[0] || e.converters[o + " " + s[0]]) {
				f = o;
				break;
			}
			u || (u = o);
		}
		f = f || u;
	}
	if (f) return (f !== s[0] && s.unshift(f), n[f]);
});
/** @line 8153 */
(function ajaxConvert(s, response, jqXHR, isSuccess) {
	var conv2,
		current,
		conv,
		tmp,
		prev,
		converters = {},
		dataTypes = s.dataTypes.slice();
	if (dataTypes[1]) {
		for (conv in s.converters) {
			converters[conv.toLowerCase()] = s.converters[conv];
		}
	}
	current = dataTypes.shift();
	while (current) {
		if (s.responseFields[current]) {
			jqXHR[s.responseFields[current]] = response;
		}
		if (!prev && isSuccess && s.dataFilter) {
			response = s.dataFilter(response, s.dataType);
		}
		prev = current;
		current = dataTypes.shift();
		if (current) {
			if (current === "*") {
				current = prev;
			} else if (prev !== "*" && prev !== current) {
				conv = converters[prev + " " + current] || converters["* " + current];
				if (!conv) {
					for (conv2 in converters) {
						tmp = conv2.split(" ");
						if (tmp[1] === current) {
							conv = converters[prev + " " + tmp[0]] || converters["* " + tmp[0]];
							if (conv) {
								if (conv === true) {
									conv = converters[conv2];
								} else if (converters[conv2] !== true) {
									current = tmp[0];
									dataTypes.unshift(tmp[1]);
								}
								break;
							}
						}
					}
				}
				if (conv !== true) {
					if (conv && s.throws) {
						response = conv(response);
					} else {
						try {
							response = conv(response);
						} catch (e) {
							return {
								state: "parsererror",
								error: conv ? e : "No conversion from " + prev + " to " + current,
							};
						}
					}
				}
			}
		}
	}
	return { state: "success", data: response };
});
/** @line 8153 */
(function Br(e, t, n, r) {
	var o,
		f,
		u,
		a,
		s,
		c = {},
		p = e.dataTypes.slice();
	if (p[1]) for (u in e.converters) c[u.toLowerCase()] = e.converters[u];
	for (f = p.shift(); f;)
		if (
			(e.responseFields[f] && (n[e.responseFields[f]] = t),
			!s && r && e.dataFilter && (t = e.dataFilter(t, e.dataType)),
			(s = f),
			(f = p.shift()),
			f)
		) {
			if (f === "*") f = s;
			else if (s !== "*" && s !== f) {
				if (((u = c[s + " " + f] || c["* " + f]), !u)) {
					for (o in c)
						if (
							((a = o.split(" ")), a[1] === f && ((u = c[s + " " + a[0]] || c["* " + a[0]]), u))
						) {
							u === !0 ? (u = c[o]) : c[o] !== !0 && ((f = a[0]), p.unshift(a[1]));
							break;
						}
				}
				if (u !== !0)
					if (u && e.throws) t = u(t);
					else
						try {
							t = u(t);
						} catch (d) {
							return {
								state: "parsererror",
								error: u ? d : "No conversion from " + s + " to " + f,
							};
						}
			}
		}
	return { state: "success", data: t };
});
/** @line 8343 */
(function (url, options) {
	if (typeof url === "object") {
		options = url;
		url = void 0;
	}
	options = options || {};
	var transport,
		cacheURL,
		responseHeadersString,
		responseHeaders,
		timeoutTimer,
		urlAnchor,
		completed2,
		fireGlobals,
		i2,
		uncached,
		s = jQuery2.ajaxSetup({}, options),
		callbackContext = s.context || s,
		globalEventContext =
			s.context && (callbackContext.nodeType || callbackContext.jquery)
				? jQuery2(callbackContext)
				: jQuery2.event,
		deferred = jQuery2.Deferred(),
		completeDeferred = jQuery2.Callbacks("once memory"),
		statusCode = s.statusCode || {},
		requestHeaders = {},
		requestHeadersNames = {},
		strAbort = "canceled",
		jqXHR = {
			readyState: 0,
			// Builds headers hashtable if needed
			getResponseHeader: function (key) {
				var match;
				if (completed2) {
					if (!responseHeaders) {
						responseHeaders = {};
						while ((match = rheaders.exec(responseHeadersString))) {
							responseHeaders[match[1].toLowerCase() + " "] = (
								responseHeaders[match[1].toLowerCase() + " "] || []
							).concat(match[2]);
						}
					}
					match = responseHeaders[key.toLowerCase() + " "];
				}
				return match == null ? null : match.join(", ");
			},
			// Raw string
			getAllResponseHeaders: function () {
				return completed2 ? responseHeadersString : null;
			},
			// Caches the header
			setRequestHeader: function (name, value) {
				if (completed2 == null) {
					name = requestHeadersNames[name.toLowerCase()] =
						requestHeadersNames[name.toLowerCase()] || name;
					requestHeaders[name] = value;
				}
				return this;
			},
			// Overrides response content-type header
			overrideMimeType: function (type) {
				if (completed2 == null) {
					s.mimeType = type;
				}
				return this;
			},
			// Status-dependent callbacks
			statusCode: function (map) {
				var code;
				if (map) {
					if (completed2) {
						jqXHR.always(map[jqXHR.status]);
					} else {
						for (code in map) {
							statusCode[code] = [statusCode[code], map[code]];
						}
					}
				}
				return this;
			},
			// Cancel the request
			abort: function (statusText) {
				var finalText = statusText || strAbort;
				if (transport) {
					transport.abort(finalText);
				}
				done2(0, finalText);
				return this;
			},
		};
	deferred.promise(jqXHR);
	s.url = ((url || s.url || location.href) + "").replace(rprotocol, location.protocol + "//");
	s.type = options.method || options.type || s.method || s.type;
	s.dataTypes = (s.dataType || "*").toLowerCase().match(rnothtmlwhite) || [""];
	if (s.crossDomain == null) {
		urlAnchor = createElement("a");
		try {
			urlAnchor.href = s.url;
			urlAnchor.href = urlAnchor.href;
			s.crossDomain =
				originAnchor.protocol + "//" + originAnchor.host !==
				urlAnchor.protocol + "//" + urlAnchor.host;
		} catch (e) {
			s.crossDomain = true;
		}
	}
	inspectPrefiltersOrTransports(prefilters, s, options, jqXHR);
	if (s.data && s.processData && typeof s.data !== "string") {
		s.data = jQuery2.param(s.data, s.traditional);
	}
	if (completed2) {
		return jqXHR;
	}
	fireGlobals = jQuery2.event && s.global;
	if (fireGlobals && jQuery2.active++ === 0) {
		jQuery2.event.trigger("ajaxStart");
	}
	s.type = s.type.toUpperCase();
	s.hasContent = !rnoContent.test(s.type);
	cacheURL = s.url.replace(rhash, "");
	if (!s.hasContent) {
		uncached = s.url.slice(cacheURL.length);
		if (s.data && (s.processData || typeof s.data === "string")) {
			cacheURL += (rquery.test(cacheURL) ? "&" : "?") + s.data;
			delete s.data;
		}
		if (s.cache === false) {
			cacheURL = cacheURL.replace(rantiCache, "$1");
			uncached = (rquery.test(cacheURL) ? "&" : "?") + "_=" + nonce.guid++ + uncached;
		}
		s.url = cacheURL + uncached;
	} else if (
		s.data &&
		s.processData &&
		(s.contentType || "").indexOf("application/x-www-form-urlencoded") === 0
	) {
		s.data = s.data.replace(r20, "+");
	}
	if (s.ifModified) {
		if (jQuery2.lastModified[cacheURL]) {
			jqXHR.setRequestHeader("If-Modified-Since", jQuery2.lastModified[cacheURL]);
		}
		if (jQuery2.etag[cacheURL]) {
			jqXHR.setRequestHeader("If-None-Match", jQuery2.etag[cacheURL]);
		}
	}
	if ((s.data && s.hasContent && s.contentType !== false) || options.contentType) {
		jqXHR.setRequestHeader("Content-Type", s.contentType);
	}
	jqXHR.setRequestHeader(
		"Accept",
		s.dataTypes[0] && s.accepts[s.dataTypes[0]]
			? s.accepts[s.dataTypes[0]] + (s.dataTypes[0] !== "*" ? ", " + allTypes + "; q=0.01" : "")
			: s.accepts["*"],
	);
	for (i2 in s.headers) {
		jqXHR.setRequestHeader(i2, s.headers[i2]);
	}
	if (s.beforeSend && (s.beforeSend.call(callbackContext, jqXHR, s) === false || completed2)) {
		return jqXHR.abort();
	}
	strAbort = "abort";
	completeDeferred.add(s.complete);
	jqXHR.done(s.success);
	jqXHR.fail(s.error);
	transport = inspectPrefiltersOrTransports(transports, s, options, jqXHR);
	if (!transport) {
		done2(-1, "No Transport");
	} else {
		jqXHR.readyState = 1;
		if (fireGlobals) {
			globalEventContext.trigger("ajaxSend", [jqXHR, s]);
		}
		if (completed2) {
			return jqXHR;
		}
		if (s.async && s.timeout > 0) {
			timeoutTimer = window2.setTimeout(function () {
				jqXHR.abort("timeout");
			}, s.timeout);
		}
		try {
			completed2 = false;
			transport.send(requestHeaders, done2);
		} catch (e) {
			if (completed2) {
				throw e;
			}
			done2(-1, e);
		}
	}
	function done2(status, nativeStatusText, responses, headers) {
		var isSuccess, success, error, response, modified, statusText, responseURL;
		if (typeof status === "object") {
			nativeStatusText = status.statusText;
			responses = status.responses;
			headers = status.headers;
			responseURL = status.responseURL;
			status = status.status;
		}
		statusText = nativeStatusText;
		if (completed2) {
			return;
		}
		completed2 = true;
		if (timeoutTimer) {
			window2.clearTimeout(timeoutTimer);
		}
		transport = void 0;
		responseHeadersString = headers || "";
		jqXHR.readyState = status > 0 ? 4 : 0;
		isSuccess = (status >= 200 && status < 300) || status === 304;
		if (responses) {
			response = ajaxHandleResponses(s, jqXHR, responses);
		}
		if (
			!isSuccess &&
			jQuery2.inArray("script", s.dataTypes) > -1 &&
			jQuery2.inArray("json", s.dataTypes) < 0
		) {
			s.converters["text script"] = function () {};
		}
		response = ajaxConvert(s, response, jqXHR, isSuccess);
		if (isSuccess) {
			if (s.ifModified) {
				modified = jqXHR.getResponseHeader("Last-Modified");
				if (modified) {
					jQuery2.lastModified[cacheURL] = modified;
				}
				modified = jqXHR.getResponseHeader("etag");
				if (modified) {
					jQuery2.etag[cacheURL] = modified;
				}
			}
			if (status === 204 || s.type === "HEAD") {
				statusText = "nocontent";
			} else if (status === 304) {
				statusText = "notmodified";
			} else {
				statusText = response.state;
				success = response.data;
				error = response.error;
				isSuccess = !error;
			}
		} else {
			error = statusText;
			if (status || !statusText) {
				statusText = "error";
				if (status < 0) {
					status = 0;
				}
			}
		}
		jqXHR.status = status;
		jqXHR.statusText = (nativeStatusText || statusText) + "";
		jqXHR.responseURL = responseURL;
		if (isSuccess) {
			deferred.resolveWith(callbackContext, [success, statusText, jqXHR]);
		} else {
			deferred.rejectWith(callbackContext, [jqXHR, statusText, error]);
		}
		jqXHR.statusCode(statusCode);
		statusCode = void 0;
		if (fireGlobals) {
			globalEventContext.trigger(isSuccess ? "ajaxSuccess" : "ajaxError", [
				jqXHR,
				s,
				isSuccess ? success : error,
			]);
		}
		completeDeferred.fireWith(callbackContext, [jqXHR, statusText]);
		if (fireGlobals) {
			globalEventContext.trigger("ajaxComplete", [jqXHR, s]);
			if (!--jQuery2.active) {
				jQuery2.event.trigger("ajaxStop");
			}
		}
	}
	return jqXHR;
});
/** @line 8343 */
(function (e, t) {
	(typeof e == "object" && ((t = e), (e = void 0)), (t = t || {}));
	var n,
		r,
		o,
		f,
		u,
		a,
		s,
		c,
		p,
		d,
		l = i.ajaxSetup({}, t),
		h = l.context || l,
		g = l.context && (h.nodeType || h.jquery) ? i(h) : i.event,
		y = i.Deferred(),
		v = i.Callbacks("once memory"),
		j = l.statusCode || {},
		w = {},
		M = {},
		k = "canceled",
		m = {
			readyState: 0,
			getResponseHeader: function (T) {
				var A;
				if (s) {
					if (!f)
						for (f = {}; (A = _r.exec(o));)
							f[A[1].toLowerCase() + " "] = (f[A[1].toLowerCase() + " "] || []).concat(A[2]);
					A = f[T.toLowerCase() + " "];
				}
				return A == null ? null : A.join(", ");
			},
			getAllResponseHeaders: function () {
				return s ? o : null;
			},
			setRequestHeader: function (T, A) {
				return (
					s == null && ((T = M[T.toLowerCase()] = M[T.toLowerCase()] || T), (w[T] = A)), this
				);
			},
			overrideMimeType: function (T) {
				return (s == null && (l.mimeType = T), this);
			},
			statusCode: function (T) {
				var A;
				if (T)
					if (s) m.always(T[m.status]);
					else for (A in T) j[A] = [j[A], T[A]];
				return this;
			},
			abort: function (T) {
				var A = T || k;
				return (n && n.abort(A), Ye(0, A), this);
			},
		};
	if (
		(y.promise(m),
		(l.url = ((e || l.url || De.href) + "").replace($r, De.protocol + "//")),
		(l.type = t.method || t.type || l.method || l.type),
		(l.dataTypes = (l.dataType || "*").toLowerCase().match(F) || [""]),
		l.crossDomain == null)
	) {
		a = te("a");
		try {
			((a.href = l.url),
				(a.href = a.href),
				(l.crossDomain = yt.protocol + "//" + yt.host != a.protocol + "//" + a.host));
		} catch {
			l.crossDomain = !0;
		}
	}
	if (
		(Cn(bn, l, t, m),
		l.data &&
			l.processData &&
			typeof l.data != "string" &&
			(l.data = i.param(l.data, l.traditional)),
		s)
	)
		return m;
	((c = i.event && l.global),
		c && i.active++ === 0 && i.event.trigger("ajaxStart"),
		(l.type = l.type.toUpperCase()),
		(l.hasContent = !Wr.test(l.type)),
		(r = l.url.replace(Mr, "")),
		l.hasContent
			? l.data &&
				l.processData &&
				(l.contentType || "").indexOf("application/x-www-form-urlencoded") === 0 &&
				(l.data = l.data.replace(Rr, "+"))
			: ((d = l.url.slice(r.length)),
				l.data &&
					(l.processData || typeof l.data == "string") &&
					((r += (dt.test(r) ? "&" : "?") + l.data), delete l.data),
				l.cache === !1 &&
					((r = r.replace(Ir, "$1")), (d = (dt.test(r) ? "&" : "?") + "_=" + vn.guid++ + d)),
				(l.url = r + d)),
		l.ifModified &&
			(i.lastModified[r] && m.setRequestHeader("If-Modified-Since", i.lastModified[r]),
			i.etag[r] && m.setRequestHeader("If-None-Match", i.etag[r])),
		((l.data && l.hasContent && l.contentType !== !1) || t.contentType) &&
			m.setRequestHeader("Content-Type", l.contentType),
		m.setRequestHeader(
			"Accept",
			l.dataTypes[0] && l.accepts[l.dataTypes[0]]
				? l.accepts[l.dataTypes[0]] + (l.dataTypes[0] !== "*" ? ", " + Tn + "; q=0.01" : "")
				: l.accepts["*"],
		));
	for (p in l.headers) m.setRequestHeader(p, l.headers[p]);
	if (l.beforeSend && (l.beforeSend.call(h, m, l) === !1 || s)) return m.abort();
	if (
		((k = "abort"),
		v.add(l.complete),
		m.done(l.success),
		m.fail(l.error),
		(n = Cn(gt, l, t, m)),
		!n)
	)
		Ye(-1, "No Transport");
	else {
		if (((m.readyState = 1), c && g.trigger("ajaxSend", [m, l]), s)) return m;
		l.async &&
			l.timeout > 0 &&
			(u = b.setTimeout(function () {
				m.abort("timeout");
			}, l.timeout));
		try {
			((s = !1), n.send(w, Ye));
		} catch (T) {
			if (s) throw T;
			Ye(-1, T);
		}
	}
	function Ye(T, A, bt, jn) {
		var J, Tt, Ae, he, ge, I, Dn;
		(typeof T == "object" &&
			((A = T.statusText),
			(bt = T.responses),
			(jn = T.headers),
			(Dn = T.responseURL),
			(T = T.status)),
			(I = A),
			!s &&
				((s = !0),
				u && b.clearTimeout(u),
				(n = void 0),
				(o = jn || ""),
				(m.readyState = T > 0 ? 4 : 0),
				(J = (T >= 200 && T < 300) || T === 304),
				bt && (he = Ur(l, m, bt)),
				!J &&
					i.inArray("script", l.dataTypes) > -1 &&
					i.inArray("json", l.dataTypes) < 0 &&
					(l.converters["text script"] = function () {}),
				(he = Br(l, he, m, J)),
				J
					? (l.ifModified &&
							((ge = m.getResponseHeader("Last-Modified")),
							ge && (i.lastModified[r] = ge),
							(ge = m.getResponseHeader("etag")),
							ge && (i.etag[r] = ge)),
						T === 204 || l.type === "HEAD"
							? (I = "nocontent")
							: T === 304
								? (I = "notmodified")
								: ((I = he.state), (Tt = he.data), (Ae = he.error), (J = !Ae)))
					: ((Ae = I), (T || !I) && ((I = "error"), T < 0 && (T = 0))),
				(m.status = T),
				(m.statusText = (A || I) + ""),
				(m.responseURL = Dn),
				J ? y.resolveWith(h, [Tt, I, m]) : y.rejectWith(h, [m, I, Ae]),
				m.statusCode(j),
				(j = void 0),
				c && g.trigger(J ? "ajaxSuccess" : "ajaxError", [m, l, J ? Tt : Ae]),
				v.fireWith(h, [m, I]),
				c && (g.trigger("ajaxComplete", [m, l]), --i.active || i.event.trigger("ajaxStop"))));
	}
	return m;
});
/** @line 8343 */
(function (t, n) {
	("object" == typeof t && ((n = t), (t = void 0)), (n = n || {}));
	var r,
		i,
		o,
		s,
		a,
		u,
		c,
		l,
		f,
		p,
		d = w.ajaxSetup({}, n),
		h = d.context || d,
		g = d.context && (h.nodeType || h.jquery) ? w(h) : w.event,
		v = w.Deferred(),
		y = w.Callbacks("once memory"),
		m = d.statusCode || {},
		x = {},
		b = {},
		T = "canceled",
		C = {
			readyState: 0,
			getResponseHeader: function (e) {
				var t;
				if (c) {
					if (!s)
						for (s = {}; (t = nu.exec(o));)
							s[t[1].toLowerCase() + " "] = (s[t[1].toLowerCase() + " "] || []).concat(t[2]);
					t = s[e.toLowerCase() + " "];
				}
				return null == t ? null : t.join(", ");
			},
			getAllResponseHeaders: function () {
				return c ? o : null;
			},
			setRequestHeader: function (e, t) {
				return (null == c && (x[(e = b[e.toLowerCase()] = b[e.toLowerCase()] || e)] = t), this);
			},
			overrideMimeType: function (e) {
				return (null == c && (d.mimeType = e), this);
			},
			statusCode: function (e) {
				var t;
				if (e)
					if (c) C.always(e[C.status]);
					else for (t in e) m[t] = [m[t], e[t]];
				return this;
			},
			abort: function (e) {
				var t = e || T;
				return (r && r.abort(t), j(0, t), this);
			},
		};
	if (
		(v.promise(C),
		(d.url = ((t || d.url || t8.href) + "").replace(nl, t8.protocol + "//")),
		(d.type = n.method || n.type || d.method || d.type),
		(d.dataTypes = (d.dataType || "*").toLowerCase().match(J) || [""]),
		null == d.crossDomain)
	) {
		u = tN("a");
		try {
			((u.href = d.url),
				(u.href = u.href),
				(d.crossDomain = nh.protocol + "//" + nh.host != u.protocol + "//" + u.host));
		} catch (e) {
			d.crossDomain = !0;
		}
	}
	if (
		(nv(nf, d, n, C),
		d.data &&
			d.processData &&
			"string" != typeof d.data &&
			(d.data = w.param(d.data, d.traditional)),
		c)
	)
		return C;
	for (f in ((l = w.event && d.global) && 0 == w.active++ && w.event.trigger("ajaxStart"),
	(d.type = d.type.toUpperCase()),
	(d.hasContent = !nc.test(d.type)),
	(i = d.url.replace(ns, "")),
	d.hasContent
		? d.data &&
			d.processData &&
			0 === (d.contentType || "").indexOf("application/x-www-form-urlencoded") &&
			(d.data = d.data.replace(no, "+"))
		: ((p = d.url.slice(i.length)),
			d.data &&
				(d.processData || "string" == typeof d.data) &&
				((i += (ne.test(i) ? "&" : "?") + d.data), delete d.data),
			!1 === d.cache &&
				((i = i.replace(na, "$1")), (p = (ne.test(i) ? "&" : "?") + "_=" + t7.guid++ + p)),
			(d.url = i + p)),
	d.ifModified &&
		(w.lastModified[i] && C.setRequestHeader("If-Modified-Since", w.lastModified[i]),
		w.etag[i] && C.setRequestHeader("If-None-Match", w.etag[i])),
	((d.data && d.hasContent && !1 !== d.contentType) || n.contentType) &&
		C.setRequestHeader("Content-Type", d.contentType),
	C.setRequestHeader(
		"Accept",
		d.dataTypes[0] && d.accepts[d.dataTypes[0]]
			? d.accepts[d.dataTypes[0]] + ("*" !== d.dataTypes[0] ? ", " + nd + "; q=0.01" : "")
			: d.accepts["*"],
	),
	d.headers))
		C.setRequestHeader(f, d.headers[f]);
	if (d.beforeSend && (!1 === d.beforeSend.call(h, C, d) || c)) return C.abort();
	if (
		((T = "abort"), y.add(d.complete), C.done(d.success), C.fail(d.error), (r = nv(np, d, n, C)))
	) {
		if (((C.readyState = 1), l && g.trigger("ajaxSend", [C, d]), c)) return C;
		d.async &&
			d.timeout > 0 &&
			(a = e.setTimeout(function () {
				C.abort("timeout");
			}, d.timeout));
		try {
			((c = !1), r.send(x, j));
		} catch (e) {
			if (c) throw e;
			j(-1, e);
		}
	} else j(-1, "No Transport");
	function j(t, n, s, u) {
		var f, p, x, b, T, j, S;
		("object" == typeof t &&
			((n = t.statusText), (s = t.responses), (u = t.headers), (S = t.responseURL), (t = t.status)),
			(j = n),
			!c &&
				((c = !0),
				a && e.clearTimeout(a),
				(r = void 0),
				(o = u || ""),
				(C.readyState = 4 * (t > 0)),
				(f = (t >= 200 && t < 300) || 304 === t),
				s &&
					(b = (function (e, t, n) {
						for (var r, i, o, s, a = e.contents, u = e.dataTypes; u.length && "*" === u[0];)
							(u.shift(), void 0 === r && (r = e.mimeType || t.getResponseHeader("Content-Type")));
						if (r) {
							for (i in a)
								if (a[i] && a[i].test(r)) {
									u.unshift(i);
									break;
								}
						}
						if (u[0] in n) o = u[0];
						else {
							for (i in n) {
								if (!u[0] || e.converters[i + " " + u[0]]) {
									o = i;
									break;
								}
								s || (s = i);
							}
							o = o || s;
						}
						if (o) return (o !== u[0] && u.unshift(o), n[o]);
					})(d, C, s)),
				!f &&
					w.inArray("script", d.dataTypes) > -1 &&
					0 > w.inArray("json", d.dataTypes) &&
					(d.converters["text script"] = function () {}),
				(b = (function (e, t, n, r) {
					var i,
						o,
						s,
						a,
						u,
						c = {},
						l = e.dataTypes.slice();
					if (l[1]) for (s in e.converters) c[s.toLowerCase()] = e.converters[s];
					for (o = l.shift(); o;)
						if (
							(e.responseFields[o] && (n[e.responseFields[o]] = t),
							!u && r && e.dataFilter && (t = e.dataFilter(t, e.dataType)),
							(u = o),
							(o = l.shift()))
						) {
							if ("*" === o) o = u;
							else if ("*" !== u && u !== o) {
								if (!(s = c[u + " " + o] || c["* " + o])) {
									for (i in c)
										if ((a = i.split(" "))[1] === o && (s = c[u + " " + a[0]] || c["* " + a[0]])) {
											!0 === s ? (s = c[i]) : !0 !== c[i] && ((o = a[0]), l.unshift(a[1]));
											break;
										}
								}
								if (!0 !== s)
									if (s && e.throws) t = s(t);
									else
										try {
											t = s(t);
										} catch (e) {
											return {
												state: "parsererror",
												error: s ? e : "No conversion from " + u + " to " + o,
											};
										}
							}
						}
					return { state: "success", data: t };
				})(d, b, C, f)),
				f
					? (d.ifModified &&
							((T = C.getResponseHeader("Last-Modified")) && (w.lastModified[i] = T),
							(T = C.getResponseHeader("etag")) && (w.etag[i] = T)),
						204 === t || "HEAD" === d.type
							? (j = "nocontent")
							: 304 === t
								? (j = "notmodified")
								: ((j = b.state), (p = b.data), (f = !(x = b.error))))
					: ((x = j), (t || !j) && ((j = "error"), t < 0 && (t = 0))),
				(C.status = t),
				(C.statusText = (n || j) + ""),
				(C.responseURL = S),
				f ? v.resolveWith(h, [p, j, C]) : v.rejectWith(h, [C, j, x]),
				C.statusCode(m),
				(m = void 0),
				l && g.trigger(f ? "ajaxSuccess" : "ajaxError", [C, d, f ? p : x]),
				y.fireWith(h, [C, j]),
				l && (g.trigger("ajaxComplete", [C, d]), --w.active || w.event.trigger("ajaxStop"))));
	}
	return C;
});
/** @line 8412 */
(function (key) {
	var match;
	if (completed2) {
		if (!responseHeaders) {
			responseHeaders = {};
			while ((match = rheaders.exec(responseHeadersString))) {
				responseHeaders[match[1].toLowerCase() + " "] = (
					responseHeaders[match[1].toLowerCase() + " "] || []
				).concat(match[2]);
			}
		}
		match = responseHeaders[key.toLowerCase() + " "];
	}
	return match == null ? null : match.join(", ");
});
/** @line 8412 */
(function (T) {
	var A;
	if (s) {
		if (!f)
			for (f = {}; (A = _r.exec(o));)
				f[A[1].toLowerCase() + " "] = (f[A[1].toLowerCase() + " "] || []).concat(A[2]);
		A = f[T.toLowerCase() + " "];
	}
	return A == null ? null : A.join(", ");
});
/** @line 8412 */
(function (e) {
	var t;
	if (c) {
		if (!s)
			for (s = {}; (t = nu.exec(o));)
				s[t[1].toLowerCase() + " "] = (s[t[1].toLowerCase() + " "] || []).concat(t[2]);
		t = s[e.toLowerCase() + " "];
	}
	return null == t ? null : t.join(", ");
});
/** @line 8440 */
(function (name, value) {
	if (completed2 == null) {
		name = requestHeadersNames[name.toLowerCase()] =
			requestHeadersNames[name.toLowerCase()] || name;
		requestHeaders[name] = value;
	}
	return this;
});
/** @line 8440 */
(function (T, A) {
	return (s == null && ((T = M[T.toLowerCase()] = M[T.toLowerCase()] || T), (w[T] = A)), this);
});
/** @line 8440 */
(function (e, t) {
	return (null == c && (x[(e = b[e.toLowerCase()] = b[e.toLowerCase()] || e)] = t), this);
});
/** @line 8458 */
(function (map) {
	var code;
	if (map) {
		if (completed2) {
			jqXHR.always(map[jqXHR.status]);
		} else {
			for (code in map) {
				statusCode[code] = [statusCode[code], map[code]];
			}
		}
	}
	return this;
});
/** @line 8458 */
(function (T) {
	var A;
	if (T)
		if (s) m.always(T[m.status]);
		else for (A in T) j[A] = [j[A], T[A]];
	return this;
});
/** @line 8675 */
(function done2(status, nativeStatusText, responses, headers) {
	var isSuccess, success, error, response, modified, statusText, responseURL;
	if (typeof status === "object") {
		nativeStatusText = status.statusText;
		responses = status.responses;
		headers = status.headers;
		responseURL = status.responseURL;
		status = status.status;
	}
	statusText = nativeStatusText;
	if (completed2) {
		return;
	}
	completed2 = true;
	if (timeoutTimer) {
		window2.clearTimeout(timeoutTimer);
	}
	transport = void 0;
	responseHeadersString = headers || "";
	jqXHR.readyState = status > 0 ? 4 : 0;
	isSuccess = (status >= 200 && status < 300) || status === 304;
	if (responses) {
		response = ajaxHandleResponses(s, jqXHR, responses);
	}
	if (
		!isSuccess &&
		jQuery2.inArray("script", s.dataTypes) > -1 &&
		jQuery2.inArray("json", s.dataTypes) < 0
	) {
		s.converters["text script"] = function () {};
	}
	response = ajaxConvert(s, response, jqXHR, isSuccess);
	if (isSuccess) {
		if (s.ifModified) {
			modified = jqXHR.getResponseHeader("Last-Modified");
			if (modified) {
				jQuery2.lastModified[cacheURL] = modified;
			}
			modified = jqXHR.getResponseHeader("etag");
			if (modified) {
				jQuery2.etag[cacheURL] = modified;
			}
		}
		if (status === 204 || s.type === "HEAD") {
			statusText = "nocontent";
		} else if (status === 304) {
			statusText = "notmodified";
		} else {
			statusText = response.state;
			success = response.data;
			error = response.error;
			isSuccess = !error;
		}
	} else {
		error = statusText;
		if (status || !statusText) {
			statusText = "error";
			if (status < 0) {
				status = 0;
			}
		}
	}
	jqXHR.status = status;
	jqXHR.statusText = (nativeStatusText || statusText) + "";
	jqXHR.responseURL = responseURL;
	if (isSuccess) {
		deferred.resolveWith(callbackContext, [success, statusText, jqXHR]);
	} else {
		deferred.rejectWith(callbackContext, [jqXHR, statusText, error]);
	}
	jqXHR.statusCode(statusCode);
	statusCode = void 0;
	if (fireGlobals) {
		globalEventContext.trigger(isSuccess ? "ajaxSuccess" : "ajaxError", [
			jqXHR,
			s,
			isSuccess ? success : error,
		]);
	}
	completeDeferred.fireWith(callbackContext, [jqXHR, statusText]);
	if (fireGlobals) {
		globalEventContext.trigger("ajaxComplete", [jqXHR, s]);
		if (!--jQuery2.active) {
			jQuery2.event.trigger("ajaxStop");
		}
	}
});
/** @line 8675 */
(function Ye(T, A, bt, jn) {
	var J, Tt, Ae, he, ge, I, Dn;
	(typeof T == "object" &&
		((A = T.statusText),
		(bt = T.responses),
		(jn = T.headers),
		(Dn = T.responseURL),
		(T = T.status)),
		(I = A),
		!s &&
			((s = !0),
			u && b.clearTimeout(u),
			(n = void 0),
			(o = jn || ""),
			(m.readyState = T > 0 ? 4 : 0),
			(J = (T >= 200 && T < 300) || T === 304),
			bt && (he = Ur(l, m, bt)),
			!J &&
				i.inArray("script", l.dataTypes) > -1 &&
				i.inArray("json", l.dataTypes) < 0 &&
				(l.converters["text script"] = function () {}),
			(he = Br(l, he, m, J)),
			J
				? (l.ifModified &&
						((ge = m.getResponseHeader("Last-Modified")),
						ge && (i.lastModified[r] = ge),
						(ge = m.getResponseHeader("etag")),
						ge && (i.etag[r] = ge)),
					T === 204 || l.type === "HEAD"
						? (I = "nocontent")
						: T === 304
							? (I = "notmodified")
							: ((I = he.state), (Tt = he.data), (Ae = he.error), (J = !Ae)))
				: ((Ae = I), (T || !I) && ((I = "error"), T < 0 && (T = 0))),
			(m.status = T),
			(m.statusText = (A || I) + ""),
			(m.responseURL = Dn),
			J ? y.resolveWith(h, [Tt, I, m]) : y.rejectWith(h, [m, I, Ae]),
			m.statusCode(j),
			(j = void 0),
			c && g.trigger(J ? "ajaxSuccess" : "ajaxError", [m, l, J ? Tt : Ae]),
			v.fireWith(h, [m, I]),
			c && (g.trigger("ajaxComplete", [m, l]), --i.active || i.event.trigger("ajaxStop"))));
});
/** @line 8675 */
(function j(t, n, s, u) {
	var f, p, x, b, T, j, S;
	("object" == typeof t &&
		((n = t.statusText), (s = t.responses), (u = t.headers), (S = t.responseURL), (t = t.status)),
		(j = n),
		!c &&
			((c = !0),
			a && e.clearTimeout(a),
			(r = void 0),
			(o = u || ""),
			(C.readyState = 4 * (t > 0)),
			(f = (t >= 200 && t < 300) || 304 === t),
			s &&
				(b = (function (e, t, n) {
					for (var r, i, o, s, a = e.contents, u = e.dataTypes; u.length && "*" === u[0];)
						(u.shift(), void 0 === r && (r = e.mimeType || t.getResponseHeader("Content-Type")));
					if (r) {
						for (i in a)
							if (a[i] && a[i].test(r)) {
								u.unshift(i);
								break;
							}
					}
					if (u[0] in n) o = u[0];
					else {
						for (i in n) {
							if (!u[0] || e.converters[i + " " + u[0]]) {
								o = i;
								break;
							}
							s || (s = i);
						}
						o = o || s;
					}
					if (o) return (o !== u[0] && u.unshift(o), n[o]);
				})(d, C, s)),
			!f &&
				w.inArray("script", d.dataTypes) > -1 &&
				0 > w.inArray("json", d.dataTypes) &&
				(d.converters["text script"] = function () {}),
			(b = (function (e, t, n, r) {
				var i,
					o,
					s,
					a,
					u,
					c = {},
					l = e.dataTypes.slice();
				if (l[1]) for (s in e.converters) c[s.toLowerCase()] = e.converters[s];
				for (o = l.shift(); o;)
					if (
						(e.responseFields[o] && (n[e.responseFields[o]] = t),
						!u && r && e.dataFilter && (t = e.dataFilter(t, e.dataType)),
						(u = o),
						(o = l.shift()))
					) {
						if ("*" === o) o = u;
						else if ("*" !== u && u !== o) {
							if (!(s = c[u + " " + o] || c["* " + o])) {
								for (i in c)
									if ((a = i.split(" "))[1] === o && (s = c[u + " " + a[0]] || c["* " + a[0]])) {
										!0 === s ? (s = c[i]) : !0 !== c[i] && ((o = a[0]), l.unshift(a[1]));
										break;
									}
							}
							if (!0 !== s)
								if (s && e.throws) t = s(t);
								else
									try {
										t = s(t);
									} catch (e) {
										return {
											state: "parsererror",
											error: s ? e : "No conversion from " + u + " to " + o,
										};
									}
						}
					}
				return { state: "success", data: t };
			})(d, b, C, f)),
			f
				? (d.ifModified &&
						((T = C.getResponseHeader("Last-Modified")) && (w.lastModified[i] = T),
						(T = C.getResponseHeader("etag")) && (w.etag[i] = T)),
					204 === t || "HEAD" === d.type
						? (j = "nocontent")
						: 304 === t
							? (j = "notmodified")
							: ((j = b.state), (p = b.data), (f = !(x = b.error))))
				: ((x = j), (t || !j) && ((j = "error"), t < 0 && (t = 0))),
			(C.status = t),
			(C.statusText = (n || j) + ""),
			(C.responseURL = S),
			f ? v.resolveWith(h, [p, j, C]) : v.rejectWith(h, [C, j, x]),
			C.statusCode(m),
			(m = void 0),
			l && g.trigger(f ? "ajaxSuccess" : "ajaxError", [C, d, f ? p : x]),
			y.fireWith(h, [C, j]),
			l && (g.trigger("ajaxComplete", [C, d]), --w.active || w.event.trigger("ajaxStop"))));
});
/** @line 8820 */
(function (_i, method) {
	jQuery2[method] = function (url, data, callback, type) {
		if (typeof data === "function" || data === null) {
			type = type || callback;
			callback = data;
			data = void 0;
		}
		return jQuery2.ajax(
			jQuery2.extend(
				{
					url,
					type: method,
					dataType: type,
					data,
					success: callback,
				},
				jQuery2.isPlainObject(url) && url,
			),
		);
	};
});
/** @line 8820 */
(function (e, t) {
	i[t] = function (n, r, o, f) {
		return (
			(typeof r == "function" || r === null) && ((f = f || o), (o = r), (r = void 0)),
			i.ajax(
				i.extend({ url: n, type: t, dataType: f, data: r, success: o }, i.isPlainObject(n) && n),
			)
		);
	};
});
/** @line 8820 */
(function (e, t) {
	w[t] = function (e, n, r, i) {
		return (
			("function" == typeof n || null === n) && ((i = i || r), (r = n), (n = void 0)),
			w.ajax(
				w.extend({ url: e, type: t, dataType: i, data: n, success: r }, w.isPlainObject(e) && e),
			)
		);
	};
});
/** @line 8821 */
(function (url, data, callback, type) {
	if (typeof data === "function" || data === null) {
		type = type || callback;
		callback = data;
		data = void 0;
	}
	return jQuery2.ajax(
		jQuery2.extend(
			{
				url,
				type: method,
				dataType: type,
				data,
				success: callback,
			},
			jQuery2.isPlainObject(url) && url,
		),
	);
});
/** @line 8821 */
(function (n, r, o, f) {
	return (
		(typeof r == "function" || r === null) && ((f = f || o), (o = r), (r = void 0)),
		i.ajax(i.extend({ url: n, type: t, dataType: f, data: r, success: o }, i.isPlainObject(n) && n))
	);
});
/** @line 8821 */
(function (e, n, r, i) {
	return (
		("function" == typeof n || null === n) && ((i = i || r), (r = n), (n = void 0)),
		w.ajax(w.extend({ url: e, type: t, dataType: i, data: n, success: r }, w.isPlainObject(e) && e))
	);
});
/** @line 8842 */
(function (s) {
	var i2;
	for (i2 in s.headers) {
		if (i2.toLowerCase() === "content-type") {
			s.contentType = s.headers[i2] || "";
		}
	}
});
/** @line 8842 */
(function (e) {
	var t;
	for (t in e.headers) t.toLowerCase() === "content-type" && (e.contentType = e.headers[t] || "");
});
/** @line 8842 */
(function (e) {
	var t;
	for (t in e.headers) "content-type" === t.toLowerCase() && (e.contentType = e.headers[t] || "");
});
/** @line 8851 */
(function (url, options, doc) {
	return jQuery2.ajax({
		url,
		// Make this explicit, since user can override this through ajaxSetup (trac-11264)
		type: "GET",
		dataType: "script",
		cache: true,
		async: false,
		global: false,
		scriptAttrs: options.crossOrigin ? { crossOrigin: options.crossOrigin } : void 0,
		// Only evaluate the response if it is successful (gh-4126)
		// dataFilter is not invoked for failure responses, so using it instead
		// of the default converter is kludgy but it works.
		converters: {
			"text script": function () {},
		},
		dataFilter: function (response) {
			jQuery2.globalEval(response, options, doc);
		},
	});
});
/** @line 8851 */
(function (e, t, n) {
	return i.ajax({
		url: e,
		type: "GET",
		dataType: "script",
		cache: !0,
		async: !1,
		global: !1,
		scriptAttrs: t.crossOrigin ? { crossOrigin: t.crossOrigin } : void 0,
		converters: { "text script": function () {} },
		dataFilter: function (r) {
			i.globalEval(r, t, n);
		},
	});
});
/** @line 8876 */
(function (html) {
	var wrap;
	if (this[0]) {
		if (typeof html === "function") {
			html = html.call(this[0]);
		}
		wrap = jQuery2(html, this[0].ownerDocument).eq(0).clone(true);
		if (this[0].parentNode) {
			wrap.insertBefore(this[0]);
		}
		wrap
			.map(function () {
				var elem = this;
				while (elem.firstElementChild) {
					elem = elem.firstElementChild;
				}
				return elem;
			})
			.append(this);
	}
	return this;
});
/** @line 8876 */
(function (e) {
	var t;
	return (
		this[0] &&
			(typeof e == "function" && (e = e.call(this[0])),
			(t = i(e, this[0].ownerDocument).eq(0).clone(!0)),
			this[0].parentNode && t.insertBefore(this[0]),
			t
				.map(function () {
					for (var n = this; n.firstElementChild;) n = n.firstElementChild;
					return n;
				})
				.append(this)),
		this
	);
});
/** @line 8876 */
(function (e) {
	var t;
	return (
		this[0] &&
			("function" == typeof e && (e = e.call(this[0])),
			(t = w(e, this[0].ownerDocument).eq(0).clone(!0)),
			this[0].parentNode && t.insertBefore(this[0]),
			t
				.map(function () {
					for (var e = this; e.firstElementChild;) e = e.firstElementChild;
					return e;
				})
				.append(this)),
		this
	);
});
/** @line 8905 */
(function (html) {
	if (typeof html === "function") {
		return this.each(function (i2) {
			jQuery2(this).wrapInner(html.call(this, i2));
		});
	}
	return this.each(function () {
		var self = jQuery2(this),
			contents = self.contents();
		if (contents.length) {
			contents.wrapAll(html);
		} else {
			self.append(html);
		}
	});
});
/** @line 8905 */
(function (e) {
	return typeof e == "function"
		? this.each(function (t) {
				i(this).wrapInner(e.call(this, t));
			})
		: this.each(function () {
				var t = i(this),
					n = t.contents();
				n.length ? n.wrapAll(e) : t.append(e);
			});
});
/** @line 8905 */
(function (e) {
	return "function" == typeof e
		? this.each(function (t) {
				w(this).wrapInner(e.call(this, t));
			})
		: this.each(function () {
				var t = w(this),
					n = t.contents();
				n.length ? n.wrapAll(e) : t.append(e);
			});
});
/** @line 8912 */
(function () {
	var self = jQuery2(this),
		contents = self.contents();
	if (contents.length) {
		contents.wrapAll(html);
	} else {
		self.append(html);
	}
});
/** @line 8912 */
(function () {
	var t = i(this),
		n = t.contents();
	n.length ? n.wrapAll(e) : t.append(e);
});
/** @line 8925 */
(function (html) {
	var htmlIsFunction = typeof html === "function";
	return this.each(function (i2) {
		jQuery2(this).wrapAll(htmlIsFunction ? html.call(this, i2) : html);
	});
});
/** @line 8925 */
(function (e) {
	var t = typeof e == "function";
	return this.each(function (n) {
		i(this).wrapAll(t ? e.call(this, n) : e);
	});
});
/** @line 8925 */
(function (e) {
	var t = "function" == typeof e;
	return this.each(function (n) {
		w(this).wrapAll(t ? e.call(this, n) : e);
	});
});
/** @line 8958 */
(function (options) {
	var callback;
	return {
		send: function (headers, complete) {
			var i2,
				xhr = options.xhr();
			xhr.open(options.type, options.url, options.async, options.username, options.password);
			if (options.xhrFields) {
				for (i2 in options.xhrFields) {
					xhr[i2] = options.xhrFields[i2];
				}
			}
			if (options.mimeType && xhr.overrideMimeType) {
				xhr.overrideMimeType(options.mimeType);
			}
			if (!options.crossDomain && !headers["X-Requested-With"]) {
				headers["X-Requested-With"] = "XMLHttpRequest";
			}
			for (i2 in headers) {
				xhr.setRequestHeader(i2, headers[i2]);
			}
			callback = function (type) {
				return function () {
					if (callback) {
						callback = xhr.onload = xhr.onerror = xhr.onabort = xhr.ontimeout = null;
						if (type === "abort") {
							xhr.abort();
						} else if (type === "error") {
							complete({
								// File: protocol always yields status 0; see trac-8605, trac-14207
								status: xhr.status,
								statusText: xhr.statusText,
								responseURL: xhr.responseURL,
							});
						} else {
							complete({
								status: xhrSuccessStatus[xhr.status] || xhr.status,
								statusText: xhr.statusText,
								// For XHR2 non-text, let the caller handle it (gh-2498)
								responses:
									(xhr.responseType || "text") === "text"
										? { text: xhr.responseText }
										: { binary: xhr.response },
								headers: xhr.getAllResponseHeaders(),
								responseURL: xhr.responseURL,
							});
						}
					}
				};
			};
			xhr.onload = callback();
			xhr.onabort = xhr.onerror = xhr.ontimeout = callback("error");
			callback = callback("abort");
			try {
				xhr.send((options.hasContent && options.data) || null);
			} catch (e) {
				if (callback) {
					throw e;
				}
			}
		},
		abort: function () {
			if (callback) {
				callback();
			}
		},
	};
});
/** @line 8958 */
(function (e) {
	var t;
	return {
		send: function (n, r) {
			var o,
				f = e.xhr();
			if ((f.open(e.type, e.url, e.async, e.username, e.password), e.xhrFields))
				for (o in e.xhrFields) f[o] = e.xhrFields[o];
			(e.mimeType && f.overrideMimeType && f.overrideMimeType(e.mimeType),
				!e.crossDomain && !n["X-Requested-With"] && (n["X-Requested-With"] = "XMLHttpRequest"));
			for (o in n) f.setRequestHeader(o, n[o]);
			((t = function (u) {
				return function () {
					t &&
						((t = f.onload = f.onerror = f.onabort = f.ontimeout = null),
						u === "abort"
							? f.abort()
							: r(
									u === "error"
										? { status: f.status, statusText: f.statusText, responseURL: f.responseURL }
										: {
												status: Xr[f.status] || f.status,
												statusText: f.statusText,
												responses:
													(f.responseType || "text") === "text"
														? { text: f.responseText }
														: { binary: f.response },
												headers: f.getAllResponseHeaders(),
												responseURL: f.responseURL,
											},
								));
				};
			}),
				(f.onload = t()),
				(f.onabort = f.onerror = f.ontimeout = t("error")),
				(t = t("abort")));
			try {
				f.send((e.hasContent && e.data) || null);
			} catch (u) {
				if (t) throw u;
			}
		},
		abort: function () {
			t && t();
		},
	};
});
/** @line 8958 */
(function (e) {
	var t;
	return {
		send: function (n, r) {
			var i,
				o = e.xhr();
			if ((o.open(e.type, e.url, e.async, e.username, e.password), e.xhrFields))
				for (i in e.xhrFields) o[i] = e.xhrFields[i];
			for (i in (e.mimeType && o.overrideMimeType && o.overrideMimeType(e.mimeType),
			e.crossDomain || n["X-Requested-With"] || (n["X-Requested-With"] = "XMLHttpRequest"),
			n))
				o.setRequestHeader(i, n[i]);
			((t = function (e) {
				return function () {
					t &&
						((t = o.onload = o.onerror = o.onabort = o.ontimeout = null),
						"abort" === e
							? o.abort()
							: "error" === e
								? r({ status: o.status, statusText: o.statusText, responseURL: o.responseURL })
								: r({
										status: nm[o.status] || o.status,
										statusText: o.statusText,
										responses:
											"text" === (o.responseType || "text")
												? { text: o.responseText }
												: { binary: o.response },
										headers: o.getAllResponseHeaders(),
										responseURL: o.responseURL,
									}));
				};
			}),
				(o.onload = t()),
				(o.onabort = o.onerror = o.ontimeout = t("error")),
				(t = t("abort")));
			try {
				o.send((e.hasContent && e.data) || null);
			} catch (e) {
				if (t) throw e;
			}
		},
		abort: function () {
			t && t();
		},
	};
});
/** @line 8962 */
(function (headers, complete) {
	var i2,
		xhr = options.xhr();
	xhr.open(options.type, options.url, options.async, options.username, options.password);
	if (options.xhrFields) {
		for (i2 in options.xhrFields) {
			xhr[i2] = options.xhrFields[i2];
		}
	}
	if (options.mimeType && xhr.overrideMimeType) {
		xhr.overrideMimeType(options.mimeType);
	}
	if (!options.crossDomain && !headers["X-Requested-With"]) {
		headers["X-Requested-With"] = "XMLHttpRequest";
	}
	for (i2 in headers) {
		xhr.setRequestHeader(i2, headers[i2]);
	}
	callback = function (type) {
		return function () {
			if (callback) {
				callback = xhr.onload = xhr.onerror = xhr.onabort = xhr.ontimeout = null;
				if (type === "abort") {
					xhr.abort();
				} else if (type === "error") {
					complete({
						// File: protocol always yields status 0; see trac-8605, trac-14207
						status: xhr.status,
						statusText: xhr.statusText,
						responseURL: xhr.responseURL,
					});
				} else {
					complete({
						status: xhrSuccessStatus[xhr.status] || xhr.status,
						statusText: xhr.statusText,
						// For XHR2 non-text, let the caller handle it (gh-2498)
						responses:
							(xhr.responseType || "text") === "text"
								? { text: xhr.responseText }
								: { binary: xhr.response },
						headers: xhr.getAllResponseHeaders(),
						responseURL: xhr.responseURL,
					});
				}
			}
		};
	};
	xhr.onload = callback();
	xhr.onabort = xhr.onerror = xhr.ontimeout = callback("error");
	callback = callback("abort");
	try {
		xhr.send((options.hasContent && options.data) || null);
	} catch (e) {
		if (callback) {
			throw e;
		}
	}
});
/** @line 8962 */
(function (n, r) {
	var o,
		f = e.xhr();
	if ((f.open(e.type, e.url, e.async, e.username, e.password), e.xhrFields))
		for (o in e.xhrFields) f[o] = e.xhrFields[o];
	(e.mimeType && f.overrideMimeType && f.overrideMimeType(e.mimeType),
		!e.crossDomain && !n["X-Requested-With"] && (n["X-Requested-With"] = "XMLHttpRequest"));
	for (o in n) f.setRequestHeader(o, n[o]);
	((t = function (u) {
		return function () {
			t &&
				((t = f.onload = f.onerror = f.onabort = f.ontimeout = null),
				u === "abort"
					? f.abort()
					: r(
							u === "error"
								? { status: f.status, statusText: f.statusText, responseURL: f.responseURL }
								: {
										status: Xr[f.status] || f.status,
										statusText: f.statusText,
										responses:
											(f.responseType || "text") === "text"
												? { text: f.responseText }
												: { binary: f.response },
										headers: f.getAllResponseHeaders(),
										responseURL: f.responseURL,
									},
						));
		};
	}),
		(f.onload = t()),
		(f.onabort = f.onerror = f.ontimeout = t("error")),
		(t = t("abort")));
	try {
		f.send((e.hasContent && e.data) || null);
	} catch (u) {
		if (t) throw u;
	}
});
/** @line 8962 */
(function (n, r) {
	var i,
		o = e.xhr();
	if ((o.open(e.type, e.url, e.async, e.username, e.password), e.xhrFields))
		for (i in e.xhrFields) o[i] = e.xhrFields[i];
	for (i in (e.mimeType && o.overrideMimeType && o.overrideMimeType(e.mimeType),
	e.crossDomain || n["X-Requested-With"] || (n["X-Requested-With"] = "XMLHttpRequest"),
	n))
		o.setRequestHeader(i, n[i]);
	((t = function (e) {
		return function () {
			t &&
				((t = o.onload = o.onerror = o.onabort = o.ontimeout = null),
				"abort" === e
					? o.abort()
					: "error" === e
						? r({ status: o.status, statusText: o.statusText, responseURL: o.responseURL })
						: r({
								status: nm[o.status] || o.status,
								statusText: o.statusText,
								responses:
									"text" === (o.responseType || "text")
										? { text: o.responseText }
										: { binary: o.response },
								headers: o.getAllResponseHeaders(),
								responseURL: o.responseURL,
							}));
		};
	}),
		(o.onload = t()),
		(o.onabort = o.onerror = o.ontimeout = t("error")),
		(t = t("abort")));
	try {
		o.send((e.hasContent && e.data) || null);
	} catch (e) {
		if (t) throw e;
	}
});
/** @line 9001 */
(function (type) {
	return function () {
		if (callback) {
			callback = xhr.onload = xhr.onerror = xhr.onabort = xhr.ontimeout = null;
			if (type === "abort") {
				xhr.abort();
			} else if (type === "error") {
				complete({
					// File: protocol always yields status 0; see trac-8605, trac-14207
					status: xhr.status,
					statusText: xhr.statusText,
					responseURL: xhr.responseURL,
				});
			} else {
				complete({
					status: xhrSuccessStatus[xhr.status] || xhr.status,
					statusText: xhr.statusText,
					// For XHR2 non-text, let the caller handle it (gh-2498)
					responses:
						(xhr.responseType || "text") === "text"
							? { text: xhr.responseText }
							: { binary: xhr.response },
					headers: xhr.getAllResponseHeaders(),
					responseURL: xhr.responseURL,
				});
			}
		}
	};
});
/** @line 9001 */
(function (u) {
	return function () {
		t &&
			((t = f.onload = f.onerror = f.onabort = f.ontimeout = null),
			u === "abort"
				? f.abort()
				: r(
						u === "error"
							? { status: f.status, statusText: f.statusText, responseURL: f.responseURL }
							: {
									status: Xr[f.status] || f.status,
									statusText: f.statusText,
									responses:
										(f.responseType || "text") === "text"
											? { text: f.responseText }
											: { binary: f.response },
									headers: f.getAllResponseHeaders(),
									responseURL: f.responseURL,
								},
					));
	};
});
/** @line 9001 */
(function (e) {
	return function () {
		t &&
			((t = o.onload = o.onerror = o.onabort = o.ontimeout = null),
			"abort" === e
				? o.abort()
				: "error" === e
					? r({ status: o.status, statusText: o.statusText, responseURL: o.responseURL })
					: r({
							status: nm[o.status] || o.status,
							statusText: o.statusText,
							responses:
								"text" === (o.responseType || "text")
									? { text: o.responseText }
									: { binary: o.response },
							headers: o.getAllResponseHeaders(),
							responseURL: o.responseURL,
						}));
	};
});
/** @line 9002 */
(function () {
	if (callback) {
		callback = xhr.onload = xhr.onerror = xhr.onabort = xhr.ontimeout = null;
		if (type === "abort") {
			xhr.abort();
		} else if (type === "error") {
			complete({
				// File: protocol always yields status 0; see trac-8605, trac-14207
				status: xhr.status,
				statusText: xhr.statusText,
				responseURL: xhr.responseURL,
			});
		} else {
			complete({
				status: xhrSuccessStatus[xhr.status] || xhr.status,
				statusText: xhr.statusText,
				// For XHR2 non-text, let the caller handle it (gh-2498)
				responses:
					(xhr.responseType || "text") === "text"
						? { text: xhr.responseText }
						: { binary: xhr.response },
				headers: xhr.getAllResponseHeaders(),
				responseURL: xhr.responseURL,
			});
		}
	}
});
/** @line 9002 */
(function () {
	t &&
		((t = f.onload = f.onerror = f.onabort = f.ontimeout = null),
		u === "abort"
			? f.abort()
			: r(
					u === "error"
						? { status: f.status, statusText: f.statusText, responseURL: f.responseURL }
						: {
								status: Xr[f.status] || f.status,
								statusText: f.statusText,
								responses:
									(f.responseType || "text") === "text"
										? { text: f.responseText }
										: { binary: f.response },
								headers: f.getAllResponseHeaders(),
								responseURL: f.responseURL,
							},
				));
});
/** @line 9002 */
(function () {
	t &&
		((t = o.onload = o.onerror = o.onabort = o.ontimeout = null),
		"abort" === e
			? o.abort()
			: "error" === e
				? r({ status: o.status, statusText: o.statusText, responseURL: o.responseURL })
				: r({
						status: nm[o.status] || o.status,
						statusText: o.statusText,
						responses:
							"text" === (o.responseType || "text")
								? { text: o.responseText }
								: { binary: o.response },
						headers: o.getAllResponseHeaders(),
						responseURL: o.responseURL,
					}));
});
/** @line 9115 */
(function (s) {
	if (canUseScriptTag(s)) {
		var script, callback;
		return {
			send: function (_, complete) {
				script = jQuery2("<script>")
					.attr(s.scriptAttrs || {})
					.prop({ charset: s.scriptCharset, src: s.url })
					.on(
						"load error",
						(callback = function (evt) {
							script.remove();
							callback = null;
							if (evt) {
								complete(evt.type === "error" ? 404 : 200, evt.type);
							}
						}),
					);
				document$1.head.appendChild(script[0]);
			},
			abort: function () {
				if (callback) {
					callback();
				}
			},
		};
	}
});
/** @line 9115 */
(function (e) {
	if (Sn(e)) {
		var t, n;
		return {
			send: function (r, o) {
				((t = i("<script>")
					.attr(e.scriptAttrs || {})
					.prop({ charset: e.scriptCharset, src: e.url })
					.on(
						"load error",
						(n = function (f) {
							(t.remove(), (n = null), f && o(f.type === "error" ? 404 : 200, f.type));
						}),
					)),
					D.head.appendChild(t[0]));
			},
			abort: function () {
				n && n();
			},
		};
	}
});
/** @line 9115 */
(function (e) {
	if (nx(e)) {
		var t, n;
		return {
			send: function (r, i) {
				((t = w("<script>")
					.attr(e.scriptAttrs || {})
					.prop({ charset: e.scriptCharset, src: e.url })
					.on(
						"load error",
						(n = function (e) {
							(t.remove(), (n = null), e && i("error" === e.type ? 404 : 200, e.type));
						}),
					)),
					y.head.appendChild(t[0]));
			},
			abort: function () {
				n && n();
			},
		};
	}
});
/** @line 9119 */
(function (_, complete) {
	script = jQuery2("<script>")
		.attr(s.scriptAttrs || {})
		.prop({ charset: s.scriptCharset, src: s.url })
		.on(
			"load error",
			(callback = function (evt) {
				script.remove();
				callback = null;
				if (evt) {
					complete(evt.type === "error" ? 404 : 200, evt.type);
				}
			}),
		);
	document$1.head.appendChild(script[0]);
});
/** @line 9119 */
(function (r, o) {
	((t = i("<script>")
		.attr(e.scriptAttrs || {})
		.prop({ charset: e.scriptCharset, src: e.url })
		.on(
			"load error",
			(n = function (f) {
				(t.remove(), (n = null), f && o(f.type === "error" ? 404 : 200, f.type));
			}),
		)),
		D.head.appendChild(t[0]));
});
/** @line 9119 */
(function (r, i) {
	((t = w("<script>")
		.attr(e.scriptAttrs || {})
		.prop({ charset: e.scriptCharset, src: e.url })
		.on(
			"load error",
			(n = function (e) {
				(t.remove(), (n = null), e && i("error" === e.type ? 404 : 200, e.type));
			}),
		)),
		y.head.appendChild(t[0]));
});
/** @line 9123 */
(function (evt) {
	script.remove();
	callback = null;
	if (evt) {
		complete(evt.type === "error" ? 404 : 200, evt.type);
	}
});
/** @line 9149 */
(function () {
	var callback = oldCallbacks.pop() || jQuery2.expando + "_" + nonce.guid++;
	this[callback] = true;
	return callback;
});
/** @line 9149 */
(function () {
	var e = wn.pop() || i.expando + "_" + vn.guid++;
	return ((this[e] = !0), e);
});
/** @line 9157 */
(function (s, originalSettings, jqXHR) {
	var callbackName,
		overwritten,
		responseContainer,
		jsonProp =
			s.jsonp !== false &&
			(rjsonp.test(s.url)
				? "url"
				: typeof s.data === "string" &&
					(s.contentType || "").indexOf("application/x-www-form-urlencoded") === 0 &&
					rjsonp.test(s.data) &&
					"data");
	callbackName = s.jsonpCallback =
		typeof s.jsonpCallback === "function" ? s.jsonpCallback() : s.jsonpCallback;
	if (jsonProp) {
		s[jsonProp] = s[jsonProp].replace(rjsonp, "$1" + callbackName);
	} else if (s.jsonp !== false) {
		s.url += (rquery.test(s.url) ? "&" : "?") + s.jsonp + "=" + callbackName;
	}
	s.converters["script json"] = function () {
		if (!responseContainer) {
			jQuery2.error(callbackName + " was not called");
		}
		return responseContainer[0];
	};
	s.dataTypes[0] = "json";
	overwritten = window2[callbackName];
	window2[callbackName] = function () {
		responseContainer = arguments;
	};
	jqXHR.always(function () {
		if (overwritten === void 0) {
			jQuery2(window2).removeProp(callbackName);
		} else {
			window2[callbackName] = overwritten;
		}
		if (s[callbackName]) {
			s.jsonpCallback = originalSettings.jsonpCallback;
			oldCallbacks.push(callbackName);
		}
		if (responseContainer && typeof overwritten === "function") {
			overwritten(responseContainer[0]);
		}
		responseContainer = overwritten = void 0;
	});
	return "script";
});
/** @line 9157 */
(function (e, t, n) {
	var r,
		o,
		f,
		u =
			e.jsonp !== !1 &&
			(xt.test(e.url)
				? "url"
				: typeof e.data == "string" &&
					(e.contentType || "").indexOf("application/x-www-form-urlencoded") === 0 &&
					xt.test(e.data) &&
					"data");
	return (
		(r = e.jsonpCallback =
			typeof e.jsonpCallback == "function" ? e.jsonpCallback() : e.jsonpCallback),
		u
			? (e[u] = e[u].replace(xt, "$1" + r))
			: e.jsonp !== !1 && (e.url += (dt.test(e.url) ? "&" : "?") + e.jsonp + "=" + r),
		(e.converters["script json"] = function () {
			return (f || i.error(r + " was not called"), f[0]);
		}),
		(e.dataTypes[0] = "json"),
		(o = b[r]),
		(b[r] = function () {
			f = arguments;
		}),
		n.always(function () {
			(o === void 0 ? i(b).removeProp(r) : (b[r] = o),
				e[r] && ((e.jsonpCallback = t.jsonpCallback), wn.push(r)),
				f && typeof o == "function" && o(f[0]),
				(f = o = void 0));
		}),
		"script"
	);
});
/** @line 9157 */
(function (t, n, r) {
	var i,
		o,
		s,
		a =
			!1 !== t.jsonp &&
			(nT.test(t.url)
				? "url"
				: "string" == typeof t.data &&
					0 === (t.contentType || "").indexOf("application/x-www-form-urlencoded") &&
					nT.test(t.data) &&
					"data");
	return (
		(i = t.jsonpCallback =
			"function" == typeof t.jsonpCallback ? t.jsonpCallback() : t.jsonpCallback),
		a
			? (t[a] = t[a].replace(nT, "$1" + i))
			: !1 !== t.jsonp && (t.url += (ne.test(t.url) ? "&" : "?") + t.jsonp + "=" + i),
		(t.converters["script json"] = function () {
			return (s || w.error(i + " was not called"), s[0]);
		}),
		(t.dataTypes[0] = "json"),
		(o = e[i]),
		(e[i] = function () {
			s = arguments;
		}),
		r.always(function () {
			(void 0 === o ? w(e).removeProp(i) : (e[i] = o),
				t[i] && ((t.jsonpCallback = n.jsonpCallback), nb.push(i)),
				s && "function" == typeof o && o(s[0]),
				(s = o = void 0));
		}),
		"script"
	);
});
/** @line 9198 */
(function () {
	if (overwritten === void 0) {
		jQuery2(window2).removeProp(callbackName);
	} else {
		window2[callbackName] = overwritten;
	}
	if (s[callbackName]) {
		s.jsonpCallback = originalSettings.jsonpCallback;
		oldCallbacks.push(callbackName);
	}
	if (responseContainer && typeof overwritten === "function") {
		overwritten(responseContainer[0]);
	}
	responseContainer = overwritten = void 0;
});
/** @line 9198 */
(function () {
	(o === void 0 ? i(b).removeProp(r) : (b[r] = o),
		e[r] && ((e.jsonpCallback = t.jsonpCallback), wn.push(r)),
		f && typeof o == "function" && o(f[0]),
		(f = o = void 0));
});
/** @line 9198 */
(function () {
	(void 0 === o ? w(e).removeProp(i) : (e[i] = o),
		t[i] && ((t.jsonpCallback = n.jsonpCallback), nb.push(i)),
		s && "function" == typeof o && o(s[0]),
		(s = o = void 0));
});
/** @line 9231 */
(function (s, origOptions) {
	if (
		typeof s.data !== "string" &&
		!jQuery2.isPlainObject(s.data) &&
		!Array.isArray(s.data) && // Don't disable data processing if explicitly set by the user.
		!("processData" in origOptions)
	) {
		s.processData = false;
	}
	if (s.data instanceof window2.FormData) {
		s.contentType = false;
	}
});
/** @line 9231 */
(function (e, t) {
	(typeof e.data != "string" &&
		!i.isPlainObject(e.data) &&
		!Array.isArray(e.data) &&
		!("processData" in t) &&
		(e.processData = !1),
		e.data instanceof b.FormData && (e.contentType = !1));
});
/** @line 9231 */
(function (t, n) {
	("string" == typeof t.data ||
		w.isPlainObject(t.data) ||
		Array.isArray(t.data) ||
		"processData" in n ||
		(t.processData = !1),
		t.data instanceof e.FormData && (t.contentType = !1));
});
/** @line 9253 */
(function (data, context, keepScripts) {
	if (typeof data !== "string" && !isObviousHtml(data + "")) {
		return [];
	}
	if (typeof context === "boolean") {
		keepScripts = context;
		context = false;
	}
	var parsed, scripts;
	if (!context) {
		context = new window2.DOMParser().parseFromString("", "text/html");
	}
	parsed = rsingleTag.exec(data);
	scripts = !keepScripts && [];
	if (parsed) {
		return [context.createElement(parsed[1])];
	}
	parsed = buildFragment([data], context, scripts);
	if (scripts && scripts.length) {
		jQuery2(scripts).remove();
	}
	return jQuery2.merge([], parsed.childNodes);
});
/** @line 9253 */
(function (e, t, n) {
	if (typeof e != "string" && !$t(e + "")) return [];
	typeof t == "boolean" && ((n = t), (t = !1));
	var r, o;
	return (
		t || (t = new b.DOMParser().parseFromString("", "text/html")),
		(r = Wt.exec(e)),
		(o = !n && []),
		r
			? [t.createElement(r[1])]
			: ((r = Jt([e], t, o)), o && o.length && i(o).remove(), i.merge([], r.childNodes))
	);
});
/** @line 9253 */
(function (t, n, r) {
	var i, o;
	return "string" == typeof t || eM(t + "")
		? ("boolean" == typeof n && ((r = n), (n = !1)),
			n || (n = new e.DOMParser().parseFromString("", "text/html")),
			(i = eR.exec(t)),
			(o = !r && []),
			i)
			? [n.createElement(i[1])]
			: ((i = tv([t], n, o)), o && o.length && w(o).remove(), w.merge([], i.childNodes))
		: [];
});
/** @line 9292 */
(function (url, params, callback) {
	var selector,
		type,
		response,
		self = this,
		off = url.indexOf(" ");
	if (off > -1) {
		selector = stripAndCollapse(url.slice(off));
		url = url.slice(0, off);
	}
	if (typeof params === "function") {
		callback = params;
		params = void 0;
	} else if (params && typeof params === "object") {
		type = "POST";
	}
	if (self.length > 0) {
		jQuery2
			.ajax({
				url,
				// If "type" variable is undefined, then "GET" method will be used.
				// Make value of this field explicit since
				// user can override it through ajaxSetup method
				type: type || "GET",
				dataType: "html",
				data: params,
			})
			.done(function (responseText) {
				response = arguments;
				self.html(
					selector
						? // If a selector was specified, locate the right elements in a dummy div
							// Exclude scripts to avoid IE 'Permission Denied' errors
							jQuery2("<div>").append(jQuery2.parseHTML(responseText)).find(selector)
						: // Otherwise use the full result
							responseText,
				);
			})
			.always(
				callback &&
					function (jqXHR, status) {
						self.each(function () {
							callback.apply(this, response || [jqXHR.responseText, status, jqXHR]);
						});
					},
			);
	}
	return this;
});
/** @line 9292 */
(function (e, t, n) {
	var r,
		o,
		f,
		u = this,
		a = e.indexOf(" ");
	return (
		a > -1 && ((r = ne(e.slice(a))), (e = e.slice(0, a))),
		typeof t == "function" ? ((n = t), (t = void 0)) : t && typeof t == "object" && (o = "POST"),
		u.length > 0 &&
			i
				.ajax({ url: e, type: o || "GET", dataType: "html", data: t })
				.done(function (s) {
					((f = arguments), u.html(r ? i("<div>").append(i.parseHTML(s)).find(r) : s));
				})
				.always(
					n &&
						function (s, c) {
							u.each(function () {
								n.apply(this, f || [s.responseText, c, s]);
							});
						},
				),
		this
	);
});
/** @line 9292 */
(function (e, t, n) {
	var r,
		i,
		o,
		s = this,
		a = e.indexOf(" ");
	return (
		a > -1 && ((r = t3(e.slice(a))), (e = e.slice(0, a))),
		"function" == typeof t ? ((n = t), (t = void 0)) : t && "object" == typeof t && (i = "POST"),
		s.length > 0 &&
			w
				.ajax({ url: e, type: i || "GET", dataType: "html", data: t })
				.done(function (e) {
					((o = arguments), s.html(r ? w("<div>").append(w.parseHTML(e)).find(r) : e));
				})
				.always(
					n &&
						function (e, t) {
							s.each(function () {
								n.apply(this, o || [e.responseText, t, e]);
							});
						},
				),
		this
	);
});
/** @line 9325 */
(function (responseText) {
	response = arguments;
	self.html(
		selector
			? // If a selector was specified, locate the right elements in a dummy div
				// Exclude scripts to avoid IE 'Permission Denied' errors
				jQuery2("<div>").append(jQuery2.parseHTML(responseText)).find(selector)
			: // Otherwise use the full result
				responseText,
	);
});
/** @line 9325 */
(function (s) {
	((f = arguments), u.html(r ? i("<div>").append(i.parseHTML(s)).find(r) : s));
});
/** @line 9359 */
(function (elem, options, i2) {
	var curPosition,
		curLeft,
		curCSSTop,
		curTop,
		curOffset,
		curCSSLeft,
		calculatePosition,
		position = jQuery2.css(elem, "position"),
		curElem = jQuery2(elem),
		props = {};
	if (position === "static") {
		elem.style.position = "relative";
	}
	curOffset = curElem.offset();
	curCSSTop = jQuery2.css(elem, "top");
	curCSSLeft = jQuery2.css(elem, "left");
	calculatePosition =
		(position === "absolute" || position === "fixed") &&
		(curCSSTop + curCSSLeft).indexOf("auto") > -1;
	if (calculatePosition) {
		curPosition = curElem.position();
		curTop = curPosition.top;
		curLeft = curPosition.left;
	} else {
		curTop = parseFloat(curCSSTop) || 0;
		curLeft = parseFloat(curCSSLeft) || 0;
	}
	if (typeof options === "function") {
		options = options.call(elem, i2, jQuery2.extend({}, curOffset));
	}
	if (options.top != null) {
		props.top = options.top - curOffset.top + curTop;
	}
	if (options.left != null) {
		props.left = options.left - curOffset.left + curLeft;
	}
	if ("using" in options) {
		options.using.call(elem, props);
	} else {
		curElem.css(props);
	}
});
/** @line 9359 */
(function (e, t, n) {
	var r,
		o,
		f,
		u,
		a,
		s,
		c,
		p = i.css(e, "position"),
		d = i(e),
		l = {};
	(p === "static" && (e.style.position = "relative"),
		(a = d.offset()),
		(f = i.css(e, "top")),
		(s = i.css(e, "left")),
		(c = (p === "absolute" || p === "fixed") && (f + s).indexOf("auto") > -1),
		c
			? ((r = d.position()), (u = r.top), (o = r.left))
			: ((u = parseFloat(f) || 0), (o = parseFloat(s) || 0)),
		typeof t == "function" && (t = t.call(e, n, i.extend({}, a))),
		t.top != null && (l.top = t.top - a.top + u),
		t.left != null && (l.left = t.left - a.left + o),
		"using" in t ? t.using.call(e, l) : d.css(l));
});
/** @line 9359 */
(function (e, t, n) {
	var r,
		i,
		o,
		s,
		a,
		u,
		c = w.css(e, "position"),
		l = w(e),
		f = {};
	("static" === c && (e.style.position = "relative"),
		(a = l.offset()),
		(o = w.css(e, "top")),
		(u = w.css(e, "left")),
		("absolute" === c || "fixed" === c) && (o + u).indexOf("auto") > -1
			? ((s = (r = l.position()).top), (i = r.left))
			: ((s = parseFloat(o) || 0), (i = parseFloat(u) || 0)),
		"function" == typeof t && (t = t.call(e, n, w.extend({}, a))),
		null != t.top && (f.top = t.top - a.top + s),
		null != t.left && (f.left = t.left - a.left + i),
		"using" in t ? t.using.call(e, f) : l.css(f));
});
/** @line 9413 */
(function (options) {
	if (arguments.length) {
		return options === void 0
			? this
			: this.each(function (i2) {
					jQuery2.offset.setOffset(this, options, i2);
				});
	}
	var rect,
		win,
		elem = this[0];
	if (!elem) {
		return;
	}
	if (!elem.getClientRects().length) {
		return { top: 0, left: 0 };
	}
	rect = elem.getBoundingClientRect();
	win = elem.ownerDocument.defaultView;
	return {
		top: rect.top + win.pageYOffset,
		left: rect.left + win.pageXOffset,
	};
});
/** @line 9413 */
(function (e) {
	if (arguments.length)
		return e === void 0
			? this
			: this.each(function (o) {
					i.offset.setOffset(this, e, o);
				});
	var t,
		n,
		r = this[0];
	if (r)
		return r.getClientRects().length
			? ((t = r.getBoundingClientRect()),
				(n = r.ownerDocument.defaultView),
				{ top: t.top + n.pageYOffset, left: t.left + n.pageXOffset })
			: { top: 0, left: 0 };
});
/** @line 9413 */
(function (e) {
	if (arguments.length)
		return void 0 === e
			? this
			: this.each(function (t) {
					w.offset.setOffset(this, e, t);
				});
	var t,
		n,
		r = this[0];
	if (r)
		return r.getClientRects().length
			? ((t = r.getBoundingClientRect()),
				(n = r.ownerDocument.defaultView),
				{ top: t.top + n.pageYOffset, left: t.left + n.pageXOffset })
			: { top: 0, left: 0 };
});
/** @line 9450 */
(function () {
	if (!this[0]) {
		return;
	}
	var offsetParent,
		offset,
		doc,
		elem = this[0],
		parentOffset = { top: 0, left: 0 };
	if (jQuery2.css(elem, "position") === "fixed") {
		offset = elem.getBoundingClientRect();
	} else {
		offset = this.offset();
		doc = elem.ownerDocument;
		offsetParent = elem.offsetParent || doc.documentElement;
		while (
			offsetParent &&
			offsetParent !== doc.documentElement &&
			jQuery2.css(offsetParent, "position") === "static"
		) {
			offsetParent = offsetParent.offsetParent || doc.documentElement;
		}
		if (
			offsetParent &&
			offsetParent !== elem &&
			offsetParent.nodeType === 1 &&
			jQuery2.css(offsetParent, "position") !== "static"
		) {
			parentOffset = jQuery2(offsetParent).offset();
			parentOffset.top += jQuery2.css(offsetParent, "borderTopWidth", true);
			parentOffset.left += jQuery2.css(offsetParent, "borderLeftWidth", true);
		}
	}
	return {
		top: offset.top - parentOffset.top - jQuery2.css(elem, "marginTop", true),
		left: offset.left - parentOffset.left - jQuery2.css(elem, "marginLeft", true),
	};
});
/** @line 9450 */
(function () {
	if (this[0]) {
		var e,
			t,
			n,
			r = this[0],
			o = { top: 0, left: 0 };
		if (i.css(r, "position") === "fixed") t = r.getBoundingClientRect();
		else {
			for (
				t = this.offset(), n = r.ownerDocument, e = r.offsetParent || n.documentElement;
				e && e !== n.documentElement && i.css(e, "position") === "static";
			)
				e = e.offsetParent || n.documentElement;
			e &&
				e !== r &&
				e.nodeType === 1 &&
				i.css(e, "position") !== "static" &&
				((o = i(e).offset()),
				(o.top += i.css(e, "borderTopWidth", !0)),
				(o.left += i.css(e, "borderLeftWidth", !0)));
		}
		return {
			top: t.top - o.top - i.css(r, "marginTop", !0),
			left: t.left - o.left - i.css(r, "marginLeft", !0),
		};
	}
});
/** @line 9450 */
(function () {
	if (this[0]) {
		var e,
			t,
			n,
			r = this[0],
			i = { top: 0, left: 0 };
		if ("fixed" === w.css(r, "position")) t = r.getBoundingClientRect();
		else {
			for (
				t = this.offset(), n = r.ownerDocument, e = r.offsetParent || n.documentElement;
				e && e !== n.documentElement && "static" === w.css(e, "position");
			)
				e = e.offsetParent || n.documentElement;
			e &&
				e !== r &&
				1 === e.nodeType &&
				"static" !== w.css(e, "position") &&
				((i = w(e).offset()),
				(i.top += w.css(e, "borderTopWidth", !0)),
				(i.left += w.css(e, "borderLeftWidth", !0)));
		}
		return {
			top: t.top - i.top - w.css(r, "marginTop", !0),
			left: t.left - i.left - w.css(r, "marginLeft", !0),
		};
	}
});
/** @line 9505 */
(function () {
	return this.map(function () {
		var offsetParent = this.offsetParent;
		while (offsetParent && jQuery2.css(offsetParent, "position") === "static") {
			offsetParent = offsetParent.offsetParent;
		}
		return offsetParent || documentElement$1;
	});
});
/** @line 9505 */
(function () {
	return this.map(function () {
		for (var e = this.offsetParent; e && i.css(e, "position") === "static";) e = e.offsetParent;
		return e || Q;
	});
});
/** @line 9505 */
(function () {
	return this.map(function () {
		for (var e = this.offsetParent; e && "static" === w.css(e, "position");) e = e.offsetParent;
		return e || H;
	});
});
/** @line 9506 */
(function () {
	var offsetParent = this.offsetParent;
	while (offsetParent && jQuery2.css(offsetParent, "position") === "static") {
		offsetParent = offsetParent.offsetParent;
	}
	return offsetParent || documentElement$1;
});
/** @line 9506 */
(function () {
	for (var e = this.offsetParent; e && i.css(e, "position") === "static";) e = e.offsetParent;
	return e || Q;
});
/** @line 9506 */
(function () {
	for (var e = this.offsetParent; e && "static" === w.css(e, "position");) e = e.offsetParent;
	return e || H;
});
/** @line 9519 */
(function (method, prop) {
	var top = "pageYOffset" === prop;
	jQuery2.fn[method] = function (val) {
		return access(
			this,
			function (elem, method2, val2) {
				var win;
				if (isWindow(elem)) {
					win = elem;
				} else if (elem.nodeType === 9) {
					win = elem.defaultView;
				}
				if (val2 === void 0) {
					return win ? win[prop] : elem[method2];
				}
				if (win) {
					win.scrollTo(!top ? val2 : win.pageXOffset, top ? val2 : win.pageYOffset);
				} else {
					elem[method2] = val2;
				}
			},
			method,
			val,
			arguments.length,
		);
	};
});
/** @line 9519 */
(function (e, t) {
	var n = t === "pageYOffset";
	i.fn[e] = function (r) {
		return U(
			this,
			function (o, f, u) {
				var a;
				if ((ve(o) ? (a = o) : o.nodeType === 9 && (a = o.defaultView), u === void 0))
					return a ? a[t] : o[f];
				a ? a.scrollTo(n ? a.pageXOffset : u, n ? u : a.pageYOffset) : (o[f] = u);
			},
			e,
			r,
			arguments.length,
		);
	};
});
/** @line 9519 */
(function (e, t) {
	var n = "pageYOffset" === t;
	w.fn[e] = function (r) {
		return V(
			this,
			function (e, r, i) {
				var o;
				if ((g(e) ? (o = e) : 9 === e.nodeType && (o = e.defaultView), void 0 === i))
					return o ? o[t] : e[r];
				o ? o.scrollTo(n ? o.pageXOffset : i, n ? i : o.pageYOffset) : (e[r] = i);
			},
			e,
			r,
			arguments.length,
		);
	};
});
/** @line 9522 */
(function (val) {
	return access(
		this,
		function (elem, method2, val2) {
			var win;
			if (isWindow(elem)) {
				win = elem;
			} else if (elem.nodeType === 9) {
				win = elem.defaultView;
			}
			if (val2 === void 0) {
				return win ? win[prop] : elem[method2];
			}
			if (win) {
				win.scrollTo(!top ? val2 : win.pageXOffset, top ? val2 : win.pageYOffset);
			} else {
				elem[method2] = val2;
			}
		},
		method,
		val,
		arguments.length,
	);
});
/** @line 9522 */
(function (r) {
	return U(
		this,
		function (o, f, u) {
			var a;
			if ((ve(o) ? (a = o) : o.nodeType === 9 && (a = o.defaultView), u === void 0))
				return a ? a[t] : o[f];
			a ? a.scrollTo(n ? a.pageXOffset : u, n ? u : a.pageYOffset) : (o[f] = u);
		},
		e,
		r,
		arguments.length,
	);
});
/** @line 9522 */
(function (r) {
	return V(
		this,
		function (e, r, i) {
			var o;
			if ((g(e) ? (o = e) : 9 === e.nodeType && (o = e.defaultView), void 0 === i))
				return o ? o[t] : e[r];
			o ? o.scrollTo(n ? o.pageXOffset : i, n ? i : o.pageYOffset) : (e[r] = i);
		},
		e,
		r,
		arguments.length,
	);
});
/** @line 9523 */
(function (elem, method2, val2) {
	var win;
	if (isWindow(elem)) {
		win = elem;
	} else if (elem.nodeType === 9) {
		win = elem.defaultView;
	}
	if (val2 === void 0) {
		return win ? win[prop] : elem[method2];
	}
	if (win) {
		win.scrollTo(!top ? val2 : win.pageXOffset, top ? val2 : win.pageYOffset);
	} else {
		elem[method2] = val2;
	}
});
/** @line 9523 */
(function (o, f, u) {
	var a;
	if ((ve(o) ? (a = o) : o.nodeType === 9 && (a = o.defaultView), u === void 0))
		return a ? a[t] : o[f];
	a ? a.scrollTo(n ? a.pageXOffset : u, n ? u : a.pageYOffset) : (o[f] = u);
});
/** @line 9523 */
(function (e, r, i) {
	var o;
	if ((g(e) ? (o = e) : 9 === e.nodeType && (o = e.defaultView), void 0 === i))
		return o ? o[t] : e[r];
	o ? o.scrollTo(n ? o.pageXOffset : i, n ? i : o.pageYOffset) : (e[r] = i);
});
/** @line 9551 */
(function (name, type) {
	jQuery2.each(
		{
			padding: "inner" + name,
			content: type,
			"": "outer" + name,
		},
		function (defaultExtra, funcName) {
			jQuery2.fn[funcName] = function (margin, value) {
				var chainable = arguments.length && (defaultExtra || typeof margin !== "boolean"),
					extra = defaultExtra || (margin === true || value === true ? "margin" : "border");
				return access(
					this,
					function (elem, type2, value2) {
						var doc;
						if (isWindow(elem)) {
							return funcName.indexOf("outer") === 0
								? elem["inner" + name]
								: elem.document.documentElement["client" + name];
						}
						if (elem.nodeType === 9) {
							doc = elem.documentElement;
							return Math.max(
								elem.body["scroll" + name],
								doc["scroll" + name],
								elem.body["offset" + name],
								doc["offset" + name],
								doc["client" + name],
							);
						}
						return value2 === void 0
							? // Get width or height on the element, requesting but not forcing parseFloat
								jQuery2.css(elem, type2, extra)
							: // Set width or height on the element
								jQuery2.style(elem, type2, value2, extra);
					},
					type,
					chainable ? margin : void 0,
					chainable,
				);
			};
		},
	);
});
/** @line 9551 */
(function (e, t) {
	i.each({ padding: "inner" + e, content: t, "": "outer" + e }, function (n, r) {
		i.fn[r] = function (o, f) {
			var u = arguments.length && (n || typeof o != "boolean"),
				a = n || (o === !0 || f === !0 ? "margin" : "border");
			return U(
				this,
				function (s, c, p) {
					var d;
					return ve(s)
						? r.indexOf("outer") === 0
							? s["inner" + e]
							: s.document.documentElement["client" + e]
						: s.nodeType === 9
							? ((d = s.documentElement),
								Math.max(
									s.body["scroll" + e],
									d["scroll" + e],
									s.body["offset" + e],
									d["offset" + e],
									d["client" + e],
								))
							: p === void 0
								? i.css(s, c, a)
								: i.style(s, c, p, a);
				},
				t,
				u ? o : void 0,
				u,
			);
		};
	});
});
/** @line 9551 */
(function (e, t) {
	w.each({ padding: "inner" + e, content: t, "": "outer" + e }, function (n, r) {
		w.fn[r] = function (i, o) {
			var s = arguments.length && (n || "boolean" != typeof i),
				a = n || (!0 === i || !0 === o ? "margin" : "border");
			return V(
				this,
				function (t, n, i) {
					var o;
					return g(t)
						? 0 === r.indexOf("outer")
							? t["inner" + e]
							: t.document.documentElement["client" + e]
						: 9 === t.nodeType
							? ((o = t.documentElement),
								Math.max(
									t.body["scroll" + e],
									o["scroll" + e],
									t.body["offset" + e],
									o["offset" + e],
									o["client" + e],
								))
							: void 0 === i
								? w.css(t, n, a)
								: w.style(t, n, i, a);
				},
				t,
				s ? i : void 0,
				s,
			);
		};
	});
});
/** @line 9556 */
(function (defaultExtra, funcName) {
	jQuery2.fn[funcName] = function (margin, value) {
		var chainable = arguments.length && (defaultExtra || typeof margin !== "boolean"),
			extra = defaultExtra || (margin === true || value === true ? "margin" : "border");
		return access(
			this,
			function (elem, type2, value2) {
				var doc;
				if (isWindow(elem)) {
					return funcName.indexOf("outer") === 0
						? elem["inner" + name]
						: elem.document.documentElement["client" + name];
				}
				if (elem.nodeType === 9) {
					doc = elem.documentElement;
					return Math.max(
						elem.body["scroll" + name],
						doc["scroll" + name],
						elem.body["offset" + name],
						doc["offset" + name],
						doc["client" + name],
					);
				}
				return value2 === void 0
					? // Get width or height on the element, requesting but not forcing parseFloat
						jQuery2.css(elem, type2, extra)
					: // Set width or height on the element
						jQuery2.style(elem, type2, value2, extra);
			},
			type,
			chainable ? margin : void 0,
			chainable,
		);
	};
});
/** @line 9556 */
(function (n, r) {
	i.fn[r] = function (o, f) {
		var u = arguments.length && (n || typeof o != "boolean"),
			a = n || (o === !0 || f === !0 ? "margin" : "border");
		return U(
			this,
			function (s, c, p) {
				var d;
				return ve(s)
					? r.indexOf("outer") === 0
						? s["inner" + e]
						: s.document.documentElement["client" + e]
					: s.nodeType === 9
						? ((d = s.documentElement),
							Math.max(
								s.body["scroll" + e],
								d["scroll" + e],
								s.body["offset" + e],
								d["offset" + e],
								d["client" + e],
							))
						: p === void 0
							? i.css(s, c, a)
							: i.style(s, c, p, a);
			},
			t,
			u ? o : void 0,
			u,
		);
	};
});
/** @line 9556 */
(function (n, r) {
	w.fn[r] = function (i, o) {
		var s = arguments.length && (n || "boolean" != typeof i),
			a = n || (!0 === i || !0 === o ? "margin" : "border");
		return V(
			this,
			function (t, n, i) {
				var o;
				return g(t)
					? 0 === r.indexOf("outer")
						? t["inner" + e]
						: t.document.documentElement["client" + e]
					: 9 === t.nodeType
						? ((o = t.documentElement),
							Math.max(
								t.body["scroll" + e],
								o["scroll" + e],
								t.body["offset" + e],
								o["offset" + e],
								o["client" + e],
							))
						: void 0 === i
							? w.css(t, n, a)
							: w.style(t, n, i, a);
			},
			t,
			s ? i : void 0,
			s,
		);
	};
});
/** @line 9559 */
(function (margin, value) {
	var chainable = arguments.length && (defaultExtra || typeof margin !== "boolean"),
		extra = defaultExtra || (margin === true || value === true ? "margin" : "border");
	return access(
		this,
		function (elem, type2, value2) {
			var doc;
			if (isWindow(elem)) {
				return funcName.indexOf("outer") === 0
					? elem["inner" + name]
					: elem.document.documentElement["client" + name];
			}
			if (elem.nodeType === 9) {
				doc = elem.documentElement;
				return Math.max(
					elem.body["scroll" + name],
					doc["scroll" + name],
					elem.body["offset" + name],
					doc["offset" + name],
					doc["client" + name],
				);
			}
			return value2 === void 0
				? // Get width or height on the element, requesting but not forcing parseFloat
					jQuery2.css(elem, type2, extra)
				: // Set width or height on the element
					jQuery2.style(elem, type2, value2, extra);
		},
		type,
		chainable ? margin : void 0,
		chainable,
	);
});
/** @line 9559 */
(function (o, f) {
	var u = arguments.length && (n || typeof o != "boolean"),
		a = n || (o === !0 || f === !0 ? "margin" : "border");
	return U(
		this,
		function (s, c, p) {
			var d;
			return ve(s)
				? r.indexOf("outer") === 0
					? s["inner" + e]
					: s.document.documentElement["client" + e]
				: s.nodeType === 9
					? ((d = s.documentElement),
						Math.max(
							s.body["scroll" + e],
							d["scroll" + e],
							s.body["offset" + e],
							d["offset" + e],
							d["client" + e],
						))
					: p === void 0
						? i.css(s, c, a)
						: i.style(s, c, p, a);
		},
		t,
		u ? o : void 0,
		u,
	);
});
/** @line 9559 */
(function (i, o) {
	var s = arguments.length && (n || "boolean" != typeof i),
		a = n || (!0 === i || !0 === o ? "margin" : "border");
	return V(
		this,
		function (t, n, i) {
			var o;
			return g(t)
				? 0 === r.indexOf("outer")
					? t["inner" + e]
					: t.document.documentElement["client" + e]
				: 9 === t.nodeType
					? ((o = t.documentElement),
						Math.max(
							t.body["scroll" + e],
							o["scroll" + e],
							t.body["offset" + e],
							o["offset" + e],
							o["client" + e],
						))
					: void 0 === i
						? w.css(t, n, a)
						: w.style(t, n, i, a);
		},
		t,
		s ? i : void 0,
		s,
	);
});
/** @line 9563 */
(function (elem, type2, value2) {
	var doc;
	if (isWindow(elem)) {
		return funcName.indexOf("outer") === 0
			? elem["inner" + name]
			: elem.document.documentElement["client" + name];
	}
	if (elem.nodeType === 9) {
		doc = elem.documentElement;
		return Math.max(
			elem.body["scroll" + name],
			doc["scroll" + name],
			elem.body["offset" + name],
			doc["offset" + name],
			doc["client" + name],
		);
	}
	return value2 === void 0
		? // Get width or height on the element, requesting but not forcing parseFloat
			jQuery2.css(elem, type2, extra)
		: // Set width or height on the element
			jQuery2.style(elem, type2, value2, extra);
});
/** @line 9563 */
(function (s, c, p) {
	var d;
	return ve(s)
		? r.indexOf("outer") === 0
			? s["inner" + e]
			: s.document.documentElement["client" + e]
		: s.nodeType === 9
			? ((d = s.documentElement),
				Math.max(
					s.body["scroll" + e],
					d["scroll" + e],
					s.body["offset" + e],
					d["offset" + e],
					d["client" + e],
				))
			: p === void 0
				? i.css(s, c, a)
				: i.style(s, c, p, a);
});
/** @line 9563 */
(function (t, n, i) {
	var o;
	return g(t)
		? 0 === r.indexOf("outer")
			? t["inner" + e]
			: t.document.documentElement["client" + e]
		: 9 === t.nodeType
			? ((o = t.documentElement),
				Math.max(
					t.body["scroll" + e],
					o["scroll" + e],
					t.body["offset" + e],
					o["offset" + e],
					o["client" + e],
				))
			: void 0 === i
				? w.css(t, n, a)
				: w.style(t, n, i, a);
});
/** @line 9643 */
(function (_i, name) {
	jQuery2.fn[name] = function (data, fn) {
		return arguments.length > 0 ? this.on(name, null, data, fn) : this.trigger(name);
	};
});
/** @line 9658 */
(function (fn, context) {
	var tmp, args, proxy;
	if (typeof context === "string") {
		tmp = fn[context];
		context = fn;
		fn = tmp;
	}
	if (typeof fn !== "function") {
		return void 0;
	}
	args = slice.call(arguments, 2);
	proxy = function () {
		return fn.apply(context || this, args.concat(slice.call(arguments)));
	};
	proxy.guid = fn.guid = fn.guid || jQuery2.guid++;
	return proxy;
});
/** @line 9658 */
(function (e, t) {
	var n, r, o;
	if ((typeof t == "string" && ((n = e[t]), (t = e), (e = n)), typeof e == "function"))
		return (
			(r = $.call(arguments, 2)),
			(o = function () {
				return e.apply(t || this, r.concat($.call(arguments)));
			}),
			(o.guid = e.guid = e.guid || i.guid++),
			o
		);
});
/** @line 9658 */
(function (e, t) {
	var n, r, o;
	if (("string" == typeof t && ((n = e[t]), (t = e), (e = n)), "function" == typeof e))
		return (
			(r = i.call(arguments, 2)),
			((o = function () {
				return e.apply(t || this, r.concat(i.call(arguments)));
			}).guid = e.guid =
				e.guid || w.guid++),
			o
		);
});
/** @line 9722 */
(function (deep) {
	if (window2.$ === jQuery2) {
		window2.$ = _$;
	}
	if (deep && window2.jQuery === jQuery2) {
		window2.jQuery = _jQuery;
	}
	return jQuery2;
});
/** @line 9722 */
(function (e) {
	return (b.$ === i && (b.$ = Qr), e && b.jQuery === i && (b.jQuery = zr), i);
});
