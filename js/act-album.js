'use strict';
/* 拾字岛 · 回忆相册（第四章·第八单元的习作：写一件难忘的事）
   从自己在岛上真的做过的事里挑一件，把四张照片按“开头—经过—结果”排好，再写上当时的心情。
   还有一页“好句”：音乐会上挑出来的生动句子都收在这里（第七单元：积累喜欢的语句）。 */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL;
  const A = Y.album = {};

  /* 小照片：120×90 的小画 */
  const pic = inner => `<svg viewBox="-60 -45 120 90"><rect x="-60" y="-45" width="120" height="90" rx="8" fill="#fff8ec"/>${inner}</svg>`;
  const ch = (k, x, y, w, o) => (k === 'me' ? Y.me(w, o) : Y.chara(k, w, o)).replace('<svg ', `<svg x="${x}" y="${y}" `);
  const P = {
    boat1: () => pic(`<rect x="-60" y="10" width="120" height="35" fill="#9fdcf0"/>${ch('duck', -40, -40, 46)}<text x="20" y="-6" font-size="34" fill="#e2577f" font-weight="700">?</text>`),
    boat2: () => pic(`<rect x="-40" y="-34" width="80" height="68" rx="6" fill="#fffdf6" ${OL}/>${[0, 1, 2].map(i => `<path d="M-28 ${-16 + i * 18} h40" stroke="#c9b3a3" stroke-width="3"/><path d="M18 ${-18 + i * 18} l4 5 l8 -9" stroke="#3fae7a" stroke-width="3" fill="none"/>`).join('')}`),
    boat3: () => pic(`<rect x="-60" y="10" width="120" height="35" fill="#9fdcf0"/><g transform="translate(-36 6)"><path d="M0 0 V-40" stroke="#8a5a3a" stroke-width="4"/>${[...Array(6)].map((_, j) => `<path d="M0 -40 Q${-10 + j * 4} -30 ${-14 + j * 6} ${-6 + (j % 2) * 4}" stroke="#7fbf6a" stroke-width="2.2" fill="none"/>`).join('')}</g><g transform="translate(16 14)"><path d="M-26 0 H26 L18 10 H-18z" fill="#c98d5e" ${OL}/><path d="M0 0 V-40" stroke="#8a5a3a" stroke-width="3"/><path d="M2 -38 Q30 -20 2 -4z" fill="#7fb6ee" ${OL}/><path d="M8 -20 q4 -4 8 0 q-4 4 -8 0z M16 -20 l3 -3 v6z" fill="#fff"/></g>`),
    boat4: () => pic(`<g transform="translate(-30 -40) scale(.5)">${Y.itemIcon('shell').replace('<svg ', '<svg width="120" height="120" ')}</g>${ch('duck', 6, -40, 46)}`),
    bird1: () => pic(`${ch('shua', -54, -42, 46, { wear: { head: 'beret', hand: 'brush' } })}<rect x="4" y="-34" width="48" height="56" rx="4" fill="#fff" ${OL}/><text x="28" y="2" font-size="26" text-anchor="middle" fill="#c9b3c0">?</text>`),
    bird2: () => pic(`<ellipse cy="26" rx="56" ry="16" fill="#9fdcf0" ${OL}/>${ch('me', -30, -42, 44)}<text x="30" y="-14" font-size="18" fill="#8a7a9a">…</text>`),
    bird3: () => pic(`<g transform="translate(-6 0)"><ellipse rx="22" ry="14" fill="#2fb8c8" ${OL}/><circle cx="16" cy="-10" r="11" fill="#2fb8c8" ${OL}/><path d="M26 -10 l16 2 l-16 4z" fill="#3a3a4a"/><ellipse cx="4" cy="6" rx="14" ry="6" fill="#ff9a5a"/><circle cx="18" cy="-12" r="2" fill="${LINE}"/></g><circle cx="-34" cy="-14" r="18" fill="#e6f6ff" stroke="#c98d5e" stroke-width="4" opacity=".9"/><path d="M-46 -2 l-12 14" stroke="#c98d5e" stroke-width="5" stroke-linecap="round"/>`),
    bird4: () => pic(`<rect x="-44" y="-38" width="88" height="70" rx="4" fill="#fff" ${OL}/><g transform="translate(0 -2) scale(.8)"><ellipse rx="22" ry="14" fill="#2fb8c8" ${OL}/><circle cx="16" cy="-10" r="11" fill="#2fb8c8" ${OL}/><path d="M26 -10 l16 2 l-16 4z" fill="#3a3a4a"/><ellipse cx="4" cy="6" rx="14" ry="6" fill="#ff9a5a"/></g><path d="M40 30 l10 10" stroke="#c98d5e" stroke-width="4"/>`),
    play1: () => pic(`<path d="M-60 -45 H-40 V45 H-60z M40 -45 H60 V45 H40z" fill="#ff8fab"/>${ch('ding', -26, -42, 50)}<rect x="12" y="-14" width="22" height="28" rx="3" fill="#fff" ${OL}/>`),
    play2: () => pic(`<path d="M-30 -10 Q-40 20 -24 36 H24 Q40 20 30 -10z" fill="#a8805c" ${OL}/><ellipse cy="-10" rx="30" ry="8" fill="#7cc4e8" ${OL}/>${[[-8, -20], [6, -26], [14, -16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#bfeeff"/>`).join('')}<path d="M-6 -12 q6 -10 12 0" fill="#efe5ff" ${OL}/>`),
    play3: () => pic(`<path d="M-10 -10 Q-20 20 -4 36 H44 Q60 20 50 -10z" fill="#a8805c" ${OL}/><path d="M24 0 l8 10 l-6 8 l8 10" stroke="${LINE}" stroke-width="2.4" fill="none"/>${ch('me', -60, -40, 44)}<path d="M-16 -18 Q-18 -28 -8 -30 Q2 -32 4 -22 Q6 -14 -4 -14z" fill="#b8b8c8" ${OL}/>`),
    mus1: () => pic(`${ch('ding', -56, -42, 48)}<g transform="translate(24 6)"><rect x="-22" y="-6" width="44" height="26" rx="5" fill="#ffc2d8" ${OL}/><path d="M-22 -6 L-18 -20 H18 L22 -6z" fill="#ffe0ec" ${OL}/><path d="M-4 -30 v-10 l9 -3 v9" stroke="#6a4fc4" stroke-width="2.4" fill="none"/><circle cx="-6" cy="-30" r="3" fill="#6a4fc4"/><circle cx="3" cy="-34" r="3" fill="#6a4fc4"/></g>`),
    mus2: () => pic(`<rect x="-60" y="14" width="120" height="31" fill="#bfe8a8"/>${ch('me', -40, -42, 46)}${[[20, -26, '#7fc7f0'], [38, -6, '#ff8fab'], [12, 4, '#9be07f']].map(([x, y, c]) => `<g transform="translate(${x} ${y})"><path d="M0 0 v-12 l9 -3 v12" stroke="${c}" stroke-width="3" fill="none"/><circle cx="-2" cy="0" r="3.4" fill="${c}"/><circle cx="7" cy="-3" r="3.4" fill="${c}"/></g>`).join('')}`),
    mus3: () => pic(`${[['#cfeefc', '呼呼', -36], ['#ffe0ec', '叮咚', 0], ['#e6f6d6', '呱呱', 36]].map(([c, w, x], i) => `<g transform="translate(${x} 0) rotate(${(i - 1) * 6})"><rect x="-16" y="-22" width="32" height="44" rx="5" fill="${c}" ${OL}/><text y="5" text-anchor="middle" font-size="11" class="ptg" fill="#6b4650">${w}</text></g>`).join('')}`),
    mus4: () => pic(`<g transform="translate(-34 -38) scale(.56)">${Y.itemIcon('note').replace('<svg ', '<svg width="120" height="120" ')}</g>${[[-44, -30], [40, -32], [30, 20], [-40, 24]].map(([x, y]) => `<path transform="translate(${x} ${y}) scale(.7)" d="M0 -10 L3 -3 L10 -3 L4 2 L6 10 L0 5 L-6 10 L-4 2 L-10 -3 L-3 -3z" fill="#ffd166" ${OL}/>`).join('')}`),
    play4: () => pic(`${[[-40, -20], [0, -30], [40, -18], [-20, 10], [24, 12]].map(([x, y]) => `<path transform="translate(${x} ${y}) scale(.8)" d="M0 -10 L3 -3 L10 -3 L4 2 L6 10 L0 5 L-6 10 L-4 2 L-10 -3 L-3 -3z" fill="#ffd166" ${OL}/>`).join('')}<path d="M-50 40 q10 -20 20 0 M-10 40 q10 -20 20 0 M30 40 q10 -20 20 0" stroke="#e2577f" stroke-width="4" fill="none"/>`)
  };
  /* 每件事：四张照片（按顺序）、照片下面的话、三种心情 */
  const MEM = {
    boat: { t: '帮嘎嘎婶找小船', need: () => Y.has('boat'), cards: [['boat1', 'ab_boat1'], ['boat2', 'ab_boat2'], ['boat3', 'ab_boat3'], ['boat4', 'ab_boat4']], feel: ['ab_fb1', 'ab_fb2', 'ab_fb3'], mix: [2, 0, 3, 1] },
    bird: { t: '看清一只翠鸟', need: () => Y.has('u5'), cards: [['bird1', 'ab_bird1'], ['bird2', 'ab_bird2'], ['bird3', 'ab_bird3'], ['bird4', 'ab_bird4']], feel: ['ab_fi1', 'ab_fi2', 'ab_fi3'], mix: [3, 1, 0, 2] },
    mus: { t: '开大自然音乐会', need: () => Y.has('u7s'), cards: [['mus1', 'ab_mus1'], ['mus2', 'ab_mus2'], ['mus3', 'ab_mus3'], ['mus4', 'ab_mus4']], feel: ['ab_fm1', 'ab_fm2', 'ab_fm3'], mix: [1, 3, 0, 2] },
    play: { t: '演小戏《司马光》', need: () => Y.has('u8s'), cards: [['play1', 'ab_play1'], ['play2', 'ab_play2'], ['play3', 'ab_play3'], ['play4', 'ab_play4']], feel: ['ab_fp1', 'ab_fp2', 'ab_fp3'], mix: [1, 3, 0, 2] }
  };
  const SLOT = ['开头', '经过', '经过', '结果'];
  const album = () => Y.S.album || (Y.S.album = {});

  /* 小屋墙上的照片绳（点它打开相册） */
  A.wall = () => `<g class="hit albw" data-h="album"><g transform="translate(700 52)"><path d="M-70 0 Q0 22 70 0" stroke="#c98d5e" stroke-width="2.4" fill="none"/>${[-48, -2, 44].map((x, i) => `<g transform="translate(${x} ${8 + (i === 1 ? 8 : 2)}) rotate(${(i - 1) * 8})"><rect x="-17" y="0" width="34" height="40" rx="2" fill="#fff" ${OL}/><rect x="-13" y="4" width="26" height="24" fill="${['#ffd6e2', '#d6ecff', '#fff0b8'][i]}"/><circle cx="${-4 + i * 4}" cy="14" r="5" fill="${['#ff8fab', '#7fb6ee', '#ffd166'][i]}"/><rect x="-4" y="-4" width="8" height="8" rx="2" fill="#ffb3c7"/></g>`).join('')}<rect x="-80" y="-10" width="160" height="70" fill="transparent"/></g></g>`;
  A.go = { at: [560, 470] };

  /* ───────── 打开相册 ───────── */
  let body, tab = 'mem';
  A.open = () => {
    body = Y.sheet('回忆相册', '', 'album');
    tab = 'mem'; draw();
    Y.say(Object.keys(album()).length ? 'ab_back' : 'ab_in');
    body.addEventListener('click', onClick);
    /* 自己写的那句只存在这台设备上，不念出来 */
    body.addEventListener('input', e => { if (W && e.target.classList.contains('ab-in')) W.own = e.target.value; });
  };
  const draw = () => {
    const done = album();
    const tabs = `<div class="ab-tabs"><button class="${tab === 'mem' ? 'on' : ''}" data-tab="mem">难忘的事</button><button class="${tab === 'good' ? 'on' : ''}" data-tab="good">好句</button></div>`;
    if (tab === 'good') {
      const g = Y.S.goods || [];
      body.innerHTML = tabs + (g.length ? `<div class="ab-goods">${g.map(k => `<button class="ab-good" data-say="${k}"><span>❝</span><em>${Y.T(k)}</em><i class="rp sm" aria-hidden="true">${Y.SPK}</i></button>`).join('')}</div>` : `<p class="ab-empty">${Y.T('ab_nogood')}</p>`);
      return;
    }
    const pages = Object.keys(MEM).filter(id => done[id]);
    const can = Object.keys(MEM).filter(id => MEM[id].need() && !done[id]);
    const pg = `<div class="ab-pages">${pages.map(id => page(id)).join('')}</div>`;
    /* 还能写的事放在最上面，孩子一打开就看得到 */
    body.innerHTML = tabs + (can.length ? `<div class="ab-new"><p>${Y.T('ab_pick')}</p><div class="ab-picks">${can.map(id => `<button class="pill" data-mem="${id}">${MEM[id].t}</button>`).join('')}</div></div>` : '') + pg + (!can.length && !pages.length ? `<p class="ab-empty">${Y.T('ab_none')}</p>` : '');
  };
  const page = id => {
    const M = MEM[id], p = album()[id];
    return `<div class="ab-page"><h4>${M.t}</h4><div class="ab-row">${M.cards.map(([c, k], i) => `<figure><div class="ab-pic">${P[c]()}</div><figcaption><b>${SLOT[i]}</b>${Y.T(k)}</figcaption></figure>`).join('')}</div><p class="ab-feel">${Y.T(p.feel)}</p>${p.own ? `<p class="ab-own">${Y.esc(p.own)}</p>` : ''}</div>`;
  };
  /* 写一页：先排照片，再挑心情 */
  let W = null;
  const write = id => { W = { id, order: [], phase: 'order' }; drawWrite(); Y.say('ab_order'); };
  const drawWrite = () => {
    const M = MEM[W.id];
    const slots = SLOT.map((s, i) => { const c = W.order[i]; return `<div class="ab-slot${c != null ? ' full' : ''}${c != null && i < (W.kept || 0) ? ' ok' : ''}"><b>${s}</b>${c != null ? `<div class="ab-pic">${P[M.cards[c][0]]()}</div><small>${Y.T(M.cards[c][1])}</small>` : '<i>？</i>'}</div>`; }).join('');
    const left = M.mix.filter(i => !W.order.includes(i));
    body.innerHTML = `<h4 class="ab-h">${M.t}</h4><div class="ab-slots">${slots}</div>` +
      (W.phase === 'order' ? `<p class="ab-ask${W.hint ? ' hint' : ''}">${Y.T(W.hint || 'ab_order')}</p><div class="ab-cards">${left.map(i => `<button class="ab-card" data-c="${i}"><div class="ab-pic">${P[M.cards[i][0]]()}</div><small>${Y.T(M.cards[i][1])}</small></button>`).join('')}</div>${W.order.length ? '<button class="pill alt sm" data-v="undo">退回一张</button>' : ''}`
        : `<p class="ab-ask">${Y.T('ab_ok')}</p><div class="ab-feels">${M.feel.map(k => `<button class="pill${W.feel === k ? ' on' : ''}" data-f="${k}">${Y.T(k)}</button>`).join('')}</div>` +
          (W.feel ? `<p class="ab-ask">${Y.T('ab_more')}</p><input class="rd-in ab-in" maxlength="40" placeholder="我还想写一句（可以不写）" value="${Y.esc(W.own || '')}"><button class="pill big" data-v="keep">放进相册</button>` : ''));
    const low = body.querySelector('.ab-cards, .ab-feels');
    if (low && document.querySelector('.small')) low.scrollIntoView({ block: 'nearest' });
  };
  let busy = false;
  const setB = v => { busy = v; if (body) body.classList.toggle('busy', v); };
  const onClick = async e => {
    const b = e.target.closest('button'); if (!b || busy) return;
    Y.sfx('tap');
    if (b.dataset.tab) { tab = b.dataset.tab; W = null; draw(); if (tab === 'good') Y.say((Y.S.goods || []).length ? 'ab_goods' : 'ab_nogood'); return; }
    if (b.dataset.say) { Y.say(b.dataset.say); return; }
    if (b.dataset.mem) { write(b.dataset.mem); return; }
    if (!W) return;
    if (b.dataset.v === 'undo') { W.order.pop(); drawWrite(); return; }
    if (b.dataset.c != null) {
      const i = +b.dataset.c, M = MEM[W.id];
      W.order.push(i); drawWrite();
      /* 前三张念着就能接着点（新的一句会打断旧的）；第四张念完再看顺序 */
      if (W.order.length < 4) { Y.say(M.cards[i][1]); return; }
      setB(true); await Y.say(M.cards[i][1]); setB(false);
      if (W.order.join() !== '0,1,2,3') {
        /* 排对的留着，只把第一张放错的和它后面的退回去 */
        const bad = W.order.findIndex((c, j) => c !== j);
        setB(true); Y.sfx('soft');
        body.querySelectorAll('.ab-slot').forEach((s, j) => s.classList.toggle('back', j >= bad));
        const hk = ['ab_x0', 'ab_x1', 'ab_x2', 'ab_x2'][bad], ask = body.querySelector('.ab-ask'); if (ask) { ask.innerHTML = Y.T(hk); ask.classList.add('hint'); }
        await Y.say(hk);
        W.order = W.order.slice(0, bad); W.hint = hk; W.kept = bad; drawWrite(); setB(false); return;
      }
      W.phase = 'feel'; W.kept = 4; Y.sfx('pop'); drawWrite(); Y.say('ab_ok'); return;
    }
    if (b.dataset.f) {
      W.feel = b.dataset.f; drawWrite();
      const inp = body.querySelector('.ab-in'); if (inp) inp.scrollIntoView({ block: 'nearest' });
      Y.say(b.dataset.f, 'ab_more'); return;
    }
    if (b.dataset.v === 'keep' && W.feel) {
      const own = (body.querySelector('.ab-in') || {}).value || '';
      album()[W.id] = own.trim() ? { feel: W.feel, own: own.trim().slice(0, 40) } : { feel: W.feel }; Y.save();
      const first = !Y.has('u8w'); Y.set('u8w');
      W = null; tab = 'mem'; draw(); Y.sfx('win');
      await Y.say('ab_done');
      if (first) { Y.closeSheet(); await Y.reward({ icon: '<span class="chn"><b>📖</b></span>', title: '回忆相册多了一页！', where: '你按顺序把一件难忘的事写清楚了，还写上了心情。相册在小屋墙上的照片绳那里。', next: Y.story.nextText(), ok: '好的' }); }
    }
  };
}
