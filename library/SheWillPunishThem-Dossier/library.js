(() => {
  'use strict';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt = value => Number(value || 0).toLocaleString('en-US');
  const kinds = {home:'宫殿住宅', friendly:'友好地点', city:'城镇领地', fieldarmy:'野外部队', camp:'据点', helllegion:'地狱军团', survival:'生存竞技', rescue:'同伴救援', siegearmy:'攻城军队'};
  const sGroups = {Checkpoints:'据点', Cities:'城市', Skirmishes:'遭遇战', Rescues:'营救', Homes:'住宅', Arts:'美术场景', Arena:'竞技场', Friendly:'友好地点', System:'系统', Root:'根目录'};
  const rGroups = {items:'道具', 'clothes prefabs':'服装预制体', customization:'外观定制', buildings:'建造', poses:'姿势', affixes:'词缀', achievements:'成就', 'lingerie sets':'服装组合', companions:'同伴', 'companion preset':'同伴预设', magics:'法术', minions:'仆从', textures:'纹理', materials:'材质', shaders:'着色器'};
  const typeZh = {Material:'材质',Texture2D:'二维纹理',Mesh:'网格',AnimationClip:'动画片段',AudioClip:'音频片段',AnimatorController:'动画控制器',Sprite:'精灵图',TerrainData:'地形数据',ParticleSystem:'粒子系统',GameObject:'游戏对象',Transform:'变换组件',SkinnedMeshRenderer:'蒙皮网格渲染器'};
  function addStyle(){
    if(document.getElementById('evidence-library-styles')) return;
    const st=document.createElement('style');st.id='evidence-library-styles';
    st.textContent='.swlib{max-width:1320px;margin:0 auto;--ev-line:rgba(151,131,124,.36);--ev-tint:rgba(153,128,118,.09);--ev-accent:var(--accent,#ac8262);line-height:1.55}.swlib *{box-sizing:border-box}.swlib h2,.swlib h3,.swlib p{margin:0}.swlib .ev-title{font:inherit;font-size:clamp(1.72rem,3vw,2.65rem);font-weight:620;letter-spacing:-.05em;line-height:1.15}.swlib .ev-intro{margin:.66rem 0 1.3rem;max-width:66rem;opacity:.85}.swlib .ev-note,.swlib .ev-mini{font-size:.87rem;opacity:.84}.swlib .ev-mini{font-size:.79rem}.swlib .ev-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:1rem 0 1.35rem;border:1px solid var(--ev-line);border-radius:10px;overflow:hidden}.swlib .ev-fact{padding:.72rem 1.1rem;display:grid;gap:.04rem;background:var(--ev-tint)}.swlib .ev-fact+.ev-fact{border-left:1px solid var(--ev-line)}.swlib .ev-fact strong{font-size:1.4rem;font-variant-numeric:tabular-nums;line-height:1.3}.swlib .ev-pills,.swlib .ev-mode,.swlib .ev-filters,.swlib .ev-pager{display:flex;flex-wrap:wrap;align-items:center;gap:.48rem}.swlib button,.swlib select,.swlib input{font:inherit;color:inherit;background:transparent;border:1px solid var(--ev-line);border-radius:6px;padding:.42rem .68rem;line-height:1.35}.swlib button{cursor:pointer}.swlib select option{color:CanvasText;background:Canvas}.swlib button[aria-pressed=true]{background:var(--ev-tint);border-color:var(--ev-accent);box-shadow:inset 0 -2px var(--ev-accent)}.swlib button:focus-visible,.swlib a:focus-visible,.swlib select:focus-visible,.swlib input:focus-visible,.swlib summary:focus-visible{outline:2px solid var(--ev-accent);outline-offset:2px}.swlib button:disabled{opacity:.42;cursor:default}.swlib .ev-mode{margin:1.1rem 0}.swlib .ev-filters{margin:1rem 0 .8rem}.swlib .ev-filters input{flex:1 1 17rem;min-width:10rem}.swlib .ev-section{margin:1.2rem 0;padding:1.15rem;border:1px solid var(--ev-line);border-radius:10px}.swlib .ev-section h3{font-size:1.14rem;margin-bottom:.35rem}.swlib .ev-table{overflow:auto;margin:.6rem 0}.swlib table{width:100%;border-collapse:collapse;font-size:.9rem;text-align:left}.swlib th,.swlib td{padding:.48rem .65rem;border-bottom:1px solid var(--ev-line);vertical-align:top}.swlib th{font-weight:600;white-space:nowrap}.swlib td b{font-weight:590}.swlib .ev-table tbody tr[data-row]{cursor:pointer}.swlib .ev-table tbody tr[data-row]:hover,.swlib .ev-table tbody tr.ev-current{background:var(--ev-tint)}.swlib .ev-row-button{font-weight:550;color:inherit;text-decoration:underline;text-decoration-color:var(--ev-line);text-underline-offset:3px;border:0;padding:0;text-align:left}.swlib .ev-link{color:inherit;text-underline-offset:3px}.swlib .ev-pager{justify-content:flex-end;margin:.6rem 0}.swlib .ev-pager span{margin-right:auto}.swlib .ev-split{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(14rem,.8fr);gap:1rem;align-items:start}.swlib .ev-detail{padding:1rem;border-left:3px solid var(--ev-accent);background:var(--ev-tint);border-radius:4px}.swlib .ev-detail h3{font-size:1.12rem;margin:.14rem 0 .5rem}.swlib .ev-detail p+p{margin-top:.5rem}.swlib .ev-values{display:grid;grid-template-columns:auto 1fr;gap:.35rem .7rem;font-size:.88rem;margin:.7rem 0}.swlib .ev-values dt{opacity:.76}.swlib .ev-values dd{margin:0;overflow-wrap:anywhere}.swlib .ev-code{font: .83em/1.45 ui-monospace,Consolas,monospace;overflow-wrap:anywhere}.swlib .ev-width{min-width:18rem}.swlib details{margin:.65rem 0}.swlib details summary{cursor:pointer;font-weight:550}.swlib .ev-empty{padding:1rem 0}.swlib .ev-top{margin-top:1rem}.swlib .ev-section .ev-facts:last-child{margin-bottom:0}.swlib tr:focus-within{background:var(--ev-tint)}@media(max-width:850px){.swlib .ev-split{grid-template-columns:1fr}.swlib .ev-section{padding:.85rem}}@media(max-width:620px){.swlib .ev-fact{padding:.55rem .48rem}.swlib .ev-fact strong{font-size:1.05rem}.swlib .ev-fact span{font-size:.75rem}.swlib .ev-section{padding:.6rem}.swlib th,.swlib td{padding:.45rem .36rem}.swlib .ev-filters input{flex-basis:100%}}';
    document.head.appendChild(st);
  }
  const aLink = (node,text) => '<a class="ev-link" href="#canvas/'+node+'">'+escape(text)+' ↗</a>';
  const fact = (count,label) => '<div class="ev-fact"><strong>'+escape(count)+'</strong><span>'+escape(label)+'</span></div>';
  const facts = (...items) => '<div class="ev-facts">'+items.join('')+'</div>';
  const dl = pairs => '<dl class="ev-values">'+pairs.map(([k,v])=>'<dt>'+escape(k)+'</dt><dd>'+escape(v)+'</dd>').join('')+'</dl>';
  const table = (heads,body)=>'<div class="ev-table tablewrap"><table><thead><tr>'+heads.map(h=>'<th scope="col">'+escape(h)+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table></div>';
  const td = val=>'<td>'+escape(val)+'</td>';
  const option=(v,label)=>'<option value="'+escape(v)+'">'+escape(label)+'</option>';
  const terms = values=>values.map(v=>String(v??'').toLowerCase()).join(' ');
  const matched=(q,vals)=>q.trim().toLowerCase().split(/\s+/).every(word=>terms(vals).includes(word));
  const pg=(page,count,size)=>'<div class="ev-pager"><span class="ev-note" aria-live="polite">共 '+fmt(count)+' 项'+(count?' · 第 '+(page+1)+' / '+Math.ceil(count/size)+' 页':'')+'</span><button type="button" data-page="-1" '+(page===0?'disabled':'')+'>上一页</button><button type="button" data-page="1" '+((page+1)*size>=count?'disabled':'')+'>下一页</button></div>';
  const noRows=(n)=>'<tr><td colspan="'+n+'">没有符合筛选条件的条目。</td></tr>';
  const modeButton=(mode,label,current)=>'<button type="button" data-mode="'+mode+'" aria-pressed="'+(current===mode)+'">'+escape(label)+'</button>';
  function renderWorld(root,world,inv,group){
    const rows=world.locations||[], companions=world.companions||[],numScenes=inv.scenes.length,worldCount=inv.mapSummary.componentInstances;
    let kind='',query='',page=0,selection=null;const size=14;
    const nodeFor=r=>({rescue:'rescue',home:'palace',friendly:'market',city:'fort',camp:'camp',fieldarmy:'field',siegearmy:'siege',survival:'map',helllegion:'field'}[r.kind]||'map');
    const reading=r=>r.kind==='home'?(r.locked_default?'住宅初始锁定，玩家达到入口等级后可支付水晶解锁。':'住宅初始已开放。'):r.kind==='rescue'?(r.prisoner?'该地点绑定可营救同伴 '+r.prisoner+'。':'此记录未绑定同伴。'):r.kind==='city'?'占领后可管理驻军；已占领城池会进入敌军围攻候选池。五座城的贡金和贡晶初值均为 0，本版本的支付函数为空，固定贡赋未计作收入。':'地点类型与标示等级可用于比较地图安排。';
    const label=r=>r.name||r.game_object_name||'未命名';
    const gate=r=>r.kind==='home'?(r.locked_default?'Lv.'+r.entry_level+' · '+fmt(r.unlock_crystals)+' 水晶':'初始开放'):(r.prisoner||'—');
    root.innerHTML='<header><h2 class="ev-title">世界地图与解锁</h2><p class="ev-intro">从一座可以购买的住宅、一位可营救的同伴，读懂玩家为什么要去下一个地点。</p></header>'+
      facts(fact(rows.length,'宫殿世界地图配置'),fact(numScenes,'构建场景条目'),fact(companions.filter(c=>c.rescue_location).length,'有营救地点的同伴'))+
      '<p class="ev-note">地图图标和场景分别计数。同一场景可以承接多个地点。安装包两处场景共保存 '+fmt(worldCount)+' 个地点组件；本页逐项列出 The Palace 中的 '+rows.length+' 个，保留重复、占位和组件自身停用的记录。</p>'+
      '<section class="ev-section"><h3>地点查询</h3><div class="ev-pills">'+[['','全部'],['rescue','同伴救援'],['city','城镇领地'],['home','宫殿住宅']].map(([v,n])=>'<button type="button" data-kind="'+v+'" aria-pressed="'+(v==='')+'">'+n+'</button>').join('')+'</div>'+
      '<div class="ev-filters"><input type="search" data-q aria-label="搜索地点或同伴" placeholder="搜索地点、场景或同伴，如 Mirena"><select data-kind-select aria-label="筛选地点类型">'+option('','全部地点类型')+Object.entries(world.kind_counts).map(([k,n])=>option(k,(kinds[k]||k)+' · '+n)).join('')+'</select></div>'+
      '<div class="ev-split"><div data-results></div><aside data-detail class="ev-detail" aria-live="polite"></aside></div></section>'+
      '<section class="ev-section"><h3>住宅为什么有两道门槛</h3><p>点击初始锁定的住宅时，系统先检查玩家等级，再打开购买面板。扣除水晶成功后，住宅改为已解锁，存档保存该状态。其他地点的「标示等级」不参与这条住宅购买判断。</p>'+
      '<p class="ev-top">'+aLink('palace','回到宫殿节点')+' · '+aLink('rescue','回到营救节点')+'</p></section>'+
      '<section class="ev-section"><h3>城池带来守城责任</h3><p>占领后能驻军，也可能遭到围攻。本页五座城的贡金和贡晶字段均为 0；本版 Global.Paytribute 直接返回。账本只记录可验证的项目，城池固定收入未计入。</p><p class="ev-top">'+aLink('fort','攻占城池')+' · '+aLink('siege','围攻与失守')+'</p></section>';
    const list=root.querySelector('[data-results]'),detail=root.querySelector('[data-detail]');
    function paint(){
      const current=rows.filter(r=>(!kind||kind===r.kind)&&matched(query,[r.name,r.scene,r.prisoner,r.game_object_name,r.kind,kinds[r.kind],r.object_id]));
      const part=current.slice(page*size,(page+1)*size);
      if(!part.some(r=>r.object_id===selection)) selection=part[0]?.object_id;
      list.innerHTML=table(['地点','类型','标示等级','门槛 / 同伴'],part.map(r=>'<tr data-row="'+r.object_id+'" class="'+(selection===r.object_id?'ev-current':'')+'"><td><button class="ev-row-button" type="button">'+escape(label(r))+'</button>'+(!r.active_self?'<div class="ev-mini">自身停用</div>':'')+'</td>'+td(kinds[r.kind]||r.kind)+td(r.level)+td(gate(r))+'</tr>').join('')||noRows(4))+pg(page,current.length,size);
      const r=part.find(x=>x.object_id===selection);
      detail.innerHTML=r?'<div class="ev-mini">'+escape(kinds[r.kind]||r.kind)+'</div><h3>'+escape(label(r))+'</h3><p>'+escape(reading(r))+'</p>'+dl([['场景键',r.scene||'未填'],['标示等级',r.level],['入口等级字段',r.entry_level],['解锁水晶字段',r.unlock_crystals],['默认地图状态',(r.locked_default?'锁定':'开放')+' / '+(r.cleared_default?'已清除':'未清除')],...(r.kind==='city'?[['贡金 / 贡晶字段初值',fmt(r.tribute_gold)+' / '+fmt(r.tribute_crystals)],['本版本固定城池收入','未计入收益']]:[]),['序列化配置',r.dependency_location?'地点引用 '+r.dependency_location:'无地点依赖引用'],['对象定位','level1 · Location #'+r.object_id]])+
        (r.dependency_location?'<p class="ev-mini">此引用可复核。该版本程序集的读取路径仍没有建立强制前置关系。</p>':'')+
        '<p>'+aLink(nodeFor(r),'查看对应玩法节点')+'</p>':'<p>调整筛选条件即可查看地点详情。</p>';
    }
    root.querySelector('[data-q]').addEventListener('input',e=>{query=e.target.value;page=0;paint()});
    function setKind(value){kind=value;page=0;root.querySelector('[data-kind-select]').value=kind;root.querySelectorAll('[data-kind]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.kind===kind)));paint()}
    root.querySelector('[data-kind-select]').addEventListener('change',e=>setKind(e.target.value));
    root.addEventListener('click',e=>{const f=e.target.closest('[data-kind]'),p=e.target.closest('[data-page]'),r=e.target.closest('[data-row]');if(f)setKind(f.dataset.kind);else if(p&&!p.disabled){page+=Number(p.dataset.page);paint()}else if(r){selection=Number(r.dataset.row);paint();const b=list.querySelector('.ev-current button');if(e.detail===0&&b)b.focus()}});
    setKind(Object.hasOwn(kinds,group)?group:'');
  }
  function renderAssets(root,inv,group){
    const types=new Map(inv.classes.map(c=>[c.id,c])),scenes=inv.scenes,regs=inv.resources,named=new Map((inv.namedObjects||[]).map(c=>[c.id,c]));
    let mode=['registry','scenes','types','reuse'].includes(group)?group:'registry';
    let filter=Object.hasOwn(inv.groups,group)?group:'',query='',page=0;const size=20;
    const nodeForGroup=g=>({companions:'rescue','companion preset':'roster',Rescues:'rescue',items:'loot','clothes prefabs':'loadout',customization:'palace',buildings:'palace',poses:'photo','lingerie sets':'loadout','lingerie collections':'loadout',minions:'roster',magics:'growth',affixes:'loot',treasurechests:'loot',Homes:'palace',Checkpoints:'camp',Cities:'fort',Skirmishes:'field',Arts:'photo',Friendly:'market',Arena:'map'}[g]);
    const navFor=g=>{const id=nodeForGroup(g);return id?aLink(id,{rescue:'同伴营救',roster:'队伍编成',palace:'宫殿与定制',loadout:'整装备战',loot:'战利品',photo:'摄影姿势',growth:'角色成长',camp:'据点',fort:'占领与驻军',field:'野外部队',market:'交易',map:'世界地图'}[id]):'—'};
    root.innerHTML='<header><h2 class="ev-title">资产与制作规模</h2><p class="ev-intro">一套角色能共享哪些材质，一件装备能产生多少注册记录？从资源名、文件内对象和玩法用途三侧对照。</p></header>'+
      facts(fact(fmt(regs.length),'资源注册记录'),fact(fmt(inv.counts.distinctNonNullResourceObjects),'不同非空目标'),fact(fmt(inv.coverage.readableContainers),'已读取序列化容器'))+
      '<div class="ev-mode" role="group" aria-label="选择资产工作台视图"></div><div data-pane></div>';
    const bar=root.querySelector('.ev-mode'),pane=root.querySelector('[data-pane]');
    function drawMode(){
      bar.innerHTML=[['registry','资源注册表'],['scenes','构建场景'],['types','工程量口径'],['reuse','角色资产复用']].map(([m,s])=>modeButton(m,s,mode)).join('');
      if(mode==='types'){drawTypes();return}
      if(mode==='reuse'){drawReuse();return}
      const isReg=mode==='registry',groups=isReg?inv.groups:inv.scenesByGroup;
      const sorted=Object.entries(groups).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
      const pretty=g=>isReg?(rGroups[g]||g):(sGroups[g]||g);
      const hot=isReg?['companions','items','clothes prefabs','customization','buildings','poses']:['Checkpoints','Cities','Rescues','Homes','Arts'];
      const desc=isReg?'同一资源路径可以有多行。全表有 '+fmt(inv.counts.distinctResourceKeys)+' 个不同路径名；'+inv.counts.nullResourceEntries+' 条着色器键指向空目标。选择类别或输入名称查看每行的文件、路径 ID 与玩法入口。':'按 BuildSettings 原始索引列出关卡、住宅、美术及系统场景。同一建筑、不同营救地点或地图图标可以共享场景。';
      pane.innerHTML='<section class="ev-section"><h3>'+(isReg?'资源注册表':'构建场景目录')+'</h3><p class="ev-note">'+desc+'</p><div class="ev-pills ev-top">'+['',...hot].map(g=>'<button type="button" aria-pressed="'+(filter===g)+'" data-group="'+g+'">'+escape(g?pretty(g):'全部')+'</button>').join('')+'</div><div class="ev-filters"><input type="search" data-query aria-label="搜索'+(isReg?'资源':'场景')+'" placeholder="'+(isReg?'搜索资源路径、对象类型、文件或 Path ID':'搜索场景名、文件名或分类')+'"><select data-filter aria-label="筛选类别">'+option('','全部类别')+sorted.map(([g,n])=>option(g,pretty(g)+' · '+n)).join('')+'</select></div><div data-results></div></section>';
      pane.querySelector('[data-query]').value=query;pane.querySelector('[data-filter]').value=filter;drawList();
    }
    function drawList(){
      const target=pane.querySelector('[data-results]');if(!target)return;
      const isReg=mode==='registry', source=isReg?regs:scenes;
      const rows=source.filter(r=>(!filter||filter===r.group)&&matched(query,isReg?[r.key,r.group,rGroups[r.group],r.file,r.pathId,types.get(r.classId)?.name,typeZh[types.get(r.classId)?.name]]:[r.index,r.path,r.file,r.name,r.group,sGroups[r.group]]));
      const part=rows.slice(page*size,(page+1)*size);
      const line=isReg?(r=>'<tr><td class="ev-width"><span class="ev-code">'+escape(r.key)+'</span></td>'+td(rGroups[r.group]||r.group)+td(r.pathId?(types.get(r.classId)?.name||'类未识别'):'空指针')+'<td class="ev-code">'+escape(r.pathId?r.file+' #'+r.pathId:'—')+'</td><td>'+navFor(r.group)+'</td></tr>'):(r=>'<tr>'+td(r.index)+'<td><b>'+escape(r.name)+'</b><div class="ev-code">'+escape(r.path)+'</div></td>'+td(sGroups[r.group]||r.group)+td(r.file)+'<td>'+navFor(r.group)+'</td></tr>');
      target.innerHTML=table(isReg?['注册路径','类别','对象类型','文件与 Path ID','玩法反查']:['索引','场景','类别','序列化文件','玩法反查'],part.map(line).join('')||noRows(5))+pg(page,rows.length,size);
    }
    function drawTypes(){
      const c=inv.counts;
      const focus=[28,43,21,74,83,91,213,156,198,137,1,4].map(k=>types.get(k)).filter(Boolean);
      const line=t=>'<tr><td>'+escape(typeZh[t.name]||t.name)+'<div class="ev-code">'+escape(t.name)+'</div></td>'+td(fmt(t.total))+td(named.has(t.id)?fmt(named.get(t.id).distinctNames):'未按名称归并')+td(fmt(t.byGroup.levels))+td(fmt(t.byGroup['resources.assets']))+td(fmt(t.byGroup.shared))+'</tr>';
      pane.innerHTML='<section class="ev-section"><h3>怎样读出真正的工作量</h3><p>建筑摆件放进多个场景，会增加实例记录。角色预设与同伴可以指向同一个人；服装换色也可以增加路径。按文件计对象、按名称归并、按玩法角色计数，回答的是三个问题。</p>'+
      facts(fact('7','注册同伴'),fact('7','同名角色预设'),fact('468','服装预制体注册'))+
      '<p class="ev-note">7 名角色分别有对应预设。服装的颜色、各个穿戴部位和预制体装配也会占据独立条目。基础网格、制作人员数、每人投入工时均需其他证据。</p></section>'+
      '<section class="ev-section"><h3>对象与同名资产</h3><p class="ev-note">'+fmt(c.knownSourceObjects)+' 条对象记录分属 '+c.objectTypeCount+' 种 Unity 类。非空名称按原始大小写归并；同名文件仍可能有不同内容。右侧三列按容器组拆分，少量对象还有两个全局容器来源。</p>'+
      table(['Unity 类型','全包对象','非空名称数','场景内','集中资源','共享资源'],focus.map(line).join(''))+
      '<details><summary>展开全部 '+c.objectTypeCount+' 种 Unity 类</summary>'+table(['类 ID','类型','对象总数'],inv.classes.map(t=>'<tr>'+td(t.id)+td(t.name)+td(fmt(t.total))+'</tr>').join(''))+'</details></section>';
    }
    function drawReuse(){
      const ex=inv.reuseExamples[0],dep=inv.dependencySummary;
      const chain=c=>c.map(p=>p[0]+' / '+p[1]).join(' → ');
      pane.innerHTML='<section class="ev-section"><h3>Kira 和 Rowena 共用了什么</h3><p>从两名同伴各自的预制体出发，沿资源依赖最多走五步。两条路径能落到同一个身体或面部材质对象，说明角色外观生产复用了基础资产。</p>'+
      facts(fact(ex.reachableA,'Kira 可达对象'),fact(ex.reachableB,'Rowena 可达对象'),fact(ex.intersection,'两边都可达的对象'))+
      '<p class="ev-note">交集包含组件、脚本、材质等。下表只列出可以用命名路径复核的例子。箭头两侧数值分别是相对文件 ID 和对象 Path ID。</p>'+
      table(['共同资源','两条依赖链'],ex.namedWitnesses.map(n=>'<tr><td class="ev-code">'+escape(n.key)+'</td><td><details><summary>查看两条路径</summary><p class="ev-code">Kira · '+escape(chain(n.fromA))+'</p><p class="ev-code">Rowena · '+escape(chain(n.fromB))+'</p></details></td></tr>').join(''))+
      '<p class="ev-note">依赖表共记录 '+fmt(dep.sourceObjectCount)+' 个来源对象、'+fmt(dep.directReferences)+' 条直接引用。</p><p class="ev-top">'+aLink('rescue','走到同伴营救')+' · '+aLink('loadout','走到队伍整备')+' · '+aLink('palace','走到角色定制')+'</p></section>';
    }
    function setGroup(g){filter=g;page=0;pane.querySelector('[data-filter]').value=g;pane.querySelectorAll('[data-group]').forEach(x=>x.setAttribute('aria-pressed',String(g===x.dataset.group)));drawList()}
    root.addEventListener('input',e=>{if(e.target.matches('[data-query]')){query=e.target.value;page=0;drawList()}});
    root.addEventListener('change',e=>{if(e.target.matches('[data-filter]'))setGroup(e.target.value)});
    root.addEventListener('click',e=>{const btn=e.target.closest('button');if(!btn||btn.disabled)return;if(btn.hasAttribute('data-mode')){mode=btn.dataset.mode;filter='';query='';page=0;drawMode()}else if(btn.hasAttribute('data-group'))setGroup(btn.dataset.group);else if(btn.hasAttribute('data-page')){page+=Number(btn.dataset.page);drawList()}});
    drawMode();
  }
  window.renderLibrary=function(host,tab,group){
    if(!group){
      const [hashTab,seg]=window.location.hash.slice(1).split('/');
      if(hashTab===tab&&seg){try{group=decodeURIComponent(seg)}catch{group=''}}
    }
    group=String(group||'').trim().toLowerCase();
    addStyle();host.replaceChildren();
    const root=document.createElement('div');root.className='swlib';host.appendChild(root);
    const data=window.DOS||{};
    if(!data.inventory||(tab==='world'&&!data.world)){root.textContent='地点或资产索引尚未加载。';return}
    if(tab==='world')renderWorld(root,data.world,data.inventory,group);else renderAssets(root,data.inventory,group);
  };
})();

