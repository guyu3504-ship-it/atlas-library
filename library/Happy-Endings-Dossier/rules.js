/* Read-only study controls. No connection to the installed game or its saves. */
window.renderRules = function renderRules(host) {
  const tiers = [
    ['后巷',0,1,3,5],['街角门店',25000,3,5,8],['市中心',2000000,7,8,12],
    ['高档门店',150000000,12,12,16],['精英门店',10000000000,18,16,21]
  ];
  const prices = [2000,5000,15000,50000,200000,800000,3000000,12000000,50000000,200000000,800000000,3000000000,12000000000,50000000000,200000000000,800000000000,3000000000000,12000000000000,50000000000000,200000000000000,800000000000000,3000000000000000,12000000000000000,50000000000000000,200000000000000000];
  const fmt = v => Number(v).toLocaleString('en-US');
  const field = (label,id,min,max,val) => '<label>'+label+'<span><input type="number" data-k="'+id+'" min="'+min+'" max="'+max+'" value="'+val+'" step="1"></span></label>';
  const check = (label,id) => '<label class="hr-check"><input type="checkbox" data-k="'+id+'">'+label+'</label>';
  const lab = (id, title, intro, body) => '<article class="hr-lab"><h3>'+title+'</h3><p>'+intro+'</p><div class="hr-controls">'+body+'</div><output aria-live="polite" data-out="'+id+'"></output></article>';
  host.innerHTML = '<div class="happy-rules"><style>'
    +'.happy-rules{max-width:1160px;margin:0 auto;line-height:1.65}.happy-rules *{box-sizing:border-box}.happy-rules p{max-width:85ch}.happy-rules h2{margin-bottom:.4em}.hr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(315px,100%),1fr));gap:1rem}.hr-lab,.hr-box,.happy-rules details{padding:1rem;border:1px solid #9e786d80;border-radius:7px;margin:.6rem 0}.hr-lab h3,.hr-box h3{margin:0 0 .4rem}.hr-lab output{display:block;margin-top:.8em;padding:.8em;border-left:4px solid #bf865a;background:#a4726311;min-height:5em}.hr-lab output b{display:block}.hr-controls{display:flex;flex-wrap:wrap;gap:.55em}.hr-controls label{display:flex;flex-direction:column;gap:.2em;font-size:.9em}.hr-controls input[type=number]{font:inherit;color:inherit;background:transparent;border:1px solid #9a837b;border-radius:4px;padding:.3em .45em;width:120px;max-width:100%}.hr-controls .hr-check{flex-direction:row;align-items:center;align-self:center}.hr-controls select{max-width:100%;font:inherit}.happy-rules table{border-collapse:collapse;width:100%;text-align:left}.happy-rules th,.happy-rules td{padding:.42em .55em;border-bottom:1px solid #9e786d66}.happy-rules .hr-table{overflow-x:auto}.happy-rules code{overflow-wrap:anywhere}.happy-rules details summary{cursor:pointer;font-weight:600}.happy-rules .hr-note{font-size:.9em;opacity:.86}</style>'
    +'<h1>经营规则实验室</h1><p>大厅来客把一次手动操作变成小费。房间雇员让多笔服务同时推进。两种收入都累加到本轮营业额，解锁的店级又决定下一次能接多大的订单、还能扩几间房。</p>'
    +'<div class="hr-grid">'
    +lab('manual','前台 · 同一单，命中几次','固定普通客、基础服务与中点随机因子；连击从零开始。只改变一个输入，就能比较两次结果。',field('订单目标数','total',1,25,4)+field('实际命中','hits',0,25,4)+field('转生次数','rebirth',0,8,0)+field('店铺魅力等级','charm',0,12,0)+check('前台托管自动全中','auto'))
    +lab('room','扩张 · 能买得起，也要有位置','从本轮累计进账 25,000、钱包 5,000、已拥有一间房开始。分别把两个金额减 1，比较卡在哪个条件。',field('本轮累计进账','earned',0,10000000000,25000)+field('当前钱包','cash',0,10000000000,5000)+field('已有房间','rooms',0,18,1))
    +lab('page','训练手册 · 概率与保底','前台订单固定 4 个目标。调节命中、此前有资格但未掉落的次数，以及本次固定随机值。',field('实际命中','pHits',0,4,2)+field('连续未掉次数','miss',0,24,0)+field('抽样值 / 100','draw',0,99,50)+check('已持有残页日记（×1.5）','diary'))
    +'</div><p class="hr-note">实验中的现金单位为游戏货币。前台实验把其余收益倍率固定为 1；常规实盘还叠加服务项目、员工魅力、相关增益、连击、客人类型与 0.9–1.1 的随机系数。目标数可手动设定，用于比较同一订单，合法范围见下表。</p>'
    +'<h2>升一级后，店里发生什么</h2><div class="hr-table"><table><thead><tr><th>店级</th><th>本轮累计进账</th><th>可购房间上限</th><th>基础订单目标数</th></tr></thead><tbody>'
    +tiers.map((t,i)=>'<tr><td>'+i+' · '+t[0]+'</td><td>'+fmt(t[1])+'</td><td>'+t[2]+'</td><td>'+t[3]+'–'+t[4]+'</td></tr>').join('')
    +'</tbody></table></div><p>新档从前台和 0 现金开始。第一间房报价 2,000；有一间后第二间报价 5,000。两次购买之间还要达到街角门店的容量门槛。花钱会扣钱包，已经计入的累计收入继续保留。达到第 7 次转生且当前是精英店时，可购房间上限另加 7。</p>'
    +'<h2>从手动操作到并行经营</h2><div class="hr-grid"><section class="hr-box"><h3>同样四个目标，操作可以不同</h3><p>初始经典玩法是按点命中。市中心店可花 200 万买节奏模式，高档店花 1.5 亿买描线模式，精英店花 100 亿买连续按压模式。购买会同时选中技法；之后可以在已拥有的技法间切换。</p><p>基础限时为 4 秒 + 每个目标 1.2 秒。转生增加时间压力，第 2、3、4 次转生分别启用顺序、移动、收缩等难度标记，各技法再决定怎样使用。香薰把限时乘 1.2，无限时设置另有专门分支。</p></section>'
    +'<section class="hr-box"><h3>房间客人占用的是一个工作位</h3><p>接单时重新检查雇员仍在这间房、房内当前没有服务。入场后占用房间和雇员，结束才释放。普通配置有 4 秒基础服务时间及 8% 不付小费的基础概率，效率、员工耐力、士气、特质等会改变结果。</p><p>未付小费仍记一次服务并减少连击；成功再发钱、增加连击并抽手册。VIP 在普通配置下基础机会为 2%，使用 20–100 倍的 VIP 小费因子。雇员自动接单需要前台店员升级，而且已有超过一名分配到房间的成员；它与前台按摩托管各自判定。</p></section></div>'
    +'<details><summary>客流、热度与查处</summary><p>普通节奏下默认预约接单窗口为 6 秒，舒缓节奏乘 1.75。房间来客基础间隔 7 秒，受营销、人气、节奏与热度影响。高峰另有独立的客流与收入倍率。来客频率快过房间的处理能力时，加速引流的边际收益会下降，此项是依据机制做出的推断。</p><p>定金捷径按预期小费的 45% 四舍五入，增加一条投诉并重置连击。基础突击检查机会为 8%；新增后投诉达到 5 条时为 25%。一次正常成功结算可缓解 0.35 条投诉，购置碎纸机后缓解量翻倍。</p><p>本版本的普通检查由热度触发。达到 100 且已买房或另有员工时，无监控直接执行；有监控通常给 8 秒降热。投诉突击分支可以直接执行。律师、第一次教学豁免优先判断。后续无保护查处通常令钱包归零、停业 40 秒，持有 dirtyCop 时保留一半现金。支出和查处都不抹掉本轮累计营收。</p></details>'
    +'<details><summary>跨周目 · 哪些数字重新开始</summary><p>第一次转生要求本轮累计进账 50 万亿，此后每次门槛乘 5。本机规则允许完成最多 8 次转生。确认后现金、手册页、店级和常规经营成长回到默认，普通雇员和房间重建；老主顾类遗产会改变下一轮的开局条件。接待员造型、已购按摩技法、自制服饰与自制场景等保留。本次新增 1 个可投入长期升级的传承点。</p></details>'
    +'<details><summary>程序证据与置信度</summary><p>高置信。本机 app.asar 中的 app/data.js 定义 ECON、MASSAGE、PARLOR_TIERS 和 REBIRTH；app/ui.js 驱动操作与计时；app/customers.js 分别结算前台和雇员服务；app/state.js 写现金、店级、掉落保底及转生状态。app/raids.js 的返程与保护判断解释实际查处条件。</p><p>本页复算研究中列出的条件。原玩家实时存档中的倍率、随机结果和执行帧率没有作为输入。</p><a href="../../notes/evidence.html">函数定位与文件散列 ↗</a>　<a href="../../notes/evidence.html">原版函数的三次隔离结算 ↗</a></details></div>';
  const $ = key=>host.querySelector('[data-k="'+key+'"]');
  const num = (key,min,max)=>Math.max(min,Math.min(max,Math.trunc(Number($(key).value)||0)));
  function update(){
    const total=num('total',1,25), auto=$('auto').checked, h=auto?total:num('hits',0,total), re=num('rebirth',0,8), charm=num('charm',0,12),ratio=h/total;
    $('hits').max=total;$('hits').disabled=auto;
    const adjust=ratio>=.999?1:Math.max(.25,Math.pow(Math.max(.01,ratio),.08*re));
    const pay=h===0?0:Math.max(1,Math.round(25*Math.pow(1.15,charm)*(h/6)*adjust*(auto?.6:1)));
    const seconds=(4+1.2*total)*Math.max(.72,1-.035*re);
    host.querySelector('[data-out="manual"]').innerHTML='<b>'+h+' / '+total+' 命中 · 小费 '+fmt(pay)+'</b>'+(auto?'前台托管直接结算，收入乘 0.6，连击不增加。':h===0?'零命中清空连击，没有收入，也不抽手册。':(ratio>=.999?'满分，手动连击 +2，可触发完美成就。':'部分完成，手动连击 +1。'))+'<br>同一手动订单的基础计时 '+seconds.toFixed(2)+' 秒。';
    const earned=num('earned',0,1e10),cash=num('cash',0,1e10),rooms=num('rooms',0,18);
    let grade=0;tiers.forEach((t,i)=>{if(earned>=t[1])grade=i});const cap=tiers[grade][2], price=prices[rooms],ok=rooms<cap&&cash>=price;
    host.querySelector('[data-out="room"]').innerHTML='<b>'+tiers[grade][0]+' · 容量 '+rooms+' / '+cap+' · 下一间 '+fmt(price)+'</b>'+(ok?'购买成立。钱包剩 '+fmt(cash-price)+'，房间数变为 '+(rooms+1)+'。':rooms>=cap?'当前店级已达或超过容量，购买不会扣款。':'资格已满足，钱包还差 '+fmt(price-cash)+'。')+' 本轮累计进账仍为 '+fmt(earned)+'。';
    const ph=num('pHits',0,4),miss=num('miss',0,24),draw=num('draw',0,99)/100,chance=.06*(.5+ph/4)*($('diary').checked?1.5:1);
    let result=ph===0?'本单不触发抽取，原计数 '+miss+' 保留。':draw<chance?'随机抽中，手册 +1，连续未掉计数归零。':miss+1>=25?'随机未中，但这次是连续第 25 次有资格的抽取，保底发 1 页并归零。':'随机未中；连续未掉计数 '+miss+' → '+(miss+1)+'。';
    host.querySelector('[data-out="page"]').innerHTML='<b>'+(ph?'本单随机机会 '+(chance*100).toFixed(1)+'%':'零命中')+'</b>'+result;
  }
  host.querySelectorAll('.hr-controls input').forEach(e=>e.addEventListener('input',update));
  update();
};