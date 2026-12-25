// Extracted from bundled and minified builds, then reformatted for review.
// See REFERENCES-LICENSE.txt for upstream copyright and license notices.
/**
 * @package d3-time
 * @version 3.1.1
 * @source https://unpkg.com/d3-time@3.1.1/dist/d3-time.mjs
 * @license ISC
 */

/** @line 6 */
(function timeInterval(floori, offseti, count, field) {
	function interval(date) {
		return (
			floori(
				(date =
					arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+date)),
			),
			date
		);
	}
	interval.floor = (date) => {
		return (floori((date = /* @__PURE__ */ new Date(+date))), date);
	};
	interval.ceil = (date) => {
		return (floori((date = new Date(date - 1))), offseti(date, 1), floori(date), date);
	};
	interval.round = (date) => {
		const d0 = interval(date),
			d1 = interval.ceil(date);
		return date - d0 < d1 - date ? d0 : d1;
	};
	interval.offset = (date, step) => {
		return (
			offseti((date = /* @__PURE__ */ new Date(+date)), step == null ? 1 : Math.floor(step)), date
		);
	};
	interval.range = (start, stop, step) => {
		const range = [];
		start = interval.ceil(start);
		step = step == null ? 1 : Math.floor(step);
		if (!(start < stop) || !(step > 0)) return range;
		let previous;
		do
			(range.push((previous = /* @__PURE__ */ new Date(+start))),
				offseti(start, step),
				floori(start));
		while (previous < start && start < stop);
		return range;
	};
	interval.filter = (test) => {
		return timeInterval(
			(date) => {
				if (date >= date) while ((floori(date), !test(date))) date.setTime(date - 1);
			},
			(date, step) => {
				if (date >= date) {
					if (step < 0)
						while (++step <= 0) {
							while ((offseti(date, -1), !test(date))) {}
						}
					else
						while (--step >= 0) {
							while ((offseti(date, 1), !test(date))) {}
						}
				}
			},
		);
	};
	if (count) {
		interval.count = (start, end) => {
			(t0.setTime(+start), t1.setTime(+end));
			(floori(t0), floori(t1));
			return Math.floor(count(t0, t1));
		};
		interval.every = (step) => {
			step = Math.floor(step);
			return !isFinite(step) || !(step > 0)
				? null
				: !(step > 1)
					? interval
					: interval.filter(
							field ? (d) => field(d) % step === 0 : (d) => interval.count(0, d) % step === 0,
						);
		};
	}
	return interval;
});
/** @line 20 */
(date) => {
	const d0 = interval(date),
		d1 = interval.ceil(date);
	return date - d0 < d1 - date ? d0 : d1;
};

/** @line 29 */
(start, stop, step) => {
	const range = [];
	start = interval.ceil(start);
	step = step == null ? 1 : Math.floor(step);
	if (!(start < stop) || !(step > 0)) return range;
	let previous;
	do
		(range.push((previous = /* @__PURE__ */ new Date(+start))),
			offseti(start, step),
			floori(start));
	while (previous < start && start < stop);
	return range;
};
/** @line 40 */
(test) => {
	return timeInterval(
		(date) => {
			if (date >= date) while ((floori(date), !test(date))) date.setTime(date - 1);
		},
		(date, step) => {
			if (date >= date) {
				if (step < 0)
					while (++step <= 0) {
						while ((offseti(date, -1), !test(date))) {}
					}
				else
					while (--step >= 0) {
						while ((offseti(date, 1), !test(date))) {}
					}
			}
		},
	);
};
/** @line 43 */
(date, step) => {
	if (date >= date) {
		if (step < 0)
			while (++step <= 0) {
				while ((offseti(date, -1), !test(date))) {}
			}
		else
			while (--step >= 0) {
				while ((offseti(date, 1), !test(date))) {}
			}
	}
};
/** @line 55 */
(start, end) => {
	(t0.setTime(+start), t1.setTime(+end));
	(floori(t0), floori(t1));
	return Math.floor(count(t0, t1));
};
/** @line 61 */
(step) => {
	step = Math.floor(step);
	return !isFinite(step) || !(step > 0)
		? null
		: !(step > 1)
			? interval
			: interval.filter(
					field ? (d) => field(d) % step === 0 : (d) => interval.count(0, d) % step === 0,
				);
};
/** @line 83 */
(k) => {
	k = Math.floor(k);
	if (!isFinite(k) || !(k > 0)) return null;
	if (!(k > 1)) return millisecond;
	return timeInterval(
		(date) => {
			date.setTime(Math.floor(date / k) * k);
		},
		(date, step) => {
			date.setTime(+date + step * k);
		},
		(start, end) => {
			return (end - start) / k;
		},
	);
};
/** @line 199 */
(function timeWeekday(i) {
	return timeInterval(
		(date) => {
			date.setDate(date.getDate() - ((date.getDay() + 7 - i) % 7));
			date.setHours(0, 0, 0, 0);
		},
		(date, step) => {
			date.setDate(date.getDate() + step * 7);
		},
		(start, end) => {
			return (
				(end - start - (end.getTimezoneOffset() - start.getTimezoneOffset()) * durationMinute) /
				durationWeek
			);
		},
	);
});
(function j(e) {
	return U(
		(t) => {
			(t.setDate(t.getDate() - ((t.getDay() + 7 - e) % 7)), t.setHours(0, 0, 0, 0));
		},
		(e, t) => {
			e.setDate(e.getDate() + 7 * t);
		},
		(e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * 6e4) / 6048e5,
	);
});

/** @line 200 */
(date) => {
	date.setDate(date.getDate() - ((date.getDay() + 7 - i) % 7));
	date.setHours(0, 0, 0, 0);
};
/** @line 226 */
(function utcWeekday(i) {
	return timeInterval(
		(date) => {
			date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 7 - i) % 7));
			date.setUTCHours(0, 0, 0, 0);
		},
		(date, step) => {
			date.setUTCDate(date.getUTCDate() + step * 7);
		},
		(start, end) => {
			return (end - start) / durationWeek;
		},
	);
});
(function ee(e) {
	return U(
		(t) => {
			(t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 7 - e) % 7)), t.setUTCHours(0, 0, 0, 0));
		},
		(e, t) => {
			e.setUTCDate(e.getUTCDate() + 7 * t);
		},
		(e, t) => (t - e) / 6048e5,
	);
});

/** @line 227 */
(date) => {
	date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 7 - i) % 7));
	date.setUTCHours(0, 0, 0, 0);
};
/** @line 291 */
(k) => {
	return !isFinite((k = Math.floor(k))) || !(k > 0)
		? null
		: timeInterval(
				(date) => {
					date.setFullYear(Math.floor(date.getFullYear() / k) * k);
					date.setMonth(0, 1);
					date.setHours(0, 0, 0, 0);
				},
				(date, step) => {
					date.setFullYear(date.getFullYear() + step * k);
				},
			);
};
/** @line 292 */
(date) => {
	date.setFullYear(Math.floor(date.getFullYear() / k) * k);
	date.setMonth(0, 1);
	date.setHours(0, 0, 0, 0);
};
/** @line 315 */
(k) => {
	return !isFinite((k = Math.floor(k))) || !(k > 0)
		? null
		: timeInterval(
				(date) => {
					date.setUTCFullYear(Math.floor(date.getUTCFullYear() / k) * k);
					date.setUTCMonth(0, 1);
					date.setUTCHours(0, 0, 0, 0);
				},
				(date, step) => {
					date.setUTCFullYear(date.getUTCFullYear() + step * k);
				},
			);
};
/** @line 316 */
(date) => {
	date.setUTCFullYear(Math.floor(date.getUTCFullYear() / k) * k);
	date.setUTCMonth(0, 1);
	date.setUTCHours(0, 0, 0, 0);
};
/** @line 327 */
(function ticker(year, month, week, day, hour, minute) {
	const tickIntervals = [
		[second, 1, durationSecond],
		[second, 5, 5 * durationSecond],
		[second, 15, 15 * durationSecond],
		[second, 30, 30 * durationSecond],
		[minute, 1, durationMinute],
		[minute, 5, 5 * durationMinute],
		[minute, 15, 15 * durationMinute],
		[minute, 30, 30 * durationMinute],
		[hour, 1, durationHour],
		[hour, 3, 3 * durationHour],
		[hour, 6, 6 * durationHour],
		[hour, 12, 12 * durationHour],
		[day, 1, durationDay],
		[day, 2, 2 * durationDay],
		[week, 1, durationWeek],
		[month, 1, durationMonth],
		[month, 3, 3 * durationMonth],
		[year, 1, durationYear],
	];
	function ticks(start, stop, count) {
		const reverse = stop < start;
		if (reverse) [start, stop] = [stop, start];
		const interval =
			count && typeof count.range === "function" ? count : tickInterval(start, stop, count);
		const ticks2 = interval ? interval.range(start, +stop + 1) : [];
		return reverse ? ticks2.reverse() : ticks2;
	}
	function tickInterval(start, stop, count) {
		const target = Math.abs(stop - start) / count;
		const i = bisector(([, , step2]) => step2).right(tickIntervals, target);
		if (i === tickIntervals.length)
			return year.every(tickStep(start / durationYear, stop / durationYear, count));
		if (i === 0) return millisecond.every(Math.max(tickStep(start, stop, count), 1));
		const [t, step] =
			tickIntervals[target / tickIntervals[i - 1][2] < tickIntervals[i][2] / target ? i - 1 : i];
		return t.every(step);
	}
	return [ticks, tickInterval];
});
(function ev(e, t, r, n, a, u) {
	let o = [
		[v, 1, 1e3],
		[v, 5, 5e3],
		[v, 15, 15e3],
		[v, 30, 3e4],
		[u, 1, 6e4],
		[u, 5, 3e5],
		[u, 15, 9e5],
		[u, 30, 18e5],
		[a, 1, 36e5],
		[a, 3, 108e5],
		[a, 6, 216e5],
		[a, 12, 432e5],
		[n, 1, 864e5],
		[n, 2, 1728e5],
		[r, 1, 6048e5],
		[t, 1, 2592e6],
		[t, 3, 7776e6],
		[e, 1, 31536e6],
	];
	function l(t, r, n) {
		let a = Math.abs(r - t) / n,
			u = i(([, , e]) => e).right(o, a);
		if (u === o.length) return e.every(m(t / 31536e6, r / 31536e6, n));
		if (0 === u) return D.every(Math.max(m(t, r, n), 1));
		let [l, s] = o[a / o[u - 1][2] < o[u][2] / a ? u - 1 : u];
		return l.every(s);
	}
	return [
		function (e, t, r) {
			let n = t < e;
			n && ([e, t] = [t, e]);
			let a = r && "function" == typeof r.range ? r : l(e, t, r),
				u = a ? a.range(e, +t + 1) : [];
			return n ? u.reverse() : u;
		},
		l,
	];
});

/** @line 350 */
(function ticks(start, stop, count) {
	const reverse = stop < start;
	if (reverse) [start, stop] = [stop, start];
	const interval =
		count && typeof count.range === "function" ? count : tickInterval(start, stop, count);
	const ticks2 = interval ? interval.range(start, +stop + 1) : [];
	return reverse ? ticks2.reverse() : ticks2;
});
/** @line 358 */
(function tickInterval(start, stop, count) {
	const target = Math.abs(stop - start) / count;
	const i = bisector(([, , step2]) => step2).right(tickIntervals, target);
	if (i === tickIntervals.length)
		return year.every(tickStep(start / durationYear, stop / durationYear, count));
	if (i === 0) return millisecond.every(Math.max(tickStep(start, stop, count), 1));
	const [t, step] =
		tickIntervals[target / tickIntervals[i - 1][2] < tickIntervals[i][2] / target ? i - 1 : i];
	return t.every(step);
});
(function l(t, r, n) {
	let a = Math.abs(r - t) / n,
		u = i(([, , e]) => e).right(o, a);
	if (u === o.length) return e.every(m(t / 31536e6, r / 31536e6, n));
	if (0 === u) return D.every(Math.max(m(t, r, n), 1));
	let [l, s] = o[a / o[u - 1][2] < o[u][2] / a ? u - 1 : u];
	return l.every(s);
});
