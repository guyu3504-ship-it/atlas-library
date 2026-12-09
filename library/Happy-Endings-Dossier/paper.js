(() => {
  let historyRows = [];
  const num = new Intl.NumberFormat('en-US').format;
  const display = (key, value) => key === 'tier' ? ['后巷','街角门店'][value] : num(value);
  const labels = {hits:'命中',reward:'本单小费',cash:'钱包',lifetimeCash:'累计进账',tier:'店级',rooms:'房间',streak:'连击计数'};
  function allowed(edge, state) {
    function match(g) {
      if (g.eq) return state[g.eq[0]] === g.eq[1];
      return Array.isArray(g.all) && g.all.every(match);
    }
    return !edge.guard || match(edge.guard);
  }
  window.renderPaper = function renderPaper(host) {
    const model = window.HAPPY_PAPER;
    const nodes = new Map(model.nodes.map(n => [n.id, n]));
    const edges = new Map(model.edges.map(e => [e.id, e]));
    const start = () => [{node:model.chapters[0].entries[0],state:{...model.initial},via:null}];
    const possible = (n,s) => model.edges.filter(e => e.from===n && allowed(e,s));
    function advance(run, edge) {
      const prev = run.at(-1);
      if (edge.from!==prev.node || !allowed(edge,prev.state)) return false;
      run.push({node:edge.to,state:{...prev.state,...edge.sets},via:edge.id});
      return true;
    }
    if (!historyRows.length) historyRows = start();
    const traces = model.witnesses.map(w => {
      const run = start();
      w.edge_ids.forEach(k=>advance(run,edges.get(k)));
      return {w,run};
    });
    host.innerHTML = '<div class="hp-paper"><style>'
      +'.hp-paper{max-width:1180px;margin:auto;line-height:1.65}.hp-paper *{box-sizing:border-box}.hp-paper h1,.hp-paper h2,.hp-paper h3{line-height:1.25}.hp-paper p{max-width:82ch}.hp-board{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:1rem}.hp-sheet,.hp-side,.hp-paper details{padding:clamp(.9rem,2vw,1.5rem);border:1px solid #a37e7290;border-radius:9px}.hp-actions,.hp-links{display:flex;gap:.5rem;flex-wrap:wrap;margin:1rem 0}.hp-paper button{font:inherit;cursor:pointer;padding:.48rem .8rem;border:1px solid #997b69;border-radius:5px;background:transparent;color:inherit}.hp-paper button:hover{border-color:#d09e59}.hp-paper button[disabled]{opacity:.45;cursor:default}.hp-paper button.hp-option{background:#734c45;color:#fff6e6;border-color:#a67661}.hp-state{display:grid;grid-template-columns:repeat(auto-fit,minmax(91px,1fr));gap:.45rem}.hp-state span{display:block;border:1px solid #a37e7255;padding:.32rem .56rem;font-size:.84em}.hp-state b{display:block;font-size:1.12em}.hp-diff{border-inline-start:3px solid #d69d61;margin:1em 0;padding:.45rem .75rem}.hp-table{overflow:auto}.hp-table table{border-collapse:collapse;width:100%;text-align:left}.hp-table th,.hp-table td{padding:.4rem .65rem;border-bottom:1px solid #987a7055;white-space:nowrap}.hp-paper details{margin-top:1rem}.hp-paper summary{cursor:pointer;font-weight:650}.hp-meta{opacity:.8;font-size:.9em}.hp-paper li{margin:.2em 0}@media(max-width:730px){.hp-board{grid-template-columns:1fr}.hp-paper h1{font-size:1.9rem}}'
      +'</style><h1>同一笔订单，差一间房</h1><p>你已经攒够第二间房的钱，再过 10 元营业额就能升级。接下四个目标的普通单，看看哪些操作会改变回到大厅后的扩张资格。</p><p class="hp-meta">人工起点 · 相同普通客、基础服务、零魅力、零连击，收入随机系数固定为 1。本实验使用当前发行包函数对相同输入的隔离结算。</p><section class="hp-live"></section><details><summary>两条路线合流后，差异留在哪里</summary><div class="hp-compare"></div></details>'
      +'<details><summary>依据与覆盖范围</summary><p>本样本包含 8 个研究节点、8 条边与 2 个结果。两条见证分别从相同起点执行 5 步，检查每一步能否通过条件以及终点变量。结构审计无错误，4 项独立全作分母未知。纸面起点可通过重新开始恢复。</p><div class="hp-links"><a href="../../notes/evidence.html">可下载路线数据</a><a href="../../notes/evidence.html">Skill 结构审计</a><a href="../../notes/evidence.html">Skill 状态回放</a><a href="../../notes/evidence.html">发行版函数原始结算</a></div></details><div class="hp-links"><a href="#canvas/massage">前台按摩节点 ↗</a><a href="#canvas/income">结算节点 ↗</a><a href="#assets">关联资产 ↗</a><a href="#budget">制作估算 ↗</a></div></div>';
    const live=host.querySelector('.hp-live'),compare=host.querySelector('.hp-compare');
    const summaryTable = () => {
      const mid=traces.map(t=>t.run.find(i=>i.node==='settled').state);
      const end=traces.map(t=>t.run.at(-1).state);
      const cols = [['小费',...mid.map(s=>num(s.reward))],['结算时累计进账',...mid.map(s=>num(s.lifetimeCash))],['两线回来时的店级',...mid.map(s=>display('tier',s.tier))],['尝试买房后的钱包',...end.map(s=>num(s.cash))],['最终的房间数',...end.map(s=>num(s.rooms))],['下一单开始前的连击计数',...end.map(s=>num(s.streak))]];
      return '<div class="hp-table"><table><thead><tr><th>读数</th><th>A · 命中 2 个</th><th>B · 命中 4 个</th></tr></thead><tbody>'+cols.map(c=>'<tr>'+c.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
    };
    compare.innerHTML=summaryTable();
    function draw(){
      const last=historyRows.at(-1), curr=nodes.get(last.node), state=last.state, opts=possible(curr.id,state);
      const prior=historyRows.at(-2)?.state;
      const delta=prior?Object.keys(labels).filter(k=>prior[k]!==state[k]).map(k=>labels[k]+' '+display(k,prior[k])+' → '+display(k,state[k])):[];
      const atFork=historyRows.findIndex(row=>row.node==='choice');
      live.innerHTML='<div class="hp-board"><article class="hp-sheet"><p class="hp-meta">从大厅出发 · 第 '+historyRows.length+' 个状态</p><h2>'+curr.title+'</h2><p>'+curr.body+'</p>'
        +'<div class="hp-state">'+Object.keys(labels).map(k=>'<span>'+labels[k]+'<b>'+display(k,state[k])+'</b></span>').join('')+'</div>'
        +(prior?'<p class="hp-diff">'+(delta.length?delta.join('　'):'此步完成位置或流程的变化，数值沿用上一状态。')+'</p>':'')
        +'<div class="hp-actions">'+opts.map(e=>'<button class="hp-option" type="button" data-go="'+e.id+'">'+e.label+'</button>').join('')+'</div>'
        +(!opts.length?'<p><b>本条见证到此结束。</b> 回到分岔，可用相同订单尝试另一个结果。</p>':'')
        +'<div class="hp-actions"><button type="button" data-cmd="back" '+(!prior?'disabled':'')+'>退一步</button><button type="button" data-cmd="fork" '+(atFork<0||atFork===historyRows.length-1?'disabled':'')+'>回到分岔</button><button type="button" data-cmd="reset" '+(!prior?'disabled':'')+'>重新开始</button></div></article>'
        +'<aside class="hp-side"><h3>我的路线</h3><ol>'+historyRows.map(s=>'<li>'+nodes.get(s.node).title+'</li>').join('')+'</ol><p class="hp-meta">如果两次都回到大厅，早先决定的后果还会保留吗？看钱包、营业额与店级三个读数。</p></aside></div>';
      live.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{if(advance(historyRows,edges.get(b.dataset.go)))draw()});
      live.querySelector('[data-cmd=back]').onclick=()=>{if(historyRows.length>1)historyRows.pop();draw()};
      live.querySelector('[data-cmd=fork]').onclick=()=>{if(atFork>=0)historyRows=historyRows.slice(0,atFork+1);draw()};
      live.querySelector('[data-cmd=reset]').onclick=()=>{historyRows=start();draw()};
    }
    draw();
  };
})();