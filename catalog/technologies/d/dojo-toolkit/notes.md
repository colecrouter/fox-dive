# Dojo Toolkit

Scope is the 1.x [parser](https://dojotoolkit.org/reference-guide/1.10/dojo/parser.html) and Toolkit, excluding modern Dojo.

- [dojo](https://ajax.googleapis.com/ajax/libs/dojo/1.14.1/dojo/dojo.js)
- [dojo10](https://ajax.googleapis.com/ajax/libs/dojo/1.10.4/dojo/dojo.js)
- [require](https://cdnjs.cloudflare.com/ajax/libs/require.js/2.3.6/require.min.js)

Serve these files separately as local dojo.js in fresh Chromium contexts. The two Google releases exposed major 1, declare and byId immediately, then dojo.byId accessed a plain element without parser attributes. RequireJS exposed none of the three. Renaming 1.14.1 to app.js broke loader initialization, so unconfigured renamed loaders can lose the global evidence. Avoid generic AMD signals. Full Dijit programmatic creation and asynchronous builds without legacy globals remain untested.

Rules and fixtures are original. Browser fixtures reduce the observed page state to isolate the collector. Third-party builds stayed outside the repository.

## Development comparison

Started 2026-12-27 at 23:54 UTC on 3316a8d. There was no existing ID or development set. The draft with resources matched 4/8 fixed positives. One iteration recovered 4 missing-rule cases for 8/8. All 4 controls stayed clear, with no regressions or added cases. The only secondary findings were expected delivery providers (cdnjs). These are development checks, including reduced browser states and simulated requests.

## Popup icon

The [Dojo website license](https://github.com/dojo/dojo-website/blob/5243a22491afcfd15ed1347da054ca923a7178a7/LICENSE.txt) excludes imagery. The DJ badge uses original path lettering under the project MIT license. It is an internal identifier, with no official brand artwork.
