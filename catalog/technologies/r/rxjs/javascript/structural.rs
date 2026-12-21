// Group prototype assignments by constructor symbol. Only a complete set of
// lift, subscribe and delegated subscription methods on one constructor counts.
use super::*;

#[derive(Default)]
pub(super) struct Detector(FxHashMap<SymbolId, u8>);
impl Structural for Detector {
	const NAME: &'static str = "RxJS";
	const LEGACY: u32 = 1;
	fn candidate(n: AstKind) -> bool {
		matches!(n,AstKind::AssignmentExpression(a) if matches!(&a.left, AssignmentTarget::StaticMemberExpression(m) if m.property.name=="_trySubscribe"))
	}
	fn inspect<'a>(&mut self, check: &Check<'_, 'a>, n: AstKind<'a>) -> bool {
		if let AstKind::AssignmentExpression(a) = n {
			matches(check, a, &mut self.0);
		}
		false
	}
	fn complete(&self) -> bool {
		self.0.values().any(|v| *v == 7)
	}
}
fn matches<'a>(
	check: &Check<'_, 'a>,
	a: &'a AssignmentExpression<'a>,
	protos: &mut FxHashMap<SymbolId, u8>,
) -> Option<()> {
	let AssignmentTarget::StaticMemberExpression(m) = &a.left else {
		return None;
	};
	let ctor = check.id(member(&m.object, "prototype")?)?;
	let flag = match m.property.name.as_str() {
		"lift" => {
			let op = param(&a.right)?;
			let f = facts(&a.right);
			let ret = match f.ret? {
				E::SequenceExpression(s) => s.expressions.last()?,
				e => e,
			};
			let obj = check.id(ret)?;
			let E::NewExpression(new) = check.init(obj)? else {
				return None;
			};
			if check.id(&new.callee) != Some(ctor) {
				return None;
			}
			let mut mask = 0;
			for w in f.writes {
				if let AssignmentTarget::StaticMemberExpression(p) = &w.left {
					if check.id(&p.object) != Some(obj) {
						continue;
					}
					if p.property.name == "source" && matches!(w.right, E::ThisExpression(_)) {
						mask |= 1
					}
					if p.property.name == "operator" && check.id(&w.right) == Some(op) {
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
			if facts(&a.right)
				.calls
				.iter()
				.any(|c| matches!(member(&c.callee, "_subscribe"), Some(E::ThisExpression(_)))) =>
		{
			4
		}
		_ => return None,
	};
	*protos.entry(ctor).or_default() |= flag;
	Some(())
}
