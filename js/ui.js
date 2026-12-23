'use strict';
/* 拾字岛 · 界面：铺满屏幕（竖着拿就转成横的）、换画面、对话框、提示、奖励卡、弹出的小本子 */
{
  const Y = window.Y, $ = Y.$;
  const game = $('game'), scenesEl = $('scenes'), uiEl = $('ui');

  /* ───────── 铺满屏幕：画面坐标 1024×640，宽出来的地方画面自己补上 ───────── */
  Y.view = { W: 1024, H: 640, k: 1, ox: 0, oy: 0, turn: false };
  const fit = () => {
    const vw = innerWidth, vh = innerHeight;
    /* 有的 App 把网页按更宽的尺寸排好、再整个缩小显示，手机排版就用不上了（古诗解释被挤出屏幕事故）。
       按手机屏幕的真实大小排版，再放大铺满。只看触屏设备，电脑上缩放浏览器不受影响。 */
    let s = 1;
    if (screen.width && matchMedia('(pointer:coarse)').matches) s = Math.min(1, Math.min(screen.width, screen.height) / Math.min(vw, vh));
    if (s > .97) s = 1;
    const pw = vw * s, ph = vh * s, turn = ph > pw * 1.08;
    const W = turn ? ph : pw, H = turn ? pw : ph;
    game.style.width = W + 'px'; game.style.height = H + 'px';
    game.style.transform = (turn ? `translate(${vw}px,0) rotate(90deg)` : '') + (s < 1 ? ` scale(${1 / s})` : '');
    Y.shrink = s;
    const k = Math.min(W / 1024, H / 640);
    Y.view = { W, H, k, ox: (W - 1024 * k) / 2, oy: (H - 640 * k) / 2, turn };
    game.style.setProperty('--k', k);
    game.classList.toggle('small', H < 460);
    game.querySelectorAll('.box').forEach(b => { b.style.left = Y.view.ox + 'px'; b.style.top = Y.view.oy + 'px'; b.style.width = 1024 * k + 'px'; b.style.height = 640 * k + 'px'; });
    if (Y.cur && Y.scenes[Y.cur].resize) Y.scenes[Y.cur].resize();
  };
  addEventListener('resize', fit); addEventListener('orientationchange', () => setTimeout(fit, 200));
  fit();
  Y.fit = fit;
  /* 画面坐标 → 屏幕上的位置（相对整个游戏框） */
  /* 和画面一样大的一层（HTML 放在里面，用百分比对齐画面） */
  Y.box = root => { const b = Y.el('div', 'box'); root.appendChild(b); const v = Y.view; b.style.left = v.ox + 'px'; b.style.top = v.oy + 'px'; b.style.width = 1024 * v.k + 'px'; b.style.height = 640 * v.k + 'px'; return b; };
  /* 气泡别出屏幕：用排版坐标算（游戏转了 90° 也对），尾巴跟着挪 */
  Y.clampBub = b => {
    const P = b.offsetParent; if (!P) return;
    const W = P.clientWidth, w = b.offsetWidth, l = b.offsetLeft - w / 2, pad = 8;
    let dx = 0; if (l < pad) dx = pad - l; else if (l + w > W - pad) dx = W - pad - (l + w);
    if (dx) { b.style.left = (parseFloat(b.style.left) + dx) + 'px'; b.style.setProperty('--tx', dx + 'px'); }
    if (b.offsetTop - b.offsetHeight - 12 < 4) { b.classList.add('below'); }
  };
  Y.toScreen = (x, y) => [Y.view.ox + x * Y.view.k, Y.view.oy + y * Y.view.k];
  /* 屏幕上看得到的画面范围（宽屏时比 1024 宽） */
  Y.visible = () => { const v = Y.view; return { x0: -v.ox / v.k, x1: (v.W - v.ox) / v.k, y0: -v.oy / v.k, y1: (v.H - v.oy) / v.k }; };
  /* 点在 SVG 上的坐标（旋转了也对） */
  Y.svgPt = (svg, e) => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()); };

  /* ───────── 换画面 ───────── */
  Y.scenes = {}; Y.cur = null;
  const curtain = Y.el('div', 'curtain'); game.appendChild(curtain);
  Y.newSvg = (root, label) => {
    const s = document.createElementNS(Y.NS, 'svg');
    s.setAttribute('viewBox', '0 0 1024 640'); s.setAttribute('preserveAspectRatio', 'xMidYMid meet'); s.setAttribute('class', 'scene');
    s.setAttribute('role', 'img'); s.setAttribute('aria-label', label || '');
    root.appendChild(s); return s;
  };
  let going = false;
  Y.go = async (id, arg) => {
    if (going) return; going = true;
    const sc = Y.scenes[id];
    curtain.classList.add('on');
    await new Promise(r => setTimeout(r, Y.cur ? 260 : 0));
    Y.hush(); Y.clearTimers(); Y.dlgNow(); Y.closeSheet();
    if (Y.cur && Y.scenes[Y.cur]) { const o = Y.scenes[Y.cur]; if (o.leave) o.leave(); if (o.root) o.root.hidden = true; }
    if (!sc.root) { sc.root = Y.el('div', 'sc sc-' + id); scenesEl.appendChild(sc.root); await sc.build(sc.root); }
    sc.root.hidden = false; Y.cur = id;
    Y.music.mood(sc.mood || 'day');
    if (sc.resize) sc.resize();
    curtain.classList.remove('on');
    going = false;
    if (sc.enter) sc.enter(arg);
  };

  /* 小喇叭图标 */
  Y.SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5q2.5 3.5 0 7M18.5 6q4.5 6 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
  Y.BACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 L7.5 12 L14.5 19" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ───────── 对话框：头像 + 名字 + 一句话；点一下往下走 ───────── */
  const dlg = Y.el('div', 'dlg'); dlg.hidden = true;
  dlg.innerHTML = '<div class="pt"></div><div class="dbody"><b class="who"></b><p class="tx"></p><div class="acts"></div></div><button class="rp" aria-label="再听一遍">' + Y.SPK + '</button><i class="nx">▼</i>';
  uiEl.appendChild(dlg);
  let dlgDone = null, dlgKey = '';
  const portrait = who => who === 'yeye' ? Y.yeye() : who === 'me' ? Y.me(110) : Y.chara(who, 110, who === 'bear' && Y.cur === 'story' ? { wear: { face: 'glasses' } } : ((Y.map.FOLK[who] || Y.map2.FOLK[who] || {}).wear ? { wear: (Y.map.FOLK[who] || Y.map2.FOLK[who]).wear } : null));
  const nameOfWho = who => who === 'yeye' ? '页页' : who === 'me' ? Y.nameOf() : Y.P[who].nm;
  let hideT = 0;
  function closeDlg(v) { const d = dlgDone; dlgDone = null; clearTimeout(hideT); hideT = setTimeout(() => { if (!dlgDone) dlg.hidden = true; }, 60); if (d) d(v); }
  Y.dlgNow = () => { clearTimeout(hideT); dlg.hidden = true; const d = dlgDone; dlgDone = null; if (d) d(); };
  Y.closeDlg = closeDlg;
  /* 说一句；choices 有的话要选一个按钮，返回选的值 */
  Y.talk = (who, key, choices) => new Promise(res => {
    if (dlgDone) { const d = dlgDone; dlgDone = null; d(); }
    dlgKey = key;
    dlg.querySelector('.pt').innerHTML = portrait(who);
    dlg.querySelector('.who').textContent = nameOfWho(who);
    dlg.querySelector('.tx').innerHTML = Y.T(key);
    const acts = dlg.querySelector('.acts');
    acts.innerHTML = (choices || []).map((c, i) => `<button class="pill${i ? ' alt' : ''}" data-v="${c[1]}">${c[0]}</button>`).join('');
    dlg.classList.toggle('ask', !!(choices && choices.length));
    dlg.classList.toggle('up', (Y.cur === 'map' && Y.map.me.y > 330) || (Y.cur === 'map2' && Y.map2.me.y > 330));
    clearTimeout(hideT); if (dlg.hidden) { dlg.hidden = false; dlg.classList.remove('pop'); void dlg.offsetWidth; dlg.classList.add('pop'); } else { const t = dlg.querySelector('.tx'); t.classList.remove('tfade'); void t.offsetWidth; t.classList.add('tfade'); }
    dlgDone = res;
    Y.say(key);
  });
  dlg.addEventListener('click', e => {
    e.stopPropagation();
    if (e.target.closest('.rp')) { Y.say(dlgKey); return; }
    const b = e.target.closest('[data-v]');
    if (b) { Y.sfx('tap'); closeDlg(b.dataset.v); return; }
    if (!dlg.classList.contains('ask')) { Y.sfx('tap'); closeDlg(); }
  });
  /* 连着说好几句：[[谁, 台词], ...] */
  Y.chat = async lines => { for (const [w, k] of lines) await Y.talk(w, k); };

  /* ───────── 轻提示（一会儿就消失） ───────── */
  Y.toast = (html, ms) => {
    const t = Y.el('div', 'toast', html); uiEl.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, ms || 2200);
  };

  /* ───────── 奖励卡：得到了什么、放在哪、接下来做什么 ───────── */
  Y.reward = o => new Promise(res => {
    const w = Y.el('div', 'veil');
    w.innerHTML = `<div class="card reward"><div class="rays"></div><div class="ico">${o.icon || ''}</div><h3>${o.title}</h3><p class="where">${o.where || ''}</p>${o.next ? `<p class="next">${o.next}</p>` : ''}<div class="row">${o.go ? `<button class="pill" data-v="go">${o.go}</button>` : ''}<button class="pill${o.go ? ' alt' : ''}" data-v="ok">${o.ok || '好的'}</button></div>${o.stay ? `<button class="stay" data-v="stay">${o.stay}</button>` : ''}</div>`;
    uiEl.appendChild(w); Y.sfx('win');
    w.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; Y.sfx('tap'); w.remove(); res(b.dataset.v); });
  });

  /* ───────── 弹出的小本子（衣橱、字本、词语罐） ───────── */
  let sheet = null;
  Y.sheet = (title, html, cls) => {
    Y.closeSheet();
    sheet = Y.el('div', 'veil');
    sheet.innerHTML = `<div class="card sheet ${cls || ''}"><div class="sh-top"><h3>${title}</h3><button class="x" aria-label="关上">✕</button></div><div class="sh-body">${html}</div></div>`;
    uiEl.appendChild(sheet); document.body.classList.add('sheet-on');
    sheet.addEventListener('click', e => {
      /* 面板上正有人说话时，点空白处不关面板（点对话框才往下说） */
      if (e.target === sheet && !dlg.hidden) return;
      if (e.target === sheet || e.target.closest('.x')) { Y.sfx('tap'); Y.closeSheet(); }
    });
    return sheet.querySelector('.sh-body');
  };
  Y.closeSheet = () => { if (sheet) { sheet.remove(); sheet = null; document.body.classList.remove('sheet-on'); if (Y.onSheetClose) { const f = Y.onSheetClose; Y.onSheetClose = null; f(); } } };

  /* 把一个东西从 from 飞到 to（递东西、字飞上招牌） */
  Y.fly = (from, to, html, o = {}) => {
    if (!from || !to || !Element.prototype.animate) return Promise.resolve();
    const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), f = Y.el('div', 'flyit', html), sz = o.size || Math.max(a.width, a.height);
    f.style.width = f.style.height = sz + 'px'; document.body.appendChild(f);
    const x0 = a.left + a.width / 2, y0 = a.top + a.height / 2, x1 = b.left + b.width * (o.tx ?? .5), y1 = b.top + b.height * (o.ty ?? .6);
    const an = f.animate([
      { transform: `translate(${x0}px,${y0}px) translate(-50%,-50%) scale(1)`, opacity: 1 },
      { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 50}px) translate(-50%,-50%) scale(1.15)`, opacity: 1, offset: .5 },
      { transform: `translate(${x1}px,${y1}px) translate(-50%,-50%) scale(${o.end ?? .6})`, opacity: o.fade ? 0 : 1 }
    ], { duration: o.ms || 850, easing: 'cubic-bezier(.45,0,.3,1)' });
    return new Promise(r => { an.onfinish = () => { f.remove(); r(); }; });
  };

  /* 飘爱心、星星 */
  Y.hearts = (root, px, py, n, ch) => {
    for (let i = 0; i < (n || 8); i++) {
      const e = Y.el('i', 'ht', ch || '♥'); e.style.left = px + 'px'; e.style.top = py + 'px';
      e.style.setProperty('--dx', ((i - 3.5) * 18) + 'px'); e.style.animationDelay = (i * .07) + 's';
      root.appendChild(e); setTimeout(() => e.remove(), 2400);
    }
  };
  /* 让一组字闪一闪（读错时提示关键的字） */
  Y.lit = (root, k) => root.querySelectorAll(`[data-k="${k}"]`).forEach(e => { e.classList.remove('lit'); void e.offsetWidth; e.classList.add('lit'); });

  /* 画面角落的“页页”小提示 */
  /* fold：说完以后收成页页头上的一个小点，点气泡也能收起来，点页页再打开（不挡住画面） */
  Y.yeyeTip = (root, cls, who, opt = {}) => {
    const t = Y.el('div', 'ytip ' + (cls || ''), `<span class="yy">${who ? Y.chara(who, 120) : Y.yeye()}</span><p class="bub"></p><button class="rp sm" aria-label="再听一遍">${Y.SPK}</button>`);
    root.appendChild(t);
    let key = '', timer = 0, gen = 0;
    const mini = on => { clearTimeout(timer); t.classList.toggle('mini', on); };
    const later = (quiet, p) => { if (!opt.fold) return; const g = ++gen; clearTimeout(timer); const go = () => { if (g === gen) timer = setTimeout(() => mini(true), 3500); }; if (quiet || !p) { timer = setTimeout(() => mini(true), 8000); } else p.then(go, go); };
    t.querySelector('.rp').addEventListener('click', e => { e.stopPropagation(); if (key) Y.say(key); });
    if (opt.fold) {
      t.querySelector('.bub').addEventListener('click', e => { e.stopPropagation(); Y.sfx('tap'); mini(true); });
      t.querySelector('.yy').addEventListener('click', e => { e.stopPropagation(); if (!key || !t.classList.contains('mini')) return; Y.sfx('tap'); mini(false); later(false, Y.say(key)); });
    }
    return { set(k, quiet) { key = k; t.hidden = false; mini(false); t.querySelector('.bub').innerHTML = Y.T(k); t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop'); later(quiet, quiet ? null : Y.say(k)); }, el: t };
  };
  /* 返回小岛的按钮 */
  Y.backBtn = (root, fn) => { const b = Y.el('button', 'back', Y.BACK + '<span>回小岛</span>'); b.addEventListener('click', e => { e.stopPropagation(); Y.sfx('tap'); fn ? fn() : Y.go('map', 'from_' + Y.cur); }); root.appendChild(b); return b; };
}
