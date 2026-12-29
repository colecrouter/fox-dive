use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "urql Core";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		// Object methods and function-valued properties have separate parser nodes.
		let AstKind::ObjectExpression(o) = node else {
			return false;
		};
		if prop(o, "operations$").is_none() {
			return false;
		}
		[
			"reexecuteOperation",
			"createRequestOperation",
			"executeRequestOperation",
			"executeSubscription",
			"executeMutation",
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
		r#"const a={reexecuteOperation(){},createRequestOperation(){},executeRequestOperation(){},executeSubscription(){},executeMutation(){},operations$:stream};"#
	));
	assert!(!detects::<Detector>(
		r#"const a={createRequestOperation(){},executeRequestOperation(){},executeSubscription(){},executeMutation(){},operations$:stream}, b={reexecuteOperation(){}};"#
	));
	assert!(!detects::<Detector>(
		r#"const a={reexecuteOperation:true,createRequestOperation:true,executeRequestOperation:true,executeSubscription:true,executeMutation:true,operations$:stream};"#
	));
}
