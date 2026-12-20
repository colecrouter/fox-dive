import { parse } from "acorn";
import { full, simple } from "acorn-walk";
import { createHash } from "node:crypto";
export function extract(code, angularKeys = false) {
  const tree = parse(code, { ecmaVersion: "latest", sourceType: "module" });
  return extractTree(tree, angularKeys);
}

export function extractTree(tree, angularKeys = false, onFingerprint) {
  const strings = new Set(),
    properties = new Set(),
    functions = new Set();
  function prop(n) {
    if (
      (!n.computed && n.name?.length >= 5) ||
      (angularKeys && n.name?.startsWith("ɵ"))
    )
      properties.add(n.name);
  }
  function fingerprint(fn) {
    const tokens = [];
    full(fn.body, (n) => {
      let detail = n.operator ?? "";
      if (n.type === "Literal") detail = n.value;
      if (n.type === "MemberExpression" && !n.computed)
        detail = n.property.name;
      tokens.push([n.type, detail]);
    });
    if (tokens.length >= 24) {
      const hash = createHash("sha256")
        .update(
          JSON.stringify(tokens, (_, v) =>
            typeof v === "bigint" ? String(v) : v,
          ),
        )
        .digest("hex")
        .slice(0, 24);
      functions.add(hash);
      onFingerprint?.(fn, hash);
    }
  }
  const shapes = new Set();
  simple(tree, {
    ObjectExpression(n) {
      const fields = new Map(
        n.properties
          .filter((x) => x.type === "Property")
          .map((x) => [x.key.name, x.value]),
      );
      if (
        fields.get("getInitialState")?.type === "ArrowFunctionExpression" &&
        fields.get("subscribe")?.type === "ArrowFunctionExpression" &&
        fields.get("setState")?.type === "Identifier" &&
        fields.get("getState")?.type === "Identifier"
      )
        shapes.add("store");
    },
    TemplateLiteral(n) {
      if (!n.expressions.length && n.quasis[0].value.cooked?.length >= 8)
        strings.add(n.quasis[0].value.cooked);
    },
    Literal(n) {
      if (typeof n.value === "string" && n.value.length >= 8)
        strings.add(n.value);
    },
    MemberExpression(n) {
      if (!n.computed) prop(n.property);
    },
    Property(n) {
      if (!n.computed) prop(n.key);
    },
    MethodDefinition(n) {
      if (!n.computed) prop(n.key);
    },
    FunctionDeclaration: fingerprint,
    FunctionExpression: fingerprint,
    ArrowFunctionExpression: fingerprint,
  });
  return { strings, properties, functions, shapes };
}
