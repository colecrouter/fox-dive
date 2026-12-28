use super::*;

// These literals can land in separate chunks of the same application.
#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Lightning Web Components";
	fn aggregate(f: &Features) -> bool {
		f.strings.contains("$$lwc-synthetic-mode")
			&& f.strings.contains("lwc-rerender")
			&& f.strings.contains("lwc-ssr-hydrate")
	}
}

#[test]
fn requires_renderer_evidence() {
	assert!(detects::<Detector>(
		"use('$$lwc-synthetic-mode','lwc-rerender','lwc-ssr-hydrate')"
	));

	assert!(!detects::<Detector>(
		"use('lwc-rerender','lwc-ssr-hydrate')"
	));
	assert!(!detects::<Detector>("use('$$lwc-synthetic-mode')"));
}
