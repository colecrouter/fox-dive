// Connect the getter, setter and listener callback to the same state binding.
// Comparing variable names would conflate shadowed bindings after minification.
use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Zustand";
	const LEGACY: u32 = 4;
	fn candidate(n: AstKind) -> bool {
		has_keys(n, ["getState", "setState", "subscribe"])
	}
	fn inspect<'a>(&mut self, check: &Check<'_, 'a>, n: AstKind<'a>) -> bool {
		matches!(n,AstKind::ObjectExpression(o) if matches(check,o).is_some())
	}
}
fn matches<'a>(check: &Check<'_, 'a>, o: &'a ObjectExpression<'a>) -> Option<()> {
	let set = prop(o, "setState")?;
	let get = check.resolve(prop(o, "getState")?);
	let sub = check.resolve(prop(o, "subscribe")?);
	let state = check.id(facts(get).ret?)?;
	if check.0.symbol_scope(state) != check.0.symbol_scope(check.id(set)?) {
		return None;
	}
	let set = check.resolve(set);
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
		if arg(c).and_then(|v| check.id(v)) != Some(listener) {
			continue;
		}
		if let Some(id) = check.id(&m.object) {
			*sets.entry(id).or_insert(0u8) |= match m.property.name.as_str() {
				"add" => 1,
				"delete" => 2,
				_ => 0,
			}
		}
	}
	let f = facts(set);
	if !f.writes.iter().any(|w| {
        matches!(&w.left, AssignmentTarget::AssignmentTargetIdentifier(i) if check.reference(i) == Some(state))
    }) {
        return None;
    }
	let mut mask = 0;
	for c in f.calls {
		let E::StaticMemberExpression(m) = &c.callee else {
			continue;
		};
		if check.global(&m.object, "Object")
			&& c.arguments
				.iter()
				.any(|a| a.as_expression().and_then(|e| check.id(e)) == Some(state))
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
		let Some(id) = check.id(&m.object) else {
			continue;
		};
		if sets.get(&id) != Some(&3)
			|| !matches!(check.init(id),Some(E::NewExpression(n)) if check.global(&n.callee,"Set"))
		{
			continue;
		}
		let cb = arg(c)?;
		let who = param(cb)?;
		if facts(cb).calls.iter().any(|call| {
			call.arguments.len() == 2
				&& check.id(&call.callee) == Some(who)
				&& arg(call).and_then(|x| check.id(x)) == Some(state)
		}) {
			mask |= 4
		}
	}
	(mask == 7).then_some(())
}
