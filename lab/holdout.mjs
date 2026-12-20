// Reserved until the second rule set was fixed. Each route has a different API mix.
const render = `const b=document.createElement('b');b.textContent=String(total);document.getElementById('view').replaceChildren(b)`;
export const holdout = [
  [
    "bound-store",
    `import {create} from 'zustand'
 import {createElement as h} from 'react';import {createRoot} from 'react-dom/client'
 const useBasket=create(()=>({prices:input.map(x=>x.price)}))
 function Total(){const prices=useBasket(s=>s.prices);return h('b',null,prices.reduce((a,b)=>a+b,0))}
 createRoot(document.getElementById('view')).render(h(Total))`,
    "",
  ],
  [
    "persisted",
    `import {createStore} from 'zustand/vanilla';import {subscribeWithSelector} from 'zustand/middleware'
 const api=createStore(subscribeWithSelector(()=>({total:0})));let total;api.subscribe(x=>x.total,x=>total=x)
 api.setState({total:sum(input)})`,
    render,
  ],
  [
    "reducers",
    `import {createAction,createReducer,configureStore} from '@reduxjs/toolkit'
 const inc=createAction('basket/inc');const store=configureStore({reducer:createReducer(0,b=>b.addCase(inc,(s,a)=>s+a.payload))})
 input.forEach(x=>store.dispatch(inc(x.price)));const total=store.getState()`,
    render,
  ],
  [
    "client-cache",
    `import {QueryClient} from '@tanstack/react-query';import {computed,observable} from 'mobx'
 const cache=new QueryClient();cache.setQueryData(['local'],input);const prices=observable.array(cache.getQueryData(['local']));const total=computed(()=>sum(prices)).get();cache.clear()`,
    render,
  ],
  [
    "computed",
    `import {computed,signal} from '@angular/core';import {of,firstValueFrom} from 'rxjs'
 const rows=signal(await firstValueFrom(of(input)));const total=computed(()=>sum(rows()))()`,
    render,
  ],
  [
    "composition",
    `import {createApp,h,reactive} from 'vue';import * as Option from 'effect/Option'
 const state=reactive({rows:Option.getOrElse(Option.some(input),()=>[])})
 createApp({setup(){return ()=>h('b',String(sum(state.rows)))}}).mount('#view')`,
    "",
  ],
  [
    "reactive",
    `import {createRoot,createSignal} from 'solid-js'
 const total=createRoot(()=>{const [rows]=createSignal(input);return sum(rows())})`,
    render,
  ],
  [
    "writable",
    `import {writable,derived,get} from 'svelte/store';const rows=writable(input);const total=get(derived(rows,sum))`,
    render,
  ],
  [
    "small-dom",
    `import $ from 'jquery/dist/jquery.slim.js';$('<b>').text(sum(input)).appendTo('#view')`,
    "",
  ],
  [
    "clone",
    `let current=input;const read=()=>current;const write=v=>current=v;const listeners=new Set()
 globalThis.api={getState:read,setState:write,getInitialState:()=>input,subscribe:fn=>{listeners.add(fn);return ()=>listeners.delete(fn)}}
 const total=sum(globalThis.api.getState())`,
    render,
  ],
  [
    "state-machine",
    `import {createActor,fromTransition} from 'xstate';import {produce} from 'immer'
 const a=createActor(fromTransition((s,e)=>produce(s,d=>{d.push(e.item)}),[])).start()
 input.forEach(item=>a.send({type:'add',item}));const total=sum(a.getSnapshot().context);a.stop()`,
    render,
  ],
  [
    "labels",
    `globalThis.help=['~effect/Equal','~effect/Hash','solid-proxy','solid-track','UnsubscriptionError','RTK_autoBatch','mobx administration'];const total=sum(input)`,
    render,
  ],
];
