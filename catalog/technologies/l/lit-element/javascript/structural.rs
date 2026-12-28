// Both published modules and bundles pass the marked class to hydration or
// polyfill support. Minification can rename the class and both hook callees.
use super::*;

const MARKER: u8 = 1;
const HOOK: u8 = 2;
const METHODS: &[&str] = &[
	"createRenderRoot",
	"update",
	"render",
	"connectedCallback",
	"disconnectedCallback",
];

#[derive(Default)]
pub(super) struct Detector(FxHashMap<SymbolId, u8>);
impl Structural for Detector {
	const NAME: &'static str = "lit-element";
	fn candidate(n: AstKind) -> bool {
		matches!(n, AstKind::AssignmentExpression(a) if marker(a).is_some())
	}
	fn inspect<'a>(&mut self, check: &Check<'_, 'a>, n: AstKind<'a>) -> bool {
		let (target, flag) = match n {
			AstKind::AssignmentExpression(a) => (marker(a), MARKER),
			AstKind::CallExpression(c) => (hook(c), HOOK),
			_ => return false,
		};
		let Some(id) = target.and_then(|e| check.id(e)) else {
			return false;
		};
		let flags = self.0.entry(id).or_default();
		if *flags & flag != 0 {
			return false;
		}
		*flags |= flag;
		*flags == (MARKER | HOOK) && implementation(check, id)
	}
}

fn marker<'a>(a: &'a AssignmentExpression<'a>) -> Option<&'a E<'a>> {
	let m = a.left.as_member_expression()?;
	if a.operator != AssignmentOperator::Assign || m.static_property_name()? != "_$litElement$" {
		return None;
	}
	match &a.right {
		E::BooleanLiteral(b) if b.value => Some(m.object()),
		E::UnaryExpression(u)
			if u.operator == UnaryOperator::LogicalNot && u.argument.is_number_0() =>
		{
			Some(m.object())
		}
		_ => None,
	}
}

fn hook<'a>(c: &'a CallExpression<'a>) -> Option<&'a E<'a>> {
	// Lowered optional calls may supply an explicit receiver.
	let o = match c.arguments.as_slice() {
		[Argument::ObjectExpression(o)] => o,
		[_, Argument::ObjectExpression(o)] if member(&c.callee, "call").is_some() => o,
		_ => return None,
	};
	if o.properties.len() != 1 {
		return None;
	}
	prop(o, "LitElement")
}

fn implementation(check: &Check, id: SymbolId) -> bool {
	let class = match check.0.symbol_declaration(id).kind() {
		AstKind::Class(c) => c,
		AstKind::VariableDeclarator(d) if matches!(d.id, BindingPattern::BindingIdentifier(_)) => {
			let Some(E::ClassExpression(c)) = &d.init else {
				return false;
			};
			c
		}
		_ => return false,
	};
	let scope = check.0.scoping();
	class.heritage.is_some()
		&& scope.symbol_redeclarations(id).is_empty()
		&& !scope.symbol_is_mutated(id)
		&& has_instance_methods(AstKind::ClassBody(&class.body), METHODS)
}

#[cfg(test)]
mod tests {
	use super::*;

	const BODY: &str = "{createRenderRoot(){} update(){} render(){} connectedCallback(){} disconnectedCallback(){}}";
	const SIGNALS: &str = "x._$litElement$=!0; support?.({LitElement:x})";

	#[test]
	fn finds_declarations_and_bundled_classes() {
		for source in [
			format!("export class LitElement extends Base {BODY} LitElement['_$litElement$']=true; hydrate({{LitElement}})"),
			format!("var x=class extends t {BODY}; {SIGNALS}"),
			format!("const x=class Impl extends t {BODY}; x._$litElement$=!0, h.call(g,{{LitElement:x}})"),
		] {
			assert!(detects::<Detector>(&source), "{source}");
		}
	}

	#[test]
	fn requires_one_stable_class_binding() {
		// A second var initializer can replace the class without an assignment reference.
		assert!(!detects::<Detector>(&format!(
			"var x=class extends Base {BODY}; var x=Shim; {SIGNALS}"
		)));
		for tail in [
			"class y{} y._$litElement$=true; support({LitElement:y})",
			"class y{} x._$litElement$=true; support({LitElement:y})",
			"function adapter(x){x._$litElement$=!0; support({LitElement:x})}",
			"x._$litElement$=!0; function adapter(x){support({LitElement:x})}",
			"x=Shim; x._$litElement$=true; support({LitElement:x})",
		] {
			let source = format!("class x extends Base {BODY} {tail}");
			assert!(!detects::<Detector>(&source), "{source}");
		}
	}

	#[test]
	fn rejects_marker_reads_and_lookalike_registrations() {
		for tail in [
			"if(x._$litElement$) support({LitElement:x})",
			"x._$litElement$=false; support({LitElement:x})",
			"x._$litElement$=!1; support({LitElement:x})",
			"x._$litElement$||=true; support({LitElement:x})",
			"x[_$litElement$]=true; support({LitElement:x})",
			"x._$litElement$=true; const exports={LitElement:x}",
			"x._$litElement$=true; support({[LitElement]:x})",
			"x._$litElement$=true; support({LitElement:x, ...options})",
			"customElements.define('my-card', x)",
		] {
			let source = format!("class x extends HTMLElement {BODY} {tail}");
			assert!(!detects::<Detector>(&source), "{source}");
		}
	}

	#[test]
	fn requires_instance_methods_on_a_subclass() {
		for source in [
			format!("class x {BODY} {SIGNALS}"),
			format!(
				"class x extends Base {} {SIGNALS}",
				BODY.replace("render()", "static render()")
			),
			format!(
				"class x extends Base {} {SIGNALS}",
				BODY.replace("render()", "get render()")
			),
			format!("import {{LitElement as x}} from 'lit'; {SIGNALS}"),
		] {
			assert!(!detects::<Detector>(&source), "{source}");
		}
	}
}
