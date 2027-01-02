import assert from "node:assert/strict";
import {
	parse,
	type AnonymousFunctionDeclaration,
	type ArrowFunctionExpression,
	type Comment,
	type Expression,
	type FunctionDeclaration,
	type FunctionExpression,
	type Node,
} from "acorn";
import { transform } from "esbuild";
import { minify } from "@swc/core";
import { extractTree } from "./training/extract.mts";

type Origin = { package: string; version: string; source: string; license: string };
type Outer =
	| AnonymousFunctionDeclaration
	| FunctionDeclaration
	| FunctionExpression
	| ArrowFunctionExpression;
export type Reference = {
	origin: Origin;
	name: string;
	line: number;
	code: string;
	/** The outer function in the parsed file, without its object or class wrapper. */
	node: Outer;
};

// Keep a single method in its object literal so super retains a valid home object.
function method(value: Expression) {
	if (value.type !== "ObjectExpression" || value.properties.length !== 1) return;
	const prop = value.properties[0];
	if (
		prop.type === "Property" &&
		prop.method &&
		!prop.computed &&
		prop.key.type === "Identifier" &&
		prop.value.type === "FunctionExpression"
	)
		return { name: prop.key.name, fn: prop.value };
}

// A constructor using super() or a body referencing private fields cannot
// stand alone. Accept only bare private declarations and one function.
function wrapped(value: Expression) {
	if (
		value.type !== "ClassExpression" ||
		value.id ||
		(value.superClass &&
			!(value.superClass.type === "Identifier" && value.superClass.name === "Object"))
	)
		return;
	const members = value.body.body.filter(
		(m) => !(m.type === "PropertyDefinition" && m.key.type === "PrivateIdentifier" && !m.value),
	);
	if (members.length !== 1) return;
	const [m] = members;
	if (m.type === "MethodDefinition" && m.kind === "constructor")
		return { name: "constructor", fn: m.value };
	if (m.type !== "StaticBlock" || m.body.length !== 1 || m.body[0].type !== "ExpressionStatement")
		return;
	const inner = m.body[0].expression;
	if (inner.type === "FunctionExpression" || inner.type === "ArrowFunctionExpression")
		return { name: "<anonymous>", fn: inner };
	return method(inner);
}

// Parse the file as data. Never import, evaluate or resolve imports from contributed JS.
export function references(text: string, exact = false): Reference[] {
	const comments: Comment[] = [];
	const tree = parse(text, {
		ecmaVersion: "latest",
		sourceType: "module",
		onComment: comments,
	});
	const result: Reference[] = [];
	let origin: Origin | undefined,
		previous = 0,
		unused = false;
	let cursor = 0;
	// Count lines between statements. Acorn's locations option allocates one per node.
	const breaks = /\r\n?|[\n\u2028\u2029]/g;
	let line = 1,
		counted = 0;
	for (const statement of tree.body) {
		// Consume comments once, including any JSDoc inside the preceding body.
		while (cursor < comments.length && comments[cursor].end <= statement.start) {
			const comment = comments[cursor++];
			if (comment.start < previous || comment.type !== "Block" || !comment.value.startsWith("*"))
				continue;
			const fields = new Map<string, string>();
			for (const line of comment.value.split("\n")) {
				const tag = line
					.trim()
					.replace(/^\*\s*/, "")
					.match(/^@(\S+)\s*(.*)$/);
				if (!tag) continue;
				const [, key, value] = tag;
				assert(!fields.has(key), "Duplicate @" + key);
				fields.set(key, value.trim());
			}
			if (!fields.size) continue;
			if (fields.has("line")) {
				assert(/^[1-9]\d*$/.test(fields.get("line")!), "Invalid @line");
				fields.delete("line");
				if (!fields.size) continue;
			}
			assert(!unused, "Attribution without a function");
			for (const key of ["package", "version", "source", "license"])
				assert(fields.get(key), "Missing @" + key + " in attribution");
			assert(fields.size === 4, "Unknown attribution tag");
			origin = Object.fromEntries(fields) as Origin;
			const url = new URL(origin.source);
			assert(
				url.protocol === "https:" && !url.username && !url.password,
				"Expected HTTPS @source without credentials",
			);
			unused = true;
		}
		line += text.slice(counted, statement.start).match(breaks)?.length ?? 0;
		counted = statement.start;
		assert(origin, "Missing attribution before line " + line);
		let fn: Expression | typeof statement = statement;
		let name: string | undefined;
		if (statement.type === "VariableDeclaration" && statement.declarations.length === 1) {
			const decl = statement.declarations[0];
			assert(
				decl.id.type === "Identifier" && decl.init,
				"Expected a named function at line " + line,
			);
			name = decl.id.name;
			fn = decl.init;
		} else if (statement.type === "ExpressionStatement") fn = statement.expression;
		const member =
			fn.type === "ObjectExpression"
				? method(fn)
				: fn.type === "ClassExpression"
					? wrapped(fn)
					: undefined;
		assert(exact || fn.type !== "ClassExpression", "Class context requires exact variants");
		const node =
			member?.fn ??
			(fn.type === "FunctionDeclaration" ||
			fn.type === "FunctionExpression" ||
			fn.type === "ArrowFunctionExpression"
				? fn
				: undefined);
		assert(node, "Only function references are allowed at line " + line);
		result.push({
			origin,
			name: member?.name ?? name ?? ("id" in fn ? fn.id?.name : undefined) ?? "<anonymous>",
			line,
			code: text.slice(fn.start, fn.end),
			node,
		});
		unused = false;
		previous = statement.end;
	}
	assert(result.length, "Paste an attributed function");
	assert(
		!comments.some((c) => c.start >= previous && c.value.includes("@package")),
		"Attribution without a function",
	);
	return result;
}

// Extract the authored outer function only. Parsing the wrapper preserves
// private fields. Checking against WASM prevents extractor-only approvals.
function outer(source: string): Node {
	const statement = parse(source, { ecmaVersion: "latest", sourceType: "module" }).body[0];
	assert(statement.type === "ExpressionStatement");
	const value = statement.expression;
	return wrapped(value)?.fn ?? method(value)?.fn ?? value;
}

/** Pass the node from references() to avoid parsing the same function twice.
 * WASM still parses the isolated source, so file context cannot affect approval. */
export function exactKey(code: string, hashes: (js: string) => string[], node?: Node) {
	const source = "(" + code + ");";
	const fn = node ?? outer(source);
	let key: string | undefined;
	extractTree(fn, (candidate, k) => {
		if (candidate === fn) key = k;
	});
	assert(key && hashes(source).includes(key), "No runtime fingerprint for outer function");
	return key;
}

// Keep an expression live during isolated minification. Nested keys are informative
// only. Selecting every hash returned by WASM would silently admit unrelated helpers.
export async function variants(code: string, hashes: (js: string) => string[]) {
	const expression = "(" + code + ");";
	const js = "globalThis.demo=" + expression;
	const outputs = [
		["original", expression],
		[
			"esbuild",
			(await transform(js, { target: "es2022", minify: true, legalComments: "none" })).code,
		],
		["SWC", (await minify(js, { compress: true, mangle: true, ecma: 2022 })).code],
	];
	return outputs.map(([variant, source]) => {
		const tree = parse(source, { ecmaVersion: "latest", sourceType: "module" });
		const expression = tree.body[0];
		assert(
			tree.body.length === 1 && expression.type === "ExpressionStatement",
			"Unexpected transformation",
		);
		const value = expression.expression;
		const outer = value.type === "AssignmentExpression" ? value.right : value;
		const fn = method(outer)?.fn ?? outer;
		let key: string | undefined;
		let nested = 0;
		extractTree(tree, (node, hash) => {
			if (node === fn) key = hash;
			else nested++;
		});
		const runtime = hashes(source);
		return {
			variant,
			key,
			nested,
			reason: !key
				? "below extraction threshold"
				: !runtime.includes(key)
					? "extractor only"
					: undefined,
		};
	});
}
