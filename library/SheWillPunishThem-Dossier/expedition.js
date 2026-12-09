(function expeditionApp(){
'use strict';
let session=[];
const safe=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function test(condition,state){
 if(condition==='always')return true;
 if(condition.eq){const [key,value]=condition.eq;return Object.hasOwn(state,key)&&state[key]===value}
 if(condition.all)return condition.all.every(c=>test(c,state));
 if(condition.any)return condition.any.some(c=>test(c,state));
 return false;
}
window.renderExpedition=function(host){
 const model=window.EXPEDITION_MODEL;
 if(!model){host.innerHTML='<p>缺少远征清单，请核对同目录 data/expedition-model.js。</p>';return}
 const nodes=new Map(model.nodes.map(n=>[n.id,n])),edges=new Map(model.edges.map(e=>[e.id,e])),assetById=new Map(model.assets.map(a=>[a.id,a]));
 const initial=()=>({node:model.chapters[0].entries[0],state:{...model.initial},via:null});
 const apply=(head,edge)=>{
   if(edge.from!==head.node||!test(edge.guard??edge.condition,head.state))return null;
   return {node:edge.to,state:{...head.state,...edge.sets},via:edge.id};
 };
 const replay=w=>{
   const history=[initial()];
   for(const id of w.edge_ids){const next=apply(history[history.length-1],edges.get(id));if(!next)return [];history.push(next)}
   return history;
 };
 const last=arr=>arr[arr.length-1];
 const labelState=(key,v)=>{
   if(key==='mirena')return v?'Kira、Mirena':'Kira';
   if(key==='prisoner')return v?'指向 Mirena':'已清空';
   if(key==='targetVisible')return v===null?'下次打开时刷新':v?'可见':'隐藏';
   if(key==='combat')return v?'已入场':'尚未入场';
   return v?'已结算':'无结算';
 };
 const names={mirena:'当前队伍',prisoner:'地点囚犯',targetVisible:'营救图标',combat:'本次战斗',settled:'战后结算'};
 if(!session.length)session=[initial()];
 const choices=w=>w.id==='got'?'营救':'暂缓';
 const traces=model.witnesses.map(w=>({w,trace:replay(w)}));
 const cases=traces.map(({w,trace})=>`<article><small>${safe(w.id==='got'?'见证 A':'见证 B')}</small><b>${safe(w.name.split(' · ')[1]||w.name)}</b><p>${safe(labelState('mirena',last(trace).state.mirena))} 在队 · 图标${safe(labelState('targetVisible',last(trace).state.targetVisible))} · ${safe(labelState('settled',last(trace).state.settled))}</p><button type="button" data-witness="${safe(w.id)}">走到${choices(w)}结果</button></article>`).join('');
 const dev='https://store.steampowered.com/news/app/1213740/view/4093189347060585489';
 const renderEvidence=e=>e.includes(dev)?`${safe(e.replace(dev,''))}<a href="${dev}" target="_blank" rel="noopener">开发者营救说明 ↗</a>`:safe(e);
 host.innerHTML=`<style>
 .ex-run{max-width:1170px;margin:auto;line-height:1.65;--ex-stroke:#8c756750;--ex-mark:#d8aa80;--ex-surface:#251e26}.ex-run a{color:inherit}.ex-top{display:flex;gap:1rem 2rem;align-items:baseline;justify-content:space-between;flex-wrap:wrap}.ex-run h2,.ex-run h3,.ex-run p{margin:.3rem 0 .75rem}.ex-run h2{font-size:clamp(1.65rem,3.4vw,2.9rem);line-height:1.14}.ex-place{color:var(--ex-mark);font-size:.78rem;letter-spacing:.13em}.ex-route{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem .7rem;margin:.9rem 0 1.05rem;font-size:.86rem}.ex-route span:not(:last-child)::after{content:'→';margin-left:.6rem;color:var(--ex-mark)}.ex-stage{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(215px,.85fr);gap:.85rem}.ex-scene,.ex-ledger,.ex-witness article,.ex-details{border:1px solid var(--ex-stroke);border-radius:.55rem;padding:clamp(.8rem,2vw,1.25rem)}.ex-scene{border-left:3px solid var(--ex-mark);background:linear-gradient(120deg,#32232b66,transparent)}.ex-scene h3{font-size:clamp(1.35rem,3vw,2rem);line-height:1.28}.ex-actions,.ex-controls,.ex-links{display:flex;flex-wrap:wrap;gap:.5rem .8rem;margin-top:.75rem}.ex-run button,.ex-links a,.ex-top>a{font:inherit;color:inherit;border:1px solid #ab8e7566;border-radius:.43rem;background:transparent;padding:.38rem .73rem;cursor:pointer;text-decoration:none}.ex-run button:hover,.ex-run a:hover{border-color:var(--ex-mark)}.ex-run button:disabled{opacity:.45;cursor:default}.ex-run .ex-primary{background:#c89d76;color:#181516;font-weight:700}.ex-options{display:flex;flex-wrap:wrap;gap:.7rem}.ex-run .ex-option{padding:.7rem .9rem;text-align:left;flex:1 1 180px}.ex-option small,.ex-witness small{display:block;letter-spacing:.08em}.ex-ledger dl{margin:0}.ex-ledger dl>div{display:grid;grid-template-columns:minmax(6rem,.85fr) minmax(0,1.15fr);gap:.3rem;border-bottom:1px solid var(--ex-stroke);padding:.25rem 0}.ex-ledger dt,.ex-ledger dd{margin:0}.ex-ledger dd{font-weight:650}.ex-change{color:var(--ex-mark)}.ex-history{margin:.5rem 0;padding-left:1.4rem}.ex-history li{padding:.1rem 0}.ex-history button{padding:.08rem .35rem;border:0;text-decoration:underline}.ex-witness{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.7rem}.ex-witness b{display:block}.ex-details{margin:.8rem 0}.ex-details summary{cursor:pointer;font-weight:650}.ex-run h3:focus{outline:none}.ex-run button:focus-visible,.ex-run a:focus-visible,.ex-details summary:focus-visible{outline:2px solid var(--ex-mark);outline-offset:3px}.ex-links{font-size:.9rem}.ex-run .ex-note{font-size:.88rem;color:inherit;opacity:.84}.ex-run ul{padding-left:1.25rem}.ex-run .ex-rule{padding:.48rem .65rem;border-left:2px solid #a9846d80}.ex-details li{overflow-wrap:anywhere}@media(max-width:760px){.ex-stage,.ex-witness{grid-template-columns:1fr}.ex-ledger dl>div{grid-template-columns:6.5rem 1fr}.ex-run button{min-height:42px}}
 </style><article class="ex-run"><div class="ex-top"><div><div class="ex-place">纸面远征 · 牺牲墓穴</div><h2>${safe(model.title)}</h2></div><a href="#canvas/rescue">回导演画布 ↗</a></div>
 <p>带上 Kira 从宫殿出发。选一次是否营救 Mirena，回到同一座宫殿，再开地图查看后果。</p><div class="ex-route" aria-label="远征结构"><span>宫殿整备</span><span>地图决策</span><span>营救或暂缓</span><span>回宫合流</span><span>地图刷新</span></div>
 <div data-current></div><details class="ex-details"><summary>对照两条已核验的路线</summary><p>下面的按钮会从同一人工起点重走全部步骤。抵达结果后仍可逐步回退。</p><div class="ex-witness">${cases}</div></details>
 <details class="ex-details"><summary>核验记录与覆盖范围</summary><p>${safe(model.scope)}</p>
 <p>结构审计检查了 1 个片段、9 个节点、9 条边、2 个观察终点与 3 项具名资产。忽略条件时 9/9 节点可达，结构错误为 0。独立的全作节点、边、终点和资产分母均未知，审计保留这 4 个缺口。</p>
 <p>技能见证回放器在本机对两条路线逐步验证条件、状态写入和最终可见性，2/2 通过，共覆盖此清单全部 9 条边。这里核验的是纸面状态；这两条完整远征未经原作实机逐步回放。</p>
 <div class="ex-links"><a href="../../notes/evidence.html">路线清单 JSON</a><a href="../../notes/evidence.html">结构审计报告</a><a href="../../notes/evidence.html">逐步状态见证</a></div></details></article>`;
 const outer=host.querySelector('.ex-run'),target=outer.querySelector('[data-current]');
 function render(focus=false){
   const head=last(session),n=nodes.get(head.node),prior=session.length>1?session[session.length-2].state:null;
   const opts=model.edges.filter(e=>e.from===head.node&&test(e.guard??e.condition,head.state));
   const fork=session.findIndex(s=>s.node==='choose'),links=n.assets.map(id=>assetById.get(id)).filter(Boolean);
   const showChoices=n.id==='choose';
   const actions=opts.map((e,i)=>`<button type="button" class="${showChoices?'ex-option':i===0?'ex-primary':''}" data-go="${safe(e.id)}">${showChoices?`<small>${i===0?'路线 A':'路线 B'}</small>`:''}<b>${safe(e.label)}</b></button>`).join('');
   target.innerHTML=`<div class="ex-stage"><section class="ex-scene"><div class="ex-place">第 ${session.length} 步 · ${safe(n.stage)}</div><h3 tabindex="-1">${safe(n.title)}</h3><p>${safe(n.body)}</p><p class="ex-rule">${safe(n.read)}</p>
   ${actions?`<div class="${showChoices?'ex-options':'ex-actions'}">${actions}</div>`:`<p><b>本条路线已走完。</b> 回到地图分岔，可以对照另一条结果。</p>`}
   <div class="ex-controls"><button type="button" data-cmd="back"${session.length===1?' disabled':''}>回退一步</button><button type="button" data-cmd="fork"${fork<0||fork===session.length-1?' disabled':''}>回到分岔</button><button type="button" data-cmd="reset"${session.length===1?' disabled':''}>从头重来</button></div></section>
   <aside class="ex-ledger"><h3>当前状态</h3><dl>${Object.entries(names).map(([k,label])=>`<div><dt>${safe(label)}</dt><dd class="${prior&&prior[k]!==head.state[k]?'ex-change':''}">${safe(labelState(k,head.state[k]))}</dd></div>`).join('')}</dl><p class="ex-note">人工固定条件：主角 3 级，地点 7 级，事件可用。未计天数、金币、水晶或战斗损耗。</p></aside></div>
   <details class="ex-details"><summary>本步依据与相关资产</summary><ul>${n.evidence.map(e=>`<li>${renderEvidence(e)}</li>`).join('')}</ul>
   <div class="ex-links"><a href="#canvas/rescue">导演画布 · 营救行动</a><a href="#production/companion">制作预算 · 同伴营救</a>${links.map(a=>`<a href="${safe(a.href)}">${safe(a.name)} ↗</a>`).join('')}</div></details>
   <details class="ex-details"><summary>已走过的 ${session.length} 步</summary><ol class="ex-history">${session.map((s,i)=>`<li><button type="button" data-step="${i}" ${i===session.length-1?'disabled':''}>${safe(nodes.get(s.node).title)}</button>${s.via?` · ${safe(edges.get(s.via).label)}`:''}</li>`).join('')}</ol></details>`;
   if(focus)target.querySelector('h3').focus({preventScroll:true});
 }
 outer.addEventListener('click',event=>{
   const button=event.target.closest('button');if(!button||button.disabled)return;
   if(button.dataset.go){const edge=edges.get(button.dataset.go),next=edge&&apply(last(session),edge);if(next)session.push(next)}
   else if(button.dataset.cmd==='back'&&session.length>1)session.pop();
   else if(button.dataset.cmd==='fork'){const idx=session.findIndex(s=>s.node==='choose');if(idx>=0)session=session.slice(0,idx+1)}
   else if(button.dataset.cmd==='reset')session=[initial()];
   else if(button.dataset.step!==undefined){const step=Number(button.dataset.step);if(Number.isInteger(step)&&step>=0&&step<session.length)session=session.slice(0,step+1)}
   else if(button.dataset.witness){const w=model.witnesses.find(w=>w.id===button.dataset.witness);if(w){const result=replay(w);if(result.length)session=result}}
   render(true);
 });
 render();
};
})();
