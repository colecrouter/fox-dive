use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Angular Localize";
	fn aggregate(f: &Features) -> bool {
		f.strings.contains("MissingTranslationError")
			&& f.properties.contains("TRANSLATIONS")
			&& f.properties.contains("parsedMessage")
			&& f.properties.contains("legacyIds")
			&& f.properties.contains("placeholderNames")
			&& f.properties.contains("substitutions")
			&& f.properties.contains("messageParts")
	}
}

#[test]
fn requires_runtime_context() {
	let signal = r#"report("MissingTranslationError");"#;
	let api="api.TRANSLATIONS; api.parsedMessage; api.legacyIds; api.placeholderNames; api.substitutions; api.messageParts;";
	assert!(!detects::<Detector>(signal));
	assert!(!detects::<Detector>(api));
	assert!(detects::<Detector>(&format!("{signal}{api}")));
}
