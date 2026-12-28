use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Stencil";
	fn aggregate(features: &Features) -> bool {
		// Compact component output mangles internal keys while preserving
		// the host lookup used across component boundaries.
		if !features.properties.contains("$hostElement$") {
			return false;
		}
		features.properties.contains("__stencil__getHostRef")
			|| [
				"$cmpMeta$",
				"$instanceValues$",
				"$onReadyPromise$",
				"$slotRefNode$",
			]
			.iter()
			.all(|key| features.properties.contains(*key))
	}
}

#[test]
fn distinguishes_host_metadata_from_readiness_alone() {
	let host = "h.$hostElement$;h.$onReadyPromise$;h.$instanceValues$;";
	assert!(!detects::<Detector>(host));
	assert!(detects::<Detector>(
		"a.$hostElement$;b.__stencil__getHostRef();"
	));
	assert!(!detects::<Detector>("b.__stencil__getHostRef();"));
	assert!(detects::<Detector>(&format!(
		"{host}h.$cmpMeta$;v.$slotRefNode$;"
	)));
}
