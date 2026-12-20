#!/bin/sh
set -eu
cd "$(dirname "$0")/../pipeline"
cargo build --locked --features store-candidates --target wasm32-unknown-unknown --release
cp target/wasm32-unknown-unknown/release/fingerprint.wasm ../resilience/candidates.wasm
