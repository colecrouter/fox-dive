use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "Nano Stores";

	const SYNTAX_ONLY: bool = true;

	fn candidate(node: AstKind) -> bool {
		let AstKind::ObjectExpression(o) = node else {
			return false;
		};
		o.properties.len() >= 8
			&& matches!(prop(o, "lc"), Some(E::NumericLiteral(n)) if n.value == 0.0)
			&& prop(o, "value").is_some()
			&& ["listen", "notify", "subscribe", "off", "get", "set"]
				.iter()
				.all(|key| {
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
fn nanostores_declaration_and_control() {
	let declaration = r#"function atom(value) {
		return { value, lc: 0, listen(fn) { this.lc++ }, notify() {}, off() {},
			get() { return this.value }, set(x) { this.value = x }, subscribe(fn) { this.listen(fn) } };
	}"#;
	let control = r#"const store = { value: 0, get() {}, set() {}, listen() {}, notify() {}, off() {}, subscribe() {} };
	const stats = { lc: 0 };"#;
	assert!(detects::<Detector>(declaration));
	assert!(!detects::<Detector>(control));
}
