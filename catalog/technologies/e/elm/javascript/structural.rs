use super::*;

#[derive(Default)]
pub(super) struct Detector;

// The compiler merges exports when the namespace already exists. Otherwise
// it assigns the same exports directly. Minifiers may inline the merge.
impl Structural for Detector {
	const NAME: &'static str = "Elm";
	const SYNTAX_ONLY: bool = true;
	fn candidate(node: AstKind) -> bool {
		let AstKind::ConditionalExpression(choice) = node else {
			return false;
		};
		export_choice(choice).is_some()
	}
}

fn namespace<'a>(value: &'a E<'a>) -> Option<&'a str> {
	let obj = match value {
		E::ComputedMemberExpression(m) if literal(&m.expression, "Elm") => &m.object,
		other => member(other, "Elm")?,
	};
	let E::Identifier(id) = obj else { return None };
	Some(id.name.as_str())
}

fn export_choice(choice: &ConditionalExpression) -> Option<()> {
	let receiver = namespace(&choice.test)?;
	let E::AssignmentExpression(write) = &choice.alternate else {
		return None;
	};
	let obj = match &write.left {
		AssignmentTarget::StaticMemberExpression(m) if m.property.name == "Elm" => &m.object,
		AssignmentTarget::ComputedMemberExpression(m) if literal(&m.expression, "Elm") => &m.object,
		_ => return None,
	};
	let E::Identifier(dest) = obj else {
		return None;
	};
	let E::Identifier(exports) = &write.right else {
		return None;
	};
	if write.operator.as_str() != "=" || dest.name != receiver {
		return None;
	}
	let E::CallExpression(call) = &choice.consequent else {
		return None;
	};
	let args = match call.arguments.as_slice() {
		[label, rest @ ..] if literal(label.as_expression()?, "Elm") => rest,
		args => args,
	};
	let [existing, incoming] = args else {
		return None;
	};
	let E::Identifier(incoming) = incoming.as_expression()? else {
		return None;
	};
	(incoming.name == exports.name && namespace(existing.as_expression()?)? == receiver)
		.then_some(())
}

#[test]
fn recognizes_module_merge_with_consistent_operands() {
	assert!(detects::<Detector>(
		"w.Elm ? add(w.Elm, apps) : w.Elm = apps"
	));
	assert!(detects::<Detector>(
		"x['Elm'] ? load('Elm', x['Elm'], a) : x['Elm'] = a"
	));
	assert!(!detects::<Detector>("w.Elm ? add(w.Elm, a) : w.Elm = b"));
	assert!(!detects::<Detector>("w.Elm ? add(z.Elm, a) : w.Elm = a"));
	assert!(!detects::<Detector>(
		"w.Elm ? start(w.Elm) : w.Elm = fallback"
	));
}
