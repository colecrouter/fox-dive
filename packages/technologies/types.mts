/** Inputs shared by both loaders after Ajv validation. Runtime checks still enforce
 * mutually exclusive signal fields, allowed literals and cross-entry constraints. */
export type Check = {
	key: string;
	reason: string;
	specificity?: string;
	selector?: string;
	hosts?: string[];
	documentSubdomain?: string;
	probe?: Probe;
	runtime?: Runtime;
	responseHeader?:
		| { present: string }
		| { cacheChain: string }
		| { name: string; equals: string | string[]; allowVersion?: boolean; allowModules?: boolean };
	navigationProtocol?: string;
	serverTiming?: string[];
	sameOriginImages?: boolean;
	contains?: string;
	timingSuffixes?: string[];
	scriptSuffixes?: string[];
	scriptQuery?: Record<string, string>;
	tag?: string;
	path?: string;
	prefix?: string;
	customPropertyPrefix?: string;
	cssPatterns?: { selector: string; property: string; value: string }[];
	minimum?: number;
	initiator?: string | string[];
	package?: string;
	distributions?: string[];
	assets?: string[];
	files?: string[];
};
export type Entry = {
	id: string;
	name: string;
	layers: string[];
	functions: string[];
	checks: Check[];
	status?: string;
	statusReason?: string;
	website?: string;
	description?: string;
	icon?: string;
	javascript?: string[];
	library?: boolean;
	label?: string;
	kind?: string;
	review?: boolean;
	integratesWith?: string[];
	componentOf?: string;
	package?: string;
	productRuntimes?: Record<string, string>;
	fingerprintLevel?: "Probable";
	structuralReason?: string;
	requires?: string[];
	implies?: string[];
	excludes?: string[];
	combinations?: { allOf: string[]; specificity: string }[];
};

export type Probe = {
	comment?: {
		start: string;
		end?: string;
		paired?: boolean;
		nestedSiblings?: boolean;
		payload?: "name:index:key";
	};
	componentScript?: { type: string; extension: string; dataSrc?: boolean; inlineTag?: boolean };
	importMap?: string;
	importScripts?: string[];
	importScopes?: true;
	attributePrefixes?: string[];
	inlineAll?: string[];
	noscriptAll?: string[];
	inlineAny?: string[];
	classPrefix?: string;
	min?: number;
	max?: number;
	digit?: boolean;
	postForm?: { domain: string; path: string; field: string };
	cartForm?: boolean;
};
export type Runtime = {
	global?: string;
	path?: (string | { keyFrom: string })[];
	type?: string;
	equals?: unknown;
	startsWith?: string;
	requiresDocument?: string;
	element?: string[];
	elementPrefixes?: string[];
};
type Host = { key: string; tag?: string; path?: string; prefix?: string; initiator?: string };
type Packages = Record<string, Record<string, { key: string; files?: string[] }>>;
export type Plan = {
	selectors: Record<string, string>;
	hosts: Record<string, Host[]>;
	documentSubdomains?: Record<string, string>;
	paths: { key: string; contains: string }[];
	timingSuffixes?: {
		key: string;
		prefix: string;
		format: "hex16" | "hash13" | "hash8" | "component";
	}[];
	scriptSuffixes?: Record<string, { key: string; suffix: string; query?: [string, string][] }[]>;
	probes?: { key: string; probe: Probe }[];
	runtime?: { key: string; runtime: Runtime }[];
	responseHeaders?: ({ key: string } & NonNullable<Check["responseHeader"]>)[];
	navigationProtocols?: { key: string; protocol: string }[];
	serverTiming?: { key: string; names: string[] }[];
	css?: { key: string; customPropertyPrefix: string; minimum: number }[];
	shadowCSS?: string[];
	imagePaths?: { key: string; prefix: string }[];
	requests?: (Host & { hosts: string[] })[];
	cssPatterns?: Record<string, { key: string; property: string; value: string; minimum: number }[]>;
	cdns?: Record<string, { root: string; packages: Packages }>;
	sharedPackages?: Packages;
};
export type Rule = Pick<
	Entry,
	"name" | "kind" | "review" | "combinations" | "requires" | "implies" | "excludes"
> & { signals: Record<string, string>; reasons: Record<string, string> };
export type Technology = Pick<
	Entry,
	| "id"
	| "package"
	| "label"
	| "productRuntimes"
	| "fingerprintLevel"
	| "structuralReason"
	| "website"
	| "description"
	| "icon"
	| "layers"
	| "functions"
	| "library"
> & {
	relationships: Record<string, string[]>;
	observability: { page: Record<string, string[]>; javascript: string[] };
};
