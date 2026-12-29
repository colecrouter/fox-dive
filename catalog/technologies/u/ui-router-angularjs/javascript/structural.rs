use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "UI-Router for AngularJS";
	fn aggregate(f: &Features) -> bool {
		f.strings.contains("ui.router.init")
			&& f.strings.contains("ui.router.state")
			&& f.strings.contains("ui.router.angular1")
			&& f.strings.contains("ui.router.util")
			&& f.strings.contains("ui.router.router")
	}
}
