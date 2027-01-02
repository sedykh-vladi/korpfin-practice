import fs from 'node:fs';
import assert from 'node:assert/strict';

export function testExam(course,units){
 const js=['common.js','practice.js','exam.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n');
 const {makeExam,examItems,restoreExam,examCorrect,examFinished}=new Function('course','units',js+'\nreturn {makeExam,examItems,restoreExam,examCorrect,examFinished}')(course,units);
 const bank=[...examItems.values()];
 assert.equal(bank.filter(r=>r.kind==='math').length,118);
 assert.equal(bank.filter(r=>r.kind==='theory').length,33);
 for(const {a,key} of bank){
  assert(a.q&&a.solution.length,key);
  const values=a.fields.map(f=>f.options?f.value:f.value.toFixed(f.digits));
  assert(examCorrect({key,sent:true,values}),key);
  assert(!examCorrect({key,sent:false,values}),key);
  assert(!examCorrect({key,sent:true,values:values.map((s,i)=>a.fields[i].options?(s==='A'?'B':'A'):'-1234567')}),key);
 }
 let seed=273;
 const rng=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 const seen=new Set(),orders=new Set();
 for(let n=0;n<1000;n++){
  const exam=makeExam(rng),rows=exam.rows;
  assert.equal(restoreExam(exam),exam);assert(!examFinished(exam));
  assert.equal(rows.length,20);
  assert.equal(new Set(rows.map(r=>r.key)).size,20);
  assert.equal(restoreExam({...exam,index:20}),null);
  const items=rows.map(r=>examItems.get(r.key));
  for(const [kind,total,min] of [['theory',5,1],['math',15,3]]){
   const part=items.filter(x=>x.kind===kind);
   assert.equal(part.length,total);
   assert.equal(new Set(part.map(x=>x.topic.id)).size,total);
   for(const u of units.keys())assert(part.filter(x=>x.topic.u===u).length>=min);
  }
  rows.forEach(r=>seen.add(r.key));
  orders.add(items.map(x=>x.kind[0]).join(''));
 }
 assert.equal(seen.size,bank.length);
 assert(orders.size>850);
 const state=makeExam(rng);
 state.rows[0].sent=true;
 assert.equal(restoreExam(state),null);
 state.rows[0].key='missing';
 assert.equal(restoreExam(state),null);
 console.log('Verified 1000 mixed tests covering all',seen.size,'items and four sections');
}
