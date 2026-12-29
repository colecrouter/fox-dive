use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "Redux Persist";

	fn aggregate(f: &Features) -> bool {
		f.strings.contains("persist/PERSIST")
			&& f.strings.contains("persist/REHYDRATE")
			&& f.strings.contains("persist/REGISTER")
			&& f.properties.contains("getStoredState")
			&& f.properties.contains("stateReconciler")
			&& f.properties.contains("writeFailHandler")
			&& f.properties.contains("_persist")
	}
}

#[test]
fn redux_persist_declaration_and_control() {
	let declaration = r#"function reducer(options, state, action) {
		if (action.type === "persist/PERSIST") options.getStoredState().catch(options.writeFailHandler);
		if (action.type === "persist/REHYDRATE") return options.stateReconciler(state._persist);
		if (action.type === "persist/REGISTER") return state;
	}"#;
	let control = r#"const ignoredActions = ["persist/PERSIST", "persist/REHYDRATE", "persist/REGISTER",
		"persist/PAUSE", "persist/FLUSH", "persist/PURGE"];
	const ready = state => state._persist.rehydrated;"#;
	assert!(detects::<Detector>(declaration));
	assert!(!detects::<Detector>(control));
}
