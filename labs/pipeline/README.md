# Full Oxc/WASM detector experiment

From the sandbox root, use Node 24, Rust 1.100.1 and the wasm32-unknown-unknown target. With a clean sandbox run `npm ci`, `npm run apps` and `node lab/timing.mjs` first. Then run

```sh
rustup target add wasm32-unknown-unknown
sh pipeline/build.sh
node pipeline/database.mjs
node pipeline/verify.mjs
node pipeline/bench.mjs
node pipeline/report.mjs
```

The offline database generator reuses the original reference builds and Acorn signatures. Both engines load that JSON. The Rust module parses each input as an ES module and walks Oxc's tree in Acorn-compatible order. It reuses one serialized token sequence for nested function bodies and hashes each body with SHA-256 truncated to 96 bits. Distinct features accumulate across chunks. All match counts, curated and hybrid rules, confidence labels and sample evidence are produced in WASM. The normal path returns only the 11 result records. The debug path additionally allows extraction of the complete feature sets for testing.

Verification compares merged strings, properties, function fingerprints and store shape directly against the JS extractor, then checks counts and decisions against the frozen round-two results. Sample ordering can vary because the sets use different iteration orders. See accuracy.json for differences and per-app results. Agreement on this corpus does not establish equivalence for arbitrary JavaScript or improve library attribution. In particular the experimental normalizer does not fully handle unpaired UTF-16 surrogates or every uncommon syntax form.

Warm timings exclude offline reference generation, database loading and file I/O. They include UTF-8 copying for Oxc, parsing, extraction, matching and decoding returned results. Both engines get one warmup pass, followed by three measured passes alternating order. Compute a median per app/build, then report median and nearest-rank p95 across builds. The first-use experiment takes the median of nine fresh processes per engine for the same 391,399-byte input. JavaScript imports and corpus files are loaded before the clock starts. Both pay for database loading and Oxc also pays for WASM instantiation. No worker startup, network or browser costs are included. The JS baseline uses Node crypto. The engines also differ in traversal and allocation strategy, so these measurements compare implementations, not just parsers.

The WASM interface expects trusted fixtures and a valid database. Use the JS wrapper for buffer sizing. The module retains linear memory across scans. It has no resource budget for adversarial input. Peak memory and browser performance remain unmeasured.

The recorded benchmark preceded a source formatting pass. A rebuild after formatting had the same uncompressed size, with a two-byte gzip difference. The verification script was rerun on the formatted build.
