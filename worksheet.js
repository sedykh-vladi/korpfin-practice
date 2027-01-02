function gridPanel(d){
 return `<details id="gridPanel" ${d.grid?.open?'open':''}>
 <summary><svg class="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M3 15h18M9 3v18"/></svg>Таблица расчётов ${ic('down')}</summary>
 <div id="gridBody"></div></details>`;
}
function mountGrid(d,task,mini=false,examMode=false){
 const panel=$('#gridPanel'),body=$('#gridBody');
 const make=()=>({...gridSeed(mini?[]:task.givens||task.data),layout:2});
 // Never move old cells under a saved formula. Keep a separate sheet for the old layout.
 if(!mini&&d.grid&&!d.grid.layout){
  d.previousGrid=d.grid;
  d.grid={...make(),open:d.previousGrid.open};
  save();
 }
 let g=d.grid||make(),calc;
 const previous=()=>!mini&&g===d.previousGrid;
 const format=x=>x.toLocaleString('ru-RU',{useGrouping:false,maximumFractionDigits:10});
 const cell=k=>document.getElementById('cell'+k);
 const current=()=>g.address;
 const item=()=>task.fields[g.field];
 const formula=()=>g.cells[current()]||'';
 const saveGrid=()=>{
  if(!previous())d.grid=g;
  d.grid.open=panel.open;save();
 };
 function row(r){
  return `<tr><th scope="row">${r}</th>${[...gridColumns].map(c=>{
   const k=c+r;
   return `<td><input type="text" aria-label="Ячейка ${k}" id="cell${k}" data-cell="${k}" autocomplete="off" spellcheck="false" maxlength="180"></td>`;
  }).join('')}</tr>`;
 }
 function paint(){
  calc=gridCalculate(g.cells,g.rows);
  for(const input of body.querySelectorAll('[data-cell]')){
   const k=input.dataset.cell,raw=g.cells[k]||'',r=calc(k),numeric=typeof r.value==='number';
   input.classList.toggle('numeric',numeric);
   input.classList.toggle('computed',raw.trim().startsWith('='));
   input.setAttribute('aria-invalid',!!r.error);
   input.classList.toggle('selected',k===current());
   input.title=r.error||raw;
   if(document.activeElement!==input)input.value=r.error?'Ошибка':numeric&&raw.trim().startsWith('=')?format(r.value):raw;
  }
  showResult();
 }
 function transferValue(){
  const {value}=calc(current());
  if(typeof value!=='number')return null;
  const x=value*(item().unit==='%'&&g.scale?100:1);
  if(!Number.isFinite(x)||Math.abs(x)>=1e10)return null;
  return String(Number(x.toFixed(item().digits))).replace('.',',');
 }
 function showResult(){
  const r=calc(current()),out=transferValue(),percentage=item().unit==='%';
  $('#gridRef').textContent=current();
  if(document.activeElement!==$('#gridFx'))$('#gridFx').value=formula();
  $('#gridValue').textContent=r.error||(typeof r.value==='number'?'= '+format(r.value):'');
  $('#gridValue').classList.toggle('bad',!!r.error);
  $('#gridPercent').hidden=!percentage;
  $('#gridSend').disabled=out===null;
  $('#gridSend').textContent=out===null?'В ответ':'В ответ '+out+' '+item().unit;
 }
 function edit(k,text){
  if(text)g.cells[k]=text;else delete g.cells[k];
  $('#gridStatus').textContent='';
  saveGrid();paint();
 }
 function build(){
  const switcher=!mini&&d.previousGrid?`<div class="gridTools">
   <span class="sm">${previous()?'Черновик по прежнему условию':'Таблица по текущему условию'}</span>
   <button type="button" class="link" id="gridSwitch">${previous()?'К текущей таблице':'Открыть прежний черновик'}</button>
   </div>`:'';
  body.innerHTML=`${switcher}<div class="gridTop"><b id="gridRef"></b><span aria-hidden="true">ƒx</span>
   <input id="gridFx" maxlength="180" spellcheck="false" autocomplete="off" aria-label="Значение или формула" placeholder="${mini?'=100*15%':'=B1+B2'}">
   <output id="gridValue"></output></div>
   <div class="gridScroll"><table aria-label="Расчёты для задачи"><colgroup><col><col><col><col><col></colgroup>
   <thead><tr><th></th><th scope="col">A${mini?'':' · Показатель'}</th><th scope="col">B${mini?'':' · Дано'}</th><th scope="col">C</th><th scope="col">D</th></tr></thead>
   <tbody>${Array.from({length:g.rows},(_,i)=>row(i+1)).join('')}</tbody></table></div>
   <div class="gridActions">
   ${task.fields.filter(f=>!f.options).length>1?`<select aria-label="Куда перенести результат" id="gridTarget">${task.fields.map((f,i)=>f.options?'':`<option value="${i}">${esc(f.name)}</option>`).join('')}</select>`:''}
   <label id="gridPercent"><input type="checkbox" id="gridScale"> Доля × 100</label>
   <button type="button" class="linebtn" id="gridSend"></button></div>
   <div class="gridTools"><button type="button" class="plain" id="gridMore">+ Строки</button>
   <button type="button" class="plain" id="gridNote">${mini?'В вопрос':'В ход решения'}</button>
   <button type="button" class="plain" id="gridReset">Сбросить</button></div>
   <div role="status" id="gridStatus" class="sm"></div>
   <details class="gridHelp"><summary>Как считать в таблице ${ic('down')}</summary>
   <p>${mini?'Введи числа в свободные ячейки.':'Столбец B содержит числа из условия. Название показателя в столбце A видно целиком при выборе ячейки.'} Начни формулу со знака =. Например, <code>=B1+B2</code> или <code>=СУММ(B1:B3)</code>. При вводе после знака действия нажми на ячейку, чтобы вставить её адрес.</p>
   <p>Работают +, −, *, /, ^, скобки и проценты. Дроби можно писать с запятой или точкой. Аргументы разделяй точкой с запятой. Доступны СУММ, СРЗНАЧ, МИН, МАКС, КОРЕНЬ, ABS, СТЕПЕНЬ, ОКРУГЛ и ЧПС. В <code>=ЧПС(10%;B2:B4)-B1</code> потоки начинаются с первого года.</p>
   <p>Enter завершает ввод, Tab переходит вправо. Можно вставить диапазон из Excel. Выбери результат и нажми «В ответ». Для доли 0,15 включи «Доля × 100», для числа 15 отключи. При изменении вычислений перенеси ответ заново.</p>
   <p>Таблица сохраняется на этом устройстве для текущего варианта. В журнал попадут только ответы и то, что ты добавишь в запись.</p></details>`;
  if(examMode){
   $('#gridNote').remove();
   $('.gridHelp').remove();
   $('#gridFx').placeholder='Ввод данных';
  }
  if($('#gridTarget')){
   $('#gridTarget').value=String(g.field);
   $('#gridTarget').onchange=e=>{g.field=Number(e.target.value);saveGrid();showResult()};
  }
  $('#gridScale').checked=g.scale;
  $('#gridScale').onchange=e=>{g.scale=e.target.checked;saveGrid();showResult()};
  $('#gridSend').onclick=()=>{
   const out=transferValue();if(out===null)return;
   const dest=mini?$('#quickValue'):$('[data-input="'+g.field+'"]');
   dest.value=out;dest.dispatchEvent(new Event('input',{bubbles:true}));
   dest.focus({preventScroll:true});dest.scrollIntoView({block:'nearest'});
  };
  $('#gridMore').disabled=g.rows>=gridLimit;
  $('#gridMore').onclick=()=>{
   const old=g.rows;
   while(g.rows<Math.min(old+4,gridLimit))$('#gridBody tbody').insertAdjacentHTML('beforeend',row(++g.rows));
   $('#gridMore').disabled=g.rows>=gridLimit;
   saveGrid();paint();cell('A'+(old+1)).focus();
  };
  if(!examMode)$('#gridNote').onclick=()=>{
   const note=$(mini?'#quickNote':'#note');
   if(!Object.values(g.cells).some(raw=>raw.trim().startsWith('='))){$('#gridStatus').textContent='Сначала введи формулу со знака =.';return}
   const rows=[];
   for(let r=1;r<=g.rows;r++){
    const parts=[];
    for(const c of gridColumns){
     const k=c+r,raw=g.cells[k];
     if(!raw)continue;
     const v=calc(k);
     parts.push(k+' '+raw+(raw.trim().startsWith('=')?' → '+(v.error||format(v.value)):''));
    }
    if(parts.length)rows.push(parts.join(' · '));
   }
   const text=rows.join('\n');
   if(!note.value.includes(text)){
    const next=[note.value,text].filter(Boolean).join('\n');
    if(next.length>note.maxLength){$('#gridStatus').textContent='Расчёты не помещаются в запись. Скопируй нужные строки вручную.';return}
    note.value=next;note.dispatchEvent(new Event('input',{bubbles:true}));
   }
   note.closest('details').open=true;note.focus();
  };
  if(switcher){
   $('#gridSwitch').onclick=()=>{
    g=previous()?d.grid:d.previousGrid;
    build();
    $('#gridSwitch').focus();
   };
   $('#gridReset').hidden=previous();
  }
  $('#gridReset').onclick=()=>{
   if(!confirm('Сбросить таблицу этого варианта? Ответы и записи сохранятся.'))return;
   g=make();saveGrid();build();
  };
  paint();
 }
 panel.ontoggle=()=>{
  if(!panel.isConnected)return;
  if(panel.open&&!body.childElementCount)build();
  saveGrid();
 };
 if(panel.open)build();
 let original='';
 body.addEventListener('focusin',e=>{
  const k=e.target.dataset.cell;
  if(!k&&e.target.id!=='gridFx')return;
  if(k){g.address=k;paint()}
  original=formula();e.target.value=original;e.target.select();
 });
 body.addEventListener('focusout',e=>{if(e.target.dataset.cell||e.target.id==='gridFx')paint()});
 body.oninput=e=>{
  const k=e.target.dataset.cell;
  if(!k&&e.target.id!=='gridFx')return;
  if(k)g.address=k;
  edit(current(),e.target.value);
 };
 body.onpointerdown=e=>{
  const active=document.activeElement,k=e.target.dataset.cell;
  if(!k||k===current()||!active||(!active.dataset.cell&&active.id!=='gridFx'))return;
  const left=active.value.slice(0,active.selectionStart);
  if(!left.startsWith('=')||!/[=+\-*/^(;:]\s*$/.test(left))return;
  e.preventDefault();active.setRangeText(k,active.selectionStart,active.selectionEnd,'end');
  active.dispatchEvent(new Event('input',{bubbles:true}));
 };
 body.onkeydown=e=>{
  const k=e.target.dataset.cell;
  if((!k&&e.target.id!=='gridFx')||e.isComposing)return;
  if(e.key==='Escape'||e.key==='Enter'){
   e.preventDefault();e.stopPropagation();
   if(e.key==='Escape')edit(current(),original);
   e.target.blur();return;
  }
  if(k&&['ArrowUp','ArrowDown'].includes(e.key)){
   const next=cell(k[0]+(+k.slice(1)+(e.key==='ArrowUp'?-1:1)));
   if(next){e.preventDefault();next.focus()}
  }
 };
 body.onpaste=e=>{
  const k=e.target.dataset.cell,text=e.clipboardData?.getData('text/plain')?.replace(/\r/g,'').replace(/\n$/,'');
  if(!k||!text||!/[\t\n]/.test(text))return;
  e.preventDefault();
  const x=gridColumns.indexOf(k[0]),y=+k.slice(1),lines=text.split('\n').map(l=>l.split('\t'));
  if(y+lines.length-1>gridLimit||lines.some(r=>x+r.length>4||r.some(v=>v.length>180))){
   $('#gridStatus').textContent='Диапазон не помещается. Доступно 4 столбца, 36 строк и 180 знаков в ячейке.';return;
  }
  lines.forEach((line,i)=>line.forEach((v,j)=>g.cells[gridColumns[x+j]+(i+y)]=v));
  g.rows=Math.max(g.rows,y+lines.length-1);g.address=k;saveGrid();build();
 };
}
