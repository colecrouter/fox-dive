use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "i18next";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_instance_methods(
			node,
			&[
				"getFixedT",
				"cloneInstance",
				"hasLoadedNamespace",
				"changeLanguage",
				"loadNamespaces",
			],
		)
	}
}

#[test]
fn requires_local_evidence() {
	assert!(detects::<Detector>(
		r#"class A {getFixedT(){}cloneInstance(){}hasLoadedNamespace(){}changeLanguage(){}loadNamespaces(){}} class B {}"#
	));
	assert!(!detects::<Detector>(
		r#"class A {getFixedT(){}cloneInstance(){}hasLoadedNamespace(){}changeLanguage(){}} class B {loadNamespaces(){}}"#
	));
}
