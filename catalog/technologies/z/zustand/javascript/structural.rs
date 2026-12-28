// Match the published store factory's initialization, update and subscription
// relationships. A compatible three-method API alone is common in local stores.
use super::*;

#[derive(Default)]
pub(super) struct Detector;
impl Structural for Detector {
	const NAME: &'static str = "Zustand";
	const LEGACY: u32 = 4;
	fn candidate(n: AstKind) -> bool {
		has_keys(n, ["getState", "setState", "subscribe"])
	}
	fn inspect<'a>(&mut self, check: &Check<'_, 'a>, n: AstKind<'a>) -> bool {
		matches!(n, AstKind::VariableDeclarator(d) if matches(check, d).is_some())
	}
}

fn matches<'a>(check: &Check<'_, 'a>, d: &'a VariableDeclarator<'a>) -> Option<()> {
	let E::ObjectExpression(o) = d.init.as_ref()? else {
		return None;
	};
	let get = prop(o, "getState")?;
	let set = prop(o, "setState")?;
	let sub = check.resolve(prop(o, "subscribe")?);
	let api = d.id.get_binding_identifier()?.symbol_id.get()?;
	let state = returned_binding(check, get)?;
	let initial = initialization(check, state, [check.id(set)?, check.id(get)?, api])?;
	let has_initial_snapshot = prop(o, "getInitialState")
		.and_then(|getter| returned_binding(check, getter))
		.and_then(|id| check.init(id))
		.is_some_and(|e| {
			matches!(e, E::AssignmentExpression(a)
			if matches!(&a.right, E::CallExpression(c) if std::ptr::eq(&**c, initial)))
		});
	let destroy = if has_initial_snapshot {
		None
	} else {
		let destroy = check.resolve(prop(o, "destroy")?);
		let owner = match destroy {
			E::FunctionExpression(f) => f.node_id(),
			E::ArrowFunctionExpression(f) => f.node_id(),
			_ => return None,
		};
		Some((owner, facts(destroy).calls))
	};

	let listener = param(sub)?;
	let subscription = facts(sub);
	let set = check.resolve(set);
	let parameters = match set {
		E::ArrowFunctionExpression(f) => &f.params,
		E::FunctionExpression(f) => &f.params,
		_ => return None,
	};
	let replace = parameters
		.items
		.get(1)?
		.pattern
		.get_binding_identifier()?
		.symbol_id
		.get()?;
	let update = facts(set);
	let partial = param(set)?;
	let next = update
		.writes
		.iter()
		.find_map(|w| merged_update(check, w, &update.writes, state, partial, replace))?;
	if !update.calls.iter().any(|call| {
		member(&call.callee, "is").is_some_and(|e| check.global(e, "Object"))
			&& args_match(check, &call.arguments, [next, state])
	}) {
		return None;
	}

	update.calls.into_iter().find_map(|call| {
		let listeners = member(&call.callee, "forEach").and_then(|e| check.id(e))?;
		if !matches!(check.init(listeners), Some(E::NewExpression(n)) if check.global(&n.callee, "Set"))
			|| !["add", "delete"].into_iter().all(|key| {
				subscription.calls.iter().any(|c| {
					member(&c.callee, key).and_then(|e| check.id(e)) == Some(listeners)
						&& args_match(check, &c.arguments, [listener])
				})
			})
			|| !(has_initial_snapshot
				|| destroy.as_ref().is_some_and(|(owner, calls)| {
					calls.iter().any(|c| {
						member(&c.callee, "clear").and_then(|e| check.id(e)) == Some(listeners)
							&& c.arguments.is_empty()
							&& check
								.0
								.nodes()
								.ancestor_kinds(c.node_id())
								.find(|n| {
									matches!(
										n,
										AstKind::Function(_) | AstKind::ArrowFunctionExpression(_)
									)
								})
								.is_some_and(|n| n.node_id() == *owner)
					})
				})) {
			return None;
		}
		let callback = arg(call)?;
		let who = param(callback)?;
		facts(callback).calls.iter().find_map(|c| {
			let [current, previous] = c.arguments.as_slice() else {
				return None;
			};
			let previous = check.init(check.id(previous.as_expression()?)?)?;
			(check.id(&c.callee) == Some(who)
				&& check.id(current.as_expression()?) == Some(state)
				&& check.id(previous) == Some(state))
			.then_some(())
		})
	})
}

fn returned_binding<'a>(check: &Check<'_, 'a>, getter: &'a E<'a>) -> Id {
	let value = match check.resolve(getter) {
		E::ArrowFunctionExpression(f) => f
			.body
			.as_expression()
			.or_else(|| f.body.as_function_body().and_then(direct_return)),
		E::FunctionExpression(f) => f.body.as_ref().and_then(|b| direct_return(b)),
		_ => None,
	}?;
	check.id(value)
}

fn direct_return<'a>(body: &'a FunctionBody<'a>) -> Option<&'a E<'a>> {
	let Statement::ReturnStatement(ret) = body.statements.last()? else {
		return None;
	};
	ret.argument.as_ref()
}

fn args_match<const N: usize>(
	check: &Check<'_, '_>,
	args: &[Argument<'_>],
	bindings: [SymbolId; N],
) -> bool {
	args.iter()
		.map(|a| a.as_expression().and_then(|e| check.id(e)))
		.eq(bindings.map(Some))
}

fn initialization<'a>(
	check: &Check<'_, 'a>,
	state: SymbolId,
	api: [SymbolId; 3],
) -> Option<&'a CallExpression<'a>> {
	let scope = check.0.symbol_scope(state);
	if api.into_iter().any(|id| check.0.symbol_scope(id) != scope) {
		return None;
	}
	let factory_call = |value: &'a E<'a>| {
		let E::CallExpression(call) = value else {
			return None;
		};
		let initializer = check.id(&call.callee)?;
		(check.0.symbol_scope(initializer) == scope
			&& matches!(
				check.0.symbol_declaration(initializer).kind(),
				AstKind::FormalParameter(_)
			)
			&& args_match(check, &call.arguments, api))
		.then_some(&**call)
	};
	// Closure can fold the legacy state's assignment into its declaration.
	if let Some(call) = check.init(state).and_then(factory_call) {
		return Some(call);
	}
	check
		.0
		.symbol_references(state)
		.filter(|r| r.is_write())
		.find_map(|r| {
			let AstKind::AssignmentExpression(write) = check.0.nodes().parent_kind(r.node_id())
			else {
				return None;
			};
			(write.operator == AssignmentOperator::Assign)
				.then(|| factory_call(&write.right))
				.flatten()
		})
}

fn merged_update<'a>(
	check: &Check<'_, 'a>,
	write: &'a AssignmentExpression<'a>,
	writes: &[&'a AssignmentExpression<'a>],
	state: SymbolId,
	partial: SymbolId,
	replace: SymbolId,
) -> Id {
	if !matches!(&write.left, AssignmentTarget::AssignmentTargetIdentifier(i) if check.reference(i) == Some(state))
	{
		return None;
	}
	let E::ConditionalExpression(update) = &write.right else {
		return None;
	};
	let E::CallExpression(merge) = &update.alternate else {
		return None;
	};
	let next = check.id(&update.consequent)?;
	if !member(&merge.callee, "assign").is_some_and(|e| check.global(e, "Object"))
		|| !matches!(arg(merge), Some(E::ObjectExpression(o)) if o.properties.is_empty())
		|| !args_match(check, &merge.arguments[1..], [state, next])
		|| !replaces_non_objects(check, &update.test, replace, next)
	{
		return None;
	}
	// Some minifiers reuse the partial parameter instead of declaring next.
	let resolved = if next == partial {
		writes.iter().copied().take_while(|w| !std::ptr::eq(*w, write)).filter_map(|w| {
			(w.operator == AssignmentOperator::Assign
				&& matches!(&w.left, AssignmentTarget::AssignmentTargetIdentifier(i) if check.reference(i) == Some(partial)))
				.then_some(&w.right)
		}).last()?
	} else {
		check.init(next)?
	};
	let E::ConditionalExpression(value) = resolved else {
		return None;
	};
	let E::CallExpression(updater) = &value.consequent else {
		return None;
	};
	(check.id(&updater.callee) == Some(partial)
		&& args_match(check, &updater.arguments, [state])
		&& check.id(&value.alternate) == Some(partial))
	.then_some(next)
}

fn nullish_test(check: &Check<'_, '_>, test: &E, replace: SymbolId, nullish: bool) -> bool {
	let loose = if nullish {
		BinaryOperator::Equality
	} else {
		BinaryOperator::Inequality
	};
	let strict = if nullish {
		BinaryOperator::StrictEquality
	} else {
		BinaryOperator::StrictInequality
	};
	let logical = if nullish {
		LogicalOperator::Or
	} else {
		LogicalOperator::And
	};
	let null = |e: &E| matches!(e, E::NullLiteral(_));
	match test {
		E::LogicalExpression(e) if e.operator == logical => {
			matches!((compared_operand(check, &e.left, replace, strict), compared_operand(check, &e.right, replace, strict)),
				(Some(a), Some(b)) if (null(a) && undefined_value(check, b))
					|| (undefined_value(check, a) && null(b)))
		}
		e => compared_operand(check, e, replace, loose).is_some_and(|operand| null(operand)),
	}
}

fn undefined_value(check: &Check<'_, '_>, e: &E) -> bool {
	check.global(e, "undefined")
		|| matches!(e, E::UnaryExpression(v) if v.operator == UnaryOperator::Void
			&& matches!(&v.argument, E::NumericLiteral(n) if n.value == 0.0))
}

fn compared_operand<'a>(
	check: &Check<'_, '_>,
	e: &'a E<'a>,
	binding: SymbolId,
	op: BinaryOperator,
) -> Option<&'a E<'a>> {
	let E::BinaryExpression(b) = e else {
		return None;
	};
	if b.operator != op {
		return None;
	}
	if check.id(&b.left) == Some(binding) {
		Some(&b.right)
	} else if check.id(&b.right) == Some(binding) {
		Some(&b.left)
	} else {
		None
	}
}

fn type_of_next<'a>(check: &Check<'_, 'a>, e: &'a E<'a>, next: SymbolId) -> bool {
	let direct = |e: &E| {
		matches!(e, E::UnaryExpression(t) if t.operator == UnaryOperator::Typeof
		&& check.id(&t.argument) == Some(next))
	};
	let checks_undefined = |value: &E, undefined: &E| {
		(direct(value) && literal(undefined, "undefined"))
			|| (check.id(value) == Some(next) && undefined_value(check, undefined))
	};
	let (value, guarded) = match e {
		e if direct(e) => return true,
		E::ConditionalExpression(c)
			if literal(&c.consequent, "undefined")
				&& matches!(&c.test,
			E::BinaryExpression(b) if (matches!(b.operator, BinaryOperator::Equality | BinaryOperator::StrictEquality)
				&& (checks_undefined(&b.left, &b.right) || checks_undefined(&b.right, &b.left)))
				// esbuild shortens SWC's typeof-undefined guard to a string comparison.
				|| (b.operator == BinaryOperator::GreaterThan && direct(&b.left) && literal(&b.right, "u"))
				|| (b.operator == BinaryOperator::LessThan && direct(&b.right) && literal(&b.left, "u"))) =>
		{
			(&c.alternate, true)
		}
		e => (e, false),
	};
	if matches!(value, E::ConditionalExpression(c)
		if literal(&c.consequent, "symbol")
			&& direct(&c.alternate)
			&& inline_symbol_check(check, &c.test, next))
	{
		return true;
	}
	let E::CallExpression(call) = value else {
		return false;
	};
	if !args_match(check, &call.arguments, [next]) {
		return false;
	}
	let Some(id) = check.id(&call.callee) else {
		return guarded && swc_helper_member(check, &call.callee);
	};
	let result = match check.0.symbol_declaration(id).kind() {
		AstKind::Function(f) => f.body.as_ref().and_then(|b| direct_return(b)),
		_ => match check.init(id) {
			Some(E::FunctionExpression(f)) => f.body.as_ref().and_then(|b| direct_return(b)),
			Some(E::ArrowFunctionExpression(f)) => f
				.body
				.as_expression()
				.or_else(|| f.body.as_function_body().and_then(direct_return)),
			_ => None,
		},
	};
	let Some(result) = result else {
		return false;
	};
	let mut helper = TypeofHelper {
		check,
		parameter_typeof: false,
		symbol: false,
		symbol_result: false,
	};
	helper.visit_expression(result);
	helper.parameter_typeof && helper.symbol && helper.symbol_result
}

fn inline_symbol_check(check: &Check<'_, '_>, test: &E, next: SymbolId) -> bool {
	fn has_term(e: &E, matches: &impl Fn(&E) -> bool) -> bool {
		match e {
			E::LogicalExpression(e) if e.operator == LogicalOperator::And => {
				has_term(&e.left, matches) || has_term(&e.right, matches)
			}
			e => matches(e),
		}
	}
	let constructor = |value: &E, symbol: &E| {
		member(value, "constructor").and_then(|e| check.id(e)) == Some(next)
			&& check.global(symbol, "Symbol")
	};
	has_term(test, &|e| check.id(e) == Some(next))
		&& has_term(test, &|e| {
			matches!(e, E::BinaryExpression(b)
			if b.operator == BinaryOperator::StrictEquality
				&& (constructor(&b.left, &b.right) || constructor(&b.right, &b.left)))
		})
}

// Follow the guarded SWC namespace call to its helper import or bundle loader.
fn swc_helper_member<'a>(check: &Check<'_, 'a>, callee: &'a E<'a>) -> bool {
	let callee = match callee {
		E::SequenceExpression(e) => match e.expressions.as_slice() {
			[first, last] if matches!(first, E::NumericLiteral(n) if n.value == 0.0) => last,
			_ => return false,
		},
		e => e,
	};
	let Some(namespace) = member(callee, "_").and_then(|e| check.id(e)) else {
		return false;
	};
	let is_swc_typeof = |path: &str| {
		let package = path
			.rsplit_once("/node_modules/")
			.map_or(path, |(_, tail)| tail);
		matches!(
			package,
			"@swc/helpers/_/_type_of"
				| "@swc/helpers/esm/_type_of.js"
				| "@swc/helpers/cjs/_type_of.cjs"
		)
	};
	let declaration = check.0.symbol_declaration(namespace);
	if matches!(declaration.kind(), AstKind::ImportNamespaceSpecifier(_)) {
		return matches!(check.0.nodes().parent_kind(declaration.id()), AstKind::ImportDeclaration(d)
			if d.source.value.as_str().is_some_and(is_swc_typeof));
	}
	matches!(check.init(namespace), Some(E::CallExpression(load))
	if (check.global(&load.callee, "require") || check.id(&load.callee).is_some_and(|id|
		matches!(check.0.symbol_declaration(id).kind(), AstKind::FormalParameter(_))))
		&& load.arguments.len() == 1 && match arg(load) {
			Some(E::StringLiteral(s)) => s.value.as_str().is_some_and(is_swc_typeof),
			// Production bundlers can replace the path with a numeric module ID.
			// The caller has already checked the undefined guard.
			Some(E::NumericLiteral(_)) => true,
			_ => false,
		})
}

// Babel and SWC helpers preserve native typeof and special-case Symbol. Check
// their local implementation before treating a call as a type discriminator.
struct TypeofHelper<'c, 's, 'a> {
	check: &'c Check<'s, 'a>,
	parameter_typeof: bool,
	symbol: bool,
	symbol_result: bool,
}
impl<'a> Visit<'a> for TypeofHelper<'_, '_, 'a> {
	fn enter_node(&mut self, n: AstKind<'a>) {
		match n {
			AstKind::UnaryExpression(u) if u.operator == UnaryOperator::Typeof => {
				self.parameter_typeof |= self.check.id(&u.argument).is_some_and(|id| {
					matches!(
						self.check.0.symbol_declaration(id).kind(),
						AstKind::FormalParameter(_)
					)
				});
				self.symbol |= self.check.global(&u.argument, "Symbol");
			}
			AstKind::StringLiteral(s) => self.symbol_result |= s.value == "symbol",
			AstKind::TemplateLiteral(t) => {
				self.symbol_result |= t.expressions.is_empty()
					&& t.quasis[0]
						.value
						.cooked
						.as_ref()
						.is_some_and(|s| s == "symbol")
			}
			_ => {}
		}
	}
}

fn null_check(check: &Check<'_, '_>, e: &E, next: SymbolId) -> bool {
	match e {
		E::UnaryExpression(u) => {
			u.operator == UnaryOperator::LogicalNot && check.id(&u.argument) == Some(next)
		}
		e => [BinaryOperator::StrictEquality, BinaryOperator::Equality]
			.into_iter()
			.filter_map(|op| compared_operand(check, e, next, op))
			.any(|operand| matches!(operand, E::NullLiteral(_))),
	}
}

// The optional replacement argument overrides the default type check. The
// published builds use either nullish coalescing or a downlevel ternary.
fn replaces_non_objects<'a>(
	check: &Check<'_, 'a>,
	test: &'a E<'a>,
	replace: SymbolId,
	next: SymbolId,
) -> bool {
	let fallback = match test {
		E::LogicalExpression(e)
			if e.operator == LogicalOperator::Coalesce && check.id(&e.left) == Some(replace) =>
		{
			&e.right
		}
		E::ConditionalExpression(e)
			if check.id(&e.consequent) == Some(replace)
				&& nullish_test(check, &e.test, replace, false) =>
		{
			&e.alternate
		}
		E::ConditionalExpression(e)
			if check.id(&e.alternate) == Some(replace)
				&& nullish_test(check, &e.test, replace, true) =>
		{
			&e.consequent
		}
		_ => return false,
	};
	let type_check = match fallback {
		E::LogicalExpression(e)
			if e.operator == LogicalOperator::Or && null_check(check, &e.right, next) =>
		{
			&e.left
		}
		e => e,
	};
	let E::BinaryExpression(test) = type_check else {
		return false;
	};
	matches!(
		test.operator,
		BinaryOperator::Inequality | BinaryOperator::StrictInequality
	) && ((literal(&test.right, "object") && type_of_next(check, &test.left, next))
		|| (literal(&test.left, "object") && type_of_next(check, &test.right, next)))
}
