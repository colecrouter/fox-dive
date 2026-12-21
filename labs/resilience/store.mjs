// Static binding check. Resolve minified identifiers to lexical variables, then
// require the read, write and listener operations to refer to those same bindings.
import { parse } from "acorn";
import { simple } from "acorn-walk";
import { analyze } from "eslint-scope";
const fn = (n) =>
  [
    "ArrowFunctionExpression",
    "FunctionExpression",
    "FunctionDeclaration",
  ].includes(n?.type);
function returned(n) {
  if (n.body.type !== "BlockStatement") return n.body;
  return n.body.body.find((x) => x.type === "ReturnStatement")?.argument;
}
export function store(code) {
  if (
    !["getState", "setState", "subscribe", "forEach", "delete"].every((s) =>
      code.includes(s),
    )
  )
    return false;
  const tree = parse(code, {
    ecmaVersion: "latest",
    sourceType: "module",
    ranges: true,
  });
  const scopes = analyze(tree, {
    ecmaVersion: 2024,
    sourceType: "module",
    optimistic: false,
  });
  const vars = new Map();
  for (const scope of scopes.scopes)
    for (const v of scope.variables) {
      for (const id of v.identifiers) vars.set(id, v);
      for (const r of v.references) vars.set(r.identifier, v);
    }
  const init = (v) => v?.defs[0]?.node?.init;
  const resolve = (n) => (fn(n) ? n : init(vars.get(n)));
  let found = false;
  simple(tree, {
    ObjectExpression(n) {
      if (found) return;
      const fields = new Map(
        n.properties
          .filter((p) => !p.computed && p.key)
          .map((p) => [p.key.name ?? p.key.value, p.value]),
      );
      const [get, set, sub] = ["getState", "setState", "subscribe"].map((k) =>
        resolve(fields.get(k)),
      );
      if (
        !fn(get) ||
        !fn(set) ||
        !fn(sub) ||
        set.params.length < 2 ||
        !sub.params.length
      )
        return;
      const state = vars.get(returned(get)),
        listener = vars.get(sub.params[0]);
      if (
        !state ||
        !listener ||
        state.scope !== vars.get(fields.get("setState"))?.scope
      )
        return;
      const adds = new Set(),
        deletes = new Set(),
        notify = new Set();
      let writes = false,
        compares = false,
        merges = false;
      simple(sub.body, {
        CallExpression(c) {
          const m = c.callee,
            v = vars.get(m.object);
          if (!v || vars.get(c.arguments[0]) !== listener) return;
          if (m.property?.name === "add") adds.add(v);
          if (m.property?.name === "delete") deletes.add(v);
        },
      });
      simple(set.body, {
        AssignmentExpression(a) {
          if (vars.get(a.left) === state) writes = true;
        },
        CallExpression(c) {
          const m = c.callee;
          if (
            m.object?.name === "Object" &&
            !vars.has(m.object) &&
            c.arguments.some((a) => vars.get(a) === state)
          ) {
            if (m.property?.name === "is") compares = true;
            if (m.property?.name === "assign") merges = true;
          }
          const cb = c.arguments[0];
          if (m.property?.name === "forEach" && fn(cb)) {
            const arg = vars.get(cb.params[0]);
            simple(cb.body, {
              CallExpression(call) {
                if (
                  arg &&
                  vars.get(call.callee) === arg &&
                  vars.get(call.arguments[0]) === state &&
                  call.arguments.length === 2
                )
                  notify.add(vars.get(m.object));
              },
            });
          }
        },
      });
      found =
        writes &&
        compares &&
        merges &&
        [...adds].some(
          (v) =>
            deletes.has(v) &&
            notify.has(v) &&
            init(v)?.callee?.name === "Set" &&
            !vars.has(init(v).callee),
        );
    },
  });
  return found;
}
