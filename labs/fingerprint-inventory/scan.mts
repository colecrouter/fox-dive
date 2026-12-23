import { engine } from "../../packages/parser/index.mjs";
import { wasm } from "./inventory.mts";
import assert from "node:assert/strict";

export async function scanner(bytes: Buffer) {
  const n = bytes.readUInt32LE(10);
  assert.equal(bytes.length, 18 + 13 * n);
  const groups = new Map<string, number>();
  for (let i = 0; i < n; i++)
    groups.set(bytes.toString("hex", 14 + i * 12, 26 + i * 12), bytes[18 + 12 * n + i]);
  const scan = await engine(wasm, bytes.subarray(0, 18 + 12 * n), []);
  return (chunks: string[]) => {
    const found = new Set<number>();
    const { hits } = scan(chunks, (name: string, key: string) => {
      if (name === "redux") found.add(groups.get(key)!);
    });
    return { legacy: hits.includes("redux"), votes: found.size, matched: found.size >= 2 };
  };
}
