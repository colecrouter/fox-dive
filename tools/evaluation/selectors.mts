import { createRequire } from "node:module";

type Parse = (this: unknown, source: unknown, grammar: string, context?: unknown) => unknown;

// Fixtures repeat a few hundred catalog selectors. Page-derived ones must not grow the cache.
const limit = 4096;

/**
 * jsdom parses each selector again for every document. Fixtures use a new document
 * per case, so share the parses. Match results and page state stay with the document.
 * This wraps a private module. Without it, jsdom still works and only repeats the parse.
 * Returns a function that removes the wrapper, or undefined if jsdom has moved the parser.
 */
export function shareSelectors() {
	let parser: { parseGrammar?: Parse };
	try {
		parser = createRequire(import.meta.url)("jsdom/lib/jsdom/living/css/parse/parser.js");
	} catch {
		return undefined;
	}
	const parse = parser.parseGrammar;
	if (typeof parse !== "function") return undefined;

	const parsed = new Map<string, unknown>();
	parser.parseGrammar = function (...args) {
		const [source, grammar, context] = args;
		// Only document queries pass a window. Stylesheet rules can depend on their own namespaces.
		const query =
			args.length === 3 &&
			typeof source === "string" &&
			grammar === "<selector-list>" &&
			context !== undefined &&
			(context as { window?: unknown } | null)?.window === context;
		if (!query) return parse.apply(this, args);
		if (parsed.has(source)) return parsed.get(source);
		// Omit the window so that a cached parse cannot keep a closed page alive.
		const result = parse.call(this, source, grammar);
		if (parsed.size < limit) parsed.set(source, result);
		return result;
	};
	return () => {
		parser.parseGrammar = parse;
	};
}
