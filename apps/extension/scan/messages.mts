import type { Script } from "@fox-dive/browser/discover";
import type { Finding } from "../../../packages/engine/types.mts";

/** Script source and URLs stay in the worker once the popup submits a scan. */
export type ScanRequest = { scripts: Script[]; page: Record<string, boolean> };
export type ScanResult = {
	findings: Finding[];
	scripts: { label: string; error?: string; bytes: number }[];
	acquisition: number;
	analysis: number;
};
export type WorkerReply =
	| { preview: Finding[] }
	| { stage: string }
	| { error: string }
	| ScanResult;
