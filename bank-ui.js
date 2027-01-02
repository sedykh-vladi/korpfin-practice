
const decemberTasks=additional.filter(t=>t.paper);
function examIndex(){
 const list=form=>{
  const tasks=decemberTasks.filter(t=>t.paper.form===form).sort((a,b)=>a.paper.n-b.paper.n);
  return `<section class="box paper"><div class="between"><h2>Вариант ${form}</h2><span class="tag">${tasks.filter(done).length} из ${tasks.length}</span></div>
  ${tasks.map(t=>{
   const {n,weight}=t.paper;
   const last=historyFor(t,0).filter(e=>e.type==='check').at(-1);
   const state=!last?'Без ответа':pass(last)?'Решено':'На повторение';
   return `<button data-act="exercise" data-id="${t.id}" data-v="0" aria-label="Вариант ${form}, задание ${n}. ${esc(t.name)}. ${state}">
    <span class="paper-n ${!last?'':pass(last)?'good':'bad'}">${n}</span>
    <span>${esc(t.name)}<small>${esc(ownerOf(t).name)} · вес ${weight}</small></span>${last&&pass(last)?ic('check'):ic('right')}</button>`;
  }).join('')}</section>`;
 };
 $('#main').innerHTML=`<div class="trail">Практика · 28 декабря 2026</div><h1>Задания с экзамена</h1>
 <p class="paper-intro">В каждом варианте 6 вопросов с выбором ответа, 6 задач и развёрнутый вопрос. В тестах возможны несколько ответов. Запиши ход расчётов, на экзамене одного числа может быть недостаточно.</p>
 <p class="sm">Веса взяты из условий. Разборы и критерии самопроверки составлены для тренажёра. В файле нет официального ключа.</p>
 <div class="paper-grid">${list(1)}${list(2)}</div>`;
}
function essayFields(a,d){
 const text=`<label class="input">Твой ответ<textarea id="essayText" rows="7" maxlength="1600" ${d.comparing?'readonly':''} placeholder="Запиши ответ и обоснуй свою позицию…">${esc(d.note)}</textarea></label>`;
 if(!d.comparing)return `<div class="essay">${text}<p class="sm">Сначала напиши ответ. Затем сравни его с примером и оцени по четырём критериям.</p></div>`;
 return `<div class="essay">${text}
 <div class="solution sample" id="sample" tabindex="-1"><h3>Пример ответа</h3>${a.solution.map(x=>'<p>'+esc(x)+'</p>').join('')}</div>
 <p>Отметь пункты, которые есть в твоём ответе. Это самостоятельная оценка. Полный зачёт в тренажёре дают четыре пункта.</p>
 ${choices(a.fields[0],0,d.values[0])}</div>`;
}
function gradeEssay(a,d){
 if(!a.essay)return false;
 if(!d.note?.trim()){
  $('#notice').textContent='Напиши развёрнутый ответ перед сверкой.';
  $('#essayText').focus();return true;
 }
 if(!d.comparing){
  d.comparing=true;save();render();toSection($('#sample'));return true;
 }
 if(!d.values[0])d.values[0]='-';
 return false;
}
function essayScore(values){
 return 'Самооценка · '+values[0].replace('-','').length+' из 4';
}
