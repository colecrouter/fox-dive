// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package msgpackr
 * @version 2.1.4
 * @source https://unpkg.com/msgpackr@2.1.4/iterators.js
 * @license MIT
 */
/** @line 12 */
(function packIter(objectIterator, options = {}) {
	if (!objectIterator || typeof objectIterator !== "object") {
		throw new Error(
			"first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable",
		);
	} else if (typeof objectIterator[Symbol.iterator] === "function") {
		return packIterSync(objectIterator, options);
	} else if (
		typeof objectIterator.then === "function" ||
		typeof objectIterator[Symbol.asyncIterator] === "function"
	) {
		return packIterAsync(objectIterator, options);
	} else {
		throw new Error(
			"first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise",
		);
	}
});
/** @line 12 */
(function Pr(t, e = {}) {
	if (!t || typeof t != "object")
		throw new Error(
			"first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable",
		);
	if (typeof t[Symbol.iterator] == "function") return Rr(t, e);
	if (typeof t.then == "function" || typeof t[Symbol.asyncIterator] == "function") return Nr(t, e);
	throw new Error(
		"first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise",
	);
});
/** @line 12 */
(function (e, t = {}) {
	if (e && "object" == typeof e)
		if ("function" == typeof e[Symbol.iterator])
			return (function* (e, t) {
				let r = new eV(t);
				for (let t of e) yield r.pack(t);
			})(e, t);
		else if ("function" == typeof e.then || "function" == typeof e[Symbol.asyncIterator])
			return (async function* (e, t) {
				let r = new eV(t);
				for await (let t of e) yield r.pack(t);
			})(e, t);
		else
			throw Error(
				"first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise",
			);
	throw Error(
		"first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable",
	);
});
/** @line 47 */
(function unpackIter(bufferIterator, options = {}) {
	if (!bufferIterator || typeof bufferIterator !== "object") {
		throw new Error(
			"first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise",
		);
	}
	const state = {
		unpackr: streamUnpackr(new Unpackr(options)),
		maxIncompleteBufferSize:
			options.maxIncompleteBufferSize !== void 0
				? options.maxIncompleteBufferSize
				: DEFAULT_MAX_INCOMPLETE_BUFFER_SIZE,
	};
	let fatalError;
	const parser = (chunk) => {
		try {
			return unpackChunk(state, chunk);
		} catch (error) {
			fatalError = error;
			return error.values || [];
		}
	};
	if (typeof bufferIterator[Symbol.iterator] === "function") {
		return (function* iter() {
			for (const value of bufferIterator) {
				yield* parser(value);
				if (fatalError) throw fatalError;
			}
			if (state.incompleteBuffer) throw endOfInput();
		})();
	} else if (typeof bufferIterator[Symbol.asyncIterator] === "function") {
		return (async function* iter() {
			for await (const value of bufferIterator) {
				yield* parser(value);
				if (fatalError) throw fatalError;
			}
			if (state.incompleteBuffer) throw endOfInput();
		})();
	}
});
/** @line 47 */
(function Fr(t, e = {}) {
	if (!t || typeof t != "object")
		throw new Error(
			"first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise",
		);
	let n = {
			unpackr: Cr(new re(e)),
			maxIncompleteBufferSize:
				e.maxIncompleteBufferSize !== void 0 ? e.maxIncompleteBufferSize : Dr,
		},
		r,
		s = (i) => {
			try {
				return vr(n, i);
			} catch (u) {
				return ((r = u), u.values || []);
			}
		};
	if (typeof t[Symbol.iterator] == "function")
		return (function* () {
			for (let u of t) if ((yield* s(u), r)) throw r;
			if (n.incompleteBuffer) throw dr();
		})();
	if (typeof t[Symbol.asyncIterator] == "function")
		return (async function* () {
			for await (let u of t) if ((yield* s(u), r)) throw r;
			if (n.incompleteBuffer) throw dr();
		})();
});
/** @line 47 */
(function (e, t = {}) {
	var r;
	let n;
	if (!e || "object" != typeof e)
		throw Error(
			"first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise",
		);
	let i = {
			unpackr: ((r = new j(t)).structures || (r.structures = []), r),
			maxIncompleteBufferSize:
				void 0 !== t.maxIncompleteBufferSize ? t.maxIncompleteBufferSize : 0x4000000,
		},
		s = (e) => {
			try {
				return (function (e, t) {
					if (0 === t.length) return [];
					let r = t,
						n = 0;
					if (e.incompleteBuffer) {
						if (!(ArrayBuffer.isView(t) && 1 === t.BYTES_PER_ELEMENT))
							throw TypeError("Chunk must be a Uint8Array or Buffer");
						let i = e.incompleteLength + t.length;
						if (i < e.incompleteNeeded && i > e.maxIncompleteBufferSize)
							throw ((e.incompleteBuffer = null), Error("Maximum incomplete buffer size exceeded"));
						if (
							((function (e, t, r) {
								let n = e.incompleteBuffer;
								if (r > n.length) {
									let t = Buffer.allocUnsafe(
										Math.max(r, Math.min(2 * n.length, e.maxIncompleteBufferSize)),
									);
									(t.fill(0, r), n.copy(t, 0, 0, e.incompleteLength), (n = e.incompleteBuffer = t));
								}
								(n.set(t, e.incompleteLength), (e.incompleteLength = r));
							})(e, t, i),
							i < e.incompleteNeeded)
						)
							return [];
						r = e.incompleteBuffer.subarray(0, i);
						let s = e.incompleteScanner;
						if (s) {
							let t;
							try {
								t = s.scan(e.incompleteBuffer, i);
							} catch (t) {
								throw (
									(e.incompleteBuffer = null),
									"object" == typeof t && null !== t
										? t
										: Error("Unpacking failed with a thrown non-object value", { cause: t })
								);
							}
							if (!t) {
								if (((e.incompleteNeeded = s.neededLength), i > e.maxIncompleteBufferSize))
									throw (
										(e.incompleteBuffer = null), Error("Maximum incomplete buffer size exceeded")
									);
								return [];
							}
							s.unframeable || (n = s.position);
						}
						e.incompleteBuffer = null;
					}
					try {
						return n
							? ew.unpackFragmented(e.unpackr, r, n, e.incompleteScanner.extensions)
							: e.unpackr.unpackMultiple(r);
					} catch (i) {
						if (!i.incomplete) throw i;
						try {
							((function (e, t, r, n) {
								if (t.length > e.maxIncompleteBufferSize)
									throw Error("Maximum incomplete buffer size exceeded");
								((e.incompleteBuffer = r ? Buffer.from(t) : t),
									(e.incompleteLength = t.length),
									(e.incompleteNeeded = t.length + (n || 1)));
								let i = e.unpackr;
								i._readStruct && t[0] >= 32 && t[0] < 64
									? (e.incompleteScanner = null)
									: (e.incompleteScanner || (e.incompleteScanner = new e3(i)),
										e.incompleteScanner.reset());
							})(e, r.subarray(i.lastPosition), r === t, i.missingBytes),
								n && 0 === i.lastPosition && (e.incompleteScanner = null));
						} catch (e) {
							throw ((e.values = i.values), e);
						}
						return i.values || [];
					}
				})(i, e);
			} catch (e) {
				return ((n = e), e.values || []);
			}
		};
	return "function" == typeof e[Symbol.iterator]
		? (function* () {
				for (let t of e) if ((yield* s(t), n)) throw n;
				if (i.incompleteBuffer) throw e5();
			})()
		: "function" == typeof e[Symbol.asyncIterator]
			? (async function* () {
					for await (let t of e) if ((yield* s(t), n)) throw n;
					if (i.incompleteBuffer) throw e5();
				})()
			: void 0;
});
/** @line 57 */
(e) => {
	try {
		return (function (e, t) {
			if (0 === t.length) return [];
			let r = t,
				n = 0;
			if (e.incompleteBuffer) {
				if (!(ArrayBuffer.isView(t) && 1 === t.BYTES_PER_ELEMENT))
					throw TypeError("Chunk must be a Uint8Array or Buffer");
				let i = e.incompleteLength + t.length;
				if (i < e.incompleteNeeded && i > e.maxIncompleteBufferSize)
					throw ((e.incompleteBuffer = null), Error("Maximum incomplete buffer size exceeded"));
				if (
					((function (e, t, r) {
						let n = e.incompleteBuffer;
						if (r > n.length) {
							let t = Buffer.allocUnsafe(
								Math.max(r, Math.min(2 * n.length, e.maxIncompleteBufferSize)),
							);
							(t.fill(0, r), n.copy(t, 0, 0, e.incompleteLength), (n = e.incompleteBuffer = t));
						}
						(n.set(t, e.incompleteLength), (e.incompleteLength = r));
					})(e, t, i),
					i < e.incompleteNeeded)
				)
					return [];
				r = e.incompleteBuffer.subarray(0, i);
				let s = e.incompleteScanner;
				if (s) {
					let t;
					try {
						t = s.scan(e.incompleteBuffer, i);
					} catch (t) {
						throw (
							(e.incompleteBuffer = null),
							"object" == typeof t && null !== t
								? t
								: Error("Unpacking failed with a thrown non-object value", { cause: t })
						);
					}
					if (!t) {
						if (((e.incompleteNeeded = s.neededLength), i > e.maxIncompleteBufferSize))
							throw ((e.incompleteBuffer = null), Error("Maximum incomplete buffer size exceeded"));
						return [];
					}
					s.unframeable || (n = s.position);
				}
				e.incompleteBuffer = null;
			}
			try {
				return n
					? ew.unpackFragmented(e.unpackr, r, n, e.incompleteScanner.extensions)
					: e.unpackr.unpackMultiple(r);
			} catch (i) {
				if (!i.incomplete) throw i;
				try {
					((function (e, t, r, n) {
						if (t.length > e.maxIncompleteBufferSize)
							throw Error("Maximum incomplete buffer size exceeded");
						((e.incompleteBuffer = r ? Buffer.from(t) : t),
							(e.incompleteLength = t.length),
							(e.incompleteNeeded = t.length + (n || 1)));
						let i = e.unpackr;
						i._readStruct && t[0] >= 32 && t[0] < 64
							? (e.incompleteScanner = null)
							: (e.incompleteScanner || (e.incompleteScanner = new e3(i)),
								e.incompleteScanner.reset());
					})(e, r.subarray(i.lastPosition), r === t, i.missingBytes),
						n && 0 === i.lastPosition && (e.incompleteScanner = null));
				} catch (e) {
					throw ((e.values = i.values), e);
				}
				return i.values || [];
			}
		})(i, e);
	} catch (e) {
		return ((n = e), e.values || []);
	}
};
/** @line 90 */
(function unpackChunk(state, chunk) {
	if (chunk.length === 0) return [];
	let source = chunk;
	let scannedEnd = 0;
	if (state.incompleteBuffer) {
		if (!(ArrayBuffer.isView(chunk) && chunk.BYTES_PER_ELEMENT === 1))
			throw new TypeError("Chunk must be a Uint8Array or Buffer");
		const length = state.incompleteLength + chunk.length;
		if (length < state.incompleteNeeded && length > state.maxIncompleteBufferSize) {
			state.incompleteBuffer = null;
			throw new Error("Maximum incomplete buffer size exceeded");
		}
		holdIncomplete(state, chunk, length);
		if (length < state.incompleteNeeded) return [];
		source = state.incompleteBuffer.subarray(0, length);
		const scanner = state.incompleteScanner;
		if (scanner) {
			let complete;
			try {
				complete = scanner.scan(state.incompleteBuffer, length);
			} catch (error) {
				state.incompleteBuffer = null;
				throw typeof error === "object" && error !== null
					? error
					: new Error("Unpacking failed with a thrown non-object value", { cause: error });
			}
			if (!complete) {
				state.incompleteNeeded = scanner.neededLength;
				if (length > state.maxIncompleteBufferSize) {
					state.incompleteBuffer = null;
					throw new Error("Maximum incomplete buffer size exceeded");
				}
				return [];
			}
			if (!scanner.unframeable) scannedEnd = scanner.position;
		}
		state.incompleteBuffer = null;
	}
	try {
		return scannedEnd
			? _stream.unpackFragmented(
					state.unpackr,
					source,
					scannedEnd,
					state.incompleteScanner.extensions,
				)
			: state.unpackr.unpackMultiple(source);
	} catch (error) {
		if (!error.incomplete) throw error;
		try {
			holdRemainder(
				state,
				source.subarray(error.lastPosition),
				source === chunk,
				error.missingBytes,
			);
			if (scannedEnd && error.lastPosition === 0) state.incompleteScanner = null;
		} catch (holdError) {
			holdError.values = error.values;
			throw holdError;
		}
		return error.values || [];
	}
});
/** @line 90 */
(function vr(t, e) {
	if (e.length === 0) return [];
	let n = e,
		r = 0;
	if (t.incompleteBuffer) {
		if (!(ArrayBuffer.isView(e) && e.BYTES_PER_ELEMENT === 1))
			throw new TypeError("Chunk must be a Uint8Array or Buffer");
		let s = t.incompleteLength + e.length;
		if (s < t.incompleteNeeded && s > t.maxIncompleteBufferSize)
			throw ((t.incompleteBuffer = null), new Error("Maximum incomplete buffer size exceeded"));
		if ((zr(t, e, s), s < t.incompleteNeeded)) return [];
		n = t.incompleteBuffer.subarray(0, s);
		let i = t.incompleteScanner;
		if (i) {
			let u;
			try {
				u = i.scan(t.incompleteBuffer, s);
			} catch (d) {
				throw (
					(t.incompleteBuffer = null),
					typeof d == "object" && d !== null
						? d
						: new Error("Unpacking failed with a thrown non-object value", { cause: d })
				);
			}
			if (!u) {
				if (((t.incompleteNeeded = i.neededLength), s > t.maxIncompleteBufferSize))
					throw ((t.incompleteBuffer = null), new Error("Maximum incomplete buffer size exceeded"));
				return [];
			}
			i.unframeable || (r = i.position);
		}
		t.incompleteBuffer = null;
	}
	try {
		return r
			? Ee.unpackFragmented(t.unpackr, n, r, t.incompleteScanner.extensions)
			: t.unpackr.unpackMultiple(n);
	} catch (s) {
		if (!s.incomplete) throw s;
		try {
			(jr(t, n.subarray(s.lastPosition), n === e, s.missingBytes),
				r && s.lastPosition === 0 && (t.incompleteScanner = null));
		} catch (i) {
			throw ((i.values = s.values), i);
		}
		return s.values || [];
	}
});
/** @line 152 */
(function holdRemainder(state, remainder, borrowed, missingBytes) {
	if (remainder.length > state.maxIncompleteBufferSize)
		throw new Error("Maximum incomplete buffer size exceeded");
	state.incompleteBuffer = borrowed ? Buffer.from(remainder) : remainder;
	state.incompleteLength = remainder.length;
	state.incompleteNeeded = remainder.length + (missingBytes || 1);
	const unpackr = state.unpackr;
	if (unpackr._readStruct && remainder[0] >= 32 && remainder[0] < 64) {
		state.incompleteScanner = null;
	} else {
		if (!state.incompleteScanner) state.incompleteScanner = new StructureScanner(unpackr);
		state.incompleteScanner.reset();
	}
});
/** @line 152 */
(function jr(t, e, n, r) {
	if (e.length > t.maxIncompleteBufferSize)
		throw new Error("Maximum incomplete buffer size exceeded");
	((t.incompleteBuffer = n ? Buffer.from(e) : e),
		(t.incompleteLength = e.length),
		(t.incompleteNeeded = e.length + (r || 1)));
	let s = t.unpackr;
	s._readStruct && e[0] >= 32 && e[0] < 64
		? (t.incompleteScanner = null)
		: (t.incompleteScanner || (t.incompleteScanner = new Ze(s)), t.incompleteScanner.reset());
});
/** @line 152 */
(function (e, t, r, n) {
	if (t.length > e.maxIncompleteBufferSize) throw Error("Maximum incomplete buffer size exceeded");
	((e.incompleteBuffer = r ? Buffer.from(t) : t),
		(e.incompleteLength = t.length),
		(e.incompleteNeeded = t.length + (n || 1)));
	let i = e.unpackr;
	i._readStruct && t[0] >= 32 && t[0] < 64
		? (e.incompleteScanner = null)
		: (e.incompleteScanner || (e.incompleteScanner = new e3(i)), e.incompleteScanner.reset());
});
/** @line 168 */
(function holdIncomplete(state, chunk, length) {
	let buffer = state.incompleteBuffer;
	if (length > buffer.length) {
		const grown = Buffer.allocUnsafe(
			Math.max(length, Math.min(buffer.length * 2, state.maxIncompleteBufferSize)),
		);
		grown.fill(0, length);
		buffer.copy(grown, 0, 0, state.incompleteLength);
		buffer = state.incompleteBuffer = grown;
	}
	buffer.set(chunk, state.incompleteLength);
	state.incompleteLength = length;
});
/** @line 168 */
(function zr(t, e, n) {
	let r = t.incompleteBuffer;
	if (n > r.length) {
		let s = Buffer.allocUnsafe(Math.max(n, Math.min(r.length * 2, t.maxIncompleteBufferSize)));
		(s.fill(0, n), r.copy(s, 0, 0, t.incompleteLength), (r = t.incompleteBuffer = s));
	}
	(r.set(e, t.incompleteLength), (t.incompleteLength = n));
});
/**
 * @package msgpackr
 * @version 2.1.4
 * @source https://unpkg.com/msgpackr@2.1.4/pack.js
 * @license MIT
 */
/** @line 22 */
(class extends Object {
	constructor(options) {
		super(options);
		this.offset = 0;
		let typeBuffer;
		let start;
		let hasSharedUpdate;
		let structures;
		let referenceMap2;
		let encodeUtf8 = ByteArray.prototype.utf8Write
			? function (string, position3) {
					return target.utf8Write(string, position3, target.byteLength - position3);
				}
			: textEncoder && textEncoder.encodeInto
				? function (string, position3) {
						return textEncoder.encodeInto(string, target.subarray(position3)).written;
					}
				: false;
		let packr = this;
		if (!options) options = {};
		let isSequential = options && options.sequential;
		let hasSharedStructures = options.structures || options.saveStructures;
		let maxSharedStructures = options.maxSharedStructures;
		if (maxSharedStructures == null) maxSharedStructures = hasSharedStructures ? 32 : 0;
		if (maxSharedStructures > 8160) throw new Error("Maximum maxSharedStructure is 8160");
		if (options.structuredClone && options.moreTypes == void 0) {
			this.moreTypes = true;
		}
		let maxOwnStructures = options.maxOwnStructures;
		if (maxOwnStructures == null) maxOwnStructures = hasSharedStructures ? 32 : 64;
		if (!this.structures && options.useRecords != false) this.structures = [];
		let useTwoByteRecords = maxSharedStructures > 32 || maxOwnStructures + maxSharedStructures > 64;
		let sharedLimitId = maxSharedStructures + 64;
		let maxStructureId = maxSharedStructures + maxOwnStructures + 64;
		if (maxStructureId > 8256) {
			throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
		}
		let recordIdsToRemove = [];
		let transitionsCount = 0;
		let serializationsSinceTransitionRebuild = 0;
		let instancePacking = false;
		let reentrantDepth = 0;
		let pendingNestedStructures = null;
		this.pack = this.encode = function (value, encodeOptions) {
			if (packing) {
				return saveState2(value, encodeOptions);
			}
			if (!target) {
				target = new ByteArrayAllocate(8192);
				targetView = target.dataView || (target.dataView = new DataView(target.buffer, 0, 8192));
				position2 = 0;
			}
			safeEnd = target.length - 10;
			if (safeEnd - position2 < 2048) {
				target = new ByteArrayAllocate(target.length);
				targetView =
					target.dataView || (target.dataView = new DataView(target.buffer, 0, target.length));
				safeEnd = target.length - 10;
				position2 = 0;
			} else position2 = (position2 + 7) & 2147483640;
			start = position2;
			if (encodeOptions & RESERVE_START_SPACE) position2 += encodeOptions & 255;
			referenceMap2 = packr.structuredClone ? /* @__PURE__ */ new Map() : null;
			if (packr.bundleStrings && typeof value !== "string") {
				bundledStrings2 = [];
				bundledStrings2.size = Infinity;
			} else bundledStrings2 = null;
			structures = packr.structures;
			if (structures) {
				if (structures.uninitialized) structures = packr._mergeStructures(packr.getStructures());
				let sharedLength = structures.sharedLength || 0;
				if (sharedLength > maxSharedStructures) {
					throw new Error(
						"Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " +
							structures.sharedLength,
					);
				}
				if (!structures.transitions) {
					rebuildTransitions(
						reentrantDepth && packr.saveStructures
							? Math.min(sharedLength, packr.lastNamedStructuresLength || 0)
							: sharedLength,
					);
					if (!reentrantDepth) packr.lastNamedStructuresLength = sharedLength;
				}
				if (!isSequential || !(structures.nextId >= sharedLength + 64)) {
					structures.nextId = sharedLength + 64;
				}
			}
			if (hasSharedUpdate) hasSharedUpdate = false;
			if (!reentrantDepth && pendingNestedStructures) pendingNestedStructures = null;
			let encodingError;
			packing = true;
			instancePacking = true;
			try {
				if (
					packr._writeStruct &&
					!(reentrantDepth && packr.saveStructures) &&
					value &&
					typeof value === "object"
				) {
					if (value.constructor === Object) writeStruct(value);
					else if (
						value.constructor !== Map &&
						!Array.isArray(value) &&
						!extensionClasses.some((extClass) => value instanceof extClass)
					) {
						writeStruct(packr.useToJSON !== false && value.toJSON ? value.toJSON() : value);
					} else pack2(value);
				} else pack2(value);
				let lastBundle = bundledStrings2;
				if (bundledStrings2) writeBundles(start, pack2, 0);
				if (referenceMap2 && referenceMap2.idsToInsert) {
					let idsToInsert = referenceMap2.idsToInsert.sort((a, b) =>
						a.offset > b.offset ? 1 : -1,
					);
					let i = idsToInsert.length;
					let incrementPosition = -1;
					while (lastBundle && i > 0) {
						let insertionPoint = idsToInsert[--i].offset + start;
						if (insertionPoint < lastBundle.stringsPosition + start && incrementPosition === -1)
							incrementPosition = 0;
						if (insertionPoint > lastBundle.position + start) {
							if (incrementPosition >= 0) incrementPosition += 6;
						} else {
							if (incrementPosition >= 0) {
								targetView.setUint32(
									lastBundle.position + start,
									targetView.getUint32(lastBundle.position + start) + incrementPosition,
								);
								incrementPosition = -1;
							}
							lastBundle = lastBundle.previous;
							i++;
						}
					}
					if (incrementPosition >= 0 && lastBundle) {
						targetView.setUint32(
							lastBundle.position + start,
							targetView.getUint32(lastBundle.position + start) + incrementPosition,
						);
					}
					position2 += idsToInsert.length * 6;
					if (position2 > safeEnd) makeRoom(position2);
					packr.offset = position2;
					let serialized = insertIds(target.subarray(start, position2), idsToInsert);
					referenceMap2 = null;
					return serialized;
				}
				packr.offset = position2;
				if (encodeOptions & REUSE_BUFFER_MODE) {
					target.start = start;
					target.end = position2;
					return target;
				}
				return target.subarray(start, position2);
			} catch (error) {
				encodingError = error;
				throw error;
			} finally {
				instancePacking = false;
				if (structures) {
					resetStructures();
					if (pendingNestedStructures && !reentrantDepth) {
						let toPromote = pendingNestedStructures;
						pendingNestedStructures = null;
						if (!encodingError && packr.saveStructures) {
							let sharedLength = structures.sharedLength || 0;
							if (!structures.transitions) rebuildTransitions(sharedLength);
							for (
								let i = 0, l = toPromote.length;
								i < l && sharedLength < maxSharedStructures;
								i++
							) {
								let keys = toPromote[i];
								let nextTransition,
									transition = structures.transitions;
								for (let j = 0, kl = keys.length; j < kl; j++) {
									let key = keys[j];
									nextTransition = transition[key];
									if (!nextTransition)
										nextTransition = transition[key] = /* @__PURE__ */ Object.create(null);
									transition = nextTransition;
								}
								if (!transition[RECORD_SYMBOL]) {
									let recordId = sharedLength + 64;
									keys.highByte = recordId >= 96 && useTwoByteRecords ? (recordId - 96) >> 5 : -1;
									keys.isShared = true;
									transition[RECORD_SYMBOL] = recordId;
									transition.__keys__ = keys;
									structures[sharedLength++] = keys;
									structures.sharedLength = sharedLength;
									hasSharedUpdate = true;
								}
							}
							if (!isSequential || !(structures.nextId >= sharedLength + 64))
								structures.nextId = sharedLength + 64;
						}
					}
					if (hasSharedUpdate && !reentrantDepth && packr.saveStructures) {
						let sharedLength = structures.sharedLength || 0;
						let returnBuffer = target.subarray(start, position2);
						if (!encodingError) {
							let saveSucceeded = false;
							try {
								let newSharedData = (packr._prepareStructures || prepareStructures)(
									structures,
									packr,
								);
								if (packr.saveStructures(newSharedData, newSharedData.isCompatible) === false) {
									structures.uninitialized = true;
									saveSucceeded = true;
									packing = false;
									return packr.pack(value, encodeOptions);
								}
								saveSucceeded = true;
							} finally {
								packing = false;
								if (!saveSucceeded) {
									structures = packr.structures;
									if (packr.getStructures) structures.uninitialized = true;
									structures.length = structures.sharedLength =
										packr.lastNamedStructuresLength || 0;
									structures.transitions = null;
								}
							}
							packr.lastNamedStructuresLength = sharedLength;
							if (target.length > 1073741824) target = null;
							return returnBuffer;
						}
						if (packr.getStructures) structures.uninitialized = true;
						structures.length = structures.sharedLength = packr.lastNamedStructuresLength || 0;
						structures.transitions = null;
					}
				}
				packing = false;
				if (target.length > 1073741824) target = null;
				if (encodeOptions & RESET_BUFFER_MODE) position2 = start;
			}
		};
		const rebuildTransitions = (sharedLength) => {
			structures.transitions = /* @__PURE__ */ Object.create(null);
			for (let i = 0; i < sharedLength; i++) {
				let keys = structures[i];
				if (!keys) continue;
				let nextTransition,
					transition = structures.transitions;
				for (let j = 0, l = keys.length; j < l; j++) {
					let key = keys[j];
					nextTransition = transition[key];
					if (!nextTransition) {
						nextTransition = transition[key] = /* @__PURE__ */ Object.create(null);
					}
					transition = nextTransition;
				}
				transition[RECORD_SYMBOL] = i + 64;
			}
		};
		const saveState2 = (value, encodeOptions) => {
			let savedTarget = target;
			let savedTargetView = targetView;
			let savedPosition = position2;
			let savedSafeEnd = safeEnd;
			let savedBundledStrings = bundledStrings2;
			let savedStart = start;
			let savedReferenceMap = referenceMap2;
			let savedHasSharedUpdate = hasSharedUpdate;
			let wasInstancePacking = instancePacking;
			let savedStructures,
				savedTransitions,
				savedNextId,
				savedNextOwnId,
				savedRecordIdsToRemove,
				savedRecordIds,
				savedOwnStructures,
				savedSharedLength,
				savedLastNamedLength,
				savedUnsavedShared,
				savedTransitionsCount,
				savedPendingNestedLen;
			let nestedSucceeded = false;
			if (wasInstancePacking) {
				savedPendingNestedLen = pendingNestedStructures ? pendingNestedStructures.length : 0;
				reentrantDepth++;
			}
			try {
				if (wasInstancePacking && structures) {
					savedStructures = structures;
					savedTransitions = structures.transitions;
					savedNextId = structures.nextId;
					savedNextOwnId = structures.nextOwnId;
					savedLastNamedLength = packr.lastNamedStructuresLength;
					savedSharedLength = structures.sharedLength || 0;
					savedOwnStructures = structures.slice(savedSharedLength);
					savedRecordIdsToRemove = recordIdsToRemove;
					savedRecordIds = [];
					for (let i = 0, l = recordIdsToRemove.length; i < l; i++) {
						let transition = recordIdsToRemove[i];
						let recordId = transition[RECORD_SYMBOL];
						savedRecordIds[i] = recordId;
						transition[RECORD_SYMBOL] = 0;
						if (recordId >= savedSharedLength + 64 && transition.__keys__)
							savedOwnStructures[recordId - savedSharedLength - 64] = transition.__keys__;
					}
					recordIdsToRemove = [];
					if (savedHasSharedUpdate && packr.saveStructures && savedTransitions) {
						savedUnsavedShared = [];
						for (let i = savedLastNamedLength || 0; i < savedSharedLength; i++) {
							let keys = structures[i];
							if (!keys) continue;
							let transition = savedTransitions;
							for (let j = 0, l = keys.length; j < l && transition; j++) {
								transition = transition[keys[j]];
							}
							if (transition && transition[RECORD_SYMBOL] === i + 64) {
								savedUnsavedShared.push(transition, i + 64, transition.__keys__);
								transition[RECORD_SYMBOL] = 0;
								transition.__keys__ = null;
							}
						}
					}
					structures.length = savedSharedLength;
					structures.nextId = savedSharedLength + 64;
					structures.nextOwnId = void 0;
					savedTransitionsCount = transitionsCount;
					transitionsCount = 0;
				}
				target = null;
				packing = false;
				instancePacking = false;
				let result = packr.pack(value, encodeOptions);
				nestedSucceeded = true;
				return result;
			} finally {
				if (!nestedSucceeded && wasInstancePacking && pendingNestedStructures)
					pendingNestedStructures.length = savedPendingNestedLen;
				packing = true;
				instancePacking = wasInstancePacking;
				target = savedTarget;
				targetView = savedTargetView;
				position2 = savedPosition;
				safeEnd = savedSafeEnd;
				bundledStrings2 = savedBundledStrings;
				start = savedStart;
				referenceMap2 = savedReferenceMap;
				if (wasInstancePacking) {
					reentrantDepth--;
					hasSharedUpdate = savedHasSharedUpdate || hasSharedUpdate;
					structures = packr.structures;
					if (structures && savedOwnStructures) {
						if (recordIdsToRemove !== savedRecordIdsToRemove) {
							for (let i = 0, l = recordIdsToRemove.length; i < l; i++) {
								recordIdsToRemove[i][RECORD_SYMBOL] = 0;
							}
						}
						let currentSharedLength = structures.sharedLength || 0;
						if (structures !== savedStructures) {
							if (savedHasSharedUpdate || savedOwnStructures.length > 0) {
								for (let i = 0; i < savedSharedLength; i++) {
									if (savedStructures[i] !== void 0) structures[i] = savedStructures[i];
								}
								currentSharedLength =
									structures.sharedLength =
									structures.length =
										savedSharedLength;
								packr.lastNamedStructuresLength = savedLastNamedLength;
							} else if (!reentrantDepth && !hasSharedUpdate) {
								packr.lastNamedStructuresLength = currentSharedLength;
							}
						}
						structures.length = Math.max(
							currentSharedLength,
							savedSharedLength + savedOwnStructures.length,
						);
						for (
							let i = Math.max(0, currentSharedLength - savedSharedLength),
								l = savedOwnStructures.length;
							i < l;
							i++
						) {
							if (savedOwnStructures[i] !== void 0)
								structures[savedSharedLength + i] = savedOwnStructures[i];
						}
						if (structures.transitions !== savedTransitions || structures !== savedStructures) {
							if (
								structures === savedStructures &&
								!structures.transitions &&
								currentSharedLength === savedSharedLength
							) {
								structures.transitions = savedTransitions;
							} else {
								rebuildTransitions(
									reentrantDepth && packr.saveStructures
										? Math.min(currentSharedLength, packr.lastNamedStructuresLength || 0)
										: currentSharedLength,
								);
								savedUnsavedShared = null;
								savedRecordIdsToRemove = [];
								savedRecordIds = [];
								for (
									let i = Math.max(0, currentSharedLength - savedSharedLength),
										l = savedOwnStructures.length;
									i < l;
									i++
								) {
									let keys = savedOwnStructures[i];
									if (!keys) continue;
									let nextTransition,
										transition = structures.transitions;
									for (let j = 0, kl = keys.length; j < kl; j++) {
										let key = keys[j];
										nextTransition = transition[key];
										if (!nextTransition)
											nextTransition = transition[key] = /* @__PURE__ */ Object.create(null);
										transition = nextTransition;
									}
									if (!transition[RECORD_SYMBOL]) {
										savedRecordIdsToRemove.push(transition);
										savedRecordIds.push(savedSharedLength + i + 64);
									}
								}
							}
						}
						if (savedUnsavedShared) {
							for (let i = 0, l = savedUnsavedShared.length; i < l; i += 3) {
								savedUnsavedShared[i][RECORD_SYMBOL] = savedUnsavedShared[i + 1];
								savedUnsavedShared[i].__keys__ = savedUnsavedShared[i + 2];
							}
						}
						recordIdsToRemove = savedRecordIdsToRemove;
						for (let i = 0, l = savedRecordIds.length; i < l; i++) {
							if (!recordIdsToRemove[i][RECORD_SYMBOL])
								recordIdsToRemove[i][RECORD_SYMBOL] = savedRecordIds[i];
						}
						structures.nextId = !(savedNextId >= currentSharedLength + 64)
							? currentSharedLength + 64
							: savedNextId;
						structures.nextOwnId = savedNextOwnId;
						if (savedTransitionsCount !== void 0) transitionsCount += savedTransitionsCount;
					}
				} else {
					hasSharedUpdate = savedHasSharedUpdate;
				}
			}
		};
		const resetStructures = () => {
			if (serializationsSinceTransitionRebuild < 10) serializationsSinceTransitionRebuild++;
			let sharedLength = structures.sharedLength || 0;
			if (structures.length > sharedLength && !isSequential) structures.length = sharedLength;
			if (transitionsCount > 1e4 && !reentrantDepth) {
				structures.transitions = null;
				serializationsSinceTransitionRebuild = 0;
				transitionsCount = 0;
				if (recordIdsToRemove.length > 0) recordIdsToRemove = [];
			} else if (recordIdsToRemove.length > 0 && !isSequential) {
				for (let i = 0, l = recordIdsToRemove.length; i < l; i++) {
					recordIdsToRemove[i][RECORD_SYMBOL] = 0;
				}
				recordIdsToRemove = [];
			}
		};
		const packArray = (value) => {
			var length = value.length;
			if (length < 16) {
				target[position2++] = 144 | length;
			} else if (length < 65536) {
				target[position2++] = 220;
				target[position2++] = length >> 8;
				target[position2++] = length & 255;
			} else {
				target[position2++] = 221;
				targetView.setUint32(position2, length);
				position2 += 4;
			}
			for (let i = 0; i < length; i++) {
				pack2(value[i]);
			}
		};
		const pack2 = (value) => {
			if (position2 > safeEnd) target = makeRoom(position2);
			var type = typeof value;
			var length;
			if (type === "string") {
				let strLength = value.length;
				if (bundledStrings2 && strLength >= 4 && strLength < 4096) {
					if ((bundledStrings2.size += strLength) > MAX_BUNDLE_SIZE) {
						let extStart;
						let maxBytes2 =
							(bundledStrings2[0] ? bundledStrings2[0].length * 3 + bundledStrings2[1].length : 0) +
							10;
						if (position2 + maxBytes2 > safeEnd) target = makeRoom(position2 + maxBytes2);
						let lastBundle;
						if (bundledStrings2.position) {
							lastBundle = bundledStrings2;
							target[position2] = 200;
							position2 += 3;
							target[position2++] = 98;
							extStart = position2 - start;
							position2 += 4;
							writeBundles(start, pack2, 0);
							targetView.setUint16(extStart + start - 3, position2 - start - extStart);
						} else {
							target[position2++] = 214;
							target[position2++] = 98;
							extStart = position2 - start;
							position2 += 4;
						}
						bundledStrings2 = ["", ""];
						bundledStrings2.previous = lastBundle;
						bundledStrings2.size = 0;
						bundledStrings2.position = extStart;
					}
					let twoByte = hasNonLatin.test(value);
					bundledStrings2[twoByte ? 0 : 1] += value;
					target[position2++] = 193;
					pack2(twoByte ? -strLength : strLength);
					return;
				}
				let headerSize;
				if (strLength < 32) {
					headerSize = 1;
				} else if (strLength < 256) {
					headerSize = 2;
				} else if (strLength < 65536) {
					headerSize = 3;
				} else {
					headerSize = 5;
				}
				let maxBytes = strLength * 3;
				if (position2 + maxBytes > safeEnd) target = makeRoom(position2 + maxBytes);
				if (strLength < 64 || !encodeUtf8) {
					let i,
						c1,
						c2,
						strPosition = position2 + headerSize;
					for (i = 0; i < strLength; i++) {
						c1 = value.charCodeAt(i);
						if (c1 < 128) {
							target[strPosition++] = c1;
						} else if (c1 < 2048) {
							target[strPosition++] = (c1 >> 6) | 192;
							target[strPosition++] = (c1 & 63) | 128;
						} else if (
							(c1 & 64512) === 55296 &&
							((c2 = value.charCodeAt(i + 1)) & 64512) === 56320
						) {
							c1 = 65536 + ((c1 & 1023) << 10) + (c2 & 1023);
							i++;
							target[strPosition++] = (c1 >> 18) | 240;
							target[strPosition++] = ((c1 >> 12) & 63) | 128;
							target[strPosition++] = ((c1 >> 6) & 63) | 128;
							target[strPosition++] = (c1 & 63) | 128;
						} else if ((c1 & 63488) === 55296) {
							target[strPosition++] = 239;
							target[strPosition++] = 191;
							target[strPosition++] = 189;
						} else {
							target[strPosition++] = (c1 >> 12) | 224;
							target[strPosition++] = ((c1 >> 6) & 63) | 128;
							target[strPosition++] = (c1 & 63) | 128;
						}
					}
					length = strPosition - position2 - headerSize;
				} else {
					length = encodeUtf8(value, position2 + headerSize);
				}
				if (length < 32) {
					target[position2++] = 160 | length;
				} else if (length < 256) {
					if (headerSize < 2) {
						target.copyWithin(position2 + 2, position2 + 1, position2 + 1 + length);
					}
					target[position2++] = 217;
					target[position2++] = length;
				} else if (length < 65536) {
					if (headerSize < 3) {
						target.copyWithin(position2 + 3, position2 + 2, position2 + 2 + length);
					}
					target[position2++] = 218;
					target[position2++] = length >> 8;
					target[position2++] = length & 255;
				} else {
					if (headerSize < 5) {
						target.copyWithin(position2 + 5, position2 + 3, position2 + 3 + length);
					}
					target[position2++] = 219;
					targetView.setUint32(position2, length);
					position2 += 4;
				}
				position2 += length;
			} else if (type === "number") {
				if (value >>> 0 === value) {
					if (
						value < 32 ||
						(value < 128 && this.useRecords === false) ||
						(value < 64 && !this._writeStruct)
					) {
						target[position2++] = value;
					} else if (value < 256) {
						target[position2++] = 204;
						target[position2++] = value;
					} else if (value < 65536) {
						target[position2++] = 205;
						target[position2++] = value >> 8;
						target[position2++] = value & 255;
					} else {
						target[position2++] = 206;
						targetView.setUint32(position2, value);
						position2 += 4;
					}
				} else if (value >> 0 === value) {
					if (value >= -32) {
						target[position2++] = 256 + value;
					} else if (value >= -128) {
						target[position2++] = 208;
						target[position2++] = value + 256;
					} else if (value >= -32768) {
						target[position2++] = 209;
						targetView.setInt16(position2, value);
						position2 += 2;
					} else {
						target[position2++] = 210;
						targetView.setInt32(position2, value);
						position2 += 4;
					}
				} else {
					let useFloat32;
					if ((useFloat32 = this.useFloat32) > 0 && value < 4294967296 && value >= -2147483648) {
						target[position2++] = 202;
						targetView.setFloat32(position2, value);
						let xShifted;
						if (
							useFloat32 < 4 || // this checks for rounding of numbers that were encoded in 32-bit float to nearest significant decimal digit that could be preserved
							(xShifted =
								value * mult10[((target[position2] & 127) << 1) | (target[position2 + 1] >> 7)]) >>
								0 ===
								xShifted
						) {
							position2 += 4;
							return;
						} else position2--;
					}
					target[position2++] = 203;
					targetView.setFloat64(position2, value);
					position2 += 8;
				}
			} else if (type === "object" || type === "function") {
				if (!value) target[position2++] = 192;
				else {
					if (referenceMap2) {
						let referee = referenceMap2.get(value);
						if (referee) {
							if (!referee.id) {
								let idsToInsert = referenceMap2.idsToInsert || (referenceMap2.idsToInsert = []);
								referee.id = idsToInsert.push(referee);
							}
							target[position2++] = 214;
							target[position2++] = 112;
							targetView.setUint32(position2, referee.id);
							position2 += 4;
							return;
						} else referenceMap2.set(value, { offset: position2 - start });
					}
					let constructor = value.constructor;
					if (constructor === Object) {
						writeObject(value);
					} else if (constructor === Array) {
						packArray(value);
					} else if (constructor === Map) {
						if (this.mapAsEmptyObject) target[position2++] = 128;
						else {
							length = value.size;
							if (length < 16) {
								target[position2++] = 128 | length;
							} else if (length < 65536) {
								target[position2++] = 222;
								target[position2++] = length >> 8;
								target[position2++] = length & 255;
							} else {
								target[position2++] = 223;
								targetView.setUint32(position2, length);
								position2 += 4;
							}
							for (let [key, entryValue] of value) {
								pack2(key);
								pack2(entryValue);
							}
						}
					} else {
						for (let i = 0, l = extensions.length; i < l; i++) {
							let extensionClass = extensionClasses[i];
							if (value instanceof extensionClass) {
								if (
									value.constructor !== extensionClass &&
									i >= l - builtInExtensionCount &&
									packr.useToJSON !== false &&
									value.toJSON !== void 0 &&
									value.toJSON !== dateToJSON &&
									!ArrayBuffer.isView(value)
								) {
									break;
								}
								let extension = extensions[i];
								if (extension.write) {
									if (extension.type) {
										target[position2++] = 212;
										target[position2++] = extension.type;
										target[position2++] = 0;
									}
									let writeResult = extension.write.call(this, value);
									if (writeResult === value) {
										if (Array.isArray(value)) {
											packArray(value);
										} else {
											writeObject(value);
										}
									} else {
										pack2(writeResult);
									}
									return;
								}
								let currentTarget = target;
								let currentTargetView = targetView;
								let currentPosition = position2;
								let currentBundledStrings = bundledStrings2;
								target = null;
								let result;
								try {
									result = extension.pack.call(
										this,
										value,
										(size) => {
											target = currentTarget;
											currentTarget = null;
											position2 += size;
											if (position2 > safeEnd) makeRoom(position2);
											return {
												target,
												targetView,
												position: position2 - size,
											};
										},
										pack2,
									);
								} finally {
									if (currentTarget) {
										target = currentTarget;
										targetView = currentTargetView;
										position2 = currentPosition;
										bundledStrings2 = currentBundledStrings;
										safeEnd = target.length - 10;
									}
								}
								if (result) {
									if (result.length + position2 > safeEnd) makeRoom(result.length + position2);
									position2 = writeExtensionData(result, target, position2, extension.type);
								}
								return;
							}
						}
						if (Array.isArray(value)) {
							packArray(value);
						} else {
							if (packr.useToJSON !== false && value.toJSON) {
								const json = value.toJSON();
								if (json !== value) return pack2(json);
							}
							if (type === "function")
								return pack2(this.writeFunction && this.writeFunction(value));
							writeObject(value);
						}
					}
				}
			} else if (type === "boolean") {
				target[position2++] = value ? 195 : 194;
			} else if (type === "bigint") {
				if (value < 9223372036854776e3 && value >= -9223372036854776e3) {
					target[position2++] = 211;
					targetView.setBigInt64(position2, value);
				} else if (value < 18446744073709552e3 && value > 0) {
					target[position2++] = 207;
					targetView.setBigUint64(position2, value);
				} else {
					if (this.largeBigIntToFloat) {
						target[position2++] = 203;
						targetView.setFloat64(position2, Number(value));
					} else if (this.largeBigIntToString) {
						return pack2(value.toString());
					} else if (this.useBigIntExtension || this.moreTypes) {
						let empty = value < 0 ? BigInt(-1) : BigInt(0);
						let array;
						if (value >> BigInt(65536) === empty) {
							let mask = BigInt(18446744073709552e3) - BigInt(1);
							let chunks = [];
							while (true) {
								chunks.push(value & mask);
								if (value >> BigInt(63) === empty) break;
								value >>= BigInt(64);
							}
							array = new Uint8Array(new BigUint64Array(chunks).buffer);
							array.reverse();
						} else {
							let invert = value < 0;
							let string = (invert ? ~value : value).toString(16);
							if (string.length % 2) {
								string = "0" + string;
							} else if (parseInt(string.charAt(0), 16) >= 8) {
								string = "00" + string;
							}
							if (hasNodeBuffer) {
								array = Buffer.from(string, "hex");
							} else {
								array = new Uint8Array(string.length / 2);
								for (let i = 0; i < array.length; i++) {
									array[i] = parseInt(string.slice(i * 2, i * 2 + 2), 16);
								}
							}
							if (invert) {
								for (let i = 0; i < array.length; i++) array[i] = ~array[i];
							}
						}
						if (array.length + position2 > safeEnd) makeRoom(array.length + position2);
						position2 = writeExtensionData(array, target, position2, 66);
						return;
					} else {
						throw new RangeError(
							value +
								" was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string",
						);
					}
				}
				position2 += 8;
			} else if (type === "undefined") {
				if (this.encodeUndefinedAsNil) target[position2++] = 192;
				else {
					target[position2++] = 212;
					target[position2++] = 0;
					target[position2++] = 0;
				}
			} else {
				throw new Error("Unknown type: " + type);
			}
		};
		const writePlainObject =
			this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues
				? (object) => {
						let keys;
						if (this.skipValues) {
							keys = [];
							for (let key2 in object) {
								if (
									(typeof object.hasOwnProperty !== "function" || object.hasOwnProperty(key2)) &&
									!this.skipValues.includes(object[key2])
								)
									keys.push(key2);
							}
						} else {
							keys = Object.keys(object);
						}
						let length = keys.length;
						if (length < 16) {
							target[position2++] = 128 | length;
						} else if (length < 65536) {
							target[position2++] = 222;
							target[position2++] = length >> 8;
							target[position2++] = length & 255;
						} else {
							target[position2++] = 223;
							targetView.setUint32(position2, length);
							position2 += 4;
						}
						let key;
						if (this.coercibleKeyAsNumber) {
							for (let i = 0; i < length; i++) {
								key = keys[i];
								let num = Number(key);
								pack2(isNaN(num) ? key : num);
								pack2(object[key]);
							}
						} else {
							for (let i = 0; i < length; i++) {
								pack2((key = keys[i]));
								pack2(object[key]);
							}
						}
					}
				: (object) => {
						target[position2++] = 222;
						let objectOffset = position2 - start;
						position2 += 2;
						let size = 0;
						for (let key in object) {
							if (typeof object.hasOwnProperty !== "function" || object.hasOwnProperty(key)) {
								pack2(key);
								pack2(object[key]);
								size++;
							}
						}
						if (size > 65535) {
							throw new Error(
								'Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object',
							);
						}
						target[objectOffset++ + start] = size >> 8;
						target[objectOffset + start] = size & 255;
					};
		const writeRecord =
			this.useRecords === false
				? writePlainObject
				: options.progressiveRecords && !useTwoByteRecords && maxOwnStructures > 0
					? // this is about 2% faster for highly stable structures, since it only requires one for-in loop (but much more expensive when new structure needs to be written)
						(object) => {
							let nextTransition,
								transition =
									structures.transitions ||
									(structures.transitions = /* @__PURE__ */ Object.create(null));
							let objectOffset = position2++ - start;
							let wroteKeys;
							for (let key in object) {
								if (typeof object.hasOwnProperty !== "function" || object.hasOwnProperty(key)) {
									nextTransition = transition[key];
									if (nextTransition) transition = nextTransition;
									else {
										let keys = Object.keys(object);
										let lastTransition = transition;
										transition = structures.transitions;
										let newTransitions = 0;
										for (let i = 0, l = keys.length; i < l; i++) {
											let key2 = keys[i];
											nextTransition = transition[key2];
											if (!nextTransition) {
												nextTransition = transition[key2] = /* @__PURE__ */ Object.create(null);
												newTransitions++;
											}
											transition = nextTransition;
										}
										if (objectOffset + start + 1 == position2) {
											position2--;
											newRecord(transition, keys, newTransitions);
										} else insertNewRecord(transition, keys, objectOffset, newTransitions);
										wroteKeys = true;
										transition = lastTransition[key];
									}
									pack2(object[key]);
								}
							}
							if (!wroteKeys) {
								let recordId = transition[RECORD_SYMBOL];
								if (recordId) target[objectOffset + start] = recordId;
								else insertNewRecord(transition, Object.keys(object), objectOffset, 0);
							}
						}
					: (object) => {
							let nextTransition,
								transition =
									structures.transitions ||
									(structures.transitions = /* @__PURE__ */ Object.create(null));
							let newTransitions = 0;
							for (let key in object)
								if (typeof object.hasOwnProperty !== "function" || object.hasOwnProperty(key)) {
									nextTransition = transition[key];
									if (!nextTransition) {
										nextTransition = transition[key] = /* @__PURE__ */ Object.create(null);
										newTransitions++;
									}
									transition = nextTransition;
								}
							let recordId = transition[RECORD_SYMBOL];
							if (recordId) {
								if (recordId >= 96 && useTwoByteRecords) {
									target[position2++] = ((recordId -= 96) & 31) + 96;
									target[position2++] = recordId >> 5;
								} else target[position2++] = recordId;
							} else if (
								newRecord(
									transition,
									transition.__keys__ || Object.keys(object),
									newTransitions,
								) === false
							) {
								return writePlainObject(object);
							}
							for (let key in object)
								if (typeof object.hasOwnProperty !== "function" || object.hasOwnProperty(key)) {
									pack2(object[key]);
								}
						};
		const checkUseRecords = typeof this.useRecords == "function" && this.useRecords;
		const writeObject = checkUseRecords
			? (object) => {
					checkUseRecords(object) ? writeRecord(object) : writePlainObject(object);
				}
			: writeRecord;
		const writeStruct = (object) => {
			let newPosition = packr._writeStruct(
				object,
				target,
				start,
				position2,
				structures,
				makeRoom,
				(value, newPosition2, notifySharedUpdate) => {
					if (notifySharedUpdate) return (hasSharedUpdate = true);
					position2 = newPosition2;
					let startTarget = target;
					pack2(value);
					resetStructures();
					if (startTarget !== target) {
						return { position: position2, targetView, target };
					}
					return position2;
				},
			);
			if (newPosition === 0) return writeObject(object);
			position2 = newPosition;
		};
		const makeRoom = (end) => {
			let newSize;
			if (end > 16777216) {
				if (end - start > MAX_BUFFER_SIZE)
					throw new Error("Packed buffer would be larger than maximum buffer size");
				newSize = Math.min(
					MAX_BUFFER_SIZE,
					Math.round(Math.max((end - start) * (end > 67108864 ? 1.25 : 2), 4194304) / 4096) * 4096,
				);
			} else newSize = ((Math.max((end - start) << 2, target.length - 1) >> 12) + 1) << 12;
			let newBuffer = new ByteArrayAllocate(newSize);
			targetView =
				newBuffer.dataView || (newBuffer.dataView = new DataView(newBuffer.buffer, 0, newSize));
			end = Math.min(end, target.length);
			if (target.copy) target.copy(newBuffer, 0, start, end);
			else newBuffer.set(target.slice(start, end));
			position2 -= start;
			start = 0;
			safeEnd = newBuffer.length - 10;
			return (target = newBuffer);
		};
		const newRecord = (transition, keys, newTransitions) => {
			let recordId = structures.nextId;
			if (!recordId) recordId = 64;
			if (
				recordId < sharedLimitId &&
				((reentrantDepth && this.saveStructures) ||
					(this.shouldShareStructure && !this.shouldShareStructure(keys)))
			) {
				if (
					reentrantDepth &&
					this.saveStructures &&
					!(this.shouldShareStructure && !this.shouldShareStructure(keys))
				)
					(pendingNestedStructures || (pendingNestedStructures = [])).push(keys);
				if (!maxOwnStructures) return false;
				recordId = structures.nextOwnId;
				if (!(recordId < maxStructureId)) recordId = sharedLimitId;
				structures.nextOwnId = recordId + 1;
			} else {
				if (recordId >= maxStructureId) {
					if (!maxOwnStructures) return false;
					recordId = sharedLimitId;
				}
				structures.nextId = recordId + 1;
			}
			let highByte = (keys.highByte =
				recordId >= 96 && useTwoByteRecords ? (recordId - 96) >> 5 : -1);
			transition[RECORD_SYMBOL] = recordId;
			transition.__keys__ = keys;
			structures[recordId - 64] = keys;
			if (recordId < sharedLimitId) {
				keys.isShared = true;
				structures.sharedLength = recordId - 63;
				hasSharedUpdate = true;
				if (highByte >= 0) {
					target[position2++] = (recordId & 31) + 96;
					target[position2++] = highByte;
				} else {
					target[position2++] = recordId;
				}
			} else {
				if (highByte >= 0) {
					target[position2++] = 213;
					target[position2++] = 114;
					target[position2++] = (recordId & 31) + 96;
					target[position2++] = highByte;
				} else {
					target[position2++] = 212;
					target[position2++] = 114;
					target[position2++] = recordId;
				}
				if (newTransitions)
					transitionsCount += serializationsSinceTransitionRebuild * newTransitions;
				if (recordIdsToRemove.length >= maxOwnStructures)
					recordIdsToRemove.shift()[RECORD_SYMBOL] = 0;
				recordIdsToRemove.push(transition);
				pack2(keys);
			}
		};
		const insertNewRecord = (transition, keys, insertionOffset, newTransitions) => {
			let mainTarget = target;
			let mainPosition = position2;
			let mainSafeEnd = safeEnd;
			let mainStart = start;
			target = keysTarget;
			position2 = 0;
			start = 0;
			if (!target) keysTarget = target = new ByteArrayAllocate(8192);
			safeEnd = target.length - 10;
			newRecord(transition, keys, newTransitions);
			keysTarget = target;
			let keysPosition = position2;
			target = mainTarget;
			position2 = mainPosition;
			safeEnd = mainSafeEnd;
			start = mainStart;
			if (keysPosition > 1) {
				let newEnd = position2 + keysPosition - 1;
				if (newEnd > safeEnd) makeRoom(newEnd);
				let insertionPosition = insertionOffset + start;
				target.copyWithin(insertionPosition + keysPosition, insertionPosition + 1, position2);
				target.set(keysTarget.slice(0, keysPosition), insertionPosition);
				position2 = newEnd;
			} else {
				target[insertionOffset + start] = keysTarget[0];
			}
		};
	}
});
/** @line 22 */
(class extends Object {
	constructor(e) {
		(super(e), (this.offset = 0));
		let n,
			r,
			s,
			i,
			u,
			d = rr.prototype.utf8Write
				? function (a, p) {
						return o.utf8Write(a, p, o.byteLength - p);
					}
				: Ye && Ye.encodeInto
					? function (a, p) {
							return Ye.encodeInto(a, o.subarray(p)).written;
						}
					: !1,
			y = this;
		e || (e = {});
		let U = e && e.sequential,
			M = e.structures || e.saveStructures,
			k = e.maxSharedStructures;
		if ((k == null && (k = M ? 32 : 0), k > 8160))
			throw new Error("Maximum maxSharedStructure is 8160");
		e.structuredClone && e.moreTypes == null && (this.moreTypes = !0);
		let B = e.maxOwnStructures;
		(B == null && (B = M ? 32 : 64),
			!this.structures && e.useRecords != !1 && (this.structures = []));
		let F = k > 32 || B + k > 64,
			X = k + 64,
			xe = k + B + 64;
		if (xe > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
		let v = [],
			ee = 0,
			Re = 0,
			Be = !1,
			$ = 0,
			te = null;
		this.pack = this.encode = function (a, p) {
			if (we) return pr(a, p);
			if (
				(o ||
					((o = new Ke(8192)),
					(L = o.dataView || (o.dataView = new DataView(o.buffer, 0, 8192))),
					(l = 0)),
				(J = o.length - 10),
				J - l < 2048
					? ((o = new Ke(o.length)),
						(L = o.dataView || (o.dataView = new DataView(o.buffer, 0, o.length))),
						(J = o.length - 10),
						(l = 0))
					: (l = (l + 7) & 2147483640),
				(r = l),
				p & yt && (l += p & 255),
				(u = y.structuredClone ? new Map() : null),
				y.bundleStrings && typeof a != "string" ? ((P = []), (P.size = 1 / 0)) : (P = null),
				(i = y.structures),
				i)
			) {
				i.uninitialized && (i = y._mergeStructures(y.getStructures()));
				let c = i.sharedLength || 0;
				if (c > k)
					throw new Error(
						"Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " +
							i.sharedLength,
					);
				(i.transitions ||
					($e($ && y.saveStructures ? Math.min(c, y.lastNamedStructuresLength || 0) : c),
					$ || (y.lastNamedStructuresLength = c)),
					(!U || !(i.nextId >= c + 64)) && (i.nextId = c + 64));
			}
			(s && (s = !1), !$ && te && (te = null));
			let h;
			((we = !0), (Be = !0));
			try {
				y._writeStruct && !($ && y.saveStructures) && a && typeof a == "object"
					? a.constructor === Object
						? kt(a)
						: a.constructor !== Map && !Array.isArray(a) && !qe.some((x) => a instanceof x)
							? kt(y.useToJSON !== !1 && a.toJSON ? a.toJSON() : a)
							: R(a)
					: R(a);
				let c = P;
				if ((P && tr(r, R, 0), u && u.idsToInsert)) {
					let x = u.idsToInsert.sort((O, E) => (O.offset > E.offset ? 1 : -1)),
						m = x.length,
						S = -1;
					for (; c && m > 0;) {
						let O = x[--m].offset + r;
						(O < c.stringsPosition + r && S === -1 && (S = 0),
							O > c.position + r
								? S >= 0 && (S += 6)
								: (S >= 0 &&
										(L.setUint32(c.position + r, L.getUint32(c.position + r) + S), (S = -1)),
									(c = c.previous),
									m++));
					}
					(S >= 0 && c && L.setUint32(c.position + r, L.getUint32(c.position + r) + S),
						(l += x.length * 6),
						l > J && le(l),
						(y.offset = l));
					let w = Ur(o.subarray(r, l), x);
					return ((u = null), w);
				}
				return ((y.offset = l), p & gt ? ((o.start = r), (o.end = l), o) : o.subarray(r, l));
			} catch (c) {
				throw ((h = c), c);
			} finally {
				if (((Be = !1), i)) {
					if ((St(), te && !$)) {
						let c = te;
						if (((te = null), !h && y.saveStructures)) {
							let x = i.sharedLength || 0;
							i.transitions || $e(x);
							for (let m = 0, S = c.length; m < S && x < k; m++) {
								let w = c[m],
									O,
									E = i.transitions;
								for (let C = 0, H = w.length; C < H; C++) {
									let Z = w[C];
									((O = E[Z]), O || (O = E[Z] = Object.create(null)), (E = O));
								}
								if (!E[K]) {
									let C = x + 64;
									((w.highByte = C >= 96 && F ? (C - 96) >> 5 : -1),
										(w.isShared = !0),
										(E[K] = C),
										(E.__keys__ = w),
										(i[x++] = w),
										(i.sharedLength = x),
										(s = !0));
								}
							}
							(!U || !(i.nextId >= x + 64)) && (i.nextId = x + 64);
						}
					}
					if (s && !$ && y.saveStructures) {
						let c = i.sharedLength || 0,
							x = o.subarray(r, l);
						if (!h) {
							let m = !1;
							try {
								let S = (y._prepareStructures || Tr)(i, y);
								if (y.saveStructures(S, S.isCompatible) === !1)
									return ((i.uninitialized = !0), (m = !0), (we = !1), y.pack(a, p));
								m = !0;
							} finally {
								((we = !1),
									m ||
										((i = y.structures),
										y.getStructures && (i.uninitialized = !0),
										(i.length = i.sharedLength = y.lastNamedStructuresLength || 0),
										(i.transitions = null)));
							}
							return ((y.lastNamedStructuresLength = c), o.length > 1073741824 && (o = null), x);
						}
						(y.getStructures && (i.uninitialized = !0),
							(i.length = i.sharedLength = y.lastNamedStructuresLength || 0),
							(i.transitions = null));
					}
				}
				((we = !1), o.length > 1073741824 && (o = null), p & pt && (l = r));
			}
		};
		let $e = (a) => {
				i.transitions = Object.create(null);
				for (let p = 0; p < a; p++) {
					let h = i[p];
					if (!h) continue;
					let c,
						x = i.transitions;
					for (let m = 0, S = h.length; m < S; m++) {
						let w = h[m];
						((c = x[w]), c || (c = x[w] = Object.create(null)), (x = c));
					}
					x[K] = p + 64;
				}
			},
			pr = (a, p) => {
				let h = o,
					c = L,
					x = l,
					m = J,
					S = P,
					w = r,
					O = u,
					E = s,
					C = Be,
					H,
					Z,
					ae,
					It,
					Ie,
					me,
					ne,
					Y,
					We,
					oe,
					et,
					_t,
					At = !1;
				C && ((_t = te ? te.length : 0), $++);
				try {
					if (C && i) {
						((H = i),
							(Z = i.transitions),
							(ae = i.nextId),
							(It = i.nextOwnId),
							(We = y.lastNamedStructuresLength),
							(Y = i.sharedLength || 0),
							(ne = i.slice(Y)),
							(Ie = v),
							(me = []));
						for (let b = 0, q = v.length; b < q; b++) {
							let j = v[b],
								Q = j[K];
							((me[b] = Q), (j[K] = 0), Q >= Y + 64 && j.__keys__ && (ne[Q - Y - 64] = j.__keys__));
						}
						if (((v = []), E && y.saveStructures && Z)) {
							oe = [];
							for (let b = We || 0; b < Y; b++) {
								let q = i[b];
								if (!q) continue;
								let j = Z;
								for (let Q = 0, pe = q.length; Q < pe && j; Q++) j = j[q[Q]];
								j &&
									j[K] === b + 64 &&
									(oe.push(j, b + 64, j.__keys__), (j[K] = 0), (j.__keys__ = null));
							}
						}
						((i.length = Y), (i.nextId = Y + 64), (i.nextOwnId = void 0), (et = ee), (ee = 0));
					}
					((o = null), (we = !1), (Be = !1));
					let G = y.pack(a, p);
					return ((At = !0), G);
				} finally {
					if (
						(!At && C && te && (te.length = _t),
						(we = !0),
						(Be = C),
						(o = h),
						(L = c),
						(l = x),
						(J = m),
						(P = S),
						(r = w),
						(u = O),
						C)
					) {
						if (($--, (s = E || s), (i = y.structures), i && ne)) {
							if (v !== Ie) for (let b = 0, q = v.length; b < q; b++) v[b][K] = 0;
							let G = i.sharedLength || 0;
							if (i !== H)
								if (E || ne.length > 0) {
									for (let b = 0; b < Y; b++) H[b] !== void 0 && (i[b] = H[b]);
									((G = i.sharedLength = i.length = Y), (y.lastNamedStructuresLength = We));
								} else !$ && !s && (y.lastNamedStructuresLength = G);
							i.length = Math.max(G, Y + ne.length);
							for (let b = Math.max(0, G - Y), q = ne.length; b < q; b++)
								ne[b] !== void 0 && (i[Y + b] = ne[b]);
							if (i.transitions !== Z || i !== H)
								if (i === H && !i.transitions && G === Y) i.transitions = Z;
								else {
									($e($ && y.saveStructures ? Math.min(G, y.lastNamedStructuresLength || 0) : G),
										(oe = null),
										(Ie = []),
										(me = []));
									for (let b = Math.max(0, G - Y), q = ne.length; b < q; b++) {
										let j = ne[b];
										if (!j) continue;
										let Q,
											pe = i.transitions;
										for (let tt = 0, yr = j.length; tt < yr; tt++) {
											let Ot = j[tt];
											((Q = pe[Ot]), Q || (Q = pe[Ot] = Object.create(null)), (pe = Q));
										}
										pe[K] || (Ie.push(pe), me.push(Y + b + 64));
									}
								}
							if (oe)
								for (let b = 0, q = oe.length; b < q; b += 3)
									((oe[b][K] = oe[b + 1]), (oe[b].__keys__ = oe[b + 2]));
							v = Ie;
							for (let b = 0, q = me.length; b < q; b++) v[b][K] || (v[b][K] = me[b]);
							((i.nextId = ae >= G + 64 ? ae : G + 64),
								(i.nextOwnId = It),
								et !== void 0 && (ee += et));
						}
					} else s = E;
				}
			},
			St = () => {
				Re < 10 && Re++;
				let a = i.sharedLength || 0;
				if ((i.length > a && !U && (i.length = a), ee > 1e4 && !$))
					((i.transitions = null), (Re = 0), (ee = 0), v.length > 0 && (v = []));
				else if (v.length > 0 && !U) {
					for (let p = 0, h = v.length; p < h; p++) v[p][K] = 0;
					v = [];
				}
			},
			He = (a) => {
				var p = a.length;
				p < 16
					? (o[l++] = 144 | p)
					: p < 65536
						? ((o[l++] = 220), (o[l++] = p >> 8), (o[l++] = p & 255))
						: ((o[l++] = 221), L.setUint32(l, p), (l += 4));
				for (let h = 0; h < p; h++) R(a[h]);
			},
			R = (a) => {
				l > J && (o = le(l));
				var p = typeof a,
					h;
				if (p === "string") {
					let c = a.length;
					if (P && c >= 4 && c < 4096) {
						if ((P.size += c) > Ir) {
							let w,
								O = (P[0] ? P[0].length * 3 + P[1].length : 0) + 10;
							l + O > J && (o = le(l + O));
							let E;
							(P.position
								? ((E = P),
									(o[l] = 200),
									(l += 3),
									(o[l++] = 98),
									(w = l - r),
									(l += 4),
									tr(r, R, 0),
									L.setUint16(w + r - 3, l - r - w))
								: ((o[l++] = 214), (o[l++] = 98), (w = l - r), (l += 4)),
								(P = ["", ""]),
								(P.previous = E),
								(P.size = 0),
								(P.position = w));
						}
						let S = _r.test(a);
						((P[S ? 0 : 1] += a), (o[l++] = 193), R(S ? -c : c));
						return;
					}
					let x;
					c < 32 ? (x = 1) : c < 256 ? (x = 2) : c < 65536 ? (x = 3) : (x = 5);
					let m = c * 3;
					if ((l + m > J && (o = le(l + m)), c < 64 || !d)) {
						let S,
							w,
							O,
							E = l + x;
						for (S = 0; S < c; S++)
							((w = a.charCodeAt(S)),
								w < 128
									? (o[E++] = w)
									: w < 2048
										? ((o[E++] = (w >> 6) | 192), (o[E++] = (w & 63) | 128))
										: (w & 64512) === 55296 && ((O = a.charCodeAt(S + 1)) & 64512) === 56320
											? ((w = 65536 + ((w & 1023) << 10) + (O & 1023)),
												S++,
												(o[E++] = (w >> 18) | 240),
												(o[E++] = ((w >> 12) & 63) | 128),
												(o[E++] = ((w >> 6) & 63) | 128),
												(o[E++] = (w & 63) | 128))
											: (w & 63488) === 55296
												? ((o[E++] = 239), (o[E++] = 191), (o[E++] = 189))
												: ((o[E++] = (w >> 12) | 224),
													(o[E++] = ((w >> 6) & 63) | 128),
													(o[E++] = (w & 63) | 128)));
						h = E - l - x;
					} else h = d(a, l + x);
					(h < 32
						? (o[l++] = 160 | h)
						: h < 256
							? (x < 2 && o.copyWithin(l + 2, l + 1, l + 1 + h), (o[l++] = 217), (o[l++] = h))
							: h < 65536
								? (x < 3 && o.copyWithin(l + 3, l + 2, l + 2 + h),
									(o[l++] = 218),
									(o[l++] = h >> 8),
									(o[l++] = h & 255))
								: (x < 5 && o.copyWithin(l + 5, l + 3, l + 3 + h),
									(o[l++] = 219),
									L.setUint32(l, h),
									(l += 4)),
						(l += h));
				} else if (p === "number")
					if (a >>> 0 === a)
						a < 32 || (a < 128 && this.useRecords === !1) || (a < 64 && !this._writeStruct)
							? (o[l++] = a)
							: a < 256
								? ((o[l++] = 204), (o[l++] = a))
								: a < 65536
									? ((o[l++] = 205), (o[l++] = a >> 8), (o[l++] = a & 255))
									: ((o[l++] = 206), L.setUint32(l, a), (l += 4));
					else if (a >> 0 === a)
						a >= -32
							? (o[l++] = 256 + a)
							: a >= -128
								? ((o[l++] = 208), (o[l++] = a + 256))
								: a >= -32768
									? ((o[l++] = 209), L.setInt16(l, a), (l += 2))
									: ((o[l++] = 210), L.setInt32(l, a), (l += 4));
					else {
						let c;
						if ((c = this.useFloat32) > 0 && a < 4294967296 && a >= -2147483648) {
							((o[l++] = 202), L.setFloat32(l, a));
							let x;
							if (c < 4 || (x = a * Te[((o[l] & 127) << 1) | (o[l + 1] >> 7)]) >> 0 === x) {
								l += 4;
								return;
							} else l--;
						}
						((o[l++] = 203), L.setFloat64(l, a), (l += 8));
					}
				else if (p === "object" || p === "function")
					if (!a) o[l++] = 192;
					else {
						if (u) {
							let x = u.get(a);
							if (x) {
								if (!x.id) {
									let m = u.idsToInsert || (u.idsToInsert = []);
									x.id = m.push(x);
								}
								((o[l++] = 214), (o[l++] = 112), L.setUint32(l, x.id), (l += 4));
								return;
							} else u.set(a, { offset: l - r });
						}
						let c = a.constructor;
						if (c === Object) Ne(a);
						else if (c === Array) He(a);
						else if (c === Map)
							if (this.mapAsEmptyObject) o[l++] = 128;
							else {
								((h = a.size),
									h < 16
										? (o[l++] = 128 | h)
										: h < 65536
											? ((o[l++] = 222), (o[l++] = h >> 8), (o[l++] = h & 255))
											: ((o[l++] = 223), L.setUint32(l, h), (l += 4)));
								for (let [x, m] of a) (R(x), R(m));
							}
						else {
							for (let x = 0, m = Pe.length; x < m; x++) {
								let S = qe[x];
								if (a instanceof S) {
									if (
										a.constructor !== S &&
										x >= m - Or &&
										y.useToJSON !== !1 &&
										a.toJSON !== void 0 &&
										a.toJSON !== Ar &&
										!ArrayBuffer.isView(a)
									)
										break;
									let w = Pe[x];
									if (w.write) {
										w.type && ((o[l++] = 212), (o[l++] = w.type), (o[l++] = 0));
										let ae = w.write.call(this, a);
										ae === a ? (Array.isArray(a) ? He(a) : Ne(a)) : R(ae);
										return;
									}
									let O = o,
										E = L,
										C = l,
										H = P;
									o = null;
									let Z;
									try {
										Z = w.pack.call(
											this,
											a,
											(ae) => (
												(o = O),
												(O = null),
												(l += ae),
												l > J && le(l),
												{ target: o, targetView: L, position: l - ae }
											),
											R,
										);
									} finally {
										O && ((o = O), (L = E), (l = C), (P = H), (J = o.length - 10));
									}
									Z && (Z.length + l > J && le(Z.length + l), (l = er(Z, o, l, w.type)));
									return;
								}
							}
							if (Array.isArray(a)) He(a);
							else {
								if (y.useToJSON !== !1 && a.toJSON) {
									let x = a.toJSON();
									if (x !== a) return R(x);
								}
								if (p === "function") return R(this.writeFunction && this.writeFunction(a));
								Ne(a);
							}
						}
					}
				else if (p === "boolean") o[l++] = a ? 195 : 194;
				else if (p === "bigint") {
					if (a < 9223372036854776e3 && a >= -9223372036854776e3)
						((o[l++] = 211), L.setBigInt64(l, a));
					else if (a < 18446744073709552e3 && a > 0) ((o[l++] = 207), L.setBigUint64(l, a));
					else if (this.largeBigIntToFloat) ((o[l++] = 203), L.setFloat64(l, Number(a)));
					else {
						if (this.largeBigIntToString) return R(a.toString());
						if (this.useBigIntExtension || this.moreTypes) {
							let c = a < 0 ? BigInt(-1) : BigInt(0),
								x;
							if (a >> BigInt(65536) === c) {
								let m = BigInt(18446744073709552e3) - BigInt(1),
									S = [];
								for (; S.push(a & m), a >> BigInt(63) !== c;) a >>= BigInt(64);
								((x = new Uint8Array(new BigUint64Array(S).buffer)), x.reverse());
							} else {
								let m = a < 0,
									S = (m ? ~a : a).toString(16);
								if (
									(S.length % 2 ? (S = "0" + S) : parseInt(S.charAt(0), 16) >= 8 && (S = "00" + S),
									Xe)
								)
									x = Buffer.from(S, "hex");
								else {
									x = new Uint8Array(S.length / 2);
									for (let w = 0; w < x.length; w++) x[w] = parseInt(S.slice(w * 2, w * 2 + 2), 16);
								}
								if (m) for (let w = 0; w < x.length; w++) x[w] = ~x[w];
							}
							(x.length + l > J && le(x.length + l), (l = er(x, o, l, 66)));
							return;
						} else
							throw new RangeError(
								a +
									" was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string",
							);
					}
					l += 8;
				} else if (p === "undefined")
					this.encodeUndefinedAsNil ? (o[l++] = 192) : ((o[l++] = 212), (o[l++] = 0), (o[l++] = 0));
				else throw new Error("Unknown type: " + p);
			},
			Ge =
				this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues
					? (a) => {
							let p;
							if (this.skipValues) {
								p = [];
								for (let x in a)
									(typeof a.hasOwnProperty != "function" || a.hasOwnProperty(x)) &&
										!this.skipValues.includes(a[x]) &&
										p.push(x);
							} else p = Object.keys(a);
							let h = p.length;
							h < 16
								? (o[l++] = 128 | h)
								: h < 65536
									? ((o[l++] = 222), (o[l++] = h >> 8), (o[l++] = h & 255))
									: ((o[l++] = 223), L.setUint32(l, h), (l += 4));
							let c;
							if (this.coercibleKeyAsNumber)
								for (let x = 0; x < h; x++) {
									c = p[x];
									let m = Number(c);
									(R(isNaN(m) ? c : m), R(a[c]));
								}
							else for (let x = 0; x < h; x++) (R((c = p[x])), R(a[c]));
						}
					: (a) => {
							o[l++] = 222;
							let p = l - r;
							l += 2;
							let h = 0;
							for (let c in a)
								(typeof a.hasOwnProperty != "function" || a.hasOwnProperty(c)) &&
									(R(c), R(a[c]), h++);
							if (h > 65535)
								throw new Error(
									'Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object',
								);
							((o[p++ + r] = h >> 8), (o[p + r] = h & 255));
						},
			bt =
				this.useRecords === !1
					? Ge
					: e.progressiveRecords && !F && B > 0
						? (a) => {
								let p,
									h = i.transitions || (i.transitions = Object.create(null)),
									c = l++ - r,
									x;
								for (let m in a)
									if (typeof a.hasOwnProperty != "function" || a.hasOwnProperty(m)) {
										if (((p = h[m]), p)) h = p;
										else {
											let S = Object.keys(a),
												w = h;
											h = i.transitions;
											let O = 0;
											for (let E = 0, C = S.length; E < C; E++) {
												let H = S[E];
												((p = h[H]), p || ((p = h[H] = Object.create(null)), O++), (h = p));
											}
											(c + r + 1 == l ? (l--, Qe(h, S, O)) : Bt(h, S, c, O), (x = !0), (h = w[m]));
										}
										R(a[m]);
									}
								if (!x) {
									let m = h[K];
									m ? (o[c + r] = m) : Bt(h, Object.keys(a), c, 0);
								}
							}
						: (a) => {
								let p,
									h = i.transitions || (i.transitions = Object.create(null)),
									c = 0;
								for (let m in a)
									(typeof a.hasOwnProperty != "function" || a.hasOwnProperty(m)) &&
										((p = h[m]), p || ((p = h[m] = Object.create(null)), c++), (h = p));
								let x = h[K];
								if (x)
									x >= 96 && F
										? ((o[l++] = ((x -= 96) & 31) + 96), (o[l++] = x >> 5))
										: (o[l++] = x);
								else if (Qe(h, h.__keys__ || Object.keys(a), c) === !1) return Ge(a);
								for (let m in a)
									(typeof a.hasOwnProperty != "function" || a.hasOwnProperty(m)) && R(a[m]);
							},
			Et = typeof this.useRecords == "function" && this.useRecords,
			Ne = Et
				? (a) => {
						Et(a) ? bt(a) : Ge(a);
					}
				: bt,
			kt = (a) => {
				let p = y._writeStruct(a, o, r, l, i, le, (h, c, x) => {
					if (x) return (s = !0);
					l = c;
					let m = o;
					return (R(h), St(), m !== o ? { position: l, targetView: L, target: o } : l);
				});
				if (p === 0) return Ne(a);
				l = p;
			},
			le = (a) => {
				let p;
				if (a > 16777216) {
					if (a - r > Wt) throw new Error("Packed buffer would be larger than maximum buffer size");
					p = Math.min(
						Wt,
						Math.round(Math.max((a - r) * (a > 67108864 ? 1.25 : 2), 4194304) / 4096) * 4096,
					);
				} else p = ((Math.max((a - r) << 2, o.length - 1) >> 12) + 1) << 12;
				let h = new Ke(p);
				return (
					(L = h.dataView || (h.dataView = new DataView(h.buffer, 0, p))),
					(a = Math.min(a, o.length)),
					o.copy ? o.copy(h, 0, r, a) : h.set(o.slice(r, a)),
					(l -= r),
					(r = 0),
					(J = h.length - 10),
					(o = h)
				);
			},
			Qe = (a, p, h) => {
				let c = i.nextId;
				if (
					(c || (c = 64),
					c < X &&
						(($ && this.saveStructures) ||
							(this.shouldShareStructure && !this.shouldShareStructure(p))))
				) {
					if (
						($ &&
							this.saveStructures &&
							!(this.shouldShareStructure && !this.shouldShareStructure(p)) &&
							(te || (te = [])).push(p),
						!B)
					)
						return !1;
					((c = i.nextOwnId), c < xe || (c = X), (i.nextOwnId = c + 1));
				} else {
					if (c >= xe) {
						if (!B) return !1;
						c = X;
					}
					i.nextId = c + 1;
				}
				let x = (p.highByte = c >= 96 && F ? (c - 96) >> 5 : -1);
				((a[K] = c),
					(a.__keys__ = p),
					(i[c - 64] = p),
					c < X
						? ((p.isShared = !0),
							(i.sharedLength = c - 63),
							(s = !0),
							x >= 0 ? ((o[l++] = (c & 31) + 96), (o[l++] = x)) : (o[l++] = c))
						: (x >= 0
								? ((o[l++] = 213), (o[l++] = 114), (o[l++] = (c & 31) + 96), (o[l++] = x))
								: ((o[l++] = 212), (o[l++] = 114), (o[l++] = c)),
							h && (ee += Re * h),
							v.length >= B && (v.shift()[K] = 0),
							v.push(a),
							R(p)));
			},
			Bt = (a, p, h, c) => {
				let x = o,
					m = l,
					S = J,
					w = r;
				((o = Me),
					(l = 0),
					(r = 0),
					o || (Me = o = new Ke(8192)),
					(J = o.length - 10),
					Qe(a, p, c),
					(Me = o));
				let O = l;
				if (((o = x), (l = m), (J = S), (r = w), O > 1)) {
					let E = l + O - 1;
					E > J && le(E);
					let C = h + r;
					(o.copyWithin(C + O, C + 1, l), o.set(Me.slice(0, O), C), (l = E));
				} else o[h + r] = Me[0];
			};
	}
});
/** @line 69 */
(function (value, encodeOptions) {
	if (packing) {
		return saveState2(value, encodeOptions);
	}
	if (!target) {
		target = new ByteArrayAllocate(8192);
		targetView = target.dataView || (target.dataView = new DataView(target.buffer, 0, 8192));
		position2 = 0;
	}
	safeEnd = target.length - 10;
	if (safeEnd - position2 < 2048) {
		target = new ByteArrayAllocate(target.length);
		targetView =
			target.dataView || (target.dataView = new DataView(target.buffer, 0, target.length));
		safeEnd = target.length - 10;
		position2 = 0;
	} else position2 = (position2 + 7) & 2147483640;
	start = position2;
	if (encodeOptions & RESERVE_START_SPACE) position2 += encodeOptions & 255;
	referenceMap2 = packr.structuredClone ? /* @__PURE__ */ new Map() : null;
	if (packr.bundleStrings && typeof value !== "string") {
		bundledStrings2 = [];
		bundledStrings2.size = Infinity;
	} else bundledStrings2 = null;
	structures = packr.structures;
	if (structures) {
		if (structures.uninitialized) structures = packr._mergeStructures(packr.getStructures());
		let sharedLength = structures.sharedLength || 0;
		if (sharedLength > maxSharedStructures) {
			throw new Error(
				"Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " +
					structures.sharedLength,
			);
		}
		if (!structures.transitions) {
			rebuildTransitions(
				reentrantDepth && packr.saveStructures
					? Math.min(sharedLength, packr.lastNamedStructuresLength || 0)
					: sharedLength,
			);
			if (!reentrantDepth) packr.lastNamedStructuresLength = sharedLength;
		}
		if (!isSequential || !(structures.nextId >= sharedLength + 64)) {
			structures.nextId = sharedLength + 64;
		}
	}
	if (hasSharedUpdate) hasSharedUpdate = false;
	if (!reentrantDepth && pendingNestedStructures) pendingNestedStructures = null;
	let encodingError;
	packing = true;
	instancePacking = true;
	try {
		if (
			packr._writeStruct &&
			!(reentrantDepth && packr.saveStructures) &&
			value &&
			typeof value === "object"
		) {
			if (value.constructor === Object) writeStruct(value);
			else if (
				value.constructor !== Map &&
				!Array.isArray(value) &&
				!extensionClasses.some((extClass) => value instanceof extClass)
			) {
				writeStruct(packr.useToJSON !== false && value.toJSON ? value.toJSON() : value);
			} else pack2(value);
		} else pack2(value);
		let lastBundle = bundledStrings2;
		if (bundledStrings2) writeBundles(start, pack2, 0);
		if (referenceMap2 && referenceMap2.idsToInsert) {
			let idsToInsert = referenceMap2.idsToInsert.sort((a, b) => (a.offset > b.offset ? 1 : -1));
			let i = idsToInsert.length;
			let incrementPosition = -1;
			while (lastBundle && i > 0) {
				let insertionPoint = idsToInsert[--i].offset + start;
				if (insertionPoint < lastBundle.stringsPosition + start && incrementPosition === -1)
					incrementPosition = 0;
				if (insertionPoint > lastBundle.position + start) {
					if (incrementPosition >= 0) incrementPosition += 6;
				} else {
					if (incrementPosition >= 0) {
						targetView.setUint32(
							lastBundle.position + start,
							targetView.getUint32(lastBundle.position + start) + incrementPosition,
						);
						incrementPosition = -1;
					}
					lastBundle = lastBundle.previous;
					i++;
				}
			}
			if (incrementPosition >= 0 && lastBundle) {
				targetView.setUint32(
					lastBundle.position + start,
					targetView.getUint32(lastBundle.position + start) + incrementPosition,
				);
			}
			position2 += idsToInsert.length * 6;
			if (position2 > safeEnd) makeRoom(position2);
			packr.offset = position2;
			let serialized = insertIds(target.subarray(start, position2), idsToInsert);
			referenceMap2 = null;
			return serialized;
		}
		packr.offset = position2;
		if (encodeOptions & REUSE_BUFFER_MODE) {
			target.start = start;
			target.end = position2;
			return target;
		}
		return target.subarray(start, position2);
	} catch (error) {
		encodingError = error;
		throw error;
	} finally {
		instancePacking = false;
		if (structures) {
			resetStructures();
			if (pendingNestedStructures && !reentrantDepth) {
				let toPromote = pendingNestedStructures;
				pendingNestedStructures = null;
				if (!encodingError && packr.saveStructures) {
					let sharedLength = structures.sharedLength || 0;
					if (!structures.transitions) rebuildTransitions(sharedLength);
					for (let i = 0, l = toPromote.length; i < l && sharedLength < maxSharedStructures; i++) {
						let keys = toPromote[i];
						let nextTransition,
							transition = structures.transitions;
						for (let j = 0, kl = keys.length; j < kl; j++) {
							let key = keys[j];
							nextTransition = transition[key];
							if (!nextTransition)
								nextTransition = transition[key] = /* @__PURE__ */ Object.create(null);
							transition = nextTransition;
						}
						if (!transition[RECORD_SYMBOL]) {
							let recordId = sharedLength + 64;
							keys.highByte = recordId >= 96 && useTwoByteRecords ? (recordId - 96) >> 5 : -1;
							keys.isShared = true;
							transition[RECORD_SYMBOL] = recordId;
							transition.__keys__ = keys;
							structures[sharedLength++] = keys;
							structures.sharedLength = sharedLength;
							hasSharedUpdate = true;
						}
					}
					if (!isSequential || !(structures.nextId >= sharedLength + 64))
						structures.nextId = sharedLength + 64;
				}
			}
			if (hasSharedUpdate && !reentrantDepth && packr.saveStructures) {
				let sharedLength = structures.sharedLength || 0;
				let returnBuffer = target.subarray(start, position2);
				if (!encodingError) {
					let saveSucceeded = false;
					try {
						let newSharedData = (packr._prepareStructures || prepareStructures)(structures, packr);
						if (packr.saveStructures(newSharedData, newSharedData.isCompatible) === false) {
							structures.uninitialized = true;
							saveSucceeded = true;
							packing = false;
							return packr.pack(value, encodeOptions);
						}
						saveSucceeded = true;
					} finally {
						packing = false;
						if (!saveSucceeded) {
							structures = packr.structures;
							if (packr.getStructures) structures.uninitialized = true;
							structures.length = structures.sharedLength = packr.lastNamedStructuresLength || 0;
							structures.transitions = null;
						}
					}
					packr.lastNamedStructuresLength = sharedLength;
					if (target.length > 1073741824) target = null;
					return returnBuffer;
				}
				if (packr.getStructures) structures.uninitialized = true;
				structures.length = structures.sharedLength = packr.lastNamedStructuresLength || 0;
				structures.transitions = null;
			}
		}
		packing = false;
		if (target.length > 1073741824) target = null;
		if (encodeOptions & RESET_BUFFER_MODE) position2 = start;
	}
});
/** @line 69 */
(function (a, p) {
	if (we) return pr(a, p);
	if (
		(o ||
			((o = new Ke(8192)),
			(L = o.dataView || (o.dataView = new DataView(o.buffer, 0, 8192))),
			(l = 0)),
		(J = o.length - 10),
		J - l < 2048
			? ((o = new Ke(o.length)),
				(L = o.dataView || (o.dataView = new DataView(o.buffer, 0, o.length))),
				(J = o.length - 10),
				(l = 0))
			: (l = (l + 7) & 2147483640),
		(r = l),
		p & yt && (l += p & 255),
		(u = y.structuredClone ? new Map() : null),
		y.bundleStrings && typeof a != "string" ? ((P = []), (P.size = 1 / 0)) : (P = null),
		(i = y.structures),
		i)
	) {
		i.uninitialized && (i = y._mergeStructures(y.getStructures()));
		let c = i.sharedLength || 0;
		if (c > k)
			throw new Error(
				"Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " +
					i.sharedLength,
			);
		(i.transitions ||
			($e($ && y.saveStructures ? Math.min(c, y.lastNamedStructuresLength || 0) : c),
			$ || (y.lastNamedStructuresLength = c)),
			(!U || !(i.nextId >= c + 64)) && (i.nextId = c + 64));
	}
	(s && (s = !1), !$ && te && (te = null));
	let h;
	((we = !0), (Be = !0));
	try {
		y._writeStruct && !($ && y.saveStructures) && a && typeof a == "object"
			? a.constructor === Object
				? kt(a)
				: a.constructor !== Map && !Array.isArray(a) && !qe.some((x) => a instanceof x)
					? kt(y.useToJSON !== !1 && a.toJSON ? a.toJSON() : a)
					: R(a)
			: R(a);
		let c = P;
		if ((P && tr(r, R, 0), u && u.idsToInsert)) {
			let x = u.idsToInsert.sort((O, E) => (O.offset > E.offset ? 1 : -1)),
				m = x.length,
				S = -1;
			for (; c && m > 0;) {
				let O = x[--m].offset + r;
				(O < c.stringsPosition + r && S === -1 && (S = 0),
					O > c.position + r
						? S >= 0 && (S += 6)
						: (S >= 0 && (L.setUint32(c.position + r, L.getUint32(c.position + r) + S), (S = -1)),
							(c = c.previous),
							m++));
			}
			(S >= 0 && c && L.setUint32(c.position + r, L.getUint32(c.position + r) + S),
				(l += x.length * 6),
				l > J && le(l),
				(y.offset = l));
			let w = Ur(o.subarray(r, l), x);
			return ((u = null), w);
		}
		return ((y.offset = l), p & gt ? ((o.start = r), (o.end = l), o) : o.subarray(r, l));
	} catch (c) {
		throw ((h = c), c);
	} finally {
		if (((Be = !1), i)) {
			if ((St(), te && !$)) {
				let c = te;
				if (((te = null), !h && y.saveStructures)) {
					let x = i.sharedLength || 0;
					i.transitions || $e(x);
					for (let m = 0, S = c.length; m < S && x < k; m++) {
						let w = c[m],
							O,
							E = i.transitions;
						for (let C = 0, H = w.length; C < H; C++) {
							let Z = w[C];
							((O = E[Z]), O || (O = E[Z] = Object.create(null)), (E = O));
						}
						if (!E[K]) {
							let C = x + 64;
							((w.highByte = C >= 96 && F ? (C - 96) >> 5 : -1),
								(w.isShared = !0),
								(E[K] = C),
								(E.__keys__ = w),
								(i[x++] = w),
								(i.sharedLength = x),
								(s = !0));
						}
					}
					(!U || !(i.nextId >= x + 64)) && (i.nextId = x + 64);
				}
			}
			if (s && !$ && y.saveStructures) {
				let c = i.sharedLength || 0,
					x = o.subarray(r, l);
				if (!h) {
					let m = !1;
					try {
						let S = (y._prepareStructures || Tr)(i, y);
						if (y.saveStructures(S, S.isCompatible) === !1)
							return ((i.uninitialized = !0), (m = !0), (we = !1), y.pack(a, p));
						m = !0;
					} finally {
						((we = !1),
							m ||
								((i = y.structures),
								y.getStructures && (i.uninitialized = !0),
								(i.length = i.sharedLength = y.lastNamedStructuresLength || 0),
								(i.transitions = null)));
					}
					return ((y.lastNamedStructuresLength = c), o.length > 1073741824 && (o = null), x);
				}
				(y.getStructures && (i.uninitialized = !0),
					(i.length = i.sharedLength = y.lastNamedStructuresLength || 0),
					(i.transitions = null));
			}
		}
		((we = !1), o.length > 1073741824 && (o = null), p & pt && (l = r));
	}
});
/** @line 69 */
(function (e, s) {
	let u;
	if (eP) return U(e, s);
	if (
		(h ||
			((p = (h = new eL(8192)).dataView || (h.dataView = new DataView(h.buffer, 0, 8192))),
			(ej = 0)),
		(d = h.length - 10) - ej < 2048
			? ((p =
					(h = new eL(h.length)).dataView || (h.dataView = new DataView(h.buffer, 0, h.length))),
				(d = h.length - 10),
				(ej = 0))
			: (ej = (ej + 7) & 0x7ffffff8),
		(t = ej),
		s & e6 && (ej += 255 & s),
		(i = o.structuredClone ? new Map() : null),
		o.bundleStrings && "string" != typeof e ? ((eN = []).size = 1 / 0) : (eN = null),
		(n = o.structures))
	) {
		n.uninitialized && (n = o._mergeStructures(o.getStructures()));
		let e = n.sharedLength || 0;
		if (e > y)
			throw Error(
				"Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " +
					n.sharedLength,
			);
		(!n.transitions &&
			(A(I && o.saveStructures ? Math.min(e, o.lastNamedStructuresLength || 0) : e),
			I || (o.lastNamedStructuresLength = e)),
			(a && n.nextId >= e + 64) || (n.nextId = e + 64));
	}
	(r && (r = !1), !I && _ && (_ = null), (eP = !0), (E = !0));
	try {
		o._writeStruct && !(I && o.saveStructures) && e && "object" == typeof e
			? e.constructor === Object
				? P(e)
				: e.constructor === Map || Array.isArray(e) || c.some((t) => e instanceof t)
					? L(e)
					: P(!1 !== o.useToJSON && e.toJSON ? e.toJSON() : e)
			: L(e);
		let r = eN;
		if ((eN && eK(t, L, 0), i && i.idsToInsert)) {
			let e = i.idsToInsert.sort((e, t) => (e.offset > t.offset ? 1 : -1)),
				n = e.length,
				s = -1;
			for (; r && n > 0;) {
				let i = e[--n].offset + t;
				(i < r.stringsPosition + t && -1 === s && (s = 0),
					i > r.position + t
						? s >= 0 && (s += 6)
						: (s >= 0 && (p.setUint32(r.position + t, p.getUint32(r.position + t) + s), (s = -1)),
							(r = r.previous),
							n++));
			}
			(s >= 0 && r && p.setUint32(r.position + t, p.getUint32(r.position + t) + s),
				(ej += 6 * e.length) > d && z(ej),
				(o.offset = ej));
			let a = (function (e, t) {
				let r,
					n = 6 * t.length,
					i = e.length - n;
				for (; (r = t.pop());) {
					let t = r.offset,
						s = r.id;
					e.copyWithin(t + n, t, i);
					let o = t + (n -= 6);
					((e[o++] = 214),
						(e[o++] = 105),
						(e[o++] = s >> 24),
						(e[o++] = (s >> 16) & 255),
						(e[o++] = (s >> 8) & 255),
						(e[o++] = 255 & s),
						(i = t));
				}
				return e;
			})(h.subarray(t, ej), e);
			return ((i = null), a);
		}
		if (((o.offset = ej), s & e1)) return ((h.start = t), (h.end = ej), h);
		return h.subarray(t, ej);
	} catch (e) {
		throw ((u = e), e);
	} finally {
		if (((E = !1), n)) {
			if ((v(), _ && !I)) {
				let e = _;
				if (((_ = null), !u && o.saveStructures)) {
					let t = n.sharedLength || 0;
					n.transitions || A(t);
					for (let i = 0, s = e.length; i < s && t < y; i++) {
						let s = e[i],
							o,
							a = n.transitions;
						for (let e = 0, t = s.length; e < t; e++) {
							let t = s[e];
							((o = a[t]) || (o = a[t] = Object.create(null)), (a = o));
						}
						if (!a[eR]) {
							let e = t + 64;
							((s.highByte = e >= 96 && b ? (e - 96) >> 5 : -1),
								(s.isShared = !0),
								(a[eR] = e),
								(a.__keys__ = s),
								(n[t++] = s),
								(n.sharedLength = t),
								(r = !0));
						}
					}
					(a && n.nextId >= t + 64) || (n.nextId = t + 64);
				}
			}
			if (r && !I && o.saveStructures) {
				let r = n.sharedLength || 0,
					i = h.subarray(t, ej);
				if (!u) {
					let t = !1;
					try {
						let r = (
							o._prepareStructures ||
							function (e, t) {
								return (
									(e.isCompatible = (e) => {
										let r = !e || (t.lastNamedStructuresLength || 0) === e.length;
										return (r || t._mergeStructures(e), r);
									}),
									e
								);
							}
						)(n, o);
						if (!1 === o.saveStructures(r, r.isCompatible))
							return ((n.uninitialized = !0), (t = !0), (eP = !1), o.pack(e, s));
						t = !0;
					} finally {
						((eP = !1),
							t ||
								((n = o.structures),
								o.getStructures && (n.uninitialized = !0),
								(n.length = n.sharedLength = o.lastNamedStructuresLength || 0),
								(n.transitions = null)));
					}
					return ((o.lastNamedStructuresLength = r), h.length > 0x40000000 && (h = null), i);
				}
				(o.getStructures && (n.uninitialized = !0),
					(n.length = n.sharedLength = o.lastNamedStructuresLength || 0),
					(n.transitions = null));
			}
		}
		((eP = !1), h.length > 0x40000000 && (h = null), s & e2 && (ej = t));
	}
});
/** @line 264 */
(sharedLength) => {
	structures.transitions = /* @__PURE__ */ Object.create(null);
	for (let i = 0; i < sharedLength; i++) {
		let keys = structures[i];
		if (!keys) continue;
		let nextTransition,
			transition = structures.transitions;
		for (let j = 0, l = keys.length; j < l; j++) {
			let key = keys[j];
			nextTransition = transition[key];
			if (!nextTransition) {
				nextTransition = transition[key] = /* @__PURE__ */ Object.create(null);
			}
			transition = nextTransition;
		}
		transition[RECORD_SYMBOL] = i + 64;
	}
};
/** @line 264 */
(a) => {
	i.transitions = Object.create(null);
	for (let p = 0; p < a; p++) {
		let h = i[p];
		if (!h) continue;
		let c,
			x = i.transitions;
		for (let m = 0, S = h.length; m < S; m++) {
			let w = h[m];
			((c = x[w]), c || (c = x[w] = Object.create(null)), (x = c));
		}
		x[K] = p + 64;
	}
};
/** @line 264 */
(e) => {
	n.transitions = Object.create(null);
	for (let t = 0; t < e; t++) {
		let e = n[t];
		if (!e) continue;
		let r,
			i = n.transitions;
		for (let t = 0, n = e.length; t < n; t++) {
			let n = e[t];
			((r = i[n]) || (r = i[n] = Object.create(null)), (i = r));
		}
		i[eR] = t + 64;
	}
};
/** @line 282 */
(value, encodeOptions) => {
	let savedTarget = target;
	let savedTargetView = targetView;
	let savedPosition = position2;
	let savedSafeEnd = safeEnd;
	let savedBundledStrings = bundledStrings2;
	let savedStart = start;
	let savedReferenceMap = referenceMap2;
	let savedHasSharedUpdate = hasSharedUpdate;
	let wasInstancePacking = instancePacking;
	let savedStructures,
		savedTransitions,
		savedNextId,
		savedNextOwnId,
		savedRecordIdsToRemove,
		savedRecordIds,
		savedOwnStructures,
		savedSharedLength,
		savedLastNamedLength,
		savedUnsavedShared,
		savedTransitionsCount,
		savedPendingNestedLen;
	let nestedSucceeded = false;
	if (wasInstancePacking) {
		savedPendingNestedLen = pendingNestedStructures ? pendingNestedStructures.length : 0;
		reentrantDepth++;
	}
	try {
		if (wasInstancePacking && structures) {
			savedStructures = structures;
			savedTransitions = structures.transitions;
			savedNextId = structures.nextId;
			savedNextOwnId = structures.nextOwnId;
			savedLastNamedLength = packr.lastNamedStructuresLength;
			savedSharedLength = structures.sharedLength || 0;
			savedOwnStructures = structures.slice(savedSharedLength);
			savedRecordIdsToRemove = recordIdsToRemove;
			savedRecordIds = [];
			for (let i = 0, l = recordIdsToRemove.length; i < l; i++) {
				let transition = recordIdsToRemove[i];
				let recordId = transition[RECORD_SYMBOL];
				savedRecordIds[i] = recordId;
				transition[RECORD_SYMBOL] = 0;
				if (recordId >= savedSharedLength + 64 && transition.__keys__)
					savedOwnStructures[recordId - savedSharedLength - 64] = transition.__keys__;
			}
			recordIdsToRemove = [];
			if (savedHasSharedUpdate && packr.saveStructures && savedTransitions) {
				savedUnsavedShared = [];
				for (let i = savedLastNamedLength || 0; i < savedSharedLength; i++) {
					let keys = structures[i];
					if (!keys) continue;
					let transition = savedTransitions;
					for (let j = 0, l = keys.length; j < l && transition; j++) {
						transition = transition[keys[j]];
					}
					if (transition && transition[RECORD_SYMBOL] === i + 64) {
						savedUnsavedShared.push(transition, i + 64, transition.__keys__);
						transition[RECORD_SYMBOL] = 0;
						transition.__keys__ = null;
					}
				}
			}
			structures.length = savedSharedLength;
			structures.nextId = savedSharedLength + 64;
			structures.nextOwnId = void 0;
			savedTransitionsCount = transitionsCount;
			transitionsCount = 0;
		}
		target = null;
		packing = false;
		instancePacking = false;
		let result = packr.pack(value, encodeOptions);
		nestedSucceeded = true;
		return result;
	} finally {
		if (!nestedSucceeded && wasInstancePacking && pendingNestedStructures)
			pendingNestedStructures.length = savedPendingNestedLen;
		packing = true;
		instancePacking = wasInstancePacking;
		target = savedTarget;
		targetView = savedTargetView;
		position2 = savedPosition;
		safeEnd = savedSafeEnd;
		bundledStrings2 = savedBundledStrings;
		start = savedStart;
		referenceMap2 = savedReferenceMap;
		if (wasInstancePacking) {
			reentrantDepth--;
			hasSharedUpdate = savedHasSharedUpdate || hasSharedUpdate;
			structures = packr.structures;
			if (structures && savedOwnStructures) {
				if (recordIdsToRemove !== savedRecordIdsToRemove) {
					for (let i = 0, l = recordIdsToRemove.length; i < l; i++) {
						recordIdsToRemove[i][RECORD_SYMBOL] = 0;
					}
				}
				let currentSharedLength = structures.sharedLength || 0;
				if (structures !== savedStructures) {
					if (savedHasSharedUpdate || savedOwnStructures.length > 0) {
						for (let i = 0; i < savedSharedLength; i++) {
							if (savedStructures[i] !== void 0) structures[i] = savedStructures[i];
						}
						currentSharedLength = structures.sharedLength = structures.length = savedSharedLength;
						packr.lastNamedStructuresLength = savedLastNamedLength;
					} else if (!reentrantDepth && !hasSharedUpdate) {
						packr.lastNamedStructuresLength = currentSharedLength;
					}
				}
				structures.length = Math.max(
					currentSharedLength,
					savedSharedLength + savedOwnStructures.length,
				);
				for (
					let i = Math.max(0, currentSharedLength - savedSharedLength),
						l = savedOwnStructures.length;
					i < l;
					i++
				) {
					if (savedOwnStructures[i] !== void 0)
						structures[savedSharedLength + i] = savedOwnStructures[i];
				}
				if (structures.transitions !== savedTransitions || structures !== savedStructures) {
					if (
						structures === savedStructures &&
						!structures.transitions &&
						currentSharedLength === savedSharedLength
					) {
						structures.transitions = savedTransitions;
					} else {
						rebuildTransitions(
							reentrantDepth && packr.saveStructures
								? Math.min(currentSharedLength, packr.lastNamedStructuresLength || 0)
								: currentSharedLength,
						);
						savedUnsavedShared = null;
						savedRecordIdsToRemove = [];
						savedRecordIds = [];
						for (
							let i = Math.max(0, currentSharedLength - savedSharedLength),
								l = savedOwnStructures.length;
							i < l;
							i++
						) {
							let keys = savedOwnStructures[i];
							if (!keys) continue;
							let nextTransition,
								transition = structures.transitions;
							for (let j = 0, kl = keys.length; j < kl; j++) {
								let key = keys[j];
								nextTransition = transition[key];
								if (!nextTransition)
									nextTransition = transition[key] = /* @__PURE__ */ Object.create(null);
								transition = nextTransition;
							}
							if (!transition[RECORD_SYMBOL]) {
								savedRecordIdsToRemove.push(transition);
								savedRecordIds.push(savedSharedLength + i + 64);
							}
						}
					}
				}
				if (savedUnsavedShared) {
					for (let i = 0, l = savedUnsavedShared.length; i < l; i += 3) {
						savedUnsavedShared[i][RECORD_SYMBOL] = savedUnsavedShared[i + 1];
						savedUnsavedShared[i].__keys__ = savedUnsavedShared[i + 2];
					}
				}
				recordIdsToRemove = savedRecordIdsToRemove;
				for (let i = 0, l = savedRecordIds.length; i < l; i++) {
					if (!recordIdsToRemove[i][RECORD_SYMBOL])
						recordIdsToRemove[i][RECORD_SYMBOL] = savedRecordIds[i];
				}
				structures.nextId = !(savedNextId >= currentSharedLength + 64)
					? currentSharedLength + 64
					: savedNextId;
				structures.nextOwnId = savedNextOwnId;
				if (savedTransitionsCount !== void 0) transitionsCount += savedTransitionsCount;
			}
		} else {
			hasSharedUpdate = savedHasSharedUpdate;
		}
	}
};
/** @line 282 */
(a, p) => {
	let h = o,
		c = L,
		x = l,
		m = J,
		S = P,
		w = r,
		O = u,
		E = s,
		C = Be,
		H,
		Z,
		ae,
		It,
		Ie,
		me,
		ne,
		Y,
		We,
		oe,
		et,
		_t,
		At = !1;
	C && ((_t = te ? te.length : 0), $++);
	try {
		if (C && i) {
			((H = i),
				(Z = i.transitions),
				(ae = i.nextId),
				(It = i.nextOwnId),
				(We = y.lastNamedStructuresLength),
				(Y = i.sharedLength || 0),
				(ne = i.slice(Y)),
				(Ie = v),
				(me = []));
			for (let b = 0, q = v.length; b < q; b++) {
				let j = v[b],
					Q = j[K];
				((me[b] = Q), (j[K] = 0), Q >= Y + 64 && j.__keys__ && (ne[Q - Y - 64] = j.__keys__));
			}
			if (((v = []), E && y.saveStructures && Z)) {
				oe = [];
				for (let b = We || 0; b < Y; b++) {
					let q = i[b];
					if (!q) continue;
					let j = Z;
					for (let Q = 0, pe = q.length; Q < pe && j; Q++) j = j[q[Q]];
					j && j[K] === b + 64 && (oe.push(j, b + 64, j.__keys__), (j[K] = 0), (j.__keys__ = null));
				}
			}
			((i.length = Y), (i.nextId = Y + 64), (i.nextOwnId = void 0), (et = ee), (ee = 0));
		}
		((o = null), (we = !1), (Be = !1));
		let G = y.pack(a, p);
		return ((At = !0), G);
	} finally {
		if (
			(!At && C && te && (te.length = _t),
			(we = !0),
			(Be = C),
			(o = h),
			(L = c),
			(l = x),
			(J = m),
			(P = S),
			(r = w),
			(u = O),
			C)
		) {
			if (($--, (s = E || s), (i = y.structures), i && ne)) {
				if (v !== Ie) for (let b = 0, q = v.length; b < q; b++) v[b][K] = 0;
				let G = i.sharedLength || 0;
				if (i !== H)
					if (E || ne.length > 0) {
						for (let b = 0; b < Y; b++) H[b] !== void 0 && (i[b] = H[b]);
						((G = i.sharedLength = i.length = Y), (y.lastNamedStructuresLength = We));
					} else !$ && !s && (y.lastNamedStructuresLength = G);
				i.length = Math.max(G, Y + ne.length);
				for (let b = Math.max(0, G - Y), q = ne.length; b < q; b++)
					ne[b] !== void 0 && (i[Y + b] = ne[b]);
				if (i.transitions !== Z || i !== H)
					if (i === H && !i.transitions && G === Y) i.transitions = Z;
					else {
						($e($ && y.saveStructures ? Math.min(G, y.lastNamedStructuresLength || 0) : G),
							(oe = null),
							(Ie = []),
							(me = []));
						for (let b = Math.max(0, G - Y), q = ne.length; b < q; b++) {
							let j = ne[b];
							if (!j) continue;
							let Q,
								pe = i.transitions;
							for (let tt = 0, yr = j.length; tt < yr; tt++) {
								let Ot = j[tt];
								((Q = pe[Ot]), Q || (Q = pe[Ot] = Object.create(null)), (pe = Q));
							}
							pe[K] || (Ie.push(pe), me.push(Y + b + 64));
						}
					}
				if (oe)
					for (let b = 0, q = oe.length; b < q; b += 3)
						((oe[b][K] = oe[b + 1]), (oe[b].__keys__ = oe[b + 2]));
				v = Ie;
				for (let b = 0, q = me.length; b < q; b++) v[b][K] || (v[b][K] = me[b]);
				((i.nextId = ae >= G + 64 ? ae : G + 64), (i.nextOwnId = It), et !== void 0 && (ee += et));
			}
		} else s = E;
	}
};
/** @line 282 */
(e, s) => {
	let a,
		u,
		l,
		f,
		c,
		g,
		y,
		m,
		b,
		w,
		S,
		B,
		U = h,
		v = p,
		O = ej,
		L = d,
		M = eN,
		T = t,
		j = i,
		N = r,
		P = E,
		z = !1;
	P && ((B = _ ? _.length : 0), I++);
	try {
		if (P && n) {
			((a = n),
				(u = n.transitions),
				(l = n.nextId),
				(f = n.nextOwnId),
				(b = o.lastNamedStructuresLength),
				(m = n.sharedLength || 0),
				(y = n.slice(m)),
				(c = k),
				(g = []));
			for (let e = 0, t = k.length; e < t; e++) {
				let t = k[e],
					r = t[eR];
				((g[e] = r), (t[eR] = 0), r >= m + 64 && t.__keys__ && (y[r - m - 64] = t.__keys__));
			}
			if (((k = []), N && o.saveStructures && u)) {
				w = [];
				for (let e = b || 0; e < m; e++) {
					let t = n[e];
					if (!t) continue;
					let r = u;
					for (let e = 0, n = t.length; e < n && r; e++) r = r[t[e]];
					r &&
						r[eR] === e + 64 &&
						(w.push(r, e + 64, r.__keys__), (r[eR] = 0), (r.__keys__ = null));
				}
			}
			((n.length = m), (n.nextId = m + 64), (n.nextOwnId = void 0), (S = x), (x = 0));
		}
		((h = null), (eP = !1), (E = !1));
		let t = o.pack(e, s);
		return ((z = !0), t);
	} finally {
		if (
			(!z && P && _ && (_.length = B),
			(eP = !0),
			(E = P),
			(h = U),
			(p = v),
			(ej = O),
			(d = L),
			(eN = M),
			(t = T),
			(i = j),
			P)
		) {
			if ((I--, (r = N || r), (n = o.structures) && y)) {
				if (k !== c) for (let e = 0, t = k.length; e < t; e++) k[e][eR] = 0;
				let e = n.sharedLength || 0;
				if (n !== a)
					if (N || y.length > 0) {
						for (let e = 0; e < m; e++) void 0 !== a[e] && (n[e] = a[e]);
						((e = n.sharedLength = n.length = m), (o.lastNamedStructuresLength = b));
					} else I || r || (o.lastNamedStructuresLength = e);
				n.length = Math.max(e, m + y.length);
				for (let t = Math.max(0, e - m), r = y.length; t < r; t++)
					void 0 !== y[t] && (n[m + t] = y[t]);
				if (n.transitions !== u || n !== a)
					if (n !== a || n.transitions || e !== m) {
						(A(I && o.saveStructures ? Math.min(e, o.lastNamedStructuresLength || 0) : e),
							(w = null),
							(c = []),
							(g = []));
						for (let t = Math.max(0, e - m), r = y.length; t < r; t++) {
							let e = y[t];
							if (!e) continue;
							let r,
								i = n.transitions;
							for (let t = 0, n = e.length; t < n; t++) {
								let n = e[t];
								((r = i[n]) || (r = i[n] = Object.create(null)), (i = r));
							}
							i[eR] || (c.push(i), g.push(m + t + 64));
						}
					} else n.transitions = u;
				if (w)
					for (let e = 0, t = w.length; e < t; e += 3)
						((w[e][eR] = w[e + 1]), (w[e].__keys__ = w[e + 2]));
				k = c;
				for (let e = 0, t = g.length; e < t; e++) k[e][eR] || (k[e][eR] = g[e]);
				((n.nextId = l >= e + 64 ? l : e + 64), (n.nextOwnId = f), void 0 !== S && (x += S));
			}
		} else r = N;
	}
};
/** @line 435 */
() => {
	if (serializationsSinceTransitionRebuild < 10) serializationsSinceTransitionRebuild++;
	let sharedLength = structures.sharedLength || 0;
	if (structures.length > sharedLength && !isSequential) structures.length = sharedLength;
	if (transitionsCount > 1e4 && !reentrantDepth) {
		structures.transitions = null;
		serializationsSinceTransitionRebuild = 0;
		transitionsCount = 0;
		if (recordIdsToRemove.length > 0) recordIdsToRemove = [];
	} else if (recordIdsToRemove.length > 0 && !isSequential) {
		for (let i = 0, l = recordIdsToRemove.length; i < l; i++) {
			recordIdsToRemove[i][RECORD_SYMBOL] = 0;
		}
		recordIdsToRemove = [];
	}
};
/** @line 435 */
() => {
	Re < 10 && Re++;
	let a = i.sharedLength || 0;
	if ((i.length > a && !U && (i.length = a), ee > 1e4 && !$))
		((i.transitions = null), (Re = 0), (ee = 0), v.length > 0 && (v = []));
	else if (v.length > 0 && !U) {
		for (let p = 0, h = v.length; p < h; p++) v[p][K] = 0;
		v = [];
	}
};
/** @line 455 */
(value) => {
	var length = value.length;
	if (length < 16) {
		target[position2++] = 144 | length;
	} else if (length < 65536) {
		target[position2++] = 220;
		target[position2++] = length >> 8;
		target[position2++] = length & 255;
	} else {
		target[position2++] = 221;
		targetView.setUint32(position2, length);
		position2 += 4;
	}
	for (let i = 0; i < length; i++) {
		pack2(value[i]);
	}
};
/** @line 455 */
(a) => {
	var p = a.length;
	p < 16
		? (o[l++] = 144 | p)
		: p < 65536
			? ((o[l++] = 220), (o[l++] = p >> 8), (o[l++] = p & 255))
			: ((o[l++] = 221), L.setUint32(l, p), (l += 4));
	for (let h = 0; h < p; h++) R(a[h]);
};
/** @line 455 */
(e) => {
	var t = e.length;
	t < 16
		? (h[ej++] = 144 | t)
		: t < 65536
			? ((h[ej++] = 220), (h[ej++] = t >> 8), (h[ej++] = 255 & t))
			: ((h[ej++] = 221), p.setUint32(ej, t), (ej += 4));
	for (let r = 0; r < t; r++) L(e[r]);
};
/** @line 472 */
(value) => {
	if (position2 > safeEnd) target = makeRoom(position2);
	var type = typeof value;
	var length;
	if (type === "string") {
		let strLength = value.length;
		if (bundledStrings2 && strLength >= 4 && strLength < 4096) {
			if ((bundledStrings2.size += strLength) > MAX_BUNDLE_SIZE) {
				let extStart;
				let maxBytes2 =
					(bundledStrings2[0] ? bundledStrings2[0].length * 3 + bundledStrings2[1].length : 0) + 10;
				if (position2 + maxBytes2 > safeEnd) target = makeRoom(position2 + maxBytes2);
				let lastBundle;
				if (bundledStrings2.position) {
					lastBundle = bundledStrings2;
					target[position2] = 200;
					position2 += 3;
					target[position2++] = 98;
					extStart = position2 - start;
					position2 += 4;
					writeBundles(start, pack2, 0);
					targetView.setUint16(extStart + start - 3, position2 - start - extStart);
				} else {
					target[position2++] = 214;
					target[position2++] = 98;
					extStart = position2 - start;
					position2 += 4;
				}
				bundledStrings2 = ["", ""];
				bundledStrings2.previous = lastBundle;
				bundledStrings2.size = 0;
				bundledStrings2.position = extStart;
			}
			let twoByte = hasNonLatin.test(value);
			bundledStrings2[twoByte ? 0 : 1] += value;
			target[position2++] = 193;
			pack2(twoByte ? -strLength : strLength);
			return;
		}
		let headerSize;
		if (strLength < 32) {
			headerSize = 1;
		} else if (strLength < 256) {
			headerSize = 2;
		} else if (strLength < 65536) {
			headerSize = 3;
		} else {
			headerSize = 5;
		}
		let maxBytes = strLength * 3;
		if (position2 + maxBytes > safeEnd) target = makeRoom(position2 + maxBytes);
		if (strLength < 64 || !encodeUtf8) {
			let i,
				c1,
				c2,
				strPosition = position2 + headerSize;
			for (i = 0; i < strLength; i++) {
				c1 = value.charCodeAt(i);
				if (c1 < 128) {
					target[strPosition++] = c1;
				} else if (c1 < 2048) {
					target[strPosition++] = (c1 >> 6) | 192;
					target[strPosition++] = (c1 & 63) | 128;
				} else if ((c1 & 64512) === 55296 && ((c2 = value.charCodeAt(i + 1)) & 64512) === 56320) {
					c1 = 65536 + ((c1 & 1023) << 10) + (c2 & 1023);
					i++;
					target[strPosition++] = (c1 >> 18) | 240;
					target[strPosition++] = ((c1 >> 12) & 63) | 128;
					target[strPosition++] = ((c1 >> 6) & 63) | 128;
					target[strPosition++] = (c1 & 63) | 128;
				} else if ((c1 & 63488) === 55296) {
					target[strPosition++] = 239;
					target[strPosition++] = 191;
					target[strPosition++] = 189;
				} else {
					target[strPosition++] = (c1 >> 12) | 224;
					target[strPosition++] = ((c1 >> 6) & 63) | 128;
					target[strPosition++] = (c1 & 63) | 128;
				}
			}
			length = strPosition - position2 - headerSize;
		} else {
			length = encodeUtf8(value, position2 + headerSize);
		}
		if (length < 32) {
			target[position2++] = 160 | length;
		} else if (length < 256) {
			if (headerSize < 2) {
				target.copyWithin(position2 + 2, position2 + 1, position2 + 1 + length);
			}
			target[position2++] = 217;
			target[position2++] = length;
		} else if (length < 65536) {
			if (headerSize < 3) {
				target.copyWithin(position2 + 3, position2 + 2, position2 + 2 + length);
			}
			target[position2++] = 218;
			target[position2++] = length >> 8;
			target[position2++] = length & 255;
		} else {
			if (headerSize < 5) {
				target.copyWithin(position2 + 5, position2 + 3, position2 + 3 + length);
			}
			target[position2++] = 219;
			targetView.setUint32(position2, length);
			position2 += 4;
		}
		position2 += length;
	} else if (type === "number") {
		if (value >>> 0 === value) {
			if (
				value < 32 ||
				(value < 128 && this.useRecords === false) ||
				(value < 64 && !this._writeStruct)
			) {
				target[position2++] = value;
			} else if (value < 256) {
				target[position2++] = 204;
				target[position2++] = value;
			} else if (value < 65536) {
				target[position2++] = 205;
				target[position2++] = value >> 8;
				target[position2++] = value & 255;
			} else {
				target[position2++] = 206;
				targetView.setUint32(position2, value);
				position2 += 4;
			}
		} else if (value >> 0 === value) {
			if (value >= -32) {
				target[position2++] = 256 + value;
			} else if (value >= -128) {
				target[position2++] = 208;
				target[position2++] = value + 256;
			} else if (value >= -32768) {
				target[position2++] = 209;
				targetView.setInt16(position2, value);
				position2 += 2;
			} else {
				target[position2++] = 210;
				targetView.setInt32(position2, value);
				position2 += 4;
			}
		} else {
			let useFloat32;
			if ((useFloat32 = this.useFloat32) > 0 && value < 4294967296 && value >= -2147483648) {
				target[position2++] = 202;
				targetView.setFloat32(position2, value);
				let xShifted;
				if (
					useFloat32 < 4 || // this checks for rounding of numbers that were encoded in 32-bit float to nearest significant decimal digit that could be preserved
					(xShifted =
						value * mult10[((target[position2] & 127) << 1) | (target[position2 + 1] >> 7)]) >>
						0 ===
						xShifted
				) {
					position2 += 4;
					return;
				} else position2--;
			}
			target[position2++] = 203;
			targetView.setFloat64(position2, value);
			position2 += 8;
		}
	} else if (type === "object" || type === "function") {
		if (!value) target[position2++] = 192;
		else {
			if (referenceMap2) {
				let referee = referenceMap2.get(value);
				if (referee) {
					if (!referee.id) {
						let idsToInsert = referenceMap2.idsToInsert || (referenceMap2.idsToInsert = []);
						referee.id = idsToInsert.push(referee);
					}
					target[position2++] = 214;
					target[position2++] = 112;
					targetView.setUint32(position2, referee.id);
					position2 += 4;
					return;
				} else referenceMap2.set(value, { offset: position2 - start });
			}
			let constructor = value.constructor;
			if (constructor === Object) {
				writeObject(value);
			} else if (constructor === Array) {
				packArray(value);
			} else if (constructor === Map) {
				if (this.mapAsEmptyObject) target[position2++] = 128;
				else {
					length = value.size;
					if (length < 16) {
						target[position2++] = 128 | length;
					} else if (length < 65536) {
						target[position2++] = 222;
						target[position2++] = length >> 8;
						target[position2++] = length & 255;
					} else {
						target[position2++] = 223;
						targetView.setUint32(position2, length);
						position2 += 4;
					}
					for (let [key, entryValue] of value) {
						pack2(key);
						pack2(entryValue);
					}
				}
			} else {
				for (let i = 0, l = extensions.length; i < l; i++) {
					let extensionClass = extensionClasses[i];
					if (value instanceof extensionClass) {
						if (
							value.constructor !== extensionClass &&
							i >= l - builtInExtensionCount &&
							packr.useToJSON !== false &&
							value.toJSON !== void 0 &&
							value.toJSON !== dateToJSON &&
							!ArrayBuffer.isView(value)
						) {
							break;
						}
						let extension = extensions[i];
						if (extension.write) {
							if (extension.type) {
								target[position2++] = 212;
								target[position2++] = extension.type;
								target[position2++] = 0;
							}
							let writeResult = extension.write.call(this, value);
							if (writeResult === value) {
								if (Array.isArray(value)) {
									packArray(value);
								} else {
									writeObject(value);
								}
							} else {
								pack2(writeResult);
							}
							return;
						}
						let currentTarget = target;
						let currentTargetView = targetView;
						let currentPosition = position2;
						let currentBundledStrings = bundledStrings2;
						target = null;
						let result;
						try {
							result = extension.pack.call(
								this,
								value,
								(size) => {
									target = currentTarget;
									currentTarget = null;
									position2 += size;
									if (position2 > safeEnd) makeRoom(position2);
									return {
										target,
										targetView,
										position: position2 - size,
									};
								},
								pack2,
							);
						} finally {
							if (currentTarget) {
								target = currentTarget;
								targetView = currentTargetView;
								position2 = currentPosition;
								bundledStrings2 = currentBundledStrings;
								safeEnd = target.length - 10;
							}
						}
						if (result) {
							if (result.length + position2 > safeEnd) makeRoom(result.length + position2);
							position2 = writeExtensionData(result, target, position2, extension.type);
						}
						return;
					}
				}
				if (Array.isArray(value)) {
					packArray(value);
				} else {
					if (packr.useToJSON !== false && value.toJSON) {
						const json = value.toJSON();
						if (json !== value) return pack2(json);
					}
					if (type === "function") return pack2(this.writeFunction && this.writeFunction(value));
					writeObject(value);
				}
			}
		}
	} else if (type === "boolean") {
		target[position2++] = value ? 195 : 194;
	} else if (type === "bigint") {
		if (value < 9223372036854776e3 && value >= -9223372036854776e3) {
			target[position2++] = 211;
			targetView.setBigInt64(position2, value);
		} else if (value < 18446744073709552e3 && value > 0) {
			target[position2++] = 207;
			targetView.setBigUint64(position2, value);
		} else {
			if (this.largeBigIntToFloat) {
				target[position2++] = 203;
				targetView.setFloat64(position2, Number(value));
			} else if (this.largeBigIntToString) {
				return pack2(value.toString());
			} else if (this.useBigIntExtension || this.moreTypes) {
				let empty = value < 0 ? BigInt(-1) : BigInt(0);
				let array;
				if (value >> BigInt(65536) === empty) {
					let mask = BigInt(18446744073709552e3) - BigInt(1);
					let chunks = [];
					while (true) {
						chunks.push(value & mask);
						if (value >> BigInt(63) === empty) break;
						value >>= BigInt(64);
					}
					array = new Uint8Array(new BigUint64Array(chunks).buffer);
					array.reverse();
				} else {
					let invert = value < 0;
					let string = (invert ? ~value : value).toString(16);
					if (string.length % 2) {
						string = "0" + string;
					} else if (parseInt(string.charAt(0), 16) >= 8) {
						string = "00" + string;
					}
					if (hasNodeBuffer) {
						array = Buffer.from(string, "hex");
					} else {
						array = new Uint8Array(string.length / 2);
						for (let i = 0; i < array.length; i++) {
							array[i] = parseInt(string.slice(i * 2, i * 2 + 2), 16);
						}
					}
					if (invert) {
						for (let i = 0; i < array.length; i++) array[i] = ~array[i];
					}
				}
				if (array.length + position2 > safeEnd) makeRoom(array.length + position2);
				position2 = writeExtensionData(array, target, position2, 66);
				return;
			} else {
				throw new RangeError(
					value +
						" was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string",
				);
			}
		}
		position2 += 8;
	} else if (type === "undefined") {
		if (this.encodeUndefinedAsNil) target[position2++] = 192;
		else {
			target[position2++] = 212;
			target[position2++] = 0;
			target[position2++] = 0;
		}
	} else {
		throw new Error("Unknown type: " + type);
	}
};
/** @line 472 */
(a) => {
	l > J && (o = le(l));
	var p = typeof a,
		h;
	if (p === "string") {
		let c = a.length;
		if (P && c >= 4 && c < 4096) {
			if ((P.size += c) > Ir) {
				let w,
					O = (P[0] ? P[0].length * 3 + P[1].length : 0) + 10;
				l + O > J && (o = le(l + O));
				let E;
				(P.position
					? ((E = P),
						(o[l] = 200),
						(l += 3),
						(o[l++] = 98),
						(w = l - r),
						(l += 4),
						tr(r, R, 0),
						L.setUint16(w + r - 3, l - r - w))
					: ((o[l++] = 214), (o[l++] = 98), (w = l - r), (l += 4)),
					(P = ["", ""]),
					(P.previous = E),
					(P.size = 0),
					(P.position = w));
			}
			let S = _r.test(a);
			((P[S ? 0 : 1] += a), (o[l++] = 193), R(S ? -c : c));
			return;
		}
		let x;
		c < 32 ? (x = 1) : c < 256 ? (x = 2) : c < 65536 ? (x = 3) : (x = 5);
		let m = c * 3;
		if ((l + m > J && (o = le(l + m)), c < 64 || !d)) {
			let S,
				w,
				O,
				E = l + x;
			for (S = 0; S < c; S++)
				((w = a.charCodeAt(S)),
					w < 128
						? (o[E++] = w)
						: w < 2048
							? ((o[E++] = (w >> 6) | 192), (o[E++] = (w & 63) | 128))
							: (w & 64512) === 55296 && ((O = a.charCodeAt(S + 1)) & 64512) === 56320
								? ((w = 65536 + ((w & 1023) << 10) + (O & 1023)),
									S++,
									(o[E++] = (w >> 18) | 240),
									(o[E++] = ((w >> 12) & 63) | 128),
									(o[E++] = ((w >> 6) & 63) | 128),
									(o[E++] = (w & 63) | 128))
								: (w & 63488) === 55296
									? ((o[E++] = 239), (o[E++] = 191), (o[E++] = 189))
									: ((o[E++] = (w >> 12) | 224),
										(o[E++] = ((w >> 6) & 63) | 128),
										(o[E++] = (w & 63) | 128)));
			h = E - l - x;
		} else h = d(a, l + x);
		(h < 32
			? (o[l++] = 160 | h)
			: h < 256
				? (x < 2 && o.copyWithin(l + 2, l + 1, l + 1 + h), (o[l++] = 217), (o[l++] = h))
				: h < 65536
					? (x < 3 && o.copyWithin(l + 3, l + 2, l + 2 + h),
						(o[l++] = 218),
						(o[l++] = h >> 8),
						(o[l++] = h & 255))
					: (x < 5 && o.copyWithin(l + 5, l + 3, l + 3 + h),
						(o[l++] = 219),
						L.setUint32(l, h),
						(l += 4)),
			(l += h));
	} else if (p === "number")
		if (a >>> 0 === a)
			a < 32 || (a < 128 && this.useRecords === !1) || (a < 64 && !this._writeStruct)
				? (o[l++] = a)
				: a < 256
					? ((o[l++] = 204), (o[l++] = a))
					: a < 65536
						? ((o[l++] = 205), (o[l++] = a >> 8), (o[l++] = a & 255))
						: ((o[l++] = 206), L.setUint32(l, a), (l += 4));
		else if (a >> 0 === a)
			a >= -32
				? (o[l++] = 256 + a)
				: a >= -128
					? ((o[l++] = 208), (o[l++] = a + 256))
					: a >= -32768
						? ((o[l++] = 209), L.setInt16(l, a), (l += 2))
						: ((o[l++] = 210), L.setInt32(l, a), (l += 4));
		else {
			let c;
			if ((c = this.useFloat32) > 0 && a < 4294967296 && a >= -2147483648) {
				((o[l++] = 202), L.setFloat32(l, a));
				let x;
				if (c < 4 || (x = a * Te[((o[l] & 127) << 1) | (o[l + 1] >> 7)]) >> 0 === x) {
					l += 4;
					return;
				} else l--;
			}
			((o[l++] = 203), L.setFloat64(l, a), (l += 8));
		}
	else if (p === "object" || p === "function")
		if (!a) o[l++] = 192;
		else {
			if (u) {
				let x = u.get(a);
				if (x) {
					if (!x.id) {
						let m = u.idsToInsert || (u.idsToInsert = []);
						x.id = m.push(x);
					}
					((o[l++] = 214), (o[l++] = 112), L.setUint32(l, x.id), (l += 4));
					return;
				} else u.set(a, { offset: l - r });
			}
			let c = a.constructor;
			if (c === Object) Ne(a);
			else if (c === Array) He(a);
			else if (c === Map)
				if (this.mapAsEmptyObject) o[l++] = 128;
				else {
					((h = a.size),
						h < 16
							? (o[l++] = 128 | h)
							: h < 65536
								? ((o[l++] = 222), (o[l++] = h >> 8), (o[l++] = h & 255))
								: ((o[l++] = 223), L.setUint32(l, h), (l += 4)));
					for (let [x, m] of a) (R(x), R(m));
				}
			else {
				for (let x = 0, m = Pe.length; x < m; x++) {
					let S = qe[x];
					if (a instanceof S) {
						if (
							a.constructor !== S &&
							x >= m - Or &&
							y.useToJSON !== !1 &&
							a.toJSON !== void 0 &&
							a.toJSON !== Ar &&
							!ArrayBuffer.isView(a)
						)
							break;
						let w = Pe[x];
						if (w.write) {
							w.type && ((o[l++] = 212), (o[l++] = w.type), (o[l++] = 0));
							let ae = w.write.call(this, a);
							ae === a ? (Array.isArray(a) ? He(a) : Ne(a)) : R(ae);
							return;
						}
						let O = o,
							E = L,
							C = l,
							H = P;
						o = null;
						let Z;
						try {
							Z = w.pack.call(
								this,
								a,
								(ae) => (
									(o = O),
									(O = null),
									(l += ae),
									l > J && le(l),
									{ target: o, targetView: L, position: l - ae }
								),
								R,
							);
						} finally {
							O && ((o = O), (L = E), (l = C), (P = H), (J = o.length - 10));
						}
						Z && (Z.length + l > J && le(Z.length + l), (l = er(Z, o, l, w.type)));
						return;
					}
				}
				if (Array.isArray(a)) He(a);
				else {
					if (y.useToJSON !== !1 && a.toJSON) {
						let x = a.toJSON();
						if (x !== a) return R(x);
					}
					if (p === "function") return R(this.writeFunction && this.writeFunction(a));
					Ne(a);
				}
			}
		}
	else if (p === "boolean") o[l++] = a ? 195 : 194;
	else if (p === "bigint") {
		if (a < 9223372036854776e3 && a >= -9223372036854776e3) ((o[l++] = 211), L.setBigInt64(l, a));
		else if (a < 18446744073709552e3 && a > 0) ((o[l++] = 207), L.setBigUint64(l, a));
		else if (this.largeBigIntToFloat) ((o[l++] = 203), L.setFloat64(l, Number(a)));
		else {
			if (this.largeBigIntToString) return R(a.toString());
			if (this.useBigIntExtension || this.moreTypes) {
				let c = a < 0 ? BigInt(-1) : BigInt(0),
					x;
				if (a >> BigInt(65536) === c) {
					let m = BigInt(18446744073709552e3) - BigInt(1),
						S = [];
					for (; S.push(a & m), a >> BigInt(63) !== c;) a >>= BigInt(64);
					((x = new Uint8Array(new BigUint64Array(S).buffer)), x.reverse());
				} else {
					let m = a < 0,
						S = (m ? ~a : a).toString(16);
					if ((S.length % 2 ? (S = "0" + S) : parseInt(S.charAt(0), 16) >= 8 && (S = "00" + S), Xe))
						x = Buffer.from(S, "hex");
					else {
						x = new Uint8Array(S.length / 2);
						for (let w = 0; w < x.length; w++) x[w] = parseInt(S.slice(w * 2, w * 2 + 2), 16);
					}
					if (m) for (let w = 0; w < x.length; w++) x[w] = ~x[w];
				}
				(x.length + l > J && le(x.length + l), (l = er(x, o, l, 66)));
				return;
			} else
				throw new RangeError(
					a +
						" was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string",
				);
		}
		l += 8;
	} else if (p === "undefined")
		this.encodeUndefinedAsNil ? (o[l++] = 192) : ((o[l++] = 212), (o[l++] = 0), (o[l++] = 0));
	else throw new Error("Unknown type: " + p);
};
/** @line 472 */
(e) => {
	ej > d && (h = z(ej));
	var r,
		n = typeof e;
	if ("string" === n) {
		let n,
			i = e.length;
		if (eN && i >= 4 && i < 4096) {
			if ((eN.size += i) > 21760) {
				let e,
					r,
					n = (eN[0] ? 3 * eN[0].length + eN[1].length : 0) + 10;
				(ej + n > d && (h = z(ej + n)),
					eN.position
						? ((r = eN),
							(h[ej] = 200),
							(ej += 3),
							(h[ej++] = 98),
							(e = ej - t),
							(ej += 4),
							eK(t, L, 0),
							p.setUint16(e + t - 3, ej - t - e))
						: ((h[ej++] = 214), (h[ej++] = 98), (e = ej - t), (ej += 4)),
					((eN = ["", ""]).previous = r),
					(eN.size = 0),
					(eN.position = e));
			}
			let r = ez.test(e);
			((eN[+!r] += e), (h[ej++] = 193), L(r ? -i : i));
			return;
		}
		n = i < 32 ? 1 : i < 256 ? 2 : i < 65536 ? 3 : 5;
		let o = 3 * i;
		if ((ej + o > d && (h = z(ej + o)), i < 64 || !s)) {
			let t,
				s,
				o,
				a = ej + n;
			for (t = 0; t < i; t++)
				(s = e.charCodeAt(t)) < 128
					? (h[a++] = s)
					: s < 2048
						? ((h[a++] = (s >> 6) | 192), (h[a++] = (63 & s) | 128))
						: (64512 & s) == 55296 && (64512 & (o = e.charCodeAt(t + 1))) == 56320
							? ((s = 65536 + ((1023 & s) << 10) + (1023 & o)),
								t++,
								(h[a++] = (s >> 18) | 240),
								(h[a++] = ((s >> 12) & 63) | 128),
								(h[a++] = ((s >> 6) & 63) | 128),
								(h[a++] = (63 & s) | 128))
							: (63488 & s) == 55296
								? ((h[a++] = 239), (h[a++] = 191), (h[a++] = 189))
								: ((h[a++] = (s >> 12) | 224),
									(h[a++] = ((s >> 6) & 63) | 128),
									(h[a++] = (63 & s) | 128));
			r = a - ej - n;
		} else r = s(e, ej + n);
		(r < 32
			? (h[ej++] = 160 | r)
			: r < 256
				? (n < 2 && h.copyWithin(ej + 2, ej + 1, ej + 1 + r), (h[ej++] = 217), (h[ej++] = r))
				: r < 65536
					? (n < 3 && h.copyWithin(ej + 3, ej + 2, ej + 2 + r),
						(h[ej++] = 218),
						(h[ej++] = r >> 8),
						(h[ej++] = 255 & r))
					: (n < 5 && h.copyWithin(ej + 5, ej + 3, ej + 3 + r),
						(h[ej++] = 219),
						p.setUint32(ej, r),
						(ej += 4)),
			(ej += r));
	} else if ("number" === n)
		if (e >>> 0 === e)
			e < 32 || (e < 128 && !1 === this.useRecords) || (e < 64 && !this._writeStruct)
				? (h[ej++] = e)
				: e < 256
					? ((h[ej++] = 204), (h[ej++] = e))
					: e < 65536
						? ((h[ej++] = 205), (h[ej++] = e >> 8), (h[ej++] = 255 & e))
						: ((h[ej++] = 206), p.setUint32(ej, e), (ej += 4));
		else if ((0 | e) === e)
			e >= -32
				? (h[ej++] = 256 + e)
				: e >= -128
					? ((h[ej++] = 208), (h[ej++] = e + 256))
					: e >= -32768
						? ((h[ej++] = 209), p.setInt16(ej, e), (ej += 2))
						: ((h[ej++] = 210), p.setInt32(ej, e), (ej += 4));
		else {
			let t;
			if ((t = this.useFloat32) > 0 && e < 0x100000000 && e >= -0x80000000) {
				let r;
				if (
					((h[ej++] = 202),
					p.setFloat32(ej, e),
					t < 4 || (0 | (r = e * eS[((127 & h[ej]) << 1) | (h[ej + 1] >> 7)])) === r)
				) {
					ej += 4;
					return;
				}
				ej--;
			}
			((h[ej++] = 203), p.setFloat64(ej, e), (ej += 8));
		}
	else if ("object" === n || "function" === n)
		if (e) {
			if (i) {
				let r = i.get(e);
				if (r) {
					(r.id || (r.id = (i.idsToInsert || (i.idsToInsert = [])).push(r)),
						(h[ej++] = 214),
						(h[ej++] = 112),
						p.setUint32(ej, r.id),
						(ej += 4));
					return;
				}
				i.set(e, { offset: ej - t });
			}
			let s = e.constructor;
			if (s === Object) N(e);
			else if (s === Array) O(e);
			else if (s === Map)
				if (this.mapAsEmptyObject) h[ej++] = 128;
				else
					for (let [t, n] of ((r = e.size) < 16
						? (h[ej++] = 128 | r)
						: r < 65536
							? ((h[ej++] = 222), (h[ej++] = r >> 8), (h[ej++] = 255 & r))
							: ((h[ej++] = 223), p.setUint32(ej, r), (ej += 4)),
					e))
						(L(t), L(n));
			else {
				for (let t = 0, r = f.length; t < r; t++) {
					let n = c[t];
					if (e instanceof n) {
						let i;
						if (
							e.constructor !== n &&
							t >= r - eF &&
							!1 !== o.useToJSON &&
							void 0 !== e.toJSON &&
							e.toJSON !== eD &&
							!ArrayBuffer.isView(e)
						)
							break;
						let s = f[t];
						if (s.write) {
							s.type && ((h[ej++] = 212), (h[ej++] = s.type), (h[ej++] = 0));
							let t = s.write.call(this, e);
							t === e ? (Array.isArray(e) ? O(e) : N(e)) : L(t);
							return;
						}
						let a = h,
							u = p,
							l = ej,
							c = eN;
						h = null;
						try {
							i = s.pack.call(
								this,
								e,
								(e) => (
									(h = a),
									(a = null),
									(ej += e) > d && z(ej),
									{ target: h, targetView: p, position: ej - e }
								),
								L,
							);
						} finally {
							a && ((h = a), (p = u), (ej = l), (eN = c), (d = h.length - 10));
						}
						i && (i.length + ej > d && z(i.length + ej), (ej = eW(i, h, ej, s.type)));
						return;
					}
				}
				if (Array.isArray(e)) O(e);
				else {
					if (!1 !== o.useToJSON && e.toJSON) {
						let t = e.toJSON();
						if (t !== e) return L(t);
					}
					if ("function" === n) return L(this.writeFunction && this.writeFunction(e));
					N(e);
				}
			}
		} else h[ej++] = 192;
	else if ("boolean" === n) h[ej++] = e ? 195 : 194;
	else if ("bigint" === n) {
		if (e < 0x8000000000000000 && e >= -0x8000000000000000) ((h[ej++] = 211), p.setBigInt64(ej, e));
		else if (e < 0xffffffffffffffff && e > 0) ((h[ej++] = 207), p.setBigUint64(ej, e));
		else if (this.largeBigIntToFloat) ((h[ej++] = 203), p.setFloat64(ej, Number(e)));
		else if (this.largeBigIntToString) return L(e.toString());
		else if (this.useBigIntExtension || this.moreTypes) {
			let t,
				r = e < 0 ? BigInt(-1) : BigInt(0);
			if (e >> BigInt(65536) === r) {
				let n = BigInt(0xffffffffffffffff) - BigInt(1),
					i = [];
				for (; i.push(e & n), e >> BigInt(63) !== r;) e >>= BigInt(64);
				(t = new Uint8Array(new BigUint64Array(i).buffer)).reverse();
			} else {
				let r = e < 0,
					n = (r ? ~e : e).toString(16);
				if ((n.length % 2 ? (n = "0" + n) : parseInt(n.charAt(0), 16) >= 8 && (n = "00" + n), eO))
					t = Buffer.from(n, "hex");
				else {
					t = new Uint8Array(n.length / 2);
					for (let e = 0; e < t.length; e++) t[e] = parseInt(n.slice(2 * e, 2 * e + 2), 16);
				}
				if (r) for (let e = 0; e < t.length; e++) t[e] = ~t[e];
			}
			(t.length + ej > d && z(t.length + ej), (ej = eW(t, h, ej, 66)));
			return;
		} else
			throw RangeError(
				e +
					" was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string",
			);
		ej += 8;
	} else if ("undefined" === n)
		this.encodeUndefinedAsNil ? (h[ej++] = 192) : ((h[ej++] = 212), (h[ej++] = 0), (h[ej++] = 0));
	else throw Error("Unknown type: " + n);
};
/** @line 732 */
(size) => {
	target = currentTarget;
	currentTarget = null;
	position2 += size;
	if (position2 > safeEnd) makeRoom(position2);
	return {
		target,
		targetView,
		position: position2 - size,
	};
};
/** @line 732 */
(ae) => (
	(o = O),
	(O = null),
	(l += ae),
	l > J && le(l),
	{ target: o, targetView: L, position: l - ae }
);
/** @line 732 */
(e) => (
	(h = a),
	(a = null),
	(ej += e) > d && z(ej),
	{ target: h, targetView: p, position: ej - e }
);
/** @line 862 */
(object) => {
	let keys;
	if (this.skipValues) {
		keys = [];
		for (let key2 in object) {
			if (
				(typeof object.hasOwnProperty !== "function" || object.hasOwnProperty(key2)) &&
				!this.skipValues.includes(object[key2])
			)
				keys.push(key2);
		}
	} else {
		keys = Object.keys(object);
	}
	let length = keys.length;
	if (length < 16) {
		target[position2++] = 128 | length;
	} else if (length < 65536) {
		target[position2++] = 222;
		target[position2++] = length >> 8;
		target[position2++] = length & 255;
	} else {
		target[position2++] = 223;
		targetView.setUint32(position2, length);
		position2 += 4;
	}
	let key;
	if (this.coercibleKeyAsNumber) {
		for (let i = 0; i < length; i++) {
			key = keys[i];
			let num = Number(key);
			pack2(isNaN(num) ? key : num);
			pack2(object[key]);
		}
	} else {
		for (let i = 0; i < length; i++) {
			pack2((key = keys[i]));
			pack2(object[key]);
		}
	}
};
/** @line 862 */
(a) => {
	let p;
	if (this.skipValues) {
		p = [];
		for (let x in a)
			(typeof a.hasOwnProperty != "function" || a.hasOwnProperty(x)) &&
				!this.skipValues.includes(a[x]) &&
				p.push(x);
	} else p = Object.keys(a);
	let h = p.length;
	h < 16
		? (o[l++] = 128 | h)
		: h < 65536
			? ((o[l++] = 222), (o[l++] = h >> 8), (o[l++] = h & 255))
			: ((o[l++] = 223), L.setUint32(l, h), (l += 4));
	let c;
	if (this.coercibleKeyAsNumber)
		for (let x = 0; x < h; x++) {
			c = p[x];
			let m = Number(c);
			(R(isNaN(m) ? c : m), R(a[c]));
		}
	else for (let x = 0; x < h; x++) (R((c = p[x])), R(a[c]));
};
/** @line 862 */
(e) => {
	let t, r;
	if (this.skipValues)
		for (let r in ((t = []), e))
			("function" != typeof e.hasOwnProperty || e.hasOwnProperty(r)) &&
				!this.skipValues.includes(e[r]) &&
				t.push(r);
	else t = Object.keys(e);
	let n = t.length;
	if (
		(n < 16
			? (h[ej++] = 128 | n)
			: n < 65536
				? ((h[ej++] = 222), (h[ej++] = n >> 8), (h[ej++] = 255 & n))
				: ((h[ej++] = 223), p.setUint32(ej, n), (ej += 4)),
		this.coercibleKeyAsNumber)
	)
		for (let i = 0; i < n; i++) {
			let n = Number((r = t[i]));
			(L(isNaN(n) ? r : n), L(e[r]));
		}
	else for (let i = 0; i < n; i++) (L((r = t[i])), L(e[r]));
};
/** @line 903 */
(object) => {
	target[position2++] = 222;
	let objectOffset = position2 - start;
	position2 += 2;
	let size = 0;
	for (let key in object) {
		if (typeof object.hasOwnProperty !== "function" || object.hasOwnProperty(key)) {
			pack2(key);
			pack2(object[key]);
			size++;
		}
	}
	if (size > 65535) {
		throw new Error(
			'Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object',
		);
	}
	target[objectOffset++ + start] = size >> 8;
	target[objectOffset + start] = size & 255;
};
/** @line 903 */
(a) => {
	o[l++] = 222;
	let p = l - r;
	l += 2;
	let h = 0;
	for (let c in a)
		(typeof a.hasOwnProperty != "function" || a.hasOwnProperty(c)) && (R(c), R(a[c]), h++);
	if (h > 65535)
		throw new Error(
			'Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object',
		);
	((o[p++ + r] = h >> 8), (o[p + r] = h & 255));
};
/** @line 903 */
(e) => {
	h[ej++] = 222;
	let r = ej - t;
	ej += 2;
	let n = 0;
	for (let t in e)
		("function" != typeof e.hasOwnProperty || e.hasOwnProperty(t)) && (L(t), L(e[t]), n++);
	if (n > 65535)
		throw Error(
			'Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object',
		);
	((h[r++ + t] = n >> 8), (h[r + t] = 255 & n));
};
/** @line 925 */
(object) => {
	let nextTransition,
		transition =
			structures.transitions || (structures.transitions = /* @__PURE__ */ Object.create(null));
	let objectOffset = position2++ - start;
	let wroteKeys;
	for (let key in object) {
		if (typeof object.hasOwnProperty !== "function" || object.hasOwnProperty(key)) {
			nextTransition = transition[key];
			if (nextTransition) transition = nextTransition;
			else {
				let keys = Object.keys(object);
				let lastTransition = transition;
				transition = structures.transitions;
				let newTransitions = 0;
				for (let i = 0, l = keys.length; i < l; i++) {
					let key2 = keys[i];
					nextTransition = transition[key2];
					if (!nextTransition) {
						nextTransition = transition[key2] = /* @__PURE__ */ Object.create(null);
						newTransitions++;
					}
					transition = nextTransition;
				}
				if (objectOffset + start + 1 == position2) {
					position2--;
					newRecord(transition, keys, newTransitions);
				} else insertNewRecord(transition, keys, objectOffset, newTransitions);
				wroteKeys = true;
				transition = lastTransition[key];
			}
			pack2(object[key]);
		}
	}
	if (!wroteKeys) {
		let recordId = transition[RECORD_SYMBOL];
		if (recordId) target[objectOffset + start] = recordId;
		else insertNewRecord(transition, Object.keys(object), objectOffset, 0);
	}
};
/** @line 925 */
(a) => {
	let p,
		h = i.transitions || (i.transitions = Object.create(null)),
		c = l++ - r,
		x;
	for (let m in a)
		if (typeof a.hasOwnProperty != "function" || a.hasOwnProperty(m)) {
			if (((p = h[m]), p)) h = p;
			else {
				let S = Object.keys(a),
					w = h;
				h = i.transitions;
				let O = 0;
				for (let E = 0, C = S.length; E < C; E++) {
					let H = S[E];
					((p = h[H]), p || ((p = h[H] = Object.create(null)), O++), (h = p));
				}
				(c + r + 1 == l ? (l--, Qe(h, S, O)) : Bt(h, S, c, O), (x = !0), (h = w[m]));
			}
			R(a[m]);
		}
	if (!x) {
		let m = h[K];
		m ? (o[c + r] = m) : Bt(h, Object.keys(a), c, 0);
	}
};
/** @line 925 */
(e) => {
	let r,
		i,
		s = n.transitions || (n.transitions = Object.create(null)),
		o = ej++ - t;
	for (let a in e)
		if ("function" != typeof e.hasOwnProperty || e.hasOwnProperty(a)) {
			if ((i = s[a])) s = i;
			else {
				let u = Object.keys(e),
					l = s;
				s = n.transitions;
				let f = 0;
				for (let e = 0, t = u.length; e < t; e++) {
					let t = u[e];
					(!(i = s[t]) && ((i = s[t] = Object.create(null)), f++), (s = i));
				}
				(o + t + 1 == ej ? (ej--, R(s, u, f)) : V(s, u, o, f), (r = !0), (s = l[a]));
			}
			L(e[a]);
		}
	if (!r) {
		let r = s[eR];
		r ? (h[o + t] = r) : V(s, Object.keys(e), o, 0);
	}
};
/** @line 969 */
(object) => {
	let nextTransition,
		transition =
			structures.transitions || (structures.transitions = /* @__PURE__ */ Object.create(null));
	let newTransitions = 0;
	for (let key in object)
		if (typeof object.hasOwnProperty !== "function" || object.hasOwnProperty(key)) {
			nextTransition = transition[key];
			if (!nextTransition) {
				nextTransition = transition[key] = /* @__PURE__ */ Object.create(null);
				newTransitions++;
			}
			transition = nextTransition;
		}
	let recordId = transition[RECORD_SYMBOL];
	if (recordId) {
		if (recordId >= 96 && useTwoByteRecords) {
			target[position2++] = ((recordId -= 96) & 31) + 96;
			target[position2++] = recordId >> 5;
		} else target[position2++] = recordId;
	} else if (
		newRecord(transition, transition.__keys__ || Object.keys(object), newTransitions) === false
	) {
		return writePlainObject(object);
	}
	for (let key in object)
		if (typeof object.hasOwnProperty !== "function" || object.hasOwnProperty(key)) {
			pack2(object[key]);
		}
};
/** @line 969 */
(a) => {
	let p,
		h = i.transitions || (i.transitions = Object.create(null)),
		c = 0;
	for (let m in a)
		(typeof a.hasOwnProperty != "function" || a.hasOwnProperty(m)) &&
			((p = h[m]), p || ((p = h[m] = Object.create(null)), c++), (h = p));
	let x = h[K];
	if (x) x >= 96 && F ? ((o[l++] = ((x -= 96) & 31) + 96), (o[l++] = x >> 5)) : (o[l++] = x);
	else if (Qe(h, h.__keys__ || Object.keys(a), c) === !1) return Ge(a);
	for (let m in a) (typeof a.hasOwnProperty != "function" || a.hasOwnProperty(m)) && R(a[m]);
};
/** @line 969 */
(e) => {
	let t,
		r = n.transitions || (n.transitions = Object.create(null)),
		i = 0;
	for (let n in e)
		("function" != typeof e.hasOwnProperty || e.hasOwnProperty(n)) &&
			(!(t = r[n]) && ((t = r[n] = Object.create(null)), i++), (r = t));
	let s = r[eR];
	if (s) s >= 96 && b ? ((h[ej++] = (31 & (s -= 96)) + 96), (h[ej++] = s >> 5)) : (h[ej++] = s);
	else if (!1 === R(r, r.__keys__ || Object.keys(e), i)) return M(e);
	for (let t in e) ("function" != typeof e.hasOwnProperty || e.hasOwnProperty(t)) && L(e[t]);
};
/** @line 1004 */
(object) => {
	let newPosition = packr._writeStruct(
		object,
		target,
		start,
		position2,
		structures,
		makeRoom,
		(value, newPosition2, notifySharedUpdate) => {
			if (notifySharedUpdate) return (hasSharedUpdate = true);
			position2 = newPosition2;
			let startTarget = target;
			pack2(value);
			resetStructures();
			if (startTarget !== target) {
				return { position: position2, targetView, target };
			}
			return position2;
		},
	);
	if (newPosition === 0) return writeObject(object);
	position2 = newPosition;
};
/** @line 1004 */
(a) => {
	let p = y._writeStruct(a, o, r, l, i, le, (h, c, x) => {
		if (x) return (s = !0);
		l = c;
		let m = o;
		return (R(h), St(), m !== o ? { position: l, targetView: L, target: o } : l);
	});
	if (p === 0) return Ne(a);
	l = p;
};
/** @line 1004 */
(e) => {
	let i = o._writeStruct(e, h, t, ej, n, z, (e, t, n) => {
		if (n) return (r = !0);
		ej = t;
		let i = h;
		return (L(e), v(), i !== h) ? { position: ej, targetView: p, target: h } : ej;
	});
	if (0 === i) return N(e);
	ej = i;
};
/** @line 1005 */
(value, newPosition2, notifySharedUpdate) => {
	if (notifySharedUpdate) return (hasSharedUpdate = true);
	position2 = newPosition2;
	let startTarget = target;
	pack2(value);
	resetStructures();
	if (startTarget !== target) {
		return { position: position2, targetView, target };
	}
	return position2;
};
/** @line 1005 */
(h, c, x) => {
	if (x) return (s = !0);
	l = c;
	let m = o;
	return (R(h), St(), m !== o ? { position: l, targetView: L, target: o } : l);
};
/** @line 1005 */
(e, t, n) => {
	if (n) return (r = !0);
	ej = t;
	let i = h;
	return (L(e), v(), i !== h) ? { position: ej, targetView: p, target: h } : ej;
};
/** @line 1022 */
(end) => {
	let newSize;
	if (end > 16777216) {
		if (end - start > MAX_BUFFER_SIZE)
			throw new Error("Packed buffer would be larger than maximum buffer size");
		newSize = Math.min(
			MAX_BUFFER_SIZE,
			Math.round(Math.max((end - start) * (end > 67108864 ? 1.25 : 2), 4194304) / 4096) * 4096,
		);
	} else newSize = ((Math.max((end - start) << 2, target.length - 1) >> 12) + 1) << 12;
	let newBuffer = new ByteArrayAllocate(newSize);
	targetView =
		newBuffer.dataView || (newBuffer.dataView = new DataView(newBuffer.buffer, 0, newSize));
	end = Math.min(end, target.length);
	if (target.copy) target.copy(newBuffer, 0, start, end);
	else newBuffer.set(target.slice(start, end));
	position2 -= start;
	start = 0;
	safeEnd = newBuffer.length - 10;
	return (target = newBuffer);
};
/** @line 1022 */
(a) => {
	let p;
	if (a > 16777216) {
		if (a - r > Wt) throw new Error("Packed buffer would be larger than maximum buffer size");
		p = Math.min(
			Wt,
			Math.round(Math.max((a - r) * (a > 67108864 ? 1.25 : 2), 4194304) / 4096) * 4096,
		);
	} else p = ((Math.max((a - r) << 2, o.length - 1) >> 12) + 1) << 12;
	let h = new Ke(p);
	return (
		(L = h.dataView || (h.dataView = new DataView(h.buffer, 0, p))),
		(a = Math.min(a, o.length)),
		o.copy ? o.copy(h, 0, r, a) : h.set(o.slice(r, a)),
		(l -= r),
		(r = 0),
		(J = h.length - 10),
		(o = h)
	);
};
/** @line 1022 */
(e) => {
	let r;
	if (e > 0x1000000) {
		if (e - t > eT) throw Error("Packed buffer would be larger than maximum buffer size");
		r = Math.min(
			eT,
			4096 * Math.round(Math.max((e - t) * (e > 0x4000000 ? 1.25 : 2), 4194304) / 4096),
		);
	} else r = ((Math.max((e - t) << 2, h.length - 1) >> 12) + 1) << 12;
	let n = new eL(r);
	return (
		(p = n.dataView || (n.dataView = new DataView(n.buffer, 0, r))),
		(e = Math.min(e, h.length)),
		h.copy ? h.copy(n, 0, t, e) : n.set(h.slice(t, e)),
		(ej -= t),
		(t = 0),
		(d = n.length - 10),
		(h = n)
	);
};
/** @line 1044 */
(transition, keys, newTransitions) => {
	let recordId = structures.nextId;
	if (!recordId) recordId = 64;
	if (
		recordId < sharedLimitId &&
		((reentrantDepth && this.saveStructures) ||
			(this.shouldShareStructure && !this.shouldShareStructure(keys)))
	) {
		if (
			reentrantDepth &&
			this.saveStructures &&
			!(this.shouldShareStructure && !this.shouldShareStructure(keys))
		)
			(pendingNestedStructures || (pendingNestedStructures = [])).push(keys);
		if (!maxOwnStructures) return false;
		recordId = structures.nextOwnId;
		if (!(recordId < maxStructureId)) recordId = sharedLimitId;
		structures.nextOwnId = recordId + 1;
	} else {
		if (recordId >= maxStructureId) {
			if (!maxOwnStructures) return false;
			recordId = sharedLimitId;
		}
		structures.nextId = recordId + 1;
	}
	let highByte = (keys.highByte = recordId >= 96 && useTwoByteRecords ? (recordId - 96) >> 5 : -1);
	transition[RECORD_SYMBOL] = recordId;
	transition.__keys__ = keys;
	structures[recordId - 64] = keys;
	if (recordId < sharedLimitId) {
		keys.isShared = true;
		structures.sharedLength = recordId - 63;
		hasSharedUpdate = true;
		if (highByte >= 0) {
			target[position2++] = (recordId & 31) + 96;
			target[position2++] = highByte;
		} else {
			target[position2++] = recordId;
		}
	} else {
		if (highByte >= 0) {
			target[position2++] = 213;
			target[position2++] = 114;
			target[position2++] = (recordId & 31) + 96;
			target[position2++] = highByte;
		} else {
			target[position2++] = 212;
			target[position2++] = 114;
			target[position2++] = recordId;
		}
		if (newTransitions) transitionsCount += serializationsSinceTransitionRebuild * newTransitions;
		if (recordIdsToRemove.length >= maxOwnStructures) recordIdsToRemove.shift()[RECORD_SYMBOL] = 0;
		recordIdsToRemove.push(transition);
		pack2(keys);
	}
};
/** @line 1044 */
(a, p, h) => {
	let c = i.nextId;
	if (
		(c || (c = 64),
		c < X &&
			(($ && this.saveStructures) || (this.shouldShareStructure && !this.shouldShareStructure(p))))
	) {
		if (
			($ &&
				this.saveStructures &&
				!(this.shouldShareStructure && !this.shouldShareStructure(p)) &&
				(te || (te = [])).push(p),
			!B)
		)
			return !1;
		((c = i.nextOwnId), c < xe || (c = X), (i.nextOwnId = c + 1));
	} else {
		if (c >= xe) {
			if (!B) return !1;
			c = X;
		}
		i.nextId = c + 1;
	}
	let x = (p.highByte = c >= 96 && F ? (c - 96) >> 5 : -1);
	((a[K] = c),
		(a.__keys__ = p),
		(i[c - 64] = p),
		c < X
			? ((p.isShared = !0),
				(i.sharedLength = c - 63),
				(s = !0),
				x >= 0 ? ((o[l++] = (c & 31) + 96), (o[l++] = x)) : (o[l++] = c))
			: (x >= 0
					? ((o[l++] = 213), (o[l++] = 114), (o[l++] = (c & 31) + 96), (o[l++] = x))
					: ((o[l++] = 212), (o[l++] = 114), (o[l++] = c)),
				h && (ee += Re * h),
				v.length >= B && (v.shift()[K] = 0),
				v.push(a),
				R(p)));
};
/** @line 1044 */
(e, t, i) => {
	let s = n.nextId;
	if (
		(s || (s = 64),
		s < w &&
			((I && this.saveStructures) || (this.shouldShareStructure && !this.shouldShareStructure(t))))
	) {
		if (
			(I &&
				this.saveStructures &&
				!(this.shouldShareStructure && !this.shouldShareStructure(t)) &&
				(_ || (_ = [])).push(t),
			!m)
		)
			return !1;
		((s = n.nextOwnId) < S || (s = w), (n.nextOwnId = s + 1));
	} else {
		if (s >= S) {
			if (!m) return !1;
			s = w;
		}
		n.nextId = s + 1;
	}
	let o = (t.highByte = s >= 96 && b ? (s - 96) >> 5 : -1);
	((e[eR] = s),
		(e.__keys__ = t),
		(n[s - 64] = t),
		s < w
			? ((t.isShared = !0),
				(n.sharedLength = s - 63),
				(r = !0),
				o >= 0 ? ((h[ej++] = (31 & s) + 96), (h[ej++] = o)) : (h[ej++] = s))
			: (o >= 0
					? ((h[ej++] = 213), (h[ej++] = 114), (h[ej++] = (31 & s) + 96), (h[ej++] = o))
					: ((h[ej++] = 212), (h[ej++] = 114), (h[ej++] = s)),
				i && (x += B * i),
				k.length >= m && (k.shift()[eR] = 0),
				k.push(e),
				L(t)));
};
/** @line 1101 */
(transition, keys, insertionOffset, newTransitions) => {
	let mainTarget = target;
	let mainPosition = position2;
	let mainSafeEnd = safeEnd;
	let mainStart = start;
	target = keysTarget;
	position2 = 0;
	start = 0;
	if (!target) keysTarget = target = new ByteArrayAllocate(8192);
	safeEnd = target.length - 10;
	newRecord(transition, keys, newTransitions);
	keysTarget = target;
	let keysPosition = position2;
	target = mainTarget;
	position2 = mainPosition;
	safeEnd = mainSafeEnd;
	start = mainStart;
	if (keysPosition > 1) {
		let newEnd = position2 + keysPosition - 1;
		if (newEnd > safeEnd) makeRoom(newEnd);
		let insertionPosition = insertionOffset + start;
		target.copyWithin(insertionPosition + keysPosition, insertionPosition + 1, position2);
		target.set(keysTarget.slice(0, keysPosition), insertionPosition);
		position2 = newEnd;
	} else {
		target[insertionOffset + start] = keysTarget[0];
	}
};
/** @line 1101 */
(a, p, h, c) => {
	let x = o,
		m = l,
		S = J,
		w = r;
	((o = Me),
		(l = 0),
		(r = 0),
		o || (Me = o = new Ke(8192)),
		(J = o.length - 10),
		Qe(a, p, c),
		(Me = o));
	let O = l;
	if (((o = x), (l = m), (J = S), (r = w), O > 1)) {
		let E = l + O - 1;
		E > J && le(E);
		let C = h + r;
		(o.copyWithin(C + O, C + 1, l), o.set(Me.slice(0, O), C), (l = E));
	} else o[h + r] = Me[0];
};
/** @line 1101 */
(e, r, n, i) => {
	let s = h,
		o = ej,
		a = d,
		u = t;
	((ej = 0), (t = 0), (h = g) || (g = h = new eL(8192)), (d = h.length - 10), R(e, r, i), (g = h));
	let l = ej;
	if (((h = s), (ej = o), (d = a), (t = u), l > 1)) {
		let e = ej + l - 1;
		e > d && z(e);
		let r = n + t;
		(h.copyWithin(r + l, r + 1, ej), h.set(g.slice(0, l), r), (ej = e));
	} else h[n + t] = g[0];
};
/** @line 1132 */
({
	method(buffer) {
		target = buffer;
		target.dataView ||
			(target.dataView = new DataView(target.buffer, target.byteOffset, target.byteLength));
		targetView = target.dataView;
		position2 = 0;
	},
});
/** @line 1132 */
({
	method(e) {
		((o = e),
			o.dataView || (o.dataView = new DataView(o.buffer, o.byteOffset, o.byteLength)),
			(L = o.dataView),
			(l = 0));
	},
});
/** @line 1132 */
({
	method(e) {
		((h = e).dataView || (h.dataView = new DataView(h.buffer, h.byteOffset, h.byteLength)),
			(p = h.dataView),
			(ej = 0));
	},
});
/** @line 1159 */
({
	method(date, allocateForWrite, pack2) {
		let seconds = date.getTime() / 1e3;
		if (
			(this.useTimestamp32 || date.getMilliseconds() === 0) &&
			seconds >= 0 &&
			seconds < 4294967296
		) {
			let { target: target2, targetView: targetView2, position: position3 } = allocateForWrite(6);
			target2[position3++] = 214;
			target2[position3++] = 255;
			targetView2.setUint32(position3, seconds);
		} else if (seconds > 0 && seconds < 17179869184) {
			let { target: target2, targetView: targetView2, position: position3 } = allocateForWrite(10);
			target2[position3++] = 215;
			target2[position3++] = 255;
			targetView2.setUint32(
				position3,
				date.getMilliseconds() * 4e6 + ((seconds / 4294967296) >> 0),
			);
			targetView2.setUint32(position3 + 4, seconds);
		} else if (isNaN(seconds)) {
			if (this.onInvalidDate) {
				allocateForWrite(0);
				return pack2(this.onInvalidDate());
			}
			let { target: target2, targetView: targetView2, position: position3 } = allocateForWrite(3);
			target2[position3++] = 212;
			target2[position3++] = 255;
			target2[position3++] = 255;
		} else {
			let { target: target2, targetView: targetView2, position: position3 } = allocateForWrite(15);
			target2[position3++] = 199;
			target2[position3++] = 12;
			target2[position3++] = 255;
			targetView2.setUint32(position3, date.getMilliseconds() * 1e6);
			targetView2.setBigInt64(position3 + 4, BigInt(Math.floor(seconds)));
		}
	},
});
/** @line 1159 */
({
	method(t, e, n) {
		let r = t.getTime() / 1e3;
		if ((this.useTimestamp32 || t.getMilliseconds() === 0) && r >= 0 && r < 4294967296) {
			let { target: s, targetView: i, position: u } = e(6);
			((s[u++] = 214), (s[u++] = 255), i.setUint32(u, r));
		} else if (r > 0 && r < 17179869184) {
			let { target: s, targetView: i, position: u } = e(10);
			((s[u++] = 215),
				(s[u++] = 255),
				i.setUint32(u, t.getMilliseconds() * 4e6 + ((r / 4294967296) >> 0)),
				i.setUint32(u + 4, r));
		} else if (isNaN(r)) {
			if (this.onInvalidDate) return (e(0), n(this.onInvalidDate()));
			let { target: s, targetView: i, position: u } = e(3);
			((s[u++] = 212), (s[u++] = 255), (s[u++] = 255));
		} else {
			let { target: s, targetView: i, position: u } = e(15);
			((s[u++] = 199),
				(s[u++] = 12),
				(s[u++] = 255),
				i.setUint32(u, t.getMilliseconds() * 1e6),
				i.setBigInt64(u + 4, BigInt(Math.floor(r))));
		}
	},
});
/** @line 1159 */
({
	method(e, t, r) {
		let n = e.getTime() / 1e3;
		if ((this.useTimestamp32 || 0 === e.getMilliseconds()) && n >= 0 && n < 0x100000000) {
			let { target: e, targetView: r, position: i } = t(6);
			((e[i++] = 214), (e[i++] = 255), r.setUint32(i, n));
		} else if (n > 0 && n < 0x400000000) {
			let { target: r, targetView: i, position: s } = t(10);
			((r[s++] = 215),
				(r[s++] = 255),
				i.setUint32(s, 4e6 * e.getMilliseconds() + ((n / 0x100000000) | 0)),
				i.setUint32(s + 4, n));
		} else if (isNaN(n)) {
			if (this.onInvalidDate) return (t(0), r(this.onInvalidDate()));
			let { target: e, targetView: n, position: i } = t(3);
			((e[i++] = 212), (e[i++] = 255), (e[i++] = 255));
		} else {
			let { target: r, targetView: i, position: s } = t(15);
			((r[s++] = 199),
				(r[s++] = 12),
				(r[s++] = 255),
				i.setUint32(s, 1e6 * e.getMilliseconds()),
				i.setBigInt64(s + 4, BigInt(Math.floor(n))));
		}
	},
});
/** @line 1195 */
({
	method(set, allocateForWrite, pack2) {
		if (this.setAsEmptyObject) {
			allocateForWrite(0);
			return pack2({});
		}
		let array = Array.from(set);
		let { target: target2, position: position3 } = allocateForWrite(this.moreTypes ? 3 : 0);
		if (this.moreTypes) {
			target2[position3++] = 212;
			target2[position3++] = 115;
			target2[position3++] = 0;
		}
		pack2(array);
	},
});
/** @line 1195 */
({
	method(t, e, n) {
		if (this.setAsEmptyObject) return (e(0), n({}));
		let r = Array.from(t),
			{ target: s, position: i } = e(this.moreTypes ? 3 : 0);
		(this.moreTypes && ((s[i++] = 212), (s[i++] = 115), (s[i++] = 0)), n(r));
	},
});
/** @line 1195 */
({
	method(e, t, r) {
		if (this.setAsEmptyObject) return (t(0), r({}));
		let n = Array.from(e),
			{ target: i, position: s } = t(3 * !!this.moreTypes);
		(this.moreTypes && ((i[s++] = 212), (i[s++] = 115), (i[s++] = 0)), r(n));
	},
});
/** @line 1210 */
({
	method(error, allocateForWrite, pack2) {
		let { target: target2, position: position3 } = allocateForWrite(this.moreTypes ? 3 : 0);
		if (this.moreTypes) {
			target2[position3++] = 212;
			target2[position3++] = 101;
			target2[position3++] = 0;
		}
		let errorData = [error.name, error.message, error.cause];
		if (typeof AggregateError === "function" && error instanceof AggregateError) {
			errorData.push(error.errors);
		}
		pack2(errorData);
	},
});
/** @line 1210 */
({
	method(t, e, n) {
		let { target: r, position: s } = e(this.moreTypes ? 3 : 0);
		this.moreTypes && ((r[s++] = 212), (r[s++] = 101), (r[s++] = 0));
		let i = [t.name, t.message, t.cause];
		(typeof AggregateError == "function" && t instanceof AggregateError && i.push(t.errors), n(i));
	},
});
/** @line 1210 */
({
	method(e, t, r) {
		let { target: n, position: i } = t(3 * !!this.moreTypes);
		this.moreTypes && ((n[i++] = 212), (n[i++] = 101), (n[i++] = 0));
		let s = [e.name, e.message, e.cause];
		("function" == typeof AggregateError && e instanceof AggregateError && s.push(e.errors), r(s));
	},
});
/** @line 1227 */
({
	method(regex, allocateForWrite, pack2) {
		let { target: target2, position: position3 } = allocateForWrite(this.moreTypes ? 3 : 0);
		if (this.moreTypes) {
			target2[position3++] = 212;
			target2[position3++] = 120;
			target2[position3++] = 0;
		}
		pack2([regex.source, regex.flags]);
	},
});
/** @line 1227 */
({
	method(t, e, n) {
		let { target: r, position: s } = e(this.moreTypes ? 3 : 0);
		(this.moreTypes && ((r[s++] = 212), (r[s++] = 120), (r[s++] = 0)), n([t.source, t.flags]));
	},
});
/** @line 1227 */
({
	method(e, t, r) {
		let { target: n, position: i } = t(3 * !!this.moreTypes);
		(this.moreTypes && ((n[i++] = 212), (n[i++] = 120), (n[i++] = 0)), r([e.source, e.flags]));
	},
});
/** @line 1244 */
({
	method(typedArray, allocateForWrite) {
		let constructor = typedArray.constructor;
		if (constructor !== ByteArray && this.moreTypes)
			writeExtBuffer(typedArray, typedArrays.indexOf(constructor.name), allocateForWrite);
		else writeBuffer(typedArray, allocateForWrite);
	},
});
/** @line 1244 */
({
	method(t, e) {
		let n = t.constructor;
		n !== rr && this.moreTypes ? dt(t, xt.indexOf(n.name), e) : ht(t, e);
	},
});
/** @line 1266 */
(function writeExtBuffer(typedArray, type, allocateForWrite, encode2) {
	let length = typedArray.byteLength;
	if (length + 1 < 256) {
		var { target: target2, position: position3 } = allocateForWrite(4 + length);
		target2[position3++] = 199;
		target2[position3++] = length + 1;
	} else if (length + 1 < 65536) {
		var { target: target2, position: position3 } = allocateForWrite(5 + length);
		target2[position3++] = 200;
		target2[position3++] = (length + 1) >> 8;
		target2[position3++] = (length + 1) & 255;
	} else {
		var {
			target: target2,
			position: position3,
			targetView: targetView2,
		} = allocateForWrite(7 + length);
		target2[position3++] = 201;
		targetView2.setUint32(position3, length + 1);
		position3 += 4;
	}
	target2[position3++] = 116;
	target2[position3++] = type;
	if (!typedArray.buffer) typedArray = new Uint8Array(typedArray);
	target2.set(
		new Uint8Array(typedArray.buffer, typedArray.byteOffset, typedArray.byteLength),
		position3,
	);
});
/** @line 1266 */
(function dt(t, e, n, r) {
	let s = t.byteLength;
	if (s + 1 < 256) {
		var { target: i, position: u } = n(4 + s);
		((i[u++] = 199), (i[u++] = s + 1));
	} else if (s + 1 < 65536) {
		var { target: i, position: u } = n(5 + s);
		((i[u++] = 200), (i[u++] = (s + 1) >> 8), (i[u++] = (s + 1) & 255));
	} else {
		var { target: i, position: u, targetView: d } = n(7 + s);
		((i[u++] = 201), d.setUint32(u, s + 1), (u += 4));
	}
	((i[u++] = 116),
		(i[u++] = e),
		t.buffer || (t = new Uint8Array(t)),
		i.set(new Uint8Array(t.buffer, t.byteOffset, t.byteLength), u));
});
/** @line 1288 */
(function writeBuffer(buffer, allocateForWrite) {
	if (buffer.BYTES_PER_ELEMENT !== 1)
		buffer = buffer.buffer
			? new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength)
			: new Uint8Array(buffer);
	let length = buffer.byteLength;
	var target2, position3;
	if (length < 256) {
		var { target: target2, position: position3 } = allocateForWrite(length + 2);
		target2[position3++] = 196;
		target2[position3++] = length;
	} else if (length < 65536) {
		var { target: target2, position: position3 } = allocateForWrite(length + 3);
		target2[position3++] = 197;
		target2[position3++] = length >> 8;
		target2[position3++] = length & 255;
	} else {
		var {
			target: target2,
			position: position3,
			targetView: targetView2,
		} = allocateForWrite(length + 5);
		target2[position3++] = 198;
		targetView2.setUint32(position3, length);
		position3 += 4;
	}
	target2.set(buffer, position3);
});
/** @line 1288 */
(function ht(t, e) {
	t.BYTES_PER_ELEMENT !== 1 &&
		(t = t.buffer ? new Uint8Array(t.buffer, t.byteOffset, t.byteLength) : new Uint8Array(t));
	let n = t.byteLength;
	var r, s;
	if (n < 256) {
		var { target: r, position: s } = e(n + 2);
		((r[s++] = 196), (r[s++] = n));
	} else if (n < 65536) {
		var { target: r, position: s } = e(n + 3);
		((r[s++] = 197), (r[s++] = n >> 8), (r[s++] = n & 255));
	} else {
		var { target: r, position: s, targetView: i } = e(n + 5);
		((r[s++] = 198), i.setUint32(s, n), (s += 4));
	}
	r.set(t, s);
});
/** @line 1288 */
(function eJ(e, t) {
	1 !== e.BYTES_PER_ELEMENT &&
		(e = e.buffer ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : new Uint8Array(e));
	let r = e.byteLength;
	if (r < 256) {
		var n,
			i,
			{ target: n, position: i } = t(r + 2);
		((n[i++] = 196), (n[i++] = r));
	} else if (r < 65536) {
		var { target: n, position: i } = t(r + 3);
		((n[i++] = 197), (n[i++] = r >> 8), (n[i++] = 255 & r));
	} else {
		var { target: n, position: i, targetView: s } = t(r + 5);
		((n[i++] = 198), s.setUint32(i, r), (i += 4));
	}
	n.set(e, i);
});
/** @line 1313 */
(function writeExtensionData(result, target2, position3, type) {
	let length = result.length;
	switch (length) {
		case 1:
			target2[position3++] = 212;
			break;
		case 2:
			target2[position3++] = 213;
			break;
		case 4:
			target2[position3++] = 214;
			break;
		case 8:
			target2[position3++] = 215;
			break;
		case 16:
			target2[position3++] = 216;
			break;
		default:
			if (length < 256) {
				target2[position3++] = 199;
				target2[position3++] = length;
			} else if (length < 65536) {
				target2[position3++] = 200;
				target2[position3++] = length >> 8;
				target2[position3++] = length & 255;
			} else {
				target2[position3++] = 201;
				target2[position3++] = length >> 24;
				target2[position3++] = (length >> 16) & 255;
				target2[position3++] = (length >> 8) & 255;
				target2[position3++] = length & 255;
			}
	}
	target2[position3++] = type;
	target2.set(result, position3);
	position3 += length;
	return position3;
});
/** @line 1313 */
(function er(t, e, n, r) {
	let s = t.length;
	switch (s) {
		case 1:
			e[n++] = 212;
			break;
		case 2:
			e[n++] = 213;
			break;
		case 4:
			e[n++] = 214;
			break;
		case 8:
			e[n++] = 215;
			break;
		case 16:
			e[n++] = 216;
			break;
		default:
			s < 256
				? ((e[n++] = 199), (e[n++] = s))
				: s < 65536
					? ((e[n++] = 200), (e[n++] = s >> 8), (e[n++] = s & 255))
					: ((e[n++] = 201),
						(e[n++] = s >> 24),
						(e[n++] = (s >> 16) & 255),
						(e[n++] = (s >> 8) & 255),
						(e[n++] = s & 255));
	}
	return ((e[n++] = r), e.set(t, n), (n += s), n);
});
/** @line 1313 */
(function eW(e, t, r, n) {
	let i = e.length;
	switch (i) {
		case 1:
			t[r++] = 212;
			break;
		case 2:
			t[r++] = 213;
			break;
		case 4:
			t[r++] = 214;
			break;
		case 8:
			t[r++] = 215;
			break;
		case 16:
			t[r++] = 216;
			break;
		default:
			i < 256
				? ((t[r++] = 199), (t[r++] = i))
				: (i < 65536
						? ((t[r++] = 200), (t[r++] = i >> 8))
						: ((t[r++] = 201),
							(t[r++] = i >> 24),
							(t[r++] = (i >> 16) & 255),
							(t[r++] = (i >> 8) & 255)),
					(t[r++] = 255 & i));
	}
	return ((t[r++] = n), t.set(e, r), (r += i));
});
/** @line 1353 */
(function insertIds(serialized, idsToInsert) {
	let nextId;
	let distanceToMove = idsToInsert.length * 6;
	let lastEnd = serialized.length - distanceToMove;
	while ((nextId = idsToInsert.pop())) {
		let offset = nextId.offset;
		let id = nextId.id;
		serialized.copyWithin(offset + distanceToMove, offset, lastEnd);
		distanceToMove -= 6;
		let position3 = offset + distanceToMove;
		serialized[position3++] = 214;
		serialized[position3++] = 105;
		serialized[position3++] = id >> 24;
		serialized[position3++] = (id >> 16) & 255;
		serialized[position3++] = (id >> 8) & 255;
		serialized[position3++] = id & 255;
		lastEnd = offset;
	}
	return serialized;
});
/** @line 1353 */
(function Ur(t, e) {
	let n,
		r = e.length * 6,
		s = t.length - r;
	for (; (n = e.pop());) {
		let i = n.offset,
			u = n.id;
		(t.copyWithin(i + r, i, s), (r -= 6));
		let d = i + r;
		((t[d++] = 214),
			(t[d++] = 105),
			(t[d++] = u >> 24),
			(t[d++] = (u >> 16) & 255),
			(t[d++] = (u >> 8) & 255),
			(t[d++] = u & 255),
			(s = i));
	}
	return t;
});
/** @line 1375 */
(function writeBundles(start, pack2, incrementPosition) {
	if (bundledStrings2.length > 0) {
		targetView.setUint32(
			bundledStrings2.position + start,
			position2 + incrementPosition - bundledStrings2.position - start,
		);
		bundledStrings2.stringsPosition = position2 - start;
		let writeStrings = bundledStrings2;
		bundledStrings2 = null;
		pack2(writeStrings[0]);
		pack2(writeStrings[1]);
	}
});
/** @line 1375 */
(function tr(t, e, n) {
	if (P.length > 0) {
		(L.setUint32(P.position + t, l + n - P.position - t), (P.stringsPosition = l - t));
		let r = P;
		((P = null), e(r[0]), e(r[1]));
	}
});
/** @line 1386 */
(function addExtension2(extension) {
	if (extension.Class) {
		if (!extension.pack && !extension.write)
			throw new Error("Extension has no pack or write function");
		if (extension.pack && !extension.type)
			throw new Error("Extension has no type (numeric code to identify the extension)");
		extensionClasses.unshift(extension.Class);
		extensions.unshift(extension);
	}
	addExtension(extension);
});
/** @line 1386 */
(function nr(t) {
	if (t.Class) {
		if (!t.pack && !t.write) throw new Error("Extension has no pack or write function");
		if (t.pack && !t.type)
			throw new Error("Extension has no type (numeric code to identify the extension)");
		(qe.unshift(t.Class), Pe.unshift(t));
	}
	qt(t);
});
/** @line 1397 */
(function prepareStructures(structures, packr) {
	structures.isCompatible = (existingStructures) => {
		let compatible =
			!existingStructures || (packr.lastNamedStructuresLength || 0) === existingStructures.length;
		if (!compatible) packr._mergeStructures(existingStructures);
		return compatible;
	};
	return structures;
});
/** @line 1397 */
(function Tr(t, e) {
	return (
		(t.isCompatible = (n) => {
			let r = !n || (e.lastNamedStructuresLength || 0) === n.length;
			return (r || e._mergeStructures(n), r);
		}),
		t
	);
});
/** @line 1398 */
(existingStructures) => {
	let compatible =
		!existingStructures || (packr.lastNamedStructuresLength || 0) === existingStructures.length;
	if (!compatible) packr._mergeStructures(existingStructures);
	return compatible;
};
/**
 * @package msgpackr
 * @version 2.1.4
 * @source https://unpkg.com/msgpackr@2.1.4/scan.js
 * @license MIT
 */
/** @line 16 */
({
	method(unpackr) {
		this.unpackr = unpackr;
		this.frames = [];
		this.records = /* @__PURE__ */ new Map();
		this.extensions = /* @__PURE__ */ new Set();
		this.reset();
	},
});
/** @line 16 */
({
	method(e) {
		((this.unpackr = e),
			(this.frames = []),
			(this.records = new Map()),
			(this.extensions = new Set()),
			this.reset());
	},
});
/** @line 24 */
({
	method() {
		this.position = 0;
		this.depth = 0;
		this.neededLength = 0;
		this.postBundlePosition = 0;
		this.bundled = false;
		this.headers = 0;
		this.unframeable = false;
		this.records.clear();
		this.extensions.clear();
		this.push(ITEMS, 1);
	},
});
/** @line 24 */
({
	method() {
		((this.position = 0),
			(this.depth = 0),
			(this.neededLength = 0),
			(this.postBundlePosition = 0),
			(this.bundled = !1),
			(this.headers = 0),
			(this.unframeable = !1),
			this.records.clear(),
			this.extensions.clear(),
			this.push(ce, 1));
	},
});
/** @line 37 */
({
	method(kind, remaining) {
		if (this.depth === MAX_DEPTH)
			throw new RangeError("Maximum MessagePack nesting depth exceeded");
		const frame = this.frames[this.depth] || (this.frames[this.depth] = {});
		frame.kind = kind;
		frame.remaining = remaining;
		frame.stage = 0;
		this.depth++;
		return frame;
	},
});
/** @line 37 */
({
	method(e, n) {
		if (this.depth === Mr) throw new RangeError("Maximum MessagePack nesting depth exceeded");
		let r = this.frames[this.depth] || (this.frames[this.depth] = {});
		return ((r.kind = e), (r.remaining = n), (r.stage = 0), this.depth++, r);
	},
});
/** @line 60 */
({
	method(id) {
		const record = this.records.get(id);
		if (record) return record;
		const unpackr = this.unpackr;
		const structure = unpackr.structures && unpackr.structures[id];
		return !structure && unpackr.getStructures ? UNLOADED : structure;
	},
});
/** @line 60 */
({
	method(e) {
		let n = this.records.get(e);
		if (n) return n;
		let r = this.unpackr,
			s = r.structures && r.structures[e];
		return !s && r.getStructures ? wt : s;
	},
});
/** @line 69 */
({
	method(source, end) {
		while (this.depth) {
			if (this.position > end) return this.need(this.position);
			const frame = this.frames[this.depth - 1];
			if (frame.kind === ITEMS) {
				if (frame.remaining === 0) this.depth--;
				else if (!this.item(source, end, frame)) return false;
			} else if (frame.kind === DEFINITION) {
				if (!this.definition(source, end, frame)) return false;
			} else if (!this.bundle(source, end, frame)) return false;
		}
		if (this.postBundlePosition) this.position = this.postBundlePosition;
		if (this.frames.length > 256) this.frames.length = 256;
		return true;
	},
});
/** @line 69 */
({
	method(e, n) {
		for (; this.depth;) {
			if (this.position > n) return this.need(this.position);
			let r = this.frames[this.depth - 1];
			if (r.kind === ce) {
				if (r.remaining === 0) this.depth--;
				else if (!this.item(e, n, r)) return !1;
			} else if (r.kind === xr) {
				if (!this.definition(e, n, r)) return !1;
			} else if (!this.bundle(e, n, r)) return !1;
		}
		return (
			this.postBundlePosition && (this.position = this.postBundlePosition),
			this.frames.length > 256 && (this.frames.length = 256),
			!0
		);
	},
});
/** @line 85 */
({
	method(source, end, frame) {
		const start = this.position;
		if (start >= end) return this.need(start + 1);
		const token = source[start];
		let size = 1;
		let length = 0;
		let items = 0;
		let extension = -1;
		if (token < 192) {
			if (token < 128) {
				if (token >= 64) {
					const firstId = token & 63;
					let structure = this.structure(firstId);
					if (structure === UNLOADED) return this.invalid(end);
					if (structure) {
						let position3 = start + 1;
						while (structure.highByte === 0) {
							if (position3 >= end) return this.need(position3 + 1);
							const highByte = source[position3++];
							if (highByte === 0) break;
							structure = this.structure(
								firstId < 32 ? -(firstId + (highByte << 5)) : firstId + (highByte << 5),
							);
							if (!structure || structure === UNLOADED) return this.invalid(end);
						}
						this.position = position3;
						this.headers++;
						frame.remaining--;
						if (structure.length) this.push(ITEMS, structure.length);
						return true;
					}
				}
			} else if (token < 144) items = (token - 128) * 2;
			else if (token < 160) items = token - 144;
			else length = token - 160;
		} else if (token < 224) {
			switch (token) {
				case 193:
					if (this.bundled) items = 1;
					break;
				case 196:
				case 204:
				case 208:
				case 217:
					size = 2;
					break;
				case 197:
				case 199:
				case 205:
				case 209:
				case 218:
				case 220:
				case 222:
					size = 3;
					break;
				case 200:
					size = 4;
					break;
				case 198:
				case 202:
				case 206:
				case 210:
				case 219:
				case 221:
				case 223:
					size = 5;
					break;
				case 201:
					size = 6;
					break;
				case 203:
				case 207:
				case 211:
					size = 9;
					break;
				case 212:
				case 213:
				case 214:
				case 215:
				case 216:
					size = 2;
					break;
			}
			if (start + size > end) return this.need(start + size);
			switch (token) {
				case 196:
				case 217:
					length = source[start + 1];
					break;
				case 197:
				case 218:
					length = (source[start + 1] << 8) | source[start + 2];
					break;
				case 198:
				case 219:
					length = readUint32(source, start + 1);
					break;
				case 199:
					length = source[start + 1];
					break;
				case 200:
					length = (source[start + 1] << 8) | source[start + 2];
					break;
				case 201:
					length = readUint32(source, start + 1);
					break;
				case 212:
					length = 1;
					break;
				case 213:
					length = 2;
					break;
				case 214:
					length = 4;
					break;
				case 215:
					length = 8;
					break;
				case 216:
					length = 16;
					break;
				case 220:
					items = (source[start + 1] << 8) | source[start + 2];
					break;
				case 221:
					items = readUint32(source, start + 1);
					break;
				case 222:
					items = ((source[start + 1] << 8) | source[start + 2]) * 2;
					break;
				case 223:
					items = readUint32(source, start + 1) * 2;
					break;
			}
			if ((token >= 199 && token <= 201) || (token >= 212 && token <= 216)) {
				extension = source[start + size - 1];
				if (extension === 114 && (token === 212 || token === 213)) {
					if (start + size + length > end) return this.need(start + size + length);
					const firstId = source[start + 2] & 63;
					const highByte = token === 213 ? source[start + 3] : void 0;
					this.position = start + size + length;
					this.headers++;
					frame.remaining--;
					const definition = this.push(DEFINITION, 0);
					definition.id =
						highByte === void 0
							? firstId
							: firstId < 32
								? -((highByte << 5) + firstId)
								: (highByte << 5) + firstId;
					definition.highByte = highByte;
					return true;
				}
			}
		}
		const dataStart = start + size;
		if (extension >= 0) {
			const follows = _stream.extensionFollows(extension, token === 212);
			if (_stream.isCustomExtension(extension)) this.extensions.add(extension);
			if (follows < 0 || (follows === 2 && length < 4)) {
				if (dataStart + length > end) return this.need(dataStart + length);
				return this.invalid(end);
			}
			if (follows === 2) {
				if (dataStart + length > end) return this.need(dataStart + length);
				const bundle = this.push(BUNDLE, 2);
				bundle.target =
					dataStart +
					((source[dataStart] << 24) +
						(source[dataStart + 1] << 16) +
						(source[dataStart + 2] << 8) +
						source[dataStart + 3]);
				bundle.resume = dataStart + length;
				frame.remaining--;
			} else {
				frame.remaining--;
				if (follows) this.push(ITEMS, 1);
			}
		} else {
			frame.remaining--;
			if (items) this.push(ITEMS, items);
		}
		this.position = dataStart + length;
		this.headers++;
		return true;
	},
});
/** @line 85 */
({
	method(e, n, r) {
		let s = this.position;
		if (s >= n) return this.need(s + 1);
		let i = e[s],
			u = 1,
			d = 0,
			y = 0,
			U = -1;
		if (i < 192)
			if (i < 128) {
				if (i >= 64) {
					let k = i & 63,
						B = this.structure(k);
					if (B === wt) return this.invalid(n);
					if (B) {
						let F = s + 1;
						for (; B.highByte === 0;) {
							if (F >= n) return this.need(F + 1);
							let X = e[F++];
							if (X === 0) break;
							if (((B = this.structure(k < 32 ? -(k + (X << 5)) : k + (X << 5))), !B || B === wt))
								return this.invalid(n);
						}
						return (
							(this.position = F),
							this.headers++,
							r.remaining--,
							B.length && this.push(ce, B.length),
							!0
						);
					}
				}
			} else i < 144 ? (y = (i - 128) * 2) : i < 160 ? (y = i - 144) : (d = i - 160);
		else if (i < 224) {
			switch (i) {
				case 193:
					this.bundled && (y = 1);
					break;
				case 196:
				case 204:
				case 208:
				case 217:
					u = 2;
					break;
				case 197:
				case 199:
				case 205:
				case 209:
				case 218:
				case 220:
				case 222:
					u = 3;
					break;
				case 200:
					u = 4;
					break;
				case 198:
				case 202:
				case 206:
				case 210:
				case 219:
				case 221:
				case 223:
					u = 5;
					break;
				case 201:
					u = 6;
					break;
				case 203:
				case 207:
				case 211:
					u = 9;
					break;
				case 212:
				case 213:
				case 214:
				case 215:
				case 216:
					u = 2;
					break;
			}
			if (s + u > n) return this.need(s + u);
			switch (i) {
				case 196:
				case 217:
					d = e[s + 1];
					break;
				case 197:
				case 218:
					d = (e[s + 1] << 8) | e[s + 2];
					break;
				case 198:
				case 219:
					d = ke(e, s + 1);
					break;
				case 199:
					d = e[s + 1];
					break;
				case 200:
					d = (e[s + 1] << 8) | e[s + 2];
					break;
				case 201:
					d = ke(e, s + 1);
					break;
				case 212:
					d = 1;
					break;
				case 213:
					d = 2;
					break;
				case 214:
					d = 4;
					break;
				case 215:
					d = 8;
					break;
				case 216:
					d = 16;
					break;
				case 220:
					y = (e[s + 1] << 8) | e[s + 2];
					break;
				case 221:
					y = ke(e, s + 1);
					break;
				case 222:
					y = ((e[s + 1] << 8) | e[s + 2]) * 2;
					break;
				case 223:
					y = ke(e, s + 1) * 2;
					break;
			}
			if (
				((i >= 199 && i <= 201) || (i >= 212 && i <= 216)) &&
				((U = e[s + u - 1]), U === 114 && (i === 212 || i === 213))
			) {
				if (s + u + d > n) return this.need(s + u + d);
				let k = e[s + 2] & 63,
					B = i === 213 ? e[s + 3] : void 0;
				((this.position = s + u + d), this.headers++, r.remaining--);
				let F = this.push(xr, 0);
				return (
					(F.id = B === void 0 ? k : k < 32 ? -((B << 5) + k) : (B << 5) + k), (F.highByte = B), !0
				);
			}
		}
		let M = s + u;
		if (U >= 0) {
			let k = Ee.extensionFollows(U, i === 212);
			if ((Ee.isCustomExtension(U) && this.extensions.add(U), k < 0 || (k === 2 && d < 4)))
				return M + d > n ? this.need(M + d) : this.invalid(n);
			if (k === 2) {
				if (M + d > n) return this.need(M + d);
				let B = this.push(Lr, 2);
				((B.target = M + ((e[M] << 24) + (e[M + 1] << 16) + (e[M + 2] << 8) + e[M + 3])),
					(B.resume = M + d),
					r.remaining--);
			} else (r.remaining--, k && this.push(ce, 1));
		} else (r.remaining--, y && this.push(ce, y));
		return ((this.position = M + d), this.headers++, !0);
	},
});
/** @line 194 */
({
	method(source, end, frame) {
		if (frame.stage === 0) {
			let position3 = this.position;
			if (position3 >= end) return this.need(position3 + 1);
			const token = source[position3];
			let count;
			if (token >= 144 && token < 160) {
				count = token - 144;
				position3++;
			} else if (token === 220) {
				if (position3 + 3 > end) return this.need(position3 + 3);
				count = (source[position3 + 1] << 8) | source[position3 + 2];
				position3 += 3;
			} else if (token === 221) {
				if (position3 + 5 > end) return this.need(position3 + 5);
				count = readUint32(source, position3 + 1);
				position3 += 5;
			} else {
				frame.schemaStart = position3;
				frame.priorExtensions = this.extensions.size;
				frame.stage = 2;
				this.push(ITEMS, 1);
				return true;
			}
			this.position = position3;
			this.headers++;
			frame.length = count;
			frame.stage = 1;
			if (count) this.push(ITEMS, count);
			return true;
		}
		let length = frame.length;
		if (frame.stage === 2) {
			if (this.records.size || this.bundled || frame.priorExtensions) return this.invalid(end);
			try {
				length = _stream.countKeys(this.unpackr, source.subarray(frame.schemaStart, this.position));
			} catch (error) {
				return this.invalid(end);
			}
		}
		this.records.set(frame.id, { length, highByte: frame.highByte });
		frame.kind = ITEMS;
		frame.remaining = length;
		return true;
	},
});
/** @line 194 */
({
	method(e, n, r) {
		if (r.stage === 0) {
			let i = this.position;
			if (i >= n) return this.need(i + 1);
			let u = e[i],
				d;
			if (u >= 144 && u < 160) ((d = u - 144), i++);
			else if (u === 220) {
				if (i + 3 > n) return this.need(i + 3);
				((d = (e[i + 1] << 8) | e[i + 2]), (i += 3));
			} else if (u === 221) {
				if (i + 5 > n) return this.need(i + 5);
				((d = ke(e, i + 1)), (i += 5));
			} else
				return (
					(r.schemaStart = i),
					(r.priorExtensions = this.extensions.size),
					(r.stage = 2),
					this.push(ce, 1),
					!0
				);
			return (
				(this.position = i),
				this.headers++,
				(r.length = d),
				(r.stage = 1),
				d && this.push(ce, d),
				!0
			);
		}
		let s = r.length;
		if (r.stage === 2) {
			if (this.records.size || this.bundled || r.priorExtensions) return this.invalid(n);
			try {
				s = Ee.countKeys(this.unpackr, e.subarray(r.schemaStart, this.position));
			} catch {
				return this.invalid(n);
			}
		}
		return (
			this.records.set(r.id, { length: s, highByte: r.highByte }),
			(r.kind = ce),
			(r.remaining = s),
			!0
		);
	},
});
/** @line 242 */
({
	method(source, end, frame) {
		if (frame.stage === 0) {
			if (frame.target < 0) return this.invalid(end);
			frame.stage = 1;
			this.position = frame.target;
			return true;
		}
		if (frame.remaining) {
			const start = this.position;
			if (start >= end) return this.need(start + 1);
			const token = source[start];
			let size = 1,
				length;
			if (token >= 160 && token < 192) length = token - 160;
			else if (token === 217) size = 2;
			else if (token === 218) size = 3;
			else if (token === 219) size = 5;
			else return this.invalid(end);
			if (start + size > end) return this.need(start + size);
			if (token === 217) length = source[start + 1];
			else if (token === 218) length = (source[start + 1] << 8) | source[start + 2];
			else if (token === 219) length = readUint32(source, start + 1);
			this.position = start + size + length;
			this.headers++;
			frame.remaining--;
			return true;
		}
		this.postBundlePosition = this.position;
		this.position = frame.resume;
		this.bundled = true;
		frame.kind = ITEMS;
		frame.remaining = 1;
		return true;
	},
});
/** @line 242 */
({
	method(e, n, r) {
		if (r.stage === 0)
			return r.target < 0 ? this.invalid(n) : ((r.stage = 1), (this.position = r.target), !0);
		if (r.remaining) {
			let s = this.position;
			if (s >= n) return this.need(s + 1);
			let i = e[s],
				u = 1,
				d;
			if (i >= 160 && i < 192) d = i - 160;
			else if (i === 217) u = 2;
			else if (i === 218) u = 3;
			else if (i === 219) u = 5;
			else return this.invalid(n);
			return s + u > n
				? this.need(s + u)
				: (i === 217
						? (d = e[s + 1])
						: i === 218
							? (d = (e[s + 1] << 8) | e[s + 2])
							: i === 219 && (d = ke(e, s + 1)),
					(this.position = s + u + d),
					this.headers++,
					r.remaining--,
					!0);
		}
		return (
			(this.postBundlePosition = this.position),
			(this.position = r.resume),
			(this.bundled = !0),
			(r.kind = ce),
			(r.remaining = 1),
			!0
		);
	},
});
/** @line 277 */
(function readUint32(source, position3) {
	return (
		source[position3] * 16777216 +
		((source[position3 + 1] << 16) | (source[position3 + 2] << 8) | source[position3 + 3])
	);
});
/** @line 277 */
(function e8(e, t) {
	return 0x1000000 * e[t] + ((e[t + 1] << 16) | (e[t + 2] << 8) | e[t + 3]);
});
/**
 * @package msgpackr
 * @version 2.1.4
 * @source https://unpkg.com/msgpackr@2.1.4/unpack.js
 * @license MIT
 */
/** @line 36 */
({
	method(options) {
		if (options) {
			if (options.useRecords === false && options.mapsAsObjects === void 0)
				options.mapsAsObjects = true;
			if (options.sequential && options.trusted !== false) {
				options.trusted = true;
				if (!options.structures && options.useRecords != false) {
					options.structures = [];
					if (!options.maxSharedStructures) options.maxSharedStructures = 0;
				}
			}
			if (options.structures) options.structures.sharedLength = options.structures.length;
			else if (options.getStructures) {
				(options.structures = []).uninitialized = true;
				options.structures.sharedLength = 0;
			}
			if (options.int64AsNumber) {
				options.int64AsType = "number";
			}
		}
		Object.assign(this, options);
	},
});
/** @line 36 */
({
	method(e) {
		(e &&
			(e.useRecords === !1 && e.mapsAsObjects === void 0 && (e.mapsAsObjects = !0),
			e.sequential &&
				e.trusted !== !1 &&
				((e.trusted = !0),
				!e.structures &&
					e.useRecords != !1 &&
					((e.structures = []), e.maxSharedStructures || (e.maxSharedStructures = 0))),
			e.structures
				? (e.structures.sharedLength = e.structures.length)
				: e.getStructures &&
					(((e.structures = []).uninitialized = !0), (e.structures.sharedLength = 0)),
			e.int64AsNumber && (e.int64AsType = "number")),
			Object.assign(this, e));
	},
});
/** @line 36 */
({
	method(e) {
		(e &&
			(!1 === e.useRecords && void 0 === e.mapsAsObjects && (e.mapsAsObjects = !0),
			e.sequential &&
				!1 !== e.trusted &&
				((e.trusted = !0),
				!e.structures &&
					!1 != e.useRecords &&
					((e.structures = []), e.maxSharedStructures || (e.maxSharedStructures = 0))),
			e.structures
				? (e.structures.sharedLength = e.structures.length)
				: e.getStructures &&
					(((e.structures = []).uninitialized = !0), (e.structures.sharedLength = 0)),
			e.int64AsNumber && (e.int64AsType = "number")),
			Object.assign(this, e));
	},
});
/** @line 60 */
({
	method(source, options) {
		if (src) {
			return saveState(() => {
				clearSource();
				try {
					return this
						? this.unpack(source, options)
						: _Unpackr.prototype.unpack.call(defaultOptions, source, options);
				} catch (error) {
					if (error && typeof error == "object") nestedUnpackErrors.add(error);
					throw error;
				}
			});
		}
		if (!source.buffer && source.constructor === ArrayBuffer)
			source = typeof Buffer !== "undefined" ? Buffer.from(source) : new Uint8Array(source);
		if (typeof options === "object") {
			srcEnd = options.end || source.length;
			position = options.start || 0;
		} else {
			position = 0;
			srcEnd = options > -1 ? options : source.length;
		}
		if (srcEnd > source.length) srcEnd = source.length;
		stringPosition = 0;
		srcStringEnd = 0;
		srcString = null;
		strings = EMPTY_ARRAY;
		bundledStrings = null;
		src = source;
		try {
			dataView =
				source.dataView ||
				(source.dataView = new DataView(source.buffer, source.byteOffset, source.byteLength));
		} catch (error) {
			src = null;
			if (source instanceof Uint8Array) throw error;
			throw new Error(
				"Source must be a Uint8Array or Buffer but was a " +
					(source && typeof source == "object" ? source.constructor.name : typeof source),
			);
		}
		if (this instanceof _Unpackr) {
			currentUnpackr = this;
			if (this.structures) {
				currentStructures = this.structures;
				return checkedRead(options);
			} else if (!currentStructures || currentStructures.length > 0) {
				currentStructures = [];
			}
		} else {
			currentUnpackr = defaultOptions;
			if (!currentStructures || currentStructures.length > 0) currentStructures = [];
		}
		return checkedRead(options);
	},
});
/** @line 60 */
({
	method(e, n) {
		if (g)
			return lt(() => {
				be();
				try {
					return this ? this.unpack(e, n) : t.prototype.unpack.call(Ut, e, n);
				} catch (r) {
					throw (r && typeof r == "object" && Ae.add(r), r);
				}
			});
		(!e.buffer &&
			e.constructor === ArrayBuffer &&
			(e = typeof Buffer < "u" ? Buffer.from(e) : new Uint8Array(e)),
			typeof n == "object"
				? ((A = n.end || e.length), (f = n.start || 0))
				: ((f = 0), (A = n > -1 ? n : e.length)),
			A > e.length && (A = e.length),
			(ft = 0),
			(se = 0),
			(de = null),
			(st = Vt),
			(V = null),
			(g = e));
		try {
			I = e.dataView || (e.dataView = new DataView(e.buffer, e.byteOffset, e.byteLength));
		} catch (r) {
			throw (
				(g = null),
				e instanceof Uint8Array
					? r
					: new Error(
							"Source must be a Uint8Array or Buffer but was a " +
								(e && typeof e == "object" ? e.constructor.name : typeof e),
						)
			);
		}
		if (this instanceof t) {
			if (((T = this), this.structures)) return ((_ = this.structures), De(n));
			(!_ || _.length > 0) && (_ = []);
		} else ((T = Ut), (!_ || _.length > 0) && (_ = []));
		return De(n);
	},
});
/** @line 60 */
({
	method(o, u) {
		if (t)
			return eh(() => {
				eg();
				try {
					return this ? this.unpack(o, u) : e.prototype.unpack.call(v, o, u);
				} catch (e) {
					throw (e && "object" == typeof e && N.add(e), e);
				}
			});
		(o.buffer ||
			o.constructor !== ArrayBuffer ||
			(o = "u" > typeof Buffer ? Buffer.from(o) : new Uint8Array(o)),
			"object" == typeof u
				? ((r = u.end || o.length), (S = u.start || 0))
				: ((S = 0), (r = u > -1 ? u : o.length)),
			r > o.length && (r = o.length),
			(B = 0),
			(_ = 0),
			(i = null),
			(x = k),
			(s = null),
			(t = o));
		try {
			a = o.dataView || (o.dataView = new DataView(o.buffer, o.byteOffset, o.byteLength));
		} catch (e) {
			if (((t = null), o instanceof Uint8Array)) throw e;
			throw Error(
				"Source must be a Uint8Array or Buffer but was a " +
					(o && "object" == typeof o ? o.constructor.name : typeof o),
			);
		}
		return (
			this instanceof e
				? ((E = this), this.structures ? (n = this.structures) : (!n || n.length > 0) && (n = []))
				: ((E = v), (!n || n.length > 0) && (n = [])),
			P(u)
		);
	},
});
/** @line 63 */
() => {
	clearSource();
	try {
		return this
			? this.unpack(source, options)
			: _Unpackr.prototype.unpack.call(defaultOptions, source, options);
	} catch (error) {
		if (error && typeof error == "object") nestedUnpackErrors.add(error);
		throw error;
	}
};
/** @line 63 */
() => {
	be();
	try {
		return this ? this.unpack(e, n) : t.prototype.unpack.call(Ut, e, n);
	} catch (r) {
		throw (r && typeof r == "object" && Ae.add(r), r);
	}
};
/** @line 63 */
() => {
	eg();
	try {
		return this ? this.unpack(o, u) : e.prototype.unpack.call(v, o, u);
	} catch (e) {
		throw (e && "object" == typeof e && N.add(e), e);
	}
};
/** @line 118 */
({
	method(source, forEach) {
		if (src) {
			return saveState(() => {
				clearSource();
				try {
					return this
						? this.unpackMultiple(source, forEach)
						: defaultUnpackr.unpackMultiple(source, forEach);
				} catch (error) {
					if (error && typeof error == "object") nestedUnpackErrors.add(error);
					throw error;
				}
			});
		}
		let values,
			lastPosition = 0;
		try {
			sequentialMode = true;
			let size = source.length;
			let value = this ? this.unpack(source, size) : defaultUnpackr.unpack(source, size);
			if (forEach) {
				let end = position;
				if (forEach(value, lastPosition, end) === false) return;
				while (end < size) {
					lastPosition = end;
					value = checkedRead();
					end = position;
					if (forEach(value, lastPosition, end) === false) {
						return;
					}
				}
			} else {
				values = [value];
				while (position < size) {
					lastPosition = position;
					values.push(checkedRead());
				}
				return values;
			}
		} catch (error) {
			if (error && typeof error == "object") {
				error.lastPosition = lastPosition;
				error.values = values;
			}
			throw error;
		} finally {
			sequentialMode = false;
			clearSource();
		}
	},
});
/** @line 118 */
({
	method(e, n) {
		if (g)
			return lt(() => {
				be();
				try {
					return this ? this.unpackMultiple(e, n) : Oe.unpackMultiple(e, n);
				} catch (i) {
					throw (i && typeof i == "object" && Ae.add(i), i);
				}
			});
		let r,
			s = 0;
		try {
			ge = !0;
			let i = e.length,
				u = this ? this.unpack(e, i) : Oe.unpack(e, i);
			if (n) {
				let d = f;
				if (n(u, s, d) === !1) return;
				for (; d < i;) if (((s = d), (u = De()), (d = f), n(u, s, d) === !1)) return;
			} else {
				for (r = [u]; f < i;) ((s = f), r.push(De()));
				return r;
			}
		} catch (i) {
			throw (i && typeof i == "object" && ((i.lastPosition = s), (i.values = r)), i);
		} finally {
			((ge = !1), be());
		}
	},
});
/** @line 118 */
({
	method(e, r) {
		if (t)
			return eh(() => {
				eg();
				try {
					return this ? this.unpackMultiple(e, r) : ex.unpackMultiple(e, r);
				} catch (e) {
					throw (e && "object" == typeof e && N.add(e), e);
				}
			});
		let n,
			i = 0;
		try {
			M = !0;
			let t = e.length,
				s = this ? this.unpack(e, t) : ex.unpack(e, t);
			if (r) {
				let e = S;
				if (!1 === r(s, i, e)) return;
				for (; e < t;) if (((i = e), (s = P()), (e = S), !1 === r(s, i, e))) return;
			} else {
				for (n = [s]; S < t;) ((i = S), n.push(P()));
				return n;
			}
		} catch (e) {
			throw (e && "object" == typeof e && ((e.lastPosition = i), (e.values = n)), e);
		} finally {
			((M = !1), eg());
		}
	},
});
/** @line 120 */
() => {
	clearSource();
	try {
		return this
			? this.unpackMultiple(source, forEach)
			: defaultUnpackr.unpackMultiple(source, forEach);
	} catch (error) {
		if (error && typeof error == "object") nestedUnpackErrors.add(error);
		throw error;
	}
};
/** @line 120 */
() => {
	be();
	try {
		return this ? this.unpackMultiple(e, n) : Oe.unpackMultiple(e, n);
	} catch (i) {
		throw (i && typeof i == "object" && Ae.add(i), i);
	}
};
/** @line 120 */
() => {
	eg();
	try {
		return this ? this.unpackMultiple(e, r) : ex.unpackMultiple(e, r);
	} catch (e) {
		throw (e && "object" == typeof e && N.add(e), e);
	}
};
/** @line 169 */
({
	method(loadedStructures, existingStructures) {
		if (this._onLoadedStructures) loadedStructures = this._onLoadedStructures(loadedStructures);
		loadedStructures = loadedStructures || [];
		if (Object.isFrozen(loadedStructures))
			loadedStructures = loadedStructures.map((structure) => structure.slice(0));
		for (let i = 0, l = loadedStructures.length; i < l; i++) {
			let structure = loadedStructures[i];
			if (structure) {
				structure.isShared = true;
				if (i >= 32) structure.highByte = (i - 32) >> 5;
			}
		}
		loadedStructures.sharedLength = loadedStructures.length;
		for (let id in existingStructures || []) {
			if (id >= 0) {
				let structure = loadedStructures[id];
				let existing = existingStructures[id];
				if (existing) {
					if (structure)
						(loadedStructures.restoreStructures || (loadedStructures.restoreStructures = []))[id] =
							structure;
					loadedStructures[id] = existing;
				}
			}
		}
		return (this.structures = loadedStructures);
	},
});
/** @line 169 */
({
	method(e, n) {
		(this._onLoadedStructures && (e = this._onLoadedStructures(e)),
			(e = e || []),
			Object.isFrozen(e) && (e = e.map((r) => r.slice(0))));
		for (let r = 0, s = e.length; r < s; r++) {
			let i = e[r];
			i && ((i.isShared = !0), r >= 32 && (i.highByte = (r - 32) >> 5));
		}
		e.sharedLength = e.length;
		for (let r in n || [])
			if (r >= 0) {
				let s = e[r],
					i = n[r];
				i && (s && ((e.restoreStructures || (e.restoreStructures = []))[r] = s), (e[r] = i));
			}
		return (this.structures = e);
	},
});
/** @line 169 */
({
	method(e, t) {
		(this._onLoadedStructures && (e = this._onLoadedStructures(e)),
			Object.isFrozen((e = e || [])) && (e = e.map((e) => e.slice(0))));
		for (let t = 0, r = e.length; t < r; t++) {
			let r = e[t];
			r && ((r.isShared = !0), t >= 32 && (r.highByte = (t - 32) >> 5));
		}
		for (let r in ((e.sharedLength = e.length), t || []))
			if (r >= 0) {
				let n = e[r],
					i = t[r];
				i && (n && ((e.restoreStructures || (e.restoreStructures = []))[r] = n), (e[r] = i));
			}
		return (this.structures = e);
	},
});
/** @line 205 */
(function checkedRead(options) {
	try {
		if (!currentUnpackr.trusted && !sequentialMode) {
			let sharedLength = currentStructures.sharedLength || 0;
			if (sharedLength < currentStructures.length) currentStructures.length = sharedLength;
		}
		let result;
		arrayAllocationBudget = srcEnd - position;
		if (currentUnpackr._readStruct && src[position] < 64 && src[position] >= 32) {
			result = currentUnpackr._readStruct(src, position, srcEnd);
			src = null;
			if (!(options && options.lazy) && result) result = result.toJSON();
			position = srcEnd;
		} else result = read();
		if (bundledStrings) {
			position = bundledStrings.postBundlePosition;
			bundledStrings = null;
		}
		if (sequentialMode && position <= srcEnd) currentStructures.restoreStructures = null;
		if (position == srcEnd) {
			if (currentStructures && currentStructures.restoreStructures) restoreStructures();
			currentStructures = null;
			src = null;
			if (referenceMap) referenceMap = null;
		} else if (position > srcEnd) {
			throw new Error("Unexpected end of MessagePack data");
		} else if (!sequentialMode) {
			let jsonView;
			try {
				jsonView = JSON.stringify(result, (_, value) =>
					typeof value === "bigint" ? `${value}n` : value,
				).slice(0, 100);
			} catch (error) {
				jsonView = "(JSON view not available " + error + ")";
			}
			throw new Error("Data read, but end of buffer not reached " + jsonView);
		}
		return result;
	} catch (error) {
		if (currentStructures && currentStructures.restoreStructures) restoreStructures();
		clearSource();
		classifyIncomplete(error);
		throw error;
	}
});
/** @line 205 */
(function De(t) {
	try {
		if (!T.trusted && !ge) {
			let n = _.sharedLength || 0;
			n < _.length && (_.length = n);
		}
		let e;
		if (
			((Ve = A - f),
			T._readStruct && g[f] < 64 && g[f] >= 32
				? ((e = T._readStruct(g, f, A)),
					(g = null),
					!(t && t.lazy) && e && (e = e.toJSON()),
					(f = A))
				: (e = D()),
			V && ((f = V.postBundlePosition), (V = null)),
			ge && f <= A && (_.restoreStructures = null),
			f == A)
		)
			(_ && _.restoreStructures && Lt(), (_ = null), (g = null), ue && (ue = null));
		else {
			if (f > A) throw new Error("Unexpected end of MessagePack data");
			if (!ge) {
				let n;
				try {
					n = JSON.stringify(e, (r, s) => (typeof s == "bigint" ? `${s}n` : s)).slice(0, 100);
				} catch (r) {
					n = "(JSON view not available " + r + ")";
				}
				throw new Error("Data read, but end of buffer not reached " + n);
			}
		}
		return e;
	} catch (e) {
		throw (_ && _.restoreStructures && Lt(), be(), Sr(e), e);
	}
});
/** @line 205 */
(function P(e) {
	try {
		let i;
		if (!E.trusted && !M) {
			let e = n.sharedLength || 0;
			e < n.length && (n.length = e);
		}
		if (
			((u = r - S),
			E._readStruct && t[S] < 64 && t[S] >= 32
				? ((i = E._readStruct(t, S, r)),
					(t = null),
					!(e && e.lazy) && i && (i = i.toJSON()),
					(S = r))
				: (i = R()),
			s && ((S = s.postBundlePosition), (s = null)),
			M && S <= r && (n.restoreStructures = null),
			S == r)
		)
			(n && n.restoreStructures && z(), (n = null), (t = null), o && (o = null));
		else if (S > r) throw Error("Unexpected end of MessagePack data");
		else if (!M) {
			let e;
			try {
				e = JSON.stringify(i, (e, t) => ("bigint" == typeof t ? `${t}n` : t)).slice(0, 100);
			} catch (t) {
				e = "(JSON view not available " + t + ")";
			}
			throw Error("Data read, but end of buffer not reached " + e);
		}
		return i;
	} catch (e) {
		var i;
		throw (
			n && n.restoreStructures && z(),
			eg(),
			(i = e) &&
				"object" == typeof i &&
				(S > r
					? (i.incomplete = !0)
					: N.has(i)
						? i.incomplete && (i.incomplete = !1)
						: ((i instanceof RangeError && S + 8 > r) ||
								("string" == typeof i.message &&
									i.message.startsWith("Unexpected end of buffer"))) &&
							(i.incomplete = !0)),
			e
		);
	}
});
/** @line 262 */
(function classifyIncomplete(error) {
	if (!error || typeof error != "object") return;
	if (position > srcEnd) {
		error.incomplete = true;
	} else if (nestedUnpackErrors.has(error)) {
		if (error.incomplete) error.incomplete = false;
	} else if (
		(error instanceof RangeError && position + 8 > srcEnd) ||
		(typeof error.message == "string" && error.message.startsWith("Unexpected end of buffer"))
	) {
		error.incomplete = true;
	}
});
/** @line 262 */
(function Sr(t) {
	!t ||
		typeof t != "object" ||
		(f > A
			? (t.incomplete = !0)
			: Ae.has(t)
				? t.incomplete && (t.incomplete = !1)
				: ((t instanceof RangeError && f + 8 > A) ||
						(typeof t.message == "string" && t.message.startsWith("Unexpected end of buffer"))) &&
					(t.incomplete = !0));
});
/** @line 286 */
(function read() {
	let token = src[position++];
	if (token < 160) {
		if (token < 128) {
			if (token < 64) return token;
			else {
				let structure =
					currentStructures[token & 63] ||
					(currentUnpackr.getStructures && loadStructures()[token & 63]);
				if (structure) {
					if (!structure.read) {
						structure.read = createStructureReader(structure, token & 63);
					}
					return structure.read();
				} else return token;
			}
		} else if (token < 144) {
			token -= 128;
			if (currentUnpackr.mapsAsObjects) {
				let object = {};
				for (let i = 0; i < token; i++) {
					let key = readKey();
					if (key === "__proto__") key = "__proto_";
					object[key] = read();
				}
				return object;
			} else {
				let map = /* @__PURE__ */ new Map();
				for (let i = 0; i < token; i++) {
					map.set(read(), read());
				}
				return map;
			}
		} else {
			token -= 144;
			let array = new Array(token);
			for (let i = 0; i < token; i++) {
				array[i] = read();
			}
			if (currentUnpackr.freezeData) return Object.freeze(array);
			return array;
		}
	} else if (token < 192) {
		let length = token - 160;
		if (srcStringEnd >= position) {
			return srcString.slice(position - srcStringStart, (position += length) - srcStringStart);
		}
		if (srcStringEnd == 0 && srcEnd < 140) {
			let string = length < 16 ? shortStringInJS(length) : longStringInJS(length);
			if (string != null) return string;
		}
		return readFixedString(length);
	} else {
		let value;
		switch (token) {
			case 192:
				return null;
			case 193:
				if (bundledStrings) {
					value = read();
					if (value > 0)
						return bundledStrings[1].slice(
							bundledStrings.position1,
							(bundledStrings.position1 += value),
						);
					else
						return bundledStrings[0].slice(
							bundledStrings.position0,
							(bundledStrings.position0 -= value),
						);
				}
				return C1;
			// "never-used", return special object to denote that
			case 194:
				return false;
			case 195:
				return true;
			case 196:
				value = src[position++];
				if (value === void 0) throw new Error("Unexpected end of buffer");
				return readBin(value);
			case 197:
				value = dataView.getUint16(position);
				position += 2;
				if (value > srcEnd - position) throw endOfMessagePackError(position + value);
				return readBin(value);
			case 198:
				value = dataView.getUint32(position);
				position += 4;
				if (value > srcEnd - position) throw endOfMessagePackError(position + value);
				return readBin(value);
			case 199:
				return readExt(src[position++]);
			case 200:
				value = dataView.getUint16(position);
				position += 2;
				return readExt(value);
			case 201:
				value = dataView.getUint32(position);
				position += 4;
				return readExt(value);
			case 202:
				value = dataView.getFloat32(position);
				if (currentUnpackr.useFloat32 > 2) {
					let multiplier = mult10[((src[position] & 127) << 1) | (src[position + 1] >> 7)];
					position += 4;
					return ((multiplier * value + (value > 0 ? 0.5 : -0.5)) >> 0) / multiplier;
				}
				position += 4;
				return value;
			case 203:
				value = dataView.getFloat64(position);
				position += 8;
				return value;
			// uint handlers
			case 204:
				return src[position++];
			case 205:
				value = dataView.getUint16(position);
				position += 2;
				return value;
			case 206:
				value = dataView.getUint32(position);
				position += 4;
				return value;
			case 207:
				if (currentUnpackr.int64AsType === "number") {
					value = dataView.getUint32(position) * 4294967296;
					value += dataView.getUint32(position + 4);
				} else if (currentUnpackr.int64AsType === "string") {
					value = dataView.getBigUint64(position).toString();
				} else if (currentUnpackr.int64AsType === "auto") {
					value = dataView.getBigUint64(position);
					if (value <= BigInt(2) << BigInt(52)) value = Number(value);
				} else value = dataView.getBigUint64(position);
				position += 8;
				return value;
			// int handlers
			case 208:
				return dataView.getInt8(position++);
			case 209:
				value = dataView.getInt16(position);
				position += 2;
				return value;
			case 210:
				value = dataView.getInt32(position);
				position += 4;
				return value;
			case 211:
				if (currentUnpackr.int64AsType === "number") {
					value = dataView.getInt32(position) * 4294967296;
					value += dataView.getUint32(position + 4);
				} else if (currentUnpackr.int64AsType === "string") {
					value = dataView.getBigInt64(position).toString();
				} else if (currentUnpackr.int64AsType === "auto") {
					value = dataView.getBigInt64(position);
					if (value >= BigInt(-2) << BigInt(52) && value <= BigInt(2) << BigInt(52))
						value = Number(value);
				} else value = dataView.getBigInt64(position);
				position += 8;
				return value;
			case 212:
				value = src[position++];
				if (value == 114) {
					return recordDefinition(src[position++] & 63);
				} else {
					let extension = currentExtensions[value];
					if (extension) {
						if (extension.read) {
							position++;
							return extension.read(read());
						} else if (extension.noBuffer) {
							position++;
							return extension();
						} else {
							if (position >= srcEnd) throw endOfMessagePackError();
							return extension(src.subarray(position, ++position));
						}
					} else throw new Error("Unknown extension " + value);
				}
			case 213:
				value = src[position];
				if (value == 114) {
					position++;
					return recordDefinition(src[position++] & 63, src[position++]);
				} else return readExt(2);
			case 214:
				return readExt(4);
			case 215:
				return readExt(8);
			case 216:
				return readExt(16);
			case 217:
				value = src[position++];
				if (srcStringEnd >= position) {
					return srcString.slice(position - srcStringStart, (position += value) - srcStringStart);
				}
				return readString8(value);
			case 218:
				value = dataView.getUint16(position);
				position += 2;
				if (value > srcEnd - position) throw endOfMessagePackError(position + value);
				if (srcStringEnd >= position) {
					return srcString.slice(position - srcStringStart, (position += value) - srcStringStart);
				}
				return readString16(value);
			case 219:
				value = dataView.getUint32(position);
				position += 4;
				if (value > srcEnd - position) throw endOfMessagePackError(position + value);
				if (srcStringEnd >= position) {
					return srcString.slice(position - srcStringStart, (position += value) - srcStringStart);
				}
				return readString32(value);
			case 220:
				value = dataView.getUint16(position);
				position += 2;
				return readArray(value);
			case 221:
				value = dataView.getUint32(position);
				position += 4;
				return readArray(value);
			case 222:
				value = dataView.getUint16(position);
				position += 2;
				return readMap(value);
			case 223:
				value = dataView.getUint32(position);
				position += 4;
				return readMap(value);
			default:
				if (token >= 224) return token - 256;
				if (token === void 0) throw endOfMessagePackError();
				throw new Error("Unknown MessagePack token " + token);
		}
	}
});
/** @line 286 */
(function D() {
	let t = g[f++];
	if (t < 160)
		if (t < 128) {
			if (t < 64) return t;
			{
				let e = _[t & 63] || (T.getStructures && Jt()[t & 63]);
				return e ? (e.read || (e.read = at(e, t & 63)), e.read()) : t;
			}
		} else if (t < 144)
			if (((t -= 128), T.mapsAsObjects)) {
				let e = {};
				for (let n = 0; n < t; n++) {
					let r = Yt();
					(r === "__proto__" && (r = "__proto_"), (e[r] = D()));
				}
				return e;
			} else {
				let e = new Map();
				for (let n = 0; n < t; n++) e.set(D(), D());
				return e;
			}
		else {
			t -= 144;
			let e = new Array(t);
			for (let n = 0; n < t; n++) e[n] = D();
			return T.freezeData ? Object.freeze(e) : e;
		}
	else if (t < 192) {
		let e = t - 160;
		if (se >= f) return de.slice(f - W, (f += e) - W);
		if (se == 0 && A < 140) {
			let n = e < 16 ? ut(e) : Kt(e);
			if (n != null) return n;
		}
		return Se(e);
	} else {
		let e;
		switch (t) {
			case 192:
				return null;
			case 193:
				return V
					? ((e = D()),
						e > 0
							? V[1].slice(V.position1, (V.position1 += e))
							: V[0].slice(V.position0, (V.position0 -= e)))
					: Je;
			case 194:
				return !1;
			case 195:
				return !0;
			case 196:
				if (((e = g[f++]), e === void 0)) throw new Error("Unexpected end of buffer");
				return rt(e);
			case 197:
				if (((e = I.getUint16(f)), (f += 2), e > A - f)) throw ie(f + e);
				return rt(e);
			case 198:
				if (((e = I.getUint32(f)), (f += 4), e > A - f)) throw ie(f + e);
				return rt(e);
			case 199:
				return ye(g[f++]);
			case 200:
				return ((e = I.getUint16(f)), (f += 2), ye(e));
			case 201:
				return ((e = I.getUint32(f)), (f += 4), ye(e));
			case 202:
				if (((e = I.getFloat32(f)), T.useFloat32 > 2)) {
					let n = Te[((g[f] & 127) << 1) | (g[f + 1] >> 7)];
					return ((f += 4), ((n * e + (e > 0 ? 0.5 : -0.5)) >> 0) / n);
				}
				return ((f += 4), e);
			case 203:
				return ((e = I.getFloat64(f)), (f += 8), e);
			case 204:
				return g[f++];
			case 205:
				return ((e = I.getUint16(f)), (f += 2), e);
			case 206:
				return ((e = I.getUint32(f)), (f += 4), e);
			case 207:
				return (
					T.int64AsType === "number"
						? ((e = I.getUint32(f) * 4294967296), (e += I.getUint32(f + 4)))
						: T.int64AsType === "string"
							? (e = I.getBigUint64(f).toString())
							: T.int64AsType === "auto"
								? ((e = I.getBigUint64(f)), e <= BigInt(2) << BigInt(52) && (e = Number(e)))
								: (e = I.getBigUint64(f)),
					(f += 8),
					e
				);
			case 208:
				return I.getInt8(f++);
			case 209:
				return ((e = I.getInt16(f)), (f += 2), e);
			case 210:
				return ((e = I.getInt32(f)), (f += 4), e);
			case 211:
				return (
					T.int64AsType === "number"
						? ((e = I.getInt32(f) * 4294967296), (e += I.getUint32(f + 4)))
						: T.int64AsType === "string"
							? (e = I.getBigInt64(f).toString())
							: T.int64AsType === "auto"
								? ((e = I.getBigInt64(f)),
									e >= BigInt(-2) << BigInt(52) && e <= BigInt(2) << BigInt(52) && (e = Number(e)))
								: (e = I.getBigInt64(f)),
					(f += 8),
					e
				);
			case 212:
				if (((e = g[f++]), e == 114)) return Ft(g[f++] & 63);
				{
					let n = N[e];
					if (n) {
						if (n.read) return (f++, n.read(D()));
						if (n.noBuffer) return (f++, n());
						if (f >= A) throw ie();
						return n(g.subarray(f, ++f));
					} else throw new Error("Unknown extension " + e);
				}
			case 213:
				return ((e = g[f]), e == 114 ? (f++, Ft(g[f++] & 63, g[f++])) : ye(2));
			case 214:
				return ye(4);
			case 215:
				return ye(8);
			case 216:
				return ye(16);
			case 217:
				return ((e = g[f++]), se >= f ? de.slice(f - W, (f += e) - W) : Ce(e));
			case 218:
				if (((e = I.getUint16(f)), (f += 2), e > A - f)) throw ie(f + e);
				return se >= f ? de.slice(f - W, (f += e) - W) : je(e);
			case 219:
				if (((e = I.getUint32(f)), (f += 4), e > A - f)) throw ie(f + e);
				return se >= f ? de.slice(f - W, (f += e) - W) : ze(e);
			case 220:
				return ((e = I.getUint16(f)), (f += 2), Pt(e));
			case 221:
				return ((e = I.getUint32(f)), (f += 4), Pt(e));
			case 222:
				return ((e = I.getUint16(f)), (f += 2), Rt(e));
			case 223:
				return ((e = I.getUint32(f)), (f += 4), Rt(e));
			default:
				if (t >= 224) return t - 256;
				throw t === void 0 ? ie() : new Error("Unknown MessagePack token " + t);
		}
	}
});
/** @line 286 */
(function R() {
	let e = t[S++];
	if (e < 160)
		if (e < 128)
			if (e < 64) return e;
			else {
				let t = n[63 & e] || (E.getStructures && C()[63 & e]);
				return t ? (t.read || (t.read = D(t, 63 & e)), t.read()) : e;
			}
		else if (e < 144) {
			if (((e -= 128), E.mapsAsObjects)) {
				let t = {};
				for (let r = 0; r < e; r++) {
					let e = es();
					("__proto__" === e && (e = "__proto_"), (t[e] = R()));
				}
				return t;
			}
			{
				let t = new Map();
				for (let r = 0; r < e; r++) t.set(R(), R());
				return t;
			}
		} else {
			let t = Array((e -= 144));
			for (let r = 0; r < e; r++) t[r] = R();
			return E.freezeData ? Object.freeze(t) : t;
		}
	if (e < 192) {
		let t = e - 160;
		if (_ >= S) return i.slice(S - I, (S += t) - I);
		if (0 == _ && r < 140) {
			let e = t < 16 ? ee(t) : X(t);
			if (null != e) return e;
		}
		return J(t);
	}
	{
		let n;
		switch (e) {
			case 192:
				return null;
			case 193:
				if (s) {
					if ((n = R()) > 0) return s[1].slice(s.position1, (s.position1 += n));
					return s[0].slice(s.position0, (s.position0 -= n));
				}
				return L;
			case 194:
				return !1;
			case 195:
				return !0;
			case 196:
				if (void 0 === (n = t[S++])) throw Error("Unexpected end of buffer");
				return er(n);
			case 197:
				if (((n = a.getUint16(S)), (S += 2), n > r - S)) throw H(S + n);
				return er(n);
			case 198:
				if (((n = a.getUint32(S)), (S += 4), n > r - S)) throw H(S + n);
				return er(n);
			case 199:
				return en(t[S++]);
			case 200:
				return ((n = a.getUint16(S)), (S += 2), en(n));
			case 201:
				return ((n = a.getUint32(S)), (S += 4), en(n));
			case 202:
				if (((n = a.getFloat32(S)), E.useFloat32 > 2)) {
					let e = eS[((127 & t[S]) << 1) | (t[S + 1] >> 7)];
					return ((S += 4), ((e * n + (n > 0 ? 0.5 : -0.5)) | 0) / e);
				}
				return ((S += 4), n);
			case 203:
				return ((n = a.getFloat64(S)), (S += 8), n);
			case 204:
				return t[S++];
			case 205:
				return ((n = a.getUint16(S)), (S += 2), n);
			case 206:
				return ((n = a.getUint32(S)), (S += 4), n);
			case 207:
				return (
					"number" === E.int64AsType
						? (n = 0x100000000 * a.getUint32(S) + a.getUint32(S + 4))
						: "string" === E.int64AsType
							? (n = a.getBigUint64(S).toString())
							: "auto" === E.int64AsType
								? (n = a.getBigUint64(S)) <= BigInt(2) << BigInt(52) && (n = Number(n))
								: (n = a.getBigUint64(S)),
					(S += 8),
					n
				);
			case 208:
				return a.getInt8(S++);
			case 209:
				return ((n = a.getInt16(S)), (S += 2), n);
			case 210:
				return ((n = a.getInt32(S)), (S += 4), n);
			case 211:
				return (
					"number" === E.int64AsType
						? (n = 0x100000000 * a.getInt32(S) + a.getUint32(S + 4))
						: "string" === E.int64AsType
							? (n = a.getBigInt64(S).toString())
							: "auto" === E.int64AsType
								? (n = a.getBigInt64(S)) >= BigInt(-2) << BigInt(52) &&
									n <= BigInt(2) << BigInt(52) &&
									(n = Number(n))
								: (n = a.getBigInt64(S)),
					(S += 8),
					n
				);
			case 212:
				if (114 == (n = t[S++])) return ea(63 & t[S++]);
				{
					let e = A[n];
					if (e)
						if (e.read) return (S++, e.read(R()));
						else {
							if (e.noBuffer) return (S++, e());
							if (S >= r) throw H();
							return e(t.subarray(S, ++S));
						}
					throw Error("Unknown extension " + n);
				}
			case 213:
				if (114 == (n = t[S])) return (S++, ea(63 & t[S++], t[S++]));
				return en(2);
			case 214:
				return en(4);
			case 215:
				return en(8);
			case 216:
				return en(16);
			case 217:
				if (((n = t[S++]), _ >= S)) return i.slice(S - I, (S += n) - I);
				return W(n);
			case 218:
				if (((n = a.getUint16(S)), (S += 2), n > r - S)) throw H(S + n);
				if (_ >= S) return i.slice(S - I, (S += n) - I);
				return K(n);
			case 219:
				if (((n = a.getUint32(S)), (S += 4), n > r - S)) throw H(S + n);
				if (_ >= S) return i.slice(S - I, (S += n) - I);
				return $(n);
			case 220:
				return ((n = a.getUint16(S)), (S += 2), Z(n));
			case 221:
				return ((n = a.getUint32(S)), (S += 4), Z(n));
			case 222:
				return ((n = a.getUint16(S)), (S += 2), G(n));
			case 223:
				return ((n = a.getUint32(S)), (S += 4), G(n));
			default:
				if (e >= 224) return e - 256;
				if (void 0 === e) throw H();
				throw Error("Unknown MessagePack token " + e);
		}
	}
});
/** @line 548 */
(function createStructureReader(structure, firstId) {
	function readObject() {
		if (readObject.count++ > inlineObjectReadThreshold) {
			let optimizedReadObject;
			try {
				optimizedReadObject = structure.read = new Function(
					"r",
					"return function(){return " +
						(currentUnpackr.freezeData ? "Object.freeze" : "") +
						"({" +
						structure
							.map((key) =>
								key === "__proto__"
									? "__proto_:r()"
									: validName.test(key)
										? key + ":r()"
										: "[" + JSON.stringify(key) + "]:r()",
							)
							.join(",") +
						"})}",
				)(read);
			} catch (error) {
				inlineObjectReadThreshold = Infinity;
				return readObject();
			}
			structure.read0 = optimizedReadObject;
			if (structure.highByte === 0)
				structure.read = createSecondByteReader(firstId, structure.read);
			return optimizedReadObject();
		}
		let object = {};
		for (let i = 0, l = structure.length; i < l; i++) {
			let key = structure[i];
			if (key === "__proto__") key = "__proto_";
			object[key] = read();
		}
		if (currentUnpackr.freezeData) return Object.freeze(object);
		return object;
	}
	readObject.count = 0;
	structure.read0 = readObject;
	if (structure.highByte === 0) {
		return createSecondByteReader(firstId, readObject);
	}
	return readObject;
});
/** @line 548 */
(function at(t, e) {
	function n() {
		if (n.count++ > Tt) {
			let s;
			try {
				s = t.read = new Function(
					"r",
					"return function(){return " +
						(T.freezeData ? "Object.freeze" : "") +
						"({" +
						t
							.map((i) =>
								i === "__proto__"
									? "__proto_:r()"
									: br.test(i)
										? i + ":r()"
										: "[" + JSON.stringify(i) + "]:r()",
							)
							.join(",") +
						"})}",
				)(D);
			} catch {
				return ((Tt = 1 / 0), n());
			}
			return ((t.read0 = s), t.highByte === 0 && (t.read = Mt(e, t.read)), s());
		}
		let r = {};
		for (let s = 0, i = t.length; s < i; s++) {
			let u = t[s];
			(u === "__proto__" && (u = "__proto_"), (r[u] = D()));
		}
		return T.freezeData ? Object.freeze(r) : r;
	}
	return ((n.count = 0), (t.read0 = n), t.highByte === 0 ? Mt(e, n) : n);
});
/** @line 548 */
(function D(e, t) {
	function r() {
		if (r.count++ > T) {
			let n;
			try {
				n = e.read = Function(
					"r",
					"return function(){return " +
						(E.freezeData ? "Object.freeze" : "") +
						"({" +
						e
							.map((e) =>
								"__proto__" === e
									? "__proto_:r()"
									: V.test(e)
										? e + ":r()"
										: "[" + JSON.stringify(e) + "]:r()",
							)
							.join(",") +
						"})}",
				)(R);
			} catch (e) {
				return ((T = 1 / 0), r());
			}
			return ((e.read0 = n), 0 === e.highByte && (e.read = F(t, e.read)), n());
		}
		let n = {};
		for (let t = 0, r = e.length; t < r; t++) {
			let r = e[t];
			("__proto__" === r && (r = "__proto_"), (n[r] = R()));
		}
		return E.freezeData ? Object.freeze(n) : n;
	}
	return ((r.count = 0), (e.read0 = r), 0 === e.highByte) ? F(t, r) : r;
});
/** @line 549 */
(function readObject() {
	if (readObject.count++ > inlineObjectReadThreshold) {
		let optimizedReadObject;
		try {
			optimizedReadObject = structure.read = new Function(
				"r",
				"return function(){return " +
					(currentUnpackr.freezeData ? "Object.freeze" : "") +
					"({" +
					structure
						.map((key) =>
							key === "__proto__"
								? "__proto_:r()"
								: validName.test(key)
									? key + ":r()"
									: "[" + JSON.stringify(key) + "]:r()",
						)
						.join(",") +
					"})}",
			)(read);
		} catch (error) {
			inlineObjectReadThreshold = Infinity;
			return readObject();
		}
		structure.read0 = optimizedReadObject;
		if (structure.highByte === 0) structure.read = createSecondByteReader(firstId, structure.read);
		return optimizedReadObject();
	}
	let object = {};
	for (let i = 0, l = structure.length; i < l; i++) {
		let key = structure[i];
		if (key === "__proto__") key = "__proto_";
		object[key] = read();
	}
	if (currentUnpackr.freezeData) return Object.freeze(object);
	return object;
});
/** @line 549 */
(function n() {
	if (n.count++ > Tt) {
		let s;
		try {
			s = t.read = new Function(
				"r",
				"return function(){return " +
					(T.freezeData ? "Object.freeze" : "") +
					"({" +
					t
						.map((i) =>
							i === "__proto__"
								? "__proto_:r()"
								: br.test(i)
									? i + ":r()"
									: "[" + JSON.stringify(i) + "]:r()",
						)
						.join(",") +
					"})}",
			)(D);
		} catch {
			return ((Tt = 1 / 0), n());
		}
		return ((t.read0 = s), t.highByte === 0 && (t.read = Mt(e, t.read)), s());
	}
	let r = {};
	for (let s = 0, i = t.length; s < i; s++) {
		let u = t[s];
		(u === "__proto__" && (u = "__proto_"), (r[u] = D()));
	}
	return T.freezeData ? Object.freeze(r) : r;
});
/** @line 549 */
(function r() {
	if (r.count++ > T) {
		let n;
		try {
			n = e.read = Function(
				"r",
				"return function(){return " +
					(E.freezeData ? "Object.freeze" : "") +
					"({" +
					e
						.map((e) =>
							"__proto__" === e
								? "__proto_:r()"
								: V.test(e)
									? e + ":r()"
									: "[" + JSON.stringify(e) + "]:r()",
						)
						.join(",") +
					"})}",
			)(R);
		} catch (e) {
			return ((T = 1 / 0), r());
		}
		return ((e.read0 = n), 0 === e.highByte && (e.read = F(t, e.read)), n());
	}
	let n = {};
	for (let t = 0, r = e.length; t < r; t++) {
		let r = e[t];
		("__proto__" === r && (r = "__proto_"), (n[r] = R()));
	}
	return E.freezeData ? Object.freeze(n) : n;
});
/** @line 590 */
(firstId, read0) => {
	return function () {
		let highByte = src[position++];
		if (highByte === 0) return read0();
		let id = firstId < 32 ? -(firstId + (highByte << 5)) : firstId + (highByte << 5);
		let structure = currentStructures[id] || loadStructures()[id];
		if (!structure) {
			throw new Error("Record id is not defined for " + id);
		}
		if (!structure.read) structure.read = createStructureReader(structure, firstId);
		return structure.read();
	};
};
/** @line 590 */
(t, e) =>
	function () {
		let n = g[f++];
		if (n === 0) return e();
		let r = t < 32 ? -(t + (n << 5)) : t + (n << 5),
			s = _[r] || Jt()[r];
		if (!s) throw new Error("Record id is not defined for " + r);
		return (s.read || (s.read = at(s, t)), s.read());
	};
/** @line 590 */
(e, r) =>
	function () {
		let i = t[S++];
		if (0 === i) return r();
		let s = e < 32 ? -(e + (i << 5)) : e + (i << 5),
			o = n[s] || C()[s];
		if (!o) throw Error("Record id is not defined for " + s);
		return (o.read || (o.read = D(o, e)), o.read());
	};
/** @line 591 */
(function () {
	let highByte = src[position++];
	if (highByte === 0) return read0();
	let id = firstId < 32 ? -(firstId + (highByte << 5)) : firstId + (highByte << 5);
	let structure = currentStructures[id] || loadStructures()[id];
	if (!structure) {
		throw new Error("Record id is not defined for " + id);
	}
	if (!structure.read) structure.read = createStructureReader(structure, firstId);
	return structure.read();
});
/** @line 591 */
(function () {
	let n = g[f++];
	if (n === 0) return e();
	let r = t < 32 ? -(t + (n << 5)) : t + (n << 5),
		s = _[r] || Jt()[r];
	if (!s) throw new Error("Record id is not defined for " + r);
	return (s.read || (s.read = at(s, t)), s.read());
});
/** @line 591 */
(function () {
	let i = t[S++];
	if (0 === i) return r();
	let s = e < 32 ? -(e + (i << 5)) : e + (i << 5),
		o = n[s] || C()[s];
	if (!o) throw Error("Record id is not defined for " + s);
	return (o.read || (o.read = D(o, e)), o.read());
});
/** @line 606 */
(function loadStructures() {
	let loadedStructures = saveState(() => {
		src = null;
		return currentUnpackr.getStructures();
	});
	return (currentStructures = currentUnpackr._mergeStructures(loadedStructures, currentStructures));
});
/** @line 674 */
(function readStringJS(length) {
	let result;
	if (length < 16) {
		if ((result = shortStringInJS(length))) return result;
	}
	if (length > 64 && decoder) return decoder.decode(src.subarray(position, (position += length)));
	const end = position + length;
	const units = [];
	result = "";
	while (position < end) {
		const byte1 = src[position++];
		if ((byte1 & 128) === 0) {
			units.push(byte1);
		} else if ((byte1 & 224) === 192) {
			if (byte1 < 194 || position >= end || (src[position] & 192) !== 128) {
				units.push(65533);
			} else {
				const byte2 = src[position++] & 63;
				units.push(((byte1 & 31) << 6) | byte2);
			}
		} else if ((byte1 & 240) === 224) {
			const byte2 = position < end ? src[position] : 0;
			if (
				position >= end ||
				(byte2 & 192) !== 128 ||
				(byte1 === 224 && byte2 < 160) ||
				(byte1 === 237 && byte2 >= 160)
			) {
				units.push(65533);
			} else {
				position++;
				if (position >= end || (src[position] & 192) !== 128) {
					units.push(65533);
				} else {
					const byte3 = src[position++] & 63;
					units.push(((byte1 & 31) << 12) | ((byte2 & 63) << 6) | byte3);
				}
			}
		} else if ((byte1 & 248) === 240) {
			const byte2 = position < end ? src[position] : 0;
			if (
				byte1 > 244 ||
				position >= end ||
				(byte2 & 192) !== 128 ||
				(byte1 === 240 && byte2 < 144) ||
				(byte1 === 244 && byte2 >= 144)
			) {
				units.push(65533);
			} else {
				position++;
				if (position >= end || (src[position] & 192) !== 128) {
					units.push(65533);
				} else {
					const byte3 = src[position++] & 63;
					if (position >= end || (src[position] & 192) !== 128) {
						units.push(65533);
					} else {
						const byte4 = src[position++] & 63;
						let unit = ((byte1 & 7) << 18) | ((byte2 & 63) << 12) | (byte3 << 6) | byte4;
						unit -= 65536;
						units.push(((unit >>> 10) & 1023) | 55296);
						units.push(56320 | (unit & 1023));
					}
				}
			}
		} else {
			units.push(65533);
		}
		if (units.length >= 4096) {
			result += fromCharCode.apply(String, units);
			units.length = 0;
		}
	}
	if (units.length > 0) {
		result += fromCharCode.apply(String, units);
	}
	return result;
});
/** @line 674 */
(function Ue(t) {
	let e;
	if (t < 16 && (e = ut(t))) return e;
	if (t > 64 && it) return it.decode(g.subarray(f, (f += t)));
	let n = f + t,
		r = [];
	for (e = ""; f < n;) {
		let s = g[f++];
		if ((s & 128) === 0) r.push(s);
		else if ((s & 224) === 192)
			if (s < 194 || f >= n || (g[f] & 192) !== 128) r.push(65533);
			else {
				let i = g[f++] & 63;
				r.push(((s & 31) << 6) | i);
			}
		else if ((s & 240) === 224) {
			let i = f < n ? g[f] : 0;
			if (f >= n || (i & 192) !== 128 || (s === 224 && i < 160) || (s === 237 && i >= 160))
				r.push(65533);
			else if ((f++, f >= n || (g[f] & 192) !== 128)) r.push(65533);
			else {
				let u = g[f++] & 63;
				r.push(((s & 31) << 12) | ((i & 63) << 6) | u);
			}
		} else if ((s & 248) === 240) {
			let i = f < n ? g[f] : 0;
			if (
				s > 244 ||
				f >= n ||
				(i & 192) !== 128 ||
				(s === 240 && i < 144) ||
				(s === 244 && i >= 144)
			)
				r.push(65533);
			else if ((f++, f >= n || (g[f] & 192) !== 128)) r.push(65533);
			else {
				let u = g[f++] & 63;
				if (f >= n || (g[f] & 192) !== 128) r.push(65533);
				else {
					let d = g[f++] & 63,
						y = ((s & 7) << 18) | ((i & 63) << 12) | (u << 6) | d;
					((y -= 65536), r.push(((y >>> 10) & 1023) | 55296), r.push(56320 | (y & 1023)));
				}
			}
		} else r.push(65533);
		r.length >= 4096 && ((e += z.apply(String, r)), (r.length = 0));
	}
	return (r.length > 0 && (e += z.apply(String, r)), e);
});
/** @line 674 */
(function q(r) {
	let n;
	if (r < 16 && (n = ee(r))) return n;
	if (r > 64 && e) return e.decode(t.subarray(S, (S += r)));
	let i = S + r,
		s = [];
	for (n = ""; S < i;) {
		let e = t[S++];
		if ((128 & e) == 0) s.push(e);
		else if ((224 & e) == 192)
			if (e < 194 || S >= i || (192 & t[S]) != 128) s.push(65533);
			else {
				let r = 63 & t[S++];
				s.push(((31 & e) << 6) | r);
			}
		else if ((240 & e) == 224) {
			let r = S < i ? t[S] : 0;
			if (S >= i || (192 & r) != 128 || (224 === e && r < 160) || (237 === e && r >= 160))
				s.push(65533);
			else if (++S >= i || (192 & t[S]) != 128) s.push(65533);
			else {
				let n = 63 & t[S++];
				s.push(((31 & e) << 12) | ((63 & r) << 6) | n);
			}
		} else if ((248 & e) == 240) {
			let r = S < i ? t[S] : 0;
			if (
				e > 244 ||
				S >= i ||
				(192 & r) != 128 ||
				(240 === e && r < 144) ||
				(244 === e && r >= 144)
			)
				s.push(65533);
			else if (++S >= i || (192 & t[S]) != 128) s.push(65533);
			else {
				let n = 63 & t[S++];
				if (S >= i || (192 & t[S]) != 128) s.push(65533);
				else {
					let i = ((7 & e) << 18) | ((63 & r) << 12) | (n << 6) | (63 & t[S++]);
					((i -= 65536), s.push(((i >>> 10) & 1023) | 55296), s.push(56320 | (1023 & i)));
				}
			}
		} else s.push(65533);
		s.length >= 4096 && ((n += Q.apply(String, s)), (s.length = 0));
	}
	return (s.length > 0 && (n += Q.apply(String, s)), n);
});
/** @line 766 */
(function endOfMessagePackError(end) {
	let error = new Error("Unexpected end of MessagePack data");
	error.incomplete = true;
	if (end > srcEnd && position <= srcEnd) error.missingBytes = end - srcEnd;
	return error;
});
/** @line 766 */
(function ie(t) {
	let e = new Error("Unexpected end of MessagePack data");
	return ((e.incomplete = !0), t > A && f <= A && (e.missingBytes = t - A), e);
});
/** @line 766 */
(function H(e) {
	let t = Error("Unexpected end of MessagePack data");
	return ((t.incomplete = !0), e > r && S <= r && (t.missingBytes = e - r), t);
});
/** @line 774 */
(function readArray(length) {
	if (length > srcEnd - position || (arrayAllocationBudget -= length) < 0)
		throw endOfMessagePackError(position + length);
	let array = new Array(length);
	for (let i = 0; i < length; i++) {
		array[i] = read();
	}
	if (currentUnpackr.freezeData) return Object.freeze(array);
	return array;
});
/** @line 774 */
(function Pt(t) {
	if (t > A - f || (Ve -= t) < 0) throw ie(f + t);
	let e = new Array(t);
	for (let n = 0; n < t; n++) e[n] = D();
	return T.freezeData ? Object.freeze(e) : e;
});
/** @line 774 */
(function Z(e) {
	if (e > r - S || (u -= e) < 0) throw H(S + e);
	let t = Array(e);
	for (let r = 0; r < e; r++) t[r] = R();
	return E.freezeData ? Object.freeze(t) : t;
});
/** @line 789 */
(function readMap(length) {
	if (length > (srcEnd - position) / 2) throw endOfMessagePackError(position + 2 * length);
	if (currentUnpackr.mapsAsObjects) {
		let object = {};
		for (let i = 0; i < length; i++) {
			let key = readKey();
			if (key === "__proto__") key = "__proto_";
			object[key] = read();
		}
		return object;
	} else {
		let map = /* @__PURE__ */ new Map();
		for (let i = 0; i < length; i++) {
			map.set(read(), read());
		}
		return map;
	}
});
/** @line 789 */
(function Rt(t) {
	if (t > (A - f) / 2) throw ie(f + 2 * t);
	if (T.mapsAsObjects) {
		let e = {};
		for (let n = 0; n < t; n++) {
			let r = Yt();
			(r === "__proto__" && (r = "__proto_"), (e[r] = D()));
		}
		return e;
	} else {
		let e = new Map();
		for (let n = 0; n < t; n++) e.set(D(), D());
		return e;
	}
});
/** @line 789 */
(function G(e) {
	if (e > (r - S) / 2) throw H(S + 2 * e);
	if (E.mapsAsObjects) {
		let t = {};
		for (let r = 0; r < e; r++) {
			let e = es();
			("__proto__" === e && (e = "__proto_"), (t[e] = R()));
		}
		return t;
	}
	{
		let t = new Map();
		for (let r = 0; r < e; r++) t.set(R(), R());
		return t;
	}
});
/** @line 810 */
(function longStringInJS(length) {
	let start = position;
	if (src.latin1Slice) {
		let end = start + length;
		if (end > srcEnd) return;
		for (let i = start; i < end; i++) {
			if ((src[i] & 128) > 0) return;
		}
		position = end;
		return src.latin1Slice(start, end);
	}
	let bytes = new Array(length);
	for (let i = 0; i < length; i++) {
		const byte = src[position++];
		if ((byte & 128) > 0) {
			position = start;
			return;
		}
		bytes[i] = byte;
	}
	return fromCharCode.apply(String, bytes);
});
/** @line 810 */
(function Kt(t) {
	let e = f;
	if (g.latin1Slice) {
		let r = e + t;
		if (r > A) return;
		for (let s = e; s < r; s++) if ((g[s] & 128) > 0) return;
		return ((f = r), g.latin1Slice(e, r));
	}
	let n = new Array(t);
	for (let r = 0; r < t; r++) {
		let s = g[f++];
		if ((s & 128) > 0) {
			f = e;
			return;
		}
		n[r] = s;
	}
	return z.apply(String, n);
});
/** @line 810 */
(function X(e) {
	let n = S;
	if (t.latin1Slice) {
		let i = n + e;
		if (i > r) return;
		for (let e = n; e < i; e++) if ((128 & t[e]) > 0) return;
		return ((S = i), t.latin1Slice(n, i));
	}
	let i = Array(e);
	for (let r = 0; r < e; r++) {
		let e = t[S++];
		if ((128 & e) > 0) {
			S = n;
			return;
		}
		i[r] = e;
	}
	return Q.apply(String, i);
});
/** @line 834 */
(function shortStringInJS(length) {
	if (length < 4) {
		if (length < 2) {
			if (length === 0) return "";
			else {
				let a = src[position++];
				if ((a & 128) > 1) {
					position -= 1;
					return;
				}
				return fromCharCode(a);
			}
		} else {
			let a = src[position++];
			let b = src[position++];
			if ((a & 128) > 0 || (b & 128) > 0) {
				position -= 2;
				return;
			}
			if (length < 3) return fromCharCode(a, b);
			let c = src[position++];
			if ((c & 128) > 0) {
				position -= 3;
				return;
			}
			return fromCharCode(a, b, c);
		}
	} else {
		let a = src[position++];
		let b = src[position++];
		let c = src[position++];
		let d = src[position++];
		if ((a & 128) > 0 || (b & 128) > 0 || (c & 128) > 0 || (d & 128) > 0) {
			position -= 4;
			return;
		}
		if (length < 6) {
			if (length === 4) return fromCharCode(a, b, c, d);
			else {
				let e = src[position++];
				if ((e & 128) > 0) {
					position -= 5;
					return;
				}
				return fromCharCode(a, b, c, d, e);
			}
		} else if (length < 8) {
			let e = src[position++];
			let f = src[position++];
			if ((e & 128) > 0 || (f & 128) > 0) {
				position -= 6;
				return;
			}
			if (length < 7) return fromCharCode(a, b, c, d, e, f);
			let g = src[position++];
			if ((g & 128) > 0) {
				position -= 7;
				return;
			}
			return fromCharCode(a, b, c, d, e, f, g);
		} else {
			let e = src[position++];
			let f = src[position++];
			let g = src[position++];
			let h = src[position++];
			if ((e & 128) > 0 || (f & 128) > 0 || (g & 128) > 0 || (h & 128) > 0) {
				position -= 8;
				return;
			}
			if (length < 10) {
				if (length === 8) return fromCharCode(a, b, c, d, e, f, g, h);
				else {
					let i = src[position++];
					if ((i & 128) > 0) {
						position -= 9;
						return;
					}
					return fromCharCode(a, b, c, d, e, f, g, h, i);
				}
			} else if (length < 12) {
				let i = src[position++];
				let j = src[position++];
				if ((i & 128) > 0 || (j & 128) > 0) {
					position -= 10;
					return;
				}
				if (length < 11) return fromCharCode(a, b, c, d, e, f, g, h, i, j);
				let k = src[position++];
				if ((k & 128) > 0) {
					position -= 11;
					return;
				}
				return fromCharCode(a, b, c, d, e, f, g, h, i, j, k);
			} else {
				let i = src[position++];
				let j = src[position++];
				let k = src[position++];
				let l = src[position++];
				if ((i & 128) > 0 || (j & 128) > 0 || (k & 128) > 0 || (l & 128) > 0) {
					position -= 12;
					return;
				}
				if (length < 14) {
					if (length === 12) return fromCharCode(a, b, c, d, e, f, g, h, i, j, k, l);
					else {
						let m = src[position++];
						if ((m & 128) > 0) {
							position -= 13;
							return;
						}
						return fromCharCode(a, b, c, d, e, f, g, h, i, j, k, l, m);
					}
				} else {
					let m = src[position++];
					let n = src[position++];
					if ((m & 128) > 0 || (n & 128) > 0) {
						position -= 14;
						return;
					}
					if (length < 15) return fromCharCode(a, b, c, d, e, f, g, h, i, j, k, l, m, n);
					let o = src[position++];
					if ((o & 128) > 0) {
						position -= 15;
						return;
					}
					return fromCharCode(a, b, c, d, e, f, g, h, i, j, k, l, m, n, o);
				}
			}
		}
	}
});
/** @line 834 */
(function ut(t) {
	if (t < 4)
		if (t < 2) {
			if (t === 0) return "";
			{
				let e = g[f++];
				if ((e & 128) > 1) {
					f -= 1;
					return;
				}
				return z(e);
			}
		} else {
			let e = g[f++],
				n = g[f++];
			if ((e & 128) > 0 || (n & 128) > 0) {
				f -= 2;
				return;
			}
			if (t < 3) return z(e, n);
			let r = g[f++];
			if ((r & 128) > 0) {
				f -= 3;
				return;
			}
			return z(e, n, r);
		}
	else {
		let e = g[f++],
			n = g[f++],
			r = g[f++],
			s = g[f++];
		if ((e & 128) > 0 || (n & 128) > 0 || (r & 128) > 0 || (s & 128) > 0) {
			f -= 4;
			return;
		}
		if (t < 6) {
			if (t === 4) return z(e, n, r, s);
			{
				let i = g[f++];
				if ((i & 128) > 0) {
					f -= 5;
					return;
				}
				return z(e, n, r, s, i);
			}
		} else if (t < 8) {
			let i = g[f++],
				u = g[f++];
			if ((i & 128) > 0 || (u & 128) > 0) {
				f -= 6;
				return;
			}
			if (t < 7) return z(e, n, r, s, i, u);
			let d = g[f++];
			if ((d & 128) > 0) {
				f -= 7;
				return;
			}
			return z(e, n, r, s, i, u, d);
		} else {
			let i = g[f++],
				u = g[f++],
				d = g[f++],
				y = g[f++];
			if ((i & 128) > 0 || (u & 128) > 0 || (d & 128) > 0 || (y & 128) > 0) {
				f -= 8;
				return;
			}
			if (t < 10) {
				if (t === 8) return z(e, n, r, s, i, u, d, y);
				{
					let U = g[f++];
					if ((U & 128) > 0) {
						f -= 9;
						return;
					}
					return z(e, n, r, s, i, u, d, y, U);
				}
			} else if (t < 12) {
				let U = g[f++],
					M = g[f++];
				if ((U & 128) > 0 || (M & 128) > 0) {
					f -= 10;
					return;
				}
				if (t < 11) return z(e, n, r, s, i, u, d, y, U, M);
				let k = g[f++];
				if ((k & 128) > 0) {
					f -= 11;
					return;
				}
				return z(e, n, r, s, i, u, d, y, U, M, k);
			} else {
				let U = g[f++],
					M = g[f++],
					k = g[f++],
					B = g[f++];
				if ((U & 128) > 0 || (M & 128) > 0 || (k & 128) > 0 || (B & 128) > 0) {
					f -= 12;
					return;
				}
				if (t < 14) {
					if (t === 12) return z(e, n, r, s, i, u, d, y, U, M, k, B);
					{
						let F = g[f++];
						if ((F & 128) > 0) {
							f -= 13;
							return;
						}
						return z(e, n, r, s, i, u, d, y, U, M, k, B, F);
					}
				} else {
					let F = g[f++],
						X = g[f++];
					if ((F & 128) > 0 || (X & 128) > 0) {
						f -= 14;
						return;
					}
					if (t < 15) return z(e, n, r, s, i, u, d, y, U, M, k, B, F, X);
					let xe = g[f++];
					if ((xe & 128) > 0) {
						f -= 15;
						return;
					}
					return z(e, n, r, s, i, u, d, y, U, M, k, B, F, X, xe);
				}
			}
		}
	}
});
/** @line 834 */
(function ee(e) {
	if (e < 4)
		if (e < 2)
			if (0 === e) return "";
			else {
				let e = t[S++];
				if ((128 & e) > 1) {
					S -= 1;
					return;
				}
				return Q(e);
			}
		else {
			let r = t[S++],
				n = t[S++];
			if ((128 & r) > 0 || (128 & n) > 0) {
				S -= 2;
				return;
			}
			if (e < 3) return Q(r, n);
			let i = t[S++];
			if ((128 & i) > 0) {
				S -= 3;
				return;
			}
			return Q(r, n, i);
		}
	{
		let r = t[S++],
			n = t[S++],
			i = t[S++],
			s = t[S++];
		if ((128 & r) > 0 || (128 & n) > 0 || (128 & i) > 0 || (128 & s) > 0) {
			S -= 4;
			return;
		}
		if (e < 6)
			if (4 === e) return Q(r, n, i, s);
			else {
				let e = t[S++];
				if ((128 & e) > 0) {
					S -= 5;
					return;
				}
				return Q(r, n, i, s, e);
			}
		if (e < 8) {
			let o = t[S++],
				a = t[S++];
			if ((128 & o) > 0 || (128 & a) > 0) {
				S -= 6;
				return;
			}
			if (e < 7) return Q(r, n, i, s, o, a);
			let u = t[S++];
			if ((128 & u) > 0) {
				S -= 7;
				return;
			}
			return Q(r, n, i, s, o, a, u);
		}
		{
			let o = t[S++],
				a = t[S++],
				u = t[S++],
				l = t[S++];
			if ((128 & o) > 0 || (128 & a) > 0 || (128 & u) > 0 || (128 & l) > 0) {
				S -= 8;
				return;
			}
			if (e < 10)
				if (8 === e) return Q(r, n, i, s, o, a, u, l);
				else {
					let e = t[S++];
					if ((128 & e) > 0) {
						S -= 9;
						return;
					}
					return Q(r, n, i, s, o, a, u, l, e);
				}
			if (e < 12) {
				let f = t[S++],
					c = t[S++];
				if ((128 & f) > 0 || (128 & c) > 0) {
					S -= 10;
					return;
				}
				if (e < 11) return Q(r, n, i, s, o, a, u, l, f, c);
				let h = t[S++];
				if ((128 & h) > 0) {
					S -= 11;
					return;
				}
				return Q(r, n, i, s, o, a, u, l, f, c, h);
			}
			{
				let f = t[S++],
					c = t[S++],
					h = t[S++],
					g = t[S++];
				if ((128 & f) > 0 || (128 & c) > 0 || (128 & h) > 0 || (128 & g) > 0) {
					S -= 12;
					return;
				}
				if (e < 14)
					if (12 === e) return Q(r, n, i, s, o, a, u, l, f, c, h, g);
					else {
						let e = t[S++];
						if ((128 & e) > 0) {
							S -= 13;
							return;
						}
						return Q(r, n, i, s, o, a, u, l, f, c, h, g, e);
					}
				{
					let p = t[S++],
						d = t[S++];
					if ((128 & p) > 0 || (128 & d) > 0) {
						S -= 14;
						return;
					}
					if (e < 15) return Q(r, n, i, s, o, a, u, l, f, c, h, g, p, d);
					let y = t[S++];
					if ((128 & y) > 0) {
						S -= 15;
						return;
					}
					return Q(r, n, i, s, o, a, u, l, f, c, h, g, p, d, y);
				}
			}
		}
	}
});
/** @line 974 */
(function readOnlyJSString() {
	let token = src[position++];
	let length;
	if (token < 192) {
		length = token - 160;
	} else {
		switch (token) {
			case 217:
				length = src[position++];
				break;
			case 218:
				length = dataView.getUint16(position);
				position += 2;
				break;
			case 219:
				length = dataView.getUint32(position);
				position += 4;
				break;
			default:
				throw new Error("Expected string");
		}
	}
	return readStringJS(length);
});
/** @line 974 */
(function Nt() {
	let t = g[f++],
		e;
	if (t < 192) e = t - 160;
	else
		switch (t) {
			case 217:
				e = g[f++];
				break;
			case 218:
				((e = I.getUint16(f)), (f += 2));
				break;
			case 219:
				((e = I.getUint32(f)), (f += 4));
				break;
			default:
				throw new Error("Expected string");
		}
	return Ue(e);
});
/** @line 974 */
(function et() {
	let e,
		r = t[S++];
	if (r < 192) e = r - 160;
	else
		switch (r) {
			case 217:
				e = t[S++];
				break;
			case 218:
				((e = a.getUint16(S)), (S += 2));
				break;
			case 219:
				((e = a.getUint32(S)), (S += 4));
				break;
			default:
				throw Error("Expected string");
		}
	return q(e);
});
/** @line 1010 */
(function readExt(length) {
	if (length >= srcEnd - position) throw endOfMessagePackError(position + 1 + length);
	let type = src[position++];
	if (currentExtensions[type]) {
		let end;
		return currentExtensions[type](
			src.subarray(position, (end = position += length)),
			(readPosition) => {
				position = readPosition;
				try {
					return read();
				} finally {
					position = end;
				}
			},
		);
	} else throw new Error("Unknown extension type " + type);
});
/** @line 1010 */
(function en(e) {
	if (e >= r - S) throw H(S + 1 + e);
	let n = t[S++];
	if (A[n]) {
		let r;
		return A[n](t.subarray(S, (r = S += e)), (e) => {
			S = e;
			try {
				return R();
			} finally {
				S = r;
			}
		});
	}
	throw Error("Unknown extension type " + n);
});
/** @line 1030 */
(function readKey() {
	let length = src[position++];
	if (length >= 160 && length < 192) {
		length = length - 160;
		if (srcStringEnd >= position)
			return srcString.slice(position - srcStringStart, (position += length) - srcStringStart);
		else if (!(srcStringEnd == 0 && srcEnd < 180)) return readFixedString(length);
	} else {
		position--;
		return asSafeString(read());
	}
	if (length > srcEnd - position) throw endOfMessagePackError(position + length);
	let key =
		((length << 5) ^ (length > 1 ? dataView.getUint16(position) : length > 0 ? src[position] : 0)) &
		4095;
	let entry = keyCache[key];
	let checkPosition = position;
	let end = position + length - 3;
	let chunk;
	let i = 0;
	if (entry && entry.bytes == length) {
		while (checkPosition < end) {
			chunk = dataView.getUint32(checkPosition);
			if (chunk != entry[i++]) {
				checkPosition = 1879048192;
				break;
			}
			checkPosition += 4;
		}
		end += 3;
		while (checkPosition < end) {
			chunk = src[checkPosition++];
			if (chunk != entry[i++]) {
				checkPosition = 1879048192;
				break;
			}
		}
		if (checkPosition === end) {
			position = checkPosition;
			return entry.string;
		}
		end -= 3;
		checkPosition = position;
	}
	entry = [];
	keyCache[key] = entry;
	entry.bytes = length;
	while (checkPosition < end) {
		chunk = dataView.getUint32(checkPosition);
		entry.push(chunk);
		checkPosition += 4;
	}
	end += 3;
	while (checkPosition < end) {
		chunk = src[checkPosition++];
		entry.push(chunk);
	}
	let string = length < 16 ? shortStringInJS(length) : longStringInJS(length);
	if (string != null) return (entry.string = string);
	return (entry.string = readFixedString(length));
});
/** @line 1030 */
(function Yt() {
	let t = g[f++];
	if (t >= 160 && t < 192) {
		if (((t = t - 160), se >= f)) return de.slice(f - W, (f += t) - W);
		if (!(se == 0 && A < 180)) return Se(t);
	} else return (f--, ct(D()));
	if (t > A - f) throw ie(f + t);
	let e = ((t << 5) ^ (t > 1 ? I.getUint16(f) : t > 0 ? g[f] : 0)) & 4095,
		n = Dt[e],
		r = f,
		s = f + t - 3,
		i,
		u = 0;
	if (n && n.bytes == t) {
		for (; r < s;) {
			if (((i = I.getUint32(r)), i != n[u++])) {
				r = 1879048192;
				break;
			}
			r += 4;
		}
		for (s += 3; r < s;)
			if (((i = g[r++]), i != n[u++])) {
				r = 1879048192;
				break;
			}
		if (r === s) return ((f = r), n.string);
		((s -= 3), (r = f));
	}
	for (n = [], Dt[e] = n, n.bytes = t; r < s;) ((i = I.getUint32(r)), n.push(i), (r += 4));
	for (s += 3; r < s;) ((i = g[r++]), n.push(i));
	let d = t < 16 ? ut(t) : Kt(t);
	return d != null ? (n.string = d) : (n.string = Se(t));
});
/** @line 1030 */
(function es() {
	let e,
		n = t[S++];
	if (!(n >= 160) || !(n < 192)) return (S--, eo(R()));
	if (((n -= 160), _ >= S)) return i.slice(S - I, (S += n) - I);
	if (!(0 == _ && r < 180)) return J(n);
	if (n > r - S) throw H(S + n);
	let s = ((n << 5) ^ (n > 1 ? a.getUint16(S) : n > 0 ? t[S] : 0)) & 4095,
		o = ei[s],
		u = S,
		l = S + n - 3,
		f = 0;
	if (o && o.bytes == n) {
		for (; u < l;) {
			if ((e = a.getUint32(u)) != o[f++]) {
				u = 0x70000000;
				break;
			}
			u += 4;
		}
		for (l += 3; u < l;)
			if ((e = t[u++]) != o[f++]) {
				u = 0x70000000;
				break;
			}
		if (u === l) return ((S = u), o.string);
		((l -= 3), (u = S));
	}
	for (o = [], ei[s] = o, o.bytes = n; u < l;) ((e = a.getUint32(u)), o.push(e), (u += 4));
	for (l += 3; u < l;) ((e = t[u++]), o.push(e));
	let c = n < 16 ? ee(n) : X(n);
	return null != c ? (o.string = c) : (o.string = J(n));
});
/** @line 1094 */
(function asSafeString(property) {
	if (typeof property === "string") return property;
	if (typeof property === "number" || typeof property === "boolean" || typeof property === "bigint")
		return property.toString();
	if (property == null) return property + "";
	if (
		currentUnpackr.allowArraysInMapKeys &&
		Array.isArray(property) &&
		property.flat().every((item) => ["string", "number", "boolean", "bigint"].includes(typeof item))
	) {
		return property.flat().toString();
	}
	throw new Error(
		`Invalid property type for record: ${typeof property}. A MessagePack map with non-string keys can be decoded as a Map with mapsAsObjects: false`,
	);
});
/** @line 1094 */
(function ct(t) {
	if (typeof t == "string") return t;
	if (typeof t == "number" || typeof t == "boolean" || typeof t == "bigint") return t.toString();
	if (t == null) return t + "";
	if (
		T.allowArraysInMapKeys &&
		Array.isArray(t) &&
		t.flat().every((e) => ["string", "number", "boolean", "bigint"].includes(typeof e))
	)
		return t.flat().toString();
	throw new Error(
		`Invalid property type for record: ${typeof t}. A MessagePack map with non-string keys can be decoded as a Map with mapsAsObjects: false`,
	);
});
/** @line 1094 */
(function eo(e) {
	if ("string" == typeof e) return e;
	if ("number" == typeof e || "boolean" == typeof e || "bigint" == typeof e) return e.toString();
	if (null == e) return e + "";
	if (
		E.allowArraysInMapKeys &&
		Array.isArray(e) &&
		e.flat().every((e) => ["string", "number", "boolean", "bigint"].includes(typeof e))
	)
		return e.flat().toString();
	throw Error(
		`Invalid property type for record: ${typeof e}. A MessagePack map with non-string keys can be decoded as a Map with mapsAsObjects: false`,
	);
});
/** @line 1105 */
(id, highByte) => {
	let structure = read().map(asSafeString);
	let firstByte = id;
	if (highByte !== void 0) {
		id = id < 32 ? -((highByte << 5) + id) : (highByte << 5) + id;
		structure.highByte = highByte;
	}
	let existingStructure = currentStructures[id];
	if (sequentialMode || (existingStructure && existingStructure.isShared)) {
		let restore = currentStructures.restoreStructures || (currentStructures.restoreStructures = []);
		if (!(id in restore)) restore[id] = existingStructure;
	}
	currentStructures[id] = structure;
	structure.read = createStructureReader(structure, firstByte);
	return (structure.read0 || structure.read)();
};
/** @line 1105 */
(t, e) => {
	let n = D().map(ct),
		r = t;
	e !== void 0 && ((t = t < 32 ? -((e << 5) + t) : (e << 5) + t), (n.highByte = e));
	let s = _[t];
	if (ge || (s && s.isShared)) {
		let i = _.restoreStructures || (_.restoreStructures = []);
		t in i || (i[t] = s);
	}
	return ((_[t] = n), (n.read = at(n, r)), (n.read0 || n.read)());
};
/** @line 1105 */
(e, t) => {
	let r = R().map(eo),
		i = e;
	void 0 !== t && ((e = e < 32 ? -((t << 5) + e) : (t << 5) + e), (r.highByte = t));
	let s = n[e];
	if (M || (s && s.isShared)) {
		let t = n.restoreStructures || (n.restoreStructures = []);
		e in t || (t[e] = s);
	}
	return ((n[e] = r), (r.read = D(r, i)), (r.read0 || r.read)());
};
/** @line 1134 */
(data) => {
	let headLength = data.byteLength % 8 || 8;
	let head = BigInt(data[0] & 128 ? data[0] - 256 : data[0]);
	for (let i = 1; i < headLength; i++) {
		head <<= BigInt(8);
		head += BigInt(data[i]);
	}
	if (data.byteLength !== headLength) {
		let view = new DataView(data.buffer, data.byteOffset, data.byteLength);
		let decode2 = (start, end) => {
			let length = end - start;
			if (length <= 40) {
				let out = view.getBigUint64(start);
				for (let i = start + 8; i < end; i += 8) {
					out <<= BigInt(64);
					out |= view.getBigUint64(i);
				}
				return out;
			}
			let middle = start + ((length >> 4) << 3);
			let left = decode2(start, middle);
			let right = decode2(middle, end);
			return (left << BigInt((end - middle) * 8)) | right;
		};
		head =
			(head << BigInt((view.byteLength - headLength) * 8)) | decode2(headLength, view.byteLength);
	}
	return head;
};
/** @line 1134 */
(t) => {
	let e = t.byteLength % 8 || 8,
		n = BigInt(t[0] & 128 ? t[0] - 256 : t[0]);
	for (let r = 1; r < e; r++) ((n <<= BigInt(8)), (n += BigInt(t[r])));
	if (t.byteLength !== e) {
		let r = new DataView(t.buffer, t.byteOffset, t.byteLength),
			s = (i, u) => {
				let d = u - i;
				if (d <= 40) {
					let k = r.getBigUint64(i);
					for (let B = i + 8; B < u; B += 8) ((k <<= BigInt(64)), (k |= r.getBigUint64(B)));
					return k;
				}
				let y = i + ((d >> 4) << 3),
					U = s(i, y),
					M = s(y, u);
				return (U << BigInt((u - y) * 8)) | M;
			};
		n = (n << BigInt((r.byteLength - e) * 8)) | s(e, r.byteLength);
	}
	return n;
};
/** @line 1134 */
(e) => {
	let t = e.byteLength % 8 || 8,
		r = BigInt(128 & e[0] ? e[0] - 256 : e[0]);
	for (let n = 1; n < t; n++) ((r <<= BigInt(8)), (r += BigInt(e[n])));
	if (e.byteLength !== t) {
		let n = new DataView(e.buffer, e.byteOffset, e.byteLength),
			i = (e, t) => {
				let r = t - e;
				if (r <= 40) {
					let r = n.getBigUint64(e);
					for (let i = e + 8; i < t; i += 8) ((r <<= BigInt(64)), (r |= n.getBigUint64(i)));
					return r;
				}
				let s = e + ((r >> 4) << 3),
					o = i(e, s),
					a = i(s, t);
				return (o << BigInt((t - s) * 8)) | a;
			};
		r = (r << BigInt((n.byteLength - t) * 8)) | i(t, n.byteLength);
	}
	return r;
};
/** @line 1143 */
(start, end) => {
	let length = end - start;
	if (length <= 40) {
		let out = view.getBigUint64(start);
		for (let i = start + 8; i < end; i += 8) {
			out <<= BigInt(64);
			out |= view.getBigUint64(i);
		}
		return out;
	}
	let middle = start + ((length >> 4) << 3);
	let left = decode2(start, middle);
	let right = decode2(middle, end);
	return (left << BigInt((end - middle) * 8)) | right;
};
/** @line 1143 */
(i, u) => {
	let d = u - i;
	if (d <= 40) {
		let k = r.getBigUint64(i);
		for (let B = i + 8; B < u; B += 8) ((k <<= BigInt(64)), (k |= r.getBigUint64(B)));
		return k;
	}
	let y = i + ((d >> 4) << 3),
		U = s(i, y),
		M = s(y, u);
	return (U << BigInt((u - y) * 8)) | M;
};
/** @line 1167 */
() => {
	let data = read();
	if (data[0] === "AggregateError" && errors.AggregateError) {
		return new errors.AggregateError(data[3] || [], data[1], { cause: data[2] });
	}
	if (!errors[data[0]]) {
		let error = Error(data[1], { cause: data[2] });
		error.name = data[0];
		return error;
	}
	return errors[data[0]](data[1], { cause: data[2] });
};
/** @line 1167 */
() => {
	let t = D();
	if (t[0] === "AggregateError" && Fe.AggregateError)
		return new Fe.AggregateError(t[3] || [], t[1], { cause: t[2] });
	if (!Fe[t[0]]) {
		let e = Error(t[1], { cause: t[2] });
		return ((e.name = t[0]), e);
	}
	return Fe[t[0]](t[1], { cause: t[2] });
};
/** @line 1167 */
() => {
	let e = R();
	if ("AggregateError" === e[0] && eu.AggregateError)
		return new eu.AggregateError(e[3] || [], e[1], { cause: e[2] });
	if (!eu[e[0]]) {
		let t = Error(e[1], { cause: e[2] });
		return ((t.name = e[0]), t);
	}
	return eu[e[0]](e[1], { cause: e[2] });
};
/** @line 1184 */
(data) => {
	if (currentUnpackr.structuredClone === false)
		throw new Error("Structured clone extension is disabled");
	let id = dataView.getUint32(position - 4);
	if (!referenceMap) referenceMap = /* @__PURE__ */ new Map();
	let token = src[position];
	let target2;
	if ((token >= 144 && token < 160) || token == 220 || token == 221) target2 = [];
	else if ((token >= 128 && token < 144) || token == 222 || token == 223)
		target2 = /* @__PURE__ */ new Map();
	else if (
		((token >= 199 && token <= 201) || (token >= 212 && token <= 216)) &&
		src[position + 1] === 115
	)
		target2 = /* @__PURE__ */ new Set();
	else target2 = {};
	let refEntry = { target: target2 };
	referenceMap.set(id, refEntry);
	let targetProperties = read();
	if (!refEntry.used) {
		return (refEntry.target = targetProperties);
	} else {
		Object.assign(target2, targetProperties);
	}
	if (target2 instanceof Map) for (let [k, v] of targetProperties.entries()) target2.set(k, v);
	if (target2 instanceof Set) for (let i of Array.from(targetProperties)) target2.add(i);
	return target2;
};
/** @line 1184 */
(t) => {
	if (T.structuredClone === !1) throw new Error("Structured clone extension is disabled");
	let e = I.getUint32(f - 4);
	ue || (ue = new Map());
	let n = g[f],
		r;
	(n >= 144 && n < 160) || n == 220 || n == 221
		? (r = [])
		: (n >= 128 && n < 144) || n == 222 || n == 223
			? (r = new Map())
			: ((n >= 199 && n <= 201) || (n >= 212 && n <= 216)) && g[f + 1] === 115
				? (r = new Set())
				: (r = {});
	let s = { target: r };
	ue.set(e, s);
	let i = D();
	if (s.used) Object.assign(r, i);
	else return (s.target = i);
	if (r instanceof Map) for (let [u, d] of i.entries()) r.set(u, d);
	if (r instanceof Set) for (let u of Array.from(i)) r.add(u);
	return r;
};
/** @line 1184 */
(e) => {
	let r;
	if (!1 === E.structuredClone) throw Error("Structured clone extension is disabled");
	let n = a.getUint32(S - 4);
	o || (o = new Map());
	let i = t[S],
		s = {
			target: (r =
				(i >= 144 && i < 160) || 220 == i || 221 == i
					? []
					: (i >= 128 && i < 144) || 222 == i || 223 == i
						? new Map()
						: ((i >= 199 && i <= 201) || (i >= 212 && i <= 216)) && 115 === t[S + 1]
							? new Set()
							: {}),
		};
	o.set(n, s);
	let u = R();
	if (!s.used) return (s.target = u);
	if ((Object.assign(r, u), r instanceof Map)) for (let [e, t] of u.entries()) r.set(e, t);
	if (r instanceof Set) for (let e of Array.from(u)) r.add(e);
	return r;
};
/** @line 1221 */
(data) => {
	if (currentUnpackr.structuredClone === false)
		throw new Error("Structured clone extension is disabled");
	let id = dataView.getUint32(position - 4);
	let refEntry = referenceMap.get(id);
	refEntry.used = true;
	return refEntry.target;
};
/** @line 1221 */
(t) => {
	if (T.structuredClone === !1) throw new Error("Structured clone extension is disabled");
	let e = I.getUint32(f - 4),
		n = ue.get(e);
	return ((n.used = !0), n.target);
};
/** @line 1221 */
(e) => {
	if (!1 === E.structuredClone) throw Error("Structured clone extension is disabled");
	let t = a.getUint32(S - 4),
		r = o.get(t);
	return ((r.used = !0), r.target);
};
/** @line 1235 */
(data) => {
	let typeCode = data[0];
	let buffer = Uint8Array.prototype.slice.call(data, 1).buffer;
	let typedArrayName = typedArrays[typeCode];
	if (!typedArrayName) {
		if (typeCode === 16) return buffer;
		if (typeCode === 17) return new DataView(buffer);
		throw new Error("Could not find typed array for code " + typeCode);
	}
	return new glbl[typedArrayName](buffer);
};
/** @line 1235 */
(t) => {
	let e = t[0],
		n = Uint8Array.prototype.slice.call(t, 1).buffer,
		r = xt[e];
	if (!r) {
		if (e === 16) return n;
		if (e === 17) return new DataView(n);
		throw new Error("Could not find typed array for code " + e);
	}
	return new Er[r](n);
};
/** @line 1235 */
(e) => {
	let t = e[0],
		r = Uint8Array.prototype.slice.call(e, 1).buffer,
		n = el[t];
	if (!n) {
		if (16 === t) return r;
		if (17 === t) return new DataView(r);
		throw Error("Could not find typed array for code " + t);
	}
	return new ef[n](r);
};
/** @line 1253 */
(data) => {
	let dataSize = (data[0] << 24) + (data[1] << 16) + (data[2] << 8) + data[3];
	let dataPosition = position;
	position += dataSize - data.length;
	bundledStrings = TEMP_BUNDLE;
	bundledStrings = [readOnlyJSString(), readOnlyJSString()];
	bundledStrings.position0 = 0;
	bundledStrings.position1 = 0;
	bundledStrings.postBundlePosition = position;
	position = dataPosition;
	return read();
};
/** @line 1253 */
(t) => {
	let e = (t[0] << 24) + (t[1] << 16) + (t[2] << 8) + t[3],
		n = f;
	return (
		(f += e - t.length),
		(V = kr),
		(V = [Nt(), Nt()]),
		(V.position0 = 0),
		(V.position1 = 0),
		(V.postBundlePosition = f),
		(f = n),
		D()
	);
};
/** @line 1253 */
(e) => {
	let t = (e[0] << 24) + (e[1] << 16) + (e[2] << 8) + e[3],
		r = S;
	return (
		(S += t - e.length),
		(s = ec),
		((s = [et(), et()]).position0 = 0),
		(s.position1 = 0),
		(s.postBundlePosition = S),
		(S = r),
		R()
	);
};
/** @line 1266 */
(data) => {
	if (data.length == 4)
		return new Date((data[0] * 16777216 + (data[1] << 16) + (data[2] << 8) + data[3]) * 1e3);
	else if (data.length == 8)
		return new Date(
			((data[0] << 22) + (data[1] << 14) + (data[2] << 6) + (data[3] >> 2)) / 1e6 +
				((data[3] & 3) * 4294967296 +
					data[4] * 16777216 +
					(data[5] << 16) +
					(data[6] << 8) +
					data[7]) *
					1e3,
		);
	else if (data.length == 12)
		return new Date(
			((data[0] << 24) + (data[1] << 16) + (data[2] << 8) + data[3]) / 1e6 +
				((data[4] & 128 ? -281474976710656 : 0) +
					data[6] * 1099511627776 +
					data[7] * 4294967296 +
					data[8] * 16777216 +
					(data[9] << 16) +
					(data[10] << 8) +
					data[11]) *
					1e3,
		);
	else return /* @__PURE__ */ new Date("invalid");
};
/** @line 1266 */
(t) =>
	t.length == 4
		? new Date((t[0] * 16777216 + (t[1] << 16) + (t[2] << 8) + t[3]) * 1e3)
		: t.length == 8
			? new Date(
					((t[0] << 22) + (t[1] << 14) + (t[2] << 6) + (t[3] >> 2)) / 1e6 +
						((t[3] & 3) * 4294967296 + t[4] * 16777216 + (t[5] << 16) + (t[6] << 8) + t[7]) * 1e3,
				)
			: t.length == 12
				? new Date(
						((t[0] << 24) + (t[1] << 16) + (t[2] << 8) + t[3]) / 1e6 +
							((t[4] & 128 ? -281474976710656 : 0) +
								t[6] * 1099511627776 +
								t[7] * 4294967296 +
								t[8] * 16777216 +
								(t[9] << 16) +
								(t[10] << 8) +
								t[11]) *
								1e3,
					)
				: new Date("invalid");
/** @line 1266 */
(e) =>
	4 == e.length
		? new Date((0x1000000 * e[0] + (e[1] << 16) + (e[2] << 8) + e[3]) * 1e3)
		: 8 == e.length
			? new Date(
					((e[0] << 22) + (e[1] << 14) + (e[2] << 6) + (e[3] >> 2)) / 1e6 +
						((3 & e[3]) * 0x100000000 + 0x1000000 * e[4] + (e[5] << 16) + (e[6] << 8) + e[7]) * 1e3,
				)
			: 12 == e.length
				? new Date(
						((e[0] << 24) + (e[1] << 16) + (e[2] << 8) + e[3]) / 1e6 +
							((128 & e[4] ? -0x1000000000000 : 0) +
								0x10000000000 * e[6] +
								0x100000000 * e[7] +
								0x1000000 * e[8] +
								(e[9] << 16) +
								(e[10] << 8) +
								e[11]) *
								1e3,
					)
				: new Date("invalid");
/** @line 1284 */
(function saveState(callback) {
	if (currentUnpackr && currentUnpackr._onSaveState) currentUnpackr._onSaveState();
	let savedSrcEnd = srcEnd;
	let savedPosition = position;
	let savedStringPosition = stringPosition;
	let savedSrcStringStart = srcStringStart;
	let savedSrcStringEnd = srcStringEnd;
	let savedSrcString = srcString;
	let savedStrings = strings;
	let savedReferenceMap = referenceMap;
	let savedBundledStrings = bundledStrings;
	let savedArrayAllocationBudget = arrayAllocationBudget;
	let savedSrc = new Uint8Array(src.slice(0, srcEnd));
	let savedStructures = currentStructures;
	let savedStructuresContents = currentStructures.slice(0, currentStructures.length);
	let savedPackr = currentUnpackr;
	let savedSequentialMode = sequentialMode;
	let savedFragmentEnd = fragmentEnd;
	fragmentEnd = 0;
	try {
		return callback();
	} catch (error) {
		if (error && typeof error == "object") nestedUnpackErrors.add(error);
		throw error;
	} finally {
		srcEnd = savedSrcEnd;
		position = savedPosition;
		stringPosition = savedStringPosition;
		srcStringStart = savedSrcStringStart;
		srcStringEnd = savedSrcStringEnd;
		srcString = savedSrcString;
		strings = savedStrings;
		referenceMap = savedReferenceMap;
		bundledStrings = savedBundledStrings;
		arrayAllocationBudget = savedArrayAllocationBudget;
		src = savedSrc;
		sequentialMode = savedSequentialMode;
		fragmentEnd = savedFragmentEnd;
		currentStructures = savedStructures;
		currentStructures.splice(0, currentStructures.length, ...savedStructuresContents);
		currentUnpackr = savedPackr;
		dataView = new DataView(src.buffer, src.byteOffset, src.byteLength);
	}
});
/** @line 1284 */
(function lt(t) {
	T && T._onSaveState && T._onSaveState();
	let e = A,
		n = f,
		r = ft,
		s = W,
		i = se,
		u = de,
		d = st,
		y = ue,
		U = V,
		M = Ve,
		k = new Uint8Array(g.slice(0, A)),
		B = _,
		F = _.slice(0, _.length),
		X = T,
		xe = ge,
		v = he;
	he = 0;
	try {
		return t();
	} catch (ee) {
		throw (ee && typeof ee == "object" && Ae.add(ee), ee);
	} finally {
		((A = e),
			(f = n),
			(ft = r),
			(W = s),
			(se = i),
			(de = u),
			(st = d),
			(ue = y),
			(V = U),
			(Ve = M),
			(g = k),
			(ge = xe),
			(he = v),
			(_ = B),
			_.splice(0, _.length, ...F),
			(T = X),
			(I = new DataView(g.buffer, g.byteOffset, g.byteLength)));
	}
});
/** @line 1284 */
(function eh(e) {
	E && E._onSaveState && E._onSaveState();
	let l = r,
		f = S,
		c = B,
		h = I,
		g = _,
		p = i,
		d = x,
		y = o,
		m = s,
		b = u,
		w = new Uint8Array(t.slice(0, r)),
		k = n,
		A = n.slice(0, n.length),
		v = E,
		O = M,
		L = U;
	U = 0;
	try {
		return e();
	} catch (e) {
		throw (e && "object" == typeof e && N.add(e), e);
	} finally {
		((r = l),
			(S = f),
			(B = c),
			(I = h),
			(_ = g),
			(i = p),
			(x = d),
			(o = y),
			(s = m),
			(u = b),
			(t = w),
			(M = O),
			(U = L),
			(n = k).splice(0, n.length, ...A),
			(E = v),
			(a = new DataView(t.buffer, t.byteOffset, t.byteLength)));
	}
});
/** @line 1347 */
(function guardRead(type, handler, receiver) {
	return function (data, readAt) {
		let start = position;
		if (start > fragmentEnd) return handler.apply(receiver || this, arguments);
		let args = arguments;
		if (typeof readAt === "function") {
			args = [
				data,
				(readPosition) => {
					position = readPosition;
					try {
						let value2 = read();
						if (position > start) throw unframedExtensionError(type);
						return value2;
					} finally {
						position = start;
					}
				},
			];
		}
		let value;
		try {
			value = handler.apply(receiver || this, args);
		} catch (error) {
			if (error && error.incomplete && !nestedUnpackErrors.has(error))
				throw unframedExtensionError(type);
			throw error;
		}
		if (position !== start) throw unframedExtensionError(type);
		return value;
	};
});
/** @line 1347 */
(function jt(t, e, n) {
	return function (r, s) {
		let i = f;
		if (i > he) return e.apply(n || this, arguments);
		let u = arguments;
		typeof s == "function" &&
			(u = [
				r,
				(y) => {
					f = y;
					try {
						let U = D();
						if (f > i) throw nt(t);
						return U;
					} finally {
						f = i;
					}
				},
			]);
		let d;
		try {
			d = e.apply(n || this, u);
		} catch (y) {
			throw y && y.incomplete && !Ae.has(y) ? nt(t) : y;
		}
		if (f !== i) throw nt(t);
		return d;
	};
});
/** @line 1347 */
(function em(e, t, r) {
	return function (n, i) {
		let s,
			o = S;
		if (o > U) return t.apply(r || this, arguments);
		let a = arguments;
		"function" == typeof i &&
			(a = [
				n,
				(t) => {
					S = t;
					try {
						let t = R();
						if (S > o) throw ey(e);
						return t;
					} finally {
						S = o;
					}
				},
			]);
		try {
			s = t.apply(r || this, a);
		} catch (t) {
			if (t && t.incomplete && !N.has(t)) throw ey(e);
			throw t;
		}
		if (S !== o) throw ey(e);
		return s;
	};
});
/** @line 1348 */
(function (data, readAt) {
	let start = position;
	if (start > fragmentEnd) return handler.apply(receiver || this, arguments);
	let args = arguments;
	if (typeof readAt === "function") {
		args = [
			data,
			(readPosition) => {
				position = readPosition;
				try {
					let value2 = read();
					if (position > start) throw unframedExtensionError(type);
					return value2;
				} finally {
					position = start;
				}
			},
		];
	}
	let value;
	try {
		value = handler.apply(receiver || this, args);
	} catch (error) {
		if (error && error.incomplete && !nestedUnpackErrors.has(error))
			throw unframedExtensionError(type);
		throw error;
	}
	if (position !== start) throw unframedExtensionError(type);
	return value;
});
/** @line 1348 */
(function (r, s) {
	let i = f;
	if (i > he) return e.apply(n || this, arguments);
	let u = arguments;
	typeof s == "function" &&
		(u = [
			r,
			(y) => {
				f = y;
				try {
					let U = D();
					if (f > i) throw nt(t);
					return U;
				} finally {
					f = i;
				}
			},
		]);
	let d;
	try {
		d = e.apply(n || this, u);
	} catch (y) {
		throw y && y.incomplete && !Ae.has(y) ? nt(t) : y;
	}
	if (f !== i) throw nt(t);
	return d;
});
/** @line 1348 */
(function (n, i) {
	let s,
		o = S;
	if (o > U) return t.apply(r || this, arguments);
	let a = arguments;
	"function" == typeof i &&
		(a = [
			n,
			(t) => {
				S = t;
				try {
					let t = R();
					if (S > o) throw ey(e);
					return t;
				} finally {
					S = o;
				}
			},
		]);
	try {
		s = t.apply(r || this, a);
	} catch (t) {
		if (t && t.incomplete && !N.has(t)) throw ey(e);
		throw t;
	}
	if (S !== o) throw ey(e);
	return s;
});
/** @line 1355 */
(readPosition) => {
	position = readPosition;
	try {
		let value2 = read();
		if (position > start) throw unframedExtensionError(type);
		return value2;
	} finally {
		position = start;
	}
};
/** @line 1380 */
(function guardExtension(type, extension) {
	let guard =
		typeof extension === "function" ? guardRead(type, extension) : Object.create(extension);
	if (typeof extension.read === "function")
		Object.defineProperty(guard, "read", { value: guardRead(type, extension.read, extension) });
	if (extension.noBuffer) Object.defineProperty(guard, "noBuffer", { value: true });
	return guard;
});
/** @line 1380 */
(function Br(t, e) {
	let n = typeof e == "function" ? jt(t, e) : Object.create(e);
	return (
		typeof e.read == "function" && Object.defineProperty(n, "read", { value: jt(t, e.read, e) }),
		e.noBuffer && Object.defineProperty(n, "noBuffer", { value: !0 }),
		n
	);
});
/** @line 1391 */
(function boundStrings(readString) {
	return function (length) {
		if (position > fragmentEnd) return readString(length);
		let savedSrcEnd = srcEnd;
		srcEnd = fragmentEnd;
		try {
			return readString(length);
		} finally {
			srcEnd = savedSrcEnd;
		}
	};
});
/** @line 1392 */
(function (length) {
	if (position > fragmentEnd) return readString(length);
	let savedSrcEnd = srcEnd;
	srcEnd = fragmentEnd;
	try {
		return readString(length);
	} finally {
		srcEnd = savedSrcEnd;
	}
});
/** @line 1408 */
({
	method(type, fixext1) {
		let extension = currentExtensions[type];
		if (!extension) return -1;
		if (extension === builtinExtensions[type])
			return type === 98 ? 2 : type === 101 || type === 105 || type === 115 || type === 120 ? 1 : 0;
		return fixext1 && extension.read ? 1 : 0;
	},
});
/** @line 1408 */
({
	method(t, e) {
		let n = N[t];
		return n
			? n === vt[t]
				? t === 98
					? 2
					: t === 101 || t === 105 || t === 115 || t === 120
						? 1
						: 0
				: e && n.read
					? 1
					: 0
			: -1;
	},
});
/** @line 1408 */
({
	method(e, t) {
		let r = A[e];
		return r
			? r === ep[e]
				? 98 === e
					? 2
					: +(101 === e || 105 === e || 115 === e || 120 === e)
				: t && r.read
					? 1
					: 0
			: -1;
	},
});
/** @line 1420 */
({
	method(unpackr, bytes) {
		let isolated = Object.create(unpackr);
		if (unpackr.getStructures) {
			isolated.getStructures = () => {
				throw new Error("Structures not loaded");
			};
		}
		if (unpackr.structures) {
			let structures = (isolated.structures = Object.assign([], unpackr.structures));
			structures.restoreStructures = null;
			structures.sharedLength = structures.length;
		}
		return isolated.unpack(bytes).map(asSafeString).length;
	},
});
/** @line 1420 */
({
	method(t, e) {
		let n = Object.create(t);
		if (
			(t.getStructures &&
				(n.getStructures = () => {
					throw new Error("Structures not loaded");
				}),
			t.structures)
		) {
			let r = (n.structures = Object.assign([], t.structures));
			((r.restoreStructures = null), (r.sharedLength = r.length));
		}
		return n.unpack(e).map(ct).length;
	},
});
/** @line 1420 */
({
	method(e, t) {
		let r = Object.create(e);
		if (
			(e.getStructures &&
				(r.getStructures = () => {
					throw Error("Structures not loaded");
				}),
			e.structures)
		) {
			let t = (r.structures = Object.assign([], e.structures));
			((t.restoreStructures = null), (t.sharedLength = t.length));
		}
		return r.unpack(t).map(eo).length;
	},
});
/** @line 1433 */
({
	method(unpackr, source, end, extensionTypes) {
		let guarded = [];
		let readers = isNativeAccelerationEnabled && [
			readFixedString,
			readString8,
			readString16,
			readString32,
		];
		try {
			for (let type of extensionTypes) {
				let extension = currentExtensions[type];
				let cached = extensionGuards[type];
				if (
					!cached ||
					cached.extension !== extension ||
					cached.read !== extension.read ||
					cached.noBuffer !== extension.noBuffer
				) {
					cached = extensionGuards[type] = {
						extension,
						read: extension.read,
						noBuffer: extension.noBuffer,
						guard: guardExtension(type, extension),
					};
				}
				guarded.push(type, extension, cached.guard);
				currentExtensions[type] = cached.guard;
			}
			if (readers) {
				readFixedString = boundStrings(readers[0]);
				readString8 = boundStrings(readers[1]);
				readString16 = boundStrings(readers[2]);
				readString32 = boundStrings(readers[3]);
			}
			fragmentEnd = end;
			return unpackr.unpackMultiple(source);
		} finally {
			fragmentEnd = 0;
			if (readers) [readFixedString, readString8, readString16, readString32] = readers;
			for (let i = 0; i < guarded.length; i += 3) {
				if (currentExtensions[guarded[i]] === guarded[i + 2])
					currentExtensions[guarded[i]] = guarded[i + 1];
			}
		}
	},
});
/** @line 1433 */
({
	method(t, e, n, r) {
		let s = [],
			i = ot && [Se, Ce, je, ze];
		try {
			for (let u of r) {
				let d = N[u],
					y = Ct[u];
				((!y || y.extension !== d || y.read !== d.read || y.noBuffer !== d.noBuffer) &&
					(y = Ct[u] = { extension: d, read: d.read, noBuffer: d.noBuffer, guard: Br(u, d) }),
					s.push(u, d, y.guard),
					(N[u] = y.guard));
			}
			return (
				i && ((Se = ve(i[0])), (Ce = ve(i[1])), (je = ve(i[2])), (ze = ve(i[3]))),
				(he = n),
				t.unpackMultiple(e)
			);
		} finally {
			((he = 0), i && ([Se, Ce, je, ze] = i));
			for (let u = 0; u < s.length; u += 3) N[s[u]] === s[u + 2] && (N[s[u]] = s[u + 1]);
		}
	},
});
/** @line 1491 */
(function roundFloat32(float32Number) {
	f32Array[0] = float32Number;
	let multiplier = mult10[((u8Array[3] & 127) << 1) | (u8Array[2] >> 7)];
	return ((multiplier * float32Number + (float32Number > 0 ? 0.5 : -0.5)) >> 0) / multiplier;
});
/** @line 1491 */
(function ev(e) {
	eA[0] = e;
	let t = eS[((127 & eU[3]) << 1) | (eU[2] >> 7)];
	return ((t * e + (e > 0 ? 0.5 : -0.5)) | 0) / t;
});
