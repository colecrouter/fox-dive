#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
npm ci --prefix ownership/consumers --legacy-peer-deps --ignore-scripts --no-audit --no-fund
mkdir -p generated/ownership
cd generated/ownership
npm pack --silent --ignore-scripts @effect/language-service@0.87.5 @polkadot/api@17.0.2
