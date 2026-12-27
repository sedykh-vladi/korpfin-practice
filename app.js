'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const icons={
 menu:'M4 6h16M4 12h16M4 18h16',book:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14',
 fx:'M3 19c4 3 6-1 7-7l1-5c1-5 3-5 6-4M5 10h10m0 3 6 7m0-7-6 7',
 chart:'M4 4v16h17M9 15v-4m5 4V5m5 10V8',send:'m21 3-7 18-4-7-7-4 18-7Zm0 0L10 14',
 bank:'m3 9 9-6 9 6H3Zm2 3v5m4-5v5m6-5v5m4-5v5M3 20h18',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
 trend:'m3 17 6-6 4 4 8-9m-6 0h6v6',pie:'M10 3a9 9 0 1 0 11 11H10ZM14 2v8h8a9 9 0 0 0-8-8Z',
 right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',down:'m6 9 6 6 6-6',up:'m6 15 6-6 6 6',
 repeat:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l3 2',check:'m5 12 4 4 10-10',close:'m6 6 12 12M6 18 18 6',
 shuffle:'M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q2 0 4-3m5-6q2-3 4-3h3m-3-3 3 3-3 3',
 bulb:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Zm1 4h4',
 edit:'M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7M17 3l4 4-10 10-5 1 1-5Z',
 cloud:'M6 17a5 5 0 1 1 0-10 7 7 0 0 1 13 3 4 4 0 0 1-1 8m-10-3 3 3 5-6',
 copy:'M9 9h12v12H9zM5 15H3V3h12v2',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
 help:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm-3-13a3 3 0 1 1 5 2l-2 2v1m0 3h.01',
};
const ic=name=>`<svg class="ic ${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
all('[data-icon]').forEach(x=>x.insertAdjacentHTML('afterbegin',ic(x.dataset.icon)));
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const fmt=s=>esc(s).replace(/\*\s*([^*]+?)\s*\*/g,'<b>$1</b>').replace(/_\{([^}]+)\}/g,'<sub>$1</sub>').replace(/\^\{([^}]+)\}/g,'<sup>$1</sup>');
const questions=course.flatMap(t=>[t,t.mini]);
const get=id=>questions.find(t=>t.id===id), list=u=>course.filter(t=>t.u===u),ff=n=>formulas.find(f=>f.n===n);
const scope='__SCOPE__',server=location.protocol!=='file:'&&scope!=='offline'&&scope!=='public',storage='korpfin-practice-v1-'+scope;
let stored=true,online=false,syncing=false,cache={};
try{cache=JSON.parse(localStorage.getItem(storage)||'{}')||{}}catch{stored=false}
let events=cache.events||[],queue=cache.queue||[],drafts=cache.drafts||{},picked=cache.picked||{},index=get(cache.id)?course.findIndex(t=>t.id===cache.id):0;
let view='reading',expanded=course[index].u,filter='all',logFilter='all',find='',theory=false,solution=false,hint=false,feedback=null,timer;
const now=()=>course[index],vr=()=>picked[now().id]||0,variant=()=>now().variants[vr()],key=()=>now().id+'-'+vr(),draft=()=>drafts[key()]??={values:variant().fields.map(()=>''),note:'',hint:false};
const historyFor=(t,v)=>events.filter(e=>e.id===t.id&&(v===undefined||e.v===v));
const pass=e=>e.type==='check'&&grade(get(e.id),e.v,e.values).every(Boolean);
const done=t=>historyFor(t).some(pass);
function pendingMistake(t){return [0,1,2].find(v=>{const a=historyFor(t,v).filter(e=>e.type!=='note');return a.length&&!pass(a.at(-1))})}
function totals(){return {done:course.filter(done).length,miss:questions.filter(t=>pendingMistake(t)!==undefined),checks:events.filter(e=>e.type==='check')}}
function save(){
 try{localStorage.setItem(storage,JSON.stringify({events,queue,drafts,picked,id:now().id}));stored=true}catch{stored=false}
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
   if(last&&!cache.id&&!document.activeElement?.matches('input,textarea')&&!location.hash&&!theory&&view==='learn'&&index===0&&!draft().values.some(Boolean)&&!draft().note){index=course.indexOf(get(last.id));picked[last.id]=last.v;expanded=now().u;cache.id=last.id;render()}
   if(view==='learn'||view==='reading')side();else if(view==='log')render();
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
 const d=mini?drafts[mini.id+'-0']:draft(),e={id:mini?mini.id:now().id,v:mini?0:vr(),at:new Date().toISOString(),key:crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2),type,values:[...d.values],note:d.note.trim(),hint:d.hint};
 events.push(e);if(server)queue.push(e);save();side();sync();return e
}
window.addEventListener('online',()=>sync(true));setInterval(()=>{if(server&&queue.length)sync()},24000);
function side(){
 const stats=totals();
 $('#side').innerHTML=`<div class="prog"><div class="between"><h2>Программа</h2><span class="sm">${Math.round(100*stats.done/course.length)}%</span></div>
 <div class="track"><span style="width:${stats.done*4}%"></span></div><div class="sm">Решено ${stats.done} из 25 задач</div></div>`+
 units.map((name,i)=>`<button class="chap ${expanded===i?'open':''}" data-act="unit" data-i="${i}" aria-expanded="${expanded===i}">${ic(['bank','clock','trend','pie'][i])}<span>${name}</span><span class="last">${ic(expanded===i?'up':'down')}</span></button>`+
 (expanded===i?' <div class="topics">'+list(i).map(t=>{
 const active=t===now()&&['reading','learn'].includes(view),ok=done(t),bad=pendingMistake(t)!==undefined||pendingMistake(t.mini)!==undefined;
 return `<button data-act="topic" data-id="${t.id}" class="topic ${active?'sel':''}" ${active?'aria-current="step"':''}><span class="dot ${bad?'miss':ok?'done':''}">${bad?'!':ok?ic('check'):''}</span>${esc(t.name)}</button>`}).join('')+'</div>':'')).join('')+
 `<div class="sidefooter"><button data-act="errors">${ic('repeat')}Разобрать ошибки</button><span class="tag">${stats.miss.length}</span></div>`;
}
function math(x){
 let c=x.c.map(math),s=esc(x.s);
 if(x.k==='text')return s;
 if(x.k==='line')return c.join('');
 if(['sup','sub'].includes(x.k))return '<'+x.k+'>'+s+c.join('')+'</'+x.k+'>';
 return '<span class="'+x.k+'"><span>'+c[0]+'</span>'+(x.k==='sum'?'<i>∑</i>':'')+'<span>'+c[1]+'</span></span>';
}
function formula(f,opened=false){
 return `<details class="formula" ${opened?'open':''}><summary><span class="num">№${f.n}</span> ${esc(f.title)} ${ic('down')}</summary><div class="equation">${f.eq.map(x=>'<div>'+math(x)+'</div>').join('')}</div>
 <div class="legend">${f.legend.split('  ').map(x=>'<div>'+fmt(x)+'</div>').join('')}</div>${f.note?'<p class="sm">'+fmt(f.note)+'</p>':''}<div class="sub">${esc(f.ref)}${f.chosen?' · Подборка':''}</div></details>`;
}
function explain(){
 const t=now();
 $('#explain').hidden=!theory;
 $('#theory').setAttribute('aria-expanded',theory);
 $('#theory').innerHTML=(theory?'Свернуть':'Формулы и пример')+ic(theory?'up':'down');
 $('#explain').innerHTML=theory?`<h3>Пример с другими числами</h3><p>${esc(t.example)}</p>${t.refs.map((n,i)=>formula(ff(n),i===0)).join('')}`:'';
}
function learn(){
 const t=now(),v=vr(),a=variant(),d=draft(),arr=list(t.u),pos=arr.indexOf(t)+1,single=a.fields.length===1;
 const last=historyFor(t,v).filter(e=>e.type==='check').at(-1);
 if(!feedback&&last&&JSON.stringify(d.values)===JSON.stringify(last.values))feedback=last;
 const cols=a.data.length%3===0?3:a.data.length%2===0?2:3;
 $('#main').innerHTML=`<div class="between"><div class="trail"><span>${units[t.u]}</span>${ic('right')}Задача ${pos} из ${arr.length}</div><div class="arrows row">
 <button class="mini" data-act="prev" title="Предыдущая задача" aria-label="Предыдущая задача" ${index===0?'disabled':''}>${ic('left')}</button>
 <button class="mini" data-act="next" title="Следующая задача" aria-label="Следующая задача" ${index===24?'disabled':''}>${ic('right')}</button></div></div>
 <h1>${esc(t.title)}</h1>
 <section class="hero"><div class="lead"><div class="heroText"><h2>${ic('book')}Коротко о главном</h2><p>${esc(t.idea)}</p><button id="theory" data-act="theory" class="link" aria-controls="explain"></button></div>${$('#hero').innerHTML}</div>
 <div id="explain" class="explain" hidden></div></section>
 <section class="box" id="exercise"><div class="between"><div class="headgroup"><h2>Задача</h2><span class="tag">Вариант ${v+1} из 3</span></div>
 <button data-act="variant" class="plain" title="Переключить вариант, сохранив черновик">${ic('shuffle')}Другие числа</button></div>
 <p class="intro">${esc(a.intro)}</p><div class="facts" style="--cols:${cols}">${a.data.map(([label,value])=>`<div class="fact"><span>${esc(label)}</span><b>${esc(value)}</b></div>`).join('')}</div>
 <p class="question">${esc(a.q)}</p><form id="answerForm" novalidate><div class="answers ${single?'single':''}"><div class="inputs">
 ${a.fields.map((f,i)=>`<label class="input">${single?'':esc(f.name)}<span class="field"><input autocomplete="off" type="text" inputmode="${f.value<0?'text':'decimal'}" aria-label="${esc(f.name)}" maxlength="40" data-input="${i}" value="${esc(d.values[i])}" placeholder="${single?'Введи ответ':'Ответ'}"><span>${esc(f.unit)}</span></span><em id="field${i}" hidden></em></label>`).join('')}</div>
 <div class="actions"><button type="submit" class="primary">Проверить</button><button type="button" class="plain" data-act="hint" id="hintBtn" aria-expanded="${hint}">${ic('bulb')}Подсказка</button></div></div>
 <div id="notice" role="alert"></div>${a.fields.some(f=>!Number.isInteger(f.value))||a.fields.some(f=>f.unit==='%')?`<p class="rounding">Округляй в конце до ${a.fields.some(f=>f.digits===3)?'трёх':'двух'} знаков.${a.fields.some(f=>f.unit==='%')?' Для 12% введи 12.':''}</p>`:''}</form>
 <div class="hint" id="hint" ${hint?'':'hidden'}>${esc(t.hint)}</div>
 <div id="response" aria-live="polite"></div>
 <details class="work" ${d.note?'open':''}><summary>${ic('edit')}Ход решения и вопрос ${ic('down')}</summary>
 <textarea id="note" maxlength="1600" placeholder="Напиши свои расчёты или задай вопрос по этому шагу…" aria-label="Ход решения и вопрос">${esc(d.note)}</textarea>
 <div class="between"><span class="sm" id="noteState">При проверке текст попадёт в журнал.</span><button class="linebtn" data-act="note">Сохранить в журнал</button></div></details></section>
 <div class="meta"><span>По мотивам ВШЭ · ${['Отчётность','TVM','Инвестиции','CAPM и WACC'][t.u]} №${t.number}</span><button class="plain" data-act="show">${ic('help')}${solution?'Скрыть разбор':'Показать разбор'}</button></div>`;
 explain();respond();
 $('#answerForm').onsubmit=e=>{e.preventDefault();check()};
}
function respond(){
 const a=variant(),t=now(),box=$('#response');
 let flags=feedback?grade(t,vr(),feedback.values):[],win=flags.length&&flags.every(Boolean),n=flags.filter(Boolean).length;
 all('[data-input]').forEach((el,i)=>{
  let state=flags.length?(flags[i]?'ok':'bad'):'';
  el.className=state;el.setAttribute('aria-invalid',state==='bad');
  let lab=$('#field'+i);lab.hidden=!state||flags.length===1;lab.className=flags[i]?'good':'bad';lab.textContent=flags[i]?'Верно':'Проверь этот показатель';
 });
 let why=t.hint;
 if(t.id==='F2'&&flags[0]&&!flags[1])why='NOPAT рассчитан верно. Верни амортизацию, затем вычти стоимость оборудования и прирост оборотного капитала.';
 if(t.id==='F3'&&flags[0]&&flags[1]&&!flags[3])why='Для срока хранения раздели средние запасы на себестоимость и умножь на 365. Выручка здесь не нужна.';
 if(flags.length===1&&!win){
 let x=parse(feedback.values[0],a.fields[0]),y=a.fields[0].value;
 if(y!==0&&Math.abs(x+y)<.005)why='Значение по модулю совпадает. Проверь знак и то, как сформулирован вопрос.';
 else if(a.fields[0].unit==='%'&&Math.abs(x*100-y)<.005)why='Переведи долю в проценты. Например, для 0,15 в этом поле нужно ввести 15.';
 }
 const canNext=index<course.length-1;
 box.innerHTML=(flags.length?`<div class="feedback ${win?'':'fail'}"><h3>${ic(win?'check':'edit')}${win?'Верно!':flags.length>1?'Верно '+n+' из '+flags.length:'Попробуй ещё раз'}</h3>
 <p>${win?esc(output(t,vr(),[],true)):esc(why)}</p></div>`:'')+
 (solution?`<div class="solution"><h3>Решение по шагам</h3><ol>${a.solution.map(x=>'<li>'+esc(x)+'</li>').join('')}</ol></div>`:'')+
 (flags.length||solution?`<div class="bottom">${win?`<button class="primary" data-act="${canNext?'next':'log'}">${canNext?'Следующая задача':'К результатам'}</button>`:''}
 ${solution?'<button data-act="variant" class="link">Решить с другими числами</button>':'<button data-act="show" class="link">Разобрать по шагам</button>'}${!win&&flags.length?'<button class="plain" data-act="retry">Исправить ответ</button>':''}</div>`:'');
}
function check(){
 const answers=grade(now(),vr(),draft().values),invalid=answers.indexOf(null);
 if(invalid>=0){$('#notice').textContent='Введи число в каждое поле. Можно использовать запятую или точку.';all('[data-input]')[invalid].focus();return}
 $('#notice').textContent='';
 if(!feedback||JSON.stringify(feedback.values)!==JSON.stringify(draft().values)||feedback.note!==draft().note.trim())feedback=record('check');
 respond();$('#response').scrollIntoView({block:'nearest'});
}
function goto(t,v){
 if(!t)return;
 index=course.indexOf(t);expanded=t.u;
 if(v!==undefined)picked[t.id]=Number(v);
 feedback=null;theory=hint=solution=false;view='learn';logFilter='all';save();render();window.scrollTo(0,0);
}
function catalog(){
 $('#main').innerHTML=`<div class="trail">Справочник по лекциям</div><h1>Формулы</h1><input type="search" id="search" aria-label="Поиск формул" placeholder="Номер, показатель или обозначение" value="${esc(find)}">
 <div class="filters">${[['all','Все · '+formulas.length],['my','Подборка · 97'],['task','К текущей задаче · '+new Set([...now().refs,...now().reading.refs]).size]].map(([k,label])=>`<button class="${filter===k?'active':''}" data-act="filter" data-f="${k}">${label}</button>`).join('')}</div>
 <div class="box formulaList" id="formulas"></div>`;showFormulas();
}
function showFormulas(){
 const norm=x=>String(x).toLowerCase().replaceAll('ё','е').replace(/№/g,'').trim(),query=norm(find);
 const filtered=formulas.filter(f=>(filter==='all'||(filter==='my'?f.chosen:[...now().refs,...now().reading.refs].includes(f.n)))&&
 (!query||(/^\d+$/.test(query)?+query===f.n:norm(f.title+' '+f.legend+' '+f.note).includes(query))));
 $('#formulas').innerHTML=filtered.length?filtered.map(f=>formula(f,filtered.length===1)).join(''):'<div class="empty">Совпадений нет. Попробуй номер или другое обозначение.</div>';
}

function date(e){return new Date(e.at).toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}
function log(){
 const s=totals(),scount=s.checks.filter(pass).length;
 const rows=events.slice().reverse().filter(e=>logFilter==='all'||(logFilter==='notes'?e.note:pendingMistake(get(e.id))!==undefined&&e.v===pendingMistake(get(e.id))&&e===historyFor(get(e.id),e.v).filter(a=>a.type!=='note').at(-1)));
 $('#main').innerHTML=`<div class="trail">Журнал занятий</div><h1>Результаты</h1><p class="sm" style="margin-bottom:14px">Пройдено разминок · ${course.filter(t=>done(t.mini)).length} из 25</p>
 <div class="box metric"><div><b>${s.done} из 25</b><span class="sm">Основных задач</span></div><div><b>${scount} из ${s.checks.length}</b><span class="sm">Верных попыток с разминкой</span></div><div><b>${s.miss.length}</b><span class="sm">На повторение</span></div></div>
 <div class="filters">${[['all','Весь журнал'],['errors','К повторению'],['notes','С записями']].map(([k,l])=>`<button data-act="logfilter" data-f="${k}" class="${logFilter===k?'active':''}">${l}</button>`).join('')}</div>
 ${rows.length?rows.map(e=>{
 const t=get(e.id),ok=pass(e),a=t.variants[e.v];
 const opened=historyFor(t,e.v).some(x=>x.type==='show'&&x.at<=e.at);
 return `<article class="box entry"><div class="between"><h3>${esc(t.title)}</h3><span class="tag ${e.type==='check'?ok?'good':'bad':''}">${statusOf(e,t)}</span></div>
 <div class="sub">${date(e)} · Вариант ${e.v+1}${e.hint?' · С подсказкой':''}${opened&&e.type==='check'?' · После разбора':''}</div>
 ${e.values.some(Boolean)?'<p>'+esc(output(t,e.v,e.values))+'</p>':''}${e.note?'<p><b>Запись</b> · '+esc(e.note)+'</p>':''}
 <details><summary>Условие и решение ${ic('down')}</summary><p>${esc(t.mainId?a.q:a.intro+' '+a.data.map(z=>z.join(' — ')).join(', ')+'. '+a.q)}</p><p>${esc(a.solution.join('\n'))}</p></details>
 <button class="link" data-act="go" data-id="${t.id}" data-v="${e.v}">Открыть задачу</button></article>`;
 }).join(''):`<div class="box empty"><h2>${logFilter==='errors'?'Нет задач на повторение':logFilter==='notes'?'В журнале пока нет записей':'Здесь появятся твои решения'}</h2><p>${logFilter==='errors'?'Сюда попадут задачи с ошибкой или открытым разбором до верного ответа.':logFilter==='notes'?'В задаче раскрой «Ход решения и вопрос» и сохрани текст в журнал.':'Реши задачу и нажми «Проверить», чтобы сохранить первую попытку.'}</p><button class="primary" data-act="learn">К обучению</button></div>`}`;
}
function report(){
 const s=totals(),items=events.slice().reverse(),ids=new Set();
 const unique=items.filter(e=>{let k=e.id+'/'+e.v;if(ids.has(k))return false;ids.add(k);return true});
 const relevant=unique.filter((e,i)=>i===0||!pass(e)||historyFor(get(e.id),e.v).some(x=>x.note||x.type==='show'||(x.type==='check'&&!pass(x))));
 const lines=['КорпФин. Проверь мои решения и вопросы, объясни ошибки по шагам и дай похожую задачу по самой сложной теме.',
 `Решено ${s.done}/25. Проверок ${s.checks.length}, из них верных ${s.checks.filter(pass).length}. На повторение ${s.miss.length}.`];
 function add(t,v,h){
  const a=t.variants[v];
  lines.push('',`${t.id} · ${t.title}, вариант ${v+1}`,t.mainId?a.q:a.intro+' '+a.data.map(x=>x.join(' — ')).join(', ')+'. '+a.q);
  for(const e of h)lines.push(`${date(e)} · ${statusOf(e,t)}${e.hint?' (подсказка)':''}. ${output(t,v,e.values)}${e.note?'\nЗапись ученика — '+e.note:''}`);
  if(h.length)lines.push('Ответ для сверки — '+output(t,v,[],true));
 }
 for(const e of relevant)add(get(e.id),e.v,historyFor(get(e.id),e.v));
 const active=view==='reading'?now().mini:now(),numV=active.mainId?0:vr();
 const d=active.mainId?drafts[active.id+'-0']:draft(),last=historyFor(active,numV).at(-1);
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
 document.body.classList.remove('menu');
 all('#tabs button').forEach(x=>{x.classList.toggle('active',x.dataset.act===view);x.setAttribute('aria-pressed',x.dataset.act===view)});
 side();syncLabel();
 if(view==='reading')lecture();else if(view==='learn')learn();else if(view==='form')catalog();else log();
}
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='search'){find=el.value;showFormulas();return}
 if(el.id==='note'){draft().note=el.value;$('#noteState').textContent=stored?'Черновик в этом браузере':'Временный черновик';save();return}
 if(el.dataset.input!==undefined){draft().values[+el.dataset.input]=el.value;$('#notice').textContent='';if(feedback){feedback=null;respond()}save()}
});
document.addEventListener('click',async e=>{
 const b=e.target.closest('button,[data-act]');if(!b)return;
 const {act,id,v,i,f}=b.dataset;
 if(['reading','learn','form','log','errors'].includes(act)){view=act==='errors'?'log':act;logFilter=act==='errors'?'errors':'all';if(act==='learn'||act==='reading')expanded=now().u;render();window.scrollTo(0,0);return}
 switch(act){
 case 'go':if(get(id).mainId)goTheory(get(get(id).mainId),true);else goto(get(id),v);break;
 case 'topic':if(view==='learn')goto(get(id));else goTheory(get(id));break;
 case 'priorReading':goTheory(course[index-1]);break;
 case 'nextReading':goTheory(course[index+1]);break;
 case 'practice':goto(now());break;
 case 'prev':goto(course[index-1]);break;
 case 'next':goto(course[index+1]);break;
 case 'menu':document.body.classList.toggle('menu');break;
 case 'closemenu':document.body.classList.remove('menu');break;
 case 'unit':expanded=expanded===+i?-1:+i;side();$('#side .chap.open')?.scrollIntoView({block:'nearest'});break;
 case 'theory':theory=!theory;explain();break;
 case 'variant':goto(now(),(vr()+1)%3);if($('#answerForm').getBoundingClientRect().top>innerHeight-65)$('#exercise').scrollIntoView({block:'center'});break;
 case 'hint':hint=!hint;if(hint){draft().hint=true;save()}$('#hint').hidden=!hint;b.setAttribute('aria-expanded',hint);if(hint)$('#hint').scrollIntoView({block:'nearest'});break;
 case 'retry':$('.field input.bad')?.focus();$('.field input.bad')?.select();break;
 case 'show':
  solution=!solution;
  if(solution&&!historyFor(now(),vr()).some(x=>x.type==='show'||pass(x)))record('show');
  $('.meta button').innerHTML=ic('help')+(solution?'Скрыть разбор':'Показать разбор');
  respond();if(solution)$('#response').scrollIntoView({block:'nearest'});break;
 case 'note':
  if(!draft().note.trim()){$('#noteState').textContent='Сначала напиши вопрос или ход решения.';$('#note').focus();break}
  record('note');$('#noteState').textContent='Запись добавлена в журнал';toast('Запись добавлена в журнал');break;
 case 'filter':filter=f;find='';catalog();break;
 case 'logfilter':logFilter=f;log();break;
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
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('menu')});
render();sync(true);
