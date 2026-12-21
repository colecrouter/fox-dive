// Diagnostic strings can survive compilation even when component names
// disappear. Require the accompanying reaction and effect properties.
use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "svelteEffects";
	const LEGACY: u32 = 32;
	fn aggregate(f: &Features) -> bool {
		f.properties.contains("reactions")
			&& (f.properties.contains("effects") || f.properties.contains("effect"))
			&& f.strings
				.iter()
				.any(|x| x.contains("effect_update_depth_exceeded"))
			&& (f.properties.contains("reaction")
				|| f.strings.iter().any(|x| {
					x.contains("state_unsafe_mutation") || x.contains("derived_references_self")
				}))
	}
}

#[test]
fn requires_reaction_context() {
	let js = r#"throw Error('effect_update_depth_exceeded'); api.reactions; api.effects;"#;
	assert!(!detects::<Detector>(js));
	assert!(detects::<Detector>(&format!("{js} api.reaction;")));
}
