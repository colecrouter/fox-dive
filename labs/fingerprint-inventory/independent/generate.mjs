// Uses the native esbuild executable. Never load or evaluate fixture code.
import {execFileSync} from 'node:child_process'
import {readFileSync, writeFileSync, mkdtempSync, rmSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {createHash} from 'node:crypto'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const cases = [], provenance = {}
const dir = mkdtempSync(join(tmpdir(), 'blind-build-'))
const bin = 'node_modules/@esbuild/'+process.platform+'-'+process.arch+'/bin/esbuild'
const packages = JSON.parse(readFileSync('package-lock.json')).packages
function save(id,expected,js,inputs) {
  const retained = Object.entries(inputs).filter(([,v])=>v.bytesInOutput>0)
  const matched = retained.filter(([path])=>{
    const root = path.match(/^(.*node_modules\/[^/]+)/)?.[1]
    if (!root || path.startsWith("(disabled):")) return false
    assert(packages[root],root)
    return (packages[root].name ?? root.split('/').at(-1))==='axios'
  })
  assert.equal(matched.length>0,expected,id)
  assert(js.trim() && !cases.some(c=>c.id===id||c.js===js))
  cases.push({id,expected,js})
  provenance[id]={sha256:createHash('sha256').update(js).digest('hex'),inputs:Object.fromEntries(retained)}
}
function asset(id,path) {
  const file='node_modules/'+path
  const js=readFileSync(file,'utf8')
  save(id,true,js,{[file]:{bytesInOutput:Buffer.byteLength(js)}})
}
function build(id,expected,input,...opts){
  const meta=join(dir,'meta.json')
  const out=join(dir,'out.js')
  execFileSync(bin,['--outfile='+out,'--log-level=error','--bundle','--platform=browser','--format=iife','--minify','--legal-comments=none','--metafile='+meta,...opts],{input,encoding:'utf8'})
  save(id,expected,readFileSync(out,'utf8'),Object.values(JSON.parse(readFileSync(meta)).outputs)[0].inputs)
}
try {
  asset('archive','a3/dist/axios.min.js')
  asset('plain','a2/dist/axios.js')
  asset('module','a1/dist/esm/axios.min.js')
  asset('common','a4/dist/browser/axios.cjs')
  asset('current','axios/dist/axios.min.js')
  build('poll',true,'import h from "axios"; setInterval(()=>h.get("/queue"),15000)')
  build('factory',true,'import client from "a1"; export const data=client.create({baseURL:"/v2",timeout:800})','--format=esm')
  build('submit',true,'require("a2").post("/item", {sku:42})')
  build('parallel',true,'import h from "a3"; h.all(["/a","/b"].map(u=>h.get(u))).then(console.log)')
  build('custom',true,'import h from "a4"; h.interceptors.request.use(c=>({...c,timeout:3000})); h("/who",{adapter:"fetch"})','--charset=utf8')
  build('indirect',true,'import {create} from "apisauce"; create({baseURL:"/v3"}).get("/user")')
  build('namespace',true,'import {Axios} from "axios"; export const client=new Axios({})','--format=esm')
  build('headers',true,'import Headers from "./node_modules/a4/lib/core/AxiosHeaders.js"; window.out=Headers.from(window.incoming).toJSON()')
  build('mixed',true,'import h from "a1"; import ky from "ky"; window.clients=[ky,h]')
  build('errors',true,'import {isAxiosError} from "a4"; window.isNetworkFailure=isAxiosError')
  build('replacement',false,'import axios from "redaxios"; window.axios=axios; axios.get("/user")')
  build('retry',false,'import retry from "axios-retry"; retry(window.axios,{retries:2})','--external:axios','--format=esm')
  build('external',false,'import axios from "axios"; axios.interceptors.response.use(r=>r.data); export const api=axios.create({timeout:4000})','--external:axios','--format=esm')
  build('unused',false,'import h from "axios"; if(false) h("/test"); fetch("/health")')
  build('fetch',false,'import ky from "ky"; ky.get("/items").json()')
  build('chain',false,'import http from "superagent"; http.get("/people").query({page:1}).end(console.log)')
  build('builder',false,'import wretch from "wretch"; wretch("/item").get().json()')
  build('auto',false,'import {ofetch} from "ofetch"; ofetch("/json")')
  build('ajax',false,'import $ from "jquery"; $.ajax("/list")')
  build('compat',false,'import fetch from "cross-fetch"; import qs from "qs"; fetch("/api?"+qs.stringify(window.filters))')
  build('guard',false,'window.showFailure=e=>{if(e.isAxiosError||e.name==="AxiosError")console.warn(e.code==="ERR_NETWORK",e.response?.status)}')
  build('defaults',false,'window.options={xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",headers:{Accept:"application/json, text/plain, */*"},timeout:0}')
  build('wrapper',false,'import {create} from "apisauce"; create({baseURL:"/a"}).get("/b")','--external:axios','--format=esm')
  writeFileSync('cases.json',JSON.stringify(cases))
  writeFileSync('provenance.json',JSON.stringify(provenance,null,2)+'\n')
} finally {
  rmSync(dir,{recursive:true,force:true})
}
