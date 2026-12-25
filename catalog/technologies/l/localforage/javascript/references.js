// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package localforage
 * @version 1.10.0
 * @source https://unpkg.com/localforage@1.10.0/dist/localforage.js
 * @license Apache-2.0
 */
/** @line 7 */
(function (f) {
	if (typeof exports === "object" && typeof module !== "undefined") {
		module.exports = f();
	} else if (typeof define === "function" && define.amd) {
		define([], f);
	} else {
		var g;
		if (typeof window !== "undefined") {
			g = window;
		} else if (typeof global !== "undefined") {
			g = global;
		} else if (typeof self !== "undefined") {
			g = self;
		} else {
			g = this;
		}
		g.localforage = f();
	}
});
/** @line 7 */
(function () {
	var define2, module2, exports2;
	return (function e(t, n, r) {
		function s(o2, u) {
			if (!n[o2]) {
				if (!t[o2]) {
					var a = typeof __require == "function" && __require;
					if (!u && a) return a(o2, true);
					if (i) return i(o2, true);
					var f = new Error("Cannot find module '" + o2 + "'");
					throw ((f.code = "MODULE_NOT_FOUND"), f);
				}
				var l = (n[o2] = { exports: {} });
				t[o2][0].call(
					l.exports,
					function (e2) {
						var n2 = t[o2][1][e2];
						return s(n2 ? n2 : e2);
					},
					l,
					l.exports,
					e,
					t,
					n,
					r,
				);
			}
			return n[o2].exports;
		}
		var i = typeof __require == "function" && __require;
		for (var o = 0; o < r.length; o++) s(r[o]);
		return s;
	})(
		{
			1: [
				function (_dereq_, module3, exports3) {
					(function (global2) {
						"use strict";
						var Mutation = global2.MutationObserver || global2.WebKitMutationObserver;
						var scheduleDrain;
						{
							if (Mutation) {
								var called = 0;
								var observer = new Mutation(nextTick);
								var element = global2.document.createTextNode("");
								observer.observe(element, {
									characterData: true,
								});
								scheduleDrain = function () {
									element.data = called = ++called % 2;
								};
							} else if (!global2.setImmediate && typeof global2.MessageChannel !== "undefined") {
								var channel = new global2.MessageChannel();
								channel.port1.onmessage = nextTick;
								scheduleDrain = function () {
									channel.port2.postMessage(0);
								};
							} else if (
								"document" in global2 &&
								"onreadystatechange" in global2.document.createElement("script")
							) {
								scheduleDrain = function () {
									var scriptEl = global2.document.createElement("script");
									scriptEl.onreadystatechange = function () {
										nextTick();
										scriptEl.onreadystatechange = null;
										scriptEl.parentNode.removeChild(scriptEl);
										scriptEl = null;
									};
									global2.document.documentElement.appendChild(scriptEl);
								};
							} else {
								scheduleDrain = function () {
									setTimeout(nextTick, 0);
								};
							}
						}
						var draining;
						var queue = [];
						function nextTick() {
							draining = true;
							var i, oldQueue;
							var len = queue.length;
							while (len) {
								oldQueue = queue;
								queue = [];
								i = -1;
								while (++i < len) {
									oldQueue[i]();
								}
								len = queue.length;
							}
							draining = false;
						}
						module3.exports = immediate;
						function immediate(task) {
							if (queue.push(task) === 1 && !draining) {
								scheduleDrain();
							}
						}
					}).call(
						this,
						typeof global !== "undefined"
							? global
							: typeof self !== "undefined"
								? self
								: typeof window !== "undefined"
									? window
									: {},
					);
				},
				{},
			],
			2: [
				function (_dereq_, module3, exports3) {
					"use strict";
					var immediate = _dereq_(1);
					function INTERNAL() {}
					var handlers = {};
					var REJECTED = ["REJECTED"];
					var FULFILLED = ["FULFILLED"];
					var PENDING = ["PENDING"];
					module3.exports = Promise2;
					function Promise2(resolver) {
						if (typeof resolver !== "function") {
							throw new TypeError("resolver must be a function");
						}
						this.state = PENDING;
						this.queue = [];
						this.outcome = void 0;
						if (resolver !== INTERNAL) {
							safelyResolveThenable(this, resolver);
						}
					}
					Promise2.prototype["catch"] = function (onRejected) {
						return this.then(null, onRejected);
					};
					Promise2.prototype.then = function (onFulfilled, onRejected) {
						if (
							(typeof onFulfilled !== "function" && this.state === FULFILLED) ||
							(typeof onRejected !== "function" && this.state === REJECTED)
						) {
							return this;
						}
						var promise = new this.constructor(INTERNAL);
						if (this.state !== PENDING) {
							var resolver = this.state === FULFILLED ? onFulfilled : onRejected;
							unwrap(promise, resolver, this.outcome);
						} else {
							this.queue.push(new QueueItem(promise, onFulfilled, onRejected));
						}
						return promise;
					};
					function QueueItem(promise, onFulfilled, onRejected) {
						this.promise = promise;
						if (typeof onFulfilled === "function") {
							this.onFulfilled = onFulfilled;
							this.callFulfilled = this.otherCallFulfilled;
						}
						if (typeof onRejected === "function") {
							this.onRejected = onRejected;
							this.callRejected = this.otherCallRejected;
						}
					}
					QueueItem.prototype.callFulfilled = function (value) {
						handlers.resolve(this.promise, value);
					};
					QueueItem.prototype.otherCallFulfilled = function (value) {
						unwrap(this.promise, this.onFulfilled, value);
					};
					QueueItem.prototype.callRejected = function (value) {
						handlers.reject(this.promise, value);
					};
					QueueItem.prototype.otherCallRejected = function (value) {
						unwrap(this.promise, this.onRejected, value);
					};
					function unwrap(promise, func, value) {
						immediate(function () {
							var returnValue;
							try {
								returnValue = func(value);
							} catch (e) {
								return handlers.reject(promise, e);
							}
							if (returnValue === promise) {
								handlers.reject(promise, new TypeError("Cannot resolve promise with itself"));
							} else {
								handlers.resolve(promise, returnValue);
							}
						});
					}
					handlers.resolve = function (self2, value) {
						var result = tryCatch(getThen, value);
						if (result.status === "error") {
							return handlers.reject(self2, result.value);
						}
						var thenable = result.value;
						if (thenable) {
							safelyResolveThenable(self2, thenable);
						} else {
							self2.state = FULFILLED;
							self2.outcome = value;
							var i = -1;
							var len = self2.queue.length;
							while (++i < len) {
								self2.queue[i].callFulfilled(value);
							}
						}
						return self2;
					};
					handlers.reject = function (self2, error) {
						self2.state = REJECTED;
						self2.outcome = error;
						var i = -1;
						var len = self2.queue.length;
						while (++i < len) {
							self2.queue[i].callRejected(error);
						}
						return self2;
					};
					function getThen(obj) {
						var then = obj && obj.then;
						if (
							obj &&
							(typeof obj === "object" || typeof obj === "function") &&
							typeof then === "function"
						) {
							return function appyThen() {
								then.apply(obj, arguments);
							};
						}
					}
					function safelyResolveThenable(self2, thenable) {
						var called = false;
						function onError(value) {
							if (called) {
								return;
							}
							called = true;
							handlers.reject(self2, value);
						}
						function onSuccess(value) {
							if (called) {
								return;
							}
							called = true;
							handlers.resolve(self2, value);
						}
						function tryToUnwrap() {
							thenable(onSuccess, onError);
						}
						var result = tryCatch(tryToUnwrap);
						if (result.status === "error") {
							onError(result.value);
						}
					}
					function tryCatch(func, value) {
						var out = {};
						try {
							out.value = func(value);
							out.status = "success";
						} catch (e) {
							out.status = "error";
							out.value = e;
						}
						return out;
					}
					Promise2.resolve = resolve;
					function resolve(value) {
						if (value instanceof this) {
							return value;
						}
						return handlers.resolve(new this(INTERNAL), value);
					}
					Promise2.reject = reject;
					function reject(reason) {
						var promise = new this(INTERNAL);
						return handlers.reject(promise, reason);
					}
					Promise2.all = all;
					function all(iterable) {
						var self2 = this;
						if (Object.prototype.toString.call(iterable) !== "[object Array]") {
							return this.reject(new TypeError("must be an array"));
						}
						var len = iterable.length;
						var called = false;
						if (!len) {
							return this.resolve([]);
						}
						var values = new Array(len);
						var resolved = 0;
						var i = -1;
						var promise = new this(INTERNAL);
						while (++i < len) {
							allResolver(iterable[i], i);
						}
						return promise;
						function allResolver(value, i2) {
							self2.resolve(value).then(resolveFromAll, function (error) {
								if (!called) {
									called = true;
									handlers.reject(promise, error);
								}
							});
							function resolveFromAll(outValue) {
								values[i2] = outValue;
								if (++resolved === len && !called) {
									called = true;
									handlers.resolve(promise, values);
								}
							}
						}
					}
					Promise2.race = race;
					function race(iterable) {
						var self2 = this;
						if (Object.prototype.toString.call(iterable) !== "[object Array]") {
							return this.reject(new TypeError("must be an array"));
						}
						var len = iterable.length;
						var called = false;
						if (!len) {
							return this.resolve([]);
						}
						var i = -1;
						var promise = new this(INTERNAL);
						while (++i < len) {
							resolver(iterable[i]);
						}
						return promise;
						function resolver(value) {
							self2.resolve(value).then(
								function (response) {
									if (!called) {
										called = true;
										handlers.resolve(promise, response);
									}
								},
								function (error) {
									if (!called) {
										called = true;
										handlers.reject(promise, error);
									}
								},
							);
						}
					}
				},
				{ 1: 1 },
			],
			3: [
				function (_dereq_, module3, exports3) {
					(function (global2) {
						"use strict";
						if (typeof global2.Promise !== "function") {
							global2.Promise = _dereq_(2);
						}
					}).call(
						this,
						typeof global !== "undefined"
							? global
							: typeof self !== "undefined"
								? self
								: typeof window !== "undefined"
									? window
									: {},
					);
				},
				{ 2: 2 },
			],
			4: [
				function (_dereq_, module3, exports3) {
					"use strict";
					var _typeof =
						typeof Symbol === "function" && typeof Symbol.iterator === "symbol"
							? function (obj) {
									return typeof obj;
								}
							: function (obj) {
									return obj &&
										typeof Symbol === "function" &&
										obj.constructor === Symbol &&
										obj !== Symbol.prototype
										? "symbol"
										: typeof obj;
								};
					function _classCallCheck(instance, Constructor) {
						if (!(instance instanceof Constructor)) {
							throw new TypeError("Cannot call a class as a function");
						}
					}
					function getIDB() {
						try {
							if (typeof indexedDB !== "undefined") {
								return indexedDB;
							}
							if (typeof webkitIndexedDB !== "undefined") {
								return webkitIndexedDB;
							}
							if (typeof mozIndexedDB !== "undefined") {
								return mozIndexedDB;
							}
							if (typeof OIndexedDB !== "undefined") {
								return OIndexedDB;
							}
							if (typeof msIndexedDB !== "undefined") {
								return msIndexedDB;
							}
						} catch (e) {
							return;
						}
					}
					var idb = getIDB();
					function isIndexedDBValid() {
						try {
							if (!idb || !idb.open) {
								return false;
							}
							var isSafari =
								typeof openDatabase !== "undefined" &&
								/(Safari|iPhone|iPad|iPod)/.test(navigator.userAgent) &&
								!/Chrome/.test(navigator.userAgent) &&
								!/BlackBerry/.test(navigator.platform);
							var hasFetch =
								typeof fetch === "function" && fetch.toString().indexOf("[native code") !== -1;
							return (
								(!isSafari || hasFetch) &&
								typeof indexedDB !== "undefined" && // some outdated implementations of IDB that appear on Samsung
								// and HTC Android devices <4.4 are missing IDBKeyRange
								// See: https://github.com/mozilla/localForage/issues/128
								// See: https://github.com/mozilla/localForage/issues/272
								typeof IDBKeyRange !== "undefined"
							);
						} catch (e) {
							return false;
						}
					}
					function createBlob(parts, properties) {
						parts = parts || [];
						properties = properties || {};
						try {
							return new Blob(parts, properties);
						} catch (e) {
							if (e.name !== "TypeError") {
								throw e;
							}
							var Builder =
								typeof BlobBuilder !== "undefined"
									? BlobBuilder
									: typeof MSBlobBuilder !== "undefined"
										? MSBlobBuilder
										: typeof MozBlobBuilder !== "undefined"
											? MozBlobBuilder
											: WebKitBlobBuilder;
							var builder = new Builder();
							for (var i = 0; i < parts.length; i += 1) {
								builder.append(parts[i]);
							}
							return builder.getBlob(properties.type);
						}
					}
					if (typeof Promise === "undefined") {
						_dereq_(3);
					}
					var Promise$1 = Promise;
					function executeCallback(promise, callback) {
						if (callback) {
							promise.then(
								function (result) {
									callback(null, result);
								},
								function (error) {
									callback(error);
								},
							);
						}
					}
					function executeTwoCallbacks(promise, callback, errorCallback) {
						if (typeof callback === "function") {
							promise.then(callback);
						}
						if (typeof errorCallback === "function") {
							promise["catch"](errorCallback);
						}
					}
					function normalizeKey(key2) {
						if (typeof key2 !== "string") {
							console.warn(key2 + " used as a key, but it is not a string.");
							key2 = String(key2);
						}
						return key2;
					}
					function getCallback() {
						if (arguments.length && typeof arguments[arguments.length - 1] === "function") {
							return arguments[arguments.length - 1];
						}
					}
					var DETECT_BLOB_SUPPORT_STORE = "local-forage-detect-blob-support";
					var supportsBlobs = void 0;
					var dbContexts = {};
					var toString = Object.prototype.toString;
					var READ_ONLY = "readonly";
					var READ_WRITE = "readwrite";
					function _binStringToArrayBuffer(bin) {
						var length2 = bin.length;
						var buf = new ArrayBuffer(length2);
						var arr = new Uint8Array(buf);
						for (var i = 0; i < length2; i++) {
							arr[i] = bin.charCodeAt(i);
						}
						return buf;
					}
					function _checkBlobSupportWithoutCaching(idb2) {
						return new Promise$1(function (resolve) {
							var txn = idb2.transaction(DETECT_BLOB_SUPPORT_STORE, READ_WRITE);
							var blob = createBlob([""]);
							txn.objectStore(DETECT_BLOB_SUPPORT_STORE).put(blob, "key");
							txn.onabort = function (e) {
								e.preventDefault();
								e.stopPropagation();
								resolve(false);
							};
							txn.oncomplete = function () {
								var matchedChrome = navigator.userAgent.match(/Chrome\/(\d+)/);
								var matchedEdge = navigator.userAgent.match(/Edge\//);
								resolve(matchedEdge || !matchedChrome || parseInt(matchedChrome[1], 10) >= 43);
							};
						})["catch"](function () {
							return false;
						});
					}
					function _checkBlobSupport(idb2) {
						if (typeof supportsBlobs === "boolean") {
							return Promise$1.resolve(supportsBlobs);
						}
						return _checkBlobSupportWithoutCaching(idb2).then(function (value) {
							supportsBlobs = value;
							return supportsBlobs;
						});
					}
					function _deferReadiness(dbInfo) {
						var dbContext = dbContexts[dbInfo.name];
						var deferredOperation = {};
						deferredOperation.promise = new Promise$1(function (resolve, reject) {
							deferredOperation.resolve = resolve;
							deferredOperation.reject = reject;
						});
						dbContext.deferredOperations.push(deferredOperation);
						if (!dbContext.dbReady) {
							dbContext.dbReady = deferredOperation.promise;
						} else {
							dbContext.dbReady = dbContext.dbReady.then(function () {
								return deferredOperation.promise;
							});
						}
					}
					function _advanceReadiness(dbInfo) {
						var dbContext = dbContexts[dbInfo.name];
						var deferredOperation = dbContext.deferredOperations.pop();
						if (deferredOperation) {
							deferredOperation.resolve();
							return deferredOperation.promise;
						}
					}
					function _rejectReadiness(dbInfo, err) {
						var dbContext = dbContexts[dbInfo.name];
						var deferredOperation = dbContext.deferredOperations.pop();
						if (deferredOperation) {
							deferredOperation.reject(err);
							return deferredOperation.promise;
						}
					}
					function _getConnection(dbInfo, upgradeNeeded) {
						return new Promise$1(function (resolve, reject) {
							dbContexts[dbInfo.name] = dbContexts[dbInfo.name] || createDbContext();
							if (dbInfo.db) {
								if (upgradeNeeded) {
									_deferReadiness(dbInfo);
									dbInfo.db.close();
								} else {
									return resolve(dbInfo.db);
								}
							}
							var dbArgs = [dbInfo.name];
							if (upgradeNeeded) {
								dbArgs.push(dbInfo.version);
							}
							var openreq = idb.open.apply(idb, dbArgs);
							if (upgradeNeeded) {
								openreq.onupgradeneeded = function (e) {
									var db = openreq.result;
									try {
										db.createObjectStore(dbInfo.storeName);
										if (e.oldVersion <= 1) {
											db.createObjectStore(DETECT_BLOB_SUPPORT_STORE);
										}
									} catch (ex) {
										if (ex.name === "ConstraintError") {
											console.warn(
												'The database "' +
													dbInfo.name +
													'" has been upgraded from version ' +
													e.oldVersion +
													" to version " +
													e.newVersion +
													', but the storage "' +
													dbInfo.storeName +
													'" already exists.',
											);
										} else {
											throw ex;
										}
									}
								};
							}
							openreq.onerror = function (e) {
								e.preventDefault();
								reject(openreq.error);
							};
							openreq.onsuccess = function () {
								var db = openreq.result;
								db.onversionchange = function (e) {
									e.target.close();
								};
								resolve(db);
								_advanceReadiness(dbInfo);
							};
						});
					}
					function _getOriginalConnection(dbInfo) {
						return _getConnection(dbInfo, false);
					}
					function _getUpgradedConnection(dbInfo) {
						return _getConnection(dbInfo, true);
					}
					function _isUpgradeNeeded(dbInfo, defaultVersion) {
						if (!dbInfo.db) {
							return true;
						}
						var isNewStore = !dbInfo.db.objectStoreNames.contains(dbInfo.storeName);
						var isDowngrade = dbInfo.version < dbInfo.db.version;
						var isUpgrade = dbInfo.version > dbInfo.db.version;
						if (isDowngrade) {
							if (dbInfo.version !== defaultVersion) {
								console.warn(
									'The database "' +
										dbInfo.name +
										`" can't be downgraded from version ` +
										dbInfo.db.version +
										" to version " +
										dbInfo.version +
										".",
								);
							}
							dbInfo.version = dbInfo.db.version;
						}
						if (isUpgrade || isNewStore) {
							if (isNewStore) {
								var incVersion = dbInfo.db.version + 1;
								if (incVersion > dbInfo.version) {
									dbInfo.version = incVersion;
								}
							}
							return true;
						}
						return false;
					}
					function _encodeBlob(blob) {
						return new Promise$1(function (resolve, reject) {
							var reader = new FileReader();
							reader.onerror = reject;
							reader.onloadend = function (e) {
								var base64 = btoa(e.target.result || "");
								resolve({
									__local_forage_encoded_blob: true,
									data: base64,
									type: blob.type,
								});
							};
							reader.readAsBinaryString(blob);
						});
					}
					function _decodeBlob(encodedBlob) {
						var arrayBuff = _binStringToArrayBuffer(atob(encodedBlob.data));
						return createBlob([arrayBuff], { type: encodedBlob.type });
					}
					function _isEncodedBlob(value) {
						return value && value.__local_forage_encoded_blob;
					}
					function _fullyReady(callback) {
						var self2 = this;
						var promise = self2._initReady().then(function () {
							var dbContext = dbContexts[self2._dbInfo.name];
							if (dbContext && dbContext.dbReady) {
								return dbContext.dbReady;
							}
						});
						executeTwoCallbacks(promise, callback, callback);
						return promise;
					}
					function _tryReconnect(dbInfo) {
						_deferReadiness(dbInfo);
						var dbContext = dbContexts[dbInfo.name];
						var forages = dbContext.forages;
						for (var i = 0; i < forages.length; i++) {
							var forage = forages[i];
							if (forage._dbInfo.db) {
								forage._dbInfo.db.close();
								forage._dbInfo.db = null;
							}
						}
						dbInfo.db = null;
						return _getOriginalConnection(dbInfo)
							.then(function (db) {
								dbInfo.db = db;
								if (_isUpgradeNeeded(dbInfo)) {
									return _getUpgradedConnection(dbInfo);
								}
								return db;
							})
							.then(function (db) {
								dbInfo.db = dbContext.db = db;
								for (var i2 = 0; i2 < forages.length; i2++) {
									forages[i2]._dbInfo.db = db;
								}
							})
							["catch"](function (err) {
								_rejectReadiness(dbInfo, err);
								throw err;
							});
					}
					function createTransaction(dbInfo, mode, callback, retries) {
						if (retries === void 0) {
							retries = 1;
						}
						try {
							var tx = dbInfo.db.transaction(dbInfo.storeName, mode);
							callback(null, tx);
						} catch (err) {
							if (
								retries > 0 &&
								(!dbInfo.db || err.name === "InvalidStateError" || err.name === "NotFoundError")
							) {
								return Promise$1.resolve()
									.then(function () {
										if (
											!dbInfo.db ||
											(err.name === "NotFoundError" &&
												!dbInfo.db.objectStoreNames.contains(dbInfo.storeName) &&
												dbInfo.version <= dbInfo.db.version)
										) {
											if (dbInfo.db) {
												dbInfo.version = dbInfo.db.version + 1;
											}
											return _getUpgradedConnection(dbInfo);
										}
									})
									.then(function () {
										return _tryReconnect(dbInfo).then(function () {
											createTransaction(dbInfo, mode, callback, retries - 1);
										});
									})
									["catch"](callback);
							}
							callback(err);
						}
					}
					function createDbContext() {
						return {
							// Running localForages sharing a database.
							forages: [],
							// Shared database.
							db: null,
							// Database readiness (promise).
							dbReady: null,
							// Deferred operations on the database.
							deferredOperations: [],
						};
					}
					function _initStorage(options) {
						var self2 = this;
						var dbInfo = {
							db: null,
						};
						if (options) {
							for (var i in options) {
								dbInfo[i] = options[i];
							}
						}
						var dbContext = dbContexts[dbInfo.name];
						if (!dbContext) {
							dbContext = createDbContext();
							dbContexts[dbInfo.name] = dbContext;
						}
						dbContext.forages.push(self2);
						if (!self2._initReady) {
							self2._initReady = self2.ready;
							self2.ready = _fullyReady;
						}
						var initPromises = [];
						function ignoreErrors() {
							return Promise$1.resolve();
						}
						for (var j = 0; j < dbContext.forages.length; j++) {
							var forage = dbContext.forages[j];
							if (forage !== self2) {
								initPromises.push(forage._initReady()["catch"](ignoreErrors));
							}
						}
						var forages = dbContext.forages.slice(0);
						return Promise$1.all(initPromises)
							.then(function () {
								dbInfo.db = dbContext.db;
								return _getOriginalConnection(dbInfo);
							})
							.then(function (db) {
								dbInfo.db = db;
								if (_isUpgradeNeeded(dbInfo, self2._defaultConfig.version)) {
									return _getUpgradedConnection(dbInfo);
								}
								return db;
							})
							.then(function (db) {
								dbInfo.db = dbContext.db = db;
								self2._dbInfo = dbInfo;
								for (var k = 0; k < forages.length; k++) {
									var forage2 = forages[k];
									if (forage2 !== self2) {
										forage2._dbInfo.db = dbInfo.db;
										forage2._dbInfo.version = dbInfo.version;
									}
								}
							});
					}
					function getItem(key2, callback) {
						var self2 = this;
						key2 = normalizeKey(key2);
						var promise = new Promise$1(function (resolve, reject) {
							self2
								.ready()
								.then(function () {
									createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
										if (err) {
											return reject(err);
										}
										try {
											var store = transaction.objectStore(self2._dbInfo.storeName);
											var req = store.get(key2);
											req.onsuccess = function () {
												var value = req.result;
												if (value === void 0) {
													value = null;
												}
												if (_isEncodedBlob(value)) {
													value = _decodeBlob(value);
												}
												resolve(value);
											};
											req.onerror = function () {
												reject(req.error);
											};
										} catch (e) {
											reject(e);
										}
									});
								})
								["catch"](reject);
						});
						executeCallback(promise, callback);
						return promise;
					}
					function iterate(iterator, callback) {
						var self2 = this;
						var promise = new Promise$1(function (resolve, reject) {
							self2
								.ready()
								.then(function () {
									createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
										if (err) {
											return reject(err);
										}
										try {
											var store = transaction.objectStore(self2._dbInfo.storeName);
											var req = store.openCursor();
											var iterationNumber = 1;
											req.onsuccess = function () {
												var cursor = req.result;
												if (cursor) {
													var value = cursor.value;
													if (_isEncodedBlob(value)) {
														value = _decodeBlob(value);
													}
													var result = iterator(value, cursor.key, iterationNumber++);
													if (result !== void 0) {
														resolve(result);
													} else {
														cursor["continue"]();
													}
												} else {
													resolve();
												}
											};
											req.onerror = function () {
												reject(req.error);
											};
										} catch (e) {
											reject(e);
										}
									});
								})
								["catch"](reject);
						});
						executeCallback(promise, callback);
						return promise;
					}
					function setItem(key2, value, callback) {
						var self2 = this;
						key2 = normalizeKey(key2);
						var promise = new Promise$1(function (resolve, reject) {
							var dbInfo;
							self2
								.ready()
								.then(function () {
									dbInfo = self2._dbInfo;
									if (toString.call(value) === "[object Blob]") {
										return _checkBlobSupport(dbInfo.db).then(function (blobSupport) {
											if (blobSupport) {
												return value;
											}
											return _encodeBlob(value);
										});
									}
									return value;
								})
								.then(function (value2) {
									createTransaction(self2._dbInfo, READ_WRITE, function (err, transaction) {
										if (err) {
											return reject(err);
										}
										try {
											var store = transaction.objectStore(self2._dbInfo.storeName);
											if (value2 === null) {
												value2 = void 0;
											}
											var req = store.put(value2, key2);
											transaction.oncomplete = function () {
												if (value2 === void 0) {
													value2 = null;
												}
												resolve(value2);
											};
											transaction.onabort = transaction.onerror = function () {
												var err2 = req.error ? req.error : req.transaction.error;
												reject(err2);
											};
										} catch (e) {
											reject(e);
										}
									});
								})
								["catch"](reject);
						});
						executeCallback(promise, callback);
						return promise;
					}
					function removeItem(key2, callback) {
						var self2 = this;
						key2 = normalizeKey(key2);
						var promise = new Promise$1(function (resolve, reject) {
							self2
								.ready()
								.then(function () {
									createTransaction(self2._dbInfo, READ_WRITE, function (err, transaction) {
										if (err) {
											return reject(err);
										}
										try {
											var store = transaction.objectStore(self2._dbInfo.storeName);
											var req = store["delete"](key2);
											transaction.oncomplete = function () {
												resolve();
											};
											transaction.onerror = function () {
												reject(req.error);
											};
											transaction.onabort = function () {
												var err2 = req.error ? req.error : req.transaction.error;
												reject(err2);
											};
										} catch (e) {
											reject(e);
										}
									});
								})
								["catch"](reject);
						});
						executeCallback(promise, callback);
						return promise;
					}
					function clear(callback) {
						var self2 = this;
						var promise = new Promise$1(function (resolve, reject) {
							self2
								.ready()
								.then(function () {
									createTransaction(self2._dbInfo, READ_WRITE, function (err, transaction) {
										if (err) {
											return reject(err);
										}
										try {
											var store = transaction.objectStore(self2._dbInfo.storeName);
											var req = store.clear();
											transaction.oncomplete = function () {
												resolve();
											};
											transaction.onabort = transaction.onerror = function () {
												var err2 = req.error ? req.error : req.transaction.error;
												reject(err2);
											};
										} catch (e) {
											reject(e);
										}
									});
								})
								["catch"](reject);
						});
						executeCallback(promise, callback);
						return promise;
					}
					function length(callback) {
						var self2 = this;
						var promise = new Promise$1(function (resolve, reject) {
							self2
								.ready()
								.then(function () {
									createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
										if (err) {
											return reject(err);
										}
										try {
											var store = transaction.objectStore(self2._dbInfo.storeName);
											var req = store.count();
											req.onsuccess = function () {
												resolve(req.result);
											};
											req.onerror = function () {
												reject(req.error);
											};
										} catch (e) {
											reject(e);
										}
									});
								})
								["catch"](reject);
						});
						executeCallback(promise, callback);
						return promise;
					}
					function key(n, callback) {
						var self2 = this;
						var promise = new Promise$1(function (resolve, reject) {
							if (n < 0) {
								resolve(null);
								return;
							}
							self2
								.ready()
								.then(function () {
									createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
										if (err) {
											return reject(err);
										}
										try {
											var store = transaction.objectStore(self2._dbInfo.storeName);
											var advanced = false;
											var req = store.openKeyCursor();
											req.onsuccess = function () {
												var cursor = req.result;
												if (!cursor) {
													resolve(null);
													return;
												}
												if (n === 0) {
													resolve(cursor.key);
												} else {
													if (!advanced) {
														advanced = true;
														cursor.advance(n);
													} else {
														resolve(cursor.key);
													}
												}
											};
											req.onerror = function () {
												reject(req.error);
											};
										} catch (e) {
											reject(e);
										}
									});
								})
								["catch"](reject);
						});
						executeCallback(promise, callback);
						return promise;
					}
					function keys(callback) {
						var self2 = this;
						var promise = new Promise$1(function (resolve, reject) {
							self2
								.ready()
								.then(function () {
									createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
										if (err) {
											return reject(err);
										}
										try {
											var store = transaction.objectStore(self2._dbInfo.storeName);
											var req = store.openKeyCursor();
											var keys2 = [];
											req.onsuccess = function () {
												var cursor = req.result;
												if (!cursor) {
													resolve(keys2);
													return;
												}
												keys2.push(cursor.key);
												cursor["continue"]();
											};
											req.onerror = function () {
												reject(req.error);
											};
										} catch (e) {
											reject(e);
										}
									});
								})
								["catch"](reject);
						});
						executeCallback(promise, callback);
						return promise;
					}
					function dropInstance(options, callback) {
						callback = getCallback.apply(this, arguments);
						var currentConfig = this.config();
						options = (typeof options !== "function" && options) || {};
						if (!options.name) {
							options.name = options.name || currentConfig.name;
							options.storeName = options.storeName || currentConfig.storeName;
						}
						var self2 = this;
						var promise;
						if (!options.name) {
							promise = Promise$1.reject("Invalid arguments");
						} else {
							var isCurrentDb = options.name === currentConfig.name && self2._dbInfo.db;
							var dbPromise = isCurrentDb
								? Promise$1.resolve(self2._dbInfo.db)
								: _getOriginalConnection(options).then(function (db) {
										var dbContext = dbContexts[options.name];
										var forages = dbContext.forages;
										dbContext.db = db;
										for (var i = 0; i < forages.length; i++) {
											forages[i]._dbInfo.db = db;
										}
										return db;
									});
							if (!options.storeName) {
								promise = dbPromise.then(function (db) {
									_deferReadiness(options);
									var dbContext = dbContexts[options.name];
									var forages = dbContext.forages;
									db.close();
									for (var i = 0; i < forages.length; i++) {
										var forage = forages[i];
										forage._dbInfo.db = null;
									}
									var dropDBPromise = new Promise$1(function (resolve, reject) {
										var req = idb.deleteDatabase(options.name);
										req.onerror = function () {
											var db2 = req.result;
											if (db2) {
												db2.close();
											}
											reject(req.error);
										};
										req.onblocked = function () {
											console.warn(
												'dropInstance blocked for database "' +
													options.name +
													'" until all open connections are closed',
											);
										};
										req.onsuccess = function () {
											var db2 = req.result;
											if (db2) {
												db2.close();
											}
											resolve(db2);
										};
									});
									return dropDBPromise
										.then(function (db2) {
											dbContext.db = db2;
											for (var i2 = 0; i2 < forages.length; i2++) {
												var _forage = forages[i2];
												_advanceReadiness(_forage._dbInfo);
											}
										})
										["catch"](function (err) {
											(_rejectReadiness(options, err) || Promise$1.resolve())["catch"](
												function () {},
											);
											throw err;
										});
								});
							} else {
								promise = dbPromise.then(function (db) {
									if (!db.objectStoreNames.contains(options.storeName)) {
										return;
									}
									var newVersion = db.version + 1;
									_deferReadiness(options);
									var dbContext = dbContexts[options.name];
									var forages = dbContext.forages;
									db.close();
									for (var i = 0; i < forages.length; i++) {
										var forage = forages[i];
										forage._dbInfo.db = null;
										forage._dbInfo.version = newVersion;
									}
									var dropObjectPromise = new Promise$1(function (resolve, reject) {
										var req = idb.open(options.name, newVersion);
										req.onerror = function (err) {
											var db2 = req.result;
											db2.close();
											reject(err);
										};
										req.onupgradeneeded = function () {
											var db2 = req.result;
											db2.deleteObjectStore(options.storeName);
										};
										req.onsuccess = function () {
											var db2 = req.result;
											db2.close();
											resolve(db2);
										};
									});
									return dropObjectPromise
										.then(function (db2) {
											dbContext.db = db2;
											for (var j = 0; j < forages.length; j++) {
												var _forage2 = forages[j];
												_forage2._dbInfo.db = db2;
												_advanceReadiness(_forage2._dbInfo);
											}
										})
										["catch"](function (err) {
											(_rejectReadiness(options, err) || Promise$1.resolve())["catch"](
												function () {},
											);
											throw err;
										});
								});
							}
						}
						executeCallback(promise, callback);
						return promise;
					}
					var asyncStorage = {
						_driver: "asyncStorage",
						_initStorage,
						_support: isIndexedDBValid(),
						iterate,
						getItem,
						setItem,
						removeItem,
						clear,
						length,
						key,
						keys,
						dropInstance,
					};
					function isWebSQLValid() {
						return typeof openDatabase === "function";
					}
					var BASE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
					var BLOB_TYPE_PREFIX = "~~local_forage_type~";
					var BLOB_TYPE_PREFIX_REGEX = /^~~local_forage_type~([^~]+)~/;
					var SERIALIZED_MARKER = "__lfsc__:";
					var SERIALIZED_MARKER_LENGTH = SERIALIZED_MARKER.length;
					var TYPE_ARRAYBUFFER = "arbf";
					var TYPE_BLOB = "blob";
					var TYPE_INT8ARRAY = "si08";
					var TYPE_UINT8ARRAY = "ui08";
					var TYPE_UINT8CLAMPEDARRAY = "uic8";
					var TYPE_INT16ARRAY = "si16";
					var TYPE_INT32ARRAY = "si32";
					var TYPE_UINT16ARRAY = "ur16";
					var TYPE_UINT32ARRAY = "ui32";
					var TYPE_FLOAT32ARRAY = "fl32";
					var TYPE_FLOAT64ARRAY = "fl64";
					var TYPE_SERIALIZED_MARKER_LENGTH = SERIALIZED_MARKER_LENGTH + TYPE_ARRAYBUFFER.length;
					var toString$1 = Object.prototype.toString;
					function stringToBuffer(serializedString) {
						var bufferLength = serializedString.length * 0.75;
						var len = serializedString.length;
						var i;
						var p = 0;
						var encoded1, encoded2, encoded3, encoded4;
						if (serializedString[serializedString.length - 1] === "=") {
							bufferLength--;
							if (serializedString[serializedString.length - 2] === "=") {
								bufferLength--;
							}
						}
						var buffer = new ArrayBuffer(bufferLength);
						var bytes = new Uint8Array(buffer);
						for (i = 0; i < len; i += 4) {
							encoded1 = BASE_CHARS.indexOf(serializedString[i]);
							encoded2 = BASE_CHARS.indexOf(serializedString[i + 1]);
							encoded3 = BASE_CHARS.indexOf(serializedString[i + 2]);
							encoded4 = BASE_CHARS.indexOf(serializedString[i + 3]);
							bytes[p++] = (encoded1 << 2) | (encoded2 >> 4);
							bytes[p++] = ((encoded2 & 15) << 4) | (encoded3 >> 2);
							bytes[p++] = ((encoded3 & 3) << 6) | (encoded4 & 63);
						}
						return buffer;
					}
					function bufferToString(buffer) {
						var bytes = new Uint8Array(buffer);
						var base64String = "";
						var i;
						for (i = 0; i < bytes.length; i += 3) {
							base64String += BASE_CHARS[bytes[i] >> 2];
							base64String += BASE_CHARS[((bytes[i] & 3) << 4) | (bytes[i + 1] >> 4)];
							base64String += BASE_CHARS[((bytes[i + 1] & 15) << 2) | (bytes[i + 2] >> 6)];
							base64String += BASE_CHARS[bytes[i + 2] & 63];
						}
						if (bytes.length % 3 === 2) {
							base64String = base64String.substring(0, base64String.length - 1) + "=";
						} else if (bytes.length % 3 === 1) {
							base64String = base64String.substring(0, base64String.length - 2) + "==";
						}
						return base64String;
					}
					function serialize(value, callback) {
						var valueType = "";
						if (value) {
							valueType = toString$1.call(value);
						}
						if (
							value &&
							(valueType === "[object ArrayBuffer]" ||
								(value.buffer && toString$1.call(value.buffer) === "[object ArrayBuffer]"))
						) {
							var buffer;
							var marker = SERIALIZED_MARKER;
							if (value instanceof ArrayBuffer) {
								buffer = value;
								marker += TYPE_ARRAYBUFFER;
							} else {
								buffer = value.buffer;
								if (valueType === "[object Int8Array]") {
									marker += TYPE_INT8ARRAY;
								} else if (valueType === "[object Uint8Array]") {
									marker += TYPE_UINT8ARRAY;
								} else if (valueType === "[object Uint8ClampedArray]") {
									marker += TYPE_UINT8CLAMPEDARRAY;
								} else if (valueType === "[object Int16Array]") {
									marker += TYPE_INT16ARRAY;
								} else if (valueType === "[object Uint16Array]") {
									marker += TYPE_UINT16ARRAY;
								} else if (valueType === "[object Int32Array]") {
									marker += TYPE_INT32ARRAY;
								} else if (valueType === "[object Uint32Array]") {
									marker += TYPE_UINT32ARRAY;
								} else if (valueType === "[object Float32Array]") {
									marker += TYPE_FLOAT32ARRAY;
								} else if (valueType === "[object Float64Array]") {
									marker += TYPE_FLOAT64ARRAY;
								} else {
									callback(new Error("Failed to get type for BinaryArray"));
								}
							}
							callback(marker + bufferToString(buffer));
						} else if (valueType === "[object Blob]") {
							var fileReader = new FileReader();
							fileReader.onload = function () {
								var str = BLOB_TYPE_PREFIX + value.type + "~" + bufferToString(this.result);
								callback(SERIALIZED_MARKER + TYPE_BLOB + str);
							};
							fileReader.readAsArrayBuffer(value);
						} else {
							try {
								callback(JSON.stringify(value));
							} catch (e) {
								console.error("Couldn't convert value into a JSON string: ", value);
								callback(null, e);
							}
						}
					}
					function deserialize(value) {
						if (value.substring(0, SERIALIZED_MARKER_LENGTH) !== SERIALIZED_MARKER) {
							return JSON.parse(value);
						}
						var serializedString = value.substring(TYPE_SERIALIZED_MARKER_LENGTH);
						var type = value.substring(SERIALIZED_MARKER_LENGTH, TYPE_SERIALIZED_MARKER_LENGTH);
						var blobType;
						if (type === TYPE_BLOB && BLOB_TYPE_PREFIX_REGEX.test(serializedString)) {
							var matcher = serializedString.match(BLOB_TYPE_PREFIX_REGEX);
							blobType = matcher[1];
							serializedString = serializedString.substring(matcher[0].length);
						}
						var buffer = stringToBuffer(serializedString);
						switch (type) {
							case TYPE_ARRAYBUFFER:
								return buffer;
							case TYPE_BLOB:
								return createBlob([buffer], { type: blobType });
							case TYPE_INT8ARRAY:
								return new Int8Array(buffer);
							case TYPE_UINT8ARRAY:
								return new Uint8Array(buffer);
							case TYPE_UINT8CLAMPEDARRAY:
								return new Uint8ClampedArray(buffer);
							case TYPE_INT16ARRAY:
								return new Int16Array(buffer);
							case TYPE_UINT16ARRAY:
								return new Uint16Array(buffer);
							case TYPE_INT32ARRAY:
								return new Int32Array(buffer);
							case TYPE_UINT32ARRAY:
								return new Uint32Array(buffer);
							case TYPE_FLOAT32ARRAY:
								return new Float32Array(buffer);
							case TYPE_FLOAT64ARRAY:
								return new Float64Array(buffer);
							default:
								throw new Error("Unkown type: " + type);
						}
					}
					var localforageSerializer = {
						serialize,
						deserialize,
						stringToBuffer,
						bufferToString,
					};
					function createDbTable(t, dbInfo, callback, errorCallback) {
						t.executeSql(
							"CREATE TABLE IF NOT EXISTS " +
								dbInfo.storeName +
								" (id INTEGER PRIMARY KEY, key unique, value)",
							[],
							callback,
							errorCallback,
						);
					}
					function _initStorage$1(options) {
						var self2 = this;
						var dbInfo = {
							db: null,
						};
						if (options) {
							for (var i in options) {
								dbInfo[i] = typeof options[i] !== "string" ? options[i].toString() : options[i];
							}
						}
						var dbInfoPromise = new Promise$1(function (resolve, reject) {
							try {
								dbInfo.db = openDatabase(
									dbInfo.name,
									String(dbInfo.version),
									dbInfo.description,
									dbInfo.size,
								);
							} catch (e) {
								return reject(e);
							}
							dbInfo.db.transaction(function (t) {
								createDbTable(
									t,
									dbInfo,
									function () {
										self2._dbInfo = dbInfo;
										resolve();
									},
									function (t2, error) {
										reject(error);
									},
								);
							}, reject);
						});
						dbInfo.serializer = localforageSerializer;
						return dbInfoPromise;
					}
					function tryExecuteSql(t, dbInfo, sqlStatement, args, callback, errorCallback) {
						t.executeSql(
							sqlStatement,
							args,
							callback,
							function (t2, error) {
								if (error.code === error.SYNTAX_ERR) {
									t2.executeSql(
										"SELECT name FROM sqlite_master WHERE type='table' AND name = ?",
										[dbInfo.storeName],
										function (t3, results) {
											if (!results.rows.length) {
												createDbTable(
													t3,
													dbInfo,
													function () {
														t3.executeSql(sqlStatement, args, callback, errorCallback);
													},
													errorCallback,
												);
											} else {
												errorCallback(t3, error);
											}
										},
										errorCallback,
									);
								} else {
									errorCallback(t2, error);
								}
							},
							errorCallback,
						);
					}
					function getItem$1(key2, callback) {
						var self2 = this;
						key2 = normalizeKey(key2);
						var promise = new Promise$1(function (resolve, reject) {
							self2
								.ready()
								.then(function () {
									var dbInfo = self2._dbInfo;
									dbInfo.db.transaction(function (t) {
										tryExecuteSql(
											t,
											dbInfo,
											"SELECT * FROM " + dbInfo.storeName + " WHERE key = ? LIMIT 1",
											[key2],
											function (t2, results) {
												var result = results.rows.length ? results.rows.item(0).value : null;
												if (result) {
													result = dbInfo.serializer.deserialize(result);
												}
												resolve(result);
											},
											function (t2, error) {
												reject(error);
											},
										);
									});
								})
								["catch"](reject);
						});
						executeCallback(promise, callback);
						return promise;
					}
					function iterate$1(iterator, callback) {
						var self2 = this;
						var promise = new Promise$1(function (resolve, reject) {
							self2
								.ready()
								.then(function () {
									var dbInfo = self2._dbInfo;
									dbInfo.db.transaction(function (t) {
										tryExecuteSql(
											t,
											dbInfo,
											"SELECT * FROM " + dbInfo.storeName,
											[],
											function (t2, results) {
												var rows = results.rows;
												var length2 = rows.length;
												for (var i = 0; i < length2; i++) {
													var item = rows.item(i);
													var result = item.value;
													if (result) {
														result = dbInfo.serializer.deserialize(result);
													}
													result = iterator(result, item.key, i + 1);
													if (result !== void 0) {
														resolve(result);
														return;
													}
												}
												resolve();
											},
											function (t2, error) {
												reject(error);
											},
										);
									});
								})
								["catch"](reject);
						});
						executeCallback(promise, callback);
						return promise;
					}
					function _setItem(key2, value, callback, retriesLeft) {
						var self2 = this;
						key2 = normalizeKey(key2);
						var promise = new Promise$1(function (resolve, reject) {
							self2
								.ready()
								.then(function () {
									if (value === void 0) {
										value = null;
									}
									var originalValue = value;
									var dbInfo = self2._dbInfo;
									dbInfo.serializer.serialize(value, function (value2, error) {
										if (error) {
											reject(error);
										} else {
											dbInfo.db.transaction(
												function (t) {
													tryExecuteSql(
														t,
														dbInfo,
														"INSERT OR REPLACE INTO " +
															dbInfo.storeName +
															" (key, value) VALUES (?, ?)",
														[key2, value2],
														function () {
															resolve(originalValue);
														},
														function (t2, error2) {
															reject(error2);
														},
													);
												},
												function (sqlError) {
													if (sqlError.code === sqlError.QUOTA_ERR) {
														if (retriesLeft > 0) {
															resolve(
																_setItem.apply(self2, [
																	key2,
																	originalValue,
																	callback,
																	retriesLeft - 1,
																]),
															);
															return;
														}
														reject(sqlError);
													}
												},
											);
										}
									});
								})
								["catch"](reject);
						});
						executeCallback(promise, callback);
						return promise;
					}
					function setItem$1(key2, value, callback) {
						return _setItem.apply(this, [key2, value, callback, 1]);
					}
					function removeItem$1(key2, callback) {
						var self2 = this;
						key2 = normalizeKey(key2);
						var promise = new Promise$1(function (resolve, reject) {
							self2
								.ready()
								.then(function () {
									var dbInfo = self2._dbInfo;
									dbInfo.db.transaction(function (t) {
										tryExecuteSql(
											t,
											dbInfo,
											"DELETE FROM " + dbInfo.storeName + " WHERE key = ?",
											[key2],
											function () {
												resolve();
											},
											function (t2, error) {
												reject(error);
											},
										);
									});
								})
								["catch"](reject);
						});
						executeCallback(promise, callback);
						return promise;
					}
					function clear$1(callback) {
						var self2 = this;
						var promise = new Promise$1(function (resolve, reject) {
							self2
								.ready()
								.then(function () {
									var dbInfo = self2._dbInfo;
									dbInfo.db.transaction(function (t) {
										tryExecuteSql(
											t,
											dbInfo,
											"DELETE FROM " + dbInfo.storeName,
											[],
											function () {
												resolve();
											},
											function (t2, error) {
												reject(error);
											},
										);
									});
								})
								["catch"](reject);
						});
						executeCallback(promise, callback);
						return promise;
					}
					function length$1(callback) {
						var self2 = this;
						var promise = new Promise$1(function (resolve, reject) {
							self2
								.ready()
								.then(function () {
									var dbInfo = self2._dbInfo;
									dbInfo.db.transaction(function (t) {
										tryExecuteSql(
											t,
											dbInfo,
											"SELECT COUNT(key) as c FROM " + dbInfo.storeName,
											[],
											function (t2, results) {
												var result = results.rows.item(0).c;
												resolve(result);
											},
											function (t2, error) {
												reject(error);
											},
										);
									});
								})
								["catch"](reject);
						});
						executeCallback(promise, callback);
						return promise;
					}
					function key$1(n, callback) {
						var self2 = this;
						var promise = new Promise$1(function (resolve, reject) {
							self2
								.ready()
								.then(function () {
									var dbInfo = self2._dbInfo;
									dbInfo.db.transaction(function (t) {
										tryExecuteSql(
											t,
											dbInfo,
											"SELECT key FROM " + dbInfo.storeName + " WHERE id = ? LIMIT 1",
											[n + 1],
											function (t2, results) {
												var result = results.rows.length ? results.rows.item(0).key : null;
												resolve(result);
											},
											function (t2, error) {
												reject(error);
											},
										);
									});
								})
								["catch"](reject);
						});
						executeCallback(promise, callback);
						return promise;
					}
					function keys$1(callback) {
						var self2 = this;
						var promise = new Promise$1(function (resolve, reject) {
							self2
								.ready()
								.then(function () {
									var dbInfo = self2._dbInfo;
									dbInfo.db.transaction(function (t) {
										tryExecuteSql(
											t,
											dbInfo,
											"SELECT key FROM " + dbInfo.storeName,
											[],
											function (t2, results) {
												var keys2 = [];
												for (var i = 0; i < results.rows.length; i++) {
													keys2.push(results.rows.item(i).key);
												}
												resolve(keys2);
											},
											function (t2, error) {
												reject(error);
											},
										);
									});
								})
								["catch"](reject);
						});
						executeCallback(promise, callback);
						return promise;
					}
					function getAllStoreNames(db) {
						return new Promise$1(function (resolve, reject) {
							db.transaction(
								function (t) {
									t.executeSql(
										"SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'",
										[],
										function (t2, results) {
											var storeNames = [];
											for (var i = 0; i < results.rows.length; i++) {
												storeNames.push(results.rows.item(i).name);
											}
											resolve({
												db,
												storeNames,
											});
										},
										function (t2, error) {
											reject(error);
										},
									);
								},
								function (sqlError) {
									reject(sqlError);
								},
							);
						});
					}
					function dropInstance$1(options, callback) {
						callback = getCallback.apply(this, arguments);
						var currentConfig = this.config();
						options = (typeof options !== "function" && options) || {};
						if (!options.name) {
							options.name = options.name || currentConfig.name;
							options.storeName = options.storeName || currentConfig.storeName;
						}
						var self2 = this;
						var promise;
						if (!options.name) {
							promise = Promise$1.reject("Invalid arguments");
						} else {
							promise = new Promise$1(function (resolve) {
								var db;
								if (options.name === currentConfig.name) {
									db = self2._dbInfo.db;
								} else {
									db = openDatabase(options.name, "", "", 0);
								}
								if (!options.storeName) {
									resolve(getAllStoreNames(db));
								} else {
									resolve({
										db,
										storeNames: [options.storeName],
									});
								}
							}).then(function (operationInfo) {
								return new Promise$1(function (resolve, reject) {
									operationInfo.db.transaction(
										function (t) {
											function dropTable(storeName) {
												return new Promise$1(function (resolve2, reject2) {
													t.executeSql(
														"DROP TABLE IF EXISTS " + storeName,
														[],
														function () {
															resolve2();
														},
														function (t2, error) {
															reject2(error);
														},
													);
												});
											}
											var operations = [];
											for (var i = 0, len = operationInfo.storeNames.length; i < len; i++) {
												operations.push(dropTable(operationInfo.storeNames[i]));
											}
											Promise$1.all(operations)
												.then(function () {
													resolve();
												})
												["catch"](function (e) {
													reject(e);
												});
										},
										function (sqlError) {
											reject(sqlError);
										},
									);
								});
							});
						}
						executeCallback(promise, callback);
						return promise;
					}
					var webSQLStorage = {
						_driver: "webSQLStorage",
						_initStorage: _initStorage$1,
						_support: isWebSQLValid(),
						iterate: iterate$1,
						getItem: getItem$1,
						setItem: setItem$1,
						removeItem: removeItem$1,
						clear: clear$1,
						length: length$1,
						key: key$1,
						keys: keys$1,
						dropInstance: dropInstance$1,
					};
					function isLocalStorageValid() {
						try {
							return (
								typeof localStorage !== "undefined" &&
								"setItem" in localStorage && // in IE8 typeof localStorage.setItem === 'object'
								!!localStorage.setItem
							);
						} catch (e) {
							return false;
						}
					}
					function _getKeyPrefix(options, defaultConfig) {
						var keyPrefix = options.name + "/";
						if (options.storeName !== defaultConfig.storeName) {
							keyPrefix += options.storeName + "/";
						}
						return keyPrefix;
					}
					function checkIfLocalStorageThrows() {
						var localStorageTestKey = "_localforage_support_test";
						try {
							localStorage.setItem(localStorageTestKey, true);
							localStorage.removeItem(localStorageTestKey);
							return false;
						} catch (e) {
							return true;
						}
					}
					function _isLocalStorageUsable() {
						return !checkIfLocalStorageThrows() || localStorage.length > 0;
					}
					function _initStorage$2(options) {
						var self2 = this;
						var dbInfo = {};
						if (options) {
							for (var i in options) {
								dbInfo[i] = options[i];
							}
						}
						dbInfo.keyPrefix = _getKeyPrefix(options, self2._defaultConfig);
						if (!_isLocalStorageUsable()) {
							return Promise$1.reject();
						}
						self2._dbInfo = dbInfo;
						dbInfo.serializer = localforageSerializer;
						return Promise$1.resolve();
					}
					function clear$2(callback) {
						var self2 = this;
						var promise = self2.ready().then(function () {
							var keyPrefix = self2._dbInfo.keyPrefix;
							for (var i = localStorage.length - 1; i >= 0; i--) {
								var key2 = localStorage.key(i);
								if (key2.indexOf(keyPrefix) === 0) {
									localStorage.removeItem(key2);
								}
							}
						});
						executeCallback(promise, callback);
						return promise;
					}
					function getItem$2(key2, callback) {
						var self2 = this;
						key2 = normalizeKey(key2);
						var promise = self2.ready().then(function () {
							var dbInfo = self2._dbInfo;
							var result = localStorage.getItem(dbInfo.keyPrefix + key2);
							if (result) {
								result = dbInfo.serializer.deserialize(result);
							}
							return result;
						});
						executeCallback(promise, callback);
						return promise;
					}
					function iterate$2(iterator, callback) {
						var self2 = this;
						var promise = self2.ready().then(function () {
							var dbInfo = self2._dbInfo;
							var keyPrefix = dbInfo.keyPrefix;
							var keyPrefixLength = keyPrefix.length;
							var length2 = localStorage.length;
							var iterationNumber = 1;
							for (var i = 0; i < length2; i++) {
								var key2 = localStorage.key(i);
								if (key2.indexOf(keyPrefix) !== 0) {
									continue;
								}
								var value = localStorage.getItem(key2);
								if (value) {
									value = dbInfo.serializer.deserialize(value);
								}
								value = iterator(value, key2.substring(keyPrefixLength), iterationNumber++);
								if (value !== void 0) {
									return value;
								}
							}
						});
						executeCallback(promise, callback);
						return promise;
					}
					function key$2(n, callback) {
						var self2 = this;
						var promise = self2.ready().then(function () {
							var dbInfo = self2._dbInfo;
							var result;
							try {
								result = localStorage.key(n);
							} catch (error) {
								result = null;
							}
							if (result) {
								result = result.substring(dbInfo.keyPrefix.length);
							}
							return result;
						});
						executeCallback(promise, callback);
						return promise;
					}
					function keys$2(callback) {
						var self2 = this;
						var promise = self2.ready().then(function () {
							var dbInfo = self2._dbInfo;
							var length2 = localStorage.length;
							var keys2 = [];
							for (var i = 0; i < length2; i++) {
								var itemKey = localStorage.key(i);
								if (itemKey.indexOf(dbInfo.keyPrefix) === 0) {
									keys2.push(itemKey.substring(dbInfo.keyPrefix.length));
								}
							}
							return keys2;
						});
						executeCallback(promise, callback);
						return promise;
					}
					function length$2(callback) {
						var self2 = this;
						var promise = self2.keys().then(function (keys2) {
							return keys2.length;
						});
						executeCallback(promise, callback);
						return promise;
					}
					function removeItem$2(key2, callback) {
						var self2 = this;
						key2 = normalizeKey(key2);
						var promise = self2.ready().then(function () {
							var dbInfo = self2._dbInfo;
							localStorage.removeItem(dbInfo.keyPrefix + key2);
						});
						executeCallback(promise, callback);
						return promise;
					}
					function setItem$2(key2, value, callback) {
						var self2 = this;
						key2 = normalizeKey(key2);
						var promise = self2.ready().then(function () {
							if (value === void 0) {
								value = null;
							}
							var originalValue = value;
							return new Promise$1(function (resolve, reject) {
								var dbInfo = self2._dbInfo;
								dbInfo.serializer.serialize(value, function (value2, error) {
									if (error) {
										reject(error);
									} else {
										try {
											localStorage.setItem(dbInfo.keyPrefix + key2, value2);
											resolve(originalValue);
										} catch (e) {
											if (
												e.name === "QuotaExceededError" ||
												e.name === "NS_ERROR_DOM_QUOTA_REACHED"
											) {
												reject(e);
											}
											reject(e);
										}
									}
								});
							});
						});
						executeCallback(promise, callback);
						return promise;
					}
					function dropInstance$2(options, callback) {
						callback = getCallback.apply(this, arguments);
						options = (typeof options !== "function" && options) || {};
						if (!options.name) {
							var currentConfig = this.config();
							options.name = options.name || currentConfig.name;
							options.storeName = options.storeName || currentConfig.storeName;
						}
						var self2 = this;
						var promise;
						if (!options.name) {
							promise = Promise$1.reject("Invalid arguments");
						} else {
							promise = new Promise$1(function (resolve) {
								if (!options.storeName) {
									resolve(options.name + "/");
								} else {
									resolve(_getKeyPrefix(options, self2._defaultConfig));
								}
							}).then(function (keyPrefix) {
								for (var i = localStorage.length - 1; i >= 0; i--) {
									var key2 = localStorage.key(i);
									if (key2.indexOf(keyPrefix) === 0) {
										localStorage.removeItem(key2);
									}
								}
							});
						}
						executeCallback(promise, callback);
						return promise;
					}
					var localStorageWrapper = {
						_driver: "localStorageWrapper",
						_initStorage: _initStorage$2,
						_support: isLocalStorageValid(),
						iterate: iterate$2,
						getItem: getItem$2,
						setItem: setItem$2,
						removeItem: removeItem$2,
						clear: clear$2,
						length: length$2,
						key: key$2,
						keys: keys$2,
						dropInstance: dropInstance$2,
					};
					var sameValue = function sameValue2(x2, y) {
						return (
							x2 === y || (typeof x2 === "number" && typeof y === "number" && isNaN(x2) && isNaN(y))
						);
					};
					var includes = function includes2(array, searchElement) {
						var len = array.length;
						var i = 0;
						while (i < len) {
							if (sameValue(array[i], searchElement)) {
								return true;
							}
							i++;
						}
						return false;
					};
					var isArray =
						Array.isArray ||
						function (arg) {
							return Object.prototype.toString.call(arg) === "[object Array]";
						};
					var DefinedDrivers = {};
					var DriverSupport = {};
					var DefaultDrivers = {
						INDEXEDDB: asyncStorage,
						WEBSQL: webSQLStorage,
						LOCALSTORAGE: localStorageWrapper,
					};
					var DefaultDriverOrder = [
						DefaultDrivers.INDEXEDDB._driver,
						DefaultDrivers.WEBSQL._driver,
						DefaultDrivers.LOCALSTORAGE._driver,
					];
					var OptionalDriverMethods = ["dropInstance"];
					var LibraryMethods = [
						"clear",
						"getItem",
						"iterate",
						"key",
						"keys",
						"length",
						"removeItem",
						"setItem",
					].concat(OptionalDriverMethods);
					var DefaultConfig = {
						description: "",
						driver: DefaultDriverOrder.slice(),
						name: "localforage",
						// Default DB size is _JUST UNDER_ 5MB, as it's the highest size
						// we can use without a prompt.
						size: 4980736,
						storeName: "keyvaluepairs",
						version: 1,
					};
					function callWhenReady(localForageInstance, libraryMethod) {
						localForageInstance[libraryMethod] = function () {
							var _args = arguments;
							return localForageInstance.ready().then(function () {
								return localForageInstance[libraryMethod].apply(localForageInstance, _args);
							});
						};
					}
					function extend() {
						for (var i = 1; i < arguments.length; i++) {
							var arg = arguments[i];
							if (arg) {
								for (var _key in arg) {
									if (arg.hasOwnProperty(_key)) {
										if (isArray(arg[_key])) {
											arguments[0][_key] = arg[_key].slice();
										} else {
											arguments[0][_key] = arg[_key];
										}
									}
								}
							}
						}
						return arguments[0];
					}
					var LocalForage = (function () {
						function LocalForage2(options) {
							_classCallCheck(this, LocalForage2);
							for (var driverTypeKey in DefaultDrivers) {
								if (DefaultDrivers.hasOwnProperty(driverTypeKey)) {
									var driver = DefaultDrivers[driverTypeKey];
									var driverName = driver._driver;
									this[driverTypeKey] = driverName;
									if (!DefinedDrivers[driverName]) {
										this.defineDriver(driver);
									}
								}
							}
							this._defaultConfig = extend({}, DefaultConfig);
							this._config = extend({}, this._defaultConfig, options);
							this._driverSet = null;
							this._initDriver = null;
							this._ready = false;
							this._dbInfo = null;
							this._wrapLibraryMethodsWithReady();
							this.setDriver(this._config.driver)["catch"](function () {});
						}
						LocalForage2.prototype.config = function config(options) {
							if ((typeof options === "undefined" ? "undefined" : _typeof(options)) === "object") {
								if (this._ready) {
									return new Error("Can't call config() after localforage has been used.");
								}
								for (var i in options) {
									if (i === "storeName") {
										options[i] = options[i].replace(/\W/g, "_");
									}
									if (i === "version" && typeof options[i] !== "number") {
										return new Error("Database version must be a number.");
									}
									this._config[i] = options[i];
								}
								if ("driver" in options && options.driver) {
									return this.setDriver(this._config.driver);
								}
								return true;
							} else if (typeof options === "string") {
								return this._config[options];
							} else {
								return this._config;
							}
						};
						LocalForage2.prototype.defineDriver = function defineDriver(
							driverObject,
							callback,
							errorCallback,
						) {
							var promise = new Promise$1(function (resolve, reject) {
								try {
									var driverName = driverObject._driver;
									var complianceError = new Error(
										"Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver",
									);
									if (!driverObject._driver) {
										reject(complianceError);
										return;
									}
									var driverMethods = LibraryMethods.concat("_initStorage");
									for (var i = 0, len = driverMethods.length; i < len; i++) {
										var driverMethodName = driverMethods[i];
										var isRequired = !includes(OptionalDriverMethods, driverMethodName);
										if (
											(isRequired || driverObject[driverMethodName]) &&
											typeof driverObject[driverMethodName] !== "function"
										) {
											reject(complianceError);
											return;
										}
									}
									var configureMissingMethods = function configureMissingMethods2() {
										var methodNotImplementedFactory = function methodNotImplementedFactory2(
											methodName,
										) {
											return function () {
												var error = new Error(
													"Method " + methodName + " is not implemented by the current driver",
												);
												var promise2 = Promise$1.reject(error);
												executeCallback(promise2, arguments[arguments.length - 1]);
												return promise2;
											};
										};
										for (var _i = 0, _len = OptionalDriverMethods.length; _i < _len; _i++) {
											var optionalDriverMethod = OptionalDriverMethods[_i];
											if (!driverObject[optionalDriverMethod]) {
												driverObject[optionalDriverMethod] =
													methodNotImplementedFactory(optionalDriverMethod);
											}
										}
									};
									configureMissingMethods();
									var setDriverSupport = function setDriverSupport2(support) {
										if (DefinedDrivers[driverName]) {
											console.info("Redefining LocalForage driver: " + driverName);
										}
										DefinedDrivers[driverName] = driverObject;
										DriverSupport[driverName] = support;
										resolve();
									};
									if ("_support" in driverObject) {
										if (driverObject._support && typeof driverObject._support === "function") {
											driverObject._support().then(setDriverSupport, reject);
										} else {
											setDriverSupport(!!driverObject._support);
										}
									} else {
										setDriverSupport(true);
									}
								} catch (e) {
									reject(e);
								}
							});
							executeTwoCallbacks(promise, callback, errorCallback);
							return promise;
						};
						LocalForage2.prototype.driver = function driver() {
							return this._driver || null;
						};
						LocalForage2.prototype.getDriver = function getDriver(
							driverName,
							callback,
							errorCallback,
						) {
							var getDriverPromise = DefinedDrivers[driverName]
								? Promise$1.resolve(DefinedDrivers[driverName])
								: Promise$1.reject(new Error("Driver not found."));
							executeTwoCallbacks(getDriverPromise, callback, errorCallback);
							return getDriverPromise;
						};
						LocalForage2.prototype.getSerializer = function getSerializer(callback) {
							var serializerPromise = Promise$1.resolve(localforageSerializer);
							executeTwoCallbacks(serializerPromise, callback);
							return serializerPromise;
						};
						LocalForage2.prototype.ready = function ready(callback) {
							var self2 = this;
							var promise = self2._driverSet.then(function () {
								if (self2._ready === null) {
									self2._ready = self2._initDriver();
								}
								return self2._ready;
							});
							executeTwoCallbacks(promise, callback, callback);
							return promise;
						};
						LocalForage2.prototype.setDriver = function setDriver(
							drivers,
							callback,
							errorCallback,
						) {
							var self2 = this;
							if (!isArray(drivers)) {
								drivers = [drivers];
							}
							var supportedDrivers = this._getSupportedDrivers(drivers);
							function setDriverToConfig() {
								self2._config.driver = self2.driver();
							}
							function extendSelfWithDriver(driver) {
								self2._extend(driver);
								setDriverToConfig();
								self2._ready = self2._initStorage(self2._config);
								return self2._ready;
							}
							function initDriver(supportedDrivers2) {
								return function () {
									var currentDriverIndex = 0;
									function driverPromiseLoop() {
										while (currentDriverIndex < supportedDrivers2.length) {
											var driverName = supportedDrivers2[currentDriverIndex];
											currentDriverIndex++;
											self2._dbInfo = null;
											self2._ready = null;
											return self2
												.getDriver(driverName)
												.then(extendSelfWithDriver)
												["catch"](driverPromiseLoop);
										}
										setDriverToConfig();
										var error = new Error("No available storage method found.");
										self2._driverSet = Promise$1.reject(error);
										return self2._driverSet;
									}
									return driverPromiseLoop();
								};
							}
							var oldDriverSetDone =
								this._driverSet !== null
									? this._driverSet["catch"](function () {
											return Promise$1.resolve();
										})
									: Promise$1.resolve();
							this._driverSet = oldDriverSetDone
								.then(function () {
									var driverName = supportedDrivers[0];
									self2._dbInfo = null;
									self2._ready = null;
									return self2.getDriver(driverName).then(function (driver) {
										self2._driver = driver._driver;
										setDriverToConfig();
										self2._wrapLibraryMethodsWithReady();
										self2._initDriver = initDriver(supportedDrivers);
									});
								})
								["catch"](function () {
									setDriverToConfig();
									var error = new Error("No available storage method found.");
									self2._driverSet = Promise$1.reject(error);
									return self2._driverSet;
								});
							executeTwoCallbacks(this._driverSet, callback, errorCallback);
							return this._driverSet;
						};
						LocalForage2.prototype.supports = function supports(driverName) {
							return !!DriverSupport[driverName];
						};
						LocalForage2.prototype._extend = function _extend(libraryMethodsAndProperties) {
							extend(this, libraryMethodsAndProperties);
						};
						LocalForage2.prototype._getSupportedDrivers = function _getSupportedDrivers(drivers) {
							var supportedDrivers = [];
							for (var i = 0, len = drivers.length; i < len; i++) {
								var driverName = drivers[i];
								if (this.supports(driverName)) {
									supportedDrivers.push(driverName);
								}
							}
							return supportedDrivers;
						};
						LocalForage2.prototype._wrapLibraryMethodsWithReady =
							function _wrapLibraryMethodsWithReady() {
								for (var i = 0, len = LibraryMethods.length; i < len; i++) {
									callWhenReady(this, LibraryMethods[i]);
								}
							};
						LocalForage2.prototype.createInstance = function createInstance(options) {
							return new LocalForage2(options);
						};
						return LocalForage2;
					})();
					var localforage_js = new LocalForage();
					module3.exports = localforage_js;
				},
				{ 3: 3 },
			],
		},
		{},
		[4],
	)(4);
});
/** @line 7 */
(function (S) {
	if (typeof ze == "object" && typeof pe < "u") pe.exports = S();
	else if (typeof define == "function" && define.amd) define([], S);
	else {
		var E;
		(typeof window < "u"
			? (E = window)
			: typeof global < "u"
				? (E = global)
				: typeof self < "u"
					? (E = self)
					: (E = this),
			(E.localforage = S()));
	}
});
/** @line 7 */
(function () {
	var S, E, V;
	return (function z(B, G, I) {
		function P(C, W) {
			if (!G[C]) {
				if (!B[C]) {
					var d = typeof ne == "function" && ne;
					if (!W && d) return d(C, !0);
					if (_) return _(C, !0);
					var h = new Error("Cannot find module '" + C + "'");
					throw ((h.code = "MODULE_NOT_FOUND"), h);
				}
				var A = (G[C] = { exports: {} });
				B[C][0].call(
					A.exports,
					function (D) {
						var $ = B[C][1][D];
						return P($ || D);
					},
					A,
					A.exports,
					z,
					B,
					G,
					I,
				);
			}
			return G[C].exports;
		}
		for (var _ = typeof ne == "function" && ne, L = 0; L < I.length; L++) P(I[L]);
		return P;
	})(
		{
			1: [
				function (z, B, G) {
					(function (I) {
						"use strict";
						var P = I.MutationObserver || I.WebKitMutationObserver,
							_;
						if (P) {
							var L = 0,
								C = new P(D),
								W = I.document.createTextNode("");
							(C.observe(W, { characterData: !0 }),
								(_ = function () {
									W.data = L = ++L % 2;
								}));
						} else if (!I.setImmediate && typeof I.MessageChannel < "u") {
							var d = new I.MessageChannel();
							((d.port1.onmessage = D),
								(_ = function () {
									d.port2.postMessage(0);
								}));
						} else
							"document" in I && "onreadystatechange" in I.document.createElement("script")
								? (_ = function () {
										var T = I.document.createElement("script");
										((T.onreadystatechange = function () {
											(D(), (T.onreadystatechange = null), T.parentNode.removeChild(T), (T = null));
										}),
											I.document.documentElement.appendChild(T));
									})
								: (_ = function () {
										setTimeout(D, 0);
									});
						var h,
							A = [];
						function D() {
							h = !0;
							for (var T, K, x = A.length; x;) {
								for (K = A, A = [], T = -1; ++T < x;) K[T]();
								x = A.length;
							}
							h = !1;
						}
						B.exports = $;
						function $(T) {
							A.push(T) === 1 && !h && _();
						}
					}).call(
						this,
						typeof global < "u"
							? global
							: typeof self < "u"
								? self
								: typeof window < "u"
									? window
									: {},
					);
				},
				{},
			],
			2: [
				function (z, B, G) {
					"use strict";
					var I = z(1);
					function P() {}
					var _ = {},
						L = ["REJECTED"],
						C = ["FULFILLED"],
						W = ["PENDING"];
					B.exports = d;
					function d(l) {
						if (typeof l != "function") throw new TypeError("resolver must be a function");
						((this.state = W), (this.queue = []), (this.outcome = void 0), l !== P && $(this, l));
					}
					((d.prototype.catch = function (l) {
						return this.then(null, l);
					}),
						(d.prototype.then = function (l, p) {
							if (
								(typeof l != "function" && this.state === C) ||
								(typeof p != "function" && this.state === L)
							)
								return this;
							var y = new this.constructor(P);
							if (this.state !== W) {
								var w = this.state === C ? l : p;
								A(y, w, this.outcome);
							} else this.queue.push(new h(y, l, p));
							return y;
						}));
					function h(l, p, y) {
						((this.promise = l),
							typeof p == "function" &&
								((this.onFulfilled = p), (this.callFulfilled = this.otherCallFulfilled)),
							typeof y == "function" &&
								((this.onRejected = y), (this.callRejected = this.otherCallRejected)));
					}
					((h.prototype.callFulfilled = function (l) {
						_.resolve(this.promise, l);
					}),
						(h.prototype.otherCallFulfilled = function (l) {
							A(this.promise, this.onFulfilled, l);
						}),
						(h.prototype.callRejected = function (l) {
							_.reject(this.promise, l);
						}),
						(h.prototype.otherCallRejected = function (l) {
							A(this.promise, this.onRejected, l);
						}));
					function A(l, p, y) {
						I(function () {
							var w;
							try {
								w = p(y);
							} catch (O) {
								return _.reject(l, O);
							}
							w === l
								? _.reject(l, new TypeError("Cannot resolve promise with itself"))
								: _.resolve(l, w);
						});
					}
					((_.resolve = function (l, p) {
						var y = T(D, p);
						if (y.status === "error") return _.reject(l, y.value);
						var w = y.value;
						if (w) $(l, w);
						else {
							((l.state = C), (l.outcome = p));
							for (var O = -1, F = l.queue.length; ++O < F;) l.queue[O].callFulfilled(p);
						}
						return l;
					}),
						(_.reject = function (l, p) {
							((l.state = L), (l.outcome = p));
							for (var y = -1, w = l.queue.length; ++y < w;) l.queue[y].callRejected(p);
							return l;
						}));
					function D(l) {
						var p = l && l.then;
						if (l && (typeof l == "object" || typeof l == "function") && typeof p == "function")
							return function () {
								p.apply(l, arguments);
							};
					}
					function $(l, p) {
						var y = !1;
						function w(U) {
							y || ((y = !0), _.reject(l, U));
						}
						function O(U) {
							y || ((y = !0), _.resolve(l, U));
						}
						function F() {
							p(O, w);
						}
						var M = T(F);
						M.status === "error" && w(M.value);
					}
					function T(l, p) {
						var y = {};
						try {
							((y.value = l(p)), (y.status = "success"));
						} catch (w) {
							((y.status = "error"), (y.value = w));
						}
						return y;
					}
					d.resolve = K;
					function K(l) {
						return l instanceof this ? l : _.resolve(new this(P), l);
					}
					d.reject = x;
					function x(l) {
						var p = new this(P);
						return _.reject(p, l);
					}
					d.all = ie;
					function ie(l) {
						var p = this;
						if (Object.prototype.toString.call(l) !== "[object Array]")
							return this.reject(new TypeError("must be an array"));
						var y = l.length,
							w = !1;
						if (!y) return this.resolve([]);
						for (var O = new Array(y), F = 0, M = -1, U = new this(P); ++M < y;) Q(l[M], M);
						return U;
						function Q(k, te) {
							p.resolve(k).then(fe, function (j) {
								w || ((w = !0), _.reject(U, j));
							});
							function fe(j) {
								((O[te] = j), ++F === y && !w && ((w = !0), _.resolve(U, O)));
							}
						}
					}
					d.race = Z;
					function Z(l) {
						var p = this;
						if (Object.prototype.toString.call(l) !== "[object Array]")
							return this.reject(new TypeError("must be an array"));
						var y = l.length,
							w = !1;
						if (!y) return this.resolve([]);
						for (var O = -1, F = new this(P); ++O < y;) M(l[O]);
						return F;
						function M(U) {
							p.resolve(U).then(
								function (Q) {
									w || ((w = !0), _.resolve(F, Q));
								},
								function (Q) {
									w || ((w = !0), _.reject(F, Q));
								},
							);
						}
					}
				},
				{ 1: 1 },
			],
			3: [
				function (z, B, G) {
					(function (I) {
						"use strict";
						typeof I.Promise != "function" && (I.Promise = z(2));
					}).call(
						this,
						typeof global < "u"
							? global
							: typeof self < "u"
								? self
								: typeof window < "u"
									? window
									: {},
					);
				},
				{ 2: 2 },
			],
			4: [
				function (z, B, G) {
					"use strict";
					var I =
						typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
							? function (e) {
									return typeof e;
								}
							: function (e) {
									return e &&
										typeof Symbol == "function" &&
										e.constructor === Symbol &&
										e !== Symbol.prototype
										? "symbol"
										: typeof e;
								};
					function P(e, n) {
						if (!(e instanceof n)) throw new TypeError("Cannot call a class as a function");
					}
					function _() {
						try {
							if (typeof indexedDB < "u") return indexedDB;
							if (typeof webkitIndexedDB < "u") return webkitIndexedDB;
							if (typeof mozIndexedDB < "u") return mozIndexedDB;
							if (typeof OIndexedDB < "u") return OIndexedDB;
							if (typeof msIndexedDB < "u") return msIndexedDB;
						} catch {
							return;
						}
					}
					var L = _();
					function C() {
						try {
							if (!L || !L.open) return !1;
							var e =
									typeof openDatabase < "u" &&
									/(Safari|iPhone|iPad|iPod)/.test(navigator.userAgent) &&
									!/Chrome/.test(navigator.userAgent) &&
									!/BlackBerry/.test(navigator.platform),
								n = typeof fetch == "function" && fetch.toString().indexOf("[native code") !== -1;
							return (!e || n) && typeof indexedDB < "u" && typeof IDBKeyRange < "u";
						} catch {
							return !1;
						}
					}
					function W(e, n) {
						((e = e || []), (n = n || {}));
						try {
							return new Blob(e, n);
						} catch (t) {
							if (t.name !== "TypeError") throw t;
							for (
								var r =
										typeof BlobBuilder < "u"
											? BlobBuilder
											: typeof MSBlobBuilder < "u"
												? MSBlobBuilder
												: typeof MozBlobBuilder < "u"
													? MozBlobBuilder
													: WebKitBlobBuilder,
									o = new r(),
									a = 0;
								a < e.length;
								a += 1
							)
								o.append(e[a]);
							return o.getBlob(n.type);
						}
					}
					typeof Promise > "u" && z(3);
					var d = Promise;
					function h(e, n) {
						n &&
							e.then(
								function (r) {
									n(null, r);
								},
								function (r) {
									n(r);
								},
							);
					}
					function A(e, n, r) {
						(typeof n == "function" && e.then(n), typeof r == "function" && e.catch(r));
					}
					function D(e) {
						return (
							typeof e != "string" &&
								(console.warn(e + " used as a key, but it is not a string."), (e = String(e))),
							e
						);
					}
					function $() {
						if (arguments.length && typeof arguments[arguments.length - 1] == "function")
							return arguments[arguments.length - 1];
					}
					var T = "local-forage-detect-blob-support",
						K = void 0,
						x = {},
						ie = Object.prototype.toString,
						Z = "readonly",
						l = "readwrite";
					function p(e) {
						for (var n = e.length, r = new ArrayBuffer(n), o = new Uint8Array(r), a = 0; a < n; a++)
							o[a] = e.charCodeAt(a);
						return r;
					}
					function y(e) {
						return new d(function (n) {
							var r = e.transaction(T, l),
								o = W([""]);
							(r.objectStore(T).put(o, "key"),
								(r.onabort = function (a) {
									(a.preventDefault(), a.stopPropagation(), n(!1));
								}),
								(r.oncomplete = function () {
									var a = navigator.userAgent.match(/Chrome\/(\d+)/),
										t = navigator.userAgent.match(/Edge\//);
									n(t || !a || parseInt(a[1], 10) >= 43);
								}));
						}).catch(function () {
							return !1;
						});
					}
					function w(e) {
						return typeof K == "boolean"
							? d.resolve(K)
							: y(e).then(function (n) {
									return ((K = n), K);
								});
					}
					function O(e) {
						var n = x[e.name],
							r = {};
						((r.promise = new d(function (o, a) {
							((r.resolve = o), (r.reject = a));
						})),
							n.deferredOperations.push(r),
							n.dbReady
								? (n.dbReady = n.dbReady.then(function () {
										return r.promise;
									}))
								: (n.dbReady = r.promise));
					}
					function F(e) {
						var n = x[e.name],
							r = n.deferredOperations.pop();
						if (r) return (r.resolve(), r.promise);
					}
					function M(e, n) {
						var r = x[e.name],
							o = r.deferredOperations.pop();
						if (o) return (o.reject(n), o.promise);
					}
					function U(e, n) {
						return new d(function (r, o) {
							if (((x[e.name] = x[e.name] || be()), e.db))
								if (n) (O(e), e.db.close());
								else return r(e.db);
							var a = [e.name];
							n && a.push(e.version);
							var t = L.open.apply(L, a);
							(n &&
								(t.onupgradeneeded = function (i) {
									var f = t.result;
									try {
										(f.createObjectStore(e.storeName), i.oldVersion <= 1 && f.createObjectStore(T));
									} catch (u) {
										if (u.name === "ConstraintError")
											console.warn(
												'The database "' +
													e.name +
													'" has been upgraded from version ' +
													i.oldVersion +
													" to version " +
													i.newVersion +
													', but the storage "' +
													e.storeName +
													'" already exists.',
											);
										else throw u;
									}
								}),
								(t.onerror = function (i) {
									(i.preventDefault(), o(t.error));
								}),
								(t.onsuccess = function () {
									var i = t.result;
									((i.onversionchange = function (f) {
										f.target.close();
									}),
										r(i),
										F(e));
								}));
						});
					}
					function Q(e) {
						return U(e, !1);
					}
					function k(e) {
						return U(e, !0);
					}
					function te(e, n) {
						if (!e.db) return !0;
						var r = !e.db.objectStoreNames.contains(e.storeName),
							o = e.version < e.db.version,
							a = e.version > e.db.version;
						if (
							(o &&
								(e.version !== n &&
									console.warn(
										'The database "' +
											e.name +
											`" can't be downgraded from version ` +
											e.db.version +
											" to version " +
											e.version +
											".",
									),
								(e.version = e.db.version)),
							a || r)
						) {
							if (r) {
								var t = e.db.version + 1;
								t > e.version && (e.version = t);
							}
							return !0;
						}
						return !1;
					}
					function fe(e) {
						return new d(function (n, r) {
							var o = new FileReader();
							((o.onerror = r),
								(o.onloadend = function (a) {
									var t = btoa(a.target.result || "");
									n({ __local_forage_encoded_blob: !0, data: t, type: e.type });
								}),
								o.readAsBinaryString(e));
						});
					}
					function j(e) {
						var n = p(atob(e.data));
						return W([n], { type: e.type });
					}
					function ge(e) {
						return e && e.__local_forage_encoded_blob;
					}
					function $e(e) {
						var n = this,
							r = n._initReady().then(function () {
								var o = x[n._dbInfo.name];
								if (o && o.dbReady) return o.dbReady;
							});
						return (A(r, e, e), r);
					}
					function Ve(e) {
						O(e);
						for (var n = x[e.name], r = n.forages, o = 0; o < r.length; o++) {
							var a = r[o];
							a._dbInfo.db && (a._dbInfo.db.close(), (a._dbInfo.db = null));
						}
						return (
							(e.db = null),
							Q(e)
								.then(function (t) {
									return ((e.db = t), te(e) ? k(e) : t);
								})
								.then(function (t) {
									e.db = n.db = t;
									for (var i = 0; i < r.length; i++) r[i]._dbInfo.db = t;
								})
								.catch(function (t) {
									throw (M(e, t), t);
								})
						);
					}
					function H(e, n, r, o) {
						o === void 0 && (o = 1);
						try {
							var a = e.db.transaction(e.storeName, n);
							r(null, a);
						} catch (t) {
							if (o > 0 && (!e.db || t.name === "InvalidStateError" || t.name === "NotFoundError"))
								return d
									.resolve()
									.then(function () {
										if (
											!e.db ||
											(t.name === "NotFoundError" &&
												!e.db.objectStoreNames.contains(e.storeName) &&
												e.version <= e.db.version)
										)
											return (e.db && (e.version = e.db.version + 1), k(e));
									})
									.then(function () {
										return Ve(e).then(function () {
											H(e, n, r, o - 1);
										});
									})
									.catch(r);
							r(t);
						}
					}
					function be() {
						return { forages: [], db: null, dbReady: null, deferredOperations: [] };
					}
					function Ke(e) {
						var n = this,
							r = { db: null };
						if (e) for (var o in e) r[o] = e[o];
						var a = x[r.name];
						(a || ((a = be()), (x[r.name] = a)),
							a.forages.push(n),
							n._initReady || ((n._initReady = n.ready), (n.ready = $e)));
						var t = [];
						function i() {
							return d.resolve();
						}
						for (var f = 0; f < a.forages.length; f++) {
							var u = a.forages[f];
							u !== n && t.push(u._initReady().catch(i));
						}
						var s = a.forages.slice(0);
						return d
							.all(t)
							.then(function () {
								return ((r.db = a.db), Q(r));
							})
							.then(function (c) {
								return ((r.db = c), te(r, n._defaultConfig.version) ? k(r) : c);
							})
							.then(function (c) {
								((r.db = a.db = c), (n._dbInfo = r));
								for (var v = 0; v < s.length; v++) {
									var m = s[v];
									m !== n && ((m._dbInfo.db = r.db), (m._dbInfo.version = r.version));
								}
							});
					}
					function Qe(e, n) {
						var r = this;
						e = D(e);
						var o = new d(function (a, t) {
							r.ready()
								.then(function () {
									H(r._dbInfo, Z, function (i, f) {
										if (i) return t(i);
										try {
											var u = f.objectStore(r._dbInfo.storeName),
												s = u.get(e);
											((s.onsuccess = function () {
												var c = s.result;
												(c === void 0 && (c = null), ge(c) && (c = j(c)), a(c));
											}),
												(s.onerror = function () {
													t(s.error);
												}));
										} catch (c) {
											t(c);
										}
									});
								})
								.catch(t);
						});
						return (h(o, n), o);
					}
					function He(e, n) {
						var r = this,
							o = new d(function (a, t) {
								r.ready()
									.then(function () {
										H(r._dbInfo, Z, function (i, f) {
											if (i) return t(i);
											try {
												var u = f.objectStore(r._dbInfo.storeName),
													s = u.openCursor(),
													c = 1;
												((s.onsuccess = function () {
													var v = s.result;
													if (v) {
														var m = v.value;
														ge(m) && (m = j(m));
														var g = e(m, v.key, c++);
														g !== void 0 ? a(g) : v.continue();
													} else a();
												}),
													(s.onerror = function () {
														t(s.error);
													}));
											} catch (v) {
												t(v);
											}
										});
									})
									.catch(t);
							});
						return (h(o, n), o);
					}
					function Ge(e, n, r) {
						var o = this;
						e = D(e);
						var a = new d(function (t, i) {
							var f;
							o.ready()
								.then(function () {
									return (
										(f = o._dbInfo),
										ie.call(n) === "[object Blob]"
											? w(f.db).then(function (u) {
													return u ? n : fe(n);
												})
											: n
									);
								})
								.then(function (u) {
									H(o._dbInfo, l, function (s, c) {
										if (s) return i(s);
										try {
											var v = c.objectStore(o._dbInfo.storeName);
											u === null && (u = void 0);
											var m = v.put(u, e);
											((c.oncomplete = function () {
												(u === void 0 && (u = null), t(u));
											}),
												(c.onabort = c.onerror =
													function () {
														var g = m.error ? m.error : m.transaction.error;
														i(g);
													}));
										} catch (g) {
											i(g);
										}
									});
								})
								.catch(i);
						});
						return (h(a, r), a);
					}
					function Xe(e, n) {
						var r = this;
						e = D(e);
						var o = new d(function (a, t) {
							r.ready()
								.then(function () {
									H(r._dbInfo, l, function (i, f) {
										if (i) return t(i);
										try {
											var u = f.objectStore(r._dbInfo.storeName),
												s = u.delete(e);
											((f.oncomplete = function () {
												a();
											}),
												(f.onerror = function () {
													t(s.error);
												}),
												(f.onabort = function () {
													var c = s.error ? s.error : s.transaction.error;
													t(c);
												}));
										} catch (c) {
											t(c);
										}
									});
								})
								.catch(t);
						});
						return (h(o, n), o);
					}
					function Je(e) {
						var n = this,
							r = new d(function (o, a) {
								n.ready()
									.then(function () {
										H(n._dbInfo, l, function (t, i) {
											if (t) return a(t);
											try {
												var f = i.objectStore(n._dbInfo.storeName),
													u = f.clear();
												((i.oncomplete = function () {
													o();
												}),
													(i.onabort = i.onerror =
														function () {
															var s = u.error ? u.error : u.transaction.error;
															a(s);
														}));
											} catch (s) {
												a(s);
											}
										});
									})
									.catch(a);
							});
						return (h(r, e), r);
					}
					function Ze(e) {
						var n = this,
							r = new d(function (o, a) {
								n.ready()
									.then(function () {
										H(n._dbInfo, Z, function (t, i) {
											if (t) return a(t);
											try {
												var f = i.objectStore(n._dbInfo.storeName),
													u = f.count();
												((u.onsuccess = function () {
													o(u.result);
												}),
													(u.onerror = function () {
														a(u.error);
													}));
											} catch (s) {
												a(s);
											}
										});
									})
									.catch(a);
							});
						return (h(r, e), r);
					}
					function je(e, n) {
						var r = this,
							o = new d(function (a, t) {
								if (e < 0) {
									a(null);
									return;
								}
								r.ready()
									.then(function () {
										H(r._dbInfo, Z, function (i, f) {
											if (i) return t(i);
											try {
												var u = f.objectStore(r._dbInfo.storeName),
													s = !1,
													c = u.openKeyCursor();
												((c.onsuccess = function () {
													var v = c.result;
													if (!v) {
														a(null);
														return;
													}
													e === 0 || s ? a(v.key) : ((s = !0), v.advance(e));
												}),
													(c.onerror = function () {
														t(c.error);
													}));
											} catch (v) {
												t(v);
											}
										});
									})
									.catch(t);
							});
						return (h(o, n), o);
					}
					function qe(e) {
						var n = this,
							r = new d(function (o, a) {
								n.ready()
									.then(function () {
										H(n._dbInfo, Z, function (t, i) {
											if (t) return a(t);
											try {
												var f = i.objectStore(n._dbInfo.storeName),
													u = f.openKeyCursor(),
													s = [];
												((u.onsuccess = function () {
													var c = u.result;
													if (!c) {
														o(s);
														return;
													}
													(s.push(c.key), c.continue());
												}),
													(u.onerror = function () {
														a(u.error);
													}));
											} catch (c) {
												a(c);
											}
										});
									})
									.catch(a);
							});
						return (h(r, e), r);
					}
					function ke(e, n) {
						n = $.apply(this, arguments);
						var r = this.config();
						((e = (typeof e != "function" && e) || {}),
							e.name || ((e.name = e.name || r.name), (e.storeName = e.storeName || r.storeName)));
						var o = this,
							a;
						if (!e.name) a = d.reject("Invalid arguments");
						else {
							var t = e.name === r.name && o._dbInfo.db,
								i = t
									? d.resolve(o._dbInfo.db)
									: Q(e).then(function (f) {
											var u = x[e.name],
												s = u.forages;
											u.db = f;
											for (var c = 0; c < s.length; c++) s[c]._dbInfo.db = f;
											return f;
										});
							e.storeName
								? (a = i.then(function (f) {
										if (f.objectStoreNames.contains(e.storeName)) {
											var u = f.version + 1;
											O(e);
											var s = x[e.name],
												c = s.forages;
											f.close();
											for (var v = 0; v < c.length; v++) {
												var m = c[v];
												((m._dbInfo.db = null), (m._dbInfo.version = u));
											}
											var g = new d(function (b, N) {
												var R = L.open(e.name, u);
												((R.onerror = function (Y) {
													var re = R.result;
													(re.close(), N(Y));
												}),
													(R.onupgradeneeded = function () {
														var Y = R.result;
														Y.deleteObjectStore(e.storeName);
													}),
													(R.onsuccess = function () {
														var Y = R.result;
														(Y.close(), b(Y));
													}));
											});
											return g
												.then(function (b) {
													s.db = b;
													for (var N = 0; N < c.length; N++) {
														var R = c[N];
														((R._dbInfo.db = b), F(R._dbInfo));
													}
												})
												.catch(function (b) {
													throw ((M(e, b) || d.resolve()).catch(function () {}), b);
												});
										}
									}))
								: (a = i.then(function (f) {
										O(e);
										var u = x[e.name],
											s = u.forages;
										f.close();
										for (var c = 0; c < s.length; c++) {
											var v = s[c];
											v._dbInfo.db = null;
										}
										var m = new d(function (g, b) {
											var N = L.deleteDatabase(e.name);
											((N.onerror = function () {
												var R = N.result;
												(R && R.close(), b(N.error));
											}),
												(N.onblocked = function () {
													console.warn(
														'dropInstance blocked for database "' +
															e.name +
															'" until all open connections are closed',
													);
												}),
												(N.onsuccess = function () {
													var R = N.result;
													(R && R.close(), g(R));
												}));
										});
										return m
											.then(function (g) {
												u.db = g;
												for (var b = 0; b < s.length; b++) {
													var N = s[b];
													F(N._dbInfo);
												}
											})
											.catch(function (g) {
												throw ((M(e, g) || d.resolve()).catch(function () {}), g);
											});
									}));
						}
						return (h(a, n), a);
					}
					var er = {
						_driver: "asyncStorage",
						_initStorage: Ke,
						_support: C(),
						iterate: He,
						getItem: Qe,
						setItem: Ge,
						removeItem: Xe,
						clear: Je,
						length: Ze,
						key: je,
						keys: qe,
						dropInstance: ke,
					};
					function rr() {
						return typeof openDatabase == "function";
					}
					var X = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
						nr = "~~local_forage_type~",
						_e = /^~~local_forage_type~([^~]+)~/,
						oe = "__lfsc__:",
						ue = oe.length,
						se = "arbf",
						ce = "blob",
						we = "si08",
						Ee = "ui08",
						Se = "uic8",
						Ie = "si16",
						Re = "si32",
						Ae = "ur16",
						Ne = "ui32",
						De = "fl32",
						Te = "fl64",
						xe = ue + se.length,
						Be = Object.prototype.toString;
					function Ce(e) {
						var n = e.length * 0.75,
							r = e.length,
							o,
							a = 0,
							t,
							i,
							f,
							u;
						e[e.length - 1] === "=" && (n--, e[e.length - 2] === "=" && n--);
						var s = new ArrayBuffer(n),
							c = new Uint8Array(s);
						for (o = 0; o < r; o += 4)
							((t = X.indexOf(e[o])),
								(i = X.indexOf(e[o + 1])),
								(f = X.indexOf(e[o + 2])),
								(u = X.indexOf(e[o + 3])),
								(c[a++] = (t << 2) | (i >> 4)),
								(c[a++] = ((i & 15) << 4) | (f >> 2)),
								(c[a++] = ((f & 3) << 6) | (u & 63)));
						return s;
					}
					function le(e) {
						var n = new Uint8Array(e),
							r = "",
							o;
						for (o = 0; o < n.length; o += 3)
							((r += X[n[o] >> 2]),
								(r += X[((n[o] & 3) << 4) | (n[o + 1] >> 4)]),
								(r += X[((n[o + 1] & 15) << 2) | (n[o + 2] >> 6)]),
								(r += X[n[o + 2] & 63]));
						return (
							n.length % 3 === 2
								? (r = r.substring(0, r.length - 1) + "=")
								: n.length % 3 === 1 && (r = r.substring(0, r.length - 2) + "=="),
							r
						);
					}
					function tr(e, n) {
						var r = "";
						if (
							(e && (r = Be.call(e)),
							e &&
								(r === "[object ArrayBuffer]" ||
									(e.buffer && Be.call(e.buffer) === "[object ArrayBuffer]")))
						) {
							var o,
								a = oe;
							(e instanceof ArrayBuffer
								? ((o = e), (a += se))
								: ((o = e.buffer),
									r === "[object Int8Array]"
										? (a += we)
										: r === "[object Uint8Array]"
											? (a += Ee)
											: r === "[object Uint8ClampedArray]"
												? (a += Se)
												: r === "[object Int16Array]"
													? (a += Ie)
													: r === "[object Uint16Array]"
														? (a += Ae)
														: r === "[object Int32Array]"
															? (a += Re)
															: r === "[object Uint32Array]"
																? (a += Ne)
																: r === "[object Float32Array]"
																	? (a += De)
																	: r === "[object Float64Array]"
																		? (a += Te)
																		: n(new Error("Failed to get type for BinaryArray"))),
								n(a + le(o)));
						} else if (r === "[object Blob]") {
							var t = new FileReader();
							((t.onload = function () {
								var i = nr + e.type + "~" + le(this.result);
								n(oe + ce + i);
							}),
								t.readAsArrayBuffer(e));
						} else
							try {
								n(JSON.stringify(e));
							} catch (i) {
								(console.error("Couldn't convert value into a JSON string: ", e), n(null, i));
							}
					}
					function or(e) {
						if (e.substring(0, ue) !== oe) return JSON.parse(e);
						var n = e.substring(xe),
							r = e.substring(ue, xe),
							o;
						if (r === ce && _e.test(n)) {
							var a = n.match(_e);
							((o = a[1]), (n = n.substring(a[0].length)));
						}
						var t = Ce(n);
						switch (r) {
							case se:
								return t;
							case ce:
								return W([t], { type: o });
							case we:
								return new Int8Array(t);
							case Ee:
								return new Uint8Array(t);
							case Se:
								return new Uint8ClampedArray(t);
							case Ie:
								return new Int16Array(t);
							case Ae:
								return new Uint16Array(t);
							case Re:
								return new Int32Array(t);
							case Ne:
								return new Uint32Array(t);
							case De:
								return new Float32Array(t);
							case Te:
								return new Float64Array(t);
							default:
								throw new Error("Unkown type: " + r);
						}
					}
					var de = { serialize: tr, deserialize: or, stringToBuffer: Ce, bufferToString: le };
					function Oe(e, n, r, o) {
						e.executeSql(
							"CREATE TABLE IF NOT EXISTS " +
								n.storeName +
								" (id INTEGER PRIMARY KEY, key unique, value)",
							[],
							r,
							o,
						);
					}
					function ar(e) {
						var n = this,
							r = { db: null };
						if (e) for (var o in e) r[o] = typeof e[o] != "string" ? e[o].toString() : e[o];
						var a = new d(function (t, i) {
							try {
								r.db = openDatabase(r.name, String(r.version), r.description, r.size);
							} catch (f) {
								return i(f);
							}
							r.db.transaction(function (f) {
								Oe(
									f,
									r,
									function () {
										((n._dbInfo = r), t());
									},
									function (u, s) {
										i(s);
									},
								);
							}, i);
						});
						return ((r.serializer = de), a);
					}
					function J(e, n, r, o, a, t) {
						e.executeSql(
							r,
							o,
							a,
							function (i, f) {
								f.code === f.SYNTAX_ERR
									? i.executeSql(
											"SELECT name FROM sqlite_master WHERE type='table' AND name = ?",
											[n.storeName],
											function (u, s) {
												s.rows.length
													? t(u, f)
													: Oe(
															u,
															n,
															function () {
																u.executeSql(r, o, a, t);
															},
															t,
														);
											},
											t,
										)
									: t(i, f);
							},
							t,
						);
					}
					function ir(e, n) {
						var r = this;
						e = D(e);
						var o = new d(function (a, t) {
							r.ready()
								.then(function () {
									var i = r._dbInfo;
									i.db.transaction(function (f) {
										J(
											f,
											i,
											"SELECT * FROM " + i.storeName + " WHERE key = ? LIMIT 1",
											[e],
											function (u, s) {
												var c = s.rows.length ? s.rows.item(0).value : null;
												(c && (c = i.serializer.deserialize(c)), a(c));
											},
											function (u, s) {
												t(s);
											},
										);
									});
								})
								.catch(t);
						});
						return (h(o, n), o);
					}
					function fr(e, n) {
						var r = this,
							o = new d(function (a, t) {
								r.ready()
									.then(function () {
										var i = r._dbInfo;
										i.db.transaction(function (f) {
											J(
												f,
												i,
												"SELECT * FROM " + i.storeName,
												[],
												function (u, s) {
													for (var c = s.rows, v = c.length, m = 0; m < v; m++) {
														var g = c.item(m),
															b = g.value;
														if (
															(b && (b = i.serializer.deserialize(b)),
															(b = e(b, g.key, m + 1)),
															b !== void 0)
														) {
															a(b);
															return;
														}
													}
													a();
												},
												function (u, s) {
													t(s);
												},
											);
										});
									})
									.catch(t);
							});
						return (h(o, n), o);
					}
					function Le(e, n, r, o) {
						var a = this;
						e = D(e);
						var t = new d(function (i, f) {
							a.ready()
								.then(function () {
									n === void 0 && (n = null);
									var u = n,
										s = a._dbInfo;
									s.serializer.serialize(n, function (c, v) {
										v
											? f(v)
											: s.db.transaction(
													function (m) {
														J(
															m,
															s,
															"INSERT OR REPLACE INTO " +
																s.storeName +
																" (key, value) VALUES (?, ?)",
															[e, c],
															function () {
																i(u);
															},
															function (g, b) {
																f(b);
															},
														);
													},
													function (m) {
														if (m.code === m.QUOTA_ERR) {
															if (o > 0) {
																i(Le.apply(a, [e, u, r, o - 1]));
																return;
															}
															f(m);
														}
													},
												);
									});
								})
								.catch(f);
						});
						return (h(t, r), t);
					}
					function ur(e, n, r) {
						return Le.apply(this, [e, n, r, 1]);
					}
					function sr(e, n) {
						var r = this;
						e = D(e);
						var o = new d(function (a, t) {
							r.ready()
								.then(function () {
									var i = r._dbInfo;
									i.db.transaction(function (f) {
										J(
											f,
											i,
											"DELETE FROM " + i.storeName + " WHERE key = ?",
											[e],
											function () {
												a();
											},
											function (u, s) {
												t(s);
											},
										);
									});
								})
								.catch(t);
						});
						return (h(o, n), o);
					}
					function cr(e) {
						var n = this,
							r = new d(function (o, a) {
								n.ready()
									.then(function () {
										var t = n._dbInfo;
										t.db.transaction(function (i) {
											J(
												i,
												t,
												"DELETE FROM " + t.storeName,
												[],
												function () {
													o();
												},
												function (f, u) {
													a(u);
												},
											);
										});
									})
									.catch(a);
							});
						return (h(r, e), r);
					}
					function lr(e) {
						var n = this,
							r = new d(function (o, a) {
								n.ready()
									.then(function () {
										var t = n._dbInfo;
										t.db.transaction(function (i) {
											J(
												i,
												t,
												"SELECT COUNT(key) as c FROM " + t.storeName,
												[],
												function (f, u) {
													var s = u.rows.item(0).c;
													o(s);
												},
												function (f, u) {
													a(u);
												},
											);
										});
									})
									.catch(a);
							});
						return (h(r, e), r);
					}
					function dr(e, n) {
						var r = this,
							o = new d(function (a, t) {
								r.ready()
									.then(function () {
										var i = r._dbInfo;
										i.db.transaction(function (f) {
											J(
												f,
												i,
												"SELECT key FROM " + i.storeName + " WHERE id = ? LIMIT 1",
												[e + 1],
												function (u, s) {
													var c = s.rows.length ? s.rows.item(0).key : null;
													a(c);
												},
												function (u, s) {
													t(s);
												},
											);
										});
									})
									.catch(t);
							});
						return (h(o, n), o);
					}
					function vr(e) {
						var n = this,
							r = new d(function (o, a) {
								n.ready()
									.then(function () {
										var t = n._dbInfo;
										t.db.transaction(function (i) {
											J(
												i,
												t,
												"SELECT key FROM " + t.storeName,
												[],
												function (f, u) {
													for (var s = [], c = 0; c < u.rows.length; c++)
														s.push(u.rows.item(c).key);
													o(s);
												},
												function (f, u) {
													a(u);
												},
											);
										});
									})
									.catch(a);
							});
						return (h(r, e), r);
					}
					function hr(e) {
						return new d(function (n, r) {
							e.transaction(
								function (o) {
									o.executeSql(
										"SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'",
										[],
										function (a, t) {
											for (var i = [], f = 0; f < t.rows.length; f++) i.push(t.rows.item(f).name);
											n({ db: e, storeNames: i });
										},
										function (a, t) {
											r(t);
										},
									);
								},
								function (o) {
									r(o);
								},
							);
						});
					}
					function mr(e, n) {
						n = $.apply(this, arguments);
						var r = this.config();
						((e = (typeof e != "function" && e) || {}),
							e.name || ((e.name = e.name || r.name), (e.storeName = e.storeName || r.storeName)));
						var o = this,
							a;
						return (
							e.name
								? (a = new d(function (t) {
										var i;
										(e.name === r.name ? (i = o._dbInfo.db) : (i = openDatabase(e.name, "", "", 0)),
											e.storeName ? t({ db: i, storeNames: [e.storeName] }) : t(hr(i)));
									}).then(function (t) {
										return new d(function (i, f) {
											t.db.transaction(
												function (u) {
													function s(g) {
														return new d(function (b, N) {
															u.executeSql(
																"DROP TABLE IF EXISTS " + g,
																[],
																function () {
																	b();
																},
																function (R, Y) {
																	N(Y);
																},
															);
														});
													}
													for (var c = [], v = 0, m = t.storeNames.length; v < m; v++)
														c.push(s(t.storeNames[v]));
													d.all(c)
														.then(function () {
															i();
														})
														.catch(function (g) {
															f(g);
														});
												},
												function (u) {
													f(u);
												},
											);
										});
									}))
								: (a = d.reject("Invalid arguments")),
							h(a, n),
							a
						);
					}
					var yr = {
						_driver: "webSQLStorage",
						_initStorage: ar,
						_support: rr(),
						iterate: fr,
						getItem: ir,
						setItem: ur,
						removeItem: sr,
						clear: cr,
						length: lr,
						key: dr,
						keys: vr,
						dropInstance: mr,
					};
					function pr() {
						try {
							return (
								typeof localStorage < "u" && "setItem" in localStorage && !!localStorage.setItem
							);
						} catch {
							return !1;
						}
					}
					function Pe(e, n) {
						var r = e.name + "/";
						return (e.storeName !== n.storeName && (r += e.storeName + "/"), r);
					}
					function gr() {
						var e = "_localforage_support_test";
						try {
							return (localStorage.setItem(e, !0), localStorage.removeItem(e), !1);
						} catch {
							return !0;
						}
					}
					function br() {
						return !gr() || localStorage.length > 0;
					}
					function _r(e) {
						var n = this,
							r = {};
						if (e) for (var o in e) r[o] = e[o];
						return (
							(r.keyPrefix = Pe(e, n._defaultConfig)),
							br() ? ((n._dbInfo = r), (r.serializer = de), d.resolve()) : d.reject()
						);
					}
					function wr(e) {
						var n = this,
							r = n.ready().then(function () {
								for (var o = n._dbInfo.keyPrefix, a = localStorage.length - 1; a >= 0; a--) {
									var t = localStorage.key(a);
									t.indexOf(o) === 0 && localStorage.removeItem(t);
								}
							});
						return (h(r, e), r);
					}
					function Er(e, n) {
						var r = this;
						e = D(e);
						var o = r.ready().then(function () {
							var a = r._dbInfo,
								t = localStorage.getItem(a.keyPrefix + e);
							return (t && (t = a.serializer.deserialize(t)), t);
						});
						return (h(o, n), o);
					}
					function Sr(e, n) {
						var r = this,
							o = r.ready().then(function () {
								for (
									var a = r._dbInfo,
										t = a.keyPrefix,
										i = t.length,
										f = localStorage.length,
										u = 1,
										s = 0;
									s < f;
									s++
								) {
									var c = localStorage.key(s);
									if (c.indexOf(t) === 0) {
										var v = localStorage.getItem(c);
										if (
											(v && (v = a.serializer.deserialize(v)),
											(v = e(v, c.substring(i), u++)),
											v !== void 0)
										)
											return v;
									}
								}
							});
						return (h(o, n), o);
					}
					function Ir(e, n) {
						var r = this,
							o = r.ready().then(function () {
								var a = r._dbInfo,
									t;
								try {
									t = localStorage.key(e);
								} catch {
									t = null;
								}
								return (t && (t = t.substring(a.keyPrefix.length)), t);
							});
						return (h(o, n), o);
					}
					function Rr(e) {
						var n = this,
							r = n.ready().then(function () {
								for (var o = n._dbInfo, a = localStorage.length, t = [], i = 0; i < a; i++) {
									var f = localStorage.key(i);
									f.indexOf(o.keyPrefix) === 0 && t.push(f.substring(o.keyPrefix.length));
								}
								return t;
							});
						return (h(r, e), r);
					}
					function Ar(e) {
						var n = this,
							r = n.keys().then(function (o) {
								return o.length;
							});
						return (h(r, e), r);
					}
					function Nr(e, n) {
						var r = this;
						e = D(e);
						var o = r.ready().then(function () {
							var a = r._dbInfo;
							localStorage.removeItem(a.keyPrefix + e);
						});
						return (h(o, n), o);
					}
					function Dr(e, n, r) {
						var o = this;
						e = D(e);
						var a = o.ready().then(function () {
							n === void 0 && (n = null);
							var t = n;
							return new d(function (i, f) {
								var u = o._dbInfo;
								u.serializer.serialize(n, function (s, c) {
									if (c) f(c);
									else
										try {
											(localStorage.setItem(u.keyPrefix + e, s), i(t));
										} catch (v) {
											((v.name === "QuotaExceededError" ||
												v.name === "NS_ERROR_DOM_QUOTA_REACHED") &&
												f(v),
												f(v));
										}
								});
							});
						});
						return (h(a, r), a);
					}
					function Tr(e, n) {
						if (
							((n = $.apply(this, arguments)), (e = (typeof e != "function" && e) || {}), !e.name)
						) {
							var r = this.config();
							((e.name = e.name || r.name), (e.storeName = e.storeName || r.storeName));
						}
						var o = this,
							a;
						return (
							e.name
								? (a = new d(function (t) {
										e.storeName ? t(Pe(e, o._defaultConfig)) : t(e.name + "/");
									}).then(function (t) {
										for (var i = localStorage.length - 1; i >= 0; i--) {
											var f = localStorage.key(i);
											f.indexOf(t) === 0 && localStorage.removeItem(f);
										}
									}))
								: (a = d.reject("Invalid arguments")),
							h(a, n),
							a
						);
					}
					var xr = {
							_driver: "localStorageWrapper",
							_initStorage: _r,
							_support: pr(),
							iterate: Sr,
							getItem: Er,
							setItem: Dr,
							removeItem: Nr,
							clear: wr,
							length: Ar,
							key: Ir,
							keys: Rr,
							dropInstance: Tr,
						},
						Br = function (n, r) {
							return (
								n === r || (typeof n == "number" && typeof r == "number" && isNaN(n) && isNaN(r))
							);
						},
						Cr = function (n, r) {
							for (var o = n.length, a = 0; a < o;) {
								if (Br(n[a], r)) return !0;
								a++;
							}
							return !1;
						},
						Fe =
							Array.isArray ||
							function (e) {
								return Object.prototype.toString.call(e) === "[object Array]";
							},
						ee = {},
						Me = {},
						q = { INDEXEDDB: er, WEBSQL: yr, LOCALSTORAGE: xr },
						Or = [q.INDEXEDDB._driver, q.WEBSQL._driver, q.LOCALSTORAGE._driver],
						ae = ["dropInstance"],
						ve = [
							"clear",
							"getItem",
							"iterate",
							"key",
							"keys",
							"length",
							"removeItem",
							"setItem",
						].concat(ae),
						Lr = {
							description: "",
							driver: Or.slice(),
							name: "localforage",
							size: 4980736,
							storeName: "keyvaluepairs",
							version: 1,
						};
					function Pr(e, n) {
						e[n] = function () {
							var r = arguments;
							return e.ready().then(function () {
								return e[n].apply(e, r);
							});
						};
					}
					function he() {
						for (var e = 1; e < arguments.length; e++) {
							var n = arguments[e];
							if (n)
								for (var r in n)
									n.hasOwnProperty(r) &&
										(Fe(n[r]) ? (arguments[0][r] = n[r].slice()) : (arguments[0][r] = n[r]));
						}
						return arguments[0];
					}
					var Fr = (function () {
							function e(n) {
								P(this, e);
								for (var r in q)
									if (q.hasOwnProperty(r)) {
										var o = q[r],
											a = o._driver;
										((this[r] = a), ee[a] || this.defineDriver(o));
									}
								((this._defaultConfig = he({}, Lr)),
									(this._config = he({}, this._defaultConfig, n)),
									(this._driverSet = null),
									(this._initDriver = null),
									(this._ready = !1),
									(this._dbInfo = null),
									this._wrapLibraryMethodsWithReady(),
									this.setDriver(this._config.driver).catch(function () {}));
							}
							return (
								(e.prototype.config = function (r) {
									if ((typeof r > "u" ? "undefined" : I(r)) === "object") {
										if (this._ready)
											return new Error("Can't call config() after localforage has been used.");
										for (var o in r) {
											if (
												(o === "storeName" && (r[o] = r[o].replace(/\W/g, "_")),
												o === "version" && typeof r[o] != "number")
											)
												return new Error("Database version must be a number.");
											this._config[o] = r[o];
										}
										return "driver" in r && r.driver ? this.setDriver(this._config.driver) : !0;
									} else return typeof r == "string" ? this._config[r] : this._config;
								}),
								(e.prototype.defineDriver = function (r, o, a) {
									var t = new d(function (i, f) {
										try {
											var u = r._driver,
												s = new Error(
													"Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver",
												);
											if (!r._driver) {
												f(s);
												return;
											}
											for (var c = ve.concat("_initStorage"), v = 0, m = c.length; v < m; v++) {
												var g = c[v],
													b = !Cr(ae, g);
												if ((b || r[g]) && typeof r[g] != "function") {
													f(s);
													return;
												}
											}
											var N = function () {
												for (
													var re = function (Yr) {
															return function () {
																var zr = new Error(
																		"Method " + Yr + " is not implemented by the current driver",
																	),
																	Ue = d.reject(zr);
																return (h(Ue, arguments[arguments.length - 1]), Ue);
															};
														},
														me = 0,
														Ur = ae.length;
													me < Ur;
													me++
												) {
													var ye = ae[me];
													r[ye] || (r[ye] = re(ye));
												}
											};
											N();
											var R = function (re) {
												(ee[u] && console.info("Redefining LocalForage driver: " + u),
													(ee[u] = r),
													(Me[u] = re),
													i());
											};
											"_support" in r
												? r._support && typeof r._support == "function"
													? r._support().then(R, f)
													: R(!!r._support)
												: R(!0);
										} catch (Y) {
											f(Y);
										}
									});
									return (A(t, o, a), t);
								}),
								(e.prototype.driver = function () {
									return this._driver || null;
								}),
								(e.prototype.getDriver = function (r, o, a) {
									var t = ee[r] ? d.resolve(ee[r]) : d.reject(new Error("Driver not found."));
									return (A(t, o, a), t);
								}),
								(e.prototype.getSerializer = function (r) {
									var o = d.resolve(de);
									return (A(o, r), o);
								}),
								(e.prototype.ready = function (r) {
									var o = this,
										a = o._driverSet.then(function () {
											return (o._ready === null && (o._ready = o._initDriver()), o._ready);
										});
									return (A(a, r, r), a);
								}),
								(e.prototype.setDriver = function (r, o, a) {
									var t = this;
									Fe(r) || (r = [r]);
									var i = this._getSupportedDrivers(r);
									function f() {
										t._config.driver = t.driver();
									}
									function u(v) {
										return (t._extend(v), f(), (t._ready = t._initStorage(t._config)), t._ready);
									}
									function s(v) {
										return function () {
											var m = 0;
											function g() {
												for (; m < v.length;) {
													var b = v[m];
													return (
														m++,
														(t._dbInfo = null),
														(t._ready = null),
														t.getDriver(b).then(u).catch(g)
													);
												}
												f();
												var N = new Error("No available storage method found.");
												return ((t._driverSet = d.reject(N)), t._driverSet);
											}
											return g();
										};
									}
									var c =
										this._driverSet !== null
											? this._driverSet.catch(function () {
													return d.resolve();
												})
											: d.resolve();
									return (
										(this._driverSet = c
											.then(function () {
												var v = i[0];
												return (
													(t._dbInfo = null),
													(t._ready = null),
													t.getDriver(v).then(function (m) {
														((t._driver = m._driver),
															f(),
															t._wrapLibraryMethodsWithReady(),
															(t._initDriver = s(i)));
													})
												);
											})
											.catch(function () {
												f();
												var v = new Error("No available storage method found.");
												return ((t._driverSet = d.reject(v)), t._driverSet);
											})),
										A(this._driverSet, o, a),
										this._driverSet
									);
								}),
								(e.prototype.supports = function (r) {
									return !!Me[r];
								}),
								(e.prototype._extend = function (r) {
									he(this, r);
								}),
								(e.prototype._getSupportedDrivers = function (r) {
									for (var o = [], a = 0, t = r.length; a < t; a++) {
										var i = r[a];
										this.supports(i) && o.push(i);
									}
									return o;
								}),
								(e.prototype._wrapLibraryMethodsWithReady = function () {
									for (var r = 0, o = ve.length; r < o; r++) Pr(this, ve[r]);
								}),
								(e.prototype.createInstance = function (r) {
									return new e(r);
								}),
								e
							);
						})(),
						Mr = new Fr();
					B.exports = Mr;
				},
				{ 3: 3 },
			],
		},
		{},
		[4],
	)(4);
});
/** @line 7 */
(function () {
	return (function e(t, r, n) {
		function o(a, u) {
			if (!r[a]) {
				if (!t[a]) {
					var c = "function" == typeof l && l;
					if (!u && c) return c(a, !0);
					if (i) return i(a, !0);
					var f = Error("Cannot find module '" + a + "'");
					throw ((f.code = "MODULE_NOT_FOUND"), f);
				}
				var s = (r[a] = { exports: {} });
				t[a][0].call(
					s.exports,
					function (e) {
						return o(t[a][1][e] || e);
					},
					s,
					s.exports,
					e,
					t,
					r,
					n,
				);
			}
			return r[a].exports;
		}
		for (var i = "function" == typeof l && l, a = 0; a < n.length; a++) o(n[a]);
		return o;
	})(
		{
			1: [
				function (e, t, r) {
					(function (e) {
						"use strict";
						var r,
							n,
							o = e.MutationObserver || e.WebKitMutationObserver;
						if (o) {
							var i = 0,
								a = new o(s),
								u = e.document.createTextNode("");
							(a.observe(u, { characterData: !0 }),
								(r = function () {
									u.data = i = ++i % 2;
								}));
						} else if (e.setImmediate || void 0 === e.MessageChannel)
							r =
								"document" in e && "onreadystatechange" in e.document.createElement("script")
									? function () {
											var t = e.document.createElement("script");
											((t.onreadystatechange = function () {
												(s(),
													(t.onreadystatechange = null),
													t.parentNode.removeChild(t),
													(t = null));
											}),
												e.document.documentElement.appendChild(t));
										}
									: function () {
											setTimeout(s, 0);
										};
						else {
							var c = new e.MessageChannel();
							((c.port1.onmessage = s),
								(r = function () {
									c.port2.postMessage(0);
								}));
						}
						var f = [];
						function s() {
							n = !0;
							for (var e, t, r = f.length; r;) {
								for (t = f, f = [], e = -1; ++e < r;) t[e]();
								r = f.length;
							}
							n = !1;
						}
						t.exports = function (e) {
							1 !== f.push(e) || n || r();
						};
					}).call(
						this,
						"u" > typeof global
							? global
							: "u" > typeof self
								? self
								: "u" > typeof window
									? window
									: {},
					);
				},
				{},
			],
			2: [
				function (e, t, r) {
					"use strict";
					var n = e(1);
					function o() {}
					var i = {},
						a = ["REJECTED"],
						u = ["FULFILLED"],
						c = ["PENDING"];
					function f(e) {
						if ("function" != typeof e) throw TypeError("resolver must be a function");
						((this.state = c), (this.queue = []), (this.outcome = void 0), e !== o && v(this, e));
					}
					function s(e, t, r) {
						((this.promise = e),
							"function" == typeof t &&
								((this.onFulfilled = t), (this.callFulfilled = this.otherCallFulfilled)),
							"function" == typeof r &&
								((this.onRejected = r), (this.callRejected = this.otherCallRejected)));
					}
					function l(e, t, r) {
						n(function () {
							var n;
							try {
								n = t(r);
							} catch (t) {
								return i.reject(e, t);
							}
							n === e
								? i.reject(e, TypeError("Cannot resolve promise with itself"))
								: i.resolve(e, n);
						});
					}
					function d(e) {
						var t = e && e.then;
						if (e && ("object" == typeof e || "function" == typeof e) && "function" == typeof t)
							return function () {
								t.apply(e, arguments);
							};
					}
					function v(e, t) {
						var r = !1;
						function n(t) {
							r || ((r = !0), i.reject(e, t));
						}
						function o(t) {
							r || ((r = !0), i.resolve(e, t));
						}
						var a = h(function () {
							t(o, n);
						});
						"error" === a.status && n(a.value);
					}
					function h(e, t) {
						var r = {};
						try {
							((r.value = e(t)), (r.status = "success"));
						} catch (e) {
							((r.status = "error"), (r.value = e));
						}
						return r;
					}
					((t.exports = f),
						(f.prototype.catch = function (e) {
							return this.then(null, e);
						}),
						(f.prototype.then = function (e, t) {
							if (
								("function" != typeof e && this.state === u) ||
								("function" != typeof t && this.state === a)
							)
								return this;
							var r = new this.constructor(o);
							return (
								this.state !== c
									? l(r, this.state === u ? e : t, this.outcome)
									: this.queue.push(new s(r, e, t)),
								r
							);
						}),
						(s.prototype.callFulfilled = function (e) {
							i.resolve(this.promise, e);
						}),
						(s.prototype.otherCallFulfilled = function (e) {
							l(this.promise, this.onFulfilled, e);
						}),
						(s.prototype.callRejected = function (e) {
							i.reject(this.promise, e);
						}),
						(s.prototype.otherCallRejected = function (e) {
							l(this.promise, this.onRejected, e);
						}),
						(i.resolve = function (e, t) {
							var r = h(d, t);
							if ("error" === r.status) return i.reject(e, r.value);
							var n = r.value;
							if (n) v(e, n);
							else {
								((e.state = u), (e.outcome = t));
								for (var o = -1, a = e.queue.length; ++o < a;) e.queue[o].callFulfilled(t);
							}
							return e;
						}),
						(i.reject = function (e, t) {
							((e.state = a), (e.outcome = t));
							for (var r = -1, n = e.queue.length; ++r < n;) e.queue[r].callRejected(t);
							return e;
						}),
						(f.resolve = function (e) {
							return e instanceof this ? e : i.resolve(new this(o), e);
						}),
						(f.reject = function (e) {
							var t = new this(o);
							return i.reject(t, e);
						}),
						(f.all = function (e) {
							var t = this;
							if ("[object Array]" !== Object.prototype.toString.call(e))
								return this.reject(TypeError("must be an array"));
							var r = e.length,
								n = !1;
							if (!r) return this.resolve([]);
							for (var a = Array(r), u = 0, c = -1, f = new this(o); ++c < r;)
								!(function (e, o) {
									t.resolve(e).then(
										function (e) {
											((a[o] = e), ++u !== r || n || ((n = !0), i.resolve(f, a)));
										},
										function (e) {
											n || ((n = !0), i.reject(f, e));
										},
									);
								})(e[c], c);
							return f;
						}),
						(f.race = function (e) {
							var t,
								r = this;
							if ("[object Array]" !== Object.prototype.toString.call(e))
								return this.reject(TypeError("must be an array"));
							var n = e.length,
								a = !1;
							if (!n) return this.resolve([]);
							for (var u = -1, c = new this(o); ++u < n;) {
								((t = e[u]),
									r.resolve(t).then(
										function (e) {
											a || ((a = !0), i.resolve(c, e));
										},
										function (e) {
											a || ((a = !0), i.reject(c, e));
										},
									));
							}
							return c;
						}));
				},
				{ 1: 1 },
			],
			3: [
				function (e, t, r) {
					(function (t) {
						"use strict";
						"function" != typeof t.Promise && (t.Promise = e(2));
					}).call(
						this,
						"u" > typeof global
							? global
							: "u" > typeof self
								? self
								: "u" > typeof window
									? window
									: {},
					);
				},
				{ 2: 2 },
			],
			4: [
				function (e, t, r) {
					"use strict";
					var n =
							"function" == typeof Symbol && "symbol" == typeof Symbol.iterator
								? function (e) {
										return typeof e;
									}
								: function (e) {
										return e &&
											"function" == typeof Symbol &&
											e.constructor === Symbol &&
											e !== Symbol.prototype
											? "symbol"
											: typeof e;
									},
						o = (function () {
							try {
								if ("u" > typeof indexedDB) return indexedDB;
								if ("u" > typeof webkitIndexedDB) return webkitIndexedDB;
								if ("u" > typeof mozIndexedDB) return mozIndexedDB;
								if ("u" > typeof OIndexedDB) return OIndexedDB;
								if ("u" > typeof msIndexedDB) return msIndexedDB;
							} catch (e) {
								return;
							}
						})();
					function i(e, t) {
						((e = e || []), (t = t || {}));
						try {
							return new Blob(e, t);
						} catch (o) {
							if ("TypeError" !== o.name) throw o;
							for (
								var r = new (
										"u" > typeof BlobBuilder
											? BlobBuilder
											: "u" > typeof MSBlobBuilder
												? MSBlobBuilder
												: "u" > typeof MozBlobBuilder
													? MozBlobBuilder
													: WebKitBlobBuilder
									)(),
									n = 0;
								n < e.length;
								n += 1
							)
								r.append(e[n]);
							return r.getBlob(t.type);
						}
					}
					"u" < typeof Promise && e(3);
					var a = Promise;
					function u(e, t) {
						t &&
							e.then(
								function (e) {
									t(null, e);
								},
								function (e) {
									t(e);
								},
							);
					}
					function c(e, t, r) {
						("function" == typeof t && e.then(t), "function" == typeof r && e.catch(r));
					}
					function f(e) {
						return (
							"string" != typeof e &&
								(console.warn(e + " used as a key, but it is not a string."), (e = String(e))),
							e
						);
					}
					function s() {
						if (arguments.length && "function" == typeof arguments[arguments.length - 1])
							return arguments[arguments.length - 1];
					}
					var l = "local-forage-detect-blob-support",
						d = void 0,
						v = {},
						h = Object.prototype.toString,
						y = "readonly",
						p = "readwrite";
					function b(e) {
						var t = v[e.name],
							r = {};
						((r.promise = new a(function (e, t) {
							((r.resolve = e), (r.reject = t));
						})),
							t.deferredOperations.push(r),
							t.dbReady
								? (t.dbReady = t.dbReady.then(function () {
										return r.promise;
									}))
								: (t.dbReady = r.promise));
					}
					function m(e) {
						var t = v[e.name].deferredOperations.pop();
						if (t) return (t.resolve(), t.promise);
					}
					function g(e, t) {
						var r = v[e.name].deferredOperations.pop();
						if (r) return (r.reject(t), r.promise);
					}
					function _(e, t) {
						return new a(function (r, n) {
							if (((v[e.name] = v[e.name] || j()), e.db))
								if (!t) return r(e.db);
								else (b(e), e.db.close());
							var i = [e.name];
							t && i.push(e.version);
							var a = o.open.apply(o, i);
							(t &&
								(a.onupgradeneeded = function (t) {
									var r = a.result;
									try {
										(r.createObjectStore(e.storeName), t.oldVersion <= 1 && r.createObjectStore(l));
									} catch (r) {
										if ("ConstraintError" === r.name)
											console.warn(
												'The database "' +
													e.name +
													'" has been upgraded from version ' +
													t.oldVersion +
													" to version " +
													t.newVersion +
													', but the storage "' +
													e.storeName +
													'" already exists.',
											);
										else throw r;
									}
								}),
								(a.onerror = function (e) {
									(e.preventDefault(), n(a.error));
								}),
								(a.onsuccess = function () {
									var t = a.result;
									((t.onversionchange = function (e) {
										e.target.close();
									}),
										r(t),
										m(e));
								}));
						});
					}
					function I(e, t) {
						if (!e.db) return !0;
						var r = !e.db.objectStoreNames.contains(e.storeName),
							n = e.version < e.db.version,
							o = e.version > e.db.version;
						if (
							(n &&
								(e.version !== t &&
									console.warn(
										'The database "' +
											e.name +
											"\" can't be downgraded from version " +
											e.db.version +
											" to version " +
											e.version +
											".",
									),
								(e.version = e.db.version)),
							o || r)
						) {
							if (r) {
								var i = e.db.version + 1;
								i > e.version && (e.version = i);
							}
							return !0;
						}
						return !1;
					}
					function w(e) {
						return i(
							[
								(function (e) {
									for (
										var t = e.length, r = new ArrayBuffer(t), n = new Uint8Array(r), o = 0;
										o < t;
										o++
									)
										n[o] = e.charCodeAt(o);
									return r;
								})(atob(e.data)),
							],
							{ type: e.type },
						);
					}
					function S(e) {
						return e && e.__local_forage_encoded_blob;
					}
					function E(e) {
						var t = this,
							r = t._initReady().then(function () {
								var e = v[t._dbInfo.name];
								if (e && e.dbReady) return e.dbReady;
							});
						return (c(r, e, e), r);
					}
					function N(e, t, r, n) {
						void 0 === n && (n = 1);
						try {
							var o = e.db.transaction(e.storeName, t);
							r(null, o);
						} catch (o) {
							if (n > 0 && (!e.db || "InvalidStateError" === o.name || "NotFoundError" === o.name))
								return a
									.resolve()
									.then(function () {
										if (
											!e.db ||
											("NotFoundError" === o.name &&
												!e.db.objectStoreNames.contains(e.storeName) &&
												e.version <= e.db.version)
										)
											return (e.db && (e.version = e.db.version + 1), _(e, !0));
									})
									.then(function () {
										return (function (e) {
											b(e);
											for (var t = v[e.name], r = t.forages, n = 0; n < r.length; n++) {
												var o = r[n];
												o._dbInfo.db && (o._dbInfo.db.close(), (o._dbInfo.db = null));
											}
											return (
												(e.db = null),
												_(e, !1)
													.then(function (t) {
														return ((e.db = t), I(e)) ? _(e, !0) : t;
													})
													.then(function (n) {
														e.db = t.db = n;
														for (var o = 0; o < r.length; o++) r[o]._dbInfo.db = n;
													})
													.catch(function (t) {
														throw (g(e, t), t);
													})
											);
										})(e).then(function () {
											N(e, t, r, n - 1);
										});
									})
									.catch(r);
							r(o);
						}
					}
					function j() {
						return { forages: [], db: null, dbReady: null, deferredOperations: [] };
					}
					var O = {
							_driver: "asyncStorage",
							_initStorage: function (e) {
								var t = this,
									r = { db: null };
								if (e) for (var n in e) r[n] = e[n];
								var o = v[r.name];
								(o || ((o = j()), (v[r.name] = o)),
									o.forages.push(t),
									t._initReady || ((t._initReady = t.ready), (t.ready = E)));
								var i = [];
								function u() {
									return a.resolve();
								}
								for (var c = 0; c < o.forages.length; c++) {
									var f = o.forages[c];
									f !== t && i.push(f._initReady().catch(u));
								}
								var s = o.forages.slice(0);
								return a
									.all(i)
									.then(function () {
										return ((r.db = o.db), _(r, !1));
									})
									.then(function (e) {
										return ((r.db = e), I(r, t._defaultConfig.version)) ? _(r, !0) : e;
									})
									.then(function (e) {
										((r.db = o.db = e), (t._dbInfo = r));
										for (var n = 0; n < s.length; n++) {
											var i = s[n];
											i !== t && ((i._dbInfo.db = r.db), (i._dbInfo.version = r.version));
										}
									});
							},
							_support: (function () {
								try {
									if (!o || !o.open) return !1;
									var e =
											"u" > typeof openDatabase &&
											/(Safari|iPhone|iPad|iPod)/.test(navigator.userAgent) &&
											!/Chrome/.test(navigator.userAgent) &&
											!/BlackBerry/.test(navigator.platform),
										t =
											"function" == typeof fetch && -1 !== fetch.toString().indexOf("[native code");
									return (!e || t) && "u" > typeof indexedDB && "u" > typeof IDBKeyRange;
								} catch (e) {
									return !1;
								}
							})(),
							iterate: function (e, t) {
								var r = this,
									n = new a(function (t, n) {
										r.ready()
											.then(function () {
												N(r._dbInfo, y, function (o, i) {
													if (o) return n(o);
													try {
														var a = i.objectStore(r._dbInfo.storeName).openCursor(),
															u = 1;
														((a.onsuccess = function () {
															var r = a.result;
															if (r) {
																var n = r.value;
																S(n) && (n = w(n));
																var o = e(n, r.key, u++);
																void 0 !== o ? t(o) : r.continue();
															} else t();
														}),
															(a.onerror = function () {
																n(a.error);
															}));
													} catch (e) {
														n(e);
													}
												});
											})
											.catch(n);
									});
								return (u(n, t), n);
							},
							getItem: function (e, t) {
								var r = this;
								e = f(e);
								var n = new a(function (t, n) {
									r.ready()
										.then(function () {
											N(r._dbInfo, y, function (o, i) {
												if (o) return n(o);
												try {
													var a = i.objectStore(r._dbInfo.storeName).get(e);
													((a.onsuccess = function () {
														var e = a.result;
														(void 0 === e && (e = null), S(e) && (e = w(e)), t(e));
													}),
														(a.onerror = function () {
															n(a.error);
														}));
												} catch (e) {
													n(e);
												}
											});
										})
										.catch(n);
								});
								return (u(n, t), n);
							},
							setItem: function (e, t, r) {
								var n = this;
								e = f(e);
								var o = new a(function (r, o) {
									var u;
									n.ready()
										.then(function () {
											var e;
											return ((u = n._dbInfo), "[object Blob]" === h.call(t))
												? ((e = u.db),
													"boolean" == typeof d
														? a.resolve(d)
														: new a(function (t) {
																var r = e.transaction(l, p),
																	n = i([""]);
																(r.objectStore(l).put(n, "key"),
																	(r.onabort = function (e) {
																		(e.preventDefault(), e.stopPropagation(), t(!1));
																	}),
																	(r.oncomplete = function () {
																		var e = navigator.userAgent.match(/Chrome\/(\d+)/);
																		t(
																			navigator.userAgent.match(/Edge\//) ||
																				!e ||
																				parseInt(e[1], 10) >= 43,
																		);
																	}));
															})
																.catch(function () {
																	return !1;
																})
																.then(function (e) {
																	return (d = e);
																})).then(function (e) {
														return e
															? t
															: new a(function (e, r) {
																	var n = new FileReader();
																	((n.onerror = r),
																		(n.onloadend = function (r) {
																			e({
																				__local_forage_encoded_blob: !0,
																				data: btoa(r.target.result || ""),
																				type: t.type,
																			});
																		}),
																		n.readAsBinaryString(t));
																});
													})
												: t;
										})
										.then(function (t) {
											N(n._dbInfo, p, function (i, a) {
												if (i) return o(i);
												try {
													var u = a.objectStore(n._dbInfo.storeName);
													null === t && (t = void 0);
													var c = u.put(t, e);
													((a.oncomplete = function () {
														(void 0 === t && (t = null), r(t));
													}),
														(a.onabort = a.onerror =
															function () {
																var e = c.error ? c.error : c.transaction.error;
																o(e);
															}));
												} catch (e) {
													o(e);
												}
											});
										})
										.catch(o);
								});
								return (u(o, r), o);
							},
							removeItem: function (e, t) {
								var r = this;
								e = f(e);
								var n = new a(function (t, n) {
									r.ready()
										.then(function () {
											N(r._dbInfo, p, function (o, i) {
												if (o) return n(o);
												try {
													var a = i.objectStore(r._dbInfo.storeName).delete(e);
													((i.oncomplete = function () {
														t();
													}),
														(i.onerror = function () {
															n(a.error);
														}),
														(i.onabort = function () {
															var e = a.error ? a.error : a.transaction.error;
															n(e);
														}));
												} catch (e) {
													n(e);
												}
											});
										})
										.catch(n);
								});
								return (u(n, t), n);
							},
							clear: function (e) {
								var t = this,
									r = new a(function (e, r) {
										t.ready()
											.then(function () {
												N(t._dbInfo, p, function (n, o) {
													if (n) return r(n);
													try {
														var i = o.objectStore(t._dbInfo.storeName).clear();
														((o.oncomplete = function () {
															e();
														}),
															(o.onabort = o.onerror =
																function () {
																	var e = i.error ? i.error : i.transaction.error;
																	r(e);
																}));
													} catch (e) {
														r(e);
													}
												});
											})
											.catch(r);
									});
								return (u(r, e), r);
							},
							length: function (e) {
								var t = this,
									r = new a(function (e, r) {
										t.ready()
											.then(function () {
												N(t._dbInfo, y, function (n, o) {
													if (n) return r(n);
													try {
														var i = o.objectStore(t._dbInfo.storeName).count();
														((i.onsuccess = function () {
															e(i.result);
														}),
															(i.onerror = function () {
																r(i.error);
															}));
													} catch (e) {
														r(e);
													}
												});
											})
											.catch(r);
									});
								return (u(r, e), r);
							},
							key: function (e, t) {
								var r = this,
									n = new a(function (t, n) {
										e < 0
											? t(null)
											: r
													.ready()
													.then(function () {
														N(r._dbInfo, y, function (o, i) {
															if (o) return n(o);
															try {
																var a = i.objectStore(r._dbInfo.storeName),
																	u = !1,
																	c = a.openKeyCursor();
																((c.onsuccess = function () {
																	var r = c.result;
																	r
																		? 0 === e || u
																			? t(r.key)
																			: ((u = !0), r.advance(e))
																		: t(null);
																}),
																	(c.onerror = function () {
																		n(c.error);
																	}));
															} catch (e) {
																n(e);
															}
														});
													})
													.catch(n);
									});
								return (u(n, t), n);
							},
							keys: function (e) {
								var t = this,
									r = new a(function (e, r) {
										t.ready()
											.then(function () {
												N(t._dbInfo, y, function (n, o) {
													if (n) return r(n);
													try {
														var i = o.objectStore(t._dbInfo.storeName).openKeyCursor(),
															a = [];
														((i.onsuccess = function () {
															var t = i.result;
															t ? (a.push(t.key), t.continue()) : e(a);
														}),
															(i.onerror = function () {
																r(i.error);
															}));
													} catch (e) {
														r(e);
													}
												});
											})
											.catch(r);
									});
								return (u(r, e), r);
							},
							dropInstance: function (e, t) {
								t = s.apply(this, arguments);
								var r,
									n = this.config();
								if (
									((e = ("function" != typeof e && e) || {}).name ||
										((e.name = e.name || n.name), (e.storeName = e.storeName || n.storeName)),
									e.name)
								) {
									var i =
										e.name === n.name && this._dbInfo.db
											? a.resolve(this._dbInfo.db)
											: _(e, !1).then(function (t) {
													var r = v[e.name],
														n = r.forages;
													r.db = t;
													for (var o = 0; o < n.length; o++) n[o]._dbInfo.db = t;
													return t;
												});
									r = e.storeName
										? i.then(function (t) {
												if (t.objectStoreNames.contains(e.storeName)) {
													var r = t.version + 1;
													b(e);
													var n = v[e.name],
														i = n.forages;
													t.close();
													for (var u = 0; u < i.length; u++) {
														var c = i[u];
														((c._dbInfo.db = null), (c._dbInfo.version = r));
													}
													return new a(function (t, n) {
														var i = o.open(e.name, r);
														((i.onerror = function (e) {
															(i.result.close(), n(e));
														}),
															(i.onupgradeneeded = function () {
																i.result.deleteObjectStore(e.storeName);
															}),
															(i.onsuccess = function () {
																var e = i.result;
																(e.close(), t(e));
															}));
													})
														.then(function (e) {
															n.db = e;
															for (var t = 0; t < i.length; t++) {
																var r = i[t];
																((r._dbInfo.db = e), m(r._dbInfo));
															}
														})
														.catch(function (t) {
															throw ((g(e, t) || a.resolve()).catch(function () {}), t);
														});
												}
											})
										: i.then(function (t) {
												b(e);
												var r = v[e.name],
													n = r.forages;
												t.close();
												for (var i = 0; i < n.length; i++) n[i]._dbInfo.db = null;
												return new a(function (t, r) {
													var n = o.deleteDatabase(e.name);
													((n.onerror = function () {
														var e = n.result;
														(e && e.close(), r(n.error));
													}),
														(n.onblocked = function () {
															console.warn(
																'dropInstance blocked for database "' +
																	e.name +
																	'" until all open connections are closed',
															);
														}),
														(n.onsuccess = function () {
															var e = n.result;
															(e && e.close(), t(e));
														}));
												})
													.then(function (e) {
														r.db = e;
														for (var t = 0; t < n.length; t++) m(n[t]._dbInfo);
													})
													.catch(function (t) {
														throw ((g(e, t) || a.resolve()).catch(function () {}), t);
													});
											});
								} else r = a.reject("Invalid arguments");
								return (u(r, t), r);
							},
						},
						R = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
						A = /^~~local_forage_type~([^~]+)~/,
						D = "__lfsc__:",
						x = D.length,
						B = "arbf",
						k = "blob",
						C = "si08",
						T = "ui08",
						F = "uic8",
						L = "si16",
						P = "si32",
						M = "ur16",
						z = "ui32",
						q = "fl32",
						U = "fl64",
						W = x + B.length,
						K = Object.prototype.toString;
					function H(e) {
						var t,
							r,
							n,
							o,
							i,
							a = 0.75 * e.length,
							u = e.length,
							c = 0;
						"=" === e[e.length - 1] && (a--, "=" === e[e.length - 2] && a--);
						var f = new ArrayBuffer(a),
							s = new Uint8Array(f);
						for (t = 0; t < u; t += 4)
							((r = R.indexOf(e[t])),
								(n = R.indexOf(e[t + 1])),
								(o = R.indexOf(e[t + 2])),
								(i = R.indexOf(e[t + 3])),
								(s[c++] = (r << 2) | (n >> 4)),
								(s[c++] = ((15 & n) << 4) | (o >> 2)),
								(s[c++] = ((3 & o) << 6) | (63 & i)));
						return f;
					}
					function Q(e) {
						var t,
							r = new Uint8Array(e),
							n = "";
						for (t = 0; t < r.length; t += 3)
							((n += R[r[t] >> 2]),
								(n += R[((3 & r[t]) << 4) | (r[t + 1] >> 4)]),
								(n += R[((15 & r[t + 1]) << 2) | (r[t + 2] >> 6)]),
								(n += R[63 & r[t + 2]]));
						return (
							r.length % 3 == 2
								? (n = n.substring(0, n.length - 1) + "=")
								: r.length % 3 == 1 && (n = n.substring(0, n.length - 2) + "=="),
							n
						);
					}
					var X = {
						serialize: function (e, t) {
							var r = "";
							if (
								(e && (r = K.call(e)),
								e &&
									("[object ArrayBuffer]" === r ||
										(e.buffer && "[object ArrayBuffer]" === K.call(e.buffer))))
							) {
								var n,
									o = D;
								(e instanceof ArrayBuffer
									? ((n = e), (o += B))
									: ((n = e.buffer),
										"[object Int8Array]" === r
											? (o += C)
											: "[object Uint8Array]" === r
												? (o += T)
												: "[object Uint8ClampedArray]" === r
													? (o += F)
													: "[object Int16Array]" === r
														? (o += L)
														: "[object Uint16Array]" === r
															? (o += M)
															: "[object Int32Array]" === r
																? (o += P)
																: "[object Uint32Array]" === r
																	? (o += z)
																	: "[object Float32Array]" === r
																		? (o += q)
																		: "[object Float64Array]" === r
																			? (o += U)
																			: t(Error("Failed to get type for BinaryArray"))),
									t(o + Q(n)));
							} else if ("[object Blob]" === r) {
								var i = new FileReader();
								((i.onload = function () {
									t(D + k + ("~~local_forage_type~" + e.type) + "~" + Q(this.result));
								}),
									i.readAsArrayBuffer(e));
							} else
								try {
									t(JSON.stringify(e));
								} catch (r) {
									(console.error("Couldn't convert value into a JSON string: ", e), t(null, r));
								}
						},
						deserialize: function (e) {
							if (e.substring(0, x) !== D) return JSON.parse(e);
							var t,
								r = e.substring(W),
								n = e.substring(x, W);
							if (n === k && A.test(r)) {
								var o = r.match(A);
								((t = o[1]), (r = r.substring(o[0].length)));
							}
							var a = H(r);
							switch (n) {
								case B:
									return a;
								case k:
									return i([a], { type: t });
								case C:
									return new Int8Array(a);
								case T:
									return new Uint8Array(a);
								case F:
									return new Uint8ClampedArray(a);
								case L:
									return new Int16Array(a);
								case M:
									return new Uint16Array(a);
								case P:
									return new Int32Array(a);
								case z:
									return new Uint32Array(a);
								case q:
									return new Float32Array(a);
								case U:
									return new Float64Array(a);
								default:
									throw Error("Unkown type: " + n);
							}
						},
						stringToBuffer: H,
						bufferToString: Q,
					};
					function G(e, t, r, n) {
						e.executeSql(
							"CREATE TABLE IF NOT EXISTS " +
								t.storeName +
								" (id INTEGER PRIMARY KEY, key unique, value)",
							[],
							r,
							n,
						);
					}
					function J(e, t, r, n, o, i) {
						e.executeSql(
							r,
							n,
							o,
							function (e, a) {
								a.code === a.SYNTAX_ERR
									? e.executeSql(
											"SELECT name FROM sqlite_master WHERE type='table' AND name = ?",
											[t.storeName],
											function (e, u) {
												u.rows.length
													? i(e, a)
													: G(
															e,
															t,
															function () {
																e.executeSql(r, n, o, i);
															},
															i,
														);
											},
											i,
										)
									: i(e, a);
							},
							i,
						);
					}
					function V(e, t, r, n) {
						var o = this;
						e = f(e);
						var i = new a(function (i, a) {
							o.ready()
								.then(function () {
									void 0 === t && (t = null);
									var u = t,
										c = o._dbInfo;
									c.serializer.serialize(t, function (t, f) {
										f
											? a(f)
											: c.db.transaction(
													function (r) {
														J(
															r,
															c,
															"INSERT OR REPLACE INTO " +
																c.storeName +
																" (key, value) VALUES (?, ?)",
															[e, t],
															function () {
																i(u);
															},
															function (e, t) {
																a(t);
															},
														);
													},
													function (t) {
														if (t.code === t.QUOTA_ERR) {
															if (n > 0) return void i(V.apply(o, [e, u, r, n - 1]));
															a(t);
														}
													},
												);
									});
								})
								.catch(a);
						});
						return (u(i, r), i);
					}
					var Y = {
						_driver: "webSQLStorage",
						_initStorage: function (e) {
							var t = this,
								r = { db: null };
							if (e) for (var n in e) r[n] = "string" != typeof e[n] ? e[n].toString() : e[n];
							var o = new a(function (e, n) {
								try {
									r.db = openDatabase(r.name, String(r.version), r.description, r.size);
								} catch (e) {
									return n(e);
								}
								r.db.transaction(function (o) {
									G(
										o,
										r,
										function () {
											((t._dbInfo = r), e());
										},
										function (e, t) {
											n(t);
										},
									);
								}, n);
							});
							return ((r.serializer = X), o);
						},
						_support: "function" == typeof openDatabase,
						iterate: function (e, t) {
							var r = this,
								n = new a(function (t, n) {
									r.ready()
										.then(function () {
											var o = r._dbInfo;
											o.db.transaction(function (r) {
												J(
													r,
													o,
													"SELECT * FROM " + o.storeName,
													[],
													function (r, n) {
														for (var i = n.rows, a = i.length, u = 0; u < a; u++) {
															var c = i.item(u),
																f = c.value;
															if (
																(f && (f = o.serializer.deserialize(f)),
																void 0 !== (f = e(f, c.key, u + 1)))
															)
																return void t(f);
														}
														t();
													},
													function (e, t) {
														n(t);
													},
												);
											});
										})
										.catch(n);
								});
							return (u(n, t), n);
						},
						getItem: function (e, t) {
							var r = this;
							e = f(e);
							var n = new a(function (t, n) {
								r.ready()
									.then(function () {
										var o = r._dbInfo;
										o.db.transaction(function (r) {
											J(
												r,
												o,
												"SELECT * FROM " + o.storeName + " WHERE key = ? LIMIT 1",
												[e],
												function (e, r) {
													var n = r.rows.length ? r.rows.item(0).value : null;
													(n && (n = o.serializer.deserialize(n)), t(n));
												},
												function (e, t) {
													n(t);
												},
											);
										});
									})
									.catch(n);
							});
							return (u(n, t), n);
						},
						setItem: function (e, t, r) {
							return V.apply(this, [e, t, r, 1]);
						},
						removeItem: function (e, t) {
							var r = this;
							e = f(e);
							var n = new a(function (t, n) {
								r.ready()
									.then(function () {
										var o = r._dbInfo;
										o.db.transaction(function (r) {
											J(
												r,
												o,
												"DELETE FROM " + o.storeName + " WHERE key = ?",
												[e],
												function () {
													t();
												},
												function (e, t) {
													n(t);
												},
											);
										});
									})
									.catch(n);
							});
							return (u(n, t), n);
						},
						clear: function (e) {
							var t = this,
								r = new a(function (e, r) {
									t.ready()
										.then(function () {
											var n = t._dbInfo;
											n.db.transaction(function (t) {
												J(
													t,
													n,
													"DELETE FROM " + n.storeName,
													[],
													function () {
														e();
													},
													function (e, t) {
														r(t);
													},
												);
											});
										})
										.catch(r);
								});
							return (u(r, e), r);
						},
						length: function (e) {
							var t = this,
								r = new a(function (e, r) {
									t.ready()
										.then(function () {
											var n = t._dbInfo;
											n.db.transaction(function (t) {
												J(
													t,
													n,
													"SELECT COUNT(key) as c FROM " + n.storeName,
													[],
													function (t, r) {
														e(r.rows.item(0).c);
													},
													function (e, t) {
														r(t);
													},
												);
											});
										})
										.catch(r);
								});
							return (u(r, e), r);
						},
						key: function (e, t) {
							var r = this,
								n = new a(function (t, n) {
									r.ready()
										.then(function () {
											var o = r._dbInfo;
											o.db.transaction(function (r) {
												J(
													r,
													o,
													"SELECT key FROM " + o.storeName + " WHERE id = ? LIMIT 1",
													[e + 1],
													function (e, r) {
														t(r.rows.length ? r.rows.item(0).key : null);
													},
													function (e, t) {
														n(t);
													},
												);
											});
										})
										.catch(n);
								});
							return (u(n, t), n);
						},
						keys: function (e) {
							var t = this,
								r = new a(function (e, r) {
									t.ready()
										.then(function () {
											var n = t._dbInfo;
											n.db.transaction(function (t) {
												J(
													t,
													n,
													"SELECT key FROM " + n.storeName,
													[],
													function (t, r) {
														for (var n = [], o = 0; o < r.rows.length; o++)
															n.push(r.rows.item(o).key);
														e(n);
													},
													function (e, t) {
														r(t);
													},
												);
											});
										})
										.catch(r);
								});
							return (u(r, e), r);
						},
						dropInstance: function (e, t) {
							t = s.apply(this, arguments);
							var r,
								n = this.config();
							(e = ("function" != typeof e && e) || {}).name ||
								((e.name = e.name || n.name), (e.storeName = e.storeName || n.storeName));
							var o = this;
							return (
								u(
									(r = e.name
										? new a(function (t) {
												var r;
												((r = e.name === n.name ? o._dbInfo.db : openDatabase(e.name, "", "", 0)),
												e.storeName)
													? t({ db: r, storeNames: [e.storeName] })
													: t(
															new a(function (e, t) {
																r.transaction(
																	function (n) {
																		n.executeSql(
																			"SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'",
																			[],
																			function (t, n) {
																				for (var o = [], i = 0; i < n.rows.length; i++)
																					o.push(n.rows.item(i).name);
																				e({ db: r, storeNames: o });
																			},
																			function (e, r) {
																				t(r);
																			},
																		);
																	},
																	function (e) {
																		t(e);
																	},
																);
															}),
														);
											}).then(function (e) {
												return new a(function (t, r) {
													e.db.transaction(
														function (n) {
															for (var o = [], i = 0, u = e.storeNames.length; i < u; i++)
																o.push(
																	(function (e) {
																		return new a(function (t, r) {
																			n.executeSql(
																				"DROP TABLE IF EXISTS " + e,
																				[],
																				function () {
																					t();
																				},
																				function (e, t) {
																					r(t);
																				},
																			);
																		});
																	})(e.storeNames[i]),
																);
															a.all(o)
																.then(function () {
																	t();
																})
																.catch(function (e) {
																	r(e);
																});
														},
														function (e) {
															r(e);
														},
													);
												});
											})
										: a.reject("Invalid arguments")),
									t,
								),
								r
							);
						},
					};
					function Z(e, t) {
						var r = e.name + "/";
						return (e.storeName !== t.storeName && (r += e.storeName + "/"), r);
					}
					var $ = {
							_driver: "localStorageWrapper",
							_initStorage: function (e) {
								var t = {};
								if (e) for (var r in e) t[r] = e[r];
								return ((t.keyPrefix = Z(e, this._defaultConfig)),
								!(function () {
									var e = "_localforage_support_test";
									try {
										return (localStorage.setItem(e, !0), localStorage.removeItem(e), !1);
									} catch (e) {
										return !0;
									}
								})() || localStorage.length > 0)
									? ((this._dbInfo = t), (t.serializer = X), a.resolve())
									: a.reject();
							},
							_support: (function () {
								try {
									return (
										"u" > typeof localStorage && "setItem" in localStorage && !!localStorage.setItem
									);
								} catch (e) {
									return !1;
								}
							})(),
							iterate: function (e, t) {
								var r = this,
									n = r.ready().then(function () {
										for (
											var t = r._dbInfo,
												n = t.keyPrefix,
												o = n.length,
												i = localStorage.length,
												a = 1,
												u = 0;
											u < i;
											u++
										) {
											var c = localStorage.key(u);
											if (0 === c.indexOf(n)) {
												var f = localStorage.getItem(c);
												if (
													(f && (f = t.serializer.deserialize(f)),
													void 0 !== (f = e(f, c.substring(o), a++)))
												)
													return f;
											}
										}
									});
								return (u(n, t), n);
							},
							getItem: function (e, t) {
								var r = this;
								e = f(e);
								var n = r.ready().then(function () {
									var t = r._dbInfo,
										n = localStorage.getItem(t.keyPrefix + e);
									return (n && (n = t.serializer.deserialize(n)), n);
								});
								return (u(n, t), n);
							},
							setItem: function (e, t, r) {
								var n = this;
								e = f(e);
								var o = n.ready().then(function () {
									void 0 === t && (t = null);
									var r = t;
									return new a(function (o, i) {
										var a = n._dbInfo;
										a.serializer.serialize(t, function (t, n) {
											if (n) i(n);
											else
												try {
													(localStorage.setItem(a.keyPrefix + e, t), o(r));
												} catch (e) {
													(("QuotaExceededError" === e.name ||
														"NS_ERROR_DOM_QUOTA_REACHED" === e.name) &&
														i(e),
														i(e));
												}
										});
									});
								});
								return (u(o, r), o);
							},
							removeItem: function (e, t) {
								var r = this;
								e = f(e);
								var n = r.ready().then(function () {
									var t = r._dbInfo;
									localStorage.removeItem(t.keyPrefix + e);
								});
								return (u(n, t), n);
							},
							clear: function (e) {
								var t = this,
									r = t.ready().then(function () {
										for (var e = t._dbInfo.keyPrefix, r = localStorage.length - 1; r >= 0; r--) {
											var n = localStorage.key(r);
											0 === n.indexOf(e) && localStorage.removeItem(n);
										}
									});
								return (u(r, e), r);
							},
							length: function (e) {
								var t = this.keys().then(function (e) {
									return e.length;
								});
								return (u(t, e), t);
							},
							key: function (e, t) {
								var r = this,
									n = r.ready().then(function () {
										var t,
											n = r._dbInfo;
										try {
											t = localStorage.key(e);
										} catch (e) {
											t = null;
										}
										return (t && (t = t.substring(n.keyPrefix.length)), t);
									});
								return (u(n, t), n);
							},
							keys: function (e) {
								var t = this,
									r = t.ready().then(function () {
										for (var e = t._dbInfo, r = localStorage.length, n = [], o = 0; o < r; o++) {
											var i = localStorage.key(o);
											0 === i.indexOf(e.keyPrefix) && n.push(i.substring(e.keyPrefix.length));
										}
										return n;
									});
								return (u(r, e), r);
							},
							dropInstance: function (e, t) {
								if (
									((t = s.apply(this, arguments)), !(e = ("function" != typeof e && e) || {}).name)
								) {
									var r,
										n = this.config();
									((e.name = e.name || n.name), (e.storeName = e.storeName || n.storeName));
								}
								var o = this;
								return (
									u(
										(r = e.name
											? new a(function (t) {
													t(e.storeName ? Z(e, o._defaultConfig) : e.name + "/");
												}).then(function (e) {
													for (var t = localStorage.length - 1; t >= 0; t--) {
														var r = localStorage.key(t);
														0 === r.indexOf(e) && localStorage.removeItem(r);
													}
												})
											: a.reject("Invalid arguments")),
										t,
									),
									r
								);
							},
						},
						ee = function (e, t) {
							for (var r, n = e.length, o = 0; o < n;) {
								if (
									(r = e[o]) === t ||
									("number" == typeof r && "number" == typeof t && isNaN(r) && isNaN(t))
								)
									return !0;
								o++;
							}
							return !1;
						},
						et =
							Array.isArray ||
							function (e) {
								return "[object Array]" === Object.prototype.toString.call(e);
							},
						er = {},
						en = {},
						eo = { INDEXEDDB: O, WEBSQL: Y, LOCALSTORAGE: $ },
						ei = [eo.INDEXEDDB._driver, eo.WEBSQL._driver, eo.LOCALSTORAGE._driver],
						ea = ["dropInstance"],
						eu = [
							"clear",
							"getItem",
							"iterate",
							"key",
							"keys",
							"length",
							"removeItem",
							"setItem",
						].concat(ea),
						ec = {
							description: "",
							driver: ei.slice(),
							name: "localforage",
							size: 4980736,
							storeName: "keyvaluepairs",
							version: 1,
						};
					function ef() {
						for (var e = 1; e < arguments.length; e++) {
							var t = arguments[e];
							if (t)
								for (var r in t)
									t.hasOwnProperty(r) &&
										(et(t[r]) ? (arguments[0][r] = t[r].slice()) : (arguments[0][r] = t[r]));
						}
						return arguments[0];
					}
					t.exports = new ((function () {
						function e(t) {
							if (!(this instanceof e)) throw TypeError("Cannot call a class as a function");
							for (var r in eo)
								if (eo.hasOwnProperty(r)) {
									var n = eo[r],
										o = n._driver;
									((this[r] = o), er[o] || this.defineDriver(n));
								}
							((this._defaultConfig = ef({}, ec)),
								(this._config = ef({}, this._defaultConfig, t)),
								(this._driverSet = null),
								(this._initDriver = null),
								(this._ready = !1),
								(this._dbInfo = null),
								this._wrapLibraryMethodsWithReady(),
								this.setDriver(this._config.driver).catch(function () {}));
						}
						return (
							(e.prototype.config = function (e) {
								if ((void 0 === e ? "undefined" : n(e)) === "object") {
									if (this._ready)
										return Error("Can't call config() after localforage has been used.");
									for (var t in e) {
										if (
											("storeName" === t && (e[t] = e[t].replace(/\W/g, "_")),
											"version" === t && "number" != typeof e[t])
										)
											return Error("Database version must be a number.");
										this._config[t] = e[t];
									}
									return !("driver" in e) || !e.driver || this.setDriver(this._config.driver);
								}
								return "string" == typeof e ? this._config[e] : this._config;
							}),
							(e.prototype.defineDriver = function (e, t, r) {
								var n = new a(function (t, r) {
									try {
										var n = e._driver,
											o = Error(
												"Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver",
											);
										if (!e._driver) return void r(o);
										for (var i = eu.concat("_initStorage"), c = 0, f = i.length; c < f; c++) {
											var s = i[c];
											if ((!ee(ea, s) || e[s]) && "function" != typeof e[s]) return void r(o);
										}
										for (var l = 0, d = ea.length; l < d; l++) {
											var v = ea[l];
											e[v] ||
												(e[v] = (function (e) {
													return function () {
														var t = Error(
																"Method " + e + " is not implemented by the current driver",
															),
															r = a.reject(t);
														return (u(r, arguments[arguments.length - 1]), r);
													};
												})(v));
										}
										var h = function (r) {
											(er[n] && console.info("Redefining LocalForage driver: " + n),
												(er[n] = e),
												(en[n] = r),
												t());
										};
										"_support" in e
											? e._support && "function" == typeof e._support
												? e._support().then(h, r)
												: h(!!e._support)
											: h(!0);
									} catch (e) {
										r(e);
									}
								});
								return (c(n, t, r), n);
							}),
							(e.prototype.driver = function () {
								return this._driver || null;
							}),
							(e.prototype.getDriver = function (e, t, r) {
								var n = er[e] ? a.resolve(er[e]) : a.reject(Error("Driver not found."));
								return (c(n, t, r), n);
							}),
							(e.prototype.getSerializer = function (e) {
								var t = a.resolve(X);
								return (c(t, e), t);
							}),
							(e.prototype.ready = function (e) {
								var t = this,
									r = t._driverSet.then(function () {
										return (null === t._ready && (t._ready = t._initDriver()), t._ready);
									});
								return (c(r, e, e), r);
							}),
							(e.prototype.setDriver = function (e, t, r) {
								var n = this;
								et(e) || (e = [e]);
								var o = this._getSupportedDrivers(e);
								function i() {
									n._config.driver = n.driver();
								}
								function u(e) {
									return (n._extend(e), i(), (n._ready = n._initStorage(n._config)), n._ready);
								}
								var f =
									null !== this._driverSet
										? this._driverSet.catch(function () {
												return a.resolve();
											})
										: a.resolve();
								return (
									(this._driverSet = f
										.then(function () {
											var e = o[0];
											return (
												(n._dbInfo = null),
												(n._ready = null),
												n.getDriver(e).then(function (e) {
													((n._driver = e._driver),
														i(),
														n._wrapLibraryMethodsWithReady(),
														(n._initDriver = function () {
															var e = 0;
															return (function t() {
																for (; e < o.length;) {
																	var r = o[e];
																	return (
																		e++,
																		(n._dbInfo = null),
																		(n._ready = null),
																		n.getDriver(r).then(u).catch(t)
																	);
																}
																i();
																var c = Error("No available storage method found.");
																return ((n._driverSet = a.reject(c)), n._driverSet);
															})();
														}));
												})
											);
										})
										.catch(function () {
											i();
											var e = Error("No available storage method found.");
											return ((n._driverSet = a.reject(e)), n._driverSet);
										})),
									c(this._driverSet, t, r),
									this._driverSet
								);
							}),
							(e.prototype.supports = function (e) {
								return !!en[e];
							}),
							(e.prototype._extend = function (e) {
								ef(this, e);
							}),
							(e.prototype._getSupportedDrivers = function (e) {
								for (var t = [], r = 0, n = e.length; r < n; r++) {
									var o = e[r];
									this.supports(o) && t.push(o);
								}
								return t;
							}),
							(e.prototype._wrapLibraryMethodsWithReady = function () {
								for (var e = 0, t = eu.length; e < t; e++)
									!(function (e, t) {
										e[t] = function () {
											var r = arguments;
											return e.ready().then(function () {
												return e[t].apply(e, r);
											});
										};
									})(this, eu[e]);
							}),
							(e.prototype.createInstance = function (t) {
								return new e(t);
							}),
							e
						);
					})())();
				},
				{ 3: 3 },
			],
		},
		{},
		[4],
	)(4);
});
/** @line 350 */
(function getIDB() {
	try {
		if (typeof indexedDB !== "undefined") {
			return indexedDB;
		}
		if (typeof webkitIndexedDB !== "undefined") {
			return webkitIndexedDB;
		}
		if (typeof mozIndexedDB !== "undefined") {
			return mozIndexedDB;
		}
		if (typeof OIndexedDB !== "undefined") {
			return OIndexedDB;
		}
		if (typeof msIndexedDB !== "undefined") {
			return msIndexedDB;
		}
	} catch (e) {
		return;
	}
});
/** @line 350 */
(function _() {
	try {
		if (typeof indexedDB < "u") return indexedDB;
		if (typeof webkitIndexedDB < "u") return webkitIndexedDB;
		if (typeof mozIndexedDB < "u") return mozIndexedDB;
		if (typeof OIndexedDB < "u") return OIndexedDB;
		if (typeof msIndexedDB < "u") return msIndexedDB;
	} catch {
		return;
	}
});
/** @line 375 */
(function isIndexedDBValid() {
	try {
		if (!idb || !idb.open) {
			return false;
		}
		var isSafari =
			typeof openDatabase !== "undefined" &&
			/(Safari|iPhone|iPad|iPod)/.test(navigator.userAgent) &&
			!/Chrome/.test(navigator.userAgent) &&
			!/BlackBerry/.test(navigator.platform);
		var hasFetch = typeof fetch === "function" && fetch.toString().indexOf("[native code") !== -1;
		return (
			(!isSafari || hasFetch) &&
			typeof indexedDB !== "undefined" && // some outdated implementations of IDB that appear on Samsung
			// and HTC Android devices <4.4 are missing IDBKeyRange
			// See: https://github.com/mozilla/localForage/issues/128
			// See: https://github.com/mozilla/localForage/issues/272
			typeof IDBKeyRange !== "undefined"
		);
	} catch (e) {
		return false;
	}
});
/** @line 375 */
(function C() {
	try {
		if (!L || !L.open) return !1;
		var e =
				typeof openDatabase < "u" &&
				/(Safari|iPhone|iPad|iPod)/.test(navigator.userAgent) &&
				!/Chrome/.test(navigator.userAgent) &&
				!/BlackBerry/.test(navigator.platform),
			n = typeof fetch == "function" && fetch.toString().indexOf("[native code") !== -1;
		return (!e || n) && typeof indexedDB < "u" && typeof IDBKeyRange < "u";
	} catch {
		return !1;
	}
});
/** @line 451 */
(function executeTwoCallbacks(promise, callback, errorCallback) {
	if (typeof callback === "function") {
		promise.then(callback);
	}
	if (typeof errorCallback === "function") {
		promise["catch"](errorCallback);
	}
});
/** @line 519 */
(function _checkBlobSupportWithoutCaching(idb2) {
	return new Promise$1(function (resolve) {
		var txn = idb2.transaction(DETECT_BLOB_SUPPORT_STORE, READ_WRITE);
		var blob = createBlob([""]);
		txn.objectStore(DETECT_BLOB_SUPPORT_STORE).put(blob, "key");
		txn.onabort = function (e) {
			e.preventDefault();
			e.stopPropagation();
			resolve(false);
		};
		txn.oncomplete = function () {
			var matchedChrome = navigator.userAgent.match(/Chrome\/(\d+)/);
			var matchedEdge = navigator.userAgent.match(/Edge\//);
			resolve(matchedEdge || !matchedChrome || parseInt(matchedChrome[1], 10) >= 43);
		};
	})["catch"](function () {
		return false;
	});
});
/** @line 519 */
(function y(e) {
	return new d(function (n) {
		var r = e.transaction(T, l),
			o = W([""]);
		(r.objectStore(T).put(o, "key"),
			(r.onabort = function (a) {
				(a.preventDefault(), a.stopPropagation(), n(!1));
			}),
			(r.oncomplete = function () {
				var a = navigator.userAgent.match(/Chrome\/(\d+)/),
					t = navigator.userAgent.match(/Edge\//);
				n(t || !a || parseInt(a[1], 10) >= 43);
			}));
	}).catch(function () {
		return !1;
	});
});
/** @line 520 */
(function (resolve) {
	var txn = idb2.transaction(DETECT_BLOB_SUPPORT_STORE, READ_WRITE);
	var blob = createBlob([""]);
	txn.objectStore(DETECT_BLOB_SUPPORT_STORE).put(blob, "key");
	txn.onabort = function (e) {
		e.preventDefault();
		e.stopPropagation();
		resolve(false);
	};
	txn.oncomplete = function () {
		var matchedChrome = navigator.userAgent.match(/Chrome\/(\d+)/);
		var matchedEdge = navigator.userAgent.match(/Edge\//);
		resolve(matchedEdge || !matchedChrome || parseInt(matchedChrome[1], 10) >= 43);
	};
});
/** @line 520 */
(function (n) {
	var r = e.transaction(T, l),
		o = W([""]);
	(r.objectStore(T).put(o, "key"),
		(r.onabort = function (a) {
			(a.preventDefault(), a.stopPropagation(), n(!1));
		}),
		(r.oncomplete = function () {
			var a = navigator.userAgent.match(/Chrome\/(\d+)/),
				t = navigator.userAgent.match(/Edge\//);
			n(t || !a || parseInt(a[1], 10) >= 43);
		}));
});
/** @line 520 */
(function (t) {
	var r = e.transaction(l, p),
		n = i([""]);
	(r.objectStore(l).put(n, "key"),
		(r.onabort = function (e) {
			(e.preventDefault(), e.stopPropagation(), t(!1));
		}),
		(r.oncomplete = function () {
			var e = navigator.userAgent.match(/Chrome\/(\d+)/);
			t(navigator.userAgent.match(/Edge\//) || !e || parseInt(e[1], 10) >= 43);
		}));
});
/** @line 545 */
(function _checkBlobSupport(idb2) {
	if (typeof supportsBlobs === "boolean") {
		return Promise$1.resolve(supportsBlobs);
	}
	return _checkBlobSupportWithoutCaching(idb2).then(function (value) {
		supportsBlobs = value;
		return supportsBlobs;
	});
});
/** @line 545 */
(function w(e) {
	return typeof K == "boolean"
		? d.resolve(K)
		: y(e).then(function (n) {
				return ((K = n), K);
			});
});
/** @line 555 */
(function _deferReadiness(dbInfo) {
	var dbContext = dbContexts[dbInfo.name];
	var deferredOperation = {};
	deferredOperation.promise = new Promise$1(function (resolve, reject) {
		deferredOperation.resolve = resolve;
		deferredOperation.reject = reject;
	});
	dbContext.deferredOperations.push(deferredOperation);
	if (!dbContext.dbReady) {
		dbContext.dbReady = deferredOperation.promise;
	} else {
		dbContext.dbReady = dbContext.dbReady.then(function () {
			return deferredOperation.promise;
		});
	}
});
/** @line 555 */
(function O(e) {
	var n = x[e.name],
		r = {};
	((r.promise = new d(function (o, a) {
		((r.resolve = o), (r.reject = a));
	})),
		n.deferredOperations.push(r),
		n.dbReady
			? (n.dbReady = n.dbReady.then(function () {
					return r.promise;
				}))
			: (n.dbReady = r.promise));
});
/** @line 579 */
(function _advanceReadiness(dbInfo) {
	var dbContext = dbContexts[dbInfo.name];
	var deferredOperation = dbContext.deferredOperations.pop();
	if (deferredOperation) {
		deferredOperation.resolve();
		return deferredOperation.promise;
	}
});
/** @line 593 */
(function _rejectReadiness(dbInfo, err) {
	var dbContext = dbContexts[dbInfo.name];
	var deferredOperation = dbContext.deferredOperations.pop();
	if (deferredOperation) {
		deferredOperation.reject(err);
		return deferredOperation.promise;
	}
});
/** @line 593 */
(function M(e, n) {
	var r = x[e.name],
		o = r.deferredOperations.pop();
	if (o) return (o.reject(n), o.promise);
});
/** @line 607 */
(function _getConnection(dbInfo, upgradeNeeded) {
	return new Promise$1(function (resolve, reject) {
		dbContexts[dbInfo.name] = dbContexts[dbInfo.name] || createDbContext();
		if (dbInfo.db) {
			if (upgradeNeeded) {
				_deferReadiness(dbInfo);
				dbInfo.db.close();
			} else {
				return resolve(dbInfo.db);
			}
		}
		var dbArgs = [dbInfo.name];
		if (upgradeNeeded) {
			dbArgs.push(dbInfo.version);
		}
		var openreq = idb.open.apply(idb, dbArgs);
		if (upgradeNeeded) {
			openreq.onupgradeneeded = function (e) {
				var db = openreq.result;
				try {
					db.createObjectStore(dbInfo.storeName);
					if (e.oldVersion <= 1) {
						db.createObjectStore(DETECT_BLOB_SUPPORT_STORE);
					}
				} catch (ex) {
					if (ex.name === "ConstraintError") {
						console.warn(
							'The database "' +
								dbInfo.name +
								'" has been upgraded from version ' +
								e.oldVersion +
								" to version " +
								e.newVersion +
								', but the storage "' +
								dbInfo.storeName +
								'" already exists.',
						);
					} else {
						throw ex;
					}
				}
			};
		}
		openreq.onerror = function (e) {
			e.preventDefault();
			reject(openreq.error);
		};
		openreq.onsuccess = function () {
			var db = openreq.result;
			db.onversionchange = function (e) {
				e.target.close();
			};
			resolve(db);
			_advanceReadiness(dbInfo);
		};
	});
});
/** @line 607 */
(function U(e, n) {
	return new d(function (r, o) {
		if (((x[e.name] = x[e.name] || be()), e.db))
			if (n) (O(e), e.db.close());
			else return r(e.db);
		var a = [e.name];
		n && a.push(e.version);
		var t = L.open.apply(L, a);
		(n &&
			(t.onupgradeneeded = function (i) {
				var f = t.result;
				try {
					(f.createObjectStore(e.storeName), i.oldVersion <= 1 && f.createObjectStore(T));
				} catch (u) {
					if (u.name === "ConstraintError")
						console.warn(
							'The database "' +
								e.name +
								'" has been upgraded from version ' +
								i.oldVersion +
								" to version " +
								i.newVersion +
								', but the storage "' +
								e.storeName +
								'" already exists.',
						);
					else throw u;
				}
			}),
			(t.onerror = function (i) {
				(i.preventDefault(), o(t.error));
			}),
			(t.onsuccess = function () {
				var i = t.result;
				((i.onversionchange = function (f) {
					f.target.close();
				}),
					r(i),
					F(e));
			}));
	});
});
/** @line 607 */
(function _(e, t) {
	return new a(function (r, n) {
		if (((v[e.name] = v[e.name] || j()), e.db))
			if (!t) return r(e.db);
			else (b(e), e.db.close());
		var i = [e.name];
		t && i.push(e.version);
		var a = o.open.apply(o, i);
		(t &&
			(a.onupgradeneeded = function (t) {
				var r = a.result;
				try {
					(r.createObjectStore(e.storeName), t.oldVersion <= 1 && r.createObjectStore(l));
				} catch (r) {
					if ("ConstraintError" === r.name)
						console.warn(
							'The database "' +
								e.name +
								'" has been upgraded from version ' +
								t.oldVersion +
								" to version " +
								t.newVersion +
								', but the storage "' +
								e.storeName +
								'" already exists.',
						);
					else throw r;
				}
			}),
			(a.onerror = function (e) {
				(e.preventDefault(), n(a.error));
			}),
			(a.onsuccess = function () {
				var t = a.result;
				((t.onversionchange = function (e) {
					e.target.close();
				}),
					r(t),
					m(e));
			}));
	});
});
/** @line 608 */
(function (resolve, reject) {
	dbContexts[dbInfo.name] = dbContexts[dbInfo.name] || createDbContext();
	if (dbInfo.db) {
		if (upgradeNeeded) {
			_deferReadiness(dbInfo);
			dbInfo.db.close();
		} else {
			return resolve(dbInfo.db);
		}
	}
	var dbArgs = [dbInfo.name];
	if (upgradeNeeded) {
		dbArgs.push(dbInfo.version);
	}
	var openreq = idb.open.apply(idb, dbArgs);
	if (upgradeNeeded) {
		openreq.onupgradeneeded = function (e) {
			var db = openreq.result;
			try {
				db.createObjectStore(dbInfo.storeName);
				if (e.oldVersion <= 1) {
					db.createObjectStore(DETECT_BLOB_SUPPORT_STORE);
				}
			} catch (ex) {
				if (ex.name === "ConstraintError") {
					console.warn(
						'The database "' +
							dbInfo.name +
							'" has been upgraded from version ' +
							e.oldVersion +
							" to version " +
							e.newVersion +
							', but the storage "' +
							dbInfo.storeName +
							'" already exists.',
					);
				} else {
					throw ex;
				}
			}
		};
	}
	openreq.onerror = function (e) {
		e.preventDefault();
		reject(openreq.error);
	};
	openreq.onsuccess = function () {
		var db = openreq.result;
		db.onversionchange = function (e) {
			e.target.close();
		};
		resolve(db);
		_advanceReadiness(dbInfo);
	};
});
/** @line 608 */
(function (r, o) {
	if (((x[e.name] = x[e.name] || be()), e.db))
		if (n) (O(e), e.db.close());
		else return r(e.db);
	var a = [e.name];
	n && a.push(e.version);
	var t = L.open.apply(L, a);
	(n &&
		(t.onupgradeneeded = function (i) {
			var f = t.result;
			try {
				(f.createObjectStore(e.storeName), i.oldVersion <= 1 && f.createObjectStore(T));
			} catch (u) {
				if (u.name === "ConstraintError")
					console.warn(
						'The database "' +
							e.name +
							'" has been upgraded from version ' +
							i.oldVersion +
							" to version " +
							i.newVersion +
							', but the storage "' +
							e.storeName +
							'" already exists.',
					);
				else throw u;
			}
		}),
		(t.onerror = function (i) {
			(i.preventDefault(), o(t.error));
		}),
		(t.onsuccess = function () {
			var i = t.result;
			((i.onversionchange = function (f) {
				f.target.close();
			}),
				r(i),
				F(e));
		}));
});
/** @line 608 */
(function (r, n) {
	if (((v[e.name] = v[e.name] || j()), e.db))
		if (!t) return r(e.db);
		else (b(e), e.db.close());
	var i = [e.name];
	t && i.push(e.version);
	var a = o.open.apply(o, i);
	(t &&
		(a.onupgradeneeded = function (t) {
			var r = a.result;
			try {
				(r.createObjectStore(e.storeName), t.oldVersion <= 1 && r.createObjectStore(l));
			} catch (r) {
				if ("ConstraintError" === r.name)
					console.warn(
						'The database "' +
							e.name +
							'" has been upgraded from version ' +
							t.oldVersion +
							" to version " +
							t.newVersion +
							', but the storage "' +
							e.storeName +
							'" already exists.',
					);
				else throw r;
			}
		}),
		(a.onerror = function (e) {
			(e.preventDefault(), n(a.error));
		}),
		(a.onsuccess = function () {
			var t = a.result;
			((t.onversionchange = function (e) {
				e.target.close();
			}),
				r(t),
				m(e));
		}));
});
/** @line 629 */
(function (e) {
	var db = openreq.result;
	try {
		db.createObjectStore(dbInfo.storeName);
		if (e.oldVersion <= 1) {
			db.createObjectStore(DETECT_BLOB_SUPPORT_STORE);
		}
	} catch (ex) {
		if (ex.name === "ConstraintError") {
			console.warn(
				'The database "' +
					dbInfo.name +
					'" has been upgraded from version ' +
					e.oldVersion +
					" to version " +
					e.newVersion +
					', but the storage "' +
					dbInfo.storeName +
					'" already exists.',
			);
		} else {
			throw ex;
		}
	}
});
/** @line 629 */
(function (i) {
	var f = t.result;
	try {
		(f.createObjectStore(e.storeName), i.oldVersion <= 1 && f.createObjectStore(T));
	} catch (u) {
		if (u.name === "ConstraintError")
			console.warn(
				'The database "' +
					e.name +
					'" has been upgraded from version ' +
					i.oldVersion +
					" to version " +
					i.newVersion +
					', but the storage "' +
					e.storeName +
					'" already exists.',
			);
		else throw u;
	}
});
/** @line 629 */
(function (t) {
	var r = a.result;
	try {
		(r.createObjectStore(e.storeName), t.oldVersion <= 1 && r.createObjectStore(l));
	} catch (r) {
		if ("ConstraintError" === r.name)
			console.warn(
				'The database "' +
					e.name +
					'" has been upgraded from version ' +
					t.oldVersion +
					" to version " +
					t.newVersion +
					', but the storage "' +
					e.storeName +
					'" already exists.',
			);
		else throw r;
	}
});
/** @line 652 */
(function () {
	var db = openreq.result;
	db.onversionchange = function (e) {
		e.target.close();
	};
	resolve(db);
	_advanceReadiness(dbInfo);
});
/** @line 652 */
(function () {
	var i = t.result;
	((i.onversionchange = function (f) {
		f.target.close();
	}),
		r(i),
		F(e));
});
/** @line 676 */
(function _isUpgradeNeeded(dbInfo, defaultVersion) {
	if (!dbInfo.db) {
		return true;
	}
	var isNewStore = !dbInfo.db.objectStoreNames.contains(dbInfo.storeName);
	var isDowngrade = dbInfo.version < dbInfo.db.version;
	var isUpgrade = dbInfo.version > dbInfo.db.version;
	if (isDowngrade) {
		if (dbInfo.version !== defaultVersion) {
			console.warn(
				'The database "' +
					dbInfo.name +
					`" can't be downgraded from version ` +
					dbInfo.db.version +
					" to version " +
					dbInfo.version +
					".",
			);
		}
		dbInfo.version = dbInfo.db.version;
	}
	if (isUpgrade || isNewStore) {
		if (isNewStore) {
			var incVersion = dbInfo.db.version + 1;
			if (incVersion > dbInfo.version) {
				dbInfo.version = incVersion;
			}
		}
		return true;
	}
	return false;
});
/** @line 676 */
(function te(e, n) {
	if (!e.db) return !0;
	var r = !e.db.objectStoreNames.contains(e.storeName),
		o = e.version < e.db.version,
		a = e.version > e.db.version;
	if (
		(o &&
			(e.version !== n &&
				console.warn(
					'The database "' +
						e.name +
						`" can't be downgraded from version ` +
						e.db.version +
						" to version " +
						e.version +
						".",
				),
			(e.version = e.db.version)),
		a || r)
	) {
		if (r) {
			var t = e.db.version + 1;
			t > e.version && (e.version = t);
		}
		return !0;
	}
	return !1;
});
/** @line 676 */
(function I(e, t) {
	if (!e.db) return !0;
	var r = !e.db.objectStoreNames.contains(e.storeName),
		n = e.version < e.db.version,
		o = e.version > e.db.version;
	if (
		(n &&
			(e.version !== t &&
				console.warn(
					'The database "' +
						e.name +
						"\" can't be downgraded from version " +
						e.db.version +
						" to version " +
						e.version +
						".",
				),
			(e.version = e.db.version)),
		o || r)
	) {
		if (r) {
			var i = e.db.version + 1;
			i > e.version && (e.version = i);
		}
		return !0;
	}
	return !1;
});
/** @line 713 */
(function _encodeBlob(blob) {
	return new Promise$1(function (resolve, reject) {
		var reader = new FileReader();
		reader.onerror = reject;
		reader.onloadend = function (e) {
			var base64 = btoa(e.target.result || "");
			resolve({
				__local_forage_encoded_blob: true,
				data: base64,
				type: blob.type,
			});
		};
		reader.readAsBinaryString(blob);
	});
});
/** @line 713 */
(function fe(e) {
	return new d(function (n, r) {
		var o = new FileReader();
		((o.onerror = r),
			(o.onloadend = function (a) {
				var t = btoa(a.target.result || "");
				n({ __local_forage_encoded_blob: !0, data: t, type: e.type });
			}),
			o.readAsBinaryString(e));
	});
});
/** @line 714 */
(function (resolve, reject) {
	var reader = new FileReader();
	reader.onerror = reject;
	reader.onloadend = function (e) {
		var base64 = btoa(e.target.result || "");
		resolve({
			__local_forage_encoded_blob: true,
			data: base64,
			type: blob.type,
		});
	};
	reader.readAsBinaryString(blob);
});
/** @line 714 */
(function (n, r) {
	var o = new FileReader();
	((o.onerror = r),
		(o.onloadend = function (a) {
			var t = btoa(a.target.result || "");
			n({ __local_forage_encoded_blob: !0, data: t, type: e.type });
		}),
		o.readAsBinaryString(e));
});
/** @line 714 */
(function (e, r) {
	var n = new FileReader();
	((n.onerror = r),
		(n.onloadend = function (r) {
			e({ __local_forage_encoded_blob: !0, data: btoa(r.target.result || ""), type: t.type });
		}),
		n.readAsBinaryString(t));
});
/** @line 730 */
(function w(e) {
	return i(
		[
			(function (e) {
				for (var t = e.length, r = new ArrayBuffer(t), n = new Uint8Array(r), o = 0; o < t; o++)
					n[o] = e.charCodeAt(o);
				return r;
			})(atob(e.data)),
		],
		{ type: e.type },
	);
});
/** @line 744 */
(function _fullyReady(callback) {
	var self2 = this;
	var promise = self2._initReady().then(function () {
		var dbContext = dbContexts[self2._dbInfo.name];
		if (dbContext && dbContext.dbReady) {
			return dbContext.dbReady;
		}
	});
	executeTwoCallbacks(promise, callback, callback);
	return promise;
});
/** @line 744 */
(function $e(e) {
	var n = this,
		r = n._initReady().then(function () {
			var o = x[n._dbInfo.name];
			if (o && o.dbReady) return o.dbReady;
		});
	return (A(r, e, e), r);
});
/** @line 762 */
(function _tryReconnect(dbInfo) {
	_deferReadiness(dbInfo);
	var dbContext = dbContexts[dbInfo.name];
	var forages = dbContext.forages;
	for (var i = 0; i < forages.length; i++) {
		var forage = forages[i];
		if (forage._dbInfo.db) {
			forage._dbInfo.db.close();
			forage._dbInfo.db = null;
		}
	}
	dbInfo.db = null;
	return _getOriginalConnection(dbInfo)
		.then(function (db) {
			dbInfo.db = db;
			if (_isUpgradeNeeded(dbInfo)) {
				return _getUpgradedConnection(dbInfo);
			}
			return db;
		})
		.then(function (db) {
			dbInfo.db = dbContext.db = db;
			for (var i2 = 0; i2 < forages.length; i2++) {
				forages[i2]._dbInfo.db = db;
			}
		})
		["catch"](function (err) {
			_rejectReadiness(dbInfo, err);
			throw err;
		});
});
/** @line 762 */
(function Ve(e) {
	O(e);
	for (var n = x[e.name], r = n.forages, o = 0; o < r.length; o++) {
		var a = r[o];
		a._dbInfo.db && (a._dbInfo.db.close(), (a._dbInfo.db = null));
	}
	return (
		(e.db = null),
		Q(e)
			.then(function (t) {
				return ((e.db = t), te(e) ? k(e) : t);
			})
			.then(function (t) {
				e.db = n.db = t;
				for (var i = 0; i < r.length; i++) r[i]._dbInfo.db = t;
			})
			.catch(function (t) {
				throw (M(e, t), t);
			})
	);
});
/** @line 762 */
(function (e) {
	b(e);
	for (var t = v[e.name], r = t.forages, n = 0; n < r.length; n++) {
		var o = r[n];
		o._dbInfo.db && (o._dbInfo.db.close(), (o._dbInfo.db = null));
	}
	return (
		(e.db = null),
		_(e, !1)
			.then(function (t) {
				return ((e.db = t), I(e)) ? _(e, !0) : t;
			})
			.then(function (n) {
				e.db = t.db = n;
				for (var o = 0; o < r.length; o++) r[o]._dbInfo.db = n;
			})
			.catch(function (t) {
				throw (g(e, t), t);
			})
	);
});
/** @line 784 */
(function (db) {
	dbInfo.db = dbContext.db = db;
	for (var i2 = 0; i2 < forages.length; i2++) {
		forages[i2]._dbInfo.db = db;
	}
});
/** @line 784 */
(function (t) {
	e.db = n.db = t;
	for (var i = 0; i < r.length; i++) r[i]._dbInfo.db = t;
});
/** @line 799 */
(function createTransaction(dbInfo, mode, callback, retries) {
	if (retries === void 0) {
		retries = 1;
	}
	try {
		var tx = dbInfo.db.transaction(dbInfo.storeName, mode);
		callback(null, tx);
	} catch (err) {
		if (
			retries > 0 &&
			(!dbInfo.db || err.name === "InvalidStateError" || err.name === "NotFoundError")
		) {
			return Promise$1.resolve()
				.then(function () {
					if (
						!dbInfo.db ||
						(err.name === "NotFoundError" &&
							!dbInfo.db.objectStoreNames.contains(dbInfo.storeName) &&
							dbInfo.version <= dbInfo.db.version)
					) {
						if (dbInfo.db) {
							dbInfo.version = dbInfo.db.version + 1;
						}
						return _getUpgradedConnection(dbInfo);
					}
				})
				.then(function () {
					return _tryReconnect(dbInfo).then(function () {
						createTransaction(dbInfo, mode, callback, retries - 1);
					});
				})
				["catch"](callback);
		}
		callback(err);
	}
});
/** @line 799 */
(function H(e, n, r, o) {
	o === void 0 && (o = 1);
	try {
		var a = e.db.transaction(e.storeName, n);
		r(null, a);
	} catch (t) {
		if (o > 0 && (!e.db || t.name === "InvalidStateError" || t.name === "NotFoundError"))
			return d
				.resolve()
				.then(function () {
					if (
						!e.db ||
						(t.name === "NotFoundError" &&
							!e.db.objectStoreNames.contains(e.storeName) &&
							e.version <= e.db.version)
					)
						return (e.db && (e.version = e.db.version + 1), k(e));
				})
				.then(function () {
					return Ve(e).then(function () {
						H(e, n, r, o - 1);
					});
				})
				.catch(r);
		r(t);
	}
});
/** @line 799 */
(function N(e, t, r, n) {
	void 0 === n && (n = 1);
	try {
		var o = e.db.transaction(e.storeName, t);
		r(null, o);
	} catch (o) {
		if (n > 0 && (!e.db || "InvalidStateError" === o.name || "NotFoundError" === o.name))
			return a
				.resolve()
				.then(function () {
					if (
						!e.db ||
						("NotFoundError" === o.name &&
							!e.db.objectStoreNames.contains(e.storeName) &&
							e.version <= e.db.version)
					)
						return (e.db && (e.version = e.db.version + 1), _(e, !0));
				})
				.then(function () {
					return (function (e) {
						b(e);
						for (var t = v[e.name], r = t.forages, n = 0; n < r.length; n++) {
							var o = r[n];
							o._dbInfo.db && (o._dbInfo.db.close(), (o._dbInfo.db = null));
						}
						return (
							(e.db = null),
							_(e, !1)
								.then(function (t) {
									return ((e.db = t), I(e)) ? _(e, !0) : t;
								})
								.then(function (n) {
									e.db = t.db = n;
									for (var o = 0; o < r.length; o++) r[o]._dbInfo.db = n;
								})
								.catch(function (t) {
									throw (g(e, t), t);
								})
						);
					})(e).then(function () {
						N(e, t, r, n - 1);
					});
				})
				.catch(r);
		r(o);
	}
});
/** @line 809 */
(function () {
	if (
		!dbInfo.db ||
		(err.name === "NotFoundError" &&
			!dbInfo.db.objectStoreNames.contains(dbInfo.storeName) &&
			dbInfo.version <= dbInfo.db.version)
	) {
		if (dbInfo.db) {
			dbInfo.version = dbInfo.db.version + 1;
		}
		return _getUpgradedConnection(dbInfo);
	}
});
/** @line 809 */
(function () {
	if (
		!e.db ||
		(t.name === "NotFoundError" &&
			!e.db.objectStoreNames.contains(e.storeName) &&
			e.version <= e.db.version)
	)
		return (e.db && (e.version = e.db.version + 1), k(e));
});
/** @line 809 */
(function () {
	if (
		!e.db ||
		("NotFoundError" === o.name &&
			!e.db.objectStoreNames.contains(e.storeName) &&
			e.version <= e.db.version)
	)
		return (e.db && (e.version = e.db.version + 1), _(e, !0));
});
/** @line 818 */
(function () {
	return (function (e) {
		b(e);
		for (var t = v[e.name], r = t.forages, n = 0; n < r.length; n++) {
			var o = r[n];
			o._dbInfo.db && (o._dbInfo.db.close(), (o._dbInfo.db = null));
		}
		return (
			(e.db = null),
			_(e, !1)
				.then(function (t) {
					return ((e.db = t), I(e)) ? _(e, !0) : t;
				})
				.then(function (n) {
					e.db = t.db = n;
					for (var o = 0; o < r.length; o++) r[o]._dbInfo.db = n;
				})
				.catch(function (t) {
					throw (g(e, t), t);
				})
		);
	})(e).then(function () {
		N(e, t, r, n - 1);
	});
});
/** @line 844 */
(function _initStorage(options) {
	var self2 = this;
	var dbInfo = {
		db: null,
	};
	if (options) {
		for (var i in options) {
			dbInfo[i] = options[i];
		}
	}
	var dbContext = dbContexts[dbInfo.name];
	if (!dbContext) {
		dbContext = createDbContext();
		dbContexts[dbInfo.name] = dbContext;
	}
	dbContext.forages.push(self2);
	if (!self2._initReady) {
		self2._initReady = self2.ready;
		self2.ready = _fullyReady;
	}
	var initPromises = [];
	function ignoreErrors() {
		return Promise$1.resolve();
	}
	for (var j = 0; j < dbContext.forages.length; j++) {
		var forage = dbContext.forages[j];
		if (forage !== self2) {
			initPromises.push(forage._initReady()["catch"](ignoreErrors));
		}
	}
	var forages = dbContext.forages.slice(0);
	return Promise$1.all(initPromises)
		.then(function () {
			dbInfo.db = dbContext.db;
			return _getOriginalConnection(dbInfo);
		})
		.then(function (db) {
			dbInfo.db = db;
			if (_isUpgradeNeeded(dbInfo, self2._defaultConfig.version)) {
				return _getUpgradedConnection(dbInfo);
			}
			return db;
		})
		.then(function (db) {
			dbInfo.db = dbContext.db = db;
			self2._dbInfo = dbInfo;
			for (var k = 0; k < forages.length; k++) {
				var forage2 = forages[k];
				if (forage2 !== self2) {
					forage2._dbInfo.db = dbInfo.db;
					forage2._dbInfo.version = dbInfo.version;
				}
			}
		});
});
/** @line 844 */
(function Ke(e) {
	var n = this,
		r = { db: null };
	if (e) for (var o in e) r[o] = e[o];
	var a = x[r.name];
	(a || ((a = be()), (x[r.name] = a)),
		a.forages.push(n),
		n._initReady || ((n._initReady = n.ready), (n.ready = $e)));
	var t = [];
	function i() {
		return d.resolve();
	}
	for (var f = 0; f < a.forages.length; f++) {
		var u = a.forages[f];
		u !== n && t.push(u._initReady().catch(i));
	}
	var s = a.forages.slice(0);
	return d
		.all(t)
		.then(function () {
			return ((r.db = a.db), Q(r));
		})
		.then(function (c) {
			return ((r.db = c), te(r, n._defaultConfig.version) ? k(r) : c);
		})
		.then(function (c) {
			((r.db = a.db = c), (n._dbInfo = r));
			for (var v = 0; v < s.length; v++) {
				var m = s[v];
				m !== n && ((m._dbInfo.db = r.db), (m._dbInfo.version = r.version));
			}
		});
});
/** @line 844 */
(function (e) {
	var t = this,
		r = { db: null };
	if (e) for (var n in e) r[n] = e[n];
	var o = v[r.name];
	(o || ((o = j()), (v[r.name] = o)),
		o.forages.push(t),
		t._initReady || ((t._initReady = t.ready), (t.ready = E)));
	var i = [];
	function u() {
		return a.resolve();
	}
	for (var c = 0; c < o.forages.length; c++) {
		var f = o.forages[c];
		f !== t && i.push(f._initReady().catch(u));
	}
	var s = o.forages.slice(0);
	return a
		.all(i)
		.then(function () {
			return ((r.db = o.db), _(r, !1));
		})
		.then(function (e) {
			return ((r.db = e), I(r, t._defaultConfig.version)) ? _(r, !0) : e;
		})
		.then(function (e) {
			((r.db = o.db = e), (t._dbInfo = r));
			for (var n = 0; n < s.length; n++) {
				var i = s[n];
				i !== t && ((i._dbInfo.db = r.db), (i._dbInfo.version = r.version));
			}
		});
});
/** @line 908 */
(function (db) {
	dbInfo.db = dbContext.db = db;
	self2._dbInfo = dbInfo;
	for (var k = 0; k < forages.length; k++) {
		var forage2 = forages[k];
		if (forage2 !== self2) {
			forage2._dbInfo.db = dbInfo.db;
			forage2._dbInfo.version = dbInfo.version;
		}
	}
});
/** @line 908 */
(function (c) {
	((r.db = a.db = c), (n._dbInfo = r));
	for (var v = 0; v < s.length; v++) {
		var m = s[v];
		m !== n && ((m._dbInfo.db = r.db), (m._dbInfo.version = r.version));
	}
});
/** @line 923 */
(function getItem(key2, callback) {
	var self2 = this;
	key2 = normalizeKey(key2);
	var promise = new Promise$1(function (resolve, reject) {
		self2
			.ready()
			.then(function () {
				createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
					if (err) {
						return reject(err);
					}
					try {
						var store = transaction.objectStore(self2._dbInfo.storeName);
						var req = store.get(key2);
						req.onsuccess = function () {
							var value = req.result;
							if (value === void 0) {
								value = null;
							}
							if (_isEncodedBlob(value)) {
								value = _decodeBlob(value);
							}
							resolve(value);
						};
						req.onerror = function () {
							reject(req.error);
						};
					} catch (e) {
						reject(e);
					}
				});
			})
			["catch"](reject);
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 923 */
(function Qe(e, n) {
	var r = this;
	e = D(e);
	var o = new d(function (a, t) {
		r.ready()
			.then(function () {
				H(r._dbInfo, Z, function (i, f) {
					if (i) return t(i);
					try {
						var u = f.objectStore(r._dbInfo.storeName),
							s = u.get(e);
						((s.onsuccess = function () {
							var c = s.result;
							(c === void 0 && (c = null), ge(c) && (c = j(c)), a(c));
						}),
							(s.onerror = function () {
								t(s.error);
							}));
					} catch (c) {
						t(c);
					}
				});
			})
			.catch(t);
	});
	return (h(o, n), o);
});
/** @line 923 */
(function (e, t) {
	var r = this;
	e = f(e);
	var n = new a(function (t, n) {
		r.ready()
			.then(function () {
				N(r._dbInfo, y, function (o, i) {
					if (o) return n(o);
					try {
						var a = i.objectStore(r._dbInfo.storeName).get(e);
						((a.onsuccess = function () {
							var e = a.result;
							(void 0 === e && (e = null), S(e) && (e = w(e)), t(e));
						}),
							(a.onerror = function () {
								n(a.error);
							}));
					} catch (e) {
						n(e);
					}
				});
			})
			.catch(n);
	});
	return (u(n, t), n);
});
/** @line 928 */
(function (resolve, reject) {
	self2
		.ready()
		.then(function () {
			createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
				if (err) {
					return reject(err);
				}
				try {
					var store = transaction.objectStore(self2._dbInfo.storeName);
					var req = store.get(key2);
					req.onsuccess = function () {
						var value = req.result;
						if (value === void 0) {
							value = null;
						}
						if (_isEncodedBlob(value)) {
							value = _decodeBlob(value);
						}
						resolve(value);
					};
					req.onerror = function () {
						reject(req.error);
					};
				} catch (e) {
					reject(e);
				}
			});
		})
		["catch"](reject);
});
/** @line 928 */
(function (a, t) {
	r.ready()
		.then(function () {
			H(r._dbInfo, Z, function (i, f) {
				if (i) return t(i);
				try {
					var u = f.objectStore(r._dbInfo.storeName),
						s = u.get(e);
					((s.onsuccess = function () {
						var c = s.result;
						(c === void 0 && (c = null), ge(c) && (c = j(c)), a(c));
					}),
						(s.onerror = function () {
							t(s.error);
						}));
				} catch (c) {
					t(c);
				}
			});
		})
		.catch(t);
});
/** @line 928 */
(function (t, n) {
	r.ready()
		.then(function () {
			N(r._dbInfo, y, function (o, i) {
				if (o) return n(o);
				try {
					var a = i.objectStore(r._dbInfo.storeName).get(e);
					((a.onsuccess = function () {
						var e = a.result;
						(void 0 === e && (e = null), S(e) && (e = w(e)), t(e));
					}),
						(a.onerror = function () {
							n(a.error);
						}));
				} catch (e) {
					n(e);
				}
			});
		})
		.catch(n);
});
/** @line 929 */
(function () {
	createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
		if (err) {
			return reject(err);
		}
		try {
			var store = transaction.objectStore(self2._dbInfo.storeName);
			var req = store.get(key2);
			req.onsuccess = function () {
				var value = req.result;
				if (value === void 0) {
					value = null;
				}
				if (_isEncodedBlob(value)) {
					value = _decodeBlob(value);
				}
				resolve(value);
			};
			req.onerror = function () {
				reject(req.error);
			};
		} catch (e) {
			reject(e);
		}
	});
});
/** @line 929 */
(function () {
	H(r._dbInfo, Z, function (i, f) {
		if (i) return t(i);
		try {
			var u = f.objectStore(r._dbInfo.storeName),
				s = u.get(e);
			((s.onsuccess = function () {
				var c = s.result;
				(c === void 0 && (c = null), ge(c) && (c = j(c)), a(c));
			}),
				(s.onerror = function () {
					t(s.error);
				}));
		} catch (c) {
			t(c);
		}
	});
});
/** @line 929 */
(function () {
	N(r._dbInfo, y, function (o, i) {
		if (o) return n(o);
		try {
			var a = i.objectStore(r._dbInfo.storeName).get(e);
			((a.onsuccess = function () {
				var e = a.result;
				(void 0 === e && (e = null), S(e) && (e = w(e)), t(e));
			}),
				(a.onerror = function () {
					n(a.error);
				}));
		} catch (e) {
			n(e);
		}
	});
});
/** @line 930 */
(function (err, transaction) {
	if (err) {
		return reject(err);
	}
	try {
		var store = transaction.objectStore(self2._dbInfo.storeName);
		var req = store.get(key2);
		req.onsuccess = function () {
			var value = req.result;
			if (value === void 0) {
				value = null;
			}
			if (_isEncodedBlob(value)) {
				value = _decodeBlob(value);
			}
			resolve(value);
		};
		req.onerror = function () {
			reject(req.error);
		};
	} catch (e) {
		reject(e);
	}
});
/** @line 930 */
(function (i, f) {
	if (i) return t(i);
	try {
		var u = f.objectStore(r._dbInfo.storeName),
			s = u.get(e);
		((s.onsuccess = function () {
			var c = s.result;
			(c === void 0 && (c = null), ge(c) && (c = j(c)), a(c));
		}),
			(s.onerror = function () {
				t(s.error);
			}));
	} catch (c) {
		t(c);
	}
});
/** @line 930 */
(function (o, i) {
	if (o) return n(o);
	try {
		var a = i.objectStore(r._dbInfo.storeName).get(e);
		((a.onsuccess = function () {
			var e = a.result;
			(void 0 === e && (e = null), S(e) && (e = w(e)), t(e));
		}),
			(a.onerror = function () {
				n(a.error);
			}));
	} catch (e) {
		n(e);
	}
});
/** @line 939 */
(function () {
	var value = req.result;
	if (value === void 0) {
		value = null;
	}
	if (_isEncodedBlob(value)) {
		value = _decodeBlob(value);
	}
	resolve(value);
});
/** @line 939 */
(function () {
	var c = s.result;
	(c === void 0 && (c = null), ge(c) && (c = j(c)), a(c));
});
/** @line 939 */
(function () {
	var e = a.result;
	(void 0 === e && (e = null), S(e) && (e = w(e)), t(e));
});
/** @line 965 */
(function iterate(iterator, callback) {
	var self2 = this;
	var promise = new Promise$1(function (resolve, reject) {
		self2
			.ready()
			.then(function () {
				createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
					if (err) {
						return reject(err);
					}
					try {
						var store = transaction.objectStore(self2._dbInfo.storeName);
						var req = store.openCursor();
						var iterationNumber = 1;
						req.onsuccess = function () {
							var cursor = req.result;
							if (cursor) {
								var value = cursor.value;
								if (_isEncodedBlob(value)) {
									value = _decodeBlob(value);
								}
								var result = iterator(value, cursor.key, iterationNumber++);
								if (result !== void 0) {
									resolve(result);
								} else {
									cursor["continue"]();
								}
							} else {
								resolve();
							}
						};
						req.onerror = function () {
							reject(req.error);
						};
					} catch (e) {
						reject(e);
					}
				});
			})
			["catch"](reject);
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 965 */
(function He(e, n) {
	var r = this,
		o = new d(function (a, t) {
			r.ready()
				.then(function () {
					H(r._dbInfo, Z, function (i, f) {
						if (i) return t(i);
						try {
							var u = f.objectStore(r._dbInfo.storeName),
								s = u.openCursor(),
								c = 1;
							((s.onsuccess = function () {
								var v = s.result;
								if (v) {
									var m = v.value;
									ge(m) && (m = j(m));
									var g = e(m, v.key, c++);
									g !== void 0 ? a(g) : v.continue();
								} else a();
							}),
								(s.onerror = function () {
									t(s.error);
								}));
						} catch (v) {
							t(v);
						}
					});
				})
				.catch(t);
		});
	return (h(o, n), o);
});
/** @line 965 */
(function (e, t) {
	var r = this,
		n = new a(function (t, n) {
			r.ready()
				.then(function () {
					N(r._dbInfo, y, function (o, i) {
						if (o) return n(o);
						try {
							var a = i.objectStore(r._dbInfo.storeName).openCursor(),
								u = 1;
							((a.onsuccess = function () {
								var r = a.result;
								if (r) {
									var n = r.value;
									S(n) && (n = w(n));
									var o = e(n, r.key, u++);
									void 0 !== o ? t(o) : r.continue();
								} else t();
							}),
								(a.onerror = function () {
									n(a.error);
								}));
						} catch (e) {
							n(e);
						}
					});
				})
				.catch(n);
		});
	return (u(n, t), n);
});
/** @line 968 */
(function (resolve, reject) {
	self2
		.ready()
		.then(function () {
			createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
				if (err) {
					return reject(err);
				}
				try {
					var store = transaction.objectStore(self2._dbInfo.storeName);
					var req = store.openCursor();
					var iterationNumber = 1;
					req.onsuccess = function () {
						var cursor = req.result;
						if (cursor) {
							var value = cursor.value;
							if (_isEncodedBlob(value)) {
								value = _decodeBlob(value);
							}
							var result = iterator(value, cursor.key, iterationNumber++);
							if (result !== void 0) {
								resolve(result);
							} else {
								cursor["continue"]();
							}
						} else {
							resolve();
						}
					};
					req.onerror = function () {
						reject(req.error);
					};
				} catch (e) {
					reject(e);
				}
			});
		})
		["catch"](reject);
});
/** @line 968 */
(function (a, t) {
	r.ready()
		.then(function () {
			H(r._dbInfo, Z, function (i, f) {
				if (i) return t(i);
				try {
					var u = f.objectStore(r._dbInfo.storeName),
						s = u.openCursor(),
						c = 1;
					((s.onsuccess = function () {
						var v = s.result;
						if (v) {
							var m = v.value;
							ge(m) && (m = j(m));
							var g = e(m, v.key, c++);
							g !== void 0 ? a(g) : v.continue();
						} else a();
					}),
						(s.onerror = function () {
							t(s.error);
						}));
				} catch (v) {
					t(v);
				}
			});
		})
		.catch(t);
});
/** @line 968 */
(function (t, n) {
	r.ready()
		.then(function () {
			N(r._dbInfo, y, function (o, i) {
				if (o) return n(o);
				try {
					var a = i.objectStore(r._dbInfo.storeName).openCursor(),
						u = 1;
					((a.onsuccess = function () {
						var r = a.result;
						if (r) {
							var n = r.value;
							S(n) && (n = w(n));
							var o = e(n, r.key, u++);
							void 0 !== o ? t(o) : r.continue();
						} else t();
					}),
						(a.onerror = function () {
							n(a.error);
						}));
				} catch (e) {
					n(e);
				}
			});
		})
		.catch(n);
});
/** @line 969 */
(function () {
	createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
		if (err) {
			return reject(err);
		}
		try {
			var store = transaction.objectStore(self2._dbInfo.storeName);
			var req = store.openCursor();
			var iterationNumber = 1;
			req.onsuccess = function () {
				var cursor = req.result;
				if (cursor) {
					var value = cursor.value;
					if (_isEncodedBlob(value)) {
						value = _decodeBlob(value);
					}
					var result = iterator(value, cursor.key, iterationNumber++);
					if (result !== void 0) {
						resolve(result);
					} else {
						cursor["continue"]();
					}
				} else {
					resolve();
				}
			};
			req.onerror = function () {
				reject(req.error);
			};
		} catch (e) {
			reject(e);
		}
	});
});
/** @line 969 */
(function () {
	H(r._dbInfo, Z, function (i, f) {
		if (i) return t(i);
		try {
			var u = f.objectStore(r._dbInfo.storeName),
				s = u.openCursor(),
				c = 1;
			((s.onsuccess = function () {
				var v = s.result;
				if (v) {
					var m = v.value;
					ge(m) && (m = j(m));
					var g = e(m, v.key, c++);
					g !== void 0 ? a(g) : v.continue();
				} else a();
			}),
				(s.onerror = function () {
					t(s.error);
				}));
		} catch (v) {
			t(v);
		}
	});
});
/** @line 969 */
(function () {
	N(r._dbInfo, y, function (o, i) {
		if (o) return n(o);
		try {
			var a = i.objectStore(r._dbInfo.storeName).openCursor(),
				u = 1;
			((a.onsuccess = function () {
				var r = a.result;
				if (r) {
					var n = r.value;
					S(n) && (n = w(n));
					var o = e(n, r.key, u++);
					void 0 !== o ? t(o) : r.continue();
				} else t();
			}),
				(a.onerror = function () {
					n(a.error);
				}));
		} catch (e) {
			n(e);
		}
	});
});
/** @line 970 */
(function (err, transaction) {
	if (err) {
		return reject(err);
	}
	try {
		var store = transaction.objectStore(self2._dbInfo.storeName);
		var req = store.openCursor();
		var iterationNumber = 1;
		req.onsuccess = function () {
			var cursor = req.result;
			if (cursor) {
				var value = cursor.value;
				if (_isEncodedBlob(value)) {
					value = _decodeBlob(value);
				}
				var result = iterator(value, cursor.key, iterationNumber++);
				if (result !== void 0) {
					resolve(result);
				} else {
					cursor["continue"]();
				}
			} else {
				resolve();
			}
		};
		req.onerror = function () {
			reject(req.error);
		};
	} catch (e) {
		reject(e);
	}
});
/** @line 970 */
(function (i, f) {
	if (i) return t(i);
	try {
		var u = f.objectStore(r._dbInfo.storeName),
			s = u.openCursor(),
			c = 1;
		((s.onsuccess = function () {
			var v = s.result;
			if (v) {
				var m = v.value;
				ge(m) && (m = j(m));
				var g = e(m, v.key, c++);
				g !== void 0 ? a(g) : v.continue();
			} else a();
		}),
			(s.onerror = function () {
				t(s.error);
			}));
	} catch (v) {
		t(v);
	}
});
/** @line 970 */
(function (o, i) {
	if (o) return n(o);
	try {
		var a = i.objectStore(r._dbInfo.storeName).openCursor(),
			u = 1;
		((a.onsuccess = function () {
			var r = a.result;
			if (r) {
				var n = r.value;
				S(n) && (n = w(n));
				var o = e(n, r.key, u++);
				void 0 !== o ? t(o) : r.continue();
			} else t();
		}),
			(a.onerror = function () {
				n(a.error);
			}));
	} catch (e) {
		n(e);
	}
});
/** @line 980 */
(function () {
	var cursor = req.result;
	if (cursor) {
		var value = cursor.value;
		if (_isEncodedBlob(value)) {
			value = _decodeBlob(value);
		}
		var result = iterator(value, cursor.key, iterationNumber++);
		if (result !== void 0) {
			resolve(result);
		} else {
			cursor["continue"]();
		}
	} else {
		resolve();
	}
});
/** @line 980 */
(function () {
	var v = s.result;
	if (v) {
		var m = v.value;
		ge(m) && (m = j(m));
		var g = e(m, v.key, c++);
		g !== void 0 ? a(g) : v.continue();
	} else a();
});
/** @line 980 */
(function () {
	var r = a.result;
	if (r) {
		var n = r.value;
		S(n) && (n = w(n));
		var o = e(n, r.key, u++);
		void 0 !== o ? t(o) : r.continue();
	} else t();
});
/** @line 1018 */
(function setItem(key2, value, callback) {
	var self2 = this;
	key2 = normalizeKey(key2);
	var promise = new Promise$1(function (resolve, reject) {
		var dbInfo;
		self2
			.ready()
			.then(function () {
				dbInfo = self2._dbInfo;
				if (toString.call(value) === "[object Blob]") {
					return _checkBlobSupport(dbInfo.db).then(function (blobSupport) {
						if (blobSupport) {
							return value;
						}
						return _encodeBlob(value);
					});
				}
				return value;
			})
			.then(function (value2) {
				createTransaction(self2._dbInfo, READ_WRITE, function (err, transaction) {
					if (err) {
						return reject(err);
					}
					try {
						var store = transaction.objectStore(self2._dbInfo.storeName);
						if (value2 === null) {
							value2 = void 0;
						}
						var req = store.put(value2, key2);
						transaction.oncomplete = function () {
							if (value2 === void 0) {
								value2 = null;
							}
							resolve(value2);
						};
						transaction.onabort = transaction.onerror = function () {
							var err2 = req.error ? req.error : req.transaction.error;
							reject(err2);
						};
					} catch (e) {
						reject(e);
					}
				});
			})
			["catch"](reject);
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 1018 */
(function Ge(e, n, r) {
	var o = this;
	e = D(e);
	var a = new d(function (t, i) {
		var f;
		o.ready()
			.then(function () {
				return (
					(f = o._dbInfo),
					ie.call(n) === "[object Blob]"
						? w(f.db).then(function (u) {
								return u ? n : fe(n);
							})
						: n
				);
			})
			.then(function (u) {
				H(o._dbInfo, l, function (s, c) {
					if (s) return i(s);
					try {
						var v = c.objectStore(o._dbInfo.storeName);
						u === null && (u = void 0);
						var m = v.put(u, e);
						((c.oncomplete = function () {
							(u === void 0 && (u = null), t(u));
						}),
							(c.onabort = c.onerror =
								function () {
									var g = m.error ? m.error : m.transaction.error;
									i(g);
								}));
					} catch (g) {
						i(g);
					}
				});
			})
			.catch(i);
	});
	return (h(a, r), a);
});
/** @line 1018 */
(function (e, t, r) {
	var n = this;
	e = f(e);
	var o = new a(function (r, o) {
		var u;
		n.ready()
			.then(function () {
				var e;
				return ((u = n._dbInfo), "[object Blob]" === h.call(t))
					? ((e = u.db),
						"boolean" == typeof d
							? a.resolve(d)
							: new a(function (t) {
									var r = e.transaction(l, p),
										n = i([""]);
									(r.objectStore(l).put(n, "key"),
										(r.onabort = function (e) {
											(e.preventDefault(), e.stopPropagation(), t(!1));
										}),
										(r.oncomplete = function () {
											var e = navigator.userAgent.match(/Chrome\/(\d+)/);
											t(navigator.userAgent.match(/Edge\//) || !e || parseInt(e[1], 10) >= 43);
										}));
								})
									.catch(function () {
										return !1;
									})
									.then(function (e) {
										return (d = e);
									})).then(function (e) {
							return e
								? t
								: new a(function (e, r) {
										var n = new FileReader();
										((n.onerror = r),
											(n.onloadend = function (r) {
												e({
													__local_forage_encoded_blob: !0,
													data: btoa(r.target.result || ""),
													type: t.type,
												});
											}),
											n.readAsBinaryString(t));
									});
						})
					: t;
			})
			.then(function (t) {
				N(n._dbInfo, p, function (i, a) {
					if (i) return o(i);
					try {
						var u = a.objectStore(n._dbInfo.storeName);
						null === t && (t = void 0);
						var c = u.put(t, e);
						((a.oncomplete = function () {
							(void 0 === t && (t = null), r(t));
						}),
							(a.onabort = a.onerror =
								function () {
									var e = c.error ? c.error : c.transaction.error;
									o(e);
								}));
					} catch (e) {
						o(e);
					}
				});
			})
			.catch(o);
	});
	return (u(o, r), o);
});
/** @line 1023 */
(function (resolve, reject) {
	var dbInfo;
	self2
		.ready()
		.then(function () {
			dbInfo = self2._dbInfo;
			if (toString.call(value) === "[object Blob]") {
				return _checkBlobSupport(dbInfo.db).then(function (blobSupport) {
					if (blobSupport) {
						return value;
					}
					return _encodeBlob(value);
				});
			}
			return value;
		})
		.then(function (value2) {
			createTransaction(self2._dbInfo, READ_WRITE, function (err, transaction) {
				if (err) {
					return reject(err);
				}
				try {
					var store = transaction.objectStore(self2._dbInfo.storeName);
					if (value2 === null) {
						value2 = void 0;
					}
					var req = store.put(value2, key2);
					transaction.oncomplete = function () {
						if (value2 === void 0) {
							value2 = null;
						}
						resolve(value2);
					};
					transaction.onabort = transaction.onerror = function () {
						var err2 = req.error ? req.error : req.transaction.error;
						reject(err2);
					};
				} catch (e) {
					reject(e);
				}
			});
		})
		["catch"](reject);
});
/** @line 1023 */
(function (t, i) {
	var f;
	o.ready()
		.then(function () {
			return (
				(f = o._dbInfo),
				ie.call(n) === "[object Blob]"
					? w(f.db).then(function (u) {
							return u ? n : fe(n);
						})
					: n
			);
		})
		.then(function (u) {
			H(o._dbInfo, l, function (s, c) {
				if (s) return i(s);
				try {
					var v = c.objectStore(o._dbInfo.storeName);
					u === null && (u = void 0);
					var m = v.put(u, e);
					((c.oncomplete = function () {
						(u === void 0 && (u = null), t(u));
					}),
						(c.onabort = c.onerror =
							function () {
								var g = m.error ? m.error : m.transaction.error;
								i(g);
							}));
				} catch (g) {
					i(g);
				}
			});
		})
		.catch(i);
});
/** @line 1023 */
(function (r, o) {
	var u;
	n.ready()
		.then(function () {
			var e;
			return ((u = n._dbInfo), "[object Blob]" === h.call(t))
				? ((e = u.db),
					"boolean" == typeof d
						? a.resolve(d)
						: new a(function (t) {
								var r = e.transaction(l, p),
									n = i([""]);
								(r.objectStore(l).put(n, "key"),
									(r.onabort = function (e) {
										(e.preventDefault(), e.stopPropagation(), t(!1));
									}),
									(r.oncomplete = function () {
										var e = navigator.userAgent.match(/Chrome\/(\d+)/);
										t(navigator.userAgent.match(/Edge\//) || !e || parseInt(e[1], 10) >= 43);
									}));
							})
								.catch(function () {
									return !1;
								})
								.then(function (e) {
									return (d = e);
								})).then(function (e) {
						return e
							? t
							: new a(function (e, r) {
									var n = new FileReader();
									((n.onerror = r),
										(n.onloadend = function (r) {
											e({
												__local_forage_encoded_blob: !0,
												data: btoa(r.target.result || ""),
												type: t.type,
											});
										}),
										n.readAsBinaryString(t));
								});
					})
				: t;
		})
		.then(function (t) {
			N(n._dbInfo, p, function (i, a) {
				if (i) return o(i);
				try {
					var u = a.objectStore(n._dbInfo.storeName);
					null === t && (t = void 0);
					var c = u.put(t, e);
					((a.oncomplete = function () {
						(void 0 === t && (t = null), r(t));
					}),
						(a.onabort = a.onerror =
							function () {
								var e = c.error ? c.error : c.transaction.error;
								o(e);
							}));
				} catch (e) {
					o(e);
				}
			});
		})
		.catch(o);
});
/** @line 1025 */
(function () {
	dbInfo = self2._dbInfo;
	if (toString.call(value) === "[object Blob]") {
		return _checkBlobSupport(dbInfo.db).then(function (blobSupport) {
			if (blobSupport) {
				return value;
			}
			return _encodeBlob(value);
		});
	}
	return value;
});
/** @line 1025 */
(function () {
	return (
		(f = o._dbInfo),
		ie.call(n) === "[object Blob]"
			? w(f.db).then(function (u) {
					return u ? n : fe(n);
				})
			: n
	);
});
/** @line 1025 */
(function () {
	var e;
	return ((u = n._dbInfo), "[object Blob]" === h.call(t))
		? ((e = u.db),
			"boolean" == typeof d
				? a.resolve(d)
				: new a(function (t) {
						var r = e.transaction(l, p),
							n = i([""]);
						(r.objectStore(l).put(n, "key"),
							(r.onabort = function (e) {
								(e.preventDefault(), e.stopPropagation(), t(!1));
							}),
							(r.oncomplete = function () {
								var e = navigator.userAgent.match(/Chrome\/(\d+)/);
								t(navigator.userAgent.match(/Edge\//) || !e || parseInt(e[1], 10) >= 43);
							}));
					})
						.catch(function () {
							return !1;
						})
						.then(function (e) {
							return (d = e);
						})).then(function (e) {
				return e
					? t
					: new a(function (e, r) {
							var n = new FileReader();
							((n.onerror = r),
								(n.onloadend = function (r) {
									e({
										__local_forage_encoded_blob: !0,
										data: btoa(r.target.result || ""),
										type: t.type,
									});
								}),
								n.readAsBinaryString(t));
						});
			})
		: t;
});
/** @line 1028 */
(function (e) {
	return e
		? t
		: new a(function (e, r) {
				var n = new FileReader();
				((n.onerror = r),
					(n.onloadend = function (r) {
						e({ __local_forage_encoded_blob: !0, data: btoa(r.target.result || ""), type: t.type });
					}),
					n.readAsBinaryString(t));
			});
});
/** @line 1036 */
(function (value2) {
	createTransaction(self2._dbInfo, READ_WRITE, function (err, transaction) {
		if (err) {
			return reject(err);
		}
		try {
			var store = transaction.objectStore(self2._dbInfo.storeName);
			if (value2 === null) {
				value2 = void 0;
			}
			var req = store.put(value2, key2);
			transaction.oncomplete = function () {
				if (value2 === void 0) {
					value2 = null;
				}
				resolve(value2);
			};
			transaction.onabort = transaction.onerror = function () {
				var err2 = req.error ? req.error : req.transaction.error;
				reject(err2);
			};
		} catch (e) {
			reject(e);
		}
	});
});
/** @line 1036 */
(function (u) {
	H(o._dbInfo, l, function (s, c) {
		if (s) return i(s);
		try {
			var v = c.objectStore(o._dbInfo.storeName);
			u === null && (u = void 0);
			var m = v.put(u, e);
			((c.oncomplete = function () {
				(u === void 0 && (u = null), t(u));
			}),
				(c.onabort = c.onerror =
					function () {
						var g = m.error ? m.error : m.transaction.error;
						i(g);
					}));
		} catch (g) {
			i(g);
		}
	});
});
/** @line 1036 */
(function (t) {
	N(n._dbInfo, p, function (i, a) {
		if (i) return o(i);
		try {
			var u = a.objectStore(n._dbInfo.storeName);
			null === t && (t = void 0);
			var c = u.put(t, e);
			((a.oncomplete = function () {
				(void 0 === t && (t = null), r(t));
			}),
				(a.onabort = a.onerror =
					function () {
						var e = c.error ? c.error : c.transaction.error;
						o(e);
					}));
		} catch (e) {
			o(e);
		}
	});
});
/** @line 1037 */
(function (err, transaction) {
	if (err) {
		return reject(err);
	}
	try {
		var store = transaction.objectStore(self2._dbInfo.storeName);
		if (value2 === null) {
			value2 = void 0;
		}
		var req = store.put(value2, key2);
		transaction.oncomplete = function () {
			if (value2 === void 0) {
				value2 = null;
			}
			resolve(value2);
		};
		transaction.onabort = transaction.onerror = function () {
			var err2 = req.error ? req.error : req.transaction.error;
			reject(err2);
		};
	} catch (e) {
		reject(e);
	}
});
/** @line 1037 */
(function (s, c) {
	if (s) return i(s);
	try {
		var v = c.objectStore(o._dbInfo.storeName);
		u === null && (u = void 0);
		var m = v.put(u, e);
		((c.oncomplete = function () {
			(u === void 0 && (u = null), t(u));
		}),
			(c.onabort = c.onerror =
				function () {
					var g = m.error ? m.error : m.transaction.error;
					i(g);
				}));
	} catch (g) {
		i(g);
	}
});
/** @line 1037 */
(function (i, a) {
	if (i) return o(i);
	try {
		var u = a.objectStore(n._dbInfo.storeName);
		null === t && (t = void 0);
		var c = u.put(t, e);
		((a.oncomplete = function () {
			(void 0 === t && (t = null), r(t));
		}),
			(a.onabort = a.onerror =
				function () {
					var e = c.error ? c.error : c.transaction.error;
					o(e);
				}));
	} catch (e) {
		o(e);
	}
});
/** @line 1083 */
(function removeItem(key2, callback) {
	var self2 = this;
	key2 = normalizeKey(key2);
	var promise = new Promise$1(function (resolve, reject) {
		self2
			.ready()
			.then(function () {
				createTransaction(self2._dbInfo, READ_WRITE, function (err, transaction) {
					if (err) {
						return reject(err);
					}
					try {
						var store = transaction.objectStore(self2._dbInfo.storeName);
						var req = store["delete"](key2);
						transaction.oncomplete = function () {
							resolve();
						};
						transaction.onerror = function () {
							reject(req.error);
						};
						transaction.onabort = function () {
							var err2 = req.error ? req.error : req.transaction.error;
							reject(err2);
						};
					} catch (e) {
						reject(e);
					}
				});
			})
			["catch"](reject);
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 1083 */
(function Xe(e, n) {
	var r = this;
	e = D(e);
	var o = new d(function (a, t) {
		r.ready()
			.then(function () {
				H(r._dbInfo, l, function (i, f) {
					if (i) return t(i);
					try {
						var u = f.objectStore(r._dbInfo.storeName),
							s = u.delete(e);
						((f.oncomplete = function () {
							a();
						}),
							(f.onerror = function () {
								t(s.error);
							}),
							(f.onabort = function () {
								var c = s.error ? s.error : s.transaction.error;
								t(c);
							}));
					} catch (c) {
						t(c);
					}
				});
			})
			.catch(t);
	});
	return (h(o, n), o);
});
/** @line 1083 */
(function (e, t) {
	var r = this;
	e = f(e);
	var n = new a(function (t, n) {
		r.ready()
			.then(function () {
				N(r._dbInfo, p, function (o, i) {
					if (o) return n(o);
					try {
						var a = i.objectStore(r._dbInfo.storeName).delete(e);
						((i.oncomplete = function () {
							t();
						}),
							(i.onerror = function () {
								n(a.error);
							}),
							(i.onabort = function () {
								var e = a.error ? a.error : a.transaction.error;
								n(e);
							}));
					} catch (e) {
						n(e);
					}
				});
			})
			.catch(n);
	});
	return (u(n, t), n);
});
/** @line 1088 */
(function (resolve, reject) {
	self2
		.ready()
		.then(function () {
			createTransaction(self2._dbInfo, READ_WRITE, function (err, transaction) {
				if (err) {
					return reject(err);
				}
				try {
					var store = transaction.objectStore(self2._dbInfo.storeName);
					var req = store["delete"](key2);
					transaction.oncomplete = function () {
						resolve();
					};
					transaction.onerror = function () {
						reject(req.error);
					};
					transaction.onabort = function () {
						var err2 = req.error ? req.error : req.transaction.error;
						reject(err2);
					};
				} catch (e) {
					reject(e);
				}
			});
		})
		["catch"](reject);
});
/** @line 1088 */
(function (a, t) {
	r.ready()
		.then(function () {
			H(r._dbInfo, l, function (i, f) {
				if (i) return t(i);
				try {
					var u = f.objectStore(r._dbInfo.storeName),
						s = u.delete(e);
					((f.oncomplete = function () {
						a();
					}),
						(f.onerror = function () {
							t(s.error);
						}),
						(f.onabort = function () {
							var c = s.error ? s.error : s.transaction.error;
							t(c);
						}));
				} catch (c) {
					t(c);
				}
			});
		})
		.catch(t);
});
/** @line 1088 */
(function (t, n) {
	r.ready()
		.then(function () {
			N(r._dbInfo, p, function (o, i) {
				if (o) return n(o);
				try {
					var a = i.objectStore(r._dbInfo.storeName).delete(e);
					((i.oncomplete = function () {
						t();
					}),
						(i.onerror = function () {
							n(a.error);
						}),
						(i.onabort = function () {
							var e = a.error ? a.error : a.transaction.error;
							n(e);
						}));
				} catch (e) {
					n(e);
				}
			});
		})
		.catch(n);
});
/** @line 1089 */
(function () {
	createTransaction(self2._dbInfo, READ_WRITE, function (err, transaction) {
		if (err) {
			return reject(err);
		}
		try {
			var store = transaction.objectStore(self2._dbInfo.storeName);
			var req = store["delete"](key2);
			transaction.oncomplete = function () {
				resolve();
			};
			transaction.onerror = function () {
				reject(req.error);
			};
			transaction.onabort = function () {
				var err2 = req.error ? req.error : req.transaction.error;
				reject(err2);
			};
		} catch (e) {
			reject(e);
		}
	});
});
/** @line 1089 */
(function () {
	H(r._dbInfo, l, function (i, f) {
		if (i) return t(i);
		try {
			var u = f.objectStore(r._dbInfo.storeName),
				s = u.delete(e);
			((f.oncomplete = function () {
				a();
			}),
				(f.onerror = function () {
					t(s.error);
				}),
				(f.onabort = function () {
					var c = s.error ? s.error : s.transaction.error;
					t(c);
				}));
		} catch (c) {
			t(c);
		}
	});
});
/** @line 1089 */
(function () {
	N(r._dbInfo, p, function (o, i) {
		if (o) return n(o);
		try {
			var a = i.objectStore(r._dbInfo.storeName).delete(e);
			((i.oncomplete = function () {
				t();
			}),
				(i.onerror = function () {
					n(a.error);
				}),
				(i.onabort = function () {
					var e = a.error ? a.error : a.transaction.error;
					n(e);
				}));
		} catch (e) {
			n(e);
		}
	});
});
/** @line 1090 */
(function (err, transaction) {
	if (err) {
		return reject(err);
	}
	try {
		var store = transaction.objectStore(self2._dbInfo.storeName);
		var req = store["delete"](key2);
		transaction.oncomplete = function () {
			resolve();
		};
		transaction.onerror = function () {
			reject(req.error);
		};
		transaction.onabort = function () {
			var err2 = req.error ? req.error : req.transaction.error;
			reject(err2);
		};
	} catch (e) {
		reject(e);
	}
});
/** @line 1090 */
(function (i, f) {
	if (i) return t(i);
	try {
		var u = f.objectStore(r._dbInfo.storeName),
			s = u.delete(e);
		((f.oncomplete = function () {
			a();
		}),
			(f.onerror = function () {
				t(s.error);
			}),
			(f.onabort = function () {
				var c = s.error ? s.error : s.transaction.error;
				t(c);
			}));
	} catch (c) {
		t(c);
	}
});
/** @line 1090 */
(function (o, i) {
	if (o) return n(o);
	try {
		var a = i.objectStore(r._dbInfo.storeName).delete(e);
		((i.oncomplete = function () {
			t();
		}),
			(i.onerror = function () {
				n(a.error);
			}),
			(i.onabort = function () {
				var e = a.error ? a.error : a.transaction.error;
				n(e);
			}));
	} catch (e) {
		n(e);
	}
});
/** @line 1128 */
(function clear(callback) {
	var self2 = this;
	var promise = new Promise$1(function (resolve, reject) {
		self2
			.ready()
			.then(function () {
				createTransaction(self2._dbInfo, READ_WRITE, function (err, transaction) {
					if (err) {
						return reject(err);
					}
					try {
						var store = transaction.objectStore(self2._dbInfo.storeName);
						var req = store.clear();
						transaction.oncomplete = function () {
							resolve();
						};
						transaction.onabort = transaction.onerror = function () {
							var err2 = req.error ? req.error : req.transaction.error;
							reject(err2);
						};
					} catch (e) {
						reject(e);
					}
				});
			})
			["catch"](reject);
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 1128 */
(function Je(e) {
	var n = this,
		r = new d(function (o, a) {
			n.ready()
				.then(function () {
					H(n._dbInfo, l, function (t, i) {
						if (t) return a(t);
						try {
							var f = i.objectStore(n._dbInfo.storeName),
								u = f.clear();
							((i.oncomplete = function () {
								o();
							}),
								(i.onabort = i.onerror =
									function () {
										var s = u.error ? u.error : u.transaction.error;
										a(s);
									}));
						} catch (s) {
							a(s);
						}
					});
				})
				.catch(a);
		});
	return (h(r, e), r);
});
/** @line 1128 */
(function (e) {
	var t = this,
		r = new a(function (e, r) {
			t.ready()
				.then(function () {
					N(t._dbInfo, p, function (n, o) {
						if (n) return r(n);
						try {
							var i = o.objectStore(t._dbInfo.storeName).clear();
							((o.oncomplete = function () {
								e();
							}),
								(o.onabort = o.onerror =
									function () {
										var e = i.error ? i.error : i.transaction.error;
										r(e);
									}));
						} catch (e) {
							r(e);
						}
					});
				})
				.catch(r);
		});
	return (u(r, e), r);
});
/** @line 1131 */
(function (resolve, reject) {
	self2
		.ready()
		.then(function () {
			createTransaction(self2._dbInfo, READ_WRITE, function (err, transaction) {
				if (err) {
					return reject(err);
				}
				try {
					var store = transaction.objectStore(self2._dbInfo.storeName);
					var req = store.clear();
					transaction.oncomplete = function () {
						resolve();
					};
					transaction.onabort = transaction.onerror = function () {
						var err2 = req.error ? req.error : req.transaction.error;
						reject(err2);
					};
				} catch (e) {
					reject(e);
				}
			});
		})
		["catch"](reject);
});
/** @line 1131 */
(function (o, a) {
	n.ready()
		.then(function () {
			H(n._dbInfo, l, function (t, i) {
				if (t) return a(t);
				try {
					var f = i.objectStore(n._dbInfo.storeName),
						u = f.clear();
					((i.oncomplete = function () {
						o();
					}),
						(i.onabort = i.onerror =
							function () {
								var s = u.error ? u.error : u.transaction.error;
								a(s);
							}));
				} catch (s) {
					a(s);
				}
			});
		})
		.catch(a);
});
/** @line 1131 */
(function (e, r) {
	t.ready()
		.then(function () {
			N(t._dbInfo, p, function (n, o) {
				if (n) return r(n);
				try {
					var i = o.objectStore(t._dbInfo.storeName).clear();
					((o.oncomplete = function () {
						e();
					}),
						(o.onabort = o.onerror =
							function () {
								var e = i.error ? i.error : i.transaction.error;
								r(e);
							}));
				} catch (e) {
					r(e);
				}
			});
		})
		.catch(r);
});
/** @line 1132 */
(function () {
	createTransaction(self2._dbInfo, READ_WRITE, function (err, transaction) {
		if (err) {
			return reject(err);
		}
		try {
			var store = transaction.objectStore(self2._dbInfo.storeName);
			var req = store.clear();
			transaction.oncomplete = function () {
				resolve();
			};
			transaction.onabort = transaction.onerror = function () {
				var err2 = req.error ? req.error : req.transaction.error;
				reject(err2);
			};
		} catch (e) {
			reject(e);
		}
	});
});
/** @line 1132 */
(function () {
	H(n._dbInfo, l, function (t, i) {
		if (t) return a(t);
		try {
			var f = i.objectStore(n._dbInfo.storeName),
				u = f.clear();
			((i.oncomplete = function () {
				o();
			}),
				(i.onabort = i.onerror =
					function () {
						var s = u.error ? u.error : u.transaction.error;
						a(s);
					}));
		} catch (s) {
			a(s);
		}
	});
});
/** @line 1132 */
(function () {
	N(t._dbInfo, p, function (n, o) {
		if (n) return r(n);
		try {
			var i = o.objectStore(t._dbInfo.storeName).clear();
			((o.oncomplete = function () {
				e();
			}),
				(o.onabort = o.onerror =
					function () {
						var e = i.error ? i.error : i.transaction.error;
						r(e);
					}));
		} catch (e) {
			r(e);
		}
	});
});
/** @line 1133 */
(function (err, transaction) {
	if (err) {
		return reject(err);
	}
	try {
		var store = transaction.objectStore(self2._dbInfo.storeName);
		var req = store.clear();
		transaction.oncomplete = function () {
			resolve();
		};
		transaction.onabort = transaction.onerror = function () {
			var err2 = req.error ? req.error : req.transaction.error;
			reject(err2);
		};
	} catch (e) {
		reject(e);
	}
});
/** @line 1133 */
(function (t, i) {
	if (t) return a(t);
	try {
		var f = i.objectStore(n._dbInfo.storeName),
			u = f.clear();
		((i.oncomplete = function () {
			o();
		}),
			(i.onabort = i.onerror =
				function () {
					var s = u.error ? u.error : u.transaction.error;
					a(s);
				}));
	} catch (s) {
		a(s);
	}
});
/** @line 1133 */
(function (n, o) {
	if (n) return r(n);
	try {
		var i = o.objectStore(t._dbInfo.storeName).clear();
		((o.oncomplete = function () {
			e();
		}),
			(o.onabort = o.onerror =
				function () {
					var e = i.error ? i.error : i.transaction.error;
					r(e);
				}));
	} catch (e) {
		r(e);
	}
});
/** @line 1161 */
(function length(callback) {
	var self2 = this;
	var promise = new Promise$1(function (resolve, reject) {
		self2
			.ready()
			.then(function () {
				createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
					if (err) {
						return reject(err);
					}
					try {
						var store = transaction.objectStore(self2._dbInfo.storeName);
						var req = store.count();
						req.onsuccess = function () {
							resolve(req.result);
						};
						req.onerror = function () {
							reject(req.error);
						};
					} catch (e) {
						reject(e);
					}
				});
			})
			["catch"](reject);
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 1161 */
(function Ze(e) {
	var n = this,
		r = new d(function (o, a) {
			n.ready()
				.then(function () {
					H(n._dbInfo, Z, function (t, i) {
						if (t) return a(t);
						try {
							var f = i.objectStore(n._dbInfo.storeName),
								u = f.count();
							((u.onsuccess = function () {
								o(u.result);
							}),
								(u.onerror = function () {
									a(u.error);
								}));
						} catch (s) {
							a(s);
						}
					});
				})
				.catch(a);
		});
	return (h(r, e), r);
});
/** @line 1161 */
(function (e) {
	var t = this,
		r = new a(function (e, r) {
			t.ready()
				.then(function () {
					N(t._dbInfo, y, function (n, o) {
						if (n) return r(n);
						try {
							var i = o.objectStore(t._dbInfo.storeName).count();
							((i.onsuccess = function () {
								e(i.result);
							}),
								(i.onerror = function () {
									r(i.error);
								}));
						} catch (e) {
							r(e);
						}
					});
				})
				.catch(r);
		});
	return (u(r, e), r);
});
/** @line 1164 */
(function (resolve, reject) {
	self2
		.ready()
		.then(function () {
			createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
				if (err) {
					return reject(err);
				}
				try {
					var store = transaction.objectStore(self2._dbInfo.storeName);
					var req = store.count();
					req.onsuccess = function () {
						resolve(req.result);
					};
					req.onerror = function () {
						reject(req.error);
					};
				} catch (e) {
					reject(e);
				}
			});
		})
		["catch"](reject);
});
/** @line 1164 */
(function (o, a) {
	n.ready()
		.then(function () {
			H(n._dbInfo, Z, function (t, i) {
				if (t) return a(t);
				try {
					var f = i.objectStore(n._dbInfo.storeName),
						u = f.count();
					((u.onsuccess = function () {
						o(u.result);
					}),
						(u.onerror = function () {
							a(u.error);
						}));
				} catch (s) {
					a(s);
				}
			});
		})
		.catch(a);
});
/** @line 1164 */
(function (e, r) {
	t.ready()
		.then(function () {
			N(t._dbInfo, y, function (n, o) {
				if (n) return r(n);
				try {
					var i = o.objectStore(t._dbInfo.storeName).count();
					((i.onsuccess = function () {
						e(i.result);
					}),
						(i.onerror = function () {
							r(i.error);
						}));
				} catch (e) {
					r(e);
				}
			});
		})
		.catch(r);
});
/** @line 1165 */
(function () {
	createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
		if (err) {
			return reject(err);
		}
		try {
			var store = transaction.objectStore(self2._dbInfo.storeName);
			var req = store.count();
			req.onsuccess = function () {
				resolve(req.result);
			};
			req.onerror = function () {
				reject(req.error);
			};
		} catch (e) {
			reject(e);
		}
	});
});
/** @line 1165 */
(function () {
	H(n._dbInfo, Z, function (t, i) {
		if (t) return a(t);
		try {
			var f = i.objectStore(n._dbInfo.storeName),
				u = f.count();
			((u.onsuccess = function () {
				o(u.result);
			}),
				(u.onerror = function () {
					a(u.error);
				}));
		} catch (s) {
			a(s);
		}
	});
});
/** @line 1165 */
(function () {
	N(t._dbInfo, y, function (n, o) {
		if (n) return r(n);
		try {
			var i = o.objectStore(t._dbInfo.storeName).count();
			((i.onsuccess = function () {
				e(i.result);
			}),
				(i.onerror = function () {
					r(i.error);
				}));
		} catch (e) {
			r(e);
		}
	});
});
/** @line 1166 */
(function (err, transaction) {
	if (err) {
		return reject(err);
	}
	try {
		var store = transaction.objectStore(self2._dbInfo.storeName);
		var req = store.count();
		req.onsuccess = function () {
			resolve(req.result);
		};
		req.onerror = function () {
			reject(req.error);
		};
	} catch (e) {
		reject(e);
	}
});
/** @line 1166 */
(function (t, i) {
	if (t) return a(t);
	try {
		var f = i.objectStore(n._dbInfo.storeName),
			u = f.count();
		((u.onsuccess = function () {
			o(u.result);
		}),
			(u.onerror = function () {
				a(u.error);
			}));
	} catch (s) {
		a(s);
	}
});
/** @line 1166 */
(function (n, o) {
	if (n) return r(n);
	try {
		var i = o.objectStore(t._dbInfo.storeName).count();
		((i.onsuccess = function () {
			e(i.result);
		}),
			(i.onerror = function () {
				r(i.error);
			}));
	} catch (e) {
		r(e);
	}
});
/** @line 1193 */
(function key(n, callback) {
	var self2 = this;
	var promise = new Promise$1(function (resolve, reject) {
		if (n < 0) {
			resolve(null);
			return;
		}
		self2
			.ready()
			.then(function () {
				createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
					if (err) {
						return reject(err);
					}
					try {
						var store = transaction.objectStore(self2._dbInfo.storeName);
						var advanced = false;
						var req = store.openKeyCursor();
						req.onsuccess = function () {
							var cursor = req.result;
							if (!cursor) {
								resolve(null);
								return;
							}
							if (n === 0) {
								resolve(cursor.key);
							} else {
								if (!advanced) {
									advanced = true;
									cursor.advance(n);
								} else {
									resolve(cursor.key);
								}
							}
						};
						req.onerror = function () {
							reject(req.error);
						};
					} catch (e) {
						reject(e);
					}
				});
			})
			["catch"](reject);
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 1193 */
(function je(e, n) {
	var r = this,
		o = new d(function (a, t) {
			if (e < 0) {
				a(null);
				return;
			}
			r.ready()
				.then(function () {
					H(r._dbInfo, Z, function (i, f) {
						if (i) return t(i);
						try {
							var u = f.objectStore(r._dbInfo.storeName),
								s = !1,
								c = u.openKeyCursor();
							((c.onsuccess = function () {
								var v = c.result;
								if (!v) {
									a(null);
									return;
								}
								e === 0 || s ? a(v.key) : ((s = !0), v.advance(e));
							}),
								(c.onerror = function () {
									t(c.error);
								}));
						} catch (v) {
							t(v);
						}
					});
				})
				.catch(t);
		});
	return (h(o, n), o);
});
/** @line 1193 */
(function (e, t) {
	var r = this,
		n = new a(function (t, n) {
			e < 0
				? t(null)
				: r
						.ready()
						.then(function () {
							N(r._dbInfo, y, function (o, i) {
								if (o) return n(o);
								try {
									var a = i.objectStore(r._dbInfo.storeName),
										u = !1,
										c = a.openKeyCursor();
									((c.onsuccess = function () {
										var r = c.result;
										r ? (0 === e || u ? t(r.key) : ((u = !0), r.advance(e))) : t(null);
									}),
										(c.onerror = function () {
											n(c.error);
										}));
								} catch (e) {
									n(e);
								}
							});
						})
						.catch(n);
		});
	return (u(n, t), n);
});
/** @line 1196 */
(function (resolve, reject) {
	if (n < 0) {
		resolve(null);
		return;
	}
	self2
		.ready()
		.then(function () {
			createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
				if (err) {
					return reject(err);
				}
				try {
					var store = transaction.objectStore(self2._dbInfo.storeName);
					var advanced = false;
					var req = store.openKeyCursor();
					req.onsuccess = function () {
						var cursor = req.result;
						if (!cursor) {
							resolve(null);
							return;
						}
						if (n === 0) {
							resolve(cursor.key);
						} else {
							if (!advanced) {
								advanced = true;
								cursor.advance(n);
							} else {
								resolve(cursor.key);
							}
						}
					};
					req.onerror = function () {
						reject(req.error);
					};
				} catch (e) {
					reject(e);
				}
			});
		})
		["catch"](reject);
});
/** @line 1196 */
(function (a, t) {
	if (e < 0) {
		a(null);
		return;
	}
	r.ready()
		.then(function () {
			H(r._dbInfo, Z, function (i, f) {
				if (i) return t(i);
				try {
					var u = f.objectStore(r._dbInfo.storeName),
						s = !1,
						c = u.openKeyCursor();
					((c.onsuccess = function () {
						var v = c.result;
						if (!v) {
							a(null);
							return;
						}
						e === 0 || s ? a(v.key) : ((s = !0), v.advance(e));
					}),
						(c.onerror = function () {
							t(c.error);
						}));
				} catch (v) {
					t(v);
				}
			});
		})
		.catch(t);
});
/** @line 1196 */
(function (t, n) {
	e < 0
		? t(null)
		: r
				.ready()
				.then(function () {
					N(r._dbInfo, y, function (o, i) {
						if (o) return n(o);
						try {
							var a = i.objectStore(r._dbInfo.storeName),
								u = !1,
								c = a.openKeyCursor();
							((c.onsuccess = function () {
								var r = c.result;
								r ? (0 === e || u ? t(r.key) : ((u = !0), r.advance(e))) : t(null);
							}),
								(c.onerror = function () {
									n(c.error);
								}));
						} catch (e) {
							n(e);
						}
					});
				})
				.catch(n);
});
/** @line 1203 */
(function () {
	createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
		if (err) {
			return reject(err);
		}
		try {
			var store = transaction.objectStore(self2._dbInfo.storeName);
			var advanced = false;
			var req = store.openKeyCursor();
			req.onsuccess = function () {
				var cursor = req.result;
				if (!cursor) {
					resolve(null);
					return;
				}
				if (n === 0) {
					resolve(cursor.key);
				} else {
					if (!advanced) {
						advanced = true;
						cursor.advance(n);
					} else {
						resolve(cursor.key);
					}
				}
			};
			req.onerror = function () {
				reject(req.error);
			};
		} catch (e) {
			reject(e);
		}
	});
});
/** @line 1203 */
(function () {
	H(r._dbInfo, Z, function (i, f) {
		if (i) return t(i);
		try {
			var u = f.objectStore(r._dbInfo.storeName),
				s = !1,
				c = u.openKeyCursor();
			((c.onsuccess = function () {
				var v = c.result;
				if (!v) {
					a(null);
					return;
				}
				e === 0 || s ? a(v.key) : ((s = !0), v.advance(e));
			}),
				(c.onerror = function () {
					t(c.error);
				}));
		} catch (v) {
			t(v);
		}
	});
});
/** @line 1203 */
(function () {
	N(r._dbInfo, y, function (o, i) {
		if (o) return n(o);
		try {
			var a = i.objectStore(r._dbInfo.storeName),
				u = !1,
				c = a.openKeyCursor();
			((c.onsuccess = function () {
				var r = c.result;
				r ? (0 === e || u ? t(r.key) : ((u = !0), r.advance(e))) : t(null);
			}),
				(c.onerror = function () {
					n(c.error);
				}));
		} catch (e) {
			n(e);
		}
	});
});
/** @line 1204 */
(function (err, transaction) {
	if (err) {
		return reject(err);
	}
	try {
		var store = transaction.objectStore(self2._dbInfo.storeName);
		var advanced = false;
		var req = store.openKeyCursor();
		req.onsuccess = function () {
			var cursor = req.result;
			if (!cursor) {
				resolve(null);
				return;
			}
			if (n === 0) {
				resolve(cursor.key);
			} else {
				if (!advanced) {
					advanced = true;
					cursor.advance(n);
				} else {
					resolve(cursor.key);
				}
			}
		};
		req.onerror = function () {
			reject(req.error);
		};
	} catch (e) {
		reject(e);
	}
});
/** @line 1204 */
(function (i, f) {
	if (i) return t(i);
	try {
		var u = f.objectStore(r._dbInfo.storeName),
			s = !1,
			c = u.openKeyCursor();
		((c.onsuccess = function () {
			var v = c.result;
			if (!v) {
				a(null);
				return;
			}
			e === 0 || s ? a(v.key) : ((s = !0), v.advance(e));
		}),
			(c.onerror = function () {
				t(c.error);
			}));
	} catch (v) {
		t(v);
	}
});
/** @line 1204 */
(function (o, i) {
	if (o) return n(o);
	try {
		var a = i.objectStore(r._dbInfo.storeName),
			u = !1,
			c = a.openKeyCursor();
		((c.onsuccess = function () {
			var r = c.result;
			r ? (0 === e || u ? t(r.key) : ((u = !0), r.advance(e))) : t(null);
		}),
			(c.onerror = function () {
				n(c.error);
			}));
	} catch (e) {
		n(e);
	}
});
/** @line 1214 */
(function () {
	var cursor = req.result;
	if (!cursor) {
		resolve(null);
		return;
	}
	if (n === 0) {
		resolve(cursor.key);
	} else {
		if (!advanced) {
			advanced = true;
			cursor.advance(n);
		} else {
			resolve(cursor.key);
		}
	}
});
/** @line 1214 */
(function () {
	var v = c.result;
	if (!v) {
		a(null);
		return;
	}
	e === 0 || s ? a(v.key) : ((s = !0), v.advance(e));
});
/** @line 1214 */
(function () {
	var r = c.result;
	r ? (0 === e || u ? t(r.key) : ((u = !0), r.advance(e))) : t(null);
});
/** @line 1254 */
(function keys(callback) {
	var self2 = this;
	var promise = new Promise$1(function (resolve, reject) {
		self2
			.ready()
			.then(function () {
				createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
					if (err) {
						return reject(err);
					}
					try {
						var store = transaction.objectStore(self2._dbInfo.storeName);
						var req = store.openKeyCursor();
						var keys2 = [];
						req.onsuccess = function () {
							var cursor = req.result;
							if (!cursor) {
								resolve(keys2);
								return;
							}
							keys2.push(cursor.key);
							cursor["continue"]();
						};
						req.onerror = function () {
							reject(req.error);
						};
					} catch (e) {
						reject(e);
					}
				});
			})
			["catch"](reject);
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 1254 */
(function qe(e) {
	var n = this,
		r = new d(function (o, a) {
			n.ready()
				.then(function () {
					H(n._dbInfo, Z, function (t, i) {
						if (t) return a(t);
						try {
							var f = i.objectStore(n._dbInfo.storeName),
								u = f.openKeyCursor(),
								s = [];
							((u.onsuccess = function () {
								var c = u.result;
								if (!c) {
									o(s);
									return;
								}
								(s.push(c.key), c.continue());
							}),
								(u.onerror = function () {
									a(u.error);
								}));
						} catch (c) {
							a(c);
						}
					});
				})
				.catch(a);
		});
	return (h(r, e), r);
});
/** @line 1254 */
(function (e) {
	var t = this,
		r = new a(function (e, r) {
			t.ready()
				.then(function () {
					N(t._dbInfo, y, function (n, o) {
						if (n) return r(n);
						try {
							var i = o.objectStore(t._dbInfo.storeName).openKeyCursor(),
								a = [];
							((i.onsuccess = function () {
								var t = i.result;
								t ? (a.push(t.key), t.continue()) : e(a);
							}),
								(i.onerror = function () {
									r(i.error);
								}));
						} catch (e) {
							r(e);
						}
					});
				})
				.catch(r);
		});
	return (u(r, e), r);
});
/** @line 1257 */
(function (resolve, reject) {
	self2
		.ready()
		.then(function () {
			createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
				if (err) {
					return reject(err);
				}
				try {
					var store = transaction.objectStore(self2._dbInfo.storeName);
					var req = store.openKeyCursor();
					var keys2 = [];
					req.onsuccess = function () {
						var cursor = req.result;
						if (!cursor) {
							resolve(keys2);
							return;
						}
						keys2.push(cursor.key);
						cursor["continue"]();
					};
					req.onerror = function () {
						reject(req.error);
					};
				} catch (e) {
					reject(e);
				}
			});
		})
		["catch"](reject);
});
/** @line 1257 */
(function (o, a) {
	n.ready()
		.then(function () {
			H(n._dbInfo, Z, function (t, i) {
				if (t) return a(t);
				try {
					var f = i.objectStore(n._dbInfo.storeName),
						u = f.openKeyCursor(),
						s = [];
					((u.onsuccess = function () {
						var c = u.result;
						if (!c) {
							o(s);
							return;
						}
						(s.push(c.key), c.continue());
					}),
						(u.onerror = function () {
							a(u.error);
						}));
				} catch (c) {
					a(c);
				}
			});
		})
		.catch(a);
});
/** @line 1257 */
(function (e, r) {
	t.ready()
		.then(function () {
			N(t._dbInfo, y, function (n, o) {
				if (n) return r(n);
				try {
					var i = o.objectStore(t._dbInfo.storeName).openKeyCursor(),
						a = [];
					((i.onsuccess = function () {
						var t = i.result;
						t ? (a.push(t.key), t.continue()) : e(a);
					}),
						(i.onerror = function () {
							r(i.error);
						}));
				} catch (e) {
					r(e);
				}
			});
		})
		.catch(r);
});
/** @line 1258 */
(function () {
	createTransaction(self2._dbInfo, READ_ONLY, function (err, transaction) {
		if (err) {
			return reject(err);
		}
		try {
			var store = transaction.objectStore(self2._dbInfo.storeName);
			var req = store.openKeyCursor();
			var keys2 = [];
			req.onsuccess = function () {
				var cursor = req.result;
				if (!cursor) {
					resolve(keys2);
					return;
				}
				keys2.push(cursor.key);
				cursor["continue"]();
			};
			req.onerror = function () {
				reject(req.error);
			};
		} catch (e) {
			reject(e);
		}
	});
});
/** @line 1258 */
(function () {
	H(n._dbInfo, Z, function (t, i) {
		if (t) return a(t);
		try {
			var f = i.objectStore(n._dbInfo.storeName),
				u = f.openKeyCursor(),
				s = [];
			((u.onsuccess = function () {
				var c = u.result;
				if (!c) {
					o(s);
					return;
				}
				(s.push(c.key), c.continue());
			}),
				(u.onerror = function () {
					a(u.error);
				}));
		} catch (c) {
			a(c);
		}
	});
});
/** @line 1258 */
(function () {
	N(t._dbInfo, y, function (n, o) {
		if (n) return r(n);
		try {
			var i = o.objectStore(t._dbInfo.storeName).openKeyCursor(),
				a = [];
			((i.onsuccess = function () {
				var t = i.result;
				t ? (a.push(t.key), t.continue()) : e(a);
			}),
				(i.onerror = function () {
					r(i.error);
				}));
		} catch (e) {
			r(e);
		}
	});
});
/** @line 1259 */
(function (err, transaction) {
	if (err) {
		return reject(err);
	}
	try {
		var store = transaction.objectStore(self2._dbInfo.storeName);
		var req = store.openKeyCursor();
		var keys2 = [];
		req.onsuccess = function () {
			var cursor = req.result;
			if (!cursor) {
				resolve(keys2);
				return;
			}
			keys2.push(cursor.key);
			cursor["continue"]();
		};
		req.onerror = function () {
			reject(req.error);
		};
	} catch (e) {
		reject(e);
	}
});
/** @line 1259 */
(function (t, i) {
	if (t) return a(t);
	try {
		var f = i.objectStore(n._dbInfo.storeName),
			u = f.openKeyCursor(),
			s = [];
		((u.onsuccess = function () {
			var c = u.result;
			if (!c) {
				o(s);
				return;
			}
			(s.push(c.key), c.continue());
		}),
			(u.onerror = function () {
				a(u.error);
			}));
	} catch (c) {
		a(c);
	}
});
/** @line 1259 */
(function (n, o) {
	if (n) return r(n);
	try {
		var i = o.objectStore(t._dbInfo.storeName).openKeyCursor(),
			a = [];
		((i.onsuccess = function () {
			var t = i.result;
			t ? (a.push(t.key), t.continue()) : e(a);
		}),
			(i.onerror = function () {
				r(i.error);
			}));
	} catch (e) {
		r(e);
	}
});
/** @line 1269 */
(function () {
	var cursor = req.result;
	if (!cursor) {
		resolve(keys2);
		return;
	}
	keys2.push(cursor.key);
	cursor["continue"]();
});
/** @line 1269 */
(function () {
	var c = u.result;
	if (!c) {
		o(s);
		return;
	}
	(s.push(c.key), c.continue());
});
/** @line 1295 */
(function dropInstance(options, callback) {
	callback = getCallback.apply(this, arguments);
	var currentConfig = this.config();
	options = (typeof options !== "function" && options) || {};
	if (!options.name) {
		options.name = options.name || currentConfig.name;
		options.storeName = options.storeName || currentConfig.storeName;
	}
	var self2 = this;
	var promise;
	if (!options.name) {
		promise = Promise$1.reject("Invalid arguments");
	} else {
		var isCurrentDb = options.name === currentConfig.name && self2._dbInfo.db;
		var dbPromise = isCurrentDb
			? Promise$1.resolve(self2._dbInfo.db)
			: _getOriginalConnection(options).then(function (db) {
					var dbContext = dbContexts[options.name];
					var forages = dbContext.forages;
					dbContext.db = db;
					for (var i = 0; i < forages.length; i++) {
						forages[i]._dbInfo.db = db;
					}
					return db;
				});
		if (!options.storeName) {
			promise = dbPromise.then(function (db) {
				_deferReadiness(options);
				var dbContext = dbContexts[options.name];
				var forages = dbContext.forages;
				db.close();
				for (var i = 0; i < forages.length; i++) {
					var forage = forages[i];
					forage._dbInfo.db = null;
				}
				var dropDBPromise = new Promise$1(function (resolve, reject) {
					var req = idb.deleteDatabase(options.name);
					req.onerror = function () {
						var db2 = req.result;
						if (db2) {
							db2.close();
						}
						reject(req.error);
					};
					req.onblocked = function () {
						console.warn(
							'dropInstance blocked for database "' +
								options.name +
								'" until all open connections are closed',
						);
					};
					req.onsuccess = function () {
						var db2 = req.result;
						if (db2) {
							db2.close();
						}
						resolve(db2);
					};
				});
				return dropDBPromise
					.then(function (db2) {
						dbContext.db = db2;
						for (var i2 = 0; i2 < forages.length; i2++) {
							var _forage = forages[i2];
							_advanceReadiness(_forage._dbInfo);
						}
					})
					["catch"](function (err) {
						(_rejectReadiness(options, err) || Promise$1.resolve())["catch"](function () {});
						throw err;
					});
			});
		} else {
			promise = dbPromise.then(function (db) {
				if (!db.objectStoreNames.contains(options.storeName)) {
					return;
				}
				var newVersion = db.version + 1;
				_deferReadiness(options);
				var dbContext = dbContexts[options.name];
				var forages = dbContext.forages;
				db.close();
				for (var i = 0; i < forages.length; i++) {
					var forage = forages[i];
					forage._dbInfo.db = null;
					forage._dbInfo.version = newVersion;
				}
				var dropObjectPromise = new Promise$1(function (resolve, reject) {
					var req = idb.open(options.name, newVersion);
					req.onerror = function (err) {
						var db2 = req.result;
						db2.close();
						reject(err);
					};
					req.onupgradeneeded = function () {
						var db2 = req.result;
						db2.deleteObjectStore(options.storeName);
					};
					req.onsuccess = function () {
						var db2 = req.result;
						db2.close();
						resolve(db2);
					};
				});
				return dropObjectPromise
					.then(function (db2) {
						dbContext.db = db2;
						for (var j = 0; j < forages.length; j++) {
							var _forage2 = forages[j];
							_forage2._dbInfo.db = db2;
							_advanceReadiness(_forage2._dbInfo);
						}
					})
					["catch"](function (err) {
						(_rejectReadiness(options, err) || Promise$1.resolve())["catch"](function () {});
						throw err;
					});
			});
		}
	}
	executeCallback(promise, callback);
	return promise;
});
/** @line 1295 */
(function ke(e, n) {
	n = $.apply(this, arguments);
	var r = this.config();
	((e = (typeof e != "function" && e) || {}),
		e.name || ((e.name = e.name || r.name), (e.storeName = e.storeName || r.storeName)));
	var o = this,
		a;
	if (!e.name) a = d.reject("Invalid arguments");
	else {
		var t = e.name === r.name && o._dbInfo.db,
			i = t
				? d.resolve(o._dbInfo.db)
				: Q(e).then(function (f) {
						var u = x[e.name],
							s = u.forages;
						u.db = f;
						for (var c = 0; c < s.length; c++) s[c]._dbInfo.db = f;
						return f;
					});
		e.storeName
			? (a = i.then(function (f) {
					if (f.objectStoreNames.contains(e.storeName)) {
						var u = f.version + 1;
						O(e);
						var s = x[e.name],
							c = s.forages;
						f.close();
						for (var v = 0; v < c.length; v++) {
							var m = c[v];
							((m._dbInfo.db = null), (m._dbInfo.version = u));
						}
						var g = new d(function (b, N) {
							var R = L.open(e.name, u);
							((R.onerror = function (Y) {
								var re = R.result;
								(re.close(), N(Y));
							}),
								(R.onupgradeneeded = function () {
									var Y = R.result;
									Y.deleteObjectStore(e.storeName);
								}),
								(R.onsuccess = function () {
									var Y = R.result;
									(Y.close(), b(Y));
								}));
						});
						return g
							.then(function (b) {
								s.db = b;
								for (var N = 0; N < c.length; N++) {
									var R = c[N];
									((R._dbInfo.db = b), F(R._dbInfo));
								}
							})
							.catch(function (b) {
								throw ((M(e, b) || d.resolve()).catch(function () {}), b);
							});
					}
				}))
			: (a = i.then(function (f) {
					O(e);
					var u = x[e.name],
						s = u.forages;
					f.close();
					for (var c = 0; c < s.length; c++) {
						var v = s[c];
						v._dbInfo.db = null;
					}
					var m = new d(function (g, b) {
						var N = L.deleteDatabase(e.name);
						((N.onerror = function () {
							var R = N.result;
							(R && R.close(), b(N.error));
						}),
							(N.onblocked = function () {
								console.warn(
									'dropInstance blocked for database "' +
										e.name +
										'" until all open connections are closed',
								);
							}),
							(N.onsuccess = function () {
								var R = N.result;
								(R && R.close(), g(R));
							}));
					});
					return m
						.then(function (g) {
							u.db = g;
							for (var b = 0; b < s.length; b++) {
								var N = s[b];
								F(N._dbInfo);
							}
						})
						.catch(function (g) {
							throw ((M(e, g) || d.resolve()).catch(function () {}), g);
						});
				}));
	}
	return (h(a, n), a);
});
/** @line 1295 */
(function (e, t) {
	t = s.apply(this, arguments);
	var r,
		n = this.config();
	if (
		((e = ("function" != typeof e && e) || {}).name ||
			((e.name = e.name || n.name), (e.storeName = e.storeName || n.storeName)),
		e.name)
	) {
		var i =
			e.name === n.name && this._dbInfo.db
				? a.resolve(this._dbInfo.db)
				: _(e, !1).then(function (t) {
						var r = v[e.name],
							n = r.forages;
						r.db = t;
						for (var o = 0; o < n.length; o++) n[o]._dbInfo.db = t;
						return t;
					});
		r = e.storeName
			? i.then(function (t) {
					if (t.objectStoreNames.contains(e.storeName)) {
						var r = t.version + 1;
						b(e);
						var n = v[e.name],
							i = n.forages;
						t.close();
						for (var u = 0; u < i.length; u++) {
							var c = i[u];
							((c._dbInfo.db = null), (c._dbInfo.version = r));
						}
						return new a(function (t, n) {
							var i = o.open(e.name, r);
							((i.onerror = function (e) {
								(i.result.close(), n(e));
							}),
								(i.onupgradeneeded = function () {
									i.result.deleteObjectStore(e.storeName);
								}),
								(i.onsuccess = function () {
									var e = i.result;
									(e.close(), t(e));
								}));
						})
							.then(function (e) {
								n.db = e;
								for (var t = 0; t < i.length; t++) {
									var r = i[t];
									((r._dbInfo.db = e), m(r._dbInfo));
								}
							})
							.catch(function (t) {
								throw ((g(e, t) || a.resolve()).catch(function () {}), t);
							});
					}
				})
			: i.then(function (t) {
					b(e);
					var r = v[e.name],
						n = r.forages;
					t.close();
					for (var i = 0; i < n.length; i++) n[i]._dbInfo.db = null;
					return new a(function (t, r) {
						var n = o.deleteDatabase(e.name);
						((n.onerror = function () {
							var e = n.result;
							(e && e.close(), r(n.error));
						}),
							(n.onblocked = function () {
								console.warn(
									'dropInstance blocked for database "' +
										e.name +
										'" until all open connections are closed',
								);
							}),
							(n.onsuccess = function () {
								var e = n.result;
								(e && e.close(), t(e));
							}));
					})
						.then(function (e) {
							r.db = e;
							for (var t = 0; t < n.length; t++) m(n[t]._dbInfo);
						})
						.catch(function (t) {
							throw ((g(e, t) || a.resolve()).catch(function () {}), t);
						});
				});
	} else r = a.reject("Invalid arguments");
	return (u(r, t), r);
});
/** @line 1312 */
(function (db) {
	var dbContext = dbContexts[options.name];
	var forages = dbContext.forages;
	dbContext.db = db;
	for (var i = 0; i < forages.length; i++) {
		forages[i]._dbInfo.db = db;
	}
	return db;
});
/** @line 1312 */
(function (f) {
	var u = x[e.name],
		s = u.forages;
	u.db = f;
	for (var c = 0; c < s.length; c++) s[c]._dbInfo.db = f;
	return f;
});
/** @line 1323 */
(function (db) {
	_deferReadiness(options);
	var dbContext = dbContexts[options.name];
	var forages = dbContext.forages;
	db.close();
	for (var i = 0; i < forages.length; i++) {
		var forage = forages[i];
		forage._dbInfo.db = null;
	}
	var dropDBPromise = new Promise$1(function (resolve, reject) {
		var req = idb.deleteDatabase(options.name);
		req.onerror = function () {
			var db2 = req.result;
			if (db2) {
				db2.close();
			}
			reject(req.error);
		};
		req.onblocked = function () {
			console.warn(
				'dropInstance blocked for database "' +
					options.name +
					'" until all open connections are closed',
			);
		};
		req.onsuccess = function () {
			var db2 = req.result;
			if (db2) {
				db2.close();
			}
			resolve(db2);
		};
	});
	return dropDBPromise
		.then(function (db2) {
			dbContext.db = db2;
			for (var i2 = 0; i2 < forages.length; i2++) {
				var _forage = forages[i2];
				_advanceReadiness(_forage._dbInfo);
			}
		})
		["catch"](function (err) {
			(_rejectReadiness(options, err) || Promise$1.resolve())["catch"](function () {});
			throw err;
		});
});
/** @line 1323 */
(function (f) {
	O(e);
	var u = x[e.name],
		s = u.forages;
	f.close();
	for (var c = 0; c < s.length; c++) {
		var v = s[c];
		v._dbInfo.db = null;
	}
	var m = new d(function (g, b) {
		var N = L.deleteDatabase(e.name);
		((N.onerror = function () {
			var R = N.result;
			(R && R.close(), b(N.error));
		}),
			(N.onblocked = function () {
				console.warn(
					'dropInstance blocked for database "' +
						e.name +
						'" until all open connections are closed',
				);
			}),
			(N.onsuccess = function () {
				var R = N.result;
				(R && R.close(), g(R));
			}));
	});
	return m
		.then(function (g) {
			u.db = g;
			for (var b = 0; b < s.length; b++) {
				var N = s[b];
				F(N._dbInfo);
			}
		})
		.catch(function (g) {
			throw ((M(e, g) || d.resolve()).catch(function () {}), g);
		});
});
/** @line 1323 */
(function (t) {
	b(e);
	var r = v[e.name],
		n = r.forages;
	t.close();
	for (var i = 0; i < n.length; i++) n[i]._dbInfo.db = null;
	return new a(function (t, r) {
		var n = o.deleteDatabase(e.name);
		((n.onerror = function () {
			var e = n.result;
			(e && e.close(), r(n.error));
		}),
			(n.onblocked = function () {
				console.warn(
					'dropInstance blocked for database "' +
						e.name +
						'" until all open connections are closed',
				);
			}),
			(n.onsuccess = function () {
				var e = n.result;
				(e && e.close(), t(e));
			}));
	})
		.then(function (e) {
			r.db = e;
			for (var t = 0; t < n.length; t++) m(n[t]._dbInfo);
		})
		.catch(function (t) {
			throw ((g(e, t) || a.resolve()).catch(function () {}), t);
		});
});
/** @line 1335 */
(function (resolve, reject) {
	var req = idb.deleteDatabase(options.name);
	req.onerror = function () {
		var db2 = req.result;
		if (db2) {
			db2.close();
		}
		reject(req.error);
	};
	req.onblocked = function () {
		console.warn(
			'dropInstance blocked for database "' +
				options.name +
				'" until all open connections are closed',
		);
	};
	req.onsuccess = function () {
		var db2 = req.result;
		if (db2) {
			db2.close();
		}
		resolve(db2);
	};
});
/** @line 1335 */
(function (g, b) {
	var N = L.deleteDatabase(e.name);
	((N.onerror = function () {
		var R = N.result;
		(R && R.close(), b(N.error));
	}),
		(N.onblocked = function () {
			console.warn(
				'dropInstance blocked for database "' + e.name + '" until all open connections are closed',
			);
		}),
		(N.onsuccess = function () {
			var R = N.result;
			(R && R.close(), g(R));
		}));
});
/** @line 1361 */
(function (db2) {
	dbContext.db = db2;
	for (var i2 = 0; i2 < forages.length; i2++) {
		var _forage = forages[i2];
		_advanceReadiness(_forage._dbInfo);
	}
});
/** @line 1361 */
(function (e) {
	r.db = e;
	for (var t = 0; t < n.length; t++) m(n[t]._dbInfo);
});
/** @line 1373 */
(function (db) {
	if (!db.objectStoreNames.contains(options.storeName)) {
		return;
	}
	var newVersion = db.version + 1;
	_deferReadiness(options);
	var dbContext = dbContexts[options.name];
	var forages = dbContext.forages;
	db.close();
	for (var i = 0; i < forages.length; i++) {
		var forage = forages[i];
		forage._dbInfo.db = null;
		forage._dbInfo.version = newVersion;
	}
	var dropObjectPromise = new Promise$1(function (resolve, reject) {
		var req = idb.open(options.name, newVersion);
		req.onerror = function (err) {
			var db2 = req.result;
			db2.close();
			reject(err);
		};
		req.onupgradeneeded = function () {
			var db2 = req.result;
			db2.deleteObjectStore(options.storeName);
		};
		req.onsuccess = function () {
			var db2 = req.result;
			db2.close();
			resolve(db2);
		};
	});
	return dropObjectPromise
		.then(function (db2) {
			dbContext.db = db2;
			for (var j = 0; j < forages.length; j++) {
				var _forage2 = forages[j];
				_forage2._dbInfo.db = db2;
				_advanceReadiness(_forage2._dbInfo);
			}
		})
		["catch"](function (err) {
			(_rejectReadiness(options, err) || Promise$1.resolve())["catch"](function () {});
			throw err;
		});
});
/** @line 1373 */
(function (f) {
	if (f.objectStoreNames.contains(e.storeName)) {
		var u = f.version + 1;
		O(e);
		var s = x[e.name],
			c = s.forages;
		f.close();
		for (var v = 0; v < c.length; v++) {
			var m = c[v];
			((m._dbInfo.db = null), (m._dbInfo.version = u));
		}
		var g = new d(function (b, N) {
			var R = L.open(e.name, u);
			((R.onerror = function (Y) {
				var re = R.result;
				(re.close(), N(Y));
			}),
				(R.onupgradeneeded = function () {
					var Y = R.result;
					Y.deleteObjectStore(e.storeName);
				}),
				(R.onsuccess = function () {
					var Y = R.result;
					(Y.close(), b(Y));
				}));
		});
		return g
			.then(function (b) {
				s.db = b;
				for (var N = 0; N < c.length; N++) {
					var R = c[N];
					((R._dbInfo.db = b), F(R._dbInfo));
				}
			})
			.catch(function (b) {
				throw ((M(e, b) || d.resolve()).catch(function () {}), b);
			});
	}
});
/** @line 1373 */
(function (t) {
	if (t.objectStoreNames.contains(e.storeName)) {
		var r = t.version + 1;
		b(e);
		var n = v[e.name],
			i = n.forages;
		t.close();
		for (var u = 0; u < i.length; u++) {
			var c = i[u];
			((c._dbInfo.db = null), (c._dbInfo.version = r));
		}
		return new a(function (t, n) {
			var i = o.open(e.name, r);
			((i.onerror = function (e) {
				(i.result.close(), n(e));
			}),
				(i.onupgradeneeded = function () {
					i.result.deleteObjectStore(e.storeName);
				}),
				(i.onsuccess = function () {
					var e = i.result;
					(e.close(), t(e));
				}));
		})
			.then(function (e) {
				n.db = e;
				for (var t = 0; t < i.length; t++) {
					var r = i[t];
					((r._dbInfo.db = e), m(r._dbInfo));
				}
			})
			.catch(function (t) {
				throw ((g(e, t) || a.resolve()).catch(function () {}), t);
			});
	}
});
/** @line 1392 */
(function (resolve, reject) {
	var req = idb.open(options.name, newVersion);
	req.onerror = function (err) {
		var db2 = req.result;
		db2.close();
		reject(err);
	};
	req.onupgradeneeded = function () {
		var db2 = req.result;
		db2.deleteObjectStore(options.storeName);
	};
	req.onsuccess = function () {
		var db2 = req.result;
		db2.close();
		resolve(db2);
	};
});
/** @line 1392 */
(function (b, N) {
	var R = L.open(e.name, u);
	((R.onerror = function (Y) {
		var re = R.result;
		(re.close(), N(Y));
	}),
		(R.onupgradeneeded = function () {
			var Y = R.result;
			Y.deleteObjectStore(e.storeName);
		}),
		(R.onsuccess = function () {
			var Y = R.result;
			(Y.close(), b(Y));
		}));
});
/** @line 1392 */
(function (t, n) {
	var i = o.open(e.name, r);
	((i.onerror = function (e) {
		(i.result.close(), n(e));
	}),
		(i.onupgradeneeded = function () {
			i.result.deleteObjectStore(e.storeName);
		}),
		(i.onsuccess = function () {
			var e = i.result;
			(e.close(), t(e));
		}));
});
/** @line 1413 */
(function (db2) {
	dbContext.db = db2;
	for (var j = 0; j < forages.length; j++) {
		var _forage2 = forages[j];
		_forage2._dbInfo.db = db2;
		_advanceReadiness(_forage2._dbInfo);
	}
});
/** @line 1413 */
(function (b) {
	s.db = b;
	for (var N = 0; N < c.length; N++) {
		var R = c[N];
		((R._dbInfo.db = b), F(R._dbInfo));
	}
});
/** @line 1478 */
(function stringToBuffer(serializedString) {
	var bufferLength = serializedString.length * 0.75;
	var len = serializedString.length;
	var i;
	var p = 0;
	var encoded1, encoded2, encoded3, encoded4;
	if (serializedString[serializedString.length - 1] === "=") {
		bufferLength--;
		if (serializedString[serializedString.length - 2] === "=") {
			bufferLength--;
		}
	}
	var buffer = new ArrayBuffer(bufferLength);
	var bytes = new Uint8Array(buffer);
	for (i = 0; i < len; i += 4) {
		encoded1 = BASE_CHARS.indexOf(serializedString[i]);
		encoded2 = BASE_CHARS.indexOf(serializedString[i + 1]);
		encoded3 = BASE_CHARS.indexOf(serializedString[i + 2]);
		encoded4 = BASE_CHARS.indexOf(serializedString[i + 3]);
		bytes[p++] = (encoded1 << 2) | (encoded2 >> 4);
		bytes[p++] = ((encoded2 & 15) << 4) | (encoded3 >> 2);
		bytes[p++] = ((encoded3 & 3) << 6) | (encoded4 & 63);
	}
	return buffer;
});
/** @line 1478 */
(function Ce(e) {
	var n = e.length * 0.75,
		r = e.length,
		o,
		a = 0,
		t,
		i,
		f,
		u;
	e[e.length - 1] === "=" && (n--, e[e.length - 2] === "=" && n--);
	var s = new ArrayBuffer(n),
		c = new Uint8Array(s);
	for (o = 0; o < r; o += 4)
		((t = X.indexOf(e[o])),
			(i = X.indexOf(e[o + 1])),
			(f = X.indexOf(e[o + 2])),
			(u = X.indexOf(e[o + 3])),
			(c[a++] = (t << 2) | (i >> 4)),
			(c[a++] = ((i & 15) << 4) | (f >> 2)),
			(c[a++] = ((f & 3) << 6) | (u & 63)));
	return s;
});
/** @line 1478 */
(function H(e) {
	var t,
		r,
		n,
		o,
		i,
		a = 0.75 * e.length,
		u = e.length,
		c = 0;
	"=" === e[e.length - 1] && (a--, "=" === e[e.length - 2] && a--);
	var f = new ArrayBuffer(a),
		s = new Uint8Array(f);
	for (t = 0; t < u; t += 4)
		((r = R.indexOf(e[t])),
			(n = R.indexOf(e[t + 1])),
			(o = R.indexOf(e[t + 2])),
			(i = R.indexOf(e[t + 3])),
			(s[c++] = (r << 2) | (n >> 4)),
			(s[c++] = ((15 & n) << 4) | (o >> 2)),
			(s[c++] = ((3 & o) << 6) | (63 & i)));
	return f;
});
/** @line 1512 */
(function bufferToString(buffer) {
	var bytes = new Uint8Array(buffer);
	var base64String = "";
	var i;
	for (i = 0; i < bytes.length; i += 3) {
		base64String += BASE_CHARS[bytes[i] >> 2];
		base64String += BASE_CHARS[((bytes[i] & 3) << 4) | (bytes[i + 1] >> 4)];
		base64String += BASE_CHARS[((bytes[i + 1] & 15) << 2) | (bytes[i + 2] >> 6)];
		base64String += BASE_CHARS[bytes[i + 2] & 63];
	}
	if (bytes.length % 3 === 2) {
		base64String = base64String.substring(0, base64String.length - 1) + "=";
	} else if (bytes.length % 3 === 1) {
		base64String = base64String.substring(0, base64String.length - 2) + "==";
	}
	return base64String;
});
/** @line 1512 */
(function le(e) {
	var n = new Uint8Array(e),
		r = "",
		o;
	for (o = 0; o < n.length; o += 3)
		((r += X[n[o] >> 2]),
			(r += X[((n[o] & 3) << 4) | (n[o + 1] >> 4)]),
			(r += X[((n[o + 1] & 15) << 2) | (n[o + 2] >> 6)]),
			(r += X[n[o + 2] & 63]));
	return (
		n.length % 3 === 2
			? (r = r.substring(0, r.length - 1) + "=")
			: n.length % 3 === 1 && (r = r.substring(0, r.length - 2) + "=="),
		r
	);
});
/** @line 1512 */
(function Q(e) {
	var t,
		r = new Uint8Array(e),
		n = "";
	for (t = 0; t < r.length; t += 3)
		((n += R[r[t] >> 2]),
			(n += R[((3 & r[t]) << 4) | (r[t + 1] >> 4)]),
			(n += R[((15 & r[t + 1]) << 2) | (r[t + 2] >> 6)]),
			(n += R[63 & r[t + 2]]));
	return (
		r.length % 3 == 2
			? (n = n.substring(0, n.length - 1) + "=")
			: r.length % 3 == 1 && (n = n.substring(0, n.length - 2) + "=="),
		n
	);
});
/** @line 1538 */
(function serialize(value, callback) {
	var valueType = "";
	if (value) {
		valueType = toString$1.call(value);
	}
	if (
		value &&
		(valueType === "[object ArrayBuffer]" ||
			(value.buffer && toString$1.call(value.buffer) === "[object ArrayBuffer]"))
	) {
		var buffer;
		var marker = SERIALIZED_MARKER;
		if (value instanceof ArrayBuffer) {
			buffer = value;
			marker += TYPE_ARRAYBUFFER;
		} else {
			buffer = value.buffer;
			if (valueType === "[object Int8Array]") {
				marker += TYPE_INT8ARRAY;
			} else if (valueType === "[object Uint8Array]") {
				marker += TYPE_UINT8ARRAY;
			} else if (valueType === "[object Uint8ClampedArray]") {
				marker += TYPE_UINT8CLAMPEDARRAY;
			} else if (valueType === "[object Int16Array]") {
				marker += TYPE_INT16ARRAY;
			} else if (valueType === "[object Uint16Array]") {
				marker += TYPE_UINT16ARRAY;
			} else if (valueType === "[object Int32Array]") {
				marker += TYPE_INT32ARRAY;
			} else if (valueType === "[object Uint32Array]") {
				marker += TYPE_UINT32ARRAY;
			} else if (valueType === "[object Float32Array]") {
				marker += TYPE_FLOAT32ARRAY;
			} else if (valueType === "[object Float64Array]") {
				marker += TYPE_FLOAT64ARRAY;
			} else {
				callback(new Error("Failed to get type for BinaryArray"));
			}
		}
		callback(marker + bufferToString(buffer));
	} else if (valueType === "[object Blob]") {
		var fileReader = new FileReader();
		fileReader.onload = function () {
			var str = BLOB_TYPE_PREFIX + value.type + "~" + bufferToString(this.result);
			callback(SERIALIZED_MARKER + TYPE_BLOB + str);
		};
		fileReader.readAsArrayBuffer(value);
	} else {
		try {
			callback(JSON.stringify(value));
		} catch (e) {
			console.error("Couldn't convert value into a JSON string: ", value);
			callback(null, e);
		}
	}
});
/** @line 1538 */
(function tr(e, n) {
	var r = "";
	if (
		(e && (r = Be.call(e)),
		e &&
			(r === "[object ArrayBuffer]" || (e.buffer && Be.call(e.buffer) === "[object ArrayBuffer]")))
	) {
		var o,
			a = oe;
		(e instanceof ArrayBuffer
			? ((o = e), (a += se))
			: ((o = e.buffer),
				r === "[object Int8Array]"
					? (a += we)
					: r === "[object Uint8Array]"
						? (a += Ee)
						: r === "[object Uint8ClampedArray]"
							? (a += Se)
							: r === "[object Int16Array]"
								? (a += Ie)
								: r === "[object Uint16Array]"
									? (a += Ae)
									: r === "[object Int32Array]"
										? (a += Re)
										: r === "[object Uint32Array]"
											? (a += Ne)
											: r === "[object Float32Array]"
												? (a += De)
												: r === "[object Float64Array]"
													? (a += Te)
													: n(new Error("Failed to get type for BinaryArray"))),
			n(a + le(o)));
	} else if (r === "[object Blob]") {
		var t = new FileReader();
		((t.onload = function () {
			var i = nr + e.type + "~" + le(this.result);
			n(oe + ce + i);
		}),
			t.readAsArrayBuffer(e));
	} else
		try {
			n(JSON.stringify(e));
		} catch (i) {
			(console.error("Couldn't convert value into a JSON string: ", e), n(null, i));
		}
});
/** @line 1538 */
(function (e, t) {
	var r = "";
	if (
		(e && (r = K.call(e)),
		e &&
			("[object ArrayBuffer]" === r || (e.buffer && "[object ArrayBuffer]" === K.call(e.buffer))))
	) {
		var n,
			o = D;
		(e instanceof ArrayBuffer
			? ((n = e), (o += B))
			: ((n = e.buffer),
				"[object Int8Array]" === r
					? (o += C)
					: "[object Uint8Array]" === r
						? (o += T)
						: "[object Uint8ClampedArray]" === r
							? (o += F)
							: "[object Int16Array]" === r
								? (o += L)
								: "[object Uint16Array]" === r
									? (o += M)
									: "[object Int32Array]" === r
										? (o += P)
										: "[object Uint32Array]" === r
											? (o += z)
											: "[object Float32Array]" === r
												? (o += q)
												: "[object Float64Array]" === r
													? (o += U)
													: t(Error("Failed to get type for BinaryArray"))),
			t(o + Q(n)));
	} else if ("[object Blob]" === r) {
		var i = new FileReader();
		((i.onload = function () {
			t(D + k + ("~~local_forage_type~" + e.type) + "~" + Q(this.result));
		}),
			i.readAsArrayBuffer(e));
	} else
		try {
			t(JSON.stringify(e));
		} catch (r) {
			(console.error("Couldn't convert value into a JSON string: ", e), t(null, r));
		}
});
/** @line 1615 */
(function deserialize(value) {
	if (value.substring(0, SERIALIZED_MARKER_LENGTH) !== SERIALIZED_MARKER) {
		return JSON.parse(value);
	}
	var serializedString = value.substring(TYPE_SERIALIZED_MARKER_LENGTH);
	var type = value.substring(SERIALIZED_MARKER_LENGTH, TYPE_SERIALIZED_MARKER_LENGTH);
	var blobType;
	if (type === TYPE_BLOB && BLOB_TYPE_PREFIX_REGEX.test(serializedString)) {
		var matcher = serializedString.match(BLOB_TYPE_PREFIX_REGEX);
		blobType = matcher[1];
		serializedString = serializedString.substring(matcher[0].length);
	}
	var buffer = stringToBuffer(serializedString);
	switch (type) {
		case TYPE_ARRAYBUFFER:
			return buffer;
		case TYPE_BLOB:
			return createBlob([buffer], { type: blobType });
		case TYPE_INT8ARRAY:
			return new Int8Array(buffer);
		case TYPE_UINT8ARRAY:
			return new Uint8Array(buffer);
		case TYPE_UINT8CLAMPEDARRAY:
			return new Uint8ClampedArray(buffer);
		case TYPE_INT16ARRAY:
			return new Int16Array(buffer);
		case TYPE_UINT16ARRAY:
			return new Uint16Array(buffer);
		case TYPE_INT32ARRAY:
			return new Int32Array(buffer);
		case TYPE_UINT32ARRAY:
			return new Uint32Array(buffer);
		case TYPE_FLOAT32ARRAY:
			return new Float32Array(buffer);
		case TYPE_FLOAT64ARRAY:
			return new Float64Array(buffer);
		default:
			throw new Error("Unkown type: " + type);
	}
});
/** @line 1615 */
(function or(e) {
	if (e.substring(0, ue) !== oe) return JSON.parse(e);
	var n = e.substring(xe),
		r = e.substring(ue, xe),
		o;
	if (r === ce && _e.test(n)) {
		var a = n.match(_e);
		((o = a[1]), (n = n.substring(a[0].length)));
	}
	var t = Ce(n);
	switch (r) {
		case se:
			return t;
		case ce:
			return W([t], { type: o });
		case we:
			return new Int8Array(t);
		case Ee:
			return new Uint8Array(t);
		case Se:
			return new Uint8ClampedArray(t);
		case Ie:
			return new Int16Array(t);
		case Ae:
			return new Uint16Array(t);
		case Re:
			return new Int32Array(t);
		case Ne:
			return new Uint32Array(t);
		case De:
			return new Float32Array(t);
		case Te:
			return new Float64Array(t);
		default:
			throw new Error("Unkown type: " + r);
	}
});
/** @line 1615 */
(function (e) {
	if (e.substring(0, x) !== D) return JSON.parse(e);
	var t,
		r = e.substring(W),
		n = e.substring(x, W);
	if (n === k && A.test(r)) {
		var o = r.match(A);
		((t = o[1]), (r = r.substring(o[0].length)));
	}
	var a = H(r);
	switch (n) {
		case B:
			return a;
		case k:
			return i([a], { type: t });
		case C:
			return new Int8Array(a);
		case T:
			return new Uint8Array(a);
		case F:
			return new Uint8ClampedArray(a);
		case L:
			return new Int16Array(a);
		case M:
			return new Uint16Array(a);
		case P:
			return new Int32Array(a);
		case z:
			return new Uint32Array(a);
		case q:
			return new Float32Array(a);
		case U:
			return new Float64Array(a);
		default:
			throw Error("Unkown type: " + n);
	}
});
/** @line 1692 */
(function _initStorage$1(options) {
	var self2 = this;
	var dbInfo = {
		db: null,
	};
	if (options) {
		for (var i in options) {
			dbInfo[i] = typeof options[i] !== "string" ? options[i].toString() : options[i];
		}
	}
	var dbInfoPromise = new Promise$1(function (resolve, reject) {
		try {
			dbInfo.db = openDatabase(
				dbInfo.name,
				String(dbInfo.version),
				dbInfo.description,
				dbInfo.size,
			);
		} catch (e) {
			return reject(e);
		}
		dbInfo.db.transaction(function (t) {
			createDbTable(
				t,
				dbInfo,
				function () {
					self2._dbInfo = dbInfo;
					resolve();
				},
				function (t2, error) {
					reject(error);
				},
			);
		}, reject);
	});
	dbInfo.serializer = localforageSerializer;
	return dbInfoPromise;
});
/** @line 1692 */
(function ar(e) {
	var n = this,
		r = { db: null };
	if (e) for (var o in e) r[o] = typeof e[o] != "string" ? e[o].toString() : e[o];
	var a = new d(function (t, i) {
		try {
			r.db = openDatabase(r.name, String(r.version), r.description, r.size);
		} catch (f) {
			return i(f);
		}
		r.db.transaction(function (f) {
			Oe(
				f,
				r,
				function () {
					((n._dbInfo = r), t());
				},
				function (u, s) {
					i(s);
				},
			);
		}, i);
	});
	return ((r.serializer = de), a);
});
/** @line 1692 */
(function (e) {
	var t = this,
		r = { db: null };
	if (e) for (var n in e) r[n] = "string" != typeof e[n] ? e[n].toString() : e[n];
	var o = new a(function (e, n) {
		try {
			r.db = openDatabase(r.name, String(r.version), r.description, r.size);
		} catch (e) {
			return n(e);
		}
		r.db.transaction(function (o) {
			G(
				o,
				r,
				function () {
					((t._dbInfo = r), e());
				},
				function (e, t) {
					n(t);
				},
			);
		}, n);
	});
	return ((r.serializer = X), o);
});
/** @line 1704 */
(function (resolve, reject) {
	try {
		dbInfo.db = openDatabase(dbInfo.name, String(dbInfo.version), dbInfo.description, dbInfo.size);
	} catch (e) {
		return reject(e);
	}
	dbInfo.db.transaction(function (t) {
		createDbTable(
			t,
			dbInfo,
			function () {
				self2._dbInfo = dbInfo;
				resolve();
			},
			function (t2, error) {
				reject(error);
			},
		);
	}, reject);
});
/** @line 1704 */
(function (t, i) {
	try {
		r.db = openDatabase(r.name, String(r.version), r.description, r.size);
	} catch (f) {
		return i(f);
	}
	r.db.transaction(function (f) {
		Oe(
			f,
			r,
			function () {
				((n._dbInfo = r), t());
			},
			function (u, s) {
				i(s);
			},
		);
	}, i);
});
/** @line 1714 */
(function (t) {
	createDbTable(
		t,
		dbInfo,
		function () {
			self2._dbInfo = dbInfo;
			resolve();
		},
		function (t2, error) {
			reject(error);
		},
	);
});
/** @line 1714 */
(function (f) {
	Oe(
		f,
		r,
		function () {
			((n._dbInfo = r), t());
		},
		function (u, s) {
			i(s);
		},
	);
});
/** @line 1728 */
(function tryExecuteSql(t, dbInfo, sqlStatement, args, callback, errorCallback) {
	t.executeSql(
		sqlStatement,
		args,
		callback,
		function (t2, error) {
			if (error.code === error.SYNTAX_ERR) {
				t2.executeSql(
					"SELECT name FROM sqlite_master WHERE type='table' AND name = ?",
					[dbInfo.storeName],
					function (t3, results) {
						if (!results.rows.length) {
							createDbTable(
								t3,
								dbInfo,
								function () {
									t3.executeSql(sqlStatement, args, callback, errorCallback);
								},
								errorCallback,
							);
						} else {
							errorCallback(t3, error);
						}
					},
					errorCallback,
				);
			} else {
				errorCallback(t2, error);
			}
		},
		errorCallback,
	);
});
/** @line 1728 */
(function J(e, n, r, o, a, t) {
	e.executeSql(
		r,
		o,
		a,
		function (i, f) {
			f.code === f.SYNTAX_ERR
				? i.executeSql(
						"SELECT name FROM sqlite_master WHERE type='table' AND name = ?",
						[n.storeName],
						function (u, s) {
							s.rows.length
								? t(u, f)
								: Oe(
										u,
										n,
										function () {
											u.executeSql(r, o, a, t);
										},
										t,
									);
						},
						t,
					)
				: t(i, f);
		},
		t,
	);
});
/** @line 1729 */
(function (t2, error) {
	if (error.code === error.SYNTAX_ERR) {
		t2.executeSql(
			"SELECT name FROM sqlite_master WHERE type='table' AND name = ?",
			[dbInfo.storeName],
			function (t3, results) {
				if (!results.rows.length) {
					createDbTable(
						t3,
						dbInfo,
						function () {
							t3.executeSql(sqlStatement, args, callback, errorCallback);
						},
						errorCallback,
					);
				} else {
					errorCallback(t3, error);
				}
			},
			errorCallback,
		);
	} else {
		errorCallback(t2, error);
	}
});
/** @line 1729 */
(function (i, f) {
	f.code === f.SYNTAX_ERR
		? i.executeSql(
				"SELECT name FROM sqlite_master WHERE type='table' AND name = ?",
				[n.storeName],
				function (u, s) {
					s.rows.length
						? t(u, f)
						: Oe(
								u,
								n,
								function () {
									u.executeSql(r, o, a, t);
								},
								t,
							);
				},
				t,
			)
		: t(i, f);
});
/** @line 1731 */
(function (t3, results) {
	if (!results.rows.length) {
		createDbTable(
			t3,
			dbInfo,
			function () {
				t3.executeSql(sqlStatement, args, callback, errorCallback);
			},
			errorCallback,
		);
	} else {
		errorCallback(t3, error);
	}
});
/** @line 1731 */
(function (u, s) {
	s.rows.length
		? t(u, f)
		: Oe(
				u,
				n,
				function () {
					u.executeSql(r, o, a, t);
				},
				t,
			);
});
/** @line 1748 */
(function getItem$1(key2, callback) {
	var self2 = this;
	key2 = normalizeKey(key2);
	var promise = new Promise$1(function (resolve, reject) {
		self2
			.ready()
			.then(function () {
				var dbInfo = self2._dbInfo;
				dbInfo.db.transaction(function (t) {
					tryExecuteSql(
						t,
						dbInfo,
						"SELECT * FROM " + dbInfo.storeName + " WHERE key = ? LIMIT 1",
						[key2],
						function (t2, results) {
							var result = results.rows.length ? results.rows.item(0).value : null;
							if (result) {
								result = dbInfo.serializer.deserialize(result);
							}
							resolve(result);
						},
						function (t2, error) {
							reject(error);
						},
					);
				});
			})
			["catch"](reject);
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 1748 */
(function ir(e, n) {
	var r = this;
	e = D(e);
	var o = new d(function (a, t) {
		r.ready()
			.then(function () {
				var i = r._dbInfo;
				i.db.transaction(function (f) {
					J(
						f,
						i,
						"SELECT * FROM " + i.storeName + " WHERE key = ? LIMIT 1",
						[e],
						function (u, s) {
							var c = s.rows.length ? s.rows.item(0).value : null;
							(c && (c = i.serializer.deserialize(c)), a(c));
						},
						function (u, s) {
							t(s);
						},
					);
				});
			})
			.catch(t);
	});
	return (h(o, n), o);
});
/** @line 1753 */
(function (resolve, reject) {
	self2
		.ready()
		.then(function () {
			var dbInfo = self2._dbInfo;
			dbInfo.db.transaction(function (t) {
				tryExecuteSql(
					t,
					dbInfo,
					"SELECT * FROM " + dbInfo.storeName + " WHERE key = ? LIMIT 1",
					[key2],
					function (t2, results) {
						var result = results.rows.length ? results.rows.item(0).value : null;
						if (result) {
							result = dbInfo.serializer.deserialize(result);
						}
						resolve(result);
					},
					function (t2, error) {
						reject(error);
					},
				);
			});
		})
		["catch"](reject);
});
/** @line 1753 */
(function (a, t) {
	r.ready()
		.then(function () {
			var i = r._dbInfo;
			i.db.transaction(function (f) {
				J(
					f,
					i,
					"SELECT * FROM " + i.storeName + " WHERE key = ? LIMIT 1",
					[e],
					function (u, s) {
						var c = s.rows.length ? s.rows.item(0).value : null;
						(c && (c = i.serializer.deserialize(c)), a(c));
					},
					function (u, s) {
						t(s);
					},
				);
			});
		})
		.catch(t);
});
/** @line 1754 */
(function () {
	var dbInfo = self2._dbInfo;
	dbInfo.db.transaction(function (t) {
		tryExecuteSql(
			t,
			dbInfo,
			"SELECT * FROM " + dbInfo.storeName + " WHERE key = ? LIMIT 1",
			[key2],
			function (t2, results) {
				var result = results.rows.length ? results.rows.item(0).value : null;
				if (result) {
					result = dbInfo.serializer.deserialize(result);
				}
				resolve(result);
			},
			function (t2, error) {
				reject(error);
			},
		);
	});
});
/** @line 1754 */
(function () {
	var i = r._dbInfo;
	i.db.transaction(function (f) {
		J(
			f,
			i,
			"SELECT * FROM " + i.storeName + " WHERE key = ? LIMIT 1",
			[e],
			function (u, s) {
				var c = s.rows.length ? s.rows.item(0).value : null;
				(c && (c = i.serializer.deserialize(c)), a(c));
			},
			function (u, s) {
				t(s);
			},
		);
	});
});
/** @line 1756 */
(function (t) {
	tryExecuteSql(
		t,
		dbInfo,
		"SELECT * FROM " + dbInfo.storeName + " WHERE key = ? LIMIT 1",
		[key2],
		function (t2, results) {
			var result = results.rows.length ? results.rows.item(0).value : null;
			if (result) {
				result = dbInfo.serializer.deserialize(result);
			}
			resolve(result);
		},
		function (t2, error) {
			reject(error);
		},
	);
});
/** @line 1756 */
(function (f) {
	J(
		f,
		i,
		"SELECT * FROM " + i.storeName + " WHERE key = ? LIMIT 1",
		[e],
		function (u, s) {
			var c = s.rows.length ? s.rows.item(0).value : null;
			(c && (c = i.serializer.deserialize(c)), a(c));
		},
		function (u, s) {
			t(s);
		},
	);
});
/** @line 1757 */
(function (t2, results) {
	var result = results.rows.length ? results.rows.item(0).value : null;
	if (result) {
		result = dbInfo.serializer.deserialize(result);
	}
	resolve(result);
});
/** @line 1757 */
(function (u, s) {
	var c = s.rows.length ? s.rows.item(0).value : null;
	(c && (c = i.serializer.deserialize(c)), a(c));
});
/** @line 1778 */
(function iterate$1(iterator, callback) {
	var self2 = this;
	var promise = new Promise$1(function (resolve, reject) {
		self2
			.ready()
			.then(function () {
				var dbInfo = self2._dbInfo;
				dbInfo.db.transaction(function (t) {
					tryExecuteSql(
						t,
						dbInfo,
						"SELECT * FROM " + dbInfo.storeName,
						[],
						function (t2, results) {
							var rows = results.rows;
							var length2 = rows.length;
							for (var i = 0; i < length2; i++) {
								var item = rows.item(i);
								var result = item.value;
								if (result) {
									result = dbInfo.serializer.deserialize(result);
								}
								result = iterator(result, item.key, i + 1);
								if (result !== void 0) {
									resolve(result);
									return;
								}
							}
							resolve();
						},
						function (t2, error) {
							reject(error);
						},
					);
				});
			})
			["catch"](reject);
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 1778 */
(function fr(e, n) {
	var r = this,
		o = new d(function (a, t) {
			r.ready()
				.then(function () {
					var i = r._dbInfo;
					i.db.transaction(function (f) {
						J(
							f,
							i,
							"SELECT * FROM " + i.storeName,
							[],
							function (u, s) {
								for (var c = s.rows, v = c.length, m = 0; m < v; m++) {
									var g = c.item(m),
										b = g.value;
									if (
										(b && (b = i.serializer.deserialize(b)), (b = e(b, g.key, m + 1)), b !== void 0)
									) {
										a(b);
										return;
									}
								}
								a();
							},
							function (u, s) {
								t(s);
							},
						);
					});
				})
				.catch(t);
		});
	return (h(o, n), o);
});
/** @line 1778 */
(function (e, t) {
	var r = this,
		n = new a(function (t, n) {
			r.ready()
				.then(function () {
					var o = r._dbInfo;
					o.db.transaction(function (r) {
						J(
							r,
							o,
							"SELECT * FROM " + o.storeName,
							[],
							function (r, n) {
								for (var i = n.rows, a = i.length, u = 0; u < a; u++) {
									var c = i.item(u),
										f = c.value;
									if ((f && (f = o.serializer.deserialize(f)), void 0 !== (f = e(f, c.key, u + 1))))
										return void t(f);
								}
								t();
							},
							function (e, t) {
								n(t);
							},
						);
					});
				})
				.catch(n);
		});
	return (u(n, t), n);
});
/** @line 1781 */
(function (resolve, reject) {
	self2
		.ready()
		.then(function () {
			var dbInfo = self2._dbInfo;
			dbInfo.db.transaction(function (t) {
				tryExecuteSql(
					t,
					dbInfo,
					"SELECT * FROM " + dbInfo.storeName,
					[],
					function (t2, results) {
						var rows = results.rows;
						var length2 = rows.length;
						for (var i = 0; i < length2; i++) {
							var item = rows.item(i);
							var result = item.value;
							if (result) {
								result = dbInfo.serializer.deserialize(result);
							}
							result = iterator(result, item.key, i + 1);
							if (result !== void 0) {
								resolve(result);
								return;
							}
						}
						resolve();
					},
					function (t2, error) {
						reject(error);
					},
				);
			});
		})
		["catch"](reject);
});
/** @line 1781 */
(function (a, t) {
	r.ready()
		.then(function () {
			var i = r._dbInfo;
			i.db.transaction(function (f) {
				J(
					f,
					i,
					"SELECT * FROM " + i.storeName,
					[],
					function (u, s) {
						for (var c = s.rows, v = c.length, m = 0; m < v; m++) {
							var g = c.item(m),
								b = g.value;
							if (
								(b && (b = i.serializer.deserialize(b)), (b = e(b, g.key, m + 1)), b !== void 0)
							) {
								a(b);
								return;
							}
						}
						a();
					},
					function (u, s) {
						t(s);
					},
				);
			});
		})
		.catch(t);
});
/** @line 1781 */
(function (t, n) {
	r.ready()
		.then(function () {
			var o = r._dbInfo;
			o.db.transaction(function (r) {
				J(
					r,
					o,
					"SELECT * FROM " + o.storeName,
					[],
					function (r, n) {
						for (var i = n.rows, a = i.length, u = 0; u < a; u++) {
							var c = i.item(u),
								f = c.value;
							if ((f && (f = o.serializer.deserialize(f)), void 0 !== (f = e(f, c.key, u + 1))))
								return void t(f);
						}
						t();
					},
					function (e, t) {
						n(t);
					},
				);
			});
		})
		.catch(n);
});
/** @line 1782 */
(function () {
	var dbInfo = self2._dbInfo;
	dbInfo.db.transaction(function (t) {
		tryExecuteSql(
			t,
			dbInfo,
			"SELECT * FROM " + dbInfo.storeName,
			[],
			function (t2, results) {
				var rows = results.rows;
				var length2 = rows.length;
				for (var i = 0; i < length2; i++) {
					var item = rows.item(i);
					var result = item.value;
					if (result) {
						result = dbInfo.serializer.deserialize(result);
					}
					result = iterator(result, item.key, i + 1);
					if (result !== void 0) {
						resolve(result);
						return;
					}
				}
				resolve();
			},
			function (t2, error) {
				reject(error);
			},
		);
	});
});
/** @line 1782 */
(function () {
	var i = r._dbInfo;
	i.db.transaction(function (f) {
		J(
			f,
			i,
			"SELECT * FROM " + i.storeName,
			[],
			function (u, s) {
				for (var c = s.rows, v = c.length, m = 0; m < v; m++) {
					var g = c.item(m),
						b = g.value;
					if ((b && (b = i.serializer.deserialize(b)), (b = e(b, g.key, m + 1)), b !== void 0)) {
						a(b);
						return;
					}
				}
				a();
			},
			function (u, s) {
				t(s);
			},
		);
	});
});
/** @line 1782 */
(function () {
	var o = r._dbInfo;
	o.db.transaction(function (r) {
		J(
			r,
			o,
			"SELECT * FROM " + o.storeName,
			[],
			function (r, n) {
				for (var i = n.rows, a = i.length, u = 0; u < a; u++) {
					var c = i.item(u),
						f = c.value;
					if ((f && (f = o.serializer.deserialize(f)), void 0 !== (f = e(f, c.key, u + 1))))
						return void t(f);
				}
				t();
			},
			function (e, t) {
				n(t);
			},
		);
	});
});
/** @line 1785 */
(function (t) {
	tryExecuteSql(
		t,
		dbInfo,
		"SELECT * FROM " + dbInfo.storeName,
		[],
		function (t2, results) {
			var rows = results.rows;
			var length2 = rows.length;
			for (var i = 0; i < length2; i++) {
				var item = rows.item(i);
				var result = item.value;
				if (result) {
					result = dbInfo.serializer.deserialize(result);
				}
				result = iterator(result, item.key, i + 1);
				if (result !== void 0) {
					resolve(result);
					return;
				}
			}
			resolve();
		},
		function (t2, error) {
			reject(error);
		},
	);
});
/** @line 1785 */
(function (f) {
	J(
		f,
		i,
		"SELECT * FROM " + i.storeName,
		[],
		function (u, s) {
			for (var c = s.rows, v = c.length, m = 0; m < v; m++) {
				var g = c.item(m),
					b = g.value;
				if ((b && (b = i.serializer.deserialize(b)), (b = e(b, g.key, m + 1)), b !== void 0)) {
					a(b);
					return;
				}
			}
			a();
		},
		function (u, s) {
			t(s);
		},
	);
});
/** @line 1785 */
(function (r) {
	J(
		r,
		o,
		"SELECT * FROM " + o.storeName,
		[],
		function (r, n) {
			for (var i = n.rows, a = i.length, u = 0; u < a; u++) {
				var c = i.item(u),
					f = c.value;
				if ((f && (f = o.serializer.deserialize(f)), void 0 !== (f = e(f, c.key, u + 1))))
					return void t(f);
			}
			t();
		},
		function (e, t) {
			n(t);
		},
	);
});
/** @line 1786 */
(function (t2, results) {
	var rows = results.rows;
	var length2 = rows.length;
	for (var i = 0; i < length2; i++) {
		var item = rows.item(i);
		var result = item.value;
		if (result) {
			result = dbInfo.serializer.deserialize(result);
		}
		result = iterator(result, item.key, i + 1);
		if (result !== void 0) {
			resolve(result);
			return;
		}
	}
	resolve();
});
/** @line 1786 */
(function (u, s) {
	for (var c = s.rows, v = c.length, m = 0; m < v; m++) {
		var g = c.item(m),
			b = g.value;
		if ((b && (b = i.serializer.deserialize(b)), (b = e(b, g.key, m + 1)), b !== void 0)) {
			a(b);
			return;
		}
	}
	a();
});
/** @line 1786 */
(function (r, n) {
	for (var i = n.rows, a = i.length, u = 0; u < a; u++) {
		var c = i.item(u),
			f = c.value;
		if ((f && (f = o.serializer.deserialize(f)), void 0 !== (f = e(f, c.key, u + 1))))
			return void t(f);
	}
	t();
});
/** @line 1822 */
(function _setItem(key2, value, callback, retriesLeft) {
	var self2 = this;
	key2 = normalizeKey(key2);
	var promise = new Promise$1(function (resolve, reject) {
		self2
			.ready()
			.then(function () {
				if (value === void 0) {
					value = null;
				}
				var originalValue = value;
				var dbInfo = self2._dbInfo;
				dbInfo.serializer.serialize(value, function (value2, error) {
					if (error) {
						reject(error);
					} else {
						dbInfo.db.transaction(
							function (t) {
								tryExecuteSql(
									t,
									dbInfo,
									"INSERT OR REPLACE INTO " + dbInfo.storeName + " (key, value) VALUES (?, ?)",
									[key2, value2],
									function () {
										resolve(originalValue);
									},
									function (t2, error2) {
										reject(error2);
									},
								);
							},
							function (sqlError) {
								if (sqlError.code === sqlError.QUOTA_ERR) {
									if (retriesLeft > 0) {
										resolve(
											_setItem.apply(self2, [key2, originalValue, callback, retriesLeft - 1]),
										);
										return;
									}
									reject(sqlError);
								}
							},
						);
					}
				});
			})
			["catch"](reject);
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 1822 */
(function Le(e, n, r, o) {
	var a = this;
	e = D(e);
	var t = new d(function (i, f) {
		a.ready()
			.then(function () {
				n === void 0 && (n = null);
				var u = n,
					s = a._dbInfo;
				s.serializer.serialize(n, function (c, v) {
					v
						? f(v)
						: s.db.transaction(
								function (m) {
									J(
										m,
										s,
										"INSERT OR REPLACE INTO " + s.storeName + " (key, value) VALUES (?, ?)",
										[e, c],
										function () {
											i(u);
										},
										function (g, b) {
											f(b);
										},
									);
								},
								function (m) {
									if (m.code === m.QUOTA_ERR) {
										if (o > 0) {
											i(Le.apply(a, [e, u, r, o - 1]));
											return;
										}
										f(m);
									}
								},
							);
				});
			})
			.catch(f);
	});
	return (h(t, r), t);
});
/** @line 1822 */
(function V(e, t, r, n) {
	var o = this;
	e = f(e);
	var i = new a(function (i, a) {
		o.ready()
			.then(function () {
				void 0 === t && (t = null);
				var u = t,
					c = o._dbInfo;
				c.serializer.serialize(t, function (t, f) {
					f
						? a(f)
						: c.db.transaction(
								function (r) {
									J(
										r,
										c,
										"INSERT OR REPLACE INTO " + c.storeName + " (key, value) VALUES (?, ?)",
										[e, t],
										function () {
											i(u);
										},
										function (e, t) {
											a(t);
										},
									);
								},
								function (t) {
									if (t.code === t.QUOTA_ERR) {
										if (n > 0) return void i(V.apply(o, [e, u, r, n - 1]));
										a(t);
									}
								},
							);
				});
			})
			.catch(a);
	});
	return (u(i, r), i);
});
/** @line 1827 */
(function (resolve, reject) {
	self2
		.ready()
		.then(function () {
			if (value === void 0) {
				value = null;
			}
			var originalValue = value;
			var dbInfo = self2._dbInfo;
			dbInfo.serializer.serialize(value, function (value2, error) {
				if (error) {
					reject(error);
				} else {
					dbInfo.db.transaction(
						function (t) {
							tryExecuteSql(
								t,
								dbInfo,
								"INSERT OR REPLACE INTO " + dbInfo.storeName + " (key, value) VALUES (?, ?)",
								[key2, value2],
								function () {
									resolve(originalValue);
								},
								function (t2, error2) {
									reject(error2);
								},
							);
						},
						function (sqlError) {
							if (sqlError.code === sqlError.QUOTA_ERR) {
								if (retriesLeft > 0) {
									resolve(_setItem.apply(self2, [key2, originalValue, callback, retriesLeft - 1]));
									return;
								}
								reject(sqlError);
							}
						},
					);
				}
			});
		})
		["catch"](reject);
});
/** @line 1827 */
(function (i, f) {
	a.ready()
		.then(function () {
			n === void 0 && (n = null);
			var u = n,
				s = a._dbInfo;
			s.serializer.serialize(n, function (c, v) {
				v
					? f(v)
					: s.db.transaction(
							function (m) {
								J(
									m,
									s,
									"INSERT OR REPLACE INTO " + s.storeName + " (key, value) VALUES (?, ?)",
									[e, c],
									function () {
										i(u);
									},
									function (g, b) {
										f(b);
									},
								);
							},
							function (m) {
								if (m.code === m.QUOTA_ERR) {
									if (o > 0) {
										i(Le.apply(a, [e, u, r, o - 1]));
										return;
									}
									f(m);
								}
							},
						);
			});
		})
		.catch(f);
});
/** @line 1827 */
(function (i, a) {
	o.ready()
		.then(function () {
			void 0 === t && (t = null);
			var u = t,
				c = o._dbInfo;
			c.serializer.serialize(t, function (t, f) {
				f
					? a(f)
					: c.db.transaction(
							function (r) {
								J(
									r,
									c,
									"INSERT OR REPLACE INTO " + c.storeName + " (key, value) VALUES (?, ?)",
									[e, t],
									function () {
										i(u);
									},
									function (e, t) {
										a(t);
									},
								);
							},
							function (t) {
								if (t.code === t.QUOTA_ERR) {
									if (n > 0) return void i(V.apply(o, [e, u, r, n - 1]));
									a(t);
								}
							},
						);
			});
		})
		.catch(a);
});
/** @line 1828 */
(function () {
	if (value === void 0) {
		value = null;
	}
	var originalValue = value;
	var dbInfo = self2._dbInfo;
	dbInfo.serializer.serialize(value, function (value2, error) {
		if (error) {
			reject(error);
		} else {
			dbInfo.db.transaction(
				function (t) {
					tryExecuteSql(
						t,
						dbInfo,
						"INSERT OR REPLACE INTO " + dbInfo.storeName + " (key, value) VALUES (?, ?)",
						[key2, value2],
						function () {
							resolve(originalValue);
						},
						function (t2, error2) {
							reject(error2);
						},
					);
				},
				function (sqlError) {
					if (sqlError.code === sqlError.QUOTA_ERR) {
						if (retriesLeft > 0) {
							resolve(_setItem.apply(self2, [key2, originalValue, callback, retriesLeft - 1]));
							return;
						}
						reject(sqlError);
					}
				},
			);
		}
	});
});
/** @line 1828 */
(function () {
	n === void 0 && (n = null);
	var u = n,
		s = a._dbInfo;
	s.serializer.serialize(n, function (c, v) {
		v
			? f(v)
			: s.db.transaction(
					function (m) {
						J(
							m,
							s,
							"INSERT OR REPLACE INTO " + s.storeName + " (key, value) VALUES (?, ?)",
							[e, c],
							function () {
								i(u);
							},
							function (g, b) {
								f(b);
							},
						);
					},
					function (m) {
						if (m.code === m.QUOTA_ERR) {
							if (o > 0) {
								i(Le.apply(a, [e, u, r, o - 1]));
								return;
							}
							f(m);
						}
					},
				);
	});
});
/** @line 1828 */
(function () {
	void 0 === t && (t = null);
	var u = t,
		c = o._dbInfo;
	c.serializer.serialize(t, function (t, f) {
		f
			? a(f)
			: c.db.transaction(
					function (r) {
						J(
							r,
							c,
							"INSERT OR REPLACE INTO " + c.storeName + " (key, value) VALUES (?, ?)",
							[e, t],
							function () {
								i(u);
							},
							function (e, t) {
								a(t);
							},
						);
					},
					function (t) {
						if (t.code === t.QUOTA_ERR) {
							if (n > 0) return void i(V.apply(o, [e, u, r, n - 1]));
							a(t);
						}
					},
				);
	});
});
/** @line 1840 */
(function (value2, error) {
	if (error) {
		reject(error);
	} else {
		dbInfo.db.transaction(
			function (t) {
				tryExecuteSql(
					t,
					dbInfo,
					"INSERT OR REPLACE INTO " + dbInfo.storeName + " (key, value) VALUES (?, ?)",
					[key2, value2],
					function () {
						resolve(originalValue);
					},
					function (t2, error2) {
						reject(error2);
					},
				);
			},
			function (sqlError) {
				if (sqlError.code === sqlError.QUOTA_ERR) {
					if (retriesLeft > 0) {
						resolve(_setItem.apply(self2, [key2, originalValue, callback, retriesLeft - 1]));
						return;
					}
					reject(sqlError);
				}
			},
		);
	}
});
/** @line 1840 */
(function (c, v) {
	v
		? f(v)
		: s.db.transaction(
				function (m) {
					J(
						m,
						s,
						"INSERT OR REPLACE INTO " + s.storeName + " (key, value) VALUES (?, ?)",
						[e, c],
						function () {
							i(u);
						},
						function (g, b) {
							f(b);
						},
					);
				},
				function (m) {
					if (m.code === m.QUOTA_ERR) {
						if (o > 0) {
							i(Le.apply(a, [e, u, r, o - 1]));
							return;
						}
						f(m);
					}
				},
			);
});
/** @line 1840 */
(function (t, f) {
	f
		? a(f)
		: c.db.transaction(
				function (r) {
					J(
						r,
						c,
						"INSERT OR REPLACE INTO " + c.storeName + " (key, value) VALUES (?, ?)",
						[e, t],
						function () {
							i(u);
						},
						function (e, t) {
							a(t);
						},
					);
				},
				function (t) {
					if (t.code === t.QUOTA_ERR) {
						if (n > 0) return void i(V.apply(o, [e, u, r, n - 1]));
						a(t);
					}
				},
			);
});
/** @line 1844 */
(function (t) {
	tryExecuteSql(
		t,
		dbInfo,
		"INSERT OR REPLACE INTO " + dbInfo.storeName + " (key, value) VALUES (?, ?)",
		[key2, value2],
		function () {
			resolve(originalValue);
		},
		function (t2, error2) {
			reject(error2);
		},
	);
});
/** @line 1850 */
(function (sqlError) {
	if (sqlError.code === sqlError.QUOTA_ERR) {
		if (retriesLeft > 0) {
			resolve(_setItem.apply(self2, [key2, originalValue, callback, retriesLeft - 1]));
			return;
		}
		reject(sqlError);
	}
});
/** @line 1850 */
(function (t) {
	if (t.code === t.QUOTA_ERR) {
		if (n > 0) return void i(V.apply(o, [e, u, r, n - 1]));
		a(t);
	}
});
/** @line 1881 */
(function removeItem$1(key2, callback) {
	var self2 = this;
	key2 = normalizeKey(key2);
	var promise = new Promise$1(function (resolve, reject) {
		self2
			.ready()
			.then(function () {
				var dbInfo = self2._dbInfo;
				dbInfo.db.transaction(function (t) {
					tryExecuteSql(
						t,
						dbInfo,
						"DELETE FROM " + dbInfo.storeName + " WHERE key = ?",
						[key2],
						function () {
							resolve();
						},
						function (t2, error) {
							reject(error);
						},
					);
				});
			})
			["catch"](reject);
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 1881 */
(function sr(e, n) {
	var r = this;
	e = D(e);
	var o = new d(function (a, t) {
		r.ready()
			.then(function () {
				var i = r._dbInfo;
				i.db.transaction(function (f) {
					J(
						f,
						i,
						"DELETE FROM " + i.storeName + " WHERE key = ?",
						[e],
						function () {
							a();
						},
						function (u, s) {
							t(s);
						},
					);
				});
			})
			.catch(t);
	});
	return (h(o, n), o);
});
/** @line 1886 */
(function (resolve, reject) {
	self2
		.ready()
		.then(function () {
			var dbInfo = self2._dbInfo;
			dbInfo.db.transaction(function (t) {
				tryExecuteSql(
					t,
					dbInfo,
					"DELETE FROM " + dbInfo.storeName + " WHERE key = ?",
					[key2],
					function () {
						resolve();
					},
					function (t2, error) {
						reject(error);
					},
				);
			});
		})
		["catch"](reject);
});
/** @line 1886 */
(function (a, t) {
	r.ready()
		.then(function () {
			var i = r._dbInfo;
			i.db.transaction(function (f) {
				J(
					f,
					i,
					"DELETE FROM " + i.storeName + " WHERE key = ?",
					[e],
					function () {
						a();
					},
					function (u, s) {
						t(s);
					},
				);
			});
		})
		.catch(t);
});
/** @line 1887 */
(function () {
	var dbInfo = self2._dbInfo;
	dbInfo.db.transaction(function (t) {
		tryExecuteSql(
			t,
			dbInfo,
			"DELETE FROM " + dbInfo.storeName + " WHERE key = ?",
			[key2],
			function () {
				resolve();
			},
			function (t2, error) {
				reject(error);
			},
		);
	});
});
/** @line 1889 */
(function (t) {
	tryExecuteSql(
		t,
		dbInfo,
		"DELETE FROM " + dbInfo.storeName + " WHERE key = ?",
		[key2],
		function () {
			resolve();
		},
		function (t2, error) {
			reject(error);
		},
	);
});
/** @line 1905 */
(function clear$1(callback) {
	var self2 = this;
	var promise = new Promise$1(function (resolve, reject) {
		self2
			.ready()
			.then(function () {
				var dbInfo = self2._dbInfo;
				dbInfo.db.transaction(function (t) {
					tryExecuteSql(
						t,
						dbInfo,
						"DELETE FROM " + dbInfo.storeName,
						[],
						function () {
							resolve();
						},
						function (t2, error) {
							reject(error);
						},
					);
				});
			})
			["catch"](reject);
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 1905 */
(function cr(e) {
	var n = this,
		r = new d(function (o, a) {
			n.ready()
				.then(function () {
					var t = n._dbInfo;
					t.db.transaction(function (i) {
						J(
							i,
							t,
							"DELETE FROM " + t.storeName,
							[],
							function () {
								o();
							},
							function (f, u) {
								a(u);
							},
						);
					});
				})
				.catch(a);
		});
	return (h(r, e), r);
});
/** @line 1908 */
(function (resolve, reject) {
	self2
		.ready()
		.then(function () {
			var dbInfo = self2._dbInfo;
			dbInfo.db.transaction(function (t) {
				tryExecuteSql(
					t,
					dbInfo,
					"DELETE FROM " + dbInfo.storeName,
					[],
					function () {
						resolve();
					},
					function (t2, error) {
						reject(error);
					},
				);
			});
		})
		["catch"](reject);
});
/** @line 1908 */
(function (o, a) {
	n.ready()
		.then(function () {
			var t = n._dbInfo;
			t.db.transaction(function (i) {
				J(
					i,
					t,
					"DELETE FROM " + t.storeName,
					[],
					function () {
						o();
					},
					function (f, u) {
						a(u);
					},
				);
			});
		})
		.catch(a);
});
/** @line 1909 */
(function () {
	var dbInfo = self2._dbInfo;
	dbInfo.db.transaction(function (t) {
		tryExecuteSql(
			t,
			dbInfo,
			"DELETE FROM " + dbInfo.storeName,
			[],
			function () {
				resolve();
			},
			function (t2, error) {
				reject(error);
			},
		);
	});
});
/** @line 1911 */
(function (t) {
	tryExecuteSql(
		t,
		dbInfo,
		"DELETE FROM " + dbInfo.storeName,
		[],
		function () {
			resolve();
		},
		function (t2, error) {
			reject(error);
		},
	);
});
/** @line 1927 */
(function length$1(callback) {
	var self2 = this;
	var promise = new Promise$1(function (resolve, reject) {
		self2
			.ready()
			.then(function () {
				var dbInfo = self2._dbInfo;
				dbInfo.db.transaction(function (t) {
					tryExecuteSql(
						t,
						dbInfo,
						"SELECT COUNT(key) as c FROM " + dbInfo.storeName,
						[],
						function (t2, results) {
							var result = results.rows.item(0).c;
							resolve(result);
						},
						function (t2, error) {
							reject(error);
						},
					);
				});
			})
			["catch"](reject);
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 1927 */
(function lr(e) {
	var n = this,
		r = new d(function (o, a) {
			n.ready()
				.then(function () {
					var t = n._dbInfo;
					t.db.transaction(function (i) {
						J(
							i,
							t,
							"SELECT COUNT(key) as c FROM " + t.storeName,
							[],
							function (f, u) {
								var s = u.rows.item(0).c;
								o(s);
							},
							function (f, u) {
								a(u);
							},
						);
					});
				})
				.catch(a);
		});
	return (h(r, e), r);
});
/** @line 1927 */
(function (e) {
	var t = this,
		r = new a(function (e, r) {
			t.ready()
				.then(function () {
					var n = t._dbInfo;
					n.db.transaction(function (t) {
						J(
							t,
							n,
							"SELECT COUNT(key) as c FROM " + n.storeName,
							[],
							function (t, r) {
								e(r.rows.item(0).c);
							},
							function (e, t) {
								r(t);
							},
						);
					});
				})
				.catch(r);
		});
	return (u(r, e), r);
});
/** @line 1930 */
(function (resolve, reject) {
	self2
		.ready()
		.then(function () {
			var dbInfo = self2._dbInfo;
			dbInfo.db.transaction(function (t) {
				tryExecuteSql(
					t,
					dbInfo,
					"SELECT COUNT(key) as c FROM " + dbInfo.storeName,
					[],
					function (t2, results) {
						var result = results.rows.item(0).c;
						resolve(result);
					},
					function (t2, error) {
						reject(error);
					},
				);
			});
		})
		["catch"](reject);
});
/** @line 1930 */
(function (o, a) {
	n.ready()
		.then(function () {
			var t = n._dbInfo;
			t.db.transaction(function (i) {
				J(
					i,
					t,
					"SELECT COUNT(key) as c FROM " + t.storeName,
					[],
					function (f, u) {
						var s = u.rows.item(0).c;
						o(s);
					},
					function (f, u) {
						a(u);
					},
				);
			});
		})
		.catch(a);
});
/** @line 1930 */
(function (e, r) {
	t.ready()
		.then(function () {
			var n = t._dbInfo;
			n.db.transaction(function (t) {
				J(
					t,
					n,
					"SELECT COUNT(key) as c FROM " + n.storeName,
					[],
					function (t, r) {
						e(r.rows.item(0).c);
					},
					function (e, t) {
						r(t);
					},
				);
			});
		})
		.catch(r);
});
/** @line 1931 */
(function () {
	var dbInfo = self2._dbInfo;
	dbInfo.db.transaction(function (t) {
		tryExecuteSql(
			t,
			dbInfo,
			"SELECT COUNT(key) as c FROM " + dbInfo.storeName,
			[],
			function (t2, results) {
				var result = results.rows.item(0).c;
				resolve(result);
			},
			function (t2, error) {
				reject(error);
			},
		);
	});
});
/** @line 1931 */
(function () {
	var n = t._dbInfo;
	n.db.transaction(function (t) {
		J(
			t,
			n,
			"SELECT COUNT(key) as c FROM " + n.storeName,
			[],
			function (t, r) {
				e(r.rows.item(0).c);
			},
			function (e, t) {
				r(t);
			},
		);
	});
});
/** @line 1933 */
(function (t) {
	tryExecuteSql(
		t,
		dbInfo,
		"SELECT COUNT(key) as c FROM " + dbInfo.storeName,
		[],
		function (t2, results) {
			var result = results.rows.item(0).c;
			resolve(result);
		},
		function (t2, error) {
			reject(error);
		},
	);
});
/** @line 1933 */
(function (t) {
	J(
		t,
		n,
		"SELECT COUNT(key) as c FROM " + n.storeName,
		[],
		function (t, r) {
			e(r.rows.item(0).c);
		},
		function (e, t) {
			r(t);
		},
	);
});
/** @line 1956 */
(function key$1(n, callback) {
	var self2 = this;
	var promise = new Promise$1(function (resolve, reject) {
		self2
			.ready()
			.then(function () {
				var dbInfo = self2._dbInfo;
				dbInfo.db.transaction(function (t) {
					tryExecuteSql(
						t,
						dbInfo,
						"SELECT key FROM " + dbInfo.storeName + " WHERE id = ? LIMIT 1",
						[n + 1],
						function (t2, results) {
							var result = results.rows.length ? results.rows.item(0).key : null;
							resolve(result);
						},
						function (t2, error) {
							reject(error);
						},
					);
				});
			})
			["catch"](reject);
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 1956 */
(function dr(e, n) {
	var r = this,
		o = new d(function (a, t) {
			r.ready()
				.then(function () {
					var i = r._dbInfo;
					i.db.transaction(function (f) {
						J(
							f,
							i,
							"SELECT key FROM " + i.storeName + " WHERE id = ? LIMIT 1",
							[e + 1],
							function (u, s) {
								var c = s.rows.length ? s.rows.item(0).key : null;
								a(c);
							},
							function (u, s) {
								t(s);
							},
						);
					});
				})
				.catch(t);
		});
	return (h(o, n), o);
});
/** @line 1956 */
(function (e, t) {
	var r = this,
		n = new a(function (t, n) {
			r.ready()
				.then(function () {
					var o = r._dbInfo;
					o.db.transaction(function (r) {
						J(
							r,
							o,
							"SELECT key FROM " + o.storeName + " WHERE id = ? LIMIT 1",
							[e + 1],
							function (e, r) {
								t(r.rows.length ? r.rows.item(0).key : null);
							},
							function (e, t) {
								n(t);
							},
						);
					});
				})
				.catch(n);
		});
	return (u(n, t), n);
});
/** @line 1959 */
(function (resolve, reject) {
	self2
		.ready()
		.then(function () {
			var dbInfo = self2._dbInfo;
			dbInfo.db.transaction(function (t) {
				tryExecuteSql(
					t,
					dbInfo,
					"SELECT key FROM " + dbInfo.storeName + " WHERE id = ? LIMIT 1",
					[n + 1],
					function (t2, results) {
						var result = results.rows.length ? results.rows.item(0).key : null;
						resolve(result);
					},
					function (t2, error) {
						reject(error);
					},
				);
			});
		})
		["catch"](reject);
});
/** @line 1959 */
(function (a, t) {
	r.ready()
		.then(function () {
			var i = r._dbInfo;
			i.db.transaction(function (f) {
				J(
					f,
					i,
					"SELECT key FROM " + i.storeName + " WHERE id = ? LIMIT 1",
					[e + 1],
					function (u, s) {
						var c = s.rows.length ? s.rows.item(0).key : null;
						a(c);
					},
					function (u, s) {
						t(s);
					},
				);
			});
		})
		.catch(t);
});
/** @line 1959 */
(function (t, n) {
	r.ready()
		.then(function () {
			var o = r._dbInfo;
			o.db.transaction(function (r) {
				J(
					r,
					o,
					"SELECT key FROM " + o.storeName + " WHERE id = ? LIMIT 1",
					[e + 1],
					function (e, r) {
						t(r.rows.length ? r.rows.item(0).key : null);
					},
					function (e, t) {
						n(t);
					},
				);
			});
		})
		.catch(n);
});
/** @line 1960 */
(function () {
	var dbInfo = self2._dbInfo;
	dbInfo.db.transaction(function (t) {
		tryExecuteSql(
			t,
			dbInfo,
			"SELECT key FROM " + dbInfo.storeName + " WHERE id = ? LIMIT 1",
			[n + 1],
			function (t2, results) {
				var result = results.rows.length ? results.rows.item(0).key : null;
				resolve(result);
			},
			function (t2, error) {
				reject(error);
			},
		);
	});
});
/** @line 1960 */
(function () {
	var o = r._dbInfo;
	o.db.transaction(function (r) {
		J(
			r,
			o,
			"SELECT key FROM " + o.storeName + " WHERE id = ? LIMIT 1",
			[e + 1],
			function (e, r) {
				t(r.rows.length ? r.rows.item(0).key : null);
			},
			function (e, t) {
				n(t);
			},
		);
	});
});
/** @line 1962 */
(function (t) {
	tryExecuteSql(
		t,
		dbInfo,
		"SELECT key FROM " + dbInfo.storeName + " WHERE id = ? LIMIT 1",
		[n + 1],
		function (t2, results) {
			var result = results.rows.length ? results.rows.item(0).key : null;
			resolve(result);
		},
		function (t2, error) {
			reject(error);
		},
	);
});
/** @line 1962 */
(function (r) {
	J(
		r,
		o,
		"SELECT key FROM " + o.storeName + " WHERE id = ? LIMIT 1",
		[e + 1],
		function (e, r) {
			t(r.rows.length ? r.rows.item(0).key : null);
		},
		function (e, t) {
			n(t);
		},
	);
});
/** @line 1977 */
(function keys$1(callback) {
	var self2 = this;
	var promise = new Promise$1(function (resolve, reject) {
		self2
			.ready()
			.then(function () {
				var dbInfo = self2._dbInfo;
				dbInfo.db.transaction(function (t) {
					tryExecuteSql(
						t,
						dbInfo,
						"SELECT key FROM " + dbInfo.storeName,
						[],
						function (t2, results) {
							var keys2 = [];
							for (var i = 0; i < results.rows.length; i++) {
								keys2.push(results.rows.item(i).key);
							}
							resolve(keys2);
						},
						function (t2, error) {
							reject(error);
						},
					);
				});
			})
			["catch"](reject);
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 1977 */
(function vr(e) {
	var n = this,
		r = new d(function (o, a) {
			n.ready()
				.then(function () {
					var t = n._dbInfo;
					t.db.transaction(function (i) {
						J(
							i,
							t,
							"SELECT key FROM " + t.storeName,
							[],
							function (f, u) {
								for (var s = [], c = 0; c < u.rows.length; c++) s.push(u.rows.item(c).key);
								o(s);
							},
							function (f, u) {
								a(u);
							},
						);
					});
				})
				.catch(a);
		});
	return (h(r, e), r);
});
/** @line 1980 */
(function (resolve, reject) {
	self2
		.ready()
		.then(function () {
			var dbInfo = self2._dbInfo;
			dbInfo.db.transaction(function (t) {
				tryExecuteSql(
					t,
					dbInfo,
					"SELECT key FROM " + dbInfo.storeName,
					[],
					function (t2, results) {
						var keys2 = [];
						for (var i = 0; i < results.rows.length; i++) {
							keys2.push(results.rows.item(i).key);
						}
						resolve(keys2);
					},
					function (t2, error) {
						reject(error);
					},
				);
			});
		})
		["catch"](reject);
});
/** @line 1980 */
(function (o, a) {
	n.ready()
		.then(function () {
			var t = n._dbInfo;
			t.db.transaction(function (i) {
				J(
					i,
					t,
					"SELECT key FROM " + t.storeName,
					[],
					function (f, u) {
						for (var s = [], c = 0; c < u.rows.length; c++) s.push(u.rows.item(c).key);
						o(s);
					},
					function (f, u) {
						a(u);
					},
				);
			});
		})
		.catch(a);
});
/** @line 1981 */
(function () {
	var dbInfo = self2._dbInfo;
	dbInfo.db.transaction(function (t) {
		tryExecuteSql(
			t,
			dbInfo,
			"SELECT key FROM " + dbInfo.storeName,
			[],
			function (t2, results) {
				var keys2 = [];
				for (var i = 0; i < results.rows.length; i++) {
					keys2.push(results.rows.item(i).key);
				}
				resolve(keys2);
			},
			function (t2, error) {
				reject(error);
			},
		);
	});
});
/** @line 1981 */
(function () {
	var t = n._dbInfo;
	t.db.transaction(function (i) {
		J(
			i,
			t,
			"SELECT key FROM " + t.storeName,
			[],
			function (f, u) {
				for (var s = [], c = 0; c < u.rows.length; c++) s.push(u.rows.item(c).key);
				o(s);
			},
			function (f, u) {
				a(u);
			},
		);
	});
});
/** @line 1983 */
(function (t) {
	tryExecuteSql(
		t,
		dbInfo,
		"SELECT key FROM " + dbInfo.storeName,
		[],
		function (t2, results) {
			var keys2 = [];
			for (var i = 0; i < results.rows.length; i++) {
				keys2.push(results.rows.item(i).key);
			}
			resolve(keys2);
		},
		function (t2, error) {
			reject(error);
		},
	);
});
/** @line 1983 */
(function (i) {
	J(
		i,
		t,
		"SELECT key FROM " + t.storeName,
		[],
		function (f, u) {
			for (var s = [], c = 0; c < u.rows.length; c++) s.push(u.rows.item(c).key);
			o(s);
		},
		function (f, u) {
			a(u);
		},
	);
});
/** @line 1984 */
(function (t2, results) {
	var keys2 = [];
	for (var i = 0; i < results.rows.length; i++) {
		keys2.push(results.rows.item(i).key);
	}
	resolve(keys2);
});
/** @line 1984 */
(function (f, u) {
	for (var s = [], c = 0; c < u.rows.length; c++) s.push(u.rows.item(c).key);
	o(s);
});
/** @line 2005 */
(function getAllStoreNames(db) {
	return new Promise$1(function (resolve, reject) {
		db.transaction(
			function (t) {
				t.executeSql(
					"SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'",
					[],
					function (t2, results) {
						var storeNames = [];
						for (var i = 0; i < results.rows.length; i++) {
							storeNames.push(results.rows.item(i).name);
						}
						resolve({
							db,
							storeNames,
						});
					},
					function (t2, error) {
						reject(error);
					},
				);
			},
			function (sqlError) {
				reject(sqlError);
			},
		);
	});
});
/** @line 2005 */
(function hr(e) {
	return new d(function (n, r) {
		e.transaction(
			function (o) {
				o.executeSql(
					"SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'",
					[],
					function (a, t) {
						for (var i = [], f = 0; f < t.rows.length; f++) i.push(t.rows.item(f).name);
						n({ db: e, storeNames: i });
					},
					function (a, t) {
						r(t);
					},
				);
			},
			function (o) {
				r(o);
			},
		);
	});
});
/** @line 2006 */
(function (resolve, reject) {
	db.transaction(
		function (t) {
			t.executeSql(
				"SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'",
				[],
				function (t2, results) {
					var storeNames = [];
					for (var i = 0; i < results.rows.length; i++) {
						storeNames.push(results.rows.item(i).name);
					}
					resolve({
						db,
						storeNames,
					});
				},
				function (t2, error) {
					reject(error);
				},
			);
		},
		function (sqlError) {
			reject(sqlError);
		},
	);
});
/** @line 2006 */
(function (n, r) {
	e.transaction(
		function (o) {
			o.executeSql(
				"SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'",
				[],
				function (a, t) {
					for (var i = [], f = 0; f < t.rows.length; f++) i.push(t.rows.item(f).name);
					n({ db: e, storeNames: i });
				},
				function (a, t) {
					r(t);
				},
			);
		},
		function (o) {
			r(o);
		},
	);
});
/** @line 2007 */
(function (t) {
	t.executeSql(
		"SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'",
		[],
		function (t2, results) {
			var storeNames = [];
			for (var i = 0; i < results.rows.length; i++) {
				storeNames.push(results.rows.item(i).name);
			}
			resolve({
				db,
				storeNames,
			});
		},
		function (t2, error) {
			reject(error);
		},
	);
});
/** @line 2007 */
(function (o) {
	o.executeSql(
		"SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'",
		[],
		function (a, t) {
			for (var i = [], f = 0; f < t.rows.length; f++) i.push(t.rows.item(f).name);
			n({ db: e, storeNames: i });
		},
		function (a, t) {
			r(t);
		},
	);
});
/** @line 2008 */
(function (t2, results) {
	var storeNames = [];
	for (var i = 0; i < results.rows.length; i++) {
		storeNames.push(results.rows.item(i).name);
	}
	resolve({
		db,
		storeNames,
	});
});
/** @line 2008 */
(function (a, t) {
	for (var i = [], f = 0; f < t.rows.length; f++) i.push(t.rows.item(f).name);
	n({ db: e, storeNames: i });
});
/** @line 2028 */
(function dropInstance$1(options, callback) {
	callback = getCallback.apply(this, arguments);
	var currentConfig = this.config();
	options = (typeof options !== "function" && options) || {};
	if (!options.name) {
		options.name = options.name || currentConfig.name;
		options.storeName = options.storeName || currentConfig.storeName;
	}
	var self2 = this;
	var promise;
	if (!options.name) {
		promise = Promise$1.reject("Invalid arguments");
	} else {
		promise = new Promise$1(function (resolve) {
			var db;
			if (options.name === currentConfig.name) {
				db = self2._dbInfo.db;
			} else {
				db = openDatabase(options.name, "", "", 0);
			}
			if (!options.storeName) {
				resolve(getAllStoreNames(db));
			} else {
				resolve({
					db,
					storeNames: [options.storeName],
				});
			}
		}).then(function (operationInfo) {
			return new Promise$1(function (resolve, reject) {
				operationInfo.db.transaction(
					function (t) {
						function dropTable(storeName) {
							return new Promise$1(function (resolve2, reject2) {
								t.executeSql(
									"DROP TABLE IF EXISTS " + storeName,
									[],
									function () {
										resolve2();
									},
									function (t2, error) {
										reject2(error);
									},
								);
							});
						}
						var operations = [];
						for (var i = 0, len = operationInfo.storeNames.length; i < len; i++) {
							operations.push(dropTable(operationInfo.storeNames[i]));
						}
						Promise$1.all(operations)
							.then(function () {
								resolve();
							})
							["catch"](function (e) {
								reject(e);
							});
					},
					function (sqlError) {
						reject(sqlError);
					},
				);
			});
		});
	}
	executeCallback(promise, callback);
	return promise;
});
/** @line 2028 */
(function mr(e, n) {
	n = $.apply(this, arguments);
	var r = this.config();
	((e = (typeof e != "function" && e) || {}),
		e.name || ((e.name = e.name || r.name), (e.storeName = e.storeName || r.storeName)));
	var o = this,
		a;
	return (
		e.name
			? (a = new d(function (t) {
					var i;
					(e.name === r.name ? (i = o._dbInfo.db) : (i = openDatabase(e.name, "", "", 0)),
						e.storeName ? t({ db: i, storeNames: [e.storeName] }) : t(hr(i)));
				}).then(function (t) {
					return new d(function (i, f) {
						t.db.transaction(
							function (u) {
								function s(g) {
									return new d(function (b, N) {
										u.executeSql(
											"DROP TABLE IF EXISTS " + g,
											[],
											function () {
												b();
											},
											function (R, Y) {
												N(Y);
											},
										);
									});
								}
								for (var c = [], v = 0, m = t.storeNames.length; v < m; v++)
									c.push(s(t.storeNames[v]));
								d.all(c)
									.then(function () {
										i();
									})
									.catch(function (g) {
										f(g);
									});
							},
							function (u) {
								f(u);
							},
						);
					});
				}))
			: (a = d.reject("Invalid arguments")),
		h(a, n),
		a
	);
});
/** @line 2028 */
(function (e, t) {
	t = s.apply(this, arguments);
	var r,
		n = this.config();
	(e = ("function" != typeof e && e) || {}).name ||
		((e.name = e.name || n.name), (e.storeName = e.storeName || n.storeName));
	var o = this;
	return (
		u(
			(r = e.name
				? new a(function (t) {
						var r;
						((r = e.name === n.name ? o._dbInfo.db : openDatabase(e.name, "", "", 0)), e.storeName)
							? t({ db: r, storeNames: [e.storeName] })
							: t(
									new a(function (e, t) {
										r.transaction(
											function (n) {
												n.executeSql(
													"SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'",
													[],
													function (t, n) {
														for (var o = [], i = 0; i < n.rows.length; i++)
															o.push(n.rows.item(i).name);
														e({ db: r, storeNames: o });
													},
													function (e, r) {
														t(r);
													},
												);
											},
											function (e) {
												t(e);
											},
										);
									}),
								);
					}).then(function (e) {
						return new a(function (t, r) {
							e.db.transaction(
								function (n) {
									for (var o = [], i = 0, u = e.storeNames.length; i < u; i++)
										o.push(
											(function (e) {
												return new a(function (t, r) {
													n.executeSql(
														"DROP TABLE IF EXISTS " + e,
														[],
														function () {
															t();
														},
														function (e, t) {
															r(t);
														},
													);
												});
											})(e.storeNames[i]),
										);
									a.all(o)
										.then(function () {
											t();
										})
										.catch(function (e) {
											r(e);
										});
								},
								function (e) {
									r(e);
								},
							);
						});
					})
				: a.reject("Invalid arguments")),
			t,
		),
		r
	);
});
/** @line 2043 */
(function (resolve) {
	var db;
	if (options.name === currentConfig.name) {
		db = self2._dbInfo.db;
	} else {
		db = openDatabase(options.name, "", "", 0);
	}
	if (!options.storeName) {
		resolve(getAllStoreNames(db));
	} else {
		resolve({
			db,
			storeNames: [options.storeName],
		});
	}
});
/** @line 2043 */
(function (t) {
	var i;
	(e.name === r.name ? (i = o._dbInfo.db) : (i = openDatabase(e.name, "", "", 0)),
		e.storeName ? t({ db: i, storeNames: [e.storeName] }) : t(hr(i)));
});
/** @line 2043 */
(function (t) {
	var r;
	((r = e.name === n.name ? o._dbInfo.db : openDatabase(e.name, "", "", 0)), e.storeName)
		? t({ db: r, storeNames: [e.storeName] })
		: t(
				new a(function (e, t) {
					r.transaction(
						function (n) {
							n.executeSql(
								"SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'",
								[],
								function (t, n) {
									for (var o = [], i = 0; i < n.rows.length; i++) o.push(n.rows.item(i).name);
									e({ db: r, storeNames: o });
								},
								function (e, r) {
									t(r);
								},
							);
						},
						function (e) {
							t(e);
						},
					);
				}),
			);
});
/** @line 2061 */
(function (operationInfo) {
	return new Promise$1(function (resolve, reject) {
		operationInfo.db.transaction(
			function (t) {
				function dropTable(storeName) {
					return new Promise$1(function (resolve2, reject2) {
						t.executeSql(
							"DROP TABLE IF EXISTS " + storeName,
							[],
							function () {
								resolve2();
							},
							function (t2, error) {
								reject2(error);
							},
						);
					});
				}
				var operations = [];
				for (var i = 0, len = operationInfo.storeNames.length; i < len; i++) {
					operations.push(dropTable(operationInfo.storeNames[i]));
				}
				Promise$1.all(operations)
					.then(function () {
						resolve();
					})
					["catch"](function (e) {
						reject(e);
					});
			},
			function (sqlError) {
				reject(sqlError);
			},
		);
	});
});
/** @line 2061 */
(function (t) {
	return new d(function (i, f) {
		t.db.transaction(
			function (u) {
				function s(g) {
					return new d(function (b, N) {
						u.executeSql(
							"DROP TABLE IF EXISTS " + g,
							[],
							function () {
								b();
							},
							function (R, Y) {
								N(Y);
							},
						);
					});
				}
				for (var c = [], v = 0, m = t.storeNames.length; v < m; v++) c.push(s(t.storeNames[v]));
				d.all(c)
					.then(function () {
						i();
					})
					.catch(function (g) {
						f(g);
					});
			},
			function (u) {
				f(u);
			},
		);
	});
});
/** @line 2061 */
(function (e) {
	return new a(function (t, r) {
		e.db.transaction(
			function (n) {
				for (var o = [], i = 0, u = e.storeNames.length; i < u; i++)
					o.push(
						(function (e) {
							return new a(function (t, r) {
								n.executeSql(
									"DROP TABLE IF EXISTS " + e,
									[],
									function () {
										t();
									},
									function (e, t) {
										r(t);
									},
								);
							});
						})(e.storeNames[i]),
					);
				a.all(o)
					.then(function () {
						t();
					})
					.catch(function (e) {
						r(e);
					});
			},
			function (e) {
				r(e);
			},
		);
	});
});
/** @line 2062 */
(function (resolve, reject) {
	operationInfo.db.transaction(
		function (t) {
			function dropTable(storeName) {
				return new Promise$1(function (resolve2, reject2) {
					t.executeSql(
						"DROP TABLE IF EXISTS " + storeName,
						[],
						function () {
							resolve2();
						},
						function (t2, error) {
							reject2(error);
						},
					);
				});
			}
			var operations = [];
			for (var i = 0, len = operationInfo.storeNames.length; i < len; i++) {
				operations.push(dropTable(operationInfo.storeNames[i]));
			}
			Promise$1.all(operations)
				.then(function () {
					resolve();
				})
				["catch"](function (e) {
					reject(e);
				});
		},
		function (sqlError) {
			reject(sqlError);
		},
	);
});
/** @line 2062 */
(function (i, f) {
	t.db.transaction(
		function (u) {
			function s(g) {
				return new d(function (b, N) {
					u.executeSql(
						"DROP TABLE IF EXISTS " + g,
						[],
						function () {
							b();
						},
						function (R, Y) {
							N(Y);
						},
					);
				});
			}
			for (var c = [], v = 0, m = t.storeNames.length; v < m; v++) c.push(s(t.storeNames[v]));
			d.all(c)
				.then(function () {
					i();
				})
				.catch(function (g) {
					f(g);
				});
		},
		function (u) {
			f(u);
		},
	);
});
/** @line 2062 */
(function (t, r) {
	e.db.transaction(
		function (n) {
			for (var o = [], i = 0, u = e.storeNames.length; i < u; i++)
				o.push(
					(function (e) {
						return new a(function (t, r) {
							n.executeSql(
								"DROP TABLE IF EXISTS " + e,
								[],
								function () {
									t();
								},
								function (e, t) {
									r(t);
								},
							);
						});
					})(e.storeNames[i]),
				);
			a.all(o)
				.then(function () {
					t();
				})
				.catch(function (e) {
					r(e);
				});
		},
		function (e) {
			r(e);
		},
	);
});
/** @line 2063 */
(function (t) {
	function dropTable(storeName) {
		return new Promise$1(function (resolve2, reject2) {
			t.executeSql(
				"DROP TABLE IF EXISTS " + storeName,
				[],
				function () {
					resolve2();
				},
				function (t2, error) {
					reject2(error);
				},
			);
		});
	}
	var operations = [];
	for (var i = 0, len = operationInfo.storeNames.length; i < len; i++) {
		operations.push(dropTable(operationInfo.storeNames[i]));
	}
	Promise$1.all(operations)
		.then(function () {
			resolve();
		})
		["catch"](function (e) {
			reject(e);
		});
});
/** @line 2063 */
(function (u) {
	function s(g) {
		return new d(function (b, N) {
			u.executeSql(
				"DROP TABLE IF EXISTS " + g,
				[],
				function () {
					b();
				},
				function (R, Y) {
					N(Y);
				},
			);
		});
	}
	for (var c = [], v = 0, m = t.storeNames.length; v < m; v++) c.push(s(t.storeNames[v]));
	d.all(c)
		.then(function () {
			i();
		})
		.catch(function (g) {
			f(g);
		});
});
/** @line 2063 */
(function (n) {
	for (var o = [], i = 0, u = e.storeNames.length; i < u; i++)
		o.push(
			(function (e) {
				return new a(function (t, r) {
					n.executeSql(
						"DROP TABLE IF EXISTS " + e,
						[],
						function () {
							t();
						},
						function (e, t) {
							r(t);
						},
					);
				});
			})(e.storeNames[i]),
		);
	a.all(o)
		.then(function () {
			t();
		})
		.catch(function (e) {
			r(e);
		});
});
/** @line 2120 */
(function _getKeyPrefix(options, defaultConfig) {
	var keyPrefix = options.name + "/";
	if (options.storeName !== defaultConfig.storeName) {
		keyPrefix += options.storeName + "/";
	}
	return keyPrefix;
});
/** @line 2130 */
(function checkIfLocalStorageThrows() {
	var localStorageTestKey = "_localforage_support_test";
	try {
		localStorage.setItem(localStorageTestKey, true);
		localStorage.removeItem(localStorageTestKey);
		return false;
	} catch (e) {
		return true;
	}
});
/** @line 2130 */
(function gr() {
	var e = "_localforage_support_test";
	try {
		return (localStorage.setItem(e, !0), localStorage.removeItem(e), !1);
	} catch {
		return !0;
	}
});
/** @line 2152 */
(function _initStorage$2(options) {
	var self2 = this;
	var dbInfo = {};
	if (options) {
		for (var i in options) {
			dbInfo[i] = options[i];
		}
	}
	dbInfo.keyPrefix = _getKeyPrefix(options, self2._defaultConfig);
	if (!_isLocalStorageUsable()) {
		return Promise$1.reject();
	}
	self2._dbInfo = dbInfo;
	dbInfo.serializer = localforageSerializer;
	return Promise$1.resolve();
});
/** @line 2152 */
(function _r(e) {
	var n = this,
		r = {};
	if (e) for (var o in e) r[o] = e[o];
	return (
		(r.keyPrefix = Pe(e, n._defaultConfig)),
		br() ? ((n._dbInfo = r), (r.serializer = de), d.resolve()) : d.reject()
	);
});
/** @line 2152 */
(function (e) {
	var t = {};
	if (e) for (var r in e) t[r] = e[r];
	return ((t.keyPrefix = Z(e, this._defaultConfig)),
	!(function () {
		var e = "_localforage_support_test";
		try {
			return (localStorage.setItem(e, !0), localStorage.removeItem(e), !1);
		} catch (e) {
			return !0;
		}
	})() || localStorage.length > 0)
		? ((this._dbInfo = t), (t.serializer = X), a.resolve())
		: a.reject();
});
/** @line 2175 */
(function clear$2(callback) {
	var self2 = this;
	var promise = self2.ready().then(function () {
		var keyPrefix = self2._dbInfo.keyPrefix;
		for (var i = localStorage.length - 1; i >= 0; i--) {
			var key2 = localStorage.key(i);
			if (key2.indexOf(keyPrefix) === 0) {
				localStorage.removeItem(key2);
			}
		}
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 2175 */
(function wr(e) {
	var n = this,
		r = n.ready().then(function () {
			for (var o = n._dbInfo.keyPrefix, a = localStorage.length - 1; a >= 0; a--) {
				var t = localStorage.key(a);
				t.indexOf(o) === 0 && localStorage.removeItem(t);
			}
		});
	return (h(r, e), r);
});
/** @line 2175 */
(function (e) {
	var t = this,
		r = t.ready().then(function () {
			for (var e = t._dbInfo.keyPrefix, r = localStorage.length - 1; r >= 0; r--) {
				var n = localStorage.key(r);
				0 === n.indexOf(e) && localStorage.removeItem(n);
			}
		});
	return (u(r, e), r);
});
/** @line 2177 */
(function () {
	var keyPrefix = self2._dbInfo.keyPrefix;
	for (var i = localStorage.length - 1; i >= 0; i--) {
		var key2 = localStorage.key(i);
		if (key2.indexOf(keyPrefix) === 0) {
			localStorage.removeItem(key2);
		}
	}
});
/** @line 2177 */
(function () {
	for (var o = n._dbInfo.keyPrefix, a = localStorage.length - 1; a >= 0; a--) {
		var t = localStorage.key(a);
		t.indexOf(o) === 0 && localStorage.removeItem(t);
	}
});
/** @line 2177 */
(function () {
	for (var e = t._dbInfo.keyPrefix, r = localStorage.length - 1; r >= 0; r--) {
		var n = localStorage.key(r);
		0 === n.indexOf(e) && localStorage.removeItem(n);
	}
});
/** @line 2196 */
(function getItem$2(key2, callback) {
	var self2 = this;
	key2 = normalizeKey(key2);
	var promise = self2.ready().then(function () {
		var dbInfo = self2._dbInfo;
		var result = localStorage.getItem(dbInfo.keyPrefix + key2);
		if (result) {
			result = dbInfo.serializer.deserialize(result);
		}
		return result;
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 2196 */
(function Er(e, n) {
	var r = this;
	e = D(e);
	var o = r.ready().then(function () {
		var a = r._dbInfo,
			t = localStorage.getItem(a.keyPrefix + e);
		return (t && (t = a.serializer.deserialize(t)), t);
	});
	return (h(o, n), o);
});
/** @line 2201 */
(function () {
	var dbInfo = self2._dbInfo;
	var result = localStorage.getItem(dbInfo.keyPrefix + key2);
	if (result) {
		result = dbInfo.serializer.deserialize(result);
	}
	return result;
});
/** @line 2201 */
(function () {
	var a = r._dbInfo,
		t = localStorage.getItem(a.keyPrefix + e);
	return (t && (t = a.serializer.deserialize(t)), t);
});
/** @line 2221 */
(function iterate$2(iterator, callback) {
	var self2 = this;
	var promise = self2.ready().then(function () {
		var dbInfo = self2._dbInfo;
		var keyPrefix = dbInfo.keyPrefix;
		var keyPrefixLength = keyPrefix.length;
		var length2 = localStorage.length;
		var iterationNumber = 1;
		for (var i = 0; i < length2; i++) {
			var key2 = localStorage.key(i);
			if (key2.indexOf(keyPrefix) !== 0) {
				continue;
			}
			var value = localStorage.getItem(key2);
			if (value) {
				value = dbInfo.serializer.deserialize(value);
			}
			value = iterator(value, key2.substring(keyPrefixLength), iterationNumber++);
			if (value !== void 0) {
				return value;
			}
		}
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 2221 */
(function Sr(e, n) {
	var r = this,
		o = r.ready().then(function () {
			for (
				var a = r._dbInfo, t = a.keyPrefix, i = t.length, f = localStorage.length, u = 1, s = 0;
				s < f;
				s++
			) {
				var c = localStorage.key(s);
				if (c.indexOf(t) === 0) {
					var v = localStorage.getItem(c);
					if (
						(v && (v = a.serializer.deserialize(v)), (v = e(v, c.substring(i), u++)), v !== void 0)
					)
						return v;
				}
			}
		});
	return (h(o, n), o);
});
/** @line 2221 */
(function (e, t) {
	var r = this,
		n = r.ready().then(function () {
			for (
				var t = r._dbInfo, n = t.keyPrefix, o = n.length, i = localStorage.length, a = 1, u = 0;
				u < i;
				u++
			) {
				var c = localStorage.key(u);
				if (0 === c.indexOf(n)) {
					var f = localStorage.getItem(c);
					if ((f && (f = t.serializer.deserialize(f)), void 0 !== (f = e(f, c.substring(o), a++))))
						return f;
				}
			}
		});
	return (u(n, t), n);
});
/** @line 2224 */
(function () {
	var dbInfo = self2._dbInfo;
	var keyPrefix = dbInfo.keyPrefix;
	var keyPrefixLength = keyPrefix.length;
	var length2 = localStorage.length;
	var iterationNumber = 1;
	for (var i = 0; i < length2; i++) {
		var key2 = localStorage.key(i);
		if (key2.indexOf(keyPrefix) !== 0) {
			continue;
		}
		var value = localStorage.getItem(key2);
		if (value) {
			value = dbInfo.serializer.deserialize(value);
		}
		value = iterator(value, key2.substring(keyPrefixLength), iterationNumber++);
		if (value !== void 0) {
			return value;
		}
	}
});
/** @line 2224 */
(function () {
	for (
		var a = r._dbInfo, t = a.keyPrefix, i = t.length, f = localStorage.length, u = 1, s = 0;
		s < f;
		s++
	) {
		var c = localStorage.key(s);
		if (c.indexOf(t) === 0) {
			var v = localStorage.getItem(c);
			if ((v && (v = a.serializer.deserialize(v)), (v = e(v, c.substring(i), u++)), v !== void 0))
				return v;
		}
	}
});
/** @line 2224 */
(function () {
	for (
		var t = r._dbInfo, n = t.keyPrefix, o = n.length, i = localStorage.length, a = 1, u = 0;
		u < i;
		u++
	) {
		var c = localStorage.key(u);
		if (0 === c.indexOf(n)) {
			var f = localStorage.getItem(c);
			if ((f && (f = t.serializer.deserialize(f)), void 0 !== (f = e(f, c.substring(o), a++))))
				return f;
		}
	}
});
/** @line 2266 */
(function key$2(n, callback) {
	var self2 = this;
	var promise = self2.ready().then(function () {
		var dbInfo = self2._dbInfo;
		var result;
		try {
			result = localStorage.key(n);
		} catch (error) {
			result = null;
		}
		if (result) {
			result = result.substring(dbInfo.keyPrefix.length);
		}
		return result;
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 2266 */
(function Ir(e, n) {
	var r = this,
		o = r.ready().then(function () {
			var a = r._dbInfo,
				t;
			try {
				t = localStorage.key(e);
			} catch {
				t = null;
			}
			return (t && (t = t.substring(a.keyPrefix.length)), t);
		});
	return (h(o, n), o);
});
/** @line 2266 */
(function (e, t) {
	var r = this,
		n = r.ready().then(function () {
			var t,
				n = r._dbInfo;
			try {
				t = localStorage.key(e);
			} catch (e) {
				t = null;
			}
			return (t && (t = t.substring(n.keyPrefix.length)), t);
		});
	return (u(n, t), n);
});
/** @line 2268 */
(function () {
	var dbInfo = self2._dbInfo;
	var result;
	try {
		result = localStorage.key(n);
	} catch (error) {
		result = null;
	}
	if (result) {
		result = result.substring(dbInfo.keyPrefix.length);
	}
	return result;
});
/** @line 2268 */
(function () {
	var a = r._dbInfo,
		t;
	try {
		t = localStorage.key(e);
	} catch {
		t = null;
	}
	return (t && (t = t.substring(a.keyPrefix.length)), t);
});
/** @line 2268 */
(function () {
	var t,
		n = r._dbInfo;
	try {
		t = localStorage.key(e);
	} catch (e) {
		t = null;
	}
	return (t && (t = t.substring(n.keyPrefix.length)), t);
});
/** @line 2289 */
(function keys$2(callback) {
	var self2 = this;
	var promise = self2.ready().then(function () {
		var dbInfo = self2._dbInfo;
		var length2 = localStorage.length;
		var keys2 = [];
		for (var i = 0; i < length2; i++) {
			var itemKey = localStorage.key(i);
			if (itemKey.indexOf(dbInfo.keyPrefix) === 0) {
				keys2.push(itemKey.substring(dbInfo.keyPrefix.length));
			}
		}
		return keys2;
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 2289 */
(function Rr(e) {
	var n = this,
		r = n.ready().then(function () {
			for (var o = n._dbInfo, a = localStorage.length, t = [], i = 0; i < a; i++) {
				var f = localStorage.key(i);
				f.indexOf(o.keyPrefix) === 0 && t.push(f.substring(o.keyPrefix.length));
			}
			return t;
		});
	return (h(r, e), r);
});
/** @line 2289 */
(function (e) {
	var t = this,
		r = t.ready().then(function () {
			for (var e = t._dbInfo, r = localStorage.length, n = [], o = 0; o < r; o++) {
				var i = localStorage.key(o);
				0 === i.indexOf(e.keyPrefix) && n.push(i.substring(e.keyPrefix.length));
			}
			return n;
		});
	return (u(r, e), r);
});
/** @line 2291 */
(function () {
	var dbInfo = self2._dbInfo;
	var length2 = localStorage.length;
	var keys2 = [];
	for (var i = 0; i < length2; i++) {
		var itemKey = localStorage.key(i);
		if (itemKey.indexOf(dbInfo.keyPrefix) === 0) {
			keys2.push(itemKey.substring(dbInfo.keyPrefix.length));
		}
	}
	return keys2;
});
/** @line 2291 */
(function () {
	for (var o = n._dbInfo, a = localStorage.length, t = [], i = 0; i < a; i++) {
		var f = localStorage.key(i);
		f.indexOf(o.keyPrefix) === 0 && t.push(f.substring(o.keyPrefix.length));
	}
	return t;
});
/** @line 2291 */
(function () {
	for (var e = t._dbInfo, r = localStorage.length, n = [], o = 0; o < r; o++) {
		var i = localStorage.key(o);
		0 === i.indexOf(e.keyPrefix) && n.push(i.substring(e.keyPrefix.length));
	}
	return n;
});
/** @line 2311 */
(function length$2(callback) {
	var self2 = this;
	var promise = self2.keys().then(function (keys2) {
		return keys2.length;
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 2311 */
(function Ar(e) {
	var n = this,
		r = n.keys().then(function (o) {
			return o.length;
		});
	return (h(r, e), r);
});
/** @line 2322 */
(function removeItem$2(key2, callback) {
	var self2 = this;
	key2 = normalizeKey(key2);
	var promise = self2.ready().then(function () {
		var dbInfo = self2._dbInfo;
		localStorage.removeItem(dbInfo.keyPrefix + key2);
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 2322 */
(function Nr(e, n) {
	var r = this;
	e = D(e);
	var o = r.ready().then(function () {
		var a = r._dbInfo;
		localStorage.removeItem(a.keyPrefix + e);
	});
	return (h(o, n), o);
});
/** @line 2340 */
(function setItem$2(key2, value, callback) {
	var self2 = this;
	key2 = normalizeKey(key2);
	var promise = self2.ready().then(function () {
		if (value === void 0) {
			value = null;
		}
		var originalValue = value;
		return new Promise$1(function (resolve, reject) {
			var dbInfo = self2._dbInfo;
			dbInfo.serializer.serialize(value, function (value2, error) {
				if (error) {
					reject(error);
				} else {
					try {
						localStorage.setItem(dbInfo.keyPrefix + key2, value2);
						resolve(originalValue);
					} catch (e) {
						if (e.name === "QuotaExceededError" || e.name === "NS_ERROR_DOM_QUOTA_REACHED") {
							reject(e);
						}
						reject(e);
					}
				}
			});
		});
	});
	executeCallback(promise, callback);
	return promise;
});
/** @line 2340 */
(function Dr(e, n, r) {
	var o = this;
	e = D(e);
	var a = o.ready().then(function () {
		n === void 0 && (n = null);
		var t = n;
		return new d(function (i, f) {
			var u = o._dbInfo;
			u.serializer.serialize(n, function (s, c) {
				if (c) f(c);
				else
					try {
						(localStorage.setItem(u.keyPrefix + e, s), i(t));
					} catch (v) {
						((v.name === "QuotaExceededError" || v.name === "NS_ERROR_DOM_QUOTA_REACHED") && f(v),
							f(v));
					}
			});
		});
	});
	return (h(a, r), a);
});
/** @line 2340 */
(function (e, t, r) {
	var n = this;
	e = f(e);
	var o = n.ready().then(function () {
		void 0 === t && (t = null);
		var r = t;
		return new a(function (o, i) {
			var a = n._dbInfo;
			a.serializer.serialize(t, function (t, n) {
				if (n) i(n);
				else
					try {
						(localStorage.setItem(a.keyPrefix + e, t), o(r));
					} catch (e) {
						(("QuotaExceededError" === e.name || "NS_ERROR_DOM_QUOTA_REACHED" === e.name) && i(e),
							i(e));
					}
			});
		});
	});
	return (u(o, r), o);
});
/** @line 2345 */
(function () {
	if (value === void 0) {
		value = null;
	}
	var originalValue = value;
	return new Promise$1(function (resolve, reject) {
		var dbInfo = self2._dbInfo;
		dbInfo.serializer.serialize(value, function (value2, error) {
			if (error) {
				reject(error);
			} else {
				try {
					localStorage.setItem(dbInfo.keyPrefix + key2, value2);
					resolve(originalValue);
				} catch (e) {
					if (e.name === "QuotaExceededError" || e.name === "NS_ERROR_DOM_QUOTA_REACHED") {
						reject(e);
					}
					reject(e);
				}
			}
		});
	});
});
/** @line 2345 */
(function () {
	n === void 0 && (n = null);
	var t = n;
	return new d(function (i, f) {
		var u = o._dbInfo;
		u.serializer.serialize(n, function (s, c) {
			if (c) f(c);
			else
				try {
					(localStorage.setItem(u.keyPrefix + e, s), i(t));
				} catch (v) {
					((v.name === "QuotaExceededError" || v.name === "NS_ERROR_DOM_QUOTA_REACHED") && f(v),
						f(v));
				}
		});
	});
});
/** @line 2345 */
(function () {
	void 0 === t && (t = null);
	var r = t;
	return new a(function (o, i) {
		var a = n._dbInfo;
		a.serializer.serialize(t, function (t, n) {
			if (n) i(n);
			else
				try {
					(localStorage.setItem(a.keyPrefix + e, t), o(r));
				} catch (e) {
					(("QuotaExceededError" === e.name || "NS_ERROR_DOM_QUOTA_REACHED" === e.name) && i(e),
						i(e));
				}
		});
	});
});
/** @line 2355 */
(function (resolve, reject) {
	var dbInfo = self2._dbInfo;
	dbInfo.serializer.serialize(value, function (value2, error) {
		if (error) {
			reject(error);
		} else {
			try {
				localStorage.setItem(dbInfo.keyPrefix + key2, value2);
				resolve(originalValue);
			} catch (e) {
				if (e.name === "QuotaExceededError" || e.name === "NS_ERROR_DOM_QUOTA_REACHED") {
					reject(e);
				}
				reject(e);
			}
		}
	});
});
/** @line 2355 */
(function (i, f) {
	var u = o._dbInfo;
	u.serializer.serialize(n, function (s, c) {
		if (c) f(c);
		else
			try {
				(localStorage.setItem(u.keyPrefix + e, s), i(t));
			} catch (v) {
				((v.name === "QuotaExceededError" || v.name === "NS_ERROR_DOM_QUOTA_REACHED") && f(v),
					f(v));
			}
	});
});
/** @line 2355 */
(function (o, i) {
	var a = n._dbInfo;
	a.serializer.serialize(t, function (t, n) {
		if (n) i(n);
		else
			try {
				(localStorage.setItem(a.keyPrefix + e, t), o(r));
			} catch (e) {
				(("QuotaExceededError" === e.name || "NS_ERROR_DOM_QUOTA_REACHED" === e.name) && i(e),
					i(e));
			}
	});
});
/** @line 2357 */
(function (value2, error) {
	if (error) {
		reject(error);
	} else {
		try {
			localStorage.setItem(dbInfo.keyPrefix + key2, value2);
			resolve(originalValue);
		} catch (e) {
			if (e.name === "QuotaExceededError" || e.name === "NS_ERROR_DOM_QUOTA_REACHED") {
				reject(e);
			}
			reject(e);
		}
	}
});
/** @line 2357 */
(function (s, c) {
	if (c) f(c);
	else
		try {
			(localStorage.setItem(u.keyPrefix + e, s), i(t));
		} catch (v) {
			((v.name === "QuotaExceededError" || v.name === "NS_ERROR_DOM_QUOTA_REACHED") && f(v), f(v));
		}
});
/** @line 2357 */
(function (t, n) {
	if (n) i(n);
	else
		try {
			(localStorage.setItem(a.keyPrefix + e, t), o(r));
		} catch (e) {
			(("QuotaExceededError" === e.name || "NS_ERROR_DOM_QUOTA_REACHED" === e.name) && i(e), i(e));
		}
});
/** @line 2381 */
(function dropInstance$2(options, callback) {
	callback = getCallback.apply(this, arguments);
	options = (typeof options !== "function" && options) || {};
	if (!options.name) {
		var currentConfig = this.config();
		options.name = options.name || currentConfig.name;
		options.storeName = options.storeName || currentConfig.storeName;
	}
	var self2 = this;
	var promise;
	if (!options.name) {
		promise = Promise$1.reject("Invalid arguments");
	} else {
		promise = new Promise$1(function (resolve) {
			if (!options.storeName) {
				resolve(options.name + "/");
			} else {
				resolve(_getKeyPrefix(options, self2._defaultConfig));
			}
		}).then(function (keyPrefix) {
			for (var i = localStorage.length - 1; i >= 0; i--) {
				var key2 = localStorage.key(i);
				if (key2.indexOf(keyPrefix) === 0) {
					localStorage.removeItem(key2);
				}
			}
		});
	}
	executeCallback(promise, callback);
	return promise;
});
/** @line 2381 */
(function Tr(e, n) {
	if (((n = $.apply(this, arguments)), (e = (typeof e != "function" && e) || {}), !e.name)) {
		var r = this.config();
		((e.name = e.name || r.name), (e.storeName = e.storeName || r.storeName));
	}
	var o = this,
		a;
	return (
		e.name
			? (a = new d(function (t) {
					e.storeName ? t(Pe(e, o._defaultConfig)) : t(e.name + "/");
				}).then(function (t) {
					for (var i = localStorage.length - 1; i >= 0; i--) {
						var f = localStorage.key(i);
						f.indexOf(t) === 0 && localStorage.removeItem(f);
					}
				}))
			: (a = d.reject("Invalid arguments")),
		h(a, n),
		a
	);
});
/** @line 2381 */
(function (e, t) {
	if (((t = s.apply(this, arguments)), !(e = ("function" != typeof e && e) || {}).name)) {
		var r,
			n = this.config();
		((e.name = e.name || n.name), (e.storeName = e.storeName || n.storeName));
	}
	var o = this;
	return (
		u(
			(r = e.name
				? new a(function (t) {
						t(e.storeName ? Z(e, o._defaultConfig) : e.name + "/");
					}).then(function (e) {
						for (var t = localStorage.length - 1; t >= 0; t--) {
							var r = localStorage.key(t);
							0 === r.indexOf(e) && localStorage.removeItem(r);
						}
					})
				: a.reject("Invalid arguments")),
			t,
		),
		r
	);
});
/** @line 2402 */
(function (keyPrefix) {
	for (var i = localStorage.length - 1; i >= 0; i--) {
		var key2 = localStorage.key(i);
		if (key2.indexOf(keyPrefix) === 0) {
			localStorage.removeItem(key2);
		}
	}
});
/** @line 2402 */
(function (t) {
	for (var i = localStorage.length - 1; i >= 0; i--) {
		var f = localStorage.key(i);
		f.indexOf(t) === 0 && localStorage.removeItem(f);
	}
});
/** @line 2402 */
(function (e) {
	for (var t = localStorage.length - 1; t >= 0; t--) {
		var r = localStorage.key(t);
		0 === r.indexOf(e) && localStorage.removeItem(r);
	}
});
/** @line 2436 */
(function includes2(array, searchElement) {
	var len = array.length;
	var i = 0;
	while (i < len) {
		if (sameValue(array[i], searchElement)) {
			return true;
		}
		i++;
	}
	return false;
});
/** @line 2436 */
(function (n, r) {
	for (var o = n.length, a = 0; a < o;) {
		if (Br(n[a], r)) return !0;
		a++;
	}
	return !1;
});
/** @line 2436 */
(function (e, t) {
	for (var r, n = e.length, o = 0; o < n;) {
		if ((r = e[o]) === t || ("number" == typeof r && "number" == typeof t && isNaN(r) && isNaN(t)))
			return !0;
		o++;
	}
	return !1;
});
/** @line 2491 */
(function extend() {
	for (var i = 1; i < arguments.length; i++) {
		var arg = arguments[i];
		if (arg) {
			for (var _key in arg) {
				if (arg.hasOwnProperty(_key)) {
					if (isArray(arg[_key])) {
						arguments[0][_key] = arg[_key].slice();
					} else {
						arguments[0][_key] = arg[_key];
					}
				}
			}
		}
	}
	return arguments[0];
});
/** @line 2491 */
(function he() {
	for (var e = 1; e < arguments.length; e++) {
		var n = arguments[e];
		if (n)
			for (var r in n)
				n.hasOwnProperty(r) &&
					(Fe(n[r]) ? (arguments[0][r] = n[r].slice()) : (arguments[0][r] = n[r]));
	}
	return arguments[0];
});
/** @line 2512 */
(function LocalForage2(options) {
	_classCallCheck(this, LocalForage2);
	for (var driverTypeKey in DefaultDrivers) {
		if (DefaultDrivers.hasOwnProperty(driverTypeKey)) {
			var driver = DefaultDrivers[driverTypeKey];
			var driverName = driver._driver;
			this[driverTypeKey] = driverName;
			if (!DefinedDrivers[driverName]) {
				this.defineDriver(driver);
			}
		}
	}
	this._defaultConfig = extend({}, DefaultConfig);
	this._config = extend({}, this._defaultConfig, options);
	this._driverSet = null;
	this._initDriver = null;
	this._ready = false;
	this._dbInfo = null;
	this._wrapLibraryMethodsWithReady();
	this.setDriver(this._config.driver)["catch"](function () {});
});
/** @line 2512 */
(function e(n) {
	P(this, e);
	for (var r in q)
		if (q.hasOwnProperty(r)) {
			var o = q[r],
				a = o._driver;
			((this[r] = a), ee[a] || this.defineDriver(o));
		}
	((this._defaultConfig = he({}, Lr)),
		(this._config = he({}, this._defaultConfig, n)),
		(this._driverSet = null),
		(this._initDriver = null),
		(this._ready = !1),
		(this._dbInfo = null),
		this._wrapLibraryMethodsWithReady(),
		this.setDriver(this._config.driver).catch(function () {}));
});
/** @line 2512 */
(function e(t) {
	if (!(this instanceof e)) throw TypeError("Cannot call a class as a function");
	for (var r in eo)
		if (eo.hasOwnProperty(r)) {
			var n = eo[r],
				o = n._driver;
			((this[r] = o), er[o] || this.defineDriver(n));
		}
	((this._defaultConfig = ef({}, ec)),
		(this._config = ef({}, this._defaultConfig, t)),
		(this._driverSet = null),
		(this._initDriver = null),
		(this._ready = !1),
		(this._dbInfo = null),
		this._wrapLibraryMethodsWithReady(),
		this.setDriver(this._config.driver).catch(function () {}));
});
/** @line 2547 */
(function config(options) {
	if ((typeof options === "undefined" ? "undefined" : _typeof(options)) === "object") {
		if (this._ready) {
			return new Error("Can't call config() after localforage has been used.");
		}
		for (var i in options) {
			if (i === "storeName") {
				options[i] = options[i].replace(/\W/g, "_");
			}
			if (i === "version" && typeof options[i] !== "number") {
				return new Error("Database version must be a number.");
			}
			this._config[i] = options[i];
		}
		if ("driver" in options && options.driver) {
			return this.setDriver(this._config.driver);
		}
		return true;
	} else if (typeof options === "string") {
		return this._config[options];
	} else {
		return this._config;
	}
});
/** @line 2547 */
(function (r) {
	if ((typeof r > "u" ? "undefined" : I(r)) === "object") {
		if (this._ready) return new Error("Can't call config() after localforage has been used.");
		for (var o in r) {
			if (
				(o === "storeName" && (r[o] = r[o].replace(/\W/g, "_")),
				o === "version" && typeof r[o] != "number")
			)
				return new Error("Database version must be a number.");
			this._config[o] = r[o];
		}
		return "driver" in r && r.driver ? this.setDriver(this._config.driver) : !0;
	} else return typeof r == "string" ? this._config[r] : this._config;
});
/** @line 2547 */
(function (e) {
	if ((void 0 === e ? "undefined" : n(e)) === "object") {
		if (this._ready) return Error("Can't call config() after localforage has been used.");
		for (var t in e) {
			if (
				("storeName" === t && (e[t] = e[t].replace(/\W/g, "_")),
				"version" === t && "number" != typeof e[t])
			)
				return Error("Database version must be a number.");
			this._config[t] = e[t];
		}
		return !("driver" in e) || !e.driver || this.setDriver(this._config.driver);
	}
	return "string" == typeof e ? this._config[e] : this._config;
});
/** @line 2588 */
(function defineDriver(driverObject, callback, errorCallback) {
	var promise = new Promise$1(function (resolve, reject) {
		try {
			var driverName = driverObject._driver;
			var complianceError = new Error(
				"Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver",
			);
			if (!driverObject._driver) {
				reject(complianceError);
				return;
			}
			var driverMethods = LibraryMethods.concat("_initStorage");
			for (var i = 0, len = driverMethods.length; i < len; i++) {
				var driverMethodName = driverMethods[i];
				var isRequired = !includes(OptionalDriverMethods, driverMethodName);
				if (
					(isRequired || driverObject[driverMethodName]) &&
					typeof driverObject[driverMethodName] !== "function"
				) {
					reject(complianceError);
					return;
				}
			}
			var configureMissingMethods = function configureMissingMethods2() {
				var methodNotImplementedFactory = function methodNotImplementedFactory2(methodName) {
					return function () {
						var error = new Error(
							"Method " + methodName + " is not implemented by the current driver",
						);
						var promise2 = Promise$1.reject(error);
						executeCallback(promise2, arguments[arguments.length - 1]);
						return promise2;
					};
				};
				for (var _i = 0, _len = OptionalDriverMethods.length; _i < _len; _i++) {
					var optionalDriverMethod = OptionalDriverMethods[_i];
					if (!driverObject[optionalDriverMethod]) {
						driverObject[optionalDriverMethod] = methodNotImplementedFactory(optionalDriverMethod);
					}
				}
			};
			configureMissingMethods();
			var setDriverSupport = function setDriverSupport2(support) {
				if (DefinedDrivers[driverName]) {
					console.info("Redefining LocalForage driver: " + driverName);
				}
				DefinedDrivers[driverName] = driverObject;
				DriverSupport[driverName] = support;
				resolve();
			};
			if ("_support" in driverObject) {
				if (driverObject._support && typeof driverObject._support === "function") {
					driverObject._support().then(setDriverSupport, reject);
				} else {
					setDriverSupport(!!driverObject._support);
				}
			} else {
				setDriverSupport(true);
			}
		} catch (e) {
			reject(e);
		}
	});
	executeTwoCallbacks(promise, callback, errorCallback);
	return promise;
});
/** @line 2588 */
(function (r, o, a) {
	var t = new d(function (i, f) {
		try {
			var u = r._driver,
				s = new Error(
					"Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver",
				);
			if (!r._driver) {
				f(s);
				return;
			}
			for (var c = ve.concat("_initStorage"), v = 0, m = c.length; v < m; v++) {
				var g = c[v],
					b = !Cr(ae, g);
				if ((b || r[g]) && typeof r[g] != "function") {
					f(s);
					return;
				}
			}
			var N = function () {
				for (
					var re = function (Yr) {
							return function () {
								var zr = new Error("Method " + Yr + " is not implemented by the current driver"),
									Ue = d.reject(zr);
								return (h(Ue, arguments[arguments.length - 1]), Ue);
							};
						},
						me = 0,
						Ur = ae.length;
					me < Ur;
					me++
				) {
					var ye = ae[me];
					r[ye] || (r[ye] = re(ye));
				}
			};
			N();
			var R = function (re) {
				(ee[u] && console.info("Redefining LocalForage driver: " + u),
					(ee[u] = r),
					(Me[u] = re),
					i());
			};
			"_support" in r
				? r._support && typeof r._support == "function"
					? r._support().then(R, f)
					: R(!!r._support)
				: R(!0);
		} catch (Y) {
			f(Y);
		}
	});
	return (A(t, o, a), t);
});
/** @line 2588 */
(function (e, t, r) {
	var n = new a(function (t, r) {
		try {
			var n = e._driver,
				o = Error(
					"Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver",
				);
			if (!e._driver) return void r(o);
			for (var i = eu.concat("_initStorage"), c = 0, f = i.length; c < f; c++) {
				var s = i[c];
				if ((!ee(ea, s) || e[s]) && "function" != typeof e[s]) return void r(o);
			}
			for (var l = 0, d = ea.length; l < d; l++) {
				var v = ea[l];
				e[v] ||
					(e[v] = (function (e) {
						return function () {
							var t = Error("Method " + e + " is not implemented by the current driver"),
								r = a.reject(t);
							return (u(r, arguments[arguments.length - 1]), r);
						};
					})(v));
			}
			var h = function (r) {
				(er[n] && console.info("Redefining LocalForage driver: " + n),
					(er[n] = e),
					(en[n] = r),
					t());
			};
			"_support" in e
				? e._support && "function" == typeof e._support
					? e._support().then(h, r)
					: h(!!e._support)
				: h(!0);
		} catch (e) {
			r(e);
		}
	});
	return (c(n, t, r), n);
});
/** @line 2589 */
(function (resolve, reject) {
	try {
		var driverName = driverObject._driver;
		var complianceError = new Error(
			"Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver",
		);
		if (!driverObject._driver) {
			reject(complianceError);
			return;
		}
		var driverMethods = LibraryMethods.concat("_initStorage");
		for (var i = 0, len = driverMethods.length; i < len; i++) {
			var driverMethodName = driverMethods[i];
			var isRequired = !includes(OptionalDriverMethods, driverMethodName);
			if (
				(isRequired || driverObject[driverMethodName]) &&
				typeof driverObject[driverMethodName] !== "function"
			) {
				reject(complianceError);
				return;
			}
		}
		var configureMissingMethods = function configureMissingMethods2() {
			var methodNotImplementedFactory = function methodNotImplementedFactory2(methodName) {
				return function () {
					var error = new Error(
						"Method " + methodName + " is not implemented by the current driver",
					);
					var promise2 = Promise$1.reject(error);
					executeCallback(promise2, arguments[arguments.length - 1]);
					return promise2;
				};
			};
			for (var _i = 0, _len = OptionalDriverMethods.length; _i < _len; _i++) {
				var optionalDriverMethod = OptionalDriverMethods[_i];
				if (!driverObject[optionalDriverMethod]) {
					driverObject[optionalDriverMethod] = methodNotImplementedFactory(optionalDriverMethod);
				}
			}
		};
		configureMissingMethods();
		var setDriverSupport = function setDriverSupport2(support) {
			if (DefinedDrivers[driverName]) {
				console.info("Redefining LocalForage driver: " + driverName);
			}
			DefinedDrivers[driverName] = driverObject;
			DriverSupport[driverName] = support;
			resolve();
		};
		if ("_support" in driverObject) {
			if (driverObject._support && typeof driverObject._support === "function") {
				driverObject._support().then(setDriverSupport, reject);
			} else {
				setDriverSupport(!!driverObject._support);
			}
		} else {
			setDriverSupport(true);
		}
	} catch (e) {
		reject(e);
	}
});
/** @line 2589 */
(function (i, f) {
	try {
		var u = r._driver,
			s = new Error(
				"Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver",
			);
		if (!r._driver) {
			f(s);
			return;
		}
		for (var c = ve.concat("_initStorage"), v = 0, m = c.length; v < m; v++) {
			var g = c[v],
				b = !Cr(ae, g);
			if ((b || r[g]) && typeof r[g] != "function") {
				f(s);
				return;
			}
		}
		var N = function () {
			for (
				var re = function (Yr) {
						return function () {
							var zr = new Error("Method " + Yr + " is not implemented by the current driver"),
								Ue = d.reject(zr);
							return (h(Ue, arguments[arguments.length - 1]), Ue);
						};
					},
					me = 0,
					Ur = ae.length;
				me < Ur;
				me++
			) {
				var ye = ae[me];
				r[ye] || (r[ye] = re(ye));
			}
		};
		N();
		var R = function (re) {
			(ee[u] && console.info("Redefining LocalForage driver: " + u),
				(ee[u] = r),
				(Me[u] = re),
				i());
		};
		"_support" in r
			? r._support && typeof r._support == "function"
				? r._support().then(R, f)
				: R(!!r._support)
			: R(!0);
	} catch (Y) {
		f(Y);
	}
});
/** @line 2589 */
(function (t, r) {
	try {
		var n = e._driver,
			o = Error(
				"Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver",
			);
		if (!e._driver) return void r(o);
		for (var i = eu.concat("_initStorage"), c = 0, f = i.length; c < f; c++) {
			var s = i[c];
			if ((!ee(ea, s) || e[s]) && "function" != typeof e[s]) return void r(o);
		}
		for (var l = 0, d = ea.length; l < d; l++) {
			var v = ea[l];
			e[v] ||
				(e[v] = (function (e) {
					return function () {
						var t = Error("Method " + e + " is not implemented by the current driver"),
							r = a.reject(t);
						return (u(r, arguments[arguments.length - 1]), r);
					};
				})(v));
		}
		var h = function (r) {
			(er[n] && console.info("Redefining LocalForage driver: " + n), (er[n] = e), (en[n] = r), t());
		};
		"_support" in e
			? e._support && "function" == typeof e._support
				? e._support().then(h, r)
				: h(!!e._support)
			: h(!0);
	} catch (e) {
		r(e);
	}
});
/** @line 2614 */
(function configureMissingMethods2() {
	var methodNotImplementedFactory = function methodNotImplementedFactory2(methodName) {
		return function () {
			var error = new Error("Method " + methodName + " is not implemented by the current driver");
			var promise2 = Promise$1.reject(error);
			executeCallback(promise2, arguments[arguments.length - 1]);
			return promise2;
		};
	};
	for (var _i = 0, _len = OptionalDriverMethods.length; _i < _len; _i++) {
		var optionalDriverMethod = OptionalDriverMethods[_i];
		if (!driverObject[optionalDriverMethod]) {
			driverObject[optionalDriverMethod] = methodNotImplementedFactory(optionalDriverMethod);
		}
	}
});
/** @line 2614 */
(function () {
	for (
		var re = function (Yr) {
				return function () {
					var zr = new Error("Method " + Yr + " is not implemented by the current driver"),
						Ue = d.reject(zr);
					return (h(Ue, arguments[arguments.length - 1]), Ue);
				};
			},
			me = 0,
			Ur = ae.length;
		me < Ur;
		me++
	) {
		var ye = ae[me];
		r[ye] || (r[ye] = re(ye));
	}
});
/** @line 2614 */
(function (e) {
	return function () {
		var t = Error("Method " + e + " is not implemented by the current driver"),
			r = a.reject(t);
		return (u(r, arguments[arguments.length - 1]), r);
	};
});
/** @line 2615 */
(function methodNotImplementedFactory2(methodName) {
	return function () {
		var error = new Error("Method " + methodName + " is not implemented by the current driver");
		var promise2 = Promise$1.reject(error);
		executeCallback(promise2, arguments[arguments.length - 1]);
		return promise2;
	};
});
/** @line 2615 */
(function (Yr) {
	return function () {
		var zr = new Error("Method " + Yr + " is not implemented by the current driver"),
			Ue = d.reject(zr);
		return (h(Ue, arguments[arguments.length - 1]), Ue);
	};
});
/** @line 2616 */
(function () {
	var error = new Error("Method " + methodName + " is not implemented by the current driver");
	var promise2 = Promise$1.reject(error);
	executeCallback(promise2, arguments[arguments.length - 1]);
	return promise2;
});
/** @line 2616 */
(function () {
	var zr = new Error("Method " + Yr + " is not implemented by the current driver"),
		Ue = d.reject(zr);
	return (h(Ue, arguments[arguments.length - 1]), Ue);
});
/** @line 2616 */
(function () {
	var t = Error("Method " + e + " is not implemented by the current driver"),
		r = a.reject(t);
	return (u(r, arguments[arguments.length - 1]), r);
});
/** @line 2634 */
(function setDriverSupport2(support) {
	if (DefinedDrivers[driverName]) {
		console.info("Redefining LocalForage driver: " + driverName);
	}
	DefinedDrivers[driverName] = driverObject;
	DriverSupport[driverName] = support;
	resolve();
});
/** @line 2634 */
(function (re) {
	(ee[u] && console.info("Redefining LocalForage driver: " + u), (ee[u] = r), (Me[u] = re), i());
});
/** @line 2668 */
(function getDriver(driverName, callback, errorCallback) {
	var getDriverPromise = DefinedDrivers[driverName]
		? Promise$1.resolve(DefinedDrivers[driverName])
		: Promise$1.reject(new Error("Driver not found."));
	executeTwoCallbacks(getDriverPromise, callback, errorCallback);
	return getDriverPromise;
});
/** @line 2668 */
(function (r, o, a) {
	var t = ee[r] ? d.resolve(ee[r]) : d.reject(new Error("Driver not found."));
	return (A(t, o, a), t);
});
/** @line 2668 */
(function (e, t, r) {
	var n = er[e] ? a.resolve(er[e]) : a.reject(Error("Driver not found."));
	return (c(n, t, r), n);
});
/** @line 2681 */
(function ready(callback) {
	var self2 = this;
	var promise = self2._driverSet.then(function () {
		if (self2._ready === null) {
			self2._ready = self2._initDriver();
		}
		return self2._ready;
	});
	executeTwoCallbacks(promise, callback, callback);
	return promise;
});
/** @line 2681 */
(function (r) {
	var o = this,
		a = o._driverSet.then(function () {
			return (o._ready === null && (o._ready = o._initDriver()), o._ready);
		});
	return (A(a, r, r), a);
});
/** @line 2681 */
(function (e) {
	var t = this,
		r = t._driverSet.then(function () {
			return (null === t._ready && (t._ready = t._initDriver()), t._ready);
		});
	return (c(r, e, e), r);
});
/** @line 2696 */
(function setDriver(drivers, callback, errorCallback) {
	var self2 = this;
	if (!isArray(drivers)) {
		drivers = [drivers];
	}
	var supportedDrivers = this._getSupportedDrivers(drivers);
	function setDriverToConfig() {
		self2._config.driver = self2.driver();
	}
	function extendSelfWithDriver(driver) {
		self2._extend(driver);
		setDriverToConfig();
		self2._ready = self2._initStorage(self2._config);
		return self2._ready;
	}
	function initDriver(supportedDrivers2) {
		return function () {
			var currentDriverIndex = 0;
			function driverPromiseLoop() {
				while (currentDriverIndex < supportedDrivers2.length) {
					var driverName = supportedDrivers2[currentDriverIndex];
					currentDriverIndex++;
					self2._dbInfo = null;
					self2._ready = null;
					return self2.getDriver(driverName).then(extendSelfWithDriver)["catch"](driverPromiseLoop);
				}
				setDriverToConfig();
				var error = new Error("No available storage method found.");
				self2._driverSet = Promise$1.reject(error);
				return self2._driverSet;
			}
			return driverPromiseLoop();
		};
	}
	var oldDriverSetDone =
		this._driverSet !== null
			? this._driverSet["catch"](function () {
					return Promise$1.resolve();
				})
			: Promise$1.resolve();
	this._driverSet = oldDriverSetDone
		.then(function () {
			var driverName = supportedDrivers[0];
			self2._dbInfo = null;
			self2._ready = null;
			return self2.getDriver(driverName).then(function (driver) {
				self2._driver = driver._driver;
				setDriverToConfig();
				self2._wrapLibraryMethodsWithReady();
				self2._initDriver = initDriver(supportedDrivers);
			});
		})
		["catch"](function () {
			setDriverToConfig();
			var error = new Error("No available storage method found.");
			self2._driverSet = Promise$1.reject(error);
			return self2._driverSet;
		});
	executeTwoCallbacks(this._driverSet, callback, errorCallback);
	return this._driverSet;
});
/** @line 2696 */
(function (r, o, a) {
	var t = this;
	Fe(r) || (r = [r]);
	var i = this._getSupportedDrivers(r);
	function f() {
		t._config.driver = t.driver();
	}
	function u(v) {
		return (t._extend(v), f(), (t._ready = t._initStorage(t._config)), t._ready);
	}
	function s(v) {
		return function () {
			var m = 0;
			function g() {
				for (; m < v.length;) {
					var b = v[m];
					return (m++, (t._dbInfo = null), (t._ready = null), t.getDriver(b).then(u).catch(g));
				}
				f();
				var N = new Error("No available storage method found.");
				return ((t._driverSet = d.reject(N)), t._driverSet);
			}
			return g();
		};
	}
	var c =
		this._driverSet !== null
			? this._driverSet.catch(function () {
					return d.resolve();
				})
			: d.resolve();
	return (
		(this._driverSet = c
			.then(function () {
				var v = i[0];
				return (
					(t._dbInfo = null),
					(t._ready = null),
					t.getDriver(v).then(function (m) {
						((t._driver = m._driver),
							f(),
							t._wrapLibraryMethodsWithReady(),
							(t._initDriver = s(i)));
					})
				);
			})
			.catch(function () {
				f();
				var v = new Error("No available storage method found.");
				return ((t._driverSet = d.reject(v)), t._driverSet);
			})),
		A(this._driverSet, o, a),
		this._driverSet
	);
});
/** @line 2696 */
(function (e, t, r) {
	var n = this;
	et(e) || (e = [e]);
	var o = this._getSupportedDrivers(e);
	function i() {
		n._config.driver = n.driver();
	}
	function u(e) {
		return (n._extend(e), i(), (n._ready = n._initStorage(n._config)), n._ready);
	}
	var f =
		null !== this._driverSet
			? this._driverSet.catch(function () {
					return a.resolve();
				})
			: a.resolve();
	return (
		(this._driverSet = f
			.then(function () {
				var e = o[0];
				return (
					(n._dbInfo = null),
					(n._ready = null),
					n.getDriver(e).then(function (e) {
						((n._driver = e._driver),
							i(),
							n._wrapLibraryMethodsWithReady(),
							(n._initDriver = function () {
								var e = 0;
								return (function t() {
									for (; e < o.length;) {
										var r = o[e];
										return (
											e++, (n._dbInfo = null), (n._ready = null), n.getDriver(r).then(u).catch(t)
										);
									}
									i();
									var c = Error("No available storage method found.");
									return ((n._driverSet = a.reject(c)), n._driverSet);
								})();
							}));
					})
				);
			})
			.catch(function () {
				i();
				var e = Error("No available storage method found.");
				return ((n._driverSet = a.reject(e)), n._driverSet);
			})),
		c(this._driverSet, t, r),
		this._driverSet
	);
});
/** @line 2696 */
(function t() {
	for (; e < o.length;) {
		var r = o[e];
		return (e++, (n._dbInfo = null), (n._ready = null), n.getDriver(r).then(u).catch(t));
	}
	i();
	var c = Error("No available storage method found.");
	return ((n._driverSet = a.reject(c)), n._driverSet);
});
/** @line 2717 */
(function initDriver(supportedDrivers2) {
	return function () {
		var currentDriverIndex = 0;
		function driverPromiseLoop() {
			while (currentDriverIndex < supportedDrivers2.length) {
				var driverName = supportedDrivers2[currentDriverIndex];
				currentDriverIndex++;
				self2._dbInfo = null;
				self2._ready = null;
				return self2.getDriver(driverName).then(extendSelfWithDriver)["catch"](driverPromiseLoop);
			}
			setDriverToConfig();
			var error = new Error("No available storage method found.");
			self2._driverSet = Promise$1.reject(error);
			return self2._driverSet;
		}
		return driverPromiseLoop();
	};
});
/** @line 2717 */
(function s(v) {
	return function () {
		var m = 0;
		function g() {
			for (; m < v.length;) {
				var b = v[m];
				return (m++, (t._dbInfo = null), (t._ready = null), t.getDriver(b).then(u).catch(g));
			}
			f();
			var N = new Error("No available storage method found.");
			return ((t._driverSet = d.reject(N)), t._driverSet);
		}
		return g();
	};
});
/** @line 2718 */
(function () {
	var currentDriverIndex = 0;
	function driverPromiseLoop() {
		while (currentDriverIndex < supportedDrivers2.length) {
			var driverName = supportedDrivers2[currentDriverIndex];
			currentDriverIndex++;
			self2._dbInfo = null;
			self2._ready = null;
			return self2.getDriver(driverName).then(extendSelfWithDriver)["catch"](driverPromiseLoop);
		}
		setDriverToConfig();
		var error = new Error("No available storage method found.");
		self2._driverSet = Promise$1.reject(error);
		return self2._driverSet;
	}
	return driverPromiseLoop();
});
/** @line 2718 */
(function () {
	var m = 0;
	function g() {
		for (; m < v.length;) {
			var b = v[m];
			return (m++, (t._dbInfo = null), (t._ready = null), t.getDriver(b).then(u).catch(g));
		}
		f();
		var N = new Error("No available storage method found.");
		return ((t._driverSet = d.reject(N)), t._driverSet);
	}
	return g();
});
/** @line 2718 */
(function () {
	var e = 0;
	return (function t() {
		for (; e < o.length;) {
			var r = o[e];
			return (e++, (n._dbInfo = null), (n._ready = null), n.getDriver(r).then(u).catch(t));
		}
		i();
		var c = Error("No available storage method found.");
		return ((n._driverSet = a.reject(c)), n._driverSet);
	})();
});
/** @line 2721 */
(function driverPromiseLoop() {
	while (currentDriverIndex < supportedDrivers2.length) {
		var driverName = supportedDrivers2[currentDriverIndex];
		currentDriverIndex++;
		self2._dbInfo = null;
		self2._ready = null;
		return self2.getDriver(driverName).then(extendSelfWithDriver)["catch"](driverPromiseLoop);
	}
	setDriverToConfig();
	var error = new Error("No available storage method found.");
	self2._driverSet = Promise$1.reject(error);
	return self2._driverSet;
});
/** @line 2721 */
(function g() {
	for (; m < v.length;) {
		var b = v[m];
		return (m++, (t._dbInfo = null), (t._ready = null), t.getDriver(b).then(u).catch(g));
	}
	f();
	var N = new Error("No available storage method found.");
	return ((t._driverSet = d.reject(N)), t._driverSet);
});
/** @line 2749 */
(function () {
	var driverName = supportedDrivers[0];
	self2._dbInfo = null;
	self2._ready = null;
	return self2.getDriver(driverName).then(function (driver) {
		self2._driver = driver._driver;
		setDriverToConfig();
		self2._wrapLibraryMethodsWithReady();
		self2._initDriver = initDriver(supportedDrivers);
	});
});
/** @line 2749 */
(function () {
	var v = i[0];
	return (
		(t._dbInfo = null),
		(t._ready = null),
		t.getDriver(v).then(function (m) {
			((t._driver = m._driver), f(), t._wrapLibraryMethodsWithReady(), (t._initDriver = s(i)));
		})
	);
});
/** @line 2749 */
(function () {
	var e = o[0];
	return (
		(n._dbInfo = null),
		(n._ready = null),
		n.getDriver(e).then(function (e) {
			((n._driver = e._driver),
				i(),
				n._wrapLibraryMethodsWithReady(),
				(n._initDriver = function () {
					var e = 0;
					return (function t() {
						for (; e < o.length;) {
							var r = o[e];
							return (e++, (n._dbInfo = null), (n._ready = null), n.getDriver(r).then(u).catch(t));
						}
						i();
						var c = Error("No available storage method found.");
						return ((n._driverSet = a.reject(c)), n._driverSet);
					})();
				}));
		})
	);
});
/** @line 2754 */
(function (e) {
	((n._driver = e._driver),
		i(),
		n._wrapLibraryMethodsWithReady(),
		(n._initDriver = function () {
			var e = 0;
			return (function t() {
				for (; e < o.length;) {
					var r = o[e];
					return (e++, (n._dbInfo = null), (n._ready = null), n.getDriver(r).then(u).catch(t));
				}
				i();
				var c = Error("No available storage method found.");
				return ((n._driverSet = a.reject(c)), n._driverSet);
			})();
		}));
});
/** @line 2779 */
(function _getSupportedDrivers(drivers) {
	var supportedDrivers = [];
	for (var i = 0, len = drivers.length; i < len; i++) {
		var driverName = drivers[i];
		if (this.supports(driverName)) {
			supportedDrivers.push(driverName);
		}
	}
	return supportedDrivers;
});
/** @line 2779 */
(function (r) {
	for (var o = [], a = 0, t = r.length; a < t; a++) {
		var i = r[a];
		this.supports(i) && o.push(i);
	}
	return o;
});
/** @line 2790 */
(function () {
	for (var e = 0, t = eu.length; e < t; e++)
		!(function (e, t) {
			e[t] = function () {
				var r = arguments;
				return e.ready().then(function () {
					return e[t].apply(e, r);
				});
			};
		})(this, eu[e]);
});
