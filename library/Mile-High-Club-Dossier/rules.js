(function(){
'use strict';

const labels={manual:'手动完成的合格订单',perfect:'其中全部完美的订单',miss:'漏单数',spill:'溢洒次数',rep:'此前后台积分',fare:'本城基础票价',tips:'本班累计小费',dues:'本班会费收入',scenes:'需要清洁的俱乐部场次'};
const idNum=(id,val,min,max)=>'<label>'+labels[id]+'<input name="'+id+'" type="number" min="'+min+'" max="'+max+'" step="1" value="'+val+'"></label>';
const base={manual:10,perfect:3,miss:0,spill:0,rep:2,fare:320,tips:112,scenes:0,goal:false,relaxed:false};
function compute(v){
 const need=Math.max(2,Math.ceil(v.manual/3));
 const ownP=Math.min(v.manual,v.perfect);
 const pre=Math.max(1,5-v.miss-Math.min(2,Math.floor(v.spill/4)));
 const capped=pre===5&&ownP<need;
 const stars=Math.min(pre,v.relaxed||capped?4:5);
 const gain=[0,0,1,2,3,5][stars]+(v.goal?2:0), next=v.rep+gain;
 const paid=v.fare, fareNext=v.fare;
 return {need,ownP,stars,gain,next,paid,fareNext,net:paid+v.tips-120-90-20*v.scenes};
}
window.renderRules=function(host){
 window.mhcFolioStyle();
 const n=window.MHC_FLIGHT.native;
 host.innerHTML='<section class="mh-folio"><h1>一班航班怎样结账</h1><p>服务动作先影响小费和完美单数，落地时才评星、盖章、结账。两班实测复飞票价相同；这次多拿的印章和小费留在账上。</p><div class="mf-board"><article class="mf-panel"><h2>改一份航班记录</h2><p>标准速度、原始科技、已到访城市。选择实测样本，或改动数字观察跨线的那一刻。</p><p class="mf-tools"><button type="button" data-sample="0">载入普通香槟样本</button><button type="button" data-sample="1">载入完美香槟样本</button></p><form class="mf-form"><fieldset><legend>落地评级</legend>'+idNum('manual',10,0,999)+idNum('perfect',3,0,999)+idNum('miss',0,0,999)+idNum('spill',0,0,999)+'<label><input type="checkbox" name="relaxed"> 休闲模式</label></fieldset><fieldset><legend>收入与城市进度</legend>'+idNum('rep',2,0,99999)+idNum('fare',320,0,99999)+idNum('tips',112,0,99999)+idNum('scenes',0,0,999)+'<label><input type="checkbox" name="goal"> 本班首次取得本城目标章</label></fieldset></form></article><aside class="mf-panel"><h2>落地报告</h2><div aria-live="polite" data-result></div></aside></div><article class="mf-panel"><h2>手上动作怎样变成评级</h2><p>香槟按住倒酒，松手时读液位。基础判定窗以 68% 为中心、左右各 6 个百分点。液位不足 40% 时继续倒，达到 40% 后可普通交单，超过 85% 则溢出，需要重新取酒。完美判定优先；相关科技会改变判定窗。</p><p>五星只计亲手完成且有评级的单子，以及亲手完成的香槟单。机组完成和自动服务都排除。一单有多项操作时，须每项都完美才计入；香槟另读完美倒酒标记。十张合格单需要四张完美；两三张合格单也至少要两张完美。</p><p>拉斯维加斯的城市目标单独统计完美倒酒次数。一次恰好的松手可能同时补上城市目标和五星线。落地章、目标章、五星章分别保存，可以分几班取得。</p></article><article class="mf-panel"><h2>哪些东西会留到下次飞</h2><p>落地、城市目标和五星有三枚独立印章，可以分几班获得。两次原版落地报告把后台积分分别写成 5 和 9；两次调用本机的 repOf 都返回 0。用同样的机型再次起飞，实收基础票价都为 320。</p><p>本机的 FULL_GAME 为真，内部 PLAYTEST 标志也为真。城市等级查询仍执行该标志的门槛，居民等级和相应的百分比加价在这个版本未启用。评级、印章和本班结算都已通过实际运行的发行页核对。</p></article><p class="mf-caption">证据来自本机发行版 game.js 的 pourOff、dLand、CREP 与 repPerk。<a href="../../notes/evidence.html">核验区间、构建哈希与原版两次起降</a> · <a href="#paper">重演最后一单</a></p></section>';
 const form=host.querySelector('form'),res=host.querySelector('[data-result]');
 if(!document.getElementById('mh-rules-style')){const el=document.createElement('style');el.id='mh-rules-style';el.textContent='.mh-folio .mf-form fieldset{padding:1em;margin:.8em 0;border:1px solid #4d627a;border-radius:6px;min-width:0}.mh-folio .mf-form label{display:flex;justify-content:space-between;align-items:center;gap:.6em;margin:.3em 0}.mh-folio .mf-form label:has([type=checkbox]){justify-content:flex-start}.mh-folio .mf-form input[type=number]{width:5em;max-width:32%;padding:.3em .45em;border:1px solid #698397;border-radius:4px;background:#f4f7f3;color:#1c2a36;font:inherit}.mh-folio .mf-form input[type=checkbox]{width:auto}';document.head.appendChild(el)}
 function redraw(){
  const v={};for(const e of form.elements){if(!e.name)continue;v[e.name]=e.type==='checkbox'?e.checked:Math.max(0,Math.min(+e.max,Math.floor(+e.value)||0))}
  const r=compute(v),metric=(label,text)=>'<div class="mf-metric"><small>'+label+'</small><strong>'+text+'</strong></div>';
  res.innerHTML='<div class="mf-metrics">'+metric('落地评级',r.stars+' 星')+metric('航班净利','$'+r.net)+metric('后台声望积分',r.next)+metric('下班回访票价','$'+r.fareNext)+'</div><p>合格单 '+v.manual+'，计入完美 '+r.ownP+'，五星最低需要 '+r.need+'。'+(v.perfect>v.manual?'输入的完美单多于合格单，按合格单总数封顶。':'')+(v.relaxed?'休闲模式最高四星。':'')+'</p><p>基础五星，漏单扣 '+v.miss+' 星，溢洒扣 '+Math.min(2,Math.floor(v.spill/4))+' 星，最低留一星。符合完美单比例后才有资格保留五星。</p><p>票价 '+r.paid+' ＋ 小费 '+v.tips+' − 燃油 120 − 工资 90 − 清洁 '+(20*v.scenes)+' ＝ <b>'+r.net+'</b>。</p><p>声望 '+v.rep+' ＋ 本班 '+r.gain+' ＝ '+r.next+'。本机可用城市等级为 0，复飞保留原价。</p>';
 }
 form.addEventListener('submit',e=>e.preventDefault());form.addEventListener('input',redraw);
 for(const btn of host.querySelectorAll('[data-sample]'))btn.onclick=()=>{const t=n.trials[+btn.dataset.sample];const v={...base,tips:t.tips,manual:t.manualEligible,perfect:t.manualPerfect,goal:t.goalMet};for(const [k,x] of Object.entries(v)){const e=form.elements.namedItem(k);if(e.type==='checkbox')e.checked=x;else e.value=x}redraw()};
 redraw();
};
})();
