use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "Recoil";

	fn aggregate(f: &Features) -> bool {
		f.strings.contains("recoil_hamt_2020")
			&& f.strings.contains("recoil_sync_external_store")
			&& f.properties.contains("nodeTransactionSubscriptions")
			&& f.properties
				.contains("depValuesDiscoveredSoFarDuringAsyncWork")
	}
}

#[test]
fn recoil_declaration_and_control() {
	let declaration = r#"function track(store, task) {
		if (enabled("recoil_hamt_2020") && enabled("recoil_sync_external_store"))
			store.nodeTransactionSubscriptions.add(task.depValuesDiscoveredSoFarDuringAsyncWork);
	}"#;
	let control = r#"const gates = ["recoil_hamt_2020", "recoil_sync_external_store"];
	const value = atom({key: "count", default: 0});"#;
	assert!(detects::<Detector>(declaration));
	assert!(!detects::<Detector>(control));
}
