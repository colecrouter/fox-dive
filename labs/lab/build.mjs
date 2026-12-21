import TerserPlugin from "terser-webpack-plugin";
import { apps, component, entry, route } from "./apps.mjs";
import { build } from "esbuild";
import { build as vite } from "vite";
import webpack from "webpack";
import { minify } from "@swc/core";
import {
  mkdirSync,
  writeFileSync as write,
  readFileSync,
  readdirSync,
  rmSync,
} from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";
const tools = ["esbuild", "SWC", "Vite", "webpack"];
const read = (f) => readFileSync(f, "utf8");
const define = {
  "process.env.NODE_ENV": '"production"',
  ngDevMode: "false",
  __VUE_OPTIONS_API__: "true",
  __VUE_PROD_DEVTOOLS__: "false",
  __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: "false",
};
let failed = 0;
for (const [id, data, ui] of apps) {
  const dir = resolve("generated/apps", id),
    file = dir + "/main.mjs";
  mkdirSync(dir, { recursive: true });
  write(file, entry);
  write(dir + "/route.mjs", route(data, ui));
  write(dir + "/cart.mjs", component);
  for (const tool of tools) {
    const path = dir + "/" + tool;
    try {
      rmSync(path, { recursive: true, force: true });
      mkdirSync(path);
      if (tool === "Vite") {
        await vite({
          configFile: false,
          define,
          logLevel: "error",
          build: {
            outDir: path,
            emptyOutDir: false,
            target: "es2022",
            modulePreload: false,
            sourcemap: "hidden",
            rollupOptions: {
              input: file,
              output: {
                entryFileNames: "main.mjs",
                chunkFileNames: "[hash].mjs",
              },
            },
          },
        });
      } else if (tool === "webpack") {
        await new Promise((ok, fail) =>
          webpack(
            {
              mode: "production",
              optimization: {
                minimizer: [
                  new TerserPlugin({ parallel: false, extractComments: false }),
                ],
              },
              entry: file,
              devtool: "hidden-source-map",
              experiments: { outputModule: true },
              output: {
                module: true,
                path,
                filename: "main.mjs",
                chunkFilename: "[id].mjs",
                chunkLoading: "import",
                publicPath: "",
              },
              plugins: [new webpack.DefinePlugin(define)],
            },
            (e, r) =>
              e || r.hasErrors()
                ? fail(e || Error(r.toString({ all: false, errors: true })))
                : ok(),
          ),
        );
      } else {
        await build({
          entryPoints: [file],
          define,
          bundle: true,
          format: "esm",
          splitting: true,
          target: "es2022",
          minify: tool === "esbuild",
          legalComments: "none",
          sourcemap: "external",
          outdir: path,
          chunkNames: "[hash]",
          outExtension: { ".js": ".mjs" },
        });
        if (tool === "SWC")
          for (const f of readdirSync(path).filter((f) => f.endsWith(".mjs"))) {
            const result = await minify(read(path + "/" + f), {
              module: true,
              compress: true,
              mangle: true,
              ecma: 2022,
            });
            write(path + "/" + f, result.code);
          }
      }
      const files = readdirSync(path).filter((f) => f.endsWith(".mjs"));
      if (files.length < 2) throw Error("missing dynamic import");
      const run = spawnSync(
        process.execPath,
        ["lab/check.mjs", path + "/main.mjs"],
        { timeout: 20000, encoding: "utf8" },
      );
      if (run.status !== 0)
        throw Error(run.stderr.slice(-1100) || String(run.error));
      const sources = files.flatMap(
        (f) => JSON.parse(read(path + "/" + f + ".map")).sources,
      );
      const packages = [
        ...new Set(
          sources
            .map(
              (s) =>
                s
                  .split("node_modules/")
                  .at(-1)
                  .match(/^(@[^/]+\/)?[^/]+/)?.[0],
            )
            .filter(Boolean),
        ),
      ];
      write(path + "/ok.json", JSON.stringify({ files, packages }, null, 2));
      console.log("PASS", id, tool, files.length);
    } catch (e) {
      failed++;
      console.error("FAIL", id, tool, e.message.slice(-1200));
    }
  }
}
process.exitCode = failed ? 1 : 0;
