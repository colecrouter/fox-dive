export type RecordVotes = { name: string; votes: Map<string, string> };
export const policies = [
	"full",
	"one-key",
	"observed-groups",
	"observed-keys",
	"shim",
	"none",
] as const;

/** Filter only the final votes. Original ownership, rejections and alias groups
 * must survive every experiment so a removal cannot free a key for reuse. */
export function subset(
	policy: (typeof policies)[number],
	records: RecordVotes[],
	observed: ReadonlySet<string>,
	shared: ReadonlySet<string>,
) {
	return records.map(({ name, votes }) => {
		const seen = new Set<string>();
		const used = new Set([...votes].filter(([key]) => observed.has(key)).map(([, fn]) => fn));
		const keep = [...votes].filter(([key, fn]) => {
			switch (policy) {
				case "one-key":
					if (seen.has(fn)) return false;
					seen.add(fn);
					return true;
				case "observed-groups":
					return used.has(fn);
				case "observed-keys":
					return observed.has(key);
				case "shim":
					return name !== "jszip" || !shared.has(fn);
				case "none":
					return false;
				case "full":
					return true;
			}
		});
		return { name, votes: new Map(keep) };
	});
}
