# MathJax

Checked 2026-12-20. [Upstream release artifact](https://cdn.jsdelivr.net/npm/mathjax-full@3.2.2/js/output/chtml.js) identifies the class or element vocabulary. Also checks the [SVG renderer](https://cdn.jsdelivr.net/npm/mathjax-full@3.2.2/js/output/svg.js). MathJax 2 output is outside this rule. Server-rendered output can match.

This check inspects main-document markup. It cannot establish a JS bundle import, active execution or a version.

[Icon candidate](https://www.mathjax.org/favicon.ico) from the project site. Review rights before redistribution.

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 3/5 positives and 0/4 control matches. Compare v4 root and v3 es5 distributors with KaTeX and unowned local filenames. https://docs.mathjax.org/en/latest/web/start.html Existing component structures support rendered installations.

One iteration. On fixed inputs, 4/5 positives and 0/4 controls matched. On added inputs, 3/3 positives and 0/4 controls matched. No secondary matches. The remaining fixed miss has ambiguous attribution. An unowned ES5 filename can be copied. An intercepted browser load still matched after element removal. Timing buffer eviction can hide this evidence.
