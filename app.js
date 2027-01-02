'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
/* Selected icons from https://github.com/lucide-icons/lucide
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
const icons={
 "menu": "<path d=\"M4 5h16\" /><path d=\"M4 12h16\" /><path d=\"M4 19h16\" />",
 "book": "<path d=\"M12 5v16\" /><path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />",
 "chart": "<path d=\"M5 21v-6\" /><path d=\"M12 21V3\" /><path d=\"M19 21V9\" />",
 "send": "<path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\" /><path d=\"M20.7 3.3 9.34 14.66\" />",
 "bank": "<path d=\"M10 18v-7\" /><path d=\"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z\" /><path d=\"M14 18v-7\" /><path d=\"M18 18v-7\" /><path d=\"M3 22h18\" /><path d=\"M6 18v-7\" />",
 "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 6v6h4\" />",
 "trend": "<path d=\"M16 7h6v6\" /><path d=\"m22 7-8.5 8.5-5-5L2 17\" />",
 "pie": "<path d=\"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z\" /><path d=\"M21.21 15.89A10 10 0 1 1 8 2.83\" />",
 "right": "<path d=\"m9 18 6-6-6-6\" />",
 "left": "<path d=\"m15 18-6-6 6-6\" />",
 "down": "<path d=\"m6 9 6 6 6-6\" />",
 "up": "<path d=\"m18 15-6-6-6 6\" />",
 "repeat": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /><path d=\"M3 3v5h5\" />",
 "check": "<path d=\"M20 6 9 17l-5-5\" />",
 "close": "<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />",
 "shuffle": "<path d=\"m18 14 4 4-4 4\" /><path d=\"m18 2 4 4-4 4\" /><path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\" /><path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\" /><path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\" />",
 "bulb": "<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\" /><path d=\"M9 18h6\" /><path d=\"M10 22h4\" />",
 "edit": "<path d=\"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7\" /><path d=\"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z\" />",
 "cloud": "<path d=\"m17 15-5.5 5.5L9 18\" /><path d=\"M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327\" />",
 "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />",
 "download": "<path d=\"M12 15V3\" /><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /><path d=\"m7 10 5 5 5-5\" />",
 "pin": "<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\" />",
 "focus": "<path d=\"M15 3h6v6\" /><path d=\"m21 3-7 7\" /><path d=\"m3 21 7-7\" /><path d=\"M9 21H3v-6\" />",
 "exit": "<path d=\"m14 10 7-7\" /><path d=\"M20 10h-6V4\" /><path d=\"m3 21 7-7\" /><path d=\"M4 14h6v6\" />",
 "search": "<path d=\"m21 21-4.34-4.34\" /><circle cx=\"11\" cy=\"11\" r=\"8\" />",
 "fx": "<path d=\"M3 19c4 3 6-1 7-7l1-5c1-5 3-5 6-4M5 10h10m0 3 6 7m0-7-6 7\"/>",
 "help": "<path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm-3-13a3 3 0 1 1 5 2l-2 2v1m0 3h.01\"/>"
};
const ic=name=>`<svg class="ic ${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
all('[data-icon]').forEach(x=>x.insertAdjacentHTML('afterbegin',ic(x.dataset.icon)));
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const fmt=s=>esc(s).replace(/\*\s*([^*]+?)\s*\*/g,'<b>$1</b>').replace(/_\{([^}]+)\}/g,'<sub>$1</sub>').replace(/\^\{([^}]+)\}/g,'<sup>$1</sup>');
const questions=course.flatMap(t=>[t,t.mini,...t.extras]);
const get=id=>questions.find(t=>t.id===id), list=u=>course.filter(t=>t.u===u),ff=n=>formulas.find(f=>f.n===n);
const scope='__SCOPE__',server=location.protocol!=='file:'&&scope!=='offline'&&scope!=='public',storage='korpfin-practice-v1-'+scope;
let stored=true,online=false,syncing=false,cache={};
try{cache=JSON.parse(localStorage.getItem(storage)||'{}')||{}}catch{stored=false}
let events=cache.events||[],queue=cache.queue||[],drafts=cache.drafts||{},picked=cache.picked||{},index=Math.max(0,course.findIndex(t=>t.id===cache.id));
let selectedExtra=get(cache.extraId)?.lessonId===course[index].id?get(cache.extraId):null;
let view=cache.view==='learn'?'learn':'reading',expanded=course[index].u,filter='all',logFilter='all',find='',theory=false,solution=false,hint=false,feedback=null,timer;
const now=()=>course[index],vr=()=>picked[activeTask().id]||0,variant=()=>activeTask().variants[vr()],key=()=>activeTask().id+'-'+vr(),draft=()=>drafts[key()]??={values:variant().fields.map(()=>''),note:'',hint:false};
const historyFor=(t,v)=>events.filter(e=>e.id===t.id&&(v===undefined||e.v===v));
const pass=e=>e.type==='check'&&grade(get(e.id),e.v,e.values).every(Boolean);
const done=t=>historyFor(t).some(pass);
const pins=new Set((cache.pins||[]).filter(id=>course.some(t=>t.id===id)));
const positions=new Map();
let exam=restoreExam(cache.exam);
let lastStudy=view,expandedTopic=view==='learn'?now().id:null;
function openPVGO(){
 index=course.findIndex(t=>t.id==='T9');
 selectedExtra=null;expanded=now().u;expandedTopic=now().id;
 view=lastStudy='reading';feedback=null;theory=hint=solution=false;
}
if(location.hash==='#test')view='exam';
if(location.hash==='#exam-bank')view='bank';
if(location.hash==='#pvgo')openPVGO();
window.addEventListener('hashchange',()=>{
 if(location.hash==='#test')switchView('exam');
 else if(location.hash==='#exam-bank')switchView('bank');
 else if(location.hash==='#pvgo'){openPVGO();render();window.scrollTo(0,0)}
 else if(view==='exam'||view==='bank')switchView(lastStudy);
});
function toolbar(reading){
 const t=now(),arr=list(t.u),pinned=pins.has(t.id),step=reading?index:taskIndex();
 return `<div class="between lessonbar">
 <div class="trail"><span>${units[t.u]}</span>${ic('right')}Тема ${arr.indexOf(t)+1} из ${arr.length}</div>
 <div class="arrows row">
 <button class="focusBtn" data-act="focus" title="Скрыть программу">${ic('focus')}Фокус</button>
 <button class="mini" data-act="pin" aria-pressed="${pinned}" title="${pinned?'Удалить закладку':'Добавить закладку'}" aria-label="Закладка">${ic('pin')}</button>
 <button class="mini" data-act="${reading?'priorReading':'prev'}" aria-label="${reading?'Предыдущая тема':'Предыдущая задача'}" ${step===0?'disabled':''}>${ic('left')}</button>
 <button class="mini" data-act="${reading?'nextReading':'next'}" aria-label="${reading?'Следующая тема':nextTaskLabel()}" ${step===(reading?course:practiceSteps).length-1?'disabled':''}>${ic('right')}</button>
 </div></div>`;
}
function toggleFocus(enable){
 document.body.classList.toggle('focused',enable);

}
function menu(open){
 document.body.classList.toggle('menu',open);
 $('[data-act="menu"]').setAttribute('aria-expanded',String(open));
 $('#main').inert=open;
 if(open){
  const target=$('#side .task-list:not([hidden]) [aria-current]')||$('#side .sel')||$('#side .chapter.open button')||$('#side button');
  target.focus({preventScroll:true});showInMenu(target.closest('.topic-group')||target);
 }
}
function toSection(el){
 el.focus({preventScroll:true});el.scrollIntoView({block:'start'});
}
function switchView(next,errors=false){
 const keyForView=()=>view+'-'+(view==='reading'?now().id:key());
 if(view==='reading'||view==='learn'){
  lastStudy=view;
  positions.set(keyForView(),{y:scrollY,open:all('#main details').map(d=>d.open),
   tip:!$('#quickTip')?.hidden,active:document.activeElement?.matches('#main input,#main textarea')?{id:document.activeElement.id,input:document.activeElement.dataset.input}:null});
 }
 if(view==='exam'||next==='exam'){
  const hash=next==='exam'?'#test':'';
  if(location.hash!==hash)history.replaceState(null,'',location.pathname+location.search+hash);
  toggleFocus(false);
 }
 view=next;logFilter=errors?'errors':'all';
 if(view==='reading'||view==='learn'){expanded=now().u;lastStudy=view;if(view==='learn')expandedTopic=now().id;save()}
 render();
 const pos=positions.get(keyForView());
 if(pos){
  all('#main details').forEach((el,i)=>{if(pos.open[i]!=null)el.open=pos.open[i]});
  if($('#quickTip')&&pos.tip){$('#quickTip').hidden=false;$('#quickHint').setAttribute('aria-expanded','true')}
 }
 window.scrollTo(0,pos?.y||0);
 const old=pos?.active;
 const target=old&&(old.id?document.getElementById(old.id):$('[data-input="'+old.input+'"]'));
 (target||$('#main')).focus({preventScroll:true});
}
function totals(){
 const latest=new Map(), checks=[];
 for(const e of events){
  if(e.type==='check')checks.push(e);
  if(e.type!=='note')latest.set(e.id+'-'+e.v,e);
 }
 return {done:course.filter(done).length,miss:[...latest.values()].filter(e=>!pass(e)),checks};
}
function save(){
 try{localStorage.setItem(storage,JSON.stringify({events,queue,drafts,picked,exam,pins:[...pins],view:lastStudy,id:now().id,extraId:selectedExtra?.id}));stored=true}catch{stored=false}
 syncLabel();
}
function syncLabel(){
 const el=$('#sync'),cloud=server&&online&&!queue.length;
 let info=cloud?'Сохранено':server?(queue.length?'Ожидает сети':online?'Сохранено':'Локально'):'На устройстве';
 if(!stored&&!cloud)info='Без сохранения';
 el.className=(queue.length||!stored)?'pending':'';
 el.innerHTML=ic(cloud?'cloud':!stored?'help':'check')+'<span>'+info+'</span>';
 el.title=cloud?'Журнал синхронизирован. Черновики хранятся в этом браузере.':server?'Журнал синхронизируется при подключении к сайту.':'Для разбора скопируй отчёт через «На проверку».';
}
function toast(msg){let x=$('#toast');x.textContent=msg;clearTimeout(timer);timer=setTimeout(()=>x.textContent='',3600)}
async function sync(load=false){
 if(!server||syncing)return;
 syncing=true;
 try{
  if(load){
   const response=await fetch('/api/journal',{cache:'no-store',signal:AbortSignal.timeout(9000)});
   if(!response.ok)throw Error();
   const remote=await response.json();if(!Array.isArray(remote))throw Error();
   events=[...new Map([...events,...remote.filter(e=>get(e.id))].map(e=>[e.key,e])).values()].sort((a,b)=>a.at.localeCompare(b.at));
   const last=events.filter(x=>!get(x.id).mainId).at(-1);
   for(const e of [...remote].reverse()){const k=e.id+'-'+e.v;if(!drafts[k]&&get(e.id))drafts[k]={values:[...e.values],hint:e.hint,note:e.note}}
   if(last&&!cache.id&&!document.activeElement?.matches('input,textarea')&&!location.hash&&!theory&&view==='learn'&&index===0&&!draft().values.some(Boolean)&&!draft().note){setTask(get(last.id),last.v);expanded=now().u;cache.id=last.id;render()}
   if(view==='learn'||view==='reading'){side()}else if(view==='log')render();
  }
  while(queue.length){
   const e=queue[0],r=await fetch('/api/journal',{method:'POST',headers:{'content-type':'application/json','X-Study':'korpfin'},body:JSON.stringify(e),signal:AbortSignal.timeout(9000)});
   if(!r.ok||(await r.json()).key!==e.key)throw Error();
   queue.shift();save()
  }
  online=true
 }catch{online=false}finally{syncing=false;save()}
}
function record(type,mini=null){
 const d=mini?drafts[mini.id+'-0']:draft(),e={id:mini?mini.id:activeTask().id,v:mini?0:vr(),at:new Date().toISOString(),key:crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2),type,values:[...d.values],note:d.note.trim(),hint:d.hint};
 events.push(e);if(server)queue.push(e);save();side();sync();return e
}
window.addEventListener('online',()=>sync(true));setInterval(()=>{if(server&&queue.length)sync()},24000);
function side(){
 const stats=totals(),panel=$('#side'),y=panel.scrollTop,pinsOpen=$('.pins')?.open;
 panel.innerHTML=`<div class="prog"><div class="between"><h2>Программа</h2><span class="sm">${Math.round(100*stats.done/course.length)}%</span></div>
 <progress value="${stats.done}" max="${course.length}" aria-label="Решено основных задач"></progress><div class="sm">Основные задачи · ${stats.done} из ${course.length}</div><div class="sm">Дополнительные · ${additional.filter(done).length} из ${additional.length}</div><button class="bank-link" data-act="bank" aria-pressed="${view==='bank'}">${ic('book')}Экзамен · 2 варианта${ic('right')}</button></div>`+
 (pins.size?`<details class="pins" ${pinsOpen?'open':''}><summary>${ic('pin')}Закладки · ${pins.size}${ic('down')}</summary>${[...pins].map(id=>`<button data-act="topic" data-id="${id}">${esc(get(id).name)}</button>`).join('')}</details>`:'')+
 units.map((name,i)=>`<div class="chapter ${expanded===i?'open':''}">
 <button class="chap" data-act="unit" data-i="${i}" title="Открыть теорию первого урока">${ic(['bank','clock','trend','pie'][i])}<span>${esc(name)}</span></button>
 <button class="chapter-toggle" data-act="toggleUnit" data-i="${i}" aria-label="Темы раздела «${esc(name)}»" aria-expanded="${expanded===i}">${ic(expanded===i?'up':'down')}</button>
 </div>`+
 (expanded===i?' <div class="topics">'+list(i).map(t=>topicMenu(t,stats)).join('')+'</div>':'')).join('')+
 `<div class="sidefooter"><button data-act="errors">${ic('repeat')}Разобрать ошибки</button><span class="tag">${stats.miss.length}</span></div>`;
 panel.scrollTop=y;
}
function math(x){
 let c=x.c.map(math),s=esc(x.s);
 if(x.k==='text')return s;
 if(x.k==='line')return c.join('');
 if(['sup','sub'].includes(x.k))return '<'+x.k+'>'+s+c.join('')+'</'+x.k+'>';
 return '<span class="'+x.k+'"><span>'+c[0]+'</span>'+(x.k==='sum'?'<i>∑</i>':'')+'<span>'+c[1]+'</span></span>';
}
function formula(f,opened=false){
 return `<div class="formula-row" data-n="${f.n}">${sheetButton(f.n)}<details class="formula" ${opened?'open':''}><summary><span class="num">№${f.n}</span> ${esc(f.title)} ${ic('down')}</summary><div class="equation">${f.eq.map(x=>'<div>'+math(x)+'</div>').join('')}</div>
 <div class="legend">${f.legend.split('  ').map(x=>'<div>'+fmt(x)+'</div>').join('')}</div>${f.note?'<p class="sm">'+fmt(f.note)+'</p>':''}<div class="sub">${esc(f.ref)}</div>
 ${interpret(interpretation.metrics[f.n])}</details></div>`;
}
function explain(){
 const t=now();
 $('#explain').hidden=!theory;
 $('#theory').setAttribute('aria-expanded',theory);
 $('#theory').innerHTML=(theory?'Свернуть':'Формулы и пример')+ic(theory?'up':'down');
 $('#explain').innerHTML=theory?`<p>${esc(t.idea)}</p><h3>Пример с другими числами</h3><p>${esc(t.example)}</p>${activeTask().refs.map((n,i)=>formula(ff(n),i===0)).join('')}`:'';
}
function exercisePrompt(a){
 if(a.original)return '<p class="intro paper-prompt">'+esc(a.q)+'</p>'+(a.assumption?'<p class="clarification"><b>Допущение для проверки.</b> '+esc(a.assumption)+'</p>':'');
 const cols=a.data.length%3===0?3:a.data.length%2===0?2:3;
 return `${a.intro?'<p class="intro">'+esc(a.intro)+'</p>':''}${a.assumption?'<p class="clarification"><b>Уточнение.</b> '+esc(a.assumption)+'</p>':''}${a.data.length?`<div class="facts" style="--cols:${cols}">${a.data.map(([label,value])=>`<div class="fact"><span>${esc(label)}</span><b>${esc(value)}</b></div>`).join('')}</div>`:''}
 <p class="question">${esc(a.q)}</p>`;
}
function exerciseFields(a,d){
 if(a.essay)return essayFields(a,d);
 const single=a.fields.length===1;
 return `<div class="inputs">
 ${a.fields.map((f,i)=>f.options?choices(f,i,d.values[i]):`<label class="input">${single?'':esc(f.name)}<span class="field"><input autocomplete="off" type="text" inputmode="${f.value<0?'text':'decimal'}" aria-label="${esc(f.name)}" maxlength="40" aria-describedby="field${i} notice" data-input="${i}" value="${esc(d.values[i])}" placeholder="${single?'Введи ответ':'Ответ'}"><span>${esc(f.unit)}</span></span><em id="field${i}" hidden></em></label>`).join('')}</div>`;
}
function exerciseNotice(a){
 return `<div id="notice" role="alert"></div>${a.fields.some(f=>!f.options&&!Number.isInteger(f.value))||a.fields.some(f=>f.unit==='%')?`<p class="rounding">Округляй в конце до ${a.fields.some(f=>f.digits===3)?'трёх':'двух'} знаков.${a.fields.some(f=>f.unit==='%')?' Для 12% введи 12.':''}</p>`:''}`;
}
function learn(){
 const t=activeTask(),v=vr(),a=variant(),d=draft(),single=a.fields.length===1;
 const numeric=a.fields.some(f=>!f.options),quiz=!numeric;
 const last=historyFor(t,v).filter(e=>e.type==='check').at(-1);
 if(!feedback&&last&&(!a.essay||d.comparing&&last.note===d.note.trim())&&JSON.stringify(d.values)===JSON.stringify(last.values))feedback=last;
 $('#main').innerHTML=`<div class="practice-content">${toolbar(false)}
 ${t.paper?'<button class="link bank-back" data-act="bank">'+ic('left')+'Все задания экзамена</button>':''}
 <h1>${esc(t.title)}</h1>
 <section class="box" id="exercise"><div class="between exercise-head"><div class="headgroup"><h2>${a.essay?'Развёрнутый ответ':quiz?'Вопрос':'Задача'}</h2><span class="tag">${t.paper?'Экзамен · вес '+t.paper.weight:t.lessonId?'Доп. задание · №'+t.number:'Вариант '+(v+1)+' из 3'}</span></div>
 ${t.lessonId?'':'<button data-act="variant" class="plain" title="Переключить вариант, сохранив черновик">'+ic('shuffle')+(a.details?'Другой вариант':'Другие числа')+'</button>'}</div>
 ${exercisePrompt(a)}
 ${numeric?gridPanel(d):''}
 <form id="answerForm" novalidate><div class="answers ${single&&numeric?'single':''}">${exerciseFields(a,d)}
 <div class="actions"><button type="submit" class="primary">${a.essay?(d.comparing?'Сохранить самооценку':'Сверить ответ'):'Проверить'}</button>${a.essay&&d.comparing?'<button type="button" class="plain" data-act="rewrite">Написать заново</button>':''}<button type="button" class="plain" data-act="hint" id="hintBtn" aria-controls="hint" aria-expanded="${hint}">${ic('bulb')}Подсказка</button></div></div>
 ${exerciseNotice(a)}</form>
 <div class="hint" id="hint" ${hint?'':'hidden'}>${esc(a.details?.hint||t.hint)}</div>
 <div id="response" aria-live="polite"></div>
 <button id="theory" data-act="theory" class="link" aria-controls="explain"></button>
 <div id="explain" class="explain" hidden></div>
 ${a.essay?'':`<details class="work" ${d.note||t.paper&&numeric?'open':''}><summary>${ic('edit')}Ход решения и вопрос ${ic('down')}</summary>
 <textarea id="note" maxlength="1600" placeholder="Напиши свои расчёты или задай вопрос по этому шагу…" aria-label="Ход решения и вопрос">${esc(d.note)}</textarea>
 <div class="between"><span class="sm" id="noteState">При проверке текст попадёт в журнал.</span><button class="linebtn" data-act="note">Сохранить в журнал</button></div></details>`}</section>
 <div class="meta"><span>${t.paper?'Экзамен · 28.12.2026 · Вариант '+t.paper.form+' · №'+t.number+' · Разбор тренажёра':a.details?'Адаптация · '+esc(a.details.source)+' · Вопрос о PVGO добавлен в тренажёре':(t.lessonId?'Теория финансов · адаптация':'По мотивам ВШЭ · '+['Отчётность','TVM','Инвестиции','CAPM и WACC'][t.u])+' №'+t.number}</span><button class="plain" data-act="show">${ic('help')}${solution?'Скрыть разбор':'Показать разбор'}</button></div></div>`;
 if(numeric)mountGrid(d,a);
 explain();respond();
 $('#answerForm').onsubmit=e=>{e.preventDefault();check()};
}
function respond(){
 const a=variant(),t=activeTask(),box=$('#response');
 let flags=feedback?grade(t,vr(),feedback.values):[],win=flags.length&&flags.every(Boolean),n=flags.filter(Boolean).length;
 all('[data-input]').forEach(el=>{
  const i=+el.dataset.input;
  let state=flags.length?(flags[i]?'ok':'bad'):'';
  el.className=state;el.setAttribute('aria-invalid',state==='bad');
  let lab=$('#field'+i);lab.hidden=!state||flags.length===1;lab.className=flags[i]?'good':'bad';lab.textContent=flags[i]?'Верно':'Проверь этот показатель';
 });
 all('.choices').forEach(el=>{
  const i=+el.querySelector('input').dataset.choice;
  const lab=$('#field'+i);
  lab.hidden=!flags.length||flags.length===1;lab.className=flags[i]?'good':'bad';lab.textContent=flags[i]?'Верно':'Проверь выбор';
  el.setAttribute('aria-invalid',String(!!flags.length&&!flags[i]));
 });
 let why=a.details?.hint||t.hint;
 if(t.id==='F2'&&flags[0]&&!flags[1])why='NOPAT рассчитан верно. Верни амортизацию, затем вычти стоимость оборудования и прирост оборотного капитала.';
 if(t.id==='F3'&&flags[0]&&flags[1]&&!flags[3])why='Для срока хранения раздели средние запасы на себестоимость и умножь на 365. Выручка здесь не нужна.';
 if(flags.length===1&&!win&&!a.fields[0].options){
 let x=parse(feedback.values[0],a.fields[0]),y=a.fields[0].value;
 if(y!==0&&Math.abs(x+y)<.005)why='Значение по модулю совпадает. Проверь знак и то, как сформулирован вопрос.';
 else if(a.fields[0].unit==='%'&&Math.abs(x*100-y)<.005)why='Переведи долю в проценты. Например, для 0,15 в этом поле нужно ввести 15.';
 }
 const canNext=taskIndex()<practiceSteps.length-1;
 box.innerHTML=(flags.length?`<div class="feedback ${win?'':'fail'}"><h3>${ic(win?'check':'edit')}${a.essay?essayScore(feedback.values):win?'Верно!':flags.length>1?'Верно '+n+' из '+flags.length:'Попробуй ещё раз'}</h3>
 <p>${a.essay?(win?'Все критерии отмечены.':'Сравни пропущенные пункты с примером выше.'):win?esc(output(t,vr(),[],true)):esc(why)}</p></div>`:'')+
 (solution?`<div class="solution"><h3>Решение по шагам</h3><ol>${a.solution.map(x=>'<li>'+esc(x)+'</li>').join('')}</ol>${a.details?'<p class="sm">'+esc(a.details.change)+'</p>':''}${sheetRefs(t)}</div>`:'')+
 (flags.length||solution?`<div class="bottom">${win?`<button class="primary" data-act="${canNext?'next':'log'}">${nextTaskLabel()}</button>`:''}
 ${solution&&!t.lessonId?'<button data-act="variant" class="link">'+(a.details?'Другой вариант':'Решить с другими числами')+'</button>':''}${!win&&flags.length?'<button class="plain" data-act="retry">Исправить ответ</button>':''}</div>`:'');
}
function check(){
 if(gradeEssay(variant(),draft()))return;
 const answers=grade(activeTask(),vr(),draft().values),invalid=answers.indexOf(null);
 if(invalid>=0){
  const option=$('[data-choice="'+invalid+'"]');
  $('#notice').textContent=option?'Выбери ответ.':'Введи число в каждое поле. Можно использовать запятую или точку.';
  (option||$('[data-input="'+invalid+'"]')).focus();return;
 }
 $('#notice').textContent='';
 if(!feedback||JSON.stringify(feedback.values)!==JSON.stringify(draft().values)||feedback.note!==draft().note.trim())feedback=record('check');
 respond();$('#response').scrollIntoView({block:'nearest'});
}
function goto(t,v){
 if(!t)return;
 setTask(t,v);expanded=t.u;expandedTopic=now().id;
 feedback=null;theory=hint=solution=false;view=lastStudy='learn';logFilter='all';save();render();window.scrollTo(0,0);$('#main').focus({preventScroll:true});
}
function catalog(){
 $('#main').innerHTML=`<button class="link" data-act="back">${ic('left')}${lastStudy==='learn'?'К задаче':'К уроку'} · ${esc(now().name)}</button>
 <div class="catalog-head"><h1>Формулы</h1>
 <button type="button" class="sheet-link" data-act="sheetDownload">
 ${ic('download')}<span>Скачать шпаргалку А4<small></small></span></button></div>
 <div class="sheet-manage"><div class="sheet-actions">
 <button data-act="sheetAll">Выбрать все ${sheetIds.length}</button>
 <button data-act="sheetClear">Очистить шпаргалку</button>
 <button data-act="sheetReset">Вернуть исходные ${sheetDefaults.length}</button>
 <button data-act="sheetUndo" hidden>Отменить изменение</button>
 </div><p class="sm" id="sheetInfo"></p></div>
 <div class="searchbox">${ic('search')}<input type="search" id="search" aria-label="Поиск формул" placeholder="Номер, показатель или обозначение" value="${esc(find)}" aria-keyshortcuts="/"></div>
 <div class="filters">${[['all','Все · '+formulas.length],['my','В шпаргалке'],['rest','Не в шпаргалке'],['task','К текущей задаче · '+topicRefs().size]].map(([k,label])=>`<button class="${filter===k?'active':''}" aria-pressed="${filter===k}" data-act="filter" data-f="${k}">${label}</button>`).join('')}</div>
 <p id="matches" role="status" class="sm"></p><div class="box formulaList" id="formulas"></div>`;
 sheetCount();showFormulas();
}
function showFormulas(){
 const norm=x=>String(x).toLowerCase().replaceAll('ё','е').replace(/№/g,'').trim(),query=norm(find);
 const relevant=topicRefs();
 const filtered=formulas.filter(f=>{
  if(filter==='task'&&!relevant.has(f.n))return false;
  if(filter==='my'&&!sheetSelection.has(f.n))return false;
  if(filter==='rest'&&sheetSelection.has(f.n))return false;
  return !query||(/^\d+$/.test(query)?+query===f.n:norm(f.title+' '+f.legend+' '+f.note).includes(query));
 });
 $('#matches').textContent='Найдено формул · '+filtered.length;
 let empty='Совпадений нет. Измени запрос или фильтр.';
 if(!query&&filter==='my')empty='Шпаргалка пуста. Открой все формулы и нажми «Добавить».';
 if(!query&&filter==='rest')empty='Все формулы уже в шпаргалке.';
 $('#formulas').innerHTML=filtered.length?filtered.map(f=>formula(f,filtered.length===1)).join(''):'<div class="empty">'+empty+'</div>';
}

function date(e){return new Date(e.at).toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}
// A portable copy contains journal entries only. Never copy or enqueue server state.
const journalFormat='korpfin-journal-v1';
function journalPanel(){
 if(server)return '';
 return `<details class="journal-copy" ${stored?'':'open'}>
 <summary>${ic(stored?'download':'help')}${stored?'Сохранить или перенести решения':'Автосохранение недоступно'}${ic('down')}</summary>
 <p>${stored?'Решения сохраняются в этом браузере. Если очистить данные сайта, история исчезнет.':'Браузер не смог записать данные. Скачай копию до закрытия страницы.'}</p>
 <p>Чтобы продолжить на другом устройстве, скачай журнал и открой файл там через «Загрузить журнал». В копию входят все попытки, разборы и заметки. Черновики, таблицы и подборка формул останутся здесь.</p>
 <div class="row"><button class="linebtn" data-act="journalExport" ${events.length?'':'disabled'}>Скачать журнал</button>
 <button class="linebtn" data-act="journalImport">Загрузить журнал</button></div>
 <input type="file" id="journalFile" accept=".json,application/json" hidden>
 </details>`;
}
function exportJournal(){
 if(server||!events.length)return;
 const blob=new Blob([JSON.stringify({format:journalFormat,events})],{type:'application/json'});
 const link=document.createElement('a'),url=URL.createObjectURL(blob);
 link.href=url;link.download='КорпФин_журнал_'+new Date().toISOString().slice(0,10)+'.json';
 document.body.append(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function readJournal(text){
 const data=JSON.parse(text);
 if(data?.format!==journalFormat||!Array.isArray(data.events)||!data.events.length||data.events.length>10000)throw Error('format');
 const seen=new Set(events.map(e=>e.key)),fresh=[];
 for(const raw of data.events){
  const {id,v,at,key,type,values,note,hint}=raw;
  const task=get(id);
  if(!task||!Number.isInteger(v)||v<0||v>=task.variants.length||
   typeof key!=='string'||!/^[a-z0-9-]{12,70}$/.test(key)||typeof at!=='string'||new Date(at).toISOString()!==at||
   !['check','note','show'].includes(type)||typeof note!=='string'||note.length>1600||typeof hint!=='boolean'||
   !Array.isArray(values)||values.length!==task.variants[v].fields.length||
   !values.every(x=>typeof x==='string'&&x.length<=40)||(type==='check'&&grade(task,v,values).includes(null)))throw Error('entry');
  if(!seen.has(key)){fresh.push({id,v,at,key,type,values,note,hint});seen.add(key)}
 }
 return fresh;
}
async function previewJournal(file){
 if(server||!file)return;
 if(file.size>16*1024*1024)return toast('Файл больше 16 МБ. Выбери копию журнала.');
 let fresh;
 try{fresh=readJournal(await file.text())}
 catch{return toast('Не удалось прочитать журнал. Выбери JSON из этого тренажёра.')}
 if(view!=='log'||$('#modal').open)return;
 if(!fresh.length)return toast('Все записи уже есть в журнале');
 const modal=$('#modal');
 modal.innerHTML=`<h2 id="modalHeading">Добавить решения в журнал?</h2>
 <p>Новых записей — ${fresh.length}. Твои решения и черновики сохранятся. Повторы пропускаются.</p>
 <div class="row"><button class="primary" id="journalAdd">Добавить записи</button>
 <button class="linebtn" data-act="close">Отмена</button></div>`;
 $('#journalAdd').onclick=()=>{
  modal.close();
  const prior=events;
  events=events.concat(fresh).sort((a,b)=>a.at.localeCompare(b.at));
  save();
  if(!stored){
   events=prior;save();
   return toast('Браузер не сохранил файл. Журнал остался без изменений.');
  }
  logFilter='all';render();toast('Добавлено записей — '+fresh.length);
 };
 modal.showModal();
}
document.addEventListener('change',e=>{
 if(e.target.id!=='journalFile')return;
 const [file]=e.target.files;e.target.value='';previewJournal(file);
});
function log(){
 const s=totals(),scount=s.checks.filter(pass).length;
 const rows=events.slice().reverse().filter(e=>logFilter==='all'||(logFilter==='notes'?e.note:s.miss.includes(e)));
 $('#main').innerHTML=`<div class="trail">Журнал занятий</div><h1>Результаты</h1><p class="sm" style="margin-bottom:14px">Разминки · ${course.filter(t=>done(t.mini)).length} из ${course.length} &nbsp; Дополнительные задачи · ${additional.filter(done).length} из ${additional.length}</p>
 <div class="box metric"><div><b>${s.done} из ${course.length}</b><span class="sm">Основных задач</span></div><div><b>${scount} из ${s.checks.length}</b><span class="sm">Верных попыток с разминкой</span></div><div><b>${s.miss.length}</b><span class="sm">На повторение</span></div></div>
 ${exam?examJournal():''}
 ${journalPanel()}
 <div class="filters">${[['all','Весь журнал'],['errors','К повторению'],['notes','С записями']].map(([k,l])=>`<button aria-pressed="${logFilter===k}" data-act="logfilter" data-f="${k}" class="${logFilter===k?'active':''}">${l}</button>`).join('')}</div>
 ${rows.length?rows.map(e=>{
 const t=get(e.id),ok=pass(e),a=t.variants[e.v];
 const opened=historyFor(t,e.v).some(x=>x.type==='show'&&x.at<=e.at);
 return `<article class="box entry"><div class="between"><h3>${esc(t.title)}</h3><span class="tag ${e.type==='check'?ok?'good':'bad':''}">${statusOf(e,t)}</span></div>
 <div class="sub">${date(e)} · ${t.lessonId?'Дополнительная задача':'Вариант '+(e.v+1)}${e.hint?' · С подсказкой':''}${opened&&e.type==='check'?' · После разбора':''}</div>
 ${e.values.some(Boolean)?'<p>'+esc(output(t,e.v,e.values))+'</p>':''}${e.note?'<p><b>Запись</b> · '+esc(e.note)+'</p>':''}
 <details><summary>Условие и решение ${ic('down')}</summary><p>${esc(exerciseText(t,e.v))}</p><p>${esc(a.solution.join('\n'))}</p>${sheetRefs(t)}</details>
 <button class="link" data-act="go" data-id="${t.id}" data-v="${e.v}">Открыть задачу</button></article>`;
 }).join(''):`<div class="box empty"><h2>${logFilter==='errors'?'Нет задач на повторение':logFilter==='notes'?'В журнале пока нет записей':'Здесь появятся твои решения'}</h2><p>${logFilter==='errors'?'Сюда попадут задачи с ошибкой или открытым разбором до верного ответа.':logFilter==='notes'?'В задаче раскрой «Ход решения и вопрос» и сохрани текст в журнал.':'Реши задачу и нажми «Проверить», чтобы сохранить первую попытку.'}</p><button class="primary" data-act="learn">К обучению</button></div>`}`;
}
function report(){
 const s=totals(),items=events.slice().reverse(),ids=new Set();
 const unique=items.filter(e=>{let k=e.id+'/'+e.v;if(ids.has(k))return false;ids.add(k);return true});
 const relevant=unique.filter((e,i)=>i===0||!pass(e)||historyFor(get(e.id),e.v).some(x=>x.note||x.type==='show'||(x.type==='check'&&!pass(x))));
 const lines=['КорпФин. Проверь мои решения и вопросы, объясни ошибки по шагам и дай похожую задачу по самой сложной теме.',
 `Решено ${s.done}/${course.length} основных и ${additional.filter(done).length}/${additional.length} дополнительных. Проверок ${s.checks.length}, из них верных ${s.checks.filter(pass).length}. На повторение ${s.miss.length}.`];
 function add(t,v,h){
  const a=t.variants[v];
  lines.push('',`${t.id} · ${t.title}${t.lessonId?'':', вариант '+(v+1)}`,exerciseText(t,v));
  for(const e of h)lines.push(`${date(e)} · ${statusOf(e,t)}${e.hint?' (подсказка)':''}. ${output(t,v,e.values)}${e.note?'\nЗапись ученика — '+e.note:''}`);
  if(h.length)lines.push('Ответ для сверки — '+output(t,v,[],true));
 }
 if(exam&&examFinished(exam))appendExamReport(lines);
 for(const e of relevant)add(get(e.id),e.v,historyFor(get(e.id),e.v));
 const active=lastStudy==='reading'?now().mini:activeTask(),numV=active.mainId?0:vr();
 const d=active.mainId?(drafts[active.id+'-0']||{values:[''],note:''}):draft(),last=historyFor(active,numV).at(-1);
 if((d.note||d.values.some(Boolean))&&(!last||last.note!==d.note.trim()||JSON.stringify(last.values)!==JSON.stringify(d.values))){
 add(active,numV,[]);lines.push('Черновик — '+output(active,numV,d.values)+' '+d.note)
 }else if(!events.length)add(active,numV,[]);
 return lines.join('\n');
}
function share(){
 const modal=$('#modal'),hasCloud=server&&online&&!queue.length;
 modal.innerHTML=`<div class="between"><h2 id="modalHeading">На проверку в ChatGPT</h2><button class="mini" aria-label="Закрыть" data-act="close">${ic('close')}</button></div>
 <p>${hasCloud?'Записи сохранены на сервере этой установки. Для разбора в чате скопируй отчёт и отправь его самостоятельно.':server?'Пока нет подтверждения синхронизации. Скопируй отчёт и вставь его в чат.':'Результаты хранятся в этом браузере. Чтобы обсудить решения, скопируй отчёт и вставь его в чат.'}</p>
 <p class="sm">В отчёт входят последняя задача, ошибки, записи и текущий черновик. Сообщение в чат автоматически не отправляется.</p>
 <textarea id="report" readonly aria-label="Отчёт для чата">${esc(report())}</textarea>
 <div class="row"><button class="primary" data-act="copy">${ic('copy')}Скопировать</button><button class="linebtn" data-act="download">${ic('download')}Скачать .txt</button></div><div id="copymsg" role="status" class="sm"></div>`;
 modal.showModal();
}
function render(){
 menu(false);
 if(view==='bank'&&location.hash!=='#exam-bank')history.replaceState(null,'','#exam-bank');
 if(location.hash==='#exam-bank'&&view!=='bank')history.replaceState(null,'',location.pathname+location.search);
 if(location.hash==='#pvgo'&&(view!=='reading'||now().id!=='T9'))history.replaceState(null,'',location.pathname+location.search);
 document.body.classList.toggle('testing',view==='exam');
 all('#tabs button').forEach(x=>{x.classList.toggle('active',x.dataset.act===view);x.setAttribute('aria-pressed',x.dataset.act===view)});
 if(view==='exam')$('#side').replaceChildren();else side();
 syncLabel();
 showInMenu($('#side .sel')?.closest('.topic-group'));
 $('[data-act="form"]').title='Поиск по формулам (/)';
 if(view==='exam')renderExam();else if(view==='bank')examIndex();else if(view==='reading')lecture();else if(view==='learn')learn();else if(view==='form')catalog();else log();
 document.title=$('#main h1').textContent+' · КорпФин';
}
document.addEventListener('input',e=>{
 const el=e.target;
 if(view==='exam'){handleExamInput(el);return}
 if(el.id==='essayText'){draft().note=el.value;$('#notice').textContent='';save();return}
 if(el.dataset.choice!==undefined){changeChoice(el);return}
 if(el.id==='search'){find=el.value;showFormulas();return}
 if(el.id==='note'){draft().note=el.value;$('#noteState').textContent=stored?'Черновик в этом браузере':'Временный черновик';save();return}
 if(el.dataset.input!==undefined){draft().values[+el.dataset.input]=el.value;$('#notice').textContent='';if(feedback){feedback=null;respond()}save()}
});
document.addEventListener('click',async e=>{
 const b=e.target.closest('button,[data-act]');if(!b)return;
 const {act,id,v,i,f}=b.dataset;
 if(view==='exam'){
  if(act==='reading'||act==='exitExam')switchView(lastStudy);
  else if(act==='startExam')startExam();
  else if(act==='examStep')goExam(Number(i));
  else if(act==='examNext')nextExam();
  return;
 }
 if(['reading','learn','form','log','errors','exam','bank'].includes(act)){switchView(act==='errors'?'log':act,act==='errors');return}
 switch(act){
 case 'sheetToggle':case 'sheetClear':case 'sheetAll':case 'sheetReset':case 'sheetUndo':updateSheet(b);break;
 case 'sheetDownload':downloadSheet();break;
 case 'back':switchView(lastStudy);break;
 case 'jump':toSection(document.getElementById(id));break;
 case 'focus':toggleFocus(true);$('[data-act="exitFocus"]').focus({preventScroll:true});break;
 case 'exitFocus':toggleFocus(false);showInMenu($('#side .sel')?.closest('.topic-group'));$('[data-act="focus"]')?.focus({preventScroll:true});break;
 case 'pin':{
  const k=now().id;
  if(pins.has(k))pins.delete(k);else pins.add(k);
  b.setAttribute('aria-pressed',pins.has(k));b.title=pins.has(k)?'Удалить закладку':'Добавить закладку';
  save();side();toast(pins.has(k)?'Тема в закладках':'Закладка удалена');break;
 }
 case 'go':if(get(id).mainId)goTheory(get(get(id).mainId),true);else goto(get(id),v);break;
 case 'topic':expandedTopic=id;goTheory(get(id));break;
 case 'toggleTasks':toggleTasks(b);break;
 case 'priorReading':goTheory(course[index-1]);break;
 case 'nextReading':goTheory(course[index+1]);break;
 case 'exercise':goto(get(id),v);break;
 case 'practice':goto(activeTask());break;
 case 'prev':moveTask(-1);break;
 case 'next':moveTask(1);break;
 case 'menu':menu(!document.body.classList.contains('menu'));break;
 case 'closemenu':menu(false);$('[data-act="menu"]').focus();break;
 case 'unit':goTheory(list(+i)[0]);break;
 case 'toggleUnit':expanded=expanded===+i?-1:+i;side();$('.chapter-toggle[data-i="'+i+'"]').focus();break;
 case 'theory':theory=!theory;explain();break;
 case 'variant':goto(now(),(vr()+1)%3);if($('#answerForm').getBoundingClientRect().top>innerHeight-65)$('#exercise').scrollIntoView({block:'center'});break;
 case 'hint':hint=!hint;if(hint){draft().hint=true;save()}$('#hint').hidden=!hint;b.setAttribute('aria-expanded',hint);if(hint)$('#hint').scrollIntoView({block:'nearest'});break;
 case 'rewrite':{
  const d=draft();d.comparing=false;d.values=[''];feedback=null;solution=false;save();render();$('#essayText').focus();break;
 }
 case 'retry':{
  const field=$('.field input.bad, .choices[aria-invalid="true"] input');
  field?.focus();if(field?.type==='text')field.select();break;
 }
 case 'show':
  solution=!solution;
  if(solution&&!historyFor(activeTask(),vr()).some(x=>x.type==='show'||pass(x)))record('show');
  $('.meta button').innerHTML=ic('help')+(solution?'Скрыть разбор':'Показать разбор');
  respond();if(solution)$('#response').scrollIntoView({block:'nearest'});break;
 case 'note':
  if(!draft().note.trim()){$('#noteState').textContent='Сначала напиши вопрос или ход решения.';$('#note').focus();break}
  record('note');$('#noteState').textContent='Запись добавлена в журнал';toast('Запись добавлена в журнал');break;
 case 'filter':filter=f;catalog();$('.filters .active').focus({preventScroll:true});break;
 case 'logfilter':logFilter=f;log();$('.filters .active').focus({preventScroll:true});break;
 case 'journalExport':exportJournal();break;
 case 'journalImport':$('#journalFile').click();break;
 case 'share':share();break;
 case 'close':$('#modal').close();break;
 case 'copy':{
  const area=$('#report');let ok=false;
  try{await navigator.clipboard.writeText(area.value);ok=true}catch{area.focus();area.select();try{ok=document.execCommand('copy')}catch{}}
  $('#copymsg').textContent=ok?'Скопировано. Вставь отчёт в чат.':'Текст выделен. Скопируй его сочетанием ⌘C или Ctrl+C.';break;
 }
 case 'download':{
  const a=document.createElement('a'),url=URL.createObjectURL(new Blob([$('#report').value],{type:'text/plain;charset=utf-8'}));a.href=url;a.download='КорпФин_разбор.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),4000);break;
 }
 }
});
document.addEventListener('keydown',e=>{
 if(view==='exam'||$('#modal').open||e.isComposing||e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.key==='Escape'){
  if(document.body.classList.contains('menu')){menu(false);$('[data-act="menu"]').focus()}
  else if(view==='form'){e.preventDefault();switchView(lastStudy)}
  else if(document.body.classList.contains('focused'))$('[data-act="exitFocus"]').click();
 }else if(e.key==='/'&&!e.target.matches('input,textarea,[contenteditable]')){
  e.preventDefault();if(view!=='form')switchView('form');
  $('#search').focus();$('#search').select();
 }
});
matchMedia('(max-width:940px)').addEventListener('change',()=>menu(false));
initSheet();render();sync(true);
