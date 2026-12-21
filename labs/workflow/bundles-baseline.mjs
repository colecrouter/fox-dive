export default {
  rxjs: {
    positive: [
      ['rxjs', 'timer, switchMap, takeUntil'],
      ['rxjs/ajax', 'ajax'],
      ['rxjs', 'ReplaySubject, shareReplay'],
    ],
    negative: [
      ['eventemitter3', 'EventEmitter'],
      ['mobx', 'observable, reaction'],
      ['svelte/store', 'writable, derived'],
    ],
  },
  effect: {
    positive: [
      ['effect/Stream', 'fromIterable, map, runCollect'],
      ['effect/Effect', 'tryPromise, retry, timeout'],
      ['effect/HashMap', 'empty, set, get'],
    ],
    negative: [
      ['rxjs', 'from, map, lastValueFrom'],
      ['ky', 'default as ky'],
      ['immer', 'enableMapSet, produce'],
    ],
  },
  zustand: {
    positive: [
      ['zustand/react', 'useStore'],
      ['zustand/middleware', 'devtools'],
      ['zustand/traditional', 'createWithEqualityFn'],
    ],
    negative: [
      ['react-redux', 'useStore, useSelector'],
      ['@reduxjs/toolkit', 'configureStore'],
      ['jotai/vanilla', 'createStore'],
    ],
  },
}
