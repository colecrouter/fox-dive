#!/bin/sh
set -eu
cd "$(dirname "$0")"
if [ "$#" -eq 0 ]; then set -- oxc swc biome; fi
for f do
  cargo build --locked --target wasm32-unknown-unknown --release --features "$f"
  cp target/wasm32-unknown-unknown/release/parsebench.wasm "$f.wasm"
done
