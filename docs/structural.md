# Structural JavaScript detection

A structural detector answers questions about code that a property list or reference hash alone cannot resolve. For example, [RxJS](../catalog/technologies/r/rxjs/javascript/structural.rs) checks whether three prototype methods belong to the same constructor. Minification can rename that binding without changing this relationship.

## Source and discovery

Each technology may supply one `javascript/structural.rs` module. The [Cargo build script](../crates/fingerprint/build.rs) discovers these modules, sorts paths and generates the registry in Cargo's output directory. Rust code here is compiled into the trusted analyzer. Review it as executable code. The analyzer parses the page's JavaScript without running it.

The module exports a default-constructible `pub(super) struct Detector` implementing [Structural](../crates/fingerprint/src/native.rs). For ordinary matches, `NAME` equals the technology's internal `name` in `technology.json`. Its `structuralReason` describes the evidence for the user. The registry test checks both metadata and uniqueness. No numeric ID or central import is required.

## Analysis lifecycle

1. The [Oxc walker](../crates/fingerprint/src/extract.rs) calls `candidate(AstKind)` during its existing postorder pass. A cheap gate such as a distinctive literal keeps unrelated scripts out of semantic analysis. It must admit every intended positive. A gate can occur later in the source than the structure it enables.
2. A detector with `SYNTAX_ONLY` finishes at the gate. For pending gated checks the registry builds one shared semantic model per program. Each detector receives a fresh state and `inspect(&mut self, &Check, AstKind)` calls. Returning true records a match and stops calls to that detector for this program. If the decision requires state across nodes, `complete(&self)` runs after traversal. Symbol IDs are local to the program.
3. Matched names accumulate until the scan resets. `aggregate(&Features)` can use strings and properties across the supplied chunks. The [Svelte check](../catalog/technologies/s/svelte/javascript/structural.rs) uses this path. Aggregation cannot prove two values share a lexical binding.
4. [The parser adapter](../packages/parser/index.mts) reads the JSON array from the WASM `shape_names()` output. Ordinary names become structural evidence for scoring. Two historical flags have special handling. Svelte's `svelteEffects` is a separate signal. Solid's `memoHint` uses `SYNTAX_ONLY` to skip semantic resolution and requires independent runtime evidence before review. The old `shapes()` bitmask and `LEGACY` constants retain compatibility with six original flags.

The default trait methods return false. A detector using only aggregate features needs no gate. An ordinary semantic check with no gate receives no nodes.

## Shared analysis helpers

| Helper | Meaning |
| --- | --- |
| `has_instance_methods` | Require all named instance methods in one class body, as in CKEditor and ProseMirror |
| `has_keys`, `prop` | Cheap three-key object gate and static property lookup |
| `member`, `arg`, `param` | Static member receiver, first argument expression, first parameter's binding |
| `literal` | String or expression-free template literal |
| `Check::id`, `reference`, `global` | Resolve symbol identity or verify an unshadowed global |
| `Check::init`, `resolve` | Variable initializer and one-step alias resolution |
| `facts` | Calls, assignments, last return expression and constructor wrapping within a subtree |

The helpers are intentionally shallow. Subtree facts may include nested functions. Check binding identity when shadowing matters. [Effect](../catalog/technologies/e/effect/javascript/structural.rs) illustrates a gated object check. [Zustand](../catalog/technologies/z/zustand/javascript/structural.rs) connects state updates and listener notifications through resolved symbols.

## Verification

A module can include local Rust tests with `detects::<Detector>(source)`. The [Solid example](../catalog/technologies/s/solid/javascript/structural.rs) includes a near miss. The [parser tests](../packages/parser/parser.test.mts) also exercise WASM, binding substitutions and reset behavior.

```sh
cargo test --locked --features native
rustfmt --edition 2021 --check catalog/technologies/*/*/javascript/structural.rs
vp run build
vp test run packages/parser/parser.test.mts
```

These checks establish the specified behavior on known examples. Independent application samples are still necessary to estimate how often bundlers preserve the structure. The legacy benchmark API in [legacy.rs](../crates/fingerprint/src/legacy.rs) scores historical feature snapshots separately from the production shape registry.
