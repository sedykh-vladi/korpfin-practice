import {DatabaseSync} from "node:sqlite";
import {createServer} from "node:http";
import fs from 'node:fs';
import {course} from './course.mjs';
import assert from 'node:assert/strict';
import worker from './dist/server/index.js';
const db=new DatabaseSync(':memory:');
db.exec(fs.readFileSync('schema.sql','utf8').replace('--> statement-breakpoint',''));
const env={DB:{prepare(q){const stmt=db.prepare(q);return {bind(...args){return {run(){return stmt.run(...args)},all(){return {results:stmt.all(...args)}}}}}}}};
if(process.argv.includes('--preview')){
 const http=createServer(async(req,res)=>{
  let body='';for await(const s of req)body+=s;
  const r=await worker.fetch(new Request('http://'+req.headers.host+req.url,{method:req.method,headers:{...req.headers,'oai-authenticated-user-id':'local-demo'},body:body||undefined}),env);
  res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()));
 });
 http.listen(0,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:'+http.address().port+'/'));
}else{
const html=fs.readFileSync('index.html','utf8');
assert(html.includes("scope='public'"));
assert(!html.includes('__SCOPE__'));
assert(!html.includes('<script src='));
await (await import('./worksheet.test.mjs')).testGrid(course);
const catalog=JSON.parse(fs.readFileSync('formulas.json','utf8'));
assert.equal(catalog.filter(x=>x.chosen).length,97);assert.equal(course.length,25);
assert.equal(new Set(course.map(t=>t.id)).size,25);
const {parse,grade}=new Function(fs.readFileSync('common.js','utf8')+'\nreturn {parse,grade}')();
const ask=(x,user='test')=>worker.fetch(new Request('https://unit.test/api/journal',{method:x?'POST':'GET',body:x?JSON.stringify(x):undefined,headers:{...(user?{'oai-authenticated-user-id':user}:{}),'content-type':'application/json','X-Study':'korpfin'}}),env);
const sheetFile=fs.readFileSync('assets/selected-a4.pdf');
const offlinePage=fs.readFileSync('index.html','utf8');
assert(offlinePage.includes('data-act="sheetDownload"')&&!offlinePage.includes('data:application/pdf;base64,'));
const makePDF=new Function(fs.readFileSync('sheet-pdf.js','utf8')+'\nreturn createSheetPDF;')();
const sheetData=JSON.parse(fs.readFileSync('assets/sheet-data.json','utf8'));
const sheetFont=JSON.parse(fs.readFileSync('assets/sheet-font.json','utf8'));
assert.throws(()=>makePDF([],sheetData,sheetFont),/Пустая/);
for(const set of [...catalog.map(f=>[f]),catalog.slice(0,5),catalog.filter((_,i)=>i%5===1),catalog.filter(f=>f.chosen),catalog]){
 const doc=Buffer.from(makePDF(set,sheetData,sheetFont)).toString('latin1');
 assert(doc.startsWith('%PDF-1.4')&&doc.endsWith('%%EOF\n'));
 assert(doc.includes('/MediaBox [0 0 841.89 595.28]')&&doc.includes('/Count 1'));
 const nums=[];
 for(const [,hex] of doc.matchAll(/Tm <([a-f0-9]+)> Tj ET/g)){
  const line=Array.from(Buffer.from(hex,'hex'),n=>sheetFont.chars[n-32]).join('');
  if(/^№\d+$/.test(line))nums.push(+line.slice(1));
 }
 assert.deepEqual(nums.sort((a,b)=>a-b),set.map(f=>f.n).sort((a,b)=>a-b));
}
const getPage=(path,method='GET',user='test')=>worker.fetch(new Request('https://unit.test'+path,{method,headers:user?{'oai-authenticated-user-id':user}:{}}),env);
const live=await (await getPage('/')).text();
(await import('./diagrams.test.mjs')).testDiagrams(course,catalog,offlinePage,live);
const readings=JSON.parse(fs.readFileSync('interpretation.json','utf8'));
for(const [group,keys] of [[readings.lessons,course.map(t=>t.id)],[readings.metrics,catalog.map(f=>String(f.n))]]){
 assert.deepEqual(Object.keys(group).sort(),keys.sort());
 for(const key of keys){
  const entry=group[key];
  assert(Boolean(entry.risk)!==Boolean(entry.check),'risk or check for '+key);
  for(const copy of [entry.purpose,entry.conclusion,entry.risk||entry.check]){
   assert(copy?.trim()&&offlinePage.includes(copy)&&live.includes(copy),'missing interpretation '+key);
  }
 }
}
// Numerical anchors used in the learning examples.
for(const [entry,number] of [
 [readings.lessons.F4,(40-30)*2],
 [readings.lessons.F5,6+(6-8)],
 [readings.lessons.T8,100*(Math.pow(1.21,1/3)-1)],
 [readings.lessons.I8,10/1.1**2],
 [readings.lessons.C7,.4*10*.8+.6*15],
 [readings.metrics[221],1+(1-.2)*(1-.2)]
]){
 assert(entry.conclusion.includes(Number(number.toFixed(2)).toLocaleString('ru-RU')));
}
console.log('Verified interpretations for 25 lessons and 110 formulas in both builds');
assert(live.includes('data-act="sheetDownload"')&&live.includes('function createSheetPDF('));
assert(!live.includes('data:application/pdf;base64,'));
const sheetPath='/selected-a4.pdf',pdf=await getPage(sheetPath);
assert.equal(pdf.status,200);
assert.equal(pdf.headers.get('content-type'),'application/pdf');
assert(pdf.headers.get('content-disposition').includes(encodeURIComponent('Мой_выбор_А4.pdf')));
assert.deepEqual(Buffer.from(await pdf.arrayBuffer()),sheetFile);
assert.equal((await getPage(sheetPath,'HEAD')).body,null);
assert.equal((await getPage(sheetPath,'GET',null)).status,401);
assert.equal((await getPage(sheetPath,'POST')).status,405);
console.log('Selected A4 PDF verified online and offline for 110 single formulas and mixed sets');
let count=0,nfields=0;
for(const t of course.flatMap(x=>[x,x.mini])){
 assert(t.refs.every(n=>catalog.some(x=>x.n===n)));
 assert.equal(t.variants.length,t.mainId?1:3);
 if(!t.mainId){assert(t.reading.body.length>140);assert(t.reading.slides);assert(t.reading.why.endsWith('?'));}
 for(const [v,a] of t.variants.entries()){
  assert(!/NaN|undefined|Infinity/.test(JSON.stringify(a)),t.id);
  const values=a.fields.map(f=>f.value.toFixed(f.digits).replace('.',','));
  assert(grade(t,v,values).every(Boolean),t.id);
  assert(grade(t,v,values.map(x=>String(1000+Number(x.replace(',','.'))))).every(x=>x===false));
  const e={id:t.id,v,key:crypto.randomUUID(),type:'check',at:new Date().toISOString(),values,note:'Проверка',hint:false};
  for(let i=0;i<2;++i)assert.equal((await ask(e)).status,200);
  nfields+=a.fields.length;count++;
 }
}
assert.equal((await ask(null,null)).status,401);
assert.equal((await ask({id:'invalid'})).status,400);
assert.deepEqual(await(await ask(null,'second')).json(),[]);
assert.equal((await(await ask()).json()).length,count);
assert.equal(db.prepare("select count(*) as n from journal where result='Верно'").get().n,count);
const f={unit:'%'};
assert.equal(parse('−4,52 %',f),-4.52);assert.equal(parse('1 515.5',f),1515.5);
for(const s of ['','','NaN','40!','5.2.1','--','3,','1 4'])if(s!=='3,')assert.equal(parse(s,f),null);
console.log(count,'variants,',nfields,'fields, SQL insert, access, duplicate and parser checks passed');
}
