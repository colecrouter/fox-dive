use super::*;
#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Superstruct";
	fn aggregate(f: &Features) -> bool {
		f.strings.contains("not_refined")
			&& f.strings.contains("not_valid")
			&& f.properties.contains("refiner")
			&& f.properties.contains("refinement")
			&& f.properties.contains("failures")
			&& f.properties.contains("coercer")
	}
}
#[test]
fn requires_complete_signature() {
	assert!(detects::<Detector>("use('not_refined'); use('not_valid'); api.refiner; api.refinement; api.failures; api.coercer;"));
	assert!(!detects::<Detector>(
		"use('not_refined'); use('not_valid'); api.refiner; api.refinement; api.failures;"
	));
}
