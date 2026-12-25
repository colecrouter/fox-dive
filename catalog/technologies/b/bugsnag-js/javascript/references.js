// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package @bugsnag/browser
 * @version 9.1.0
 * @source https://unpkg.com/@bugsnag/browser@9.1.0/dist/bugsnag.js
 * @license MIT
 */
/** @line 1 */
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
		g.Bugsnag = f();
	}
});
/** @line 1 */
(function() {
        var define2, module2, exports2;
        var createModuleFactory = function createModuleFactory2(t) {
          var e;
          return function(r) {
            return e || t(e = { exports: {}, parent: r }, e.exports), e.exports;
          };
        };
        var _$requestTracker_55 = createModuleFactory(function(module3, exports3) {
          ;
          ;
          ;
          var createUrlFilter2 = _$urlHelpers_59.createUrlFilter, getDuration2 = _$urlHelpers_59.getDuration;
          function createRequestTrackerPlugin(ignoredUrls, global2) {
            if (ignoredUrls === void 0) {
              ignoredUrls = [];
            }
            if (global2 === void 0) {
              global2 = window;
            }
            return {
              name: "requestTracker",
              load: function(client) {
                try {
                  var fetchTracker = _$createFetchTracker_56(global2);
                  var xhrTracker = _$createXhrTracker_62(global2);
                  var urlFilter = createUrlFilter2(client, ignoredUrls);
                  return {
                    fetchTracker,
                    xhrTracker,
                    urlFilter,
                    getDuration: getDuration2
                  };
                } catch (error) {
                  client._logger.error("Failed to load request tracker:", error);
                  throw new Error("Request tracking is not available: " + error.message);
                }
              }
            };
          }
          module3.exports = {
            RequestTracker: _$RequestTracker_58,
            createFetchTracker: _$createFetchTracker_56,
            createXhrTracker: _$createXhrTracker_62,
            createUrlFilter: createUrlFilter2,
            getDuration: getDuration2,
            createRequestTrackerPlugin
          };
        });
        var _$stackframe_10 = createModuleFactory(function(module3, exports3) {
          (function(root, factory) {
            "use strict";
            if (typeof define2 === "function" && define2.amd) {
              define2("stackframe", [], factory);
            } else if (typeof exports3 === "object") {
              module3.exports = factory();
            } else {
              root.StackFrame = factory();
            }
          })(this, function() {
            "use strict";
            function _isNumber(n) {
              return !isNaN(parseFloat(n)) && isFinite(n);
            }
            function _capitalize(str) {
              return str.charAt(0).toUpperCase() + str.substring(1);
            }
            function _getter(p) {
              return function() {
                return this[p];
              };
            }
            var booleanProps = ["isConstructor", "isEval", "isNative", "isToplevel"];
            var numericProps = ["columnNumber", "lineNumber"];
            var stringProps = ["fileName", "functionName", "source"];
            var arrayProps = ["args"];
            var objectProps = ["evalOrigin"];
            var props = booleanProps.concat(numericProps, stringProps, arrayProps, objectProps);
            function StackFrame(obj) {
              if (!obj) return;
              for (var i2 = 0; i2 < props.length; i2++) {
                if (obj[props[i2]] !== void 0) {
                  this["set" + _capitalize(props[i2])](obj[props[i2]]);
                }
              }
            }
            StackFrame.prototype = {
              getArgs: function() {
                return this.args;
              },
              setArgs: function(v) {
                if (Object.prototype.toString.call(v) !== "[object Array]") {
                  throw new TypeError("Args must be an Array");
                }
                this.args = v;
              },
              getEvalOrigin: function() {
                return this.evalOrigin;
              },
              setEvalOrigin: function(v) {
                if (v instanceof StackFrame) {
                  this.evalOrigin = v;
                } else if (v instanceof Object) {
                  this.evalOrigin = new StackFrame(v);
                } else {
                  throw new TypeError("Eval Origin must be an Object or StackFrame");
                }
              },
              toString: function() {
                var fileName = this.getFileName() || "";
                var lineNumber = this.getLineNumber() || "";
                var columnNumber = this.getColumnNumber() || "";
                var functionName = this.getFunctionName() || "";
                if (this.getIsEval()) {
                  if (fileName) {
                    return "[eval] (" + fileName + ":" + lineNumber + ":" + columnNumber + ")";
                  }
                  return "[eval]:" + lineNumber + ":" + columnNumber;
                }
                if (functionName) {
                  return functionName + " (" + fileName + ":" + lineNumber + ":" + columnNumber + ")";
                }
                return fileName + ":" + lineNumber + ":" + columnNumber;
              }
            };
            StackFrame.fromString = function StackFrame$$fromString(str) {
              var argsStartIndex = str.indexOf("(");
              var argsEndIndex = str.lastIndexOf(")");
              var functionName = str.substring(0, argsStartIndex);
              var args = str.substring(argsStartIndex + 1, argsEndIndex).split(",");
              var locationString = str.substring(argsEndIndex + 1);
              if (locationString.indexOf("@") === 0) {
                var parts = /@(.+?)(?::(\d+))?(?::(\d+))?$/.exec(locationString, "");
                var fileName = parts[1];
                var lineNumber = parts[2];
                var columnNumber = parts[3];
              }
              return new StackFrame({
                functionName,
                args: args || void 0,
                fileName,
                lineNumber: lineNumber || void 0,
                columnNumber: columnNumber || void 0
              });
            };
            for (var i = 0; i < booleanProps.length; i++) {
              StackFrame.prototype["get" + _capitalize(booleanProps[i])] = _getter(booleanProps[i]);
              StackFrame.prototype["set" + _capitalize(booleanProps[i])] = /* @__PURE__ */ (function(p) {
                return function(v) {
                  this[p] = Boolean(v);
                };
              })(booleanProps[i]);
            }
            for (var j = 0; j < numericProps.length; j++) {
              StackFrame.prototype["get" + _capitalize(numericProps[j])] = _getter(numericProps[j]);
              StackFrame.prototype["set" + _capitalize(numericProps[j])] = /* @__PURE__ */ (function(p) {
                return function(v) {
                  if (!_isNumber(v)) {
                    throw new TypeError(p + " must be a Number");
                  }
                  this[p] = Number(v);
                };
              })(numericProps[j]);
            }
            for (var k = 0; k < stringProps.length; k++) {
              StackFrame.prototype["get" + _capitalize(stringProps[k])] = _getter(stringProps[k]);
              StackFrame.prototype["set" + _capitalize(stringProps[k])] = /* @__PURE__ */ (function(p) {
                return function(v) {
                  this[p] = String(v);
                };
              })(stringProps[k]);
            }
            return StackFrame;
          });
        });
        var _$reduce_27 = function(arr, fn, accum) {
          var val = accum;
          for (var i = 0, len = arr.length; i < len; i++) val = fn(val, arr[i], i, arr);
          return val;
        };
        ;
        var _$filter_22 = function(arr, fn) {
          return _$reduce_27(arr, function(accum, item, i, arr2) {
            return !fn(item, i, arr2) ? accum : accum.concat(item);
          }, []);
        };
        var _hasDontEnumBug = !{
          toString: null
        }.propertyIsEnumerable("toString");
        var _dontEnums = ["toString", "toLocaleString", "valueOf", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "constructor"];
        var _$keys_25 = function(obj) {
          var result = [];
          var prop2;
          for (prop2 in obj) {
            if (Object.prototype.hasOwnProperty.call(obj, prop2)) result.push(prop2);
          }
          if (!_hasDontEnumBug) return result;
          for (var i = 0, len = _dontEnums.length; i < len; i++) {
            if (Object.prototype.hasOwnProperty.call(obj, _dontEnums[i])) result.push(_dontEnums[i]);
          }
          return result;
        };
        var _$isArray_24 = function(obj) {
          return Object.prototype.toString.call(obj) === "[object Array]";
        };
        ;
        var _$includes_23 = function(arr, x2) {
          return _$reduce_27(arr, function(accum, item, i, arr2) {
            return accum === true || item === x2;
          }, false);
        };
        var _$intRange_34 = function(min, max) {
          if (min === void 0) {
            min = 1;
          }
          if (max === void 0) {
            max = Infinity;
          }
          return function(value) {
            return typeof value === "number" && parseInt("" + value, 10) === value && value >= min && value <= max;
          };
        };
        var _$stringWithLength_36 = function(value) {
          return typeof value === "string" && !!value.length;
        };
        ;
        ;
        var _$listOfFunctions_35 = function(value) {
          return typeof value === "function" || _$isArray_24(value) && _$filter_22(value, function(f) {
            return typeof f === "function";
          }).length === value.length;
        };
        var _$breadcrumbTypes_18 = ["navigation", "request", "process", "log", "user", "state", "error", "manual"];
        var _$config_15 = {};
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        var defaultErrorTypes = function() {
          return {
            unhandledExceptions: true,
            unhandledRejections: true
          };
        };
        _$config_15.schema = {
          apiKey: {
            defaultValue: function() {
              return null;
            },
            message: "is required",
            validate: _$stringWithLength_36
          },
          appVersion: {
            defaultValue: function() {
              return void 0;
            },
            message: "should be a string",
            validate: function(value) {
              return value === void 0 || _$stringWithLength_36(value);
            }
          },
          appType: {
            defaultValue: function() {
              return void 0;
            },
            message: "should be a string",
            validate: function(value) {
              return value === void 0 || _$stringWithLength_36(value);
            }
          },
          autoDetectErrors: {
            defaultValue: function() {
              return true;
            },
            message: "should be true|false",
            validate: function(value) {
              return value === true || value === false;
            }
          },
          enabledErrorTypes: {
            defaultValue: function() {
              return defaultErrorTypes();
            },
            message: "should be an object containing the flags { unhandledExceptions:true|false, unhandledRejections:true|false }",
            allowPartialObject: true,
            validate: function(value) {
              if (typeof value !== "object" || !value) return false;
              var providedKeys = _$keys_25(value);
              var defaultKeys = _$keys_25(defaultErrorTypes());
              if (_$filter_22(providedKeys, function(k) {
                return _$includes_23(defaultKeys, k);
              }).length < providedKeys.length) return false;
              if (_$filter_22(_$keys_25(value), function(k) {
                return typeof value[k] !== "boolean";
              }).length > 0) return false;
              return true;
            }
          },
          onError: {
            defaultValue: function() {
              return [];
            },
            message: "should be a function or array of functions",
            validate: _$listOfFunctions_35
          },
          onSession: {
            defaultValue: function() {
              return [];
            },
            message: "should be a function or array of functions",
            validate: _$listOfFunctions_35
          },
          onBreadcrumb: {
            defaultValue: function() {
              return [];
            },
            message: "should be a function or array of functions",
            validate: _$listOfFunctions_35
          },
          endpoints: {
            defaultValue: function(endpoints) {
              if (typeof endpoints === "undefined") {
                return {
                  notify: "https://notify.bugsnag.com",
                  sessions: "https://sessions.bugsnag.com"
                };
              } else {
                return {
                  notify: null,
                  sessions: null
                };
              }
            },
            message: "should be an object containing endpoint URLs { notify, sessions }",
            validate: function(val) {
              return (
                // first, ensure it's an object
                val && typeof val === "object" && // notify and sessions must always be set
                _$stringWithLength_36(val.notify) && _$stringWithLength_36(val.sessions) && // ensure no keys other than notify/session are set on endpoints object
                _$filter_22(_$keys_25(val), function(k) {
                  return !_$includes_23(["notify", "sessions"], k);
                }).length === 0
              );
            }
          },
          autoTrackSessions: {
            defaultValue: function(val) {
              return true;
            },
            message: "should be true|false",
            validate: function(val) {
              return val === true || val === false;
            }
          },
          enabledReleaseStages: {
            defaultValue: function() {
              return null;
            },
            message: "should be an array of strings",
            validate: function(value) {
              return value === null || _$isArray_24(value) && _$filter_22(value, function(f) {
                return typeof f === "string";
              }).length === value.length;
            }
          },
          releaseStage: {
            defaultValue: function() {
              return "production";
            },
            message: "should be a string",
            validate: function(value) {
              return typeof value === "string" && value.length;
            }
          },
          maxBreadcrumbs: {
            defaultValue: function() {
              return 25;
            },
            message: "should be a number \u2264100",
            validate: function(value) {
              return _$intRange_34(0, 100)(value);
            }
          },
          enabledBreadcrumbTypes: {
            defaultValue: function() {
              return _$breadcrumbTypes_18;
            },
            message: "should be null or a list of available breadcrumb types (" + _$breadcrumbTypes_18.join(",") + ")",
            validate: function(value) {
              return value === null || _$isArray_24(value) && _$reduce_27(value, function(accum, maybeType) {
                if (accum === false) return accum;
                return _$includes_23(_$breadcrumbTypes_18, maybeType);
              }, true);
            }
          },
          context: {
            defaultValue: function() {
              return void 0;
            },
            message: "should be a string",
            validate: function(value) {
              return value === void 0 || typeof value === "string";
            }
          },
          user: {
            defaultValue: function() {
              return {};
            },
            message: "should be an object with { id, email, name } properties",
            validate: function(value) {
              return value === null || value && _$reduce_27(_$keys_25(value), function(accum, key) {
                return accum && _$includes_23(["id", "email", "name"], key);
              }, true);
            }
          },
          metadata: {
            defaultValue: function() {
              return {};
            },
            message: "should be an object",
            validate: function(value) {
              return typeof value === "object" && value !== null;
            }
          },
          logger: {
            defaultValue: function() {
              return void 0;
            },
            message: "should be null or an object with methods { debug, info, warn, error }",
            validate: function(value) {
              return !value || value && _$reduce_27(["debug", "info", "warn", "error"], function(accum, method) {
                return accum && typeof value[method] === "function";
              }, true);
            }
          },
          redactedKeys: {
            defaultValue: function() {
              return ["password"];
            },
            message: "should be an array of strings|regexes",
            validate: function(value) {
              return _$isArray_24(value) && value.length === _$filter_22(value, function(s) {
                return typeof s === "string" || s && typeof s.test === "function";
              }).length;
            }
          },
          plugins: {
            defaultValue: function() {
              return [];
            },
            message: "should be an array of plugin objects",
            validate: function(value) {
              return _$isArray_24(value) && value.length === _$filter_22(value, function(p) {
                return p && typeof p === "object" && typeof p.load === "function";
              }).length;
            }
          },
          featureFlags: {
            defaultValue: function() {
              return [];
            },
            message: 'should be an array of objects that have a "name" property',
            validate: function(value) {
              return _$isArray_24(value) && value.length === _$filter_22(value, function(feature) {
                return feature && typeof feature === "object" && typeof feature.name === "string";
              }).length;
            }
          },
          reportUnhandledPromiseRejectionsAsHandled: {
            defaultValue: function() {
              return false;
            },
            message: "should be true|false",
            validate: function(value) {
              return value === true || value === false;
            }
          },
          sendPayloadChecksums: {
            defaultValue: function() {
              return false;
            },
            message: "should be true|false",
            validate: function(value) {
              return value === true || value === false;
            }
          }
        };
        var _$errorStackParser_7 = {};
        (function(root, factory) {
          "use strict";
          if (typeof define2 === "function" && define2.amd) {
            define2("error-stack-parser", ["stackframe"], factory);
          } else if (typeof _$errorStackParser_7 === "object") {
            _$errorStackParser_7 = factory(_$stackframe_10({}));
          } else {
            root.ErrorStackParser = factory(root.StackFrame);
          }
        })(this, function ErrorStackParser(StackFrame) {
          "use strict";
          var FIREFOX_SAFARI_STACK_REGEXP = /(^|@)\S+:\d+/;
          var CHROME_IE_STACK_REGEXP = /^\s*at .*(\S+:\d+|\(native\))/m;
          var SAFARI_NATIVE_CODE_REGEXP = /^(eval@)?(\[native code])?$/;
          return {
            /**
             * Given an Error object, extract the most information from it.
             *
             * @param {Error} error object
             * @return {Array} of StackFrames
             */
            parse: function ErrorStackParser$$parse(error) {
              if (typeof error.stacktrace !== "undefined" || typeof error["opera#sourceloc"] !== "undefined") {
                return this.parseOpera(error);
              } else if (error.stack && error.stack.match(CHROME_IE_STACK_REGEXP)) {
                return this.parseV8OrIE(error);
              } else if (error.stack) {
                return this.parseFFOrSafari(error);
              } else {
                throw new Error("Cannot parse given Error object");
              }
            },
            // Separate line and column numbers from a string of the form: (URI:Line:Column)
            extractLocation: function ErrorStackParser$$extractLocation(urlLike) {
              if (urlLike.indexOf(":") === -1) {
                return [urlLike];
              }
              var regExp = /(.+?)(?::(\d+))?(?::(\d+))?$/;
              var parts = regExp.exec(urlLike.replace(/[()]/g, ""));
              return [parts[1], parts[2] || void 0, parts[3] || void 0];
            },
            parseV8OrIE: function ErrorStackParser$$parseV8OrIE(error) {
              var filtered = error.stack.split("\n").filter(function(line) {
                return !!line.match(CHROME_IE_STACK_REGEXP);
              }, this);
              return filtered.map(function(line) {
                if (line.indexOf("(eval ") > -1) {
                  line = line.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(,.*$)/g, "");
                }
                var sanitizedLine = line.replace(/^\s+/, "").replace(/\(eval code/g, "(").replace(/^.*?\s+/, "");
                var location = sanitizedLine.match(/ (\(.+\)$)/);
                sanitizedLine = location ? sanitizedLine.replace(location[0], "") : sanitizedLine;
                var locationParts = this.extractLocation(location ? location[1] : sanitizedLine);
                var functionName = location && sanitizedLine || void 0;
                var fileName = ["eval", "<anonymous>"].indexOf(locationParts[0]) > -1 ? void 0 : locationParts[0];
                return new StackFrame({
                  functionName,
                  fileName,
                  lineNumber: locationParts[1],
                  columnNumber: locationParts[2],
                  source: line
                });
              }, this);
            },
            parseFFOrSafari: function ErrorStackParser$$parseFFOrSafari(error) {
              var filtered = error.stack.split("\n").filter(function(line) {
                return !line.match(SAFARI_NATIVE_CODE_REGEXP);
              }, this);
              return filtered.map(function(line) {
                if (line.indexOf(" > eval") > -1) {
                  line = line.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1");
                }
                if (line.indexOf("@") === -1 && line.indexOf(":") === -1) {
                  return new StackFrame({
                    functionName: line
                  });
                } else {
                  var functionNameRegex = /((.*".+"[^@]*)?[^@]*)(?:@)/;
                  var matches = line.match(functionNameRegex);
                  var functionName = matches && matches[1] ? matches[1] : void 0;
                  var locationParts = this.extractLocation(line.replace(functionNameRegex, ""));
                  return new StackFrame({
                    functionName,
                    fileName: locationParts[0],
                    lineNumber: locationParts[1],
                    columnNumber: locationParts[2],
                    source: line
                  });
                }
              }, this);
            },
            parseOpera: function ErrorStackParser$$parseOpera(e) {
              if (!e.stacktrace || e.message.indexOf("\n") > -1 && e.message.split("\n").length > e.stacktrace.split("\n").length) {
                return this.parseOpera9(e);
              } else if (!e.stack) {
                return this.parseOpera10(e);
              } else {
                return this.parseOpera11(e);
              }
            },
            parseOpera9: function ErrorStackParser$$parseOpera9(e) {
              var lineRE = /Line (\d+).*script (?:in )?(\S+)/i;
              var lines = e.message.split("\n");
              var result = [];
              for (var i = 2, len = lines.length; i < len; i += 2) {
                var match = lineRE.exec(lines[i]);
                if (match) {
                  result.push(new StackFrame({
                    fileName: match[2],
                    lineNumber: match[1],
                    source: lines[i]
                  }));
                }
              }
              return result;
            },
            parseOpera10: function ErrorStackParser$$parseOpera10(e) {
              var lineRE = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i;
              var lines = e.stacktrace.split("\n");
              var result = [];
              for (var i = 0, len = lines.length; i < len; i += 2) {
                var match = lineRE.exec(lines[i]);
                if (match) {
                  result.push(new StackFrame({
                    functionName: match[3] || void 0,
                    fileName: match[2],
                    lineNumber: match[1],
                    source: lines[i]
                  }));
                }
              }
              return result;
            },
            // Opera 10.65+ Error.stack very similar to FF/Safari
            parseOpera11: function ErrorStackParser$$parseOpera11(error) {
              var filtered = error.stack.split("\n").filter(function(line) {
                return !!line.match(FIREFOX_SAFARI_STACK_REGEXP) && !line.match(/^Error created at/);
              }, this);
              return filtered.map(function(line) {
                var tokens = line.split("@");
                var locationParts = this.extractLocation(tokens.pop());
                var functionCall = tokens.shift() || "";
                var functionName = functionCall.replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0;
                var argsRaw;
                if (functionCall.match(/\(([^)]*)\)/)) {
                  argsRaw = functionCall.replace(/^[^(]+\(([^)]*)\)$/, "$1");
                }
                var args = argsRaw === void 0 || argsRaw === "[arguments not available]" ? void 0 : argsRaw.split(",");
                return new StackFrame({
                  functionName,
                  args,
                  fileName: locationParts[0],
                  lineNumber: locationParts[1],
                  columnNumber: locationParts[2],
                  source: line
                });
              }, this);
            }
          };
        });
        var _$assign_21 = function(target) {
          for (var i = 1; i < arguments.length; i++) {
            var source = arguments[i];
            for (var key in source) {
              if (Object.prototype.hasOwnProperty.call(source, key)) {
                target[key] = source[key];
              }
            }
          }
          return target;
        };
        ;
        ;
        var _$errorStackParser_20 = _$assign_21({}, _$errorStackParser_7, {
          parse: function(error) {
            var frames = _$errorStackParser_7.parse.call(this, error);
            for (var index = 0; index < frames.length; index++) {
              var frame = frames[index];
              if ((frame.functionName === void 0 || frame.functionName === null || frame.functionName === "") && typeof frame.fileName === "string" && /^async\s+/.test(frame.fileName)) {
                frame.fileName = frame.fileName.replace(/^async\s+/, "");
                frame.functionName = "async";
              }
            }
            return frames;
          }
        });
        var _$stackGenerator_9 = {};
        (function(root, factory) {
          "use strict";
          if (typeof define2 === "function" && define2.amd) {
            define2("stack-generator", ["stackframe"], factory);
          } else if (typeof _$stackGenerator_9 === "object") {
            _$stackGenerator_9 = factory(_$stackframe_10({}));
          } else {
            root.StackGenerator = factory(root.StackFrame);
          }
        })(this, function(StackFrame) {
          return {
            backtrace: function StackGenerator$$backtrace(opts) {
              var stack = [];
              var maxStackSize = 10;
              if (typeof opts === "object" && typeof opts.maxStackSize === "number") {
                maxStackSize = opts.maxStackSize;
              }
              var curr = arguments.callee;
              while (curr && stack.length < maxStackSize && curr["arguments"]) {
                var args = new Array(curr["arguments"].length);
                for (var i = 0; i < args.length; ++i) {
                  args[i] = curr["arguments"][i];
                }
                if (/function(?:\s+([\w$]+))+\s*\(/.test(curr.toString())) {
                  stack.push(new StackFrame({
                    functionName: RegExp.$1 || void 0,
                    args
                  }));
                } else {
                  stack.push(new StackFrame({
                    args
                  }));
                }
                try {
                  curr = curr.caller;
                } catch (e) {
                  break;
                }
              }
              return stack;
            }
          };
        });
        var _$hasStack_29 = function(err) {
          return !!err && (!!err.stack || !!err.stacktrace || !!err["opera#sourceloc"]) && typeof (err.stack || err.stacktrace || err["opera#sourceloc"]) === "string" && err.stack !== err.name + ": " + err.message;
        };
        ;
        var _$map_26 = function(arr, fn) {
          return _$reduce_27(arr, function(accum, item, i, arr2) {
            return accum.concat(fn(item, i, arr2));
          }, []);
        };
        ;
        var add = function(state, section, keyOrObj, maybeVal) {
          var _updates;
          if (!section) return;
          var updates;
          if (keyOrObj === null) return clear(state, section);
          if (typeof keyOrObj === "object") updates = keyOrObj;
          if (typeof keyOrObj === "string") updates = (_updates = {}, _updates[keyOrObj] = maybeVal, _updates);
          if (!updates) return;
          if (section === "__proto__" || section === "constructor" || section === "prototype") {
            return;
          }
          if (!state[section]) state[section] = {};
          state[section] = _$assign_21({}, state[section], updates);
        };
        var get = function(state, section, key) {
          if (typeof section !== "string") return void 0;
          if (!key) {
            return state[section];
          }
          if (state[section]) {
            return state[section][key];
          }
          return void 0;
        };
        var clear = function(state, section, key) {
          if (typeof section !== "string") return;
          if (!key) {
            delete state[section];
            return;
          }
          if (section === "__proto__" || section === "constructor" || section === "prototype") {
            return;
          }
          if (state[section]) {
            delete state[section][key];
          }
        };
        var _$metadataDelegate_32 = {
          add,
          get,
          clear
        };
        var _$safeJsonStringify_6 = function(data, replacer, space, opts) {
          var redactedKeys = opts && opts.redactedKeys ? opts.redactedKeys : [];
          var redactedPaths = opts && opts.redactedPaths ? opts.redactedPaths : [];
          return JSON.stringify(prepareObjForSerialization(data, redactedKeys, redactedPaths), replacer, space);
        };
        var MAX_DEPTH = 20;
        var MAX_EDGES = 25e3;
        var MIN_PRESERVED_DEPTH = 8;
        var REPLACEMENT_NODE = "...";
        function isError(o) {
          return o instanceof Error || /^\[object (Error|(Dom)?Exception)\]$/.test(Object.prototype.toString.call(o));
        }
        function throwsMessage(err) {
          return "[Throws: " + (err ? err.message : "?") + "]";
        }
        function find(haystack, needle) {
          for (var i = 0, len = haystack.length; i < len; i++) {
            if (haystack[i] === needle) return true;
          }
          return false;
        }
        function isDescendent(paths, path) {
          for (var i = 0, len = paths.length; i < len; i++) {
            if (path.indexOf(paths[i]) === 0) return true;
          }
          return false;
        }
        function shouldRedact(patterns, key) {
          for (var i = 0, len = patterns.length; i < len; i++) {
            if (typeof patterns[i] === "string" && patterns[i].toLowerCase() === key.toLowerCase()) return true;
            if (patterns[i] && typeof patterns[i].test === "function" && patterns[i].test(key)) return true;
          }
          return false;
        }
        function __isArray_6(obj) {
          return Object.prototype.toString.call(obj) === "[object Array]";
        }
        function safelyGetProp(obj, prop2) {
          try {
            return obj[prop2];
          } catch (err) {
            return throwsMessage(err);
          }
        }
        function prepareObjForSerialization(obj, redactedKeys, redactedPaths) {
          var seen = [];
          var edges = 0;
          function visit(obj2, path) {
            function edgesExceeded() {
              return path.length > MIN_PRESERVED_DEPTH && edges > MAX_EDGES;
            }
            edges++;
            if (path.length > MAX_DEPTH) return REPLACEMENT_NODE;
            if (edgesExceeded()) return REPLACEMENT_NODE;
            if (obj2 === null || typeof obj2 !== "object") return obj2;
            if (find(seen, obj2)) return "[Circular]";
            seen.push(obj2);
            if (typeof obj2.toJSON === "function") {
              try {
                edges--;
                var fResult = visit(obj2.toJSON(), path);
                seen.pop();
                return fResult;
              } catch (err) {
                return throwsMessage(err);
              }
            }
            var er = isError(obj2);
            if (er) {
              edges--;
              var eResult = visit({
                name: obj2.name,
                message: obj2.message
              }, path);
              seen.pop();
              return eResult;
            }
            if (__isArray_6(obj2)) {
              var aResult = [];
              for (var i = 0, len = obj2.length; i < len; i++) {
                if (edgesExceeded()) {
                  aResult.push(REPLACEMENT_NODE);
                  break;
                }
                aResult.push(visit(obj2[i], path.concat("[]")));
              }
              seen.pop();
              return aResult;
            }
            var result = {};
            try {
              for (var prop2 in obj2) {
                if (!Object.prototype.hasOwnProperty.call(obj2, prop2)) continue;
                if (isDescendent(redactedPaths, path.join(".")) && shouldRedact(redactedKeys, prop2)) {
                  result[prop2] = "[REDACTED]";
                  continue;
                }
                if (edgesExceeded()) {
                  result[prop2] = REPLACEMENT_NODE;
                  break;
                }
                result[prop2] = visit(safelyGetProp(obj2, prop2), path.concat(prop2));
              }
            } catch (e) {
            }
            seen.pop();
            return result;
          }
          return visit(obj, []);
        }
        ;
        ;
        ;
        ;
        function __add_28(existingFeatures, existingFeatureKeys, name2, variant) {
          if (typeof name2 !== "string") {
            return;
          }
          if (variant === void 0) {
            variant = null;
          } else if (variant !== null && typeof variant !== "string") {
            variant = _$safeJsonStringify_6(variant);
          }
          var existingIndex = existingFeatureKeys[name2];
          if (typeof existingIndex === "number") {
            existingFeatures[existingIndex] = {
              name: name2,
              variant
            };
            return;
          }
          existingFeatures.push({
            name: name2,
            variant
          });
          existingFeatureKeys[name2] = existingFeatures.length - 1;
        }
        function merge(existingFeatures, newFeatures, existingFeatureKeys) {
          if (!_$isArray_24(newFeatures)) {
            return;
          }
          for (var i = 0; i < newFeatures.length; ++i) {
            var feature = newFeatures[i];
            if (feature === null || typeof feature !== "object") {
              continue;
            }
            __add_28(existingFeatures, existingFeatureKeys, feature.name, feature.variant);
          }
          return existingFeatures;
        }
        function toEventApi(featureFlags) {
          return _$map_26(_$filter_22(featureFlags, Boolean), function(_ref) {
            var name2 = _ref.name, variant = _ref.variant;
            var flag = {
              featureFlag: name2
            };
            if (typeof variant === "string") {
              flag.variant = variant;
            }
            return flag;
          });
        }
        function __clear_28(features, featuresIndex, name2) {
          var existingIndex = featuresIndex[name2];
          if (typeof existingIndex === "number") {
            features[existingIndex] = null;
            delete featuresIndex[name2];
          }
        }
        var _$featureFlagDelegate_28 = {
          add: __add_28,
          clear: __clear_28,
          merge,
          toEventApi
        };
        var _$isError_8 = __isError_8;
        function __isError_8(value) {
          switch (Object.prototype.toString.call(value)) {
            case "[object Error]":
              return true;
            case "[object Exception]":
              return true;
            case "[object DOMException]":
              return true;
            default:
              return value instanceof Error;
          }
        }
        var _$iserror_30 = _$isError_8;
        function _extends() {
          return _extends = Object.assign ? Object.assign.bind() : function(n) {
            for (var e = 1; e < arguments.length; e++) {
              var t = arguments[e];
              for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
            }
            return n;
          }, _extends.apply(null, arguments);
        }
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        var Event = /* @__PURE__ */ (function() {
          function Event2(errorClass, errorMessage, stacktrace, handledState, originalError) {
            if (stacktrace === void 0) {
              stacktrace = [];
            }
            if (handledState === void 0) {
              handledState = defaultHandledState();
            }
            this.apiKey = void 0;
            this.context = void 0;
            this.groupingHash = void 0;
            this.originalError = originalError;
            this._handledState = handledState;
            this.severity = this._handledState.severity;
            this.unhandled = this._handledState.unhandled;
            this.app = {};
            this.device = {};
            this.request = {};
            this.response = {};
            this.breadcrumbs = [];
            this.threads = [];
            this._metadata = {};
            this._features = [];
            this._featuresIndex = {};
            this._user = {};
            this._session = void 0;
            this._correlation = void 0;
            this._groupingDiscriminator = void 0;
            this.errors = [createBugsnagError(errorClass, errorMessage, Event2.__type, stacktrace)];
          }
          var _proto = Event2.prototype;
          _proto.addMetadata = function addMetadata(section, keyOrObj, maybeVal) {
            return _$metadataDelegate_32.add(this._metadata, section, keyOrObj, maybeVal);
          };
          _proto.setTraceCorrelation = function setTraceCorrelation(traceId, spanId) {
            if (typeof traceId === "string") {
              this._correlation = _extends({
                traceId
              }, typeof spanId === "string" ? {
                spanId
              } : {});
            }
          };
          _proto.getGroupingDiscriminator = function getGroupingDiscriminator() {
            return this._groupingDiscriminator;
          };
          _proto.setGroupingDiscriminator = function setGroupingDiscriminator(value) {
            var previousValue = this._groupingDiscriminator;
            if (typeof value === "string" || value === null || value === void 0) this._groupingDiscriminator = value;
            return previousValue;
          };
          _proto.getMetadata = function getMetadata(section, key) {
            return _$metadataDelegate_32.get(this._metadata, section, key);
          };
          _proto.clearMetadata = function clearMetadata(section, key) {
            return _$metadataDelegate_32.clear(this._metadata, section, key);
          };
          _proto.addFeatureFlag = function addFeatureFlag(name2, variant) {
            if (variant === void 0) {
              variant = null;
            }
            _$featureFlagDelegate_28.add(this._features, this._featuresIndex, name2, variant);
          };
          _proto.addFeatureFlags = function addFeatureFlags(featureFlags) {
            _$featureFlagDelegate_28.merge(this._features, featureFlags, this._featuresIndex);
          };
          _proto.getFeatureFlags = function getFeatureFlags() {
            return _$featureFlagDelegate_28.toEventApi(this._features);
          };
          _proto.clearFeatureFlag = function clearFeatureFlag(name2) {
            _$featureFlagDelegate_28.clear(this._features, this._featuresIndex, name2);
          };
          _proto.clearFeatureFlags = function clearFeatureFlags() {
            this._features = [];
            this._featuresIndex = {};
          };
          _proto.getUser = function getUser() {
            return this._user;
          };
          _proto.setUser = function setUser(id, email, name2) {
            this._user = {
              id,
              email,
              name: name2
            };
          };
          _proto.toJSON = function toJSON() {
            return {
              payloadVersion: "4",
              exceptions: _$map_26(this.errors, function(er) {
                return _$assign_21({}, er, {
                  message: er.errorMessage
                });
              }),
              severity: this.severity,
              unhandled: this._handledState.unhandled,
              severityReason: this._handledState.severityReason,
              app: this.app,
              device: this.device,
              request: this.request,
              response: this.response,
              breadcrumbs: this.breadcrumbs,
              context: this.context,
              groupingHash: this.groupingHash,
              groupingDiscriminator: this._groupingDiscriminator,
              metaData: this._metadata,
              user: this._user,
              session: this._session,
              featureFlags: this.getFeatureFlags(),
              correlation: this._correlation
            };
          };
          return Event2;
        })();
        var formatStackframe = function(frame) {
          var f = {
            file: frame.fileName,
            method: normaliseFunctionName(frame.functionName),
            lineNumber: frame.lineNumber,
            columnNumber: frame.columnNumber,
            code: void 0,
            inProject: void 0
          };
          if (f.lineNumber > -1 && !f.file && !f.method) {
            f.file = "global code";
          }
          return f;
        };
        var normaliseFunctionName = function(name2) {
          return /^global code$/i.test(name2) ? "global code" : name2;
        };
        var defaultHandledState = function() {
          return {
            unhandled: false,
            severity: "warning",
            severityReason: {
              type: "handledException"
            }
          };
        };
        var ensureString = function(str) {
          return typeof str === "string" ? str : "";
        };
        function createBugsnagError(errorClass, errorMessage, type, stacktrace) {
          return {
            errorClass: ensureString(errorClass),
            errorMessage: ensureString(errorMessage),
            type,
            stacktrace: _$reduce_27(stacktrace, function(accum, frame) {
              var f = formatStackframe(frame);
              try {
                if (JSON.stringify(f) === "{}") return accum;
                return accum.concat(f);
              } catch (e) {
                return accum;
              }
            }, [])
          };
        }
        function getCauseStack(error) {
          if (error.cause) {
            return [error].concat(getCauseStack(error.cause));
          } else {
            return [error];
          }
        }
        Event.getStacktrace = function(error, errorFramesToSkip, backtraceFramesToSkip) {
          if (_$hasStack_29(error)) return _$errorStackParser_20.parse(error).slice(errorFramesToSkip);
          try {
            return _$filter_22(_$stackGenerator_9.backtrace(), function(frame) {
              return (frame.functionName || "").indexOf("StackGenerator$$") === -1;
            }).slice(1 + backtraceFramesToSkip);
          } catch (e) {
            return [];
          }
        };
        Event.create = function(maybeError, tolerateNonErrors, handledState, component, errorFramesToSkip, logger) {
          if (errorFramesToSkip === void 0) {
            errorFramesToSkip = 0;
          }
          var _normaliseError = normaliseError(maybeError, tolerateNonErrors, component, logger), error = _normaliseError[0], internalFrames = _normaliseError[1];
          var event;
          try {
            var stacktrace = Event.getStacktrace(
              error,
              // if an error was created/throw in the normaliseError() function, we need to
              // tell the getStacktrace() function to skip the number of frames we know will
              // be from our own functions. This is added to the number of frames deep we
              // were told about
              internalFrames > 0 ? 1 + internalFrames + errorFramesToSkip : 0,
              // if there's no stacktrace, the callstack may be walked to generated one.
              // this is how many frames should be removed because they come from our library
              1 + errorFramesToSkip
            );
            event = new Event(error.name, error.message, stacktrace, handledState, maybeError);
          } catch (e) {
            event = new Event(error.name, error.message, [], handledState, maybeError);
          }
          if (error.name === "InvalidError") {
            event.addMetadata("" + component, "non-error parameter", makeSerialisable(maybeError));
          }
          if (error.cause) {
            var _event$errors;
            var causes = getCauseStack(error).slice(1);
            var normalisedCauses = _$map_26(causes, function(cause) {
              var stacktrace2 = _$iserror_30(cause) && _$hasStack_29(cause) ? _$errorStackParser_20.parse(cause) : [];
              var _normaliseError2 = normaliseError(cause, true, "error cause"), error2 = _normaliseError2[0];
              if (error2.name === "InvalidError") event.addMetadata("error cause", makeSerialisable(cause));
              return createBugsnagError(error2.name, error2.message, Event.__type, stacktrace2);
            });
            (_event$errors = event.errors).push.apply(_event$errors, normalisedCauses);
          }
          return event;
        };
        var makeSerialisable = function(err) {
          if (err === null) return "null";
          if (err === void 0) return "undefined";
          return err;
        };
        var normaliseError = function(maybeError, tolerateNonErrors, component, logger) {
          var error;
          var internalFrames = 0;
          var createAndLogInputError = function(reason) {
            var verb = component === "error cause" ? "was" : "received";
            if (logger) logger.warn(component + " " + verb + ' a non-error: "' + reason + '"');
            var err = new Error(component + " " + verb + ' a non-error. See "' + component + '" tab for more detail.');
            err.name = "InvalidError";
            return err;
          };
          if (!tolerateNonErrors) {
            if (_$iserror_30(maybeError)) {
              error = maybeError;
            } else {
              error = createAndLogInputError(typeof maybeError);
              internalFrames += 2;
            }
          } else {
            switch (typeof maybeError) {
              case "string":
              case "number":
              case "boolean":
                error = new Error(String(maybeError));
                internalFrames += 1;
                break;
              case "function":
                error = createAndLogInputError("function");
                internalFrames += 2;
                break;
              case "object":
                if (maybeError !== null && _$iserror_30(maybeError)) {
                  error = maybeError;
                } else if (maybeError !== null && hasNecessaryFields(maybeError)) {
                  error = new Error(maybeError.message || maybeError.errorMessage);
                  error.name = maybeError.name || maybeError.errorClass;
                  internalFrames += 1;
                } else {
                  error = createAndLogInputError(maybeError === null ? "null" : "unsupported object");
                  internalFrames += 2;
                }
                break;
              default:
                error = createAndLogInputError("nothing");
                internalFrames += 2;
            }
          }
          if (!_$hasStack_29(error)) {
            try {
              throw error;
            } catch (e) {
              if (_$hasStack_29(e)) {
                error = e;
                internalFrames = 1;
              }
            }
          }
          return [error, internalFrames];
        };
        Event.__type = "browserjs";
        var hasNecessaryFields = function(error) {
          return (typeof error.name === "string" || typeof error.errorClass === "string") && (typeof error.message === "string" || typeof error.errorMessage === "string");
        };
        var _$Event_16 = Event;
        var Breadcrumb = /* @__PURE__ */ (function() {
          function Breadcrumb2(message, metadata, type, timestamp) {
            if (timestamp === void 0) {
              timestamp = /* @__PURE__ */ new Date();
            }
            this.type = type;
            this.message = message;
            this.metadata = metadata;
            this.timestamp = timestamp;
          }
          var _proto = Breadcrumb2.prototype;
          _proto.toJSON = function toJSON() {
            return {
              type: this.type,
              name: this.message,
              timestamp: this.timestamp,
              metaData: this.metadata
            };
          };
          return Breadcrumb2;
        })();
        var _$Breadcrumb_13 = Breadcrumb;
        "use strict";
        function pad(num, size) {
          var s = "000000000" + num;
          return s.substr(s.length - size);
        }
        var _$pad_5 = pad;
        "use strict";
        ;
        var env = typeof window === "object" ? window : self;
        var globalCount = 0;
        for (var prop in env) {
          if (Object.hasOwnProperty.call(env, prop)) globalCount++;
        }
        var mimeTypesLength = navigator.mimeTypes ? navigator.mimeTypes.length : 0;
        var clientId = _$pad_5((mimeTypesLength + navigator.userAgent.length).toString(36) + globalCount.toString(36), 4);
        function fingerprint() {
          return clientId;
        }
        var _$fingerprint_3 = fingerprint;
        "use strict";
        function isCuid(value) {
          return typeof value === "string" && /^c[a-z0-9]{20,32}$/.test(value);
        }
        var _$isCuid_4 = isCuid;
        "use strict";
        ;
        ;
        function createCuid(fingerprint2) {
          var blockSize = 4, base = 36, discreteValues = Math.pow(base, blockSize);
          var c = 0;
          function randomBlock() {
            return _$pad_5((Math.random() * discreteValues << 0).toString(base), blockSize);
          }
          function safeCounter() {
            c = c < discreteValues ? c : 0;
            c++;
            return c - 1;
          }
          function cuid2() {
            var letter = "c", timestamp = (/* @__PURE__ */ new Date()).getTime().toString(base), counter = _$pad_5(safeCounter().toString(base), blockSize), print = fingerprint2(), random = randomBlock() + randomBlock();
            return letter + timestamp + counter + print + random;
          }
          cuid2.fingerprint = fingerprint2;
          cuid2.isCuid = _$isCuid_4;
          return cuid2;
        }
        var _$createCuid_2 = createCuid;
        "use strict";
        ;
        ;
        var cuid = _$createCuid_2(_$fingerprint_3);
        var _$cuid_1 = cuid;
        ;
        var Session = /* @__PURE__ */ (function() {
          function Session2() {
            this.id = _$cuid_1();
            this.startedAt = /* @__PURE__ */ new Date();
            this._handled = 0;
            this._unhandled = 0;
            this._user = {};
            this.app = {};
            this.device = {};
          }
          var _proto = Session2.prototype;
          _proto.getUser = function getUser() {
            return this._user;
          };
          _proto.setUser = function setUser(id, email, name2) {
            this._user = {
              id,
              email,
              name: name2
            };
          };
          _proto.toJSON = function toJSON() {
            return {
              id: this.id,
              startedAt: this.startedAt,
              events: {
                handled: this._handled,
                unhandled: this._unhandled
              }
            };
          };
          _proto._track = function _track(event) {
            this[event._handledState.unhandled ? "_unhandled" : "_handled"] += 1;
          };
          return Session2;
        })();
        var _$Session_37 = Session;
        var _$asyncEvery_17 = function(arr, fn, cb) {
          var index = 0;
          var next = function() {
            if (index >= arr.length) return cb(null, true);
            fn(arr[index], function(err, result) {
              if (err) return cb(err);
              if (result === false) return cb(null, false);
              index++;
              next();
            });
          };
          next();
        };
        ;
        var _$callbackRunner_19 = function(callbacks, event, onCallbackError, cb) {
          var runMaybeAsyncCallback = function(fn, cb2) {
            if (typeof fn !== "function") return cb2(null);
            try {
              if (fn.length !== 2) {
                var ret = fn(event);
                if (ret && typeof ret.then === "function") {
                  return ret.then(
                    // resolve
                    function(val) {
                      return setTimeout(function() {
                        return cb2(null, val);
                      });
                    },
                    // reject
                    function(err) {
                      setTimeout(function() {
                        onCallbackError(err);
                        return cb2(null, true);
                      });
                    }
                  );
                }
                return cb2(null, ret);
              }
              fn(event, function(err, result) {
                if (err) {
                  onCallbackError(err);
                  return cb2(null);
                }
                cb2(null, result);
              });
            } catch (e) {
              onCallbackError(e);
              cb2(null);
            }
          };
          _$asyncEvery_17(callbacks, runMaybeAsyncCallback, cb);
        };
        var _$syncCallbackRunner_33 = function(callbacks, callbackArg, callbackType, logger) {
          var ignore = false;
          var cbs = callbacks.slice();
          while (!ignore) {
            if (!cbs.length) break;
            try {
              ignore = cbs.pop()(callbackArg) === false;
            } catch (e) {
              logger.error("Error occurred in " + callbackType + " callback, continuing anyway\u2026");
              logger.error(e);
            }
          }
          return ignore;
        };
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        var __add_14 = _$featureFlagDelegate_28.add, __clear_14 = _$featureFlagDelegate_28.clear, __merge_14 = _$featureFlagDelegate_28.merge;
        var SECONDARY_ENDPOINT_API_KEY_PREFIX = "00000";
        var SECONDARY_NOTIFY_ENDPOINT = "https://notify.bugsnag.smartbear.com";
        var SECONDARY_SESSIONS_ENDPOINT = "https://sessions.bugsnag.smartbear.com";
        var noop = function() {
        };
        var Client = /* @__PURE__ */ (function() {
          function Client2(configuration, schema2, internalPlugins, notifier) {
            var _this = this;
            if (schema2 === void 0) {
              schema2 = _$config_15.schema;
            }
            if (internalPlugins === void 0) {
              internalPlugins = [];
            }
            this._notifier = notifier;
            this._config = {};
            this._schema = schema2;
            this._delivery = {
              sendSession: noop,
              sendEvent: noop
            };
            this._logger = {
              debug: noop,
              info: noop,
              warn: noop,
              error: noop
            };
            this._plugins = {};
            this._breadcrumbs = [];
            this._session = null;
            this._metadata = {};
            this._featuresIndex = {};
            this._features = [];
            this._context = void 0;
            this._user = {};
            this._groupingDiscriminator = void 0;
            this._cbs = {
              e: [],
              s: [],
              sp: [],
              b: []
            };
            this.Client = Client2;
            this.Event = _$Event_16;
            this.Breadcrumb = _$Breadcrumb_13;
            this.Session = _$Session_37;
            this._config = this._configure(configuration, internalPlugins);
            _$map_26(internalPlugins.concat(this._config.plugins), function(pl) {
              if (pl) _this._loadPlugin(pl);
            });
            this._depth = 1;
            var self2 = this;
            var notify = this.notify;
            this.notify = function() {
              return notify.apply(self2, arguments);
            };
          }
          var _proto = Client2.prototype;
          _proto.addMetadata = function addMetadata(section, keyOrObj, maybeVal) {
            return _$metadataDelegate_32.add(this._metadata, section, keyOrObj, maybeVal);
          };
          _proto.getMetadata = function getMetadata(section, key) {
            return _$metadataDelegate_32.get(this._metadata, section, key);
          };
          _proto.clearMetadata = function clearMetadata(section, key) {
            return _$metadataDelegate_32.clear(this._metadata, section, key);
          };
          _proto.addFeatureFlag = function addFeatureFlag(name2, variant) {
            if (variant === void 0) {
              variant = null;
            }
            __add_14(this._features, this._featuresIndex, name2, variant);
          };
          _proto.addFeatureFlags = function addFeatureFlags(featureFlags) {
            __merge_14(this._features, featureFlags, this._featuresIndex);
          };
          _proto.clearFeatureFlag = function clearFeatureFlag(name2) {
            __clear_14(this._features, this._featuresIndex, name2);
          };
          _proto.clearFeatureFlags = function clearFeatureFlags() {
            this._features = [];
            this._featuresIndex = {};
          };
          _proto.getContext = function getContext() {
            return this._context;
          };
          _proto.setContext = function setContext(c) {
            this._context = c;
          };
          _proto.getGroupingDiscriminator = function getGroupingDiscriminator() {
            return this._groupingDiscriminator;
          };
          _proto.setGroupingDiscriminator = function setGroupingDiscriminator(value) {
            var previousValue = this._groupingDiscriminator;
            if (typeof value === "string" || value === null || value === void 0) this._groupingDiscriminator = value;
            return previousValue;
          };
          _proto._configure = function _configure(opts, internalPlugins) {
            var schema2 = _$reduce_27(internalPlugins, function(schema3, plugin) {
              if (plugin && plugin.configSchema) return _$assign_21({}, schema3, plugin.configSchema);
              return schema3;
            }, this._schema);
            if (!opts.endpoints) {
              opts.sendPayloadChecksums = "sendPayloadChecksums" in opts ? opts.sendPayloadChecksums : true;
            }
            var _reduce = _$reduce_27(_$keys_25(schema2), function(accum, key) {
              var defaultValue = schema2[key].defaultValue(opts[key]);
              if (opts[key] !== void 0) {
                var valid = schema2[key].validate(opts[key]);
                if (!valid) {
                  accum.errors[key] = schema2[key].message;
                  accum.config[key] = defaultValue;
                } else {
                  if (schema2[key].allowPartialObject) {
                    accum.config[key] = _$assign_21(defaultValue, opts[key]);
                  } else {
                    accum.config[key] = opts[key];
                  }
                }
              } else {
                accum.config[key] = defaultValue;
              }
              return accum;
            }, {
              errors: {},
              config: {}
            }), errors = _reduce.errors, config = _reduce.config;
            if (schema2.apiKey) {
              if (!config.apiKey) throw new Error("No Bugsnag API Key set");
              if (!/^[0-9a-f]{32}$/i.test(config.apiKey)) errors.apiKey = "should be a string of 32 hexadecimal characters";
              if (opts.endpoints === void 0 && config.apiKey.indexOf(SECONDARY_ENDPOINT_API_KEY_PREFIX) === 0) {
                config.endpoints = {
                  notify: SECONDARY_NOTIFY_ENDPOINT,
                  sessions: SECONDARY_SESSIONS_ENDPOINT
                };
              }
            }
            this._metadata = _$assign_21({}, config.metadata);
            __merge_14(this._features, config.featureFlags, this._featuresIndex);
            this._user = _$assign_21({}, config.user);
            this._context = config.context;
            if (config.logger) this._logger = config.logger;
            if (config.onError) this._cbs.e = this._cbs.e.concat(config.onError);
            if (config.onBreadcrumb) this._cbs.b = this._cbs.b.concat(config.onBreadcrumb);
            if (config.onSession) this._cbs.s = this._cbs.s.concat(config.onSession);
            if (_$keys_25(errors).length) {
              this._logger.warn(generateConfigErrorMessage(errors, opts));
            }
            return config;
          };
          _proto.getUser = function getUser() {
            return this._user;
          };
          _proto.setUser = function setUser(id, email, name2) {
            this._user = {
              id,
              email,
              name: name2
            };
          };
          _proto._loadPlugin = function _loadPlugin(plugin) {
            var result = plugin.load(this);
            if (plugin.name) this._plugins["~" + plugin.name + "~"] = result;
          };
          _proto.getPlugin = function getPlugin(name2) {
            return this._plugins["~" + name2 + "~"];
          };
          _proto._setDelivery = function _setDelivery(d) {
            this._delivery = d(this);
          };
          _proto.startSession = function startSession() {
            var session = new _$Session_37();
            session.app.releaseStage = this._config.releaseStage;
            session.app.version = this._config.appVersion;
            session.app.type = this._config.appType;
            session._user = _$assign_21({}, this._user);
            var ignore = _$syncCallbackRunner_33(this._cbs.s, session, "onSession", this._logger);
            if (ignore) {
              this._logger.debug("Session not started due to onSession callback");
              return this;
            }
            return this._sessionDelegate.startSession(this, session);
          };
          _proto.addOnError = function addOnError(fn, front) {
            if (front === void 0) {
              front = false;
            }
            this._cbs.e[front ? "unshift" : "push"](fn);
          };
          _proto.removeOnError = function removeOnError(fn) {
            this._cbs.e = _$filter_22(this._cbs.e, function(f) {
              return f !== fn;
            });
          };
          _proto._addOnSessionPayload = function _addOnSessionPayload(fn) {
            this._cbs.sp.push(fn);
          };
          _proto.addOnSession = function addOnSession(fn) {
            this._cbs.s.push(fn);
          };
          _proto.removeOnSession = function removeOnSession(fn) {
            this._cbs.s = _$filter_22(this._cbs.s, function(f) {
              return f !== fn;
            });
          };
          _proto.addOnBreadcrumb = function addOnBreadcrumb(fn, front) {
            if (front === void 0) {
              front = false;
            }
            this._cbs.b[front ? "unshift" : "push"](fn);
          };
          _proto.removeOnBreadcrumb = function removeOnBreadcrumb(fn) {
            this._cbs.b = _$filter_22(this._cbs.b, function(f) {
              return f !== fn;
            });
          };
          _proto.pauseSession = function pauseSession() {
            return this._sessionDelegate.pauseSession(this);
          };
          _proto.resumeSession = function resumeSession() {
            return this._sessionDelegate.resumeSession(this);
          };
          _proto.leaveBreadcrumb = function leaveBreadcrumb(message, metadata, type) {
            message = typeof message === "string" ? message : "";
            type = typeof type === "string" && _$includes_23(_$breadcrumbTypes_18, type) ? type : "manual";
            metadata = typeof metadata === "object" && metadata !== null ? metadata : {};
            if (!message) return;
            var crumb = new _$Breadcrumb_13(message, metadata, type);
            var ignore = _$syncCallbackRunner_33(this._cbs.b, crumb, "onBreadcrumb", this._logger);
            if (ignore) {
              this._logger.debug("Breadcrumb not attached due to onBreadcrumb callback");
              return;
            }
            this._breadcrumbs.push(crumb);
            if (this._breadcrumbs.length > this._config.maxBreadcrumbs) {
              this._breadcrumbs = this._breadcrumbs.slice(this._breadcrumbs.length - this._config.maxBreadcrumbs);
            }
          };
          _proto._isBreadcrumbTypeEnabled = function _isBreadcrumbTypeEnabled(type) {
            var types = this._config.enabledBreadcrumbTypes;
            return types === null || _$includes_23(types, type);
          };
          _proto.notify = function notify(maybeError, onError, postReportCallback) {
            if (postReportCallback === void 0) {
              postReportCallback = noop;
            }
            var event = _$Event_16.create(maybeError, true, void 0, "notify()", this._depth + 1, this._logger);
            this._notify(event, onError, postReportCallback);
          };
          _proto._notify = function _notify(event, onError, postReportCallback) {
            var _this2 = this;
            if (postReportCallback === void 0) {
              postReportCallback = noop;
            }
            event.app = _$assign_21({}, event.app, {
              releaseStage: this._config.releaseStage,
              version: this._config.appVersion,
              type: this._config.appType
            });
            event.context = event.context || this._context;
            event._metadata = _$assign_21({}, event._metadata, this._metadata);
            event._user = _$assign_21({}, event._user, this._user);
            event.breadcrumbs = this._breadcrumbs.slice();
            event.setGroupingDiscriminator(this._groupingDiscriminator);
            __merge_14(event._features, this._features, event._featuresIndex);
            if (this._config.enabledReleaseStages !== null && !_$includes_23(this._config.enabledReleaseStages, this._config.releaseStage)) {
              this._logger.warn("Event not sent due to releaseStage/enabledReleaseStages configuration");
              return postReportCallback(null, event);
            }
            var originalSeverity = event.severity;
            var onCallbackError = function(err) {
              _this2._logger.error("Error occurred in onError callback, continuing anyway\u2026");
              _this2._logger.error(err);
            };
            var callbacks = [].concat(this._cbs.e).concat(onError);
            _$callbackRunner_19(callbacks, event, onCallbackError, function(err, shouldSend) {
              if (err) onCallbackError(err);
              if (!shouldSend) {
                _this2._logger.debug("Event not sent due to onError callback");
                return postReportCallback(null, event);
              }
              if (_this2._isBreadcrumbTypeEnabled("error")) {
                Client2.prototype.leaveBreadcrumb.call(_this2, event.errors[0].errorClass, {
                  errorClass: event.errors[0].errorClass,
                  errorMessage: event.errors[0].errorMessage,
                  severity: event.severity
                }, "error");
              }
              if (originalSeverity !== event.severity) {
                event._handledState.severityReason = {
                  type: "userCallbackSetSeverity"
                };
              }
              if (event.unhandled !== event._handledState.unhandled) {
                event._handledState.severityReason.unhandledOverridden = true;
                event._handledState.unhandled = event.unhandled;
              }
              if (_this2._session) {
                _this2._session._track(event);
                event._session = _this2._session;
              }
              _this2._delivery.sendEvent({
                apiKey: event.apiKey || _this2._config.apiKey,
                notifier: _this2._notifier,
                events: [event]
              }, function(err2) {
                return postReportCallback(err2, event);
              });
            });
          };
          return Client2;
        })();
        var generateConfigErrorMessage = function(errors, rawInput) {
          var er = new Error("Invalid configuration\n" + _$map_26(_$keys_25(errors), function(key) {
            return "  - " + key + " " + errors[key] + ", got " + stringify(rawInput[key]);
          }).join("\n\n"));
          return er;
        };
        var stringify = function(val) {
          switch (typeof val) {
            case "string":
            case "number":
            case "object":
              return JSON.stringify(val);
            default:
              return String(val);
          }
        };
        var _$Client_14 = Client;
        function ___extends_11() {
          return ___extends_11 = Object.assign ? Object.assign.bind() : function(n) {
            for (var e = 1; e < arguments.length; e++) {
              var t = arguments[e];
              for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
            }
            return n;
          }, ___extends_11.apply(null, arguments);
        }
        var schema = _$config_15.schema;
        ;
        ;
        var _$config_11 = {
          releaseStage: _$assign_21({}, schema.releaseStage, {
            defaultValue: function() {
              if (/^localhost(:\d+)?$/.test(window.location.host)) return "development";
              return "production";
            }
          }),
          appType: ___extends_11({}, schema.appType, {
            defaultValue: function() {
              return "browser";
            }
          }),
          logger: _$assign_21({}, schema.logger, {
            defaultValue: function() {
              return (
                // set logger based on browser capability
                typeof console !== "undefined" && typeof console.debug === "function" ? getPrefixedConsole() : void 0
              );
            }
          })
        };
        var getPrefixedConsole = function() {
          var logger = {};
          var consoleLog = console.log;
          _$map_26(["debug", "info", "warn", "error"], function(method) {
            var consoleMethod = console[method];
            logger[method] = typeof consoleMethod === "function" ? consoleMethod.bind(console, "[bugsnag]") : consoleLog.bind(console, "[bugsnag]");
          });
          return logger;
        };
        var _$onerror_53 = function(win, component) {
          if (win === void 0) {
            win = window;
          }
          if (component === void 0) {
            component = "window onerror";
          }
          return {
            load: function(client) {
              if (!client._config.autoDetectErrors) return;
              if (!client._config.enabledErrorTypes.unhandledExceptions) return;
              function onerror(messageOrEvent, url2, lineNo, charNo, error) {
                if (lineNo === 0 && /Script error\.?/.test(messageOrEvent)) {
                  client._logger.warn("Ignoring cross-domain or eval script error. See docs: https://tinyurl.com/yy3rn63z");
                } else {
                  var handledState = {
                    severity: "error",
                    unhandled: true,
                    severityReason: {
                      type: "unhandledException"
                    }
                  };
                  var event;
                  if (error) {
                    event = client.Event.create(error, true, handledState, component, 1);
                    decorateStack(event.errors[0].stacktrace, url2, lineNo, charNo);
                  } else if (
                    // This complex case detects "error" events that are typically synthesised
                    // by jquery's trigger method (although can be created in other ways). In
                    // order to detect this:
                    // - the first argument (message) must exist and be an object (most likely it's a jQuery event)
                    // - the second argument (url) must either not exist or be something other than a string (if it
                    //    exists and is not a string, it'll be the extraParameters argument from jQuery's trigger()
                    //    function)
                    // - the third, fourth and fifth arguments must not exist (lineNo, charNo and error)
                    typeof messageOrEvent === "object" && messageOrEvent !== null && (!url2 || typeof url2 !== "string") && !lineNo && !charNo && !error
                  ) {
                    var name2 = messageOrEvent.type ? "Event: " + messageOrEvent.type : "Error";
                    var message = messageOrEvent.message || messageOrEvent.detail || "";
                    event = client.Event.create({
                      name: name2,
                      message
                    }, true, handledState, component, 1);
                    event.originalError = messageOrEvent;
                    event.addMetadata(component, {
                      event: messageOrEvent,
                      extraParameters: url2
                    });
                  } else {
                    event = client.Event.create(messageOrEvent, true, handledState, component, 1);
                    decorateStack(event.errors[0].stacktrace, url2, lineNo, charNo);
                  }
                  client._notify(event);
                }
                try {
                  prevOnError.apply(this, arguments);
                } catch (e) {
                }
              }
              var prevOnError = win.onerror;
              win.onerror = onerror;
            }
          };
        };
        var decorateStack = function(stack, url2, lineNo, charNo) {
          if (!stack[0]) stack.push({});
          var culprit = stack[0];
          if (!culprit.file && typeof url2 === "string") culprit.file = url2;
          if (!culprit.lineNumber && isActualNumber(lineNo)) culprit.lineNumber = lineNo;
          if (!culprit.columnNumber) {
            if (isActualNumber(charNo)) {
              culprit.columnNumber = charNo;
            } else if (window.event && isActualNumber(window.event.errorCharacter)) {
              culprit.columnNumber = window.event.errorCharacter;
            }
          }
        };
        var isActualNumber = function(n) {
          return typeof n === "number" && String.call(n) !== "NaN";
        };
        ;
        ;
        var _listener;
        var _$unhandledRejection_54 = function(win) {
          if (win === void 0) {
            win = window;
          }
          var plugin = {
            load: function(client) {
              if (!client._config.autoDetectErrors || !client._config.enabledErrorTypes.unhandledRejections) return;
              var listener = function(evt) {
                var error = evt.reason;
                var isBluebird = false;
                try {
                  if (evt.detail && evt.detail.reason) {
                    error = evt.detail.reason;
                    isBluebird = true;
                  }
                } catch (e) {
                }
                var unhandled = !client._config.reportUnhandledPromiseRejectionsAsHandled;
                var event = client.Event.create(error, false, {
                  severity: "error",
                  unhandled,
                  severityReason: {
                    type: "unhandledPromiseRejection"
                  }
                }, "unhandledrejection handler", 1, client._logger);
                if (isBluebird) {
                  _$map_26(event.errors[0].stacktrace, fixBluebirdStacktrace(error));
                }
                client._notify(event, function(event2) {
                  if (_$iserror_30(event2.originalError) && !event2.originalError.stack) {
                    var _event$addMetadata;
                    event2.addMetadata("unhandledRejection handler", (_event$addMetadata = {}, _event$addMetadata[Object.prototype.toString.call(event2.originalError)] = {
                      name: event2.originalError.name,
                      message: event2.originalError.message,
                      code: event2.originalError.code
                    }, _event$addMetadata));
                  }
                });
              };
              if ("addEventListener" in win) {
                win.addEventListener("unhandledrejection", listener);
              } else {
                win.onunhandledrejection = function(reason, promise) {
                  listener({
                    detail: {
                      reason,
                      promise
                    }
                  });
                };
              }
              _listener = listener;
            }
          };
          if (false) {
            plugin.destroy = function(win2) {
              if (win2 === void 0) {
                win2 = window;
              }
              if (_listener) {
                if ("addEventListener" in win2) {
                  win2.removeEventListener("unhandledrejection", _listener);
                } else {
                  win2.onunhandledrejection = null;
                }
              }
              _listener = null;
            };
          }
          return plugin;
        };
        var fixBluebirdStacktrace = function(error) {
          return function(frame) {
            if (frame.file === error.toString()) return;
            if (frame.method) {
              frame.method = frame.method.replace(/^\s+/, "");
            }
          };
        };
        var appStart = /* @__PURE__ */ new Date();
        var reset = function() {
          appStart = /* @__PURE__ */ new Date();
        };
        var _$app_40 = {
          name: "appDuration",
          load: function(client) {
            client.addOnError(function(event) {
              var now = /* @__PURE__ */ new Date();
              event.app.duration = now - appStart;
            }, true);
            return {
              reset
            };
          }
        };
        ;
        var BUGSNAG_ANONYMOUS_ID_KEY = "bugsnag-anonymous-id";
        ;
        var getDeviceId = function(win) {
          try {
            var storage = win.localStorage;
            var id = storage.getItem(BUGSNAG_ANONYMOUS_ID_KEY);
            if (id && _$cuid_1.isCuid(id)) {
              return id;
            }
            id = _$cuid_1();
            storage.setItem(BUGSNAG_ANONYMOUS_ID_KEY, id);
            return id;
          } catch (err) {
          }
        };
        var _$device_42 = function(nav, win) {
          if (nav === void 0) {
            nav = navigator;
          }
          if (win === void 0) {
            win = window;
          }
          return {
            load: function(client) {
              var device = {
                locale: nav.browserLanguage || nav.systemLanguage || nav.userLanguage || nav.language,
                userAgent: nav.userAgent
              };
              if (win && win.screen && win.screen.orientation && win.screen.orientation.type) {
                device.orientation = win.screen.orientation.type;
              } else if (win && win.document) {
                device.orientation = win.document.documentElement.clientWidth > win.document.documentElement.clientHeight ? "landscape" : "portrait";
              }
              if (client._config.generateAnonymousId) {
                device.id = getDeviceId(win);
              }
              client.addOnSession(function(session) {
                session.device = _$assign_21({}, session.device, device);
                if (!client._config.collectUserIp) setDefaultUserId(session);
              });
              client.addOnError(function(event) {
                event.device = _$assign_21({}, event.device, device, {
                  time: /* @__PURE__ */ new Date()
                });
                if (!client._config.collectUserIp) setDefaultUserId(event);
              }, true);
            },
            configSchema: {
              generateAnonymousId: {
                validate: function(value) {
                  return value === true || value === false;
                },
                defaultValue: function() {
                  return true;
                },
                message: "should be true|false"
              }
            }
          };
        };
        var setDefaultUserId = function(eventOrSession) {
          var user = eventOrSession.getUser();
          if (!user || !user.id) {
            eventOrSession.setUser(eventOrSession.device.id);
          }
        };
        var _$context_41 = function(win) {
          if (win === void 0) {
            win = window;
          }
          return {
            load: function(client) {
              client.addOnError(function(event) {
                if (event.context !== void 0) return;
                event.context = win.location.pathname;
              }, true);
            }
          };
        };
        ;
        var _$request_43 = function(win) {
          if (win === void 0) {
            win = window;
          }
          return {
            load: function(client) {
              client.addOnError(function(event) {
                if (event.request && event.request.url) return;
                event.request = _$assign_21({}, event.request, {
                  url: win.location.href
                });
              }, true);
            }
          };
        };
        ;
        var _$throttle_51 = {
          load: function(client) {
            var n = 0;
            client.addOnError(function(event) {
              if (n >= client._config.maxEvents) {
                client._logger.warn("Cancelling event send due to maxEvents per session limit of " + client._config.maxEvents + " being reached");
                return false;
              }
              n++;
            });
            client.resetEventCount = function() {
              n = 0;
            };
          },
          configSchema: {
            maxEvents: {
              defaultValue: function() {
                return 10;
              },
              message: "should be a positive integer \u2264100",
              validate: function(val) {
                return _$intRange_34(1, 100)(val);
              }
            }
          }
        };
        var _$consoleBreadcrumbs_46 = {};
        ;
        ;
        ;
        _$consoleBreadcrumbs_46.load = function(client) {
          var isDev = /^(local-)?dev(elopment)?$/.test(client._config.releaseStage);
          if (isDev || !client._isBreadcrumbTypeEnabled("log")) return;
          _$map_26(CONSOLE_LOG_METHODS, function(method) {
            var original = console[method];
            console[method] = function() {
              for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
                args[_key] = arguments[_key];
              }
              client.leaveBreadcrumb("Console output", _$reduce_27(args, function(accum, arg, i) {
                var stringified = "[Unknown value]";
                try {
                  stringified = String(arg);
                } catch (e) {
                }
                if (stringified === "[object Object]") {
                  try {
                    stringified = JSON.stringify(arg);
                  } catch (e) {
                  }
                }
                accum["[" + i + "]"] = stringified;
                return accum;
              }, {
                severity: method.indexOf("group") === 0 ? "log" : method
              }), "log");
              original.apply(console, args);
            };
            console[method]._restore = function() {
              console[method] = original;
            };
          });
        };
        if (false) {
          _$consoleBreadcrumbs_46.destroy = function() {
            return CONSOLE_LOG_METHODS.forEach(function(method) {
              if (typeof console[method]._restore === "function") console[method]._restore();
            });
          };
        }
        var CONSOLE_LOG_METHODS = _$filter_22(["log", "debug", "info", "warn", "error"], function(method) {
          return typeof console !== "undefined" && typeof console[method] === "function";
        });
        var RequestTracker = /* @__PURE__ */ (function() {
          function RequestTracker2() {
            this.callbacks = [];
          }
          var _proto = RequestTracker2.prototype;
          _proto.onStart = function onStart(callback) {
            if (typeof callback !== "function") {
              throw new Error("RequestTracker onStart callback must be a function");
            }
            this.callbacks.push(callback);
          };
          _proto.start = function start(context) {
            var results = this.callbacks.map(function(callback) {
              try {
                return callback(context);
              } catch (error) {
                console.error("RequestTracker callback error:", error);
                return null;
              }
            }).filter(function(result) {
              return result && typeof result === "object";
            });
            return {
              onRequestEnd: function(endContext) {
                results.forEach(function(result) {
                  if (typeof result.onRequestEnd === "function") {
                    try {
                      result.onRequestEnd(endContext);
                    } catch (error) {
                      console.error("RequestTracker onRequestEnd callback error:", error);
                    }
                  }
                });
              },
              extraRequestHeaders: results.map(function(result) {
                return result.extraRequestHeaders;
              }).filter(function(headers) {
                return headers && typeof headers === "object";
              }).reduce(function(combined, headers) {
                return Object.assign(combined, headers);
              }, {})
            };
          };
          _proto._reset = function _reset() {
            this.callbacks = [];
          };
          return RequestTracker2;
        })();
        var _$RequestTracker_58 = RequestTracker;
        var _$headersToObject_57 = function(headers) {
          if (!headers) return {};
          var obj = {};
          if (typeof headers.entries === "function") {
            var iterator = headers.entries();
            var entry = iterator.next();
            while (!entry.done) {
              var _entry$value = entry.value, key = _entry$value[0], value = _entry$value[1];
              obj[key] = value;
              entry = iterator.next();
            }
          } else if (headers.forEach) {
            headers.forEach(function(value2, key2) {
              obj[key2] = value2;
            });
          }
          return obj;
        };
        ;
        ;
        function createFetchTracker(global2, options) {
          if (options === void 0) {
            options = {};
          }
          if (!("fetch" in global2) || global2.fetch.polyfill) return;
          if (!global2.__bugsnag_fetch_tracker__) {
            var tracker = new _$RequestTracker_58();
            var originalFetch = global2.fetch;
            global2.fetch = function wrappedFetch(urlOrRequest, options2) {
              if (options2 === void 0) {
                options2 = {};
              }
              var url2 = null;
              var method = "GET";
              if (urlOrRequest && typeof urlOrRequest === "object") {
                url2 = urlOrRequest.url;
                if (options2 && "method" in options2) {
                  method = options2.method;
                } else if (urlOrRequest && "method" in urlOrRequest) {
                  method = urlOrRequest.method;
                }
              } else {
                url2 = urlOrRequest;
                if (options2 && "method" in options2) {
                  method = options2.method;
                }
              }
              if (method === void 0) {
                method = "GET";
              }
              var requestHeaders = {};
              if (options2 && options2.headers) {
                if (options2.headers instanceof Headers) {
                  requestHeaders = _$headersToObject_57(options2.headers);
                } else if (typeof options2.headers === "object") {
                  requestHeaders = options2.headers;
                }
              }
              var startTime = Date.now();
              var context = {
                url: String(url2),
                method: String(method),
                startTime,
                type: "fetch",
                input: urlOrRequest,
                headers: requestHeaders,
                body: options2 ? options2.body : void 0
              };
              var _tracker$start = tracker.start(context), onRequestEnd = _tracker$start.onRequestEnd;
              return originalFetch.call.apply(originalFetch, [this].concat(Array.prototype.slice.call(arguments))).then(function(response) {
                onRequestEnd({
                  endTime: Date.now(),
                  status: response.status,
                  state: "success",
                  headers: _$headersToObject_57(response.headers)
                });
                return response;
              }, function(error) {
                onRequestEnd({
                  endTime: Date.now(),
                  state: "error",
                  error
                });
                throw error;
              });
            };
            global2.__bugsnag_fetch_tracker__ = tracker;
            if (false) {
              tracker._restore = function() {
                global2.fetch = originalFetch;
                delete global2.__bugsnag_fetch_tracker__;
              };
            }
          }
          return global2.__bugsnag_fetch_tracker__;
        }
        var _$createFetchTracker_56 = createFetchTracker;
        var _$xhrHeaderStringToObject_60 = function(headersString) {
          if (!headersString) return {};
          var arr = headersString.trim().split(/[\r\n]+/);
          var headerMap = {};
          arr.forEach(function(line) {
            var parts = line.split(": ");
            var header = parts.shift();
            var value = parts.join(": ");
            headerMap[header] = value;
          });
          return headerMap;
        };
        var _$xhrResponseParser_61 = function xhrResponseParser(_ref) {
          var response = _ref.response, responseType = _ref.responseType;
          if (response === null || response === void 0) {
            return void 0;
          }
          switch (responseType) {
            case "arraybuffer":
            case "blob":
              return "[Binary Data]";
            case "document":
              return "[Document]";
            case "json":
              try {
                return JSON.stringify(response);
              } catch (e) {
                return "[Unserializable JSON]";
              }
            case "text":
            case "":
            default:
              return String(response);
          }
        };
        ;
        ;
        ;
        function createXhrTracker(global2, options) {
          if (options === void 0) {
            options = {};
          }
          if (!("addEventListener" in global2.XMLHttpRequest.prototype) || !("WeakMap" in global2)) return;
          if (!global2.__bugsnag_xhr_tracker__) {
            var tracker = new _$RequestTracker_58();
            var trackedRequests = /* @__PURE__ */ new WeakMap();
            var requestHandlers = /* @__PURE__ */ new WeakMap();
            var originalOpen = global2.XMLHttpRequest.prototype.open;
            var originalSend = global2.XMLHttpRequest.prototype.send;
            var originalSetRequestHeader = global2.XMLHttpRequest.prototype.setRequestHeader;
            global2.XMLHttpRequest.prototype.open = function open(method, url2) {
              if (this) {
                trackedRequests.set(this, {
                  method: String(method),
                  url: String(url2)
                });
              }
              originalOpen.apply(this, arguments);
            };
            global2.XMLHttpRequest.prototype.setRequestHeader = function setRequestHeader(header, value) {
              if (this) {
                var requestData = trackedRequests.get(this);
                if (requestData) {
                  requestData.headers = requestData.headers || {};
                  requestData.headers[String(header)] = (requestData.headers[String(header)] || "") + String(value);
                }
              }
              originalSetRequestHeader.apply(this, arguments);
            };
            global2.XMLHttpRequest.prototype.send = function send(body) {
              var _this = this;
              var requestData = trackedRequests.get(this);
              if (requestData) {
                var listeners = requestHandlers.get(this);
                if (listeners) {
                  this.removeEventListener("load", listeners.load);
                  this.removeEventListener("error", listeners.error);
                }
                var startTime = Date.now();
                var context = {
                  url: requestData.url,
                  method: requestData.method,
                  startTime,
                  type: "xmlhttprequest",
                  body,
                  headers: requestData.headers
                };
                var _tracker$start = tracker.start(context), onRequestEnd = _tracker$start.onRequestEnd;
                var getResponseHeaders = function() {
                  return _$xhrHeaderStringToObject_60(_this.getAllResponseHeaders());
                };
                var handleLoad = function() {
                  onRequestEnd({
                    endTime: Date.now(),
                    status: _this.status,
                    state: "success",
                    headers: getResponseHeaders(),
                    body: _$xhrResponseParser_61(_this)
                  });
                };
                var handleError = function() {
                  onRequestEnd({
                    endTime: Date.now(),
                    state: "error",
                    headers: getResponseHeaders(),
                    body: _$xhrResponseParser_61(_this)
                  });
                };
                this.addEventListener("load", handleLoad);
                this.addEventListener("error", handleError);
                if (this) {
                  requestHandlers.set(this, {
                    load: handleLoad,
                    error: handleError
                  });
                }
              }
              originalSend.apply(this, arguments);
            };
            global2.__bugsnag_xhr_tracker__ = tracker;
            if (false) {
              tracker._restore = function() {
                global2.XMLHttpRequest.prototype.open = originalOpen;
                global2.XMLHttpRequest.prototype.send = originalSend;
                global2.XMLHttpRequest.prototype.setRequestHeader = originalSetRequestHeader;
                delete global2.__bugsnag_xhr_tracker__;
              };
            }
          }
          return global2.__bugsnag_xhr_tracker__;
        }
        var _$createXhrTracker_62 = createXhrTracker;
        ;
        function shouldIgnoreUrl(url2, ignoredUrls) {
          if (ignoredUrls === void 0) {
            ignoredUrls = [];
          }
          if (!url2 || typeof url2 !== "string") return true;
          var urlWithoutQuery = url2.replace(/\?.*$/, "");
          return _$includes_23(ignoredUrls, urlWithoutQuery);
        }
        function createUrlFilter(client, additionalIgnoredUrls) {
          if (additionalIgnoredUrls === void 0) {
            additionalIgnoredUrls = [];
          }
          var ignoredUrls = [client._config.endpoints.notify, client._config.endpoints.sessions].concat(additionalIgnoredUrls).filter(Boolean);
          return function(url2) {
            return shouldIgnoreUrl(url2, ignoredUrls);
          };
        }
        function getDuration(startTime) {
          return startTime && Date.now() - startTime;
        }
        var _$urlHelpers_59 = {
          shouldIgnoreUrl,
          createUrlFilter,
          getDuration
        };
        var BREADCRUMB_TYPE = "request";
        var _$networkBreadcrumbs_50 = function(_ignoredUrls, win) {
          if (_ignoredUrls === void 0) {
            _ignoredUrls = [];
          }
          if (win === void 0) {
            win = window;
          }
          var restoreFunctions = [];
          var plugin = {
            load: function(client) {
              if (!client._isBreadcrumbTypeEnabled("request")) return;
              var requestTrackerPlugin = client.getPlugin("requestTracker");
              if (!requestTrackerPlugin) {
                try {
                  var _require = _$requestTracker_55({}), createRequestTrackerPlugin = _require.createRequestTrackerPlugin;
                  var trackerPlugin = createRequestTrackerPlugin(_ignoredUrls, win);
                  client._loadPlugin(trackerPlugin);
                  requestTrackerPlugin = client.getPlugin("requestTracker");
                } catch (error) {
                  client._logger.warn("Failed to auto-load request tracker, falling back to direct monkey-patching:", error.message);
                }
              }
              if (requestTrackerPlugin) {
                return useSharedRequestTracker(requestTrackerPlugin);
              }
              function useSharedRequestTracker(trackerPlugin2) {
                var fetchTracker = trackerPlugin2.fetchTracker, xhrTracker = trackerPlugin2.xhrTracker, urlFilter = trackerPlugin2.urlFilter, getDuration2 = trackerPlugin2.getDuration;
                var handleRequest = function(startContext) {
                  if (urlFilter(startContext.url)) return;
                  return {
                    onRequestEnd: function(response) {
                      var duration = getDuration2(startContext.startTime);
                      var metadata = {
                        method: startContext.method,
                        status: response.status,
                        url: startContext.url,
                        duration
                      };
                      var request = startContext.type === "fetch" ? "fetch()" : "XMLHttpRequest";
                      if (response.state === "error") {
                        client.leaveBreadcrumb(request + " error", {
                          method: startContext.method,
                          url: startContext.url,
                          duration
                        }, BREADCRUMB_TYPE);
                      } else if (response.status >= 400) {
                        client.leaveBreadcrumb(request + " failed", metadata, BREADCRUMB_TYPE);
                      } else {
                        client.leaveBreadcrumb(request + " succeeded", metadata, BREADCRUMB_TYPE);
                      }
                    }
                  };
                };
                if (fetchTracker) {
                  fetchTracker.onStart(handleRequest);
                  restoreFunctions.push(fetchTracker._restore);
                }
                if (xhrTracker) {
                  xhrTracker.onStart(handleRequest);
                  restoreFunctions.push(xhrTracker._restore);
                }
              }
            }
          };
          if (false) {
            plugin.destroy = function() {
              restoreFunctions.forEach(function(fn) {
                return fn();
              });
              restoreFunctions = [];
            };
          }
          return plugin;
        };
        var _$navigationBreadcrumbs_49 = {};
        _$navigationBreadcrumbs_49 = function(win) {
          if (win === void 0) {
            win = window;
          }
          var plugin = {
            load: function(client) {
              if (!("addEventListener" in win)) return;
              if (!client._isBreadcrumbTypeEnabled("navigation")) return;
              var drop = function(name2) {
                return function() {
                  return client.leaveBreadcrumb(name2, {}, "navigation");
                };
              };
              win.addEventListener("pagehide", drop("Page hidden"), true);
              win.addEventListener("pageshow", drop("Page shown"), true);
              win.addEventListener("load", drop("Page loaded"), true);
              win.document.addEventListener("DOMContentLoaded", drop("DOMContentLoaded"), true);
              win.addEventListener("load", function() {
                return win.addEventListener("popstate", drop("Navigated back"), true);
              });
              win.addEventListener("hashchange", function(event) {
                var metadata = event.oldURL ? {
                  from: relativeLocation(event.oldURL, win),
                  to: relativeLocation(event.newURL, win),
                  state: getCurrentState(win)
                } : {
                  to: relativeLocation(win.location.href, win)
                };
                client.leaveBreadcrumb("Hash changed", metadata, "navigation");
              }, true);
              if (win.history.pushState) wrapHistoryFn(client, win.history, "pushState", win, true);
              if (win.history.replaceState) wrapHistoryFn(client, win.history, "replaceState", win);
            }
          };
          if (false) {
            plugin.destroy = function(win2) {
              if (win2 === void 0) {
                win2 = window;
              }
              win2.history.replaceState._restore();
              win2.history.pushState._restore();
            };
          }
          return plugin;
        };
        if (false) {
          _$navigationBreadcrumbs_49.destroy = function(win) {
            if (win === void 0) {
              win = window;
            }
            win.history.replaceState._restore();
            win.history.pushState._restore();
          };
        }
        var relativeLocation = function(url2, win) {
          var a = win.document.createElement("A");
          a.href = url2;
          return "" + a.pathname + a.search + a.hash;
        };
        var stateChangeToMetadata = function(win, state, title, url2) {
          var currentPath = relativeLocation(win.location.href, win);
          return {
            title,
            state,
            prevState: getCurrentState(win),
            to: url2 || currentPath,
            from: currentPath
          };
        };
        var wrapHistoryFn = function(client, target, fn, win, resetEventCount) {
          if (resetEventCount === void 0) {
            resetEventCount = false;
          }
          var orig = target[fn];
          target[fn] = function(state, title, url2) {
            client.leaveBreadcrumb("History " + fn, stateChangeToMetadata(win, state, title, url2), "navigation");
            if (resetEventCount && typeof client.resetEventCount === "function") client.resetEventCount();
            orig.apply(target, [state, title].concat(url2 !== void 0 ? url2 : []));
          };
          if (false) {
            target[fn]._restore = function() {
              target[fn] = orig;
            };
          }
        };
        var getCurrentState = function(win) {
          try {
            return win.history.state;
          } catch (e) {
          }
        };
        var _$interactionBreadcrumbs_48 = function(win) {
          if (win === void 0) {
            win = window;
          }
          return {
            load: function(client) {
              if (!("addEventListener" in win)) return;
              if (!client._isBreadcrumbTypeEnabled("user")) return;
              win.addEventListener("click", function(event) {
                var targetText, targetSelector;
                try {
                  targetText = getNodeText(event.target);
                  targetSelector = getNodeSelector(event.target, win);
                } catch (e) {
                  targetText = "[hidden]";
                  targetSelector = "[hidden]";
                  client._logger.error("Cross domain error when tracking click event. See docs: https://tinyurl.com/yy3rn63z");
                }
                client.leaveBreadcrumb("UI click", {
                  targetText,
                  targetSelector
                }, "user");
              }, true);
            }
          };
        };
        var trim = /^\s*([^\s][\s\S]{0,139}[^\s])?\s*/;
        function getNodeText(el) {
          var text = el.textContent || el.innerText || "";
          if (!text && (el.type === "submit" || el.type === "button")) {
            text = el.value;
          }
          text = text.replace(trim, "$1");
          if (text.length > 140) {
            return text.slice(0, 135) + "(...)";
          }
          return text;
        }
        function getNodeSelector(el, win) {
          var parts = [el.tagName];
          if (el.id) parts.push("#" + el.id);
          if (el.className && el.className.length) parts.push("." + el.className.split(" ").join("."));
          if (!win.document.querySelectorAll || !Array.prototype.indexOf) return parts.join("");
          try {
            if (win.document.querySelectorAll(parts.join("")).length === 1) return parts.join("");
          } catch (e) {
            return parts.join("");
          }
          if (el.parentNode.childNodes.length > 1) {
            var index = Array.prototype.indexOf.call(el.parentNode.childNodes, el) + 1;
            parts.push(":nth-child(" + index + ")");
          }
          if (win.document.querySelectorAll(parts.join("")).length === 1) return parts.join("");
          if (el.parentNode) return getNodeSelector(el.parentNode, win) + " > " + parts.join("");
          return parts.join("");
        }
        ;
        ;
        ;
        var MAX_LINE_LENGTH = 200;
        var MAX_SCRIPT_LENGTH = 5e5;
        var _$inlineScriptContent_47 = function(doc, win) {
          if (doc === void 0) {
            doc = document;
          }
          if (win === void 0) {
            win = window;
          }
          return {
            load: function(client) {
              if (!client._config.trackInlineScripts) return;
              var originalLocation = win.location.href;
              var html = "";
              var isOldIe = !!doc.attachEvent;
              var DOMContentLoaded = isOldIe ? doc.readyState === "complete" : doc.readyState !== "loading";
              var getHtml = function() {
                return doc.documentElement.outerHTML;
              };
              html = getHtml();
              var prev = doc.onreadystatechange;
              doc.onreadystatechange = function() {
                if (doc.readyState === "interactive") {
                  html = getHtml();
                  DOMContentLoaded = true;
                }
                try {
                  prev.apply(this, arguments);
                } catch (e) {
                }
              };
              var _lastScript = null;
              var updateLastScript = function(script) {
                _lastScript = script;
              };
              var getCurrentScript = function() {
                var script = doc.currentScript || _lastScript;
                if (!script && !DOMContentLoaded) {
                  var scripts = doc.scripts || doc.getElementsByTagName("script");
                  script = scripts[scripts.length - 1];
                }
                return script;
              };
              var addSurroundingCode = function(lineNumber) {
                if (!DOMContentLoaded || !html) html = getHtml();
                var htmlLines = ["<!-- DOC START -->"].concat(html.split("\n"));
                var zeroBasedLine = lineNumber - 1;
                var start = Math.max(zeroBasedLine - 3, 0);
                var end = Math.min(zeroBasedLine + 3, htmlLines.length);
                return _$reduce_27(htmlLines.slice(start, end), function(accum, line, i) {
                  accum[start + 1 + i] = line.length <= MAX_LINE_LENGTH ? line : line.substr(0, MAX_LINE_LENGTH);
                  return accum;
                }, {});
              };
              client.addOnError(function(event) {
                event.errors[0].stacktrace = _$filter_22(event.errors[0].stacktrace, function(f) {
                  return !/__trace__$/.test(f.method);
                });
                var frame = event.errors[0].stacktrace[0];
                var cleanUrl = function(url2) {
                  return url2.replace(/#.*$/, "").replace(/\?.*$/, "");
                };
                if (frame && frame.file && cleanUrl(frame.file) !== cleanUrl(originalLocation)) return;
                var currentScript = getCurrentScript();
                if (currentScript) {
                  var content = currentScript.innerHTML;
                  event.addMetadata("script", "content", content.length <= MAX_SCRIPT_LENGTH ? content : content.substr(0, MAX_SCRIPT_LENGTH));
                  if (frame && frame.lineNumber) {
                    frame.code = addSurroundingCode(frame.lineNumber);
                  }
                }
              }, true);
              var _map = _$map_26(["setTimeout", "setInterval", "setImmediate", "requestAnimationFrame"], function(fn) {
                return __proxy(win, fn, function(original) {
                  return __traceOriginalScript(original, function(args) {
                    return {
                      get: function() {
                        return args[0];
                      },
                      replace: function(fn2) {
                        args[0] = fn2;
                      }
                    };
                  });
                });
              }), _setTimeout = _map[0];
              _$map_26(["EventTarget", "Window", "Node", "ApplicationCache", "AudioTrackList", "ChannelMergerNode", "CryptoOperation", "EventSource", "FileReader", "HTMLUnknownElement", "IDBDatabase", "IDBRequest", "IDBTransaction", "KeyOperation", "MediaController", "MessagePort", "ModalWindow", "Notification", "SVGElementInstance", "Screen", "TextTrack", "TextTrackCue", "TextTrackList", "WebSocket", "WebSocketWorker", "Worker", "XMLHttpRequest", "XMLHttpRequestEventTarget", "XMLHttpRequestUpload", "MediaSource", "MediaRecorder", "MediaStream", "ServiceWorker", "ServiceWorkerContainer", "ServiceWorkerRegistration", "BroadcastChannel", "RTCPeerConnection", "RTCDataChannel", "AbortSignal", "MediaQueryList", "ShadowRoot", "FontFaceSet", "Animation", "PermissionStatus", "PaymentRequest", "VideoTrackList"], function(o) {
                if (!win[o] || !win[o].prototype || !Object.prototype.hasOwnProperty.call(win[o].prototype, "addEventListener")) return;
                __proxy(win[o].prototype, "addEventListener", function(original) {
                  return __traceOriginalScript(original, eventTargetCallbackAccessor);
                });
                __proxy(win[o].prototype, "removeEventListener", function(original) {
                  return __traceOriginalScript(original, eventTargetCallbackAccessor, true);
                });
              });
              function __traceOriginalScript(fn, callbackAccessor, alsoCallOriginal) {
                if (alsoCallOriginal === void 0) {
                  alsoCallOriginal = false;
                }
                return function() {
                  for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
                    args[_key] = arguments[_key];
                  }
                  try {
                    var cba = callbackAccessor(args);
                    var cb = cba.get();
                    if (alsoCallOriginal) fn.apply(this, args);
                    if (typeof cb !== "function") return fn.apply(this, args);
                    if (cb.__trace__) {
                      cba.replace(cb.__trace__);
                    } else {
                      var script = getCurrentScript();
                      cb.__trace__ = function __trace__() {
                        updateLastScript(script);
                        _setTimeout(function() {
                          updateLastScript(null);
                        }, 0);
                        for (var _len2 = arguments.length, cbArgs = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
                          cbArgs[_key2] = arguments[_key2];
                        }
                        var ret = cb.apply(this, cbArgs);
                        updateLastScript(null);
                        return ret;
                      };
                      cb.__trace__.__trace__ = cb.__trace__;
                      cba.replace(cb.__trace__);
                    }
                  } catch (e) {
                  }
                  if (fn.apply) return fn.apply(this, args);
                  switch (args.length) {
                    case 1:
                      return fn(args[0]);
                    case 2:
                      return fn(args[0], args[1]);
                    default:
                      return fn();
                  }
                };
              }
            },
            configSchema: {
              trackInlineScripts: {
                validate: function(value) {
                  return value === true || value === false;
                },
                defaultValue: function() {
                  return true;
                },
                message: "should be true|false"
              }
            }
          };
        };
        function __proxy(host, name2, replacer) {
          var original = host[name2];
          if (!original) return original;
          var replacement = replacer(original);
          host[name2] = replacement;
          return original;
        }
        function eventTargetCallbackAccessor(args) {
          var isEventHandlerObj = !!args[1] && typeof args[1].handleEvent === "function";
          return {
            get: function() {
              return isEventHandlerObj ? args[1].handleEvent : args[1];
            },
            replace: function(fn) {
              if (isEventHandlerObj) {
                args[1].handleEvent = fn;
              } else {
                args[1] = fn;
              }
            }
          };
        }
        ;
        var _$session_44 = {
          load: function(client) {
            client._sessionDelegate = sessionDelegate;
          }
        };
        var sessionDelegate = {
          startSession: function(client, session) {
            var sessionClient = client;
            sessionClient._session = session;
            sessionClient._pausedSession = null;
            if (sessionClient._config.enabledReleaseStages !== null && !_$includes_23(sessionClient._config.enabledReleaseStages, sessionClient._config.releaseStage)) {
              sessionClient._logger.warn("Session not sent due to releaseStage/enabledReleaseStages configuration");
              return sessionClient;
            }
            sessionClient._delivery.sendSession({
              notifier: sessionClient._notifier,
              device: session.device,
              app: session.app,
              sessions: [{
                id: session.id,
                startedAt: session.startedAt,
                user: session._user
              }]
            });
            return sessionClient;
          },
          resumeSession: function(client) {
            if (client._session) {
              return client;
            }
            if (client._pausedSession) {
              client._session = client._pausedSession;
              client._pausedSession = null;
              return client;
            }
            return client.startSession();
          },
          pauseSession: function(client) {
            client._pausedSession = client._session;
            client._session = null;
          }
        };
        ;
        var _$clientIp_45 = {
          load: function(client) {
            if (client._config.collectUserIp) return;
            client.addOnError(function(event) {
              if (event._user && typeof event._user.id === "undefined") delete event._user.id;
              event._user = _$assign_21({
                id: "[REDACTED]"
              }, event._user);
              event.request = _$assign_21({
                clientIp: "[REDACTED]"
              }, event.request);
            });
          },
          configSchema: {
            collectUserIp: {
              defaultValue: function() {
                return true;
              },
              message: "should be true|false",
              validate: function(value) {
                return value === true || value === false;
              }
            }
          }
        };
        var _$stripQueryString_52 = {};
        ;
        ;
        _$stripQueryString_52 = {
          load: function(client) {
            client.addOnError(function(event) {
              var allFrames = _$reduce_27(event.errors, function(accum, er) {
                return accum.concat(er.stacktrace);
              }, []);
              _$map_26(allFrames, function(frame) {
                frame.file = strip(frame.file);
              });
            });
          }
        };
        var strip = _$stripQueryString_52._strip = function(str) {
          return typeof str === "string" ? str.replace(/\?.*$/, "").replace(/#.*$/, "") : str;
        };
        var _$jsonPayload_31 = {};
        ;
        var EVENT_REDACTION_PATHS = ["events.[].metaData", "events.[].breadcrumbs.[].metaData", "events.[].request", "events.[].response"];
        _$jsonPayload_31.event = function(event, redactedKeys) {
          var payload = _$safeJsonStringify_6(event, null, null, {
            redactedPaths: EVENT_REDACTION_PATHS,
            redactedKeys
          });
          if (payload.length > 1e6) {
            event.events[0]._metadata = {
              notifier: "WARNING!\nSerialized payload was " + payload.length / 1e6 + "MB (limit = 1MB)\nmetadata was removed"
            };
            payload = _$safeJsonStringify_6(event, null, null, {
              redactedPaths: EVENT_REDACTION_PATHS,
              redactedKeys
            });
          }
          return payload;
        };
        _$jsonPayload_31.session = function(session, redactedKeys) {
          var payload = _$safeJsonStringify_6(session, null, null);
          return payload;
        };
        var _$delivery_38 = {};
        ;
        _$delivery_38 = function(client, win) {
          if (win === void 0) {
            win = window;
          }
          return {
            sendEvent: function(event, cb) {
              if (cb === void 0) {
                cb = function() {
                };
              }
              if (client._config.endpoints.notify === null) {
                var err = new Error("Event not sent due to incomplete endpoint configuration");
                return cb(err);
              }
              var url2 = getApiUrl(client._config, "notify", "4", win);
              var body = _$jsonPayload_31.event(event, client._config.redactedKeys);
              var req = new win.XDomainRequest();
              req.onload = function() {
                cb(null);
              };
              req.onerror = function() {
                var err2 = new Error("Event failed to send");
                client._logger.error("Event failed to send\u2026", err2);
                if (body.length > 1e6) {
                  client._logger.warn("Event oversized (" + (body.length / 1e6).toFixed(2) + " MB)");
                }
                cb(err2);
              };
              req.open("POST", url2);
              setTimeout(function() {
                try {
                  req.send(body);
                } catch (e) {
                  client._logger.error(e);
                  cb(e);
                }
              }, 0);
            },
            sendSession: function(session, cb) {
              if (cb === void 0) {
                cb = function() {
                };
              }
              if (client._config.endpoints.sessions === null) {
                var err = new Error("Session not sent due to incomplete endpoint configuration");
                return cb(err);
              }
              var url2 = getApiUrl(client._config, "sessions", "1", win);
              var req = new win.XDomainRequest();
              req.onload = function() {
                cb(null);
              };
              req.open("POST", url2);
              setTimeout(function() {
                try {
                  req.send(_$jsonPayload_31.session(session, client._config.redactedKeys));
                } catch (e) {
                  client._logger.error(e);
                  cb(e);
                }
              }, 0);
            }
          };
        };
        var getApiUrl = function(config, endpoint, version2, win) {
          var isoDate = JSON.parse(JSON.stringify(/* @__PURE__ */ new Date()));
          var url2 = matchPageProtocol(config.endpoints[endpoint], win.location.protocol);
          return url2 + "?apiKey=" + encodeURIComponent(config.apiKey) + "&payloadVersion=" + version2 + "&sentAt=" + encodeURIComponent(isoDate);
        };
        var matchPageProtocol = _$delivery_38._matchPageProtocol = function(endpoint, pageProtocol) {
          return pageProtocol === "http:" ? endpoint.replace(/^https:/, "http:") : endpoint;
        };
        ;
        function getIntegrityHeaderValue(windowOrWorkerGlobalScope, requestBody) {
          if (windowOrWorkerGlobalScope.isSecureContext && windowOrWorkerGlobalScope.crypto && windowOrWorkerGlobalScope.crypto.subtle && windowOrWorkerGlobalScope.crypto.subtle.digest && typeof TextEncoder === "function") {
            var msgUint8 = new TextEncoder().encode(requestBody);
            return windowOrWorkerGlobalScope.crypto.subtle.digest("SHA-1", msgUint8).then(function(hashBuffer) {
              var hashArray = Array.from(new Uint8Array(hashBuffer));
              var hashHex = hashArray.map(function(b) {
                return b.toString(16).padStart(2, "0");
              }).join("");
              return "sha1 " + hashHex;
            });
          }
          return Promise.resolve();
        }
        var _$delivery_39 = function(client, win) {
          if (win === void 0) {
            win = window;
          }
          return {
            sendEvent: function(event, cb) {
              if (cb === void 0) {
                cb = function() {
                };
              }
              try {
                var url2 = client._config.endpoints.notify;
                if (url2 === null) {
                  var err = new Error("Event not sent due to incomplete endpoint configuration");
                  return cb(err);
                }
                var req = new win.XMLHttpRequest();
                var body = _$jsonPayload_31.event(event, client._config.redactedKeys);
                req.onreadystatechange = function() {
                  if (req.readyState === win.XMLHttpRequest.DONE) {
                    var status = req.status;
                    if (status === 0 || status >= 400) {
                      var _err = new Error("Request failed with status " + status);
                      client._logger.error("Event failed to send\u2026", _err);
                      if (body.length > 1e6) {
                        client._logger.warn("Event oversized (" + (body.length / 1e6).toFixed(2) + " MB)");
                      }
                      cb(_err);
                    } else {
                      cb(null);
                    }
                  }
                };
                req.open("POST", url2);
                req.setRequestHeader("Content-Type", "application/json");
                req.setRequestHeader("Bugsnag-Api-Key", event.apiKey || client._config.apiKey);
                req.setRequestHeader("Bugsnag-Payload-Version", "4");
                req.setRequestHeader("Bugsnag-Sent-At", (/* @__PURE__ */ new Date()).toISOString());
                if (client._config.sendPayloadChecksums && typeof Promise !== "undefined" && Promise.toString().indexOf("[native code]") !== -1) {
                  getIntegrityHeaderValue(win, body).then(function(integrity) {
                    if (integrity) {
                      req.setRequestHeader("Bugsnag-Integrity", integrity);
                    }
                    req.send(body);
                  })["catch"](function(err2) {
                    client._logger.error(err2);
                    req.send(body);
                  });
                } else {
                  req.send(body);
                }
              } catch (e) {
                client._logger.error(e);
              }
            },
            sendSession: function(session, cb) {
              if (cb === void 0) {
                cb = function() {
                };
              }
              try {
                var url2 = client._config.endpoints.sessions;
                if (url2 === null) {
                  var err = new Error("Session not sent due to incomplete endpoint configuration");
                  return cb(err);
                }
                var req = new win.XMLHttpRequest();
                var body = _$jsonPayload_31.session(session, client._config.redactedKeys);
                req.onreadystatechange = function() {
                  if (req.readyState === win.XMLHttpRequest.DONE) {
                    var status = req.status;
                    if (status === 0 || status >= 400) {
                      var _err2 = new Error("Request failed with status " + status);
                      client._logger.error("Session failed to send\u2026", _err2);
                      cb(_err2);
                    } else {
                      cb(null);
                    }
                  }
                };
                req.open("POST", url2);
                req.setRequestHeader("Content-Type", "application/json");
                req.setRequestHeader("Bugsnag-Api-Key", client._config.apiKey);
                req.setRequestHeader("Bugsnag-Payload-Version", "1");
                req.setRequestHeader("Bugsnag-Sent-At", (/* @__PURE__ */ new Date()).toISOString());
                if (client._config.sendPayloadChecksums && typeof Promise !== "undefined" && Promise.toString().indexOf("[native code]") !== -1) {
                  getIntegrityHeaderValue(win, body).then(function(integrity) {
                    if (integrity) {
                      req.setRequestHeader("Bugsnag-Integrity", integrity);
                    }
                    req.send(body);
                  })["catch"](function(err2) {
                    client._logger.error(err2);
                    req.send(body);
                  });
                } else {
                  req.send(body);
                }
              } catch (e) {
                client._logger.error(e);
              }
            }
          };
        };
        var _$notifier_12 = {};
        var name = "Bugsnag JavaScript";
        var version = "9.1.0";
        var url = "https://github.com/bugsnag/bugsnag-js";
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        var __schema_12 = _$assign_21({}, _$config_15.schema, _$config_11);
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        ;
        var Bugsnag = {
          _client: null,
          createClient: function(opts) {
            if (typeof opts === "string") opts = {
              apiKey: opts
            };
            if (!opts) opts = {};
            var internalPlugins = [
              // add browser-specific plugins
              _$app_40,
              _$device_42(),
              _$context_41(),
              _$request_43(),
              _$throttle_51,
              _$session_44,
              _$clientIp_45,
              _$stripQueryString_52,
              _$onerror_53(),
              _$unhandledRejection_54(),
              _$navigationBreadcrumbs_49(),
              _$interactionBreadcrumbs_48(),
              _$networkBreadcrumbs_50(),
              _$consoleBreadcrumbs_46,
              // this one added last to avoid wrapping functionality before bugsnag uses it
              _$inlineScriptContent_47()
            ];
            var bugsnag = new _$Client_14(opts, __schema_12, internalPlugins, {
              name,
              version,
              url
            });
            bugsnag._setDelivery(window.XDomainRequest ? _$delivery_38 : _$delivery_39);
            bugsnag._logger.debug("Loaded!");
            bugsnag.leaveBreadcrumb("Bugsnag loaded", {}, "state");
            return bugsnag._config.autoTrackSessions ? bugsnag.startSession() : bugsnag;
          },
          start: function(opts) {
            if (Bugsnag._client) {
              Bugsnag._client._logger.warn("Bugsnag.start() was called more than once. Ignoring.");
              return Bugsnag._client;
            }
            Bugsnag._client = Bugsnag.createClient(opts);
            return Bugsnag._client;
          },
          isStarted: function() {
            return Bugsnag._client != null;
          }
        };
        _$map_26(["resetEventCount"].concat(_$keys_25(_$Client_14.prototype)), function(m) {
          if (/^_/.test(m)) return;
          Bugsnag[m] = function() {
            if (!Bugsnag._client) return console.log("Bugsnag." + m + "() was called before Bugsnag.start()");
            Bugsnag._client._depth += 1;
            var ret = Bugsnag._client[m].apply(Bugsnag._client, arguments);
            Bugsnag._client._depth -= 1;
            return ret;
          };
        });
        _$notifier_12 = Bugsnag;
        _$notifier_12.Client = _$Client_14;
        _$notifier_12.Event = _$Event_16;
        _$notifier_12.Session = _$Session_37;
        _$notifier_12.Breadcrumb = _$Breadcrumb_13;
        _$notifier_12["default"] = Bugsnag;
        return _$notifier_12;
      });
/** @line 1 */
(function (m) {
	if (typeof sr == "object" && typeof be < "u") be.exports = m();
	else if (typeof define == "function" && define.amd) define([], m);
	else {
		var b;
		(typeof window < "u"
			? (b = window)
			: typeof global < "u"
				? (b = global)
				: typeof self < "u"
					? (b = self)
					: (b = this),
			(b.Bugsnag = m()));
	}
});
/** @line 1 */
(function () {
	var m,
		b,
		L,
		q = function (r) {
			var n;
			return function (t) {
				return (n || r((n = { exports: {}, parent: t }), n.exports), n.exports);
			};
		},
		C = q(function (e, r) {
			var n = Xe.createUrlFilter,
				t = Xe.getDuration;
			function a(o, i) {
				return (
					o === void 0 && (o = []),
					i === void 0 && (i = window),
					{
						name: "requestTracker",
						load: function (u) {
							try {
								var s = qe(i),
									f = Ue(i),
									c = n(u, o);
								return { fetchTracker: s, xhrTracker: f, urlFilter: c, getDuration: t };
							} catch (d) {
								throw (
									u._logger.error("Failed to load request tracker:", d),
									new Error("Request tracking is not available: " + d.message)
								);
							}
						},
					}
				);
			}
			e.exports = {
				RequestTracker: ge,
				createFetchTracker: qe,
				createXhrTracker: Ue,
				createUrlFilter: n,
				getDuration: t,
				createRequestTrackerPlugin: a,
			};
		}),
		Se = q(function (e, r) {
			(function (n, t) {
				"use strict";
				typeof m == "function" && m.amd
					? m("stackframe", [], t)
					: typeof r == "object"
						? (e.exports = t())
						: (n.StackFrame = t());
			})(this, function () {
				"use strict";
				function n(h) {
					return !isNaN(parseFloat(h)) && isFinite(h);
				}
				function t(h) {
					return h.charAt(0).toUpperCase() + h.substring(1);
				}
				function a(h) {
					return function () {
						return this[h];
					};
				}
				var o = ["isConstructor", "isEval", "isNative", "isToplevel"],
					i = ["columnNumber", "lineNumber"],
					u = ["fileName", "functionName", "source"],
					s = ["args"],
					f = ["evalOrigin"],
					c = o.concat(i, u, s, f);
				function d(h) {
					if (h)
						for (var l = 0; l < c.length; l++) h[c[l]] !== void 0 && this["set" + t(c[l])](h[c[l]]);
				}
				((d.prototype = {
					getArgs: function () {
						return this.args;
					},
					setArgs: function (h) {
						if (Object.prototype.toString.call(h) !== "[object Array]")
							throw new TypeError("Args must be an Array");
						this.args = h;
					},
					getEvalOrigin: function () {
						return this.evalOrigin;
					},
					setEvalOrigin: function (h) {
						if (h instanceof d) this.evalOrigin = h;
						else if (h instanceof Object) this.evalOrigin = new d(h);
						else throw new TypeError("Eval Origin must be an Object or StackFrame");
					},
					toString: function () {
						var h = this.getFileName() || "",
							l = this.getLineNumber() || "",
							p = this.getColumnNumber() || "",
							y = this.getFunctionName() || "";
						return this.getIsEval()
							? h
								? "[eval] (" + h + ":" + l + ":" + p + ")"
								: "[eval]:" + l + ":" + p
							: y
								? y + " (" + h + ":" + l + ":" + p + ")"
								: h + ":" + l + ":" + p;
					},
				}),
					(d.fromString = function (l) {
						var p = l.indexOf("("),
							y = l.lastIndexOf(")"),
							T = l.substring(0, p),
							S = l.substring(p + 1, y).split(","),
							w = l.substring(y + 1);
						if (w.indexOf("@") === 0)
							var D = /@(.+?)(?::(\d+))?(?::(\d+))?$/.exec(w, ""),
								$ = D[1],
								me = D[2],
								ye = D[3];
						return new d({
							functionName: T,
							args: S || void 0,
							fileName: $,
							lineNumber: me || void 0,
							columnNumber: ye || void 0,
						});
					}));
				for (var g = 0; g < o.length; g++)
					((d.prototype["get" + t(o[g])] = a(o[g])),
						(d.prototype["set" + t(o[g])] = (function (h) {
							return function (l) {
								this[h] = !!l;
							};
						})(o[g])));
				for (var v = 0; v < i.length; v++)
					((d.prototype["get" + t(i[v])] = a(i[v])),
						(d.prototype["set" + t(i[v])] = (function (h) {
							return function (l) {
								if (!n(l)) throw new TypeError(h + " must be a Number");
								this[h] = Number(l);
							};
						})(i[v])));
				for (var _ = 0; _ < u.length; _++)
					((d.prototype["get" + t(u[_])] = a(u[_])),
						(d.prototype["set" + t(u[_])] = (function (h) {
							return function (l) {
								this[h] = String(l);
							};
						})(u[_])));
				return d;
			});
		}),
		x = function (e, r, n) {
			for (var t = n, a = 0, o = e.length; a < o; a++) t = r(t, e[a], a, e);
			return t;
		},
		O = function (e, r) {
			return x(
				e,
				function (n, t, a, o) {
					return r(t, a, o) ? n.concat(t) : n;
				},
				[],
			);
		},
		dr = !{ toString: null }.propertyIsEnumerable("toString"),
		Z = [
			"toString",
			"toLocaleString",
			"valueOf",
			"hasOwnProperty",
			"isPrototypeOf",
			"propertyIsEnumerable",
			"constructor",
		],
		k = function (e) {
			var r = [],
				n;
			for (n in e) Object.prototype.hasOwnProperty.call(e, n) && r.push(n);
			if (!dr) return r;
			for (var t = 0, a = Z.length; t < a; t++)
				Object.prototype.hasOwnProperty.call(e, Z[t]) && r.push(Z[t]);
			return r;
		},
		F = function (e) {
			return Object.prototype.toString.call(e) === "[object Array]";
		},
		P = function (e, r) {
			return x(
				e,
				function (n, t, a, o) {
					return n === !0 || t === r;
				},
				!1,
			);
		},
		Ee = function (e, r) {
			return (
				e === void 0 && (e = 1),
				r === void 0 && (r = 1 / 0),
				function (n) {
					return typeof n == "number" && parseInt("" + n, 10) === n && n >= e && n <= r;
				}
			);
		},
		V = function (e) {
			return typeof e == "string" && !!e.length;
		},
		ee = function (e) {
			return (
				typeof e == "function" ||
				(F(e) &&
					O(e, function (r) {
						return typeof r == "function";
					}).length === e.length)
			);
		},
		U = ["navigation", "request", "process", "log", "user", "state", "error", "manual"],
		K = {},
		Te = function () {
			return { unhandledExceptions: !0, unhandledRejections: !0 };
		};
	K.schema = {
		apiKey: {
			defaultValue: function () {
				return null;
			},
			message: "is required",
			validate: V,
		},
		appVersion: {
			defaultValue: function () {},
			message: "should be a string",
			validate: function (e) {
				return e === void 0 || V(e);
			},
		},
		appType: {
			defaultValue: function () {},
			message: "should be a string",
			validate: function (e) {
				return e === void 0 || V(e);
			},
		},
		autoDetectErrors: {
			defaultValue: function () {
				return !0;
			},
			message: "should be true|false",
			validate: function (e) {
				return e === !0 || e === !1;
			},
		},
		enabledErrorTypes: {
			defaultValue: function () {
				return Te();
			},
			message:
				"should be an object containing the flags { unhandledExceptions:true|false, unhandledRejections:true|false }",
			allowPartialObject: !0,
			validate: function (e) {
				if (typeof e != "object" || !e) return !1;
				var r = k(e),
					n = k(Te());
				return !(
					O(r, function (t) {
						return P(n, t);
					}).length < r.length ||
					O(k(e), function (t) {
						return typeof e[t] != "boolean";
					}).length > 0
				);
			},
		},
		onError: {
			defaultValue: function () {
				return [];
			},
			message: "should be a function or array of functions",
			validate: ee,
		},
		onSession: {
			defaultValue: function () {
				return [];
			},
			message: "should be a function or array of functions",
			validate: ee,
		},
		onBreadcrumb: {
			defaultValue: function () {
				return [];
			},
			message: "should be a function or array of functions",
			validate: ee,
		},
		endpoints: {
			defaultValue: function (e) {
				return typeof e > "u"
					? { notify: "https://notify.bugsnag.com", sessions: "https://sessions.bugsnag.com" }
					: { notify: null, sessions: null };
			},
			message: "should be an object containing endpoint URLs { notify, sessions }",
			validate: function (e) {
				return (
					e &&
					typeof e == "object" &&
					V(e.notify) &&
					V(e.sessions) &&
					O(k(e), function (r) {
						return !P(["notify", "sessions"], r);
					}).length === 0
				);
			},
		},
		autoTrackSessions: {
			defaultValue: function (e) {
				return !0;
			},
			message: "should be true|false",
			validate: function (e) {
				return e === !0 || e === !1;
			},
		},
		enabledReleaseStages: {
			defaultValue: function () {
				return null;
			},
			message: "should be an array of strings",
			validate: function (e) {
				return (
					e === null ||
					(F(e) &&
						O(e, function (r) {
							return typeof r == "string";
						}).length === e.length)
				);
			},
		},
		releaseStage: {
			defaultValue: function () {
				return "production";
			},
			message: "should be a string",
			validate: function (e) {
				return typeof e == "string" && e.length;
			},
		},
		maxBreadcrumbs: {
			defaultValue: function () {
				return 25;
			},
			message: "should be a number \u2264100",
			validate: function (e) {
				return Ee(0, 100)(e);
			},
		},
		enabledBreadcrumbTypes: {
			defaultValue: function () {
				return U;
			},
			message: "should be null or a list of available breadcrumb types (" + U.join(",") + ")",
			validate: function (e) {
				return (
					e === null ||
					(F(e) &&
						x(
							e,
							function (r, n) {
								return r === !1 ? r : P(U, n);
							},
							!0,
						))
				);
			},
		},
		context: {
			defaultValue: function () {},
			message: "should be a string",
			validate: function (e) {
				return e === void 0 || typeof e == "string";
			},
		},
		user: {
			defaultValue: function () {
				return {};
			},
			message: "should be an object with { id, email, name } properties",
			validate: function (e) {
				return (
					e === null ||
					(e &&
						x(
							k(e),
							function (r, n) {
								return r && P(["id", "email", "name"], n);
							},
							!0,
						))
				);
			},
		},
		metadata: {
			defaultValue: function () {
				return {};
			},
			message: "should be an object",
			validate: function (e) {
				return typeof e == "object" && e !== null;
			},
		},
		logger: {
			defaultValue: function () {},
			message: "should be null or an object with methods { debug, info, warn, error }",
			validate: function (e) {
				return (
					!e ||
					(e &&
						x(
							["debug", "info", "warn", "error"],
							function (r, n) {
								return r && typeof e[n] == "function";
							},
							!0,
						))
				);
			},
		},
		redactedKeys: {
			defaultValue: function () {
				return ["password"];
			},
			message: "should be an array of strings|regexes",
			validate: function (e) {
				return (
					F(e) &&
					e.length ===
						O(e, function (r) {
							return typeof r == "string" || (r && typeof r.test == "function");
						}).length
				);
			},
		},
		plugins: {
			defaultValue: function () {
				return [];
			},
			message: "should be an array of plugin objects",
			validate: function (e) {
				return (
					F(e) &&
					e.length ===
						O(e, function (r) {
							return r && typeof r == "object" && typeof r.load == "function";
						}).length
				);
			},
		},
		featureFlags: {
			defaultValue: function () {
				return [];
			},
			message: 'should be an array of objects that have a "name" property',
			validate: function (e) {
				return (
					F(e) &&
					e.length ===
						O(e, function (r) {
							return r && typeof r == "object" && typeof r.name == "string";
						}).length
				);
			},
		},
		reportUnhandledPromiseRejectionsAsHandled: {
			defaultValue: function () {
				return !1;
			},
			message: "should be true|false",
			validate: function (e) {
				return e === !0 || e === !1;
			},
		},
		sendPayloadChecksums: {
			defaultValue: function () {
				return !1;
			},
			message: "should be true|false",
			validate: function (e) {
				return e === !0 || e === !1;
			},
		},
	};
	var X = {};
	(function (e, r) {
		"use strict";
		typeof m == "function" && m.amd
			? m("error-stack-parser", ["stackframe"], r)
			: typeof X == "object"
				? (X = r(Se({})))
				: (e.ErrorStackParser = r(e.StackFrame));
	})(this, function (r) {
		"use strict";
		var n = /(^|@)\S+:\d+/,
			t = /^\s*at .*(\S+:\d+|\(native\))/m,
			a = /^(eval@)?(\[native code])?$/;
		return {
			parse: function (i) {
				if (typeof i.stacktrace < "u" || typeof i["opera#sourceloc"] < "u")
					return this.parseOpera(i);
				if (i.stack && i.stack.match(t)) return this.parseV8OrIE(i);
				if (i.stack) return this.parseFFOrSafari(i);
				throw new Error("Cannot parse given Error object");
			},
			extractLocation: function (i) {
				if (i.indexOf(":") === -1) return [i];
				var u = /(.+?)(?::(\d+))?(?::(\d+))?$/,
					s = u.exec(i.replace(/[()]/g, ""));
				return [s[1], s[2] || void 0, s[3] || void 0];
			},
			parseV8OrIE: function (i) {
				var u = i.stack
					.split(`
`)
					.filter(function (s) {
						return !!s.match(t);
					}, this);
				return u.map(function (s) {
					s.indexOf("(eval ") > -1 &&
						(s = s.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(,.*$)/g, ""));
					var f = s
							.replace(/^\s+/, "")
							.replace(/\(eval code/g, "(")
							.replace(/^.*?\s+/, ""),
						c = f.match(/ (\(.+\)$)/);
					f = c ? f.replace(c[0], "") : f;
					var d = this.extractLocation(c ? c[1] : f),
						g = (c && f) || void 0,
						v = ["eval", "<anonymous>"].indexOf(d[0]) > -1 ? void 0 : d[0];
					return new r({
						functionName: g,
						fileName: v,
						lineNumber: d[1],
						columnNumber: d[2],
						source: s,
					});
				}, this);
			},
			parseFFOrSafari: function (i) {
				var u = i.stack
					.split(`
`)
					.filter(function (s) {
						return !s.match(a);
					}, this);
				return u.map(function (s) {
					if (
						(s.indexOf(" > eval") > -1 &&
							(s = s.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")),
						s.indexOf("@") === -1 && s.indexOf(":") === -1)
					)
						return new r({ functionName: s });
					var f = /((.*".+"[^@]*)?[^@]*)(?:@)/,
						c = s.match(f),
						d = c && c[1] ? c[1] : void 0,
						g = this.extractLocation(s.replace(f, ""));
					return new r({
						functionName: d,
						fileName: g[0],
						lineNumber: g[1],
						columnNumber: g[2],
						source: s,
					});
				}, this);
			},
			parseOpera: function (i) {
				return !i.stacktrace ||
					(i.message.indexOf(`
`) > -1 &&
						i.message.split(`
`).length >
							i.stacktrace.split(`
`).length)
					? this.parseOpera9(i)
					: i.stack
						? this.parseOpera11(i)
						: this.parseOpera10(i);
			},
			parseOpera9: function (i) {
				for (
					var u = /Line (\d+).*script (?:in )?(\S+)/i,
						s = i.message.split(`
`),
						f = [],
						c = 2,
						d = s.length;
					c < d;
					c += 2
				) {
					var g = u.exec(s[c]);
					g && f.push(new r({ fileName: g[2], lineNumber: g[1], source: s[c] }));
				}
				return f;
			},
			parseOpera10: function (i) {
				for (
					var u = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
						s = i.stacktrace.split(`
`),
						f = [],
						c = 0,
						d = s.length;
					c < d;
					c += 2
				) {
					var g = u.exec(s[c]);
					g &&
						f.push(
							new r({
								functionName: g[3] || void 0,
								fileName: g[2],
								lineNumber: g[1],
								source: s[c],
							}),
						);
				}
				return f;
			},
			parseOpera11: function (i) {
				var u = i.stack
					.split(`
`)
					.filter(function (s) {
						return !!s.match(n) && !s.match(/^Error created at/);
					}, this);
				return u.map(function (s) {
					var f = s.split("@"),
						c = this.extractLocation(f.pop()),
						d = f.shift() || "",
						g =
							d.replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
						v;
					d.match(/\(([^)]*)\)/) && (v = d.replace(/^[^(]+\(([^)]*)\)$/, "$1"));
					var _ = v === void 0 || v === "[arguments not available]" ? void 0 : v.split(",");
					return new r({
						functionName: g,
						args: _,
						fileName: c[0],
						lineNumber: c[1],
						columnNumber: c[2],
						source: s,
					});
				}, this);
			},
		};
	});
	var E = function (e) {
			for (var r = 1; r < arguments.length; r++) {
				var n = arguments[r];
				for (var t in n) Object.prototype.hasOwnProperty.call(n, t) && (e[t] = n[t]);
			}
			return e;
		},
		Oe = E({}, X, {
			parse: function (e) {
				for (var r = X.parse.call(this, e), n = 0; n < r.length; n++) {
					var t = r[n];
					(t.functionName === void 0 || t.functionName === null || t.functionName === "") &&
						typeof t.fileName == "string" &&
						/^async\s+/.test(t.fileName) &&
						((t.fileName = t.fileName.replace(/^async\s+/, "")), (t.functionName = "async"));
				}
				return r;
			},
		}),
		re = {};
	(function (e, r) {
		"use strict";
		typeof m == "function" && m.amd
			? m("stack-generator", ["stackframe"], r)
			: typeof re == "object"
				? (re = r(Se({})))
				: (e.StackGenerator = r(e.StackFrame));
	})(this, function (e) {
		return {
			backtrace: function (n) {
				var t = [],
					a = 10;
				typeof n == "object" && typeof n.maxStackSize == "number" && (a = n.maxStackSize);
				for (var o = arguments.callee; o && t.length < a && o.arguments;) {
					for (var i = new Array(o.arguments.length), u = 0; u < i.length; ++u)
						i[u] = o.arguments[u];
					/function(?:\s+([\w$]+))+\s*\(/.test(o.toString())
						? t.push(new e({ functionName: RegExp.$1 || void 0, args: i }))
						: t.push(new e({ args: i }));
					try {
						o = o.caller;
					} catch {
						break;
					}
				}
				return t;
			},
		};
	});
	var G = function (e) {
			return (
				!!e &&
				(!!e.stack || !!e.stacktrace || !!e["opera#sourceloc"]) &&
				typeof (e.stack || e.stacktrace || e["opera#sourceloc"]) == "string" &&
				e.stack !== e.name + ": " + e.message
			);
		},
		R = function (e, r) {
			return x(
				e,
				function (n, t, a, o) {
					return n.concat(r(t, a, o));
				},
				[],
			);
		},
		lr = function (e, r, n, t) {
			var a;
			if (r) {
				var o;
				if (n === null) return Ne(e, r);
				(typeof n == "object" && (o = n),
					typeof n == "string" && (o = ((a = {}), (a[n] = t), a)),
					o &&
						(r === "__proto__" ||
							r === "constructor" ||
							r === "prototype" ||
							(e[r] || (e[r] = {}), (e[r] = E({}, e[r], o)))));
			}
		},
		gr = function (e, r, n) {
			if (typeof r == "string") {
				if (!n) return e[r];
				if (e[r]) return e[r][n];
			}
		},
		Ne = function (e, r, n) {
			if (typeof r == "string") {
				if (!n) {
					delete e[r];
					return;
				}
				r === "__proto__" || r === "constructor" || r === "prototype" || (e[r] && delete e[r][n]);
			}
		},
		j = { add: lr, get: gr, clear: Ne },
		J = function (e, r, n, t) {
			var a = t && t.redactedKeys ? t.redactedKeys : [],
				o = t && t.redactedPaths ? t.redactedPaths : [];
			return JSON.stringify(Tr(e, a, o), r, n);
		},
		hr = 20,
		pr = 25e3,
		_r = 8,
		z = "...";
	function vr(e) {
		return (
			e instanceof Error ||
			/^\[object (Error|(Dom)?Exception)\]$/.test(Object.prototype.toString.call(e))
		);
	}
	function we(e) {
		return "[Throws: " + (e ? e.message : "?") + "]";
	}
	function mr(e, r) {
		for (var n = 0, t = e.length; n < t; n++) if (e[n] === r) return !0;
		return !1;
	}
	function yr(e, r) {
		for (var n = 0, t = e.length; n < t; n++) if (r.indexOf(e[n]) === 0) return !0;
		return !1;
	}
	function br(e, r) {
		for (var n = 0, t = e.length; n < t; n++)
			if (
				(typeof e[n] == "string" && e[n].toLowerCase() === r.toLowerCase()) ||
				(e[n] && typeof e[n].test == "function" && e[n].test(r))
			)
				return !0;
		return !1;
	}
	function Sr(e) {
		return Object.prototype.toString.call(e) === "[object Array]";
	}
	function Er(e, r) {
		try {
			return e[r];
		} catch (n) {
			return we(n);
		}
	}
	function Tr(e, r, n) {
		var t = [],
			a = 0;
		function o(i, u) {
			function s() {
				return u.length > _r && a > pr;
			}
			if ((a++, u.length > hr || s())) return z;
			if (i === null || typeof i != "object") return i;
			if (mr(t, i)) return "[Circular]";
			if ((t.push(i), typeof i.toJSON == "function"))
				try {
					a--;
					var f = o(i.toJSON(), u);
					return (t.pop(), f);
				} catch (p) {
					return we(p);
				}
			var c = vr(i);
			if (c) {
				a--;
				var d = o({ name: i.name, message: i.message }, u);
				return (t.pop(), d);
			}
			if (Sr(i)) {
				for (var g = [], v = 0, _ = i.length; v < _; v++) {
					if (s()) {
						g.push(z);
						break;
					}
					g.push(o(i[v], u.concat("[]")));
				}
				return (t.pop(), g);
			}
			var h = {};
			try {
				for (var l in i)
					if (Object.prototype.hasOwnProperty.call(i, l)) {
						if (yr(n, u.join(".")) && br(r, l)) {
							h[l] = "[REDACTED]";
							continue;
						}
						if (s()) {
							h[l] = z;
							break;
						}
						h[l] = o(Er(i, l), u.concat(l));
					}
			} catch {}
			return (t.pop(), h);
		}
		return o(e, []);
	}
	function xe(e, r, n, t) {
		if (typeof n == "string") {
			t === void 0 ? (t = null) : t !== null && typeof t != "string" && (t = J(t));
			var a = r[n];
			if (typeof a == "number") {
				e[a] = { name: n, variant: t };
				return;
			}
			(e.push({ name: n, variant: t }), (r[n] = e.length - 1));
		}
	}
	function Or(e, r, n) {
		if (F(r)) {
			for (var t = 0; t < r.length; ++t) {
				var a = r[t];
				a === null || typeof a != "object" || xe(e, n, a.name, a.variant);
			}
			return e;
		}
	}
	function Nr(e) {
		return R(O(e, Boolean), function (r) {
			var n = r.name,
				t = r.variant,
				a = { featureFlag: n };
			return (typeof t == "string" && (a.variant = t), a);
		});
	}
	function wr(e, r, n) {
		var t = r[n];
		typeof t == "number" && ((e[t] = null), delete r[n]);
	}
	var A = { add: xe, clear: wr, merge: Or, toEventApi: Nr },
		xr = Rr;
	function Rr(e) {
		switch (Object.prototype.toString.call(e)) {
			case "[object Error]":
				return !0;
			case "[object Exception]":
				return !0;
			case "[object DOMException]":
				return !0;
			default:
				return e instanceof Error;
		}
	}
	var W = xr;
	function te() {
		return (
			(te = Object.assign
				? Object.assign.bind()
				: function (e) {
						for (var r = 1; r < arguments.length; r++) {
							var n = arguments[r];
							for (var t in n) ({}).hasOwnProperty.call(n, t) && (e[t] = n[t]);
						}
						return e;
					}),
			te.apply(null, arguments)
		);
	}
	var M = (function () {
			function e(n, t, a, o, i) {
				(a === void 0 && (a = []),
					o === void 0 && (o = kr()),
					(this.apiKey = void 0),
					(this.context = void 0),
					(this.groupingHash = void 0),
					(this.originalError = i),
					(this._handledState = o),
					(this.severity = this._handledState.severity),
					(this.unhandled = this._handledState.unhandled),
					(this.app = {}),
					(this.device = {}),
					(this.request = {}),
					(this.response = {}),
					(this.breadcrumbs = []),
					(this.threads = []),
					(this._metadata = {}),
					(this._features = []),
					(this._featuresIndex = {}),
					(this._user = {}),
					(this._session = void 0),
					(this._correlation = void 0),
					(this._groupingDiscriminator = void 0),
					(this.errors = [$e(n, t, e.__type, a)]));
			}
			var r = e.prototype;
			return (
				(r.addMetadata = function (t, a, o) {
					return j.add(this._metadata, t, a, o);
				}),
				(r.setTraceCorrelation = function (t, a) {
					typeof t == "string" &&
						(this._correlation = te({ traceId: t }, typeof a == "string" ? { spanId: a } : {}));
				}),
				(r.getGroupingDiscriminator = function () {
					return this._groupingDiscriminator;
				}),
				(r.setGroupingDiscriminator = function (t) {
					var a = this._groupingDiscriminator;
					return (
						(typeof t == "string" || t === null || t === void 0) &&
							(this._groupingDiscriminator = t),
						a
					);
				}),
				(r.getMetadata = function (t, a) {
					return j.get(this._metadata, t, a);
				}),
				(r.clearMetadata = function (t, a) {
					return j.clear(this._metadata, t, a);
				}),
				(r.addFeatureFlag = function (t, a) {
					(a === void 0 && (a = null), A.add(this._features, this._featuresIndex, t, a));
				}),
				(r.addFeatureFlags = function (t) {
					A.merge(this._features, t, this._featuresIndex);
				}),
				(r.getFeatureFlags = function () {
					return A.toEventApi(this._features);
				}),
				(r.clearFeatureFlag = function (t) {
					A.clear(this._features, this._featuresIndex, t);
				}),
				(r.clearFeatureFlags = function () {
					((this._features = []), (this._featuresIndex = {}));
				}),
				(r.getUser = function () {
					return this._user;
				}),
				(r.setUser = function (t, a, o) {
					this._user = { id: t, email: a, name: o };
				}),
				(r.toJSON = function () {
					return {
						payloadVersion: "4",
						exceptions: R(this.errors, function (t) {
							return E({}, t, { message: t.errorMessage });
						}),
						severity: this.severity,
						unhandled: this._handledState.unhandled,
						severityReason: this._handledState.severityReason,
						app: this.app,
						device: this.device,
						request: this.request,
						response: this.response,
						breadcrumbs: this.breadcrumbs,
						context: this.context,
						groupingHash: this.groupingHash,
						groupingDiscriminator: this._groupingDiscriminator,
						metaData: this._metadata,
						user: this._user,
						session: this._session,
						featureFlags: this.getFeatureFlags(),
						correlation: this._correlation,
					};
				}),
				e
			);
		})(),
		$r = function (e) {
			var r = {
				file: e.fileName,
				method: Dr(e.functionName),
				lineNumber: e.lineNumber,
				columnNumber: e.columnNumber,
				code: void 0,
				inProject: void 0,
			};
			return (r.lineNumber > -1 && !r.file && !r.method && (r.file = "global code"), r);
		},
		Dr = function (e) {
			return /^global code$/i.test(e) ? "global code" : e;
		},
		kr = function () {
			return { unhandled: !1, severity: "warning", severityReason: { type: "handledException" } };
		},
		Re = function (e) {
			return typeof e == "string" ? e : "";
		};
	function $e(e, r, n, t) {
		return {
			errorClass: Re(e),
			errorMessage: Re(r),
			type: n,
			stacktrace: x(
				t,
				function (a, o) {
					var i = $r(o);
					try {
						return JSON.stringify(i) === "{}" ? a : a.concat(i);
					} catch {
						return a;
					}
				},
				[],
			),
		};
	}
	function De(e) {
		return e.cause ? [e].concat(De(e.cause)) : [e];
	}
	((M.getStacktrace = function (e, r, n) {
		if (G(e)) return Oe.parse(e).slice(r);
		try {
			return O(re.backtrace(), function (t) {
				return (t.functionName || "").indexOf("StackGenerator$$") === -1;
			}).slice(1 + n);
		} catch {
			return [];
		}
	}),
		(M.create = function (e, r, n, t, a, o) {
			a === void 0 && (a = 0);
			var i = Pe(e, r, t, o),
				u = i[0],
				s = i[1],
				f;
			try {
				var c = M.getStacktrace(u, s > 0 ? 1 + s + a : 0, 1 + a);
				f = new M(u.name, u.message, c, n, e);
			} catch {
				f = new M(u.name, u.message, [], n, e);
			}
			if (
				(u.name === "InvalidError" && f.addMetadata("" + t, "non-error parameter", ke(e)), u.cause)
			) {
				var d,
					g = De(u).slice(1),
					v = R(g, function (_) {
						var h = W(_) && G(_) ? Oe.parse(_) : [],
							l = Pe(_, !0, "error cause"),
							p = l[0];
						return (
							p.name === "InvalidError" && f.addMetadata("error cause", ke(_)),
							$e(p.name, p.message, M.__type, h)
						);
					});
				(d = f.errors).push.apply(d, v);
			}
			return f;
		}));
	var ke = function (e) {
			return e === null ? "null" : e === void 0 ? "undefined" : e;
		},
		Pe = function (e, r, n, t) {
			var a,
				o = 0,
				i = function (u) {
					var s = n === "error cause" ? "was" : "received";
					t && t.warn(n + " " + s + ' a non-error: "' + u + '"');
					var f = new Error(n + " " + s + ' a non-error. See "' + n + '" tab for more detail.');
					return ((f.name = "InvalidError"), f);
				};
			if (!r) W(e) ? (a = e) : ((a = i(typeof e)), (o += 2));
			else
				switch (typeof e) {
					case "string":
					case "number":
					case "boolean":
						((a = new Error(String(e))), (o += 1));
						break;
					case "function":
						((a = i("function")), (o += 2));
						break;
					case "object":
						e !== null && W(e)
							? (a = e)
							: e !== null && Pr(e)
								? ((a = new Error(e.message || e.errorMessage)),
									(a.name = e.name || e.errorClass),
									(o += 1))
								: ((a = i(e === null ? "null" : "unsupported object")), (o += 2));
						break;
					default:
						((a = i("nothing")), (o += 2));
				}
			if (!G(a))
				try {
					throw a;
				} catch (u) {
					G(u) && ((a = u), (o = 1));
				}
			return [a, o];
		};
	M.__type = "browserjs";
	var Pr = function (e) {
			return (
				(typeof e.name == "string" || typeof e.errorClass == "string") &&
				(typeof e.message == "string" || typeof e.errorMessage == "string")
			);
		},
		ne = M,
		Lr = (function () {
			function e(n, t, a, o) {
				(o === void 0 && (o = new Date()),
					(this.type = a),
					(this.message = n),
					(this.metadata = t),
					(this.timestamp = o));
			}
			var r = e.prototype;
			return (
				(r.toJSON = function () {
					return {
						type: this.type,
						name: this.message,
						timestamp: this.timestamp,
						metaData: this.metadata,
					};
				}),
				e
			);
		})(),
		ae = Lr;
	function Mr(e, r) {
		var n = "000000000" + e;
		return n.substr(n.length - r);
	}
	var ie = Mr,
		Le = typeof window == "object" ? window : self,
		Me = 0;
	for (var Br in Le) Object.hasOwnProperty.call(Le, Br) && Me++;
	var Cr = navigator.mimeTypes ? navigator.mimeTypes.length : 0,
		Fr = ie((Cr + navigator.userAgent.length).toString(36) + Me.toString(36), 4);
	function Ar() {
		return Fr;
	}
	var Ir = Ar;
	function jr(e) {
		return typeof e == "string" && /^c[a-z0-9]{20,32}$/.test(e);
	}
	var Hr = jr;
	function qr(e) {
		var r = 4,
			n = 36,
			t = Math.pow(n, r),
			a = 0;
		function o() {
			return ie(((Math.random() * t) << 0).toString(n), r);
		}
		function i() {
			return ((a = a < t ? a : 0), a++, a - 1);
		}
		function u() {
			var s = "c",
				f = new Date().getTime().toString(n),
				c = ie(i().toString(n), r),
				d = e(),
				g = o() + o();
			return s + f + c + d + g;
		}
		return ((u.fingerprint = e), (u.isCuid = Hr), u);
	}
	var Vr = qr,
		Ur = Vr(Ir),
		oe = Ur,
		Kr = (function () {
			function e() {
				((this.id = oe()),
					(this.startedAt = new Date()),
					(this._handled = 0),
					(this._unhandled = 0),
					(this._user = {}),
					(this.app = {}),
					(this.device = {}));
			}
			var r = e.prototype;
			return (
				(r.getUser = function () {
					return this._user;
				}),
				(r.setUser = function (t, a, o) {
					this._user = { id: t, email: a, name: o };
				}),
				(r.toJSON = function () {
					return {
						id: this.id,
						startedAt: this.startedAt,
						events: { handled: this._handled, unhandled: this._unhandled },
					};
				}),
				(r._track = function (t) {
					this[t._handledState.unhandled ? "_unhandled" : "_handled"] += 1;
				}),
				e
			);
		})(),
		se = Kr,
		Xr = function (e, r, n) {
			var t = 0,
				a = function () {
					if (t >= e.length) return n(null, !0);
					r(e[t], function (o, i) {
						if (o) return n(o);
						if (i === !1) return n(null, !1);
						(t++, a());
					});
				};
			a();
		},
		Gr = function (e, r, n, t) {
			var a = function (o, i) {
				if (typeof o != "function") return i(null);
				try {
					if (o.length !== 2) {
						var u = o(r);
						return u && typeof u.then == "function"
							? u.then(
									function (s) {
										return setTimeout(function () {
											return i(null, s);
										});
									},
									function (s) {
										setTimeout(function () {
											return (n(s), i(null, !0));
										});
									},
								)
							: i(null, u);
					}
					o(r, function (s, f) {
						if (s) return (n(s), i(null));
						i(null, f);
					});
				} catch (s) {
					(n(s), i(null));
				}
			};
			Xr(e, a, t);
		},
		Be = function (e, r, n, t) {
			for (var a = !1, o = e.slice(); !a && o.length;)
				try {
					a = o.pop()(r) === !1;
				} catch (i) {
					(t.error("Error occurred in " + n + " callback, continuing anyway\u2026"), t.error(i));
				}
			return a;
		},
		Jr = A.add,
		zr = A.clear,
		ue = A.merge,
		Wr = "00000",
		Yr = "https://notify.bugsnag.smartbear.com",
		Qr = "https://sessions.bugsnag.smartbear.com",
		B = function () {},
		Zr = (function () {
			function e(n, t, a, o) {
				var i = this;
				(t === void 0 && (t = K.schema),
					a === void 0 && (a = []),
					(this._notifier = o),
					(this._config = {}),
					(this._schema = t),
					(this._delivery = { sendSession: B, sendEvent: B }),
					(this._logger = { debug: B, info: B, warn: B, error: B }),
					(this._plugins = {}),
					(this._breadcrumbs = []),
					(this._session = null),
					(this._metadata = {}),
					(this._featuresIndex = {}),
					(this._features = []),
					(this._context = void 0),
					(this._user = {}),
					(this._groupingDiscriminator = void 0),
					(this._cbs = { e: [], s: [], sp: [], b: [] }),
					(this.Client = e),
					(this.Event = ne),
					(this.Breadcrumb = ae),
					(this.Session = se),
					(this._config = this._configure(n, a)),
					R(a.concat(this._config.plugins), function (f) {
						f && i._loadPlugin(f);
					}),
					(this._depth = 1));
				var u = this,
					s = this.notify;
				this.notify = function () {
					return s.apply(u, arguments);
				};
			}
			var r = e.prototype;
			return (
				(r.addMetadata = function (t, a, o) {
					return j.add(this._metadata, t, a, o);
				}),
				(r.getMetadata = function (t, a) {
					return j.get(this._metadata, t, a);
				}),
				(r.clearMetadata = function (t, a) {
					return j.clear(this._metadata, t, a);
				}),
				(r.addFeatureFlag = function (t, a) {
					(a === void 0 && (a = null), Jr(this._features, this._featuresIndex, t, a));
				}),
				(r.addFeatureFlags = function (t) {
					ue(this._features, t, this._featuresIndex);
				}),
				(r.clearFeatureFlag = function (t) {
					zr(this._features, this._featuresIndex, t);
				}),
				(r.clearFeatureFlags = function () {
					((this._features = []), (this._featuresIndex = {}));
				}),
				(r.getContext = function () {
					return this._context;
				}),
				(r.setContext = function (t) {
					this._context = t;
				}),
				(r.getGroupingDiscriminator = function () {
					return this._groupingDiscriminator;
				}),
				(r.setGroupingDiscriminator = function (t) {
					var a = this._groupingDiscriminator;
					return (
						(typeof t == "string" || t === null || t === void 0) &&
							(this._groupingDiscriminator = t),
						a
					);
				}),
				(r._configure = function (t, a) {
					var o = x(
						a,
						function (f, c) {
							return c && c.configSchema ? E({}, f, c.configSchema) : f;
						},
						this._schema,
					);
					t.endpoints ||
						(t.sendPayloadChecksums = "sendPayloadChecksums" in t ? t.sendPayloadChecksums : !0);
					var i = x(
							k(o),
							function (f, c) {
								var d = o[c].defaultValue(t[c]);
								if (t[c] !== void 0) {
									var g = o[c].validate(t[c]);
									g
										? o[c].allowPartialObject
											? (f.config[c] = E(d, t[c]))
											: (f.config[c] = t[c])
										: ((f.errors[c] = o[c].message), (f.config[c] = d));
								} else f.config[c] = d;
								return f;
							},
							{ errors: {}, config: {} },
						),
						u = i.errors,
						s = i.config;
					if (o.apiKey) {
						if (!s.apiKey) throw new Error("No Bugsnag API Key set");
						(/^[0-9a-f]{32}$/i.test(s.apiKey) ||
							(u.apiKey = "should be a string of 32 hexadecimal characters"),
							t.endpoints === void 0 &&
								s.apiKey.indexOf(Wr) === 0 &&
								(s.endpoints = { notify: Yr, sessions: Qr }));
					}
					return (
						(this._metadata = E({}, s.metadata)),
						ue(this._features, s.featureFlags, this._featuresIndex),
						(this._user = E({}, s.user)),
						(this._context = s.context),
						s.logger && (this._logger = s.logger),
						s.onError && (this._cbs.e = this._cbs.e.concat(s.onError)),
						s.onBreadcrumb && (this._cbs.b = this._cbs.b.concat(s.onBreadcrumb)),
						s.onSession && (this._cbs.s = this._cbs.s.concat(s.onSession)),
						k(u).length && this._logger.warn(et(u, t)),
						s
					);
				}),
				(r.getUser = function () {
					return this._user;
				}),
				(r.setUser = function (t, a, o) {
					this._user = { id: t, email: a, name: o };
				}),
				(r._loadPlugin = function (t) {
					var a = t.load(this);
					t.name && (this._plugins["~" + t.name + "~"] = a);
				}),
				(r.getPlugin = function (t) {
					return this._plugins["~" + t + "~"];
				}),
				(r._setDelivery = function (t) {
					this._delivery = t(this);
				}),
				(r.startSession = function () {
					var t = new se();
					((t.app.releaseStage = this._config.releaseStage),
						(t.app.version = this._config.appVersion),
						(t.app.type = this._config.appType),
						(t._user = E({}, this._user)));
					var a = Be(this._cbs.s, t, "onSession", this._logger);
					return a
						? (this._logger.debug("Session not started due to onSession callback"), this)
						: this._sessionDelegate.startSession(this, t);
				}),
				(r.addOnError = function (t, a) {
					(a === void 0 && (a = !1), this._cbs.e[a ? "unshift" : "push"](t));
				}),
				(r.removeOnError = function (t) {
					this._cbs.e = O(this._cbs.e, function (a) {
						return a !== t;
					});
				}),
				(r._addOnSessionPayload = function (t) {
					this._cbs.sp.push(t);
				}),
				(r.addOnSession = function (t) {
					this._cbs.s.push(t);
				}),
				(r.removeOnSession = function (t) {
					this._cbs.s = O(this._cbs.s, function (a) {
						return a !== t;
					});
				}),
				(r.addOnBreadcrumb = function (t, a) {
					(a === void 0 && (a = !1), this._cbs.b[a ? "unshift" : "push"](t));
				}),
				(r.removeOnBreadcrumb = function (t) {
					this._cbs.b = O(this._cbs.b, function (a) {
						return a !== t;
					});
				}),
				(r.pauseSession = function () {
					return this._sessionDelegate.pauseSession(this);
				}),
				(r.resumeSession = function () {
					return this._sessionDelegate.resumeSession(this);
				}),
				(r.leaveBreadcrumb = function (t, a, o) {
					if (
						((t = typeof t == "string" ? t : ""),
						(o = typeof o == "string" && P(U, o) ? o : "manual"),
						(a = typeof a == "object" && a !== null ? a : {}),
						!!t)
					) {
						var i = new ae(t, a, o),
							u = Be(this._cbs.b, i, "onBreadcrumb", this._logger);
						if (u) {
							this._logger.debug("Breadcrumb not attached due to onBreadcrumb callback");
							return;
						}
						(this._breadcrumbs.push(i),
							this._breadcrumbs.length > this._config.maxBreadcrumbs &&
								(this._breadcrumbs = this._breadcrumbs.slice(
									this._breadcrumbs.length - this._config.maxBreadcrumbs,
								)));
					}
				}),
				(r._isBreadcrumbTypeEnabled = function (t) {
					var a = this._config.enabledBreadcrumbTypes;
					return a === null || P(a, t);
				}),
				(r.notify = function (t, a, o) {
					o === void 0 && (o = B);
					var i = ne.create(t, !0, void 0, "notify()", this._depth + 1, this._logger);
					this._notify(i, a, o);
				}),
				(r._notify = function (t, a, o) {
					var i = this;
					if (
						(o === void 0 && (o = B),
						(t.app = E({}, t.app, {
							releaseStage: this._config.releaseStage,
							version: this._config.appVersion,
							type: this._config.appType,
						})),
						(t.context = t.context || this._context),
						(t._metadata = E({}, t._metadata, this._metadata)),
						(t._user = E({}, t._user, this._user)),
						(t.breadcrumbs = this._breadcrumbs.slice()),
						t.setGroupingDiscriminator(this._groupingDiscriminator),
						ue(t._features, this._features, t._featuresIndex),
						this._config.enabledReleaseStages !== null &&
							!P(this._config.enabledReleaseStages, this._config.releaseStage))
					)
						return (
							this._logger.warn(
								"Event not sent due to releaseStage/enabledReleaseStages configuration",
							),
							o(null, t)
						);
					var u = t.severity,
						s = function (c) {
							(i._logger.error("Error occurred in onError callback, continuing anyway\u2026"),
								i._logger.error(c));
						},
						f = [].concat(this._cbs.e).concat(a);
					Gr(f, t, s, function (c, d) {
						if ((c && s(c), !d))
							return (i._logger.debug("Event not sent due to onError callback"), o(null, t));
						(i._isBreadcrumbTypeEnabled("error") &&
							e.prototype.leaveBreadcrumb.call(
								i,
								t.errors[0].errorClass,
								{
									errorClass: t.errors[0].errorClass,
									errorMessage: t.errors[0].errorMessage,
									severity: t.severity,
								},
								"error",
							),
							u !== t.severity &&
								(t._handledState.severityReason = { type: "userCallbackSetSeverity" }),
							t.unhandled !== t._handledState.unhandled &&
								((t._handledState.severityReason.unhandledOverridden = !0),
								(t._handledState.unhandled = t.unhandled)),
							i._session && (i._session._track(t), (t._session = i._session)),
							i._delivery.sendEvent(
								{ apiKey: t.apiKey || i._config.apiKey, notifier: i._notifier, events: [t] },
								function (g) {
									return o(g, t);
								},
							));
					});
				}),
				e
			);
		})(),
		et = function (e, r) {
			var n = new Error(
				`Invalid configuration
` +
					R(k(e), function (t) {
						return "  - " + t + " " + e[t] + ", got " + rt(r[t]);
					}).join(`

`),
			);
			return n;
		},
		rt = function (e) {
			switch (typeof e) {
				case "string":
				case "number":
				case "object":
					return JSON.stringify(e);
				default:
					return String(e);
			}
		},
		ce = Zr;
	function fe() {
		return (
			(fe = Object.assign
				? Object.assign.bind()
				: function (e) {
						for (var r = 1; r < arguments.length; r++) {
							var n = arguments[r];
							for (var t in n) ({}).hasOwnProperty.call(n, t) && (e[t] = n[t]);
						}
						return e;
					}),
			fe.apply(null, arguments)
		);
	}
	var de = K.schema,
		tt = {
			releaseStage: E({}, de.releaseStage, {
				defaultValue: function () {
					return /^localhost(:\d+)?$/.test(window.location.host) ? "development" : "production";
				},
			}),
			appType: fe({}, de.appType, {
				defaultValue: function () {
					return "browser";
				},
			}),
			logger: E({}, de.logger, {
				defaultValue: function () {
					return typeof console < "u" && typeof console.debug == "function" ? nt() : void 0;
				},
			}),
		},
		nt = function () {
			var e = {},
				r = console.log;
			return (
				R(["debug", "info", "warn", "error"], function (n) {
					var t = console[n];
					e[n] =
						typeof t == "function" ? t.bind(console, "[bugsnag]") : r.bind(console, "[bugsnag]");
				}),
				e
			);
		},
		at = function (e, r) {
			return (
				e === void 0 && (e = window),
				r === void 0 && (r = "window onerror"),
				{
					load: function (n) {
						if (!n._config.autoDetectErrors || !n._config.enabledErrorTypes.unhandledExceptions)
							return;
						function t(o, i, u, s, f) {
							if (u === 0 && /Script error\.?/.test(o))
								n._logger.warn(
									"Ignoring cross-domain or eval script error. See docs: https://tinyurl.com/yy3rn63z",
								);
							else {
								var c = {
										severity: "error",
										unhandled: !0,
										severityReason: { type: "unhandledException" },
									},
									d;
								if (f) ((d = n.Event.create(f, !0, c, r, 1)), Ce(d.errors[0].stacktrace, i, u, s));
								else if (
									typeof o == "object" &&
									o !== null &&
									(!i || typeof i != "string") &&
									!u &&
									!s &&
									!f
								) {
									var g = o.type ? "Event: " + o.type : "Error",
										v = o.message || o.detail || "";
									((d = n.Event.create({ name: g, message: v }, !0, c, r, 1)),
										(d.originalError = o),
										d.addMetadata(r, { event: o, extraParameters: i }));
								} else ((d = n.Event.create(o, !0, c, r, 1)), Ce(d.errors[0].stacktrace, i, u, s));
								n._notify(d);
							}
							try {
								a.apply(this, arguments);
							} catch {}
						}
						var a = e.onerror;
						e.onerror = t;
					},
				}
			);
		},
		Ce = function (e, r, n, t) {
			e[0] || e.push({});
			var a = e[0];
			(!a.file && typeof r == "string" && (a.file = r),
				!a.lineNumber && le(n) && (a.lineNumber = n),
				a.columnNumber ||
					(le(t)
						? (a.columnNumber = t)
						: window.event &&
							le(window.event.errorCharacter) &&
							(a.columnNumber = window.event.errorCharacter)));
		},
		le = function (e) {
			return typeof e == "number" && String.call(e) !== "NaN";
		},
		it,
		ot = function (e) {
			e === void 0 && (e = window);
			var r = {
				load: function (n) {
					if (!(!n._config.autoDetectErrors || !n._config.enabledErrorTypes.unhandledRejections)) {
						var t = function (a) {
							var o = a.reason,
								i = !1;
							try {
								a.detail && a.detail.reason && ((o = a.detail.reason), (i = !0));
							} catch {}
							var u = !n._config.reportUnhandledPromiseRejectionsAsHandled,
								s = n.Event.create(
									o,
									!1,
									{
										severity: "error",
										unhandled: u,
										severityReason: { type: "unhandledPromiseRejection" },
									},
									"unhandledrejection handler",
									1,
									n._logger,
								);
							(i && R(s.errors[0].stacktrace, st(o)),
								n._notify(s, function (f) {
									if (W(f.originalError) && !f.originalError.stack) {
										var c;
										f.addMetadata(
											"unhandledRejection handler",
											((c = {}),
											(c[Object.prototype.toString.call(f.originalError)] = {
												name: f.originalError.name,
												message: f.originalError.message,
												code: f.originalError.code,
											}),
											c),
										);
									}
								}));
						};
						("addEventListener" in e
							? e.addEventListener("unhandledrejection", t)
							: (e.onunhandledrejection = function (a, o) {
									t({ detail: { reason: a, promise: o } });
								}),
							(it = t));
					}
				},
			};
			return r;
		},
		st = function (e) {
			return function (r) {
				r.file !== e.toString() && r.method && (r.method = r.method.replace(/^\s+/, ""));
			};
		},
		Fe = new Date(),
		ut = function () {
			Fe = new Date();
		},
		ct = {
			name: "appDuration",
			load: function (e) {
				return (
					e.addOnError(function (r) {
						var n = new Date();
						r.app.duration = n - Fe;
					}, !0),
					{ reset: ut }
				);
			},
		},
		Ae = "bugsnag-anonymous-id",
		ft = function (e) {
			try {
				var r = e.localStorage,
					n = r.getItem(Ae);
				return ((n && oe.isCuid(n)) || ((n = oe()), r.setItem(Ae, n)), n);
			} catch {}
		},
		dt = function (e, r) {
			return (
				e === void 0 && (e = navigator),
				r === void 0 && (r = window),
				{
					load: function (n) {
						var t = {
							locale: e.browserLanguage || e.systemLanguage || e.userLanguage || e.language,
							userAgent: e.userAgent,
						};
						(r && r.screen && r.screen.orientation && r.screen.orientation.type
							? (t.orientation = r.screen.orientation.type)
							: r &&
								r.document &&
								(t.orientation =
									r.document.documentElement.clientWidth > r.document.documentElement.clientHeight
										? "landscape"
										: "portrait"),
							n._config.generateAnonymousId && (t.id = ft(r)),
							n.addOnSession(function (a) {
								((a.device = E({}, a.device, t)), n._config.collectUserIp || Ie(a));
							}),
							n.addOnError(function (a) {
								((a.device = E({}, a.device, t, { time: new Date() })),
									n._config.collectUserIp || Ie(a));
							}, !0));
					},
					configSchema: {
						generateAnonymousId: {
							validate: function (n) {
								return n === !0 || n === !1;
							},
							defaultValue: function () {
								return !0;
							},
							message: "should be true|false",
						},
					},
				}
			);
		},
		Ie = function (e) {
			var r = e.getUser();
			(!r || !r.id) && e.setUser(e.device.id);
		},
		lt = function (e) {
			return (
				e === void 0 && (e = window),
				{
					load: function (r) {
						r.addOnError(function (n) {
							n.context === void 0 && (n.context = e.location.pathname);
						}, !0);
					},
				}
			);
		},
		gt = function (e) {
			return (
				e === void 0 && (e = window),
				{
					load: function (r) {
						r.addOnError(function (n) {
							(n.request && n.request.url) ||
								(n.request = E({}, n.request, { url: e.location.href }));
						}, !0);
					},
				}
			);
		},
		ht = {
			load: function (e) {
				var r = 0;
				(e.addOnError(function (n) {
					if (r >= e._config.maxEvents)
						return (
							e._logger.warn(
								"Cancelling event send due to maxEvents per session limit of " +
									e._config.maxEvents +
									" being reached",
							),
							!1
						);
					r++;
				}),
					(e.resetEventCount = function () {
						r = 0;
					}));
			},
			configSchema: {
				maxEvents: {
					defaultValue: function () {
						return 10;
					},
					message: "should be a positive integer \u2264100",
					validate: function (e) {
						return Ee(1, 100)(e);
					},
				},
			},
		},
		je = {};
	je.load = function (e) {
		var r = /^(local-)?dev(elopment)?$/.test(e._config.releaseStage);
		r ||
			!e._isBreadcrumbTypeEnabled("log") ||
			R(pt, function (n) {
				var t = console[n];
				((console[n] = function () {
					for (var a = arguments.length, o = new Array(a), i = 0; i < a; i++) o[i] = arguments[i];
					(e.leaveBreadcrumb(
						"Console output",
						x(
							o,
							function (u, s, f) {
								var c = "[Unknown value]";
								try {
									c = String(s);
								} catch {}
								if (c === "[object Object]")
									try {
										c = JSON.stringify(s);
									} catch {}
								return ((u["[" + f + "]"] = c), u);
							},
							{ severity: n.indexOf("group") === 0 ? "log" : n },
						),
						"log",
					),
						t.apply(console, o));
				}),
					(console[n]._restore = function () {
						console[n] = t;
					}));
			});
	};
	var pt = O(["log", "debug", "info", "warn", "error"], function (e) {
			return typeof console < "u" && typeof console[e] == "function";
		}),
		_t = (function () {
			function e() {
				this.callbacks = [];
			}
			var r = e.prototype;
			return (
				(r.onStart = function (t) {
					if (typeof t != "function")
						throw new Error("RequestTracker onStart callback must be a function");
					this.callbacks.push(t);
				}),
				(r.start = function (t) {
					var a = this.callbacks
						.map(function (o) {
							try {
								return o(t);
							} catch (i) {
								return (console.error("RequestTracker callback error:", i), null);
							}
						})
						.filter(function (o) {
							return o && typeof o == "object";
						});
					return {
						onRequestEnd: function (o) {
							a.forEach(function (i) {
								if (typeof i.onRequestEnd == "function")
									try {
										i.onRequestEnd(o);
									} catch (u) {
										console.error("RequestTracker onRequestEnd callback error:", u);
									}
							});
						},
						extraRequestHeaders: a
							.map(function (o) {
								return o.extraRequestHeaders;
							})
							.filter(function (o) {
								return o && typeof o == "object";
							})
							.reduce(function (o, i) {
								return Object.assign(o, i);
							}, {}),
					};
				}),
				(r._reset = function () {
					this.callbacks = [];
				}),
				e
			);
		})(),
		ge = _t,
		He = function (e) {
			if (!e) return {};
			var r = {};
			if (typeof e.entries == "function")
				for (var n = e.entries(), t = n.next(); !t.done;) {
					var a = t.value,
						o = a[0],
						i = a[1];
					((r[o] = i), (t = n.next()));
				}
			else
				e.forEach &&
					e.forEach(function (u, s) {
						r[s] = u;
					});
			return r;
		};
	function vt(e, r) {
		if ((r === void 0 && (r = {}), !(!("fetch" in e) || e.fetch.polyfill))) {
			if (!e.__bugsnag_fetch_tracker__) {
				var n = new ge(),
					t = e.fetch;
				((e.fetch = function (o, i) {
					i === void 0 && (i = {});
					var u = null,
						s = "GET";
					(o && typeof o == "object"
						? ((u = o.url),
							i && "method" in i ? (s = i.method) : o && "method" in o && (s = o.method))
						: ((u = o), i && "method" in i && (s = i.method)),
						s === void 0 && (s = "GET"));
					var f = {};
					i &&
						i.headers &&
						(i.headers instanceof Headers
							? (f = He(i.headers))
							: typeof i.headers == "object" && (f = i.headers));
					var c = Date.now(),
						d = {
							url: String(u),
							method: String(s),
							startTime: c,
							type: "fetch",
							input: o,
							headers: f,
							body: i ? i.body : void 0,
						},
						g = n.start(d),
						v = g.onRequestEnd;
					return t.call.apply(t, [this].concat(Array.prototype.slice.call(arguments))).then(
						function (_) {
							return (
								v({
									endTime: Date.now(),
									status: _.status,
									state: "success",
									headers: He(_.headers),
								}),
								_
							);
						},
						function (_) {
							throw (v({ endTime: Date.now(), state: "error", error: _ }), _);
						},
					);
				}),
					(e.__bugsnag_fetch_tracker__ = n));
			}
			return e.__bugsnag_fetch_tracker__;
		}
	}
	var qe = vt,
		mt = function (e) {
			if (!e) return {};
			var r = e.trim().split(/[\r\n]+/),
				n = {};
			return (
				r.forEach(function (t) {
					var a = t.split(": "),
						o = a.shift(),
						i = a.join(": ");
					n[o] = i;
				}),
				n
			);
		},
		Ve = function (r) {
			var n = r.response,
				t = r.responseType;
			if (n != null)
				switch (t) {
					case "arraybuffer":
					case "blob":
						return "[Binary Data]";
					case "document":
						return "[Document]";
					case "json":
						try {
							return JSON.stringify(n);
						} catch {
							return "[Unserializable JSON]";
						}
					default:
						return String(n);
				}
		};
	function yt(e, r) {
		if (
			(r === void 0 && (r = {}),
			!(!("addEventListener" in e.XMLHttpRequest.prototype) || !("WeakMap" in e)))
		) {
			if (!e.__bugsnag_xhr_tracker__) {
				var n = new ge(),
					t = new WeakMap(),
					a = new WeakMap(),
					o = e.XMLHttpRequest.prototype.open,
					i = e.XMLHttpRequest.prototype.send,
					u = e.XMLHttpRequest.prototype.setRequestHeader;
				((e.XMLHttpRequest.prototype.open = function (f, c) {
					(this && t.set(this, { method: String(f), url: String(c) }), o.apply(this, arguments));
				}),
					(e.XMLHttpRequest.prototype.setRequestHeader = function (f, c) {
						if (this) {
							var d = t.get(this);
							d &&
								((d.headers = d.headers || {}),
								(d.headers[String(f)] = (d.headers[String(f)] || "") + String(c)));
						}
						u.apply(this, arguments);
					}),
					(e.XMLHttpRequest.prototype.send = function (f) {
						var c = this,
							d = t.get(this);
						if (d) {
							var g = a.get(this);
							g &&
								(this.removeEventListener("load", g.load),
								this.removeEventListener("error", g.error));
							var v = Date.now(),
								_ = {
									url: d.url,
									method: d.method,
									startTime: v,
									type: "xmlhttprequest",
									body: f,
									headers: d.headers,
								},
								h = n.start(_),
								l = h.onRequestEnd,
								p = function () {
									return mt(c.getAllResponseHeaders());
								},
								y = function () {
									l({
										endTime: Date.now(),
										status: c.status,
										state: "success",
										headers: p(),
										body: Ve(c),
									});
								},
								T = function () {
									l({ endTime: Date.now(), state: "error", headers: p(), body: Ve(c) });
								};
							(this.addEventListener("load", y),
								this.addEventListener("error", T),
								this && a.set(this, { load: y, error: T }));
						}
						i.apply(this, arguments);
					}),
					(e.__bugsnag_xhr_tracker__ = n));
			}
			return e.__bugsnag_xhr_tracker__;
		}
	}
	var Ue = yt;
	function Ke(e, r) {
		if ((r === void 0 && (r = []), !e || typeof e != "string")) return !0;
		var n = e.replace(/\?.*$/, "");
		return P(r, n);
	}
	function bt(e, r) {
		r === void 0 && (r = []);
		var n = [e._config.endpoints.notify, e._config.endpoints.sessions].concat(r).filter(Boolean);
		return function (t) {
			return Ke(t, n);
		};
	}
	function St(e) {
		return e && Date.now() - e;
	}
	var Xe = { shouldIgnoreUrl: Ke, createUrlFilter: bt, getDuration: St },
		he = "request",
		Et = function (e, r) {
			(e === void 0 && (e = []), r === void 0 && (r = window));
			var n = [],
				t = {
					load: function (a) {
						if (!a._isBreadcrumbTypeEnabled("request")) return;
						var o = a.getPlugin("requestTracker");
						if (!o)
							try {
								var i = C({}),
									u = i.createRequestTrackerPlugin,
									s = u(e, r);
								(a._loadPlugin(s), (o = a.getPlugin("requestTracker")));
							} catch (c) {
								a._logger.warn(
									"Failed to auto-load request tracker, falling back to direct monkey-patching:",
									c.message,
								);
							}
						if (o) return f(o);
						function f(c) {
							var d = c.fetchTracker,
								g = c.xhrTracker,
								v = c.urlFilter,
								_ = c.getDuration,
								h = function (l) {
									if (!v(l.url))
										return {
											onRequestEnd: function (p) {
												var y = _(l.startTime),
													T = { method: l.method, status: p.status, url: l.url, duration: y },
													S = l.type === "fetch" ? "fetch()" : "XMLHttpRequest";
												p.state === "error"
													? a.leaveBreadcrumb(
															S + " error",
															{ method: l.method, url: l.url, duration: y },
															he,
														)
													: p.status >= 400
														? a.leaveBreadcrumb(S + " failed", T, he)
														: a.leaveBreadcrumb(S + " succeeded", T, he);
											},
										};
								};
							(d && (d.onStart(h), n.push(d._restore)), g && (g.onStart(h), n.push(g._restore)));
						}
					},
				};
			return t;
		},
		Ge = {};
	Ge = function (e) {
		e === void 0 && (e = window);
		var r = {
			load: function (n) {
				if ("addEventListener" in e && n._isBreadcrumbTypeEnabled("navigation")) {
					var t = function (a) {
						return function () {
							return n.leaveBreadcrumb(a, {}, "navigation");
						};
					};
					(e.addEventListener("pagehide", t("Page hidden"), !0),
						e.addEventListener("pageshow", t("Page shown"), !0),
						e.addEventListener("load", t("Page loaded"), !0),
						e.document.addEventListener("DOMContentLoaded", t("DOMContentLoaded"), !0),
						e.addEventListener("load", function () {
							return e.addEventListener("popstate", t("Navigated back"), !0);
						}),
						e.addEventListener(
							"hashchange",
							function (a) {
								var o = a.oldURL
									? { from: Y(a.oldURL, e), to: Y(a.newURL, e), state: ze(e) }
									: { to: Y(e.location.href, e) };
								n.leaveBreadcrumb("Hash changed", o, "navigation");
							},
							!0,
						),
						e.history.pushState && Je(n, e.history, "pushState", e, !0),
						e.history.replaceState && Je(n, e.history, "replaceState", e));
				}
			},
		};
		return r;
	};
	var Y = function (e, r) {
			var n = r.document.createElement("A");
			return ((n.href = e), "" + n.pathname + n.search + n.hash);
		},
		Tt = function (e, r, n, t) {
			var a = Y(e.location.href, e);
			return { title: n, state: r, prevState: ze(e), to: t || a, from: a };
		},
		Je = function (e, r, n, t, a) {
			a === void 0 && (a = !1);
			var o = r[n];
			r[n] = function (i, u, s) {
				(e.leaveBreadcrumb("History " + n, Tt(t, i, u, s), "navigation"),
					a && typeof e.resetEventCount == "function" && e.resetEventCount(),
					o.apply(r, [i, u].concat(s !== void 0 ? s : [])));
			};
		},
		ze = function (e) {
			try {
				return e.history.state;
			} catch {}
		},
		Ot = function (e) {
			return (
				e === void 0 && (e = window),
				{
					load: function (r) {
						"addEventListener" in e &&
							r._isBreadcrumbTypeEnabled("user") &&
							e.addEventListener(
								"click",
								function (n) {
									var t, a;
									try {
										((t = wt(n.target)), (a = We(n.target, e)));
									} catch {
										((t = "[hidden]"),
											(a = "[hidden]"),
											r._logger.error(
												"Cross domain error when tracking click event. See docs: https://tinyurl.com/yy3rn63z",
											));
									}
									r.leaveBreadcrumb("UI click", { targetText: t, targetSelector: a }, "user");
								},
								!0,
							);
					},
				}
			);
		},
		Nt = /^\s*([^\s][\s\S]{0,139}[^\s])?\s*/;
	function wt(e) {
		var r = e.textContent || e.innerText || "";
		return (
			!r && (e.type === "submit" || e.type === "button") && (r = e.value),
			(r = r.replace(Nt, "$1")),
			r.length > 140 ? r.slice(0, 135) + "(...)" : r
		);
	}
	function We(e, r) {
		var n = [e.tagName];
		if (
			(e.id && n.push("#" + e.id),
			e.className && e.className.length && n.push("." + e.className.split(" ").join(".")),
			!r.document.querySelectorAll || !Array.prototype.indexOf)
		)
			return n.join("");
		try {
			if (r.document.querySelectorAll(n.join("")).length === 1) return n.join("");
		} catch {
			return n.join("");
		}
		if (e.parentNode.childNodes.length > 1) {
			var t = Array.prototype.indexOf.call(e.parentNode.childNodes, e) + 1;
			n.push(":nth-child(" + t + ")");
		}
		return r.document.querySelectorAll(n.join("")).length === 1
			? n.join("")
			: e.parentNode
				? We(e.parentNode, r) + " > " + n.join("")
				: n.join("");
	}
	var Ye = 200,
		Qe = 5e5,
		xt = function (e, r) {
			return (
				e === void 0 && (e = document),
				r === void 0 && (r = window),
				{
					load: function (n) {
						if (!n._config.trackInlineScripts) return;
						var t = r.location.href,
							a = "",
							o = !!e.attachEvent,
							i = o ? e.readyState === "complete" : e.readyState !== "loading",
							u = function () {
								return e.documentElement.outerHTML;
							};
						a = u();
						var s = e.onreadystatechange;
						e.onreadystatechange = function () {
							e.readyState === "interactive" && ((a = u()), (i = !0));
							try {
								s.apply(this, arguments);
							} catch {}
						};
						var f = null,
							c = function (l) {
								f = l;
							},
							d = function () {
								var l = e.currentScript || f;
								if (!l && !i) {
									var p = e.scripts || e.getElementsByTagName("script");
									l = p[p.length - 1];
								}
								return l;
							},
							g = function (l) {
								(!i || !a) && (a = u());
								var p = ["<!-- DOC START -->"].concat(
										a.split(`
`),
									),
									y = l - 1,
									T = Math.max(y - 3, 0),
									S = Math.min(y + 3, p.length);
								return x(
									p.slice(T, S),
									function (w, D, $) {
										return ((w[T + 1 + $] = D.length <= Ye ? D : D.substr(0, Ye)), w);
									},
									{},
								);
							};
						n.addOnError(function (l) {
							l.errors[0].stacktrace = O(l.errors[0].stacktrace, function (w) {
								return !/__trace__$/.test(w.method);
							});
							var p = l.errors[0].stacktrace[0],
								y = function (w) {
									return w.replace(/#.*$/, "").replace(/\?.*$/, "");
								};
							if (!(p && p.file && y(p.file) !== y(t))) {
								var T = d();
								if (T) {
									var S = T.innerHTML;
									(l.addMetadata("script", "content", S.length <= Qe ? S : S.substr(0, Qe)),
										p && p.lineNumber && (p.code = g(p.lineNumber)));
								}
							}
						}, !0);
						var v = R(
								["setTimeout", "setInterval", "setImmediate", "requestAnimationFrame"],
								function (l) {
									return pe(r, l, function (p) {
										return h(p, function (y) {
											return {
												get: function () {
													return y[0];
												},
												replace: function (T) {
													y[0] = T;
												},
											};
										});
									});
								},
							),
							_ = v[0];
						R(
							[
								"EventTarget",
								"Window",
								"Node",
								"ApplicationCache",
								"AudioTrackList",
								"ChannelMergerNode",
								"CryptoOperation",
								"EventSource",
								"FileReader",
								"HTMLUnknownElement",
								"IDBDatabase",
								"IDBRequest",
								"IDBTransaction",
								"KeyOperation",
								"MediaController",
								"MessagePort",
								"ModalWindow",
								"Notification",
								"SVGElementInstance",
								"Screen",
								"TextTrack",
								"TextTrackCue",
								"TextTrackList",
								"WebSocket",
								"WebSocketWorker",
								"Worker",
								"XMLHttpRequest",
								"XMLHttpRequestEventTarget",
								"XMLHttpRequestUpload",
								"MediaSource",
								"MediaRecorder",
								"MediaStream",
								"ServiceWorker",
								"ServiceWorkerContainer",
								"ServiceWorkerRegistration",
								"BroadcastChannel",
								"RTCPeerConnection",
								"RTCDataChannel",
								"AbortSignal",
								"MediaQueryList",
								"ShadowRoot",
								"FontFaceSet",
								"Animation",
								"PermissionStatus",
								"PaymentRequest",
								"VideoTrackList",
							],
							function (l) {
								!r[l] ||
									!r[l].prototype ||
									!Object.prototype.hasOwnProperty.call(r[l].prototype, "addEventListener") ||
									(pe(r[l].prototype, "addEventListener", function (p) {
										return h(p, Ze);
									}),
									pe(r[l].prototype, "removeEventListener", function (p) {
										return h(p, Ze, !0);
									}));
							},
						);
						function h(l, p, y) {
							return (
								y === void 0 && (y = !1),
								function () {
									for (var T = arguments.length, S = new Array(T), w = 0; w < T; w++)
										S[w] = arguments[w];
									try {
										var D = p(S),
											$ = D.get();
										if ((y && l.apply(this, S), typeof $ != "function")) return l.apply(this, S);
										if ($.__trace__) D.replace($.__trace__);
										else {
											var me = d();
											(($.__trace__ = function () {
												(c(me),
													_(function () {
														c(null);
													}, 0));
												for (var nr = arguments.length, ar = new Array(nr), Q = 0; Q < nr; Q++)
													ar[Q] = arguments[Q];
												var At = $.apply(this, ar);
												return (c(null), At);
											}),
												($.__trace__.__trace__ = $.__trace__),
												D.replace($.__trace__));
										}
									} catch {}
									if (l.apply) return l.apply(this, S);
									switch (S.length) {
										case 1:
											return l(S[0]);
										case 2:
											return l(S[0], S[1]);
										default:
											return l();
									}
								}
							);
						}
					},
					configSchema: {
						trackInlineScripts: {
							validate: function (n) {
								return n === !0 || n === !1;
							},
							defaultValue: function () {
								return !0;
							},
							message: "should be true|false",
						},
					},
				}
			);
		};
	function pe(e, r, n) {
		var t = e[r];
		if (!t) return t;
		var a = n(t);
		return ((e[r] = a), t);
	}
	function Ze(e) {
		var r = !!e[1] && typeof e[1].handleEvent == "function";
		return {
			get: function () {
				return r ? e[1].handleEvent : e[1];
			},
			replace: function (n) {
				r ? (e[1].handleEvent = n) : (e[1] = n);
			},
		};
	}
	var Rt = {
			load: function (e) {
				e._sessionDelegate = $t;
			},
		},
		$t = {
			startSession: function (e, r) {
				var n = e;
				return (
					(n._session = r),
					(n._pausedSession = null),
					n._config.enabledReleaseStages !== null &&
					!P(n._config.enabledReleaseStages, n._config.releaseStage)
						? (n._logger.warn(
								"Session not sent due to releaseStage/enabledReleaseStages configuration",
							),
							n)
						: (n._delivery.sendSession({
								notifier: n._notifier,
								device: r.device,
								app: r.app,
								sessions: [{ id: r.id, startedAt: r.startedAt, user: r._user }],
							}),
							n)
				);
			},
			resumeSession: function (e) {
				return e._session
					? e
					: e._pausedSession
						? ((e._session = e._pausedSession), (e._pausedSession = null), e)
						: e.startSession();
			},
			pauseSession: function (e) {
				((e._pausedSession = e._session), (e._session = null));
			},
		},
		Dt = {
			load: function (e) {
				e._config.collectUserIp ||
					e.addOnError(function (r) {
						(r._user && typeof r._user.id > "u" && delete r._user.id,
							(r._user = E({ id: "[REDACTED]" }, r._user)),
							(r.request = E({ clientIp: "[REDACTED]" }, r.request)));
					});
			},
			configSchema: {
				collectUserIp: {
					defaultValue: function () {
						return !0;
					},
					message: "should be true|false",
					validate: function (e) {
						return e === !0 || e === !1;
					},
				},
			},
		},
		_e = {};
	_e = {
		load: function (e) {
			e.addOnError(function (r) {
				var n = x(
					r.errors,
					function (t, a) {
						return t.concat(a.stacktrace);
					},
					[],
				);
				R(n, function (t) {
					t.file = kt(t.file);
				});
			});
		},
	};
	var kt = (_e._strip = function (e) {
			return typeof e == "string" ? e.replace(/\?.*$/, "").replace(/#.*$/, "") : e;
		}),
		H = {},
		er = [
			"events.[].metaData",
			"events.[].breadcrumbs.[].metaData",
			"events.[].request",
			"events.[].response",
		];
	((H.event = function (e, r) {
		var n = J(e, null, null, { redactedPaths: er, redactedKeys: r });
		return (
			n.length > 1e6 &&
				((e.events[0]._metadata = {
					notifier:
						`WARNING!
Serialized payload was ` +
						n.length / 1e6 +
						`MB (limit = 1MB)
metadata was removed`,
				}),
				(n = J(e, null, null, { redactedPaths: er, redactedKeys: r }))),
			n
		);
	}),
		(H.session = function (e, r) {
			var n = J(e, null, null);
			return n;
		}));
	var ve = {};
	ve = function (e, r) {
		return (
			r === void 0 && (r = window),
			{
				sendEvent: function (n, t) {
					if ((t === void 0 && (t = function () {}), e._config.endpoints.notify === null)) {
						var a = new Error("Event not sent due to incomplete endpoint configuration");
						return t(a);
					}
					var o = rr(e._config, "notify", "4", r),
						i = H.event(n, e._config.redactedKeys),
						u = new r.XDomainRequest();
					((u.onload = function () {
						t(null);
					}),
						(u.onerror = function () {
							var s = new Error("Event failed to send");
							(e._logger.error("Event failed to send\u2026", s),
								i.length > 1e6 &&
									e._logger.warn("Event oversized (" + (i.length / 1e6).toFixed(2) + " MB)"),
								t(s));
						}),
						u.open("POST", o),
						setTimeout(function () {
							try {
								u.send(i);
							} catch (s) {
								(e._logger.error(s), t(s));
							}
						}, 0));
				},
				sendSession: function (n, t) {
					if ((t === void 0 && (t = function () {}), e._config.endpoints.sessions === null)) {
						var a = new Error("Session not sent due to incomplete endpoint configuration");
						return t(a);
					}
					var o = rr(e._config, "sessions", "1", r),
						i = new r.XDomainRequest();
					((i.onload = function () {
						t(null);
					}),
						i.open("POST", o),
						setTimeout(function () {
							try {
								i.send(H.session(n, e._config.redactedKeys));
							} catch (u) {
								(e._logger.error(u), t(u));
							}
						}, 0));
				},
			}
		);
	};
	var rr = function (e, r, n, t) {
			var a = JSON.parse(JSON.stringify(new Date())),
				o = Pt(e.endpoints[r], t.location.protocol);
			return (
				o +
				"?apiKey=" +
				encodeURIComponent(e.apiKey) +
				"&payloadVersion=" +
				n +
				"&sentAt=" +
				encodeURIComponent(a)
			);
		},
		Pt = (ve._matchPageProtocol = function (e, r) {
			return r === "http:" ? e.replace(/^https:/, "http:") : e;
		});
	function tr(e, r) {
		if (
			e.isSecureContext &&
			e.crypto &&
			e.crypto.subtle &&
			e.crypto.subtle.digest &&
			typeof TextEncoder == "function"
		) {
			var n = new TextEncoder().encode(r);
			return e.crypto.subtle.digest("SHA-1", n).then(function (t) {
				var a = Array.from(new Uint8Array(t)),
					o = a
						.map(function (i) {
							return i.toString(16).padStart(2, "0");
						})
						.join("");
				return "sha1 " + o;
			});
		}
		return Promise.resolve();
	}
	var Lt = function (e, r) {
			return (
				r === void 0 && (r = window),
				{
					sendEvent: function (n, t) {
						t === void 0 && (t = function () {});
						try {
							var a = e._config.endpoints.notify;
							if (a === null) {
								var o = new Error("Event not sent due to incomplete endpoint configuration");
								return t(o);
							}
							var i = new r.XMLHttpRequest(),
								u = H.event(n, e._config.redactedKeys);
							((i.onreadystatechange = function () {
								if (i.readyState === r.XMLHttpRequest.DONE) {
									var s = i.status;
									if (s === 0 || s >= 400) {
										var f = new Error("Request failed with status " + s);
										(e._logger.error("Event failed to send\u2026", f),
											u.length > 1e6 &&
												e._logger.warn("Event oversized (" + (u.length / 1e6).toFixed(2) + " MB)"),
											t(f));
									} else t(null);
								}
							}),
								i.open("POST", a),
								i.setRequestHeader("Content-Type", "application/json"),
								i.setRequestHeader("Bugsnag-Api-Key", n.apiKey || e._config.apiKey),
								i.setRequestHeader("Bugsnag-Payload-Version", "4"),
								i.setRequestHeader("Bugsnag-Sent-At", new Date().toISOString()),
								e._config.sendPayloadChecksums &&
								typeof Promise < "u" &&
								Promise.toString().indexOf("[native code]") !== -1
									? tr(r, u)
											.then(function (s) {
												(s && i.setRequestHeader("Bugsnag-Integrity", s), i.send(u));
											})
											.catch(function (s) {
												(e._logger.error(s), i.send(u));
											})
									: i.send(u));
						} catch (s) {
							e._logger.error(s);
						}
					},
					sendSession: function (n, t) {
						t === void 0 && (t = function () {});
						try {
							var a = e._config.endpoints.sessions;
							if (a === null) {
								var o = new Error("Session not sent due to incomplete endpoint configuration");
								return t(o);
							}
							var i = new r.XMLHttpRequest(),
								u = H.session(n, e._config.redactedKeys);
							((i.onreadystatechange = function () {
								if (i.readyState === r.XMLHttpRequest.DONE) {
									var s = i.status;
									if (s === 0 || s >= 400) {
										var f = new Error("Request failed with status " + s);
										(e._logger.error("Session failed to send\u2026", f), t(f));
									} else t(null);
								}
							}),
								i.open("POST", a),
								i.setRequestHeader("Content-Type", "application/json"),
								i.setRequestHeader("Bugsnag-Api-Key", e._config.apiKey),
								i.setRequestHeader("Bugsnag-Payload-Version", "1"),
								i.setRequestHeader("Bugsnag-Sent-At", new Date().toISOString()),
								e._config.sendPayloadChecksums &&
								typeof Promise < "u" &&
								Promise.toString().indexOf("[native code]") !== -1
									? tr(r, u)
											.then(function (s) {
												(s && i.setRequestHeader("Bugsnag-Integrity", s), i.send(u));
											})
											.catch(function (s) {
												(e._logger.error(s), i.send(u));
											})
									: i.send(u));
						} catch (s) {
							e._logger.error(s);
						}
					},
				}
			);
		},
		I = {},
		Mt = "Bugsnag JavaScript",
		Bt = "9.1.0",
		Ct = "https://github.com/bugsnag/bugsnag-js",
		Ft = E({}, K.schema, tt),
		N = {
			_client: null,
			createClient: function (e) {
				(typeof e == "string" && (e = { apiKey: e }), e || (e = {}));
				var r = [ct, dt(), lt(), gt(), ht, Rt, Dt, _e, at(), ot(), Ge(), Ot(), Et(), je, xt()],
					n = new ce(e, Ft, r, { name: Mt, version: Bt, url: Ct });
				return (
					n._setDelivery(window.XDomainRequest ? ve : Lt),
					n._logger.debug("Loaded!"),
					n.leaveBreadcrumb("Bugsnag loaded", {}, "state"),
					n._config.autoTrackSessions ? n.startSession() : n
				);
			},
			start: function (e) {
				return N._client
					? (N._client._logger.warn("Bugsnag.start() was called more than once. Ignoring."),
						N._client)
					: ((N._client = N.createClient(e)), N._client);
			},
			isStarted: function () {
				return N._client != null;
			},
		};
	return (
		R(["resetEventCount"].concat(k(ce.prototype)), function (e) {
			/^_/.test(e) ||
				(N[e] = function () {
					if (!N._client)
						return console.log("Bugsnag." + e + "() was called before Bugsnag.start()");
					N._client._depth += 1;
					var r = N._client[e].apply(N._client, arguments);
					return ((N._client._depth -= 1), r);
				});
		}),
		(I = N),
		(I.Client = ce),
		(I.Event = ne),
		(I.Session = se),
		(I.Breadcrumb = ae),
		(I.default = N),
		I
	);
});
/** @line 1 */
(function () {
	var e = function (e) {
			var t;
			return function (n) {
				return (t || e((t = { exports: {}, parent: n }), t.exports), t.exports);
			};
		},
		t = e(function (e, t) {
			var n = ek.createUrlFilter,
				r = ek.getDuration;
			e.exports = {
				RequestTracker: e_,
				createFetchTracker: eS,
				createXhrTracker: eO,
				createUrlFilter: n,
				getDuration: r,
				createRequestTrackerPlugin: function (e, t) {
					return (
						void 0 === e && (e = []),
						void 0 === t && (t = window),
						{
							name: "requestTracker",
							load: function (o) {
								try {
									var a = eS(t),
										i = eO(t),
										s = n(o, e);
									return { fetchTracker: a, xhrTracker: i, urlFilter: s, getDuration: r };
								} catch (e) {
									throw (
										o._logger.error("Failed to load request tracker:", e),
										Error("Request tracking is not available: " + e.message)
									);
								}
							},
						}
					);
				},
			};
		}),
		n = e(function (e, t) {
			!(function (n, r) {
				"use strict";
				"object" == typeof t ? (e.exports = r()) : (n.StackFrame = r());
			})(this, function () {
				"use strict";
				function e(e) {
					return e.charAt(0).toUpperCase() + e.substring(1);
				}
				function t(e) {
					return function () {
						return this[e];
					};
				}
				var n = ["isConstructor", "isEval", "isNative", "isToplevel"],
					r = ["columnNumber", "lineNumber"],
					o = ["fileName", "functionName", "source"],
					a = n.concat(r, o, ["args"], ["evalOrigin"]);
				function i(t) {
					if (t)
						for (var n = 0; n < a.length; n++) void 0 !== t[a[n]] && this["set" + e(a[n])](t[a[n]]);
				}
				((i.prototype = {
					getArgs: function () {
						return this.args;
					},
					setArgs: function (e) {
						if ("[object Array]" !== Object.prototype.toString.call(e))
							throw TypeError("Args must be an Array");
						this.args = e;
					},
					getEvalOrigin: function () {
						return this.evalOrigin;
					},
					setEvalOrigin: function (e) {
						if (e instanceof i) this.evalOrigin = e;
						else if (e instanceof Object) this.evalOrigin = new i(e);
						else throw TypeError("Eval Origin must be an Object or StackFrame");
					},
					toString: function () {
						var e = this.getFileName() || "",
							t = this.getLineNumber() || "",
							n = this.getColumnNumber() || "",
							r = this.getFunctionName() || "";
						return this.getIsEval()
							? e
								? "[eval] (" + e + ":" + t + ":" + n + ")"
								: "[eval]:" + t + ":" + n
							: r
								? r + " (" + e + ":" + t + ":" + n + ")"
								: e + ":" + t + ":" + n;
					},
				}),
					(i.fromString = function (e) {
						var t = e.indexOf("("),
							n = e.lastIndexOf(")"),
							r = e.substring(0, t),
							o = e.substring(t + 1, n).split(","),
							a = e.substring(n + 1);
						if (0 === a.indexOf("@"))
							var s = /@(.+?)(?::(\d+))?(?::(\d+))?$/.exec(a, ""),
								u = s[1],
								c = s[2],
								l = s[3];
						return new i({
							functionName: r,
							args: o || void 0,
							fileName: u,
							lineNumber: c || void 0,
							columnNumber: l || void 0,
						});
					}));
				for (var s = 0; s < n.length; s++)
					((i.prototype["get" + e(n[s])] = t(n[s])),
						(i.prototype["set" + e(n[s])] = (function (e) {
							return function (t) {
								this[e] = !!t;
							};
						})(n[s])));
				for (var u = 0; u < r.length; u++)
					((i.prototype["get" + e(r[u])] = t(r[u])),
						(i.prototype["set" + e(r[u])] = (function (e) {
							return function (t) {
								if (!(!isNaN(parseFloat(t)) && isFinite(t)))
									throw TypeError(e + " must be a Number");
								this[e] = Number(t);
							};
						})(r[u])));
				for (var c = 0; c < o.length; c++)
					((i.prototype["get" + e(o[c])] = t(o[c])),
						(i.prototype["set" + e(o[c])] = (function (e) {
							return function (t) {
								this[e] = String(t);
							};
						})(o[c])));
				return i;
			});
		}),
		r = function (e, t, n) {
			for (var r = n, o = 0, a = e.length; o < a; o++) r = t(r, e[o], o, e);
			return r;
		},
		o = function (e, t) {
			return r(
				e,
				function (e, n, r, o) {
					return t(n, r, o) ? e.concat(n) : e;
				},
				[],
			);
		},
		a = !{ toString: null }.propertyIsEnumerable("toString"),
		i = [
			"toString",
			"toLocaleString",
			"valueOf",
			"hasOwnProperty",
			"isPrototypeOf",
			"propertyIsEnumerable",
			"constructor",
		],
		s = function (e) {
			var t,
				n = [];
			for (t in e) Object.prototype.hasOwnProperty.call(e, t) && n.push(t);
			if (!a) return n;
			for (var r = 0, o = i.length; r < o; r++)
				Object.prototype.hasOwnProperty.call(e, i[r]) && n.push(i[r]);
			return n;
		},
		u = function (e) {
			return "[object Array]" === Object.prototype.toString.call(e);
		},
		c = function (e, t) {
			return r(
				e,
				function (e, n, r, o) {
					return !0 === e || n === t;
				},
				!1,
			);
		},
		l = function (e, t) {
			return (
				void 0 === e && (e = 1),
				void 0 === t && (t = 1 / 0),
				function (n) {
					return "number" == typeof n && parseInt("" + n, 10) === n && n >= e && n <= t;
				}
			);
		},
		f = function (e) {
			return "string" == typeof e && !!e.length;
		},
		d = function (e) {
			return (
				"function" == typeof e ||
				(u(e) &&
					o(e, function (e) {
						return "function" == typeof e;
					}).length === e.length)
			);
		},
		g = ["navigation", "request", "process", "log", "user", "state", "error", "manual"],
		h = {},
		p = function () {
			return { unhandledExceptions: !0, unhandledRejections: !0 };
		};
	h.schema = {
		apiKey: {
			defaultValue: function () {
				return null;
			},
			message: "is required",
			validate: f,
		},
		appVersion: {
			defaultValue: function () {},
			message: "should be a string",
			validate: function (e) {
				return void 0 === e || f(e);
			},
		},
		appType: {
			defaultValue: function () {},
			message: "should be a string",
			validate: function (e) {
				return void 0 === e || f(e);
			},
		},
		autoDetectErrors: {
			defaultValue: function () {
				return !0;
			},
			message: "should be true|false",
			validate: function (e) {
				return !0 === e || !1 === e;
			},
		},
		enabledErrorTypes: {
			defaultValue: function () {
				return p();
			},
			message:
				"should be an object containing the flags { unhandledExceptions:true|false, unhandledRejections:true|false }",
			allowPartialObject: !0,
			validate: function (e) {
				if ("object" != typeof e || !e) return !1;
				var t = s(e),
					n = s(p());
				return (
					!(
						o(t, function (e) {
							return c(n, e);
						}).length < t.length
					) &&
					!(
						o(s(e), function (t) {
							return "boolean" != typeof e[t];
						}).length > 0
					)
				);
			},
		},
		onError: {
			defaultValue: function () {
				return [];
			},
			message: "should be a function or array of functions",
			validate: d,
		},
		onSession: {
			defaultValue: function () {
				return [];
			},
			message: "should be a function or array of functions",
			validate: d,
		},
		onBreadcrumb: {
			defaultValue: function () {
				return [];
			},
			message: "should be a function or array of functions",
			validate: d,
		},
		endpoints: {
			defaultValue: function (e) {
				return void 0 === e
					? { notify: "https://notify.bugsnag.com", sessions: "https://sessions.bugsnag.com" }
					: { notify: null, sessions: null };
			},
			message: "should be an object containing endpoint URLs { notify, sessions }",
			validate: function (e) {
				return (
					e &&
					"object" == typeof e &&
					f(e.notify) &&
					f(e.sessions) &&
					0 ===
						o(s(e), function (e) {
							return !c(["notify", "sessions"], e);
						}).length
				);
			},
		},
		autoTrackSessions: {
			defaultValue: function (e) {
				return !0;
			},
			message: "should be true|false",
			validate: function (e) {
				return !0 === e || !1 === e;
			},
		},
		enabledReleaseStages: {
			defaultValue: function () {
				return null;
			},
			message: "should be an array of strings",
			validate: function (e) {
				return (
					null === e ||
					(u(e) &&
						o(e, function (e) {
							return "string" == typeof e;
						}).length === e.length)
				);
			},
		},
		releaseStage: {
			defaultValue: function () {
				return "production";
			},
			message: "should be a string",
			validate: function (e) {
				return "string" == typeof e && e.length;
			},
		},
		maxBreadcrumbs: {
			defaultValue: function () {
				return 25;
			},
			message: "should be a number ≤100",
			validate: function (e) {
				return l(0, 100)(e);
			},
		},
		enabledBreadcrumbTypes: {
			defaultValue: function () {
				return g;
			},
			message: "should be null or a list of available breadcrumb types (" + g.join(",") + ")",
			validate: function (e) {
				return (
					null === e ||
					(u(e) &&
						r(
							e,
							function (e, t) {
								return !1 === e ? e : c(g, t);
							},
							!0,
						))
				);
			},
		},
		context: {
			defaultValue: function () {},
			message: "should be a string",
			validate: function (e) {
				return void 0 === e || "string" == typeof e;
			},
		},
		user: {
			defaultValue: function () {
				return {};
			},
			message: "should be an object with { id, email, name } properties",
			validate: function (e) {
				return (
					null === e ||
					(e &&
						r(
							s(e),
							function (e, t) {
								return e && c(["id", "email", "name"], t);
							},
							!0,
						))
				);
			},
		},
		metadata: {
			defaultValue: function () {
				return {};
			},
			message: "should be an object",
			validate: function (e) {
				return "object" == typeof e && null !== e;
			},
		},
		logger: {
			defaultValue: function () {},
			message: "should be null or an object with methods { debug, info, warn, error }",
			validate: function (e) {
				return (
					!e ||
					(e &&
						r(
							["debug", "info", "warn", "error"],
							function (t, n) {
								return t && "function" == typeof e[n];
							},
							!0,
						))
				);
			},
		},
		redactedKeys: {
			defaultValue: function () {
				return ["password"];
			},
			message: "should be an array of strings|regexes",
			validate: function (e) {
				return (
					u(e) &&
					e.length ===
						o(e, function (e) {
							return "string" == typeof e || (e && "function" == typeof e.test);
						}).length
				);
			},
		},
		plugins: {
			defaultValue: function () {
				return [];
			},
			message: "should be an array of plugin objects",
			validate: function (e) {
				return (
					u(e) &&
					e.length ===
						o(e, function (e) {
							return e && "object" == typeof e && "function" == typeof e.load;
						}).length
				);
			},
		},
		featureFlags: {
			defaultValue: function () {
				return [];
			},
			message: 'should be an array of objects that have a "name" property',
			validate: function (e) {
				return (
					u(e) &&
					e.length ===
						o(e, function (e) {
							return e && "object" == typeof e && "string" == typeof e.name;
						}).length
				);
			},
		},
		reportUnhandledPromiseRejectionsAsHandled: {
			defaultValue: function () {
				return !1;
			},
			message: "should be true|false",
			validate: function (e) {
				return !0 === e || !1 === e;
			},
		},
		sendPayloadChecksums: {
			defaultValue: function () {
				return !1;
			},
			message: "should be true|false",
			validate: function (e) {
				return !0 === e || !1 === e;
			},
		},
	};
	var v = {};
	!(function (e, t) {
		"use strict";
		"object" == typeof v ? (v = t(n({}))) : (e.ErrorStackParser = t(e.StackFrame));
	})(this, function (e) {
		"use strict";
		var t = /(^|@)\S+:\d+/,
			n = /^\s*at .*(\S+:\d+|\(native\))/m,
			r = /^(eval@)?(\[native code])?$/;
		return {
			parse: function (e) {
				if (void 0 !== e.stacktrace || void 0 !== e["opera#sourceloc"]) return this.parseOpera(e);
				if (e.stack && e.stack.match(n)) return this.parseV8OrIE(e);
				if (e.stack) return this.parseFFOrSafari(e);
				throw Error("Cannot parse given Error object");
			},
			extractLocation: function (e) {
				if (-1 === e.indexOf(":")) return [e];
				var t = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(e.replace(/[()]/g, ""));
				return [t[1], t[2] || void 0, t[3] || void 0];
			},
			parseV8OrIE: function (t) {
				return t.stack
					.split("\n")
					.filter(function (e) {
						return !!e.match(n);
					}, this)
					.map(function (t) {
						t.indexOf("(eval ") > -1 &&
							(t = t.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(,.*$)/g, ""));
						var n = t
								.replace(/^\s+/, "")
								.replace(/\(eval code/g, "(")
								.replace(/^.*?\s+/, ""),
							r = n.match(/ (\(.+\)$)/);
						n = r ? n.replace(r[0], "") : n;
						var o = this.extractLocation(r ? r[1] : n);
						return new e({
							functionName: (r && n) || void 0,
							fileName: ["eval", "<anonymous>"].indexOf(o[0]) > -1 ? void 0 : o[0],
							lineNumber: o[1],
							columnNumber: o[2],
							source: t,
						});
					}, this);
			},
			parseFFOrSafari: function (t) {
				return t.stack
					.split("\n")
					.filter(function (e) {
						return !e.match(r);
					}, this)
					.map(function (t) {
						if (
							(t.indexOf(" > eval") > -1 &&
								(t = t.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")),
							-1 === t.indexOf("@") && -1 === t.indexOf(":"))
						)
							return new e({ functionName: t });
						var n = /((.*".+"[^@]*)?[^@]*)(?:@)/,
							r = t.match(n),
							o = r && r[1] ? r[1] : void 0,
							a = this.extractLocation(t.replace(n, ""));
						return new e({
							functionName: o,
							fileName: a[0],
							lineNumber: a[1],
							columnNumber: a[2],
							source: t,
						});
					}, this);
			},
			parseOpera: function (e) {
				return !e.stacktrace ||
					(e.message.indexOf("\n") > -1 &&
						e.message.split("\n").length > e.stacktrace.split("\n").length)
					? this.parseOpera9(e)
					: e.stack
						? this.parseOpera11(e)
						: this.parseOpera10(e);
			},
			parseOpera9: function (t) {
				for (
					var n = /Line (\d+).*script (?:in )?(\S+)/i,
						r = t.message.split("\n"),
						o = [],
						a = 2,
						i = r.length;
					a < i;
					a += 2
				) {
					var s = n.exec(r[a]);
					s && o.push(new e({ fileName: s[2], lineNumber: s[1], source: r[a] }));
				}
				return o;
			},
			parseOpera10: function (t) {
				for (
					var n = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
						r = t.stacktrace.split("\n"),
						o = [],
						a = 0,
						i = r.length;
					a < i;
					a += 2
				) {
					var s = n.exec(r[a]);
					s &&
						o.push(
							new e({
								functionName: s[3] || void 0,
								fileName: s[2],
								lineNumber: s[1],
								source: r[a],
							}),
						);
				}
				return o;
			},
			parseOpera11: function (n) {
				return n.stack
					.split("\n")
					.filter(function (e) {
						return !!e.match(t) && !e.match(/^Error created at/);
					}, this)
					.map(function (t) {
						var n,
							r = t.split("@"),
							o = this.extractLocation(r.pop()),
							a = r.shift() || "",
							i =
								a.replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") ||
								void 0;
						return (
							a.match(/\(([^)]*)\)/) && (n = a.replace(/^[^(]+\(([^)]*)\)$/, "$1")),
							new e({
								functionName: i,
								args: void 0 === n || "[arguments not available]" === n ? void 0 : n.split(","),
								fileName: o[0],
								lineNumber: o[1],
								columnNumber: o[2],
								source: t,
							})
						);
					}, this);
			},
		};
	});
	var m = function (e) {
			for (var t = 1; t < arguments.length; t++) {
				var n = arguments[t];
				for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
			}
			return e;
		},
		y = m({}, v, {
			parse: function (e) {
				for (var t = v.parse.call(this, e), n = 0; n < t.length; n++) {
					var r = t[n];
					(void 0 === r.functionName || null === r.functionName || "" === r.functionName) &&
						"string" == typeof r.fileName &&
						/^async\s+/.test(r.fileName) &&
						((r.fileName = r.fileName.replace(/^async\s+/, "")), (r.functionName = "async"));
				}
				return t;
			},
		}),
		_ = {};
	!(function (e, t) {
		"use strict";
		"object" == typeof _ ? (_ = t(n({}))) : (e.StackGenerator = t(e.StackFrame));
	})(this, function (e) {
		return {
			backtrace: function (t) {
				var n = [],
					r = 10;
				"object" == typeof t && "number" == typeof t.maxStackSize && (r = t.maxStackSize);
				for (var o = arguments.callee; o && n.length < r && o.arguments;) {
					for (var a = Array(o.arguments.length), i = 0; i < a.length; ++i) a[i] = o.arguments[i];
					/function(?:\s+([\w$]+))+\s*\(/.test(o.toString())
						? n.push(new e({ functionName: RegExp.$1 || void 0, args: a }))
						: n.push(new e({ args: a }));
					try {
						o = o.caller;
					} catch (e) {
						break;
					}
				}
				return n;
			},
		};
	});
	var b = function (e) {
			return (
				!!e &&
				(!!e.stack || !!e.stacktrace || !!e["opera#sourceloc"]) &&
				"string" == typeof (e.stack || e.stacktrace || e["opera#sourceloc"]) &&
				e.stack !== e.name + ": " + e.message
			);
		},
		S = function (e, t) {
			return r(
				e,
				function (e, n, r, o) {
					return e.concat(t(n, r, o));
				},
				[],
			);
		},
		E = function (e, t, n) {
			"string" != typeof t ||
				(n
					? "__proto__" !== t && "constructor" !== t && "prototype" !== t && e[t] && delete e[t][n]
					: delete e[t]);
		},
		w = function (e, t, n, r) {
			var o, a;
			return t
				? null === n
					? E(e, t)
					: ("object" == typeof n && (a = n),
						  "string" == typeof n && (((o = {})[n] = r), (a = o)),
						  a)
						? void (
								"__proto__" !== t &&
								"constructor" !== t &&
								"prototype" !== t &&
								(!e[t] && (e[t] = {}), (e[t] = m({}, e[t], a)))
							)
						: void 0
				: void 0;
		},
		O = function (e, t, n) {
			if ("string" == typeof t) {
				if (!n) return e[t];
				if (e[t]) return e[t][n];
			}
		},
		k = function (e, t, n, r) {
			var o, a, i, s, u;
			return JSON.stringify(
				((o = e),
				(a = r && r.redactedKeys ? r.redactedKeys : []),
				(i = r && r.redactedPaths ? r.redactedPaths : []),
				(s = []),
				(u = 0),
				(function e(t, n) {
					function r() {
						return n.length > 8 && u > 25e3;
					}
					if ((u++, n.length > 20 || r())) return "...";
					if (null === t || "object" != typeof t) return t;
					if (
						(function (e, t) {
							for (var n = 0, r = e.length; n < r; n++) if (e[n] === t) return !0;
							return !1;
						})(s, t)
					)
						return "[Circular]";
					if ((s.push(t), "function" == typeof t.toJSON))
						try {
							u--;
							var o = e(t.toJSON(), n);
							return (s.pop(), o);
						} catch (e) {
							return x(e);
						}
					if (
						t instanceof Error ||
						/^\[object (Error|(Dom)?Exception)\]$/.test(Object.prototype.toString.call(t))
					) {
						u--;
						var c = e({ name: t.name, message: t.message }, n);
						return (s.pop(), c);
					}
					if ("[object Array]" === Object.prototype.toString.call(t)) {
						for (var l = [], f = 0, d = t.length; f < d; f++) {
							if (r()) {
								l.push("...");
								break;
							}
							l.push(e(t[f], n.concat("[]")));
						}
						return (s.pop(), l);
					}
					var g = {};
					try {
						for (var h in t)
							if (Object.prototype.hasOwnProperty.call(t, h)) {
								if (
									(function (e, t) {
										for (var n = 0, r = e.length; n < r; n++) if (0 === t.indexOf(e[n])) return !0;
										return !1;
									})(i, n.join(".")) &&
									(function (e, t) {
										for (var n = 0, r = e.length; n < r; n++)
											if (
												("string" == typeof e[n] && e[n].toLowerCase() === t.toLowerCase()) ||
												(e[n] && "function" == typeof e[n].test && e[n].test(t))
											)
												return !0;
										return !1;
									})(a, h)
								) {
									g[h] = "[REDACTED]";
									continue;
								}
								if (r()) {
									g[h] = "...";
									break;
								}
								g[h] = e(
									(function (e, t) {
										try {
											return e[t];
										} catch (e) {
											return x(e);
										}
									})(t, h),
									n.concat(h),
								);
							}
					} catch (e) {}
					return (s.pop(), g);
				})(o, [])),
				t,
				n,
			);
		};
	function x(e) {
		return "[Throws: " + (e ? e.message : "?") + "]";
	}
	function j(e, t, n, r) {
		if ("string" == typeof n) {
			void 0 === r ? (r = null) : null !== r && "string" != typeof r && (r = k(r));
			var o = t[n];
			if ("number" == typeof o) {
				e[o] = { name: n, variant: r };
				return;
			}
			(e.push({ name: n, variant: r }), (t[n] = e.length - 1));
		}
	}
	var N = function (e, t, n) {
			var r = t[n];
			"number" == typeof r && ((e[r] = null), delete t[n]);
		},
		R = function (e, t, n) {
			if (u(t)) {
				for (var r = 0; r < t.length; ++r) {
					var o = t[r];
					null !== o && "object" == typeof o && j(e, n, o.name, o.variant);
				}
				return e;
			}
		},
		T = function (e) {
			switch (Object.prototype.toString.call(e)) {
				case "[object Error]":
				case "[object Exception]":
				case "[object DOMException]":
					return !0;
				default:
					return e instanceof Error;
			}
		};
	function D() {
		return (D = Object.assign
			? Object.assign.bind()
			: function (e) {
					for (var t = 1; t < arguments.length; t++) {
						var n = arguments[t];
						for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
					}
					return e;
				}).apply(null, arguments);
	}
	var q = (function () {
			function e(t, n, r, o, a) {
				(void 0 === r && (r = []),
					void 0 === o && (o = C()),
					(this.apiKey = void 0),
					(this.context = void 0),
					(this.groupingHash = void 0),
					(this.originalError = a),
					(this._handledState = o),
					(this.severity = this._handledState.severity),
					(this.unhandled = this._handledState.unhandled),
					(this.app = {}),
					(this.device = {}),
					(this.request = {}),
					(this.response = {}),
					(this.breadcrumbs = []),
					(this.threads = []),
					(this._metadata = {}),
					(this._features = []),
					(this._featuresIndex = {}),
					(this._user = {}),
					(this._session = void 0),
					(this._correlation = void 0),
					(this._groupingDiscriminator = void 0),
					(this.errors = [M(t, n, e.__type, r)]));
			}
			var t = e.prototype;
			return (
				(t.addMetadata = function (e, t, n) {
					return w(this._metadata, e, t, n);
				}),
				(t.setTraceCorrelation = function (e, t) {
					"string" == typeof e &&
						(this._correlation = D({ traceId: e }, "string" == typeof t ? { spanId: t } : {}));
				}),
				(t.getGroupingDiscriminator = function () {
					return this._groupingDiscriminator;
				}),
				(t.setGroupingDiscriminator = function (e) {
					var t = this._groupingDiscriminator;
					return (("string" == typeof e || null == e) && (this._groupingDiscriminator = e), t);
				}),
				(t.getMetadata = function (e, t) {
					return O(this._metadata, e, t);
				}),
				(t.clearMetadata = function (e, t) {
					return E(this._metadata, e, t);
				}),
				(t.addFeatureFlag = function (e, t) {
					(void 0 === t && (t = null), j(this._features, this._featuresIndex, e, t));
				}),
				(t.addFeatureFlags = function (e) {
					R(this._features, e, this._featuresIndex);
				}),
				(t.getFeatureFlags = function () {
					return S(o(this._features, Boolean), function (e) {
						var t = e.name,
							n = e.variant,
							r = { featureFlag: t };
						return ("string" == typeof n && (r.variant = n), r);
					});
				}),
				(t.clearFeatureFlag = function (e) {
					N(this._features, this._featuresIndex, e);
				}),
				(t.clearFeatureFlags = function () {
					((this._features = []), (this._featuresIndex = {}));
				}),
				(t.getUser = function () {
					return this._user;
				}),
				(t.setUser = function (e, t, n) {
					this._user = { id: e, email: t, name: n };
				}),
				(t.toJSON = function () {
					return {
						payloadVersion: "4",
						exceptions: S(this.errors, function (e) {
							return m({}, e, { message: e.errorMessage });
						}),
						severity: this.severity,
						unhandled: this._handledState.unhandled,
						severityReason: this._handledState.severityReason,
						app: this.app,
						device: this.device,
						request: this.request,
						response: this.response,
						breadcrumbs: this.breadcrumbs,
						context: this.context,
						groupingHash: this.groupingHash,
						groupingDiscriminator: this._groupingDiscriminator,
						metaData: this._metadata,
						user: this._user,
						session: this._session,
						featureFlags: this.getFeatureFlags(),
						correlation: this._correlation,
					};
				}),
				e
			);
		})(),
		P = function (e) {
			var t = {
				file: e.fileName,
				method: L(e.functionName),
				lineNumber: e.lineNumber,
				columnNumber: e.columnNumber,
				code: void 0,
				inProject: void 0,
			};
			return (!(t.lineNumber > -1) || t.file || t.method || (t.file = "global code"), t);
		},
		L = function (e) {
			return /^global code$/i.test(e) ? "global code" : e;
		},
		C = function () {
			return { unhandled: !1, severity: "warning", severityReason: { type: "handledException" } };
		},
		B = function (e) {
			return "string" == typeof e ? e : "";
		};
	function M(e, t, n, o) {
		return {
			errorClass: B(e),
			errorMessage: B(t),
			type: n,
			stacktrace: r(
				o,
				function (e, t) {
					var n = P(t);
					try {
						if ("{}" === JSON.stringify(n)) return e;
						return e.concat(n);
					} catch (t) {
						return e;
					}
				},
				[],
			),
		};
	}
	((q.getStacktrace = function (e, t, n) {
		if (b(e)) return y.parse(e).slice(t);
		try {
			return o(_.backtrace(), function (e) {
				return -1 === (e.functionName || "").indexOf("StackGenerator$$");
			}).slice(1 + n);
		} catch (e) {
			return [];
		}
	}),
		(q.create = function (e, t, n, r, o, a) {
			void 0 === o && (o = 0);
			var i = A(e, t, r, a),
				s = i[0],
				u = i[1];
			try {
				var c = q.getStacktrace(s, u > 0 ? 1 + u + o : 0, 1 + o);
				l = new q(s.name, s.message, c, n, e);
			} catch (t) {
				l = new q(s.name, s.message, [], n, e);
			}
			if (
				("InvalidError" === s.name && l.addMetadata("" + r, "non-error parameter", I(e)), s.cause)
			) {
				var l,
					f,
					d = S(
						(function e(t) {
							return t.cause ? [t].concat(e(t.cause)) : [t];
						})(s).slice(1),
						function (e) {
							var t = T(e) && b(e) ? y.parse(e) : [],
								n = A(e, !0, "error cause")[0];
							return (
								"InvalidError" === n.name && l.addMetadata("error cause", I(e)),
								M(n.name, n.message, q.__type, t)
							);
						},
					);
				(f = l.errors).push.apply(f, d);
			}
			return l;
		}));
	var I = function (e) {
			return null === e ? "null" : void 0 === e ? "undefined" : e;
		},
		A = function (e, t, n, r) {
			var o,
				a = 0,
				i = function (e) {
					var t = "error cause" === n ? "was" : "received";
					r && r.warn(n + " " + t + ' a non-error: "' + e + '"');
					var o = Error(n + " " + t + ' a non-error. See "' + n + '" tab for more detail.');
					return ((o.name = "InvalidError"), o);
				};
			if (t)
				switch (typeof e) {
					case "string":
					case "number":
					case "boolean":
						((o = Error(String(e))), (a += 1));
						break;
					case "function":
						((o = i("function")), (a += 2));
						break;
					case "object":
						null !== e && T(e)
							? (o = e)
							: null !== e && F(e)
								? (((o = Error(e.message || e.errorMessage)).name = e.name || e.errorClass),
									(a += 1))
								: ((o = i(null === e ? "null" : "unsupported object")), (a += 2));
						break;
					default:
						((o = i("nothing")), (a += 2));
				}
			else T(e) ? (o = e) : ((o = i(typeof e)), (a += 2));
			if (!b(o))
				try {
					throw o;
				} catch (e) {
					b(e) && ((o = e), (a = 1));
				}
			return [o, a];
		};
	q.__type = "browserjs";
	("use strict");
	("use strict");
	var F = function (e) {
			return (
				("string" == typeof e.name || "string" == typeof e.errorClass) &&
				("string" == typeof e.message || "string" == typeof e.errorMessage)
			);
		},
		H = (function () {
			function e(e, t, n, r) {
				(void 0 === r && (r = new Date()),
					(this.type = n),
					(this.message = e),
					(this.metadata = t),
					(this.timestamp = r));
			}
			return (
				(e.prototype.toJSON = function () {
					return {
						type: this.type,
						name: this.message,
						timestamp: this.timestamp,
						metaData: this.metadata,
					};
				}),
				e
			);
		})(),
		V = function (e, t) {
			var n = "000000000" + e;
			return n.substr(n.length - t);
		},
		U = "object" == typeof window ? window : self,
		K = 0;
	for (var $ in U) Object.hasOwnProperty.call(U, $) && K++;
	("use strict");
	("use strict");
	("use strict");
	var X = V(
			(
				(navigator.mimeTypes ? navigator.mimeTypes.length : 0) + navigator.userAgent.length
			).toString(36) + K.toString(36),
			4,
		),
		J = function (e) {
			return "string" == typeof e && /^c[a-z0-9]{20,32}$/.test(e);
		},
		W = (function (e) {
			var t = 0;
			function n() {
				return V(((1679616 * Math.random()) | 0).toString(36), 4);
			}
			function r() {
				return (
					"c" +
					new Date().getTime().toString(36) +
					V(((t = t < 1679616 ? t : 0), ++t - 1).toString(36), 4) +
					e() +
					(n() + n())
				);
			}
			return ((r.fingerprint = e), (r.isCuid = J), r);
		})(function () {
			return X;
		}),
		G = (function () {
			function e() {
				((this.id = W()),
					(this.startedAt = new Date()),
					(this._handled = 0),
					(this._unhandled = 0),
					(this._user = {}),
					(this.app = {}),
					(this.device = {}));
			}
			var t = e.prototype;
			return (
				(t.getUser = function () {
					return this._user;
				}),
				(t.setUser = function (e, t, n) {
					this._user = { id: e, email: t, name: n };
				}),
				(t.toJSON = function () {
					return {
						id: this.id,
						startedAt: this.startedAt,
						events: { handled: this._handled, unhandled: this._unhandled },
					};
				}),
				(t._track = function (e) {
					this[e._handledState.unhandled ? "_unhandled" : "_handled"] += 1;
				}),
				e
			);
		})(),
		z = function (e, t, n) {
			var r = 0,
				o = function () {
					if (r >= e.length) return n(null, !0);
					t(e[r], function (e, t) {
						return e ? n(e) : !1 === t ? n(null, !1) : void (r++, o());
					});
				};
			o();
		},
		Q = function (e, t, n, r) {
			z(
				e,
				function (e, r) {
					if ("function" != typeof e) return r(null);
					try {
						if (2 !== e.length) {
							var o = e(t);
							if (o && "function" == typeof o.then)
								return o.then(
									function (e) {
										return setTimeout(function () {
											return r(null, e);
										});
									},
									function (e) {
										setTimeout(function () {
											return (n(e), r(null, !0));
										});
									},
								);
							return r(null, o);
						}
						e(t, function (e, t) {
							if (e) return (n(e), r(null));
							r(null, t);
						});
					} catch (e) {
						(n(e), r(null));
					}
				},
				r,
			);
		},
		Y = function (e, t, n, r) {
			for (var o = !1, a = e.slice(); !o && a.length;)
				try {
					o = !1 === a.pop()(t);
				} catch (e) {
					(r.error("Error occurred in " + n + " callback, continuing anyway…"), r.error(e));
				}
			return o;
		},
		Z = function () {},
		ee = (function () {
			function e(t, n, r, o) {
				var a = this;
				(void 0 === n && (n = h.schema),
					void 0 === r && (r = []),
					(this._notifier = o),
					(this._config = {}),
					(this._schema = n),
					(this._delivery = { sendSession: Z, sendEvent: Z }),
					(this._logger = { debug: Z, info: Z, warn: Z, error: Z }),
					(this._plugins = {}),
					(this._breadcrumbs = []),
					(this._session = null),
					(this._metadata = {}),
					(this._featuresIndex = {}),
					(this._features = []),
					(this._context = void 0),
					(this._user = {}),
					(this._groupingDiscriminator = void 0),
					(this._cbs = { e: [], s: [], sp: [], b: [] }),
					(this.Client = e),
					(this.Event = q),
					(this.Breadcrumb = H),
					(this.Session = G),
					(this._config = this._configure(t, r)),
					S(r.concat(this._config.plugins), function (e) {
						e && a._loadPlugin(e);
					}),
					(this._depth = 1));
				var i = this,
					s = this.notify;
				this.notify = function () {
					return s.apply(i, arguments);
				};
			}
			var t = e.prototype;
			return (
				(t.addMetadata = function (e, t, n) {
					return w(this._metadata, e, t, n);
				}),
				(t.getMetadata = function (e, t) {
					return O(this._metadata, e, t);
				}),
				(t.clearMetadata = function (e, t) {
					return E(this._metadata, e, t);
				}),
				(t.addFeatureFlag = function (e, t) {
					(void 0 === t && (t = null), j(this._features, this._featuresIndex, e, t));
				}),
				(t.addFeatureFlags = function (e) {
					R(this._features, e, this._featuresIndex);
				}),
				(t.clearFeatureFlag = function (e) {
					N(this._features, this._featuresIndex, e);
				}),
				(t.clearFeatureFlags = function () {
					((this._features = []), (this._featuresIndex = {}));
				}),
				(t.getContext = function () {
					return this._context;
				}),
				(t.setContext = function (e) {
					this._context = e;
				}),
				(t.getGroupingDiscriminator = function () {
					return this._groupingDiscriminator;
				}),
				(t.setGroupingDiscriminator = function (e) {
					var t = this._groupingDiscriminator;
					return (("string" == typeof e || null == e) && (this._groupingDiscriminator = e), t);
				}),
				(t._configure = function (e, t) {
					var n = r(
						t,
						function (e, t) {
							return t && t.configSchema ? m({}, e, t.configSchema) : e;
						},
						this._schema,
					);
					e.endpoints ||
						(e.sendPayloadChecksums = !("sendPayloadChecksums" in e) || e.sendPayloadChecksums);
					var o = r(
							s(n),
							function (t, r) {
								var o = n[r].defaultValue(e[r]);
								return (
									void 0 !== e[r]
										? n[r].validate(e[r])
											? n[r].allowPartialObject
												? (t.config[r] = m(o, e[r]))
												: (t.config[r] = e[r])
											: ((t.errors[r] = n[r].message), (t.config[r] = o))
										: (t.config[r] = o),
									t
								);
							},
							{ errors: {}, config: {} },
						),
						a = o.errors,
						i = o.config;
					if (n.apiKey) {
						if (!i.apiKey) throw Error("No Bugsnag API Key set");
						(/^[0-9a-f]{32}$/i.test(i.apiKey) ||
							(a.apiKey = "should be a string of 32 hexadecimal characters"),
							void 0 === e.endpoints &&
								0 === i.apiKey.indexOf("00000") &&
								(i.endpoints = {
									notify: "https://notify.bugsnag.smartbear.com",
									sessions: "https://sessions.bugsnag.smartbear.com",
								}));
					}
					return (
						(this._metadata = m({}, i.metadata)),
						R(this._features, i.featureFlags, this._featuresIndex),
						(this._user = m({}, i.user)),
						(this._context = i.context),
						i.logger && (this._logger = i.logger),
						i.onError && (this._cbs.e = this._cbs.e.concat(i.onError)),
						i.onBreadcrumb && (this._cbs.b = this._cbs.b.concat(i.onBreadcrumb)),
						i.onSession && (this._cbs.s = this._cbs.s.concat(i.onSession)),
						s(a).length && this._logger.warn(et(a, e)),
						i
					);
				}),
				(t.getUser = function () {
					return this._user;
				}),
				(t.setUser = function (e, t, n) {
					this._user = { id: e, email: t, name: n };
				}),
				(t._loadPlugin = function (e) {
					var t = e.load(this);
					e.name && (this._plugins["~" + e.name + "~"] = t);
				}),
				(t.getPlugin = function (e) {
					return this._plugins["~" + e + "~"];
				}),
				(t._setDelivery = function (e) {
					this._delivery = e(this);
				}),
				(t.startSession = function () {
					var e = new G();
					return ((e.app.releaseStage = this._config.releaseStage),
					(e.app.version = this._config.appVersion),
					(e.app.type = this._config.appType),
					(e._user = m({}, this._user)),
					Y(this._cbs.s, e, "onSession", this._logger))
						? (this._logger.debug("Session not started due to onSession callback"), this)
						: this._sessionDelegate.startSession(this, e);
				}),
				(t.addOnError = function (e, t) {
					(void 0 === t && (t = !1), this._cbs.e[t ? "unshift" : "push"](e));
				}),
				(t.removeOnError = function (e) {
					this._cbs.e = o(this._cbs.e, function (t) {
						return t !== e;
					});
				}),
				(t._addOnSessionPayload = function (e) {
					this._cbs.sp.push(e);
				}),
				(t.addOnSession = function (e) {
					this._cbs.s.push(e);
				}),
				(t.removeOnSession = function (e) {
					this._cbs.s = o(this._cbs.s, function (t) {
						return t !== e;
					});
				}),
				(t.addOnBreadcrumb = function (e, t) {
					(void 0 === t && (t = !1), this._cbs.b[t ? "unshift" : "push"](e));
				}),
				(t.removeOnBreadcrumb = function (e) {
					this._cbs.b = o(this._cbs.b, function (t) {
						return t !== e;
					});
				}),
				(t.pauseSession = function () {
					return this._sessionDelegate.pauseSession(this);
				}),
				(t.resumeSession = function () {
					return this._sessionDelegate.resumeSession(this);
				}),
				(t.leaveBreadcrumb = function (e, t, n) {
					if (
						((e = "string" == typeof e ? e : ""),
						(n = "string" == typeof n && c(g, n) ? n : "manual"),
						(t = "object" == typeof t && null !== t ? t : {}),
						e)
					) {
						var r = new H(e, t, n);
						if (Y(this._cbs.b, r, "onBreadcrumb", this._logger))
							return void this._logger.debug(
								"Breadcrumb not attached due to onBreadcrumb callback",
							);
						(this._breadcrumbs.push(r),
							this._breadcrumbs.length > this._config.maxBreadcrumbs &&
								(this._breadcrumbs = this._breadcrumbs.slice(
									this._breadcrumbs.length - this._config.maxBreadcrumbs,
								)));
					}
				}),
				(t._isBreadcrumbTypeEnabled = function (e) {
					var t = this._config.enabledBreadcrumbTypes;
					return null === t || c(t, e);
				}),
				(t.notify = function (e, t, n) {
					void 0 === n && (n = Z);
					var r = q.create(e, !0, void 0, "notify()", this._depth + 1, this._logger);
					this._notify(r, t, n);
				}),
				(t._notify = function (t, n, r) {
					var o = this;
					if (
						(void 0 === r && (r = Z),
						(t.app = m({}, t.app, {
							releaseStage: this._config.releaseStage,
							version: this._config.appVersion,
							type: this._config.appType,
						})),
						(t.context = t.context || this._context),
						(t._metadata = m({}, t._metadata, this._metadata)),
						(t._user = m({}, t._user, this._user)),
						(t.breadcrumbs = this._breadcrumbs.slice()),
						t.setGroupingDiscriminator(this._groupingDiscriminator),
						R(t._features, this._features, t._featuresIndex),
						null !== this._config.enabledReleaseStages &&
							!c(this._config.enabledReleaseStages, this._config.releaseStage))
					)
						return (
							this._logger.warn(
								"Event not sent due to releaseStage/enabledReleaseStages configuration",
							),
							r(null, t)
						);
					var a = t.severity,
						i = function (e) {
							(o._logger.error("Error occurred in onError callback, continuing anyway…"),
								o._logger.error(e));
						};
					Q([].concat(this._cbs.e).concat(n), t, i, function (n, s) {
						if ((n && i(n), !s))
							return (o._logger.debug("Event not sent due to onError callback"), r(null, t));
						(o._isBreadcrumbTypeEnabled("error") &&
							e.prototype.leaveBreadcrumb.call(
								o,
								t.errors[0].errorClass,
								{
									errorClass: t.errors[0].errorClass,
									errorMessage: t.errors[0].errorMessage,
									severity: t.severity,
								},
								"error",
							),
							a !== t.severity &&
								(t._handledState.severityReason = { type: "userCallbackSetSeverity" }),
							t.unhandled !== t._handledState.unhandled &&
								((t._handledState.severityReason.unhandledOverridden = !0),
								(t._handledState.unhandled = t.unhandled)),
							o._session && (o._session._track(t), (t._session = o._session)),
							o._delivery.sendEvent(
								{ apiKey: t.apiKey || o._config.apiKey, notifier: o._notifier, events: [t] },
								function (e) {
									return r(e, t);
								},
							));
					});
				}),
				e
			);
		})(),
		et = function (e, t) {
			return Error(
				"Invalid configuration\n" +
					S(s(e), function (n) {
						return "  - " + n + " " + e[n] + ", got " + en(t[n]);
					}).join("\n\n"),
			);
		},
		en = function (e) {
			switch (typeof e) {
				case "string":
				case "number":
				case "object":
					return JSON.stringify(e);
				default:
					return String(e);
			}
		};
	function er() {
		return (er = Object.assign
			? Object.assign.bind()
			: function (e) {
					for (var t = 1; t < arguments.length; t++) {
						var n = arguments[t];
						for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
					}
					return e;
				}).apply(null, arguments);
	}
	var eo = h.schema,
		ea = {
			releaseStage: m({}, eo.releaseStage, {
				defaultValue: function () {
					return /^localhost(:\d+)?$/.test(window.location.host) ? "development" : "production";
				},
			}),
			appType: er({}, eo.appType, {
				defaultValue: function () {
					return "browser";
				},
			}),
			logger: m({}, eo.logger, {
				defaultValue: function () {
					return "u" > typeof console && "function" == typeof console.debug ? ei() : void 0;
				},
			}),
		},
		ei = function () {
			var e = {},
				t = console.log;
			return (
				S(["debug", "info", "warn", "error"], function (n) {
					var r = console[n];
					e[n] =
						"function" == typeof r ? r.bind(console, "[bugsnag]") : t.bind(console, "[bugsnag]");
				}),
				e
			);
		},
		es = function (e, t, n, r) {
			e[0] || e.push({});
			var o = e[0];
			(o.file || "string" != typeof t || (o.file = t),
				!o.lineNumber && eu(n) && (o.lineNumber = n),
				!o.columnNumber &&
					(eu(r)
						? (o.columnNumber = r)
						: window.event &&
							eu(window.event.errorCharacter) &&
							(o.columnNumber = window.event.errorCharacter)));
		},
		eu = function (e) {
			return "number" == typeof e && "NaN" !== String.call(e);
		},
		ec = function (e) {
			return function (t) {
				t.file !== e.toString() && t.method && (t.method = t.method.replace(/^\s+/, ""));
			};
		},
		el = new Date(),
		ef = function () {
			el = new Date();
		},
		ed = {
			name: "appDuration",
			load: function (e) {
				return (
					e.addOnError(function (e) {
						var t = new Date();
						e.app.duration = t - el;
					}, !0),
					{ reset: ef }
				);
			},
		},
		eg = "bugsnag-anonymous-id",
		eh = function (e) {
			try {
				var t = e.localStorage,
					n = t.getItem(eg);
				if (n && W.isCuid(n)) return n;
				return ((n = W()), t.setItem(eg, n), n);
			} catch (e) {}
		},
		ep = function (e) {
			var t = e.getUser();
			(t && t.id) || e.setUser(e.device.id);
		},
		ev = {
			load: function (e) {
				var t = 0;
				(e.addOnError(function (n) {
					if (t >= e._config.maxEvents)
						return (
							e._logger.warn(
								"Cancelling event send due to maxEvents per session limit of " +
									e._config.maxEvents +
									" being reached",
							),
							!1
						);
					t++;
				}),
					(e.resetEventCount = function () {
						t = 0;
					}));
			},
			configSchema: {
				maxEvents: {
					defaultValue: function () {
						return 10;
					},
					message: "should be a positive integer ≤100",
					validate: function (e) {
						return l(1, 100)(e);
					},
				},
			},
		},
		em = {};
	em.load = function (e) {
		!/^(local-)?dev(elopment)?$/.test(e._config.releaseStage) &&
			e._isBreadcrumbTypeEnabled("log") &&
			S(ey, function (t) {
				var n = console[t];
				((console[t] = function () {
					for (var o = arguments.length, a = Array(o), i = 0; i < o; i++) a[i] = arguments[i];
					(e.leaveBreadcrumb(
						"Console output",
						r(
							a,
							function (e, t, n) {
								var r = "[Unknown value]";
								try {
									r = String(t);
								} catch (e) {}
								if ("[object Object]" === r)
									try {
										r = JSON.stringify(t);
									} catch (e) {}
								return ((e["[" + n + "]"] = r), e);
							},
							{ severity: 0 === t.indexOf("group") ? "log" : t },
						),
						"log",
					),
						n.apply(console, a));
				}),
					(console[t]._restore = function () {
						console[t] = n;
					}));
			});
	};
	var ey = o(["log", "debug", "info", "warn", "error"], function (e) {
			return "u" > typeof console && "function" == typeof console[e];
		}),
		e_ = (function () {
			function e() {
				this.callbacks = [];
			}
			var t = e.prototype;
			return (
				(t.onStart = function (e) {
					if ("function" != typeof e)
						throw Error("RequestTracker onStart callback must be a function");
					this.callbacks.push(e);
				}),
				(t.start = function (e) {
					var t = this.callbacks
						.map(function (t) {
							try {
								return t(e);
							} catch (e) {
								return (console.error("RequestTracker callback error:", e), null);
							}
						})
						.filter(function (e) {
							return e && "object" == typeof e;
						});
					return {
						onRequestEnd: function (e) {
							t.forEach(function (t) {
								if ("function" == typeof t.onRequestEnd)
									try {
										t.onRequestEnd(e);
									} catch (e) {
										console.error("RequestTracker onRequestEnd callback error:", e);
									}
							});
						},
						extraRequestHeaders: t
							.map(function (e) {
								return e.extraRequestHeaders;
							})
							.filter(function (e) {
								return e && "object" == typeof e;
							})
							.reduce(function (e, t) {
								return Object.assign(e, t);
							}, {}),
					};
				}),
				(t._reset = function () {
					this.callbacks = [];
				}),
				e
			);
		})(),
		eb = function (e) {
			if (!e) return {};
			var t = {};
			if ("function" == typeof e.entries)
				for (var n = e.entries(), r = n.next(); !r.done;) {
					var o = r.value,
						a = o[0],
						i = o[1];
					((t[a] = i), (r = n.next()));
				}
			else
				e.forEach &&
					e.forEach(function (e, n) {
						t[n] = e;
					});
			return t;
		},
		eS = function (e, t) {
			if ((void 0 === t && (t = {}), "fetch" in e && !e.fetch.polyfill)) {
				if (!e.__bugsnag_fetch_tracker__) {
					var n = new e_(),
						r = e.fetch;
					((e.fetch = function (e, t) {
						void 0 === t && (t = {});
						var o = null,
							a = "GET";
						(e && "object" == typeof e
							? ((o = e.url),
								t && "method" in t ? (a = t.method) : e && "method" in e && (a = e.method))
							: ((o = e), t && "method" in t && (a = t.method)),
							void 0 === a && (a = "GET"));
						var i = {};
						t &&
							t.headers &&
							(t.headers instanceof Headers
								? (i = eb(t.headers))
								: "object" == typeof t.headers && (i = t.headers));
						var s = Date.now(),
							u = {
								url: String(o),
								method: String(a),
								startTime: s,
								type: "fetch",
								input: e,
								headers: i,
								body: t ? t.body : void 0,
							},
							c = n.start(u).onRequestEnd;
						return r.call.apply(r, [this].concat(Array.prototype.slice.call(arguments))).then(
							function (e) {
								return (
									c({
										endTime: Date.now(),
										status: e.status,
										state: "success",
										headers: eb(e.headers),
									}),
									e
								);
							},
							function (e) {
								throw (c({ endTime: Date.now(), state: "error", error: e }), e);
							},
						);
					}),
						(e.__bugsnag_fetch_tracker__ = n));
				}
				return e.__bugsnag_fetch_tracker__;
			}
		},
		eE = function (e) {
			if (!e) return {};
			var t = e.trim().split(/[\r\n]+/),
				n = {};
			return (
				t.forEach(function (e) {
					var t = e.split(": "),
						r = t.shift(),
						o = t.join(": ");
					n[r] = o;
				}),
				n
			);
		},
		ew = function (e) {
			var t = e.response,
				n = e.responseType;
			if (null != t)
				switch (n) {
					case "arraybuffer":
					case "blob":
						return "[Binary Data]";
					case "document":
						return "[Document]";
					case "json":
						try {
							return JSON.stringify(t);
						} catch (e) {
							return "[Unserializable JSON]";
						}
					default:
						return String(t);
				}
		},
		eO = function (e, t) {
			if (
				(void 0 === t && (t = {}),
				"addEventListener" in e.XMLHttpRequest.prototype && "WeakMap" in e)
			) {
				if (!e.__bugsnag_xhr_tracker__) {
					var n = new e_(),
						r = new WeakMap(),
						o = new WeakMap(),
						a = e.XMLHttpRequest.prototype.open,
						i = e.XMLHttpRequest.prototype.send,
						s = e.XMLHttpRequest.prototype.setRequestHeader;
					((e.XMLHttpRequest.prototype.open = function (e, t) {
						(this && r.set(this, { method: String(e), url: String(t) }), a.apply(this, arguments));
					}),
						(e.XMLHttpRequest.prototype.setRequestHeader = function (e, t) {
							if (this) {
								var n = r.get(this);
								n &&
									((n.headers = n.headers || {}),
									(n.headers[String(e)] = (n.headers[String(e)] || "") + String(t)));
							}
							s.apply(this, arguments);
						}),
						(e.XMLHttpRequest.prototype.send = function (e) {
							var t = this,
								a = r.get(this);
							if (a) {
								var s = o.get(this);
								s &&
									(this.removeEventListener("load", s.load),
									this.removeEventListener("error", s.error));
								var u = Date.now(),
									c = {
										url: a.url,
										method: a.method,
										startTime: u,
										type: "xmlhttprequest",
										body: e,
										headers: a.headers,
									},
									l = n.start(c).onRequestEnd,
									f = function () {
										return eE(t.getAllResponseHeaders());
									},
									d = function () {
										l({
											endTime: Date.now(),
											status: t.status,
											state: "success",
											headers: f(),
											body: ew(t),
										});
									},
									g = function () {
										l({ endTime: Date.now(), state: "error", headers: f(), body: ew(t) });
									};
								(this.addEventListener("load", d),
									this.addEventListener("error", g),
									this && o.set(this, { load: d, error: g }));
							}
							i.apply(this, arguments);
						}),
						(e.__bugsnag_xhr_tracker__ = n));
				}
				return e.__bugsnag_xhr_tracker__;
			}
		},
		ek = {
			createUrlFilter: function (e, t) {
				void 0 === t && (t = []);
				var n = [e._config.endpoints.notify, e._config.endpoints.sessions]
					.concat(t)
					.filter(Boolean);
				return function (e) {
					var t, r;
					return (
						(t = e),
						void 0 === (r = n) && (r = []),
						!t || "string" != typeof t || c(r, t.replace(/\?.*$/, ""))
					);
				};
			},
			getDuration: function (e) {
				return e && Date.now() - e;
			},
		},
		ex = "request",
		ej = function (e, n) {
			(void 0 === e && (e = []), void 0 === n && (n = window));
			var r = [];
			return {
				load: function (o) {
					if (o._isBreadcrumbTypeEnabled("request")) {
						var a,
							i,
							s,
							u,
							c,
							l,
							f = o.getPlugin("requestTracker");
						if (!f)
							try {
								var d = (0, t({}).createRequestTrackerPlugin)(e, n);
								(o._loadPlugin(d), (f = o.getPlugin("requestTracker")));
							} catch (e) {
								o._logger.warn(
									"Failed to auto-load request tracker, falling back to direct monkey-patching:",
									e.message,
								);
							}
						if (f) {
							return (
								(i = (a = f).fetchTracker),
								(s = a.xhrTracker),
								(u = a.urlFilter),
								(c = a.getDuration),
								(l = function (e) {
									if (!u(e.url))
										return {
											onRequestEnd: function (t) {
												var n = c(e.startTime),
													r = { method: e.method, status: t.status, url: e.url, duration: n },
													a = "fetch" === e.type ? "fetch()" : "XMLHttpRequest";
												"error" === t.state
													? o.leaveBreadcrumb(
															a + " error",
															{ method: e.method, url: e.url, duration: n },
															ex,
														)
													: t.status >= 400
														? o.leaveBreadcrumb(a + " failed", r, ex)
														: o.leaveBreadcrumb(a + " succeeded", r, ex);
											},
										};
								}),
								void (
									i && (i.onStart(l), r.push(i._restore)),
									s && (s.onStart(l), r.push(s._restore))
								)
							);
						}
					}
				},
			};
		},
		eN = {};
	eN = function (e) {
		return (
			void 0 === e && (e = window),
			{
				load: function (t) {
					if ("addEventListener" in e && t._isBreadcrumbTypeEnabled("navigation")) {
						var n = function (e) {
							return function () {
								return t.leaveBreadcrumb(e, {}, "navigation");
							};
						};
						(e.addEventListener("pagehide", n("Page hidden"), !0),
							e.addEventListener("pageshow", n("Page shown"), !0),
							e.addEventListener("load", n("Page loaded"), !0),
							e.document.addEventListener("DOMContentLoaded", n("DOMContentLoaded"), !0),
							e.addEventListener("load", function () {
								return e.addEventListener("popstate", n("Navigated back"), !0);
							}),
							e.addEventListener(
								"hashchange",
								function (n) {
									var r = n.oldURL
										? { from: eR(n.oldURL, e), to: eR(n.newURL, e), state: eq(e) }
										: { to: eR(e.location.href, e) };
									t.leaveBreadcrumb("Hash changed", r, "navigation");
								},
								!0,
							),
							e.history.pushState && eD(t, e.history, "pushState", e, !0),
							e.history.replaceState && eD(t, e.history, "replaceState", e));
					}
				},
			}
		);
	};
	var eR = function (e, t) {
			var n = t.document.createElement("A");
			return ((n.href = e), "" + n.pathname + n.search + n.hash);
		},
		eT = function (e, t, n, r) {
			var o = eR(e.location.href, e);
			return { title: n, state: t, prevState: eq(e), to: r || o, from: o };
		},
		eD = function (e, t, n, r, o) {
			void 0 === o && (o = !1);
			var a = t[n];
			t[n] = function (i, s, u) {
				(e.leaveBreadcrumb("History " + n, eT(r, i, s, u), "navigation"),
					o && "function" == typeof e.resetEventCount && e.resetEventCount(),
					a.apply(t, [i, s].concat(void 0 !== u ? u : [])));
			};
		},
		eq = function (e) {
			try {
				return e.history.state;
			} catch (e) {}
		},
		eP = /^\s*([^\s][\s\S]{0,139}[^\s])?\s*/;
	function eL(e, t, n) {
		var r = e[t];
		if (!r) return r;
		var o = n(r);
		return ((e[t] = o), r);
	}
	function eC(e) {
		var t = !!e[1] && "function" == typeof e[1].handleEvent;
		return {
			get: function () {
				return t ? e[1].handleEvent : e[1];
			},
			replace: function (n) {
				t ? (e[1].handleEvent = n) : (e[1] = n);
			},
		};
	}
	var eB = {
			load: function (e) {
				e._sessionDelegate = eM;
			},
		},
		eM = {
			startSession: function (e, t) {
				return (
					((e._session = t),
					(e._pausedSession = null),
					null === e._config.enabledReleaseStages ||
						c(e._config.enabledReleaseStages, e._config.releaseStage))
						? e._delivery.sendSession({
								notifier: e._notifier,
								device: t.device,
								app: t.app,
								sessions: [{ id: t.id, startedAt: t.startedAt, user: t._user }],
							})
						: e._logger.warn(
								"Session not sent due to releaseStage/enabledReleaseStages configuration",
							),
					e
				);
			},
			resumeSession: function (e) {
				return e._session
					? e
					: e._pausedSession
						? ((e._session = e._pausedSession), (e._pausedSession = null), e)
						: e.startSession();
			},
			pauseSession: function (e) {
				((e._pausedSession = e._session), (e._session = null));
			},
		},
		eI = {
			load: function (e) {
				e._config.collectUserIp ||
					e.addOnError(function (e) {
						(e._user && void 0 === e._user.id && delete e._user.id,
							(e._user = m({ id: "[REDACTED]" }, e._user)),
							(e.request = m({ clientIp: "[REDACTED]" }, e.request)));
					});
			},
			configSchema: {
				collectUserIp: {
					defaultValue: function () {
						return !0;
					},
					message: "should be true|false",
					validate: function (e) {
						return !0 === e || !1 === e;
					},
				},
			},
		},
		eA = {},
		eF = ((eA = {
			load: function (e) {
				e.addOnError(function (e) {
					S(
						r(
							e.errors,
							function (e, t) {
								return e.concat(t.stacktrace);
							},
							[],
						),
						function (e) {
							e.file = eF(e.file);
						},
					);
				});
			},
		})._strip = function (e) {
			return "string" == typeof e ? e.replace(/\?.*$/, "").replace(/#.*$/, "") : e;
		}),
		eH = {},
		eV = [
			"events.[].metaData",
			"events.[].breadcrumbs.[].metaData",
			"events.[].request",
			"events.[].response",
		];
	((eH.event = function (e, t) {
		var n = k(e, null, null, { redactedPaths: eV, redactedKeys: t });
		return (
			n.length > 1e6 &&
				((e.events[0]._metadata = {
					notifier:
						"WARNING!\nSerialized payload was " +
						n.length / 1e6 +
						"MB (limit = 1MB)\nmetadata was removed",
				}),
				(n = k(e, null, null, { redactedPaths: eV, redactedKeys: t }))),
			n
		);
	}),
		(eH.session = function (e, t) {
			return k(e, null, null);
		}));
	var eU = {},
		eK = function (e, t, n, r) {
			var o = JSON.parse(JSON.stringify(new Date()));
			return (
				e$(e.endpoints[t], r.location.protocol) +
				"?apiKey=" +
				encodeURIComponent(e.apiKey) +
				"&payloadVersion=" +
				n +
				"&sentAt=" +
				encodeURIComponent(o)
			);
		},
		e$ = ((eU = function (e, t) {
			return (
				void 0 === t && (t = window),
				{
					sendEvent: function (n, r) {
						if ((void 0 === r && (r = function () {}), null === e._config.endpoints.notify)) {
							var o = Error("Event not sent due to incomplete endpoint configuration");
							return r(o);
						}
						var a = eK(e._config, "notify", "4", t),
							i = eH.event(n, e._config.redactedKeys),
							s = new t.XDomainRequest();
						((s.onload = function () {
							r(null);
						}),
							(s.onerror = function () {
								var t = Error("Event failed to send");
								(e._logger.error("Event failed to send…", t),
									i.length > 1e6 &&
										e._logger.warn("Event oversized (" + (i.length / 1e6).toFixed(2) + " MB)"),
									r(t));
							}),
							s.open("POST", a),
							setTimeout(function () {
								try {
									s.send(i);
								} catch (t) {
									(e._logger.error(t), r(t));
								}
							}, 0));
					},
					sendSession: function (n, r) {
						if ((void 0 === r && (r = function () {}), null === e._config.endpoints.sessions)) {
							var o = Error("Session not sent due to incomplete endpoint configuration");
							return r(o);
						}
						var a = eK(e._config, "sessions", "1", t),
							i = new t.XDomainRequest();
						((i.onload = function () {
							r(null);
						}),
							i.open("POST", a),
							setTimeout(function () {
								try {
									i.send(eH.session(n, e._config.redactedKeys));
								} catch (t) {
									(e._logger.error(t), r(t));
								}
							}, 0));
					},
				}
			);
		})._matchPageProtocol = function (e, t) {
			return "http:" === t ? e.replace(/^https:/, "http:") : e;
		});
	function eX(e, t) {
		if (
			e.isSecureContext &&
			e.crypto &&
			e.crypto.subtle &&
			e.crypto.subtle.digest &&
			"function" == typeof TextEncoder
		) {
			var n = new TextEncoder().encode(t);
			return e.crypto.subtle.digest("SHA-1", n).then(function (e) {
				return (
					"sha1 " +
					Array.from(new Uint8Array(e))
						.map(function (e) {
							return e.toString(16).padStart(2, "0");
						})
						.join("")
				);
			});
		}
		return Promise.resolve();
	}
	var eJ = function (e, t) {
			return (
				void 0 === t && (t = window),
				{
					sendEvent: function (n, r) {
						void 0 === r && (r = function () {});
						try {
							var o = e._config.endpoints.notify;
							if (null === o) {
								var a = Error("Event not sent due to incomplete endpoint configuration");
								return r(a);
							}
							var i = new t.XMLHttpRequest(),
								s = eH.event(n, e._config.redactedKeys);
							((i.onreadystatechange = function () {
								if (i.readyState === t.XMLHttpRequest.DONE) {
									var n = i.status;
									if (0 === n || n >= 400) {
										var o = Error("Request failed with status " + n);
										(e._logger.error("Event failed to send…", o),
											s.length > 1e6 &&
												e._logger.warn("Event oversized (" + (s.length / 1e6).toFixed(2) + " MB)"),
											r(o));
									} else r(null);
								}
							}),
								i.open("POST", o),
								i.setRequestHeader("Content-Type", "application/json"),
								i.setRequestHeader("Bugsnag-Api-Key", n.apiKey || e._config.apiKey),
								i.setRequestHeader("Bugsnag-Payload-Version", "4"),
								i.setRequestHeader("Bugsnag-Sent-At", new Date().toISOString()),
								e._config.sendPayloadChecksums &&
								"u" > typeof Promise &&
								-1 !== Promise.toString().indexOf("[native code]")
									? eX(t, s)
											.then(function (e) {
												(e && i.setRequestHeader("Bugsnag-Integrity", e), i.send(s));
											})
											.catch(function (t) {
												(e._logger.error(t), i.send(s));
											})
									: i.send(s));
						} catch (t) {
							e._logger.error(t);
						}
					},
					sendSession: function (n, r) {
						void 0 === r && (r = function () {});
						try {
							var o = e._config.endpoints.sessions;
							if (null === o) {
								var a = Error("Session not sent due to incomplete endpoint configuration");
								return r(a);
							}
							var i = new t.XMLHttpRequest(),
								s = eH.session(n, e._config.redactedKeys);
							((i.onreadystatechange = function () {
								if (i.readyState === t.XMLHttpRequest.DONE) {
									var n = i.status;
									if (0 === n || n >= 400) {
										var o = Error("Request failed with status " + n);
										(e._logger.error("Session failed to send…", o), r(o));
									} else r(null);
								}
							}),
								i.open("POST", o),
								i.setRequestHeader("Content-Type", "application/json"),
								i.setRequestHeader("Bugsnag-Api-Key", e._config.apiKey),
								i.setRequestHeader("Bugsnag-Payload-Version", "1"),
								i.setRequestHeader("Bugsnag-Sent-At", new Date().toISOString()),
								e._config.sendPayloadChecksums &&
								"u" > typeof Promise &&
								-1 !== Promise.toString().indexOf("[native code]")
									? eX(t, s)
											.then(function (e) {
												(e && i.setRequestHeader("Bugsnag-Integrity", e), i.send(s));
											})
											.catch(function (t) {
												(e._logger.error(t), i.send(s));
											})
									: i.send(s));
						} catch (t) {
							e._logger.error(t);
						}
					},
				}
			);
		},
		eW = {},
		eG = m({}, h.schema, ea),
		ez = {
			_client: null,
			createClient: function (e) {
				("string" == typeof e && (e = { apiKey: e }), e || (e = {}));
				var t,
					n,
					a,
					i,
					s,
					u,
					c,
					l,
					f,
					d,
					g = new ee(
						e,
						eG,
						[
							ed,
							(void 0 === n && (n = navigator),
							void 0 === a && (a = window),
							{
								load: function (e) {
									var t = {
										locale: n.browserLanguage || n.systemLanguage || n.userLanguage || n.language,
										userAgent: n.userAgent,
									};
									(a && a.screen && a.screen.orientation && a.screen.orientation.type
										? (t.orientation = a.screen.orientation.type)
										: a &&
											a.document &&
											(t.orientation =
												a.document.documentElement.clientWidth >
												a.document.documentElement.clientHeight
													? "landscape"
													: "portrait"),
										e._config.generateAnonymousId && (t.id = eh(a)),
										e.addOnSession(function (n) {
											((n.device = m({}, n.device, t)), e._config.collectUserIp || ep(n));
										}),
										e.addOnError(function (n) {
											((n.device = m({}, n.device, t, { time: new Date() })),
												e._config.collectUserIp || ep(n));
										}, !0));
								},
								configSchema: {
									generateAnonymousId: {
										validate: function (e) {
											return !0 === e || !1 === e;
										},
										defaultValue: function () {
											return !0;
										},
										message: "should be true|false",
									},
								},
							}),
							(void 0 === i && (i = window),
							{
								load: function (e) {
									e.addOnError(function (e) {
										void 0 === e.context && (e.context = i.location.pathname);
									}, !0);
								},
							}),
							(void 0 === s && (s = window),
							{
								load: function (e) {
									e.addOnError(function (e) {
										(e.request && e.request.url) ||
											(e.request = m({}, e.request, { url: s.location.href }));
									}, !0);
								},
							}),
							ev,
							eB,
							eI,
							eA,
							(void 0 === u && (u = window),
							void 0 === c && (c = "window onerror"),
							{
								load: function (e) {
									if (
										e._config.autoDetectErrors &&
										e._config.enabledErrorTypes.unhandledExceptions
									) {
										var t = u.onerror;
										u.onerror = function (n, r, o, a, i) {
											if (0 === o && /Script error\.?/.test(n))
												e._logger.warn(
													"Ignoring cross-domain or eval script error. See docs: https://tinyurl.com/yy3rn63z",
												);
											else {
												var s,
													u = {
														severity: "error",
														unhandled: !0,
														severityReason: { type: "unhandledException" },
													};
												if (i)
													es((s = e.Event.create(i, !0, u, c, 1)).errors[0].stacktrace, r, o, a);
												else if (
													"object" != typeof n ||
													null === n ||
													(r && "string" == typeof r) ||
													o ||
													a ||
													i
												)
													es((s = e.Event.create(n, !0, u, c, 1)).errors[0].stacktrace, r, o, a);
												else {
													var l = n.type ? "Event: " + n.type : "Error",
														f = n.message || n.detail || "";
													(((s = e.Event.create(
														{ name: l, message: f },
														!0,
														u,
														c,
														1,
													)).originalError = n),
														s.addMetadata(c, { event: n, extraParameters: r }));
												}
												e._notify(s);
											}
											try {
												t.apply(this, arguments);
											} catch (e) {}
										};
									}
								},
							}),
							(void 0 === t && (t = window),
							{
								load: function (e) {
									if (
										e._config.autoDetectErrors &&
										e._config.enabledErrorTypes.unhandledRejections
									) {
										var n = function (t) {
											var n = t.reason,
												r = !1;
											try {
												t.detail && t.detail.reason && ((n = t.detail.reason), (r = !0));
											} catch (e) {}
											var o = !e._config.reportUnhandledPromiseRejectionsAsHandled,
												a = e.Event.create(
													n,
													!1,
													{
														severity: "error",
														unhandled: o,
														severityReason: { type: "unhandledPromiseRejection" },
													},
													"unhandledrejection handler",
													1,
													e._logger,
												);
											(r && S(a.errors[0].stacktrace, ec(n)),
												e._notify(a, function (e) {
													if (T(e.originalError) && !e.originalError.stack) {
														var t;
														e.addMetadata(
															"unhandledRejection handler",
															(((t = {})[Object.prototype.toString.call(e.originalError)] = {
																name: e.originalError.name,
																message: e.originalError.message,
																code: e.originalError.code,
															}),
															t),
														);
													}
												}));
										};
										"addEventListener" in t
											? t.addEventListener("unhandledrejection", n)
											: (t.onunhandledrejection = function (e, t) {
													n({ detail: { reason: e, promise: t } });
												});
									}
								},
							}),
							eN(),
							(void 0 === l && (l = window),
							{
								load: function (e) {
									"addEventListener" in l &&
										e._isBreadcrumbTypeEnabled("user") &&
										l.addEventListener(
											"click",
											function (t) {
												var n, r, o, a;
												try {
													((a = (o = t.target).textContent || o.innerText || "") ||
														("submit" !== o.type && "button" !== o.type) ||
														(a = o.value),
														(n =
															(a = a.replace(eP, "$1")).length > 140
																? a.slice(0, 135) + "(...)"
																: a),
														(r = (function e(t, n) {
															var r = [t.tagName];
															if (
																(t.id && r.push("#" + t.id),
																t.className &&
																	t.className.length &&
																	r.push("." + t.className.split(" ").join(".")),
																!n.document.querySelectorAll || !Array.prototype.indexOf)
															)
																return r.join("");
															try {
																if (1 === n.document.querySelectorAll(r.join("")).length)
																	return r.join("");
															} catch (e) {
																return r.join("");
															}
															if (t.parentNode.childNodes.length > 1) {
																var o =
																	Array.prototype.indexOf.call(t.parentNode.childNodes, t) + 1;
																r.push(":nth-child(" + o + ")");
															}
															return 1 === n.document.querySelectorAll(r.join("")).length
																? r.join("")
																: t.parentNode
																	? e(t.parentNode, n) + " > " + r.join("")
																	: r.join("");
														})(t.target, l)));
												} catch (t) {
													((n = "[hidden]"),
														(r = "[hidden]"),
														e._logger.error(
															"Cross domain error when tracking click event. See docs: https://tinyurl.com/yy3rn63z",
														));
												}
												e.leaveBreadcrumb("UI click", { targetText: n, targetSelector: r }, "user");
											},
											!0,
										);
								},
							}),
							ej(),
							em,
							(void 0 === f && (f = document),
							void 0 === d && (d = window),
							{
								load: function (e) {
									if (e._config.trackInlineScripts) {
										var t = d.location.href,
											n = "",
											a = f.attachEvent ? "complete" === f.readyState : "loading" !== f.readyState,
											i = function () {
												return f.documentElement.outerHTML;
											};
										n = i();
										var s = f.onreadystatechange;
										f.onreadystatechange = function () {
											"interactive" === f.readyState && ((n = i()), (a = !0));
											try {
												s.apply(this, arguments);
											} catch (e) {}
										};
										var u = null,
											c = function (e) {
												u = e;
											},
											l = function () {
												var e = f.currentScript || u;
												if (!e && !a) {
													var t = f.scripts || f.getElementsByTagName("script");
													e = t[t.length - 1];
												}
												return e;
											},
											g = function (e) {
												(a && n) || (n = i());
												var t = ["\x3c!-- DOC START --\x3e"].concat(n.split("\n")),
													o = e - 1,
													s = Math.max(o - 3, 0),
													u = Math.min(o + 3, t.length);
												return r(
													t.slice(s, u),
													function (e, t, n) {
														return ((e[s + 1 + n] = t.length <= 200 ? t : t.substr(0, 200)), e);
													},
													{},
												);
											};
										e.addOnError(function (e) {
											e.errors[0].stacktrace = o(e.errors[0].stacktrace, function (e) {
												return !/__trace__$/.test(e.method);
											});
											var n = e.errors[0].stacktrace[0],
												r = function (e) {
													return e.replace(/#.*$/, "").replace(/\?.*$/, "");
												};
											if (!n || !n.file || r(n.file) === r(t)) {
												var a = l();
												if (a) {
													var i = a.innerHTML;
													(e.addMetadata(
														"script",
														"content",
														i.length <= 5e5 ? i : i.substr(0, 5e5),
													),
														n && n.lineNumber && (n.code = g(n.lineNumber)));
												}
											}
										}, !0);
										var h = S(
											["setTimeout", "setInterval", "setImmediate", "requestAnimationFrame"],
											function (e) {
												return eL(d, e, function (e) {
													return p(e, function (e) {
														return {
															get: function () {
																return e[0];
															},
															replace: function (t) {
																e[0] = t;
															},
														};
													});
												});
											},
										)[0];
										S(
											[
												"EventTarget",
												"Window",
												"Node",
												"ApplicationCache",
												"AudioTrackList",
												"ChannelMergerNode",
												"CryptoOperation",
												"EventSource",
												"FileReader",
												"HTMLUnknownElement",
												"IDBDatabase",
												"IDBRequest",
												"IDBTransaction",
												"KeyOperation",
												"MediaController",
												"MessagePort",
												"ModalWindow",
												"Notification",
												"SVGElementInstance",
												"Screen",
												"TextTrack",
												"TextTrackCue",
												"TextTrackList",
												"WebSocket",
												"WebSocketWorker",
												"Worker",
												"XMLHttpRequest",
												"XMLHttpRequestEventTarget",
												"XMLHttpRequestUpload",
												"MediaSource",
												"MediaRecorder",
												"MediaStream",
												"ServiceWorker",
												"ServiceWorkerContainer",
												"ServiceWorkerRegistration",
												"BroadcastChannel",
												"RTCPeerConnection",
												"RTCDataChannel",
												"AbortSignal",
												"MediaQueryList",
												"ShadowRoot",
												"FontFaceSet",
												"Animation",
												"PermissionStatus",
												"PaymentRequest",
												"VideoTrackList",
											],
											function (e) {
												d[e] &&
													d[e].prototype &&
													Object.prototype.hasOwnProperty.call(
														d[e].prototype,
														"addEventListener",
													) &&
													(eL(d[e].prototype, "addEventListener", function (e) {
														return p(e, eC);
													}),
													eL(d[e].prototype, "removeEventListener", function (e) {
														return p(e, eC, !0);
													}));
											},
										);
									}
									function p(e, t, n) {
										return (
											void 0 === n && (n = !1),
											function () {
												for (var r = arguments.length, o = Array(r), a = 0; a < r; a++)
													o[a] = arguments[a];
												try {
													var i = t(o),
														s = i.get();
													if ((n && e.apply(this, o), "function" != typeof s))
														return e.apply(this, o);
													if (s.__trace__) i.replace(s.__trace__);
													else {
														var u = l();
														((s.__trace__ = function () {
															(c(u),
																h(function () {
																	c(null);
																}, 0));
															for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
																t[n] = arguments[n];
															var r = s.apply(this, t);
															return (c(null), r);
														}),
															(s.__trace__.__trace__ = s.__trace__),
															i.replace(s.__trace__));
													}
												} catch (e) {}
												if (e.apply) return e.apply(this, o);
												switch (o.length) {
													case 1:
														return e(o[0]);
													case 2:
														return e(o[0], o[1]);
													default:
														return e();
												}
											}
										);
									}
								},
								configSchema: {
									trackInlineScripts: {
										validate: function (e) {
											return !0 === e || !1 === e;
										},
										defaultValue: function () {
											return !0;
										},
										message: "should be true|false",
									},
								},
							}),
						],
						{
							name: "Bugsnag JavaScript",
							version: "9.1.0",
							url: "https://github.com/bugsnag/bugsnag-js",
						},
					);
				return (
					g._setDelivery(window.XDomainRequest ? eU : eJ),
					g._logger.debug("Loaded!"),
					g.leaveBreadcrumb("Bugsnag loaded", {}, "state"),
					g._config.autoTrackSessions ? g.startSession() : g
				);
			},
			start: function (e) {
				return (
					ez._client
						? ez._client._logger.warn("Bugsnag.start() was called more than once. Ignoring.")
						: (ez._client = ez.createClient(e)),
					ez._client
				);
			},
			isStarted: function () {
				return null != ez._client;
			},
		};
	return (
		S(["resetEventCount"].concat(s(ee.prototype)), function (e) {
			/^_/.test(e) ||
				(ez[e] = function () {
					if (!ez._client)
						return console.log("Bugsnag." + e + "() was called before Bugsnag.start()");
					ez._client._depth += 1;
					var t = ez._client[e].apply(ez._client, arguments);
					return ((ez._client._depth -= 1), t);
				});
		}),
		((eW = ez).Client = ee),
		(eW.Event = q),
		(eW.Session = G),
		(eW.Breadcrumb = H),
		(eW.default = ez),
		eW
	);
});
/** @line 1 */
(function e(t, n) {
	var r = [t.tagName];
	if (
		(t.id && r.push("#" + t.id),
		t.className && t.className.length && r.push("." + t.className.split(" ").join(".")),
		!n.document.querySelectorAll || !Array.prototype.indexOf)
	)
		return r.join("");
	try {
		if (1 === n.document.querySelectorAll(r.join("")).length) return r.join("");
	} catch (e) {
		return r.join("");
	}
	if (t.parentNode.childNodes.length > 1) {
		var o = Array.prototype.indexOf.call(t.parentNode.childNodes, t) + 1;
		r.push(":nth-child(" + o + ")");
	}
	return 1 === n.document.querySelectorAll(r.join("")).length
		? r.join("")
		: t.parentNode
			? e(t.parentNode, n) + " > " + r.join("")
			: r.join("");
});
/** @line 2 */
(function createModuleFactory2(t) {
	var e;
	return function (r) {
		return (e || t((e = { exports: {}, parent: r }), e.exports), e.exports);
	};
});
/** @line 16 */
(function createRequestTrackerPlugin(ignoredUrls, global2) {
	if (ignoredUrls === void 0) {
		ignoredUrls = [];
	}
	if (global2 === void 0) {
		global2 = window;
	}
	return {
		name: "requestTracker",
		load: function (client) {
			try {
				var fetchTracker = _$createFetchTracker_56(global2);
				var xhrTracker = _$createXhrTracker_62(global2);
				var urlFilter = createUrlFilter2(client, ignoredUrls);
				return {
					fetchTracker,
					xhrTracker,
					urlFilter,
					getDuration: getDuration2,
				};
			} catch (error) {
				client._logger.error("Failed to load request tracker:", error);
				throw new Error("Request tracking is not available: " + error.message);
			}
		},
	};
});
/** @line 16 */
(function a(o, i) {
	return (
		o === void 0 && (o = []),
		i === void 0 && (i = window),
		{
			name: "requestTracker",
			load: function (u) {
				try {
					var s = qe(i),
						f = Ue(i),
						c = n(u, o);
					return { fetchTracker: s, xhrTracker: f, urlFilter: c, getDuration: t };
				} catch (d) {
					throw (
						u._logger.error("Failed to load request tracker:", d),
						new Error("Request tracking is not available: " + d.message)
					);
				}
			},
		}
	);
});
/** @line 16 */
(function (e, t) {
	return (
		void 0 === e && (e = []),
		void 0 === t && (t = window),
		{
			name: "requestTracker",
			load: function (o) {
				try {
					var a = eS(t),
						i = eO(t),
						s = n(o, e);
					return { fetchTracker: a, xhrTracker: i, urlFilter: s, getDuration: r };
				} catch (e) {
					throw (
						o._logger.error("Failed to load request tracker:", e),
						Error("Request tracking is not available: " + e.message)
					);
				}
			},
		}
	);
});
/** @line 25 */
(function (client) {
	try {
		var fetchTracker = _$createFetchTracker_56(global2);
		var xhrTracker = _$createXhrTracker_62(global2);
		var urlFilter = createUrlFilter2(client, ignoredUrls);
		return {
			fetchTracker,
			xhrTracker,
			urlFilter,
			getDuration: getDuration2,
		};
	} catch (error) {
		client._logger.error("Failed to load request tracker:", error);
		throw new Error("Request tracking is not available: " + error.message);
	}
});
/** @line 25 */
(function (u) {
	try {
		var s = qe(i),
			f = Ue(i),
			c = n(u, o);
		return { fetchTracker: s, xhrTracker: f, urlFilter: c, getDuration: t };
	} catch (d) {
		throw (
			u._logger.error("Failed to load request tracker:", d),
			new Error("Request tracking is not available: " + d.message)
		);
	}
});
/** @line 25 */
(function (o) {
	try {
		var a = eS(t),
			i = eO(t),
			s = n(o, e);
		return { fetchTracker: a, xhrTracker: i, urlFilter: s, getDuration: r };
	} catch (e) {
		throw (
			o._logger.error("Failed to load request tracker:", e),
			Error("Request tracking is not available: " + e.message)
		);
	}
});
/** @line 186 */
(function (arr, fn, accum) {
	var val = accum;
	for (var i = 0, len = arr.length; i < len; i++) val = fn(val, arr[i], i, arr);
	return val;
});
/** @line 186 */
(function (e, r, n) {
	for (var t = n, a = 0, o = e.length; a < o; a++) t = r(t, e[a], a, e);
	return t;
});
/** @line 195 */
(function (arr, fn) {
	return _$reduce_27(
		arr,
		function (accum, item, i, arr2) {
			return !fn(item, i, arr2) ? accum : accum.concat(item);
		},
		[],
	);
});
/** @line 195 */
(function (e, r) {
	return x(
		e,
		function (n, t, a, o) {
			return r(t, a, o) ? n.concat(t) : n;
		},
		[],
	);
});
/** @line 208 */
(function (obj) {
	var result = [];
	var prop2;
	for (prop2 in obj) {
		if (Object.prototype.hasOwnProperty.call(obj, prop2)) result.push(prop2);
	}
	if (!_hasDontEnumBug) return result;
	for (var i = 0, len = _dontEnums.length; i < len; i++) {
		if (Object.prototype.hasOwnProperty.call(obj, _dontEnums[i])) result.push(_dontEnums[i]);
	}
	return result;
});
/** @line 208 */
(function (e) {
	var r = [],
		n;
	for (n in e) Object.prototype.hasOwnProperty.call(e, n) && r.push(n);
	if (!dr) return r;
	for (var t = 0, a = Z.length; t < a; t++)
		Object.prototype.hasOwnProperty.call(e, Z[t]) && r.push(Z[t]);
	return r;
});
/** @line 208 */
(function (e) {
	var t,
		n = [];
	for (t in e) Object.prototype.hasOwnProperty.call(e, t) && n.push(t);
	if (!a) return n;
	for (var r = 0, o = i.length; r < o; r++)
		Object.prototype.hasOwnProperty.call(e, i[r]) && n.push(i[r]);
	return n;
});
/** @line 236 */
(function (min, max) {
	if (min === void 0) {
		min = 1;
	}
	if (max === void 0) {
		max = Infinity;
	}
	return function (value) {
		return (
			typeof value === "number" &&
			parseInt("" + value, 10) === value &&
			value >= min &&
			value <= max
		);
	};
});
/** @line 236 */
(function (e, r) {
	return (
		e === void 0 && (e = 1),
		r === void 0 && (r = 1 / 0),
		function (n) {
			return typeof n == "number" && parseInt("" + n, 10) === n && n >= e && n <= r;
		}
	);
});
/** @line 236 */
(function (e, t) {
	return (
		void 0 === e && (e = 1),
		void 0 === t && (t = 1 / 0),
		function (n) {
			return "number" == typeof n && parseInt("" + n, 10) === n && n >= e && n <= t;
		}
	);
});
/** @line 254 */
(function (value) {
	return (
		typeof value === "function" ||
		(_$isArray_24(value) &&
			_$filter_22(value, function (f) {
				return typeof f === "function";
			}).length === value.length)
	);
});
/** @line 254 */
(function (e) {
	return (
		typeof e == "function" ||
		(F(e) &&
			O(e, function (r) {
				return typeof r == "function";
			}).length === e.length)
	);
});
/** @line 254 */
(function (e) {
	return (
		"function" == typeof e ||
		(u(e) &&
			o(e, function (e) {
				return "function" == typeof e;
			}).length === e.length)
	);
});
/** @line 319 */
(function (value) {
	if (typeof value !== "object" || !value) return false;
	var providedKeys = _$keys_25(value);
	var defaultKeys = _$keys_25(defaultErrorTypes());
	if (
		_$filter_22(providedKeys, function (k) {
			return _$includes_23(defaultKeys, k);
		}).length < providedKeys.length
	)
		return false;
	if (
		_$filter_22(_$keys_25(value), function (k) {
			return typeof value[k] !== "boolean";
		}).length > 0
	)
		return false;
	return true;
});
/** @line 319 */
(function (e) {
	if (typeof e != "object" || !e) return !1;
	var r = k(e),
		n = k(Te());
	return !(
		O(r, function (t) {
			return P(n, t);
		}).length < r.length ||
		O(k(e), function (t) {
			return typeof e[t] != "boolean";
		}).length > 0
	);
});
/** @line 319 */
(function (e) {
	if ("object" != typeof e || !e) return !1;
	var t = s(e),
		n = s(p());
	return (
		!(
			o(t, function (e) {
				return c(n, e);
			}).length < t.length
		) &&
		!(
			o(s(e), function (t) {
				return "boolean" != typeof e[t];
			}).length > 0
		)
	);
});
/** @line 372 */
(function (val) {
	return (
		// first, ensure it's an object
		val &&
		typeof val === "object" && // notify and sessions must always be set
		_$stringWithLength_36(val.notify) &&
		_$stringWithLength_36(val.sessions) && // ensure no keys other than notify/session are set on endpoints object
		_$filter_22(_$keys_25(val), function (k) {
			return !_$includes_23(["notify", "sessions"], k);
		}).length === 0
	);
});
/** @line 372 */
(function (e) {
	return (
		e &&
		typeof e == "object" &&
		V(e.notify) &&
		V(e.sessions) &&
		O(k(e), function (r) {
			return !P(["notify", "sessions"], r);
		}).length === 0
	);
});
/** @line 372 */
(function (e) {
	return (
		e &&
		"object" == typeof e &&
		f(e.notify) &&
		f(e.sessions) &&
		0 ===
			o(s(e), function (e) {
				return !c(["notify", "sessions"], e);
			}).length
	);
});
/** @line 399 */
(function (value) {
	return (
		value === null ||
		(_$isArray_24(value) &&
			_$filter_22(value, function (f) {
				return typeof f === "string";
			}).length === value.length)
	);
});
/** @line 399 */
(function (e) {
	return (
		e === null ||
		(F(e) &&
			O(e, function (r) {
				return typeof r == "string";
			}).length === e.length)
	);
});
/** @line 399 */
(function (e) {
	return (
		null === e ||
		(u(e) &&
			o(e, function (e) {
				return "string" == typeof e;
			}).length === e.length)
	);
});
/** @line 428 */
(function (value) {
	return (
		value === null ||
		(_$isArray_24(value) &&
			_$reduce_27(
				value,
				function (accum, maybeType) {
					if (accum === false) return accum;
					return _$includes_23(_$breadcrumbTypes_18, maybeType);
				},
				true,
			))
	);
});
/** @line 428 */
(function (e) {
	return (
		e === null ||
		(F(e) &&
			x(
				e,
				function (r, n) {
					return r === !1 ? r : P(U, n);
				},
				!0,
			))
	);
});
/** @line 428 */
(function (e) {
	return (
		null === e ||
		(u(e) &&
			r(
				e,
				function (e, t) {
					return !1 === e ? e : c(g, t);
				},
				!0,
			))
	);
});
/** @line 449 */
(function (value) {
	return (
		value === null ||
		(value &&
			_$reduce_27(
				_$keys_25(value),
				function (accum, key) {
					return accum && _$includes_23(["id", "email", "name"], key);
				},
				true,
			))
	);
});
/** @line 449 */
(function (e) {
	return (
		e === null ||
		(e &&
			x(
				k(e),
				function (r, n) {
					return r && P(["id", "email", "name"], n);
				},
				!0,
			))
	);
});
/** @line 449 */
(function (e) {
	return (
		null === e ||
		(e &&
			r(
				s(e),
				function (e, t) {
					return e && c(["id", "email", "name"], t);
				},
				!0,
			))
	);
});
/** @line 469 */
(function (value) {
	return (
		!value ||
		(value &&
			_$reduce_27(
				["debug", "info", "warn", "error"],
				function (accum, method) {
					return accum && typeof value[method] === "function";
				},
				true,
			))
	);
});
/** @line 469 */
(function (e) {
	return (
		!e ||
		(e &&
			x(
				["debug", "info", "warn", "error"],
				function (r, n) {
					return r && typeof e[n] == "function";
				},
				!0,
			))
	);
});
/** @line 469 */
(function (e) {
	return (
		!e ||
		(e &&
			r(
				["debug", "info", "warn", "error"],
				function (t, n) {
					return t && "function" == typeof e[n];
				},
				!0,
			))
	);
});
/** @line 480 */
(function (value) {
	return (
		_$isArray_24(value) &&
		value.length ===
			_$filter_22(value, function (s) {
				return typeof s === "string" || (s && typeof s.test === "function");
			}).length
	);
});
/** @line 480 */
(function (e) {
	return (
		F(e) &&
		e.length ===
			O(e, function (r) {
				return typeof r == "string" || (r && typeof r.test == "function");
			}).length
	);
});
/** @line 480 */
(function (e) {
	return (
		u(e) &&
		e.length ===
			o(e, function (e) {
				return "string" == typeof e || (e && "function" == typeof e.test);
			}).length
	);
});
/** @line 491 */
(function (value) {
	return (
		_$isArray_24(value) &&
		value.length ===
			_$filter_22(value, function (p) {
				return p && typeof p === "object" && typeof p.load === "function";
			}).length
	);
});
/** @line 491 */
(function (e) {
	return (
		F(e) &&
		e.length ===
			O(e, function (r) {
				return r && typeof r == "object" && typeof r.load == "function";
			}).length
	);
});
/** @line 491 */
(function (e) {
	return (
		u(e) &&
		e.length ===
			o(e, function (e) {
				return e && "object" == typeof e && "function" == typeof e.load;
			}).length
	);
});
/** @line 502 */
(function (value) {
	return (
		_$isArray_24(value) &&
		value.length ===
			_$filter_22(value, function (feature) {
				return feature && typeof feature === "object" && typeof feature.name === "string";
			}).length
	);
});
/** @line 502 */
(function (e) {
	return (
		F(e) &&
		e.length ===
			O(e, function (r) {
				return r && typeof r == "object" && typeof r.name == "string";
			}).length
	);
});
/** @line 502 */
(function (e) {
	return (
		u(e) &&
		e.length ===
			o(e, function (e) {
				return e && "object" == typeof e && "string" == typeof e.name;
			}).length
	);
});
/** @line 724 */
(function (error) {
	var frames = _$errorStackParser_7.parse.call(this, error);
	for (var index = 0; index < frames.length; index++) {
		var frame = frames[index];
		if (
			(frame.functionName === void 0 || frame.functionName === null || frame.functionName === "") &&
			typeof frame.fileName === "string" &&
			/^async\s+/.test(frame.fileName)
		) {
			frame.fileName = frame.fileName.replace(/^async\s+/, "");
			frame.functionName = "async";
		}
	}
	return frames;
});
/** @line 724 */
(function (e) {
	for (var r = X.parse.call(this, e), n = 0; n < r.length; n++) {
		var t = r[n];
		(t.functionName === void 0 || t.functionName === null || t.functionName === "") &&
			typeof t.fileName == "string" &&
			/^async\s+/.test(t.fileName) &&
			((t.fileName = t.fileName.replace(/^async\s+/, "")), (t.functionName = "async"));
	}
	return r;
});
/** @line 724 */
(function (e) {
	for (var t = v.parse.call(this, e), n = 0; n < t.length; n++) {
		var r = t[n];
		(void 0 === r.functionName || null === r.functionName || "" === r.functionName) &&
			"string" == typeof r.fileName &&
			/^async\s+/.test(r.fileName) &&
			((r.fileName = r.fileName.replace(/^async\s+/, "")), (r.functionName = "async"));
	}
	return t;
});
/** @line 788 */
(function (err) {
	return (
		!!err &&
		(!!err.stack || !!err.stacktrace || !!err["opera#sourceloc"]) &&
		typeof (err.stack || err.stacktrace || err["opera#sourceloc"]) === "string" &&
		err.stack !== err.name + ": " + err.message
	);
});
/** @line 788 */
(function (e) {
	return (
		!!e &&
		(!!e.stack || !!e.stacktrace || !!e["opera#sourceloc"]) &&
		typeof (e.stack || e.stacktrace || e["opera#sourceloc"]) == "string" &&
		e.stack !== e.name + ": " + e.message
	);
});
/** @line 788 */
(function (e) {
	return (
		!!e &&
		(!!e.stack || !!e.stacktrace || !!e["opera#sourceloc"]) &&
		"string" == typeof (e.stack || e.stacktrace || e["opera#sourceloc"]) &&
		e.stack !== e.name + ": " + e.message
	);
});
/** @line 802 */
(function (state, section, keyOrObj, maybeVal) {
	var _updates;
	if (!section) return;
	var updates;
	if (keyOrObj === null) return clear(state, section);
	if (typeof keyOrObj === "object") updates = keyOrObj;
	if (typeof keyOrObj === "string")
		updates = ((_updates = {}), (_updates[keyOrObj] = maybeVal), _updates);
	if (!updates) return;
	if (section === "__proto__" || section === "constructor" || section === "prototype") {
		return;
	}
	if (!state[section]) state[section] = {};
	state[section] = _$assign_21({}, state[section], updates);
});
/** @line 802 */
(function (e, r, n, t) {
	var a;
	if (r) {
		var o;
		if (n === null) return Ne(e, r);
		(typeof n == "object" && (o = n),
			typeof n == "string" && (o = ((a = {}), (a[n] = t), a)),
			o &&
				(r === "__proto__" ||
					r === "constructor" ||
					r === "prototype" ||
					(e[r] || (e[r] = {}), (e[r] = E({}, e[r], o)))));
	}
});
/** @line 802 */
(function (e, t, n, r) {
	var o, a;
	return t
		? null === n
			? E(e, t)
			: ("object" == typeof n && (a = n), "string" == typeof n && (((o = {})[n] = r), (a = o)), a)
				? void (
						"__proto__" !== t &&
						"constructor" !== t &&
						"prototype" !== t &&
						(!e[t] && (e[t] = {}), (e[t] = m({}, e[t], a)))
					)
				: void 0
		: void 0;
});
/** @line 828 */
(function (state, section, key) {
	if (typeof section !== "string") return void 0;
	if (!key) {
		return state[section];
	}
	if (state[section]) {
		return state[section][key];
	}
	return void 0;
});
/** @line 828 */
(function (e, r, n) {
	if (typeof r == "string") {
		if (!n) return e[r];
		if (e[r]) return e[r][n];
	}
});
/** @line 828 */
(function (e, t, n) {
	if ("string" == typeof t) {
		if (!n) return e[t];
		if (e[t]) return e[t][n];
	}
});
/** @line 838 */
(function (state, section, key) {
	if (typeof section !== "string") return;
	if (!key) {
		delete state[section];
		return;
	}
	if (section === "__proto__" || section === "constructor" || section === "prototype") {
		return;
	}
	if (state[section]) {
		delete state[section][key];
	}
});
/** @line 838 */
(function (e, r, n) {
	if (typeof r == "string") {
		if (!n) {
			delete e[r];
			return;
		}
		r === "__proto__" || r === "constructor" || r === "prototype" || (e[r] && delete e[r][n]);
	}
});
/** @line 838 */
(function (e, t, n) {
	"string" != typeof t ||
		(n
			? "__proto__" !== t && "constructor" !== t && "prototype" !== t && e[t] && delete e[t][n]
			: delete e[t]);
});
/** @line 981 */
(function __add_28(existingFeatures, existingFeatureKeys, name2, variant) {
	if (typeof name2 !== "string") {
		return;
	}
	if (variant === void 0) {
		variant = null;
	} else if (variant !== null && typeof variant !== "string") {
		variant = _$safeJsonStringify_6(variant);
	}
	var existingIndex = existingFeatureKeys[name2];
	if (typeof existingIndex === "number") {
		existingFeatures[existingIndex] = {
			name: name2,
			variant,
		};
		return;
	}
	existingFeatures.push({
		name: name2,
		variant,
	});
	existingFeatureKeys[name2] = existingFeatures.length - 1;
});
/** @line 981 */
(function xe(e, r, n, t) {
	if (typeof n == "string") {
		t === void 0 ? (t = null) : t !== null && typeof t != "string" && (t = J(t));
		var a = r[n];
		if (typeof a == "number") {
			e[a] = { name: n, variant: t };
			return;
		}
		(e.push({ name: n, variant: t }), (r[n] = e.length - 1));
	}
});
/** @line 981 */
(function j(e, t, n, r) {
	if ("string" == typeof n) {
		void 0 === r ? (r = null) : null !== r && "string" != typeof r && (r = k(r));
		var o = t[n];
		if ("number" == typeof o) {
			e[o] = { name: n, variant: r };
			return;
		}
		(e.push({ name: n, variant: r }), (t[n] = e.length - 1));
	}
});
/** @line 1004 */
(function merge(existingFeatures, newFeatures, existingFeatureKeys) {
	if (!_$isArray_24(newFeatures)) {
		return;
	}
	for (var i = 0; i < newFeatures.length; ++i) {
		var feature = newFeatures[i];
		if (feature === null || typeof feature !== "object") {
			continue;
		}
		__add_28(existingFeatures, existingFeatureKeys, feature.name, feature.variant);
	}
	return existingFeatures;
});
/** @line 1004 */
(function Or(e, r, n) {
	if (F(r)) {
		for (var t = 0; t < r.length; ++t) {
			var a = r[t];
			a === null || typeof a != "object" || xe(e, n, a.name, a.variant);
		}
		return e;
	}
});
/** @line 1004 */
(function (e, t, n) {
	if (u(t)) {
		for (var r = 0; r < t.length; ++r) {
			var o = t[r];
			null !== o && "object" == typeof o && j(e, n, o.name, o.variant);
		}
		return e;
	}
});
/** @line 1023 */
(function toEventApi(featureFlags) {
	return _$map_26(_$filter_22(featureFlags, Boolean), function (_ref) {
		var name2 = _ref.name,
			variant = _ref.variant;
		var flag = {
			featureFlag: name2,
		};
		if (typeof variant === "string") {
			flag.variant = variant;
		}
		return flag;
	});
});
/** @line 1023 */
(function Nr(e) {
	return R(O(e, Boolean), function (r) {
		var n = r.name,
			t = r.variant,
			a = { featureFlag: n };
		return (typeof t == "string" && (a.variant = t), a);
	});
});
/** @line 1024 */
(function (_ref) {
	var name2 = _ref.name,
		variant = _ref.variant;
	var flag = {
		featureFlag: name2,
	};
	if (typeof variant === "string") {
		flag.variant = variant;
	}
	return flag;
});
/** @line 1024 */
(function (r) {
	var n = r.name,
		t = r.variant,
		a = { featureFlag: n };
	return (typeof t == "string" && (a.variant = t), a);
});
/** @line 1024 */
(function (e) {
	var t = e.name,
		n = e.variant,
		r = { featureFlag: t };
	return ("string" == typeof n && (r.variant = n), r);
});
/** @line 1038 */
(function __clear_28(features, featuresIndex, name2) {
	var existingIndex = featuresIndex[name2];
	if (typeof existingIndex === "number") {
		features[existingIndex] = null;
		delete featuresIndex[name2];
	}
});
/** @line 1092 */
(function Event2(errorClass, errorMessage, stacktrace, handledState, originalError) {
	if (stacktrace === void 0) {
		stacktrace = [];
	}
	if (handledState === void 0) {
		handledState = defaultHandledState();
	}
	this.apiKey = void 0;
	this.context = void 0;
	this.groupingHash = void 0;
	this.originalError = originalError;
	this._handledState = handledState;
	this.severity = this._handledState.severity;
	this.unhandled = this._handledState.unhandled;
	this.app = {};
	this.device = {};
	this.request = {};
	this.response = {};
	this.breadcrumbs = [];
	this.threads = [];
	this._metadata = {};
	this._features = [];
	this._featuresIndex = {};
	this._user = {};
	this._session = void 0;
	this._correlation = void 0;
	this._groupingDiscriminator = void 0;
	this.errors = [createBugsnagError(errorClass, errorMessage, Event2.__type, stacktrace)];
});
/** @line 1092 */
(function e(n, t, a, o, i) {
	(a === void 0 && (a = []),
		o === void 0 && (o = kr()),
		(this.apiKey = void 0),
		(this.context = void 0),
		(this.groupingHash = void 0),
		(this.originalError = i),
		(this._handledState = o),
		(this.severity = this._handledState.severity),
		(this.unhandled = this._handledState.unhandled),
		(this.app = {}),
		(this.device = {}),
		(this.request = {}),
		(this.response = {}),
		(this.breadcrumbs = []),
		(this.threads = []),
		(this._metadata = {}),
		(this._features = []),
		(this._featuresIndex = {}),
		(this._user = {}),
		(this._session = void 0),
		(this._correlation = void 0),
		(this._groupingDiscriminator = void 0),
		(this.errors = [$e(n, t, e.__type, a)]));
});
/** @line 1092 */
(function e(t, n, r, o, a) {
	(void 0 === r && (r = []),
		void 0 === o && (o = C()),
		(this.apiKey = void 0),
		(this.context = void 0),
		(this.groupingHash = void 0),
		(this.originalError = a),
		(this._handledState = o),
		(this.severity = this._handledState.severity),
		(this.unhandled = this._handledState.unhandled),
		(this.app = {}),
		(this.device = {}),
		(this.request = {}),
		(this.response = {}),
		(this.breadcrumbs = []),
		(this.threads = []),
		(this._metadata = {}),
		(this._features = []),
		(this._featuresIndex = {}),
		(this._user = {}),
		(this._session = void 0),
		(this._correlation = void 0),
		(this._groupingDiscriminator = void 0),
		(this.errors = [M(t, n, e.__type, r)]));
});
/** @line 1139 */
(function setTraceCorrelation(traceId, spanId) {
	if (typeof traceId === "string") {
		this._correlation = _extends(
			{
				traceId,
			},
			typeof spanId === "string"
				? {
						spanId,
					}
				: {},
		);
	}
});
/** @line 1139 */
(function (t, a) {
	typeof t == "string" &&
		(this._correlation = te({ traceId: t }, typeof a == "string" ? { spanId: a } : {}));
});
/** @line 1139 */
(function (e, t) {
	"string" == typeof e &&
		(this._correlation = D({ traceId: e }, "string" == typeof t ? { spanId: t } : {}));
});
/** @line 1151 */
(function setGroupingDiscriminator(value) {
	var previousValue = this._groupingDiscriminator;
	if (typeof value === "string" || value === null || value === void 0)
		this._groupingDiscriminator = value;
	return previousValue;
});
/** @line 1151 */
(function (t) {
	var a = this._groupingDiscriminator;
	return (
		(typeof t == "string" || t === null || t === void 0) && (this._groupingDiscriminator = t), a
	);
});
/** @line 1171 */
(function () {
	return S(o(this._features, Boolean), function (e) {
		var t = e.name,
			n = e.variant,
			r = { featureFlag: t };
		return ("string" == typeof n && (r.variant = n), r);
	});
});
/** @line 1191 */
(function toJSON() {
	return {
		payloadVersion: "4",
		exceptions: _$map_26(this.errors, function (er) {
			return _$assign_21({}, er, {
				message: er.errorMessage,
			});
		}),
		severity: this.severity,
		unhandled: this._handledState.unhandled,
		severityReason: this._handledState.severityReason,
		app: this.app,
		device: this.device,
		request: this.request,
		response: this.response,
		breadcrumbs: this.breadcrumbs,
		context: this.context,
		groupingHash: this.groupingHash,
		groupingDiscriminator: this._groupingDiscriminator,
		metaData: this._metadata,
		user: this._user,
		session: this._session,
		featureFlags: this.getFeatureFlags(),
		correlation: this._correlation,
	};
});
/** @line 1220 */
(function (frame) {
	var f = {
		file: frame.fileName,
		method: normaliseFunctionName(frame.functionName),
		lineNumber: frame.lineNumber,
		columnNumber: frame.columnNumber,
		code: void 0,
		inProject: void 0,
	};
	if (f.lineNumber > -1 && !f.file && !f.method) {
		f.file = "global code";
	}
	return f;
});
/** @line 1220 */
(function (e) {
	var r = {
		file: e.fileName,
		method: Dr(e.functionName),
		lineNumber: e.lineNumber,
		columnNumber: e.columnNumber,
		code: void 0,
		inProject: void 0,
	};
	return (r.lineNumber > -1 && !r.file && !r.method && (r.file = "global code"), r);
});
/** @line 1220 */
(function (e) {
	var t = {
		file: e.fileName,
		method: L(e.functionName),
		lineNumber: e.lineNumber,
		columnNumber: e.columnNumber,
		code: void 0,
		inProject: void 0,
	};
	return (!(t.lineNumber > -1) || t.file || t.method || (t.file = "global code"), t);
});
/** @line 1253 */
(function createBugsnagError(errorClass, errorMessage, type, stacktrace) {
	return {
		errorClass: ensureString(errorClass),
		errorMessage: ensureString(errorMessage),
		type,
		stacktrace: _$reduce_27(
			stacktrace,
			function (accum, frame) {
				var f = formatStackframe(frame);
				try {
					if (JSON.stringify(f) === "{}") return accum;
					return accum.concat(f);
				} catch (e) {
					return accum;
				}
			},
			[],
		),
	};
});
/** @line 1253 */
(function $e(e, r, n, t) {
	return {
		errorClass: Re(e),
		errorMessage: Re(r),
		type: n,
		stacktrace: x(
			t,
			function (a, o) {
				var i = $r(o);
				try {
					return JSON.stringify(i) === "{}" ? a : a.concat(i);
				} catch {
					return a;
				}
			},
			[],
		),
	};
});
/** @line 1253 */
(function M(e, t, n, o) {
	return {
		errorClass: B(e),
		errorMessage: B(t),
		type: n,
		stacktrace: r(
			o,
			function (e, t) {
				var n = P(t);
				try {
					if ("{}" === JSON.stringify(n)) return e;
					return e.concat(n);
				} catch (t) {
					return e;
				}
			},
			[],
		),
	};
});
/** @line 1258 */
(function (accum, frame) {
	var f = formatStackframe(frame);
	try {
		if (JSON.stringify(f) === "{}") return accum;
		return accum.concat(f);
	} catch (e) {
		return accum;
	}
});
/** @line 1258 */
(function (a, o) {
	var i = $r(o);
	try {
		return JSON.stringify(i) === "{}" ? a : a.concat(i);
	} catch {
		return a;
	}
});
/** @line 1258 */
(function (e, t) {
	var n = P(t);
	try {
		if ("{}" === JSON.stringify(n)) return e;
		return e.concat(n);
	} catch (t) {
		return e;
	}
});
/** @line 1280 */
(function (error, errorFramesToSkip, backtraceFramesToSkip) {
	if (_$hasStack_29(error)) return _$errorStackParser_20.parse(error).slice(errorFramesToSkip);
	try {
		return _$filter_22(_$stackGenerator_9.backtrace(), function (frame) {
			return (frame.functionName || "").indexOf("StackGenerator$$") === -1;
		}).slice(1 + backtraceFramesToSkip);
	} catch (e) {
		return [];
	}
});
/** @line 1280 */
(function (e, r, n) {
	if (G(e)) return Oe.parse(e).slice(r);
	try {
		return O(re.backtrace(), function (t) {
			return (t.functionName || "").indexOf("StackGenerator$$") === -1;
		}).slice(1 + n);
	} catch {
		return [];
	}
});
/** @line 1280 */
(function (e, t, n) {
	if (b(e)) return y.parse(e).slice(t);
	try {
		return o(_.backtrace(), function (e) {
			return -1 === (e.functionName || "").indexOf("StackGenerator$$");
		}).slice(1 + n);
	} catch (e) {
		return [];
	}
});
/** @line 1291 */
(function (maybeError, tolerateNonErrors, handledState, component, errorFramesToSkip, logger) {
	if (errorFramesToSkip === void 0) {
		errorFramesToSkip = 0;
	}
	var _normaliseError = normaliseError(maybeError, tolerateNonErrors, component, logger),
		error = _normaliseError[0],
		internalFrames = _normaliseError[1];
	var event;
	try {
		var stacktrace = Event.getStacktrace(
			error,
			// if an error was created/throw in the normaliseError() function, we need to
			// tell the getStacktrace() function to skip the number of frames we know will
			// be from our own functions. This is added to the number of frames deep we
			// were told about
			internalFrames > 0 ? 1 + internalFrames + errorFramesToSkip : 0,
			// if there's no stacktrace, the callstack may be walked to generated one.
			// this is how many frames should be removed because they come from our library
			1 + errorFramesToSkip,
		);
		event = new Event(error.name, error.message, stacktrace, handledState, maybeError);
	} catch (e) {
		event = new Event(error.name, error.message, [], handledState, maybeError);
	}
	if (error.name === "InvalidError") {
		event.addMetadata("" + component, "non-error parameter", makeSerialisable(maybeError));
	}
	if (error.cause) {
		var _event$errors;
		var causes = getCauseStack(error).slice(1);
		var normalisedCauses = _$map_26(causes, function (cause) {
			var stacktrace2 =
				_$iserror_30(cause) && _$hasStack_29(cause) ? _$errorStackParser_20.parse(cause) : [];
			var _normaliseError2 = normaliseError(cause, true, "error cause"),
				error2 = _normaliseError2[0];
			if (error2.name === "InvalidError") event.addMetadata("error cause", makeSerialisable(cause));
			return createBugsnagError(error2.name, error2.message, Event.__type, stacktrace2);
		});
		(_event$errors = event.errors).push.apply(_event$errors, normalisedCauses);
	}
	return event;
});
/** @line 1291 */
(function (e, r, n, t, a, o) {
	a === void 0 && (a = 0);
	var i = Pe(e, r, t, o),
		u = i[0],
		s = i[1],
		f;
	try {
		var c = M.getStacktrace(u, s > 0 ? 1 + s + a : 0, 1 + a);
		f = new M(u.name, u.message, c, n, e);
	} catch {
		f = new M(u.name, u.message, [], n, e);
	}
	if ((u.name === "InvalidError" && f.addMetadata("" + t, "non-error parameter", ke(e)), u.cause)) {
		var d,
			g = De(u).slice(1),
			v = R(g, function (_) {
				var h = W(_) && G(_) ? Oe.parse(_) : [],
					l = Pe(_, !0, "error cause"),
					p = l[0];
				return (
					p.name === "InvalidError" && f.addMetadata("error cause", ke(_)),
					$e(p.name, p.message, M.__type, h)
				);
			});
		(d = f.errors).push.apply(d, v);
	}
	return f;
});
/** @line 1291 */
(function (e, t, n, r, o, a) {
	void 0 === o && (o = 0);
	var i = A(e, t, r, a),
		s = i[0],
		u = i[1];
	try {
		var c = q.getStacktrace(s, u > 0 ? 1 + u + o : 0, 1 + o);
		l = new q(s.name, s.message, c, n, e);
	} catch (t) {
		l = new q(s.name, s.message, [], n, e);
	}
	if (("InvalidError" === s.name && l.addMetadata("" + r, "non-error parameter", I(e)), s.cause)) {
		var l,
			f,
			d = S(
				(function e(t) {
					return t.cause ? [t].concat(e(t.cause)) : [t];
				})(s).slice(1),
				function (e) {
					var t = T(e) && b(e) ? y.parse(e) : [],
						n = A(e, !0, "error cause")[0];
					return (
						"InvalidError" === n.name && l.addMetadata("error cause", I(e)),
						M(n.name, n.message, q.__type, t)
					);
				},
			);
		(f = l.errors).push.apply(f, d);
	}
	return l;
});
/** @line 1319 */
(function (cause) {
	var stacktrace2 =
		_$iserror_30(cause) && _$hasStack_29(cause) ? _$errorStackParser_20.parse(cause) : [];
	var _normaliseError2 = normaliseError(cause, true, "error cause"),
		error2 = _normaliseError2[0];
	if (error2.name === "InvalidError") event.addMetadata("error cause", makeSerialisable(cause));
	return createBugsnagError(error2.name, error2.message, Event.__type, stacktrace2);
});
/** @line 1319 */
(function (_) {
	var h = W(_) && G(_) ? Oe.parse(_) : [],
		l = Pe(_, !0, "error cause"),
		p = l[0];
	return (
		p.name === "InvalidError" && f.addMetadata("error cause", ke(_)),
		$e(p.name, p.message, M.__type, h)
	);
});
/** @line 1319 */
(function (e) {
	var t = T(e) && b(e) ? y.parse(e) : [],
		n = A(e, !0, "error cause")[0];
	return (
		"InvalidError" === n.name && l.addMetadata("error cause", I(e)),
		M(n.name, n.message, q.__type, t)
	);
});
/** @line 1336 */
(function (maybeError, tolerateNonErrors, component, logger) {
	var error;
	var internalFrames = 0;
	var createAndLogInputError = function (reason) {
		var verb = component === "error cause" ? "was" : "received";
		if (logger) logger.warn(component + " " + verb + ' a non-error: "' + reason + '"');
		var err = new Error(
			component + " " + verb + ' a non-error. See "' + component + '" tab for more detail.',
		);
		err.name = "InvalidError";
		return err;
	};
	if (!tolerateNonErrors) {
		if (_$iserror_30(maybeError)) {
			error = maybeError;
		} else {
			error = createAndLogInputError(typeof maybeError);
			internalFrames += 2;
		}
	} else {
		switch (typeof maybeError) {
			case "string":
			case "number":
			case "boolean":
				error = new Error(String(maybeError));
				internalFrames += 1;
				break;
			case "function":
				error = createAndLogInputError("function");
				internalFrames += 2;
				break;
			case "object":
				if (maybeError !== null && _$iserror_30(maybeError)) {
					error = maybeError;
				} else if (maybeError !== null && hasNecessaryFields(maybeError)) {
					error = new Error(maybeError.message || maybeError.errorMessage);
					error.name = maybeError.name || maybeError.errorClass;
					internalFrames += 1;
				} else {
					error = createAndLogInputError(maybeError === null ? "null" : "unsupported object");
					internalFrames += 2;
				}
				break;
			default:
				error = createAndLogInputError("nothing");
				internalFrames += 2;
		}
	}
	if (!_$hasStack_29(error)) {
		try {
			throw error;
		} catch (e) {
			if (_$hasStack_29(e)) {
				error = e;
				internalFrames = 1;
			}
		}
	}
	return [error, internalFrames];
});
/** @line 1336 */
(function (e, r, n, t) {
	var a,
		o = 0,
		i = function (u) {
			var s = n === "error cause" ? "was" : "received";
			t && t.warn(n + " " + s + ' a non-error: "' + u + '"');
			var f = new Error(n + " " + s + ' a non-error. See "' + n + '" tab for more detail.');
			return ((f.name = "InvalidError"), f);
		};
	if (!r) W(e) ? (a = e) : ((a = i(typeof e)), (o += 2));
	else
		switch (typeof e) {
			case "string":
			case "number":
			case "boolean":
				((a = new Error(String(e))), (o += 1));
				break;
			case "function":
				((a = i("function")), (o += 2));
				break;
			case "object":
				e !== null && W(e)
					? (a = e)
					: e !== null && Pr(e)
						? ((a = new Error(e.message || e.errorMessage)),
							(a.name = e.name || e.errorClass),
							(o += 1))
						: ((a = i(e === null ? "null" : "unsupported object")), (o += 2));
				break;
			default:
				((a = i("nothing")), (o += 2));
		}
	if (!G(a))
		try {
			throw a;
		} catch (u) {
			G(u) && ((a = u), (o = 1));
		}
	return [a, o];
});
/** @line 1336 */
(function (e, t, n, r) {
	var o,
		a = 0,
		i = function (e) {
			var t = "error cause" === n ? "was" : "received";
			r && r.warn(n + " " + t + ' a non-error: "' + e + '"');
			var o = Error(n + " " + t + ' a non-error. See "' + n + '" tab for more detail.');
			return ((o.name = "InvalidError"), o);
		};
	if (t)
		switch (typeof e) {
			case "string":
			case "number":
			case "boolean":
				((o = Error(String(e))), (a += 1));
				break;
			case "function":
				((o = i("function")), (a += 2));
				break;
			case "object":
				null !== e && T(e)
					? (o = e)
					: null !== e && F(e)
						? (((o = Error(e.message || e.errorMessage)).name = e.name || e.errorClass), (a += 1))
						: ((o = i(null === e ? "null" : "unsupported object")), (a += 2));
				break;
			default:
				((o = i("nothing")), (a += 2));
		}
	else T(e) ? (o = e) : ((o = i(typeof e)), (a += 2));
	if (!b(o))
		try {
			throw o;
		} catch (e) {
			b(e) && ((o = e), (a = 1));
		}
	return [o, a];
});
/** @line 1339 */
(function (reason) {
	var verb = component === "error cause" ? "was" : "received";
	if (logger) logger.warn(component + " " + verb + ' a non-error: "' + reason + '"');
	var err = new Error(
		component + " " + verb + ' a non-error. See "' + component + '" tab for more detail.',
	);
	err.name = "InvalidError";
	return err;
});
/** @line 1339 */
(function (u) {
	var s = n === "error cause" ? "was" : "received";
	t && t.warn(n + " " + s + ' a non-error: "' + u + '"');
	var f = new Error(n + " " + s + ' a non-error. See "' + n + '" tab for more detail.');
	return ((f.name = "InvalidError"), f);
});
/** @line 1339 */
(function (e) {
	var t = "error cause" === n ? "was" : "received";
	r && r.warn(n + " " + t + ' a non-error: "' + e + '"');
	var o = Error(n + " " + t + ' a non-error. See "' + n + '" tab for more detail.');
	return ((o.name = "InvalidError"), o);
});
/** @line 1410 */
(function (error) {
	return (
		(typeof error.name === "string" || typeof error.errorClass === "string") &&
		(typeof error.message === "string" || typeof error.errorMessage === "string")
	);
});
/** @line 1410 */
(function (e) {
	return (
		(typeof e.name == "string" || typeof e.errorClass == "string") &&
		(typeof e.message == "string" || typeof e.errorMessage == "string")
	);
});
/** @line 1410 */
(function (e) {
	return (
		("string" == typeof e.name || "string" == typeof e.errorClass) &&
		("string" == typeof e.message || "string" == typeof e.errorMessage)
	);
});
/** @line 1416 */
(function Breadcrumb2(message, metadata, type, timestamp) {
	if (timestamp === void 0) {
		timestamp = /* @__PURE__ */ new Date();
	}
	this.type = type;
	this.message = message;
	this.metadata = metadata;
	this.timestamp = timestamp;
});
/** @line 1416 */
(function e(n, t, a, o) {
	(o === void 0 && (o = new Date()),
		(this.type = a),
		(this.message = n),
		(this.metadata = t),
		(this.timestamp = o));
});
/** @line 1416 */
(function e(e, t, n, r) {
	(void 0 === r && (r = new Date()),
		(this.type = n),
		(this.message = e),
		(this.metadata = t),
		(this.timestamp = r));
});
/** @line 1490 */
(function qr(e) {
	var r = 4,
		n = 36,
		t = Math.pow(n, r),
		a = 0;
	function o() {
		return ie(((Math.random() * t) << 0).toString(n), r);
	}
	function i() {
		return ((a = a < t ? a : 0), a++, a - 1);
	}
	function u() {
		var s = "c",
			f = new Date().getTime().toString(n),
			c = ie(i().toString(n), r),
			d = e(),
			g = o() + o();
		return s + f + c + d + g;
	}
	return ((u.fingerprint = e), (u.isCuid = Hr), u);
});
/** @line 1551 */
(function Session2() {
	this.id = _$cuid_1();
	this.startedAt = /* @__PURE__ */ new Date();
	this._handled = 0;
	this._unhandled = 0;
	this._user = {};
	this.app = {};
	this.device = {};
});
/** @line 1551 */
(function e() {
	((this.id = oe()),
		(this.startedAt = new Date()),
		(this._handled = 0),
		(this._unhandled = 0),
		(this._user = {}),
		(this.app = {}),
		(this.device = {}));
});
/** @line 1599 */
(function (arr, fn, cb) {
	var index = 0;
	var next = function () {
		if (index >= arr.length) return cb(null, true);
		fn(arr[index], function (err, result) {
			if (err) return cb(err);
			if (result === false) return cb(null, false);
			index++;
			next();
		});
	};
	next();
});
/** @line 1599 */
(function (e, r, n) {
	var t = 0,
		a = function () {
			if (t >= e.length) return n(null, !0);
			r(e[t], function (o, i) {
				if (o) return n(o);
				if (i === !1) return n(null, !1);
				(t++, a());
			});
		};
	a();
});
/** @line 1599 */
(function (e, t, n) {
	var r = 0,
		o = function () {
			if (r >= e.length) return n(null, !0);
			t(e[r], function (e, t) {
				return e ? n(e) : !1 === t ? n(null, !1) : void (r++, o());
			});
		};
	o();
});
/** @line 1601 */
(function () {
	if (index >= arr.length) return cb(null, true);
	fn(arr[index], function (err, result) {
		if (err) return cb(err);
		if (result === false) return cb(null, false);
		index++;
		next();
	});
});
/** @line 1601 */
(function () {
	if (t >= e.length) return n(null, !0);
	r(e[t], function (o, i) {
		if (o) return n(o);
		if (i === !1) return n(null, !1);
		(t++, a());
	});
});
/** @line 1601 */
(function () {
	if (r >= e.length) return n(null, !0);
	t(e[r], function (e, t) {
		return e ? n(e) : !1 === t ? n(null, !1) : void (r++, o());
	});
});
/** @line 1603 */
(function (o, i) {
	if (o) return n(o);
	if (i === !1) return n(null, !1);
	(t++, a());
});
/** @line 1614 */
(function (callbacks, event, onCallbackError, cb) {
	var runMaybeAsyncCallback = function (fn, cb2) {
		if (typeof fn !== "function") return cb2(null);
		try {
			if (fn.length !== 2) {
				var ret = fn(event);
				if (ret && typeof ret.then === "function") {
					return ret.then(
						// resolve
						function (val) {
							return setTimeout(function () {
								return cb2(null, val);
							});
						},
						// reject
						function (err) {
							setTimeout(function () {
								onCallbackError(err);
								return cb2(null, true);
							});
						},
					);
				}
				return cb2(null, ret);
			}
			fn(event, function (err, result) {
				if (err) {
					onCallbackError(err);
					return cb2(null);
				}
				cb2(null, result);
			});
		} catch (e) {
			onCallbackError(e);
			cb2(null);
		}
	};
	_$asyncEvery_17(callbacks, runMaybeAsyncCallback, cb);
});
/** @line 1614 */
(function (e, r, n, t) {
	var a = function (o, i) {
		if (typeof o != "function") return i(null);
		try {
			if (o.length !== 2) {
				var u = o(r);
				return u && typeof u.then == "function"
					? u.then(
							function (s) {
								return setTimeout(function () {
									return i(null, s);
								});
							},
							function (s) {
								setTimeout(function () {
									return (n(s), i(null, !0));
								});
							},
						)
					: i(null, u);
			}
			o(r, function (s, f) {
				if (s) return (n(s), i(null));
				i(null, f);
			});
		} catch (s) {
			(n(s), i(null));
		}
	};
	Xr(e, a, t);
});
/** @line 1614 */
(function (e, t, n, r) {
	z(
		e,
		function (e, r) {
			if ("function" != typeof e) return r(null);
			try {
				if (2 !== e.length) {
					var o = e(t);
					if (o && "function" == typeof o.then)
						return o.then(
							function (e) {
								return setTimeout(function () {
									return r(null, e);
								});
							},
							function (e) {
								setTimeout(function () {
									return (n(e), r(null, !0));
								});
							},
						);
					return r(null, o);
				}
				e(t, function (e, t) {
					if (e) return (n(e), r(null));
					r(null, t);
				});
			} catch (e) {
				(n(e), r(null));
			}
		},
		r,
	);
});
/** @line 1620 */
(function (fn, cb2) {
	if (typeof fn !== "function") return cb2(null);
	try {
		if (fn.length !== 2) {
			var ret = fn(event);
			if (ret && typeof ret.then === "function") {
				return ret.then(
					// resolve
					function (val) {
						return setTimeout(function () {
							return cb2(null, val);
						});
					},
					// reject
					function (err) {
						setTimeout(function () {
							onCallbackError(err);
							return cb2(null, true);
						});
					},
				);
			}
			return cb2(null, ret);
		}
		fn(event, function (err, result) {
			if (err) {
				onCallbackError(err);
				return cb2(null);
			}
			cb2(null, result);
		});
	} catch (e) {
		onCallbackError(e);
		cb2(null);
	}
});
/** @line 1620 */
(function (o, i) {
	if (typeof o != "function") return i(null);
	try {
		if (o.length !== 2) {
			var u = o(r);
			return u && typeof u.then == "function"
				? u.then(
						function (s) {
							return setTimeout(function () {
								return i(null, s);
							});
						},
						function (s) {
							setTimeout(function () {
								return (n(s), i(null, !0));
							});
						},
					)
				: i(null, u);
		}
		o(r, function (s, f) {
			if (s) return (n(s), i(null));
			i(null, f);
		});
	} catch (s) {
		(n(s), i(null));
	}
});
/** @line 1620 */
(function (e, r) {
	if ("function" != typeof e) return r(null);
	try {
		if (2 !== e.length) {
			var o = e(t);
			if (o && "function" == typeof o.then)
				return o.then(
					function (e) {
						return setTimeout(function () {
							return r(null, e);
						});
					},
					function (e) {
						setTimeout(function () {
							return (n(e), r(null, !0));
						});
					},
				);
			return r(null, o);
		}
		e(t, function (e, t) {
			if (e) return (n(e), r(null));
			r(null, t);
		});
	} catch (e) {
		(n(e), r(null));
	}
});
/** @line 1661 */
(function (callbacks, callbackArg, callbackType, logger) {
	var ignore = false;
	var cbs = callbacks.slice();
	while (!ignore) {
		if (!cbs.length) break;
		try {
			ignore = cbs.pop()(callbackArg) === false;
		} catch (e) {
			logger.error("Error occurred in " + callbackType + " callback, continuing anyway\u2026");
			logger.error(e);
		}
	}
	return ignore;
});
/** @line 1661 */
(function (e, r, n, t) {
	for (var a = !1, o = e.slice(); !a && o.length;)
		try {
			a = o.pop()(r) === !1;
		} catch (i) {
			(t.error("Error occurred in " + n + " callback, continuing anyway\u2026"), t.error(i));
		}
	return a;
});
/** @line 1661 */
(function (e, t, n, r) {
	for (var o = !1, a = e.slice(); !o && a.length;)
		try {
			o = !1 === a.pop()(t);
		} catch (e) {
			(r.error("Error occurred in " + n + " callback, continuing anyway…"), r.error(e));
		}
	return o;
});
/** @line 1698 */
(function Client2(configuration, schema2, internalPlugins, notifier) {
	var _this = this;
	if (schema2 === void 0) {
		schema2 = _$config_15.schema;
	}
	if (internalPlugins === void 0) {
		internalPlugins = [];
	}
	this._notifier = notifier;
	this._config = {};
	this._schema = schema2;
	this._delivery = {
		sendSession: noop,
		sendEvent: noop,
	};
	this._logger = {
		debug: noop,
		info: noop,
		warn: noop,
		error: noop,
	};
	this._plugins = {};
	this._breadcrumbs = [];
	this._session = null;
	this._metadata = {};
	this._featuresIndex = {};
	this._features = [];
	this._context = void 0;
	this._user = {};
	this._groupingDiscriminator = void 0;
	this._cbs = {
		e: [],
		s: [],
		sp: [],
		b: [],
	};
	this.Client = Client2;
	this.Event = _$Event_16;
	this.Breadcrumb = _$Breadcrumb_13;
	this.Session = _$Session_37;
	this._config = this._configure(configuration, internalPlugins);
	_$map_26(internalPlugins.concat(this._config.plugins), function (pl) {
		if (pl) _this._loadPlugin(pl);
	});
	this._depth = 1;
	var self2 = this;
	var notify = this.notify;
	this.notify = function () {
		return notify.apply(self2, arguments);
	};
});
/** @line 1698 */
(function e(n, t, a, o) {
	var i = this;
	(t === void 0 && (t = K.schema),
		a === void 0 && (a = []),
		(this._notifier = o),
		(this._config = {}),
		(this._schema = t),
		(this._delivery = { sendSession: B, sendEvent: B }),
		(this._logger = { debug: B, info: B, warn: B, error: B }),
		(this._plugins = {}),
		(this._breadcrumbs = []),
		(this._session = null),
		(this._metadata = {}),
		(this._featuresIndex = {}),
		(this._features = []),
		(this._context = void 0),
		(this._user = {}),
		(this._groupingDiscriminator = void 0),
		(this._cbs = { e: [], s: [], sp: [], b: [] }),
		(this.Client = e),
		(this.Event = ne),
		(this.Breadcrumb = ae),
		(this.Session = se),
		(this._config = this._configure(n, a)),
		R(a.concat(this._config.plugins), function (f) {
			f && i._loadPlugin(f);
		}),
		(this._depth = 1));
	var u = this,
		s = this.notify;
	this.notify = function () {
		return s.apply(u, arguments);
	};
});
/** @line 1698 */
(function e(t, n, r, o) {
	var a = this;
	(void 0 === n && (n = h.schema),
		void 0 === r && (r = []),
		(this._notifier = o),
		(this._config = {}),
		(this._schema = n),
		(this._delivery = { sendSession: Z, sendEvent: Z }),
		(this._logger = { debug: Z, info: Z, warn: Z, error: Z }),
		(this._plugins = {}),
		(this._breadcrumbs = []),
		(this._session = null),
		(this._metadata = {}),
		(this._featuresIndex = {}),
		(this._features = []),
		(this._context = void 0),
		(this._user = {}),
		(this._groupingDiscriminator = void 0),
		(this._cbs = { e: [], s: [], sp: [], b: [] }),
		(this.Client = e),
		(this.Event = q),
		(this.Breadcrumb = H),
		(this.Session = G),
		(this._config = this._configure(t, r)),
		S(r.concat(this._config.plugins), function (e) {
			e && a._loadPlugin(e);
		}),
		(this._depth = 1));
	var i = this,
		s = this.notify;
	this.notify = function () {
		return s.apply(i, arguments);
	};
});
/** @line 1812 */
(function _configure(opts, internalPlugins) {
	var schema2 = _$reduce_27(
		internalPlugins,
		function (schema3, plugin) {
			if (plugin && plugin.configSchema) return _$assign_21({}, schema3, plugin.configSchema);
			return schema3;
		},
		this._schema,
	);
	if (!opts.endpoints) {
		opts.sendPayloadChecksums = "sendPayloadChecksums" in opts ? opts.sendPayloadChecksums : true;
	}
	var _reduce = _$reduce_27(
			_$keys_25(schema2),
			function (accum, key) {
				var defaultValue = schema2[key].defaultValue(opts[key]);
				if (opts[key] !== void 0) {
					var valid = schema2[key].validate(opts[key]);
					if (!valid) {
						accum.errors[key] = schema2[key].message;
						accum.config[key] = defaultValue;
					} else {
						if (schema2[key].allowPartialObject) {
							accum.config[key] = _$assign_21(defaultValue, opts[key]);
						} else {
							accum.config[key] = opts[key];
						}
					}
				} else {
					accum.config[key] = defaultValue;
				}
				return accum;
			},
			{
				errors: {},
				config: {},
			},
		),
		errors = _reduce.errors,
		config = _reduce.config;
	if (schema2.apiKey) {
		if (!config.apiKey) throw new Error("No Bugsnag API Key set");
		if (!/^[0-9a-f]{32}$/i.test(config.apiKey))
			errors.apiKey = "should be a string of 32 hexadecimal characters";
		if (
			opts.endpoints === void 0 &&
			config.apiKey.indexOf(SECONDARY_ENDPOINT_API_KEY_PREFIX) === 0
		) {
			config.endpoints = {
				notify: SECONDARY_NOTIFY_ENDPOINT,
				sessions: SECONDARY_SESSIONS_ENDPOINT,
			};
		}
	}
	this._metadata = _$assign_21({}, config.metadata);
	__merge_14(this._features, config.featureFlags, this._featuresIndex);
	this._user = _$assign_21({}, config.user);
	this._context = config.context;
	if (config.logger) this._logger = config.logger;
	if (config.onError) this._cbs.e = this._cbs.e.concat(config.onError);
	if (config.onBreadcrumb) this._cbs.b = this._cbs.b.concat(config.onBreadcrumb);
	if (config.onSession) this._cbs.s = this._cbs.s.concat(config.onSession);
	if (_$keys_25(errors).length) {
		this._logger.warn(generateConfigErrorMessage(errors, opts));
	}
	return config;
});
/** @line 1812 */
(function (t, a) {
	var o = x(
		a,
		function (f, c) {
			return c && c.configSchema ? E({}, f, c.configSchema) : f;
		},
		this._schema,
	);
	t.endpoints ||
		(t.sendPayloadChecksums = "sendPayloadChecksums" in t ? t.sendPayloadChecksums : !0);
	var i = x(
			k(o),
			function (f, c) {
				var d = o[c].defaultValue(t[c]);
				if (t[c] !== void 0) {
					var g = o[c].validate(t[c]);
					g
						? o[c].allowPartialObject
							? (f.config[c] = E(d, t[c]))
							: (f.config[c] = t[c])
						: ((f.errors[c] = o[c].message), (f.config[c] = d));
				} else f.config[c] = d;
				return f;
			},
			{ errors: {}, config: {} },
		),
		u = i.errors,
		s = i.config;
	if (o.apiKey) {
		if (!s.apiKey) throw new Error("No Bugsnag API Key set");
		(/^[0-9a-f]{32}$/i.test(s.apiKey) ||
			(u.apiKey = "should be a string of 32 hexadecimal characters"),
			t.endpoints === void 0 &&
				s.apiKey.indexOf(Wr) === 0 &&
				(s.endpoints = { notify: Yr, sessions: Qr }));
	}
	return (
		(this._metadata = E({}, s.metadata)),
		ue(this._features, s.featureFlags, this._featuresIndex),
		(this._user = E({}, s.user)),
		(this._context = s.context),
		s.logger && (this._logger = s.logger),
		s.onError && (this._cbs.e = this._cbs.e.concat(s.onError)),
		s.onBreadcrumb && (this._cbs.b = this._cbs.b.concat(s.onBreadcrumb)),
		s.onSession && (this._cbs.s = this._cbs.s.concat(s.onSession)),
		k(u).length && this._logger.warn(et(u, t)),
		s
	);
});
/** @line 1812 */
(function (e, t) {
	var n = r(
		t,
		function (e, t) {
			return t && t.configSchema ? m({}, e, t.configSchema) : e;
		},
		this._schema,
	);
	e.endpoints ||
		(e.sendPayloadChecksums = !("sendPayloadChecksums" in e) || e.sendPayloadChecksums);
	var o = r(
			s(n),
			function (t, r) {
				var o = n[r].defaultValue(e[r]);
				return (
					void 0 !== e[r]
						? n[r].validate(e[r])
							? n[r].allowPartialObject
								? (t.config[r] = m(o, e[r]))
								: (t.config[r] = e[r])
							: ((t.errors[r] = n[r].message), (t.config[r] = o))
						: (t.config[r] = o),
					t
				);
			},
			{ errors: {}, config: {} },
		),
		a = o.errors,
		i = o.config;
	if (n.apiKey) {
		if (!i.apiKey) throw Error("No Bugsnag API Key set");
		(/^[0-9a-f]{32}$/i.test(i.apiKey) ||
			(a.apiKey = "should be a string of 32 hexadecimal characters"),
			void 0 === e.endpoints &&
				0 === i.apiKey.indexOf("00000") &&
				(i.endpoints = {
					notify: "https://notify.bugsnag.smartbear.com",
					sessions: "https://sessions.bugsnag.smartbear.com",
				}));
	}
	return (
		(this._metadata = m({}, i.metadata)),
		R(this._features, i.featureFlags, this._featuresIndex),
		(this._user = m({}, i.user)),
		(this._context = i.context),
		i.logger && (this._logger = i.logger),
		i.onError && (this._cbs.e = this._cbs.e.concat(i.onError)),
		i.onBreadcrumb && (this._cbs.b = this._cbs.b.concat(i.onBreadcrumb)),
		i.onSession && (this._cbs.s = this._cbs.s.concat(i.onSession)),
		s(a).length && this._logger.warn(et(a, e)),
		i
	);
});
/** @line 1824 */
(function (accum, key) {
	var defaultValue = schema2[key].defaultValue(opts[key]);
	if (opts[key] !== void 0) {
		var valid = schema2[key].validate(opts[key]);
		if (!valid) {
			accum.errors[key] = schema2[key].message;
			accum.config[key] = defaultValue;
		} else {
			if (schema2[key].allowPartialObject) {
				accum.config[key] = _$assign_21(defaultValue, opts[key]);
			} else {
				accum.config[key] = opts[key];
			}
		}
	} else {
		accum.config[key] = defaultValue;
	}
	return accum;
});
/** @line 1824 */
(function (f, c) {
	var d = o[c].defaultValue(t[c]);
	if (t[c] !== void 0) {
		var g = o[c].validate(t[c]);
		g
			? o[c].allowPartialObject
				? (f.config[c] = E(d, t[c]))
				: (f.config[c] = t[c])
			: ((f.errors[c] = o[c].message), (f.config[c] = d));
	} else f.config[c] = d;
	return f;
});
/** @line 1824 */
(function (t, r) {
	var o = n[r].defaultValue(e[r]);
	return (
		void 0 !== e[r]
			? n[r].validate(e[r])
				? n[r].allowPartialObject
					? (t.config[r] = m(o, e[r]))
					: (t.config[r] = e[r])
				: ((t.errors[r] = n[r].message), (t.config[r] = o))
			: (t.config[r] = o),
		t
	);
});
/** @line 1903 */
(function startSession() {
	var session = new _$Session_37();
	session.app.releaseStage = this._config.releaseStage;
	session.app.version = this._config.appVersion;
	session.app.type = this._config.appType;
	session._user = _$assign_21({}, this._user);
	var ignore = _$syncCallbackRunner_33(this._cbs.s, session, "onSession", this._logger);
	if (ignore) {
		this._logger.debug("Session not started due to onSession callback");
		return this;
	}
	return this._sessionDelegate.startSession(this, session);
});
/** @line 1903 */
(function () {
	var t = new se();
	((t.app.releaseStage = this._config.releaseStage),
		(t.app.version = this._config.appVersion),
		(t.app.type = this._config.appType),
		(t._user = E({}, this._user)));
	var a = Be(this._cbs.s, t, "onSession", this._logger);
	return a
		? (this._logger.debug("Session not started due to onSession callback"), this)
		: this._sessionDelegate.startSession(this, t);
});
/** @line 1903 */
(function () {
	var e = new G();
	return ((e.app.releaseStage = this._config.releaseStage),
	(e.app.version = this._config.appVersion),
	(e.app.type = this._config.appType),
	(e._user = m({}, this._user)),
	Y(this._cbs.s, e, "onSession", this._logger))
		? (this._logger.debug("Session not started due to onSession callback"), this)
		: this._sessionDelegate.startSession(this, e);
});
/** @line 1957 */
(function leaveBreadcrumb(message, metadata, type) {
	message = typeof message === "string" ? message : "";
	type = typeof type === "string" && _$includes_23(_$breadcrumbTypes_18, type) ? type : "manual";
	metadata = typeof metadata === "object" && metadata !== null ? metadata : {};
	if (!message) return;
	var crumb = new _$Breadcrumb_13(message, metadata, type);
	var ignore = _$syncCallbackRunner_33(this._cbs.b, crumb, "onBreadcrumb", this._logger);
	if (ignore) {
		this._logger.debug("Breadcrumb not attached due to onBreadcrumb callback");
		return;
	}
	this._breadcrumbs.push(crumb);
	if (this._breadcrumbs.length > this._config.maxBreadcrumbs) {
		this._breadcrumbs = this._breadcrumbs.slice(
			this._breadcrumbs.length - this._config.maxBreadcrumbs,
		);
	}
});
/** @line 1957 */
(function (t, a, o) {
	if (
		((t = typeof t == "string" ? t : ""),
		(o = typeof o == "string" && P(U, o) ? o : "manual"),
		(a = typeof a == "object" && a !== null ? a : {}),
		!!t)
	) {
		var i = new ae(t, a, o),
			u = Be(this._cbs.b, i, "onBreadcrumb", this._logger);
		if (u) {
			this._logger.debug("Breadcrumb not attached due to onBreadcrumb callback");
			return;
		}
		(this._breadcrumbs.push(i),
			this._breadcrumbs.length > this._config.maxBreadcrumbs &&
				(this._breadcrumbs = this._breadcrumbs.slice(
					this._breadcrumbs.length - this._config.maxBreadcrumbs,
				)));
	}
});
/** @line 1957 */
(function (e, t, n) {
	if (
		((e = "string" == typeof e ? e : ""),
		(n = "string" == typeof n && c(g, n) ? n : "manual"),
		(t = "object" == typeof t && null !== t ? t : {}),
		e)
	) {
		var r = new H(e, t, n);
		if (Y(this._cbs.b, r, "onBreadcrumb", this._logger))
			return void this._logger.debug("Breadcrumb not attached due to onBreadcrumb callback");
		(this._breadcrumbs.push(r),
			this._breadcrumbs.length > this._config.maxBreadcrumbs &&
				(this._breadcrumbs = this._breadcrumbs.slice(
					this._breadcrumbs.length - this._config.maxBreadcrumbs,
				)));
	}
});
/** @line 1984 */
(function notify(maybeError, onError, postReportCallback) {
	if (postReportCallback === void 0) {
		postReportCallback = noop;
	}
	var event = _$Event_16.create(
		maybeError,
		true,
		void 0,
		"notify()",
		this._depth + 1,
		this._logger,
	);
	this._notify(event, onError, postReportCallback);
});
/** @line 1984 */
(function (t, a, o) {
	o === void 0 && (o = B);
	var i = ne.create(t, !0, void 0, "notify()", this._depth + 1, this._logger);
	this._notify(i, a, o);
});
/** @line 1984 */
(function (e, t, n) {
	void 0 === n && (n = Z);
	var r = q.create(e, !0, void 0, "notify()", this._depth + 1, this._logger);
	this._notify(r, t, n);
});
/** @line 1991 */
(function _notify(event, onError, postReportCallback) {
	var _this2 = this;
	if (postReportCallback === void 0) {
		postReportCallback = noop;
	}
	event.app = _$assign_21({}, event.app, {
		releaseStage: this._config.releaseStage,
		version: this._config.appVersion,
		type: this._config.appType,
	});
	event.context = event.context || this._context;
	event._metadata = _$assign_21({}, event._metadata, this._metadata);
	event._user = _$assign_21({}, event._user, this._user);
	event.breadcrumbs = this._breadcrumbs.slice();
	event.setGroupingDiscriminator(this._groupingDiscriminator);
	__merge_14(event._features, this._features, event._featuresIndex);
	if (
		this._config.enabledReleaseStages !== null &&
		!_$includes_23(this._config.enabledReleaseStages, this._config.releaseStage)
	) {
		this._logger.warn("Event not sent due to releaseStage/enabledReleaseStages configuration");
		return postReportCallback(null, event);
	}
	var originalSeverity = event.severity;
	var onCallbackError = function (err) {
		_this2._logger.error("Error occurred in onError callback, continuing anyway\u2026");
		_this2._logger.error(err);
	};
	var callbacks = [].concat(this._cbs.e).concat(onError);
	_$callbackRunner_19(callbacks, event, onCallbackError, function (err, shouldSend) {
		if (err) onCallbackError(err);
		if (!shouldSend) {
			_this2._logger.debug("Event not sent due to onError callback");
			return postReportCallback(null, event);
		}
		if (_this2._isBreadcrumbTypeEnabled("error")) {
			Client2.prototype.leaveBreadcrumb.call(
				_this2,
				event.errors[0].errorClass,
				{
					errorClass: event.errors[0].errorClass,
					errorMessage: event.errors[0].errorMessage,
					severity: event.severity,
				},
				"error",
			);
		}
		if (originalSeverity !== event.severity) {
			event._handledState.severityReason = {
				type: "userCallbackSetSeverity",
			};
		}
		if (event.unhandled !== event._handledState.unhandled) {
			event._handledState.severityReason.unhandledOverridden = true;
			event._handledState.unhandled = event.unhandled;
		}
		if (_this2._session) {
			_this2._session._track(event);
			event._session = _this2._session;
		}
		_this2._delivery.sendEvent(
			{
				apiKey: event.apiKey || _this2._config.apiKey,
				notifier: _this2._notifier,
				events: [event],
			},
			function (err2) {
				return postReportCallback(err2, event);
			},
		);
	});
});
/** @line 1991 */
(function (t, a, o) {
	var i = this;
	if (
		(o === void 0 && (o = B),
		(t.app = E({}, t.app, {
			releaseStage: this._config.releaseStage,
			version: this._config.appVersion,
			type: this._config.appType,
		})),
		(t.context = t.context || this._context),
		(t._metadata = E({}, t._metadata, this._metadata)),
		(t._user = E({}, t._user, this._user)),
		(t.breadcrumbs = this._breadcrumbs.slice()),
		t.setGroupingDiscriminator(this._groupingDiscriminator),
		ue(t._features, this._features, t._featuresIndex),
		this._config.enabledReleaseStages !== null &&
			!P(this._config.enabledReleaseStages, this._config.releaseStage))
	)
		return (
			this._logger.warn("Event not sent due to releaseStage/enabledReleaseStages configuration"),
			o(null, t)
		);
	var u = t.severity,
		s = function (c) {
			(i._logger.error("Error occurred in onError callback, continuing anyway\u2026"),
				i._logger.error(c));
		},
		f = [].concat(this._cbs.e).concat(a);
	Gr(f, t, s, function (c, d) {
		if ((c && s(c), !d))
			return (i._logger.debug("Event not sent due to onError callback"), o(null, t));
		(i._isBreadcrumbTypeEnabled("error") &&
			e.prototype.leaveBreadcrumb.call(
				i,
				t.errors[0].errorClass,
				{
					errorClass: t.errors[0].errorClass,
					errorMessage: t.errors[0].errorMessage,
					severity: t.severity,
				},
				"error",
			),
			u !== t.severity && (t._handledState.severityReason = { type: "userCallbackSetSeverity" }),
			t.unhandled !== t._handledState.unhandled &&
				((t._handledState.severityReason.unhandledOverridden = !0),
				(t._handledState.unhandled = t.unhandled)),
			i._session && (i._session._track(t), (t._session = i._session)),
			i._delivery.sendEvent(
				{ apiKey: t.apiKey || i._config.apiKey, notifier: i._notifier, events: [t] },
				function (g) {
					return o(g, t);
				},
			));
	});
});
/** @line 1991 */
(function (t, n, r) {
	var o = this;
	if (
		(void 0 === r && (r = Z),
		(t.app = m({}, t.app, {
			releaseStage: this._config.releaseStage,
			version: this._config.appVersion,
			type: this._config.appType,
		})),
		(t.context = t.context || this._context),
		(t._metadata = m({}, t._metadata, this._metadata)),
		(t._user = m({}, t._user, this._user)),
		(t.breadcrumbs = this._breadcrumbs.slice()),
		t.setGroupingDiscriminator(this._groupingDiscriminator),
		R(t._features, this._features, t._featuresIndex),
		null !== this._config.enabledReleaseStages &&
			!c(this._config.enabledReleaseStages, this._config.releaseStage))
	)
		return (
			this._logger.warn("Event not sent due to releaseStage/enabledReleaseStages configuration"),
			r(null, t)
		);
	var a = t.severity,
		i = function (e) {
			(o._logger.error("Error occurred in onError callback, continuing anyway…"),
				o._logger.error(e));
		};
	Q([].concat(this._cbs.e).concat(n), t, i, function (n, s) {
		if ((n && i(n), !s))
			return (o._logger.debug("Event not sent due to onError callback"), r(null, t));
		(o._isBreadcrumbTypeEnabled("error") &&
			e.prototype.leaveBreadcrumb.call(
				o,
				t.errors[0].errorClass,
				{
					errorClass: t.errors[0].errorClass,
					errorMessage: t.errors[0].errorMessage,
					severity: t.severity,
				},
				"error",
			),
			a !== t.severity && (t._handledState.severityReason = { type: "userCallbackSetSeverity" }),
			t.unhandled !== t._handledState.unhandled &&
				((t._handledState.severityReason.unhandledOverridden = !0),
				(t._handledState.unhandled = t.unhandled)),
			o._session && (o._session._track(t), (t._session = o._session)),
			o._delivery.sendEvent(
				{ apiKey: t.apiKey || o._config.apiKey, notifier: o._notifier, events: [t] },
				function (e) {
					return r(e, t);
				},
			));
	});
});
/** @line 2020 */
(function (err, shouldSend) {
	if (err) onCallbackError(err);
	if (!shouldSend) {
		_this2._logger.debug("Event not sent due to onError callback");
		return postReportCallback(null, event);
	}
	if (_this2._isBreadcrumbTypeEnabled("error")) {
		Client2.prototype.leaveBreadcrumb.call(
			_this2,
			event.errors[0].errorClass,
			{
				errorClass: event.errors[0].errorClass,
				errorMessage: event.errors[0].errorMessage,
				severity: event.severity,
			},
			"error",
		);
	}
	if (originalSeverity !== event.severity) {
		event._handledState.severityReason = {
			type: "userCallbackSetSeverity",
		};
	}
	if (event.unhandled !== event._handledState.unhandled) {
		event._handledState.severityReason.unhandledOverridden = true;
		event._handledState.unhandled = event.unhandled;
	}
	if (_this2._session) {
		_this2._session._track(event);
		event._session = _this2._session;
	}
	_this2._delivery.sendEvent(
		{
			apiKey: event.apiKey || _this2._config.apiKey,
			notifier: _this2._notifier,
			events: [event],
		},
		function (err2) {
			return postReportCallback(err2, event);
		},
	);
});
/** @line 2020 */
(function (c, d) {
	if ((c && s(c), !d))
		return (i._logger.debug("Event not sent due to onError callback"), o(null, t));
	(i._isBreadcrumbTypeEnabled("error") &&
		e.prototype.leaveBreadcrumb.call(
			i,
			t.errors[0].errorClass,
			{
				errorClass: t.errors[0].errorClass,
				errorMessage: t.errors[0].errorMessage,
				severity: t.severity,
			},
			"error",
		),
		u !== t.severity && (t._handledState.severityReason = { type: "userCallbackSetSeverity" }),
		t.unhandled !== t._handledState.unhandled &&
			((t._handledState.severityReason.unhandledOverridden = !0),
			(t._handledState.unhandled = t.unhandled)),
		i._session && (i._session._track(t), (t._session = i._session)),
		i._delivery.sendEvent(
			{ apiKey: t.apiKey || i._config.apiKey, notifier: i._notifier, events: [t] },
			function (g) {
				return o(g, t);
			},
		));
});
/** @line 2058 */
(function (errors, rawInput) {
	var er = new Error(
		"Invalid configuration\n" +
			_$map_26(_$keys_25(errors), function (key) {
				return "  - " + key + " " + errors[key] + ", got " + stringify(rawInput[key]);
			}).join("\n\n"),
	);
	return er;
});
/** @line 2058 */
(function (e, r) {
	var n = new Error(
		`Invalid configuration
` +
			R(k(e), function (t) {
				return "  - " + t + " " + e[t] + ", got " + rt(r[t]);
			}).join(`

`),
	);
	return n;
});
/** @line 2058 */
(function (e, t) {
	return Error(
		"Invalid configuration\n" +
			S(s(e), function (n) {
				return "  - " + n + " " + e[n] + ", got " + en(t[n]);
			}).join("\n\n"),
	);
});
/** @line 2101 */
(function () {
	var logger = {};
	var consoleLog = console.log;
	_$map_26(["debug", "info", "warn", "error"], function (method) {
		var consoleMethod = console[method];
		logger[method] =
			typeof consoleMethod === "function"
				? consoleMethod.bind(console, "[bugsnag]")
				: consoleLog.bind(console, "[bugsnag]");
	});
	return logger;
});
/** @line 2101 */
(function () {
	var e = {},
		r = console.log;
	return (
		R(["debug", "info", "warn", "error"], function (n) {
			var t = console[n];
			e[n] = typeof t == "function" ? t.bind(console, "[bugsnag]") : r.bind(console, "[bugsnag]");
		}),
		e
	);
});
/** @line 2101 */
(function () {
	var e = {},
		t = console.log;
	return (
		S(["debug", "info", "warn", "error"], function (n) {
			var r = console[n];
			e[n] = "function" == typeof r ? r.bind(console, "[bugsnag]") : t.bind(console, "[bugsnag]");
		}),
		e
	);
});
/** @line 2104 */
(function (method) {
	var consoleMethod = console[method];
	logger[method] =
		typeof consoleMethod === "function"
			? consoleMethod.bind(console, "[bugsnag]")
			: consoleLog.bind(console, "[bugsnag]");
});
/** @line 2104 */
(function (n) {
	var t = console[n];
	e[n] = typeof t == "function" ? t.bind(console, "[bugsnag]") : r.bind(console, "[bugsnag]");
});
/** @line 2104 */
(function (n) {
	var r = console[n];
	e[n] = "function" == typeof r ? r.bind(console, "[bugsnag]") : t.bind(console, "[bugsnag]");
});
/** @line 2115 */
(function (win, component) {
	if (win === void 0) {
		win = window;
	}
	if (component === void 0) {
		component = "window onerror";
	}
	return {
		load: function (client) {
			if (!client._config.autoDetectErrors) return;
			if (!client._config.enabledErrorTypes.unhandledExceptions) return;
			function onerror(messageOrEvent, url2, lineNo, charNo, error) {
				if (lineNo === 0 && /Script error\.?/.test(messageOrEvent)) {
					client._logger.warn(
						"Ignoring cross-domain or eval script error. See docs: https://tinyurl.com/yy3rn63z",
					);
				} else {
					var handledState = {
						severity: "error",
						unhandled: true,
						severityReason: {
							type: "unhandledException",
						},
					};
					var event;
					if (error) {
						event = client.Event.create(error, true, handledState, component, 1);
						decorateStack(event.errors[0].stacktrace, url2, lineNo, charNo);
					} else if (
						// This complex case detects "error" events that are typically synthesised
						// by jquery's trigger method (although can be created in other ways). In
						// order to detect this:
						// - the first argument (message) must exist and be an object (most likely it's a jQuery event)
						// - the second argument (url) must either not exist or be something other than a string (if it
						//    exists and is not a string, it'll be the extraParameters argument from jQuery's trigger()
						//    function)
						// - the third, fourth and fifth arguments must not exist (lineNo, charNo and error)
						typeof messageOrEvent === "object" &&
						messageOrEvent !== null &&
						(!url2 || typeof url2 !== "string") &&
						!lineNo &&
						!charNo &&
						!error
					) {
						var name2 = messageOrEvent.type ? "Event: " + messageOrEvent.type : "Error";
						var message = messageOrEvent.message || messageOrEvent.detail || "";
						event = client.Event.create(
							{
								name: name2,
								message,
							},
							true,
							handledState,
							component,
							1,
						);
						event.originalError = messageOrEvent;
						event.addMetadata(component, {
							event: messageOrEvent,
							extraParameters: url2,
						});
					} else {
						event = client.Event.create(messageOrEvent, true, handledState, component, 1);
						decorateStack(event.errors[0].stacktrace, url2, lineNo, charNo);
					}
					client._notify(event);
				}
				try {
					prevOnError.apply(this, arguments);
				} catch (e) {}
			}
			var prevOnError = win.onerror;
			win.onerror = onerror;
		},
	};
});
/** @line 2115 */
(function (e, r) {
	return (
		e === void 0 && (e = window),
		r === void 0 && (r = "window onerror"),
		{
			load: function (n) {
				if (!n._config.autoDetectErrors || !n._config.enabledErrorTypes.unhandledExceptions) return;
				function t(o, i, u, s, f) {
					if (u === 0 && /Script error\.?/.test(o))
						n._logger.warn(
							"Ignoring cross-domain or eval script error. See docs: https://tinyurl.com/yy3rn63z",
						);
					else {
						var c = {
								severity: "error",
								unhandled: !0,
								severityReason: { type: "unhandledException" },
							},
							d;
						if (f) ((d = n.Event.create(f, !0, c, r, 1)), Ce(d.errors[0].stacktrace, i, u, s));
						else if (
							typeof o == "object" &&
							o !== null &&
							(!i || typeof i != "string") &&
							!u &&
							!s &&
							!f
						) {
							var g = o.type ? "Event: " + o.type : "Error",
								v = o.message || o.detail || "";
							((d = n.Event.create({ name: g, message: v }, !0, c, r, 1)),
								(d.originalError = o),
								d.addMetadata(r, { event: o, extraParameters: i }));
						} else ((d = n.Event.create(o, !0, c, r, 1)), Ce(d.errors[0].stacktrace, i, u, s));
						n._notify(d);
					}
					try {
						a.apply(this, arguments);
					} catch {}
				}
				var a = e.onerror;
				e.onerror = t;
			},
		}
	);
});
/** @line 2123 */
(function (client) {
	if (!client._config.autoDetectErrors) return;
	if (!client._config.enabledErrorTypes.unhandledExceptions) return;
	function onerror(messageOrEvent, url2, lineNo, charNo, error) {
		if (lineNo === 0 && /Script error\.?/.test(messageOrEvent)) {
			client._logger.warn(
				"Ignoring cross-domain or eval script error. See docs: https://tinyurl.com/yy3rn63z",
			);
		} else {
			var handledState = {
				severity: "error",
				unhandled: true,
				severityReason: {
					type: "unhandledException",
				},
			};
			var event;
			if (error) {
				event = client.Event.create(error, true, handledState, component, 1);
				decorateStack(event.errors[0].stacktrace, url2, lineNo, charNo);
			} else if (
				// This complex case detects "error" events that are typically synthesised
				// by jquery's trigger method (although can be created in other ways). In
				// order to detect this:
				// - the first argument (message) must exist and be an object (most likely it's a jQuery event)
				// - the second argument (url) must either not exist or be something other than a string (if it
				//    exists and is not a string, it'll be the extraParameters argument from jQuery's trigger()
				//    function)
				// - the third, fourth and fifth arguments must not exist (lineNo, charNo and error)
				typeof messageOrEvent === "object" &&
				messageOrEvent !== null &&
				(!url2 || typeof url2 !== "string") &&
				!lineNo &&
				!charNo &&
				!error
			) {
				var name2 = messageOrEvent.type ? "Event: " + messageOrEvent.type : "Error";
				var message = messageOrEvent.message || messageOrEvent.detail || "";
				event = client.Event.create(
					{
						name: name2,
						message,
					},
					true,
					handledState,
					component,
					1,
				);
				event.originalError = messageOrEvent;
				event.addMetadata(component, {
					event: messageOrEvent,
					extraParameters: url2,
				});
			} else {
				event = client.Event.create(messageOrEvent, true, handledState, component, 1);
				decorateStack(event.errors[0].stacktrace, url2, lineNo, charNo);
			}
			client._notify(event);
		}
		try {
			prevOnError.apply(this, arguments);
		} catch (e) {}
	}
	var prevOnError = win.onerror;
	win.onerror = onerror;
});
/** @line 2123 */
(function (n) {
	if (!n._config.autoDetectErrors || !n._config.enabledErrorTypes.unhandledExceptions) return;
	function t(o, i, u, s, f) {
		if (u === 0 && /Script error\.?/.test(o))
			n._logger.warn(
				"Ignoring cross-domain or eval script error. See docs: https://tinyurl.com/yy3rn63z",
			);
		else {
			var c = { severity: "error", unhandled: !0, severityReason: { type: "unhandledException" } },
				d;
			if (f) ((d = n.Event.create(f, !0, c, r, 1)), Ce(d.errors[0].stacktrace, i, u, s));
			else if (
				typeof o == "object" &&
				o !== null &&
				(!i || typeof i != "string") &&
				!u &&
				!s &&
				!f
			) {
				var g = o.type ? "Event: " + o.type : "Error",
					v = o.message || o.detail || "";
				((d = n.Event.create({ name: g, message: v }, !0, c, r, 1)),
					(d.originalError = o),
					d.addMetadata(r, { event: o, extraParameters: i }));
			} else ((d = n.Event.create(o, !0, c, r, 1)), Ce(d.errors[0].stacktrace, i, u, s));
			n._notify(d);
		}
		try {
			a.apply(this, arguments);
		} catch {}
	}
	var a = e.onerror;
	e.onerror = t;
});
/** @line 2123 */
(function (e) {
	if (e._config.autoDetectErrors && e._config.enabledErrorTypes.unhandledExceptions) {
		var t = u.onerror;
		u.onerror = function (n, r, o, a, i) {
			if (0 === o && /Script error\.?/.test(n))
				e._logger.warn(
					"Ignoring cross-domain or eval script error. See docs: https://tinyurl.com/yy3rn63z",
				);
			else {
				var s,
					u = { severity: "error", unhandled: !0, severityReason: { type: "unhandledException" } };
				if (i) es((s = e.Event.create(i, !0, u, c, 1)).errors[0].stacktrace, r, o, a);
				else if ("object" != typeof n || null === n || (r && "string" == typeof r) || o || a || i)
					es((s = e.Event.create(n, !0, u, c, 1)).errors[0].stacktrace, r, o, a);
				else {
					var l = n.type ? "Event: " + n.type : "Error",
						f = n.message || n.detail || "";
					(((s = e.Event.create({ name: l, message: f }, !0, u, c, 1)).originalError = n),
						s.addMetadata(c, { event: n, extraParameters: r }));
				}
				e._notify(s);
			}
			try {
				t.apply(this, arguments);
			} catch (e) {}
		};
	}
});
/** @line 2126 */
(function onerror(messageOrEvent, url2, lineNo, charNo, error) {
	if (lineNo === 0 && /Script error\.?/.test(messageOrEvent)) {
		client._logger.warn(
			"Ignoring cross-domain or eval script error. See docs: https://tinyurl.com/yy3rn63z",
		);
	} else {
		var handledState = {
			severity: "error",
			unhandled: true,
			severityReason: {
				type: "unhandledException",
			},
		};
		var event;
		if (error) {
			event = client.Event.create(error, true, handledState, component, 1);
			decorateStack(event.errors[0].stacktrace, url2, lineNo, charNo);
		} else if (
			// This complex case detects "error" events that are typically synthesised
			// by jquery's trigger method (although can be created in other ways). In
			// order to detect this:
			// - the first argument (message) must exist and be an object (most likely it's a jQuery event)
			// - the second argument (url) must either not exist or be something other than a string (if it
			//    exists and is not a string, it'll be the extraParameters argument from jQuery's trigger()
			//    function)
			// - the third, fourth and fifth arguments must not exist (lineNo, charNo and error)
			typeof messageOrEvent === "object" &&
			messageOrEvent !== null &&
			(!url2 || typeof url2 !== "string") &&
			!lineNo &&
			!charNo &&
			!error
		) {
			var name2 = messageOrEvent.type ? "Event: " + messageOrEvent.type : "Error";
			var message = messageOrEvent.message || messageOrEvent.detail || "";
			event = client.Event.create(
				{
					name: name2,
					message,
				},
				true,
				handledState,
				component,
				1,
			);
			event.originalError = messageOrEvent;
			event.addMetadata(component, {
				event: messageOrEvent,
				extraParameters: url2,
			});
		} else {
			event = client.Event.create(messageOrEvent, true, handledState, component, 1);
			decorateStack(event.errors[0].stacktrace, url2, lineNo, charNo);
		}
		client._notify(event);
	}
	try {
		prevOnError.apply(this, arguments);
	} catch (e) {}
});
/** @line 2126 */
(function t(o, i, u, s, f) {
	if (u === 0 && /Script error\.?/.test(o))
		n._logger.warn(
			"Ignoring cross-domain or eval script error. See docs: https://tinyurl.com/yy3rn63z",
		);
	else {
		var c = { severity: "error", unhandled: !0, severityReason: { type: "unhandledException" } },
			d;
		if (f) ((d = n.Event.create(f, !0, c, r, 1)), Ce(d.errors[0].stacktrace, i, u, s));
		else if (typeof o == "object" && o !== null && (!i || typeof i != "string") && !u && !s && !f) {
			var g = o.type ? "Event: " + o.type : "Error",
				v = o.message || o.detail || "";
			((d = n.Event.create({ name: g, message: v }, !0, c, r, 1)),
				(d.originalError = o),
				d.addMetadata(r, { event: o, extraParameters: i }));
		} else ((d = n.Event.create(o, !0, c, r, 1)), Ce(d.errors[0].stacktrace, i, u, s));
		n._notify(d);
	}
	try {
		a.apply(this, arguments);
	} catch {}
});
/** @line 2126 */
(function (n, r, o, a, i) {
	if (0 === o && /Script error\.?/.test(n))
		e._logger.warn(
			"Ignoring cross-domain or eval script error. See docs: https://tinyurl.com/yy3rn63z",
		);
	else {
		var s,
			u = { severity: "error", unhandled: !0, severityReason: { type: "unhandledException" } };
		if (i) es((s = e.Event.create(i, !0, u, c, 1)).errors[0].stacktrace, r, o, a);
		else if ("object" != typeof n || null === n || (r && "string" == typeof r) || o || a || i)
			es((s = e.Event.create(n, !0, u, c, 1)).errors[0].stacktrace, r, o, a);
		else {
			var l = n.type ? "Event: " + n.type : "Error",
				f = n.message || n.detail || "";
			(((s = e.Event.create({ name: l, message: f }, !0, u, c, 1)).originalError = n),
				s.addMetadata(c, { event: n, extraParameters: r }));
		}
		e._notify(s);
	}
	try {
		t.apply(this, arguments);
	} catch (e) {}
});
/** @line 2198 */
(function (stack, url2, lineNo, charNo) {
	if (!stack[0]) stack.push({});
	var culprit = stack[0];
	if (!culprit.file && typeof url2 === "string") culprit.file = url2;
	if (!culprit.lineNumber && isActualNumber(lineNo)) culprit.lineNumber = lineNo;
	if (!culprit.columnNumber) {
		if (isActualNumber(charNo)) {
			culprit.columnNumber = charNo;
		} else if (window.event && isActualNumber(window.event.errorCharacter)) {
			culprit.columnNumber = window.event.errorCharacter;
		}
	}
});
/** @line 2198 */
(function (e, r, n, t) {
	e[0] || e.push({});
	var a = e[0];
	(!a.file && typeof r == "string" && (a.file = r),
		!a.lineNumber && le(n) && (a.lineNumber = n),
		a.columnNumber ||
			(le(t)
				? (a.columnNumber = t)
				: window.event &&
					le(window.event.errorCharacter) &&
					(a.columnNumber = window.event.errorCharacter)));
});
/** @line 2198 */
(function (e, t, n, r) {
	e[0] || e.push({});
	var o = e[0];
	(o.file || "string" != typeof t || (o.file = t),
		!o.lineNumber && eu(n) && (o.lineNumber = n),
		!o.columnNumber &&
			(eu(r)
				? (o.columnNumber = r)
				: window.event &&
					eu(window.event.errorCharacter) &&
					(o.columnNumber = window.event.errorCharacter)));
});
/** @line 2221 */
(function (win) {
	if (win === void 0) {
		win = window;
	}
	var plugin = {
		load: function (client) {
			if (!client._config.autoDetectErrors || !client._config.enabledErrorTypes.unhandledRejections)
				return;
			var listener = function (evt) {
				var error = evt.reason;
				var isBluebird = false;
				try {
					if (evt.detail && evt.detail.reason) {
						error = evt.detail.reason;
						isBluebird = true;
					}
				} catch (e) {}
				var unhandled = !client._config.reportUnhandledPromiseRejectionsAsHandled;
				var event = client.Event.create(
					error,
					false,
					{
						severity: "error",
						unhandled,
						severityReason: {
							type: "unhandledPromiseRejection",
						},
					},
					"unhandledrejection handler",
					1,
					client._logger,
				);
				if (isBluebird) {
					_$map_26(event.errors[0].stacktrace, fixBluebirdStacktrace(error));
				}
				client._notify(event, function (event2) {
					if (_$iserror_30(event2.originalError) && !event2.originalError.stack) {
						var _event$addMetadata;
						event2.addMetadata(
							"unhandledRejection handler",
							((_event$addMetadata = {}),
							(_event$addMetadata[Object.prototype.toString.call(event2.originalError)] = {
								name: event2.originalError.name,
								message: event2.originalError.message,
								code: event2.originalError.code,
							}),
							_event$addMetadata),
						);
					}
				});
			};
			if ("addEventListener" in win) {
				win.addEventListener("unhandledrejection", listener);
			} else {
				win.onunhandledrejection = function (reason, promise) {
					listener({
						detail: {
							reason,
							promise,
						},
					});
				};
			}
			_listener = listener;
		},
	};
	if (false) {
		plugin.destroy = function (win2) {
			if (win2 === void 0) {
				win2 = window;
			}
			if (_listener) {
				if ("addEventListener" in win2) {
					win2.removeEventListener("unhandledrejection", _listener);
				} else {
					win2.onunhandledrejection = null;
				}
			}
			_listener = null;
		};
	}
	return plugin;
});
/** @line 2221 */
(function (e) {
	e === void 0 && (e = window);
	var r = {
		load: function (n) {
			if (!(!n._config.autoDetectErrors || !n._config.enabledErrorTypes.unhandledRejections)) {
				var t = function (a) {
					var o = a.reason,
						i = !1;
					try {
						a.detail && a.detail.reason && ((o = a.detail.reason), (i = !0));
					} catch {}
					var u = !n._config.reportUnhandledPromiseRejectionsAsHandled,
						s = n.Event.create(
							o,
							!1,
							{
								severity: "error",
								unhandled: u,
								severityReason: { type: "unhandledPromiseRejection" },
							},
							"unhandledrejection handler",
							1,
							n._logger,
						);
					(i && R(s.errors[0].stacktrace, st(o)),
						n._notify(s, function (f) {
							if (W(f.originalError) && !f.originalError.stack) {
								var c;
								f.addMetadata(
									"unhandledRejection handler",
									((c = {}),
									(c[Object.prototype.toString.call(f.originalError)] = {
										name: f.originalError.name,
										message: f.originalError.message,
										code: f.originalError.code,
									}),
									c),
								);
							}
						}));
				};
				("addEventListener" in e
					? e.addEventListener("unhandledrejection", t)
					: (e.onunhandledrejection = function (a, o) {
							t({ detail: { reason: a, promise: o } });
						}),
					(it = t));
			}
		},
	};
	return r;
});
/** @line 2226 */
(function (client) {
	if (!client._config.autoDetectErrors || !client._config.enabledErrorTypes.unhandledRejections)
		return;
	var listener = function (evt) {
		var error = evt.reason;
		var isBluebird = false;
		try {
			if (evt.detail && evt.detail.reason) {
				error = evt.detail.reason;
				isBluebird = true;
			}
		} catch (e) {}
		var unhandled = !client._config.reportUnhandledPromiseRejectionsAsHandled;
		var event = client.Event.create(
			error,
			false,
			{
				severity: "error",
				unhandled,
				severityReason: {
					type: "unhandledPromiseRejection",
				},
			},
			"unhandledrejection handler",
			1,
			client._logger,
		);
		if (isBluebird) {
			_$map_26(event.errors[0].stacktrace, fixBluebirdStacktrace(error));
		}
		client._notify(event, function (event2) {
			if (_$iserror_30(event2.originalError) && !event2.originalError.stack) {
				var _event$addMetadata;
				event2.addMetadata(
					"unhandledRejection handler",
					((_event$addMetadata = {}),
					(_event$addMetadata[Object.prototype.toString.call(event2.originalError)] = {
						name: event2.originalError.name,
						message: event2.originalError.message,
						code: event2.originalError.code,
					}),
					_event$addMetadata),
				);
			}
		});
	};
	if ("addEventListener" in win) {
		win.addEventListener("unhandledrejection", listener);
	} else {
		win.onunhandledrejection = function (reason, promise) {
			listener({
				detail: {
					reason,
					promise,
				},
			});
		};
	}
	_listener = listener;
});
/** @line 2226 */
(function (n) {
	if (!(!n._config.autoDetectErrors || !n._config.enabledErrorTypes.unhandledRejections)) {
		var t = function (a) {
			var o = a.reason,
				i = !1;
			try {
				a.detail && a.detail.reason && ((o = a.detail.reason), (i = !0));
			} catch {}
			var u = !n._config.reportUnhandledPromiseRejectionsAsHandled,
				s = n.Event.create(
					o,
					!1,
					{
						severity: "error",
						unhandled: u,
						severityReason: { type: "unhandledPromiseRejection" },
					},
					"unhandledrejection handler",
					1,
					n._logger,
				);
			(i && R(s.errors[0].stacktrace, st(o)),
				n._notify(s, function (f) {
					if (W(f.originalError) && !f.originalError.stack) {
						var c;
						f.addMetadata(
							"unhandledRejection handler",
							((c = {}),
							(c[Object.prototype.toString.call(f.originalError)] = {
								name: f.originalError.name,
								message: f.originalError.message,
								code: f.originalError.code,
							}),
							c),
						);
					}
				}));
		};
		("addEventListener" in e
			? e.addEventListener("unhandledrejection", t)
			: (e.onunhandledrejection = function (a, o) {
					t({ detail: { reason: a, promise: o } });
				}),
			(it = t));
	}
});
/** @line 2226 */
(function (e) {
	if (e._config.autoDetectErrors && e._config.enabledErrorTypes.unhandledRejections) {
		var n = function (t) {
			var n = t.reason,
				r = !1;
			try {
				t.detail && t.detail.reason && ((n = t.detail.reason), (r = !0));
			} catch (e) {}
			var o = !e._config.reportUnhandledPromiseRejectionsAsHandled,
				a = e.Event.create(
					n,
					!1,
					{
						severity: "error",
						unhandled: o,
						severityReason: { type: "unhandledPromiseRejection" },
					},
					"unhandledrejection handler",
					1,
					e._logger,
				);
			(r && S(a.errors[0].stacktrace, ec(n)),
				e._notify(a, function (e) {
					if (T(e.originalError) && !e.originalError.stack) {
						var t;
						e.addMetadata(
							"unhandledRejection handler",
							(((t = {})[Object.prototype.toString.call(e.originalError)] = {
								name: e.originalError.name,
								message: e.originalError.message,
								code: e.originalError.code,
							}),
							t),
						);
					}
				}));
		};
		"addEventListener" in t
			? t.addEventListener("unhandledrejection", n)
			: (t.onunhandledrejection = function (e, t) {
					n({ detail: { reason: e, promise: t } });
				});
	}
});
/** @line 2228 */
(function (evt) {
	var error = evt.reason;
	var isBluebird = false;
	try {
		if (evt.detail && evt.detail.reason) {
			error = evt.detail.reason;
			isBluebird = true;
		}
	} catch (e) {}
	var unhandled = !client._config.reportUnhandledPromiseRejectionsAsHandled;
	var event = client.Event.create(
		error,
		false,
		{
			severity: "error",
			unhandled,
			severityReason: {
				type: "unhandledPromiseRejection",
			},
		},
		"unhandledrejection handler",
		1,
		client._logger,
	);
	if (isBluebird) {
		_$map_26(event.errors[0].stacktrace, fixBluebirdStacktrace(error));
	}
	client._notify(event, function (event2) {
		if (_$iserror_30(event2.originalError) && !event2.originalError.stack) {
			var _event$addMetadata;
			event2.addMetadata(
				"unhandledRejection handler",
				((_event$addMetadata = {}),
				(_event$addMetadata[Object.prototype.toString.call(event2.originalError)] = {
					name: event2.originalError.name,
					message: event2.originalError.message,
					code: event2.originalError.code,
				}),
				_event$addMetadata),
			);
		}
	});
});
/** @line 2228 */
(function (a) {
	var o = a.reason,
		i = !1;
	try {
		a.detail && a.detail.reason && ((o = a.detail.reason), (i = !0));
	} catch {}
	var u = !n._config.reportUnhandledPromiseRejectionsAsHandled,
		s = n.Event.create(
			o,
			!1,
			{ severity: "error", unhandled: u, severityReason: { type: "unhandledPromiseRejection" } },
			"unhandledrejection handler",
			1,
			n._logger,
		);
	(i && R(s.errors[0].stacktrace, st(o)),
		n._notify(s, function (f) {
			if (W(f.originalError) && !f.originalError.stack) {
				var c;
				f.addMetadata(
					"unhandledRejection handler",
					((c = {}),
					(c[Object.prototype.toString.call(f.originalError)] = {
						name: f.originalError.name,
						message: f.originalError.message,
						code: f.originalError.code,
					}),
					c),
				);
			}
		}));
});
/** @line 2228 */
(function (t) {
	var n = t.reason,
		r = !1;
	try {
		t.detail && t.detail.reason && ((n = t.detail.reason), (r = !0));
	} catch (e) {}
	var o = !e._config.reportUnhandledPromiseRejectionsAsHandled,
		a = e.Event.create(
			n,
			!1,
			{ severity: "error", unhandled: o, severityReason: { type: "unhandledPromiseRejection" } },
			"unhandledrejection handler",
			1,
			e._logger,
		);
	(r && S(a.errors[0].stacktrace, ec(n)),
		e._notify(a, function (e) {
			if (T(e.originalError) && !e.originalError.stack) {
				var t;
				e.addMetadata(
					"unhandledRejection handler",
					(((t = {})[Object.prototype.toString.call(e.originalError)] = {
						name: e.originalError.name,
						message: e.originalError.message,
						code: e.originalError.code,
					}),
					t),
				);
			}
		}));
});
/** @line 2252 */
(function (event2) {
	if (_$iserror_30(event2.originalError) && !event2.originalError.stack) {
		var _event$addMetadata;
		event2.addMetadata(
			"unhandledRejection handler",
			((_event$addMetadata = {}),
			(_event$addMetadata[Object.prototype.toString.call(event2.originalError)] = {
				name: event2.originalError.name,
				message: event2.originalError.message,
				code: event2.originalError.code,
			}),
			_event$addMetadata),
		);
	}
});
/** @line 2252 */
(function (e) {
	if (T(e.originalError) && !e.originalError.stack) {
		var t;
		e.addMetadata(
			"unhandledRejection handler",
			(((t = {})[Object.prototype.toString.call(e.originalError)] = {
				name: e.originalError.name,
				message: e.originalError.message,
				code: e.originalError.code,
			}),
			t),
		);
	}
});
/** @line 2279 */
(function (win2) {
	if (win2 === void 0) {
		win2 = window;
	}
	if (_listener) {
		if ("addEventListener" in win2) {
			win2.removeEventListener("unhandledrejection", _listener);
		} else {
			win2.onunhandledrejection = null;
		}
	}
	_listener = null;
});
/** @line 2314 */
(function (error) {
	return function (frame) {
		if (frame.file === error.toString()) return;
		if (frame.method) {
			frame.method = frame.method.replace(/^\s+/, "");
		}
	};
});
/** @line 2314 */
(function (e) {
	return function (r) {
		r.file !== e.toString() && r.method && (r.method = r.method.replace(/^\s+/, ""));
	};
});
/** @line 2329 */
(function (client) {
	client.addOnError(function (event) {
		var now = /* @__PURE__ */ new Date();
		event.app.duration = now - appStart;
	}, true);
	return {
		reset,
	};
});
/** @line 2329 */
(function (e) {
	return (
		e.addOnError(function (r) {
			var n = new Date();
			r.app.duration = n - Fe;
		}, !0),
		{ reset: ut }
	);
});
/** @line 2343 */
(function (win) {
	try {
		var storage = win.localStorage;
		var id = storage.getItem(BUGSNAG_ANONYMOUS_ID_KEY);
		if (id && _$cuid_1.isCuid(id)) {
			return id;
		}
		id = _$cuid_1();
		storage.setItem(BUGSNAG_ANONYMOUS_ID_KEY, id);
		return id;
	} catch (err) {}
});
/** @line 2343 */
(function (e) {
	try {
		var r = e.localStorage,
			n = r.getItem(Ae);
		return ((n && oe.isCuid(n)) || ((n = oe()), r.setItem(Ae, n)), n);
	} catch {}
});
/** @line 2343 */
(function (e) {
	try {
		var t = e.localStorage,
			n = t.getItem(eg);
		if (n && W.isCuid(n)) return n;
		return ((n = W()), t.setItem(eg, n), n);
	} catch (e) {}
});
/** @line 2363 */
(function (nav, win) {
	if (nav === void 0) {
		nav = navigator;
	}
	if (win === void 0) {
		win = window;
	}
	return {
		load: function (client) {
			var device = {
				locale: nav.browserLanguage || nav.systemLanguage || nav.userLanguage || nav.language,
				userAgent: nav.userAgent,
			};
			if (win && win.screen && win.screen.orientation && win.screen.orientation.type) {
				device.orientation = win.screen.orientation.type;
			} else if (win && win.document) {
				device.orientation =
					win.document.documentElement.clientWidth > win.document.documentElement.clientHeight
						? "landscape"
						: "portrait";
			}
			if (client._config.generateAnonymousId) {
				device.id = getDeviceId(win);
			}
			client.addOnSession(function (session) {
				session.device = _$assign_21({}, session.device, device);
				if (!client._config.collectUserIp) setDefaultUserId(session);
			});
			client.addOnError(function (event) {
				event.device = _$assign_21({}, event.device, device, {
					time: /* @__PURE__ */ new Date(),
				});
				if (!client._config.collectUserIp) setDefaultUserId(event);
			}, true);
		},
		configSchema: {
			generateAnonymousId: {
				validate: function (value) {
					return value === true || value === false;
				},
				defaultValue: function () {
					return true;
				},
				message: "should be true|false",
			},
		},
	};
});
/** @line 2363 */
(function (e, r) {
	return (
		e === void 0 && (e = navigator),
		r === void 0 && (r = window),
		{
			load: function (n) {
				var t = {
					locale: e.browserLanguage || e.systemLanguage || e.userLanguage || e.language,
					userAgent: e.userAgent,
				};
				(r && r.screen && r.screen.orientation && r.screen.orientation.type
					? (t.orientation = r.screen.orientation.type)
					: r &&
						r.document &&
						(t.orientation =
							r.document.documentElement.clientWidth > r.document.documentElement.clientHeight
								? "landscape"
								: "portrait"),
					n._config.generateAnonymousId && (t.id = ft(r)),
					n.addOnSession(function (a) {
						((a.device = E({}, a.device, t)), n._config.collectUserIp || Ie(a));
					}),
					n.addOnError(function (a) {
						((a.device = E({}, a.device, t, { time: new Date() })),
							n._config.collectUserIp || Ie(a));
					}, !0));
			},
			configSchema: {
				generateAnonymousId: {
					validate: function (n) {
						return n === !0 || n === !1;
					},
					defaultValue: function () {
						return !0;
					},
					message: "should be true|false",
				},
			},
		}
	);
});
/** @line 2371 */
(function (client) {
	var device = {
		locale: nav.browserLanguage || nav.systemLanguage || nav.userLanguage || nav.language,
		userAgent: nav.userAgent,
	};
	if (win && win.screen && win.screen.orientation && win.screen.orientation.type) {
		device.orientation = win.screen.orientation.type;
	} else if (win && win.document) {
		device.orientation =
			win.document.documentElement.clientWidth > win.document.documentElement.clientHeight
				? "landscape"
				: "portrait";
	}
	if (client._config.generateAnonymousId) {
		device.id = getDeviceId(win);
	}
	client.addOnSession(function (session) {
		session.device = _$assign_21({}, session.device, device);
		if (!client._config.collectUserIp) setDefaultUserId(session);
	});
	client.addOnError(function (event) {
		event.device = _$assign_21({}, event.device, device, {
			time: /* @__PURE__ */ new Date(),
		});
		if (!client._config.collectUserIp) setDefaultUserId(event);
	}, true);
});
/** @line 2371 */
(function (n) {
	var t = {
		locale: e.browserLanguage || e.systemLanguage || e.userLanguage || e.language,
		userAgent: e.userAgent,
	};
	(r && r.screen && r.screen.orientation && r.screen.orientation.type
		? (t.orientation = r.screen.orientation.type)
		: r &&
			r.document &&
			(t.orientation =
				r.document.documentElement.clientWidth > r.document.documentElement.clientHeight
					? "landscape"
					: "portrait"),
		n._config.generateAnonymousId && (t.id = ft(r)),
		n.addOnSession(function (a) {
			((a.device = E({}, a.device, t)), n._config.collectUserIp || Ie(a));
		}),
		n.addOnError(function (a) {
			((a.device = E({}, a.device, t, { time: new Date() })), n._config.collectUserIp || Ie(a));
		}, !0));
});
/** @line 2391 */
(function (event) {
	event.device = _$assign_21({}, event.device, device, {
		time: /* @__PURE__ */ new Date(),
	});
	if (!client._config.collectUserIp) setDefaultUserId(event);
});
/** @line 2422 */
(function (win) {
	if (win === void 0) {
		win = window;
	}
	return {
		load: function (client) {
			client.addOnError(function (event) {
				if (event.context !== void 0) return;
				event.context = win.location.pathname;
			}, true);
		},
	};
});
/** @line 2422 */
(function (e) {
	return (
		e === void 0 && (e = window),
		{
			load: function (r) {
				r.addOnError(function (n) {
					n.context === void 0 && (n.context = e.location.pathname);
				}, !0);
			},
		}
	);
});
/** @line 2441 */
(function (win) {
	if (win === void 0) {
		win = window;
	}
	return {
		load: function (client) {
			client.addOnError(function (event) {
				if (event.request && event.request.url) return;
				event.request = _$assign_21({}, event.request, {
					url: win.location.href,
				});
			}, true);
		},
	};
});
/** @line 2441 */
(function (e) {
	return (
		e === void 0 && (e = window),
		{
			load: function (r) {
				r.addOnError(function (n) {
					(n.request && n.request.url) || (n.request = E({}, n.request, { url: e.location.href }));
				}, !0);
			},
		}
	);
});
/** @line 2446 */
(function (client) {
	client.addOnError(function (event) {
		if (event.request && event.request.url) return;
		event.request = _$assign_21({}, event.request, {
			url: win.location.href,
		});
	}, true);
});
/** @line 2446 */
(function (r) {
	r.addOnError(function (n) {
		(n.request && n.request.url) || (n.request = E({}, n.request, { url: e.location.href }));
	}, !0);
});
/** @line 2464 */
(function (client) {
	var n = 0;
	client.addOnError(function (event) {
		if (n >= client._config.maxEvents) {
			client._logger.warn(
				"Cancelling event send due to maxEvents per session limit of " +
					client._config.maxEvents +
					" being reached",
			);
			return false;
		}
		n++;
	});
	client.resetEventCount = function () {
		n = 0;
	};
});
/** @line 2464 */
(function (e) {
	var r = 0;
	(e.addOnError(function (n) {
		if (r >= e._config.maxEvents)
			return (
				e._logger.warn(
					"Cancelling event send due to maxEvents per session limit of " +
						e._config.maxEvents +
						" being reached",
				),
				!1
			);
		r++;
	}),
		(e.resetEventCount = function () {
			r = 0;
		}));
});
/** @line 2469 */
(function (event) {
	if (n >= client._config.maxEvents) {
		client._logger.warn(
			"Cancelling event send due to maxEvents per session limit of " +
				client._config.maxEvents +
				" being reached",
		);
		return false;
	}
	n++;
});
/** @line 2469 */
(function (n) {
	if (r >= e._config.maxEvents)
		return (
			e._logger.warn(
				"Cancelling event send due to maxEvents per session limit of " +
					e._config.maxEvents +
					" being reached",
			),
			!1
		);
	r++;
});
/** @line 2502 */
(function (client) {
	var isDev = /^(local-)?dev(elopment)?$/.test(client._config.releaseStage);
	if (isDev || !client._isBreadcrumbTypeEnabled("log")) return;
	_$map_26(CONSOLE_LOG_METHODS, function (method) {
		var original = console[method];
		console[method] = function () {
			for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
				args[_key] = arguments[_key];
			}
			client.leaveBreadcrumb(
				"Console output",
				_$reduce_27(
					args,
					function (accum, arg, i) {
						var stringified = "[Unknown value]";
						try {
							stringified = String(arg);
						} catch (e) {}
						if (stringified === "[object Object]") {
							try {
								stringified = JSON.stringify(arg);
							} catch (e) {}
						}
						accum["[" + i + "]"] = stringified;
						return accum;
					},
					{
						severity: method.indexOf("group") === 0 ? "log" : method,
					},
				),
				"log",
			);
			original.apply(console, args);
		};
		console[method]._restore = function () {
			console[method] = original;
		};
	});
});
/** @line 2502 */
(function (e) {
	var r = /^(local-)?dev(elopment)?$/.test(e._config.releaseStage);
	r ||
		!e._isBreadcrumbTypeEnabled("log") ||
		R(pt, function (n) {
			var t = console[n];
			((console[n] = function () {
				for (var a = arguments.length, o = new Array(a), i = 0; i < a; i++) o[i] = arguments[i];
				(e.leaveBreadcrumb(
					"Console output",
					x(
						o,
						function (u, s, f) {
							var c = "[Unknown value]";
							try {
								c = String(s);
							} catch {}
							if (c === "[object Object]")
								try {
									c = JSON.stringify(s);
								} catch {}
							return ((u["[" + f + "]"] = c), u);
						},
						{ severity: n.indexOf("group") === 0 ? "log" : n },
					),
					"log",
				),
					t.apply(console, o));
			}),
				(console[n]._restore = function () {
					console[n] = t;
				}));
		});
});
/** @line 2502 */
(function (e) {
	!/^(local-)?dev(elopment)?$/.test(e._config.releaseStage) &&
		e._isBreadcrumbTypeEnabled("log") &&
		S(ey, function (t) {
			var n = console[t];
			((console[t] = function () {
				for (var o = arguments.length, a = Array(o), i = 0; i < o; i++) a[i] = arguments[i];
				(e.leaveBreadcrumb(
					"Console output",
					r(
						a,
						function (e, t, n) {
							var r = "[Unknown value]";
							try {
								r = String(t);
							} catch (e) {}
							if ("[object Object]" === r)
								try {
									r = JSON.stringify(t);
								} catch (e) {}
							return ((e["[" + n + "]"] = r), e);
						},
						{ severity: 0 === t.indexOf("group") ? "log" : t },
					),
					"log",
				),
					n.apply(console, a));
			}),
				(console[t]._restore = function () {
					console[t] = n;
				}));
		});
});
/** @line 2505 */
(function (method) {
	var original = console[method];
	console[method] = function () {
		for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
			args[_key] = arguments[_key];
		}
		client.leaveBreadcrumb(
			"Console output",
			_$reduce_27(
				args,
				function (accum, arg, i) {
					var stringified = "[Unknown value]";
					try {
						stringified = String(arg);
					} catch (e) {}
					if (stringified === "[object Object]") {
						try {
							stringified = JSON.stringify(arg);
						} catch (e) {}
					}
					accum["[" + i + "]"] = stringified;
					return accum;
				},
				{
					severity: method.indexOf("group") === 0 ? "log" : method,
				},
			),
			"log",
		);
		original.apply(console, args);
	};
	console[method]._restore = function () {
		console[method] = original;
	};
});
/** @line 2505 */
(function (n) {
	var t = console[n];
	((console[n] = function () {
		for (var a = arguments.length, o = new Array(a), i = 0; i < a; i++) o[i] = arguments[i];
		(e.leaveBreadcrumb(
			"Console output",
			x(
				o,
				function (u, s, f) {
					var c = "[Unknown value]";
					try {
						c = String(s);
					} catch {}
					if (c === "[object Object]")
						try {
							c = JSON.stringify(s);
						} catch {}
					return ((u["[" + f + "]"] = c), u);
				},
				{ severity: n.indexOf("group") === 0 ? "log" : n },
			),
			"log",
		),
			t.apply(console, o));
	}),
		(console[n]._restore = function () {
			console[n] = t;
		}));
});
/** @line 2505 */
(function (t) {
	var n = console[t];
	((console[t] = function () {
		for (var o = arguments.length, a = Array(o), i = 0; i < o; i++) a[i] = arguments[i];
		(e.leaveBreadcrumb(
			"Console output",
			r(
				a,
				function (e, t, n) {
					var r = "[Unknown value]";
					try {
						r = String(t);
					} catch (e) {}
					if ("[object Object]" === r)
						try {
							r = JSON.stringify(t);
						} catch (e) {}
					return ((e["[" + n + "]"] = r), e);
				},
				{ severity: 0 === t.indexOf("group") ? "log" : t },
			),
			"log",
		),
			n.apply(console, a));
	}),
		(console[t]._restore = function () {
			console[t] = n;
		}));
});
/** @line 2507 */
(function () {
	for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
		args[_key] = arguments[_key];
	}
	client.leaveBreadcrumb(
		"Console output",
		_$reduce_27(
			args,
			function (accum, arg, i) {
				var stringified = "[Unknown value]";
				try {
					stringified = String(arg);
				} catch (e) {}
				if (stringified === "[object Object]") {
					try {
						stringified = JSON.stringify(arg);
					} catch (e) {}
				}
				accum["[" + i + "]"] = stringified;
				return accum;
			},
			{
				severity: method.indexOf("group") === 0 ? "log" : method,
			},
		),
		"log",
	);
	original.apply(console, args);
});
/** @line 2507 */
(function () {
	for (var a = arguments.length, o = new Array(a), i = 0; i < a; i++) o[i] = arguments[i];
	(e.leaveBreadcrumb(
		"Console output",
		x(
			o,
			function (u, s, f) {
				var c = "[Unknown value]";
				try {
					c = String(s);
				} catch {}
				if (c === "[object Object]")
					try {
						c = JSON.stringify(s);
					} catch {}
				return ((u["[" + f + "]"] = c), u);
			},
			{ severity: n.indexOf("group") === 0 ? "log" : n },
		),
		"log",
	),
		t.apply(console, o));
});
/** @line 2507 */
(function () {
	for (var o = arguments.length, a = Array(o), i = 0; i < o; i++) a[i] = arguments[i];
	(e.leaveBreadcrumb(
		"Console output",
		r(
			a,
			function (e, t, n) {
				var r = "[Unknown value]";
				try {
					r = String(t);
				} catch (e) {}
				if ("[object Object]" === r)
					try {
						r = JSON.stringify(t);
					} catch (e) {}
				return ((e["[" + n + "]"] = r), e);
			},
			{ severity: 0 === t.indexOf("group") ? "log" : t },
		),
		"log",
	),
		n.apply(console, a));
});
/** @line 2511 */
(function (accum, arg, i) {
	var stringified = "[Unknown value]";
	try {
		stringified = String(arg);
	} catch (e) {}
	if (stringified === "[object Object]") {
		try {
			stringified = JSON.stringify(arg);
		} catch (e) {}
	}
	accum["[" + i + "]"] = stringified;
	return accum;
});
/** @line 2511 */
(function (u, s, f) {
	var c = "[Unknown value]";
	try {
		c = String(s);
	} catch {}
	if (c === "[object Object]")
		try {
			c = JSON.stringify(s);
		} catch {}
	return ((u["[" + f + "]"] = c), u);
});
/** @line 2511 */
(function (e, t, n) {
	var r = "[Unknown value]";
	try {
		r = String(t);
	} catch (e) {}
	if ("[object Object]" === r)
		try {
			r = JSON.stringify(t);
		} catch (e) {}
	return ((e["[" + n + "]"] = r), e);
});
/** @line 2576 */
(function start(context) {
	var results = this.callbacks
		.map(function (callback) {
			try {
				return callback(context);
			} catch (error) {
				console.error("RequestTracker callback error:", error);
				return null;
			}
		})
		.filter(function (result) {
			return result && typeof result === "object";
		});
	return {
		onRequestEnd: function (endContext) {
			results.forEach(function (result) {
				if (typeof result.onRequestEnd === "function") {
					try {
						result.onRequestEnd(endContext);
					} catch (error) {
						console.error("RequestTracker onRequestEnd callback error:", error);
					}
				}
			});
		},
		extraRequestHeaders: results
			.map(function (result) {
				return result.extraRequestHeaders;
			})
			.filter(function (headers) {
				return headers && typeof headers === "object";
			})
			.reduce(function (combined, headers) {
				return Object.assign(combined, headers);
			}, {}),
	};
});
/** @line 2576 */
(function (t) {
	var a = this.callbacks
		.map(function (o) {
			try {
				return o(t);
			} catch (i) {
				return (console.error("RequestTracker callback error:", i), null);
			}
		})
		.filter(function (o) {
			return o && typeof o == "object";
		});
	return {
		onRequestEnd: function (o) {
			a.forEach(function (i) {
				if (typeof i.onRequestEnd == "function")
					try {
						i.onRequestEnd(o);
					} catch (u) {
						console.error("RequestTracker onRequestEnd callback error:", u);
					}
			});
		},
		extraRequestHeaders: a
			.map(function (o) {
				return o.extraRequestHeaders;
			})
			.filter(function (o) {
				return o && typeof o == "object";
			})
			.reduce(function (o, i) {
				return Object.assign(o, i);
			}, {}),
	};
});
/** @line 2576 */
(function (e) {
	var t = this.callbacks
		.map(function (t) {
			try {
				return t(e);
			} catch (e) {
				return (console.error("RequestTracker callback error:", e), null);
			}
		})
		.filter(function (e) {
			return e && "object" == typeof e;
		});
	return {
		onRequestEnd: function (e) {
			t.forEach(function (t) {
				if ("function" == typeof t.onRequestEnd)
					try {
						t.onRequestEnd(e);
					} catch (e) {
						console.error("RequestTracker onRequestEnd callback error:", e);
					}
			});
		},
		extraRequestHeaders: t
			.map(function (e) {
				return e.extraRequestHeaders;
			})
			.filter(function (e) {
				return e && "object" == typeof e;
			})
			.reduce(function (e, t) {
				return Object.assign(e, t);
			}, {}),
	};
});
/** @line 2589 */
(function (endContext) {
	results.forEach(function (result) {
		if (typeof result.onRequestEnd === "function") {
			try {
				result.onRequestEnd(endContext);
			} catch (error) {
				console.error("RequestTracker onRequestEnd callback error:", error);
			}
		}
	});
});
/** @line 2589 */
(function (o) {
	a.forEach(function (i) {
		if (typeof i.onRequestEnd == "function")
			try {
				i.onRequestEnd(o);
			} catch (u) {
				console.error("RequestTracker onRequestEnd callback error:", u);
			}
	});
});
/** @line 2589 */
(function (e) {
	t.forEach(function (t) {
		if ("function" == typeof t.onRequestEnd)
			try {
				t.onRequestEnd(e);
			} catch (e) {
				console.error("RequestTracker onRequestEnd callback error:", e);
			}
	});
});
/** @line 2590 */
(function (result) {
	if (typeof result.onRequestEnd === "function") {
		try {
			result.onRequestEnd(endContext);
		} catch (error) {
			console.error("RequestTracker onRequestEnd callback error:", error);
		}
	}
});
/** @line 2625 */
(function (headers) {
	if (!headers) return {};
	var obj = {};
	if (typeof headers.entries === "function") {
		var iterator = headers.entries();
		var entry = iterator.next();
		while (!entry.done) {
			var _entry$value = entry.value,
				key = _entry$value[0],
				value = _entry$value[1];
			obj[key] = value;
			entry = iterator.next();
		}
	} else if (headers.forEach) {
		headers.forEach(function (value2, key2) {
			obj[key2] = value2;
		});
	}
	return obj;
});
/** @line 2625 */
(function (e) {
	if (!e) return {};
	var r = {};
	if (typeof e.entries == "function")
		for (var n = e.entries(), t = n.next(); !t.done;) {
			var a = t.value,
				o = a[0],
				i = a[1];
			((r[o] = i), (t = n.next()));
		}
	else
		e.forEach &&
			e.forEach(function (u, s) {
				r[s] = u;
			});
	return r;
});
/** @line 2625 */
(function (e) {
	if (!e) return {};
	var t = {};
	if ("function" == typeof e.entries)
		for (var n = e.entries(), r = n.next(); !r.done;) {
			var o = r.value,
				a = o[0],
				i = o[1];
			((t[a] = i), (r = n.next()));
		}
	else
		e.forEach &&
			e.forEach(function (e, n) {
				t[n] = e;
			});
	return t;
});
/** @line 2655 */
(function createFetchTracker(global2, options) {
	if (options === void 0) {
		options = {};
	}
	if (!("fetch" in global2) || global2.fetch.polyfill) return;
	if (!global2.__bugsnag_fetch_tracker__) {
		var tracker = new _$RequestTracker_58();
		var originalFetch = global2.fetch;
		global2.fetch = function wrappedFetch(urlOrRequest, options2) {
			if (options2 === void 0) {
				options2 = {};
			}
			var url2 = null;
			var method = "GET";
			if (urlOrRequest && typeof urlOrRequest === "object") {
				url2 = urlOrRequest.url;
				if (options2 && "method" in options2) {
					method = options2.method;
				} else if (urlOrRequest && "method" in urlOrRequest) {
					method = urlOrRequest.method;
				}
			} else {
				url2 = urlOrRequest;
				if (options2 && "method" in options2) {
					method = options2.method;
				}
			}
			if (method === void 0) {
				method = "GET";
			}
			var requestHeaders = {};
			if (options2 && options2.headers) {
				if (options2.headers instanceof Headers) {
					requestHeaders = _$headersToObject_57(options2.headers);
				} else if (typeof options2.headers === "object") {
					requestHeaders = options2.headers;
				}
			}
			var startTime = Date.now();
			var context = {
				url: String(url2),
				method: String(method),
				startTime,
				type: "fetch",
				input: urlOrRequest,
				headers: requestHeaders,
				body: options2 ? options2.body : void 0,
			};
			var _tracker$start = tracker.start(context),
				onRequestEnd = _tracker$start.onRequestEnd;
			return originalFetch.call
				.apply(originalFetch, [this].concat(Array.prototype.slice.call(arguments)))
				.then(
					function (response) {
						onRequestEnd({
							endTime: Date.now(),
							status: response.status,
							state: "success",
							headers: _$headersToObject_57(response.headers),
						});
						return response;
					},
					function (error) {
						onRequestEnd({
							endTime: Date.now(),
							state: "error",
							error,
						});
						throw error;
					},
				);
		};
		global2.__bugsnag_fetch_tracker__ = tracker;
		if (false) {
			tracker._restore = function () {
				global2.fetch = originalFetch;
				delete global2.__bugsnag_fetch_tracker__;
			};
		}
	}
	return global2.__bugsnag_fetch_tracker__;
});
/** @line 2655 */
(function vt(e, r) {
	if ((r === void 0 && (r = {}), !(!("fetch" in e) || e.fetch.polyfill))) {
		if (!e.__bugsnag_fetch_tracker__) {
			var n = new ge(),
				t = e.fetch;
			((e.fetch = function (o, i) {
				i === void 0 && (i = {});
				var u = null,
					s = "GET";
				(o && typeof o == "object"
					? ((u = o.url),
						i && "method" in i ? (s = i.method) : o && "method" in o && (s = o.method))
					: ((u = o), i && "method" in i && (s = i.method)),
					s === void 0 && (s = "GET"));
				var f = {};
				i &&
					i.headers &&
					(i.headers instanceof Headers
						? (f = He(i.headers))
						: typeof i.headers == "object" && (f = i.headers));
				var c = Date.now(),
					d = {
						url: String(u),
						method: String(s),
						startTime: c,
						type: "fetch",
						input: o,
						headers: f,
						body: i ? i.body : void 0,
					},
					g = n.start(d),
					v = g.onRequestEnd;
				return t.call.apply(t, [this].concat(Array.prototype.slice.call(arguments))).then(
					function (_) {
						return (
							v({
								endTime: Date.now(),
								status: _.status,
								state: "success",
								headers: He(_.headers),
							}),
							_
						);
					},
					function (_) {
						throw (v({ endTime: Date.now(), state: "error", error: _ }), _);
					},
				);
			}),
				(e.__bugsnag_fetch_tracker__ = n));
		}
		return e.__bugsnag_fetch_tracker__;
	}
});
/** @line 2655 */
(function (e, t) {
	if ((void 0 === t && (t = {}), "fetch" in e && !e.fetch.polyfill)) {
		if (!e.__bugsnag_fetch_tracker__) {
			var n = new e_(),
				r = e.fetch;
			((e.fetch = function (e, t) {
				void 0 === t && (t = {});
				var o = null,
					a = "GET";
				(e && "object" == typeof e
					? ((o = e.url),
						t && "method" in t ? (a = t.method) : e && "method" in e && (a = e.method))
					: ((o = e), t && "method" in t && (a = t.method)),
					void 0 === a && (a = "GET"));
				var i = {};
				t &&
					t.headers &&
					(t.headers instanceof Headers
						? (i = eb(t.headers))
						: "object" == typeof t.headers && (i = t.headers));
				var s = Date.now(),
					u = {
						url: String(o),
						method: String(a),
						startTime: s,
						type: "fetch",
						input: e,
						headers: i,
						body: t ? t.body : void 0,
					},
					c = n.start(u).onRequestEnd;
				return r.call.apply(r, [this].concat(Array.prototype.slice.call(arguments))).then(
					function (e) {
						return (
							c({
								endTime: Date.now(),
								status: e.status,
								state: "success",
								headers: eb(e.headers),
							}),
							e
						);
					},
					function (e) {
						throw (c({ endTime: Date.now(), state: "error", error: e }), e);
					},
				);
			}),
				(e.__bugsnag_fetch_tracker__ = n));
		}
		return e.__bugsnag_fetch_tracker__;
	}
});
/** @line 2668 */
(function wrappedFetch(urlOrRequest, options2) {
	if (options2 === void 0) {
		options2 = {};
	}
	var url2 = null;
	var method = "GET";
	if (urlOrRequest && typeof urlOrRequest === "object") {
		url2 = urlOrRequest.url;
		if (options2 && "method" in options2) {
			method = options2.method;
		} else if (urlOrRequest && "method" in urlOrRequest) {
			method = urlOrRequest.method;
		}
	} else {
		url2 = urlOrRequest;
		if (options2 && "method" in options2) {
			method = options2.method;
		}
	}
	if (method === void 0) {
		method = "GET";
	}
	var requestHeaders = {};
	if (options2 && options2.headers) {
		if (options2.headers instanceof Headers) {
			requestHeaders = _$headersToObject_57(options2.headers);
		} else if (typeof options2.headers === "object") {
			requestHeaders = options2.headers;
		}
	}
	var startTime = Date.now();
	var context = {
		url: String(url2),
		method: String(method),
		startTime,
		type: "fetch",
		input: urlOrRequest,
		headers: requestHeaders,
		body: options2 ? options2.body : void 0,
	};
	var _tracker$start = tracker.start(context),
		onRequestEnd = _tracker$start.onRequestEnd;
	return originalFetch.call
		.apply(originalFetch, [this].concat(Array.prototype.slice.call(arguments)))
		.then(
			function (response) {
				onRequestEnd({
					endTime: Date.now(),
					status: response.status,
					state: "success",
					headers: _$headersToObject_57(response.headers),
				});
				return response;
			},
			function (error) {
				onRequestEnd({
					endTime: Date.now(),
					state: "error",
					error,
				});
				throw error;
			},
		);
});
/** @line 2668 */
(function (o, i) {
	i === void 0 && (i = {});
	var u = null,
		s = "GET";
	(o && typeof o == "object"
		? ((u = o.url), i && "method" in i ? (s = i.method) : o && "method" in o && (s = o.method))
		: ((u = o), i && "method" in i && (s = i.method)),
		s === void 0 && (s = "GET"));
	var f = {};
	i &&
		i.headers &&
		(i.headers instanceof Headers
			? (f = He(i.headers))
			: typeof i.headers == "object" && (f = i.headers));
	var c = Date.now(),
		d = {
			url: String(u),
			method: String(s),
			startTime: c,
			type: "fetch",
			input: o,
			headers: f,
			body: i ? i.body : void 0,
		},
		g = n.start(d),
		v = g.onRequestEnd;
	return t.call.apply(t, [this].concat(Array.prototype.slice.call(arguments))).then(
		function (_) {
			return (
				v({ endTime: Date.now(), status: _.status, state: "success", headers: He(_.headers) }), _
			);
		},
		function (_) {
			throw (v({ endTime: Date.now(), state: "error", error: _ }), _);
		},
	);
});
/** @line 2668 */
(function (e, t) {
	void 0 === t && (t = {});
	var o = null,
		a = "GET";
	(e && "object" == typeof e
		? ((o = e.url), t && "method" in t ? (a = t.method) : e && "method" in e && (a = e.method))
		: ((o = e), t && "method" in t && (a = t.method)),
		void 0 === a && (a = "GET"));
	var i = {};
	t &&
		t.headers &&
		(t.headers instanceof Headers
			? (i = eb(t.headers))
			: "object" == typeof t.headers && (i = t.headers));
	var s = Date.now(),
		u = {
			url: String(o),
			method: String(a),
			startTime: s,
			type: "fetch",
			input: e,
			headers: i,
			body: t ? t.body : void 0,
		},
		c = n.start(u).onRequestEnd;
	return r.call.apply(r, [this].concat(Array.prototype.slice.call(arguments))).then(
		function (e) {
			return (
				c({ endTime: Date.now(), status: e.status, state: "success", headers: eb(e.headers) }), e
			);
		},
		function (e) {
			throw (c({ endTime: Date.now(), state: "error", error: e }), e);
		},
	);
});
/** @line 2750 */
(function (headersString) {
	if (!headersString) return {};
	var arr = headersString.trim().split(/[\r\n]+/);
	var headerMap = {};
	arr.forEach(function (line) {
		var parts = line.split(": ");
		var header = parts.shift();
		var value = parts.join(": ");
		headerMap[header] = value;
	});
	return headerMap;
});
/** @line 2750 */
(function (e) {
	if (!e) return {};
	var r = e.trim().split(/[\r\n]+/),
		n = {};
	return (
		r.forEach(function (t) {
			var a = t.split(": "),
				o = a.shift(),
				i = a.join(": ");
			n[o] = i;
		}),
		n
	);
});
/** @line 2754 */
(function (line) {
	var parts = line.split(": ");
	var header = parts.shift();
	var value = parts.join(": ");
	headerMap[header] = value;
});
/** @line 2754 */
(function (t) {
	var a = t.split(": "),
		o = a.shift(),
		i = a.join(": ");
	n[o] = i;
});
/** @line 2768 */
(function xhrResponseParser(_ref) {
	var response = _ref.response,
		responseType = _ref.responseType;
	if (response === null || response === void 0) {
		return void 0;
	}
	switch (responseType) {
		case "arraybuffer":
		case "blob":
			return "[Binary Data]";
		case "document":
			return "[Document]";
		case "json":
			try {
				return JSON.stringify(response);
			} catch (e) {
				return "[Unserializable JSON]";
			}
		case "text":
		case "":
		default:
			return String(response);
	}
});
/** @line 2768 */
(function (r) {
	var n = r.response,
		t = r.responseType;
	if (n != null)
		switch (t) {
			case "arraybuffer":
			case "blob":
				return "[Binary Data]";
			case "document":
				return "[Document]";
			case "json":
				try {
					return JSON.stringify(n);
				} catch {
					return "[Unserializable JSON]";
				}
			default:
				return String(n);
		}
});
/** @line 2768 */
(function (e) {
	var t = e.response,
		n = e.responseType;
	if (null != t)
		switch (n) {
			case "arraybuffer":
			case "blob":
				return "[Binary Data]";
			case "document":
				return "[Document]";
			case "json":
				try {
					return JSON.stringify(t);
				} catch (e) {
					return "[Unserializable JSON]";
				}
			default:
				return String(t);
		}
});
/** @line 2803 */
(function createXhrTracker(global2, options) {
	if (options === void 0) {
		options = {};
	}
	if (!("addEventListener" in global2.XMLHttpRequest.prototype) || !("WeakMap" in global2)) return;
	if (!global2.__bugsnag_xhr_tracker__) {
		var tracker = new _$RequestTracker_58();
		var trackedRequests = /* @__PURE__ */ new WeakMap();
		var requestHandlers = /* @__PURE__ */ new WeakMap();
		var originalOpen = global2.XMLHttpRequest.prototype.open;
		var originalSend = global2.XMLHttpRequest.prototype.send;
		var originalSetRequestHeader = global2.XMLHttpRequest.prototype.setRequestHeader;
		global2.XMLHttpRequest.prototype.open = function open(method, url2) {
			if (this) {
				trackedRequests.set(this, {
					method: String(method),
					url: String(url2),
				});
			}
			originalOpen.apply(this, arguments);
		};
		global2.XMLHttpRequest.prototype.setRequestHeader = function setRequestHeader(header, value) {
			if (this) {
				var requestData = trackedRequests.get(this);
				if (requestData) {
					requestData.headers = requestData.headers || {};
					requestData.headers[String(header)] =
						(requestData.headers[String(header)] || "") + String(value);
				}
			}
			originalSetRequestHeader.apply(this, arguments);
		};
		global2.XMLHttpRequest.prototype.send = function send(body) {
			var _this = this;
			var requestData = trackedRequests.get(this);
			if (requestData) {
				var listeners = requestHandlers.get(this);
				if (listeners) {
					this.removeEventListener("load", listeners.load);
					this.removeEventListener("error", listeners.error);
				}
				var startTime = Date.now();
				var context = {
					url: requestData.url,
					method: requestData.method,
					startTime,
					type: "xmlhttprequest",
					body,
					headers: requestData.headers,
				};
				var _tracker$start = tracker.start(context),
					onRequestEnd = _tracker$start.onRequestEnd;
				var getResponseHeaders = function () {
					return _$xhrHeaderStringToObject_60(_this.getAllResponseHeaders());
				};
				var handleLoad = function () {
					onRequestEnd({
						endTime: Date.now(),
						status: _this.status,
						state: "success",
						headers: getResponseHeaders(),
						body: _$xhrResponseParser_61(_this),
					});
				};
				var handleError = function () {
					onRequestEnd({
						endTime: Date.now(),
						state: "error",
						headers: getResponseHeaders(),
						body: _$xhrResponseParser_61(_this),
					});
				};
				this.addEventListener("load", handleLoad);
				this.addEventListener("error", handleError);
				if (this) {
					requestHandlers.set(this, {
						load: handleLoad,
						error: handleError,
					});
				}
			}
			originalSend.apply(this, arguments);
		};
		global2.__bugsnag_xhr_tracker__ = tracker;
		if (false) {
			tracker._restore = function () {
				global2.XMLHttpRequest.prototype.open = originalOpen;
				global2.XMLHttpRequest.prototype.send = originalSend;
				global2.XMLHttpRequest.prototype.setRequestHeader = originalSetRequestHeader;
				delete global2.__bugsnag_xhr_tracker__;
			};
		}
	}
	return global2.__bugsnag_xhr_tracker__;
});
/** @line 2803 */
(function yt(e, r) {
	if (
		(r === void 0 && (r = {}),
		!(!("addEventListener" in e.XMLHttpRequest.prototype) || !("WeakMap" in e)))
	) {
		if (!e.__bugsnag_xhr_tracker__) {
			var n = new ge(),
				t = new WeakMap(),
				a = new WeakMap(),
				o = e.XMLHttpRequest.prototype.open,
				i = e.XMLHttpRequest.prototype.send,
				u = e.XMLHttpRequest.prototype.setRequestHeader;
			((e.XMLHttpRequest.prototype.open = function (f, c) {
				(this && t.set(this, { method: String(f), url: String(c) }), o.apply(this, arguments));
			}),
				(e.XMLHttpRequest.prototype.setRequestHeader = function (f, c) {
					if (this) {
						var d = t.get(this);
						d &&
							((d.headers = d.headers || {}),
							(d.headers[String(f)] = (d.headers[String(f)] || "") + String(c)));
					}
					u.apply(this, arguments);
				}),
				(e.XMLHttpRequest.prototype.send = function (f) {
					var c = this,
						d = t.get(this);
					if (d) {
						var g = a.get(this);
						g &&
							(this.removeEventListener("load", g.load),
							this.removeEventListener("error", g.error));
						var v = Date.now(),
							_ = {
								url: d.url,
								method: d.method,
								startTime: v,
								type: "xmlhttprequest",
								body: f,
								headers: d.headers,
							},
							h = n.start(_),
							l = h.onRequestEnd,
							p = function () {
								return mt(c.getAllResponseHeaders());
							},
							y = function () {
								l({
									endTime: Date.now(),
									status: c.status,
									state: "success",
									headers: p(),
									body: Ve(c),
								});
							},
							T = function () {
								l({ endTime: Date.now(), state: "error", headers: p(), body: Ve(c) });
							};
						(this.addEventListener("load", y),
							this.addEventListener("error", T),
							this && a.set(this, { load: y, error: T }));
					}
					i.apply(this, arguments);
				}),
				(e.__bugsnag_xhr_tracker__ = n));
		}
		return e.__bugsnag_xhr_tracker__;
	}
});
/** @line 2803 */
(function (e, t) {
	if (
		(void 0 === t && (t = {}), "addEventListener" in e.XMLHttpRequest.prototype && "WeakMap" in e)
	) {
		if (!e.__bugsnag_xhr_tracker__) {
			var n = new e_(),
				r = new WeakMap(),
				o = new WeakMap(),
				a = e.XMLHttpRequest.prototype.open,
				i = e.XMLHttpRequest.prototype.send,
				s = e.XMLHttpRequest.prototype.setRequestHeader;
			((e.XMLHttpRequest.prototype.open = function (e, t) {
				(this && r.set(this, { method: String(e), url: String(t) }), a.apply(this, arguments));
			}),
				(e.XMLHttpRequest.prototype.setRequestHeader = function (e, t) {
					if (this) {
						var n = r.get(this);
						n &&
							((n.headers = n.headers || {}),
							(n.headers[String(e)] = (n.headers[String(e)] || "") + String(t)));
					}
					s.apply(this, arguments);
				}),
				(e.XMLHttpRequest.prototype.send = function (e) {
					var t = this,
						a = r.get(this);
					if (a) {
						var s = o.get(this);
						s &&
							(this.removeEventListener("load", s.load),
							this.removeEventListener("error", s.error));
						var u = Date.now(),
							c = {
								url: a.url,
								method: a.method,
								startTime: u,
								type: "xmlhttprequest",
								body: e,
								headers: a.headers,
							},
							l = n.start(c).onRequestEnd,
							f = function () {
								return eE(t.getAllResponseHeaders());
							},
							d = function () {
								l({
									endTime: Date.now(),
									status: t.status,
									state: "success",
									headers: f(),
									body: ew(t),
								});
							},
							g = function () {
								l({ endTime: Date.now(), state: "error", headers: f(), body: ew(t) });
							};
						(this.addEventListener("load", d),
							this.addEventListener("error", g),
							this && o.set(this, { load: d, error: g }));
					}
					i.apply(this, arguments);
				}),
				(e.__bugsnag_xhr_tracker__ = n));
		}
		return e.__bugsnag_xhr_tracker__;
	}
});
/** @line 2817 */
(function open(method, url2) {
	if (this) {
		trackedRequests.set(this, {
			method: String(method),
			url: String(url2),
		});
	}
	originalOpen.apply(this, arguments);
});
/** @line 2827 */
(function setRequestHeader(header, value) {
	if (this) {
		var requestData = trackedRequests.get(this);
		if (requestData) {
			requestData.headers = requestData.headers || {};
			requestData.headers[String(header)] =
				(requestData.headers[String(header)] || "") + String(value);
		}
	}
	originalSetRequestHeader.apply(this, arguments);
});
/** @line 2827 */
(function (f, c) {
	if (this) {
		var d = t.get(this);
		d &&
			((d.headers = d.headers || {}),
			(d.headers[String(f)] = (d.headers[String(f)] || "") + String(c)));
	}
	u.apply(this, arguments);
});
/** @line 2838 */
(function send(body) {
	var _this = this;
	var requestData = trackedRequests.get(this);
	if (requestData) {
		var listeners = requestHandlers.get(this);
		if (listeners) {
			this.removeEventListener("load", listeners.load);
			this.removeEventListener("error", listeners.error);
		}
		var startTime = Date.now();
		var context = {
			url: requestData.url,
			method: requestData.method,
			startTime,
			type: "xmlhttprequest",
			body,
			headers: requestData.headers,
		};
		var _tracker$start = tracker.start(context),
			onRequestEnd = _tracker$start.onRequestEnd;
		var getResponseHeaders = function () {
			return _$xhrHeaderStringToObject_60(_this.getAllResponseHeaders());
		};
		var handleLoad = function () {
			onRequestEnd({
				endTime: Date.now(),
				status: _this.status,
				state: "success",
				headers: getResponseHeaders(),
				body: _$xhrResponseParser_61(_this),
			});
		};
		var handleError = function () {
			onRequestEnd({
				endTime: Date.now(),
				state: "error",
				headers: getResponseHeaders(),
				body: _$xhrResponseParser_61(_this),
			});
		};
		this.addEventListener("load", handleLoad);
		this.addEventListener("error", handleError);
		if (this) {
			requestHandlers.set(this, {
				load: handleLoad,
				error: handleError,
			});
		}
	}
	originalSend.apply(this, arguments);
});
/** @line 2838 */
(function (f) {
	var c = this,
		d = t.get(this);
	if (d) {
		var g = a.get(this);
		g && (this.removeEventListener("load", g.load), this.removeEventListener("error", g.error));
		var v = Date.now(),
			_ = {
				url: d.url,
				method: d.method,
				startTime: v,
				type: "xmlhttprequest",
				body: f,
				headers: d.headers,
			},
			h = n.start(_),
			l = h.onRequestEnd,
			p = function () {
				return mt(c.getAllResponseHeaders());
			},
			y = function () {
				l({ endTime: Date.now(), status: c.status, state: "success", headers: p(), body: Ve(c) });
			},
			T = function () {
				l({ endTime: Date.now(), state: "error", headers: p(), body: Ve(c) });
			};
		(this.addEventListener("load", y),
			this.addEventListener("error", T),
			this && a.set(this, { load: y, error: T }));
	}
	i.apply(this, arguments);
});
/** @line 2838 */
(function (e) {
	var t = this,
		a = r.get(this);
	if (a) {
		var s = o.get(this);
		s && (this.removeEventListener("load", s.load), this.removeEventListener("error", s.error));
		var u = Date.now(),
			c = {
				url: a.url,
				method: a.method,
				startTime: u,
				type: "xmlhttprequest",
				body: e,
				headers: a.headers,
			},
			l = n.start(c).onRequestEnd,
			f = function () {
				return eE(t.getAllResponseHeaders());
			},
			d = function () {
				l({ endTime: Date.now(), status: t.status, state: "success", headers: f(), body: ew(t) });
			},
			g = function () {
				l({ endTime: Date.now(), state: "error", headers: f(), body: ew(t) });
			};
		(this.addEventListener("load", d),
			this.addEventListener("error", g),
			this && o.set(this, { load: d, error: g }));
	}
	i.apply(this, arguments);
});
/** @line 2899 */
(function () {
	global2.XMLHttpRequest.prototype.open = originalOpen;
	global2.XMLHttpRequest.prototype.send = originalSend;
	global2.XMLHttpRequest.prototype.setRequestHeader = originalSetRequestHeader;
	delete global2.__bugsnag_xhr_tracker__;
});
/** @line 2919 */
(function shouldIgnoreUrl(url2, ignoredUrls) {
	if (ignoredUrls === void 0) {
		ignoredUrls = [];
	}
	if (!url2 || typeof url2 !== "string") return true;
	var urlWithoutQuery = url2.replace(/\?.*$/, "");
	return _$includes_23(ignoredUrls, urlWithoutQuery);
});
/** @line 2919 */
(function Ke(e, r) {
	if ((r === void 0 && (r = []), !e || typeof e != "string")) return !0;
	var n = e.replace(/\?.*$/, "");
	return P(r, n);
});
/** @line 2936 */
(function createUrlFilter(client, additionalIgnoredUrls) {
	if (additionalIgnoredUrls === void 0) {
		additionalIgnoredUrls = [];
	}
	var ignoredUrls = [client._config.endpoints.notify, client._config.endpoints.sessions]
		.concat(additionalIgnoredUrls)
		.filter(Boolean);
	return function (url2) {
		return shouldIgnoreUrl(url2, ignoredUrls);
	};
});
/** @line 2936 */
(function bt(e, r) {
	r === void 0 && (r = []);
	var n = [e._config.endpoints.notify, e._config.endpoints.sessions].concat(r).filter(Boolean);
	return function (t) {
		return Ke(t, n);
	};
});
/** @line 2936 */
(function (e, t) {
	void 0 === t && (t = []);
	var n = [e._config.endpoints.notify, e._config.endpoints.sessions].concat(t).filter(Boolean);
	return function (e) {
		var t, r;
		return (
			(t = e),
			void 0 === (r = n) && (r = []),
			!t || "string" != typeof t || c(r, t.replace(/\?.*$/, ""))
		);
	};
});
/** @line 2941 */
(function (e) {
	var t, r;
	return (
		(t = e),
		void 0 === (r = n) && (r = []),
		!t || "string" != typeof t || c(r, t.replace(/\?.*$/, ""))
	);
});
/** @line 2965 */
(function (_ignoredUrls, win) {
	if (_ignoredUrls === void 0) {
		_ignoredUrls = [];
	}
	if (win === void 0) {
		win = window;
	}
	var restoreFunctions = [];
	var plugin = {
		load: function (client) {
			if (!client._isBreadcrumbTypeEnabled("request")) return;
			var requestTrackerPlugin = client.getPlugin("requestTracker");
			if (!requestTrackerPlugin) {
				try {
					var _require = _$requestTracker_55({}),
						createRequestTrackerPlugin = _require.createRequestTrackerPlugin;
					var trackerPlugin = createRequestTrackerPlugin(_ignoredUrls, win);
					client._loadPlugin(trackerPlugin);
					requestTrackerPlugin = client.getPlugin("requestTracker");
				} catch (error) {
					client._logger.warn(
						"Failed to auto-load request tracker, falling back to direct monkey-patching:",
						error.message,
					);
				}
			}
			if (requestTrackerPlugin) {
				return useSharedRequestTracker(requestTrackerPlugin);
			}
			function useSharedRequestTracker(trackerPlugin2) {
				var fetchTracker = trackerPlugin2.fetchTracker,
					xhrTracker = trackerPlugin2.xhrTracker,
					urlFilter = trackerPlugin2.urlFilter,
					getDuration2 = trackerPlugin2.getDuration;
				var handleRequest = function (startContext) {
					if (urlFilter(startContext.url)) return;
					return {
						onRequestEnd: function (response) {
							var duration = getDuration2(startContext.startTime);
							var metadata = {
								method: startContext.method,
								status: response.status,
								url: startContext.url,
								duration,
							};
							var request = startContext.type === "fetch" ? "fetch()" : "XMLHttpRequest";
							if (response.state === "error") {
								client.leaveBreadcrumb(
									request + " error",
									{
										method: startContext.method,
										url: startContext.url,
										duration,
									},
									BREADCRUMB_TYPE,
								);
							} else if (response.status >= 400) {
								client.leaveBreadcrumb(request + " failed", metadata, BREADCRUMB_TYPE);
							} else {
								client.leaveBreadcrumb(request + " succeeded", metadata, BREADCRUMB_TYPE);
							}
						},
					};
				};
				if (fetchTracker) {
					fetchTracker.onStart(handleRequest);
					restoreFunctions.push(fetchTracker._restore);
				}
				if (xhrTracker) {
					xhrTracker.onStart(handleRequest);
					restoreFunctions.push(xhrTracker._restore);
				}
			}
		},
	};
	if (false) {
		plugin.destroy = function () {
			restoreFunctions.forEach(function (fn) {
				return fn();
			});
			restoreFunctions = [];
		};
	}
	return plugin;
});
/** @line 2965 */
(function (e, r) {
	(e === void 0 && (e = []), r === void 0 && (r = window));
	var n = [],
		t = {
			load: function (a) {
				if (!a._isBreadcrumbTypeEnabled("request")) return;
				var o = a.getPlugin("requestTracker");
				if (!o)
					try {
						var i = C({}),
							u = i.createRequestTrackerPlugin,
							s = u(e, r);
						(a._loadPlugin(s), (o = a.getPlugin("requestTracker")));
					} catch (c) {
						a._logger.warn(
							"Failed to auto-load request tracker, falling back to direct monkey-patching:",
							c.message,
						);
					}
				if (o) return f(o);
				function f(c) {
					var d = c.fetchTracker,
						g = c.xhrTracker,
						v = c.urlFilter,
						_ = c.getDuration,
						h = function (l) {
							if (!v(l.url))
								return {
									onRequestEnd: function (p) {
										var y = _(l.startTime),
											T = { method: l.method, status: p.status, url: l.url, duration: y },
											S = l.type === "fetch" ? "fetch()" : "XMLHttpRequest";
										p.state === "error"
											? a.leaveBreadcrumb(
													S + " error",
													{ method: l.method, url: l.url, duration: y },
													he,
												)
											: p.status >= 400
												? a.leaveBreadcrumb(S + " failed", T, he)
												: a.leaveBreadcrumb(S + " succeeded", T, he);
									},
								};
						};
					(d && (d.onStart(h), n.push(d._restore)), g && (g.onStart(h), n.push(g._restore)));
				}
			},
		};
	return t;
});
/** @line 2965 */
(function (e, n) {
	(void 0 === e && (e = []), void 0 === n && (n = window));
	var r = [];
	return {
		load: function (o) {
			if (o._isBreadcrumbTypeEnabled("request")) {
				var a,
					i,
					s,
					u,
					c,
					l,
					f = o.getPlugin("requestTracker");
				if (!f)
					try {
						var d = (0, t({}).createRequestTrackerPlugin)(e, n);
						(o._loadPlugin(d), (f = o.getPlugin("requestTracker")));
					} catch (e) {
						o._logger.warn(
							"Failed to auto-load request tracker, falling back to direct monkey-patching:",
							e.message,
						);
					}
				if (f) {
					return (
						(i = (a = f).fetchTracker),
						(s = a.xhrTracker),
						(u = a.urlFilter),
						(c = a.getDuration),
						(l = function (e) {
							if (!u(e.url))
								return {
									onRequestEnd: function (t) {
										var n = c(e.startTime),
											r = { method: e.method, status: t.status, url: e.url, duration: n },
											a = "fetch" === e.type ? "fetch()" : "XMLHttpRequest";
										"error" === t.state
											? o.leaveBreadcrumb(
													a + " error",
													{ method: e.method, url: e.url, duration: n },
													ex,
												)
											: t.status >= 400
												? o.leaveBreadcrumb(a + " failed", r, ex)
												: o.leaveBreadcrumb(a + " succeeded", r, ex);
									},
								};
						}),
						void (i && (i.onStart(l), r.push(i._restore)), s && (s.onStart(l), r.push(s._restore)))
					);
				}
			}
		},
	};
});
/** @line 2974 */
(function (client) {
	if (!client._isBreadcrumbTypeEnabled("request")) return;
	var requestTrackerPlugin = client.getPlugin("requestTracker");
	if (!requestTrackerPlugin) {
		try {
			var _require = _$requestTracker_55({}),
				createRequestTrackerPlugin = _require.createRequestTrackerPlugin;
			var trackerPlugin = createRequestTrackerPlugin(_ignoredUrls, win);
			client._loadPlugin(trackerPlugin);
			requestTrackerPlugin = client.getPlugin("requestTracker");
		} catch (error) {
			client._logger.warn(
				"Failed to auto-load request tracker, falling back to direct monkey-patching:",
				error.message,
			);
		}
	}
	if (requestTrackerPlugin) {
		return useSharedRequestTracker(requestTrackerPlugin);
	}
	function useSharedRequestTracker(trackerPlugin2) {
		var fetchTracker = trackerPlugin2.fetchTracker,
			xhrTracker = trackerPlugin2.xhrTracker,
			urlFilter = trackerPlugin2.urlFilter,
			getDuration2 = trackerPlugin2.getDuration;
		var handleRequest = function (startContext) {
			if (urlFilter(startContext.url)) return;
			return {
				onRequestEnd: function (response) {
					var duration = getDuration2(startContext.startTime);
					var metadata = {
						method: startContext.method,
						status: response.status,
						url: startContext.url,
						duration,
					};
					var request = startContext.type === "fetch" ? "fetch()" : "XMLHttpRequest";
					if (response.state === "error") {
						client.leaveBreadcrumb(
							request + " error",
							{
								method: startContext.method,
								url: startContext.url,
								duration,
							},
							BREADCRUMB_TYPE,
						);
					} else if (response.status >= 400) {
						client.leaveBreadcrumb(request + " failed", metadata, BREADCRUMB_TYPE);
					} else {
						client.leaveBreadcrumb(request + " succeeded", metadata, BREADCRUMB_TYPE);
					}
				},
			};
		};
		if (fetchTracker) {
			fetchTracker.onStart(handleRequest);
			restoreFunctions.push(fetchTracker._restore);
		}
		if (xhrTracker) {
			xhrTracker.onStart(handleRequest);
			restoreFunctions.push(xhrTracker._restore);
		}
	}
});
/** @line 2974 */
(function (a) {
	if (!a._isBreadcrumbTypeEnabled("request")) return;
	var o = a.getPlugin("requestTracker");
	if (!o)
		try {
			var i = C({}),
				u = i.createRequestTrackerPlugin,
				s = u(e, r);
			(a._loadPlugin(s), (o = a.getPlugin("requestTracker")));
		} catch (c) {
			a._logger.warn(
				"Failed to auto-load request tracker, falling back to direct monkey-patching:",
				c.message,
			);
		}
	if (o) return f(o);
	function f(c) {
		var d = c.fetchTracker,
			g = c.xhrTracker,
			v = c.urlFilter,
			_ = c.getDuration,
			h = function (l) {
				if (!v(l.url))
					return {
						onRequestEnd: function (p) {
							var y = _(l.startTime),
								T = { method: l.method, status: p.status, url: l.url, duration: y },
								S = l.type === "fetch" ? "fetch()" : "XMLHttpRequest";
							p.state === "error"
								? a.leaveBreadcrumb(S + " error", { method: l.method, url: l.url, duration: y }, he)
								: p.status >= 400
									? a.leaveBreadcrumb(S + " failed", T, he)
									: a.leaveBreadcrumb(S + " succeeded", T, he);
						},
					};
			};
		(d && (d.onStart(h), n.push(d._restore)), g && (g.onStart(h), n.push(g._restore)));
	}
});
/** @line 2974 */
(function (o) {
	if (o._isBreadcrumbTypeEnabled("request")) {
		var a,
			i,
			s,
			u,
			c,
			l,
			f = o.getPlugin("requestTracker");
		if (!f)
			try {
				var d = (0, t({}).createRequestTrackerPlugin)(e, n);
				(o._loadPlugin(d), (f = o.getPlugin("requestTracker")));
			} catch (e) {
				o._logger.warn(
					"Failed to auto-load request tracker, falling back to direct monkey-patching:",
					e.message,
				);
			}
		if (f) {
			return (
				(i = (a = f).fetchTracker),
				(s = a.xhrTracker),
				(u = a.urlFilter),
				(c = a.getDuration),
				(l = function (e) {
					if (!u(e.url))
						return {
							onRequestEnd: function (t) {
								var n = c(e.startTime),
									r = { method: e.method, status: t.status, url: e.url, duration: n },
									a = "fetch" === e.type ? "fetch()" : "XMLHttpRequest";
								"error" === t.state
									? o.leaveBreadcrumb(
											a + " error",
											{ method: e.method, url: e.url, duration: n },
											ex,
										)
									: t.status >= 400
										? o.leaveBreadcrumb(a + " failed", r, ex)
										: o.leaveBreadcrumb(a + " succeeded", r, ex);
							},
						};
				}),
				void (i && (i.onStart(l), r.push(i._restore)), s && (s.onStart(l), r.push(s._restore)))
			);
		}
	}
});
/** @line 2995 */
(function useSharedRequestTracker(trackerPlugin2) {
	var fetchTracker = trackerPlugin2.fetchTracker,
		xhrTracker = trackerPlugin2.xhrTracker,
		urlFilter = trackerPlugin2.urlFilter,
		getDuration2 = trackerPlugin2.getDuration;
	var handleRequest = function (startContext) {
		if (urlFilter(startContext.url)) return;
		return {
			onRequestEnd: function (response) {
				var duration = getDuration2(startContext.startTime);
				var metadata = {
					method: startContext.method,
					status: response.status,
					url: startContext.url,
					duration,
				};
				var request = startContext.type === "fetch" ? "fetch()" : "XMLHttpRequest";
				if (response.state === "error") {
					client.leaveBreadcrumb(
						request + " error",
						{
							method: startContext.method,
							url: startContext.url,
							duration,
						},
						BREADCRUMB_TYPE,
					);
				} else if (response.status >= 400) {
					client.leaveBreadcrumb(request + " failed", metadata, BREADCRUMB_TYPE);
				} else {
					client.leaveBreadcrumb(request + " succeeded", metadata, BREADCRUMB_TYPE);
				}
			},
		};
	};
	if (fetchTracker) {
		fetchTracker.onStart(handleRequest);
		restoreFunctions.push(fetchTracker._restore);
	}
	if (xhrTracker) {
		xhrTracker.onStart(handleRequest);
		restoreFunctions.push(xhrTracker._restore);
	}
});
/** @line 2995 */
(function f(c) {
	var d = c.fetchTracker,
		g = c.xhrTracker,
		v = c.urlFilter,
		_ = c.getDuration,
		h = function (l) {
			if (!v(l.url))
				return {
					onRequestEnd: function (p) {
						var y = _(l.startTime),
							T = { method: l.method, status: p.status, url: l.url, duration: y },
							S = l.type === "fetch" ? "fetch()" : "XMLHttpRequest";
						p.state === "error"
							? a.leaveBreadcrumb(S + " error", { method: l.method, url: l.url, duration: y }, he)
							: p.status >= 400
								? a.leaveBreadcrumb(S + " failed", T, he)
								: a.leaveBreadcrumb(S + " succeeded", T, he);
					},
				};
		};
	(d && (d.onStart(h), n.push(d._restore)), g && (g.onStart(h), n.push(g._restore)));
});
/** @line 3000 */
(function (startContext) {
	if (urlFilter(startContext.url)) return;
	return {
		onRequestEnd: function (response) {
			var duration = getDuration2(startContext.startTime);
			var metadata = {
				method: startContext.method,
				status: response.status,
				url: startContext.url,
				duration,
			};
			var request = startContext.type === "fetch" ? "fetch()" : "XMLHttpRequest";
			if (response.state === "error") {
				client.leaveBreadcrumb(
					request + " error",
					{
						method: startContext.method,
						url: startContext.url,
						duration,
					},
					BREADCRUMB_TYPE,
				);
			} else if (response.status >= 400) {
				client.leaveBreadcrumb(request + " failed", metadata, BREADCRUMB_TYPE);
			} else {
				client.leaveBreadcrumb(request + " succeeded", metadata, BREADCRUMB_TYPE);
			}
		},
	};
});
/** @line 3000 */
(function (l) {
	if (!v(l.url))
		return {
			onRequestEnd: function (p) {
				var y = _(l.startTime),
					T = { method: l.method, status: p.status, url: l.url, duration: y },
					S = l.type === "fetch" ? "fetch()" : "XMLHttpRequest";
				p.state === "error"
					? a.leaveBreadcrumb(S + " error", { method: l.method, url: l.url, duration: y }, he)
					: p.status >= 400
						? a.leaveBreadcrumb(S + " failed", T, he)
						: a.leaveBreadcrumb(S + " succeeded", T, he);
			},
		};
});
/** @line 3000 */
(function (e) {
	if (!u(e.url))
		return {
			onRequestEnd: function (t) {
				var n = c(e.startTime),
					r = { method: e.method, status: t.status, url: e.url, duration: n },
					a = "fetch" === e.type ? "fetch()" : "XMLHttpRequest";
				"error" === t.state
					? o.leaveBreadcrumb(a + " error", { method: e.method, url: e.url, duration: n }, ex)
					: t.status >= 400
						? o.leaveBreadcrumb(a + " failed", r, ex)
						: o.leaveBreadcrumb(a + " succeeded", r, ex);
			},
		};
});
/** @line 3003 */
(function (response) {
	var duration = getDuration2(startContext.startTime);
	var metadata = {
		method: startContext.method,
		status: response.status,
		url: startContext.url,
		duration,
	};
	var request = startContext.type === "fetch" ? "fetch()" : "XMLHttpRequest";
	if (response.state === "error") {
		client.leaveBreadcrumb(
			request + " error",
			{
				method: startContext.method,
				url: startContext.url,
				duration,
			},
			BREADCRUMB_TYPE,
		);
	} else if (response.status >= 400) {
		client.leaveBreadcrumb(request + " failed", metadata, BREADCRUMB_TYPE);
	} else {
		client.leaveBreadcrumb(request + " succeeded", metadata, BREADCRUMB_TYPE);
	}
});
/** @line 3003 */
(function (p) {
	var y = _(l.startTime),
		T = { method: l.method, status: p.status, url: l.url, duration: y },
		S = l.type === "fetch" ? "fetch()" : "XMLHttpRequest";
	p.state === "error"
		? a.leaveBreadcrumb(S + " error", { method: l.method, url: l.url, duration: y }, he)
		: p.status >= 400
			? a.leaveBreadcrumb(S + " failed", T, he)
			: a.leaveBreadcrumb(S + " succeeded", T, he);
});
/** @line 3003 */
(function (t) {
	var n = c(e.startTime),
		r = { method: e.method, status: t.status, url: e.url, duration: n },
		a = "fetch" === e.type ? "fetch()" : "XMLHttpRequest";
	"error" === t.state
		? o.leaveBreadcrumb(a + " error", { method: e.method, url: e.url, duration: n }, ex)
		: t.status >= 400
			? o.leaveBreadcrumb(a + " failed", r, ex)
			: o.leaveBreadcrumb(a + " succeeded", r, ex);
});
/** @line 3057 */
(function (client) {
	if (!("addEventListener" in win)) return;
	if (!client._isBreadcrumbTypeEnabled("navigation")) return;
	var drop = function (name2) {
		return function () {
			return client.leaveBreadcrumb(name2, {}, "navigation");
		};
	};
	win.addEventListener("pagehide", drop("Page hidden"), true);
	win.addEventListener("pageshow", drop("Page shown"), true);
	win.addEventListener("load", drop("Page loaded"), true);
	win.document.addEventListener("DOMContentLoaded", drop("DOMContentLoaded"), true);
	win.addEventListener("load", function () {
		return win.addEventListener("popstate", drop("Navigated back"), true);
	});
	win.addEventListener(
		"hashchange",
		function (event) {
			var metadata = event.oldURL
				? {
						from: relativeLocation(event.oldURL, win),
						to: relativeLocation(event.newURL, win),
						state: getCurrentState(win),
					}
				: {
						to: relativeLocation(win.location.href, win),
					};
			client.leaveBreadcrumb("Hash changed", metadata, "navigation");
		},
		true,
	);
	if (win.history.pushState) wrapHistoryFn(client, win.history, "pushState", win, true);
	if (win.history.replaceState) wrapHistoryFn(client, win.history, "replaceState", win);
});
/** @line 3057 */
(function (n) {
	if ("addEventListener" in e && n._isBreadcrumbTypeEnabled("navigation")) {
		var t = function (a) {
			return function () {
				return n.leaveBreadcrumb(a, {}, "navigation");
			};
		};
		(e.addEventListener("pagehide", t("Page hidden"), !0),
			e.addEventListener("pageshow", t("Page shown"), !0),
			e.addEventListener("load", t("Page loaded"), !0),
			e.document.addEventListener("DOMContentLoaded", t("DOMContentLoaded"), !0),
			e.addEventListener("load", function () {
				return e.addEventListener("popstate", t("Navigated back"), !0);
			}),
			e.addEventListener(
				"hashchange",
				function (a) {
					var o = a.oldURL
						? { from: Y(a.oldURL, e), to: Y(a.newURL, e), state: ze(e) }
						: { to: Y(e.location.href, e) };
					n.leaveBreadcrumb("Hash changed", o, "navigation");
				},
				!0,
			),
			e.history.pushState && Je(n, e.history, "pushState", e, !0),
			e.history.replaceState && Je(n, e.history, "replaceState", e));
	}
});
/** @line 3079 */
(function (event) {
	var metadata = event.oldURL
		? {
				from: relativeLocation(event.oldURL, win),
				to: relativeLocation(event.newURL, win),
				state: getCurrentState(win),
			}
		: {
				to: relativeLocation(win.location.href, win),
			};
	client.leaveBreadcrumb("Hash changed", metadata, "navigation");
});
/** @line 3118 */
(function (url2, win) {
	var a = win.document.createElement("A");
	a.href = url2;
	return "" + a.pathname + a.search + a.hash;
});
/** @line 3118 */
(function (e, r) {
	var n = r.document.createElement("A");
	return ((n.href = e), "" + n.pathname + n.search + n.hash);
});
/** @line 3123 */
(function (win, state, title, url2) {
	var currentPath = relativeLocation(win.location.href, win);
	return {
		title,
		state,
		prevState: getCurrentState(win),
		to: url2 || currentPath,
		from: currentPath,
	};
});
/** @line 3133 */
(function (client, target, fn, win, resetEventCount) {
	if (resetEventCount === void 0) {
		resetEventCount = false;
	}
	var orig = target[fn];
	target[fn] = function (state, title, url2) {
		client.leaveBreadcrumb(
			"History " + fn,
			stateChangeToMetadata(win, state, title, url2),
			"navigation",
		);
		if (resetEventCount && typeof client.resetEventCount === "function") client.resetEventCount();
		orig.apply(target, [state, title].concat(url2 !== void 0 ? url2 : []));
	};
	if (false) {
		target[fn]._restore = function () {
			target[fn] = orig;
		};
	}
});
/** @line 3133 */
(function (e, r, n, t, a) {
	a === void 0 && (a = !1);
	var o = r[n];
	r[n] = function (i, u, s) {
		(e.leaveBreadcrumb("History " + n, Tt(t, i, u, s), "navigation"),
			a && typeof e.resetEventCount == "function" && e.resetEventCount(),
			o.apply(r, [i, u].concat(s !== void 0 ? s : [])));
	};
});
/** @line 3133 */
(function (e, t, n, r, o) {
	void 0 === o && (o = !1);
	var a = t[n];
	t[n] = function (i, s, u) {
		(e.leaveBreadcrumb("History " + n, eT(r, i, s, u), "navigation"),
			o && "function" == typeof e.resetEventCount && e.resetEventCount(),
			a.apply(t, [i, s].concat(void 0 !== u ? u : [])));
	};
});
/** @line 3138 */
(function (state, title, url2) {
	client.leaveBreadcrumb(
		"History " + fn,
		stateChangeToMetadata(win, state, title, url2),
		"navigation",
	);
	if (resetEventCount && typeof client.resetEventCount === "function") client.resetEventCount();
	orig.apply(target, [state, title].concat(url2 !== void 0 ? url2 : []));
});
/** @line 3138 */
(function (i, u, s) {
	(e.leaveBreadcrumb("History " + n, Tt(t, i, u, s), "navigation"),
		a && typeof e.resetEventCount == "function" && e.resetEventCount(),
		o.apply(r, [i, u].concat(s !== void 0 ? s : [])));
});
/** @line 3138 */
(function (i, s, u) {
	(e.leaveBreadcrumb("History " + n, eT(r, i, s, u), "navigation"),
		o && "function" == typeof e.resetEventCount && e.resetEventCount(),
		a.apply(t, [i, s].concat(void 0 !== u ? u : [])));
});
/** @line 3161 */
(function (win) {
	if (win === void 0) {
		win = window;
	}
	return {
		load: function (client) {
			if (!("addEventListener" in win)) return;
			if (!client._isBreadcrumbTypeEnabled("user")) return;
			win.addEventListener(
				"click",
				function (event) {
					var targetText, targetSelector;
					try {
						targetText = getNodeText(event.target);
						targetSelector = getNodeSelector(event.target, win);
					} catch (e) {
						targetText = "[hidden]";
						targetSelector = "[hidden]";
						client._logger.error(
							"Cross domain error when tracking click event. See docs: https://tinyurl.com/yy3rn63z",
						);
					}
					client.leaveBreadcrumb(
						"UI click",
						{
							targetText,
							targetSelector,
						},
						"user",
					);
				},
				true,
			);
		},
	};
});
/** @line 3161 */
(function (e) {
	return (
		e === void 0 && (e = window),
		{
			load: function (r) {
				"addEventListener" in e &&
					r._isBreadcrumbTypeEnabled("user") &&
					e.addEventListener(
						"click",
						function (n) {
							var t, a;
							try {
								((t = wt(n.target)), (a = We(n.target, e)));
							} catch {
								((t = "[hidden]"),
									(a = "[hidden]"),
									r._logger.error(
										"Cross domain error when tracking click event. See docs: https://tinyurl.com/yy3rn63z",
									));
							}
							r.leaveBreadcrumb("UI click", { targetText: t, targetSelector: a }, "user");
						},
						!0,
					);
			},
		}
	);
});
/** @line 3166 */
(function (client) {
	if (!("addEventListener" in win)) return;
	if (!client._isBreadcrumbTypeEnabled("user")) return;
	win.addEventListener(
		"click",
		function (event) {
			var targetText, targetSelector;
			try {
				targetText = getNodeText(event.target);
				targetSelector = getNodeSelector(event.target, win);
			} catch (e) {
				targetText = "[hidden]";
				targetSelector = "[hidden]";
				client._logger.error(
					"Cross domain error when tracking click event. See docs: https://tinyurl.com/yy3rn63z",
				);
			}
			client.leaveBreadcrumb(
				"UI click",
				{
					targetText,
					targetSelector,
				},
				"user",
			);
		},
		true,
	);
});
/** @line 3166 */
(function (r) {
	"addEventListener" in e &&
		r._isBreadcrumbTypeEnabled("user") &&
		e.addEventListener(
			"click",
			function (n) {
				var t, a;
				try {
					((t = wt(n.target)), (a = We(n.target, e)));
				} catch {
					((t = "[hidden]"),
						(a = "[hidden]"),
						r._logger.error(
							"Cross domain error when tracking click event. See docs: https://tinyurl.com/yy3rn63z",
						));
				}
				r.leaveBreadcrumb("UI click", { targetText: t, targetSelector: a }, "user");
			},
			!0,
		);
});
/** @line 3166 */
(function (e) {
	"addEventListener" in l &&
		e._isBreadcrumbTypeEnabled("user") &&
		l.addEventListener(
			"click",
			function (t) {
				var n, r, o, a;
				try {
					((a = (o = t.target).textContent || o.innerText || "") ||
						("submit" !== o.type && "button" !== o.type) ||
						(a = o.value),
						(n = (a = a.replace(eP, "$1")).length > 140 ? a.slice(0, 135) + "(...)" : a),
						(r = (function e(t, n) {
							var r = [t.tagName];
							if (
								(t.id && r.push("#" + t.id),
								t.className && t.className.length && r.push("." + t.className.split(" ").join(".")),
								!n.document.querySelectorAll || !Array.prototype.indexOf)
							)
								return r.join("");
							try {
								if (1 === n.document.querySelectorAll(r.join("")).length) return r.join("");
							} catch (e) {
								return r.join("");
							}
							if (t.parentNode.childNodes.length > 1) {
								var o = Array.prototype.indexOf.call(t.parentNode.childNodes, t) + 1;
								r.push(":nth-child(" + o + ")");
							}
							return 1 === n.document.querySelectorAll(r.join("")).length
								? r.join("")
								: t.parentNode
									? e(t.parentNode, n) + " > " + r.join("")
									: r.join("");
						})(t.target, l)));
				} catch (t) {
					((n = "[hidden]"),
						(r = "[hidden]"),
						e._logger.error(
							"Cross domain error when tracking click event. See docs: https://tinyurl.com/yy3rn63z",
						));
				}
				e.leaveBreadcrumb("UI click", { targetText: n, targetSelector: r }, "user");
			},
			!0,
		);
});
/** @line 3169 */
(function (event) {
	var targetText, targetSelector;
	try {
		targetText = getNodeText(event.target);
		targetSelector = getNodeSelector(event.target, win);
	} catch (e) {
		targetText = "[hidden]";
		targetSelector = "[hidden]";
		client._logger.error(
			"Cross domain error when tracking click event. See docs: https://tinyurl.com/yy3rn63z",
		);
	}
	client.leaveBreadcrumb(
		"UI click",
		{
			targetText,
			targetSelector,
		},
		"user",
	);
});
/** @line 3169 */
(function (n) {
	var t, a;
	try {
		((t = wt(n.target)), (a = We(n.target, e)));
	} catch {
		((t = "[hidden]"),
			(a = "[hidden]"),
			r._logger.error(
				"Cross domain error when tracking click event. See docs: https://tinyurl.com/yy3rn63z",
			));
	}
	r.leaveBreadcrumb("UI click", { targetText: t, targetSelector: a }, "user");
});
/** @line 3169 */
(function (t) {
	var n, r, o, a;
	try {
		((a = (o = t.target).textContent || o.innerText || "") ||
			("submit" !== o.type && "button" !== o.type) ||
			(a = o.value),
			(n = (a = a.replace(eP, "$1")).length > 140 ? a.slice(0, 135) + "(...)" : a),
			(r = (function e(t, n) {
				var r = [t.tagName];
				if (
					(t.id && r.push("#" + t.id),
					t.className && t.className.length && r.push("." + t.className.split(" ").join(".")),
					!n.document.querySelectorAll || !Array.prototype.indexOf)
				)
					return r.join("");
				try {
					if (1 === n.document.querySelectorAll(r.join("")).length) return r.join("");
				} catch (e) {
					return r.join("");
				}
				if (t.parentNode.childNodes.length > 1) {
					var o = Array.prototype.indexOf.call(t.parentNode.childNodes, t) + 1;
					r.push(":nth-child(" + o + ")");
				}
				return 1 === n.document.querySelectorAll(r.join("")).length
					? r.join("")
					: t.parentNode
						? e(t.parentNode, n) + " > " + r.join("")
						: r.join("");
			})(t.target, l)));
	} catch (t) {
		((n = "[hidden]"),
			(r = "[hidden]"),
			e._logger.error(
				"Cross domain error when tracking click event. See docs: https://tinyurl.com/yy3rn63z",
			));
	}
	e.leaveBreadcrumb("UI click", { targetText: n, targetSelector: r }, "user");
});
/** @line 3188 */
(function getNodeText(el) {
	var text = el.textContent || el.innerText || "";
	if (!text && (el.type === "submit" || el.type === "button")) {
		text = el.value;
	}
	text = text.replace(trim, "$1");
	if (text.length > 140) {
		return text.slice(0, 135) + "(...)";
	}
	return text;
});
/** @line 3188 */
(function wt(e) {
	var r = e.textContent || e.innerText || "";
	return (
		!r && (e.type === "submit" || e.type === "button") && (r = e.value),
		(r = r.replace(Nt, "$1")),
		r.length > 140 ? r.slice(0, 135) + "(...)" : r
	);
});
/** @line 3201 */
(function getNodeSelector(el, win) {
	var parts = [el.tagName];
	if (el.id) parts.push("#" + el.id);
	if (el.className && el.className.length) parts.push("." + el.className.split(" ").join("."));
	if (!win.document.querySelectorAll || !Array.prototype.indexOf) return parts.join("");
	try {
		if (win.document.querySelectorAll(parts.join("")).length === 1) return parts.join("");
	} catch (e) {
		return parts.join("");
	}
	if (el.parentNode.childNodes.length > 1) {
		var index = Array.prototype.indexOf.call(el.parentNode.childNodes, el) + 1;
		parts.push(":nth-child(" + index + ")");
	}
	if (win.document.querySelectorAll(parts.join("")).length === 1) return parts.join("");
	if (el.parentNode) return getNodeSelector(el.parentNode, win) + " > " + parts.join("");
	return parts.join("");
});
/** @line 3201 */
(function We(e, r) {
	var n = [e.tagName];
	if (
		(e.id && n.push("#" + e.id),
		e.className && e.className.length && n.push("." + e.className.split(" ").join(".")),
		!r.document.querySelectorAll || !Array.prototype.indexOf)
	)
		return n.join("");
	try {
		if (r.document.querySelectorAll(n.join("")).length === 1) return n.join("");
	} catch {
		return n.join("");
	}
	if (e.parentNode.childNodes.length > 1) {
		var t = Array.prototype.indexOf.call(e.parentNode.childNodes, e) + 1;
		n.push(":nth-child(" + t + ")");
	}
	return r.document.querySelectorAll(n.join("")).length === 1
		? n.join("")
		: e.parentNode
			? We(e.parentNode, r) + " > " + n.join("")
			: n.join("");
});
/** @line 3229 */
(function (doc, win) {
	if (doc === void 0) {
		doc = document;
	}
	if (win === void 0) {
		win = window;
	}
	return {
		load: function (client) {
			if (!client._config.trackInlineScripts) return;
			var originalLocation = win.location.href;
			var html = "";
			var isOldIe = !!doc.attachEvent;
			var DOMContentLoaded = isOldIe ? doc.readyState === "complete" : doc.readyState !== "loading";
			var getHtml = function () {
				return doc.documentElement.outerHTML;
			};
			html = getHtml();
			var prev = doc.onreadystatechange;
			doc.onreadystatechange = function () {
				if (doc.readyState === "interactive") {
					html = getHtml();
					DOMContentLoaded = true;
				}
				try {
					prev.apply(this, arguments);
				} catch (e) {}
			};
			var _lastScript = null;
			var updateLastScript = function (script) {
				_lastScript = script;
			};
			var getCurrentScript = function () {
				var script = doc.currentScript || _lastScript;
				if (!script && !DOMContentLoaded) {
					var scripts = doc.scripts || doc.getElementsByTagName("script");
					script = scripts[scripts.length - 1];
				}
				return script;
			};
			var addSurroundingCode = function (lineNumber) {
				if (!DOMContentLoaded || !html) html = getHtml();
				var htmlLines = ["<!-- DOC START -->"].concat(html.split("\n"));
				var zeroBasedLine = lineNumber - 1;
				var start = Math.max(zeroBasedLine - 3, 0);
				var end = Math.min(zeroBasedLine + 3, htmlLines.length);
				return _$reduce_27(
					htmlLines.slice(start, end),
					function (accum, line, i) {
						accum[start + 1 + i] =
							line.length <= MAX_LINE_LENGTH ? line : line.substr(0, MAX_LINE_LENGTH);
						return accum;
					},
					{},
				);
			};
			client.addOnError(function (event) {
				event.errors[0].stacktrace = _$filter_22(event.errors[0].stacktrace, function (f) {
					return !/__trace__$/.test(f.method);
				});
				var frame = event.errors[0].stacktrace[0];
				var cleanUrl = function (url2) {
					return url2.replace(/#.*$/, "").replace(/\?.*$/, "");
				};
				if (frame && frame.file && cleanUrl(frame.file) !== cleanUrl(originalLocation)) return;
				var currentScript = getCurrentScript();
				if (currentScript) {
					var content = currentScript.innerHTML;
					event.addMetadata(
						"script",
						"content",
						content.length <= MAX_SCRIPT_LENGTH ? content : content.substr(0, MAX_SCRIPT_LENGTH),
					);
					if (frame && frame.lineNumber) {
						frame.code = addSurroundingCode(frame.lineNumber);
					}
				}
			}, true);
			var _map = _$map_26(
					["setTimeout", "setInterval", "setImmediate", "requestAnimationFrame"],
					function (fn) {
						return __proxy(win, fn, function (original) {
							return __traceOriginalScript(original, function (args) {
								return {
									get: function () {
										return args[0];
									},
									replace: function (fn2) {
										args[0] = fn2;
									},
								};
							});
						});
					},
				),
				_setTimeout = _map[0];
			_$map_26(
				[
					"EventTarget",
					"Window",
					"Node",
					"ApplicationCache",
					"AudioTrackList",
					"ChannelMergerNode",
					"CryptoOperation",
					"EventSource",
					"FileReader",
					"HTMLUnknownElement",
					"IDBDatabase",
					"IDBRequest",
					"IDBTransaction",
					"KeyOperation",
					"MediaController",
					"MessagePort",
					"ModalWindow",
					"Notification",
					"SVGElementInstance",
					"Screen",
					"TextTrack",
					"TextTrackCue",
					"TextTrackList",
					"WebSocket",
					"WebSocketWorker",
					"Worker",
					"XMLHttpRequest",
					"XMLHttpRequestEventTarget",
					"XMLHttpRequestUpload",
					"MediaSource",
					"MediaRecorder",
					"MediaStream",
					"ServiceWorker",
					"ServiceWorkerContainer",
					"ServiceWorkerRegistration",
					"BroadcastChannel",
					"RTCPeerConnection",
					"RTCDataChannel",
					"AbortSignal",
					"MediaQueryList",
					"ShadowRoot",
					"FontFaceSet",
					"Animation",
					"PermissionStatus",
					"PaymentRequest",
					"VideoTrackList",
				],
				function (o) {
					if (
						!win[o] ||
						!win[o].prototype ||
						!Object.prototype.hasOwnProperty.call(win[o].prototype, "addEventListener")
					)
						return;
					__proxy(win[o].prototype, "addEventListener", function (original) {
						return __traceOriginalScript(original, eventTargetCallbackAccessor);
					});
					__proxy(win[o].prototype, "removeEventListener", function (original) {
						return __traceOriginalScript(original, eventTargetCallbackAccessor, true);
					});
				},
			);
			function __traceOriginalScript(fn, callbackAccessor, alsoCallOriginal) {
				if (alsoCallOriginal === void 0) {
					alsoCallOriginal = false;
				}
				return function () {
					for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
						args[_key] = arguments[_key];
					}
					try {
						var cba = callbackAccessor(args);
						var cb = cba.get();
						if (alsoCallOriginal) fn.apply(this, args);
						if (typeof cb !== "function") return fn.apply(this, args);
						if (cb.__trace__) {
							cba.replace(cb.__trace__);
						} else {
							var script = getCurrentScript();
							cb.__trace__ = function __trace__() {
								updateLastScript(script);
								_setTimeout(function () {
									updateLastScript(null);
								}, 0);
								for (
									var _len2 = arguments.length, cbArgs = new Array(_len2), _key2 = 0;
									_key2 < _len2;
									_key2++
								) {
									cbArgs[_key2] = arguments[_key2];
								}
								var ret = cb.apply(this, cbArgs);
								updateLastScript(null);
								return ret;
							};
							cb.__trace__.__trace__ = cb.__trace__;
							cba.replace(cb.__trace__);
						}
					} catch (e) {}
					if (fn.apply) return fn.apply(this, args);
					switch (args.length) {
						case 1:
							return fn(args[0]);
						case 2:
							return fn(args[0], args[1]);
						default:
							return fn();
					}
				};
			}
		},
		configSchema: {
			trackInlineScripts: {
				validate: function (value) {
					return value === true || value === false;
				},
				defaultValue: function () {
					return true;
				},
				message: "should be true|false",
			},
		},
	};
});
/** @line 3229 */
(function (e, r) {
	return (
		e === void 0 && (e = document),
		r === void 0 && (r = window),
		{
			load: function (n) {
				if (!n._config.trackInlineScripts) return;
				var t = r.location.href,
					a = "",
					o = !!e.attachEvent,
					i = o ? e.readyState === "complete" : e.readyState !== "loading",
					u = function () {
						return e.documentElement.outerHTML;
					};
				a = u();
				var s = e.onreadystatechange;
				e.onreadystatechange = function () {
					e.readyState === "interactive" && ((a = u()), (i = !0));
					try {
						s.apply(this, arguments);
					} catch {}
				};
				var f = null,
					c = function (l) {
						f = l;
					},
					d = function () {
						var l = e.currentScript || f;
						if (!l && !i) {
							var p = e.scripts || e.getElementsByTagName("script");
							l = p[p.length - 1];
						}
						return l;
					},
					g = function (l) {
						(!i || !a) && (a = u());
						var p = ["<!-- DOC START -->"].concat(
								a.split(`
`),
							),
							y = l - 1,
							T = Math.max(y - 3, 0),
							S = Math.min(y + 3, p.length);
						return x(
							p.slice(T, S),
							function (w, D, $) {
								return ((w[T + 1 + $] = D.length <= Ye ? D : D.substr(0, Ye)), w);
							},
							{},
						);
					};
				n.addOnError(function (l) {
					l.errors[0].stacktrace = O(l.errors[0].stacktrace, function (w) {
						return !/__trace__$/.test(w.method);
					});
					var p = l.errors[0].stacktrace[0],
						y = function (w) {
							return w.replace(/#.*$/, "").replace(/\?.*$/, "");
						};
					if (!(p && p.file && y(p.file) !== y(t))) {
						var T = d();
						if (T) {
							var S = T.innerHTML;
							(l.addMetadata("script", "content", S.length <= Qe ? S : S.substr(0, Qe)),
								p && p.lineNumber && (p.code = g(p.lineNumber)));
						}
					}
				}, !0);
				var v = R(
						["setTimeout", "setInterval", "setImmediate", "requestAnimationFrame"],
						function (l) {
							return pe(r, l, function (p) {
								return h(p, function (y) {
									return {
										get: function () {
											return y[0];
										},
										replace: function (T) {
											y[0] = T;
										},
									};
								});
							});
						},
					),
					_ = v[0];
				R(
					[
						"EventTarget",
						"Window",
						"Node",
						"ApplicationCache",
						"AudioTrackList",
						"ChannelMergerNode",
						"CryptoOperation",
						"EventSource",
						"FileReader",
						"HTMLUnknownElement",
						"IDBDatabase",
						"IDBRequest",
						"IDBTransaction",
						"KeyOperation",
						"MediaController",
						"MessagePort",
						"ModalWindow",
						"Notification",
						"SVGElementInstance",
						"Screen",
						"TextTrack",
						"TextTrackCue",
						"TextTrackList",
						"WebSocket",
						"WebSocketWorker",
						"Worker",
						"XMLHttpRequest",
						"XMLHttpRequestEventTarget",
						"XMLHttpRequestUpload",
						"MediaSource",
						"MediaRecorder",
						"MediaStream",
						"ServiceWorker",
						"ServiceWorkerContainer",
						"ServiceWorkerRegistration",
						"BroadcastChannel",
						"RTCPeerConnection",
						"RTCDataChannel",
						"AbortSignal",
						"MediaQueryList",
						"ShadowRoot",
						"FontFaceSet",
						"Animation",
						"PermissionStatus",
						"PaymentRequest",
						"VideoTrackList",
					],
					function (l) {
						!r[l] ||
							!r[l].prototype ||
							!Object.prototype.hasOwnProperty.call(r[l].prototype, "addEventListener") ||
							(pe(r[l].prototype, "addEventListener", function (p) {
								return h(p, Ze);
							}),
							pe(r[l].prototype, "removeEventListener", function (p) {
								return h(p, Ze, !0);
							}));
					},
				);
				function h(l, p, y) {
					return (
						y === void 0 && (y = !1),
						function () {
							for (var T = arguments.length, S = new Array(T), w = 0; w < T; w++)
								S[w] = arguments[w];
							try {
								var D = p(S),
									$ = D.get();
								if ((y && l.apply(this, S), typeof $ != "function")) return l.apply(this, S);
								if ($.__trace__) D.replace($.__trace__);
								else {
									var me = d();
									(($.__trace__ = function () {
										(c(me),
											_(function () {
												c(null);
											}, 0));
										for (var nr = arguments.length, ar = new Array(nr), Q = 0; Q < nr; Q++)
											ar[Q] = arguments[Q];
										var At = $.apply(this, ar);
										return (c(null), At);
									}),
										($.__trace__.__trace__ = $.__trace__),
										D.replace($.__trace__));
								}
							} catch {}
							if (l.apply) return l.apply(this, S);
							switch (S.length) {
								case 1:
									return l(S[0]);
								case 2:
									return l(S[0], S[1]);
								default:
									return l();
							}
						}
					);
				}
			},
			configSchema: {
				trackInlineScripts: {
					validate: function (n) {
						return n === !0 || n === !1;
					},
					defaultValue: function () {
						return !0;
					},
					message: "should be true|false",
				},
			},
		}
	);
});
/** @line 3237 */
(function (client) {
	if (!client._config.trackInlineScripts) return;
	var originalLocation = win.location.href;
	var html = "";
	var isOldIe = !!doc.attachEvent;
	var DOMContentLoaded = isOldIe ? doc.readyState === "complete" : doc.readyState !== "loading";
	var getHtml = function () {
		return doc.documentElement.outerHTML;
	};
	html = getHtml();
	var prev = doc.onreadystatechange;
	doc.onreadystatechange = function () {
		if (doc.readyState === "interactive") {
			html = getHtml();
			DOMContentLoaded = true;
		}
		try {
			prev.apply(this, arguments);
		} catch (e) {}
	};
	var _lastScript = null;
	var updateLastScript = function (script) {
		_lastScript = script;
	};
	var getCurrentScript = function () {
		var script = doc.currentScript || _lastScript;
		if (!script && !DOMContentLoaded) {
			var scripts = doc.scripts || doc.getElementsByTagName("script");
			script = scripts[scripts.length - 1];
		}
		return script;
	};
	var addSurroundingCode = function (lineNumber) {
		if (!DOMContentLoaded || !html) html = getHtml();
		var htmlLines = ["<!-- DOC START -->"].concat(html.split("\n"));
		var zeroBasedLine = lineNumber - 1;
		var start = Math.max(zeroBasedLine - 3, 0);
		var end = Math.min(zeroBasedLine + 3, htmlLines.length);
		return _$reduce_27(
			htmlLines.slice(start, end),
			function (accum, line, i) {
				accum[start + 1 + i] =
					line.length <= MAX_LINE_LENGTH ? line : line.substr(0, MAX_LINE_LENGTH);
				return accum;
			},
			{},
		);
	};
	client.addOnError(function (event) {
		event.errors[0].stacktrace = _$filter_22(event.errors[0].stacktrace, function (f) {
			return !/__trace__$/.test(f.method);
		});
		var frame = event.errors[0].stacktrace[0];
		var cleanUrl = function (url2) {
			return url2.replace(/#.*$/, "").replace(/\?.*$/, "");
		};
		if (frame && frame.file && cleanUrl(frame.file) !== cleanUrl(originalLocation)) return;
		var currentScript = getCurrentScript();
		if (currentScript) {
			var content = currentScript.innerHTML;
			event.addMetadata(
				"script",
				"content",
				content.length <= MAX_SCRIPT_LENGTH ? content : content.substr(0, MAX_SCRIPT_LENGTH),
			);
			if (frame && frame.lineNumber) {
				frame.code = addSurroundingCode(frame.lineNumber);
			}
		}
	}, true);
	var _map = _$map_26(
			["setTimeout", "setInterval", "setImmediate", "requestAnimationFrame"],
			function (fn) {
				return __proxy(win, fn, function (original) {
					return __traceOriginalScript(original, function (args) {
						return {
							get: function () {
								return args[0];
							},
							replace: function (fn2) {
								args[0] = fn2;
							},
						};
					});
				});
			},
		),
		_setTimeout = _map[0];
	_$map_26(
		[
			"EventTarget",
			"Window",
			"Node",
			"ApplicationCache",
			"AudioTrackList",
			"ChannelMergerNode",
			"CryptoOperation",
			"EventSource",
			"FileReader",
			"HTMLUnknownElement",
			"IDBDatabase",
			"IDBRequest",
			"IDBTransaction",
			"KeyOperation",
			"MediaController",
			"MessagePort",
			"ModalWindow",
			"Notification",
			"SVGElementInstance",
			"Screen",
			"TextTrack",
			"TextTrackCue",
			"TextTrackList",
			"WebSocket",
			"WebSocketWorker",
			"Worker",
			"XMLHttpRequest",
			"XMLHttpRequestEventTarget",
			"XMLHttpRequestUpload",
			"MediaSource",
			"MediaRecorder",
			"MediaStream",
			"ServiceWorker",
			"ServiceWorkerContainer",
			"ServiceWorkerRegistration",
			"BroadcastChannel",
			"RTCPeerConnection",
			"RTCDataChannel",
			"AbortSignal",
			"MediaQueryList",
			"ShadowRoot",
			"FontFaceSet",
			"Animation",
			"PermissionStatus",
			"PaymentRequest",
			"VideoTrackList",
		],
		function (o) {
			if (
				!win[o] ||
				!win[o].prototype ||
				!Object.prototype.hasOwnProperty.call(win[o].prototype, "addEventListener")
			)
				return;
			__proxy(win[o].prototype, "addEventListener", function (original) {
				return __traceOriginalScript(original, eventTargetCallbackAccessor);
			});
			__proxy(win[o].prototype, "removeEventListener", function (original) {
				return __traceOriginalScript(original, eventTargetCallbackAccessor, true);
			});
		},
	);
	function __traceOriginalScript(fn, callbackAccessor, alsoCallOriginal) {
		if (alsoCallOriginal === void 0) {
			alsoCallOriginal = false;
		}
		return function () {
			for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
				args[_key] = arguments[_key];
			}
			try {
				var cba = callbackAccessor(args);
				var cb = cba.get();
				if (alsoCallOriginal) fn.apply(this, args);
				if (typeof cb !== "function") return fn.apply(this, args);
				if (cb.__trace__) {
					cba.replace(cb.__trace__);
				} else {
					var script = getCurrentScript();
					cb.__trace__ = function __trace__() {
						updateLastScript(script);
						_setTimeout(function () {
							updateLastScript(null);
						}, 0);
						for (
							var _len2 = arguments.length, cbArgs = new Array(_len2), _key2 = 0;
							_key2 < _len2;
							_key2++
						) {
							cbArgs[_key2] = arguments[_key2];
						}
						var ret = cb.apply(this, cbArgs);
						updateLastScript(null);
						return ret;
					};
					cb.__trace__.__trace__ = cb.__trace__;
					cba.replace(cb.__trace__);
				}
			} catch (e) {}
			if (fn.apply) return fn.apply(this, args);
			switch (args.length) {
				case 1:
					return fn(args[0]);
				case 2:
					return fn(args[0], args[1]);
				default:
					return fn();
			}
		};
	}
});
/** @line 3237 */
(function (n) {
	if (!n._config.trackInlineScripts) return;
	var t = r.location.href,
		a = "",
		o = !!e.attachEvent,
		i = o ? e.readyState === "complete" : e.readyState !== "loading",
		u = function () {
			return e.documentElement.outerHTML;
		};
	a = u();
	var s = e.onreadystatechange;
	e.onreadystatechange = function () {
		e.readyState === "interactive" && ((a = u()), (i = !0));
		try {
			s.apply(this, arguments);
		} catch {}
	};
	var f = null,
		c = function (l) {
			f = l;
		},
		d = function () {
			var l = e.currentScript || f;
			if (!l && !i) {
				var p = e.scripts || e.getElementsByTagName("script");
				l = p[p.length - 1];
			}
			return l;
		},
		g = function (l) {
			(!i || !a) && (a = u());
			var p = ["<!-- DOC START -->"].concat(
					a.split(`
`),
				),
				y = l - 1,
				T = Math.max(y - 3, 0),
				S = Math.min(y + 3, p.length);
			return x(
				p.slice(T, S),
				function (w, D, $) {
					return ((w[T + 1 + $] = D.length <= Ye ? D : D.substr(0, Ye)), w);
				},
				{},
			);
		};
	n.addOnError(function (l) {
		l.errors[0].stacktrace = O(l.errors[0].stacktrace, function (w) {
			return !/__trace__$/.test(w.method);
		});
		var p = l.errors[0].stacktrace[0],
			y = function (w) {
				return w.replace(/#.*$/, "").replace(/\?.*$/, "");
			};
		if (!(p && p.file && y(p.file) !== y(t))) {
			var T = d();
			if (T) {
				var S = T.innerHTML;
				(l.addMetadata("script", "content", S.length <= Qe ? S : S.substr(0, Qe)),
					p && p.lineNumber && (p.code = g(p.lineNumber)));
			}
		}
	}, !0);
	var v = R(["setTimeout", "setInterval", "setImmediate", "requestAnimationFrame"], function (l) {
			return pe(r, l, function (p) {
				return h(p, function (y) {
					return {
						get: function () {
							return y[0];
						},
						replace: function (T) {
							y[0] = T;
						},
					};
				});
			});
		}),
		_ = v[0];
	R(
		[
			"EventTarget",
			"Window",
			"Node",
			"ApplicationCache",
			"AudioTrackList",
			"ChannelMergerNode",
			"CryptoOperation",
			"EventSource",
			"FileReader",
			"HTMLUnknownElement",
			"IDBDatabase",
			"IDBRequest",
			"IDBTransaction",
			"KeyOperation",
			"MediaController",
			"MessagePort",
			"ModalWindow",
			"Notification",
			"SVGElementInstance",
			"Screen",
			"TextTrack",
			"TextTrackCue",
			"TextTrackList",
			"WebSocket",
			"WebSocketWorker",
			"Worker",
			"XMLHttpRequest",
			"XMLHttpRequestEventTarget",
			"XMLHttpRequestUpload",
			"MediaSource",
			"MediaRecorder",
			"MediaStream",
			"ServiceWorker",
			"ServiceWorkerContainer",
			"ServiceWorkerRegistration",
			"BroadcastChannel",
			"RTCPeerConnection",
			"RTCDataChannel",
			"AbortSignal",
			"MediaQueryList",
			"ShadowRoot",
			"FontFaceSet",
			"Animation",
			"PermissionStatus",
			"PaymentRequest",
			"VideoTrackList",
		],
		function (l) {
			!r[l] ||
				!r[l].prototype ||
				!Object.prototype.hasOwnProperty.call(r[l].prototype, "addEventListener") ||
				(pe(r[l].prototype, "addEventListener", function (p) {
					return h(p, Ze);
				}),
				pe(r[l].prototype, "removeEventListener", function (p) {
					return h(p, Ze, !0);
				}));
		},
	);
	function h(l, p, y) {
		return (
			y === void 0 && (y = !1),
			function () {
				for (var T = arguments.length, S = new Array(T), w = 0; w < T; w++) S[w] = arguments[w];
				try {
					var D = p(S),
						$ = D.get();
					if ((y && l.apply(this, S), typeof $ != "function")) return l.apply(this, S);
					if ($.__trace__) D.replace($.__trace__);
					else {
						var me = d();
						(($.__trace__ = function () {
							(c(me),
								_(function () {
									c(null);
								}, 0));
							for (var nr = arguments.length, ar = new Array(nr), Q = 0; Q < nr; Q++)
								ar[Q] = arguments[Q];
							var At = $.apply(this, ar);
							return (c(null), At);
						}),
							($.__trace__.__trace__ = $.__trace__),
							D.replace($.__trace__));
					}
				} catch {}
				if (l.apply) return l.apply(this, S);
				switch (S.length) {
					case 1:
						return l(S[0]);
					case 2:
						return l(S[0], S[1]);
					default:
						return l();
				}
			}
		);
	}
});
/** @line 3237 */
(function (e) {
	if (e._config.trackInlineScripts) {
		var t = d.location.href,
			n = "",
			a = f.attachEvent ? "complete" === f.readyState : "loading" !== f.readyState,
			i = function () {
				return f.documentElement.outerHTML;
			};
		n = i();
		var s = f.onreadystatechange;
		f.onreadystatechange = function () {
			"interactive" === f.readyState && ((n = i()), (a = !0));
			try {
				s.apply(this, arguments);
			} catch (e) {}
		};
		var u = null,
			c = function (e) {
				u = e;
			},
			l = function () {
				var e = f.currentScript || u;
				if (!e && !a) {
					var t = f.scripts || f.getElementsByTagName("script");
					e = t[t.length - 1];
				}
				return e;
			},
			g = function (e) {
				(a && n) || (n = i());
				var t = ["\x3c!-- DOC START --\x3e"].concat(n.split("\n")),
					o = e - 1,
					s = Math.max(o - 3, 0),
					u = Math.min(o + 3, t.length);
				return r(
					t.slice(s, u),
					function (e, t, n) {
						return ((e[s + 1 + n] = t.length <= 200 ? t : t.substr(0, 200)), e);
					},
					{},
				);
			};
		e.addOnError(function (e) {
			e.errors[0].stacktrace = o(e.errors[0].stacktrace, function (e) {
				return !/__trace__$/.test(e.method);
			});
			var n = e.errors[0].stacktrace[0],
				r = function (e) {
					return e.replace(/#.*$/, "").replace(/\?.*$/, "");
				};
			if (!n || !n.file || r(n.file) === r(t)) {
				var a = l();
				if (a) {
					var i = a.innerHTML;
					(e.addMetadata("script", "content", i.length <= 5e5 ? i : i.substr(0, 5e5)),
						n && n.lineNumber && (n.code = g(n.lineNumber)));
				}
			}
		}, !0);
		var h = S(["setTimeout", "setInterval", "setImmediate", "requestAnimationFrame"], function (e) {
			return eL(d, e, function (e) {
				return p(e, function (e) {
					return {
						get: function () {
							return e[0];
						},
						replace: function (t) {
							e[0] = t;
						},
					};
				});
			});
		})[0];
		S(
			[
				"EventTarget",
				"Window",
				"Node",
				"ApplicationCache",
				"AudioTrackList",
				"ChannelMergerNode",
				"CryptoOperation",
				"EventSource",
				"FileReader",
				"HTMLUnknownElement",
				"IDBDatabase",
				"IDBRequest",
				"IDBTransaction",
				"KeyOperation",
				"MediaController",
				"MessagePort",
				"ModalWindow",
				"Notification",
				"SVGElementInstance",
				"Screen",
				"TextTrack",
				"TextTrackCue",
				"TextTrackList",
				"WebSocket",
				"WebSocketWorker",
				"Worker",
				"XMLHttpRequest",
				"XMLHttpRequestEventTarget",
				"XMLHttpRequestUpload",
				"MediaSource",
				"MediaRecorder",
				"MediaStream",
				"ServiceWorker",
				"ServiceWorkerContainer",
				"ServiceWorkerRegistration",
				"BroadcastChannel",
				"RTCPeerConnection",
				"RTCDataChannel",
				"AbortSignal",
				"MediaQueryList",
				"ShadowRoot",
				"FontFaceSet",
				"Animation",
				"PermissionStatus",
				"PaymentRequest",
				"VideoTrackList",
			],
			function (e) {
				d[e] &&
					d[e].prototype &&
					Object.prototype.hasOwnProperty.call(d[e].prototype, "addEventListener") &&
					(eL(d[e].prototype, "addEventListener", function (e) {
						return p(e, eC);
					}),
					eL(d[e].prototype, "removeEventListener", function (e) {
						return p(e, eC, !0);
					}));
			},
		);
	}
	function p(e, t, n) {
		return (
			void 0 === n && (n = !1),
			function () {
				for (var r = arguments.length, o = Array(r), a = 0; a < r; a++) o[a] = arguments[a];
				try {
					var i = t(o),
						s = i.get();
					if ((n && e.apply(this, o), "function" != typeof s)) return e.apply(this, o);
					if (s.__trace__) i.replace(s.__trace__);
					else {
						var u = l();
						((s.__trace__ = function () {
							(c(u),
								h(function () {
									c(null);
								}, 0));
							for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
							var r = s.apply(this, t);
							return (c(null), r);
						}),
							(s.__trace__.__trace__ = s.__trace__),
							i.replace(s.__trace__));
					}
				} catch (e) {}
				if (e.apply) return e.apply(this, o);
				switch (o.length) {
					case 1:
						return e(o[0]);
					case 2:
						return e(o[0], o[1]);
					default:
						return e();
				}
			}
		);
	}
});
/** @line 3254 */
(function () {
	if (doc.readyState === "interactive") {
		html = getHtml();
		DOMContentLoaded = true;
	}
	try {
		prev.apply(this, arguments);
	} catch (e) {}
});
/** @line 3254 */
(function () {
	e.readyState === "interactive" && ((a = u()), (i = !0));
	try {
		s.apply(this, arguments);
	} catch {}
});
/** @line 3254 */
(function () {
	"interactive" === f.readyState && ((n = i()), (a = !0));
	try {
		s.apply(this, arguments);
	} catch (e) {}
});
/** @line 3268 */
(function () {
	var script = doc.currentScript || _lastScript;
	if (!script && !DOMContentLoaded) {
		var scripts = doc.scripts || doc.getElementsByTagName("script");
		script = scripts[scripts.length - 1];
	}
	return script;
});
/** @line 3276 */
(function (lineNumber) {
	if (!DOMContentLoaded || !html) html = getHtml();
	var htmlLines = ["<!-- DOC START -->"].concat(html.split("\n"));
	var zeroBasedLine = lineNumber - 1;
	var start = Math.max(zeroBasedLine - 3, 0);
	var end = Math.min(zeroBasedLine + 3, htmlLines.length);
	return _$reduce_27(
		htmlLines.slice(start, end),
		function (accum, line, i) {
			accum[start + 1 + i] =
				line.length <= MAX_LINE_LENGTH ? line : line.substr(0, MAX_LINE_LENGTH);
			return accum;
		},
		{},
	);
});
/** @line 3276 */
(function (l) {
	(!i || !a) && (a = u());
	var p = ["<!-- DOC START -->"].concat(
			a.split(`
`),
		),
		y = l - 1,
		T = Math.max(y - 3, 0),
		S = Math.min(y + 3, p.length);
	return x(
		p.slice(T, S),
		function (w, D, $) {
			return ((w[T + 1 + $] = D.length <= Ye ? D : D.substr(0, Ye)), w);
		},
		{},
	);
});
/** @line 3276 */
(function (e) {
	(a && n) || (n = i());
	var t = ["\x3c!-- DOC START --\x3e"].concat(n.split("\n")),
		o = e - 1,
		s = Math.max(o - 3, 0),
		u = Math.min(o + 3, t.length);
	return r(
		t.slice(s, u),
		function (e, t, n) {
			return ((e[s + 1 + n] = t.length <= 200 ? t : t.substr(0, 200)), e);
		},
		{},
	);
});
/** @line 3289 */
(function (event) {
	event.errors[0].stacktrace = _$filter_22(event.errors[0].stacktrace, function (f) {
		return !/__trace__$/.test(f.method);
	});
	var frame = event.errors[0].stacktrace[0];
	var cleanUrl = function (url2) {
		return url2.replace(/#.*$/, "").replace(/\?.*$/, "");
	};
	if (frame && frame.file && cleanUrl(frame.file) !== cleanUrl(originalLocation)) return;
	var currentScript = getCurrentScript();
	if (currentScript) {
		var content = currentScript.innerHTML;
		event.addMetadata(
			"script",
			"content",
			content.length <= MAX_SCRIPT_LENGTH ? content : content.substr(0, MAX_SCRIPT_LENGTH),
		);
		if (frame && frame.lineNumber) {
			frame.code = addSurroundingCode(frame.lineNumber);
		}
	}
});
/** @line 3289 */
(function (l) {
	l.errors[0].stacktrace = O(l.errors[0].stacktrace, function (w) {
		return !/__trace__$/.test(w.method);
	});
	var p = l.errors[0].stacktrace[0],
		y = function (w) {
			return w.replace(/#.*$/, "").replace(/\?.*$/, "");
		};
	if (!(p && p.file && y(p.file) !== y(t))) {
		var T = d();
		if (T) {
			var S = T.innerHTML;
			(l.addMetadata("script", "content", S.length <= Qe ? S : S.substr(0, Qe)),
				p && p.lineNumber && (p.code = g(p.lineNumber)));
		}
	}
});
/** @line 3289 */
(function (e) {
	e.errors[0].stacktrace = o(e.errors[0].stacktrace, function (e) {
		return !/__trace__$/.test(e.method);
	});
	var n = e.errors[0].stacktrace[0],
		r = function (e) {
			return e.replace(/#.*$/, "").replace(/\?.*$/, "");
		};
	if (!n || !n.file || r(n.file) === r(t)) {
		var a = l();
		if (a) {
			var i = a.innerHTML;
			(e.addMetadata("script", "content", i.length <= 5e5 ? i : i.substr(0, 5e5)),
				n && n.lineNumber && (n.code = g(n.lineNumber)));
		}
	}
});
/** @line 3320 */
(function (fn) {
	return __proxy(win, fn, function (original) {
		return __traceOriginalScript(original, function (args) {
			return {
				get: function () {
					return args[0];
				},
				replace: function (fn2) {
					args[0] = fn2;
				},
			};
		});
	});
});
/** @line 3321 */
(function (original) {
	return __traceOriginalScript(original, function (args) {
		return {
			get: function () {
				return args[0];
			},
			replace: function (fn2) {
				args[0] = fn2;
			},
		};
	});
});
/** @line 3337 */
(function (o) {
	if (
		!win[o] ||
		!win[o].prototype ||
		!Object.prototype.hasOwnProperty.call(win[o].prototype, "addEventListener")
	)
		return;
	__proxy(win[o].prototype, "addEventListener", function (original) {
		return __traceOriginalScript(original, eventTargetCallbackAccessor);
	});
	__proxy(win[o].prototype, "removeEventListener", function (original) {
		return __traceOriginalScript(original, eventTargetCallbackAccessor, true);
	});
});
/** @line 3337 */
(function (l) {
	!r[l] ||
		!r[l].prototype ||
		!Object.prototype.hasOwnProperty.call(r[l].prototype, "addEventListener") ||
		(pe(r[l].prototype, "addEventListener", function (p) {
			return h(p, Ze);
		}),
		pe(r[l].prototype, "removeEventListener", function (p) {
			return h(p, Ze, !0);
		}));
});
/** @line 3337 */
(function (e) {
	d[e] &&
		d[e].prototype &&
		Object.prototype.hasOwnProperty.call(d[e].prototype, "addEventListener") &&
		(eL(d[e].prototype, "addEventListener", function (e) {
			return p(e, eC);
		}),
		eL(d[e].prototype, "removeEventListener", function (e) {
			return p(e, eC, !0);
		}));
});
/** @line 3346 */
(function __traceOriginalScript(fn, callbackAccessor, alsoCallOriginal) {
	if (alsoCallOriginal === void 0) {
		alsoCallOriginal = false;
	}
	return function () {
		for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
			args[_key] = arguments[_key];
		}
		try {
			var cba = callbackAccessor(args);
			var cb = cba.get();
			if (alsoCallOriginal) fn.apply(this, args);
			if (typeof cb !== "function") return fn.apply(this, args);
			if (cb.__trace__) {
				cba.replace(cb.__trace__);
			} else {
				var script = getCurrentScript();
				cb.__trace__ = function __trace__() {
					updateLastScript(script);
					_setTimeout(function () {
						updateLastScript(null);
					}, 0);
					for (
						var _len2 = arguments.length, cbArgs = new Array(_len2), _key2 = 0;
						_key2 < _len2;
						_key2++
					) {
						cbArgs[_key2] = arguments[_key2];
					}
					var ret = cb.apply(this, cbArgs);
					updateLastScript(null);
					return ret;
				};
				cb.__trace__.__trace__ = cb.__trace__;
				cba.replace(cb.__trace__);
			}
		} catch (e) {}
		if (fn.apply) return fn.apply(this, args);
		switch (args.length) {
			case 1:
				return fn(args[0]);
			case 2:
				return fn(args[0], args[1]);
			default:
				return fn();
		}
	};
});
/** @line 3346 */
(function h(l, p, y) {
	return (
		y === void 0 && (y = !1),
		function () {
			for (var T = arguments.length, S = new Array(T), w = 0; w < T; w++) S[w] = arguments[w];
			try {
				var D = p(S),
					$ = D.get();
				if ((y && l.apply(this, S), typeof $ != "function")) return l.apply(this, S);
				if ($.__trace__) D.replace($.__trace__);
				else {
					var me = d();
					(($.__trace__ = function () {
						(c(me),
							_(function () {
								c(null);
							}, 0));
						for (var nr = arguments.length, ar = new Array(nr), Q = 0; Q < nr; Q++)
							ar[Q] = arguments[Q];
						var At = $.apply(this, ar);
						return (c(null), At);
					}),
						($.__trace__.__trace__ = $.__trace__),
						D.replace($.__trace__));
				}
			} catch {}
			if (l.apply) return l.apply(this, S);
			switch (S.length) {
				case 1:
					return l(S[0]);
				case 2:
					return l(S[0], S[1]);
				default:
					return l();
			}
		}
	);
});
/** @line 3346 */
(function p(e, t, n) {
	return (
		void 0 === n && (n = !1),
		function () {
			for (var r = arguments.length, o = Array(r), a = 0; a < r; a++) o[a] = arguments[a];
			try {
				var i = t(o),
					s = i.get();
				if ((n && e.apply(this, o), "function" != typeof s)) return e.apply(this, o);
				if (s.__trace__) i.replace(s.__trace__);
				else {
					var u = l();
					((s.__trace__ = function () {
						(c(u),
							h(function () {
								c(null);
							}, 0));
						for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
						var r = s.apply(this, t);
						return (c(null), r);
					}),
						(s.__trace__.__trace__ = s.__trace__),
						i.replace(s.__trace__));
				}
			} catch (e) {}
			if (e.apply) return e.apply(this, o);
			switch (o.length) {
				case 1:
					return e(o[0]);
				case 2:
					return e(o[0], o[1]);
				default:
					return e();
			}
		}
	);
});
/** @line 3350 */
(function () {
	for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
		args[_key] = arguments[_key];
	}
	try {
		var cba = callbackAccessor(args);
		var cb = cba.get();
		if (alsoCallOriginal) fn.apply(this, args);
		if (typeof cb !== "function") return fn.apply(this, args);
		if (cb.__trace__) {
			cba.replace(cb.__trace__);
		} else {
			var script = getCurrentScript();
			cb.__trace__ = function __trace__() {
				updateLastScript(script);
				_setTimeout(function () {
					updateLastScript(null);
				}, 0);
				for (
					var _len2 = arguments.length, cbArgs = new Array(_len2), _key2 = 0;
					_key2 < _len2;
					_key2++
				) {
					cbArgs[_key2] = arguments[_key2];
				}
				var ret = cb.apply(this, cbArgs);
				updateLastScript(null);
				return ret;
			};
			cb.__trace__.__trace__ = cb.__trace__;
			cba.replace(cb.__trace__);
		}
	} catch (e) {}
	if (fn.apply) return fn.apply(this, args);
	switch (args.length) {
		case 1:
			return fn(args[0]);
		case 2:
			return fn(args[0], args[1]);
		default:
			return fn();
	}
});
/** @line 3350 */
(function () {
	for (var T = arguments.length, S = new Array(T), w = 0; w < T; w++) S[w] = arguments[w];
	try {
		var D = p(S),
			$ = D.get();
		if ((y && l.apply(this, S), typeof $ != "function")) return l.apply(this, S);
		if ($.__trace__) D.replace($.__trace__);
		else {
			var me = d();
			(($.__trace__ = function () {
				(c(me),
					_(function () {
						c(null);
					}, 0));
				for (var nr = arguments.length, ar = new Array(nr), Q = 0; Q < nr; Q++)
					ar[Q] = arguments[Q];
				var At = $.apply(this, ar);
				return (c(null), At);
			}),
				($.__trace__.__trace__ = $.__trace__),
				D.replace($.__trace__));
		}
	} catch {}
	if (l.apply) return l.apply(this, S);
	switch (S.length) {
		case 1:
			return l(S[0]);
		case 2:
			return l(S[0], S[1]);
		default:
			return l();
	}
});
/** @line 3350 */
(function () {
	for (var r = arguments.length, o = Array(r), a = 0; a < r; a++) o[a] = arguments[a];
	try {
		var i = t(o),
			s = i.get();
		if ((n && e.apply(this, o), "function" != typeof s)) return e.apply(this, o);
		if (s.__trace__) i.replace(s.__trace__);
		else {
			var u = l();
			((s.__trace__ = function () {
				(c(u),
					h(function () {
						c(null);
					}, 0));
				for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
				var r = s.apply(this, t);
				return (c(null), r);
			}),
				(s.__trace__.__trace__ = s.__trace__),
				i.replace(s.__trace__));
		}
	} catch (e) {}
	if (e.apply) return e.apply(this, o);
	switch (o.length) {
		case 1:
			return e(o[0]);
		case 2:
			return e(o[0], o[1]);
		default:
			return e();
	}
});
/** @line 3368 */
(function __trace__() {
	updateLastScript(script);
	_setTimeout(function () {
		updateLastScript(null);
	}, 0);
	for (var _len2 = arguments.length, cbArgs = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
		cbArgs[_key2] = arguments[_key2];
	}
	var ret = cb.apply(this, cbArgs);
	updateLastScript(null);
	return ret;
});
/** @line 3368 */
(function () {
	(c(me),
		_(function () {
			c(null);
		}, 0));
	for (var nr = arguments.length, ar = new Array(nr), Q = 0; Q < nr; Q++) ar[Q] = arguments[Q];
	var At = $.apply(this, ar);
	return (c(null), At);
});
/** @line 3368 */
(function () {
	(c(u),
		h(function () {
			c(null);
		}, 0));
	for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
	var r = s.apply(this, t);
	return (c(null), r);
});
/** @line 3418 */
(function __proxy(host, name2, replacer) {
	var original = host[name2];
	if (!original) return original;
	var replacement = replacer(original);
	host[name2] = replacement;
	return original;
});
/** @line 3418 */
(function pe(e, r, n) {
	var t = e[r];
	if (!t) return t;
	var a = n(t);
	return ((e[r] = a), t);
});
/** @line 3425 */
(function eventTargetCallbackAccessor(args) {
	var isEventHandlerObj = !!args[1] && typeof args[1].handleEvent === "function";
	return {
		get: function () {
			return isEventHandlerObj ? args[1].handleEvent : args[1];
		},
		replace: function (fn) {
			if (isEventHandlerObj) {
				args[1].handleEvent = fn;
			} else {
				args[1] = fn;
			}
		},
	};
});
/** @line 3425 */
(function Ze(e) {
	var r = !!e[1] && typeof e[1].handleEvent == "function";
	return {
		get: function () {
			return r ? e[1].handleEvent : e[1];
		},
		replace: function (n) {
			r ? (e[1].handleEvent = n) : (e[1] = n);
		},
	};
});
/** @line 3425 */
(function eC(e) {
	var t = !!e[1] && "function" == typeof e[1].handleEvent;
	return {
		get: function () {
			return t ? e[1].handleEvent : e[1];
		},
		replace: function (n) {
			t ? (e[1].handleEvent = n) : (e[1] = n);
		},
	};
});
/** @line 3448 */
(function (client, session) {
	var sessionClient = client;
	sessionClient._session = session;
	sessionClient._pausedSession = null;
	if (
		sessionClient._config.enabledReleaseStages !== null &&
		!_$includes_23(sessionClient._config.enabledReleaseStages, sessionClient._config.releaseStage)
	) {
		sessionClient._logger.warn(
			"Session not sent due to releaseStage/enabledReleaseStages configuration",
		);
		return sessionClient;
	}
	sessionClient._delivery.sendSession({
		notifier: sessionClient._notifier,
		device: session.device,
		app: session.app,
		sessions: [
			{
				id: session.id,
				startedAt: session.startedAt,
				user: session._user,
			},
		],
	});
	return sessionClient;
});
/** @line 3448 */
(function (e, r) {
	var n = e;
	return (
		(n._session = r),
		(n._pausedSession = null),
		n._config.enabledReleaseStages !== null &&
		!P(n._config.enabledReleaseStages, n._config.releaseStage)
			? (n._logger.warn("Session not sent due to releaseStage/enabledReleaseStages configuration"),
				n)
			: (n._delivery.sendSession({
					notifier: n._notifier,
					device: r.device,
					app: r.app,
					sessions: [{ id: r.id, startedAt: r.startedAt, user: r._user }],
				}),
				n)
	);
});
/** @line 3448 */
(function (e, t) {
	return (
		((e._session = t),
		(e._pausedSession = null),
		null === e._config.enabledReleaseStages ||
			c(e._config.enabledReleaseStages, e._config.releaseStage))
			? e._delivery.sendSession({
					notifier: e._notifier,
					device: t.device,
					app: t.app,
					sessions: [{ id: t.id, startedAt: t.startedAt, user: t._user }],
				})
			: e._logger.warn("Session not sent due to releaseStage/enabledReleaseStages configuration"),
		e
	);
});
/** @line 3470 */
(function (client) {
	if (client._session) {
		return client;
	}
	if (client._pausedSession) {
		client._session = client._pausedSession;
		client._pausedSession = null;
		return client;
	}
	return client.startSession();
});
/** @line 3498 */
(function (client) {
	if (client._config.collectUserIp) return;
	client.addOnError(function (event) {
		if (event._user && typeof event._user.id === "undefined") delete event._user.id;
		event._user = _$assign_21(
			{
				id: "[REDACTED]",
			},
			event._user,
		);
		event.request = _$assign_21(
			{
				clientIp: "[REDACTED]",
			},
			event.request,
		);
	});
});
/** @line 3498 */
(function (e) {
	e._config.collectUserIp ||
		e.addOnError(function (r) {
			(r._user && typeof r._user.id > "u" && delete r._user.id,
				(r._user = E({ id: "[REDACTED]" }, r._user)),
				(r.request = E({ clientIp: "[REDACTED]" }, r.request)));
		});
});
/** @line 3498 */
(function (e) {
	e._config.collectUserIp ||
		e.addOnError(function (e) {
			(e._user && void 0 === e._user.id && delete e._user.id,
				(e._user = m({ id: "[REDACTED]" }, e._user)),
				(e.request = m({ clientIp: "[REDACTED]" }, e.request)));
		});
});
/** @line 3500 */
(function (event) {
	if (event._user && typeof event._user.id === "undefined") delete event._user.id;
	event._user = _$assign_21(
		{
			id: "[REDACTED]",
		},
		event._user,
	);
	event.request = _$assign_21(
		{
			clientIp: "[REDACTED]",
		},
		event.request,
	);
});
/** @line 3500 */
(function (r) {
	(r._user && typeof r._user.id > "u" && delete r._user.id,
		(r._user = E({ id: "[REDACTED]" }, r._user)),
		(r.request = E({ clientIp: "[REDACTED]" }, r.request)));
});
/** @line 3500 */
(function (e) {
	(e._user && void 0 === e._user.id && delete e._user.id,
		(e._user = m({ id: "[REDACTED]" }, e._user)),
		(e.request = m({ clientIp: "[REDACTED]" }, e.request)));
});
/** @line 3532 */
(function (client) {
	client.addOnError(function (event) {
		var allFrames = _$reduce_27(
			event.errors,
			function (accum, er) {
				return accum.concat(er.stacktrace);
			},
			[],
		);
		_$map_26(allFrames, function (frame) {
			frame.file = strip(frame.file);
		});
	});
});
/** @line 3532 */
(function (e) {
	e.addOnError(function (e) {
		S(
			r(
				e.errors,
				function (e, t) {
					return e.concat(t.stacktrace);
				},
				[],
			),
			function (e) {
				e.file = eF(e.file);
			},
		);
	});
});
/** @line 3533 */
(function (event) {
	var allFrames = _$reduce_27(
		event.errors,
		function (accum, er) {
			return accum.concat(er.stacktrace);
		},
		[],
	);
	_$map_26(allFrames, function (frame) {
		frame.file = strip(frame.file);
	});
});
/** @line 3533 */
(function (e) {
	S(
		r(
			e.errors,
			function (e, t) {
				return e.concat(t.stacktrace);
			},
			[],
		),
		function (e) {
			e.file = eF(e.file);
		},
	);
});
/** @line 3550 */
(function (event, redactedKeys) {
	var payload = _$safeJsonStringify_6(event, null, null, {
		redactedPaths: EVENT_REDACTION_PATHS,
		redactedKeys,
	});
	if (payload.length > 1e6) {
		event.events[0]._metadata = {
			notifier:
				"WARNING!\nSerialized payload was " +
				payload.length / 1e6 +
				"MB (limit = 1MB)\nmetadata was removed",
		};
		payload = _$safeJsonStringify_6(event, null, null, {
			redactedPaths: EVENT_REDACTION_PATHS,
			redactedKeys,
		});
	}
	return payload;
});
/** @line 3550 */
(function (e, r) {
	var n = J(e, null, null, { redactedPaths: er, redactedKeys: r });
	return (
		n.length > 1e6 &&
			((e.events[0]._metadata = {
				notifier:
					`WARNING!
Serialized payload was ` +
					n.length / 1e6 +
					`MB (limit = 1MB)
metadata was removed`,
			}),
			(n = J(e, null, null, { redactedPaths: er, redactedKeys: r }))),
		n
	);
});
/** @line 3550 */
(function (e, t) {
	var n = k(e, null, null, { redactedPaths: eV, redactedKeys: t });
	return (
		n.length > 1e6 &&
			((e.events[0]._metadata = {
				notifier:
					"WARNING!\nSerialized payload was " +
					n.length / 1e6 +
					"MB (limit = 1MB)\nmetadata was removed",
			}),
			(n = k(e, null, null, { redactedPaths: eV, redactedKeys: t }))),
		n
	);
});
/** @line 3578 */
(function (event, cb) {
	if (cb === void 0) {
		cb = function () {};
	}
	if (client._config.endpoints.notify === null) {
		var err = new Error("Event not sent due to incomplete endpoint configuration");
		return cb(err);
	}
	var url2 = getApiUrl(client._config, "notify", "4", win);
	var body = _$jsonPayload_31.event(event, client._config.redactedKeys);
	var req = new win.XDomainRequest();
	req.onload = function () {
		cb(null);
	};
	req.onerror = function () {
		var err2 = new Error("Event failed to send");
		client._logger.error("Event failed to send\u2026", err2);
		if (body.length > 1e6) {
			client._logger.warn("Event oversized (" + (body.length / 1e6).toFixed(2) + " MB)");
		}
		cb(err2);
	};
	req.open("POST", url2);
	setTimeout(function () {
		try {
			req.send(body);
		} catch (e) {
			client._logger.error(e);
			cb(e);
		}
	}, 0);
});
/** @line 3578 */
(function (n, t) {
	if ((t === void 0 && (t = function () {}), e._config.endpoints.notify === null)) {
		var a = new Error("Event not sent due to incomplete endpoint configuration");
		return t(a);
	}
	var o = rr(e._config, "notify", "4", r),
		i = H.event(n, e._config.redactedKeys),
		u = new r.XDomainRequest();
	((u.onload = function () {
		t(null);
	}),
		(u.onerror = function () {
			var s = new Error("Event failed to send");
			(e._logger.error("Event failed to send\u2026", s),
				i.length > 1e6 &&
					e._logger.warn("Event oversized (" + (i.length / 1e6).toFixed(2) + " MB)"),
				t(s));
		}),
		u.open("POST", o),
		setTimeout(function () {
			try {
				u.send(i);
			} catch (s) {
				(e._logger.error(s), t(s));
			}
		}, 0));
});
/** @line 3578 */
(function (n, r) {
	if ((void 0 === r && (r = function () {}), null === e._config.endpoints.notify)) {
		var o = Error("Event not sent due to incomplete endpoint configuration");
		return r(o);
	}
	var a = eK(e._config, "notify", "4", t),
		i = eH.event(n, e._config.redactedKeys),
		s = new t.XDomainRequest();
	((s.onload = function () {
		r(null);
	}),
		(s.onerror = function () {
			var t = Error("Event failed to send");
			(e._logger.error("Event failed to send…", t),
				i.length > 1e6 &&
					e._logger.warn("Event oversized (" + (i.length / 1e6).toFixed(2) + " MB)"),
				r(t));
		}),
		s.open("POST", a),
		setTimeout(function () {
			try {
				s.send(i);
			} catch (t) {
				(e._logger.error(t), r(t));
			}
		}, 0));
});
/** @line 3592 */
(function () {
	var err2 = new Error("Event failed to send");
	client._logger.error("Event failed to send\u2026", err2);
	if (body.length > 1e6) {
		client._logger.warn("Event oversized (" + (body.length / 1e6).toFixed(2) + " MB)");
	}
	cb(err2);
});
/** @line 3592 */
(function () {
	var s = new Error("Event failed to send");
	(e._logger.error("Event failed to send\u2026", s),
		i.length > 1e6 && e._logger.warn("Event oversized (" + (i.length / 1e6).toFixed(2) + " MB)"),
		t(s));
});
/** @line 3592 */
(function () {
	var t = Error("Event failed to send");
	(e._logger.error("Event failed to send…", t),
		i.length > 1e6 && e._logger.warn("Event oversized (" + (i.length / 1e6).toFixed(2) + " MB)"),
		r(t));
});
/** @line 3610 */
(function (session, cb) {
	if (cb === void 0) {
		cb = function () {};
	}
	if (client._config.endpoints.sessions === null) {
		var err = new Error("Session not sent due to incomplete endpoint configuration");
		return cb(err);
	}
	var url2 = getApiUrl(client._config, "sessions", "1", win);
	var req = new win.XDomainRequest();
	req.onload = function () {
		cb(null);
	};
	req.open("POST", url2);
	setTimeout(function () {
		try {
			req.send(_$jsonPayload_31.session(session, client._config.redactedKeys));
		} catch (e) {
			client._logger.error(e);
			cb(e);
		}
	}, 0);
});
/** @line 3610 */
(function (n, t) {
	if ((t === void 0 && (t = function () {}), e._config.endpoints.sessions === null)) {
		var a = new Error("Session not sent due to incomplete endpoint configuration");
		return t(a);
	}
	var o = rr(e._config, "sessions", "1", r),
		i = new r.XDomainRequest();
	((i.onload = function () {
		t(null);
	}),
		i.open("POST", o),
		setTimeout(function () {
			try {
				i.send(H.session(n, e._config.redactedKeys));
			} catch (u) {
				(e._logger.error(u), t(u));
			}
		}, 0));
});
/** @line 3610 */
(function (n, r) {
	if ((void 0 === r && (r = function () {}), null === e._config.endpoints.sessions)) {
		var o = Error("Session not sent due to incomplete endpoint configuration");
		return r(o);
	}
	var a = eK(e._config, "sessions", "1", t),
		i = new t.XDomainRequest();
	((i.onload = function () {
		r(null);
	}),
		i.open("POST", a),
		setTimeout(function () {
			try {
				i.send(eH.session(n, e._config.redactedKeys));
			} catch (t) {
				(e._logger.error(t), r(t));
			}
		}, 0));
});
/** @line 3624 */
(function () {
	try {
		req.send(_$jsonPayload_31.session(session, client._config.redactedKeys));
	} catch (e) {
		client._logger.error(e);
		cb(e);
	}
});
/** @line 3624 */
(function () {
	try {
		i.send(H.session(n, e._config.redactedKeys));
	} catch (u) {
		(e._logger.error(u), t(u));
	}
});
/** @line 3635 */
(function (config, endpoint, version2, win) {
	var isoDate = JSON.parse(JSON.stringify(/* @__PURE__ */ new Date()));
	var url2 = matchPageProtocol(config.endpoints[endpoint], win.location.protocol);
	return (
		url2 +
		"?apiKey=" +
		encodeURIComponent(config.apiKey) +
		"&payloadVersion=" +
		version2 +
		"&sentAt=" +
		encodeURIComponent(isoDate)
	);
});
/** @line 3635 */
(function (e, r, n, t) {
	var a = JSON.parse(JSON.stringify(new Date())),
		o = Pt(e.endpoints[r], t.location.protocol);
	return (
		o +
		"?apiKey=" +
		encodeURIComponent(e.apiKey) +
		"&payloadVersion=" +
		n +
		"&sentAt=" +
		encodeURIComponent(a)
	);
});
/** @line 3635 */
(function (e, t, n, r) {
	var o = JSON.parse(JSON.stringify(new Date()));
	return (
		e$(e.endpoints[t], r.location.protocol) +
		"?apiKey=" +
		encodeURIComponent(e.apiKey) +
		"&payloadVersion=" +
		n +
		"&sentAt=" +
		encodeURIComponent(o)
	);
});
/** @line 3648 */
(function getIntegrityHeaderValue(windowOrWorkerGlobalScope, requestBody) {
	if (
		windowOrWorkerGlobalScope.isSecureContext &&
		windowOrWorkerGlobalScope.crypto &&
		windowOrWorkerGlobalScope.crypto.subtle &&
		windowOrWorkerGlobalScope.crypto.subtle.digest &&
		typeof TextEncoder === "function"
	) {
		var msgUint8 = new TextEncoder().encode(requestBody);
		return windowOrWorkerGlobalScope.crypto.subtle
			.digest("SHA-1", msgUint8)
			.then(function (hashBuffer) {
				var hashArray = Array.from(new Uint8Array(hashBuffer));
				var hashHex = hashArray
					.map(function (b) {
						return b.toString(16).padStart(2, "0");
					})
					.join("");
				return "sha1 " + hashHex;
			});
	}
	return Promise.resolve();
});
/** @line 3648 */
(function tr(e, r) {
	if (
		e.isSecureContext &&
		e.crypto &&
		e.crypto.subtle &&
		e.crypto.subtle.digest &&
		typeof TextEncoder == "function"
	) {
		var n = new TextEncoder().encode(r);
		return e.crypto.subtle.digest("SHA-1", n).then(function (t) {
			var a = Array.from(new Uint8Array(t)),
				o = a
					.map(function (i) {
						return i.toString(16).padStart(2, "0");
					})
					.join("");
			return "sha1 " + o;
		});
	}
	return Promise.resolve();
});
/** @line 3648 */
(function eX(e, t) {
	if (
		e.isSecureContext &&
		e.crypto &&
		e.crypto.subtle &&
		e.crypto.subtle.digest &&
		"function" == typeof TextEncoder
	) {
		var n = new TextEncoder().encode(t);
		return e.crypto.subtle.digest("SHA-1", n).then(function (e) {
			return (
				"sha1 " +
				Array.from(new Uint8Array(e))
					.map(function (e) {
						return e.toString(16).padStart(2, "0");
					})
					.join("")
			);
		});
	}
	return Promise.resolve();
});
/** @line 3651 */
(function (hashBuffer) {
	var hashArray = Array.from(new Uint8Array(hashBuffer));
	var hashHex = hashArray
		.map(function (b) {
			return b.toString(16).padStart(2, "0");
		})
		.join("");
	return "sha1 " + hashHex;
});
/** @line 3651 */
(function (t) {
	var a = Array.from(new Uint8Array(t)),
		o = a
			.map(function (i) {
				return i.toString(16).padStart(2, "0");
			})
			.join("");
	return "sha1 " + o;
});
/** @line 3651 */
(function (e) {
	return (
		"sha1 " +
		Array.from(new Uint8Array(e))
			.map(function (e) {
				return e.toString(16).padStart(2, "0");
			})
			.join("")
	);
});
/** @line 3661 */
(function (client, win) {
	if (win === void 0) {
		win = window;
	}
	return {
		sendEvent: function (event, cb) {
			if (cb === void 0) {
				cb = function () {};
			}
			try {
				var url2 = client._config.endpoints.notify;
				if (url2 === null) {
					var err = new Error("Event not sent due to incomplete endpoint configuration");
					return cb(err);
				}
				var req = new win.XMLHttpRequest();
				var body = _$jsonPayload_31.event(event, client._config.redactedKeys);
				req.onreadystatechange = function () {
					if (req.readyState === win.XMLHttpRequest.DONE) {
						var status = req.status;
						if (status === 0 || status >= 400) {
							var _err = new Error("Request failed with status " + status);
							client._logger.error("Event failed to send\u2026", _err);
							if (body.length > 1e6) {
								client._logger.warn("Event oversized (" + (body.length / 1e6).toFixed(2) + " MB)");
							}
							cb(_err);
						} else {
							cb(null);
						}
					}
				};
				req.open("POST", url2);
				req.setRequestHeader("Content-Type", "application/json");
				req.setRequestHeader("Bugsnag-Api-Key", event.apiKey || client._config.apiKey);
				req.setRequestHeader("Bugsnag-Payload-Version", "4");
				req.setRequestHeader("Bugsnag-Sent-At", /* @__PURE__ */ new Date().toISOString());
				if (
					client._config.sendPayloadChecksums &&
					typeof Promise !== "undefined" &&
					Promise.toString().indexOf("[native code]") !== -1
				) {
					getIntegrityHeaderValue(win, body)
						.then(function (integrity) {
							if (integrity) {
								req.setRequestHeader("Bugsnag-Integrity", integrity);
							}
							req.send(body);
						})
						["catch"](function (err2) {
							client._logger.error(err2);
							req.send(body);
						});
				} else {
					req.send(body);
				}
			} catch (e) {
				client._logger.error(e);
			}
		},
		sendSession: function (session, cb) {
			if (cb === void 0) {
				cb = function () {};
			}
			try {
				var url2 = client._config.endpoints.sessions;
				if (url2 === null) {
					var err = new Error("Session not sent due to incomplete endpoint configuration");
					return cb(err);
				}
				var req = new win.XMLHttpRequest();
				var body = _$jsonPayload_31.session(session, client._config.redactedKeys);
				req.onreadystatechange = function () {
					if (req.readyState === win.XMLHttpRequest.DONE) {
						var status = req.status;
						if (status === 0 || status >= 400) {
							var _err2 = new Error("Request failed with status " + status);
							client._logger.error("Session failed to send\u2026", _err2);
							cb(_err2);
						} else {
							cb(null);
						}
					}
				};
				req.open("POST", url2);
				req.setRequestHeader("Content-Type", "application/json");
				req.setRequestHeader("Bugsnag-Api-Key", client._config.apiKey);
				req.setRequestHeader("Bugsnag-Payload-Version", "1");
				req.setRequestHeader("Bugsnag-Sent-At", /* @__PURE__ */ new Date().toISOString());
				if (
					client._config.sendPayloadChecksums &&
					typeof Promise !== "undefined" &&
					Promise.toString().indexOf("[native code]") !== -1
				) {
					getIntegrityHeaderValue(win, body)
						.then(function (integrity) {
							if (integrity) {
								req.setRequestHeader("Bugsnag-Integrity", integrity);
							}
							req.send(body);
						})
						["catch"](function (err2) {
							client._logger.error(err2);
							req.send(body);
						});
				} else {
					req.send(body);
				}
			} catch (e) {
				client._logger.error(e);
			}
		},
	};
});
/** @line 3661 */
(function (e, r) {
	return (
		r === void 0 && (r = window),
		{
			sendEvent: function (n, t) {
				t === void 0 && (t = function () {});
				try {
					var a = e._config.endpoints.notify;
					if (a === null) {
						var o = new Error("Event not sent due to incomplete endpoint configuration");
						return t(o);
					}
					var i = new r.XMLHttpRequest(),
						u = H.event(n, e._config.redactedKeys);
					((i.onreadystatechange = function () {
						if (i.readyState === r.XMLHttpRequest.DONE) {
							var s = i.status;
							if (s === 0 || s >= 400) {
								var f = new Error("Request failed with status " + s);
								(e._logger.error("Event failed to send\u2026", f),
									u.length > 1e6 &&
										e._logger.warn("Event oversized (" + (u.length / 1e6).toFixed(2) + " MB)"),
									t(f));
							} else t(null);
						}
					}),
						i.open("POST", a),
						i.setRequestHeader("Content-Type", "application/json"),
						i.setRequestHeader("Bugsnag-Api-Key", n.apiKey || e._config.apiKey),
						i.setRequestHeader("Bugsnag-Payload-Version", "4"),
						i.setRequestHeader("Bugsnag-Sent-At", new Date().toISOString()),
						e._config.sendPayloadChecksums &&
						typeof Promise < "u" &&
						Promise.toString().indexOf("[native code]") !== -1
							? tr(r, u)
									.then(function (s) {
										(s && i.setRequestHeader("Bugsnag-Integrity", s), i.send(u));
									})
									.catch(function (s) {
										(e._logger.error(s), i.send(u));
									})
							: i.send(u));
				} catch (s) {
					e._logger.error(s);
				}
			},
			sendSession: function (n, t) {
				t === void 0 && (t = function () {});
				try {
					var a = e._config.endpoints.sessions;
					if (a === null) {
						var o = new Error("Session not sent due to incomplete endpoint configuration");
						return t(o);
					}
					var i = new r.XMLHttpRequest(),
						u = H.session(n, e._config.redactedKeys);
					((i.onreadystatechange = function () {
						if (i.readyState === r.XMLHttpRequest.DONE) {
							var s = i.status;
							if (s === 0 || s >= 400) {
								var f = new Error("Request failed with status " + s);
								(e._logger.error("Session failed to send\u2026", f), t(f));
							} else t(null);
						}
					}),
						i.open("POST", a),
						i.setRequestHeader("Content-Type", "application/json"),
						i.setRequestHeader("Bugsnag-Api-Key", e._config.apiKey),
						i.setRequestHeader("Bugsnag-Payload-Version", "1"),
						i.setRequestHeader("Bugsnag-Sent-At", new Date().toISOString()),
						e._config.sendPayloadChecksums &&
						typeof Promise < "u" &&
						Promise.toString().indexOf("[native code]") !== -1
							? tr(r, u)
									.then(function (s) {
										(s && i.setRequestHeader("Bugsnag-Integrity", s), i.send(u));
									})
									.catch(function (s) {
										(e._logger.error(s), i.send(u));
									})
							: i.send(u));
				} catch (s) {
					e._logger.error(s);
				}
			},
		}
	);
});
/** @line 3661 */
(function (e, t) {
	return (
		void 0 === t && (t = window),
		{
			sendEvent: function (n, r) {
				void 0 === r && (r = function () {});
				try {
					var o = e._config.endpoints.notify;
					if (null === o) {
						var a = Error("Event not sent due to incomplete endpoint configuration");
						return r(a);
					}
					var i = new t.XMLHttpRequest(),
						s = eH.event(n, e._config.redactedKeys);
					((i.onreadystatechange = function () {
						if (i.readyState === t.XMLHttpRequest.DONE) {
							var n = i.status;
							if (0 === n || n >= 400) {
								var o = Error("Request failed with status " + n);
								(e._logger.error("Event failed to send…", o),
									s.length > 1e6 &&
										e._logger.warn("Event oversized (" + (s.length / 1e6).toFixed(2) + " MB)"),
									r(o));
							} else r(null);
						}
					}),
						i.open("POST", o),
						i.setRequestHeader("Content-Type", "application/json"),
						i.setRequestHeader("Bugsnag-Api-Key", n.apiKey || e._config.apiKey),
						i.setRequestHeader("Bugsnag-Payload-Version", "4"),
						i.setRequestHeader("Bugsnag-Sent-At", new Date().toISOString()),
						e._config.sendPayloadChecksums &&
						"u" > typeof Promise &&
						-1 !== Promise.toString().indexOf("[native code]")
							? eX(t, s)
									.then(function (e) {
										(e && i.setRequestHeader("Bugsnag-Integrity", e), i.send(s));
									})
									.catch(function (t) {
										(e._logger.error(t), i.send(s));
									})
							: i.send(s));
				} catch (t) {
					e._logger.error(t);
				}
			},
			sendSession: function (n, r) {
				void 0 === r && (r = function () {});
				try {
					var o = e._config.endpoints.sessions;
					if (null === o) {
						var a = Error("Session not sent due to incomplete endpoint configuration");
						return r(a);
					}
					var i = new t.XMLHttpRequest(),
						s = eH.session(n, e._config.redactedKeys);
					((i.onreadystatechange = function () {
						if (i.readyState === t.XMLHttpRequest.DONE) {
							var n = i.status;
							if (0 === n || n >= 400) {
								var o = Error("Request failed with status " + n);
								(e._logger.error("Session failed to send…", o), r(o));
							} else r(null);
						}
					}),
						i.open("POST", o),
						i.setRequestHeader("Content-Type", "application/json"),
						i.setRequestHeader("Bugsnag-Api-Key", e._config.apiKey),
						i.setRequestHeader("Bugsnag-Payload-Version", "1"),
						i.setRequestHeader("Bugsnag-Sent-At", new Date().toISOString()),
						e._config.sendPayloadChecksums &&
						"u" > typeof Promise &&
						-1 !== Promise.toString().indexOf("[native code]")
							? eX(t, s)
									.then(function (e) {
										(e && i.setRequestHeader("Bugsnag-Integrity", e), i.send(s));
									})
									.catch(function (t) {
										(e._logger.error(t), i.send(s));
									})
							: i.send(s));
				} catch (t) {
					e._logger.error(t);
				}
			},
		}
	);
});
/** @line 3666 */
(function (event, cb) {
	if (cb === void 0) {
		cb = function () {};
	}
	try {
		var url2 = client._config.endpoints.notify;
		if (url2 === null) {
			var err = new Error("Event not sent due to incomplete endpoint configuration");
			return cb(err);
		}
		var req = new win.XMLHttpRequest();
		var body = _$jsonPayload_31.event(event, client._config.redactedKeys);
		req.onreadystatechange = function () {
			if (req.readyState === win.XMLHttpRequest.DONE) {
				var status = req.status;
				if (status === 0 || status >= 400) {
					var _err = new Error("Request failed with status " + status);
					client._logger.error("Event failed to send\u2026", _err);
					if (body.length > 1e6) {
						client._logger.warn("Event oversized (" + (body.length / 1e6).toFixed(2) + " MB)");
					}
					cb(_err);
				} else {
					cb(null);
				}
			}
		};
		req.open("POST", url2);
		req.setRequestHeader("Content-Type", "application/json");
		req.setRequestHeader("Bugsnag-Api-Key", event.apiKey || client._config.apiKey);
		req.setRequestHeader("Bugsnag-Payload-Version", "4");
		req.setRequestHeader("Bugsnag-Sent-At", /* @__PURE__ */ new Date().toISOString());
		if (
			client._config.sendPayloadChecksums &&
			typeof Promise !== "undefined" &&
			Promise.toString().indexOf("[native code]") !== -1
		) {
			getIntegrityHeaderValue(win, body)
				.then(function (integrity) {
					if (integrity) {
						req.setRequestHeader("Bugsnag-Integrity", integrity);
					}
					req.send(body);
				})
				["catch"](function (err2) {
					client._logger.error(err2);
					req.send(body);
				});
		} else {
			req.send(body);
		}
	} catch (e) {
		client._logger.error(e);
	}
});
/** @line 3666 */
(function (n, t) {
	t === void 0 && (t = function () {});
	try {
		var a = e._config.endpoints.notify;
		if (a === null) {
			var o = new Error("Event not sent due to incomplete endpoint configuration");
			return t(o);
		}
		var i = new r.XMLHttpRequest(),
			u = H.event(n, e._config.redactedKeys);
		((i.onreadystatechange = function () {
			if (i.readyState === r.XMLHttpRequest.DONE) {
				var s = i.status;
				if (s === 0 || s >= 400) {
					var f = new Error("Request failed with status " + s);
					(e._logger.error("Event failed to send\u2026", f),
						u.length > 1e6 &&
							e._logger.warn("Event oversized (" + (u.length / 1e6).toFixed(2) + " MB)"),
						t(f));
				} else t(null);
			}
		}),
			i.open("POST", a),
			i.setRequestHeader("Content-Type", "application/json"),
			i.setRequestHeader("Bugsnag-Api-Key", n.apiKey || e._config.apiKey),
			i.setRequestHeader("Bugsnag-Payload-Version", "4"),
			i.setRequestHeader("Bugsnag-Sent-At", new Date().toISOString()),
			e._config.sendPayloadChecksums &&
			typeof Promise < "u" &&
			Promise.toString().indexOf("[native code]") !== -1
				? tr(r, u)
						.then(function (s) {
							(s && i.setRequestHeader("Bugsnag-Integrity", s), i.send(u));
						})
						.catch(function (s) {
							(e._logger.error(s), i.send(u));
						})
				: i.send(u));
	} catch (s) {
		e._logger.error(s);
	}
});
/** @line 3666 */
(function (n, r) {
	void 0 === r && (r = function () {});
	try {
		var o = e._config.endpoints.notify;
		if (null === o) {
			var a = Error("Event not sent due to incomplete endpoint configuration");
			return r(a);
		}
		var i = new t.XMLHttpRequest(),
			s = eH.event(n, e._config.redactedKeys);
		((i.onreadystatechange = function () {
			if (i.readyState === t.XMLHttpRequest.DONE) {
				var n = i.status;
				if (0 === n || n >= 400) {
					var o = Error("Request failed with status " + n);
					(e._logger.error("Event failed to send…", o),
						s.length > 1e6 &&
							e._logger.warn("Event oversized (" + (s.length / 1e6).toFixed(2) + " MB)"),
						r(o));
				} else r(null);
			}
		}),
			i.open("POST", o),
			i.setRequestHeader("Content-Type", "application/json"),
			i.setRequestHeader("Bugsnag-Api-Key", n.apiKey || e._config.apiKey),
			i.setRequestHeader("Bugsnag-Payload-Version", "4"),
			i.setRequestHeader("Bugsnag-Sent-At", new Date().toISOString()),
			e._config.sendPayloadChecksums &&
			"u" > typeof Promise &&
			-1 !== Promise.toString().indexOf("[native code]")
				? eX(t, s)
						.then(function (e) {
							(e && i.setRequestHeader("Bugsnag-Integrity", e), i.send(s));
						})
						.catch(function (t) {
							(e._logger.error(t), i.send(s));
						})
				: i.send(s));
	} catch (t) {
		e._logger.error(t);
	}
});
/** @line 3678 */
(function () {
	if (req.readyState === win.XMLHttpRequest.DONE) {
		var status = req.status;
		if (status === 0 || status >= 400) {
			var _err = new Error("Request failed with status " + status);
			client._logger.error("Event failed to send\u2026", _err);
			if (body.length > 1e6) {
				client._logger.warn("Event oversized (" + (body.length / 1e6).toFixed(2) + " MB)");
			}
			cb(_err);
		} else {
			cb(null);
		}
	}
});
/** @line 3678 */
(function () {
	if (i.readyState === r.XMLHttpRequest.DONE) {
		var s = i.status;
		if (s === 0 || s >= 400) {
			var f = new Error("Request failed with status " + s);
			(e._logger.error("Event failed to send\u2026", f),
				u.length > 1e6 &&
					e._logger.warn("Event oversized (" + (u.length / 1e6).toFixed(2) + " MB)"),
				t(f));
		} else t(null);
	}
});
/** @line 3678 */
(function () {
	if (i.readyState === t.XMLHttpRequest.DONE) {
		var n = i.status;
		if (0 === n || n >= 400) {
			var o = Error("Request failed with status " + n);
			(e._logger.error("Event failed to send…", o),
				s.length > 1e6 &&
					e._logger.warn("Event oversized (" + (s.length / 1e6).toFixed(2) + " MB)"),
				r(o));
		} else r(null);
	}
});
/** @line 3715 */
(function (session, cb) {
	if (cb === void 0) {
		cb = function () {};
	}
	try {
		var url2 = client._config.endpoints.sessions;
		if (url2 === null) {
			var err = new Error("Session not sent due to incomplete endpoint configuration");
			return cb(err);
		}
		var req = new win.XMLHttpRequest();
		var body = _$jsonPayload_31.session(session, client._config.redactedKeys);
		req.onreadystatechange = function () {
			if (req.readyState === win.XMLHttpRequest.DONE) {
				var status = req.status;
				if (status === 0 || status >= 400) {
					var _err2 = new Error("Request failed with status " + status);
					client._logger.error("Session failed to send\u2026", _err2);
					cb(_err2);
				} else {
					cb(null);
				}
			}
		};
		req.open("POST", url2);
		req.setRequestHeader("Content-Type", "application/json");
		req.setRequestHeader("Bugsnag-Api-Key", client._config.apiKey);
		req.setRequestHeader("Bugsnag-Payload-Version", "1");
		req.setRequestHeader("Bugsnag-Sent-At", /* @__PURE__ */ new Date().toISOString());
		if (
			client._config.sendPayloadChecksums &&
			typeof Promise !== "undefined" &&
			Promise.toString().indexOf("[native code]") !== -1
		) {
			getIntegrityHeaderValue(win, body)
				.then(function (integrity) {
					if (integrity) {
						req.setRequestHeader("Bugsnag-Integrity", integrity);
					}
					req.send(body);
				})
				["catch"](function (err2) {
					client._logger.error(err2);
					req.send(body);
				});
		} else {
			req.send(body);
		}
	} catch (e) {
		client._logger.error(e);
	}
});
/** @line 3715 */
(function (n, t) {
	t === void 0 && (t = function () {});
	try {
		var a = e._config.endpoints.sessions;
		if (a === null) {
			var o = new Error("Session not sent due to incomplete endpoint configuration");
			return t(o);
		}
		var i = new r.XMLHttpRequest(),
			u = H.session(n, e._config.redactedKeys);
		((i.onreadystatechange = function () {
			if (i.readyState === r.XMLHttpRequest.DONE) {
				var s = i.status;
				if (s === 0 || s >= 400) {
					var f = new Error("Request failed with status " + s);
					(e._logger.error("Session failed to send\u2026", f), t(f));
				} else t(null);
			}
		}),
			i.open("POST", a),
			i.setRequestHeader("Content-Type", "application/json"),
			i.setRequestHeader("Bugsnag-Api-Key", e._config.apiKey),
			i.setRequestHeader("Bugsnag-Payload-Version", "1"),
			i.setRequestHeader("Bugsnag-Sent-At", new Date().toISOString()),
			e._config.sendPayloadChecksums &&
			typeof Promise < "u" &&
			Promise.toString().indexOf("[native code]") !== -1
				? tr(r, u)
						.then(function (s) {
							(s && i.setRequestHeader("Bugsnag-Integrity", s), i.send(u));
						})
						.catch(function (s) {
							(e._logger.error(s), i.send(u));
						})
				: i.send(u));
	} catch (s) {
		e._logger.error(s);
	}
});
/** @line 3715 */
(function (n, r) {
	void 0 === r && (r = function () {});
	try {
		var o = e._config.endpoints.sessions;
		if (null === o) {
			var a = Error("Session not sent due to incomplete endpoint configuration");
			return r(a);
		}
		var i = new t.XMLHttpRequest(),
			s = eH.session(n, e._config.redactedKeys);
		((i.onreadystatechange = function () {
			if (i.readyState === t.XMLHttpRequest.DONE) {
				var n = i.status;
				if (0 === n || n >= 400) {
					var o = Error("Request failed with status " + n);
					(e._logger.error("Session failed to send…", o), r(o));
				} else r(null);
			}
		}),
			i.open("POST", o),
			i.setRequestHeader("Content-Type", "application/json"),
			i.setRequestHeader("Bugsnag-Api-Key", e._config.apiKey),
			i.setRequestHeader("Bugsnag-Payload-Version", "1"),
			i.setRequestHeader("Bugsnag-Sent-At", new Date().toISOString()),
			e._config.sendPayloadChecksums &&
			"u" > typeof Promise &&
			-1 !== Promise.toString().indexOf("[native code]")
				? eX(t, s)
						.then(function (e) {
							(e && i.setRequestHeader("Bugsnag-Integrity", e), i.send(s));
						})
						.catch(function (t) {
							(e._logger.error(t), i.send(s));
						})
				: i.send(s));
	} catch (t) {
		e._logger.error(t);
	}
});
/** @line 3727 */
(function () {
	if (req.readyState === win.XMLHttpRequest.DONE) {
		var status = req.status;
		if (status === 0 || status >= 400) {
			var _err2 = new Error("Request failed with status " + status);
			client._logger.error("Session failed to send\u2026", _err2);
			cb(_err2);
		} else {
			cb(null);
		}
	}
});
/** @line 3727 */
(function () {
	if (i.readyState === r.XMLHttpRequest.DONE) {
		var s = i.status;
		if (s === 0 || s >= 400) {
			var f = new Error("Request failed with status " + s);
			(e._logger.error("Session failed to send\u2026", f), t(f));
		} else t(null);
	}
});
/** @line 3727 */
(function () {
	if (i.readyState === t.XMLHttpRequest.DONE) {
		var n = i.status;
		if (0 === n || n >= 400) {
			var o = Error("Request failed with status " + n);
			(e._logger.error("Session failed to send…", o), r(o));
		} else r(null);
	}
});
/** @line 3799 */
(function (opts) {
	if (typeof opts === "string")
		opts = {
			apiKey: opts,
		};
	if (!opts) opts = {};
	var internalPlugins = [
		// add browser-specific plugins
		_$app_40,
		_$device_42(),
		_$context_41(),
		_$request_43(),
		_$throttle_51,
		_$session_44,
		_$clientIp_45,
		_$stripQueryString_52,
		_$onerror_53(),
		_$unhandledRejection_54(),
		_$navigationBreadcrumbs_49(),
		_$interactionBreadcrumbs_48(),
		_$networkBreadcrumbs_50(),
		_$consoleBreadcrumbs_46,
		// this one added last to avoid wrapping functionality before bugsnag uses it
		_$inlineScriptContent_47(),
	];
	var bugsnag = new _$Client_14(opts, __schema_12, internalPlugins, {
		name,
		version,
		url,
	});
	bugsnag._setDelivery(window.XDomainRequest ? _$delivery_38 : _$delivery_39);
	bugsnag._logger.debug("Loaded!");
	bugsnag.leaveBreadcrumb("Bugsnag loaded", {}, "state");
	return bugsnag._config.autoTrackSessions ? bugsnag.startSession() : bugsnag;
});
/** @line 3799 */
(function (e) {
	(typeof e == "string" && (e = { apiKey: e }), e || (e = {}));
	var r = [ct, dt(), lt(), gt(), ht, Rt, Dt, _e, at(), ot(), Ge(), Ot(), Et(), je, xt()],
		n = new ce(e, Ft, r, { name: Mt, version: Bt, url: Ct });
	return (
		n._setDelivery(window.XDomainRequest ? ve : Lt),
		n._logger.debug("Loaded!"),
		n.leaveBreadcrumb("Bugsnag loaded", {}, "state"),
		n._config.autoTrackSessions ? n.startSession() : n
	);
});
/** @line 3799 */
(function (e) {
	("string" == typeof e && (e = { apiKey: e }), e || (e = {}));
	var t,
		n,
		a,
		i,
		s,
		u,
		c,
		l,
		f,
		d,
		g = new ee(
			e,
			eG,
			[
				ed,
				(void 0 === n && (n = navigator),
				void 0 === a && (a = window),
				{
					load: function (e) {
						var t = {
							locale: n.browserLanguage || n.systemLanguage || n.userLanguage || n.language,
							userAgent: n.userAgent,
						};
						(a && a.screen && a.screen.orientation && a.screen.orientation.type
							? (t.orientation = a.screen.orientation.type)
							: a &&
								a.document &&
								(t.orientation =
									a.document.documentElement.clientWidth > a.document.documentElement.clientHeight
										? "landscape"
										: "portrait"),
							e._config.generateAnonymousId && (t.id = eh(a)),
							e.addOnSession(function (n) {
								((n.device = m({}, n.device, t)), e._config.collectUserIp || ep(n));
							}),
							e.addOnError(function (n) {
								((n.device = m({}, n.device, t, { time: new Date() })),
									e._config.collectUserIp || ep(n));
							}, !0));
					},
					configSchema: {
						generateAnonymousId: {
							validate: function (e) {
								return !0 === e || !1 === e;
							},
							defaultValue: function () {
								return !0;
							},
							message: "should be true|false",
						},
					},
				}),
				(void 0 === i && (i = window),
				{
					load: function (e) {
						e.addOnError(function (e) {
							void 0 === e.context && (e.context = i.location.pathname);
						}, !0);
					},
				}),
				(void 0 === s && (s = window),
				{
					load: function (e) {
						e.addOnError(function (e) {
							(e.request && e.request.url) ||
								(e.request = m({}, e.request, { url: s.location.href }));
						}, !0);
					},
				}),
				ev,
				eB,
				eI,
				eA,
				(void 0 === u && (u = window),
				void 0 === c && (c = "window onerror"),
				{
					load: function (e) {
						if (e._config.autoDetectErrors && e._config.enabledErrorTypes.unhandledExceptions) {
							var t = u.onerror;
							u.onerror = function (n, r, o, a, i) {
								if (0 === o && /Script error\.?/.test(n))
									e._logger.warn(
										"Ignoring cross-domain or eval script error. See docs: https://tinyurl.com/yy3rn63z",
									);
								else {
									var s,
										u = {
											severity: "error",
											unhandled: !0,
											severityReason: { type: "unhandledException" },
										};
									if (i) es((s = e.Event.create(i, !0, u, c, 1)).errors[0].stacktrace, r, o, a);
									else if (
										"object" != typeof n ||
										null === n ||
										(r && "string" == typeof r) ||
										o ||
										a ||
										i
									)
										es((s = e.Event.create(n, !0, u, c, 1)).errors[0].stacktrace, r, o, a);
									else {
										var l = n.type ? "Event: " + n.type : "Error",
											f = n.message || n.detail || "";
										(((s = e.Event.create({ name: l, message: f }, !0, u, c, 1)).originalError = n),
											s.addMetadata(c, { event: n, extraParameters: r }));
									}
									e._notify(s);
								}
								try {
									t.apply(this, arguments);
								} catch (e) {}
							};
						}
					},
				}),
				(void 0 === t && (t = window),
				{
					load: function (e) {
						if (e._config.autoDetectErrors && e._config.enabledErrorTypes.unhandledRejections) {
							var n = function (t) {
								var n = t.reason,
									r = !1;
								try {
									t.detail && t.detail.reason && ((n = t.detail.reason), (r = !0));
								} catch (e) {}
								var o = !e._config.reportUnhandledPromiseRejectionsAsHandled,
									a = e.Event.create(
										n,
										!1,
										{
											severity: "error",
											unhandled: o,
											severityReason: { type: "unhandledPromiseRejection" },
										},
										"unhandledrejection handler",
										1,
										e._logger,
									);
								(r && S(a.errors[0].stacktrace, ec(n)),
									e._notify(a, function (e) {
										if (T(e.originalError) && !e.originalError.stack) {
											var t;
											e.addMetadata(
												"unhandledRejection handler",
												(((t = {})[Object.prototype.toString.call(e.originalError)] = {
													name: e.originalError.name,
													message: e.originalError.message,
													code: e.originalError.code,
												}),
												t),
											);
										}
									}));
							};
							"addEventListener" in t
								? t.addEventListener("unhandledrejection", n)
								: (t.onunhandledrejection = function (e, t) {
										n({ detail: { reason: e, promise: t } });
									});
						}
					},
				}),
				eN(),
				(void 0 === l && (l = window),
				{
					load: function (e) {
						"addEventListener" in l &&
							e._isBreadcrumbTypeEnabled("user") &&
							l.addEventListener(
								"click",
								function (t) {
									var n, r, o, a;
									try {
										((a = (o = t.target).textContent || o.innerText || "") ||
											("submit" !== o.type && "button" !== o.type) ||
											(a = o.value),
											(n = (a = a.replace(eP, "$1")).length > 140 ? a.slice(0, 135) + "(...)" : a),
											(r = (function e(t, n) {
												var r = [t.tagName];
												if (
													(t.id && r.push("#" + t.id),
													t.className &&
														t.className.length &&
														r.push("." + t.className.split(" ").join(".")),
													!n.document.querySelectorAll || !Array.prototype.indexOf)
												)
													return r.join("");
												try {
													if (1 === n.document.querySelectorAll(r.join("")).length)
														return r.join("");
												} catch (e) {
													return r.join("");
												}
												if (t.parentNode.childNodes.length > 1) {
													var o = Array.prototype.indexOf.call(t.parentNode.childNodes, t) + 1;
													r.push(":nth-child(" + o + ")");
												}
												return 1 === n.document.querySelectorAll(r.join("")).length
													? r.join("")
													: t.parentNode
														? e(t.parentNode, n) + " > " + r.join("")
														: r.join("");
											})(t.target, l)));
									} catch (t) {
										((n = "[hidden]"),
											(r = "[hidden]"),
											e._logger.error(
												"Cross domain error when tracking click event. See docs: https://tinyurl.com/yy3rn63z",
											));
									}
									e.leaveBreadcrumb("UI click", { targetText: n, targetSelector: r }, "user");
								},
								!0,
							);
					},
				}),
				ej(),
				em,
				(void 0 === f && (f = document),
				void 0 === d && (d = window),
				{
					load: function (e) {
						if (e._config.trackInlineScripts) {
							var t = d.location.href,
								n = "",
								a = f.attachEvent ? "complete" === f.readyState : "loading" !== f.readyState,
								i = function () {
									return f.documentElement.outerHTML;
								};
							n = i();
							var s = f.onreadystatechange;
							f.onreadystatechange = function () {
								"interactive" === f.readyState && ((n = i()), (a = !0));
								try {
									s.apply(this, arguments);
								} catch (e) {}
							};
							var u = null,
								c = function (e) {
									u = e;
								},
								l = function () {
									var e = f.currentScript || u;
									if (!e && !a) {
										var t = f.scripts || f.getElementsByTagName("script");
										e = t[t.length - 1];
									}
									return e;
								},
								g = function (e) {
									(a && n) || (n = i());
									var t = ["\x3c!-- DOC START --\x3e"].concat(n.split("\n")),
										o = e - 1,
										s = Math.max(o - 3, 0),
										u = Math.min(o + 3, t.length);
									return r(
										t.slice(s, u),
										function (e, t, n) {
											return ((e[s + 1 + n] = t.length <= 200 ? t : t.substr(0, 200)), e);
										},
										{},
									);
								};
							e.addOnError(function (e) {
								e.errors[0].stacktrace = o(e.errors[0].stacktrace, function (e) {
									return !/__trace__$/.test(e.method);
								});
								var n = e.errors[0].stacktrace[0],
									r = function (e) {
										return e.replace(/#.*$/, "").replace(/\?.*$/, "");
									};
								if (!n || !n.file || r(n.file) === r(t)) {
									var a = l();
									if (a) {
										var i = a.innerHTML;
										(e.addMetadata("script", "content", i.length <= 5e5 ? i : i.substr(0, 5e5)),
											n && n.lineNumber && (n.code = g(n.lineNumber)));
									}
								}
							}, !0);
							var h = S(
								["setTimeout", "setInterval", "setImmediate", "requestAnimationFrame"],
								function (e) {
									return eL(d, e, function (e) {
										return p(e, function (e) {
											return {
												get: function () {
													return e[0];
												},
												replace: function (t) {
													e[0] = t;
												},
											};
										});
									});
								},
							)[0];
							S(
								[
									"EventTarget",
									"Window",
									"Node",
									"ApplicationCache",
									"AudioTrackList",
									"ChannelMergerNode",
									"CryptoOperation",
									"EventSource",
									"FileReader",
									"HTMLUnknownElement",
									"IDBDatabase",
									"IDBRequest",
									"IDBTransaction",
									"KeyOperation",
									"MediaController",
									"MessagePort",
									"ModalWindow",
									"Notification",
									"SVGElementInstance",
									"Screen",
									"TextTrack",
									"TextTrackCue",
									"TextTrackList",
									"WebSocket",
									"WebSocketWorker",
									"Worker",
									"XMLHttpRequest",
									"XMLHttpRequestEventTarget",
									"XMLHttpRequestUpload",
									"MediaSource",
									"MediaRecorder",
									"MediaStream",
									"ServiceWorker",
									"ServiceWorkerContainer",
									"ServiceWorkerRegistration",
									"BroadcastChannel",
									"RTCPeerConnection",
									"RTCDataChannel",
									"AbortSignal",
									"MediaQueryList",
									"ShadowRoot",
									"FontFaceSet",
									"Animation",
									"PermissionStatus",
									"PaymentRequest",
									"VideoTrackList",
								],
								function (e) {
									d[e] &&
										d[e].prototype &&
										Object.prototype.hasOwnProperty.call(d[e].prototype, "addEventListener") &&
										(eL(d[e].prototype, "addEventListener", function (e) {
											return p(e, eC);
										}),
										eL(d[e].prototype, "removeEventListener", function (e) {
											return p(e, eC, !0);
										}));
								},
							);
						}
						function p(e, t, n) {
							return (
								void 0 === n && (n = !1),
								function () {
									for (var r = arguments.length, o = Array(r), a = 0; a < r; a++)
										o[a] = arguments[a];
									try {
										var i = t(o),
											s = i.get();
										if ((n && e.apply(this, o), "function" != typeof s)) return e.apply(this, o);
										if (s.__trace__) i.replace(s.__trace__);
										else {
											var u = l();
											((s.__trace__ = function () {
												(c(u),
													h(function () {
														c(null);
													}, 0));
												for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
													t[n] = arguments[n];
												var r = s.apply(this, t);
												return (c(null), r);
											}),
												(s.__trace__.__trace__ = s.__trace__),
												i.replace(s.__trace__));
										}
									} catch (e) {}
									if (e.apply) return e.apply(this, o);
									switch (o.length) {
										case 1:
											return e(o[0]);
										case 2:
											return e(o[0], o[1]);
										default:
											return e();
									}
								}
							);
						}
					},
					configSchema: {
						trackInlineScripts: {
							validate: function (e) {
								return !0 === e || !1 === e;
							},
							defaultValue: function () {
								return !0;
							},
							message: "should be true|false",
						},
					},
				}),
			],
			{
				name: "Bugsnag JavaScript",
				version: "9.1.0",
				url: "https://github.com/bugsnag/bugsnag-js",
			},
		);
	return (
		g._setDelivery(window.XDomainRequest ? eU : eJ),
		g._logger.debug("Loaded!"),
		g.leaveBreadcrumb("Bugsnag loaded", {}, "state"),
		g._config.autoTrackSessions ? g.startSession() : g
	);
});
/** @line 3824 */
(function (opts) {
	if (Bugsnag._client) {
		Bugsnag._client._logger.warn("Bugsnag.start() was called more than once. Ignoring.");
		return Bugsnag._client;
	}
	Bugsnag._client = Bugsnag.createClient(opts);
	return Bugsnag._client;
});
/** @line 3824 */
(function (e) {
	return N._client
		? (N._client._logger.warn("Bugsnag.start() was called more than once. Ignoring."), N._client)
		: ((N._client = N.createClient(e)), N._client);
});
/** @line 3838 */
(function () {
	if (!Bugsnag._client) return console.log("Bugsnag." + m + "() was called before Bugsnag.start()");
	Bugsnag._client._depth += 1;
	var ret = Bugsnag._client[m].apply(Bugsnag._client, arguments);
	Bugsnag._client._depth -= 1;
	return ret;
});
/** @line 3838 */
(function () {
	if (!N._client) return console.log("Bugsnag." + e + "() was called before Bugsnag.start()");
	N._client._depth += 1;
	var r = N._client[e].apply(N._client, arguments);
	return ((N._client._depth -= 1), r);
});
