// A browser chunk registers a script, a numeric module ID and its factory.
// Next.js also uses this label in feature flags in its webpack builds.
use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "Turbopack";
	const SYNTAX_ONLY: bool = true;

	fn candidate(node: AstKind) -> bool {
		// A standalone registration cannot have local declarations shadowing
		// globalThis or document. Avoid a semantic pass on every lazy chunk.
		let AstKind::Program(program) = node else {
			return false;
		};
		let [Statement::ExpressionStatement(statement)] = program.body.as_slice() else {
			return false;
		};
		matches!(&statement.expression, E::CallExpression(call) if registration(call).is_some())
	}
}

fn registration(call: &CallExpression) -> Option<()> {
	let E::LogicalExpression(queue) = member(&call.callee, "push")? else {
		return None;
	};
	let read = member(&queue.left, "TURBOPACK")?;
	let E::AssignmentExpression(init) = &queue.right else {
		return None;
	};
	let target = init.left.as_member_expression()?;
	if queue.operator != LogicalOperator::Or
		|| !read.is_specific_id("globalThis")
		|| init.operator != AssignmentOperator::Assign
		|| !target.object().is_specific_id("globalThis")
		|| target.static_property_name()? != "TURBOPACK"
		|| !matches!(&init.right, E::ArrayExpression(empty) if empty.elements.is_empty())
		|| call.arguments.len() != 1
	{
		return None;
	}
	let E::ArrayExpression(chunk) = arg(call)? else {
		return None;
	};
	let [script, id, factory, ..] = chunk.elements.as_slice() else {
		return None;
	};
	let E::ConditionalExpression(script) = script.as_expression()? else {
		return None;
	};
	if !member(&script.consequent, "currentScript")?.is_specific_id("document")
		|| !matches!(id.as_expression()?, E::NumericLiteral(_))
		|| !matches!(
			factory.as_expression()?,
			E::ArrowFunctionExpression(_) | E::FunctionExpression(_)
		) {
		return None;
	}
	Some(())
}

#[cfg(test)]
mod tests {
	use super::super::detects;
	use super::Detector;

	#[test]
	fn registers_browser_modules_on_the_global_queue() {
		let registration = r#"(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
			typeof document === "object" ? document.currentScript : void 0,
			17, m => m.s([]), 42, function(module) {}
		])"#;
		assert!(detects::<Detector>(registration));
		for source in [
			format!("function local(globalThis) {{ {registration} }}"),
			format!("function local(document) {{ {registration} }}"),
			format!("const globalThis = {{}}; {registration}"),
			format!("const document = {{}}; {registration}"),
			registration.replace("globalThis", "state"),
			registration.replace("document.currentScript", "fixture.currentScript"),
			registration.replace("17, m => m.s([])", "17, 'text'"),
			registration.replace("document.currentScript", "document.body"),
			registration.replace("TURBOPACK =", "other ="),
			registration.replace("TURBOPACK", "webpackChunk"),
		] {
			assert!(!detects::<Detector>(&source), "{source}");
		}
	}
}
