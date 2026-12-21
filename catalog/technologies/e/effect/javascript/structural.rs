// The brand and iterator must occur on the same object. A local Symbol
// binding can manufacture similar keys and is excluded by Check::global.
use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Effect";
	const LEGACY: u32 = 2;
	fn candidate(n: AstKind) -> bool {
		let key = match n {
			AstKind::StringLiteral(l) => l.value.as_str(),
			AstKind::TemplateLiteral(l) if l.expressions.is_empty() => {
				l.quasis[0].value.cooked.as_ref().and_then(|s| s.as_str())
			}
			_ => None,
		};
		matches!(key, Some("~effect/Effect" | "effect/Effect"))
	}
	fn inspect<'a>(&mut self, check: &Check<'_, 'a>, n: AstKind<'a>) -> bool {
		matches!(n,AstKind::ObjectExpression(o) if matches(check,o))
	}
}
fn matches<'a>(check: &Check<'_, 'a>, o: &'a ObjectExpression<'a>) -> bool {
	let (mut iter, mut brand) = (false, false);
	for p in &o.properties {
		let (k, v) = match p {
			ObjectPropertyKind::ObjectProperty(p) => (&p.key, Some(&p.value)),
			ObjectPropertyKind::MethodProperty(p) => (&p.key, None),
			_ => continue,
		};
		let Some(e) = k.as_expression() else { continue };
		if member(e, "iterator").is_some_and(|obj| check.global(obj, "Symbol")) {
			let mut f = Facts::default();
			if let ObjectPropertyKind::MethodProperty(p) = p {
				f.visit_function_body(p.value.body.as_ref().unwrap())
			} else if let Some(v) = v {
				f.visit_expression(v)
			}
			iter |= f.wrap;
		}
		let Some(v) = v else { continue };
		let key = check.resolve(e);
		if literal(key, "~effect/Effect")
			|| matches!(key,E::CallExpression(c) if member(&c.callee,"for").is_some_and(|obj|check.global(obj,"Symbol"))&&arg(c).is_some_and(|a|literal(a,"effect/Effect")))
		{
			if let E::ObjectExpression(x) = check.resolve(v) {
				brand |= ["_A", "_E", "_R"].iter().all(|k| prop(x, k).is_some())
			}
		}
	}
	iter && brand
}
