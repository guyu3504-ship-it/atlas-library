(function(){
'use strict';
const number=(n,d=0)=>Number(n).toLocaleString('zh-CN',{minimumFractionDigits:d,maximumFractionDigits:d});
const groupNames={desktop:'桌面人物与演出素材',mobile:'移动规格精灵',mobileOther:'移动其他文件',demo:'联动试玩内容',soundtrack:'主游戏音乐',sfx:'主游戏音效目录',wardrobe:'内置工坊服装',core:'主应用根目录及其他子项',dependencies:'依赖模块',shell:'应用外壳'};
const style=()=>{if(document.getElementById('he-craft-layout'))return;let el=document.createElement('style');el.id='he-craft-layout';el.textContent=`
.he-craft{width:100%;max-width:1280px;margin:auto;line-height:1.62}.he-craft *{box-sizing:border-box}.he-craft h1,.he-craft h2,.he-craft h3{line-height:1.25;letter-spacing:.01em}.he-craft h1{font-size:clamp(27px,3.5vw,44px);margin:0 0 .22em}.he-craft h2{margin:1.35em 0 .5em;font-size:clamp(20px,2vw,29px)}.he-craft h3{font-size:17px;margin:.2em 0 .4em}.he-craft p{margin:.35em 0 .75em}.he-craft small{font-size:12px}.he-craft .muted,.he-craft small{opacity:.78}.he-craft .he-kicker{text-transform:uppercase;letter-spacing:.13em;font-size:11px;font-weight:700}.he-craft .he-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:13px}.he-craft .he-metric,.he-craft .he-card,.he-craft details.he-fold{border:1px solid #a58e7875;border-radius:6px;padding:15px;background:rgba(169,128,104,.07);min-width:0}.he-craft .he-metric strong{display:block;font-size:clamp(23px,2.5vw,36px);line-height:1.2}.he-craft figure{margin:0}.he-craft img{width:100%;height:auto;display:block;border-radius:3px}.he-craft figcaption{font-size:12px;opacity:.78;margin:.45em 0}.he-craft .he-table{overflow-x:auto;max-width:100%;margin:.75em 0 1.3em}.he-craft table{font-size:14px;width:100%;border-collapse:collapse;line-height:1.45}.he-craft td,.he-craft th{border-bottom:1px solid #a58e7855;text-align:left;vertical-align:top;padding:9px 8px}.he-craft tbody td:first-child{font-weight:600}.he-craft td code,.he-craft code{overflow-wrap:anywhere;font-size:12px}.he-craft .he-fold{margin:.65em 0}.he-craft summary{cursor:pointer;font-weight:650}.he-craft .he-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,187px),1fr));gap:8px 18px;margin:.65em 0}.he-craft .he-fields label{display:grid;gap:4px;font-size:13px}.he-craft .he-field,.he-craft select{max-width:100%;padding:6px 9px;line-height:1.4;border:1px solid #a58e7880;border-radius:4px;background:#faf3e7;color:#332b29}.he-craft .he-checks{display:flex;flex-wrap:wrap;gap:6px 14px}.he-craft .he-checks label{font-size:14px;cursor:pointer}.he-craft .he-amount{white-space:nowrap}.he-craft .he-statline{padding:.8em 1em;border-left:3px solid #bb8e63;background:rgba(169,128,104,.09)}.he-craft a{text-underline-offset:.2em}.he-craft .he-links{display:flex;gap:14px;flex-wrap:wrap}.he-craft dt{font-weight:bold}.he-craft dd{margin:0 0 9px}.he-craft .he-order{padding-left:1.5em}.he-craft .he-order li{padding:4px 0}.he-craft .he-samples{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}@media(max-width:650px){.he-craft .he-samples{grid-template-columns:1fr}.he-craft .he-samples figure{max-width:420px}.he-craft .he-table{margin-right:0}.he-craft th,.he-craft td{padding:7px 4px;font-size:12px}.he-craft .he-card,.he-craft .he-metric{padding:11px}}
`;document.head.append(el)};
const table=(columns,rows)=>'<div class="he-table"><table><thead><tr>'+columns.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(t=>'<td>'+t+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const metrics=rows=>'<div class="he-grid">'+rows.map(([v,n])=>'<div class="he-metric"><strong>'+v+'</strong>'+n+'</div>').join('')+'</div>';
const head=(title,desc)=>'<div class="he-kicker">Happy Endings · Windows 1.0.23</div><h1>'+title+'</h1><p>'+desc+'</p>';
function renderAssets(host){
 style();const d=window.HE_ASSETS;if(!d){host.textContent='缺少本机资产统计文件。';return}
 host.innerHTML='<section class="he-craft">'+head('资产与视听','按文件、图层和动作三种单位读取同一个安装包。下方可逐条检查 51 个服务条目如何映射到素材。')+
 metrics([[number(d.total),'ASAR 文件登记项'],[number(d.allUnique),'不同文件内容 · SHA-256'],[number(d.declaredBaseFrames),'内置服务的基础动作帧位'],['51','内置服务条目 · 普通 46 / 专属 5']])+
 '<h2>从房间和大堂认出游戏的两种状态</h2><div class="he-samples">'+[['lobby','大堂 · 日间','app/backgorund_day.png'],['night','大堂 · 夜间','app/background_night.png'],['room','服务房 · 日间','app/empty_massage_room_bg.png']].map(([file,t,path])=>'<figure><img src="media/craft-'+file+'.jpg" alt="'+t+'的空场景取样"><figcaption>'+t+' · <code>'+path+'</code></figcaption></figure>').join('')+'</div><p>大堂用作接待空间，房间底图给角色和操作反馈留出表演区域。常规主题分大堂、房间两处，各有日夜底图。六套附加主题各存两张底图；中央配置另列招牌填色、边框、文本等参数。上图缩小自原始静态背景，实际人物与界面另行叠加。</p>'+
 '<h2>影像规模怎样算</h2>'+table(['实物层','核对方法','本机结果'],[
 ['桌面动作帧','桌面精灵目录的半尺寸索引 PNG，按完整文件哈希归并。','7,274 个文件，4,930 种字节内容。'],
 ['移动规格','移动精灵目录按帧索引图与整图集分开。','8,539 个 PNG，含 145 个 atlas.idx.png。与桌面能按规范路径配对的 7,234 张中，7,186 对字节相同。'],
 ['待机造型','桌面的模块 SVG 目录，每组 8 张。','145 组 × 8 = 1,160。身体占 38 个造型号 × 3 套体形 × 8；另有 6 组脸、12 组头发、11 组头饰和 2 组背部组件。'],
 ['服务时序','读取普通表、Aurelia 专属表、基础动作常量；每个服务的名义时长 = 帧位数 ÷ 指定帧率。','普通 389 帧位，传奇专属 40 帧位。各播一轮合计桌面 '+number(d.nominalDesktopSeconds,2)+' 秒，移动性能模式 '+number(d.nominalMobileSeconds,2)+' 秒。'],
 ['音乐与服务音效','主音乐目录和 SOUNDTRACKS；sfx/service 中按名称前缀归组。','6 首背景音乐，12 组服务声每组 3 个 MP3，共 36 个。另有联动试玩音乐 1 首。'],
 ['工坊资料','内置自定义服饰包和编辑器常量。','6 个 .heoutfit 随安装包交付；服装编辑画布 100 × 200，调色板上限 96。联网作品数量未知。']
 ])+
 '<p class="he-statline">一个 8 帧动作可以叠加不同发型、体形、着色，也可以无限循环。50.27 秒仅将各个基本动作的指定循环各加一次；屏幕停留、重复、玩家操作、用户创作和其他动画均另计。</p>'+
 '<h2>查一个服务的资产</h2><label>内置条目 <select data-clip aria-label="选择服务条目">'+d.storySequences.map(s=>'<option value="'+s.id+'">'+(s.id>=100?'Aurelia 专属':'普通服务')+' #'+s.id+'</option>').join('')+'</select></label><div class="he-card" data-clip-info aria-live="polite"></div>'+
 '<h2>同一动作怎样换造型</h2><div class="he-grid"><article class="he-card"><h3>分层和遮挡</h3><p>读取服务目录、体形标记和发型号后，加载身体与头发。指定组合可补发梢修正层，并追加前景身体层。换一套发型仍使用该动作的帧号和节拍。</p><small>app/main.js · sceneVariantFrameUrls</small></article><article class="he-card"><h3>同一帧的两种导出</h3><p>以入门动作第 1 帧为例，普通 PNG 为 2,500 × 2,000，桌面半尺寸索引图和移动版索引图都为 1,250 × 1,000。角色调色和各帧同步才决定游戏里可见的结果。</p><small>app/sprites/massage/frame-01.png · idxHalfFrameUrl</small></article><article class="he-card"><h3>声音和动作共用时间点</h3><p>场景精灵在动画开始、更新时传入服务 ID、当前帧索引和帧总数，供声音模块判定。UI 和经营状态还有命中、支付、升档及警报等事件键。听感、声像和混音舒适度需实机耳听。</p><small>app/world.js · _wireSceneSfxFrames　app/sound.js</small></article></div>'+
 '<details class="he-fold"><summary>查看 '+number(d.total)+' 个文件的目录口径、体积和代码依据</summary>'+table(['归属','文件数','未压缩文件体合计','区内不同哈希'],Object.entries(d.groups).map(([k,v])=>[groupNames[k]||k,number(v.files),number(v.bytes/1048576,2)+' MiB',number(v.unique)]))+
 '<p>每个文件按首个匹配的目录归属计一次；同一哈希可能出现在多组。安装清单 '+number(d.installBytes)+' 字节，app.asar 容器 '+number(d.asarBytes)+' 字节，SHA-256 <code>'+d.asarSha256+'</code>。素材中包括随包适配资源和另作联动试玩，开发源文件、采购授权和联机数据无完整清单。</p><p>高置信度来自容器目录、逐文件哈希与对应 JS 定义。美术工种分工和生产顺序为研究推算。</p></details>'+
 '<div class="he-links"><a href="#canvas/room">房间与底图</a><a href="#canvas/coach">员工与造型</a><a href="#canvas/album">演出与收集</a><a href="../../notes/evidence.html">逐文件清单（CSV）</a><a href="../../notes/evidence.html">结构化统计（JSON）</a><a href="#budget">制作预算与切片 →</a><a href="#canvas">回到画布 →</a></div></section>';
 const select=host.querySelector('[data-clip]'),detail=host.querySelector('[data-clip-info]');function change(){const s=d.storySequences.find(r=>r.id===Number(select.value));detail.innerHTML='<h3>'+s.frames+' 帧 / '+s.fps+' fps</h3><p>单轮 '+number(s.frames/s.fps,2)+' 秒。桌面目录及同动作的身体、发型、遮挡变体共 '+s.dirs+' 个目录、'+s.desktopFiles+' 个文件，'+s.unique+' 个不同文件哈希。该数包含同一帧的导出或分层版本。</p><code>'+s.path+'</code><br><small>时序来源　app/data.js · '+s.ref+'　/　播放　app/world.js · ensureMassageAnims</small>'}select.onchange=change;change();
}
window.renderAssets=renderAssets;
const workNames=['像素美术与技术美术','程序与工具','设计、声音与测试'];
// Unit days per original deliverable. Role vectors use a base effort and a high-effort multiplier.
const shared={
 pipeline:{label:'像素尺寸、调色与导出规范',lo:[7,5,2],hi:[13,9,4]},
 runtime:{label:'共同状态、事件、存读档与界面骨架',lo:[3,11,5],hi:[6,20,9]},
 audio:{label:'分轨、事件时钟与混音模板',lo:[0,3,3],hi:[1,6,6]}};
const packs=[
 ['venue','大堂、房间与换景','2 个基础空间的日夜图、6 套附加主题各 2 图。按 16 张完成稿；共用构图另算复用。',16,[.8,.08,.1],[1.8,.2,.22],.7,['pipeline','runtime'],'room'],
 ['idle','人物待机和组合换色','38 组身体、6 组脸、12 组发、11 组头饰、2 组背饰，共 69 个母件。身体再做 2 档体形，工作已含在单价。',69,[.35,.06,.08],[.9,.14,.2],.55,['pipeline','runtime'],'coach'],
 ['ordinary','常规服务动作','46 个原创短循环，每个含姿势定稿、基础关键帧、发型与身体遮挡适配和每帧复核。',46,[1.55,.18,.33],[3.6,.55,.75],.38,['pipeline','runtime','audio'],'income'],
 ['special','专属角色与演出','1 名独立角色的 5 个服务循环；首套角色设计与待机均摊进这 5 件。',5,[1.5,.2,.35],[3.5,.6,.85],.22,['pipeline','runtime','audio'],'album'],
 ['systems','经营、手动服务及成长','按接待、评定、员工、场馆、风险、跨周目、收集 7 组模块各做一轮状态实现与回归。',7,[.65,3.0,1.8],[1.5,6.5,4.2],.2,['runtime'],'income'],
 ['workshop','服装与场景编辑','2 个编辑器，工作包含绘制或排帧、序列化、导入导出和共享界面；云端持续运营另计。',2,[1.25,6.5,2.8],[3.0,14.0,6.0],.28,['pipeline','runtime'],'album'],
 ['sound','配乐、采样与反馈','6 首背景乐与 12 组录音事件按首次声库选配和剪辑计 18 项，另做合成反馈映射。原创全曲作曲与专业棚录须重估。',18,[.04,.08,.4],[.08,.2,1.1],.37,['audio','runtime'],'income'],
 ['release','集成与发行检查','4 个回归包：存读档迁移、窗口与性能、平台与本地化、全流程连跑。联动试玩是独立范围。',4,[.35,2,1.7],[.8,4.5,3.6],.12,['runtime'],'album']
];
const defaults={rate0:800,rate1:1000,rate2:700,reuse:40,people:3,gpuRate:1.8,machineSeconds:2,repeat:20,buy:0,extra:0,external:0,outPct:0,aiIn:0,aiCached:0,aiOut:0,aiInRate:0,aiCacheRate:0,aiOutRate:0,allow:0,fx:7.0,usd:0};
const inputs=Object.assign({},defaults);const enabled=new Set(packs.map(p=>p[0]));let aiVendor='OpenAI / Codex';
const altFees={};const fmt=(n)=>'¥'+number(n);const range=(a,b,formatter)=>formatter(a)+'–'+formatter(b);
const numeric=(key,label,step=1,max=1e8)=>'<label>'+label+'<input class="he-field" data-param="'+key+'" type="number" min="0" max="'+max+'" step="'+step+'" value="'+inputs[key]+'"></label>';
function renderBudget(host){style();host.innerHTML='<section class="he-craft">'+head('原创同规模制作估算','以二维像素经营游戏为假设，按可制作的母件、循环、系统与验收包反推人日。单位工价与工时均为规划输入，原作团队实际成本未知。')+
 '<div class="he-card"><h3>本次估算范围</h3><div class="he-checks">'+packs.map(p=>'<label><input type="checkbox" data-pack="'+p[0]+'" '+(enabled.has(p[0])?'checked':'')+'> '+p[1]+'</label>').join('')+'</div><p class="muted">勾一项可看从零做这一项的成本；勾多项时，共用基础在总额中只算一次。</p><div class="he-fields">'+numeric('reuse','可复用部分的节省比例（%）',5,100)+numeric('people','团队内部全时等效人数',.5,100)+workNames.map((r,i)=>numeric('rate'+i,r+'日薪（元）',50)).join('')+'</div></div>'+
 '<details class="he-fold"><summary>外包、资源采购、机器与 AI 单价</summary><p>未填的现金项按零元情景测算。此页没有联网询价。可填自己的已付金额、供应商报价或预算上限。</p><div class="he-fields">'+numeric('outPct','外包替代内容制作人工比例（%）',5,100)+numeric('external','外包合同总价（人民币）',100)+numeric('buy','人民币采购包总价',100)+numeric('usd','美元采购包总价',10)+numeric('fx','美元采购折算汇率',.01,999)+numeric('extra','其他现金（含外购声音/服务）',100)+numeric('machineSeconds','每份导出文件处理秒数',.2)+numeric('repeat','重导余量（%）',5,500)+numeric('gpuRate','本地或租机成本（元/机时）',.1)+'</div><p>采购可填像素音效库、商业许可背景乐等实际缺件，既有资源只填新增花费。外包按比例扣减本案可变人日，再单列整份合同。外包比例大于零但未给合同价时，含人工总额列为待报价。</p>'+
 '<h3>AI 用量情景</h3><div class="he-fields"><label>模型方案<select data-vendor><option>OpenAI / Codex</option><option>DeepSeek</option></select></label>'+numeric('aiIn','未缓存输入（百万 tokens）',.01)+numeric('aiCached','缓存输入（百万 tokens）',.01)+numeric('aiOut','输出（百万 tokens）',.01)+numeric('aiInRate','未缓存输入（元 / 百万）',.1)+numeric('aiCacheRate','缓存输入（元 / 百万）',.1)+numeric('aiOutRate','输出（元 / 百万）',.1)+numeric('allow','可抵扣的既有额度（人民币等值）',1)+'</div><p>两案任选其一并分别保留单价。全量折算 − 既有额度，最低为零，作为新增现金。实际型号、套餐余量、参考日期与价格取你自己的最新报价；输入用量却未给对应单价时标记待报价。</p></details>'+
 '<div data-calc aria-live="polite"></div>'+
 '<h2>依赖顺序与切片验收</h2><ol class="he-order"><li><b>先锁定整套尺度。</b>用一间店、一位员工、一名顾客验证人物锚点、背景留白、昼夜对比和最低显示尺寸。保存可重导源稿、统一调色表和命名清单。</li><li><b>接通一笔订单。</b>从大堂接单到手动服务，分别走一次完成与未达目标，回到相同界面核对余额、评价及下次能做的事。演出各用一组原创短循环即可验收。</li><li><b>测一次真正的复用。</b>在同一服务上换第二套发型和第二种体形，逐帧检查前后景穿插、透明边缘、色带和滚动帧；记录母件与变体各自的增量工时。</li><li><b>压测成长与持久化。</b>将员工、房间、收集和跨周目接入同一状态模型。为即时服务与营业期间自动服务分别做结算回归，验证保存、关闭与再进入后的界面。</li><li><b>最后拓展主题、工坊和音频。</b>先验证一份原创服装的导入、叠层与回读，之后才批量制作其他套装；用相同动作重复触发检验音效变化率和疲劳感。</li></ol>'+
 '<div class="he-statline">低成本替代：先只做共享姿态和 2 组能区分轮廓的发型；可以验证经营与换装的联系，暂不能评估大量造型的遮挡修补和收集价值。以上顺序是原创项目建议；安装包只证明交付物与依赖关系，未公开原团队排期。</div><p class="he-links"><a href="#assets">查实际资产与循环 →</a><a href="#canvas/income">回报与营业画布 →</a></p></section>';
 const out=host.querySelector('[data-calc]'),vendor=host.querySelector('[data-vendor]');vendor.value=aiVendor;
 const get=key=>Math.max(0,Number(inputs[key])||0);const rate=()=>workNames.map((_,i)=>get('rate'+i));const val=(a,b)=>a.reduce((t,x,i)=>t+x*b[i],0);const sum=a=>a.reduce((n,c)=>n+c,0);
 function compute(){const list=packs.filter(p=>enabled.has(p[0]));const keys=new Set(list.flatMap(p=>p[7]));const wages=rate(),r=get('reuse')/100,outRatio=get('outPct')/100;
  function pkg(p,high){const vec=p[high?5:4];return vec.map(x=>x*p[3]*(1-r*p[6]))}
  function base(ids,high){const acc=[0,0,0];for(const k of ids)shared[k][high?'hi':'lo'].forEach((v,i)=>acc[i]+=v);return acc}
  function one(high){const A=base(keys,high),B=[0,0,0];for(const p of list)pkg(p,high).forEach((v,i)=>B[i]+=v);const staff=A.map((x,i)=>x+B[i]*(1-outRatio));return {staff,labor:val(staff,wages),shared:A,gross:sum(A)+sum(B),outsourced:sum(B)*outRatio}}
  const lo=one(false),hi=one(true);
  const exportCounts={venue:16,idle:1160,ordinary:389,special:40};const exportUnits=list.reduce((acc,p)=>acc+(exportCounts[p[0]]||0),0);
  const machineH=exportUnits*get('machineSeconds')*(1+get('repeat')/100)/3600;
  const wanted=[[get('aiIn'),get('aiInRate')],[get('aiCached'),get('aiCacheRate')],[get('aiOut'),get('aiOutRate')]];const unknown=list.length&&(wanted.some(([qty,fee])=>qty>0&&!fee)||outRatio>0&&!get('external'));const aiFull=list.length?wanted.reduce((acc,[qty,fee])=>acc+qty*fee,0):0;
  const aiNew=Math.max(0,aiFull-get('allow'));const cash=list.length?get('buy')+get('usd')*get('fx')+get('external')+get('extra')+aiNew+machineH*get('gpuRate'):0;
  const ppl=Math.max(.5,get('people')),days=(n)=>number(n,1);
  out.innerHTML='<h2>当前范围</h2>'+metrics([[list.length+' / '+packs.length,'已纳入的内容模块'],[range(sum(lo.staff),sum(hi.staff),days),'内部人日 · 每日 8 小时'],[unknown?'待报价':fmt(cash),'情景现金支出'],[unknown?'待报价':range(lo.labor+cash,hi.labor+cash,fmt),'含内部人工估值的全案成本']])+
  '<p class="muted">默认假设设备、软件及声音授权均已有，全部内部制作；默认现金只计基础导出机时。需要新增授权、录音、外包或平台服务时，可在上方填入报价。</p><p class="he-statline">共享基础 '+range(sum(lo.shared),sum(hi.shared),days)+' 人日；计入一次。美术 '+range(lo.staff[0],hi.staff[0],days)+' 人日，程序 '+range(lo.staff[1],hi.staff[1],days)+' 人日，设计、声音与测试 '+range(lo.staff[2],hi.staff[2],days)+' 人日。内部劳动估值 '+range(lo.labor,hi.labor,fmt)+'。</p>'+
  table(['工作包与单位','已有基础时的增量（人日）','独立开工（人日）','工作量依据'],list.map(p=>{let x=sum(pkg(p,false)),y=sum(pkg(p,true));return [p[1]+' × '+p[3],range(x,y,days),range(x+sum(base(new Set(p[7]),false)),y+sum(base(new Set(p[7]),true)),days),p[2]+' <a href="#canvas/'+p[8]+'">画布</a>']}))+
  '<p class="muted">表内工作包人日含内外部总工作量。可复用比例只施加在每包可共享的工序，约占 12%–70%；原始工时使用全原创参考范围，返修较多的方案取上界。</p>'+
  '<details class="he-fold"><summary>查看工种、现金和机时的计算口径</summary>'+table(['共享项目','前置 / 产出','人工小计（人日）'],Array.from(keys,k=>[shared[k].label,{pipeline:'共用原画比例、图层导出、锚点与预览',runtime:'共用状态、回读、UI 控件和持续反馈',audio:'共用声音事件与混音接口'}[k],range(sum(shared[k].lo),sum(shared[k].hi),days)]))+
  '<p>外包替代 '+range(lo.outsourced,hi.outsourced,days)+' 人日。现金包括自填采购、外包、其他支出、AI 新增和机器使用费；合同已含人工只计一次。可计现金小计 '+fmt(cash)+'。AI 全量等值 '+fmt(aiFull)+'；新增 '+fmt(aiNew)+'。'+(unknown?'有用量缺单价或外包缺报价，金额需补齐。':'')+'</p>'+
  '<p>机器估算按所选模块的 '+number(exportUnits)+' 个基础导出单位 × 每份 '+number(get('machineSeconds'),1)+' 秒 × (1 + '+number(get('repeat'))+'%) = '+number(machineH,2)+' 机时；机器成本 '+fmt(machineH*get('gpuRate'))+'。单位为底图、待机层帧和动作母版帧的单次处理。全组合验证需用实际变体导出数重新测。二维实时描画的游戏画面没有逐帧离线影片预算。</p>'+
  '<p>在 '+number(ppl,1)+' 人、每周 5 个工作日的假设下，按内部人日均摊需要 '+range(sum(lo.staff)/(ppl*5),sum(hi.staff)/(ppl*5),days)+' 个产能周。实际日历还取决于美术审核、程序和外包交接；以首个纵向切片记录的等待时间校正。硬件购置、渠道分成、售后与长期云服务可另填。</p></details>';
 }
 host.querySelectorAll('[data-pack]').forEach(e=>e.onchange=()=>{if(e.checked)enabled.add(e.dataset.pack);else enabled.delete(e.dataset.pack);compute()});
 host.querySelectorAll('[data-param]').forEach(e=>e.oninput=()=>{const x=Math.min(Number(e.max),Math.max(Number(e.min),Number(e.value)||0));inputs[e.dataset.param]=x;compute()});
 vendor.onchange=()=>{const rates=['aiInRate','aiCacheRate','aiOutRate'];altFees[aiVendor]=rates.map(k=>inputs[k]);aiVendor=vendor.value;const vals=altFees[aiVendor]||[0,0,0];rates.forEach((k,i)=>{inputs[k]=vals[i];host.querySelector('[data-param="'+k+'"]').value=vals[i]});compute()};compute();
}
window.renderBudget=renderBudget;
})();