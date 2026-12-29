use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "NgRx Data";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_instance_methods(
			node,
			&[
				"loadWithQuery",
				"addAllToCache",
				"removeManyFromCache",
				"upsertManyInCache",
				"setFilter",
			],
		)
	}
}

#[test]
fn requires_complete_signature() {
	assert!(detects::<Detector>(
		r#"class C {loadWithQuery(){}addAllToCache(){}removeManyFromCache(){}upsertManyInCache(){}setFilter(){}}"#
	));
	assert!(!detects::<Detector>(
		r#"class C {addAllToCache(){}removeManyFromCache(){}upsertManyInCache(){}setFilter(){}} class D {loadWithQuery(){}}"#
	));
}
