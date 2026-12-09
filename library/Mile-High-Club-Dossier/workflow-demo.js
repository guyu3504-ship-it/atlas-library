(() => {
  'use strict';

  const cargos = [
    { name: '冷藏', pixels: ['...#...', '.#.#.#.', '..###..', '#######', '..###..', '.#.#.#.', '...#...'] },
    { name: '易碎', pixels: ['..###..', '.#...#.', '.#...#.', '..###..', '...#...', '...#...', '..###..'] },
    { name: '退件', pixels: ['..#....', '.##....', '#######', '.##...#', '..#...#', '......#', '....###'] }
  ];
  const tags = [
    { name: '晨黄', fill: '#ffce62' },
    { name: '潮蓝', fill: '#85c5ff' },
    { name: '荷紫', fill: '#e7a8ec' },
    { name: '苔绿', fill: '#8cdda3' }
  ];
  const statuses = ['待验收', '已验收'];
  const ink = '#26303c';

  function drawCrate(canvas, cargo, tag, status) {
    const ctx = canvas.getContext('2d');
    function rect(color, x, y, w, h) {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    }
    ctx.clearRect(0, 0, 24, 24);
    ctx.imageSmoothingEnabled = false;
    rect(ink, 1, 5, 22, 16);
    rect('#aa754d', 2, 6, 20, 14);
    rect('#d5a373', 2, 6, 20, 2);
    rect('#79533e', 2, 10, 20, 1);
    rect('#79533e', 2, 15, 20, 1);
    rect('#e0b88b', 3, 7, 2, 12);
    rect('#815a43', 5, 8, 1, 11);
    rect('#e0b88b', 19, 7, 2, 12);
    rect(ink, 3, 8, 1, 1);
    rect(ink, 3, 17, 1, 1);
    rect(ink, 7, 8, 11, 11);
    rect(tag.fill, 8, 9, 9, 9);
    cargo.pixels.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        if (row[x] === '#') rect(ink, 9 + x, 10 + y, 1, 1);
      }
    });
    rect(ink, 17, 2, 6, 6);
    rect(status === 0 ? '#ede3c8' : '#bcf4ce', 18, 3, 4, 4);
    if (status === 0) {
      rect(ink, 19, 5, 2, 1);
    } else {
      rect(ink, 18, 5, 1, 1);
      rect(ink, 19, 6, 1, 1);
      rect(ink, 20, 5, 1, 1);
      rect(ink, 21, 4, 1, 1);
    }
  }

  function selectField(host, title, items) {
    const label = document.createElement('label');
    label.textContent = title;
    const select = document.createElement('select');
    select.style.cssText = 'display:block;min-width:6em;padding:.3em .55em;margin-top:.25em;color:inherit;background:#fff;border:1px solid #849294;border-radius:3px;font:inherit';
    for (const name of items) select.add(new Option(name, name));
    label.append(select);
    host.append(label);
    return select;
  }

  function mount() {
    const host = document.getElementById('workflow-sample');
    if (!host) return;
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;gap:1em 1.4em;flex-wrap:wrap;margin:.8em 0';
    const canvas = document.createElement('canvas');
    canvas.width = 24;
    canvas.height = 24;
    canvas.style.cssText = 'width:120px;height:120px;image-rendering:pixelated;background:#f6f1e4;border:1px solid #c7c6b8;box-sizing:content-box';
    canvas.setAttribute('role', 'img');
    const controls = document.createElement('div');
    controls.style.cssText = 'display:flex;gap:.7em 1em;align-items:end;flex-wrap:wrap';
    const cargo = selectField(controls, '货单', cargos.map(c => c.name));
    const tag = selectField(controls, '色签', tags.map(t => t.name));
    const status = selectField(controls, '验收', statuses);
    const output = document.createElement('output');
    output.setAttribute('aria-live', 'polite');
    function update() {
      drawCrate(canvas, cargos[cargo.selectedIndex], tags[tag.selectedIndex], status.selectedIndex);
      const description = [cargo.value, tag.value, status.value].join(' · ');
      canvas.setAttribute('aria-label', '邮船货箱，' + description);
      output.textContent = '当前货箱　' + description;
    }
    controls.addEventListener('change', update);
    row.append(canvas, controls);
    host.append(row, output);
    update();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();