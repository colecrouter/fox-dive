//! Compatibility scoring for the historical load/finish(false) benchmark API.
//! The shipping parser calls hashes() and shape_names() instead. Current
//! structural detectors are catalog modules compiled through native.rs.
use super::{Db, Features};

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
	pub(super) fn detect(&self, db: &Db) -> Vec<serde_json::Value> {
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
