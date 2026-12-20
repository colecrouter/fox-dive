mod extract;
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
impl Features {
    fn rule(&self, name: &str) -> bool {
        let has = |a: &[&str]| a.iter().all(|k| self.properties.contains(*k));
        let str = |s: &str| self.strings.contains(s);
        let two = |prefixes: &[&str]| {
            self.strings
                .iter()
                .filter(|s| prefixes.iter().any(|p| s.starts_with(p)))
                .nth(1)
                .is_some()
        };
        match name {
            "RxJS" => str("UnsubscriptionError") && has(&["unsubscribe", "_finalizers"]),
            "Effect" => two(&["effect/", "~effect/"]),
            "jQuery" => {
                has(&["jquery", "addBack"]) && str("jQuery requires a window with a document")
            }
            "Angular" => {
                has(&["ɵcmp", "ɵfac"])
                    || two(&[
                        "ngVersion",
                        "ngDevMode",
                        "ngInjectableDef",
                        "ngComponentDef",
                        "ngZone",
                        "ng-version",
                        "__ngContext__",
                    ])
            }
            "Vue" => {
                has(&["__v_isRef", "__v_isReactive"])
                    && (has(&["__vue_app__"]) || str("data-v-app"))
            }
            "Svelte" => two(&["https://svelte.dev/e/"]),
            "Solid" => {
                str("solid-proxy") && str("solid-track")
                    || str("solid.LiveSource") && str("solid.LiveResumeFrom")
            }
            "Query" => has(&["getQueryCache", "defaultQueryOptions", "setQueryData"]),
            "Zustand" => has(&["setState", "getState", "getInitialState", "subscribe"]),
            "MobX" => str("mobx administration") && has(&["mobxGuid"]),
            "Toolkit" => str("RTK_autoBatch") && has(&["caseReducers", "reducerPath"]),
            _ => false,
        }
    }
    fn detect(&self, db: &Db) -> Vec<serde_json::Value> {
        db.iter()
            .map(|(name, r)| {
                let strings: Vec<_> = self.strings.intersection(&r.strings).collect();
                let properties: Vec<_> = self.properties.intersection(&r.properties).collect();
                let functions: Vec<_> = self.functions.intersection(&r.functions).collect();
                let (s, p, f) = (strings.len(), properties.len(), functions.len());
                let automatic = f >= 2;
                let rule = self.rule(name);
                let initial = rule && (f >= 1 || s >= 2 || p >= 6) || f >= 5 && (s >= 2 || p >= 6);
                let high = initial
                    || name == "Zustand" && rule && self.store
                    || name == "Toolkit"
                        && self.strings.contains("rtk-slice-createasyncthunk")
                        && self.properties.contains("caseReducers")
                        && self.properties.contains("reducerPath")
                        && f >= 2;
                let confidence = if automatic {
                    "high"
                } else if high || rule {
                    "review"
                } else {
                    "none"
                };
                let evidence = [strings, properties, functions]
                    .map(|v| v.into_iter().take(5).collect::<Vec<_>>());
                serde_json::json!({
                    "name":name, "s":s, "p":p, "f":f,
                    "rule":rule, "automatic":automatic,
                    "initial":initial, "high":high,
                    "confidence":confidence, "evidence":evidence
                })
            })
            .collect()
    }
}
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
            s.walker.gates = 0;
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
    STATE.with_borrow(|s| {
        let f = &s.walker.obs;
        let effects = f.properties.contains("reactions")
            && (f.properties.contains("effects") || f.properties.contains("effect"))
            && f.strings
                .iter()
                .any(|x| x.contains("effect_update_depth_exceeded"))
            && (f.properties.contains("reaction")
                || f.strings.iter().any(|x| {
                    x.contains("state_unsafe_mutation") || x.contains("derived_references_self")
                }));
        s.walker.shapes | if effects { 32 } else { 0 }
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
