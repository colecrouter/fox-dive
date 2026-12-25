// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package @floating-ui/core
 * @version 1.8.1
 * @source https://unpkg.com/@floating-ui/core@1.8.1/dist/floating-ui.core.mjs
 * @license MIT
 */
/** @line 4 */
(function computeCoordsFromPlacement(_ref, placement, rtl) {
	let { reference, floating } = _ref;
	const sideAxis = getSideAxis(placement);
	const alignmentAxis = getAlignmentAxis(placement);
	const sideLength = getAxisLength(sideAxis);
	const alignLength = getAxisLength(alignmentAxis);
	const side = getSide(placement);
	const alignment = getAlignment(placement);
	const commonAlign = reference[alignLength] / 2 - floating[alignLength] / 2;
	return {
		[sideAxis]:
			side === "top" || side === "left"
				? reference[sideAxis] - floating[sideLength]
				: reference[sideAxis] + reference[sideLength],
		[alignmentAxis]:
			reference[alignmentAxis] +
			reference[alignLength] / 2 -
			floating[alignLength] / 2 +
			(alignment
				? commonAlign * (alignment === "end" ? 1 : -1) * (rtl && sideAxis === "y" ? -1 : 1)
				: 0),
	};
});
/** @line 4 */
(function it(t, e, i) {
	let { reference: n, floating: s } = t,
		o = C(e),
		c = I(e),
		f = z(o),
		l = z(c),
		h = T(e),
		a = M(e),
		r = n[l] / 2 - s[l] / 2;
	return {
		[o]: h === "top" || h === "left" ? n[o] - s[f] : n[o] + n[f],
		[c]:
			n[c] + n[l] / 2 - s[l] / 2 + (a ? r * (a === "end" ? 1 : -1) * (i && o === "y" ? -1 : 1) : 0),
	};
});
/** @line 30 */
(async function detectOverflow(state, options) {
	var _await$platform$isEle;
	if (options === void 0) {
		options = {};
	}
	const { x, y, platform, rects, elements, strategy } = state;
	const {
		boundary = "clippingAncestors",
		rootBoundary = "viewport",
		elementContext = "floating",
		altBoundary = false,
		padding = 0,
	} = evaluate(options, state);
	const paddingObject = getPaddingObject(padding);
	const altContext = elementContext === "floating" ? "reference" : "floating";
	const element = elements[altBoundary ? altContext : elementContext];
	const clippingClientRect = rectToClientRect(
		await platform.getClippingRect({
			element: (
				(_await$platform$isEle = await (platform.isElement == null
					? void 0
					: platform.isElement(element))) != null
					? _await$platform$isEle
					: true
			)
				? element
				: element.contextElement ||
					(await (platform.getDocumentElement == null
						? void 0
						: platform.getDocumentElement(elements.floating))),
			boundary,
			rootBoundary,
			strategy,
		}),
	);
	const rect =
		elementContext === "floating"
			? {
					x,
					y,
					width: rects.floating.width,
					height: rects.floating.height,
				}
			: rects.reference;
	const offsetParent = await (platform.getOffsetParent == null
		? void 0
		: platform.getOffsetParent(elements.floating));
	const elementClientRect = rectToClientRect(
		platform.convertOffsetParentRelativeRectToViewportRelativeRect
			? await platform.convertOffsetParentRelativeRectToViewportRelativeRect({
					elements,
					rect,
					offsetParent,
					strategy,
				})
			: rect,
	);
	const scaleX = rect.width ? elementClientRect.width / rect.width : 0;
	const scaleY = rect.height ? elementClientRect.height / rect.height : 0;
	const offsetScale = ((await (platform.isElement == null
		? void 0
		: platform.isElement(offsetParent))) &&
		(await (platform.getScale == null ? void 0 : platform.getScale(offsetParent)))) || {
		x: scaleX || scaleY || 1,
		y: scaleY || scaleX || 1,
	};
	return {
		top: (clippingClientRect.top - elementClientRect.top + paddingObject.top) / offsetScale.y,
		bottom:
			(elementClientRect.bottom - clippingClientRect.bottom + paddingObject.bottom) / offsetScale.y,
		left: (clippingClientRect.left - elementClientRect.left + paddingObject.left) / offsetScale.x,
		right:
			(elementClientRect.right - clippingClientRect.right + paddingObject.right) / offsetScale.x,
	};
});
/** @line 30 */
(async function ot(t, e) {
	var i;
	e === void 0 && (e = {});
	let { x: n, y: s, platform: o, rects: c, elements: f, strategy: l } = t,
		{
			boundary: h = "clippingAncestors",
			rootBoundary: a = "viewport",
			elementContext: r = "floating",
			altBoundary: d = !1,
			padding: p = 0,
		} = D(e, t),
		g = N(p),
		u = f[d ? (r === "floating" ? "reference" : "floating") : r],
		w = H(
			await o.getClippingRect({
				element:
					(i = await (o.isElement == null ? void 0 : o.isElement(u))) == null || i
						? u
						: u.contextElement ||
							(await (o.getDocumentElement == null ? void 0 : o.getDocumentElement(f.floating))),
				boundary: h,
				rootBoundary: a,
				strategy: l,
			}),
		),
		x =
			r === "floating"
				? { x: n, y: s, width: c.floating.width, height: c.floating.height }
				: c.reference,
		A = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(f.floating)),
		m = H(
			o.convertOffsetParentRelativeRectToViewportRelativeRect
				? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
						elements: f,
						rect: x,
						offsetParent: A,
						strategy: l,
					})
				: x,
		),
		P = x.width ? m.width / x.width : 0,
		y = x.height ? m.height / x.height : 0,
		b = ((await (o.isElement == null ? void 0 : o.isElement(A))) &&
			(await (o.getScale == null ? void 0 : o.getScale(A)))) || { x: P || y || 1, y: y || P || 1 };
	return {
		top: (w.top - m.top + g.top) / b.y,
		bottom: (m.bottom - w.bottom + g.bottom) / b.y,
		left: (w.left - m.left + g.left) / b.x,
		right: (m.right - w.right + g.right) / b.x,
	};
});
/** @line 30 */
(async function x(t, e) {
	var n;
	void 0 === e && (e = {});
	let { x: i, y: l, platform: r, rects: o, elements: a, strategy: f } = t,
		{
			boundary: u = "clippingAncestors",
			rootBoundary: s = "viewport",
			elementContext: m = "floating",
			altBoundary: g = !1,
			padding: h = 0,
		} = c(e, t),
		d = w(h),
		p = a[g ? ("floating" === m ? "reference" : "floating") : m],
		v = y(
			await r.getClippingRect({
				element:
					null == (n = await (null == r.isElement ? void 0 : r.isElement(p))) || n
						? p
						: p.contextElement ||
							(await (null == r.getDocumentElement ? void 0 : r.getDocumentElement(a.floating))),
				boundary: u,
				rootBoundary: s,
				strategy: f,
			}),
		),
		b =
			"floating" === m
				? { x: i, y: l, width: o.floating.width, height: o.floating.height }
				: o.reference,
		x = await (null == r.getOffsetParent ? void 0 : r.getOffsetParent(a.floating)),
		R = y(
			r.convertOffsetParentRelativeRectToViewportRelativeRect
				? await r.convertOffsetParentRelativeRectToViewportRelativeRect({
						elements: a,
						rect: b,
						offsetParent: x,
						strategy: f,
					})
				: b,
		),
		O = b.width ? R.width / b.width : 0,
		P = b.height ? R.height / b.height : 0,
		A = ((await (null == r.isElement ? void 0 : r.isElement(x))) &&
			(await (null == r.getScale ? void 0 : r.getScale(x)))) || { x: O || P || 1, y: P || O || 1 };
	return {
		top: (v.top - R.top + d.top) / A.y,
		bottom: (R.bottom - v.bottom + d.bottom) / A.y,
		left: (v.left - R.left + d.left) / A.x,
		right: (R.right - v.right + d.right) / A.x,
	};
});
/** @line 99 */
async (reference, floating, config) => {
	const { placement = "bottom", strategy = "absolute", middleware = [], platform } = config;
	const platformWithDetectOverflow = platform.detectOverflow
		? platform
		: {
				...platform,
				detectOverflow,
			};
	const rtl = await (platform.isRTL == null ? void 0 : platform.isRTL(floating));
	let rects = await platform.getElementRects({
		reference,
		floating,
		strategy,
	});
	let { x, y } = computeCoordsFromPlacement(rects, placement, rtl);
	let statefulPlacement = placement;
	let resetCount = 0;
	const middlewareData = {};
	for (let i = 0; i < middleware.length; i++) {
		const currentMiddleware = middleware[i];
		if (!currentMiddleware) {
			continue;
		}
		const { name, fn } = currentMiddleware;
		const {
			x: nextX,
			y: nextY,
			data,
			reset,
		} = await fn({
			x,
			y,
			initialPlacement: placement,
			placement: statefulPlacement,
			strategy,
			middlewareData,
			rects,
			platform: platformWithDetectOverflow,
			elements: {
				reference,
				floating,
			},
		});
		x = nextX != null ? nextX : x;
		y = nextY != null ? nextY : y;
		middlewareData[name] = {
			...middlewareData[name],
			...data,
		};
		if (reset && resetCount < MAX_RESET_COUNT) {
			resetCount++;
			if (typeof reset === "object") {
				if (reset.placement) {
					statefulPlacement = reset.placement;
				}
				if (reset.rects) {
					rects =
						reset.rects === true
							? await platform.getElementRects({
									reference,
									floating,
									strategy,
								})
							: reset.rects;
				}
				({ x, y } = computeCoordsFromPlacement(rects, statefulPlacement, rtl));
			}
			i = -1;
		}
	}
	return {
		x,
		y,
		placement: statefulPlacement,
		strategy,
		middlewareData,
	};
};
/** @line 99 */
async (t, e, i) => {
	let { placement: n = "bottom", strategy: s = "absolute", middleware: o = [], platform: c } = i,
		f = c.detectOverflow ? c : { ...c, detectOverflow: ot },
		l = await (c.isRTL == null ? void 0 : c.isRTL(e)),
		h = await c.getElementRects({ reference: t, floating: e, strategy: s }),
		{ x: a, y: r } = it(h, n, l),
		d = n,
		p = 0,
		g = {};
	for (let v = 0; v < o.length; v++) {
		let u = o[v];
		if (!u) continue;
		let { name: w, fn: x } = u,
			{
				x: A,
				y: m,
				data: P,
				reset: y,
			} = await x({
				x: a,
				y: r,
				initialPlacement: n,
				placement: d,
				strategy: s,
				middlewareData: g,
				rects: h,
				platform: f,
				elements: { reference: t, floating: e },
			});
		((a = A ?? a),
			(r = m ?? r),
			(g[w] = { ...g[w], ...P }),
			y &&
				p < dt &&
				(p++,
				typeof y == "object" &&
					(y.placement && (d = y.placement),
					y.rects &&
						(h =
							y.rects === !0
								? await c.getElementRects({ reference: t, floating: e, strategy: s })
								: y.rects),
					({ x: a, y: r } = it(h, d, l))),
				(v = -1)));
	}
	return { x: a, y: r, placement: d, strategy: s, middlewareData: g };
};
/** @line 99 */
async (t, e, n) => {
	let { placement: i = "bottom", strategy: l = "absolute", middleware: r = [], platform: o } = n,
		a = o.detectOverflow ? o : { ...o, detectOverflow: x },
		f = await (null == o.isRTL ? void 0 : o.isRTL(e)),
		c = await o.getElementRects({ reference: t, floating: e, strategy: l }),
		{ x: u, y: s } = b(c, i, f),
		m = i,
		g = 0,
		h = {};
	for (let n = 0; n < r.length; n++) {
		let d = r[n];
		if (!d) continue;
		let { name: p, fn: v } = d,
			{
				x: w,
				y: y,
				data: x,
				reset: R,
			} = await v({
				x: u,
				y: s,
				initialPlacement: i,
				placement: m,
				strategy: l,
				middlewareData: h,
				rects: c,
				platform: a,
				elements: { reference: t, floating: e },
			});
		((u = null != w ? w : u),
			(s = null != y ? y : s),
			(h[p] = { ...h[p], ...x }),
			R &&
				g < 50 &&
				(g++,
				"object" == typeof R &&
					(R.placement && (m = R.placement),
					R.rects &&
						(c =
							!0 === R.rects
								? await o.getElementRects({ reference: t, floating: e, strategy: l })
								: R.rects),
					({ x: u, y: s } = b(c, m, f))),
				(n = -1)));
	}
	return { x: u, y: s, placement: m, strategy: l, middlewareData: h };
};
/** @line 192 */
(options) => ({
	name: "arrow",
	options,
	async fn(state) {
		const { placement, rects, platform, elements, middlewareData } = state;
		const { element, padding = 0 } = evaluate(options, state) || {};
		if (element == null) {
			return {};
		}
		const paddingObject = getPaddingObject(padding);
		const axis = getAlignmentAxis(placement);
		const length = getAxisLength(axis);
		const arrowDimensions = await platform.getDimensions(element);
		const isYAxis = axis === "y";
		const minProp = isYAxis ? "top" : "left";
		const maxProp = isYAxis ? "bottom" : "right";
		const clientProp = isYAxis ? "clientHeight" : "clientWidth";
		const endDiff =
			rects.reference[length] + rects.reference[axis] - state[axis] - rects.floating[length];
		const startDiff = state[axis] - rects.reference[axis];
		const arrowOffsetParent = await (platform.getOffsetParent == null
			? void 0
			: platform.getOffsetParent(element));
		let clientSize = arrowOffsetParent ? arrowOffsetParent[clientProp] : 0;
		if (
			!clientSize ||
			!(await (platform.isElement == null ? void 0 : platform.isElement(arrowOffsetParent)))
		) {
			clientSize = elements.floating[clientProp] || rects.floating[length];
		}
		const centerToReference = endDiff / 2 - startDiff / 2;
		const largestPossiblePadding = clientSize / 2 - arrowDimensions[length] / 2 - 1;
		const minPadding = min(paddingObject[minProp], largestPossiblePadding);
		const maxPadding = min(paddingObject[maxProp], largestPossiblePadding);
		const max2 = clientSize - arrowDimensions[length] - maxPadding;
		const center = clientSize / 2 - arrowDimensions[length] / 2 + centerToReference;
		const offset2 = clamp(minPadding, center, max2);
		const shouldAddOffset =
			!middlewareData.arrow &&
			getAlignment(placement) != null &&
			center !== offset2 &&
			rects.reference[length] / 2 -
				(center < minPadding ? minPadding : maxPadding) -
				arrowDimensions[length] / 2 <
				0;
		const alignmentOffset = shouldAddOffset
			? center < minPadding
				? center - minPadding
				: center - max2
			: 0;
		return {
			[axis]: state[axis] + alignmentOffset,
			data: {
				[axis]: offset2,
				centerOffset: center - offset2 - alignmentOffset,
				...(shouldAddOffset && {
					alignmentOffset,
				}),
			},
			reset: shouldAddOffset,
		};
	},
});
/** @line 192 */
(t) => ({
	name: "arrow",
	options: t,
	async fn(e) {
		let { placement: i, rects: n, platform: s, elements: o, middlewareData: c } = e,
			{ element: f, padding: l = 0 } = D(t, e) || {};
		if (f == null) return {};
		let h = N(l),
			a = I(i),
			r = z(a),
			d = await s.getDimensions(f),
			p = a === "y",
			g = p ? "top" : "left",
			v = p ? "bottom" : "right",
			u = p ? "clientHeight" : "clientWidth",
			w = n.reference[r] + n.reference[a] - e[a] - n.floating[r],
			x = e[a] - n.reference[a],
			A = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(f)),
			m = A ? A[u] : 0;
		(!m || !(await (s.isElement == null ? void 0 : s.isElement(A)))) &&
			(m = o.floating[u] || n.floating[r]);
		let P = w / 2 - x / 2,
			y = m / 2 - d[r] / 2 - 1,
			b = _(h[g], y),
			S = _(h[v], y),
			R = m - d[r] - S,
			O = m / 2 - d[r] / 2 + P,
			k = J(b, O, R),
			j =
				!c.arrow && M(i) != null && O !== k && n.reference[r] / 2 - (O < b ? b : S) - d[r] / 2 < 0,
			F = j ? (O < b ? O - b : O - R) : 0;
		return {
			[a]: e[a] + F,
			data: { [a]: k, centerOffset: O - k - F, ...(j && { alignmentOffset: F }) },
			reset: j,
		};
	},
});
/** @line 195 */
({
	async method(state) {
		const { placement, rects, platform, elements, middlewareData } = state;
		const { element, padding = 0 } = evaluate(options, state) || {};
		if (element == null) {
			return {};
		}
		const paddingObject = getPaddingObject(padding);
		const axis = getAlignmentAxis(placement);
		const length = getAxisLength(axis);
		const arrowDimensions = await platform.getDimensions(element);
		const isYAxis = axis === "y";
		const minProp = isYAxis ? "top" : "left";
		const maxProp = isYAxis ? "bottom" : "right";
		const clientProp = isYAxis ? "clientHeight" : "clientWidth";
		const endDiff =
			rects.reference[length] + rects.reference[axis] - state[axis] - rects.floating[length];
		const startDiff = state[axis] - rects.reference[axis];
		const arrowOffsetParent = await (platform.getOffsetParent == null
			? void 0
			: platform.getOffsetParent(element));
		let clientSize = arrowOffsetParent ? arrowOffsetParent[clientProp] : 0;
		if (
			!clientSize ||
			!(await (platform.isElement == null ? void 0 : platform.isElement(arrowOffsetParent)))
		) {
			clientSize = elements.floating[clientProp] || rects.floating[length];
		}
		const centerToReference = endDiff / 2 - startDiff / 2;
		const largestPossiblePadding = clientSize / 2 - arrowDimensions[length] / 2 - 1;
		const minPadding = min(paddingObject[minProp], largestPossiblePadding);
		const maxPadding = min(paddingObject[maxProp], largestPossiblePadding);
		const max2 = clientSize - arrowDimensions[length] - maxPadding;
		const center = clientSize / 2 - arrowDimensions[length] / 2 + centerToReference;
		const offset2 = clamp(minPadding, center, max2);
		const shouldAddOffset =
			!middlewareData.arrow &&
			getAlignment(placement) != null &&
			center !== offset2 &&
			rects.reference[length] / 2 -
				(center < minPadding ? minPadding : maxPadding) -
				arrowDimensions[length] / 2 <
				0;
		const alignmentOffset = shouldAddOffset
			? center < minPadding
				? center - minPadding
				: center - max2
			: 0;
		return {
			[axis]: state[axis] + alignmentOffset,
			data: {
				[axis]: offset2,
				centerOffset: center - offset2 - alignmentOffset,
				...(shouldAddOffset && {
					alignmentOffset,
				}),
			},
			reset: shouldAddOffset,
		};
	},
});
/** @line 195 */
({
	async method(e) {
		let { placement: i, rects: n, platform: s, elements: o, middlewareData: c } = e,
			{ element: f, padding: l = 0 } = D(t, e) || {};
		if (f == null) return {};
		let h = N(l),
			a = I(i),
			r = z(a),
			d = await s.getDimensions(f),
			p = a === "y",
			g = p ? "top" : "left",
			v = p ? "bottom" : "right",
			u = p ? "clientHeight" : "clientWidth",
			w = n.reference[r] + n.reference[a] - e[a] - n.floating[r],
			x = e[a] - n.reference[a],
			A = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(f)),
			m = A ? A[u] : 0;
		(!m || !(await (s.isElement == null ? void 0 : s.isElement(A)))) &&
			(m = o.floating[u] || n.floating[r]);
		let P = w / 2 - x / 2,
			y = m / 2 - d[r] / 2 - 1,
			b = _(h[g], y),
			S = _(h[v], y),
			R = m - d[r] - S,
			O = m / 2 - d[r] / 2 + P,
			k = J(b, O, R),
			j =
				!c.arrow && M(i) != null && O !== k && n.reference[r] / 2 - (O < b ? b : S) - d[r] / 2 < 0,
			F = j ? (O < b ? O - b : O - R) : 0;
		return {
			[a]: e[a] + F,
			data: { [a]: k, centerOffset: O - k - F, ...(j && { alignmentOffset: F }) },
			reset: j,
		};
	},
});
/** @line 262 */
(function getPlacementList(alignment, autoAlignment, allowedPlacements) {
	return alignment
		? [
				...allowedPlacements.filter((placement) => getAlignment(placement) === alignment),
				...(autoAlignment
					? allowedPlacements.filter(
							(placement) => getAlignment(placement) === getOppositeAlignmentPlacement(alignment),
						)
					: []),
			]
		: allowedPlacements.filter((placement) => getSide(placement) === placement);
});
/** @line 271 */
(function (options) {
	if (options === void 0) {
		options = {};
	}
	return {
		name: "autoPlacement",
		options,
		async fn(state) {
			var _middlewareData$autoP, _middlewareData$autoP2;
			const { rects, middlewareData, placement, platform, elements } = state;
			const {
				crossAxis = false,
				alignment,
				allowedPlacements = placements,
				autoAlignment = true,
				...detectOverflowOptions
			} = evaluate(options, state);
			const placements$1 =
				alignment !== void 0 || allowedPlacements === placements
					? getPlacementList(alignment || null, autoAlignment, allowedPlacements)
					: allowedPlacements;
			const currentIndex =
				((_middlewareData$autoP = middlewareData.autoPlacement) == null
					? void 0
					: _middlewareData$autoP.index) || 0;
			const currentPlacement = placements$1[currentIndex];
			if (currentPlacement == null) {
				return {};
			}
			if (placement !== currentPlacement) {
				return {
					reset: {
						placement: placements$1[0],
					},
				};
			}
			const overflow = await platform.detectOverflow(state, detectOverflowOptions);
			const alignmentSides = getAlignmentSides(
				currentPlacement,
				rects,
				await (platform.isRTL == null ? void 0 : platform.isRTL(elements.floating)),
			);
			const currentOverflows = [
				overflow[getSide(currentPlacement)],
				overflow[alignmentSides[0]],
				overflow[alignmentSides[1]],
			];
			const allOverflows = [
				...(((_middlewareData$autoP2 = middlewareData.autoPlacement) == null
					? void 0
					: _middlewareData$autoP2.overflows) || []),
				{
					placement: currentPlacement,
					overflows: currentOverflows,
				},
			];
			const nextPlacement = placements$1[currentIndex + 1];
			let resetPlacement = nextPlacement;
			if (!nextPlacement) {
				const getSpace = (_ref) => {
					let { placement: placement2, overflows } = _ref;
					return getAlignment(placement2) && crossAxis ? overflows[0] + overflows[1] : overflows[0];
				};
				const placementsSortedByMostSpace = [...allOverflows].sort(
					(a, b) => getSpace(a) - getSpace(b),
				);
				resetPlacement = (
					placementsSortedByMostSpace.find((d) =>
						d.overflows.slice(0, getAlignment(d.placement) ? 2 : 3).every((v) => v <= 0),
					) || placementsSortedByMostSpace[0]
				).placement;
			}
			if (nextPlacement || resetPlacement !== placement) {
				return {
					data: {
						index: currentIndex + 1,
						overflows: allOverflows,
					},
					reset: {
						placement: resetPlacement,
					},
				};
			}
			return {};
		},
	};
});
/** @line 271 */
(function (t) {
	return (
		t === void 0 && (t = {}),
		{
			name: "autoPlacement",
			options: t,
			async fn(e) {
				var i, n;
				let { rects: s, middlewareData: o, placement: c, platform: f, elements: l } = e,
					{
						crossAxis: h = !1,
						alignment: a,
						allowedPlacements: r = G,
						autoAlignment: d = !0,
						...p
					} = D(t, e),
					g = a !== void 0 || r === G ? ht(a || null, d, r) : r,
					v = ((i = o.autoPlacement) == null ? void 0 : i.index) || 0,
					u = g[v];
				if (u == null) return {};
				if (c !== u) return { reset: { placement: g[0] } };
				let w = await f.detectOverflow(e, p),
					x = K(u, s, await (f.isRTL == null ? void 0 : f.isRTL(l.floating))),
					A = [w[T(u)], w[x[0]], w[x[1]]],
					m = [
						...(((n = o.autoPlacement) == null ? void 0 : n.overflows) || []),
						{ placement: u, overflows: A },
					],
					P = g[v + 1],
					y = P;
				if (!P) {
					let b = (R) => {
							let { placement: O, overflows: k } = R;
							return M(O) && h ? k[0] + k[1] : k[0];
						},
						S = [...m].sort((R, O) => b(R) - b(O));
					y = (
						S.find((R) => R.overflows.slice(0, M(R.placement) ? 2 : 3).every((O) => O <= 0)) || S[0]
					).placement;
				}
				return P || y !== c
					? { data: { index: v + 1, overflows: m }, reset: { placement: y } }
					: {};
			},
		}
	);
});
/** @line 271 */
(function (t) {
	return (
		void 0 === t && (t = {}),
		{
			name: "autoPlacement",
			options: t,
			async fn(e) {
				var n, i, l;
				let { rects: o, middlewareData: a, placement: f, platform: m, elements: g } = e,
					{
						crossAxis: h = !1,
						alignment: v,
						allowedPlacements: w = r,
						autoAlignment: y = !0,
						...b
					} = c(t, e),
					x =
						void 0 !== v || w === r
							? (l = v || null)
								? [...w.filter((t) => s(t) === l), ...(y ? w.filter((t) => s(t) === p(l)) : [])]
								: w.filter((t) => u(t) === t)
							: w,
					R = (null == (n = a.autoPlacement) ? void 0 : n.index) || 0,
					O = x[R];
				if (null == O) return {};
				if (f !== O) return { reset: { placement: x[0] } };
				let P = await m.detectOverflow(e, b),
					A = d(O, o, await (null == m.isRTL ? void 0 : m.isRTL(g.floating))),
					T = [P[u(O)], P[A[0]], P[A[1]]],
					E = [
						...((null == (i = a.autoPlacement) ? void 0 : i.overflows) || []),
						{ placement: O, overflows: T },
					],
					L = x[R + 1],
					C = L;
				if (!L) {
					let t = (t) => {
							let { placement: e, overflows: n } = t;
							return s(e) && h ? n[0] + n[1] : n[0];
						},
						e = [...E].sort((e, n) => t(e) - t(n));
					C = (
						e.find((t) => t.overflows.slice(0, s(t.placement) ? 2 : 3).every((t) => t <= 0)) || e[0]
					).placement;
				}
				return L || C !== f
					? { data: { index: R + 1, overflows: E }, reset: { placement: C } }
					: {};
			},
		}
	);
});
/** @line 278 */
({
	async method(state) {
		var _middlewareData$autoP, _middlewareData$autoP2;
		const { rects, middlewareData, placement, platform, elements } = state;
		const {
			crossAxis = false,
			alignment,
			allowedPlacements = placements,
			autoAlignment = true,
			...detectOverflowOptions
		} = evaluate(options, state);
		const placements$1 =
			alignment !== void 0 || allowedPlacements === placements
				? getPlacementList(alignment || null, autoAlignment, allowedPlacements)
				: allowedPlacements;
		const currentIndex =
			((_middlewareData$autoP = middlewareData.autoPlacement) == null
				? void 0
				: _middlewareData$autoP.index) || 0;
		const currentPlacement = placements$1[currentIndex];
		if (currentPlacement == null) {
			return {};
		}
		if (placement !== currentPlacement) {
			return {
				reset: {
					placement: placements$1[0],
				},
			};
		}
		const overflow = await platform.detectOverflow(state, detectOverflowOptions);
		const alignmentSides = getAlignmentSides(
			currentPlacement,
			rects,
			await (platform.isRTL == null ? void 0 : platform.isRTL(elements.floating)),
		);
		const currentOverflows = [
			overflow[getSide(currentPlacement)],
			overflow[alignmentSides[0]],
			overflow[alignmentSides[1]],
		];
		const allOverflows = [
			...(((_middlewareData$autoP2 = middlewareData.autoPlacement) == null
				? void 0
				: _middlewareData$autoP2.overflows) || []),
			{
				placement: currentPlacement,
				overflows: currentOverflows,
			},
		];
		const nextPlacement = placements$1[currentIndex + 1];
		let resetPlacement = nextPlacement;
		if (!nextPlacement) {
			const getSpace = (_ref) => {
				let { placement: placement2, overflows } = _ref;
				return getAlignment(placement2) && crossAxis ? overflows[0] + overflows[1] : overflows[0];
			};
			const placementsSortedByMostSpace = [...allOverflows].sort(
				(a, b) => getSpace(a) - getSpace(b),
			);
			resetPlacement = (
				placementsSortedByMostSpace.find((d) =>
					d.overflows.slice(0, getAlignment(d.placement) ? 2 : 3).every((v) => v <= 0),
				) || placementsSortedByMostSpace[0]
			).placement;
		}
		if (nextPlacement || resetPlacement !== placement) {
			return {
				data: {
					index: currentIndex + 1,
					overflows: allOverflows,
				},
				reset: {
					placement: resetPlacement,
				},
			};
		}
		return {};
	},
});
/** @line 278 */
({
	async method(e) {
		var i, n;
		let { rects: s, middlewareData: o, placement: c, platform: f, elements: l } = e,
			{
				crossAxis: h = !1,
				alignment: a,
				allowedPlacements: r = G,
				autoAlignment: d = !0,
				...p
			} = D(t, e),
			g = a !== void 0 || r === G ? ht(a || null, d, r) : r,
			v = ((i = o.autoPlacement) == null ? void 0 : i.index) || 0,
			u = g[v];
		if (u == null) return {};
		if (c !== u) return { reset: { placement: g[0] } };
		let w = await f.detectOverflow(e, p),
			x = K(u, s, await (f.isRTL == null ? void 0 : f.isRTL(l.floating))),
			A = [w[T(u)], w[x[0]], w[x[1]]],
			m = [
				...(((n = o.autoPlacement) == null ? void 0 : n.overflows) || []),
				{ placement: u, overflows: A },
			],
			P = g[v + 1],
			y = P;
		if (!P) {
			let b = (R) => {
					let { placement: O, overflows: k } = R;
					return M(O) && h ? k[0] + k[1] : k[0];
				},
				S = [...m].sort((R, O) => b(R) - b(O));
			y = (S.find((R) => R.overflows.slice(0, M(R.placement) ? 2 : 3).every((O) => O <= 0)) || S[0])
				.placement;
		}
		return P || y !== c ? { data: { index: v + 1, overflows: m }, reset: { placement: y } } : {};
	},
});
/** @line 320 */
(_ref) => {
	let { placement: placement2, overflows } = _ref;
	return getAlignment(placement2) && crossAxis ? overflows[0] + overflows[1] : overflows[0];
};
/** @line 355 */
(function (options) {
	if (options === void 0) {
		options = {};
	}
	return {
		name: "flip",
		options,
		async fn(state) {
			var _middlewareData$arrow, _middlewareData$flip;
			const { placement, middlewareData, rects, initialPlacement, platform, elements } = state;
			const {
				mainAxis: checkMainAxis = true,
				crossAxis: checkCrossAxis = true,
				fallbackPlacements: specifiedFallbackPlacements,
				fallbackStrategy = "bestFit",
				fallbackAxisSideDirection = "none",
				flipAlignment = true,
				...detectOverflowOptions
			} = evaluate(options, state);
			if (
				(_middlewareData$arrow = middlewareData.arrow) != null &&
				_middlewareData$arrow.alignmentOffset
			) {
				return {};
			}
			const side = getSide(placement);
			const initialSideAxis = getSideAxis(initialPlacement);
			const isBasePlacement = getSide(initialPlacement) === initialPlacement;
			const rtl = await (platform.isRTL == null ? void 0 : platform.isRTL(elements.floating));
			const fallbackPlacements =
				specifiedFallbackPlacements ||
				(isBasePlacement || !flipAlignment
					? [getOppositePlacement(initialPlacement)]
					: getExpandedPlacements(initialPlacement));
			const hasFallbackAxisSideDirection = fallbackAxisSideDirection !== "none";
			if (!specifiedFallbackPlacements && hasFallbackAxisSideDirection) {
				fallbackPlacements.push(
					...getOppositeAxisPlacements(
						initialPlacement,
						flipAlignment,
						fallbackAxisSideDirection,
						rtl,
					),
				);
			}
			const placements2 = [initialPlacement, ...fallbackPlacements];
			const overflow = await platform.detectOverflow(state, detectOverflowOptions);
			const overflows = [];
			let overflowsData =
				((_middlewareData$flip = middlewareData.flip) == null
					? void 0
					: _middlewareData$flip.overflows) || [];
			if (checkMainAxis) {
				overflows.push(overflow[side]);
			}
			if (checkCrossAxis) {
				const sides2 = getAlignmentSides(placement, rects, rtl);
				overflows.push(overflow[sides2[0]], overflow[sides2[1]]);
			}
			overflowsData = [
				...overflowsData,
				{
					placement,
					overflows,
				},
			];
			if (!overflows.every((side2) => side2 <= 0)) {
				var _middlewareData$flip2, _overflowsData$filter;
				const nextIndex =
					(((_middlewareData$flip2 = middlewareData.flip) == null
						? void 0
						: _middlewareData$flip2.index) || 0) + 1;
				const nextPlacement = placements2[nextIndex];
				if (nextPlacement) {
					const ignoreCrossAxisOverflow =
						checkCrossAxis === "alignment" ? initialSideAxis !== getSideAxis(nextPlacement) : false;
					if (
						!ignoreCrossAxisOverflow || // We leave the current main axis only if every placement on that axis
						// overflows the main axis.
						overflowsData.every((d) =>
							getSideAxis(d.placement) === initialSideAxis ? d.overflows[0] > 0 : true,
						)
					) {
						return {
							data: {
								index: nextIndex,
								overflows: overflowsData,
							},
							reset: {
								placement: nextPlacement,
							},
						};
					}
				}
				let resetPlacement =
					(_overflowsData$filter = overflowsData
						.filter((d) => d.overflows[0] <= 0)
						.sort((a, b) => a.overflows[1] - b.overflows[1])[0]) == null
						? void 0
						: _overflowsData$filter.placement;
				if (!resetPlacement) {
					if (fallbackStrategy === "bestFit") {
						var _overflowsData$filter2;
						resetPlacement =
							(_overflowsData$filter2 = overflowsData
								.filter((d) => {
									const currentSideAxis = getSideAxis(d.placement);
									return (
										!hasFallbackAxisSideDirection ||
										currentSideAxis === initialSideAxis || // Create a bias to the `y` side axis due to horizontal
										// reading directions favoring greater width.
										currentSideAxis === "y"
									);
								})
								.map((d) => [
									d.placement,
									d.overflows.reduce((acc, overflow2) => acc + (overflow2 > 0 ? overflow2 : 0), 0),
								])
								.sort((a, b) => a[1] - b[1])[0]) == null
								? void 0
								: _overflowsData$filter2[0];
					} else if (fallbackStrategy === "initialPlacement") {
						resetPlacement = initialPlacement;
					}
				}
				if (placement !== resetPlacement) {
					return {
						reset: {
							placement: resetPlacement,
						},
					};
				}
			}
			return {};
		},
	};
});
/** @line 355 */
(function (t) {
	return (
		t === void 0 && (t = {}),
		{
			name: "flip",
			options: t,
			async fn(e) {
				var i, n;
				let {
						placement: s,
						middlewareData: o,
						rects: c,
						initialPlacement: f,
						platform: l,
						elements: h,
					} = e,
					{
						mainAxis: a = !0,
						crossAxis: r = !0,
						fallbackPlacements: d,
						fallbackStrategy: p = "bestFit",
						fallbackAxisSideDirection: g = "none",
						flipAlignment: v = !0,
						...u
					} = D(t, e);
				if ((i = o.arrow) != null && i.alignmentOffset) return {};
				let w = T(s),
					x = C(f),
					A = T(f) === f,
					m = await (l.isRTL == null ? void 0 : l.isRTL(h.floating)),
					P = d || (A || !v ? [Y(f)] : et(f)),
					y = g !== "none";
				!d && y && P.push(...nt(f, v, g, m));
				let b = [f, ...P],
					S = await l.detectOverflow(e, u),
					R = [],
					O = ((n = o.flip) == null ? void 0 : n.overflows) || [];
				if ((a && R.push(S[w]), r)) {
					let $ = K(s, c, m);
					R.push(S[$[0]], S[$[1]]);
				}
				if (((O = [...O, { placement: s, overflows: R }]), !R.every(($) => $ <= 0))) {
					var k, j;
					let $ = (((k = o.flip) == null ? void 0 : k.index) || 0) + 1,
						U = b[$];
					if (
						U &&
						(!(r === "alignment" ? x !== C(U) : !1) ||
							O.every((E) => (C(E.placement) === x ? E.overflows[0] > 0 : !0)))
					)
						return { data: { index: $, overflows: O }, reset: { placement: U } };
					let V =
						(j = O.filter((L) => L.overflows[0] <= 0).sort(
							(L, E) => L.overflows[1] - E.overflows[1],
						)[0]) == null
							? void 0
							: j.placement;
					if (!V)
						if (p === "bestFit") {
							var F;
							V =
								(F = O.filter((L) => {
									let E = C(L.placement);
									return !y || E === x || E === "y";
								})
									.map((L) => [
										L.placement,
										L.overflows.reduce((E, tt) => E + (tt > 0 ? tt : 0), 0),
									])
									.sort((L, E) => L[1] - E[1])[0]) == null
									? void 0
									: F[0];
						} else p === "initialPlacement" && (V = f);
					if (s !== V) return { reset: { placement: V } };
				}
				return {};
			},
		}
	);
});
/** @line 362 */
({
	async method(state) {
		var _middlewareData$arrow, _middlewareData$flip;
		const { placement, middlewareData, rects, initialPlacement, platform, elements } = state;
		const {
			mainAxis: checkMainAxis = true,
			crossAxis: checkCrossAxis = true,
			fallbackPlacements: specifiedFallbackPlacements,
			fallbackStrategy = "bestFit",
			fallbackAxisSideDirection = "none",
			flipAlignment = true,
			...detectOverflowOptions
		} = evaluate(options, state);
		if (
			(_middlewareData$arrow = middlewareData.arrow) != null &&
			_middlewareData$arrow.alignmentOffset
		) {
			return {};
		}
		const side = getSide(placement);
		const initialSideAxis = getSideAxis(initialPlacement);
		const isBasePlacement = getSide(initialPlacement) === initialPlacement;
		const rtl = await (platform.isRTL == null ? void 0 : platform.isRTL(elements.floating));
		const fallbackPlacements =
			specifiedFallbackPlacements ||
			(isBasePlacement || !flipAlignment
				? [getOppositePlacement(initialPlacement)]
				: getExpandedPlacements(initialPlacement));
		const hasFallbackAxisSideDirection = fallbackAxisSideDirection !== "none";
		if (!specifiedFallbackPlacements && hasFallbackAxisSideDirection) {
			fallbackPlacements.push(
				...getOppositeAxisPlacements(
					initialPlacement,
					flipAlignment,
					fallbackAxisSideDirection,
					rtl,
				),
			);
		}
		const placements2 = [initialPlacement, ...fallbackPlacements];
		const overflow = await platform.detectOverflow(state, detectOverflowOptions);
		const overflows = [];
		let overflowsData =
			((_middlewareData$flip = middlewareData.flip) == null
				? void 0
				: _middlewareData$flip.overflows) || [];
		if (checkMainAxis) {
			overflows.push(overflow[side]);
		}
		if (checkCrossAxis) {
			const sides2 = getAlignmentSides(placement, rects, rtl);
			overflows.push(overflow[sides2[0]], overflow[sides2[1]]);
		}
		overflowsData = [
			...overflowsData,
			{
				placement,
				overflows,
			},
		];
		if (!overflows.every((side2) => side2 <= 0)) {
			var _middlewareData$flip2, _overflowsData$filter;
			const nextIndex =
				(((_middlewareData$flip2 = middlewareData.flip) == null
					? void 0
					: _middlewareData$flip2.index) || 0) + 1;
			const nextPlacement = placements2[nextIndex];
			if (nextPlacement) {
				const ignoreCrossAxisOverflow =
					checkCrossAxis === "alignment" ? initialSideAxis !== getSideAxis(nextPlacement) : false;
				if (
					!ignoreCrossAxisOverflow || // We leave the current main axis only if every placement on that axis
					// overflows the main axis.
					overflowsData.every((d) =>
						getSideAxis(d.placement) === initialSideAxis ? d.overflows[0] > 0 : true,
					)
				) {
					return {
						data: {
							index: nextIndex,
							overflows: overflowsData,
						},
						reset: {
							placement: nextPlacement,
						},
					};
				}
			}
			let resetPlacement =
				(_overflowsData$filter = overflowsData
					.filter((d) => d.overflows[0] <= 0)
					.sort((a, b) => a.overflows[1] - b.overflows[1])[0]) == null
					? void 0
					: _overflowsData$filter.placement;
			if (!resetPlacement) {
				if (fallbackStrategy === "bestFit") {
					var _overflowsData$filter2;
					resetPlacement =
						(_overflowsData$filter2 = overflowsData
							.filter((d) => {
								const currentSideAxis = getSideAxis(d.placement);
								return (
									!hasFallbackAxisSideDirection ||
									currentSideAxis === initialSideAxis || // Create a bias to the `y` side axis due to horizontal
									// reading directions favoring greater width.
									currentSideAxis === "y"
								);
							})
							.map((d) => [
								d.placement,
								d.overflows.reduce((acc, overflow2) => acc + (overflow2 > 0 ? overflow2 : 0), 0),
							])
							.sort((a, b) => a[1] - b[1])[0]) == null
							? void 0
							: _overflowsData$filter2[0];
				} else if (fallbackStrategy === "initialPlacement") {
					resetPlacement = initialPlacement;
				}
			}
			if (placement !== resetPlacement) {
				return {
					reset: {
						placement: resetPlacement,
					},
				};
			}
		}
		return {};
	},
});
/** @line 362 */
({
	async method(e) {
		var i, n;
		let {
				placement: s,
				middlewareData: o,
				rects: c,
				initialPlacement: f,
				platform: l,
				elements: h,
			} = e,
			{
				mainAxis: a = !0,
				crossAxis: r = !0,
				fallbackPlacements: d,
				fallbackStrategy: p = "bestFit",
				fallbackAxisSideDirection: g = "none",
				flipAlignment: v = !0,
				...u
			} = D(t, e);
		if ((i = o.arrow) != null && i.alignmentOffset) return {};
		let w = T(s),
			x = C(f),
			A = T(f) === f,
			m = await (l.isRTL == null ? void 0 : l.isRTL(h.floating)),
			P = d || (A || !v ? [Y(f)] : et(f)),
			y = g !== "none";
		!d && y && P.push(...nt(f, v, g, m));
		let b = [f, ...P],
			S = await l.detectOverflow(e, u),
			R = [],
			O = ((n = o.flip) == null ? void 0 : n.overflows) || [];
		if ((a && R.push(S[w]), r)) {
			let $ = K(s, c, m);
			R.push(S[$[0]], S[$[1]]);
		}
		if (((O = [...O, { placement: s, overflows: R }]), !R.every(($) => $ <= 0))) {
			var k, j;
			let $ = (((k = o.flip) == null ? void 0 : k.index) || 0) + 1,
				U = b[$];
			if (
				U &&
				(!(r === "alignment" ? x !== C(U) : !1) ||
					O.every((E) => (C(E.placement) === x ? E.overflows[0] > 0 : !0)))
			)
				return { data: { index: $, overflows: O }, reset: { placement: U } };
			let V =
				(j = O.filter((L) => L.overflows[0] <= 0).sort(
					(L, E) => L.overflows[1] - E.overflows[1],
				)[0]) == null
					? void 0
					: j.placement;
			if (!V)
				if (p === "bestFit") {
					var F;
					V =
						(F = O.filter((L) => {
							let E = C(L.placement);
							return !y || E === x || E === "y";
						})
							.map((L) => [L.placement, L.overflows.reduce((E, tt) => E + (tt > 0 ? tt : 0), 0)])
							.sort((L, E) => L[1] - E[1])[0]) == null
							? void 0
							: F[0];
				} else p === "initialPlacement" && (V = f);
			if (s !== V) return { reset: { placement: V } };
		}
		return {};
	},
});
/** @line 470 */
(function getSideOffsets(overflow, rect) {
	return {
		top: overflow.top - rect.height,
		right: overflow.right - rect.width,
		bottom: overflow.bottom - rect.height,
		left: overflow.left - rect.width,
	};
});
/** @line 486 */
(function (options) {
	if (options === void 0) {
		options = {};
	}
	return {
		name: "hide",
		options,
		async fn(state) {
			const { rects, platform } = state;
			const { strategy = "referenceHidden", ...detectOverflowOptions } = evaluate(options, state);
			const escaped = strategy === "escaped";
			const overflow = await platform.detectOverflow(state, {
				...detectOverflowOptions,
				...(escaped
					? {
							altBoundary: true,
						}
					: {
							elementContext: "reference",
						}),
			});
			const offsets = getSideOffsets(overflow, escaped ? rects.floating : rects.reference);
			return {
				data: {
					[strategy + "Offsets"]: offsets,
					[strategy]: isAnySideFullyClipped(offsets),
				},
			};
		},
	};
});
/** @line 486 */
(function (t) {
	return (
		t === void 0 && (t = {}),
		{
			name: "hide",
			options: t,
			async fn(e) {
				let { rects: i, platform: n } = e,
					{ strategy: s = "referenceHidden", ...o } = D(t, e),
					c = s === "escaped",
					f = await n.detectOverflow(e, {
						...o,
						...(c ? { altBoundary: !0 } : { elementContext: "reference" }),
					}),
					l = wt(f, c ? i.floating : i.reference);
				return { data: { [s + "Offsets"]: l, [s]: vt(l) } };
			},
		}
	);
});
/** @line 486 */
(function (t) {
	return (
		void 0 === t && (t = {}),
		{
			name: "hide",
			options: t,
			async fn(e) {
				var n, i;
				let { rects: r, platform: o } = e,
					{ strategy: a = "referenceHidden", ...f } = c(t, e),
					u = "escaped" === a,
					s =
						((n = await o.detectOverflow(e, {
							...f,
							...(u ? { altBoundary: !0 } : { elementContext: "reference" }),
						})),
						(i = u ? r.floating : r.reference),
						{
							top: n.top - i.height,
							right: n.right - i.width,
							bottom: n.bottom - i.height,
							left: n.left - i.width,
						});
				return { data: { [a + "Offsets"]: s, [a]: l.some((t) => s[t] >= 0) } };
			},
		}
	);
});
/** @line 493 */
({
	async method(state) {
		const { rects, platform } = state;
		const { strategy = "referenceHidden", ...detectOverflowOptions } = evaluate(options, state);
		const escaped = strategy === "escaped";
		const overflow = await platform.detectOverflow(state, {
			...detectOverflowOptions,
			...(escaped
				? {
						altBoundary: true,
					}
				: {
						elementContext: "reference",
					}),
		});
		const offsets = getSideOffsets(overflow, escaped ? rects.floating : rects.reference);
		return {
			data: {
				[strategy + "Offsets"]: offsets,
				[strategy]: isAnySideFullyClipped(offsets),
			},
		};
	},
});
/** @line 493 */
({
	async method(e) {
		let { rects: i, platform: n } = e,
			{ strategy: s = "referenceHidden", ...o } = D(t, e),
			c = s === "escaped",
			f = await n.detectOverflow(e, {
				...o,
				...(c ? { altBoundary: !0 } : { elementContext: "reference" }),
			}),
			l = wt(f, c ? i.floating : i.reference);
		return { data: { [s + "Offsets"]: l, [s]: vt(l) } };
	},
});
/** @line 530 */
(function getBoundingRect(rects) {
	return getClientRect(
		min(...rects.map((rect) => rect.left)),
		min(...rects.map((rect) => rect.top)),
		max(...rects.map((rect) => rect.right)),
		max(...rects.map((rect) => rect.bottom)),
	);
});
/** @line 533 */
(function getRectsByLine(rects) {
	const sortedRects = rects.slice().sort((a, b) => a.y - b.y);
	const groups = [];
	let prevRect = null;
	for (let i = 0; i < sortedRects.length; i++) {
		const rect = sortedRects[i];
		if (!prevRect || rect.y - prevRect.y > prevRect.height / 2) {
			groups.push([rect]);
		} else {
			groups[groups.length - 1].push(rect);
		}
		prevRect = rect;
	}
	return groups.map(getBoundingRect);
});
/** @line 553 */
(function (options) {
	if (options === void 0) {
		options = {};
	}
	return {
		name: "inline",
		options,
		async fn(state) {
			const { placement, elements, rects, platform, strategy } = state;
			const { padding = 2, x, y } = evaluate(options, state);
			const nativeClientRects = Array.from(
				(await (platform.getClientRects == null
					? void 0
					: platform.getClientRects(elements.reference))) || [],
			);
			if (!nativeClientRects.length) {
				return {};
			}
			const clientRects = getRectsByLine(nativeClientRects);
			const fallback = getBoundingRect(nativeClientRects);
			const paddingObject = getPaddingObject(padding);
			function getBoundingClientRect() {
				if (
					clientRects.length === 2 &&
					(clientRects[0].left > clientRects[1].right ||
						clientRects[1].left > clientRects[0].right) &&
					x != null &&
					y != null
				) {
					return (
						clientRects.find(
							(rect) =>
								x > rect.left - paddingObject.left &&
								x < rect.right + paddingObject.right &&
								y > rect.top - paddingObject.top &&
								y < rect.bottom + paddingObject.bottom,
						) || fallback
					);
				}
				if (clientRects.length >= 2) {
					if (getSideAxis(placement) === "y") {
						const firstRect = clientRects[0];
						const lastRect = clientRects[clientRects.length - 1];
						const { left, right } = getSide(placement) === "top" ? firstRect : lastRect;
						return getClientRect(left, firstRect.top, right, lastRect.bottom);
					}
					const isLeftSide = getSide(placement) === "left";
					const maxRight = max(...clientRects.map((rect) => rect.right));
					const minLeft = min(...clientRects.map((rect) => rect.left));
					const measureRects = clientRects.filter((rect) =>
						isLeftSide ? rect.left === minLeft : rect.right === maxRight,
					);
					return getClientRect(
						minLeft,
						measureRects[0].top,
						maxRight,
						measureRects[measureRects.length - 1].bottom,
					);
				}
				return fallback;
			}
			const resetRects = await platform.getElementRects({
				reference: {
					getBoundingClientRect,
				},
				floating: elements.floating,
				strategy,
			});
			if (
				rects.reference.x !== resetRects.reference.x ||
				rects.reference.y !== resetRects.reference.y ||
				rects.reference.width !== resetRects.reference.width ||
				rects.reference.height !== resetRects.reference.height
			) {
				return {
					reset: {
						rects: resetRects,
					},
				};
			}
			return {};
		},
	};
});
/** @line 553 */
(function (t) {
	return (
		t === void 0 && (t = {}),
		{
			name: "inline",
			options: t,
			async fn(e) {
				let { placement: i, elements: n, rects: s, platform: o, strategy: c } = e,
					{ padding: f = 2, x: l, y: h } = D(t, e),
					a = Array.from(
						(await (o.getClientRects == null ? void 0 : o.getClientRects(n.reference))) || [],
					);
				if (!a.length) return {};
				let r = At(a),
					d = st(a),
					p = N(f);
				function g() {
					if (
						r.length === 2 &&
						(r[0].left > r[1].right || r[1].left > r[0].right) &&
						l != null &&
						h != null
					)
						return (
							r.find(
								(u) =>
									l > u.left - p.left &&
									l < u.right + p.right &&
									h > u.top - p.top &&
									h < u.bottom + p.bottom,
							) || d
						);
					if (r.length >= 2) {
						if (C(i) === "y") {
							let m = r[0],
								P = r[r.length - 1],
								{ left: y, right: b } = T(i) === "top" ? m : P;
							return Q(y, m.top, b, P.bottom);
						}
						let u = T(i) === "left",
							w = B(...r.map((m) => m.right)),
							x = _(...r.map((m) => m.left)),
							A = r.filter((m) => (u ? m.left === x : m.right === w));
						return Q(x, A[0].top, w, A[A.length - 1].bottom);
					}
					return d;
				}
				let v = await o.getElementRects({
					reference: { getBoundingClientRect: g },
					floating: n.floating,
					strategy: c,
				});
				return s.reference.x !== v.reference.x ||
					s.reference.y !== v.reference.y ||
					s.reference.width !== v.reference.width ||
					s.reference.height !== v.reference.height
					? { reset: { rects: v } }
					: {};
			},
		}
	);
});
/** @line 553 */
(function (t) {
	return (
		void 0 === t && (t = {}),
		{
			name: "inline",
			options: t,
			async fn(e) {
				let { placement: n, elements: i, rects: l, platform: r, strategy: f } = e,
					{ padding: s = 2, x: m, y: g } = c(t, e),
					d = Array.from(
						(await (null == r.getClientRects ? void 0 : r.getClientRects(i.reference))) || [],
					);
				if (!d.length) return {};
				let p = (function (t) {
						let e = t.slice().sort((t, e) => t.y - e.y),
							n = [],
							i = null;
						for (let t = 0; t < e.length; t++) {
							let l = e[t];
							(!i || l.y - i.y > i.height / 2 ? n.push([l]) : n[n.length - 1].push(l), (i = l));
						}
						return n.map(L);
					})(d),
					v = L(d),
					y = w(s),
					b = await r.getElementRects({
						reference: {
							getBoundingClientRect: function () {
								if (
									2 === p.length &&
									(p[0].left > p[1].right || p[1].left > p[0].right) &&
									null != m &&
									null != g
								)
									return (
										p.find(
											(t) =>
												m > t.left - y.left &&
												m < t.right + y.right &&
												g > t.top - y.top &&
												g < t.bottom + y.bottom,
										) || v
									);
								if (p.length >= 2) {
									if ("y" === h(n)) {
										let t = p[0],
											e = p[p.length - 1],
											{ left: i, right: l } = "top" === u(n) ? t : e;
										return E(i, t.top, l, e.bottom);
									}
									let t = "left" === u(n),
										e = a(...p.map((t) => t.right)),
										i = o(...p.map((t) => t.left)),
										l = p.filter((n) => (t ? n.left === i : n.right === e));
									return E(i, l[0].top, e, l[l.length - 1].bottom);
								}
								return v;
							},
						},
						floating: i.floating,
						strategy: f,
					});
				return l.reference.x !== b.reference.x ||
					l.reference.y !== b.reference.y ||
					l.reference.width !== b.reference.width ||
					l.reference.height !== b.reference.height
					? { reset: { rects: b } }
					: {};
			},
		}
	);
});
/** @line 560 */
({
	async method(state) {
		const { placement, elements, rects, platform, strategy } = state;
		const { padding = 2, x, y } = evaluate(options, state);
		const nativeClientRects = Array.from(
			(await (platform.getClientRects == null
				? void 0
				: platform.getClientRects(elements.reference))) || [],
		);
		if (!nativeClientRects.length) {
			return {};
		}
		const clientRects = getRectsByLine(nativeClientRects);
		const fallback = getBoundingRect(nativeClientRects);
		const paddingObject = getPaddingObject(padding);
		function getBoundingClientRect() {
			if (
				clientRects.length === 2 &&
				(clientRects[0].left > clientRects[1].right ||
					clientRects[1].left > clientRects[0].right) &&
				x != null &&
				y != null
			) {
				return (
					clientRects.find(
						(rect) =>
							x > rect.left - paddingObject.left &&
							x < rect.right + paddingObject.right &&
							y > rect.top - paddingObject.top &&
							y < rect.bottom + paddingObject.bottom,
					) || fallback
				);
			}
			if (clientRects.length >= 2) {
				if (getSideAxis(placement) === "y") {
					const firstRect = clientRects[0];
					const lastRect = clientRects[clientRects.length - 1];
					const { left, right } = getSide(placement) === "top" ? firstRect : lastRect;
					return getClientRect(left, firstRect.top, right, lastRect.bottom);
				}
				const isLeftSide = getSide(placement) === "left";
				const maxRight = max(...clientRects.map((rect) => rect.right));
				const minLeft = min(...clientRects.map((rect) => rect.left));
				const measureRects = clientRects.filter((rect) =>
					isLeftSide ? rect.left === minLeft : rect.right === maxRight,
				);
				return getClientRect(
					minLeft,
					measureRects[0].top,
					maxRight,
					measureRects[measureRects.length - 1].bottom,
				);
			}
			return fallback;
		}
		const resetRects = await platform.getElementRects({
			reference: {
				getBoundingClientRect,
			},
			floating: elements.floating,
			strategy,
		});
		if (
			rects.reference.x !== resetRects.reference.x ||
			rects.reference.y !== resetRects.reference.y ||
			rects.reference.width !== resetRects.reference.width ||
			rects.reference.height !== resetRects.reference.height
		) {
			return {
				reset: {
					rects: resetRects,
				},
			};
		}
		return {};
	},
});
/** @line 560 */
({
	async method(e) {
		let { placement: i, elements: n, rects: s, platform: o, strategy: c } = e,
			{ padding: f = 2, x: l, y: h } = D(t, e),
			a = Array.from(
				(await (o.getClientRects == null ? void 0 : o.getClientRects(n.reference))) || [],
			);
		if (!a.length) return {};
		let r = At(a),
			d = st(a),
			p = N(f);
		function g() {
			if (
				r.length === 2 &&
				(r[0].left > r[1].right || r[1].left > r[0].right) &&
				l != null &&
				h != null
			)
				return (
					r.find(
						(u) =>
							l > u.left - p.left &&
							l < u.right + p.right &&
							h > u.top - p.top &&
							h < u.bottom + p.bottom,
					) || d
				);
			if (r.length >= 2) {
				if (C(i) === "y") {
					let m = r[0],
						P = r[r.length - 1],
						{ left: y, right: b } = T(i) === "top" ? m : P;
					return Q(y, m.top, b, P.bottom);
				}
				let u = T(i) === "left",
					w = B(...r.map((m) => m.right)),
					x = _(...r.map((m) => m.left)),
					A = r.filter((m) => (u ? m.left === x : m.right === w));
				return Q(x, A[0].top, w, A[A.length - 1].bottom);
			}
			return d;
		}
		let v = await o.getElementRects({
			reference: { getBoundingClientRect: g },
			floating: n.floating,
			strategy: c,
		});
		return s.reference.x !== v.reference.x ||
			s.reference.y !== v.reference.y ||
			s.reference.width !== v.reference.width ||
			s.reference.height !== v.reference.height
			? { reset: { rects: v } }
			: {};
	},
});
/** @line 587 */
(function getBoundingClientRect() {
	if (
		clientRects.length === 2 &&
		(clientRects[0].left > clientRects[1].right || clientRects[1].left > clientRects[0].right) &&
		x != null &&
		y != null
	) {
		return (
			clientRects.find(
				(rect) =>
					x > rect.left - paddingObject.left &&
					x < rect.right + paddingObject.right &&
					y > rect.top - paddingObject.top &&
					y < rect.bottom + paddingObject.bottom,
			) || fallback
		);
	}
	if (clientRects.length >= 2) {
		if (getSideAxis(placement) === "y") {
			const firstRect = clientRects[0];
			const lastRect = clientRects[clientRects.length - 1];
			const { left, right } = getSide(placement) === "top" ? firstRect : lastRect;
			return getClientRect(left, firstRect.top, right, lastRect.bottom);
		}
		const isLeftSide = getSide(placement) === "left";
		const maxRight = max(...clientRects.map((rect) => rect.right));
		const minLeft = min(...clientRects.map((rect) => rect.left));
		const measureRects = clientRects.filter((rect) =>
			isLeftSide ? rect.left === minLeft : rect.right === maxRight,
		);
		return getClientRect(
			minLeft,
			measureRects[0].top,
			maxRight,
			measureRects[measureRects.length - 1].bottom,
		);
	}
	return fallback;
});
/** @line 587 */
(function g() {
	if (
		r.length === 2 &&
		(r[0].left > r[1].right || r[1].left > r[0].right) &&
		l != null &&
		h != null
	)
		return (
			r.find(
				(u) =>
					l > u.left - p.left &&
					l < u.right + p.right &&
					h > u.top - p.top &&
					h < u.bottom + p.bottom,
			) || d
		);
	if (r.length >= 2) {
		if (C(i) === "y") {
			let m = r[0],
				P = r[r.length - 1],
				{ left: y, right: b } = T(i) === "top" ? m : P;
			return Q(y, m.top, b, P.bottom);
		}
		let u = T(i) === "left",
			w = B(...r.map((m) => m.right)),
			x = _(...r.map((m) => m.left)),
			A = r.filter((m) => (u ? m.left === x : m.right === w));
		return Q(x, A[0].top, w, A[A.length - 1].bottom);
	}
	return d;
});
/** @line 587 */
(function () {
	if (
		2 === p.length &&
		(p[0].left > p[1].right || p[1].left > p[0].right) &&
		null != m &&
		null != g
	)
		return (
			p.find(
				(t) =>
					m > t.left - y.left &&
					m < t.right + y.right &&
					g > t.top - y.top &&
					g < t.bottom + y.bottom,
			) || v
		);
	if (p.length >= 2) {
		if ("y" === h(n)) {
			let t = p[0],
				e = p[p.length - 1],
				{ left: i, right: l } = "top" === u(n) ? t : e;
			return E(i, t.top, l, e.bottom);
		}
		let t = "left" === u(n),
			e = a(...p.map((t) => t.right)),
			i = o(...p.map((t) => t.left)),
			l = p.filter((n) => (t ? n.left === i : n.right === e));
		return E(i, l[0].top, e, l[l.length - 1].bottom);
	}
	return v;
});
/** @line 591 */
(rect) =>
	x > rect.left - paddingObject.left &&
	x < rect.right + paddingObject.right &&
	y > rect.top - paddingObject.top &&
	y < rect.bottom + paddingObject.bottom;
/** @line 637 */
(async function convertValueToCoords(state, options) {
	const { placement, platform, elements } = state;
	const rtl = await (platform.isRTL == null ? void 0 : platform.isRTL(elements.floating));
	const side = getSide(placement);
	const alignment = getAlignment(placement);
	const isVertical = getSideAxis(placement) === "y";
	const mainAxisMulti = originSides.has(side) ? -1 : 1;
	const crossAxisMulti = rtl && isVertical ? -1 : 1;
	const rawValue = evaluate(options, state);
	let mainAxis;
	let crossAxis = 0;
	let alignmentAxis;
	if (typeof rawValue === "number") {
		mainAxis = rawValue;
	} else {
		mainAxis = rawValue.mainAxis || 0;
		crossAxis = rawValue.crossAxis || 0;
		alignmentAxis = rawValue.alignmentAxis;
	}
	if (alignment && typeof alignmentAxis === "number") {
		crossAxis = alignment === "end" ? alignmentAxis * -1 : alignmentAxis;
	}
	return isVertical
		? {
				x: crossAxis * crossAxisMulti,
				y: mainAxis * mainAxisMulti,
			}
		: {
				x: mainAxis * mainAxisMulti,
				y: crossAxis * crossAxisMulti,
			};
});
/** @line 637 */
(async function Ot(t, e) {
	let { placement: i, platform: n, elements: s } = t,
		o = await (n.isRTL == null ? void 0 : n.isRTL(s.floating)),
		c = T(i),
		f = M(i),
		l = C(i) === "y",
		h = rt.has(c) ? -1 : 1,
		a = o && l ? -1 : 1,
		r = D(e, t),
		d,
		p = 0,
		g;
	return (
		typeof r == "number"
			? (d = r)
			: ((d = r.mainAxis || 0), (p = r.crossAxis || 0), (g = r.alignmentAxis)),
		f && typeof g == "number" && (p = f === "end" ? g * -1 : g),
		l ? { x: p * a, y: d * h } : { x: d * h, y: p * a }
	);
});
/** @line 679 */
(function (options) {
	if (options === void 0) {
		options = 0;
	}
	return {
		name: "offset",
		options,
		async fn(state) {
			var _middlewareData$offse, _middlewareData$arrow;
			const { x, y, placement, middlewareData } = state;
			const diffCoords = await convertValueToCoords(state, options);
			if (
				placement ===
					((_middlewareData$offse = middlewareData.offset) == null
						? void 0
						: _middlewareData$offse.placement) &&
				(_middlewareData$arrow = middlewareData.arrow) != null &&
				_middlewareData$arrow.alignmentOffset
			) {
				return {};
			}
			return {
				x: x + diffCoords.x,
				y: y + diffCoords.y,
				data: {
					...diffCoords,
					placement,
				},
			};
		},
	};
});
/** @line 679 */
(function (t) {
	return (
		t === void 0 && (t = 0),
		{
			name: "offset",
			options: t,
			async fn(e) {
				var i, n;
				let { x: s, y: o, placement: c, middlewareData: f } = e,
					l = await Ot(e, t);
				return c === ((i = f.offset) == null ? void 0 : i.placement) &&
					(n = f.arrow) != null &&
					n.alignmentOffset
					? {}
					: { x: s + l.x, y: o + l.y, data: { ...l, placement: c } };
			},
		}
	);
});
/** @line 679 */
(function (t) {
	return (
		void 0 === t && (t = 0),
		{
			name: "offset",
			options: t,
			async fn(e) {
				var n, i;
				let { x: l, y: r, placement: o, middlewareData: a } = e,
					f = await (async function (t, e) {
						let n,
							i,
							{ placement: l, platform: r, elements: o } = t,
							a = await (null == r.isRTL ? void 0 : r.isRTL(o.floating)),
							f = u(l),
							m = s(l),
							g = "y" === h(l),
							d = D.has(f) ? -1 : 1,
							p = a && g ? -1 : 1,
							v = c(e, t),
							w = 0;
						return (
							"number" == typeof v
								? (n = v)
								: ((n = v.mainAxis || 0), (w = v.crossAxis || 0), (i = v.alignmentAxis)),
							m && "number" == typeof i && (w = "end" === m ? -1 * i : i),
							g ? { x: w * p, y: n * d } : { x: n * d, y: w * p }
						);
					})(e, t);
				return o === (null == (n = a.offset) ? void 0 : n.placement) &&
					null != (i = a.arrow) &&
					i.alignmentOffset
					? {}
					: { x: l + f.x, y: r + f.y, data: { ...f, placement: o } };
			},
		}
	);
});
/** @line 686 */
({
	async method(state) {
		var _middlewareData$offse, _middlewareData$arrow;
		const { x, y, placement, middlewareData } = state;
		const diffCoords = await convertValueToCoords(state, options);
		if (
			placement ===
				((_middlewareData$offse = middlewareData.offset) == null
					? void 0
					: _middlewareData$offse.placement) &&
			(_middlewareData$arrow = middlewareData.arrow) != null &&
			_middlewareData$arrow.alignmentOffset
		) {
			return {};
		}
		return {
			x: x + diffCoords.x,
			y: y + diffCoords.y,
			data: {
				...diffCoords,
				placement,
			},
		};
	},
});
/** @line 686 */
({
	async method(e) {
		var i, n;
		let { x: s, y: o, placement: c, middlewareData: f } = e,
			l = await Ot(e, t);
		return c === ((i = f.offset) == null ? void 0 : i.placement) &&
			(n = f.arrow) != null &&
			n.alignmentOffset
			? {}
			: { x: s + l.x, y: o + l.y, data: { ...l, placement: c } };
	},
});
/** @line 718 */
(function (options) {
	if (options === void 0) {
		options = {};
	}
	return {
		name: "shift",
		options,
		async fn(state) {
			const { x, y, placement, platform } = state;
			const {
				mainAxis: checkMainAxis = true,
				crossAxis: checkCrossAxis = false,
				limiter = {
					fn: (_ref) => {
						let { x: x2, y: y2 } = _ref;
						return {
							x: x2,
							y: y2,
						};
					},
				},
				...detectOverflowOptions
			} = evaluate(options, state);
			const overflow = await platform.detectOverflow(state, detectOverflowOptions);
			const crossAxis = getSideAxis(placement);
			const mainAxis = getOppositeAxis(crossAxis);
			let mainAxisCoord = state[mainAxis];
			let crossAxisCoord = state[crossAxis];
			const clampCoord = (axis, coord) =>
				clamp(
					coord + overflow[axis === "y" ? "top" : "left"],
					coord,
					coord - overflow[axis === "y" ? "bottom" : "right"],
				);
			if (checkMainAxis) {
				mainAxisCoord = clampCoord(mainAxis, mainAxisCoord);
			}
			if (checkCrossAxis) {
				crossAxisCoord = clampCoord(crossAxis, crossAxisCoord);
			}
			const limitedCoords = limiter.fn({
				...state,
				[mainAxis]: mainAxisCoord,
				[crossAxis]: crossAxisCoord,
			});
			return {
				...limitedCoords,
				data: {
					x: limitedCoords.x - x,
					y: limitedCoords.y - y,
					enabled: {
						[mainAxis]: checkMainAxis,
						[crossAxis]: checkCrossAxis,
					},
				},
			};
		},
	};
});
/** @line 718 */
(function (t) {
	return (
		t === void 0 && (t = {}),
		{
			name: "shift",
			options: t,
			async fn(e) {
				let { x: i, y: n, placement: s, platform: o } = e,
					{
						mainAxis: c = !0,
						crossAxis: f = !1,
						limiter: l = {
							fn: (w) => {
								let { x, y: A } = w;
								return { x, y: A };
							},
						},
						...h
					} = D(t, e),
					a = await o.detectOverflow(e, h),
					r = C(s),
					d = X(r),
					p = e[d],
					g = e[r],
					v = (w, x) =>
						J(x + a[w === "y" ? "top" : "left"], x, x - a[w === "y" ? "bottom" : "right"]);
				(c && (p = v(d, p)), f && (g = v(r, g)));
				let u = l.fn({ ...e, [d]: p, [r]: g });
				return { ...u, data: { x: u.x - i, y: u.y - n, enabled: { [d]: c, [r]: f } } };
			},
		}
	);
});
/** @line 725 */
({
	async method(state) {
		const { x, y, placement, platform } = state;
		const {
			mainAxis: checkMainAxis = true,
			crossAxis: checkCrossAxis = false,
			limiter = {
				fn: (_ref) => {
					let { x: x2, y: y2 } = _ref;
					return {
						x: x2,
						y: y2,
					};
				},
			},
			...detectOverflowOptions
		} = evaluate(options, state);
		const overflow = await platform.detectOverflow(state, detectOverflowOptions);
		const crossAxis = getSideAxis(placement);
		const mainAxis = getOppositeAxis(crossAxis);
		let mainAxisCoord = state[mainAxis];
		let crossAxisCoord = state[crossAxis];
		const clampCoord = (axis, coord) =>
			clamp(
				coord + overflow[axis === "y" ? "top" : "left"],
				coord,
				coord - overflow[axis === "y" ? "bottom" : "right"],
			);
		if (checkMainAxis) {
			mainAxisCoord = clampCoord(mainAxis, mainAxisCoord);
		}
		if (checkCrossAxis) {
			crossAxisCoord = clampCoord(crossAxis, crossAxisCoord);
		}
		const limitedCoords = limiter.fn({
			...state,
			[mainAxis]: mainAxisCoord,
			[crossAxis]: crossAxisCoord,
		});
		return {
			...limitedCoords,
			data: {
				x: limitedCoords.x - x,
				y: limitedCoords.y - y,
				enabled: {
					[mainAxis]: checkMainAxis,
					[crossAxis]: checkCrossAxis,
				},
			},
		};
	},
});
/** @line 725 */
({
	async method(e) {
		let { x: i, y: n, placement: s, platform: o } = e,
			{
				mainAxis: c = !0,
				crossAxis: f = !1,
				limiter: l = {
					fn: (w) => {
						let { x, y: A } = w;
						return { x, y: A };
					},
				},
				...h
			} = D(t, e),
			a = await o.detectOverflow(e, h),
			r = C(s),
			d = X(r),
			p = e[d],
			g = e[r],
			v = (w, x) => J(x + a[w === "y" ? "top" : "left"], x, x - a[w === "y" ? "bottom" : "right"]);
		(c && (p = v(d, p)), f && (g = v(r, g)));
		let u = l.fn({ ...e, [d]: p, [r]: g });
		return { ...u, data: { x: u.x - i, y: u.y - n, enabled: { [d]: c, [r]: f } } };
	},
});
/** @line 783 */
(function (options) {
	if (options === void 0) {
		options = {};
	}
	return {
		options,
		fn(state) {
			const { placement, rects, middlewareData } = state;
			const {
				offset: offset2 = 0,
				mainAxis: checkMainAxis = true,
				crossAxis: checkCrossAxis = true,
			} = evaluate(options, state);
			const crossAxis = getSideAxis(placement);
			const mainAxis = getOppositeAxis(crossAxis);
			let mainAxisCoord = state[mainAxis];
			let crossAxisCoord = state[crossAxis];
			const rawOffset = evaluate(offset2, state);
			const { mainAxis: mainAxisOffset = 0, crossAxis: crossAxisOffset = 0 } =
				typeof rawOffset === "number"
					? {
							mainAxis: rawOffset,
						}
					: rawOffset;
			if (checkMainAxis) {
				const len = mainAxis === "y" ? "height" : "width";
				const limitMin = rects.reference[mainAxis] - rects.floating[len] + mainAxisOffset;
				const limitMax = rects.reference[mainAxis] + rects.reference[len] - mainAxisOffset;
				if (mainAxisCoord < limitMin) {
					mainAxisCoord = limitMin;
				} else if (mainAxisCoord > limitMax) {
					mainAxisCoord = limitMax;
				}
			}
			if (checkCrossAxis) {
				var _middlewareData$offse;
				const len = mainAxis === "y" ? "width" : "height";
				const isOriginSide = originSides.has(getSide(placement));
				const offsetData =
					((_middlewareData$offse = middlewareData.offset) == null
						? void 0
						: _middlewareData$offse[crossAxis]) || 0;
				const limitMin =
					rects.reference[crossAxis] -
					rects.floating[len] +
					(isOriginSide ? offsetData : crossAxisOffset);
				const limitMax =
					rects.reference[crossAxis] +
					rects.reference[len] +
					(isOriginSide ? -crossAxisOffset : offsetData);
				if (crossAxisCoord < limitMin) {
					crossAxisCoord = limitMin;
				} else if (crossAxisCoord > limitMax) {
					crossAxisCoord = limitMax;
				}
			}
			return {
				[mainAxis]: mainAxisCoord,
				[crossAxis]: crossAxisCoord,
			};
		},
	};
});
/** @line 783 */
(function (t) {
	return (
		t === void 0 && (t = {}),
		{
			options: t,
			fn(e) {
				let { placement: i, rects: n, middlewareData: s } = e,
					{ offset: o = 0, mainAxis: c = !0, crossAxis: f = !0 } = D(t, e),
					l = C(i),
					h = X(l),
					a = e[h],
					r = e[l],
					d = D(o, e),
					{ mainAxis: p = 0, crossAxis: g = 0 } = typeof d == "number" ? { mainAxis: d } : d;
				if (c) {
					let u = h === "y" ? "height" : "width",
						w = n.reference[h] - n.floating[u] + p,
						x = n.reference[h] + n.reference[u] - p;
					a < w ? (a = w) : a > x && (a = x);
				}
				if (f) {
					var v;
					let u = h === "y" ? "width" : "height",
						w = rt.has(T(i)),
						x = ((v = s.offset) == null ? void 0 : v[l]) || 0,
						A = n.reference[l] - n.floating[u] + (w ? x : g),
						m = n.reference[l] + n.reference[u] + (w ? -g : x);
					r < A ? (r = A) : r > m && (r = m);
				}
				return { [h]: a, [l]: r };
			},
		}
	);
});
/** @line 783 */
(function (t) {
	return (
		void 0 === t && (t = {}),
		{
			options: t,
			fn(e) {
				let { placement: n, rects: i, middlewareData: l } = e,
					{ offset: r = 0, mainAxis: o = !0, crossAxis: a = !0 } = c(t, e),
					f = h(n),
					s = m(f),
					g = e[s],
					d = e[f],
					p = c(r, e),
					{ mainAxis: v = 0, crossAxis: w = 0 } = "number" == typeof p ? { mainAxis: p } : p;
				if (o) {
					let t = "y" === s ? "height" : "width",
						e = i.reference[s] - i.floating[t] + v,
						n = i.reference[s] + i.reference[t] - v;
					g < e ? (g = e) : g > n && (g = n);
				}
				if (a) {
					var y;
					let t = "y" === s ? "width" : "height",
						e = D.has(u(n)),
						r = (null == (y = l.offset) ? void 0 : y[f]) || 0,
						o = i.reference[f] - i.floating[t] + (e ? r : w),
						a = i.reference[f] + i.reference[t] + (e ? -w : r);
					d < o ? (d = o) : d > a && (d = a);
				}
				return { [s]: g, [f]: d };
			},
		}
	);
});
/** @line 789 */
({
	method(state) {
		const { placement, rects, middlewareData } = state;
		const {
			offset: offset2 = 0,
			mainAxis: checkMainAxis = true,
			crossAxis: checkCrossAxis = true,
		} = evaluate(options, state);
		const crossAxis = getSideAxis(placement);
		const mainAxis = getOppositeAxis(crossAxis);
		let mainAxisCoord = state[mainAxis];
		let crossAxisCoord = state[crossAxis];
		const rawOffset = evaluate(offset2, state);
		const { mainAxis: mainAxisOffset = 0, crossAxis: crossAxisOffset = 0 } =
			typeof rawOffset === "number"
				? {
						mainAxis: rawOffset,
					}
				: rawOffset;
		if (checkMainAxis) {
			const len = mainAxis === "y" ? "height" : "width";
			const limitMin = rects.reference[mainAxis] - rects.floating[len] + mainAxisOffset;
			const limitMax = rects.reference[mainAxis] + rects.reference[len] - mainAxisOffset;
			if (mainAxisCoord < limitMin) {
				mainAxisCoord = limitMin;
			} else if (mainAxisCoord > limitMax) {
				mainAxisCoord = limitMax;
			}
		}
		if (checkCrossAxis) {
			var _middlewareData$offse;
			const len = mainAxis === "y" ? "width" : "height";
			const isOriginSide = originSides.has(getSide(placement));
			const offsetData =
				((_middlewareData$offse = middlewareData.offset) == null
					? void 0
					: _middlewareData$offse[crossAxis]) || 0;
			const limitMin =
				rects.reference[crossAxis] -
				rects.floating[len] +
				(isOriginSide ? offsetData : crossAxisOffset);
			const limitMax =
				rects.reference[crossAxis] +
				rects.reference[len] +
				(isOriginSide ? -crossAxisOffset : offsetData);
			if (crossAxisCoord < limitMin) {
				crossAxisCoord = limitMin;
			} else if (crossAxisCoord > limitMax) {
				crossAxisCoord = limitMax;
			}
		}
		return {
			[mainAxis]: mainAxisCoord,
			[crossAxis]: crossAxisCoord,
		};
	},
});
/** @line 789 */
({
	method(e) {
		let { placement: i, rects: n, middlewareData: s } = e,
			{ offset: o = 0, mainAxis: c = !0, crossAxis: f = !0 } = D(t, e),
			l = C(i),
			h = X(l),
			a = e[h],
			r = e[l],
			d = D(o, e),
			{ mainAxis: p = 0, crossAxis: g = 0 } = typeof d == "number" ? { mainAxis: d } : d;
		if (c) {
			let u = h === "y" ? "height" : "width",
				w = n.reference[h] - n.floating[u] + p,
				x = n.reference[h] + n.reference[u] - p;
			a < w ? (a = w) : a > x && (a = x);
		}
		if (f) {
			var v;
			let u = h === "y" ? "width" : "height",
				w = rt.has(T(i)),
				x = ((v = s.offset) == null ? void 0 : v[l]) || 0,
				A = n.reference[l] - n.floating[u] + (w ? x : g),
				m = n.reference[l] + n.reference[u] + (w ? -g : x);
			r < A ? (r = A) : r > m && (r = m);
		}
		return { [h]: a, [l]: r };
	},
});
/** @line 789 */
({
	method(e) {
		let { placement: n, rects: i, middlewareData: l } = e,
			{ offset: r = 0, mainAxis: o = !0, crossAxis: a = !0 } = c(t, e),
			f = h(n),
			s = m(f),
			g = e[s],
			d = e[f],
			p = c(r, e),
			{ mainAxis: v = 0, crossAxis: w = 0 } = "number" == typeof p ? { mainAxis: p } : p;
		if (o) {
			let t = "y" === s ? "height" : "width",
				e = i.reference[s] - i.floating[t] + v,
				n = i.reference[s] + i.reference[t] - v;
			g < e ? (g = e) : g > n && (g = n);
		}
		if (a) {
			var y;
			let t = "y" === s ? "width" : "height",
				e = D.has(u(n)),
				r = (null == (y = l.offset) ? void 0 : y[f]) || 0,
				o = i.reference[f] - i.floating[t] + (e ? r : w),
				a = i.reference[f] + i.reference[t] + (e ? -w : r);
			d < o ? (d = o) : d > a && (d = a);
		}
		return { [s]: g, [f]: d };
	},
});
/** @line 854 */
(function (options) {
	if (options === void 0) {
		options = {};
	}
	return {
		name: "size",
		options,
		async fn(state) {
			const { placement, rects, platform, elements } = state;
			const { apply = () => {}, ...detectOverflowOptions } = evaluate(options, state);
			const overflow = await platform.detectOverflow(state, detectOverflowOptions);
			const side = getSide(placement);
			const alignment = getAlignment(placement);
			const isYAxis = getSideAxis(placement) === "y";
			const { width, height } = rects.floating;
			let heightSide;
			let widthSide;
			if (isYAxis) {
				heightSide = side;
				widthSide =
					alignment ===
					((await (platform.isRTL == null ? void 0 : platform.isRTL(elements.floating)))
						? "start"
						: "end")
						? "left"
						: "right";
			} else {
				widthSide = side;
				heightSide = alignment === "end" ? "top" : "bottom";
			}
			const maximumClippingHeight = height - overflow.top - overflow.bottom;
			const maximumClippingWidth = width - overflow.left - overflow.right;
			const overflowAvailableHeight = min(height - overflow[heightSide], maximumClippingHeight);
			const overflowAvailableWidth = min(width - overflow[widthSide], maximumClippingWidth);
			const shiftData = state.middlewareData.shift;
			const noShift = !shiftData;
			let availableHeight = overflowAvailableHeight;
			let availableWidth = overflowAvailableWidth;
			if (shiftData != null && shiftData.enabled.x) {
				availableWidth = maximumClippingWidth;
			}
			if (shiftData != null && shiftData.enabled.y) {
				availableHeight = maximumClippingHeight;
			}
			if (noShift && !alignment) {
				if (isYAxis) {
					availableWidth = width - 2 * max(overflow.left, overflow.right);
				} else {
					availableHeight = height - 2 * max(overflow.top, overflow.bottom);
				}
			}
			await apply({
				...state,
				availableWidth,
				availableHeight,
			});
			const nextDimensions = await platform.getDimensions(elements.floating);
			if (width !== nextDimensions.width || height !== nextDimensions.height) {
				return {
					reset: {
						rects: true,
					},
				};
			}
			return {};
		},
	};
});
/** @line 854 */
(function (t) {
	return (
		t === void 0 && (t = {}),
		{
			name: "size",
			options: t,
			async fn(e) {
				let { placement: i, rects: n, platform: s, elements: o } = e,
					{ apply: c = () => {}, ...f } = D(t, e),
					l = await s.detectOverflow(e, f),
					h = T(i),
					a = M(i),
					r = C(i) === "y",
					{ width: d, height: p } = n.floating,
					g,
					v;
				r
					? ((g = h),
						(v =
							a === ((await (s.isRTL == null ? void 0 : s.isRTL(o.floating))) ? "start" : "end")
								? "left"
								: "right"))
					: ((v = h), (g = a === "end" ? "top" : "bottom"));
				let u = p - l.top - l.bottom,
					w = d - l.left - l.right,
					x = _(p - l[g], u),
					A = _(d - l[v], w),
					m = e.middlewareData.shift,
					P = !m,
					y = x,
					b = A;
				(m != null && m.enabled.x && (b = w),
					m != null && m.enabled.y && (y = u),
					P && !a && (r ? (b = d - 2 * B(l.left, l.right)) : (y = p - 2 * B(l.top, l.bottom))),
					await c({ ...e, availableWidth: b, availableHeight: y }));
				let S = await s.getDimensions(o.floating);
				return d !== S.width || p !== S.height ? { reset: { rects: !0 } } : {};
			},
		}
	);
});
/** @line 854 */
(function (t) {
	return (
		void 0 === t && (t = {}),
		{
			name: "size",
			options: t,
			async fn(e) {
				let n,
					i,
					{ placement: l, rects: r, platform: f, elements: m } = e,
					{ apply: g = () => {}, ...d } = c(t, e),
					p = await f.detectOverflow(e, d),
					v = u(l),
					w = s(l),
					y = "y" === h(l),
					{ width: b, height: x } = r.floating;
				y
					? ((n = v),
						(i =
							w === ((await (null == f.isRTL ? void 0 : f.isRTL(m.floating))) ? "start" : "end")
								? "left"
								: "right"))
					: ((i = v), (n = "end" === w ? "top" : "bottom"));
				let R = x - p.top - p.bottom,
					O = b - p.left - p.right,
					P = o(x - p[n], R),
					A = o(b - p[i], O),
					T = e.middlewareData.shift,
					E = !T,
					L = P,
					C = A;
				(null != T && T.enabled.x && (C = O),
					null != T && T.enabled.y && (L = R),
					E && !w && (y ? (C = b - 2 * a(p.left, p.right)) : (L = x - 2 * a(p.top, p.bottom))),
					await g({ ...e, availableWidth: C, availableHeight: L }));
				let D = await f.getDimensions(m.floating);
				return b !== D.width || x !== D.height ? { reset: { rects: !0 } } : {};
			},
		}
	);
});
/** @line 861 */
({
	async method(state) {
		const { placement, rects, platform, elements } = state;
		const { apply = () => {}, ...detectOverflowOptions } = evaluate(options, state);
		const overflow = await platform.detectOverflow(state, detectOverflowOptions);
		const side = getSide(placement);
		const alignment = getAlignment(placement);
		const isYAxis = getSideAxis(placement) === "y";
		const { width, height } = rects.floating;
		let heightSide;
		let widthSide;
		if (isYAxis) {
			heightSide = side;
			widthSide =
				alignment ===
				((await (platform.isRTL == null ? void 0 : platform.isRTL(elements.floating)))
					? "start"
					: "end")
					? "left"
					: "right";
		} else {
			widthSide = side;
			heightSide = alignment === "end" ? "top" : "bottom";
		}
		const maximumClippingHeight = height - overflow.top - overflow.bottom;
		const maximumClippingWidth = width - overflow.left - overflow.right;
		const overflowAvailableHeight = min(height - overflow[heightSide], maximumClippingHeight);
		const overflowAvailableWidth = min(width - overflow[widthSide], maximumClippingWidth);
		const shiftData = state.middlewareData.shift;
		const noShift = !shiftData;
		let availableHeight = overflowAvailableHeight;
		let availableWidth = overflowAvailableWidth;
		if (shiftData != null && shiftData.enabled.x) {
			availableWidth = maximumClippingWidth;
		}
		if (shiftData != null && shiftData.enabled.y) {
			availableHeight = maximumClippingHeight;
		}
		if (noShift && !alignment) {
			if (isYAxis) {
				availableWidth = width - 2 * max(overflow.left, overflow.right);
			} else {
				availableHeight = height - 2 * max(overflow.top, overflow.bottom);
			}
		}
		await apply({
			...state,
			availableWidth,
			availableHeight,
		});
		const nextDimensions = await platform.getDimensions(elements.floating);
		if (width !== nextDimensions.width || height !== nextDimensions.height) {
			return {
				reset: {
					rects: true,
				},
			};
		}
		return {};
	},
});
/** @line 861 */
({
	async method(e) {
		let { placement: i, rects: n, platform: s, elements: o } = e,
			{ apply: c = () => {}, ...f } = D(t, e),
			l = await s.detectOverflow(e, f),
			h = T(i),
			a = M(i),
			r = C(i) === "y",
			{ width: d, height: p } = n.floating,
			g,
			v;
		r
			? ((g = h),
				(v =
					a === ((await (s.isRTL == null ? void 0 : s.isRTL(o.floating))) ? "start" : "end")
						? "left"
						: "right"))
			: ((v = h), (g = a === "end" ? "top" : "bottom"));
		let u = p - l.top - l.bottom,
			w = d - l.left - l.right,
			x = _(p - l[g], u),
			A = _(d - l[v], w),
			m = e.middlewareData.shift,
			P = !m,
			y = x,
			b = A;
		(m != null && m.enabled.x && (b = w),
			m != null && m.enabled.y && (y = u),
			P && !a && (r ? (b = d - 2 * B(l.left, l.right)) : (y = p - 2 * B(l.top, l.bottom))),
			await c({ ...e, availableWidth: b, availableHeight: y }));
		let S = await s.getDimensions(o.floating);
		return d !== S.width || p !== S.height ? { reset: { rects: !0 } } : {};
	},
});
/** @line 861 */
({
	async method(e) {
		let n,
			i,
			{ placement: l, rects: r, platform: f, elements: m } = e,
			{ apply: g = () => {}, ...d } = c(t, e),
			p = await f.detectOverflow(e, d),
			v = u(l),
			w = s(l),
			y = "y" === h(l),
			{ width: b, height: x } = r.floating;
		y
			? ((n = v),
				(i =
					w === ((await (null == f.isRTL ? void 0 : f.isRTL(m.floating))) ? "start" : "end")
						? "left"
						: "right"))
			: ((i = v), (n = "end" === w ? "top" : "bottom"));
		let R = x - p.top - p.bottom,
			O = b - p.left - p.right,
			P = o(x - p[n], R),
			A = o(b - p[i], O),
			T = e.middlewareData.shift,
			E = !T,
			L = P,
			C = A;
		(null != T && T.enabled.x && (C = O),
			null != T && T.enabled.y && (L = R),
			E && !w && (y ? (C = b - 2 * a(p.left, p.right)) : (L = x - 2 * a(p.top, p.bottom))),
			await g({ ...e, availableWidth: C, availableHeight: L }));
		let D = await f.getDimensions(m.floating);
		return b !== D.width || x !== D.height ? { reset: { rects: !0 } } : {};
	},
});
