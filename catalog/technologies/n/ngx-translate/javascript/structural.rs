use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "ngx-translate";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_instance_methods(
			node,
			&[
				"getStreamOnTranslationChange",
				"getParsedResult",
				"getBrowserCultureLang",
				"resetLang",
				"setTranslation",
			],
		)
	}
}

#[test]
fn requires_local_evidence() {
	assert!(detects::<Detector>(
		r#"class A {getStreamOnTranslationChange(){}getParsedResult(){}getBrowserCultureLang(){}resetLang(){}setTranslation(){}} class B {}"#
	));
	assert!(!detects::<Detector>(
		r#"class A {getStreamOnTranslationChange(){}getParsedResult(){}getBrowserCultureLang(){}resetLang(){}} class B {setTranslation(){}}"#
	));
}
