import { build } from "esbuild";
import { writeFileSync } from "node:fs";
const { outputFiles } = await build({
	entryPoints: ["apps/playground/index.mjs"],
	write: false,
	bundle: true,
	format: "iife",
	minify: true,
});
writeFileSync(
	"apps/playground/index.html",
	`<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'"><title>Fox Dive · Detector playground</title>
<style>body{max-width:760px;margin:6vh auto;padding:20px;font:16px/1.5 system-ui;color:#24332e;background:#f5f7f3}textarea,pre{display:block;width:100%;box-sizing:border-box;border:1px solid #ccd5cc;border-radius:10px;padding:16px;background:white;white-space:pre-wrap;overflow-wrap:anywhere}textarea{height:180px}button{margin-top:12px;background:#18563e;color:white;padding:10px 16px;border:none;border-radius:8px;font:inherit;cursor:pointer}</style>
<h1>Detector playground</h1><p>Test markup against local page rules. Scripts stay inert and external resources are blocked.</p>
<label>HTML<textarea id="input">&lt;link rel="modulepreload" href="/_app/immutable/entry/start.js"&gt;</textarea></label><button>Inspect markup</button><pre aria-live="polite"></pre>
<script>${outputFiles[0].text}</script></html>`,
);
