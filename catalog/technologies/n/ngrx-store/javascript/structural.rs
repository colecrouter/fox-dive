use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "NgRx Store";

	fn aggregate(f: &Features) -> bool {
		f.strings.contains("@ngrx/store/init")
			&& f.strings.contains("@ngrx/store/update-reducers")
			&& f.strings.contains("@ngrx/store Internal Runtime Checks")
			&& f.properties.contains("strictActionTypeUniqueness")
			&& f.properties.contains("stateSubscription")
	}
}

#[test]
fn ngrx_store_declaration_and_control() {
	let declaration = r#"function root(config, state) {
		this.stateSubscription = state.subscribe();
		this.token = token("@ngrx/store Internal Runtime Checks");
		this.strict = config.strictActionTypeUniqueness;
		this.actions = ["@ngrx/store/init", "@ngrx/store/update-reducers"];
	}"#;
	let control = r#"const ignored = ["@ngrx/store/init", "@ngrx/store/update-reducers"];
	config.strictActionTypeUniqueness = true; this.stateSubscription = state.subscribe();"#;
	assert!(detects::<Detector>(declaration));
	assert!(!detects::<Detector>(control));
}
