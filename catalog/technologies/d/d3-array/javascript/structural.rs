use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "d3-array";
	fn candidate(n: AstKind) -> bool {
		matches!(n, AstKind::ObjectExpression(o) if o.properties.len() == 3
			&& has_keys(n, ["left", "center", "right"])
			&& matches!(prop(o, "left"), Some(E::Identifier(_))))
	}
	fn inspect<'a>(&mut self, check: &Check<'_, 'a>, n: AstKind<'a>) -> bool {
		matches!(n, AstKind::ObjectExpression(o) if Self::candidate(n) && bisector(check, o).is_some())
	}
}

fn minus_one<'a>(e: &'a E<'a>) -> Option<&'a E<'a>> {
	let E::BinaryExpression(b) = e else {
		return None;
	};
	(b.operator.as_str() == "-" && matches!(&b.right, E::NumericLiteral(n) if n.value == 1.0))
		.then_some(&b.left)
}

// ES5 lowering changes default parameters and may inline the center function.
// In both forms center calls the exposed left search and chooses i - 1 or i.
fn bisector<'a>(check: &Check<'_, 'a>, o: &'a ObjectExpression<'a>) -> Option<()> {
	let left = check.id(prop(o, "left")?)?;
	let center = match check.resolve(prop(o, "center")?) {
		E::FunctionExpression(f) => f.as_ref(),
		e => {
			let AstKind::Function(f) = check.0.symbol_declaration(check.id(e)?).kind() else {
				return None;
			};
			f
		}
	};
	let Statement::ReturnStatement(ret) = center.body.as_ref()?.statements.last()? else {
		return None;
	};
	let E::ConditionalExpression(choice) = ret.argument.as_ref()? else {
		return None;
	};
	let index = check.id(&choice.alternate)?;
	let E::CallExpression(call) = check.init(index)? else {
		return None;
	};
	let [a, x, _, hi] = call.arguments.as_slice() else {
		return None;
	};
	let [data, value, ..] = center.params.items.as_slice() else {
		return None;
	};
	minus_one(hi.as_expression()?)?;
	(check.id(&call.callee) == Some(left)
		&& check.id(a.as_expression()?)
			== Some(data.pattern.get_binding_identifier()?.symbol_id.get()?)
		&& check.id(x.as_expression()?)
			== Some(value.pattern.get_binding_identifier()?.symbol_id.get()?)
		&& check.id(minus_one(&choice.consequent)?) == Some(index))
	.then_some(())
}
