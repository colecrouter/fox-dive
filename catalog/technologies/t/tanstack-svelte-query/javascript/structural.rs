use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "@tanstack/svelte-query";
	fn aggregate(f: &Features) -> bool {
		f.strings.contains("isRestoring")
			&& f.strings
				.iter()
				.any(|s| s.contains("No QueryClient was found in Svelte context"))
			&& ["defaultQueryOptions", "trackResult", "getOptimisticResult"]
				.iter()
				.all(|key| f.properties.contains(*key))
	}
}

#[test]
fn requires_svelte_context() {
	let core =
		"Symbol('isRestoring'); c.defaultQueryOptions();o.trackResult();o.getOptimisticResult();";
	assert!(!detects::<Detector>(core));
	assert!(detects::<Detector>(&format!(
		"{core} throw Error('No QueryClient was found in Svelte context.');"
	)));
}
