use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Lit Localize";
	fn aggregate(f: &Features) -> bool {
		f.strings.contains("lit-localize-status")
			&& f.properties.contains("loadingLocale")
			&& f.properties.contains("readyLocale")
			&& f.properties.contains("errorLocale")
			&& f.properties.contains("dispatchEvent")
	}
}

#[test]
fn requires_runtime_context() {
	let signal = r#"report("lit-localize-status");"#;
	let api = "api.loadingLocale; api.readyLocale; api.errorLocale; api.dispatchEvent;";
	assert!(!detects::<Detector>(signal));
	assert!(!detects::<Detector>(api));
	assert!(detects::<Detector>(&format!("{signal}{api}")));
}
