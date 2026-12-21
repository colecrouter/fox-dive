const literal = (n) =>
  n?.type === "TemplateLiteral" && !n.expressions.length
    ? n.quasis[0].value.cooked
    : n?.value;
import { parse } from "acorn";
import { simple } from "acorn-walk";
import { analyze } from "eslint-scope";
const method = (n, key) =>
  n?.type === "MemberExpression" && !n.computed && n.property.name === key;
const functionNode = (n) =>
  ["FunctionExpression", "ArrowFunctionExpression"].includes(n?.type);
export function structure(src, known = new Set()) {
  const rx =
    !known.has("RxJS") && src.includes("_trySubscribe") && src.includes("lift");
  const effect =
    !known.has("Effect") &&
    src.includes("effect/Effect") &&
    src.includes("iterator");
  const hits = new Set();
  if (!rx && !effect) return hits;
  const ast = parse(src, {
    ecmaVersion: "latest",
    sourceType: "module",
    ranges: true,
  });
  const vars = new Map();
  for (const s of analyze(ast, { ecmaVersion: 2024, sourceType: "module" })
    .scopes)
    for (const v of s.variables) {
      for (const id of v.identifiers) vars.set(id, v);
      for (const r of v.references) vars.set(r.identifier, v);
    }
  function init(n) {
    return vars.get(n)?.defs[0]?.node?.init;
  }
  function lift(fn, ctor) {
    const op = vars.get(fn.params[0]);

    const fields = new Map();
    let returned;
    simple(fn.body, {
      AssignmentExpression({ left, right }) {
        if (left.type !== "MemberExpression" || left.computed) return;
        const target = vars.get(left.object);
        if (!target) return;
        if (left.property.name === "source" && right.type === "ThisExpression")
          fields.set("source", target);
        const arg = vars.get(right);
        if (left.property.name === "operator" && arg && op === arg)
          fields.set("operator", target);
      },
      ReturnStatement({ argument }) {
        returned = vars.get(
          argument?.type === "SequenceExpression"
            ? argument.expressions.at(-1)
            : argument,
        );
      },
    });
    const instance = returned?.defs[0]?.node?.init;
    return (
      returned &&
      instance?.type === "NewExpression" &&
      vars.get(instance.callee) === ctor &&
      fields.get("source") === returned &&
      fields.get("operator") === returned
    );
  }
  const protos = new Map();
  simple(ast, {
    AssignmentExpression({ left, right }) {
      if (
        !rx ||
        !method(left?.object, "prototype") ||
        left.computed ||
        !functionNode(right)
      )
        return;
      const ctor = vars.get(left.object.object);
      if (!ctor) return;
      if (!protos.has(ctor)) protos.set(ctor, new Map());
      protos.get(ctor).set(left.property.name, right);
    },
    ObjectExpression(n) {
      if (!effect) return;
      const props = n.properties.filter(
        (p) => p.type === "Property" && p.computed,
      );
      const it = props.find(
        (p) =>
          method(p.key, "iterator") &&
          p.key.object.name === "Symbol" &&
          !vars.has(p.key.object),
      );
      if (!functionNode(it?.value)) return;
      let wraps = false;
      simple(it.value.body, {
        NewExpression(x) {
          if (x.arguments.some((a) => a.type === "ThisExpression"))
            wraps = true;
        },
      });
      if (!wraps) return;
      for (const p of props) {
        const k = init(p.key) ?? p.key;
        const brand =
          literal(k) === "~effect/Effect" ||
          (k.type === "CallExpression" &&
            method(k.callee, "for") &&
            k.callee.object.name === "Symbol" &&
            !vars.has(k.callee.object) &&
            literal(k.arguments[0]) === "effect/Effect");
        if (!brand) continue;
        const value = init(p.value) ?? p.value;
        if (
          value.type === "ObjectExpression" &&
          ["_A", "_E", "_R"].every((name) =>
            value.properties.some((q) => q.key?.name === name),
          )
        )
          hits.add("Effect");
      }
    },
  });
  for (const [ctor, m] of protos) {
    if (
      !["lift", "subscribe", "_trySubscribe"].every((k) => m.has(k)) ||
      !lift(m.get("lift"), ctor)
    )
      continue;
    let tries = false,
      delegates = false;
    simple(m.get("subscribe").body, {
      CallExpression(x) {
        if (method(x.callee, "_trySubscribe")) tries = true;
      },
    });
    simple(m.get("_trySubscribe").body, {
      CallExpression(x) {
        if (
          method(x.callee, "_subscribe") &&
          x.callee.object.type === "ThisExpression"
        )
          delegates = true;
      },
    });
    if (tries && delegates) hits.add("RxJS");
  }
  return hits;
}
