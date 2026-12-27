// Standalone A4 export. The embedded DejaVu Sans subset includes its licence.
// Each byte from 32 maps to the matching glyph in font.chars and ToUnicode.
function createSheetPDF(items,source,font){
 if(!items.length)throw Error('Пустая подборка');
 const {chars,widths}=font;
 const selected=new Map(items.map(f=>[f.n,f]));
 const sections=source.groups.map(([name,ids],i)=>({
  name,ids:ids.filter(n=>selected.has(n)),note:source.notes[i]
 })).filter(g=>g.ids.length);
 if(sections.flatMap(g=>g.ids).length!==items.length)throw Error('Неполная подборка');
 const W=841.89,H=595.28,pad=19,gap=15,top=46,limit=H-24-top;
 const cols=Math.min(sections.length,items.length<=5?1:items.length<=21?2:3);
 const width=(W-pad*2-gap*(cols-1))/cols;
 const ink='0.065 0.13 0.23',blue='0.12 0.29 0.62',gray='0.22 0.29 0.39',light='0.916 0.946 0.984';
 const ops=[],cache=new Map();
 const fmt=x=>String(Math.round(x*100)/100);
 function encode(s){
  if(cache.has(s))return cache.get(s);
  let hex='',em=0;
  for(const ch of s){
   const j=chars.indexOf(ch);
   if(j<0)throw Error('Нет знака '+ch);
   hex+=(32+j).toString(16).padStart(2,'0');em+=widths[j];
  }
  const r={hex,w:em/1000};cache.set(s,r);return r;
 }
 function text(s,x,y,size,color=ink,strong=false,space=Infinity){
  const r=encode(s),scale=Math.min(100,space/(r.w*size)*100);
  if(!s)return;
  ops.push(`BT ${color} rg ${strong?color+' RG '+fmt(size*.024)+' w 2':'0'} Tr /F ${fmt(size)} Tf ${fmt(scale)} Tz 1 0 0 1 ${fmt(x)} ${fmt(H-y)} Tm <${r.hex}> Tj ET`);
 }
 function rect(x,y,w,h,color){ops.push(`${color} rg ${fmt(x)} ${fmt(H-y-h)} ${fmt(w)} ${fmt(h)} re f`)}
 function rich(s){
  const runs=[];
  for(const part of s.split(/([_^]\{[^{}]*\})/g).filter(Boolean)){
   const shift=part.startsWith('_{')?.22:part.startsWith('^{')?-.41:0;
   const content=shift?part.slice(2,-1):part;
   const ratio=shift?.73:1;
   runs.push({content,ratio,shift,em:encode(content).w*ratio});
  }
  return runs;
 }
 const measure=s=>rich(s).reduce((a,r)=>a+r.em,0);
 function equation(s,x,y,size,space,color=ink,strong=false){
  const runs=rich(s),em=runs.reduce((a,r)=>a+r.em,0),factor=Math.min(1,space/(em*size));
  for(const r of runs){
   const w=r.em*size*factor;
   text(r.content,x,y+size*r.shift,size*r.ratio,color,strong,w||space);
   x+=w;
  }
 }
 function wrap(s,size){
  const out=[];let line='';
  for(const word of s.replaceAll('*','').replace(/\s+/g,' ').split(' ')){
   const next=line?line+' '+word:word;
   if(line&&measure(next)*size>width-4){out.push(line);line=word}else line=next;
  }
  if(line)out.push(line);
  return out;
 }
 function layout(size,detail){
  const legend=size*(detail?.84:.835),line=legend*1.24,head=size*1.67,row=size*1.36;
  const blocks=sections.map(g=>{
   const parts=g.ids.map(n=>{
    const f=selected.get(n),[math,name]=source.rows[n];
    const label=detail?f.title:name;
    const desc=detail?wrap(f.legend,legend):[];
    const stack=detail&&measure(math)*size+encode(label).w*legend+size*5>width;
    return {n,math,label,desc,stack,h:row+(stack?line:0)+desc.length*line+(detail?size*.72:0)};
   });
   const notes=detail?[]:wrap(g.note,legend);
   return {g,parts,notes,h:head+parts.reduce((s,p)=>s+p.h,0)+notes.length*line+size*1.33};
  });
  // Balance intact topics across columns without breaking a formula from its key.
  let previous=[{height:0,list:[]}];
  for(let col=0;col<cols;col++){
   const next=[];
   for(let i=col;i<blocks.length;i++){
    let h=0;
    for(let j=i;j<blocks.length;j++){
     h+=blocks[j].h;if(!previous[i])continue;
     const height=Math.max(previous[i].height,h);
     if(!next[j+1]||height<next[j+1].height)next[j+1]={height,list:[...previous[i].list,blocks.slice(i,j+1)]};
    }
   }
   previous=next;
  }
  return {...previous[blocks.length],size,legend,line,head,row};
 }
 function fit(detail){
  let low=3,high=cols===1?17:cols===2?13:10.8;
  for(let i=0;i<10;i++){
   const m=(low+high)/2;
   if(layout(m,detail).height<=limit)low=m;else high=m;
  }
  return layout(low,detail);
 }
 let plan=items.length<=36?fit(true):null;
 if(!plan||plan.size<8.5)plan=fit(false);
 const {list,size,legend,line,head,row}=plan;
 if(plan.height>limit)throw Error('Не удалось разместить все формулы');
 text('КОРПФИН',pad,29,10.5,blue,true);
 text('Моя шпаргалка',91,30,17,ink,true);
 const tally='ВЫБРАНО ФОРМУЛ   /   '+items.length;
 text(tally,W-pad-encode(tally).w*9,29,9,blue,true);
 rect(pad,37,W-2*pad,.8,blue);
 list.forEach((blocks,c)=>{
  const x=pad+c*(width+gap);let y=top;
  if(c)rect(x-gap/2,top,.55,limit-3,'0.81 0.85 0.91');
  for(const b of blocks){
   rect(x,y,width,head-.7,light);rect(x,y,2,head-.7,blue);
   text(b.g.name,x+6,y+head*.69,size,blue,true,width-10);y+=head+size*.22;
   for(const p of b.parts){
    const base=y+size,indent=size*2.85;
    text('№'+p.n,x+1,base,size*.74,blue,true,indent-2);
    const labelWidth=p.stack?0:Math.min(width*.38,encode(p.label).w*legend);
    equation(p.math,x+indent,base,size,width-indent-labelWidth-size*.85,ink,true);
    if(p.stack)text(p.label,x+1,base+line,legend,blue,true,width-3);
    else text(p.label,x+width-1-labelWidth,base,legend,gray,false,labelWidth);
    p.desc.forEach((s,j)=>equation(s,x+1,base+line*(j+1+Number(p.stack)),legend,width-3,gray));
    y+=p.h;
   }
   b.notes.forEach((s,j)=>equation(s,x+1,y+line*(j+1),legend,width-3,gray));
   y+=b.notes.length*line+size*1.11;
  }
 });
 rect(pad,H-24,W-2*pad,.65,blue);
 text('Δ — конец минус начало.   t — ставка налога.   ∑ — сумма.   Ставки в долях единицы, 12% = 0,12.',pad,H-10,7.5,gray);
 const footer='Номера совпадают со справочником';
 text(footer,W-pad-encode(footer).w*7.5,H-10,7.5,blue);
 const stream=(s,extra='')=>'<< /Length '+s.length+' '+extra+' >>\nstream\n'+s+'\nendstream';
 const raw=atob(font.font),end=31+chars.length,unicode=[
  '/CIDInit /ProcSet findresource begin 12 dict begin begincmap',
  '/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def',
  '/CMapName /SheetUTF def /CMapType 2 def',
  '1 begincodespacerange <00> <ff> endcodespacerange'
 ];
 for(let start=0;start<chars.length;start+=90){
  const part=chars.slice(start,start+90);
  unicode.push(part.length+' beginbfchar');
  for(let i=0;i<part.length;i++)unicode.push('<'+(32+start+i).toString(16)+'> <'+part.charCodeAt(i).toString(16).padStart(4,'0')+'>');
  unicode.push('endbfchar');
 }
 unicode.push('endcmap CMapName currentdict /CMap defineresource pop end end');
 const objects=[
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Count 1 /Kids [3 0 R] >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /Font << /F 5 0 R >> >> /Contents 4 0 R >>',
  stream(ops.join('\n')),
  '<< /Type /Font /Subtype /TrueType /BaseFont /KORPFA+DejaVuSans /FirstChar 32 /LastChar '+end+' /Widths ['+widths.join(' ')+'] /FontDescriptor 6 0 R /ToUnicode 8 0 R >>',
  '<< /Type /FontDescriptor /FontName /KORPFA+DejaVuSans /Flags 4 /FontBBox [-1021 -463 1794 1233] /ItalicAngle 0 /Ascent 760 /Descent -240 /CapHeight 760 /StemV 80 /FontFile2 7 0 R >>',
  stream(raw,'/Length1 '+raw.length),stream(unicode.join('\n'))
 ];
 let data='%PDF-1.4\n%\xe2\xe3\xcf\xd3\n',xref='xref\n0 '+(objects.length+1)+'\n0000000000 65535 f \n';
 objects.forEach((obj,i)=>{
  xref+=String(data.length).padStart(10,'0')+' 00000 n \n';
  data+=(i+1)+' 0 obj\n'+obj+'\nendobj\n';
 });
 data+=xref+'trailer\n<< /Size '+(objects.length+1)+' /Root 1 0 R >>\nstartxref\n'+data.length+'\n%%EOF\n';
 return Uint8Array.from(data,ch=>ch.charCodeAt(0));
}
