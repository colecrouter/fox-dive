use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "Relay Runtime";
	fn aggregate(f: &Features) -> bool {
		f.strings.contains("@@RelayModernEnvironment")
			&& [
				"executeWithSource",
				"getOperationTracker",
				"replaceUpdate",
				"commitPayload",
			]
			.iter()
			.all(|key| f.properties.contains(*key))
	}
}

#[test]
fn requires_complete_signature() {
	assert!(detects::<Detector>(
		r#"mark('@@RelayModernEnvironment');a.executeWithSource;a.getOperationTracker;a.replaceUpdate;a.commitPayload;"#
	));
	assert!(!detects::<Detector>(
		r#"mark('@@RelayModernEnvironment');a.getOperationTracker;a.replaceUpdate;a.commitPayload;"#
	));
}
