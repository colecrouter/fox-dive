// Extracted from bundled and minified builds, then reformatted for review.
// See REFERENCES-LICENSE.txt for upstream copyright and license notices.
/**
 * @package nanoid
 * @version 3.3.8
 * @source https://unpkg.com/nanoid@3.3.8/index.browser.js
 * @license MIT
 */

/** @line 8 */
(alphabet, defaultSize, getRandom) => {
	let mask = (2 << (Math.log(alphabet.length - 1) / Math.LN2)) - 1;
	let step = -~((1.6 * mask * defaultSize) / alphabet.length);
	return (size = defaultSize) => {
		let id = "";
		while (true) {
			let bytes = getRandom(step);
			let j = step | 0;
			while (j--) {
				id += alphabet[bytes[j] & mask] || "";
				if (id.length === size) return id;
			}
		}
	};
};
/** @line 32 */
(size = defaultSize) => {
	let id = "";
	while (true) {
		let bytes = getRandom(step);
		let j = step | 0;
		while (j--) {
			id += alphabet[bytes[j] & mask] || "";
			if (id.length === size) return id;
		}
	}
};
/** @line 50 */
(size = 21) =>
	crypto.getRandomValues(new Uint8Array(size)).reduce((id, byte) => {
		byte &= 63;
		if (byte < 36) {
			id += byte.toString(36);
		} else if (byte < 62) {
			id += (byte - 26).toString(36).toUpperCase();
		} else if (byte > 62) {
			id += "-";
		} else {
			id += "_";
		}
		return id;
	}, "");
/** @line 51 */
(id, byte) => {
	byte &= 63;
	if (byte < 36) {
		id += byte.toString(36);
	} else if (byte < 62) {
		id += (byte - 26).toString(36).toUpperCase();
	} else if (byte > 62) {
		id += "-";
	} else {
		id += "_";
	}
	return id;
};
/**
 * @package nanoid
 * @version 6.0.2
 * @source https://unpkg.com/nanoid@6.0.2/index.browser.js
 * @license MIT
 */

/** @line 9 */
(alphabet, defaultSize, getRandom) => {
	let safeByteCutoff = 256 - (256 % alphabet.length);
	if (safeByteCutoff === 256) {
		let mask = alphabet.length - 1;
		return (size = defaultSize) => {
			if (!size) return "";
			let id = "";
			while (true) {
				let bytes = getRandom(size);
				let j = (size |= 0);
				while (j--) {
					id += alphabet[bytes[j] & mask];
					if (id.length >= size) return id;
				}
			}
		};
	}
	return (size = defaultSize) => {
		if (!size) return "";
		let id = "";
		let step = Math.ceil((1.6 * 256 * size) / safeByteCutoff);
		while (true) {
			let bytes = getRandom(step);
			let j = step;
			while (j--) {
				if (bytes[j] < safeByteCutoff) {
					id += alphabet[bytes[j] % alphabet.length];
					if (id.length >= size) return id;
				}
			}
		}
	};
};
/** @line 15 */
(size = defaultSize) => {
	if (!size) return "";
	let id = "";
	while (true) {
		let bytes = getRandom(size);
		let j = (size |= 0);
		while (j--) {
			id += alphabet[bytes[j] & mask];
			if (id.length >= size) return id;
		}
	}
};
/** @line 29 */
(size = defaultSize) => {
	if (!size) return "";
	let id = "";
	let step = Math.ceil((1.6 * 256 * size) / safeByteCutoff);
	while (true) {
		let bytes = getRandom(step);
		let j = step;
		while (j--) {
			if (bytes[j] < safeByteCutoff) {
				id += alphabet[bytes[j] % alphabet.length];
				if (id.length >= size) return id;
			}
		}
	}
};
/** @line 49 */
(size = 21) => {
	var id = "";
	var bytes = crypto.getRandomValues(new Uint8Array((size |= 0)));
	while (size--) {
		id += urlAlphabet[bytes[size] & 63];
	}
	return id;
};
