use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Polyglot.js";
	fn aggregate(f: &Features) -> bool {
		f.strings
			.contains("Polyglot.transformPhrase expects argument #1 to be string")
			&& f.properties.contains("tokenRegex")
			&& f.properties.contains("onMissingKey")
			&& f.properties.contains("currentLocale")
			&& f.properties.contains("pluralRules")
	}
}

#[test]
fn requires_runtime_context() {
	let signal = r#"report("Polyglot.transformPhrase expects argument #1 to be string");"#;
	let api = "api.tokenRegex; api.onMissingKey; api.currentLocale; api.pluralRules;";
	assert!(!detects::<Detector>(signal));
	assert!(!detects::<Detector>(api));
	assert!(detects::<Detector>(&format!("{signal}{api}")));
}
