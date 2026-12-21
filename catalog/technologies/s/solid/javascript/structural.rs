// This forwarding shim also appears outside Solid. The parser must combine
// the hint with independent signals-runtime evidence before reporting it.
use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "memoHint";
	const LEGACY: u32 = 16;
	const SYNTAX_ONLY: bool = true;
	fn candidate(n: AstKind) -> bool {
		matches!(n,AstKind::ArrowFunctionExpression(a) if memo_hint(a))
	}
}

// Solid 2's createMemo forwarding shim sometimes survives as a rest/spread
// wrapper. It is weak evidence, even alongside the signals runtime.
fn memo_hint(a: &ArrowFunctionExpression) -> bool {
	let Some(rest) = a.params.rest.as_ref() else {
		return false;
	};
	let Some(param) = rest.rest.argument.get_binding_identifier() else {
		return false;
	};
	let Some(E::CallExpression(c)) = a.body.as_expression() else {
		return false;
	};
	let [Argument::SpreadElement(spread)] = c.arguments.as_slice() else {
		return false;
	};
	if !matches!(&spread.argument,E::Identifier(i) if i.name==param.name) {
		return false;
	}
	match &c.callee {
		E::LogicalExpression(l) => {
			l.operator.as_str() == "||"
				&& matches!(l.left, E::Identifier(_))
				&& matches!(l.right, E::Identifier(_))
		}
		E::FunctionExpression(f) if f.params.items.len() == 2 => {
			let Some(body) = &f.body else { return false };
			let [Statement::ReturnStatement(r)] = body.statements.as_slice() else {
				return false;
			};
			let Some(E::CallExpression(outer)) = &r.argument else {
				return false;
			};
			let [Argument::CallExpression(inner)] = outer.arguments.as_slice() else {
				return false;
			};
			matches!(outer.callee, E::Identifier(_))
                && matches!(inner.callee, E::Identifier(_))
                && inner.arguments.len() == 2
                && inner.arguments.iter().zip(&f.params.items).all(|(arg,p)| {
                    matches!(arg, Argument::Identifier(i) if p.pattern.get_binding_identifier().is_some_and(|b| b.name == i.name))
                })
		}
		_ => false,
	}
}

#[test]
fn forwards_rest_parameter() {
	assert!(detects::<Detector>("const x=(...a)=>(f||g)(...a)"));
	assert!(!detects::<Detector>("const x=(...a)=>(f||g)(...b)"));
}
