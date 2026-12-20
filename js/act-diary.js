'use strict';
/* 拾字岛 · 第五章：我的日记本（第二单元习作·写日记）
   第一行写日期、星期、天气；挑一件最难忘的事；正文开头空两格；写下心情；还可以自己加一句（只存本机、不念） */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL;
  const D = Y.diary = {};
  D.want = () => Y.has('c5n') && !Y.has('c5d');

  const EV = [
    { id: 'pen', t: '学写字', s: ['dy_e1a', 'dy_e1b'], f: ['dy_f1a', 'dy_f1b'] },
    { id: 'beanie', t: '暖心小铺', s: ['dy_e2a', 'dy_e2b'], f: ['dy_f2a', 'dy_f2b'] },
    { id: 'keyn', t: '旧书摊', s: ['dy_e3a', 'dy_e3b'], f: ['dy_f3a', 'dy_f3b'] },
    { id: 'hulu', t: '冰糖葫芦', s: ['dy_e4a', 'dy_e4b'], f: ['dy_f4a', 'dy_f4b'] },
    { id: 'flake', t: '雪人乐园', s: ['dy_e5a', 'dy_e5b'], f: ['dy_f5a', 'dy_f5b'] },
    { id: 'press', t: '小岛日报', s: ['dy_e6a', 'dy_e6b'], f: ['dy_f6a', 'dy_f6b'] }
  ];
  const WX = [
    ['晴', `<circle r="10" fill="#ffd166" ${OL}/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path transform="rotate(${a})" d="M0 -14 V-19" stroke="#ffb84d" stroke-width="3" stroke-linecap="round"/>`).join('')}`],
    ['阴', `<path d="M-16 8 Q-20 -4 -8 -5 Q-4 -15 6 -11 Q16 -14 17 -3 Q24 1 18 8z" fill="#dfe6f0" ${OL}/>`],
    ['雨', `<path d="M-16 2 Q-20 -10 -8 -11 Q-4 -20 6 -16 Q16 -19 17 -8 Q24 -4 18 2z" fill="#c9d8ee" ${OL}/><path d="M-8 8 l-3 8 M0 8 l-3 8 M8 8 l-3 8" stroke="#6fb2ee" stroke-width="2.6" stroke-linecap="round"/>`],
    ['雪', `${[0, 60, 120].map(a => `<path transform="rotate(${a})" d="M0 -16 V16 M-5 -11 L0 -7 L5 -11 M-5 11 L0 7 L5 11" stroke="#6fb2ee" stroke-width="2.6" stroke-linecap="round" fill="none"/>`).join('')}<circle r="3" fill="#fff" stroke="#6fb2ee" stroke-width="1.4"/>`]
  ];
  const COLS = 12;
  const today = () => { const d = new Date(); return { date: `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`, wk: '星期' + '日一二三四五六'[d.getDay()] }; };
  /* 稿纸：每段开头空两格 */
  const grid = (paras, opt = {}) => {
    let cells = [];
    paras.forEach(p => {
      cells.push('', '');
      [...p].forEach(c => {
        const col = cells.length % COLS;
        /* 稿纸规矩：逗号、句号、后引号不放在一行开头，挤在上一行最后一格；前引号不放在一行末尾 */
        if (col === 0 && /[，。、！？：；”’）》…—]/.test(c) && cells[cells.length - 1]) { cells[cells.length - 1] += c; return; }
        if (col === COLS - 1 && /[“‘（《]/.test(c)) cells.push('');
        cells.push(c);
      });
      while (cells.length % COLS) cells.push('');
    });
    while (cells.length < COLS * (opt.rows || 6)) cells.push('');
    let h = '';
    for (let r = 0; r < cells.length / COLS; r++) {
      h += '<div class="dy-row">';
      for (let c = 0; c < COLS; c++) { const i = r * COLS + c, t = cells[i] || ''; /* 挤到行末的标点写在格子右边的空白里 */ h += `<span class="dy-c${opt.pick && r === 0 ? ' pk' : ''}" data-c="${i}">${t.length > 1 ? `${t[0]}<i class="pq">${t.slice(1)}</i>` : t}</span>`; }
      h += '</div>';
    }
    return h;
  };

  let body, W = {};
  const say = k => { const p = body.querySelector('.dy-ask'); p.innerHTML = Y.T(k); p.dataset.k = k; Y.hush(); return Y.say(k); };
  const textOf = () => { const e = EV.find(z => z.id === W.ev); if (!e) return []; const p = e.s.map(k => Y.plain(k)).join('') + (W.f ? Y.plain(W.f) : ''); return W.own ? [p, W.own] : [p]; };
  const drawPage = () => {
    body.querySelector('.dy-top').innerHTML = `<span class="${W.date ? 'ok' : ''}">${W.date || '__月__日'}</span><span class="${W.wk ? 'ok' : ''}">${W.wk || '星期__'}</span><span class="${W.wx ? 'ok' : ''}">${W.wx || '天气__'}</span>`;
    body.querySelector('.dy-grid').innerHTML = W.indent ? grid(textOf()) : grid([], { pick: W.step === 'indent', rows: 6 });
    const g = body.querySelector('.dy-grid');
    /* 手机上稿纸自己滚动：高度正好放下整数行，滚到底时最上面一行不会被切掉一半 */
    if (Y.view.k < .75) { const rs = g.querySelectorAll('.dy-row'); if (rs.length > 1) { const rh = rs[1].offsetTop - rs[0].offsetTop; g.style.maxHeight = (Math.max(4, Math.floor(200 / rh)) * rh - 3) + 'px'; } }
    if (W.indent) g.scrollTop = g.scrollHeight;
  };
  const side = html => { body.querySelector('.dy-do').innerHTML = html; };

  const stepTop = () => {
    W.step = 'top';
    side(`<div class="dy-two"><button class="dy-cal" data-v="cal"><svg viewBox="-22 -22 44 44"><rect x="-17" y="-14" width="34" height="30" rx="5" fill="#fff" ${OL}/><rect x="-17" y="-14" width="34" height="9" rx="4" fill="#ff8fab"/><path d="M-9 -18 v7 M9 -18 v7" stroke="${LINE}" stroke-width="2.4" stroke-linecap="round"/><text y="11" text-anchor="middle" font-size="13" fill="#c44a72">日</text></svg><span>看看日历</span></button>
<div class="dy-win"><svg viewBox="0 0 90 64"><rect width="90" height="64" rx="8" fill="#dbeeff" ${OL}/><path d="M0 48 Q45 40 90 48 V64 H0z" fill="#fff"/>${[[14, 12], [40, 22], [70, 10], [24, 34], [60, 36], [80, 28]].map(([x, y]) => `<circle class="dyfl" cx="${x}" cy="${y}" r="2.8" fill="#fff" stroke="#9fb6d6" stroke-width=".8"/>`).join('')}<path d="M45 0 V64 M0 30 H90" stroke="#fff" stroke-width="4"/></svg><span>窗外</span></div></div>
<p class="dy-sub">今天是什么天气？</p><div class="dy-wx">${WX.map(([n, a]) => `<button data-wx="${n}"><svg viewBox="-22 -22 44 44">${a}</svg><span>${n}</span></button>`).join('')}</div>`);
    say('dy_top');
  };
  const stepPick = () => {
    W.step = 'pick';
    side(`<div class="dy-evs">${EV.map(e => `<button data-ev="${e.id}"><span>${Y.itemIcon(e.id)}</span><b>${e.t}</b></button>`).join('')}</div>`);
    say('dy_pick');
  };
  const stepIndent = () => { W.step = 'indent'; drawPage(); side(`<p class="dy-sub">↖ 点左边稿纸第一行里的一格</p>`); say('dy_where'); };
  const stepFeel = () => {
    W.step = 'feel';
    const e = EV.find(z => z.id === W.ev);
    side(`<div class="lt-opts">${e.f.map(k => `<button class="lt-card" data-f="${k}">${Y.T(k)}</button>`).join('')}</div>`);
    say('dy_feel');
  };
  const stepOwn = () => {
    W.step = 'own';
    side(`<input class="dy-in" maxlength="40" placeholder="在这里写一句自己的话" value="${Y.esc(W.own || '')}"><div class="row"><button class="pill sm" data-v="save">写好了，合上日记本</button></div><p class="dy-note">自己写的话只存在这台设备上，不会念出来。</p>`);
    say('dy_own');
  };
  const save = async () => {
    const v = (body.querySelector('.dy-in') || {}).value || '';
    W.own = v.trim().slice(0, 40).replace(/,/g, '，').replace(/\./g, '。').replace(/!/g, '！').replace(/\?/g, '？');
    Y.S.diary = { date: W.date, wk: W.wk, wx: W.wx, ev: W.ev, f: W.f, own: W.own };
    Y.set('c5d'); Y.save();
    drawPage();
    Y.sfx('win');
    await Y.say('dy_done');
    Y.closeSheet();
    const r = await Y.reward({ icon: D.icon(), title: '日记写好啦！', where: '日记本放在小屋的小凳子上，想看随时可以翻开。', next: '回小岛看看吧，页页有话要对你说。', go: '回小岛', ok: '留在小屋' });
    if (r === 'go') Y.go('map', 'from_diary'); else if (Y.home && Y.home.tip) Y.home.tip.set('h_hi', true);
  };

  D.icon = () => `<svg viewBox="-34 -34 68 68"><rect x="-22" y="-26" width="44" height="52" rx="6" fill="#ff8fab" ${OL}/><rect x="-16" y="-26" width="6" height="52" fill="#f06a92"/><rect x="-4" y="-14" width="22" height="16" rx="4" fill="#fff6f9" ${OL}/><path d="M7 -10 C2 -14 -1 -8 7 -3 C15 -8 12 -14 7 -10z" fill="#ff6f96"/><rect x="18" y="-4" width="10" height="10" rx="3" fill="#ffd166" ${OL}/></svg>`;
  /* 小屋书桌上的日记本 */
  D.art = () => `<g class="hit dyb" data-h="diary" style="cursor:pointer"><g transform="translate(700 404) rotate(-8)"><circle r="40" fill="url(#gwarm)" class="dyglow"/><circle r="26" fill="none" stroke="#ffd166" stroke-width="3" class="dyglow"/><rect x="-17" y="-12" width="34" height="24" rx="4" fill="#ff8fab" ${OL}/><rect x="-13" y="-12" width="5" height="24" fill="#f06a92"/><path d="M4 -6 C0 -9 -2 -4 4 0 C10 -4 8 -9 4 -6z" fill="#fff"/></g><rect x="656" y="362" width="88" height="78" rx="16" fill="transparent"/></g>`;

  /* 小屋窗外也下雪（第五章开始后） */
  D.winter = () => `<g class="hsnow" transform="translate(380 150)" pointer-events="none"><clipPath id="hwc5"><path d="M-90 100 V-28 Q-90 -102 0 -102 Q90 -102 90 -28 V100z"/></clipPath><g clip-path="url(#hwc5)"><rect x="-100" y="-110" width="200" height="220" fill="#eef4ff" opacity=".6"/><path d="M-100 78 Q-60 50 -20 60 Q20 46 60 62 Q86 56 100 64 V110 H-100z" fill="#fff" stroke="#c9d8ee" stroke-width="1.4"/>${[[-70, 0], [-40, 1.2], [-12, .5], [18, 2], [44, .9], [70, 1.6], [-56, 2.4], [32, 2.9]].map(([x, d], i) => `<circle class="hfl" cx="${x}" cy="-104" r="${i % 3 ? 2.4 : 3.2}" fill="#fff" stroke="#c9d8ee" stroke-width=".8" style="animation-delay:-${d}s"/>`).join('')}</g></g>`;
  D.open = async () => {
    const done = Y.has('c5d');
    W = done ? Object.assign({ indent: true }, Y.S.diary) : { step: 'top' };
    body = Y.sheet('我的日记本', `<div class="dy"><div class="dy-page"><div class="dy-top"></div><div class="dy-grid"></div></div><div class="dy-side"><p class="dy-ask"></p><button class="rp sm dy-rp" aria-label="再听一遍">${Y.SPK}</button><div class="dy-do"></div></div></div>`, 'diary' + (Y.view.k < .75 ? ' small' : ''));
    body.querySelector('.dy-rp').onclick = e => { e.stopPropagation(); const k = body.querySelector('.dy-ask').dataset.k; if (k) { Y.hush(); Y.say(k); } };
    drawPage();
    let busy = false;
    body.addEventListener('click', async e => {
      if (busy || done) return;
      const b = e.target.closest('button, .dy-c'); if (!b) return;
      if (b.dataset.v === 'cal' && W.step === 'top') { Y.sfx('page'); Object.assign(W, today()); drawPage(); b.classList.add('ok'); if (!W.wx) say('dy_date'); }
      if (b.dataset.wx && W.step === 'top') {
        if (b.dataset.wx !== '雪') { Y.sfx('soft'); b.classList.add('no'); say('dy_wx'); return; }
        Y.sfx('ding'); W.wx = '雪'; b.classList.add('ok'); drawPage();
      }
      if (W.step === 'top' && W.date && W.wx) { busy = true; body.classList.add('bz'); await say('dy_topok'); busy = false; body.classList.remove('bz'); return stepPick(); }
      if (b.dataset.ev && W.step === 'pick') { Y.sfx('tap'); W.ev = b.dataset.ev; return stepIndent(); }
      if (b.dataset.c != null && W.step === 'indent') {
        const c = +b.dataset.c; if (c >= COLS) return;
        if (c < 2) { Y.sfx('soft'); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 500); say('dy_in_no'); return; }
        if (c > 2) { Y.sfx('soft'); say('dy_in_far'); return; }
        busy = true; body.classList.add('bz'); Y.sfx('ding'); W.indent = true; drawPage(); body.querySelector('.dy-grid').classList.add('flow');
        const ev = EV.find(z => z.id === W.ev);
        side(''); await say('dy_in_ok'); await Y.sayGap(300, ...ev.s);
        busy = false; body.classList.remove('bz'); return stepFeel();
      }
      if (b.dataset.f && W.step === 'feel') { Y.sfx('ding'); W.f = b.dataset.f; drawPage(); busy = true; body.classList.add('bz'); await say(W.f); busy = false; body.classList.remove('bz'); return stepOwn(); }
      if (b.dataset.v === 'save' && W.step === 'own') { busy = true; body.classList.add('bz'); await save(); busy = false; body.classList.remove('bz'); }
    });
    body.addEventListener('input', e => { if (e.target.classList.contains('dy-in')) { W.own = e.target.value.trim().slice(0, 40).replace(/,/g, '，').replace(/\./g, '。').replace(/!/g, '！').replace(/\?/g, '？'); drawPage(); } });
    if (done) { side(''); body.querySelector('.dy-ask').textContent = '这是你写的日记。'; return; }
    stepTop();
  };
}
