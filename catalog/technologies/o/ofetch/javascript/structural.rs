use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "ofetch";
	fn aggregate(f: &Features) -> bool {
		f.strings.contains("<no response>")
			&& f.strings.contains("FetchError")
			&& [
				"retryStatusCodes",
				"ignoreResponseError",
				"onRequestError",
				"onResponseError",
				"parseResponse",
				"_data",
			]
			.iter()
			.all(|key| f.properties.contains(*key))
	}
}

#[test]
fn requires_complete_signature() {
	assert!(detects::<Detector>(
		r#"mark('<no response>');mark('FetchError');a.retryStatusCodes;a.ignoreResponseError;a.onRequestError;a.onResponseError;a.parseResponse;a._data;"#
	));
	assert!(!detects::<Detector>(
		r#"mark('<no response>');mark('FetchError');a.ignoreResponseError;a.onRequestError;a.onResponseError;a.parseResponse;a._data;"#
	));
}
