// Rspack 1 can use webpack-compatible queue and script names. Its runtime
// identity and version getter must belong to the same loader binding.
use super::*;

const SCRIPT_MARKER: &str = "data-rspack";

#[derive(Default)]
pub(super) struct Detector {
	reads: bool,
	writes: bool,
	scripts: rustc_hash::FxHashSet<SymbolId>,
	identities: FxHashMap<SymbolId, u8>,
}

const VERSION: u8 = 1;
const IDENTITY: u8 = 2;

impl Structural for Detector {
	const NAME: &'static str = "Rspack";

	fn candidate(node: AstKind) -> bool {
		match node {
			AstKind::CallExpression(call) => {
				member(&call.callee, "setAttribute").is_some()
					&& arg(call).is_some_and(|name| literal(name, SCRIPT_MARKER))
			}
			AstKind::AssignmentExpression(assignment) => {
				chunk_queue(assignment).is_some()
					|| matches!(runtime_field(assignment), Some((_, IDENTITY)))
			}
			_ => false,
		}
	}

	fn inspect<'a>(&mut self, check: &Check<'_, 'a>, node: AstKind<'a>) -> bool {
		let call = match node {
			AstKind::AssignmentExpression(assignment) => {
				// The minifier can put the assignment inside a property write,
				// e.g. (s = document.createElement("script")).timeout = 120.
				if let AssignmentTarget::AssignmentTargetIdentifier(target) = &assignment.left {
					if let Some(id) = check.reference(target) {
						if assignment.operator == AssignmentOperator::Assign
							&& creates_script(check, &assignment.right)
						{
							self.scripts.insert(id);
						} else {
							self.scripts.remove(&id);
						}
					}
					return false;
				}
				if let Some((receiver, flag)) = runtime_field(assignment) {
					if let Some(id) = check.id(receiver) {
						let flags = self.identities.entry(id).or_default();
						*flags |= flag;
						return *flags == (VERSION | IDENTITY);
					}
				}
				return chunk_queue(assignment).is_some_and(|(target, existing)| {
					check.global(target, "self") && check.global(existing, "self")
				});
			}
			AstKind::CallExpression(call) => call,
			_ => return false,
		};
		let Some(name) = arg(call) else {
			return false;
		};
		if literal(name, SCRIPT_MARKER) {
			self.reads |= member(&call.callee, "getAttribute").is_some();
			self.writes |= call.arguments.len() == 2
				&& member(&call.callee, "setAttribute")
					.and_then(|receiver| check.id(receiver))
					.is_some_and(|id| {
						self.scripts.contains(&id)
							|| (!check.0.scoping().symbol_is_mutated(id)
								&& check
									.init(id)
									.is_some_and(|init| creates_script(check, init)))
					});
		}
		self.reads && self.writes
	}
}

fn creates_script(check: &Check<'_, '_>, value: &E) -> bool {
	matches!(value, E::CallExpression(call)
		if member(&call.callee, "createElement").is_some_and(|base| check.global(base, "document"))
		&& arg(call).is_some_and(|name| literal(name, "script")))
}

fn runtime_field<'a>(assignment: &'a AssignmentExpression<'a>) -> Option<(&'a E<'a>, u8)> {
	if assignment.operator != AssignmentOperator::Assign {
		return None;
	}
	let target = assignment.left.as_member_expression()?;
	let flag = match (target.static_property_name()?.as_str()?, &assignment.right) {
		("rv", E::ArrowFunctionExpression(_) | E::FunctionExpression(_)) => VERSION,
		("ruid", E::StringLiteral(value)) => {
			let version = value.value.as_str()?.strip_prefix("bundler=rspack@")?;
			let mut parts = version.split('.');
			if !(0..3).all(|_| {
				parts
					.next()
					.is_some_and(|s| !s.is_empty() && s.bytes().all(|c| c.is_ascii_digit()))
			}) || parts.next().is_some()
			{
				return None;
			}
			IDENTITY
		}
		_ => return None,
	};
	Some((target.object(), flag))
}

fn chunk_queue<'a>(assignment: &'a AssignmentExpression<'a>) -> Option<(&'a E<'a>, &'a E<'a>)> {
	if assignment.operator != AssignmentOperator::Assign {
		return None;
	}
	let target = assignment.left.as_member_expression()?;
	let name = target.static_property_name()?;
	if !name.starts_with("rspackChunk") {
		return None;
	}
	let E::LogicalExpression(fallback) = &assignment.right else {
		return None;
	};
	if fallback.operator != LogicalOperator::Or
		|| !matches!(&fallback.right, E::ArrayExpression(array) if array.elements.is_empty())
	{
		return None;
	}
	let existing = fallback.left.as_member_expression()?;
	(existing.static_property_name()? == name).then_some((target.object(), existing.object()))
}

#[cfg(test)]
mod tests {
	use super::super::detects;
	use super::Detector;

	#[test]
	fn requires_a_branded_runtime_and_its_own_version_getter() {
		let runtime =
			r#"function load(){} load.rv=()=>"1.3.15";load.ruid="bundler=rspack@1.3.15";"#;
		assert!(detects::<Detector>(runtime));
		for source in [
			runtime.replace("load.rv", "other.rv"),
			runtime.replace("load.rv", "load.version"),
			runtime.replace("@1.3.15", "@"),
			runtime.replace("@1.3.15", "@1.3.15.extra"),
			runtime.replace("rspack", "webpack"),
		] {
			assert!(!detects::<Detector>(&source), "{source}");
		}
	}

	#[test]
	fn distinguishes_rspack_queue_from_webpack_and_unrelated_globals() {
		assert!(detects::<Detector>(
			r#"const q = self["rspackChunkshop"] = self.rspackChunkshop || []"#,
		));
		for source in [
			"self.webpackChunk = self.webpackChunk || []",
			"self.rspackChunk = self.unrelated || []",
			"const self = {}; self.rspackChunk = self.rspackChunk || []",
			"self.rspackChunk = []",
		] {
			assert!(!detects::<Detector>(source), "{source}");
		}
	}

	#[test]
	fn distinguishes_branded_loader_from_webpack_and_generic_markup() {
		let loader = r#"function load(old, key) {
			if (old.getAttribute("data-rspack") === key) return old;
			let next = document.createElement("script");
			next.setAttribute("data-rspack", key);
			return next;
		}"#;
		assert!(detects::<Detector>(loader));
		assert!(detects::<Detector>(&loader.replace(
			"let next = document.createElement(\"script\");",
			"let next; (next = document.createElement(\"script\")).timeout = 120;"
		)));
		assert!(!detects::<Detector>(
			&loader.replace("next.setAttribute", "old.setAttribute")
		));
		assert!(!detects::<Detector>(
			&loader.replace("next.setAttribute", "next = old; next.setAttribute")
		));
		assert!(!detects::<Detector>(
			&loader.replace("data-rspack", "data-webpack")
		));
		assert!(!detects::<Detector>(
			&loader.replace("\"script\"", "\"div\"")
		));
		assert!(!detects::<Detector>(
			r#"document.createElement("script").setAttribute("data-rspack", key)"#,
		));
	}
}
