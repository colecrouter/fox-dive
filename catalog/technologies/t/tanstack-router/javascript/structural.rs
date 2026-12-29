use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "TanStack Router";
	fn aggregate(f: &Features) -> bool {
		f.properties.contains("__TSR_ROUTER__")
			&& f.properties.contains("buildRouteTree")
			&& f.properties.contains("buildAndCommitLocation")
			&& f.properties.contains("getMatchedRoutes")
	}
}
