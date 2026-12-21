export default {
  rxjs: {
    positive: [
      ['rxjs', 'firstValueFrom, timeout'],
      ['rxjs/webSocket', 'webSocket'],
      ['rxjs', 'merge, scan, startWith'],
    ],
    negative: [
      ['events', 'EventEmitter'],
      ['solid-js', 'from, createSignal'],
      ['xstate', 'fromObservable, createActor'],
    ],
  },
  effect: {
    positive: [
      ['effect/Layer', 'succeed, mergeAll, build'],
      ['effect/Effect', 'gen, runSync, sync'],
      ['effect/Result', 'fail, succeed, match'],
    ],
    negative: [
      ['xstate', 'setup, fromPromise, assign'],
      ['redux', 'compose, applyMiddleware'],
      ['yup', 'mixed, lazy, ValidationError'],
    ],
  },
  zustand: {
    positive: [
      ['zustand/middleware', 'subscribeWithSelector'],
      ['zustand/react/shallow', 'useShallow'],
      ['zustand', 'createStore, useStore'],
    ],
    negative: [
      ['@tanstack/query-core', 'QueryObserver'],
      ['react-redux', 'shallowEqual'],
      ['mobx', 'makeAutoObservable, autorun'],
    ],
  },
}
