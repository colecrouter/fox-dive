// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package prismjs
 * @version 1.30.0
 * @source https://unpkg.com/prismjs@1.30.0/prism.js
 * @license MIT
 */
/** @line 24 */
(function (_self2) {
	var lang = /(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i;
	var uniqueId = 0;
	var plainTextGrammar = {};
	var _ = {
		/**
		 * By default, Prism will attempt to highlight all code elements (by calling {@link Prism.highlightAll}) on the
		 * current page after the page finished loading. This might be a problem if e.g. you wanted to asynchronously load
		 * additional languages or plugins yourself.
		 *
		 * By setting this value to `true`, Prism will not automatically highlight all code elements on the page.
		 *
		 * You obviously have to change this value before the automatic highlighting started. To do this, you can add an
		 * empty Prism object into the global scope before loading the Prism script like this:
		 *
		 * ```js
		 * window.Prism = window.Prism || {};
		 * Prism.manual = true;
		 * // add a new <script> to load Prism's script
		 * ```
		 *
		 * @default false
		 * @type {boolean}
		 * @memberof Prism
		 * @public
		 */
		manual: _self2.Prism && _self2.Prism.manual,
		/**
		 * By default, if Prism is in a web worker, it assumes that it is in a worker it created itself, so it uses
		 * `addEventListener` to communicate with its parent instance. However, if you're using Prism manually in your
		 * own worker, you don't want it to do this.
		 *
		 * By setting this value to `true`, Prism will not add its own listeners to the worker.
		 *
		 * You obviously have to change this value before Prism executes. To do this, you can add an
		 * empty Prism object into the global scope before loading the Prism script like this:
		 *
		 * ```js
		 * window.Prism = window.Prism || {};
		 * Prism.disableWorkerMessageHandler = true;
		 * // Load Prism's script
		 * ```
		 *
		 * @default false
		 * @type {boolean}
		 * @memberof Prism
		 * @public
		 */
		disableWorkerMessageHandler: _self2.Prism && _self2.Prism.disableWorkerMessageHandler,
		/**
		 * A namespace for utility methods.
		 *
		 * All function in this namespace that are not explicitly marked as _public_ are for __internal use only__ and may
		 * change or disappear at any time.
		 *
		 * @namespace
		 * @memberof Prism
		 */
		util: {
			encode: function encode(tokens) {
				if (tokens instanceof Token) {
					return new Token(tokens.type, encode(tokens.content), tokens.alias);
				} else if (Array.isArray(tokens)) {
					return tokens.map(encode);
				} else {
					return tokens
						.replace(/&/g, "&amp;")
						.replace(/</g, "&lt;")
						.replace(/\u00a0/g, " ");
				}
			},
			/**
			 * Returns the name of the type of the given value.
			 *
			 * @param {any} o
			 * @returns {string}
			 * @example
			 * type(null)      === 'Null'
			 * type(undefined) === 'Undefined'
			 * type(123)       === 'Number'
			 * type('foo')     === 'String'
			 * type(true)      === 'Boolean'
			 * type([1, 2])    === 'Array'
			 * type({})        === 'Object'
			 * type(String)    === 'Function'
			 * type(/abc+/)    === 'RegExp'
			 */
			type: function (o) {
				return Object.prototype.toString.call(o).slice(8, -1);
			},
			/**
			 * Returns a unique number for the given object. Later calls will still return the same number.
			 *
			 * @param {Object} obj
			 * @returns {number}
			 */
			objId: function (obj) {
				if (!obj["__id"]) {
					Object.defineProperty(obj, "__id", { value: ++uniqueId });
				}
				return obj["__id"];
			},
			/**
			 * Creates a deep clone of the given object.
			 *
			 * The main intended use of this function is to clone language definitions.
			 *
			 * @param {T} o
			 * @param {Record<number, any>} [visited]
			 * @returns {T}
			 * @template T
			 */
			clone: function deepClone(o, visited) {
				visited = visited || {};
				var clone;
				var id;
				switch (_.util.type(o)) {
					case "Object":
						id = _.util.objId(o);
						if (visited[id]) {
							return visited[id];
						}
						clone = /** @type {Record<string, any>} */ {};
						visited[id] = clone;
						for (var key in o) {
							if (o.hasOwnProperty(key)) {
								clone[key] = deepClone(o[key], visited);
							}
						}
						return (
							/** @type {any} */
							clone
						);
					case "Array":
						id = _.util.objId(o);
						if (visited[id]) {
							return visited[id];
						}
						clone = [];
						visited[id] = clone;
						/** @type {Array} */
						/** @type {any} */
						o.forEach(function (v, i) {
							clone[i] = deepClone(v, visited);
						});
						return (
							/** @type {any} */
							clone
						);
					default:
						return o;
				}
			},
			/**
			 * Returns the Prism language of the given element set by a `language-xxxx` or `lang-xxxx` class.
			 *
			 * If no language is set for the element or the element is `null` or `undefined`, `none` will be returned.
			 *
			 * @param {Element} element
			 * @returns {string}
			 */
			getLanguage: function (element) {
				while (element) {
					var m = lang.exec(element.className);
					if (m) {
						return m[1].toLowerCase();
					}
					element = element.parentElement;
				}
				return "none";
			},
			/**
			 * Sets the Prism `language-xxxx` class of the given element.
			 *
			 * @param {Element} element
			 * @param {string} language
			 * @returns {void}
			 */
			setLanguage: function (element, language) {
				element.className = element.className.replace(RegExp(lang, "gi"), "");
				element.classList.add("language-" + language);
			},
			/**
			 * Returns the script element that is currently executing.
			 *
			 * This does __not__ work for line script element.
			 *
			 * @returns {HTMLScriptElement | null}
			 */
			currentScript: function () {
				if (typeof document === "undefined") {
					return null;
				}
				if (document.currentScript && document.currentScript.tagName === "SCRIPT" && 1 < 2) {
					return (
						/** @type {any} */
						document.currentScript
					);
				}
				try {
					throw new Error();
				} catch (err) {
					var src = (/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(err.stack) || [])[1];
					if (src) {
						var scripts = document.getElementsByTagName("script");
						for (var i in scripts) {
							if (scripts[i].src == src) {
								return scripts[i];
							}
						}
					}
					return null;
				}
			},
			/**
			 * Returns whether a given class is active for `element`.
			 *
			 * The class can be activated if `element` or one of its ancestors has the given class and it can be deactivated
			 * if `element` or one of its ancestors has the negated version of the given class. The _negated version_ of the
			 * given class is just the given class with a `no-` prefix.
			 *
			 * Whether the class is active is determined by the closest ancestor of `element` (where `element` itself is
			 * closest ancestor) that has the given class or the negated version of it. If neither `element` nor any of its
			 * ancestors have the given class or the negated version of it, then the default activation will be returned.
			 *
			 * In the paradoxical situation where the closest ancestor contains __both__ the given class and the negated
			 * version of it, the class is considered active.
			 *
			 * @param {Element} element
			 * @param {string} className
			 * @param {boolean} [defaultActivation=false]
			 * @returns {boolean}
			 */
			isActive: function (element, className, defaultActivation) {
				var no = "no-" + className;
				while (element) {
					var classList = element.classList;
					if (classList.contains(className)) {
						return true;
					}
					if (classList.contains(no)) {
						return false;
					}
					element = element.parentElement;
				}
				return !!defaultActivation;
			},
		},
		/**
		 * This namespace contains all currently loaded languages and the some helper functions to create and modify languages.
		 *
		 * @namespace
		 * @memberof Prism
		 * @public
		 */
		languages: {
			/**
			 * The grammar for plain, unformatted text.
			 */
			plain: plainTextGrammar,
			plaintext: plainTextGrammar,
			text: plainTextGrammar,
			txt: plainTextGrammar,
			/**
			 * Creates a deep copy of the language with the given id and appends the given tokens.
			 *
			 * If a token in `redef` also appears in the copied language, then the existing token in the copied language
			 * will be overwritten at its original position.
			 *
			 * ## Best practices
			 *
			 * Since the position of overwriting tokens (token in `redef` that overwrite tokens in the copied language)
			 * doesn't matter, they can technically be in any order. However, this can be confusing to others that trying to
			 * understand the language definition because, normally, the order of tokens matters in Prism grammars.
			 *
			 * Therefore, it is encouraged to order overwriting tokens according to the positions of the overwritten tokens.
			 * Furthermore, all non-overwriting tokens should be placed after the overwriting ones.
			 *
			 * @param {string} id The id of the language to extend. This has to be a key in `Prism.languages`.
			 * @param {Grammar} redef The new tokens to append.
			 * @returns {Grammar} The new language created.
			 * @public
			 * @example
			 * Prism.languages['css-with-colors'] = Prism.languages.extend('css', {
			 *     // Prism.languages.css already has a 'comment' token, so this token will overwrite CSS' 'comment' token
			 *     // at its original position
			 *     'comment': { ... },
			 *     // CSS doesn't have a 'color' token, so this token will be appended
			 *     'color': /\b(?:red|green|blue)\b/
			 * });
			 */
			extend: function (id, redef) {
				var lang2 = _.util.clone(_.languages[id]);
				for (var key in redef) {
					lang2[key] = redef[key];
				}
				return lang2;
			},
			/**
			 * Inserts tokens _before_ another token in a language definition or any other grammar.
			 *
			 * ## Usage
			 *
			 * This helper method makes it easy to modify existing languages. For example, the CSS language definition
			 * not only defines CSS highlighting for CSS documents, but also needs to define highlighting for CSS embedded
			 * in HTML through `<style>` elements. To do this, it needs to modify `Prism.languages.markup` and add the
			 * appropriate tokens. However, `Prism.languages.markup` is a regular JavaScript object literal, so if you do
			 * this:
			 *
			 * ```js
			 * Prism.languages.markup.style = {
			 *     // token
			 * };
			 * ```
			 *
			 * then the `style` token will be added (and processed) at the end. `insertBefore` allows you to insert tokens
			 * before existing tokens. For the CSS example above, you would use it like this:
			 *
			 * ```js
			 * Prism.languages.insertBefore('markup', 'cdata', {
			 *     'style': {
			 *         // token
			 *     }
			 * });
			 * ```
			 *
			 * ## Special cases
			 *
			 * If the grammars of `inside` and `insert` have tokens with the same name, the tokens in `inside`'s grammar
			 * will be ignored.
			 *
			 * This behavior can be used to insert tokens after `before`:
			 *
			 * ```js
			 * Prism.languages.insertBefore('markup', 'comment', {
			 *     'comment': Prism.languages.markup.comment,
			 *     // tokens after 'comment'
			 * });
			 * ```
			 *
			 * ## Limitations
			 *
			 * The main problem `insertBefore` has to solve is iteration order. Since ES2015, the iteration order for object
			 * properties is guaranteed to be the insertion order (except for integer keys) but some browsers behave
			 * differently when keys are deleted and re-inserted. So `insertBefore` can't be implemented by temporarily
			 * deleting properties which is necessary to insert at arbitrary positions.
			 *
			 * To solve this problem, `insertBefore` doesn't actually insert the given tokens into the target object.
			 * Instead, it will create a new object and replace all references to the target object with the new one. This
			 * can be done without temporarily deleting properties, so the iteration order is well-defined.
			 *
			 * However, only references that can be reached from `Prism.languages` or `insert` will be replaced. I.e. if
			 * you hold the target object in a variable, then the value of the variable will not change.
			 *
			 * ```js
			 * var oldMarkup = Prism.languages.markup;
			 * var newMarkup = Prism.languages.insertBefore('markup', 'comment', { ... });
			 *
			 * assert(oldMarkup !== Prism.languages.markup);
			 * assert(newMarkup === Prism.languages.markup);
			 * ```
			 *
			 * @param {string} inside The property of `root` (e.g. a language id in `Prism.languages`) that contains the
			 * object to be modified.
			 * @param {string} before The key to insert before.
			 * @param {Grammar} insert An object containing the key-value pairs to be inserted.
			 * @param {Object<string, any>} [root] The object containing `inside`, i.e. the object that contains the
			 * object to be modified.
			 *
			 * Defaults to `Prism.languages`.
			 * @returns {Grammar} The new grammar object.
			 * @public
			 */
			insertBefore: function (inside, before, insert, root) {
				root = root || /** @type {any} */ _.languages;
				var grammar = root[inside];
				var ret = {};
				for (var token in grammar) {
					if (grammar.hasOwnProperty(token)) {
						if (token == before) {
							for (var newToken in insert) {
								if (insert.hasOwnProperty(newToken)) {
									ret[newToken] = insert[newToken];
								}
							}
						}
						if (!insert.hasOwnProperty(token)) {
							ret[token] = grammar[token];
						}
					}
				}
				var old = root[inside];
				root[inside] = ret;
				_.languages.DFS(_.languages, function (key, value) {
					if (value === old && key != inside) {
						this[key] = ret;
					}
				});
				return ret;
			},
			// Traverse a language definition with Depth First Search
			DFS: function DFS(o, callback, type, visited) {
				visited = visited || {};
				var objId = _.util.objId;
				for (var i in o) {
					if (o.hasOwnProperty(i)) {
						callback.call(o, i, o[i], type || i);
						var property = o[i];
						var propertyType = _.util.type(property);
						if (propertyType === "Object" && !visited[objId(property)]) {
							visited[objId(property)] = true;
							DFS(property, callback, null, visited);
						} else if (propertyType === "Array" && !visited[objId(property)]) {
							visited[objId(property)] = true;
							DFS(property, callback, i, visited);
						}
					}
				}
			},
		},
		plugins: {},
		/**
		 * This is the most high-level function in Prism’s API.
		 * It fetches all the elements that have a `.language-xxxx` class and then calls {@link Prism.highlightElement} on
		 * each one of them.
		 *
		 * This is equivalent to `Prism.highlightAllUnder(document, async, callback)`.
		 *
		 * @param {boolean} [async=false] Same as in {@link Prism.highlightAllUnder}.
		 * @param {HighlightCallback} [callback] Same as in {@link Prism.highlightAllUnder}.
		 * @memberof Prism
		 * @public
		 */
		highlightAll: function (async, callback) {
			_.highlightAllUnder(document, async, callback);
		},
		/**
		 * Fetches all the descendants of `container` that have a `.language-xxxx` class and then calls
		 * {@link Prism.highlightElement} on each one of them.
		 *
		 * The following hooks will be run:
		 * 1. `before-highlightall`
		 * 2. `before-all-elements-highlight`
		 * 3. All hooks of {@link Prism.highlightElement} for each element.
		 *
		 * @param {ParentNode} container The root element, whose descendants that have a `.language-xxxx` class will be highlighted.
		 * @param {boolean} [async=false] Whether each element is to be highlighted asynchronously using Web Workers.
		 * @param {HighlightCallback} [callback] An optional callback to be invoked on each element after its highlighting is done.
		 * @memberof Prism
		 * @public
		 */
		highlightAllUnder: function (container, async, callback) {
			var env = {
				callback,
				container,
				selector:
					'code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code',
			};
			_.hooks.run("before-highlightall", env);
			env.elements = Array.prototype.slice.apply(env.container.querySelectorAll(env.selector));
			_.hooks.run("before-all-elements-highlight", env);
			for (var i = 0, element; (element = env.elements[i++]);) {
				_.highlightElement(element, async === true, env.callback);
			}
		},
		/**
		 * Highlights the code inside a single element.
		 *
		 * The following hooks will be run:
		 * 1. `before-sanity-check`
		 * 2. `before-highlight`
		 * 3. All hooks of {@link Prism.highlight}. These hooks will be run by an asynchronous worker if `async` is `true`.
		 * 4. `before-insert`
		 * 5. `after-highlight`
		 * 6. `complete`
		 *
		 * Some the above hooks will be skipped if the element doesn't contain any text or there is no grammar loaded for
		 * the element's language.
		 *
		 * @param {Element} element The element containing the code.
		 * It must have a class of `language-xxxx` to be processed, where `xxxx` is a valid language identifier.
		 * @param {boolean} [async=false] Whether the element is to be highlighted asynchronously using Web Workers
		 * to improve performance and avoid blocking the UI when highlighting very large chunks of code. This option is
		 * [disabled by default](https://prismjs.com/faq.html#why-is-asynchronous-highlighting-disabled-by-default).
		 *
		 * Note: All language definitions required to highlight the code must be included in the main `prism.js` file for
		 * asynchronous highlighting to work. You can build your own bundle on the
		 * [Download page](https://prismjs.com/download.html).
		 * @param {HighlightCallback} [callback] An optional callback to be invoked after the highlighting is done.
		 * Mostly useful when `async` is `true`, since in that case, the highlighting is done asynchronously.
		 * @memberof Prism
		 * @public
		 */
		highlightElement: function (element, async, callback) {
			var language = _.util.getLanguage(element);
			var grammar = _.languages[language];
			_.util.setLanguage(element, language);
			var parent = element.parentElement;
			if (parent && parent.nodeName.toLowerCase() === "pre") {
				_.util.setLanguage(parent, language);
			}
			var code = element.textContent;
			var env = {
				element,
				language,
				grammar,
				code,
			};
			function insertHighlightedCode(highlightedCode) {
				env.highlightedCode = highlightedCode;
				_.hooks.run("before-insert", env);
				env.element.innerHTML = env.highlightedCode;
				_.hooks.run("after-highlight", env);
				_.hooks.run("complete", env);
				callback && callback.call(env.element);
			}
			_.hooks.run("before-sanity-check", env);
			parent = env.element.parentElement;
			if (parent && parent.nodeName.toLowerCase() === "pre" && !parent.hasAttribute("tabindex")) {
				parent.setAttribute("tabindex", "0");
			}
			if (!env.code) {
				_.hooks.run("complete", env);
				callback && callback.call(env.element);
				return;
			}
			_.hooks.run("before-highlight", env);
			if (!env.grammar) {
				insertHighlightedCode(_.util.encode(env.code));
				return;
			}
			if (async && _self2.Worker) {
				var worker = new Worker(_.filename);
				worker.onmessage = function (evt) {
					insertHighlightedCode(evt.data);
				};
				worker.postMessage(
					JSON.stringify({
						language: env.language,
						code: env.code,
						immediateClose: true,
					}),
				);
			} else {
				insertHighlightedCode(_.highlight(env.code, env.grammar, env.language));
			}
		},
		/**
		 * Low-level function, only use if you know what you’re doing. It accepts a string of text as input
		 * and the language definitions to use, and returns a string with the HTML produced.
		 *
		 * The following hooks will be run:
		 * 1. `before-tokenize`
		 * 2. `after-tokenize`
		 * 3. `wrap`: On each {@link Token}.
		 *
		 * @param {string} text A string with the code to be highlighted.
		 * @param {Grammar} grammar An object containing the tokens to use.
		 *
		 * Usually a language definition like `Prism.languages.markup`.
		 * @param {string} language The name of the language definition passed to `grammar`.
		 * @returns {string} The highlighted HTML.
		 * @memberof Prism
		 * @public
		 * @example
		 * Prism.highlight('var foo = true;', Prism.languages.javascript, 'javascript');
		 */
		highlight: function (text, grammar, language) {
			var env = {
				code: text,
				grammar,
				language,
			};
			_.hooks.run("before-tokenize", env);
			if (!env.grammar) {
				throw new Error('The language "' + env.language + '" has no grammar.');
			}
			env.tokens = _.tokenize(env.code, env.grammar);
			_.hooks.run("after-tokenize", env);
			return Token.stringify(_.util.encode(env.tokens), env.language);
		},
		/**
		 * This is the heart of Prism, and the most low-level function you can use. It accepts a string of text as input
		 * and the language definitions to use, and returns an array with the tokenized code.
		 *
		 * When the language definition includes nested tokens, the function is called recursively on each of these tokens.
		 *
		 * This method could be useful in other contexts as well, as a very crude parser.
		 *
		 * @param {string} text A string with the code to be highlighted.
		 * @param {Grammar} grammar An object containing the tokens to use.
		 *
		 * Usually a language definition like `Prism.languages.markup`.
		 * @returns {TokenStream} An array of strings and tokens, a token stream.
		 * @memberof Prism
		 * @public
		 * @example
		 * let code = `var foo = 0;`;
		 * let tokens = Prism.tokenize(code, Prism.languages.javascript);
		 * tokens.forEach(token => {
		 *     if (token instanceof Prism.Token && token.type === 'number') {
		 *         console.log(`Found numeric literal: ${token.content}`);
		 *     }
		 * });
		 */
		tokenize: function (text, grammar) {
			var rest = grammar.rest;
			if (rest) {
				for (var token in rest) {
					grammar[token] = rest[token];
				}
				delete grammar.rest;
			}
			var tokenList = new LinkedList();
			addAfter(tokenList, tokenList.head, text);
			matchGrammar(text, tokenList, grammar, tokenList.head, 0);
			return toArray(tokenList);
		},
		/**
		 * @namespace
		 * @memberof Prism
		 * @public
		 */
		hooks: {
			all: {},
			/**
			 * Adds the given callback to the list of callbacks for the given hook.
			 *
			 * The callback will be invoked when the hook it is registered for is run.
			 * Hooks are usually directly run by a highlight function but you can also run hooks yourself.
			 *
			 * One callback function can be registered to multiple hooks and the same hook multiple times.
			 *
			 * @param {string} name The name of the hook.
			 * @param {HookCallback} callback The callback function which is given environment variables.
			 * @public
			 */
			add: function (name, callback) {
				var hooks = _.hooks.all;
				hooks[name] = hooks[name] || [];
				hooks[name].push(callback);
			},
			/**
			 * Runs a hook invoking all registered callbacks with the given environment variables.
			 *
			 * Callbacks will be invoked synchronously and in the order in which they were registered.
			 *
			 * @param {string} name The name of the hook.
			 * @param {Object<string, any>} env The environment variables of the hook passed to all callbacks registered.
			 * @public
			 */
			run: function (name, env) {
				var callbacks = _.hooks.all[name];
				if (!callbacks || !callbacks.length) {
					return;
				}
				for (var i = 0, callback; (callback = callbacks[i++]);) {
					callback(env);
				}
			},
		},
		Token,
	};
	_self2.Prism = _;
	function Token(type, content, alias, matchedStr) {
		this.type = type;
		this.content = content;
		this.alias = alias;
		this.length = (matchedStr || "").length | 0;
	}
	Token.stringify = function stringify(o, language) {
		if (typeof o == "string") {
			return o;
		}
		if (Array.isArray(o)) {
			var s = "";
			o.forEach(function (e) {
				s += stringify(e, language);
			});
			return s;
		}
		var env = {
			type: o.type,
			content: stringify(o.content, language),
			tag: "span",
			classes: ["token", o.type],
			attributes: {},
			language,
		};
		var aliases = o.alias;
		if (aliases) {
			if (Array.isArray(aliases)) {
				Array.prototype.push.apply(env.classes, aliases);
			} else {
				env.classes.push(aliases);
			}
		}
		_.hooks.run("wrap", env);
		var attributes = "";
		for (var name in env.attributes) {
			attributes += " " + name + '="' + (env.attributes[name] || "").replace(/"/g, "&quot;") + '"';
		}
		return (
			"<" +
			env.tag +
			' class="' +
			env.classes.join(" ") +
			'"' +
			attributes +
			">" +
			env.content +
			"</" +
			env.tag +
			">"
		);
	};
	function matchPattern(pattern, pos, text, lookbehind) {
		pattern.lastIndex = pos;
		var match = pattern.exec(text);
		if (match && lookbehind && match[1]) {
			var lookbehindLength = match[1].length;
			match.index += lookbehindLength;
			match[0] = match[0].slice(lookbehindLength);
		}
		return match;
	}
	function matchGrammar(text, tokenList, grammar, startNode, startPos, rematch) {
		for (var token in grammar) {
			if (!grammar.hasOwnProperty(token) || !grammar[token]) {
				continue;
			}
			var patterns = grammar[token];
			patterns = Array.isArray(patterns) ? patterns : [patterns];
			for (var j = 0; j < patterns.length; ++j) {
				if (rematch && rematch.cause == token + "," + j) {
					return;
				}
				var patternObj = patterns[j];
				var inside = patternObj.inside;
				var lookbehind = !!patternObj.lookbehind;
				var greedy = !!patternObj.greedy;
				var alias = patternObj.alias;
				if (greedy && !patternObj.pattern.global) {
					var flags = patternObj.pattern.toString().match(/[imsuy]*$/)[0];
					patternObj.pattern = RegExp(patternObj.pattern.source, flags + "g");
				}
				var pattern = patternObj.pattern || patternObj;
				for (
					var currentNode = startNode.next, pos = startPos;
					currentNode !== tokenList.tail;
					pos += currentNode.value.length, currentNode = currentNode.next
				) {
					if (rematch && pos >= rematch.reach) {
						break;
					}
					var str = currentNode.value;
					if (tokenList.length > text.length) {
						return;
					}
					if (str instanceof Token) {
						continue;
					}
					var removeCount = 1;
					var match;
					if (greedy) {
						match = matchPattern(pattern, pos, text, lookbehind);
						if (!match || match.index >= text.length) {
							break;
						}
						var from = match.index;
						var to = match.index + match[0].length;
						var p = pos;
						p += currentNode.value.length;
						while (from >= p) {
							currentNode = currentNode.next;
							p += currentNode.value.length;
						}
						p -= currentNode.value.length;
						pos = p;
						if (currentNode.value instanceof Token) {
							continue;
						}
						for (
							var k = currentNode;
							k !== tokenList.tail && (p < to || typeof k.value === "string");
							k = k.next
						) {
							removeCount++;
							p += k.value.length;
						}
						removeCount--;
						str = text.slice(pos, p);
						match.index -= pos;
					} else {
						match = matchPattern(pattern, 0, str, lookbehind);
						if (!match) {
							continue;
						}
					}
					var from = match.index;
					var matchStr = match[0];
					var before = str.slice(0, from);
					var after = str.slice(from + matchStr.length);
					var reach = pos + str.length;
					if (rematch && reach > rematch.reach) {
						rematch.reach = reach;
					}
					var removeFrom = currentNode.prev;
					if (before) {
						removeFrom = addAfter(tokenList, removeFrom, before);
						pos += before.length;
					}
					removeRange(tokenList, removeFrom, removeCount);
					var wrapped = new Token(
						token,
						inside ? _.tokenize(matchStr, inside) : matchStr,
						alias,
						matchStr,
					);
					currentNode = addAfter(tokenList, removeFrom, wrapped);
					if (after) {
						addAfter(tokenList, currentNode, after);
					}
					if (removeCount > 1) {
						var nestedRematch = {
							cause: token + "," + j,
							reach,
						};
						matchGrammar(text, tokenList, grammar, currentNode.prev, pos, nestedRematch);
						if (rematch && nestedRematch.reach > rematch.reach) {
							rematch.reach = nestedRematch.reach;
						}
					}
				}
			}
		}
	}
	function LinkedList() {
		var head = { value: null, prev: null, next: null };
		var tail = { value: null, prev: head, next: null };
		head.next = tail;
		this.head = head;
		this.tail = tail;
		this.length = 0;
	}
	function addAfter(list, node, value) {
		var next = node.next;
		var newNode = { value, prev: node, next };
		node.next = newNode;
		next.prev = newNode;
		list.length++;
		return newNode;
	}
	function removeRange(list, node, count) {
		var next = node.next;
		for (var i = 0; i < count && next !== list.tail; i++) {
			next = next.next;
		}
		node.next = next;
		next.prev = node;
		list.length -= i;
	}
	function toArray(list) {
		var array = [];
		var node = list.head.next;
		while (node !== list.tail) {
			array.push(node.value);
			node = node.next;
		}
		return array;
	}
	if (!_self2.document) {
		if (!_self2.addEventListener) {
			return _;
		}
		if (!_.disableWorkerMessageHandler) {
			_self2.addEventListener(
				"message",
				function (evt) {
					var message = JSON.parse(evt.data);
					var lang2 = message.language;
					var code = message.code;
					var immediateClose = message.immediateClose;
					_self2.postMessage(_.highlight(code, _.languages[lang2], lang2));
					if (immediateClose) {
						_self2.close();
					}
				},
				false,
			);
		}
		return _;
	}
	var script = _.util.currentScript();
	if (script) {
		_.filename = script.src;
		if (script.hasAttribute("data-manual")) {
			_.manual = true;
		}
	}
	function highlightAutomaticallyCallback() {
		if (!_.manual) {
			_.highlightAll();
		}
	}
	if (!_.manual) {
		var readyState = document.readyState;
		if (readyState === "loading" || (readyState === "interactive" && script && script.defer)) {
			document.addEventListener("DOMContentLoaded", highlightAutomaticallyCallback);
		} else {
			if (window.requestAnimationFrame) {
				window.requestAnimationFrame(highlightAutomaticallyCallback);
			} else {
				window.setTimeout(highlightAutomaticallyCallback, 16);
			}
		}
	}
	return _;
});
/** @line 24 */
(function (o) {
	var c = /(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i,
		p = 0,
		F = {},
		i = {
			manual: o.Prism && o.Prism.manual,
			disableWorkerMessageHandler: o.Prism && o.Prism.disableWorkerMessageHandler,
			util: {
				encode: function a(e) {
					return e instanceof b
						? new b(e.type, a(e.content), e.alias)
						: Array.isArray(e)
							? e.map(a)
							: e
									.replace(/&/g, "&amp;")
									.replace(/</g, "&lt;")
									.replace(/\u00a0/g, " ");
				},
				type: function (a) {
					return Object.prototype.toString.call(a).slice(8, -1);
				},
				objId: function (a) {
					return (a.__id || Object.defineProperty(a, "__id", { value: ++p }), a.__id);
				},
				clone: function a(e, t) {
					t = t || {};
					var n, r;
					switch (i.util.type(e)) {
						case "Object":
							if (((r = i.util.objId(e)), t[r])) return t[r];
							((n = {}), (t[r] = n));
							for (var l in e) e.hasOwnProperty(l) && (n[l] = a(e[l], t));
							return n;
						case "Array":
							return (
								(r = i.util.objId(e)),
								t[r]
									? t[r]
									: ((n = []),
										(t[r] = n),
										e.forEach(function (g, u) {
											n[u] = a(g, t);
										}),
										n)
							);
						default:
							return e;
					}
				},
				getLanguage: function (a) {
					for (; a;) {
						var e = c.exec(a.className);
						if (e) return e[1].toLowerCase();
						a = a.parentElement;
					}
					return "none";
				},
				setLanguage: function (a, e) {
					((a.className = a.className.replace(RegExp(c, "gi"), "")),
						a.classList.add("language-" + e));
				},
				currentScript: function () {
					if (typeof document > "u") return null;
					if (document.currentScript && document.currentScript.tagName === "SCRIPT")
						return document.currentScript;
					try {
						throw new Error();
					} catch (n) {
						var a = (/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(n.stack) || [])[1];
						if (a) {
							var e = document.getElementsByTagName("script");
							for (var t in e) if (e[t].src == a) return e[t];
						}
						return null;
					}
				},
				isActive: function (a, e, t) {
					for (var n = "no-" + e; a;) {
						var r = a.classList;
						if (r.contains(e)) return !0;
						if (r.contains(n)) return !1;
						a = a.parentElement;
					}
					return !!t;
				},
			},
			languages: {
				plain: F,
				plaintext: F,
				text: F,
				txt: F,
				extend: function (a, e) {
					var t = i.util.clone(i.languages[a]);
					for (var n in e) t[n] = e[n];
					return t;
				},
				insertBefore: function (a, e, t, n) {
					n = n || i.languages;
					var r = n[a],
						l = {};
					for (var g in r)
						if (r.hasOwnProperty(g)) {
							if (g == e) for (var u in t) t.hasOwnProperty(u) && (l[u] = t[u]);
							t.hasOwnProperty(g) || (l[g] = r[g]);
						}
					var f = n[a];
					return (
						(n[a] = l),
						i.languages.DFS(i.languages, function (m, w) {
							w === f && m != a && (this[m] = l);
						}),
						l
					);
				},
				DFS: function a(e, t, n, r) {
					r = r || {};
					var l = i.util.objId;
					for (var g in e)
						if (e.hasOwnProperty(g)) {
							t.call(e, g, e[g], n || g);
							var u = e[g],
								f = i.util.type(u);
							f === "Object" && !r[l(u)]
								? ((r[l(u)] = !0), a(u, t, null, r))
								: f === "Array" && !r[l(u)] && ((r[l(u)] = !0), a(u, t, g, r));
						}
				},
			},
			plugins: {},
			highlightAll: function (a, e) {
				i.highlightAllUnder(document, a, e);
			},
			highlightAllUnder: function (a, e, t) {
				var n = {
					callback: t,
					container: a,
					selector:
						'code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code',
				};
				(i.hooks.run("before-highlightall", n),
					(n.elements = Array.prototype.slice.apply(n.container.querySelectorAll(n.selector))),
					i.hooks.run("before-all-elements-highlight", n));
				for (var r = 0, l; (l = n.elements[r++]);) i.highlightElement(l, e === !0, n.callback);
			},
			highlightElement: function (a, e, t) {
				var n = i.util.getLanguage(a),
					r = i.languages[n];
				i.util.setLanguage(a, n);
				var l = a.parentElement;
				l && l.nodeName.toLowerCase() === "pre" && i.util.setLanguage(l, n);
				var g = a.textContent,
					u = { element: a, language: n, grammar: r, code: g };
				function f(w) {
					((u.highlightedCode = w),
						i.hooks.run("before-insert", u),
						(u.element.innerHTML = u.highlightedCode),
						i.hooks.run("after-highlight", u),
						i.hooks.run("complete", u),
						t && t.call(u.element));
				}
				if (
					(i.hooks.run("before-sanity-check", u),
					(l = u.element.parentElement),
					l &&
						l.nodeName.toLowerCase() === "pre" &&
						!l.hasAttribute("tabindex") &&
						l.setAttribute("tabindex", "0"),
					!u.code)
				) {
					(i.hooks.run("complete", u), t && t.call(u.element));
					return;
				}
				if ((i.hooks.run("before-highlight", u), !u.grammar)) {
					f(i.util.encode(u.code));
					return;
				}
				if (e && o.Worker) {
					var m = new Worker(i.filename);
					((m.onmessage = function (w) {
						f(w.data);
					}),
						m.postMessage(
							JSON.stringify({ language: u.language, code: u.code, immediateClose: !0 }),
						));
				} else f(i.highlight(u.code, u.grammar, u.language));
			},
			highlight: function (a, e, t) {
				var n = { code: a, grammar: e, language: t };
				if ((i.hooks.run("before-tokenize", n), !n.grammar))
					throw new Error('The language "' + n.language + '" has no grammar.');
				return (
					(n.tokens = i.tokenize(n.code, n.grammar)),
					i.hooks.run("after-tokenize", n),
					b.stringify(i.util.encode(n.tokens), n.language)
				);
			},
			tokenize: function (a, e) {
				var t = e.rest;
				if (t) {
					for (var n in t) e[n] = t[n];
					delete e.rest;
				}
				var r = new T();
				return (S(r, r.head, a), C(a, r, e, r.head, 0), L(r));
			},
			hooks: {
				all: {},
				add: function (a, e) {
					var t = i.hooks.all;
					((t[a] = t[a] || []), t[a].push(e));
				},
				run: function (a, e) {
					var t = i.hooks.all[a];
					if (!(!t || !t.length)) for (var n = 0, r; (r = t[n++]);) r(e);
				},
			},
			Token: b,
		};
	o.Prism = i;
	function b(a, e, t, n) {
		((this.type = a), (this.content = e), (this.alias = t), (this.length = (n || "").length | 0));
	}
	b.stringify = function a(e, t) {
		if (typeof e == "string") return e;
		if (Array.isArray(e)) {
			var n = "";
			return (
				e.forEach(function (f) {
					n += a(f, t);
				}),
				n
			);
		}
		var r = {
				type: e.type,
				content: a(e.content, t),
				tag: "span",
				classes: ["token", e.type],
				attributes: {},
				language: t,
			},
			l = e.alias;
		(l && (Array.isArray(l) ? Array.prototype.push.apply(r.classes, l) : r.classes.push(l)),
			i.hooks.run("wrap", r));
		var g = "";
		for (var u in r.attributes)
			g += " " + u + '="' + (r.attributes[u] || "").replace(/"/g, "&quot;") + '"';
		return (
			"<" +
			r.tag +
			' class="' +
			r.classes.join(" ") +
			'"' +
			g +
			">" +
			r.content +
			"</" +
			r.tag +
			">"
		);
	};
	function $(a, e, t, n) {
		a.lastIndex = e;
		var r = a.exec(t);
		if (r && n && r[1]) {
			var l = r[1].length;
			((r.index += l), (r[0] = r[0].slice(l)));
		}
		return r;
	}
	function C(a, e, t, n, r, l) {
		for (var g in t)
			if (!(!t.hasOwnProperty(g) || !t[g])) {
				var u = t[g];
				u = Array.isArray(u) ? u : [u];
				for (var f = 0; f < u.length; ++f) {
					if (l && l.cause == g + "," + f) return;
					var m = u[f],
						w = m.inside,
						G = !!m.lookbehind,
						q = !!m.greedy,
						X = m.alias;
					if (q && !m.pattern.global) {
						var Y = m.pattern.toString().match(/[imsuy]*$/)[0];
						m.pattern = RegExp(m.pattern.source, Y + "g");
					}
					for (
						var U = m.pattern || m, y = n.next, A = r;
						y !== e.tail && !(l && A >= l.reach);
						A += y.value.length, y = y.next
					) {
						var E = y.value;
						if (e.length > a.length) return;
						if (!(E instanceof b)) {
							var I = 1,
								x;
							if (q) {
								if (((x = $(U, A, a, G)), !x || x.index >= a.length)) break;
								var P = x.index,
									J = x.index + x[0].length,
									k = A;
								for (k += y.value.length; P >= k;) ((y = y.next), (k += y.value.length));
								if (((k -= y.value.length), (A = k), y.value instanceof b)) continue;
								for (var _ = y; _ !== e.tail && (k < J || typeof _.value == "string"); _ = _.next)
									(I++, (k += _.value.length));
								(I--, (E = a.slice(A, k)), (x.index -= A));
							} else if (((x = $(U, 0, E, G)), !x)) continue;
							var P = x.index,
								z = x[0],
								O = E.slice(0, P),
								Z = E.slice(P + z.length),
								j = A + E.length;
							l && j > l.reach && (l.reach = j);
							var D = y.prev;
							(O && ((D = S(e, D, O)), (A += O.length)), R(e, D, I));
							var N = new b(g, w ? i.tokenize(z, w) : z, X, z);
							if (((y = S(e, D, N)), Z && S(e, y, Z), I > 1)) {
								var H = { cause: g + "," + f, reach: j };
								(C(a, e, t, y.prev, A, H), l && H.reach > l.reach && (l.reach = H.reach));
							}
						}
					}
				}
			}
	}
	function T() {
		var a = { value: null, prev: null, next: null },
			e = { value: null, prev: a, next: null };
		((a.next = e), (this.head = a), (this.tail = e), (this.length = 0));
	}
	function S(a, e, t) {
		var n = e.next,
			r = { value: t, prev: e, next: n };
		return ((e.next = r), (n.prev = r), a.length++, r);
	}
	function R(a, e, t) {
		for (var n = e.next, r = 0; r < t && n !== a.tail; r++) n = n.next;
		((e.next = n), (n.prev = e), (a.length -= r));
	}
	function L(a) {
		for (var e = [], t = a.head.next; t !== a.tail;) (e.push(t.value), (t = t.next));
		return e;
	}
	if (!o.document)
		return (
			o.addEventListener &&
				(i.disableWorkerMessageHandler ||
					o.addEventListener(
						"message",
						function (a) {
							var e = JSON.parse(a.data),
								t = e.language,
								n = e.code,
								r = e.immediateClose;
							(o.postMessage(i.highlight(n, i.languages[t], t)), r && o.close());
						},
						!1,
					)),
			i
		);
	var h = i.util.currentScript();
	h && ((i.filename = h.src), h.hasAttribute("data-manual") && (i.manual = !0));
	function d() {
		i.manual || i.highlightAll();
	}
	if (!i.manual) {
		var v = document.readyState;
		v === "loading" || (v === "interactive" && h && h.defer)
			? document.addEventListener("DOMContentLoaded", d)
			: window.requestAnimationFrame
				? window.requestAnimationFrame(d)
				: window.setTimeout(d, 16);
	}
	return i;
});
/** @line 24 */
(function e(t, a, n, o, u, c) {
	for (var g in n)
		if (n.hasOwnProperty(g) && n[g]) {
			var d = n[g];
			d = Array.isArray(d) ? d : [d];
			for (var p = 0; p < d.length; ++p) {
				if (c && c.cause == g + "," + p) return;
				var h = d[p],
					f = h.inside,
					m = !!h.lookbehind,
					b = !!h.greedy,
					v = h.alias;
				if (b && !h.pattern.global) {
					var y = h.pattern.toString().match(/[imsuy]*$/)[0];
					h.pattern = RegExp(h.pattern.source, y + "g");
				}
				for (
					var F = h.pattern || h, x = o.next, k = u;
					x !== a.tail && (!c || !(k >= c.reach));
					k += x.value.length, x = x.next
				) {
					var w,
						A = x.value;
					if (a.length > t.length) return;
					if (!(A instanceof s)) {
						var $ = 1;
						if (b) {
							if (!(w = i(F, k, t, m)) || w.index >= t.length) break;
							var S = w.index,
								E = w.index + w[0].length,
								j = k;
							for (j += x.value.length; S >= j;) j += (x = x.next).value.length;
							if (((j -= x.value.length), (k = j), x.value instanceof s)) continue;
							for (var _ = x; _ !== a.tail && (j < E || "string" == typeof _.value); _ = _.next)
								($++, (j += _.value.length));
							($--, (A = t.slice(k, j)), (w.index -= k));
						} else if (!(w = i(F, 0, A, m))) continue;
						var S = w.index,
							O = w[0],
							P = A.slice(0, S),
							C = A.slice(S + O.length),
							L = k + A.length;
						c && L > c.reach && (c.reach = L);
						var z = x.prev;
						if (
							(P && ((z = l(a, z, P)), (k += P.length)),
							(function (e, t, a) {
								for (var n = t.next, r = 0; r < a && n !== e.tail; r++) n = n.next;
								((t.next = n), (n.prev = t), (e.length -= r));
							})(a, z, $),
							(x = l(a, z, new s(g, f ? r.tokenize(O, f) : O, v, O))),
							C && l(a, x, C),
							$ > 1)
						) {
							var T = { cause: g + "," + p, reach: L };
							(e(t, a, n, x.prev, k, T), c && T.reach > c.reach && (c.reach = T.reach));
						}
					}
				}
			}
		}
});
/** @line 90 */
(function encode(tokens) {
	if (tokens instanceof Token) {
		return new Token(tokens.type, encode(tokens.content), tokens.alias);
	} else if (Array.isArray(tokens)) {
		return tokens.map(encode);
	} else {
		return tokens
			.replace(/&/g, "&amp;")
			.replace(/</g, "&lt;")
			.replace(/\u00a0/g, " ");
	}
});
/** @line 90 */
(function a(e) {
	return e instanceof b
		? new b(e.type, a(e.content), e.alias)
		: Array.isArray(e)
			? e.map(a)
			: e
					.replace(/&/g, "&amp;")
					.replace(/</g, "&lt;")
					.replace(/\u00a0/g, " ");
});
/** @line 143 */
(function deepClone(o, visited) {
	visited = visited || {};
	var clone;
	var id;
	switch (_.util.type(o)) {
		case "Object":
			id = _.util.objId(o);
			if (visited[id]) {
				return visited[id];
			}
			clone = /** @type {Record<string, any>} */ {};
			visited[id] = clone;
			for (var key in o) {
				if (o.hasOwnProperty(key)) {
					clone[key] = deepClone(o[key], visited);
				}
			}
			return (
				/** @type {any} */
				clone
			);
		case "Array":
			id = _.util.objId(o);
			if (visited[id]) {
				return visited[id];
			}
			clone = [];
			visited[id] = clone;
			/** @type {Array} */
			/** @type {any} */
			o.forEach(function (v, i) {
				clone[i] = deepClone(v, visited);
			});
			return (
				/** @type {any} */
				clone
			);
		default:
			return o;
	}
});
/** @line 143 */
(function a(e, t) {
	t = t || {};
	var n, r;
	switch (i.util.type(e)) {
		case "Object":
			if (((r = i.util.objId(e)), t[r])) return t[r];
			((n = {}), (t[r] = n));
			for (var l in e) e.hasOwnProperty(l) && (n[l] = a(e[l], t));
			return n;
		case "Array":
			return (
				(r = i.util.objId(e)),
				t[r]
					? t[r]
					: ((n = []),
						(t[r] = n),
						e.forEach(function (g, u) {
							n[u] = a(g, t);
						}),
						n)
			);
		default:
			return e;
	}
});
/** @line 143 */
(function e(t, a) {
	var n, s;
	switch (((a = a || {}), r.util.type(t))) {
		case "Object":
			if (a[(s = r.util.objId(t))]) return a[s];
			for (var i in ((n = {}), (a[s] = n), t)) t.hasOwnProperty(i) && (n[i] = e(t[i], a));
			return n;
		case "Array":
			if (a[(s = r.util.objId(t))]) return a[s];
			return (
				(n = []),
				(a[s] = n),
				t.forEach(function (t, r) {
					n[r] = e(t, a);
				}),
				n
			);
		default:
			return t;
	}
});
/** @line 191 */
(function (element) {
	while (element) {
		var m = lang.exec(element.className);
		if (m) {
			return m[1].toLowerCase();
		}
		element = element.parentElement;
	}
	return "none";
});
/** @line 191 */
(function (a) {
	for (; a;) {
		var e = c.exec(a.className);
		if (e) return e[1].toLowerCase();
		a = a.parentElement;
	}
	return "none";
});
/** @line 226 */
(function () {
	if (typeof document === "undefined") {
		return null;
	}
	if (document.currentScript && document.currentScript.tagName === "SCRIPT" && 1 < 2) {
		return (
			/** @type {any} */
			document.currentScript
		);
	}
	try {
		throw new Error();
	} catch (err) {
		var src = (/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(err.stack) || [])[1];
		if (src) {
			var scripts = document.getElementsByTagName("script");
			for (var i in scripts) {
				if (scripts[i].src == src) {
					return scripts[i];
				}
			}
		}
		return null;
	}
});
/** @line 226 */
(function () {
	if (typeof document > "u") return null;
	if (document.currentScript && document.currentScript.tagName === "SCRIPT")
		return document.currentScript;
	try {
		throw new Error();
	} catch (n) {
		var a = (/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(n.stack) || [])[1];
		if (a) {
			var e = document.getElementsByTagName("script");
			for (var t in e) if (e[t].src == a) return e[t];
		}
		return null;
	}
});
/** @line 226 */
(function () {
	if ("u" < typeof document) return null;
	if (document.currentScript && "SCRIPT" === document.currentScript.tagName && 1)
		return document.currentScript;
	try {
		throw Error();
	} catch (n) {
		var e = (/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(n.stack) || [])[1];
		if (e) {
			var t = document.getElementsByTagName("script");
			for (var a in t) if (t[a].src == e) return t[a];
		}
		return null;
	}
});
/** @line 280 */
(function (element, className, defaultActivation) {
	var no = "no-" + className;
	while (element) {
		var classList = element.classList;
		if (classList.contains(className)) {
			return true;
		}
		if (classList.contains(no)) {
			return false;
		}
		element = element.parentElement;
	}
	return !!defaultActivation;
});
/** @line 280 */
(function (a, e, t) {
	for (var n = "no-" + e; a;) {
		var r = a.classList;
		if (r.contains(e)) return !0;
		if (r.contains(n)) return !1;
		a = a.parentElement;
	}
	return !!t;
});
/** @line 341 */
(function (id, redef) {
	var lang2 = _.util.clone(_.languages[id]);
	for (var key in redef) {
		lang2[key] = redef[key];
	}
	return lang2;
});
/** @line 341 */
(function (a, e) {
	var t = i.util.clone(i.languages[a]);
	for (var n in e) t[n] = e[n];
	return t;
});
/** @line 426 */
(function (inside, before, insert, root) {
	root = root || /** @type {any} */ _.languages;
	var grammar = root[inside];
	var ret = {};
	for (var token in grammar) {
		if (grammar.hasOwnProperty(token)) {
			if (token == before) {
				for (var newToken in insert) {
					if (insert.hasOwnProperty(newToken)) {
						ret[newToken] = insert[newToken];
					}
				}
			}
			if (!insert.hasOwnProperty(token)) {
				ret[token] = grammar[token];
			}
		}
	}
	var old = root[inside];
	root[inside] = ret;
	_.languages.DFS(_.languages, function (key, value) {
		if (value === old && key != inside) {
			this[key] = ret;
		}
	});
	return ret;
});
/** @line 426 */
(function (a, e, t, n) {
	n = n || i.languages;
	var r = n[a],
		l = {};
	for (var g in r)
		if (r.hasOwnProperty(g)) {
			if (g == e) for (var u in t) t.hasOwnProperty(u) && (l[u] = t[u]);
			t.hasOwnProperty(g) || (l[g] = r[g]);
		}
	var f = n[a];
	return (
		(n[a] = l),
		i.languages.DFS(i.languages, function (m, w) {
			w === f && m != a && (this[m] = l);
		}),
		l
	);
});
/** @line 426 */
(function (e, t, a, n) {
	var s = (n = n || r.languages)[e],
		i = {};
	for (var o in s)
		if (s.hasOwnProperty(o)) {
			if (o == t) for (var l in a) a.hasOwnProperty(l) && (i[l] = a[l]);
			a.hasOwnProperty(o) || (i[o] = s[o]);
		}
	var u = n[e];
	return (
		(n[e] = i),
		r.languages.DFS(r.languages, function (t, a) {
			a === u && t != e && (this[t] = i);
		}),
		i
	);
});
/** @line 464 */
(function DFS(o, callback, type, visited) {
	visited = visited || {};
	var objId = _.util.objId;
	for (var i in o) {
		if (o.hasOwnProperty(i)) {
			callback.call(o, i, o[i], type || i);
			var property = o[i];
			var propertyType = _.util.type(property);
			if (propertyType === "Object" && !visited[objId(property)]) {
				visited[objId(property)] = true;
				DFS(property, callback, null, visited);
			} else if (propertyType === "Array" && !visited[objId(property)]) {
				visited[objId(property)] = true;
				DFS(property, callback, i, visited);
			}
		}
	}
});
/** @line 464 */
(function a(e, t, n, r) {
	r = r || {};
	var l = i.util.objId;
	for (var g in e)
		if (e.hasOwnProperty(g)) {
			t.call(e, g, e[g], n || g);
			var u = e[g],
				f = i.util.type(u);
			f === "Object" && !r[l(u)]
				? ((r[l(u)] = !0), a(u, t, null, r))
				: f === "Array" && !r[l(u)] && ((r[l(u)] = !0), a(u, t, g, r));
		}
});
/** @line 464 */
(function e(t, a, n, s) {
	s = s || {};
	var i = r.util.objId;
	for (var o in t)
		if (t.hasOwnProperty(o)) {
			a.call(t, o, t[o], n || o);
			var l = t[o],
				u = r.util.type(l);
			"Object" !== u || s[i(l)]
				? "Array" !== u || s[i(l)] || ((s[i(l)] = !0), e(l, a, o, s))
				: ((s[i(l)] = !0), e(l, a, null, s));
		}
});
/** @line 521 */
(function (container, async, callback) {
	var env = {
		callback,
		container,
		selector:
			'code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code',
	};
	_.hooks.run("before-highlightall", env);
	env.elements = Array.prototype.slice.apply(env.container.querySelectorAll(env.selector));
	_.hooks.run("before-all-elements-highlight", env);
	for (var i = 0, element; (element = env.elements[i++]);) {
		_.highlightElement(element, async === true, env.callback);
	}
});
/** @line 521 */
(function (a, e, t) {
	var n = {
		callback: t,
		container: a,
		selector:
			'code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code',
	};
	(i.hooks.run("before-highlightall", n),
		(n.elements = Array.prototype.slice.apply(n.container.querySelectorAll(n.selector))),
		i.hooks.run("before-all-elements-highlight", n));
	for (var r = 0, l; (l = n.elements[r++]);) i.highlightElement(l, e === !0, n.callback);
});
/** @line 521 */
(function (e, t, a) {
	var n = {
		callback: a,
		container: e,
		selector:
			'code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code',
	};
	(r.hooks.run("before-highlightall", n),
		(n.elements = Array.prototype.slice.apply(n.container.querySelectorAll(n.selector))),
		r.hooks.run("before-all-elements-highlight", n));
	for (var s, i = 0; (s = n.elements[i++]);) r.highlightElement(s, !0 === t, n.callback);
});
/** @line 567 */
(function (element, async, callback) {
	var language = _.util.getLanguage(element);
	var grammar = _.languages[language];
	_.util.setLanguage(element, language);
	var parent = element.parentElement;
	if (parent && parent.nodeName.toLowerCase() === "pre") {
		_.util.setLanguage(parent, language);
	}
	var code = element.textContent;
	var env = {
		element,
		language,
		grammar,
		code,
	};
	function insertHighlightedCode(highlightedCode) {
		env.highlightedCode = highlightedCode;
		_.hooks.run("before-insert", env);
		env.element.innerHTML = env.highlightedCode;
		_.hooks.run("after-highlight", env);
		_.hooks.run("complete", env);
		callback && callback.call(env.element);
	}
	_.hooks.run("before-sanity-check", env);
	parent = env.element.parentElement;
	if (parent && parent.nodeName.toLowerCase() === "pre" && !parent.hasAttribute("tabindex")) {
		parent.setAttribute("tabindex", "0");
	}
	if (!env.code) {
		_.hooks.run("complete", env);
		callback && callback.call(env.element);
		return;
	}
	_.hooks.run("before-highlight", env);
	if (!env.grammar) {
		insertHighlightedCode(_.util.encode(env.code));
		return;
	}
	if (async && _self2.Worker) {
		var worker = new Worker(_.filename);
		worker.onmessage = function (evt) {
			insertHighlightedCode(evt.data);
		};
		worker.postMessage(
			JSON.stringify({
				language: env.language,
				code: env.code,
				immediateClose: true,
			}),
		);
	} else {
		insertHighlightedCode(_.highlight(env.code, env.grammar, env.language));
	}
});
/** @line 567 */
(function (a, e, t) {
	var n = i.util.getLanguage(a),
		r = i.languages[n];
	i.util.setLanguage(a, n);
	var l = a.parentElement;
	l && l.nodeName.toLowerCase() === "pre" && i.util.setLanguage(l, n);
	var g = a.textContent,
		u = { element: a, language: n, grammar: r, code: g };
	function f(w) {
		((u.highlightedCode = w),
			i.hooks.run("before-insert", u),
			(u.element.innerHTML = u.highlightedCode),
			i.hooks.run("after-highlight", u),
			i.hooks.run("complete", u),
			t && t.call(u.element));
	}
	if (
		(i.hooks.run("before-sanity-check", u),
		(l = u.element.parentElement),
		l &&
			l.nodeName.toLowerCase() === "pre" &&
			!l.hasAttribute("tabindex") &&
			l.setAttribute("tabindex", "0"),
		!u.code)
	) {
		(i.hooks.run("complete", u), t && t.call(u.element));
		return;
	}
	if ((i.hooks.run("before-highlight", u), !u.grammar)) {
		f(i.util.encode(u.code));
		return;
	}
	if (e && o.Worker) {
		var m = new Worker(i.filename);
		((m.onmessage = function (w) {
			f(w.data);
		}),
			m.postMessage(JSON.stringify({ language: u.language, code: u.code, immediateClose: !0 })));
	} else f(i.highlight(u.code, u.grammar, u.language));
});
/** @line 567 */
(function (t, a, n) {
	var s = r.util.getLanguage(t),
		i = r.languages[s];
	r.util.setLanguage(t, s);
	var o = t.parentElement;
	o && "pre" === o.nodeName.toLowerCase() && r.util.setLanguage(o, s);
	var l = t.textContent,
		u = { element: t, language: s, grammar: i, code: l };
	function c(e) {
		((u.highlightedCode = e),
			r.hooks.run("before-insert", u),
			(u.element.innerHTML = u.highlightedCode),
			r.hooks.run("after-highlight", u),
			r.hooks.run("complete", u),
			n && n.call(u.element));
	}
	if (
		(r.hooks.run("before-sanity-check", u),
		(o = u.element.parentElement) &&
			"pre" === o.nodeName.toLowerCase() &&
			!o.hasAttribute("tabindex") &&
			o.setAttribute("tabindex", "0"),
		!u.code)
	) {
		(r.hooks.run("complete", u), n && n.call(u.element));
		return;
	}
	if ((r.hooks.run("before-highlight", u), !u.grammar)) return void c(r.util.encode(u.code));
	if (a && e.Worker) {
		var g = new Worker(r.filename);
		((g.onmessage = function (e) {
			c(e.data);
		}),
			g.postMessage(JSON.stringify({ language: u.language, code: u.code, immediateClose: !0 })));
	} else c(r.highlight(u.code, u.grammar, u.language));
});
/** @line 590 */
(function insertHighlightedCode(highlightedCode) {
	env.highlightedCode = highlightedCode;
	_.hooks.run("before-insert", env);
	env.element.innerHTML = env.highlightedCode;
	_.hooks.run("after-highlight", env);
	_.hooks.run("complete", env);
	callback && callback.call(env.element);
});
/** @line 590 */
(function f(w) {
	((u.highlightedCode = w),
		i.hooks.run("before-insert", u),
		(u.element.innerHTML = u.highlightedCode),
		i.hooks.run("after-highlight", u),
		i.hooks.run("complete", u),
		t && t.call(u.element));
});
/** @line 660 */
(function (text, grammar, language) {
	var env = {
		code: text,
		grammar,
		language,
	};
	_.hooks.run("before-tokenize", env);
	if (!env.grammar) {
		throw new Error('The language "' + env.language + '" has no grammar.');
	}
	env.tokens = _.tokenize(env.code, env.grammar);
	_.hooks.run("after-tokenize", env);
	return Token.stringify(_.util.encode(env.tokens), env.language);
});
/** @line 660 */
(function (a, e, t) {
	var n = { code: a, grammar: e, language: t };
	if ((i.hooks.run("before-tokenize", n), !n.grammar))
		throw new Error('The language "' + n.language + '" has no grammar.');
	return (
		(n.tokens = i.tokenize(n.code, n.grammar)),
		i.hooks.run("after-tokenize", n),
		b.stringify(i.util.encode(n.tokens), n.language)
	);
});
/** @line 660 */
(function (e, t, a) {
	var n = { code: e, grammar: t, language: a };
	if ((r.hooks.run("before-tokenize", n), !n.grammar))
		throw Error('The language "' + n.language + '" has no grammar.');
	return (
		(n.tokens = r.tokenize(n.code, n.grammar)),
		r.hooks.run("after-tokenize", n),
		s.stringify(r.util.encode(n.tokens), n.language)
	);
});
/** @line 699 */
(function (text, grammar) {
	var rest = grammar.rest;
	if (rest) {
		for (var token in rest) {
			grammar[token] = rest[token];
		}
		delete grammar.rest;
	}
	var tokenList = new LinkedList();
	addAfter(tokenList, tokenList.head, text);
	matchGrammar(text, tokenList, grammar, tokenList.head, 0);
	return toArray(tokenList);
});
/** @line 699 */
(function (a, e) {
	var t = e.rest;
	if (t) {
		for (var n in t) e[n] = t[n];
		delete e.rest;
	}
	var r = new T();
	return (S(r, r.head, a), C(a, r, e, r.head, 0), L(r));
});
/** @line 699 */
(function (e, t) {
	var a = t.rest;
	if (a) {
		for (var n in a) t[n] = a[n];
		delete t.rest;
	}
	var u = new o();
	return (
		l(u, u.head, e),
		(function e(t, a, n, o, u, c) {
			for (var g in n)
				if (n.hasOwnProperty(g) && n[g]) {
					var d = n[g];
					d = Array.isArray(d) ? d : [d];
					for (var p = 0; p < d.length; ++p) {
						if (c && c.cause == g + "," + p) return;
						var h = d[p],
							f = h.inside,
							m = !!h.lookbehind,
							b = !!h.greedy,
							v = h.alias;
						if (b && !h.pattern.global) {
							var y = h.pattern.toString().match(/[imsuy]*$/)[0];
							h.pattern = RegExp(h.pattern.source, y + "g");
						}
						for (
							var F = h.pattern || h, x = o.next, k = u;
							x !== a.tail && (!c || !(k >= c.reach));
							k += x.value.length, x = x.next
						) {
							var w,
								A = x.value;
							if (a.length > t.length) return;
							if (!(A instanceof s)) {
								var $ = 1;
								if (b) {
									if (!(w = i(F, k, t, m)) || w.index >= t.length) break;
									var S = w.index,
										E = w.index + w[0].length,
										j = k;
									for (j += x.value.length; S >= j;) j += (x = x.next).value.length;
									if (((j -= x.value.length), (k = j), x.value instanceof s)) continue;
									for (var _ = x; _ !== a.tail && (j < E || "string" == typeof _.value); _ = _.next)
										($++, (j += _.value.length));
									($--, (A = t.slice(k, j)), (w.index -= k));
								} else if (!(w = i(F, 0, A, m))) continue;
								var S = w.index,
									O = w[0],
									P = A.slice(0, S),
									C = A.slice(S + O.length),
									L = k + A.length;
								c && L > c.reach && (c.reach = L);
								var z = x.prev;
								if (
									(P && ((z = l(a, z, P)), (k += P.length)),
									(function (e, t, a) {
										for (var n = t.next, r = 0; r < a && n !== e.tail; r++) n = n.next;
										((t.next = n), (n.prev = t), (e.length -= r));
									})(a, z, $),
									(x = l(a, z, new s(g, f ? r.tokenize(O, f) : O, v, O))),
									C && l(a, x, C),
									$ > 1)
								) {
									var T = { cause: g + "," + p, reach: L };
									(e(t, a, n, x.prev, k, T), c && T.reach > c.reach && (c.reach = T.reach));
								}
							}
						}
					}
				}
		})(e, u, t, u.head, 0),
		(function (e) {
			for (var t = [], a = e.head.next; a !== e.tail;) (t.push(a.value), (a = a.next));
			return t;
		})(u)
	);
});
/** @line 737 */
(function (name, callback) {
	var hooks = _.hooks.all;
	hooks[name] = hooks[name] || [];
	hooks[name].push(callback);
});
/** @line 737 */
(function (a, e) {
	var t = i.hooks.all;
	((t[a] = t[a] || []), t[a].push(e));
});
/** @line 754 */
(function (name, env) {
	var callbacks = _.hooks.all[name];
	if (!callbacks || !callbacks.length) {
		return;
	}
	for (var i = 0, callback; (callback = callbacks[i++]);) {
		callback(env);
	}
});
/** @line 754 */
(function (a, e) {
	var t = i.hooks.all[a];
	if (!(!t || !t.length)) for (var n = 0, r; (r = t[n++]);) r(e);
});
/** @line 754 */
(function (e, t) {
	var a = r.hooks.all[e];
	if (a && a.length) for (var n, s = 0; (n = a[s++]);) n(t);
});
/** @line 788 */
(function Token(type, content, alias, matchedStr) {
	this.type = type;
	this.content = content;
	this.alias = alias;
	this.length = (matchedStr || "").length | 0;
});
/** @line 788 */
(function b(a, e, t, n) {
	((this.type = a), (this.content = e), (this.alias = t), (this.length = (n || "").length | 0));
});
/** @line 788 */
(function s(e, t, a, n) {
	((this.type = e), (this.content = t), (this.alias = a), (this.length = 0 | (n || "").length));
});
/** @line 848 */
(function stringify(o, language) {
	if (typeof o == "string") {
		return o;
	}
	if (Array.isArray(o)) {
		var s = "";
		o.forEach(function (e) {
			s += stringify(e, language);
		});
		return s;
	}
	var env = {
		type: o.type,
		content: stringify(o.content, language),
		tag: "span",
		classes: ["token", o.type],
		attributes: {},
		language,
	};
	var aliases = o.alias;
	if (aliases) {
		if (Array.isArray(aliases)) {
			Array.prototype.push.apply(env.classes, aliases);
		} else {
			env.classes.push(aliases);
		}
	}
	_.hooks.run("wrap", env);
	var attributes = "";
	for (var name in env.attributes) {
		attributes += " " + name + '="' + (env.attributes[name] || "").replace(/"/g, "&quot;") + '"';
	}
	return (
		"<" +
		env.tag +
		' class="' +
		env.classes.join(" ") +
		'"' +
		attributes +
		">" +
		env.content +
		"</" +
		env.tag +
		">"
	);
});
/** @line 848 */
(function a(e, t) {
	if (typeof e == "string") return e;
	if (Array.isArray(e)) {
		var n = "";
		return (
			e.forEach(function (f) {
				n += a(f, t);
			}),
			n
		);
	}
	var r = {
			type: e.type,
			content: a(e.content, t),
			tag: "span",
			classes: ["token", e.type],
			attributes: {},
			language: t,
		},
		l = e.alias;
	(l && (Array.isArray(l) ? Array.prototype.push.apply(r.classes, l) : r.classes.push(l)),
		i.hooks.run("wrap", r));
	var g = "";
	for (var u in r.attributes)
		g += " " + u + '="' + (r.attributes[u] || "").replace(/"/g, "&quot;") + '"';
	return (
		"<" + r.tag + ' class="' + r.classes.join(" ") + '"' + g + ">" + r.content + "</" + r.tag + ">"
	);
});
/** @line 848 */
(function e(t, a) {
	if ("string" == typeof t) return t;
	if (Array.isArray(t)) {
		var n = "";
		return (
			t.forEach(function (t) {
				n += e(t, a);
			}),
			n
		);
	}
	var s = {
			type: t.type,
			content: e(t.content, a),
			tag: "span",
			classes: ["token", t.type],
			attributes: {},
			language: a,
		},
		i = t.alias;
	(i && (Array.isArray(i) ? Array.prototype.push.apply(s.classes, i) : s.classes.push(i)),
		r.hooks.run("wrap", s));
	var o = "";
	for (var l in s.attributes)
		o += " " + l + '="' + (s.attributes[l] || "").replace(/"/g, "&quot;") + '"';
	return (
		"<" + s.tag + ' class="' + s.classes.join(" ") + '"' + o + ">" + s.content + "</" + s.tag + ">"
	);
});
/** @line 895 */
(function matchPattern(pattern, pos, text, lookbehind) {
	pattern.lastIndex = pos;
	var match = pattern.exec(text);
	if (match && lookbehind && match[1]) {
		var lookbehindLength = match[1].length;
		match.index += lookbehindLength;
		match[0] = match[0].slice(lookbehindLength);
	}
	return match;
});
/** @line 895 */
(function $(a, e, t, n) {
	a.lastIndex = e;
	var r = a.exec(t);
	if (r && n && r[1]) {
		var l = r[1].length;
		((r.index += l), (r[0] = r[0].slice(l)));
	}
	return r;
});
/** @line 921 */
(function matchGrammar(text, tokenList, grammar, startNode, startPos, rematch) {
	for (var token in grammar) {
		if (!grammar.hasOwnProperty(token) || !grammar[token]) {
			continue;
		}
		var patterns = grammar[token];
		patterns = Array.isArray(patterns) ? patterns : [patterns];
		for (var j = 0; j < patterns.length; ++j) {
			if (rematch && rematch.cause == token + "," + j) {
				return;
			}
			var patternObj = patterns[j];
			var inside = patternObj.inside;
			var lookbehind = !!patternObj.lookbehind;
			var greedy = !!patternObj.greedy;
			var alias = patternObj.alias;
			if (greedy && !patternObj.pattern.global) {
				var flags = patternObj.pattern.toString().match(/[imsuy]*$/)[0];
				patternObj.pattern = RegExp(patternObj.pattern.source, flags + "g");
			}
			var pattern = patternObj.pattern || patternObj;
			for (
				var currentNode = startNode.next, pos = startPos;
				currentNode !== tokenList.tail;
				pos += currentNode.value.length, currentNode = currentNode.next
			) {
				if (rematch && pos >= rematch.reach) {
					break;
				}
				var str = currentNode.value;
				if (tokenList.length > text.length) {
					return;
				}
				if (str instanceof Token) {
					continue;
				}
				var removeCount = 1;
				var match;
				if (greedy) {
					match = matchPattern(pattern, pos, text, lookbehind);
					if (!match || match.index >= text.length) {
						break;
					}
					var from = match.index;
					var to = match.index + match[0].length;
					var p = pos;
					p += currentNode.value.length;
					while (from >= p) {
						currentNode = currentNode.next;
						p += currentNode.value.length;
					}
					p -= currentNode.value.length;
					pos = p;
					if (currentNode.value instanceof Token) {
						continue;
					}
					for (
						var k = currentNode;
						k !== tokenList.tail && (p < to || typeof k.value === "string");
						k = k.next
					) {
						removeCount++;
						p += k.value.length;
					}
					removeCount--;
					str = text.slice(pos, p);
					match.index -= pos;
				} else {
					match = matchPattern(pattern, 0, str, lookbehind);
					if (!match) {
						continue;
					}
				}
				var from = match.index;
				var matchStr = match[0];
				var before = str.slice(0, from);
				var after = str.slice(from + matchStr.length);
				var reach = pos + str.length;
				if (rematch && reach > rematch.reach) {
					rematch.reach = reach;
				}
				var removeFrom = currentNode.prev;
				if (before) {
					removeFrom = addAfter(tokenList, removeFrom, before);
					pos += before.length;
				}
				removeRange(tokenList, removeFrom, removeCount);
				var wrapped = new Token(
					token,
					inside ? _.tokenize(matchStr, inside) : matchStr,
					alias,
					matchStr,
				);
				currentNode = addAfter(tokenList, removeFrom, wrapped);
				if (after) {
					addAfter(tokenList, currentNode, after);
				}
				if (removeCount > 1) {
					var nestedRematch = {
						cause: token + "," + j,
						reach,
					};
					matchGrammar(text, tokenList, grammar, currentNode.prev, pos, nestedRematch);
					if (rematch && nestedRematch.reach > rematch.reach) {
						rematch.reach = nestedRematch.reach;
					}
				}
			}
		}
	}
});
/** @line 921 */
(function C(a, e, t, n, r, l) {
	for (var g in t)
		if (!(!t.hasOwnProperty(g) || !t[g])) {
			var u = t[g];
			u = Array.isArray(u) ? u : [u];
			for (var f = 0; f < u.length; ++f) {
				if (l && l.cause == g + "," + f) return;
				var m = u[f],
					w = m.inside,
					G = !!m.lookbehind,
					q = !!m.greedy,
					X = m.alias;
				if (q && !m.pattern.global) {
					var Y = m.pattern.toString().match(/[imsuy]*$/)[0];
					m.pattern = RegExp(m.pattern.source, Y + "g");
				}
				for (
					var U = m.pattern || m, y = n.next, A = r;
					y !== e.tail && !(l && A >= l.reach);
					A += y.value.length, y = y.next
				) {
					var E = y.value;
					if (e.length > a.length) return;
					if (!(E instanceof b)) {
						var I = 1,
							x;
						if (q) {
							if (((x = $(U, A, a, G)), !x || x.index >= a.length)) break;
							var P = x.index,
								J = x.index + x[0].length,
								k = A;
							for (k += y.value.length; P >= k;) ((y = y.next), (k += y.value.length));
							if (((k -= y.value.length), (A = k), y.value instanceof b)) continue;
							for (var _ = y; _ !== e.tail && (k < J || typeof _.value == "string"); _ = _.next)
								(I++, (k += _.value.length));
							(I--, (E = a.slice(A, k)), (x.index -= A));
						} else if (((x = $(U, 0, E, G)), !x)) continue;
						var P = x.index,
							z = x[0],
							O = E.slice(0, P),
							Z = E.slice(P + z.length),
							j = A + E.length;
						l && j > l.reach && (l.reach = j);
						var D = y.prev;
						(O && ((D = S(e, D, O)), (A += O.length)), R(e, D, I));
						var N = new b(g, w ? i.tokenize(z, w) : z, X, z);
						if (((y = S(e, D, N)), Z && S(e, y, Z), I > 1)) {
							var H = { cause: g + "," + f, reach: j };
							(C(a, e, t, y.prev, A, H), l && H.reach > l.reach && (l.reach = H.reach));
						}
					}
				}
			}
		}
});
/** @line 1081 */
(function LinkedList() {
	var head = { value: null, prev: null, next: null };
	var tail = { value: null, prev: head, next: null };
	head.next = tail;
	this.head = head;
	this.tail = tail;
	this.length = 0;
});
/** @line 1081 */
(function T() {
	var a = { value: null, prev: null, next: null },
		e = { value: null, prev: a, next: null };
	((a.next = e), (this.head = a), (this.tail = e), (this.length = 0));
});
/** @line 1104 */
(function addAfter(list, node, value) {
	var next = node.next;
	var newNode = { value, prev: node, next };
	node.next = newNode;
	next.prev = newNode;
	list.length++;
	return newNode;
});
/** @line 1104 */
(function S(a, e, t) {
	var n = e.next,
		r = { value: t, prev: e, next: n };
	return ((e.next = r), (n.prev = r), a.length++, r);
});
/** @line 1123 */
(function removeRange(list, node, count) {
	var next = node.next;
	for (var i = 0; i < count && next !== list.tail; i++) {
		next = next.next;
	}
	node.next = next;
	next.prev = node;
	list.length -= i;
});
/** @line 1137 */
(function toArray(list) {
	var array = [];
	var node = list.head.next;
	while (node !== list.tail) {
		array.push(node.value);
		node = node.next;
	}
	return array;
});
/** @line 1156 */
(function (evt) {
	var message = JSON.parse(evt.data);
	var lang2 = message.language;
	var code = message.code;
	var immediateClose = message.immediateClose;
	_self2.postMessage(_.highlight(code, _.languages[lang2], lang2));
	if (immediateClose) {
		_self2.close();
	}
});
/** @line 1156 */
(function (a) {
	var e = JSON.parse(a.data),
		t = e.language,
		n = e.code,
		r = e.immediateClose;
	(o.postMessage(i.highlight(n, i.languages[t], t)), r && o.close());
});
/** @line 1378 */
(function addInlined(tagName, lang) {
	var includedCdataInside = {};
	includedCdataInside["language-" + lang] = {
		pattern: /(^<!\[CDATA\[)[\s\S]+?(?=\]\]>$)/i,
		lookbehind: true,
		inside: Prism.languages[lang],
	};
	includedCdataInside["cdata"] = /^<!\[CDATA\[|\]\]>$/i;
	var inside = {
		"included-cdata": {
			pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i,
			inside: includedCdataInside,
		},
	};
	inside["language-" + lang] = {
		pattern: /[\s\S]+/,
		inside: Prism.languages[lang],
	};
	var def = {};
	def[tagName] = {
		pattern: RegExp(
			/(<__[^>]*>)(?:<!\[CDATA\[(?:[^\]]|\](?!\]>))*\]\]>|(?!<!\[CDATA\[)[\s\S])*?(?=<\/__>)/.source.replace(
				/__/g,
				function () {
					return tagName;
				},
			),
			"i",
		),
		lookbehind: true,
		greedy: true,
		inside,
	};
	Prism.languages.insertBefore("markup", "cdata", def);
});
/** @line 1378 */
(function (c, p) {
	var F = {};
	((F["language-" + p] = {
		pattern: /(^<!\[CDATA\[)[\s\S]+?(?=\]\]>$)/i,
		lookbehind: !0,
		inside: s.languages[p],
	}),
		(F.cdata = /^<!\[CDATA\[|\]\]>$/i));
	var i = { "included-cdata": { pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i, inside: F } };
	i["language-" + p] = { pattern: /[\s\S]+/, inside: s.languages[p] };
	var b = {};
	((b[c] = {
		pattern: RegExp(
			/(<__[^>]*>)(?:<!\[CDATA\[(?:[^\]]|\](?!\]>))*\]\]>|(?!<!\[CDATA\[)[\s\S])*?(?=<\/__>)/.source.replace(
				/__/g,
				function () {
					return c;
				},
			),
			"i",
		),
		lookbehind: !0,
		greedy: !0,
		inside: i,
	}),
		s.languages.insertBefore("markup", "cdata", b));
});
/** @line 1421 */
(function (attrName, lang) {
	Prism.languages.markup.tag.inside["special-attr"].push({
		pattern: RegExp(
			/(^|["'\s])/.source +
				"(?:" +
				attrName +
				")" +
				/\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))/.source,
			"i",
		),
		lookbehind: true,
		inside: {
			"attr-name": /^[^\s=]+/,
			"attr-value": {
				pattern: /=[\s\S]+/,
				inside: {
					value: {
						pattern: /(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,
						lookbehind: true,
						alias: [lang, "language-" + lang],
						inside: Prism.languages[lang],
					},
					punctuation: [
						{
							pattern: /^=/,
							alias: "attr-equals",
						},
						/"|'/,
					],
				},
			},
		},
	});
});
/** @line 1421 */
(function (o, c) {
	s.languages.markup.tag.inside["special-attr"].push({
		pattern: RegExp(
			/(^|["'\s])/.source +
				"(?:" +
				o +
				")" +
				/\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))/.source,
			"i",
		),
		lookbehind: !0,
		inside: {
			"attr-name": /^[^\s=]+/,
			"attr-value": {
				pattern: /=[\s\S]+/,
				inside: {
					value: {
						pattern: /(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,
						lookbehind: !0,
						alias: [c, "language-" + c],
						inside: s.languages[c],
					},
					punctuation: [{ pattern: /^=/, alias: "attr-equals" }, /"|'/],
				},
			},
		},
	});
});
/** @line 1467 */
(function (Prism2) {
	var string = /(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;
	Prism2.languages.css = {
		comment: /\/\*[\s\S]*?\*\//,
		atrule: {
			pattern: RegExp(
				"@[\\w-](?:" +
					/[^;{\s"']|\s+(?!\s)/.source +
					"|" +
					string.source +
					")*?" +
					/(?:;|(?=\s*\{))/.source,
			),
			inside: {
				rule: /^@[\w-]+/,
				"selector-function-argument": {
					pattern:
						/(\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,
					lookbehind: true,
					alias: "selector",
				},
				keyword: {
					pattern: /(^|[^\w-])(?:and|not|only|or)(?![\w-])/,
					lookbehind: true,
				},
				// See rest below
			},
		},
		url: {
			// https://drafts.csswg.org/css-values-3/#urls
			pattern: RegExp(
				"\\burl\\((?:" + string.source + "|" + /(?:[^\\\r\n()"']|\\[\s\S])*/.source + ")\\)",
				"i",
			),
			greedy: true,
			inside: {
				function: /^url/i,
				punctuation: /^\(|\)$/,
				string: {
					pattern: RegExp("^" + string.source + "$"),
					alias: "url",
				},
			},
		},
		selector: {
			pattern: RegExp(
				`(^|[{}\\s])[^{}\\s](?:[^{};"'\\s]|\\s+(?![\\s{])|` + string.source + ")*(?=\\s*\\{)",
			),
			lookbehind: true,
		},
		string: {
			pattern: string,
			greedy: true,
		},
		property: {
			pattern: /(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,
			lookbehind: true,
		},
		important: /!important\b/i,
		function: {
			pattern: /(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i,
			lookbehind: true,
		},
		punctuation: /[(){};:,]/,
	};
	Prism2.languages.css["atrule"].inside.rest = Prism2.languages.css;
	var markup = Prism2.languages.markup;
	if (markup) {
		markup.tag.addInlined("style", "css");
		markup.tag.addAttribute("style", "css");
	}
});
/** @line 1467 */
(function (o) {
	var c = /(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;
	((o.languages.css = {
		comment: /\/\*[\s\S]*?\*\//,
		atrule: {
			pattern: RegExp(
				"@[\\w-](?:" +
					/[^;{\s"']|\s+(?!\s)/.source +
					"|" +
					c.source +
					")*?" +
					/(?:;|(?=\s*\{))/.source,
			),
			inside: {
				rule: /^@[\w-]+/,
				"selector-function-argument": {
					pattern:
						/(\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,
					lookbehind: !0,
					alias: "selector",
				},
				keyword: { pattern: /(^|[^\w-])(?:and|not|only|or)(?![\w-])/, lookbehind: !0 },
			},
		},
		url: {
			pattern: RegExp(
				"\\burl\\((?:" + c.source + "|" + /(?:[^\\\r\n()"']|\\[\s\S])*/.source + ")\\)",
				"i",
			),
			greedy: !0,
			inside: {
				function: /^url/i,
				punctuation: /^\(|\)$/,
				string: { pattern: RegExp("^" + c.source + "$"), alias: "url" },
			},
		},
		selector: {
			pattern: RegExp(
				`(^|[{}\\s])[^{}\\s](?:[^{};"'\\s]|\\s+(?![\\s{])|` + c.source + ")*(?=\\s*\\{)",
			),
			lookbehind: !0,
		},
		string: { pattern: c, greedy: !0 },
		property: {
			pattern: /(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,
			lookbehind: !0,
		},
		important: /!important\b/i,
		function: { pattern: /(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i, lookbehind: !0 },
		punctuation: /[(){};:,]/,
	}),
		(o.languages.css.atrule.inside.rest = o.languages.css));
	var p = o.languages.markup;
	p && (p.tag.addInlined("style", "css"), p.tag.addAttribute("style", "css"));
});
/** @line 1752 */
(function () {
	if (typeof Prism === "undefined" || typeof document === "undefined") {
		return;
	}
	if (!Element.prototype.matches) {
		Element.prototype.matches =
			Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector;
	}
	var LOADING_MESSAGE = "Loading\u2026";
	var FAILURE_MESSAGE = function (status, message) {
		return "\u2716 Error " + status + " while fetching file: " + message;
	};
	var FAILURE_EMPTY_MESSAGE = "\u2716 Error: File does not exist or is empty";
	var EXTENSIONS = {
		js: "javascript",
		py: "python",
		rb: "ruby",
		ps1: "powershell",
		psm1: "powershell",
		sh: "bash",
		bat: "batch",
		h: "c",
		tex: "latex",
	};
	var STATUS_ATTR = "data-src-status";
	var STATUS_LOADING = "loading";
	var STATUS_LOADED = "loaded";
	var STATUS_FAILED = "failed";
	var SELECTOR =
		"pre[data-src]:not([" +
		STATUS_ATTR +
		'="' +
		STATUS_LOADED +
		'"]):not([' +
		STATUS_ATTR +
		'="' +
		STATUS_LOADING +
		'"])';
	function loadFile(src, success, error) {
		var xhr = new XMLHttpRequest();
		xhr.open("GET", src, true);
		xhr.onreadystatechange = function () {
			if (xhr.readyState == 4) {
				if (xhr.status < 400 && xhr.responseText) {
					success(xhr.responseText);
				} else {
					if (xhr.status >= 400) {
						error(FAILURE_MESSAGE(xhr.status, xhr.statusText));
					} else {
						error(FAILURE_EMPTY_MESSAGE);
					}
				}
			}
		};
		xhr.send(null);
	}
	function parseRange(range) {
		var m = /^\s*(\d+)\s*(?:(,)\s*(?:(\d+)\s*)?)?$/.exec(range || "");
		if (m) {
			var start = Number(m[1]);
			var comma = m[2];
			var end = m[3];
			if (!comma) {
				return [start, start];
			}
			if (!end) {
				return [start, void 0];
			}
			return [start, Number(end)];
		}
		return void 0;
	}
	Prism.hooks.add("before-highlightall", function (env) {
		env.selector += ", " + SELECTOR;
	});
	Prism.hooks.add("before-sanity-check", function (env) {
		var pre =
			/** @type {HTMLPreElement} */
			env.element;
		if (pre.matches(SELECTOR)) {
			env.code = "";
			pre.setAttribute(STATUS_ATTR, STATUS_LOADING);
			var code = pre.appendChild(document.createElement("CODE"));
			code.textContent = LOADING_MESSAGE;
			var src = pre.getAttribute("data-src");
			var language = env.language;
			if (language === "none") {
				var extension = (/\.(\w+)$/.exec(src) || [, "none"])[1];
				language = EXTENSIONS[extension] || extension;
			}
			Prism.util.setLanguage(code, language);
			Prism.util.setLanguage(pre, language);
			var autoloader = Prism.plugins.autoloader;
			if (autoloader) {
				autoloader.loadLanguages(language);
			}
			loadFile(
				src,
				function (text) {
					pre.setAttribute(STATUS_ATTR, STATUS_LOADED);
					var range = parseRange(pre.getAttribute("data-range"));
					if (range) {
						var lines = text.split(/\r\n?|\n/g);
						var start = range[0];
						var end = range[1] == null ? lines.length : range[1];
						if (start < 0) {
							start += lines.length;
						}
						start = Math.max(0, Math.min(start - 1, lines.length));
						if (end < 0) {
							end += lines.length;
						}
						end = Math.max(0, Math.min(end, lines.length));
						text = lines.slice(start, end).join("\n");
						if (!pre.hasAttribute("data-start")) {
							pre.setAttribute("data-start", String(start + 1));
						}
					}
					code.textContent = text;
					Prism.highlightElement(code);
				},
				function (error) {
					pre.setAttribute(STATUS_ATTR, STATUS_FAILED);
					code.textContent = error;
				},
			);
		}
	});
	Prism.plugins.fileHighlight = {
		/**
		 * Executes the File Highlight plugin for all matching `pre` elements under the given container.
		 *
		 * Note: Elements which are already loaded or currently loading will not be touched by this method.
		 *
		 * @param {ParentNode} [container=document]
		 */
		highlight: function highlight(container) {
			var elements = (container || document).querySelectorAll(SELECTOR);
			for (var i = 0, element; (element = elements[i++]);) {
				Prism.highlightElement(element);
			}
		},
	};
	var logged = false;
	Prism.fileHighlight = function () {
		if (!logged) {
			console.warn(
				"Prism.fileHighlight is deprecated. Use `Prism.plugins.fileHighlight.highlight` instead.",
			);
			logged = true;
		}
		Prism.plugins.fileHighlight.highlight.apply(this, arguments);
	};
});
/** @line 1752 */
(function () {
	if (typeof s > "u" || typeof document > "u") return;
	Element.prototype.matches ||
		(Element.prototype.matches =
			Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector);
	var o = "Loading\u2026",
		c = function (h, d) {
			return "\u2716 Error " + h + " while fetching file: " + d;
		},
		p = "\u2716 Error: File does not exist or is empty",
		F = {
			js: "javascript",
			py: "python",
			rb: "ruby",
			ps1: "powershell",
			psm1: "powershell",
			sh: "bash",
			bat: "batch",
			h: "c",
			tex: "latex",
		},
		i = "data-src-status",
		b = "loading",
		$ = "loaded",
		C = "failed",
		T = "pre[data-src]:not([" + i + '="' + $ + '"]):not([' + i + '="' + b + '"])';
	function S(h, d, v) {
		var a = new XMLHttpRequest();
		(a.open("GET", h, !0),
			(a.onreadystatechange = function () {
				a.readyState == 4 &&
					(a.status < 400 && a.responseText
						? d(a.responseText)
						: a.status >= 400
							? v(c(a.status, a.statusText))
							: v(p));
			}),
			a.send(null));
	}
	function R(h) {
		var d = /^\s*(\d+)\s*(?:(,)\s*(?:(\d+)\s*)?)?$/.exec(h || "");
		if (d) {
			var v = Number(d[1]),
				a = d[2],
				e = d[3];
			return a ? (e ? [v, Number(e)] : [v, void 0]) : [v, v];
		}
	}
	(s.hooks.add("before-highlightall", function (h) {
		h.selector += ", " + T;
	}),
		s.hooks.add("before-sanity-check", function (h) {
			var d = h.element;
			if (d.matches(T)) {
				((h.code = ""), d.setAttribute(i, b));
				var v = d.appendChild(document.createElement("CODE"));
				v.textContent = o;
				var a = d.getAttribute("data-src"),
					e = h.language;
				if (e === "none") {
					var t = (/\.(\w+)$/.exec(a) || [, "none"])[1];
					e = F[t] || t;
				}
				(s.util.setLanguage(v, e), s.util.setLanguage(d, e));
				var n = s.plugins.autoloader;
				(n && n.loadLanguages(e),
					S(
						a,
						function (r) {
							d.setAttribute(i, $);
							var l = R(d.getAttribute("data-range"));
							if (l) {
								var g = r.split(/\r\n?|\n/g),
									u = l[0],
									f = l[1] == null ? g.length : l[1];
								(u < 0 && (u += g.length),
									(u = Math.max(0, Math.min(u - 1, g.length))),
									f < 0 && (f += g.length),
									(f = Math.max(0, Math.min(f, g.length))),
									(r = g.slice(u, f).join(`
`)),
									d.hasAttribute("data-start") || d.setAttribute("data-start", String(u + 1)));
							}
							((v.textContent = r), s.highlightElement(v));
						},
						function (r) {
							(d.setAttribute(i, C), (v.textContent = r));
						},
					));
			}
		}),
		(s.plugins.fileHighlight = {
			highlight: function (d) {
				for (var v = (d || document).querySelectorAll(T), a = 0, e; (e = v[a++]);)
					s.highlightElement(e);
			},
		}));
	var L = !1;
	s.fileHighlight = function () {
		(L ||
			(console.warn(
				"Prism.fileHighlight is deprecated. Use `Prism.plugins.fileHighlight.highlight` instead.",
			),
			(L = !0)),
			s.plugins.fileHighlight.highlight.apply(this, arguments));
	};
});
/** @line 1796 */
(function loadFile(src, success, error) {
	var xhr = new XMLHttpRequest();
	xhr.open("GET", src, true);
	xhr.onreadystatechange = function () {
		if (xhr.readyState == 4) {
			if (xhr.status < 400 && xhr.responseText) {
				success(xhr.responseText);
			} else {
				if (xhr.status >= 400) {
					error(FAILURE_MESSAGE(xhr.status, xhr.statusText));
				} else {
					error(FAILURE_EMPTY_MESSAGE);
				}
			}
		}
	};
	xhr.send(null);
});
/** @line 1796 */
(function S(h, d, v) {
	var a = new XMLHttpRequest();
	(a.open("GET", h, !0),
		(a.onreadystatechange = function () {
			a.readyState == 4 &&
				(a.status < 400 && a.responseText
					? d(a.responseText)
					: a.status >= 400
						? v(c(a.status, a.statusText))
						: v(p));
		}),
		a.send(null));
});
/** @line 1799 */
(function () {
	if (xhr.readyState == 4) {
		if (xhr.status < 400 && xhr.responseText) {
			success(xhr.responseText);
		} else {
			if (xhr.status >= 400) {
				error(FAILURE_MESSAGE(xhr.status, xhr.statusText));
			} else {
				error(FAILURE_EMPTY_MESSAGE);
			}
		}
	}
});
/** @line 1799 */
(function () {
	a.readyState == 4 &&
		(a.status < 400 && a.responseText
			? d(a.responseText)
			: a.status >= 400
				? v(c(a.status, a.statusText))
				: v(p));
});
/** @line 1799 */
(function () {
	var e;
	4 == c.readyState &&
		(c.status < 400 && c.responseText
			? l(c.responseText)
			: c.status >= 400
				? u(((e = c.status), "✖ Error " + e + " while fetching file: " + c.statusText))
				: u("✖ Error: File does not exist or is empty"));
});
/** @line 1823 */
(function parseRange(range) {
	var m = /^\s*(\d+)\s*(?:(,)\s*(?:(\d+)\s*)?)?$/.exec(range || "");
	if (m) {
		var start = Number(m[1]);
		var comma = m[2];
		var end = m[3];
		if (!comma) {
			return [start, start];
		}
		if (!end) {
			return [start, void 0];
		}
		return [start, Number(end)];
	}
	return void 0;
});
/** @line 1845 */
(function (env) {
	var pre =
		/** @type {HTMLPreElement} */
		env.element;
	if (pre.matches(SELECTOR)) {
		env.code = "";
		pre.setAttribute(STATUS_ATTR, STATUS_LOADING);
		var code = pre.appendChild(document.createElement("CODE"));
		code.textContent = LOADING_MESSAGE;
		var src = pre.getAttribute("data-src");
		var language = env.language;
		if (language === "none") {
			var extension = (/\.(\w+)$/.exec(src) || [, "none"])[1];
			language = EXTENSIONS[extension] || extension;
		}
		Prism.util.setLanguage(code, language);
		Prism.util.setLanguage(pre, language);
		var autoloader = Prism.plugins.autoloader;
		if (autoloader) {
			autoloader.loadLanguages(language);
		}
		loadFile(
			src,
			function (text) {
				pre.setAttribute(STATUS_ATTR, STATUS_LOADED);
				var range = parseRange(pre.getAttribute("data-range"));
				if (range) {
					var lines = text.split(/\r\n?|\n/g);
					var start = range[0];
					var end = range[1] == null ? lines.length : range[1];
					if (start < 0) {
						start += lines.length;
					}
					start = Math.max(0, Math.min(start - 1, lines.length));
					if (end < 0) {
						end += lines.length;
					}
					end = Math.max(0, Math.min(end, lines.length));
					text = lines.slice(start, end).join("\n");
					if (!pre.hasAttribute("data-start")) {
						pre.setAttribute("data-start", String(start + 1));
					}
				}
				code.textContent = text;
				Prism.highlightElement(code);
			},
			function (error) {
				pre.setAttribute(STATUS_ATTR, STATUS_FAILED);
				code.textContent = error;
			},
		);
	}
});
/** @line 1845 */
(function (h) {
	var d = h.element;
	if (d.matches(T)) {
		((h.code = ""), d.setAttribute(i, b));
		var v = d.appendChild(document.createElement("CODE"));
		v.textContent = o;
		var a = d.getAttribute("data-src"),
			e = h.language;
		if (e === "none") {
			var t = (/\.(\w+)$/.exec(a) || [, "none"])[1];
			e = F[t] || t;
		}
		(s.util.setLanguage(v, e), s.util.setLanguage(d, e));
		var n = s.plugins.autoloader;
		(n && n.loadLanguages(e),
			S(
				a,
				function (r) {
					d.setAttribute(i, $);
					var l = R(d.getAttribute("data-range"));
					if (l) {
						var g = r.split(/\r\n?|\n/g),
							u = l[0],
							f = l[1] == null ? g.length : l[1];
						(u < 0 && (u += g.length),
							(u = Math.max(0, Math.min(u - 1, g.length))),
							f < 0 && (f += g.length),
							(f = Math.max(0, Math.min(f, g.length))),
							(r = g.slice(u, f).join(`
`)),
							d.hasAttribute("data-start") || d.setAttribute("data-start", String(u + 1)));
					}
					((v.textContent = r), s.highlightElement(v));
				},
				function (r) {
					(d.setAttribute(i, C), (v.textContent = r));
				},
			));
	}
});
/** @line 1845 */
(function (i) {
	var o = i.element;
	if (o.matches(s)) {
		((i.code = ""), o.setAttribute(t, a));
		var l,
			u,
			c,
			g = o.appendChild(document.createElement("CODE"));
		g.textContent = "Loading…";
		var d = o.getAttribute("data-src"),
			p = i.language;
		if ("none" === p) {
			var h = (/\.(\w+)$/.exec(d) || [, "none"])[1];
			p = e[h] || h;
		}
		(r.util.setLanguage(g, p), r.util.setLanguage(o, p));
		var f = r.plugins.autoloader;
		(f && f.loadLanguages(p),
			(l = function (e) {
				o.setAttribute(t, n);
				var a = (function (e) {
					var t = /^\s*(\d+)\s*(?:(,)\s*(?:(\d+)\s*)?)?$/.exec(e || "");
					if (t) {
						var a = Number(t[1]),
							n = t[2],
							r = t[3];
						return n ? (r ? [a, Number(r)] : [a, void 0]) : [a, a];
					}
				})(o.getAttribute("data-range"));
				if (a) {
					var s = e.split(/\r\n?|\n/g),
						i = a[0],
						l = null == a[1] ? s.length : a[1];
					(i < 0 && (i += s.length),
						(i = Math.max(0, Math.min(i - 1, s.length))),
						l < 0 && (l += s.length),
						(l = Math.max(0, Math.min(l, s.length))),
						(e = s.slice(i, l).join("\n")),
						o.hasAttribute("data-start") || o.setAttribute("data-start", String(i + 1)));
				}
				((g.textContent = e), r.highlightElement(g));
			}),
			(u = function (e) {
				(o.setAttribute(t, "failed"), (g.textContent = e));
			}),
			(c = new XMLHttpRequest()).open("GET", d, !0),
			(c.onreadystatechange = function () {
				var e;
				4 == c.readyState &&
					(c.status < 400 && c.responseText
						? l(c.responseText)
						: c.status >= 400
							? u(((e = c.status), "✖ Error " + e + " while fetching file: " + c.statusText))
							: u("✖ Error: File does not exist or is empty"));
			}),
			c.send(null));
	}
});
/** @line 1879 */
(function (text) {
	pre.setAttribute(STATUS_ATTR, STATUS_LOADED);
	var range = parseRange(pre.getAttribute("data-range"));
	if (range) {
		var lines = text.split(/\r\n?|\n/g);
		var start = range[0];
		var end = range[1] == null ? lines.length : range[1];
		if (start < 0) {
			start += lines.length;
		}
		start = Math.max(0, Math.min(start - 1, lines.length));
		if (end < 0) {
			end += lines.length;
		}
		end = Math.max(0, Math.min(end, lines.length));
		text = lines.slice(start, end).join("\n");
		if (!pre.hasAttribute("data-start")) {
			pre.setAttribute("data-start", String(start + 1));
		}
	}
	code.textContent = text;
	Prism.highlightElement(code);
});
/** @line 1879 */
(function (r) {
	d.setAttribute(i, $);
	var l = R(d.getAttribute("data-range"));
	if (l) {
		var g = r.split(/\r\n?|\n/g),
			u = l[0],
			f = l[1] == null ? g.length : l[1];
		(u < 0 && (u += g.length),
			(u = Math.max(0, Math.min(u - 1, g.length))),
			f < 0 && (f += g.length),
			(f = Math.max(0, Math.min(f, g.length))),
			(r = g.slice(u, f).join(`
`)),
			d.hasAttribute("data-start") || d.setAttribute("data-start", String(u + 1)));
	}
	((v.textContent = r), s.highlightElement(v));
});
/** @line 1879 */
(function (e) {
	o.setAttribute(t, n);
	var a = (function (e) {
		var t = /^\s*(\d+)\s*(?:(,)\s*(?:(\d+)\s*)?)?$/.exec(e || "");
		if (t) {
			var a = Number(t[1]),
				n = t[2],
				r = t[3];
			return n ? (r ? [a, Number(r)] : [a, void 0]) : [a, a];
		}
	})(o.getAttribute("data-range"));
	if (a) {
		var s = e.split(/\r\n?|\n/g),
			i = a[0],
			l = null == a[1] ? s.length : a[1];
		(i < 0 && (i += s.length),
			(i = Math.max(0, Math.min(i - 1, s.length))),
			l < 0 && (l += s.length),
			(l = Math.max(0, Math.min(l, s.length))),
			(e = s.slice(i, l).join("\n")),
			o.hasAttribute("data-start") || o.setAttribute("data-start", String(i + 1)));
	}
	((g.textContent = e), r.highlightElement(g));
});
/** @line 1927 */
(function highlight(container) {
	var elements = (container || document).querySelectorAll(SELECTOR);
	for (var i = 0, element; (element = elements[i++]);) {
		Prism.highlightElement(element);
	}
});
/** @line 1927 */
(function (d) {
	for (var v = (d || document).querySelectorAll(T), a = 0, e; (e = v[a++]);) s.highlightElement(e);
});
/** @line 1927 */
(function (e) {
	for (var t, a = (e || document).querySelectorAll(s), n = 0; (t = a[n++]);) r.highlightElement(t);
});
