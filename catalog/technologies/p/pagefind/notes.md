# Pagefind

The [Component UI installation](https://pagefind.app/docs/search-ui/) and [search API](https://pagefind.app/docs/api/) identify the generated scripts in the default output directory. The [Default UI integration](https://github.com/Pagefind/pagefind/discussions/517) identifies the older generated UI script. The rule checks query-free declarations for these files. It makes no request and does not use authoring attributes such as `data-pagefind-body` as evidence of a browser search bundle.

TODO: evaluate generated index requests when the component is bundled, the path is customized, or the client is imported dynamically. A script declaration alone does not establish that an index was built or fetched.

## Popup icon

The documentation favicon is included unchanged. [Source artwork](https://github.com/pagefind/pagefind/blob/189c45f2c8544937d685aad71b0a5f3020f34f97/docs/static/meta/favicon-32x32.png) · [MIT credits](../../../../apps/extension/public/ICON-CREDITS.txt)
