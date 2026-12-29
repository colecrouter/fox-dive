use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "NGXS";

	fn aggregate(f: &Features) -> bool {
		f.strings.contains("NGXS_META")
			&& f.strings.contains("NGXS_SELECTOR_META")
			&& f.properties.contains("_internalStateOperations")
			&& f.properties.contains("_actionTypeToHandlersMap")
	}
}

#[test]
fn ngxs_store_declaration_and_control() {
	let declaration = r#"function registry(ctx) {
		ctx._actionTypeToHandlersMap.set("NGXS_META", ctx._internalStateOperations["NGXS_SELECTOR_META"]);
	}"#;
	let control = r#"const inspect = type => [type["NGXS_META"], type["NGXS_SELECTOR_META"]];"#;
	assert!(detects::<Detector>(declaration));
	assert!(!detects::<Detector>(control));
}
