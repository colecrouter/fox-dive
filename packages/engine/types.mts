/** File indexes refer to the original script list, including skipped scripts. */
export type Signal = { key: string; channels: string[]; package?: string; input?: number };
export type Evidence = {
	name: string;
	level: string;
	why: string[];
	files: number[];
	kind?: string;
	matchLevel?: string;
	pageKeys?: string[];
	signals?: Signal[];
};
export type Finding = Evidence & {
	id: string;
	layers: string[];
	functions: string[];
	relationships: Record<string, string[]>;
	signals: Signal[];
	catalogVersion: string;
};
