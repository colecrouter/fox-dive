#!/usr/bin/env node
// Resolve from the installed executable, regardless of the caller's working directory.
await import(new URL("../../dist/cli/index.mjs", import.meta.url).href);
