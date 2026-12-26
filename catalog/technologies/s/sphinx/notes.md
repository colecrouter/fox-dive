# Sphinx

The claim is Sphinx-generated HTML. The page tells us about a build step. Its theme and hosting provider are independent.

## Observations

- Sphinx 1.7.9 and 1.8.6 put the options script ID, URL-root attribute and generated path together in the basic layout. Versions 5.3.0, 6.2.1 and 7.1.2 register the ID and attribute in the HTML builder. The 5.3.0 Alabaster build emitted the classic script and a Docutils generator meta tag. [1.7.9 layout](https://github.com/sphinx-doc/sphinx/blob/v1.7.9/sphinx/themes/basic/layout.html) · [1.8.6 layout](https://github.com/sphinx-doc/sphinx/blob/v1.8.6/sphinx/themes/basic/layout.html) · [5.3.0 builder](https://github.com/sphinx-doc/sphinx/blob/v5.3.0/sphinx/builders/html/__init__.py) · [6.2.1 builder](https://github.com/sphinx-doc/sphinx/blob/v6.2.1/sphinx/builders/html/__init__.py) · [7.1.2 builder](https://github.com/sphinx-doc/sphinx/blob/v7.1.2/sphinx/builders/html/__init__.py)
- The 7.4.7, 9.1.1 and 9.2.0 builders register the options script and highlighting script without a generated ID. The 9.1.1 build put both scripts in the head for Alabaster and the Read the Docs theme. Furo put them near the end of the single-page HTML body. Nested Alabaster pages used two parent segments. The nested dirhtml variant used three. The Python standard library and Sphinx's own public docs both use these versioned assets. [7.4.7 builder](https://github.com/sphinx-doc/sphinx/blob/v7.4.7/sphinx/builders/html/__init__.py) · [9.1.1 builder](https://github.com/sphinx-doc/sphinx/blob/v9.1.1/sphinx/builders/html/__init__.py) · [9.2.0 builder](https://github.com/sphinx-doc/sphinx/blob/v9.2.0/sphinx/builders/html/__init__.py) · [Python docs](https://docs.python.org/3/library/) · [Sphinx docs](https://www.sphinx-doc.org/en/master/)
- The modern rule needs separate script declarations for the versioned options and highlighting assets. It anchors both filenames at generated relative paths from the root page through three parent segments. Single copied helpers, names in query strings, extra filename suffixes and matching filenames on an unrelated CDN stay below Probable.
- Docutils also produces reStructuredText HTML and its own generator meta tag. Pygments CSS, generic documentation classes, the RTD theme stylesheet, the hosting Addons markup and a mention of the Sphinx Search namesake were rejected as Sphinx evidence. Material for MkDocs stayed clear even when served with Read the Docs Addons. [Material for MkDocs on Read the Docs](https://test-builds.readthedocs.io/en/mkdocs-material/) · [Docutils HTML writer](https://docutils.sourceforge.io/docs/user/html.html)

## Local verification

The development checkout was at `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f`. Start recorded at 2026-12-26 06:32:42 UTC. The initial `vp run evaluate sphinx` reported an unknown ID. The first isolated rule used the older script ID with its attribute and filename.

Local builds used `sphinx-build -q -W -b html` with Sphinx 5.3.0 and 9.1.1 on an original two-page reStructuredText project. It also ran the 9.1.1 `singlehtml` builder with Furo 2025.12.19, the `dirhtml` builder with sphinx-rtd-theme 3.1.0, and `rst2html5` with Docutils 0.22.4. The builds used Python 3.12.3 and pinned pip installs. Sphinx 9.2.0 requires Python 3.13 or later, so its comparison is source-only.

The offline Chromium 161.0.8219.4 pilot ran the real local Sphinx assets and collected the drafts' page signals. Sphinx 5.3.0 installed its options object as an own window property during script loading. Sphinx 9.1.1 exposed a lexical constant instead, so reading the window descriptor cannot detect modern builds. The standalone Docutils control had neither. Resource Timing had script entries for the local builder assets. Those paths change with the document origin and have no stable vendor hostname. The fixtures are original minimal markup. [Legacy options template](https://github.com/sphinx-doc/sphinx/blob/v5.3.0/sphinx/themes/basic/static/documentation_options.js_t) · [Modern options template](https://github.com/sphinx-doc/sphinx/blob/v9.1.1/sphinx/themes/basic/static/documentation_options.js.jinja)

## Development comparison

The frozen rule found 2/6 positives and activated 0/10 controls. The four misses were missing rules for modern generated scripts. One iteration added the paired asset check and recovered all four misses. The fixed set finished at 6/6 positives and 0/10 false positives. The added Python docs example matched and the added Sphinx Search namesake stayed clear. The final total was 7/7 positives and 0/11 false positives. The focused catalog check passed four positive fixtures and nine controls. Two controls activated the highlighting hint alone, as expected for a copied helper. The first reasons were the legacy options tag or the paired modern script evidence. In full-page Chromium replays, the local Read the Docs theme also exposed Font Awesome, and the hosted MkDocs project reported MkDocs and Read the Docs.

Sphinx versions before the generated options tag can use inline configuration outside these rules. Customized themes can suppress or relocate the scripts. Rewritten absolute paths and versioned pages deeper than three parent segments are outside the modern selector. A copied complete Sphinx page can retain its build evidence on another service. Detectors for the builder and host can coexist.

## Combined catalog check

A documentation options script parked as plain text stays clear even when the ID, URL root and filename match.

The December 26, 2026 comparison against the 07:28 UTC freeze retained 7/7 positives with no matches on 11 fixed controls. The added control stayed clear.
