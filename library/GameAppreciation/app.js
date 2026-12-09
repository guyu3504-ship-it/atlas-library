'use strict';
const KEY='game-appreciation-desk-v1';
const DIMS=[['visual','视觉与美术'],['play','玩法与决策'],['feel','操作手感'],['feedback','声音与反馈'],['onboarding','引导与可读性'],['finish','完成度与稳定性']];
const TEXTS=[['verdict','一句话判断'],['loop','核心循环与玩家决策'],['presentation','画面、声音与反馈'],['issues','问题与证据'],['takeaway','借鉴方法与验证']];
const STATUSES=['未开始','待玩','试玩中','已鉴赏'];
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=s=>{try{const u=new URL(s);return ['https:','http:'].includes(u.protocol)?u.href:null}catch{return null}};
function emptyState(){return {version:1,records:{},custom:[]}}
function cleanRecord(r){
 if(!r||typeof r!=='object'||Array.isArray(r))throw Error('鉴赏记录格式不正确');
 const o={status:STATUSES.includes(r.status)?r.status:'未开始',favorite:r.favorite===true};
 for(const [k] of TEXTS){if(r[k]!=null&&typeof r[k]!=='string')throw Error('笔记必须为文本');o[k]=String(r[k]??'').slice(0,50000)}
 o.minutes=r.minutes==null||r.minutes===''?'':String(r.minutes);
 if(o.minutes!==''&&(!Number.isFinite(Number(o.minutes))||Number(o.minutes)<0||Number(o.minutes)>100000))throw Error('试玩时长不合法');
 for(const [k] of DIMS){const n=Number(r[k]);o[k]=Number.isInteger(n)&&n>=1&&n<=5?String(n):''}
 o.updated=typeof r.updated==='string'?r.updated:'';return o;
}
function cleanGame(g){
 if(!g||typeof g.title!=='string'||!g.title.trim()||!safeUrl(g.url))throw Error('作品名称或地址不正确');
 if(typeof g.id!=='string'||!/^u-[a-zA-Z0-9-]{1,100}$/.test(g.id))throw Error('自收录作品编号不正确');
 return {id:g.id,title:g.title.slice(0,300),url:safeUrl(g.url),source:['Fable','Codex'].includes(g.source)?g.source:'自收录',summary:String(g.summary??'').slice(0,1000),origin:'手动收录'};
}
function validate(raw){
 if(!raw||raw.version!==1||!Array.isArray(raw.custom)||!raw.records||typeof raw.records!=='object'||Array.isArray(raw.records))throw Error('不是可识别的鉴赏台备份');
 if(raw.custom.length>3000||Object.keys(raw.records).length>10000)throw Error('备份条目过多');
 const out=emptyState();out.custom=raw.custom.map(cleanGame);
 if(new Set(out.custom.map(g=>g.id)).size!==out.custom.length)throw Error('自收录作品编号重复');
 for(const [id,r] of Object.entries(raw.records)){if(!/^[fcu]-[a-zA-Z0-9-]{1,180}$/.test(id))throw Error('作品编号不正确');out.records[id]=cleanRecord(r)}return out;
}
let state=emptyState(),storageReady=true,readFailed=false;
try{const raw=localStorage.getItem(KEY);if(raw)state=validate(JSON.parse(raw))}catch{storageReady=false;readFailed=true}
let view='all',source='all',selected=new Set(),current=null,toastTimer;
function all(){return [...CATALOG,...state.custom]}
function rec(id){return state.records[id]||{}}
function rating(r){const n=DIMS.map(([k])=>Number(r[k])).filter(n=>n>=1&&n<=5);return n.length?n.reduce((a,b)=>a+b,0)/n.length:null}
function say(msg){$('#toast').textContent=msg;$('#toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').hidden=true,4500)}
function persist(){
 if(readFailed){$('#storageState').textContent='原有本地数据无法读取；请先导出当前记录。为保护原数据，本次未写入。';return false}
 try{localStorage.setItem(KEY,JSON.stringify(state));storageReady=true;$('#storageState').textContent='记录已保存在当前浏览器；可导出备份。';return true}
 catch{storageReady=false;$('#storageState').textContent='浏览器存储不可用，请导出备份保存当前记录。';return false}
}
function recordUpdate(id,patch){state.records[id]={...rec(id),...patch,updated:new Date().toISOString()};return persist()}
function render(){
 const list=all(), q=$('#search').value.trim().toLocaleLowerCase();
 let visible=list.filter(g=>{
 const r=rec(g.id);const matchView=view==='all'||view==='favorites'&&r.favorite||view==='queue'&&['待玩','试玩中'].includes(r.status)||view==='reviewed'&&r.status==='已鉴赏';
 return matchView&&(source==='all'||g.source===source)&&(!q||[g.title,g.summary,g.source,...TEXTS.map(([k])=>r[k]||'')].join(' ').toLocaleLowerCase().includes(q));
 });
 if($('#sort').value==='rating')visible.sort((a,b)=>(rating(rec(b.id))??-1)-(rating(rec(a.id))??-1));
 if($('#sort').value==='title')visible.sort((a,b)=>a.title.localeCompare(b.title,'zh-CN'));
 const nr=list.filter(g=>rec(g.id).status==='已鉴赏').length,nf=list.filter(g=>rec(g.id).favorite).length,nq=list.filter(g=>['待玩','试玩中'].includes(rec(g.id).status)).length;
 $('#total').textContent=list.length;$('#reviewed').textContent=nr;$('#favorites').textContent=nf;
 $('#navTotal').textContent=list.length;$('#navReviewed').textContent=nr;$('#navFav').textContent=nf;$('#navQueue').textContent=nq;
 const names={all:'全部作品',favorites:'我的收藏',queue:'待玩清单',reviewed:'已鉴赏'};
 $('#results').textContent=names[view]+' · '+visible.length+' / '+list.length+' 个条目';
 $('#grid').innerHTML=visible.length?visible.map(g=>{
 const r=rec(g.id),score=rating(r), sclass=g.source==='Codex'?'codex':g.source==='Fable'?'':'custom';
 return '<article class="card"><div class="cardtop"><span class="badge '+sclass+'">'+esc(g.source.toUpperCase())+'</span><button class="fav '+(r.favorite?'on':'')+'" aria-pressed="'+!!r.favorite+'" aria-label="'+(r.favorite?'取消收藏 ':'收藏 ')+esc(g.title)+'" data-fav="'+g.id+'">'+(r.favorite?'★':'☆')+'</button></div><h2>'+esc(g.title)+'</h2><p class="summary">'+esc(r.verdict||g.summary||'打开作品页，开始一次有目标的试玩。')+'</p><div class="meta"><span>'+esc(r.status||'未开始')+'</span><span>'+esc(g.origin)+'</span><span>'+(score===null?'尚未评分':score.toFixed(1)+' / 5 · '+DIMS.filter(([k])=>r[k]).length+' 项')+'</span></div><div class="cardbottom"><a class="btn" target="_blank" rel="noopener noreferrer" href="'+esc(g.url)+'">打开作品页</a><button data-review="'+g.id+'">鉴赏笔记</button></div><label class="comparecheck"><input type="checkbox" data-compare="'+g.id+'" '+(selected.has(g.id)?'checked':'')+'>加入对比</label></article>'
 }).join(''):'<div class="empty">没有符合条件的作品。试试切换来源、视图或搜索关键词。</div>';
 $('#compareBar').hidden=selected.size===0;$('#compareCount').textContent='已选 '+selected.size+' / 4 个作品';$('#compareBtn').disabled=selected.size<2;
}
function openReview(id){
 const g=all().find(g=>g.id===id);if(!g)return;current=id;
 $('#reviewTitle').textContent=g.title;$('#reviewSource').textContent=g.source+' · '+g.origin;$('#reviewLink').href=g.url;
 const form=$('#reviewForm'),r=rec(id);
 for(const el of form.elements)if(el.name)el.value=r[el.name]??(el.name==='status'?'未开始':'');
 $('#saveState').textContent='修改后自动保存';$('#reviewDialog').showModal();
}
function saveReview(){
 if(!current)return;const form=$('#reviewForm');
 if(!form.checkValidity()){form.reportValidity();return}
 const r=Object.fromEntries(new FormData(form).entries());const ok=recordUpdate(current,r);
 $('#saveState').textContent=ok?'已自动保存':'尚未写入，请导出备份';render();
}
function compare(){
 const games=all().filter(g=>selected.has(g.id));if(games.length<2)return;
 const rows=[['来源',g=>g.source],['进度',g=>rec(g.id).status||'未开始'],['试玩时长',g=>rec(g.id).minutes?rec(g.id).minutes+' 分钟':'未记录'],...DIMS.map(([k,label])=>[label,g=>rec(g.id)[k]?rec(g.id)[k]+' / 5':'未评估']),['已评分维度均分',g=>{const r=rating(rec(g.id));return r===null?'未评分':r.toFixed(1)+' / 5'}],...TEXTS.map(([k,l])=>[l,g=>rec(g.id)[k]||'未记录'])];
 $('#compareTable').innerHTML='<table><thead><tr><th>观察维度</th>'+games.map(g=>'<th>'+esc(g.title)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(([label,fn])=>'<tr><td>'+label+'</td>'+games.map(g=>'<td>'+esc(fn(g))+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 $('#compareDialog').showModal();
}
function download(name,text,type){const u=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function exportMd(){
 const games=all().filter(g=>{const r=rec(g.id);return r.status&&r.status!=='未开始'||r.favorite||TEXTS.some(([k])=>r[k])||rating(r)!==null});
 let text='# 游戏鉴赏笔记\n\n导出时间：'+new Date().toLocaleString('zh-CN')+'\n\n';
 for(const g of games){const r=rec(g.id);text+='## '+g.title+'\n\n来源：'+g.source+' / '+g.origin+'\n\n作品地址：'+g.url+'\n\n状态：'+(r.status||'未开始')+'；时长：'+(r.minutes||'未记录')+' 分钟\n\n';text+=DIMS.map(([k,l])=>'- '+l+'：'+(r[k]?r[k]+' / 5':'未评估')).join('\n')+'\n\n';for(const [k,l] of TEXTS)text+='### '+l+'\n\n'+(r[k]||'未记录')+'\n\n'}
 if(!games.length)text+='尚无鉴赏记录。打开作品的“鉴赏笔记”开始记录。\n';
 download('游戏鉴赏笔记-'+new Date().toISOString().slice(0,10)+'.md','\ufeff'+text,'text/markdown;charset=utf-8');say('鉴赏笔记已导出');
}
$('#scores').innerHTML=DIMS.map(([k,l])=>'<label>'+l+'<select name="'+k+'"><option value="">未评估</option><option value="1">1 · 明显不足</option><option value="2">2 · 较弱</option><option value="3">3 · 达到预期</option><option value="4">4 · 表现优秀</option><option value="5">5 · 很值得研究</option></select></label>').join('');
$$('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;$$('[data-view]').forEach(x=>x.classList.toggle('active',x===b));render()});
$$('[data-source]').forEach(b=>b.onclick=()=>{source=b.dataset.source;$$('[data-source]').forEach(x=>x.classList.toggle('active',x===b));render()});
$('#search').oninput=render;$('#sort').onchange=render;
$('#grid').onclick=e=>{const f=e.target.closest('[data-fav]'),r=e.target.closest('[data-review]');if(f){recordUpdate(f.dataset.fav,{favorite:!rec(f.dataset.fav).favorite});render()}if(r)openReview(r.dataset.review)};
$('#grid').onchange=e=>{const el=e.target;if(!el.dataset.compare)return;const id=el.dataset.compare;if(el.checked){if(selected.size>=4){el.checked=false;say('一次最多对比 4 个作品');return}selected.add(id)}else selected.delete(id);render()};
$('#reviewForm').addEventListener('input',saveReview);$('#reviewForm').addEventListener('change',saveReview);$('#reviewForm').onsubmit=e=>e.preventDefault();
$('#queueCurrent').onclick=()=>{$('#reviewForm').elements.status.value='待玩';saveReview()};
$('#finishCurrent').onclick=()=>{$('#reviewForm').elements.status.value='已鉴赏';saveReview()};
$$('[data-close]').forEach(b=>b.onclick=()=>$('#'+b.dataset.close).close());
$('#reviewDialog').addEventListener('close',()=>current=null);
$('#compareBtn').onclick=compare;$('#clearCompare').onclick=()=>{selected.clear();render()};
$('#sourcesBtn').onclick=()=>$('#sourcesDialog').showModal();
$('#addBtn').onclick=()=>$('#addDialog').showModal();
$('#addForm').onsubmit=e=>{e.preventDefault();const form=e.target;const data=Object.fromEntries(new FormData(form));if(!safeUrl(data.url)){say('请输入有效的 HTTPS 或 HTTP 地址');return}
 const existing=all().find(g=>g.url===safeUrl(data.url));if(existing){say('这个地址已经收录：'+existing.title);return}
 const game=cleanGame({...data,id:'u-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8)});
 state.custom.push(game);recordUpdate(game.id,{status:'待玩'});$('#addDialog').close();form.reset();render();say('作品已收录到待玩清单');
};
$('#exportJson').onclick=()=>{download('游戏鉴赏台备份-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify({...state,exported:new Date().toISOString()},null,2),'application/json');say('备份已导出，可用于迁移浏览器和恢复记录')};
$('#exportMd').onclick=exportMd;$('#importBtn').onclick=()=>$('#importFile').click();
$('#importFile').onchange=async e=>{const file=e.target.files[0];if(!file)return;
 try{if(file.size>5*1024*1024)throw Error('备份超过 5 MB');const incoming=validate(JSON.parse(await file.text()));
 const combined=new Map(state.custom.map(g=>[g.id,g]));for(const g of incoming.custom)combined.set(g.id,g);
 const merged=validate({version:1,custom:[...combined.values()],records:{...state.records,...incoming.records}});
 state=merged;persist();render();say(storageReady?'备份已合并':'已导入内存，请导出备份保存');
 }catch(err){say('导入失败：'+err.message)}finally{e.target.value=''}
};
if(!storageReady)$('#storageState').textContent='本地记录读取失败。为保护原数据，请导出备份；本次修改暂存在内存。';
render();
