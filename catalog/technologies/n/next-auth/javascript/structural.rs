use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "NextAuth.js";
	const SYNTAX_ONLY: bool = true;

	fn candidate(node: AstKind) -> bool {
		let AstKind::ObjectExpression(o) = node else {
			return false;
		};
		o.properties.len() >= 7
			&& matches!(prop(o, "_lastSync"), Some(E::NumericLiteral(n)) if n.value == 0.0)
			&& matches!(
				prop(o, "_getSession"),
				Some(E::FunctionExpression(_) | E::ArrowFunctionExpression(_))
			)
			&& [
				"_session",
				"baseUrl",
				"basePath",
				"baseUrlServer",
				"basePathServer",
			]
			.iter()
			.all(|key| prop(o, key).is_some())
	}
}

#[test]
fn session_state_must_share_the_routing_object() {
	let routes = "basePath:p,baseUrl:u,baseUrlServer:s,basePathServer:a";
	let session = "_getSession:function(){},_session:undefined,_lastSync:0";
	assert!(detects::<Detector>(&format!(
		"let x={{{routes},{session}}}"
	)));
	assert!(!detects::<Detector>(&format!(
		"let x={{{routes}}},y={{{session}}}"
	)));
}
