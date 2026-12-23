import type { Node, FunctionDeclaration, FunctionExpression, ArrowFunctionExpression } from "acorn";
type Fn =
	| import("acorn").AnonymousFunctionDeclaration
	| FunctionDeclaration
	| FunctionExpression
	| ArrowFunctionExpression;
// Retain source offsets for attributing each function through the bundler maps.
import { full, simple } from "acorn-walk";
import { createHash } from "node:crypto";
export function extractTree(tree: Node, onFingerprint: (fn: Fn, hash: string) => void) {
	function fingerprint(fn: Fn) {
		const tokens: [string, unknown][] = [];
		full(fn.body, (n) => {
			let detail: unknown = "operator" in n ? n.operator : "";
			if (n.type === "Literal") detail = n.value;
			if (n.type === "MemberExpression" && !n.computed && "name" in n.property)
				detail = n.property.name;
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
