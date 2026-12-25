// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package canvas-confetti
 * @version 1.9.4
 * @source https://unpkg.com/canvas-confetti@1.9.4/dist/confetti.module.mjs
 * @license ISC
 */
/** @line 7 */
(function main(global, module2, isWorker, workerSize) {
	var canUseWorker = !!(
		global.Worker &&
		global.Blob &&
		global.Promise &&
		global.OffscreenCanvas &&
		global.OffscreenCanvasRenderingContext2D &&
		global.HTMLCanvasElement &&
		global.HTMLCanvasElement.prototype.transferControlToOffscreen &&
		global.URL &&
		global.URL.createObjectURL
	);
	var canUsePaths = typeof Path2D === "function" && typeof DOMMatrix === "function";
	var canDrawBitmap = (function () {
		if (!global.OffscreenCanvas) {
			return false;
		}
		try {
			var canvas = new OffscreenCanvas(1, 1);
			var ctx = canvas.getContext("2d");
			ctx.fillRect(0, 0, 1, 1);
			var bitmap = canvas.transferToImageBitmap();
			ctx.createPattern(bitmap, "no-repeat");
		} catch (e) {
			return false;
		}
		return true;
	})();
	function noop() {}
	function promise(func) {
		var ModulePromise = module2.exports.Promise;
		var Prom = ModulePromise !== void 0 ? ModulePromise : global.Promise;
		if (typeof Prom === "function") {
			return new Prom(func);
		}
		func(noop, noop);
		return null;
	}
	var bitmapMapper = /* @__PURE__ */ (function (skipTransform, map) {
		return {
			transform: function (bitmap) {
				if (skipTransform) {
					return bitmap;
				}
				if (map.has(bitmap)) {
					return map.get(bitmap);
				}
				var canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
				var ctx = canvas.getContext("2d");
				ctx.drawImage(bitmap, 0, 0);
				map.set(bitmap, canvas);
				return canvas;
			},
			clear: function () {
				map.clear();
			},
		};
	})(canDrawBitmap, /* @__PURE__ */ new Map());
	var raf = (function () {
		var TIME = Math.floor(1e3 / 60);
		var frame, cancel;
		var frames = {};
		var lastFrameTime = 0;
		if (typeof requestAnimationFrame === "function" && typeof cancelAnimationFrame === "function") {
			frame = function (cb) {
				var id = Math.random();
				frames[id] = requestAnimationFrame(function onFrame(time) {
					if (lastFrameTime === time || lastFrameTime + TIME - 1 < time) {
						lastFrameTime = time;
						delete frames[id];
						cb();
					} else {
						frames[id] = requestAnimationFrame(onFrame);
					}
				});
				return id;
			};
			cancel = function (id) {
				if (frames[id]) {
					cancelAnimationFrame(frames[id]);
				}
			};
		} else {
			frame = function (cb) {
				return setTimeout(cb, TIME);
			};
			cancel = function (timer) {
				return clearTimeout(timer);
			};
		}
		return { frame, cancel };
	})();
	var getWorker = /* @__PURE__ */ (function () {
		var worker;
		var prom;
		var resolves = {};
		function decorate(worker2) {
			function execute(options, callback) {
				worker2.postMessage({ options: options || {}, callback });
			}
			worker2.init = function initWorker(canvas) {
				var offscreen = canvas.transferControlToOffscreen();
				worker2.postMessage({ canvas: offscreen }, [offscreen]);
			};
			worker2.fire = function fireWorker(options, size, done) {
				if (prom) {
					execute(options, null);
					return prom;
				}
				var id = Math.random().toString(36).slice(2);
				prom = promise(function (resolve) {
					function workerDone(msg) {
						if (msg.data.callback !== id) {
							return;
						}
						delete resolves[id];
						worker2.removeEventListener("message", workerDone);
						prom = null;
						bitmapMapper.clear();
						done();
						resolve();
					}
					worker2.addEventListener("message", workerDone);
					execute(options, id);
					resolves[id] = workerDone.bind(null, { data: { callback: id } });
				});
				return prom;
			};
			worker2.reset = function resetWorker() {
				worker2.postMessage({ reset: true });
				for (var id in resolves) {
					resolves[id]();
					delete resolves[id];
				}
			};
		}
		return function () {
			if (worker) {
				return worker;
			}
			if (!isWorker && canUseWorker) {
				var code = [
					"var CONFETTI, SIZE = {}, module = {};",
					"(" + main.toString() + ")(this, module, true, SIZE);",
					"onmessage = function(msg) {",
					"  if (msg.data.options) {",
					"    CONFETTI(msg.data.options).then(function () {",
					"      if (msg.data.callback) {",
					"        postMessage({ callback: msg.data.callback });",
					"      }",
					"    });",
					"  } else if (msg.data.reset) {",
					"    CONFETTI && CONFETTI.reset();",
					"  } else if (msg.data.resize) {",
					"    SIZE.width = msg.data.resize.width;",
					"    SIZE.height = msg.data.resize.height;",
					"  } else if (msg.data.canvas) {",
					"    SIZE.width = msg.data.canvas.width;",
					"    SIZE.height = msg.data.canvas.height;",
					"    CONFETTI = module.exports.create(msg.data.canvas);",
					"  }",
					"}",
				].join("\n");
				try {
					worker = new Worker(URL.createObjectURL(new Blob([code])));
				} catch (e) {
					typeof console !== "undefined" && typeof console.warn === "function"
						? console.warn("\u{1F38A} Could not load worker", e)
						: null;
					return null;
				}
				decorate(worker);
			}
			return worker;
		};
	})();
	var defaults = {
		particleCount: 50,
		angle: 90,
		spread: 45,
		startVelocity: 45,
		decay: 0.9,
		gravity: 1,
		drift: 0,
		ticks: 200,
		x: 0.5,
		y: 0.5,
		shapes: ["square", "circle"],
		zIndex: 100,
		colors: ["#26ccff", "#a25afd", "#ff5e7e", "#88ff5a", "#fcff42", "#ffa62d", "#ff36ff"],
		// probably should be true, but back-compat
		disableForReducedMotion: false,
		scalar: 1,
	};
	function convert(val, transform) {
		return transform ? transform(val) : val;
	}
	function isOk(val) {
		return !(val === null || val === void 0);
	}
	function prop(options, name, transform) {
		return convert(options && isOk(options[name]) ? options[name] : defaults[name], transform);
	}
	function onlyPositiveInt(number) {
		return number < 0 ? 0 : Math.floor(number);
	}
	function randomInt(min, max) {
		return Math.floor(Math.random() * (max - min)) + min;
	}
	function toDecimal(str) {
		return parseInt(str, 16);
	}
	function colorsToRgb(colors) {
		return colors.map(hexToRgb);
	}
	function hexToRgb(str) {
		var val = String(str).replace(/[^0-9a-f]/gi, "");
		if (val.length < 6) {
			val = val[0] + val[0] + val[1] + val[1] + val[2] + val[2];
		}
		return {
			r: toDecimal(val.substring(0, 2)),
			g: toDecimal(val.substring(2, 4)),
			b: toDecimal(val.substring(4, 6)),
		};
	}
	function getOrigin(options) {
		var origin = prop(options, "origin", Object);
		origin.x = prop(origin, "x", Number);
		origin.y = prop(origin, "y", Number);
		return origin;
	}
	function setCanvasWindowSize(canvas) {
		canvas.width = document.documentElement.clientWidth;
		canvas.height = document.documentElement.clientHeight;
	}
	function setCanvasRectSize(canvas) {
		var rect = canvas.getBoundingClientRect();
		canvas.width = rect.width;
		canvas.height = rect.height;
	}
	function getCanvas(zIndex) {
		var canvas = document.createElement("canvas");
		canvas.style.position = "fixed";
		canvas.style.top = "0px";
		canvas.style.left = "0px";
		canvas.style.pointerEvents = "none";
		canvas.style.zIndex = zIndex;
		return canvas;
	}
	function ellipse(context, x, y, radiusX, radiusY, rotation, startAngle, endAngle, antiClockwise) {
		context.save();
		context.translate(x, y);
		context.rotate(rotation);
		context.scale(radiusX, radiusY);
		context.arc(0, 0, 1, startAngle, endAngle, antiClockwise);
		context.restore();
	}
	function randomPhysics(opts) {
		var radAngle = opts.angle * (Math.PI / 180);
		var radSpread = opts.spread * (Math.PI / 180);
		return {
			x: opts.x,
			y: opts.y,
			wobble: Math.random() * 10,
			wobbleSpeed: Math.min(0.11, Math.random() * 0.1 + 0.05),
			velocity: opts.startVelocity * 0.5 + Math.random() * opts.startVelocity,
			angle2D: -radAngle + (0.5 * radSpread - Math.random() * radSpread),
			tiltAngle: (Math.random() * (0.75 - 0.25) + 0.25) * Math.PI,
			color: opts.color,
			shape: opts.shape,
			tick: 0,
			totalTicks: opts.ticks,
			decay: opts.decay,
			drift: opts.drift,
			random: Math.random() + 2,
			tiltSin: 0,
			tiltCos: 0,
			wobbleX: 0,
			wobbleY: 0,
			gravity: opts.gravity * 3,
			ovalScalar: 0.6,
			scalar: opts.scalar,
			flat: opts.flat,
		};
	}
	function updateFetti(context, fetti) {
		fetti.x += Math.cos(fetti.angle2D) * fetti.velocity + fetti.drift;
		fetti.y += Math.sin(fetti.angle2D) * fetti.velocity + fetti.gravity;
		fetti.velocity *= fetti.decay;
		if (fetti.flat) {
			fetti.wobble = 0;
			fetti.wobbleX = fetti.x + 10 * fetti.scalar;
			fetti.wobbleY = fetti.y + 10 * fetti.scalar;
			fetti.tiltSin = 0;
			fetti.tiltCos = 0;
			fetti.random = 1;
		} else {
			fetti.wobble += fetti.wobbleSpeed;
			fetti.wobbleX = fetti.x + 10 * fetti.scalar * Math.cos(fetti.wobble);
			fetti.wobbleY = fetti.y + 10 * fetti.scalar * Math.sin(fetti.wobble);
			fetti.tiltAngle += 0.1;
			fetti.tiltSin = Math.sin(fetti.tiltAngle);
			fetti.tiltCos = Math.cos(fetti.tiltAngle);
			fetti.random = Math.random() + 2;
		}
		var progress = fetti.tick++ / fetti.totalTicks;
		var x1 = fetti.x + fetti.random * fetti.tiltCos;
		var y1 = fetti.y + fetti.random * fetti.tiltSin;
		var x2 = fetti.wobbleX + fetti.random * fetti.tiltCos;
		var y2 = fetti.wobbleY + fetti.random * fetti.tiltSin;
		context.fillStyle =
			"rgba(" +
			fetti.color.r +
			", " +
			fetti.color.g +
			", " +
			fetti.color.b +
			", " +
			(1 - progress) +
			")";
		context.beginPath();
		if (
			canUsePaths &&
			fetti.shape.type === "path" &&
			typeof fetti.shape.path === "string" &&
			Array.isArray(fetti.shape.matrix)
		) {
			context.fill(
				transformPath2D(
					fetti.shape.path,
					fetti.shape.matrix,
					fetti.x,
					fetti.y,
					Math.abs(x2 - x1) * 0.1,
					Math.abs(y2 - y1) * 0.1,
					(Math.PI / 10) * fetti.wobble,
				),
			);
		} else if (fetti.shape.type === "bitmap") {
			var rotation = (Math.PI / 10) * fetti.wobble;
			var scaleX = Math.abs(x2 - x1) * 0.1;
			var scaleY = Math.abs(y2 - y1) * 0.1;
			var width = fetti.shape.bitmap.width * fetti.scalar;
			var height = fetti.shape.bitmap.height * fetti.scalar;
			var matrix = new DOMMatrix([
				Math.cos(rotation) * scaleX,
				Math.sin(rotation) * scaleX,
				-Math.sin(rotation) * scaleY,
				Math.cos(rotation) * scaleY,
				fetti.x,
				fetti.y,
			]);
			matrix.multiplySelf(new DOMMatrix(fetti.shape.matrix));
			var pattern = context.createPattern(bitmapMapper.transform(fetti.shape.bitmap), "no-repeat");
			pattern.setTransform(matrix);
			context.globalAlpha = 1 - progress;
			context.fillStyle = pattern;
			context.fillRect(fetti.x - width / 2, fetti.y - height / 2, width, height);
			context.globalAlpha = 1;
		} else if (fetti.shape === "circle") {
			context.ellipse
				? context.ellipse(
						fetti.x,
						fetti.y,
						Math.abs(x2 - x1) * fetti.ovalScalar,
						Math.abs(y2 - y1) * fetti.ovalScalar,
						(Math.PI / 10) * fetti.wobble,
						0,
						2 * Math.PI,
					)
				: ellipse(
						context,
						fetti.x,
						fetti.y,
						Math.abs(x2 - x1) * fetti.ovalScalar,
						Math.abs(y2 - y1) * fetti.ovalScalar,
						(Math.PI / 10) * fetti.wobble,
						0,
						2 * Math.PI,
					);
		} else if (fetti.shape === "star") {
			var rot = (Math.PI / 2) * 3;
			var innerRadius = 4 * fetti.scalar;
			var outerRadius = 8 * fetti.scalar;
			var x = fetti.x;
			var y = fetti.y;
			var spikes = 5;
			var step = Math.PI / spikes;
			while (spikes--) {
				x = fetti.x + Math.cos(rot) * outerRadius;
				y = fetti.y + Math.sin(rot) * outerRadius;
				context.lineTo(x, y);
				rot += step;
				x = fetti.x + Math.cos(rot) * innerRadius;
				y = fetti.y + Math.sin(rot) * innerRadius;
				context.lineTo(x, y);
				rot += step;
			}
		} else {
			context.moveTo(Math.floor(fetti.x), Math.floor(fetti.y));
			context.lineTo(Math.floor(fetti.wobbleX), Math.floor(y1));
			context.lineTo(Math.floor(x2), Math.floor(y2));
			context.lineTo(Math.floor(x1), Math.floor(fetti.wobbleY));
		}
		context.closePath();
		context.fill();
		return fetti.tick < fetti.totalTicks;
	}
	function animate(canvas, fettis, resizer, size, done) {
		var animatingFettis = fettis.slice();
		var context = canvas.getContext("2d");
		var animationFrame;
		var destroy;
		var prom = promise(function (resolve) {
			function onDone() {
				animationFrame = destroy = null;
				context.clearRect(0, 0, size.width, size.height);
				bitmapMapper.clear();
				done();
				resolve();
			}
			function update() {
				if (isWorker && !(size.width === workerSize.width && size.height === workerSize.height)) {
					size.width = canvas.width = workerSize.width;
					size.height = canvas.height = workerSize.height;
				}
				if (!size.width && !size.height) {
					resizer(canvas);
					size.width = canvas.width;
					size.height = canvas.height;
				}
				context.clearRect(0, 0, size.width, size.height);
				animatingFettis = animatingFettis.filter(function (fetti) {
					return updateFetti(context, fetti);
				});
				if (animatingFettis.length) {
					animationFrame = raf.frame(update);
				} else {
					onDone();
				}
			}
			animationFrame = raf.frame(update);
			destroy = onDone;
		});
		return {
			addFettis: function (fettis2) {
				animatingFettis = animatingFettis.concat(fettis2);
				return prom;
			},
			canvas,
			promise: prom,
			reset: function () {
				if (animationFrame) {
					raf.cancel(animationFrame);
				}
				if (destroy) {
					destroy();
				}
			},
		};
	}
	function confettiCannon(canvas, globalOpts) {
		var isLibCanvas = !canvas;
		var allowResize = !!prop(globalOpts || {}, "resize");
		var hasResizeEventRegistered = false;
		var globalDisableForReducedMotion = prop(globalOpts, "disableForReducedMotion", Boolean);
		var shouldUseWorker = canUseWorker && !!prop(globalOpts || {}, "useWorker");
		var worker = shouldUseWorker ? getWorker() : null;
		var resizer = isLibCanvas ? setCanvasWindowSize : setCanvasRectSize;
		var initialized = canvas && worker ? !!canvas.__confetti_initialized : false;
		var preferLessMotion =
			typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion)").matches;
		var animationObj;
		function fireLocal(options, size, done) {
			var particleCount = prop(options, "particleCount", onlyPositiveInt);
			var angle = prop(options, "angle", Number);
			var spread = prop(options, "spread", Number);
			var startVelocity = prop(options, "startVelocity", Number);
			var decay = prop(options, "decay", Number);
			var gravity = prop(options, "gravity", Number);
			var drift = prop(options, "drift", Number);
			var colors = prop(options, "colors", colorsToRgb);
			var ticks = prop(options, "ticks", Number);
			var shapes = prop(options, "shapes");
			var scalar = prop(options, "scalar");
			var flat = !!prop(options, "flat");
			var origin = getOrigin(options);
			var temp = particleCount;
			var fettis = [];
			var startX = canvas.width * origin.x;
			var startY = canvas.height * origin.y;
			while (temp--) {
				fettis.push(
					randomPhysics({
						x: startX,
						y: startY,
						angle,
						spread,
						startVelocity,
						color: colors[temp % colors.length],
						shape: shapes[randomInt(0, shapes.length)],
						ticks,
						decay,
						gravity,
						drift,
						scalar,
						flat,
					}),
				);
			}
			if (animationObj) {
				return animationObj.addFettis(fettis);
			}
			animationObj = animate(canvas, fettis, resizer, size, done);
			return animationObj.promise;
		}
		function fire(options) {
			var disableForReducedMotion =
				globalDisableForReducedMotion || prop(options, "disableForReducedMotion", Boolean);
			var zIndex = prop(options, "zIndex", Number);
			if (disableForReducedMotion && preferLessMotion) {
				return promise(function (resolve) {
					resolve();
				});
			}
			if (isLibCanvas && animationObj) {
				canvas = animationObj.canvas;
			} else if (isLibCanvas && !canvas) {
				canvas = getCanvas(zIndex);
				document.body.appendChild(canvas);
			}
			if (allowResize && !initialized) {
				resizer(canvas);
			}
			var size = {
				width: canvas.width,
				height: canvas.height,
			};
			if (worker && !initialized) {
				worker.init(canvas);
			}
			initialized = true;
			if (worker) {
				canvas.__confetti_initialized = true;
			}
			function onResize() {
				if (worker) {
					var obj = {
						getBoundingClientRect: function () {
							if (!isLibCanvas) {
								return canvas.getBoundingClientRect();
							}
						},
					};
					resizer(obj);
					worker.postMessage({
						resize: {
							width: obj.width,
							height: obj.height,
						},
					});
					return;
				}
				size.width = size.height = null;
			}
			function done() {
				animationObj = null;
				if (allowResize) {
					hasResizeEventRegistered = false;
					global.removeEventListener("resize", onResize);
				}
				if (isLibCanvas && canvas) {
					if (document.body.contains(canvas)) {
						document.body.removeChild(canvas);
					}
					canvas = null;
					initialized = false;
				}
			}
			if (allowResize && !hasResizeEventRegistered) {
				hasResizeEventRegistered = true;
				global.addEventListener("resize", onResize, false);
			}
			if (worker) {
				return worker.fire(options, size, done);
			}
			return fireLocal(options, size, done);
		}
		fire.reset = function () {
			if (worker) {
				worker.reset();
			}
			if (animationObj) {
				animationObj.reset();
			}
		};
		return fire;
	}
	var defaultFire;
	function getDefaultFire() {
		if (!defaultFire) {
			defaultFire = confettiCannon(null, { useWorker: true, resize: true });
		}
		return defaultFire;
	}
	function transformPath2D(pathString, pathMatrix, x, y, scaleX, scaleY, rotation) {
		var path2d = new Path2D(pathString);
		var t1 = new Path2D();
		t1.addPath(path2d, new DOMMatrix(pathMatrix));
		var t2 = new Path2D();
		t2.addPath(
			t1,
			new DOMMatrix([
				Math.cos(rotation) * scaleX,
				Math.sin(rotation) * scaleX,
				-Math.sin(rotation) * scaleY,
				Math.cos(rotation) * scaleY,
				x,
				y,
			]),
		);
		return t2;
	}
	function shapeFromPath(pathData) {
		if (!canUsePaths) {
			throw new Error("path confetti are not supported in this browser");
		}
		var path, matrix;
		if (typeof pathData === "string") {
			path = pathData;
		} else {
			path = pathData.path;
			matrix = pathData.matrix;
		}
		var path2d = new Path2D(path);
		var tempCanvas = document.createElement("canvas");
		var tempCtx = tempCanvas.getContext("2d");
		if (!matrix) {
			var maxSize = 1e3;
			var minX = maxSize;
			var minY = maxSize;
			var maxX = 0;
			var maxY = 0;
			var width, height;
			for (var x = 0; x < maxSize; x += 2) {
				for (var y = 0; y < maxSize; y += 2) {
					if (tempCtx.isPointInPath(path2d, x, y, "nonzero")) {
						minX = Math.min(minX, x);
						minY = Math.min(minY, y);
						maxX = Math.max(maxX, x);
						maxY = Math.max(maxY, y);
					}
				}
			}
			width = maxX - minX;
			height = maxY - minY;
			var maxDesiredSize = 10;
			var scale = Math.min(maxDesiredSize / width, maxDesiredSize / height);
			matrix = [
				scale,
				0,
				0,
				scale,
				-Math.round(width / 2 + minX) * scale,
				-Math.round(height / 2 + minY) * scale,
			];
		}
		return {
			type: "path",
			path,
			matrix,
		};
	}
	function shapeFromText(textData) {
		var text,
			scalar = 1,
			color = "#000000",
			fontFamily =
				'"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';
		if (typeof textData === "string") {
			text = textData;
		} else {
			text = textData.text;
			scalar = "scalar" in textData ? textData.scalar : scalar;
			fontFamily = "fontFamily" in textData ? textData.fontFamily : fontFamily;
			color = "color" in textData ? textData.color : color;
		}
		var fontSize = 10 * scalar;
		var font = "" + fontSize + "px " + fontFamily;
		var canvas = new OffscreenCanvas(fontSize, fontSize);
		var ctx = canvas.getContext("2d");
		ctx.font = font;
		var size = ctx.measureText(text);
		var width = Math.ceil(size.actualBoundingBoxRight + size.actualBoundingBoxLeft);
		var height = Math.ceil(size.actualBoundingBoxAscent + size.actualBoundingBoxDescent);
		var padding = 2;
		var x = size.actualBoundingBoxLeft + padding;
		var y = size.actualBoundingBoxAscent + padding;
		width += padding + padding;
		height += padding + padding;
		canvas = new OffscreenCanvas(width, height);
		ctx = canvas.getContext("2d");
		ctx.font = font;
		ctx.fillStyle = color;
		ctx.fillText(text, x, y);
		var scale = 1 / scalar;
		return {
			type: "bitmap",
			// TODO these probably need to be transfered for workers
			bitmap: canvas.transferToImageBitmap(),
			matrix: [scale, 0, 0, scale, (-width * scale) / 2, (-height * scale) / 2],
		};
	}
	module2.exports = function () {
		return getDefaultFire().apply(this, arguments);
	};
	module2.exports.reset = function () {
		getDefaultFire().reset();
	};
	module2.exports.create = confettiCannon;
	module2.exports.shapeFromPath = shapeFromPath;
	module2.exports.shapeFromText = shapeFromText;
});
/** @line 7 */
(function P(g, w, A, I) {
	var L = !!(
			g.Worker &&
			g.Blob &&
			g.Promise &&
			g.OffscreenCanvas &&
			g.OffscreenCanvasRenderingContext2D &&
			g.HTMLCanvasElement &&
			g.HTMLCanvasElement.prototype.transferControlToOffscreen &&
			g.URL &&
			g.URL.createObjectURL
		),
		N = typeof Path2D == "function" && typeof DOMMatrix == "function",
		_ = (function () {
			if (!g.OffscreenCanvas) return !1;
			try {
				var e = new OffscreenCanvas(1, 1),
					r = e.getContext("2d");
				r.fillRect(0, 0, 1, 1);
				var a = e.transferToImageBitmap();
				r.createPattern(a, "no-repeat");
			} catch {
				return !1;
			}
			return !0;
		})();
	function W() {}
	function x(e) {
		var r = w.exports.Promise,
			a = r !== void 0 ? r : g.Promise;
		return typeof a == "function" ? new a(e) : (e(W, W), null);
	}
	var F = (function (e, r) {
			return {
				transform: function (a) {
					if (e) return a;
					if (r.has(a)) return r.get(a);
					var t = new OffscreenCanvas(a.width, a.height),
						o = t.getContext("2d");
					return (o.drawImage(a, 0, 0), r.set(a, t), t);
				},
				clear: function () {
					r.clear();
				},
			};
		})(_, new Map()),
		E = (function () {
			var e = Math.floor(16.666666666666668),
				r,
				a,
				t = {},
				o = 0;
			return (
				typeof requestAnimationFrame == "function" && typeof cancelAnimationFrame == "function"
					? ((r = function (i) {
							var l = Math.random();
							return (
								(t[l] = requestAnimationFrame(function n(s) {
									o === s || o + e - 1 < s
										? ((o = s), delete t[l], i())
										: (t[l] = requestAnimationFrame(n));
								})),
								l
							);
						}),
						(a = function (i) {
							t[i] && cancelAnimationFrame(t[i]);
						}))
					: ((r = function (i) {
							return setTimeout(i, e);
						}),
						(a = function (i) {
							return clearTimeout(i);
						})),
				{ frame: r, cancel: a }
			);
		})(),
		q = (function () {
			var e,
				r,
				a = {};
			function t(o) {
				function i(l, n) {
					o.postMessage({ options: l || {}, callback: n });
				}
				((o.init = function (n) {
					var s = n.transferControlToOffscreen();
					o.postMessage({ canvas: s }, [s]);
				}),
					(o.fire = function (n, s, h) {
						if (r) return (i(n, null), r);
						var d = Math.random().toString(36).slice(2);
						return (
							(r = x(function (u) {
								function f(m) {
									m.data.callback === d &&
										(delete a[d],
										o.removeEventListener("message", f),
										(r = null),
										F.clear(),
										h(),
										u());
								}
								(o.addEventListener("message", f),
									i(n, d),
									(a[d] = f.bind(null, { data: { callback: d } })));
							})),
							r
						);
					}),
					(o.reset = function () {
						o.postMessage({ reset: !0 });
						for (var n in a) (a[n](), delete a[n]);
					}));
			}
			return function () {
				if (e) return e;
				if (!A && L) {
					var o = [
						"var CONFETTI, SIZE = {}, module = {};",
						"(" + P.toString() + ")(this, module, true, SIZE);",
						"onmessage = function(msg) {",
						"  if (msg.data.options) {",
						"    CONFETTI(msg.data.options).then(function () {",
						"      if (msg.data.callback) {",
						"        postMessage({ callback: msg.data.callback });",
						"      }",
						"    });",
						"  } else if (msg.data.reset) {",
						"    CONFETTI && CONFETTI.reset();",
						"  } else if (msg.data.resize) {",
						"    SIZE.width = msg.data.resize.width;",
						"    SIZE.height = msg.data.resize.height;",
						"  } else if (msg.data.canvas) {",
						"    SIZE.width = msg.data.canvas.width;",
						"    SIZE.height = msg.data.canvas.height;",
						"    CONFETTI = module.exports.create(msg.data.canvas);",
						"  }",
						"}",
					].join(`
`);
					try {
						e = new Worker(URL.createObjectURL(new Blob([o])));
					} catch (i) {
						return (
							typeof console < "u" &&
								typeof console.warn == "function" &&
								console.warn("\u{1F38A} Could not load worker", i),
							null
						);
					}
					t(e);
				}
				return e;
			};
		})(),
		H = {
			particleCount: 50,
			angle: 90,
			spread: 45,
			startVelocity: 45,
			decay: 0.9,
			gravity: 1,
			drift: 0,
			ticks: 200,
			x: 0.5,
			y: 0.5,
			shapes: ["square", "circle"],
			zIndex: 100,
			colors: ["#26ccff", "#a25afd", "#ff5e7e", "#88ff5a", "#fcff42", "#ffa62d", "#ff36ff"],
			disableForReducedMotion: !1,
			scalar: 1,
		};
	function G(e, r) {
		return r ? r(e) : e;
	}
	function J(e) {
		return e != null;
	}
	function v(e, r, a) {
		return G(e && J(e[r]) ? e[r] : H[r], a);
	}
	function K(e) {
		return e < 0 ? 0 : Math.floor(e);
	}
	function Q(e, r) {
		return Math.floor(Math.random() * (r - e)) + e;
	}
	function S(e) {
		return parseInt(e, 16);
	}
	function $(e) {
		return e.map(X);
	}
	function X(e) {
		var r = String(e).replace(/[^0-9a-f]/gi, "");
		return (
			r.length < 6 && (r = r[0] + r[0] + r[1] + r[1] + r[2] + r[2]),
			{ r: S(r.substring(0, 2)), g: S(r.substring(2, 4)), b: S(r.substring(4, 6)) }
		);
	}
	function Y(e) {
		var r = v(e, "origin", Object);
		return ((r.x = v(r, "x", Number)), (r.y = v(r, "y", Number)), r);
	}
	function rr(e) {
		((e.width = document.documentElement.clientWidth),
			(e.height = document.documentElement.clientHeight));
	}
	function er(e) {
		var r = e.getBoundingClientRect();
		((e.width = r.width), (e.height = r.height));
	}
	function ar(e) {
		var r = document.createElement("canvas");
		return (
			(r.style.position = "fixed"),
			(r.style.top = "0px"),
			(r.style.left = "0px"),
			(r.style.pointerEvents = "none"),
			(r.style.zIndex = e),
			r
		);
	}
	function nr(e, r, a, t, o, i, l, n, s) {
		(e.save(), e.translate(r, a), e.rotate(i), e.scale(t, o), e.arc(0, 0, 1, l, n, s), e.restore());
	}
	function tr(e) {
		var r = e.angle * (Math.PI / 180),
			a = e.spread * (Math.PI / 180);
		return {
			x: e.x,
			y: e.y,
			wobble: Math.random() * 10,
			wobbleSpeed: Math.min(0.11, Math.random() * 0.1 + 0.05),
			velocity: e.startVelocity * 0.5 + Math.random() * e.startVelocity,
			angle2D: -r + (0.5 * a - Math.random() * a),
			tiltAngle: (Math.random() * (0.75 - 0.25) + 0.25) * Math.PI,
			color: e.color,
			shape: e.shape,
			tick: 0,
			totalTicks: e.ticks,
			decay: e.decay,
			drift: e.drift,
			random: Math.random() + 2,
			tiltSin: 0,
			tiltCos: 0,
			wobbleX: 0,
			wobbleY: 0,
			gravity: e.gravity * 3,
			ovalScalar: 0.6,
			scalar: e.scalar,
			flat: e.flat,
		};
	}
	function or(e, r) {
		((r.x += Math.cos(r.angle2D) * r.velocity + r.drift),
			(r.y += Math.sin(r.angle2D) * r.velocity + r.gravity),
			(r.velocity *= r.decay),
			r.flat
				? ((r.wobble = 0),
					(r.wobbleX = r.x + 10 * r.scalar),
					(r.wobbleY = r.y + 10 * r.scalar),
					(r.tiltSin = 0),
					(r.tiltCos = 0),
					(r.random = 1))
				: ((r.wobble += r.wobbleSpeed),
					(r.wobbleX = r.x + 10 * r.scalar * Math.cos(r.wobble)),
					(r.wobbleY = r.y + 10 * r.scalar * Math.sin(r.wobble)),
					(r.tiltAngle += 0.1),
					(r.tiltSin = Math.sin(r.tiltAngle)),
					(r.tiltCos = Math.cos(r.tiltAngle)),
					(r.random = Math.random() + 2)));
		var a = r.tick++ / r.totalTicks,
			t = r.x + r.random * r.tiltCos,
			o = r.y + r.random * r.tiltSin,
			i = r.wobbleX + r.random * r.tiltCos,
			l = r.wobbleY + r.random * r.tiltSin;
		if (
			((e.fillStyle =
				"rgba(" + r.color.r + ", " + r.color.g + ", " + r.color.b + ", " + (1 - a) + ")"),
			e.beginPath(),
			N &&
				r.shape.type === "path" &&
				typeof r.shape.path == "string" &&
				Array.isArray(r.shape.matrix))
		)
			e.fill(
				lr(
					r.shape.path,
					r.shape.matrix,
					r.x,
					r.y,
					Math.abs(i - t) * 0.1,
					Math.abs(l - o) * 0.1,
					(Math.PI / 10) * r.wobble,
				),
			);
		else if (r.shape.type === "bitmap") {
			var n = (Math.PI / 10) * r.wobble,
				s = Math.abs(i - t) * 0.1,
				h = Math.abs(l - o) * 0.1,
				d = r.shape.bitmap.width * r.scalar,
				u = r.shape.bitmap.height * r.scalar,
				f = new DOMMatrix([
					Math.cos(n) * s,
					Math.sin(n) * s,
					-Math.sin(n) * h,
					Math.cos(n) * h,
					r.x,
					r.y,
				]);
			f.multiplySelf(new DOMMatrix(r.shape.matrix));
			var m = e.createPattern(F.transform(r.shape.bitmap), "no-repeat");
			(m.setTransform(f),
				(e.globalAlpha = 1 - a),
				(e.fillStyle = m),
				e.fillRect(r.x - d / 2, r.y - u / 2, d, u),
				(e.globalAlpha = 1));
		} else if (r.shape === "circle")
			e.ellipse
				? e.ellipse(
						r.x,
						r.y,
						Math.abs(i - t) * r.ovalScalar,
						Math.abs(l - o) * r.ovalScalar,
						(Math.PI / 10) * r.wobble,
						0,
						2 * Math.PI,
					)
				: nr(
						e,
						r.x,
						r.y,
						Math.abs(i - t) * r.ovalScalar,
						Math.abs(l - o) * r.ovalScalar,
						(Math.PI / 10) * r.wobble,
						0,
						2 * Math.PI,
					);
		else if (r.shape === "star")
			for (
				var c = (Math.PI / 2) * 3,
					M = 4 * r.scalar,
					p = 8 * r.scalar,
					y = r.x,
					C = r.y,
					T = 5,
					b = Math.PI / T;
				T--;
			)
				((y = r.x + Math.cos(c) * p),
					(C = r.y + Math.sin(c) * p),
					e.lineTo(y, C),
					(c += b),
					(y = r.x + Math.cos(c) * M),
					(C = r.y + Math.sin(c) * M),
					e.lineTo(y, C),
					(c += b));
		else
			(e.moveTo(Math.floor(r.x), Math.floor(r.y)),
				e.lineTo(Math.floor(r.wobbleX), Math.floor(o)),
				e.lineTo(Math.floor(i), Math.floor(l)),
				e.lineTo(Math.floor(t), Math.floor(r.wobbleY)));
		return (e.closePath(), e.fill(), r.tick < r.totalTicks);
	}
	function ir(e, r, a, t, o) {
		var i = r.slice(),
			l = e.getContext("2d"),
			n,
			s,
			h = x(function (d) {
				function u() {
					((n = s = null), l.clearRect(0, 0, t.width, t.height), F.clear(), o(), d());
				}
				function f() {
					(A &&
						!(t.width === I.width && t.height === I.height) &&
						((t.width = e.width = I.width), (t.height = e.height = I.height)),
						!t.width && !t.height && (a(e), (t.width = e.width), (t.height = e.height)),
						l.clearRect(0, 0, t.width, t.height),
						(i = i.filter(function (m) {
							return or(l, m);
						})),
						i.length ? (n = E.frame(f)) : u());
				}
				((n = E.frame(f)), (s = u));
			});
		return {
			addFettis: function (d) {
				return ((i = i.concat(d)), h);
			},
			canvas: e,
			promise: h,
			reset: function () {
				(n && E.cancel(n), s && s());
			},
		};
	}
	function j(e, r) {
		var a = !e,
			t = !!v(r || {}, "resize"),
			o = !1,
			i = v(r, "disableForReducedMotion", Boolean),
			l = L && !!v(r || {}, "useWorker"),
			n = l ? q() : null,
			s = a ? rr : er,
			h = e && n ? !!e.__confetti_initialized : !1,
			d = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion)").matches,
			u;
		function f(c, M, p) {
			for (
				var y = v(c, "particleCount", K),
					C = v(c, "angle", Number),
					T = v(c, "spread", Number),
					b = v(c, "startVelocity", Number),
					hr = v(c, "decay", Number),
					ur = v(c, "gravity", Number),
					dr = v(c, "drift", Number),
					U = v(c, "colors", $),
					fr = v(c, "ticks", Number),
					z = v(c, "shapes"),
					vr = v(c, "scalar"),
					mr = !!v(c, "flat"),
					V = Y(c),
					Z = y,
					R = [],
					gr = e.width * V.x,
					Mr = e.height * V.y;
				Z--;
			)
				R.push(
					tr({
						x: gr,
						y: Mr,
						angle: C,
						spread: T,
						startVelocity: b,
						color: U[Z % U.length],
						shape: z[Q(0, z.length)],
						ticks: fr,
						decay: hr,
						gravity: ur,
						drift: dr,
						scalar: vr,
						flat: mr,
					}),
				);
			return u ? u.addFettis(R) : ((u = ir(e, R, s, M, p)), u.promise);
		}
		function m(c) {
			var M = i || v(c, "disableForReducedMotion", Boolean),
				p = v(c, "zIndex", Number);
			if (M && d)
				return x(function (b) {
					b();
				});
			(a && u ? (e = u.canvas) : a && !e && ((e = ar(p)), document.body.appendChild(e)),
				t && !h && s(e));
			var y = { width: e.width, height: e.height };
			(n && !h && n.init(e), (h = !0), n && (e.__confetti_initialized = !0));
			function C() {
				if (n) {
					var b = {
						getBoundingClientRect: function () {
							if (!a) return e.getBoundingClientRect();
						},
					};
					(s(b), n.postMessage({ resize: { width: b.width, height: b.height } }));
					return;
				}
				y.width = y.height = null;
			}
			function T() {
				((u = null),
					t && ((o = !1), g.removeEventListener("resize", C)),
					a &&
						e &&
						(document.body.contains(e) && document.body.removeChild(e), (e = null), (h = !1)));
			}
			return (
				t && !o && ((o = !0), g.addEventListener("resize", C, !1)), n ? n.fire(c, y, T) : f(c, y, T)
			);
		}
		return (
			(m.reset = function () {
				(n && n.reset(), u && u.reset());
			}),
			m
		);
	}
	var O;
	function D() {
		return (O || (O = j(null, { useWorker: !0, resize: !0 })), O);
	}
	function lr(e, r, a, t, o, i, l) {
		var n = new Path2D(e),
			s = new Path2D();
		s.addPath(n, new DOMMatrix(r));
		var h = new Path2D();
		return (
			h.addPath(
				s,
				new DOMMatrix([Math.cos(l) * o, Math.sin(l) * o, -Math.sin(l) * i, Math.cos(l) * i, a, t]),
			),
			h
		);
	}
	function sr(e) {
		if (!N) throw new Error("path confetti are not supported in this browser");
		var r, a;
		typeof e == "string" ? (r = e) : ((r = e.path), (a = e.matrix));
		var t = new Path2D(r),
			o = document.createElement("canvas"),
			i = o.getContext("2d");
		if (!a) {
			for (var l = 1e3, n = l, s = l, h = 0, d = 0, u, f, m = 0; m < l; m += 2)
				for (var c = 0; c < l; c += 2)
					i.isPointInPath(t, m, c, "nonzero") &&
						((n = Math.min(n, m)),
						(s = Math.min(s, c)),
						(h = Math.max(h, m)),
						(d = Math.max(d, c)));
			((u = h - n), (f = d - s));
			var M = 10,
				p = Math.min(M / u, M / f);
			a = [p, 0, 0, p, -Math.round(u / 2 + n) * p, -Math.round(f / 2 + s) * p];
		}
		return { type: "path", path: r, matrix: a };
	}
	function cr(e) {
		var r,
			a = 1,
			t = "#000000",
			o =
				'"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';
		typeof e == "string"
			? (r = e)
			: ((r = e.text),
				(a = "scalar" in e ? e.scalar : a),
				(o = "fontFamily" in e ? e.fontFamily : o),
				(t = "color" in e ? e.color : t));
		var i = 10 * a,
			l = "" + i + "px " + o,
			n = new OffscreenCanvas(i, i),
			s = n.getContext("2d");
		s.font = l;
		var h = s.measureText(r),
			d = Math.ceil(h.actualBoundingBoxRight + h.actualBoundingBoxLeft),
			u = Math.ceil(h.actualBoundingBoxAscent + h.actualBoundingBoxDescent),
			f = 2,
			m = h.actualBoundingBoxLeft + f,
			c = h.actualBoundingBoxAscent + f;
		((d += f + f),
			(u += f + f),
			(n = new OffscreenCanvas(d, u)),
			(s = n.getContext("2d")),
			(s.font = l),
			(s.fillStyle = t),
			s.fillText(r, m, c));
		var M = 1 / a;
		return {
			type: "bitmap",
			bitmap: n.transferToImageBitmap(),
			matrix: [M, 0, 0, M, (-d * M) / 2, (-u * M) / 2],
		};
	}
	((w.exports = function () {
		return D().apply(this, arguments);
	}),
		(w.exports.reset = function () {
			D().reset();
		}),
		(w.exports.create = j),
		(w.exports.shapeFromPath = sr),
		(w.exports.shapeFromText = cr));
});
/** @line 7 */
(function () {
	if (!e.OffscreenCanvas) return !1;
	try {
		var t = new OffscreenCanvas(1, 1),
			a = t.getContext("2d");
		a.fillRect(0, 0, 1, 1);
		var n = t.transferToImageBitmap();
		a.createPattern(n, "no-repeat");
	} catch (t) {
		return !1;
	}
	return !0;
});
/** @line 7 */
(function (e, a, i) {
	for (
		var l,
			s,
			c,
			h,
			u,
			d,
			m,
			g = T(e, "particleCount", I),
			p = T(e, "angle", Number),
			M = T(e, "spread", Number),
			x = T(e, "startVelocity", Number),
			C = T(e, "decay", Number),
			P = T(e, "gravity", Number),
			S = T(e, "drift", Number),
			O = T(e, "colors", E),
			B = T(e, "ticks", Number),
			k = T(e, "shapes"),
			F = T(e, "scalar"),
			A = !!T(e, "flat"),
			R = (((l = T(e, "origin", Object)).x = T(l, "x", Number)), (l.y = T(l, "y", Number)), l),
			N = g,
			z = [],
			D = t.width * R.x,
			L = t.height * R.y;
		N--;
	)
		z.push(
			(function (t) {
				var e = t.angle * (Math.PI / 180),
					a = t.spread * (Math.PI / 180);
				return {
					x: t.x,
					y: t.y,
					wobble: 10 * Math.random(),
					wobbleSpeed: Math.min(0.11, 0.1 * Math.random() + 0.05),
					velocity: 0.5 * t.startVelocity + Math.random() * t.startVelocity,
					angle2D: -e + (0.5 * a - Math.random() * a),
					tiltAngle: (0.5 * Math.random() + 0.25) * Math.PI,
					color: t.color,
					shape: t.shape,
					tick: 0,
					totalTicks: t.ticks,
					decay: t.decay,
					drift: t.drift,
					random: Math.random() + 2,
					tiltSin: 0,
					tiltCos: 0,
					wobbleX: 0,
					wobbleY: 0,
					gravity: 3 * t.gravity,
					ovalScalar: 0.6,
					scalar: t.scalar,
					flat: t.flat,
				};
			})({
				x: D,
				y: L,
				angle: p,
				spread: M,
				startVelocity: x,
				color: O[N % O.length],
				shape: k[Math.floor(Math.random() * (k.length - 0)) + 0],
				ticks: B,
				decay: C,
				gravity: P,
				drift: S,
				scalar: F,
				flat: A,
			}),
		);
	return o
		? o.addFettis(z)
		: ((s = t),
			(u = z.slice()),
			(d = s.getContext("2d")),
			(m = v(function (t) {
				function e() {
					((c = h = null), d.clearRect(0, 0, a.width, a.height), y.clear(), i(), t());
				}
				((c = w.frame(function t() {
					(n &&
						(a.width !== r.width || a.height !== r.height) &&
						((a.width = s.width = r.width), (a.height = s.height = r.height)),
						a.width || a.height || (f(s), (a.width = s.width), (a.height = s.height)),
						d.clearRect(0, 0, a.width, a.height),
						(u = u.filter(function (t) {
							return (function (t, e) {
								((e.x += Math.cos(e.angle2D) * e.velocity + e.drift),
									(e.y += Math.sin(e.angle2D) * e.velocity + e.gravity),
									(e.velocity *= e.decay),
									e.flat
										? ((e.wobble = 0),
											(e.wobbleX = e.x + 10 * e.scalar),
											(e.wobbleY = e.y + 10 * e.scalar),
											(e.tiltSin = 0),
											(e.tiltCos = 0),
											(e.random = 1))
										: ((e.wobble += e.wobbleSpeed),
											(e.wobbleX = e.x + 10 * e.scalar * Math.cos(e.wobble)),
											(e.wobbleY = e.y + 10 * e.scalar * Math.sin(e.wobble)),
											(e.tiltAngle += 0.1),
											(e.tiltSin = Math.sin(e.tiltAngle)),
											(e.tiltCos = Math.cos(e.tiltAngle)),
											(e.random = Math.random() + 2)));
								var a,
									n,
									r,
									o,
									i,
									l,
									s,
									c,
									h,
									f,
									u,
									d,
									m,
									g,
									p,
									M,
									v = e.tick++ / e.totalTicks,
									w = e.x + e.random * e.tiltCos,
									x = e.y + e.random * e.tiltSin,
									C = e.wobbleX + e.random * e.tiltCos,
									T = e.wobbleY + e.random * e.tiltSin;
								if (
									((t.fillStyle =
										"rgba(" +
										e.color.r +
										", " +
										e.color.g +
										", " +
										e.color.b +
										", " +
										(1 - v) +
										")"),
									t.beginPath(),
									b &&
										"path" === e.shape.type &&
										"string" == typeof e.shape.path &&
										Array.isArray(e.shape.matrix))
								) {
									t.fill(
										((a = e.shape.path),
										(n = e.shape.matrix),
										(r = e.x),
										(o = e.y),
										(i = 0.1 * Math.abs(C - w)),
										(l = 0.1 * Math.abs(T - x)),
										(s = (Math.PI / 10) * e.wobble),
										(c = new Path2D(a)),
										(h = new Path2D()).addPath(c, new DOMMatrix(n)),
										(f = new Path2D()).addPath(
											h,
											new DOMMatrix([
												Math.cos(s) * i,
												Math.sin(s) * i,
												-Math.sin(s) * l,
												Math.cos(s) * l,
												r,
												o,
											]),
										),
										f),
									);
								} else if ("bitmap" === e.shape.type) {
									var I = (Math.PI / 10) * e.wobble,
										P = 0.1 * Math.abs(C - w),
										E = 0.1 * Math.abs(T - x),
										S = e.shape.bitmap.width * e.scalar,
										O = e.shape.bitmap.height * e.scalar,
										B = new DOMMatrix([
											Math.cos(I) * P,
											Math.sin(I) * P,
											-Math.sin(I) * E,
											Math.cos(I) * E,
											e.x,
											e.y,
										]);
									B.multiplySelf(new DOMMatrix(e.shape.matrix));
									var k = t.createPattern(y.transform(e.shape.bitmap), "no-repeat");
									(k.setTransform(B),
										(t.globalAlpha = 1 - v),
										(t.fillStyle = k),
										t.fillRect(e.x - S / 2, e.y - O / 2, S, O),
										(t.globalAlpha = 1));
								} else if ("circle" === e.shape)
									t.ellipse
										? t.ellipse(
												e.x,
												e.y,
												Math.abs(C - w) * e.ovalScalar,
												Math.abs(T - x) * e.ovalScalar,
												(Math.PI / 10) * e.wobble,
												0,
												2 * Math.PI,
											)
										: ((u = e.x),
											(d = e.y),
											(m = Math.abs(C - w) * e.ovalScalar),
											(g = Math.abs(T - x) * e.ovalScalar),
											(p = (Math.PI / 10) * e.wobble),
											(M = 2 * Math.PI),
											t.save(),
											t.translate(u, d),
											t.rotate(p),
											t.scale(m, g),
											t.arc(0, 0, 1, 0, M, void 0),
											t.restore());
								else if ("star" === e.shape)
									for (
										var F = (Math.PI / 2) * 3,
											A = 4 * e.scalar,
											R = 8 * e.scalar,
											N = e.x,
											z = e.y,
											D = 5,
											L = Math.PI / 5;
										D--;
									)
										((N = e.x + Math.cos(F) * R),
											(z = e.y + Math.sin(F) * R),
											t.lineTo(N, z),
											(F += L),
											(N = e.x + Math.cos(F) * A),
											(z = e.y + Math.sin(F) * A),
											t.lineTo(N, z),
											(F += L));
								else
									(t.moveTo(Math.floor(e.x), Math.floor(e.y)),
										t.lineTo(Math.floor(e.wobbleX), Math.floor(x)),
										t.lineTo(Math.floor(C), Math.floor(T)),
										t.lineTo(Math.floor(w), Math.floor(e.wobbleY)));
								return (t.closePath(), t.fill(), e.tick < e.totalTicks);
							})(d, t);
						})).length
							? (c = w.frame(t))
							: e());
				})),
					(h = e));
			})),
			(o = {
				addFettis: function (t) {
					return ((u = u.concat(t)), m);
				},
				canvas: s,
				promise: m,
				reset: function () {
					(c && w.cancel(c), h && h());
				},
			}).promise);
});
/** @line 7 */
(function (t) {
	var e = t.angle * (Math.PI / 180),
		a = t.spread * (Math.PI / 180);
	return {
		x: t.x,
		y: t.y,
		wobble: 10 * Math.random(),
		wobbleSpeed: Math.min(0.11, 0.1 * Math.random() + 0.05),
		velocity: 0.5 * t.startVelocity + Math.random() * t.startVelocity,
		angle2D: -e + (0.5 * a - Math.random() * a),
		tiltAngle: (0.5 * Math.random() + 0.25) * Math.PI,
		color: t.color,
		shape: t.shape,
		tick: 0,
		totalTicks: t.ticks,
		decay: t.decay,
		drift: t.drift,
		random: Math.random() + 2,
		tiltSin: 0,
		tiltCos: 0,
		wobbleX: 0,
		wobbleY: 0,
		gravity: 3 * t.gravity,
		ovalScalar: 0.6,
		scalar: t.scalar,
		flat: t.flat,
	};
});
/** @line 7 */
(function (t, e) {
	((e.x += Math.cos(e.angle2D) * e.velocity + e.drift),
		(e.y += Math.sin(e.angle2D) * e.velocity + e.gravity),
		(e.velocity *= e.decay),
		e.flat
			? ((e.wobble = 0),
				(e.wobbleX = e.x + 10 * e.scalar),
				(e.wobbleY = e.y + 10 * e.scalar),
				(e.tiltSin = 0),
				(e.tiltCos = 0),
				(e.random = 1))
			: ((e.wobble += e.wobbleSpeed),
				(e.wobbleX = e.x + 10 * e.scalar * Math.cos(e.wobble)),
				(e.wobbleY = e.y + 10 * e.scalar * Math.sin(e.wobble)),
				(e.tiltAngle += 0.1),
				(e.tiltSin = Math.sin(e.tiltAngle)),
				(e.tiltCos = Math.cos(e.tiltAngle)),
				(e.random = Math.random() + 2)));
	var a,
		n,
		r,
		o,
		i,
		l,
		s,
		c,
		h,
		f,
		u,
		d,
		m,
		g,
		p,
		M,
		v = e.tick++ / e.totalTicks,
		w = e.x + e.random * e.tiltCos,
		x = e.y + e.random * e.tiltSin,
		C = e.wobbleX + e.random * e.tiltCos,
		T = e.wobbleY + e.random * e.tiltSin;
	if (
		((t.fillStyle =
			"rgba(" + e.color.r + ", " + e.color.g + ", " + e.color.b + ", " + (1 - v) + ")"),
		t.beginPath(),
		b &&
			"path" === e.shape.type &&
			"string" == typeof e.shape.path &&
			Array.isArray(e.shape.matrix))
	) {
		t.fill(
			((a = e.shape.path),
			(n = e.shape.matrix),
			(r = e.x),
			(o = e.y),
			(i = 0.1 * Math.abs(C - w)),
			(l = 0.1 * Math.abs(T - x)),
			(s = (Math.PI / 10) * e.wobble),
			(c = new Path2D(a)),
			(h = new Path2D()).addPath(c, new DOMMatrix(n)),
			(f = new Path2D()).addPath(
				h,
				new DOMMatrix([Math.cos(s) * i, Math.sin(s) * i, -Math.sin(s) * l, Math.cos(s) * l, r, o]),
			),
			f),
		);
	} else if ("bitmap" === e.shape.type) {
		var I = (Math.PI / 10) * e.wobble,
			P = 0.1 * Math.abs(C - w),
			E = 0.1 * Math.abs(T - x),
			S = e.shape.bitmap.width * e.scalar,
			O = e.shape.bitmap.height * e.scalar,
			B = new DOMMatrix([
				Math.cos(I) * P,
				Math.sin(I) * P,
				-Math.sin(I) * E,
				Math.cos(I) * E,
				e.x,
				e.y,
			]);
		B.multiplySelf(new DOMMatrix(e.shape.matrix));
		var k = t.createPattern(y.transform(e.shape.bitmap), "no-repeat");
		(k.setTransform(B),
			(t.globalAlpha = 1 - v),
			(t.fillStyle = k),
			t.fillRect(e.x - S / 2, e.y - O / 2, S, O),
			(t.globalAlpha = 1));
	} else if ("circle" === e.shape)
		t.ellipse
			? t.ellipse(
					e.x,
					e.y,
					Math.abs(C - w) * e.ovalScalar,
					Math.abs(T - x) * e.ovalScalar,
					(Math.PI / 10) * e.wobble,
					0,
					2 * Math.PI,
				)
			: ((u = e.x),
				(d = e.y),
				(m = Math.abs(C - w) * e.ovalScalar),
				(g = Math.abs(T - x) * e.ovalScalar),
				(p = (Math.PI / 10) * e.wobble),
				(M = 2 * Math.PI),
				t.save(),
				t.translate(u, d),
				t.rotate(p),
				t.scale(m, g),
				t.arc(0, 0, 1, 0, M, void 0),
				t.restore());
	else if ("star" === e.shape)
		for (
			var F = (Math.PI / 2) * 3,
				A = 4 * e.scalar,
				R = 8 * e.scalar,
				N = e.x,
				z = e.y,
				D = 5,
				L = Math.PI / 5;
			D--;
		)
			((N = e.x + Math.cos(F) * R),
				(z = e.y + Math.sin(F) * R),
				t.lineTo(N, z),
				(F += L),
				(N = e.x + Math.cos(F) * A),
				(z = e.y + Math.sin(F) * A),
				t.lineTo(N, z),
				(F += L));
	else
		(t.moveTo(Math.floor(e.x), Math.floor(e.y)),
			t.lineTo(Math.floor(e.wobbleX), Math.floor(x)),
			t.lineTo(Math.floor(C), Math.floor(T)),
			t.lineTo(Math.floor(w), Math.floor(e.wobbleY)));
	return (t.closePath(), t.fill(), e.tick < e.totalTicks);
});
/** @line 20 */
(function () {
	if (!global.OffscreenCanvas) {
		return false;
	}
	try {
		var canvas = new OffscreenCanvas(1, 1);
		var ctx = canvas.getContext("2d");
		ctx.fillRect(0, 0, 1, 1);
		var bitmap = canvas.transferToImageBitmap();
		ctx.createPattern(bitmap, "no-repeat");
	} catch (e) {
		return false;
	}
	return true;
});
/** @line 20 */
(function () {
	if (!g.OffscreenCanvas) return !1;
	try {
		var e = new OffscreenCanvas(1, 1),
			r = e.getContext("2d");
		r.fillRect(0, 0, 1, 1);
		var a = e.transferToImageBitmap();
		r.createPattern(a, "no-repeat");
	} catch {
		return !1;
	}
	return !0;
});
/** @line 43 */
(function promise(func) {
	var ModulePromise = module2.exports.Promise;
	var Prom = ModulePromise !== void 0 ? ModulePromise : global.Promise;
	if (typeof Prom === "function") {
		return new Prom(func);
	}
	func(noop, noop);
	return null;
});
/** @line 43 */
(function x(e) {
	var r = w.exports.Promise,
		a = r !== void 0 ? r : g.Promise;
	return typeof a == "function" ? new a(e) : (e(W, W), null);
});
/** @line 43 */
(function v(t) {
	var n = a.exports.Promise,
		r = void 0 !== n ? n : e.Promise;
	return "function" == typeof r ? new r(t) : (t(M, M), null);
});
/** @line 56 */
(function (skipTransform, map) {
	return {
		transform: function (bitmap) {
			if (skipTransform) {
				return bitmap;
			}
			if (map.has(bitmap)) {
				return map.get(bitmap);
			}
			var canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
			var ctx = canvas.getContext("2d");
			ctx.drawImage(bitmap, 0, 0);
			map.set(bitmap, canvas);
			return canvas;
		},
		clear: function () {
			map.clear();
		},
	};
});
/** @line 56 */
(function (e, r) {
	return {
		transform: function (a) {
			if (e) return a;
			if (r.has(a)) return r.get(a);
			var t = new OffscreenCanvas(a.width, a.height),
				o = t.getContext("2d");
			return (o.drawImage(a, 0, 0), r.set(a, t), t);
		},
		clear: function () {
			r.clear();
		},
	};
});
/** @line 63 */
(function (bitmap) {
	if (skipTransform) {
		return bitmap;
	}
	if (map.has(bitmap)) {
		return map.get(bitmap);
	}
	var canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
	var ctx = canvas.getContext("2d");
	ctx.drawImage(bitmap, 0, 0);
	map.set(bitmap, canvas);
	return canvas;
});
/** @line 63 */
(function (a) {
	if (e) return a;
	if (r.has(a)) return r.get(a);
	var t = new OffscreenCanvas(a.width, a.height),
		o = t.getContext("2d");
	return (o.drawImage(a, 0, 0), r.set(a, t), t);
});
/** @line 63 */
(function (t) {
	if (o) return t;
	if (i.has(t)) return i.get(t);
	var e = new OffscreenCanvas(t.width, t.height);
	return (e.getContext("2d").drawImage(t, 0, 0), i.set(t, e), e);
});
/** @line 86 */
(function () {
	var TIME = Math.floor(1e3 / 60);
	var frame, cancel;
	var frames = {};
	var lastFrameTime = 0;
	if (typeof requestAnimationFrame === "function" && typeof cancelAnimationFrame === "function") {
		frame = function (cb) {
			var id = Math.random();
			frames[id] = requestAnimationFrame(function onFrame(time) {
				if (lastFrameTime === time || lastFrameTime + TIME - 1 < time) {
					lastFrameTime = time;
					delete frames[id];
					cb();
				} else {
					frames[id] = requestAnimationFrame(onFrame);
				}
			});
			return id;
		};
		cancel = function (id) {
			if (frames[id]) {
				cancelAnimationFrame(frames[id]);
			}
		};
	} else {
		frame = function (cb) {
			return setTimeout(cb, TIME);
		};
		cancel = function (timer) {
			return clearTimeout(timer);
		};
	}
	return { frame, cancel };
});
/** @line 86 */
(function () {
	var e = Math.floor(16.666666666666668),
		r,
		a,
		t = {},
		o = 0;
	return (
		typeof requestAnimationFrame == "function" && typeof cancelAnimationFrame == "function"
			? ((r = function (i) {
					var l = Math.random();
					return (
						(t[l] = requestAnimationFrame(function n(s) {
							o === s || o + e - 1 < s
								? ((o = s), delete t[l], i())
								: (t[l] = requestAnimationFrame(n));
						})),
						l
					);
				}),
				(a = function (i) {
					t[i] && cancelAnimationFrame(t[i]);
				}))
			: ((r = function (i) {
					return setTimeout(i, e);
				}),
				(a = function (i) {
					return clearTimeout(i);
				})),
		{ frame: r, cancel: a }
	);
});
/** @line 93 */
(function (cb) {
	var id = Math.random();
	frames[id] = requestAnimationFrame(function onFrame(time) {
		if (lastFrameTime === time || lastFrameTime + TIME - 1 < time) {
			lastFrameTime = time;
			delete frames[id];
			cb();
		} else {
			frames[id] = requestAnimationFrame(onFrame);
		}
	});
	return id;
});
/** @line 93 */
(function (i) {
	var l = Math.random();
	return (
		(t[l] = requestAnimationFrame(function n(s) {
			o === s || o + e - 1 < s ? ((o = s), delete t[l], i()) : (t[l] = requestAnimationFrame(n));
		})),
		l
	);
});
/** @line 96 */
(function onFrame(time) {
	if (lastFrameTime === time || lastFrameTime + TIME - 1 < time) {
		lastFrameTime = time;
		delete frames[id];
		cb();
	} else {
		frames[id] = requestAnimationFrame(onFrame);
	}
});
/** @line 96 */
(function n(s) {
	o === s || o + e - 1 < s ? ((o = s), delete t[l], i()) : (t[l] = requestAnimationFrame(n));
});
/** @line 126 */
(function () {
	var worker;
	var prom;
	var resolves = {};
	function decorate(worker2) {
		function execute(options, callback) {
			worker2.postMessage({ options: options || {}, callback });
		}
		worker2.init = function initWorker(canvas) {
			var offscreen = canvas.transferControlToOffscreen();
			worker2.postMessage({ canvas: offscreen }, [offscreen]);
		};
		worker2.fire = function fireWorker(options, size, done) {
			if (prom) {
				execute(options, null);
				return prom;
			}
			var id = Math.random().toString(36).slice(2);
			prom = promise(function (resolve) {
				function workerDone(msg) {
					if (msg.data.callback !== id) {
						return;
					}
					delete resolves[id];
					worker2.removeEventListener("message", workerDone);
					prom = null;
					bitmapMapper.clear();
					done();
					resolve();
				}
				worker2.addEventListener("message", workerDone);
				execute(options, id);
				resolves[id] = workerDone.bind(null, { data: { callback: id } });
			});
			return prom;
		};
		worker2.reset = function resetWorker() {
			worker2.postMessage({ reset: true });
			for (var id in resolves) {
				resolves[id]();
				delete resolves[id];
			}
		};
	}
	return function () {
		if (worker) {
			return worker;
		}
		if (!isWorker && canUseWorker) {
			var code = [
				"var CONFETTI, SIZE = {}, module = {};",
				"(" + main.toString() + ")(this, module, true, SIZE);",
				"onmessage = function(msg) {",
				"  if (msg.data.options) {",
				"    CONFETTI(msg.data.options).then(function () {",
				"      if (msg.data.callback) {",
				"        postMessage({ callback: msg.data.callback });",
				"      }",
				"    });",
				"  } else if (msg.data.reset) {",
				"    CONFETTI && CONFETTI.reset();",
				"  } else if (msg.data.resize) {",
				"    SIZE.width = msg.data.resize.width;",
				"    SIZE.height = msg.data.resize.height;",
				"  } else if (msg.data.canvas) {",
				"    SIZE.width = msg.data.canvas.width;",
				"    SIZE.height = msg.data.canvas.height;",
				"    CONFETTI = module.exports.create(msg.data.canvas);",
				"  }",
				"}",
			].join("\n");
			try {
				worker = new Worker(URL.createObjectURL(new Blob([code])));
			} catch (e) {
				typeof console !== "undefined" && typeof console.warn === "function"
					? console.warn("\u{1F38A} Could not load worker", e)
					: null;
				return null;
			}
			decorate(worker);
		}
		return worker;
	};
});
/** @line 126 */
(function () {
	var e,
		r,
		a = {};
	function t(o) {
		function i(l, n) {
			o.postMessage({ options: l || {}, callback: n });
		}
		((o.init = function (n) {
			var s = n.transferControlToOffscreen();
			o.postMessage({ canvas: s }, [s]);
		}),
			(o.fire = function (n, s, h) {
				if (r) return (i(n, null), r);
				var d = Math.random().toString(36).slice(2);
				return (
					(r = x(function (u) {
						function f(m) {
							m.data.callback === d &&
								(delete a[d], o.removeEventListener("message", f), (r = null), F.clear(), h(), u());
						}
						(o.addEventListener("message", f),
							i(n, d),
							(a[d] = f.bind(null, { data: { callback: d } })));
					})),
					r
				);
			}),
			(o.reset = function () {
				o.postMessage({ reset: !0 });
				for (var n in a) (a[n](), delete a[n]);
			}));
	}
	return function () {
		if (e) return e;
		if (!A && L) {
			var o = [
				"var CONFETTI, SIZE = {}, module = {};",
				"(" + P.toString() + ")(this, module, true, SIZE);",
				"onmessage = function(msg) {",
				"  if (msg.data.options) {",
				"    CONFETTI(msg.data.options).then(function () {",
				"      if (msg.data.callback) {",
				"        postMessage({ callback: msg.data.callback });",
				"      }",
				"    });",
				"  } else if (msg.data.reset) {",
				"    CONFETTI && CONFETTI.reset();",
				"  } else if (msg.data.resize) {",
				"    SIZE.width = msg.data.resize.width;",
				"    SIZE.height = msg.data.resize.height;",
				"  } else if (msg.data.canvas) {",
				"    SIZE.width = msg.data.canvas.width;",
				"    SIZE.height = msg.data.canvas.height;",
				"    CONFETTI = module.exports.create(msg.data.canvas);",
				"  }",
				"}",
			].join(`
`);
			try {
				e = new Worker(URL.createObjectURL(new Blob([o])));
			} catch (i) {
				return (
					typeof console < "u" &&
						typeof console.warn == "function" &&
						console.warn("\u{1F38A} Could not load worker", i),
					null
				);
			}
			t(e);
		}
		return e;
	};
});
/** @line 131 */
(function decorate(worker2) {
	function execute(options, callback) {
		worker2.postMessage({ options: options || {}, callback });
	}
	worker2.init = function initWorker(canvas) {
		var offscreen = canvas.transferControlToOffscreen();
		worker2.postMessage({ canvas: offscreen }, [offscreen]);
	};
	worker2.fire = function fireWorker(options, size, done) {
		if (prom) {
			execute(options, null);
			return prom;
		}
		var id = Math.random().toString(36).slice(2);
		prom = promise(function (resolve) {
			function workerDone(msg) {
				if (msg.data.callback !== id) {
					return;
				}
				delete resolves[id];
				worker2.removeEventListener("message", workerDone);
				prom = null;
				bitmapMapper.clear();
				done();
				resolve();
			}
			worker2.addEventListener("message", workerDone);
			execute(options, id);
			resolves[id] = workerDone.bind(null, { data: { callback: id } });
		});
		return prom;
	};
	worker2.reset = function resetWorker() {
		worker2.postMessage({ reset: true });
		for (var id in resolves) {
			resolves[id]();
			delete resolves[id];
		}
	};
});
/** @line 131 */
(function t(o) {
	function i(l, n) {
		o.postMessage({ options: l || {}, callback: n });
	}
	((o.init = function (n) {
		var s = n.transferControlToOffscreen();
		o.postMessage({ canvas: s }, [s]);
	}),
		(o.fire = function (n, s, h) {
			if (r) return (i(n, null), r);
			var d = Math.random().toString(36).slice(2);
			return (
				(r = x(function (u) {
					function f(m) {
						m.data.callback === d &&
							(delete a[d], o.removeEventListener("message", f), (r = null), F.clear(), h(), u());
					}
					(o.addEventListener("message", f),
						i(n, d),
						(a[d] = f.bind(null, { data: { callback: d } })));
				})),
				r
			);
		}),
		(o.reset = function () {
			o.postMessage({ reset: !0 });
			for (var n in a) (a[n](), delete a[n]);
		}));
});
/** @line 140 */
(function fireWorker(options, size, done) {
	if (prom) {
		execute(options, null);
		return prom;
	}
	var id = Math.random().toString(36).slice(2);
	prom = promise(function (resolve) {
		function workerDone(msg) {
			if (msg.data.callback !== id) {
				return;
			}
			delete resolves[id];
			worker2.removeEventListener("message", workerDone);
			prom = null;
			bitmapMapper.clear();
			done();
			resolve();
		}
		worker2.addEventListener("message", workerDone);
		execute(options, id);
		resolves[id] = workerDone.bind(null, { data: { callback: id } });
	});
	return prom;
});
/** @line 140 */
(function (n, s, h) {
	if (r) return (i(n, null), r);
	var d = Math.random().toString(36).slice(2);
	return (
		(r = x(function (u) {
			function f(m) {
				m.data.callback === d &&
					(delete a[d], o.removeEventListener("message", f), (r = null), F.clear(), h(), u());
			}
			(o.addEventListener("message", f), i(n, d), (a[d] = f.bind(null, { data: { callback: d } })));
		})),
		r
	);
});
/** @line 140 */
(function (t, e, n) {
	if (d) return (r(t, null), d);
	var o = Math.random().toString(36).slice(2);
	return (d = v(function (e) {
		function i(t) {
			t.data.callback === o &&
				(delete m[o], a.removeEventListener("message", i), (d = null), y.clear(), n(), e());
		}
		(a.addEventListener("message", i), r(t, o), (m[o] = i.bind(null, { data: { callback: o } })));
	}));
});
/** @line 148 */
(function (resolve) {
	function workerDone(msg) {
		if (msg.data.callback !== id) {
			return;
		}
		delete resolves[id];
		worker2.removeEventListener("message", workerDone);
		prom = null;
		bitmapMapper.clear();
		done();
		resolve();
	}
	worker2.addEventListener("message", workerDone);
	execute(options, id);
	resolves[id] = workerDone.bind(null, { data: { callback: id } });
});
/** @line 148 */
(function (u) {
	function f(m) {
		m.data.callback === d &&
			(delete a[d], o.removeEventListener("message", f), (r = null), F.clear(), h(), u());
	}
	(o.addEventListener("message", f), i(n, d), (a[d] = f.bind(null, { data: { callback: d } })));
});
/** @line 149 */
(function workerDone(msg) {
	if (msg.data.callback !== id) {
		return;
	}
	delete resolves[id];
	worker2.removeEventListener("message", workerDone);
	prom = null;
	bitmapMapper.clear();
	done();
	resolve();
});
/** @line 149 */
(function f(m) {
	m.data.callback === d &&
		(delete a[d], o.removeEventListener("message", f), (r = null), F.clear(), h(), u());
});
/** @line 174 */
(function resetWorker() {
	worker2.postMessage({ reset: true });
	for (var id in resolves) {
		resolves[id]();
		delete resolves[id];
	}
});
/** @line 174 */
(function () {
	o.postMessage({ reset: !0 });
	for (var n in a) (a[n](), delete a[n]);
});
/** @line 174 */
(function () {
	for (var t in (a.postMessage({ reset: !0 }), m)) (m[t](), delete m[t]);
});
/** @line 184 */
(function () {
	if (worker) {
		return worker;
	}
	if (!isWorker && canUseWorker) {
		var code = [
			"var CONFETTI, SIZE = {}, module = {};",
			"(" + main.toString() + ")(this, module, true, SIZE);",
			"onmessage = function(msg) {",
			"  if (msg.data.options) {",
			"    CONFETTI(msg.data.options).then(function () {",
			"      if (msg.data.callback) {",
			"        postMessage({ callback: msg.data.callback });",
			"      }",
			"    });",
			"  } else if (msg.data.reset) {",
			"    CONFETTI && CONFETTI.reset();",
			"  } else if (msg.data.resize) {",
			"    SIZE.width = msg.data.resize.width;",
			"    SIZE.height = msg.data.resize.height;",
			"  } else if (msg.data.canvas) {",
			"    SIZE.width = msg.data.canvas.width;",
			"    SIZE.height = msg.data.canvas.height;",
			"    CONFETTI = module.exports.create(msg.data.canvas);",
			"  }",
			"}",
		].join("\n");
		try {
			worker = new Worker(URL.createObjectURL(new Blob([code])));
		} catch (e) {
			typeof console !== "undefined" && typeof console.warn === "function"
				? console.warn("\u{1F38A} Could not load worker", e)
				: null;
			return null;
		}
		decorate(worker);
	}
	return worker;
});
/** @line 184 */
(function () {
	if (e) return e;
	if (!A && L) {
		var o = [
			"var CONFETTI, SIZE = {}, module = {};",
			"(" + P.toString() + ")(this, module, true, SIZE);",
			"onmessage = function(msg) {",
			"  if (msg.data.options) {",
			"    CONFETTI(msg.data.options).then(function () {",
			"      if (msg.data.callback) {",
			"        postMessage({ callback: msg.data.callback });",
			"      }",
			"    });",
			"  } else if (msg.data.reset) {",
			"    CONFETTI && CONFETTI.reset();",
			"  } else if (msg.data.resize) {",
			"    SIZE.width = msg.data.resize.width;",
			"    SIZE.height = msg.data.resize.height;",
			"  } else if (msg.data.canvas) {",
			"    SIZE.width = msg.data.canvas.width;",
			"    SIZE.height = msg.data.canvas.height;",
			"    CONFETTI = module.exports.create(msg.data.canvas);",
			"  }",
			"}",
		].join(`
`);
		try {
			e = new Worker(URL.createObjectURL(new Blob([o])));
		} catch (i) {
			return (
				typeof console < "u" &&
					typeof console.warn == "function" &&
					console.warn("\u{1F38A} Could not load worker", i),
				null
			);
		}
		t(e);
	}
	return e;
});
/** @line 184 */
(function () {
	if (u) return u;
	if (!n && p) {
		var e = [
			"var CONFETTI, SIZE = {}, module = {};",
			"(" + t.toString() + ")(this, module, true, SIZE);",
			"onmessage = function(msg) {\n  if (msg.data.options) {\n    CONFETTI(msg.data.options).then(function () {\n      if (msg.data.callback) {\n        postMessage({ callback: msg.data.callback });\n      }\n    });\n  } else if (msg.data.reset) {\n    CONFETTI && CONFETTI.reset();\n  } else if (msg.data.resize) {\n    SIZE.width = msg.data.resize.width;\n    SIZE.height = msg.data.resize.height;\n  } else if (msg.data.canvas) {\n    SIZE.width = msg.data.canvas.width;\n    SIZE.height = msg.data.canvas.height;\n    CONFETTI = module.exports.create(msg.data.canvas);\n  }\n}",
		].join("\n");
		try {
			u = new Worker(URL.createObjectURL(new Blob([e])));
		} catch (t) {
			return (
				"u" > typeof console &&
					"function" == typeof console.warn &&
					console.warn("🎊 Could not load worker", t),
				null
			);
		}
		var a = u;
		function r(t, e) {
			a.postMessage({ options: t || {}, callback: e });
		}
		((a.init = function (t) {
			var e = t.transferControlToOffscreen();
			a.postMessage({ canvas: e }, [e]);
		}),
			(a.fire = function (t, e, n) {
				if (d) return (r(t, null), d);
				var o = Math.random().toString(36).slice(2);
				return (d = v(function (e) {
					function i(t) {
						t.data.callback === o &&
							(delete m[o], a.removeEventListener("message", i), (d = null), y.clear(), n(), e());
					}
					(a.addEventListener("message", i),
						r(t, o),
						(m[o] = i.bind(null, { data: { callback: o } })));
				}));
			}),
			(a.reset = function () {
				for (var t in (a.postMessage({ reset: !0 }), m)) (m[t](), delete m[t]);
			}));
	}
	return u;
});
/** @line 263 */
(function T(t, e, a) {
	var n;
	return ((n = t && null != t[e] ? t[e] : C[e]), a ? a(n) : n);
});
/** @line 287 */
(function hexToRgb(str) {
	var val = String(str).replace(/[^0-9a-f]/gi, "");
	if (val.length < 6) {
		val = val[0] + val[0] + val[1] + val[1] + val[2] + val[2];
	}
	return {
		r: toDecimal(val.substring(0, 2)),
		g: toDecimal(val.substring(2, 4)),
		b: toDecimal(val.substring(4, 6)),
	};
});
/** @line 287 */
(function X(e) {
	var r = String(e).replace(/[^0-9a-f]/gi, "");
	return (
		r.length < 6 && (r = r[0] + r[0] + r[1] + r[1] + r[2] + r[2]),
		{ r: S(r.substring(0, 2)), g: S(r.substring(2, 4)), b: S(r.substring(4, 6)) }
	);
});
/** @line 301 */
(function getOrigin(options) {
	var origin = prop(options, "origin", Object);
	origin.x = prop(origin, "x", Number);
	origin.y = prop(origin, "y", Number);
	return origin;
});
/** @line 301 */
(function Y(e) {
	var r = v(e, "origin", Object);
	return ((r.x = v(r, "x", Number)), (r.y = v(r, "y", Number)), r);
});
/** @line 320 */
(function getCanvas(zIndex) {
	var canvas = document.createElement("canvas");
	canvas.style.position = "fixed";
	canvas.style.top = "0px";
	canvas.style.left = "0px";
	canvas.style.pointerEvents = "none";
	canvas.style.zIndex = zIndex;
	return canvas;
});
/** @line 320 */
(function ar(e) {
	var r = document.createElement("canvas");
	return (
		(r.style.position = "fixed"),
		(r.style.top = "0px"),
		(r.style.left = "0px"),
		(r.style.pointerEvents = "none"),
		(r.style.zIndex = e),
		r
	);
});
/** @line 332 */
(function ellipse(context, x, y, radiusX, radiusY, rotation, startAngle, endAngle, antiClockwise) {
	context.save();
	context.translate(x, y);
	context.rotate(rotation);
	context.scale(radiusX, radiusY);
	context.arc(0, 0, 1, startAngle, endAngle, antiClockwise);
	context.restore();
});
/** @line 332 */
(function nr(e, r, a, t, o, i, l, n, s) {
	(e.save(), e.translate(r, a), e.rotate(i), e.scale(t, o), e.arc(0, 0, 1, l, n, s), e.restore());
});
/** @line 341 */
(function randomPhysics(opts) {
	var radAngle = opts.angle * (Math.PI / 180);
	var radSpread = opts.spread * (Math.PI / 180);
	return {
		x: opts.x,
		y: opts.y,
		wobble: Math.random() * 10,
		wobbleSpeed: Math.min(0.11, Math.random() * 0.1 + 0.05),
		velocity: opts.startVelocity * 0.5 + Math.random() * opts.startVelocity,
		angle2D: -radAngle + (0.5 * radSpread - Math.random() * radSpread),
		tiltAngle: (Math.random() * (0.75 - 0.25) + 0.25) * Math.PI,
		color: opts.color,
		shape: opts.shape,
		tick: 0,
		totalTicks: opts.ticks,
		decay: opts.decay,
		drift: opts.drift,
		random: Math.random() + 2,
		tiltSin: 0,
		tiltCos: 0,
		wobbleX: 0,
		wobbleY: 0,
		gravity: opts.gravity * 3,
		ovalScalar: 0.6,
		scalar: opts.scalar,
		flat: opts.flat,
	};
});
/** @line 341 */
(function tr(e) {
	var r = e.angle * (Math.PI / 180),
		a = e.spread * (Math.PI / 180);
	return {
		x: e.x,
		y: e.y,
		wobble: Math.random() * 10,
		wobbleSpeed: Math.min(0.11, Math.random() * 0.1 + 0.05),
		velocity: e.startVelocity * 0.5 + Math.random() * e.startVelocity,
		angle2D: -r + (0.5 * a - Math.random() * a),
		tiltAngle: (Math.random() * (0.75 - 0.25) + 0.25) * Math.PI,
		color: e.color,
		shape: e.shape,
		tick: 0,
		totalTicks: e.ticks,
		decay: e.decay,
		drift: e.drift,
		random: Math.random() + 2,
		tiltSin: 0,
		tiltCos: 0,
		wobbleX: 0,
		wobbleY: 0,
		gravity: e.gravity * 3,
		ovalScalar: 0.6,
		scalar: e.scalar,
		flat: e.flat,
	};
});
/** @line 371 */
(function updateFetti(context, fetti) {
	fetti.x += Math.cos(fetti.angle2D) * fetti.velocity + fetti.drift;
	fetti.y += Math.sin(fetti.angle2D) * fetti.velocity + fetti.gravity;
	fetti.velocity *= fetti.decay;
	if (fetti.flat) {
		fetti.wobble = 0;
		fetti.wobbleX = fetti.x + 10 * fetti.scalar;
		fetti.wobbleY = fetti.y + 10 * fetti.scalar;
		fetti.tiltSin = 0;
		fetti.tiltCos = 0;
		fetti.random = 1;
	} else {
		fetti.wobble += fetti.wobbleSpeed;
		fetti.wobbleX = fetti.x + 10 * fetti.scalar * Math.cos(fetti.wobble);
		fetti.wobbleY = fetti.y + 10 * fetti.scalar * Math.sin(fetti.wobble);
		fetti.tiltAngle += 0.1;
		fetti.tiltSin = Math.sin(fetti.tiltAngle);
		fetti.tiltCos = Math.cos(fetti.tiltAngle);
		fetti.random = Math.random() + 2;
	}
	var progress = fetti.tick++ / fetti.totalTicks;
	var x1 = fetti.x + fetti.random * fetti.tiltCos;
	var y1 = fetti.y + fetti.random * fetti.tiltSin;
	var x2 = fetti.wobbleX + fetti.random * fetti.tiltCos;
	var y2 = fetti.wobbleY + fetti.random * fetti.tiltSin;
	context.fillStyle =
		"rgba(" +
		fetti.color.r +
		", " +
		fetti.color.g +
		", " +
		fetti.color.b +
		", " +
		(1 - progress) +
		")";
	context.beginPath();
	if (
		canUsePaths &&
		fetti.shape.type === "path" &&
		typeof fetti.shape.path === "string" &&
		Array.isArray(fetti.shape.matrix)
	) {
		context.fill(
			transformPath2D(
				fetti.shape.path,
				fetti.shape.matrix,
				fetti.x,
				fetti.y,
				Math.abs(x2 - x1) * 0.1,
				Math.abs(y2 - y1) * 0.1,
				(Math.PI / 10) * fetti.wobble,
			),
		);
	} else if (fetti.shape.type === "bitmap") {
		var rotation = (Math.PI / 10) * fetti.wobble;
		var scaleX = Math.abs(x2 - x1) * 0.1;
		var scaleY = Math.abs(y2 - y1) * 0.1;
		var width = fetti.shape.bitmap.width * fetti.scalar;
		var height = fetti.shape.bitmap.height * fetti.scalar;
		var matrix = new DOMMatrix([
			Math.cos(rotation) * scaleX,
			Math.sin(rotation) * scaleX,
			-Math.sin(rotation) * scaleY,
			Math.cos(rotation) * scaleY,
			fetti.x,
			fetti.y,
		]);
		matrix.multiplySelf(new DOMMatrix(fetti.shape.matrix));
		var pattern = context.createPattern(bitmapMapper.transform(fetti.shape.bitmap), "no-repeat");
		pattern.setTransform(matrix);
		context.globalAlpha = 1 - progress;
		context.fillStyle = pattern;
		context.fillRect(fetti.x - width / 2, fetti.y - height / 2, width, height);
		context.globalAlpha = 1;
	} else if (fetti.shape === "circle") {
		context.ellipse
			? context.ellipse(
					fetti.x,
					fetti.y,
					Math.abs(x2 - x1) * fetti.ovalScalar,
					Math.abs(y2 - y1) * fetti.ovalScalar,
					(Math.PI / 10) * fetti.wobble,
					0,
					2 * Math.PI,
				)
			: ellipse(
					context,
					fetti.x,
					fetti.y,
					Math.abs(x2 - x1) * fetti.ovalScalar,
					Math.abs(y2 - y1) * fetti.ovalScalar,
					(Math.PI / 10) * fetti.wobble,
					0,
					2 * Math.PI,
				);
	} else if (fetti.shape === "star") {
		var rot = (Math.PI / 2) * 3;
		var innerRadius = 4 * fetti.scalar;
		var outerRadius = 8 * fetti.scalar;
		var x = fetti.x;
		var y = fetti.y;
		var spikes = 5;
		var step = Math.PI / spikes;
		while (spikes--) {
			x = fetti.x + Math.cos(rot) * outerRadius;
			y = fetti.y + Math.sin(rot) * outerRadius;
			context.lineTo(x, y);
			rot += step;
			x = fetti.x + Math.cos(rot) * innerRadius;
			y = fetti.y + Math.sin(rot) * innerRadius;
			context.lineTo(x, y);
			rot += step;
		}
	} else {
		context.moveTo(Math.floor(fetti.x), Math.floor(fetti.y));
		context.lineTo(Math.floor(fetti.wobbleX), Math.floor(y1));
		context.lineTo(Math.floor(x2), Math.floor(y2));
		context.lineTo(Math.floor(x1), Math.floor(fetti.wobbleY));
	}
	context.closePath();
	context.fill();
	return fetti.tick < fetti.totalTicks;
});
/** @line 371 */
(function or(e, r) {
	((r.x += Math.cos(r.angle2D) * r.velocity + r.drift),
		(r.y += Math.sin(r.angle2D) * r.velocity + r.gravity),
		(r.velocity *= r.decay),
		r.flat
			? ((r.wobble = 0),
				(r.wobbleX = r.x + 10 * r.scalar),
				(r.wobbleY = r.y + 10 * r.scalar),
				(r.tiltSin = 0),
				(r.tiltCos = 0),
				(r.random = 1))
			: ((r.wobble += r.wobbleSpeed),
				(r.wobbleX = r.x + 10 * r.scalar * Math.cos(r.wobble)),
				(r.wobbleY = r.y + 10 * r.scalar * Math.sin(r.wobble)),
				(r.tiltAngle += 0.1),
				(r.tiltSin = Math.sin(r.tiltAngle)),
				(r.tiltCos = Math.cos(r.tiltAngle)),
				(r.random = Math.random() + 2)));
	var a = r.tick++ / r.totalTicks,
		t = r.x + r.random * r.tiltCos,
		o = r.y + r.random * r.tiltSin,
		i = r.wobbleX + r.random * r.tiltCos,
		l = r.wobbleY + r.random * r.tiltSin;
	if (
		((e.fillStyle =
			"rgba(" + r.color.r + ", " + r.color.g + ", " + r.color.b + ", " + (1 - a) + ")"),
		e.beginPath(),
		N &&
			r.shape.type === "path" &&
			typeof r.shape.path == "string" &&
			Array.isArray(r.shape.matrix))
	)
		e.fill(
			lr(
				r.shape.path,
				r.shape.matrix,
				r.x,
				r.y,
				Math.abs(i - t) * 0.1,
				Math.abs(l - o) * 0.1,
				(Math.PI / 10) * r.wobble,
			),
		);
	else if (r.shape.type === "bitmap") {
		var n = (Math.PI / 10) * r.wobble,
			s = Math.abs(i - t) * 0.1,
			h = Math.abs(l - o) * 0.1,
			d = r.shape.bitmap.width * r.scalar,
			u = r.shape.bitmap.height * r.scalar,
			f = new DOMMatrix([
				Math.cos(n) * s,
				Math.sin(n) * s,
				-Math.sin(n) * h,
				Math.cos(n) * h,
				r.x,
				r.y,
			]);
		f.multiplySelf(new DOMMatrix(r.shape.matrix));
		var m = e.createPattern(F.transform(r.shape.bitmap), "no-repeat");
		(m.setTransform(f),
			(e.globalAlpha = 1 - a),
			(e.fillStyle = m),
			e.fillRect(r.x - d / 2, r.y - u / 2, d, u),
			(e.globalAlpha = 1));
	} else if (r.shape === "circle")
		e.ellipse
			? e.ellipse(
					r.x,
					r.y,
					Math.abs(i - t) * r.ovalScalar,
					Math.abs(l - o) * r.ovalScalar,
					(Math.PI / 10) * r.wobble,
					0,
					2 * Math.PI,
				)
			: nr(
					e,
					r.x,
					r.y,
					Math.abs(i - t) * r.ovalScalar,
					Math.abs(l - o) * r.ovalScalar,
					(Math.PI / 10) * r.wobble,
					0,
					2 * Math.PI,
				);
	else if (r.shape === "star")
		for (
			var c = (Math.PI / 2) * 3,
				M = 4 * r.scalar,
				p = 8 * r.scalar,
				y = r.x,
				C = r.y,
				T = 5,
				b = Math.PI / T;
			T--;
		)
			((y = r.x + Math.cos(c) * p),
				(C = r.y + Math.sin(c) * p),
				e.lineTo(y, C),
				(c += b),
				(y = r.x + Math.cos(c) * M),
				(C = r.y + Math.sin(c) * M),
				e.lineTo(y, C),
				(c += b));
	else
		(e.moveTo(Math.floor(r.x), Math.floor(r.y)),
			e.lineTo(Math.floor(r.wobbleX), Math.floor(o)),
			e.lineTo(Math.floor(i), Math.floor(l)),
			e.lineTo(Math.floor(t), Math.floor(r.wobbleY)));
	return (e.closePath(), e.fill(), r.tick < r.totalTicks);
});
/** @line 484 */
(function animate(canvas, fettis, resizer, size, done) {
	var animatingFettis = fettis.slice();
	var context = canvas.getContext("2d");
	var animationFrame;
	var destroy;
	var prom = promise(function (resolve) {
		function onDone() {
			animationFrame = destroy = null;
			context.clearRect(0, 0, size.width, size.height);
			bitmapMapper.clear();
			done();
			resolve();
		}
		function update() {
			if (isWorker && !(size.width === workerSize.width && size.height === workerSize.height)) {
				size.width = canvas.width = workerSize.width;
				size.height = canvas.height = workerSize.height;
			}
			if (!size.width && !size.height) {
				resizer(canvas);
				size.width = canvas.width;
				size.height = canvas.height;
			}
			context.clearRect(0, 0, size.width, size.height);
			animatingFettis = animatingFettis.filter(function (fetti) {
				return updateFetti(context, fetti);
			});
			if (animatingFettis.length) {
				animationFrame = raf.frame(update);
			} else {
				onDone();
			}
		}
		animationFrame = raf.frame(update);
		destroy = onDone;
	});
	return {
		addFettis: function (fettis2) {
			animatingFettis = animatingFettis.concat(fettis2);
			return prom;
		},
		canvas,
		promise: prom,
		reset: function () {
			if (animationFrame) {
				raf.cancel(animationFrame);
			}
			if (destroy) {
				destroy();
			}
		},
	};
});
/** @line 484 */
(function ir(e, r, a, t, o) {
	var i = r.slice(),
		l = e.getContext("2d"),
		n,
		s,
		h = x(function (d) {
			function u() {
				((n = s = null), l.clearRect(0, 0, t.width, t.height), F.clear(), o(), d());
			}
			function f() {
				(A &&
					!(t.width === I.width && t.height === I.height) &&
					((t.width = e.width = I.width), (t.height = e.height = I.height)),
					!t.width && !t.height && (a(e), (t.width = e.width), (t.height = e.height)),
					l.clearRect(0, 0, t.width, t.height),
					(i = i.filter(function (m) {
						return or(l, m);
					})),
					i.length ? (n = E.frame(f)) : u());
			}
			((n = E.frame(f)), (s = u));
		});
	return {
		addFettis: function (d) {
			return ((i = i.concat(d)), h);
		},
		canvas: e,
		promise: h,
		reset: function () {
			(n && E.cancel(n), s && s());
		},
	};
});
/** @line 490 */
(function (resolve) {
	function onDone() {
		animationFrame = destroy = null;
		context.clearRect(0, 0, size.width, size.height);
		bitmapMapper.clear();
		done();
		resolve();
	}
	function update() {
		if (isWorker && !(size.width === workerSize.width && size.height === workerSize.height)) {
			size.width = canvas.width = workerSize.width;
			size.height = canvas.height = workerSize.height;
		}
		if (!size.width && !size.height) {
			resizer(canvas);
			size.width = canvas.width;
			size.height = canvas.height;
		}
		context.clearRect(0, 0, size.width, size.height);
		animatingFettis = animatingFettis.filter(function (fetti) {
			return updateFetti(context, fetti);
		});
		if (animatingFettis.length) {
			animationFrame = raf.frame(update);
		} else {
			onDone();
		}
	}
	animationFrame = raf.frame(update);
	destroy = onDone;
});
/** @line 490 */
(function (d) {
	function u() {
		((n = s = null), l.clearRect(0, 0, t.width, t.height), F.clear(), o(), d());
	}
	function f() {
		(A &&
			!(t.width === I.width && t.height === I.height) &&
			((t.width = e.width = I.width), (t.height = e.height = I.height)),
			!t.width && !t.height && (a(e), (t.width = e.width), (t.height = e.height)),
			l.clearRect(0, 0, t.width, t.height),
			(i = i.filter(function (m) {
				return or(l, m);
			})),
			i.length ? (n = E.frame(f)) : u());
	}
	((n = E.frame(f)), (s = u));
});
/** @line 490 */
(function (t) {
	function e() {
		((c = h = null), d.clearRect(0, 0, a.width, a.height), y.clear(), i(), t());
	}
	((c = w.frame(function t() {
		(n &&
			(a.width !== r.width || a.height !== r.height) &&
			((a.width = s.width = r.width), (a.height = s.height = r.height)),
			a.width || a.height || (f(s), (a.width = s.width), (a.height = s.height)),
			d.clearRect(0, 0, a.width, a.height),
			(u = u.filter(function (t) {
				return (function (t, e) {
					((e.x += Math.cos(e.angle2D) * e.velocity + e.drift),
						(e.y += Math.sin(e.angle2D) * e.velocity + e.gravity),
						(e.velocity *= e.decay),
						e.flat
							? ((e.wobble = 0),
								(e.wobbleX = e.x + 10 * e.scalar),
								(e.wobbleY = e.y + 10 * e.scalar),
								(e.tiltSin = 0),
								(e.tiltCos = 0),
								(e.random = 1))
							: ((e.wobble += e.wobbleSpeed),
								(e.wobbleX = e.x + 10 * e.scalar * Math.cos(e.wobble)),
								(e.wobbleY = e.y + 10 * e.scalar * Math.sin(e.wobble)),
								(e.tiltAngle += 0.1),
								(e.tiltSin = Math.sin(e.tiltAngle)),
								(e.tiltCos = Math.cos(e.tiltAngle)),
								(e.random = Math.random() + 2)));
					var a,
						n,
						r,
						o,
						i,
						l,
						s,
						c,
						h,
						f,
						u,
						d,
						m,
						g,
						p,
						M,
						v = e.tick++ / e.totalTicks,
						w = e.x + e.random * e.tiltCos,
						x = e.y + e.random * e.tiltSin,
						C = e.wobbleX + e.random * e.tiltCos,
						T = e.wobbleY + e.random * e.tiltSin;
					if (
						((t.fillStyle =
							"rgba(" + e.color.r + ", " + e.color.g + ", " + e.color.b + ", " + (1 - v) + ")"),
						t.beginPath(),
						b &&
							"path" === e.shape.type &&
							"string" == typeof e.shape.path &&
							Array.isArray(e.shape.matrix))
					) {
						t.fill(
							((a = e.shape.path),
							(n = e.shape.matrix),
							(r = e.x),
							(o = e.y),
							(i = 0.1 * Math.abs(C - w)),
							(l = 0.1 * Math.abs(T - x)),
							(s = (Math.PI / 10) * e.wobble),
							(c = new Path2D(a)),
							(h = new Path2D()).addPath(c, new DOMMatrix(n)),
							(f = new Path2D()).addPath(
								h,
								new DOMMatrix([
									Math.cos(s) * i,
									Math.sin(s) * i,
									-Math.sin(s) * l,
									Math.cos(s) * l,
									r,
									o,
								]),
							),
							f),
						);
					} else if ("bitmap" === e.shape.type) {
						var I = (Math.PI / 10) * e.wobble,
							P = 0.1 * Math.abs(C - w),
							E = 0.1 * Math.abs(T - x),
							S = e.shape.bitmap.width * e.scalar,
							O = e.shape.bitmap.height * e.scalar,
							B = new DOMMatrix([
								Math.cos(I) * P,
								Math.sin(I) * P,
								-Math.sin(I) * E,
								Math.cos(I) * E,
								e.x,
								e.y,
							]);
						B.multiplySelf(new DOMMatrix(e.shape.matrix));
						var k = t.createPattern(y.transform(e.shape.bitmap), "no-repeat");
						(k.setTransform(B),
							(t.globalAlpha = 1 - v),
							(t.fillStyle = k),
							t.fillRect(e.x - S / 2, e.y - O / 2, S, O),
							(t.globalAlpha = 1));
					} else if ("circle" === e.shape)
						t.ellipse
							? t.ellipse(
									e.x,
									e.y,
									Math.abs(C - w) * e.ovalScalar,
									Math.abs(T - x) * e.ovalScalar,
									(Math.PI / 10) * e.wobble,
									0,
									2 * Math.PI,
								)
							: ((u = e.x),
								(d = e.y),
								(m = Math.abs(C - w) * e.ovalScalar),
								(g = Math.abs(T - x) * e.ovalScalar),
								(p = (Math.PI / 10) * e.wobble),
								(M = 2 * Math.PI),
								t.save(),
								t.translate(u, d),
								t.rotate(p),
								t.scale(m, g),
								t.arc(0, 0, 1, 0, M, void 0),
								t.restore());
					else if ("star" === e.shape)
						for (
							var F = (Math.PI / 2) * 3,
								A = 4 * e.scalar,
								R = 8 * e.scalar,
								N = e.x,
								z = e.y,
								D = 5,
								L = Math.PI / 5;
							D--;
						)
							((N = e.x + Math.cos(F) * R),
								(z = e.y + Math.sin(F) * R),
								t.lineTo(N, z),
								(F += L),
								(N = e.x + Math.cos(F) * A),
								(z = e.y + Math.sin(F) * A),
								t.lineTo(N, z),
								(F += L));
					else
						(t.moveTo(Math.floor(e.x), Math.floor(e.y)),
							t.lineTo(Math.floor(e.wobbleX), Math.floor(x)),
							t.lineTo(Math.floor(C), Math.floor(T)),
							t.lineTo(Math.floor(w), Math.floor(e.wobbleY)));
					return (t.closePath(), t.fill(), e.tick < e.totalTicks);
				})(d, t);
			})).length
				? (c = w.frame(t))
				: e());
	})),
		(h = e));
});
/** @line 491 */
(function onDone() {
	animationFrame = destroy = null;
	context.clearRect(0, 0, size.width, size.height);
	bitmapMapper.clear();
	done();
	resolve();
});
/** @line 491 */
(function u() {
	((n = s = null), l.clearRect(0, 0, t.width, t.height), F.clear(), o(), d());
});
/** @line 501 */
(function update() {
	if (isWorker && !(size.width === workerSize.width && size.height === workerSize.height)) {
		size.width = canvas.width = workerSize.width;
		size.height = canvas.height = workerSize.height;
	}
	if (!size.width && !size.height) {
		resizer(canvas);
		size.width = canvas.width;
		size.height = canvas.height;
	}
	context.clearRect(0, 0, size.width, size.height);
	animatingFettis = animatingFettis.filter(function (fetti) {
		return updateFetti(context, fetti);
	});
	if (animatingFettis.length) {
		animationFrame = raf.frame(update);
	} else {
		onDone();
	}
});
/** @line 501 */
(function f() {
	(A &&
		!(t.width === I.width && t.height === I.height) &&
		((t.width = e.width = I.width), (t.height = e.height = I.height)),
		!t.width && !t.height && (a(e), (t.width = e.width), (t.height = e.height)),
		l.clearRect(0, 0, t.width, t.height),
		(i = i.filter(function (m) {
			return or(l, m);
		})),
		i.length ? (n = E.frame(f)) : u());
});
/** @line 501 */
(function t() {
	(n &&
		(a.width !== r.width || a.height !== r.height) &&
		((a.width = s.width = r.width), (a.height = s.height = r.height)),
		a.width || a.height || (f(s), (a.width = s.width), (a.height = s.height)),
		d.clearRect(0, 0, a.width, a.height),
		(u = u.filter(function (t) {
			return (function (t, e) {
				((e.x += Math.cos(e.angle2D) * e.velocity + e.drift),
					(e.y += Math.sin(e.angle2D) * e.velocity + e.gravity),
					(e.velocity *= e.decay),
					e.flat
						? ((e.wobble = 0),
							(e.wobbleX = e.x + 10 * e.scalar),
							(e.wobbleY = e.y + 10 * e.scalar),
							(e.tiltSin = 0),
							(e.tiltCos = 0),
							(e.random = 1))
						: ((e.wobble += e.wobbleSpeed),
							(e.wobbleX = e.x + 10 * e.scalar * Math.cos(e.wobble)),
							(e.wobbleY = e.y + 10 * e.scalar * Math.sin(e.wobble)),
							(e.tiltAngle += 0.1),
							(e.tiltSin = Math.sin(e.tiltAngle)),
							(e.tiltCos = Math.cos(e.tiltAngle)),
							(e.random = Math.random() + 2)));
				var a,
					n,
					r,
					o,
					i,
					l,
					s,
					c,
					h,
					f,
					u,
					d,
					m,
					g,
					p,
					M,
					v = e.tick++ / e.totalTicks,
					w = e.x + e.random * e.tiltCos,
					x = e.y + e.random * e.tiltSin,
					C = e.wobbleX + e.random * e.tiltCos,
					T = e.wobbleY + e.random * e.tiltSin;
				if (
					((t.fillStyle =
						"rgba(" + e.color.r + ", " + e.color.g + ", " + e.color.b + ", " + (1 - v) + ")"),
					t.beginPath(),
					b &&
						"path" === e.shape.type &&
						"string" == typeof e.shape.path &&
						Array.isArray(e.shape.matrix))
				) {
					t.fill(
						((a = e.shape.path),
						(n = e.shape.matrix),
						(r = e.x),
						(o = e.y),
						(i = 0.1 * Math.abs(C - w)),
						(l = 0.1 * Math.abs(T - x)),
						(s = (Math.PI / 10) * e.wobble),
						(c = new Path2D(a)),
						(h = new Path2D()).addPath(c, new DOMMatrix(n)),
						(f = new Path2D()).addPath(
							h,
							new DOMMatrix([
								Math.cos(s) * i,
								Math.sin(s) * i,
								-Math.sin(s) * l,
								Math.cos(s) * l,
								r,
								o,
							]),
						),
						f),
					);
				} else if ("bitmap" === e.shape.type) {
					var I = (Math.PI / 10) * e.wobble,
						P = 0.1 * Math.abs(C - w),
						E = 0.1 * Math.abs(T - x),
						S = e.shape.bitmap.width * e.scalar,
						O = e.shape.bitmap.height * e.scalar,
						B = new DOMMatrix([
							Math.cos(I) * P,
							Math.sin(I) * P,
							-Math.sin(I) * E,
							Math.cos(I) * E,
							e.x,
							e.y,
						]);
					B.multiplySelf(new DOMMatrix(e.shape.matrix));
					var k = t.createPattern(y.transform(e.shape.bitmap), "no-repeat");
					(k.setTransform(B),
						(t.globalAlpha = 1 - v),
						(t.fillStyle = k),
						t.fillRect(e.x - S / 2, e.y - O / 2, S, O),
						(t.globalAlpha = 1));
				} else if ("circle" === e.shape)
					t.ellipse
						? t.ellipse(
								e.x,
								e.y,
								Math.abs(C - w) * e.ovalScalar,
								Math.abs(T - x) * e.ovalScalar,
								(Math.PI / 10) * e.wobble,
								0,
								2 * Math.PI,
							)
						: ((u = e.x),
							(d = e.y),
							(m = Math.abs(C - w) * e.ovalScalar),
							(g = Math.abs(T - x) * e.ovalScalar),
							(p = (Math.PI / 10) * e.wobble),
							(M = 2 * Math.PI),
							t.save(),
							t.translate(u, d),
							t.rotate(p),
							t.scale(m, g),
							t.arc(0, 0, 1, 0, M, void 0),
							t.restore());
				else if ("star" === e.shape)
					for (
						var F = (Math.PI / 2) * 3,
							A = 4 * e.scalar,
							R = 8 * e.scalar,
							N = e.x,
							z = e.y,
							D = 5,
							L = Math.PI / 5;
						D--;
					)
						((N = e.x + Math.cos(F) * R),
							(z = e.y + Math.sin(F) * R),
							t.lineTo(N, z),
							(F += L),
							(N = e.x + Math.cos(F) * A),
							(z = e.y + Math.sin(F) * A),
							t.lineTo(N, z),
							(F += L));
				else
					(t.moveTo(Math.floor(e.x), Math.floor(e.y)),
						t.lineTo(Math.floor(e.wobbleX), Math.floor(x)),
						t.lineTo(Math.floor(C), Math.floor(T)),
						t.lineTo(Math.floor(w), Math.floor(e.wobbleY)));
				return (t.closePath(), t.fill(), e.tick < e.totalTicks);
			})(d, t);
		})).length
			? (c = w.frame(t))
			: e());
});
/** @line 515 */
(function (t) {
	return (function (t, e) {
		((e.x += Math.cos(e.angle2D) * e.velocity + e.drift),
			(e.y += Math.sin(e.angle2D) * e.velocity + e.gravity),
			(e.velocity *= e.decay),
			e.flat
				? ((e.wobble = 0),
					(e.wobbleX = e.x + 10 * e.scalar),
					(e.wobbleY = e.y + 10 * e.scalar),
					(e.tiltSin = 0),
					(e.tiltCos = 0),
					(e.random = 1))
				: ((e.wobble += e.wobbleSpeed),
					(e.wobbleX = e.x + 10 * e.scalar * Math.cos(e.wobble)),
					(e.wobbleY = e.y + 10 * e.scalar * Math.sin(e.wobble)),
					(e.tiltAngle += 0.1),
					(e.tiltSin = Math.sin(e.tiltAngle)),
					(e.tiltCos = Math.cos(e.tiltAngle)),
					(e.random = Math.random() + 2)));
		var a,
			n,
			r,
			o,
			i,
			l,
			s,
			c,
			h,
			f,
			u,
			d,
			m,
			g,
			p,
			M,
			v = e.tick++ / e.totalTicks,
			w = e.x + e.random * e.tiltCos,
			x = e.y + e.random * e.tiltSin,
			C = e.wobbleX + e.random * e.tiltCos,
			T = e.wobbleY + e.random * e.tiltSin;
		if (
			((t.fillStyle =
				"rgba(" + e.color.r + ", " + e.color.g + ", " + e.color.b + ", " + (1 - v) + ")"),
			t.beginPath(),
			b &&
				"path" === e.shape.type &&
				"string" == typeof e.shape.path &&
				Array.isArray(e.shape.matrix))
		) {
			t.fill(
				((a = e.shape.path),
				(n = e.shape.matrix),
				(r = e.x),
				(o = e.y),
				(i = 0.1 * Math.abs(C - w)),
				(l = 0.1 * Math.abs(T - x)),
				(s = (Math.PI / 10) * e.wobble),
				(c = new Path2D(a)),
				(h = new Path2D()).addPath(c, new DOMMatrix(n)),
				(f = new Path2D()).addPath(
					h,
					new DOMMatrix([
						Math.cos(s) * i,
						Math.sin(s) * i,
						-Math.sin(s) * l,
						Math.cos(s) * l,
						r,
						o,
					]),
				),
				f),
			);
		} else if ("bitmap" === e.shape.type) {
			var I = (Math.PI / 10) * e.wobble,
				P = 0.1 * Math.abs(C - w),
				E = 0.1 * Math.abs(T - x),
				S = e.shape.bitmap.width * e.scalar,
				O = e.shape.bitmap.height * e.scalar,
				B = new DOMMatrix([
					Math.cos(I) * P,
					Math.sin(I) * P,
					-Math.sin(I) * E,
					Math.cos(I) * E,
					e.x,
					e.y,
				]);
			B.multiplySelf(new DOMMatrix(e.shape.matrix));
			var k = t.createPattern(y.transform(e.shape.bitmap), "no-repeat");
			(k.setTransform(B),
				(t.globalAlpha = 1 - v),
				(t.fillStyle = k),
				t.fillRect(e.x - S / 2, e.y - O / 2, S, O),
				(t.globalAlpha = 1));
		} else if ("circle" === e.shape)
			t.ellipse
				? t.ellipse(
						e.x,
						e.y,
						Math.abs(C - w) * e.ovalScalar,
						Math.abs(T - x) * e.ovalScalar,
						(Math.PI / 10) * e.wobble,
						0,
						2 * Math.PI,
					)
				: ((u = e.x),
					(d = e.y),
					(m = Math.abs(C - w) * e.ovalScalar),
					(g = Math.abs(T - x) * e.ovalScalar),
					(p = (Math.PI / 10) * e.wobble),
					(M = 2 * Math.PI),
					t.save(),
					t.translate(u, d),
					t.rotate(p),
					t.scale(m, g),
					t.arc(0, 0, 1, 0, M, void 0),
					t.restore());
		else if ("star" === e.shape)
			for (
				var F = (Math.PI / 2) * 3,
					A = 4 * e.scalar,
					R = 8 * e.scalar,
					N = e.x,
					z = e.y,
					D = 5,
					L = Math.PI / 5;
				D--;
			)
				((N = e.x + Math.cos(F) * R),
					(z = e.y + Math.sin(F) * R),
					t.lineTo(N, z),
					(F += L),
					(N = e.x + Math.cos(F) * A),
					(z = e.y + Math.sin(F) * A),
					t.lineTo(N, z),
					(F += L));
		else
			(t.moveTo(Math.floor(e.x), Math.floor(e.y)),
				t.lineTo(Math.floor(e.wobbleX), Math.floor(x)),
				t.lineTo(Math.floor(C), Math.floor(T)),
				t.lineTo(Math.floor(w), Math.floor(e.wobbleY)));
		return (t.closePath(), t.fill(), e.tick < e.totalTicks);
	})(d, t);
});
/** @line 550 */
(function confettiCannon(canvas, globalOpts) {
	var isLibCanvas = !canvas;
	var allowResize = !!prop(globalOpts || {}, "resize");
	var hasResizeEventRegistered = false;
	var globalDisableForReducedMotion = prop(globalOpts, "disableForReducedMotion", Boolean);
	var shouldUseWorker = canUseWorker && !!prop(globalOpts || {}, "useWorker");
	var worker = shouldUseWorker ? getWorker() : null;
	var resizer = isLibCanvas ? setCanvasWindowSize : setCanvasRectSize;
	var initialized = canvas && worker ? !!canvas.__confetti_initialized : false;
	var preferLessMotion =
		typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion)").matches;
	var animationObj;
	function fireLocal(options, size, done) {
		var particleCount = prop(options, "particleCount", onlyPositiveInt);
		var angle = prop(options, "angle", Number);
		var spread = prop(options, "spread", Number);
		var startVelocity = prop(options, "startVelocity", Number);
		var decay = prop(options, "decay", Number);
		var gravity = prop(options, "gravity", Number);
		var drift = prop(options, "drift", Number);
		var colors = prop(options, "colors", colorsToRgb);
		var ticks = prop(options, "ticks", Number);
		var shapes = prop(options, "shapes");
		var scalar = prop(options, "scalar");
		var flat = !!prop(options, "flat");
		var origin = getOrigin(options);
		var temp = particleCount;
		var fettis = [];
		var startX = canvas.width * origin.x;
		var startY = canvas.height * origin.y;
		while (temp--) {
			fettis.push(
				randomPhysics({
					x: startX,
					y: startY,
					angle,
					spread,
					startVelocity,
					color: colors[temp % colors.length],
					shape: shapes[randomInt(0, shapes.length)],
					ticks,
					decay,
					gravity,
					drift,
					scalar,
					flat,
				}),
			);
		}
		if (animationObj) {
			return animationObj.addFettis(fettis);
		}
		animationObj = animate(canvas, fettis, resizer, size, done);
		return animationObj.promise;
	}
	function fire(options) {
		var disableForReducedMotion =
			globalDisableForReducedMotion || prop(options, "disableForReducedMotion", Boolean);
		var zIndex = prop(options, "zIndex", Number);
		if (disableForReducedMotion && preferLessMotion) {
			return promise(function (resolve) {
				resolve();
			});
		}
		if (isLibCanvas && animationObj) {
			canvas = animationObj.canvas;
		} else if (isLibCanvas && !canvas) {
			canvas = getCanvas(zIndex);
			document.body.appendChild(canvas);
		}
		if (allowResize && !initialized) {
			resizer(canvas);
		}
		var size = {
			width: canvas.width,
			height: canvas.height,
		};
		if (worker && !initialized) {
			worker.init(canvas);
		}
		initialized = true;
		if (worker) {
			canvas.__confetti_initialized = true;
		}
		function onResize() {
			if (worker) {
				var obj = {
					getBoundingClientRect: function () {
						if (!isLibCanvas) {
							return canvas.getBoundingClientRect();
						}
					},
				};
				resizer(obj);
				worker.postMessage({
					resize: {
						width: obj.width,
						height: obj.height,
					},
				});
				return;
			}
			size.width = size.height = null;
		}
		function done() {
			animationObj = null;
			if (allowResize) {
				hasResizeEventRegistered = false;
				global.removeEventListener("resize", onResize);
			}
			if (isLibCanvas && canvas) {
				if (document.body.contains(canvas)) {
					document.body.removeChild(canvas);
				}
				canvas = null;
				initialized = false;
			}
		}
		if (allowResize && !hasResizeEventRegistered) {
			hasResizeEventRegistered = true;
			global.addEventListener("resize", onResize, false);
		}
		if (worker) {
			return worker.fire(options, size, done);
		}
		return fireLocal(options, size, done);
	}
	fire.reset = function () {
		if (worker) {
			worker.reset();
		}
		if (animationObj) {
			animationObj.reset();
		}
	};
	return fire;
});
/** @line 550 */
(function j(e, r) {
	var a = !e,
		t = !!v(r || {}, "resize"),
		o = !1,
		i = v(r, "disableForReducedMotion", Boolean),
		l = L && !!v(r || {}, "useWorker"),
		n = l ? q() : null,
		s = a ? rr : er,
		h = e && n ? !!e.__confetti_initialized : !1,
		d = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion)").matches,
		u;
	function f(c, M, p) {
		for (
			var y = v(c, "particleCount", K),
				C = v(c, "angle", Number),
				T = v(c, "spread", Number),
				b = v(c, "startVelocity", Number),
				hr = v(c, "decay", Number),
				ur = v(c, "gravity", Number),
				dr = v(c, "drift", Number),
				U = v(c, "colors", $),
				fr = v(c, "ticks", Number),
				z = v(c, "shapes"),
				vr = v(c, "scalar"),
				mr = !!v(c, "flat"),
				V = Y(c),
				Z = y,
				R = [],
				gr = e.width * V.x,
				Mr = e.height * V.y;
			Z--;
		)
			R.push(
				tr({
					x: gr,
					y: Mr,
					angle: C,
					spread: T,
					startVelocity: b,
					color: U[Z % U.length],
					shape: z[Q(0, z.length)],
					ticks: fr,
					decay: hr,
					gravity: ur,
					drift: dr,
					scalar: vr,
					flat: mr,
				}),
			);
		return u ? u.addFettis(R) : ((u = ir(e, R, s, M, p)), u.promise);
	}
	function m(c) {
		var M = i || v(c, "disableForReducedMotion", Boolean),
			p = v(c, "zIndex", Number);
		if (M && d)
			return x(function (b) {
				b();
			});
		(a && u ? (e = u.canvas) : a && !e && ((e = ar(p)), document.body.appendChild(e)),
			t && !h && s(e));
		var y = { width: e.width, height: e.height };
		(n && !h && n.init(e), (h = !0), n && (e.__confetti_initialized = !0));
		function C() {
			if (n) {
				var b = {
					getBoundingClientRect: function () {
						if (!a) return e.getBoundingClientRect();
					},
				};
				(s(b), n.postMessage({ resize: { width: b.width, height: b.height } }));
				return;
			}
			y.width = y.height = null;
		}
		function T() {
			((u = null),
				t && ((o = !1), g.removeEventListener("resize", C)),
				a &&
					e &&
					(document.body.contains(e) && document.body.removeChild(e), (e = null), (h = !1)));
		}
		return (
			t && !o && ((o = !0), g.addEventListener("resize", C, !1)), n ? n.fire(c, y, T) : f(c, y, T)
		);
	}
	return (
		(m.reset = function () {
			(n && n.reset(), u && u.reset());
		}),
		m
	);
});
/** @line 550 */
(function k(t, a) {
	var o,
		i = !t,
		l = !!T(a || {}, "resize"),
		s = !1,
		c = T(a, "disableForReducedMotion", Boolean),
		h = p && T(a || {}, "useWorker") ? x() : null,
		f = i ? O : B,
		u = !!t && !!h && !!t.__confetti_initialized,
		d = "function" == typeof matchMedia && matchMedia("(prefers-reduced-motion)").matches;
	function m(a) {
		var m,
			g = c || T(a, "disableForReducedMotion", Boolean),
			p = T(a, "zIndex", Number);
		if (g && d)
			return v(function (t) {
				t();
			});
		(i && o
			? (t = o.canvas)
			: i &&
				!t &&
				(((m = document.createElement("canvas")).style.position = "fixed"),
				(m.style.top = "0px"),
				(m.style.left = "0px"),
				(m.style.pointerEvents = "none"),
				(m.style.zIndex = p),
				(t = m),
				document.body.appendChild(t)),
			l && !u && f(t));
		var M = { width: t.width, height: t.height };
		function x() {
			if (h) {
				var e = {
					getBoundingClientRect: function () {
						if (!i) return t.getBoundingClientRect();
					},
				};
				(f(e), h.postMessage({ resize: { width: e.width, height: e.height } }));
				return;
			}
			M.width = M.height = null;
		}
		function C() {
			((o = null),
				l && ((s = !1), e.removeEventListener("resize", x)),
				i &&
					t &&
					(document.body.contains(t) && document.body.removeChild(t), (t = null), (u = !1)));
		}
		return (h && !u && h.init(t),
		(u = !0),
		h && (t.__confetti_initialized = !0),
		l && !s && ((s = !0), e.addEventListener("resize", x, !1)),
		h)
			? h.fire(a, M, C)
			: (function (e, a, i) {
					for (
						var l,
							s,
							c,
							h,
							u,
							d,
							m,
							g = T(e, "particleCount", I),
							p = T(e, "angle", Number),
							M = T(e, "spread", Number),
							x = T(e, "startVelocity", Number),
							C = T(e, "decay", Number),
							P = T(e, "gravity", Number),
							S = T(e, "drift", Number),
							O = T(e, "colors", E),
							B = T(e, "ticks", Number),
							k = T(e, "shapes"),
							F = T(e, "scalar"),
							A = !!T(e, "flat"),
							R =
								(((l = T(e, "origin", Object)).x = T(l, "x", Number)),
								(l.y = T(l, "y", Number)),
								l),
							N = g,
							z = [],
							D = t.width * R.x,
							L = t.height * R.y;
						N--;
					)
						z.push(
							(function (t) {
								var e = t.angle * (Math.PI / 180),
									a = t.spread * (Math.PI / 180);
								return {
									x: t.x,
									y: t.y,
									wobble: 10 * Math.random(),
									wobbleSpeed: Math.min(0.11, 0.1 * Math.random() + 0.05),
									velocity: 0.5 * t.startVelocity + Math.random() * t.startVelocity,
									angle2D: -e + (0.5 * a - Math.random() * a),
									tiltAngle: (0.5 * Math.random() + 0.25) * Math.PI,
									color: t.color,
									shape: t.shape,
									tick: 0,
									totalTicks: t.ticks,
									decay: t.decay,
									drift: t.drift,
									random: Math.random() + 2,
									tiltSin: 0,
									tiltCos: 0,
									wobbleX: 0,
									wobbleY: 0,
									gravity: 3 * t.gravity,
									ovalScalar: 0.6,
									scalar: t.scalar,
									flat: t.flat,
								};
							})({
								x: D,
								y: L,
								angle: p,
								spread: M,
								startVelocity: x,
								color: O[N % O.length],
								shape: k[Math.floor(Math.random() * (k.length - 0)) + 0],
								ticks: B,
								decay: C,
								gravity: P,
								drift: S,
								scalar: F,
								flat: A,
							}),
						);
					return o
						? o.addFettis(z)
						: ((s = t),
							(u = z.slice()),
							(d = s.getContext("2d")),
							(m = v(function (t) {
								function e() {
									((c = h = null), d.clearRect(0, 0, a.width, a.height), y.clear(), i(), t());
								}
								((c = w.frame(function t() {
									(n &&
										(a.width !== r.width || a.height !== r.height) &&
										((a.width = s.width = r.width), (a.height = s.height = r.height)),
										a.width || a.height || (f(s), (a.width = s.width), (a.height = s.height)),
										d.clearRect(0, 0, a.width, a.height),
										(u = u.filter(function (t) {
											return (function (t, e) {
												((e.x += Math.cos(e.angle2D) * e.velocity + e.drift),
													(e.y += Math.sin(e.angle2D) * e.velocity + e.gravity),
													(e.velocity *= e.decay),
													e.flat
														? ((e.wobble = 0),
															(e.wobbleX = e.x + 10 * e.scalar),
															(e.wobbleY = e.y + 10 * e.scalar),
															(e.tiltSin = 0),
															(e.tiltCos = 0),
															(e.random = 1))
														: ((e.wobble += e.wobbleSpeed),
															(e.wobbleX = e.x + 10 * e.scalar * Math.cos(e.wobble)),
															(e.wobbleY = e.y + 10 * e.scalar * Math.sin(e.wobble)),
															(e.tiltAngle += 0.1),
															(e.tiltSin = Math.sin(e.tiltAngle)),
															(e.tiltCos = Math.cos(e.tiltAngle)),
															(e.random = Math.random() + 2)));
												var a,
													n,
													r,
													o,
													i,
													l,
													s,
													c,
													h,
													f,
													u,
													d,
													m,
													g,
													p,
													M,
													v = e.tick++ / e.totalTicks,
													w = e.x + e.random * e.tiltCos,
													x = e.y + e.random * e.tiltSin,
													C = e.wobbleX + e.random * e.tiltCos,
													T = e.wobbleY + e.random * e.tiltSin;
												if (
													((t.fillStyle =
														"rgba(" +
														e.color.r +
														", " +
														e.color.g +
														", " +
														e.color.b +
														", " +
														(1 - v) +
														")"),
													t.beginPath(),
													b &&
														"path" === e.shape.type &&
														"string" == typeof e.shape.path &&
														Array.isArray(e.shape.matrix))
												) {
													t.fill(
														((a = e.shape.path),
														(n = e.shape.matrix),
														(r = e.x),
														(o = e.y),
														(i = 0.1 * Math.abs(C - w)),
														(l = 0.1 * Math.abs(T - x)),
														(s = (Math.PI / 10) * e.wobble),
														(c = new Path2D(a)),
														(h = new Path2D()).addPath(c, new DOMMatrix(n)),
														(f = new Path2D()).addPath(
															h,
															new DOMMatrix([
																Math.cos(s) * i,
																Math.sin(s) * i,
																-Math.sin(s) * l,
																Math.cos(s) * l,
																r,
																o,
															]),
														),
														f),
													);
												} else if ("bitmap" === e.shape.type) {
													var I = (Math.PI / 10) * e.wobble,
														P = 0.1 * Math.abs(C - w),
														E = 0.1 * Math.abs(T - x),
														S = e.shape.bitmap.width * e.scalar,
														O = e.shape.bitmap.height * e.scalar,
														B = new DOMMatrix([
															Math.cos(I) * P,
															Math.sin(I) * P,
															-Math.sin(I) * E,
															Math.cos(I) * E,
															e.x,
															e.y,
														]);
													B.multiplySelf(new DOMMatrix(e.shape.matrix));
													var k = t.createPattern(y.transform(e.shape.bitmap), "no-repeat");
													(k.setTransform(B),
														(t.globalAlpha = 1 - v),
														(t.fillStyle = k),
														t.fillRect(e.x - S / 2, e.y - O / 2, S, O),
														(t.globalAlpha = 1));
												} else if ("circle" === e.shape)
													t.ellipse
														? t.ellipse(
																e.x,
																e.y,
																Math.abs(C - w) * e.ovalScalar,
																Math.abs(T - x) * e.ovalScalar,
																(Math.PI / 10) * e.wobble,
																0,
																2 * Math.PI,
															)
														: ((u = e.x),
															(d = e.y),
															(m = Math.abs(C - w) * e.ovalScalar),
															(g = Math.abs(T - x) * e.ovalScalar),
															(p = (Math.PI / 10) * e.wobble),
															(M = 2 * Math.PI),
															t.save(),
															t.translate(u, d),
															t.rotate(p),
															t.scale(m, g),
															t.arc(0, 0, 1, 0, M, void 0),
															t.restore());
												else if ("star" === e.shape)
													for (
														var F = (Math.PI / 2) * 3,
															A = 4 * e.scalar,
															R = 8 * e.scalar,
															N = e.x,
															z = e.y,
															D = 5,
															L = Math.PI / 5;
														D--;
													)
														((N = e.x + Math.cos(F) * R),
															(z = e.y + Math.sin(F) * R),
															t.lineTo(N, z),
															(F += L),
															(N = e.x + Math.cos(F) * A),
															(z = e.y + Math.sin(F) * A),
															t.lineTo(N, z),
															(F += L));
												else
													(t.moveTo(Math.floor(e.x), Math.floor(e.y)),
														t.lineTo(Math.floor(e.wobbleX), Math.floor(x)),
														t.lineTo(Math.floor(C), Math.floor(T)),
														t.lineTo(Math.floor(w), Math.floor(e.wobbleY)));
												return (t.closePath(), t.fill(), e.tick < e.totalTicks);
											})(d, t);
										})).length
											? (c = w.frame(t))
											: e());
								})),
									(h = e));
							})),
							(o = {
								addFettis: function (t) {
									return ((u = u.concat(t)), m);
								},
								canvas: s,
								promise: m,
								reset: function () {
									(c && w.cancel(c), h && h());
								},
							}).promise);
				})(a, M, C);
	}
	return (
		(m.reset = function () {
			(h && h.reset(), o && o.reset());
		}),
		m
	);
});
/** @line 562 */
(function fireLocal(options, size, done) {
	var particleCount = prop(options, "particleCount", onlyPositiveInt);
	var angle = prop(options, "angle", Number);
	var spread = prop(options, "spread", Number);
	var startVelocity = prop(options, "startVelocity", Number);
	var decay = prop(options, "decay", Number);
	var gravity = prop(options, "gravity", Number);
	var drift = prop(options, "drift", Number);
	var colors = prop(options, "colors", colorsToRgb);
	var ticks = prop(options, "ticks", Number);
	var shapes = prop(options, "shapes");
	var scalar = prop(options, "scalar");
	var flat = !!prop(options, "flat");
	var origin = getOrigin(options);
	var temp = particleCount;
	var fettis = [];
	var startX = canvas.width * origin.x;
	var startY = canvas.height * origin.y;
	while (temp--) {
		fettis.push(
			randomPhysics({
				x: startX,
				y: startY,
				angle,
				spread,
				startVelocity,
				color: colors[temp % colors.length],
				shape: shapes[randomInt(0, shapes.length)],
				ticks,
				decay,
				gravity,
				drift,
				scalar,
				flat,
			}),
		);
	}
	if (animationObj) {
		return animationObj.addFettis(fettis);
	}
	animationObj = animate(canvas, fettis, resizer, size, done);
	return animationObj.promise;
});
/** @line 562 */
(function f(c, M, p) {
	for (
		var y = v(c, "particleCount", K),
			C = v(c, "angle", Number),
			T = v(c, "spread", Number),
			b = v(c, "startVelocity", Number),
			hr = v(c, "decay", Number),
			ur = v(c, "gravity", Number),
			dr = v(c, "drift", Number),
			U = v(c, "colors", $),
			fr = v(c, "ticks", Number),
			z = v(c, "shapes"),
			vr = v(c, "scalar"),
			mr = !!v(c, "flat"),
			V = Y(c),
			Z = y,
			R = [],
			gr = e.width * V.x,
			Mr = e.height * V.y;
		Z--;
	)
		R.push(
			tr({
				x: gr,
				y: Mr,
				angle: C,
				spread: T,
				startVelocity: b,
				color: U[Z % U.length],
				shape: z[Q(0, z.length)],
				ticks: fr,
				decay: hr,
				gravity: ur,
				drift: dr,
				scalar: vr,
				flat: mr,
			}),
		);
	return u ? u.addFettis(R) : ((u = ir(e, R, s, M, p)), u.promise);
});
/** @line 614 */
(function fire(options) {
	var disableForReducedMotion =
		globalDisableForReducedMotion || prop(options, "disableForReducedMotion", Boolean);
	var zIndex = prop(options, "zIndex", Number);
	if (disableForReducedMotion && preferLessMotion) {
		return promise(function (resolve) {
			resolve();
		});
	}
	if (isLibCanvas && animationObj) {
		canvas = animationObj.canvas;
	} else if (isLibCanvas && !canvas) {
		canvas = getCanvas(zIndex);
		document.body.appendChild(canvas);
	}
	if (allowResize && !initialized) {
		resizer(canvas);
	}
	var size = {
		width: canvas.width,
		height: canvas.height,
	};
	if (worker && !initialized) {
		worker.init(canvas);
	}
	initialized = true;
	if (worker) {
		canvas.__confetti_initialized = true;
	}
	function onResize() {
		if (worker) {
			var obj = {
				getBoundingClientRect: function () {
					if (!isLibCanvas) {
						return canvas.getBoundingClientRect();
					}
				},
			};
			resizer(obj);
			worker.postMessage({
				resize: {
					width: obj.width,
					height: obj.height,
				},
			});
			return;
		}
		size.width = size.height = null;
	}
	function done() {
		animationObj = null;
		if (allowResize) {
			hasResizeEventRegistered = false;
			global.removeEventListener("resize", onResize);
		}
		if (isLibCanvas && canvas) {
			if (document.body.contains(canvas)) {
				document.body.removeChild(canvas);
			}
			canvas = null;
			initialized = false;
		}
	}
	if (allowResize && !hasResizeEventRegistered) {
		hasResizeEventRegistered = true;
		global.addEventListener("resize", onResize, false);
	}
	if (worker) {
		return worker.fire(options, size, done);
	}
	return fireLocal(options, size, done);
});
/** @line 614 */
(function m(c) {
	var M = i || v(c, "disableForReducedMotion", Boolean),
		p = v(c, "zIndex", Number);
	if (M && d)
		return x(function (b) {
			b();
		});
	(a && u ? (e = u.canvas) : a && !e && ((e = ar(p)), document.body.appendChild(e)),
		t && !h && s(e));
	var y = { width: e.width, height: e.height };
	(n && !h && n.init(e), (h = !0), n && (e.__confetti_initialized = !0));
	function C() {
		if (n) {
			var b = {
				getBoundingClientRect: function () {
					if (!a) return e.getBoundingClientRect();
				},
			};
			(s(b), n.postMessage({ resize: { width: b.width, height: b.height } }));
			return;
		}
		y.width = y.height = null;
	}
	function T() {
		((u = null),
			t && ((o = !1), g.removeEventListener("resize", C)),
			a && e && (document.body.contains(e) && document.body.removeChild(e), (e = null), (h = !1)));
	}
	return (
		t && !o && ((o = !0), g.addEventListener("resize", C, !1)), n ? n.fire(c, y, T) : f(c, y, T)
	);
});
/** @line 614 */
(function m(a) {
	var m,
		g = c || T(a, "disableForReducedMotion", Boolean),
		p = T(a, "zIndex", Number);
	if (g && d)
		return v(function (t) {
			t();
		});
	(i && o
		? (t = o.canvas)
		: i &&
			!t &&
			(((m = document.createElement("canvas")).style.position = "fixed"),
			(m.style.top = "0px"),
			(m.style.left = "0px"),
			(m.style.pointerEvents = "none"),
			(m.style.zIndex = p),
			(t = m),
			document.body.appendChild(t)),
		l && !u && f(t));
	var M = { width: t.width, height: t.height };
	function x() {
		if (h) {
			var e = {
				getBoundingClientRect: function () {
					if (!i) return t.getBoundingClientRect();
				},
			};
			(f(e), h.postMessage({ resize: { width: e.width, height: e.height } }));
			return;
		}
		M.width = M.height = null;
	}
	function C() {
		((o = null),
			l && ((s = !1), e.removeEventListener("resize", x)),
			i && t && (document.body.contains(t) && document.body.removeChild(t), (t = null), (u = !1)));
	}
	return (h && !u && h.init(t),
	(u = !0),
	h && (t.__confetti_initialized = !0),
	l && !s && ((s = !0), e.addEventListener("resize", x, !1)),
	h)
		? h.fire(a, M, C)
		: (function (e, a, i) {
				for (
					var l,
						s,
						c,
						h,
						u,
						d,
						m,
						g = T(e, "particleCount", I),
						p = T(e, "angle", Number),
						M = T(e, "spread", Number),
						x = T(e, "startVelocity", Number),
						C = T(e, "decay", Number),
						P = T(e, "gravity", Number),
						S = T(e, "drift", Number),
						O = T(e, "colors", E),
						B = T(e, "ticks", Number),
						k = T(e, "shapes"),
						F = T(e, "scalar"),
						A = !!T(e, "flat"),
						R =
							(((l = T(e, "origin", Object)).x = T(l, "x", Number)), (l.y = T(l, "y", Number)), l),
						N = g,
						z = [],
						D = t.width * R.x,
						L = t.height * R.y;
					N--;
				)
					z.push(
						(function (t) {
							var e = t.angle * (Math.PI / 180),
								a = t.spread * (Math.PI / 180);
							return {
								x: t.x,
								y: t.y,
								wobble: 10 * Math.random(),
								wobbleSpeed: Math.min(0.11, 0.1 * Math.random() + 0.05),
								velocity: 0.5 * t.startVelocity + Math.random() * t.startVelocity,
								angle2D: -e + (0.5 * a - Math.random() * a),
								tiltAngle: (0.5 * Math.random() + 0.25) * Math.PI,
								color: t.color,
								shape: t.shape,
								tick: 0,
								totalTicks: t.ticks,
								decay: t.decay,
								drift: t.drift,
								random: Math.random() + 2,
								tiltSin: 0,
								tiltCos: 0,
								wobbleX: 0,
								wobbleY: 0,
								gravity: 3 * t.gravity,
								ovalScalar: 0.6,
								scalar: t.scalar,
								flat: t.flat,
							};
						})({
							x: D,
							y: L,
							angle: p,
							spread: M,
							startVelocity: x,
							color: O[N % O.length],
							shape: k[Math.floor(Math.random() * (k.length - 0)) + 0],
							ticks: B,
							decay: C,
							gravity: P,
							drift: S,
							scalar: F,
							flat: A,
						}),
					);
				return o
					? o.addFettis(z)
					: ((s = t),
						(u = z.slice()),
						(d = s.getContext("2d")),
						(m = v(function (t) {
							function e() {
								((c = h = null), d.clearRect(0, 0, a.width, a.height), y.clear(), i(), t());
							}
							((c = w.frame(function t() {
								(n &&
									(a.width !== r.width || a.height !== r.height) &&
									((a.width = s.width = r.width), (a.height = s.height = r.height)),
									a.width || a.height || (f(s), (a.width = s.width), (a.height = s.height)),
									d.clearRect(0, 0, a.width, a.height),
									(u = u.filter(function (t) {
										return (function (t, e) {
											((e.x += Math.cos(e.angle2D) * e.velocity + e.drift),
												(e.y += Math.sin(e.angle2D) * e.velocity + e.gravity),
												(e.velocity *= e.decay),
												e.flat
													? ((e.wobble = 0),
														(e.wobbleX = e.x + 10 * e.scalar),
														(e.wobbleY = e.y + 10 * e.scalar),
														(e.tiltSin = 0),
														(e.tiltCos = 0),
														(e.random = 1))
													: ((e.wobble += e.wobbleSpeed),
														(e.wobbleX = e.x + 10 * e.scalar * Math.cos(e.wobble)),
														(e.wobbleY = e.y + 10 * e.scalar * Math.sin(e.wobble)),
														(e.tiltAngle += 0.1),
														(e.tiltSin = Math.sin(e.tiltAngle)),
														(e.tiltCos = Math.cos(e.tiltAngle)),
														(e.random = Math.random() + 2)));
											var a,
												n,
												r,
												o,
												i,
												l,
												s,
												c,
												h,
												f,
												u,
												d,
												m,
												g,
												p,
												M,
												v = e.tick++ / e.totalTicks,
												w = e.x + e.random * e.tiltCos,
												x = e.y + e.random * e.tiltSin,
												C = e.wobbleX + e.random * e.tiltCos,
												T = e.wobbleY + e.random * e.tiltSin;
											if (
												((t.fillStyle =
													"rgba(" +
													e.color.r +
													", " +
													e.color.g +
													", " +
													e.color.b +
													", " +
													(1 - v) +
													")"),
												t.beginPath(),
												b &&
													"path" === e.shape.type &&
													"string" == typeof e.shape.path &&
													Array.isArray(e.shape.matrix))
											) {
												t.fill(
													((a = e.shape.path),
													(n = e.shape.matrix),
													(r = e.x),
													(o = e.y),
													(i = 0.1 * Math.abs(C - w)),
													(l = 0.1 * Math.abs(T - x)),
													(s = (Math.PI / 10) * e.wobble),
													(c = new Path2D(a)),
													(h = new Path2D()).addPath(c, new DOMMatrix(n)),
													(f = new Path2D()).addPath(
														h,
														new DOMMatrix([
															Math.cos(s) * i,
															Math.sin(s) * i,
															-Math.sin(s) * l,
															Math.cos(s) * l,
															r,
															o,
														]),
													),
													f),
												);
											} else if ("bitmap" === e.shape.type) {
												var I = (Math.PI / 10) * e.wobble,
													P = 0.1 * Math.abs(C - w),
													E = 0.1 * Math.abs(T - x),
													S = e.shape.bitmap.width * e.scalar,
													O = e.shape.bitmap.height * e.scalar,
													B = new DOMMatrix([
														Math.cos(I) * P,
														Math.sin(I) * P,
														-Math.sin(I) * E,
														Math.cos(I) * E,
														e.x,
														e.y,
													]);
												B.multiplySelf(new DOMMatrix(e.shape.matrix));
												var k = t.createPattern(y.transform(e.shape.bitmap), "no-repeat");
												(k.setTransform(B),
													(t.globalAlpha = 1 - v),
													(t.fillStyle = k),
													t.fillRect(e.x - S / 2, e.y - O / 2, S, O),
													(t.globalAlpha = 1));
											} else if ("circle" === e.shape)
												t.ellipse
													? t.ellipse(
															e.x,
															e.y,
															Math.abs(C - w) * e.ovalScalar,
															Math.abs(T - x) * e.ovalScalar,
															(Math.PI / 10) * e.wobble,
															0,
															2 * Math.PI,
														)
													: ((u = e.x),
														(d = e.y),
														(m = Math.abs(C - w) * e.ovalScalar),
														(g = Math.abs(T - x) * e.ovalScalar),
														(p = (Math.PI / 10) * e.wobble),
														(M = 2 * Math.PI),
														t.save(),
														t.translate(u, d),
														t.rotate(p),
														t.scale(m, g),
														t.arc(0, 0, 1, 0, M, void 0),
														t.restore());
											else if ("star" === e.shape)
												for (
													var F = (Math.PI / 2) * 3,
														A = 4 * e.scalar,
														R = 8 * e.scalar,
														N = e.x,
														z = e.y,
														D = 5,
														L = Math.PI / 5;
													D--;
												)
													((N = e.x + Math.cos(F) * R),
														(z = e.y + Math.sin(F) * R),
														t.lineTo(N, z),
														(F += L),
														(N = e.x + Math.cos(F) * A),
														(z = e.y + Math.sin(F) * A),
														t.lineTo(N, z),
														(F += L));
											else
												(t.moveTo(Math.floor(e.x), Math.floor(e.y)),
													t.lineTo(Math.floor(e.wobbleX), Math.floor(x)),
													t.lineTo(Math.floor(C), Math.floor(T)),
													t.lineTo(Math.floor(w), Math.floor(e.wobbleY)));
											return (t.closePath(), t.fill(), e.tick < e.totalTicks);
										})(d, t);
									})).length
										? (c = w.frame(t))
										: e());
							})),
								(h = e));
						})),
						(o = {
							addFettis: function (t) {
								return ((u = u.concat(t)), m);
							},
							canvas: s,
							promise: m,
							reset: function () {
								(c && w.cancel(c), h && h());
							},
						}).promise);
			})(a, M, C);
});
/** @line 653 */
(function onResize() {
	if (worker) {
		var obj = {
			getBoundingClientRect: function () {
				if (!isLibCanvas) {
					return canvas.getBoundingClientRect();
				}
			},
		};
		resizer(obj);
		worker.postMessage({
			resize: {
				width: obj.width,
				height: obj.height,
			},
		});
		return;
	}
	size.width = size.height = null;
});
/** @line 653 */
(function C() {
	if (n) {
		var b = {
			getBoundingClientRect: function () {
				if (!a) return e.getBoundingClientRect();
			},
		};
		(s(b), n.postMessage({ resize: { width: b.width, height: b.height } }));
		return;
	}
	y.width = y.height = null;
});
/** @line 680 */
(function done() {
	animationObj = null;
	if (allowResize) {
		hasResizeEventRegistered = false;
		global.removeEventListener("resize", onResize);
	}
	if (isLibCanvas && canvas) {
		if (document.body.contains(canvas)) {
			document.body.removeChild(canvas);
		}
		canvas = null;
		initialized = false;
	}
});
/** @line 680 */
(function T() {
	((u = null),
		t && ((o = !1), g.removeEventListener("resize", C)),
		a && e && (document.body.contains(e) && document.body.removeChild(e), (e = null), (h = !1)));
});
/** @line 731 */
(function transformPath2D(pathString, pathMatrix, x, y, scaleX, scaleY, rotation) {
	var path2d = new Path2D(pathString);
	var t1 = new Path2D();
	t1.addPath(path2d, new DOMMatrix(pathMatrix));
	var t2 = new Path2D();
	t2.addPath(
		t1,
		new DOMMatrix([
			Math.cos(rotation) * scaleX,
			Math.sin(rotation) * scaleX,
			-Math.sin(rotation) * scaleY,
			Math.cos(rotation) * scaleY,
			x,
			y,
		]),
	);
	return t2;
});
/** @line 731 */
(function lr(e, r, a, t, o, i, l) {
	var n = new Path2D(e),
		s = new Path2D();
	s.addPath(n, new DOMMatrix(r));
	var h = new Path2D();
	return (
		h.addPath(
			s,
			new DOMMatrix([Math.cos(l) * o, Math.sin(l) * o, -Math.sin(l) * i, Math.cos(l) * i, a, t]),
		),
		h
	);
});
/** @line 751 */
(function shapeFromPath(pathData) {
	if (!canUsePaths) {
		throw new Error("path confetti are not supported in this browser");
	}
	var path, matrix;
	if (typeof pathData === "string") {
		path = pathData;
	} else {
		path = pathData.path;
		matrix = pathData.matrix;
	}
	var path2d = new Path2D(path);
	var tempCanvas = document.createElement("canvas");
	var tempCtx = tempCanvas.getContext("2d");
	if (!matrix) {
		var maxSize = 1e3;
		var minX = maxSize;
		var minY = maxSize;
		var maxX = 0;
		var maxY = 0;
		var width, height;
		for (var x = 0; x < maxSize; x += 2) {
			for (var y = 0; y < maxSize; y += 2) {
				if (tempCtx.isPointInPath(path2d, x, y, "nonzero")) {
					minX = Math.min(minX, x);
					minY = Math.min(minY, y);
					maxX = Math.max(maxX, x);
					maxY = Math.max(maxY, y);
				}
			}
		}
		width = maxX - minX;
		height = maxY - minY;
		var maxDesiredSize = 10;
		var scale = Math.min(maxDesiredSize / width, maxDesiredSize / height);
		matrix = [
			scale,
			0,
			0,
			scale,
			-Math.round(width / 2 + minX) * scale,
			-Math.round(height / 2 + minY) * scale,
		];
	}
	return {
		type: "path",
		path,
		matrix,
	};
});
/** @line 751 */
(function sr(e) {
	if (!N) throw new Error("path confetti are not supported in this browser");
	var r, a;
	typeof e == "string" ? (r = e) : ((r = e.path), (a = e.matrix));
	var t = new Path2D(r),
		o = document.createElement("canvas"),
		i = o.getContext("2d");
	if (!a) {
		for (var l = 1e3, n = l, s = l, h = 0, d = 0, u, f, m = 0; m < l; m += 2)
			for (var c = 0; c < l; c += 2)
				i.isPointInPath(t, m, c, "nonzero") &&
					((n = Math.min(n, m)), (s = Math.min(s, c)), (h = Math.max(h, m)), (d = Math.max(d, c)));
		((u = h - n), (f = d - s));
		var M = 10,
			p = Math.min(M / u, M / f);
		a = [p, 0, 0, p, -Math.round(u / 2 + n) * p, -Math.round(f / 2 + s) * p];
	}
	return { type: "path", path: r, matrix: a };
});
/** @line 751 */
(function (t) {
	if (!b) throw Error("path confetti are not supported in this browser");
	"string" == typeof t ? (n = t) : ((n = t.path), (r = t.matrix));
	var e = new Path2D(n),
		a = document.createElement("canvas").getContext("2d");
	if (!r) {
		for (var n, r, o, i, l = 1e3, s = 1e3, c = 0, h = 0, f = 0; f < 1e3; f += 2)
			for (var u = 0; u < 1e3; u += 2)
				a.isPointInPath(e, f, u, "nonzero") &&
					((l = Math.min(l, f)), (s = Math.min(s, u)), (c = Math.max(c, f)), (h = Math.max(h, u)));
		o = c - l;
		var d = Math.min(10 / o, 10 / (i = h - s));
		r = [d, 0, 0, d, -Math.round(o / 2 + l) * d, -Math.round(i / 2 + s) * d];
	}
	return { type: "path", path: n, matrix: r };
});
/** @line 811 */
(function shapeFromText(textData) {
	var text,
		scalar = 1,
		color = "#000000",
		fontFamily =
			'"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';
	if (typeof textData === "string") {
		text = textData;
	} else {
		text = textData.text;
		scalar = "scalar" in textData ? textData.scalar : scalar;
		fontFamily = "fontFamily" in textData ? textData.fontFamily : fontFamily;
		color = "color" in textData ? textData.color : color;
	}
	var fontSize = 10 * scalar;
	var font = "" + fontSize + "px " + fontFamily;
	var canvas = new OffscreenCanvas(fontSize, fontSize);
	var ctx = canvas.getContext("2d");
	ctx.font = font;
	var size = ctx.measureText(text);
	var width = Math.ceil(size.actualBoundingBoxRight + size.actualBoundingBoxLeft);
	var height = Math.ceil(size.actualBoundingBoxAscent + size.actualBoundingBoxDescent);
	var padding = 2;
	var x = size.actualBoundingBoxLeft + padding;
	var y = size.actualBoundingBoxAscent + padding;
	width += padding + padding;
	height += padding + padding;
	canvas = new OffscreenCanvas(width, height);
	ctx = canvas.getContext("2d");
	ctx.font = font;
	ctx.fillStyle = color;
	ctx.fillText(text, x, y);
	var scale = 1 / scalar;
	return {
		type: "bitmap",
		// TODO these probably need to be transfered for workers
		bitmap: canvas.transferToImageBitmap(),
		matrix: [scale, 0, 0, scale, (-width * scale) / 2, (-height * scale) / 2],
	};
});
/** @line 811 */
(function cr(e) {
	var r,
		a = 1,
		t = "#000000",
		o =
			'"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';
	typeof e == "string"
		? (r = e)
		: ((r = e.text),
			(a = "scalar" in e ? e.scalar : a),
			(o = "fontFamily" in e ? e.fontFamily : o),
			(t = "color" in e ? e.color : t));
	var i = 10 * a,
		l = "" + i + "px " + o,
		n = new OffscreenCanvas(i, i),
		s = n.getContext("2d");
	s.font = l;
	var h = s.measureText(r),
		d = Math.ceil(h.actualBoundingBoxRight + h.actualBoundingBoxLeft),
		u = Math.ceil(h.actualBoundingBoxAscent + h.actualBoundingBoxDescent),
		f = 2,
		m = h.actualBoundingBoxLeft + f,
		c = h.actualBoundingBoxAscent + f;
	((d += f + f),
		(u += f + f),
		(n = new OffscreenCanvas(d, u)),
		(s = n.getContext("2d")),
		(s.font = l),
		(s.fillStyle = t),
		s.fillText(r, m, c));
	var M = 1 / a;
	return {
		type: "bitmap",
		bitmap: n.transferToImageBitmap(),
		matrix: [M, 0, 0, M, (-d * M) / 2, (-u * M) / 2],
	};
});
/** @line 811 */
(function (t) {
	var e,
		a = 1,
		n = "#000000",
		r =
			'"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';
	"string" == typeof t
		? (e = t)
		: ((e = t.text),
			(a = "scalar" in t ? t.scalar : a),
			(r = "fontFamily" in t ? t.fontFamily : r),
			(n = "color" in t ? t.color : n));
	var o = 10 * a,
		i = "" + o + "px " + r,
		l = new OffscreenCanvas(o, o),
		s = l.getContext("2d");
	s.font = i;
	var c = s.measureText(e),
		h = Math.ceil(c.actualBoundingBoxRight + c.actualBoundingBoxLeft),
		f = Math.ceil(c.actualBoundingBoxAscent + c.actualBoundingBoxDescent),
		u = c.actualBoundingBoxLeft + 2,
		d = c.actualBoundingBoxAscent + 2;
	((h += 4),
		(f += 4),
		((s = (l = new OffscreenCanvas(h, f)).getContext("2d")).font = i),
		(s.fillStyle = n),
		s.fillText(e, u, d));
	var m = 1 / a;
	return {
		type: "bitmap",
		bitmap: l.transferToImageBitmap(),
		matrix: [m, 0, 0, m, (-h * m) / 2, (-f * m) / 2],
	};
});
