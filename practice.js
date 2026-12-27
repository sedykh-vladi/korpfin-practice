// Topics stay separate from the exercises attached to them.
const exercises=course.flatMap(t=>[t,...t.extras]);
const additional=exercises.filter(t=>t.lessonId);
const ownerOf=t=>t.lessonId?get(t.lessonId):t;
const activeTask=()=>selectedExtra?.lessonId===now().id?selectedExtra:now();
const taskIndex=()=>exercises.indexOf(activeTask());
const topicRefs=()=>new Set([...activeTask().refs,...now().reading.refs]);
function setTask(t,v){
 index=course.indexOf(ownerOf(t));
 selectedExtra=t.lessonId?t:null;
 if(v!==undefined&&!t.lessonId)picked[t.id]=Number(v);
}
function exerciseText(t,v){
 const a=t.variants[v];
 return [a.intro,a.data.map(pair=>pair.join(' — ')).join(', '),a.assumption,a.q,
  ...a.fields.filter(f=>f.options).map(f=>f.options.map((s,i)=>'ABCD'[i]+'. '+s).join(' '))]
  .filter(Boolean).join(' ');
}
function practiceList(){
 const section=list(now().u),allTasks=exercises.filter(t=>t.u===now().u);
 const count=group=>group.filter(done).length+' / '+group.length;
 const score=(t)=>{
  const last=historyFor(t).filter(e=>e.type!=='note').at(-1);
  if(done(t))return ['solved','Решено',ic('check')];
  if(last)return ['again','К повторению','!'];
  return ['','Без проверки',''];
 };
 return `<details class="task-drawer" ${matchMedia('(min-width:1180px)').matches?'open':''}>
  <summary><span>Задачи раздела</span><small>${count(allTasks)}</small>${ic('down')}</summary>
  <div class="task-list">${section.map(t=>{
   const steps=[t,...t.extras];
   return `<details class="task-group" data-topic="${t.id}" ${now()===t?'open':''}>
    <summary><span>${esc(t.name)}</span><small>${count(steps)}</small>${ic('down')}</summary>
    ${steps.map(step=>{
     const [kind,label,icon]=score(step);
     return `<button data-act="exercise" data-id="${step.id}" ${step===activeTask()?'aria-current="step"':''}>
      <span class="step-state ${kind}" aria-label="${label}" title="${label}">${icon}</span>
      <span>${step.lessonId?'<b>№'+step.number+'</b> '+esc(step.name):'Основная задача'}</span>
     </button>`;
    }).join('')}
   </details>`;
  }).join('')}</div>
 </details>`;
}
function refreshPracticeList(){
 const old=$('.task-drawer');
 if(!old)return;
 const opened=all('.task-group[open]').map(d=>d.dataset.topic);
 const open=old.open,y=$('.task-list').scrollTop;
 old.outerHTML=practiceList();
 $('.task-drawer').open=open;
 all('.task-group').forEach(d=>d.open=opened.includes(d.dataset.topic));
 $('.task-list').scrollTop=y;
}
function revealStep(){
 const panel=$('.task-list'),btn=$('.task-list [aria-current]');
 if(!btn||!panel.clientHeight)return;
 const delta=btn.getBoundingClientRect().top-panel.getBoundingClientRect().top;
 if(delta<0||delta+btn.offsetHeight>panel.clientHeight)panel.scrollTop+=delta-panel.clientHeight/2;
}
function choices(f,i,value){
 const multi=f.value.length>1;
 return `<fieldset class="choices" id="choices${i}">
 <legend>${f.name==='Ответ'?(multi?'Выбери все верные ответы':'Выбери один ответ'):esc(f.name)}</legend>
 ${f.options.map((text,j)=>{
  const id='ABCD'[j];
  return `<label><input id="choice${i}${id}" data-choice="${i}" name="choice${i}" type="${multi?'checkbox':'radio'}" value="${id}" ${value.includes(id)?'checked':''}>
   <span>${f.options.length>2?'<b>'+id+'.</b> ':''}${esc(text)}</span></label>`;
 }).join('')}
 <em id="field${i}" hidden></em></fieldset>`;
}
function changeChoice(el){
 const i=el.dataset.choice;
 draft().values[+i]=all('[data-choice="'+i+'"]:checked').map(node=>node.value).join('');
 $('#notice').textContent='';
 if(feedback){feedback=null;respond()}
 save();
}
