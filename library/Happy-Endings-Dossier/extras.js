(function(){
'use strict';
const stateRule='achievements.js · evaluateState';
const defs=[
['first_massage','第一次前台服务','已有前台会话，获得至少一个命中并进入成功结算分支。','customers.js · resolveMassageSession'],
['first_hire','首次扩充员工','存档员工数组长度大于 1。',stateRule],
['full_house','满员营业','已拥有至少 18 间房，并且至少 18 位成员的 assignedRoom 为数值。判定不去重房间编号。',stateRule],
['perfect_massage','完美前台操作','结算比例达到 0.999，且本次会话未标为前台全托管。','customers.js · resolveMassageSession'],
['first_vip','首次 VIP 服务','完成带 VIP 标志的房间服务，进入发放小费的分支。零小费提前返回。','customers.js · finishService'],
['first_scam','首次接受骗局','scams.totalTaken 大于 0。',stateRule],
['raided','遭到突查','突查实际执行处置，清空现金、进入停业流程时写入。','raids.js · _executeRaid'],
['millionaire','百万累计收入','店面 lifetimeCash 达到 1,000,000。',stateRule],
['first_rebirth','首次重开','重开计数 ≥ 1。',stateRule],
['max_tier','达到最高店面档','当前场馆档位达到表末的第 4 档（Elite）。',stateRule],
['scene_master','一位成员掌握全部常规服务数','取单个成员已知服务 ID 的最大去重数，达到普通表长度 46；不同员工学过的项目不会相加。',stateRule],
['scene_10','一位成员掌握 10 项','同一成员的去重服务数 ≥ 10。',stateRule],
['scene_25','一位成员掌握 25 项','同一成员的去重服务数 ≥ 25。',stateRule],
['marketing_mogul','集齐推广渠道','MARKETING 表内 5 项的购买状态全部为真。',stateRule],
['close_call','逃过摄像头预警','处于 warning 且为摄像头预警时，bribeMeter 回到 100 以下，清除警告。','raids.js · tickRaid'],
['daily_regular','完成整组日常','每日 3 项进度全部达到各自目标：顾客 25、收入 10,000、完成前台服务 3 次。判定读取进度。',stateRule],
['rebirth_3','第三次重开','重开计数 ≥ 3。',stateRule],
['rebirth_6','第六次重开','重开计数 ≥ 6。',stateRule],
['theme_collector','收齐可解锁主题','THEMES 中具有 unlockKey 的 6 项，其标志全部为真。',stateRule],
['trillionaire','万亿累计收入','店面 lifetimeCash 达到 1,000,000,000,000。',stateRule]
];
window.renderExtras=function(host){
 host.innerHTML='<section class="he-extra"><style>.he-extra{line-height:1.65;max-width:1200px;margin:auto}.he-extra *{box-sizing:border-box}.he-extra h1,.he-extra h2,.he-extra h3{line-height:1.3}.he-extra h1{font-size:clamp(29px,3.4vw,44px);margin:.15em 0}.he-extra h2{font-size:clamp(22px,2.2vw,30px);margin:1.2em 0 .4em}.he-extra p{margin:.4em 0 .7em}.he-x-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:12px}.he-x-box,.he-extra details{padding:14px;border:1px solid #ab8a6b77;border-radius:5px;background:rgba(160,124,90,.07);min-width:0}.he-x-box h3{margin:.15em 0}.he-extra small{opacity:.8}.he-extra summary{cursor:pointer;font-weight:650}.he-extra .x-flex{display:flex;align-items:center;flex-wrap:wrap;gap:10px}.he-extra input,.he-extra select{max-width:100%;padding:6px;border:1px solid #ab8a6b77;background:#faf2df;color:#342923;border-radius:4px}.he-extra input[type=number]{width:85px}.he-extra .x-result{display:block;font-size:22px;font-weight:700;margin:6px 0}.he-extra .x-scroll{max-width:100%;overflow:auto}.he-extra table{width:100%;border-collapse:collapse;font-size:14px}.he-extra td,.he-extra th{padding:7px 6px;border-bottom:1px solid #ab8a6b66;text-align:left;vertical-align:top}.he-extra code{font-size:12px;overflow-wrap:anywhere}.he-extra .x-links{display:flex;gap:15px;flex-wrap:wrap}.he-extra .x-id{font-size:11px;opacity:.75}.he-extra .x-kicker{letter-spacing:.12em;font-size:12px}</style>'+
 '<div class="x-kicker">HAPPY ENDINGS · 运营系统</div><h1>自动营业、员工与成就</h1><p>游戏打开时，可以把一部分操作交给系统。关闭后的收益、营业中的自动接客，以及员工当前状态，各自读取不同条件。</p>'+
 '<div class="he-x-cards"><article class="he-x-box"><h3>后台房间自动接客</h3><p>autoAccept 已解锁，并且至少两位员工的 assignedRoom 是数值，房间才可走自动接受分支。顾客及房间依然需要满足派单条件。</p><small>customers.js · shouldAutoAcceptRoom / startAutoAcceptedService</small></article>'+
 '<article class="he-x-box"><h3>前台有两层自动化</h3><p>自动按目标与前台全托管分别读取不同的永久升级和开关。全托管会话按 0.60 倍小费系数进入计算，并跳过“完美前台操作”成就分支。</p><small>state.js · isAutoMassageEnabled / isFrontDeskAutopilotEnabled　customers.js · resolveMassageSession</small></article>'+
 '<article class="he-x-box"><h3>关窗后的夜班收入</h3><p>夜班经理的普通升级报价 1,000,000。正收入事件更新近期速率，重新结算时读取上次存档时间。少于 60 秒无收益，最长计算 8 小时，再按近期每秒收入的 10% 发放。</p><small>state.js · addCash / _settleNightManagerEarnings　data.js · PERKS</small></article></div>'+
 '<h2>试算一晚的离线收入</h2><div class="he-x-box"><p>固定已解锁夜班经理、有有效存档时间。近期速率输入取正数。</p><div class="x-flex"><label>近期每秒收入 <input type="number" data-rate min="0" value="20" step="1"></label><label>离开时长 <select data-time><option value="59">59 秒</option><option value="60">60 秒</option><option value="3600" selected>1 小时</option><option value="28800">8 小时</option><option value="36000">10 小时</option></select></label></div><output class="x-result" data-result aria-live="polite"></output><small>收益四舍五入，同时增加现金与店面累计收入。存档速率是平滑值；符合条件的收入事件以 95% 旧速率和 5% 新收入速率更新。</small></div>'+
 '<h2>员工疲劳会把速度换成收益差</h2><div class="he-x-cards"><article class="he-x-box"><h3>盯住 75 和 40 两个边界</h3><p>普通员工士气达到 75 时，默认小费乘 1.10。士气降至 40 或以下时，小费乘 0.90，服务时长另乘 1.25。Diva 特质把高低士气小费改为 1.20 和 0.80。前台编号 0 在这两项通用士气函数中返回 1。</p><small>data.js · MORALE / girlMoraleTipMultiplier / girlMoraleServiceTimeMultiplier</small></article>'+
 '<article class="he-x-box"><h3>营业中留空位休息</h3><p>普通空闲恢复基线为每秒 1，休息或店面未营业时为每秒 4，再乘员工特质的恢复系数。标准休息时长 40 秒。繁忙员工在正常营业时跳过恢复。</p><small>state.js · tickIdleMorale　data.js · MORALE</small></article>'+
 '<article class="he-x-box"><h3>培训消耗书页</h3><p>普通 / 进阶 / 稀有培训分别需 100 / 500 / 2,000 页，场馆门槛为 2 / 3 / 4 档。神话培训需 100,000 页、第 4 档、已服务 100,000 名顾客，且该普通员工已学齐本人的全部服务。队伍仅容一位神话持有者。</p><small>data.js · TRAIT_TRAINING_RULES　state.js · mythicTrainingGate / trainGirlTrait</small></article></div>'+
 '<h2>经营资金与传承点的分工</h2><p>常规升级 buyPerk 检查现金和解锁位。传承商店 buyLegacyItem 使用重开传承点，记录已购买 ID。14 项定义中，13 项可购买，金色合同在第七次重开自动授予且不可退款。重置通过 _legacyRefundables 筛选可退项目，按其点数返还。选择哪项自动化，会直接改变下一轮玩家还要手动完成的步骤。</p>'+
 '<div class="x-scroll"><table><thead><tr><th>传承选择</th><th>传承点</th><th>状态证据</th></tr></thead><tbody><tr><td>目标自动操作</td><td>1</td><td>legacy_auto_massage → autoMassage 与设置开关</td></tr><tr><td>前台全托管</td><td>2</td><td>legacy_front_desk_autopilot → frontDeskAutopilot 与设置开关</td></tr><tr><td>排班经理</td><td>2</td><td>legacy_shift_manager → shiftManager 与自动排班设置</td></tr><tr><td>金色合同</td><td>自动授予</td><td>legacy_golden_contract · autoGrantRebirth 7</td></tr></tbody></table></div>'+
 '<h2>20 项 Steam 成就</h2><p>中文名称在此按规则概括。每项都可用下方键名在 ACHIEVEMENT_DEFS 找到对应的 Steam ID。截图中的 7/20 属于当时的账户进度，以下只列本机版本里的全部判定。</p>'+
 '<div class="x-scroll"><table><thead><tr><th>成就 / 本地键</th><th>何时触发</th><th>证据位置</th></tr></thead><tbody>'+defs.map(([k,label,desc,src])=>'<tr><td><b>'+label+'</b><br><code class="x-id">'+k+'</code></td><td>'+desc+'</td><td><small>'+src+'</small></td></tr>').join('')+'</tbody></table></div>'+
 '<details><summary>写入、同步与核验范围</summary><p>app/achievements.js 将本地解锁时间写入独立键 he_achievements_v1，再尝试通过 HESteam.unlockAchievement 同步。在 Steam 接口存在时，每 30 秒重试同步。本机定义、20 项代码键与截图总数可对账；未操作当前账户，也没有实际触发这 20 项成就。以上判断属于本机静态规则，高置信。</p></details><p class="x-links"><a href="#canvas/income">营业回报画布</a><a href="#canvas/coach">员工培养画布</a><a href="#rules">基础经营规则</a><a href="#story">服务解锁目录</a></p></section>';
 const rate=host.querySelector('[data-rate]'),time=host.querySelector('[data-time]'),display=host.querySelector('[data-result]');function recalc(){const seconds=Number(time.value);const value=seconds<60?0:Math.round(Math.max(0,Number(rate.value)||0)*Math.min(seconds,28800)*.1);display.textContent='本次计入 '+value.toLocaleString('zh-CN')+' 现金'}rate.oninput=recalc;time.onchange=recalc;recalc()
};
})();