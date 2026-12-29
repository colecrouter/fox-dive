use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "RTK Query";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		// Object methods and function-valued properties have separate parser nodes.
		let AstKind::ObjectExpression(o) = node else {
			return false;
		};
		[
			"internal_getRTKQSubscriptions",
			"unsubscribeQueryResult",
			"updateSubscriptionOptions",
		]
		.iter()
		.all(|key| {
			o.properties.iter().any(|p| {
				let name = match p {
					ObjectPropertyKind::MethodProperty(m) => m.key.static_name(),
					ObjectPropertyKind::ObjectProperty(p)
						if matches!(
							p.value,
							E::FunctionExpression(_) | E::ArrowFunctionExpression(_)
						) =>
					{
						p.key.static_name()
					}
					_ => None,
				};
				name.is_some_and(|n| n.as_str() == Some(*key))
			})
		})
	}
}

#[test]
fn requires_one_method_group() {
	assert!(detects::<Detector>(
		r#"const a={internal_getRTKQSubscriptions(){},unsubscribeQueryResult(){},updateSubscriptionOptions(){}};"#
	));
	assert!(!detects::<Detector>(
		r#"const a={unsubscribeQueryResult(){},updateSubscriptionOptions(){}}, b={internal_getRTKQSubscriptions(){}};"#
	));
	assert!(!detects::<Detector>(
		r#"const a={internal_getRTKQSubscriptions:true,unsubscribeQueryResult:true,updateSubscriptionOptions:true};"#
	));
}
