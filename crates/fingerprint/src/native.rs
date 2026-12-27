// Reuse the parsed program. Resolve bindings only when an API family is present.
use oxc_ast::{ast::*, AstKind};
use oxc_ast_visit::Visit;
use oxc_semantic::{Semantic, SemanticBuilder, SymbolId};
use rustc_hash::FxHashMap;
type E<'a> = Expression<'a>;
type Id = Option<SymbolId>;
fn has_instance_methods(node: AstKind, names: &[&str]) -> bool {
	let AstKind::ClassBody(body) = node else {
		return false;
	};
	names.iter().all(|name| {
		body.body.iter().any(|element| {
			matches!(element, ClassElement::MethodDefinition(method)
				if method.kind == MethodDefinitionKind::Method && !method.r#static
					&& method.key.static_name().is_some_and(|key| key.as_str() == Some(*name)))
		})
	})
}
fn prop<'a>(o: &'a ObjectExpression<'a>, name: &str) -> Option<&'a E<'a>> {
	o.properties.iter().find_map(|p| match p {
		ObjectPropertyKind::ObjectProperty(p) if p.key.static_name()?.as_str() == Some(name) => {
			Some(&p.value)
		}
		_ => None,
	})
}
fn member<'a>(e: &'a E<'a>, k: &str) -> Option<&'a E<'a>> {
	if let E::StaticMemberExpression(m) = e {
		if m.property.name == k {
			return Some(&m.object);
		}
	}
	None
}
fn arg<'a>(c: &'a CallExpression<'a>) -> Option<&'a E<'a>> {
	c.arguments.first()?.as_expression()
}
fn param(e: &E) -> Id {
	let p = match e {
		E::FunctionExpression(f) => &f.params,
		E::ArrowFunctionExpression(f) => &f.params,
		_ => return None,
	};
	p.items
		.first()?
		.pattern
		.get_binding_identifier()?
		.symbol_id
		.get()
}
fn literal(e: &E, v: &str) -> bool {
	match e {
		E::StringLiteral(s) => s.value == v,
		E::TemplateLiteral(t) => {
			t.expressions.is_empty() && t.quasis[0].value.cooked.as_ref().is_some_and(|s| s == v)
		}
		_ => false,
	}
}
#[derive(Default)]
struct Facts<'a> {
	calls: Vec<&'a CallExpression<'a>>,
	writes: Vec<&'a AssignmentExpression<'a>>,
	ret: Option<&'a E<'a>>,
	wrap: bool,
}
impl<'a> Visit<'a> for Facts<'a> {
	fn enter_node(&mut self, n: AstKind<'a>) {
		match n {
			AstKind::CallExpression(c) => self.calls.push(c),
			AstKind::AssignmentExpression(a) => self.writes.push(a),
			AstKind::ReturnStatement(r) => self.ret = r.argument.as_ref(),
			AstKind::NewExpression(n) => {
				self.wrap |= n
					.arguments
					.iter()
					.any(|a| matches!(a, Argument::ThisExpression(_)))
			}
			_ => {}
		}
	}
}
fn facts<'a>(e: &'a E<'a>) -> Facts<'a> {
	let mut f = Facts::default();
	f.visit_expression(e);
	if let E::ArrowFunctionExpression(a) = e {
		if let Some(e) = a.body.as_expression() {
			f.ret = Some(e)
		}
	}
	f
}
struct Check<'s, 'a>(&'s Semantic<'a>);
impl<'s, 'a> Check<'s, 'a> {
	fn id(&self, e: &E) -> Id {
		self.reference(e.get_identifier_reference()?)
	}
	fn reference(&self, i: &IdentifierReference) -> Id {
		self.0
			.scoping()
			.get_reference(i.reference_id.get()?)
			.symbol_id()
	}
	fn global(&self, e: &E, n: &str) -> bool {
		matches!(e,E::Identifier(i) if i.name==n && self.reference(i).is_none())
	}
	fn init(&self, id: SymbolId) -> Option<&'a E<'a>> {
		if let AstKind::VariableDeclarator(d) = self.0.symbol_declaration(id).kind() {
			d.init.as_ref()
		} else {
			None
		}
	}
	fn resolve(&self, e: &'a E<'a>) -> &'a E<'a> {
		self.id(e).and_then(|v| self.init(v)).unwrap_or(e)
	}
}

use super::Features;

/// Cheap syntax gate for object APIs. Restrict this to literal keys, since
/// computed expressions may refer to unrelated bindings.
fn has_keys(n: AstKind, keys: [&str; 3]) -> bool {
	let AstKind::ObjectExpression(o) = n else {
		return false;
	};
	if o.properties.len() < keys.len() {
		return false;
	}
	let mut found = 0;
	for p in &o.properties {
		if let ObjectPropertyKind::ObjectProperty(p) = p {
			let name = match &p.key {
				PropertyKey::StaticIdentifier(k) => k.name.as_str(),
				PropertyKey::StaticStringLiteral(k) => k.value.as_str().unwrap_or_default(),
				_ => continue,
			};
			for (i, key) in keys.iter().enumerate() {
				if name == *key {
					found |= 1 << i
				}
			}
		}
	}
	found == 7
}

/// A detector instance lives for one program. Never carry binding IDs over
/// to another parse, even when several scripts contribute to the same scan.
trait Structural: Default {
	const NAME: &'static str;
	const LEGACY: u32 = 0;
	const SYNTAX_ONLY: bool = false;
	fn candidate(_n: AstKind) -> bool {
		false
	}
	fn inspect<'a>(&mut self, _check: &Check<'_, 'a>, _n: AstKind<'a>) -> bool {
		false
	}
	fn complete(&self) -> bool {
		false
	}
	fn aggregate(_features: &Features) -> bool {
		false
	}
}

// Expand concrete calls so the optimizer can fold trivial callbacks away.
// Multiple candidates still need just one semantic model per program.
macro_rules! registry {
    ($count:literal; $($module:ident: $i:literal => $metadata:literal,)*) => {
        #[derive(Clone, Copy)]
        pub struct Matches([bool; $count]);
        impl Default for Matches {
            fn default()->Self { Self([false; $count]) }
        }
        impl Matches {
            pub fn observe(&mut self, n: AstKind) {
                $( self.0[$i] |= $module::Detector::candidate(n); )*
            }
            pub fn legacy(&self, f: &Features) -> u32 {
                let mut bits = 0;
                $( if self.0[$i] || $module::Detector::aggregate(f) { bits |= $module::Detector::LEGACY; } )*
                bits
            }
            pub fn names(&self, f: &Features) -> Vec<&'static str> {
                let mut names = Vec::new();
                $( if self.0[$i] || $module::Detector::aggregate(f) {
                    names.push(($module::Detector::LEGACY, $module::Detector::NAME));
                } )*
                names.sort_unstable();
                names.into_iter().map(|(_, name)| name).collect()
            }
        }
        pub fn detect<'a>(program: &'a Program<'a>, mut gates: Matches, mut hits: Matches) -> Matches {
            $(
                if $module::Detector::SYNTAX_ONLY { hits.0[$i] |= gates.0[$i]; }
                gates.0[$i] &= !hits.0[$i];
            )*
            if !gates.0.contains(&true) { return hits }
            let semantic = SemanticBuilder::new().with_build_nodes(true).build(program).semantic;
            let check = Check(&semantic);
            $(let mut $module = $module::Detector::default();)*
            for node in semantic.nodes().iter() {
                $(
                    if gates.0[$i] && $module.inspect(&check, node.kind()) {
                        hits.0[$i] = true;
                        gates.0[$i] = false;
                    }
                )*
            }
            $(hits.0[$i] |= gates.0[$i] && $module.complete();)*
            hits
        }
        #[test]
        fn distinct_evidence_names() {
            let mut names = std::collections::HashSet::new();
            $(
                let name = $module::Detector::NAME;
                assert!(names.insert(name), "duplicate structural evidence {name}");
                let meta: serde_json::Value = serde_json::from_str(include_str!($metadata)).unwrap();
                // Existing hint flags are consumed separately in the parser.
                if !matches!(name, "memoHint" | "svelteEffects") {
                    assert_eq!(meta["name"], name, "mismatched structural label in {}", $metadata);
                    assert!(meta["structuralReason"].as_str().is_some_and(|s| !s.trim().is_empty()),
                        "missing structuralReason in {}", $metadata);
                }
            )*
        }
    }
}
include!(concat!(env!("OUT_DIR"), "/registry.rs"));

/// Exercise the same gates, parser and semantic checks used in WASM.
#[cfg(test)]
fn detects<D: Structural>(src: &str) -> bool {
	use super::{extract::Walker, Allocator, ParseOptions, Parser, SourceType};
	let alloc = Allocator::default();
	let result = Parser::new(&alloc, src, SourceType::mjs())
		.with_options(ParseOptions {
			preserve_parens: false,
			..Default::default()
		})
		.parse();
	assert!(result.diagnostics.is_empty(), "invalid JavaScript fixture");
	let mut walker = Walker::default();
	walker.visit_program(&result.program);
	detect(&result.program, walker.gates, walker.shapes)
		.names(&walker.obs)
		.contains(&D::NAME)
}
