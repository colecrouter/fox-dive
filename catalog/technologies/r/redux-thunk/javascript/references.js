// Extracted from bundled and minified builds, then reformatted for review.
// See REFERENCES-LICENSE.txt for upstream copyright and license notices.
/**
 * @package redux-thunk
 * @version 3.1.0
 * @source https://unpkg.com/redux-thunk@3.1.0/dist/redux-thunk.mjs
 * @license MIT
 */

/** @line 2 */
(function createThunkMiddleware(extraArgument) {
	const middleware =
		({ dispatch, getState }) =>
		(next) =>
		(action) => {
			if (typeof action === "function") {
				return action(dispatch, getState, extraArgument);
			}
			return next(action);
		};
	return middleware;
});
