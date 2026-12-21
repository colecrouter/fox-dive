// Give experiments private copies. Training must never rewrite release inputs.
import {copyFileSync,existsSync} from 'node:fs'
for(const [file,to] of Object.entries({'catalog.bin':'catalog/catalog.bin','compact.bin':'ownership/reselected.bin','signals.json':'native/signals.json'})){
 if(!existsSync(to))copyFileSync('../packages/fingerprints/data/'+file,to)
}
copyFileSync('../dist/assets/engine.wasm','native/engine.wasm')
