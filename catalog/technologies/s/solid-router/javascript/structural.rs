use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Solid Router";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_keys(node, ["navigatorFactory", "renderPath", "parsePath"])
			&& has_keys(node, ["beforeLeave", "singleFlight", "wrapParams"])
	}
}
