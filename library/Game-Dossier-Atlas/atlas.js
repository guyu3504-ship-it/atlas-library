(() => {
  const games = window.DOSSIER_CATALOG;
  const shelf = document.querySelector('#shelf');
  const filters = document.querySelector('#filters');
  const search = document.querySelector('#query');
  let current = '';
  const make = (tag, cls, value) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (value !== undefined) el.textContent = value;
    return el;
  };
  function makeCard(game) {
    const article = make('article','card');
    const a = make('a','book');
    a.href = game.entry;
    a.setAttribute('aria-label','进入《'+game.title+' '+game.subtitle+'》拆解');
    const art = make('div','art');
    if(game.cover){const image = make('img');image.src=game.cover;image.alt='';art.append(image)}else{art.append(make('strong','placeholder',game.title))}
    const content = make('div','content');
    const genre = make('span','kind',game.kind);
    const title = make('h2','',game.title);
    const subtitle = make('span','subtitle',game.subtitle||'');
    const summary = make('p','summary',game.summary);
    const open = make('span','open','进入拆解'); open.append(make('b','arrow','↗'));
    content.append(genre,title,subtitle,summary,open);
    a.append(art,content);article.append(a);
    if(game.extras?.length){const list=make('div','extra');for (const link of game.extras){const x=make('a','',link.label);x.href=link.url;list.append(x)}article.append(list)}
    return article;
  }
  function render() {
    const q = search.value.trim().toLocaleLowerCase();
    const result=games.filter(g=>(!current||g.kind===current)&&[g.title,g.subtitle,g.kind,g.summary].join(' ').toLocaleLowerCase().includes(q));
    shelf.replaceChildren(...result.map(makeCard));
    document.querySelector('#empty').hidden=!!result.length;
    document.querySelector('#status').textContent='显示 '+result.length+' 部作品';
    for(const btn of filters.children)btn.setAttribute('aria-pressed',String(btn.dataset.kind===current));
  }
  for(const kind of ['',...new Set(games.map(g=>g.kind))]){
    const count=kind?games.filter(g=>g.kind===kind).length:games.length;
    const btn=make('button','',kind||'全部作品');btn.type='button';btn.dataset.kind=kind;btn.append(make('small','',String(count)));btn.onclick=()=>{current=kind;render()};filters.append(btn)
  }
  document.querySelector('#total').textContent=String(games.length).padStart(2,'0');
  search.oninput=render;document.querySelector('#clear').onclick=()=>{search.value='';current='';render();search.focus()};render();
})();