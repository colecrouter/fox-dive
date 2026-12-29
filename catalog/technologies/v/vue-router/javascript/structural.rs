use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Vue Router";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_keys(node, ["currentRoute", "addRoute", "removeRoute"])
			&& has_keys(node, ["getRoutes", "beforeResolve", "afterEach"])
	}
}
