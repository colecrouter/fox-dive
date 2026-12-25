// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package numeral
 * @version 2.0.6
 * @source https://unpkg.com/numeral@2.0.6/numeral.js
 * @license MIT
 */
/** @line 9 */
(function (global, factory) {
	if (typeof define === "function" && define.amd) {
		define(factory);
	} else if (typeof module === "object" && module.exports) {
		module.exports = factory();
	} else {
		global.numeral = factory();
	}
});
/** @line 9 */
(function (n, s) {
	typeof define == "function" && define.amd
		? define(s)
		: typeof M == "object" && M.exports
			? (M.exports = s())
			: (n.numeral = s());
});
/** @line 17 */
(function() {
        var numeral, _, VERSION = "2.0.6", formats = {}, locales = {}, defaults = {
          currentLocale: "en",
          zeroFormat: null,
          nullFormat: null,
          defaultFormat: "0,0",
          scalePercentBy100: true
        }, options = {
          currentLocale: defaults.currentLocale,
          zeroFormat: defaults.zeroFormat,
          nullFormat: defaults.nullFormat,
          defaultFormat: defaults.defaultFormat,
          scalePercentBy100: defaults.scalePercentBy100
        };
        function Numeral(input, number) {
          this._input = input;
          this._value = number;
        }
        numeral = function(input) {
          var value, kind, unformatFunction, regexp;
          if (numeral.isNumeral(input)) {
            value = input.value();
          } else if (input === 0 || typeof input === "undefined") {
            value = 0;
          } else if (input === null || _.isNaN(input)) {
            value = null;
          } else if (typeof input === "string") {
            if (options.zeroFormat && input === options.zeroFormat) {
              value = 0;
            } else if (options.nullFormat && input === options.nullFormat || !input.replace(/[^0-9]+/g, "").length) {
              value = null;
            } else {
              for (kind in formats) {
                regexp = typeof formats[kind].regexps.unformat === "function" ? formats[kind].regexps.unformat() : formats[kind].regexps.unformat;
                if (regexp && input.match(regexp)) {
                  unformatFunction = formats[kind].unformat;
                  break;
                }
              }
              unformatFunction = unformatFunction || numeral._.stringToNumber;
              value = unformatFunction(input);
            }
          } else {
            value = Number(input) || null;
          }
          return new Numeral(input, value);
        };
        numeral.version = VERSION;
        numeral.isNumeral = function(obj) {
          return obj instanceof Numeral;
        };
        numeral._ = _ = {
          // formats numbers separators, decimals places, signs, abbreviations
          numberToFormat: function(value, format, roundingFunction) {
            var locale = locales[numeral.options.currentLocale], negP = false, optDec = false, leadingCount = 0, abbr = "", trillion = 1e12, billion = 1e9, million = 1e6, thousand = 1e3, decimal = "", neg = false, abbrForce, abs, min, max, power, int, precision, signed, thousands, output;
            value = value || 0;
            abs = Math.abs(value);
            if (numeral._.includes(format, "(")) {
              negP = true;
              format = format.replace(/[\(|\)]/g, "");
            } else if (numeral._.includes(format, "+") || numeral._.includes(format, "-")) {
              signed = numeral._.includes(format, "+") ? format.indexOf("+") : value < 0 ? format.indexOf("-") : -1;
              format = format.replace(/[\+|\-]/g, "");
            }
            if (numeral._.includes(format, "a")) {
              abbrForce = format.match(/a(k|m|b|t)?/);
              abbrForce = abbrForce ? abbrForce[1] : false;
              if (numeral._.includes(format, " a")) {
                abbr = " ";
              }
              format = format.replace(new RegExp(abbr + "a[kmbt]?"), "");
              if (abs >= trillion && !abbrForce || abbrForce === "t") {
                abbr += locale.abbreviations.trillion;
                value = value / trillion;
              } else if (abs < trillion && abs >= billion && !abbrForce || abbrForce === "b") {
                abbr += locale.abbreviations.billion;
                value = value / billion;
              } else if (abs < billion && abs >= million && !abbrForce || abbrForce === "m") {
                abbr += locale.abbreviations.million;
                value = value / million;
              } else if (abs < million && abs >= thousand && !abbrForce || abbrForce === "k") {
                abbr += locale.abbreviations.thousand;
                value = value / thousand;
              }
            }
            if (numeral._.includes(format, "[.]")) {
              optDec = true;
              format = format.replace("[.]", ".");
            }
            int = value.toString().split(".")[0];
            precision = format.split(".")[1];
            thousands = format.indexOf(",");
            leadingCount = (format.split(".")[0].split(",")[0].match(/0/g) || []).length;
            if (precision) {
              if (numeral._.includes(precision, "[")) {
                precision = precision.replace("]", "");
                precision = precision.split("[");
                decimal = numeral._.toFixed(value, precision[0].length + precision[1].length, roundingFunction, precision[1].length);
              } else {
                decimal = numeral._.toFixed(value, precision.length, roundingFunction);
              }
              int = decimal.split(".")[0];
              if (numeral._.includes(decimal, ".")) {
                decimal = locale.delimiters.decimal + decimal.split(".")[1];
              } else {
                decimal = "";
              }
              if (optDec && Number(decimal.slice(1)) === 0) {
                decimal = "";
              }
            } else {
              int = numeral._.toFixed(value, 0, roundingFunction);
            }
            if (abbr && !abbrForce && Number(int) >= 1e3 && abbr !== locale.abbreviations.trillion) {
              int = String(Number(int) / 1e3);
              switch (abbr) {
                case locale.abbreviations.thousand:
                  abbr = locale.abbreviations.million;
                  break;
                case locale.abbreviations.million:
                  abbr = locale.abbreviations.billion;
                  break;
                case locale.abbreviations.billion:
                  abbr = locale.abbreviations.trillion;
                  break;
              }
            }
            if (numeral._.includes(int, "-")) {
              int = int.slice(1);
              neg = true;
            }
            if (int.length < leadingCount) {
              for (var i = leadingCount - int.length; i > 0; i--) {
                int = "0" + int;
              }
            }
            if (thousands > -1) {
              int = int.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1" + locale.delimiters.thousands);
            }
            if (format.indexOf(".") === 0) {
              int = "";
            }
            output = int + decimal + (abbr ? abbr : "");
            if (negP) {
              output = (negP && neg ? "(" : "") + output + (negP && neg ? ")" : "");
            } else {
              if (signed >= 0) {
                output = signed === 0 ? (neg ? "-" : "+") + output : output + (neg ? "-" : "+");
              } else if (neg) {
                output = "-" + output;
              }
            }
            return output;
          },
          // unformats numbers separators, decimals places, signs, abbreviations
          stringToNumber: function(string) {
            var locale = locales[options.currentLocale], stringOriginal = string, abbreviations = {
              thousand: 3,
              million: 6,
              billion: 9,
              trillion: 12
            }, abbreviation, value, i, regexp;
            if (options.zeroFormat && string === options.zeroFormat) {
              value = 0;
            } else if (options.nullFormat && string === options.nullFormat || !string.replace(/[^0-9]+/g, "").length) {
              value = null;
            } else {
              value = 1;
              if (locale.delimiters.decimal !== ".") {
                string = string.replace(/\./g, "").replace(locale.delimiters.decimal, ".");
              }
              for (abbreviation in abbreviations) {
                regexp = new RegExp("[^a-zA-Z]" + locale.abbreviations[abbreviation] + "(?:\\)|(\\" + locale.currency.symbol + ")?(?:\\))?)?$");
                if (stringOriginal.match(regexp)) {
                  value *= Math.pow(10, abbreviations[abbreviation]);
                  break;
                }
              }
              value *= (string.split("-").length + Math.min(string.split("(").length - 1, string.split(")").length - 1)) % 2 ? 1 : -1;
              string = string.replace(/[^0-9\.]+/g, "");
              value *= Number(string);
            }
            return value;
          },
          isNaN: function(value) {
            return typeof value === "number" && isNaN(value);
          },
          includes: function(string, search) {
            return string.indexOf(search) !== -1;
          },
          insert: function(string, subString, start) {
            return string.slice(0, start) + subString + string.slice(start);
          },
          reduce: function(array, callback) {
            if (this === null) {
              throw new TypeError("Array.prototype.reduce called on null or undefined");
            }
            if (typeof callback !== "function") {
              throw new TypeError(callback + " is not a function");
            }
            var t = Object(array), len = t.length >>> 0, k = 0, value;
            if (arguments.length === 3) {
              value = arguments[2];
            } else {
              while (k < len && !(k in t)) {
                k++;
              }
              if (k >= len) {
                throw new TypeError("Reduce of empty array with no initial value");
              }
              value = t[k++];
            }
            for (; k < len; k++) {
              if (k in t) {
                value = callback(value, t[k], k, t);
              }
            }
            return value;
          },
          /**
           * Computes the multiplier necessary to make x >= 1,
           * effectively eliminating miscalculations caused by
           * finite precision.
           */
          multiplier: function(x2) {
            var parts = x2.toString().split(".");
            return parts.length < 2 ? 1 : Math.pow(10, parts[1].length);
          },
          /**
           * Given a variable number of arguments, returns the maximum
           * multiplier that must be used to normalize an operation involving
           * all of them.
           */
          correctionFactor: function() {
            var args = Array.prototype.slice.call(arguments);
            return args.reduce(function(accum, next) {
              var mn = _.multiplier(next);
              return accum > mn ? accum : mn;
            }, 1);
          },
          /**
           * Implementation of toFixed() that treats floats more like decimals
           *
           * Fixes binary rounding issues (eg. (0.615).toFixed(2) === '0.61') that present
           * problems for accounting- and finance-related software.
           */
          toFixed: function(value, maxDecimals, roundingFunction, optionals) {
            var splitValue = value.toString().split("."), minDecimals = maxDecimals - (optionals || 0), boundedPrecision, optionalsRegExp, power, output;
            if (splitValue.length === 2) {
              boundedPrecision = Math.min(Math.max(splitValue[1].length, minDecimals), maxDecimals);
            } else {
              boundedPrecision = minDecimals;
            }
            power = Math.pow(10, boundedPrecision);
            output = (roundingFunction(value + "e+" + boundedPrecision) / power).toFixed(boundedPrecision);
            if (optionals > maxDecimals - boundedPrecision) {
              optionalsRegExp = new RegExp("\\.?0{1," + (optionals - (maxDecimals - boundedPrecision)) + "}$");
              output = output.replace(optionalsRegExp, "");
            }
            return output;
          }
        };
        numeral.options = options;
        numeral.formats = formats;
        numeral.locales = locales;
        numeral.locale = function(key) {
          if (key) {
            options.currentLocale = key.toLowerCase();
          }
          return options.currentLocale;
        };
        numeral.localeData = function(key) {
          if (!key) {
            return locales[options.currentLocale];
          }
          key = key.toLowerCase();
          if (!locales[key]) {
            throw new Error("Unknown locale : " + key);
          }
          return locales[key];
        };
        numeral.reset = function() {
          for (var property in defaults) {
            options[property] = defaults[property];
          }
        };
        numeral.zeroFormat = function(format) {
          options.zeroFormat = typeof format === "string" ? format : null;
        };
        numeral.nullFormat = function(format) {
          options.nullFormat = typeof format === "string" ? format : null;
        };
        numeral.defaultFormat = function(format) {
          options.defaultFormat = typeof format === "string" ? format : "0.0";
        };
        numeral.register = function(type, name, format) {
          name = name.toLowerCase();
          if (this[type + "s"][name]) {
            throw new TypeError(name + " " + type + " already registered.");
          }
          this[type + "s"][name] = format;
          return format;
        };
        numeral.validate = function(val, culture) {
          var _decimalSep, _thousandSep, _currSymbol, _valArray, _abbrObj, _thousandRegEx, localeData, temp;
          if (typeof val !== "string") {
            val += "";
            if (console.warn) {
              console.warn("Numeral.js: Value is not string. It has been co-erced to: ", val);
            }
          }
          val = val.trim();
          if (!!val.match(/^\d+$/)) {
            return true;
          }
          if (val === "") {
            return false;
          }
          try {
            localeData = numeral.localeData(culture);
          } catch (e) {
            localeData = numeral.localeData(numeral.locale());
          }
          _currSymbol = localeData.currency.symbol;
          _abbrObj = localeData.abbreviations;
          _decimalSep = localeData.delimiters.decimal;
          if (localeData.delimiters.thousands === ".") {
            _thousandSep = "\\.";
          } else {
            _thousandSep = localeData.delimiters.thousands;
          }
          temp = val.match(/^[^\d]+/);
          if (temp !== null) {
            val = val.substr(1);
            if (temp[0] !== _currSymbol) {
              return false;
            }
          }
          temp = val.match(/[^\d]+$/);
          if (temp !== null) {
            val = val.slice(0, -1);
            if (temp[0] !== _abbrObj.thousand && temp[0] !== _abbrObj.million && temp[0] !== _abbrObj.billion && temp[0] !== _abbrObj.trillion) {
              return false;
            }
          }
          _thousandRegEx = new RegExp(_thousandSep + "{2}");
          if (!val.match(/[^\d.,]/g)) {
            _valArray = val.split(_decimalSep);
            if (_valArray.length > 2) {
              return false;
            } else {
              if (_valArray.length < 2) {
                return !!_valArray[0].match(/^\d+.*\d$/) && !_valArray[0].match(_thousandRegEx);
              } else {
                if (_valArray[0].length === 1) {
                  return !!_valArray[0].match(/^\d+$/) && !_valArray[0].match(_thousandRegEx) && !!_valArray[1].match(/^\d+$/);
                } else {
                  return !!_valArray[0].match(/^\d+.*\d$/) && !_valArray[0].match(_thousandRegEx) && !!_valArray[1].match(/^\d+$/);
                }
              }
            }
          }
          return false;
        };
        numeral.fn = Numeral.prototype = {
          clone: function() {
            return numeral(this);
          },
          format: function(inputString, roundingFunction) {
            var value = this._value, format = inputString || options.defaultFormat, kind, output, formatFunction;
            roundingFunction = roundingFunction || Math.round;
            if (value === 0 && options.zeroFormat !== null) {
              output = options.zeroFormat;
            } else if (value === null && options.nullFormat !== null) {
              output = options.nullFormat;
            } else {
              for (kind in formats) {
                if (format.match(formats[kind].regexps.format)) {
                  formatFunction = formats[kind].format;
                  break;
                }
              }
              formatFunction = formatFunction || numeral._.numberToFormat;
              output = formatFunction(value, format, roundingFunction);
            }
            return output;
          },
          value: function() {
            return this._value;
          },
          input: function() {
            return this._input;
          },
          set: function(value) {
            this._value = Number(value);
            return this;
          },
          add: function(value) {
            var corrFactor = _.correctionFactor.call(null, this._value, value);
            function cback(accum, curr, currI, O) {
              return accum + Math.round(corrFactor * curr);
            }
            this._value = _.reduce([this._value, value], cback, 0) / corrFactor;
            return this;
          },
          subtract: function(value) {
            var corrFactor = _.correctionFactor.call(null, this._value, value);
            function cback(accum, curr, currI, O) {
              return accum - Math.round(corrFactor * curr);
            }
            this._value = _.reduce([value], cback, Math.round(this._value * corrFactor)) / corrFactor;
            return this;
          },
          multiply: function(value) {
            function cback(accum, curr, currI, O) {
              var corrFactor = _.correctionFactor(accum, curr);
              return Math.round(accum * corrFactor) * Math.round(curr * corrFactor) / Math.round(corrFactor * corrFactor);
            }
            this._value = _.reduce([this._value, value], cback, 1);
            return this;
          },
          divide: function(value) {
            function cback(accum, curr, currI, O) {
              var corrFactor = _.correctionFactor(accum, curr);
              return Math.round(accum * corrFactor) / Math.round(curr * corrFactor);
            }
            this._value = _.reduce([this._value, value], cback);
            return this;
          },
          difference: function(value) {
            return Math.abs(numeral(this._value).subtract(value).value());
          }
        };
        numeral.register("locale", "en", {
          delimiters: {
            thousands: ",",
            decimal: "."
          },
          abbreviations: {
            thousand: "k",
            million: "m",
            billion: "b",
            trillion: "t"
          },
          ordinal: function(number) {
            var b = number % 10;
            return ~~(number % 100 / 10) === 1 ? "th" : b === 1 ? "st" : b === 2 ? "nd" : b === 3 ? "rd" : "th";
          },
          currency: {
            symbol: "$"
          }
        });
        (function() {
          numeral.register("format", "bps", {
            regexps: {
              format: /(BPS)/,
              unformat: /(BPS)/
            },
            format: function(value, format, roundingFunction) {
              var space = numeral._.includes(format, " BPS") ? " " : "", output;
              value = value * 1e4;
              format = format.replace(/\s?BPS/, "");
              output = numeral._.numberToFormat(value, format, roundingFunction);
              if (numeral._.includes(output, ")")) {
                output = output.split("");
                output.splice(-1, 0, space + "BPS");
                output = output.join("");
              } else {
                output = output + space + "BPS";
              }
              return output;
            },
            unformat: function(string) {
              return +(numeral._.stringToNumber(string) * 1e-4).toFixed(15);
            }
          });
        })();
        (function() {
          var decimal = {
            base: 1e3,
            suffixes: ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"]
          }, binary = {
            base: 1024,
            suffixes: ["B", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"]
          };
          var allSuffixes = decimal.suffixes.concat(binary.suffixes.filter(function(item) {
            return decimal.suffixes.indexOf(item) < 0;
          }));
          var unformatRegex = allSuffixes.join("|");
          unformatRegex = "(" + unformatRegex.replace("B", "B(?!PS)") + ")";
          numeral.register("format", "bytes", {
            regexps: {
              format: /([0\s]i?b)/,
              unformat: new RegExp(unformatRegex)
            },
            format: function(value, format, roundingFunction) {
              var output, bytes = numeral._.includes(format, "ib") ? binary : decimal, suffix = numeral._.includes(format, " b") || numeral._.includes(format, " ib") ? " " : "", power, min, max;
              format = format.replace(/\s?i?b/, "");
              for (power = 0; power <= bytes.suffixes.length; power++) {
                min = Math.pow(bytes.base, power);
                max = Math.pow(bytes.base, power + 1);
                if (value === null || value === 0 || value >= min && value < max) {
                  suffix += bytes.suffixes[power];
                  if (min > 0) {
                    value = value / min;
                  }
                  break;
                }
              }
              output = numeral._.numberToFormat(value, format, roundingFunction);
              return output + suffix;
            },
            unformat: function(string) {
              var value = numeral._.stringToNumber(string), power, bytesMultiplier;
              if (value) {
                for (power = decimal.suffixes.length - 1; power >= 0; power--) {
                  if (numeral._.includes(string, decimal.suffixes[power])) {
                    bytesMultiplier = Math.pow(decimal.base, power);
                    break;
                  }
                  if (numeral._.includes(string, binary.suffixes[power])) {
                    bytesMultiplier = Math.pow(binary.base, power);
                    break;
                  }
                }
                value *= bytesMultiplier || 1;
              }
              return value;
            }
          });
        })();
        (function() {
          numeral.register("format", "currency", {
            regexps: {
              format: /(\$)/
            },
            format: function(value, format, roundingFunction) {
              var locale = numeral.locales[numeral.options.currentLocale], symbols = {
                before: format.match(/^([\+|\-|\(|\s|\$]*)/)[0],
                after: format.match(/([\+|\-|\)|\s|\$]*)$/)[0]
              }, output, symbol, i;
              format = format.replace(/\s?\$\s?/, "");
              output = numeral._.numberToFormat(value, format, roundingFunction);
              if (value >= 0) {
                symbols.before = symbols.before.replace(/[\-\(]/, "");
                symbols.after = symbols.after.replace(/[\-\)]/, "");
              } else if (value < 0 && (!numeral._.includes(symbols.before, "-") && !numeral._.includes(symbols.before, "("))) {
                symbols.before = "-" + symbols.before;
              }
              for (i = 0; i < symbols.before.length; i++) {
                symbol = symbols.before[i];
                switch (symbol) {
                  case "$":
                    output = numeral._.insert(output, locale.currency.symbol, i);
                    break;
                  case " ":
                    output = numeral._.insert(output, " ", i + locale.currency.symbol.length - 1);
                    break;
                }
              }
              for (i = symbols.after.length - 1; i >= 0; i--) {
                symbol = symbols.after[i];
                switch (symbol) {
                  case "$":
                    output = i === symbols.after.length - 1 ? output + locale.currency.symbol : numeral._.insert(output, locale.currency.symbol, -(symbols.after.length - (1 + i)));
                    break;
                  case " ":
                    output = i === symbols.after.length - 1 ? output + " " : numeral._.insert(output, " ", -(symbols.after.length - (1 + i) + locale.currency.symbol.length - 1));
                    break;
                }
              }
              return output;
            }
          });
        })();
        (function() {
          numeral.register("format", "exponential", {
            regexps: {
              format: /(e\+|e-)/,
              unformat: /(e\+|e-)/
            },
            format: function(value, format, roundingFunction) {
              var output, exponential = typeof value === "number" && !numeral._.isNaN(value) ? value.toExponential() : "0e+0", parts = exponential.split("e");
              format = format.replace(/e[\+|\-]{1}0/, "");
              output = numeral._.numberToFormat(Number(parts[0]), format, roundingFunction);
              return output + "e" + parts[1];
            },
            unformat: function(string) {
              var parts = numeral._.includes(string, "e+") ? string.split("e+") : string.split("e-"), value = Number(parts[0]), power = Number(parts[1]);
              power = numeral._.includes(string, "e-") ? power *= -1 : power;
              function cback(accum, curr, currI, O) {
                var corrFactor = numeral._.correctionFactor(accum, curr), num = accum * corrFactor * (curr * corrFactor) / (corrFactor * corrFactor);
                return num;
              }
              return numeral._.reduce([value, Math.pow(10, power)], cback, 1);
            }
          });
        })();
        (function() {
          numeral.register("format", "ordinal", {
            regexps: {
              format: /(o)/
            },
            format: function(value, format, roundingFunction) {
              var locale = numeral.locales[numeral.options.currentLocale], output, ordinal = numeral._.includes(format, " o") ? " " : "";
              format = format.replace(/\s?o/, "");
              ordinal += locale.ordinal(value);
              output = numeral._.numberToFormat(value, format, roundingFunction);
              return output + ordinal;
            }
          });
        })();
        (function() {
          numeral.register("format", "percentage", {
            regexps: {
              format: /(%)/,
              unformat: /(%)/
            },
            format: function(value, format, roundingFunction) {
              var space = numeral._.includes(format, " %") ? " " : "", output;
              if (numeral.options.scalePercentBy100) {
                value = value * 100;
              }
              format = format.replace(/\s?\%/, "");
              output = numeral._.numberToFormat(value, format, roundingFunction);
              if (numeral._.includes(output, ")")) {
                output = output.split("");
                output.splice(-1, 0, space + "%");
                output = output.join("");
              } else {
                output = output + space + "%";
              }
              return output;
            },
            unformat: function(string) {
              var number = numeral._.stringToNumber(string);
              if (numeral.options.scalePercentBy100) {
                return number * 0.01;
              }
              return number;
            }
          });
        })();
        (function() {
          numeral.register("format", "time", {
            regexps: {
              format: /(:)/,
              unformat: /(:)/
            },
            format: function(value, format, roundingFunction) {
              var hours = Math.floor(value / 60 / 60), minutes = Math.floor((value - hours * 60 * 60) / 60), seconds = Math.round(value - hours * 60 * 60 - minutes * 60);
              return hours + ":" + (minutes < 10 ? "0" + minutes : minutes) + ":" + (seconds < 10 ? "0" + seconds : seconds);
            },
            unformat: function(string) {
              var timeArray = string.split(":"), seconds = 0;
              if (timeArray.length === 3) {
                seconds = seconds + Number(timeArray[0]) * 60 * 60;
                seconds = seconds + Number(timeArray[1]) * 60;
                seconds = seconds + Number(timeArray[2]);
              } else if (timeArray.length === 2) {
                seconds = seconds + Number(timeArray[0]) * 60;
                seconds = seconds + Number(timeArray[1]);
              }
              return Number(seconds);
            }
          });
        })();
        return numeral;
      });
/** @line 17 */
(function () {
	var n,
		s,
		x = "2.0.6",
		g = {},
		_ = {},
		N = {
			currentLocale: "en",
			zeroFormat: null,
			nullFormat: null,
			defaultFormat: "0,0",
			scalePercentBy100: !0,
		},
		f = {
			currentLocale: N.currentLocale,
			zeroFormat: N.zeroFormat,
			nullFormat: N.nullFormat,
			defaultFormat: N.defaultFormat,
			scalePercentBy100: N.scalePercentBy100,
		};
	function T(e, r) {
		((this._input = e), (this._value = r));
	}
	return (
		(n = function (e) {
			var r, l, i, t;
			if (n.isNumeral(e)) r = e.value();
			else if (e === 0 || typeof e > "u") r = 0;
			else if (e === null || s.isNaN(e)) r = null;
			else if (typeof e == "string")
				if (f.zeroFormat && e === f.zeroFormat) r = 0;
				else if ((f.nullFormat && e === f.nullFormat) || !e.replace(/[^0-9]+/g, "").length)
					r = null;
				else {
					for (l in g)
						if (
							((t =
								typeof g[l].regexps.unformat == "function"
									? g[l].regexps.unformat()
									: g[l].regexps.unformat),
							t && e.match(t))
						) {
							i = g[l].unformat;
							break;
						}
					((i = i || n._.stringToNumber), (r = i(e)));
				}
			else r = Number(e) || null;
			return new T(e, r);
		}),
		(n.version = x),
		(n.isNumeral = function (e) {
			return e instanceof T;
		}),
		(n._ = s =
			{
				numberToFormat: function (e, r, l) {
					var i = _[n.options.currentLocale],
						t = !1,
						o = !1,
						a = 0,
						u = "",
						b = 1e12,
						c = 1e9,
						d = 1e6,
						B = 1e3,
						h = "",
						v = !1,
						p,
						w,
						Z,
						G,
						K,
						m,
						F,
						k,
						$,
						y;
					if (
						((e = e || 0),
						(w = Math.abs(e)),
						n._.includes(r, "(")
							? ((t = !0), (r = r.replace(/[\(|\)]/g, "")))
							: (n._.includes(r, "+") || n._.includes(r, "-")) &&
								((k = n._.includes(r, "+") ? r.indexOf("+") : e < 0 ? r.indexOf("-") : -1),
								(r = r.replace(/[\+|\-]/g, ""))),
						n._.includes(r, "a") &&
							((p = r.match(/a(k|m|b|t)?/)),
							(p = p ? p[1] : !1),
							n._.includes(r, " a") && (u = " "),
							(r = r.replace(new RegExp(u + "a[kmbt]?"), "")),
							(w >= b && !p) || p === "t"
								? ((u += i.abbreviations.trillion), (e = e / b))
								: (w < b && w >= c && !p) || p === "b"
									? ((u += i.abbreviations.billion), (e = e / c))
									: (w < c && w >= d && !p) || p === "m"
										? ((u += i.abbreviations.million), (e = e / d))
										: ((w < d && w >= B && !p) || p === "k") &&
											((u += i.abbreviations.thousand), (e = e / B))),
						n._.includes(r, "[.]") && ((o = !0), (r = r.replace("[.]", "."))),
						(m = e.toString().split(".")[0]),
						(F = r.split(".")[1]),
						($ = r.indexOf(",")),
						(a = (r.split(".")[0].split(",")[0].match(/0/g) || []).length),
						F
							? (n._.includes(F, "[")
									? ((F = F.replace("]", "")),
										(F = F.split("[")),
										(h = n._.toFixed(e, F[0].length + F[1].length, l, F[1].length)))
									: (h = n._.toFixed(e, F.length, l)),
								(m = h.split(".")[0]),
								n._.includes(h, ".") ? (h = i.delimiters.decimal + h.split(".")[1]) : (h = ""),
								o && Number(h.slice(1)) === 0 && (h = ""))
							: (m = n._.toFixed(e, 0, l)),
						u && !p && Number(m) >= 1e3 && u !== i.abbreviations.trillion)
					)
						switch (((m = String(Number(m) / 1e3)), u)) {
							case i.abbreviations.thousand:
								u = i.abbreviations.million;
								break;
							case i.abbreviations.million:
								u = i.abbreviations.billion;
								break;
							case i.abbreviations.billion:
								u = i.abbreviations.trillion;
								break;
						}
					if ((n._.includes(m, "-") && ((m = m.slice(1)), (v = !0)), m.length < a))
						for (var S = a - m.length; S > 0; S--) m = "0" + m;
					return (
						$ > -1 &&
							(m = m.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1" + i.delimiters.thousands)),
						r.indexOf(".") === 0 && (m = ""),
						(y = m + h + (u || "")),
						t
							? (y = (t && v ? "(" : "") + y + (t && v ? ")" : ""))
							: k >= 0
								? (y = k === 0 ? (v ? "-" : "+") + y : y + (v ? "-" : "+"))
								: v && (y = "-" + y),
						y
					);
				},
				stringToNumber: function (e) {
					var r = _[f.currentLocale],
						l = e,
						i = { thousand: 3, million: 6, billion: 9, trillion: 12 },
						t,
						o,
						a,
						u;
					if (f.zeroFormat && e === f.zeroFormat) o = 0;
					else if ((f.nullFormat && e === f.nullFormat) || !e.replace(/[^0-9]+/g, "").length)
						o = null;
					else {
						((o = 1),
							r.delimiters.decimal !== "." &&
								(e = e.replace(/\./g, "").replace(r.delimiters.decimal, ".")));
						for (t in i)
							if (
								((u = new RegExp(
									"[^a-zA-Z]" +
										r.abbreviations[t] +
										"(?:\\)|(\\" +
										r.currency.symbol +
										")?(?:\\))?)?$",
								)),
								l.match(u))
							) {
								o *= Math.pow(10, i[t]);
								break;
							}
						((o *=
							(e.split("-").length + Math.min(e.split("(").length - 1, e.split(")").length - 1)) % 2
								? 1
								: -1),
							(e = e.replace(/[^0-9\.]+/g, "")),
							(o *= Number(e)));
					}
					return o;
				},
				isNaN: function (e) {
					return typeof e == "number" && isNaN(e);
				},
				includes: function (e, r) {
					return e.indexOf(r) !== -1;
				},
				insert: function (e, r, l) {
					return e.slice(0, l) + r + e.slice(l);
				},
				reduce: function (e, r) {
					if (this === null)
						throw new TypeError("Array.prototype.reduce called on null or undefined");
					if (typeof r != "function") throw new TypeError(r + " is not a function");
					var l = Object(e),
						i = l.length >>> 0,
						t = 0,
						o;
					if (arguments.length === 3) o = arguments[2];
					else {
						for (; t < i && !(t in l);) t++;
						if (t >= i) throw new TypeError("Reduce of empty array with no initial value");
						o = l[t++];
					}
					for (; t < i; t++) t in l && (o = r(o, l[t], t, l));
					return o;
				},
				multiplier: function (e) {
					var r = e.toString().split(".");
					return r.length < 2 ? 1 : Math.pow(10, r[1].length);
				},
				correctionFactor: function () {
					var e = Array.prototype.slice.call(arguments);
					return e.reduce(function (r, l) {
						var i = s.multiplier(l);
						return r > i ? r : i;
					}, 1);
				},
				toFixed: function (e, r, l, i) {
					var t = e.toString().split("."),
						o = r - (i || 0),
						a,
						u,
						b,
						c;
					return (
						t.length === 2 ? (a = Math.min(Math.max(t[1].length, o), r)) : (a = o),
						(b = Math.pow(10, a)),
						(c = (l(e + "e+" + a) / b).toFixed(a)),
						i > r - a &&
							((u = new RegExp("\\.?0{1," + (i - (r - a)) + "}$")), (c = c.replace(u, ""))),
						c
					);
				},
			}),
		(n.options = f),
		(n.formats = g),
		(n.locales = _),
		(n.locale = function (e) {
			return (e && (f.currentLocale = e.toLowerCase()), f.currentLocale);
		}),
		(n.localeData = function (e) {
			if (!e) return _[f.currentLocale];
			if (((e = e.toLowerCase()), !_[e])) throw new Error("Unknown locale : " + e);
			return _[e];
		}),
		(n.reset = function () {
			for (var e in N) f[e] = N[e];
		}),
		(n.zeroFormat = function (e) {
			f.zeroFormat = typeof e == "string" ? e : null;
		}),
		(n.nullFormat = function (e) {
			f.nullFormat = typeof e == "string" ? e : null;
		}),
		(n.defaultFormat = function (e) {
			f.defaultFormat = typeof e == "string" ? e : "0.0";
		}),
		(n.register = function (e, r, l) {
			if (((r = r.toLowerCase()), this[e + "s"][r]))
				throw new TypeError(r + " " + e + " already registered.");
			return ((this[e + "s"][r] = l), l);
		}),
		(n.validate = function (e, r) {
			var l, i, t, o, a, u, b, c;
			if (
				(typeof e != "string" &&
					((e += ""),
					console.warn &&
						console.warn("Numeral.js: Value is not string. It has been co-erced to: ", e)),
				(e = e.trim()),
				e.match(/^\d+$/))
			)
				return !0;
			if (e === "") return !1;
			try {
				b = n.localeData(r);
			} catch {
				b = n.localeData(n.locale());
			}
			return (
				(t = b.currency.symbol),
				(a = b.abbreviations),
				(l = b.delimiters.decimal),
				b.delimiters.thousands === "." ? (i = "\\.") : (i = b.delimiters.thousands),
				(c = e.match(/^[^\d]+/)),
				(c !== null && ((e = e.substr(1)), c[0] !== t)) ||
				((c = e.match(/[^\d]+$/)),
				c !== null &&
					((e = e.slice(0, -1)),
					c[0] !== a.thousand && c[0] !== a.million && c[0] !== a.billion && c[0] !== a.trillion))
					? !1
					: ((u = new RegExp(i + "{2}")),
						e.match(/[^\d.,]/g)
							? !1
							: ((o = e.split(l)),
								o.length > 2
									? !1
									: o.length < 2
										? !!o[0].match(/^\d+.*\d$/) && !o[0].match(u)
										: o[0].length === 1
											? !!o[0].match(/^\d+$/) && !o[0].match(u) && !!o[1].match(/^\d+$/)
											: !!o[0].match(/^\d+.*\d$/) && !o[0].match(u) && !!o[1].match(/^\d+$/)))
			);
		}),
		(n.fn = T.prototype =
			{
				clone: function () {
					return n(this);
				},
				format: function (e, r) {
					var l = this._value,
						i = e || f.defaultFormat,
						t,
						o,
						a;
					if (((r = r || Math.round), l === 0 && f.zeroFormat !== null)) o = f.zeroFormat;
					else if (l === null && f.nullFormat !== null) o = f.nullFormat;
					else {
						for (t in g)
							if (i.match(g[t].regexps.format)) {
								a = g[t].format;
								break;
							}
						((a = a || n._.numberToFormat), (o = a(l, i, r)));
					}
					return o;
				},
				value: function () {
					return this._value;
				},
				input: function () {
					return this._input;
				},
				set: function (e) {
					return ((this._value = Number(e)), this);
				},
				add: function (e) {
					var r = s.correctionFactor.call(null, this._value, e);
					function l(i, t, o, a) {
						return i + Math.round(r * t);
					}
					return ((this._value = s.reduce([this._value, e], l, 0) / r), this);
				},
				subtract: function (e) {
					var r = s.correctionFactor.call(null, this._value, e);
					function l(i, t, o, a) {
						return i - Math.round(r * t);
					}
					return ((this._value = s.reduce([e], l, Math.round(this._value * r)) / r), this);
				},
				multiply: function (e) {
					function r(l, i, t, o) {
						var a = s.correctionFactor(l, i);
						return (Math.round(l * a) * Math.round(i * a)) / Math.round(a * a);
					}
					return ((this._value = s.reduce([this._value, e], r, 1)), this);
				},
				divide: function (e) {
					function r(l, i, t, o) {
						var a = s.correctionFactor(l, i);
						return Math.round(l * a) / Math.round(i * a);
					}
					return ((this._value = s.reduce([this._value, e], r)), this);
				},
				difference: function (e) {
					return Math.abs(n(this._value).subtract(e).value());
				},
			}),
		n.register("locale", "en", {
			delimiters: { thousands: ",", decimal: "." },
			abbreviations: { thousand: "k", million: "m", billion: "b", trillion: "t" },
			ordinal: function (e) {
				var r = e % 10;
				return ~~((e % 100) / 10) === 1
					? "th"
					: r === 1
						? "st"
						: r === 2
							? "nd"
							: r === 3
								? "rd"
								: "th";
			},
			currency: { symbol: "$" },
		}),
		(function () {
			n.register("format", "bps", {
				regexps: { format: /(BPS)/, unformat: /(BPS)/ },
				format: function (e, r, l) {
					var i = n._.includes(r, " BPS") ? " " : "",
						t;
					return (
						(e = e * 1e4),
						(r = r.replace(/\s?BPS/, "")),
						(t = n._.numberToFormat(e, r, l)),
						n._.includes(t, ")")
							? ((t = t.split("")), t.splice(-1, 0, i + "BPS"), (t = t.join("")))
							: (t = t + i + "BPS"),
						t
					);
				},
				unformat: function (e) {
					return +(n._.stringToNumber(e) * 1e-4).toFixed(15);
				},
			});
		})(),
		(function () {
			var e = { base: 1e3, suffixes: ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"] },
				r = { base: 1024, suffixes: ["B", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"] },
				l = e.suffixes.concat(
					r.suffixes.filter(function (t) {
						return e.suffixes.indexOf(t) < 0;
					}),
				),
				i = l.join("|");
			((i = "(" + i.replace("B", "B(?!PS)") + ")"),
				n.register("format", "bytes", {
					regexps: { format: /([0\s]i?b)/, unformat: new RegExp(i) },
					format: function (t, o, a) {
						var u,
							b = n._.includes(o, "ib") ? r : e,
							c = n._.includes(o, " b") || n._.includes(o, " ib") ? " " : "",
							d,
							B,
							h;
						for (o = o.replace(/\s?i?b/, ""), d = 0; d <= b.suffixes.length; d++)
							if (
								((B = Math.pow(b.base, d)),
								(h = Math.pow(b.base, d + 1)),
								t === null || t === 0 || (t >= B && t < h))
							) {
								((c += b.suffixes[d]), B > 0 && (t = t / B));
								break;
							}
						return ((u = n._.numberToFormat(t, o, a)), u + c);
					},
					unformat: function (t) {
						var o = n._.stringToNumber(t),
							a,
							u;
						if (o) {
							for (a = e.suffixes.length - 1; a >= 0; a--) {
								if (n._.includes(t, e.suffixes[a])) {
									u = Math.pow(e.base, a);
									break;
								}
								if (n._.includes(t, r.suffixes[a])) {
									u = Math.pow(r.base, a);
									break;
								}
							}
							o *= u || 1;
						}
						return o;
					},
				}));
		})(),
		(function () {
			n.register("format", "currency", {
				regexps: { format: /(\$)/ },
				format: function (e, r, l) {
					var i = n.locales[n.options.currentLocale],
						t = {
							before: r.match(/^([\+|\-|\(|\s|\$]*)/)[0],
							after: r.match(/([\+|\-|\)|\s|\$]*)$/)[0],
						},
						o,
						a,
						u;
					for (
						r = r.replace(/\s?\$\s?/, ""),
							o = n._.numberToFormat(e, r, l),
							e >= 0
								? ((t.before = t.before.replace(/[\-\(]/, "")),
									(t.after = t.after.replace(/[\-\)]/, "")))
								: e < 0 &&
									!n._.includes(t.before, "-") &&
									!n._.includes(t.before, "(") &&
									(t.before = "-" + t.before),
							u = 0;
						u < t.before.length;
						u++
					)
						switch (((a = t.before[u]), a)) {
							case "$":
								o = n._.insert(o, i.currency.symbol, u);
								break;
							case " ":
								o = n._.insert(o, " ", u + i.currency.symbol.length - 1);
								break;
						}
					for (u = t.after.length - 1; u >= 0; u--)
						switch (((a = t.after[u]), a)) {
							case "$":
								o =
									u === t.after.length - 1
										? o + i.currency.symbol
										: n._.insert(o, i.currency.symbol, -(t.after.length - (1 + u)));
								break;
							case " ":
								o =
									u === t.after.length - 1
										? o + " "
										: n._.insert(
												o,
												" ",
												-(t.after.length - (1 + u) + i.currency.symbol.length - 1),
											);
								break;
						}
					return o;
				},
			});
		})(),
		(function () {
			n.register("format", "exponential", {
				regexps: { format: /(e\+|e-)/, unformat: /(e\+|e-)/ },
				format: function (e, r, l) {
					var i,
						t = typeof e == "number" && !n._.isNaN(e) ? e.toExponential() : "0e+0",
						o = t.split("e");
					return (
						(r = r.replace(/e[\+|\-]{1}0/, "")),
						(i = n._.numberToFormat(Number(o[0]), r, l)),
						i + "e" + o[1]
					);
				},
				unformat: function (e) {
					var r = n._.includes(e, "e+") ? e.split("e+") : e.split("e-"),
						l = Number(r[0]),
						i = Number(r[1]);
					i = n._.includes(e, "e-") ? (i *= -1) : i;
					function t(o, a, u, b) {
						var c = n._.correctionFactor(o, a),
							d = (o * c * (a * c)) / (c * c);
						return d;
					}
					return n._.reduce([l, Math.pow(10, i)], t, 1);
				},
			});
		})(),
		(function () {
			n.register("format", "ordinal", {
				regexps: { format: /(o)/ },
				format: function (e, r, l) {
					var i = n.locales[n.options.currentLocale],
						t,
						o = n._.includes(r, " o") ? " " : "";
					return (
						(r = r.replace(/\s?o/, "")),
						(o += i.ordinal(e)),
						(t = n._.numberToFormat(e, r, l)),
						t + o
					);
				},
			});
		})(),
		(function () {
			n.register("format", "percentage", {
				regexps: { format: /(%)/, unformat: /(%)/ },
				format: function (e, r, l) {
					var i = n._.includes(r, " %") ? " " : "",
						t;
					return (
						n.options.scalePercentBy100 && (e = e * 100),
						(r = r.replace(/\s?\%/, "")),
						(t = n._.numberToFormat(e, r, l)),
						n._.includes(t, ")")
							? ((t = t.split("")), t.splice(-1, 0, i + "%"), (t = t.join("")))
							: (t = t + i + "%"),
						t
					);
				},
				unformat: function (e) {
					var r = n._.stringToNumber(e);
					return n.options.scalePercentBy100 ? r * 0.01 : r;
				},
			});
		})(),
		(function () {
			n.register("format", "time", {
				regexps: { format: /(:)/, unformat: /(:)/ },
				format: function (e, r, l) {
					var i = Math.floor(e / 60 / 60),
						t = Math.floor((e - i * 60 * 60) / 60),
						o = Math.round(e - i * 60 * 60 - t * 60);
					return i + ":" + (t < 10 ? "0" + t : t) + ":" + (o < 10 ? "0" + o : o);
				},
				unformat: function (e) {
					var r = e.split(":"),
						l = 0;
					return (
						r.length === 3
							? ((l = l + Number(r[0]) * 60 * 60),
								(l = l + Number(r[1]) * 60),
								(l = l + Number(r[2])))
							: r.length === 2 && ((l = l + Number(r[0]) * 60), (l = l + Number(r[1]))),
						Number(l)
					);
				},
			});
		})(),
		n
	);
});
/** @line 17 */
(function () {
	var e,
		r,
		t,
		n,
		o,
		i = {},
		a = {},
		l = {
			currentLocale: "en",
			zeroFormat: null,
			nullFormat: null,
			defaultFormat: "0,0",
			scalePercentBy100: !0,
		},
		u = {
			currentLocale: l.currentLocale,
			zeroFormat: l.zeroFormat,
			nullFormat: l.nullFormat,
			defaultFormat: l.defaultFormat,
			scalePercentBy100: l.scalePercentBy100,
		};
	function s(e, r) {
		((this._input = e), (this._value = r));
	}
	return (
		((n = function (e) {
			var r, t, a, l;
			if (n.isNumeral(e)) r = e.value();
			else if (0 === e || void 0 === e) r = 0;
			else if (null === e || o.isNaN(e)) r = null;
			else if ("string" == typeof e)
				if (u.zeroFormat && e === u.zeroFormat) r = 0;
				else if ((u.nullFormat && e === u.nullFormat) || !e.replace(/[^0-9]+/g, "").length)
					r = null;
				else {
					for (t in i)
						if (
							(l =
								"function" == typeof i[t].regexps.unformat
									? i[t].regexps.unformat()
									: i[t].regexps.unformat) &&
							e.match(l)
						) {
							a = i[t].unformat;
							break;
						}
					r = (a = a || n._.stringToNumber)(e);
				}
			else r = Number(e) || null;
			return new s(e, r);
		}).version = "2.0.6"),
		(n.isNumeral = function (e) {
			return e instanceof s;
		}),
		(n._ = o =
			{
				numberToFormat: function (e, r, t) {
					var o,
						i,
						l,
						u,
						s,
						c,
						f,
						m = a[n.options.currentLocale],
						h = !1,
						b = !1,
						d = 0,
						p = "",
						g = "",
						v = !1;
					if (
						((i = Math.abs((e = e || 0))),
						n._.includes(r, "(")
							? ((h = !0), (r = r.replace(/[\(|\)]/g, "")))
							: (n._.includes(r, "+") || n._.includes(r, "-")) &&
								((s = n._.includes(r, "+") ? r.indexOf("+") : e < 0 ? r.indexOf("-") : -1),
								(r = r.replace(/[\+|\-]/g, ""))),
						n._.includes(r, "a") &&
							((o = !!(o = r.match(/a(k|m|b|t)?/)) && o[1]),
							n._.includes(r, " a") && (p = " "),
							(r = r.replace(RegExp(p + "a[kmbt]?"), "")),
							(i >= 1e12 && !o) || "t" === o
								? ((p += m.abbreviations.trillion), (e /= 1e12))
								: (i < 1e12 && i >= 1e9 && !o) || "b" === o
									? ((p += m.abbreviations.billion), (e /= 1e9))
									: (i < 1e9 && i >= 1e6 && !o) || "m" === o
										? ((p += m.abbreviations.million), (e /= 1e6))
										: ((i < 1e6 && i >= 1e3 && !o) || "k" === o) &&
											((p += m.abbreviations.thousand), (e /= 1e3))),
						n._.includes(r, "[.]") && ((b = !0), (r = r.replace("[.]", "."))),
						(l = e.toString().split(".")[0]),
						(u = r.split(".")[1]),
						(c = r.indexOf(",")),
						(d = (r.split(".")[0].split(",")[0].match(/0/g) || []).length),
						u
							? (n._.includes(u, "[")
									? ((u = (u = u.replace("]", "")).split("[")),
										(g = n._.toFixed(e, u[0].length + u[1].length, t, u[1].length)))
									: (g = n._.toFixed(e, u.length, t)),
								(l = g.split(".")[0]),
								(g = n._.includes(g, ".") ? m.delimiters.decimal + g.split(".")[1] : ""),
								b && 0 === Number(g.slice(1)) && (g = ""))
							: (l = n._.toFixed(e, 0, t)),
						p && !o && Number(l) >= 1e3 && p !== m.abbreviations.trillion)
					)
						switch (((l = String(Number(l) / 1e3)), p)) {
							case m.abbreviations.thousand:
								p = m.abbreviations.million;
								break;
							case m.abbreviations.million:
								p = m.abbreviations.billion;
								break;
							case m.abbreviations.billion:
								p = m.abbreviations.trillion;
						}
					if ((n._.includes(l, "-") && ((l = l.slice(1)), (v = !0)), l.length < d))
						for (var _ = d - l.length; _ > 0; _--) l = "0" + l;
					return (
						c > -1 &&
							(l = l.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1" + m.delimiters.thousands)),
						0 === r.indexOf(".") && (l = ""),
						(f = l + g + (p || "")),
						h
							? (f = (h && v ? "(" : "") + f + (h && v ? ")" : ""))
							: s >= 0
								? (f = 0 === s ? (v ? "-" : "+") + f : f + (v ? "-" : "+"))
								: v && (f = "-" + f),
						f
					);
				},
				stringToNumber: function (e) {
					var r,
						t,
						n,
						o = a[u.currentLocale],
						i = e,
						l = { thousand: 3, million: 6, billion: 9, trillion: 12 };
					if (u.zeroFormat && e === u.zeroFormat) t = 0;
					else if ((u.nullFormat && e === u.nullFormat) || !e.replace(/[^0-9]+/g, "").length)
						t = null;
					else {
						for (r in ((t = 1),
						"." !== o.delimiters.decimal &&
							(e = e.replace(/\./g, "").replace(o.delimiters.decimal, ".")),
						l))
							if (
								((n = RegExp(
									"[^a-zA-Z]" +
										o.abbreviations[r] +
										"(?:\\)|(\\" +
										o.currency.symbol +
										")?(?:\\))?)?$",
								)),
								i.match(n))
							) {
								t *= Math.pow(10, l[r]);
								break;
							}
						t *=
							((e.split("-").length + Math.min(e.split("(").length - 1, e.split(")").length - 1)) %
							2
								? 1
								: -1) * Number((e = e.replace(/[^0-9\.]+/g, "")));
					}
					return t;
				},
				isNaN: function (e) {
					return "number" == typeof e && isNaN(e);
				},
				includes: function (e, r) {
					return -1 !== e.indexOf(r);
				},
				insert: function (e, r, t) {
					return e.slice(0, t) + r + e.slice(t);
				},
				reduce: function (e, r) {
					if (this === null) throw TypeError("Array.prototype.reduce called on null or undefined");
					if ("function" != typeof r) throw TypeError(r + " is not a function");
					var t,
						n = Object(e),
						o = n.length >>> 0,
						i = 0;
					if (3 == arguments.length) t = arguments[2];
					else {
						for (; i < o && !(i in n);) i++;
						if (i >= o) throw TypeError("Reduce of empty array with no initial value");
						t = n[i++];
					}
					for (; i < o; i++) i in n && (t = r(t, n[i], i, n));
					return t;
				},
				multiplier: function (e) {
					var r = e.toString().split(".");
					return r.length < 2 ? 1 : Math.pow(10, r[1].length);
				},
				correctionFactor: function () {
					var e = Array.prototype.slice.call(arguments);
					return e.reduce(function (e, r) {
						var t = o.multiplier(r);
						return e > t ? e : t;
					}, 1);
				},
				toFixed: function (e, r, t, n) {
					var o,
						i,
						a,
						l,
						u = e.toString().split("."),
						s = r - (n || 0);
					return (
						(a = Math.pow(10, (o = 2 === u.length ? Math.min(Math.max(u[1].length, s), r) : s))),
						(l = (t(e + "e+" + o) / a).toFixed(o)),
						n > r - o && ((i = RegExp("\\.?0{1," + (n - (r - o)) + "}$")), (l = l.replace(i, ""))),
						l
					);
				},
			}),
		(n.options = u),
		(n.formats = i),
		(n.locales = a),
		(n.locale = function (e) {
			return (e && (u.currentLocale = e.toLowerCase()), u.currentLocale);
		}),
		(n.localeData = function (e) {
			if (!e) return a[u.currentLocale];
			if (!a[(e = e.toLowerCase())]) throw Error("Unknown locale : " + e);
			return a[e];
		}),
		(n.reset = function () {
			for (var e in l) u[e] = l[e];
		}),
		(n.zeroFormat = function (e) {
			u.zeroFormat = "string" == typeof e ? e : null;
		}),
		(n.nullFormat = function (e) {
			u.nullFormat = "string" == typeof e ? e : null;
		}),
		(n.defaultFormat = function (e) {
			u.defaultFormat = "string" == typeof e ? e : "0.0";
		}),
		(n.register = function (e, r, t) {
			if (((r = r.toLowerCase()), this[e + "s"][r]))
				throw TypeError(r + " " + e + " already registered.");
			return ((this[e + "s"][r] = t), t);
		}),
		(n.validate = function (e, r) {
			var t, o, i, a, l, u, s, c;
			if (
				("string" != typeof e &&
					((e += ""),
					console.warn &&
						console.warn("Numeral.js: Value is not string. It has been co-erced to: ", e)),
				(e = e.trim()).match(/^\d+$/))
			)
				return !0;
			if ("" === e) return !1;
			try {
				s = n.localeData(r);
			} catch (e) {
				s = n.localeData(n.locale());
			}
			if (
				((i = s.currency.symbol),
				(l = s.abbreviations),
				(t = s.delimiters.decimal),
				(o = "." === s.delimiters.thousands ? "\\." : s.delimiters.thousands),
				(null !== (c = e.match(/^[^\d]+/)) && ((e = e.substr(1)), c[0] !== i)) ||
					(null !== (c = e.match(/[^\d]+$/)) &&
						((e = e.slice(0, -1)),
						c[0] !== l.thousand &&
							c[0] !== l.million &&
							c[0] !== l.billion &&
							c[0] !== l.trillion)))
			)
				return !1;
			if (((u = RegExp(o + "{2}")), !e.match(/[^\d.,]/g)))
				if ((a = e.split(t)).length > 2);
				else if (a.length < 2) return !!a[0].match(/^\d+.*\d$/) && !a[0].match(u);
				else if (1 === a[0].length)
					return !!a[0].match(/^\d+$/) && !a[0].match(u) && !!a[1].match(/^\d+$/);
				else return !!a[0].match(/^\d+.*\d$/) && !a[0].match(u) && !!a[1].match(/^\d+$/);
			return !1;
		}),
		(n.fn = s.prototype =
			{
				clone: function () {
					return n(this);
				},
				format: function (e, r) {
					var t,
						o,
						a,
						l = this._value,
						s = e || u.defaultFormat;
					if (((r = r || Math.round), 0 === l && null !== u.zeroFormat)) o = u.zeroFormat;
					else if (null === l && null !== u.nullFormat) o = u.nullFormat;
					else {
						for (t in i)
							if (s.match(i[t].regexps.format)) {
								a = i[t].format;
								break;
							}
						o = (a = a || n._.numberToFormat)(l, s, r);
					}
					return o;
				},
				value: function () {
					return this._value;
				},
				input: function () {
					return this._input;
				},
				set: function (e) {
					return ((this._value = Number(e)), this);
				},
				add: function (e) {
					var r = o.correctionFactor.call(null, this._value, e);
					return (
						(this._value =
							o.reduce(
								[this._value, e],
								function (e, t, n, o) {
									return e + Math.round(r * t);
								},
								0,
							) / r),
						this
					);
				},
				subtract: function (e) {
					var r = o.correctionFactor.call(null, this._value, e);
					return (
						(this._value =
							o.reduce(
								[e],
								function (e, t, n, o) {
									return e - Math.round(r * t);
								},
								Math.round(this._value * r),
							) / r),
						this
					);
				},
				multiply: function (e) {
					return (
						(this._value = o.reduce(
							[this._value, e],
							function (e, r, t, n) {
								var i = o.correctionFactor(e, r);
								return (Math.round(e * i) * Math.round(r * i)) / Math.round(i * i);
							},
							1,
						)),
						this
					);
				},
				divide: function (e) {
					return (
						(this._value = o.reduce([this._value, e], function (e, r, t, n) {
							var i = o.correctionFactor(e, r);
							return Math.round(e * i) / Math.round(r * i);
						})),
						this
					);
				},
				difference: function (e) {
					return Math.abs(n(this._value).subtract(e).value());
				},
			}),
		n.register("locale", "en", {
			delimiters: { thousands: ",", decimal: "." },
			abbreviations: { thousand: "k", million: "m", billion: "b", trillion: "t" },
			ordinal: function (e) {
				var r = e % 10;
				return 1 == ~~((e % 100) / 10)
					? "th"
					: 1 === r
						? "st"
						: 2 === r
							? "nd"
							: 3 === r
								? "rd"
								: "th";
			},
			currency: { symbol: "$" },
		}),
		n.register("format", "bps", {
			regexps: { format: /(BPS)/, unformat: /(BPS)/ },
			format: function (e, r, t) {
				var o,
					i = n._.includes(r, " BPS") ? " " : "";
				return (
					(e *= 1e4),
					(r = r.replace(/\s?BPS/, "")),
					(o = n._.numberToFormat(e, r, t)),
					n._.includes(o, ")")
						? ((o = o.split("")).splice(-1, 0, i + "BPS"), (o = o.join("")))
						: (o = o + i + "BPS"),
					o
				);
			},
			unformat: function (e) {
				return +(1e-4 * n._.stringToNumber(e)).toFixed(15);
			},
		}),
		(r = { base: 1024, suffixes: ["B", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"] }),
		(t =
			"(" +
			(t = (e = {
				base: 1e3,
				suffixes: ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"],
			}).suffixes
				.concat(
					r.suffixes.filter(function (r) {
						return 0 > e.suffixes.indexOf(r);
					}),
				)
				.join("|")).replace("B", "B(?!PS)") +
			")"),
		n.register("format", "bytes", {
			regexps: { format: /([0\s]i?b)/, unformat: new RegExp(t) },
			format: function (t, o, i) {
				var a,
					l,
					u,
					s = n._.includes(o, "ib") ? r : e,
					c = n._.includes(o, " b") || n._.includes(o, " ib") ? " " : "";
				for (o = o.replace(/\s?i?b/, ""), a = 0; a <= s.suffixes.length; a++)
					if (
						((l = Math.pow(s.base, a)),
						(u = Math.pow(s.base, a + 1)),
						null === t || 0 === t || (t >= l && t < u))
					) {
						((c += s.suffixes[a]), l > 0 && (t /= l));
						break;
					}
				return n._.numberToFormat(t, o, i) + c;
			},
			unformat: function (t) {
				var o,
					i,
					a = n._.stringToNumber(t);
				if (a) {
					for (o = e.suffixes.length - 1; o >= 0; o--) {
						if (n._.includes(t, e.suffixes[o])) {
							i = Math.pow(e.base, o);
							break;
						}
						if (n._.includes(t, r.suffixes[o])) {
							i = Math.pow(r.base, o);
							break;
						}
					}
					a *= i || 1;
				}
				return a;
			},
		}),
		n.register("format", "currency", {
			regexps: { format: /(\$)/ },
			format: function (e, r, t) {
				var o,
					i,
					a = n.locales[n.options.currentLocale],
					l = {
						before: r.match(/^([\+|\-|\(|\s|\$]*)/)[0],
						after: r.match(/([\+|\-|\)|\s|\$]*)$/)[0],
					};
				for (
					r = r.replace(/\s?\$\s?/, ""),
						o = n._.numberToFormat(e, r, t),
						e >= 0
							? ((l.before = l.before.replace(/[\-\(]/, "")),
								(l.after = l.after.replace(/[\-\)]/, "")))
							: !(e < 0) ||
								n._.includes(l.before, "-") ||
								n._.includes(l.before, "(") ||
								(l.before = "-" + l.before),
						i = 0;
					i < l.before.length;
					i++
				)
					switch (l.before[i]) {
						case "$":
							o = n._.insert(o, a.currency.symbol, i);
							break;
						case " ":
							o = n._.insert(o, " ", i + a.currency.symbol.length - 1);
					}
				for (i = l.after.length - 1; i >= 0; i--)
					switch (l.after[i]) {
						case "$":
							o =
								i === l.after.length - 1
									? o + a.currency.symbol
									: n._.insert(o, a.currency.symbol, -(l.after.length - (1 + i)));
							break;
						case " ":
							o =
								i === l.after.length - 1
									? o + " "
									: n._.insert(o, " ", -(l.after.length - (1 + i) + a.currency.symbol.length - 1));
					}
				return o;
			},
		}),
		n.register("format", "exponential", {
			regexps: { format: /(e\+|e-)/, unformat: /(e\+|e-)/ },
			format: function (e, r, t) {
				var o = ("number" != typeof e || n._.isNaN(e) ? "0e+0" : e.toExponential()).split("e");
				return (
					(r = r.replace(/e[\+|\-]{1}0/, "")), n._.numberToFormat(Number(o[0]), r, t) + "e" + o[1]
				);
			},
			unformat: function (e) {
				var r = n._.includes(e, "e+") ? e.split("e+") : e.split("e-"),
					t = Number(r[0]),
					o = Number(r[1]);
				return (
					(o = n._.includes(e, "e-") ? (o *= -1) : o),
					n._.reduce(
						[t, Math.pow(10, o)],
						function (e, r, t, o) {
							var i = n._.correctionFactor(e, r);
							return (e * i * (r * i)) / (i * i);
						},
						1,
					)
				);
			},
		}),
		n.register("format", "ordinal", {
			regexps: { format: /(o)/ },
			format: function (e, r, t) {
				var o = n.locales[n.options.currentLocale],
					i = n._.includes(r, " o") ? " " : "";
				return ((r = r.replace(/\s?o/, "")), (i += o.ordinal(e)), n._.numberToFormat(e, r, t) + i);
			},
		}),
		n.register("format", "percentage", {
			regexps: { format: /(%)/, unformat: /(%)/ },
			format: function (e, r, t) {
				var o,
					i = n._.includes(r, " %") ? " " : "";
				return (
					n.options.scalePercentBy100 && (e *= 100),
					(r = r.replace(/\s?\%/, "")),
					(o = n._.numberToFormat(e, r, t)),
					n._.includes(o, ")")
						? ((o = o.split("")).splice(-1, 0, i + "%"), (o = o.join("")))
						: (o = o + i + "%"),
					o
				);
			},
			unformat: function (e) {
				var r = n._.stringToNumber(e);
				return n.options.scalePercentBy100 ? 0.01 * r : r;
			},
		}),
		n.register("format", "time", {
			regexps: { format: /(:)/, unformat: /(:)/ },
			format: function (e, r, t) {
				var n = Math.floor(e / 60 / 60),
					o = Math.floor((e - 60 * n * 60) / 60),
					i = Math.round(e - 60 * n * 60 - 60 * o);
				return n + ":" + (o < 10 ? "0" + o : o) + ":" + (i < 10 ? "0" + i : i);
			},
			unformat: function (e) {
				var r = e.split(":"),
					t = 0;
				return (
					3 === r.length
						? ((t += 60 * Number(r[0]) * 60), (t += 60 * Number(r[1])), (t += Number(r[2])))
						: 2 === r.length && ((t += 60 * Number(r[0])), (t += Number(r[1]))),
					Number(t)
				);
			},
		}),
		n
	);
});
/** @line 54 */
(function (input) {
	var value, kind, unformatFunction, regexp;
	if (numeral.isNumeral(input)) {
		value = input.value();
	} else if (input === 0 || typeof input === "undefined") {
		value = 0;
	} else if (input === null || _.isNaN(input)) {
		value = null;
	} else if (typeof input === "string") {
		if (options.zeroFormat && input === options.zeroFormat) {
			value = 0;
		} else if (
			(options.nullFormat && input === options.nullFormat) ||
			!input.replace(/[^0-9]+/g, "").length
		) {
			value = null;
		} else {
			for (kind in formats) {
				regexp =
					typeof formats[kind].regexps.unformat === "function"
						? formats[kind].regexps.unformat()
						: formats[kind].regexps.unformat;
				if (regexp && input.match(regexp)) {
					unformatFunction = formats[kind].unformat;
					break;
				}
			}
			unformatFunction = unformatFunction || numeral._.stringToNumber;
			value = unformatFunction(input);
		}
	} else {
		value = Number(input) || null;
	}
	return new Numeral(input, value);
});
/** @line 54 */
(function (e) {
	var r, l, i, t;
	if (n.isNumeral(e)) r = e.value();
	else if (e === 0 || typeof e > "u") r = 0;
	else if (e === null || s.isNaN(e)) r = null;
	else if (typeof e == "string")
		if (f.zeroFormat && e === f.zeroFormat) r = 0;
		else if ((f.nullFormat && e === f.nullFormat) || !e.replace(/[^0-9]+/g, "").length) r = null;
		else {
			for (l in g)
				if (
					((t =
						typeof g[l].regexps.unformat == "function"
							? g[l].regexps.unformat()
							: g[l].regexps.unformat),
					t && e.match(t))
				) {
					i = g[l].unformat;
					break;
				}
			((i = i || n._.stringToNumber), (r = i(e)));
		}
	else r = Number(e) || null;
	return new T(e, r);
});
/** @line 54 */
(function (e) {
	var r, t, a, l;
	if (n.isNumeral(e)) r = e.value();
	else if (0 === e || void 0 === e) r = 0;
	else if (null === e || o.isNaN(e)) r = null;
	else if ("string" == typeof e)
		if (u.zeroFormat && e === u.zeroFormat) r = 0;
		else if ((u.nullFormat && e === u.nullFormat) || !e.replace(/[^0-9]+/g, "").length) r = null;
		else {
			for (t in i)
				if (
					(l =
						"function" == typeof i[t].regexps.unformat
							? i[t].regexps.unformat()
							: i[t].regexps.unformat) &&
					e.match(l)
				) {
					a = i[t].unformat;
					break;
				}
			r = (a = a || n._.stringToNumber)(e);
		}
	else r = Number(e) || null;
	return new s(e, r);
});
/** @line 104 */
(function (value, format, roundingFunction) {
	var locale = locales[numeral.options.currentLocale],
		negP = false,
		optDec = false,
		leadingCount = 0,
		abbr = "",
		trillion = 1e12,
		billion = 1e9,
		million = 1e6,
		thousand = 1e3,
		decimal = "",
		neg = false,
		abbrForce,
		abs,
		min,
		max,
		power,
		int,
		precision,
		signed,
		thousands,
		output;
	value = value || 0;
	abs = Math.abs(value);
	if (numeral._.includes(format, "(")) {
		negP = true;
		format = format.replace(/[\(|\)]/g, "");
	} else if (numeral._.includes(format, "+") || numeral._.includes(format, "-")) {
		signed = numeral._.includes(format, "+")
			? format.indexOf("+")
			: value < 0
				? format.indexOf("-")
				: -1;
		format = format.replace(/[\+|\-]/g, "");
	}
	if (numeral._.includes(format, "a")) {
		abbrForce = format.match(/a(k|m|b|t)?/);
		abbrForce = abbrForce ? abbrForce[1] : false;
		if (numeral._.includes(format, " a")) {
			abbr = " ";
		}
		format = format.replace(new RegExp(abbr + "a[kmbt]?"), "");
		if ((abs >= trillion && !abbrForce) || abbrForce === "t") {
			abbr += locale.abbreviations.trillion;
			value = value / trillion;
		} else if ((abs < trillion && abs >= billion && !abbrForce) || abbrForce === "b") {
			abbr += locale.abbreviations.billion;
			value = value / billion;
		} else if ((abs < billion && abs >= million && !abbrForce) || abbrForce === "m") {
			abbr += locale.abbreviations.million;
			value = value / million;
		} else if ((abs < million && abs >= thousand && !abbrForce) || abbrForce === "k") {
			abbr += locale.abbreviations.thousand;
			value = value / thousand;
		}
	}
	if (numeral._.includes(format, "[.]")) {
		optDec = true;
		format = format.replace("[.]", ".");
	}
	int = value.toString().split(".")[0];
	precision = format.split(".")[1];
	thousands = format.indexOf(",");
	leadingCount = (format.split(".")[0].split(",")[0].match(/0/g) || []).length;
	if (precision) {
		if (numeral._.includes(precision, "[")) {
			precision = precision.replace("]", "");
			precision = precision.split("[");
			decimal = numeral._.toFixed(
				value,
				precision[0].length + precision[1].length,
				roundingFunction,
				precision[1].length,
			);
		} else {
			decimal = numeral._.toFixed(value, precision.length, roundingFunction);
		}
		int = decimal.split(".")[0];
		if (numeral._.includes(decimal, ".")) {
			decimal = locale.delimiters.decimal + decimal.split(".")[1];
		} else {
			decimal = "";
		}
		if (optDec && Number(decimal.slice(1)) === 0) {
			decimal = "";
		}
	} else {
		int = numeral._.toFixed(value, 0, roundingFunction);
	}
	if (abbr && !abbrForce && Number(int) >= 1e3 && abbr !== locale.abbreviations.trillion) {
		int = String(Number(int) / 1e3);
		switch (abbr) {
			case locale.abbreviations.thousand:
				abbr = locale.abbreviations.million;
				break;
			case locale.abbreviations.million:
				abbr = locale.abbreviations.billion;
				break;
			case locale.abbreviations.billion:
				abbr = locale.abbreviations.trillion;
				break;
		}
	}
	if (numeral._.includes(int, "-")) {
		int = int.slice(1);
		neg = true;
	}
	if (int.length < leadingCount) {
		for (var i = leadingCount - int.length; i > 0; i--) {
			int = "0" + int;
		}
	}
	if (thousands > -1) {
		int = int.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1" + locale.delimiters.thousands);
	}
	if (format.indexOf(".") === 0) {
		int = "";
	}
	output = int + decimal + (abbr ? abbr : "");
	if (negP) {
		output = (negP && neg ? "(" : "") + output + (negP && neg ? ")" : "");
	} else {
		if (signed >= 0) {
			output = signed === 0 ? (neg ? "-" : "+") + output : output + (neg ? "-" : "+");
		} else if (neg) {
			output = "-" + output;
		}
	}
	return output;
});
/** @line 104 */
(function (e, r, l) {
	var i = _[n.options.currentLocale],
		t = !1,
		o = !1,
		a = 0,
		u = "",
		b = 1e12,
		c = 1e9,
		d = 1e6,
		B = 1e3,
		h = "",
		v = !1,
		p,
		w,
		Z,
		G,
		K,
		m,
		F,
		k,
		$,
		y;
	if (
		((e = e || 0),
		(w = Math.abs(e)),
		n._.includes(r, "(")
			? ((t = !0), (r = r.replace(/[\(|\)]/g, "")))
			: (n._.includes(r, "+") || n._.includes(r, "-")) &&
				((k = n._.includes(r, "+") ? r.indexOf("+") : e < 0 ? r.indexOf("-") : -1),
				(r = r.replace(/[\+|\-]/g, ""))),
		n._.includes(r, "a") &&
			((p = r.match(/a(k|m|b|t)?/)),
			(p = p ? p[1] : !1),
			n._.includes(r, " a") && (u = " "),
			(r = r.replace(new RegExp(u + "a[kmbt]?"), "")),
			(w >= b && !p) || p === "t"
				? ((u += i.abbreviations.trillion), (e = e / b))
				: (w < b && w >= c && !p) || p === "b"
					? ((u += i.abbreviations.billion), (e = e / c))
					: (w < c && w >= d && !p) || p === "m"
						? ((u += i.abbreviations.million), (e = e / d))
						: ((w < d && w >= B && !p) || p === "k") &&
							((u += i.abbreviations.thousand), (e = e / B))),
		n._.includes(r, "[.]") && ((o = !0), (r = r.replace("[.]", "."))),
		(m = e.toString().split(".")[0]),
		(F = r.split(".")[1]),
		($ = r.indexOf(",")),
		(a = (r.split(".")[0].split(",")[0].match(/0/g) || []).length),
		F
			? (n._.includes(F, "[")
					? ((F = F.replace("]", "")),
						(F = F.split("[")),
						(h = n._.toFixed(e, F[0].length + F[1].length, l, F[1].length)))
					: (h = n._.toFixed(e, F.length, l)),
				(m = h.split(".")[0]),
				n._.includes(h, ".") ? (h = i.delimiters.decimal + h.split(".")[1]) : (h = ""),
				o && Number(h.slice(1)) === 0 && (h = ""))
			: (m = n._.toFixed(e, 0, l)),
		u && !p && Number(m) >= 1e3 && u !== i.abbreviations.trillion)
	)
		switch (((m = String(Number(m) / 1e3)), u)) {
			case i.abbreviations.thousand:
				u = i.abbreviations.million;
				break;
			case i.abbreviations.million:
				u = i.abbreviations.billion;
				break;
			case i.abbreviations.billion:
				u = i.abbreviations.trillion;
				break;
		}
	if ((n._.includes(m, "-") && ((m = m.slice(1)), (v = !0)), m.length < a))
		for (var S = a - m.length; S > 0; S--) m = "0" + m;
	return (
		$ > -1 && (m = m.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1" + i.delimiters.thousands)),
		r.indexOf(".") === 0 && (m = ""),
		(y = m + h + (u || "")),
		t
			? (y = (t && v ? "(" : "") + y + (t && v ? ")" : ""))
			: k >= 0
				? (y = k === 0 ? (v ? "-" : "+") + y : y + (v ? "-" : "+"))
				: v && (y = "-" + y),
		y
	);
});
/** @line 104 */
(function (e, r, t) {
	var o,
		i,
		l,
		u,
		s,
		c,
		f,
		m = a[n.options.currentLocale],
		h = !1,
		b = !1,
		d = 0,
		p = "",
		g = "",
		v = !1;
	if (
		((i = Math.abs((e = e || 0))),
		n._.includes(r, "(")
			? ((h = !0), (r = r.replace(/[\(|\)]/g, "")))
			: (n._.includes(r, "+") || n._.includes(r, "-")) &&
				((s = n._.includes(r, "+") ? r.indexOf("+") : e < 0 ? r.indexOf("-") : -1),
				(r = r.replace(/[\+|\-]/g, ""))),
		n._.includes(r, "a") &&
			((o = !!(o = r.match(/a(k|m|b|t)?/)) && o[1]),
			n._.includes(r, " a") && (p = " "),
			(r = r.replace(RegExp(p + "a[kmbt]?"), "")),
			(i >= 1e12 && !o) || "t" === o
				? ((p += m.abbreviations.trillion), (e /= 1e12))
				: (i < 1e12 && i >= 1e9 && !o) || "b" === o
					? ((p += m.abbreviations.billion), (e /= 1e9))
					: (i < 1e9 && i >= 1e6 && !o) || "m" === o
						? ((p += m.abbreviations.million), (e /= 1e6))
						: ((i < 1e6 && i >= 1e3 && !o) || "k" === o) &&
							((p += m.abbreviations.thousand), (e /= 1e3))),
		n._.includes(r, "[.]") && ((b = !0), (r = r.replace("[.]", "."))),
		(l = e.toString().split(".")[0]),
		(u = r.split(".")[1]),
		(c = r.indexOf(",")),
		(d = (r.split(".")[0].split(",")[0].match(/0/g) || []).length),
		u
			? (n._.includes(u, "[")
					? ((u = (u = u.replace("]", "")).split("[")),
						(g = n._.toFixed(e, u[0].length + u[1].length, t, u[1].length)))
					: (g = n._.toFixed(e, u.length, t)),
				(l = g.split(".")[0]),
				(g = n._.includes(g, ".") ? m.delimiters.decimal + g.split(".")[1] : ""),
				b && 0 === Number(g.slice(1)) && (g = ""))
			: (l = n._.toFixed(e, 0, t)),
		p && !o && Number(l) >= 1e3 && p !== m.abbreviations.trillion)
	)
		switch (((l = String(Number(l) / 1e3)), p)) {
			case m.abbreviations.thousand:
				p = m.abbreviations.million;
				break;
			case m.abbreviations.million:
				p = m.abbreviations.billion;
				break;
			case m.abbreviations.billion:
				p = m.abbreviations.trillion;
		}
	if ((n._.includes(l, "-") && ((l = l.slice(1)), (v = !0)), l.length < d))
		for (var _ = d - l.length; _ > 0; _--) l = "0" + l;
	return (
		c > -1 && (l = l.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1" + m.delimiters.thousands)),
		0 === r.indexOf(".") && (l = ""),
		(f = l + g + (p || "")),
		h
			? (f = (h && v ? "(" : "") + f + (h && v ? ")" : ""))
			: s >= 0
				? (f = 0 === s ? (v ? "-" : "+") + f : f + (v ? "-" : "+"))
				: v && (f = "-" + f),
		f
	);
});
/** @line 263 */
(function (string) {
	var locale = locales[options.currentLocale],
		stringOriginal = string,
		abbreviations = {
			thousand: 3,
			million: 6,
			billion: 9,
			trillion: 12,
		},
		abbreviation,
		value,
		i,
		regexp;
	if (options.zeroFormat && string === options.zeroFormat) {
		value = 0;
	} else if (
		(options.nullFormat && string === options.nullFormat) ||
		!string.replace(/[^0-9]+/g, "").length
	) {
		value = null;
	} else {
		value = 1;
		if (locale.delimiters.decimal !== ".") {
			string = string.replace(/\./g, "").replace(locale.delimiters.decimal, ".");
		}
		for (abbreviation in abbreviations) {
			regexp = new RegExp(
				"[^a-zA-Z]" +
					locale.abbreviations[abbreviation] +
					"(?:\\)|(\\" +
					locale.currency.symbol +
					")?(?:\\))?)?$",
			);
			if (stringOriginal.match(regexp)) {
				value *= Math.pow(10, abbreviations[abbreviation]);
				break;
			}
		}
		value *=
			(string.split("-").length +
				Math.min(string.split("(").length - 1, string.split(")").length - 1)) %
			2
				? 1
				: -1;
		string = string.replace(/[^0-9\.]+/g, "");
		value *= Number(string);
	}
	return value;
});
/** @line 263 */
(function (e) {
	var r = _[f.currentLocale],
		l = e,
		i = { thousand: 3, million: 6, billion: 9, trillion: 12 },
		t,
		o,
		a,
		u;
	if (f.zeroFormat && e === f.zeroFormat) o = 0;
	else if ((f.nullFormat && e === f.nullFormat) || !e.replace(/[^0-9]+/g, "").length) o = null;
	else {
		((o = 1),
			r.delimiters.decimal !== "." &&
				(e = e.replace(/\./g, "").replace(r.delimiters.decimal, ".")));
		for (t in i)
			if (
				((u = new RegExp(
					"[^a-zA-Z]" + r.abbreviations[t] + "(?:\\)|(\\" + r.currency.symbol + ")?(?:\\))?)?$",
				)),
				l.match(u))
			) {
				o *= Math.pow(10, i[t]);
				break;
			}
		((o *=
			(e.split("-").length + Math.min(e.split("(").length - 1, e.split(")").length - 1)) % 2
				? 1
				: -1),
			(e = e.replace(/[^0-9\.]+/g, "")),
			(o *= Number(e)));
	}
	return o;
});
/** @line 263 */
(function (e) {
	var r,
		t,
		n,
		o = a[u.currentLocale],
		i = e,
		l = { thousand: 3, million: 6, billion: 9, trillion: 12 };
	if (u.zeroFormat && e === u.zeroFormat) t = 0;
	else if ((u.nullFormat && e === u.nullFormat) || !e.replace(/[^0-9]+/g, "").length) t = null;
	else {
		for (r in ((t = 1),
		"." !== o.delimiters.decimal && (e = e.replace(/\./g, "").replace(o.delimiters.decimal, ".")),
		l))
			if (
				((n = RegExp(
					"[^a-zA-Z]" + o.abbreviations[r] + "(?:\\)|(\\" + o.currency.symbol + ")?(?:\\))?)?$",
				)),
				i.match(n))
			) {
				t *= Math.pow(10, l[r]);
				break;
			}
		t *=
			((e.split("-").length + Math.min(e.split("(").length - 1, e.split(")").length - 1)) % 2
				? 1
				: -1) * Number((e = e.replace(/[^0-9\.]+/g, "")));
	}
	return t;
});
/** @line 317 */
(function (array, callback) {
	if (this === null) {
		throw new TypeError("Array.prototype.reduce called on null or undefined");
	}
	if (typeof callback !== "function") {
		throw new TypeError(callback + " is not a function");
	}
	var t = Object(array),
		len = t.length >>> 0,
		k = 0,
		value;
	if (arguments.length === 3) {
		value = arguments[2];
	} else {
		while (k < len && !(k in t)) {
			k++;
		}
		if (k >= len) {
			throw new TypeError("Reduce of empty array with no initial value");
		}
		value = t[k++];
	}
	for (; k < len; k++) {
		if (k in t) {
			value = callback(value, t[k], k, t);
		}
	}
	return value;
});
/** @line 317 */
(function (e, r) {
	if (this === null) throw new TypeError("Array.prototype.reduce called on null or undefined");
	if (typeof r != "function") throw new TypeError(r + " is not a function");
	var l = Object(e),
		i = l.length >>> 0,
		t = 0,
		o;
	if (arguments.length === 3) o = arguments[2];
	else {
		for (; t < i && !(t in l);) t++;
		if (t >= i) throw new TypeError("Reduce of empty array with no initial value");
		o = l[t++];
	}
	for (; t < i; t++) t in l && (o = r(o, l[t], t, l));
	return o;
});
/** @line 317 */
(function (e, r) {
	if (this === null) throw TypeError("Array.prototype.reduce called on null or undefined");
	if ("function" != typeof r) throw TypeError(r + " is not a function");
	var t,
		n = Object(e),
		o = n.length >>> 0,
		i = 0;
	if (3 == arguments.length) t = arguments[2];
	else {
		for (; i < o && !(i in n);) i++;
		if (i >= o) throw TypeError("Reduce of empty array with no initial value");
		t = n[i++];
	}
	for (; i < o; i++) i in n && (t = r(t, n[i], i, n));
	return t;
});
/** @line 356 */
(function (x2) {
	var parts = x2.toString().split(".");
	return parts.length < 2 ? 1 : Math.pow(10, parts[1].length);
});
/** @line 366 */
(function () {
	var args = Array.prototype.slice.call(arguments);
	return args.reduce(function (accum, next) {
		var mn = _.multiplier(next);
		return accum > mn ? accum : mn;
	}, 1);
});
/** @line 380 */
(function (value, maxDecimals, roundingFunction, optionals) {
	var splitValue = value.toString().split("."),
		minDecimals = maxDecimals - (optionals || 0),
		boundedPrecision,
		optionalsRegExp,
		power,
		output;
	if (splitValue.length === 2) {
		boundedPrecision = Math.min(Math.max(splitValue[1].length, minDecimals), maxDecimals);
	} else {
		boundedPrecision = minDecimals;
	}
	power = Math.pow(10, boundedPrecision);
	output = (roundingFunction(value + "e+" + boundedPrecision) / power).toFixed(boundedPrecision);
	if (optionals > maxDecimals - boundedPrecision) {
		optionalsRegExp = new RegExp(
			"\\.?0{1," + (optionals - (maxDecimals - boundedPrecision)) + "}$",
		);
		output = output.replace(optionalsRegExp, "");
	}
	return output;
});
/** @line 380 */
(function (e, r, l, i) {
	var t = e.toString().split("."),
		o = r - (i || 0),
		a,
		u,
		b,
		c;
	return (
		t.length === 2 ? (a = Math.min(Math.max(t[1].length, o), r)) : (a = o),
		(b = Math.pow(10, a)),
		(c = (l(e + "e+" + a) / b).toFixed(a)),
		i > r - a && ((u = new RegExp("\\.?0{1," + (i - (r - a)) + "}$")), (c = c.replace(u, ""))),
		c
	);
});
/** @line 380 */
(function (e, r, t, n) {
	var o,
		i,
		a,
		l,
		u = e.toString().split("."),
		s = r - (n || 0);
	return (
		(a = Math.pow(10, (o = 2 === u.length ? Math.min(Math.max(u[1].length, s), r) : s))),
		(l = (t(e + "e+" + o) / a).toFixed(o)),
		n > r - o && ((i = RegExp("\\.?0{1," + (n - (r - o)) + "}$")), (l = l.replace(i, ""))),
		l
	);
});
/** @line 432 */
(function (key) {
	if (!key) {
		return locales[options.currentLocale];
	}
	key = key.toLowerCase();
	if (!locales[key]) {
		throw new Error("Unknown locale : " + key);
	}
	return locales[key];
});
/** @line 432 */
(function (e) {
	if (!e) return _[f.currentLocale];
	if (((e = e.toLowerCase()), !_[e])) throw new Error("Unknown locale : " + e);
	return _[e];
});
/** @line 432 */
(function (e) {
	if (!e) return a[u.currentLocale];
	if (!a[(e = e.toLowerCase())]) throw Error("Unknown locale : " + e);
	return a[e];
});
/** @line 464 */
(function (type, name, format) {
	name = name.toLowerCase();
	if (this[type + "s"][name]) {
		throw new TypeError(name + " " + type + " already registered.");
	}
	this[type + "s"][name] = format;
	return format;
});
/** @line 464 */
(function (e, r, l) {
	if (((r = r.toLowerCase()), this[e + "s"][r]))
		throw new TypeError(r + " " + e + " already registered.");
	return ((this[e + "s"][r] = l), l);
});
/** @line 464 */
(function (e, r, t) {
	if (((r = r.toLowerCase()), this[e + "s"][r]))
		throw TypeError(r + " " + e + " already registered.");
	return ((this[e + "s"][r] = t), t);
});
/** @line 477 */
(function (val, culture) {
	var _decimalSep, _thousandSep, _currSymbol, _valArray, _abbrObj, _thousandRegEx, localeData, temp;
	if (typeof val !== "string") {
		val += "";
		if (console.warn) {
			console.warn("Numeral.js: Value is not string. It has been co-erced to: ", val);
		}
	}
	val = val.trim();
	if (!!val.match(/^\d+$/)) {
		return true;
	}
	if (val === "") {
		return false;
	}
	try {
		localeData = numeral.localeData(culture);
	} catch (e) {
		localeData = numeral.localeData(numeral.locale());
	}
	_currSymbol = localeData.currency.symbol;
	_abbrObj = localeData.abbreviations;
	_decimalSep = localeData.delimiters.decimal;
	if (localeData.delimiters.thousands === ".") {
		_thousandSep = "\\.";
	} else {
		_thousandSep = localeData.delimiters.thousands;
	}
	temp = val.match(/^[^\d]+/);
	if (temp !== null) {
		val = val.substr(1);
		if (temp[0] !== _currSymbol) {
			return false;
		}
	}
	temp = val.match(/[^\d]+$/);
	if (temp !== null) {
		val = val.slice(0, -1);
		if (
			temp[0] !== _abbrObj.thousand &&
			temp[0] !== _abbrObj.million &&
			temp[0] !== _abbrObj.billion &&
			temp[0] !== _abbrObj.trillion
		) {
			return false;
		}
	}
	_thousandRegEx = new RegExp(_thousandSep + "{2}");
	if (!val.match(/[^\d.,]/g)) {
		_valArray = val.split(_decimalSep);
		if (_valArray.length > 2) {
			return false;
		} else {
			if (_valArray.length < 2) {
				return !!_valArray[0].match(/^\d+.*\d$/) && !_valArray[0].match(_thousandRegEx);
			} else {
				if (_valArray[0].length === 1) {
					return (
						!!_valArray[0].match(/^\d+$/) &&
						!_valArray[0].match(_thousandRegEx) &&
						!!_valArray[1].match(/^\d+$/)
					);
				} else {
					return (
						!!_valArray[0].match(/^\d+.*\d$/) &&
						!_valArray[0].match(_thousandRegEx) &&
						!!_valArray[1].match(/^\d+$/)
					);
				}
			}
		}
	}
	return false;
});
/** @line 477 */
(function (e, r) {
	var l, i, t, o, a, u, b, c;
	if (
		(typeof e != "string" &&
			((e += ""),
			console.warn &&
				console.warn("Numeral.js: Value is not string. It has been co-erced to: ", e)),
		(e = e.trim()),
		e.match(/^\d+$/))
	)
		return !0;
	if (e === "") return !1;
	try {
		b = n.localeData(r);
	} catch {
		b = n.localeData(n.locale());
	}
	return (
		(t = b.currency.symbol),
		(a = b.abbreviations),
		(l = b.delimiters.decimal),
		b.delimiters.thousands === "." ? (i = "\\.") : (i = b.delimiters.thousands),
		(c = e.match(/^[^\d]+/)),
		(c !== null && ((e = e.substr(1)), c[0] !== t)) ||
		((c = e.match(/[^\d]+$/)),
		c !== null &&
			((e = e.slice(0, -1)),
			c[0] !== a.thousand && c[0] !== a.million && c[0] !== a.billion && c[0] !== a.trillion))
			? !1
			: ((u = new RegExp(i + "{2}")),
				e.match(/[^\d.,]/g)
					? !1
					: ((o = e.split(l)),
						o.length > 2
							? !1
							: o.length < 2
								? !!o[0].match(/^\d+.*\d$/) && !o[0].match(u)
								: o[0].length === 1
									? !!o[0].match(/^\d+$/) && !o[0].match(u) && !!o[1].match(/^\d+$/)
									: !!o[0].match(/^\d+.*\d$/) && !o[0].match(u) && !!o[1].match(/^\d+$/)))
	);
});
/** @line 477 */
(function (e, r) {
	var t, o, i, a, l, u, s, c;
	if (
		("string" != typeof e &&
			((e += ""),
			console.warn &&
				console.warn("Numeral.js: Value is not string. It has been co-erced to: ", e)),
		(e = e.trim()).match(/^\d+$/))
	)
		return !0;
	if ("" === e) return !1;
	try {
		s = n.localeData(r);
	} catch (e) {
		s = n.localeData(n.locale());
	}
	if (
		((i = s.currency.symbol),
		(l = s.abbreviations),
		(t = s.delimiters.decimal),
		(o = "." === s.delimiters.thousands ? "\\." : s.delimiters.thousands),
		(null !== (c = e.match(/^[^\d]+/)) && ((e = e.substr(1)), c[0] !== i)) ||
			(null !== (c = e.match(/[^\d]+$/)) &&
				((e = e.slice(0, -1)),
				c[0] !== l.thousand && c[0] !== l.million && c[0] !== l.billion && c[0] !== l.trillion)))
	)
		return !1;
	if (((u = RegExp(o + "{2}")), !e.match(/[^\d.,]/g)))
		if ((a = e.split(t)).length > 2);
		else if (a.length < 2) return !!a[0].match(/^\d+.*\d$/) && !a[0].match(u);
		else if (1 === a[0].length)
			return !!a[0].match(/^\d+$/) && !a[0].match(u) && !!a[1].match(/^\d+$/);
		else return !!a[0].match(/^\d+.*\d$/) && !a[0].match(u) && !!a[1].match(/^\d+$/);
	return !1;
});
/** @line 576 */
(function (inputString, roundingFunction) {
	var value = this._value,
		format = inputString || options.defaultFormat,
		kind,
		output,
		formatFunction;
	roundingFunction = roundingFunction || Math.round;
	if (value === 0 && options.zeroFormat !== null) {
		output = options.zeroFormat;
	} else if (value === null && options.nullFormat !== null) {
		output = options.nullFormat;
	} else {
		for (kind in formats) {
			if (format.match(formats[kind].regexps.format)) {
				formatFunction = formats[kind].format;
				break;
			}
		}
		formatFunction = formatFunction || numeral._.numberToFormat;
		output = formatFunction(value, format, roundingFunction);
	}
	return output;
});
/** @line 576 */
(function (e, r) {
	var l = this._value,
		i = e || f.defaultFormat,
		t,
		o,
		a;
	if (((r = r || Math.round), l === 0 && f.zeroFormat !== null)) o = f.zeroFormat;
	else if (l === null && f.nullFormat !== null) o = f.nullFormat;
	else {
		for (t in g)
			if (i.match(g[t].regexps.format)) {
				a = g[t].format;
				break;
			}
		((a = a || n._.numberToFormat), (o = a(l, i, r)));
	}
	return o;
});
/** @line 576 */
(function (e, r) {
	var t,
		o,
		a,
		l = this._value,
		s = e || u.defaultFormat;
	if (((r = r || Math.round), 0 === l && null !== u.zeroFormat)) o = u.zeroFormat;
	else if (null === l && null !== u.nullFormat) o = u.nullFormat;
	else {
		for (t in i)
			if (s.match(i[t].regexps.format)) {
				a = i[t].format;
				break;
			}
		o = (a = a || n._.numberToFormat)(l, s, r);
	}
	return o;
});
/** @line 618 */
(function (value) {
	var corrFactor = _.correctionFactor.call(null, this._value, value);
	function cback(accum, curr, currI, O) {
		return accum + Math.round(corrFactor * curr);
	}
	this._value = _.reduce([this._value, value], cback, 0) / corrFactor;
	return this;
});
/** @line 618 */
(function (e) {
	var r = s.correctionFactor.call(null, this._value, e);
	function l(i, t, o, a) {
		return i + Math.round(r * t);
	}
	return ((this._value = s.reduce([this._value, e], l, 0) / r), this);
});
/** @line 618 */
(function (e) {
	var r = o.correctionFactor.call(null, this._value, e);
	return (
		(this._value =
			o.reduce(
				[this._value, e],
				function (e, t, n, o) {
					return e + Math.round(r * t);
				},
				0,
			) / r),
		this
	);
});
/** @line 629 */
(function (value) {
	var corrFactor = _.correctionFactor.call(null, this._value, value);
	function cback(accum, curr, currI, O) {
		return accum - Math.round(corrFactor * curr);
	}
	this._value = _.reduce([value], cback, Math.round(this._value * corrFactor)) / corrFactor;
	return this;
});
/** @line 629 */
(function (e) {
	var r = s.correctionFactor.call(null, this._value, e);
	function l(i, t, o, a) {
		return i - Math.round(r * t);
	}
	return ((this._value = s.reduce([e], l, Math.round(this._value * r)) / r), this);
});
/** @line 629 */
(function (e) {
	var r = o.correctionFactor.call(null, this._value, e);
	return (
		(this._value =
			o.reduce(
				[e],
				function (e, t, n, o) {
					return e - Math.round(r * t);
				},
				Math.round(this._value * r),
			) / r),
		this
	);
});
/** @line 640 */
(function (value) {
	function cback(accum, curr, currI, O) {
		var corrFactor = _.correctionFactor(accum, curr);
		return (
			(Math.round(accum * corrFactor) * Math.round(curr * corrFactor)) /
			Math.round(corrFactor * corrFactor)
		);
	}
	this._value = _.reduce([this._value, value], cback, 1);
	return this;
});
/** @line 640 */
(function (e) {
	function r(l, i, t, o) {
		var a = s.correctionFactor(l, i);
		return (Math.round(l * a) * Math.round(i * a)) / Math.round(a * a);
	}
	return ((this._value = s.reduce([this._value, e], r, 1)), this);
});
/** @line 640 */
(function (e) {
	return (
		(this._value = o.reduce(
			[this._value, e],
			function (e, r, t, n) {
				var i = o.correctionFactor(e, r);
				return (Math.round(e * i) * Math.round(r * i)) / Math.round(i * i);
			},
			1,
		)),
		this
	);
});
/** @line 641 */
(function cback(accum, curr, currI, O) {
	var corrFactor = _.correctionFactor(accum, curr);
	return (
		(Math.round(accum * corrFactor) * Math.round(curr * corrFactor)) /
		Math.round(corrFactor * corrFactor)
	);
});
/** @line 650 */
(function (value) {
	function cback(accum, curr, currI, O) {
		var corrFactor = _.correctionFactor(accum, curr);
		return Math.round(accum * corrFactor) / Math.round(curr * corrFactor);
	}
	this._value = _.reduce([this._value, value], cback);
	return this;
});
/** @line 650 */
(function (e) {
	function r(l, i, t, o) {
		var a = s.correctionFactor(l, i);
		return Math.round(l * a) / Math.round(i * a);
	}
	return ((this._value = s.reduce([this._value, e], r)), this);
});
/** @line 650 */
(function (e) {
	return (
		(this._value = o.reduce([this._value, e], function (e, r, t, n) {
			var i = o.correctionFactor(e, r);
			return Math.round(e * i) / Math.round(r * i);
		})),
		this
	);
});
/** @line 680 */
(function (number) {
	var b = number % 10;
	return ~~((number % 100) / 10) === 1
		? "th"
		: b === 1
			? "st"
			: b === 2
				? "nd"
				: b === 3
					? "rd"
					: "th";
});
/** @line 680 */
(function (e) {
	var r = e % 10;
	return 1 == ~~((e % 100) / 10) ? "th" : 1 === r ? "st" : 2 === r ? "nd" : 3 === r ? "rd" : "th";
});
/** @line 694 */
(function () {
	numeral.register("format", "bps", {
		regexps: {
			format: /(BPS)/,
			unformat: /(BPS)/,
		},
		format: function (value, format, roundingFunction) {
			var space = numeral._.includes(format, " BPS") ? " " : "",
				output;
			value = value * 1e4;
			format = format.replace(/\s?BPS/, "");
			output = numeral._.numberToFormat(value, format, roundingFunction);
			if (numeral._.includes(output, ")")) {
				output = output.split("");
				output.splice(-1, 0, space + "BPS");
				output = output.join("");
			} else {
				output = output + space + "BPS";
			}
			return output;
		},
		unformat: function (string) {
			return +(numeral._.stringToNumber(string) * 1e-4).toFixed(15);
		},
	});
});
/** @line 694 */
(function () {
	n.register("format", "bps", {
		regexps: { format: /(BPS)/, unformat: /(BPS)/ },
		format: function (e, r, l) {
			var i = n._.includes(r, " BPS") ? " " : "",
				t;
			return (
				(e = e * 1e4),
				(r = r.replace(/\s?BPS/, "")),
				(t = n._.numberToFormat(e, r, l)),
				n._.includes(t, ")")
					? ((t = t.split("")), t.splice(-1, 0, i + "BPS"), (t = t.join("")))
					: (t = t + i + "BPS"),
				t
			);
		},
		unformat: function (e) {
			return +(n._.stringToNumber(e) * 1e-4).toFixed(15);
		},
	});
});
/** @line 700 */
(function (value, format, roundingFunction) {
	var space = numeral._.includes(format, " BPS") ? " " : "",
		output;
	value = value * 1e4;
	format = format.replace(/\s?BPS/, "");
	output = numeral._.numberToFormat(value, format, roundingFunction);
	if (numeral._.includes(output, ")")) {
		output = output.split("");
		output.splice(-1, 0, space + "BPS");
		output = output.join("");
	} else {
		output = output + space + "BPS";
	}
	return output;
});
/** @line 700 */
(function (e, r, l) {
	var i = n._.includes(r, " BPS") ? " " : "",
		t;
	return (
		(e = e * 1e4),
		(r = r.replace(/\s?BPS/, "")),
		(t = n._.numberToFormat(e, r, l)),
		n._.includes(t, ")")
			? ((t = t.split("")), t.splice(-1, 0, i + "BPS"), (t = t.join("")))
			: (t = t + i + "BPS"),
		t
	);
});
/** @line 700 */
(function (e, r, t) {
	var o,
		i = n._.includes(r, " BPS") ? " " : "";
	return (
		(e *= 1e4),
		(r = r.replace(/\s?BPS/, "")),
		(o = n._.numberToFormat(e, r, t)),
		n._.includes(o, ")")
			? ((o = o.split("")).splice(-1, 0, i + "BPS"), (o = o.join("")))
			: (o = o + i + "BPS"),
		o
	);
});
/** @line 730 */
(function () {
	var decimal = {
			base: 1e3,
			suffixes: ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"],
		},
		binary = {
			base: 1024,
			suffixes: ["B", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"],
		};
	var allSuffixes = decimal.suffixes.concat(
		binary.suffixes.filter(function (item) {
			return decimal.suffixes.indexOf(item) < 0;
		}),
	);
	var unformatRegex = allSuffixes.join("|");
	unformatRegex = "(" + unformatRegex.replace("B", "B(?!PS)") + ")";
	numeral.register("format", "bytes", {
		regexps: {
			format: /([0\s]i?b)/,
			unformat: new RegExp(unformatRegex),
		},
		format: function (value, format, roundingFunction) {
			var output,
				bytes = numeral._.includes(format, "ib") ? binary : decimal,
				suffix = numeral._.includes(format, " b") || numeral._.includes(format, " ib") ? " " : "",
				power,
				min,
				max;
			format = format.replace(/\s?i?b/, "");
			for (power = 0; power <= bytes.suffixes.length; power++) {
				min = Math.pow(bytes.base, power);
				max = Math.pow(bytes.base, power + 1);
				if (value === null || value === 0 || (value >= min && value < max)) {
					suffix += bytes.suffixes[power];
					if (min > 0) {
						value = value / min;
					}
					break;
				}
			}
			output = numeral._.numberToFormat(value, format, roundingFunction);
			return output + suffix;
		},
		unformat: function (string) {
			var value = numeral._.stringToNumber(string),
				power,
				bytesMultiplier;
			if (value) {
				for (power = decimal.suffixes.length - 1; power >= 0; power--) {
					if (numeral._.includes(string, decimal.suffixes[power])) {
						bytesMultiplier = Math.pow(decimal.base, power);
						break;
					}
					if (numeral._.includes(string, binary.suffixes[power])) {
						bytesMultiplier = Math.pow(binary.base, power);
						break;
					}
				}
				value *= bytesMultiplier || 1;
			}
			return value;
		},
	});
});
/** @line 730 */
(function () {
	var e = { base: 1e3, suffixes: ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"] },
		r = { base: 1024, suffixes: ["B", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"] },
		l = e.suffixes.concat(
			r.suffixes.filter(function (t) {
				return e.suffixes.indexOf(t) < 0;
			}),
		),
		i = l.join("|");
	((i = "(" + i.replace("B", "B(?!PS)") + ")"),
		n.register("format", "bytes", {
			regexps: { format: /([0\s]i?b)/, unformat: new RegExp(i) },
			format: function (t, o, a) {
				var u,
					b = n._.includes(o, "ib") ? r : e,
					c = n._.includes(o, " b") || n._.includes(o, " ib") ? " " : "",
					d,
					B,
					h;
				for (o = o.replace(/\s?i?b/, ""), d = 0; d <= b.suffixes.length; d++)
					if (
						((B = Math.pow(b.base, d)),
						(h = Math.pow(b.base, d + 1)),
						t === null || t === 0 || (t >= B && t < h))
					) {
						((c += b.suffixes[d]), B > 0 && (t = t / B));
						break;
					}
				return ((u = n._.numberToFormat(t, o, a)), u + c);
			},
			unformat: function (t) {
				var o = n._.stringToNumber(t),
					a,
					u;
				if (o) {
					for (a = e.suffixes.length - 1; a >= 0; a--) {
						if (n._.includes(t, e.suffixes[a])) {
							u = Math.pow(e.base, a);
							break;
						}
						if (n._.includes(t, r.suffixes[a])) {
							u = Math.pow(r.base, a);
							break;
						}
					}
					o *= u || 1;
				}
				return o;
			},
		}));
});
/** @line 752 */
(function (value, format, roundingFunction) {
	var output,
		bytes = numeral._.includes(format, "ib") ? binary : decimal,
		suffix = numeral._.includes(format, " b") || numeral._.includes(format, " ib") ? " " : "",
		power,
		min,
		max;
	format = format.replace(/\s?i?b/, "");
	for (power = 0; power <= bytes.suffixes.length; power++) {
		min = Math.pow(bytes.base, power);
		max = Math.pow(bytes.base, power + 1);
		if (value === null || value === 0 || (value >= min && value < max)) {
			suffix += bytes.suffixes[power];
			if (min > 0) {
				value = value / min;
			}
			break;
		}
	}
	output = numeral._.numberToFormat(value, format, roundingFunction);
	return output + suffix;
});
/** @line 752 */
(function (t, o, a) {
	var u,
		b = n._.includes(o, "ib") ? r : e,
		c = n._.includes(o, " b") || n._.includes(o, " ib") ? " " : "",
		d,
		B,
		h;
	for (o = o.replace(/\s?i?b/, ""), d = 0; d <= b.suffixes.length; d++)
		if (
			((B = Math.pow(b.base, d)),
			(h = Math.pow(b.base, d + 1)),
			t === null || t === 0 || (t >= B && t < h))
		) {
			((c += b.suffixes[d]), B > 0 && (t = t / B));
			break;
		}
	return ((u = n._.numberToFormat(t, o, a)), u + c);
});
/** @line 752 */
(function (t, o, i) {
	var a,
		l,
		u,
		s = n._.includes(o, "ib") ? r : e,
		c = n._.includes(o, " b") || n._.includes(o, " ib") ? " " : "";
	for (o = o.replace(/\s?i?b/, ""), a = 0; a <= s.suffixes.length; a++)
		if (
			((l = Math.pow(s.base, a)),
			(u = Math.pow(s.base, a + 1)),
			null === t || 0 === t || (t >= l && t < u))
		) {
			((c += s.suffixes[a]), l > 0 && (t /= l));
			break;
		}
	return n._.numberToFormat(t, o, i) + c;
});
/** @line 782 */
(function (string) {
	var value = numeral._.stringToNumber(string),
		power,
		bytesMultiplier;
	if (value) {
		for (power = decimal.suffixes.length - 1; power >= 0; power--) {
			if (numeral._.includes(string, decimal.suffixes[power])) {
				bytesMultiplier = Math.pow(decimal.base, power);
				break;
			}
			if (numeral._.includes(string, binary.suffixes[power])) {
				bytesMultiplier = Math.pow(binary.base, power);
				break;
			}
		}
		value *= bytesMultiplier || 1;
	}
	return value;
});
/** @line 782 */
(function (t) {
	var o,
		i,
		a = n._.stringToNumber(t);
	if (a) {
		for (o = e.suffixes.length - 1; o >= 0; o--) {
			if (n._.includes(t, e.suffixes[o])) {
				i = Math.pow(e.base, o);
				break;
			}
			if (n._.includes(t, r.suffixes[o])) {
				i = Math.pow(r.base, o);
				break;
			}
		}
		a *= i || 1;
	}
	return a;
});
/** @line 811 */
(function() {
          numeral.register("format", "currency", {
            regexps: {
              format: /(\$)/
            },
            format: function(value, format, roundingFunction) {
              var locale = numeral.locales[numeral.options.currentLocale], symbols = {
                before: format.match(/^([\+|\-|\(|\s|\$]*)/)[0],
                after: format.match(/([\+|\-|\)|\s|\$]*)$/)[0]
              }, output, symbol, i;
              format = format.replace(/\s?\$\s?/, "");
              output = numeral._.numberToFormat(value, format, roundingFunction);
              if (value >= 0) {
                symbols.before = symbols.before.replace(/[\-\(]/, "");
                symbols.after = symbols.after.replace(/[\-\)]/, "");
              } else if (value < 0 && (!numeral._.includes(symbols.before, "-") && !numeral._.includes(symbols.before, "("))) {
                symbols.before = "-" + symbols.before;
              }
              for (i = 0; i < symbols.before.length; i++) {
                symbol = symbols.before[i];
                switch (symbol) {
                  case "$":
                    output = numeral._.insert(output, locale.currency.symbol, i);
                    break;
                  case " ":
                    output = numeral._.insert(output, " ", i + locale.currency.symbol.length - 1);
                    break;
                }
              }
              for (i = symbols.after.length - 1; i >= 0; i--) {
                symbol = symbols.after[i];
                switch (symbol) {
                  case "$":
                    output = i === symbols.after.length - 1 ? output + locale.currency.symbol : numeral._.insert(output, locale.currency.symbol, -(symbols.after.length - (1 + i)));
                    break;
                  case " ":
                    output = i === symbols.after.length - 1 ? output + " " : numeral._.insert(output, " ", -(symbols.after.length - (1 + i) + locale.currency.symbol.length - 1));
                    break;
                }
              }
              return output;
            }
          });
        });
/** @line 811 */
(function () {
	n.register("format", "currency", {
		regexps: { format: /(\$)/ },
		format: function (e, r, l) {
			var i = n.locales[n.options.currentLocale],
				t = {
					before: r.match(/^([\+|\-|\(|\s|\$]*)/)[0],
					after: r.match(/([\+|\-|\)|\s|\$]*)$/)[0],
				},
				o,
				a,
				u;
			for (
				r = r.replace(/\s?\$\s?/, ""),
					o = n._.numberToFormat(e, r, l),
					e >= 0
						? ((t.before = t.before.replace(/[\-\(]/, "")),
							(t.after = t.after.replace(/[\-\)]/, "")))
						: e < 0 &&
							!n._.includes(t.before, "-") &&
							!n._.includes(t.before, "(") &&
							(t.before = "-" + t.before),
					u = 0;
				u < t.before.length;
				u++
			)
				switch (((a = t.before[u]), a)) {
					case "$":
						o = n._.insert(o, i.currency.symbol, u);
						break;
					case " ":
						o = n._.insert(o, " ", u + i.currency.symbol.length - 1);
						break;
				}
			for (u = t.after.length - 1; u >= 0; u--)
				switch (((a = t.after[u]), a)) {
					case "$":
						o =
							u === t.after.length - 1
								? o + i.currency.symbol
								: n._.insert(o, i.currency.symbol, -(t.after.length - (1 + u)));
						break;
					case " ":
						o =
							u === t.after.length - 1
								? o + " "
								: n._.insert(o, " ", -(t.after.length - (1 + u) + i.currency.symbol.length - 1));
						break;
				}
			return o;
		},
	});
});
/** @line 816 */
(function(value, format, roundingFunction) {
              var locale = numeral.locales[numeral.options.currentLocale], symbols = {
                before: format.match(/^([\+|\-|\(|\s|\$]*)/)[0],
                after: format.match(/([\+|\-|\)|\s|\$]*)$/)[0]
              }, output, symbol, i;
              format = format.replace(/\s?\$\s?/, "");
              output = numeral._.numberToFormat(value, format, roundingFunction);
              if (value >= 0) {
                symbols.before = symbols.before.replace(/[\-\(]/, "");
                symbols.after = symbols.after.replace(/[\-\)]/, "");
              } else if (value < 0 && (!numeral._.includes(symbols.before, "-") && !numeral._.includes(symbols.before, "("))) {
                symbols.before = "-" + symbols.before;
              }
              for (i = 0; i < symbols.before.length; i++) {
                symbol = symbols.before[i];
                switch (symbol) {
                  case "$":
                    output = numeral._.insert(output, locale.currency.symbol, i);
                    break;
                  case " ":
                    output = numeral._.insert(output, " ", i + locale.currency.symbol.length - 1);
                    break;
                }
              }
              for (i = symbols.after.length - 1; i >= 0; i--) {
                symbol = symbols.after[i];
                switch (symbol) {
                  case "$":
                    output = i === symbols.after.length - 1 ? output + locale.currency.symbol : numeral._.insert(output, locale.currency.symbol, -(symbols.after.length - (1 + i)));
                    break;
                  case " ":
                    output = i === symbols.after.length - 1 ? output + " " : numeral._.insert(output, " ", -(symbols.after.length - (1 + i) + locale.currency.symbol.length - 1));
                    break;
                }
              }
              return output;
            });
/** @line 816 */
(function (e, r, l) {
	var i = n.locales[n.options.currentLocale],
		t = { before: r.match(/^([\+|\-|\(|\s|\$]*)/)[0], after: r.match(/([\+|\-|\)|\s|\$]*)$/)[0] },
		o,
		a,
		u;
	for (
		r = r.replace(/\s?\$\s?/, ""),
			o = n._.numberToFormat(e, r, l),
			e >= 0
				? ((t.before = t.before.replace(/[\-\(]/, "")), (t.after = t.after.replace(/[\-\)]/, "")))
				: e < 0 &&
					!n._.includes(t.before, "-") &&
					!n._.includes(t.before, "(") &&
					(t.before = "-" + t.before),
			u = 0;
		u < t.before.length;
		u++
	)
		switch (((a = t.before[u]), a)) {
			case "$":
				o = n._.insert(o, i.currency.symbol, u);
				break;
			case " ":
				o = n._.insert(o, " ", u + i.currency.symbol.length - 1);
				break;
		}
	for (u = t.after.length - 1; u >= 0; u--)
		switch (((a = t.after[u]), a)) {
			case "$":
				o =
					u === t.after.length - 1
						? o + i.currency.symbol
						: n._.insert(o, i.currency.symbol, -(t.after.length - (1 + u)));
				break;
			case " ":
				o =
					u === t.after.length - 1
						? o + " "
						: n._.insert(o, " ", -(t.after.length - (1 + u) + i.currency.symbol.length - 1));
				break;
		}
	return o;
});
/** @line 816 */
(function (e, r, t) {
	var o,
		i,
		a = n.locales[n.options.currentLocale],
		l = { before: r.match(/^([\+|\-|\(|\s|\$]*)/)[0], after: r.match(/([\+|\-|\)|\s|\$]*)$/)[0] };
	for (
		r = r.replace(/\s?\$\s?/, ""),
			o = n._.numberToFormat(e, r, t),
			e >= 0
				? ((l.before = l.before.replace(/[\-\(]/, "")), (l.after = l.after.replace(/[\-\)]/, "")))
				: !(e < 0) ||
					n._.includes(l.before, "-") ||
					n._.includes(l.before, "(") ||
					(l.before = "-" + l.before),
			i = 0;
		i < l.before.length;
		i++
	)
		switch (l.before[i]) {
			case "$":
				o = n._.insert(o, a.currency.symbol, i);
				break;
			case " ":
				o = n._.insert(o, " ", i + a.currency.symbol.length - 1);
		}
	for (i = l.after.length - 1; i >= 0; i--)
		switch (l.after[i]) {
			case "$":
				o =
					i === l.after.length - 1
						? o + a.currency.symbol
						: n._.insert(o, a.currency.symbol, -(l.after.length - (1 + i)));
				break;
			case " ":
				o =
					i === l.after.length - 1
						? o + " "
						: n._.insert(o, " ", -(l.after.length - (1 + i) + a.currency.symbol.length - 1));
		}
	return o;
});
/** @line 875 */
(function () {
	numeral.register("format", "exponential", {
		regexps: {
			format: /(e\+|e-)/,
			unformat: /(e\+|e-)/,
		},
		format: function (value, format, roundingFunction) {
			var output,
				exponential =
					typeof value === "number" && !numeral._.isNaN(value) ? value.toExponential() : "0e+0",
				parts = exponential.split("e");
			format = format.replace(/e[\+|\-]{1}0/, "");
			output = numeral._.numberToFormat(Number(parts[0]), format, roundingFunction);
			return output + "e" + parts[1];
		},
		unformat: function (string) {
			var parts = numeral._.includes(string, "e+") ? string.split("e+") : string.split("e-"),
				value = Number(parts[0]),
				power = Number(parts[1]);
			power = numeral._.includes(string, "e-") ? (power *= -1) : power;
			function cback(accum, curr, currI, O) {
				var corrFactor = numeral._.correctionFactor(accum, curr),
					num = (accum * corrFactor * (curr * corrFactor)) / (corrFactor * corrFactor);
				return num;
			}
			return numeral._.reduce([value, Math.pow(10, power)], cback, 1);
		},
	});
});
/** @line 875 */
(function () {
	n.register("format", "exponential", {
		regexps: { format: /(e\+|e-)/, unformat: /(e\+|e-)/ },
		format: function (e, r, l) {
			var i,
				t = typeof e == "number" && !n._.isNaN(e) ? e.toExponential() : "0e+0",
				o = t.split("e");
			return (
				(r = r.replace(/e[\+|\-]{1}0/, "")),
				(i = n._.numberToFormat(Number(o[0]), r, l)),
				i + "e" + o[1]
			);
		},
		unformat: function (e) {
			var r = n._.includes(e, "e+") ? e.split("e+") : e.split("e-"),
				l = Number(r[0]),
				i = Number(r[1]);
			i = n._.includes(e, "e-") ? (i *= -1) : i;
			function t(o, a, u, b) {
				var c = n._.correctionFactor(o, a),
					d = (o * c * (a * c)) / (c * c);
				return d;
			}
			return n._.reduce([l, Math.pow(10, i)], t, 1);
		},
	});
});
/** @line 881 */
(function (value, format, roundingFunction) {
	var output,
		exponential =
			typeof value === "number" && !numeral._.isNaN(value) ? value.toExponential() : "0e+0",
		parts = exponential.split("e");
	format = format.replace(/e[\+|\-]{1}0/, "");
	output = numeral._.numberToFormat(Number(parts[0]), format, roundingFunction);
	return output + "e" + parts[1];
});
/** @line 881 */
(function (e, r, l) {
	var i,
		t = typeof e == "number" && !n._.isNaN(e) ? e.toExponential() : "0e+0",
		o = t.split("e");
	return (
		(r = r.replace(/e[\+|\-]{1}0/, "")),
		(i = n._.numberToFormat(Number(o[0]), r, l)),
		i + "e" + o[1]
	);
});
/** @line 881 */
(function (e, r, t) {
	var o = ("number" != typeof e || n._.isNaN(e) ? "0e+0" : e.toExponential()).split("e");
	return ((r = r.replace(/e[\+|\-]{1}0/, "")), n._.numberToFormat(Number(o[0]), r, t) + "e" + o[1]);
});
/** @line 892 */
(function (string) {
	var parts = numeral._.includes(string, "e+") ? string.split("e+") : string.split("e-"),
		value = Number(parts[0]),
		power = Number(parts[1]);
	power = numeral._.includes(string, "e-") ? (power *= -1) : power;
	function cback(accum, curr, currI, O) {
		var corrFactor = numeral._.correctionFactor(accum, curr),
			num = (accum * corrFactor * (curr * corrFactor)) / (corrFactor * corrFactor);
		return num;
	}
	return numeral._.reduce([value, Math.pow(10, power)], cback, 1);
});
/** @line 892 */
(function (e) {
	var r = n._.includes(e, "e+") ? e.split("e+") : e.split("e-"),
		t = Number(r[0]),
		o = Number(r[1]);
	return (
		(o = n._.includes(e, "e-") ? (o *= -1) : o),
		n._.reduce(
			[t, Math.pow(10, o)],
			function (e, r, t, o) {
				var i = n._.correctionFactor(e, r);
				return (e * i * (r * i)) / (i * i);
			},
			1,
		)
	);
});
/** @line 899 */
(function cback(accum, curr, currI, O) {
	var corrFactor = numeral._.correctionFactor(accum, curr),
		num = (accum * corrFactor * (curr * corrFactor)) / (corrFactor * corrFactor);
	return num;
});
/** @line 911 */
(function () {
	numeral.register("format", "ordinal", {
		regexps: {
			format: /(o)/,
		},
		format: function (value, format, roundingFunction) {
			var locale = numeral.locales[numeral.options.currentLocale],
				output,
				ordinal = numeral._.includes(format, " o") ? " " : "";
			format = format.replace(/\s?o/, "");
			ordinal += locale.ordinal(value);
			output = numeral._.numberToFormat(value, format, roundingFunction);
			return output + ordinal;
		},
	});
});
/** @line 911 */
(function () {
	n.register("format", "ordinal", {
		regexps: { format: /(o)/ },
		format: function (e, r, l) {
			var i = n.locales[n.options.currentLocale],
				t,
				o = n._.includes(r, " o") ? " " : "";
			return (
				(r = r.replace(/\s?o/, "")), (o += i.ordinal(e)), (t = n._.numberToFormat(e, r, l)), t + o
			);
		},
	});
});
/** @line 916 */
(function (value, format, roundingFunction) {
	var locale = numeral.locales[numeral.options.currentLocale],
		output,
		ordinal = numeral._.includes(format, " o") ? " " : "";
	format = format.replace(/\s?o/, "");
	ordinal += locale.ordinal(value);
	output = numeral._.numberToFormat(value, format, roundingFunction);
	return output + ordinal;
});
/** @line 916 */
(function (e, r, l) {
	var i = n.locales[n.options.currentLocale],
		t,
		o = n._.includes(r, " o") ? " " : "";
	return (
		(r = r.replace(/\s?o/, "")), (o += i.ordinal(e)), (t = n._.numberToFormat(e, r, l)), t + o
	);
});
/** @line 916 */
(function (e, r, t) {
	var o = n.locales[n.options.currentLocale],
		i = n._.includes(r, " o") ? " " : "";
	return ((r = r.replace(/\s?o/, "")), (i += o.ordinal(e)), n._.numberToFormat(e, r, t) + i);
});
/** @line 934 */
(function () {
	numeral.register("format", "percentage", {
		regexps: {
			format: /(%)/,
			unformat: /(%)/,
		},
		format: function (value, format, roundingFunction) {
			var space = numeral._.includes(format, " %") ? " " : "",
				output;
			if (numeral.options.scalePercentBy100) {
				value = value * 100;
			}
			format = format.replace(/\s?\%/, "");
			output = numeral._.numberToFormat(value, format, roundingFunction);
			if (numeral._.includes(output, ")")) {
				output = output.split("");
				output.splice(-1, 0, space + "%");
				output = output.join("");
			} else {
				output = output + space + "%";
			}
			return output;
		},
		unformat: function (string) {
			var number = numeral._.stringToNumber(string);
			if (numeral.options.scalePercentBy100) {
				return number * 0.01;
			}
			return number;
		},
	});
});
/** @line 934 */
(function () {
	n.register("format", "percentage", {
		regexps: { format: /(%)/, unformat: /(%)/ },
		format: function (e, r, l) {
			var i = n._.includes(r, " %") ? " " : "",
				t;
			return (
				n.options.scalePercentBy100 && (e = e * 100),
				(r = r.replace(/\s?\%/, "")),
				(t = n._.numberToFormat(e, r, l)),
				n._.includes(t, ")")
					? ((t = t.split("")), t.splice(-1, 0, i + "%"), (t = t.join("")))
					: (t = t + i + "%"),
				t
			);
		},
		unformat: function (e) {
			var r = n._.stringToNumber(e);
			return n.options.scalePercentBy100 ? r * 0.01 : r;
		},
	});
});
/** @line 940 */
(function (value, format, roundingFunction) {
	var space = numeral._.includes(format, " %") ? " " : "",
		output;
	if (numeral.options.scalePercentBy100) {
		value = value * 100;
	}
	format = format.replace(/\s?\%/, "");
	output = numeral._.numberToFormat(value, format, roundingFunction);
	if (numeral._.includes(output, ")")) {
		output = output.split("");
		output.splice(-1, 0, space + "%");
		output = output.join("");
	} else {
		output = output + space + "%";
	}
	return output;
});
/** @line 940 */
(function (e, r, l) {
	var i = n._.includes(r, " %") ? " " : "",
		t;
	return (
		n.options.scalePercentBy100 && (e = e * 100),
		(r = r.replace(/\s?\%/, "")),
		(t = n._.numberToFormat(e, r, l)),
		n._.includes(t, ")")
			? ((t = t.split("")), t.splice(-1, 0, i + "%"), (t = t.join("")))
			: (t = t + i + "%"),
		t
	);
});
/** @line 940 */
(function (e, r, t) {
	var o,
		i = n._.includes(r, " %") ? " " : "";
	return (
		n.options.scalePercentBy100 && (e *= 100),
		(r = r.replace(/\s?\%/, "")),
		(o = n._.numberToFormat(e, r, t)),
		n._.includes(o, ")")
			? ((o = o.split("")).splice(-1, 0, i + "%"), (o = o.join("")))
			: (o = o + i + "%"),
		o
	);
});
/** @line 976 */
(function () {
	numeral.register("format", "time", {
		regexps: {
			format: /(:)/,
			unformat: /(:)/,
		},
		format: function (value, format, roundingFunction) {
			var hours = Math.floor(value / 60 / 60),
				minutes = Math.floor((value - hours * 60 * 60) / 60),
				seconds = Math.round(value - hours * 60 * 60 - minutes * 60);
			return (
				hours +
				":" +
				(minutes < 10 ? "0" + minutes : minutes) +
				":" +
				(seconds < 10 ? "0" + seconds : seconds)
			);
		},
		unformat: function (string) {
			var timeArray = string.split(":"),
				seconds = 0;
			if (timeArray.length === 3) {
				seconds = seconds + Number(timeArray[0]) * 60 * 60;
				seconds = seconds + Number(timeArray[1]) * 60;
				seconds = seconds + Number(timeArray[2]);
			} else if (timeArray.length === 2) {
				seconds = seconds + Number(timeArray[0]) * 60;
				seconds = seconds + Number(timeArray[1]);
			}
			return Number(seconds);
		},
	});
});
/** @line 976 */
(function () {
	n.register("format", "time", {
		regexps: { format: /(:)/, unformat: /(:)/ },
		format: function (e, r, l) {
			var i = Math.floor(e / 60 / 60),
				t = Math.floor((e - i * 60 * 60) / 60),
				o = Math.round(e - i * 60 * 60 - t * 60);
			return i + ":" + (t < 10 ? "0" + t : t) + ":" + (o < 10 ? "0" + o : o);
		},
		unformat: function (e) {
			var r = e.split(":"),
				l = 0;
			return (
				r.length === 3
					? ((l = l + Number(r[0]) * 60 * 60), (l = l + Number(r[1]) * 60), (l = l + Number(r[2])))
					: r.length === 2 && ((l = l + Number(r[0]) * 60), (l = l + Number(r[1]))),
				Number(l)
			);
		},
	});
});
/** @line 982 */
(function (value, format, roundingFunction) {
	var hours = Math.floor(value / 60 / 60),
		minutes = Math.floor((value - hours * 60 * 60) / 60),
		seconds = Math.round(value - hours * 60 * 60 - minutes * 60);
	return (
		hours +
		":" +
		(minutes < 10 ? "0" + minutes : minutes) +
		":" +
		(seconds < 10 ? "0" + seconds : seconds)
	);
});
/** @line 982 */
(function (e, r, t) {
	var n = Math.floor(e / 60 / 60),
		o = Math.floor((e - 60 * n * 60) / 60),
		i = Math.round(e - 60 * n * 60 - 60 * o);
	return n + ":" + (o < 10 ? "0" + o : o) + ":" + (i < 10 ? "0" + i : i);
});
/** @line 989 */
(function (string) {
	var timeArray = string.split(":"),
		seconds = 0;
	if (timeArray.length === 3) {
		seconds = seconds + Number(timeArray[0]) * 60 * 60;
		seconds = seconds + Number(timeArray[1]) * 60;
		seconds = seconds + Number(timeArray[2]);
	} else if (timeArray.length === 2) {
		seconds = seconds + Number(timeArray[0]) * 60;
		seconds = seconds + Number(timeArray[1]);
	}
	return Number(seconds);
});
/** @line 989 */
(function (e) {
	var r = e.split(":"),
		l = 0;
	return (
		r.length === 3
			? ((l = l + Number(r[0]) * 60 * 60), (l = l + Number(r[1]) * 60), (l = l + Number(r[2])))
			: r.length === 2 && ((l = l + Number(r[0]) * 60), (l = l + Number(r[1]))),
		Number(l)
	);
});
/** @line 989 */
(function (e) {
	var r = e.split(":"),
		t = 0;
	return (
		3 === r.length
			? ((t += 60 * Number(r[0]) * 60), (t += 60 * Number(r[1])), (t += Number(r[2])))
			: 2 === r.length && ((t += 60 * Number(r[0])), (t += Number(r[1]))),
		Number(t)
	);
});
