# Zustand

[Middleware](https://zustand.docs.pmnd.rs/reference/middlewares/persist) and [vanilla stores](https://zustand.docs.pmnd.rs/reference/apis/create-store) can ship independently. The root export missed a minified persist and createJSONStorage bundle. Added middleware, vanilla and React entry points and an additional create collision check. The new full index adds 108 base keys with no removals. All other packages, the compact index and runtime seeds stayed unchanged.

Development went from 2/3 to 3/3 positives in one training iteration. Redux, Jotai and Pinia controls stayed negative. Across 810 cached training, release and mixed samples no new two-key match appeared. A minimal hook may retain too little distinctive code. The generic names getState and subscribe alone are insufficient evidence. The cases in evaluation.json check retained exports, not use at runtime.
