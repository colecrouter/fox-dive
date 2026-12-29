use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Lingui Core";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_instance_methods(
			node,
			&[
				"setMessagesCompiler",
				"loadAndActivate",
				"activate",
				"setFormatters",
				"_",
			],
		)
	}
}

#[test]
fn requires_local_evidence() {
	assert!(detects::<Detector>(
		r#"class A {setMessagesCompiler(){}loadAndActivate(){}activate(){}setFormatters(){}_(){}} class B {}"#
	));
	assert!(!detects::<Detector>(
		r#"class A {setMessagesCompiler(){}loadAndActivate(){}activate(){}setFormatters(){}} class B {_(){}}"#
	));
}
