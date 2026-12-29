use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Wouter";
	fn aggregate(f: &Features) -> bool {
		f.strings.contains("wouter_v3")
			&& f.strings.contains("popstate")
			&& f.strings.contains("pushState")
			&& f.strings.contains("replaceState")
			&& f.strings.contains("hashchange")
	}
}
