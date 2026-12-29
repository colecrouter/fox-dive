use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "MobX-State-Tree";

	fn aggregate(f: &Features) -> bool {
		f.strings.contains("mobx-state-tree node")
			&& f.strings.contains("mobx-state-tree model type")
			&& f.properties.contains("createObservableInstanceIfNeeded")
			&& f.properties.contains("applySnapshotPostProcessor")
	}
}

#[test]
fn mobx_state_tree_declaration_and_control() {
	let declaration = r#"function model(tree) {
		tree.createObservableInstanceIfNeeded();
		return tree.applySnapshotPostProcessor(["mobx-state-tree node", "mobx-state-tree model type"]);
	}"#;
	let control = r#"const tags = ["mobx-state-tree node", "mobx-state-tree model type"];
	const state = observable({ items: [] });"#;
	assert!(detects::<Detector>(declaration));
	assert!(!detects::<Detector>(control));
}
