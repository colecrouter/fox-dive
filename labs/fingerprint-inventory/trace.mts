import { createRequire } from "node:module";
import { resolve } from "node:path";
import { extractTree } from "../../tools/fingerprints/training/extract.mjs";
import { hashes } from "./inventory.mts";
import type { Row } from "./module-plan.mts";
const require = createRequire(resolve("tools/fingerprints/training/package.json"));
const { parse } = require("acorn"),
  { fullAncestor } = require("acorn-walk");
const { decodedMappings, TraceMap, originalPositionFor } = require("@jridgewell/trace-mapping");

const tree = (js: string) =>
  parse(js, { sourceType: "module", ecmaVersion: "latest", locations: true });
function lines(js: string) {
  const offsets = [0];
  for (let i = 0; i < js.length; i++) if (js[i] === "\n") offsets.push(i + 1);
  return offsets;
}
type Fn = {
  type: string;
  start: number;
  end: number;
  id?: { name: string };
  key?: { name: string };
  property?: { name: string };
  left?: { property?: { name: string } };
  computed?: boolean;
  method?: boolean;
  loc: { start: { line: number } };
};
export function functions(source: string) {
  const spans: { start: number; end: number; line: number; name: string }[] = [];
  const isFn = (n: Fn) =>
    ["FunctionDeclaration", "FunctionExpression", "ArrowFunctionExpression"].includes(n.type);
  fullAncestor(tree(source), (node: Fn, _: unknown, ancestors: Fn[]) => {
    if (!isFn(node)) return;
    const name = ancestors
      .filter(isFn)
      .map((n) => {
        const parent = ancestors[ancestors.indexOf(n) - 1];
        const method =
          ["Property", "MethodDefinition"].includes(parent?.type) && !parent.computed
            ? parent.key?.name
            : undefined;
        return (
          n.id?.name ??
          method ??
          (parent?.type === "VariableDeclarator"
            ? parent.id?.name
            : parent?.left?.property?.name) ??
          "<anonymous>"
        );
      })
      .join(".");
    // Acorn starts a shorthand method at '(', while maps can point at its property name.
    const parent = ancestors.at(-2);
    const start =
      ["Property", "MethodDefinition"].includes(parent?.type) && parent.method
        ? parent.start
        : node.start;
    spans.push({ start, end: node.end, line: node.loc.start.line, name });
  });
  return spans.sort((a, b) => a.end - a.start - (b.end - b.start));
}
// Only recognize a strict CommonJS module containing one named function export.
// The wrapper must repeat that assignment through its second parameter.
function soleExport(body: ReturnType<typeof tree>["body"], receiver: string) {
  if (body?.length !== 2 || body[0].directive !== "use strict") return;
  const expr = body[1].expression;
  if (
    expr?.operator === "=" &&
    expr.left.type === "MemberExpression" &&
    !expr.left.computed &&
    expr.left.object.type === "Identifier" &&
    expr.left.object.name === receiver &&
    expr.left.property.name === "exports" &&
    expr.right.type === "FunctionExpression" &&
    expr.right.id
  )
    return expr.right;
}

export function trace(
  sources: Map<string, { source: string; label: string }>,
  js: string,
  map: InstanceType<typeof TraceMap>,
  parent?: InstanceType<typeof TraceMap>,
): Row[] {
  const files = new Map(
    [...sources].map(([path, { source, label }]) => [
      path,
      { spans: functions(source), original: lines(source), label },
    ]),
  );
  const generated = lines(js);
  const points: { offset: number; path: string; pos: number }[] = [];
  for (const [line, segments] of decodedMappings(map).entries()) {
    for (const [col, src, l, c] of segments) {
      if (src == null) continue;
      const p = parent
        ? originalPositionFor(parent, { line: l + 1, column: c })
        : { source: map.sources[src], line: l + 1, column: c };
      points.push({
        offset: generated[line] + col,
        path: p.source ?? "?",
        pos: (files.get(p.source)?.original[p.line - 1] ?? NaN) + p.column,
      });
    }
  }
  const runtime = new Set(hashes(js)),
    seen = new Set<string>(),
    rows: Row[] = [];
  extractTree(tree(js), (fn: Fn, key: string) => {
    seen.add(key);
    let lo = 0,
      hi = points.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (points[mid].offset < fn.start) lo = mid + 1;
      else hi = mid;
    }
    let end = lo;
    while (end < points.length && points[end].offset < fn.end) end++;
    const mapped = points.slice(lo, end);
    const paths = [...new Set(mapped.map((p) => p.path))];
    const row: Row = { key, offset: fn.start, paths };
    if (!runtime.has(key)) row.reason = "extractor only";
    else if (paths.length !== 1 || !files.has(paths[0])) row.reason = "outside module";
    else {
      const { spans, label } = files.get(paths[0])!;
      let min = Infinity,
        max = -Infinity;
      for (const { pos } of mapped) {
        min = Math.min(min, pos);
        max = Math.max(max, pos);
      }
      // SWC can inline another same-module helper. Accept that attribution
      // only when both generated boundaries map to exact source boundaries.
      const enclosing = spans.find((s) => s.start <= min && max < s.end);
      const first = mapped[0],
        last = mapped.at(-1)!;
      const anchored =
        first.offset === fn.start && last.offset === fn.end - 1
          ? spans.find((s) => s.start === first.pos && s.end - 1 === last.pos)
          : undefined;
      const span = anchored ?? enclosing;
      if (anchored && anchored !== enclosing) row.boundaryMatch = true;
      if (!span || min === max) {
        row.reason = "no enclosing function";
        const wrapper = fn as Fn & {
          params: { type: string; name: string }[];
          body: ReturnType<typeof tree>;
        };
        if (
          !span &&
          min < max &&
          spans.length === 1 &&
          wrapper.params.length === 2 &&
          wrapper.params[1].type === "Identifier" &&
          soleExport(wrapper.body.body, wrapper.params[1].name)
        ) {
          const original = soleExport(tree(sources.get(paths[0])!.source).body, "module");
          if (original && min < original.start && max >= original.start && max < original.end)
            row.exportOf = label + original.id.name;
        }
      } else {
        row.name = label + span.name;
        row.line = span.line;
      }
    }
    rows.push(row);
  });
  for (const key of runtime)
    if (!seen.has(key)) rows.push({ key, offset: -1, paths: [], reason: "runtime only" });
  return rows;
}
