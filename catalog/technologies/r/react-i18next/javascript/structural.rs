use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "react-i18next";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_keys(
			node,
			[
				"bindI18nStore",
				"transKeepBasicHtmlNodesFor",
				"transSupportBasicHtmlNodes",
			],
		) && matches!(node, AstKind::ObjectExpression(o) if prop(o, "transEmptyNodeValue").is_some_and(|v| literal(v, ""))
 && prop(o, "bindI18n").is_some_and(|v| literal(v, "languageChanged"))
 && matches!(prop(o,"transKeepBasicHtmlNodesFor"),Some(E::ArrayExpression(_)))
 && prop(o, "useSuspense").is_some())
	}
}

#[test]
fn requires_react_defaults() {
	let defaults = r#"const react={bindI18n:'languageChanged',bindI18nStore:'',transKeepBasicHtmlNodesFor:['br','strong'],transSupportBasicHtmlNodes:true,transEmptyNodeValue:'',useSuspense:true};"#;
	assert!(detects::<Detector>(defaults));
	assert!(!detects::<Detector>(
		&defaults.replace("languageChanged", "custom")
	));
	assert!(!detects::<Detector>(
		"const core={bindI18n:'languageChanged',bindI18nStore:'',useSuspense:true}"
	));
}
