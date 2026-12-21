// Retain source offsets for attributing each function through the bundler maps.
import { full, simple } from "acorn-walk";
import { createHash } from "node:crypto";
export function extractTree(tree, onFingerprint) {
	function fingerprint(fn) {
		const tokens = [];
		full(fn.body, (n) => {
			let detail = n.operator ?? "";
			if (n.type === "Literal") detail = n.value;
			if (n.type === "MemberExpression" && !n.computed) detail = n.property.name;
			tokens.push([n.type, detail]);
		});
		if (tokens.length >= 24) {
			const hash = createHash("sha256")
				.update(JSON.stringify(tokens, (_, v) => (typeof v === "bigint" ? String(v) : v)))
				.digest("hex")
				.slice(0, 24);

			onFingerprint?.(fn, hash);
		}
	}

	simple(tree, {
		FunctionDeclaration: fingerprint,
		FunctionExpression: fingerprint,
		ArrowFunctionExpression: fingerprint,
	});
}
