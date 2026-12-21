import { holdout } from "./holdout.mjs";
import { compile } from "svelte/compiler";
const component = compile(
  `<script>let {items}=$props();let total=$derived(items.reduce((n,i)=>n+i.price,0))</script>
<section><b>{total}</b>{#each items as item}<span>{item.name}</span>{/each}</section>`,
  { generate: "client", dev: false, filename: "Cart.svelte" },
).js.code;
const vue = `import {createApp,h,ref,computed} from 'vue'
const views=ref(items); const total=computed(()=>sum(views.value))
createApp({render:()=>h('section',[h('b',total.value),...views.value.map(i=>h('span',i.name))])}).mount('#view')`;
const react = `import {createElement as h} from 'react';import {createRoot} from 'react-dom/client';import {flushSync} from 'react-dom'
const root=createRoot(document.querySelector('#view'))
flushSync(()=>root.render(h('section',{},h('b',{},sum(items)),...items.map(i=>h('span',{key:i.name},i.name)))))`;
const svelte = `import {mount,flushSync} from 'svelte';import CartView from './cart.mjs';mount(CartView,{target:document.querySelector('#view'),props:{items}});flushSync()`;
const query = `import {QueryClient} from '@tanstack/query-core'
const client=new QueryClient({defaultOptions:{queries:{gcTime:Infinity}}})
const items=await client.fetchQuery({queryKey:['orders'],queryFn:async()=>input});client.clear()`;
const store = `import {createStore} from 'zustand/vanilla'
const cart=createStore((set)=>({items:[],add:item=>set(s=>({items:s.items.concat(item)}))}))
input.forEach(i=>cart.getState().add(i));const {items}=cart.getState()`;
const mobx = `import {makeAutoObservable,runInAction} from 'mobx'
class Cart{items=[];constructor(){makeAutoObservable(this)} get sorted(){return this.items.slice().sort((a,b)=>a.price-b.price)}}
const cart=new Cart();runInAction(()=>cart.items.push(...input));const items=cart.sorted`;
const toolkit = `import {configureStore,createSlice} from '@reduxjs/toolkit'
const slice=createSlice({name:'cart',initialState:[],reducers:{add(s,a){s.push(a.payload)}}})
const state=configureStore({reducer:slice.reducer});input.forEach(i=>state.dispatch(slice.actions.add(i)));const items=state.getState()`;
const angular = `import '@angular/compiler';import {Component} from '@angular/core';import {bootstrapApplication} from '@angular/platform-browser'
class Cart { total=sum(items) }
Component({selector:'order-view',template:'<b>{{total}}</b>'})(Cart)
document.querySelector('#view').innerHTML='<order-view></order-view>';const app=await bootstrapApplication(Cart);app.tick()`;
const effect = `import * as E from 'effect/Effect';const items=E.runSync(E.map(E.succeed(input),xs=>xs.filter(i=>i.price>0)))`;
const rx = `import {from,filter,toArray,lastValueFrom} from 'rxjs';const items=await lastValueFrom(from(input).pipe(filter(i=>i.price>0),toArray()))`;
const dom = `document.querySelector('#view').innerHTML='<b>'+sum(items)+'</b>'`;
const solid = (p) =>
  `import {createRoot,createSignal,createMemo} from '${p}';const items=createRoot(dispose=>{const [rows]=createSignal(input);const active=createMemo(()=>rows().filter(i=>i.price>0));const value=active();dispose();return value})`;
const apps = [
  ["catalog", query, vue],
  ["checkout", store, react],
  ["backoffice", mobx, svelte],
  ["orders", toolkit, react],
  ["billing", rx, angular],
  ["queue", effect, vue],
  ["inventory", solid("solid-js"), dom],
  ["archive", solid("solid1"), dom],
  ["invoices", query, svelte],
  ["history", store, vue],
  ["stats", mobx, dom],
  ["warehouse", toolkit, dom],
  [
    "ledger",
    effect,
    `import $ from 'jquery';$('#view').append($('<b>').text(sum(items)))`,
  ],
  ["events", rx, react],
  ["signals", solid("@solidjs/signals"), dom],
  [
    "redux",
    `import {createStore} from 'redux';import {produce} from 'immer';import {createSelector} from 'reselect'
const state=createStore((s=[],a)=>a.type==='add'?produce(s,d=>{d.push(a.item)}):s)
for(const item of input)state.dispatch({type:'add',item});const items=createSelector(s=>s,x=>x.slice())(state.getState())`,
    dom,
  ],
  [
    "mimic",
    `const api={getInitialState:()=>input,getState:()=>input,setState(){},subscribe(){}};globalThis.externalStore=api;const items=api.getState()`,
    react,
  ],
  [
    "plain",
    `import {z} from 'zod';import {sortBy} from 'lodash-es';const items=sortBy(z.array(z.object({price:z.number(),name:z.string()})).parse(input),'price')`,
    dom,
  ],
  [
    "alternate",
    `import {signal} from '@preact/signals-core';const items=signal(input).value`,
    `import {h,render} from 'preact';render(h('b',{},sum(items)),document.querySelector('#view'))`,
  ],
  ["control", `const items=input`, dom],
  ...holdout,
];
export { component, apps };
export const entry = `import {z} from 'zod';import dayjs from 'dayjs'
const orders=z.array(z.object({name:z.string(),price:z.number(),date:z.string()})).parse(globalThis.orders)
document.body.innerHTML='<button>View orders</button><main id="view"></main>'
document.querySelector('button').onclick=()=>{globalThis.done=import('./route.mjs').then(m=>m.show(orders.filter(i=>dayjs(i.date).year()===2025)))}`;
export function route(data, ui) {
  const imports = [];
  const body = (data + ";\n" + ui).replace(/import\s+[^;\n]+/g, (x) => {
    imports.push(x);
    return "";
  });
  return (
    imports.join(";\n") +
    ";\nexport async function show(input){const sum=rows=>rows.reduce((a,b)=>a+b.price,0);" +
    body +
    "}"
  );
}
