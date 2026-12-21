use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
    const NAME: &'static str = "Fox Demo";

    fn aggregate(f: &Features) -> bool {
        f.properties.contains("demoReaction") && f.strings.iter().any(|s| s == "FoxDemoDiagnostic")
    }
}

#[test]
fn fox_demo_requires_both_features() {
    assert!(detects::<Detector>("api.demoReaction('FoxDemoDiagnostic')"));
    assert!(!detects::<Detector>(
        "api.otherReaction('FoxDemoDiagnostic')"
    ));
    assert!(!detects::<Detector>(
        "api.demoReaction('FoxDemoDiagnosticExtra')"
    ));
}
