// Input is parsed as numbers, references and arithmetic only. No JS evaluation.
const gridColumns='ABCD', gridLimit=36;
function gridSeed(data=[]){
 const cells={};let n=0;
 function add(label,value){
  n++;cells['A'+n]=label;cells['B'+n]=value.replace('−','-').replace(/^\+/,'').replace('.',',');
 }
 for(const [name,value] of data){
  const text=String(value), v=text.match(/[+\-−]?\d+(?:[.,]\d+)?%?/g)||[];
  if(text.includes('→')){add(name+' до, дн.',v[0]);add(name+' после, дн.',v[1])}
  else if(text.includes(' млн по ')){add(name+', млн шт.',v[0]);add(name+', цена ₽',v[1])}
  else if(text.includes(' и ')){add(name+', индекс',v[0]);add(name+', доходность',v[1])}
  else if(v.length===1){const unit=text.slice(v[0].length).trim();add(name+(unit?', '+unit:''),v[0])}
 }
 return {cells,rows:Math.max(8,n+3),address:n?'C1':'A1',field:0,scale:true};
}
function gridCalculate(cells,rows){
 const memo=new Map(),busy=new Set();
 const fail=m=>{throw Error(m)};
 const finite=v=>Number.isFinite(v)?v:fail('Нет числового результата');
 const num=v=>typeof v==='number'?v:fail('Нужно число');
 const address=k=>{
  if(!/^[A-D][1-9]\d?$/.test(k)||+k.slice(1)>rows)fail('Нет ячейки '+k);
  return [gridColumns.indexOf(k[0]),+k.slice(1)];
 };
 function value(k){
  address(k);
  if(busy.has(k))fail('Циклическая ссылка');
  if(memo.has(k)){
   const r=memo.get(k);if(r.error)fail(r.error);return r.value;
  }
  busy.add(k);
  try{
   const raw=(cells[k]||'').trim(),norm=raw.replaceAll('−','-').replaceAll(',','.');
   let v=raw;
   if(raw.startsWith('='))v=parseExpression(norm.slice(1));
   else if(/^[+-]?(?:(?:\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+)(?:\.\d*)?|\.\d+)\s*%?$/.test(norm))
    v=finite(Number(norm.replace(/[%\s]/g,''))/(norm.endsWith('%')?100:1));
   memo.set(k,{value:v});return v;
  }catch(e){memo.set(k,{error:e.message});throw e}
  finally{busy.delete(k)}
 }
 function call(name,args){
  if(!args.length)fail('Укажи аргументы');
  const count=n=>{if(args.length!==n)fail('Нужно аргументов: '+n)};
  const sum=()=>args.reduce((a,b)=>a+b,0);
  switch(name){
   case 'СУММ':case 'SUM':return sum();
   case 'СРЗНАЧ':case 'AVERAGE':return sum()/args.length;
   case 'МИН':case 'MIN':return Math.min(...args);
   case 'МАКС':case 'MAX':return Math.max(...args);
   case 'ABS':count(1);return Math.abs(args[0]);
   case 'КОРЕНЬ':case 'SQRT':count(1);return Math.sqrt(args[0]);
   case 'СТЕПЕНЬ':case 'POWER':count(2);return args[0]**args[1];
   case 'ОКРУГЛ':case 'ROUND':{
    count(2);const [x,d]=args;
    if(!Number.isInteger(d)||Math.abs(d)>12)fail('Точность от −12 до 12');
    const scale=10**d;
    return Math.sign(x)*Math.round((Math.abs(x)+Number.EPSILON)*scale)/scale;
   }
   case 'ЧПС':case 'NPV':{
    if(args.length<2)fail('Нужны ставка и потоки');
    const [rate,...flows]=args;
    if(rate<=-1)fail('Ставка должна быть выше −100%');
    return flows.reduce((a,x,i)=>a+x/(1+rate)**(i+1),0);
   }
   default:fail('Неизвестная функция');
  }
 }
 function parseExpression(src){
  const tokens=src.toUpperCase().replaceAll('×','*').replaceAll('÷','/').match(/\d+(?:\.\d*)?|\.\d+|[A-ZА-ЯЁ]+\d*|[^\s]/gu)||[];
  if(tokens.length>120)fail('Слишком длинная формула');
  let i=0;
  const eat=t=>tokens[i]===t?(i++,true):false;
  const close=()=>{if(!eat(')'))fail('Проверь скобки и разделитель ;')};
  function argument(list){
   if(tokens[i+1]!==':'){list.push(expr());return}
   const [x,y]=address(tokens[i++]);i++;
   const [xx,yy]=address(tokens[i++]||'');
   for(let r=Math.min(y,yy);r<=Math.max(y,yy);r++)for(let c=Math.min(x,xx);c<=Math.max(x,xx);c++){
    const v=value(gridColumns[c]+r);
    if(typeof v==='number')list.push(v);
   }
  }
  function atom(){
   if(eat('(')){const x=expr();close();return x}
   const t=tokens[i++];if(!t)fail('Допиши формулу');
   if(/^[\d.]/.test(t))return finite(Number(t));
   if(eat('(')){
    const args=[];do{argument(args)}while(eat(';'));
    close();return finite(call(t,args));
   }
   if(!/^[A-Z]+\d+$/.test(t))fail('Проверь формулу');
   const v=value(t);return v===''?0:num(v);
  }
  function power(){
   if(eat('-'))return -power();
   if(eat('+'))return power();
   let x=atom();if(eat('%'))x/=100;
   return eat('^')?finite(x**power()):x;
  }
  function term(){
   let x=power();
   while(true){
    if(eat('*'))x*=power();
    else if(eat('/')){const y=power();if(y===0)fail('Деление на ноль');x/=y}
    else return finite(x);
   }
  }
  function expr(){
   let x=term();
   while(true){if(eat('+'))x+=term();else if(eat('-'))x-=term();else return finite(x)}
  }
  const answer=expr();if(i!==tokens.length)fail('Проверь знаки и скобки');
  return answer;
 }
 return k=>{try{return {value:value(k)}}catch(e){return {error:e.message}}};
}
