import {DatabaseSync} from "node:sqlite";
import {createServer} from "node:http";
import fs from 'node:fs';
import {course,units} from './course.mjs';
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
assert.equal(catalog.filter(x=>x.chosen).length,97);assert.equal(course.length,31);
assert.equal(new Set(course.map(t=>t.id)).size,31);
const {parse,grade}=new Function(fs.readFileSync('common.js','utf8')+'\nreturn {parse,grade}')();
(await import('./exam.test.mjs')).testExam(course,units);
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
console.log('Verified interpretations for 31 lessons and 110 formulas in both builds');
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
const pvgo=course.find(t=>t.id==='T9');
assert.deepEqual(course.slice(course.indexOf(pvgo)-1,course.indexOf(pvgo)+2).map(t=>t.id),['T7','T9','T8']);
assert(pvgo.reading.refs.includes(32));
for(const [v,values] of [['56,67','50','1,67'],['10','25','66','450'],['25,5','12,75','3979,41','1989,71']].entries()){
 assert(pvgo.variants[v].details.source.includes(['2.1','3.8','3.9'][v]));
 assert(grade(pvgo,v,values).every(Boolean));
}
assert.equal(grade(pvgo,0,['56,67','50','6,67'])[2],false);
// Independent answers rounded to each field's requested precision.
const expectedExtras={
 2:['B'],3:['AD'],4:['AC'],5:['C'],6:['BC'],7:['B'],8:['A'],
 11:['200'],12:['100'],13:['21','1,300'],14:['18,2','1,120'],
 15:['-5','-6'],16:['-5','-7'],17:['14,17'],18:['13,75'],
 19:['7,27','30','1,18'],20:['10','46,67','1,33'],
 21:['-10','B'],22:['90,19','112,24','B'],23:['121,89','143,94','B']
};
const extra=course.flatMap(t=>t.extras);
const paperKey=[
 [['F2','AC'],['T11','AC'],['F4','BD'],['T10','B'],['C9','AC'],['C2','AD'],['C8','500000','15'],['F6','15'],['I6','10','50','1,25'],['I10','40','30'],['I7','4878318,58'],['C2','18','10'],['C9','ABCD']],
 [['F4','AC'],['F2','AD'],['C2','BC'],['C9','BD'],['T10','B'],['T11','BC'],['I7','10,69'],['C2','17','14'],['F6','15'],['C8','250000','15'],['I6','6','40','1,12'],['I10','60','20'],['T11','ABCD']]
];
const original=JSON.parse(fs.readFileSync('december.json','utf8'));
assert.equal(original.length,26);
for(const [f,keys] of paperKey.entries()){
 const tasks=extra.filter(t=>t.paper?.form===f+1).sort((a,b)=>a.number-b.number);
 assert.equal(tasks.length,13);
 for(const [j,t] of tasks.entries()){
  const source=original[f*13+j],a=t.variants[0];
  assert.deepEqual(t.paper,{form:f+1,n:j+1,weight:j<6?1:j<12?2:4});
  assert.equal(t.lessonId,keys[j][0]);assert.equal(a.q,source.prompt);
  assert.equal(a.essay,j===12);
  if(j<6)assert.deepEqual(a.fields[0].options,source.options);
  if(a.essay)assert.deepEqual(grade(t,0,['-']),[false]);
  if(j>=6&&j<12)assert(a.givens.length>=3&&!a.fields.some(f=>f.options));
 }
}
assert.deepEqual(extra.filter(t=>!t.paper).map(t=>t.number).sort((a,b)=>a-b),Object.keys(expectedExtras).map(Number));
assert.equal(new Set(course.flatMap(t=>[t.id,t.mini.id,...t.extras.map(x=>x.id)])).size,108);
for(const t of extra){
 const [a]=t.variants,values=t.paper?paperKey[t.paper.form-1][t.number-1].slice(1):expectedExtras[t.number];
 assert.equal(t.variants.length,1);
 assert(course.find(lesson=>lesson.id===t.lessonId)?.extras.includes(t));
 assert.equal(a.fields.length,values.length);
 assert(t.refs.every(n=>catalog.some(x=>x.n===n))&&t.hint&&a.solution.length>=2);
 assert(offlinePage.includes(t.title)&&live.includes(t.title));
 assert(grade(t,0,values).every(Boolean),t.id);
 assert(grade(t,0,values.map(()=>'' )).every(r=>r===null));
 for(const [i,f] of a.fields.entries()){
  const wrong=[...values];wrong[i]=f.options?(f.value==='A'?'B':'A'):'-42179';
  assert.equal(grade(t,0,wrong)[i],false);
  if(f.options){
   for(const bad of ['AA','Z','1','ABCDX']){
    wrong[i]=bad;assert.equal(grade(t,0,wrong)[i],null);
   }
  }
 }
 const e={id:t.id,v:0,key:crypto.randomUUID(),type:'check',at:new Date().toISOString(),values,note:'Тест',hint:false};
 assert.equal((await ask({...e,v:1})).status,400);
 assert.equal((await ask(e)).status,200);
 count++;nfields+=a.fields.length;
}
console.log('Verified 20 seminar and 26 December exercises, expected answers, wrong choices and journal');
assert.equal((await ask(null,null)).status,401);
assert.equal((await ask({id:'invalid'})).status,400);
assert.deepEqual(await(await ask(null,'second')).json(),[]);
assert.equal((await(await ask()).json()).length,count);
assert.equal(db.prepare("select count(*) as n from journal where result='Верно'").get().n,count-2);
assert.equal(db.prepare("select count(*) as n from journal where result='Самооценка · 4 из 4'").get().n,2);
const f={unit:'%'};
assert.equal(parse('−4,52 %',f),-4.52);assert.equal(parse('1 515.5',f),1515.5);
for(const s of ['','','NaN','40!','5.2.1','--','3,','1 4'])if(s!=='3,')assert.equal(parse(s,f),null);
console.log(count,'variants,',nfields,'fields, SQL insert, access, duplicate and parser checks passed');
}
