#[no_mangle]
pub extern "C" fn reserve(size: usize) -> *mut u8 {
    Box::into_raw(vec![0u8; size].into_boxed_slice()) as *mut u8
}
// The harness owns one reusable input buffer for the module's lifetime.
#[no_mangle]
pub unsafe extern "C" fn analyze(ptr: *const u8, len: usize) -> usize {
    let s = std::str::from_utf8(std::slice::from_raw_parts(ptr, len)).unwrap();
    run(s)
}
#[cfg(feature = "oxc")]
fn run(s: &str) -> usize {
    let alloc = oxc_allocator::Allocator::default();
    let result = oxc_parser::Parser::new(&alloc, s, oxc_span::SourceType::mjs()).parse();
    std::hint::black_box(&result.program);
    result.diagnostics.len()
}
#[cfg(feature = "swc")]
fn run(s: &str) -> usize {
    use swc_common::BytePos;
    use swc_ecma_parser::{lexer::Lexer, Parser, StringInput, Syntax};
    let input = StringInput::new(s, BytePos(1), BytePos(1 + s.len() as u32));
    let mut p = Parser::new_from(Lexer::new(
        Syntax::Es(Default::default()),
        swc_ecma_ast::EsVersion::EsNext,
        input,
        None,
    ));
    let tree = p.parse_module();
    std::hint::black_box(&tree);
    p.take_errors().len() + usize::from(tree.is_err())
}
#[cfg(feature = "biome")]
fn run(s: &str) -> usize {
    let tree = biome_js_parser::parse_module(s, Default::default());
    std::hint::black_box(&tree);
    tree.diagnostics().len()
}
