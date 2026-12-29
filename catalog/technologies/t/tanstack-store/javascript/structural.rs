use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "TanStack Store";

	const SYNTAX_ONLY: bool = true;

	fn candidate(node: AstKind) -> bool {
		let AstKind::ObjectExpression(o) = node else {
			return false;
		};
		o.properties.len() >= 9
			&& has_keys(node, ["_snapshot", "depsTail", "subsTail"])
			&& has_keys(node, ["deps", "subs", "flags"])
			&& ["get", "subscribe", "_update"].iter().all(|key| {
				o.properties.iter().any(|property| {
					let ObjectPropertyKind::MethodProperty(method) = property else {
						return false;
					};
					method.kind == ObjectMethodKind::Method
						&& method
							.key
							.static_name()
							.is_some_and(|name| name.as_str() == Some(*key))
				})
			})
	}
}

#[test]
fn tanstack_store_declaration_and_control() {
	let declaration = r#"function atom(value) {
		return {_snapshot: value, deps: null, depsTail: null, subs: null, subsTail: null,
			flags: 1, get() { return this._snapshot }, subscribe(fn) {}, _update(x) { this._snapshot = x }};
	}"#;
	let control = r#"const signal = { deps: null, depsTail: null, subs: null, subsTail: null, flags: 1, get() {}, notify() {} };
	const adapter = { _snapshot: 1, subscribe() {}, _update() {} };"#;
	assert!(detects::<Detector>(declaration));
	assert!(!detects::<Detector>(control));
}
