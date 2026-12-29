use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "TypeBox";
	fn aggregate(f: &Features) -> bool {
		let has = |keys: &[&str]| keys.iter().all(|key| f.strings.contains(*key));
		// 0.x registers symbol keys. 1.x dispatches mapped type modifiers by action.
		has(&[
			"TypeBox.Kind",
			"TypeBox.Optional",
			"TypeBox.Readonly",
			"TypeBox.Transform",
			"TypeBox.Hint",
		]) || (has(&["ExtendsFalse", "ExtendsUnion"])
			&& (has(&[
				"OptionalAddAction",
				"OptionalRemoveAction",
				"ReadonlyAddAction",
				"ReadonlyRemoveAction",
			]) || has(&[
				"AddImmutable",
				"RemoveImmutable",
				"RemoveOptional",
				"RemoveReadonly",
			])))
	}
}
#[test]
fn requires_complete_signature() {
	assert!(detects::<Detector>("register('TypeBox.Kind','TypeBox.Optional','TypeBox.Readonly','TypeBox.Transform','TypeBox.Hint')"));
	assert!(!detects::<Detector>(
		"register('TypeBox.Kind','TypeBox.Optional','TypeBox.Readonly','TypeBox.Transform')"
	));
	assert!(detects::<Detector>("dispatch('ExtendsFalse','ExtendsUnion','OptionalAddAction','OptionalRemoveAction','ReadonlyAddAction','ReadonlyRemoveAction')"));
	assert!(detects::<Detector>("dispatch('ExtendsFalse','ExtendsUnion','AddImmutable','RemoveImmutable','RemoveOptional','RemoveReadonly')"));
	assert!(!detects::<Detector>(
		"dispatch('AddImmutable','RemoveImmutable','RemoveOptional','RemoveReadonly')"
	));
}
