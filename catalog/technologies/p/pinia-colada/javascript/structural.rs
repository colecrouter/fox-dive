use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "Pinia Colada";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_keys(
			node,
			["ensureDefinedQuery", "setEntryState", "invalidateQueries"],
		) && matches!(node, AstKind::ObjectExpression(o) if ["setQueriesData", "track", "untrack"].iter().all(|key| prop(o,key).is_some()))
	}
}

#[test]
fn requires_complete_signature() {
	assert!(detects::<Detector>(
		r#"const a={ensureDefinedQuery,setEntryState,invalidateQueries,setQueriesData,track,untrack};"#
	));
	assert!(!detects::<Detector>(
		r#"const a={setEntryState,invalidateQueries,setQueriesData,track,untrack},b={ensureDefinedQuery};"#
	));
}
