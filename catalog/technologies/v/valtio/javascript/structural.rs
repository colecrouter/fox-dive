use super::*;

#[derive(Default)]
pub(super) struct Detector;

impl Structural for Detector {
	const NAME: &'static str = "Valtio";

	fn candidate(node: AstKind) -> bool {
		matches!(node, AstKind::ObjectExpression(o) if building_blocks(node) || o.properties.len() == 2
			&& method(o, "deleteProperty").is_some() && method(o, "set").is_some())
	}

	fn inspect<'a>(&mut self, check: &Check<'_, 'a>, node: AstKind<'a>) -> bool {
		let AstKind::ObjectExpression(o) = node else {
			return false;
		};
		building_blocks(node)
			|| Self::candidate(node)
				&& notifier(check, o, "deleteProperty", "delete", 3)
					.is_some_and(|id| notifier(check, o, "set", "set", 4) == Some(id))
	}
}

// The 3.x implementation declares these together in its proxy factory table.
fn building_blocks(node: AstKind) -> bool {
	matches!(node, AstKind::ObjectExpression(o) if o.properties.len() >= 16)
		&& has_keys(
			node,
			["initializeProxy", "proxyChild", "findRemovedIndices"],
		)
		&& has_keys(node, ["ensureVersion", "pushVersion", "createSnapshot"])
}

fn method<'a>(o: &'a ObjectExpression<'a>, key: &str) -> Option<&'a Function<'a>> {
	o.properties.iter().find_map(|p| match p {
		ObjectPropertyKind::MethodProperty(m) if m.key.static_name()?.as_str() == Some(key) => {
			Some(m.value.as_ref())
		}
		_ => None,
	})
}

// Older handlers emit a path tuple directly. Newer handlers share an optional
// operation factory. Check both bindings and each trap’s key and incoming value.
fn notifier<'a>(
	check: &Check<'_, 'a>,
	o: &'a ObjectExpression<'a>,
	trap: &str,
	op: &str,
	len: usize,
) -> Option<(SymbolId, Id)> {
	let handler = method(o, trap)?;
	let parameter = |index: usize| {
		handler
			.params
			.items
			.get(index)?
			.pattern
			.get_binding_identifier()?
			.symbol_id
			.get()
	};
	let key = parameter(1)?;
	let mut calls = Facts::default();
	if let Some(body) = &handler.body {
		calls.visit_function_body(body);
	}
	calls.calls.into_iter().find_map(|call| {
		let send = check.id(&call.callee)?;
		let factory = match arg(call)? {
			E::ArrayExpression(tuple) => {
				let parts = &tuple.elements;
				if parts.len() != len || !literal(parts[0].as_expression()?, op) {
					return None;
				}
				let E::ArrayExpression(path) = parts[1].as_expression()? else {
					return None;
				};
				if path.elements.len() != 1
					|| check.id(path.elements[0].as_expression()?) != Some(key)
				{
					return None;
				}
				if op == "set" && check.id(parts[2].as_expression()?) != Some(parameter(2)?) {
					return None;
				}
				None
			}
			expr => {
				let create = match expr {
					E::ChainExpression(chain) => match &chain.expression {
						ChainElement::CallExpression(c) => c,
						_ => return None,
					},
					E::ConditionalExpression(c) => match &c.alternate {
						E::CallExpression(c) => c,
						_ => return None,
					},
					_ => return None,
				};
				let args = &create.arguments;
				if args.len() != len
					|| !literal(arg(create)?, op)
					|| check.id(args[1].as_expression()?) != Some(key)
				{
					return None;
				}
				if op == "set" && check.id(args[2].as_expression()?) != Some(parameter(2)?) {
					return None;
				}
				Some(check.id(&create.callee)?)
			}
		};
		Some((send, factory))
	})
}

#[test]
fn valtio_traps_share_notifier_and_use_their_own_keys() {
	let handler = r#"function traps(send, other) {
		return {
			deleteProperty(obj, k) { send(["delete", [k], obj[k]]) },
			set(obj, k, v) { send(["set", [k], v, obj[k]]) }
		};
	}"#;
	assert!(detects::<Detector>(handler));
	assert!(!detects::<Detector>(
		&handler.replace("send([\"set", "other([\"set")
	));
	assert!(!detects::<Detector>(&handler.replace("[k], v", "[v], v")));
}

#[test]
fn valtio_operation_factory_is_shared() {
	let handler = r#"function traps(send, op, other) {
  return {
   deleteProperty(obj, k) { send(op?.("delete", k, obj[k])) },
   set(obj, k, v) { send(op?.("set", k, v, obj[k])) }
  };
 }"#;
	assert!(detects::<Detector>(handler));
	assert!(!detects::<Detector>(
		&handler.replace("op?.(\"set", "other?.(\"set")
	));
}

#[test]
fn valtio_factory_table_requires_versioning_and_child_tracking() {
	let table = "const ops = {createProxy, newProxy, initializeProxy, handler, canProxy, objectIs,
 proxyChild, addChild, removeChild, findRemovedIndices, notifyUpdate, pushVersion,
 visit, ensureVersion, addListener, createSnapshot};";
	assert!(detects::<Detector>(table));
	assert!(!detects::<Detector>(
		&table.replace("findRemovedIndices", "splice")
	));
}
