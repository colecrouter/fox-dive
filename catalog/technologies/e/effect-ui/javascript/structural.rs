use super::*;

// These literals can land in separate chunks of the same application.
#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Effect UI";
	fn aggregate(f: &Features) -> bool {
		f.strings.contains("effect/ui/html/Html/Host")
			&& (f
				.strings
				.contains("effect/ui/html/BrowserHost/Controllables")
				|| f.strings.contains("effect/ui/html/HtmlServer/Static"))
	}
}

#[test]
fn requires_renderer_evidence() {
	assert!(detects::<Detector>(
		"use('effect/ui/html/Html/Host','effect/ui/html/BrowserHost/Controllables')"
	));
	assert!(detects::<Detector>(
		"use('effect/ui/html/Html/Host','effect/ui/html/HtmlServer/Static')"
	));
	assert!(!detects::<Detector>(
		"use('effect/ui/html/BrowserHost/Controllables','effect/ui/html/HtmlServer/Static')"
	));
	assert!(!detects::<Detector>("use('effect/ui/html/Html/Host')"));
}
