// Replay the independently labelled set in a disposable install. Fixture JS is only parsed.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readFileSync as read, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { engine } from "../../packages/parser/index.mts";
import { context } from "./module-plan.mts";
import { digest, pack, root, wasm } from "./inventory.mts";
import { scanner } from "./scan.mts";
const selection = context("axios");
const builds = selection.loadModules();
const { votes } = selection.modulePlan(builds);
const payload = pack(votes, "axios");
// Frozen before opening the independent cases. Future versions should compare
// against this run as development data and use fresh cases for blind claims.
assert.equal(digest(payload), "d57ab7ec2190648d4b86dbfa8ada7a13d71cc50faa16a8aa92a56d1d12b0a9b4");
const scan = await scanner(payload);
assert(wasm.equals(read("dist/extension/engine.wasm")));
const production = await engine(
  wasm,
  read("dist/extension/db.bin"),
  JSON.parse(read("dist/extension/signals.json", "utf8")),
);
const folder = join(root, "independent");
const cwd = mkdtempSync(join(tmpdir(), "fox-independent-"));
try {
  for (const f of ["package.json", "package-lock.json", "generate.mjs"])
    copyFileSync(join(folder, f), join(cwd, f));
  execFileSync("npm", ["ci", "--ignore-scripts", "--no-audit", "--no-fund", "--prefer-offline"], {
    cwd,
  });
  execFileSync(process.execPath, ["generate.mjs"], { cwd });
  for (const line of read(join(folder, "checksums"), "utf8").trim().split("\n")) {
    const [expected, file] = line.split(/\s+/);
    assert.equal(digest(read(join(cwd, file))), expected, "Changed " + file);
  }
  const cases: { id: string; expected: boolean; js: string }[] = JSON.parse(
    read(join(cwd, "cases.json"), "utf8"),
  );
  const results = cases.map(({ id, expected, js }) => {
    let shippingKeys = 0;
    const shipping = production([js], (pkg: string) => {
      if (pkg === "axios") shippingKeys++;
    }).hits.includes("axios");
    const { votes, matched } = scan([js]);
    return { id, expected, shipping, shippingKeys, matched, votes };
  });
  console.table(results);
  assert.deepEqual(
    results.filter((r) => r.expected && !r.matched).map((r) => r.id),
    ["archive", "parallel"],
  );
  assert(
    results.every((r) => r.matched === r.shipping),
    "Changed shipping comparison",
  );
  assert(
    results.every((r) => r.expected || (!r.votes && !r.shippingKeys)),
    "Control activated",
  );
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
