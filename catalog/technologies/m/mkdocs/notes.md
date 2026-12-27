# MkDocs

Checked 2026-12-20. [Public deployment](https://squidfunk.github.io/mkdocs-material/) declared `mkdocs-1.6.1, mkdocs-material-9.8.2` in a generator meta tag. The deployment revision is unknown. Customized themes can remove or replace the declaration. This identifies generated output without inferring an active runtime. The [Material template](https://github.com/squidfunk/mkdocs-material/blob/9.6.10/src/templates/base.html) emits this prefix. The [default template](https://github.com/mkdocs/mkdocs/blob/1.6.1/mkdocs/themes/mkdocs/base.html) has a version comment instead. The original generator-only rule missed the default homepage.

Popup icon fallback. Check the project favicon’s reuse terms. The Material for MkDocs mark represents a separate theme. [Review source](https://www.mkdocs.org/img/favicon.ico).

## Phase 4.5 development, 2026-12-21

Started at 17:13 UTC. Fixed 2/4 positives, 0/5 control matches. Compare the build timestamp comment across versions and themes. Reject generic footer text and search script filenames shared across sites. https://github.com/mkdocs/mkdocs

One iteration. Fixed 3/4 positives, 0/5 false positives. Added 2/2 positives, 0/3 false positives. No regressions. Generic search paths and modal markup remain ambiguous. Comments can be stripped or copied. Development cases only.
