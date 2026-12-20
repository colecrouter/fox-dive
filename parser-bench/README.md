# Parser comparison

From the sandbox root with Node 24 and the prior split builds available, install the Rust wasm32-unknown-unknown standard library and run:

```sh
rustup target add wasm32-unknown-unknown
sh parser-bench/build.sh
node parser-bench/run.mjs
node parser-bench/cold.mjs
```

The warm runner creates the minified Acorn module used by both tests. To rebuild missing inputs first run npm ci, npm run apps and node lab/timing.mjs. The cold runner uses nine fresh Node processes per parser, timing local module loading and first parse of the same median-sized app. The JS source is already in memory and Node startup is excluded. Filesystem caches may be warm. V8 can defer compilation until the first parse.

Each warm run cycles the parser order across builds, warms up with one pass, then measures three passes. Each sample parses every chunk of one application separately as an ES module. The reported median and p95 are across 128 per-app medians. WASM includes UTF-8 encoding into reusable linear memory, validation, parsing and tree destruction. Acorn works with strings and V8 manages garbage collection. No AST crosses the WASM boundary. The modules count diagnostics without checking AST equivalence. These are trusted local benchmark inputs only.

Sizes include the tiny Rust wrapper, stripped release code and thin LTO. No wasm-opt. SWC omits TypeScript and stacker features. Acorn is a minified, bundled ES module exporting parse. Gzip level 9 is a size proxy. No walker, detection, network, extension installation or worker initialization is included. The timing environment was Node 24.22.3 on an i7-12700K with Rust 1.100.1.
Run node parser-bench/report.mjs from the root to update the chart after both runs.
