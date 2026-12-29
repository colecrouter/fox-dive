use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "Rematch";

	fn aggregate(f: &Features) -> bool {
		f.strings.contains("Rematch Store ")
			&& f.properties.contains("forEachPlugin")
			&& f.properties.contains("onRootReducer")
			&& f.properties.contains("onStoreCreated")
			&& f.properties.contains("baseReducer")
			&& f.properties.contains("devtoolComposer")
	}
}

#[test]
fn rematch_declaration_and_control() {
	let declaration = r#"function setup(api, model) {
		api.devtoolComposer("Rematch Store " + model.name);
		api.forEachPlugin(p => p.onStoreCreated(p.onRootReducer(model.baseReducer)));
	}"#;
	let control = r#"const plugin = { onStoreCreated() {}, onRootReducer() {} };
	const name = "Rematch Store " + id;"#;
	assert!(detects::<Detector>(declaration));
	assert!(!detects::<Detector>(control));
}
