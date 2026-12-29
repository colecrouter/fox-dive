use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Paraglide JS";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		let AstKind::ThrowStatement(s) = node else {
			return false;
		};
		matches!(&s.argument,E::NewExpression(e) if matches!(&e.callee,E::Identifier(i) if i.name=="Error") && matches!(e.arguments.first(),Some(Argument::StringLiteral(s)) if s.value=="No locale found. Read the docs https://paraglidejs.com/errors#no-locale-found"))
	}
}

#[test]
fn requires_local_evidence() {
	assert!(detects::<Detector>(
		r#"function locale(){ throw new Error("No locale found. Read the docs https://paraglidejs.com/errors#no-locale-found") }"#
	));
	assert!(!detects::<Detector>(
		r#"console.log("No locale found. Read the docs https://paraglidejs.com/errors#no-locale-found"); throw new Error("No locale found.");"#
	));
}
