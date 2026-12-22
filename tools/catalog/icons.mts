import { createHash } from "node:crypto";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export function packageIcons(
	technologies: Record<string, { id: string; icon?: string }> | { id: string; icon?: string }[],
	source: string,
	output: string,
) {
	const icons: Record<string, string> = {};
	const seen = new Map<string, string>();
	let bytes = 0;
	for (const { id, icon } of Object.values(technologies)) {
		if (!icon) continue;
		const data = readFileSync(join(source, id[0], id, icon));
		const hash = createHash("sha256").update(data).digest("hex");
		if (!seen.has(hash)) {
			const path = "icons/" + id + "." + icon.split(".").at(-1);
			mkdirSync(join(output, "icons"), { recursive: true });
			writeFileSync(join(output, path), data);
			seen.set(hash, path);
			bytes += data.length;
			if (data.length > 5120) console.warn(id + " icon exceeds 5 KiB");
		}
		icons[id] = seen.get(hash)!;
	}
	return { icons, bytes, unique: seen.size };
}
