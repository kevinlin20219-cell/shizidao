'use strict';
/* 拾字岛 · 第一单元 大树学堂：猜猜他是谁（读描述找同学）→ 习作“猜猜我是谁”（拼出介绍自己的话） */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL;
  const SDEFS = `<linearGradient id="swall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6c2"/><stop offset="1" stop-color="#f5c993"/></linearGradient>
<linearGradient id="sbark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9824f"/><stop offset=".5" stop-color="#d49c64"/><stop offset="1" stop-color="#a8703f"/></linearGradient>
<linearGradient id="sfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eab983"/><stop offset="1" stop-color="#d99d66"/></linearGradient>
<linearGradient id="sboard" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6aa892"/><stop offset="1" stop-color="#3f7a66"/></linearGradient>
<linearGradient id="srug" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8f2c4"/><stop offset="1" stop-color="#a9d98e"/></linearGradient>
<linearGradient id="sksky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a6e0f6"/><stop offset="1" stop-color="#fff0d2"/></linearGradient>
<radialGradient id="slan" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="#fff7d6"/><stop offset=".7" stop-color="#ffd9a0"/><stop offset="1" stop-color="#ffb877"/></radialGradient>
<linearGradient id="sshelf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9b47c"/><stop offset=".6" stop-color="#d39860"/><stop offset="1" stop-color="#b97d48"/></linearGradient>`;

  /* ───────── 树洞教室 ───────── */
  function room() {
    let m = `<rect x="-500" y="-300" width="2024" height="700" fill="url(#swall)"/>`;
    /* 木纹 */
    for (let i = 0; i < 26; i++) { const x = -260 + i * 62; m += `<path d="M${x} -300 Q${x + 18} 0 ${x - 6} 200 Q${x - 18} 300 ${x + 4} 400" stroke="#e7b47c" stroke-width="${i % 3 ? 2 : 3.5}" fill="none" opacity=".55"/>`; }
    [[220, 300, 30, 12], [820, 290, 26, 10], [470, 330, 20, 8]].forEach(([x, y, rx, ry]) => m += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="#dca46c" stroke-width="2.5"/><ellipse cx="${x}" cy="${y}" rx="${rx * .5}" ry="${ry * .5}" fill="#e7b47c" opacity=".6"/>`);
    /* 地板 */
    m += `<rect x="-500" y="380" width="2024" height="520" fill="url(#sfloor)"/>`;
    for (let i = 0; i < 9; i++) { const y = 380 + i * i * 6 + i * 18; m += `<path d="M-500 ${y} H1524" stroke="#c98a52" stroke-width="2" opacity=".6"/>`; for (let j = -12; j < 26; j++) { const x = j * 90 + (i % 2) * 45; m += `<path d="M${512 + (x - 512) * (1 + i * .12)} ${y} v${(i + 1) * 12 + 6}" stroke="#c98a52" stroke-width="1.6" opacity=".45"/>`; } }
    m += `<path d="M-500 380 H1524" stroke="${LINE}" stroke-width="2"/><rect x="-500" y="368" width="2024" height="14" fill="#c98a52" stroke="${LINE}" stroke-width="1.6"/>`;
    /* 地毯 */
    m += `<g transform="translate(560 548)"><ellipse cy="6" rx="330" ry="66" fill="#7a3c26" opacity=".12"/><ellipse rx="320" ry="60" fill="url(#srug)" ${OL}/><ellipse rx="296" ry="50" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/>${[-200, -100, 0, 100, 200].map((x, i) => `<g transform="translate(${x} ${i % 2 ? 14 : -10}) scale(.5 .22)">${Y.LEAF(40)}</g>`).join('')}</g>`;
    /* 两扇圆窗 */
    [[150, 200], [874, 200]].forEach(([x, y], i) => {
      m += `<g transform="translate(${x} ${y})"><circle r="70" fill="url(#sbark)" ${OL}/><circle r="56" fill="url(#sksky)" stroke="${LINE}" stroke-width="2"/>
<clipPath id="swc${i}"><circle r="56"/></clipPath><g clip-path="url(#swc${i})"><circle cx="${i ? -30 : 30}" cy="-30" r="26" fill="url(#hsun)"/>${Y.union([[-40, 40, 26], [-10, 50, 24], [24, 44, 26], [50, 52, 20]], i ? 'url(#gmaple)' : 'url(#gyel)', 1.6)}<path d="M-56 42 Q0 30 56 46 V60 H-56z" fill="#b9e08c"/></g>
<path d="M0 -56 V56 M-56 0 H56" stroke="#fff" stroke-width="6"/><path d="M-40 -30 Q-30 -46 -12 -50" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
<path d="M-74 62 H74 V72 H-74z" fill="url(#gwood)" ${OL}/>${Y.tulip(-50, 60, '#ff8fab')}${Y.tulip(-40, 60, '#ffd166')}${Y.tulip(42, 60, '#c9a8ff')}${Y.tulip(52, 60, '#ff8fab')}</g>`;
    });
    /* 黑板 */
    m += `<g transform="translate(512 166)"><rect x="-226" y="-108" width="452" height="212" rx="14" fill="url(#gwood)" ${OL}/><rect x="-212" y="-94" width="424" height="184" rx="8" fill="url(#sboard)" stroke="${LINE}" stroke-width="1.6"/>
<path d="M-200 -80 Q-120 -88 -40 -82" stroke="#fff" stroke-width="10" opacity=".08" stroke-linecap="round"/><path d="M80 60 Q140 52 196 60" stroke="#fff" stroke-width="14" opacity=".06" stroke-linecap="round"/>
<path d="M-120 4 Q0 14 120 4" stroke="#fffbe6" stroke-width="2.4" fill="none" stroke-dasharray="6 5" opacity=".7"/>
<g opacity=".8" fill="none" stroke="#fffbe6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M-180 50 l6 -14 6 14 -14 -9 h16z"/><path d="M168 -60 c-6 -8 -16 -2 -10 6 l10 10 10 -10 c6 -8 -4 -14 -10 -6z"/><path d="M-60 54 q10 -12 20 0 t20 0"/></g>

<rect x="-180" y="94" width="360" height="12" rx="4" fill="url(#gwood)" ${OL}/><rect x="-140" y="86" width="24" height="9" rx="4" fill="#fff"/><rect x="-108" y="87" width="20" height="8" rx="4" fill="#ffc6d6"/><rect x="110" y="84" width="34" height="12" rx="3" fill="#8fd0f7" ${OL}/><rect x="110" y="84" width="34" height="5" rx="2" fill="#c48e60"/></g>`;
    /* 挂着的纸叶子 */
    m += `<path d="M60 40 Q290 96 512 50 Q734 96 964 40" stroke="#a8744c" stroke-width="2" fill="none"/>`;
    for (let i = 0; i <= 16; i++) { const t = i / 16, side = t < .5, s2 = side ? t * 2 : (t - .5) * 2, x0 = side ? 60 : 512, x1 = side ? 512 : 964, cx = side ? 290 : 734, y0 = side ? 40 : 50, y1 = side ? 50 : 40; const x = (1 - s2) ** 2 * x0 + 2 * s2 * (1 - s2) * cx + s2 * s2 * x1, y = (1 - s2) ** 2 * y0 + 2 * s2 * (1 - s2) * 96 + s2 * s2 * y1; m += `<g transform="translate(${x.toFixed(1)} ${(y + 14).toFixed(1)}) scale(.5)"><path d="M0 -26 V-14" stroke="#a8744c" stroke-width="2"/><path d="M0 -14 L${['', '', ''][0]}5 -3 L14 -7 L11 3 L20 6 L10 11 L13 19 L3 15 L0 26 L-3 15 L-13 19 L-10 11 L-20 6 L-11 3 L-14 -7 L-5 -3Z" fill="${['#ff8a5c', '#ffd166', '#ff6f61', '#b9e08c'][i % 4]}" stroke="${LINE}" stroke-width="2"/></g>`; }
    /* 灯笼 */
    [[300, 0], [724, 0]].forEach(([x]) => m += `<g transform="translate(${x} 0)"><path d="M0 -40 V26" stroke="#a8744c" stroke-width="2"/><circle cy="60" r="60" fill="url(#gwarm)"/><ellipse cy="56" rx="28" ry="32" fill="url(#slan)" ${OL}/><path d="M-14 28 Q-22 56 -14 84 M14 28 Q22 56 14 84 M0 24 V88" stroke="#f0b070" stroke-width="1.6" fill="none"/><rect x="-12" y="20" width="24" height="8" rx="3" fill="#d9534f" ${OL}/><rect x="-12" y="84" width="24" height="8" rx="3" fill="#d9534f" ${OL}/><path d="M0 92 V108" stroke="#ff8fab" stroke-width="3"/></g>`);
    /* 树洞的边：两边是深色树皮 */
    m += `<path d="M-500 -300 H1524 V900 H1000 V200 Q1000 -40 512 -46 Q24 -40 24 200 V900 H-500z" fill="url(#sbark)" ${OL}/>`;
    for (let i = 0; i < 12; i++) { const a = -40 + i * 7; m += `<path d="M${a} -300 Q${a + 10} 200 ${a - 4} 900" stroke="#9a6638" stroke-width="2.4" fill="none" opacity=".6"/><path d="M${1064 - a} -300 Q${1054 - a} 200 ${1068 - a} 900" stroke="#9a6638" stroke-width="2.4" fill="none" opacity=".6"/>`; }
    m += `<path d="M24 900 V200 Q24 -40 512 -46 Q1000 -40 1000 200 V900" fill="none" stroke="#f0c48c" stroke-width="5" opacity=".7"/>`;
    /* 小凳子 */
    [250, 380, 510, 640, 770].forEach((x, i) => m += `<g transform="translate(${x} 418)"><ellipse cy="4" rx="34" ry="8" fill="url(#gsh)"/><path d="M-24 0 V-22 M24 0 V-22" stroke="${LINE}" stroke-width="6" stroke-linecap="round"/><path d="M-24 0 V-22 M24 0 V-22" stroke="#f3c48e" stroke-width="2.6" stroke-linecap="round"/><ellipse cy="-26" rx="30" ry="10" fill="${['#ffb3c9', '#9fd0f7', '#ffd166', '#b8f0dc', '#d9c8ff'][i]}" ${OL}/><ellipse cx="-8" cy="-29" rx="9" ry="3" fill="#fff" opacity=".7"/></g>`);
    m += `<rect x="-500" y="-300" width="2024" height="1200" fill="url(#mvg)"/>`;
    return m;
  }
  /* 书架（挡在棉棉前面）和讲台（挡在老师前面）单独烘，放在角色上面 */
  const shelf = () => `<g transform="translate(118 474)"><ellipse cy="4" rx="90" ry="14" fill="url(#gsh)"/><rect x="-80" y="-264" width="160" height="264" rx="10" fill="url(#sshelf)" ${OL}/><rect x="-68" y="-250" width="136" height="238" rx="6" fill="#a8703f"/>
${[0, 1, 2, 3].map(r => { const y = -194 + r * 60; let b = `<rect x="-72" y="${y}" width="144" height="10" rx="3" fill="url(#gwood)" stroke="${LINE}" stroke-width="1.4"/>`; let x = -64; Y.reseed(70 + r); while (x < 56) { const w = 12 + Math.round(Y.rnd() * 8), h = 34 + Math.round(Y.rnd() * 14), c = ['#ff9fb8', '#9fd0f7', '#ffd166', '#b8f0dc', '#d9c8ff', '#ffb36b'][Math.floor(Y.rnd() * 6)]; if (x + w > 64) break; b += `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="2.5" fill="${c}" stroke="${LINE}" stroke-width="1.3"/><path d="M${x + 2} ${y - h + 7} H${x + w - 2}" stroke="#fff" stroke-width="1.5" opacity=".8"/>`; x += w + 1; } return b; }).join('')}
<path d="M-76 -258 Q-78 -130 -74 -16" stroke="#fff" stroke-width="4" fill="none" opacity=".45" stroke-linecap="round"/>
<g transform="translate(-30 -266)"><path d="M-14 0 L-11 -18 H11 L14 0z" fill="#ff9fb8" ${OL}/>${Y.union([[-6, -28, 10], [8, -30, 11], [0, -42, 9]], 'url(#gtree)', 1.6)}</g><g transform="translate(36 -266)"><circle cy="-18" r="16" fill="#9fd0f7" ${OL}/><path d="M-12 -24 Q0 -14 12 -26 M-8 -6 Q0 -16 10 -8" stroke="#b9e08c" stroke-width="4" fill="none"/><path d="M0 -2 V4 M-10 4 H10" stroke="${LINE}" stroke-width="2.4"/></g></g>`;
  const lectern = () => `<g transform="translate(790 430)"><ellipse cy="4" rx="64" ry="11" fill="url(#gsh)"/><path d="M-46 0 L-38 -84 H38 L46 0z" fill="url(#gwood)" ${OL}/><path d="M-30 -70 H30 M-34 -40 H34" stroke="#c48e60" stroke-width="2"/>${Y.heartP(0, -54, 2.2, '#ff9fb8')}<path d="M-50 -84 H50 L44 -98 H-44z" fill="#e7b47c" ${OL}/><g transform="translate(-30 -99) rotate(-4)"><rect x="-16" y="-10" width="32" height="10" rx="2" fill="#9fd0f7" stroke="${LINE}" stroke-width="1.3"/><rect x="-13" y="-18" width="28" height="8" rx="2" fill="#ffb3c9" stroke="${LINE}" stroke-width="1.3"/></g><g transform="translate(36 -98)"><circle r="8" fill="#ff6f61" ${OL}/><path d="M0 -9 q2 -6 6 -6" stroke="#6fb35e" stroke-width="2.4" fill="none"/><ellipse cx="-3" cy="-3" rx="2.4" ry="1.4" fill="#fff" opacity=".7"/></g></g>`;

  /* ───────── 同学 ───────── */
  const KIDS = {
    mianmian: { at: [226, 474], w: 92, wear: { neck: 'scarf' }, face: 1 },
    doudou: { at: [300, 552], w: 96, wear: { head: 'cap', hand: 'ball' }, face: 1 },
    tangdou: { at: [432, 526], w: 96, wear: { head: 'cap', hand: 'brush' }, face: 1 },
    yunduo: { at: [562, 556], w: 96, wear: { head: 'redbow' }, face: -1 },
    lizi: { at: [688, 528], w: 92, wear: { face: 'glasses' }, face: -1 },
    mili: { at: [836, 556], w: 96, wear: { face: 'glasses' }, face: -1 },
    owl: { at: [790, 364], w: 100, wear: { face: 'glasses', hand: 'book' }, face: -1 }
  };
  /* 三张卡片：读懂描述，把卡片送给对的同学 */
  const CARDS = [
    { who: 'doudou', k: 'k1', bad: { tangdou: ['x1_tang', 'b'], _: ['x1_no', 'ab'] }, ok: 'o1' },
    { who: 'mianmian', k: 'k2', bad: { yunduo: ['x2_yun', 'ab'], _: ['x2_no', 'abc'] }, ok: 'o2' },
    { who: 'mili', k: 'k3', bad: { lizi: ['x3_li', 'b'], doudou: ['x3_dou', 'a'], owl: ['x3_owl', 'b'], _: ['x3_no', 'ab'] }, ok: 'o3' }
  ];
  /* 习作：每种小动物，哪几句说的是自己 */
  const LOOK = {
    bun: { yes: ['A1', 'A2', 'A3'], no: ['B1', 'C2', 'D2'] },
    sheep: { yes: ['B1', 'B2', 'B3'], no: ['A1', 'C1', 'D2'] },
    cat: { yes: ['C1', 'C2', 'C3'], no: ['A2', 'B2', 'D1'] },
    dog: { yes: ['D1', 'D2', 'D3'], no: ['A3', 'B1', 'C2'] }
  };
  const LIKE = ['L1', 'L2', 'L3', 'L4'], ME = ['M1', 'M2', 'M3'];

  let root, svg, kidsG, box, card, cmp, tip, phase = 'idle', ci = 0, busy = false;
  const kidEl = {};
  const drawKid = (id, o) => {
    const K = KIDS[id], g = kidEl[id] || (kidEl[id] = document.createElementNS(Y.NS, 'g'));
    g.dataset.kid = id; g.style.cursor = 'pointer';
    const Hh = Y.CH_H(K.w);
    g.setAttribute('transform', `translate(${K.at[0] - K.w / 2} ${(K.at[1] - Hh).toFixed(1)})`);
    g.innerHTML = `<g${K.face < 0 ? ` transform="translate(${K.w} 0) scale(-1 1)"` : ''}>${Y.chara(id, K.w, Object.assign({ wear: K.wear, dl: (-Object.keys(KIDS).indexOf(id) * .4) + 's' }, o || {}))}</g><rect x="-4" y="0" width="${K.w + 8}" height="${Hh + 6}" fill="transparent"/>`;
    return g;
  };
  const meW = 92, meAt = [944, 608];
  const drawMe = () => { const g = svg.querySelector('.sme'); const Hh = Y.CH_H(meW); g.setAttribute('transform', `translate(${meAt[0] - meW / 2} ${(meAt[1] - Hh).toFixed(1)})`); g.innerHTML = `<g transform="translate(${meW} 0) scale(-1 1)">${Y.me(meW)}</g>`; };
  /* 同学头上的气泡 */
  const kidBub = (id, k, cls) => {
    root.querySelectorAll('.kbub').forEach(b => b.remove());
    const K = id === 'me' ? { at: meAt, w: meW } : KIDS[id];
    const b = Y.el('div', 'bub mbub kbub ' + (cls || ''), Y.T(k));
    const [sx, sy] = Y.toScreen(K.at[0], K.at[1] - Y.CH_H(K.w) - 2); b.style.left = sx + 'px'; b.style.top = sy + 'px';
    root.appendChild(b); Y.clampBub(b); return Y.say(k).then(() => new Promise(r => setTimeout(r, 300)));
  };
  const shake = g => { g.classList.remove('shake'); void g.getBoundingClientRect(); g.classList.add('shake'); setTimeout(() => g.classList.remove('shake'), 600); };
  const hop = id => { const g = (id === 'me' ? svg.querySelector('.sme') : kidEl[id]).querySelector('.bj'); if (!g) return; g.classList.remove('hop'); void g.getBoundingClientRect(); g.classList.add('hop'); setTimeout(() => g.classList.remove('hop'), 850); };
  const heartsAt = id => { const K = KIDS[id]; const [sx, sy] = Y.toScreen(K.at[0], K.at[1] - Y.CH_H(K.w)); Y.hearts(root, sx, sy, 7); };

  /* ───────── 卡片 ───────── */
  const showCard = i => {
    ci = i; phase = 'card';
    const c = CARDS[i];
    root.querySelectorAll('.kbub').forEach(b => b.remove());
    card.hidden = false;
    const firstGlow = !Y.S.jar.length && !Y.has('glow_tip');
    card.innerHTML = `<div class="ct"><b>卡片 ${i + 1}/3</b><button class="rp" aria-label="再读一遍">${Y.SPK}</button></div><p class="cx">${Y.T(c.k)}</p><p class="ch2">${Y.T('s_hint')}</p><p class="ch2 gl">✦ ${Y.T('s_glow')}</p>`;
    card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop');
    if (firstGlow) { Y.set('glow_tip'); Y.say(c.k, 's_glow'); } else Y.say(c.k);
  };
  const flyCard = id => new Promise(res => {
    const K = KIDS[id], [sx, sy] = Y.toScreen(K.at[0], K.at[1] - Y.CH_H(K.w) * .5);
    const r = card.getBoundingClientRect(), g = root.getBoundingClientRect();
    const f = Y.el('div', 'flyc2'); f.style.left = (r.left - g.left + r.width / 2) + 'px'; f.style.top = (r.top - g.top + r.height / 2) + 'px';
    root.appendChild(f);
    requestAnimationFrame(() => { f.style.transform = `translate(${sx - (r.left - g.left + r.width / 2)}px,${sy - (r.top - g.top + r.height / 2)}px) scale(.4) rotate(16deg)`; f.style.opacity = '.2'; });
    setTimeout(() => { f.remove(); res(); }, 620);
  });
  const pickKid = async id => {
    if (busy) return;
    const c = CARDS[ci];
    busy = true; Y.sfx('page');
    await flyCard(id);
    if (id === c.who) {
      Y.sfx('win'); hop(id); heartsAt(id);
      await new Promise(res => {
        let done = false; const go = () => { if (done) return; done = true; nb.remove(); res(); };
        const nb = Y.el('button', 'pill sm cnext', ci < 2 ? '下一张 →' : '去写一写 →');
        nb.addEventListener('click', e => { e.stopPropagation(); Y.sfx('tap'); Y.hush(); go(); });
        card.appendChild(nb);
        kidBub(id, c.ok, 'ok').then(go);
      });
      if (ci === 2) { drawKid('mili'); drawKid('doudou'); }
      if (ci < 2) {
        if (ci === 1) { await raiseMoment(); }
        showCard(ci + 1); busy = false;
      } else { card.hidden = true; busy = false; startWrite(); }
    } else {
      Y.sfx('soft');
      const [k, keys] = c.bad[id] || c.bad._;
      const g = kidEl[id]; shake(g);
      [...keys].forEach(kk => Y.lit(card, kk));
      kidBub(id, k);
      busy = false;
    }
  };
  /* 第三张卡片前：老师提问，米粒第一个举手 */
  const raiseMoment = async () => {
    card.hidden = true; root.querySelectorAll('.kbub').forEach(b => b.remove());
    await Y.talk('owl', 's_ask');
    /* 豆豆和米粒都举手（只有米粒戴圆眼镜），栗子戴圆眼镜但还在想：要两条线索一起读懂才能找对 */
    drawKid('mili', { pose: 'raise' }); drawKid('doudou', { pose: 'raise' }); hop('mili'); hop('doudou'); Y.sfx('pop');
    await new Promise(r => setTimeout(r, 500));
    await Y.talk('owl', 's_ans');
  };

  /* ───────── 习作：猜猜我是谁 ───────── */
  let pick = { look: [], like: '', me: '' };
  const sp = () => LOOK[Y.S.pick || 'bun'];
  const startWrite = async () => {
    phase = 'write';
    root.querySelectorAll('.kbub').forEach(b => b.remove());
    await Y.talk('owl', 's_w1');
    await Y.talk('owl', 's_w2');
    pick = { look: [], like: '', me: '' };
    openCmp();
  };
  const order = () => { Y.reseed(Object.keys(Y.S.f).length + 3); const a = [...sp().yes, ...sp().no]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Y.rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let lookOrder = [], fixK = '';
  const openCmp = () => {
    if (!lookOrder.length) lookOrder = order();
    cmp.hidden = false; cmp.classList.remove('mini');
    if (fixK && !pick.look.includes(fixK)) fixK = '';
    const chip = (k, on) => `<button class="chip${on ? ' on' : ''}${k === fixK ? ' fixme' : ''}" data-ch="${k}" data-k="${k}">${Y.T('w_' + k)}</button>`;
    cmp.innerHTML = `<div class="cm-top"><h3>猜猜我是谁</h3><button class="rp" aria-label="听听怎么写">${Y.SPK}</button></div>
${fixK ? `<p class="cm-fix">${Y.T('s_fix')}</p>` : ''}<div class="cm-row"><b>我长什么样？<small>选两句</small></b><div class="chips">${lookOrder.map(k => chip(k, pick.look.includes(k))).join('')}</div></div>
<div class="cm-row"><b>我喜欢做什么？<small>选一句</small></b><div class="chips">${LIKE.map(k => chip(k, pick.like === k)).join('')}</div></div>
<div class="cm-row"><b>我是个怎样的人？<small>选一句</small></b><div class="chips">${ME.map(k => chip(k, pick.me === k)).join('')}</div></div>
<div class="cm-bot"><p class="cm-pv">${preview()}</p><button class="pill go"${ready() ? '' : ' disabled'}>读给大家听</button></div>`;
  };
  const ready = () => pick.look.length === 2 && pick.like && pick.me;
  const keysNow = () => ['ws_q', ...pick.look.map(k => 'w_' + k), pick.like && 'w_' + pick.like, pick.me && 'w_' + pick.me, 'ws_q2'].filter(Boolean);
  const preview = () => { const parts = [...pick.look, pick.like, pick.me].filter(Boolean); return parts.length ? `${Y.T('ws_q')}${parts.map(k => `<span data-pv="${k}">${Y.T('w_' + k)}</span>`).join('')}${Y.T('ws_q2')}` : `<span class="ph">选好的句子会排在这里，连成一段话。</span>`; };
  const tapChip = k => {
    Y.say('w_' + k);
    if (k[0] === 'L') pick.like = pick.like === k ? '' : k;
    else if (k[0] === 'M') pick.me = pick.me === k ? '' : k;
    else { const i = pick.look.indexOf(k); if (i >= 0) pick.look.splice(i, 1); else { pick.look.push(k); if (pick.look.length > 2) pick.look.shift(); } }
    openCmp();
  };
  const readOut = async () => {
    if (busy || !ready()) return;
    busy = true; cmp.classList.add('mini');
    cmp.querySelectorAll('.chips,.cm-row,.cm-top .rp,.go').forEach(e => e.hidden = true);
    const pv = cmp.querySelector('.cm-pv');
    for (const k of keysNow()) {
      if (Y.cur !== 'school') return;
      pv.querySelectorAll('[data-pv]').forEach(s => s.classList.toggle('rd', 'w_' + s.dataset.pv === k));
      await Y.say(k);
    }
    if (Y.cur !== 'school') return;
    pv.querySelectorAll('.rd').forEach(s => s.classList.remove('rd'));
    const wrong = pick.look.find(k => sp().no.includes(k));
    if (wrong) {
      Y.sfx('soft');
      ['doudou', 'yunduo', 'tangdou'].forEach(id => { const g = kidEl[id]; shake(g); });
      await kidBub('doudou', 'x_' + wrong);
      await new Promise(r => setTimeout(r, 400));
      root.querySelectorAll('.kbub').forEach(b => b.remove());
      fixK = wrong; openCmp(); Y.lit(cmp, wrong);
      Y.say('s_fix');
      busy = false; return;
    }
    Y.sfx('win');
    /* 云朵和米粒转过身来看着主角，云朵伸手指着说“就是你！” */
    const turn = (id, f, o) => { KIDS[id].face = f; drawKid(id, o); };
    turn('yunduo', 1, { pose: 'point' }); turn('mili', 1);
    ['yunduo', 'doudou', 'mili'].forEach(hop);
    await kidBub('yunduo', 's_got');
    turn('yunduo', 1);
    await kidBub('mili', 's_got2');
    turn('yunduo', -1); turn('mili', -1);
    root.querySelectorAll('.kbub').forEach(b => b.remove());
    cmp.hidden = true;
    await Y.talk('owl', 's_end');
    Y.set('u1'); Y.addTo('items', 'star');
    const v = await Y.reward({ icon: Y.itemIcon('star'), title: '得到了星星发夹！', where: '已经放进衣橱里。', next: '下一件事：回小屋，打开衣橱把它戴上。', go: '现在去试试', ok: '回小岛' });
    busy = false;
    Y.go(v === 'go' ? 'home' : 'map', 'from_school');
  };

  /* ───────── 画面 ───────── */
  Y.scenes.school = {
    mood: 'home',
    async build(r) {
      root = r;
      svg = Y.newSvg(r, '大树学堂的教室：黑板、书架、几位同学');
      const bg = Y.bake(room(), -500, -300, 2024, 1200, SDEFS), sh = Y.bake(shelf(), 20, 190, 200, 300, SDEFS), lc = Y.bake(lectern(), 720, 300, 140, 140, SDEFS);
      svg.innerHTML = `<defs>${SDEFS}</defs>${bg.tag}<text class="chalk" x="512" y="148" text-anchor="middle">猜猜他是谁</text><text class="chalk sm" x="662" y="232" text-anchor="middle">第一单元</text><g class="kids"></g><g pointer-events="none">${sh.tag.replace('<image', '<image class="ovl"')}${lc.tag}</g><g class="sme"></g><g class="mmhit"></g>`;
      kidsG = svg.querySelector('.kids');
      ['mianmian', 'owl', 'tangdou', 'lizi', 'doudou', 'yunduo', 'mili'].forEach(id => kidsG.appendChild(drawKid(id)));
      /* 棉棉躲在书架后面：书架挡住了，点露出来的那一半也算 */
      svg.querySelector('.mmhit').innerHTML = `<rect data-kid="mianmian" x="150" y="${474 - Y.CH_H(92)}" width="96" height="${Y.CH_H(92)}" fill="transparent" style="cursor:pointer"/>`;
      drawMe();
      box = Y.box(r);
      card = Y.el('div', 'scard'); card.hidden = true; r.appendChild(card);
      cmp = Y.el('div', 'cmp'); cmp.hidden = true; r.appendChild(cmp);
      Y.backBtn(r);
      card.addEventListener('click', e => {
        e.stopPropagation();
        if (e.target.closest('.rp')) { Y.say(CARDS[ci].k); return; }
        const gw = e.target.closest('.glow'); if (gw) { Y.story.jar(gw.dataset.j, gw); }
      });
      cmp.addEventListener('click', e => {
        e.stopPropagation();
        const c = e.target.closest('[data-ch]'); if (c) { tapChip(c.dataset.ch); return; }
        if (e.target.closest('.go')) { readOut(); return; }
        if (e.target.closest('.rp')) Y.say('s_w2');
      });
      svg.addEventListener('click', e => {
        const k = e.target.closest('[data-kid]'); if (!k) return;
        const id = k.dataset.kid;
        if (phase === 'card') { if (id === 'owl') { if (CARDS[ci].bad.owl) pickKid('owl'); else { Y.sfx('tap'); kidBub('owl', 's_owlcard'); } return; } pickKid(id); return; }
        if (phase === 'free' && !busy) { Y.sfx('tap'); hop(id); kidBub(id, 'sc_' + id); }
      });
      await Promise.all([bg.ready, sh.ready, lc.ready]);
    },
    async enter() {
      Object.keys(KIDS).forEach(id => drawKid(id)); drawMe();
      card.hidden = true; cmp.hidden = true; busy = false; lookOrder = [];
      root.querySelectorAll('.kbub').forEach(b => b.remove());
      if (Y.has('u1')) { phase = 'free'; Y.say('s_back'); Y.toast(Y.T('s_back')); return; }
      phase = 'intro';
      await Y.talk('owl', 's_in1');
      await Y.talk('owl', 's_in2');
      showCard(0);
    },
    leave() { root.querySelectorAll('.kbub').forEach(b => b.remove()); }
  };
}
