use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Preact Router";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_keys(node, ["canRoute", "routeTo", "componentWillMount"])
			&& has_keys(
				node,
				["componentWillUnmount", "componentDidUpdate", "render"],
			)
	}
}
