// Locate the helper witnesses inside the sealed Webpack and Metro module factories.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import { parse, type AnyNode } from "acorn";
import { fullAncestor } from "acorn-walk";
import { digest } from "../../tools/evaluation/deployments/cohort.mts";

const root = process.argv[2];
assert(root, "Usage: node tests/validation/attribution-formik-lineage.mts SEAL_ROOT");
const raw = readFileSync(join(root, "manifest.json"));
assert.equal(digest(raw), "5da6dfe0dce42fd6d97999bf6e8f30bdd14e5e35b0b7f5bc0602a3ddafe0412f");
const { sources } = JSON.parse(raw.toString()) as {
	sources: Record<string, { sha256: string; bytes: number; source: string }>;
};

const expected = {
	"js-rwblog-00": [
		[17, 145910, 30223, "data-reach-skip-nav-link"],
		[18, 146118, 30223, "data-reach-skip-nav-content"],
	],
	"js-blitz-03": [
		[17, 202471, 7462, "Object.assign"],
		[18, 51891, 7926, "initScriptLoader"],
	],
	"js-blitztwo-03": [
		[17, 27878, 91516, "scrollToHash"],
		[18, 54826, 50284, "beforeInteractive"],
	],
	"js-expoup-00": [
		[17, 4942670, 3114, "Hammer.JS - v2.0.17-rc"],
		[18, 4004087, 2384, "VictoryAccessibleGroup"],
	],
	"js-expo-01": [
		[17, 48974, 7767, "DocSearch-Control-Key-Icon"],
		[18, 50212, 7767, "DocSearch-Control-Key-Icon"],
	],
} as const;

function moduleId(node: AnyNode | undefined) {
	if (node?.type === "Property" && node.key.type === "Literal") return node.key.value;
	if (
		node?.type === "CallExpression" &&
		node.callee.type === "Identifier" &&
		node.callee.name === "__d"
	) {
		const id = node.arguments[1];
		if (id?.type === "Literal") return id.value;
	}
}

for (const [asset, witnesses] of Object.entries(expected)) {
	const { sha256, bytes, source } = sources[asset];
	const body = gunzipSync(readFileSync(join(root, "corpus", sha256 + ".gz")), {
		maxOutputLength: bytes,
	});
	assert.equal(body.length, bytes);
	assert.equal(digest(body), sha256);
	const code = body.toString();
	const found = new Map<number, object>();
	fullAncestor(parse(code, { ecmaVersion: "latest" }), (node, _state, ancestors) => {
		if (node.type !== "FunctionDeclaration" && node.type !== "FunctionExpression") return;
		const witness = witnesses.find(([, offset]) => offset === node.start);
		if (!witness) return;
		const [vote, , module, marker] = witness;
		const index = ancestors.findLastIndex(
			(ancestor, i) =>
				ancestor !== node &&
				(ancestor.type === "FunctionExpression" || ancestor.type === "ArrowFunctionExpression") &&
				moduleId(ancestors[i - 1]) === module,
		);
		assert(index >= 0, "Missing module " + module);
		const factory = ancestors[index];
		const moduleCode = code.slice(factory.start, factory.end);
		assert(moduleCode.includes(marker), marker);
		const helper = code.slice(node.start, node.end);
		assert(helper.includes(vote === 17 ? "Object.assign" : "indexOf"));
		found.set(vote, {
			vote,
			module,
			marker,
			factoryOffsets: [factory.start, factory.end],
			factorySha256: digest(moduleCode),
			helperOffsets: [node.start, node.end],
			helperSha256: digest(helper),
		});
	});
	assert.equal(found.size, witnesses.length);
	console.log(JSON.stringify({ asset, source, sha256, witnesses: [...found.values()] }));
}
