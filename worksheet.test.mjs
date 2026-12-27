import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
export function testGrid(course){
 const api=vm.runInNewContext(fs.readFileSync('calculator.js','utf8')+'\n;({gridSeed,gridCalculate})');
 const calc=cells=>api.gridCalculate(cells,12);
 const evaluate=(src,refs={})=>calc({...refs,D1:'='+src})('D1');
 const examples=[
  ['2+3*4',14],['(1,2+0.8)*3',6],['12%*100',12],['2^3^2',512],
  ['SUM(A1:A3)',6],['СУММ(A1:A3;B1)',10],['СРЗНАЧ(A3:A1)',2],
  ['ОКРУГЛ(-1,25;1)',-1.3],['КОРЕНЬ(25)',5],['СТЕПЕНЬ(9;0,5)',3],
  ['min(A1:B3)+МАКС(A1:B3)',5],['ЧПС(10%;110;121)-200',0],
  ['npv(10%;110;121)-200',0],['abs(-5)',5],['A1+2*B1',9],
  ['(B1-A1)/A1',3],['(1+12%)^2',1.2544],['−10+2,5',-7.5]
 ];
 for(const [src,expected] of examples){
  const r=evaluate(src,{A1:'1',A2:'2',A3:'3',B1:'4'});
  assert(Math.abs(r.value-expected)<1e-8,src+' '+JSON.stringify(r));
 }
 for(const src of ['1/0','Z1','D1','SUM(A1:D1)','2+','SQRT(-1)','1%+*5','2 3','1/0+2','alert(1)','constructor()','globalThis','2^99999','A13','SUM(A1:A90)']){
  assert(evaluate(src).error,src);
 }
 assert.match(calc({A1:'=B1',B1:'=A1'})('A1').error,/Цикл/);
 assert.equal(calc({B1:'1 234,56'})('B1').value,1234.56);
 assert.equal(calc({B1:'12%'})('B1').value,0.12);
 assert.equal(calc({B1:'=10*5',C1:'=B1+2'})('C1').value,52);
 let count=0;
 for(const t of course)for(const v of t.variants){
  const g=api.gridSeed(v.data),c=api.gridCalculate(g.cells,g.rows);
  const values=Object.keys(g.cells).filter(k=>k.startsWith('B'));
  assert.equal(values.length,v.data.length*(['F7','C3'].includes(t.id)?2:1)+(t.id==='F4'?2:0),t.id);
  for(const k of values)assert(Number.isFinite(c(k).value),t.id+' '+k);
  count++;
 }
 const f=api.gridSeed(course[0].variants[0].data);
 assert.equal(evaluate('-(B1+B2-B3)',f.cells).value,-13);
 assert.equal(api.gridSeed().address,'A1');
 console.log('Worksheet formulas, invalid input, cycles and',count,'data sets passed');
}