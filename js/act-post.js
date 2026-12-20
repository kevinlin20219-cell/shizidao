'use strict';
/* 拾字岛 · 第六单元 海边邮局（借助关键句理解一段话；习作“这儿真美”）：
   ① 三张淋花了的明信片：点出最能说清这段话主要意思的那句，放进标题框，印刷机照着标题印画——
      选了只说一样东西的句子，画上就只印出那一样，别的都是问号；选对关键句，整幅画都回来了。
   ② 做一张小岛的明信片：先选地方，再写一句总的话当开头，最后挑两三句和开头同一个意思的话，寄去春夏岛。 */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL;
  const PDEFS = `<linearGradient id="pwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3ee"/><stop offset="1" stop-color="#ffcfe0"/></linearGradient>
<pattern id="pstripe" width="48" height="10" patternUnits="userSpaceOnUse"><rect width="24" height="10" fill="#fff" opacity=".55"/></pattern>
<pattern id="ptile" width="72" height="72" patternUnits="userSpaceOnUse"><rect width="72" height="72" fill="#fff4f7"/><rect width="36" height="36" fill="#ffd9e6"/><rect x="36" y="36" width="36" height="36" fill="#ffd9e6"/></pattern>
<linearGradient id="ppanel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe6ff"/><stop offset="1" stop-color="#9fc8f2"/></linearGradient>
<linearGradient id="pcount" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfeeff"/></linearGradient>
<linearGradient id="pmach" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9e9ff"/><stop offset=".6" stop-color="#8cc8f2"/><stop offset="1" stop-color="#5fa6de"/></linearGradient>
<linearGradient id="psea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe8ff"/><stop offset=".55" stop-color="#e8f7ff"/><stop offset=".56" stop-color="#7fd0ea"/><stop offset="1" stop-color="#4fb0d6"/></linearGradient>
<radialGradient id="pglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3c6" stop-opacity=".9"/><stop offset="1" stop-color="#fff3c6" stop-opacity="0"/></radialGradient>`;
  /* 明信片上画的颜色 */
  const PCDEFS = `<linearGradient id="csea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fdcf0"/><stop offset="1" stop-color="#3f9ccc"/></linearGradient>
<linearGradient id="csky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6ff"/><stop offset="1" stop-color="#fff4e0"/></linearGradient>
<linearGradient id="cdusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb48a"/><stop offset="1" stop-color="#ffe3b0"/></linearGradient>
<linearGradient id="cnight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e4a8c"/><stop offset="1" stop-color="#8a86c6"/></linearGradient>
<linearGradient id="csand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffeac2"/><stop offset="1" stop-color="#f6cf8e"/></linearGradient>
<linearGradient id="cgrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c6eba6"/><stop offset="1" stop-color="#86c97a"/></linearGradient>
<filter id="cblur"><feGaussianBlur stdDeviation="7"/></filter>`;
  Y.DEFS += PCDEFS;

  /* ───────── 三张明信片：关键句是哪句，别的句子各说一样什么 ───────── */
  const CARDS = [
    { id: 'pc1', t: 'pc1_t', s: ['pc1_0', 'pc1_1', 'pc1_2', 'pc1_3'], key: 0, el: [null, 'coral', 'fish', 'shell'], bg: 'sea', j: [0, 'shubuqing', '数不清'] },
    { id: 'pc2', t: 'pc2_t', s: ['pc2_0', 'pc2_1', 'pc2_2', 'pc2_3'], key: 3, el: ['street', 'roof', 'tree', null], bg: 'town', j: [1, 'shanshan', '闪闪发亮'] },
    { id: 'pc3', t: 'pc3_t', s: ['pc3_0', 'pc3_1', 'pc3_2', 'pc3_3'], key: 0, el: [null, 'berry', 'mush', 'squ'], bg: 'wood', j: [0, 'baoku', '宝库'] }
  ];
  const coral = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V-34 M0 -18 L-14 -32 M0 -24 L12 -40 M-14 -32 V-44 M12 -40 L20 -48" stroke="${LINE}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M0 0 V-34 M0 -18 L-14 -32 M0 -24 L12 -40 M-14 -32 V-44 M12 -40 L20 -48" stroke="${c}" stroke-width="6" stroke-linecap="round" fill="none"/></g>`;
  const fishS = (x, y, s, c, f) => `<g transform="translate(${x} ${y}) scale(${f ? -s : s} ${s})"><path d="M-14 0 Q0 -12 14 0 Q0 12 -14 0z M14 0 l10 -7 v14z" fill="${c}" ${OL}/><circle cx="-6" cy="-2" r="2" fill="${LINE}"/><path d="M0 -8 q3 8 0 16" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/></g>`;
  const ELS = {
    coral: () => coral(80, 250, 1.6, '#ff8fab') + coral(130, 258, 1.2, '#ffb36b') + coral(52, 262, 1, '#c9a8ff'),
    fish: () => fishS(190, 190, 1.2, '#ffd166') + fishS(236, 214, 1, '#8fe0c8', 1) + fishS(206, 236, .9, '#ff9fb8') + fishS(258, 176, .8, '#9fc8ff', 1),
    shell: () => `<g transform="translate(316 262) scale(1.6)">${Y.shell(0, 0)}</g><g transform="translate(352 252) scale(1.2)">${Y.shell(0, 0)}</g>${Y.star5(290, 254, 1.3, '#ffb36b')}`,
    street: () => `<path d="M150 300 L190 196 H214 L254 300z" fill="#f6efe6" ${OL}/><path d="M202 206 V290" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/><g transform="translate(270 270)"><path d="M0 0 L16 -40" stroke="#a8744c" stroke-width="3.4"/><path d="M-8 4 L8 -6 L4 8z" fill="#ffd166" ${OL}/></g>${Y.sparkle(178, 250, 1, '#fff')}${Y.sparkle(232, 230, .8, '#fff')}`,
    roof: () => [[60, 170, '#ff7a6b'], [120, 160, '#ff8f7a'], [290, 164, '#ff7a6b'], [346, 172, '#ff9a84']].map(([x, y, c]) => `<g transform="translate(${x} ${y})"><rect x="-22" y="0" width="44" height="40" fill="#fffaf2" ${OL}/><path d="M-30 2 L0 -26 L30 2z" fill="${c}" ${OL}/><rect x="-7" y="14" width="14" height="14" rx="2" fill="#9fd4f5" ${OL}/>${Y.sparkle(10, -12, .7, '#fff')}</g>`).join(''),
    tree: () => [[30, 250], [110, 250], [300, 250], [380, 250]].map(([x, y]) => Y.tree(x, y, .62, 'gtree')).join(''),
    berry: () => `${Y.tree(110, 240, 1.15, 'gtree')}${[[86, 170], [118, 160], [140, 182], [96, 196], [128, 204], [74, 190]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#ff5a6a" ${OL}/><circle cx="${x - 2}" cy="${y - 2}" r="2" fill="#fff"/>`).join('')}`,
    mush: () => [[200, 268, 1.2], [236, 276, .9], [262, 264, 1.05]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 0 Q-8 -14 -5 -16 H5 Q8 -14 7 0z" fill="#fff6ea" ${OL}/><path d="M-20 -14 Q-18 -36 0 -37 Q18 -36 20 -14 Q0 -9 -20 -14z" fill="#ff7a6b" ${OL}/><circle cx="-8" cy="-26" r="3.4" fill="#fff"/><circle cx="7" cy="-29" r="3" fill="#fff"/></g>`).join(''),
    squ: () => `<g transform="translate(${330 - 30} ${282 - Y.CH_H(60)})">${Y.chara('squ', 60)}</g><g transform="translate(360 264)"><ellipse rx="9" ry="12" fill="#b9825a" ${OL}/><path d="M-8 -4 H8 M-8 4 H8" stroke="${LINE}" stroke-width="1" opacity=".5"/></g>`
  };
  const bgArt = b => b === 'sea' ? `<rect width="400" height="300" fill="url(#csea)"/><path d="M0 70 Q100 56 200 70 Q300 84 400 70" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/><path d="M0 268 Q200 236 400 262 V300 H0z" fill="url(#csand)"/><path d="M140 70 Q200 30 260 70z" fill="#8fd07e" ${OL}/><path d="M200 42 Q210 20 226 18" stroke="#a8744c" stroke-width="3" fill="none"/>`
    : b === 'town' ? `<rect width="400" height="300" fill="url(#csky)"/><path d="M0 120 H400 V150 H0z" fill="#8fdcf0"/><path d="M0 150 H400 V300 H0z" fill="#e9f4e2"/>${Y.boatArt ? `<g transform="translate(200 118) scale(.22)">${Y.boatArt('B', 'fish')}</g>` : ''}`
      : `<rect width="400" height="300" fill="url(#csky)"/><path d="M0 200 Q200 170 400 200 V300 H0z" fill="url(#cgrass)"/>${Y.pine(330, 200, .9)}${Y.pine(370, 210, .7)}`;
  /* shown：印出来的几样；null 表示还没印（淋花了） */
  const cardPic = (C, shown) => {
    const els = C.el.filter(Boolean);
    let p = `<svg viewBox="0 0 400 300" class="bk-pic pcpic">`;
    if (!shown) return p + `<g filter="url(#cblur)" opacity=".55">${bgArt(C.bg)}${els.map(e => ELS[e]()).join('')}</g>${[...Array(14)].map((_, i) => `<path d="M${20 + i * 28} ${20 + (i * 37) % 120} l-8 22" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`).join('')}<text x="200" y="160" text-anchor="middle" class="kt">画被雨淋花了</text></svg>`;
    p += bgArt(C.bg);
    els.forEach(e => { p += shown.includes(e) ? `<g class="pe" data-pe="${e}">${ELS[e]()}</g>` : `<g class="ghost">${ELS[e]()}</g>`; });
    const miss = els.filter(e => !shown.includes(e));
    const QP = { coral: [90, 210], fish: [222, 206], shell: [326, 240], street: [202, 250], roof: [200, 150], tree: [70, 210], berry: [110, 180], mush: [232, 250], squ: [330, 230] };
    miss.forEach(e => { const [x, y] = QP[e]; p += `<g transform="translate(${x} ${y})"><circle r="20" fill="#fff" opacity=".9" stroke="#ff9fb8" stroke-width="3" stroke-dasharray="5 4"/><text y="8" text-anchor="middle" class="kt" style="font-size:24px">？</text></g>`; });
    return p + `</svg>`;
  };

  /* ───────── 我的明信片 ───────── */
  const MY = {
    pier: { nm: 'mp_pier', heads: ['busy', 'calm'] },
    poem: { nm: 'mp_poem', heads: ['color', 'sound'] }
  };
  const HEAD = { busy: 'mp_h_busy', calm: 'mp_h_calm', color: 'mp_h_color', sound: 'mp_h_sound' };
  const DET = { busy: ['mp_busy1', 'mp_busy2', 'mp_busy3'], calm: ['mp_calm1', 'mp_calm2', 'mp_calm3'], color: ['mp_color1', 'mp_color2', 'mp_color3'], sound: ['mp_sound1', 'mp_sound2', 'mp_sound3'] };
  const MIS = { busy: 'po_mis_busy', calm: 'po_mis_calm', color: 'po_mis_color', sound: 'po_mis_sound' };
  /* 我的明信片的画：d 是写上的几句，每句画上一样东西；不给 d 时（挑地方的小图、墙上的照片）把这一组都画上 */
  const myPic = (P, h, d) => {
    const has = k => !d || d.includes(k);
    let p = `<svg viewBox="0 0 400 300" class="bk-pic">`;
    if (P === 'pier') {
      const night = h === 'calm';
      p += `<rect width="400" height="300" fill="${night ? 'url(#cnight)' : 'url(#cdusk)'}"/><path d="M0 150 H400 V300 H0z" fill="url(#csea)"/>`;
      if (night) p += `<circle cx="320" cy="60" r="22" fill="#fff6c4"/><circle cx="330" cy="54" r="20" fill="#3e4a8c"/>${[[60, 40], [140, 70], [220, 30], [270, 90]].map(([x, y]) => Y.sparkle(x, y, .6, '#fff')).join('')}`;
      else p += `<circle cx="320" cy="132" r="30" fill="#ffd36b" opacity=".95"/><path d="M200 150 H400" stroke="#ffd36b" stroke-width="4" opacity=".5"/>`;
      p += `<path d="M0 262 Q200 248 400 262 V300 H0z" fill="url(#csand)"/>`;
      /* 木栈道：有桩子 */
      p += `${[16, 70, 124, 170].map(x => `<rect x="${x}" y="244" width="9" height="34" rx="2" fill="#a8744c" ${OL}/>`).join('')}<path d="M0 228 H184 V246 H0z" fill="url(#gwood)" ${OL}/><path d="M36 228 V246 M80 228 V246 M124 228 V246" stroke="#a8744c" stroke-width="1.4"/>`;
      if (has('mp_busy1')) p += `<g transform="translate(250 198) scale(.6)">${Y.boatArt('A', 'fish')}</g><g transform="translate(40 214)"><rect x="-18" y="0" width="36" height="16" rx="3" fill="#c98d5e" ${OL}/>${fishS(0, -2, .7, '#9fc8ff')}</g><g transform="translate(150 214)"><rect x="-16" y="0" width="32" height="15" rx="3" fill="#c98d5e" ${OL}/>${fishS(0, -2, .6, '#ffd166', 1)}</g>`;
      if (has('mp_busy2')) p += [[90, 70], [130, 50], [250, 80], [200, 40]].map(([x, y]) => `<path d="M${x - 12} ${y} q6 -7 12 0 q6 -7 12 0" stroke="${LINE}" stroke-width="2.6" fill="none"/>`).join('');
      if (has('mp_busy3')) p += `<g transform="translate(78 ${230 - Y.CH_H(70) * .7}) scale(.7)">${Y.chara('duck', 70)}</g>`;
      if (has('mp_calm1')) p += `<path d="M290 170 H350 M296 184 H344 M304 198 H336" stroke="#fff6c4" stroke-width="4" stroke-linecap="round" opacity=".8"/>`;
      if (has('mp_calm2')) p += `<g transform="translate(250 222) scale(.42)">${Y.boatArt('B', 'fish')}</g><text x="284" y="176" class="kt sm" fill="#fff">z z</text>`;
      if (has('mp_calm3')) p += `<path d="M196 262 q16 -8 32 0 q16 -8 32 0 q16 -8 32 0 q16 -8 32 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    } else {
      p += `<rect width="400" height="300" fill="url(#csky)"/><g transform="translate(200 50)">${Y.cloudS(.5)}</g><path d="M0 120 Q120 40 220 90 Q320 30 400 110 V300 H0z" fill="#f2b38a" ${OL}/><path d="M0 220 Q200 190 400 220 V300 H0z" fill="url(#cgrass)"/>`;
      if (h === 'color') {
        p += Y.tree(80, 240, .9, has('mp_color1') ? 'gmaple' : 'gtree') + Y.tree(310, 236, .85, has('mp_color2') ? 'gyel' : 'gtree');
        if (has('mp_color1')) p += [[40, 250], [110, 262]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i * 40}) scale(.55)">${Y.LEAF(14)}</g>`).join('');
        if (has('mp_color3')) p += `<path d="M196 240 Q192 210 200 186" stroke="#a8744c" stroke-width="5" fill="none"/>` + [[180, 196], [200, 182], [218, 198], [190, 214]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#ff9a3c" ${OL}/><path d="M${x - 3} ${y - 8} h6" stroke="#5fae55" stroke-width="3" stroke-linecap="round"/>`).join('');
      } else {
        p += Y.tree(80, 240, .9, 'gtree') + Y.tree(310, 236, .85, 'gtree');
        if (has('mp_sound1')) p += `<path d="M130 120 q20 -10 40 0 M140 138 q20 -10 40 0" stroke="#fff" stroke-width="3" fill="none"/><text x="120" y="106" class="kt sm">沙沙</text>`;
        if (has('mp_sound2')) p += `<g transform="translate(220 250)"><ellipse rx="8" ry="11" fill="#b9825a" ${OL}/></g><text x="236" y="236" class="kt sm">咚</text>`;
        if (has('mp_sound3')) p += [[300, 150], [330, 166]].map(([x, y]) => `<path d="M${x - 8} ${y} q4 -5 8 0 q4 -5 8 0" stroke="${LINE}" stroke-width="2.2" fill="none"/>`).join('') + `<text x="300" y="136" class="kt sm">叽叽</text>`;
      }
    }
    return p + `</svg>`;
  };

  let root, svg, tip, busy = false, pnl = null;
  let mdraft = {};   /* 做到一半关掉，下次接着做 */

  /* ───────── 修一张明信片 ───────── */
  const openCard = i => {
    if (pnl) return;
    const C = CARDS[i];
    const veil = Y.el('div', 'bkv'), bk = Y.el('div', 'bk open pcard');
    bk.innerHTML = `<div class="bk-l"><div class="pcw"><div class="pct"><small>标题框</small><span class="tt">？</span></div><div class="pcp"></div></div></div><div class="bk-r"><p class="qq">${Y.T(C.t)}</p><div class="pcs"></div><div class="bk-ask" hidden></div><div class="bk-nav"></div></div><i class="leaf"></i><button class="bk-x" aria-label="先放下">✕</button>`;
    root.append(veil, bk); pnl = bk;
    const pp = bk.querySelector('.pcp'), tt = bk.querySelector('.tt'), pcs = bk.querySelector('.pcs'), ask = bk.querySelector('.bk-ask'), nav = bk.querySelector('.bk-nav');
    const done = () => Y.has(C.id);
    const line = (k, n) => { const tx = Y.T(k); return n === C.j[0] ? tx.replace(C.j[2], `<span class="glow${Y.S.jar.includes(C.j[1]) ? ' got' : ''}" data-j="${C.j[1]}">${C.j[2]}</span>`) : tx; };
    const draw = (pick) => {
      pcs.innerHTML = C.s.map((k, n) => `<button class="pcl${pick === n ? ' sel' : ''}${done() && n === C.key ? ' key' : ''}" data-n="${n}">${line(k, n)}</button>`).join('') + `<button class="rp sm" aria-label="读一遍" data-v="read">${Y.SPK}</button>`;
      if (pick == null && !done()) { pp.innerHTML = cardPic(C, null); tt.textContent = '？'; }
    };
    const say = (msg, k) => { ask.hidden = false; ask.innerHTML = `<p class="say">${Y.T(msg)}</p>`; return Y.say(...(k ? [k] : []), msg); };
    const close = () => { Y.hush(); veil.remove(); bk.remove(); pnl = null; busy = false; drawLive(); };
    const nextBtn = () => { nav.innerHTML = CARDS.every(c => Y.has(c.id)) ? `<button class="pill" data-v="my">做一张小岛的明信片</button>` : `<button class="pill" data-v="nextc">下一张 ▶</button>`; };
    const print = async n => {
      busy = true; Y.hush(); Y.sfx('tap');
      draw(n); tt.textContent = Y.T(C.s[n]).replace(/[。！]$/, '');
      ask.hidden = true; nav.innerHTML = '';
      await Y.say(C.s[n]);
      if (pnl !== bk) return;
      Y.sfx('page'); pp.classList.remove('printing'); void pp.offsetWidth; pp.classList.add('printing');
      await new Promise(r => setTimeout(r, 700));
      if (n === C.key) {
        pp.innerHTML = cardPic(C, C.el.filter(Boolean));
        Y.sfx('win'); Y.set(C.id); draw(n); nextBtn(); busy = false;
        /* 别的几句一句一句亮起来，画上对应的东西也闪一下 */
        await say('po_key');
        for (let m = 0; m < C.s.length && pnl === bk; m++) {
          if (m === C.key) continue;
          const b = pcs.querySelector(`[data-n="${m}"]`), e = pp.querySelector(`[data-pe="${C.el[m]}"]`);
          b.classList.add('pclit'); if (e) { e.classList.remove('blink'); void e.getBoundingClientRect(); e.classList.add('blink'); }
          await Y.say(C.s[m]);
        }
        if (pnl !== bk) return;
        if (C.key === C.s.length - 1) await say('po_last');
        const all = CARDS.every(c => Y.has(c.id));
        if (all && !Y.has('po3')) { Y.set('po3'); say('po_three'); } else if (!all) say('po_next');
      } else {
        pp.innerHTML = cardPic(C, [C.el[n]]); Y.sfx('soft');
        await say('po_part');
      }
      busy = false;
    };
    bk.addEventListener('click', e => {
      e.stopPropagation();
      if (e.target.closest('.bk-x')) { Y.sfx('tap'); close(); return; }
      const gw = e.target.closest('.glow'); if (gw) { Y.story.jar(gw.dataset.j, gw); return; }
      const v = e.target.closest('[data-v]');
      if (v && v.dataset.v === 'read') { Y.hush(); Y.sayGap(200, ...C.s); return; }
      if (v && v.dataset.v === 'nextc') { Y.sfx('tap'); close(); openCard(CARDS.findIndex(c => !Y.has(c.id))); return; }
      if (v && v.dataset.v === 'my') { Y.sfx('tap'); close(); openMaker(); return; }
      const b = e.target.closest('[data-n]'); if (!b || busy) return;
      if (done()) { Y.hush(); Y.say(C.s[+b.dataset.n]); return; }
      print(+b.dataset.n);
    });
    draw(null);
    if (done()) { pp.innerHTML = cardPic(C, C.el.filter(Boolean)); tt.textContent = Y.T(C.s[C.key]).replace(/[。！]$/, ''); nav.innerHTML = CARDS.every(c => Y.has(c.id)) ? `<button class="pill" data-v="my">做一张小岛的明信片</button>` : `<button class="pill" data-v="nextc">下一张 ▶</button>`; }
    Y.sayGap(200, C.t, ...C.s).then(() => { if (pnl === bk && !done() && !busy) say('po_in'); });
  };

  /* ───────── 做一张小岛的明信片 ───────── */
  const openMaker = () => {
    if (pnl) return;
    const T = mdraft;
    const veil = Y.el('div', 'bkv'), bk = Y.el('div', 'bk open pmaker');
    bk.innerHTML = `<div class="bk-l"><div class="pcw"><div class="pcp"></div><div class="pcb"></div></div></div><div class="bk-r"><p class="qq"></p><div class="bk-ask"></div><div class="bk-nav"></div></div><i class="leaf"></i><button class="bk-x" aria-label="先不做了">✕</button>`;
    root.append(veil, bk); pnl = bk;
    const pp = bk.querySelector('.pcp'), pb = bk.querySelector('.pcb'), qq = bk.querySelector('.qq'), ask = bk.querySelector('.bk-ask'), nav = bk.querySelector('.bk-nav');
    let wait = false;
    const show = (speak = true) => {
      pp.innerHTML = T.p ? myPic(T.p, T.h || MY[T.p].heads[0], T.h ? (T.d || []) : null) : `<svg viewBox="0 0 400 300" class="bk-pic"><rect width="400" height="300" fill="#fffaf2"/><text x="200" y="160" text-anchor="middle" class="kt">一张空白的明信片</text></svg>`;
      pb.innerHTML = T.h ? `<p><b>${Y.T(HEAD[T.h])}</b>${(T.d || []).map(k => Y.T(k)).join('')}</p>` : '';
      if (!T.p) {
        qq.innerHTML = Y.T('po_my');
        ask.innerHTML = `<div class="gcards two">${Object.keys(MY).map(id => `<button class="gc" data-p="${id}">${myPic(id, MY[id].heads[0]).replace('class="bk-pic"', '')}<span>${Y.T(MY[id].nm)}</span></button>`).join('')}</div>`;
        nav.innerHTML = ''; if (speak) Y.say('po_my'); return;
      }
      if (!T.h) {
        qq.innerHTML = Y.T('po_head');
        ask.innerHTML = `<div class="hl">${MY[T.p].heads.map(h => `<button class="obs" data-h="${h}">${Y.T(HEAD[h])}</button>`).join('')}</div>`;
        nav.innerHTML = `<button class="pill sm alt" data-v="back">◀ 换个地方</button>`; if (speak) Y.say('po_head'); return;
      }
      const pool = MY[T.p].heads.flatMap(h => DET[h]);
      const order = [0, 3, 1, 4, 2, 5].map(i => pool[i]);
      qq.innerHTML = Y.T('po_detail');
      ask.innerHTML = `<div class="hl">${order.map(k => `<button class="obs${(T.d || []).includes(k) ? ' used' : ''}" data-d="${k}">${Y.T(k)}</button>`).join('')}</div>`;
      nav.innerHTML = `<button class="pill sm alt" data-v="head">◀ 换个开头</button>${(T.d || []).length ? '<button class="pill sm alt" data-v="undo">去掉最后一句</button>' : ''}${(T.d || []).length >= 2 ? '<button class="pill" data-v="send">寄出去 ✉</button>' : ''}`;
      if (speak) Y.say((T.d || []).length >= 2 ? 'po_ready' : 'po_detail');
    };
    const close = () => { Y.hush(); veil.remove(); bk.remove(); pnl = null; busy = false; drawLive(); };
    bk.addEventListener('click', async e => {
      e.stopPropagation();
      if (e.target.closest('.bk-x')) { Y.sfx('tap'); close(); return; }
      if (wait) return;
      const p = e.target.closest('[data-p]'); if (p) { Y.sfx('pop'); T.p = p.dataset.p; T.h = ''; T.d = []; Y.hush(); show(); return; }
      const h = e.target.closest('[data-h]'); if (h) { Y.sfx('pop'); T.h = h.dataset.h; T.d = []; Y.hush(); await Y.say(HEAD[T.h]); if (pnl === bk) show(); return; }
      const d = e.target.closest('[data-d]');
      if (d) {
        const k = d.dataset.d;
        if ((T.d || []).includes(k)) { Y.sfx('soft'); Y.hush(); Y.say('po_more'); return; }
        if (!DET[T.h].includes(k)) { Y.sfx('soft'); d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake'); Y.hush(); Y.say(k, MIS[T.h]); return; }
        if (T.d.length >= 3) { Y.sfx('soft'); Y.hush(); Y.say('po_full'); return; }
        wait = true; bk.classList.add('busy'); Y.sfx('pop'); T.d.push(k); Y.hush(); show(false); await Y.say(k); wait = false; bk.classList.remove('busy');
        if (pnl === bk && T.d.length >= 2) Y.say('po_ready');
        return;
      }
      const v = e.target.closest('[data-v]'); if (!v) return;
      Y.sfx('tap'); Y.hush();
      if (v.dataset.v === 'back') { T.p = ''; T.h = ''; T.d = []; show(); return; }
      if (v.dataset.v === 'head') { T.h = ''; T.d = []; show(); return; }
      if (v.dataset.v === 'undo') { T.d.pop(); show(false); return; }
      if (v.dataset.v === 'send') {
        wait = true;
        const card = { p: T.p, h: T.h, d: T.d.slice() };
        Y.S.pcs = (Y.S.pcs || []).concat([card]).slice(-3); Y.save(); mdraft = {};
        bk.querySelector('.pcw').classList.add('fly'); Y.sfx('whoosh');
        await new Promise(r => setTimeout(r, 900));
        qq.innerHTML = Y.T('po_sent'); ask.innerHTML = ''; nav.innerHTML = '';
        await Y.say('po_sent');
        close();
        if (!Y.has('u6')) {
          Y.set('u6'); Y.addTo('items', 'stamp');
          const r = await Y.reward({ icon: Y.itemIcon('stamp'), title: '蓝蓝送你一枚邮票胸针！', where: '明信片已经寄去春夏岛啦，墙上还贴着它的照片。邮票胸针放进了衣橱里。', next: Y.story.nextText(), go: '去衣橱戴上', ok: '回小岛', stay: '先留在邮局' });
          if (r === 'stay') { tip.set('po_back'); return; }
          Y.go(r === 'go' ? 'home' : 'map', 'from_post');
        } else { Y.toast('明信片寄出去啦，照片贴在墙上'); tip.set('po_back'); }
      }
    });
    show();
  };

  /* ───────── 邮局里面 ───────── */
  function room() {
    let m = `<rect x="-500" y="-300" width="2024" height="760" fill="url(#pwall)"/><rect x="-500" y="-300" width="2024" height="760" fill="url(#pstripe)"/>`;
    m += `<rect x="-500" y="14" width="2024" height="14" fill="url(#gwood)" stroke="${LINE}" stroke-width="1.6"/>`;
    /* 窗外的大海 */
    m += `<g transform="translate(512 150)"><rect x="-150" y="-96" width="300" height="190" rx="96" fill="url(#psea)" stroke="${LINE}" stroke-width="5"/><path d="M-150 0 H150 M0 -96 V94" stroke="#fff" stroke-width="8"/><path d="M-150 0 H150 M0 -96 V94" stroke="${LINE}" stroke-width="1.6" opacity=".3"/><path d="M-120 30 q20 -8 40 0 M40 50 q20 -8 40 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/><g transform="translate(70 -40) scale(.3)">${Y.boatArt('A', 'fish')}</g><rect x="-166" y="88" width="332" height="16" rx="6" fill="#fff" ${OL}/><g transform="translate(-120 86)">${Y.fbox ? Y.fbox(0, 0, 60, ['#ff9fb8', '#ffd166', '#ff9fb8']) : ''}</g></g>`;
    /* 左边：一格一格的信箱架 */
    m += `<g transform="translate(150 70)"><rect x="-110" y="0" width="220" height="200" rx="12" fill="url(#gwood)" ${OL}/>`;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const x = -96 + c * 50, y = 12 + r * 46; m += `<rect x="${x}" y="${y}" width="42" height="38" rx="5" fill="#fff4ea" stroke="${LINE}" stroke-width="1.4"/>`; if ((r * 4 + c) % 3 !== 1) m += `<rect x="${x + 6}" y="${y + 12}" width="30" height="20" rx="2" fill="${['#fff', '#d6ecff', '#ffe3ee', '#fff6c4'][(r + c) % 4]}" stroke="${LINE}" stroke-width="1"/><path d="M${x + 6} ${y + 12} l15 10 l15 -10" stroke="${LINE}" stroke-width="1" fill="none"/>`; }
    m += `</g>`;
    /* 下半截墙板和地砖 */
    m += `<rect x="-500" y="300" width="2024" height="140" fill="url(#ppanel)" stroke="${LINE}" stroke-width="2"/><rect x="-500" y="294" width="2024" height="12" rx="4" fill="#fff" stroke="${LINE}" stroke-width="1.6"/>`;
    for (let i = -6; i < 22; i++) m += `<rect x="${i * 76 + 10}" y="322" width="58" height="96" rx="10" fill="none" stroke="#fff" stroke-width="2.4" opacity=".65"/>`;
    m += `<path d="M-500 430 H1524 V900 H-500z" fill="url(#ptile)"/><path d="M-500 430 H1524" stroke="${LINE}" stroke-width="2"/><rect x="-500" y="428" width="2024" height="8" fill="#e8a3b6" opacity=".5"/>`;
    /* 大邮筒 */
    m += `<g transform="translate(70 540)"><ellipse cy="8" rx="50" ry="10" fill="url(#gsh)"/><rect x="-36" y="-120" width="72" height="126" rx="14" fill="#ff7a8a" ${OL}/><path d="M-36 -84 Q0 -150 36 -84" fill="#ff9aa8" ${OL}/><rect x="-22" y="-72" width="44" height="8" rx="4" fill="${LINE}"/><rect x="-18" y="-40" width="36" height="22" rx="4" fill="#fff" ${OL}/><text y="-24" text-anchor="middle" class="kt sm" style="font-size:15px">邮</text></g>`;
    /* 绿植 */
    m += `<g transform="translate(948 528)"><path d="M-26 0 L-20 34 H20 L26 0z" fill="#ffb3c9" ${OL}/>${Y.bush(0, 2, 1.3, 'gtree', '#ff9fb8')}</g>`;
    /* 墙板上的邮票画、挂钟 */
    [[-60, '#ffd166'], [140, '#8fe0c8'], [690, '#c9a8ff'], [1080, '#ff9fb8']].forEach(([x, c]) => { m += `<g transform="translate(${x} 344)"><rect x="-26" y="-20" width="52" height="62" rx="3" fill="#fff" ${OL} stroke-dasharray="3 3"/><rect x="-18" y="-12" width="36" height="40" fill="${c}"/>${Y.heartP(0, 8, 2.2, '#fff')}</g>`; });
    m += `<g transform="translate(340 70)"><circle r="34" fill="#fff" stroke="#ff9fb8" stroke-width="8"/><circle r="34" fill="none" stroke="${LINE}" stroke-width="1.6"/>${[0, 90, 180, 270].map(a => `<circle cx="${(24 * Math.sin(a * Math.PI / 180)).toFixed(1)}" cy="${(-24 * Math.cos(a * Math.PI / 180)).toFixed(1)}" r="3" fill="${LINE}"/>`).join('')}<path d="M0 0 V-18 M0 0 L12 6" stroke="${LINE}" stroke-width="3.4" stroke-linecap="round"/><circle r="3" fill="#ff7fa3"/></g>`;
    /* 窗台上的花盆 */
    m += [[400, '#ff9fb8'], [624, '#ffd166']].map(([x, c]) => `<g transform="translate(${x} 236)"><path d="M-16 0 L-12 -24 H12 L16 0z" fill="#fff" ${OL}/>${Y.union([[-10, -34, 10], [8, -36, 11], [0, -46, 10]], c, 2)}<circle cx="0" cy="-38" r="4" fill="#fff"/></g>`).join('');
    return m;
  }
  /* 柜台、印刷机、明信片盘子、墙上的照片：会变的 */
  const counter = () => `<g transform="translate(512 520)"><ellipse cy="40" rx="300" ry="26" fill="url(#gsh)"/><rect x="-260" y="-80" width="520" height="120" rx="16" fill="url(#pcount)" ${OL}/><rect x="-276" y="-96" width="552" height="22" rx="10" fill="url(#gwood)" ${OL}/>${[-180, -60, 60, 180].map(x => `<rect x="${x - 50}" y="-60" width="100" height="84" rx="10" fill="none" stroke="#9fc8f2" stroke-width="3"/>`).join('')}<g transform="translate(-232 -100)"><rect x="-30" y="-10" width="60" height="14" rx="4" fill="#ff9fb8" ${OL}/><rect x="-6" y="-26" width="12" height="18" fill="#ffe3ee" ${OL}/><rect x="-26" y="-34" width="52" height="10" rx="4" fill="#fff" ${OL}/><rect x="-14" y="-50" width="28" height="18" rx="2" fill="#fff6c4" ${OL}/></g><g transform="translate(-176 -100)"><rect x="-18" y="-6" width="36" height="10" rx="3" fill="#8fc8f2" ${OL}/><rect x="-6" y="-30" width="12" height="24" rx="4" fill="url(#gwood)" ${OL}/><circle cy="-34" r="8" fill="#ff7a8a" ${OL}/></g><g transform="translate(0 -18)"><circle r="22" fill="#fff" ${OL}/><path d="M-12 -6 h24 v14 h-24z M-12 -6 l12 9 l12 -9" fill="#ffe3ee" stroke="${LINE}" stroke-width="1.6"/></g></g>`;
  const machine = () => `<g transform="translate(860 420)"><ellipse cy="96" rx="90" ry="14" fill="url(#gsh)"/><rect x="-72" y="-80" width="144" height="176" rx="22" fill="url(#pmach)" ${OL}/><rect x="-52" y="-60" width="104" height="58" rx="10" fill="#fff" ${OL}/><rect x="-42" y="-50" width="84" height="38" rx="5" fill="#e7f6ff"/><path d="M-30 -22 l14 -14 l10 10 l10 -8 l14 12z" fill="#8fd07e"/><circle cx="22" cy="-40" r="6" fill="#ffd166"/>${[-36, -12, 12, 36].map((x, i) => `<circle cx="${x}" cy="22" r="9" fill="${['#ff9fb8', '#ffd166', '#8fe0c8', '#c9a8ff'][i]}" ${OL}/>`).join('')}<rect x="-56" y="52" width="112" height="14" rx="6" fill="${LINE}"/><rect x="-46" y="40" width="92" height="20" rx="3" fill="#fff" stroke="${LINE}" stroke-width="1.4"/><text y="-92" text-anchor="middle" class="kt" style="font-size:26px">印刷机</text></g>`;

  const drawLive = () => {
    const tray = svg.querySelector('.tray');
    tray.innerHTML = CARDS.map((C, i) => {
      const x = 572 + i * 76, y = 418, dn = Y.has(C.id);
      return `<g data-c="${i}" style="cursor:pointer" transform="translate(${x} ${y}) rotate(${(i - 1) * 7})"><circle r="40" fill="url(#pglow)" class="cg${dn ? '' : ' want'}"/><rect x="-36" y="-34" width="72" height="62" fill="#fff" opacity=".001"/><rect x="-28" y="-20" width="56" height="40" rx="4" fill="#fff" ${OL}/><rect x="-22" y="-14" width="26" height="28" rx="2" fill="${dn ? ['#8fdcf0', '#ffd6c8', '#c6eba6'][i] : '#e6e2ea'}"/>${dn ? '' : `<path d="M-20 -10 l-4 8 M-12 -12 l-4 8 M-4 -8 l-4 8" stroke="#9fc8f2" stroke-width="2"/>`}<path d="M8 -8 h14 M8 -2 h14 M8 4 h10" stroke="#d9c6cf" stroke-width="2"/><rect x="12" y="-18" width="10" height="10" rx="1" fill="#ffd166" stroke="${LINE}" stroke-width="1"/>${dn ? `<path d="M10 12 l4 4 l8 -9" stroke="#5fae55" stroke-width="3" fill="none" stroke-linecap="round"/>` : ''}</g>`;
    }).join('');
    /* 墙上的照片：寄出去的明信片 */
    const pcs = Y.S.pcs || [];
    svg.querySelector('.wall').innerHTML = `<g transform="translate(780 70)"><rect x="-6" y="-6" width="232" height="150" rx="10" fill="#c98d5e" ${OL}/><rect x="0" y="0" width="220" height="138" rx="6" fill="#f6e3cc"/>${pcs.length ? pcs.map((c, i) => `<g data-pc="${i}" style="cursor:pointer" transform="translate(${14 + i * 70} ${22 + (i % 2) * 10}) rotate(${(i - 1) * 5})"><rect width="62" height="46" fill="#fff" ${OL}/><g transform="translate(4 4) scale(.135)">${myPic(c.p, c.h, c.d).replace(/<svg[^>]*>/, '').replace('</svg>', '').replace(/<defs>[\s\S]*?<\/defs>/, '')}</g><circle cx="31" cy="-3" r="4" fill="#ff7fa3" ${OL}/></g>`).join('') : `<g transform="translate(30 18) rotate(-6)"><rect width="54" height="40" fill="#fff" ${OL}/><path d="M8 12 h30 M8 20 h36 M8 28 h22" stroke="#e6d6de" stroke-width="3"/><circle cx="27" cy="-2" r="4" fill="#8fc8f2" ${OL}/></g><g transform="translate(140 14) rotate(5)"><rect width="50" height="40" fill="#fff6c4" ${OL}/>${Y.heartP(25, 22, 2, '#ff9fb8')}<circle cx="25" cy="-2" r="4" fill="#ff7fa3" ${OL}/></g><text x="110" y="110" text-anchor="middle" class="kt" style="font-size:24px">寄出去的明信片</text>`}</g>`;
    svg.querySelector('.mtip').style.display = CARDS.every(c => Y.has(c.id)) ? '' : 'none';
    /* 还有没修好的明信片：托盘外面一圈虚线框和箭头，告诉孩子点哪里 */
    const th = svg.querySelector('.trayhint'), left = !CARDS.every(c => Y.has(c.id));
    th.innerHTML = left ? `<rect x="518" y="366" width="262" height="100" rx="20" fill="#fff" fill-opacity=".18" stroke="#ff7fa3" stroke-width="5" stroke-dasharray="14 10"/><g transform="translate(649 326)"><g class="tharr"><rect x="-66" y="-24" width="132" height="40" rx="20" fill="#ff7fa3" stroke="#fff" stroke-width="4"/><text y="6" text-anchor="middle" fill="#fff" style="font:700 22px var(--body)">点明信片</text><path d="M-10 18 L0 32 L10 18z" fill="#ff7fa3"/></g></g>` : '';
  };

  /* 日报还没改完时，蓝蓝头上一直有个“改稿子”的小气泡；关掉日报后孩子知道再点蓝蓝 */
  const lanMark = () => { const m = svg && svg.querySelector('.lwant'); if (m) m.style.display = Y.paper.want() ? '' : 'none'; };
  const openPaper = () => { Y.paper.open(); Y.onSheetClose = lanMark; };

  Y.scenes.post = {
    mood: 'home',
    async build(r) {
      root = r;
      svg = Y.newSvg(r, '海边邮局里面：信箱架、柜台、印刷机，柜台上放着淋花了的明信片');
      const bg = Y.bake(room(), -500, -300, 2024, 1200, PDEFS);
      svg.innerHTML = `<defs>${PDEFS}</defs>${bg.tag}<g class="wall"></g><g class="lang" style="cursor:pointer"></g>${counter()}<g class="trayhint" pointer-events="none"></g><g class="tray"></g><g class="mach" style="cursor:pointer">${machine()}<g class="mtip"><circle cx="932" cy="330" r="18" fill="#ff7fa3" stroke="#fff" stroke-width="4"/><text x="932" y="337" text-anchor="middle" fill="#fff" style="font:700 20px var(--body)">✉</text></g></g><g class="meg"></g>`;
      tip = Y.yeyeTip(r, 'post', null, { fold: true });
      Y.backBtn(r);
      svg.addEventListener('click', e => {
        if (busy || pnl) return;
        if (e.target.closest('.lang') && Y.paper.want()) { Y.sfx('tap'); openPaper(); return; }
        const c = e.target.closest('[data-c]'); if (c) { Y.sfx('page'); openCard(+c.dataset.c); return; }
        const w = e.target.closest('[data-pc]'); if (w) { const pc = (Y.S.pcs || [])[+w.dataset.pc]; if (pc) { Y.sfx('page'); Y.hush(); Y.toast(`${Y.T(HEAD[pc.h])}${pc.d.map(k => Y.T(k)).join('')}`, 5200); Y.sayGap(200, HEAD[pc.h], ...pc.d); } return; }
        if (e.target.closest('.mach')) { if (CARDS.every(c => Y.has(c.id))) { Y.sfx('page'); openMaker(); } else { Y.sfx('soft'); tip.set('po_in'); } return; }
        if (e.target.closest('.lang')) { Y.sfx('tap'); const a = svg.querySelector('.lang .la'); a.classList.remove('hop'); void a.getBoundingClientRect(); a.classList.add('hop'); Y.say(Y.has('u6') ? 'f_lan3' : CARDS.every(c => Y.has(c.id)) ? 'po_three' : 'po_in'); return; }
      });
      await bg.ready;
    },
    async enter() {
      busy = false;
      const lw = 92, lH = Y.CH_H(lw);
      svg.querySelector('.lang').innerHTML = `<g transform="translate(${400 - lw / 2} ${430 - lH})"><g class="la">${Y.chara('lan', lw, { wear: Y.map.FOLK.lan.wear })}</g></g><g class="lwant" transform="translate(${400 + lw * .42} ${430 - lH + 4})"><g class="lwb"><path d="M-30 -22 H30 Q38 -22 38 -14 V8 Q38 16 30 16 H6 L-2 26 L-4 16 H-30 Q-38 16 -38 8 V-14 Q-38 -22 -30 -22z" fill="#fff" stroke="${LINE}" stroke-width="2.4"/><text y="3" text-anchor="middle" font-size="17" fill="#c44a72" font-family="var(--fun)">改稿子</text></g></g>`;
      lanMark();
      const w = 84, H = Y.CH_H(w);
      svg.querySelector('.meg').innerHTML = `<g transform="translate(${640 - w / 2} ${636 - H})">${Y.me(w)}</g>`;
      drawLive();
      if (Y.paper.want()) { tip.set('np_hi'); Y.after(1200, () => { if (Y.cur === 'post' && Y.paper.want()) openPaper(); }); return; }
      if (Y.has('u6')) { tip.set('po_back'); return; }
      if (CARDS.every(c => Y.has(c.id))) { tip.set('po_three'); return; }
      tip.set('po_in');
    },
    leave() { Y.hush(); if (pnl) { root.querySelectorAll('.bkv').forEach(e => e.remove()); pnl.remove(); pnl = null; } }
  };
}
