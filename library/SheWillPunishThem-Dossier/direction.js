/* Visual evidence reader. The timeline samples are developer footage; the field guide uses stills. */
(() => {
  'use strict';
  const storeUrl = 'https://store.steampowered.com/app/1213740/She_Will_Punish_Them/';
  const steamImage = hash => 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1213740/ss_' + hash + '.1920x1080.jpg?t=1664250316';
  const shots = [
    {key:'menu', label:'启动菜单', prompt:'第一次打开，玩家能做什么？', file:'data/local-main-menu.jpg', alt:'本机游戏窗口，左栏依次可见新游戏、读档、Mod 管理与设置，右侧为角色近景', credit:'本机启动观察 · Build 10555464', url:'data/runtime-observation.json', link:'查看运行记录',
      seen:'左侧以四个等宽按钮明确列出 NEW GAME、LOAD GAME、MOD MANAGER、SETTINGS。游戏标题位于按钮上方；右侧角色的近景承担题材识别。',
      job:'UI 设计负责菜单顺序和焦点，角色美术与灯光负责右侧肖像。两处各有明确的阅读位置。',
      adapt:'原创项目先画好首屏按钮的文字安全区，再交付角色宣传画。用最长的本地化菜单文案检查排版。'},
    {key:'palace',label:'宫殿',prompt:'怎么让同一间房同时承担整备与展示？',file:'media/palace.jpg',hash:'7086afccfec81e9594ac25b342208e1bc9abc1da',alt:'宫殿中长窗、立柱与烛光围绕角色，战斗 HUD 仍留在屏幕边缘',
      seen:'左侧窗户提供冷光，右侧烛火和桌面形成暖色落点。角色处在两者之间。画面角落仍有资源和状态提示。录像 00:17 又展示了放置镜子时出现的操作提示。',
      job:'场景美术给窗、桌和壁炉安排位置；灯光清楚照出可行走区域；交互设计把家具操作绑定到正被摆放的物件。',
      adapt:'先用一个原创房间和一件能移动的家具验证。连续执行走近、旋转、确认，观察玩家能否认出自己改动的东西。'},
    {key:'map',label:'地图',prompt:'一次出征怎样从大地图收束到一个地点？',file:'media/map.jpg',hash:'64f152fb0c2449e6fe02f5cbc0d20e402ce209ba',alt:'地形上分布多个地点，绿色路线穿过地图，中央展开一张地点卡',
      seen:'地形和绿色线路给出全局位置。选中地点后，中央卡片显示名称、场景概览和一排图像。读图动作从看分布转为辨认当前目的地。',
      job:'关卡策划定义地点与进入条件；界面设计把选中状态、任务信息、进入操作放在同一块区域。',
      adapt:'先做两个原创地点和两种目标，内测时让玩家在进入前说出所选地点及这次要做的事。'},
    {key:'battle',label:'交锋',prompt:'攻击、队友和关卡目标分别从哪里读？',file:'media/battle.jpg',hash:'476ca1912dfcb36b1ce6c5595cf66a7d4f3f6aa3',alt:'低饱和度山地，前景为玩家角色，正面人形敌人持长柄武器，双方在画面中心交锋',
      seen:'灰色山地退在后景，角色的翼形及手边暖色效果在近处形成轮廓。官方录像 00:47 的队友有绿条，目标准则在右上角，伤害和经验反馈出现在右侧。',
      job:'角色动画给出姿态和挥击方向；特效标出命中时机；镜头、界面要给当前敌人与持续目标各留空间。',
      adapt:'用原创角色打一场三人混战。暂停在受击帧，请测试者指出敌人、队友和任务目标，记录最先认错的对象。'},
    {key:'chest',label:'战利品',prompt:'一件奖励怎样让玩家主动停下来？',file:'media/chest.jpg',hash:'5e7409e93cbcb87d2b6318d6724bbe3a7f9eb6ab',alt:'石室尽头打开的箱子和金色物件在暗墙前被高亮，角色位于偏左的前景',
      seen:'入口方向、人物位置与金色箱子形成纵深。最亮的一块集中在宝物周围，玩家还没读物品名称就能先识别目的地。',
      job:'关卡美术负责遮挡与视线，材质和灯光负责局部亮度，系统设计决定交互后交付的物品与提示。',
      adapt:'原创奖励用一种稳定的形状或颜色。把名称和图标暂时隐藏，再检查玩家能否在场景里找到奖励。'},
    {key:'loadout',label:'装备',prompt:'怎样判断正在给谁换东西？',file:'media/loadout.jpg',hash:'5cfabb5baafe831f42efcf3914651e645df6a07c',alt:'装备网格和人物头像叠在画面右侧，左边仍然显示野外队伍',
      seen:'野外场景保留在底层，右侧装备栏覆盖一部分画面，底部头像用边框标出当前人物。装备槽与物品格的形状和排列不同。',
      job:'系统 UI 对齐角色选择、槽位与物品；换装显示由角色模型、服装模块和渲染共同完成。',
      adapt:'做一件原创装备，依次交给两位同伴。逐次检查头像边框、槽位图标与场中角色是否一致更新。'},
    {key:'skills',label:'能力面板',prompt:'把点数花在哪个角色、哪种能力？',file:'media/skills.jpg',hash:'b7af5b7b5856497682a5204b1ddd4da9356669be',alt:'左侧显示姓名 ELINTH 与属性，右侧技能按组排布，底部是四个可见角色头像',
      seen:'左侧姓名 ELINTH 与面板数值先确定对象，右侧分组技能格提供选项。右下头像让玩家能够辨认当前成员和其他可选成员。',
      job:'数值策划保证组别有行为差异；图标设计负责类别辨认；程序处理换人后属性、技能点与技能选择的同步。',
      adapt:'换到另一名原创同伴时，让技能余额、头像与能力说明同时变化。找第一次接触界面的玩家验证误配率。'},
    {key:'party',label:'队伍',prompt:'同一种人形怎样在多人同框时仍能辨认？',file:'media/party.jpg',hash:'b2e2da988a6817d6a2c8276545da770520c31ef5',alt:'画面中三个角色一起向前，后方两人的头顶有绿条，左栏有两个头像',
      seen:'三名角色分布在前后两层。发色、衣装的深浅面积和站位共同帮助辨认。前景角色和两名绿条角色易于区分；具体姓名需要用人物面板核对。',
      job:'角色美术用脸、发型和轮廓建立辨识度；服装美术维持跨套装的轮廓差异。构建依赖可追到 Kira 与 Rowena 共享的躯干、脸部和眼部材质。',
      adapt:'原创同伴先各做一种可远辨的剪影，再共用经过验证的人形材质或服装接口。换上统一装备后重新做剪影测试。'}
  ];
  const beats = [
    ['回到宫殿','主角处在可自由操作的空间。先看自己的资源和队伍，形成这趟出征的目的。','hub'],
    ['整备队伍','选中要查看的成员，比较其装备。让选中头像和人物状态保持一致。','party'],
    ['决定去处','展开地图，选择一个当前可见的普通据点，确认地点类型和目标。','map'],
    ['把目标带进战场','从第三人称视角接敌。玩家同时需要辨认队友、敌方动作和屏幕角落的目标提示。','camp'],
    ['击倒首领','普通据点的胜利判定读取首领状态。备选目标如救援和占城，各有独立的判定。','camp'],
    ['作出战利品决定','如果得到可用物品，比较留用、转给同伴或交易的价值。宝箱是奖励画面的一个例子，各场战斗的实际掉落有差异。','loot'],
    ['回宫看见变化','返回整备空间，检查装备格和成员外观。玩家也可把注意力转到摆放家具，再从地图决定下一趟出征。','hub']
  ];
  const moments = [
    ['00:17','摆放镜子','家具名称在中央，底边出现 Rotate、Place、Cancel。玩家可以确认本次动作所作用的物件。'],
    ['00:32','进入山道交锋','角色和附近敌人占中央，左侧留两个成员头像，底边保留战斗状态。'],
    ['00:47','多人战斗反馈','两名绿条人物、敌人、右上首领目标和右侧 Exp 90 同框。'],
    ['00:52','切到人物面板','KIRA 的姓名、右侧装备格与下方多个人物头像同框，镜头从战场表现转向人物管理。']
  ];
  function styles(){
    if(document.getElementById('direction-styles')) return;
    const el=document.createElement('style');
    el.id='direction-styles';
    el.textContent=`
      .direction{max-width:1380px;margin:auto}.direction .dir-lead{max-width:64ch}.direction section{margin:2rem 0}
      .dir-head{display:flex;gap:1rem;justify-content:space-between;align-items:end;flex-wrap:wrap;margin-bottom:1rem}
      .dir-head h2{margin:0}.dir-head p{color:var(--mute);font-size:14px;margin:0;max-width:59ch}
      .dir-stage{border:1px solid #5c5750;background:#1d2323}.dir-stage .dir-controls{display:flex;gap:.4rem;flex-wrap:wrap;padding:.75rem;border-bottom:1px solid #47504a}
      .dir-controls button{padding:.28rem .8rem}.dir-controls button[aria-pressed=true]{color:#171d1a;background:#dfbf8a;border-color:#dfbf8a}
      .dir-focus{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(260px,1fr);align-items:start}
      .dir-figure{margin:0;min-width:0}.dir-figure img{display:block;width:100%;height:auto;background:#111515}
      .dir-figure a{display:block}.dir-figure figcaption,.dir-shotcredit{font-size:.8rem;color:#c1c6bc;padding:.55rem .8rem}
      .dir-copy{padding:clamp(1rem,2.2vw,2rem)}.dir-copy h3{font-size:clamp(20px,2vw,31px);margin-bottom:1rem}
      .dir-copy dl,.dir-copy dd{margin:0}.dir-copy dt{margin-top:.8rem;color:#dfbf8a;font-size:12px;font-weight:700}.dir-copy dd{font-size:14px}
      .dir-film{display:grid;grid-template-columns:minmax(0,1fr) minmax(230px,.95fr);gap:1.2rem;align-items:start}
      .dir-times{margin:0;padding:0;list-style:none}.dir-times li{display:grid;grid-template-columns:3.9em 1fr;gap:.72rem;padding:.52rem 0;border-bottom:1px solid var(--line)}
      .dir-times time{color:var(--gold);font:600 .94em/1.6 Consolas,monospace}.dir-times p{font-size:14px;color:#ced0c6;margin:0}
      .dir-times strong{color:var(--pale)}.dir-route{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:.6rem;margin:0;padding:0;list-style:none;counter-reset:dir-beat}
      .dir-route li{counter-increment:dir-beat;background:#222727;border-top:2px solid #8b7860;padding:.84rem}.dir-route li a{font-weight:650}
      .dir-route li a:before{content:counter(dir-beat,decimal-leading-zero) "  ";font:13px Consolas,monospace;color:#c6a16d}
      .dir-route p{font-size:14px;margin:.45rem 0 0;color:#c9cfc7}.dir-audio{border-left:3px solid #8cae9e;background:#222a28;padding:1rem 1.2rem}
      .dir-audio p{max-width:90ch}.dir-audio p:last-child{margin-bottom:0}.dir-focus .dir-nav{font-size:12px;display:flex;gap:12px;align-items:center;flex-wrap:wrap}
      @media(max-width:800px){.dir-focus,.dir-film{grid-template-columns:1fr}.dir-controls button{flex:1 0 auto}.dir-route{grid-template-columns:1fr 1fr}}
      @media(max-width:480px){.dir-route{grid-template-columns:1fr}.dir-copy{padding:1rem}}
    `;
    document.head.appendChild(el);
  }
  function sourceLink(href, text, external=false){
    return `<a href="${href}"${external?' target="_blank" rel="noopener"':''}>${text}</a>`;
  }
  window.renderDirection = function renderDirection(host){
    styles();
    host.innerHTML=`<article class="direction"><header class="pagehead"><div><span class="eyebrow">实机画面研究</span><h1>镜头与制作</h1><p class="dir-lead">出征时要看懂敌人，整备时要看清自己换了什么。两种任务共用一组角色，画面把注意力引向不同的位置。</p></div></header>
    <section aria-labelledby="dir-read"><div class="dir-head"><h2 id="dir-read">逐张读图</h2><p>点击场景切换，点图可查看大图。画面描述的置信度高，工种划分与原创验证属于制作分析。</p></div>
    <div class="dir-stage"><div class="dir-controls" role="group" aria-label="选择要观察的画面">${shots.map(s=>`<button type="button" data-shot="${s.key}" aria-pressed="false">${s.label}</button>`).join('')}</div><div class="dir-focus"></div></div></section>
    <section aria-labelledby="dir-film"><div class="dir-head"><h2 id="dir-film">四个可以回看的瞬间</h2><p>L2 Games 的 Steam《Gameplay Trailer》全长约 1 分 28 秒。以下是按片中时间逐帧核对的四个位置。</p></div>
    <div class="dir-film"><figure class="dir-figure">${sourceLink('data/official-trailer-47s.jpg','<img src="data/official-trailer-47s.jpg" alt="官方预告第47秒，绿条友方、敌方轮廓、首领目标和经验反馈同框" loading="lazy">',true)}<figcaption>官方预告 · 00:47 · 右上是任务目标，右侧反馈包含 Exp 90。 ${sourceLink(storeUrl,'前往 Steam 查看预告',true)}</figcaption></figure>
    <ol class="dir-times">${moments.map(([t,title,body])=>`<li><time>${t}</time><div><strong>${title}</strong><p>${body}</p></div></li>`).join('')}</ol></div></section>
    <section aria-labelledby="dir-loop"><div class="dir-head"><h2 id="dir-loop">从出征到回宫</h2><p>取普通据点演示一次新手决策。顺序由已核对的规则和公开画面拼合，每一步可在导演画布查看依据。</p></div>
    <ol class="dir-route">${beats.map(([title,body,node])=>`<li>${sourceLink('#canvas/'+node,title)}<p>${body}</p></li>`).join('')}</ol></section>
    <section class="dir-audio" aria-labelledby="dir-sound"><h2 id="dir-sound">画面之外，声音能确认到哪一步？</h2>
    <p>本机构建中有名为 <code>STEP Armor Full Plate 03</code>、<code>INSECT Step Cracking 02</code> 和 <code>REPTILE Death 02</code> 的音频对象。名称能支持重甲脚步、虫类步态、爬行类死亡这些素材类别。对它们是否在 00:47 播放、何时触发、响度与音乐如何混合，本次取证为未知。 ${sourceLink('data/unity-inventory.json','本机资源记录',true)}</p>
    <p>原创试玩可先录下同一场交锋，分别请玩家看静音画面、只听声音，再判断“谁先受击”。这样能区分动作提示和声音提示各自贡献了多少。</p></section></article>`;
    const focus=host.querySelector('.dir-focus');
    const buttons=Array.from(host.querySelectorAll('button[data-shot]'));
    function show(key){
      const s=shots.find(x=>x.key===key);
      if(!s) return;
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.shot===key)));
      const src=s.url || steamImage(s.hash);
      focus.innerHTML=`<figure class="dir-figure">${sourceLink(s.file,`<img src="${s.file}" alt="${s.alt}">`,true)}<figcaption>${s.credit || 'Steam 官方商店截图'} · ${sourceLink(src,s.link || '查看原图',true)}</figcaption></figure>
      <div class="dir-copy"><h3>${s.prompt}</h3><dl><dt>玩家看见什么</dt><dd>${s.seen}</dd><dt>制作上由谁衔接</dt><dd>${s.job}</dd><dt>怎样在原创项目里验证</dt><dd>${s.adapt}</dd></dl></div>`;
    }
    buttons.forEach(b=>b.addEventListener('click',()=>show(b.dataset.shot)));
    show('map');
  };
})();