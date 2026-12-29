use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "NgRx Signals";

	const SYNTAX_ONLY: bool = true;

	fn candidate(node: AstKind) -> bool {
		let AstKind::ObjectExpression(o) = node else {
			return false;
		};
		o.properties.len() == 5
			&& has_keys(node, ["stateSignals", "props", "methods"])
			&& prop(o, "hooks").is_some()
			&& o.properties.iter().all(|p| {
				let ObjectPropertyKind::ObjectProperty(p) = p else {
					return false;
				};
				matches!(&p.value, E::ObjectExpression(empty) if empty.properties.is_empty())
			})
			&& o.properties
				.iter()
				.any(|p| matches!(p, ObjectPropertyKind::ObjectProperty(p) if p.key.is_computed()))
	}
}

#[test]
fn ngrx_signals_declaration_and_control() {
	let declaration = r#"function emptyStore() {
		return { [stateKey]: {}, stateSignals: {}, props: {}, methods: {}, hooks: {} };
	}"#;
	let control =
		r#"const feature = { state: {}, stateSignals: {}, props: {}, methods: {}, hooks: {} };"#;
	assert!(detects::<Detector>(declaration));
	assert!(!detects::<Detector>(control));
}
