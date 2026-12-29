use super::*;
#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "jQuery Validation";
	fn aggregate(f: &Features) -> bool {
		f.properties.contains("autoCreateRanges")
			&& f.properties.contains("attributeRules")
			&& f.properties.contains("classRuleSettings")
			&& f.properties.contains("addClassRules")
			&& f.properties.contains("defaultShowErrors")
	}
}
#[test]
fn requires_complete_signature() {
	assert!(detects::<Detector>("api.autoCreateRanges; api.attributeRules; api.classRuleSettings; api.addClassRules; api.defaultShowErrors;"));
	assert!(!detects::<Detector>(
		"api.autoCreateRanges; api.attributeRules; api.classRuleSettings; api.addClassRules;"
	));
}
