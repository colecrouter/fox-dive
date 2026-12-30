// Recognize Vite's production preload error dispatcher through its event binding.
use super::*;

const PRELOAD_ERROR: &str = "vite:preloadError";

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "Vite";

	fn candidate(node: AstKind) -> bool {
		matches!(node, AstKind::NewExpression(event)
			if event.arguments.first().and_then(Argument::as_expression)
				.is_some_and(|name| literal(name, PRELOAD_ERROR)))
	}

	fn inspect<'a>(&mut self, check: &Check<'_, 'a>, node: AstKind<'a>) -> bool {
		matches!(node, AstKind::CallExpression(call) if dispatches_preload_error(check, call).is_some())
	}
}

fn dispatches_preload_error<'a>(check: &Check<'_, 'a>, call: &'a CallExpression<'a>) -> Option<()> {
	if !check.global(member(&call.callee, "dispatchEvent")?, "window") {
		return None;
	}
	let binding = check.id(arg(call)?)?;
	if check.0.scoping().symbol_is_mutated(binding) {
		return None;
	}
	let E::NewExpression(event) = check.init(binding)? else {
		return None;
	};
	if !check.global(&event.callee, "Event")
		|| !literal(event.arguments.first()?.as_expression()?, PRELOAD_ERROR)
	{
		return None;
	}
	let E::ObjectExpression(options) = event.arguments.get(1)?.as_expression()? else {
		return None;
	};
	match prop(options, "cancelable")? {
		E::BooleanLiteral(value) if value.value => Some(()),
		E::UnaryExpression(value)
			if value.operator == UnaryOperator::LogicalNot && value.argument.is_number_0() =>
		{
			Some(())
		}
		_ => None,
	}
}

#[cfg(test)]
mod tests {
	use super::super::detects;
	use super::Detector;

	#[test]
	fn recognizes_vite_preload_dispatch() {
		assert!(detects::<Detector>(
			r#"function report(error) {
				const failure = new Event("vite:preloadError", { cancelable: true });
				failure.payload = error;
				window.dispatchEvent(failure);
			}"#,
		));
		assert!(detects::<Detector>(
			r#"let o=new Event(`vite:preloadError`,{cancelable:!0});window.dispatchEvent(o)"#,
		));
	}

	#[test]
	fn ignores_consumers_and_lookalikes() {
		for source in [
			r#"window.addEventListener("vite:preloadError", reload)"#,
			r#"const e = new Event("vite:preloadError", {cancelable: true}); window.dispatchEvent(other)"#,
			r#"const e = new Event("vite:preloadError"); window.dispatchEvent(e)"#,
			r#"const Event = CustomEvent; const e = new Event("vite:preloadError", {cancelable: true}); window.dispatchEvent(e)"#,
			r#"const e = new Event("app:preloadError", {cancelable: true}); window.dispatchEvent(e)"#,
		] {
			assert!(!detects::<Detector>(source), "{source}");
		}
	}
}
