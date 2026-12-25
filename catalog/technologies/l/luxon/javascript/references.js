// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package luxon
 * @version 3.7.2
 * @source https://unpkg.com/luxon@3.7.2/build/es6/luxon.mjs
 * @license MIT
 */
/** @line 396 */
(function makeDTF(zoneName) {
	let dtf = dtfCache.get(zoneName);
	if (dtf === void 0) {
		dtf = new Intl.DateTimeFormat("en-US", {
			hour12: false,
			timeZone: zoneName,
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			era: "short",
		});
		dtfCache.set(zoneName, dtf);
	}
	return dtf;
});
/** @line 396 */
(function as(t) {
	let e = je.get(t);
	return (
		e === void 0 &&
			((e = new Intl.DateTimeFormat("en-US", {
				hour12: !1,
				timeZone: t,
				year: "numeric",
				month: "2-digit",
				day: "2-digit",
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit",
				era: "short",
			})),
			je.set(t, e)),
		e
	);
});
/** @line 425 */
(function hackyOffset(dtf, date) {
	const formatted = dtf.format(date).replace(/\u200E/g, ""),
		parsed = /(\d+)\/(\d+)\/(\d+) (AD|BC),? (\d+):(\d+):(\d+)/.exec(formatted),
		[, fMonth, fDay, fYear, fadOrBc, fHour, fMinute, fSecond] = parsed;
	return [fYear, fMonth, fDay, fadOrBc, fHour, fMinute, fSecond];
});
/** @line 432 */
(function partsOffset(dtf, date) {
	const formatted = dtf.formatToParts(date);
	const filled = [];
	for (let i = 0; i < formatted.length; i++) {
		const { type, value } = formatted[i];
		const pos = typeToPos[type];
		if (type === "era") {
			filled[pos] = value;
		} else if (!isUndefined(pos)) {
			filled[pos] = parseInt(value, 10);
		}
	}
	return filled;
});
/** @line 432 */
(function ls(t, e) {
	let n = t.formatToParts(e),
		s = [];
	for (let r = 0; r < n.length; r++) {
		let { type: i, value: a } = n[r],
			o = os[i];
		i === "era" ? (s[o] = a) : h(o) || (s[o] = parseInt(a, 10));
	}
	return s;
});
/** @line 458 */
({
	method(name) {
		let zone = ianaZoneCache.get(name);
		if (zone === void 0) {
			ianaZoneCache.set(name, (zone = new _IANAZone(name)));
		}
		return zone;
	},
});
/** @line 458 */
({
	method(e) {
		let n = ze.get(e);
		return (n === void 0 && ze.set(e, (n = new t(e))), n);
	},
});
/** @line 458 */
({
	method(t) {
		let r = Y.get(t);
		return (void 0 === r && Y.set(t, (r = new e(t))), r);
	},
});
/** @line 495 */
({
	method(zone) {
		if (!zone) {
			return false;
		}
		try {
			new Intl.DateTimeFormat("en-US", { timeZone: zone }).format();
			return true;
		} catch (e) {
			return false;
		}
	},
});
/** @line 495 */
({
	method(e) {
		if (!e) return !1;
		try {
			return (new Intl.DateTimeFormat("en-US", { timeZone: e }).format(), !0);
		} catch {
			return !1;
		}
	},
});
/** @line 495 */
({
	method(e) {
		if (!e) return !1;
		try {
			return (new Intl.DateTimeFormat("en-US", { timeZone: e }).format(), !0);
		} catch (e) {
			return !1;
		}
	},
});
/** @line 574 */
({
	method(ts) {
		if (!this.valid) return NaN;
		const date = new Date(ts);
		if (isNaN(date)) return NaN;
		const dtf = makeDTF(this.name);
		let [year, month, day, adOrBc, hour, minute, second] = dtf.formatToParts
			? partsOffset(dtf, date)
			: hackyOffset(dtf, date);
		if (adOrBc === "BC") {
			year = -Math.abs(year) + 1;
		}
		const adjustedHour = hour === 24 ? 0 : hour;
		const asUTC = objToLocalTS({
			year,
			month,
			day,
			hour: adjustedHour,
			minute,
			second,
			millisecond: 0,
		});
		let asTS = +date;
		const over = asTS % 1e3;
		asTS -= over >= 0 ? over : 1e3 + over;
		return (asUTC - asTS) / (60 * 1e3);
	},
});
/** @line 574 */
({
	method(e) {
		if (!this.valid) return NaN;
		let n = new Date(e);
		if (isNaN(n)) return NaN;
		let s = as(this.name),
			[r, i, a, o, u, l, f] = s.formatToParts ? ls(s, n) : us(s, n);
		o === "BC" && (r = -Math.abs(r) + 1);
		let g = Le({
				year: r,
				month: i,
				day: a,
				hour: u === 24 ? 0 : u,
				minute: l,
				second: f,
				millisecond: 0,
			}),
			d = +n,
			S = d % 1e3;
		return ((d -= S >= 0 ? S : 1e3 + S), (g - d) / (60 * 1e3));
	},
});
/** @line 631 */
(function getCachedLF(locString, opts = {}) {
	const key = JSON.stringify([locString, opts]);
	let dtf = intlLFCache[key];
	if (!dtf) {
		dtf = new Intl.ListFormat(locString, opts);
		intlLFCache[key] = dtf;
	}
	return dtf;
});
/** @line 642 */
(function getCachedDTF(locString, opts = {}) {
	const key = JSON.stringify([locString, opts]);
	let dtf = intlDTCache.get(key);
	if (dtf === void 0) {
		dtf = new Intl.DateTimeFormat(locString, opts);
		intlDTCache.set(key, dtf);
	}
	return dtf;
});
/** @line 642 */
(function Ke(t, e = {}) {
	let n = JSON.stringify([t, e]),
		s = Qe.get(n);
	return (s === void 0 && ((s = new Intl.DateTimeFormat(t, e)), Qe.set(n, s)), s);
});
/** @line 642 */
(function J(e, t = {}) {
	let r = JSON.stringify([e, t]),
		n = P.get(r);
	return (void 0 === n && ((n = new Intl.DateTimeFormat(e, t)), P.set(r, n)), n);
});
/** @line 653 */
(function getCachedINF(locString, opts = {}) {
	const key = JSON.stringify([locString, opts]);
	let inf = intlNumCache.get(key);
	if (inf === void 0) {
		inf = new Intl.NumberFormat(locString, opts);
		intlNumCache.set(key, inf);
	}
	return inf;
});
/** @line 653 */
(function fs(t, e = {}) {
	let n = JSON.stringify([t, e]),
		s = Xe.get(n);
	return (s === void 0 && ((s = new Intl.NumberFormat(t, e)), Xe.set(n, s)), s);
});
/** @line 664 */
(function getCachedRTF(locString, opts = {}) {
	const { base, ...cacheKeyOpts } = opts;
	const key = JSON.stringify([locString, cacheKeyOpts]);
	let inf = intlRelCache.get(key);
	if (inf === void 0) {
		inf = new Intl.RelativeTimeFormat(locString, opts);
		intlRelCache.set(key, inf);
	}
	return inf;
});
/** @line 664 */
(function ds(t, e = {}) {
	let { base: n, ...s } = e,
		r = JSON.stringify([t, s]),
		i = et.get(r);
	return (i === void 0 && ((i = new Intl.RelativeTimeFormat(t, e)), et.set(r, i)), i);
});
/** @line 686 */
(function getCachedIntResolvedOptions(locString) {
	let opts = intlResolvedOptionsCache.get(locString);
	if (opts === void 0) {
		opts = new Intl.DateTimeFormat(locString).resolvedOptions();
		intlResolvedOptionsCache.set(locString, opts);
	}
	return opts;
});
/** @line 686 */
(function wn(t) {
	let e = tt.get(t);
	return (e === void 0 && ((e = new Intl.DateTimeFormat(t).resolvedOptions()), tt.set(t, e)), e);
});
/** @line 686 */
(function X(e) {
	let t = K.get(e);
	return (void 0 === t && ((t = new Intl.DateTimeFormat(e).resolvedOptions()), K.set(e, t)), t);
});
/** @line 696 */
(function getCachedWeekInfo(locString) {
	let data = weekInfoCache.get(locString);
	if (!data) {
		const locale = new Intl.Locale(locString);
		data = "getWeekInfo" in locale ? locale.getWeekInfo() : locale.weekInfo;
		if (!("minimalDays" in data)) {
			data = { ...fallbackWeekSettings, ...data };
		}
		weekInfoCache.set(locString, data);
	}
	return data;
});
/** @line 696 */
(function ms(t) {
	let e = nt.get(t);
	if (!e) {
		let n = new Intl.Locale(t);
		((e = "getWeekInfo" in n ? n.getWeekInfo() : n.weekInfo),
			"minimalDays" in e || (e = { ...Tn, ...e }),
			nt.set(t, e));
	}
	return e;
});
/** @line 711 */
(function parseLocaleString(localeStr) {
	const xIndex = localeStr.indexOf("-x-");
	if (xIndex !== -1) {
		localeStr = localeStr.substring(0, xIndex);
	}
	const uIndex = localeStr.indexOf("-u-");
	if (uIndex === -1) {
		return [localeStr];
	} else {
		let options;
		let selectedStr;
		try {
			options = getCachedDTF(localeStr).resolvedOptions();
			selectedStr = localeStr;
		} catch (e) {
			const smaller = localeStr.substring(0, uIndex);
			options = getCachedDTF(smaller).resolvedOptions();
			selectedStr = smaller;
		}
		const { numberingSystem, calendar } = options;
		return [selectedStr, numberingSystem, calendar];
	}
});
/** @line 711 */
(function ys(t) {
	let e = t.indexOf("-x-");
	e !== -1 && (t = t.substring(0, e));
	let n = t.indexOf("-u-");
	if (n === -1) return [t];
	{
		let s, r;
		try {
			((s = Ke(t).resolvedOptions()), (r = t));
		} catch {
			let u = t.substring(0, n);
			((s = Ke(u).resolvedOptions()), (r = u));
		}
		let { numberingSystem: i, calendar: a } = s;
		return [r, i, a];
	}
});
/** @line 748 */
(function intlConfigString(localeStr, numberingSystem, outputCalendar) {
	if (outputCalendar || numberingSystem) {
		if (!localeStr.includes("-u-")) {
			localeStr += "-u";
		}
		if (outputCalendar) {
			localeStr += `-ca-${outputCalendar}`;
		}
		if (numberingSystem) {
			localeStr += `-nu-${numberingSystem}`;
		}
		return localeStr;
	} else {
		return localeStr;
	}
});
/** @line 748 */
(function gs(t, e, n) {
	return (
		(n || e) && (t.includes("-u-") || (t += "-u"), n && (t += `-ca-${n}`), e && (t += `-nu-${e}`)),
		t
	);
});
/** @line 785 */
(function listStuff(loc, length, englishFn, intlFn) {
	const mode = loc.listingMode();
	if (mode === "error") {
		return null;
	} else if (mode === "en") {
		return englishFn(length);
	} else {
		return intlFn(length);
	}
});
/** @line 797 */
(function supportsFastNumbers(loc) {
	if (loc.numberingSystem && loc.numberingSystem !== "latn") {
		return false;
	} else {
		return (
			loc.numberingSystem === "latn" ||
			!loc.locale ||
			loc.locale.startsWith("en") ||
			getCachedIntResolvedOptions(loc.locale).numberingSystem === "latn"
		);
	}
});
/** @line 797 */
(function ks(t) {
	return t.numberingSystem && t.numberingSystem !== "latn"
		? !1
		: t.numberingSystem === "latn" ||
				!t.locale ||
				t.locale.startsWith("en") ||
				wn(t.locale).numberingSystem === "latn";
});
/** @line 815 */
({
	method(intl, forceSimple, opts) {
		this.padTo = opts.padTo || 0;
		this.floor = opts.floor || false;
		const { padTo, floor, ...otherOpts } = opts;
		if (!forceSimple || Object.keys(otherOpts).length > 0) {
			const intlOpts = { useGrouping: false, ...opts };
			if (opts.padTo > 0) intlOpts.minimumIntegerDigits = opts.padTo;
			this.inf = getCachedINF(intl, intlOpts);
		}
	},
});
/** @line 815 */
({
	method(e, n, s) {
		((this.padTo = s.padTo || 0), (this.floor = s.floor || !1));
		let { padTo: r, floor: i, ...a } = s;
		if (!n || Object.keys(a).length > 0) {
			let o = { useGrouping: !1, ...s };
			(s.padTo > 0 && (o.minimumIntegerDigits = s.padTo), (this.inf = fs(e, o)));
		}
	},
});
/** @line 828 */
({
	method(i) {
		if (this.inf) {
			const fixed = this.floor ? Math.floor(i) : i;
			return this.inf.format(fixed);
		} else {
			const fixed = this.floor ? Math.floor(i) : roundTo(i, 3);
			return padStart(fixed, this.padTo);
		}
	},
});
/** @line 828 */
({
	method(e) {
		if (!this.inf) return eP(this.floor ? Math.floor(e) : eQ(e, 3), this.padTo);
		{
			let t = this.floor ? Math.floor(e) : e;
			return this.inf.format(t);
		}
	},
});
/** @line 845 */
({
	method(dt, intl, opts) {
		this.opts = opts;
		this.originalZone = void 0;
		let z = void 0;
		if (this.opts.timeZone) {
			this.dt = dt;
		} else if (dt.zone.type === "fixed") {
			const gmtOffset = -1 * (dt.offset / 60);
			const offsetZ = gmtOffset >= 0 ? `Etc/GMT+${gmtOffset}` : `Etc/GMT${gmtOffset}`;
			if (dt.offset !== 0 && IANAZone.create(offsetZ).valid) {
				z = offsetZ;
				this.dt = dt;
			} else {
				z = "UTC";
				this.dt = dt.offset === 0 ? dt : dt.setZone("UTC").plus({ minutes: dt.offset });
				this.originalZone = dt.zone;
			}
		} else if (dt.zone.type === "system") {
			this.dt = dt;
		} else if (dt.zone.type === "iana") {
			this.dt = dt;
			z = dt.zone.name;
		} else {
			z = "UTC";
			this.dt = dt.setZone("UTC").plus({ minutes: dt.offset });
			this.originalZone = dt.zone;
		}
		const intlOpts = { ...this.opts };
		intlOpts.timeZone = intlOpts.timeZone || z;
		this.dtf = getCachedDTF(intl, intlOpts);
	},
});
/** @line 845 */
({
	method(e, n, s) {
		((this.opts = s), (this.originalZone = void 0));
		let r;
		if (this.opts.timeZone) this.dt = e;
		else if (e.zone.type === "fixed") {
			let a = -1 * (e.offset / 60),
				o = a >= 0 ? `Etc/GMT+${a}` : `Etc/GMT${a}`;
			e.offset !== 0 && z.create(o).valid
				? ((r = o), (this.dt = e))
				: ((r = "UTC"),
					(this.dt = e.offset === 0 ? e : e.setZone("UTC").plus({ minutes: e.offset })),
					(this.originalZone = e.zone));
		} else
			e.zone.type === "system"
				? (this.dt = e)
				: e.zone.type === "iana"
					? ((this.dt = e), (r = e.zone.name))
					: ((r = "UTC"),
						(this.dt = e.setZone("UTC").plus({ minutes: e.offset })),
						(this.originalZone = e.zone));
		let i = { ...this.opts };
		((i.timeZone = i.timeZone || r), (this.dtf = Ke(n, i)));
	},
});
/** @line 845 */
({
	method(e, t, r) {
		let n;
		if (((this.opts = r), (this.originalZone = void 0), this.opts.timeZone)) this.dt = e;
		else if ("fixed" === e.zone.type) {
			let t = -1 * (e.offset / 60),
				r = t >= 0 ? `Etc/GMT+${t}` : `Etc/GMT${t}`;
			0 !== e.offset && H.create(r).valid
				? ((n = r), (this.dt = e))
				: ((n = "UTC"),
					(this.dt = 0 === e.offset ? e : e.setZone("UTC").plus({ minutes: e.offset })),
					(this.originalZone = e.zone));
		} else
			"system" === e.zone.type
				? (this.dt = e)
				: "iana" === e.zone.type
					? ((this.dt = e), (n = e.zone.name))
					: ((n = "UTC"),
						(this.dt = e.setZone("UTC").plus({ minutes: e.offset })),
						(this.originalZone = e.zone));
		let i = { ...this.opts };
		((i.timeZone = i.timeZone || n), (this.dtf = J(t, i)));
	},
});
/** @line 890 */
({
	method() {
		if (this.originalZone) {
			return this.formatToParts()
				.map(({ value }) => value)
				.join("");
		}
		return this.dtf.format(this.dt.toJSDate());
	},
});
/** @line 890 */
({
	method() {
		return this.originalZone
			? this.formatToParts()
					.map(({ value: e }) => e)
					.join("")
			: this.dtf.format(this.dt.toJSDate());
	},
});
/** @line 901 */
({
	method() {
		const parts = this.dtf.formatToParts(this.dt.toJSDate());
		if (this.originalZone) {
			return parts.map((part) => {
				if (part.type === "timeZoneName") {
					const offsetName = this.originalZone.offsetName(this.dt.ts, {
						locale: this.dt.locale,
						format: this.opts.timeZoneName,
					});
					return {
						...part,
						value: offsetName,
					};
				} else {
					return part;
				}
			});
		}
		return parts;
	},
});
/** @line 901 */
({
	method() {
		let e = this.dtf.formatToParts(this.dt.toJSDate());
		return this.originalZone
			? e.map((n) => {
					if (n.type === "timeZoneName") {
						let s = this.originalZone.offsetName(this.dt.ts, {
							locale: this.dt.locale,
							format: this.opts.timeZoneName,
						});
						return { ...n, value: s };
					} else return n;
				})
			: e;
	},
});
/** @line 901 */
({
	method() {
		let e = this.dtf.formatToParts(this.dt.toJSDate());
		return this.originalZone
			? e.map((e) => {
					if ("timeZoneName" !== e.type) return e;
					{
						let t = this.originalZone.offsetName(this.dt.ts, {
							locale: this.dt.locale,
							format: this.opts.timeZoneName,
						});
						return { ...e, value: t };
					}
				})
			: e;
	},
});
/** @line 904 */
(part) => {
	if (part.type === "timeZoneName") {
		const offsetName = this.originalZone.offsetName(this.dt.ts, {
			locale: this.dt.locale,
			format: this.opts.timeZoneName,
		});
		return {
			...part,
			value: offsetName,
		};
	} else {
		return part;
	}
};
/** @line 904 */
(n) => {
	if (n.type === "timeZoneName") {
		let s = this.originalZone.offsetName(this.dt.ts, {
			locale: this.dt.locale,
			format: this.opts.timeZoneName,
		});
		return { ...n, value: s };
	} else return n;
};
/** @line 904 */
(e) => {
	if ("timeZoneName" !== e.type) return e;
	{
		let t = this.originalZone.offsetName(this.dt.ts, {
			locale: this.dt.locale,
			format: this.opts.timeZoneName,
		});
		return { ...e, value: t };
	}
};
/** @line 931 */
({
	method(intl, isEnglish, opts) {
		this.opts = { style: "long", ...opts };
		if (!isEnglish && hasRelative()) {
			this.rtf = getCachedRTF(intl, opts);
		}
	},
});
/** @line 931 */
({
	method(e, n, s) {
		((this.opts = { style: "long", ...s }), !n && Mn() && (this.rtf = ds(e, s)));
	},
});
/** @line 938 */
({
	method(count, unit) {
		if (this.rtf) {
			return this.rtf.format(count, unit);
		} else {
			return formatRelativeTime(unit, count, this.opts.numeric, this.opts.style !== "long");
		}
	},
});
/** @line 975 */
({
	method(locale, numberingSystem, outputCalendar, weekSettings, defaultToEN = false) {
		const specifiedLocale = locale || Settings.defaultLocale;
		const localeR = specifiedLocale || (defaultToEN ? "en-US" : systemLocale());
		const numberingSystemR = numberingSystem || Settings.defaultNumberingSystem;
		const outputCalendarR = outputCalendar || Settings.defaultOutputCalendar;
		const weekSettingsR = validateWeekSettings(weekSettings) || Settings.defaultWeekSettings;
		return new _Locale(localeR, numberingSystemR, outputCalendarR, weekSettingsR, specifiedLocale);
	},
});
/** @line 975 */
({
	method(e, n, s, r, i = !1) {
		let a = e || T.defaultLocale,
			o = a || (i ? "en-US" : hs()),
			u = n || T.defaultNumberingSystem,
			l = s || T.defaultOutputCalendar,
			f = ot(r) || T.defaultWeekSettings;
		return new t(o, u, l, f, a);
	},
});
/** @line 985 */
({
	method() {
		sysLocaleCache = null;
		intlDTCache.clear();
		intlNumCache.clear();
		intlRelCache.clear();
		intlResolvedOptionsCache.clear();
		weekInfoCache.clear();
	},
});
/** @line 998 */
({
	method(locale, numbering, outputCalendar, weekSettings, specifiedLocale) {
		const [parsedLocale, parsedNumberingSystem, parsedOutputCalendar] = parseLocaleString(locale);
		this.locale = parsedLocale;
		this.numberingSystem = numbering || parsedNumberingSystem || null;
		this.outputCalendar = outputCalendar || parsedOutputCalendar || null;
		this.weekSettings = weekSettings;
		this.intl = intlConfigString(this.locale, this.numberingSystem, this.outputCalendar);
		this.weekdaysCache = { format: {}, standalone: {} };
		this.monthsCache = { format: {}, standalone: {} };
		this.meridiemCache = null;
		this.eraCache = {};
		this.specifiedLocale = specifiedLocale;
		this.fastNumbersCached = null;
	},
});
/** @line 998 */
({
	method(e, n, s, r, i) {
		let [a, o, u] = ys(e);
		((this.locale = a),
			(this.numberingSystem = n || o || null),
			(this.outputCalendar = s || u || null),
			(this.weekSettings = r),
			(this.intl = gs(this.locale, this.numberingSystem, this.outputCalendar)),
			(this.weekdaysCache = { format: {}, standalone: {} }),
			(this.monthsCache = { format: {}, standalone: {} }),
			(this.meridiemCache = null),
			(this.eraCache = {}),
			(this.specifiedLocale = i),
			(this.fastNumbersCached = null));
	},
});
/** @line 1024 */
({
	method() {
		const isActuallyEn = this.isEnglish();
		const hasNoWeirdness =
			(this.numberingSystem === null || this.numberingSystem === "latn") &&
			(this.outputCalendar === null || this.outputCalendar === "gregory");
		return isActuallyEn && hasNoWeirdness ? "en" : "intl";
	},
});
/** @line 1024 */
({
	method() {
		let e = this.isEnglish(),
			n =
				(this.numberingSystem === null || this.numberingSystem === "latn") &&
				(this.outputCalendar === null || this.outputCalendar === "gregory");
		return e && n ? "en" : "intl";
	},
});
/** @line 1024 */
({
	method() {
		let e = this.isEnglish(),
			t =
				(null === this.numberingSystem || "latn" === this.numberingSystem) &&
				(null === this.outputCalendar || "gregory" === this.outputCalendar);
		return e && t ? "en" : "intl";
	},
});
/** @line 1032 */
({
	method(alts) {
		if (!alts || Object.getOwnPropertyNames(alts).length === 0) {
			return this;
		} else {
			return _Locale.create(
				alts.locale || this.specifiedLocale,
				alts.numberingSystem || this.numberingSystem,
				alts.outputCalendar || this.outputCalendar,
				validateWeekSettings(alts.weekSettings) || this.weekSettings,
				alts.defaultToEN || false,
			);
		}
	},
});
/** @line 1032 */
({
	method(e) {
		return !e || Object.getOwnPropertyNames(e).length === 0
			? this
			: t.create(
					e.locale || this.specifiedLocale,
					e.numberingSystem || this.numberingSystem,
					e.outputCalendar || this.outputCalendar,
					ot(e.weekSettings) || this.weekSettings,
					e.defaultToEN || !1,
				);
	},
});
/** @line 1032 */
({
	method(t) {
		return t && 0 !== Object.getOwnPropertyNames(t).length
			? e.create(
					t.locale || this.specifiedLocale,
					t.numberingSystem || this.numberingSystem,
					t.outputCalendar || this.outputCalendar,
					eH(t.weekSettings) || this.weekSettings,
					t.defaultToEN || !1,
				)
			: this;
	},
});
/** @line 1054 */
({
	method(length, format = false) {
		return listStuff(this, length, months, () => {
			const monthSpecialCase = this.intl === "ja" || this.intl.startsWith("ja-");
			format &= !monthSpecialCase;
			const intl = format ? { month: length, day: "numeric" } : { month: length },
				formatStr = format ? "format" : "standalone";
			if (!this.monthsCache[formatStr][length]) {
				const mapper = !monthSpecialCase
					? (dt) => this.extract(dt, intl, "month")
					: (dt) => this.dtFormatter(dt, intl).format();
				this.monthsCache[formatStr][length] = mapMonths(mapper);
			}
			return this.monthsCache[formatStr][length];
		});
	},
});
/** @line 1054 */
({
	method(e, n = !1) {
		return Se(this, e, Fn, () => {
			let s = this.intl === "ja" || this.intl.startsWith("ja-");
			n &= !s;
			let r = n ? { month: e, day: "numeric" } : { month: e },
				i = n ? "format" : "standalone";
			if (!this.monthsCache[i][e]) {
				let a = s ? (o) => this.dtFormatter(o, r).format() : (o) => this.extract(o, r, "month");
				this.monthsCache[i][e] = ws(a);
			}
			return this.monthsCache[i][e];
		});
	},
});
/** @line 1055 */
() => {
	const monthSpecialCase = this.intl === "ja" || this.intl.startsWith("ja-");
	format &= !monthSpecialCase;
	const intl = format ? { month: length, day: "numeric" } : { month: length },
		formatStr = format ? "format" : "standalone";
	if (!this.monthsCache[formatStr][length]) {
		const mapper = !monthSpecialCase
			? (dt) => this.extract(dt, intl, "month")
			: (dt) => this.dtFormatter(dt, intl).format();
		this.monthsCache[formatStr][length] = mapMonths(mapper);
	}
	return this.monthsCache[formatStr][length];
};
/** @line 1055 */
() => {
	let s = this.intl === "ja" || this.intl.startsWith("ja-");
	n &= !s;
	let r = n ? { month: e, day: "numeric" } : { month: e },
		i = n ? "format" : "standalone";
	if (!this.monthsCache[i][e]) {
		let a = s ? (o) => this.dtFormatter(o, r).format() : (o) => this.extract(o, r, "month");
		this.monthsCache[i][e] = ws(a);
	}
	return this.monthsCache[i][e];
};
/** @line 1055 */
() => {
	let r = "ja" === this.intl || this.intl.startsWith("ja-"),
		n = (t &= !r) ? { month: e, day: "numeric" } : { month: e },
		i = t ? "format" : "standalone";
	if (!this.monthsCache[i][e]) {
		let t = r ? (e) => this.dtFormatter(e, n).format() : (e) => this.extract(e, n, "month");
		this.monthsCache[i][e] = (function (e) {
			let t = [];
			for (let r = 1; r <= 12; r++) {
				let n = rG.utc(2009, r, 1);
				t.push(e(n));
			}
			return t;
		})(t);
	}
	return this.monthsCache[i][e];
};
/** @line 1073 */
({
	method(length, format = false) {
		return listStuff(this, length, weekdays, () => {
			const intl = format
					? { weekday: length, year: "numeric", month: "long", day: "numeric" }
					: { weekday: length },
				formatStr = format ? "format" : "standalone";
			if (!this.weekdaysCache[formatStr][length]) {
				this.weekdaysCache[formatStr][length] = mapWeekdays((dt) =>
					this.extract(dt, intl, "weekday"),
				);
			}
			return this.weekdaysCache[formatStr][length];
		});
	},
});
/** @line 1073 */
({
	method(e, n = !1) {
		return Se(this, e, Cn, () => {
			let s = n ? { weekday: e, year: "numeric", month: "long", day: "numeric" } : { weekday: e },
				r = n ? "format" : "standalone";
			return (
				this.weekdaysCache[r][e] ||
					(this.weekdaysCache[r][e] = Ts((i) => this.extract(i, s, "weekday"))),
				this.weekdaysCache[r][e]
			);
		});
	},
});
/** @line 1074 */
() => {
	const intl = format
			? { weekday: length, year: "numeric", month: "long", day: "numeric" }
			: { weekday: length },
		formatStr = format ? "format" : "standalone";
	if (!this.weekdaysCache[formatStr][length]) {
		this.weekdaysCache[formatStr][length] = mapWeekdays((dt) => this.extract(dt, intl, "weekday"));
	}
	return this.weekdaysCache[formatStr][length];
};
/** @line 1074 */
() => {
	let s = n ? { weekday: e, year: "numeric", month: "long", day: "numeric" } : { weekday: e },
		r = n ? "format" : "standalone";
	return (
		this.weekdaysCache[r][e] ||
			(this.weekdaysCache[r][e] = Ts((i) => this.extract(i, s, "weekday"))),
		this.weekdaysCache[r][e]
	);
};
/** @line 1074 */
() => {
	let r = t ? { weekday: e, year: "numeric", month: "long", day: "numeric" } : { weekday: e },
		n = t ? "format" : "standalone";
	return (
		this.weekdaysCache[n][e] ||
			(this.weekdaysCache[n][e] = (function (e) {
				let t = [];
				for (let r = 1; r <= 7; r++) {
					let n = rG.utc(2016, 11, 13 + r);
					t.push(e(n));
				}
				return t;
			})((e) => this.extract(e, r, "weekday"))),
		this.weekdaysCache[n][e]
	);
};
/** @line 1088 */
({
	method() {
		return listStuff(
			this,
			void 0,
			() => meridiems,
			() => {
				if (!this.meridiemCache) {
					const intl = { hour: "numeric", hourCycle: "h12" };
					this.meridiemCache = [DateTime.utc(2016, 11, 13, 9), DateTime.utc(2016, 11, 13, 19)].map(
						(dt) => this.extract(dt, intl, "dayperiod"),
					);
				}
				return this.meridiemCache;
			},
		);
	},
});
/** @line 1093 */
() => {
	if (!this.meridiemCache) {
		const intl = { hour: "numeric", hourCycle: "h12" };
		this.meridiemCache = [DateTime.utc(2016, 11, 13, 9), DateTime.utc(2016, 11, 13, 19)].map((dt) =>
			this.extract(dt, intl, "dayperiod"),
		);
	}
	return this.meridiemCache;
};
/** @line 1108 */
({
	method(length) {
		return listStuff(this, length, eras, () => {
			const intl = { era: length };
			if (!this.eraCache[length]) {
				this.eraCache[length] = [DateTime.utc(-40, 1, 1), DateTime.utc(2017, 1, 1)].map((dt) =>
					this.extract(dt, intl, "era"),
				);
			}
			return this.eraCache[length];
		});
	},
});
/** @line 1108 */
({
	method(e) {
		return Se(this, e, Ln, () => {
			let n = { era: e };
			return (
				this.eraCache[e] ||
					(this.eraCache[e] = [k.utc(-40, 1, 1), k.utc(2017, 1, 1)].map((s) =>
						this.extract(s, n, "era"),
					)),
				this.eraCache[e]
			);
		});
	},
});
/** @line 1109 */
() => {
	const intl = { era: length };
	if (!this.eraCache[length]) {
		this.eraCache[length] = [DateTime.utc(-40, 1, 1), DateTime.utc(2017, 1, 1)].map((dt) =>
			this.extract(dt, intl, "era"),
		);
	}
	return this.eraCache[length];
};
/** @line 1109 */
() => {
	let n = { era: e };
	return (
		this.eraCache[e] ||
			(this.eraCache[e] = [k.utc(-40, 1, 1), k.utc(2017, 1, 1)].map((s) =>
				this.extract(s, n, "era"),
			)),
		this.eraCache[e]
	);
};
/** @line 1124 */
({
	method(dt, intlOpts, field) {
		const df = this.dtFormatter(dt, intlOpts),
			results = df.formatToParts(),
			matching = results.find((m) => m.type.toLowerCase() === field);
		return matching ? matching.value : null;
	},
});
/** @line 1124 */
({
	method(e, t, r) {
		let n = this.dtFormatter(e, t)
			.formatToParts()
			.find((e) => e.type.toLowerCase() === r);
		return n ? n.value : null;
	},
});
/** @line 1227 */
({
	method(s2) {
		if (s2) {
			const r = s2.match(/^utc(?:([+-]\d{1,2})(?::(\d{2}))?)?$/i);
			if (r) {
				return new _FixedOffsetZone(signedOffset(r[1], r[2]));
			}
		}
		return null;
	},
});
/** @line 1227 */
({
	method(e) {
		if (e) {
			let n = e.match(/^utc(?:([+-]\d{1,2})(?::(\d{2}))?)?$/i);
			if (n) return new t($e(n[1], n[2]));
		}
		return null;
	},
});
/** @line 1396 */
(function normalizeZone(input, defaultZone2) {
	if (isUndefined(input) || input === null) {
		return defaultZone2;
	} else if (input instanceof Zone) {
		return input;
	} else if (isString(input)) {
		const lowered = input.toLowerCase();
		if (lowered === "default") return defaultZone2;
		else if (lowered === "local" || lowered === "system") return SystemZone.instance;
		else if (lowered === "utc" || lowered === "gmt") return FixedOffsetZone.utcInstance;
		else return FixedOffsetZone.parseSpecifier(lowered) || IANAZone.create(input);
	} else if (isNumber(input)) {
		return FixedOffsetZone.instance(input);
	} else if (typeof input === "object" && "offset" in input && typeof input.offset === "function") {
		return input;
	} else {
		return new InvalidZone(input);
	}
});
/** @line 1396 */
(function R(t, e) {
	if (h(t) || t === null) return e;
	if (t instanceof Y) return t;
	if (Ms(t)) {
		let n = t.toLowerCase();
		return n === "default"
			? e
			: n === "local" || n === "system"
				? ye.instance
				: n === "utc" || n === "gmt"
					? I.utcInstance
					: I.parseSpecifier(n) || z.create(t);
	} else
		return H(t)
			? I.instance(t)
			: typeof t == "object" && "offset" in t && typeof t.offset == "function"
				? t
				: new xe(t);
});
/** @line 1396 */
(function ec(e, t) {
	if (ez(e) || null === e) return t;
	if (e instanceof q) return e;
	if ("string" == typeof e) {
		let r = e.toLowerCase();
		return "default" === r
			? t
			: "local" === r || "system" === r
				? A.instance
				: "utc" === r || "gmt" === r
					? el.utcInstance
					: el.parseSpecifier(r) || H.create(e);
	}
	if (eq(e)) return el.instance(e);
	if ("object" == typeof e && "offset" in e && "function" == typeof e.offset) return e;
	else return new eu(e);
});
/** @line 1466 */
(function parseDigits(str) {
	let value = parseInt(str, 10);
	if (isNaN(value)) {
		value = "";
		for (let i = 0; i < str.length; i++) {
			const code = str.charCodeAt(i);
			if (str[i].search(numberingSystems.hanidec) !== -1) {
				value += hanidecChars.indexOf(str[i]);
			} else {
				for (const key in numberingSystemsUTF16) {
					const [min, max] = numberingSystemsUTF16[key];
					if (code >= min && code <= max) {
						value += code - min;
					}
				}
			}
		}
		return parseInt(value, 10);
	} else {
		return value;
	}
});
/** @line 1466 */
(function ps(t) {
	let e = parseInt(t, 10);
	if (isNaN(e)) {
		e = "";
		for (let n = 0; n < t.length; n++) {
			let s = t.charCodeAt(n);
			if (t[n].search(ct.hanidec) !== -1) e += Ss.indexOf(t[n]);
			else
				for (let r in Ot) {
					let [i, a] = Ot[r];
					s >= i && s <= a && (e += s - i);
				}
		}
		return parseInt(e, 10);
	} else return e;
});
/** @line 1496 */
(function digitRegex({ numberingSystem }, append = "") {
	const ns = numberingSystem || "latn";
	let appendCache = digitRegexCache.get(ns);
	if (appendCache === void 0) {
		appendCache = /* @__PURE__ */ new Map();
		digitRegexCache.set(ns, appendCache);
	}
	let regex = appendCache.get(append);
	if (regex === void 0) {
		regex = new RegExp(`${numberingSystems[ns]}${append}`);
		appendCache.set(append, regex);
	}
	return regex;
});
/** @line 1496 */
(function V({ numberingSystem: t }, e = "") {
	let n = t || "latn",
		s = at.get(n);
	s === void 0 && ((s = new Map()), at.set(n, s));
	let r = s.get(e);
	return (r === void 0 && ((r = new RegExp(`${ct[n]}${e}`)), s.set(e, r)), r);
});
/** @line 1496 */
(function ey({ numberingSystem: e }, t = "") {
	let r = e || "latn",
		n = ef.get(r);
	void 0 === n && ((n = new Map()), ef.set(r, n));
	let i = n.get(t);
	return (void 0 === i && ((i = RegExp(`${eh[r]}${t}`)), n.set(t, i)), i);
});
/** @line 1710 */
(function dayOfWeek(year, month, day) {
	const d = new Date(Date.UTC(year, month - 1, day));
	if (year < 100 && year >= 0) {
		d.setUTCFullYear(d.getUTCFullYear() - 1900);
	}
	const js = d.getUTCDay();
	return js === 0 ? 7 : js;
});
/** @line 1710 */
(function ft(t, e, n) {
	let s = new Date(Date.UTC(t, e - 1, n));
	t < 100 && t >= 0 && s.setUTCFullYear(s.getUTCFullYear() - 1900);
	let r = s.getUTCDay();
	return r === 0 ? 7 : r;
});
/** @line 1710 */
(function eV(e, t, r) {
	let n = new Date(Date.UTC(e, t - 1, r));
	e < 100 && e >= 0 && n.setUTCFullYear(n.getUTCFullYear() - 1900);
	let i = n.getUTCDay();
	return 0 === i ? 7 : i;
});
/** @line 1726 */
(function uncomputeOrdinal(year, ordinal) {
	const table = isLeapYear(year) ? leapLadder : nonLeapLadder,
		month0 = table.findIndex((i) => i < ordinal),
		day = ordinal - table[month0];
	return { month: month0 + 1, day };
});
/** @line 1741 */
(function gregorianToWeek(gregObj, minDaysInFirstWeek = 4, startOfWeek = 1) {
	const { year, month, day } = gregObj,
		ordinal = computeOrdinal(year, month, day),
		weekday = isoWeekdayToLocal(dayOfWeek(year, month, day), startOfWeek);
	let weekNumber = Math.floor((ordinal - weekday + 14 - minDaysInFirstWeek) / 7),
		weekYear;
	if (weekNumber < 1) {
		weekYear = year - 1;
		weekNumber = weeksInWeekYear(weekYear, minDaysInFirstWeek, startOfWeek);
	} else if (weekNumber > weeksInWeekYear(year, minDaysInFirstWeek, startOfWeek)) {
		weekYear = year + 1;
		weekNumber = 1;
	} else {
		weekYear = year;
	}
	return { weekYear, weekNumber, weekday, ...timeObject(gregObj) };
});
/** @line 1741 */
(function Fe(t, e = 4, n = 1) {
	let { year: s, month: r, day: i } = t,
		a = pn(s, r, i),
		o = dt(ft(s, r, i), n),
		u = Math.floor((a - o + 14 - e) / 7),
		l;
	return (
		u < 1 ? ((l = s - 1), (u = ge(l, e, n))) : u > ge(s, e, n) ? ((l = s + 1), (u = 1)) : (l = s),
		{ weekYear: l, weekNumber: u, weekday: o, ...Ze(t) }
	);
});
/** @line 1741 */
(function eN(e, t = 4, r = 1) {
	let { year: n, month: i, day: s } = e,
		a = s + (eK(n) ? eD : eM)[i - 1],
		o = ex(eV(n, i, s), r),
		l = Math.floor((a - o + 14 - t) / 7),
		u;
	return (
		l < 1 ? (l = e3((u = n - 1), t, r)) : l > e3(n, t, r) ? ((u = n + 1), (l = 1)) : (u = n),
		{ weekYear: u, weekNumber: l, weekday: o, ...te(e) }
	);
});
/** @line 1762 */
(function weekToGregorian(weekData, minDaysInFirstWeek = 4, startOfWeek = 1) {
	const { weekYear, weekNumber, weekday } = weekData,
		weekdayOfJan4 = isoWeekdayToLocal(dayOfWeek(weekYear, 1, minDaysInFirstWeek), startOfWeek),
		yearInDays = daysInYear(weekYear);
	let ordinal = weekNumber * 7 + weekday - weekdayOfJan4 - 7 + minDaysInFirstWeek,
		year;
	if (ordinal < 1) {
		year = weekYear - 1;
		ordinal += daysInYear(year);
	} else if (ordinal > yearInDays) {
		year = weekYear + 1;
		ordinal -= daysInYear(weekYear);
	} else {
		year = weekYear;
	}
	const { month, day } = uncomputeOrdinal(year, ordinal);
	return { year, month, day, ...timeObject(weekData) };
});
/** @line 1762 */
(function bt(t, e = 4, n = 1) {
	let { weekYear: s, weekNumber: r, weekday: i } = t,
		a = dt(ft(s, 1, e), n),
		o = ee(s),
		u = r * 7 + i - a - 7 + e,
		l;
	u < 1 ? ((l = s - 1), (u += ee(l))) : u > o ? ((l = s + 1), (u -= ee(s))) : (l = s);
	let { month: f, day: m } = On(l, u);
	return { year: l, month: f, day: m, ...Ze(t) };
});
/** @line 1762 */
(function eF(e, t = 4, r = 1) {
	let { weekYear: n, weekNumber: i, weekday: s } = e,
		a = ex(eV(n, 1, t), r),
		o = eX(n),
		l = 7 * i + s - a - 7 + t,
		u;
	l < 1 ? (l += eX((u = n - 1))) : l > o ? ((u = n + 1), (l -= eX(n))) : (u = n);
	let { month: c, day: h } = eE(u, l);
	return { year: u, month: c, day: h, ...te(e) };
});
/** @line 1784 */
(function gregorianToOrdinal(gregData) {
	const { year, month, day } = gregData;
	const ordinal = computeOrdinal(year, month, day);
	return { year, ordinal, ...timeObject(gregData) };
});
/** @line 1784 */
(function Re(t) {
	let { year: e, month: n, day: s } = t,
		r = pn(e, n, s);
	return { year: e, ordinal: r, ...Ze(t) };
});
/** @line 1784 */
(function eC(e) {
	let { year: t, month: r, day: n } = e,
		i = n + (eK(t) ? eD : eM)[r - 1];
	return { year: t, ordinal: i, ...te(e) };
});
/** @line 1790 */
(function ordinalToGregorian(ordinalData) {
	const { year, ordinal } = ordinalData;
	const { month, day } = uncomputeOrdinal(year, ordinal);
	return { year, month, day, ...timeObject(ordinalData) };
});
/** @line 1790 */
(function Vt(t) {
	let { year: e, ordinal: n } = t,
		{ month: s, day: r } = On(e, n);
	return { year: e, month: s, day: r, ...Ze(t) };
});
/** @line 1802 */
(function usesLocalWeekValues(obj, loc) {
	const hasLocaleWeekData =
		!isUndefined(obj.localWeekday) ||
		!isUndefined(obj.localWeekNumber) ||
		!isUndefined(obj.localWeekYear);
	if (hasLocaleWeekData) {
		const hasIsoWeekData =
			!isUndefined(obj.weekday) || !isUndefined(obj.weekNumber) || !isUndefined(obj.weekYear);
		if (hasIsoWeekData) {
			throw new ConflictingSpecificationError(
				"Cannot mix locale-based week fields with ISO-based week fields",
			);
		}
		if (!isUndefined(obj.localWeekday)) obj.weekday = obj.localWeekday;
		if (!isUndefined(obj.localWeekNumber)) obj.weekNumber = obj.localWeekNumber;
		if (!isUndefined(obj.localWeekYear)) obj.weekYear = obj.localWeekYear;
		delete obj.localWeekday;
		delete obj.localWeekNumber;
		delete obj.localWeekYear;
		return {
			minDaysInFirstWeek: loc.getMinDaysInFirstWeek(),
			startOfWeek: loc.getStartOfWeek(),
		};
	} else {
		return { minDaysInFirstWeek: 4, startOfWeek: 1 };
	}
});
/** @line 1802 */
(function Ct(t, e) {
	if (!h(t.localWeekday) || !h(t.localWeekNumber) || !h(t.localWeekYear)) {
		if (!h(t.weekday) || !h(t.weekNumber) || !h(t.weekYear))
			throw new q("Cannot mix locale-based week fields with ISO-based week fields");
		return (
			h(t.localWeekday) || (t.weekday = t.localWeekday),
			h(t.localWeekNumber) || (t.weekNumber = t.localWeekNumber),
			h(t.localWeekYear) || (t.weekYear = t.localWeekYear),
			delete t.localWeekday,
			delete t.localWeekNumber,
			delete t.localWeekYear,
			{ minDaysInFirstWeek: e.getMinDaysInFirstWeek(), startOfWeek: e.getStartOfWeek() }
		);
	} else return { minDaysInFirstWeek: 4, startOfWeek: 1 };
});
/** @line 1802 */
(function eZ(e, t) {
	if (!(!ez(e.localWeekday) || !ez(e.localWeekNumber) || !ez(e.localWeekYear)))
		return { minDaysInFirstWeek: 4, startOfWeek: 1 };
	if (!ez(e.weekday) || !ez(e.weekNumber) || !ez(e.weekYear))
		throw new c("Cannot mix locale-based week fields with ISO-based week fields");
	return (
		ez(e.localWeekday) || (e.weekday = e.localWeekday),
		ez(e.localWeekNumber) || (e.weekNumber = e.localWeekNumber),
		ez(e.localWeekYear) || (e.weekYear = e.localWeekYear),
		delete e.localWeekday,
		delete e.localWeekNumber,
		delete e.localWeekYear,
		{ minDaysInFirstWeek: t.getMinDaysInFirstWeek(), startOfWeek: t.getStartOfWeek() }
	);
});
/** @line 1831 */
(function hasInvalidWeekData(obj, minDaysInFirstWeek = 4, startOfWeek = 1) {
	const validYear = isInteger(obj.weekYear),
		validWeek = integerBetween(
			obj.weekNumber,
			1,
			weeksInWeekYear(obj.weekYear, minDaysInFirstWeek, startOfWeek),
		),
		validWeekday = integerBetween(obj.weekday, 1, 7);
	if (!validYear) {
		return unitOutOfRange("weekYear", obj.weekYear);
	} else if (!validWeek) {
		return unitOutOfRange("week", obj.weekNumber);
	} else if (!validWeekday) {
		return unitOutOfRange("weekday", obj.weekday);
	} else return false;
});
/** @line 1831 */
(function vs(t, e = 4, n = 1) {
	let s = We(t.weekYear),
		r = F(t.weekNumber, 1, ge(t.weekYear, e, n)),
		i = F(t.weekday, 1, 7);
	return s
		? r
			? i
				? !1
				: x("weekday", t.weekday)
			: x("week", t.weekNumber)
		: x("weekYear", t.weekYear);
});
/** @line 1849 */
(function hasInvalidOrdinalData(obj) {
	const validYear = isInteger(obj.year),
		validOrdinal = integerBetween(obj.ordinal, 1, daysInYear(obj.year));
	if (!validYear) {
		return unitOutOfRange("year", obj.year);
	} else if (!validOrdinal) {
		return unitOutOfRange("ordinal", obj.ordinal);
	} else return false;
});
/** @line 1849 */
(function Ds(t) {
	let e = We(t.year),
		n = F(t.ordinal, 1, ee(t.year));
	return e ? (n ? !1 : x("ordinal", t.ordinal)) : x("year", t.year);
});
/** @line 1860 */
(function hasInvalidGregorianData(obj) {
	const validYear = isInteger(obj.year),
		validMonth = integerBetween(obj.month, 1, 12),
		validDay = integerBetween(obj.day, 1, daysInMonth(obj.year, obj.month));
	if (!validYear) {
		return unitOutOfRange("year", obj.year);
	} else if (!validMonth) {
		return unitOutOfRange("month", obj.month);
	} else if (!validDay) {
		return unitOutOfRange("day", obj.day);
	} else return false;
});
/** @line 1860 */
(function vn(t) {
	let e = We(t.year),
		n = F(t.month, 1, 12),
		s = F(t.day, 1, be(t.year, t.month));
	return e ? (n ? (s ? !1 : x("day", t.day)) : x("month", t.month)) : x("year", t.year);
});
/** @line 1860 */
(function eW(e) {
	let t = ej(e.year),
		r = eR(e.month, 1, 12),
		n = eR(e.day, 1, e0(e.year, e.month));
	return t ? (r ? !n && eI("day", e.day) : eI("month", e.month)) : eI("year", e.year);
});
/** @line 1874 */
(function hasInvalidTimeData(obj) {
	const { hour, minute, second, millisecond } = obj;
	const validHour =
			integerBetween(hour, 0, 23) ||
			(hour === 24 && minute === 0 && second === 0 && millisecond === 0),
		validMinute = integerBetween(minute, 0, 59),
		validSecond = integerBetween(second, 0, 59),
		validMillisecond = integerBetween(millisecond, 0, 999);
	if (!validHour) {
		return unitOutOfRange("hour", hour);
	} else if (!validMinute) {
		return unitOutOfRange("minute", minute);
	} else if (!validSecond) {
		return unitOutOfRange("second", second);
	} else if (!validMillisecond) {
		return unitOutOfRange("millisecond", millisecond);
	} else return false;
});
/** @line 1874 */
(function Dn(t) {
	let { hour: e, minute: n, second: s, millisecond: r } = t,
		i = F(e, 0, 23) || (e === 24 && n === 0 && s === 0 && r === 0),
		a = F(n, 0, 59),
		o = F(s, 0, 59),
		u = F(r, 0, 999);
	return i
		? a
			? o
				? u
					? !1
					: x("millisecond", r)
				: x("second", s)
			: x("minute", n)
		: x("hour", e);
});
/** @line 1874 */
(function eL(e) {
	let { hour: t, minute: r, second: n, millisecond: i } = e,
		s = eR(t, 0, 23) || (24 === t && 0 === r && 0 === n && 0 === i),
		a = eR(r, 0, 59),
		o = eR(n, 0, 59),
		l = eR(i, 0, 999);
	return s
		? a
			? o
				? !l && eI("millisecond", i)
				: eI("second", n)
			: eI("minute", r)
		: eI("hour", t);
});
/** @line 1936 */
(function hasLocaleWeekInfo() {
	try {
		return (
			typeof Intl !== "undefined" &&
			!!Intl.Locale &&
			("weekInfo" in Intl.Locale.prototype || "getWeekInfo" in Intl.Locale.prototype)
		);
	} catch (e) {
		return false;
	}
});
/** @line 1936 */
(function Nn() {
	try {
		return (
			typeof Intl < "u" &&
			!!Intl.Locale &&
			("weekInfo" in Intl.Locale.prototype || "getWeekInfo" in Intl.Locale.prototype)
		);
	} catch {
		return !1;
	}
});
/** @line 1936 */
(function eU() {
	try {
		return (
			"u" > typeof Intl &&
			!!Intl.Locale &&
			("weekInfo" in Intl.Locale.prototype || "getWeekInfo" in Intl.Locale.prototype)
		);
	} catch (e) {
		return !1;
	}
});
/** @line 1954 */
(function bestBy(arr, by, compare) {
	if (arr.length === 0) {
		return void 0;
	}
	return arr.reduce((best, next) => {
		const pair = [by(next), next];
		if (!best) {
			return pair;
		} else if (compare(best[0], pair[0]) === best[0]) {
			return best;
		} else {
			return pair;
		}
	}, null)[1];
});
/** @line 1954 */
(function Wt(t, e, n) {
	if (t.length !== 0)
		return t.reduce((s, r) => {
			let i = [e(r), r];
			return s && n(s[0], i[0]) === s[0] ? s : i;
		}, null)[1];
});
/** @line 1954 */
(function e_(e, t, r) {
	if (0 !== e.length)
		return e.reduce((e, n) => {
			let i = [t(n), n];
			return e && r(e[0], i[0]) === e[0] ? e : i;
		}, null)[1];
});
/** @line 1958 */
(best, next) => {
	const pair = [by(next), next];
	if (!best) {
		return pair;
	} else if (compare(best[0], pair[0]) === best[0]) {
		return best;
	} else {
		return pair;
	}
};
/** @line 1958 */
(s, r) => {
	let i = [e(r), r];
	return s && n(s[0], i[0]) === s[0] ? s : i;
};
/** @line 1981 */
(function validateWeekSettings(settings) {
	if (settings == null) {
		return null;
	} else if (typeof settings !== "object") {
		throw new InvalidArgumentError("Week settings must be an object");
	} else {
		if (
			!integerBetween(settings.firstDay, 1, 7) ||
			!integerBetween(settings.minimalDays, 1, 7) ||
			!Array.isArray(settings.weekend) ||
			settings.weekend.some((v) => !integerBetween(v, 1, 7))
		) {
			throw new InvalidArgumentError("Invalid week settings");
		}
		return {
			firstDay: settings.firstDay,
			minimalDays: settings.minimalDays,
			weekend: Array.from(settings.weekend),
		};
	}
});
/** @line 1981 */
(function ot(t) {
	if (t == null) return null;
	if (typeof t != "object") throw new v("Week settings must be an object");
	if (
		!F(t.firstDay, 1, 7) ||
		!F(t.minimalDays, 1, 7) ||
		!Array.isArray(t.weekend) ||
		t.weekend.some((e) => !F(e, 1, 7))
	)
		throw new v("Invalid week settings");
	return { firstDay: t.firstDay, minimalDays: t.minimalDays, weekend: Array.from(t.weekend) };
});
/** @line 1981 */
(function eH(e) {
	if (null == e) return null;
	if ("object" != typeof e) throw new d("Week settings must be an object");
	if (
		!eR(e.firstDay, 1, 7) ||
		!eR(e.minimalDays, 1, 7) ||
		!Array.isArray(e.weekend) ||
		e.weekend.some((e) => !eR(e, 1, 7))
	)
		throw new d("Invalid week settings");
	return { firstDay: e.firstDay, minimalDays: e.minimalDays, weekend: Array.from(e.weekend) };
});
/** @line 2014 */
(function padStart(input, n2 = 2) {
	const isNeg = input < 0;
	let padded;
	if (isNeg) {
		padded = "-" + ("" + -input).padStart(n2, "0");
	} else {
		padded = ("" + input).padStart(n2, "0");
	}
	return padded;
});
/** @line 2014 */
(function p(t, e = 2) {
	let n = t < 0,
		s;
	return (n ? (s = "-" + ("" + -t).padStart(e, "0")) : (s = ("" + t).padStart(e, "0")), s);
});
/** @line 2041 */
(function parseMillis(fraction) {
	if (isUndefined(fraction) || fraction === null || fraction === "") {
		return void 0;
	} else {
		const f = parseFloat("0." + fraction) * 1e3;
		return Math.floor(f);
	}
});
/** @line 2041 */
(function ht(t) {
	if (!(h(t) || t === null || t === "")) {
		let e = parseFloat("0." + t) * 1e3;
		return Math.floor(e);
	}
});
/** @line 2041 */
(function eB(e) {
	if (!ez(e) && null !== e && "" !== e) return Math.floor(1e3 * parseFloat("0." + e));
});
/** @line 2051 */
(function roundTo(number, digits, rounding = "round") {
	const factor = 10 ** digits;
	switch (rounding) {
		case "expand":
			return number > 0
				? Math.ceil(number * factor) / factor
				: Math.floor(number * factor) / factor;
		case "trunc":
			return Math.trunc(number * factor) / factor;
		case "round":
			return Math.round(number * factor) / factor;
		case "floor":
			return Math.floor(number * factor) / factor;
		case "ceil":
			return Math.ceil(number * factor) / factor;
		default:
			throw new RangeError(`Value rounding ${rounding} is out of range`);
	}
});
/** @line 2051 */
(function eQ(e, t, r = "round") {
	let n = 10 ** t;
	switch (r) {
		case "expand":
			return e > 0 ? Math.ceil(e * n) / n : Math.floor(e * n) / n;
		case "trunc":
			return Math.trunc(e * n) / n;
		case "round":
			return Math.round(e * n) / n;
		case "floor":
			return Math.floor(e * n) / n;
		case "ceil":
			return Math.ceil(e * n) / n;
		default:
			throw RangeError(`Value rounding ${r} is out of range`);
	}
});
/** @line 2081 */
(function daysInMonth(year, month) {
	const modMonth = floorMod(month - 1, 12) + 1,
		modYear = year + (month - modMonth) / 12;
	if (modMonth === 2) {
		return isLeapYear(modYear) ? 29 : 28;
	} else {
		return [31, null, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][modMonth - 1];
	}
});
/** @line 2081 */
(function be(t, e) {
	let n = xs(e - 1, 12) + 1,
		s = t + (e - n) / 12;
	return n === 2 ? (we(s) ? 29 : 28) : [31, null, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][n - 1];
});
/** @line 2081 */
(function e0(e, t) {
	var r;
	let n = (r = t - 1) - 12 * Math.floor(r / 12) + 1;
	return 2 === n
		? eK(e + (t - n) / 12)
			? 29
			: 28
		: [31, null, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][n - 1];
});
/** @line 2093 */
(function objToLocalTS(obj) {
	let d = Date.UTC(
		obj.year,
		obj.month - 1,
		obj.day,
		obj.hour,
		obj.minute,
		obj.second,
		obj.millisecond,
	);
	if (obj.year < 100 && obj.year >= 0) {
		d = new Date(d);
		d.setUTCFullYear(obj.year, obj.month - 1, obj.day);
	}
	return +d;
});
/** @line 2093 */
(function Le(t) {
	let e = Date.UTC(t.year, t.month - 1, t.day, t.hour, t.minute, t.second, t.millisecond);
	return (
		t.year < 100 &&
			t.year >= 0 &&
			((e = new Date(e)), e.setUTCFullYear(t.year, t.month - 1, t.day)),
		+e
	);
});
/** @line 2093 */
(function e1(e) {
	let t = Date.UTC(e.year, e.month - 1, e.day, e.hour, e.minute, e.second, e.millisecond);
	return (
		e.year < 100 && e.year >= 0 && (t = new Date(t)).setUTCFullYear(e.year, e.month - 1, e.day), +t
	);
});
/** @line 2121 */
(function weeksInWeekYear(weekYear, minDaysInFirstWeek = 4, startOfWeek = 1) {
	const weekOffset = firstWeekOffset(weekYear, minDaysInFirstWeek, startOfWeek);
	const weekOffsetNext = firstWeekOffset(weekYear + 1, minDaysInFirstWeek, startOfWeek);
	return (daysInYear(weekYear) - weekOffset + weekOffsetNext) / 7;
});
/** @line 2135 */
(function parseZoneInfo(ts, offsetFormat, locale, timeZone = null) {
	const date = new Date(ts),
		intlOpts = {
			hourCycle: "h23",
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit",
		};
	if (timeZone) {
		intlOpts.timeZone = timeZone;
	}
	const modified = { timeZoneName: offsetFormat, ...intlOpts };
	const parsed = new Intl.DateTimeFormat(locale, modified)
		.formatToParts(date)
		.find((m) => m.type.toLowerCase() === "timezonename");
	return parsed ? parsed.value : null;
});
/** @line 2135 */
(function In(t, e, n, s = null) {
	let r = new Date(t),
		i = {
			hourCycle: "h23",
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit",
		};
	s && (i.timeZone = s);
	let a = { timeZoneName: e, ...i },
		o = new Intl.DateTimeFormat(n, a)
			.formatToParts(r)
			.find((u) => u.type.toLowerCase() === "timezonename");
	return o ? o.value : null;
});
/** @line 2135 */
(function e6(e, t, r, n = null) {
	let i = new Date(e),
		s = {
			hourCycle: "h23",
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit",
		};
	n && (s.timeZone = n);
	let a = { timeZoneName: t, ...s },
		o = new Intl.DateTimeFormat(r, a)
			.formatToParts(i)
			.find((e) => "timezonename" === e.type.toLowerCase());
	return o ? o.value : null;
});
/** @line 2159 */
(function signedOffset(offHourStr, offMinuteStr) {
	let offHour = parseInt(offHourStr, 10);
	if (Number.isNaN(offHour)) {
		offHour = 0;
	}
	const offMin = parseInt(offMinuteStr, 10) || 0,
		offMinSigned = offHour < 0 || Object.is(offHour, -0) ? -offMin : offMin;
	return offHour * 60 + offMinSigned;
});
/** @line 2159 */
(function $e(t, e) {
	let n = parseInt(t, 10);
	Number.isNaN(n) && (n = 0);
	let s = parseInt(e, 10) || 0,
		r = n < 0 || Object.is(n, -0) ? -s : s;
	return n * 60 + r;
});
/** @line 2159 */
(function e5(e, t) {
	let r = parseInt(e, 10);
	Number.isNaN(r) && (r = 0);
	let n = parseInt(t, 10) || 0,
		i = r < 0 || Object.is(r, -0) ? -n : n;
	return 60 * r + i;
});
/** @line 2174 */
(function asNumber(value) {
	const numericValue = Number(value);
	if (typeof value === "boolean" || value === "" || !Number.isFinite(numericValue))
		throw new InvalidArgumentError(`Invalid unit value ${value}`);
	return numericValue;
});
/** @line 2174 */
(function En(t) {
	let e = Number(t);
	if (typeof t == "boolean" || t === "" || !Number.isFinite(e))
		throw new v(`Invalid unit value ${t}`);
	return e;
});
/** @line 2174 */
(function e9(e) {
	let t = Number(e);
	if ("boolean" == typeof e || "" === e || !Number.isFinite(t))
		throw new d(`Invalid unit value ${e}`);
	return t;
});
/** @line 2181 */
(function normalizeObject(obj, normalizer) {
	const normalized = {};
	for (const u in obj) {
		if (hasOwnProperty(obj, u)) {
			const v = obj[u];
			if (v === void 0 || v === null) continue;
			normalized[normalizer(u)] = asNumber(v);
		}
	}
	return normalized;
});
/** @line 2181 */
(function Ve(t, e) {
	let n = {};
	for (let s in t)
		if (ne(t, s)) {
			let r = t[s];
			if (r == null) continue;
			n[e(s)] = En(r);
		}
	return n;
});
/** @line 2181 */
(function e7(e, t) {
	let r = {};
	for (let n in e)
		if (eY(e, n)) {
			let i = e[n];
			if (null == i) continue;
			r[t(n)] = e9(i);
		}
	return r;
});
/** @line 2200 */
(function formatOffset(offset2, format) {
	const hours = Math.trunc(Math.abs(offset2 / 60)),
		minutes = Math.trunc(Math.abs(offset2 % 60)),
		sign = offset2 >= 0 ? "+" : "-";
	switch (format) {
		case "short":
			return `${sign}${padStart(hours, 2)}:${padStart(minutes, 2)}`;
		case "narrow":
			return `${sign}${hours}${minutes > 0 ? `:${minutes}` : ""}`;
		case "techie":
			return `${sign}${padStart(hours, 2)}${padStart(minutes, 2)}`;
		default:
			throw new RangeError(`Value format ${format} is out of range for property format`);
	}
});
/** @line 2200 */
(function e8(e, t) {
	let r = Math.trunc(Math.abs(e / 60)),
		n = Math.trunc(Math.abs(e % 60)),
		i = e >= 0 ? "+" : "-";
	switch (t) {
		case "short":
			return `${i}${eP(r, 2)}:${eP(n, 2)}`;
		case "narrow":
			return `${i}${r}${n > 0 ? `:${n}` : ""}`;
		case "techie":
			return `${i}${eP(r, 2)}${eP(n, 2)}`;
		default:
			throw RangeError(`Value format ${t} is out of range for property format`);
	}
});
/** @line 2257 */
(function months(length) {
	switch (length) {
		case "narrow":
			return [...monthsNarrow];
		case "short":
			return [...monthsShort];
		case "long":
			return [...monthsLong];
		case "numeric":
			return ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];
		case "2-digit":
			return ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
		default:
			return null;
	}
});
/** @line 2288 */
(function weekdays(length) {
	switch (length) {
		case "narrow":
			return [...weekdaysNarrow];
		case "short":
			return [...weekdaysShort];
		case "long":
			return [...weekdaysLong];
		case "numeric":
			return ["1", "2", "3", "4", "5", "6", "7"];
		default:
			return null;
	}
});
/** @line 2311 */
(function eras(length) {
	switch (length) {
		case "narrow":
			return [...erasNarrow];
		case "short":
			return [...erasShort];
		case "long":
			return [...erasLong];
		default:
			return null;
	}
});
/** @line 2340 */
(function formatRelativeTime(unit, count, numeric = "always", narrow = false) {
	const units = {
		years: ["year", "yr."],
		quarters: ["quarter", "qtr."],
		months: ["month", "mo."],
		weeks: ["week", "wk."],
		days: ["day", "day", "days"],
		hours: ["hour", "hr."],
		minutes: ["minute", "min."],
		seconds: ["second", "sec."],
	};
	const lastable = ["hours", "minutes", "seconds"].indexOf(unit) === -1;
	if (numeric === "auto" && lastable) {
		const isDay = unit === "days";
		switch (count) {
			case 1:
				return isDay ? "tomorrow" : `next ${units[unit][0]}`;
			case -1:
				return isDay ? "yesterday" : `last ${units[unit][0]}`;
			case 0:
				return isDay ? "today" : `this ${units[unit][0]}`;
		}
	}
	const isInPast = Object.is(count, -0) || count < 0,
		fmtValue = Math.abs(count),
		singular = fmtValue === 1,
		lilUnits = units[unit],
		fmtUnit = narrow
			? singular
				? lilUnits[1]
				: lilUnits[2] || lilUnits[1]
			: singular
				? units[unit][0]
				: unit;
	return isInPast ? `${fmtValue} ${fmtUnit} ago` : `in ${fmtValue} ${fmtUnit}`;
});
/** @line 2340 */
(function Us(t, e, n = "always", s = !1) {
	let r = {
			years: ["year", "yr."],
			quarters: ["quarter", "qtr."],
			months: ["month", "mo."],
			weeks: ["week", "wk."],
			days: ["day", "day", "days"],
			hours: ["hour", "hr."],
			minutes: ["minute", "min."],
			seconds: ["second", "sec."],
		},
		i = ["hours", "minutes", "seconds"].indexOf(t) === -1;
	if (n === "auto" && i) {
		let m = t === "days";
		switch (e) {
			case 1:
				return m ? "tomorrow" : `next ${r[t][0]}`;
			case -1:
				return m ? "yesterday" : `last ${r[t][0]}`;
			case 0:
				return m ? "today" : `this ${r[t][0]}`;
		}
	}
	let a = Object.is(e, -0) || e < 0,
		o = Math.abs(e),
		u = o === 1,
		l = r[t],
		f = s ? (u ? l[1] : l[2] || l[1]) : u ? r[t][0] : t;
	return a ? `${o} ${f} ago` : `in ${o} ${f}`;
});
/** @line 2380 */
(function stringifyTokens(splits, tokenToString) {
	let s2 = "";
	for (const token of splits) {
		if (token.literal) {
			s2 += token.val;
		} else {
			s2 += tokenToString(token.val);
		}
	}
	return s2;
});
/** @line 2380 */
(function $t(t, e) {
	let n = "";
	for (let s of t) s.literal ? (n += s.val) : (n += e(s.val));
	return n;
});
/** @line 2424 */
({
	method(fmt) {
		let current = null,
			currentFull = "",
			bracketed = false;
		const splits = [];
		for (let i = 0; i < fmt.length; i++) {
			const c = fmt.charAt(i);
			if (c === "'") {
				if (currentFull.length > 0 || bracketed) {
					splits.push({
						literal: bracketed || /^\s+$/.test(currentFull),
						val: currentFull === "" ? "'" : currentFull,
					});
				}
				current = null;
				currentFull = "";
				bracketed = !bracketed;
			} else if (bracketed) {
				currentFull += c;
			} else if (c === current) {
				currentFull += c;
			} else {
				if (currentFull.length > 0) {
					splits.push({ literal: /^\s+$/.test(currentFull), val: currentFull });
				}
				currentFull = c;
				current = c;
			}
		}
		if (currentFull.length > 0) {
			splits.push({ literal: bracketed || /^\s+$/.test(currentFull), val: currentFull });
		}
		return splits;
	},
});
/** @line 2424 */
({
	method(e) {
		let n = null,
			s = "",
			r = !1,
			i = [];
		for (let a = 0; a < e.length; a++) {
			let o = e.charAt(a);
			o === "'"
				? ((s.length > 0 || r) &&
						i.push({ literal: r || /^\s+$/.test(s), val: s === "" ? "'" : s }),
					(n = null),
					(s = ""),
					(r = !r))
				: r || o === n
					? (s += o)
					: (s.length > 0 && i.push({ literal: /^\s+$/.test(s), val: s }), (s = o), (n = o));
		}
		return (s.length > 0 && i.push({ literal: r || /^\s+$/.test(s), val: s }), i);
	},
});
/** @line 2424 */
({
	method(e) {
		let t = null,
			r = "",
			n = !1,
			i = [];
		for (let s = 0; s < e.length; s++) {
			let a = e.charAt(s);
			"'" === a
				? ((r.length > 0 || n) &&
						i.push({ literal: n || /^\s+$/.test(r), val: "" === r ? "'" : r }),
					(t = null),
					(r = ""),
					(n = !n))
				: n || a === t
					? (r += a)
					: (r.length > 0 && i.push({ literal: /^\s+$/.test(r), val: r }), (r = a), (t = a));
		}
		return (r.length > 0 && i.push({ literal: n || /^\s+$/.test(r), val: r }), i);
	},
});
/** @line 2475 */
({
	method(dt, opts) {
		if (this.systemLoc === null) {
			this.systemLoc = this.loc.redefaultToSystem();
		}
		const df = this.systemLoc.dtFormatter(dt, { ...this.opts, ...opts });
		return df.format();
	},
});
/** @line 2475 */
({
	method(e, n) {
		return (
			this.systemLoc === null && (this.systemLoc = this.loc.redefaultToSystem()),
			this.systemLoc.dtFormatter(e, { ...this.opts, ...n }).format()
		);
	},
});
/** @line 2475 */
({
	method(e, t) {
		return (
			null === this.systemLoc && (this.systemLoc = this.loc.redefaultToSystem()),
			this.systemLoc.dtFormatter(e, { ...this.opts, ...t }).format()
		);
	},
});
/** @line 2504 */
({
	method(n2, p = 0, signDisplay = void 0) {
		if (this.opts.forceSimple) {
			return padStart(n2, p);
		}
		const opts = { ...this.opts };
		if (p > 0) {
			opts.padTo = p;
		}
		if (signDisplay) {
			opts.signDisplay = signDisplay;
		}
		return this.loc.numberFormatter(opts).format(n2);
	},
});
/** @line 2504 */
({
	method(e, n = 0, s = void 0) {
		if (this.opts.forceSimple) return p(e, n);
		let r = { ...this.opts };
		return (
			n > 0 && (r.padTo = n), s && (r.signDisplay = s), this.loc.numberFormatter(r).format(e)
		);
	},
});
/** @line 2522 */
({
	method(dt, fmt) {
		const knownEnglish = this.loc.listingMode() === "en",
			useDateTimeFormatter = this.loc.outputCalendar && this.loc.outputCalendar !== "gregory",
			string = (opts, extract) => this.loc.extract(dt, opts, extract),
			formatOffset2 = (opts) => {
				if (dt.isOffsetFixed && dt.offset === 0 && opts.allowZ) {
					return "Z";
				}
				return dt.isValid ? dt.zone.formatOffset(dt.ts, opts.format) : "";
			},
			meridiem = () =>
				knownEnglish
					? meridiemForDateTime(dt)
					: string({ hour: "numeric", hourCycle: "h12" }, "dayperiod"),
			month = (length, standalone) =>
				knownEnglish
					? monthForDateTime(dt, length)
					: string(standalone ? { month: length } : { month: length, day: "numeric" }, "month"),
			weekday = (length, standalone) =>
				knownEnglish
					? weekdayForDateTime(dt, length)
					: string(
							standalone ? { weekday: length } : { weekday: length, month: "long", day: "numeric" },
							"weekday",
						),
			maybeMacro = (token) => {
				const formatOpts = _Formatter.macroTokenToFormatOpts(token);
				if (formatOpts) {
					return this.formatWithSystemDefault(dt, formatOpts);
				} else {
					return token;
				}
			},
			era = (length) =>
				knownEnglish ? eraForDateTime(dt, length) : string({ era: length }, "era"),
			tokenToString = (token) => {
				switch (token) {
					// ms
					case "S":
						return this.num(dt.millisecond);
					case "u":
					// falls through
					case "SSS":
						return this.num(dt.millisecond, 3);
					// seconds
					case "s":
						return this.num(dt.second);
					case "ss":
						return this.num(dt.second, 2);
					// fractional seconds
					case "uu":
						return this.num(Math.floor(dt.millisecond / 10), 2);
					case "uuu":
						return this.num(Math.floor(dt.millisecond / 100));
					// minutes
					case "m":
						return this.num(dt.minute);
					case "mm":
						return this.num(dt.minute, 2);
					// hours
					case "h":
						return this.num(dt.hour % 12 === 0 ? 12 : dt.hour % 12);
					case "hh":
						return this.num(dt.hour % 12 === 0 ? 12 : dt.hour % 12, 2);
					case "H":
						return this.num(dt.hour);
					case "HH":
						return this.num(dt.hour, 2);
					// offset
					case "Z":
						return formatOffset2({ format: "narrow", allowZ: this.opts.allowZ });
					case "ZZ":
						return formatOffset2({ format: "short", allowZ: this.opts.allowZ });
					case "ZZZ":
						return formatOffset2({ format: "techie", allowZ: this.opts.allowZ });
					case "ZZZZ":
						return dt.zone.offsetName(dt.ts, { format: "short", locale: this.loc.locale });
					case "ZZZZZ":
						return dt.zone.offsetName(dt.ts, { format: "long", locale: this.loc.locale });
					// zone
					case "z":
						return dt.zoneName;
					// meridiems
					case "a":
						return meridiem();
					// dates
					case "d":
						return useDateTimeFormatter ? string({ day: "numeric" }, "day") : this.num(dt.day);
					case "dd":
						return useDateTimeFormatter ? string({ day: "2-digit" }, "day") : this.num(dt.day, 2);
					// weekdays - standalone
					case "c":
						return this.num(dt.weekday);
					case "ccc":
						return weekday("short", true);
					case "cccc":
						return weekday("long", true);
					case "ccccc":
						return weekday("narrow", true);
					// weekdays - format
					case "E":
						return this.num(dt.weekday);
					case "EEE":
						return weekday("short", false);
					case "EEEE":
						return weekday("long", false);
					case "EEEEE":
						return weekday("narrow", false);
					// months - standalone
					case "L":
						return useDateTimeFormatter
							? string({ month: "numeric", day: "numeric" }, "month")
							: this.num(dt.month);
					case "LL":
						return useDateTimeFormatter
							? string({ month: "2-digit", day: "numeric" }, "month")
							: this.num(dt.month, 2);
					case "LLL":
						return month("short", true);
					case "LLLL":
						return month("long", true);
					case "LLLLL":
						return month("narrow", true);
					// months - format
					case "M":
						return useDateTimeFormatter
							? string({ month: "numeric" }, "month")
							: this.num(dt.month);
					case "MM":
						return useDateTimeFormatter
							? string({ month: "2-digit" }, "month")
							: this.num(dt.month, 2);
					case "MMM":
						return month("short", false);
					case "MMMM":
						return month("long", false);
					case "MMMMM":
						return month("narrow", false);
					// years
					case "y":
						return useDateTimeFormatter ? string({ year: "numeric" }, "year") : this.num(dt.year);
					case "yy":
						return useDateTimeFormatter
							? string({ year: "2-digit" }, "year")
							: this.num(dt.year.toString().slice(-2), 2);
					case "yyyy":
						return useDateTimeFormatter
							? string({ year: "numeric" }, "year")
							: this.num(dt.year, 4);
					case "yyyyyy":
						return useDateTimeFormatter
							? string({ year: "numeric" }, "year")
							: this.num(dt.year, 6);
					// eras
					case "G":
						return era("short");
					case "GG":
						return era("long");
					case "GGGGG":
						return era("narrow");
					case "kk":
						return this.num(dt.weekYear.toString().slice(-2), 2);
					case "kkkk":
						return this.num(dt.weekYear, 4);
					case "W":
						return this.num(dt.weekNumber);
					case "WW":
						return this.num(dt.weekNumber, 2);
					case "n":
						return this.num(dt.localWeekNumber);
					case "nn":
						return this.num(dt.localWeekNumber, 2);
					case "ii":
						return this.num(dt.localWeekYear.toString().slice(-2), 2);
					case "iiii":
						return this.num(dt.localWeekYear, 4);
					case "o":
						return this.num(dt.ordinal);
					case "ooo":
						return this.num(dt.ordinal, 3);
					case "q":
						return this.num(dt.quarter);
					case "qq":
						return this.num(dt.quarter, 2);
					case "X":
						return this.num(Math.floor(dt.ts / 1e3));
					case "x":
						return this.num(dt.ts);
					default:
						return maybeMacro(token);
				}
			};
		return stringifyTokens(_Formatter.parseFormat(fmt), tokenToString);
	},
});
/** @line 2522 */
({
	method(e, n) {
		let s = this.loc.listingMode() === "en",
			r = this.loc.outputCalendar && this.loc.outputCalendar !== "gregory",
			i = (d, S) => this.loc.extract(e, d, S),
			a = (d) =>
				e.isOffsetFixed && e.offset === 0 && d.allowZ
					? "Z"
					: e.isValid
						? e.zone.formatOffset(e.ts, d.format)
						: "",
			o = () => (s ? $s(e) : i({ hour: "numeric", hourCycle: "h12" }, "dayperiod")),
			u = (d, S) => (s ? As(e, d) : i(S ? { month: d } : { month: d, day: "numeric" }, "month")),
			l = (d, S) =>
				s
					? Zs(e, d)
					: i(S ? { weekday: d } : { weekday: d, month: "long", day: "numeric" }, "weekday"),
			f = (d) => {
				let S = t.macroTokenToFormatOpts(d);
				return S ? this.formatWithSystemDefault(e, S) : d;
			},
			m = (d) => (s ? zs(e, d) : i({ era: d }, "era")),
			g = (d) => {
				switch (d) {
					case "S":
						return this.num(e.millisecond);
					case "u":
					case "SSS":
						return this.num(e.millisecond, 3);
					case "s":
						return this.num(e.second);
					case "ss":
						return this.num(e.second, 2);
					case "uu":
						return this.num(Math.floor(e.millisecond / 10), 2);
					case "uuu":
						return this.num(Math.floor(e.millisecond / 100));
					case "m":
						return this.num(e.minute);
					case "mm":
						return this.num(e.minute, 2);
					case "h":
						return this.num(e.hour % 12 === 0 ? 12 : e.hour % 12);
					case "hh":
						return this.num(e.hour % 12 === 0 ? 12 : e.hour % 12, 2);
					case "H":
						return this.num(e.hour);
					case "HH":
						return this.num(e.hour, 2);
					case "Z":
						return a({ format: "narrow", allowZ: this.opts.allowZ });
					case "ZZ":
						return a({ format: "short", allowZ: this.opts.allowZ });
					case "ZZZ":
						return a({ format: "techie", allowZ: this.opts.allowZ });
					case "ZZZZ":
						return e.zone.offsetName(e.ts, { format: "short", locale: this.loc.locale });
					case "ZZZZZ":
						return e.zone.offsetName(e.ts, { format: "long", locale: this.loc.locale });
					case "z":
						return e.zoneName;
					case "a":
						return o();
					case "d":
						return r ? i({ day: "numeric" }, "day") : this.num(e.day);
					case "dd":
						return r ? i({ day: "2-digit" }, "day") : this.num(e.day, 2);
					case "c":
						return this.num(e.weekday);
					case "ccc":
						return l("short", !0);
					case "cccc":
						return l("long", !0);
					case "ccccc":
						return l("narrow", !0);
					case "E":
						return this.num(e.weekday);
					case "EEE":
						return l("short", !1);
					case "EEEE":
						return l("long", !1);
					case "EEEEE":
						return l("narrow", !1);
					case "L":
						return r ? i({ month: "numeric", day: "numeric" }, "month") : this.num(e.month);
					case "LL":
						return r ? i({ month: "2-digit", day: "numeric" }, "month") : this.num(e.month, 2);
					case "LLL":
						return u("short", !0);
					case "LLLL":
						return u("long", !0);
					case "LLLLL":
						return u("narrow", !0);
					case "M":
						return r ? i({ month: "numeric" }, "month") : this.num(e.month);
					case "MM":
						return r ? i({ month: "2-digit" }, "month") : this.num(e.month, 2);
					case "MMM":
						return u("short", !1);
					case "MMMM":
						return u("long", !1);
					case "MMMMM":
						return u("narrow", !1);
					case "y":
						return r ? i({ year: "numeric" }, "year") : this.num(e.year);
					case "yy":
						return r ? i({ year: "2-digit" }, "year") : this.num(e.year.toString().slice(-2), 2);
					case "yyyy":
						return r ? i({ year: "numeric" }, "year") : this.num(e.year, 4);
					case "yyyyyy":
						return r ? i({ year: "numeric" }, "year") : this.num(e.year, 6);
					case "G":
						return m("short");
					case "GG":
						return m("long");
					case "GGGGG":
						return m("narrow");
					case "kk":
						return this.num(e.weekYear.toString().slice(-2), 2);
					case "kkkk":
						return this.num(e.weekYear, 4);
					case "W":
						return this.num(e.weekNumber);
					case "WW":
						return this.num(e.weekNumber, 2);
					case "n":
						return this.num(e.localWeekNumber);
					case "nn":
						return this.num(e.localWeekNumber, 2);
					case "ii":
						return this.num(e.localWeekYear.toString().slice(-2), 2);
					case "iiii":
						return this.num(e.localWeekYear, 4);
					case "o":
						return this.num(e.ordinal);
					case "ooo":
						return this.num(e.ordinal, 3);
					case "q":
						return this.num(e.quarter);
					case "qq":
						return this.num(e.quarter, 2);
					case "X":
						return this.num(Math.floor(e.ts / 1e3));
					case "x":
						return this.num(e.ts);
					default:
						return f(d);
				}
			};
		return $t(t.parseFormat(n), g);
	},
});
/** @line 2526 */
(opts) => {
	if (dt.isOffsetFixed && dt.offset === 0 && opts.allowZ) {
		return "Z";
	}
	return dt.isValid ? dt.zone.formatOffset(dt.ts, opts.format) : "";
};
/** @line 2526 */
(d) =>
	e.isOffsetFixed && e.offset === 0 && d.allowZ
		? "Z"
		: e.isValid
			? e.zone.formatOffset(e.ts, d.format)
			: "";
/** @line 2526 */
(e) =>
	t.isOffsetFixed && 0 === t.offset && e.allowZ
		? "Z"
		: t.isValid
			? t.zone.formatOffset(t.ts, e.format)
			: "";
/** @line 2558 */
(token) => {
	switch (token) {
		// ms
		case "S":
			return this.num(dt.millisecond);
		case "u":
		// falls through
		case "SSS":
			return this.num(dt.millisecond, 3);
		// seconds
		case "s":
			return this.num(dt.second);
		case "ss":
			return this.num(dt.second, 2);
		// fractional seconds
		case "uu":
			return this.num(Math.floor(dt.millisecond / 10), 2);
		case "uuu":
			return this.num(Math.floor(dt.millisecond / 100));
		// minutes
		case "m":
			return this.num(dt.minute);
		case "mm":
			return this.num(dt.minute, 2);
		// hours
		case "h":
			return this.num(dt.hour % 12 === 0 ? 12 : dt.hour % 12);
		case "hh":
			return this.num(dt.hour % 12 === 0 ? 12 : dt.hour % 12, 2);
		case "H":
			return this.num(dt.hour);
		case "HH":
			return this.num(dt.hour, 2);
		// offset
		case "Z":
			return formatOffset2({ format: "narrow", allowZ: this.opts.allowZ });
		case "ZZ":
			return formatOffset2({ format: "short", allowZ: this.opts.allowZ });
		case "ZZZ":
			return formatOffset2({ format: "techie", allowZ: this.opts.allowZ });
		case "ZZZZ":
			return dt.zone.offsetName(dt.ts, { format: "short", locale: this.loc.locale });
		case "ZZZZZ":
			return dt.zone.offsetName(dt.ts, { format: "long", locale: this.loc.locale });
		// zone
		case "z":
			return dt.zoneName;
		// meridiems
		case "a":
			return meridiem();
		// dates
		case "d":
			return useDateTimeFormatter ? string({ day: "numeric" }, "day") : this.num(dt.day);
		case "dd":
			return useDateTimeFormatter ? string({ day: "2-digit" }, "day") : this.num(dt.day, 2);
		// weekdays - standalone
		case "c":
			return this.num(dt.weekday);
		case "ccc":
			return weekday("short", true);
		case "cccc":
			return weekday("long", true);
		case "ccccc":
			return weekday("narrow", true);
		// weekdays - format
		case "E":
			return this.num(dt.weekday);
		case "EEE":
			return weekday("short", false);
		case "EEEE":
			return weekday("long", false);
		case "EEEEE":
			return weekday("narrow", false);
		// months - standalone
		case "L":
			return useDateTimeFormatter
				? string({ month: "numeric", day: "numeric" }, "month")
				: this.num(dt.month);
		case "LL":
			return useDateTimeFormatter
				? string({ month: "2-digit", day: "numeric" }, "month")
				: this.num(dt.month, 2);
		case "LLL":
			return month("short", true);
		case "LLLL":
			return month("long", true);
		case "LLLLL":
			return month("narrow", true);
		// months - format
		case "M":
			return useDateTimeFormatter ? string({ month: "numeric" }, "month") : this.num(dt.month);
		case "MM":
			return useDateTimeFormatter ? string({ month: "2-digit" }, "month") : this.num(dt.month, 2);
		case "MMM":
			return month("short", false);
		case "MMMM":
			return month("long", false);
		case "MMMMM":
			return month("narrow", false);
		// years
		case "y":
			return useDateTimeFormatter ? string({ year: "numeric" }, "year") : this.num(dt.year);
		case "yy":
			return useDateTimeFormatter
				? string({ year: "2-digit" }, "year")
				: this.num(dt.year.toString().slice(-2), 2);
		case "yyyy":
			return useDateTimeFormatter ? string({ year: "numeric" }, "year") : this.num(dt.year, 4);
		case "yyyyyy":
			return useDateTimeFormatter ? string({ year: "numeric" }, "year") : this.num(dt.year, 6);
		// eras
		case "G":
			return era("short");
		case "GG":
			return era("long");
		case "GGGGG":
			return era("narrow");
		case "kk":
			return this.num(dt.weekYear.toString().slice(-2), 2);
		case "kkkk":
			return this.num(dt.weekYear, 4);
		case "W":
			return this.num(dt.weekNumber);
		case "WW":
			return this.num(dt.weekNumber, 2);
		case "n":
			return this.num(dt.localWeekNumber);
		case "nn":
			return this.num(dt.localWeekNumber, 2);
		case "ii":
			return this.num(dt.localWeekYear.toString().slice(-2), 2);
		case "iiii":
			return this.num(dt.localWeekYear, 4);
		case "o":
			return this.num(dt.ordinal);
		case "ooo":
			return this.num(dt.ordinal, 3);
		case "q":
			return this.num(dt.quarter);
		case "qq":
			return this.num(dt.quarter, 2);
		case "X":
			return this.num(Math.floor(dt.ts / 1e3));
		case "x":
			return this.num(dt.ts);
		default:
			return maybeMacro(token);
	}
};
/** @line 2558 */
(d) => {
	switch (d) {
		case "S":
			return this.num(e.millisecond);
		case "u":
		case "SSS":
			return this.num(e.millisecond, 3);
		case "s":
			return this.num(e.second);
		case "ss":
			return this.num(e.second, 2);
		case "uu":
			return this.num(Math.floor(e.millisecond / 10), 2);
		case "uuu":
			return this.num(Math.floor(e.millisecond / 100));
		case "m":
			return this.num(e.minute);
		case "mm":
			return this.num(e.minute, 2);
		case "h":
			return this.num(e.hour % 12 === 0 ? 12 : e.hour % 12);
		case "hh":
			return this.num(e.hour % 12 === 0 ? 12 : e.hour % 12, 2);
		case "H":
			return this.num(e.hour);
		case "HH":
			return this.num(e.hour, 2);
		case "Z":
			return a({ format: "narrow", allowZ: this.opts.allowZ });
		case "ZZ":
			return a({ format: "short", allowZ: this.opts.allowZ });
		case "ZZZ":
			return a({ format: "techie", allowZ: this.opts.allowZ });
		case "ZZZZ":
			return e.zone.offsetName(e.ts, { format: "short", locale: this.loc.locale });
		case "ZZZZZ":
			return e.zone.offsetName(e.ts, { format: "long", locale: this.loc.locale });
		case "z":
			return e.zoneName;
		case "a":
			return o();
		case "d":
			return r ? i({ day: "numeric" }, "day") : this.num(e.day);
		case "dd":
			return r ? i({ day: "2-digit" }, "day") : this.num(e.day, 2);
		case "c":
			return this.num(e.weekday);
		case "ccc":
			return l("short", !0);
		case "cccc":
			return l("long", !0);
		case "ccccc":
			return l("narrow", !0);
		case "E":
			return this.num(e.weekday);
		case "EEE":
			return l("short", !1);
		case "EEEE":
			return l("long", !1);
		case "EEEEE":
			return l("narrow", !1);
		case "L":
			return r ? i({ month: "numeric", day: "numeric" }, "month") : this.num(e.month);
		case "LL":
			return r ? i({ month: "2-digit", day: "numeric" }, "month") : this.num(e.month, 2);
		case "LLL":
			return u("short", !0);
		case "LLLL":
			return u("long", !0);
		case "LLLLL":
			return u("narrow", !0);
		case "M":
			return r ? i({ month: "numeric" }, "month") : this.num(e.month);
		case "MM":
			return r ? i({ month: "2-digit" }, "month") : this.num(e.month, 2);
		case "MMM":
			return u("short", !1);
		case "MMMM":
			return u("long", !1);
		case "MMMMM":
			return u("narrow", !1);
		case "y":
			return r ? i({ year: "numeric" }, "year") : this.num(e.year);
		case "yy":
			return r ? i({ year: "2-digit" }, "year") : this.num(e.year.toString().slice(-2), 2);
		case "yyyy":
			return r ? i({ year: "numeric" }, "year") : this.num(e.year, 4);
		case "yyyyyy":
			return r ? i({ year: "numeric" }, "year") : this.num(e.year, 6);
		case "G":
			return m("short");
		case "GG":
			return m("long");
		case "GGGGG":
			return m("narrow");
		case "kk":
			return this.num(e.weekYear.toString().slice(-2), 2);
		case "kkkk":
			return this.num(e.weekYear, 4);
		case "W":
			return this.num(e.weekNumber);
		case "WW":
			return this.num(e.weekNumber, 2);
		case "n":
			return this.num(e.localWeekNumber);
		case "nn":
			return this.num(e.localWeekNumber, 2);
		case "ii":
			return this.num(e.localWeekYear.toString().slice(-2), 2);
		case "iiii":
			return this.num(e.localWeekYear, 4);
		case "o":
			return this.num(e.ordinal);
		case "ooo":
			return this.num(e.ordinal, 3);
		case "q":
			return this.num(e.quarter);
		case "qq":
			return this.num(e.quarter, 2);
		case "X":
			return this.num(Math.floor(e.ts / 1e3));
		case "x":
			return this.num(e.ts);
		default:
			return f(d);
	}
};
/** @line 2558 */
(e) => {
	switch (e) {
		case "S":
			return this.num(t.millisecond);
		case "u":
		case "SSS":
			return this.num(t.millisecond, 3);
		case "s":
			return this.num(t.second);
		case "ss":
			return this.num(t.second, 2);
		case "uu":
			return this.num(Math.floor(t.millisecond / 10), 2);
		case "uuu":
			return this.num(Math.floor(t.millisecond / 100));
		case "m":
			return this.num(t.minute);
		case "mm":
			return this.num(t.minute, 2);
		case "h":
			return this.num(t.hour % 12 == 0 ? 12 : t.hour % 12);
		case "hh":
			return this.num(t.hour % 12 == 0 ? 12 : t.hour % 12, 2);
		case "H":
			return this.num(t.hour);
		case "HH":
			return this.num(t.hour, 2);
		case "Z":
			return a({ format: "narrow", allowZ: this.opts.allowZ });
		case "ZZ":
			return a({ format: "short", allowZ: this.opts.allowZ });
		case "ZZZ":
			return a({ format: "techie", allowZ: this.opts.allowZ });
		case "ZZZZ":
			return t.zone.offsetName(t.ts, { format: "short", locale: this.loc.locale });
		case "ZZZZZ":
			return t.zone.offsetName(t.ts, { format: "long", locale: this.loc.locale });
		case "z":
			return t.zoneName;
		case "a":
			return n ? tu[t.hour < 12 ? 0 : 1] : s({ hour: "numeric", hourCycle: "h12" }, "dayperiod");
		case "d":
			return i ? s({ day: "numeric" }, "day") : this.num(t.day);
		case "dd":
			return i ? s({ day: "2-digit" }, "day") : this.num(t.day, 2);
		case "c":
		case "E":
			return this.num(t.weekday);
		case "ccc":
			return l("short", !0);
		case "cccc":
			return l("long", !0);
		case "ccccc":
			return l("narrow", !0);
		case "EEE":
			return l("short", !1);
		case "EEEE":
			return l("long", !1);
		case "EEEEE":
			return l("narrow", !1);
		case "L":
			return i ? s({ month: "numeric", day: "numeric" }, "month") : this.num(t.month);
		case "LL":
			return i ? s({ month: "2-digit", day: "numeric" }, "month") : this.num(t.month, 2);
		case "LLL":
			return o("short", !0);
		case "LLLL":
			return o("long", !0);
		case "LLLLL":
			return o("narrow", !0);
		case "M":
			return i ? s({ month: "numeric" }, "month") : this.num(t.month);
		case "MM":
			return i ? s({ month: "2-digit" }, "month") : this.num(t.month, 2);
		case "MMM":
			return o("short", !1);
		case "MMMM":
			return o("long", !1);
		case "MMMMM":
			return o("narrow", !1);
		case "y":
			return i ? s({ year: "numeric" }, "year") : this.num(t.year);
		case "yy":
			return i ? s({ year: "2-digit" }, "year") : this.num(t.year.toString().slice(-2), 2);
		case "yyyy":
			return i ? s({ year: "numeric" }, "year") : this.num(t.year, 4);
		case "yyyyyy":
			return i ? s({ year: "numeric" }, "year") : this.num(t.year, 6);
		case "G":
			return c("short");
		case "GG":
			return c("long");
		case "GGGGG":
			return c("narrow");
		case "kk":
			return this.num(t.weekYear.toString().slice(-2), 2);
		case "kkkk":
			return this.num(t.weekYear, 4);
		case "W":
			return this.num(t.weekNumber);
		case "WW":
			return this.num(t.weekNumber, 2);
		case "n":
			return this.num(t.localWeekNumber);
		case "nn":
			return this.num(t.localWeekNumber, 2);
		case "ii":
			return this.num(t.localWeekYear.toString().slice(-2), 2);
		case "iiii":
			return this.num(t.localWeekYear, 4);
		case "o":
			return this.num(t.ordinal);
		case "ooo":
			return this.num(t.ordinal, 3);
		case "q":
			return this.num(t.quarter);
		case "qq":
			return this.num(t.quarter, 2);
		case "X":
			return this.num(Math.floor(t.ts / 1e3));
		case "x":
			return this.num(t.ts);
		default:
			return u(e);
	}
};
/** @line 2752 */
({
	method(dur, fmt) {
		const invertLargest = this.opts.signMode === "negativeLargestOnly" ? -1 : 1;
		const tokenToField = (token) => {
				switch (token[0]) {
					case "S":
						return "milliseconds";
					case "s":
						return "seconds";
					case "m":
						return "minutes";
					case "h":
						return "hours";
					case "d":
						return "days";
					case "w":
						return "weeks";
					case "M":
						return "months";
					case "y":
						return "years";
					default:
						return null;
				}
			},
			tokenToString = (lildur, info) => (token) => {
				const mapped = tokenToField(token);
				if (mapped) {
					const inversionFactor =
						info.isNegativeDuration && mapped !== info.largestUnit ? invertLargest : 1;
					let signDisplay;
					if (this.opts.signMode === "negativeLargestOnly" && mapped !== info.largestUnit) {
						signDisplay = "never";
					} else if (this.opts.signMode === "all") {
						signDisplay = "always";
					} else {
						signDisplay = "auto";
					}
					return this.num(lildur.get(mapped) * inversionFactor, token.length, signDisplay);
				} else {
					return token;
				}
			},
			tokens = _Formatter.parseFormat(fmt),
			realTokens = tokens.reduce(
				(found, { literal, val }) => (literal ? found : found.concat(val)),
				[],
			),
			collapsed = dur.shiftTo(...realTokens.map(tokenToField).filter((t) => t)),
			durationInfo = {
				isNegativeDuration: collapsed < 0,
				// this relies on "collapsed" being based on "shiftTo", which builds up the object
				// in order
				largestUnit: Object.keys(collapsed.values)[0],
			};
		return stringifyTokens(tokens, tokenToString(collapsed, durationInfo));
	},
});
/** @line 2752 */
({
	method(e, n) {
		let s = this.opts.signMode === "negativeLargestOnly" ? -1 : 1,
			r = (f) => {
				switch (f[0]) {
					case "S":
						return "milliseconds";
					case "s":
						return "seconds";
					case "m":
						return "minutes";
					case "h":
						return "hours";
					case "d":
						return "days";
					case "w":
						return "weeks";
					case "M":
						return "months";
					case "y":
						return "years";
					default:
						return null;
				}
			},
			i = (f, m) => (g) => {
				let d = r(g);
				if (d) {
					let S = m.isNegativeDuration && d !== m.largestUnit ? s : 1,
						b;
					return (
						this.opts.signMode === "negativeLargestOnly" && d !== m.largestUnit
							? (b = "never")
							: this.opts.signMode === "all"
								? (b = "always")
								: (b = "auto"),
						this.num(f.get(d) * S, g.length, b)
					);
				} else return g;
			},
			a = t.parseFormat(n),
			o = a.reduce((f, { literal: m, val: g }) => (m ? f : f.concat(g)), []),
			u = e.shiftTo(...o.map(r).filter((f) => f)),
			l = { isNegativeDuration: u < 0, largestUnit: Object.keys(u.values)[0] };
		return $t(a, i(u, l));
	},
});
/** @line 2752 */
({
	method(t, r) {
		let n = "negativeLargestOnly" === this.opts.signMode ? -1 : 1,
			i = (e) => {
				switch (e[0]) {
					case "S":
						return "milliseconds";
					case "s":
						return "seconds";
					case "m":
						return "minutes";
					case "h":
						return "hours";
					case "d":
						return "days";
					case "w":
						return "weeks";
					case "M":
						return "months";
					case "y":
						return "years";
					default:
						return null;
				}
			},
			s = (e, t) => (r) => {
				let s = i(r);
				if (!s) return r;
				{
					let i,
						a = t.isNegativeDuration && s !== t.largestUnit ? n : 1;
					return (
						(i =
							"negativeLargestOnly" === this.opts.signMode && s !== t.largestUnit
								? "never"
								: "all" === this.opts.signMode
									? "always"
									: "auto"),
						this.num(e.get(s) * a, r.length, i)
					);
				}
			},
			a = e.parseFormat(r),
			o = a.reduce((e, { literal: t, val: r }) => (t ? e : e.concat(r)), []),
			l = t.shiftTo(...o.map(i).filter((e) => e)),
			u = { isNegativeDuration: l < 0, largestUnit: Object.keys(l.values)[0] };
		return tf(a, s(l, u));
	},
});
/** @line 2754 */
(token) => {
	switch (token[0]) {
		case "S":
			return "milliseconds";
		case "s":
			return "seconds";
		case "m":
			return "minutes";
		case "h":
			return "hours";
		case "d":
			return "days";
		case "w":
			return "weeks";
		case "M":
			return "months";
		case "y":
			return "years";
		default:
			return null;
	}
};
/** @line 2776 */
(lildur, info) => (token) => {
	const mapped = tokenToField(token);
	if (mapped) {
		const inversionFactor =
			info.isNegativeDuration && mapped !== info.largestUnit ? invertLargest : 1;
		let signDisplay;
		if (this.opts.signMode === "negativeLargestOnly" && mapped !== info.largestUnit) {
			signDisplay = "never";
		} else if (this.opts.signMode === "all") {
			signDisplay = "always";
		} else {
			signDisplay = "auto";
		}
		return this.num(lildur.get(mapped) * inversionFactor, token.length, signDisplay);
	} else {
		return token;
	}
};
/** @line 2776 */
(f, m) => (g) => {
	let d = r(g);
	if (d) {
		let S = m.isNegativeDuration && d !== m.largestUnit ? s : 1,
			b;
		return (
			this.opts.signMode === "negativeLargestOnly" && d !== m.largestUnit
				? (b = "never")
				: this.opts.signMode === "all"
					? (b = "always")
					: (b = "auto"),
			this.num(f.get(d) * S, g.length, b)
		);
	} else return g;
};
/** @line 2776 */
(e, t) => (r) => {
	let s = i(r);
	if (!s) return r;
	{
		let i,
			a = t.isNegativeDuration && s !== t.largestUnit ? n : 1;
		return (
			(i =
				"negativeLargestOnly" === this.opts.signMode && s !== t.largestUnit
					? "never"
					: "all" === this.opts.signMode
						? "always"
						: "auto"),
			this.num(e.get(s) * a, r.length, i)
		);
	}
};
/** @line 2776 */
(token) => {
	const mapped = tokenToField(token);
	if (mapped) {
		const inversionFactor =
			info.isNegativeDuration && mapped !== info.largestUnit ? invertLargest : 1;
		let signDisplay;
		if (this.opts.signMode === "negativeLargestOnly" && mapped !== info.largestUnit) {
			signDisplay = "never";
		} else if (this.opts.signMode === "all") {
			signDisplay = "always";
		} else {
			signDisplay = "auto";
		}
		return this.num(lildur.get(mapped) * inversionFactor, token.length, signDisplay);
	} else {
		return token;
	}
};
/** @line 2776 */
(g) => {
	let d = r(g);
	if (d) {
		let S = m.isNegativeDuration && d !== m.largestUnit ? s : 1,
			b;
		return (
			this.opts.signMode === "negativeLargestOnly" && d !== m.largestUnit
				? (b = "never")
				: this.opts.signMode === "all"
					? (b = "always")
					: (b = "auto"),
			this.num(f.get(d) * S, g.length, b)
		);
	} else return g;
};
/** @line 2776 */
(r) => {
	let s = i(r);
	if (!s) return r;
	{
		let i,
			a = t.isNegativeDuration && s !== t.largestUnit ? n : 1;
		return (
			(i =
				"negativeLargestOnly" === this.opts.signMode && s !== t.largestUnit
					? "never"
					: "all" === this.opts.signMode
						? "always"
						: "auto"),
			this.num(e.get(s) * a, r.length, i)
		);
	}
};
/** @line 2828 */
(function combineExtractors(...extractors) {
	return (m) =>
		extractors
			.reduce(
				([mergedVals, mergedZone, cursor], ex) => {
					const [val, zone, next] = ex(m, cursor);
					return [{ ...mergedVals, ...val }, zone || mergedZone, next];
				},
				[{}, null, 1],
			)
			.slice(0, 2);
});
/** @line 2829 */
(m) =>
	extractors
		.reduce(
			([mergedVals, mergedZone, cursor], ex) => {
				const [val, zone, next] = ex(m, cursor);
				return [{ ...mergedVals, ...val }, zone || mergedZone, next];
			},
			[{}, null, 1],
		)
		.slice(0, 2);
/** @line 2841 */
(function parse(s2, ...patterns) {
	if (s2 == null) {
		return [null, null];
	}
	for (const [regex, extractor] of patterns) {
		const m = regex.exec(s2);
		if (m) {
			return extractor(m);
		}
	}
	return [null, null];
});
/** @line 2841 */
(function ie(t, ...e) {
	if (t == null) return [null, null];
	for (let [n, s] of e) {
		let r = n.exec(t);
		if (r) return s(r);
	}
	return [null, null];
});
/** @line 2841 */
(function tv(e, ...t) {
	if (null == e) return [null, null];
	for (let [r, n] of t) {
		let t = r.exec(e);
		if (t) return n(t);
	}
	return [null, null];
});
/** @line 2855 */
(function simpleParse(...keys) {
	return (match2, cursor) => {
		const ret = {};
		let i;
		for (i = 0; i < keys.length; i++) {
			ret[keys[i]] = parseInteger(match2[cursor + i]);
		}
		return [ret, null, cursor + i];
	};
});
/** @line 2855 */
(function Zn(...t) {
	return (e, n) => {
		let s = {},
			r;
		for (r = 0; r < t.length; r++) s[t[r]] = U(e[n + r]);
		return [s, null, n + r];
	};
});
/** @line 2855 */
(function tT(...e) {
	return (t, r) => {
		let n,
			i = {};
		for (n = 0; n < e.length; n++) i[e[n]] = eJ(t[r + n]);
		return [i, null, r + n];
	};
});
/** @line 2856 */
(match2, cursor) => {
	const ret = {};
	let i;
	for (i = 0; i < keys.length; i++) {
		ret[keys[i]] = parseInteger(match2[cursor + i]);
	}
	return [ret, null, cursor + i];
};
/** @line 2856 */
(e, n) => {
	let s = {},
		r;
	for (r = 0; r < t.length; r++) s[t[r]] = U(e[n + r]);
	return [s, null, n + r];
};
/** @line 2856 */
(t, r) => {
	let n,
		i = {};
	for (n = 0; n < e.length; n++) i[e[n]] = eJ(t[r + n]);
	return [i, null, r + n];
};
/** @line 2889 */
(function extractISOYmd(match2, cursor) {
	const item = {
		year: int(match2, cursor),
		month: int(match2, cursor + 1, 1),
		day: int(match2, cursor + 2, 1),
	};
	return [item, null, cursor + 3];
});
/** @line 2889 */
(function js(t, e) {
	return [{ year: te(t, e), month: te(t, e + 1, 1), day: te(t, e + 2, 1) }, null, e + 3];
});
/** @line 2899 */
(function extractISOTime(match2, cursor) {
	const item = {
		hours: int(match2, cursor, 0),
		minutes: int(match2, cursor + 1, 0),
		seconds: int(match2, cursor + 2, 0),
		milliseconds: parseMillis(match2[cursor + 3]),
	};
	return [item, null, cursor + 4];
});
/** @line 2899 */
(function ae(t, e) {
	return [
		{
			hours: te(t, e, 0),
			minutes: te(t, e + 1, 0),
			seconds: te(t, e + 2, 0),
			milliseconds: ht(t[e + 3]),
		},
		null,
		e + 4,
	];
});
/** @line 2910 */
(function extractISOOffset(match2, cursor) {
	const local = !match2[cursor] && !match2[cursor + 1],
		fullOffset = signedOffset(match2[cursor + 1], match2[cursor + 2]),
		zone = local ? null : FixedOffsetZone.instance(fullOffset);
	return [{}, zone, cursor + 3];
});
/** @line 2910 */
(function tC(e, t) {
	let r = !e[t] && !e[t + 1],
		n = e5(e[t + 1], e[t + 2]);
	return [{}, r ? null : el.instance(n), t + 3];
});
/** @line 2931 */
(function extractISODuration(match2) {
	const [s2, yearStr, monthStr, weekStr, dayStr, hourStr, minuteStr, secondStr, millisecondsStr] =
		match2;
	const hasNegativePrefix = s2[0] === "-";
	const negativeSeconds = secondStr && secondStr[0] === "-";
	const maybeNegate = (num, force = false) =>
		num !== void 0 && (force || (num && hasNegativePrefix)) ? -num : num;
	return [
		{
			years: maybeNegate(parseFloating(yearStr)),
			months: maybeNegate(parseFloating(monthStr)),
			weeks: maybeNegate(parseFloating(weekStr)),
			days: maybeNegate(parseFloating(dayStr)),
			hours: maybeNegate(parseFloating(hourStr)),
			minutes: maybeNegate(parseFloating(minuteStr)),
			seconds: maybeNegate(parseFloating(secondStr), secondStr === "-0"),
			milliseconds: maybeNegate(parseMillis(millisecondsStr), negativeSeconds),
		},
	];
});
/** @line 2931 */
(function Xs(t) {
	let [e, n, s, r, i, a, o, u, l] = t,
		f = e[0] === "-",
		m = u && u[0] === "-",
		g = (d, S = !1) => (d !== void 0 && (S || (d && f)) ? -d : d);
	return [
		{
			years: g(G(n)),
			months: g(G(s)),
			weeks: g(G(r)),
			days: g(G(i)),
			hours: g(G(a)),
			minutes: g(G(o)),
			seconds: g(G(u), u === "-0"),
			milliseconds: g(ht(l), m),
		},
	];
});
/** @line 2931 */
(function tL(e) {
	let [t, r, n, i, s, a, o, l, u] = e,
		c = "-" === t[0],
		h = l && "-" === l[0],
		d = (e, t = !1) => (void 0 !== e && (t || (e && c)) ? -e : e);
	return [
		{
			years: d(eG(r)),
			months: d(eG(n)),
			weeks: d(eG(i)),
			days: d(eG(s)),
			hours: d(eG(a)),
			minutes: d(eG(o)),
			seconds: d(eG(l), "-0" === l),
			milliseconds: d(eB(u), h),
		},
	];
});
/** @line 2970 */
(function fromStrings(weekdayStr, yearStr, monthStr, dayStr, hourStr, minuteStr, secondStr) {
	const result = {
		year: yearStr.length === 2 ? untruncateYear(parseInteger(yearStr)) : parseInteger(yearStr),
		month: monthsShort.indexOf(monthStr) + 1,
		day: parseInteger(dayStr),
		hour: parseInteger(hourStr),
		minute: parseInteger(minuteStr),
	};
	if (secondStr) result.second = parseInteger(secondStr);
	if (weekdayStr) {
		result.weekday =
			weekdayStr.length > 3
				? weekdaysLong.indexOf(weekdayStr) + 1
				: weekdaysShort.indexOf(weekdayStr) + 1;
	}
	return result;
});
/** @line 2970 */
(function wt(t, e, n, s, r, i, a) {
	let o = {
		year: e.length === 2 ? ut(U(e)) : U(e),
		month: xn.indexOf(n) + 1,
		day: U(s),
		hour: U(r),
		minute: U(i),
	};
	return (
		a && (o.second = U(a)),
		t && (o.weekday = t.length > 3 ? bn.indexOf(t) + 1 : Vn.indexOf(t) + 1),
		o
	);
});
/** @line 2970 */
(function tq(e, t, r, n, i, s, a) {
	let o = {
		year: 2 === t.length ? e4(eJ(t)) : eJ(t),
		month: tr.indexOf(r) + 1,
		day: eJ(n),
		hour: eJ(i),
		minute: eJ(s),
	};
	return (
		a && (o.second = eJ(a)),
		e && (o.weekday = e.length > 3 ? ts.indexOf(e) + 1 : ta.indexOf(e) + 1),
		o
	);
});
/** @line 2994 */
(function extractRFC2822(match2) {
	const [
			,
			weekdayStr,
			dayStr,
			monthStr,
			yearStr,
			hourStr,
			minuteStr,
			secondStr,
			obsOffset,
			milOffset,
			offHourStr,
			offMinuteStr,
		] = match2,
		result = fromStrings(weekdayStr, yearStr, monthStr, dayStr, hourStr, minuteStr, secondStr);
	let offset2;
	if (obsOffset) {
		offset2 = obsOffsets[obsOffset];
	} else if (milOffset) {
		offset2 = 0;
	} else {
		offset2 = signedOffset(offHourStr, offMinuteStr);
	}
	return [result, new FixedOffsetZone(offset2)];
});
/** @line 2994 */
(function nr(t) {
	let [, e, n, s, r, i, a, o, u, l, f, m] = t,
		g = wt(e, r, s, n, i, a, o),
		d;
	return (u ? (d = er[u]) : l ? (d = 0) : (d = $e(f, m)), [g, new I(d)]);
});
/** @line 2994 */
(function tA(e) {
	let [, t, r, n, i, s, a, o, l, u, c, h] = e;
	return [tq(t, i, n, r, s, a, o), new el(l ? tz[l] : u ? 0 : e5(c, h))];
});
/** @line 3236 */
(function clone$1(dur, alts, clear = false) {
	const conf = {
		values: clear ? alts.values : { ...dur.values, ...(alts.values || {}) },
		loc: dur.loc.clone(alts.loc),
		conversionAccuracy: alts.conversionAccuracy || dur.conversionAccuracy,
		matrix: alts.matrix || dur.matrix,
	};
	return new Duration(conf);
});
/** @line 3236 */
(function rt(e, t, r = !1) {
	return new rs({
		values: r ? t.values : { ...e.values, ...(t.values || {}) },
		loc: e.loc.clone(t.loc),
		conversionAccuracy: t.conversionAccuracy || e.conversionAccuracy,
		matrix: t.matrix || e.matrix,
	});
});
/** @line 3247 */
(function durationToMillis(matrix, vals) {
	let sum = vals.milliseconds ?? 0;
	for (const unit of reverseUnits.slice(1)) {
		if (vals[unit]) {
			sum += vals[unit] * matrix[unit]["milliseconds"];
		}
	}
	return sum;
});
/** @line 3247 */
(function Hn(t, e) {
	let n = e.milliseconds ?? 0;
	for (let s of Ir.slice(1)) e[s] && (n += e[s] * t[s].milliseconds);
	return n;
});
/** @line 3258 */
(function normalizeValues(matrix, vals) {
	const factor = durationToMillis(matrix, vals) < 0 ? -1 : 1;
	orderedUnits$1.reduceRight((previous, current) => {
		if (!isUndefined(vals[current])) {
			if (previous) {
				const previousVal = vals[previous] * factor;
				const conv = matrix[current][previous];
				const rollUp = Math.floor(previousVal / conv);
				vals[current] += rollUp * factor;
				vals[previous] -= rollUp * conv * factor;
			}
			return current;
		} else {
			return previous;
		}
	}, null);
	orderedUnits$1.reduce((previous, current) => {
		if (!isUndefined(vals[current])) {
			if (previous) {
				const fraction = vals[previous] % 1;
				vals[previous] -= fraction;
				vals[current] += fraction * matrix[previous][current];
			}
			return current;
		} else {
			return previous;
		}
	}, null);
});
/** @line 3258 */
(function zt(t, e) {
	let n = Hn(t, e) < 0 ? -1 : 1;
	(J.reduceRight((s, r) => {
		if (h(e[r])) return s;
		if (s) {
			let i = e[s] * n,
				a = t[r][s],
				o = Math.floor(i / a);
			((e[r] += o * n), (e[s] -= o * a * n));
		}
		return r;
	}, null),
		J.reduce((s, r) => {
			if (h(e[r])) return s;
			if (s) {
				let i = e[s] % 1;
				((e[s] -= i), (e[r] += i * t[s][r]));
			}
			return r;
		}, null));
});
/** @line 3258 */
(function rn(e, t) {
	let r = 0 > rr(e, t) ? -1 : 1;
	(t8.reduceRight((n, i) => {
		if (ez(t[i])) return n;
		if (n) {
			let s = t[n] * r,
				a = e[i][n],
				o = Math.floor(s / a);
			((t[i] += o * r), (t[n] -= o * a * r));
		}
		return i;
	}, null),
		t8.reduce((r, n) => {
			if (ez(t[n])) return r;
			if (r) {
				let i = t[r] % 1;
				((t[r] -= i), (t[n] += i * e[r][n]));
			}
			return n;
		}, null));
});
/** @line 3263 */
(previous, current) => {
	if (!isUndefined(vals[current])) {
		if (previous) {
			const previousVal = vals[previous] * factor;
			const conv = matrix[current][previous];
			const rollUp = Math.floor(previousVal / conv);
			vals[current] += rollUp * factor;
			vals[previous] -= rollUp * conv * factor;
		}
		return current;
	} else {
		return previous;
	}
};
/** @line 3263 */
(s, r) => {
	if (h(e[r])) return s;
	if (s) {
		let i = e[s] * n,
			a = t[r][s],
			o = Math.floor(i / a);
		((e[r] += o * n), (e[s] -= o * a * n));
	}
	return r;
};
/** @line 3296 */
(previous, current) => {
	if (!isUndefined(vals[current])) {
		if (previous) {
			const fraction = vals[previous] % 1;
			vals[previous] -= fraction;
			vals[current] += fraction * matrix[previous][current];
		}
		return current;
	} else {
		return previous;
	}
};
/** @line 3296 */
(s, r) => {
	if (h(e[r])) return s;
	if (s) {
		let i = e[s] % 1;
		((e[s] -= i), (e[r] += i * t[s][r]));
	}
	return r;
};
/** @line 3311 */
(function removeZeroes(vals) {
	const newVals = {};
	for (const [key, value] of Object.entries(vals)) {
		if (value !== 0) {
			newVals[key] = value;
		}
	}
	return newVals;
});
/** @line 3311 */
(function Ut(t) {
	let e = {};
	for (let [n, s] of Object.entries(t)) s !== 0 && (e[n] = s);
	return e;
});
/** @line 3311 */
(function ri(e) {
	let t = {};
	for (let [r, n] of Object.entries(e)) 0 !== n && (t[r] = n);
	return t;
});
/** @line 3338 */
({
	method(config) {
		const accurate = config.conversionAccuracy === "longterm" || false;
		let matrix = accurate ? accurateMatrix : casualMatrix;
		if (config.matrix) {
			matrix = config.matrix;
		}
		this.values = config.values;
		this.loc = config.loc || Locale.create();
		this.conversionAccuracy = accurate ? "longterm" : "casual";
		this.invalid = config.invalid || null;
		this.matrix = matrix;
		this.isLuxonDuration = true;
	},
});
/** @line 3338 */
({
	method(e) {
		let n = e.conversionAccuracy === "longterm" || !1,
			s = n ? Nr : Mr;
		(e.matrix && (s = e.matrix),
			(this.values = e.values),
			(this.loc = e.loc || w.create()),
			(this.conversionAccuracy = n ? "longterm" : "casual"),
			(this.invalid = e.invalid || null),
			(this.matrix = s),
			(this.isLuxonDuration = !0));
	},
});
/** @line 3338 */
({
	method(e) {
		let t = "longterm" === e.conversionAccuracy,
			r = t ? t7 : t9;
		(e.matrix && (r = e.matrix),
			(this.values = e.values),
			(this.loc = e.loc || ea.create()),
			(this.conversionAccuracy = t ? "longterm" : "casual"),
			(this.invalid = e.invalid || null),
			(this.matrix = r),
			(this.isLuxonDuration = !0));
	},
});
/** @line 3405 */
({
	method(obj, opts = {}) {
		if (obj == null || typeof obj !== "object") {
			throw new InvalidArgumentError(
				`Duration.fromObject: argument expected to be an object, got ${obj === null ? "null" : typeof obj}`,
			);
		}
		return new _Duration({
			values: normalizeObject(obj, _Duration.normalizeUnit),
			loc: Locale.fromObject(opts),
			conversionAccuracy: opts.conversionAccuracy,
			matrix: opts.matrix,
		});
	},
});
/** @line 3405 */
({
	method(e, n = {}) {
		if (e == null || typeof e != "object")
			throw new v(
				`Duration.fromObject: argument expected to be an object, got ${e === null ? "null" : typeof e}`,
			);
		return new t({
			values: Ve(e, t.normalizeUnit),
			loc: w.fromObject(n),
			conversionAccuracy: n.conversionAccuracy,
			matrix: n.matrix,
		});
	},
});
/** @line 3405 */
({
	method(t, r = {}) {
		if (null == t || "object" != typeof t)
			throw new d(
				`Duration.fromObject: argument expected to be an object, got ${null === t ? "null" : typeof t}`,
			);
		return new e({
			values: e7(t, e.normalizeUnit),
			loc: ea.fromObject(r),
			conversionAccuracy: r.conversionAccuracy,
			matrix: r.matrix,
		});
	},
});
/** @line 3432 */
({
	method(durationLike) {
		if (isNumber(durationLike)) {
			return _Duration.fromMillis(durationLike);
		} else if (_Duration.isDuration(durationLike)) {
			return durationLike;
		} else if (typeof durationLike === "object") {
			return _Duration.fromObject(durationLike);
		} else {
			throw new InvalidArgumentError(
				`Unknown duration argument ${durationLike} of type ${typeof durationLike}`,
			);
		}
	},
});
/** @line 3432 */
({
	method(e) {
		if (H(e)) return t.fromMillis(e);
		if (t.isDuration(e)) return e;
		if (typeof e == "object") return t.fromObject(e);
		throw new v(`Unknown duration argument ${e} of type ${typeof e}`);
	},
});
/** @line 3432 */
({
	method(t) {
		if (eq(t)) return e.fromMillis(t);
		if (e.isDuration(t)) return t;
		if ("object" == typeof t) return e.fromObject(t);
		throw new d(`Unknown duration argument ${t} of type ${typeof t}`);
	},
});
/** @line 3500 */
({
	method(reason, explanation = null) {
		if (!reason) {
			throw new InvalidArgumentError("need to specify a reason the Duration is invalid");
		}
		const invalid = reason instanceof Invalid ? reason : new Invalid(reason, explanation);
		if (Settings.throwOnInvalid) {
			throw new InvalidDurationError(invalid);
		} else {
			return new _Duration({ invalid });
		}
	},
});
/** @line 3500 */
({
	method(e, n = null) {
		if (!e) throw new v("need to specify a reason the Duration is invalid");
		let s = e instanceof M ? e : new M(e, n);
		if (T.throwOnInvalid) throw new Be(s);
		return new t({ invalid: s });
	},
});
/** @line 3500 */
({
	method(t, r = null) {
		if (!t) throw new d("need to specify a reason the Duration is invalid");
		let n = t instanceof eb ? t : new eb(t, r);
		if (!eO.throwOnInvalid) return new e({ invalid: n });
		throw new u(n);
	},
});
/** @line 3517 */
({
	method(unit) {
		const normalized = {
			year: "years",
			years: "years",
			quarter: "quarters",
			quarters: "quarters",
			month: "months",
			months: "months",
			week: "weeks",
			weeks: "weeks",
			day: "days",
			days: "days",
			hour: "hours",
			hours: "hours",
			minute: "minutes",
			minutes: "minutes",
			second: "seconds",
			seconds: "seconds",
			millisecond: "milliseconds",
			milliseconds: "milliseconds",
		}[unit ? unit.toLowerCase() : unit];
		if (!normalized) throw new InvalidUnitError(unit);
		return normalized;
	},
});
/** @line 3517 */
({
	method(e) {
		let n = {
			year: "years",
			years: "years",
			quarter: "quarters",
			quarters: "quarters",
			month: "months",
			months: "months",
			week: "weeks",
			weeks: "weeks",
			day: "days",
			days: "days",
			hour: "hours",
			hours: "hours",
			minute: "minutes",
			minutes: "minutes",
			second: "seconds",
			seconds: "seconds",
			millisecond: "milliseconds",
			milliseconds: "milliseconds",
		}[e && e.toLowerCase()];
		if (!n) throw new Ie(e);
		return n;
	},
});
/** @line 3596 */
({
	method(fmt, opts = {}) {
		const fmtOpts = {
			...opts,
			floor: opts.round !== false && opts.floor !== false,
		};
		return this.isValid
			? Formatter.create(this.loc, fmtOpts).formatDurationFromString(this, fmt)
			: INVALID$2;
	},
});
/** @line 3596 */
({
	method(e, n = {}) {
		let s = { ...n, floor: n.round !== !1 && n.floor !== !1 };
		return this.isValid ? D.create(this.loc, s).formatDurationFromString(this, e) : At;
	},
});
/** @line 3596 */
({
	method(e, t = {}) {
		let r = { ...t, floor: !1 !== t.round && !1 !== t.floor };
		return this.isValid ? tg.create(this.loc, r).formatDurationFromString(this, e) : t6;
	},
});
/** @line 3623 */
({
	method(opts = {}) {
		if (!this.isValid) return INVALID$2;
		const showZeros = opts.showZeros !== false;
		const l2 = orderedUnits$1
			.map((unit) => {
				const val = this.values[unit];
				if (isUndefined(val) || (val === 0 && !showZeros)) {
					return null;
				}
				return this.loc
					.numberFormatter({ style: "unit", unitDisplay: "long", ...opts, unit: unit.slice(0, -1) })
					.format(val);
			})
			.filter((n2) => n2);
		return this.loc
			.listFormatter({ type: "conjunction", style: opts.listStyle || "narrow", ...opts })
			.format(l2);
	},
});
/** @line 3623 */
({
	method(e = {}) {
		if (!this.isValid) return At;
		let n = e.showZeros !== !1,
			s = J.map((r) => {
				let i = this.values[r];
				return h(i) || (i === 0 && !n)
					? null
					: this.loc
							.numberFormatter({ style: "unit", unitDisplay: "long", ...e, unit: r.slice(0, -1) })
							.format(i);
			}).filter((r) => r);
		return this.loc
			.listFormatter({ type: "conjunction", style: e.listStyle || "narrow", ...e })
			.format(s);
	},
});
/** @line 3623 */
({
	method(e = {}) {
		if (!this.isValid) return t6;
		let t = !1 !== e.showZeros,
			r = t8
				.map((r) => {
					let n = this.values[r];
					return ez(n) || (0 === n && !t)
						? null
						: this.loc
								.numberFormatter({ style: "unit", unitDisplay: "long", ...e, unit: r.slice(0, -1) })
								.format(n);
				})
				.filter((e) => e);
		return this.loc
			.listFormatter({ type: "conjunction", style: e.listStyle || "narrow", ...e })
			.format(r);
	},
});
/** @line 3629 */
(unit) => {
	const val = this.values[unit];
	if (isUndefined(val) || (val === 0 && !showZeros)) {
		return null;
	}
	return this.loc
		.numberFormatter({ style: "unit", unitDisplay: "long", ...opts, unit: unit.slice(0, -1) })
		.format(val);
};
/** @line 3629 */
(r) => {
	let i = this.values[r];
	return h(i) || (i === 0 && !n)
		? null
		: this.loc
				.numberFormatter({ style: "unit", unitDisplay: "long", ...e, unit: r.slice(0, -1) })
				.format(i);
};
/** @line 3629 */
(r) => {
	let n = this.values[r];
	return ez(n) || (0 === n && !t)
		? null
		: this.loc
				.numberFormatter({ style: "unit", unitDisplay: "long", ...e, unit: r.slice(0, -1) })
				.format(n);
};
/** @line 3665 */
({
	method() {
		if (!this.isValid) return null;
		let s2 = "P";
		if (this.years !== 0) s2 += this.years + "Y";
		if (this.months !== 0 || this.quarters !== 0) s2 += this.months + this.quarters * 3 + "M";
		if (this.weeks !== 0) s2 += this.weeks + "W";
		if (this.days !== 0) s2 += this.days + "D";
		if (this.hours !== 0 || this.minutes !== 0 || this.seconds !== 0 || this.milliseconds !== 0)
			s2 += "T";
		if (this.hours !== 0) s2 += this.hours + "H";
		if (this.minutes !== 0) s2 += this.minutes + "M";
		if (this.seconds !== 0 || this.milliseconds !== 0)
			s2 += roundTo(this.seconds + this.milliseconds / 1e3, 3) + "S";
		if (s2 === "P") s2 += "T0S";
		return s2;
	},
});
/** @line 3665 */
({
	method() {
		if (!this.isValid) return null;
		let e = "P";
		return (
			this.years !== 0 && (e += this.years + "Y"),
			(this.months !== 0 || this.quarters !== 0) && (e += this.months + this.quarters * 3 + "M"),
			this.weeks !== 0 && (e += this.weeks + "W"),
			this.days !== 0 && (e += this.days + "D"),
			(this.hours !== 0 || this.minutes !== 0 || this.seconds !== 0 || this.milliseconds !== 0) &&
				(e += "T"),
			this.hours !== 0 && (e += this.hours + "H"),
			this.minutes !== 0 && (e += this.minutes + "M"),
			(this.seconds !== 0 || this.milliseconds !== 0) &&
				(e += mt(this.seconds + this.milliseconds / 1e3, 3) + "S"),
			e === "P" && (e += "T0S"),
			e
		);
	},
});
/** @line 3665 */
({
	method() {
		if (!this.isValid) return null;
		let e = "P";
		return (
			0 !== this.years && (e += this.years + "Y"),
			(0 !== this.months || 0 !== this.quarters) && (e += this.months + 3 * this.quarters + "M"),
			0 !== this.weeks && (e += this.weeks + "W"),
			0 !== this.days && (e += this.days + "D"),
			(0 !== this.hours || 0 !== this.minutes || 0 !== this.seconds || 0 !== this.milliseconds) &&
				(e += "T"),
			0 !== this.hours && (e += this.hours + "H"),
			0 !== this.minutes && (e += this.minutes + "M"),
			(0 !== this.seconds || 0 !== this.milliseconds) &&
				(e += eQ(this.seconds + this.milliseconds / 1e3, 3) + "S"),
			"P" === e && (e += "T0S"),
			e
		);
	},
});
/** @line 3702 */
({
	method(opts = {}) {
		if (!this.isValid) return null;
		const millis = this.toMillis();
		if (millis < 0 || millis >= 864e5) return null;
		opts = {
			suppressMilliseconds: false,
			suppressSeconds: false,
			includePrefix: false,
			format: "extended",
			...opts,
			includeOffset: false,
		};
		const dateTime = DateTime.fromMillis(millis, { zone: "UTC" });
		return dateTime.toISOTime(opts);
	},
});
/** @line 3702 */
({
	method(e = {}) {
		if (!this.isValid) return null;
		let n = this.toMillis();
		return n < 0 || n >= 864e5
			? null
			: ((e = {
					suppressMilliseconds: !1,
					suppressSeconds: !1,
					includePrefix: !1,
					format: "extended",
					...e,
					includeOffset: !1,
				}),
				k.fromMillis(n, { zone: "UTC" }).toISOTime(e));
	},
});
/** @line 3772 */
({
	method(duration) {
		if (!this.isValid) return this;
		const dur = _Duration.fromDurationLike(duration),
			result = {};
		for (const k of orderedUnits$1) {
			if (hasOwnProperty(dur.values, k) || hasOwnProperty(this.values, k)) {
				result[k] = dur.get(k) + this.get(k);
			}
		}
		return clone$1(this, { values: result }, true);
	},
});
/** @line 3772 */
({
	method(e) {
		if (!this.isValid) return this;
		let n = t.fromDurationLike(e),
			s = {};
		for (let r of J) (ne(n.values, r) || ne(this.values, r)) && (s[r] = n.get(r) + this.get(r));
		return Z(this, { values: s }, !0);
	},
});
/** @line 3806 */
({
	method(fn) {
		if (!this.isValid) return this;
		const result = {};
		for (const k of Object.keys(this.values)) {
			result[k] = asNumber(fn(this.values[k], k));
		}
		return clone$1(this, { values: result }, true);
	},
});
/** @line 3806 */
({
	method(e) {
		if (!this.isValid) return this;
		let n = {};
		for (let s of Object.keys(this.values)) n[s] = En(e(this.values[s], s));
		return Z(this, { values: n }, !0);
	},
});
/** @line 3834 */
({
	method(values) {
		if (!this.isValid) return this;
		const mixed = { ...this.values, ...normalizeObject(values, _Duration.normalizeUnit) };
		return clone$1(this, { values: mixed });
	},
});
/** @line 3846 */
({
	method({ locale, numberingSystem, conversionAccuracy, matrix } = {}) {
		const loc = this.loc.clone({ locale, numberingSystem });
		const opts = { loc, matrix, conversionAccuracy };
		return clone$1(this, opts);
	},
});
/** @line 3846 */
({
	method({ locale: e, numberingSystem: n, conversionAccuracy: s, matrix: r } = {}) {
		let a = {
			loc: this.loc.clone({ locale: e, numberingSystem: n }),
			matrix: r,
			conversionAccuracy: s,
		};
		return Z(this, a);
	},
});
/** @line 3879 */
({
	method() {
		if (!this.isValid) return this;
		const vals = this.toObject();
		normalizeValues(this.matrix, vals);
		return clone$1(this, { values: vals }, true);
	},
});
/** @line 3879 */
({
	method() {
		if (!this.isValid) return this;
		let e = this.toObject();
		return (zt(this.matrix, e), Z(this, { values: e }, !0));
	},
});
/** @line 3891 */
({
	method() {
		if (!this.isValid) return this;
		const vals = removeZeroes(this.normalize().shiftToAll().toObject());
		return clone$1(this, { values: vals }, true);
	},
});
/** @line 3891 */
({
	method() {
		if (!this.isValid) return this;
		let e = Ut(this.normalize().shiftToAll().toObject());
		return Z(this, { values: e }, !0);
	},
});
/** @line 3902 */
({
	method(...units) {
		if (!this.isValid) return this;
		if (units.length === 0) {
			return this;
		}
		units = units.map((u) => _Duration.normalizeUnit(u));
		const built = {},
			accumulated = {},
			vals = this.toObject();
		let lastUnit;
		for (const k of orderedUnits$1) {
			if (units.indexOf(k) >= 0) {
				lastUnit = k;
				let own = 0;
				for (const ak in accumulated) {
					own += this.matrix[ak][k] * accumulated[ak];
					accumulated[ak] = 0;
				}
				if (isNumber(vals[k])) {
					own += vals[k];
				}
				const i = Math.trunc(own);
				built[k] = i;
				accumulated[k] = (own * 1e3 - i * 1e3) / 1e3;
			} else if (isNumber(vals[k])) {
				accumulated[k] = vals[k];
			}
		}
		for (const key in accumulated) {
			if (accumulated[key] !== 0) {
				built[lastUnit] +=
					key === lastUnit ? accumulated[key] : accumulated[key] / this.matrix[lastUnit][key];
			}
		}
		normalizeValues(this.matrix, built);
		return clone$1(this, { values: built }, true);
	},
});
/** @line 3902 */
({
	method(...e) {
		if (!this.isValid) return this;
		if (e.length === 0) return this;
		e = e.map((a) => t.normalizeUnit(a));
		let n = {},
			s = {},
			r = this.toObject(),
			i;
		for (let a of J)
			if (e.indexOf(a) >= 0) {
				i = a;
				let o = 0;
				for (let l in s) ((o += this.matrix[l][a] * s[l]), (s[l] = 0));
				H(r[a]) && (o += r[a]);
				let u = Math.trunc(o);
				((n[a] = u), (s[a] = (o * 1e3 - u * 1e3) / 1e3));
			} else H(r[a]) && (s[a] = r[a]);
		for (let a in s) s[a] !== 0 && (n[i] += a === i ? s[a] : s[a] / this.matrix[i][a]);
		return (zt(this.matrix, n), Z(this, { values: n }, !0));
	},
});
/** @line 3982 */
({
	method() {
		if (!this.isValid) return this;
		const negated = {};
		for (const k of Object.keys(this.values)) {
			negated[k] = this.values[k] === 0 ? 0 : -this.values[k];
		}
		return clone$1(this, { values: negated }, true);
	},
});
/** @line 3982 */
({
	method() {
		if (!this.isValid) return this;
		let e = {};
		for (let n of Object.keys(this.values)) e[n] = this.values[n] === 0 ? 0 : -this.values[n];
		return Z(this, { values: e }, !0);
	},
});
/** @line 3982 */
({
	method() {
		if (!this.isValid) return this;
		let e = {};
		for (let t of Object.keys(this.values)) e[t] = 0 === this.values[t] ? 0 : -this.values[t];
		return rt(this, { values: e }, !0);
	},
});
/** @line 4105 */
({
	method(other) {
		if (!this.isValid || !other.isValid) {
			return false;
		}
		if (!this.loc.equals(other.loc)) {
			return false;
		}
		function eq(v1, v2) {
			if (v1 === void 0 || v1 === 0) return v2 === void 0 || v2 === 0;
			return v1 === v2;
		}
		for (const u of orderedUnits$1) {
			if (!eq(this.values[u], other.values[u])) {
				return false;
			}
		}
		return true;
	},
});
/** @line 4105 */
({
	method(e) {
		if (!this.isValid || !e.isValid || !this.loc.equals(e.loc)) return !1;
		function n(s, r) {
			return s === void 0 || s === 0 ? r === void 0 || r === 0 : s === r;
		}
		for (let s of J) if (!n(this.values[s], e.values[s])) return !1;
		return !0;
	},
});
/** @line 4105 */
({
	method(e) {
		if (!this.isValid || !e.isValid || !this.loc.equals(e.loc)) return !1;
		for (let n of t8) {
			var t, r;
			if (
				((t = this.values[n]),
				(r = e.values[n]),
				void 0 === t || 0 === t ? void 0 !== r && 0 !== r : t !== r)
			)
				return !1;
		}
		return !0;
	},
});
/** @line 4132 */
(function validateStartEnd(start, end) {
	if (!start || !start.isValid) {
		return Interval.invalid("missing or invalid start");
	} else if (!end || !end.isValid) {
		return Interval.invalid("missing or invalid end");
	} else if (end < start) {
		return Interval.invalid(
			"end before start",
			`The end of an interval must be after its start, but you had start=${start.toISO()} and end=${end.toISO()}`,
		);
	} else {
		return null;
	}
});
/** @line 4132 */
(function Er(t, e) {
	return !t || !t.isValid
		? B.invalid("missing or invalid start")
		: !e || !e.isValid
			? B.invalid("missing or invalid end")
			: e < t
				? B.invalid(
						"end before start",
						`The end of an interval must be after its start, but you had start=${t.toISO()} and end=${e.toISO()}`,
					)
				: null;
});
/** @line 4163 */
({
	method(config) {
		this.s = config.start;
		this.e = config.end;
		this.invalid = config.invalid || null;
		this.isLuxonInterval = true;
	},
});
/** @line 4163 */
({
	method(e) {
		((this.s = e.start),
			(this.e = e.end),
			(this.invalid = e.invalid || null),
			(this.isLuxonInterval = !0));
	},
});
/** @line 4188 */
({
	method(reason, explanation = null) {
		if (!reason) {
			throw new InvalidArgumentError("need to specify a reason the Interval is invalid");
		}
		const invalid = reason instanceof Invalid ? reason : new Invalid(reason, explanation);
		if (Settings.throwOnInvalid) {
			throw new InvalidIntervalError(invalid);
		} else {
			return new _Interval({ invalid });
		}
	},
});
/** @line 4188 */
({
	method(e, n = null) {
		if (!e) throw new v("need to specify a reason the Interval is invalid");
		let s = e instanceof M ? e : new M(e, n);
		if (T.throwOnInvalid) throw new _e(s);
		return new t({ invalid: s });
	},
});
/** @line 4188 */
({
	method(t, r = null) {
		if (!t) throw new d("need to specify a reason the Interval is invalid");
		let n = t instanceof eb ? t : new eb(t, r);
		if (!eO.throwOnInvalid) return new e({ invalid: n });
		throw new l(n);
	},
});
/** @line 4208 */
({
	method(start, end) {
		const builtStart = friendlyDateTime(start),
			builtEnd = friendlyDateTime(end);
		const validateError = validateStartEnd(builtStart, builtEnd);
		if (validateError == null) {
			return new _Interval({
				start: builtStart,
				end: builtEnd,
			});
		} else {
			return validateError;
		}
	},
});
/** @line 4208 */
({
	method(e, n) {
		let s = ce(e),
			r = ce(n),
			i = Er(s, r);
		return i ?? new t({ start: s, end: r });
	},
});
/** @line 4256 */
({
	method(text, opts) {
		const [s2, e] = (text || "").split("/", 2);
		if (s2 && e) {
			let start, startIsValid;
			try {
				start = DateTime.fromISO(s2, opts);
				startIsValid = start.isValid;
			} catch (e2) {
				startIsValid = false;
			}
			let end, endIsValid;
			try {
				end = DateTime.fromISO(e, opts);
				endIsValid = end.isValid;
			} catch (e2) {
				endIsValid = false;
			}
			if (startIsValid && endIsValid) {
				return _Interval.fromDateTimes(start, end);
			}
			if (startIsValid) {
				const dur = Duration.fromISO(e, opts);
				if (dur.isValid) {
					return _Interval.after(start, dur);
				}
			} else if (endIsValid) {
				const dur = Duration.fromISO(s2, opts);
				if (dur.isValid) {
					return _Interval.before(end, dur);
				}
			}
		}
		return _Interval.invalid("unparsable", `the input "${text}" can't be parsed as ISO 8601`);
	},
});
/** @line 4256 */
({
	method(e, n) {
		let [s, r] = (e || "").split("/", 2);
		if (s && r) {
			let i, a;
			try {
				((i = k.fromISO(s, n)), (a = i.isValid));
			} catch {
				a = !1;
			}
			let o, u;
			try {
				((o = k.fromISO(r, n)), (u = o.isValid));
			} catch {
				u = !1;
			}
			if (a && u) return t.fromDateTimes(i, o);
			if (a) {
				let l = O.fromISO(r, n);
				if (l.isValid) return t.after(i, l);
			} else if (u) {
				let l = O.fromISO(s, n);
				if (l.isValid) return t.before(o, l);
			}
		}
		return t.invalid("unparsable", `the input "${e}" can't be parsed as ISO 8601`);
	},
});
/** @line 4256 */
({
	method(t, r) {
		let [n, i] = (t || "").split("/", 2);
		if (n && i) {
			let t, s, a, o;
			try {
				s = (t = rG.fromISO(n, r)).isValid;
			} catch (e) {
				s = !1;
			}
			try {
				o = (a = rG.fromISO(i, r)).isValid;
			} catch (e) {
				o = !1;
			}
			if (s && o) return e.fromDateTimes(t, a);
			if (s) {
				let n = rs.fromISO(i, r);
				if (n.isValid) return e.after(t, n);
			} else if (o) {
				let t = rs.fromISO(n, r);
				if (t.isValid) return e.before(a, t);
			}
		}
		return e.invalid("unparsable", `the input "${t}" can't be parsed as ISO 8601`);
	},
});
/** @line 4370 */
({
	method(unit = "milliseconds", opts) {
		if (!this.isValid) return NaN;
		const start = this.start.startOf(unit, opts);
		let end;
		if (opts?.useLocaleWeeks) {
			end = this.end.reconfigure({ locale: start.locale });
		} else {
			end = this.end;
		}
		end = end.startOf(unit, opts);
		return Math.floor(end.diff(start, unit).get(unit)) + (end.valueOf() !== this.end.valueOf());
	},
});
/** @line 4370 */
({
	method(e = "milliseconds", n) {
		if (!this.isValid) return NaN;
		let s = this.start.startOf(e, n),
			r;
		return (
			n?.useLocaleWeeks ? (r = this.end.reconfigure({ locale: s.locale })) : (r = this.end),
			(r = r.startOf(e, n)),
			Math.floor(r.diff(s, e).get(e)) + (r.valueOf() !== this.end.valueOf())
		);
	},
});
/** @line 4370 */
({
	method(e = "milliseconds", t) {
		let r;
		if (!this.isValid) return 0 / 0;
		let n = this.start.startOf(e, t);
		return (
			Math.floor(
				(r = (r = t?.useLocaleWeeks
					? this.end.reconfigure({ locale: n.locale })
					: this.end).startOf(e, t))
					.diff(n, e)
					.get(e),
			) +
			(r.valueOf() !== this.end.valueOf())
		);
	},
});
/** @line 4447 */
({
	method(...dateTimes) {
		if (!this.isValid) return [];
		const sorted = dateTimes
				.map(friendlyDateTime)
				.filter((d) => this.contains(d))
				.sort((a, b) => a.toMillis() - b.toMillis()),
			results = [];
		let { s: s2 } = this,
			i = 0;
		while (s2 < this.e) {
			const added = sorted[i] || this.e,
				next = +added > +this.e ? this.e : added;
			results.push(_Interval.fromDateTimes(s2, next));
			s2 = next;
			i += 1;
		}
		return results;
	},
});
/** @line 4474 */
({
	method(duration) {
		const dur = Duration.fromDurationLike(duration);
		if (!this.isValid || !dur.isValid || dur.as("milliseconds") === 0) {
			return [];
		}
		let { s: s2 } = this,
			idx = 1,
			next;
		const results = [];
		while (s2 < this.e) {
			const added = this.start.plus(dur.mapUnits((x) => x * idx));
			next = +added > +this.e ? this.e : added;
			results.push(_Interval.fromDateTimes(s2, next));
			s2 = next;
			idx += 1;
		}
		return results;
	},
});
/** @line 4474 */
({
	method(e) {
		let n = O.fromDurationLike(e);
		if (!this.isValid || !n.isValid || n.as("milliseconds") === 0) return [];
		let { s } = this,
			r = 1,
			i,
			a = [];
		for (; s < this.e;) {
			let o = this.start.plus(n.mapUnits((u) => u * r));
			((i = +o > +this.e ? this.e : o), a.push(t.fromDateTimes(s, i)), (s = i), (r += 1));
		}
		return a;
	},
});
/** @line 4474 */
({
	method(t) {
		let r = rs.fromDurationLike(t);
		if (!this.isValid || !r.isValid || 0 === r.as("milliseconds")) return [];
		let { s: n } = this,
			i = 1,
			s,
			a = [];
		for (; n < this.e;) {
			let t = this.start.plus(r.mapUnits((e) => e * i));
			((s = +t > +this.e ? this.e : t), a.push(e.fromDateTimes(n, s)), (n = s), (i += 1));
		}
		return a;
	},
});
/** @line 4551 */
({
	method(other) {
		if (!this.isValid || !other.isValid) {
			return false;
		}
		return this.s.equals(other.s) && this.e.equals(other.e);
	},
});
/** @line 4551 */
({
	method(e) {
		return !this.isValid || !e.isValid ? !1 : this.s.equals(e.s) && this.e.equals(e.e);
	},
});
/** @line 4551 */
({
	method(e) {
		return !!this.isValid && !!e.isValid && this.s.equals(e.s) && this.e.equals(e.e);
	},
});
/** @line 4566 */
({
	method(other) {
		if (!this.isValid) return this;
		const s2 = this.s > other.s ? this.s : other.s,
			e = this.e < other.e ? this.e : other.e;
		if (s2 >= e) {
			return null;
		} else {
			return _Interval.fromDateTimes(s2, e);
		}
	},
});
/** @line 4566 */
({
	method(e) {
		if (!this.isValid) return this;
		let n = this.s > e.s ? this.s : e.s,
			s = this.e < e.e ? this.e : e.e;
		return n >= s ? null : t.fromDateTimes(n, s);
	},
});
/** @line 4584 */
({
	method(other) {
		if (!this.isValid) return this;
		const s2 = this.s < other.s ? this.s : other.s,
			e = this.e > other.e ? this.e : other.e;
		return _Interval.fromDateTimes(s2, e);
	},
});
/** @line 4600 */
({
	method(intervals) {
		const [found, final] = intervals
			.sort((a, b) => a.s - b.s)
			.reduce(
				([sofar, current], item) => {
					if (!current) {
						return [sofar, item];
					} else if (current.overlaps(item) || current.abutsStart(item)) {
						return [sofar, current.union(item)];
					} else {
						return [sofar.concat([current]), item];
					}
				},
				[[], null],
			);
		if (final) {
			found.push(final);
		}
		return found;
	},
});
/** @line 4600 */
({
	method(e) {
		let [n, s] = e
			.sort((r, i) => r.s - i.s)
			.reduce(
				([r, i], a) =>
					i ? (i.overlaps(a) || i.abutsStart(a) ? [r, i.union(a)] : [r.concat([i]), a]) : [r, a],
				[[], null],
			);
		return (s && n.push(s), n);
	},
});
/** @line 4604 */
([sofar, current], item) => {
	if (!current) {
		return [sofar, item];
	} else if (current.overlaps(item) || current.abutsStart(item)) {
		return [sofar, current.union(item)];
	} else {
		return [sofar.concat([current]), item];
	}
};
/** @line 4604 */
([r, i], a) =>
	i ? (i.overlaps(a) || i.abutsStart(a) ? [r, i.union(a)] : [r.concat([i]), a]) : [r, a];
/** @line 4626 */
({
	method(intervals) {
		let start = null,
			currentCount = 0;
		const results = [],
			ends = intervals.map((i) => [
				{ time: i.s, type: "s" },
				{ time: i.e, type: "e" },
			]),
			flattened = Array.prototype.concat(...ends),
			arr = flattened.sort((a, b) => a.time - b.time);
		for (const i of arr) {
			currentCount += i.type === "s" ? 1 : -1;
			if (currentCount === 1) {
				start = i.time;
			} else {
				if (start && +start !== +i.time) {
					results.push(_Interval.fromDateTimes(start, i.time));
				}
				start = null;
			}
		}
		return _Interval.merge(results);
	},
});
/** @line 4626 */
({
	method(e) {
		let n = null,
			s = 0,
			r = [],
			i = e.map((u) => [
				{ time: u.s, type: "s" },
				{ time: u.e, type: "e" },
			]),
			a = Array.prototype.concat(...i),
			o = a.sort((u, l) => u.time - l.time);
		for (let u of o)
			((s += u.type === "s" ? 1 : -1),
				s === 1
					? (n = u.time)
					: (n && +n != +u.time && r.push(t.fromDateTimes(n, u.time)), (n = null)));
		return t.merge(r);
	},
});
/** @line 4626 */
({
	method(t) {
		let r = null,
			n = 0,
			i = [],
			s = t.map((e) => [
				{ time: e.s, type: "s" },
				{ time: e.e, type: "e" },
			]);
		for (let t of Array.prototype.concat(...s).sort((e, t) => e.time - t.time))
			1 === (n += "s" === t.type ? 1 : -1)
				? (r = t.time)
				: (r && +r != +t.time && i.push(e.fromDateTimes(r, t.time)), (r = null));
		return e.merge(i);
	},
});
/** @line 4678 */
({
	method() {
		if (this.isValid) {
			return `Interval { start: ${this.s.toISO()}, end: ${this.e.toISO()} }`;
		} else {
			return `Interval { Invalid, reason: ${this.invalidReason} }`;
		}
	},
});
/** @line 4755 */
({
	method(dateFormat, { separator = " \u2013 " } = {}) {
		if (!this.isValid) return INVALID$1;
		return `${this.s.toFormat(dateFormat)}${separator}${this.e.toFormat(dateFormat)}`;
	},
});
/** @line 4800 */
({
	method(zone = Settings.defaultZone) {
		const proto = DateTime.now().setZone(zone).set({ month: 12 });
		return !zone.isUniversal && proto.offset !== proto.set({ month: 6 }).offset;
	},
});
/** @line 4989 */
(function dayDiff(earlier, later) {
	const utcDayStart = (dt) => dt.toUTC(0, { keepLocalTime: true }).startOf("day").valueOf(),
		ms = utcDayStart(later) - utcDayStart(earlier);
	return Math.floor(Duration.fromMillis(ms).as("days"));
});
/** @line 4989 */
(function Rt(t, e) {
	let n = (r) => r.toUTC(0, { keepLocalTime: !0 }).startOf("day").valueOf(),
		s = n(e) - n(t);
	return Math.floor(O.fromMillis(s).as("days"));
});
/** @line 4995 */
(function highOrderDiffs(cursor, later, units) {
	const differs = [
		["years", (a, b) => b.year - a.year],
		["quarters", (a, b) => b.quarter - a.quarter + (b.year - a.year) * 4],
		["months", (a, b) => b.month - a.month + (b.year - a.year) * 12],
		[
			"weeks",
			(a, b) => {
				const days = dayDiff(a, b);
				return (days - (days % 7)) / 7;
			},
		],
		["days", dayDiff],
	];
	const results = {};
	const earlier = cursor;
	let lowestOrder, highWater;
	for (const [unit, differ] of differs) {
		if (units.indexOf(unit) >= 0) {
			lowestOrder = unit;
			results[unit] = differ(cursor, later);
			highWater = earlier.plus(results);
			if (highWater > later) {
				results[unit]--;
				cursor = earlier.plus(results);
				if (cursor > later) {
					highWater = cursor;
					results[unit]--;
					cursor = earlier.plus(results);
				}
			} else {
				cursor = highWater;
			}
		}
	}
	return [cursor, results, highWater, lowestOrder];
});
/** @line 4995 */
(function xr(t, e, n) {
	let s = [
			["years", (u, l) => l.year - u.year],
			["quarters", (u, l) => l.quarter - u.quarter + (l.year - u.year) * 4],
			["months", (u, l) => l.month - u.month + (l.year - u.year) * 12],
			[
				"weeks",
				(u, l) => {
					let f = Rt(u, l);
					return (f - (f % 7)) / 7;
				},
			],
			["days", Rt],
		],
		r = {},
		i = t,
		a,
		o;
	for (let [u, l] of s)
		n.indexOf(u) >= 0 &&
			((a = u),
			(r[u] = l(t, e)),
			(o = i.plus(r)),
			o > e ? (r[u]--, (t = i.plus(r)), t > e && ((o = t), r[u]--, (t = i.plus(r)))) : (t = o));
	return [t, r, o, a];
});
/** @line 5053 */
(function diff(earlier, later, units, opts) {
	let [cursor, results, highWater, lowestOrder] = highOrderDiffs(earlier, later, units);
	const remainingMillis = later - cursor;
	const lowerOrderUnits = units.filter(
		(u) => ["hours", "minutes", "seconds", "milliseconds"].indexOf(u) >= 0,
	);
	if (lowerOrderUnits.length === 0) {
		if (highWater < later) {
			highWater = cursor.plus({ [lowestOrder]: 1 });
		}
		if (highWater !== cursor) {
			results[lowestOrder] = (results[lowestOrder] || 0) + remainingMillis / (highWater - cursor);
		}
	}
	const duration = Duration.fromObject(results, opts);
	if (lowerOrderUnits.length > 0) {
		return Duration.fromMillis(remainingMillis, opts)
			.shiftTo(...lowerOrderUnits)
			.plus(duration);
	} else {
		return duration;
	}
});
/** @line 5053 */
(function Fr(t, e, n, s) {
	let [r, i, a, o] = xr(t, e, n),
		u = e - r,
		l = n.filter((m) => ["hours", "minutes", "seconds", "milliseconds"].indexOf(m) >= 0);
	l.length === 0 &&
		(a < e && (a = r.plus({ [o]: 1 })), a !== r && (i[o] = (i[o] || 0) + u / (a - r)));
	let f = O.fromObject(i, s);
	return l.length > 0
		? O.fromMillis(u, s)
				.shiftTo(...l)
				.plus(f)
		: f;
});
/** @line 5085 */
(function rc(e, t = (e) => e) {
	return {
		regex: e,
		deser: ([e]) =>
			t(
				(function (e) {
					let t = parseInt(e, 10);
					if (!isNaN(t)) return t;
					t = "";
					for (let r = 0; r < e.length; r++) {
						let n = e.charCodeAt(r);
						if (-1 !== e[r].search(eh.hanidec)) t += em.indexOf(e[r]);
						else
							for (let e in ed) {
								let [r, i] = ed[e];
								n >= r && n <= i && (t += n - r);
							}
					}
					return parseInt(t, 10);
				})(e),
			),
	};
});
/** @line 5106 */
(function oneOf(strings, startIndex) {
	if (strings === null) {
		return null;
	} else {
		return {
			regex: RegExp(strings.map(fixListRegex).join("|")),
			deser: ([s2]) =>
				strings.findIndex((i) => stripInsensitivities(s2) === stripInsensitivities(i)) + startIndex,
		};
	}
});
/** @line 5106 */
(function C(t, e) {
	return t === null
		? null
		: {
				regex: RegExp(t.map(Cr).join("|")),
				deser: ([n]) => t.findIndex((s) => qt(n) === qt(s)) + e,
			};
});
/** @line 5106 */
(function rg(e, t) {
	return null === e
		? null
		: {
				regex: RegExp(e.map(rf).join("|")),
				deser: ([r]) => e.findIndex((e) => ry(r) === ry(e)) + t,
			};
});
/** @line 5134 */
(function unitForToken(token, loc) {
	const one = digitRegex(loc),
		two = digitRegex(loc, "{2}"),
		three = digitRegex(loc, "{3}"),
		four = digitRegex(loc, "{4}"),
		six = digitRegex(loc, "{6}"),
		oneOrTwo = digitRegex(loc, "{1,2}"),
		oneToThree = digitRegex(loc, "{1,3}"),
		oneToSix = digitRegex(loc, "{1,6}"),
		oneToNine = digitRegex(loc, "{1,9}"),
		twoToFour = digitRegex(loc, "{2,4}"),
		fourToSix = digitRegex(loc, "{4,6}"),
		literal = (t) => ({ regex: RegExp(escapeToken(t.val)), deser: ([s2]) => s2, literal: true }),
		unitate = (t) => {
			if (token.literal) {
				return literal(t);
			}
			switch (t.val) {
				// era
				case "G":
					return oneOf(loc.eras("short"), 0);
				case "GG":
					return oneOf(loc.eras("long"), 0);
				// years
				case "y":
					return intUnit(oneToSix);
				case "yy":
					return intUnit(twoToFour, untruncateYear);
				case "yyyy":
					return intUnit(four);
				case "yyyyy":
					return intUnit(fourToSix);
				case "yyyyyy":
					return intUnit(six);
				// months
				case "M":
					return intUnit(oneOrTwo);
				case "MM":
					return intUnit(two);
				case "MMM":
					return oneOf(loc.months("short", true), 1);
				case "MMMM":
					return oneOf(loc.months("long", true), 1);
				case "L":
					return intUnit(oneOrTwo);
				case "LL":
					return intUnit(two);
				case "LLL":
					return oneOf(loc.months("short", false), 1);
				case "LLLL":
					return oneOf(loc.months("long", false), 1);
				// dates
				case "d":
					return intUnit(oneOrTwo);
				case "dd":
					return intUnit(two);
				// ordinals
				case "o":
					return intUnit(oneToThree);
				case "ooo":
					return intUnit(three);
				// time
				case "HH":
					return intUnit(two);
				case "H":
					return intUnit(oneOrTwo);
				case "hh":
					return intUnit(two);
				case "h":
					return intUnit(oneOrTwo);
				case "mm":
					return intUnit(two);
				case "m":
					return intUnit(oneOrTwo);
				case "q":
					return intUnit(oneOrTwo);
				case "qq":
					return intUnit(two);
				case "s":
					return intUnit(oneOrTwo);
				case "ss":
					return intUnit(two);
				case "S":
					return intUnit(oneToThree);
				case "SSS":
					return intUnit(three);
				case "u":
					return simple(oneToNine);
				case "uu":
					return simple(oneOrTwo);
				case "uuu":
					return intUnit(one);
				// meridiem
				case "a":
					return oneOf(loc.meridiems(), 0);
				// weekYear (k)
				case "kkkk":
					return intUnit(four);
				case "kk":
					return intUnit(twoToFour, untruncateYear);
				// weekNumber (W)
				case "W":
					return intUnit(oneOrTwo);
				case "WW":
					return intUnit(two);
				// weekdays
				case "E":
				case "c":
					return intUnit(one);
				case "EEE":
					return oneOf(loc.weekdays("short", false), 1);
				case "EEEE":
					return oneOf(loc.weekdays("long", false), 1);
				case "ccc":
					return oneOf(loc.weekdays("short", true), 1);
				case "cccc":
					return oneOf(loc.weekdays("long", true), 1);
				// offset/zone
				case "Z":
				case "ZZ":
					return offset(new RegExp(`([+-]${oneOrTwo.source})(?::(${two.source}))?`), 2);
				case "ZZZ":
					return offset(new RegExp(`([+-]${oneOrTwo.source})(${two.source})?`), 2);
				// we don't support ZZZZ (PST) or ZZZZZ (Pacific Standard Time) in parsing
				// because we don't have any way to figure out what they are
				case "z":
					return simple(/[a-z_+-/]{1,256}?/i);
				// this special-case "token" represents a place where a macro-token expanded into a white-space literal
				// in this case we accept any non-newline white-space
				case " ":
					return simple(/[^\S\n\r]/);
				default:
					return literal(t);
			}
		};
	const unit = unitate(token) || {
		invalidReason: MISSING_FTP,
	};
	unit.token = token;
	return unit;
});
/** @line 5134 */
(function Lr(t, e) {
	let n = V(e),
		s = V(e, "{2}"),
		r = V(e, "{3}"),
		i = V(e, "{4}"),
		a = V(e, "{6}"),
		o = V(e, "{1,2}"),
		u = V(e, "{1,3}"),
		l = V(e, "{1,6}"),
		f = V(e, "{1,9}"),
		m = V(e, "{2,4}"),
		g = V(e, "{4,6}"),
		d = (L) => ({ regex: RegExp(Wr(L.val)), deser: ([j]) => j, literal: !0 }),
		b = ((L) => {
			if (t.literal) return d(L);
			switch (L.val) {
				case "G":
					return C(e.eras("short"), 0);
				case "GG":
					return C(e.eras("long"), 0);
				case "y":
					return y(l);
				case "yy":
					return y(m, ut);
				case "yyyy":
					return y(i);
				case "yyyyy":
					return y(g);
				case "yyyyyy":
					return y(a);
				case "M":
					return y(o);
				case "MM":
					return y(s);
				case "MMM":
					return C(e.months("short", !0), 1);
				case "MMMM":
					return C(e.months("long", !0), 1);
				case "L":
					return y(o);
				case "LL":
					return y(s);
				case "LLL":
					return C(e.months("short", !1), 1);
				case "LLLL":
					return C(e.months("long", !1), 1);
				case "d":
					return y(o);
				case "dd":
					return y(s);
				case "o":
					return y(u);
				case "ooo":
					return y(r);
				case "HH":
					return y(s);
				case "H":
					return y(o);
				case "hh":
					return y(s);
				case "h":
					return y(o);
				case "mm":
					return y(s);
				case "m":
					return y(o);
				case "q":
					return y(o);
				case "qq":
					return y(s);
				case "s":
					return y(o);
				case "ss":
					return y(s);
				case "S":
					return y(u);
				case "SSS":
					return y(r);
				case "u":
					return pe(f);
				case "uu":
					return pe(o);
				case "uuu":
					return y(n);
				case "a":
					return C(e.meridiems(), 0);
				case "kkkk":
					return y(i);
				case "kk":
					return y(m, ut);
				case "W":
					return y(o);
				case "WW":
					return y(s);
				case "E":
				case "c":
					return y(n);
				case "EEE":
					return C(e.weekdays("short", !1), 1);
				case "EEEE":
					return C(e.weekdays("long", !1), 1);
				case "ccc":
					return C(e.weekdays("short", !0), 1);
				case "cccc":
					return C(e.weekdays("long", !0), 1);
				case "Z":
				case "ZZ":
					return Ht(new RegExp(`([+-]${o.source})(?::(${s.source}))?`), 2);
				case "ZZZ":
					return Ht(new RegExp(`([+-]${o.source})(${s.source})?`), 2);
				case "z":
					return pe(/[a-z_+-/]{1,256}?/i);
				case " ":
					return pe(/[^\S\n\r]/);
				default:
					return d(L);
			}
		})(t) || { invalidReason: br };
	return ((b.token = t), b);
});
/** @line 5147 */
(t) => {
	if (token.literal) {
		return literal(t);
	}
	switch (t.val) {
		// era
		case "G":
			return oneOf(loc.eras("short"), 0);
		case "GG":
			return oneOf(loc.eras("long"), 0);
		// years
		case "y":
			return intUnit(oneToSix);
		case "yy":
			return intUnit(twoToFour, untruncateYear);
		case "yyyy":
			return intUnit(four);
		case "yyyyy":
			return intUnit(fourToSix);
		case "yyyyyy":
			return intUnit(six);
		// months
		case "M":
			return intUnit(oneOrTwo);
		case "MM":
			return intUnit(two);
		case "MMM":
			return oneOf(loc.months("short", true), 1);
		case "MMMM":
			return oneOf(loc.months("long", true), 1);
		case "L":
			return intUnit(oneOrTwo);
		case "LL":
			return intUnit(two);
		case "LLL":
			return oneOf(loc.months("short", false), 1);
		case "LLLL":
			return oneOf(loc.months("long", false), 1);
		// dates
		case "d":
			return intUnit(oneOrTwo);
		case "dd":
			return intUnit(two);
		// ordinals
		case "o":
			return intUnit(oneToThree);
		case "ooo":
			return intUnit(three);
		// time
		case "HH":
			return intUnit(two);
		case "H":
			return intUnit(oneOrTwo);
		case "hh":
			return intUnit(two);
		case "h":
			return intUnit(oneOrTwo);
		case "mm":
			return intUnit(two);
		case "m":
			return intUnit(oneOrTwo);
		case "q":
			return intUnit(oneOrTwo);
		case "qq":
			return intUnit(two);
		case "s":
			return intUnit(oneOrTwo);
		case "ss":
			return intUnit(two);
		case "S":
			return intUnit(oneToThree);
		case "SSS":
			return intUnit(three);
		case "u":
			return simple(oneToNine);
		case "uu":
			return simple(oneOrTwo);
		case "uuu":
			return intUnit(one);
		// meridiem
		case "a":
			return oneOf(loc.meridiems(), 0);
		// weekYear (k)
		case "kkkk":
			return intUnit(four);
		case "kk":
			return intUnit(twoToFour, untruncateYear);
		// weekNumber (W)
		case "W":
			return intUnit(oneOrTwo);
		case "WW":
			return intUnit(two);
		// weekdays
		case "E":
		case "c":
			return intUnit(one);
		case "EEE":
			return oneOf(loc.weekdays("short", false), 1);
		case "EEEE":
			return oneOf(loc.weekdays("long", false), 1);
		case "ccc":
			return oneOf(loc.weekdays("short", true), 1);
		case "cccc":
			return oneOf(loc.weekdays("long", true), 1);
		// offset/zone
		case "Z":
		case "ZZ":
			return offset(new RegExp(`([+-]${oneOrTwo.source})(?::(${two.source}))?`), 2);
		case "ZZZ":
			return offset(new RegExp(`([+-]${oneOrTwo.source})(${two.source})?`), 2);
		// we don't support ZZZZ (PST) or ZZZZZ (Pacific Standard Time) in parsing
		// because we don't have any way to figure out what they are
		case "z":
			return simple(/[a-z_+-/]{1,256}?/i);
		// this special-case "token" represents a place where a macro-token expanded into a white-space literal
		// in this case we accept any non-newline white-space
		case " ":
			return simple(/[^\S\n\r]/);
		default:
			return literal(t);
	}
};
/** @line 5147 */
(L) => {
	if (t.literal) return d(L);
	switch (L.val) {
		case "G":
			return C(e.eras("short"), 0);
		case "GG":
			return C(e.eras("long"), 0);
		case "y":
			return y(l);
		case "yy":
			return y(m, ut);
		case "yyyy":
			return y(i);
		case "yyyyy":
			return y(g);
		case "yyyyyy":
			return y(a);
		case "M":
			return y(o);
		case "MM":
			return y(s);
		case "MMM":
			return C(e.months("short", !0), 1);
		case "MMMM":
			return C(e.months("long", !0), 1);
		case "L":
			return y(o);
		case "LL":
			return y(s);
		case "LLL":
			return C(e.months("short", !1), 1);
		case "LLLL":
			return C(e.months("long", !1), 1);
		case "d":
			return y(o);
		case "dd":
			return y(s);
		case "o":
			return y(u);
		case "ooo":
			return y(r);
		case "HH":
			return y(s);
		case "H":
			return y(o);
		case "hh":
			return y(s);
		case "h":
			return y(o);
		case "mm":
			return y(s);
		case "m":
			return y(o);
		case "q":
			return y(o);
		case "qq":
			return y(s);
		case "s":
			return y(o);
		case "ss":
			return y(s);
		case "S":
			return y(u);
		case "SSS":
			return y(r);
		case "u":
			return pe(f);
		case "uu":
			return pe(o);
		case "uuu":
			return y(n);
		case "a":
			return C(e.meridiems(), 0);
		case "kkkk":
			return y(i);
		case "kk":
			return y(m, ut);
		case "W":
			return y(o);
		case "WW":
			return y(s);
		case "E":
		case "c":
			return y(n);
		case "EEE":
			return C(e.weekdays("short", !1), 1);
		case "EEEE":
			return C(e.weekdays("long", !1), 1);
		case "ccc":
			return C(e.weekdays("short", !0), 1);
		case "cccc":
			return C(e.weekdays("long", !0), 1);
		case "Z":
		case "ZZ":
			return Ht(new RegExp(`([+-]${o.source})(?::(${s.source}))?`), 2);
		case "ZZZ":
			return Ht(new RegExp(`([+-]${o.source})(${s.source})?`), 2);
		case "z":
			return pe(/[a-z_+-/]{1,256}?/i);
		case " ":
			return pe(/[^\S\n\r]/);
		default:
			return d(L);
	}
};
/** @line 5147 */
(f) => {
	if (t.literal) return m(f);
	switch (f.val) {
		case "G":
			return rg(e.eras("short"), 0);
		case "GG":
			return rg(e.eras("long"), 0);
		case "y":
			return rc(u);
		case "yy":
		case "kk":
			return rc(h, e4);
		case "yyyy":
		case "kkkk":
			return rc(s);
		case "yyyyy":
			return rc(d);
		case "yyyyyy":
			return rc(a);
		case "M":
		case "L":
		case "d":
		case "H":
		case "h":
		case "m":
		case "q":
		case "s":
		case "W":
			return rc(o);
		case "MM":
		case "LL":
		case "dd":
		case "HH":
		case "hh":
		case "mm":
		case "qq":
		case "ss":
		case "WW":
			return rc(n);
		case "MMM":
			return rg(e.months("short", !0), 1);
		case "MMMM":
			return rg(e.months("long", !0), 1);
		case "LLL":
			return rg(e.months("short", !1), 1);
		case "LLLL":
			return rg(e.months("long", !1), 1);
		case "o":
		case "S":
			return rc(l);
		case "ooo":
		case "SSS":
			return rc(i);
		case "u":
			return rp(c);
		case "uu":
			return rp(o);
		case "uuu":
		case "E":
		case "c":
			return rc(r);
		case "a":
			return rg(e.meridiems(), 0);
		case "EEE":
			return rg(e.weekdays("short", !1), 1);
		case "EEEE":
			return rg(e.weekdays("long", !1), 1);
		case "ccc":
			return rg(e.weekdays("short", !0), 1);
		case "cccc":
			return rg(e.weekdays("long", !0), 1);
		case "Z":
		case "ZZ":
			return rw(RegExp(`([+-]${o.source})(?::(${n.source}))?`), 2);
		case "ZZZ":
			return rw(RegExp(`([+-]${o.source})(${n.source})?`), 2);
		case "z":
			return rp(/[a-z_+-/]{1,256}?/i);
		case " ":
			return rp(/[^\S\n\r]/);
		default:
			return m(f);
	}
};
/** @line 5322 */
(function tokenForPart(part, formatOpts, resolvedOpts) {
	const { type, value } = part;
	if (type === "literal") {
		const isSpace = /^\s+$/.test(value);
		return {
			literal: !isSpace,
			val: isSpace ? " " : value,
		};
	}
	const style = formatOpts[type];
	let actualType = type;
	if (type === "hour") {
		if (formatOpts.hour12 != null) {
			actualType = formatOpts.hour12 ? "hour12" : "hour24";
		} else if (formatOpts.hourCycle != null) {
			if (formatOpts.hourCycle === "h11" || formatOpts.hourCycle === "h12") {
				actualType = "hour12";
			} else {
				actualType = "hour24";
			}
		} else {
			actualType = resolvedOpts.hour12 ? "hour12" : "hour24";
		}
	}
	let val = partTypeStyleToTokenVal[actualType];
	if (typeof val === "object") {
		val = val[style];
	}
	if (val) {
		return {
			literal: false,
			val,
		};
	}
	return void 0;
});
/** @line 5322 */
(function Zr(t, e, n) {
	let { type: s, value: r } = t;
	if (s === "literal") {
		let u = /^\s+$/.test(r);
		return { literal: !u, val: u ? " " : r };
	}
	let i = e[s],
		a = s;
	s === "hour" &&
		(e.hour12 != null
			? (a = e.hour12 ? "hour12" : "hour24")
			: e.hourCycle != null
				? e.hourCycle === "h11" || e.hourCycle === "h12"
					? (a = "hour12")
					: (a = "hour24")
				: (a = n.hour12 ? "hour12" : "hour24"));
	let o = $r[a];
	if ((typeof o == "object" && (o = o[i]), o)) return { literal: !1, val: o };
});
/** @line 5322 */
(function (e, t, r) {
	let { type: n, value: i } = e;
	if ("literal" === n) {
		let e = /^\s+$/.test(i);
		return { literal: !e, val: e ? " " : i };
	}
	let s = t[n],
		a = n;
	"hour" === n &&
		(a =
			null != t.hour12
				? t.hour12
					? "hour12"
					: "hour24"
				: null != t.hourCycle
					? "h11" === t.hourCycle || "h12" === t.hourCycle
						? "hour12"
						: "hour24"
					: r.hour12
						? "hour12"
						: "hour24");
	let o = rk[a];
	if (("object" == typeof o && (o = o[s]), o)) return { literal: !1, val: o };
});
/** @line 5369 */
(function buildRegex(units) {
	const re = units.map((u) => u.regex).reduce((f, r) => `${f}(${r.source})`, "");
	return [`^${re}$`, units];
});
/** @line 5369 */
(function Ar(t) {
	return [`^${t.map((n) => n.regex).reduce((n, s) => `${n}(${s.source})`, "")}$`, t];
});
/** @line 5374 */
(function match(input, regex, handlers) {
	const matches = input.match(regex);
	if (matches) {
		const all = {};
		let matchIndex = 1;
		for (const i in handlers) {
			if (hasOwnProperty(handlers, i)) {
				const h = handlers[i],
					groups = h.groups ? h.groups + 1 : 1;
				if (!h.literal && h.token) {
					all[h.token.val[0]] = h.deser(matches.slice(matchIndex, matchIndex + groups));
				}
				matchIndex += groups;
			}
		}
		return [matches, all];
	} else {
		return [matches, {}];
	}
});
/** @line 5374 */
(function zr(t, e, n) {
	let s = t.match(e);
	if (s) {
		let r = {},
			i = 1;
		for (let a in n)
			if (ne(n, a)) {
				let o = n[a],
					u = o.groups ? o.groups + 1 : 1;
				(!o.literal && o.token && (r[o.token.val[0]] = o.deser(s.slice(i, i + u))), (i += u));
			}
		return [s, r];
	} else return [s, {}];
});
/** @line 5396 */
(function dateTimeFromMatches(matches) {
	const toField = (token) => {
		switch (token) {
			case "S":
				return "millisecond";
			case "s":
				return "second";
			case "m":
				return "minute";
			case "h":
			case "H":
				return "hour";
			case "d":
				return "day";
			case "o":
				return "ordinal";
			case "L":
			case "M":
				return "month";
			case "y":
				return "year";
			case "E":
			case "c":
				return "weekday";
			case "W":
				return "weekNumber";
			case "k":
				return "weekYear";
			case "q":
				return "quarter";
			default:
				return null;
		}
	};
	let zone = null;
	let specificOffset;
	if (!isUndefined(matches.z)) {
		zone = IANAZone.create(matches.z);
	}
	if (!isUndefined(matches.Z)) {
		if (!zone) {
			zone = new FixedOffsetZone(matches.Z);
		}
		specificOffset = matches.Z;
	}
	if (!isUndefined(matches.q)) {
		matches.M = (matches.q - 1) * 3 + 1;
	}
	if (!isUndefined(matches.h)) {
		if (matches.h < 12 && matches.a === 1) {
			matches.h += 12;
		} else if (matches.h === 12 && matches.a === 0) {
			matches.h = 0;
		}
	}
	if (matches.G === 0 && matches.y) {
		matches.y = -matches.y;
	}
	if (!isUndefined(matches.u)) {
		matches.S = parseMillis(matches.u);
	}
	const vals = Object.keys(matches).reduce((r, k) => {
		const f = toField(k);
		if (f) {
			r[f] = matches[k];
		}
		return r;
	}, {});
	return [vals, zone, specificOffset];
});
/** @line 5396 */
(function Ur(t) {
	let e = (i) => {
			switch (i) {
				case "S":
					return "millisecond";
				case "s":
					return "second";
				case "m":
					return "minute";
				case "h":
				case "H":
					return "hour";
				case "d":
					return "day";
				case "o":
					return "ordinal";
				case "L":
				case "M":
					return "month";
				case "y":
					return "year";
				case "E":
				case "c":
					return "weekday";
				case "W":
					return "weekNumber";
				case "k":
					return "weekYear";
				case "q":
					return "quarter";
				default:
					return null;
			}
		},
		n = null,
		s;
	return (
		h(t.z) || (n = z.create(t.z)),
		h(t.Z) || (n || (n = new I(t.Z)), (s = t.Z)),
		h(t.q) || (t.M = (t.q - 1) * 3 + 1),
		h(t.h) || (t.h < 12 && t.a === 1 ? (t.h += 12) : t.h === 12 && t.a === 0 && (t.h = 0)),
		t.G === 0 && t.y && (t.y = -t.y),
		h(t.u) || (t.S = ht(t.u)),
		[
			Object.keys(t).reduce((i, a) => {
				let o = e(a);
				return (o && (i[o] = t[a]), i);
			}, {}),
			n,
			s,
		]
	);
});
/** @line 5397 */
(token) => {
	switch (token) {
		case "S":
			return "millisecond";
		case "s":
			return "second";
		case "m":
			return "minute";
		case "h":
		case "H":
			return "hour";
		case "d":
			return "day";
		case "o":
			return "ordinal";
		case "L":
		case "M":
			return "month";
		case "y":
			return "year";
		case "E":
		case "c":
			return "weekday";
		case "W":
			return "weekNumber";
		case "k":
			return "weekYear";
		case "q":
			return "quarter";
		default:
			return null;
	}
};
/** @line 5464 */
(e, t) => {
	let r = ((e) => {
		switch (e) {
			case "S":
				return "millisecond";
			case "s":
				return "second";
			case "m":
				return "minute";
			case "h":
			case "H":
				return "hour";
			case "d":
				return "day";
			case "o":
				return "ordinal";
			case "L":
			case "M":
				return "month";
			case "y":
				return "year";
			case "E":
			case "c":
				return "weekday";
			case "W":
				return "weekNumber";
			case "k":
				return "weekYear";
			case "q":
				return "quarter";
			default:
				return null;
		}
	})(t);
	return (r && (e[r] = i[t]), e);
};
/** @line 5486 */
(function maybeExpandMacroToken(token, locale) {
	if (token.literal) {
		return token;
	}
	const formatOpts = Formatter.macroTokenToFormatOpts(token.val);
	const tokens = formatOptsToTokens(formatOpts, locale);
	if (tokens == null || tokens.includes(void 0)) {
		return token;
	}
	return tokens;
});
/** @line 5486 */
(function qr(t, e) {
	if (t.literal) return t;
	let n = D.macroTokenToFormatOpts(t.val),
		s = _n(n, e);
	return s == null || s.includes(void 0) ? t : s;
});
/** @line 5486 */
(function (e, t) {
	if (e.literal) return e;
	let r = rb(tg.macroTokenToFormatOpts(e.val), t);
	return null == r || r.includes(void 0) ? e : r;
});
/** @line 5501 */
(function rT(e, t) {
	return Array.prototype.concat(
		...e.map((e) =>
			(function (e, t) {
				if (e.literal) return e;
				let r = rb(tg.macroTokenToFormatOpts(e.val), t);
				return null == r || r.includes(void 0) ? e : r;
			})(e, t),
		),
	);
});
/** @line 5510 */
({
	method(locale, format) {
		this.locale = locale;
		this.format = format;
		this.tokens = expandMacroTokens(Formatter.parseFormat(format), locale);
		this.units = this.tokens.map((t) => unitForToken(t, locale));
		this.disqualifyingUnit = this.units.find((t) => t.invalidReason);
		if (!this.disqualifyingUnit) {
			const [regexString, handlers] = buildRegex(this.units);
			this.regex = RegExp(regexString, "i");
			this.handlers = handlers;
		}
	},
});
/** @line 5510 */
({
	method(e, n) {
		if (
			((this.locale = e),
			(this.format = n),
			(this.tokens = Pn(D.parseFormat(n), e)),
			(this.units = this.tokens.map((s) => Lr(s, e))),
			(this.disqualifyingUnit = this.units.find((s) => s.invalidReason)),
			!this.disqualifyingUnit)
		) {
			let [s, r] = Ar(this.units);
			((this.regex = RegExp(s, "i")), (this.handlers = r));
		}
	},
});
/** @line 5524 */
({
	method(input) {
		if (!this.isValid) {
			return { input, tokens: this.tokens, invalidReason: this.invalidReason };
		} else {
			const [rawMatches, matches] = match(input, this.regex, this.handlers),
				[result, zone, specificOffset] = matches
					? dateTimeFromMatches(matches)
					: [null, null, void 0];
			if (hasOwnProperty(matches, "a") && hasOwnProperty(matches, "H")) {
				throw new ConflictingSpecificationError(
					"Can't include meridiem when specifying 24-hour format",
				);
			}
			return {
				input,
				tokens: this.tokens,
				regex: this.regex,
				rawMatches,
				matches,
				result,
				zone,
				specificOffset,
			};
		}
	},
});
/** @line 5524 */
({
	method(e) {
		if (this.isValid) {
			let [n, s] = zr(e, this.regex, this.handlers),
				[r, i, a] = s ? Ur(s) : [null, null, void 0];
			if (ne(s, "a") && ne(s, "H"))
				throw new q("Can't include meridiem when specifying 24-hour format");
			return {
				input: e,
				tokens: this.tokens,
				regex: this.regex,
				rawMatches: n,
				matches: s,
				result: r,
				zone: i,
				specificOffset: a,
			};
		} else return { input: e, tokens: this.tokens, invalidReason: this.invalidReason };
	},
});
/** @line 5569 */
(function formatOptsToTokens(formatOpts, locale) {
	if (!formatOpts) {
		return null;
	}
	const formatter = Formatter.create(locale, formatOpts);
	const df = formatter.dtFormatter(getDummyDateTime());
	const parts = df.formatToParts();
	const resolvedOpts = df.resolvedOptions();
	return parts.map((p) => tokenForPart(p, formatOpts, resolvedOpts));
});
/** @line 5569 */
(function _n(t, e) {
	if (!t) return null;
	let s = D.create(e, t).dtFormatter(Rr()),
		r = s.formatToParts(),
		i = s.resolvedOptions();
	return r.map((a) => Zr(a, t, i));
});
/** @line 5569 */
(function rb(e, t) {
	if (!e) return null;
	let r = tg.create(t, e).dtFormatter((rv || (rv = rG.fromMillis(0x16a2e5618e3)), rv)),
		n = r.formatToParts(),
		i = r.resolvedOptions();
	return n.map((t) =>
		(function (e, t, r) {
			let { type: n, value: i } = e;
			if ("literal" === n) {
				let e = /^\s+$/.test(i);
				return { literal: !e, val: e ? " " : i };
			}
			let s = t[n],
				a = n;
			"hour" === n &&
				(a =
					null != t.hour12
						? t.hour12
							? "hour12"
							: "hour24"
						: null != t.hourCycle
							? "h11" === t.hourCycle || "h12" === t.hourCycle
								? "hour12"
								: "hour24"
							: r.hour12
								? "hour12"
								: "hour24");
			let o = rk[a];
			if (("object" == typeof o && (o = o[s]), o)) return { literal: !1, val: o };
		})(t, e, i),
	);
});
/** @line 5602 */
(function possiblyCachedLocalWeekData(dt) {
	if (dt.localWeekData === null) {
		dt.localWeekData = gregorianToWeek(
			dt.c,
			dt.loc.getMinDaysInFirstWeek(),
			dt.loc.getStartOfWeek(),
		);
	}
	return dt.localWeekData;
});
/** @line 5602 */
(function Ge(t) {
	return (
		t.localWeekData === null &&
			(t.localWeekData = Fe(t.c, t.loc.getMinDaysInFirstWeek(), t.loc.getStartOfWeek())),
		t.localWeekData
	);
});
/** @line 5602 */
(function rV(e) {
	return (
		null === e.localWeekData &&
			(e.localWeekData = eN(e.c, e.loc.getMinDaysInFirstWeek(), e.loc.getStartOfWeek())),
		e.localWeekData
	);
});
/** @line 5615 */
(function clone(inst, alts) {
	const current = {
		ts: inst.ts,
		zone: inst.zone,
		c: inst.c,
		o: inst.o,
		loc: inst.loc,
		invalid: inst.invalid,
	};
	return new DateTime({ ...current, ...alts, old: current });
});
/** @line 5629 */
(function fixOffset(localTS, o, tz) {
	let utcGuess = localTS - o * 60 * 1e3;
	const o2 = tz.offset(utcGuess);
	if (o === o2) {
		return [utcGuess, o];
	}
	utcGuess -= (o2 - o) * 60 * 1e3;
	const o3 = tz.offset(utcGuess);
	if (o2 === o3) {
		return [utcGuess, o2];
	}
	return [localTS - Math.min(o2, o3) * 60 * 1e3, Math.max(o2, o3)];
});
/** @line 5629 */
(function Bn(t, e, n) {
	let s = t - e * 60 * 1e3,
		r = n.offset(s);
	if (e === r) return [s, e];
	s -= (r - e) * 60 * 1e3;
	let i = n.offset(s);
	return r === i ? [s, r] : [t - Math.min(r, i) * 60 * 1e3, Math.max(r, i)];
});
/** @line 5629 */
(function rx(e, t, r) {
	let n = e - 60 * t * 1e3,
		i = r.offset(n);
	if (t === i) return [n, t];
	n -= (i - t) * 60 * 1e3;
	let s = r.offset(n);
	return i === s ? [n, i] : [e - 60 * Math.min(i, s) * 1e3, Math.max(i, s)];
});
/** @line 5655 */
(function tsToObj(ts, offset2) {
	ts += offset2 * 60 * 1e3;
	const d = new Date(ts);
	return {
		year: d.getUTCFullYear(),
		month: d.getUTCMonth() + 1,
		day: d.getUTCDate(),
		hour: d.getUTCHours(),
		minute: d.getUTCMinutes(),
		second: d.getUTCSeconds(),
		millisecond: d.getUTCMilliseconds(),
	};
});
/** @line 5655 */
(function rN(e, t) {
	let r = new Date((e += 60 * t * 1e3));
	return {
		year: r.getUTCFullYear(),
		month: r.getUTCMonth() + 1,
		day: r.getUTCDate(),
		hour: r.getUTCHours(),
		minute: r.getUTCMinutes(),
		second: r.getUTCSeconds(),
		millisecond: r.getUTCMilliseconds(),
	};
});
/** @line 5677 */
(function adjustTime(inst, dur) {
	const oPre = inst.o,
		year = inst.c.year + Math.trunc(dur.years),
		month = inst.c.month + Math.trunc(dur.months) + Math.trunc(dur.quarters) * 3,
		c = {
			...inst.c,
			year,
			month,
			day:
				Math.min(inst.c.day, daysInMonth(year, month)) +
				Math.trunc(dur.days) +
				Math.trunc(dur.weeks) * 7,
		},
		millisToAdd = Duration.fromObject({
			years: dur.years - Math.trunc(dur.years),
			quarters: dur.quarters - Math.trunc(dur.quarters),
			months: dur.months - Math.trunc(dur.months),
			weeks: dur.weeks - Math.trunc(dur.weeks),
			days: dur.days - Math.trunc(dur.days),
			hours: dur.hours,
			minutes: dur.minutes,
			seconds: dur.seconds,
			milliseconds: dur.milliseconds,
		}).as("milliseconds"),
		localTS = objToLocalTS(c);
	let [ts, o] = fixOffset(localTS, oPre, inst.zone);
	if (millisToAdd !== 0) {
		ts += millisToAdd;
		o = inst.zone.offset(ts);
	}
	return { ts, o };
});
/** @line 5677 */
(function Gt(t, e) {
	let n = t.o,
		s = t.c.year + Math.trunc(e.years),
		r = t.c.month + Math.trunc(e.months) + Math.trunc(e.quarters) * 3,
		i = {
			...t.c,
			year: s,
			month: r,
			day: Math.min(t.c.day, be(s, r)) + Math.trunc(e.days) + Math.trunc(e.weeks) * 7,
		},
		a = O.fromObject({
			years: e.years - Math.trunc(e.years),
			quarters: e.quarters - Math.trunc(e.quarters),
			months: e.months - Math.trunc(e.months),
			weeks: e.weeks - Math.trunc(e.weeks),
			days: e.days - Math.trunc(e.days),
			hours: e.hours,
			minutes: e.minutes,
			seconds: e.seconds,
			milliseconds: e.milliseconds,
		}).as("milliseconds"),
		o = Le(i),
		[u, l] = Bn(o, n, t.zone);
	return (a !== 0 && ((u += a), (l = t.zone.offset(u))), { ts: u, o: l });
});
/** @line 5677 */
(function rF(e, t) {
	let r = e.o,
		n = e.c.year + Math.trunc(t.years),
		i = e.c.month + Math.trunc(t.months) + 3 * Math.trunc(t.quarters),
		s = {
			...e.c,
			year: n,
			month: i,
			day: Math.min(e.c.day, e0(n, i)) + Math.trunc(t.days) + 7 * Math.trunc(t.weeks),
		},
		a = rs
			.fromObject({
				years: t.years - Math.trunc(t.years),
				quarters: t.quarters - Math.trunc(t.quarters),
				months: t.months - Math.trunc(t.months),
				weeks: t.weeks - Math.trunc(t.weeks),
				days: t.days - Math.trunc(t.days),
				hours: t.hours,
				minutes: t.minutes,
				seconds: t.seconds,
				milliseconds: t.milliseconds,
			})
			.as("milliseconds"),
		[o, l] = rx(e1(s), r, e.zone);
	return (0 !== a && ((o += a), (l = e.zone.offset(o))), { ts: o, o: l });
});
/** @line 5716 */
(function parseDataToDateTime(parsed, parsedZone, opts, format, text, specificOffset) {
	const { setZone, zone } = opts;
	if ((parsed && Object.keys(parsed).length !== 0) || parsedZone) {
		const interpretationZone = parsedZone || zone,
			inst = DateTime.fromObject(parsed, {
				...opts,
				zone: interpretationZone,
				specificOffset,
			});
		return setZone ? inst : inst.setZone(zone);
	} else {
		return DateTime.invalid(
			new Invalid("unparsable", `the input "${text}" can't be parsed as ${format}`),
		);
	}
});
/** @line 5716 */
(function X(t, e, n, s, r, i) {
	let { setZone: a, zone: o } = n;
	if ((t && Object.keys(t).length !== 0) || e) {
		let u = e || o,
			l = k.fromObject(t, { ...n, zone: u, specificOffset: i });
		return a ? l : l.setZone(o);
	} else return k.invalid(new M("unparsable", `the input "${r}" can't be parsed as ${s}`));
});
/** @line 5716 */
(function rC(e, t, r, n, i, s) {
	let { setZone: a, zone: o } = r;
	if ((!e || 0 === Object.keys(e).length) && !t)
		return rG.invalid(new eb("unparsable", `the input "${i}" can't be parsed as ${n}`));
	{
		let n = rG.fromObject(e, { ...r, zone: t || o, specificOffset: s });
		return a ? n : n.setZone(o);
	}
});
/** @line 5744 */
(function toISODate(o, extended, precision) {
	const longFormat = o.c.year > 9999 || o.c.year < 0;
	let c = "";
	if (longFormat && o.c.year >= 0) c += "+";
	c += padStart(o.c.year, longFormat ? 6 : 4);
	if (precision === "year") return c;
	if (extended) {
		c += "-";
		c += padStart(o.c.month);
		if (precision === "month") return c;
		c += "-";
	} else {
		c += padStart(o.c.month);
		if (precision === "month") return c;
	}
	c += padStart(o.c.day);
	return c;
});
/** @line 5744 */
(function Pe(t, e, n) {
	let s = t.c.year > 9999 || t.c.year < 0,
		r = "";
	if ((s && t.c.year >= 0 && (r += "+"), (r += p(t.c.year, s ? 6 : 4)), n === "year")) return r;
	if (e) {
		if (((r += "-"), (r += p(t.c.month)), n === "month")) return r;
		r += "-";
	} else if (((r += p(t.c.month)), n === "month")) return r;
	return ((r += p(t.c.day)), r);
});
/** @line 5744 */
(function rZ(e, t, r) {
	let n = e.c.year > 9999 || e.c.year < 0,
		i = "";
	if ((n && e.c.year >= 0 && (i += "+"), (i += eP(e.c.year, n ? 6 : 4)), "year" === r)) return i;
	if (t) {
		if (((i += "-"), (i += eP(e.c.month)), "month" === r)) return i;
		i += "-";
	} else if (((i += eP(e.c.month)), "month" === r)) return i;
	return i + eP(e.c.day);
});
/** @line 5763 */
(function toISOTime(
	o,
	extended,
	suppressSeconds,
	suppressMilliseconds,
	includeOffset,
	extendedZone,
	precision,
) {
	let showSeconds = !suppressSeconds || o.c.millisecond !== 0 || o.c.second !== 0,
		c = "";
	switch (precision) {
		case "day":
		case "month":
		case "year":
			break;
		default:
			c += padStart(o.c.hour);
			if (precision === "hour") break;
			if (extended) {
				c += ":";
				c += padStart(o.c.minute);
				if (precision === "minute") break;
				if (showSeconds) {
					c += ":";
					c += padStart(o.c.second);
				}
			} else {
				c += padStart(o.c.minute);
				if (precision === "minute") break;
				if (showSeconds) {
					c += padStart(o.c.second);
				}
			}
			if (precision === "second") break;
			if (showSeconds && (!suppressMilliseconds || o.c.millisecond !== 0)) {
				c += ".";
				c += padStart(o.c.millisecond, 3);
			}
	}
	if (includeOffset) {
		if (o.isOffsetFixed && o.offset === 0 && !extendedZone) {
			c += "Z";
		} else if (o.o < 0) {
			c += "-";
			c += padStart(Math.trunc(-o.o / 60));
			c += ":";
			c += padStart(Math.trunc(-o.o % 60));
		} else {
			c += "+";
			c += padStart(Math.trunc(o.o / 60));
			c += ":";
			c += padStart(Math.trunc(o.o % 60));
		}
	}
	if (extendedZone) {
		c += "[" + o.zone.ianaName + "]";
	}
	return c;
});
/** @line 5763 */
(function Pt(t, e, n, s, r, i, a) {
	let o = !n || t.c.millisecond !== 0 || t.c.second !== 0,
		u = "";
	switch (a) {
		case "day":
		case "month":
		case "year":
			break;
		default:
			if (((u += p(t.c.hour)), a === "hour")) break;
			if (e) {
				if (((u += ":"), (u += p(t.c.minute)), a === "minute")) break;
				o && ((u += ":"), (u += p(t.c.second)));
			} else {
				if (((u += p(t.c.minute)), a === "minute")) break;
				o && (u += p(t.c.second));
			}
			if (a === "second") break;
			o && (!s || t.c.millisecond !== 0) && ((u += "."), (u += p(t.c.millisecond, 3)));
	}
	return (
		r &&
			(t.isOffsetFixed && t.offset === 0 && !i
				? (u += "Z")
				: t.o < 0
					? ((u += "-"),
						(u += p(Math.trunc(-t.o / 60))),
						(u += ":"),
						(u += p(Math.trunc(-t.o % 60))))
					: ((u += "+"),
						(u += p(Math.trunc(t.o / 60))),
						(u += ":"),
						(u += p(Math.trunc(t.o % 60))))),
		i && (u += "[" + t.zone.ianaName + "]"),
		u
	);
});
/** @line 5763 */
(function rW(e, t, r, n, i, s, a) {
	let o = !r || 0 !== e.c.millisecond || 0 !== e.c.second,
		l = "";
	switch (a) {
		case "day":
		case "month":
		case "year":
			break;
		default:
			if (((l += eP(e.c.hour)), "hour" === a)) break;
			if (t) {
				if (((l += ":"), (l += eP(e.c.minute)), "minute" === a)) break;
				o && ((l += ":"), (l += eP(e.c.second)));
			} else {
				if (((l += eP(e.c.minute)), "minute" === a)) break;
				o && (l += eP(e.c.second));
			}
			if ("second" === a) break;
			o && (!n || 0 !== e.c.millisecond) && ((l += "."), (l += eP(e.c.millisecond, 3)));
	}
	return (
		i &&
			(e.isOffsetFixed && 0 === e.offset && !s
				? (l += "Z")
				: e.o < 0
					? ((l += "-"),
						(l += eP(Math.trunc(-e.o / 60))),
						(l += ":"),
						(l += eP(Math.trunc(-e.o % 60))))
					: ((l += "+"),
						(l += eP(Math.trunc(e.o / 60))),
						(l += ":"),
						(l += eP(Math.trunc(e.o % 60))))),
		s && (l += "[" + e.zone.ianaName + "]"),
		l
	);
});
/** @line 5865 */
(function normalizeUnit(unit) {
	const normalized = {
		year: "year",
		years: "year",
		month: "month",
		months: "month",
		day: "day",
		days: "day",
		hour: "hour",
		hours: "hour",
		minute: "minute",
		minutes: "minute",
		quarter: "quarter",
		quarters: "quarter",
		second: "second",
		seconds: "second",
		millisecond: "millisecond",
		milliseconds: "millisecond",
		weekday: "weekday",
		weekdays: "weekday",
		weeknumber: "weekNumber",
		weeksnumber: "weekNumber",
		weeknumbers: "weekNumber",
		weekyear: "weekYear",
		weekyears: "weekYear",
		ordinal: "ordinal",
	}[unit.toLowerCase()];
	if (!normalized) throw new InvalidUnitError(unit);
	return normalized;
});
/** @line 5898 */
(function normalizeUnitWithLocalWeeks(unit) {
	switch (unit.toLowerCase()) {
		case "localweekday":
		case "localweekdays":
			return "localWeekday";
		case "localweeknumber":
		case "localweeknumbers":
			return "localWeekNumber";
		case "localweekyear":
		case "localweekyears":
			return "localWeekYear";
		default:
			return normalizeUnit(unit);
	}
});
/** @line 5937 */
(function guessOffsetForZone(zone) {
	if (zoneOffsetTs === void 0) {
		zoneOffsetTs = Settings.now();
	}
	if (zone.type !== "iana") {
		return zone.offset(zoneOffsetTs);
	}
	const zoneName = zone.name;
	let offsetGuess = zoneOffsetGuessCache.get(zoneName);
	if (offsetGuess === void 0) {
		offsetGuess = zone.offset(zoneOffsetTs);
		zoneOffsetGuessCache.set(zoneName, offsetGuess);
	}
	return offsetGuess;
});
/** @line 5937 */
(function _r(t) {
	if ((he === void 0 && (he = T.now()), t.type !== "iana")) return t.offset(he);
	let e = t.name,
		n = lt.get(e);
	return (n === void 0 && ((n = t.offset(he)), lt.set(e, n)), n);
});
/** @line 5959 */
(function quickDT(obj, opts) {
	const zone = normalizeZone(opts.zone, Settings.defaultZone);
	if (!zone.isValid) {
		return DateTime.invalid(unsupportedZone(zone));
	}
	const loc = Locale.fromObject(opts);
	let ts, o;
	if (!isUndefined(obj.year)) {
		for (const u of orderedUnits) {
			if (isUndefined(obj[u])) {
				obj[u] = defaultUnitValues[u];
			}
		}
		const invalid = hasInvalidGregorianData(obj) || hasInvalidTimeData(obj);
		if (invalid) {
			return DateTime.invalid(invalid);
		}
		const offsetProvis = guessOffsetForZone(zone);
		[ts, o] = objToTS(obj, offsetProvis, zone);
	} else {
		ts = Settings.now();
	}
	return new DateTime({ ts, zone, loc, o });
});
/** @line 5959 */
(function _t(t, e) {
	let n = R(e.zone, T.defaultZone);
	if (!n.isValid) return k.invalid(de(n));
	let s = w.fromObject(e),
		r,
		i;
	if (h(t.year)) r = T.now();
	else {
		for (let u of Me) h(t[u]) && (t[u] = jn[u]);
		let a = vn(t) || Dn(t);
		if (a) return k.invalid(a);
		let o = _r(n);
		[r, i] = De(t, o, n);
	}
	return new k({ ts: r, zone: n, loc: s, o: i });
});
/** @line 5959 */
(function rH(e, r) {
	let n,
		i,
		s = ec(r.zone, eO.defaultZone);
	if (!s.isValid) return rG.invalid(rD(s));
	let a = ea.fromObject(r);
	if (ez(e.year)) n = eO.now();
	else {
		for (let t of rj) ez(e[t]) && (e[t] = rL[t]);
		let r = eW(e) || eL(e);
		if (r) return rG.invalid(r);
		let a = (function (e) {
			if ((void 0 === t && (t = eO.now()), "iana" !== e.type)) return e.offset(t);
			let r = e.name,
				n = rJ.get(r);
			return (void 0 === n && ((n = e.offset(t)), rJ.set(r, n)), n);
		})(s);
		[n, i] = rx(e1(e), a, s);
	}
	return new rG({ ts: n, zone: s, loc: a, o: i });
});
/** @line 5991 */
(function diffRelative(start, end, opts) {
	const round = isUndefined(opts.round) ? true : opts.round,
		rounding = isUndefined(opts.rounding) ? "trunc" : opts.rounding,
		format = (c, unit) => {
			c = roundTo(c, round || opts.calendary ? 0 : 2, opts.calendary ? "round" : rounding);
			const formatter = end.loc.clone(opts).relFormatter(opts);
			return formatter.format(c, unit);
		},
		differ = (unit) => {
			if (opts.calendary) {
				if (!end.hasSame(start, unit)) {
					return end.startOf(unit).diff(start.startOf(unit), unit).get(unit);
				} else return 0;
			} else {
				return end.diff(start, unit).get(unit);
			}
		};
	if (opts.unit) {
		return format(differ(opts.unit), opts.unit);
	}
	for (const unit of opts.units) {
		const count = differ(unit);
		if (Math.abs(count) >= 1) {
			return format(count, unit);
		}
	}
	return format(start > end ? -0 : 0, opts.units[opts.units.length - 1]);
});
/** @line 5991 */
(function Bt(t, e, n) {
	let s = h(n.round) ? !0 : n.round,
		r = h(n.rounding) ? "trunc" : n.rounding,
		i = (o, u) => (
			(o = mt(o, s || n.calendary ? 0 : 2, n.calendary ? "round" : r)),
			e.loc.clone(n).relFormatter(n).format(o, u)
		),
		a = (o) =>
			n.calendary
				? e.hasSame(t, o)
					? 0
					: e.startOf(o).diff(t.startOf(o), o).get(o)
				: e.diff(t, o).get(o);
	if (n.unit) return i(a(n.unit), n.unit);
	for (let o of n.units) {
		let u = a(o);
		if (Math.abs(u) >= 1) return i(u, o);
	}
	return i(t > e ? -0 : 0, n.units[n.units.length - 1]);
});
/** @line 5991 */
(function rR(e, t, r) {
	let n = !!ez(r.round) || r.round,
		i = ez(r.rounding) ? "trunc" : r.rounding,
		s = (e, s) => (
			(e = eQ(e, n || r.calendary ? 0 : 2, r.calendary ? "round" : i)),
			t.loc.clone(r).relFormatter(r).format(e, s)
		),
		a = (n) =>
			r.calendary
				? t.hasSame(e, n)
					? 0
					: t.startOf(n).diff(e.startOf(n), n).get(n)
				: t.diff(e, n).get(n);
	if (r.unit) return s(a(r.unit), r.unit);
	for (let e of r.units) {
		let t = a(e);
		if (Math.abs(t) >= 1) return s(t, e);
	}
	return s(e > t ? -0 : 0, r.units[r.units.length - 1]);
});
/** @line 5994 */
(c, unit) => {
	c = roundTo(c, round || opts.calendary ? 0 : 2, opts.calendary ? "round" : rounding);
	const formatter = end.loc.clone(opts).relFormatter(opts);
	return formatter.format(c, unit);
};
/** @line 5994 */
(o, u) => (
	(o = mt(o, s || n.calendary ? 0 : 2, n.calendary ? "round" : r)),
	e.loc.clone(n).relFormatter(n).format(o, u)
);
/** @line 5999 */
(unit) => {
	if (opts.calendary) {
		if (!end.hasSame(start, unit)) {
			return end.startOf(unit).diff(start.startOf(unit), unit).get(unit);
		} else return 0;
	} else {
		return end.diff(start, unit).get(unit);
	}
};
/** @line 5999 */
(o) =>
	n.calendary
		? e.hasSame(t, o)
			? 0
			: e.startOf(o).diff(t.startOf(o), o).get(o)
		: e.diff(t, o).get(o);
/** @line 6022 */
(function lastOpts(argList) {
	let opts = {},
		args;
	if (argList.length > 0 && typeof argList[argList.length - 1] === "object") {
		opts = argList[argList.length - 1];
		args = Array.from(argList).slice(0, argList.length - 1);
	} else {
		args = Array.from(argList);
	}
	return [opts, args];
});
/** @line 6022 */
(function jt(t) {
	let e = {},
		n;
	return (
		t.length > 0 && typeof t[t.length - 1] == "object"
			? ((e = t[t.length - 1]), (n = Array.from(t).slice(0, t.length - 1)))
			: (n = Array.from(t)),
		[e, n]
	);
});
/** @line 6022 */
(function rP(e) {
	let t = {},
		r;
	return (
		e.length > 0 && "object" == typeof e[e.length - 1]
			? ((t = e[e.length - 1]), (r = Array.from(e).slice(0, e.length - 1)))
			: (r = Array.from(e)),
		[t, r]
	);
});
/** @line 6070 */
({
	method(config) {
		const zone = config.zone || Settings.defaultZone;
		let invalid =
			config.invalid ||
			(Number.isNaN(config.ts) ? new Invalid("invalid input") : null) ||
			(!zone.isValid ? unsupportedZone(zone) : null);
		this.ts = isUndefined(config.ts) ? Settings.now() : config.ts;
		let c = null,
			o = null;
		if (!invalid) {
			const unchanged = config.old && config.old.ts === this.ts && config.old.zone.equals(zone);
			if (unchanged) {
				[c, o] = [config.old.c, config.old.o];
			} else {
				const ot = isNumber(config.o) && !config.old ? config.o : zone.offset(this.ts);
				c = tsToObj(this.ts, ot);
				invalid = Number.isNaN(c.year) ? new Invalid("invalid input") : null;
				c = invalid ? null : c;
				o = invalid ? null : ot;
			}
		}
		this._zone = zone;
		this.loc = config.loc || Locale.create();
		this.invalid = invalid;
		this.weekData = null;
		this.localWeekData = null;
		this.c = c;
		this.o = o;
		this.isLuxonDateTime = true;
	},
});
/** @line 6070 */
({
	method(e) {
		let n = e.zone || T.defaultZone,
			s =
				e.invalid ||
				(Number.isNaN(e.ts) ? new M("invalid input") : null) ||
				(n.isValid ? null : de(n));
		this.ts = h(e.ts) ? T.now() : e.ts;
		let r = null,
			i = null;
		if (!s)
			if (e.old && e.old.ts === this.ts && e.old.zone.equals(n)) [r, i] = [e.old.c, e.old.o];
			else {
				let o = H(e.o) && !e.old ? e.o : n.offset(this.ts);
				((r = Oe(this.ts, o)),
					(s = Number.isNaN(r.year) ? new M("invalid input") : null),
					(r = s ? null : r),
					(i = s ? null : o));
			}
		((this._zone = n),
			(this.loc = e.loc || w.create()),
			(this.invalid = s),
			(this.weekData = null),
			(this.localWeekData = null),
			(this.c = r),
			(this.o = i),
			(this.isLuxonDateTime = !0));
	},
});
/** @line 6070 */
({
	method(e) {
		let t = e.zone || eO.defaultZone,
			r =
				e.invalid ||
				(Number.isNaN(e.ts) ? new eb("invalid input") : null) ||
				(t.isValid ? null : rD(t));
		this.ts = ez(e.ts) ? eO.now() : e.ts;
		let n = null,
			i = null;
		if (!r)
			if (e.old && e.old.ts === this.ts && e.old.zone.equals(t)) [n, i] = [e.old.c, e.old.o];
			else {
				let s = eq(e.o) && !e.old ? e.o : t.offset(this.ts);
				((n = (r = Number.isNaN((n = rN(this.ts, s)).year) ? new eb("invalid input") : null)
					? null
					: n),
					(i = r ? null : s));
			}
		((this._zone = t),
			(this.loc = e.loc || ea.create()),
			(this.invalid = r),
			(this.weekData = null),
			(this.localWeekData = null),
			(this.c = n),
			(this.o = i),
			(this.isLuxonDateTime = !0));
	},
});
/** @line 6168 */
({
	method() {
		const [opts, args] = lastOpts(arguments),
			[year, month, day, hour, minute, second, millisecond] = args;
		return quickDT({ year, month, day, hour, minute, second, millisecond }, opts);
	},
});
/** @line 6199 */
({
	method() {
		const [opts, args] = lastOpts(arguments),
			[year, month, day, hour, minute, second, millisecond] = args;
		opts.zone = FixedOffsetZone.utcInstance;
		return quickDT({ year, month, day, hour, minute, second, millisecond }, opts);
	},
});
/** @line 6199 */
({
	method() {
		let [e, n] = jt(arguments),
			[s, r, i, a, o, u, l] = n;
		return (
			(e.zone = I.utcInstance),
			_t({ year: s, month: r, day: i, hour: a, minute: o, second: u, millisecond: l }, e)
		);
	},
});
/** @line 6214 */
({
	method(date, options = {}) {
		const ts = isDate(date) ? date.valueOf() : NaN;
		if (Number.isNaN(ts)) {
			return _DateTime.invalid("invalid input");
		}
		const zoneToUse = normalizeZone(options.zone, Settings.defaultZone);
		if (!zoneToUse.isValid) {
			return _DateTime.invalid(unsupportedZone(zoneToUse));
		}
		return new _DateTime({
			ts,
			zone: zoneToUse,
			loc: Locale.fromObject(options),
		});
	},
});
/** @line 6214 */
({
	method(e, n = {}) {
		let s = Ns(e) ? e.valueOf() : NaN;
		if (Number.isNaN(s)) return t.invalid("invalid input");
		let r = R(n.zone, T.defaultZone);
		return r.isValid ? new t({ ts: s, zone: r, loc: w.fromObject(n) }) : t.invalid(de(r));
	},
});
/** @line 6243 */
({
	method(milliseconds, options = {}) {
		if (!isNumber(milliseconds)) {
			throw new InvalidArgumentError(
				`fromMillis requires a numerical input, but received a ${typeof milliseconds} with value ${milliseconds}`,
			);
		} else if (milliseconds < -MAX_DATE || milliseconds > MAX_DATE) {
			return _DateTime.invalid("Timestamp out of range");
		} else {
			return new _DateTime({
				ts: milliseconds,
				zone: normalizeZone(options.zone, Settings.defaultZone),
				loc: Locale.fromObject(options),
			});
		}
	},
});
/** @line 6243 */
({
	method(e, n = {}) {
		if (H(e))
			return e < -Yt || e > Yt
				? t.invalid("Timestamp out of range")
				: new t({ ts: e, zone: R(n.zone, T.defaultZone), loc: w.fromObject(n) });
		throw new v(
			`fromMillis requires a numerical input, but received a ${typeof e} with value ${e}`,
		);
	},
});
/** @line 6271 */
({
	method(seconds, options = {}) {
		if (!isNumber(seconds)) {
			throw new InvalidArgumentError("fromSeconds requires a numerical input");
		} else {
			return new _DateTime({
				ts: seconds * 1e3,
				zone: normalizeZone(options.zone, Settings.defaultZone),
				loc: Locale.fromObject(options),
			});
		}
	},
});
/** @line 6271 */
({
	method(e, n = {}) {
		if (H(e)) return new t({ ts: e * 1e3, zone: R(n.zone, T.defaultZone), loc: w.fromObject(n) });
		throw new v("fromSeconds requires a numerical input");
	},
});
/** @line 6271 */
({
	method(t, r = {}) {
		if (eq(t))
			return new e({ ts: 1e3 * t, zone: ec(r.zone, eO.defaultZone), loc: ea.fromObject(r) });
		throw new d("fromSeconds requires a numerical input");
	},
});
/** @line 6316 */
({
	method(obj, opts = {}) {
		obj = obj || {};
		const zoneToUse = normalizeZone(opts.zone, Settings.defaultZone);
		if (!zoneToUse.isValid) {
			return _DateTime.invalid(unsupportedZone(zoneToUse));
		}
		const loc = Locale.fromObject(opts);
		const normalized = normalizeObject(obj, normalizeUnitWithLocalWeeks);
		const { minDaysInFirstWeek, startOfWeek } = usesLocalWeekValues(normalized, loc);
		const tsNow = Settings.now(),
			offsetProvis = !isUndefined(opts.specificOffset)
				? opts.specificOffset
				: zoneToUse.offset(tsNow),
			containsOrdinal = !isUndefined(normalized.ordinal),
			containsGregorYear = !isUndefined(normalized.year),
			containsGregorMD = !isUndefined(normalized.month) || !isUndefined(normalized.day),
			containsGregor = containsGregorYear || containsGregorMD,
			definiteWeekDef = normalized.weekYear || normalized.weekNumber;
		if ((containsGregor || containsOrdinal) && definiteWeekDef) {
			throw new ConflictingSpecificationError(
				"Can't mix weekYear/weekNumber units with year/month/day or ordinals",
			);
		}
		if (containsGregorMD && containsOrdinal) {
			throw new ConflictingSpecificationError("Can't mix ordinal dates with month/day");
		}
		const useWeekData = definiteWeekDef || (normalized.weekday && !containsGregor);
		let units,
			defaultValues,
			objNow = tsToObj(tsNow, offsetProvis);
		if (useWeekData) {
			units = orderedWeekUnits;
			defaultValues = defaultWeekUnitValues;
			objNow = gregorianToWeek(objNow, minDaysInFirstWeek, startOfWeek);
		} else if (containsOrdinal) {
			units = orderedOrdinalUnits;
			defaultValues = defaultOrdinalUnitValues;
			objNow = gregorianToOrdinal(objNow);
		} else {
			units = orderedUnits;
			defaultValues = defaultUnitValues;
		}
		let foundFirst = false;
		for (const u of units) {
			const v = normalized[u];
			if (!isUndefined(v)) {
				foundFirst = true;
			} else if (foundFirst) {
				normalized[u] = defaultValues[u];
			} else {
				normalized[u] = objNow[u];
			}
		}
		const higherOrderInvalid = useWeekData
				? hasInvalidWeekData(normalized, minDaysInFirstWeek, startOfWeek)
				: containsOrdinal
					? hasInvalidOrdinalData(normalized)
					: hasInvalidGregorianData(normalized),
			invalid = higherOrderInvalid || hasInvalidTimeData(normalized);
		if (invalid) {
			return _DateTime.invalid(invalid);
		}
		const gregorian = useWeekData
				? weekToGregorian(normalized, minDaysInFirstWeek, startOfWeek)
				: containsOrdinal
					? ordinalToGregorian(normalized)
					: normalized,
			[tsFinal, offsetFinal] = objToTS(gregorian, offsetProvis, zoneToUse),
			inst = new _DateTime({
				ts: tsFinal,
				zone: zoneToUse,
				o: offsetFinal,
				loc,
			});
		if (normalized.weekday && containsGregor && obj.weekday !== inst.weekday) {
			return _DateTime.invalid(
				"mismatched weekday",
				`you can't specify both a weekday of ${normalized.weekday} and a date of ${inst.toISO()}`,
			);
		}
		if (!inst.isValid) {
			return _DateTime.invalid(inst.invalid);
		}
		return inst;
	},
});
/** @line 6316 */
({
	method(e, n = {}) {
		e = e || {};
		let s = R(n.zone, T.defaultZone);
		if (!s.isValid) return t.invalid(de(s));
		let r = w.fromObject(n),
			i = Ve(e, Jt),
			{ minDaysInFirstWeek: a, startOfWeek: o } = Ct(i, r),
			u = T.now(),
			l = h(n.specificOffset) ? s.offset(u) : n.specificOffset,
			f = !h(i.ordinal),
			m = !h(i.year),
			g = !h(i.month) || !h(i.day),
			d = m || g,
			S = i.weekYear || i.weekNumber;
		if ((d || f) && S)
			throw new q("Can't mix weekYear/weekNumber units with year/month/day or ordinals");
		if (g && f) throw new q("Can't mix ordinal dates with month/day");
		let b = S || (i.weekday && !d),
			L,
			j,
			oe = Oe(u, l);
		b
			? ((L = Pr), (j = Yr), (oe = Fe(oe, a, o)))
			: f
				? ((L = Jr), (j = Gr), (oe = Re(oe)))
				: ((L = Me), (j = jn));
		let kt = !1;
		for (let le of L) {
			let ts = i[le];
			h(ts) ? (kt ? (i[le] = j[le]) : (i[le] = oe[le])) : (kt = !0);
		}
		let Qn = b ? vs(i, a, o) : f ? Ds(i) : vn(i),
			St = Qn || Dn(i);
		if (St) return t.invalid(St);
		let Kn = b ? bt(i, a, o) : f ? Vt(i) : i,
			[Xn, es] = De(Kn, l, s),
			ue = new t({ ts: Xn, zone: s, o: es, loc: r });
		return i.weekday && d && e.weekday !== ue.weekday
			? t.invalid(
					"mismatched weekday",
					`you can't specify both a weekday of ${i.weekday} and a date of ${ue.toISO()}`,
				)
			: ue.isValid
				? ue
				: t.invalid(ue.invalid);
	},
});
/** @line 6503 */
({
	method(text, fmt, opts = {}) {
		if (isUndefined(text) || isUndefined(fmt)) {
			throw new InvalidArgumentError("fromFormat requires an input string and a format");
		}
		const { locale = null, numberingSystem = null } = opts,
			localeToUse = Locale.fromOpts({
				locale,
				numberingSystem,
				defaultToEN: true,
			}),
			[vals, parsedZone, specificOffset, invalid] = parseFromTokens(localeToUse, text, fmt);
		if (invalid) {
			return _DateTime.invalid(invalid);
		} else {
			return parseDataToDateTime(vals, parsedZone, opts, `format ${fmt}`, text, specificOffset);
		}
	},
});
/** @line 6503 */
({
	method(e, n, s = {}) {
		if (h(e) || h(n)) throw new v("fromFormat requires an input string and a format");
		let { locale: r = null, numberingSystem: i = null } = s,
			a = w.fromOpts({ locale: r, numberingSystem: i, defaultToEN: !0 }),
			[o, u, l, f] = Hr(a, e, n);
		return f ? t.invalid(f) : X(o, u, s, `format ${n}`, e, l);
	},
});
/** @line 6561 */
({
	method(reason, explanation = null) {
		if (!reason) {
			throw new InvalidArgumentError("need to specify a reason the DateTime is invalid");
		}
		const invalid = reason instanceof Invalid ? reason : new Invalid(reason, explanation);
		if (Settings.throwOnInvalid) {
			throw new InvalidDateTimeError(invalid);
		} else {
			return new _DateTime({ invalid });
		}
	},
});
/** @line 6561 */
({
	method(e, n = null) {
		if (!e) throw new v("need to specify a reason the DateTime is invalid");
		let s = e instanceof M ? e : new M(e, n);
		if (T.throwOnInvalid) throw new Je(s);
		return new t({ invalid: s });
	},
});
/** @line 6561 */
({
	method(t, r = null) {
		if (!t) throw new d("need to specify a reason the DateTime is invalid");
		let n = t instanceof eb ? t : new eb(t, r);
		if (!eO.throwOnInvalid) return new e({ invalid: n });
		throw new o(n);
	},
});
/** @line 6590 */
({
	method(formatOpts, localeOpts = {}) {
		const tokenList = formatOptsToTokens(formatOpts, Locale.fromObject(localeOpts));
		return !tokenList ? null : tokenList.map((t) => (t ? t.val : null)).join("");
	},
});
/** @line 6590 */
({
	method(e, n = {}) {
		let s = _n(e, w.fromObject(n));
		return s ? s.map((r) => (r ? r.val : null)).join("") : null;
	},
});
/** @line 6602 */
({
	method(fmt, localeOpts = {}) {
		const expanded = expandMacroTokens(Formatter.parseFormat(fmt), Locale.fromObject(localeOpts));
		return expanded.map((t) => t.val).join("");
	},
});
/** @line 6937 */
({
	method() {
		if (this.isOffsetFixed) {
			return false;
		} else {
			return (
				this.offset > this.set({ month: 1, day: 1 }).offset ||
				this.offset > this.set({ month: 5 }).offset
			);
		}
	},
});
/** @line 6937 */
({
	method() {
		return this.isOffsetFixed
			? !1
			: this.offset > this.set({ month: 1, day: 1 }).offset ||
					this.offset > this.set({ month: 5 }).offset;
	},
});
/** @line 6937 */
({
	method() {
		return (
			!this.isOffsetFixed &&
			(this.offset > this.set({ month: 1, day: 1 }).offset ||
				this.offset > this.set({ month: 5 }).offset)
		);
	},
});
/** @line 6955 */
({
	method() {
		if (!this.isValid || this.isOffsetFixed) {
			return [this];
		}
		const dayMs = 864e5;
		const minuteMs = 6e4;
		const localTS = objToLocalTS(this.c);
		const oEarlier = this.zone.offset(localTS - dayMs);
		const oLater = this.zone.offset(localTS + dayMs);
		const o1 = this.zone.offset(localTS - oEarlier * minuteMs);
		const o2 = this.zone.offset(localTS - oLater * minuteMs);
		if (o1 === o2) {
			return [this];
		}
		const ts1 = localTS - o1 * minuteMs;
		const ts2 = localTS - o2 * minuteMs;
		const c1 = tsToObj(ts1, o1);
		const c2 = tsToObj(ts2, o2);
		if (
			c1.hour === c2.hour &&
			c1.minute === c2.minute &&
			c1.second === c2.second &&
			c1.millisecond === c2.millisecond
		) {
			return [clone(this, { ts: ts1 }), clone(this, { ts: ts2 })];
		}
		return [this];
	},
});
/** @line 6955 */
({
	method() {
		if (!this.isValid || this.isOffsetFixed) return [this];
		let e = 864e5,
			n = 6e4,
			s = Le(this.c),
			r = this.zone.offset(s - e),
			i = this.zone.offset(s + e),
			a = this.zone.offset(s - r * n),
			o = this.zone.offset(s - i * n);
		if (a === o) return [this];
		let u = s - a * n,
			l = s - o * n,
			f = Oe(u, a),
			m = Oe(l, o);
		return f.hour === m.hour &&
			f.minute === m.minute &&
			f.second === m.second &&
			f.millisecond === m.millisecond
			? [P(this, { ts: u }), P(this, { ts: l })]
			: [this];
	},
});
/** @line 6955 */
({
	method() {
		if (!this.isValid || this.isOffsetFixed) return [this];
		let e = e1(this.c),
			t = this.zone.offset(e - 864e5),
			r = this.zone.offset(e + 864e5),
			n = this.zone.offset(e - 6e4 * t),
			i = this.zone.offset(e - 6e4 * r);
		if (n === i) return [this];
		let s = e - 6e4 * n,
			a = e - 6e4 * i,
			o = rN(s, n),
			l = rN(a, i);
		return o.hour === l.hour &&
			o.minute === l.minute &&
			o.second === l.second &&
			o.millisecond === l.millisecond
			? [rE(this, { ts: s }), rE(this, { ts: a })]
			: [this];
	},
});
/** @line 7048 */
({
	method(opts = {}) {
		const { locale, numberingSystem, calendar } = Formatter.create(
			this.loc.clone(opts),
			opts,
		).resolvedOptions(this);
		return { locale, numberingSystem, outputCalendar: calendar };
	},
});
/** @line 7089 */
({
	method(zone, { keepLocalTime = false, keepCalendarTime = false } = {}) {
		zone = normalizeZone(zone, Settings.defaultZone);
		if (zone.equals(this.zone)) {
			return this;
		} else if (!zone.isValid) {
			return _DateTime.invalid(unsupportedZone(zone));
		} else {
			let newTS = this.ts;
			if (keepLocalTime || keepCalendarTime) {
				const offsetGuess = zone.offset(this.ts);
				const asObj = this.toObject();
				[newTS] = objToTS(asObj, offsetGuess, zone);
			}
			return clone(this, { ts: newTS, zone });
		}
	},
});
/** @line 7089 */
({
	method(e, { keepLocalTime: n = !1, keepCalendarTime: s = !1 } = {}) {
		if (((e = R(e, T.defaultZone)), e.equals(this.zone))) return this;
		if (e.isValid) {
			let r = this.ts;
			if (n || s) {
				let i = e.offset(this.ts),
					a = this.toObject();
				[r] = De(a, i, e);
			}
			return P(this, { ts: r, zone: e });
		} else return t.invalid(de(e));
	},
});
/** @line 7140 */
({
	method(values) {
		if (!this.isValid) return this;
		const normalized = normalizeObject(values, normalizeUnitWithLocalWeeks);
		const { minDaysInFirstWeek, startOfWeek } = usesLocalWeekValues(normalized, this.loc);
		const settingWeekStuff =
				!isUndefined(normalized.weekYear) ||
				!isUndefined(normalized.weekNumber) ||
				!isUndefined(normalized.weekday),
			containsOrdinal = !isUndefined(normalized.ordinal),
			containsGregorYear = !isUndefined(normalized.year),
			containsGregorMD = !isUndefined(normalized.month) || !isUndefined(normalized.day),
			containsGregor = containsGregorYear || containsGregorMD,
			definiteWeekDef = normalized.weekYear || normalized.weekNumber;
		if ((containsGregor || containsOrdinal) && definiteWeekDef) {
			throw new ConflictingSpecificationError(
				"Can't mix weekYear/weekNumber units with year/month/day or ordinals",
			);
		}
		if (containsGregorMD && containsOrdinal) {
			throw new ConflictingSpecificationError("Can't mix ordinal dates with month/day");
		}
		let mixed;
		if (settingWeekStuff) {
			mixed = weekToGregorian(
				{ ...gregorianToWeek(this.c, minDaysInFirstWeek, startOfWeek), ...normalized },
				minDaysInFirstWeek,
				startOfWeek,
			);
		} else if (!isUndefined(normalized.ordinal)) {
			mixed = ordinalToGregorian({ ...gregorianToOrdinal(this.c), ...normalized });
		} else {
			mixed = { ...this.toObject(), ...normalized };
			if (isUndefined(normalized.day)) {
				mixed.day = Math.min(daysInMonth(mixed.year, mixed.month), mixed.day);
			}
		}
		const [ts, o] = objToTS(mixed, this.o, this.zone);
		return clone(this, { ts, o });
	},
});
/** @line 7140 */
({
	method(e) {
		if (!this.isValid) return this;
		let n = Ve(e, Jt),
			{ minDaysInFirstWeek: s, startOfWeek: r } = Ct(n, this.loc),
			i = !h(n.weekYear) || !h(n.weekNumber) || !h(n.weekday),
			a = !h(n.ordinal),
			o = !h(n.year),
			u = !h(n.month) || !h(n.day),
			l = o || u,
			f = n.weekYear || n.weekNumber;
		if ((l || a) && f)
			throw new q("Can't mix weekYear/weekNumber units with year/month/day or ordinals");
		if (u && a) throw new q("Can't mix ordinal dates with month/day");
		let m;
		i
			? (m = bt({ ...Fe(this.c, s, r), ...n }, s, r))
			: h(n.ordinal)
				? ((m = { ...this.toObject(), ...n }),
					h(n.day) && (m.day = Math.min(be(m.year, m.month), m.day)))
				: (m = Vt({ ...Re(this.c), ...n }));
		let [g, d] = De(m, this.o, this.zone);
		return P(this, { ts: g, o: d });
	},
});
/** @line 7214 */
({
	method(duration) {
		if (!this.isValid) return this;
		const dur = Duration.fromDurationLike(duration).negate();
		return clone(this, adjustTime(this, dur));
	},
});
/** @line 7232 */
({
	method(unit, { useLocaleWeeks = false } = {}) {
		if (!this.isValid) return this;
		const o = {},
			normalizedUnit = Duration.normalizeUnit(unit);
		switch (normalizedUnit) {
			case "years":
				o.month = 1;
			// falls through
			case "quarters":
			case "months":
				o.day = 1;
			// falls through
			case "weeks":
			case "days":
				o.hour = 0;
			// falls through
			case "hours":
				o.minute = 0;
			// falls through
			case "minutes":
				o.second = 0;
			// falls through
			case "seconds":
				o.millisecond = 0;
				break;
		}
		if (normalizedUnit === "weeks") {
			if (useLocaleWeeks) {
				const startOfWeek = this.loc.getStartOfWeek();
				const { weekday } = this;
				if (weekday < startOfWeek) {
					o.weekNumber = this.weekNumber - 1;
				}
				o.weekday = startOfWeek;
			} else {
				o.weekday = 1;
			}
		}
		if (normalizedUnit === "quarters") {
			const q = Math.ceil(this.month / 3);
			o.month = (q - 1) * 3 + 1;
		}
		return this.set(o);
	},
});
/** @line 7232 */
({
	method(e, { useLocaleWeeks: n = !1 } = {}) {
		if (!this.isValid) return this;
		let s = {},
			r = O.normalizeUnit(e);
		switch (r) {
			case "years":
				s.month = 1;
			case "quarters":
			case "months":
				s.day = 1;
			case "weeks":
			case "days":
				s.hour = 0;
			case "hours":
				s.minute = 0;
			case "minutes":
				s.second = 0;
			case "seconds":
				s.millisecond = 0;
				break;
		}
		if (r === "weeks")
			if (n) {
				let i = this.loc.getStartOfWeek(),
					{ weekday: a } = this;
				(a < i && (s.weekNumber = this.weekNumber - 1), (s.weekday = i));
			} else s.weekday = 1;
		if (r === "quarters") {
			let i = Math.ceil(this.month / 3);
			s.month = (i - 1) * 3 + 1;
		}
		return this.set(s);
	},
});
/** @line 7232 */
({
	method(e, { useLocaleWeeks: t = !1 } = {}) {
		if (!this.isValid) return this;
		let r = {},
			n = rs.normalizeUnit(e);
		switch (n) {
			case "years":
				r.month = 1;
			case "quarters":
			case "months":
				r.day = 1;
			case "weeks":
			case "days":
				r.hour = 0;
			case "hours":
				r.minute = 0;
			case "minutes":
				r.second = 0;
			case "seconds":
				r.millisecond = 0;
		}
		if ("weeks" === n)
			if (t) {
				let e = this.loc.getStartOfWeek(),
					{ weekday: t } = this;
				(t < e && (r.weekNumber = this.weekNumber - 1), (r.weekday = e));
			} else r.weekday = 1;
		return ("quarters" === n && (r.month = (Math.ceil(this.month / 3) - 1) * 3 + 1), this.set(r));
	},
});
/** @line 7383 */
({
	method({
		format = "extended",
		suppressSeconds = false,
		suppressMilliseconds = false,
		includeOffset = true,
		extendedZone = false,
		precision = "milliseconds",
	} = {}) {
		if (!this.isValid) {
			return null;
		}
		precision = normalizeUnit(precision);
		const ext = format === "extended";
		let c = toISODate(this, ext, precision);
		if (orderedUnits.indexOf(precision) >= 3) c += "T";
		c += toISOTime(
			this,
			ext,
			suppressSeconds,
			suppressMilliseconds,
			includeOffset,
			extendedZone,
			precision,
		);
		return c;
	},
});
/** @line 7383 */
({
	method({
		format: e = "extended",
		suppressSeconds: n = !1,
		suppressMilliseconds: s = !1,
		includeOffset: r = !0,
		extendedZone: i = !1,
		precision: a = "milliseconds",
	} = {}) {
		if (!this.isValid) return null;
		a = Ne(a);
		let o = e === "extended",
			u = Pe(this, o, a);
		return (Me.indexOf(a) >= 3 && (u += "T"), (u += Pt(this, o, n, s, r, i, a)), u);
	},
});
/** @line 7383 */
({
	method({
		format: e = "extended",
		suppressSeconds: t = !1,
		suppressMilliseconds: r = !1,
		includeOffset: n = !0,
		extendedZone: i = !1,
		precision: s = "milliseconds",
	} = {}) {
		if (!this.isValid) return null;
		s = r_(s);
		let a = "extended" === e,
			o = rZ(this, a, s);
		return (rj.indexOf(s) >= 3 && (o += "T"), (o += rW(this, a, t, r, n, i, s)));
	},
});
/** @line 7455 */
({
	method({
		suppressMilliseconds = false,
		suppressSeconds = false,
		includeOffset = true,
		includePrefix = false,
		extendedZone = false,
		format = "extended",
		precision = "milliseconds",
	} = {}) {
		if (!this.isValid) {
			return null;
		}
		precision = normalizeUnit(precision);
		let c = includePrefix && orderedUnits.indexOf(precision) >= 3 ? "T" : "";
		return (
			c +
			toISOTime(
				this,
				format === "extended",
				suppressSeconds,
				suppressMilliseconds,
				includeOffset,
				extendedZone,
				precision,
			)
		);
	},
});
/** @line 7455 */
({
	method({
		suppressMilliseconds: e = !1,
		suppressSeconds: n = !1,
		includeOffset: s = !0,
		includePrefix: r = !1,
		extendedZone: i = !1,
		format: a = "extended",
		precision: o = "milliseconds",
	} = {}) {
		return this.isValid
			? ((o = Ne(o)),
				(r && Me.indexOf(o) >= 3 ? "T" : "") + Pt(this, a === "extended", n, e, s, i, o))
			: null;
	},
});
/** @line 7455 */
({
	method({
		suppressMilliseconds: e = !1,
		suppressSeconds: t = !1,
		includeOffset: r = !0,
		includePrefix: n = !1,
		extendedZone: i = !1,
		format: s = "extended",
		precision: a = "milliseconds",
	} = {}) {
		return this.isValid
			? ((a = r_(a)),
				(n && rj.indexOf(a) >= 3 ? "T" : "") + rW(this, "extended" === s, t, e, r, i, a))
			: null;
	},
});
/** @line 7530 */
({
	method({ includeOffset = true, includeZone = false, includeOffsetSpace = true } = {}) {
		let fmt = "HH:mm:ss.SSS";
		if (includeZone || includeOffset) {
			if (includeOffsetSpace) {
				fmt += " ";
			}
			if (includeZone) {
				fmt += "z";
			} else if (includeOffset) {
				fmt += "ZZ";
			}
		}
		return toTechFormat(this, fmt, true);
	},
});
/** @line 7530 */
({
	method({ includeOffset: e = !0, includeZone: n = !1, includeOffsetSpace: s = !0 } = {}) {
		let r = "HH:mm:ss.SSS";
		return ((n || e) && (s && (r += " "), n ? (r += "z") : e && (r += "ZZ")), ve(this, r, !0));
	},
});
/** @line 7579 */
({
	method() {
		if (this.isValid) {
			return `DateTime { ts: ${this.toISO()}, zone: ${this.zone.name}, locale: ${this.locale} }`;
		} else {
			return `DateTime { Invalid, reason: ${this.invalidReason} }`;
		}
	},
});
/** @line 7642 */
({
	method(opts = {}) {
		if (!this.isValid) return {};
		const base = { ...this.c };
		if (opts.includeConfig) {
			base.outputCalendar = this.outputCalendar;
			base.numberingSystem = this.loc.numberingSystem;
			base.locale = this.loc.locale;
		}
		return base;
	},
});
/** @line 7642 */
({
	method(e = {}) {
		if (!this.isValid) return {};
		let n = { ...this.c };
		return (
			e.includeConfig &&
				((n.outputCalendar = this.outputCalendar),
				(n.numberingSystem = this.loc.numberingSystem),
				(n.locale = this.loc.locale)),
			n
		);
	},
});
/** @line 7680 */
({
	method(otherDateTime, unit = "milliseconds", opts = {}) {
		if (!this.isValid || !otherDateTime.isValid) {
			return Duration.invalid("created by diffing an invalid DateTime");
		}
		const durOpts = { locale: this.locale, numberingSystem: this.numberingSystem, ...opts };
		const units = maybeArray(unit).map(Duration.normalizeUnit),
			otherIsLater = otherDateTime.valueOf() > this.valueOf(),
			earlier = otherIsLater ? this : otherDateTime,
			later = otherIsLater ? otherDateTime : this,
			diffed = diff(earlier, later, units, durOpts);
		return otherIsLater ? diffed.negate() : diffed;
	},
});
/** @line 7680 */
({
	method(e, n = "milliseconds", s = {}) {
		if (!this.isValid || !e.isValid) return O.invalid("created by diffing an invalid DateTime");
		let r = { locale: this.locale, numberingSystem: this.numberingSystem, ...s },
			i = Is(n).map(O.normalizeUnit),
			a = e.valueOf() > this.valueOf(),
			o = a ? this : e,
			u = a ? e : this,
			l = Fr(o, u, i, r);
		return a ? l.negate() : l;
	},
});
/** @line 7728 */
({
	method(otherDateTime, unit, opts) {
		if (!this.isValid) return false;
		const inputMs = otherDateTime.valueOf();
		const adjustedToZone = this.setZone(otherDateTime.zone, { keepLocalTime: true });
		return (
			adjustedToZone.startOf(unit, opts) <= inputMs && inputMs <= adjustedToZone.endOf(unit, opts)
		);
	},
});
/** @line 7728 */
({
	method(e, n, s) {
		if (!this.isValid) return !1;
		let r = e.valueOf(),
			i = this.setZone(e.zone, { keepLocalTime: !0 });
		return i.startOf(n, s) <= r && r <= i.endOf(n, s);
	},
});
/** @line 7745 */
({
	method(other) {
		return (
			this.isValid &&
			other.isValid &&
			this.valueOf() === other.valueOf() &&
			this.zone.equals(other.zone) &&
			this.loc.equals(other.loc)
		);
	},
});
/** @line 7774 */
({
	method(options = {}) {
		if (!this.isValid) return null;
		const base = options.base || _DateTime.fromObject({}, { zone: this.zone }),
			padding = options.padding ? (this < base ? -options.padding : options.padding) : 0;
		let units = ["years", "months", "days", "hours", "minutes", "seconds"];
		let unit = options.unit;
		if (Array.isArray(options.unit)) {
			units = options.unit;
			unit = void 0;
		}
		return diffRelative(base, this.plus(padding), {
			...options,
			numeric: "always",
			units,
			unit,
		});
	},
});
/** @line 7774 */
({
	method(e = {}) {
		if (!this.isValid) return null;
		let n = e.base || t.fromObject({}, { zone: this.zone }),
			s = e.padding ? (this < n ? -e.padding : e.padding) : 0,
			r = ["years", "months", "days", "hours", "minutes", "seconds"],
			i = e.unit;
		return (
			Array.isArray(e.unit) && ((r = e.unit), (i = void 0)),
			Bt(n, this.plus(s), { ...e, numeric: "always", units: r, unit: i })
		);
	},
});
/** @line 7805 */
({
	method(options = {}) {
		if (!this.isValid) return null;
		return diffRelative(options.base || _DateTime.fromObject({}, { zone: this.zone }), this, {
			...options,
			numeric: "auto",
			units: ["years", "months", "days"],
			calendary: true,
		});
	},
});
/** @line 7805 */
({
	method(e = {}) {
		return this.isValid
			? Bt(e.base || t.fromObject({}, { zone: this.zone }), this, {
					...e,
					numeric: "auto",
					units: ["years", "months", "days"],
					calendary: !0,
				})
			: null;
	},
});
/** @line 7821 */
({
	method(...dateTimes) {
		if (!dateTimes.every(_DateTime.isDateTime)) {
			throw new InvalidArgumentError("min requires all arguments be DateTimes");
		}
		return bestBy(dateTimes, (i) => i.valueOf(), Math.min);
	},
});
/** @line 7833 */
({
	method(...dateTimes) {
		if (!dateTimes.every(_DateTime.isDateTime)) {
			throw new InvalidArgumentError("max requires all arguments be DateTimes");
		}
		return bestBy(dateTimes, (i) => i.valueOf(), Math.max);
	},
});
/** @line 7849 */
({
	method(text, fmt, options = {}) {
		const { locale = null, numberingSystem = null } = options,
			localeToUse = Locale.fromOpts({
				locale,
				numberingSystem,
				defaultToEN: true,
			});
		return explainFromTokens(localeToUse, text, fmt);
	},
});
/** @line 7849 */
({
	method(e, n, s = {}) {
		let { locale: r = null, numberingSystem: i = null } = s,
			a = w.fromOpts({ locale: r, numberingSystem: i, defaultToEN: !0 });
		return Jn(a, e, n);
	},
});
/** @line 7849 */
({
	method(e, t, r = {}) {
		let { locale: n = null, numberingSystem: i = null } = r;
		return rO(ea.fromOpts({ locale: n, numberingSystem: i, defaultToEN: !0 }), e, t);
	},
});
/** @line 7878 */
({
	method(fmt, options = {}) {
		const { locale = null, numberingSystem = null } = options,
			localeToUse = Locale.fromOpts({
				locale,
				numberingSystem,
				defaultToEN: true,
			});
		return new TokenParser(localeToUse, fmt);
	},
});
/** @line 7878 */
({
	method(e, n = {}) {
		let { locale: s = null, numberingSystem: r = null } = n,
			i = w.fromOpts({ locale: s, numberingSystem: r, defaultToEN: !0 });
		return new Ce(i, e);
	},
});
/** @line 7878 */
({
	method(e, t = {}) {
		let { locale: r = null, numberingSystem: n = null } = t;
		return new rS(ea.fromOpts({ locale: r, numberingSystem: n, defaultToEN: !0 }), e);
	},
});
/** @line 7898 */
({
	method(text, formatParser, opts = {}) {
		if (isUndefined(text) || isUndefined(formatParser)) {
			throw new InvalidArgumentError(
				"fromFormatParser requires an input string and a format parser",
			);
		}
		const { locale = null, numberingSystem = null } = opts,
			localeToUse = Locale.fromOpts({
				locale,
				numberingSystem,
				defaultToEN: true,
			});
		if (!localeToUse.equals(formatParser.locale)) {
			throw new InvalidArgumentError(
				`fromFormatParser called with a locale of ${localeToUse}, but the format parser was created for ${formatParser.locale}`,
			);
		}
		const { result, zone, specificOffset, invalidReason } = formatParser.explainFromTokens(text);
		if (invalidReason) {
			return _DateTime.invalid(invalidReason);
		} else {
			return parseDataToDateTime(
				result,
				zone,
				opts,
				`format ${formatParser.format}`,
				text,
				specificOffset,
			);
		}
	},
});
/** @line 7898 */
({
	method(e, n, s = {}) {
		if (h(e) || h(n)) throw new v("fromFormatParser requires an input string and a format parser");
		let { locale: r = null, numberingSystem: i = null } = s,
			a = w.fromOpts({ locale: r, numberingSystem: i, defaultToEN: !0 });
		if (!a.equals(n.locale))
			throw new v(
				`fromFormatParser called with a locale of ${a}, but the format parser was created for ${n.locale}`,
			);
		let { result: o, zone: u, specificOffset: l, invalidReason: f } = n.explainFromTokens(e);
		return f ? t.invalid(f) : X(o, u, s, `format ${n.format}`, e, l);
	},
});
/** @line 8116 */
(function friendlyDateTime(dateTimeish) {
	if (DateTime.isDateTime(dateTimeish)) {
		return dateTimeish;
	} else if (dateTimeish && dateTimeish.valueOf && isNumber(dateTimeish.valueOf())) {
		return DateTime.fromJSDate(dateTimeish);
	} else if (dateTimeish && typeof dateTimeish === "object") {
		return DateTime.fromObject(dateTimeish);
	} else {
		throw new InvalidArgumentError(
			`Unknown datetime argument: ${dateTimeish}, of type ${typeof dateTimeish}`,
		);
	}
});
/** @line 8116 */
(function ce(t) {
	if (k.isDateTime(t)) return t;
	if (t && t.valueOf && H(t.valueOf())) return k.fromJSDate(t);
	if (t && typeof t == "object") return k.fromObject(t);
	throw new v(`Unknown datetime argument: ${t}, of type ${typeof t}`);
});
/** @line 8116 */
(function rB(e) {
	if (rG.isDateTime(e)) return e;
	if (e && e.valueOf && eq(e.valueOf())) return rG.fromJSDate(e);
	if (e && "object" == typeof e) return rG.fromObject(e);
	throw new d(`Unknown datetime argument: ${e}, of type ${typeof e}`);
});
