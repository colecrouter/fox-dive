# Marko

Compare [Marko 5 serialization](https://unpkg.com/marko@5.44.1/src/node_modules/@internal/components-entry/index.js), [key and event metadata](https://unpkg.com/marko@5.44.1/src/runtime/html/helpers/data-marko.js) and [Marko 6](https://unpkg.com/marko@6.6.1/package.json).

Using @marko/compiler 5.47.0 with HTML output and optimization, a 5.44.1 stateful counter rendered only short M comments and an ordinary button before serialization. The comments are too short to identify safely. The default hydration queue and preserved component attributes give stronger evidence when emitted. A 6.6.1 counter using let and onClick emitted the tree walker, default runtime initialization and resume assignment in one script. A lone M, an ordinary tree walker and static HTML are ambiguous. A server-only rendering can have no client evidence. No fullstack parent follows from these markers.

Calling the 5.44.1 distribution’s getInitComponentsCode on the rendered output supplied the default $MC queue with component and type arrays. Its absence before serialization is an acquisition gap. The browser fixture isolates dynamically inserted metadata without the script.

Original rules and reduced fixtures. Third-party builds stayed outside the repository.

## Development comparison

Started 2026-12-27 at 23:54 UTC on 3316a8d. There was no existing ID or development set. The draft with initial page evidence matched 2/5 fixed positives. One iteration recovered 3 missing-rule cases for 5/5. All 4 controls stayed clear, with no regressions or added cases. There were no secondary findings. These are development checks, including reduced browser states.

An independent 5.44.1 client-only button updated after a click but remained undetected. A separate 6.6.0 serialized server response matched after review. This follow-up is outside the original blind sample. Neither plain HTML nor a successful click without framework-specific evidence warrants a match.

A fresh evaluator froze a harbor dues template with Marko 6.6.1 and compiler 5.47.0 before reading the detector. Its serialized output matched through the default resume queue alone. An escaped HTML control stayed clear. This independently exercises the same serialization mechanism as the development counter.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/marko.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.
