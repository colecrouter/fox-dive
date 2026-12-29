use super::*;
#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Final Form";
	fn aggregate(f: &Features) -> bool {
		f.properties.contains("dirtyFieldsSinceLastSubmit")
			&& f.properties.contains("fieldSubscribers")
			&& f.properties.contains("resetWhileSubmitting")
			&& f.properties.contains("lastFormState")
			&& f.properties.contains("destroyOnUnregister")
	}
}
#[test]
fn requires_complete_signature() {
	assert!(detects::<Detector>("api.dirtyFieldsSinceLastSubmit; api.fieldSubscribers; api.resetWhileSubmitting; api.lastFormState; api.destroyOnUnregister;"));
	assert!(!detects::<Detector>("api.dirtyFieldsSinceLastSubmit; api.fieldSubscribers; api.resetWhileSubmitting; api.lastFormState;"));
}
