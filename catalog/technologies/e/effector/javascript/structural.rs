use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "Effector";

	fn aggregate(f: &Features) -> bool {
		f.properties.contains("graphite")
			&& f.properties.contains("needFxCounter")
			&& f.properties.contains("warnSerializeNode")
			&& f.properties.contains("sidIdMap")
			&& f.properties.contains("storeChange")
	}
}

#[test]
fn effector_declaration_and_control() {
	let declaration = r#"function route(unit, scope) {
		if (unit.graphite.meta.needFxCounter) scope.storeChange(scope.sidIdMap);
		else scope.warnSerializeNode(unit);
	}"#;
	let control = r#"function inspect(unit) {
		return [unit.graphite, unit.compositeName, unit.defaultState, unit.storeChange];
	}"#;
	assert!(detects::<Detector>(declaration));
	assert!(!detects::<Detector>(control));
}
