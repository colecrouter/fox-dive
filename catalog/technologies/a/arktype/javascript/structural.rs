use super::*;
#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "ArkType";
	fn aggregate(f: &Features) -> bool {
		f.properties.contains("assertRangeUnset")
			&& f.properties.contains("reduceLeftBound")
			&& f.properties.contains("parseUntilFinalizer")
			&& f.properties.contains("constrainRoot")
	}
}
#[test]
fn requires_complete_signature() {
	assert!(detects::<Detector>(
		"api.assertRangeUnset; api.reduceLeftBound; api.parseUntilFinalizer; api.constrainRoot;"
	));
	assert!(!detects::<Detector>(
		"api.assertRangeUnset; api.reduceLeftBound; api.parseUntilFinalizer;"
	));
}
