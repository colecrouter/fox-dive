use super::*;

// d3-shape's symbol generator forwards the same invocation to its type
// and size accessors, then draws on the current path or canvas context.
#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "d3-shape";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		let AstKind::CallExpression(draw) = node else {
			return false;
		};
		let [Argument::Identifier(_), Argument::UnaryExpression(size)] = draw.arguments.as_slice()
		else {
			return false;
		};
		if size.operator.as_str() != "+" {
			return false;
		}
		let Some(kind) = member(&draw.callee, "draw") else {
			return false;
		};
		matches!((accessor(kind), accessor(&size.argument)), (Some(a), Some(b)) if a != b)
	}
}

fn accessor<'a>(expr: &'a E<'a>) -> Option<&'a str> {
	let E::CallExpression(call) = expr else {
		return None;
	};
	let [Argument::ThisExpression(_), Argument::Identifier(args)] = call.arguments.as_slice()
	else {
		return None;
	};
	let E::Identifier(id) = member(&call.callee, "apply")? else {
		return None;
	};
	(args.name == "arguments").then_some(id.name.as_str())
}
