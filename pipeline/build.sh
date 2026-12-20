#!/bin/sh
set -eu
cd "$(dirname "$0")"
cargo build --locked --target wasm32-unknown-unknown --release
cp target/wasm32-unknown-unknown/release/fingerprint.wasm engine.wasm
