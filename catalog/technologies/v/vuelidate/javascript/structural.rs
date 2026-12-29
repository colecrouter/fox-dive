use super::*;
#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Vuelidate";
	fn aggregate(f: &Features) -> bool {
		f.properties.contains("$rewardEarly")
			&& f.properties.contains("$silentErrors")
			&& f.properties.contains("$externalResults")
			&& f.properties.contains("$watchTargets")
			&& f.properties.contains("$autoDirty")
	}
}
#[test]
fn requires_complete_signature() {
	assert!(detects::<Detector>("api.$rewardEarly; api.$silentErrors; api.$externalResults; api.$watchTargets; api.$autoDirty;"));
	assert!(!detects::<Detector>(
		"api.$rewardEarly; api.$silentErrors; api.$externalResults; api.$watchTargets;"
	));
}
