use archrules::{all_except, any_of, rule, Crate};
use std::sync::LazyLock;

static PARSER: LazyLock<Crate> = LazyLock::new(|| Crate::load(env!("CARGO_MANIFEST_DIR")).unwrap());

#[test]
fn parser_modules_are_acyclic() {
	rule("parser modules are acyclic")
		.modules(all_except(["crate"]))
		.must_be_acyclic_between(any_of(["crate::*"]))
		.except_in_test_code()
		.check(&PARSER);
}

#[test]
fn only_native_uses_semantic_analysis() {
	rule("only native uses semantic analysis")
		.modules(all_except(["crate::native::**"]))
		.must_not_use(any_of(["oxc_semantic"]))
		.because(
			"The extraction pass runs before candidate gates decide whether to build semantics.",
		)
		.check(&PARSER);
}

#[test]
fn parser_does_no_host_io() {
	rule("the parser does no host I/O")
		.modules(any_of(["crate::**"]))
		.must_not_use(any_of(["std::fs", "std::net", "std::process"]))
		.except_in_test_code()
		.because("The WASM host supplies the input bytes.")
		.check(&PARSER);
}
