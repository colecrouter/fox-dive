/** Receipts that let a checkout skip work whose inputs and outputs are unchanged.
 * A missing, unreadable or mismatched receipt always means rebuild. Receipts
 * describe one checkout and are never a shared cache. */
import { createHash } from "node:crypto";
import {
	existsSync,
	lstatSync,
	readFileSync,
	readdirSync,
	readlinkSync,
	renameSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";

const sha = (value: string | Buffer) => createHash("sha256").update(value).digest("hex");

/** Digest every name, mode and byte under a directory. Links are recorded, not
 * followed. A link that leaves the tree has unverifiable contents, so throw. */
export function treeDigest(root: string, ignore: (path: string) => boolean = () => false) {
	const hash = createHash("sha256");
	const visit = (dir: string) => {
		for (const name of readdirSync(dir).sort()) {
			const file = join(dir, name);
			const path = relative(root, file).split(sep).join("/");
			if (ignore(path)) continue;
			const stat = lstatSync(file);
			if (stat.isDirectory()) {
				hash.update(JSON.stringify(["directory", path]));
				visit(file);
			} else if (stat.isSymbolicLink()) {
				const target = readlinkSync(file);
				if (relative(root, resolve(dirname(file), target)).split(sep)[0] === "..")
					throw Error("Link leaves the verified tree: " + file);
				hash.update(JSON.stringify(["link", path, target]));
			} else if (stat.isFile()) {
				hash.update(JSON.stringify(["file", path, stat.mode & 0o777, sha(readFileSync(file))]));
			} else throw Error("Unsupported file type: " + file);
		}
	};
	visit(root);
	return hash.digest("hex");
}

function read(path: string): unknown {
	try {
		return JSON.parse(readFileSync(path, "utf8"));
	} catch {
		return undefined;
	}
}

function write(path: string, value: unknown) {
	const temporary = path + "." + process.pid + ".tmp";
	writeFileSync(temporary, JSON.stringify(value) + "\n");
	renameSync(temporary, path);
}

// npm ci empties node_modules, which also discards the previous receipt.
const installReceipt = ".fox-dive-install.json";

/** Everything that selects an installed tree, apart from the installed bytes. */
export function installKey(directory: string, environment: unknown) {
	return sha(
		JSON.stringify([
			["package.json", "package-lock.json", ".npmrc"].map((name) => {
				const file = join(directory, name);
				return existsSync(file) ? sha(readFileSync(file)) : null;
			}),
			resolve(directory),
			environment,
		]),
	);
}

export function installed(directory: string, key: string) {
	const modules = join(directory, "node_modules");
	try {
		// A linked tree belongs to someone else. Never accept it as this checkout's install.
		if (!lstatSync(modules).isDirectory()) return false;
		const receipt = read(join(modules, installReceipt)) as { key?: string; tree?: string };
		return (
			receipt?.key === key &&
			receipt.tree === treeDigest(modules, (path) => path === installReceipt)
		);
	} catch {
		return false;
	}
}

/** Clear the way for npm ci without writing through a link into another tree. */
export function prepareInstall(directory: string) {
	const modules = join(directory, "node_modules");
	const stat = lstatSync(modules, { throwIfNoEntry: false });
	if (stat?.isSymbolicLink()) rmSync(modules);
	else rmSync(join(modules, installReceipt), { force: true });
}

/** Call only after a successful install, with the key computed before it. */
export function recordInstall(directory: string, key: string) {
	const modules = join(directory, "node_modules");
	// A package without dependencies may leave no node_modules to reuse.
	if (!existsSync(modules)) return;
	try {
		const tree = treeDigest(modules, (path) => path === installReceipt);
		write(join(modules, installReceipt), { key, tree });
	} catch (cause) {
		console.warn("Install succeeded but cannot be reused: " + (cause as Error).message);
	}
}

export const scannerOutputs = ["dist/development", "dist/assets"].flatMap((dir) =>
	["engine.wasm", "catalog.bin", "signals.json", "provenance.json"].map((f) => dir + "/" + f),
);

/** Over-approximate the code behind the parser and both fingerprint packs. An
 * unrelated tool edit costs one rebuild. A missed input would ship stale bytes. */
export function scannerStageKey(root: string, facts: unknown) {
	const generated = (path: string) => /(^|\/)(node_modules|dist|target)(\/|$)/.test(path);
	const trees = ["crates", "packages", "tools", "catalog/schemas"].map((dir) =>
		treeDigest(join(root, dir), generated),
	);
	const files = [
		"Cargo.toml",
		"Cargo.lock",
		"package.json",
		"package-lock.json",
		".cargo/config",
		".cargo/config.toml",
	].map((name) => {
		const file = join(root, name);
		return existsSync(file) ? sha(readFileSync(file)) : null;
	});
	return sha(JSON.stringify([trees, files, resolve(root), facts]));
}

const stageReceipt = "dist/scanner-stage.json";
const outputDigests = (root: string) =>
	scannerOutputs.map((file) => {
		const path = join(root, file);
		if (!lstatSync(path).isFile()) throw Error("Not a regular file: " + path);
		return sha(readFileSync(path));
	});

export function scannerStageCurrent(root: string, key: string) {
	try {
		const receipt = read(join(root, stageReceipt)) as { key?: string; outputs?: string[] };
		return (
			receipt?.key === key &&
			JSON.stringify(receipt.outputs) === JSON.stringify(outputDigests(root))
		);
	} catch {
		return false;
	}
}

/** Remove before rebuilding so an interrupted build cannot leave a usable receipt. */
export function forgetScannerStage(root: string) {
	rmSync(join(root, stageReceipt), { force: true });
}

export function recordScannerStage(root: string, key: string) {
	write(join(root, stageReceipt), { key, outputs: outputDigests(root) });
}
