(() => {
  const routes = {home:'总览', canvas:'导演画布', paper:'纸面推演', rules:'航班规则', service:'服务与成就', story:'机组与城市', assets:'美术资产', budget:'制作估算', evidence:'证据'};
  const link = (href,label) => '<a href="'+href+'">'+label+' ↗</a>';
  function home(host){
    host.innerHTML='<section class="hero"><div><span class="kicker">LATE NIGHT STUDIOS　/　WINDOWS BUILD 27109662</span><h1>Mile High Club</h1><h2>一杯香槟，怎样改变一趟航班？</h2><p>新档的第一条航线通往拉斯维加斯，Mei、June 和 Coco 一起出勤。起飞前选航线和分工，空中处理订单，落地核对利润、星级和城市印章；随后决定把同一条航线再飞一遍，还是换一个目的地。</p><div class="actions"><a class="btn primary" href="#paper">试走同一班航班 →</a><a class="btn" href="#canvas/gate">打开导演画布</a></div></div></section>'+
    '<div class="metrics"><div><b>30</b><small>个目的地，含俱乐部总部</small></div><div><b>3 + 6</b><small>名初始机组与可雇成员</small></div><div><b>12</b><small>段落地闪回</small></div><div><b>47</b><small>项当前发行分支启用的成就</small></div></div>'+
    '<section class="section"><span class="kicker">从起飞到落地</span><h2>三个决定把一局接起来</h2><div class="grid">'+[
      ['#canvas/assign','开哪班，派谁上岗？','同一个登机口连接航线、机组、机库和护照。先看这一班要争哪枚章，再决定进哪种舱室、由谁值勤。'],
      ['#paper','最后一单值得追完美吗？','把前九单和乘客条件固定，观察第十杯在两个液位松手后，哪些差异会带到落地。可以退回同一分歧改选。'],
      ['#story','落地以后为什么再飞？','城市挑战与五星章提供重飞理由。♥ 又通向招聘和 HQ，机组的落地故事与航线收集并行。']
    ].map(([u,t,p])=>'<a class="card tile" href="'+u+'"><h3>'+t+' ↗</h3><p>'+p+'</p></a>').join('')+'</div></section>'+
    '<section class="section grid"><article class="card"><span class="kicker">设计判断 · 中置信</span><h3>强处在结算，弱处也在结算</h3><p>同一张报表把本班利润、个人操作和目的地目标接到一起。玩家多赚了小费却没有拿到五星时，必须区分总服务数、亲手计分的订单与完美单数，才能知道下次该练什么。</p>'+link('#rules','查看计分口径')+'</article><article class="card"><span class="kicker">终局与新生涯</span><h3>飞到 Club HQ 之后还有选择</h3><p>首轮 HQ 的门槛为 650 ♥。抵达并观看收束后可以继续经营，也可以开新生涯。后周目的航点条件和继承效果另有判断。</p>'+link('#canvas/hq','从 HQ 倒查前置')+'</article><article class="card"><span class="kicker">制作研究</span><h3>查一套画面怎样被复用</h3><p>把机场图组、机舱主题、角色组件和预打包场景分开计数，再查一个内容模块的独立开工成本和已有基座上的增量。</p>'+link('#assets','查看素材盘点')+'　'+link('#budget','调整预算')+'</article></section>'+
    '<section class="section strip"><h3>独立专题 · 从按摩店到航空公司</h3><p>两次操作结算、两处跨作移植、10 个字节相同的核心文件，以及 Claude 译稿、Codex 绘制的 8 枚图标和一套批量生产流程。</p>'+link('comparison.html','打开双作与 AI 报告')+'</section>'+
    '<details class="section card"><summary>原创迁移 · 怎样让一趟任务值得重做？</summary><p><b>原作观察</b>　一次航班既结算现金，也更新目的地的长期记录。<b>要保留的体验</b>　第二次回到同一地点时，玩家能说出和第一次不同的目标。</p><p><b>原创试验</b>　港城邮船首航送达就取得停靠记录；同一条线重新出航时，玩家可选追时效，或为两件易碎货多留装卸时间以取得运营认证。两路都回调度室，下一班可接订单不同。用两种货单、一张记录卡和同一个港口即可检验。</p></details>';
  }
  function evidence(host){
    host.innerHTML='<span class="kicker">版本与核验范围</span><h1>这份档案核到了哪一步</h1><p>本机《Mile High Club》Steam App 5343650。主清点为 0.4.40／Build 27109662。Steam 更新期间，末单结算、复飞票价与成就筛选在 0.4.45／Build 27129813 复核。研究读取安装目录内正式配置、函数与资源。Steam 截图中的 18 分钟和 6/47 属于用户账户的显示值。</p><div class="grid"><article class="card"><h3>实际打开的原版界面</h3><p>使用隔离的 Edge 临时会话、直接载入本机游戏页，打开新档、确认跳过训练、选择 Vegas，看到三人的派工清单。到清单时已验证出发地界面、初始现金 300、票价 320 与分工。另用同一人工起点在原版页面运行至落地，再复飞核对票价；原始函数输入、落地账单与实测范围列于下一栏。</p>'+link('data/runtime.json','原界面观察记录')+'</article><article class="card"><h3>纸推、实现和发行分支</h3><p>给完整原版页面相同的前九单，最后一杯分别在 50% 和 68% 松手，经原生落地过场、结算、复飞。两班利润 222 与 234，复飞票价均为 320。宏观画布概括 16 个节点、31 条连接；不计资源门槛时 16 个均可达。纸面只取其中一班，拆为 8 个节点、9 条转移、两条复飞结果。总部与后周目的条件来自代码，实际长线通关次数未核验。</p>'+link('data/flight-native.json','原函数及输入输出')+'　'+link('data/flight-witnesses.json','纸面回放')+'</article><article class="card"><h3>来源</h3><p>商店用于核对开发商、发行日期和公开玩法说明；制作来源另有文件哈希、行号和曲目级许可。原团队工期、预算及 AI 总占比未知。</p>'+link('https://store.steampowered.com/app/5343650/Mile_High_Club/','官方商店')+'　'+link('data/production-attribution.json','制作署名定位')+'</article></div>'+
    '<section class="section"><h2>原版界面记录</h2><div class="shots"><figure><a href="media/observed-gate.jpg"><img src="media/observed-gate.jpg" alt="本机原版新档的机组和登机口"></a><figcaption>新档首次进入，初始三人和训练说明同屏。</figcaption></figure><figure><a href="media/observed-manifest.jpg"><img src="media/observed-manifest.jpg" alt="拉斯维加斯航班的出勤清单"></a><figcaption>选择航班后的第二次确认，列出三处舱室的机组成员。</figcaption></figure></div></section>'+
    '<section class="section"><h2>可下载的研究底稿</h2><div class="grid"><article class="card"><h3>结构与条件</h3>'+link('data/browser-checks.json','网页验收')+'　'+link('data/macro-audit.json','宏观图审计')+'　'+link('data/flight-audit.json','微观路线审计')+'　'+link('data/flight-paper.json','路线模型')+'</article><article class="card"><h3>实际资源</h3>'+link('data/asset-ledger.csv','逐文件清单')+'　'+link('data/asset-inventory.json','分组与计量')+'　'+link('data/cross-game-assets.json','跨作哈希对照')+'</article><article class="card"><h3>AI 与制作过程</h3>'+link('data/he-provenance-search.json','按摩店工具标记检索范围')+'　'+link('comparison.html#ai','按工序阅读结论')+'</article></div></section>';
  }
  function open(){const [name,id]=location.hash.slice(1).split('/');const key=Object.hasOwn(routes,name)?name:'home';const host=document.getElementById('content');
    host.replaceChildren();document.title=routes[key]+' · Mile High Club 航线拆解';
    for(const a of document.querySelectorAll('nav a')){if(a.getAttribute('href')==='#'+key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
    window.scrollTo({top:0,behavior:'instant'});
    ({home,canvas:window.renderCanvas,paper:window.renderPaper,rules:window.renderRules,service:window.renderService,story:window.renderStory,assets:window.renderAssets,budget:window.renderBudget,evidence}[key])(host,id);
  }
  window.addEventListener('hashchange',open);open();
})();