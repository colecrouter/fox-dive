use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Router5";
	fn aggregate(f: &Features) -> bool {
		f.strings.contains("@@router5/UNKNOWN_ROUTE")
			&& f.properties.contains("transitionToState")
			&& f.properties.contains("makeNotFoundState")
	}
}
