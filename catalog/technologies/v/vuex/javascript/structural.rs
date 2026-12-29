use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "Vuex";

	fn aggregate(f: &Features) -> bool {
		f.properties.contains("_modulesNamespaceMap")
			&& f.properties.contains("_wrappedGetters")
			&& f.properties.contains("_makeLocalGettersCache")
			&& f.properties.contains("_mutations")
			&& f.properties.contains("_actions")
	}
}

#[test]
fn vuex_declaration_and_control() {
	let declaration = r#"function Store() {
		this._modulesNamespaceMap = {};
		this._wrappedGetters = {};
		this._makeLocalGettersCache = {};
		this._mutations = {};
		this._actions = {};
	}"#;
	let control = r#"function inspect(store) {
		return [store._modulesNamespaceMap, store._wrappedGetters, store._mutations, store._actions];
	}"#;
	assert!(detects::<Detector>(declaration));
	assert!(!detects::<Detector>(control));
}
