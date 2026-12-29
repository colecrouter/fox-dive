use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Angular Router";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_instance_methods(
			node,
			&[
				"initialNavigation",
				"resetConfig",
				"createUrlTree",
				"navigateByUrl",
				"serializeUrl",
				"parseUrl",
			],
		)
	}
}
