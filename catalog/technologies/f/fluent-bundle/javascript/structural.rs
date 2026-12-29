use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Fluent Bundle";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_instance_methods(
			node,
			&["hasMessage", "getMessage", "addResource", "formatPattern"],
		)
	}
}

#[test]
fn requires_local_evidence() {
	assert!(detects::<Detector>(
		r#"class A {hasMessage(){}getMessage(){}addResource(){}formatPattern(){}} class B {}"#
	));
	assert!(!detects::<Detector>(
		r#"class A {hasMessage(){}getMessage(){}addResource(){}} class B {formatPattern(){}}"#
	));
}
