import { reference } from "../lab/detect.mjs";
import { writeFileSync } from "node:fs";
const refs = await reference();
writeFileSync(
  new URL("db.json", import.meta.url),
  JSON.stringify(refs, (_, v) => (v instanceof Set ? [...v] : v)),
);
