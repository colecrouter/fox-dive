use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "@tanstack/vue-query";
	fn aggregate(f: &Features) -> bool {
		f.strings.contains("VUE_QUERY_CLIENT")
			&& [
				"clientPersisterOnSuccess",
				"queryClientKey",
				"queryClientConfig",
				"clientPersister",
				"isRestoring",
			]
			.iter()
			.all(|key| f.properties.contains(*key))
	}
}

#[test]
fn requires_complete_signature() {
	assert!(detects::<Detector>(
		r#"mark('VUE_QUERY_CLIENT');a.clientPersisterOnSuccess;a.queryClientKey;a.queryClientConfig;a.clientPersister;a.isRestoring;"#
	));
	assert!(!detects::<Detector>(
		r#"mark('VUE_QUERY_CLIENT');a.queryClientKey;a.queryClientConfig;a.clientPersister;a.isRestoring;"#
	));
}
