#!/bin/sh
set -eu
cd "$(dirname "$0")"
export NEXT_TELEMETRY_DISABLED=1 ASTRO_TELEMETRY_DISABLED=1 NUXT_TELEMETRY_DISABLED=1
(cd next && ../node_modules/.bin/next build)
(cd astro && ../node_modules/.bin/astro build)
(cd nuxt && ../node_modules/.bin/nuxt generate)
