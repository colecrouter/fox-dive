use super::*;

const METHODS: &[&str] = &[
	"filterTransaction",
	"applyTransaction",
	"applyInner",
	"reconfigure",
];

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "ProseMirror";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		match node {
			AstKind::CallExpression(call) => descriptor_methods(call),
			_ => has_instance_methods(node, METHODS),
		}
	}
}

// The CommonJS build lowers EditorState to createClass(ctor, instance, static).
// The helper and constructor names may both be minified.
fn descriptor_methods(call: &CallExpression) -> bool {
	let [Argument::Identifier(_), Argument::ArrayExpression(instance), Argument::ArrayExpression(_)] =
		call.arguments.as_slice()
	else {
		return false;
	};
	METHODS.iter().all(|name| {
		instance.elements.iter().any(|item| {
			let Some(E::ObjectExpression(desc)) = item.as_expression() else {
				return false;
			};
			prop(desc, "key").is_some_and(|key| literal(key, name))
				&& matches!(prop(desc, "value"), Some(E::FunctionExpression(_)))
		})
	})
}
