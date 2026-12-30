// Parcel's development and legacy loaders brand a shared registry function.
// The scope-hoisted loader stores the registry under a generated global name.
use super::*;

const MARKER: u8 = 1;
const MODULE: u8 = 2;
const REGISTER: u8 = 4;
const GLOBAL: u8 = 8;
const LEGACY_LOADER: u8 = MARKER | MODULE | REGISTER;
const SCOPE_HOISTED_LOADER: u8 = GLOBAL | REGISTER;

#[derive(Default)]
pub(super) struct Detector(FxHashMap<SymbolId, u8>);

impl Structural for Detector {
	const NAME: &'static str = "Parcel";

	fn candidate(node: AstKind) -> bool {
		matches!(node, AstKind::AssignmentExpression(a) if member_assignment(a)
			.is_some_and(|(_, property)| property == "isParcelRequire" || parcel_global(property)))
	}

	fn inspect<'a>(&mut self, check: &Check<'_, 'a>, node: AstKind<'a>) -> bool {
		let AstKind::AssignmentExpression(assignment) = node else {
			return false;
		};
		let Some((receiver, property)) = member_assignment(assignment) else {
			return false;
		};
		let (binding, flag) = match property {
			"isParcelRequire" if true_value(&assignment.right) => (check.id(receiver), MARKER),
			"Module" => (check.id(receiver), MODULE),
			"register"
				if matches!(
					&assignment.right,
					E::FunctionExpression(_) | E::ArrowFunctionExpression(_)
				) =>
			{
				let binding = match receiver {
					E::AssignmentExpression(initializer) => registry_assignment(check, initializer),
					_ => check.id(receiver),
				};
				(binding, REGISTER)
			}
			name if parcel_global(name) && check.global(check.resolve(receiver), "globalThis") => {
				(check.id(&assignment.right), GLOBAL)
			}
			_ => return false,
		};
		let Some(binding) = binding else {
			return false;
		};
		let flags = self.0.entry(binding).or_default();
		*flags |= flag;
		*flags & LEGACY_LOADER == LEGACY_LOADER
			|| *flags & SCOPE_HOISTED_LOADER == SCOPE_HOISTED_LOADER
	}
}

fn member_assignment<'a>(assignment: &'a AssignmentExpression<'a>) -> Option<(&'a E<'a>, &'a str)> {
	if assignment.operator != AssignmentOperator::Assign {
		return None;
	}
	let member = assignment.left.as_member_expression()?;
	Some((member.object(), member.static_property_name()?.as_str()?))
}

fn registry_assignment(check: &Check<'_, '_>, assignment: &AssignmentExpression<'_>) -> Id {
	if assignment.operator != AssignmentOperator::Assign
		|| !matches!(&assignment.right, E::FunctionExpression(_))
	{
		return None;
	}
	let AssignmentTarget::AssignmentTargetIdentifier(target) = &assignment.left else {
		return None;
	};
	check.reference(target)
}

fn parcel_global(name: &str) -> bool {
	name.strip_prefix("parcelRequire")
		.is_some_and(|suffix| suffix.len() == 4 && suffix.bytes().all(|b| b.is_ascii_hexdigit()))
}

fn true_value(expression: &E) -> bool {
	matches!(expression, E::BooleanLiteral(boolean) if boolean.value)
		|| matches!(expression, E::UnaryExpression(unary)
			if unary.operator == UnaryOperator::LogicalNot && unary.argument.is_number_0())
}

#[cfg(test)]
mod tests {
	use super::super::detects;
	use super::Detector;

	#[test]
	fn recognizes_parcel_registries() {
		assert!(detects::<Detector>(
			r#"function requireParcel() {}
			requireParcel.isParcelRequire = !0; requireParcel.Module = Module;
			requireParcel.register = function(key, fn) { registry[key] = fn };"#,
		));
		assert!(detects::<Detector>(
			r#"let g=globalThis,r=g.parcelRequireabc1;
			if(!r){(r=function(k){return modules[k]}).register=function(k,f){modules[k]=f};g.parcelRequireabc1=r}"#,
		));
	}

	#[test]
	fn ignores_unconnected_markers() {
		for source in [
			r#"a.isParcelRequire = true; b.Module = Module; c.register = function() {};"#,
			r#"g.parcelRequireabc1 = r; (r = function() {}).register = function() {};"#,
			r#"let r, another; globalThis.parcelRequireabc1 = another; (r = function() {}).register = function() {};"#,
			r#"let r = load(); globalThis.parcelRequireabcd = r;"#,
		] {
			assert!(!detects::<Detector>(source), "{source}");
		}
	}
}
