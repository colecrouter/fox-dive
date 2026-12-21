import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

export const suites = ["ui", "services", "libraries"].flatMap((group) =>
  JSON.parse(readFileSync("blind/" + group + ".json")),
);
export const digest = createHash("sha256")
  .update(JSON.stringify(suites))
  .digest("hex");
