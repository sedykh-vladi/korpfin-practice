// Lessons explain a decision. A formula keeps the same meaning wherever it appears.
function interpret(item,includePurpose=true){
 const rows=[
  ...(includePurpose?[['purpose','Зачем считаем',item.purpose]]:[]),
  ['conclusion','Какой вывод сделать',item.conclusion],
  item.risk?['risk','Возможный риск',item.risk]:['check','Что проверить',item.check]
 ];
 return `<dl class="takeaways">${rows.map(([key,title,copy])=>`<div class="takeaway-${key}"><dt>${title}</dt><dd>${esc(copy)}</dd></div>`).join('')}</dl>`;
}
function lectureFormula(n){
 const f=ff(n),item=interpretation.metrics[n];
 return `<article class="lf"><div class="between"><div><span class="num">№${n}</span> <b>${esc(f.title)}</b><div class="sub">${esc(f.ref)}</div></div>${sheetButton(n)}</div>
 <div class="equation">${f.eq.map(x=>'<div>'+math(x)+'</div>').join('')}</div>
 <div class="metric-purpose"><strong>Зачем считаем</strong> ${esc(item.purpose)}</div>
 <details><summary>Что означают буквы ${ic('down')}</summary><div class="legend">${f.legend.split('  ').map(x=>'<div>'+fmt(x)+'</div>').join('')}</div></details>
 <details class="metric-reading"><summary>${item.risk?'Вывод и возможный риск':'Вывод и условия расчёта'} ${ic('down')}</summary>${interpret(item,false)}</details></article>`;
}
function cycle(){
 return `<section class="cycle"><h3>Как срок оплаты влияет на деньги</h3>
 <p>Выручка за день равна 2 млн ₽. Товар хранится 25 дней. Поставщикам платим через 15 дней. Меняй срок оплаты и сравнивай с исходными 30 днями.</p>
 <div class="between"><label for="days">Когда клиенты платят</label><b id="daysOut"></b></div>
 <input type="range" id="days" min="10" max="60" step="1" value="30">
 <div class="meter" aria-hidden="true"><div class="stock">25 дн.</div><div id="wait"></div></div>
 <div class="keys"><span>Хранение</span><span>Ожидание оплаты</span></div>
 <div class="metric" aria-live="polite"><div><span>Обороты за год</span><b id="rot"></b></div><div><span>Долги клиентов</span><b id="debt"></b></div><div><span>Финансовый цикл</span><b id="ccc"></b></div></div>
 <div class="cycle-outcome" aria-live="polite" aria-atomic="true"><p id="cashEffect"></p><p id="cycleCheck"></p></div></section>`
}
function recalc(){
 const d=+$('#days').value;
 $('#daysOut').textContent=d+' дн.';$('#rot').textContent=(365/d).toLocaleString('ru-RU',{maximumFractionDigits:2});$('#wait').style.width=100*d/85+'%';
 $('#wait').textContent=d+' дн.';$('#debt').textContent=2*d+' млн ₽';$('#ccc').textContent=(25+d-15)+' дн.';
 $('#cashEffect').textContent=(d===30?'Один день отсрочки связывает 2 млн ₽. Попробуй сдвинуть ползунок до 20 дней.':(d<30?'Высвободится ':'Дополнительно потребуется ')+2*Math.abs(d-30)+' млн ₽. Изменение срока на '+Math.abs(d-30)+' дн. умножаем на 2 млн ₽ в день.');
 $('#cycleCheck').textContent=d===30?
  'От оплаты поставщикам до получения денег проходит 40 дней. Бизнесу нужно покрыть расходы за этот срок.':
  d>30?'Финансовый цикл удлинился до '+(d+10)+' дн. Если по договору покупатели должны платить через 30 дней, проверь просрочку. Хватит ли денег на ближайшие закупки?':
  'Финансовый цикл сократился до '+(d+10)+' дн. Если покупателям дали скидку за быструю оплату, сравни потерю маржи с экономией на процентах.';
}
function lecture(){
 const t=now(),x=t.reading,m=t.mini,u=m.variants[0];
 const history=historyFor(m),last=history.filter(e=>e.type==='check').at(-1);
 const d=drafts[m.id+'-0']??={values:[''],note:'',hint:false};
 const title=t.id==='F4'?'Оборачиваемость и финансовый цикл':t.title;
 $('#main').innerHTML=`${toolbar(true)}
 <h1>${esc(title)}</h1>
 <p class="why">${esc(x.why)}</p>
 <div class="toc" role="group" aria-label="Перейти к разделу урока">
 ${[['meaning','Суть'],['equations','Формулы'],['example','Пример'],['warmup','Разминка']].map(([id,label],i)=>`<button data-act="jump" data-id="${id}"><span>${i+1}</span>${label}</button>`).join('')}
 </div>
 <div class="box reading" id="meaning" tabindex="-1"><div class="between"><h2>Краткая теория</h2><span class="sub">Слайды ${x.slides}</span></div>
 ${x.body.split('|').map(p=>'<p>'+esc(p)+'</p>').join('')}
 <section class="lesson-reading" aria-label="Применение расчёта">${interpret(interpretation.lessons[t.id])}</section>
 <h2 class="fhead" id="equations" tabindex="-1">Формулы из лекции</h2>${x.refs.map(lectureFormula).join('')}</div>
 <section class="box reading" id="example" tabindex="-1"><h2>Разберём пример</h2><p>${esc(t.example)}</p><div class="insight"><b>Что это значит</b><p>${esc(x.interpret)}</p></div>${t.id==='F4'?cycle():''}${sheetRefs(m)}</section>
 <section class="box reading" id="warmup" tabindex="-1"><div class="between"><h2>Проверь себя</h2><span class="tag">Разминка</span></div>
 <p>${esc(x.question)}</p>
 ${gridPanel(d)}
 <form id="quick"><div class="answers single"><div class="inputs"><label class="input"><span class="field"><input id="quickValue" aria-label="Ответ на разминку" autocomplete="off" maxlength="40" type="text" inputmode="decimal" placeholder="Введи ответ" value="${esc(d.values[0])}"><span>${esc(x.unit)}</span></span></label></div>
 <div class="actions"><button type="submit" class="primary">Проверить</button><button type="button" class="plain" id="quickHint" aria-controls="quickTip" aria-expanded="false">${ic('bulb')}Подсказка</button></div></div></form>
 <div id="quickTip" class="hint" hidden>${esc(x.tip)}</div><div id="quickFeedback" aria-live="polite"></div>
 <details class="work" ${d.note?'open':''}><summary>${ic('edit')}Вопрос по теории ${ic('down')}</summary>
 <textarea id="quickNote" maxlength="1600" placeholder="Какой шаг остался непонятным?" aria-label="Вопрос по теории">${esc(d.note)}</textarea>
 <button class="linebtn" id="askAboutTheory">Сохранить в журнал</button><p class="sm" id="askStatus" role="status"></p></details></section>
 <div class="between afterread"><button class="primary" data-act="practice">Перейти к задаче</button><span class="sm">Разминка не влияет на счёт основных задач</span></div>`;
 mountGrid(d,u,true);
 if(t.id==='F4'){recalc();$('#days').oninput=recalc}
 const input=$('#quickValue'),box=$('#quickFeedback');
 function message(e){
  const ok=pass(e);
  box.innerHTML=`<div class="feedback ${ok?'':'fail'}"><h3>${ok?'Верно!':'Проверь расчёт'}</h3><p>${esc(ok?x.calculation:x.tip)}</p>${ok?sheetRefs(m):''}</div>`+
    (ok?'':`<button class="link bottom" id="quickShow">Показать решение</button>`);
  if(!ok)$('#quickShow').onclick=()=>{if(!historyFor(m).some(e=>e.type==='show'||pass(e)))record('show',m);box.insertAdjacentHTML('beforeend','<div class="solution">'+esc(x.calculation)+sheetRefs(m)+'</div>');$('#quickShow').remove()};
 }
 if(last&&d.values[0]===last.values[0])message(last);
 input.oninput=()=>{d.values[0]=input.value;box.textContent='';save()};
 $('#quickNote').oninput=e=>{d.note=e.target.value;$('#askStatus').textContent='';save()};
 $('#askAboutTheory').onclick=()=>{
  if(!d.note.trim()){$('#askStatus').textContent='Введи вопрос по теории.';return}
  record('note',m);$('#askStatus').textContent='Вопрос сохранён в журнале.';
 };
 $('#quickHint').onclick=()=>{$('#quickTip').hidden=!$('#quickTip').hidden;$('#quickHint').setAttribute('aria-expanded',!$('#quickTip').hidden);if(!$('#quickTip').hidden)d.hint=true;save()};
 $('#quick').onsubmit=e=>{
  e.preventDefault();d.values[0]=input.value;
  if(parse(input.value,u.fields[0])===null){box.innerHTML='<p class="bad">Введи число. Можно использовать запятую или точку.</p>';input.focus();return}
  const prev=historyFor(m).at(-1);
  const ev=prev?.type==='check'&&prev.values[0]===input.value&&prev.note===d.note.trim()&&prev.hint===d.hint?prev:record('check',m);
  message(ev);box.scrollIntoView({block:'nearest'});
 };
}
function goTheory(t,toWarm=false){
 if(!t)return;
 index=course.indexOf(t);expanded=t.u;view=lastStudy='reading';feedback=null;theory=hint=solution=false;save();render();window.scrollTo(0,0);
 if(toWarm)toSection($('#warmup'));else $('#main').focus({preventScroll:true});
}
