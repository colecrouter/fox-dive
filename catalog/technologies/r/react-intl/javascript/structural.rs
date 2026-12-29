use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "React Intl";
	fn aggregate(f: &Features) -> bool {
		f.strings.contains("[React Intl] Could not find required `intl` object. <IntlProvider> needs to exist in the component ancestry.") && f.properties.contains("wrapRichTextChunksInFragment") && f.properties.contains("textComponent") && f.properties.contains("useContext") && f.properties.contains("defaultRichTextElements")
	}
}

#[test]
fn requires_runtime_context() {
	let signal = r#"report("[React Intl] Could not find required `intl` object. <IntlProvider> needs to exist in the component ancestry.");"#;
	let api="api.wrapRichTextChunksInFragment; api.textComponent; api.useContext; api.defaultRichTextElements;";
	assert!(!detects::<Detector>(signal));
	assert!(!detects::<Detector>(api));
	assert!(detects::<Detector>(&format!("{signal}{api}")));
}
