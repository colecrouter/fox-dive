// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package localforage
 * @version 1.10.0
 * @source https://unpkg.com/localforage@1.10.0/dist/localforage.js
 * @license Apache-2.0
 */

// WebSQL result keys. This driver alone contributes only one vote.
/** @line 1984 */
(function (t2, results) {
	var keys2 = [];
	for (var i = 0; i < results.rows.length; i++) {
		keys2.push(results.rows.item(i).key);
	}
	resolve(keys2);
});
/** @line 1984 */
(function (f, u) {
	for (var s = [], c = 0; c < u.rows.length; c++) s.push(u.rows.item(c).key);
	o(s);
});

// extend
/** @line 2491 */
(function extend() {
	for (var i = 1; i < arguments.length; i++) {
		var arg = arguments[i];
		if (arg) {
			for (var _key in arg) {
				if (arg.hasOwnProperty(_key)) {
					if (isArray(arg[_key])) {
						arguments[0][_key] = arg[_key].slice();
					} else {
						arguments[0][_key] = arg[_key];
					}
				}
			}
		}
	}
	return arguments[0];
});
/** @line 2491 */
(function he() {
	for (var e = 1; e < arguments.length; e++) {
		var n = arguments[e];
		if (n)
			for (var r in n)
				n.hasOwnProperty(r) &&
					(Fe(n[r]) ? (arguments[0][r] = n[r].slice()) : (arguments[0][r] = n[r]));
	}
	return arguments[0];
});

// defineDriver.setDriverSupport
/** @line 2634 */
(function setDriverSupport2(support) {
	if (DefinedDrivers[driverName]) {
		console.info("Redefining LocalForage driver: " + driverName);
	}
	DefinedDrivers[driverName] = driverObject;
	DriverSupport[driverName] = support;
	resolve();
});
/** @line 2634 */
(function (re) {
	(ee[u] && console.info("Redefining LocalForage driver: " + u), (ee[u] = r), (Me[u] = re), i());
});

// getDriver
/** @line 2668 */
(function getDriver(driverName, callback, errorCallback) {
	var getDriverPromise = DefinedDrivers[driverName]
		? Promise$1.resolve(DefinedDrivers[driverName])
		: Promise$1.reject(new Error("Driver not found."));
	executeTwoCallbacks(getDriverPromise, callback, errorCallback);
	return getDriverPromise;
});
/** @line 2668 */
(function (r, o, a) {
	var t = ee[r] ? d.resolve(ee[r]) : d.reject(new Error("Driver not found."));
	return (A(t, o, a), t);
});
/** @line 2668 */
(function (e, t, r) {
	var n = er[e] ? a.resolve(er[e]) : a.reject(Error("Driver not found."));
	return (c(n, t, r), n);
});

// setDriver.initDriver.driverPromiseLoop
/** @line 2721 */
(function driverPromiseLoop() {
	while (currentDriverIndex < supportedDrivers2.length) {
		var driverName = supportedDrivers2[currentDriverIndex];
		currentDriverIndex++;
		self2._dbInfo = null;
		self2._ready = null;
		return self2.getDriver(driverName).then(extendSelfWithDriver)["catch"](driverPromiseLoop);
	}
	setDriverToConfig();
	var error = new Error("No available storage method found.");
	self2._driverSet = Promise$1.reject(error);
	return self2._driverSet;
});
/** @line 2721 */
(function g() {
	for (; m < v.length;) {
		var b = v[m];
		return (m++, (t._dbInfo = null), (t._ready = null), t.getDriver(b).then(u).catch(g));
	}
	f();
	var N = new Error("No available storage method found.");
	return ((t._driverSet = d.reject(N)), t._driverSet);
});

// _getSupportedDrivers
/** @line 2779 */
(function _getSupportedDrivers(drivers) {
	var supportedDrivers = [];
	for (var i = 0, len = drivers.length; i < len; i++) {
		var driverName = drivers[i];
		if (this.supports(driverName)) {
			supportedDrivers.push(driverName);
		}
	}
	return supportedDrivers;
});
/** @line 2779 */
(function (r) {
	for (var o = [], a = 0, t = r.length; a < t; a++) {
		var i = r[a];
		this.supports(i) && o.push(i);
	}
	return o;
});
