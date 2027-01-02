// The sidebar and both navigation controls follow the same sequence of variants.
const practiceSteps=course.flatMap(topic=>[topic,...topic.extras].flatMap(task=>
 task.variants.map((_,v)=>({topic,task,v}))
));
const additional=course.flatMap(t=>t.extras);
const ownerOf=t=>t.lessonId?get(t.lessonId):t;
const activeTask=()=>selectedExtra?.lessonId===now().id?selectedExtra:now();
function taskIndex(){
 const current=activeTask(),v=vr();
 return practiceSteps.findIndex(step=>step.task===current&&step.v===v);
}
function nextTaskLabel(){
 const step=practiceSteps[taskIndex()+1];
 if(!step)return 'К результатам';
 return step.topic===now()?'Следующая задача':'Теория следующей темы';
}
function moveTask(direction){
 const step=practiceSteps[taskIndex()+direction];
 if(!step)return;
 if(direction>0&&step.topic!==now())goTheory(step.topic);
 else goto(step.task,step.v);
}
const topicRefs=()=>new Set([...activeTask().refs,...now().reading.refs]);
function setTask(t,v){
 index=course.indexOf(ownerOf(t));
 selectedExtra=t.lessonId?t:null;
 if(v!==undefined&&!t.lessonId)picked[t.id]=Number(v);
}
function exerciseText(t,v){
 const a=t.variants[v];
 return [a.intro,a.data.map(pair=>pair.join(' — ')).join(', '),a.assumption,a.q,
  ...a.fields.filter(f=>f.options&&!f.rubric).map(f=>f.options.map((s,i)=>'ABCD'[i]+'. '+s).join(' '))]
  .filter(Boolean).join(' ');
}
// The topic label opens theory. Its adjacent disclosure controls the practice rows.
function topicMenu(t,stats){
 const active=t===now()&&(view==='learn'||view==='reading');
 const open=expandedTopic===t.id;
 const bad=stats.miss.some(e=>e.id===t.id||e.id===t.mini.id||get(e.id)?.lessonId===t.id);
 const steps=practiceSteps.filter(step=>step.topic===t).map(({task,v})=>{
  const last=historyFor(task,v).filter(e=>e.type!=='note').at(-1);
  const state=!last?'':pass(last)?'solved':'again';
  const label=task.paper?'Экзамен '+task.paper.form+' · №'+task.paper.n+' · '+task.name:task.lessonId?'№'+task.number+' · '+task.name:'Вариант '+(v+1)+(task.variants[v].details?' · '+task.variants[v].details.label:'');
  const current=view==='learn'&&task===activeTask()&&v===vr();
  return {task,v,state,label,current};
 });
 const count=steps.filter(s=>s.state==='solved').length+' / '+steps.length;
 const listId='tasks-'+t.id;
 return `<div class="topic-group" data-topic="${t.id}">
  <div class="topic-row ${active?'current':''}">
   <button data-act="topic" data-id="${t.id}" class="topic ${active?'sel':''}" ${active&&view==='reading'?'aria-current="page"':''} title="Открыть теорию">
    <span class="dot ${bad?'miss':done(t)?'done':''}">${bad?'!':done(t)?ic('check'):''}</span>${esc(t.name)}
   </button>
   <button class="task-toggle" data-act="toggleTasks" data-id="${t.id}" aria-controls="${listId}" aria-expanded="${open}" aria-label="Задачи по теме «${esc(t.name)}», решено ${count}" title="Задачи по теме «${esc(t.name)}»">
    <span>${count}</span>${ic('down')}
   </button>
  </div>
  <div class="task-list" id="${listId}" role="group" aria-label="Задачи по теме «${esc(t.name)}»" ${open?'':'hidden'}>
   ${steps.map(({task,v,state,label,current})=>`<button data-act="exercise" data-id="${task.id}" data-v="${v}" ${current?'aria-current="step"':''}>
    <span class="step-state ${state}" aria-label="${state==='solved'?'Решено':state==='again'?'К повторению':'Без проверки'}">${state==='solved'?ic('check'):state==='again'?'!':''}</span>
    <span>${esc(label)}</span>
   </button>`).join('')}
  </div>
 </div>`;
}
function showInMenu(node){
 const panel=$('#side');
 if(!node||!panel.clientHeight)return;
 const box=panel.getBoundingClientRect(),row=node.getBoundingClientRect();
 const delta=row.top-box.top-10;
 if(delta<0||row.height>box.height-20)panel.scrollTop+=delta;
 else if(row.bottom>box.bottom-10)panel.scrollTop+=row.bottom-box.bottom+10;
}
function toggleTasks(button){
 const id=button.dataset.id;
 expandedTopic=expandedTopic===id?null:id;
 for(const control of all('#side .task-toggle')){
  const open=expandedTopic===control.dataset.id;
  control.setAttribute('aria-expanded',String(open));
  document.getElementById(control.getAttribute('aria-controls')).hidden=!open;
 }
 showInMenu(button.closest('.topic-group'));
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
