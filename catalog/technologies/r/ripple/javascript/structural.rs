use super::*;

// These literals can land in separate chunks of the same application.
#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Ripple";
	fn aggregate(f: &Features) -> bool {
		f.strings.contains("ripple.element") && f.strings.contains("style[data-ripple-ssr]")
	}
}

#[test]
fn requires_renderer_evidence() {
	assert!(detects::<Detector>(
		"use('ripple.element','style[data-ripple-ssr]')"
	));

	assert!(!detects::<Detector>("use('style[data-ripple-ssr]')"));
	assert!(!detects::<Detector>("use('ripple.element')"));
}
