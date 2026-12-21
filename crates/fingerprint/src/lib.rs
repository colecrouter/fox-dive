mod extract;
mod legacy;
#[cfg(feature = "native")]
mod native;
use rustc_hash::FxHashSet as Set;
use serde::{Deserialize, Serialize};
#[derive(Default, Deserialize, Serialize)]
struct Features {
	strings: Set<String>,
	properties: Set<String>,
	functions: Set<String>,
	#[serde(default)]
	store: bool,
}
use oxc_allocator::Allocator;
use oxc_ast_visit::Visit;
use oxc_parser::{ParseOptions, Parser};
use oxc_span::SourceType;
use std::{cell::RefCell, collections::BTreeMap};
type Db = BTreeMap<String, Features>;
#[derive(Default)]
struct State {
	input: Vec<u8>,
	out: Vec<u8>,
	walker: extract::Walker,
	db: Db,
}
thread_local!(static STATE:RefCell<State>=RefCell::default());
#[no_mangle]
pub extern "C" fn reserve(size: usize) -> *mut u8 {
	STATE.with_borrow_mut(|s| {
		if size > s.input.len() {
			s.input.resize(size, 0)
		}
		s.input.as_mut_ptr()
	})
}
#[no_mangle]
pub extern "C" fn load(len: usize) {
	STATE.with_borrow_mut(|s| s.db = serde_json::from_slice(&s.input[..len]).unwrap())
}
#[no_mangle]
pub extern "C" fn reset() {
	STATE.with_borrow_mut(|s| s.walker = Default::default())
}
#[no_mangle]
pub extern "C" fn chunk(len: usize) -> usize {
	STATE.with_borrow_mut(|s| {
		#[cfg(feature = "store-candidates")]
		s.walker.candidates.clear();
		let alloc = Allocator::default();
		let src = std::str::from_utf8(&s.input[..len]).unwrap();
		let result = Parser::new(&alloc, src, SourceType::mjs())
			.with_options(ParseOptions {
				preserve_parens: false,
				..Default::default()
			})
			.parse();
		if !result.diagnostics.is_empty() {
			return result.diagnostics.len();
		}
		#[cfg(feature = "native")]
		{
			s.walker.gates = Default::default();
		}
		s.walker.visit_program(&result.program);
		#[cfg(feature = "native")]
		{
			s.walker.shapes = native::detect(&result.program, s.walker.gates, s.walker.shapes);
		}
		0
	})
}
#[no_mangle]
pub extern "C" fn finish(debug: bool) -> usize {
	STATE.with_borrow_mut(|s| {
		s.out = if debug {
			serde_json::to_vec(&s.walker.obs)
		} else {
			serde_json::to_vec(&s.walker.obs.detect(&s.db))
		}
		.unwrap();
		s.out.len()
	})
}
#[no_mangle]
pub extern "C" fn output() -> *const u8 {
	STATE.with_borrow(|s| s.out.as_ptr())
}

// UTF-8 offsets refer to the most recently submitted chunk. Consume these
// before the next call that could grow or reset the input buffer.
#[cfg(feature = "store-candidates")]
#[no_mangle]
pub extern "C" fn candidates() -> usize {
	STATE.with_borrow_mut(|s| {
		if s.walker.candidates.is_empty() {
			return 0;
		}
		s.out = serde_json::to_vec(&s.walker.candidates).unwrap();
		s.out.len()
	})
}
#[cfg(feature = "native")]
#[no_mangle]
pub extern "C" fn shapes() -> u32 {
	STATE.with_borrow(|s| s.walker.shapes.legacy(&s.walker.obs))
}

// Name-based evidence has no bit-width limit. Older consumers can keep
// querying the original six flags through shapes().
#[cfg(feature = "native")]
#[no_mangle]
pub extern "C" fn shape_names() -> usize {
	STATE.with_borrow_mut(|s| {
		s.out = serde_json::to_vec(&s.walker.shapes.names(&s.walker.obs)).unwrap();
		s.out.len()
	})
}
#[cfg(feature = "native")]
#[no_mangle]
pub extern "C" fn hashes() -> usize {
	STATE.with_borrow_mut(|s| {
		s.out = serde_json::to_vec(&s.walker.obs.functions).unwrap();
		s.out.len()
	})
}
