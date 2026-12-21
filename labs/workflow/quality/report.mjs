import { readFileSync } from "node:fs";
const rows = JSON.parse(readFileSync(0));
console.log(`# Full-index bundle audit

Each six-character block corresponds to one export, in the order shown. The first three builds use the newer version and the last three use the older one. Each triplet runs esbuild, esbuild plus SWC, then Rolldown. A plus means a product match. A minus means a miss with retained package code. A question mark means a miss without an attributed package body. Component counts require the exact detector ID. Product counts include related evidence. See [limitations](README.md).

| Entry | Fingerprint only | Versions | Exports | Component | Product | Builds |
| --- | --- | --- | --- | ---: | ---: | --- |`);
for (const r of rows)
  console.log(
    "| " +
      [
        r.id,
        r.only ? "yes" : "no",
        r.versions.join(", "),
        r.apis.join(", "),
        r.raw + "/" + r.n,
        r.hits + "/" + r.n,
        "`" + r.results.match(/.{6}/g).join(" ") + "`",
      ].join(" | ") +
      " |",
  );
