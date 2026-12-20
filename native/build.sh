#!/bin/sh
set -eu
cd "$(dirname "$0")/../pipeline"
cargo build --locked --target wasm32-unknown-unknown --release --features native
cp target/wasm32-unknown-unknown/release/fingerprint.wasm ../native/engine.wasm
