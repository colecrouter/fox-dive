use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Vaadin Router";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_instance_methods(
			node,
			&[
				"setOutlet",
				"getOutlet",
				"addRoutes",
				"urlForName",
				"urlForPath",
				"subscribe",
				"unsubscribe",
			],
		)
	}
}
