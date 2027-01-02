function parse(raw,f){
 let s=String(raw??'').trim().replace(/−/g,'-').replace(',','.');
 if(f.unit==='%')s=s.replace(/\s*%$/,'');
 if(!/^[+-]?(?:(?:\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+)(?:\.\d*)?|\.\d+)$/.test(s))return null;
 let n=Number(s.replace(/\s/g,''));return Number.isFinite(n)&&Math.abs(n)<1e10?n:null;
}
function grade(t,v,values){
 let fields=t.variants[v].fields;
 return fields.map((f,i)=>{
 if(f.options){
  const value=values[i];
  if(f.rubric&&value==='-')return false;
  const canonical=f.options.map((_,j)=>'ABCD'[j]).filter(ch=>value?.includes(ch)).join('');
  if(!value||value!==canonical||(f.value.length===1&&value.length!==1))return null;
  return value===f.value;
 }
 const n=parse(values[i],f);
 return n===null?null:Math.abs(n-f.value)<=0.5000001*10**-f.digits;
 });
}
function display(f){return Number(f.value.toFixed(f.digits)).toString().replace('.',',')+(f.unit?' '+f.unit:'')}
function output(t,v,values,correct=false){
 return t.variants[v].fields.map((f,i)=>{
  if(f.options){
   const answer=correct?f.value:values[i];
   if(f.rubric&&!correct)return 'Самооценка — '+(answer||'').replace('-','').length+' из 4';
   const words=f.options.map((s,k)=>answer?.includes('ABCD'[k])?s:'').filter(Boolean);
   return f.name+' — '+(words.join(' / ')||'—');
  }
  return f.name+' = '+(correct?display(f):((values[i]||'—')+(f.unit&&!(values[i]||'').includes('%')?' '+f.unit:'')));
 }).join(' · ');
}
function statusOf(e,t){
 if(e.type==='note')return 'Вопрос';
 if(e.type==='show')return 'Открыт разбор';
 if(t.variants[e.v].essay)return 'Самооценка · '+e.values[0].replace('-','').length+' из 4';
 const verdict=grade(t,e.v,e.values);
 return verdict.every(Boolean)?'Верно':'Ошибка';
}
