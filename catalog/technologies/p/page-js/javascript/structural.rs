use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Page.js";
	fn aggregate(f: &Features) -> bool {
		f.properties.contains("_decodeURLEncodedURIComponent")
			&& f.properties.contains("_hashbang")
			&& f.properties.contains("canonicalPath")
			&& f.properties.contains("sameOrigin")
			&& f.properties.contains("clickHandler")
	}
}
