use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "Akita";

	fn aggregate(f: &Features) -> bool {
		f.strings.contains("akitaConfig")
			&& f.properties.contains("_akitaCreateEntityFn")
			&& f.properties.contains("akitaPreUpdateEntity")
			&& f.properties.contains("akitaPreCheckEntity")
			&& f.properties.contains("clearCacheSubscription")
	}
}

#[test]
fn akita_declaration_and_control() {
	let declaration = r#"function setup(store) {
		store.clearCacheSubscription();
		store._akitaCreateEntityFn = store.akitaPreCheckEntity(store.akitaPreUpdateEntity, "akitaConfig");
	}"#;
	let control = r#"class CustomStore {
		akitaPreCheckEntity(x) { return x }
		akitaPreUpdateEntity(x) { return x }
	}"#;
	assert!(detects::<Detector>(declaration));
	assert!(!detects::<Detector>(control));
}
