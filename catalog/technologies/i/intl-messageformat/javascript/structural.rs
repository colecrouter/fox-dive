use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "IntlMessageFormat";
	fn aggregate(f: &Features) -> bool {
		f.strings
			.contains("IntlMessageFormat.__parse must be set to process `message` of type `string`")
			&& f.properties.contains("getAst")
			&& f.properties.contains("formatterCache")
			&& f.properties.contains("resolvedLocale")
			&& f.properties.contains("formatToParts")
	}
}

#[test]
fn requires_runtime_context() {
	let signal =
		r#"report("IntlMessageFormat.__parse must be set to process `message` of type `string`");"#;
	let api = "api.getAst; api.formatterCache; api.resolvedLocale; api.formatToParts;";
	assert!(!detects::<Detector>(signal));
	assert!(!detects::<Detector>(api));
	assert!(detects::<Detector>(&format!("{signal}{api}")));
}
