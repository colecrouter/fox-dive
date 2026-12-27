use super::*;

// CoreUI's compatibility build also uses bs.* keys. The registry diagnostic
// identifies the implementation even when only one component was bundled.
#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Bootstrap";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		let AstKind::CallExpression(call) = node else {
			return false;
		};
		let [Argument::TemplateLiteral(message)] = call.arguments.as_slice() else {
			return false;
		};
		let [prefix, suffix] = message.quasis.as_slice() else {
			return false;
		};
		prefix.value.raw
			== "Bootstrap doesn't allow more than one instance per element. Bound instance: "
			&& suffix.value.raw == "."
			&& matches!(member(&call.callee, "error"), Some(E::Identifier(id)) if id.name == "console")
	}
}
