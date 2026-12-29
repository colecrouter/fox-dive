use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "Apollo Client";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_instance_methods(
			node,
			&[
				"refetchObservableQueries",
				"getObservableQueries",
				"onResetStore",
				"onClearStore",
				"watchQuery",
				"readFragment",
			],
		)
	}
}

#[test]
fn requires_complete_signature() {
	assert!(detects::<Detector>(
		r#"class C {refetchObservableQueries(){}getObservableQueries(){}onResetStore(){}onClearStore(){}watchQuery(){}readFragment(){}}"#
	));
	assert!(!detects::<Detector>(
		r#"class C {getObservableQueries(){}onResetStore(){}onClearStore(){}watchQuery(){}readFragment(){}} class D {refetchObservableQueries(){}}"#
	));
}
