(()=>{
"use strict";
function productionInputs() {
return {
  roles:['美术与技术美术','程序与工具','策划、制作与测试'],
  shared:[
    {id:'sys',name:'运行与存档基础',u:'一套角色状态、事件、回读、兼容测试',d:[[4,8],[26,42],[8,14]],gpu:[4,12],buy:[0,1]},
    {id:'rig',name:'角色与动画基础',u:'一套共用骨架、变形、蒙皮、动作导入与预览',d:[[28,46],[10,20],[5,9]],gpu:[12,30],buy:[1,3]},
    {id:'kit',name:'场景与照明基础',u:'一套拼装尺度、碰撞、材质、烘焙与性能样板',d:[[24,40],[6,12],[4,8]],gpu:[20,52],buy:[1,3]},
    {id:'ui',name:'交互与打包基础',u:'一套界面控件、手柄焦点、音频总线、构建与回归',d:[[6,12],[14,25],[9,15]],gpu:[2,8],buy:[0,1]}
  ],
  mods:[
    {id:'battle',name:'动作战斗',count:3,unit:'战斗原型',src:'Scene.CS 区分营地首领、野战军与守城。规划三组原型，分别测近战、远程和重敌。',u:'每组含招式、受击窗口、敌人行为、命中反馈和调参',d:[[12,20],[9,16],[5,9]],f:[.45,.35,.25],gpu:[4,10],buy:[0,1],base:['sys','rig','kit','ui']},
    {id:'party',name:'同伴与救援',count:6,unit:'增援组合',src:'本机构建包含 1 位初始同伴、6 个有名囚犯。预算让初始同伴与主角共享角色基础，再做 6 套增援差异。',u:'每套含个人造型、队友配置、营救目标、入队与归宅测试',d:[[7,13],[4,7],[3,6]],f:[.50,.65,.35],gpu:[3,7],buy:[0,1],base:['sys','rig','kit','ui']},
    {id:'maps',name:'地图与遭遇',count:12,unit:'据点或地形变体',src:'49 个构建场景、83 个主宫地图组件口径不同。规划 3 套地形工具包，每套 4 个布局，缩为 12 个成品单位。',u:'每个含灰盒、遭遇节奏、寻路、光照、回程与通关测试',d:[[8,15],[3,7],[4,8]],f:[.65,.55,.35],gpu:[6,14],buy:[0,1],base:['sys','kit','ui']},
    {id:'territory',name:'领土与围城',count:5,unit:'城池生态',src:'主宫表中 5 个 city，程序另有占领、围攻、失守状态。此处假设城池沿用场景组已有的地形。',u:'每城含改装、防御位置、守军表与占领后三种状态回归',d:[[5,9],[4,8],[4,8]],f:[.65,.55,.30],gpu:[3,9],buy:[0,1],base:['sys','kit','ui']},
    {id:'home',name:'家园与陈设',count:4,unit:'住所',src:'地图有 4 个 home。规划首套宫殿加三套可购住所，与地图组共享照明和交互基础。',u:'每处含布局、摆放范围、交互点、购买及存档回测',d:[[12,23],[5,11],[4,8]],f:[.60,.50,.30],gpu:[6,18],buy:[0,2],base:['sys','kit','ui']},
    {id:'gear',name:'衣装与装备',count:12,unit:'装备外形组',src:'角色同骨架、装备挂点与角色外观存取可证。12 组是本预算选定的内容颗粒度。',u:'每组含外形、贴图、挂点、染色或材质变体和体型穿插检查',d:[[6,12],[1.5,4],[2,4]],f:[.55,.65,.35],gpu:[2,6],buy:[0,1],base:['sys','rig','ui']},
    {id:'photo',name:'镜头与姿态',count:4,unit:'拍摄组合',src:'构建有四个 Photo Scene 路径。预算每组配置一个拍摄环境、三套姿势和一条相机预设。',u:'每组含取景、姿势校正、相机运动、界面与截图验收',d:[[6,12],[3,6],[2,5]],f:[.50,.60,.25],gpu:[3,9],buy:[0,1],base:['rig','kit','ui']},
    {id:'ship',name:'发行与回归',count:2,unit:'完整回归轮次',src:'存档包含地点、同伴与守军。本估算安排两轮 Windows 构建，分别覆盖干净新档和版本迁移。',u:'每轮含目标设备、手柄、载入、字段迁移、中断恢复及音画回归',d:[[3,7],[9,18],[12,22]],f:[.15,.15,.10],gpu:[8,20],buy:[0,0],base:['sys','ui']}
  ]
};
}
function productionPackages(){return [
 {slug:'combat',title:'动作战斗与结算',modules:['battle','ship'],nodes:[['camp','据点首领'],['field','野战遭遇'],['growth','角色成长']],loop:'从目标图进入据点，识别首领预警、交错闪避与攻击，击倒首领并进入结算。',slice:'一个首领加两种基础攻击；比较首领阵亡与小怪清空两种结算轨迹。',deliver:'敌人状态、动作与命中窗、受击和音效、胜败回放，以及死后重试与存档回归。'},
 {slug:'world',title:'地图、领土与日历',modules:['maps','territory'],nodes:[['map','世界地图'],['fort','攻打城池'],['siege','守城与失守'],['field','野外遭遇']],loop:'挑选地图目标，获胜后占领；下一轮决定赶回城防守，还是继续在外行动。',slice:'一个营地、一个可占城与一次固定的围城触发；分档复核赶回和逾期的结果。',deliver:'可见性规则、灰盒布局、寻路与遭遇表、日历状态、围城倒计时、持久化及地图提示。'},
 {slug:'equipment',title:'战利品、装备与交易',modules:['gear'],nodes:[['loot','掉落与战利品'],['loadout','人物与装备'],['market','商店与变现']],loop:'把战利品给主角或队友，或交给商人，分别改变下次出征的装备与现金。',slice:'两类物品、一个装备槽和一次商店出售；同一初始档走留用与出售两条路。',deliver:'掉落条件表、装备槽挂点、外形及材质适配、商店定价、库存与读档测试。'},
 {slug:'companion',title:'同伴营救与入队',modules:['party'],nodes:[['rescue','营救行动'],['roster','同伴入队'],['party','随行队伍']],loop:'从地图发现营救目标，救出同伴并重新编队；旧营救入口随名册更新。',slice:'一个囚犯、一场营救和一道可撤离出口；对照成功与撤出两份归宅存档。',deliver:'囚犯与地点引用、任务目标、角色与队友 AI、结算发放、重复招募防护和回营动作。'},
 {slug:'palace',title:'归宅与房产解锁',modules:['home'],nodes:[['hub','宫殿中枢'],['palace','购买住所']],loop:'返回住所，比较等级和水晶，决定花钱解锁新宅还是保留预算。',slice:'一个起始房间、一个报价门槛和一处新宅；测不足、刚好足额与保存重开。',deliver:'住宅场景、灯光、传送点、看房报价、扣款与解锁、跨住所读写与回访。'},
 {slug:'presentation',title:'陈设、镜头与展示',modules:['photo'],nodes:[['photo','陈设与留影'],['hub','宫殿整备']],loop:'将出征所得的角色、外观和空间重新组合，摆放、调整镜头并保存结果。',slice:'一个可移动道具、两套姿势、两种画面比例；实测摆放取消、存储和镜头穿墙。',deliver:'交互碰撞、吸附锚点、姿势与衣物适配、镜头边界、截图输出及性能测试。'}
];}
let savedProductionForm=null;
function renderProduction(host,requestedSlug){
  const packages=productionPackages();
  const hashSlug=location.hash.match(/^#production\/([a-z]+)/)?.[1];
  const current=packages.find(x=>x.slug===requestedSlug)||packages.find(x=>x.slug===hashSlug);
  const bundleSection = `<section class="pp-bundles"><h3>从玩法循环定位制作工作包</h3><nav aria-label="制作工作包" class="pp-bundle-nav">${packages.map(p=>`<a href="#production/${p.slug}" ${current?.slug===p.slug?'aria-current="location"':''}>${p.title}</a>`).join('')}</nav>
    ${packages.map(p=>`<details class="pp-workpack" data-pack="${p.slug}" ${p===current?'open':''}><summary>${p.title}</summary><div class="pp-pack-body">
      <p><b>玩家怎样走</b>　${p.loop}</p><p><b>第一组可玩切片</b>　${p.slice}</p><p><b>需要交付</b>　${p.deliver}</p>
      <div class="pp-pack-numbers" data-pack-cost="${p.slug}"></div><p>返回导演画布　${p.nodes.map(([id,t])=>`<a href="#canvas/${id}">${t} ↗</a>`).join('　')}</p>
    </div></details>`).join('')}</section>`;
  const {roles,shared,mods}=productionInputs();
  const numeric=(key,title,value,min,max,step=1)=>`<label class="pp-input"><span>${title}</span><input type="number" name="${key}" value="${value}" min="${min}" max="${max}" step="${step}"></label>`;
  const fmt=(n,d=0)=>Number(n).toLocaleString('zh-CN',{maximumFractionDigits:d});
  const rng=(values,precision=0)=>`${fmt(values[0],precision)}–${fmt(values[1],precision)}`;
  const cash=values=>`¥${rng(values)}`;
  const spec=[
    ['角色与衣装','先做一个可玩的基本体、一个同骨架队友、两套装备。分开记录身体、头发和每件衣装的版本。','对 3 类体型在待机、移动、攻击、受击、坐姿逐项检查。记录穿插格数、修正工时和不可共用的动作。'],
    ['敌人、动作与特效','先制一组敌人、一个首领、两类攻击。为每个动作记录时长、预警、命中窗、可取消点、受击反应和音效时点。','录入判定和视觉反馈的偏差。切换武器、镜头和队友后仍能读出预警，低帧率与手柄操作均经过测试。'],
    ['空间与可交互物','统一米制、主角碰撞体和门宽。灰盒先放入口、目标、侧路、可拾取物与退出点，再制作地形与梯度照明。','测试两种队形的导航、台阶、窄门、卡点与重进。记录建筑模块在第二场的直接复用数、改装数及人工时。'],
    ['家园与拍摄','家具给出占地、旋转轴、吸附点和人员活动区。镜头预设给出焦距、最近视距、碰撞和姿势兼容范围。','出征回家、读档、换装后家具、队员和镜头边界正确。两种长宽比下无穿墙、无尺寸变化导致的错位。'],
    ['性能、界面与音频','定义 Windows 最低与目标机，锁定两套画质。以 1080p/60 为本示例目标，记录设备、构建号与驱动。','同一条战斗路线录制 CPU/GPU 帧时间与峰值显存。目标机 95 分位帧时间≤16.7 ms；存档、焦点、静音和音量设置可复现。']
  ];
  host.innerHTML=`<style>
  .pp-root{max-width:1280px;margin:auto;line-height:1.6}.pp-root h2,.pp-root h3{margin:1.2rem 0 .5rem}.pp-root details{margin:.85rem 0}.pp-root summary{cursor:pointer;font-weight:650;padding:.3rem 0}.pp-root input,.pp-root select{max-width:100%;min-width:0;font:inherit;padding:.32rem .55rem;border:1px solid #81736577;border-radius:.35rem;background:var(--panel,#201c20);color:inherit}.pp-root input[type=checkbox]{accent-color:#c29470}.pp-control{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(155px,100%),1fr));gap:.5rem 1rem}.pp-input{display:grid;gap:.18rem;align-content:start}.pp-money{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(165px,100%),1fr));gap:.55rem;margin:.8rem 0}.pp-root .pp-stat,.pp-root .pp-box{border:1px solid #907b6e55;padding:.7rem .85rem;border-radius:.5rem}.pp-stat b{display:block;font-size:1.1em}.pp-stat span,.pp-input span{font-size:.85em}.pp-table{overflow:auto}.pp-table table{border-collapse:collapse;width:100%;text-align:left;min-width:590px;font-size:.92em}.pp-table th,.pp-table td{vertical-align:top;padding:.5rem .55rem;border-bottom:1px solid #907b6e44}.pp-root small{opacity:.83}.pp-root .pp-warn{border-left:3px solid #d0a47b;padding-left:.7rem}.pp-list{margin:.4rem 0;padding-left:1.45rem}.pp-root [hidden]{display:none!important}.pp-root fieldset{border:0;padding:0;margin:.6rem 0}.pp-root legend{font-weight:650}.pp-scope{display:flex;flex-wrap:wrap;gap:.3rem .9rem}.pp-root label span{display:block}.pp-scope label{cursor:pointer}.pp-root a{overflow-wrap:anywhere}.pp-bundle-nav{display:flex;gap:.45rem .85rem;flex-wrap:wrap;margin:.6rem 0}.pp-workpack{border:1px solid #907b6e55;border-radius:.45rem;scroll-margin-top:7rem;padding:.35rem .75rem}.pp-workpack[open]{border-color:#b69678}.pp-workpack.pp-current{border-left:4px solid #d4a477}.pp-bundle-nav [aria-current]{font-weight:700;text-decoration:underline}.pp-pack-body p{margin:.45rem 0}.pp-pack-numbers{padding:.3rem .65rem;border-left:2px solid #907b6e88}.pp-workpack summary:focus-visible{outline:2px solid #d7ac82;outline-offset:3px}
  </style><article class="pp-root"><p class="eyebrow">制作工作台</p><h2>做出这一套体验，要准备多少人和钱？</h2>
  <p>这是一份原创同类 Windows 3D 动作 RPG 的规划模型。原作有 83 个地图组件、7 个同伴预制体；我们据此选定下列可数的生产任务。默认规模、工资、外采额和 GPU 时数都是测算假设。原团队账本、人数与工期未知。</p>
  <div class="pp-box"><fieldset><legend>计入本案的模块</legend><div class="pp-scope">${mods.map(m=>`<label><input type="checkbox" name="scope" value="${m.id}" checked> ${m.name}</label>`).join('')}</div></fieldset>
  <div class="pp-control">${numeric('reuse','可复用工作中，成功沿用（%）',65,0,100)}${numeric('art','美术日薪（元/人日）',900,0,20000,50)}${numeric('tech','程序日薪（元/人日）',1100,0,20000,50)}${numeric('qa','策划与测试日薪（元/人日）',750,0,20000,50)}</div>
  <details><summary>采购、外包、算力与团队容量</summary><div class="pp-control">
  ${numeric('buy','一个补件包预算（元）',500,0,100000,50)}${numeric('owned','已持有的合用补件包数',0,0,1000)}${numeric('outs','增量美术交外包（%）',0,0,100)}${numeric('vendor','外包交付单价（元/人日）',1100,0,10000,50)}${numeric('gpu','GPU 机时（元/小时）',3,0,500,0.1)}
  ${numeric('crewArt','内部美术人数',2,1,50)}${numeric('crewTech','程序人数',1,1,50)}${numeric('crewQa','策划与测试人数',1,1,50)}${numeric('crewVendor','可并行外包人数',1,1,50)}${numeric('crewGpu','可并行 GPU 数',1,1,50)}</div></details>
  <details><summary>AI 口径、模型与费率</summary><p>本表以当前实际使用的 Codex 模型作为主案，可切换到 DeepSeek 单独核算。在账单填入折算成人民币的费率与套餐可用额。按量模式的三个费率留空表示未知；现有套餐足以覆盖默认用量仅是默认情景。切换供应方会清空前者费率。</p>
  <div class="pp-control"><label class="pp-input"><span>供应方情景</span><select name="provider"><option value="codex">Codex 当前所选模型</option><option value="deepseek">DeepSeek 替代模型</option></select></label>
  <label class="pp-input"><span>AI 成本进入总额的方式</span><select name="aimode"><option value="included">套餐覆盖（新增 ¥0）</option><option value="extra">按量减可用抵扣额</option><option value="gross">全部按量折算</option></select></label>
  ${numeric('ain','未缓存输入（元/百万 token）','',0,5000,.01)}${numeric('aic','缓存输入（元/百万 token）','',0,5000,.01)}${numeric('aout','输出（元/百万 token）','',0,10000,.01)}${numeric('credit','可用抵扣金额（元）',0,0,999999,.1)}</div>
  <p><small>核价入口 <a href="https://developers.openai.com/api/docs/pricing/" target="_blank" rel="noopener">OpenAI 官方定价</a> · <a href="https://api-docs.deepseek.com/quick_start/pricing/" target="_blank" rel="noopener">DeepSeek 官方定价</a>。此表不读取账号或外部价格。</small></p></details></div>
  <div data-out></div>
  ${bundleSection}
  <h3>垂直切片如何验收</h3><ol class="pp-list"><li><b>先搭灰盒</b>。第一组只做一个家园房间、一个目标地图、一组敌人、一位可救队友。打通从出征到带人回家，记录各工种工时及 GPU 时数。</li><li><b>跑出不同存档</b>。同一初始档分别救人与撤离。回家后检查队伍、地图和装备结果；退出重开再核对一次。记下失败与返场重试的路径。</li><li><b>复用后再做一关</b>。保留骨架和环境模块，换路线、目标和光照。两关按相同的成品验收口径测时，以第二关相较第一关节省的可复用工时回填模型。</li><li><b>验收后才放量</b>。旧档可读、阵亡或撤出后无重复奖励、最慢配置的帧时间达标；建立角色穿插、导航、存读档与出包缺陷清单，把实测返工加入高档估算。</li></ol>
  <details><summary>资产生产规格与取样方法</summary><div class="pp-table"><table><thead><tr><th>资产族</th><th>试制样本</th><th>过关条件</th></tr></thead><tbody>${spec.map(x=>`<tr>${x.map(s=>`<td>${s}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>
  </article>`;
  const root=host.querySelector('.pp-root'), cfg=k=>root.querySelector(`[name="${k}"]`);
  const get=k=>{const el=cfg(k);const n=el.valueAsNumber;return Number.isFinite(n)?Math.max(+el.min,Math.min(+el.max,n)):0};
  const getCrew=k=>Math.max(1,Math.trunc(get(k)));
  const controls=[...root.querySelectorAll('input[name], select[name]')];
  if(!savedProductionForm){
    try{savedProductionForm=JSON.parse(sessionStorage.getItem('swtp.production.form.v1')||'null')}catch{}
  }
  if(savedProductionForm){
    for(const el of controls){
      if(el.name==='scope'){
        if(Array.isArray(savedProductionForm.scope))el.checked=savedProductionForm.scope.includes(el.value);
      }else if(Object.hasOwn(savedProductionForm,el.name)){el.value=String(savedProductionForm[el.name]);}
    }
  }
  function remember(){
    savedProductionForm=Object.fromEntries(controls.filter(el=>el.name!=='scope').map(el=>[el.name,el.value]));
    savedProductionForm.scope=controls.filter(el=>el.name==='scope'&&el.checked).map(el=>el.value);
    try{sessionStorage.setItem('swtp.production.form.v1',JSON.stringify(savedProductionForm))}catch{}
  }
  const selected=()=>new Set([...root.querySelectorAll('input[name=scope]:checked')].map(e=>e.value));
  function calc(items,baseList){
    const rate=[get('art'),get('tech'),get('qa')], reuse=get('reuse')/100, outsource=get('outs')/100;
    const vals=[0,1].map(bound=>{
      const role=[0,0,0];let external=0,gpu=0,sku=0;
      baseList.forEach(b=>{b.d.forEach((v,i)=>role[i]+=v[bound]);gpu+=b.gpu[bound];sku+=b.buy[bound]});
      items.forEach(m=>{
        m.d.forEach((v,i)=>{
          const labor=v[bound]*(1+(m.count-1)*(1-m.f[i]*reuse));
          const contract=i===0?labor*outsource:0;
          role[i]+=labor-contract; external+=contract;
        });
        gpu+=m.gpu[bound]*m.count;
        sku+=m.buy[bound]*m.count;
      });
      role[2]+=external*.10;
      const labor=role.reduce((acc,v,i)=>acc+v*rate[i],0);
      const sum=role.reduce((a,b)=>a+b,0);
      const token=[(role[1]+role[2])*(bound?.055:.025),(role[1]+role[2])*(bound?.030:.012),(role[1]+role[2])*(bound?.018:.008)];
      const fullAi=['ain','aic','aout'].every(k=>cfg(k).value!=='')?token.reduce((s,v,i)=>s+v*get(['ain','aic','aout'][i]),0):null;
      const mode=cfg('aimode').value;
      const ai=mode==='included'?0:fullAi===null?null:mode==='gross'?fullAi:Math.max(0,fullAi-get('credit'));
      const purchase=Math.max(0,sku-get('owned'))*get('buy'),cloud=gpu*get('gpu'),contract=external*get('vendor');
      const billed=purchase+cloud+contract;
      return {role,external,gpu,sku,labor,sum,token,fullAi,ai,purchase,cloud,contract,billed,cash:ai===null?null:billed+ai,total:ai===null?null:billed+ai+labor};
    });
    return vals;
  }
  const pickBase=items=>shared.filter(b=>items.some(m=>m.base.includes(b.id)));
  const pick=(rows,k)=>rows.map(x=>x[k]);
  const pair=(rows,k,unit='')=>rows.some(x=>x[k]===null)?'待填费率':rng(pick(rows,k),1)+unit;
  const amount=(rows,k)=>rows.some(x=>x[k]===null)?'待填 AI 费率':cash(pick(rows,k));
  const stageProfiles={battle:[.22,.50,.22,.06],party:[.16,.25,.50,.09],maps:[.19,.24,.48,.09],territory:[.12,.34,.43,.11],home:[.17,.30,.44,.09],gear:[.20,.25,.46,.09],photo:[.15,.22,.53,.10],ship:[.06,.10,.16,.68]};
  function schedule(items,baseList){
    const components=[...items.map(m=>({v:calc([m],[]),f:stageProfiles[m.id]})),...baseList.map(b=>({v:calc([],[b]),f:[.61,.30,.06,.03]}))];
    const accumulated=[0,0];
    return ['共用系统与灰盒','完整垂直切片','批量内容与交叉集成','兼容、性能与版本回归'].map((n,stage)=>{
      const durations=[0,1].map(k=>{
        const demand=[0,0,0,0,0];
        components.forEach(x=>{const v=x.v[k];[...v.role,v.external,v.gpu].forEach((a,i)=>demand[i]+=a*x.f[stage])});
        const cap=[getCrew('crewArt')*5,getCrew('crewTech')*5,getCrew('crewQa')*5,getCrew('crewVendor')*5,getCrew('crewGpu')*80];
        return Math.max(...demand.map((a,i)=>a/cap[i]));
      });
      const start=[...accumulated];durations.forEach((w,k)=>accumulated[k]+=w);
      return {n,start,end:[...accumulated],durations};
    });
  }
  function draw(){
    const ids=selected(),items=mods.filter(m=>ids.has(m.id)),baseList=pickBase(items),whole=calc(items,baseList),baseCost=calc([],baseList),inc=calc(items,[]),w=schedule(items,baseList),span=x=>`${fmt(x[0],1)}–${fmt(x[1],1)}`;
    const stat=(name,val,tip)=>`<div class="pp-stat"><span>${name}</span><b>${val}</b><small>${tip}</small></div>`;
    const label=cfg('aimode').value==='gross'?'含 AI 折算的直接支出':'现金支出';
    const roleNames=roles.join(' / ');
    const tBody=mods.map(m=>{
      const cost=calc([m],[]),solo=calc([m],pickBase([m]));
      return `<tr><td><b>${m.name}</b>${ids.has(m.id)?'':'<br><small>未计本案</small>'}</td><td>${m.count} ${m.unit}</td><td>${pair(cost,'sum')}<br><small>${amount(cost,'total')}</small></td><td>${pair(solo,'sum')}<br><small>${amount(solo,'total')}</small></td><td>${pickBase([m]).map(b=>b.name).join('、')}</td></tr>`;
    }).join('');
    const phaseNote=['初始角色、存读档、空间模块可联调','救援与撤退到达不同归宅结果，并通过读档','用第二组实际吞吐回填同伴、地图、衣装','冷启动、存档迁移与目标设备回归都通过'];
    const sources=mods.map(m=>`<tr><td>${m.name}</td><td>${m.src}</td><td>${m.u}。首件三工种人日依次 ${m.d.map(x=>rng(x,1)).join(' / ')}。可复用工作占比 ${m.f.map(x=>fmt(x*100)+'%').join(' / ')}。</td><td>${rng(m.gpu)} 机时；补件 ${rng(m.buy)} 包</td></tr>`).join('');
    for(const p of packages){
      const member=mods.filter(m=>p.modules.includes(m.id)),part=calc(member,[]),solo=calc(member,pickBase(member));
      const active=member.filter(m=>ids.has(m.id)).length;
      const target=root.querySelector(`[data-pack-cost="${p.slug}"]`);
      target.innerHTML=`<p><b>预算工作包</b>　${member.map(m=>m.name).join('、')}；当前全案已勾选 ${active}/${member.length}。</p><p>已有共享基础时增量 ${pair(part,'sum',' 内部人日')}，含人工 ${amount(part,'total')}。从零单做 ${pair(solo,'sum',' 内部人日')}，含人工 ${amount(solo,'total')}。</p>`;
    }
    const counted=whole.some(x=>x.ai===null);
    root.querySelector('[data-out]').innerHTML=`<h3>本案合计</h3><p>${items.length} 项模块调用 ${baseList.length} 套共用基础。每个人日按 8 小时，每周 5 个工作日。</p>
    <div class="pp-money">${stat('内部工作量',pair(whole,'sum',' 人日'),`美术 ${rng(whole.map(x=>x.role[0]),1)} 人日；其余见分项`)}${stat(label,amount(whole,'cash'),`不含内部人工估值`)}${stat('含内部人工的预算',amount(whole,'total'),`内部人工 ${amount(whole,'labor')}`)}${stat('预计日历工期',span(w[w.length-1].end)+' 周','各阶段按最慢工种或机器容量')}</div>
    ${counted?`<p class="pp-warn">已知现金小计 ${amount(whole,'billed')}。尚未给出所选模型三项实际费率，AI 与总额待定。</p>`:''}
    <details open><summary>工作量、现金与机器怎样组成</summary><div class="pp-table"><table><thead><tr><th>范围</th><th>内部人日</th><th>人工估值</th><th>外包人日 / 现金</th><th>购置 / GPU 现金</th><th>机时</th></tr></thead><tbody>
    ${[['共用基础仅计一次',baseCost],['模块增量合计',inc],['全案去重',whole]].map(([n,rs])=>`<tr><td>${n}</td><td>${pair(rs,'sum')}</td><td>${amount(rs,'labor')}</td><td>${pair(rs,'external')} / ${amount(rs,'contract')}</td><td>${amount(rs,'purchase')} / ${amount(rs,'cloud')}</td><td>${pair(rs,'gpu')} h</td></tr>`).join('')}</tbody></table></div>
    <p>全案三工种人日按${roleNames}排序为 ${[0,1,2].map(i=>rng(whole.map(x=>x.role[i]),1)).join(' / ')}。外包工时从内部美术移出，合同另算，另留外包量的 10% 做内部验收。库存补件与 AI 抵扣在全案只扣一次，分项表各行作为独立情景时的折扣不能相加。</p>
    <p>GPU 用于烘焙、编译和自动性能回放，规划量 ${pair(whole,'gpu')} 小时。战斗与拍摄用玩家设备实时渲染。默认外采是材质、模块、动作或音频的可替代功能包；选定范围的全新补件估量 ${pair(whole,'sku')} 个包，以实际库存和使用许可复核。这里没有已查价的具体 SKU。</p>
    <p>AI 用量采用程序及策测每内部人日 2.5–5.5 万未缓存输入、1.2–3 万缓存输入、0.8–1.8 万输出 token 的试用假设。合计按这三项依次为 ${[0,1,2].map(i=>rng(whole.map(x=>x.token[i]),2)).join(' / ')} 百万 token。按所填费率全量折算 ${amount(whole,'fullAi')}，本案计入 ${amount(whole,'ai')}。未计硬件购置、配音演员、宣发、平台分成、税费和上线后的长期维护。</p></details>
    <h3>多做一项，以及单做一项</h3><div class="pp-table"><table><thead><tr><th>模块</th><th>规划单位</th><th>共用基础已就绪<br>内部人日 / 含人工预算</th><th>从零单独制作<br>内部人日 / 含人工预算</th><th>需要的共用基础</th></tr></thead><tbody>${tBody}</tbody></table></div>
    <details><summary>每项工作量从哪里来</summary><p>低档预计管线熟悉、一次迭代即通过；高档预留二次绑定、调参与目标机回归。每组第一件按全工时计，之后每件节省「首件工作 × 该工种可复用占比 × 成功沿用率」。一个预算工作日为连续投入 8 小时。全案去重取共用基础的并集。</p>
    <div class="pp-table"><table><thead><tr><th>模块</th><th>本机依据与规划数量</th><th>首件人工与复用假设</th><th>每件机器与补件</th></tr></thead><tbody>${sources}</tbody></table></div>
    <div class="pp-table"><table><thead><tr><th>共用基础</th><th>交付物</th><th>三工种人日</th><th>机时 / 补件</th></tr></thead><tbody>${shared.map(b=>`<tr><td>${b.name}</td><td>${b.u}</td><td>${b.d.map(x=>rng(x)).join(' / ')}</td><td>${rng(b.gpu)} h / ${rng(b.buy)} 包</td></tr>`).join('')}</tbody></table></div></details>
    <h3>按依赖排期</h3><p>工种可在同一阶段并行，四个阶段依次交接。每阶段按三类内部人力、外包人力和机器的最长周期排期，默认单 GPU 每周有效运行 80 小时。表中列出阶段自身周数及从立项开始的累计位置。</p>
    <div class="pp-table"><table><thead><tr><th>阶段</th><th>本阶段（周）</th><th>结束于第几周</th><th>可检查的交接件</th></tr></thead><tbody>${w.map((s,i)=>`<tr><td>${s.n}</td><td>${span(s.durations)}</td><td>${span(s.end)}</td><td>${phaseNote[i]}</td></tr>`).join('')}</tbody></table></div>
    <p><small>排期与现金均为低置信的产能情景。单独勾选模块时，阶段按该模块所需的工作量折算；验收件可按所选功能缩减。上限没有覆盖方向推翻、整套角色重做、人员更替或审批等待。</small></p>`;
  }
  root.addEventListener('input',()=>{remember();draw()});
  root.addEventListener('change',e=>{
    if(e.target===cfg('provider'))['ain','aic','aout'].forEach(k=>{cfg(k).value=''});
    remember();draw();
  });
  draw();
  if(current){
    const target=root.querySelector(`[data-pack="${current.slug}"]`);
    target.classList.add('pp-current');
    requestAnimationFrame(()=>requestAnimationFrame(()=>{if(target.isConnected){target.querySelector('summary').focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:'instant'})}}));
  }
}
window.renderProduction=renderProduction;
})();