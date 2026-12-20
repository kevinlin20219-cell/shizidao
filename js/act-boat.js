'use strict';
/* 拾字岛 · 码头：读懂嘎嘎婶的纸条，找到她的小船 */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL;
  const BDEFS = `<linearGradient id="hsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe4cc"/><stop offset="1" stop-color="#fff6e6"/></linearGradient>
<linearGradient id="hgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4f0a6"/><stop offset="1" stop-color="#a6d781"/></linearGradient>
<linearGradient id="hwt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a4e9ef"/><stop offset=".5" stop-color="#6ccbe6"/><stop offset="1" stop-color="#3fa4d8"/></linearGradient>
<radialGradient id="hwl" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#d8f5b0"/><stop offset=".6" stop-color="#9fd67f"/><stop offset="1" stop-color="#6fb866"/></radialGradient>`;
  /* 船：[x, y, 帆的颜色, 帆上的图案, 第几棵柳树] */
  const BT = { A: [150, 350, 'B', 'fish', 1], B: [418, 360, 'R', 'fish', 2], C: [525, 342, 'B', 'star', 2], D: [628, 362, 'B', 'fish', 2], E: [880, 350, 'B', 'fish', 3] };
  const DOCK = [520, 452];

  function bg() {
    Y.reseed(21);
    const rnd = Y.rnd;
    let h = `<rect x="-500" y="-300" width="2024" height="1200" fill="url(#hwt)"/><rect x="-500" y="-300" width="2024" height="470" fill="url(#hsk)"/><circle cx="900" cy="40" r="120" fill="url(#hsun)"/>
<g transform="translate(240 70)">${Y.cloudS(.45)}</g><g transform="translate(640 50)">${Y.cloudS(.35)}</g><g transform="translate(-100 90)">${Y.cloudS(.4)}</g>
<path d="M-500 150 Q-300 110 0 150 Q170 104 330 140 Q500 92 700 134 Q860 104 1024 138 Q1300 110 1524 150 V176 H-500z" fill="#d6ebdc" ${OL}/>${Y.hut(168, 128, .7, '#ffb3c9')}${Y.hut(508, 118, .6, '#9fd0f7')}${Y.hut(861, 124, .65, '#ffd166')}${[[128, 132], [200, 130], [470, 120], [548, 118], [820, 126], [-60, 136], [1100, 134]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="url(#gtree)" ${OL}/>`).join('')}`;
    h += `<path d="M-500 162 H1524 V258 Q760 276 512 266 Q260 280 -500 258z" fill="url(#hgr)"/><path d="M-500 252 Q260 274 512 262 Q760 272 1524 252 V284 Q760 300 512 290 Q260 302 -500 284z" fill="#ffe8c4"/>`;
    for (let i = 0; i < 46; i++) { const x = (rnd() * 1300 - 140) | 0, y = (170 + rnd() * 80) | 0, col = ['#ff9fbf', '#ffe07a', '#fff'][i % 3]; h += `<g transform="translate(${x} ${y})">${[0, 90, 180, 270].map(a => `<circle cx="${(2.6 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(2.6 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="2.2" fill="${col}"/>`).join('')}<circle r="1.3" fill="#ffcf4a"/></g>`; }
    const pad = (x, y, s, fl2) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 L12 -4 A15 9 0 1 0 12 4z" fill="#9ad67f" stroke="#5ea95e" stroke-width="1.5"/><path d="M0 0 L-9 -4 M0 0 L-7 5 M0 0 L4 8" stroke="#7cc06a" stroke-width="1"/>${fl2 ? `<g transform="translate(-3 -3)">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="3" ry="6" transform="rotate(${a}) translate(0 -5)" fill="#ffc2d6" stroke="#e88aaa" stroke-width=".8"/>`).join('')}<circle r="2.6" fill="#ffd166"/></g>` : ''}</g>`;
    h += pad(60, 448, 1.1, true) + pad(100, 470, .8) + pad(985, 455, 1, true) + pad(770, 472, .9) + pad(948, 478, .7) + pad(-60, 430, 1, true);
    const willow = (x, i) => {
      let w = `<g transform="translate(${x} 0)${i === 1 ? ' scale(1.24 1)' : ''}"><ellipse cx="0" cy="318" rx="110" ry="22" fill="#4d9a5a" opacity=".16"/><ellipse cy="264" rx="44" ry="9" fill="url(#gsh)"/><path d="M-9 264 Q-4 190 -15 118 H11 Q2 190 9 264z" fill="url(#gwood)" stroke="${LINE}" stroke-width="2"/><path d="M-3 250 q-3 -20 0 -40 M3 200 q2 -14 -1 -30" stroke="#c48e60" stroke-width="1.6" fill="none"/>${Y.union([[-60, 112, 40], [0, 100, 50], [60, 112, 40], [-30, 84, 34], [30, 84, 34]], 'url(#hwl)', 2)}`;
      for (let j = -6; j <= 6; j++) { const sx = j * 15, len = 150 + ((j * j * 7 + i * 13) % 60), col = ['#8fd17a', '#6fbf6a', '#b5e58f'][(j + 9) % 3], d = `M${sx} 112 Q${sx + 8} ${112 + len * .5} ${sx - 3} ${112 + len}`; w += `<path d="${d}" stroke="${col}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#d4f5b0" stroke-width="2.4" fill="none" stroke-dasharray="2 11" stroke-linecap="round" opacity=".55"/>`; }
      /* 树干上的小木牌：第几棵 */
      return w + `<ellipse cx="-34" cy="80" rx="30" ry="12" fill="#fff" opacity=".35"/><circle cx="-56" cy="104" r="5" fill="#fff" opacity=".3"/></g>`;
    };
    [190, 520, 850].forEach((x, i) => h += willow(x, i));
    return h;
  }
  const front = () => `<path d="M-500 508 Q512 528 1524 508 V900 H-500z" fill="url(#gwood)" stroke="${LINE}" stroke-width="2.4"/><path d="M-500 512 Q512 532 1524 512" fill="none" stroke="#ffe2c0" stroke-width="4"/>` + [...Array(20)].map((_, i) => `<path d="M${i * 92 - 460} ${520 + Math.sin(i) * 2} L${i * 92 - 480} 900" stroke="#c48e60" stroke-width="2"/><circle cx="${i * 92 - 420}" cy="${528 + (i % 2)}" r="1.8" fill="#a8744c"/><circle cx="${i * 92 - 430}" cy="600" r="1.8" fill="#a8744c"/>`).join('') +
    `<path d="M529 488 Q690 528 851 488" stroke="${LINE}" stroke-width="5" fill="none"/><path d="M529 488 Q690 528 851 488" stroke="#f0cf94" stroke-width="3" fill="none" stroke-dasharray="5 3"/>` + [520, 860].map(x => `<g transform="translate(${x} 524)"><rect x="-9" y="-46" width="18" height="52" rx="5" fill="url(#gwood)" ${OL}/><ellipse cy="-46" rx="9" ry="3.5" fill="#f8d8b4" ${OL}/><path d="M-9 -32 q9 6 18 0 M-9 -26 q9 6 18 0" stroke="#e8c48a" stroke-width="3" fill="none"/></g>`).join('') +
    `<g transform="translate(850 578)"><path d="M-12 -14 H12 L9 4 H-9z" fill="#f0a383" ${OL}/>${Y.tulip(-6, -16, '#ff8fab')}${Y.tulip(0, -18, '#ffd166')}${Y.tulip(6, -16, '#c9a8ff')}<rect x="-14" y="-18" width="28" height="6" rx="3" fill="#f5b598" ${OL}/></g>` + Y.lamp(995, 604, 1.1) +
    `<g transform="translate(300 590)"><rect x="-26" y="-30" width="52" height="34" rx="6" fill="#f2d1a8" ${OL}/><path d="M-26 -18 H26 M0 -30 V4" stroke="#d9a86a" stroke-width="2"/><rect x="-18" y="-46" width="36" height="16" rx="4" fill="#ffe3b8" ${OL}/></g>`;

  let root, svg, boatsG, note, tip, done = false, busy = false;
  const live = () => {
    Y.reseed(9); const rnd = Y.rnd; let h = '';
    for (let i = 0; i < 26; i++) h += `<circle class="tw" cx="${(rnd() * 1200 - 90) | 0}" cy="${(300 + rnd() * 200) | 0}" r="${(1.5 + rnd() * 2.5).toFixed(1)}" fill="#fff" style="animation-delay:${(-rnd() * 4).toFixed(2)}s"/>`;
    for (let i = 0; i < 12; i++) h += `<g transform="translate(${(rnd() * 1100 - 40) | 0} ${(300 + rnd() * 190) | 0})"><path class="wv" d="M0 0 q8 -6 16 0 t16 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" style="animation-delay:${(-rnd() * 5).toFixed(2)}s"/></g>`;
    h += `<path d="M-500 284 Q260 302 512 290 Q760 300 1524 284" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="18 12" class="foam" opacity=".8"/>`;
    [[330, 60, 0], [352, 50, -1.5], [720, 78, -3]].forEach(([x, y, d]) => h += `<g transform="translate(${x} ${y})"><g class="flit" style="animation-delay:${d}s"><path d="M-8 0 Q-4 -5 0 0 Q4 -5 8 0" stroke="#8a6a7a" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`);
    return h;
  };
  const placeBoats = () => boatsG.querySelectorAll('.bt').forEach(g => { const id = g.dataset.b, [x, y] = done && id === 'D' ? DOCK : BT[id]; g.style.transform = `translate(${x}px,${y}px)`; });

  const duck = (k, keys) => { tip.set(k); (keys || '').split(',').filter(Boolean).forEach(kk => Y.lit(note, kk)); };
  const tapBoat = async id => {
    if (busy) return;
    const g = boatsG.querySelector(`[data-b="${id}"]`);
    if (done) { Y.sfx('splash'); g.querySelector('.mid').classList.remove('wig'); void g.getBoundingClientRect(); g.querySelector('.mid').classList.add('wig'); if (id === 'D') tip.set('b_ride'); return; }
    const [, , sl, mk, w] = BT[id];
    const no = (k, kk) => { Y.sfx('soft'); duck(k, kk); const m = g.querySelector('.mid'); m.classList.remove('no'); void g.getBoundingClientRect(); m.classList.add('no'); };
    if (w !== 2) return no(w === 1 ? 'b_w1' : 'b_w3', 'w2');
    if (sl !== 'B') return no('b_red', 'blue');
    if (mk !== 'fish') return no('b_star', 'fish');
    busy = true; done = true; Y.sfx('splash'); placeBoats();
    tip.set('b_ok');
    await new Promise(r => setTimeout(r, 1900));
    Y.sfx('win'); const [sx, sy] = Y.toScreen(DOCK[0], DOCK[1] - 80); Y.hearts(root, sx, sy, 9);
    await Y.say('b_ok');
    Y.set('boat'); Y.addTo('items', 'shell');
    const v = await Y.reward({ icon: Y.itemIcon('shell'), title: '嘎嘎婶送你一串贝壳项链！', where: '已经放进衣橱里，点右上角的“衣橱”就能戴上。', next: Y.story.nextText(), go: '去衣橱戴上', ok: '回小岛' });
    busy = false;
    Y.go(v === 'go' ? 'home' : 'map', 'from_boat');
  };

  Y.scenes.boat = {
    mood: 'day',
    async build(r) {
      root = r;
      svg = Y.newSvg(r, '柳树下的小码头，停着五只小船');
      const b1 = Y.bake(bg(), -500, -300, 2024, 1200, BDEFS), b2 = Y.bake(front(), -500, 470, 2024, 430, BDEFS);
      svg.innerHTML = `<defs>${BDEFS}</defs>${b1.tag}<g>${live()}</g>${[190, 520, 850].map((x, i) => `<g transform="translate(${x} 214)"><rect x="-16" y="-13" width="32" height="26" rx="6" fill="#fffaf0" stroke="${LINE}" stroke-width="1.6"/><text class="tag" y="7" text-anchor="middle">${'一二三'[i]}</text></g>`).join('')}<g class="boats"></g>${b2.tag}`;
      boatsG = svg.querySelector('.boats');
      boatsG.innerHTML = Object.keys(BT).map((id, i) => { const [x, y, sl, mk] = BT[id]; return `<g class="bt" data-b="${id}" style="transform:translate(${x}px,${y}px)"><g class="mid"><g class="bob" style="animation-delay:${-i * .8}s">${Y.boatArt(sl, mk)}<rect x="-72" y="-104" width="144" height="150" fill="transparent"/></g></g></g>`; }).join('');
      note = Y.el('div', 'note'); r.appendChild(note);
      note.innerHTML = `<div class="nt"><b>嘎嘎婶的纸条</b><button class="rp" aria-label="再读一遍">${Y.SPK}</button></div><p>${Y.T('b_note')}</p>`;
      note.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('.rp')) Y.say('b_note'); });
      tip = Y.yeyeTip(r, 'duckt', 'duck');
      Y.backBtn(r);
      svg.addEventListener('click', e => { const g = e.target.closest('.bt'); if (g) tapBoat(g.dataset.b); });
      await Promise.all([b1.ready, b2.ready]);
    },
    async enter() {
      done = Y.has('boat'); busy = false; placeBoats();
      note.hidden = done;
      if (done) { tip.set('b_again'); return; }
      tip.set('b_in', true);
      await Y.say('b_in', 'b_note');
    }
  };
}
