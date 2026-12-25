// Extracted from bundled and minified builds, then reformatted for review.
// See REFERENCES-LICENSE.txt for upstream copyright and license notices.
/**
 * @package lit-element
 * @version 4.2.2
 * @source https://unpkg.com/lit-element@4.2.2/lit-element.js
 * @license BSD-3-Clause
 */

/** @line 6 */
({
	update(t3) {
		const r4 = this.render();
		(this.hasUpdated || (this.renderOptions.isConnected = this.isConnected),
			super.update(t3),
			(this._$Do = D(r4, this.renderRoot, this.renderOptions)));
	},
});
