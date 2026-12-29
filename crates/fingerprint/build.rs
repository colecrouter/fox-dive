// Catalog sources implement a common detector API. Generate only wiring here.
// Sorted paths keep registration deterministic across filesystems.
use std::{
	env, fs,
	path::{Path, PathBuf},
};

fn directories(root: &Path) -> impl Iterator<Item = PathBuf> {
	fs::read_dir(root)
		.unwrap()
		.map(|d| d.unwrap().path())
		.filter(|d| d.is_dir())
}

fn main() {
	let root = Path::new(env!("CARGO_MANIFEST_DIR")).join("../../catalog/technologies");
	// The WASM driver supplies a change token for registry membership.
	// Direct Cargo invocations still need to discover newly added files.
	println!("cargo:rerun-if-env-changed=FOX_STRUCTURAL_FILES");
	if env::var_os("FOX_STRUCTURAL_FILES").is_none() {
		println!("cargo:rerun-if-changed={}", root.display());
	}
	if env::var_os("CARGO_FEATURE_NATIVE").is_none() {
		return;
	}
	println!("cargo:rerun-if-env-changed=FOX_SUPPORTED_STRUCTURAL");
	let supported = env::var("FOX_SUPPORTED_STRUCTURAL").ok();
	let mut files = directories(&root)
		.flat_map(|p| directories(&p))
		.filter(|p| {
			supported
				.as_ref()
				.is_none_or(|ids| ids.split(',').any(|id| p.ends_with(id)))
		})
		.map(|p| p.join("javascript/structural.rs"))
		.filter(|p| p.is_file())
		.collect::<Vec<_>>();
	files.sort();
	let mut modules = String::new();
	let mut registry = String::new();
	for (idx, file) in files.iter().enumerate() {
		modules.push_str(&format!("#[path = {:?}] mod detector{idx};\n", file));
		let metadata = file
			.parent()
			.unwrap()
			.parent()
			.unwrap()
			.join("technology.json");
		registry.push_str(&format!("detector{idx}: {idx} => {metadata:?},"));
	}
	fs::write(
		PathBuf::from(env::var_os("OUT_DIR").unwrap()).join("registry.rs"),
		format!("{modules}registry!({};{registry});", files.len()),
	)
	.unwrap();
}
