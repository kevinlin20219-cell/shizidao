'use strict';
/* 拾字岛 · 第五章：写字课（口语交际·请教 + 按笔顺描红）
   先有礼貌地请教猫头鹰老师，再跟着光点一笔一笔描“冬、火、书、心”，写好的字飞回冬日集市的招牌上 */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL;
  const W = Y.write = {};

  /* 笔画名称（台词编号） */
  const BH = { d: 'bh_dian', h: 'bh_heng', s: 'bh_shu', p: 'bh_pie', n: 'bh_na', hz: 'bh_hz', hzg: 'bh_hzg', hp: 'bh_hp', wg: 'bh_wg' };
  const BHN = { d: '点', h: '横', s: '竖', p: '撇', n: '捺', hz: '横折', hzg: '横折钩', hp: '横撇', wg: '卧钩' };
  /* 四个字：笔画（100×100 的格子里，从起笔到收笔的点）、去哪块招牌 */
  const CH = W.CH = [
    { c: '冬', id: 'dong', k: ['wr_idong', 'wr_tdong', 'wr_okdong'], sign: '？日集市', at: 0, st: [['p', [[50, 10], [44, 19], [34, 29], [23, 37]]], ['hp', [[41, 21], [66, 21], [58, 33], [46, 44], [25, 58]]], ['n', [[45, 32], [55, 41], [67, 50], [83, 58]]], ['d', [[46, 64], [56, 71]]], ['d', [[44, 80], [56, 89]]]] },
    { c: '火', id: 'huo', k: ['wr_ihuo', 'wr_thuo', 'wr_okhuo'], sign: '小？车', at: 1, st: [['d', [[24, 40], [33, 55]]], ['p', [[77, 36], [70, 46], [62, 54]]], ['p', [[50, 11], [50, 44], [46, 60], [36, 76], [19, 88]]], ['n', [[51, 57], [60, 70], [70, 80], [85, 88]]]] },
    { c: '书', id: 'shu', k: ['wr_ishu', 'wr_tshu', 'wr_okshu'], sign: '旧？摊', at: 1, st: [['hz', [[24, 27], [66, 27], [66, 47]]], ['hzg', [[16, 48], [80, 48], [80, 74], [77, 82], [69, 78]]], ['s', [[47, 10], [47, 92]]], ['d', [[62, 10], [71, 19]]]] },
    { c: '心', id: 'xin', k: ['wr_ixin', 'wr_txin', 'wr_okxin'], sign: '暖？小铺', at: 1, st: [['d', [[22, 50], [29, 64]]], ['wg', [[32, 42], [38, 62], [45, 76], [58, 80], [72, 76], [81, 67], [71, 61]]], ['d', [[48, 22], [57, 36]]], ['d', [[70, 36], [80, 50]]]] }
  ];
  /* 弯的笔画（撇、捺、卧钩）用圆滑的弧线，不带折角；卧钩最后的钩尖保留 */
  const smooth = (p, n = 2) => { for (let k = 0; k < n; k++) { const q = [p[0]]; for (let i = 0; i < p.length - 1; i++) { const [ax, ay] = p[i], [bx, by] = p[i + 1]; if (i > 0) q.push([ax * .75 + bx * .25, ay * .75 + by * .25]); if (i < p.length - 2) q.push([ax * .25 + bx * .75, ay * .25 + by * .75]); } q.push(p[p.length - 1]); p = q; } return p.map(([x, y]) => [+x.toFixed(1), +y.toFixed(1)]); };
  CH.forEach(o => o.st.forEach(st => {
    if (st[0] === 'wg') { const p = st[1]; st[1] = smooth(p.slice(0, -1)).concat([p[p.length - 1]]); }
    else if ((st[0] === 'p' || st[0] === 'n') && st[1].length > 2) st[1] = smooth(st[1]);
  }));
  W.signText = i => { const o = CH[i]; return Y.has('wr_' + o.id) ? o.sign.replace('？', o.c) : o.sign; };

  /* ───────── 画面：小教室 ───────── */
  const WDEFS = `<linearGradient id="wwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1f5"/><stop offset="1" stop-color="#ffe3ea"/></linearGradient>
<linearGradient id="wfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9c39a"/><stop offset="1" stop-color="#d6a679"/></linearGradient>
<linearGradient id="wboard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d9b82"/><stop offset="1" stop-color="#3f7a64"/></linearGradient>
<linearGradient id="wpaper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffefa"/><stop offset="1" stop-color="#fff6ea"/></linearGradient>
<linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe6ff"/><stop offset="1" stop-color="#f4f0ff"/></linearGradient>`;
  function room() {
    let h = `<rect x="-500" y="-300" width="2024" height="1200" fill="url(#wwall)"/>`;
    for (let x = -480; x < 1524; x += 64) h += `<rect x="${x}" y="-300" width="30" height="760" fill="#fff" opacity=".45"/>`;
    h += `<path d="M-500 456 H1524 V900 H-500z" fill="url(#wfloor)"/><path d="M-500 456 H1524" stroke="${LINE}" stroke-width="2.4"/><rect x="-500" y="440" width="2024" height="16" fill="#fff" stroke="${LINE}" stroke-width="2"/>`;
    for (let x = -500; x < 1524; x += 120) h += `<path d="M${x} 456 L${x - 60} 900" stroke="#c48e60" stroke-width="2" opacity=".6"/>`;
    /* 黑板 */
    h += `<g transform="translate(34 40)"><rect x="-8" y="-8" width="276" height="176" rx="16" fill="url(#gwood)" ${OL}/><rect width="260" height="160" rx="10" fill="url(#wboard)" stroke="${LINE}" stroke-width="2"/><path d="M14 14 Q60 6 110 14" stroke="#fff" stroke-width="3" opacity=".25" fill="none"/>
<text x="130" y="62" text-anchor="middle" font-size="38" fill="#fffdf2" font-family="var(--fun)">写字课</text><text x="130" y="112" text-anchor="middle" font-size="22" fill="#d8f7e6" font-family="var(--fun)">先看笔顺 再动笔</text>
<rect x="196" y="150" width="40" height="10" rx="4" fill="#fff" ${OL}/><rect x="150" y="152" width="26" height="8" rx="3" fill="#ffd0dc" stroke="${LINE}" stroke-width="1.4"/></g>`;
    /* 窗外在下雪 */
    h += `<g transform="translate(64 250)"><rect x="-8" y="-8" width="196" height="146" rx="14" fill="#fff" ${OL}/><rect width="180" height="130" rx="8" fill="url(#wsky)" stroke="${LINE}" stroke-width="1.6"/><path d="M0 100 Q50 86 90 98 Q140 84 180 96 V130 H0z" fill="#fff"/><path d="M90 0 V130 M0 65 H180" stroke="#fff" stroke-width="6"/><path d="M90 0 V130 M0 65 H180" stroke="${LINE}" stroke-width="1.4" opacity=".5"/>${Y.pine(40, 104, .55)}${Y.pine(142, 100, .45)}
<path d="M-10 -10 Q40 30 30 140 H-14z" fill="#ffc2d2" ${OL}/><path d="M190 -10 Q140 30 150 140 H194z" fill="#ffc2d2" ${OL}/></g>`;
    /* 书桌和练字纸 */
    h += `<g><ellipse cx="512" cy="604" rx="290" ry="22" fill="url(#gsh)"/><path d="M262 500 H762 L792 560 H232z" fill="#f4cf9e" ${OL}/><path d="M232 560 H792 V580 H232z" fill="#e0aa74" ${OL}/><rect x="262" y="580" width="20" height="44" rx="5" fill="#d29a64" ${OL}/><rect x="742" y="580" width="20" height="44" rx="5" fill="#d29a64" ${OL}/></g>`;
    /* 画架：两条腿一直伸到顶上，顶上一根横梁，下面一块搁板（没铺纸时也是完整的画架） */
    h += `<g stroke-linecap="round"><path d="M416 62 L372 512 M608 62 L652 512" stroke="${LINE}" stroke-width="16"/><path d="M416 62 L372 512 M608 62 L652 512" stroke="#d6a06c" stroke-width="11"/><path d="M413 80 L376 470 M605 80 L640 470" stroke="#f0c896" stroke-width="3" opacity=".8"/>
<path d="M512 70 L512 300" stroke="${LINE}" stroke-width="12"/><path d="M512 70 L512 300" stroke="#c98d5e" stroke-width="7"/>
<rect x="392" y="62" width="240" height="18" rx="8" fill="#d6a06c" stroke="${LINE}" stroke-width="2.4"/><rect x="400" y="65" width="224" height="5" rx="2.5" fill="#f3d2a6"/>
<rect x="322" y="452" width="380" height="20" rx="8" fill="#d6a06c" stroke="${LINE}" stroke-width="2.4"/><rect x="330" y="455" width="364" height="5" rx="2.5" fill="#f3d2a6"/></g>`;
    h += `<g transform="translate(790 520)"><rect x="-14" y="-10" width="56" height="26" rx="8" fill="#5a4a58" ${OL}/><ellipse cx="14" cy="-10" rx="22" ry="6" fill="#2f2630" ${OL}/><path d="M4 -16 L-30 -70" stroke="#c98d5e" stroke-width="6" stroke-linecap="round"/><path d="M-30 -70 L-38 -84" stroke="#5a3346" stroke-width="7" stroke-linecap="round"/></g>`;
    return h;
  }

  /* ───────── 描红纸（100×100 → 画面上 360×360） ───────── */
  const PX = 332, PY = 96, S = 3.6, LW = 10;
  const pathD = pts => 'M' + pts.map(p => p.join(' ')).join(' L');
  const lenOf = pts => { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; };
  /* 点到折线：返回最近点到起点的长度和距离 */
  const proj = (pts, x, y) => {
    let best = { s: 0, d: 1e9 }, acc = 0;
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i], dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy, l = Math.sqrt(l2);
      let t = l2 ? ((x - ax) * dx + (y - ay) * dy) / l2 : 0; t = Math.max(0, Math.min(1, t));
      const d = Math.hypot(ax + dx * t - x, ay + dy * t - y);
      if (d < best.d) best = { s: acc + l * t, d };
      acc += l;
    }
    return best;
  };
  const ptAt = (pts, s) => { let acc = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc + l >= s) { const t = l ? (s - acc) / l : 0; return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t]; } acc += l; } return pts[pts.length - 1]; };
  /* 一个字的样子（给招牌、按钮、作品用） */
  W.glyph = (i, ink) => CH[i].st.map(([, p]) => `<path d="${pathD(p)}" fill="none" stroke="${ink || '#5a3346'}" stroke-width="${LW}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');

  let root, svg, box, pad, col, ask, tip, ci = 0, si = 0, prog = 0, tracing = false, mode = '', busy = false, lastHint = 0;
  const cur = () => CH[ci], stroke = () => cur().st[si];
  const hint = (k, force) => { const t = performance.now(); if (!force && t - lastHint < 2200) return; lastHint = t; tip.set(k); };

  /* 画描红纸 */
  const btnsOn = () => { const b = col && col.querySelector('.wr-btns'); if (b) b.hidden = !askDone() || Y.has('c5w'); };
  const drawPad = () => {
    btnsOn();
    const o = cur();
    let h = `<rect x="-6" y="-6" width="112" height="112" rx="5" fill="url(#wpaper)" stroke="${LINE}" stroke-width=".7"/><rect x="0" y="0" width="100" height="100" fill="none" stroke="#e8798f" stroke-width=".9"/><path d="M50 0 V100 M0 50 H100 M0 0 L100 100 M100 0 L0 100" stroke="#f2a7b8" stroke-width=".5" stroke-dasharray="2.4 2"/>`;
    h += `<g class="tpl">${o.st.map(([, p], k) => `<path d="${pathD(p)}" class="tp${k === si && mode === 'trace' ? ' now' : ''}" fill="none" stroke="#ffc9d6" stroke-width="${LW + 1.5}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>`;
    h += `<g class="ink">${o.st.map(([, p], k) => `<path d="${pathD(p)}" data-s="${k}" fill="none" stroke="#5a3346" stroke-width="${LW}" stroke-linecap="round" stroke-linejoin="round" style="opacity:${k < si ? 1 : 0}"/>`).join('')}</g>`;
    h += `<g class="guide"></g><rect class="hitpad" x="-6" y="-6" width="112" height="112" fill="transparent"/>`;
    pad.innerHTML = h;
    pad.querySelectorAll('.ink path').forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = +p.dataset.s < si ? 0 : L; });
    drawGuide();
    drawCol();
  };
  const drawGuide = () => {
    const g = pad.querySelector('.guide'); if (!g) return;
    if (mode !== 'trace') { g.innerHTML = ''; return; }
    const p = stroke()[1], [sx, sy] = ptAt(p, prog), [ex, ey] = p[p.length - 1], rest = p.slice();
    /* 小光点沿着笔画跑，告诉孩子往哪个方向描 */
    const d = pathD(p);
    g.innerHTML = `<path d="${d}" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="1.2 4" stroke-linecap="round" opacity=".95"/>
<g transform="translate(${ex} ${ey})" class="wstar"><path d="M0 -5 L1.4 -1.4 L5 0 L1.4 1.4 L0 5 L-1.4 1.4 L-5 0 L-1.4 -1.4z" fill="#ffd166" stroke="${LINE}" stroke-width=".6"/></g>
<circle r="2.6" fill="#fff" stroke="#ff7fa3" stroke-width="1.2"><animateMotion dur="1.6s" repeatCount="indefinite" path="${d}"/></circle>
<g transform="translate(${sx.toFixed(1)} ${sy.toFixed(1)})"><circle r="8" fill="#ff8fab" opacity=".35" class="wpulse"/><circle r="5.4" fill="#ff6f96" stroke="#fff" stroke-width="1.4"/><text y="2.3" text-anchor="middle" font-size="6.4" fill="#fff" font-family="var(--fun)">${si + 1}</text></g>`;
  };
  const drawCol = () => {
    const o = cur();
    col.querySelector('.wr-ch').innerHTML = `<b>${o.c}</b><span>${o.st.length} 笔</span>`;
    col.querySelector('.wr-bh').innerHTML = o.st.map(([t], k) => `<button data-bh="${k}" class="${k < si || mode === 'done' ? 'ok' : k === si && mode === 'trace' ? 'now' : ''}"><i>${k + 1}</i>${BHN[t]}</button>`).join('');
    col.querySelector('.wr-signs').innerHTML = CH.map((c, k) => `<span class="${Y.has('wr_' + c.id) ? 'ok' : k === ci ? 'now' : ''}">${W.signText(k).replace(c.c, `<b>${c.c}</b>`)}</span>`).join('');
    col.querySelector('.wr-pick').hidden = !Y.has('c5w');
  };

  /* 老师先写一遍：一笔一笔出来，念笔画名称 */
  const demo = async () => {
    busy = true; mode = 'demo'; si = 0; prog = 0; drawPad();
    const paths = [...pad.querySelectorAll('.ink path')];
    for (let k = 0; k < paths.length; k++) {
      if (Y.cur !== 'write') return;
      const p = paths[k], L = p.getTotalLength();
      col.querySelectorAll('.wr-bh button').forEach((b, j) => b.className = j < k ? 'ok' : j === k ? 'now' : '');
      p.style.opacity = 1; p.style.transition = 'none'; p.style.strokeDashoffset = L; void p.getBoundingClientRect();
      p.style.transition = 'stroke-dashoffset .7s ease-in-out'; p.style.strokeDashoffset = 0;
      await Promise.all([Y.say(BH[cur().st[k][0]]), new Promise(r => setTimeout(r, 900))]);
    }
    await new Promise(r => setTimeout(r, 400));
    if (Y.cur !== 'write') return;
    mode = 'trace'; si = 0; prog = 0; busy = false; drawPad();
    tip.set('wr_go');
  };

  /* ───────── 描：按下、移动、松开 ───────── */
  const padPt = e => { const q = Y.svgPt(svg, e); return [(q.x - PX) / S, (q.y - PY) / S]; };
  const setInk = () => { const p = pad.querySelector(`.ink path[data-s="${si}"]`); if (!p) return; const L = p.getTotalLength(), full = lenOf(stroke()[1]); p.style.transition = 'none'; p.style.opacity = 1; p.style.strokeDashoffset = L * (1 - Math.min(1, prog / full)); };
  const down = e => {
    if (mode !== 'trace' || busy) return;
    const [x, y] = padPt(e), p = stroke()[1], tipPt = ptAt(p, prog);
    if (Math.hypot(x - tipPt[0], y - tipPt[1]) <= 15) { tracing = true; try { svg.setPointerCapture(e.pointerId); } catch (_) { } e.preventDefault(); return; }
    /* 按在别的笔画上：告诉孩子先写哪一笔 */
    const other = cur().st.findIndex(([, q], k) => k > si && proj(q, x, y).d < 9);
    if (other >= 0) { Y.sfx('soft'); hint('wr_order', true); col.querySelector(`[data-bh="${si}"]`).classList.add('lit'); return; }
    if (proj(p, x, y).d < 12 && prog < 3) { Y.sfx('soft'); hint('wr_start', true); return; }
    if (proj(p, x, y).d < 12) { Y.sfx('soft'); hint('wr_tip', true); return; }
  };
  const move = e => {
    if (!tracing) return;
    e.preventDefault();
    const [x, y] = padPt(e), p = stroke()[1], full = lenOf(p), r = proj(p, x, y);
    if (r.d > 22) { tracing = false; Y.sfx('soft'); hint('wr_off'); drawGuide(); return; }
    if (r.d <= 16 && r.s > prog && r.s - prog < 30) { prog = r.s; setInk(); if (prog >= full - 4) finishStroke(); }
  };
  const up = () => {
    if (!tracing) return; tracing = false;
    const full = lenOf(stroke()[1]);
    if (prog >= full * .86) finishStroke(); else { drawGuide(); if (prog > 2) hint('wr_more'); }
  };
  const finishStroke = async () => {
    tracing = false; prog = 0;
    const p = pad.querySelector(`.ink path[data-s="${si}"]`); if (p) { p.style.transition = 'stroke-dashoffset .15s'; p.style.strokeDashoffset = 0; }
    Y.sfx('ding');
    si++;
    if (si >= cur().st.length) return finishChar();
    drawPad(); Y.say(BH[stroke()[0]]);
  };
  const finishChar = async () => {
    busy = true; mode = 'done'; drawPad();
    const o = cur(), first = !Y.has('wr_' + o.id);
    Y.set('wr_' + o.id);
    pad.classList.remove('wdone'); void pad.getBoundingClientRect(); pad.classList.add('wdone');
    const [sx, sy] = Y.toScreen(PX + 180, PY + 120); Y.hearts(root, sx, sy, 8, '✦');
    flyToSign(o);
    await Y.say(o.k[2]);
    if (Y.cur !== 'write') return;
    busy = false;
    if (!first || Y.has('c5w')) { tip.set('wr_again2'); return; }
    if (CH.every(c => Y.has('wr_' + c.id))) return thanks();
    ci = CH.findIndex(c => !Y.has('wr_' + c.id));
    await startChar();
  };
  const startChar = async () => {
    mode = 'look'; si = 0; prog = 0; drawPad();
    await Y.say(cur().k[0]);
    if (Y.cur !== 'write') return;
    await demo();
    if (Y.cur !== 'write') return;
    tip.set(cur().k[1]);
  };

  /* ───────── 请教：先打招呼、再说清楚、最后道谢 ───────── */
  const ASK = {
    a: { q: 'wr_qa', o: [['wr_a1', 'wr_a1r', 'owl', 'wr_a1h'], ['wr_a2', 'wr_a2r', 'yeye'], ['wr_a3', 'wr_a3r', 'owl', null, 1]] },
    b: { q: 'wr_qb', o: [['wr_b1', 'wr_b1r', 'owl'], ['wr_b2', 'wr_b2r', 'owl'], ['wr_b3', 'wr_b3r', 'owl', null, 1]] },
    c: { q: 'wr_qc', o: [['wr_c1', 'wr_c1r', 'yeye'], ['wr_c2', 'wr_c2r', 'owl', null, 1]] }
  };
  let askStep = '';
  const showAsk = st => {
    askStep = st; const a = ASK[st];
    ask.hidden = false;
    ask.innerHTML = `<p class="wr-q"><b>${{ a: '第一步', b: '第二步', c: '最后' }[st]}</b>${Y.T(a.q)}</p><div class="wr-opts">${a.o.map(([k], i) => `<button class="wr-say" data-o="${i}"><span>${Y.T(k)}</span><i class="rp sm" aria-hidden="true">${Y.SPK}</i></button>`).join('')}</div>`;
    Y.say(a.q);
  };
  const pickAsk = async i => {
    if (busy) return;
    const [k, r, who, h2, good] = ASK[askStep].o[i];
    const btn = ask.querySelector(`[data-o="${i}"]`);
    busy = true; Y.hush(); ask.classList.add('bz');
    btn.classList.add('said');
    if (!Y.MUTE[k]) await Y.say(k);
    await Y.talk(who, r);
    if (h2) await Y.talk('yeye', h2);
    busy = false; ask.classList.remove('bz');
    if (!good) { btn.classList.remove('said'); btn.classList.add('no'); return; }
    if (askStep === 'a') return showAsk('b');
    if (askStep === 'b') { ask.hidden = true; Y.set('c5ask'); ci = 0; pad.parentNode.style.display = ''; return startChar(); }
    if (askStep === 'c') { ask.hidden = true; return finishAll(); }
  };
  const thanks = async () => { await Y.talk('owl', 'wr_all'); showAsk('c'); };
  /* 写好的字从练字纸上飞到右上角的招牌里，再亮一下 */
  const flyToSign = o => {
    const pb = pad.getBoundingClientRect(), k = CH.indexOf(o);
    drawCol();
    const sp = col.querySelectorAll('.wr-signs span')[k], b = sp && sp.querySelector('b');
    if (!b || !Element.prototype.animate) return;
    const tb = b.getBoundingClientRect(), f = Y.el('i', 'wr-fly', o.c);
    const big = pb.width * .7, x0 = pb.left + pb.width / 2, y0 = pb.top + pb.height / 2, x1 = tb.left + tb.width / 2, y1 = tb.top + tb.height / 2;
    f.style.fontSize = big + 'px'; document.body.appendChild(f);
    b.style.visibility = 'hidden';
    const a = f.animate([
      { transform: `translate(${x0}px,${y0}px) translate(-50%,-50%) scale(1)`, opacity: 1 },
      { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 60}px) translate(-50%,-50%) scale(.55)`, opacity: 1, offset: .55 },
      { transform: `translate(${x1}px,${y1}px) translate(-50%,-50%) scale(${tb.height / big})`, opacity: 1 }
    ], { duration: 1100, easing: 'cubic-bezier(.45,0,.3,1)' });
    a.onfinish = () => { f.remove(); b.style.visibility = ''; sp.classList.remove('pop'); void sp.offsetWidth; sp.classList.add('pop'); Y.sfx('ding'); };
  };

  const finishAll = async () => {
    await Y.talk('yeye', 'wr_sum');
    Y.set('c5w'); Y.addTo('items', 'pen');
    const v = await Y.reward({ icon: Y.itemIcon('pen'), title: '猫头鹰老师送你一支小毛笔！', where: '已经放进衣橱里。冬日集市的四块招牌也都写好了。', next: Y.story.nextText(), go: '去冬日集市', ok: '回小岛' });
    if (v === 'go') Y.go('fair'); else Y.go('map', 'from_write');
  };

  Y.scenes.write = {
    mood: 'home',
    async build(r) {
      root = r;
      svg = Y.newSvg(r, '大树学堂的写字课：黑板、窗外在下雪、书桌上铺着田字格纸');
      const bg = Y.bake(room(), -500, -300, 2024, 1200, WDEFS);
      svg.innerHTML = `<defs>${WDEFS}</defs>${bg.tag}<g class="wppl">${Y.chara('owl', 120).replace('<svg ', `<svg x="92" y="${606 - Y.CH_H(120)}" `)}${Y.me(96).replace('<svg ', `<svg x="810" y="${612 - Y.CH_H(96)}" `)}</g><g class="wpadw"><g class="wpad" transform="translate(${PX} ${PY}) scale(${S})"></g></g>`;
      svg.style.touchAction = 'none';
      pad = svg.querySelector('.wpad');
      box = Y.box(r);
      col = Y.el('div', 'wr-col'); box.appendChild(col);
      col.innerHTML = `<div class="wr-signs"></div><div class="wr-ch"></div><div class="wr-bh"></div><div class="wr-btns"><button class="pill sm alt" data-v="again">老师，能再写一遍吗？</button></div><div class="wr-pick" hidden>${CH.map((c, k) => `<button data-c="${k}">${c.c}</button>`).join('')}</div>`;
      ask = Y.el('div', 'wr-ask'); box.appendChild(ask); ask.hidden = true;
      tip = Y.yeyeTip(r, 'wrt', null, { fold: true });
      Y.backBtn(r);
      ask.addEventListener('click', e => { const b = e.target.closest('[data-o]'); if (b) { e.stopPropagation(); Y.sfx('tap'); pickAsk(+b.dataset.o); } });
      col.addEventListener('click', async e => {
        const b = e.target.closest('button'); if (!b || busy) return; e.stopPropagation(); Y.sfx('tap');
        if (b.dataset.v === 'again') { if (mode === 'look' || mode === 'demo' || !askDone()) return; busy = true; await Y.talk('owl', 'wr_againr'); busy = false; return demo(); }
        if (b.dataset.c != null) { ci = +b.dataset.c; mode = 'look'; si = 0; drawPad(); return demo(); }
        if (b.dataset.bh != null) { const t = cur().st[+b.dataset.bh][0]; Y.say(BH[t]); }
      });
      svg.addEventListener('pointerdown', down);
      svg.addEventListener('pointermove', move);
      svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
      await bg.ready;
    },
    async enter() {
      busy = false; tracing = false; ask.hidden = true;
      if (Y.has('c5w')) { ci = 0; mode = 'done'; si = CH[0].st.length; drawPad(); pad.parentNode.style.display = ''; tip.set('wr_back'); return; }
      if (!askDone()) { mode = ''; ci = 0; si = 0; drawPad(); pad.parentNode.style.display = 'none'; await Y.talk('yeye', 'wr_in'); if (Y.cur === 'write') showAsk('a'); return; }
      pad.parentNode.style.display = '';
      ci = Math.max(0, CH.findIndex(c => !Y.has('wr_' + c.id)));
      if (CH.every(c => Y.has('wr_' + c.id))) { ci = 3; mode = 'done'; si = CH[3].st.length; drawPad(); return thanks(); }
      await startChar();
    },
    leave() { Y.hush(); tracing = false; busy = false; }
  };
  const askDone = () => Y.has('c5ask');
  W.done = () => Y.has('c5w');
}
