# Zustand

[Middleware](https://zustand.docs.pmnd.rs/reference/middlewares/persist) and [vanilla stores](https://zustand.docs.pmnd.rs/reference/apis/create-store) can ship independently. The root export missed a minified persist and createJSONStorage bundle. Added middleware, vanilla and React entry points and an additional create collision check. The new full index adds 108 base keys with no removals. All other packages, the compact index and runtime seeds stayed unchanged.

Development went from 2/3 to 3/3 positives in one training iteration. Redux, Jotai and Pinia controls stayed negative. Across 810 cached training, release and mixed samples no new two-key match appeared. A minimal hook may retain too little distinctive code. The generic names getState and subscribe alone are insufficient evidence. The cases in evaluation.json check retained exports, not use at runtime.

## Popup icon

[Source artwork](https://github.com/pmndrs/zustand/blob/6fd8b3920fcfeab8d3b977db40e548ff66e5264b/examples/demo/public/favicon.ico). Copyright (c) 2019 Paul Henschel. [MIT](https://github.com/pmndrs/zustand/blob/6fd8b3920fcfeab8d3b977db40e548ff66e5264b/LICENSE). Rendered the project favicon as a 40 px PNG. See the [packaged credits](../../../../apps/extension/public/ICON-CREDITS.txt).
