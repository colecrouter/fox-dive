# JSZip

The [upstream package](https://github.com/Stuk/jszip) exposes a default constructor, a browser distribution and a minified browser distribution. Compare all three with standalone scheduling helpers, compression dependencies and competing ZIP code. See the [initial collision investigation](../../../../docs/validation-priorities.md#jszip-investigation).

A shared scheduling shim is weak evidence even when multiple functions agree. A .zip link, generic compression API or download button cannot identify a producer. Script URLs can be renamed, removed before inspection or self-hosted. A global constructor can be absent in a module or supplied by another script. This investigation tests package presence in supplied JavaScript without executing it.

## Selection and checks

Started 2026-12-23 23:23 UTC from `2443712`. There were no development cases. Freeze the seven [bundle recipes](evaluation.json) before editing selection. The default export, loadAsync and unminified browser entry all detected JSZip 3.10.2. The first two retain much of the same code. The default browser export already resolves to the minified distribution, so importing that file again was a duplicate. A direct internal object import needed a Node stream shim and was dropped. Standalone setimmediate 1.0.5 triggered JSZip. The immediate, pako 3.0.3 and fflate controls passed.

1. Excluding four scheduling groups retained 3/3 development hits and cleared the only error in four controls. The first independent batch then exposed another shared dependency. Both original and filtered indexes detected 4/4 positives but misidentified standalone pako 1.0.11 (1/4 false positives).
2. Restricting the bundled file to 28 archive functions cleared the disclosed compression error but dropped the JSZip 2.5.0 writer. Only one selected function, readLocalFiles, survived. Many of the earlier votes also occurred in pako.
3. Reviewed the constructor's clone implementation in both 2.5.0 and 3.10.2 under lib/index.js. Keeping its group alongside the archive reader restored the writer. A clone alone cannot pass the two-vote threshold. This old build sits at the threshold and may be sensitive to other transformations.

[Selection](javascript/selection.json) keeps 56 of 559 keys in 29 of 155 groups. Selected code covers archive entries, ZIP64 metadata, central directories, generation and streaming. The minified file also contains dependencies, so ownership of the file alone is insufficient. Keep the full source observations for collision review. Check qualified names again when updating the reference.

The final development run retained 3/3 positives (29, 16 and 29 distinct votes) with 0/4 false positives. Secondary hits stayed unchanged. The unminified distribution includes pako and also triggered localForage, which was subsequently traced to [shared Promise code](../../l/localforage/notes.md). Standalone pako and fflate identified themselves. The [utility replay](../../../../docs/validation-priorities.md#repeat-the-audit) retained 210 supported export pairs and 16/18 fixed positives with 0/18 errors. All four JSZip variants matched. Three standalone shim variants and four pako 1.0.11 distributions produced zero JSZip hits.

## Independent validation

An independent author froze labeled files before seeing predictions. The runner parsed each file separately with the original and candidate production indexes and recorded predictions before opening labels. No downloaded JavaScript ran in the detector. The SHA-256 values below identify each batch's ordered SHA256SUMS file. The samples themselves stay outside the repository.

- **First batch** (`94e36498ac6d4c941dbf0c04f4981684958e433fac27acbfa82c09d07ee85058`). JSZip 2.5.0 writer, 3.4.0 minified distribution, 3.10.1 reader and unminified distribution. Controls were fflate 0.8.2, jszip-utils 0.1.0, pako 1.0.11 inflate and @zip.js/zip.js 2.7.57. Browser bundles used esbuild 0.25.9. After tuning this is regression evidence only. Final replay scored 4/4 and 0/4.
- **Fresh second batch** (`cdb48e4ff53eca34d76387a8b83fb1622b60418b16e17fe0d1a8da911b7ced1b`). JSZip 2.6.1, 3.1.5 and 3.9.1 distributions plus 3.7.1 listing, 3.5.0 CRC checking and 3.9.1 DEFLATE writer builds with esbuild 0.25.10. Controls were pako 0.2.9, 1.0.6 and 2.1.0, zlibjs 0.3.1, UZIP 0.20201231.0 and lz-string 1.5.0. Both indexes detected 6/6. Only the original misidentified pako 1.0.6. The final selection scored 0/6 false positives.

These tests cover static bundle presence only. Missing or inaccessible scripts, custom compilation and untested releases remain gaps. The two original website artifacts have no independent package labels.
