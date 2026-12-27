use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "CKEditor";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_instance_methods(
			node,
			&[
				"enableReadOnlyMode",
				"disableReadOnlyMode",
				"initPlugins",
				"getData",
				"setData",
			],
		)
	}
}
