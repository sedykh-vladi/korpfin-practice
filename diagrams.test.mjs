import fs from 'node:fs';
import assert from 'node:assert/strict';

export function testDiagrams(course,formulas,offline,live){
 const source=fs.readFileSync('diagrams.js','utf8');
 assert(offline.includes(source)&&live.includes(source));
 const {examples,turnover,defaults}=new Function(source+'\nreturn lessonDiagrams')();
 assert.deepEqual(Object.keys(examples).sort(),course.map(t=>t.id).sort());
 let total=0;
 for(const t of course){
  const example=examples[t.id];
  assert((example.refs||t.reading.refs).every(n=>formulas.some(f=>f.n===n)));
  const start=defaults(t.id);
  for(const [i,c] of example.controls.entries()){
   assert(c.min<c.max&&c.step>0&&c.start>=c.min&&c.start<=c.max);
   for(let j=0;j<=Math.round((c.max-c.min)/c.step);j++){
    const values=[...start];values[i]=+(c.min+c.step*j).toFixed(4);
    const v=example.draw(...values);
    assert(v.chart&&v.effect&&v.check&&!/undefined|Infinity|NaN/.test(JSON.stringify(v)),t.id);
    for(const [,p] of v.chart.matchAll(/(?:left|width|top):(-?[\d.]+)%/g)){
     assert(+p>=0&&+p<=100,t.id+' '+p);
    }
    total++;
   }
  }
 }
 for(const stock of [1,15,25,90])for(const customer of [1,10,30,40,90])for(const supplier of [1,15,55,70,120]){
  const m=turnover(stock,customer,supplier);
  assert.equal(m.oc,stock+customer);
  assert.equal(m.ccc,m.oc-supplier);
  assert.equal(m.nwc,(stock-supplier)+customer*2);
  assert.equal(m.change,m.nwc-70);
  assert.deepEqual(turnover(stock,customer,supplier+1).oc,m.oc);
 }
 assert.equal(turnover(25,30,15).ccc,40);
 assert.equal(turnover(25,30,55).ccc,0);
 assert.equal(turnover(25,30,70).ccc,-15);
 assert.equal(turnover(15,40,15).ccc,40);
 assert.equal(turnover(15,40,15).change,10);
 assert.equal(turnover(25,40,15).change,20);
 for(const [id,value] of [['F2','30 млн'],['F5','16%'],['F6','12%'],['F7','105 млн'],['T7','8%'],['T10','982,14'],['T11','+1 п. п.'],['I10','25 млн'],['C8','11,2%'],['C9','14%'],['I4','0 млн'],['I6','1,25'],['I9','1,2'],['C1','15,8%'],['C5','0,8'],['C7','12,2%']]){
  assert(examples[id].draw(...defaults(id)).effect.includes(value),id);
 }
 for(const [price,value] of [[60,'−30'],[90,'0'],[120,'30']]){
  assert(examples.T9.draw(price).effect.includes('= '+value+' ₽.'));
 }
 console.log('Verified 31 diagrams, '+total+' slider positions and 100 turnover combinations');
}
