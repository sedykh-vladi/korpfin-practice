const headers={'cache-control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
function json(obj,status=200){return Response.json(obj,{status,headers})}
export default {async fetch(req,env){
 const url=new URL(req.url);
 const student=req.headers.get('oai-authenticated-user-id');
 if(url.pathname==='/favicon.ico')return new Response(null,{status:204});
 if(url.pathname==='/'||url.pathname==='/index.html'){
  const scope=student?encodeURIComponent(student).replace(/'/g,'%27'):'guest';
  return new Response(page.replace('__SCOPE__',()=>scope),{headers:{...headers,'content-type':'text/html; charset=utf-8'}});
 }
 if(url.pathname==='/selected-a4.pdf'){
  if(!student)return new Response(null,{status:401,headers});
  if(!['GET','HEAD'].includes(req.method))return new Response(null,{status:405,headers:{...headers,allow:'GET, HEAD'}});
  const body=req.method==='HEAD'?null:Uint8Array.from(atob(sheet),ch=>ch.charCodeAt(0));
  return new Response(body,{headers:{...headers,'content-type':'application/pdf',
   'content-disposition':`attachment; filename="KorpFin-A4.pdf"; filename*=UTF-8''${encodeURIComponent('Мой_выбор_А4.pdf')}`}});
 }
 if(url.pathname!=='/api/journal')return json({error:'Not found'},404);
 if(!student)return json({error:'Sign in'},401);
 try{
  if(req.method==='GET'){
    const {results}=await env.DB.prepare('SELECT submitted FROM journal WHERE student=? ORDER BY created_at DESC, event_id DESC LIMIT 1500').bind(student).all();
    return json(results.map(r=>JSON.parse(r.submitted)).reverse());
  }
  if(req.method!=='POST')return json({},405);
  if(!req.headers.get('content-type')?.startsWith('application/json')||req.headers.get('X-Study')!=='korpfin'||(req.headers.has('origin')&&req.headers.get('origin')!==url.origin))return json({},403);
  const text=await req.text();if(text.length>10000)return json({},413);
  let e;try{e=JSON.parse(text)}catch{return json({},400)}
  const t=course.find(x=>x.id===e?.id)||course.find(x=>x.mini.id===e?.id)?.mini||course.flatMap(x=>x.extras).find(x=>x.id===e?.id);
  if(!t||!Number.isInteger(e.v)||e.v<0||e.v>=t.variants.length||!['check','note','show'].includes(e.type)||
    typeof e.key!=='string'||!/^[a-z0-9-]{12,70}$/.test(e.key)||typeof e.at!=='string'||isNaN(Date.parse(e.at))||
    typeof e.note!=='string'||e.note.length>1600||!Array.isArray(e.values)||e.values.length!==t.variants[e.v].fields.length||
    !e.values.every(x=>typeof x==='string'&&x.length<=40)||typeof e.hint!=='boolean'||(e.type==='check'&&grade(t,e.v,e.values).includes(null)))return json({},400);
  const {key,id,v,type,values,note,hint}=e;
  const item={key,id,v,type,values,note,hint,at:new Date(e.at).toISOString()};
  await env.DB.prepare('INSERT INTO journal(event_id,student,created_at,task,topic,variant,action,answer,expected,result,hint,reasoning,submitted) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(event_id) DO NOTHING')
   .bind(student+'|'+key,student,item.at,id,t.title,v+1,type,output(t,v,values),output(t,v,[],true),statusOf(item,t),hint?1:0,note,JSON.stringify(item)).run();
  return json({key});
 }catch{return json({error:'Could not sync'},503)}
}};
