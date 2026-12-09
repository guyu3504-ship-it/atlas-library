(() => {
  'use strict';
  const columns=[
    {name:'开门与接单',ids:['open','front','massage','income']},
    {name:'购买与用人',ids:['room','hire','service','album']},
    {name:'经营状态',ids:['tier','coach','risk','legend']},
    {name:'跨轮进度',ids:['rebirth','legacy','return','late']}
  ];
  const css=`[data-he-canvas]{--hc-paper:#fff2df;--hc-ink:#352c40;--hc-border:#caa17e;--hc-current:#774456;line-height:1.6}
  [data-he-canvas] h1{margin:.3em 0;font-size:clamp(28px,4vw,50px);line-height:1.2}
  [data-he-canvas] p{max-width:84ch;margin:.55em 0}
  [data-he-canvas] .hc-tools,[data-he-canvas] .hc-links{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
  [data-he-canvas] .hc-tools{margin:16px 0 12px}
  [data-he-canvas] button,[data-he-canvas] select,[data-he-canvas] .hc-links a{color:#3b2d3a;background:#fff3de;border:1px solid #bd9679;border-radius:5px;padding:5px 9px;font:inherit;cursor:pointer;max-width:100%}
  [data-he-canvas] a{color:inherit;text-underline-offset:.22em}
  [data-he-canvas] .hc-links a{font-size:13px;text-decoration:none}
  [data-he-canvas] .hc-wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(250px,29%);gap:12px;align-items:start}
  [data-he-canvas] .hc-board{border:1px solid var(--hc-border);border-radius:9px;overflow:hidden;background:linear-gradient(110deg,#f7dfba,#f8e8d2)}
  [data-he-canvas] svg{display:block;width:100%;min-height:400px;height:clamp(400px,56vh,600px);touch-action:none;cursor:grab}
  [data-he-canvas] svg:active{cursor:grabbing}
  [data-he-canvas] .hc-help{border-top:1px solid #d6b99c;color:#544956;background:#f9ecd6;font-size:12px;padding:7px 12px}
  [data-he-canvas] .hc-detail{border:1px solid var(--hc-border);border-radius:9px;padding:15px;background:var(--hc-paper);color:var(--hc-ink);min-width:0}
  [data-he-canvas] .hc-detail h2{font-size:24px;margin:.1em 0 .3em;line-height:1.25}
  [data-he-canvas] .hc-detail h3{font-size:15px;margin:.8em 0 .2em}
  [data-he-canvas] .hc-detail small{font-size:12px;color:#65586b;overflow-wrap:anywhere}
  [data-he-canvas] .hc-writes{border-left:3px solid #b7794b;padding:6px 10px;background:#edd8be}
  [data-he-canvas] details{border-top:1px solid #c59e7e80;margin:.45em 0;padding:6px 0;font-size:14px}
  [data-he-canvas] summary{cursor:pointer}
  [data-he-canvas] .hc-node{cursor:pointer;outline:none}
  [data-he-canvas] .hc-node:focus-visible rect{stroke:#291f3e;stroke-width:4}
  @media(max-width:899px){[data-he-canvas] .hc-wrap{grid-template-columns:1fr}}
  @media(max-width:599px){[data-he-canvas] svg{height:340px;min-height:300px}[data-he-canvas] .hc-tools{gap:4px}[data-he-canvas] button,[data-he-canvas] select{padding:4px 7px}}
  `;
  const SVG='http://www.w3.org/2000/svg';
  function svgEl(tag,attrs,text){const el=document.createElementNS(SVG,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);if(text!==undefined)el.textContent=text;return el}
  function htmlEl(tag,klass,text){const el=document.createElement(tag);if(klass)el.className=klass;if(text!==undefined)el.textContent=text;return el}
  function connectPath(a,b,idx) {
    const bx=b.x,by=b.y,ax=a.x,ay=a.y;
    if(b.col>a.col&&b.col-a.col===1){const x1=ax+184,x2=bx,mid=(x1+x2)/2;return 'M '+x1+' '+(ay+30)+' C '+mid+' '+(ay+30)+' '+mid+' '+(by+30)+' '+(x2-3)+' '+(by+30)}
    if(a.col===b.col && Math.abs(a.row-b.row)===1){const down=by>ay,x=ax+83+idx%3*12;return 'M '+x+' '+(ay+(down?60:0))+' L '+x+' '+(by+(down?-3:63))}
    if(a.col===b.col){const side=ax+193+idx%4*4;return 'M '+(ax+184)+' '+(ay+28)+' H '+side+' V '+(by+28)+' H '+(bx+187)}
    const forward=b.col>a.col, sx=ax+(forward?184:0),tx=bx+(forward?0:184),sign=forward?1:-1,level=(by<ay?Math.min(by,ay)-10:Math.max(by,ay)+72)+idx%4*4;
    return 'M '+sx+' '+(ay+26)+' h '+(sign*12)+' V '+level+' H '+(tx-sign*16)+' V '+(by+22)+' H '+(tx-sign*3)
  }
  window.renderCanvas=function(host,id){
    const model=window.ROUTE_MODEL, map=new Map(model.nodes.map(n=>[n.id,n]));
    let chosen=map.has(id)?id:'front',scale=1,offsetX=0,offsetY=0,drag=null;
    const pos={};columns.forEach((c,i)=>c.ids.forEach((key,j)=>pos[key]={x:19+i*231,y:62+j*106,col:i,row:j}));
    host.innerHTML='<div data-he-canvas><style>'+css+'</style><h1>导演画布</h1><p>从一单前台按摩追到现金、房间和员工，再看哪些变化会留到下一轮。点击节点查看直接条件，点来路可倒查一次结算的前置决定。</p><div class="hc-tools"><label>定位节点 <select data-pick></select></label><button type="button" data-zoom="1.25" aria-label="放大">＋</button><button type="button" data-zoom="0.8" aria-label="缩小">−</button><button type="button" data-fit>全图复位</button></div><div class="hc-wrap"><div class="hc-board"><svg tabindex="0" aria-label="16 个研究节点的有向流程图"><defs><pattern id="he-dots" width="16" height="16" patternUnits="userSpaceOnUse"><rect x="0" y="0" width="1.4" height="1.4" fill="#977358" opacity=".32"/></pattern><marker id="he-arrow" markerWidth="6" markerHeight="6" refX="7" refY="5" viewBox="0 0 10 10" orient="auto"><path d="M 0 0 L 9 5 L 0 10 Z" fill="#966345"/></marker></defs><rect width="100%" height="100%" fill="url(#he-dots)"/><g data-plane></g></svg><div class="hc-help">拖动空白处平移。深色框是当前节点，铜色箭头显示相邻连接；虚线表示还有门槛或事件判定。</div></div><aside class="hc-detail" aria-live="polite"></aside></div></div>';
    const wrap=host.querySelector('[data-he-canvas]'),svg=wrap.querySelector('svg'),plane=wrap.querySelector('[data-plane]'),select=wrap.querySelector('select'),detail=wrap.querySelector('aside');
    function compact(){return wrap.clientWidth<650}
    function resetBox(){svg.setAttribute('viewBox','0 0 925 500');scale=1;offsetX=offsetY=0}
    function center(key){if(compact()){const p=pos[key];svg.setAttribute('viewBox','0 0 340 300');scale=1;offsetX=170-(p.x+92);offsetY=145-(p.y+31)}}
    for(const c of columns){const group=document.createElement('optgroup');group.label=c.name;for(const key of c.ids){const option=document.createElement('option');option.value=key;option.text=map.get(key).title;group.append(option)}select.append(group)}
    const gated=new Set(['income-room','room-hire','income-coach','income-tier','tier-room','service-risk','income-rebirth','rebirth-legacy','return-legend','return-late','late-coach']);
    function transform(){plane.setAttribute('transform','translate('+offsetX+' '+offsetY+') scale('+scale+')')}
    function draw(){
      plane.replaceChildren();transform();
      columns.forEach((c,i)=>{plane.append(svgEl('text',{x:19+i*231,y:29,fill:'#6d4c43','font-size':15,'font-weight':650},c.name),svgEl('line',{x1:19+i*231,y1:41,x2:204+i*231,y2:41,stroke:'#a88a70'}))});
      const adjacent=e=>e.from===chosen||e.to===chosen;
      model.edges.slice().sort((a,b)=>Number(adjacent(a))-Number(adjacent(b))).forEach((e,i)=>{const on=adjacent(e);const line=svgEl('path',{d:connectPath(pos[e.from],pos[e.to],i),fill:'none',stroke:on?'#a15c3d':'#ad9683','stroke-width':on?2.5:1.3,opacity:on?1:.54,'marker-end':'url(#he-arrow)','stroke-dasharray':gated.has(e.id)?'5 3':'none'});line.append(svgEl('title',{},e.label+' · '+e.condition));plane.append(line)});
      for(const n of model.nodes){const p=pos[n.id],active=n.id===chosen;
        const g=svgEl('g',{class:'hc-node',role:'button',tabindex:'0','aria-label':n.title,'aria-pressed':String(active)});
        g.append(svgEl('rect',{x:p.x,y:p.y,rx:5,width:184,height:60,fill:active?'#684152':'#fff6e8',stroke:active?'#573049':'#aa886a','stroke-width':active?2:1.2}),svgEl('text',{x:p.x+12,y:p.y+25,fill:active?'#fff7df':'#3a2f3a','font-size':17,'font-weight':600},n.title),svgEl('text',{x:p.x+12,y:p.y+46,fill:active?'#edc9a7':'#6d5b5a','font-size':12},n.lane));
        g.onclick=()=>pick(n.id,true);g.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();pick(n.id,true);select.focus({preventScroll:true})}};plane.append(g)}
    }
    function linkArea(title,es,dest){const block=htmlEl('section');block.append(htmlEl('h3','',title));if(!es.length){block.append(htmlEl('p','','本研究图的起始节点。'));return block}
      es.forEach(e=>{const d=htmlEl('details'),target=e[dest],sum=htmlEl('summary','',map.get(target).title+' · '+e.label),btn=htmlEl('button','','定位「'+map.get(target).title+'」');btn.type='button';btn.onclick=()=>pick(target,true);d.append(sum,htmlEl('p','','触发条件　'+e.condition),htmlEl('p','','结果　'+e.effect),htmlEl('small','','证据　'+e.evidence),htmlEl('p'));d.lastChild.append(btn);block.append(d)});return block
    }
    function pick(key,record){chosen=key;select.value=key;center(key);if(record)history.replaceState(null,'','#canvas/'+key);draw();
      const n=map.get(key),links=htmlEl('div','hc-links');
      for(const [name,hash] of [['纸面推演','paper'],['阶段与人物','story'],['机制','rules'],['资产','assets'],['制作成本','budget']]){const a=htmlEl('a','',name+' ↗');a.href='#'+hash;links.append(a)}
      detail.replaceChildren(htmlEl('small','',n.lane),htmlEl('h2','',n.title),htmlEl('p','',n.summary),htmlEl('p','hc-writes',n.state),linkArea('从哪里来',model.edges.filter(e=>e.to===key),'from'),linkArea('接下来去哪',model.edges.filter(e=>e.from===key),'to'),htmlEl('h3','','复核'),htmlEl('small','',n.evidence),links)
    }
    function zoom(f){const z=Math.min(3,Math.max(.5,scale*f)),cx=svg.viewBox.baseVal.width/2,cy=svg.viewBox.baseVal.height/2;offsetX=cx-(cx-offsetX)*(z/scale);offsetY=cy-(cy-offsetY)*(z/scale);scale=z;transform()}
    select.onchange=()=>pick(select.value,true);
    wrap.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>zoom(Number(b.dataset.zoom)));
    wrap.querySelector('[data-fit]').onclick=()=>{resetBox();draw()};
    function coords(e){const point=svg.createSVGPoint();point.x=e.clientX;point.y=e.clientY;return point.matrixTransform(svg.getScreenCTM().inverse())}
    svg.onpointerdown=e=>{if(e.target.closest('.hc-node'))return;const p=coords(e);drag=[p.x,p.y,offsetX,offsetY];svg.setPointerCapture(e.pointerId)};
    svg.onpointermove=e=>{if(!drag)return;const p=coords(e);offsetX=drag[2]+p.x-drag[0];offsetY=drag[3]+p.y-drag[1];transform()};
    svg.onpointerup=svg.onpointercancel=()=>drag=null;
    svg.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();zoom(e.deltaY<0?1.2:.8333)}},{passive:false});
    resetBox();pick(chosen,false)
  }
})();