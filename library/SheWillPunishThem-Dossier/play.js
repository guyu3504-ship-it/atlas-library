/* Each card uses an explicit study fixture. No inferred XP, damage or drop odds. */
(function(){
const F=(title,node,refs,intro,state,options)=>({title,node,refs,intro,state,options});
const act=(label,note,fn)=>({label,note,fn});
const done=(s,patch,why)=>[Object.assign({},s,patch),why,true];
const go=(s,patch,why)=>[Object.assign({},s,patch),why,false];
const sc={
nova:F('Nova Palace 的两道门槛','palace','L1,L2,P5','同一位 15 级角色站在锁着的宫殿前，钱包正好 1,000。分别尝试付款、保留水晶，再单独改一个输入测试临界值。',{等级:15,水晶:1000,住所:'已锁'},s=>[
act('购买 Nova Palace','读取等级、锁状态和水晶。',s=>s.等级<15?done(s,{},'等级不足 15，购买入口未开放。'):s.水晶<1000?done(s,{},'可到付款步骤；扣款会使余额为负，保持锁定。'):done(s,{水晶:s.水晶-1000,住所:'已解锁'},'等级通过，扣 1,000 水晶，锁标记清除。这个锁参与存读档。')),
act('保留水晶','离开购买动作。',s=>done(s,{},'没有交易，水晶和锁都保持原值。'))]),
visibility:F('什么时候能看见救援','map','L2','固定地图已有对应救援事件，队伍还没有 Mirena。她所在地点标注 7 级。测试等级 2、3 和 11 时的显示结果。',{等级:3,地点等级:7,同伴在队:'否',图标:'待刷新'},s=>[
act('刷新地图','读取等级差和被救者状态。',s=>{let v=(s.等级>=11||s.地点等级<=s.等级+4)&&s.同伴在队==='否';return done(s,{图标:v?'本组条件通过':'隐藏'},v?'通过本组过滤。事件日程与地点本身仍须有效。':s.同伴在队==='是'?'同名成员已入队，救援图标被隐藏。':'低于 11 级且地点等级高出 4 级以上，图标隐藏。')}),
act('先把该同伴设为已拥有','对照测试的输入变化，并非授予同伴的游戏操作。',s=>go(s,{同伴在队:'是'},'设置独立对照条件。再次刷新看结果。'))]),
rescue:F('同一个地牢，救前与救后','rescue','L2,P1','从已经出现的 Catacomb Of Sacrifice 开始。战斗执行用“成功解救”代替，观察真正值得保存的后果。',{地点:'Catacomb Of Sacrifice',营救对象:'Mirena',名册:'Kira',救援图标:'可见'},s=>[
act('完成战斗并成功解救','把破门与抵抗守卫视为已完成的前提。',s=>done(s,{名册:'Kira、Mirena',救援图标:'同名同伴在队，隐藏'},'目标从地点引用转入队伍；地图用新名册过滤同一营救。队伍有了新的装备与培养对象。')),
act('暂缓营救，回宫整备','在进入战斗前离开选择。',s=>done(s,{},'本次没有招募，名册和当前事件快照保持原样。'))]),
sale:F('同价物品的出售差额','market','L3','使用两件基础标价同为 100 的示例货物，一件普通装备、一件宝物。只比较两类卖价和物品去留。',{交易技能:0,金币:0,装备:'持有',宝物:'持有'},s=>[
act('出售普通装备','回收系数 0.15 + 0.03 × 交易技能。',s=>{let n=Math.floor(100*(.15+.03*s.交易技能)+1e-8);return done(s,{金币:s.金币+n,装备:'已售'},'普通可售物品的计价分支；示例增加 '+n+' 金币。')}),
act('出售宝物','回收系数 0.80 + 0.03 × 交易技能。',s=>{let n=Math.floor(100*(.8+.03*s.交易技能)+1e-8);return done(s,{金币:s.金币+n,宝物:'已售'},'宝物走单独系数；示例增加 '+n+' 金币。')}),
act('两件都留下','保留使用或下次出售的选择。',s=>done(s,{},'库存与金币都保持原样。'))]),
pool:F('掉落等级的边界','loot','L3','把地点定为 6 级，只测试 GetMatchLevelItems 的候选筛选。候选通过后仍有其他掉落环节。',{地点等级:6,候选物品等级:5,结果:'未筛选'},s=>[
act('检查这件物品','检验 L−2 < 物品等级 ≤ L。',s=>{let ok=s.候选物品等级<=s.地点等级&&s.候选物品等级>s.地点等级-2;return done(s,{结果:ok?'进入等级候选池':'被该层排除'},ok?'成为本方法的候选项，实际掉落仍未决定。':'未进入这个方法的等级候选池。')}),
act('跳过这次筛选','对照组。',s=>done(s,{},'没有调用本层筛选。'))]),
minion:F('保留名册，切换随从出战','party','L3,P3','固定已经招募一名普通随从。观察队伍面板切换参战时改变的是哪一个状态。',{随从名册:'已招募 1 名',普通随从出战:'是'},s=>[
act('取消普通随从出战','UICombatParty.ToggleMinions。',s=>done(s,{普通随从出战:'否'},'写开关 noMinions，已拥有成员仍在名册。')),
act('让普通随从出战','同一起点对照。',s=>done(s,{普通随从出战:'是'},'允许该类随从出战，成员数量不变。'))]),
field:F('野战中最后一名敌人','field','L2','遭遇部队的总单位数已降到 0，场景里还有一名敌人。这两个计数在同一帧可能不同。',{部队余数:0,场上敌人数:1,野战结果:'待判定'},s=>[
act('现在就做判胜','读取两个独立计数。',s=>done(s,{野战结果:s.部队余数===0&&s.场上敌人数===0?'胜利':'继续战斗'},'野战要求两项都清空。')),
act('清掉眼前的敌人再判胜','把场上敌人数归零。',s=>done(s,{场上敌人数:0,野战结果:s.部队余数===0?'胜利':'继续战斗'},s.部队余数===0?'两个计数都清空。':'部队余数仍未归零。'))]),
siege:F('同一天，回援还是离开','siege','L2,P2','选取已触发围城且还剩一天的快照。把成功打退围城军作为分支的已知输入；随机发动过程不在这里重抽。',{城池:'已占领',围城:'进行中',剩余日:1},s=>[
act('留在别处，推进一天','此时满足倒计时递减条件。',s=>{let n=s.剩余日-1;return done(s,{剩余日:n,城池:n<=0?'失去占领':'已占领',围城:n<=0?'已逾期':'进行中'},n<=0?'倒计时耗尽，目标城在该条件下失去占领。':'倒计时减一；仍可回援。')}),
act('返回目标城并击退围城军','分支前提是成功把围城军剩余单位打到 0。',s=>done(s,{城池:'已占领',围城:'成功防守'},'防守结算读取围城军单位数；保有原城池。剩余日显示的是最后一次观测值。'))])
};
const fields={nova:{等级:[14,15,16],水晶:[999,1000,1001]},visibility:{等级:[2,3,10,11],地点等级:[7,20],同伴在队:['否','是']},sale:{交易技能:[0,1,2,3]},pool:{地点等级:[5,6,7],候选物品等级:[4,5,6,7]},siege:{剩余日:[1,2]},field:{部队余数:[0,1],场上敌人数:[0,1]}};
const tracks={};let pin={};const esc=window.escapeHTML||function(x){return String(x).replaceAll('&','&amp;').replaceAll('<','&lt;')};
window.renderPlay=function(host,slug){if(!sc[slug])slug='nova';const c=sc[slug];
 if(!tracks[slug])tracks[slug]={base:{...c.state},log:[]};let t=tracks[slug];
 function draw(){const last=t.log.at(-1),s=last?last.after:t.base,locked=last&&last.end;
 function cells(v){return Object.entries(v).map(([k,val])=>'<span>'+k+' <b>'+esc(val)+'</b></span>').join('')}
 let settings=Object.entries(fields[slug]||{}).map(([k,vs])=>'<label>'+k+' <select data-field="'+k+'" '+(t.log.length?'disabled':'')+'>'+vs.map(v=>'<option '+(t.base[k]===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label>').join('');
 let p=pin[slug];let compare=p?'<div class="strip"><strong>固定分支 A · '+esc(p.name)+'</strong><div class="stategrid">'+cells(p.state)+'</div><p class="note">'+(JSON.stringify(t.base)===JSON.stringify(p.base)?'A 与当前 B 起点相同。':'A 与 B 使用不同的初始参数。')+'</p><div class="diff">'+Object.keys(s).filter(k=>s[k]!==p.state[k]).map(k=>k+'：'+p.state[k]+' → '+s[k]).join('　')+'</div></div>':'';
 host.innerHTML=head('纸面推演','选择行动，检查改变的变量。把结果固定为 A 后可回到原起点，再走一遍 B。')+'<div class="strip"><a href="#expedition">走完整的一次营救远征 →</a>　从出发到回宫，对照两次选择怎样改变同一张地图。</div><div class="controls section"><label>推演主题 <select id="scenario">'+Object.entries(sc).map(([k,v])=>'<option value="'+k+'" '+(k===slug?'selected':'')+'>'+v.title+'</option>').join('')+'</select></label><a class="pill" href="#canvas/'+c.node+'">查看所在画布节点 ↗</a></div><div class="board section"><article class="card"><span class="eyebrow">规则实验 · 人工示例初态</span><h2>'+c.title+'</h2><p>'+c.intro+'</p>'+(settings?'<div class="controls">'+settings+'</div>':'')+'<h3 style="margin-top:22px">当前状态</h3><div class="stategrid">'+cells(s)+'</div><h3 style="margin-top:22px">'+(locked?'本分支已结束':'选择下一步')+'</h3><div class="choices">'+(!locked?c.options(s).map((o,i)=>'<button data-act="'+i+'"><strong>'+o.label+'</strong><small>'+o.note+'</small></button>').join(''):'<p>'+esc(last.why)+'</p>')+'</div></article><aside class="card"><span class="eyebrow">选择的后果</span><h2>推演记录</h2><ol class="log">'+(t.log.length?t.log.map(v=>'<li><strong>'+v.name+'</strong><br>'+v.why+'<div class="diff">'+(Object.keys(v.after).filter(k=>v.before[k]!==v.after[k]).map(k=>k+'：'+v.before[k]+' → '+v.after[k]).join('　')||'变量没有变化')+'</div></li>').join(''):'<li>已载入起始快照。</li>')+'</ol><div class="controls"><button id="undo" '+(!last?'disabled':'')+'>撤销一步</button><button id="reset">回到起点</button><button id="pin" '+(!last?'disabled':'')+'>固定 A 并重走</button></div>'+compare+'<p style="margin-top:20px">'+c.refs.split(',').map(k=>'<a class="pill" href="#evidence/'+k+'">'+k+' 依据</a>').join('')+'</p></aside></div>';
 host.querySelector('#scenario').onchange=e=>location.hash='play/'+e.target.value;
 host.querySelectorAll('[data-field]').forEach(e=>e.onchange=()=>{let k=e.dataset.field;t.base[k]=typeof c.state[k]==='number'?Number(e.value):e.value;draw()});
 host.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{let a=c.options(s)[Number(b.dataset.act)],[after,why,end]=a.fn(s);t.log.push({name:a.label,before:{...s},after,why,end});draw()});
 host.querySelector('#undo').onclick=()=>{t.log.pop();draw()};host.querySelector('#reset').onclick=()=>{t.log=[];draw()};host.querySelector('#pin').onclick=()=>{pin[slug]={state:{...s},name:last.name,base:{...t.base}};t.log=[];draw()}}
 draw()};
})();