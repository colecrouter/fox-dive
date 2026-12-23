// Compact, diffable review table from the two detailed audit reports.
import { readFileSync as read } from "node:fs";
import assert from "node:assert/strict";
const [prod, dev] = process.argv.slice(2).map((f) => JSON.parse(read(f, "utf8")));
assert.equal(prod.scripts, dev.scripts);
assert.equal(prod.inputs, dev.inputs);
assert.equal(prod.packages.length, dev.packages.length);
console.log(
  "package,status,inventory_bytes,keys,traced,groups,max_groups_per_record,baseline_bytes,grouped_bytes,builds,baseline_hits,grouped_hits,staged_changes",
);
for (const [i, p] of dev.packages.entries()) {
  const shipping = prod.packages[i];
  assert.equal(shipping.id, p.id);
  const active = shipping.labels.length > 0;
  const row = active ? shipping : p;
  const sum = (key: string) => row.labels.reduce((n, l) => n + l[key], 0);
  const bytes = row.labels.reduce((n, l) => n + Buffer.byteLength(l.name) + 13 + l.keys * 12, 0);
  console.log(
    [
      row.package,
      active ? "shipping" : "experimental",
      row.bytes,
      sum("keys"),
      sum("kept"),
      sum("groups"),
      Math.max(...row.labels.map((l) => l.groups)),
      bytes,
      sum("bytes"),
      row.cases,
      row.shipping,
      row.group,
      row.stagedChanged,
    ].join(","),
  );
}
