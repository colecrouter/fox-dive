// Reuse the parsed program. Resolve bindings only when an API family is present.
use oxc_ast::{ast::*, AstKind};
use oxc_ast_visit::Visit;
use oxc_semantic::{Semantic, SemanticBuilder, SymbolId};
use rustc_hash::FxHashMap;
type E<'a> = Expression<'a>;
type Id = Option<SymbolId>;
fn prop<'a>(o: &'a ObjectExpression<'a>, name: &str) -> Option<&'a E<'a>> {
    o.properties.iter().find_map(|p| match p {
        ObjectPropertyKind::ObjectProperty(p) if p.key.static_name()?.as_str() == Some(name) => {
            Some(&p.value)
        }
        _ => None,
    })
}
fn member<'a>(e: &'a E<'a>, k: &str) -> Option<&'a E<'a>> {
    if let E::StaticMemberExpression(m) = e {
        if m.property.name == k {
            return Some(&m.object);
        }
    }
    None
}
fn arg<'a>(c: &'a CallExpression<'a>) -> Option<&'a E<'a>> {
    c.arguments.first()?.as_expression()
}
fn param(e: &E) -> Id {
    let p = match e {
        E::FunctionExpression(f) => &f.params,
        E::ArrowFunctionExpression(f) => &f.params,
        _ => return None,
    };
    p.items
        .first()?
        .pattern
        .get_binding_identifier()?
        .symbol_id
        .get()
}
fn literal(e: &E, v: &str) -> bool {
    match e {
        E::StringLiteral(s) => s.value == v,
        E::TemplateLiteral(t) => {
            t.expressions.is_empty() && t.quasis[0].value.cooked.as_ref().is_some_and(|s| s == v)
        }
        _ => false,
    }
}
#[derive(Default)]
struct Facts<'a> {
    calls: Vec<&'a CallExpression<'a>>,
    writes: Vec<&'a AssignmentExpression<'a>>,
    ret: Option<&'a E<'a>>,
    wrap: bool,
}
impl<'a> Visit<'a> for Facts<'a> {
    fn enter_node(&mut self, n: AstKind<'a>) {
        match n {
            AstKind::CallExpression(c) => self.calls.push(c),
            AstKind::AssignmentExpression(a) => self.writes.push(a),
            AstKind::ReturnStatement(r) => self.ret = r.argument.as_ref(),
            AstKind::NewExpression(n) => {
                self.wrap |= n
                    .arguments
                    .iter()
                    .any(|a| matches!(a, Argument::ThisExpression(_)))
            }
            _ => {}
        }
    }
}
fn facts<'a>(e: &'a E<'a>) -> Facts<'a> {
    let mut f = Facts::default();
    f.visit_expression(e);
    if let E::ArrowFunctionExpression(a) = e {
        if let Some(e) = a.body.as_expression() {
            f.ret = Some(e)
        }
    }
    f
}
struct Check<'s, 'a>(&'s Semantic<'a>);
impl<'s, 'a> Check<'s, 'a> {
    fn id(&self, e: &E) -> Id {
        self.reference(e.get_identifier_reference()?)
    }
    fn reference(&self, i: &IdentifierReference) -> Id {
        self.0
            .scoping()
            .get_reference(i.reference_id.get()?)
            .symbol_id()
    }
    fn global(&self, e: &E, n: &str) -> bool {
        matches!(e,E::Identifier(i) if i.name==n && self.reference(i).is_none())
    }
    fn init(&self, id: SymbolId) -> Option<&'a E<'a>> {
        if let AstKind::VariableDeclarator(d) = self.0.symbol_declaration(id).kind() {
            d.init.as_ref()
        } else {
            None
        }
    }
    fn resolve(&self, e: &'a E<'a>) -> &'a E<'a> {
        self.id(e).and_then(|v| self.init(v)).unwrap_or(e)
    }
    fn rx(
        &self,
        a: &'a AssignmentExpression<'a>,
        protos: &mut FxHashMap<SymbolId, u8>,
    ) -> Option<()> {
        let AssignmentTarget::StaticMemberExpression(m) = &a.left else {
            return None;
        };
        let ctor = self.id(member(&m.object, "prototype")?)?;
        let flag = match m.property.name.as_str() {
            "lift" => {
                let op = param(&a.right)?;
                let f = facts(&a.right);
                let ret = match f.ret? {
                    E::SequenceExpression(s) => s.expressions.last()?,
                    e => e,
                };
                let obj = self.id(ret)?;
                let E::NewExpression(new) = self.init(obj)? else {
                    return None;
                };
                if self.id(&new.callee) != Some(ctor) {
                    return None;
                }
                let mut mask = 0;
                for w in f.writes {
                    if let AssignmentTarget::StaticMemberExpression(p) = &w.left {
                        if self.id(&p.object) != Some(obj) {
                            continue;
                        }
                        if p.property.name == "source" && matches!(w.right, E::ThisExpression(_)) {
                            mask |= 1
                        }
                        if p.property.name == "operator" && self.id(&w.right) == Some(op) {
                            mask |= 2
                        }
                    }
                }
                if mask != 3 {
                    return None;
                }
                1
            }
            "subscribe"
                if facts(&a.right)
                    .calls
                    .iter()
                    .any(|c| member(&c.callee, "_trySubscribe").is_some()) =>
            {
                2
            }
            "_trySubscribe"
                if facts(&a.right).calls.iter().any(|c| {
                    matches!(member(&c.callee, "_subscribe"), Some(E::ThisExpression(_)))
                }) =>
            {
                4
            }
            _ => return None,
        };
        *protos.entry(ctor).or_default() |= flag;
        Some(())
    }
    fn effect(&self, o: &'a ObjectExpression<'a>) -> bool {
        let (mut iter, mut brand) = (false, false);
        for p in &o.properties {
            let (k, v) = match p {
                ObjectPropertyKind::ObjectProperty(p) => (&p.key, Some(&p.value)),
                ObjectPropertyKind::MethodProperty(p) => (&p.key, None),
                _ => continue,
            };
            let Some(e) = k.as_expression() else { continue };
            if member(e, "iterator").is_some_and(|obj| self.global(obj, "Symbol")) {
                let mut f = Facts::default();
                if let ObjectPropertyKind::MethodProperty(p) = p {
                    f.visit_function_body(p.value.body.as_ref().unwrap())
                } else if let Some(v) = v {
                    f.visit_expression(v)
                }
                iter |= f.wrap;
            }
            let Some(v) = v else { continue };
            let key = self.resolve(e);
            if literal(key, "~effect/Effect")
                || matches!(key,E::CallExpression(c) if member(&c.callee,"for").is_some_and(|obj|self.global(obj,"Symbol"))&&arg(c).is_some_and(|a|literal(a,"effect/Effect")))
            {
                if let E::ObjectExpression(x) = self.resolve(v) {
                    brand |= ["_A", "_E", "_R"].iter().all(|k| prop(x, k).is_some())
                }
            }
        }
        iter && brand
    }
    fn store(&self, o: &'a ObjectExpression<'a>) -> Option<()> {
        let set = prop(o, "setState")?;
        let get = self.resolve(prop(o, "getState")?);
        let sub = self.resolve(prop(o, "subscribe")?);
        let state = self.id(facts(get).ret?)?;
        if self.0.symbol_scope(state) != self.0.symbol_scope(self.id(set)?) {
            return None;
        }
        let set = self.resolve(set);
        if !match set {
            E::FunctionExpression(f) => f.params.items.len() >= 2,
            E::ArrowFunctionExpression(f) => f.params.items.len() >= 2,
            _ => false,
        } {
            return None;
        }
        let listener = param(sub)?;
        let mut sets = FxHashMap::default();
        for c in facts(sub).calls {
            let E::StaticMemberExpression(m) = &c.callee else {
                continue;
            };
            if arg(c).and_then(|v| self.id(v)) != Some(listener) {
                continue;
            }
            if let Some(id) = self.id(&m.object) {
                *sets.entry(id).or_insert(0u8) |= match m.property.name.as_str() {
                    "add" => 1,
                    "delete" => 2,
                    _ => 0,
                }
            }
        }
        let f = facts(set);
        if !f.writes.iter().any(|w|matches!(&w.left,AssignmentTarget::AssignmentTargetIdentifier(i) if self.reference(i)==Some(state))){return None}
        let mut mask = 0;
        for c in f.calls {
            let E::StaticMemberExpression(m) = &c.callee else {
                continue;
            };
            if self.global(&m.object, "Object")
                && c.arguments
                    .iter()
                    .any(|a| a.as_expression().and_then(|e| self.id(e)) == Some(state))
            {
                mask |= match m.property.name.as_str() {
                    "is" => 1,
                    "assign" => 2,
                    _ => 0,
                }
            }
            if m.property.name != "forEach" {
                continue;
            }
            let Some(id) = self.id(&m.object) else {
                continue;
            };
            if sets.get(&id) != Some(&3)
                || !matches!(self.init(id),Some(E::NewExpression(n)) if self.global(&n.callee,"Set"))
            {
                continue;
            }
            let cb = arg(c)?;
            let who = param(cb)?;
            if facts(cb).calls.iter().any(|call| {
                call.arguments.len() == 2
                    && self.id(&call.callee) == Some(who)
                    && arg(call).and_then(|x| self.id(x)) == Some(state)
            }) {
                mask |= 4
            }
        }
        (mask == 7).then_some(())
    }
    fn toolkit(&self, o: &'a ObjectExpression<'a>) -> Option<()> {
        for k in ["name", "actions", "caseReducers"] {
            self.id(prop(o, k)?)?;
        }
        let reducer = facts(prop(o, "reducer")?);
        let getter = facts(prop(o, "getInitialState")?);
        for call in reducer.calls {
            let Some(id) = self.id(&call.callee) else {
                continue;
            };
            if call.arguments.len() != 2 {
                continue;
            }
            for g in &getter.calls {
                let Some(base) = member(&g.callee, "getInitialState") else {
                    continue;
                };
                let shared = match base {
                    E::AssignmentExpression(a) => {
                        matches!(&a.left,AssignmentTarget::AssignmentTargetIdentifier(i) if self.reference(i)==Some(id))
                    }
                    _ => self.id(base) == Some(id),
                };
                if shared {
                    return Some(());
                }
            }
        }
        None
    }
}
pub fn detect<'a>(program: &'a Program<'a>, gates: u32, mut mask: u32) -> u32 {
    mask |= gates & 16;
    let pending = gates & !mask;
    if pending == 0 {
        return mask;
    }
    let rx = pending & 1 != 0;
    let effect = pending & 2 != 0;
    let store = pending & 4 != 0;
    let toolkit = pending & 8 != 0;
    let semantic = SemanticBuilder::new()
        .with_build_nodes(true)
        .build(program)
        .semantic;
    let check = Check(&semantic);
    let mut protos = FxHashMap::default();
    for n in semantic.nodes().iter() {
        match n.kind() {
            AstKind::AssignmentExpression(a) if rx => {
                check.rx(a, &mut protos);
            }
            AstKind::ObjectExpression(o) => {
                if effect && mask & 2 == 0 && check.effect(o) {
                    mask |= 2
                }
                if store && mask & 4 == 0 && check.store(o).is_some() {
                    mask |= 4
                }
                if toolkit && mask & 8 == 0 && check.toolkit(o).is_some() {
                    mask |= 8
                }
            }
            _ => {}
        }
    }
    if protos.values().any(|v| *v == 7) {
        mask |= 1
    }
    mask
}

// Solid 2's createMemo forwarding shim sometimes survives as a rest/spread
// wrapper. It is weak evidence, even alongside the signals runtime.
pub fn memo_hint(a: &ArrowFunctionExpression) -> bool {
    let Some(rest) = a.params.rest.as_ref() else {
        return false;
    };
    let Some(param) = rest.rest.argument.get_binding_identifier() else {
        return false;
    };
    let Some(E::CallExpression(c)) = a.body.as_expression() else {
        return false;
    };
    let [Argument::SpreadElement(spread)] = c.arguments.as_slice() else {
        return false;
    };
    if !matches!(&spread.argument,E::Identifier(i) if i.name==param.name) {
        return false;
    }
    match &c.callee {
        E::LogicalExpression(l) => {
            l.operator.as_str() == "||"
                && matches!(l.left, E::Identifier(_))
                && matches!(l.right, E::Identifier(_))
        }
        E::FunctionExpression(f) if f.params.items.len() == 2 => {
            let Some(body) = &f.body else { return false };
            let [Statement::ReturnStatement(r)] = body.statements.as_slice() else {
                return false;
            };
            let Some(E::CallExpression(outer)) = &r.argument else {
                return false;
            };
            let [Argument::CallExpression(inner)] = outer.arguments.as_slice() else {
                return false;
            };
            matches!(outer.callee,E::Identifier(_))&&matches!(inner.callee,E::Identifier(_))&&inner.arguments.len()==2&&inner.arguments.iter().zip(&f.params.items).all(|(arg,p)|matches!(arg,Argument::Identifier(i) if p.pattern.get_binding_identifier().is_some_and(|b|b.name==i.name)))
        }
        _ => false,
    }
}
