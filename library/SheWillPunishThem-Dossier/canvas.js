window.renderCanvas=function(host,id){
 const G=window.GRAPH, nodes=new Map(G.nodes.map(n=>[n[0],n])), ns="http://www.w3.org/2000/svg";
 let selected=nodes.has(id)?id:'hub', lane='all',zoom=1,dx=0,dy=0,didDrag=false;
 host.innerHTML=head('导演画布','从住所出发，每条线都会告诉你下一步读了什么、改了什么。')+'<div class="controls charttools"><label>系统 <select id="lane"><option value="all">全局</option>'+G.lanes.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select></label><label>节点 <select id="pick">'+G.nodes.map(n=>'<option value="'+n[0]+'">'+n[3]+'</option>').join('')+'</select></label><button id="zmout" aria-label="缩小">−</button><button id="zmin" aria-label="放大">＋</button><button id="fit">全图复位</button></div><div class="canvaswrap"><div class="chartbox"><svg tabindex="0" id="graph" viewBox="0 0 972 590" aria-label="四列系统图，可拖动或用筛选和节点菜单操作"><defs><pattern id="dots" x="0" y="0" width="21" height="21" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#6d776b" opacity=".36"/></pattern><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#b89d73"/></marker></defs><rect width="100%" height="100%" fill="url(#dots)"/><g id="plane"></g></svg><div class="hint">拖动空白处平移 · 点节点展开 · 金色线连接当前节点 · 虚线经过状态或事件判定 · 实线是操作和常规转场</div></div><aside class="card drawer" id="drawer" aria-live="polite"></aside></div>';
 const el=s=>host.querySelector(s), plane=el('#plane'),svg=el('svg');
 const pos=n=>[22+n[1]*242,56+n[2]*105];
 const color=['#9ac3b5','#d8998f','#b7bbd1','#d8bb80'];
 const item=(t,a,p=plane,txt='')=>{const e=document.createElementNS(ns,t);for(const [k,v] of Object.entries(a))e.setAttribute(k,v);if(txt)e.textContent=txt;p.append(e);return e};
 function redraw(){
 plane.replaceChildren();plane.setAttribute('transform','translate('+dx+' '+dy+') scale('+zoom+')');
 G.lanes.forEach((v,i)=>{item('text',{x:22+i*242,y:28,fill:color[i],'font-size':15,'font-weight':600},plane,v);item('line',{x1:22+i*242,y1:38,x2:213+i*242,y2:38,stroke:color[i],opacity:.35})});
 const adj=(a,b)=>a===selected||b===selected;
 [...G.edges].sort((a,b)=>Number(adj(a[0],a[1]))-Number(adj(b[0],b[1]))).forEach(([a,b,why],index)=>{
 const A=nodes.get(a),B=nodes.get(b);let[x,y]=pos(A),[X,Y]=pos(B);
 let d;if(A[1]===B[1] && Math.abs(A[2]-B[2])>1){const side=x+195+index%3*4;d='M'+(x+182)+' '+(y+36)+' L'+side+' '+(y+36)+' L'+side+' '+(Y+24)+' L'+(X+185)+' '+(Y+24)}else if(A[1]===B[1]){let yy=Y>y;let sx=x+43+(index%4)*20;d='M'+sx+' '+(y+(yy?65:0))+' L'+sx+' '+(Y+(yy?0:65))}
 else if(B[1]>A[1]){let sx=x+182,sy=y+36,ex=X-3,ey=Y+29; if(B[1]-A[1]===1)d='M'+sx+' '+sy+' C'+(sx+31)+' '+sy+' '+(ex-31)+' '+ey+' '+ex+' '+ey;
 else {let by=Math.max(y,Y)+80+(index%3)*5;d='M'+sx+' '+sy+' Q'+(sx+12)+' '+sy+' '+(sx+12)+' '+by+' L'+(ex-15)+' '+by+' Q'+(ex-12)+' '+ey+' '+ex+' '+ey}}
 else {let sx=x+20,sy=y+65,ex=X+152,ey=Y+68,by=Math.max(sy,ey)+11+(index%4)*5;d='M'+sx+' '+sy+' L'+sx+' '+by+' L'+ex+' '+by+' L'+ex+' '+ey}
 let highlight=adj(a,b);const path=item('path',{d,fill:'none',stroke:highlight?'#dfb471':'#748378','stroke-width':highlight?2.4:1.2,opacity:highlight?.99:.38,'stroke-dasharray':(a==='fort'&&b==='siege'||a==='map'&&['rescue','field'].includes(b)||b==='roster')?'6 4':'none','marker-end':'url(#arrow)'});item('title',{},path,A[3]+' → '+B[3]+' · '+why);
 });
 G.nodes.forEach(n=>{let[x,y]=pos(n),on=n[0]===selected;const g=item('g',{class:'node',role:'button',tabindex:'0','aria-label':n[3],opacity:lane==='all'||String(n[1])===lane||on?1:.26});item('rect',{x,y,width:182,height:65,rx:4,fill:on?'#45392f':'#22292a',stroke:on?'#ecca89':'#59615a','stroke-width':on?2.3:1},g);item('rect',{x:x+1,y:y+9,width:3,height:47,fill:color[n[1]]},g);item('text',{x:x+13,y:y+26,fill:'#efe7d8','font-size':18},g,n[3]);item('text',{x:x+13,y:y+49,fill:'#b7bfb8','font-size':13},g,n[4]);g.addEventListener('click',()=>{if(!didDrag)pick(n[0])});g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(n[0])}})});
 }
 function pick(k){selected=k;if(host.clientWidth<650){svg.setAttribute('viewBox','0 0 410 350');const [x,y]=pos(nodes.get(k));zoom=1;dx=205-(x+91);dy=168-(y+32)}el('#pick').value=k;history.replaceState(null,'','#canvas/'+k);const n=nodes.get(k),refs=n[7].split(',');let incoming=G.edges.filter(e=>e[1]===k),outgoing=G.edges.filter(e=>e[0]===k);
 const links=(edges,idx)=>edges.map(e=>'<button data-pick="'+e[idx]+'">'+nodes.get(e[idx])[3]+' · '+e[2]+'</button>').join('');
 const scenario=({hub:'sale',party:'minion',loadout:'sale',map:'visibility',camp:'pool',rescue:'rescue',roster:'rescue',fort:'siege',field:'field',growth:'visibility',loot:'pool',market:'sale',siege:'siege',palace:'nova',photo:'nova'})[k];
 el('#drawer').innerHTML='<span class="eyebrow">'+G.lanes[n[1]]+'</span><h2>'+n[3]+'</h2><p>'+n[5]+'</p><div class="strip">'+n[6]+'</div><h3>从哪里来</h3><div class="links">'+links(incoming,0)+'</div><h3 style="margin-top:16px">走向哪里</h3><div class="links">'+links(outgoing,1)+'</div><div class="actions"><a class="btn primary" href="#play/'+scenario+'">推演相关规则 →</a></div><p style="margin-top:15px">'+refs.map(r=>'<a class="pill" href="#evidence/'+r+'">'+r+'</a>').join('')+'</p>';
 if(['rescue','roster','hub'].includes(k))el('#drawer').insertAdjacentHTML('beforeend','<p><a href="#expedition">从整备到回宫，走这条远征 →</a></p>');
 const group=({hub:'buildings',party:'minions',loadout:'items',map:'scenes',camp:'magics',rescue:'companions',fort:'scenes',field:'items',growth:'magics',loot:'affixes',roster:'companions',market:'items',siege:'scenes',palace:'buildings',photo:'poses'})[k];
 const module=({hub:'palace',party:'companion',loadout:'equipment',map:'world',camp:'combat',rescue:'companion',fort:'world',field:'combat',growth:'combat',loot:'equipment',roster:'companion',market:'equipment',siege:'world',palace:'palace',photo:'presentation'})[k];
 const world=({hub:'home',map:'camp',camp:'camp',rescue:'rescue',fort:'city',field:'fieldarmy',roster:'rescue',siege:'siegearmy',palace:'home'})[k];
 el('#drawer').insertAdjacentHTML('beforeend','<div class="controls"><a class="pill" href="#assets/'+group+'">关联资产 ↗</a><a class="pill" href="#production/'+module+'">制作工作包 ↗</a>'+(world?'<a class="pill" href="#world/'+world+'">地点明细 ↗</a>':'')+'</div>');
 el('#drawer').querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>pick(b.dataset.pick));redraw();}
 el('#pick').onchange=e=>pick(e.target.value);el('#lane').onchange=e=>{lane=e.target.value;if(lane!=='all')pick(G.nodes.find(n=>String(n[1])===lane)[0]);else redraw()};
 function scale(f){let z=Math.max(.6,Math.min(3,zoom*f));const cx=svg.viewBox.baseVal.width/2,cy=svg.viewBox.baseVal.height/2;dx=cx-(cx-dx)*(z/zoom);dy=cy-(cy-dy)*(z/zoom);zoom=z;redraw()}
 el('#zmout').onclick=()=>scale(.8);el('#zmin').onclick=()=>scale(1.25);el('#fit').onclick=()=>{svg.setAttribute('viewBox','0 0 972 590');zoom=1;dx=dy=0;lane='all';el('#lane').value=lane;redraw()};
 let drag=null;function point(e){let p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}
 svg.onpointerdown=e=>{didDrag=false;if(e.target.closest('.node'))return;let p=point(e);drag=[p.x,p.y,dx,dy];svg.setPointerCapture(e.pointerId)};
 svg.onpointermove=e=>{if(!drag)return;let p=point(e);dx=drag[2]+p.x-drag[0];dy=drag[3]+p.y-drag[1];didDrag=true;redraw()};svg.onpointerup=svg.onpointercancel=()=>{drag=null};
 svg.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();scale(e.deltaY<0?1.15:.87)}},{passive:false});pick(selected);
};