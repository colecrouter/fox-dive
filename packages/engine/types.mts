import type { Decision } from "./decision.mts";
import type { Observation } from "./observations.mts";
/** File indexes refer to the original script list, including skipped scripts. */
export type Signal = { key: string; channels: string[]; package?: string; input?: number };
export type Evidence = {
	name: string;
	decision: Decision;
	observations: Observation[];
	files: number[];
	pageKeys?: string[];
	signals?: Signal[];
};
export type Finding = Omit<Evidence, "pageKeys"> & {
	id: string;
	layers: string[];
	functions: string[];
	relationships: Record<string, string[]>;
	signals: Signal[];
	catalogVersion: string;
};
