// Only transform the two reviewed, pinned inputs. No scripts or subresources.
import { JSDOM } from "jsdom";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";

for (const [name, digest] of Object.entries({
  codewithsadee: "ae156e35110d758dfd2916c0b02ddf5bbc357ca561069f1002199a5c54c6c9fc",
  yujisatojr: "2baacdc9adda385f31ebaf03e0b805debe20dfc251d744e7fddef233b178e250",
})) {
  const input = readFileSync(process.env.PAGES + "/" + name + ".html");
  assert.equal(createHash("sha256").update(input).digest("hex"), digest);
  const dom = new JSDOM(input);
  const doc = dom.window.document;
  for (const el of doc.querySelectorAll("script,iframe,link,style,base,meta[http-equiv]")) el.remove();
  for (const el of doc.querySelectorAll("*"))
    for (const attr of el.getAttributeNames())
      if (!["id", "class", "name", "content", "lang", "charset"].includes(attr)) el.removeAttribute(attr);
  const policy = doc.createElement("meta");
  policy.httpEquiv = "Content-Security-Policy";
  policy.content = "default-src 'none'; base-uri 'none'; form-action 'none'";
  doc.head.prepend(policy);
  writeFileSync(name + ".html", dom.serialize());
}
