import { readFileSync, writeFileSync } from "node:fs";
const summary = JSON.parse(readFileSync("lab/summary.json"));
const rows = JSON.parse(readFileSync("lab/results.json"));
const details = rows
  .filter((r) => r.high !== r.truth)
  .map(({ id, tool, name, truth }) => ({ id, tool, name, truth }));
writeFileSync(
  "lab/report.html",
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Split bundle experiments</title>
<style>
body{margin:0;color:var(--foreground,inherit);font:14px/1.45 var(--font-sans,system-ui);font-variant-numeric:tabular-nums}
header,section{display:grid;align-items:center;grid-template-columns:minmax(105px,1.1fr) 2fr minmax(72px,1fr);gap:12px}
header{font-weight:600;margin:0 0 6px}section{min-height:38px;border-bottom:1px solid var(--border,#8884)}
select{background:var(--card,white);color:inherit;border:1px solid var(--border,#8886);border-radius:6px;font:inherit;padding:5px;width:100%}
.bar{display:flex;gap:8px;align-items:center}.bar div{flex:1;background:var(--secondary,#8882);border-radius:4px;overflow:hidden}i{display:block;background:var(--chart-1,#268c84);height:11px}
small{display:block;margin:10px 0;font-size:12px}strong{font-weight:600}
</style>
<header><select aria-label="Sample" id="sample"></select><span>Detected</span><span>False alarms</span></header>
<main></main>
<small>Entry only uses the revised hybrid before the lazy route loads. Other rows include the route. The first 20 apps informed revisions. The holdout covers 12 additional apps.</small>
<div id="notes"></div>
<script>
const data=${JSON.stringify(summary)},errors=${JSON.stringify(details)},ids=${JSON.stringify([...new Set(rows.map((x) => x.id))].slice(20))}
const select=document.querySelector('select')
for(const key of Object.keys(data))select.add(new Option(key,key))
select.value='Holdout'
function draw(){
const g=select.value
document.querySelector('main').innerHTML=Object.entries({entry:'Entry only',rule:'Curated',automatic:'Functions',initial:'First hybrid',high:'Revised hybrid'}).map(([k,label])=>{
const {tp,n,fp,neg}=data[g][k]
return '<section><span>'+label+'</span><div class="bar"><div><i style="width:'+100*tp/n+'%"></i></div>'+tp+'/'+n+'</div><span>'+fp+'/'+neg+'</span></section>'}).join('')
const current=errors.filter(x=>g==='All'||g===x.name||g===x.tool||(g==='First 20'&&!ids.includes(x.id))||(g==='Holdout'&&ids.includes(x.id)))
document.querySelector('#notes').innerHTML=['Missed','False alarms'].map((label,i)=>{
const counts={};for(const r of current.filter(x=>x.truth===!i))counts[r.name]=(counts[r.name]||0)+1
return '<div><strong>'+label+' · </strong>'+(Object.entries(counts).map(([k,v])=>k+' ('+v+')').join(', ')||'None')+'</div>'}).join('')}
select.onchange=draw;draw()
</script></html>`,
);
