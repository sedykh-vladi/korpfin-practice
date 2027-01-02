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
 for(const t of course.flatMap(x=>[x,...x.extras]))for(const v of t.variants){
  const data=v.givens||v.data;
  if(v.original&&!v.fields.some(f=>!f.options)){assert(v.q&&v.fields[0].options.length===4);continue}
  if(!v.original)assert.equal(v.solution.filter(s=>s.startsWith('Выбор данных.')).length,1,t.id);
  assert(!/лишн|не использ|не нуж|исключены из расчёта|не понадоб|для отвлечения/i.test([v.intro,v.assumption,...data.flat()].join(' ')),t.id);
  assert(data.length>=3&&data.every(row=>row.length===2),t.id);
  assert.equal(new Set(data.map(row=>row[0])).size,data.length,t.id);
  if(t.id==='C6')assert.deepEqual(data.filter(([k])=>k.startsWith('Акция')).map(([k])=>k.at(-1)),['1','2','3','4']);
  if(!v.fields.some(f=>!f.options))continue;
  const g=api.gridSeed(data),c=api.gridCalculate(g.cells,g.rows);
  const values=Object.keys(g.cells).filter(k=>k.startsWith('B'));
  const source=data.flatMap(([label,value])=>{
   const numbers=String(value).match(/[+−-]?[0-9]+(?:[.,][0-9]+)?%?/g);
   assert(numbers,t.id+' '+label);
   return numbers.map(n=>[label,Number(n.replace('−','-').replace(',','.').replace('%',''))/(n.endsWith('%')?100:1)]);
  });
  assert.equal(values.length,source.length,t.id);
  source.forEach(([label,n],i)=>{
   assert(g.cells['A'+(i+1)].startsWith(label),t.id+' '+label);
   assert.equal(c('B'+(i+1)).value,n,t.id+' '+label);
  });
  for(const k of values)assert(Number.isFinite(c(k).value),t.id+' '+k);
  count++;
 }
 const f=api.gridSeed(course[0].variants[0].data);
 assert.equal(f.cells.A2,'Банковские кредиты, млн ₽');
 assert.equal(evaluate('-(B1+B3-B4)',f.cells).value,-13);
 assert.equal(count,118);
 assert.equal(api.gridSeed().address,'A1');
 console.log('Worksheet formulas, invalid input, cycles and',count,'data sets passed');
}
