// Rebuild and compare every submitted inventory before measuring coverage.
import { execFileSync } from "node:child_process";
import { join } from "node:path";
function run(file: string, ...args: string[]) {
  execFileSync(process.execPath, [join(import.meta.dirname, file), ...args], { stdio: "inherit" });
}
run("inventory.test.mts");
run("module.test.mts");
run("replay.mts");
run("module-collect.mts", "--check");
run("module-collect.mts", "--axios", "--check");
run("validate.mts", ...process.argv.slice(2));
run("independent.mts");
