// Reference data only. Adapted from isolated build functions. See REFERENCES-LICENSE.txt.
/**
 * @package mobx
 * @version 7.1.8
 * @source https://unpkg.com/mobx@7.1.8/dist/mobx.mjs
 * @license MIT
 */
/** @line 3981 */
({
	method(e, n) {
		let s = this.has_(e);
		if (M(this)) {
			let i = V(this, { type: s ? K : J, object: this, newValue: n, name: e });
			if (!i) return this;
			n = i.newValue;
		}
		return (s ? this.updateValue_(e, n) : this.addValue_(e, n), this);
	},
});
/** @line 3900 */
(function simpleFunc(funcName) {
	return function () {
		const adm = this[$mobx];
		adm.atom_.reportObserved();
		const dehancedValues = adm.dehanceValues_(adm.values_);
		return dehancedValues[funcName].apply(dehancedValues, arguments);
	};
});
/** @line 5060 */
(function getCachedObservablePropDescriptor(key) {
	return (
		descriptorCache[key] ||
		(descriptorCache[key] = {
			get() {
				return this[$mobx].getObservablePropValue_(key);
			},
			set(value) {
				return this[$mobx].setObservablePropValue_(key, value);
			},
		})
	);
});
/** @line 2820 */
(function () {
	try {
		p && wt(p);
		let H = _.return(void 0),
			N = Promise.resolve(H.value);
		(N.then(ue, ue), wt(N), d(new me()));
	} catch (H) {
		d(H);
	}
});
/** @line 3840 */
({
	method() {
		a.trackingDerivation && h(37, "sort");
		let t = this.slice();
		return (t.sort.apply(t, arguments), this.replace(t), this);
	},
});
/** @line 3901 */
(function () {
	const adm = this[$mobx];
	adm.atom_.reportObserved();
	const dehancedValues = adm.dehanceValues_(adm.values_);
	return dehancedValues[funcName].apply(dehancedValues, arguments);
});
/** @line 3441 */
(function X(t, e) {
	let n = oe(),
		s = t.changeListeners_;
	if (s) {
		s = s.slice();
		for (let i = 0, r = s.length; i < r; i++) s[i](e);
		F(n);
	}
});
