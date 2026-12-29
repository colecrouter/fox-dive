use super::*;
#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "VeeValidate";
	fn aggregate(f: &Features) -> bool {
		f.properties.contains("createPathState")
			&& f.properties.contains("getPathState")
			&& f.properties.contains("destroyPath")
			&& f.properties.contains("keepValuesOnUnmount")
			&& f.properties.contains("fieldArrays")
	}
}
#[test]
fn requires_complete_signature() {
	assert!(detects::<Detector>("api.createPathState; api.getPathState; api.destroyPath; api.keepValuesOnUnmount; api.fieldArrays;"));
	assert!(!detects::<Detector>(
		"api.createPathState; api.getPathState; api.destroyPath; api.keepValuesOnUnmount;"
	));
}
