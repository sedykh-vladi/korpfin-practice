// Additional conceptual questions based on the lessons. Original practice items are reused by reference.
function examQuestion(id,topicId,q,options,value,why){
 const topic=course.find(t=>t.id===topicId);
 const task={id,u:topic.u,title:topic.name,variants:[{intro:'',data:[],q,fields:[{name:'Ответ',options,value}],solution:[why]}]};
 return {topic,task,v:0};
}
const examBank=[...practiceSteps,
 examQuestion('Q1','F4','Что сократит финансовый цикл компании при прочих равных?',
  ['Сокращение срока хранения запасов','Увеличение срока оплаты покупателями','Увеличение отсрочки от поставщиков','Досрочная оплата счетов поставщиков'],'AC',
  'Меньше дней хранения ускоряют продажу. Отсрочка от поставщиков позволяет позже платить за товар. Оба изменения сокращают срок финансирования оборота.'),
 examQuestion('Q2','F7','Какие данные нужны для расчёта рыночной капитализации компании с двумя классами акций?',
  ['Балансовая стоимость собственного капитала','Количество акций в обращении каждого класса','Рыночная цена акции каждого класса','Рыночная стоимость долгов'],'BC',
  'Для каждого класса умножают цену акции на число акций в обращении. Сумма двух произведений даёт капитализацию. Долг относится к требованиям кредиторов.'),
 examQuestion('Q3','F1','Покупатели стали платить позже. Выручка, расходы, запасы и долги поставщикам за период не изменились. Что произойдёт при росте дебиторской задолженности?',
  ['Оборотный капитал и FCFF вырастут','Оборотный капитал и FCFF снизятся','Оборотный капитал снизится, FCFF вырастет','Оборотный капитал вырастет, FCFF снизится'],'D',
  'Больше средств осталось у покупателей. Прирост операционного оборотного капитала отнимает деньги у свободного потока фирмы за этот период.'),
 examQuestion('Q4','T1','На счёт один раз внесли деньги. Проценты начисляются ежегодно и остаются на счёте. Что образует базу начисления за второй год?',
  ['Только первоначальный вклад','Вклад вместе с процентами первого года','Только проценты первого года','Будущая сумма к концу второго года'],'B',
  'После капитализации проценты первого года входят в остаток на начало второго года. На этот остаток начисляются следующие проценты.'),
 examQuestion('Q5','T7','Последний дивиденд уже выплачен. Какие условия нужны для оценки акции по модели Гордона с постоянным ростом?',
  ['В числителе стоит ближайший будущий дивиденд','В числителе стоит прибыль прошлого года','Требуемая доходность превышает темп роста дивидендов','Темп роста обязательно положителен'],'AC',
  'Первый будущий платёж поступит через год. Чтобы приведённая стоимость бесконечного ряда выплат была конечной, ставка должна превышать темп роста. Нулевой рост допустим.'),
 examQuestion('Q6','T9','Компания реинвестирует часть прибыли. Доходность каждого нового проекта равна требуемой доходности акционеров, риск не меняется. Что это означает для PVGO?',
  ['PVGO положительна при любом росте прибыли','PVGO равна нулю','PVGO отрицательна из-за снижения текущих выплат','PVGO равна стоимости всей компании'],'B',
  'Проекты ровно компенсируют акционерам требуемую доходность. Прибыль может расти, но чистая приведённая стоимость новых вложений равна нулю.'),
 examQuestion('Q7','T8','Две акции за три года подорожали со 100 до 133,10 ₽. Дивидендов не было. Первая росла плавно, цена второй сильно колебалась. Сравни их CAGR.',
  ['Выше у первой','Выше у второй','Одинаковый у обеих','Нужны цены на конец каждого года'],'C',
  'Среднегодовой сложный темп зависит от начальной и конечной цены и продолжительности периода. Путь между двумя ценами влияет на риск, но не на CAGR.'),
 examQuestion('Q8','T9','Аналитик оценивает стоимость акции при отказе от новых инвестиций. Прибыль останется постоянной и будет полностью выплачиваться. Какую величину нужно капитализировать?',
  ['Последний дивиденд','Прогноз выручки на акцию','Балансовую стоимость акции','Ожидаемую прибыль на акцию следующего года'],'D',
  'В таком сценарии каждый будущий дивиденд равен ожидаемой прибыли на акцию за следующий год. Стоимость без роста равна этой прибыли, делённой на требуемую доходность.'),
 examQuestion('Q9','I1','Проект оценивают сегодня. Какие денежные потоки войдут в расчёт его NPV?',
  ['Исследование, уже оплаченное без возможности возврата','Потерянная арендная плата за помещение, которое займёт проект','Прирост запасов при запуске','Доля постоянных расходов головного офиса, которые сохранятся в любом случае'],'BC',
  'Включают изменения денежных потоков из-за проекта. Потерянная аренда и новые запасы меняют потоки. Прошлые затраты и неизменные расходы не зависят от решения.'),
 examQuestion('Q10','I9','Два проекта взаимоисключающие, имеют одинаковый срок и риск. Оба доступны по бюджету. У первого выше положительная NPV, у второго выше индекс рентабельности. Как максимизировать стоимость компании?',
  ['Выбрать первый проект','Выбрать второй проект','Принять оба проекта','Отказаться от обоих проектов'],'A',
  'При достаточном бюджете сравнивают абсолютную прибавку к стоимости. Более высокая NPV первого проекта означает больший прирост в деньгах.'),
 examQuestion('Q11','I8','Оборудование продали дороже остаточной налоговой стоимости. Прибыль от продажи облагается налогом. Что войдёт в завершающий денежный поток от продажи?',
  ['Только остаточная стоимость','Цена продажи плюс начисленная амортизация','Цена продажи за вычетом налога на прибыль от продажи','Цена продажи за вычетом всей первоначальной стоимости'],'C',
  'Компания получает цену продажи и уплачивает налог с превышения над остаточной налоговой стоимостью. Первоначальное вложение уже учтено при покупке.'),
 examQuestion('Q12','C7','Какие предпосылки позволяют использовать текущую WACC компании для оценки свободного потока фирмы по новому проекту?',
  ['Операционный риск проекта сопоставим с риском компании','Проект обязательно финансируется только из прибыли','Целевая структура капитала сохраняется','Выручка проекта равна выручке компании'],'AC',
  'Ставка отражает риск операций и структуру финансирования. Если они меняются, требуемые доходности или веса источников капитала придётся пересмотреть.')
];
const examItems=new Map(examBank.map(({task,topic,v})=>{
 const a=task.variants[v],key=task.id+'-'+v;
 return [key,{key,task,topic,v,a,kind:a.fields.every(f=>f.options)?'theory':'math'}];
}));
function shuffleExam(items,rng){
 const copy=[...items];
 for(let i=copy.length-1;i>0;i--){
  const j=Math.floor(rng()*(i+1));
  [copy[i],copy[j]]=[copy[j],copy[i]];
 }
 return copy;
}
function makeExam(rng=Math.random){
 // Sample without replacement. Give every section a quota, then draw remaining slots at random.
 const picked=[];
 for(const [kind,total,quota] of [['math',15,3],['theory',5,1]]){
  const pool=shuffleExam([...examItems.values()].filter(x=>x.kind===kind),rng);
  const selected=[],topics=new Set();
  function take(count,unit){
   for(const item of pool){
    if(unit!==undefined&&item.topic.u!==unit||topics.has(item.topic.id))continue;
    selected.push(item);topics.add(item.topic.id);
    if(--count===0)return;
   }
   throw Error('Недостаточно тем для теста');
  }
  units.forEach((_,u)=>take(quota,u));
  take(total-selected.length);
  picked.push(...selected);
 }
 const rows=shuffleExam(picked,rng).map(({key,a})=>({key,values:a.fields.map(()=>''),sent:false}));
 return {rows,index:0};
}
const examCorrect=row=>{
 const {task,v}=examItems.get(row.key);
 return row.sent&&grade(task,v,row.values).every(Boolean);
};
const examFinished=state=>state.rows.every(r=>r.sent);
function restoreExam(state){
 if(!Array.isArray(state?.rows)||state.rows.length!==20||!Number.isInteger(state.index)||state.index<0||state.index>20)return null;
 const keys=new Set();
 for(const row of state.rows){
  const item=examItems.get(row?.key);
  if(row?.note!=null&&(typeof row.note!=='string'||row.note.length>1600))return null;
  if(item?.a.essay&&(row.sent||row.comparing)&&!row.note?.trim())return null;
  if(!item||keys.has(row.key)||typeof row.sent!=='boolean'||!Array.isArray(row.values)||row.values.length!==item.a.fields.length||
     row.values.some(v=>typeof v!=='string'||v.length>40)||row.sent&&grade(item.task,item.v,row.values).includes(null))return null;
  keys.add(row.key);
 }
 if(state.index===20&&!examFinished(state))return null;
 return state;
}

function examJournal(){
 const finished=examFinished(exam);
 return `<div class="box exam-journal between"><div><h3>Тест по всему курсу</h3><span class="sm">${finished?'Верно '+exam.rows.filter(examCorrect).length:'Отправлено '+exam.rows.filter(r=>r.sent).length} из 20</span></div>
 <button class="linebtn" data-act="exam">${finished?'Разобрать тест':'Продолжить тест'}</button></div>`;
}
function appendExamReport(lines){
 lines.push('','Тест по всему курсу. Верно '+exam.rows.filter(examCorrect).length+' из 20.');
 exam.rows.forEach((row,i)=>{
  if(examCorrect(row)&&!examItems.get(row.key).a.essay)return;
  const {task,v}=examItems.get(row.key);
  lines.push('',(i+1)+'. '+exerciseText(task,v),'Мой ответ — '+output(task,v,row.values)+(row.note?' · '+row.note:''),'Ответ для сверки — '+output(task,v,[],true));
 });
}
function startExam(){
 if(exam&&!examFinished(exam))return;
 exam=makeExam();
 goExam(0);
}
function goExam(i){
 if(!exam||!Number.isInteger(i)||i<0||i>exam.rows.length||i===exam.rows.length&&!examFinished(exam))return;
 exam.index=i;save();render();
 window.scrollTo(0,0);$('#main').focus({preventScroll:true});
}
function nextExam(){
 if(!exam?.rows[exam.index]?.sent)return;
 const i=exam.rows.findIndex((r,n)=>n>exam.index&&!r.sent);
 const first=exam.rows.findIndex(r=>!r.sent);
 goExam(i>=0?i:first>=0?first:exam.rows.length);
}
function handleExamInput(el){
 const row=exam?.rows[exam.index];
 if(!row||row.sent)return;
 if(el.id==='essayText'||el.id==='examWork')row.note=el.value;
 else if(el.dataset.choice!==undefined){
  const i=el.dataset.choice;
  row.values[i]=all('[data-choice="'+i+'"]:checked').map(node=>node.value).join('');
 }else if(el.dataset.input!==undefined)row.values[el.dataset.input]=el.value;
 else return;
 $('#notice').textContent='';save();
}
function submitExam(event){
 event.preventDefault();
 const row=exam.rows[exam.index];
 if(!row||row.sent)return;
 const {task,v,a}=examItems.get(row.key);
 if(gradeEssay(a,row))return;
 const invalid=grade(task,v,row.values).indexOf(null);
 if(invalid>=0){
  const choice=a.fields[invalid].options;
  $('#notice').textContent=choice?'Выбери вариант ответа.':'Введи число в каждое поле. Можно использовать запятую или точку.';
  $(choice?'[data-choice="'+invalid+'"]':'[data-input="'+invalid+'"]').focus();return;
 }
 row.sent=true;save();render();
 toSection($('#examFeedback'));
}
function examNumbers(){
 return `<div class="exam-numbers" role="group" aria-label="Перейти к заданию">${exam.rows.map((r,i)=>{
  const status=!r.sent?'Ожидает ответа':examCorrect(r)?'Верно':'Ошибка';
  const state=!r.sent?'':examCorrect(r)?'right-answer':'wrong-answer';
  return `<button class="${state}" data-act="examStep" data-i="${i}" ${i===exam.index?'aria-current="step"':''} aria-label="Задание ${i+1}. ${status}" title="${status}">${i+1}</button>`;
 }).join('')}</div>`;
}
function examReview(row,item){
 const {a,task,v,kind}=item,flags=grade(task,v,row.values),right=flags.every(Boolean);
 const lines=a.fields.map((f,i)=>{
  if(f.rubric)return '<div class="exam-line"><b>'+essayScore(row.values)+'</b><p>Твой ответ — '+esc(row.note)+'</p><p>Пример и критерии тренажёра</p><ul>'+f.options.map((s,k)=>'<li>'+(row.values[i].includes('ABCD'[k])?'Отмечено':'Пропущено')+' · '+esc(s)+'</li>').join('')+'</ul></div>';
  const answer=values=>f.options?f.options.map((s,k)=>values.includes('ABCD'[k])?'ABCD'[k]+'. '+s:'').filter(Boolean).join(' / '):values+(f.unit&&!values.includes('%')?' '+f.unit:'');
  const correct=f.options?answer(f.value):display(f);
  return `<div class="exam-line"><b>${esc(f.name)} · ${flags[i]?'Верно':'Ошибка'}</b>
  <div>Твой ответ — ${esc(answer(row.values[i]))}</div>
  ${flags[i]?'':'<strong>Правильный ответ — '+esc(correct)+'</strong>'}</div>`;
 }).join('');
 const details=`<ol>${a.solution.map(x=>'<li>'+esc(x)+'</li>').join('')}</ol>${a.details?'<p class="sm">'+esc(a.details.source+'. '+a.details.change)+'</p>':''}`;
 return `<div id="examFeedback" tabindex="-1" class="feedback ${right?'':'fail'}">
 <h3>${ic(right?'check':'edit')}${a.essay?'Самопроверка':right?'Верно!':flags.length>1?'Верно '+flags.filter(Boolean).length+' из '+flags.length+' полей':'Неверно'}</h3>
 ${lines}${row.note&&!a.essay?'<p>Ход решения — '+esc(row.note)+'</p>':''}</div>
 ${right?`<details class="solution"><summary>Показать решение ${ic('down')}</summary>${details}</details>`:
 `<div class="solution"><h3>${kind==='theory'?'Почему так':'Решение по шагам'}</h3>${details}</div>`}
 <div class="bottom"><button class="primary" data-act="examNext">${examFinished(exam)?'К итогам теста':'Следующее задание'}${ic('right')}</button></div>`;
}
function examResults(){
 const rows=exam.rows,score=rows.filter(examCorrect).length;
 const stats=(name,filter)=>{
  const items=rows.filter(r=>filter(examItems.get(r.key))),right=items.filter(examCorrect).length;
  return `<div class="exam-stat"><span>${esc(name)}</span><progress aria-label="${esc(name)}" value="${right}" max="${items.length}"></progress><b>${right} из ${items.length}</b></div>`;
 };
 return `<div class="trail">Итоги теста</div><h1>Верно ${score} из 20 · ${score*5}%</h1>
 <section class="box exam-summary">${stats('Задачи',x=>x.kind==='math')}${stats('Вопросы',x=>x.kind==='theory')}
 <h2>По разделам</h2>${units.map((name,u)=>stats(name,x=>x.topic.u===u)).join('')}
 <h2>${score===20?'Все задания решены':'Разбор ошибок'}</h2>
 ${rows.map((r,i)=>examCorrect(r)?'':`<button data-act="examStep" data-i="${i}" class="exam-error"><span>${i+1}. ${esc(examItems.get(r.key).topic.name)}</span>${ic('right')}</button>`).join('')}
 <p class="sm">Выбери номер, чтобы посмотреть свой ответ и решение.</p>${examNumbers()}</section>
 <div class="bottom"><button class="primary" data-act="startExam">${ic('shuffle')}Новый тест</button>
 <button class="plain" data-act="exitExam">К курсу</button></div>
 <p class="sm">Новый тест заменит текущий разбор на этом устройстве.</p>`;
}
function renderExam(){
 const main=$('#main');
 if(!exam){
  main.innerHTML=`<div class="trail">Самопроверка</div><h1>Тест по всему курсу</h1>
  <section class="box exam-start"><h2>15 задач и 5 вопросов</h2>
  <p>В каждой попытке задания из всех четырёх разделов идут в случайном порядке. К любому номеру можно вернуться.</p>
  <ul>${units.map((name,i)=>`<li>${ic(['bank','clock','trend','pie'][i])}${esc(name)}</li>`).join('')}</ul>
  <p>Решай без подсказок. За каждый полностью верный ответ получишь один балл. Для развёрнутого ответа сверишь текст с образцом и отметишь четыре критерия. Изменить отправленный ответ нельзя. При ошибке сразу увидишь решение.</p>
  <button class="primary" data-act="startExam">Начать тест ${ic('right')}</button>
  <p class="sm">${stored?'Черновики и ответы сохраняются в этом браузере отдельно от практики.':'Сохранение в этом браузере недоступно.'}</p></section>`;
  return;
 }
 if(exam.index===exam.rows.length){main.innerHTML=examResults();return}
 const row=exam.rows[exam.index],item=examItems.get(row.key),{a,kind}=item;
 const numeric=kind==='math',sent=exam.rows.filter(r=>r.sent).length;
 main.innerHTML=`<div class="exam-top between"><h1>Задание ${exam.index+1} из 20</h1><span class="sm">Отправлено ${sent} из 20</span></div>
 ${examNumbers()}
 <section class="box" id="exercise"><h2>${numeric?'Задача':'Вопрос по теории'}</h2>${exercisePrompt(a)}
 ${row.sent?examReview(row,item):`
 ${numeric?gridPanel(row):''}
 ${numeric&&a.original?'<details class="work exam-work" '+(row.note?'open':'')+'><summary>Ход решения '+ic('down')+'</summary><textarea id="examWork" aria-label="Ход решения" rows="4" maxlength="1600">'+esc(row.note)+'</textarea></details>':''}
 <form id="answerForm" novalidate><div class="answers ${numeric&&a.fields.length===1?'single':''}">
 ${exerciseFields(a,row)}
 <div class="actions"><button type="submit" class="primary">${a.essay?(row.comparing?'Сохранить самооценку':'Сверить ответ'):'Отправить ответ'}</button></div></div>${exerciseNotice(a)}</form>`}</section>`;
 if(!row.sent){
  if(numeric)mountGrid(row,a,false,true);
  $('#answerForm').onsubmit=submitExam;
 }
}
