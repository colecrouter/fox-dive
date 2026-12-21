// The reducer call and initial state getter must resolve to the same reducer.
use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Toolkit";
	const LEGACY: u32 = 8;
	fn candidate(n: AstKind) -> bool {
		has_keys(n, ["caseReducers", "actions", "reducer"])
	}
	fn inspect<'a>(&mut self, check: &Check<'_, 'a>, n: AstKind<'a>) -> bool {
		matches!(n,AstKind::ObjectExpression(o) if matches(check,o).is_some())
	}
}
fn matches<'a>(check: &Check<'_, 'a>, o: &'a ObjectExpression<'a>) -> Option<()> {
	for k in ["name", "actions", "caseReducers"] {
		check.id(prop(o, k)?)?;
	}
	let reducer = facts(prop(o, "reducer")?);
	let getter = facts(prop(o, "getInitialState")?);
	for call in reducer.calls {
		let Some(id) = check.id(&call.callee) else {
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
					matches!(&a.left,AssignmentTarget::AssignmentTargetIdentifier(i) if check.reference(i)==Some(id))
				}
				_ => check.id(base) == Some(id),
			};
			if shared {
				return Some(());
			}
		}
	}
	None
}
