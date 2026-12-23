// Rebuild and compare every submitted inventory before measuring coverage.
import { execFileSync } from "node:child_process";
import { join } from "node:path";
for (const file of [
  "inventory.test.mts",
  "module.test.mts",
  "replay.mts",
  "module-collect.mts",
  "validate.mts",
]) {
  const args =
    file === "validate.mts"
      ? process.argv.slice(2)
      : file === "module-collect.mts"
        ? ["--check"]
        : [];
  execFileSync(process.execPath, [join(import.meta.dirname, file), ...args], { stdio: "inherit" });
}
