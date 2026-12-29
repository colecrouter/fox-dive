use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Vue I18n";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		has_keys(node, ["__instances", "__getInstance", "__setInstance"])
			&& matches!(node, AstKind::ObjectExpression(o) if prop(o, "__deleteInstance").is_some() && o.properties.iter().any(|p| matches!(p, ObjectPropertyKind::MethodProperty(m) if m.key.static_name().is_some_and(|k| k == "install"))))
	}
}

#[test]
fn requires_local_evidence() {
	assert!(detects::<Detector>(
		r#"const options={__instances:registry,__getInstance:get,__setInstance:set,__deleteInstance:remove,install(app){}}, other={};"#
	));
	assert!(!detects::<Detector>(
		r#"const options={__instances:true,__getInstance:true,__setInstance:true,__deleteInstance:true}, other={install(app){}};"#
	));
}
