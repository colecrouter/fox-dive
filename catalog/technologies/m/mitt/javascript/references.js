// Reference data only. Adapted from readable and minified builds, with isolated function wrappers and formatting.
// See REFERENCES-LICENSE.txt for upstream notices.
/**
 * @package mitt
 * @version 3.0.1
 * @source https://unpkg.com/mitt@3.0.1/dist/mitt.mjs
 * @license MIT
 */
/** @line 1 */
(function (t, e) {
	var i = n.get(t);
	(i &&
		i.slice().map(function (n2) {
			n2(e);
		}),
		(i = n.get("*")) &&
			i.slice().map(function (n2) {
				n2(t, e);
			}));
});
/** @line 1 */
(function (t, e) {
	var i = n.get(t);
	i && (e ? i.splice(i.indexOf(e) >>> 0, 1) : n.set(t, []));
});
