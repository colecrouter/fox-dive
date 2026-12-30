use super::*;

const METHODS: &[&str] = &[
	"ensureScalesHaveIDs",
	"buildOrUpdateControllers",
	"_getSortedDatasetMetas",
	"notifyPlugins",
];

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "Chart.js";
	const SYNTAX_ONLY: bool = true;

	fn candidate(node: AstKind) -> bool {
		has_instance_methods(node, METHODS)
	}
}

#[cfg(test)]
mod tests {
	use super::*;

	#[test]
	fn requires_controller_methods_on_the_same_class() {
		assert!(detects::<Detector>(
			"class A { ensureScalesHaveIDs() {} buildOrUpdateControllers() {}
				_getSortedDatasetMetas() {} notifyPlugins() {} }"
		));
		assert!(!detects::<Detector>(
			"class A { ensureScalesHaveIDs() {} buildOrUpdateControllers() {} }
			 class B { _getSortedDatasetMetas() {} notifyPlugins() {} }"
		));
	}
}
