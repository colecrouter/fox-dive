use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Svelte SPA Router";
	fn aggregate(f: &Features) -> bool {
		f.properties.contains("_sveltesparouter")
			&& f.properties.contains("__svelte_spa_router_scrollX")
			&& f.properties.contains("__svelte_spa_router_scrollY")
			&& f.properties.contains("scrollRestoration")
	}
}
