# Full-index bundle audit

Each six-character block corresponds to one export, in the order shown. The first three builds use the newer version and the last three use the older one. Each triplet runs esbuild, esbuild plus SWC, then Rolldown. A plus means a product match. A minus means a miss with retained package code. A question mark means a miss without an attributed package body. Component counts require the exact detector ID. Product counts include related evidence. See [limitations](README.md).

| Entry | Fingerprint only | Versions | Exports | Component | Product | Builds |
| --- | --- | --- | --- | ---: | ---: | --- |
| ajv | yes | 8.20.0, 8.18.0 | default | 6/6 | 6/6 | `++++++` |
| angular | no | 22.3.4, 22.2.7 | computed, signal | 12/12 | 12/12 | `++++++ ++++++` |
| animejs | yes | 5.1.0, 5.0.1 | createTimeline, animate | 12/12 | 12/12 | `++++++ ++++++` |
| axios | yes | 1.22.0, 1.21.1 | Axios, default | 12/12 | 12/12 | `++++++ ++++++` |
| big-js | yes | 7.0.1, 7.0.0 | default | 6/6 | 6/6 | `++++++` |
| bugsnag-js | yes | 9.1.0, 9.0.0 | default | 0/6 | 6/6 | `++++++` |
| canvas-confetti | yes | 1.9.4, 1.8.0 | default | 6/6 | 6/6 | `++++++` |
| chroma-js | yes | 3.3.0, 3.2.0 | default | 6/6 | 6/6 | `++++++` |
| classnames | yes | 2.5.1, 2.4.0 | default | 4/6 | 4/6 | `++-++-` |
| clsx | yes | 2.1.1, 2.0.1 | default, clsx | 8/12 | 8/12 | `++-++- ++-++-` |
| core-js | yes | 3.52.0, 3.51.0 | default | 6/6 | 6/6 | `++++++` |
| culori | yes | 4.0.2, 4.0.1 | formatHex, converter | 12/12 | 12/12 | `++++++ ++++++` |
| d3-array | yes | 3.2.5, 3.1.6 | extent, mean | 6/12 | 6/12 | `+++--- +++---` |
| d3-color | yes | 3.1.1, 3.0.1 | hsl, rgb | 12/12 | 12/12 | `++++++ ++++++` |
| d3-ease | yes | 3.0.2, 3.0.1 | easeBounce, easeLinear | 6/12 | 6/12 | `+++--- +++---` |
| d3-format | yes | 3.1.3, 3.0.1 | formatPrefix, format | 12/12 | 12/12 | `++++++ ++++++` |
| d3-interpolate | yes | 3.0.2, 3.0.1 | interpolateRgb, interpolate | 10/12 | 12/12 | `++++++ ++++++` |
| d3-path | yes | 3.1.1, 3.0.1 | path | 3/6 | 3/6 | `+++---` |
| d3-scale | yes | 4.0.3, 4.0.2 | scaleBand, scaleLinear | 12/12 | 12/12 | `++++++ ++++++` |
| d3-selection | yes | 3.0.1, 3.0.0 | selectAll, select | 12/12 | 12/12 | `++++++ ++++++` |
| d3-shape | yes | 3.2.1, 3.1.0 | arc, line | 12/12 | 12/12 | `++++++ ++++++` |
| d3-time | yes | 3.1.1, 3.0.0 | timeWeek, timeDay | 11/12 | 11/12 | `++++++ +++++-` |
| date-fns | yes | 4.4.0, 4.3.0 | differenceInDays, format | 10/12 | 10/12 | `++-++- ++++++` |
| dayjs | yes | 1.11.23, 1.10.8 | default | 6/6 | 6/6 | `++++++` |
| decimal-js | yes | 10.6.0, 10.5.0 | default | 6/6 | 6/6 | `++++++` |
| dexie | yes | 4.4.7, 4.3.0 | default | 6/6 | 6/6 | `++++++` |
| dompurify | yes | 3.5.1, 3.4.18 | default | 6/6 | 6/6 | `++++++` |
| effect | no | 4.2.1, 4.1.7 | Schema, Effect | 12/12 | 12/12 | `++++++ ++++++` |
| eventemitter3 | yes | 5.0.4, 5.0.3 | default | 6/6 | 6/6 | `++++++` |
| events | yes | 3.3.0, 3.2.0 | default | 6/6 | 6/6 | `++++++` |
| fast-deep-equal | yes | 3.1.3, 3.0.1 | default | 4/6 | 4/6 | `++-++-` |
| fast-xml-parser | yes | 5.12.1, 5.11.2 | XMLBuilder, XMLParser | 6/12 | 6/12 | `------ ++++++` |
| fflate | yes | 0.8.4, 0.7.5 | unzipSync, zipSync | 12/12 | 12/12 | `++++++ ++++++` |
| floating-ui-core | yes | 1.8.1, 1.7.5 | flip, computePosition | 2/12 | 2/12 | `+----- +-----` |
| floating-ui-dom | yes | 1.8.1, 1.7.6 | autoUpdate, computePosition | 11/12 | 11/12 | `++++-+ ++++++` |
| formik | yes | 2.4.9, 2.3.3 | useFormik, Formik | 12/12 | 12/12 | `++++++ ++++++` |
| gl-matrix | yes | 3.4.4, 3.3.0 | vec3, mat4 | 12/12 | 12/12 | `++++++ ++++++` |
| gsap | yes | 3.15.1, 3.14.2 | gsap | 6/6 | 6/6 | `++++++` |
| highlight-js | yes | 11.13.0, 11.12.0 | default | 6/6 | 6/6 | `++++++` |
| htm | yes | 3.1.1, 3.0.4 | default | 4/6 | 4/6 | `++-++-` |
| idb | yes | 8.0.4, 8.0.3 | deleteDB, openDB | 12/12 | 12/12 | `++++++ ++++++` |
| immer | yes | 11.2.15, 11.1.23 | createDraft, produce | 12/12 | 12/12 | `++++++ ++++++` |
| joi | yes | 18.3.2, 18.2.9 | default | 6/6 | 6/6 | `++++++` |
| jotai | yes | 3.1.0, 3.0.2 | useAtom, atom | 6/12 | 6/12 | `++++++ ------` |
| jquery | no | 4.1.0, 4.0.0 | default | 6/6 | 6/6 | `++++++` |
| jszip | yes | 3.10.2, 3.9.1 | default | 6/6 | 6/6 | `++++++` |
| ky | yes | 2.3.0, 2.2.0 | default | 6/6 | 6/6 | `++++++` |
| lit | yes | 3.3.3, 3.2.1 | LitElement, html | 0/12 | 12/12 | `++++++ ++++++` |
| lit-element | yes | 4.2.2, 4.1.1 | LitElement | 0/6 | 6/6 | `++++++` |
| lit-html | yes | 3.3.3, 3.2.1 | render, html | 12/12 | 12/12 | `++++++ ++++++` |
| localforage | yes | 1.10.0, 1.9.0 | default | 6/6 | 6/6 | `++++++` |
| lodash-es | yes | 4.18.1, 4.17.23 | cloneDeep, debounce | 0/12 | 0/12 | `------ ------` |
| luxon | yes | 3.7.2, 3.6.1 | Duration, DateTime | 12/12 | 12/12 | `++++++ ++++++` |
| markdown-it | yes | 15.1.1, 15.0.3 | default | 6/6 | 6/6 | `++++++` |
| marked | yes | 18.4.2, 18.3.0 | Lexer, marked | 12/12 | 12/12 | `++++++ ++++++` |
| mitt | yes | 3.0.1, 3.0.0 | default | 4/6 | 4/6 | `++-++-` |
| mobx | yes | 7.1.8, 7.0.6 | autorun, observable | 12/12 | 12/12 | `++++++ ++++++` |
| moment | yes | 2.31.0, 2.30.1 | default | 6/6 | 6/6 | `++++++` |
| motion | yes | 15.0.3, 15.0.2 | spring, animate | 0/12 | 12/12 | `++++++ ++++++` |
| msgpackr | yes | 2.1.4, 2.0.6 | unpack, pack | 12/12 | 12/12 | `++++++ ++++++` |
| nanoid | yes | 6.0.2, 6.0.1 | customAlphabet, nanoid | 2/12 | 2/12 | `++---- ------` |
| numeral | yes | 2.0.6, 2.0.5 | default | 6/6 | 6/6 | `++++++` |
| pako | yes | 3.0.3, 3.0.2 | inflate, deflate | 12/12 | 12/12 | `++++++ ++++++` |
| papaparse | yes | 5.7.2, 5.6.1 | default | 6/6 | 6/6 | `++++++` |
| pinia | yes | 4.1.1, 4.0.3 | defineStore, createPinia | 12/12 | 12/12 | `++++++ ++++++` |
| preact | yes | 11.3.0, 11.2.0 | createContext, render | 12/12 | 12/12 | `++++++ ++++++` |
| preact-signals | yes | 2.12.0, 2.11.4 | useSignal, signal | 12/12 | 12/12 | `++++++ ++++++` |
| preact-signals-core | yes | 1.15.0, 1.14.5 | computed, signal | 12/12 | 12/12 | `++++++ ++++++` |
| prismjs | yes | 1.30.0, 1.29.0 | default | 6/6 | 6/6 | `++++++` |
| qs | yes | 6.17.2, 6.16.3 | stringify, parse | 12/12 | 12/12 | `++++++ ++++++` |
| ramda | yes | 0.32.0, 0.31.3 | groupBy, pipe | 12/12 | 12/12 | `++++++ ++++++` |
| react | no | 19.3.1, 19.2.9 | createElement, useState | 8/12 | 8/12 | `++-++- ++-++-` |
| react-dom | yes | 19.3.1, 19.2.9 | flushSync, createPortal | 8/12 | 8/12 | `++-++- ++-++-` |
| react-hook-form | yes | 7.94.0, 7.93.0 | Controller, useForm | 12/12 | 12/12 | `++++++ ++++++` |
| react-redux | yes | 9.3.2, 9.2.0 | useSelector, Provider | 9/12 | 9/12 | `+++--- ++++++` |
| react-router | yes | 8.5.5, 8.4.0 | Link, createBrowserRouter | 12/12 | 12/12 | `++++++ ++++++` |
| redux | yes | 5.0.1, 5.0.0 | combineReducers, createStore | 10/12 | 10/12 | `++-++- ++++++` |
| redux-thunk | yes | 3.1.0, 3.0.1 | withExtraArgument, thunk | 0/12 | 0/12 | `------ ------` |
| redux-toolkit | no | 2.16.0, 2.15.0 | configureStore, createSlice | 12/12 | 12/12 | `++++++ ++++++` |
| reselect | yes | 5.3.0, 5.2.0 | lruMemoize, createSelector | 8/12 | 8/12 | `++++++ ++----` |
| rxjs | no | 7.8.2, 7.7.0 | Subject, of | 12/12 | 12/12 | `++++++ ++++++` |
| sanitize-html | yes | 2.19.0, 2.18.2 | default | 6/6 | 6/6 | `++++++` |
| sentry-browser | no | 11.28.0, 11.27.0 | browserTracingIntegration, init | 12/12 | 12/12 | `++++++ ++++++` |
| solid | no | 2.0.5, 2.0.4 | createSignal, createMemo | 2/12 | 2/12 | `------ +--+--` |
| superjson | yes | 2.2.7, 2.1.0 | parse, stringify | 6/12 | 6/12 | `+++--- +++---` |
| svelte | no | 5.62.0, 5.61.1 | onMount, mount | 12/12 | 12/12 | `++++++ ++++++` |
| swr | yes | 2.5.1, 2.4.2 | mutate, default | 12/12 | 12/12 | `++++++ ++++++` |
| tailwind-merge | yes | 3.7.3, 3.6.0 | extendTailwindMerge, twMerge | 12/12 | 12/12 | `++++++ ++++++` |
| tanstack-query | yes | 5.108.9, 5.107.2 | QueryObserver, QueryClient | 12/12 | 12/12 | `++++++ ++++++` |
| tanstack-react-query | yes | 5.108.9, 5.107.2 | useMutation, useQuery | 4/12 | 12/12 | `++++++ ++++++` |
| three | yes | 0.187.0, 0.186.1 | Vector3, Mesh | 12/12 | 12/12 | `++++++ ++++++` |
| uuid | yes | 14.0.3, 14.0.2 | v7, v4 | 8/12 | 8/12 | `++++++ +--+--` |
| valibot | yes | 1.6.0, 1.5.0 | safeParse, object | 4/12 | 4/12 | `+--+-- +--+--` |
| vue | no | 3.5.48, 3.4.38 | ref, createApp | 10/12 | 10/12 | `++?++? ++++++` |
| vueuse-core | yes | 15.1.0, 15.0.0 | useStorage, useMouse | 12/12 | 12/12 | `++++++ ++++++` |
| xstate | yes | 5.33.5, 5.32.6 | createActor, createMachine | 12/12 | 12/12 | `++++++ ++++++` |
| yaml | yes | 2.9.1, 2.8.4 | stringify, parse | 12/12 | 12/12 | `++++++ ++++++` |
| yup | yes | 1.7.1, 1.6.1 | number, object | 12/12 | 12/12 | `++++++ ++++++` |
| zod | yes | 4.6.7, 4.5.4 | string, object | 12/12 | 12/12 | `++++++ ++++++` |
| zustand | no | 5.1.0, 5.0.16 | create, createStore | 12/12 | 12/12 | `++++++ ++++++` |
