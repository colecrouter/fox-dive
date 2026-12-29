use super::*;

#[derive(Default)]
pub(super) struct Detector(FxHashMap<SymbolId, u8>);
impl Structural for Detector {
	const NAME: &'static str = "Wuchale";
	fn candidate(n: AstKind) -> bool {
		matches!(n, AstKind::ObjectExpression(o) if o.properties.len()==1 && prop(o,"raw").is_some())
	}
	fn inspect<'a>(&mut self, check: &Check<'_, 'a>, n: AstKind<'a>) -> bool {
		let AstKind::AssignmentExpression(a) = n else {
			return false;
		};
		let AssignmentTarget::StaticMemberExpression(m) = &a.left else {
			return false;
		};
		let Some(id) = check.id(&m.object) else {
			return false;
		};
		if !matches!(check.init(id), Some(E::ArrowFunctionExpression(_))) {
			return false;
		}
		// The template helper makes a raw template object from the same strings array.
		let bit = match m.property.name.as_str() {
			"_" => 1,
			"l" => 2,
			"c" if matches!(check.resolve(&a.right), E::ArrowFunctionExpression(_)) => 4,
			"x" if matches!(&a.right, E::Identifier(_)) => 8,
			"p" if matches!(&a.right, E::ArrowFunctionExpression(_)) => 16,
			"t" if matches!(&a.right, E::ArrowFunctionExpression(_))
				&& facts(&a.right).calls.iter().any(|c| {
					let Some(object) = member(&c.callee, "assign") else {
						return false;
					};
					let Some(Argument::ObjectExpression(o)) = c.arguments.get(1) else {
						return false;
					};
					let Some(strings) = arg(c).and_then(|v| check.id(v)) else {
						return false;
					};
					check.global(object, "Object")
						&& prop(o, "raw").and_then(|v| check.id(v)) == Some(strings)
				}) =>
			{
				32
			}
			_ => return false,
		};
		let seen = self.0.entry(id).or_default();
		*seen |= bit;
		*seen == 63
	}
}

#[test]
fn callable_and_template_must_share_bindings() {
	let js="const f=()=>0,g=()=>0; f._=data; f.l=lang; f.c=()=>[]; f.x=render; f.p=()=>[]; f.t=tag=>{const a=[];return tag(Object.assign(a,{raw:a}))};";
	assert!(detects::<Detector>(js));
	assert!(!detects::<Detector>(&js.replace("f.t", "g.t")));
	assert!(!detects::<Detector>(&js.replace("raw:a", "raw:g")));
}
