use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "Redux-Saga";

	fn aggregate(f: &Features) -> bool {
		f.strings.contains("@@redux-saga/")
			&& f.properties.contains("finalizeRunEffect")
			&& f.properties.contains("rootSagaStarted")
			&& f.properties.contains("effectCancelled")
			&& f.properties.contains("sagaMonitor")
	}
}

#[test]
fn redux_saga_declaration_and_control() {
	let declaration = r#"function run(env, task) {
		const tag = "@@redux-saga/" + task;
		env.sagaMonitor.rootSagaStarted(tag);
		return env.finalizeRunEffect(env.sagaMonitor.effectCancelled);
	}"#;
	let control = r#"const prefix = "@@redux-saga/";
	const sagaMonitor = { rootSagaStarted() {}, effectCancelled() {}, effectTriggered() {} };"#;
	assert!(detects::<Detector>(declaration));
	assert!(!detects::<Detector>(control));
}
