use super::*;
#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "SvelteKit Superforms";
	fn aggregate(f: &Features) -> bool {
		f.strings.contains("__superform_json")
			&& f.strings.contains("__superform_id")
			&& f.strings.contains("__superform_file_")
			&& f.strings.contains("__superform_files_")
	}
}
#[test]
fn requires_complete_signature() {
	assert!(detects::<Detector>("use('__superform_json'); use('__superform_id'); use('__superform_file_'); use('__superform_files_');"));
	assert!(!detects::<Detector>(
		"use('__superform_json'); use('__superform_id'); use('__superform_file_');"
	));
}
