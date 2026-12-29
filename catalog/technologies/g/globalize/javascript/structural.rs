use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Globalize";
	fn aggregate(f: &Features) -> bool {
		f.strings.contains("E_DEFAULT_LOCALE_NOT_DEFINED")
			&& f.properties.contains("_validateDefaultLocale")
			&& f.properties.contains("_validateCldr")
			&& f.properties.contains("_runtimeBind")
			&& f.properties.contains("_formatMessageToParts")
	}
}

#[test]
fn requires_runtime_context() {
	let signal = r#"report("E_DEFAULT_LOCALE_NOT_DEFINED");"#;
	let api="api._validateDefaultLocale; api._validateCldr; api._runtimeBind; api._formatMessageToParts;";
	assert!(!detects::<Detector>(signal));
	assert!(!detects::<Detector>(api));
	assert!(detects::<Detector>(&format!("{signal}{api}")));
}
