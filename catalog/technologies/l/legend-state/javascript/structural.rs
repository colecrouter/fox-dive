use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "Legend-State";

	fn aggregate(f: &Features) -> bool {
		f.strings
			.contains("[legend-state] Modified locked observable")
			&& f.properties.contains("linkedFromNodes")
			&& f.properties.contains("listenersImmediate")
			&& f.properties.contains("isActivatedPrimitive")
	}
}

#[test]
fn legend_state_declaration_and_control() {
	let declaration = r#"function change(node) {
		if (node.isActivatedPrimitive) throw Error("[legend-state] Modified locked observable");
		node.listenersImmediate.add(node.linkedFromNodes);
	}"#;
	let control = r#"const ignored = ["[legend-state] Modified locked observable"];
	const linked = node => node.linkedFromNodes;"#;
	assert!(detects::<Detector>(declaration));
	assert!(!detects::<Detector>(control));
}
