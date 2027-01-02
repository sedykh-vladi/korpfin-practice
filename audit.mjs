// Run from the repository root with node audit.mjs after npm run build.
// The loopback preview injects the runner into a temporary copy only.
import {createServer} from 'node:http';
import {randomUUID} from 'node:crypto';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8');
const token=randomUUID();
function run(cases){
 const status=parent.document.querySelector('output'),results=[];
 const ok=(v,m='несовпадение')=>{if(!v)throw Error(m)};
 const el=s=>{const x=$(s);ok(x,'нет '+s);return x};
 const click=s=>el(s).click(),act=k=>click('[data-act="'+k+'"]');
 const tab=k=>click('#tabs [data-act="'+k+'"]');
 function fill(s,v){
  const n=el(s);n.value=String(v);n.dispatchEvent(new Event('input',{bubbles:true}));
 }
 const type=k=>document.body.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));
 const clean=()=>{
  if($('#modal').open)$('#modal').close();
  pins.clear();positions.clear();events=[];drafts={};picked={};queue=[];
  filter=logFilter='all';find='';
 };
 function apply(trial,i,t){
  const reading=t.reading;
  const correct=()=>variant().fields.forEach((f,j)=>fill('[data-input="'+j+'"]',f.value.toFixed(f.digits).replace('.',',')));
  const submit=()=>click('#answerForm .primary');
  const fail=()=>{correct();fill('[data-input="0"]','-9876543,21');submit();ok($('#response .fail'),'нет ошибки')};
  const field='[data-input="0"]';
  switch(trial){
   case 'route':
   case 'menu':{
    tab('learn');
    if(trial==='menu'){act('menu');ok(el('#side').offsetWidth&&$('#main').inert)}
    const target=course[(i+7)%course.length];
    const section='.chapter-toggle[data-i="'+target.u+'"]';
    if(el(section).getAttribute('aria-expanded')!=='true')click(section);
    click('.topics [data-id="'+target.id+'"]');
    ok(view==='reading'&&$('#meaning')&&now()===target&&el('.sel').dataset.id===target.id&&el('h1').textContent.includes(target.id==='F4'?'Оборачиваемость':target.title));
    ok(!document.body.classList.contains('menu')&&!$('#main').inert);
    if(trial==='menu')ok(!el('#side').offsetWidth);
    return '→ '+target.id;
   }
   case 'jump':{
    const b=all('.toc button')[i%5];b.click();const id=b.dataset.id;
    ok(document.activeElement.id===id&&el('#'+id).getBoundingClientRect().top>=el('header').offsetHeight-1,'заголовок перекрыт');
    return (id==='equations'?el('#'+id):el('#'+id+' h2')).textContent;
   }
   case 'filter':{
    tab('form');click('[data-f="task"]');
    const ns=new Set([...t.refs,...reading.refs]);
    ok(el('[data-f="task"]').getAttribute('aria-pressed')==='true'&&all('.formula').length===ns.size&&all('.formula .num').every(n=>ns.has(+n.textContent.slice(1))));
    return ns.size+' шт.';
   }
   case 'find':{
    tab('form');const n=reading.refs[i%reading.refs.length],q=i%2?'№'+n:ff(n).title;
    fill('#search',q);
    ok(all('.formula .num').some(num=>num.textContent==='№'+n),'не найдено '+q);
    if(i%2)ok(all('.formula').length===1&&$('.formula').open);
    fill('#search','неттакойформулы');ok($('#formulas .empty'));return '№'+n;
   }
   case 'sense':{
    const p=el('.why');ok(p.textContent===reading.why&&p.offsetTop<el('.equation').offsetTop);
    return 'Вопрос перед формулой';
   }
   case 'example':ok(el('#example > p').textContent===t.example&&el('.insight p').textContent===reading.interpret);return 'Вывод совпал';
   case 'step':act('practice');ok(view==='learn'&&now()===t&&el('.question').textContent===variant().q);return 'Условие совпало';
   case 'warm':
    fill('#quickValue',reading.value.toFixed(t.mini.variants[0].fields[0].digits).replace('.',','));click('#quick .primary');
    ok($('#quickFeedback .feedback:not(.fail)')&&done(t.mini)&&totals().done===0);return '1 разминка, 0 задач';
   case 'return':{
    tab('learn');fill(field,'17,04');fill('#note','Тест '+i);
    el(field).focus();const y=scrollY;tab('form');act('back');
    ok(el(field).value==='17,04'&&el('#note').value==='Тест '+i&&Math.abs(scrollY-y)<3&&document.activeElement===el(field),'возврат');
    return 'Ответ, фокус и запись';
   }
   case 'pin':
    act('pin');ok(pins.has(t.id));act(i===course.length-1?'priorReading':'nextReading');
    click('.pins summary');click('.pins button');ok(now()===t);act('pin');ok(!pins.size&&!$('.pins'));return 'Добавлена и снята';
   case 'hint':tab('learn');fill(field,'7,9');act('hint');ok(!el('#hint').hidden);act('hint');ok(el('#hint').hidden&&el(field).value==='7,9');return 'Ответ сохранён';
   case 'details':{
    const card=all('.lf')[i%reading.refs.length];
    const details=card.querySelector('details'),summary=details.querySelector('summary');
    const before=details.offsetHeight;
    ok(!details.open&&!!details.querySelector('.legend').textContent.trim(),'до нажатия');
    summary.click();
    ok(details.open&&details.offsetHeight>before&&card.querySelector('.equation').offsetWidth,'раскрытие обозначений');
    summary.click();
    ok(!details.open&&details.offsetHeight===before&&card.querySelector('.equation').offsetWidth,'сворачивание обозначений');
    return card.querySelector('.num').textContent;
   }
   case 'reveal':
    tab('learn');ok(!$('.solution'),'решение открыто заранее');act('show');ok(all('.solution li').length===variant().solution.length,'не все шаги');act('show');ok(!$('.solution'),'решение не закрылось');return 'Разбор скрыт';
   case 'focus':
    checkToolbar();
    act('pin');tab('learn');checkToolbar();
    ok(el('.lessonbar [data-act="pin"]').getAttribute('aria-pressed')==='true','закладка в практике');
    act('pin');tab('reading');ok(now()===t&&!pins.has(t.id),'возврат к уроку');
    return 'Закладка и навигация';
   case 'retry':
    tab('learn');fail();act('retry');ok(document.activeElement===el(field));correct();submit();
    ok(!totals().miss.length&&done(t)&&!$('.fail'));return 'Ошибка исправлена';
   case 'field':
    tab('learn');correct();fill(field,'abc');submit();ok(el('#notice').textContent&&!events.length);
    fill(field,'1,2');submit();ok(events.length===1&&el('.field span').textContent===variant().fields[0].unit);return 'Ввод проверен';
   case 'repeat':
    tab('learn');fail();act('variant');fail();act('errors');
    ok(all('.entry').length===2,'пропущен вариант');
    click('.entry [data-v="1"]');ok(now()===t&&vr()===1);correct();submit();act('errors');
    ok(all('.entry').length===1&&el('.entry [data-v="0"]'));return '2 ошибки → 1';
   case 'share':
    fill('#quickNote','Тестовый вопрос '+i);act('share');ok(el('#modal').open&&el('#report').value.includes('Тестовый вопрос '+i));act('close');ok(!$('#modal').open);return 'Вопрос в отчёте';
   case 'keyboard':
    type('/');ok(document.activeElement===el('#search'));type('Escape');ok(now()===t&&document.activeElement===el('#main'));return '/ → Esc';
   case 'cycle':{
    const days=10+i%51;fill('#days',days);
    ok(el('#debt').textContent===2*days+' млн ₽'&&el('#ccc').textContent===days+10+' дн.'&&el('#cashEffect').textContent.includes((days===30?2:2*Math.abs(days-30))+' млн ₽'));return days+' дн.';
   }
   case 'read':{
    const p=el('#meaning > p'),probe=document.createElement('span');
    probe.style.cssText='display:block;width:72ch;position:absolute;visibility:hidden';p.append(probe);
    const limit=probe.offsetWidth;probe.remove();ok(p.offsetWidth<=limit+1&&document.documentElement.scrollWidth<=innerWidth);return p.offsetWidth+' px';
   }
   case 'feedback':
    for(const mode of ['learn','log','form','reading']){
     tab(mode);ok(all('#tabs [aria-pressed=true]').length===1&&el('#tabs .active').dataset.act===mode&&document.title.startsWith(el('h1').textContent));
    }
    return '4 раздела';
   case 'choice':tab('learn');act('variant');ok(now()===t&&vr()===1&&el('.question').textContent===t.variants[1].q&&JSON.stringify(t.variants[0].data)!==JSON.stringify(variant().data));return 'Вариант 2';
   case 'progress':tab('learn');correct();submit();ok(el('progress').value===1&&el('progress').max===course.length&&done(t));return '1 / '+course.length;
   case '-feed':
   case '-art':{
    const p=el('#meaning'),top=p.offsetTop,block=document.createElement('section');
    block.className='box';block.textContent=trial==='-feed'?'Новости курса':'Иллюстрация к теме';
    block.style.minHeight=trial==='-art'?'174px':'96px';p.before(block);
    const delta=p.offsetTop-top;block.remove();ok(delta>0&&p.offsetTop===top);return '+'+delta+' px';
   }
   case '-wall':
   case '-promo':{
    const box=el('#quick'),n=box.querySelectorAll('button').length;
    const dup=(trial==='-wall'?el('.toc'):el('#quick .primary')).cloneNode(true);
    box.prepend(dup);const count=box.querySelectorAll('button').length-n;
    dup.remove();ok(count>0&&box.querySelectorAll('button').length===n);return '+'+count+' к числу кнопок';
   }
   default:throw Error(trial);
  }
 }
 function checkToolbar(){
  const buttons=all('.lessonbar .arrows button');
  const expected=view==='reading'?'pin,priorReading,nextReading':'pin,prev,next';
  ok(buttons.map(b=>b.dataset.act).join()===expected&&buttons.every(b=>b.offsetWidth>0),'закладка и стрелки');
  ok(!document.querySelector('[data-act="focus"],[data-act="exitFocus"]'),'кнопки режима фокуса');
  ok(el('.share').offsetWidth>0,'отправка на проверку');
 }
 function checkNextButton(){
  const topic=now(),nextTopic=course[course.indexOf(topic)+1];
  const current=el('#tasks-'+topic.id+' [aria-current="step"]');
  const next=current.nextElementSibling;
  const label=next?'Следующая задача':nextTopic?'Теория следующей темы':'К результатам';
  const button=el('#response .bottom .primary');
  ok(button.textContent===label&&el('.lessonbar [data-act="next"]').getAttribute('aria-label')===label,'назначение кнопки '+topic.id);
  button.click();
  if(next){
   ok(view==='learn'&&now()===topic&&activeTask().id===next.dataset.id&&vr()===+next.dataset.v,'следующая строка '+topic.id);
   ok($('#tasks-'+topic.id+' [aria-current="step"][data-id="'+activeTask().id+'"][data-v="'+vr()+'"]'),'подсветка шага');
  }else if(nextTopic){
   ok(view==='reading'&&now()===nextTopic&&expanded===nextTopic.u&&$('#meaning')&&!$('#answerForm')&&!selectedExtra&&scrollY===0,'теория после '+topic.id);
  }else ok(view==='log'&&el('h1').textContent==='Результаты','конец курса');
 }
 async function testPractice(fits){
  const step=(t,v=0)=>'#tasks-'+ownerOf(t).id+' [data-id="'+t.id+'"][data-v="'+v+'"]';
  const openMenu=()=>{if(innerWidth<=940&&!document.body.classList.contains('menu'))act('menu')};
  const pick=(t,v=0)=>{
   openMenu();
   const group=el('#side .topic-group[data-topic="'+ownerOf(t).id+'"]');
   const toggle=group.querySelector('.task-toggle');
   if(toggle.getAttribute('aria-expanded')!=='true')toggle.click();
   ok(el(step(t,v)).offsetWidth&&el(step(t,v)).closest('.topic-group')===group,'под темой '+t.id);
   click(step(t,v));
   ok(activeTask()===t&&view==='learn'&&vr()===v,'выбор '+t.id);
   ok(!document.body.classList.contains('menu')&&!$('#main').inert,'закрыть меню');
  };
  ok(additional.length===46&&practiceSteps.length===139,'число задач');
  const cap=get('F7');
  clean();goTheory(course[0]);openMenu();
  const toggle='.task-toggle[data-id="F7"]';
  click(toggle);
  ok(view==='reading'&&now()===course[0]&&all('#tasks-F7 button').length===3,'раскрытие капитализации');
  ok(el('#tasks-F7').getBoundingClientRect().top>=el(toggle).getBoundingClientRect().bottom,'задачи под темой');
  click(toggle);ok(!el('#tasks-F7').offsetWidth,'свернуть задачи');
  for(const v of [2,0,1]){
   pick(cap,v);fits();openMenu();
   const active=el(step(cap,v));
   ok(active.getAttribute('aria-current')==='step'&&active.textContent.includes('Вариант '+(v+1)),'текущий вариант');
   ok(!$('#main .task-list')&&!$('#main .task-drawer'),'задачи только в программе');
   if(innerWidth>940)ok(active.getBoundingClientRect().right<=el('#exercise').getBoundingClientRect().left,'задачи слева');
   else act('closemenu');
   ok(!el('#note').value,'чистый черновик');
   fill('#note','расчёт '+v);fits();
  }
  pick(cap,2);ok(el('#note').value==='расчёт 2','выбор черновика');
  fill('[data-input="0"]',variant().fields[0].value);click('#answerForm .primary');
  ok($(step(cap,2)+' .solved')&&!$(step(cap,1)+' .solved')&&totals().done===1,'отдельные статусы');
  ok(el(toggle).textContent.includes('1 / 3'),'счётчик вариантов');
  act('bank');fits();
  ok(location.hash==='#exam-bank'&&all('.paper').length===2&&all('.paper button').length===26,'указатель экзамена');
  click('.paper button[data-id="D26V2Q7"]');ok(now()===get('I7')&&activeTask()===get('D26V2Q7'),'из варианта в тему');
  click('.bank-back');ok(view==='bank','обратно в список');
  for(const t of additional){
   clean();goto(ownerOf(t),2);fill('#note','основная');
   openMenu();fits();
   ok(el('#side').scrollWidth<=el('#side').clientWidth+1,'ширина меню');
   pick(t);fits();checkFacts(variant());ok(el('h1').textContent===t.title&&vr()===0&&!$('[data-act="variant"]'),t.id+' заголовок');
   const a=variant(),submit=()=>click('#answerForm .primary');
   submit();ok(!events.length&&el('#notice').textContent,'пустой ответ');
   const numeric=a.fields.some(f=>!f.options);
   ok(Boolean($('#gridPanel'))===numeric,'наличие таблицы '+t.id);
   if(numeric){
    await openSheet();fits();
    ok(el('#gridBody').textContent.includes('В ответ'),'таблица');
    ok(all('#gridTarget option').length<=a.fields.filter(f=>!f.options).length,'только числовые поля');
    click('#gridPanel summary');
   }
   if(a.essay){
    ok(!$('#sample')&&!$('.choices'),'критерии до ответа');
    fill('#essayText','запись '+t.id);submit();fits();
    ok(el('#sample').textContent.includes(a.solution[0])&&el('#essayText').readOnly,'образец после ответа');
    submit();ok($('.feedback.fail')&&el('#response').textContent.includes('0 из 4'),'частичная самооценка');
   }else fill('#note','запись '+t.id);
   a.fields.forEach((f,i)=>{
    if(!f.options)fill('[data-input="'+i+'"]',f.value.toFixed(f.digits).replace('.',','));
    else for(const ch of f.value)click('#choice'+i+ch);
   });
   const correct=[...draft().values];
   act('hint');submit();fits();
   ok(done(t)&&!done(now())&&totals().done===0&&el(step(t)+' .solved')&&$('.feedback:not(.fail)'),t.id+' проверка и прогресс');
   act('show');ok((a.original||el('#response .solution').textContent.includes('Выбор данных.'))&&el('#response .solution').textContent.includes(a.solution[0]),t.id+' разбор');
   act('theory');ok($('#explain .formula')&&el('#explain .num').textContent==='№'+t.refs[0],t.id+' формулы');fits();
   pick(ownerOf(t),2);ok(vr()===2&&el('#note').value==='основная','черновик основной');
   pick(t);ok(el(a.essay?'#essayText':'#note').value==='запись '+t.id&&JSON.stringify(draft().values)===JSON.stringify(correct),'черновик '+t.id);
   tab('log');ok(el('.entry').textContent.includes(t.title),'журнал '+t.id);
   click('.entry [data-act="go"]');ok(activeTask()===t&&el(a.essay?'#essayText':'#note').value==='запись '+t.id,'переход из журнала');
   const before=taskIndex();
   act('prev');ok(taskIndex()===before-1,'предыдущая');act('next');ok(activeTask()===t,'следующая');
   tab('reading');ok(now()===ownerOf(t)&&$('#meaning'),'урок');tab('learn');ok(activeTask()===t,'возврат к упражнению');
   checkNextButton();fits();
  }
  clean();goto(course[0],0);
  ok(el('.lessonbar [data-act="prev"]').disabled,'начало курса');
  act('next');ok(now()===course[0]&&vr()===1,'стрелка к варианту 2');
  act('prev');ok(now()===course[0]&&vr()===0,'назад к варианту 1');
  goto(cap,2);act('next');
  ok(view==='reading'&&now()===list(1)[0]&&$('#meaning'),'теория следующего раздела');
  act('practice');ok(view==='learn'&&activeTask()===list(1)[0]&&vr()===0,'старт следующего раздела');
  clean();goto(get('S3'));click('#choice0A');click('#answerForm .primary');
  ok($('.feedback.fail')&&totals().miss.length===1&&$(step(get('S3'))+' .again'),'неверный выбор');
  click('#choice0D');click('#answerForm .primary');ok(done(get('S3'))&&!totals().miss.length,'повторная проверка');
  ok(report().includes('материалов'),'описание ответа в отчёте');
  const copy=JSON.stringify({format:journalFormat,events});events=[];
  ok(readJournal(copy).length===2,'импорт тестовых вопросов');
  clean();
 }
 function checkFacts(a){
  if(a.original){
   ok(el('.paper-prompt').textContent===a.q&&!$('.fact')&&!$('.solution'),'исходное условие');
   if(a.fields[0].options&&!a.essay)ok(all('.choices label').every((node,i)=>node.textContent.includes(a.fields[0].options[i])),'варианты ответа');
   return;
  }
  const cards=all('#exercise .fact');
  ok(cards.length===a.data.length&&cards.length>0,'все показатели');
  cards.forEach((card,i)=>{
   const [label,value]=a.data[i];
   ok(card.className==='fact'&&card.attributes.length===1&&card.childElementCount===2,'одинаковое оформление');
   ok(card.firstElementChild.textContent===label&&card.lastElementChild.textContent===String(value),'параметр '+label);
   ok(card.scrollWidth<=card.clientWidth+1&&card.firstElementChild.scrollWidth<=card.firstElementChild.clientWidth+1,'параметр не помещается '+label);
  });
  ok(!el('#exercise').textContent.includes('Выбор данных.'),'объяснение до разбора');
 }
 function testMenu(t){
  const show=()=>{if(innerWidth<=940)act('menu')};
  function atStart(topic){
   ok(view==='reading'&&lastStudy===view&&now()===topic&&$('#meaning')&&!$('#answerForm'),'теория '+topic.id);
   ok($('#tabs [data-act="reading"].active')&&el('.sel').dataset.id===topic.id,'активная тема');
   ok(!document.body.classList.contains('menu')&&!$('#main').inert&&scrollY===0,'начало урока');
  }
  goto(t,1);fill('#note','Черновик '+t.id);show();
  click('.topics [data-id="'+t.id+'"]');atStart(t);
  act('practice');ok(view==='learn'&&vr()===1&&el('#note').value==='Черновик '+t.id,'возврат к задаче');
  if(t!==list(t.u)[0])return;
  const unit=(t.u+1)%units.length,first=list(unit)[0],toggle='.chapter-toggle[data-i="'+unit+'"]';
  show();click(toggle);
  ok(el(toggle).getAttribute('aria-expanded')==='true'&&now()===t&&view==='learn','список тем');
  click(toggle);ok(el(toggle).getAttribute('aria-expanded')==='false','свернуть раздел');
  click('.chap[data-i="'+unit+'"]');atStart(first);
  act('pin');goto(t,1);show();click('.pins summary');click('.pins button');atStart(first);
 }
 async function testJournal(fits){
  clean();goto(course[0],0);
  ok(!server,'публичный режим');
  const note='<b>Расчёты за год</b>';
  fill('#note',note);
  variant().fields.forEach((f,j)=>fill('[data-input="'+j+'"]',f.value.toFixed(f.digits).replace('.',',')));
  click('#answerForm .primary');tab('log');click('.journal-copy summary');fits();
  const original=HTMLAnchorElement.prototype.click;
  let href,name;
  try{
   HTMLAnchorElement.prototype.click=function(){href=this.href;name=this.download};
   act('journalExport');
  }finally{HTMLAnchorElement.prototype.click=original}
  ok(name.endsWith('.json')&&href.startsWith('blob:'),'файл журнала');
  const file=await (await fetch(href)).blob(),raw=JSON.parse(await file.text());
  URL.revokeObjectURL(href);
  ok(raw.events.length===1&&raw.events[0].note===note&&pass(raw.events[0])&&!raw.drafts,'состав журнала');
  clean();goto(course[1],0);fill('#note','Другой черновик');act('note');tab('log');
  await previewJournal(file);fits();act('close');
  ok(events.length===1,'отмена импорта');
  await previewJournal(file);click('#journalAdd');fits();
  ok(events.length===2&&totals().done===1&&!queue.length&&draft().note==='Другой черновик','перенос журнала');
  ok(el('#main').textContent.includes(note)&&!$('#main .entry p b b'),'экранирование текста');
  await previewJournal(file);ok(events.length===2&&!$('#modal').open,'защита от дублей');
  for(const entry of [{id:'unknown'},{v:50},{at:'invalid'},{values:[{}]},{type:'unknown'}]){
   const bad={...raw.events[0],key:crypto.randomUUID(),...entry};
   await previewJournal(new Blob([JSON.stringify({...raw,events:[raw.events[0],bad]})]));
   ok(!$('#modal').open&&events.length===2,'повреждённая копия');
  }
  const check=async path=>{
   const frame=document.createElement('iframe');frame.hidden=true;
   try{
    await new Promise(resolve=>{frame.onload=resolve;frame.src=path;document.body.append(frame)});
    const doc=frame.contentDocument;
    doc.querySelector('[data-act="log"]').click();
    return doc.querySelectorAll('.entry').length;
   }finally{frame.remove()}
  };
  ok(await check('/restore')===2,'записи после повторного открытия');
  ok(await check('/fresh')===0,'чистый профиль');
 }
 async function testWorksheet(fits){
  clean();goTheory(course[0]);
   await openSheet();fill('#cellA1','9');fill('#cellB1','4');fill('#cellC1','=A1-B1');click('#gridSend');
   ok(el('#quickValue').value==='5','разминка из таблицы');fits();
   goto(course[0],0);await openSheet();fits();
   ok(el('#cellB1').value==='12','исходное значение');
   ok(el('#cellB2').value==='8'&&el('#cellA2').value.includes('Банковские кредиты'),'все исходные данные в таблице');
   fill('#cellC1','=-SUM(B1;B3)+B4');
   ok(el('#cellC1').value==='-13','формула ввода');
   fill('#cellB1','20');ok(el('#cellC1').value==='-21','пересчёт');
   fill('#cellB1','12');el('#cellC1').focus();click('#gridSend');
   ok(el('[data-input="0"]').value==='-13','ответ из таблицы');
   click('#gridNote');ok(el('#note').value.includes('=-SUM(B1;B3)+B4'),'ход решения');
   click('#answerForm .primary');ok(done(course[0]),'проверка вычислений');
   tab('form');act('back');ok(el('#cellC1').value==='-13','возврат из справочника');
   goto(course[0],1);await openSheet();ok(el('#cellC1').value==='','другой вариант');
   goto(course[0],0);ok(el('#cellC1').value==='-13','сохранение варианта');
   fill('#cellD1','=D1');ok(el('#gridSend').disabled&&el('#gridValue').textContent.includes('Цикл'),'циклическая ссылка');
   goto(course[0],2);
   draft().grid={...gridSeed([['Долги покупателей',-9],['Запасы',7],['Долги поставщикам',-6]]),open:true};
   draft().grid.cells.C1='=-B1-B2+B3';
   goto(course[0],2);await openSheet();fits();
   ok(el('#cellC1').value===''&&el('#cellA4').value,'обновление условия');
   fill('#cellC1','=3+2');click('#gridSwitch');fits();
   ok(el('#cellC1').value==='-4'&&el('#cellB2').value==='7','исходная формула и её адреса');
   click('#gridSwitch');ok(el('#cellC1').value==='5','два независимых черновика');
   goto(course[2],0);await openSheet();
   fill('#cellC1','=15%');el('#gridTarget').value='5';el('#gridTarget').dispatchEvent(new Event('change'));
   click('#gridSend');ok(el('[data-input="5"]').value==='15','перенос процентов');fits();
   click('#gridScale');click('#gridSend');ok(el('[data-input="5"]').value==='0,15','перенос без масштаба');
   const rows=all('#gridBody tbody tr').length;click('#gridMore');ok(el('#cellD'+(rows+4)),'новые строки');
 }
 async function openSheet(){
  if(!el('#gridPanel').open)click('#gridPanel > summary');
  if(!$('#cellA1'))await new Promise(resolve=>setTimeout(resolve,10));
  ok($('#cellA1'),'открытие таблицы');
 }
 function checkInterpretation(container,item,showPurpose=true){
  const entries=[...container.querySelectorAll('.takeaways dd')];
  const intended=[...(showPurpose?[item.purpose]:[]),item.conclusion,item.risk||item.check];
  ok(entries.length===intended.length&&entries.every((n,i)=>n.textContent===intended[i]&&n.offsetHeight>0&&n.scrollWidth<=n.clientWidth+1),'пояснение или ширина текста');
  ok(Boolean(container.querySelector('.takeaway-risk'))===Boolean(item.risk),'маркировка риска');
 }
 function checkDiagram(t,fits){
  const panel=el('#scheme');
  const valid=()=>{
   fits();
   ok(panel.scrollWidth<=panel.clientWidth+2,'ширина схемы '+panel.scrollWidth+'/'+panel.clientWidth);
   ok(!/NaN|undefined|Infinity/.test(panel.innerText)&&el('.d-graphic').offsetHeight>0,'отображение схемы');
  };
  click('#resetDiagram');valid();
  const first=el('.d-result').innerText;
  const inputs=all('#scheme input[type=range]');
  ok(inputs.length===(t.id==='F4'?3:1),'число ползунков');
  for(const input of inputs){
   fill('#'+input.id,input.min);valid();
   const low=el('.d-result').innerText;
   fill('#'+input.id,input.max);valid();
   ok(low!==el('.d-result').innerText,'нет пересчёта '+input.id);
   click('#resetDiagram');ok(el('.d-result').innerText===first,'сброс');
  }
  if(t.id==='F4'){
   click('[data-preset="1"]');valid();
   ok(el('#ccc').textContent==='40 дн.'&&el('#labNwc').textContent==='80 млн ₽','изменение базы');
   click('[data-preset="2"]');valid();
   ok(el('#ccc').textContent==='−15 дн.'&&el('#labOc').textContent==='55 дн.','деньги до оплаты');
   fill('#payDays',55);valid();
   ok(el('#ccc').textContent==='0 дн.'&&el('.time-block.coincide'),'нулевой цикл');
   fill('#stockDays',35);fill('#days',45);tab('form');act('back');
   ok(el('#payDays').value==='55'&&el('#stockDays').value==='35'&&el('#days').value==='45'&&el('#ccc').textContent==='25 дн.','переход к справочнику');
   click('#resetDiagram');
   const b=el('#scheme .sheet-picker[data-n="142"]'),a=el('.lf .sheet-picker[data-n="142"]');
   const initial=a.getAttribute('aria-pressed');b.click();
   ok(a.getAttribute('aria-pressed')!==initial&&a.getAttribute('aria-pressed')===b.getAttribute('aria-pressed'),'выбор из схемы');
   a.click();ok(b.getAttribute('aria-pressed')===initial,'возврат в схему');
  }
 }
 function checkLesson(t,fits){
  checkInterpretation(el('.lesson-reading'),interpretation.lessons[t.id]);
  for(const [index,card] of all('#meaning .lf').entries()){
   const n=t.reading.refs[index],entry=interpretation.metrics[n];
   const toggle=card.querySelector('.metric-reading'),legend=card.querySelector('details');
   ok(card.querySelector('.metric-purpose').textContent.includes(entry.purpose)&&!toggle.open,'цель расчёта №'+n);
   toggle.querySelector('summary').click();
   ok(toggle.open&&!legend.open,'развёрнут только вывод');
   checkInterpretation(card,entry,false);fits();
   legend.querySelector('summary').click();ok(toggle.open&&legend.open);fits();
   legend.open=toggle.open=false;
  }
  if(t.id==='F4'){
   for(const [days,phrase] of [[20,'скидку'],[40,'просрочку'],[30,'40 дней']]){
    fill('#days',days);ok(el('#cycleCheck').textContent.includes(phrase),'вывод для срока '+days);fits();
   }
  }
 }
 async function testSheet(fits){
  const next=()=>new Promise(resolve=>setTimeout(resolve,20));
  const select=n=>'.sheet-picker[data-n="'+n+'"]';
  const verify=(selector,on)=>{
   const b=el(selector);
   ok(b.getAttribute('aria-pressed')===String(on)&&b.querySelector('span').textContent===(on?'В шпаргалке':'Не в шпаргалке')&&
    b.querySelector('b').textContent===(on?'Убрать':'Добавить')&&b.offsetWidth>0,'статус '+selector);
  };
  ok(sheetSelection.size===97&&all('.sheet-picker').length===110,'стартовый набор');
  for(const node of all('.formula-row')){
   const card=node.querySelector('.formula');
   card.open=true;checkInterpretation(card,interpretation.metrics[node.dataset.n]);card.open=false;
   const button=node.querySelector('button').getBoundingClientRect();
   const heading=node.querySelector('summary').getBoundingClientRect();
   ok(button.left>=heading.right-1||heading.top>=button.bottom-1,'перекрыт заголовок '+node.dataset.n);
  }
  click('[data-f="my"]');fits();ok(all('.formula').length===97);
  click(select(84));ok(all('.formula').length===96&&!$(select(84)),'исключение из списка');
  click('[data-f="rest"]');fits();ok(all('.formula').length===14);
  verify(select(84),false);click(select(84));
  act('sheetClear');ok(el('.sheet-link').disabled&&readSheet().size===0,'пустой список');
  act('sheetUndo');ok(readSheet().size===97);
  act('sheetAll');ok(sheetSelection.size===110&&!$('.formula'));
  act('sheetReset');ok(sheetSelection.size===97);
  act('sheetClear');click('[data-f="all"]');
  tab('reading');click('#example .sheet-refs summary');await next();
  verify('.lf '+select(84),false);click('.lf '+select(84));verify('#example '+select(84),true);fits();
  tab('learn');if(!theory)act('theory');
  fill('[data-input="0"]','25,3');verify('#explain '+select(84),true);
  act('show');click('.solution .sheet-refs summary');await next();
  click('.solution '+select(84));verify('#explain '+select(84),false);
  ok(el('[data-input="0"]').value==='25,3','сохранение ответа');
  click('#explain '+select(146));fits();
  tab('log');click('.entry > details > summary');click('.entry .sheet-refs summary');await next();
  verify('.entry '+select(146),true);click('.entry '+select(106));fits();
  tab('form');fill('#search','84');verify(select(84),false);
  ok(readSheet().size===2&&readSheet().has(146)&&readSheet().has(106),'сохранение выбора');
  const original=HTMLAnchorElement.prototype.click;
  let href,name;
  try{
   HTMLAnchorElement.prototype.click=function(){href=this.href;name=this.download};
   click('.sheet-link');
  }finally{HTMLAnchorElement.prototype.click=original}
  ok(name==='КорпФин_А4_2.pdf'&&href.startsWith('blob:'),'выгрузка');
  const file=await (await fetch(href)).blob();
  const actual=new Uint8Array(await file.arrayBuffer());
  const expected=createSheetPDF([ff(106),ff(146)],sheetData,sheetFont);
  ok(file.type==='application/pdf'&&actual.length===expected.length&&actual.every((v,i)=>v===expected[i]),'состав PDF при поиске');
  fill('#search','');act('sheetReset');fits();
  ok(readSheet().size===97,'восстановление исходной подборки');
 }
 async function testMixed(fits){
  clean();exam=null;
  const lessonFrame=document.createElement('iframe');lessonFrame.hidden=true;
  try{
   await new Promise(resolve=>{lessonFrame.onload=resolve;lessonFrame.src='/fresh#pvgo';document.body.append(lessonFrame)});
   const doc=lessonFrame.contentDocument;
   ok(doc.querySelector('h1').textContent.includes('PVGO')&&doc.querySelectorAll('#tasks-T9 button').length===3,'ссылка на урок PVGO');
  }finally{lessonFrame.remove()}
  goto(get('T9'),0);
  ok(!el('.meta').textContent.includes(variant().details.change),'данные раскрыты в подписи');
  act('show');ok(el('.solution').textContent.includes(variant().details.change),'источник после решения');
  act('show');events=[];
  fill('[data-input="0"]','56,67');
  const before=JSON.stringify(drafts);
  try{
   tab('exam');fits();
   ok(view==='exam'&&location.hash==='#test'&&!el('#tabs').offsetWidth&&!el('#side').offsetWidth,'вход в тест');
   act('startExam');fits();
   const order=exam.rows.map(r=>r.key).join();
   ok(exam.rows.length===20&&all('[data-act="examStep"]').length===20,'номера теста');
   const submit=()=>click('#answerForm .primary');
   let mathMiss=false,theoryMiss=false;
   for(let i=0;i<20;i++){
    const row=exam.rows[i],item=examItems.get(row.key),{a,kind}=item;
    ok(exam.index===i&&!row.sent,'порядок '+i);
    ok(!$('#hint')&&!$('#theory')&&!$('.formula')&&!$('.solution')&&!$('[data-act="show"]'),'подсказка в тесте');
    type('/');ok(view==='exam','переход к формулам');
    submit();ok(!row.sent&&el('#notice').textContent,'пустой ответ');
    const wrong=kind==='math'?!mathMiss:!theoryMiss;
    if(kind==='math'&&!mathMiss){
     mathMiss=true;
     await openSheet();ok(!$('.gridHelp')&&!$('#gridNote'),'подсказка в таблице');
     fill('#cellC1','=5+7');click('#gridSend');ok(row.values.some(Boolean),'таблица в тесте');fits();
    }else if(kind==='theory')theoryMiss=true;
    if(a.essay){
     fill('#essayText','Мой развёрнутый ответ.');submit();fits();
     ok(el('#sample').textContent.includes(a.solution[0])&&!row.sent,'проверка по критериям');
    }
    for(const [j,f] of a.fields.entries()){
     if(f.options){
      const ids=wrong&&j===0?(f.value==='A'?'B':'A'):f.value;
      for(const ch of ids)click('#choice'+j+ch);
     }else fill('[data-input="'+j+'"]',wrong&&j===0?'-321078':f.value.toFixed(f.digits));
    }
    if(i===0){
     click('[data-act="examStep"][data-i="5"]');
     click('[data-act="examStep"][data-i="0"]');act('exitExam');
     ok(view==='learn'&&$('#hint')&&!location.hash&&el('[data-input="0"]').value==='56,67','возврат в практику');
     tab('exam');
     const frame=document.createElement('iframe');frame.hidden=true;
     try{
      await new Promise(resolve=>{frame.onload=resolve;frame.src='/restore#test';document.body.append(frame)});
      const doc=frame.contentDocument;
      ok(doc.querySelectorAll('[data-act="examStep"]').length===20,'восстановление теста');
      for(const [j,f] of a.fields.entries()){
       const v=f.options?[...doc.querySelectorAll('[data-choice="'+j+'"]:checked')].map(n=>n.value).join(''):doc.querySelector('[data-input="'+j+'"]').value;
       ok(v===row.values[j],'восстановление черновика');
      }
     }finally{frame.remove()}
    }
    submit();fits();
    ok(row.sent&&!$('#answerForm')&&examCorrect(row)===!wrong,'отправка ответа '+item.key);
    if(wrong){
     ok(el('.feedback.fail').textContent.includes(a.essay?'Самооценка':'Правильный ответ')&&el('.solution').textContent.includes(a.solution[0]),'разбор ошибки');
     if(kind==='theory')ok(el('.feedback.fail').textContent.includes(a.fields[0].options['ABCD'.indexOf(a.fields[0].value[0])]),'верный вариант');
    }
    act('examNext');
   }
   fits();
   ok(el('h1').textContent.includes('18 из 20')&&all('.exam-error').length===2,'итог');
   click('.exam-error');ok($('#examFeedback')&&!$('#answerForm'),'повторный разбор');
   act('examNext');ok(report().includes('Тест по всему курсу.'),'отчёт о тесте');
   act('startExam');ok(exam.rows.every(r=>!r.sent)&&order!==exam.rows.map(r=>r.key).join(),'новая попытка');
   ok(!events.length&&JSON.stringify(drafts)===before,'изоляция практики');
  }finally{
   if(view==='exam')switchView(lastStudy);
   exam=null;save();
  }
 }
 async function iterate(){
  for(const [i,row] of cases.entries()){
   const width=row.trial==='menu'?390:(row.trial==='focus'||row.trial==='read'||i%2===0?1180:390);
   frameElement.width=width;void frameElement.offsetWidth;
   const t=row.trial==='cycle'?get('F4'):course[i%course.length];
   const r={i,lesson:t.id,width};
   status.textContent=(i+1)+' / '+cases.length+' · '+row.name+' · '+row.note;
   try{
    clean();goTheory(t);ok(innerWidth===width,'ширина '+innerWidth);
    r.detail=apply(row.trial,i,t);
    ok(document.documentElement.scrollWidth<=innerWidth+1,'переполнение '+document.documentElement.scrollWidth);
   }catch(e){r.error=e.message}
   results.push(r);
   if(i%5===0)await new Promise(resolve=>setTimeout(resolve,10));
  }
  const extra=[];
  for(const width of [320,390,768,1024,1366]){
   frameElement.width=width;void frameElement.offsetWidth;
   for(const [i,t] of course.entries()){
    try{
     clean();testMenu(t);clean();goTheory(t);
     const fits=()=>ok(document.documentElement.scrollWidth<=innerWidth+1,'ширина '+document.documentElement.scrollWidth+' в '+view);
     fits();checkToolbar();checkDiagram(t,fits);checkLesson(t,fits);apply('example',i,t);apply('details',i,t);apply('warm',i,t);fits();apply('reveal',i,t);fits();
     for(let v=0;v<3;v++){
      if(innerWidth<=940)act('menu');
      const toggle=el('.task-toggle[data-id="'+t.id+'"]');
      if(toggle.getAttribute('aria-expanded')!=='true')toggle.click();
      const entry=el('#tasks-'+t.id+' [data-id="'+t.id+'"][data-v="'+v+'"]');
      ok(entry.offsetWidth>0&&el('#side').scrollWidth<=el('#side').clientWidth+1,'видимость варианта');
      entry.click();ok(view==='learn'&&vr()===v&&activeTask()===t,'вариант из программы');fits();checkToolbar();checkFacts(variant());
      variant().fields.forEach((f,j)=>fill('[data-input="'+j+'"]',f.value.toFixed(f.digits).replace('.',',')));
      click('#answerForm .primary');ok($('#response .feedback:not(.fail)'),'проверка варианта '+v);fits();
      act('theory');ok(!el('#explain').hidden&&$('#explain .formula'),'формулы задачи');checkInterpretation(el('#explain .formula[open]'),interpretation.metrics[t.refs[0]]);fits();
      checkNextButton();fits();
     }
     if(i===0){
      goto(t,2);tab('form');fits();
      await testSheet(fits);
      tab('log');fits();await testJournal(fits);await testWorksheet(fits);await testPractice(fits);await testMixed(fits);
     }
    }catch(e){extra.push([width,t.id,e.message])}
    if(i%10===0)await new Promise(resolve=>setTimeout(resolve,10));
   }
  }
  const errors=results.filter(r=>r.error);
  clean();goTheory(course[0]);frameElement.width=1180;
  localStorage.removeItem(storage);localStorage.removeItem(sheetKey);
  status.textContent='Готово · '+(results.length-errors.length)+' / '+cases.length+' · дополнительные ошибки '+extra.length;
  parent.document.querySelector('pre').textContent=JSON.stringify({errors,extra},null,1);
  await fetch('/results/'+token,{method:'POST',body:JSON.stringify({results,extra})});
 }
 iterate().catch(e=>status.textContent=e.message);
}
const shell='<!doctype html><meta charset="utf-8"><title>КорпФин · Проверка</title><style>body{font:16px system-ui}iframe{display:block;border:0;height:800px}output{position:sticky;top:0;background:white;display:block}</style><output>Подготовка</output><pre></pre><iframe src="/test"></iframe>';
createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 res.setHeader('Content-Type','text/html; charset=utf-8');
 const path=req.url;
 if(path==='/results/'+token&&req.method==='POST'){
  let data='';for await(const part of req){data+=part;if(data.length>80000){res.writeHead(413);res.end();return}}
  const {results,extra}=JSON.parse(data);
  console.log(JSON.stringify({results,extra}));res.end();return;
 }
 if(path==='/')return res.end(shell);
 if(path==='/index.html'||path==='/research.html')return res.end(read(path.slice(1)));
 if(path==='/restore'||path==='/fresh'){
  const key=path==='/restore'?token:randomUUID();
  return res.end(read('index.html').replace('korpfin-practice-v1-', 'audit-'+key+'-'));
 }
 if(path==='/test'){
  const report=read('research.html');
  const cases=JSON.parse(report.split('<script id="sources" type="application/json">')[1].split('</script>')[0]);
  const driver='const token='+JSON.stringify(token)+';('+run.toString()+')('+JSON.stringify(cases).replaceAll('<','\\u003c')+');';
  const page=read('index.html').replace('korpfin-practice-v1-', 'audit-'+token+'-')
    .replace('localStorage.getItem(storage)',"null");
  return res.end(page.replace('</body>',()=>'<script>'+driver+'</script></body>'));
 }
 if(path==='/mobile')return res.end('<iframe width="390" height="844" src="/index.html"></iframe>');
 res.writeHead(404);res.end();
}).listen(41327,'127.0.0.1',()=>console.error('http://127.0.0.1:41327/'));
