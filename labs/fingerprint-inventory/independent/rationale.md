# Independent Axios package presence check

Run `npm ci --ignore-scripts --no-audit --no-fund` and `npm run generate` with Node 26.15.0 and npm 11.21.3 on Linux x64. The generator uses only Node built-ins and the native esbuild executable. Keep node_modules, cases.json and provenance.json local. Never run the generated scripts or serve these historical dependencies.

The label means the supplied JavaScript retains Axios package code. It makes no claim about network activity or other chunks. The generator checks package ownership against lockfile names including aliases, requiring positive output bytes in esbuild metadata and ignoring disabled browser stubs. For published assets it records the entire file from the installed package. provenance.json lists contributing paths, bytes and output hashes. Two runs separated by a clean install yielded identical hashes.

Fifteen positives cover five versions, published builds and stripped browser bundles, including indirect inclusion and a deep import that keeps only part of the package. Thirteen controls cover unrelated clients, compatible replacements, familiar configuration and error handling, unused imports, and consumers whose Axios dependency stays external. Treat these as targeted challenges, without inferring prevalence, runtime use or site-level recall.
