// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package jszip
 * @version 3.10.2
 * @source https://unpkg.com/jszip@3.10.2/dist/jszip.min.js
 * @license (MIT OR GPL-3.0-or-later)
 */
/** @line 13 */
(function (e2, t2) {
	if (this._data instanceof o && this._data.compression.magic === e2.magic)
		return this._data.getCompressedWorker();
	var r2 = this._decompressWorker();
	return (
		this._dataBinary || (r2 = r2.pipe(new a.Utf8EncodeWorker())), o.createWorkerFrom(r2, e2, t2)
	);
});
/** @line 13 */
(function (e2) {
	this.accumulate = false;
	var t2 = this.streamFiles && !e2.file.dir,
		r2 = n(e2, t2, true, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
	if ((this.dirRecords.push(r2.dirRecord), t2))
		this.push({
			data: (function (e3) {
				return (
					R.DATA_DESCRIPTOR + A(e3.crc32, 4) + A(e3.compressedSize, 4) + A(e3.uncompressedSize, 4)
				);
			})(e2),
			meta: { percent: 100 },
		});
	else
		for (this.push({ data: r2.fileRecord, meta: { percent: 0 } }); this.contentBuffer.length;)
			this.push(this.contentBuffer.shift());
	this.currentFile = null;
});
/** @line 13 */
(function (i) {
	this.accumulate = !1;
	var c = this.streamFiles && !i.file.dir,
		e = o(i, c, !0, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
	if ((this.dirRecords.push(e.dirRecord), c))
		this.push({
			data: (function (h) {
				return (
					m.DATA_DESCRIPTOR + l(h.crc32, 4) + l(h.compressedSize, 4) + l(h.uncompressedSize, 4)
				);
			})(i),
			meta: { percent: 100 },
		});
	else
		for (this.push({ data: e.fileRecord, meta: { percent: 0 } }); this.contentBuffer.length;)
			this.push(this.contentBuffer.shift());
	this.currentFile = null;
});
/** @line 13 */
(function (t) {
	this.accumulate = !1;
	var e = this.streamFiles && !t.file.dir,
		r = n(t, e, !0, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
	if ((this.dirRecords.push(r.dirRecord), e))
		this.push({
			data: u.DATA_DESCRIPTOR + i(t.crc32, 4) + i(t.compressedSize, 4) + i(t.uncompressedSize, 4),
			meta: { percent: 100 },
		});
	else
		for (this.push({ data: r.fileRecord, meta: { percent: 0 } }); this.contentBuffer.length;)
			this.push(this.contentBuffer.shift());
	this.currentFile = null;
});
/** @line 13 */
(function (e2, t2, r2) {
	return e2
		.pipe(new s())
		.pipe(new a("uncompressedSize"))
		.pipe(t2.compressWorker(r2))
		.pipe(new a("compressedSize"))
		.withStreamInfo("compression", t2);
});
/** @line 13 */
(function (e2, t2, r2) {
	if (1 !== arguments.length) return ((e2 = this.root + e2), s.call(this, e2, t2, r2), this);
	if (h(e2)) {
		var n2 = e2;
		return this.filter(function (e3, t3) {
			return !t3.dir && n2.test(e3);
		});
	}
	var i2 = this.files[this.root + e2];
	return i2 && !i2.dir ? i2 : null;
});
/** @line 13 */
(function (x, F, O) {
	if (arguments.length !== 1) return ((x = this.root + x), l.call(this, x, F, O), this);
	if (v(x)) {
		var L = x;
		return this.filter(function (M, V) {
			return !V.dir && L.test(M);
		});
	}
	var I = this.files[this.root + x];
	return I && !I.dir ? I : null;
});
/** @line 13 */
(function (t, e, r) {
	if (1 != arguments.length) return ((t = this.root + t), i.call(this, t, e, r), this);
	if (g(t)) {
		var n = t;
		return this.filter(function (t, e) {
			return !e.dir && n.test(t);
		});
	}
	var s = this.files[this.root + t];
	return s && !s.dir ? s : null;
});
/** @line 13 */
(function () {
	var e2 = this.extraFields[25461];
	if (e2) {
		var t2 = n(e2.value);
		return 1 !== t2.readInt(1)
			? null
			: a(this.fileComment) !== t2.readInt(4)
				? null
				: o.utf8decode(t2.readData(e2.length - 5));
	}
	return null;
});
/** @line 13 */
(function () {
	var i = this.extraFields[25461];
	if (i) {
		var c = l(i.value);
		return c.readInt(1) !== 1 || u(this.fileComment) !== c.readInt(4)
			? null
			: g.utf8decode(c.readData(i.length - 5));
	}
	return null;
});
/** @line 13 */
(function () {
	var t = this.extraFields[25461];
	if (t) {
		var e = i(t.value);
		return 1 !== e.readInt(1) || a(this.fileComment) !== e.readInt(4)
			? null
			: o.utf8decode(e.readData(t.length - 5));
	}
	return null;
});
/** @line 13 */
(function () {
	var e2 = this.extraFields[28789];
	if (e2) {
		var t2 = n(e2.value);
		return 1 !== t2.readInt(1)
			? null
			: a(this.fileName) !== t2.readInt(4)
				? null
				: o.utf8decode(t2.readData(e2.length - 5));
	}
	return null;
});
/** @line 13 */
(function () {
	var i = this.extraFields[28789];
	if (i) {
		var c = l(i.value);
		return c.readInt(1) !== 1 || u(this.fileName) !== c.readInt(4)
			? null
			: g.utf8decode(c.readData(i.length - 5));
	}
	return null;
});
/** @line 13 */
(function () {
	var t = this.extraFields[28789];
	if (t) {
		var e = i(t.value);
		return 1 !== e.readInt(1) || a(this.fileName) !== e.readInt(4)
			? null
			: o.utf8decode(e.readData(t.length - 5));
	}
	return null;
});
/** @line 13 */
(function (r2) {
	if (!r2) return this;
	if (h(r2))
		return this.filter(function (e3, t3) {
			return t3.dir && r2.test(e3);
		});
	var e2 = this.root + r2,
		t2 = b.call(this, e2),
		n2 = this.clone();
	return ((n2.root = t2.name), n2);
});
/** @line 13 */
(function (e2) {
	var t2,
		r2 = {};
	try {
		if (
			(((r2 = u.extend(e2 || {}, {
				streamFiles: false,
				compression: "STORE",
				compressionOptions: null,
				type: "",
				platform: "DOS",
				comment: null,
				mimeType: "application/zip",
				encodeFileName: i.utf8encode,
			})).type = r2.type.toLowerCase()),
			(r2.compression = r2.compression.toUpperCase()),
			"binarystring" === r2.type && (r2.type = "string"),
			!r2.type)
		)
			throw new Error("No output type specified.");
		(u.checkSupport(r2.type),
			("darwin" !== r2.platform &&
				"freebsd" !== r2.platform &&
				"linux" !== r2.platform &&
				"sunos" !== r2.platform) ||
				(r2.platform = "UNIX"),
			"win32" === r2.platform && (r2.platform = "DOS"));
		var n2 = r2.comment || this.comment || "";
		t2 = o.generateWorker(this, r2, n2);
	} catch (e3) {
		(t2 = new l("error")).error(e3);
	}
	return new a(t2, r2.type || "string", r2.mimeType);
});
/** @line 13 */
(function (x) {
	var F,
		O = {};
	try {
		if (
			(((O = n.extend(x || {}, {
				streamFiles: !1,
				compression: "STORE",
				compressionOptions: null,
				type: "",
				platform: "DOS",
				comment: null,
				mimeType: "application/zip",
				encodeFileName: o.utf8encode,
			})).type = O.type.toLowerCase()),
			(O.compression = O.compression.toUpperCase()),
			O.type === "binarystring" && (O.type = "string"),
			!O.type)
		)
			throw new Error("No output type specified.");
		(n.checkSupport(O.type),
			(O.platform !== "darwin" &&
				O.platform !== "freebsd" &&
				O.platform !== "linux" &&
				O.platform !== "sunos") ||
				(O.platform = "UNIX"),
			O.platform === "win32" && (O.platform = "DOS"));
		var L = O.comment || this.comment || "";
		F = i.generateWorker(this, O, L);
	} catch (I) {
		(F = new u("error")).error(I);
	}
	return new g(F, O.type || "string", O.mimeType);
});
/** @line 13 */
(function (t) {
	var e,
		r = {};
	try {
		if (
			(((r = s.extend(t || {}, {
				streamFiles: !1,
				compression: "STORE",
				compressionOptions: null,
				type: "",
				platform: "DOS",
				comment: null,
				mimeType: "application/zip",
				encodeFileName: n.utf8encode,
			})).type = r.type.toLowerCase()),
			(r.compression = r.compression.toUpperCase()),
			"binarystring" === r.type && (r.type = "string"),
			!r.type)
		)
			throw Error("No output type specified.");
		(s.checkSupport(r.type),
			("darwin" !== r.platform &&
				"freebsd" !== r.platform &&
				"linux" !== r.platform &&
				"sunos" !== r.platform) ||
				(r.platform = "UNIX"),
			"win32" === r.platform && (r.platform = "DOS"));
		var i = r.comment || this.comment || "";
		e = f.generateWorker(this, r, i);
	} catch (t) {
		(e = new a("error")).error(t);
	}
	return new o(e, r.type || "string", r.mimeType);
});
/** @line 13 */
(function (e2, a, t2) {
	var o = new n(a.streamFiles, t2, a.platform, a.encodeFileName),
		h = 0;
	try {
		(e2.forEach(function (e3, t3) {
			h++;
			var r2 = (function (e4, t4) {
					var r3 = e4 || t4,
						n3 = u[r3];
					if (!n3) throw new Error(r3 + " is not a valid compression method !");
					return n3;
				})(t3.options.compression, a.compression),
				n2 = t3.options.compressionOptions || a.compressionOptions || {},
				i = t3.dir,
				s = t3.date;
			t3._compressWorker(r2, n2)
				.withStreamInfo("file", {
					name: e3,
					dir: i,
					date: s,
					comment: t3.comment || "",
					unixPermissions: t3.unixPermissions,
					dosPermissions: t3.dosPermissions,
				})
				.pipe(o);
		}),
			(o.entriesCount = h));
	} catch (e3) {
		o.error(e3);
	}
	return o;
});
/** @line 13 */
(function (t, e, r) {
	var s = new n(e.streamFiles, r, e.platform, e.encodeFileName),
		a = 0;
	try {
		(t.forEach(function (t, r) {
			a++;
			var n = (function (t, e) {
					var r = t || e,
						n = i[r];
					if (!n) throw Error(r + " is not a valid compression method !");
					return n;
				})(r.options.compression, e.compression),
				o = r.options.compressionOptions || e.compressionOptions || {},
				h = r.dir,
				u = r.date;
			r._compressWorker(n, o)
				.withStreamInfo("file", {
					name: t,
					dir: h,
					date: u,
					comment: r.comment || "",
					unixPermissions: r.unixPermissions,
					dosPermissions: r.dosPermissions,
				})
				.pipe(s);
		}),
			(s.entriesCount = a));
	} catch (t) {
		s.error(t);
	}
	return s;
});
/** @line 13 */
(function () {
	return new i(n.Promise.resolve(this.compressedContent))
		.withStreamInfo("compressedSize", this.compressedSize)
		.withStreamInfo("uncompressedSize", this.uncompressedSize)
		.withStreamInfo("crc32", this.crc32)
		.withStreamInfo("compression", this.compression);
});
/** @line 13 */
(function () {
	var e2 = new i(n.Promise.resolve(this.compressedContent))
			.pipe(this.compression.uncompressWorker())
			.pipe(new a("data_length")),
		t2 = this;
	return (
		e2.on("end", function () {
			if (this.streamInfo.data_length !== t2.uncompressedSize)
				throw new Error("Bug : uncompressed data size mismatch");
		}),
		e2
	);
});
/** @line 13 */
(function () {
	var t = new n(i.Promise.resolve(this.compressedContent))
			.pipe(this.compression.uncompressWorker())
			.pipe(new a("data_length")),
		e = this;
	return (
		t.on("end", function () {
			if (this.streamInfo.data_length !== e.uncompressedSize)
				throw Error("Bug : uncompressed data size mismatch");
		}),
		t
	);
});
/** @line 13 */
(function () {
	var e2 = u.uint8array ? "uint8array" : "array";
	if (this.useUTF8())
		((this.fileNameStr = o.utf8decode(this.fileName)),
			(this.fileCommentStr = o.utf8decode(this.fileComment)));
	else {
		var t2 = this.findExtraFieldUnicodePath();
		if (null !== t2) this.fileNameStr = t2;
		else {
			var r2 = s.transformTo(e2, this.fileName);
			this.fileNameStr = this.loadOptions.decodeFileName(r2);
		}
		var n2 = this.findExtraFieldUnicodeComment();
		if (null !== n2) this.fileCommentStr = n2;
		else {
			var i2 = s.transformTo(e2, this.fileComment);
			this.fileCommentStr = this.loadOptions.decodeFileName(i2);
		}
	}
});
/** @line 13 */
(function () {
	var i = m.uint8array ? "uint8array" : "array";
	if (this.useUTF8())
		((this.fileNameStr = g.utf8decode(this.fileName)),
			(this.fileCommentStr = g.utf8decode(this.fileComment)));
	else {
		var c = this.findExtraFieldUnicodePath();
		if (c !== null) this.fileNameStr = c;
		else {
			var e = o.transformTo(i, this.fileName);
			this.fileNameStr = this.loadOptions.decodeFileName(e);
		}
		var h = this.findExtraFieldUnicodeComment();
		if (h !== null) this.fileCommentStr = h;
		else {
			var s = o.transformTo(i, this.fileComment);
			this.fileCommentStr = this.loadOptions.decodeFileName(s);
		}
	}
});
/** @line 13 */
(function (e2) {
	var t2 = null,
		r2 = "string";
	try {
		if (!e2) throw new Error("No output type specified.");
		var n2 = "string" === (r2 = e2.toLowerCase()) || "text" === r2;
		(("binarystring" !== r2 && "text" !== r2) || (r2 = "string"), (t2 = this._decompressWorker()));
		var i2 = !this._dataBinary;
		(i2 && !n2 && (t2 = t2.pipe(new a.Utf8EncodeWorker())),
			!i2 && n2 && (t2 = t2.pipe(new a.Utf8DecodeWorker())));
	} catch (e3) {
		(t2 = new h("error")).error(e3);
	}
	return new s(t2, r2, "");
});
/** @line 13 */
(function (c) {
	var e = null,
		h = "string";
	try {
		if (!c) throw new Error("No output type specified.");
		var s = (h = c.toLowerCase()) === "string" || h === "text";
		((h !== "binarystring" && h !== "text") || (h = "string"), (e = this._decompressWorker()));
		var d = !this._dataBinary;
		(d && !s && (e = e.pipe(new u.Utf8EncodeWorker())),
			!d && s && (e = e.pipe(new u.Utf8DecodeWorker())));
	} catch (v) {
		(e = new y("error")).error(v);
	}
	return new o(e, h, "");
});
/** @line 13 */
(function (t) {
	var e = null,
		r = "string";
	try {
		if (!t) throw Error("No output type specified.");
		var i = "string" === (r = t.toLowerCase()) || "text" === r;
		(("binarystring" !== r && "text" !== r) || (r = "string"), (e = this._decompressWorker()));
		var s = !this._dataBinary;
		(s && !i && (e = e.pipe(new a.Utf8EncodeWorker())),
			!s && i && (e = e.pipe(new a.Utf8DecodeWorker())));
	} catch (t) {
		(e = new h("error")).error(t);
	}
	return new n(e, r, "");
});
/** @line 13 */
(function (e2) {
	for (
		var t2 = e2.charCodeAt(0),
			r2 = e2.charCodeAt(1),
			n2 = e2.charCodeAt(2),
			i2 = e2.charCodeAt(3),
			s = this.length - 4;
		0 <= s;
		--s
	)
		if (
			this.data[s] === t2 &&
			this.data[s + 1] === r2 &&
			this.data[s + 2] === n2 &&
			this.data[s + 3] === i2
		)
			return s - this.zero;
	return -1;
});
/** @line 13 */
(function () {
	var e2 = new n();
	for (var t2 in this) "function" != typeof this[t2] && (e2[t2] = this[t2]);
	return e2;
});
/** @line 13 */
(function () {
	var o = new l();
	for (var n in this) typeof this[n] != "function" && (o[n] = this[n]);
	return o;
});
/** @line 13 */
(function (e2) {
	((this.currentSourceOffset = this.bytesWritten), (this.currentFile = e2.file.name));
	var t2 = this.streamFiles && !e2.file.dir;
	if (t2) {
		var r2 = n(e2, t2, false, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
		this.push({ data: r2.fileRecord, meta: { percent: 0 } });
	} else this.accumulate = true;
});
/** @line 13 */
(function (i) {
	((this.currentSourceOffset = this.bytesWritten), (this.currentFile = i.file.name));
	var c = this.streamFiles && !i.file.dir;
	if (c) {
		var e = o(i, c, !1, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
		this.push({ data: e.fileRecord, meta: { percent: 0 } });
	} else this.accumulate = !0;
});
/** @line 13 */
(function () {
	if (this.extraFields[1]) {
		var e2 = n(this.extraFields[1].value);
		(this.uncompressedSize === s.MAX_VALUE_32BITS && (this.uncompressedSize = e2.readInt(8)),
			this.compressedSize === s.MAX_VALUE_32BITS && (this.compressedSize = e2.readInt(8)),
			this.localHeaderOffset === s.MAX_VALUE_32BITS && (this.localHeaderOffset = e2.readInt(8)),
			this.diskNumberStart === s.MAX_VALUE_32BITS && (this.diskNumberStart = e2.readInt(4)));
	}
});
/** @line 13 */
(function () {
	((this.previous = this._sources.shift()),
		this.openedSource(this.previous.streamInfo),
		this.isPaused ? this.previous.pause() : this.previous.resume());
});
/** @line 13 */
(function () {
	((this.unixPermissions = null), (this.dosPermissions = null));
	var e2 = this.versionMadeBy >> 8;
	((this.dir = !!(16 & this.externalFileAttributes)),
		0 == e2 && (this.dosPermissions = 63 & this.externalFileAttributes),
		3 == e2 && (this.unixPermissions = (this.externalFileAttributes >> 16) & 65535),
		this.dir || "/" !== this.fileNameStr.slice(-1) || (this.dir = true));
});
/** @line 13 */
(function () {
	((this.unixPermissions = null), (this.dosPermissions = null));
	var i = this.versionMadeBy >> 8;
	((this.dir = !!(16 & this.externalFileAttributes)),
		i == 0 && (this.dosPermissions = 63 & this.externalFileAttributes),
		i == 3 && (this.unixPermissions = (this.externalFileAttributes >> 16) & 65535),
		this.dir || this.fileNameStr.slice(-1) !== "/" || (this.dir = !0));
});
/** @line 13 */
(function () {
	((this.unixPermissions = null), (this.dosPermissions = null));
	var t = this.versionMadeBy >> 8;
	((this.dir = !!(16 & this.externalFileAttributes)),
		0 == t && (this.dosPermissions = 63 & this.externalFileAttributes),
		3 == t && (this.unixPermissions = (this.externalFileAttributes >> 16) & 65535),
		this.dir || "/" !== this.fileNameStr.slice(-1) || (this.dir = !0));
});
/** @line 13 */
(function (e2) {
	var t2 = e2.charCodeAt(0),
		r2 = e2.charCodeAt(1),
		n2 = e2.charCodeAt(2),
		i2 = e2.charCodeAt(3),
		s = this.readData(4);
	return t2 === s[0] && r2 === s[1] && n2 === s[2] && i2 === s[3];
});
/** @line 13 */
(function () {
	((this.diskNumber = this.reader.readInt(2)),
		(this.diskWithCentralDirStart = this.reader.readInt(2)),
		(this.centralDirRecordsOnThisDisk = this.reader.readInt(2)),
		(this.centralDirRecords = this.reader.readInt(2)),
		(this.centralDirSize = this.reader.readInt(4)),
		(this.centralDirOffset = this.reader.readInt(4)),
		(this.zipCommentLength = this.reader.readInt(2)));
	var e2 = this.reader.readData(this.zipCommentLength),
		t2 = o.uint8array ? "uint8array" : "array",
		r2 = i.transformTo(t2, e2);
	this.zipComment = this.loadOptions.decodeFileName(r2);
});
/** @line 13 */
(function () {
	((this.zip64EndOfCentralSize = this.reader.readInt(8)),
		this.reader.skip(4),
		(this.diskNumber = this.reader.readInt(4)),
		(this.diskWithCentralDirStart = this.reader.readInt(4)),
		(this.centralDirRecordsOnThisDisk = this.reader.readInt(8)),
		(this.centralDirRecords = this.reader.readInt(8)),
		(this.centralDirSize = this.reader.readInt(8)),
		(this.centralDirOffset = this.reader.readInt(8)),
		(this.zip64ExtensibleData = {}));
	for (var e2, t2, r2, n2 = this.zip64EndOfCentralSize - 44; 0 < n2;)
		((e2 = this.reader.readInt(2)),
			(t2 = this.reader.readInt(4)),
			(r2 = this.reader.readData(t2)),
			(this.zip64ExtensibleData[e2] = { id: e2, length: t2, value: r2 }));
});
/** @line 13 */
(function () {
	if (
		((this.diskWithZip64CentralDirStart = this.reader.readInt(4)),
		(this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8)),
		(this.disksCount = this.reader.readInt(4)),
		1 < this.disksCount)
	)
		throw new Error("Multi-volumes zip are not supported");
});
/** @line 13 */
(function () {
	if (
		((this.diskWithZip64CentralDirStart = this.reader.readInt(4)),
		(this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8)),
		(this.disksCount = this.reader.readInt(4)),
		1 < this.disksCount)
	)
		throw Error("Multi-volumes zip are not supported");
});
/** @line 13 */
(function () {
	var e2;
	for (
		this.reader.setIndex(this.centralDirOffset);
		this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER);
	)
		((e2 = new a({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader),
			this.files.push(e2));
	if (
		this.centralDirRecords !== this.files.length &&
		0 !== this.centralDirRecords &&
		0 === this.files.length
	)
		throw new Error(
			"Corrupted zip or bug: expected " +
				this.centralDirRecords +
				" records in central dir, got " +
				this.files.length,
		);
});
/** @line 13 */
(function () {
	var m;
	for (
		this.reader.setIndex(this.centralDirOffset);
		this.reader.readAndCheckSignature(n.CENTRAL_FILE_HEADER);
	)
		((m = new u({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader),
			this.files.push(m));
	if (
		this.centralDirRecords !== this.files.length &&
		this.centralDirRecords !== 0 &&
		this.files.length === 0
	)
		throw new Error(
			"Corrupted zip or bug: expected " +
				this.centralDirRecords +
				" records in central dir, got " +
				this.files.length,
		);
});
/** @line 13 */
(function () {
	var t;
	for (
		this.reader.setIndex(this.centralDirOffset);
		this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER);
	)
		((t = new a({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader),
			this.files.push(t));
	if (
		this.centralDirRecords !== this.files.length &&
		0 !== this.centralDirRecords &&
		0 === this.files.length
	)
		throw Error(
			"Corrupted zip or bug: expected " +
				this.centralDirRecords +
				" records in central dir, got " +
				this.files.length,
		);
});
/** @line 13 */
(function (e2) {
	((this.versionMadeBy = e2.readInt(2)),
		e2.skip(2),
		(this.bitFlag = e2.readInt(2)),
		(this.compressionMethod = e2.readString(2)),
		(this.date = e2.readDate()),
		(this.crc32 = e2.readInt(4)),
		(this.compressedSize = e2.readInt(4)),
		(this.uncompressedSize = e2.readInt(4)));
	var t2 = e2.readInt(2);
	if (
		((this.extraFieldsLength = e2.readInt(2)),
		(this.fileCommentLength = e2.readInt(2)),
		(this.diskNumberStart = e2.readInt(2)),
		(this.internalFileAttributes = e2.readInt(2)),
		(this.externalFileAttributes = e2.readInt(4)),
		(this.localHeaderOffset = e2.readInt(4)),
		this.isEncrypted())
	)
		throw new Error("Encrypted zip are not supported");
	(e2.skip(t2),
		this.readExtraFields(e2),
		this.parseZIP64ExtraField(e2),
		(this.fileComment = e2.readData(this.fileCommentLength)));
});
/** @line 13 */
(function (t) {
	((this.versionMadeBy = t.readInt(2)),
		t.skip(2),
		(this.bitFlag = t.readInt(2)),
		(this.compressionMethod = t.readString(2)),
		(this.date = t.readDate()),
		(this.crc32 = t.readInt(4)),
		(this.compressedSize = t.readInt(4)),
		(this.uncompressedSize = t.readInt(4)));
	var e = t.readInt(2);
	if (
		((this.extraFieldsLength = t.readInt(2)),
		(this.fileCommentLength = t.readInt(2)),
		(this.diskNumberStart = t.readInt(2)),
		(this.internalFileAttributes = t.readInt(2)),
		(this.externalFileAttributes = t.readInt(4)),
		(this.localHeaderOffset = t.readInt(4)),
		this.isEncrypted())
	)
		throw Error("Encrypted zip are not supported");
	(t.skip(e),
		this.readExtraFields(t),
		this.parseZIP64ExtraField(t),
		(this.fileComment = t.readData(this.fileCommentLength)));
});
/** @line 13 */
(function () {
	var e2 = this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);
	if (e2 < 0)
		throw !this.isSignature(0, s.LOCAL_FILE_HEADER)
			? new Error(
					"Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html",
				)
			: new Error("Corrupted zip: can't find end of central directory");
	this.reader.setIndex(e2);
	var t2 = e2;
	if (
		(this.checkSignature(s.CENTRAL_DIRECTORY_END),
		this.readBlockEndOfCentral(),
		this.diskNumber === i.MAX_VALUE_16BITS ||
			this.diskWithCentralDirStart === i.MAX_VALUE_16BITS ||
			this.centralDirRecordsOnThisDisk === i.MAX_VALUE_16BITS ||
			this.centralDirRecords === i.MAX_VALUE_16BITS ||
			this.centralDirSize === i.MAX_VALUE_32BITS ||
			this.centralDirOffset === i.MAX_VALUE_32BITS)
	) {
		if (
			((this.zip64 = true),
			(e2 = this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0)
		)
			throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
		if (
			(this.reader.setIndex(e2),
			this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR),
			this.readBlockZip64EndOfCentralLocator(),
			!this.isSignature(this.relativeOffsetEndOfZip64CentralDir, s.ZIP64_CENTRAL_DIRECTORY_END) &&
				((this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(
					s.ZIP64_CENTRAL_DIRECTORY_END,
				)),
				this.relativeOffsetEndOfZip64CentralDir < 0))
		)
			throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
		(this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),
			this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END),
			this.readBlockZip64EndOfCentral());
	}
	var r2 = this.centralDirOffset + this.centralDirSize;
	this.zip64 && ((r2 += 20), (r2 += 12 + this.zip64EndOfCentralSize));
	var n2 = t2 - r2;
	if (0 < n2) this.isSignature(t2, s.CENTRAL_FILE_HEADER) || (this.reader.zero = n2);
	else if (n2 < 0) throw new Error("Corrupted zip: missing " + Math.abs(n2) + " bytes.");
});
/** @line 13 */
(function () {
	var m = this.reader.lastIndexOfSignature(n.CENTRAL_DIRECTORY_END);
	if (m < 0)
		throw this.isSignature(0, n.LOCAL_FILE_HEADER)
			? new Error("Corrupted zip: can't find end of central directory")
			: new Error(
					"Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html",
				);
	this.reader.setIndex(m);
	var b = m;
	if (
		(this.checkSignature(n.CENTRAL_DIRECTORY_END),
		this.readBlockEndOfCentral(),
		this.diskNumber === o.MAX_VALUE_16BITS ||
			this.diskWithCentralDirStart === o.MAX_VALUE_16BITS ||
			this.centralDirRecordsOnThisDisk === o.MAX_VALUE_16BITS ||
			this.centralDirRecords === o.MAX_VALUE_16BITS ||
			this.centralDirSize === o.MAX_VALUE_32BITS ||
			this.centralDirOffset === o.MAX_VALUE_32BITS)
	) {
		if (
			((this.zip64 = !0),
			(m = this.reader.lastIndexOfSignature(n.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0)
		)
			throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
		if (
			(this.reader.setIndex(m),
			this.checkSignature(n.ZIP64_CENTRAL_DIRECTORY_LOCATOR),
			this.readBlockZip64EndOfCentralLocator(),
			!this.isSignature(this.relativeOffsetEndOfZip64CentralDir, n.ZIP64_CENTRAL_DIRECTORY_END) &&
				((this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(
					n.ZIP64_CENTRAL_DIRECTORY_END,
				)),
				this.relativeOffsetEndOfZip64CentralDir < 0))
		)
			throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
		(this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),
			this.checkSignature(n.ZIP64_CENTRAL_DIRECTORY_END),
			this.readBlockZip64EndOfCentral());
	}
	var i = this.centralDirOffset + this.centralDirSize;
	this.zip64 && ((i += 20), (i += 12 + this.zip64EndOfCentralSize));
	var c = b - i;
	if (0 < c) this.isSignature(b, n.CENTRAL_FILE_HEADER) || (this.reader.zero = c);
	else if (c < 0) throw new Error("Corrupted zip: missing " + Math.abs(c) + " bytes.");
});
/** @line 13 */
(function () {
	var t = this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);
	if (t < 0)
		throw this.isSignature(0, s.LOCAL_FILE_HEADER)
			? Error("Corrupted zip: can't find end of central directory")
			: Error(
					"Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html",
				);
	this.reader.setIndex(t);
	var e = t;
	if (
		(this.checkSignature(s.CENTRAL_DIRECTORY_END),
		this.readBlockEndOfCentral(),
		this.diskNumber === n.MAX_VALUE_16BITS ||
			this.diskWithCentralDirStart === n.MAX_VALUE_16BITS ||
			this.centralDirRecordsOnThisDisk === n.MAX_VALUE_16BITS ||
			this.centralDirRecords === n.MAX_VALUE_16BITS ||
			this.centralDirSize === n.MAX_VALUE_32BITS ||
			this.centralDirOffset === n.MAX_VALUE_32BITS)
	) {
		if (
			((this.zip64 = !0),
			(t = this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0)
		)
			throw Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
		if (
			(this.reader.setIndex(t),
			this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR),
			this.readBlockZip64EndOfCentralLocator(),
			!this.isSignature(this.relativeOffsetEndOfZip64CentralDir, s.ZIP64_CENTRAL_DIRECTORY_END) &&
				((this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(
					s.ZIP64_CENTRAL_DIRECTORY_END,
				)),
				this.relativeOffsetEndOfZip64CentralDir < 0))
		)
			throw Error("Corrupted zip: can't find the ZIP64 end of central directory");
		(this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),
			this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END),
			this.readBlockZip64EndOfCentral());
	}
	var r = this.centralDirOffset + this.centralDirSize;
	this.zip64 && ((r += 20), (r += 12 + this.zip64EndOfCentralSize));
	var i = e - r;
	if (0 < i) this.isSignature(e, s.CENTRAL_FILE_HEADER) || (this.reader.zero = i);
	else if (i < 0) throw Error("Corrupted zip: missing " + Math.abs(i) + " bytes.");
});
/** @line 13 */
(function (e2) {
	var t2,
		r2,
		n2,
		i2 = e2.index + this.extraFieldsLength;
	for (this.extraFields || (this.extraFields = {}); e2.index + 4 < i2;)
		((t2 = e2.readInt(2)),
			(r2 = e2.readInt(2)),
			(n2 = e2.readData(r2)),
			(this.extraFields[t2] = { id: t2, length: r2, value: n2 }));
	e2.setIndex(i2);
});
/** @line 13 */
(function () {
	var e2, t2;
	for (e2 = 0; e2 < this.files.length; e2++)
		((t2 = this.files[e2]),
			this.reader.setIndex(t2.localHeaderOffset),
			this.checkSignature(s.LOCAL_FILE_HEADER),
			t2.readLocalPart(this.reader),
			t2.handleUTF8(),
			t2.processAttributes());
});
/** @line 13 */
(function (e2) {
	var t2, r2;
	if (
		(e2.skip(22),
		(this.fileNameLength = e2.readInt(2)),
		(r2 = e2.readInt(2)),
		(this.fileName = e2.readData(this.fileNameLength)),
		e2.skip(r2),
		-1 === this.compressedSize || -1 === this.uncompressedSize)
	)
		throw new Error(
			"Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)",
		);
	if (
		null ===
		(t2 = (function (e3) {
			for (var t3 in h)
				if (Object.prototype.hasOwnProperty.call(h, t3) && h[t3].magic === e3) return h[t3];
			return null;
		})(this.compressionMethod))
	)
		throw new Error(
			"Corrupted zip : compression " +
				s.pretty(this.compressionMethod) +
				" unknown (inner file : " +
				s.transformTo("string", this.fileName) +
				")",
		);
	this.decompressed = new i(
		this.compressedSize,
		this.uncompressedSize,
		this.crc32,
		t2,
		e2.readData(this.compressedSize),
	);
});
/** @line 13 */
(function (i) {
	var c, e;
	if (
		(i.skip(22),
		(this.fileNameLength = i.readInt(2)),
		(e = i.readInt(2)),
		(this.fileName = i.readData(this.fileNameLength)),
		i.skip(e),
		this.compressedSize === -1 || this.uncompressedSize === -1)
	)
		throw new Error(
			"Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)",
		);
	if (
		(c = (function (h) {
			for (var s in y)
				if (Object.prototype.hasOwnProperty.call(y, s) && y[s].magic === h) return y[s];
			return null;
		})(this.compressionMethod)) === null
	)
		throw new Error(
			"Corrupted zip : compression " +
				o.pretty(this.compressionMethod) +
				" unknown (inner file : " +
				o.transformTo("string", this.fileName) +
				")",
		);
	this.decompressed = new n(
		this.compressedSize,
		this.uncompressedSize,
		this.crc32,
		c,
		i.readData(this.compressedSize),
	);
});
/** @line 13 */
(function (t) {
	var e, r;
	if (
		(t.skip(22),
		(this.fileNameLength = t.readInt(2)),
		(r = t.readInt(2)),
		(this.fileName = t.readData(this.fileNameLength)),
		t.skip(r),
		-1 === this.compressedSize || -1 === this.uncompressedSize)
	)
		throw Error(
			"Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)",
		);
	if (
		null ===
		(e = (function (t) {
			for (var e in h)
				if (Object.prototype.hasOwnProperty.call(h, e) && h[e].magic === t) return h[e];
			return null;
		})(this.compressionMethod))
	)
		throw Error(
			"Corrupted zip : compression " +
				n.pretty(this.compressionMethod) +
				" unknown (inner file : " +
				n.transformTo("string", this.fileName) +
				")",
		);
	this.decompressed = new s(
		this.compressedSize,
		this.uncompressedSize,
		this.crc32,
		e,
		t.readData(this.compressedSize),
	);
});
