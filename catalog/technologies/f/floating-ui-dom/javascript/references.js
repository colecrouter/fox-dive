// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package @floating-ui/dom
 * @version 1.8.1
 * @source https://unpkg.com/@floating-ui/dom@1.8.1/dist/floating-ui.dom.mjs
 * @license MIT
 */
/** @line 6 */
(function getCssDimensions(element) {
	const css = getComputedStyle(element);
	let width = parseFloat(css.width) || 0;
	let height = parseFloat(css.height) || 0;
	const hasOffset = isHTMLElement(element);
	const offsetWidth = hasOffset ? element.offsetWidth : width;
	const offsetHeight = hasOffset ? element.offsetHeight : height;
	const shouldFallback = round(width) !== offsetWidth || round(height) !== offsetHeight;
	if (shouldFallback) {
		width = offsetWidth;
		height = offsetHeight;
	}
	return {
		width,
		height,
		$: shouldFallback,
	};
});
/** @line 6 */
(function Jt(t) {
	let e = N(t),
		o = parseFloat(e.width) || 0,
		n = parseFloat(e.height) || 0,
		i = X(t),
		r = i ? t.offsetWidth : o,
		s = i ? t.offsetHeight : n,
		c = tt(o) !== r || tt(n) !== s;
	return (c && ((o = r), (n = s)), { width: o, height: n, $: c });
});
/** @line 31 */
(function getScale(element) {
	const domElement = unwrapElement(element);
	if (!isHTMLElement(domElement)) {
		return createCoords(1);
	}
	const rect = domElement.getBoundingClientRect();
	const { width, height, $ } = getCssDimensions(domElement);
	const x = ($ ? round(rect.width) : rect.width) / width;
	const y = ($ ? round(rect.height) : rect.height) / height;
	return {
		x: x && Number.isFinite(x) ? x : 1,
		y: y && Number.isFinite(y) ? y : 1,
	};
});
/** @line 31 */
(function st(t) {
	let e = Lt(t);
	if (!X(e)) return V(1);
	let o = e.getBoundingClientRect(),
		{ width: n, height: i, $: r } = Jt(e),
		s = (r ? tt(o.width) : o.width) / n,
		c = (r ? tt(o.height) : o.height) / i;
	return { x: s && Number.isFinite(s) ? s : 1, y: c && Number.isFinite(c) ? c : 1 };
});
/** @line 53 */
(function getVisualOffsets(element) {
	const win = getWindow(element);
	if (!isWebKit() || !win.visualViewport) {
		return noOffsets;
	}
	return {
		x: win.visualViewport.offsetLeft,
		y: win.visualViewport.offsetTop,
	};
});
/** @line 53 */
(function Qt(t) {
	let e = L(t);
	return !mt() || !e.visualViewport
		? we
		: { x: e.visualViewport.offsetLeft, y: e.visualViewport.offsetTop };
});
/** @line 53 */
(function te(t) {
	let e = D(t);
	return $() && e.visualViewport
		? { x: e.visualViewport.offsetLeft, y: e.visualViewport.offsetTop }
		: tt;
});
/** @line 70 */
(function getBoundingClientRect(element, includeScale, isFixedStrategy, offsetParent) {
	if (includeScale === void 0) {
		includeScale = false;
	}
	if (isFixedStrategy === void 0) {
		isFixedStrategy = false;
	}
	const clientRect = element.getBoundingClientRect();
	const domElement = unwrapElement(element);
	const scale =
		includeScale && (!offsetParent || isElement(offsetParent))
			? getScale(offsetParent || element)
			: createCoords(1);
	const visualOffsets = shouldAddVisualOffsets(domElement, isFixedStrategy, offsetParent)
		? getVisualOffsets(domElement)
		: createCoords(0);
	let x = (clientRect.left + visualOffsets.x) / scale.x;
	let y = (clientRect.top + visualOffsets.y) / scale.y;
	let width = clientRect.width / scale.x;
	let height = clientRect.height / scale.y;
	if (domElement && offsetParent) {
		const win = getWindow(domElement);
		const offsetWin = isElement(offsetParent) ? getWindow(offsetParent) : offsetParent;
		let currentWin = win;
		let currentIFrame = getFrameElement(currentWin);
		while (currentIFrame && offsetWin !== currentWin) {
			const iframeScale = getScale(currentIFrame);
			const iframeRect = currentIFrame.getBoundingClientRect();
			const css = getComputedStyle(currentIFrame);
			const left =
				iframeRect.left + (currentIFrame.clientLeft + parseFloat(css.paddingLeft)) * iframeScale.x;
			const top =
				iframeRect.top + (currentIFrame.clientTop + parseFloat(css.paddingTop)) * iframeScale.y;
			x *= iframeScale.x;
			y *= iframeScale.y;
			width *= iframeScale.x;
			height *= iframeScale.y;
			x += left;
			y += top;
			currentWin = getWindow(currentIFrame);
			currentIFrame = getFrameElement(currentWin);
		}
	}
	return rectToClientRect({
		width,
		height,
		x,
		y,
	});
});
/** @line 70 */
(function ct(t, e, o, n) {
	(e === void 0 && (e = !1), o === void 0 && (o = !1));
	let i = t.getBoundingClientRect(),
		r = Lt(t),
		s = e && (!n || D(n)) ? st(n || t) : V(1),
		c = xe(r, o, n) ? Qt(r) : V(0),
		f = (i.left + c.x) / s.x,
		u = (i.top + c.y) / s.y,
		a = i.width / s.x,
		l = i.height / s.y;
	if (r && n) {
		let m = L(r),
			d = D(n) ? L(n) : n,
			g = m,
			w = ht(g);
		for (; w && d !== g;) {
			let h = st(w),
				v = w.getBoundingClientRect(),
				x = N(w),
				b = v.left + (w.clientLeft + parseFloat(x.paddingLeft)) * h.x,
				p = v.top + (w.clientTop + parseFloat(x.paddingTop)) * h.y;
			((f *= h.x), (u *= h.y), (a *= h.x), (l *= h.y), (f += b), (u += p), (g = L(w)), (w = ht(g)));
		}
	}
	return I({ width: a, height: l, x: f, y: u });
});
/** @line 70 */
(function tn(t, e, n, i) {
	var r;
	(void 0 === e && (e = !1), void 0 === n && (n = !1));
	let o = t.getBoundingClientRect(),
		l = K(t),
		f = e && (!i || H(i)) ? Q(i || t) : s(1),
		a = (void 0 === (r = n) && (r = !1), i && r && i === D(l)) ? te(l) : s(0),
		c = (o.left + a.x) / f.x,
		u = (o.top + a.y) / f.y,
		d = o.width / f.x,
		h = o.height / f.y;
	if (l && i) {
		let t = D(l),
			e = H(i) ? D(i) : i,
			n = t,
			r = Z(n);
		for (; r && e !== n;) {
			let t = Q(r),
				e = r.getBoundingClientRect(),
				i = G(r),
				o = e.left + (r.clientLeft + parseFloat(i.paddingLeft)) * t.x,
				l = e.top + (r.clientTop + parseFloat(i.paddingTop)) * t.y;
			((c *= t.x), (u *= t.y), (d *= t.x), (h *= t.y), (c += o), (u += l), (r = Z((n = D(r)))));
		}
	}
	return L({ width: d, height: h, x: c, y: u });
});
/** @line 131 */
(function getHTMLOffset(documentElement, scroll) {
	const htmlRect = documentElement.getBoundingClientRect();
	const x = htmlRect.left + scroll.scrollLeft - getWindowScrollBarX(documentElement, htmlRect);
	const y = htmlRect.top + scroll.scrollTop;
	return {
		x,
		y,
	};
});
/** @line 131 */
(function te(t, e) {
	let o = t.getBoundingClientRect(),
		n = o.left + e.scrollLeft - wt(t, o),
		i = o.top + e.scrollTop;
	return { x: n, y: i };
});
/** @line 131 */
(function to(t, e) {
	let n = t.getBoundingClientRect();
	return { x: n.left + e.scrollLeft - tr(t, n), y: n.top + e.scrollTop };
});
/** @line 141 */
(function convertOffsetParentRelativeRectToViewportRelativeRect(_ref) {
	let { elements, rect, offsetParent, strategy } = _ref;
	const isFixed = strategy === "fixed";
	const documentElement = getDocumentElement(offsetParent);
	if (offsetParent === documentElement) {
		return rect;
	}
	let scroll = {
		scrollLeft: 0,
		scrollTop: 0,
	};
	let scale = createCoords(1);
	let offsetX = 0;
	let offsetY = 0;
	const isOffsetParentAnHTMLElement = isHTMLElement(offsetParent);
	if (isOffsetParentAnHTMLElement || !isFixed) {
		if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) {
			scroll = getNodeScroll(offsetParent);
		}
		if (isOffsetParentAnHTMLElement) {
			const offsetRect = getBoundingClientRect(offsetParent);
			scale = getScale(offsetParent);
			offsetX = offsetRect.x + offsetParent.clientLeft * scale.x;
			offsetY = offsetRect.y + offsetParent.clientTop * scale.y;
		}
	}
	const htmlOffset =
		!isOffsetParentAnHTMLElement && !isFixed
			? getHTMLOffset(documentElement, scroll)
			: createCoords(0);
	if (!isElement(offsetParent) && elements) {
		scale = createCoords(getCurrentCSSZoom(elements.floating));
	}
	return {
		width: rect.width * scale.x,
		height: rect.height * scale.y,
		x:
			rect.x * scale.x -
			scroll.scrollLeft * (isOffsetParentAnHTMLElement ? scale.x : 1) +
			offsetX +
			htmlOffset.x,
		y:
			rect.y * scale.y -
			scroll.scrollTop * (isOffsetParentAnHTMLElement ? scale.y : 1) +
			offsetY +
			htmlOffset.y,
	};
});
/** @line 141 */
(function ve(t) {
	let { elements: e, rect: o, offsetParent: n, strategy: i } = t,
		r = i === "fixed",
		s = k(n);
	if (n === s) return o;
	let c = { scrollLeft: 0, scrollTop: 0 },
		f = V(1),
		u = 0,
		a = 0,
		l = X(n);
	if ((l || !r) && ((G(n) !== "body" || it(s)) && (c = gt(n)), l)) {
		let d = ct(n);
		((f = st(n)), (u = d.x + n.clientLeft * f.x), (a = d.y + n.clientTop * f.y));
	}
	let m = !l && !r ? te(s, c) : V(0);
	return (
		!D(n) && e && (f = V(pt(e.floating))),
		{
			width: o.width * f.x,
			height: o.height * f.y,
			x: o.x * f.x - c.scrollLeft * (l ? f.x : 1) + u + m.x,
			y: o.y * f.y - c.scrollTop * (l ? f.y : 1) + a + m.y,
		}
	);
});
/** @line 141 */
(function (t) {
	let { elements: e, rect: n, offsetParent: i, strategy: r } = t,
		o = "fixed" === r,
		l = W(i);
	if (i === l) return n;
	let f = { scrollLeft: 0, scrollTop: 0 },
		a = s(1),
		c = 0,
		u = 0,
		d = B(i);
	if ((d || !o) && (("body" !== S(i) || M(l)) && (f = U(i)), d)) {
		let t = tn(i);
		((a = Q(i)), (c = t.x + i.clientLeft * a.x), (u = t.y + i.clientTop * a.y));
	}
	let h = d || o ? s(0) : to(l, f);
	return (
		!H(i) && e && (a = s(ti(e.floating))),
		{
			width: n.width * a.x,
			height: n.height * a.y,
			x: n.x * a.x - f.scrollLeft * (d ? a.x : 1) + c + h.x,
			y: n.y * a.y - f.scrollTop * (d ? a.y : 1) + u + h.y,
		}
	);
});
/** @line 190 */
(function getDocumentRect(html) {
	const scroll = getNodeScroll(html);
	const body = html.ownerDocument.body || html;
	const width = max(html.scrollWidth, html.clientWidth, body.scrollWidth, body.clientWidth);
	const height = max(html.scrollHeight, html.clientHeight, body.scrollHeight, body.clientHeight);
	let x = -scroll.scrollLeft + getWindowScrollBarX(html);
	const y = -scroll.scrollTop;
	if (getComputedStyle(body).direction === "rtl") {
		x += max(html.clientWidth, body.clientWidth) - width;
	}
	return {
		width,
		height,
		x,
		y,
	};
});
/** @line 190 */
(function be(t) {
	let e = gt(t),
		o = t.ownerDocument.body || t,
		n = E(t.scrollWidth, t.clientWidth, o.scrollWidth, o.clientWidth),
		i = E(t.scrollHeight, t.clientHeight, o.scrollHeight, o.clientHeight),
		r = -e.scrollLeft + wt(t),
		s = -e.scrollTop;
	return (
		N(o).direction === "rtl" && (r += E(t.clientWidth, o.clientWidth) - n),
		{ width: n, height: i, x: r, y: s }
	);
});
/** @line 212 */
(function getViewportRect(element, strategy, rootBoundary) {
	if (rootBoundary === void 0) {
		rootBoundary = "viewport";
	}
	const isLayoutViewport = rootBoundary === "layoutViewport";
	const win = getWindow(element);
	const html = getDocumentElement(element);
	const visualViewport = win.visualViewport;
	let width = html.clientWidth;
	let height = html.clientHeight;
	let x = 0;
	let y = 0;
	if (visualViewport) {
		const layoutRelativeClientCoords = !isWebKit() || strategy === "fixed";
		if (isLayoutViewport) {
			if (!layoutRelativeClientCoords) {
				x = -visualViewport.offsetLeft;
				y = -visualViewport.offsetTop;
			}
		} else {
			width = visualViewport.width;
			height = visualViewport.height;
			if (layoutRelativeClientCoords) {
				x = visualViewport.offsetLeft;
				y = visualViewport.offsetTop;
			}
		}
	}
	const htmlRect = html.getBoundingClientRect();
	const windowScrollbarX = getWindowScrollBarX(html, htmlRect);
	const reservedWidth =
		win.document.compatMode === "BackCompat"
			? width - html.clientWidth
			: html.clientWidth - html.offsetWidth * getCurrentCSSZoom(html);
	if (
		windowScrollbarX <= 0 &&
		reservedWidth > 0 &&
		reservedWidth / getCurrentCSSZoom(html.ownerDocument.body || html) <= SCROLLBAR_MAX
	) {
		const scrollbarGutter = getComputedStyle(html).scrollbarGutter;
		if (scrollbarGutter && scrollbarGutter !== "auto") {
			width -= reservedWidth;
		}
	}
	return {
		width,
		height,
		x,
		y,
	};
});
/** @line 212 */
(function Oe(t, e, o) {
	o === void 0 && (o = "viewport");
	let n = o === "layoutViewport",
		i = L(t),
		r = k(t),
		s = i.visualViewport,
		c = r.clientWidth,
		f = r.clientHeight,
		u = 0,
		a = 0;
	if (s) {
		let g = !mt() || e === "fixed";
		n
			? g || ((u = -s.offsetLeft), (a = -s.offsetTop))
			: ((c = s.width), (f = s.height), g && ((u = s.offsetLeft), (a = s.offsetTop)));
	}
	let l = r.getBoundingClientRect(),
		m = wt(r, l),
		d =
			i.document.compatMode === "BackCompat"
				? c - r.clientWidth
				: r.clientWidth - r.offsetWidth * pt(r);
	if (m <= 0 && d > 0 && d / pt(r.ownerDocument.body || r) <= Re) {
		let g = N(r).scrollbarGutter;
		g && g !== "auto" && (c -= d);
	}
	return { width: c, height: f, x: u, y: a };
});
/** @line 272 */
(function getInnerBoundingClientRect(element, strategy) {
	const clientRect = getBoundingClientRect(element, true, strategy === "fixed");
	const top = clientRect.top + element.clientTop;
	const left = clientRect.left + element.clientLeft;
	const scale = getScale(element);
	const width = element.clientWidth * scale.x;
	const height = element.clientHeight * scale.y;
	const x = left * scale.x;
	const y = top * scale.y;
	return {
		width,
		height,
		x,
		y,
	};
});
/** @line 272 */
(function Ae(t, e) {
	let o = ct(t, !0, e === "fixed"),
		n = o.top + t.clientTop,
		i = o.left + t.clientLeft,
		r = st(t),
		s = t.clientWidth * r.x,
		c = t.clientHeight * r.y,
		f = i * r.x,
		u = n * r.y;
	return { width: s, height: c, x: f, y: u };
});
/** @line 288 */
(function getClientRectFromClippingAncestor(element, clippingAncestor, strategy) {
	let rect;
	if (clippingAncestor === "viewport" || clippingAncestor === "layoutViewport") {
		rect = getViewportRect(element, strategy, clippingAncestor);
	} else if (clippingAncestor === "document") {
		rect = getDocumentRect(getDocumentElement(element));
	} else if (isElement(clippingAncestor)) {
		rect = getInnerBoundingClientRect(clippingAncestor, strategy);
	} else {
		const visualOffsets = getVisualOffsets(element);
		rect = {
			x: clippingAncestor.x - visualOffsets.x,
			y: clippingAncestor.y - visualOffsets.y,
			width: clippingAncestor.width,
			height: clippingAncestor.height,
		};
	}
	return rectToClientRect(rect);
});
/** @line 288 */
(function Gt(t, e, o) {
	let n;
	if (e === "viewport" || e === "layoutViewport") n = Oe(t, o, e);
	else if (e === "document") n = be(k(t));
	else if (D(e)) n = Ae(e, o);
	else {
		let i = Qt(t);
		n = { x: e.x - i.x, y: e.y - i.y, width: e.width, height: e.height };
	}
	return I(n);
});
/** @line 288 */
(function tl(t, e, n) {
	var i;
	let r;
	if ("viewport" === e || "layoutViewport" === e)
		r = (function (t, e, n) {
			void 0 === n && (n = "viewport");
			let i = "layoutViewport" === n,
				r = D(t),
				o = W(t),
				l = r.visualViewport,
				f = o.clientWidth,
				a = o.clientHeight,
				c = 0,
				u = 0;
			if (l) {
				let t = !$() || "fixed" === e;
				i
					? t || ((c = -l.offsetLeft), (u = -l.offsetTop))
					: ((f = l.width), (a = l.height), t && ((c = l.offsetLeft), (u = l.offsetTop)));
			}
			let s = o.getBoundingClientRect(),
				d = tr(o, s),
				h =
					"BackCompat" === r.document.compatMode
						? f - o.clientWidth
						: o.clientWidth - o.offsetWidth * ti(o);
			if (d <= 0 && h > 0 && h / ti(o.ownerDocument.body || o) <= 25) {
				let t = G(o).scrollbarGutter;
				t && "auto" !== t && (f -= h);
			}
			return { width: f, height: a, x: c, y: u };
		})(t, n, e);
	else if ("document" === e) {
		let e, n, o, l, f, c;
		((e = U((i = W(t)))),
			(n = i.ownerDocument.body || i),
			(o = a(i.scrollWidth, i.clientWidth, n.scrollWidth, n.clientWidth)),
			(l = a(i.scrollHeight, i.clientHeight, n.scrollHeight, n.clientHeight)),
			(f = -e.scrollLeft + tr(i)),
			(c = -e.scrollTop),
			"rtl" === G(n).direction && (f += a(i.clientWidth, n.clientWidth) - o),
			(r = { width: o, height: l, x: f, y: c }));
	} else if (H(e)) {
		let t, i, o, l, f, a;
		((i = (t = tn(e, !0, "fixed" === n)).top + e.clientTop),
			(o = t.left + e.clientLeft),
			(l = Q(e)),
			(f = e.clientWidth * l.x),
			(a = e.clientHeight * l.y),
			(r = { width: f, height: a, x: o * l.x, y: i * l.y }));
	} else {
		let n = te(t);
		r = { x: e.x - n.x, y: e.y - n.y, width: e.width, height: e.height };
	}
	return L(r);
});
/** @line 311 */
(function getClippingElementAncestors(element, cache) {
	const cachedResult = cache.get(element);
	if (cachedResult) {
		return cachedResult;
	}
	let result = getOverflowAncestors(element, [], false).filter(
		(el) => isElement(el) && !isLastTraversableNode(el),
	);
	let lastKeptComputedStyle = null;
	const elementIsFixed = getComputedStyle(element).position === "fixed";
	let currentNode = elementIsFixed ? getParentNode(element) : element;
	while (isElement(currentNode) && !isLastTraversableNode(currentNode)) {
		const computedStyle = getComputedStyle(currentNode);
		const currentNodeIsContaining = isContainingBlock(currentNode);
		const lastPosition = lastKeptComputedStyle
			? lastKeptComputedStyle.position
			: elementIsFixed
				? "fixed"
				: "";
		const shouldDropCurrentNode =
			!currentNodeIsContaining &&
			(lastPosition === "fixed" ||
				(lastPosition === "absolute" && computedStyle.position === "static"));
		if (shouldDropCurrentNode) {
			result = result.filter((ancestor) => ancestor !== currentNode);
		} else {
			lastKeptComputedStyle = computedStyle;
		}
		if (isTopLayer(currentNode)) {
			const externalAncestors = getOverflowAncestors(currentNode, [], false);
			result = result.filter((ancestor) => !externalAncestors.includes(ancestor));
			break;
		}
		currentNode = getParentNode(currentNode);
	}
	cache.set(element, result);
	return result;
});
/** @line 311 */
(function Ce(t, e) {
	let o = e.get(t);
	if (o) return o;
	let n = _(t, [], !1).filter((c) => D(c) && !q(c)),
		i = null,
		r = N(t).position === "fixed",
		s = r ? j(t) : t;
	for (; D(s) && !q(s);) {
		let c = N(s),
			f = dt(s),
			u = i ? i.position : r ? "fixed" : "";
		if (
			(!f && (u === "fixed" || (u === "absolute" && c.position === "static"))
				? (n = n.filter((l) => l !== s))
				: (i = c),
			rt(s))
		) {
			let l = _(s, [], !1);
			n = n.filter((m) => !l.includes(m));
			break;
		}
		s = j(s);
	}
	return (e.set(t, n), n);
});
/** @line 355 */
(function getClippingRect(_ref) {
	let { element, boundary, rootBoundary, strategy } = _ref;
	const elementClippingAncestors =
		boundary === "clippingAncestors"
			? isTopLayer(element)
				? []
				: getClippingElementAncestors(element, this._c)
			: [].concat(boundary);
	const clippingAncestors = [...elementClippingAncestors, rootBoundary];
	const firstRect = getClientRectFromClippingAncestor(element, clippingAncestors[0], strategy);
	let top = firstRect.top;
	let right = firstRect.right;
	let bottom = firstRect.bottom;
	let left = firstRect.left;
	for (let i = 1; i < clippingAncestors.length; i++) {
		const rect = getClientRectFromClippingAncestor(element, clippingAncestors[i], strategy);
		top = max(rect.top, top);
		right = min(rect.right, right);
		bottom = min(rect.bottom, bottom);
		left = max(rect.left, left);
	}
	return {
		width: right - left,
		height: bottom - top,
		x: left,
		y: top,
	};
});
/** @line 355 */
(function Se(t) {
	let { element: e, boundary: o, rootBoundary: n, strategy: i } = t,
		s = [...(o === "clippingAncestors" ? (rt(e) ? [] : Ce(e, this._c)) : [].concat(o)), n],
		c = Gt(e, s[0], i),
		f = c.top,
		u = c.right,
		a = c.bottom,
		l = c.left;
	for (let m = 1; m < s.length; m++) {
		let d = Gt(e, s[m], i);
		((f = E(d.top, f)), (u = M(d.right, u)), (a = M(d.bottom, a)), (l = E(d.left, l)));
	}
	return { width: u - l, height: a - f, x: l, y: f };
});
/** @line 355 */
(function (t) {
	let { element: e, boundary: n, rootBoundary: i, strategy: r } = t,
		o = [
			...("clippingAncestors" === n
				? k(e)
					? []
					: (function (t, e) {
							let n = e.get(t);
							if (n) return n;
							let i = Y(t, [], !1).filter((t) => H(t) && !q(t)),
								r = null,
								o = "fixed" === G(t).position,
								l = o ? X(t) : t;
							for (; H(l) && !q(l);) {
								let t = G(l),
									e = I(l),
									n = r ? r.position : o ? "fixed" : "";
								if (
									(e || ("fixed" !== n && ("absolute" !== n || "static" !== t.position))
										? (r = t)
										: (i = i.filter((t) => t !== l)),
									k(l))
								) {
									let t = Y(l, [], !1);
									i = i.filter((e) => !t.includes(e));
									break;
								}
								l = X(l);
							}
							return (e.set(t, i), i);
						})(e, this._c)
				: [].concat(n)),
			i,
		],
		l = tl(e, o[0], r),
		c = l.top,
		u = l.right,
		s = l.bottom,
		d = l.left;
	for (let t = 1; t < o.length; t++) {
		let n = tl(e, o[t], r);
		((c = a(n.top, c)), (u = f(n.right, u)), (s = f(n.bottom, s)), (d = a(n.left, d)));
	}
	return { width: u - d, height: s - c, x: d, y: c };
});
/** @line 395 */
(function getRectRelativeToOffsetParent(element, offsetParent, strategy, floating) {
	const isOffsetParentAnHTMLElement = isHTMLElement(offsetParent);
	const documentElement = getDocumentElement(offsetParent);
	const isFixed = strategy === "fixed";
	const rect = getBoundingClientRect(element, true, isFixed, offsetParent);
	let scroll = {
		scrollLeft: 0,
		scrollTop: 0,
	};
	let offsetX = 0;
	let offsetY = 0;
	if (isOffsetParentAnHTMLElement || !isFixed) {
		if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) {
			scroll = getNodeScroll(offsetParent);
		}
		if (isOffsetParentAnHTMLElement) {
			const offsetRect = getBoundingClientRect(offsetParent, true, isFixed, offsetParent);
			offsetX = offsetRect.x + offsetParent.clientLeft;
			offsetY = offsetRect.y + offsetParent.clientTop;
		}
	}
	if (!isOffsetParentAnHTMLElement) {
		offsetX = getWindowScrollBarX(documentElement);
	}
	const htmlOffset =
		!isOffsetParentAnHTMLElement && !isFixed
			? getHTMLOffset(documentElement, scroll)
			: createCoords(0);
	const zoom = isElement(offsetParent) ? 1 : getCurrentCSSZoom(floating);
	return {
		x: (rect.left + scroll.scrollLeft - offsetX - htmlOffset.x) / zoom,
		y: (rect.top + scroll.scrollTop - offsetY - htmlOffset.y) / zoom,
		width: rect.width / zoom,
		height: rect.height / zoom,
	};
});
/** @line 395 */
(function Te(t, e, o, n) {
	let i = X(e),
		r = k(e),
		s = o === "fixed",
		c = ct(t, !0, s, e),
		f = { scrollLeft: 0, scrollTop: 0 },
		u = 0,
		a = 0;
	if ((i || !s) && ((G(e) !== "body" || it(r)) && (f = gt(e)), i)) {
		let d = ct(e, !0, s, e);
		((u = d.x + e.clientLeft), (a = d.y + e.clientTop));
	}
	i || (u = wt(r));
	let l = !i && !s ? te(r, f) : V(0),
		m = D(e) ? 1 : pt(n);
	return {
		x: (c.left + f.scrollLeft - u - l.x) / m,
		y: (c.top + f.scrollTop - a - l.y) / m,
		width: c.width / m,
		height: c.height / m,
	};
});
/** @line 440 */
(function getTrueOffsetParent(element, polyfill) {
	if (!isHTMLElement(element) || getComputedStyle(element).position === "fixed") {
		return null;
	}
	if (polyfill) {
		return polyfill(element);
	}
	let rawOffsetParent = element.offsetParent;
	if (getDocumentElement(element) === rawOffsetParent) {
		rawOffsetParent = rawOffsetParent.ownerDocument.body;
	}
	return rawOffsetParent;
});
/** @line 440 */
(function Zt(t, e) {
	if (!X(t) || N(t).position === "fixed") return null;
	if (e) return e(t);
	let o = t.offsetParent;
	return (k(t) === o && (o = o.ownerDocument.body), o);
});
/** @line 440 */
(function ta(t, e) {
	if (!B(t) || "fixed" === G(t).position) return null;
	if (e) return e(t);
	let n = t.offsetParent;
	return (W(t) === n && (n = n.ownerDocument.body), n);
});
/** @line 461 */
(function getOffsetParent(element, polyfill) {
	const win = getWindow(element);
	if (isTopLayer(element)) {
		return win;
	}
	if (!isHTMLElement(element)) {
		let svgOffsetParent = getParentNode(element);
		while (svgOffsetParent && !isLastTraversableNode(svgOffsetParent)) {
			if (isElement(svgOffsetParent) && !isStaticPositioned(svgOffsetParent)) {
				return svgOffsetParent;
			}
			svgOffsetParent = getParentNode(svgOffsetParent);
		}
		return win;
	}
	let offsetParent = getTrueOffsetParent(element, polyfill);
	while (offsetParent && isTableElement(offsetParent) && isStaticPositioned(offsetParent)) {
		offsetParent = getTrueOffsetParent(offsetParent, polyfill);
	}
	if (
		offsetParent &&
		isLastTraversableNode(offsetParent) &&
		isStaticPositioned(offsetParent) &&
		!isContainingBlock(offsetParent)
	) {
		return win;
	}
	return offsetParent || getContainingBlock(element) || win;
});
/** @line 461 */
(function ee(t, e) {
	let o = L(t);
	if (rt(t)) return o;
	if (!X(t)) {
		let i = j(t);
		for (; i && !q(i);) {
			if (D(i) && !St(i)) return i;
			i = j(i);
		}
		return o;
	}
	let n = Zt(t, e);
	for (; n && Kt(n) && St(n);) n = Zt(n, e);
	return n && q(n) && St(n) && !dt(n) ? o : n || qt(t) || o;
});
/** @line 486 */
(async function (data) {
	const getOffsetParentFn = this.getOffsetParent || getOffsetParent;
	const getDimensionsFn = this.getDimensions;
	const floatingDimensions = await getDimensionsFn(data.floating);
	return {
		reference: getRectRelativeToOffsetParent(
			data.reference,
			await getOffsetParentFn(data.floating),
			data.strategy,
			data.floating,
		),
		floating: {
			x: 0,
			y: 0,
			width: floatingDimensions.width,
			height: floatingDimensions.height,
		},
	};
});
/** @line 486 */
(async function (t) {
	let e = this.getOffsetParent || ee,
		o = this.getDimensions,
		n = await o(t.floating);
	return {
		reference: Te(t.reference, await e(t.floating), t.strategy, t.floating),
		floating: { x: 0, y: 0, width: n.width, height: n.height },
	};
});
/** @line 486 */
(async function (t) {
	let e = this.getOffsetParent || tc,
		n = this.getDimensions,
		i = await n(t.floating);
	return {
		reference: (function (t, e, n, i) {
			let r = B(e),
				o = W(e),
				l = "fixed" === n,
				f = tn(t, !0, l, e),
				a = { scrollLeft: 0, scrollTop: 0 },
				c = 0,
				u = 0;
			if ((r || !l) && (("body" !== S(e) || M(o)) && (a = U(e)), r)) {
				let t = tn(e, !0, l, e);
				((c = t.x + e.clientLeft), (u = t.y + e.clientTop));
			}
			r || (c = tr(o));
			let d = r || l ? s(0) : to(o, a),
				h = H(e) ? 1 : ti(i);
			return {
				x: (f.left + a.scrollLeft - c - d.x) / h,
				y: (f.top + a.scrollTop - u - d.y) / h,
				width: f.width / h,
				height: f.height / h,
			};
		})(t.reference, await e(t.floating), t.strategy, t.floating),
		floating: { x: 0, y: 0, width: i.width, height: i.height },
	};
});
/** @line 518 */
(function rectsAreEqual(a, b) {
	return a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
});
/** @line 523 */
(function observeMove(element, onMove, ancestorResize) {
	let io = null;
	let timeoutId;
	const root = getDocumentElement(element);
	function cleanup() {
		var _io;
		clearTimeout(timeoutId);
		(_io = io) == null || _io.disconnect();
		io = null;
	}
	function refresh(skip, threshold) {
		if (skip === void 0) {
			skip = false;
		}
		if (threshold === void 0) {
			threshold = 1;
		}
		cleanup();
		const elementRectForRootMargin = element.getBoundingClientRect();
		const { left, top, width, height } = elementRectForRootMargin;
		if (!skip) {
			onMove();
		}
		if (!width || !height) {
			return;
		}
		const insetTop = floor(top);
		const insetRight = floor(root.clientWidth - (left + width));
		const insetBottom = floor(root.clientHeight - (top + height));
		const insetLeft = floor(left);
		const rootMargin =
			-insetTop + "px " + -insetRight + "px " + -insetBottom + "px " + -insetLeft + "px";
		const options = {
			rootMargin,
			threshold: clamp(0, threshold, 1) || 1,
		};
		let isFirstUpdate = true;
		function handleObserve(entries) {
			const ratio = entries[0].intersectionRatio;
			if (!rectsAreEqual(elementRectForRootMargin, element.getBoundingClientRect())) {
				return refresh();
			}
			if (ratio !== threshold) {
				if (!isFirstUpdate) {
					return refresh();
				}
				if (!ratio) {
					timeoutId = setTimeout(() => {
						refresh(false, 1e-7);
					}, 1e3);
				} else {
					refresh(false, ratio);
				}
			}
			isFirstUpdate = false;
		}
		try {
			io = new IntersectionObserver(handleObserve, {
				...options,
				// Handle <iframe>s
				root: root.ownerDocument,
			});
		} catch (_e) {
			io = new IntersectionObserver(handleObserve, options);
		}
		io.observe(element);
	}
	const win = getWindow(element);
	const handleResize = () => refresh(ancestorResize);
	win.addEventListener("resize", handleResize);
	refresh(true);
	return () => {
		win.removeEventListener("resize", handleResize);
		cleanup();
	};
});
/** @line 523 */
(function De(t, e, o) {
	let n = null,
		i,
		r = k(t);
	function s() {
		var a;
		(clearTimeout(i), (a = n) == null || a.disconnect(), (n = null));
	}
	function c(a, l) {
		(a === void 0 && (a = !1), l === void 0 && (l = 1), s());
		let m = t.getBoundingClientRect(),
			{ left: d, top: g, width: w, height: h } = m;
		if ((a || e(), !w || !h)) return;
		let v = et(g),
			x = et(r.clientWidth - (d + w)),
			b = et(r.clientHeight - (g + h)),
			p = et(d),
			y = {
				rootMargin: -v + "px " + -x + "px " + -b + "px " + -p + "px",
				threshold: nt(0, l, 1) || 1,
			},
			O = !0;
		function C(S) {
			let A = S[0].intersectionRatio;
			if (!oe(m, t.getBoundingClientRect())) return c();
			if (A !== l) {
				if (!O) return c();
				A
					? c(!1, A)
					: (i = setTimeout(() => {
							c(!1, 1e-7);
						}, 1e3));
			}
			O = !1;
		}
		try {
			n = new IntersectionObserver(C, { ...y, root: r.ownerDocument });
		} catch {
			n = new IntersectionObserver(C, y);
		}
		n.observe(t);
	}
	let f = L(t),
		u = () => c(o);
	return (
		f.addEventListener("resize", u),
		c(!0),
		() => {
			(f.removeEventListener("resize", u), s());
		}
	);
});
/** @line 533 */
(function refresh(skip, threshold) {
	if (skip === void 0) {
		skip = false;
	}
	if (threshold === void 0) {
		threshold = 1;
	}
	cleanup();
	const elementRectForRootMargin = element.getBoundingClientRect();
	const { left, top, width, height } = elementRectForRootMargin;
	if (!skip) {
		onMove();
	}
	if (!width || !height) {
		return;
	}
	const insetTop = floor(top);
	const insetRight = floor(root.clientWidth - (left + width));
	const insetBottom = floor(root.clientHeight - (top + height));
	const insetLeft = floor(left);
	const rootMargin =
		-insetTop + "px " + -insetRight + "px " + -insetBottom + "px " + -insetLeft + "px";
	const options = {
		rootMargin,
		threshold: clamp(0, threshold, 1) || 1,
	};
	let isFirstUpdate = true;
	function handleObserve(entries) {
		const ratio = entries[0].intersectionRatio;
		if (!rectsAreEqual(elementRectForRootMargin, element.getBoundingClientRect())) {
			return refresh();
		}
		if (ratio !== threshold) {
			if (!isFirstUpdate) {
				return refresh();
			}
			if (!ratio) {
				timeoutId = setTimeout(() => {
					refresh(false, 1e-7);
				}, 1e3);
			} else {
				refresh(false, ratio);
			}
		}
		isFirstUpdate = false;
	}
	try {
		io = new IntersectionObserver(handleObserve, {
			...options,
			// Handle <iframe>s
			root: root.ownerDocument,
		});
	} catch (_e) {
		io = new IntersectionObserver(handleObserve, options);
	}
	io.observe(element);
});
/** @line 533 */
(function c(a, l) {
	(a === void 0 && (a = !1), l === void 0 && (l = 1), s());
	let m = t.getBoundingClientRect(),
		{ left: d, top: g, width: w, height: h } = m;
	if ((a || e(), !w || !h)) return;
	let v = et(g),
		x = et(r.clientWidth - (d + w)),
		b = et(r.clientHeight - (g + h)),
		p = et(d),
		y = {
			rootMargin: -v + "px " + -x + "px " + -b + "px " + -p + "px",
			threshold: nt(0, l, 1) || 1,
		},
		O = !0;
	function C(S) {
		let A = S[0].intersectionRatio;
		if (!oe(m, t.getBoundingClientRect())) return c();
		if (A !== l) {
			if (!O) return c();
			A
				? c(!1, A)
				: (i = setTimeout(() => {
						c(!1, 1e-7);
					}, 1e3));
		}
		O = !1;
	}
	try {
		n = new IntersectionObserver(C, { ...y, root: r.ownerDocument });
	} catch {
		n = new IntersectionObserver(C, y);
	}
	n.observe(t);
});
/** @line 564 */
(function handleObserve(entries) {
	const ratio = entries[0].intersectionRatio;
	if (!rectsAreEqual(elementRectForRootMargin, element.getBoundingClientRect())) {
		return refresh();
	}
	if (ratio !== threshold) {
		if (!isFirstUpdate) {
			return refresh();
		}
		if (!ratio) {
			timeoutId = setTimeout(() => {
				refresh(false, 1e-7);
			}, 1e3);
		} else {
			refresh(false, ratio);
		}
	}
	isFirstUpdate = false;
});
/** @line 564 */
(function C(S) {
	let A = S[0].intersectionRatio;
	if (!oe(m, t.getBoundingClientRect())) return c();
	if (A !== l) {
		if (!O) return c();
		A
			? c(!1, A)
			: (i = setTimeout(() => {
					c(!1, 1e-7);
				}, 1e3));
	}
	O = !1;
});
/** @line 627 */
(function autoUpdate(reference, floating, update, options) {
	if (options === void 0) {
		options = {};
	}
	const {
		ancestorScroll = true,
		ancestorResize = true,
		elementResize = typeof ResizeObserver === "function",
		layoutShift = typeof IntersectionObserver === "function",
		animationFrame = false,
	} = options;
	const referenceEl = unwrapElement(reference);
	const ancestors =
		ancestorScroll || ancestorResize
			? [
					...(referenceEl ? getOverflowAncestors(referenceEl) : []),
					...(floating ? getOverflowAncestors(floating) : []),
				]
			: [];
	ancestors.forEach((ancestor) => {
		ancestorScroll && ancestor.addEventListener("scroll", update);
		ancestorResize && ancestor.addEventListener("resize", update);
	});
	const cleanupIo =
		referenceEl && layoutShift ? observeMove(referenceEl, update, ancestorResize) : null;
	let reobserveFrame = -1;
	let resizeObserver = null;
	let floatingWidth = -1;
	let floatingHeight = -1;
	let reobserveAfterReferenceResize = false;
	if (elementResize) {
		resizeObserver = new ResizeObserver((entries) => {
			let changed = false;
			let referenceResized = false;
			entries.forEach((_ref) => {
				let { target, contentRect } = _ref;
				if (target !== floating) {
					changed = true;
					referenceResized = true;
					return;
				}
				if (reobserveAfterReferenceResize) {
					reobserveAfterReferenceResize = false;
					changed = true;
				}
				const { width, height } = contentRect;
				if (width !== floatingWidth || height !== floatingHeight) {
					changed = true;
				}
				floatingWidth = width;
				floatingHeight = height;
			});
			if (!changed) {
				return;
			}
			if (resizeObserver && floating) {
				resizeObserver.unobserve(floating);
				cancelAnimationFrame(reobserveFrame);
				reobserveFrame = requestAnimationFrame(() => {
					var _resizeObserver;
					(_resizeObserver = resizeObserver) == null || _resizeObserver.observe(floating);
				});
				reobserveAfterReferenceResize = referenceResized;
			}
			update();
		});
		if (referenceEl && !animationFrame) {
			resizeObserver.observe(referenceEl);
		}
		if (floating) {
			resizeObserver.observe(floating);
		}
	}
	let frameId;
	let prevRefRect = null;
	let animationFrameStopped = false;
	if (animationFrame) {
		frameLoop();
	}
	function frameLoop() {
		const nextRefRect = getBoundingClientRect(reference);
		if (prevRefRect && !rectsAreEqual(prevRefRect, nextRefRect)) {
			update();
		}
		prevRefRect = nextRefRect;
		if (!animationFrameStopped) {
			frameId = requestAnimationFrame(frameLoop);
		}
	}
	update();
	return () => {
		var _resizeObserver2;
		ancestors.forEach((ancestor) => {
			ancestorScroll && ancestor.removeEventListener("scroll", update);
			ancestorResize && ancestor.removeEventListener("resize", update);
		});
		cleanupIo == null || cleanupIo();
		(_resizeObserver2 = resizeObserver) == null || _resizeObserver2.disconnect();
		resizeObserver = null;
		if (animationFrame) {
			animationFrameStopped = true;
			cancelAnimationFrame(frameId);
		}
	};
});
/** @line 627 */
(function Me(t, e, o, n) {
	n === void 0 && (n = {});
	let {
			ancestorScroll: i = !0,
			ancestorResize: r = !0,
			elementResize: s = typeof ResizeObserver == "function",
			layoutShift: c = typeof IntersectionObserver == "function",
			animationFrame: f = !1,
		} = n,
		u = Lt(t),
		a = i || r ? [...(u ? _(u) : []), ...(e ? _(e) : [])] : [];
	a.forEach((R) => {
		(i && R.addEventListener("scroll", o), r && R.addEventListener("resize", o));
	});
	let l = u && c ? De(u, o, r) : null,
		m = -1,
		d = null,
		g = -1,
		w = -1,
		h = !1;
	s &&
		((d = new ResizeObserver((R) => {
			let y = !1,
				O = !1;
			(R.forEach((C) => {
				let { target: S, contentRect: A } = C;
				if (S !== e) {
					((y = !0), (O = !0));
					return;
				}
				h && ((h = !1), (y = !0));
				let { width: T, height: z } = A;
				((T !== g || z !== w) && (y = !0), (g = T), (w = z));
			}),
				y &&
					(d &&
						e &&
						(d.unobserve(e),
						cancelAnimationFrame(m),
						(m = requestAnimationFrame(() => {
							var C;
							(C = d) == null || C.observe(e);
						})),
						(h = O)),
					o()));
		})),
		u && !f && d.observe(u),
		e && d.observe(e));
	let v,
		x = null,
		b = !1;
	f && p();
	function p() {
		let R = ct(t);
		(x && !oe(x, R) && o(), (x = R), b || (v = requestAnimationFrame(p)));
	}
	return (
		o(),
		() => {
			var R;
			(a.forEach((y) => {
				(i && y.removeEventListener("scroll", o), r && y.removeEventListener("resize", o));
			}),
				l?.(),
				(R = d) == null || R.disconnect(),
				(d = null),
				f && ((b = !0), cancelAnimationFrame(v)));
		}
	);
});
/** @line 651 */
(entries) => {
	let changed = false;
	let referenceResized = false;
	entries.forEach((_ref) => {
		let { target, contentRect } = _ref;
		if (target !== floating) {
			changed = true;
			referenceResized = true;
			return;
		}
		if (reobserveAfterReferenceResize) {
			reobserveAfterReferenceResize = false;
			changed = true;
		}
		const { width, height } = contentRect;
		if (width !== floatingWidth || height !== floatingHeight) {
			changed = true;
		}
		floatingWidth = width;
		floatingHeight = height;
	});
	if (!changed) {
		return;
	}
	if (resizeObserver && floating) {
		resizeObserver.unobserve(floating);
		cancelAnimationFrame(reobserveFrame);
		reobserveFrame = requestAnimationFrame(() => {
			var _resizeObserver;
			(_resizeObserver = resizeObserver) == null || _resizeObserver.observe(floating);
		});
		reobserveAfterReferenceResize = referenceResized;
	}
	update();
};
/** @line 651 */
(R) => {
	let y = !1,
		O = !1;
	(R.forEach((C) => {
		let { target: S, contentRect: A } = C;
		if (S !== e) {
			((y = !0), (O = !0));
			return;
		}
		h && ((h = !1), (y = !0));
		let { width: T, height: z } = A;
		((T !== g || z !== w) && (y = !0), (g = T), (w = z));
	}),
		y &&
			(d &&
				e &&
				(d.unobserve(e),
				cancelAnimationFrame(m),
				(m = requestAnimationFrame(() => {
					var C;
					(C = d) == null || C.observe(e);
				})),
				(h = O)),
			o()));
};
/** @line 651 */
(t) => {
	let i = !1,
		r = !1;
	(t.forEach((t) => {
		let { target: n, contentRect: o } = t;
		if (n !== e) {
			((i = !0), (r = !0));
			return;
		}
		x && ((x = !1), (i = !0));
		let { width: l, height: f } = o;
		((l !== w || f !== y) && (i = !0), (w = l), (y = f));
	}),
		i &&
			(v &&
				e &&
				(v.unobserve(e),
				cancelAnimationFrame(g),
				(g = requestAnimationFrame(() => {
					var t;
					null == (t = v) || t.observe(e);
				})),
				(x = r)),
			n()));
};
/** @line 654 */
(_ref) => {
	let { target, contentRect } = _ref;
	if (target !== floating) {
		changed = true;
		referenceResized = true;
		return;
	}
	if (reobserveAfterReferenceResize) {
		reobserveAfterReferenceResize = false;
		changed = true;
	}
	const { width, height } = contentRect;
	if (width !== floatingWidth || height !== floatingHeight) {
		changed = true;
	}
	floatingWidth = width;
	floatingHeight = height;
};
/** @line 654 */
(C) => {
	let { target: S, contentRect: A } = C;
	if (S !== e) {
		((y = !0), (O = !0));
		return;
	}
	h && ((h = !1), (y = !0));
	let { width: T, height: z } = A;
	((T !== g || z !== w) && (y = !0), (g = T), (w = z));
};
/** @line 717 */
(function frameLoop() {
	const nextRefRect = getBoundingClientRect(reference);
	if (prevRefRect && !rectsAreEqual(prevRefRect, nextRefRect)) {
		update();
	}
	prevRefRect = nextRefRect;
	if (!animationFrameStopped) {
		frameId = requestAnimationFrame(frameLoop);
	}
});
/** @line 728 */
() => {
	var _resizeObserver2;
	ancestors.forEach((ancestor) => {
		ancestorScroll && ancestor.removeEventListener("scroll", update);
		ancestorResize && ancestor.removeEventListener("resize", update);
	});
	cleanupIo == null || cleanupIo();
	(_resizeObserver2 = resizeObserver) == null || _resizeObserver2.disconnect();
	resizeObserver = null;
	if (animationFrame) {
		animationFrameStopped = true;
		cancelAnimationFrame(frameId);
	}
};
/** @line 728 */
() => {
	var R;
	(a.forEach((y) => {
		(i && y.removeEventListener("scroll", o), r && y.removeEventListener("resize", o));
	}),
		l?.(),
		(R = d) == null || R.disconnect(),
		(d = null),
		f && ((b = !0), cancelAnimationFrame(v)));
};
/** @line 728 */
() => {
	var t;
	(p.forEach((t) => {
		(o && t.removeEventListener("scroll", n), l && t.removeEventListener("resize", n));
	}),
		null == m || m(),
		null == (t = v) || t.disconnect(),
		(v = null),
		d && ((R = !0), cancelAnimationFrame(r)));
};
/** @line 824 */
(reference, floating, options) => {
	const cache = /* @__PURE__ */ new Map();
	const mergedOptions = options != null ? options : {};
	const platformWithCache = {
		...platform,
		...mergedOptions.platform,
		_c: cache,
	};
	return computePosition(reference, floating, {
		...mergedOptions,
		platform: platformWithCache,
	});
};
/** @line 824 */
(t, e, o) => {
	let n = new Map(),
		i = o ?? {},
		r = { ...ne, ...i.platform, _c: n };
	return Wt(t, e, { ...i, platform: r });
};
