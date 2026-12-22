import { execFileSync } from "node:child_process";
import { globSync } from "node:fs";

// Vite+ task arguments are passed directly to rustfmt, without shell globbing.
const sources = globSync("catalog/technologies/*/*/javascript/structural.rs").sort();
if (!sources.length) throw new Error("No structural detectors found");
execFileSync("rustfmt", ["--edition", "2021", "--check", ...sources], { stdio: "inherit" });
