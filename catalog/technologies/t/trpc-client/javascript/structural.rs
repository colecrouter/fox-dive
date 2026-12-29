use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "tRPC Client";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_instance_methods(
			node,
			&[
				"$request",
				"requestAsPromise",
				"query",
				"mutation",
				"subscription",
			],
		)
	}
}

#[test]
fn requires_complete_signature() {
	assert!(detects::<Detector>(
		r#"class C {$request(){}requestAsPromise(){}query(){}mutation(){}subscription(){}}"#
	));
	assert!(!detects::<Detector>(
		r#"class C {requestAsPromise(){}query(){}mutation(){}subscription(){}} class D {$request(){}}"#
	));
}
