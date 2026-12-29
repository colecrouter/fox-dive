use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Transloco";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_instance_methods(
			node,
			&[
				"selectTranslateObject",
				"selectTranslate",
				"getActiveLang",
				"setAvailableLangs",
				"setTranslationKey",
			],
		)
	}
}

#[test]
fn requires_local_evidence() {
	assert!(detects::<Detector>(
		r#"class A {selectTranslateObject(){}selectTranslate(){}getActiveLang(){}setAvailableLangs(){}setTranslationKey(){}} class B {}"#
	));
	assert!(!detects::<Detector>(
		r#"class A {selectTranslateObject(){}selectTranslate(){}getActiveLang(){}setAvailableLangs(){}} class B {setTranslationKey(){}}"#
	));
}
