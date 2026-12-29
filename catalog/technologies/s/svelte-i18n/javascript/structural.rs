use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "svelte-i18n";
	fn aggregate(f: &Features) -> bool {
		f.strings.contains(
			"[svelte-i18n] Cannot format a message without first setting the initial locale.",
		) && f.properties.contains("handleMissingMessage")
			&& f.properties.contains("fallbackLocale")
			&& f.properties.contains("initialLocale")
			&& f.properties.contains("defaultValue")
	}
}

#[test]
fn requires_runtime_context() {
	let signal = r#"report("[svelte-i18n] Cannot format a message without first setting the initial locale.");"#;
	let api = "api.handleMissingMessage; api.fallbackLocale; api.initialLocale; api.defaultValue;";
	assert!(!detects::<Detector>(signal));
	assert!(!detects::<Detector>(api));
	assert!(detects::<Detector>(&format!("{signal}{api}")));
}
