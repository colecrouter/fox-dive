// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/_lib/addLeadingZeros.js
 * @license MIT
 */
/** @line 1 */
(function addLeadingZeros(number, targetLength) {
	const sign = number < 0 ? "-" : "";
	const output = Math.abs(number).toString().padStart(targetLength, "0");
	return sign + output;
});
/** @line 1 */
(function l(r, t) {
	let e = r < 0 ? "-" : "",
		o = Math.abs(r).toString().padStart(t, "0");
	return e + o;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/_lib/format/formatters.js
 * @license MIT
 */
/** @line 69 */
(function (date, token, localize2) {
	const era = date.getFullYear() > 0 ? 1 : 0;
	switch (token) {
		// AD, BC
		case "G":
		case "GG":
		case "GGG":
			return localize2.era(era, { width: "abbreviated" });
		// A, B
		case "GGGGG":
			return localize2.era(era, { width: "narrow" });
		// Anno Domini, Before Christ
		case "GGGG":
		default:
			return localize2.era(era, { width: "wide" });
	}
});
/** @line 69 */
(function (r, t, e) {
	let o = r.getFullYear() > 0 ? 1 : 0;
	switch (t) {
		case "G":
		case "GG":
		case "GGG":
			return e.era(o, { width: "abbreviated" });
		case "GGGGG":
			return e.era(o, { width: "narrow" });
		default:
			return e.era(o, { width: "wide" });
	}
});
/** @line 69 */
(function (t, e, n) {
	let r = +(t.getFullYear() > 0);
	switch (e) {
		case "G":
		case "GG":
		case "GGG":
			return n.era(r, { width: "abbreviated" });
		case "GGGGG":
			return n.era(r, { width: "narrow" });
		default:
			return n.era(r, { width: "wide" });
	}
});
/** @line 88 */
(function (date, token, localize2) {
	if (token === "yo") {
		const signedYear = date.getFullYear();
		const year = signedYear > 0 ? signedYear : 1 - signedYear;
		return localize2.ordinalNumber(year, { unit: "year" });
	}
	return lightFormatters.y(date, token);
});
/** @line 88 */
(function (r, t, e) {
	if (t === "yo") {
		let o = r.getFullYear(),
			n = o > 0 ? o : 1 - o;
		return e.ordinalNumber(n, { unit: "year" });
	}
	return A.y(r, t);
});
/** @line 88 */
(function (t, e, n) {
	if ("yo" === e) {
		let e = t.getFullYear();
		return n.ordinalNumber(e > 0 ? e : 1 - e, { unit: "year" });
	}
	return t1.y(t, e);
});
/** @line 101 */
(function (date, token, localize2, options) {
	const signedWeekYear = getWeekYear(date, options);
	const weekYear = signedWeekYear > 0 ? signedWeekYear : 1 - signedWeekYear;
	if (token === "YY") {
		const twoDigitYear = weekYear % 100;
		return addLeadingZeros(twoDigitYear, 2);
	}
	if (token === "Yo") {
		return localize2.ordinalNumber(weekYear, { unit: "year" });
	}
	return addLeadingZeros(weekYear, token.length);
});
/** @line 101 */
(function (r, t, e, o) {
	let n = mt(r, o),
		a = n > 0 ? n : 1 - n;
	if (t === "YY") {
		let s = a % 100;
		return l(s, 2);
	}
	return t === "Yo" ? e.ordinalNumber(a, { unit: "year" }) : l(a, t.length);
});
/** @line 101 */
(function (t, e, n, r) {
	let a = tK(t, r),
		i = a > 0 ? a : 1 - a;
	return "YY" === e
		? t0(i % 100, 2)
		: "Yo" === e
			? n.ordinalNumber(i, { unit: "year" })
			: t0(i, e.length);
});
/** @line 144 */
(function (date, token, localize2) {
	const quarter = Math.ceil((date.getMonth() + 1) / 3);
	switch (token) {
		// 1, 2, 3, 4
		case "Q":
			return String(quarter);
		// 01, 02, 03, 04
		case "QQ":
			return addLeadingZeros(quarter, 2);
		// 1st, 2nd, 3rd, 4th
		case "Qo":
			return localize2.ordinalNumber(quarter, { unit: "quarter" });
		// Q1, Q2, Q3, Q4
		case "QQQ":
			return localize2.quarter(quarter, {
				width: "abbreviated",
				context: "formatting",
			});
		// 1, 2, 3, 4 (narrow quarter; could be not numerical)
		case "QQQQQ":
			return localize2.quarter(quarter, {
				width: "narrow",
				context: "formatting",
			});
		// 1st quarter, 2nd quarter, ...
		case "QQQQ":
		default:
			return localize2.quarter(quarter, {
				width: "wide",
				context: "formatting",
			});
	}
});
/** @line 144 */
(function (r, t, e) {
	let o = Math.ceil((r.getMonth() + 1) / 3);
	switch (t) {
		case "Q":
			return String(o);
		case "QQ":
			return l(o, 2);
		case "Qo":
			return e.ordinalNumber(o, { unit: "quarter" });
		case "QQQ":
			return e.quarter(o, { width: "abbreviated", context: "formatting" });
		case "QQQQQ":
			return e.quarter(o, { width: "narrow", context: "formatting" });
		default:
			return e.quarter(o, { width: "wide", context: "formatting" });
	}
});
/** @line 179 */
(function (date, token, localize2) {
	const quarter = Math.ceil((date.getMonth() + 1) / 3);
	switch (token) {
		// 1, 2, 3, 4
		case "q":
			return String(quarter);
		// 01, 02, 03, 04
		case "qq":
			return addLeadingZeros(quarter, 2);
		// 1st, 2nd, 3rd, 4th
		case "qo":
			return localize2.ordinalNumber(quarter, { unit: "quarter" });
		// Q1, Q2, Q3, Q4
		case "qqq":
			return localize2.quarter(quarter, {
				width: "abbreviated",
				context: "standalone",
			});
		// 1, 2, 3, 4 (narrow quarter; could be not numerical)
		case "qqqqq":
			return localize2.quarter(quarter, {
				width: "narrow",
				context: "standalone",
			});
		// 1st quarter, 2nd quarter, ...
		case "qqqq":
		default:
			return localize2.quarter(quarter, {
				width: "wide",
				context: "standalone",
			});
	}
});
/** @line 179 */
(function (r, t, e) {
	let o = Math.ceil((r.getMonth() + 1) / 3);
	switch (t) {
		case "q":
			return String(o);
		case "qq":
			return l(o, 2);
		case "qo":
			return e.ordinalNumber(o, { unit: "quarter" });
		case "qqq":
			return e.quarter(o, { width: "abbreviated", context: "standalone" });
		case "qqqqq":
			return e.quarter(o, { width: "narrow", context: "standalone" });
		default:
			return e.quarter(o, { width: "wide", context: "standalone" });
	}
});
/** @line 214 */
(function (date, token, localize2) {
	const month = date.getMonth();
	switch (token) {
		case "M":
		case "MM":
			return lightFormatters.M(date, token);
		// 1st, 2nd, ..., 12th
		case "Mo":
			return localize2.ordinalNumber(month + 1, { unit: "month" });
		// Jan, Feb, ..., Dec
		case "MMM":
			return localize2.month(month, {
				width: "abbreviated",
				context: "formatting",
			});
		// J, F, ..., D
		case "MMMMM":
			return localize2.month(month, {
				width: "narrow",
				context: "formatting",
			});
		// January, February, ..., December
		case "MMMM":
		default:
			return localize2.month(month, { width: "wide", context: "formatting" });
	}
});
/** @line 214 */
(function (r, t, e) {
	let o = r.getMonth();
	switch (t) {
		case "M":
		case "MM":
			return A.M(r, t);
		case "Mo":
			return e.ordinalNumber(o + 1, { unit: "month" });
		case "MMM":
			return e.month(o, { width: "abbreviated", context: "formatting" });
		case "MMMMM":
			return e.month(o, { width: "narrow", context: "formatting" });
		default:
			return e.month(o, { width: "wide", context: "formatting" });
	}
});
/** @line 243 */
(function (date, token, localize2) {
	const month = date.getMonth();
	switch (token) {
		// 1, 2, ..., 12
		case "L":
			return String(month + 1);
		// 01, 02, ..., 12
		case "LL":
			return addLeadingZeros(month + 1, 2);
		// 1st, 2nd, ..., 12th
		case "Lo":
			return localize2.ordinalNumber(month + 1, { unit: "month" });
		// Jan, Feb, ..., Dec
		case "LLL":
			return localize2.month(month, {
				width: "abbreviated",
				context: "standalone",
			});
		// J, F, ..., D
		case "LLLLL":
			return localize2.month(month, {
				width: "narrow",
				context: "standalone",
			});
		// January, February, ..., December
		case "LLLL":
		default:
			return localize2.month(month, { width: "wide", context: "standalone" });
	}
});
/** @line 243 */
(function (r, t, e) {
	let o = r.getMonth();
	switch (t) {
		case "L":
			return String(o + 1);
		case "LL":
			return l(o + 1, 2);
		case "Lo":
			return e.ordinalNumber(o + 1, { unit: "month" });
		case "LLL":
			return e.month(o, { width: "abbreviated", context: "standalone" });
		case "LLLLL":
			return e.month(o, { width: "narrow", context: "standalone" });
		default:
			return e.month(o, { width: "wide", context: "standalone" });
	}
});
/** @line 275 */
(function (date, token, localize2, options) {
	const week = getWeek(date, options);
	if (token === "wo") {
		return localize2.ordinalNumber(week, { unit: "week" });
	}
	return addLeadingZeros(week, token.length);
});
/** @line 275 */
(function (r, t, e, o) {
	let n = Lt(r, o);
	return t === "wo" ? e.ordinalNumber(n, { unit: "week" }) : l(n, t.length);
});
/** @line 275 */
(function (t, e, n, r) {
	let a = t_(t, r);
	return "wo" === e ? n.ordinalNumber(a, { unit: "week" }) : t0(a, e.length);
});
/** @line 286 */
(function (date, token, localize2) {
	const isoWeek = getISOWeek(date);
	if (token === "Io") {
		return localize2.ordinalNumber(isoWeek, { unit: "week" });
	}
	return addLeadingZeros(isoWeek, token.length);
});
/** @line 286 */
(function (r, t, e) {
	let o = qt(r);
	return t === "Io" ? e.ordinalNumber(o, { unit: "week" }) : l(o, t.length);
});
/** @line 286 */
(function (t, e, n) {
	let r = tJ(t);
	return "Io" === e ? n.ordinalNumber(r, { unit: "week" }) : t0(r, e.length);
});
/** @line 306 */
(function (date, token, localize2) {
	const dayOfYear = getDayOfYear(date);
	if (token === "Do") {
		return localize2.ordinalNumber(dayOfYear, { unit: "dayOfYear" });
	}
	return addLeadingZeros(dayOfYear, token.length);
});
/** @line 306 */
(function (r, t, e) {
	let o = pr(r);
	return t === "Do" ? e.ordinalNumber(o, { unit: "dayOfYear" }) : l(o, t.length);
});
/** @line 306 */
(function (t, e, n) {
	let r = tZ(t);
	return "Do" === e ? n.ordinalNumber(r, { unit: "dayOfYear" }) : t0(r, e.length);
});
/** @line 317 */
(function (date, token, localize2) {
	const dayOfWeek = date.getDay();
	switch (token) {
		// Tue
		case "E":
		case "EE":
		case "EEE":
			return localize2.day(dayOfWeek, {
				width: "abbreviated",
				context: "formatting",
			});
		// T
		case "EEEEE":
			return localize2.day(dayOfWeek, {
				width: "narrow",
				context: "formatting",
			});
		// Tu
		case "EEEEEE":
			return localize2.day(dayOfWeek, {
				width: "short",
				context: "formatting",
			});
		// Tuesday
		case "EEEE":
		default:
			return localize2.day(dayOfWeek, {
				width: "wide",
				context: "formatting",
			});
	}
});
/** @line 317 */
(function (r, t, e) {
	let o = r.getDay();
	switch (t) {
		case "E":
		case "EE":
		case "EEE":
			return e.day(o, { width: "abbreviated", context: "formatting" });
		case "EEEEE":
			return e.day(o, { width: "narrow", context: "formatting" });
		case "EEEEEE":
			return e.day(o, { width: "short", context: "formatting" });
		default:
			return e.day(o, { width: "wide", context: "formatting" });
	}
});
/** @line 351 */
(function (date, token, localize2, options) {
	const dayOfWeek = date.getDay();
	const localDayOfWeek = (dayOfWeek - options.weekStartsOn + 8) % 7 || 7;
	switch (token) {
		// Numerical value (Nth day of week with current locale or weekStartsOn)
		case "e":
			return String(localDayOfWeek);
		// Padded numerical value
		case "ee":
			return addLeadingZeros(localDayOfWeek, 2);
		// 1st, 2nd, ..., 7th
		case "eo":
			return localize2.ordinalNumber(localDayOfWeek, { unit: "day" });
		case "eee":
			return localize2.day(dayOfWeek, {
				width: "abbreviated",
				context: "formatting",
			});
		// T
		case "eeeee":
			return localize2.day(dayOfWeek, {
				width: "narrow",
				context: "formatting",
			});
		// Tu
		case "eeeeee":
			return localize2.day(dayOfWeek, {
				width: "short",
				context: "formatting",
			});
		// Tuesday
		case "eeee":
		default:
			return localize2.day(dayOfWeek, {
				width: "wide",
				context: "formatting",
			});
	}
});
/** @line 351 */
(function (r, t, e, o) {
	let n = r.getDay(),
		a = (n - o.weekStartsOn + 8) % 7 || 7;
	switch (t) {
		case "e":
			return String(a);
		case "ee":
			return l(a, 2);
		case "eo":
			return e.ordinalNumber(a, { unit: "day" });
		case "eee":
			return e.day(n, { width: "abbreviated", context: "formatting" });
		case "eeeee":
			return e.day(n, { width: "narrow", context: "formatting" });
		case "eeeeee":
			return e.day(n, { width: "short", context: "formatting" });
		default:
			return e.day(n, { width: "wide", context: "formatting" });
	}
});
/** @line 392 */
(function (date, token, localize2, options) {
	const dayOfWeek = date.getDay();
	const localDayOfWeek = (dayOfWeek - options.weekStartsOn + 8) % 7 || 7;
	switch (token) {
		// Numerical value (same as in `e`)
		case "c":
			return String(localDayOfWeek);
		// Padded numerical value
		case "cc":
			return addLeadingZeros(localDayOfWeek, token.length);
		// 1st, 2nd, ..., 7th
		case "co":
			return localize2.ordinalNumber(localDayOfWeek, { unit: "day" });
		case "ccc":
			return localize2.day(dayOfWeek, {
				width: "abbreviated",
				context: "standalone",
			});
		// T
		case "ccccc":
			return localize2.day(dayOfWeek, {
				width: "narrow",
				context: "standalone",
			});
		// Tu
		case "cccccc":
			return localize2.day(dayOfWeek, {
				width: "short",
				context: "standalone",
			});
		// Tuesday
		case "cccc":
		default:
			return localize2.day(dayOfWeek, {
				width: "wide",
				context: "standalone",
			});
	}
});
/** @line 392 */
(function (r, t, e, o) {
	let n = r.getDay(),
		a = (n - o.weekStartsOn + 8) % 7 || 7;
	switch (t) {
		case "c":
			return String(a);
		case "cc":
			return l(a, t.length);
		case "co":
			return e.ordinalNumber(a, { unit: "day" });
		case "ccc":
			return e.day(n, { width: "abbreviated", context: "standalone" });
		case "ccccc":
			return e.day(n, { width: "narrow", context: "standalone" });
		case "cccccc":
			return e.day(n, { width: "short", context: "standalone" });
		default:
			return e.day(n, { width: "wide", context: "standalone" });
	}
});
/** @line 433 */
(function (date, token, localize2) {
	const dayOfWeek = date.getDay();
	const isoDayOfWeek = dayOfWeek === 0 ? 7 : dayOfWeek;
	switch (token) {
		// 2
		case "i":
			return String(isoDayOfWeek);
		// 02
		case "ii":
			return addLeadingZeros(isoDayOfWeek, token.length);
		// 2nd
		case "io":
			return localize2.ordinalNumber(isoDayOfWeek, { unit: "day" });
		// Tue
		case "iii":
			return localize2.day(dayOfWeek, {
				width: "abbreviated",
				context: "formatting",
			});
		// T
		case "iiiii":
			return localize2.day(dayOfWeek, {
				width: "narrow",
				context: "formatting",
			});
		// Tu
		case "iiiiii":
			return localize2.day(dayOfWeek, {
				width: "short",
				context: "formatting",
			});
		// Tuesday
		case "iiii":
		default:
			return localize2.day(dayOfWeek, {
				width: "wide",
				context: "formatting",
			});
	}
});
/** @line 433 */
(function (r, t, e) {
	let o = r.getDay(),
		n = o === 0 ? 7 : o;
	switch (t) {
		case "i":
			return String(n);
		case "ii":
			return l(n, t.length);
		case "io":
			return e.ordinalNumber(n, { unit: "day" });
		case "iii":
			return e.day(o, { width: "abbreviated", context: "formatting" });
		case "iiiii":
			return e.day(o, { width: "narrow", context: "formatting" });
		case "iiiiii":
			return e.day(o, { width: "short", context: "formatting" });
		default:
			return e.day(o, { width: "wide", context: "formatting" });
	}
});
/** @line 433 */
(function (t, e, n) {
	let r = t.getDay(),
		a = 0 === r ? 7 : r;
	switch (e) {
		case "i":
			return String(a);
		case "ii":
			return t0(a, e.length);
		case "io":
			return n.ordinalNumber(a, { unit: "day" });
		case "iii":
			return n.day(r, { width: "abbreviated", context: "formatting" });
		case "iiiii":
			return n.day(r, { width: "narrow", context: "formatting" });
		case "iiiiii":
			return n.day(r, { width: "short", context: "formatting" });
		default:
			return n.day(r, { width: "wide", context: "formatting" });
	}
});
/** @line 475 */
(function (date, token, localize2) {
	const hours = date.getHours();
	const dayPeriodEnumValue = hours / 12 >= 1 ? "pm" : "am";
	switch (token) {
		case "a":
		case "aa":
			return localize2.dayPeriod(dayPeriodEnumValue, {
				width: "abbreviated",
				context: "formatting",
			});
		case "aaa":
			return localize2
				.dayPeriod(dayPeriodEnumValue, {
					width: "abbreviated",
					context: "formatting",
				})
				.toLowerCase();
		case "aaaaa":
			return localize2.dayPeriod(dayPeriodEnumValue, {
				width: "narrow",
				context: "formatting",
			});
		case "aaaa":
		default:
			return localize2.dayPeriod(dayPeriodEnumValue, {
				width: "wide",
				context: "formatting",
			});
	}
});
/** @line 475 */
(function (r, t, e) {
	let n = r.getHours() / 12 >= 1 ? "pm" : "am";
	switch (t) {
		case "a":
		case "aa":
			return e.dayPeriod(n, { width: "abbreviated", context: "formatting" });
		case "aaa":
			return e.dayPeriod(n, { width: "abbreviated", context: "formatting" }).toLowerCase();
		case "aaaaa":
			return e.dayPeriod(n, { width: "narrow", context: "formatting" });
		default:
			return e.dayPeriod(n, { width: "wide", context: "formatting" });
	}
});
/** @line 508 */
(function (date, token, localize2) {
	const hours = date.getHours();
	let dayPeriodEnumValue;
	if (hours === 12) {
		dayPeriodEnumValue = dayPeriodEnum.noon;
	} else if (hours === 0) {
		dayPeriodEnumValue = dayPeriodEnum.midnight;
	} else {
		dayPeriodEnumValue = hours / 12 >= 1 ? "pm" : "am";
	}
	switch (token) {
		case "b":
		case "bb":
			return localize2.dayPeriod(dayPeriodEnumValue, {
				width: "abbreviated",
				context: "formatting",
			});
		case "bbb":
			return localize2
				.dayPeriod(dayPeriodEnumValue, {
					width: "abbreviated",
					context: "formatting",
				})
				.toLowerCase();
		case "bbbbb":
			return localize2.dayPeriod(dayPeriodEnumValue, {
				width: "narrow",
				context: "formatting",
			});
		case "bbbb":
		default:
			return localize2.dayPeriod(dayPeriodEnumValue, {
				width: "wide",
				context: "formatting",
			});
	}
});
/** @line 508 */
(function (r, t, e) {
	let o = r.getHours(),
		n;
	switch (
		(o === 12 ? (n = Tt.noon) : o === 0 ? (n = Tt.midnight) : (n = o / 12 >= 1 ? "pm" : "am"), t)
	) {
		case "b":
		case "bb":
			return e.dayPeriod(n, { width: "abbreviated", context: "formatting" });
		case "bbb":
			return e.dayPeriod(n, { width: "abbreviated", context: "formatting" }).toLowerCase();
		case "bbbbb":
			return e.dayPeriod(n, { width: "narrow", context: "formatting" });
		default:
			return e.dayPeriod(n, { width: "wide", context: "formatting" });
	}
});
/** @line 508 */
(function (t, e, n) {
	let r,
		a = t.getHours();
	switch (((r = 12 === a ? "noon" : 0 === a ? "midnight" : a / 12 >= 1 ? "pm" : "am"), e)) {
		case "b":
		case "bb":
			return n.dayPeriod(r, { width: "abbreviated", context: "formatting" });
		case "bbb":
			return n.dayPeriod(r, { width: "abbreviated", context: "formatting" }).toLowerCase();
		case "bbbbb":
			return n.dayPeriod(r, { width: "narrow", context: "formatting" });
		default:
			return n.dayPeriod(r, { width: "wide", context: "formatting" });
	}
});
/** @line 548 */
(function (date, token, localize2) {
	const hours = date.getHours();
	let dayPeriodEnumValue;
	if (hours >= 17) {
		dayPeriodEnumValue = dayPeriodEnum.evening;
	} else if (hours >= 12) {
		dayPeriodEnumValue = dayPeriodEnum.afternoon;
	} else if (hours >= 4) {
		dayPeriodEnumValue = dayPeriodEnum.morning;
	} else {
		dayPeriodEnumValue = dayPeriodEnum.night;
	}
	switch (token) {
		case "B":
		case "BB":
		case "BBB":
			return localize2.dayPeriod(dayPeriodEnumValue, {
				width: "abbreviated",
				context: "formatting",
			});
		case "BBBBB":
			return localize2.dayPeriod(dayPeriodEnumValue, {
				width: "narrow",
				context: "formatting",
			});
		case "BBBB":
		default:
			return localize2.dayPeriod(dayPeriodEnumValue, {
				width: "wide",
				context: "formatting",
			});
	}
});
/** @line 548 */
(function (r, t, e) {
	let o = r.getHours(),
		n;
	switch (
		(o >= 17
			? (n = Tt.evening)
			: o >= 12
				? (n = Tt.afternoon)
				: o >= 4
					? (n = Tt.morning)
					: (n = Tt.night),
		t)
	) {
		case "B":
		case "BB":
		case "BBB":
			return e.dayPeriod(n, { width: "abbreviated", context: "formatting" });
		case "BBBBB":
			return e.dayPeriod(n, { width: "narrow", context: "formatting" });
		default:
			return e.dayPeriod(n, { width: "wide", context: "formatting" });
	}
});
/** @line 548 */
(function (t, e, n) {
	let r,
		a = t.getHours();
	switch (((r = a >= 17 ? "evening" : a >= 12 ? "afternoon" : a >= 4 ? "morning" : "night"), e)) {
		case "B":
		case "BB":
		case "BBB":
			return n.dayPeriod(r, { width: "abbreviated", context: "formatting" });
		case "BBBBB":
			return n.dayPeriod(r, { width: "narrow", context: "formatting" });
		default:
			return n.dayPeriod(r, { width: "wide", context: "formatting" });
	}
});
/** @line 584 */
(function (date, token, localize2) {
	if (token === "ho") {
		let hours = date.getHours() % 12;
		if (hours === 0) hours = 12;
		return localize2.ordinalNumber(hours, { unit: "hour" });
	}
	return lightFormatters.h(date, token);
});
/** @line 584 */
(function (r, t, e) {
	if (t === "ho") {
		let o = r.getHours() % 12;
		return (o === 0 && (o = 12), e.ordinalNumber(o, { unit: "hour" }));
	}
	return A.h(r, t);
});
/** @line 584 */
(function (t, e, n) {
	if ("ho" === e) {
		let e = t.getHours() % 12;
		return (0 === e && (e = 12), n.ordinalNumber(e, { unit: "hour" }));
	}
	return t1.h(t, e);
});
/** @line 604 */
(function (date, token, localize2) {
	const hours = date.getHours() % 12;
	if (token === "Ko") {
		return localize2.ordinalNumber(hours, { unit: "hour" });
	}
	return addLeadingZeros(hours, token.length);
});
/** @line 604 */
(function (r, t, e) {
	let o = r.getHours() % 12;
	return t === "Ko" ? e.ordinalNumber(o, { unit: "hour" }) : l(o, t.length);
});
/** @line 604 */
(function (t, e, n) {
	let r = t.getHours() % 12;
	return "Ko" === e ? n.ordinalNumber(r, { unit: "hour" }) : t0(r, e.length);
});
/** @line 615 */
(function (date, token, localize2) {
	let hours = date.getHours();
	if (hours === 0) hours = 24;
	if (token === "ko") {
		return localize2.ordinalNumber(hours, { unit: "hour" });
	}
	return addLeadingZeros(hours, token.length);
});
/** @line 615 */
(function (r, t, e) {
	let o = r.getHours();
	return (o === 0 && (o = 24), t === "ko" ? e.ordinalNumber(o, { unit: "hour" }) : l(o, t.length));
});
/** @line 615 */
(function (t, e, n) {
	let r = t.getHours();
	return (0 === r && (r = 24), "ko" === e) ? n.ordinalNumber(r, { unit: "hour" }) : t0(r, e.length);
});
/** @line 650 */
(function (date, token, _localize) {
	const timezoneOffset = date.getTimezoneOffset();
	if (timezoneOffset === 0) {
		return "Z";
	}
	switch (token) {
		// Hours and optional minutes
		case "X":
			return formatTimezoneWithOptionalMinutes(timezoneOffset);
		// Hours, minutes and optional seconds without `:` delimiter
		// Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
		// so this token always has the same output as `XX`
		case "XXXX":
		case "XX":
			return formatTimezone(timezoneOffset);
		// Hours, minutes and optional seconds with `:` delimiter
		// Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
		// so this token always has the same output as `XXX`
		case "XXXXX":
		case "XXX":
		// Hours and minutes with `:` delimiter
		default:
			return formatTimezone(timezoneOffset, ":");
	}
});
/** @line 650 */
(function (r, t, e) {
	let o = r.getTimezoneOffset();
	if (o === 0) return "Z";
	switch (t) {
		case "X":
			return to(o);
		case "XXXX":
		case "XX":
			return ct(o);
		default:
			return ct(o, ":");
	}
});
/** @line 650 */
(function (t, e, n) {
	let r = t.getTimezoneOffset();
	if (0 === r) return "Z";
	switch (e) {
		case "X":
			return t6(r);
		case "XXXX":
		case "XX":
			return t4(r);
		default:
			return t4(r, ":");
	}
});
/** @line 680 */
(function (date, token, _localize) {
	const timezoneOffset = date.getTimezoneOffset();
	switch (token) {
		// Hours and optional minutes
		case "x":
			return formatTimezoneWithOptionalMinutes(timezoneOffset);
		// Hours, minutes and optional seconds without `:` delimiter
		// Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
		// so this token always has the same output as `xx`
		case "xxxx":
		case "xx":
			return formatTimezone(timezoneOffset);
		// Hours, minutes and optional seconds with `:` delimiter
		// Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
		// so this token always has the same output as `xxx`
		case "xxxxx":
		case "xxx":
		// Hours and minutes with `:` delimiter
		default:
			return formatTimezone(timezoneOffset, ":");
	}
});
/** @line 680 */
(function (r, t, e) {
	let o = r.getTimezoneOffset();
	switch (t) {
		case "x":
			return to(o);
		case "xxxx":
		case "xx":
			return ct(o);
		default:
			return ct(o, ":");
	}
});
/** @line 706 */
(function (date, token, _localize) {
	const timezoneOffset = date.getTimezoneOffset();
	switch (token) {
		// Short
		case "O":
		case "OO":
		case "OOO":
			return "GMT" + formatTimezoneShort(timezoneOffset, ":");
		// Long
		case "OOOO":
		default:
			return "GMT" + formatTimezone(timezoneOffset, ":");
	}
});
/** @line 706 */
(function (r, t, e) {
	let o = r.getTimezoneOffset();
	switch (t) {
		case "O":
		case "OO":
		case "OOO":
			return "GMT" + Kr(o, ":");
		default:
			return "GMT" + ct(o, ":");
	}
});
/** @line 723 */
(function (date, token, _localize) {
	const timezoneOffset = date.getTimezoneOffset();
	switch (token) {
		// Short
		case "z":
		case "zz":
		case "zzz":
			return "GMT" + formatTimezoneShort(timezoneOffset, ":");
		// Long
		case "zzzz":
		default:
			return "GMT" + formatTimezone(timezoneOffset, ":");
	}
});
/** @line 723 */
(function (r, t, e) {
	let o = r.getTimezoneOffset();
	switch (t) {
		case "z":
		case "zz":
		case "zzz":
			return "GMT" + Kr(o, ":");
		default:
			return "GMT" + ct(o, ":");
	}
});
/** @line 751 */
(function formatTimezoneShort(offset, delimiter = "") {
	const sign = offset > 0 ? "-" : "+";
	const absOffset = Math.abs(offset);
	const hours = Math.trunc(absOffset / 60);
	const minutes = absOffset % 60;
	if (minutes === 0) {
		return sign + String(hours);
	}
	return sign + String(hours) + delimiter + addLeadingZeros(minutes, 2);
});
/** @line 751 */
(function Kr(r, t = "") {
	let e = r > 0 ? "-" : "+",
		o = Math.abs(r),
		n = Math.trunc(o / 60),
		a = o % 60;
	return a === 0 ? e + String(n) : e + String(n) + t + l(a, 2);
});
/** @line 751 */
(function t3(t, e = "") {
	let n = t > 0 ? "-" : "+",
		r = Math.abs(t),
		a = Math.trunc(r / 60),
		i = r % 60;
	return 0 === i ? n + String(a) : n + String(a) + e + t0(i, 2);
});
/** @line 762 */
(function formatTimezoneWithOptionalMinutes(offset, delimiter) {
	if (offset % 60 === 0) {
		const sign = offset > 0 ? "-" : "+";
		return sign + addLeadingZeros(Math.abs(offset) / 60, 2);
	}
	return formatTimezone(offset, delimiter);
});
/** @line 762 */
(function to(r, t) {
	return r % 60 === 0 ? (r > 0 ? "-" : "+") + l(Math.abs(r) / 60, 2) : ct(r, t);
});
/** @line 762 */
(function t6(t, e) {
	return t % 60 == 0 ? (t > 0 ? "-" : "+") + t0(Math.abs(t) / 60, 2) : t4(t, e);
});
/** @line 770 */
(function formatTimezone(offset, delimiter = "") {
	const sign = offset > 0 ? "-" : "+";
	const absOffset = Math.abs(offset);
	const hours = addLeadingZeros(Math.trunc(absOffset / 60), 2);
	const minutes = addLeadingZeros(absOffset % 60, 2);
	return sign + hours + delimiter + minutes;
});
/** @line 770 */
(function ct(r, t = "") {
	let e = r > 0 ? "-" : "+",
		o = Math.abs(r),
		n = l(Math.trunc(o / 60), 2),
		a = l(o % 60, 2);
	return e + n + t + a;
});
/** @line 770 */
(function t4(t, e = "") {
	let n = Math.abs(t);
	return (t > 0 ? "-" : "+") + t0(Math.trunc(n / 60), 2) + e + t0(n % 60, 2);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/_lib/format/lightFormatters.js
 * @license MIT
 */
/** @line 18 */
({
	method(date, token) {
		const signedYear = date.getFullYear();
		const year = signedYear > 0 ? signedYear : 1 - signedYear;
		return addLeadingZeros(token === "yy" ? year % 100 : year, token.length);
	},
});
/** @line 18 */
({
	method(r, t) {
		let e = r.getFullYear(),
			o = e > 0 ? e : 1 - e;
		return l(t === "yy" ? o % 100 : o, t.length);
	},
});
/** @line 18 */
({
	method(t, e) {
		let n = t.getFullYear(),
			r = n > 0 ? n : 1 - n;
		return t0("yy" === e ? r % 100 : r, e.length);
	},
});
/** @line 46 */
({
	method(date, token) {
		const dayPeriodEnumValue = date.getHours() / 12 >= 1 ? "pm" : "am";
		switch (token) {
			case "a":
			case "aa":
				return dayPeriodEnumValue.toUpperCase();
			case "aaa":
				return dayPeriodEnumValue;
			case "aaaaa":
				return dayPeriodEnumValue[0];
			case "aaaa":
			default:
				return dayPeriodEnumValue === "am" ? "a.m." : "p.m.";
		}
	},
});
/** @line 46 */
({
	method(r, t) {
		let e = r.getHours() / 12 >= 1 ? "pm" : "am";
		switch (t) {
			case "a":
			case "aa":
				return e.toUpperCase();
			case "aaa":
				return e;
			case "aaaaa":
				return e[0];
			default:
				return e === "am" ? "a.m." : "p.m.";
		}
	},
});
/** @line 46 */
({
	method(t, e) {
		let n = t.getHours() / 12 >= 1 ? "pm" : "am";
		switch (e) {
			case "a":
			case "aa":
				return n.toUpperCase();
			case "aaa":
				return n;
			case "aaaaa":
				return n[0];
			default:
				return "am" === n ? "a.m." : "p.m.";
		}
	},
});
/** @line 84 */
({
	method(date, token) {
		const numberOfDigits = token.length;
		const milliseconds2 = date.getMilliseconds();
		const fractionalSeconds = Math.trunc(milliseconds2 * Math.pow(10, numberOfDigits - 3));
		return addLeadingZeros(fractionalSeconds, token.length);
	},
});
/** @line 84 */
({
	method(r, t) {
		let e = t.length,
			o = r.getMilliseconds(),
			n = Math.trunc(o * Math.pow(10, e - 3));
		return l(n, t.length);
	},
});
/** @line 84 */
({
	method(t, e) {
		let n = e.length;
		return t0(Math.trunc(t.getMilliseconds() * Math.pow(10, n - 3)), e.length);
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/_lib/format/longFormatters.js
 * @license MIT
 */
/** @line 1 */
(pattern, formatLong2) => {
	switch (pattern) {
		case "P":
			return formatLong2.date({ width: "short" });
		case "PP":
			return formatLong2.date({ width: "medium" });
		case "PPP":
			return formatLong2.date({ width: "long" });
		case "PPPP":
		default:
			return formatLong2.date({ width: "full" });
	}
};
/** @line 1 */
(r, t) => {
	switch (r) {
		case "P":
			return t.date({ width: "short" });
		case "PP":
			return t.date({ width: "medium" });
		case "PPP":
			return t.date({ width: "long" });
		default:
			return t.date({ width: "full" });
	}
};
/** @line 15 */
(pattern, formatLong2) => {
	switch (pattern) {
		case "p":
			return formatLong2.time({ width: "short" });
		case "pp":
			return formatLong2.time({ width: "medium" });
		case "ppp":
			return formatLong2.time({ width: "long" });
		case "pppp":
		default:
			return formatLong2.time({ width: "full" });
	}
};
/** @line 15 */
(r, t) => {
	switch (r) {
		case "p":
			return t.time({ width: "short" });
		case "pp":
			return t.time({ width: "medium" });
		case "ppp":
			return t.time({ width: "long" });
		default:
			return t.time({ width: "full" });
	}
};
/** @line 29 */
(pattern, formatLong2) => {
	const matchResult = pattern.match(/(P+)(p+)?/) || [];
	const datePattern = matchResult[1];
	const timePattern = matchResult[2];
	if (!timePattern) {
		return dateLongFormatter(pattern, formatLong2);
	}
	let dateTimeFormat;
	switch (datePattern) {
		case "P":
			dateTimeFormat = formatLong2.dateTime({ width: "short" });
			break;
		case "PP":
			dateTimeFormat = formatLong2.dateTime({ width: "medium" });
			break;
		case "PPP":
			dateTimeFormat = formatLong2.dateTime({ width: "long" });
			break;
		case "PPPP":
		default:
			dateTimeFormat = formatLong2.dateTime({ width: "full" });
			break;
	}
	return dateTimeFormat
		.replace("{{date}}", dateLongFormatter(datePattern, formatLong2))
		.replace("{{time}}", timeLongFormatter(timePattern, formatLong2));
};
/** @line 29 */
(r, t) => {
	let e = r.match(/(P+)(p+)?/) || [],
		o = e[1],
		n = e[2];
	if (!n) return eo(r, t);
	let a;
	switch (o) {
		case "P":
			a = t.dateTime({ width: "short" });
			break;
		case "PP":
			a = t.dateTime({ width: "medium" });
			break;
		case "PPP":
			a = t.dateTime({ width: "long" });
			break;
		default:
			a = t.dateTime({ width: "full" });
			break;
	}
	return a.replace("{{date}}", eo(o, t)).replace("{{time}}", ro(n, t));
};
/** @line 29 */
(t, e) => {
	let n,
		r = t.match(/(P+)(p+)?/) || [],
		a = r[1],
		i = r[2];
	if (!i) return t5(t, e);
	switch (a) {
		case "P":
			n = e.dateTime({ width: "short" });
			break;
		case "PP":
			n = e.dateTime({ width: "medium" });
			break;
		case "PPP":
			n = e.dateTime({ width: "long" });
			break;
		default:
			n = e.dateTime({ width: "full" });
	}
	return n.replace("{{date}}", t5(a, e)).replace("{{time}}", t9(i, e));
};
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/_lib/getRoundingMethod.js
 * @license MIT
 */
/** @line 1 */
(function getRoundingMethod(method) {
	return (number) => {
		const round = method ? Math[method] : Math.trunc;
		const result = round(number);
		return result === 0 ? 0 : result;
	};
});
/** @line 1 */
(function C(r) {
	return (t) => {
		let o = (r ? Math[r] : Math.trunc)(t);
		return o === 0 ? 0 : o;
	};
});
/** @line 1 */
(function tn(t) {
	return (e) => {
		let n = (t ? Math[t] : Math.trunc)(e);
		return 0 === n ? 0 : n;
	};
});
/** @line 2 */
(number) => {
	const round = method ? Math[method] : Math.trunc;
	const result = round(number);
	return result === 0 ? 0 : result;
};
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/_lib/getTimezoneOffsetInMilliseconds.js
 * @license MIT
 */
/** @line 14 */
(function getTimezoneOffsetInMilliseconds(date) {
	const _date = toDate(date);
	const utcDate = new Date(
		Date.UTC(
			_date.getFullYear(),
			_date.getMonth(),
			_date.getDate(),
			_date.getHours(),
			_date.getMinutes(),
			_date.getSeconds(),
			_date.getMilliseconds(),
		),
	);
	utcDate.setUTCFullYear(_date.getFullYear());
	return +date - +utcDate;
});
/** @line 14 */
(function P(r) {
	let t = i(r),
		e = new Date(
			Date.UTC(
				t.getFullYear(),
				t.getMonth(),
				t.getDate(),
				t.getHours(),
				t.getMinutes(),
				t.getSeconds(),
				t.getMilliseconds(),
			),
		);
	return (e.setUTCFullYear(t.getFullYear()), +r - +e);
});
/** @line 14 */
(function D(t) {
	let e = u(t),
		n = new Date(
			Date.UTC(
				e.getFullYear(),
				e.getMonth(),
				e.getDate(),
				e.getHours(),
				e.getMinutes(),
				e.getSeconds(),
				e.getMilliseconds(),
			),
		);
	return (n.setUTCFullYear(e.getFullYear()), t - n);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/_lib/normalizeDates.js
 * @license MIT
 */
/** @line 3 */
(function normalizeDates(context, ...dates) {
	const normalize = constructFrom.bind(
		null,
		context || dates.find((date) => typeof date === "object"),
	);
	return dates.map(normalize);
});
/** @line 3 */
(function x(r, ...t) {
	let e = m.bind(null, r || t.find((o) => typeof o == "object"));
	return t.map(e);
});
/** @line 3 */
(function x(t, ...e) {
	let n = o.bind(null, t || e.find((t) => "object" == typeof t));
	return e.map(n);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/_lib/protectedTokens.js
 * @license MIT
 */
/** @line 14 */
(function en(t, e, n) {
	var r, a, i;
	let o,
		u =
			((r = t),
			(a = e),
			(i = n),
			(o = "Y" === r[0] ? "years" : "days of the month"),
			`Use \`${r.toLowerCase()}\` instead of \`${r}\` (in \`${a}\`) for formatting ${o} to the input \`${i}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`);
	if ((console.warn(u), ee.includes(t))) throw RangeError(u);
});
/** @line 20 */
(function message(token, format2, input) {
	const subject = token[0] === "Y" ? "years" : "days of the month";
	return `Use \`${token.toLowerCase()}\` instead of \`${token}\` (in \`${format2}\`) for formatting ${subject} to the input \`${input}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/add.js
 * @license MIT
 */
/** @line 69 */
(function add(date, duration, options) {
	const {
		years = 0,
		months: months2 = 0,
		weeks = 0,
		days: days2 = 0,
		hours = 0,
		minutes = 0,
		seconds = 0,
	} = duration;
	const _date = toDate(date, options?.in);
	const dateWithMonths = months2 || years ? addMonths(_date, months2 + years * 12) : _date;
	const dateWithDays = days2 || weeks ? addDays(dateWithMonths, days2 + weeks * 7) : dateWithMonths;
	const minutesToAdd = minutes + hours * 60;
	const secondsToAdd = seconds + minutesToAdd * 60;
	const msToAdd = secondsToAdd * 1e3;
	return constructFrom(options?.in || date, +dateWithDays + msToAdd);
});
/** @line 69 */
(function nt(r, t, e) {
	let {
			years: o = 0,
			months: n = 0,
			weeks: a = 0,
			days: s = 0,
			hours: f = 0,
			minutes: u = 0,
			seconds: c = 0,
		} = t,
		p = i(r, e?.in),
		h = n || o ? j(p, n + o * 12) : p,
		D = s || a ? _(h, s + a * 7) : h,
		Y = u + f * 60,
		T = (c + Y * 60) * 1e3;
	return m(e?.in || r, +D + T);
});
/** @line 69 */
(function c(t, e, n) {
	let {
			years: r = 0,
			months: a = 0,
			weeks: i = 0,
			days: c = 0,
			hours: d = 0,
			minutes: f = 0,
			seconds: h = 0,
		} = e,
		m = u(t, n?.in),
		g = a || r ? l(m, a + 12 * r) : m,
		w = c || i ? s(g, c + 7 * i) : g;
	return o(n?.in || t, +w + 1e3 * (h + 60 * (f + 60 * d)));
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/addBusinessDays.js
 * @license MIT
 */
/** @line 39 */
(function addBusinessDays(date, amount, options) {
	const _date = toDate(date, options?.in);
	const startedOnWeekend = isWeekend(_date, options);
	if (isNaN(amount)) return constructFrom(options?.in, NaN);
	const hours = _date.getHours();
	const sign = amount < 0 ? -1 : 1;
	const fullWeeks = Math.trunc(amount / 5);
	_date.setDate(_date.getDate() + fullWeeks * 7);
	let restDays = Math.abs(amount % 5);
	while (restDays > 0) {
		_date.setDate(_date.getDate() + sign);
		if (!isWeekend(_date, options)) restDays -= 1;
	}
	if (startedOnWeekend && isWeekend(_date, options) && amount !== 0) {
		if (isSaturday(_date, options)) _date.setDate(_date.getDate() + (sign < 0 ? 2 : -1));
		if (isSunday(_date, options)) _date.setDate(_date.getDate() + (sign < 0 ? 1 : -2));
	}
	_date.setHours(hours);
	return _date;
});
/** @line 39 */
(function Ue(r, t, e) {
	let o = i(r, e?.in),
		n = Z(o, e);
	if (isNaN(t)) return m(e?.in, NaN);
	let a = o.getHours(),
		s = t < 0 ? -1 : 1,
		f = Math.trunc(t / 5);
	o.setDate(o.getDate() + f * 7);
	let u = Math.abs(t % 5);
	for (; u > 0;) (o.setDate(o.getDate() + s), Z(o, e) || (u -= 1));
	return (
		n &&
			Z(o, e) &&
			t !== 0 &&
			(Ge(o, e) && o.setDate(o.getDate() + (s < 0 ? 2 : -1)),
			Ve(o, e) && o.setDate(o.getDate() + (s < 0 ? 1 : -2))),
		o.setHours(a),
		o
	);
});
/** @line 39 */
(function m(t, e, n) {
	let r = u(t, n?.in),
		a = h(r, n);
	if (isNaN(e)) return o(n?.in, 0 / 0);
	let i = r.getHours(),
		s = e < 0 ? -1 : 1,
		l = Math.trunc(e / 5);
	r.setDate(r.getDate() + 7 * l);
	let c = Math.abs(e % 5);
	for (; c > 0;) (r.setDate(r.getDate() + s), h(r, n) || (c -= 1));
	return (
		a &&
			h(r, n) &&
			0 !== e &&
			(d(r, n) && r.setDate(r.getDate() + (s < 0 ? 2 : -1)),
			f(r, n) && r.setDate(r.getDate() + (s < 0 ? 1 : -2))),
		r.setHours(i),
		r
	);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/addDays.js
 * @license MIT
 */
/** @line 49 */
(function addDays(date, amount, options) {
	const _date = toDate(date, options?.in);
	if (isNaN(amount)) return constructFrom(options?.in || date, NaN);
	if (!amount) return _date;
	_date.setDate(_date.getDate() + amount);
	return _date;
});
/** @line 49 */
(function _(r, t, e) {
	let o = i(r, e?.in);
	return isNaN(t) ? m(e?.in || r, NaN) : (t && o.setDate(o.getDate() + t), o);
});
/** @line 49 */
(function s(t, e, n) {
	let r = u(t, n?.in);
	return isNaN(e) ? o(n?.in || t, 0 / 0) : (e && r.setDate(r.getDate() + e), r);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/addMonths.js
 * @license MIT
 */
/** @line 34 */
(function addMonths(date, amount, options) {
	const _date = toDate(date, options?.in);
	if (isNaN(amount)) return constructFrom(options?.in || date, NaN);
	if (!amount) {
		return _date;
	}
	const dayOfMonth = _date.getDate();
	const endOfDesiredMonth = constructFrom(options?.in || date, _date.getTime());
	endOfDesiredMonth.setMonth(_date.getMonth() + amount + 1, 0);
	const daysInMonth = endOfDesiredMonth.getDate();
	if (dayOfMonth >= daysInMonth) {
		return endOfDesiredMonth;
	} else {
		_date.setFullYear(endOfDesiredMonth.getFullYear(), endOfDesiredMonth.getMonth(), dayOfMonth);
		return _date;
	}
});
/** @line 34 */
(function j(r, t, e) {
	let o = i(r, e?.in);
	if (isNaN(t)) return m(e?.in || r, NaN);
	if (!t) return o;
	let n = o.getDate(),
		a = m(e?.in || r, o.getTime());
	a.setMonth(o.getMonth() + t + 1, 0);
	let s = a.getDate();
	return n >= s ? a : (o.setFullYear(a.getFullYear(), a.getMonth(), n), o);
});
/** @line 34 */
(function l(t, e, n) {
	let r = u(t, n?.in);
	if (isNaN(e)) return o(n?.in || t, 0 / 0);
	if (!e) return r;
	let a = r.getDate(),
		i = o(n?.in || t, r.getTime());
	return (i.setMonth(r.getMonth() + e + 1, 0), a >= i.getDate())
		? i
		: (r.setFullYear(i.getFullYear(), i.getMonth(), a), r);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/areIntervalsOverlapping.js
 * @license MIT
 */
/** @line 54 */
(function areIntervalsOverlapping(intervalLeft, intervalRight, options) {
	const [leftStartTime, leftEndTime] = [
		+toDate(intervalLeft.start, options?.in),
		+toDate(intervalLeft.end, options?.in),
	].sort((a, b) => a - b);
	const [rightStartTime, rightEndTime] = [
		+toDate(intervalRight.start, options?.in),
		+toDate(intervalRight.end, options?.in),
	].sort((a, b) => a - b);
	if (options?.inclusive) return leftStartTime <= rightEndTime && rightStartTime <= leftEndTime;
	return leftStartTime < rightEndTime && rightStartTime < leftEndTime;
});
/** @line 54 */
(function fo(r, t, e) {
	let [o, n] = [+i(r.start, e?.in), +i(r.end, e?.in)].sort((f, u) => f - u),
		[a, s] = [+i(t.start, e?.in), +i(t.end, e?.in)].sort((f, u) => f - u);
	return e?.inclusive ? o <= s && a <= n : o < s && a < n;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/clamp.js
 * @license MIT
 */
/** @line 47 */
(function clamp(date, interval2, options) {
	const [date_, start, end] = normalizeDates(options?.in, date, interval2.start, interval2.end);
	return min([max([date_, start], options), end], options);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/closestIndexTo.js
 * @license MIT
 */
/** @line 27 */
(function closestIndexTo(dateToCompare, dates) {
	const timeToCompare = +toDate(dateToCompare);
	if (isNaN(timeToCompare)) return NaN;
	let result;
	let minDistance;
	dates.forEach((date, index) => {
		const date_ = toDate(date);
		if (isNaN(+date_)) {
			result = NaN;
			minDistance = NaN;
			return;
		}
		const distance = Math.abs(timeToCompare - +date_);
		if (result == null || distance < minDistance) {
			result = index;
			minDistance = distance;
		}
	});
	return result;
});
/** @line 27 */
(function or(r, t) {
	let e = +i(r);
	if (isNaN(e)) return NaN;
	let o, n;
	return (
		t.forEach((a, s) => {
			let f = i(a);
			if (isNaN(+f)) {
				((o = NaN), (n = NaN));
				return;
			}
			let u = Math.abs(e - +f);
			(o == null || u < n) && ((o = s), (n = u));
		}),
		o
	);
});
/** @line 27 */
(function E(t, e) {
	let n,
		r,
		a = +u(t);
	return isNaN(a)
		? 0 / 0
		: (e.forEach((t, e) => {
				let i = u(t);
				if (isNaN(+i)) {
					((n = 0 / 0), (r = 0 / 0));
					return;
				}
				let o = Math.abs(a - i);
				(null == n || o < r) && ((n = e), (r = o));
			}),
			n);
});
/** @line 37 */
(date, index) => {
	const date_ = toDate(date);
	if (isNaN(+date_)) {
		result = NaN;
		minDistance = NaN;
		return;
	}
	const distance = Math.abs(timeToCompare - +date_);
	if (result == null || distance < minDistance) {
		result = index;
		minDistance = distance;
	}
};
/** @line 37 */
(a, s) => {
	let f = i(a);
	if (isNaN(+f)) {
		((o = NaN), (n = NaN));
		return;
	}
	let u = Math.abs(e - +f);
	(o == null || u < n) && ((o = s), (n = u));
};
/** @line 37 */
(t, e) => {
	let i = u(t);
	if (isNaN(+i)) {
		((n = 0 / 0), (r = 0 / 0));
		return;
	}
	let o = Math.abs(a - i);
	(null == n || o < r) && ((n = e), (r = o));
};
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/closestTo.js
 * @license MIT
 */
/** @line 42 */
(function closestTo(dateToCompare, dates, options) {
	const [dateToCompare_, ...dates_] = normalizeDates(options?.in, dateToCompare, ...dates);
	const index = closestIndexTo(dateToCompare_, dates_);
	if (typeof index === "number" && isNaN(index)) return constructFrom(dateToCompare_, NaN);
	if (index !== void 0) return dates_[index];
});
/** @line 42 */
(function mo(r, t, e) {
	let [o, ...n] = x(e?.in, r, ...t),
		a = or(o, n);
	if (typeof a == "number" && isNaN(a)) return m(o, NaN);
	if (a !== void 0) return n[a];
});
/** @line 42 */
(function $(t, e, n) {
	let [r, ...a] = x(n?.in, t, ...e),
		i = E(r, a);
	return "number" == typeof i && isNaN(i) ? o(r, 0 / 0) : void 0 !== i ? a[i] : void 0;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/compareAsc.js
 * @license MIT
 */
/** @line 35 */
(function compareAsc(dateLeft, dateRight) {
	const diff = +toDate(dateLeft) - +toDate(dateRight);
	if (diff < 0) return -1;
	else if (diff > 0) return 1;
	return diff;
});
/** @line 35 */
(function q(r, t) {
	let e = +i(r) - +i(t);
	return e < 0 ? -1 : e > 0 ? 1 : e;
});
/** @line 35 */
(function Q(t, e) {
	let n = u(t) - u(e);
	return n < 0 ? -1 : n > 0 ? 1 : n;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/compareDesc.js
 * @license MIT
 */
/** @line 35 */
(function compareDesc(dateLeft, dateRight) {
	const diff = +toDate(dateLeft) - +toDate(dateRight);
	if (diff > 0) return -1;
	else if (diff < 0) return 1;
	return diff;
});
/** @line 35 */
(function co(r, t) {
	let e = +i(r) - +i(t);
	return e > 0 ? -1 : e < 0 ? 1 : e;
});
/** @line 35 */
(function L(t, e) {
	let n = u(t) - u(e);
	return n > 0 ? -1 : n < 0 ? 1 : n;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/constructFrom.js
 * @license MIT
 */
/** @line 38 */
(function constructFrom(date, value) {
	if (typeof date === "function") return date(value);
	if (date && typeof date === "object" && constructFromSymbol in date)
		return date[constructFromSymbol](value);
	if (date instanceof Date) return new date.constructor(value);
	return new Date(value);
});
/** @line 38 */
(function m(r, t) {
	return typeof r == "function"
		? r(t)
		: r && typeof r == "object" && Be in r
			? r[Be](t)
			: r instanceof Date
				? new r.constructor(t)
				: new Date(t);
});
/** @line 38 */
(function o(t, e) {
	return "function" == typeof t
		? t(e)
		: t && "object" == typeof t && i in t
			? t[i](e)
			: t instanceof Date
				? new t.constructor(e)
				: new Date(e);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/differenceInBusinessDays.js
 * @license MIT
 */
/** @line 62 */
(function differenceInBusinessDays(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	if (!isValid(laterDate_) || !isValid(earlierDate_)) return NaN;
	const diff = differenceInCalendarDays(laterDate_, earlierDate_);
	const sign = diff < 0 ? -1 : 1;
	const weeks = Math.trunc(diff / 7);
	let result = weeks * 5;
	let movingDate = addDays(earlierDate_, weeks * 7);
	while (!isSameDay(laterDate_, movingDate)) {
		result += isWeekend(movingDate, options) ? 0 : sign;
		movingDate = addDays(movingDate, sign);
	}
	return result === 0 ? 0 : result;
});
/** @line 62 */
(function xo(r, t, e) {
	let [o, n] = x(e?.in, r, t);
	if (!E(o) || !E(n)) return NaN;
	let a = H(o, n),
		s = a < 0 ? -1 : 1,
		f = Math.trunc(a / 7),
		u = f * 5,
		c = _(n, f * 7);
	for (; !K(o, c);) ((u += Z(c, e) ? 0 : s), (c = _(c, s)));
	return u === 0 ? 0 : u;
});
/** @line 62 */
(function A(t, e, n) {
	let [r, a] = x(n?.in, t, e);
	if (!G(r) || !G(a)) return 0 / 0;
	let i = T(r, a),
		o = i < 0 ? -1 : 1,
		u = Math.trunc(i / 7),
		l = 5 * u,
		c = s(a, 7 * u);
	for (; !j(r, c);) ((l += h(c, n) ? 0 : o), (c = s(c, o)));
	return 0 === l ? 0 : l;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/differenceInCalendarMonths.js
 * @license MIT
 */
/** @line 29 */
(function differenceInCalendarMonths(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	const yearsDiff = laterDate_.getFullYear() - earlierDate_.getFullYear();
	const monthsDiff = laterDate_.getMonth() - earlierDate_.getMonth();
	return yearsDiff * 12 + monthsDiff;
});
/** @line 29 */
(function Dt(r, t, e) {
	let [o, n] = x(e?.in, r, t),
		a = o.getFullYear() - n.getFullYear(),
		s = o.getMonth() - n.getMonth();
	return a * 12 + s;
});
/** @line 29 */
(function Z(t, e, n) {
	let [r, a] = x(n?.in, t, e);
	return 12 * (r.getFullYear() - a.getFullYear()) + (r.getMonth() - a.getMonth());
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/differenceInCalendarQuarters.js
 * @license MIT
 */
/** @line 30 */
(function differenceInCalendarQuarters(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	const yearsDiff = laterDate_.getFullYear() - earlierDate_.getFullYear();
	const quartersDiff = getQuarter(laterDate_) - getQuarter(earlierDate_);
	return yearsDiff * 4 + quartersDiff;
});
/** @line 30 */
(function Ft(r, t, e) {
	let [o, n] = x(e?.in, r, t),
		a = o.getFullYear() - n.getFullYear(),
		s = jt(o) - jt(n);
	return a * 4 + s;
});
/** @line 30 */
(function K(t, e, n) {
	let [r, a] = x(n?.in, t, e);
	return 4 * (r.getFullYear() - a.getFullYear()) + (J(r) - J(a));
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/differenceInCalendarWeeks.js
 * @license MIT
 */
/** @line 42 */
(function differenceInCalendarWeeks(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	const laterStartOfWeek = startOfWeek(laterDate_, options);
	const earlierStartOfWeek = startOfWeek(earlierDate_, options);
	const laterTimestamp = +laterStartOfWeek - getTimezoneOffsetInMilliseconds(laterStartOfWeek);
	const earlierTimestamp =
		+earlierStartOfWeek - getTimezoneOffsetInMilliseconds(earlierStartOfWeek);
	return Math.round((laterTimestamp - earlierTimestamp) / millisecondsInWeek);
});
/** @line 42 */
(function yt(r, t, e) {
	let [o, n] = x(e?.in, r, t),
		a = N(o, e),
		s = N(n, e),
		f = +a - P(a),
		u = +s - P(s);
	return Math.round((f - u) / U);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/differenceInDays.js
 * @license MIT
 */
/** @line 61 */
(function differenceInDays(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	const sign = compareLocalAsc(laterDate_, earlierDate_);
	const difference = Math.abs(differenceInCalendarDays(laterDate_, earlierDate_));
	laterDate_.setDate(laterDate_.getDate() - sign * difference);
	const isLastDayNotFull = Number(compareLocalAsc(laterDate_, earlierDate_) === -sign);
	const result = sign * (difference - isLastDayNotFull);
	return result === 0 ? 0 : result;
});
/** @line 61 */
(function _t(r, t, e) {
	let [o, n] = x(e?.in, r, t),
		a = Br(o, n),
		s = Math.abs(H(o, n));
	o.setDate(o.getDate() - a * s);
	let f = +(Br(o, n) === -a),
		u = a * (s - f);
	return u === 0 ? 0 : u;
});
/** @line 61 */
(function tt(t, e, n) {
	let [r, a] = x(n?.in, t, e),
		i = te(r, a),
		o = Math.abs(T(r, a));
	r.setDate(r.getDate() - i * o);
	let u = Number(te(r, a) === -i),
		s = i * (o - u);
	return 0 === s ? 0 : s;
});
/** @line 90 */
(function compareLocalAsc(laterDate, earlierDate) {
	const diff =
		laterDate.getFullYear() - earlierDate.getFullYear() ||
		laterDate.getMonth() - earlierDate.getMonth() ||
		laterDate.getDate() - earlierDate.getDate() ||
		laterDate.getHours() - earlierDate.getHours() ||
		laterDate.getMinutes() - earlierDate.getMinutes() ||
		laterDate.getSeconds() - earlierDate.getSeconds() ||
		laterDate.getMilliseconds() - earlierDate.getMilliseconds();
	if (diff < 0) return -1;
	if (diff > 0) return 1;
	return diff;
});
/** @line 90 */
(function Br(r, t) {
	let e =
		r.getFullYear() - t.getFullYear() ||
		r.getMonth() - t.getMonth() ||
		r.getDate() - t.getDate() ||
		r.getHours() - t.getHours() ||
		r.getMinutes() - t.getMinutes() ||
		r.getSeconds() - t.getSeconds() ||
		r.getMilliseconds() - t.getMilliseconds();
	return e < 0 ? -1 : e > 0 ? 1 : e;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/differenceInHours.js
 * @license MIT
 */
/** @line 31 */
(function differenceInHours(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	const diff = (+laterDate_ - +earlierDate_) / millisecondsInHour;
	return getRoundingMethod(options?.roundingMethod)(diff);
});
/** @line 31 */
(function wt(r, t, e) {
	let [o, n] = x(e?.in, r, t),
		a = (+o - +n) / R;
	return C(e?.roundingMethod)(a);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/differenceInISOWeekYears.js
 * @license MIT
 */
/** @line 34 */
(function differenceInISOWeekYears(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	const sign = compareAsc(laterDate_, earlierDate_);
	const diff = Math.abs(differenceInCalendarISOWeekYears(laterDate_, earlierDate_, options));
	const adjustedDate = subISOWeekYears(laterDate_, sign * diff, options);
	const isLastISOWeekYearNotFull = Number(compareAsc(adjustedDate, earlierDate_) === -sign);
	const result = sign * (diff - isLastISOWeekYearNotFull);
	return result === 0 ? 0 : result;
});
/** @line 34 */
(function go(r, t, e) {
	let [o, n] = x(e?.in, r, t),
		a = q(o, n),
		s = Math.abs(ar(o, n, e)),
		f = ir(o, a * s, e),
		u = +(q(f, n) === -a),
		c = a * (s - u);
	return c === 0 ? 0 : c;
});
/** @line 34 */
(function ti(t, e, n) {
	let [r, a] = x(n?.in, t, e),
		i = Q(r, a),
		o = Math.abs(z(r, a, n)),
		u = Number(Q(ta(r, i * o, n), a) === -i),
		s = i * (o - u);
	return 0 === s ? 0 : s;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/differenceInMonths.js
 * @license MIT
 */
/** @line 26 */
(function differenceInMonths(laterDate, earlierDate, options) {
	const [laterDate_, workingLaterDate, earlierDate_] = normalizeDates(
		options?.in,
		laterDate,
		laterDate,
		earlierDate,
	);
	const sign = compareAsc(workingLaterDate, earlierDate_);
	const difference = Math.abs(differenceInCalendarMonths(workingLaterDate, earlierDate_));
	if (difference < 1) return 0;
	if (workingLaterDate.getMonth() === 1 && workingLaterDate.getDate() > 27)
		workingLaterDate.setDate(30);
	workingLaterDate.setMonth(workingLaterDate.getMonth() - sign * difference);
	let isLastMonthNotFull = compareAsc(workingLaterDate, earlierDate_) === -sign;
	if (
		isLastDayOfMonth(laterDate_) &&
		difference === 1 &&
		compareAsc(laterDate_, earlierDate_) === 1
	) {
		isLastMonthNotFull = false;
	}
	const result = sign * (difference - +isLastMonthNotFull);
	return result === 0 ? 0 : result;
});
/** @line 26 */
(function ft(r, t, e) {
	let [o, n, a] = x(e?.in, r, r, t),
		s = q(n, a),
		f = Math.abs(Dt(n, a));
	if (f < 1) return 0;
	(n.getMonth() === 1 && n.getDate() > 27 && n.setDate(30), n.setMonth(n.getMonth() - s * f));
	let u = q(n, a) === -s;
	sr(o) && f === 1 && q(o, a) === 1 && (u = !1);
	let c = s * (f - +u);
	return c === 0 ? 0 : c;
});
/** @line 26 */
(function td(t, e, n) {
	let [r, a, i] = x(n?.in, t, t, e),
		o = Q(a, i),
		u = Math.abs(Z(a, i));
	if (u < 1) return 0;
	(1 === a.getMonth() && a.getDate() > 27 && a.setDate(30), a.setMonth(a.getMonth() - o * u));
	let s = Q(a, i) === -o;
	tc(r) && 1 === u && 1 === Q(r, i) && (s = !1);
	let l = o * (u - s);
	return 0 === l ? 0 : l;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/differenceInYears.js
 * @license MIT
 */
/** @line 28 */
(function differenceInYears(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	const sign = compareAsc(laterDate_, earlierDate_);
	const diff = Math.abs(differenceInCalendarYears(laterDate_, earlierDate_));
	laterDate_.setFullYear(1584);
	earlierDate_.setFullYear(1584);
	const partial = compareAsc(laterDate_, earlierDate_) === -sign;
	const result = sign * (diff - +partial);
	return result === 0 ? 0 : result;
});
/** @line 28 */
(function fr(r, t, e) {
	let [o, n] = x(e?.in, r, t),
		a = q(o, n),
		s = Math.abs(st(o, n));
	(o.setFullYear(1584), n.setFullYear(1584));
	let f = q(o, n) === -a,
		u = a * (s - +f);
	return u === 0 ? 0 : u;
});
/** @line 28 */
(function tg(t, e, n) {
	let [r, a] = x(n?.in, t, e),
		i = Q(r, a),
		o = Math.abs(_(r, a));
	(r.setFullYear(1584), a.setFullYear(1584));
	let u = Q(r, a) === -i,
		s = i * (o - u);
	return 0 === s ? 0 : s;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/eachDayOfInterval.js
 * @license MIT
 */
/** @line 45 */
(function eachDayOfInterval(interval2, options) {
	const { start, end } = normalizeInterval(options?.in, interval2);
	let reversed = +start > +end;
	const endTime = reversed ? +start : +end;
	const date = reversed ? end : start;
	date.setHours(0, 0, 0, 0);
	let step = options?.step ?? 1;
	if (!step) return [];
	if (step < 0) {
		step = -step;
		reversed = !reversed;
	}
	const dates = [];
	while (+date <= endTime) {
		dates.push(constructFrom(start, date));
		date.setDate(date.getDate() + step);
		date.setHours(0, 0, 0, 0);
	}
	return reversed ? dates.reverse() : dates;
});
/** @line 45 */
(function ur(r, t) {
	let { start: e, end: o } = v(t?.in, r),
		n = +e > +o,
		a = n ? +e : +o,
		s = n ? o : e;
	s.setHours(0, 0, 0, 0);
	let f = t?.step ?? 1;
	if (!f) return [];
	f < 0 && ((f = -f), (n = !n));
	let u = [];
	for (; +s <= a;) (u.push(m(e, s)), s.setDate(s.getDate() + f), s.setHours(0, 0, 0, 0));
	return n ? u.reverse() : u;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/eachHourOfInterval.js
 * @license MIT
 */
/** @line 42 */
(function eachHourOfInterval(interval2, options) {
	const { start, end } = normalizeInterval(options?.in, interval2);
	let reversed = +start > +end;
	const endTime = reversed ? +start : +end;
	const date = reversed ? end : start;
	date.setMinutes(0, 0, 0);
	let step = options?.step ?? 1;
	if (!step) return [];
	if (step < 0) {
		step = -step;
		reversed = !reversed;
	}
	const dates = [];
	while (+date <= endTime) {
		dates.push(constructFrom(start, date));
		date.setHours(date.getHours() + step);
	}
	return reversed ? dates.reverse() : dates;
});
/** @line 42 */
(function wo(r, t) {
	let { start: e, end: o } = v(t?.in, r),
		n = +e > +o,
		a = n ? +e : +o,
		s = n ? o : e;
	s.setMinutes(0, 0, 0);
	let f = t?.step ?? 1;
	if (!f) return [];
	f < 0 && ((f = -f), (n = !n));
	let u = [];
	for (; +s <= a;) (u.push(m(e, s)), s.setHours(s.getHours() + f));
	return n ? u.reverse() : u;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/eachMinuteOfInterval.js
 * @license MIT
 */
/** @line 45 */
(function eachMinuteOfInterval(interval2, options) {
	const { start, end } = normalizeInterval(options?.in, interval2);
	start.setSeconds(0, 0);
	let reversed = +start > +end;
	const endTime = reversed ? +start : +end;
	let date = reversed ? end : start;
	let step = options?.step ?? 1;
	if (!step) return [];
	if (step < 0) {
		step = -step;
		reversed = !reversed;
	}
	const dates = [];
	while (+date <= endTime) {
		dates.push(constructFrom(start, date));
		date = addMinutes(date, step);
	}
	return reversed ? dates.reverse() : dates;
});
/** @line 45 */
(function Mo(r, t) {
	let { start: e, end: o } = v(t?.in, r);
	e.setSeconds(0, 0);
	let n = +e > +o,
		a = n ? +e : +o,
		s = n ? o : e,
		f = t?.step ?? 1;
	if (!f) return [];
	f < 0 && ((f = -f), (n = !n));
	let u = [];
	for (; +s <= a;) (u.push(m(e, s)), (s = Wt(s, f)));
	return n ? u.reverse() : u;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/eachMonthOfInterval.js
 * @license MIT
 */
/** @line 44 */
(function eachMonthOfInterval(interval2, options) {
	const { start, end } = normalizeInterval(options?.in, interval2);
	let reversed = +start > +end;
	const endTime = reversed ? +start : +end;
	const date = reversed ? end : start;
	date.setHours(0, 0, 0, 0);
	date.setDate(1);
	let step = options?.step ?? 1;
	if (!step) return [];
	if (step < 0) {
		step = -step;
		reversed = !reversed;
	}
	const dates = [];
	while (+date <= endTime) {
		dates.push(constructFrom(start, date));
		date.setMonth(date.getMonth() + step);
	}
	return reversed ? dates.reverse() : dates;
});
/** @line 44 */
(function Oo(r, t) {
	let { start: e, end: o } = v(t?.in, r),
		n = +e > +o,
		a = n ? +e : +o,
		s = n ? o : e;
	(s.setHours(0, 0, 0, 0), s.setDate(1));
	let f = t?.step ?? 1;
	if (!f) return [];
	f < 0 && ((f = -f), (n = !n));
	let u = [];
	for (; +s <= a;) (u.push(m(e, s)), s.setMonth(s.getMonth() + f));
	return n ? u.reverse() : u;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/eachQuarterOfInterval.js
 * @license MIT
 */
/** @line 45 */
(function eachQuarterOfInterval(interval2, options) {
	const { start, end } = normalizeInterval(options?.in, interval2);
	let reversed = +start > +end;
	const endTime = reversed ? +startOfQuarter(start) : +startOfQuarter(end);
	let date = reversed ? startOfQuarter(end) : startOfQuarter(start);
	let step = options?.step ?? 1;
	if (!step) return [];
	if (step < 0) {
		step = -step;
		reversed = !reversed;
	}
	const dates = [];
	while (+date <= endTime) {
		dates.push(constructFrom(start, date));
		date = addQuarters(date, step);
	}
	return reversed ? dates.reverse() : dates;
});
/** @line 45 */
(function bo(r, t) {
	let { start: e, end: o } = v(t?.in, r),
		n = +e > +o,
		a = n ? +et(e) : +et(o),
		s = n ? et(o) : et(e),
		f = t?.step ?? 1;
	if (!f) return [];
	f < 0 && ((f = -f), (n = !n));
	let u = [];
	for (; +s <= a;) (u.push(m(e, s)), (s = Pt(s, f)));
	return n ? u.reverse() : u;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/eachWeekOfInterval.js
 * @license MIT
 */
/** @line 46 */
(function eachWeekOfInterval(interval2, options) {
	const { start, end } = normalizeInterval(options?.in, interval2);
	let reversed = +start > +end;
	const startDateWeek = reversed ? startOfWeek(end, options) : startOfWeek(start, options);
	const endDateWeek = reversed ? startOfWeek(start, options) : startOfWeek(end, options);
	startDateWeek.setHours(15);
	endDateWeek.setHours(15);
	const endTime = +endDateWeek.getTime();
	let currentDate = startDateWeek;
	let step = options?.step ?? 1;
	if (!step) return [];
	if (step < 0) {
		step = -step;
		reversed = !reversed;
	}
	const dates = [];
	while (+currentDate <= endTime) {
		currentDate.setHours(0);
		dates.push(constructFrom(start, currentDate));
		currentDate = addWeeks(currentDate, step);
		currentDate.setHours(15);
	}
	return reversed ? dates.reverse() : dates;
});
/** @line 46 */
(function ko(r, t) {
	let { start: e, end: o } = v(t?.in, r),
		n = +e > +o,
		a = n ? N(o, t) : N(e, t),
		s = n ? N(e, t) : N(o, t);
	(a.setHours(15), s.setHours(15));
	let f = +s.getTime(),
		u = a,
		c = t?.step ?? 1;
	if (!c) return [];
	c < 0 && ((c = -c), (n = !n));
	let p = [];
	for (; +u <= f;) (u.setHours(0), p.push(m(e, u)), (u = it(u, c)), u.setHours(15));
	return n ? p.reverse() : p;
});
/** @line 46 */
(function tv(t, e) {
	let { start: n, end: r } = tw(e?.in, t),
		a = +n > +r,
		i = a ? M(r, e) : M(n, e),
		u = a ? M(n, e) : M(r, e);
	(i.setHours(15), u.setHours(15));
	let s = +u.getTime(),
		l = i,
		c = e?.step ?? 1;
	if (!c) return [];
	c < 0 && ((c = -c), (a = !a));
	let d = [];
	for (; +l <= s;) (l.setHours(0), d.push(o(n, l)), (l = W(l, c)).setHours(15));
	return a ? d.reverse() : d;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/eachWeekendOfInterval.js
 * @license MIT
 */
/** @line 43 */
(function eachWeekendOfInterval(interval2, options) {
	const { start, end } = normalizeInterval(options?.in, interval2);
	const dateInterval = eachDayOfInterval({ start, end }, options);
	const weekends = [];
	let index = 0;
	while (index < dateInterval.length) {
		const date = dateInterval[index++];
		if (isWeekend(date)) weekends.push(constructFrom(start, date));
	}
	return weekends;
});
/** @line 43 */
(function Et(r, t) {
	let { start: e, end: o } = v(t?.in, r),
		n = ur({ start: e, end: o }, t),
		a = [],
		s = 0;
	for (; s < n.length;) {
		let f = n[s++];
		Z(f) && a.push(m(e, f));
	}
	return a;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/eachYearOfInterval.js
 * @license MIT
 */
/** @line 44 */
(function eachYearOfInterval(interval2, options) {
	const { start, end } = normalizeInterval(options?.in, interval2);
	let reversed = +start > +end;
	const endTime = reversed ? +start : +end;
	const date = reversed ? end : start;
	date.setHours(0, 0, 0, 0);
	date.setMonth(0, 1);
	let step = options?.step ?? 1;
	if (!step) return [];
	if (step < 0) {
		step = -step;
		reversed = !reversed;
	}
	const dates = [];
	while (+date <= endTime) {
		dates.push(constructFrom(start, date));
		date.setFullYear(date.getFullYear() + step);
	}
	return reversed ? dates.reverse() : dates;
});
/** @line 44 */
(function Yo(r, t) {
	let { start: e, end: o } = v(t?.in, r),
		n = +e > +o,
		a = n ? +e : +o,
		s = n ? o : e;
	(s.setHours(0, 0, 0, 0), s.setMonth(0, 1));
	let f = t?.step ?? 1;
	if (!f) return [];
	f < 0 && ((f = -f), (n = !n));
	let u = [];
	for (; +s <= a;) (u.push(m(e, s)), s.setFullYear(s.getFullYear() + f));
	return n ? u.reverse() : u;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/endOfDecade.js
 * @license MIT
 */
/** @line 28 */
(function endOfDecade(date, options) {
	const _date = toDate(date, options?.in);
	const year = _date.getFullYear();
	const decade = 9 + Math.floor(year / 10) * 10;
	_date.setFullYear(decade, 11, 31);
	_date.setHours(23, 59, 59, 999);
	return _date;
});
/** @line 28 */
(function No(r, t) {
	let e = i(r, t?.in),
		o = e.getFullYear(),
		n = 9 + Math.floor(o / 10) * 10;
	return (e.setFullYear(n, 11, 31), e.setHours(23, 59, 59, 999), e);
});
/** @line 28 */
(function tW(t, e) {
	let n = u(t, e?.in),
		r = 9 + 10 * Math.floor(n.getFullYear() / 10);
	return (n.setFullYear(r, 11, 31), n.setHours(23, 59, 59, 999), n);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/endOfISOWeekYear.js
 * @license MIT
 */
/** @line 34 */
(function endOfISOWeekYear(date, options) {
	const year = getISOWeekYear(date, options);
	const fourthOfJanuaryOfNextYear = constructFrom(options?.in || date, 0);
	fourthOfJanuaryOfNextYear.setFullYear(year + 1, 0, 4);
	fourthOfJanuaryOfNextYear.setHours(0, 0, 0, 0);
	const _date = startOfISOWeek(fourthOfJanuaryOfNextYear, options);
	_date.setMilliseconds(_date.getMilliseconds() - 1);
	return _date;
});
/** @line 34 */
(function Fo(r, t) {
	let e = Q(r, t),
		o = m(t?.in || r, 0);
	(o.setFullYear(e + 1, 0, 4), o.setHours(0, 0, 0, 0));
	let n = F(o, t);
	return (n.setMilliseconds(n.getMilliseconds() - 1), n);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/endOfMonth.js
 * @license MIT
 */
/** @line 29 */
(function endOfMonth(date, options) {
	const _date = toDate(date, options?.in);
	const month = _date.getMonth();
	_date.setFullYear(_date.getFullYear(), month + 1, 0);
	_date.setHours(23, 59, 59, 999);
	return _date;
});
/** @line 29 */
(function St(r, t) {
	let e = i(r, t?.in),
		o = e.getMonth();
	return (e.setFullYear(e.getFullYear(), o + 1, 0), e.setHours(23, 59, 59, 999), e);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/endOfQuarter.js
 * @license MIT
 */
/** @line 29 */
(function endOfQuarter(date, options) {
	const _date = toDate(date, options?.in);
	const currentMonth = _date.getMonth();
	const month = currentMonth - (currentMonth % 3) + 3;
	_date.setMonth(month, 0);
	_date.setHours(23, 59, 59, 999);
	return _date;
});
/** @line 29 */
(function vo(r, t) {
	let e = i(r, t?.in),
		o = e.getMonth(),
		n = o - (o % 3) + 3;
	return (e.setMonth(n, 0), e.setHours(23, 59, 59, 999), e);
});
/** @line 29 */
(function tE(t, e) {
	let n = u(t, e?.in),
		r = n.getMonth();
	return (n.setMonth(r - (r % 3) + 3, 0), n.setHours(23, 59, 59, 999), n);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/endOfTomorrow.js
 * @license MIT
 */
/** @line 27 */
(function endOfTomorrow(options) {
	const now = constructNow(options?.in);
	const year = now.getFullYear();
	const month = now.getMonth();
	const day = now.getDate();
	const date = constructNow(options?.in);
	date.setFullYear(year, month, day + 1);
	date.setHours(23, 59, 59, 999);
	return options?.in ? options.in(date) : date;
});
/** @line 27 */
(function Eo(r) {
	let t = w(r?.in),
		e = t.getFullYear(),
		o = t.getMonth(),
		n = t.getDate(),
		a = w(r?.in);
	return (a.setFullYear(e, o, n + 1), a.setHours(23, 59, 59, 999), r?.in ? r.in(a) : a);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/endOfWeek.js
 * @license MIT
 */
/** @line 35 */
(function endOfWeek(date, options) {
	const defaultOptions2 = getDefaultOptions();
	const weekStartsOn =
		options?.weekStartsOn ??
		options?.locale?.options?.weekStartsOn ??
		defaultOptions2.weekStartsOn ??
		defaultOptions2.locale?.options?.weekStartsOn ??
		0;
	const _date = toDate(date, options?.in);
	const day = _date.getDay();
	const diff = (day < weekStartsOn ? -7 : 0) + 6 - (day - weekStartsOn);
	_date.setDate(_date.getDate() + diff);
	_date.setHours(23, 59, 59, 999);
	return _date;
});
/** @line 35 */
(function cr(r, t) {
	let e = k(),
		o =
			t?.weekStartsOn ??
			t?.locale?.options?.weekStartsOn ??
			e.weekStartsOn ??
			e.locale?.options?.weekStartsOn ??
			0,
		n = i(r, t?.in),
		a = n.getDay(),
		s = (a < o ? -7 : 0) + 6 - (a - o);
	return (n.setDate(n.getDate() + s), n.setHours(23, 59, 59, 999), n);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/endOfYear.js
 * @license MIT
 */
/** @line 29 */
(function endOfYear(date, options) {
	const _date = toDate(date, options?.in);
	const year = _date.getFullYear();
	_date.setFullYear(year + 1, 0, 0);
	_date.setHours(23, 59, 59, 999);
	return _date;
});
/** @line 29 */
(function mr(r, t) {
	let e = i(r, t?.in),
		o = e.getFullYear();
	return (e.setFullYear(o + 1, 0, 0), e.setHours(23, 59, 59, 999), e);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/endOfYesterday.js
 * @license MIT
 */
/** @line 27 */
(function endOfYesterday(options) {
	const now = constructNow(options?.in);
	const date = constructFrom(options?.in, 0);
	date.setFullYear(now.getFullYear(), now.getMonth(), now.getDate() - 1);
	date.setHours(23, 59, 59, 999);
	return date;
});
/** @line 27 */
(function Co(r) {
	let t = w(r?.in),
		e = m(r?.in, 0);
	return (
		e.setFullYear(t.getFullYear(), t.getMonth(), t.getDate() - 1), e.setHours(23, 59, 59, 999), e
	);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/format.js
 * @license MIT
 */
/** @line 329 */
(function format(date, formatStr, options) {
	const defaultOptions2 = getDefaultOptions();
	const locale = options?.locale ?? defaultOptions2.locale ?? enUS;
	const firstWeekContainsDate =
		options?.firstWeekContainsDate ??
		options?.locale?.options?.firstWeekContainsDate ??
		defaultOptions2.firstWeekContainsDate ??
		defaultOptions2.locale?.options?.firstWeekContainsDate ??
		1;
	const weekStartsOn =
		options?.weekStartsOn ??
		options?.locale?.options?.weekStartsOn ??
		defaultOptions2.weekStartsOn ??
		defaultOptions2.locale?.options?.weekStartsOn ??
		0;
	const originalDate = toDate(date, options?.in);
	if (!isValid(originalDate)) {
		throw new RangeError("Invalid time value");
	}
	let parts = formatStr
		.match(longFormattingTokensRegExp)
		.map((substring) => {
			const firstCharacter = substring[0];
			if (firstCharacter === "p" || firstCharacter === "P") {
				const longFormatter = longFormatters[firstCharacter];
				return longFormatter(substring, locale.formatLong);
			}
			return substring;
		})
		.join("")
		.match(formattingTokensRegExp)
		.map((substring) => {
			if (substring === "''") {
				return { isToken: false, value: "'" };
			}
			const firstCharacter = substring[0];
			if (firstCharacter === "'") {
				return { isToken: false, value: cleanEscapedString(substring) };
			}
			if (formatters[firstCharacter]) {
				return { isToken: true, value: substring };
			}
			if (firstCharacter.match(unescapedLatinCharacterRegExp)) {
				throw new RangeError(
					"Format string contains an unescaped latin alphabet character `" + firstCharacter + "`",
				);
			}
			return { isToken: false, value: substring };
		});
	if (locale.localize.preprocessor) {
		parts = locale.localize.preprocessor(originalDate, parts);
	}
	const formatterOptions = {
		firstWeekContainsDate,
		weekStartsOn,
		locale,
	};
	return parts
		.map((part) => {
			if (!part.isToken) return part.value;
			const token = part.value;
			if (
				(!options?.useAdditionalWeekYearTokens && isProtectedWeekYearToken(token)) ||
				(!options?.useAdditionalDayOfYearTokens && isProtectedDayOfYearToken(token))
			) {
				warnOrThrowProtectedError(token, formatStr, String(date));
			}
			const formatter = formatters[token[0]];
			return formatter(originalDate, token, locale.localize, formatterOptions);
		})
		.join("");
});
/** @line 329 */
(function dr(r, t, e) {
	let o = k(),
		n = e?.locale ?? o.locale ?? $,
		a =
			e?.firstWeekContainsDate ??
			e?.locale?.options?.firstWeekContainsDate ??
			o.firstWeekContainsDate ??
			o.locale?.options?.firstWeekContainsDate ??
			1,
		s =
			e?.weekStartsOn ??
			e?.locale?.options?.weekStartsOn ??
			o.weekStartsOn ??
			o.locale?.options?.weekStartsOn ??
			0,
		f = i(r, e?.in);
	if (!E(f)) throw new RangeError("Invalid time value");
	let u = t
		.match(gn)
		.map((p) => {
			let h = p[0];
			if (h === "p" || h === "P") {
				let D = It[h];
				return D(p, n.formatLong);
			}
			return p;
		})
		.join("")
		.match(hn)
		.map((p) => {
			if (p === "''") return { isToken: !1, value: "'" };
			let h = p[0];
			if (h === "'") return { isToken: !1, value: Mn(p) };
			if (Jt[h]) return { isToken: !0, value: p };
			if (h.match(wn))
				throw new RangeError(
					"Format string contains an unescaped latin alphabet character `" + h + "`",
				);
			return { isToken: !1, value: p };
		});
	n.localize.preprocessor && (u = n.localize.preprocessor(f, u));
	let c = { firstWeekContainsDate: a, weekStartsOn: s, locale: n };
	return u
		.map((p) => {
			if (!p.isToken) return p.value;
			let h = p.value;
			((!e?.useAdditionalWeekYearTokens && te(h)) || (!e?.useAdditionalDayOfYearTokens && Kt(h))) &&
				zt(h, t, String(r));
			let D = Jt[h[0]];
			return D(f, h, n.localize, c);
		})
		.join("");
});
/** @line 355 */
(substring) => {
	const firstCharacter = substring[0];
	if (firstCharacter === "p" || firstCharacter === "P") {
		const longFormatter = longFormatters[firstCharacter];
		return longFormatter(substring, locale.formatLong);
	}
	return substring;
};
/** @line 355 */
(t) => {
	let e = t[0];
	return "p" === e || "P" === e ? (0, t7[e])(t, a.formatLong) : t;
};
/** @line 365 */
(substring) => {
	if (substring === "''") {
		return { isToken: false, value: "'" };
	}
	const firstCharacter = substring[0];
	if (firstCharacter === "'") {
		return { isToken: false, value: cleanEscapedString(substring) };
	}
	if (formatters[firstCharacter]) {
		return { isToken: true, value: substring };
	}
	if (firstCharacter.match(unescapedLatinCharacterRegExp)) {
		throw new RangeError(
			"Format string contains an unescaped latin alphabet character `" + firstCharacter + "`",
		);
	}
	return { isToken: false, value: substring };
};
/** @line 365 */
(p) => {
	if (p === "''") return { isToken: !1, value: "'" };
	let h = p[0];
	if (h === "'") return { isToken: !1, value: Mn(p) };
	if (Jt[h]) return { isToken: !0, value: p };
	if (h.match(wn))
		throw new RangeError(
			"Format string contains an unescaped latin alphabet character `" + h + "`",
		);
	return { isToken: !1, value: p };
};
/** @line 365 */
(t) => {
	if ("''" === t) return { isToken: !1, value: "'" };
	let e = t[0];
	if ("'" === e) {
		var n;
		let e;
		return { isToken: !1, value: (e = (n = t).match(ei)) ? e[1].replace(eo, "'") : n };
	}
	if (t2[e]) return { isToken: !0, value: t };
	if (e.match(eu))
		throw RangeError("Format string contains an unescaped latin alphabet character `" + e + "`");
	return { isToken: !1, value: t };
};
/** @line 403 */
(part) => {
	if (!part.isToken) return part.value;
	const token = part.value;
	if (
		(!options?.useAdditionalWeekYearTokens && isProtectedWeekYearToken(token)) ||
		(!options?.useAdditionalDayOfYearTokens && isProtectedDayOfYearToken(token))
	) {
		warnOrThrowProtectedError(token, formatStr, String(date));
	}
	const formatter = formatters[token[0]];
	return formatter(originalDate, token, locale.localize, formatterOptions);
};
/** @line 403 */
(p) => {
	if (!p.isToken) return p.value;
	let h = p.value;
	((!e?.useAdditionalWeekYearTokens && te(h)) || (!e?.useAdditionalDayOfYearTokens && Kt(h))) &&
		zt(h, t, String(r));
	let D = Jt[h[0]];
	return D(f, h, n.localize, c);
};
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/formatDistance.js
 * @license MIT
 */
/** @line 92 */
(function formatDistance2(laterDate, earlierDate, options) {
	const defaultOptions2 = getDefaultOptions();
	const locale = options?.locale ?? defaultOptions2.locale ?? enUS;
	const minutesInAlmostTwoDays = 2520;
	const comparison = compareAsc(laterDate, earlierDate);
	if (isNaN(comparison)) throw new RangeError("Invalid time value");
	const localizeOptions = Object.assign({}, options, {
		addSuffix: options?.addSuffix,
		comparison,
	});
	const [laterDate_, earlierDate_] = normalizeDates(
		options?.in,
		...(comparison > 0 ? [earlierDate, laterDate] : [laterDate, earlierDate]),
	);
	const seconds = differenceInSeconds(earlierDate_, laterDate_);
	const offsetInSeconds =
		(getTimezoneOffsetInMilliseconds(earlierDate_) - getTimezoneOffsetInMilliseconds(laterDate_)) /
		1e3;
	const minutes = Math.round((seconds - offsetInSeconds) / 60);
	let months2;
	if (minutes < 2) {
		if (options?.includeSeconds) {
			if (seconds < 5) {
				return locale.formatDistance("lessThanXSeconds", 5, localizeOptions);
			} else if (seconds < 10) {
				return locale.formatDistance("lessThanXSeconds", 10, localizeOptions);
			} else if (seconds < 20) {
				return locale.formatDistance("lessThanXSeconds", 20, localizeOptions);
			} else if (seconds < 40) {
				return locale.formatDistance("halfAMinute", 0, localizeOptions);
			} else if (seconds < 60) {
				return locale.formatDistance("lessThanXMinutes", 1, localizeOptions);
			} else {
				return locale.formatDistance("xMinutes", 1, localizeOptions);
			}
		} else {
			if (minutes === 0) {
				return locale.formatDistance("lessThanXMinutes", 1, localizeOptions);
			} else {
				return locale.formatDistance("xMinutes", minutes, localizeOptions);
			}
		}
	} else if (minutes < 45) {
		return locale.formatDistance("xMinutes", minutes, localizeOptions);
	} else if (minutes < 90) {
		return locale.formatDistance("aboutXHours", 1, localizeOptions);
	} else if (minutes < minutesInDay) {
		const hours = Math.round(minutes / 60);
		return locale.formatDistance("aboutXHours", hours, localizeOptions);
	} else if (minutes < minutesInAlmostTwoDays) {
		return locale.formatDistance("xDays", 1, localizeOptions);
	} else if (minutes < minutesInMonth) {
		const days2 = Math.round(minutes / minutesInDay);
		return locale.formatDistance("xDays", days2, localizeOptions);
	} else if (minutes < minutesInMonth * 2) {
		months2 = Math.round(minutes / minutesInMonth);
		return locale.formatDistance("aboutXMonths", months2, localizeOptions);
	}
	months2 = differenceInMonths(earlierDate_, laterDate_);
	if (months2 < 12) {
		const nearestMonth = Math.round(minutes / minutesInMonth);
		return locale.formatDistance("xMonths", nearestMonth, localizeOptions);
	} else {
		const monthsSinceStartOfYear = months2 % 12;
		const years = Math.trunc(months2 / 12);
		if (monthsSinceStartOfYear < 3) {
			return locale.formatDistance("aboutXYears", years, localizeOptions);
		} else if (monthsSinceStartOfYear < 9) {
			return locale.formatDistance("overXYears", years, localizeOptions);
		} else {
			return locale.formatDistance("almostXYears", years + 1, localizeOptions);
		}
	}
});
/** @line 92 */
(function lr(r, t, e) {
	let o = k(),
		n = e?.locale ?? o.locale ?? $,
		a = 2520,
		s = q(r, t);
	if (isNaN(s)) throw new RangeError("Invalid time value");
	let f = Object.assign({}, e, { addSuffix: e?.addSuffix, comparison: s }),
		[u, c] = x(e?.in, ...(s > 0 ? [t, r] : [r, t])),
		p = tt(c, u),
		h = (P(c) - P(u)) / 1e3,
		D = Math.round((p - h) / 60),
		Y;
	if (D < 2)
		return e?.includeSeconds
			? p < 5
				? n.formatDistance("lessThanXSeconds", 5, f)
				: p < 10
					? n.formatDistance("lessThanXSeconds", 10, f)
					: p < 20
						? n.formatDistance("lessThanXSeconds", 20, f)
						: p < 40
							? n.formatDistance("halfAMinute", 0, f)
							: p < 60
								? n.formatDistance("lessThanXMinutes", 1, f)
								: n.formatDistance("xMinutes", 1, f)
			: D === 0
				? n.formatDistance("lessThanXMinutes", 1, f)
				: n.formatDistance("xMinutes", D, f);
	if (D < 45) return n.formatDistance("xMinutes", D, f);
	if (D < 90) return n.formatDistance("aboutXHours", 1, f);
	if (D < ht) {
		let b = Math.round(D / 60);
		return n.formatDistance("aboutXHours", b, f);
	} else {
		if (D < a) return n.formatDistance("xDays", 1, f);
		if (D < rt) {
			let b = Math.round(D / ht);
			return n.formatDistance("xDays", b, f);
		} else if (D < rt * 2)
			return ((Y = Math.round(D / rt)), n.formatDistance("aboutXMonths", Y, f));
	}
	if (((Y = ft(c, u)), Y < 12)) {
		let b = Math.round(D / rt);
		return n.formatDistance("xMonths", b, f);
	} else {
		let b = Y % 12,
			T = Math.trunc(Y / 12);
		return b < 3
			? n.formatDistance("aboutXYears", T, f)
			: b < 9
				? n.formatDistance("overXYears", T, f)
				: n.formatDistance("almostXYears", T + 1, f);
	}
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/formatDistanceStrict.js
 * @license MIT
 */
/** @line 100 */
(function formatDistanceStrict(laterDate, earlierDate, options) {
	const defaultOptions2 = getDefaultOptions();
	const locale = options?.locale ?? defaultOptions2.locale ?? enUS;
	const comparison = compareAsc(laterDate, earlierDate);
	if (isNaN(comparison)) {
		throw new RangeError("Invalid time value");
	}
	const localizeOptions = Object.assign({}, options, {
		addSuffix: options?.addSuffix,
		comparison,
	});
	const [laterDate_, earlierDate_] = normalizeDates(
		options?.in,
		...(comparison > 0 ? [earlierDate, laterDate] : [laterDate, earlierDate]),
	);
	const roundingMethod = getRoundingMethod(options?.roundingMethod ?? "round");
	const milliseconds2 = earlierDate_.getTime() - laterDate_.getTime();
	const minutes = milliseconds2 / millisecondsInMinute;
	const timezoneOffset =
		getTimezoneOffsetInMilliseconds(earlierDate_) - getTimezoneOffsetInMilliseconds(laterDate_);
	const dstNormalizedMinutes = (milliseconds2 - timezoneOffset) / millisecondsInMinute;
	const defaultUnit = options?.unit;
	let unit;
	if (!defaultUnit) {
		if (minutes < 1) {
			unit = "second";
		} else if (minutes < 60) {
			unit = "minute";
		} else if (minutes < minutesInDay) {
			unit = "hour";
		} else if (dstNormalizedMinutes < minutesInMonth) {
			unit = "day";
		} else if (dstNormalizedMinutes < minutesInYear) {
			unit = "month";
		} else {
			unit = "year";
		}
	} else {
		unit = defaultUnit;
	}
	if (unit === "second") {
		const seconds = roundingMethod(milliseconds2 / 1e3);
		return locale.formatDistance("xSeconds", seconds, localizeOptions);
	} else if (unit === "minute") {
		const roundedMinutes = roundingMethod(minutes);
		return locale.formatDistance("xMinutes", roundedMinutes, localizeOptions);
	} else if (unit === "hour") {
		const hours = roundingMethod(minutes / 60);
		return locale.formatDistance("xHours", hours, localizeOptions);
	} else if (unit === "day") {
		const days2 = roundingMethod(dstNormalizedMinutes / minutesInDay);
		return locale.formatDistance("xDays", days2, localizeOptions);
	} else if (unit === "month") {
		const months2 = roundingMethod(dstNormalizedMinutes / minutesInMonth);
		return months2 === 12 && defaultUnit !== "month"
			? locale.formatDistance("xYears", 1, localizeOptions)
			: locale.formatDistance("xMonths", months2, localizeOptions);
	} else {
		const years = roundingMethod(dstNormalizedMinutes / minutesInYear);
		return locale.formatDistance("xYears", years, localizeOptions);
	}
});
/** @line 100 */
(function xr(r, t, e) {
	let o = k(),
		n = e?.locale ?? o.locale ?? $,
		a = q(r, t);
	if (isNaN(a)) throw new RangeError("Invalid time value");
	let s = Object.assign({}, e, { addSuffix: e?.addSuffix, comparison: a }),
		[f, u] = x(e?.in, ...(a > 0 ? [t, r] : [r, t])),
		c = C(e?.roundingMethod ?? "round"),
		p = u.getTime() - f.getTime(),
		h = p / S,
		D = P(u) - P(f),
		Y = (p - D) / S,
		b = e?.unit,
		T;
	if (
		(b
			? (T = b)
			: h < 1
				? (T = "second")
				: h < 60
					? (T = "minute")
					: h < ht
						? (T = "hour")
						: Y < rt
							? (T = "day")
							: Y < $e
								? (T = "month")
								: (T = "year"),
		T === "second")
	) {
		let g = c(p / 1e3);
		return n.formatDistance("xSeconds", g, s);
	} else if (T === "minute") {
		let g = c(h);
		return n.formatDistance("xMinutes", g, s);
	} else if (T === "hour") {
		let g = c(h / 60);
		return n.formatDistance("xHours", g, s);
	} else if (T === "day") {
		let g = c(Y / ht);
		return n.formatDistance("xDays", g, s);
	} else if (T === "month") {
		let g = c(Y / rt);
		return g === 12 && b !== "month"
			? n.formatDistance("xYears", 1, s)
			: n.formatDistance("xMonths", g, s);
	} else {
		let g = c(Y / $e);
		return n.formatDistance("xYears", g, s);
	}
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/formatDuration.js
 * @license MIT
 */
/** @line 76 */
(function formatDuration(duration, options) {
	const defaultOptions2 = getDefaultOptions();
	const locale = options?.locale ?? defaultOptions2.locale ?? enUS;
	const format2 = options?.format ?? defaultFormat;
	const zero = options?.zero ?? false;
	const delimiter = options?.delimiter ?? " ";
	if (!locale.formatDistance) {
		return "";
	}
	const result = format2
		.reduce((acc, unit) => {
			const token = `x${unit.replace(/(^.)/, (m) => m.toUpperCase())}`;
			const value = duration[unit];
			if (value !== void 0 && (zero || duration[unit])) {
				return acc.concat(locale.formatDistance(token, value));
			}
			return acc;
		}, [])
		.join(delimiter);
	return result;
});
/** @line 76 */
(function Tn(r, t) {
	let e = k(),
		o = t?.locale ?? e.locale ?? $,
		n = t?.format ?? kn,
		a = t?.zero ?? !1,
		s = t?.delimiter ?? " ";
	return o.formatDistance
		? n
				.reduce((u, c) => {
					let p = `x${c.replace(/(^.)/, (D) => D.toUpperCase())}`,
						h = r[c];
					return h !== void 0 && (a || r[c]) ? u.concat(o.formatDistance(p, h)) : u;
				}, [])
				.join(s)
		: "";
});
/** @line 88 */
(acc, unit) => {
	const token = `x${unit.replace(/(^.)/, (m) => m.toUpperCase())}`;
	const value = duration[unit];
	if (value !== void 0 && (zero || duration[unit])) {
		return acc.concat(locale.formatDistance(token, value));
	}
	return acc;
};
/** @line 88 */
(u, c) => {
	let p = `x${c.replace(/(^.)/, (D) => D.toUpperCase())}`,
		h = r[c];
	return h !== void 0 && (a || r[c]) ? u.concat(o.formatDistance(p, h)) : u;
};
/** @line 88 */
(e, n) => {
	let a = `x${n.replace(/(^.)/, (t) => t.toUpperCase())}`,
		o = t[n];
	return void 0 !== o && (i || t[n]) ? e.concat(r.formatDistance(a, o)) : e;
};
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/formatISO.js
 * @license MIT
 */
/** @line 43 */
(function formatISO(date, options) {
	const date_ = toDate(date, options?.in);
	if (isNaN(+date_)) {
		throw new RangeError("Invalid time value");
	}
	const format2 = options?.format ?? "extended";
	const representation = options?.representation ?? "complete";
	let result = "";
	let tzOffset = "";
	const dateDelimiter = format2 === "extended" ? "-" : "";
	const timeDelimiter = format2 === "extended" ? ":" : "";
	if (representation !== "time") {
		const day = addLeadingZeros(date_.getDate(), 2);
		const month = addLeadingZeros(date_.getMonth() + 1, 2);
		const year = addLeadingZeros(date_.getFullYear(), 4);
		result = `${year}${dateDelimiter}${month}${dateDelimiter}${day}`;
	}
	if (representation !== "date") {
		const offset = date_.getTimezoneOffset();
		if (offset !== 0) {
			const absoluteOffset = Math.abs(offset);
			const hourOffset = addLeadingZeros(Math.trunc(absoluteOffset / 60), 2);
			const minuteOffset = addLeadingZeros(absoluteOffset % 60, 2);
			const sign = offset < 0 ? "+" : "-";
			tzOffset = `${sign}${hourOffset}:${minuteOffset}`;
		} else {
			tzOffset = "Z";
		}
		const hour = addLeadingZeros(date_.getHours(), 2);
		const minute = addLeadingZeros(date_.getMinutes(), 2);
		const second = addLeadingZeros(date_.getSeconds(), 2);
		const separator = result === "" ? "" : "T";
		const time = [hour, minute, second].join(timeDelimiter);
		result = `${result}${separator}${time}${tzOffset}`;
	}
	return result;
});
/** @line 43 */
(function In(r, t) {
	let e = i(r, t?.in);
	if (isNaN(+e)) throw new RangeError("Invalid time value");
	let o = t?.format ?? "extended",
		n = t?.representation ?? "complete",
		a = "",
		s = "",
		f = o === "extended" ? "-" : "",
		u = o === "extended" ? ":" : "";
	if (n !== "time") {
		let c = l(e.getDate(), 2),
			p = l(e.getMonth() + 1, 2);
		a = `${l(e.getFullYear(), 4)}${f}${p}${f}${c}`;
	}
	if (n !== "date") {
		let c = e.getTimezoneOffset();
		if (c !== 0) {
			let T = Math.abs(c),
				g = l(Math.trunc(T / 60), 2),
				W = l(T % 60, 2);
			s = `${c < 0 ? "+" : "-"}${g}:${W}`;
		} else s = "Z";
		let p = l(e.getHours(), 2),
			h = l(e.getMinutes(), 2),
			D = l(e.getSeconds(), 2),
			Y = a === "" ? "" : "T",
			b = [p, h, D].join(u);
		a = `${a}${Y}${b}${s}`;
	}
	return a;
});
/** @line 43 */
(function eg(t, e) {
	let n = u(t, e?.in);
	if (isNaN(+n)) throw RangeError("Invalid time value");
	let r = e?.format ?? "extended",
		a = e?.representation ?? "complete",
		i = "",
		o = "",
		s = "extended" === r ? "-" : "";
	if ("time" !== a) {
		let t = t0(n.getDate(), 2),
			e = t0(n.getMonth() + 1, 2),
			r = t0(n.getFullYear(), 4);
		i = `${r}${s}${e}${s}${t}`;
	}
	if ("date" !== a) {
		let t = n.getTimezoneOffset();
		if (0 !== t) {
			let e = Math.abs(t),
				n = t0(Math.trunc(e / 60), 2),
				r = t0(e % 60, 2);
			o = `${t < 0 ? "+" : "-"}${n}:${r}`;
		} else o = "Z";
		let e = t0(n.getHours(), 2),
			a = t0(n.getMinutes(), 2),
			u = t0(n.getSeconds(), 2),
			s = "" === i ? "" : "T",
			l = [e, a, u].join("extended" === r ? ":" : "");
		i = `${i}${s}${l}${o}`;
	}
	return i;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/formatISO9075.js
 * @license MIT
 */
/** @line 44 */
(function formatISO9075(date, options) {
	const date_ = toDate(date, options?.in);
	if (!isValid(date_)) {
		throw new RangeError("Invalid time value");
	}
	const format2 = options?.format ?? "extended";
	const representation = options?.representation ?? "complete";
	let result = "";
	const dateDelimiter = format2 === "extended" ? "-" : "";
	const timeDelimiter = format2 === "extended" ? ":" : "";
	if (representation !== "time") {
		const day = addLeadingZeros(date_.getDate(), 2);
		const month = addLeadingZeros(date_.getMonth() + 1, 2);
		const year = addLeadingZeros(date_.getFullYear(), 4);
		result = `${year}${dateDelimiter}${month}${dateDelimiter}${day}`;
	}
	if (representation !== "date") {
		const hour = addLeadingZeros(date_.getHours(), 2);
		const minute = addLeadingZeros(date_.getMinutes(), 2);
		const second = addLeadingZeros(date_.getSeconds(), 2);
		const separator = result === "" ? "" : " ";
		result = `${result}${separator}${hour}${timeDelimiter}${minute}${timeDelimiter}${second}`;
	}
	return result;
});
/** @line 44 */
(function Yn(r, t) {
	let e = i(r, t?.in);
	if (!E(e)) throw new RangeError("Invalid time value");
	let o = t?.format ?? "extended",
		n = t?.representation ?? "complete",
		a = "",
		s = o === "extended" ? "-" : "",
		f = o === "extended" ? ":" : "";
	if (n !== "time") {
		let u = l(e.getDate(), 2),
			c = l(e.getMonth() + 1, 2);
		a = `${l(e.getFullYear(), 4)}${s}${c}${s}${u}`;
	}
	if (n !== "date") {
		let u = l(e.getHours(), 2),
			c = l(e.getMinutes(), 2),
			p = l(e.getSeconds(), 2);
		a = `${a}${a === "" ? "" : " "}${u}${f}${c}${f}${p}`;
	}
	return a;
});
/** @line 44 */
(function ew(t, e) {
	let n = u(t, e?.in);
	if (!G(n)) throw RangeError("Invalid time value");
	let r = e?.format ?? "extended",
		a = e?.representation ?? "complete",
		i = "",
		o = "extended" === r ? "-" : "",
		s = "extended" === r ? ":" : "";
	if ("time" !== a) {
		let t = t0(n.getDate(), 2),
			e = t0(n.getMonth() + 1, 2),
			r = t0(n.getFullYear(), 4);
		i = `${r}${o}${e}${o}${t}`;
	}
	if ("date" !== a) {
		let t = t0(n.getHours(), 2),
			e = t0(n.getMinutes(), 2),
			r = t0(n.getSeconds(), 2),
			a = "" === i ? "" : " ";
		i = `${i}${a}${t}${s}${e}${s}${r}`;
	}
	return i;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/formatISODuration.js
 * @license MIT
 */
/** @line 25 */
(function formatISODuration(duration) {
	const {
		years = 0,
		months: months2 = 0,
		days: days2 = 0,
		hours = 0,
		minutes = 0,
		seconds = 0,
	} = duration;
	return `P${years}Y${months2}M${days2}DT${hours}H${minutes}M${seconds}S`;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/formatRFC3339.js
 * @license MIT
 */
/** @line 36 */
(function formatRFC3339(date, options) {
	const date_ = toDate(date, options?.in);
	if (!isValid(date_)) {
		throw new RangeError("Invalid time value");
	}
	const fractionDigits = options?.fractionDigits ?? 0;
	const day = addLeadingZeros(date_.getDate(), 2);
	const month = addLeadingZeros(date_.getMonth() + 1, 2);
	const year = date_.getFullYear();
	const hour = addLeadingZeros(date_.getHours(), 2);
	const minute = addLeadingZeros(date_.getMinutes(), 2);
	const second = addLeadingZeros(date_.getSeconds(), 2);
	let fractionalSecond = "";
	if (fractionDigits > 0) {
		const milliseconds2 = date_.getMilliseconds();
		const fractionalSeconds = Math.trunc(milliseconds2 * Math.pow(10, fractionDigits - 3));
		fractionalSecond = "." + addLeadingZeros(fractionalSeconds, fractionDigits);
	}
	let offset = "";
	const tzOffset = date_.getTimezoneOffset();
	if (tzOffset !== 0) {
		const absoluteOffset = Math.abs(tzOffset);
		const hourOffset = addLeadingZeros(Math.trunc(absoluteOffset / 60), 2);
		const minuteOffset = addLeadingZeros(absoluteOffset % 60, 2);
		const sign = tzOffset < 0 ? "+" : "-";
		offset = `${sign}${hourOffset}:${minuteOffset}`;
	} else {
		offset = "Z";
	}
	return `${year}-${month}-${day}T${hour}:${minute}:${second}${fractionalSecond}${offset}`;
});
/** @line 36 */
(function Wn(r, t) {
	let e = i(r, t?.in);
	if (!E(e)) throw new RangeError("Invalid time value");
	let o = t?.fractionDigits ?? 0,
		n = l(e.getDate(), 2),
		a = l(e.getMonth() + 1, 2),
		s = e.getFullYear(),
		f = l(e.getHours(), 2),
		u = l(e.getMinutes(), 2),
		c = l(e.getSeconds(), 2),
		p = "";
	if (o > 0) {
		let Y = e.getMilliseconds(),
			b = Math.trunc(Y * Math.pow(10, o - 3));
		p = "." + l(b, o);
	}
	let h = "",
		D = e.getTimezoneOffset();
	if (D !== 0) {
		let Y = Math.abs(D),
			b = l(Math.trunc(Y / 60), 2),
			T = l(Y % 60, 2);
		h = `${D < 0 ? "+" : "-"}${b}:${T}`;
	} else h = "Z";
	return `${s}-${a}-${n}T${f}:${u}:${c}${p}${h}`;
});
/** @line 36 */
(function eM(t, e) {
	let n = u(t, e?.in);
	if (!G(n)) throw RangeError("Invalid time value");
	let r = e?.fractionDigits ?? 0,
		a = t0(n.getDate(), 2),
		i = t0(n.getMonth() + 1, 2),
		o = n.getFullYear(),
		s = t0(n.getHours(), 2),
		l = t0(n.getMinutes(), 2),
		c = t0(n.getSeconds(), 2),
		d = "";
	r > 0 && (d = "." + t0(Math.trunc(n.getMilliseconds() * Math.pow(10, r - 3)), r));
	let f = "",
		h = n.getTimezoneOffset();
	if (0 !== h) {
		let t = Math.abs(h),
			e = t0(Math.trunc(t / 60), 2),
			n = t0(t % 60, 2);
		f = `${h < 0 ? "+" : "-"}${e}:${n}`;
	} else f = "Z";
	return `${o}-${i}-${a}T${s}:${l}:${c}${d}${f}`;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/formatRFC7231.js
 * @license MIT
 */
/** @line 42 */
(function formatRFC7231(date) {
	const _date = toDate(date);
	if (!isValid(_date)) {
		throw new RangeError("Invalid time value");
	}
	const dayName = days[_date.getUTCDay()];
	const dayOfMonth = addLeadingZeros(_date.getUTCDate(), 2);
	const monthName = months[_date.getUTCMonth()];
	const year = _date.getUTCFullYear();
	const hour = addLeadingZeros(_date.getUTCHours(), 2);
	const minute = addLeadingZeros(_date.getUTCMinutes(), 2);
	const second = addLeadingZeros(_date.getUTCSeconds(), 2);
	return `${dayName}, ${dayOfMonth} ${monthName} ${year} ${hour}:${minute}:${second} GMT`;
});
/** @line 42 */
(function _n(r) {
	let t = i(r);
	if (!E(t)) throw new RangeError("Invalid time value");
	let e = Pn[t.getUTCDay()],
		o = l(t.getUTCDate(), 2),
		n = Fn[t.getUTCMonth()],
		a = t.getUTCFullYear(),
		s = l(t.getUTCHours(), 2),
		f = l(t.getUTCMinutes(), 2),
		u = l(t.getUTCSeconds(), 2);
	return `${e}, ${o} ${n} ${a} ${s}:${f}:${u} GMT`;
});
/** @line 42 */
(function eD(t) {
	let e = u(t);
	if (!G(e)) throw RangeError("Invalid time value");
	let n = eb[e.getUTCDay()],
		r = t0(e.getUTCDate(), 2),
		a = ep[e.getUTCMonth()],
		i = e.getUTCFullYear(),
		o = t0(e.getUTCHours(), 2),
		s = t0(e.getUTCMinutes(), 2),
		l = t0(e.getUTCSeconds(), 2);
	return `${n}, ${r} ${a} ${i} ${o}:${s}:${l} GMT`;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/formatRelative.js
 * @license MIT
 */
/** @line 45 */
(function formatRelative2(date, baseDate, options) {
	const [date_, baseDate_] = normalizeDates(options?.in, date, baseDate);
	const defaultOptions2 = getDefaultOptions();
	const locale = options?.locale ?? defaultOptions2.locale ?? enUS;
	const weekStartsOn =
		options?.weekStartsOn ??
		options?.locale?.options?.weekStartsOn ??
		defaultOptions2.weekStartsOn ??
		defaultOptions2.locale?.options?.weekStartsOn ??
		0;
	const diff = differenceInCalendarDays(date_, baseDate_);
	if (isNaN(diff)) {
		throw new RangeError("Invalid time value");
	}
	let token;
	if (diff < -6) {
		token = "other";
	} else if (diff < -1) {
		token = "lastWeek";
	} else if (diff < 0) {
		token = "yesterday";
	} else if (diff < 1) {
		token = "today";
	} else if (diff < 2) {
		token = "tomorrow";
	} else if (diff < 7) {
		token = "nextWeek";
	} else {
		token = "other";
	}
	const formatStr = locale.formatRelative(token, date_, baseDate_, {
		locale,
		weekStartsOn,
	});
	return format(date_, formatStr, { locale, weekStartsOn });
});
/** @line 45 */
(function vn(r, t, e) {
	let [o, n] = x(e?.in, r, t),
		a = k(),
		s = e?.locale ?? a.locale ?? $,
		f =
			e?.weekStartsOn ??
			e?.locale?.options?.weekStartsOn ??
			a.weekStartsOn ??
			a.locale?.options?.weekStartsOn ??
			0,
		u = H(o, n);
	if (isNaN(u)) throw new RangeError("Invalid time value");
	let c;
	u < -6
		? (c = "other")
		: u < -1
			? (c = "lastWeek")
			: u < 0
				? (c = "yesterday")
				: u < 1
					? (c = "today")
					: u < 2
						? (c = "tomorrow")
						: u < 7
							? (c = "nextWeek")
							: (c = "other");
	let p = s.formatRelative(c, o, n, { locale: s, weekStartsOn: f });
	return dr(o, p, { locale: s, weekStartsOn: f });
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/getDayOfYear.js
 * @license MIT
 */
/** @line 27 */
(function getDayOfYear(date, options) {
	const _date = toDate(date, options?.in);
	const diff = differenceInCalendarDays(_date, startOfYear(_date));
	const dayOfYear = diff + 1;
	return dayOfYear;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/getDaysInMonth.js
 * @license MIT
 */
/** @line 26 */
(function getDaysInMonth(date, options) {
	const _date = toDate(date, options?.in);
	const year = _date.getFullYear();
	const monthIndex = _date.getMonth();
	const lastDayOfMonth2 = constructFrom(_date, 0);
	lastDayOfMonth2.setFullYear(year, monthIndex + 1, 0);
	lastDayOfMonth2.setHours(0, 0, 0, 0);
	return lastDayOfMonth2.getDate();
});
/** @line 26 */
(function gr(r, t) {
	let e = i(r, t?.in),
		o = e.getFullYear(),
		n = e.getMonth(),
		a = m(e, 0);
	return (a.setFullYear(o, n + 1, 0), a.setHours(0, 0, 0, 0), a.getDate());
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/getDaysInYear.js
 * @license MIT
 */
/** @line 26 */
(function getDaysInYear(date, options) {
	const _date = toDate(date, options?.in);
	if (Number.isNaN(+_date)) return NaN;
	return isLeapYear(_date) ? 366 : 365;
});
/** @line 26 */
(function Sn(r, t) {
	let e = i(r, t?.in);
	return Number.isNaN(+e) ? NaN : Dr(e) ? 366 : 365;
});
/** @line 26 */
(function eO(t, e) {
	let n = u(t, e?.in);
	return Number.isNaN(+n) ? 0 / 0 : eY(n) ? 366 : 365;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/getDecade.js
 * @license MIT
 */
/** @line 25 */
(function getDecade(date, options) {
	const _date = toDate(date, options?.in);
	const year = _date.getFullYear();
	const decade = Math.floor(year / 10) * 10;
	return decade;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/getISOWeek.js
 * @license MIT
 */
/** @line 30 */
(function getISOWeek(date, options) {
	const _date = toDate(date, options?.in);
	const diff = +startOfISOWeek(_date) - +startOfISOWeekYear(_date);
	return Math.round(diff / millisecondsInWeek) + 1;
});
/** @line 30 */
(function qt(r, t) {
	let e = i(r, t?.in),
		o = +F(e) - +X(e);
	return Math.round(o / U) + 1;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/getISOWeekYear.js
 * @license MIT
 */
/** @line 29 */
(function getISOWeekYear(date, options) {
	const _date = toDate(date, options?.in);
	const year = _date.getFullYear();
	const fourthOfJanuaryOfNextYear = constructFrom(_date, 0);
	fourthOfJanuaryOfNextYear.setFullYear(year + 1, 0, 4);
	fourthOfJanuaryOfNextYear.setHours(0, 0, 0, 0);
	const startOfNextYear = startOfISOWeek(fourthOfJanuaryOfNextYear);
	const fourthOfJanuaryOfThisYear = constructFrom(_date, 0);
	fourthOfJanuaryOfThisYear.setFullYear(year, 0, 4);
	fourthOfJanuaryOfThisYear.setHours(0, 0, 0, 0);
	const startOfThisYear = startOfISOWeek(fourthOfJanuaryOfThisYear);
	if (_date.getTime() >= startOfNextYear.getTime()) {
		return year + 1;
	} else if (_date.getTime() >= startOfThisYear.getTime()) {
		return year;
	} else {
		return year - 1;
	}
});
/** @line 29 */
(function Q(r, t) {
	let e = i(r, t?.in),
		o = e.getFullYear(),
		n = m(e, 0);
	(n.setFullYear(o + 1, 0, 4), n.setHours(0, 0, 0, 0));
	let a = F(n),
		s = m(e, 0);
	(s.setFullYear(o, 0, 4), s.setHours(0, 0, 0, 0));
	let f = F(s);
	return e.getTime() >= a.getTime() ? o + 1 : e.getTime() >= f.getTime() ? o : o - 1;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/getISOWeeksInYear.js
 * @license MIT
 */
/** @line 29 */
(function getISOWeeksInYear(date, options) {
	const thisYear = startOfISOWeekYear(date, options);
	const nextYear = startOfISOWeekYear(addWeeks(thisYear, 60));
	const diff = +nextYear - +thisYear;
	return Math.round(diff / millisecondsInWeek);
});
/** @line 29 */
(function qn(r, t) {
	let e = X(r, t),
		n = +X(it(e, 60)) - +e;
	return Math.round(n / U);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/getOverlappingDaysInIntervals.js
 * @license MIT
 */
/** @line 41 */
(function getOverlappingDaysInIntervals(intervalLeft, intervalRight) {
	const [leftStart, leftEnd] = [+toDate(intervalLeft.start), +toDate(intervalLeft.end)].sort(
		(a, b) => a - b,
	);
	const [rightStart, rightEnd] = [+toDate(intervalRight.start), +toDate(intervalRight.end)].sort(
		(a, b) => a - b,
	);
	const isOverlapping = leftStart < rightEnd && rightStart < leftEnd;
	if (!isOverlapping) return 0;
	const overlapLeft = rightStart < leftStart ? leftStart : rightStart;
	const left = overlapLeft - getTimezoneOffsetInMilliseconds(overlapLeft);
	const overlapRight = rightEnd > leftEnd ? leftEnd : rightEnd;
	const right = overlapRight - getTimezoneOffsetInMilliseconds(overlapRight);
	return Math.ceil((right - left) / millisecondsInDay);
});
/** @line 41 */
(function Rn(r, t) {
	let [e, o] = [+i(r.start), +i(r.end)].sort((h, D) => h - D),
		[n, a] = [+i(t.start), +i(t.end)].sort((h, D) => h - D);
	if (!(e < a && n < o)) return 0;
	let f = n < e ? e : n,
		u = f - P(f),
		c = a > o ? o : a,
		p = c - P(c);
	return Math.ceil((p - u) / Xt);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/getQuarter.js
 * @license MIT
 */
/** @line 25 */
(function getQuarter(date, options) {
	const _date = toDate(date, options?.in);
	const quarter = Math.trunc(_date.getMonth() / 3) + 1;
	return quarter;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/getWeek.js
 * @license MIT
 */
/** @line 44 */
(function getWeek(date, options) {
	const _date = toDate(date, options?.in);
	const diff = +startOfWeek(_date, options) - +startOfWeekYear(_date, options);
	return Math.round(diff / millisecondsInWeek) + 1;
});
/** @line 44 */
(function Lt(r, t) {
	let e = i(r, t?.in),
		o = +N(e, t) - +kt(e, t);
	return Math.round(o / U) + 1;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/getWeekOfMonth.js
 * @license MIT
 */
/** @line 29 */
(function getWeekOfMonth(date, options) {
	const defaultOptions2 = getDefaultOptions();
	const weekStartsOn =
		options?.weekStartsOn ??
		options?.locale?.options?.weekStartsOn ??
		defaultOptions2.weekStartsOn ??
		defaultOptions2.locale?.options?.weekStartsOn ??
		0;
	const currentDayOfMonth = getDate(toDate(date, options?.in));
	if (isNaN(currentDayOfMonth)) return NaN;
	const startWeekDay = getDay(startOfMonth(date, options));
	let lastDayOfFirstWeek = weekStartsOn - startWeekDay;
	if (lastDayOfFirstWeek <= 0) lastDayOfFirstWeek += 7;
	const remainingDaysAfterFirstWeek = currentDayOfMonth - lastDayOfFirstWeek;
	return Math.ceil(remainingDaysAfterFirstWeek / 7) + 1;
});
/** @line 29 */
(function Bn(r, t) {
	let e = k(),
		o =
			t?.weekStartsOn ??
			t?.locale?.options?.weekStartsOn ??
			e.weekStartsOn ??
			e.locale?.options?.weekStartsOn ??
			0,
		n = hr(i(r, t?.in));
	if (isNaN(n)) return NaN;
	let a = pt(ut(r, t)),
		s = o - a;
	s <= 0 && (s += 7);
	let f = n - s;
	return Math.ceil(f / 7) + 1;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/getWeekYear.js
 * @license MIT
 */
/** @line 44 */
(function getWeekYear(date, options) {
	const _date = toDate(date, options?.in);
	const year = _date.getFullYear();
	const defaultOptions2 = getDefaultOptions();
	const firstWeekContainsDate =
		options?.firstWeekContainsDate ??
		options?.locale?.options?.firstWeekContainsDate ??
		defaultOptions2.firstWeekContainsDate ??
		defaultOptions2.locale?.options?.firstWeekContainsDate ??
		1;
	const firstWeekOfNextYear = constructFrom(options?.in || date, 0);
	firstWeekOfNextYear.setFullYear(year + 1, 0, firstWeekContainsDate);
	firstWeekOfNextYear.setHours(0, 0, 0, 0);
	const startOfNextYear = startOfWeek(firstWeekOfNextYear, options);
	const firstWeekOfThisYear = constructFrom(options?.in || date, 0);
	firstWeekOfThisYear.setFullYear(year, 0, firstWeekContainsDate);
	firstWeekOfThisYear.setHours(0, 0, 0, 0);
	const startOfThisYear = startOfWeek(firstWeekOfThisYear, options);
	if (+_date >= +startOfNextYear) {
		return year + 1;
	} else if (+_date >= +startOfThisYear) {
		return year;
	} else {
		return year - 1;
	}
});
/** @line 44 */
(function mt(r, t) {
	let e = i(r, t?.in),
		o = e.getFullYear(),
		n = k(),
		a =
			t?.firstWeekContainsDate ??
			t?.locale?.options?.firstWeekContainsDate ??
			n.firstWeekContainsDate ??
			n.locale?.options?.firstWeekContainsDate ??
			1,
		s = m(t?.in || r, 0);
	(s.setFullYear(o + 1, 0, a), s.setHours(0, 0, 0, 0));
	let f = N(s, t),
		u = m(t?.in || r, 0);
	(u.setFullYear(o, 0, a), u.setHours(0, 0, 0, 0));
	let c = N(u, t);
	return +e >= +f ? o + 1 : +e >= +c ? o : o - 1;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/getWeeksInMonth.js
 * @license MIT
 */
/** @line 34 */
(function getWeeksInMonth(date, options) {
	const contextDate = toDate(date, options?.in);
	return (
		differenceInCalendarWeeks(
			lastDayOfMonth(contextDate, options),
			startOfMonth(contextDate, options),
			options,
		) + 1
	);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/interval.js
 * @license MIT
 */
/** @line 36 */
(function interval(start, end, options) {
	const [_start, _end] = normalizeDates(options?.in, start, end);
	if (isNaN(+_start)) throw new TypeError("Start date is invalid");
	if (isNaN(+_end)) throw new TypeError("End date is invalid");
	if (options?.assertPositive && +_start > +_end)
		throw new TypeError("End date must be after start date");
	return { start: _start, end: _end };
});
/** @line 36 */
(function eU(t, e, n) {
	let [r, a] = x(n?.in, t, e);
	if (isNaN(+r)) throw TypeError("Start date is invalid");
	if (isNaN(+a)) throw TypeError("End date is invalid");
	if (n?.assertPositive && +r > +a) throw TypeError("End date must be after start date");
	return { start: r, end: a };
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/intervalToDuration.js
 * @license MIT
 */
/** @line 35 */
(function intervalToDuration(interval2, options) {
	const { start, end } = normalizeInterval(options?.in, interval2);
	const duration = {};
	const years = differenceInYears(end, start);
	if (years) duration.years = years;
	const remainingMonths = add(start, { years: duration.years });
	const months2 = differenceInMonths(end, remainingMonths);
	if (months2) duration.months = months2;
	const remainingDays = add(remainingMonths, { months: duration.months });
	const days2 = differenceInDays(end, remainingDays);
	if (days2) duration.days = days2;
	const remainingHours = add(remainingDays, { days: duration.days });
	const hours = differenceInHours(end, remainingHours);
	if (hours) duration.hours = hours;
	const remainingMinutes = add(remainingHours, { hours: duration.hours });
	const minutes = differenceInMinutes(end, remainingMinutes);
	if (minutes) duration.minutes = minutes;
	const remainingSeconds = add(remainingMinutes, { minutes: duration.minutes });
	const seconds = differenceInSeconds(end, remainingSeconds);
	if (seconds) duration.seconds = seconds;
	return duration;
});
/** @line 35 */
(function Kn(r, t) {
	let { start: e, end: o } = v(t?.in, r),
		n = {},
		a = fr(o, e);
	a && (n.years = a);
	let s = nt(e, { years: n.years }),
		f = ft(o, s);
	f && (n.months = f);
	let u = nt(s, { months: n.months }),
		c = _t(o, u);
	c && (n.days = c);
	let p = nt(u, { days: n.days }),
		h = wt(o, p);
	h && (n.hours = h);
	let D = nt(p, { hours: n.hours }),
		Y = Mt(o, D);
	Y && (n.minutes = Y);
	let b = nt(D, { minutes: n.minutes }),
		T = tt(o, b);
	return (T && (n.seconds = T), n);
});
/** @line 35 */
(function eZ(t, e) {
	let { start: n, end: r } = tw(e?.in, t),
		a = {},
		i = tg(r, n);
	i && (a.years = i);
	let o = c(n, { years: a.years }),
		u = td(r, o);
	u && (a.months = u);
	let s = c(o, { months: a.months }),
		l = tt(r, s);
	l && (a.days = l);
	let d = c(s, { days: a.days }),
		f = tr(r, d);
	f && (a.hours = f);
	let h = c(d, { hours: a.hours }),
		m = tu(r, h);
	m && (a.minutes = m);
	let g = th(r, c(h, { minutes: a.minutes }));
	return (g && (a.seconds = g), a);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/intlFormat.js
 * @license MIT
 */
/** @line 102 */
(function intlFormat(date, formatOrLocale, localeOptions) {
	let formatOptions;
	if (isFormatOptions(formatOrLocale)) {
		formatOptions = formatOrLocale;
	} else {
		localeOptions = formatOrLocale;
	}
	return new Intl.DateTimeFormat(localeOptions?.locale, formatOptions).format(toDate(date));
});
/** @line 102 */
(function ta(r, t, e) {
	let o;
	return (ea(t) ? (o = t) : (e = t), new Intl.DateTimeFormat(e?.locale, o).format(i(r)));
});
/** @line 102 */
(function eJ(t, e, n) {
	var r;
	let a;
	return (
		void 0 === (r = e) || "locale" in r ? (n = e) : (a = e),
		new Intl.DateTimeFormat(n?.locale, a).format(u(t))
	);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/intlFormatDistance.js
 * @license MIT
 */
/** @line 125 */
(function intlFormatDistance(laterDate, earlierDate, options) {
	let value = 0;
	let unit;
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	if (!options?.unit) {
		const diffInSeconds = differenceInSeconds(laterDate_, earlierDate_);
		if (Math.abs(diffInSeconds) < secondsInMinute) {
			value = differenceInSeconds(laterDate_, earlierDate_);
			unit = "second";
		} else if (Math.abs(diffInSeconds) < secondsInHour) {
			value = differenceInMinutes(laterDate_, earlierDate_);
			unit = "minute";
		} else if (
			Math.abs(diffInSeconds) < secondsInDay &&
			Math.abs(differenceInCalendarDays(laterDate_, earlierDate_)) < 1
		) {
			value = differenceInHours(laterDate_, earlierDate_);
			unit = "hour";
		} else if (
			Math.abs(diffInSeconds) < secondsInWeek &&
			(value = differenceInCalendarDays(laterDate_, earlierDate_)) &&
			Math.abs(value) < 7
		) {
			unit = "day";
		} else if (Math.abs(diffInSeconds) < secondsInMonth) {
			value = differenceInCalendarWeeks(laterDate_, earlierDate_);
			unit = "week";
		} else if (Math.abs(diffInSeconds) < secondsInQuarter) {
			value = differenceInCalendarMonths(laterDate_, earlierDate_);
			unit = "month";
		} else if (Math.abs(diffInSeconds) < secondsInYear) {
			if (differenceInCalendarQuarters(laterDate_, earlierDate_) < 4) {
				value = differenceInCalendarQuarters(laterDate_, earlierDate_);
				unit = "quarter";
			} else {
				value = differenceInCalendarYears(laterDate_, earlierDate_);
				unit = "year";
			}
		} else {
			value = differenceInCalendarYears(laterDate_, earlierDate_);
			unit = "year";
		}
	} else {
		unit = options?.unit;
		if (unit === "second") {
			value = differenceInSeconds(laterDate_, earlierDate_);
		} else if (unit === "minute") {
			value = differenceInMinutes(laterDate_, earlierDate_);
		} else if (unit === "hour") {
			value = differenceInHours(laterDate_, earlierDate_);
		} else if (unit === "day") {
			value = differenceInCalendarDays(laterDate_, earlierDate_);
		} else if (unit === "week") {
			value = differenceInCalendarWeeks(laterDate_, earlierDate_);
		} else if (unit === "month") {
			value = differenceInCalendarMonths(laterDate_, earlierDate_);
		} else if (unit === "quarter") {
			value = differenceInCalendarQuarters(laterDate_, earlierDate_);
		} else if (unit === "year") {
			value = differenceInCalendarYears(laterDate_, earlierDate_);
		}
	}
	const rtf = new Intl.RelativeTimeFormat(options?.locale, {
		numeric: "auto",
		...options,
	});
	return rtf.format(value, unit);
});
/** @line 125 */
(function ra(r, t, e) {
	let o = 0,
		n,
		[a, s] = x(e?.in, r, t);
	if (e?.unit)
		((n = e?.unit),
			n === "second"
				? (o = tt(a, s))
				: n === "minute"
					? (o = Mt(a, s))
					: n === "hour"
						? (o = wt(a, s))
						: n === "day"
							? (o = H(a, s))
							: n === "week"
								? (o = yt(a, s))
								: n === "month"
									? (o = Dt(a, s))
									: n === "quarter"
										? (o = Ft(a, s))
										: n === "year" && (o = st(a, s)));
	else {
		let u = tt(a, s);
		Math.abs(u) < gt
			? ((o = tt(a, s)), (n = "second"))
			: Math.abs(u) < ot
				? ((o = Mt(a, s)), (n = "minute"))
				: Math.abs(u) < Ut && Math.abs(H(a, s)) < 1
					? ((o = wt(a, s)), (n = "hour"))
					: Math.abs(u) < Rr && (o = H(a, s)) && Math.abs(o) < 7
						? (n = "day")
						: Math.abs(u) < Ae
							? ((o = yt(a, s)), (n = "week"))
							: Math.abs(u) < $r
								? ((o = Dt(a, s)), (n = "month"))
								: Math.abs(u) < Xe
									? Ft(a, s) < 4
										? ((o = Ft(a, s)), (n = "quarter"))
										: ((o = st(a, s)), (n = "year"))
									: ((o = st(a, s)), (n = "year"));
	}
	return new Intl.RelativeTimeFormat(e?.locale, { numeric: "auto", ...e }).format(o, n);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/isExists.js
 * @license MIT
 */
/** @line 25 */
(function isExists(year, month, day) {
	const date = new Date(year, month, day);
	return date.getFullYear() === year && date.getMonth() === month && date.getDate() === day;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/isLeapYear.js
 * @license MIT
 */
/** @line 21 */
(function isLeapYear(date, options) {
	const _date = toDate(date, options?.in);
	const year = _date.getFullYear();
	return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
});
/** @line 21 */
(function Dr(r, t) {
	let o = i(r, t?.in).getFullYear();
	return o % 400 === 0 || (o % 4 === 0 && o % 100 !== 0);
});
/** @line 21 */
(function eY(t, e) {
	let n = u(t, e?.in).getFullYear();
	return n % 400 == 0 || (n % 4 == 0 && n % 100 != 0);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/isSameMonth.js
 * @license MIT
 */
/** @line 31 */
(function isSameMonth(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	return (
		laterDate_.getFullYear() === earlierDate_.getFullYear() &&
		laterDate_.getMonth() === earlierDate_.getMonth()
	);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/isSameWeek.js
 * @license MIT
 */
/** @line 40 */
(function isSameWeek(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	return +startOfWeek(laterDate_, options) === +startOfWeek(earlierDate_, options);
});
/** @line 40 */
(function Qt(r, t, e) {
	let [o, n] = x(e?.in, r, t);
	return +N(o, e) == +N(n, e);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/isWithinInterval.js
 * @license MIT
 */
/** @line 47 */
(function isWithinInterval(date, interval2, options) {
	const time = +toDate(date, options?.in);
	const [startTime, endTime] = [
		+toDate(interval2.start, options?.in),
		+toDate(interval2.end, options?.in),
	].sort((a, b) => a - b);
	return time >= startTime && time <= endTime;
});
/** @line 47 */
(function qa(r, t, e) {
	let o = +i(r, e?.in),
		[n, a] = [+i(t.start, e?.in), +i(t.end, e?.in)].sort((s, f) => s - f);
	return o >= n && o <= a;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/lastDayOfDecade.js
 * @license MIT
 */
/** @line 28 */
(function lastDayOfDecade(date, options) {
	const _date = toDate(date, options?.in);
	const year = _date.getFullYear();
	const decade = 9 + Math.floor(year / 10) * 10;
	_date.setFullYear(decade + 1, 0, 0);
	_date.setHours(0, 0, 0, 0);
	return toDate(_date, options?.in);
});
/** @line 28 */
(function za(r, t) {
	let e = i(r, t?.in),
		o = e.getFullYear(),
		n = 9 + Math.floor(o / 10) * 10;
	return (e.setFullYear(n + 1, 0, 0), e.setHours(0, 0, 0, 0), i(e, t?.in));
});
/** @line 28 */
(function rj(t, e) {
	let n = u(t, e?.in),
		r = 9 + 10 * Math.floor(n.getFullYear() / 10);
	return (n.setFullYear(r + 1, 0, 0), n.setHours(0, 0, 0, 0), u(n, e?.in));
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/lastDayOfISOWeekYear.js
 * @license MIT
 */
/** @line 34 */
(function lastDayOfISOWeekYear(date, options) {
	const year = getISOWeekYear(date, options);
	const fourthOfJanuary = constructFrom(options?.in || date, 0);
	fourthOfJanuary.setFullYear(year + 1, 0, 4);
	fourthOfJanuary.setHours(0, 0, 0, 0);
	const date_ = startOfISOWeek(fourthOfJanuary, options);
	date_.setDate(date_.getDate() - 1);
	return date_;
});
/** @line 34 */
(function Ra(r, t) {
	let e = Q(r, t),
		o = m(t?.in || r, 0);
	(o.setFullYear(e + 1, 0, 4), o.setHours(0, 0, 0, 0));
	let n = F(o, t);
	return (n.setDate(n.getDate() - 1), n);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/lastDayOfMonth.js
 * @license MIT
 */
/** @line 29 */
(function lastDayOfMonth(date, options) {
	const _date = toDate(date, options?.in);
	const month = _date.getMonth();
	_date.setFullYear(_date.getFullYear(), month + 1, 0);
	_date.setHours(0, 0, 0, 0);
	return toDate(_date, options?.in);
});
/** @line 29 */
(function Mr(r, t) {
	let e = i(r, t?.in),
		o = e.getMonth();
	return (e.setFullYear(e.getFullYear(), o + 1, 0), e.setHours(0, 0, 0, 0), i(e, t?.in));
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/lastDayOfQuarter.js
 * @license MIT
 */
/** @line 29 */
(function lastDayOfQuarter(date, options) {
	const date_ = toDate(date, options?.in);
	const currentMonth = date_.getMonth();
	const month = currentMonth - (currentMonth % 3) + 3;
	date_.setMonth(month, 0);
	date_.setHours(0, 0, 0, 0);
	return date_;
});
/** @line 29 */
(function $a(r, t) {
	let e = i(r, t?.in),
		o = e.getMonth(),
		n = o - (o % 3) + 3;
	return (e.setMonth(n, 0), e.setHours(0, 0, 0, 0), e);
});
/** @line 29 */
(function rz(t, e) {
	let n = u(t, e?.in),
		r = n.getMonth();
	return (n.setMonth(r - (r % 3) + 3, 0), n.setHours(0, 0, 0, 0), n);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/lastDayOfWeek.js
 * @license MIT
 */
/** @line 25 */
(function lastDayOfWeek(date, options) {
	const defaultOptions2 = getDefaultOptions();
	const weekStartsOn =
		options?.weekStartsOn ??
		options?.locale?.options?.weekStartsOn ??
		defaultOptions2.weekStartsOn ??
		defaultOptions2.locale?.options?.weekStartsOn ??
		0;
	const _date = toDate(date, options?.in);
	const day = _date.getDay();
	const diff = (day < weekStartsOn ? -7 : 0) + 6 - (day - weekStartsOn);
	_date.setHours(0, 0, 0, 0);
	_date.setDate(_date.getDate() + diff);
	return _date;
});
/** @line 25 */
(function Sr(r, t) {
	let e = k(),
		o =
			t?.weekStartsOn ??
			t?.locale?.options?.weekStartsOn ??
			e.weekStartsOn ??
			e.locale?.options?.weekStartsOn ??
			0,
		n = i(r, t?.in),
		a = n.getDay(),
		s = (a < o ? -7 : 0) + 6 - (a - o);
	return (n.setHours(0, 0, 0, 0), n.setDate(n.getDate() + s), n);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/lastDayOfYear.js
 * @license MIT
 */
/** @line 29 */
(function lastDayOfYear(date, options) {
	const date_ = toDate(date, options?.in);
	const year = date_.getFullYear();
	date_.setFullYear(year + 1, 0, 0);
	date_.setHours(0, 0, 0, 0);
	return date_;
});
/** @line 29 */
(function Xa(r, t) {
	let e = i(r, t?.in),
		o = e.getFullYear();
	return (e.setFullYear(o + 1, 0, 0), e.setHours(0, 0, 0, 0), e);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/lightFormat.js
 * @license MIT
 */
/** @line 85 */
(function lightFormat(date, formatStr) {
	const date_ = toDate(date);
	if (!isValid(date_)) {
		throw new RangeError("Invalid time value");
	}
	const tokens = formatStr.match(formattingTokensRegExp3);
	if (!tokens) return "";
	const result = tokens
		.map((substring) => {
			if (substring === "''") {
				return "'";
			}
			const firstCharacter = substring[0];
			if (firstCharacter === "'") {
				return cleanEscapedString3(substring);
			}
			const formatter = lightFormatters[firstCharacter];
			if (formatter) {
				return formatter(date_, substring);
			}
			if (firstCharacter.match(unescapedLatinCharacterRegExp3)) {
				throw new RangeError(
					"Format string contains an unescaped latin alphabet character `" + firstCharacter + "`",
				);
			}
			return substring;
		})
		.join("");
	return result;
});
/** @line 85 */
(function Ua(r, t) {
	let e = i(r);
	if (!E(e)) throw new RangeError("Invalid time value");
	let o = t.match(Aa);
	return o
		? o
				.map((a) => {
					if (a === "''") return "'";
					let s = a[0];
					if (s === "'") return ja(a);
					let f = A[s];
					if (f) return f(e, a);
					if (s.match(Va))
						throw new RangeError(
							"Format string contains an unescaped latin alphabet character `" + s + "`",
						);
					return a;
				})
				.join("")
		: "";
});
/** @line 85 */
(function r_(t, e) {
	let n = u(t);
	if (!G(n)) throw RangeError("Invalid time value");
	let r = e.match(rZ);
	return r
		? r
				.map((t) => {
					if ("''" === t) return "'";
					let e = t[0];
					if ("'" === e) {
						var r;
						let e;
						return (e = (r = t).match(rJ)) ? e[1].replace(rK, "'") : r;
					}
					let a = t1[e];
					if (a) return a(n, t);
					if (e.match(rV))
						throw RangeError(
							"Format string contains an unescaped latin alphabet character `" + e + "`",
						);
					return t;
				})
				.join("")
		: "";
});
/** @line 98 */
(substring) => {
	if (substring === "''") {
		return "'";
	}
	const firstCharacter = substring[0];
	if (firstCharacter === "'") {
		return cleanEscapedString3(substring);
	}
	const formatter = lightFormatters[firstCharacter];
	if (formatter) {
		return formatter(date_, substring);
	}
	if (firstCharacter.match(unescapedLatinCharacterRegExp3)) {
		throw new RangeError(
			"Format string contains an unescaped latin alphabet character `" + firstCharacter + "`",
		);
	}
	return substring;
};
/** @line 98 */
(a) => {
	if (a === "''") return "'";
	let s = a[0];
	if (s === "'") return ja(a);
	let f = A[s];
	if (f) return f(e, a);
	if (s.match(Va))
		throw new RangeError(
			"Format string contains an unescaped latin alphabet character `" + s + "`",
		);
	return a;
};
/** @line 98 */
(t) => {
	if ("''" === t) return "'";
	let e = t[0];
	if ("'" === e) {
		var r;
		let e;
		return (e = (r = t).match(rJ)) ? e[1].replace(rK, "'") : r;
	}
	let a = t1[e];
	if (a) return a(n, t);
	if (e.match(rV))
		throw RangeError("Format string contains an unescaped latin alphabet character `" + e + "`");
	return t;
};
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/locale/_lib/buildFormatLongFn.js
 * @license MIT
 */
/** @line 1 */
(function buildFormatLongFn(args) {
	return (options = {}) => {
		const width = options.width ? String(options.width) : args.defaultWidth;
		const format2 = args.formats[width] || args.formats[args.defaultWidth];
		return format2;
	};
});
/** @line 1 */
(function Zt(r) {
	return (t = {}) => {
		let e = t.width ? String(t.width) : r.defaultWidth;
		return r.formats[e] || r.formats[r.defaultWidth];
	};
});
/** @line 2 */
(options = {}) => {
	const width = options.width ? String(options.width) : args.defaultWidth;
	const format2 = args.formats[width] || args.formats[args.defaultWidth];
	return format2;
};
/** @line 2 */
(t = {}) => {
	let e = t.width ? String(t.width) : r.defaultWidth;
	return r.formats[e] || r.formats[r.defaultWidth];
};
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/locale/_lib/buildLocalizeFn.js
 * @license MIT
 */
/** @line 40 */
(function buildLocalizeFn(args) {
	return (value, options) => {
		const context = options?.context ? String(options.context) : "standalone";
		let valuesArray;
		if (context === "formatting" && args.formattingValues) {
			const defaultWidth = args.defaultFormattingWidth || args.defaultWidth;
			const width = options?.width ? String(options.width) : defaultWidth;
			valuesArray = args.formattingValues[width] || args.formattingValues[defaultWidth];
		} else {
			const defaultWidth = args.defaultWidth;
			const width = options?.width ? String(options.width) : args.defaultWidth;
			valuesArray = args.values[width] || args.values[defaultWidth];
		}
		const index = args.argumentCallback ? args.argumentCallback(value) : value;
		return valuesArray[index];
	};
});
/** @line 40 */
(function Ot(r) {
	return (t, e) => {
		let o = e?.context ? String(e.context) : "standalone",
			n;
		if (o === "formatting" && r.formattingValues) {
			let s = r.defaultFormattingWidth || r.defaultWidth,
				f = e?.width ? String(e.width) : s;
			n = r.formattingValues[f] || r.formattingValues[s];
		} else {
			let s = r.defaultWidth,
				f = e?.width ? String(e.width) : r.defaultWidth;
			n = r.values[f] || r.values[s];
		}
		let a = r.argumentCallback ? r.argumentCallback(t) : t;
		return n[a];
	};
});
/** @line 40 */
(function tA(t) {
	return (e, n) => {
		let r;
		if ("formatting" === (n?.context ? String(n.context) : "standalone") && t.formattingValues) {
			let e = t.defaultFormattingWidth || t.defaultWidth,
				a = n?.width ? String(n.width) : e;
			r = t.formattingValues[a] || t.formattingValues[e];
		} else {
			let e = t.defaultWidth,
				a = n?.width ? String(n.width) : t.defaultWidth;
			r = t.values[a] || t.values[e];
		}
		return r[t.argumentCallback ? t.argumentCallback(e) : e];
	};
});
/** @line 41 */
(value, options) => {
	const context = options?.context ? String(options.context) : "standalone";
	let valuesArray;
	if (context === "formatting" && args.formattingValues) {
		const defaultWidth = args.defaultFormattingWidth || args.defaultWidth;
		const width = options?.width ? String(options.width) : defaultWidth;
		valuesArray = args.formattingValues[width] || args.formattingValues[defaultWidth];
	} else {
		const defaultWidth = args.defaultWidth;
		const width = options?.width ? String(options.width) : args.defaultWidth;
		valuesArray = args.values[width] || args.values[defaultWidth];
	}
	const index = args.argumentCallback ? args.argumentCallback(value) : value;
	return valuesArray[index];
};
/** @line 41 */
(t, e) => {
	let o = e?.context ? String(e.context) : "standalone",
		n;
	if (o === "formatting" && r.formattingValues) {
		let s = r.defaultFormattingWidth || r.defaultWidth,
			f = e?.width ? String(e.width) : s;
		n = r.formattingValues[f] || r.formattingValues[s];
	} else {
		let s = r.defaultWidth,
			f = e?.width ? String(e.width) : r.defaultWidth;
		n = r.values[f] || r.values[s];
	}
	let a = r.argumentCallback ? r.argumentCallback(t) : t;
	return n[a];
};
/** @line 41 */
(e, n) => {
	let r;
	if ("formatting" === (n?.context ? String(n.context) : "standalone") && t.formattingValues) {
		let e = t.defaultFormattingWidth || t.defaultWidth,
			a = n?.width ? String(n.width) : e;
		r = t.formattingValues[a] || t.formattingValues[e];
	} else {
		let e = t.defaultWidth,
			a = n?.width ? String(n.width) : t.defaultWidth;
		r = t.values[a] || t.values[e];
	}
	return r[t.argumentCallback ? t.argumentCallback(e) : e];
};
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/locale/_lib/buildMatchFn.js
 * @license MIT
 */
/** @line 1 */
(function buildMatchFn(args) {
	return (string, options = {}) => {
		const width = options.width;
		const matchPattern =
			(width && args.matchPatterns[width]) || args.matchPatterns[args.defaultMatchWidth];
		const matchResult = string.match(matchPattern);
		if (!matchResult) {
			return null;
		}
		const matchedString = matchResult[0];
		const parsePatterns =
			(width && args.parsePatterns[width]) || args.parsePatterns[args.defaultParseWidth];
		const key = Array.isArray(parsePatterns)
			? findIndex(parsePatterns, (pattern) => pattern.test(matchedString))
			: // [TODO] -- I challenge you to fix the type
				findKey(parsePatterns, (pattern) => pattern.test(matchedString));
		let value;
		value = args.valueCallback ? args.valueCallback(key) : key;
		value = options.valueCallback
			? // [TODO] -- I challenge you to fix the type
				options.valueCallback(value)
			: value;
		const rest = string.slice(matchedString.length);
		return { value, rest };
	};
});
/** @line 1 */
(function bt(r) {
	return (t, e = {}) => {
		let o = e.width,
			n = (o && r.matchPatterns[o]) || r.matchPatterns[r.defaultMatchWidth],
			a = t.match(n);
		if (!a) return null;
		let s = a[0],
			f = (o && r.parsePatterns[o]) || r.parsePatterns[r.defaultParseWidth],
			u = Array.isArray(f) ? Zo(f, (h) => h.test(s)) : jo(f, (h) => h.test(s)),
			c;
		((c = r.valueCallback ? r.valueCallback(u) : u),
			(c = e.valueCallback ? e.valueCallback(c) : c));
		let p = t.slice(s.length);
		return { value: c, rest: p };
	};
});
/** @line 1 */
(function tz(t) {
	return (e, n = {}) => {
		let r,
			a = n.width,
			i = (a && t.matchPatterns[a]) || t.matchPatterns[t.defaultMatchWidth],
			o = e.match(i);
		if (!o) return null;
		let u = o[0],
			s = (a && t.parsePatterns[a]) || t.parsePatterns[t.defaultParseWidth],
			l = Array.isArray(s)
				? (function (t, e) {
						for (let n = 0; n < t.length; n++) if (e(t[n])) return n;
					})(s, (t) => t.test(u))
				: (function (t, e) {
						for (let n in t) if (Object.prototype.hasOwnProperty.call(t, n) && e(t[n])) return n;
					})(s, (t) => t.test(u));
		return (
			(r = t.valueCallback ? t.valueCallback(l) : l),
			{ value: (r = n.valueCallback ? n.valueCallback(r) : r), rest: e.slice(u.length) }
		);
	};
});
/** @line 2 */
(string, options = {}) => {
	const width = options.width;
	const matchPattern =
		(width && args.matchPatterns[width]) || args.matchPatterns[args.defaultMatchWidth];
	const matchResult = string.match(matchPattern);
	if (!matchResult) {
		return null;
	}
	const matchedString = matchResult[0];
	const parsePatterns =
		(width && args.parsePatterns[width]) || args.parsePatterns[args.defaultParseWidth];
	const key = Array.isArray(parsePatterns)
		? findIndex(parsePatterns, (pattern) => pattern.test(matchedString))
		: // [TODO] -- I challenge you to fix the type
			findKey(parsePatterns, (pattern) => pattern.test(matchedString));
	let value;
	value = args.valueCallback ? args.valueCallback(key) : key;
	value = options.valueCallback
		? // [TODO] -- I challenge you to fix the type
			options.valueCallback(value)
		: value;
	const rest = string.slice(matchedString.length);
	return { value, rest };
};
/** @line 2 */
(t, e = {}) => {
	let o = e.width,
		n = (o && r.matchPatterns[o]) || r.matchPatterns[r.defaultMatchWidth],
		a = t.match(n);
	if (!a) return null;
	let s = a[0],
		f = (o && r.parsePatterns[o]) || r.parsePatterns[r.defaultParseWidth],
		u = Array.isArray(f) ? Zo(f, (h) => h.test(s)) : jo(f, (h) => h.test(s)),
		c;
	((c = r.valueCallback ? r.valueCallback(u) : u), (c = e.valueCallback ? e.valueCallback(c) : c));
	let p = t.slice(s.length);
	return { value: c, rest: p };
};
/** @line 2 */
(e, n = {}) => {
	let r,
		a = n.width,
		i = (a && t.matchPatterns[a]) || t.matchPatterns[t.defaultMatchWidth],
		o = e.match(i);
	if (!o) return null;
	let u = o[0],
		s = (a && t.parsePatterns[a]) || t.parsePatterns[t.defaultParseWidth],
		l = Array.isArray(s)
			? (function (t, e) {
					for (let n = 0; n < t.length; n++) if (e(t[n])) return n;
				})(s, (t) => t.test(u))
			: (function (t, e) {
					for (let n in t) if (Object.prototype.hasOwnProperty.call(t, n) && e(t[n])) return n;
				})(s, (t) => t.test(u));
	return (
		(r = t.valueCallback ? t.valueCallback(l) : l),
		{ value: (r = n.valueCallback ? n.valueCallback(r) : r), rest: e.slice(u.length) }
	);
};
/** @line 38 */
(function findKey(object, predicate) {
	for (const key in object) {
		if (Object.prototype.hasOwnProperty.call(object, key) && predicate(object[key])) {
			return key;
		}
	}
	return void 0;
});
/** @line 50 */
(function findIndex(array, predicate) {
	for (let key = 0; key < array.length; key++) {
		if (predicate(array[key])) {
			return key;
		}
	}
	return void 0;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/locale/_lib/buildMatchPatternFn.js
 * @license MIT
 */
/** @line 1 */
(function buildMatchPatternFn(args) {
	return (string, options = {}) => {
		const matchResult = string.match(args.matchPattern);
		if (!matchResult) return null;
		const matchedString = matchResult[0];
		const parseResult = string.match(args.parsePattern);
		if (!parseResult) return null;
		let value = args.valueCallback ? args.valueCallback(parseResult[0]) : parseResult[0];
		value = options.valueCallback ? options.valueCallback(value) : value;
		const rest = string.slice(matchedString.length);
		return { value, rest };
	};
});
/** @line 1 */
(function Zr(r) {
	return (t, e = {}) => {
		let o = t.match(r.matchPattern);
		if (!o) return null;
		let n = o[0],
			a = t.match(r.parsePattern);
		if (!a) return null;
		let s = r.valueCallback ? r.valueCallback(a[0]) : a[0];
		s = e.valueCallback ? e.valueCallback(s) : s;
		let f = t.slice(n.length);
		return { value: s, rest: f };
	};
});
/** @line 2 */
(string, options = {}) => {
	const matchResult = string.match(args.matchPattern);
	if (!matchResult) return null;
	const matchedString = matchResult[0];
	const parseResult = string.match(args.parsePattern);
	if (!parseResult) return null;
	let value = args.valueCallback ? args.valueCallback(parseResult[0]) : parseResult[0];
	value = options.valueCallback ? options.valueCallback(value) : value;
	const rest = string.slice(matchedString.length);
	return { value, rest };
};
/** @line 2 */
(t, e = {}) => {
	let o = t.match(r.matchPattern);
	if (!o) return null;
	let n = o[0],
		a = t.match(r.parsePattern);
	if (!a) return null;
	let s = r.valueCallback ? r.valueCallback(a[0]) : a[0];
	s = e.valueCallback ? e.valueCallback(s) : s;
	let f = t.slice(n.length);
	return { value: s, rest: f };
};
/** @line 2 */
(e, n = {}) => {
	let r = e.match(t.matchPattern);
	if (!r) return null;
	let a = r[0],
		i = e.match(t.parsePattern);
	if (!i) return null;
	let o = t.valueCallback ? t.valueCallback(i[0]) : i[0];
	return { value: (o = n.valueCallback ? n.valueCallback(o) : o), rest: e.slice(a.length) };
};
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/locale/en-US/_lib/formatDistance.js
 * @license MIT
 */
/** @line 80 */
(token, count, options) => {
	let result;
	const tokenValue = formatDistanceLocale[token];
	if (typeof tokenValue === "string") {
		result = tokenValue;
	} else if (count === 1) {
		result = tokenValue.one;
	} else {
		result = tokenValue.other.replace("{{count}}", count.toString());
	}
	if (options?.addSuffix) {
		if (options.comparison && options.comparison > 0) {
			return "in " + result;
		} else {
			return result + " ago";
		}
	}
	return result;
};
/** @line 80 */
(r, t, e) => {
	let o,
		n = qo[r];
	return (
		typeof n == "string"
			? (o = n)
			: t === 1
				? (o = n.one)
				: (o = n.other.replace("{{count}}", t.toString())),
		e?.addSuffix ? (e.comparison && e.comparison > 0 ? "in " + o : o + " ago") : o
	);
};
/** @line 80 */
(t, e, n) => {
	let r,
		a = tR[t];
	if (
		((r = "string" == typeof a ? a : 1 === e ? a.one : a.other.replace("{{count}}", e.toString())),
		n?.addSuffix)
	)
		if (n.comparison && n.comparison > 0) return "in " + r;
		else return r + " ago";
	return r;
};
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/locale/en-US/_lib/localize.js
 * @license MIT
 */
/** @line 133 */
(dirtyNumber, _options) => {
	const number = Number(dirtyNumber);
	const rem100 = number % 100;
	if (rem100 > 20 || rem100 < 10) {
		switch (rem100 % 10) {
			case 1:
				return number + "st";
			case 2:
				return number + "nd";
			case 3:
				return number + "rd";
		}
	}
	return number + "th";
};
/** @line 133 */
(r, t) => {
	let e = Number(r),
		o = e % 100;
	if (o > 20 || o < 10)
		switch (o % 10) {
			case 1:
				return e + "st";
			case 2:
				return e + "nd";
			case 3:
				return e + "rd";
		}
	return e + "th";
};
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/max.js
 * @license MIT
 */
/** @line 33 */
(function max(dates, options) {
	let result;
	let context = options?.in;
	dates.forEach((date) => {
		if (!context && typeof date === "object") context = constructFrom.bind(null, date);
		const date_ = toDate(date, context);
		if (!result || result < date_ || isNaN(+date_)) result = date_;
	});
	return constructFrom(context, result || NaN);
});
/** @line 33 */
(function er(r, t) {
	let e,
		o = t?.in;
	return (
		r.forEach((n) => {
			!o && typeof n == "object" && (o = m.bind(null, n));
			let a = i(n, o);
			(!e || e < a || isNaN(+a)) && (e = a);
		}),
		m(o, e || NaN)
	);
});
/** @line 33 */
(function P(t, e) {
	let n,
		r = e?.in;
	return (
		t.forEach((t) => {
			r || "object" != typeof t || (r = o.bind(null, t));
			let e = u(t, r);
			(!n || n < e || isNaN(+e)) && (n = e);
		}),
		o(r, n || 0 / 0)
	);
});
/** @line 37 */
(date) => {
	if (!context && typeof date === "object") context = constructFrom.bind(null, date);
	const date_ = toDate(date, context);
	if (!result || result < date_ || isNaN(+date_)) result = date_;
};
/** @line 37 */
(n) => {
	!o && typeof n == "object" && (o = m.bind(null, n));
	let a = i(n, o);
	(!e || e < a || isNaN(+a)) && (e = a);
};
/** @line 37 */
(t) => {
	r || "object" != typeof t || (r = o.bind(null, t));
	let e = u(t, r);
	(!n || n < e || isNaN(+e)) && (n = e);
};
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/milliseconds.js
 * @license MIT
 */
/** @line 32 */
(function milliseconds({ years, months: months2, weeks, days: days2, hours, minutes, seconds }) {
	let totalDays = 0;
	if (years) totalDays += years * daysInYear;
	if (months2) totalDays += months2 * (daysInYear / 12);
	if (weeks) totalDays += weeks * 7;
	if (days2) totalDays += days2;
	let totalSeconds = totalDays * 24 * 60 * 60;
	if (hours) totalSeconds += hours * 60 * 60;
	if (minutes) totalSeconds += minutes * 60;
	if (seconds) totalSeconds += seconds;
	return Math.trunc(totalSeconds * 1e3);
});
/** @line 32 */
(function Za({ years: r, months: t, weeks: e, days: o, hours: n, minutes: a, seconds: s }) {
	let f = 0;
	(r && (f += r * 365.2425), t && (f += t * (365.2425 / 12)), e && (f += e * 7), o && (f += o));
	let u = f * 24 * 60 * 60;
	return (n && (u += n * 60 * 60), a && (u += a * 60), s && (u += s), Math.trunc(u * 1e3));
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/min.js
 * @license MIT
 */
/** @line 33 */
(function min(dates, options) {
	let result;
	let context = options?.in;
	dates.forEach((date) => {
		if (!context && typeof date === "object") context = constructFrom.bind(null, date);
		const date_ = toDate(date, context);
		if (!result || result > date_ || isNaN(+date_)) result = date_;
	});
	return constructFrom(context, result || NaN);
});
/** @line 33 */
(function rr(r, t) {
	let e,
		o = t?.in;
	return (
		r.forEach((n) => {
			!o && typeof n == "object" && (o = m.bind(null, n));
			let a = i(n, o);
			(!e || e > a || isNaN(+a)) && (e = a);
		}),
		m(o, e || NaN)
	);
});
/** @line 33 */
(function q(t, e) {
	let n,
		r = e?.in;
	return (
		t.forEach((t) => {
			r || "object" != typeof t || (r = o.bind(null, t));
			let e = u(t, r);
			(!n || n > e || isNaN(+e)) && (n = e);
		}),
		o(r, n || 0 / 0)
	);
});
/** @line 37 */
(date) => {
	if (!context && typeof date === "object") context = constructFrom.bind(null, date);
	const date_ = toDate(date, context);
	if (!result || result > date_ || isNaN(+date_)) result = date_;
};
/** @line 37 */
(n) => {
	!o && typeof n == "object" && (o = m.bind(null, n));
	let a = i(n, o);
	(!e || e > a || isNaN(+a)) && (e = a);
};
/** @line 37 */
(t) => {
	r || "object" != typeof t || (r = o.bind(null, t));
	let e = u(t, r);
	(!n || n > e || isNaN(+e)) && (n = e);
};
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/nextDay.js
 * @license MIT
 */
/** @line 32 */
(function nextDay(date, day, options) {
	let delta = day - getDay(date, options);
	if (delta <= 0) delta += 7;
	return addDays(date, delta, options);
});
/** @line 32 */
(function L(r, t, e) {
	let o = t - pt(r, e);
	return (o <= 0 && (o += 7), _(r, o, e));
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse.js
 * @license MIT
 */
/** @line 345 */
(function parse(dateStr, formatStr, referenceDate, options) {
	const invalidDate = () => constructFrom(options?.in || referenceDate, NaN);
	const defaultOptions2 = getDefaultOptions2();
	const locale = options?.locale ?? defaultOptions2.locale ?? enUS;
	const firstWeekContainsDate =
		options?.firstWeekContainsDate ??
		options?.locale?.options?.firstWeekContainsDate ??
		defaultOptions2.firstWeekContainsDate ??
		defaultOptions2.locale?.options?.firstWeekContainsDate ??
		1;
	const weekStartsOn =
		options?.weekStartsOn ??
		options?.locale?.options?.weekStartsOn ??
		defaultOptions2.weekStartsOn ??
		defaultOptions2.locale?.options?.weekStartsOn ??
		0;
	if (!formatStr) return dateStr ? invalidDate() : toDate(referenceDate, options?.in);
	const subFnOptions = {
		firstWeekContainsDate,
		weekStartsOn,
		locale,
	};
	const setters = [new DateTimezoneSetter(options?.in, referenceDate)];
	const tokens = formatStr
		.match(longFormattingTokensRegExp2)
		.map((substring) => {
			const firstCharacter = substring[0];
			if (firstCharacter in longFormatters) {
				const longFormatter = longFormatters[firstCharacter];
				return longFormatter(substring, locale.formatLong);
			}
			return substring;
		})
		.join("")
		.match(formattingTokensRegExp2);
	const usedTokens = [];
	for (let token of tokens) {
		if (!options?.useAdditionalWeekYearTokens && isProtectedWeekYearToken(token)) {
			warnOrThrowProtectedError(token, formatStr, dateStr);
		}
		if (!options?.useAdditionalDayOfYearTokens && isProtectedDayOfYearToken(token)) {
			warnOrThrowProtectedError(token, formatStr, dateStr);
		}
		const firstCharacter = token[0];
		const parser = parsers[firstCharacter];
		if (parser) {
			const { incompatibleTokens } = parser;
			if (Array.isArray(incompatibleTokens)) {
				const incompatibleToken = usedTokens.find(
					(usedToken) =>
						incompatibleTokens.includes(usedToken.token) || usedToken.token === firstCharacter,
				);
				if (incompatibleToken) {
					throw new RangeError(
						`The format string mustn't contain \`${incompatibleToken.fullToken}\` and \`${token}\` at the same time`,
					);
				}
			} else if (parser.incompatibleTokens === "*" && usedTokens.length > 0) {
				throw new RangeError(
					`The format string mustn't contain \`${token}\` and any other token at the same time`,
				);
			}
			usedTokens.push({ token: firstCharacter, fullToken: token });
			const parseResult = parser.run(dateStr, token, locale.match, subFnOptions);
			if (!parseResult) {
				return invalidDate();
			}
			setters.push(parseResult.setter);
			dateStr = parseResult.rest;
		} else {
			if (firstCharacter.match(unescapedLatinCharacterRegExp2)) {
				throw new RangeError(
					"Format string contains an unescaped latin alphabet character `" + firstCharacter + "`",
				);
			}
			if (token === "''") {
				token = "'";
			} else if (firstCharacter === "'") {
				token = cleanEscapedString2(token);
			}
			if (dateStr.indexOf(token) === 0) {
				dateStr = dateStr.slice(token.length);
			} else {
				return invalidDate();
			}
		}
	}
	if (dateStr.length > 0 && notWhitespaceRegExp.test(dateStr)) {
		return invalidDate();
	}
	const uniquePrioritySetters = setters
		.map((setter) => setter.priority)
		.sort((a, b) => b - a)
		.filter((priority, index, array) => array.indexOf(priority) === index)
		.map((priority) =>
			setters
				.filter((setter) => setter.priority === priority)
				.sort((a, b) => b.subPriority - a.subPriority),
		)
		.map((setterArray) => setterArray[0]);
	let date = toDate(referenceDate, options?.in);
	if (isNaN(+date)) return invalidDate();
	const flags = {};
	for (const setter of uniquePrioritySetters) {
		if (!setter.validate(date, subFnOptions)) {
			return invalidDate();
		}
		const result = setter.set(date, flags, subFnOptions);
		if (Array.isArray(result)) {
			date = result[0];
			Object.assign(flags, result[1]);
		} else {
			date = result;
		}
	}
	return date;
});
/** @line 345 */
(function Yr(r, t, e, o) {
	let n = () => m(o?.in || e, NaN),
		a = yr(),
		s = o?.locale ?? a.locale ?? $,
		f =
			o?.firstWeekContainsDate ??
			o?.locale?.options?.firstWeekContainsDate ??
			a.firstWeekContainsDate ??
			a.locale?.options?.firstWeekContainsDate ??
			1,
		u =
			o?.weekStartsOn ??
			o?.locale?.options?.weekStartsOn ??
			a.weekStartsOn ??
			a.locale?.options?.weekStartsOn ??
			0;
	if (!t) return r ? n() : i(e, o?.in);
	let c = { firstWeekContainsDate: f, weekStartsOn: u, locale: s },
		p = [new oe(o?.in, e)],
		h = t
			.match(xa)
			.map((g) => {
				let W = g[0];
				if (W in It) {
					let V = It[W];
					return V(g, s.formatLong);
				}
				return g;
			})
			.join("")
			.match(la),
		D = [];
	for (let g of h) {
		(!o?.useAdditionalWeekYearTokens && te(g) && zt(g, t, r),
			!o?.useAdditionalDayOfYearTokens && Kt(g) && zt(g, t, r));
		let W = g[0],
			V = Ir[W];
		if (V) {
			let { incompatibleTokens: Lr } = V;
			if (Array.isArray(Lr)) {
				let zr = D.find((Qr) => Lr.includes(Qr.token) || Qr.token === W);
				if (zr)
					throw new RangeError(
						`The format string mustn't contain \`${zr.fullToken}\` and \`${g}\` at the same time`,
					);
			} else if (V.incompatibleTokens === "*" && D.length > 0)
				throw new RangeError(
					`The format string mustn't contain \`${g}\` and any other token at the same time`,
				);
			D.push({ token: W, fullToken: g });
			let Re = V.run(r, g, s.match, c);
			if (!Re) return n();
			(p.push(Re.setter), (r = Re.rest));
		} else {
			if (W.match(ya))
				throw new RangeError(
					"Format string contains an unescaped latin alphabet character `" + W + "`",
				);
			if ((g === "''" ? (g = "'") : W === "'" && (g = wa(g)), r.indexOf(g) === 0))
				r = r.slice(g.length);
			else return n();
		}
	}
	if (r.length > 0 && Da.test(r)) return n();
	let Y = p
			.map((g) => g.priority)
			.sort((g, W) => W - g)
			.filter((g, W, V) => V.indexOf(g) === W)
			.map((g) => p.filter((W) => W.priority === g).sort((W, V) => V.subPriority - W.subPriority))
			.map((g) => g[0]),
		b = i(e, o?.in);
	if (isNaN(+b)) return n();
	let T = {};
	for (let g of Y) {
		if (!g.validate(b, c)) return n();
		let W = g.set(b, T, c);
		Array.isArray(W) ? ((b = W[0]), Object.assign(T, W[1])) : (b = W);
	}
	return b;
});
/** @line 379 */
(substring) => {
	const firstCharacter = substring[0];
	if (firstCharacter in longFormatters) {
		const longFormatter = longFormatters[firstCharacter];
		return longFormatter(substring, locale.formatLong);
	}
	return substring;
};
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/Parser.js
 * @license MIT
 */
/** @line 4 */
({
	method(dateString, token, match2, options) {
		const result = this.parse(dateString, token, match2, options);
		if (!result) {
			return null;
		}
		return {
			setter: new ValueSetter(
				result.value,
				this.validate,
				this.set,
				this.priority,
				this.subPriority,
			),
			rest: result.rest,
		};
	},
});
/** @line 4 */
({
	method(t, e, o, n) {
		let a = this.parse(t, e, o, n);
		return a
			? {
					setter: new re(a.value, this.validate, this.set, this.priority, this.subPriority),
					rest: a.rest,
				}
			: null;
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/Setter.js
 * @license MIT
 */
/** @line 15 */
(class extends Object {
	constructor(value, validateValue, setValue, priority, subPriority) {
		super();
		this.value = value;
		this.validateValue = validateValue;
		this.setValue = setValue;
		this.priority = priority;
		if (subPriority) {
			this.subPriority = subPriority;
		}
	}
});
/** @line 15 */
(class extends Object {
	constructor(t, e, o, n, a) {
		(super(),
			(this.value = t),
			(this.validateValue = e),
			(this.setValue = o),
			(this.priority = n),
			a && (this.subPriority = a));
	}
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/AMPMMidnightParser.js
 * @license MIT
 */
/** @line 8 */
({
	method(dateString, token, match2) {
		switch (token) {
			case "b":
			case "bb":
			case "bbb":
				return (
					match2.dayPeriod(dateString, {
						width: "abbreviated",
						context: "formatting",
					}) ||
					match2.dayPeriod(dateString, {
						width: "narrow",
						context: "formatting",
					})
				);
			case "bbbbb":
				return match2.dayPeriod(dateString, {
					width: "narrow",
					context: "formatting",
				});
			case "bbbb":
			default:
				return (
					match2.dayPeriod(dateString, {
						width: "wide",
						context: "formatting",
					}) ||
					match2.dayPeriod(dateString, {
						width: "abbreviated",
						context: "formatting",
					}) ||
					match2.dayPeriod(dateString, {
						width: "narrow",
						context: "formatting",
					})
				);
		}
	},
});
/** @line 8 */
({
	method(t, e, o) {
		switch (e) {
			case "b":
			case "bb":
			case "bbb":
				return (
					o.dayPeriod(t, { width: "abbreviated", context: "formatting" }) ||
					o.dayPeriod(t, { width: "narrow", context: "formatting" })
				);
			case "bbbbb":
				return o.dayPeriod(t, { width: "narrow", context: "formatting" });
			default:
				return (
					o.dayPeriod(t, { width: "wide", context: "formatting" }) ||
					o.dayPeriod(t, { width: "abbreviated", context: "formatting" }) ||
					o.dayPeriod(t, { width: "narrow", context: "formatting" })
				);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/AMPMParser.js
 * @license MIT
 */
/** @line 8 */
({
	method(dateString, token, match2) {
		switch (token) {
			case "a":
			case "aa":
			case "aaa":
				return (
					match2.dayPeriod(dateString, {
						width: "abbreviated",
						context: "formatting",
					}) ||
					match2.dayPeriod(dateString, {
						width: "narrow",
						context: "formatting",
					})
				);
			case "aaaaa":
				return match2.dayPeriod(dateString, {
					width: "narrow",
					context: "formatting",
				});
			case "aaaa":
			default:
				return (
					match2.dayPeriod(dateString, {
						width: "wide",
						context: "formatting",
					}) ||
					match2.dayPeriod(dateString, {
						width: "abbreviated",
						context: "formatting",
					}) ||
					match2.dayPeriod(dateString, {
						width: "narrow",
						context: "formatting",
					})
				);
		}
	},
});
/** @line 8 */
({
	method(t, e, o) {
		switch (e) {
			case "a":
			case "aa":
			case "aaa":
				return (
					o.dayPeriod(t, { width: "abbreviated", context: "formatting" }) ||
					o.dayPeriod(t, { width: "narrow", context: "formatting" })
				);
			case "aaaaa":
				return o.dayPeriod(t, { width: "narrow", context: "formatting" });
			default:
				return (
					o.dayPeriod(t, { width: "wide", context: "formatting" }) ||
					o.dayPeriod(t, { width: "abbreviated", context: "formatting" }) ||
					o.dayPeriod(t, { width: "narrow", context: "formatting" })
				);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/DateParser.js
 * @license MIT
 */
/** @line 20 */
({
	method(dateString, token, match2) {
		switch (token) {
			case "d":
				return parseNumericPattern(numericPatterns.date, dateString);
			case "do":
				return match2.ordinalNumber(dateString, { unit: "date" });
			default:
				return parseNDigits(token.length, dateString);
		}
	},
});
/** @line 20 */
({
	method(t, e, n) {
		switch (e) {
			case "d":
				return nk(ne, t);
			case "do":
				return n.ordinalNumber(t, { unit: "date" });
			default:
				return nY(e.length, t);
		}
	},
});
/** @line 31 */
({
	method(date, value) {
		const year = date.getFullYear();
		const isLeapYear2 = isLeapYearIndex(year);
		const month = date.getMonth();
		if (isLeapYear2) {
			return value >= 1 && value <= DAYS_IN_MONTH_LEAP_YEAR[month];
		} else {
			return value >= 1 && value <= DAYS_IN_MONTH[month];
		}
	},
});
/** @line 31 */
({
	method(t, e) {
		let o = t.getFullYear(),
			n = se(o),
			a = t.getMonth();
		return n ? e >= 1 && e <= da[a] : e >= 1 && e <= pa[a];
	},
});
/** @line 31 */
({
	method(t, e) {
		let n = nW(t.getFullYear()),
			r = t.getMonth();
		return n ? e >= 1 && e <= nG[r] : e >= 1 && e <= nB[r];
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/DayOfYearParser.js
 * @license MIT
 */
/** @line 15 */
({
	method(dateString, token, match2) {
		switch (token) {
			case "D":
			case "DD":
				return parseNumericPattern(numericPatterns.dayOfYear, dateString);
			case "Do":
				return match2.ordinalNumber(dateString, { unit: "date" });
			default:
				return parseNDigits(token.length, dateString);
		}
	},
});
/** @line 15 */
({
	method(t, e, n) {
		switch (e) {
			case "D":
			case "DD":
				return nk(nn, t);
			case "Do":
				return n.ordinalNumber(t, { unit: "date" });
			default:
				return nY(e.length, t);
		}
	},
});
/** @line 27 */
({
	method(date, value) {
		const year = date.getFullYear();
		const isLeapYear2 = isLeapYearIndex(year);
		if (isLeapYear2) {
			return value >= 1 && value <= 366;
		} else {
			return value >= 1 && value <= 365;
		}
	},
});
/** @line 27 */
({
	method(t, e) {
		let o = t.getFullYear();
		return se(o) ? e >= 1 && e <= 366 : e >= 1 && e <= 365;
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/DayParser.js
 * @license MIT
 */
/** @line 8 */
({
	method(dateString, token, match2) {
		switch (token) {
			// Tue
			case "E":
			case "EE":
			case "EEE":
				return (
					match2.day(dateString, {
						width: "abbreviated",
						context: "formatting",
					}) ||
					match2.day(dateString, { width: "short", context: "formatting" }) ||
					match2.day(dateString, { width: "narrow", context: "formatting" })
				);
			// T
			case "EEEEE":
				return match2.day(dateString, {
					width: "narrow",
					context: "formatting",
				});
			// Tu
			case "EEEEEE":
				return (
					match2.day(dateString, { width: "short", context: "formatting" }) ||
					match2.day(dateString, { width: "narrow", context: "formatting" })
				);
			// Tuesday
			case "EEEE":
			default:
				return (
					match2.day(dateString, { width: "wide", context: "formatting" }) ||
					match2.day(dateString, {
						width: "abbreviated",
						context: "formatting",
					}) ||
					match2.day(dateString, { width: "short", context: "formatting" }) ||
					match2.day(dateString, { width: "narrow", context: "formatting" })
				);
		}
	},
});
/** @line 8 */
({
	method(t, e, o) {
		switch (e) {
			case "E":
			case "EE":
			case "EEE":
				return (
					o.day(t, { width: "abbreviated", context: "formatting" }) ||
					o.day(t, { width: "short", context: "formatting" }) ||
					o.day(t, { width: "narrow", context: "formatting" })
				);
			case "EEEEE":
				return o.day(t, { width: "narrow", context: "formatting" });
			case "EEEEEE":
				return (
					o.day(t, { width: "short", context: "formatting" }) ||
					o.day(t, { width: "narrow", context: "formatting" })
				);
			default:
				return (
					o.day(t, { width: "wide", context: "formatting" }) ||
					o.day(t, { width: "abbreviated", context: "formatting" }) ||
					o.day(t, { width: "short", context: "formatting" }) ||
					o.day(t, { width: "narrow", context: "formatting" })
				);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/DayPeriodParser.js
 * @license MIT
 */
/** @line 9 */
({
	method(dateString, token, match2) {
		switch (token) {
			case "B":
			case "BB":
			case "BBB":
				return (
					match2.dayPeriod(dateString, {
						width: "abbreviated",
						context: "formatting",
					}) ||
					match2.dayPeriod(dateString, {
						width: "narrow",
						context: "formatting",
					})
				);
			case "BBBBB":
				return match2.dayPeriod(dateString, {
					width: "narrow",
					context: "formatting",
				});
			case "BBBB":
			default:
				return (
					match2.dayPeriod(dateString, {
						width: "wide",
						context: "formatting",
					}) ||
					match2.dayPeriod(dateString, {
						width: "abbreviated",
						context: "formatting",
					}) ||
					match2.dayPeriod(dateString, {
						width: "narrow",
						context: "formatting",
					})
				);
		}
	},
});
/** @line 9 */
({
	method(t, e, o) {
		switch (e) {
			case "B":
			case "BB":
			case "BBB":
				return (
					o.dayPeriod(t, { width: "abbreviated", context: "formatting" }) ||
					o.dayPeriod(t, { width: "narrow", context: "formatting" })
				);
			case "BBBBB":
				return o.dayPeriod(t, { width: "narrow", context: "formatting" });
			default:
				return (
					o.dayPeriod(t, { width: "wide", context: "formatting" }) ||
					o.dayPeriod(t, { width: "abbreviated", context: "formatting" }) ||
					o.dayPeriod(t, { width: "narrow", context: "formatting" })
				);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/EraParser.js
 * @license MIT
 */
/** @line 6 */
({
	method(dateString, token, match2) {
		switch (token) {
			// AD, BC
			case "G":
			case "GG":
			case "GGG":
				return (
					match2.era(dateString, { width: "abbreviated" }) ||
					match2.era(dateString, { width: "narrow" })
				);
			// A, B
			case "GGGGG":
				return match2.era(dateString, { width: "narrow" });
			// Anno Domini, Before Christ
			case "GGGG":
			default:
				return (
					match2.era(dateString, { width: "wide" }) ||
					match2.era(dateString, { width: "abbreviated" }) ||
					match2.era(dateString, { width: "narrow" })
				);
		}
	},
});
/** @line 6 */
({
	method(t, e, o) {
		switch (e) {
			case "G":
			case "GG":
			case "GGG":
				return o.era(t, { width: "abbreviated" }) || o.era(t, { width: "narrow" });
			case "GGGGG":
				return o.era(t, { width: "narrow" });
			default:
				return (
					o.era(t, { width: "wide" }) ||
					o.era(t, { width: "abbreviated" }) ||
					o.era(t, { width: "narrow" })
				);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/FractionOfSecondParser.js
 * @license MIT
 */
/** @line 8 */
({
	method(dateString, token) {
		const valueCallback = (value) => Math.trunc(value * Math.pow(10, -token.length + 3));
		return mapValue(parseNDigits(token.length, dateString), valueCallback);
	},
});
/** @line 8 */
({
	method(t, e) {
		return nT(nY(e.length, t), (t) => Math.trunc(t * Math.pow(10, -e.length + 3)));
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/Hour0To11Parser.js
 * @license MIT
 */
/** @line 9 */
({
	method(dateString, token, match2) {
		switch (token) {
			case "K":
				return parseNumericPattern(numericPatterns.hour11h, dateString);
			case "Ko":
				return match2.ordinalNumber(dateString, { unit: "hour" });
			default:
				return parseNDigits(token.length, dateString);
		}
	},
});
/** @line 9 */
({
	method(t, e, n) {
		switch (e) {
			case "K":
				return nk(no, t);
			case "Ko":
				return n.ordinalNumber(t, { unit: "hour" });
			default:
				return nY(e.length, t);
		}
	},
});
/** @line 24 */
({
	method(date, _flags, value) {
		const isPM = date.getHours() >= 12;
		if (isPM && value < 12) {
			date.setHours(value + 12, 0, 0, 0);
		} else {
			date.setHours(value, 0, 0, 0);
		}
		return date;
	},
});
/** @line 24 */
({
	method(t, e, o) {
		return (t.getHours() >= 12 && o < 12 ? t.setHours(o + 12, 0, 0, 0) : t.setHours(o, 0, 0, 0), t);
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/Hour0to23Parser.js
 * @license MIT
 */
/** @line 9 */
({
	method(dateString, token, match2) {
		switch (token) {
			case "H":
				return parseNumericPattern(numericPatterns.hour23h, dateString);
			case "Ho":
				return match2.ordinalNumber(dateString, { unit: "hour" });
			default:
				return parseNDigits(token.length, dateString);
		}
	},
});
/** @line 9 */
({
	method(t, e, n) {
		switch (e) {
			case "H":
				return nk(na, t);
			case "Ho":
				return n.ordinalNumber(t, { unit: "hour" });
			default:
				return nY(e.length, t);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/Hour1To24Parser.js
 * @license MIT
 */
/** @line 9 */
({
	method(dateString, token, match2) {
		switch (token) {
			case "k":
				return parseNumericPattern(numericPatterns.hour24h, dateString);
			case "ko":
				return match2.ordinalNumber(dateString, { unit: "hour" });
			default:
				return parseNDigits(token.length, dateString);
		}
	},
});
/** @line 9 */
({
	method(t, e, n) {
		switch (e) {
			case "k":
				return nk(ni, t);
			case "ko":
				return n.ordinalNumber(t, { unit: "hour" });
			default:
				return nY(e.length, t);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/Hour1to12Parser.js
 * @license MIT
 */
/** @line 9 */
({
	method(dateString, token, match2) {
		switch (token) {
			case "h":
				return parseNumericPattern(numericPatterns.hour12h, dateString);
			case "ho":
				return match2.ordinalNumber(dateString, { unit: "hour" });
			default:
				return parseNDigits(token.length, dateString);
		}
	},
});
/** @line 9 */
({
	method(t, e, n) {
		switch (e) {
			case "h":
				return nk(nu, t);
			case "ho":
				return n.ordinalNumber(t, { unit: "hour" });
			default:
				return nY(e.length, t);
		}
	},
});
/** @line 24 */
({
	method(date, _flags, value) {
		const isPM = date.getHours() >= 12;
		if (isPM && value < 12) {
			date.setHours(value + 12, 0, 0, 0);
		} else if (!isPM && value === 12) {
			date.setHours(0, 0, 0, 0);
		} else {
			date.setHours(value, 0, 0, 0);
		}
		return date;
	},
});
/** @line 24 */
({
	method(t, e, o) {
		let n = t.getHours() >= 12;
		return (
			n && o < 12
				? t.setHours(o + 12, 0, 0, 0)
				: !n && o === 12
					? t.setHours(0, 0, 0, 0)
					: t.setHours(o, 0, 0, 0),
			t
		);
	},
});
/** @line 24 */
({
	method(t, e, n) {
		let r = t.getHours() >= 12;
		return (
			r && n < 12
				? t.setHours(n + 12, 0, 0, 0)
				: r || 12 !== n
					? t.setHours(n, 0, 0, 0)
					: t.setHours(0, 0, 0, 0),
			t
		);
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/ISODayParser.js
 * @license MIT
 */
/** @line 10 */
({
	method(dateString, token, match2) {
		const valueCallback = (value) => {
			if (value === 0) {
				return 7;
			}
			return value;
		};
		switch (token) {
			// 2
			case "i":
			case "ii":
				return parseNDigits(token.length, dateString);
			// 2nd
			case "io":
				return match2.ordinalNumber(dateString, { unit: "day" });
			// Tue
			case "iii":
				return mapValue(
					match2.day(dateString, {
						width: "abbreviated",
						context: "formatting",
					}) ||
						match2.day(dateString, {
							width: "short",
							context: "formatting",
						}) ||
						match2.day(dateString, {
							width: "narrow",
							context: "formatting",
						}),
					valueCallback,
				);
			// T
			case "iiiii":
				return mapValue(
					match2.day(dateString, {
						width: "narrow",
						context: "formatting",
					}),
					valueCallback,
				);
			// Tu
			case "iiiiii":
				return mapValue(
					match2.day(dateString, {
						width: "short",
						context: "formatting",
					}) ||
						match2.day(dateString, {
							width: "narrow",
							context: "formatting",
						}),
					valueCallback,
				);
			// Tuesday
			case "iiii":
			default:
				return mapValue(
					match2.day(dateString, {
						width: "wide",
						context: "formatting",
					}) ||
						match2.day(dateString, {
							width: "abbreviated",
							context: "formatting",
						}) ||
						match2.day(dateString, {
							width: "short",
							context: "formatting",
						}) ||
						match2.day(dateString, {
							width: "narrow",
							context: "formatting",
						}),
					valueCallback,
				);
		}
	},
});
/** @line 10 */
({
	method(t, e, o) {
		let n = (a) => (a === 0 ? 7 : a);
		switch (e) {
			case "i":
			case "ii":
				return y(e.length, t);
			case "io":
				return o.ordinalNumber(t, { unit: "day" });
			case "iii":
				return I(
					o.day(t, { width: "abbreviated", context: "formatting" }) ||
						o.day(t, { width: "short", context: "formatting" }) ||
						o.day(t, { width: "narrow", context: "formatting" }),
					n,
				);
			case "iiiii":
				return I(o.day(t, { width: "narrow", context: "formatting" }), n);
			case "iiiiii":
				return I(
					o.day(t, { width: "short", context: "formatting" }) ||
						o.day(t, { width: "narrow", context: "formatting" }),
					n,
				);
			default:
				return I(
					o.day(t, { width: "wide", context: "formatting" }) ||
						o.day(t, { width: "abbreviated", context: "formatting" }) ||
						o.day(t, { width: "short", context: "formatting" }) ||
						o.day(t, { width: "narrow", context: "formatting" }),
					n,
				);
		}
	},
});
/** @line 10 */
({
	method(t, e, n) {
		let r = (t) => (0 === t ? 7 : t);
		switch (e) {
			case "i":
			case "ii":
				return nY(e.length, t);
			case "io":
				return n.ordinalNumber(t, { unit: "day" });
			case "iii":
				return nT(
					n.day(t, { width: "abbreviated", context: "formatting" }) ||
						n.day(t, { width: "short", context: "formatting" }) ||
						n.day(t, { width: "narrow", context: "formatting" }),
					r,
				);
			case "iiiii":
				return nT(n.day(t, { width: "narrow", context: "formatting" }), r);
			case "iiiiii":
				return nT(
					n.day(t, { width: "short", context: "formatting" }) ||
						n.day(t, { width: "narrow", context: "formatting" }),
					r,
				);
			default:
				return nT(
					n.day(t, { width: "wide", context: "formatting" }) ||
						n.day(t, { width: "abbreviated", context: "formatting" }) ||
						n.day(t, { width: "short", context: "formatting" }) ||
						n.day(t, { width: "narrow", context: "formatting" }),
					r,
				);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/ISOTimezoneParser.js
 * @license MIT
 */
/** @line 12 */
({
	method(dateString, token) {
		switch (token) {
			case "x":
				return parseTimezonePattern(timezonePatterns.basicOptionalMinutes, dateString);
			case "xx":
				return parseTimezonePattern(timezonePatterns.basic, dateString);
			case "xxxx":
				return parseTimezonePattern(timezonePatterns.basicOptionalSeconds, dateString);
			case "xxxxx":
				return parseTimezonePattern(timezonePatterns.extendedOptionalSeconds, dateString);
			case "xxx":
			default:
				return parseTimezonePattern(timezonePatterns.extended, dateString);
		}
	},
});
/** @line 12 */
({
	method(t, e) {
		switch (e) {
			case "x":
				return G(B.basicOptionalMinutes, t);
			case "xx":
				return G(B.basic, t);
			case "xxxx":
				return G(B.basicOptionalSeconds, t);
			case "xxxxx":
				return G(B.extendedOptionalSeconds, t);
			default:
				return G(B.extended, t);
		}
	},
});
/** @line 12 */
({
	method(t, e) {
		switch (e) {
			case "x":
				return nS(nb, t);
			case "xx":
				return nS(np, t);
			case "xxxx":
				return nS(nD, t);
			case "xxxxx":
				return nS(nv, t);
			default:
				return nS(nx, t);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/ISOTimezoneWithZParser.js
 * @license MIT
 */
/** @line 12 */
({
	method(dateString, token) {
		switch (token) {
			case "X":
				return parseTimezonePattern(timezonePatterns.basicOptionalMinutes, dateString);
			case "XX":
				return parseTimezonePattern(timezonePatterns.basic, dateString);
			case "XXXX":
				return parseTimezonePattern(timezonePatterns.basicOptionalSeconds, dateString);
			case "XXXXX":
				return parseTimezonePattern(timezonePatterns.extendedOptionalSeconds, dateString);
			case "XXX":
			default:
				return parseTimezonePattern(timezonePatterns.extended, dateString);
		}
	},
});
/** @line 12 */
({
	method(t, e) {
		switch (e) {
			case "X":
				return G(B.basicOptionalMinutes, t);
			case "XX":
				return G(B.basic, t);
			case "XXXX":
				return G(B.basicOptionalSeconds, t);
			case "XXXXX":
				return G(B.extendedOptionalSeconds, t);
			default:
				return G(B.extended, t);
		}
	},
});
/** @line 12 */
({
	method(t, e) {
		switch (e) {
			case "X":
				return nS(nb, t);
			case "XX":
				return nS(np, t);
			case "XXXX":
				return nS(nD, t);
			case "XXXXX":
				return nS(nv, t);
			default:
				return nS(nx, t);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/ISOWeekParser.js
 * @license MIT
 */
/** @line 12 */
({
	method(dateString, token, match2) {
		switch (token) {
			case "I":
				return parseNumericPattern(numericPatterns.week, dateString);
			case "Io":
				return match2.ordinalNumber(dateString, { unit: "week" });
			default:
				return parseNDigits(token.length, dateString);
		}
	},
});
/** @line 12 */
({
	method(t, e, n) {
		switch (e) {
			case "I":
				return nk(nr, t);
			case "Io":
				return n.ordinalNumber(t, { unit: "week" });
			default:
				return nY(e.length, t);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/ISOWeekYearParser.js
 * @license MIT
 */
/** @line 19 */
({
	method(date, _flags, value) {
		const firstWeekOfYear = constructFrom(date, 0);
		firstWeekOfYear.setFullYear(value, 0, 4);
		firstWeekOfYear.setHours(0, 0, 0, 0);
		return startOfISOWeek(firstWeekOfYear);
	},
});
/** @line 19 */
({
	method(t, e, o) {
		let n = m(t, 0);
		return (n.setFullYear(o, 0, 4), n.setHours(0, 0, 0, 0), F(n));
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/LocalDayParser.js
 * @license MIT
 */
/** @line 9 */
({
	method(dateString, token, match2, options) {
		const valueCallback = (value) => {
			const wholeWeekDays = Math.floor((value - 1) / 7) * 7;
			return ((value + options.weekStartsOn + 6) % 7) + wholeWeekDays;
		};
		switch (token) {
			// 3
			case "e":
			case "ee":
				return mapValue(parseNDigits(token.length, dateString), valueCallback);
			// 3rd
			case "eo":
				return mapValue(
					match2.ordinalNumber(dateString, {
						unit: "day",
					}),
					valueCallback,
				);
			// Tue
			case "eee":
				return (
					match2.day(dateString, {
						width: "abbreviated",
						context: "formatting",
					}) ||
					match2.day(dateString, { width: "short", context: "formatting" }) ||
					match2.day(dateString, { width: "narrow", context: "formatting" })
				);
			// T
			case "eeeee":
				return match2.day(dateString, {
					width: "narrow",
					context: "formatting",
				});
			// Tu
			case "eeeeee":
				return (
					match2.day(dateString, { width: "short", context: "formatting" }) ||
					match2.day(dateString, { width: "narrow", context: "formatting" })
				);
			// Tuesday
			case "eeee":
			default:
				return (
					match2.day(dateString, { width: "wide", context: "formatting" }) ||
					match2.day(dateString, {
						width: "abbreviated",
						context: "formatting",
					}) ||
					match2.day(dateString, { width: "short", context: "formatting" }) ||
					match2.day(dateString, { width: "narrow", context: "formatting" })
				);
		}
	},
});
/** @line 9 */
({
	method(t, e, o, n) {
		let a = (s) => {
			let f = Math.floor((s - 1) / 7) * 7;
			return ((s + n.weekStartsOn + 6) % 7) + f;
		};
		switch (e) {
			case "e":
			case "ee":
				return I(y(e.length, t), a);
			case "eo":
				return I(o.ordinalNumber(t, { unit: "day" }), a);
			case "eee":
				return (
					o.day(t, { width: "abbreviated", context: "formatting" }) ||
					o.day(t, { width: "short", context: "formatting" }) ||
					o.day(t, { width: "narrow", context: "formatting" })
				);
			case "eeeee":
				return o.day(t, { width: "narrow", context: "formatting" });
			case "eeeeee":
				return (
					o.day(t, { width: "short", context: "formatting" }) ||
					o.day(t, { width: "narrow", context: "formatting" })
				);
			default:
				return (
					o.day(t, { width: "wide", context: "formatting" }) ||
					o.day(t, { width: "abbreviated", context: "formatting" }) ||
					o.day(t, { width: "short", context: "formatting" }) ||
					o.day(t, { width: "narrow", context: "formatting" })
				);
		}
	},
});
/** @line 9 */
({
	method(t, e, n, r) {
		let a = (t) => {
			let e = 7 * Math.floor((t - 1) / 7);
			return ((t + r.weekStartsOn + 6) % 7) + e;
		};
		switch (e) {
			case "e":
			case "ee":
				return nT(nY(e.length, t), a);
			case "eo":
				return nT(n.ordinalNumber(t, { unit: "day" }), a);
			case "eee":
				return (
					n.day(t, { width: "abbreviated", context: "formatting" }) ||
					n.day(t, { width: "short", context: "formatting" }) ||
					n.day(t, { width: "narrow", context: "formatting" })
				);
			case "eeeee":
				return n.day(t, { width: "narrow", context: "formatting" });
			case "eeeeee":
				return (
					n.day(t, { width: "short", context: "formatting" }) ||
					n.day(t, { width: "narrow", context: "formatting" })
				);
			default:
				return (
					n.day(t, { width: "wide", context: "formatting" }) ||
					n.day(t, { width: "abbreviated", context: "formatting" }) ||
					n.day(t, { width: "short", context: "formatting" }) ||
					n.day(t, { width: "narrow", context: "formatting" })
				);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/LocalWeekParser.js
 * @license MIT
 */
/** @line 12 */
({
	method(dateString, token, match2) {
		switch (token) {
			case "w":
				return parseNumericPattern(numericPatterns.week, dateString);
			case "wo":
				return match2.ordinalNumber(dateString, { unit: "week" });
			default:
				return parseNDigits(token.length, dateString);
		}
	},
});
/** @line 12 */
({
	method(t, e, n) {
		switch (e) {
			case "w":
				return nk(nr, t);
			case "wo":
				return n.ordinalNumber(t, { unit: "week" });
			default:
				return nY(e.length, t);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/LocalWeekYearParser.js
 * @license MIT
 */
/** @line 12 */
({
	method(dateString, token, match2) {
		const valueCallback = (year) => ({
			year,
			isTwoDigitYear: token === "YY",
		});
		switch (token) {
			case "Y":
				return mapValue(parseNDigits(4, dateString), valueCallback);
			case "Yo":
				return mapValue(
					match2.ordinalNumber(dateString, {
						unit: "year",
					}),
					valueCallback,
				);
			default:
				return mapValue(parseNDigits(token.length, dateString), valueCallback);
		}
	},
});
/** @line 12 */
({
	method(t, e, n) {
		let r = (t) => ({ year: t, isTwoDigitYear: "YY" === e });
		switch (e) {
			case "Y":
				return nT(nY(4, t), r);
			case "Yo":
				return nT(n.ordinalNumber(t, { unit: "year" }), r);
			default:
				return nT(nY(e.length, t), r);
		}
	},
});
/** @line 37 */
({
	method(date, flags, value, options) {
		const currentYear = getWeekYear(date, options);
		if (value.isTwoDigitYear) {
			const normalizedTwoDigitYear = normalizeTwoDigitYear(value.year, currentYear);
			date.setFullYear(normalizedTwoDigitYear, 0, options.firstWeekContainsDate);
			date.setHours(0, 0, 0, 0);
			return startOfWeek(date, options);
		}
		const year = !("era" in flags) || flags.era === 1 ? value.year : 1 - value.year;
		date.setFullYear(year, 0, options.firstWeekContainsDate);
		date.setHours(0, 0, 0, 0);
		return startOfWeek(date, options);
	},
});
/** @line 37 */
({
	method(t, e, o, n) {
		let a = mt(t, n);
		if (o.isTwoDigitYear) {
			let f = ie(o.year, a);
			return (t.setFullYear(f, 0, n.firstWeekContainsDate), t.setHours(0, 0, 0, 0), N(t, n));
		}
		let s = !("era" in e) || e.era === 1 ? o.year : 1 - o.year;
		return (t.setFullYear(s, 0, n.firstWeekContainsDate), t.setHours(0, 0, 0, 0), N(t, n));
	},
});
/** @line 37 */
({
	method(t, e, n, r) {
		let a = tK(t, r);
		if (n.isTwoDigitYear) {
			let e = nF(n.year, a);
			return (t.setFullYear(e, 0, r.firstWeekContainsDate), t.setHours(0, 0, 0, 0), M(t, r));
		}
		let i = "era" in e && 1 !== e.era ? 1 - n.year : n.year;
		return (t.setFullYear(i, 0, r.firstWeekContainsDate), t.setHours(0, 0, 0, 0), M(t, r));
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/MinuteParser.js
 * @license MIT
 */
/** @line 9 */
({
	method(dateString, token, match2) {
		switch (token) {
			case "m":
				return parseNumericPattern(numericPatterns.minute, dateString);
			case "mo":
				return match2.ordinalNumber(dateString, { unit: "minute" });
			default:
				return parseNDigits(token.length, dateString);
		}
	},
});
/** @line 9 */
({
	method(t, e, n) {
		switch (e) {
			case "m":
				return nk(ns, t);
			case "mo":
				return n.ordinalNumber(t, { unit: "minute" });
			default:
				return nY(e.length, t);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/MonthParser.js
 * @license MIT
 */
/** @line 25 */
({
	method(dateString, token, match2) {
		const valueCallback = (value) => value - 1;
		switch (token) {
			// 1, 2, ..., 12
			case "M":
				return mapValue(parseNumericPattern(numericPatterns.month, dateString), valueCallback);
			// 01, 02, ..., 12
			case "MM":
				return mapValue(parseNDigits(2, dateString), valueCallback);
			// 1st, 2nd, ..., 12th
			case "Mo":
				return mapValue(
					match2.ordinalNumber(dateString, {
						unit: "month",
					}),
					valueCallback,
				);
			// Jan, Feb, ..., Dec
			case "MMM":
				return (
					match2.month(dateString, {
						width: "abbreviated",
						context: "formatting",
					}) || match2.month(dateString, { width: "narrow", context: "formatting" })
				);
			// J, F, ..., D
			case "MMMMM":
				return match2.month(dateString, {
					width: "narrow",
					context: "formatting",
				});
			// January, February, ..., December
			case "MMMM":
			default:
				return (
					match2.month(dateString, { width: "wide", context: "formatting" }) ||
					match2.month(dateString, {
						width: "abbreviated",
						context: "formatting",
					}) ||
					match2.month(dateString, { width: "narrow", context: "formatting" })
				);
		}
	},
});
/** @line 25 */
({
	method(t, e, o) {
		let n = (a) => a - 1;
		switch (e) {
			case "M":
				return I(M(O.month, t), n);
			case "MM":
				return I(y(2, t), n);
			case "Mo":
				return I(o.ordinalNumber(t, { unit: "month" }), n);
			case "MMM":
				return (
					o.month(t, { width: "abbreviated", context: "formatting" }) ||
					o.month(t, { width: "narrow", context: "formatting" })
				);
			case "MMMMM":
				return o.month(t, { width: "narrow", context: "formatting" });
			default:
				return (
					o.month(t, { width: "wide", context: "formatting" }) ||
					o.month(t, { width: "abbreviated", context: "formatting" }) ||
					o.month(t, { width: "narrow", context: "formatting" })
				);
		}
	},
});
/** @line 25 */
({
	method(t, e, n) {
		let r = (t) => t - 1;
		switch (e) {
			case "M":
				return nT(nk(nt, t), r);
			case "MM":
				return nT(nY(2, t), r);
			case "Mo":
				return nT(n.ordinalNumber(t, { unit: "month" }), r);
			case "MMM":
				return (
					n.month(t, { width: "abbreviated", context: "formatting" }) ||
					n.month(t, { width: "narrow", context: "formatting" })
				);
			case "MMMMM":
				return n.month(t, { width: "narrow", context: "formatting" });
			default:
				return (
					n.month(t, { width: "wide", context: "formatting" }) ||
					n.month(t, { width: "abbreviated", context: "formatting" }) ||
					n.month(t, { width: "narrow", context: "formatting" })
				);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/QuarterParser.js
 * @license MIT
 */
/** @line 8 */
({
	method(dateString, token, match2) {
		switch (token) {
			// 1, 2, 3, 4
			case "Q":
			case "QQ":
				return parseNDigits(token.length, dateString);
			// 1st, 2nd, 3rd, 4th
			case "Qo":
				return match2.ordinalNumber(dateString, { unit: "quarter" });
			// Q1, Q2, Q3, Q4
			case "QQQ":
				return (
					match2.quarter(dateString, {
						width: "abbreviated",
						context: "formatting",
					}) ||
					match2.quarter(dateString, {
						width: "narrow",
						context: "formatting",
					})
				);
			// 1, 2, 3, 4 (narrow quarter; could be not numerical)
			case "QQQQQ":
				return match2.quarter(dateString, {
					width: "narrow",
					context: "formatting",
				});
			// 1st quarter, 2nd quarter, ...
			case "QQQQ":
			default:
				return (
					match2.quarter(dateString, {
						width: "wide",
						context: "formatting",
					}) ||
					match2.quarter(dateString, {
						width: "abbreviated",
						context: "formatting",
					}) ||
					match2.quarter(dateString, {
						width: "narrow",
						context: "formatting",
					})
				);
		}
	},
});
/** @line 8 */
({
	method(t, e, o) {
		switch (e) {
			case "Q":
			case "QQ":
				return y(e.length, t);
			case "Qo":
				return o.ordinalNumber(t, { unit: "quarter" });
			case "QQQ":
				return (
					o.quarter(t, { width: "abbreviated", context: "formatting" }) ||
					o.quarter(t, { width: "narrow", context: "formatting" })
				);
			case "QQQQQ":
				return o.quarter(t, { width: "narrow", context: "formatting" });
			default:
				return (
					o.quarter(t, { width: "wide", context: "formatting" }) ||
					o.quarter(t, { width: "abbreviated", context: "formatting" }) ||
					o.quarter(t, { width: "narrow", context: "formatting" })
				);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/SecondParser.js
 * @license MIT
 */
/** @line 9 */
({
	method(dateString, token, match2) {
		switch (token) {
			case "s":
				return parseNumericPattern(numericPatterns.second, dateString);
			case "so":
				return match2.ordinalNumber(dateString, { unit: "second" });
			default:
				return parseNDigits(token.length, dateString);
		}
	},
});
/** @line 9 */
({
	method(t, e, n) {
		switch (e) {
			case "s":
				return nk(nl, t);
			case "so":
				return n.ordinalNumber(t, { unit: "second" });
			default:
				return nY(e.length, t);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/StandAloneLocalDayParser.js
 * @license MIT
 */
/** @line 10 */
({
	method(dateString, token, match2, options) {
		const valueCallback = (value) => {
			const wholeWeekDays = Math.floor((value - 1) / 7) * 7;
			return ((value + options.weekStartsOn + 6) % 7) + wholeWeekDays;
		};
		switch (token) {
			// 3
			case "c":
			case "cc":
				return mapValue(parseNDigits(token.length, dateString), valueCallback);
			// 3rd
			case "co":
				return mapValue(
					match2.ordinalNumber(dateString, {
						unit: "day",
					}),
					valueCallback,
				);
			// Tue
			case "ccc":
				return (
					match2.day(dateString, {
						width: "abbreviated",
						context: "standalone",
					}) ||
					match2.day(dateString, { width: "short", context: "standalone" }) ||
					match2.day(dateString, { width: "narrow", context: "standalone" })
				);
			// T
			case "ccccc":
				return match2.day(dateString, {
					width: "narrow",
					context: "standalone",
				});
			// Tu
			case "cccccc":
				return (
					match2.day(dateString, { width: "short", context: "standalone" }) ||
					match2.day(dateString, { width: "narrow", context: "standalone" })
				);
			// Tuesday
			case "cccc":
			default:
				return (
					match2.day(dateString, { width: "wide", context: "standalone" }) ||
					match2.day(dateString, {
						width: "abbreviated",
						context: "standalone",
					}) ||
					match2.day(dateString, { width: "short", context: "standalone" }) ||
					match2.day(dateString, { width: "narrow", context: "standalone" })
				);
		}
	},
});
/** @line 10 */
({
	method(t, e, o, n) {
		let a = (s) => {
			let f = Math.floor((s - 1) / 7) * 7;
			return ((s + n.weekStartsOn + 6) % 7) + f;
		};
		switch (e) {
			case "c":
			case "cc":
				return I(y(e.length, t), a);
			case "co":
				return I(o.ordinalNumber(t, { unit: "day" }), a);
			case "ccc":
				return (
					o.day(t, { width: "abbreviated", context: "standalone" }) ||
					o.day(t, { width: "short", context: "standalone" }) ||
					o.day(t, { width: "narrow", context: "standalone" })
				);
			case "ccccc":
				return o.day(t, { width: "narrow", context: "standalone" });
			case "cccccc":
				return (
					o.day(t, { width: "short", context: "standalone" }) ||
					o.day(t, { width: "narrow", context: "standalone" })
				);
			default:
				return (
					o.day(t, { width: "wide", context: "standalone" }) ||
					o.day(t, { width: "abbreviated", context: "standalone" }) ||
					o.day(t, { width: "short", context: "standalone" }) ||
					o.day(t, { width: "narrow", context: "standalone" })
				);
		}
	},
});
/** @line 10 */
({
	method(t, e, n, r) {
		let a = (t) => {
			let e = 7 * Math.floor((t - 1) / 7);
			return ((t + r.weekStartsOn + 6) % 7) + e;
		};
		switch (e) {
			case "c":
			case "cc":
				return nT(nY(e.length, t), a);
			case "co":
				return nT(n.ordinalNumber(t, { unit: "day" }), a);
			case "ccc":
				return (
					n.day(t, { width: "abbreviated", context: "standalone" }) ||
					n.day(t, { width: "short", context: "standalone" }) ||
					n.day(t, { width: "narrow", context: "standalone" })
				);
			case "ccccc":
				return n.day(t, { width: "narrow", context: "standalone" });
			case "cccccc":
				return (
					n.day(t, { width: "short", context: "standalone" }) ||
					n.day(t, { width: "narrow", context: "standalone" })
				);
			default:
				return (
					n.day(t, { width: "wide", context: "standalone" }) ||
					n.day(t, { width: "abbreviated", context: "standalone" }) ||
					n.day(t, { width: "short", context: "standalone" }) ||
					n.day(t, { width: "narrow", context: "standalone" })
				);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/StandAloneMonthParser.js
 * @license MIT
 */
/** @line 9 */
({
	method(dateString, token, match2) {
		const valueCallback = (value) => value - 1;
		switch (token) {
			// 1, 2, ..., 12
			case "L":
				return mapValue(parseNumericPattern(numericPatterns.month, dateString), valueCallback);
			// 01, 02, ..., 12
			case "LL":
				return mapValue(parseNDigits(2, dateString), valueCallback);
			// 1st, 2nd, ..., 12th
			case "Lo":
				return mapValue(
					match2.ordinalNumber(dateString, {
						unit: "month",
					}),
					valueCallback,
				);
			// Jan, Feb, ..., Dec
			case "LLL":
				return (
					match2.month(dateString, {
						width: "abbreviated",
						context: "standalone",
					}) || match2.month(dateString, { width: "narrow", context: "standalone" })
				);
			// J, F, ..., D
			case "LLLLL":
				return match2.month(dateString, {
					width: "narrow",
					context: "standalone",
				});
			// January, February, ..., December
			case "LLLL":
			default:
				return (
					match2.month(dateString, { width: "wide", context: "standalone" }) ||
					match2.month(dateString, {
						width: "abbreviated",
						context: "standalone",
					}) ||
					match2.month(dateString, { width: "narrow", context: "standalone" })
				);
		}
	},
});
/** @line 9 */
({
	method(t, e, o) {
		let n = (a) => a - 1;
		switch (e) {
			case "L":
				return I(M(O.month, t), n);
			case "LL":
				return I(y(2, t), n);
			case "Lo":
				return I(o.ordinalNumber(t, { unit: "month" }), n);
			case "LLL":
				return (
					o.month(t, { width: "abbreviated", context: "standalone" }) ||
					o.month(t, { width: "narrow", context: "standalone" })
				);
			case "LLLLL":
				return o.month(t, { width: "narrow", context: "standalone" });
			default:
				return (
					o.month(t, { width: "wide", context: "standalone" }) ||
					o.month(t, { width: "abbreviated", context: "standalone" }) ||
					o.month(t, { width: "narrow", context: "standalone" })
				);
		}
	},
});
/** @line 9 */
({
	method(t, e, n) {
		let r = (t) => t - 1;
		switch (e) {
			case "L":
				return nT(nk(nt, t), r);
			case "LL":
				return nT(nY(2, t), r);
			case "Lo":
				return nT(n.ordinalNumber(t, { unit: "month" }), r);
			case "LLL":
				return (
					n.month(t, { width: "abbreviated", context: "standalone" }) ||
					n.month(t, { width: "narrow", context: "standalone" })
				);
			case "LLLLL":
				return n.month(t, { width: "narrow", context: "standalone" });
			default:
				return (
					n.month(t, { width: "wide", context: "standalone" }) ||
					n.month(t, { width: "abbreviated", context: "standalone" }) ||
					n.month(t, { width: "narrow", context: "standalone" })
				);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/StandAloneQuarterParser.js
 * @license MIT
 */
/** @line 8 */
({
	method(dateString, token, match2) {
		switch (token) {
			// 1, 2, 3, 4
			case "q":
			case "qq":
				return parseNDigits(token.length, dateString);
			// 1st, 2nd, 3rd, 4th
			case "qo":
				return match2.ordinalNumber(dateString, { unit: "quarter" });
			// Q1, Q2, Q3, Q4
			case "qqq":
				return (
					match2.quarter(dateString, {
						width: "abbreviated",
						context: "standalone",
					}) ||
					match2.quarter(dateString, {
						width: "narrow",
						context: "standalone",
					})
				);
			// 1, 2, 3, 4 (narrow quarter; could be not numerical)
			case "qqqqq":
				return match2.quarter(dateString, {
					width: "narrow",
					context: "standalone",
				});
			// 1st quarter, 2nd quarter, ...
			case "qqqq":
			default:
				return (
					match2.quarter(dateString, {
						width: "wide",
						context: "standalone",
					}) ||
					match2.quarter(dateString, {
						width: "abbreviated",
						context: "standalone",
					}) ||
					match2.quarter(dateString, {
						width: "narrow",
						context: "standalone",
					})
				);
		}
	},
});
/** @line 8 */
({
	method(t, e, o) {
		switch (e) {
			case "q":
			case "qq":
				return y(e.length, t);
			case "qo":
				return o.ordinalNumber(t, { unit: "quarter" });
			case "qqq":
				return (
					o.quarter(t, { width: "abbreviated", context: "standalone" }) ||
					o.quarter(t, { width: "narrow", context: "standalone" })
				);
			case "qqqqq":
				return o.quarter(t, { width: "narrow", context: "standalone" });
			default:
				return (
					o.quarter(t, { width: "wide", context: "standalone" }) ||
					o.quarter(t, { width: "abbreviated", context: "standalone" }) ||
					o.quarter(t, { width: "narrow", context: "standalone" })
				);
		}
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/parsers/YearParser.js
 * @license MIT
 */
/** @line 17 */
({
	method(dateString, token, match2) {
		const valueCallback = (year) => ({
			year,
			isTwoDigitYear: token === "yy",
		});
		switch (token) {
			case "y":
				return mapValue(parseNDigits(4, dateString), valueCallback);
			case "yo":
				return mapValue(
					match2.ordinalNumber(dateString, {
						unit: "year",
					}),
					valueCallback,
				);
			default:
				return mapValue(parseNDigits(token.length, dateString), valueCallback);
		}
	},
});
/** @line 17 */
({
	method(t, e, n) {
		let r = (t) => ({ year: t, isTwoDigitYear: "yy" === e });
		switch (e) {
			case "y":
				return nT(nY(4, t), r);
			case "yo":
				return nT(n.ordinalNumber(t, { unit: "year" }), r);
			default:
				return nT(nY(e.length, t), r);
		}
	},
});
/** @line 42 */
({
	method(date, flags, value) {
		const currentYear = date.getFullYear();
		if (value.isTwoDigitYear) {
			const normalizedTwoDigitYear = normalizeTwoDigitYear(value.year, currentYear);
			date.setFullYear(normalizedTwoDigitYear, 0, 1);
			date.setHours(0, 0, 0, 0);
			return date;
		}
		const year = !("era" in flags) || flags.era === 1 ? value.year : 1 - value.year;
		date.setFullYear(year, 0, 1);
		date.setHours(0, 0, 0, 0);
		return date;
	},
});
/** @line 42 */
({
	method(t, e, o) {
		let n = t.getFullYear();
		if (o.isTwoDigitYear) {
			let s = ie(o.year, n);
			return (t.setFullYear(s, 0, 1), t.setHours(0, 0, 0, 0), t);
		}
		let a = !("era" in e) || e.era === 1 ? o.year : 1 - o.year;
		return (t.setFullYear(a, 0, 1), t.setHours(0, 0, 0, 0), t);
	},
});
/** @line 42 */
({
	method(t, e, n) {
		let r = t.getFullYear();
		if (n.isTwoDigitYear) {
			let e = nF(n.year, r);
			return (t.setFullYear(e, 0, 1), t.setHours(0, 0, 0, 0), t);
		}
		let a = "era" in e && 1 !== e.era ? 1 - n.year : n.year;
		return (t.setFullYear(a, 0, 1), t.setHours(0, 0, 0, 0), t);
	},
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parse/_lib/utils.js
 * @license MIT
 */
/** @line 20 */
(function parseNumericPattern(pattern, dateString) {
	const matchResult = dateString.match(pattern);
	if (!matchResult) {
		return null;
	}
	return {
		value: parseInt(matchResult[0], 10),
		rest: dateString.slice(matchResult[0].length),
	};
});
/** @line 20 */
(function M(r, t) {
	let e = t.match(r);
	return e ? { value: parseInt(e[0], 10), rest: t.slice(e[0].length) } : null;
});
/** @line 33 */
(function parseTimezonePattern(pattern, dateString) {
	const matchResult = dateString.match(pattern);
	if (!matchResult) {
		return null;
	}
	if (matchResult[0] === "Z") {
		return {
			value: 0,
			rest: dateString.slice(1),
		};
	}
	const sign = matchResult[1] === "+" ? 1 : -1;
	const hours = matchResult[2] ? parseInt(matchResult[2], 10) : 0;
	const minutes = matchResult[3] ? parseInt(matchResult[3], 10) : 0;
	const seconds = matchResult[5] ? parseInt(matchResult[5], 10) : 0;
	return {
		value:
			sign *
			(hours * millisecondsInHour +
				minutes * millisecondsInMinute +
				seconds * millisecondsInSecond),
		rest: dateString.slice(matchResult[0].length),
	};
});
/** @line 33 */
(function G(r, t) {
	let e = t.match(r);
	if (!e) return null;
	if (e[0] === "Z") return { value: 0, rest: t.slice(1) };
	let o = e[1] === "+" ? 1 : -1,
		n = e[2] ? parseInt(e[2], 10) : 0,
		a = e[3] ? parseInt(e[3], 10) : 0,
		s = e[5] ? parseInt(e[5], 10) : 0;
	return { value: o * (n * R + a * S + s * xt), rest: t.slice(e[0].length) };
});
/** @line 67 */
(function parseNDigits(n, dateString) {
	switch (n) {
		case 1:
			return parseNumericPattern(numericPatterns.singleDigit, dateString);
		case 2:
			return parseNumericPattern(numericPatterns.twoDigits, dateString);
		case 3:
			return parseNumericPattern(numericPatterns.threeDigits, dateString);
		case 4:
			return parseNumericPattern(numericPatterns.fourDigits, dateString);
		default:
			return parseNumericPattern(new RegExp("^\\d{1," + n + "}"), dateString);
	}
});
/** @line 67 */
(function nY(t, e) {
	switch (t) {
		case 1:
			return nk(nc, e);
		case 2:
			return nk(nd, e);
		case 3:
			return nk(nf, e);
		case 4:
			return nk(nh, e);
		default:
			return nk(RegExp("^\\d{1," + t + "}"), e);
	}
});
/** @line 82 */
(function parseNDigitsSigned(n, dateString) {
	switch (n) {
		case 1:
			return parseNumericPattern(numericPatterns.singleDigitSigned, dateString);
		case 2:
			return parseNumericPattern(numericPatterns.twoDigitsSigned, dateString);
		case 3:
			return parseNumericPattern(numericPatterns.threeDigitsSigned, dateString);
		case 4:
			return parseNumericPattern(numericPatterns.fourDigitsSigned, dateString);
		default:
			return parseNumericPattern(new RegExp("^-?\\d{1," + n + "}"), dateString);
	}
});
/** @line 82 */
(function nO(t, e) {
	switch (t) {
		case 1:
			return nk(ng, e);
		case 2:
			return nk(nw, e);
		case 3:
			return nk(ny, e);
		case 4:
			return nk(nM, e);
		default:
			return nk(RegExp("^-?\\d{1," + t + "}"), e);
	}
});
/** @line 97 */
(function dayPeriodEnumToHours(dayPeriod) {
	switch (dayPeriod) {
		case "morning":
			return 4;
		case "evening":
			return 17;
		case "pm":
		case "noon":
		case "afternoon":
			return 12;
		case "am":
		case "midnight":
		case "night":
		default:
			return 0;
	}
});
/** @line 115 */
(function normalizeTwoDigitYear(twoDigitYear, currentYear) {
	const isCommonEra = currentYear > 0;
	const absCurrentYear = isCommonEra ? currentYear : 1 - currentYear;
	let result;
	if (absCurrentYear <= 50) {
		result = twoDigitYear || 100;
	} else {
		const rangeEnd = absCurrentYear + 50;
		const rangeEndCentury = Math.trunc(rangeEnd / 100) * 100;
		const isPreviousCentury = twoDigitYear >= rangeEnd % 100;
		result = twoDigitYear + rangeEndCentury - (isPreviousCentury ? 100 : 0);
	}
	return isCommonEra ? result : 1 - result;
});
/** @line 115 */
(function ie(r, t) {
	let e = t > 0,
		o = e ? t : 1 - t,
		n;
	if (o <= 50) n = r || 100;
	else {
		let a = o + 50,
			s = Math.trunc(a / 100) * 100,
			f = r >= a % 100;
		n = r + s - (f ? 100 : 0);
	}
	return e ? n : 1 - n;
});
/** @line 115 */
(function nF(t, e) {
	let n,
		r = e > 0,
		a = r ? e : 1 - e;
	if (a <= 50) n = t || 100;
	else {
		let e = a + 50;
		n = t + 100 * Math.trunc(e / 100) - 100 * (t >= e % 100);
	}
	return r ? n : 1 - n;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parseISO.js
 * @license MIT
 */
/** @line 45 */
(function parseISO(argument, options) {
	const invalidDate = () => constructFrom(options?.in, NaN);
	const additionalDigits = options?.additionalDigits ?? 2;
	const dateStrings = splitDateString(argument);
	let date;
	if (dateStrings.date) {
		const parseYearResult = parseYear(dateStrings.date, additionalDigits);
		date = parseDate(parseYearResult.restDateString, parseYearResult.year);
	}
	if (!date || isNaN(+date)) return invalidDate();
	const timestamp = +date;
	let time = 0;
	let offset;
	if (dateStrings.time) {
		time = parseTime(dateStrings.time);
		if (isNaN(time)) return invalidDate();
	}
	if (dateStrings.timezone) {
		offset = parseTimezone(dateStrings.timezone);
		if (isNaN(offset)) return invalidDate();
	} else {
		const tmpDate = new Date(timestamp + time);
		const result = toDate(0, options?.in);
		result.setFullYear(tmpDate.getUTCFullYear(), tmpDate.getUTCMonth(), tmpDate.getUTCDate());
		result.setHours(
			tmpDate.getUTCHours(),
			tmpDate.getUTCMinutes(),
			tmpDate.getUTCSeconds(),
			tmpDate.getUTCMilliseconds(),
		);
		return result;
	}
	return toDate(timestamp + time + offset, options?.in);
});
/** @line 45 */
(function di(r, t) {
	let e = () => m(t?.in, NaN),
		o = t?.additionalDigits ?? 2,
		n = gi(r),
		a;
	if (n.date) {
		let c = Di(n.date, o);
		a = yi(c.restDateString, c.year);
	}
	if (!a || isNaN(+a)) return e();
	let s = +a,
		f = 0,
		u;
	if (n.time && ((f = wi(n.time)), isNaN(f))) return e();
	if (n.timezone) {
		if (((u = Mi(n.timezone)), isNaN(u))) return e();
	} else {
		let c = new Date(s + f),
			p = i(0, t?.in);
		return (
			p.setFullYear(c.getUTCFullYear(), c.getUTCMonth(), c.getUTCDate()),
			p.setHours(c.getUTCHours(), c.getUTCMinutes(), c.getUTCSeconds(), c.getUTCMilliseconds()),
			p
		);
	}
	return i(s + f + u, t?.in);
});
/** @line 103 */
(function splitDateString(dateString) {
	const dateStrings = {};
	const array = dateString.split(patterns.dateTimeDelimiter);
	let timeString;
	if (array.length > 2) {
		return dateStrings;
	}
	if (/:/.test(array[0])) {
		timeString = array[0];
	} else {
		dateStrings.date = array[0];
		timeString = array[1];
		if (patterns.timeZoneDelimiter.test(dateStrings.date)) {
			dateStrings.date = dateString.split(patterns.timeZoneDelimiter)[0];
			timeString = dateString.substr(dateStrings.date.length, dateString.length);
		}
	}
	if (timeString) {
		const token = patterns.timezone.exec(timeString);
		if (token) {
			dateStrings.time = timeString.replace(token[1], "");
			dateStrings.timezone = token[1];
		} else {
			dateStrings.time = timeString;
		}
	}
	return dateStrings;
});
/** @line 103 */
(function gi(r) {
	let t = {},
		e = r.split(Qe.dateTimeDelimiter),
		o;
	if (e.length > 2) return t;
	if (
		(/:/.test(e[0])
			? (o = e[0])
			: ((t.date = e[0]),
				(o = e[1]),
				Qe.timeZoneDelimiter.test(t.date) &&
					((t.date = r.split(Qe.timeZoneDelimiter)[0]), (o = r.substr(t.date.length, r.length)))),
		o)
	) {
		let n = Qe.timezone.exec(o);
		n ? ((t.time = o.replace(n[1], "")), (t.timezone = n[1])) : (t.time = o);
	}
	return t;
});
/** @line 141 */
(function parseYear(dateString, additionalDigits) {
	const regex = new RegExp(
		"^(?:(\\d{4}|[+-]\\d{" +
			(4 + additionalDigits) +
			"})|(\\d{2}|[+-]\\d{" +
			(2 + additionalDigits) +
			"})$)",
	);
	const captures = dateString.match(regex);
	if (!captures) return { year: NaN, restDateString: "" };
	const year = captures[1] ? parseInt(captures[1]) : null;
	const century = captures[2] ? parseInt(captures[2]) : null;
	return {
		year: century === null ? year : century * 100,
		restDateString: dateString.slice((captures[1] || captures[2]).length),
	};
});
/** @line 141 */
(function Di(r, t) {
	let e = new RegExp("^(?:(\\d{4}|[+-]\\d{" + (4 + t) + "})|(\\d{2}|[+-]\\d{" + (2 + t) + "})$)"),
		o = r.match(e);
	if (!o) return { year: NaN, restDateString: "" };
	let n = o[1] ? parseInt(o[1]) : null,
		a = o[2] ? parseInt(o[2]) : null;
	return { year: a === null ? n : a * 100, restDateString: r.slice((o[1] || o[2]).length) };
});
/** @line 164 */
(function parseDate(dateString, year) {
	if (year === null) return /* @__PURE__ */ new Date(NaN);
	const captures = dateString.match(dateRegex);
	if (!captures) return /* @__PURE__ */ new Date(NaN);
	const isWeekDate = !!captures[4];
	const dayOfYear = parseDateUnit(captures[1]);
	const month = parseDateUnit(captures[2]) - 1;
	const day = parseDateUnit(captures[3]);
	const week = parseDateUnit(captures[4]);
	const dayOfWeek = parseDateUnit(captures[5]) - 1;
	if (isWeekDate) {
		if (!validateWeekDate(year, week, dayOfWeek)) {
			return /* @__PURE__ */ new Date(NaN);
		}
		return dayOfISOWeekYear(year, week, dayOfWeek);
	} else {
		const date = /* @__PURE__ */ new Date(0);
		if (!validateDate(year, month, day) || !validateDayOfYearDate(year, dayOfYear)) {
			return /* @__PURE__ */ new Date(NaN);
		}
		date.setUTCFullYear(year, month, Math.max(dayOfYear, day));
		return date;
	}
});
/** @line 164 */
(function yi(r, t) {
	if (t === null) return new Date(NaN);
	let e = r.match(li);
	if (!e) return new Date(NaN);
	let o = !!e[4],
		n = Rt(e[1]),
		a = Rt(e[2]) - 1,
		s = Rt(e[3]),
		f = Rt(e[4]),
		u = Rt(e[5]) - 1;
	if (o) return Ii(t, f, u) ? Oi(t, f, u) : new Date(NaN);
	{
		let c = new Date(0);
		return !ki(t, a, s) || !Ti(t, n) ? new Date(NaN) : (c.setUTCFullYear(t, a, Math.max(n, s)), c);
	}
});
/** @line 201 */
(function parseTime(timeString) {
	const captures = timeString.match(timeRegex);
	if (!captures) return NaN;
	const hours = parseTimeUnit(captures[1]);
	const minutes = parseTimeUnit(captures[2]);
	const seconds = parseTimeUnit(captures[3]);
	if (!validateTime(hours, minutes, seconds)) {
		return NaN;
	}
	return hours * millisecondsInHour + minutes * millisecondsInMinute + seconds * 1e3;
});
/** @line 201 */
(function wi(r) {
	let t = r.match(xi);
	if (!t) return NaN;
	let e = Er(t[1]),
		o = Er(t[2]),
		n = Er(t[3]);
	return Yi(e, o, n) ? e * R + o * S + n * 1e3 : NaN;
});
/** @line 222 */
(function parseTimezone(timezoneString) {
	if (timezoneString === "Z") return 0;
	const captures = timezoneString.match(timezoneRegex);
	if (!captures) return 0;
	const sign = captures[1] === "+" ? -1 : 1;
	const hours = parseInt(captures[2]);
	const minutes = (captures[3] && parseInt(captures[3])) || 0;
	if (!validateTimezone(hours, minutes)) {
		return NaN;
	}
	return sign * (hours * millisecondsInHour + minutes * millisecondsInMinute);
});
/** @line 222 */
(function Mi(r) {
	if (r === "Z") return 0;
	let t = r.match(hi);
	if (!t) return 0;
	let e = t[1] === "+" ? -1 : 1,
		o = parseInt(t[2]),
		n = (t[3] && parseInt(t[3])) || 0;
	return Ni(o, n) ? e * (o * R + n * S) : NaN;
});
/** @line 239 */
(function dayOfISOWeekYear(isoWeekYear, week, day) {
	const date = /* @__PURE__ */ new Date(0);
	date.setUTCFullYear(isoWeekYear, 0, 4);
	const fourthOfJanuaryDay = date.getUTCDay() || 7;
	const diff = (week - 1) * 7 + day + 1 - fourthOfJanuaryDay;
	date.setUTCDate(date.getUTCDate() + diff);
	return date;
});
/** @line 239 */
(function Oi(r, t, e) {
	let o = new Date(0);
	o.setUTCFullYear(r, 0, 4);
	let n = o.getUTCDay() || 7,
		a = (t - 1) * 7 + e + 1 - n;
	return (o.setUTCDate(o.getUTCDate() + a), o);
});
/** @line 257 */
(function validateDate(year, month, date) {
	return (
		month >= 0 &&
		month <= 11 &&
		date >= 1 &&
		date <= (daysInMonths[month] || (isLeapYearIndex2(year) ? 29 : 28))
	);
});
/** @line 274 */
(function validateTime(hours, minutes, seconds) {
	if (hours === 24) {
		return minutes === 0 && seconds === 0;
	}
	return seconds >= 0 && seconds < 60 && minutes >= 0 && minutes < 60 && hours >= 0 && hours < 25;
});
/** @line 274 */
(function Yi(r, t, e) {
	return r === 24 ? t === 0 && e === 0 : e >= 0 && e < 60 && t >= 0 && t < 60 && r >= 0 && r < 25;
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/parseJSON.js
 * @license MIT
 */
/** @line 39 */
(function parseJSON(dateStr, options) {
	const parts = dateStr.match(
		/(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2}):(\d{2})(?:\.(\d{0,7}))?(?:Z|(.)(\d{2}):?(\d{2})?)?/,
	);
	if (!parts) return toDate(NaN, options?.in);
	return toDate(
		Date.UTC(
			+parts[1],
			+parts[2] - 1,
			+parts[3],
			+parts[4] - (+parts[9] || 0) * (parts[8] == "-" ? -1 : 1),
			+parts[5] - (+parts[10] || 0) * (parts[8] == "-" ? -1 : 1),
			+parts[6],
			+((parts[7] || "0") + "00").substring(0, 3),
		),
		options?.in,
	);
});
/** @line 39 */
(function Wi(r, t) {
	let e = r.match(
		/(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2}):(\d{2})(?:\.(\d{0,7}))?(?:Z|(.)(\d{2}):?(\d{2})?)?/,
	);
	return e
		? i(
				Date.UTC(
					+e[1],
					+e[2] - 1,
					+e[3],
					+e[4] - (+e[9] || 0) * (e[8] == "-" ? -1 : 1),
					+e[5] - (+e[10] || 0) * (e[8] == "-" ? -1 : 1),
					+e[6],
					+((e[7] || "0") + "00").substring(0, 3),
				),
				t?.in,
			)
		: i(NaN, t?.in);
});
/** @line 39 */
(function aM(t, e) {
	let n = t.match(
		/(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2}):(\d{2})(?:\.(\d{0,7}))?(?:Z|(.)(\d{2}):?(\d{2})?)?/,
	);
	return n
		? u(
				Date.UTC(
					+n[1],
					n[2] - 1,
					+n[3],
					n[4] - (+n[9] || 0) * ("-" == n[8] ? -1 : 1),
					n[5] - (+n[10] || 0) * ("-" == n[8] ? -1 : 1),
					+n[6],
					+((n[7] || "0") + "00").substring(0, 3),
				),
				e?.in,
			)
		: u(0 / 0, e?.in);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/previousDay.js
 * @license MIT
 */
/** @line 35 */
(function previousDay(date, day, options) {
	let delta = getDay(date, options) - day;
	if (delta <= 0) delta += 7;
	return subDays(date, delta, options);
});
/** @line 35 */
(function z(r, t, e) {
	let o = pt(r, e) - t;
	return (o <= 0 && (o += 7), lt(r, o, e));
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/roundToNearestHours.js
 * @license MIT
 */
/** @line 51 */
(function roundToNearestHours(date, options) {
	const nearestTo = options?.nearestTo ?? 1;
	if (nearestTo < 1 || nearestTo > 12) return constructFrom(options?.in || date, NaN);
	const date_ = toDate(date, options?.in);
	const fractionalMinutes = date_.getMinutes() / 60;
	const fractionalSeconds = date_.getSeconds() / 60 / 60;
	const fractionalMilliseconds = date_.getMilliseconds() / 1e3 / 60 / 60;
	const hours = date_.getHours() + fractionalMinutes + fractionalSeconds + fractionalMilliseconds;
	const method = options?.roundingMethod ?? "round";
	const roundingMethod = getRoundingMethod(method);
	const roundedHours = roundingMethod(hours / nearestTo) * nearestTo;
	date_.setHours(roundedHours, 0, 0, 0);
	return date_;
});
/** @line 51 */
(function Li(r, t) {
	let e = t?.nearestTo ?? 1;
	if (e < 1 || e > 12) return m(t?.in || r, NaN);
	let o = i(r, t?.in),
		n = o.getMinutes() / 60,
		a = o.getSeconds() / 60 / 60,
		s = o.getMilliseconds() / 1e3 / 60 / 60,
		f = o.getHours() + n + a + s,
		u = t?.roundingMethod ?? "round",
		p = C(u)(f / e) * e;
	return (o.setHours(p, 0, 0, 0), o);
});
/** @line 51 */
(function aH(t, e) {
	let n = e?.nearestTo ?? 1;
	if (n < 1 || n > 12) return o(e?.in || t, 0 / 0);
	let r = u(t, e?.in),
		a = r.getMinutes() / 60,
		i = r.getSeconds() / 60 / 60,
		s = r.getMilliseconds() / 1e3 / 60 / 60,
		l = r.getHours() + a + i + s,
		c = tn(e?.roundingMethod ?? "round")(l / n) * n;
	return (r.setHours(c, 0, 0, 0), r);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/roundToNearestMinutes.js
 * @license MIT
 */
/** @line 46 */
(function roundToNearestMinutes(date, options) {
	const nearestTo = options?.nearestTo ?? 1;
	if (nearestTo < 1 || nearestTo > 30) return constructFrom(date, NaN);
	const date_ = toDate(date, options?.in);
	const fractionalSeconds = date_.getSeconds() / 60;
	const fractionalMilliseconds = date_.getMilliseconds() / 1e3 / 60;
	const minutes = date_.getMinutes() + fractionalSeconds + fractionalMilliseconds;
	const method = options?.roundingMethod ?? "round";
	const roundingMethod = getRoundingMethod(method);
	const roundedMinutes = roundingMethod(minutes / nearestTo) * nearestTo;
	date_.setMinutes(roundedMinutes, 0, 0);
	return date_;
});
/** @line 46 */
(function zi(r, t) {
	let e = t?.nearestTo ?? 1;
	if (e < 1 || e > 30) return m(r, NaN);
	let o = i(r, t?.in),
		n = o.getSeconds() / 60,
		a = o.getMilliseconds() / 1e3 / 60,
		s = o.getMinutes() + n + a,
		f = t?.roundingMethod ?? "round",
		c = C(f)(s / e) * e;
	return (o.setMinutes(c, 0, 0), o);
});
/** @line 46 */
(function aF(t, e) {
	let n = e?.nearestTo ?? 1;
	if (n < 1 || n > 30) return o(t, 0 / 0);
	let r = u(t, e?.in),
		a = r.getSeconds() / 60,
		i = r.getMilliseconds() / 1e3 / 60,
		s = r.getMinutes() + a + i,
		l = tn(e?.roundingMethod ?? "round")(s / n) * n;
	return (r.setMinutes(l, 0, 0), r);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/set.js
 * @license MIT
 */
/** @line 43 */
(function set(date, values, options) {
	let _date = toDate(date, options?.in);
	if (isNaN(+_date)) return constructFrom(options?.in || date, NaN);
	if (values.year != null) _date.setFullYear(values.year);
	if (values.month != null) _date = setMonth(_date, values.month);
	if (values.date != null) _date.setDate(values.date);
	if (values.hours != null) _date.setHours(values.hours);
	if (values.minutes != null) _date.setMinutes(values.minutes);
	if (values.seconds != null) _date.setSeconds(values.seconds);
	if (values.milliseconds != null) _date.setMilliseconds(values.milliseconds);
	return _date;
});
/** @line 43 */
(function Xi(r, t, e) {
	let o = i(r, e?.in);
	return isNaN(+o)
		? m(e?.in || r, NaN)
		: (t.year != null && o.setFullYear(t.year),
			t.month != null && (o = $t(o, t.month)),
			t.date != null && o.setDate(t.date),
			t.hours != null && o.setHours(t.hours),
			t.minutes != null && o.setMinutes(t.minutes),
			t.seconds != null && o.setSeconds(t.seconds),
			t.milliseconds != null && o.setMilliseconds(t.milliseconds),
			o);
});
/** @line 43 */
(function aq(t, e, n) {
	let r = u(t, n?.in);
	return isNaN(+r)
		? o(n?.in || t, 0 / 0)
		: (null != e.year && r.setFullYear(e.year),
			null != e.month && (r = aP(r, e.month)),
			null != e.date && r.setDate(e.date),
			null != e.hours && r.setHours(e.hours),
			null != e.minutes && r.setMinutes(e.minutes),
			null != e.seconds && r.setSeconds(e.seconds),
			null != e.milliseconds && r.setMilliseconds(e.milliseconds),
			r);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/setDay.js
 * @license MIT
 */
/** @line 36 */
(function setDay(date, day, options) {
	const defaultOptions2 = getDefaultOptions();
	const weekStartsOn =
		options?.weekStartsOn ??
		options?.locale?.options?.weekStartsOn ??
		defaultOptions2.weekStartsOn ??
		defaultOptions2.locale?.options?.weekStartsOn ??
		0;
	const date_ = toDate(date, options?.in);
	const currentDay = date_.getDay();
	const remainder = day % 7;
	const dayIndex = (remainder + 7) % 7;
	const delta = 7 - weekStartsOn;
	const diff =
		day < 0 || day > 6
			? day - ((currentDay + delta) % 7)
			: ((dayIndex + delta) % 7) - ((currentDay + delta) % 7);
	return addDays(date_, diff, options);
});
/** @line 36 */
(function dt(r, t, e) {
	let o = k(),
		n =
			e?.weekStartsOn ??
			e?.locale?.options?.weekStartsOn ??
			o.weekStartsOn ??
			o.locale?.options?.weekStartsOn ??
			0,
		a = i(r, e?.in),
		s = a.getDay(),
		u = ((t % 7) + 7) % 7,
		c = 7 - n,
		p = t < 0 || t > 6 ? t - ((s + c) % 7) : ((u + c) % 7) - ((s + c) % 7);
	return _(a, p, e);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/setDefaultOptions.js
 * @license MIT
 */
/** @line 51 */
(function setDefaultOptions2(options) {
	const result = {};
	const defaultOptions2 = getDefaultOptions();
	for (const property in defaultOptions2) {
		if (Object.prototype.hasOwnProperty.call(defaultOptions2, property)) {
			result[property] = defaultOptions2[property];
		}
	}
	for (const property in options) {
		if (Object.prototype.hasOwnProperty.call(options, property)) {
			if (options[property] === void 0) {
				delete result[property];
			} else {
				result[property] = options[property];
			}
		}
	}
	setDefaultOptions(result);
});
/** @line 51 */
(function Gi(r) {
	let t = {},
		e = k();
	for (let o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
	for (let o in r)
		Object.prototype.hasOwnProperty.call(r, o) && (r[o] === void 0 ? delete t[o] : (t[o] = r[o]));
	Ar(t);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/setISODay.js
 * @license MIT
 */
/** @line 33 */
(function setISODay(date, day, options) {
	const date_ = toDate(date, options?.in);
	const currentDay = getISODay(date_, options);
	const diff = day - currentDay;
	return addDays(date_, diff, options);
});
/** @line 33 */
(function Tr(r, t, e) {
	let o = i(r, e?.in),
		n = wr(o, e),
		a = t - n;
	return _(o, a, e);
});
/** @line 33 */
(function nV(t, e, n) {
	let r = u(t, n?.in),
		a = eI(r, n);
	return s(r, e - a, n);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/setISOWeek.js
 * @license MIT
 */
/** @line 32 */
(function setISOWeek(date, week, options) {
	const _date = toDate(date, options?.in);
	const diff = getISOWeek(_date, options) - week;
	_date.setDate(_date.getDate() - diff * 7);
	return _date;
});
/** @line 32 */
(function kr(r, t, e) {
	let o = i(r, e?.in),
		n = qt(o, e) - t;
	return (o.setDate(o.getDate() - n * 7), o);
});
/** @line 32 */
(function nR(t, e, n) {
	let r = u(t, n?.in),
		a = tJ(r, n) - e;
	return (r.setDate(r.getDate() - 7 * a), r);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/setISOWeekYear.js
 * @license MIT
 */
/** @line 35 */
(function setISOWeekYear(date, weekYear, options) {
	let _date = toDate(date, options?.in);
	const diff = differenceInCalendarDays(_date, startOfISOWeekYear(_date, options));
	const fourthOfJanuary = constructFrom(options?.in || date, 0);
	fourthOfJanuary.setFullYear(weekYear, 0, 4);
	fourthOfJanuary.setHours(0, 0, 0, 0);
	_date = startOfISOWeekYear(fourthOfJanuary);
	_date.setDate(_date.getDate() + diff);
	return _date;
});
/** @line 35 */
(function Ze(r, t, e) {
	let o = i(r, e?.in),
		n = H(o, X(o, e)),
		a = m(e?.in || r, 0);
	return (
		a.setFullYear(t, 0, 4), a.setHours(0, 0, 0, 0), (o = X(a)), o.setDate(o.getDate() + n), o
	);
});
/** @line 35 */
(function S(t, e, n) {
	let r = u(t, n?.in),
		a = T(r, k(r, n)),
		i = o(n?.in || t, 0);
	return (i.setFullYear(e, 0, 4), i.setHours(0, 0, 0, 0), (r = k(i)).setDate(r.getDate() + a), r);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/setMonth.js
 * @license MIT
 */
/** @line 31 */
(function setMonth(date, month, options) {
	const _date = toDate(date, options?.in);
	const year = _date.getFullYear();
	const day = _date.getDate();
	const midMonth = constructFrom(options?.in || date, 0);
	midMonth.setFullYear(year, month, 15);
	midMonth.setHours(0, 0, 0, 0);
	const daysInMonth = getDaysInMonth(midMonth);
	_date.setMonth(month, Math.min(day, daysInMonth));
	return _date;
});
/** @line 31 */
(function $t(r, t, e) {
	let o = i(r, e?.in),
		n = o.getFullYear(),
		a = o.getDate(),
		s = m(e?.in || r, 0);
	(s.setFullYear(n, t, 15), s.setHours(0, 0, 0, 0));
	let f = gr(s);
	return (o.setMonth(t, Math.min(a, f)), o);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/setQuarter.js
 * @license MIT
 */
/** @line 30 */
(function setQuarter(date, quarter, options) {
	const date_ = toDate(date, options?.in);
	const oldQuarter = Math.trunc(date_.getMonth() / 3) + 1;
	const diff = quarter - oldQuarter;
	return setMonth(date_, date_.getMonth() + diff * 3);
});
/** @line 30 */
(function Zi(r, t, e) {
	let o = i(r, e?.in),
		n = Math.trunc(o.getMonth() / 3) + 1,
		a = t - n;
	return $t(o, o.getMonth() + a * 3);
});
/** @line 30 */
(function aR(t, e, n) {
	let r = u(t, n?.in),
		a = Math.trunc(r.getMonth() / 3) + 1;
	return aP(r, r.getMonth() + 3 * (e - a));
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/setWeek.js
 * @license MIT
 */
/** @line 46 */
(function setWeek(date, week, options) {
	const date_ = toDate(date, options?.in);
	const diff = getWeek(date_, options) - week;
	date_.setDate(date_.getDate() - diff * 7);
	return toDate(date_, options?.in);
});
/** @line 46 */
(function br(r, t, e) {
	let o = i(r, e?.in),
		n = Lt(o, e) - t;
	return (o.setDate(o.getDate() - n * 7), i(o, e?.in));
});
/** @line 46 */
(function nL(t, e, n) {
	let r = u(t, n?.in),
		a = t_(r, n) - e;
	return (r.setDate(r.getDate() - 7 * a), u(r, n?.in));
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/setWeekYear.js
 * @license MIT
 */
/** @line 50 */
(function setWeekYear(date, weekYear, options) {
	const defaultOptions2 = getDefaultOptions();
	const firstWeekContainsDate =
		options?.firstWeekContainsDate ??
		options?.locale?.options?.firstWeekContainsDate ??
		defaultOptions2.firstWeekContainsDate ??
		defaultOptions2.locale?.options?.firstWeekContainsDate ??
		1;
	const diff = differenceInCalendarDays(
		toDate(date, options?.in),
		startOfWeekYear(date, options),
		options,
	);
	const firstWeek = constructFrom(options?.in || date, 0);
	firstWeek.setFullYear(weekYear, 0, firstWeekContainsDate);
	firstWeek.setHours(0, 0, 0, 0);
	const date_ = startOfWeekYear(firstWeek, options);
	date_.setDate(date_.getDate() + diff);
	return date_;
});
/** @line 50 */
(function Ki(r, t, e) {
	let o = k(),
		n =
			e?.firstWeekContainsDate ??
			e?.locale?.options?.firstWeekContainsDate ??
			o.firstWeekContainsDate ??
			o.locale?.options?.firstWeekContainsDate ??
			1,
		a = H(i(r, e?.in), kt(r, e), e),
		s = m(e?.in || r, 0);
	(s.setFullYear(t, 0, n), s.setHours(0, 0, 0, 0));
	let f = kt(s, e);
	return (f.setDate(f.getDate() + a), f);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/setYear.js
 * @license MIT
 */
/** @line 30 */
(function setYear(date, year, options) {
	const date_ = toDate(date, options?.in);
	if (isNaN(+date_)) return constructFrom(options?.in || date, NaN);
	date_.setFullYear(year);
	return date_;
});
/** @line 30 */
(function ts(r, t, e) {
	let o = i(r, e?.in);
	return isNaN(+o) ? m(e?.in || r, NaN) : (o.setFullYear(t), o);
});
/** @line 30 */
(function aG(t, e, n) {
	let r = u(t, n?.in);
	return isNaN(+r) ? o(n?.in || t, 0 / 0) : (r.setFullYear(e), r);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/startOfDecade.js
 * @license MIT
 */
/** @line 28 */
(function startOfDecade(date, options) {
	const _date = toDate(date, options?.in);
	const year = _date.getFullYear();
	const decade = Math.floor(year / 10) * 10;
	_date.setFullYear(decade, 0, 1);
	_date.setHours(0, 0, 0, 0);
	return _date;
});
/** @line 28 */
(function es(r, t) {
	let e = i(r, t?.in),
		o = e.getFullYear(),
		n = Math.floor(o / 10) * 10;
	return (e.setFullYear(n, 0, 1), e.setHours(0, 0, 0, 0), e);
});
/** @line 28 */
(function aA(t, e) {
	let n = u(t, e?.in),
		r = 10 * Math.floor(n.getFullYear() / 10);
	return (n.setFullYear(r, 0, 1), n.setHours(0, 0, 0, 0), n);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/startOfISOWeekYear.js
 * @license MIT
 */
/** @line 34 */
(function startOfISOWeekYear(date, options) {
	const year = getISOWeekYear(date, options);
	const fourthOfJanuary = constructFrom(options?.in || date, 0);
	fourthOfJanuary.setFullYear(year, 0, 4);
	fourthOfJanuary.setHours(0, 0, 0, 0);
	return startOfISOWeek(fourthOfJanuary);
});
/** @line 34 */
(function X(r, t) {
	let e = Q(r, t),
		o = m(t?.in || r, 0);
	return (o.setFullYear(e, 0, 4), o.setHours(0, 0, 0, 0), F(o));
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/startOfMonth.js
 * @license MIT
 */
/** @line 30 */
(function startOfMonth(date, options) {
	const _date = toDate(date, options?.in);
	_date.setDate(1);
	_date.setHours(0, 0, 0, 0);
	return _date;
});
/** @line 30 */
(function ut(r, t) {
	let e = i(r, t?.in);
	return (e.setDate(1), e.setHours(0, 0, 0, 0), e);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/startOfQuarter.js
 * @license MIT
 */
/** @line 29 */
(function startOfQuarter(date, options) {
	const _date = toDate(date, options?.in);
	const currentMonth = _date.getMonth();
	const month = currentMonth - (currentMonth % 3);
	_date.setMonth(month, 1);
	_date.setHours(0, 0, 0, 0);
	return _date;
});
/** @line 29 */
(function et(r, t) {
	let e = i(r, t?.in),
		o = e.getMonth(),
		n = o - (o % 3);
	return (e.setMonth(n, 1), e.setHours(0, 0, 0, 0), e);
});
/** @line 29 */
(function tD(t, e) {
	let n = u(t, e?.in),
		r = n.getMonth();
	return (n.setMonth(r - (r % 3), 1), n.setHours(0, 0, 0, 0), n);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/startOfTomorrow.js
 * @license MIT
 */
/** @line 28 */
(function startOfTomorrow(options) {
	const now = constructNow(options?.in);
	const year = now.getFullYear();
	const month = now.getMonth();
	const day = now.getDate();
	const date = constructFrom(options?.in, 0);
	date.setFullYear(year, month, day + 1);
	date.setHours(0, 0, 0, 0);
	return date;
});
/** @line 28 */
(function os(r) {
	let t = w(r?.in),
		e = t.getFullYear(),
		o = t.getMonth(),
		n = t.getDate(),
		a = m(r?.in, 0);
	return (a.setFullYear(e, o, n + 1), a.setHours(0, 0, 0, 0), a);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/startOfWeek.js
 * @license MIT
 */
/** @line 35 */
(function startOfWeek(date, options) {
	const defaultOptions2 = getDefaultOptions();
	const weekStartsOn =
		options?.weekStartsOn ??
		options?.locale?.options?.weekStartsOn ??
		defaultOptions2.weekStartsOn ??
		defaultOptions2.locale?.options?.weekStartsOn ??
		0;
	const _date = toDate(date, options?.in);
	const day = _date.getDay();
	const diff = (day < weekStartsOn ? 7 : 0) + day - weekStartsOn;
	_date.setDate(_date.getDate() - diff);
	_date.setHours(0, 0, 0, 0);
	return _date;
});
/** @line 35 */
(function N(r, t) {
	let e = k(),
		o =
			t?.weekStartsOn ??
			t?.locale?.options?.weekStartsOn ??
			e.weekStartsOn ??
			e.locale?.options?.weekStartsOn ??
			0,
		n = i(r, t?.in),
		a = n.getDay(),
		s = (a < o ? 7 : 0) + a - o;
	return (n.setDate(n.getDate() - s), n.setHours(0, 0, 0, 0), n);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/startOfWeekYear.js
 * @license MIT
 */
/** @line 47 */
(function startOfWeekYear(date, options) {
	const defaultOptions2 = getDefaultOptions();
	const firstWeekContainsDate =
		options?.firstWeekContainsDate ??
		options?.locale?.options?.firstWeekContainsDate ??
		defaultOptions2.firstWeekContainsDate ??
		defaultOptions2.locale?.options?.firstWeekContainsDate ??
		1;
	const year = getWeekYear(date, options);
	const firstWeek = constructFrom(options?.in || date, 0);
	firstWeek.setFullYear(year, 0, firstWeekContainsDate);
	firstWeek.setHours(0, 0, 0, 0);
	const _date = startOfWeek(firstWeek, options);
	return _date;
});
/** @line 47 */
(function kt(r, t) {
	let e = k(),
		o =
			t?.firstWeekContainsDate ??
			t?.locale?.options?.firstWeekContainsDate ??
			e.firstWeekContainsDate ??
			e.locale?.options?.firstWeekContainsDate ??
			1,
		n = mt(r, t),
		a = m(t?.in || r, 0);
	return (a.setFullYear(n, 0, o), a.setHours(0, 0, 0, 0), N(a, t));
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/startOfYear.js
 * @license MIT
 */
/** @line 29 */
(function startOfYear(date, options) {
	const date_ = toDate(date, options?.in);
	date_.setFullYear(date_.getFullYear(), 0, 1);
	date_.setHours(0, 0, 0, 0);
	return date_;
});
/** @line 29 */
(function Ct(r, t) {
	let e = i(r, t?.in);
	return (e.setFullYear(e.getFullYear(), 0, 1), e.setHours(0, 0, 0, 0), e);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/startOfYesterday.js
 * @license MIT
 */
/** @line 27 */
(function startOfYesterday(options) {
	const now = constructNow(options?.in);
	const year = now.getFullYear();
	const month = now.getMonth();
	const day = now.getDate();
	const date = constructNow(options?.in);
	date.setFullYear(year, month, day - 1);
	date.setHours(0, 0, 0, 0);
	return date;
});
/** @line 27 */
(function ns(r) {
	let t = w(r?.in),
		e = t.getFullYear(),
		o = t.getMonth(),
		n = t.getDate(),
		a = w(r?.in);
	return (a.setFullYear(e, o, n - 1), a.setHours(0, 0, 0, 0), a);
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/sub.js
 * @license MIT
 */
/** @line 51 */
(function sub(date, duration, options) {
	const {
		years = 0,
		months: months2 = 0,
		weeks = 0,
		days: days2 = 0,
		hours = 0,
		minutes = 0,
		seconds = 0,
	} = duration;
	const withoutMonths = subMonths(date, months2 + years * 12, options);
	const withoutDays = subDays(withoutMonths, days2 + weeks * 7, options);
	const minutesToSub = minutes + hours * 60;
	const secondsToSub = seconds + minutesToSub * 60;
	const msToSub = secondsToSub * 1e3;
	return constructFrom(options?.in || date, +withoutDays - msToSub);
});
/** @line 51 */
(function as(r, t, e) {
	let {
			years: o = 0,
			months: n = 0,
			weeks: a = 0,
			days: s = 0,
			hours: f = 0,
			minutes: u = 0,
			seconds: c = 0,
		} = t,
		p = Cr(r, n + o * 12, e),
		h = lt(p, s + a * 7, e),
		D = u + f * 60,
		b = (c + D * 60) * 1e3;
	return m(e?.in || r, +h - b);
});
/** @line 51 */
(function aK(t, e, n) {
	let {
			years: r = 0,
			months: a = 0,
			weeks: i = 0,
			days: u = 0,
			hours: s = 0,
			minutes: l = 0,
			seconds: c = 0,
		} = e,
		d = rX(aJ(t, a + 12 * r, n), u + 7 * i, n);
	return o(n?.in || t, d - 1e3 * (c + 60 * (l + 60 * s)));
});
/**
 * @package date-fns
 * @version 4.4.0
 * @source https://unpkg.com/date-fns@4.4.0/transpose.js
 * @license MIT
 */
/** @line 31 */
(function transpose(date, constructor) {
	const date_ = isConstructor(constructor) ? new constructor(0) : constructFrom(constructor, 0);
	date_.setFullYear(date.getFullYear(), date.getMonth(), date.getDate());
	date_.setHours(date.getHours(), date.getMinutes(), date.getSeconds(), date.getMilliseconds());
	return date_;
});
/** @line 31 */
(function Or(r, t) {
	let e = ma(t) ? new t(0) : m(t, 0);
	return (
		e.setFullYear(r.getFullYear(), r.getMonth(), r.getDate()),
		e.setHours(r.getHours(), r.getMinutes(), r.getSeconds(), r.getMilliseconds()),
		e
	);
});
/** @line 31 */
(function e4(t, e) {
	var n;
	let r = "function" == typeof (n = e) && n.prototype?.constructor === n ? new e(0) : o(e, 0);
	return (
		r.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()),
		r.setHours(t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()),
		r
	);
});
