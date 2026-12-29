use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "graphql-request";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_instance_methods(
			node,
			&[
				"batchRequests",
				"setEndpoint",
				"setHeader",
				"setHeaders",
				"request",
			],
		)
	}
}

#[test]
fn requires_complete_signature() {
	assert!(detects::<Detector>(
		r#"class C {batchRequests(){}setEndpoint(){}setHeader(){}setHeaders(){}request(){}}"#
	));
	assert!(!detects::<Detector>(
		r#"class C {setEndpoint(){}setHeader(){}setHeaders(){}request(){}} class D {batchRequests(){}}"#
	));
}
