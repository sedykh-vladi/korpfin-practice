// The defaults are shared with the course. Only the local browser owns changes.
const sheetDefaults=formulas.filter(f=>f.chosen).map(f=>f.n);
const sheetIds=formulas.map(f=>f.n);
let sheetKey, sheetSelection, sheetUndo=null, sheetStored=true;
function readSheet(){
 try{
  const ids=JSON.parse(localStorage.getItem(sheetKey));
  sheetStored=true;
  if(Array.isArray(ids))return new Set(sheetIds.filter(n=>ids.includes(n)));
 }catch{sheetStored=false}
 return new Set(sheetDefaults);
}
function initSheet(){
 sheetKey=storage+'-selection-v1';
 sheetSelection=readSheet();
 window.addEventListener('storage',event=>{
  if(event.key!==sheetKey&&event.key!==null)return;
  sheetSelection=readSheet();sheetUndo=null;refreshSheet();
 });
}
function sheetLabel(on){
 return on?['В шпаргалке','Убрать']:['Не в шпаргалке','Добавить'];
}
function sheetButton(n){
 const on=sheetSelection.has(n),[status,action]=sheetLabel(on);
 return `<button type="button" class="sheet-picker" data-act="sheetToggle" data-n="${n}" aria-pressed="${on}" aria-label="№${n} · ${status} · ${action}"><span>${status}</span><b>${action}</b></button>`;
}
function sheetRefs(t){
 const refs=t.mainId?get(t.mainId).reading.refs:t.refs;
 const ids=[...new Set(refs)];
 return `<details class="sheet-refs" data-refs="${ids.join(',')}"><summary>Формулы по теме ${ic('down')}</summary><div></div></details>`;
}
// Keep long journals lightweight until a reader opens a specific calculation.
document.addEventListener('toggle',event=>{
 const d=event.target;
 if(!d.matches?.('.sheet-refs')||!d.open||d.lastElementChild.childElementCount)return;
 d.lastElementChild.innerHTML=d.dataset.refs.split(',').map(n=>formula(ff(+n))).join('');
},true);
function sheetCount(){
 const total=sheetSelection.size;
 const link=$('.sheet-link');
 if(!link)return;
 link.disabled=!total;
 link.querySelector('small').textContent=total?'Выбрано '+total+' из '+sheetIds.length+' · PDF':'Добавь хотя бы одну формулу';
 $('[data-f="my"]').textContent='В шпаргалке · '+total;
 $('[data-f="rest"]').textContent='Не в шпаргалке · '+(sheetIds.length-total);
 $('[data-act="sheetClear"]').disabled=!total;
 $('[data-act="sheetAll"]').disabled=total===sheetIds.length;
 $('[data-act="sheetReset"]').disabled=total===sheetDefaults.length&&sheetDefaults.every(n=>sheetSelection.has(n));
 $('[data-act="sheetUndo"]').hidden=!sheetUndo;
 $('#sheetInfo').textContent=(sheetStored?'Выбор сохраняется в этом браузере.':'Браузер запретил сохранение. Выбор действует до закрытия страницы.')+
  ' Поиск и фильтры не меняют состав PDF.';
}
function refreshSheet(){
 sheetCount();
 if($('#formulas')&&(filter==='my'||filter==='rest')){
  const focused=document.activeElement,rows=all('#formulas .sheet-picker');
  const i=rows.indexOf(focused);
  const expanded=all('#formulas .formula[open]').map(d=>+d.closest('.formula-row').dataset.n);
  showFormulas();
  all('#formulas .formula').forEach(d=>{d.open=expanded.includes(+d.closest('.formula-row').dataset.n)});
  if(i>=0){
   const next=all('#formulas .sheet-picker');
   (next[Math.min(i,next.length-1)]||$('.filters .active')).focus({preventScroll:true});
  }
  return;
 }
 for(const button of all('.sheet-picker')){
  const n=+button.dataset.n,on=sheetSelection.has(n);
  if(String(on)===button.getAttribute('aria-pressed'))continue;
  const [status,action]=sheetLabel(on);
  button.setAttribute('aria-pressed',String(on));
  button.setAttribute('aria-label','№'+n+' · '+status+' · '+action);
  button.firstElementChild.textContent=status;
  button.lastElementChild.textContent=action;
 }
}
function updateSheet(button){
 const act=button.dataset.act,n=+button.dataset.n;
 // Read the most recent selection before editing it in another tab.
 if(sheetStored)sheetSelection=readSheet();
 const previous=new Set(sheetSelection);
 let msg='Шпаргалка обновлена';
 if(act==='sheetToggle'){
  if(!sheetIds.includes(n))return;
  const was=button.getAttribute('aria-pressed')==='true';
  if(was)sheetSelection.delete(n);else sheetSelection.add(n);
  msg='№'+n+(was?' убрана из шпаргалки':' добавлена в шпаргалку');
 }else if(act==='sheetClear'){sheetSelection.clear();msg='Шпаргалка очищена'}
 else if(act==='sheetAll')sheetSelection=new Set(sheetIds);
 else if(act==='sheetReset'){sheetSelection=new Set(sheetDefaults);msg='Исходная подборка восстановлена'}
 else if(act==='sheetUndo'&&sheetUndo){sheetSelection=sheetUndo;msg='Изменение отменено'}
 else return;
 sheetUndo=act==='sheetUndo'?null:previous;
 try{
  localStorage.setItem(sheetKey,JSON.stringify([...sheetSelection]));sheetStored=true;
 }catch{sheetStored=false}
 refreshSheet();
 toast(sheetStored?msg+' · Выбрано '+sheetSelection.size:'Изменено до перезагрузки. Браузер запретил сохранение.');
}
function downloadSheet(){
 if(!sheetSelection.size)return;
 try{
  const items=formulas.filter(f=>sheetSelection.has(f.n));
  const data=createSheetPDF(items,sheetData,sheetFont);
  const url=URL.createObjectURL(new Blob([data],{type:'application/pdf'}));
  const link=document.createElement('a');
  link.href=url;link.download='КорпФин_А4_'+items.length+'.pdf';
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
 }catch(error){console.error(error);toast('Не удалось создать PDF. Выбор сохранён на странице.')}
}
