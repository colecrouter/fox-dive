use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Tolgee Web";
	fn aggregate(f: &Features) -> bool {
		f.strings
			.contains("Tolgee: Failed to load in-context tools")
			&& f.properties.contains("__TOLGEE_IN_CONTEXT_URL__")
			&& f.properties.contains("postMessage")
			&& f.properties.contains("recievingMessage")
			&& f.properties.contains("addPlugin")
	}
}

#[test]
fn requires_runtime_context() {
	let signal = r#"report("Tolgee: Failed to load in-context tools");"#;
	let api =
		"api.__TOLGEE_IN_CONTEXT_URL__; api.postMessage; api.recievingMessage; api.addPlugin;";
	assert!(!detects::<Detector>(signal));
	assert!(!detects::<Detector>(api));
	assert!(detects::<Detector>(&format!("{signal}{api}")));
}
