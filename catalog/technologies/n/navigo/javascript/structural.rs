use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Navigo";
	fn aggregate(f: &Features) -> bool {
		f.properties.contains("updatePageLinks")
			&& f.properties.contains("lastResolved")
			&& f.properties.contains("navigateByName")
			&& f.properties.contains("matchLocation")
	}
}
