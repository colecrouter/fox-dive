#!/bin/sh
set -eu
cd "$(dirname "$0")/../.."
cargo build --locked --release --target wasm32-unknown-unknown --features store-candidates
cp "${CARGO_TARGET_DIR:-target}/wasm32-unknown-unknown/release/fingerprint.wasm" labs/resilience/candidates.wasm
