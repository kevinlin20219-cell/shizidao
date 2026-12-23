'use strict';
/* 拾字岛 · 下册的六首古诗。春光坡（第一单元）：绝句、惠崇春江晚景、三衢道中；节日街（第三单元）：元日、清明、九月九日忆山东兄弟。
   每句诗做一件小事，做完画里就多一样东西；读不懂时关键的字会亮起来，不打叉。 */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL;
  Y.DEFS += `<linearGradient id="v_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdeeff"/><stop offset=".7" stop-color="#fdf3e4"/></linearGradient>
<linearGradient id="v_riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4f0ee"/><stop offset="1" stop-color="#6cc4d2"/></linearGradient>
<linearGradient id="v_gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6f2a4"/><stop offset="1" stop-color="#8fce7a"/></linearGradient>
<linearGradient id="v_mt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfeebc"/><stop offset="1" stop-color="#74b98a"/></linearGradient>
<linearGradient id="v_rain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3cedb"/><stop offset="1" stop-color="#eef0ea"/></linearGradient>
<linearGradient id="v_fall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0b8"/><stop offset="1" stop-color="#fff5e2"/></linearGradient>
<linearGradient id="v_dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd3c2"/><stop offset="1" stop-color="#fff3da"/></linearGradient>
<radialGradient id="v_pch" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff4f8"/><stop offset=".55" stop-color="#ffbdd4"/><stop offset="1" stop-color="#ef8bb0"/></radialGradient>`;
  Y.POEMS3 = {};
  const SKY = f => `<rect x="62" y="66" width="560" height="508" fill="url(#${f})"/>`;
  const SUN = (x, y) => `<g transform="translate(${x} ${y})"><circle r="78" fill="url(#hsun)"/><circle r="30" fill="url(#p2sun)" ${OL}/><ellipse cx="-10" cy="-11" rx="8" ry="5" fill="#fff" opacity=".8"/></g>`;
  /* 能点的东西：of 是点之前，nn 是点之后 */
  const J = (i, x, y, art, r = 44, dy = -20) => `<g class="jt" data-j="${i}" transform="translate(${x} ${y})"><g class="ji">${art}</g><circle cy="${dy}" r="${r}" fill="transparent"/></g>`;
  const R = (i, art) => `<g class="qr${i}">${art}</g>`;
  const pills = (i, a) => `<g class="jp" data-s="${i}">${a.map(([t, , ,], n) => { const w = [...t].length * 25 + 40, x = a.length === 2 ? 226 + n * 232 : 170 + n * 172; return `<g class="jpl" data-n="${n}" transform="translate(${x} 112)"><rect x="${-w / 2}" y="-33" width="${w}" height="66" rx="30" fill="#fff" stroke="#ffb3c7" stroke-width="3"/><text y="8" text-anchor="middle" class="ptg" font-size="24" fill="#c44a72">${t}</text></g>`; }).join('')}</g>`;
  const grass = (n, y0, y1, c) => { let m = ''; for (let i = 0; i < n; i++) m += `<path d="M${(70 + Y.rnd() * 540) | 0} ${(y0 + Y.rnd() * (y1 - y0)) | 0} q3 -9 6 0" stroke="${c}" stroke-width="2" fill="none"/>`; return m; };
  const flower = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V-18" stroke="#5fa85e" stroke-width="3"/><path d="M0 -6 q8 -5 10 1 q-5 4 -10 -1" fill="#7cc46a"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-26" rx="5" ry="6.5" fill="${c}" stroke="${LINE}" stroke-width=".8" transform="rotate(${a} 0 -20)"/>`).join('')}<circle cy="-20" r="4" fill="#ffd166"/></g>`;
  const swallow = (x, y, f = 1) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M-20 0 Q-8 -8 6 -4 L20 -12 L12 0 L22 10 L4 5 Q-8 8 -20 0z" fill="#4a4a6a" ${OL}/><path d="M-16 1 Q-6 7 4 4 Q-4 -1 -16 1z" fill="#fff"/><path d="M-2 -4 Q4 -24 22 -26 Q12 -12 8 -4z" fill="#5f5f86" ${OL}/><circle cx="-13" cy="-2" r="1.6" fill="#fff"/><path d="M-20 0 l-6 1 l6 2z" fill="#ffb03a"/><circle cx="-10" cy="3" r="2.6" fill="#ff8f7a"/></g>`;
  const mandarin = (x, y, f, c) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><ellipse cy="10" rx="30" ry="5" fill="#a8895a" opacity=".3"/><path d="M-26 4 Q-22 -14 0 -12 Q22 -14 30 -20 Q30 6 8 10 Q-18 12 -26 4z" fill="${c}" ${OL}/><path d="M0 -10 Q14 -26 20 -8 Q10 2 0 -10z" fill="#ffb36b" ${OL}/><circle cx="-20" cy="-14" r="12" fill="#fff4e4" ${OL}/><path d="M-30 -20 Q-20 -32 -6 -18 Q-18 -20 -30 -20z" fill="#5aa8a0" ${OL}/><path d="M-26 -13 q3 3 6 0" stroke="${LINE}" stroke-width="1.8" fill="none"/><path d="M-32 -12 l-7 3 l7 3z" fill="#ff8f6b" ${OL}/></g>`;
  const zz = (x, y) => `<text class="ptg" x="${x}" y="${y}" font-size="24" fill="#7f8fc0">Z</text><text class="ptg" x="${x + 18}" y="${y - 18}" font-size="18" fill="#7f8fc0">z</text>`;
  const person = (k, x, y, w, wear) => `<g transform="translate(${x - w / 2} ${y - Y.CH_H(w)})">${Y.chara(k, w, { wear })}</g>`;

  /* 做一首：acts 每句一件事。
     {n:要点几个, x:点偏了的提示, lit:亮哪个词, ok:做完说的话, any:点到就算}  或 {pick:[[字,对不对,说什么]], lit} */
  const mk = P => {
    P.mood = 'poem'; P.keys = [0, 1, 2, 3].map(i => `${P.k}_l${i}`); P.full = P.k + '_full'; P.reset = () => { };
    const art0 = P.art;
    P.art = () => `<g class="qv">${art0()}${P.acts.map((a, i) => a.pick ? pills(i, a.pick) : '').join('')}</g>`;
    P.line = (i, c) => { c.n = 0; ['0', '1', '2', '3'].forEach(z => c.uncls('s' + z)); c.cls('s' + i); c.say(`${P.k}_l${i}`, `${P.k}_t${i}`); c.tip(`${P.k}_t${i}`, true); c.wait(); };
    P.tap = (e, c) => {
      if (!c.waiting) return; const i = c.step, a = P.acts[i];
      const ok = () => {
        c.uncls('s' + i); c.cls('d' + i); c.lit(a.lit); Y.sfx(a.fx || 'ding'); if (a.jar) Y.xia.jar(a.jar);
        if (i === 3) { c.waiting = false; c.tip(`${P.k}_o3`, true); c.finish(`${P.k}_o3`); } else { c.tip(`${P.k}_o${i}`); c.next(); }
      };
      if (a.pick) {
        const b = e.target.closest('.jpl'); if (!b || +b.parentNode.dataset.s !== i) return; const o = a.pick[+b.dataset.n];
        if (o[1]) ok(); else { Y.sfx('soft'); c.lit(a.lit); c.tip(o[2]); } return;
      }
      const t = e.target.closest('.jt'), bad = e.target.closest('.jx');
      if (!t || t.dataset.j !== '' + i) { Y.sfx('soft'); c.lit(a.lit); c.tip(bad && a.x ? a.x : `${P.k}_t${i}`); return; }
      if (t.classList.contains('on')) return; t.classList.add('on'); c.cls('n' + i + c.n); c.n++;
      if (c.n >= a.n) ok(); else Y.sfx(a.fx1 || 'pop');
    };
    Y.POEMS3[P.id] = P;
  };

  /* ═════════ 绝句（杜甫） ═════════ */
  mk({
    id: 'jue', k: 'jj', t: '绝句', a: '〔唐〕杜甫',
    lines: ['<span data-k="chi">迟日</span>江山丽', '春风<span data-k="xiang">花草香</span>', '<span data-k="rong">泥融</span>飞燕子', '<span data-k="nuan">沙暖</span>睡鸳鸯'],
    acts: [{ n: 1, lit: 'chi' }, { n: 4, lit: 'xiang', fx1: 'rustle' }, { n: 3, lit: 'rong' }, { n: 1, lit: 'nuan', x: 'jj_x3', jar: 'nuan' }],
    statics: () => {
      Y.reseed(301); let m = `<path d="M62 300 Q150 190 250 270 Q350 170 460 262 Q550 200 622 250 V574 H62z" fill="url(#v_mt)" ${OL}/><path d="M62 340 Q220 290 380 326 Q520 296 622 330 V574 H62z" fill="#b9e3a0"/>`;
      m += `<path d="M62 372 Q240 346 420 368 Q540 382 622 366 V470 Q460 500 300 470 Q160 452 62 474z" fill="url(#v_riv)" ${OL}/>${[[120, 402], [260, 424], [420, 410], [540, 430]].map(([x, y]) => `<path d="M${x} ${y} q12 -7 24 0 t24 0" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>`).join('')}`;
      m += `<path d="M62 474 Q160 452 300 470 Q460 500 622 470 V574 H62z" fill="url(#v_gr)" ${OL}/>${grass(26, 500, 566, '#5fa85e')}`;
      m += `<g transform="translate(560 300)"><rect x="-46" y="-40" width="92" height="56" fill="url(#gwall)" ${OL}/><path d="M-62 -36 Q-40 -76 0 -80 Q40 -76 62 -36z" fill="#c98d5e" ${OL}/><path d="M-50 -44 Q0 -62 50 -44" stroke="#f3d3a4" stroke-width="3" fill="none"/>${Y.win(18, -12, 9)}</g>` + Y.tree(100, 356, .7, 'v_pch') + Y.tree(470, 338, .5, 'v_pch');
      return m;
    },
    art: () => `${SKY('v_sky')}<rect class="grey" x="62" y="66" width="560" height="508" fill="#a9b6c8"/>${J(0, 300, 136, `<circle r="46" fill="#fff" opacity=".5"/><circle r="30" fill="#f2e6d0" class="of" ${OL}/>`, 56, 0)}${R(0, SUN(300, 136))}@STATIC@
${[[110, 548], [230, 562], [490, 556], [586, 540]].map(([x, y], i) => J(1, x, y, `<g class="of" opacity=".55">${flower(0, 0, '#f3e6ec')}</g><g class="nn">${flower(0, 0, ['#ff9fc0', '#ffd166', '#c9a8ff', '#ff9a8c'][i], 1.35)}<path d="M-22 -44 q8 -10 16 0 t16 0" stroke="#ff9fc0" stroke-width="3" fill="none" opacity=".8"/></g>`)).join('')}
${[[140, 474], [196, 482], [250, 478]].map(([x, y], i) => J(2, x, y, `<g class="of"><ellipse rx="22" ry="10" fill="#cbb9a6" ${OL}/><path d="M-12 -3 l7 5 l5 -6 l8 6" stroke="#8f7c6a" stroke-width="2" fill="none"/></g><g class="nn"><ellipse rx="22" ry="10" fill="#94603c" ${OL}/><ellipse cx="-6" cy="-3" rx="9" ry="3" fill="#d6a57c"/></g>`, 32, -4) + `<g class="fly${i}">${swallow(x + 20, y - 60)}</g>`).join('')}
${R(2, `<path d="M520 262 q20 18 40 0z" fill="#a8744c" ${OL}/>${swallow(500, 224)}${swallow(420, 190)}${swallow(330, 214, -1)}`)}
${J(3, 390, 522, `<path d="M-84 8 Q-60 -22 0 -20 Q64 -22 86 8 Q40 24 0 22 Q-50 24 -84 8z" fill="#ffe6b4" ${OL}/><path d="M-40 0 h10 M10 8 h10 M30 -6 h8" stroke="#e5bd7c" stroke-width="3" stroke-linecap="round"/>`, 74, 0)}
<g class="jx"><rect x="70" y="386" width="540" height="60" fill="transparent"/></g>${R(3, `${mandarin(362, 510, 1, '#ff9a6b')}${mandarin(430, 512, -1, '#c9a078')}${zz(404, 470)}`)}`
  });

  /* ═════════ 惠崇春江晚景（苏轼） ═════════ */
  const reed = (x, y, h) => `<path d="M${x - 7} ${y} Q${x - 9} ${y - h * .55} ${x + 1} ${y - h} Q${x + 9} ${y - h * .5} ${x + 7} ${y}z" fill="#86cf52" ${OL}/><path d="M${x} ${y - 3} V${y - h * .6}" stroke="#d8f5b0" stroke-width="2.4" stroke-linecap="round"/>`;
  mk({
    id: 'hui', k: 'hc', t: '惠崇春江晚景', a: '〔宋〕苏轼',
    lines: ['竹外桃花<span data-k="san">三两枝</span>', '春江水暖鸭<span data-k="xian">先知</span>', '蒌蒿满地芦芽<span data-k="duan">短</span>', '正是河豚<span data-k="yu">欲上</span>时'],
    acts: [{ n: 1, lit: 'san', fx1: 'rustle', fx: 'rustle' }, { n: 1, lit: 'xian', x: 'hc_x1', jar: 'xianzhi' }, { n: 4, lit: 'duan' }, { pick: [['顺着江水往下游', 0, 'hc_x3'], ['逆着江水往上游', 1]], lit: 'yu' }],
    statics: () => {
      Y.reseed(302); let m = `<path d="M62 236 Q190 170 320 226 Q470 160 622 220 V574 H62z" fill="#cfe8d8"/><path d="M62 282 Q240 236 420 272 Q540 250 622 276 V574 H62z" fill="url(#v_mt)"/>`;
      m += `<path d="M62 330 Q300 306 622 330 V486 Q360 512 62 478z" fill="url(#v_riv)" ${OL}/>${[[110, 360], [250, 384], [440, 356], [540, 392], [180, 440], [470, 456]].map(([x, y]) => `<path d="M${x} ${y} q12 -7 24 0 t24 0" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>`).join('')}<path d="M62 478 Q360 512 622 486 V574 H62z" fill="url(#v_gr)" ${OL}/>`;
      for (let i = 0; i < 26; i++) { const x = 80 + Y.rnd() * 530, y = 516 + Y.rnd() * 46; m += `<g transform="translate(${x | 0} ${y | 0})"><path d="M0 0 V-16 M0 -6 L-7 -12 M0 -6 L7 -12 M0 -11 L-5 -18 M0 -11 L5 -18" stroke="#8fae8a" stroke-width="2.4" stroke-linecap="round"/></g>`; }
      return m;
    },
    art: () => `${SKY('v_sky')}@STATIC@${R(0, `<g transform="translate(168 300)"><path d="M0 26 Q10 -30 60 -76 M22 -22 Q50 -30 84 -26 M34 -50 Q36 -84 26 -104" stroke="#8f6248" stroke-width="7" fill="none" stroke-linecap="round"/>${[[60, -76], [44, -62], [84, -26], [60, -28], [26, -104], [34, -82], [72, -66]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-6" rx="5.4" ry="6.4" fill="#ffb3cd" stroke="${LINE}" stroke-width=".8" transform="rotate(${a})"/>`).join('')}<circle r="3" fill="#ffe27e"/></g>`).join('')}</g>`)}
${J(0, 120, 330, `<g>${[-40, -18, 4, 26].map((x, i) => `<path d="M${x} 10 V${-150 - (i % 2) * 24}" stroke="#7fbf6e" stroke-width="10"/><path d="M${x} -30 h0 M${x - 5} -46 h10 M${x - 5} -94 h10" stroke="#4f9a58" stroke-width="2.4"/><path d="M${x} -100 q22 -14 34 -2 q-18 10 -34 2 M${x} -130 q-24 -12 -34 2 q18 8 34 -2" fill="#9ad67f" stroke="#4f9a58" stroke-width="1.4"/>`).join('')}</g>`, 84, -80)}
<g class="jx" transform="translate(540 486)"><ellipse cy="4" rx="30" ry="6" fill="#5f8a66" opacity=".3"/><g transform="translate(-28 -70)">${Y.chara('cat', 58)}</g></g><g class="jx" transform="translate(500 236)">${swallow(0, 0)}<circle r="34" fill="transparent"/></g>
${J(1, 320, 402, `<g>${[[-50, 6, .8], [0, -8, 1], [48, 10, .8]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 0 Q-20 -16 2 -12 Q18 -12 26 -18 Q26 6 6 9 Q-16 10 -24 0z" fill="#fff6da" ${OL}/><circle cx="-18" cy="-18" r="11" fill="#fff6da" ${OL}/><circle cx="-21" cy="-20" r="1.8" fill="${LINE}"/><path d="M-28 -18 l-9 2 l8 5z" fill="#ffb03a" ${OL}/></g>`).join('')}</g>`, 78, 0)}
${R(1, `<path d="M250 440 q10 -12 20 0 t20 0 M350 440 q10 -12 20 0 t20 0" stroke="#ff9f7a" stroke-width="4" fill="none" stroke-linecap="round"/><text class="ptg" x="306" y="352" font-size="24" fill="#e0603a">暖暖的！</text>`)}
${[[130, 512], [260, 524], [400, 520], [470, 536]].map(([x, y]) => J(2, x, y, `<g class="of"><ellipse cy="2" rx="20" ry="6" fill="#a8895a"/></g><g class="nn">${reed(-15, 3, 28)}${reed(0, 6, 38)}${reed(15, 3, 25)}</g>`, 34, -6)).join('')}
<g class="puff"><g transform="translate(446 458)"><path d="M-30 0 Q-26 -24 2 -24 Q26 -22 30 -4 L46 -14 V14 L30 4 Q24 20 0 20 Q-28 20 -30 0z" fill="#ffe9b8" ${OL}/><path d="M-26 -8 Q0 -30 28 -8 Q0 -14 -26 -8z" fill="#8fb87a"/><circle cx="-16" cy="-6" r="3" fill="${LINE}"/><path d="M-28 6 q5 3 8 0" stroke="${LINE}" stroke-width="2" fill="none"/></g></g><g class="upar" transform="translate(120 446)"><path d="M0 0 h64 m-14 -9 l14 9 l-14 9" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><text class="ptg" x="32" y="28" text-anchor="middle" font-size="24" fill="#fff">水流</text></g>`
  });

  /* ═════════ 三衢道中（曾几） ═════════ */
  const oriole = `<path d="M-16 2 Q-8 -14 8 -8 L24 -14 L16 2 Q4 14 -16 2z" fill="#ffd34a" ${OL}/><path d="M-2 -6 Q10 -4 16 0 Q6 8 -2 -6z" fill="#5a4a3a"/><circle cx="-10" cy="-5" r="2" fill="${LINE}"/><path d="M-17 -2 l-8 2 l8 3z" fill="#ff8f6b" ${OL}/><path d="M-26 -16 q-6 -6 0 -12 M-34 -10 q-10 -8 -2 -20" stroke="#ff9f3a" stroke-width="2.4" fill="none"/>`;
  mk({
    id: 'qu', k: 'sq', t: '三衢道中', a: '〔宋〕曾几',
    lines: ['梅子<span data-k="huang">黄时</span>日日晴', '小溪<span data-k="jin">泛尽</span>却山行', '绿阴<span data-k="bu">不减</span>来时路', '<span data-k="tian">添得</span>黄鹂四五声'],
    acts: [{ n: 4, lit: 'huang' }, { n: 2, lit: 'jin', fx1: 'splash' }, { pick: [['树荫比来时少', 0, 'sq_x2'], ['树荫和来时一样浓', 1]], lit: 'bu' }, { n: 4, lit: 'tian', fx1: 'chirp', jar: 'tiande' }],
    statics: () => {
      Y.reseed(303); let m = `<path d="M62 330 Q150 150 300 210 Q420 110 622 200 V574 H62z" fill="url(#v_mt)" ${OL}/><path d="M250 574 Q280 470 400 430 Q520 394 470 320 Q440 276 510 226" stroke="#cda878" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M250 574 Q280 470 400 430 Q520 394 470 320 Q440 276 510 226" stroke="#fbeccb" stroke-width="22" fill="none" stroke-linecap="round"/>`;
      m += `<path d="M62 476 Q150 448 224 480 Q264 500 240 574 H62z" fill="url(#v_riv)" ${OL}/><path d="M90 520 q12 -7 24 0 t24 0 M130 552 q12 -7 24 0 t24 0" stroke="#fff" stroke-width="3" fill="none"/>`;
      m += [[330, 372, .8], [560, 420, 1], [380, 300, .7], [570, 300, .8], [400, 552, .7], [500, 520, .9]].map(([x, y, s]) => Y.tree(x, y, s, 'gtree')).join('') + Y.pine(210, 330, .6) + Y.pine(260, 290, .5);
      return m;
    },
    art: () => `${SKY('v_sky')}${R(0, SUN(170, 150))}@STATIC@<g transform="translate(112 420)"><path d="M-6 40 Q-2 -20 -10 -70" stroke="#8f6248" stroke-width="12" fill="none" stroke-linecap="round"/>${Y.union([[-26, -90, 34], [22, -100, 36], [0, -130, 32]], '#8fce7a', 2)}</g>
${[[76, 318], [122, 286], [156, 326], [110, 354]].map(([x, y]) => J(0, x, y, `<circle class="of" r="12" fill="#9bd06f" ${OL}/><g class="nn"><circle r="14" fill="#ffc93a" ${OL}/><circle cx="-4" cy="-4" r="4" fill="#fff" opacity=".7"/></g>`, 33, 0)).join('')}
${J(1, 120, 508, `<g class="boatq"><path d="M-40 0 H40 Q32 20 20 20 H-20 Q-32 20 -40 0z" fill="url(#gwood)" ${OL}/><path d="M-20 0 Q-18 -30 0 -32 Q18 -30 20 0z" fill="#e8c48c" ${OL}/></g>`, 58, 0)}${J(1, 262, 540, `<g><path d="M0 0 V-46" stroke="#a8744c" stroke-width="6"/><path d="M-34 -64 H26 L40 -52 L26 -40 H-34z" fill="#fff6e0" ${OL}/><text class="ptg" x="-2" y="-45" text-anchor="middle" font-size="20" fill="#a8562f">上山</text></g>`, 46, -44)}
${R(1, person('sheep', 306, 494, 66))}${R(2, [[420, 470, .5], [520, 356, .6], [430, 250, .5], [590, 510, .7]].map(([x, y, s]) => Y.tree(x, y, s, 'gtree')).join(''))}
${[[330, 330], [562, 366], [382, 262], [572, 252]].map(([x, y]) => J(3, x, y, `<g class="of peek"><path d="M10 -4 L30 -16 L24 0z" fill="#ffd34a" ${OL}/><path d="M-6 6 q8 -14 18 -2 q-8 10 -18 2" fill="#a8e088" ${OL}/></g><g class="nn">${oriole}</g>`, 46, -4)).join('')}`
  });

  /* ═════════ 元日（王安石） ═════════ */
  const door = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-50" y="-84" width="100" height="88" rx="5" fill="url(#gwall)" ${OL}/><path d="M-64 -78 Q-44 -112 0 -116 Q44 -112 64 -78z" fill="#8fa0c0" ${OL}/><path d="M-52 -84 Q0 -100 52 -84" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/><path d="M-20 4 V-56 H20 V4z" fill="#c0563f" ${OL}/><path d="M0 4 V-56" stroke="${LINE}" stroke-width="2"/><circle cx="-5" cy="-26" r="2.4" fill="#ffd166"/><circle cx="5" cy="-26" r="2.4" fill="#ffd166"/></g>`;
  mk({
    id: 'yuan', k: 'yr', t: '元日', a: '〔宋〕王安石',
    lines: ['爆竹声中<span data-k="chu">一岁除</span>', '春风送暖入<span data-k="tu">屠苏</span>', '千门万户<span data-k="tong">曈曈日</span>', '总把新桃换<span data-k="fu">旧符</span>'],
    acts: [{ n: 3, lit: 'chu', fx1: 'pop' }, { n: 1, lit: 'tu', x: 'yr_x1' }, { n: 3, lit: 'tong', jar: 'tongtong' }, { n: 2, lit: 'fu' }],
    statics: () => { Y.reseed(304); return `<path d="M62 330 Q200 280 340 320 Q480 270 622 316 V574 H62z" fill="#dfeff0"/>${Y.pine(90, 350, .7)}${Y.pine(600, 340, .8)}<path d="M62 416 Q340 396 622 416 V574 H62z" fill="#fff6e6" ${OL}/><path d="M62 470 Q340 452 622 470" stroke="#e9cfa8" stroke-width="3" fill="none" stroke-dasharray="20 12"/>${door(150, 424)}${door(342, 418)}${door(534, 424)}`; },
    art: () => `${SKY('v_dawn')}${R(2, SUN(342, 190))}@STATIC@
${[[92, 512], [146, 536], [200, 512]].map(([x, y], i) => J(0, x, y, `<g class="of"><rect x="-10" y="-44" width="20" height="46" rx="4" fill="#ff6b6b" ${OL}/><path d="M-10 -30 H10 M-10 -14 H10" stroke="#ffd98a" stroke-width="3"/><path d="M0 -44 q6 -10 0 -16" stroke="${LINE}" stroke-width="2.4" fill="none"/></g><g class="nn"><path d="M0 -60 l7 17 18 -5 -10 15 15 12 -19 2 0 19 -12 -15 -15 12 4 -19 -18 -5 17 -9 -7 -17 15 8z" fill="#ffd166" ${OL}/><text class="ptg" y="-20" text-anchor="middle" font-size="18" fill="#d9534f">啪！</text></g>`, 30, -22)).join('')}
<g transform="translate(330 540)"><ellipse cy="10" rx="96" ry="12" fill="#a8744c" opacity=".25"/><path d="M-90 -22 H90 L78 -8 H-78z" fill="url(#gwood)" ${OL}/><path d="M-66 -8 V14 M66 -8 V14" stroke="${LINE}" stroke-width="7"/></g>${J(1, 300, 516, `<path d="M-15 -26 H15 Q14 -2 0 -2 Q-14 -2 -15 -26z" fill="#fff" ${OL}/><ellipse cy="-26" rx="15" ry="5" fill="#ffb36b" ${OL}/><g class="nn"><path d="M-7 -36 q-6 -8 0 -16 M6 -36 q-6 -8 0 -16" stroke="#ff9f7a" stroke-width="3" fill="none"/></g>`, 30, -18)}<g class="jx" transform="translate(370 514)"><path d="M-22 0 Q-26 -12 0 -14 Q26 -12 22 0z" fill="#ffe0b8" ${OL}/><circle cx="-8" cy="-12" r="9" fill="#ff9f5a" ${OL}/><circle cx="9" cy="-12" r="9" fill="#ff9f5a" ${OL}/><circle cy="-10" r="30" fill="transparent"/></g>
${R(1, `<path d="M90 260 q30 -24 60 0 t60 0 t60 0 M400 246 q30 -24 60 0 t60 0" stroke="#ffb3a0" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>`)}
${[[150, 424], [342, 418], [534, 424]].map(([x, y]) => J(2, x, y, `<g class="nn"><path d="M-20 4 V-56 H20 V4z" fill="#ffe27e" ${OL}/><path d="M-20 4 L-60 40 H60 L20 4z" fill="#fff1b0" opacity=".75"/></g>`, 40, -34)).join('')}
${[[468, 440], [599, 440]].map(([x, y], i) => J(3, x, y, `<g class="of"><rect x="-20" y="-62" width="40" height="64" rx="4" fill="#cdb79c" ${OL}/><path d="M-10 -48 h20 M-8 -34 h14 M-10 -20 h18" stroke="#a08a70" stroke-width="3"/><path d="M20 -62 l-10 14" stroke="${LINE}" stroke-width="1.8"/></g><g class="nn"><rect x="-21" y="-66" width="42" height="68" rx="4" fill="#ff6b5e" ${OL}/><rect x="-16" y="-61" width="32" height="58" rx="3" fill="none" stroke="#ffd98a" stroke-width="2"/><text class="ptg" y="-22" text-anchor="middle" font-size="26" fill="#ffe9a8">${i ? '安' : '平'}</text></g>`, 42, -30)).join('')}`
  });

  /* ═════════ 清明（杜牧） ═════════ */
  mk({
    id: 'qing', k: 'qm', t: '清明', a: '〔唐〕杜牧', pun: ['，', '。', '？', '。'],
    lines: ['清明时节<span data-k="fen">雨纷纷</span>', '路上行人<span data-k="hun">欲断魂</span>', '<span data-k="jie">借问</span>酒家何处有', '牧童<span data-k="yao">遥指</span>杏花村'],
    acts: [{ pick: [['又细又密的小雨', 1], ['哗啦啦的大暴雨', 0, 'qm_x0']], lit: 'fen' }, { pick: [['心里很难过', 1], ['心里很得意', 0, 'qm_x1']], lit: 'hun' }, { n: 1, lit: 'jie', x: 'qm_x2' }, { n: 1, lit: 'yao', x: 'qm_x3', jar: 'yaozhi' }],
    statics: () => { Y.reseed(305); return `<path d="M62 300 Q200 220 330 280 Q470 210 622 270 V574 H62z" fill="#cfdfcf"/><path d="M62 370 Q250 320 430 356 Q550 336 622 352 V574 H62z" fill="url(#v_gr)" ${OL}/><path d="M62 540 Q240 500 330 460 Q440 410 520 340" stroke="#cda878" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M62 540 Q240 500 330 460 Q440 410 520 340" stroke="#f3e2c0" stroke-width="31" fill="none" stroke-linecap="round"/>${grass(24, 420, 560, '#6fae6a')}${Y.tree(110, 440, 1, 'gtree')}`; },
    art: () => `${SKY('v_rain')}@STATIC@<g class="jx" transform="translate(150 320)"><rect x="-26" y="-26" width="52" height="32" fill="#e8e2da" ${OL}/><path d="M-34 -24 L0 -48 L34 -24z" fill="#a9a2b0" ${OL}/></g>
${J(3, 540, 300, `<rect x="-44" y="-26" width="34" height="28" fill="url(#gwall)" ${OL}/><path d="M-52 -24 L-27 -46 L-2 -24z" fill="#c98d5e" ${OL}/><rect x="4" y="-20" width="32" height="24" fill="url(#gwall)" ${OL}/><path d="M-4 -18 L20 -40 L44 -18z" fill="#c98d5e" ${OL}/><path d="M40 4 V-50" stroke="#a8744c" stroke-width="3"/><path d="M40 -50 h22 l-5 9 l5 9 h-22z" fill="#ff8a7a" ${OL}/>`, 60, -20)}${R(3, `${Y.tree(480, 312, .5, 'v_pch')}${Y.tree(600, 316, .5, 'v_pch')}${Y.tree(556, 256, .4, 'v_pch')}<path d="M452 420 Q490 380 516 334" stroke="#ff8fab" stroke-width="5" stroke-dasharray="3 12" stroke-linecap="round" fill="none"/>`)}
${person('dog', 230, 530, 96)}${R(0, `<g class="drz">${[...Array(46)].map((_, i) => `<path d="M${74 + (i * 97) % 540} ${84 + (i * 61) % 430} l-4 14" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>`).join('')}</g>`)}${R(1, `<path d="M205 474 q7 10 0 15 q-7 -5 0 -15z" fill="#8fd0f4" stroke="#5a8fb8" stroke-width="1.4"/><g transform="translate(290 402)"><path d="M-26 -14 Q-26 -34 4 -34 Q34 -34 34 -14 Q34 6 4 6 L-18 18 L-10 4 Q-26 0 -26 -14z" fill="#fff" ${OL}/><path d="M4 -4 C-8 -12 -8 -24 2 -22 L4 -18 L6 -22 C16 -24 16 -12 4 -4z" fill="#8fa8d8" ${OL}/><path d="M4 -22 l-3 8 6 3 -3 7" stroke="#fff" stroke-width="2" fill="none"/></g>`)}
${J(2, 420, 470, `<g transform="translate(-6 0)"><ellipse cy="6" rx="60" ry="8" fill="#5f8a66" opacity=".3"/><path d="M-34 2 V-18 M-16 2 V-16 M20 2 V-16 M36 2 V-18" stroke="#8a6a55" stroke-width="8" stroke-linecap="round"/><ellipse cy="-30" rx="46" ry="22" fill="#a88468" ${OL}/><ellipse cx="54" cy="-44" rx="17" ry="14" fill="#a88468" ${OL}/><path d="M44 -56 q-8 -14 4 -18 M62 -56 q8 -14 -4 -18" stroke="#f3e2c0" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="59" cy="-46" r="2" fill="${LINE}"/></g><g transform="translate(-34 -112)">${Y.chara('sheep', 60, { wear: { head: 'straw' } })}</g>`, 74, -50)}`
  });

  /* ═════════ 九月九日忆山东兄弟（王维） ═════════ */
  const zhu = `<path d="M0 0 Q4 -12 2 -22" stroke="#5f9a5a" stroke-width="3" fill="none"/><path d="M2 -8 q9 -6 12 0 q-6 5 -12 0 M2 -14 q-9 -6 -12 0 q6 5 12 0" fill="#7cc46a" stroke="${LINE}" stroke-width=".8"/><circle cx="0" cy="-24" r="4" fill="#e0484e"/><circle cx="6" cy="-22" r="4" fill="#ff6b5e"/><circle cx="3" cy="-29" r="4" fill="#ff6b5e"/>`;
  const BRO = [['bun', 300, 330], ['cat', 370, 306], ['dog', 440, 300], ['sheep', 508, 316]];
  mk({
    id: 'jiu', k: 'jy', t: '九月九日忆山东兄弟', a: '〔唐〕王维',
    lines: ['独在<span data-k="yi">异乡</span>为异客', '每逢佳节<span data-k="bei">倍思亲</span>', '遥知兄弟<span data-k="deng">登高</span>处', '遍插茱萸<span data-k="shao">少一人</span>'],
    acts: [{ pick: [['自己的家乡', 0, 'jy_x0'], ['离家很远的地方', 1]], lit: 'yi' }, { n: 3, lit: 'bei', jar: 'beisi' }, { n: 1, lit: 'deng', fx: 'whoosh' }, { n: 4, lit: 'shao' }],
    statics: () => { Y.reseed(306); return `<path d="M200 574 Q250 380 330 330 Q420 270 520 316 Q590 350 622 420 V574z" fill="#e9b780" ${OL}/><path d="M330 330 Q420 270 520 316 Q470 330 420 420 Q380 350 330 330z" fill="#fff1d2" opacity=".35"/>${Y.tree(560, 420, .6, 'gyel')}${Y.tree(300, 452, .6, 'gmaple')}${Y.tree(600, 500, .8, 'gmaple')}<path d="M430 574 Q400 500 450 450 Q480 410 430 350" stroke="#fff3d6" stroke-width="16" fill="none" stroke-linecap="round" stroke-dasharray="4 20"/><path d="M62 500 Q180 470 300 520 Q340 540 340 574 H62z" fill="#f6dba8" ${OL}/><g transform="translate(108 500)"><rect x="-34" y="-46" width="68" height="50" fill="#efe6dc" ${OL}/><path d="M-46 -42 Q-28 -70 0 -72 Q28 -70 46 -42z" fill="#9a8fb0" ${OL}/><rect x="-10" y="-26" width="20" height="30" fill="#8f6248" ${OL}/></g>`; },
    art: () => `${SKY('v_fall')}@STATIC@${person('bear', 206, 560, 92, { neck: 'scarf' })}
${R(0, `<g transform="translate(150 410)"><path d="M0 20 V-6" stroke="#a8744c" stroke-width="5"/><rect x="-36" y="-30" width="72" height="28" rx="5" fill="#fff6e0" ${OL}/><text class="ptg" y="-9" text-anchor="middle" font-size="18" fill="#8a5a8a">他乡</text></g>`)}
${[[226, 366, 1], [130, 326, 1.35], [214, 268, 1.8]].map(([x, y, s], i) => J(1, x, y, `<g transform="scale(${s})"><circle r="19" fill="#fff" ${OL}/><path class="of" d="M0 9 C-14 -2 -10 -13 0 -7 C10 -13 14 -2 0 9z" fill="#f0dfe4"/><path class="nn" d="M0 9 C-14 -2 -10 -13 0 -7 C10 -13 14 -2 0 9z" fill="#ff7fa3" ${OL}/></g>`, 38, 0)).join('')}
${R(1, `<path d="M184 508 q7 10 0 15 q-7 -5 0 -15z" fill="#8fd0f4" stroke="#5a8fb8" stroke-width="1.4"/>`)}${J(2, 420, 420, `<g class="of"><circle cy="-30" r="34" fill="#fff" opacity=".85" ${OL}/><path d="M0 -10 V-48 m-12 12 l12 -12 l12 12" stroke="#ff8f6b" stroke-width="6" fill="none" stroke-linecap="round"/></g>`, 70, -40)}
${R(2, BRO.map(([k, x, y]) => person(k, x, y, 58)).join('') + `<g transform="translate(574 336)"><path d="M-22 0 Q-22 -46 0 -48 Q22 -46 22 0" fill="none" stroke="#b08a70" stroke-width="3" stroke-dasharray="6 6"/></g>`)}
${BRO.map(([, x, y]) => J(3, x + 16, y - 48, `<g class="nn">${zhu}</g>`, 34, 14)).join('')}${R(3, `<g transform="translate(574 318)"><circle cy="-10" r="15" fill="#fff" ${OL}/><text class="ptg" y="-2" text-anchor="middle" font-size="22" fill="#e0607a">？</text></g>`)}`
  });

  /* ───────── 两座诗灯坡 ───────── */
  const mist = `<rect x="-500" y="-300" width="2024" height="1200" fill="url(#mvg)"/>`;
  /* 沿着坡上小路的石阶：上面一块平的石板，前面露出厚度 */
  const steps = a => a.map(([x, y], i) => `<g transform="translate(${x} ${y})"><ellipse cx="2" cy="15" rx="38" ry="7" fill="#6d8a4a" opacity=".35"/><path d="M-34 0 V9 Q-33 14 -27 14 H27 Q33 14 34 9 V0z" fill="#cdb7a6" ${OL}/><path d="M-24 -9 H26 Q36 -7 34 0 Q33 5 26 5 H-27 Q-35 4 -34 -1 Q-33 -8 -24 -9z" fill="#fbf0e2" ${OL}/><path d="M-22 -5 H${6 + (i % 3) * 5}" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M${-8 + (i % 2) * 14} 6 v7" stroke="#a8917f" stroke-width="1.6"/>${i % 2 ? '<path d="M-36 14 q3 -11 5 -1 q3 -9 5 1" fill="none" stroke="#5fa84f" stroke-width="2.4" stroke-linecap="round"/>' : ''}</g>`).join('');
  Y.poemScene('xspring', {
    order: ['jue', 'hui', 'qu'], lan: { jue: [236, 520], hui: [520, 408], qu: [800, 292] }, label: '春光坡：山坡上有三盏春天的诗灯', who: 'xiaoman', whoName: '小满', home: '春光坡', flag: 'xa_po1', seen: 'xs_spring', hello: 'q1_hi', all: 'q1_all', keys: ['q1_all', 'q1_left1', 'q1_left2', 'q1_pick'],
    menu: () => {
      Y.reseed(311); let m = `<rect x="-500" y="-300" width="2024" height="1200" fill="url(#v_sky)"/><circle cx="860" cy="110" r="150" fill="url(#hsun)"/><g transform="translate(180 100)">${Y.cloudS(.7)}</g><g transform="translate(560 60)">${Y.cloudS(.5)}</g><g transform="translate(-200 150)">${Y.cloudS(.6)}</g>`;
      m += `<path d="M-500 360 Q-200 230 80 300 Q300 200 520 280 Q800 190 1000 260 Q1250 210 1524 270 V900 H-500z" fill="#cdebd2"/><path d="M-500 440 Q0 340 400 400 Q800 330 1524 370 V900 H-500z" fill="#b4e0a8"/><path d="M-500 900 V660 Q120 640 460 490 Q760 370 1000 250 Q1200 190 1524 210 V900z" fill="url(#v_gr)" ${OL}/><path d="M-500 672 Q120 652 460 502 Q760 382 1010 260" stroke="#fbffe0" stroke-width="5" fill="none" opacity=".8"/>`;
      const way = (dy) => `M-500 ${698 + dy} Q120 ${678 + dy} 460 ${528 + dy} Q760 ${408 + dy} 1000 ${288 + dy} Q1200 ${228 + dy} 1524 ${248 + dy}`;
      m += `<path d="${way(0)}" stroke="#8fb764" stroke-width="50" fill="none"/><path d="${way(-1)}" stroke="#f1d9ae" stroke-width="42" fill="none"/><path d="${way(-14)}" stroke="#fbecc9" stroke-width="7" fill="none"/>`;
      /* 每块石阶都落在小路上：按同一条曲线算位置 */
      const q = (t, a, b, c) => (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t * t * c;
      m += steps([.47, .56, .65, .74, .83, .92].map(t => [q(t, -500, 120, 460) | 0, q(t, 698, 678, 528) | 0]).concat([.03, .17, .31, .45, .59, .73].map(t => [q(t, 460, 760, 1000) | 0, q(t, 528, 408, 288) | 0])).filter(([x]) => x > -30).reverse());
      m += Y.tree(70, 560, 1, 'v_pch') + Y.tree(400, 430, .8, 'v_pch') + Y.tree(670, 340, .7, 'v_pch') + Y.tree(950, 370, .9, 'v_pch') + Y.tree(1010, 560, 1.1, 'gtree') + Y.bush(620, 610, 1, 'gtree', '#ff9fc0') + Y.bush(20, 640, 1, 'gtree', '#ffd166');
      for (let i = 0; i < 60; i++) { const x = (Y.rnd() * 1100 - 40) | 0, y = (420 + Y.rnd() * 220) | 0; if (y < (x < 460 ? 738 - (x + 60) * .27 : 598 - (x - 460) * .44)) continue; m += flower(x, y, ['#ff9fc0', '#fff', '#ffd166', '#c9a8ff'][i % 4], .6); }
      return m + mist;
    },
    back: () => Y.go('map2', 'from_spring'), done: () => Y.xia.pair('spring', 'xa_po1', 'xplant')
  });
  Y.poemScene('xfest', {
    order: ['yuan', 'qing', 'jiu'], lan: { yuan: [180, 540], qing: [500, 540], jiu: [820, 540] }, label: '节日街：街上有三盏节日的诗灯', who: 'denden', whoName: '灯灯', home: '节日街', flag: 'xa_po3', seen: 'xs_fest', hello: 'q3_hi', all: 'q3_all', keys: ['q3_all', 'q3_left1', 'q3_left2', 'q3_pick'],
    menu: () => {
      Y.reseed(312); let m = `<rect x="-500" y="-300" width="2024" height="1200" fill="url(#v_dawn)"/><g transform="translate(160 90)">${Y.cloudS(.6)}</g><g transform="translate(860 70)">${Y.cloudS(.7)}</g><path d="M-500 420 Q0 330 500 380 Q1000 320 1524 390 V900 H-500z" fill="#f6d8c0"/>`;
      const sh = (x, c, d) => `<g transform="translate(${x} 470)"><rect x="-120" y="-190" width="240" height="200" fill="url(#gwall)" ${OL}/><path d="M-150 -180 Q-110 -250 -60 -262 H60 Q110 -250 150 -180 Q0 -206 -150 -180z" fill="${c}" ${OL}/><path d="M-120 -196 Q0 -220 120 -196 M-94 -226 Q0 -244 94 -226" stroke="#fff" stroke-width="3" fill="none" opacity=".55"/><rect x="-44" y="-110" width="88" height="120" rx="6" fill="${d}" ${OL}/><path d="M0 -110 V10 M-44 -60 H44" stroke="${LINE}" stroke-width="2" opacity=".5"/>${Y.win(-82, -96, 18)}${Y.win(82, -96, 18)}</g>`;
      m += [-300, 0, 340, 680, 1020, 1320].map((x, i) => sh(x, ['#7fc8bc', '#e8857a', '#b09be0', '#f0b65a', '#7fc8bc', '#e8857a'][i], ['#c0665a', '#8fb8d8', '#c0665a', '#8fb8d8', '#c0665a', '#8fb8d8'][i])).join('');
      m += `<rect x="-500" y="478" width="2024" height="420" fill="#f7e3c4"/><path d="M-500 478 H1524" stroke="${LINE}" stroke-width="2"/>`;
      for (let r = 0; r < 5; r++) for (let i = 0; i < 26; i++) m += `<rect x="${-490 + i * 80 + (r % 2) * 40}" y="${490 + r * 42}" width="70" height="34" rx="9" fill="${['#ffeed4', '#f3d8b2', '#fbe5c6'][(i + r) % 3]}" stroke="#dcb98c" stroke-width="1.6"/>`;
      m += `<path d="M-500 130 Q0 220 340 150 Q700 220 1020 140 Q1300 200 1524 130" stroke="#a8562f" stroke-width="3" fill="none"/>${[-60, 100, 240, 420, 580, 720, 880, 1080].map((x, i) => `<g transform="translate(${x} ${196 + (i % 2) * 6})"><path d="M0 -30 V-18" stroke="${LINE}" stroke-width="2"/><ellipse rx="22" ry="19" fill="${['#f0605e', '#ffb03a'][i % 2]}" ${OL}/><path d="M-8 -17 Q-15 0 -8 17 M8 -17 Q15 0 8 17" stroke="#ffe3a0" stroke-width="2.4" fill="none"/><path d="M0 19 v18" stroke="#ffd166" stroke-width="4"/></g>`).join('')}`;
      return m + mist;
    },
    back: () => Y.go('map2', 'from_fest'), done: () => Y.xia.pair('fest', 'xa_po3', 'xfeast')
  });
}
