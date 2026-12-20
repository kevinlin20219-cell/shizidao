'use strict';
/* 拾字岛 · 第五章：冬日集市的四个摊子
   暖心小铺（听量词递东西）、旧书摊（三把钥匙理解难懂的词）、冰糖葫芦车（给“胡”配偏旁）、雪人乐园（反义词） */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL, F = Y.fair;
  const small = () => Y.view.k < .75;
  const sheet = (title, html, cls) => { const b = Y.sheet(title, html, cls + (small() ? ' small' : '')); return b; };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const done = async (flag, icon, title, where) => {
    Y.set(flag);
    Y.closeSheet();
    await Y.reward({ icon, title, where, next: F.allStalls() ? '集市的四个摊子都帮完啦！' : '集市上还有别的摊子需要帮忙，回集市看看吧。', ok: '好的' });
    F.check();
  };

  /* ───────── 暖心小铺：客人说“一顶”“一条”……递对东西 ───────── */
  const IT = {
    hat: ['帽子', `<path d="M-17 7 Q-17 -14 0 -15 Q17 -14 17 7z" fill="#8fd3ff" ${OL}/><path d="M-9 -9 Q-8 0 -9 6 M0 -13 V6 M9 -9 Q8 0 9 6" stroke="#5fa2de" stroke-width="1.6" fill="none"/><rect x="-20" y="3" width="40" height="9" rx="4.5" fill="#fff" ${OL}/><circle cy="-17" r="5.4" fill="#fff" ${OL}/>`],
    scarf: ['围巾', `<path d="M-19 -9 Q0 2 19 -9 L19 2 Q0 13 -19 2z" fill="#ff6b6b" ${OL}/><path d="M5 5 l4 19 l9 -2 l-4 -17z" fill="#ff6b6b" ${OL}/><path d="M-12 -3 v7 M-4 0 v7 M6 9 l1 5 M10 8 l1 5" stroke="#fff" stroke-width="2"/>`],
    glove: ['手套', [-9, 9].map((x, i) => `<g transform="translate(${x} 0) rotate(${i ? 10 : -10}) scale(${i ? -1 : 1} 1)"><path d="M-6 13 V-3 Q-6 -12 1 -12 Q8 -12 8 -3 V13z" fill="#ffd166" ${OL}/><ellipse cx="-7" cy="1" rx="3.6" ry="5.4" fill="#ffd166" ${OL}/><rect x="-7" y="10" width="16" height="6" rx="2.5" fill="#fff" ${OL}/></g>`).join('')],
    lamp: ['灯笼', `<path d="M0 -22 V-15" stroke="${LINE}" stroke-width="1.6"/><rect x="-7" y="-16" width="14" height="5" rx="2" fill="#ffd166" ${OL}/><ellipse rx="16" ry="14" fill="#ff7a8a" ${OL}/><path d="M0 -12 V12 M-8 -10 Q-12 0 -8 10 M8 -10 Q12 0 8 10" stroke="#00000022" stroke-width="1.3" fill="none"/><rect x="-7" y="11" width="14" height="5" rx="2" fill="#ffd166" ${OL}/><path d="M-3 16 V23 M0 16 V24 M3 16 V23" stroke="#ff6f96" stroke-width="1.6"/>`],
    cup: ['热可可', `<path d="M-14 -8 H12 L10 16 H-12z" fill="#fff" ${OL}/><path d="M12 -3 Q22 -3 21 5 Q20 12 11 11" fill="none" stroke="${LINE}" stroke-width="2.4"/><ellipse cx="-1" cy="-8" rx="13" ry="3.4" fill="#a0613e" ${OL}/><circle cx="-4" cy="-10" r="3" fill="#fff" ${OL}/><path d="M-6 -16 q-3 -5 0 -9 M2 -16 q-3 -5 0 -9" stroke="#c9b8c4" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-9 2 h14" stroke="#ff8fab" stroke-width="3"/>`],
    umb: ['雨伞', `<path d="M-20 0 Q-20 -18 0 -19 Q20 -18 20 0 Q15 -4 10 0 Q5 -4 0 0 Q-5 -4 -10 0 Q-15 -4 -20 0z" fill="#c9a8ff" ${OL}/><path d="M0 -19 V15 Q0 21 -6 19" fill="none" stroke="${LINE}" stroke-width="2.4" stroke-linecap="round"/>`]
  };
  /* 客人：[谁, 要什么, 量词, 说的话, 递对了, 递错了] */
  const CUS = [['ding', 'hat', '顶', 'lc_1', 'lc_ok1', 'lc_x1'], ['lan', 'scarf', '条', 'lc_2', 'lc_ok2', 'lc_x2'], ['shua', 'glove', '双', 'lc_3', 'lc_ok3', 'lc_x3'], ['owl', 'lamp', '盏', 'lc_4', 'lc_ok4', 'lc_x4'], ['mianmian', 'cup', '杯', 'lc_5', 'lc_ok5', 'lc_x5']];
  F.shelfArt = () => ['hat', 'scarf', 'glove', 'lamp', 'cup', 'umb'].map((k, i) => `<g transform="translate(${-72 + (i % 3) * 72} ${i < 3 ? -136 : -84}) scale(.9)">${IT[k][1]}</g>`).join('');
  const wearOf = k => Y.map.FOLK[k] && Y.map.FOLK[k].wear ? { wear: Y.map.FOLK[k].wear } : null;
  const openShop = async () => {
    const body = sheet('嘎嘎婶的暖心小铺', `<div class="fs"><div class="fs-cus"><div class="fs-who"></div><div class="fs-bub"><p></p><button class="rp sm" aria-label="再听一遍">${Y.SPK}</button></div><div class="fs-dots"></div></div>
<div class="fs-right"><p class="fs-say"></p><div class="fs-shelf">${Object.keys(IT).map(k => `<button class="fs-it" data-it="${k}"><svg viewBox="-26 -26 52 52">${IT[k][1]}</svg><span>${IT[k][0]}</span></button>`).join('')}</div></div></div>`, 'shop');
    let ci = CUS.findIndex((_, i) => !Y.has('lc' + (i + 1))), busy = false;
    const show = () => {
      const c = CUS[ci];
      body.querySelector('.fs-who').innerHTML = Y.chara(c[0], 120, wearOf(c[0]));
      body.querySelector('.fs-bub p').innerHTML = `<small>${Y.P[c[0]].nm}：</small>` + Y.T(c[3]).replace(c[2], `<b data-k="m">${c[2]}</b>`);
      body.querySelector('.fs-dots').innerHTML = CUS.map((_, i) => `<i class="${Y.has('lc' + (i + 1)) ? 'ok' : i === ci ? 'now' : ''}"></i>`).join('');
      body.querySelector('.fs-say').innerHTML = '';
      const w = body.querySelector('.fs-who'); w.classList.remove('in'); void w.offsetWidth; w.classList.add('in');
      Y.say(c[3]);
    };
    body.querySelector('.fs-bub .rp').onclick = e => { e.stopPropagation(); if (ci >= 0) Y.say(CUS[ci][3]); };
    body.querySelector('.fs-shelf').addEventListener('click', async e => {
      const b = e.target.closest('[data-it]'); if (!b || busy || ci < 0) return;
      const c = CUS[ci];
      if (b.dataset.it !== c[1]) { Y.sfx('soft'); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); Y.lit(body, 'm'); body.querySelector('.fs-say').innerHTML = Y.T(c[5]); Y.hush(); Y.say(c[5]); return; }
      busy = true; body.classList.add('bz'); Y.hush(); Y.sfx('ding'); Y.set('lc' + (ci + 1));
      b.classList.add('give');
      Y.fly(b.querySelector('svg'), body.querySelector('.fs-who'), b.querySelector('svg').outerHTML, { end: .7, fade: true });
      body.querySelector('.fs-say').innerHTML = `<span class="fs-ok">一<b>${c[2]}</b>${IT[c[1]][0]}</span>`;
      const w = body.querySelector('.fs-who'); w.classList.remove('happy'); void w.offsetWidth; w.classList.add('happy');
      await Y.say(c[4]);
      await wait(500);
      b.classList.remove('give');
      ci = CUS.findIndex((_, i) => !Y.has('lc' + (i + 1)));
      busy = false; body.classList.remove('bz');
      if (ci < 0) { await Y.talk('duck', 'lc_end1'); await Y.talk('duck', 'lc_end2'); Y.addTo('items', 'beanie'); return done('c5lc', Y.itemIcon('beanie'), '嘎嘎婶送你一顶毛线帽！', '已经放进衣橱里。'); }
      show();
    });
    if (ci < 0) { body.querySelector('.fs-dots').innerHTML = CUS.map(() => '<i class="ok"></i>').join(''); body.querySelector('.fs-who').innerHTML = Y.chara('duck', 120); body.querySelector('.fs-bub p').innerHTML = Y.T('lc_end1'); Y.say('lc_end1'); body.querySelector('.fs-bub .rp').onclick = e => { e.stopPropagation(); Y.say('lc_end1'); }; return; }
    if (!Y.has('lc_seen')) { Y.set('lc_seen'); body.querySelector('.fs-who').innerHTML = Y.chara('duck', 120); body.querySelector('.fs-bub p').innerHTML = Y.T('lc_in'); await Y.say('lc_in'); }
    show();
  };

  /* ───────── 旧书摊：三把钥匙 ───────── */
  const KEYS = [['pic', '看插图'], ['ctx', '联系上下文'], ['life', '联系生活经验']];
  const KICON = {
    pic: `<rect x="-14" y="-11" width="28" height="22" rx="4" fill="#fff" ${OL}/><path d="M-11 8 L-3 -1 L3 5 L7 1 L11 8z" fill="#9be5b4"/><circle cx="6" cy="-4" r="3" fill="#ffd166"/>`,
    ctx: `<rect x="-13" y="-14" width="26" height="28" rx="4" fill="#fff" ${OL}/><path d="M-8 -7 H8 M-8 -1 H8 M-8 5 H3" stroke="#c9a8ff" stroke-width="2.6" stroke-linecap="round"/>`,
    life: `<circle r="13" fill="#fff" ${OL}/><path d="M0 7 C-10 0 -8 -7 -3 -7 C-1 -7 0 -5 0 -4 C0 -5 1 -7 3 -7 C8 -7 10 0 0 7z" fill="#ff8fab"/>`
  };
  const keyArt = k => `<svg viewBox="-34 -18 68 36"><path d="M8 -3 H30 V3 H26 V9 H21 V3 H8z" fill="#ffd166" ${OL}/><circle cx="-10" r="16" fill="#ffd166" ${OL}/><g transform="translate(-10 0) scale(.62)">${KICON[k]}</g></svg>`;
  const pic = i => {
    const sky = `<rect width="300" height="170" rx="10" fill="#eaf4ff"/><path d="M0 120 Q150 104 300 120 V170 H0z" fill="#fff"/>`;
    if (i === 0) return sky + `${Y.tree(70, 124, .62, 'gtree')}<path d="M110 132 Q150 112 196 132 Q150 142 110 132z" fill="#e3a061" ${OL}/>${[[124, 128], [146, 120], [170, 126], [186, 131]].map(([x, y], j) => `<g transform="translate(${x} ${y}) rotate(${j * 50}) scale(.34)">${Y.LEAF(20)}</g>`).join('')}
<g data-hit="ok" style="cursor:pointer"><ellipse cx="152" cy="118" rx="24" ry="16" fill="#9a6b4a" ${OL}/>${[...Array(9)].map((_, j) => `<path d="M${132 + j * 5} ${110 - Math.sin(j / 8 * Math.PI) * 9} l-3 -8 l6 3z" fill="#6e4a33"/>`).join('')}<ellipse cx="167" cy="122" rx="6" ry="5" fill="#e9c6a6" ${OL}/><path d="M166 121 q2 2 4 0" stroke="${LINE}" stroke-width="1.2" fill="none"/><path d="M140 102 q4 -3 8 0" stroke="#fff" stroke-width="1.4" fill="none"/><rect x="120" y="96" width="66" height="44" fill="transparent"/></g>
<g data-hit="bird" style="cursor:pointer"><path d="M236 132 V108" stroke="#a06a44" stroke-width="3"/><ellipse cx="242" cy="98" rx="13" ry="11" fill="#8fd3ff" ${OL}/><circle cx="249" cy="94" r="2" fill="${LINE}"/><path d="M254 97 l7 2 l-7 2z" fill="#ffb057"/><path d="M238 108 v8 M244 108 v8" stroke="#ffb057" stroke-width="2"/><rect x="222" y="82" width="44" height="40" fill="transparent"/></g>`;
    if (i === 1) return sky + `<path d="M136 64 Q160 54 182 40" stroke="${LINE}" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M136 64 Q160 54 182 40" stroke="#c98d5e" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M162 50 q14 -4 22 -2" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M70 168 Q74 90 64 20 H140 Q128 90 134 168z" fill="url(#gwood)" ${OL}/><path d="M76 160 Q80 96 72 30" stroke="#f0c896" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/><path d="M86 150 q-4 -20 2 -40 M124 146 q4 -18 -2 -36 M92 44 q6 -8 14 -4 M120 112 q-6 -6 -12 -2 M110 132 q5 -9 0 -18" stroke="#a8744c" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/><ellipse cx="102" cy="78" rx="18" ry="22" fill="#5a3a2a" ${OL}/><path d="M60 22 Q100 4 144 22 Q120 30 100 24 Q80 30 60 22z" fill="#fff" stroke="#d6e4f6" stroke-width="1"/>${Y.chara ? `<g transform="translate(176 66)">${Y.chara('squ', 70)}</g>` : ''}<g transform="translate(250 140)"><ellipse rx="9" ry="7" fill="#b07b52" ${OL}/><path d="M-8 -4 q8 -8 16 0" fill="#7a4a2a"/></g>`;
    return `<rect width="300" height="170" rx="10" fill="#fff1e6"/><rect x="0" y="118" width="300" height="52" fill="#f4cf9e"/><rect x="196" y="26" width="80" height="64" rx="8" fill="#d8f2ff" ${OL}/><path d="M236 26 V90 M196 58 H276" stroke="#fff" stroke-width="5"/>${[[214, 40], [258, 70], [230, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff"/>`).join('')}
<g transform="translate(24 30)">${Y.chara('bear', 74, { wear: { head: 'wreath', neck: 'shell' } })}</g><g transform="translate(112 54)">${Y.chara('tangdou', 62, { wear: { neck: 'scarf' } })}</g><g><rect x="70" y="104" width="54" height="8" rx="3" fill="url(#gwood)" ${OL}/><path d="M77 112 V140 M117 112 V140" stroke="${LINE}" stroke-width="6" stroke-linecap="round"/><path d="M77 112 V140 M117 112 V140" stroke="#d6a06c" stroke-width="3.4" stroke-linecap="round"/></g><g transform="translate(97 96)"><path d="M-14 0 Q0 16 14 0z" fill="#fff" ${OL}/><path d="M-6 -6 q-2 -6 0 -10 M2 -6 q-2 -6 0 -10" stroke="#c9b8c4" stroke-width="2" fill="none"/></g>`;
  };
  /* 每一页：文字（按句子分开）、要弄懂的词、该用哪把钥匙、钥匙不对时说什么 */
  const PG = [
    { t: 'kz_t1', s: ['下雪了。', '树下的落叶堆里，小刺猬<b>蜷成一团</b>，睡得正香。'], ask: 'kz_a1', key: 'pic', no: { ctx: 'kz_w1c', life: 'kz_w1l' }, go: 'kz_g1', m: 'kz_m1', jar: 'quan' },
    { t: 'kz_t2', s: ['小松鼠的树洞里，松果堆得<b>满满当当</b>的。', '它数了又数，足足有一百颗！', '洞里连一点儿空地方也没有了。'], ask: 'kz_a2', key: 'ctx', no: { pic: 'kz_w2p', life: 'kz_w2l' }, go: 'kz_g2', m: 'kz_m2', jar: 'mmdd' },
    { t: 'kz_t3', s: ['小熊在雪地里玩了一下午，回到家，手指都<b>冻僵</b>了。', '熊妈妈笑着端来一碗热汤。'], ask: 'kz_a3', key: 'life', no: { pic: 'kz_w3p', ctx: 'kz_w3c' }, go: 'kz_q3', m: 'kz_m3', jar: 'dongjiang' }
  ];
  const openKeys = async () => {
    const body = sheet('熊伯伯的旧书摊', `<div class="kz"><div class="kz-book"><div class="kz-pic"></div><p class="kz-txt"></p><div class="kz-foot"><button class="rp sm kz-read" aria-label="读这一页">${Y.SPK}</button><span class="kz-pg"></span></div></div>
<div class="kz-side"><div class="kz-ask"><span class="kz-who">${Y.chara('mili', 90, { wear: { face: 'glasses' } })}</span><p></p></div><div class="kz-keys">${KEYS.map(([k, n]) => `<button class="kz-key" data-key="${k}">${keyArt(k)}<span>${n}</span></button>`).join('')}</div><div class="kz-act"></div><button class="pill sm kz-next" hidden>下一页</button></div></div>`, 'keys');
    let pi = PG.findIndex((_, i) => !Y.has('kz' + (i + 1))), st = 'key', busy = false;
    const say = (k, html) => { body.querySelector('.kz-ask p').innerHTML = html || Y.T(k); Y.hush(); return Y.say(k); };
    const draw = () => {
      const p = PG[pi];
      body.querySelector('.kz-pic').innerHTML = `<svg viewBox="0 0 300 170">${pic(pi)}</svg>`;
      body.querySelector('.kz-txt').innerHTML = p.s.map((s, j) => `<span data-s="${j}">${s}</span>`).join('');
      body.querySelector('.kz-pg').textContent = `第 ${pi + 1} 页 / 共 3 页`;
      body.querySelector('.kz-act').innerHTML = '';
      body.querySelector('.kz-next').hidden = true;
      body.querySelectorAll('.kz-key').forEach(b => { b.className = 'kz-key'; b.disabled = false; });
      body.querySelector('.kz-keys').classList.remove('chosen');
      body.querySelector('.kz-book').className = 'kz-book';
      st = 'key';
    };
    const finishPage = async () => {
      const p = PG[pi];
      st = 'done'; Y.sfx('win'); Y.set('kz' + (pi + 1));
      body.querySelector('.kz-txt b').classList.add('open');
      await say(p.m);
      Y.story.jar(p.jar);
      if (PG.every((_, i) => Y.has('kz' + (i + 1)))) {
        await wait(400);
        await Y.talk('mili', 'kz_end1'); await Y.talk('bear', 'kz_end2');
        Y.addTo('items', 'keyn');
        return done('c5kz', Y.itemIcon('keyn'), '熊伯伯送你一条钥匙项链！', '已经放进衣橱里。“蜷成一团”“满满当当”“冻僵”也收进了词语罐。');
      }
      body.querySelector('.kz-next').hidden = false;
    };
    body.querySelector('.kz-read').onclick = e => { e.stopPropagation(); Y.hush(); Y.say(PG[pi].t); };
    body.addEventListener('click', async e => {
      if (busy) return;
      const p = PG[pi];
      if (e.target.closest('.kz-next')) { Y.sfx('page'); pi = PG.findIndex((_, i) => !Y.has('kz' + (i + 1))); draw(); say(PG[pi].ask); return; }
      const kb = e.target.closest('[data-key]');
      if (kb && st === 'key') {
        const k = kb.dataset.key;
        if (k !== p.key) { Y.sfx('soft'); kb.classList.add('no'); kb.disabled = true; say(p.no[k]); return; }
        Y.sfx('ding'); kb.classList.add('on'); body.querySelectorAll('.kz-key').forEach(b => { if (b !== kb) b.disabled = true; });
        st = 'act'; body.querySelector('.kz-keys').classList.add('chosen');
        if (p.key === 'pic') { body.querySelector('.kz-book').classList.add('zoom'); say(p.go); }
        if (p.key === 'ctx') { body.querySelector('.kz-txt').classList.add('pick'); say(p.go); }
        if (p.key === 'life') {
          body.querySelector('.kz-act').innerHTML = `<p class="kz-q">${Y.T('kz_q3')}</p><div class="kz-opts"><button class="lt-card" data-o="a">${Y.T('kz_o3a')}</button><button class="lt-card" data-o="b">${Y.T('kz_o3b')}</button></div>`;
          say('kz_q3', Y.T('kz_a3'));
          const ka = body.querySelector('.kz-act'); setTimeout(() => ka.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 80);
        }
        return;
      }
      if (st !== 'act') return;
      const h = e.target.closest('[data-hit]');
      if (h && p.key === 'pic') { if (h.dataset.hit === 'ok') { body.querySelector('.kz-book').classList.remove('zoom'); return finishPage(); } Y.sfx('soft'); say('kz_p1x'); return; }
      const s = e.target.closest('[data-s]');
      if (s && p.key === 'ctx') {
        const j = +s.dataset.s;
        if (j === 2) { s.classList.add('ok'); body.querySelector('.kz-txt').classList.remove('pick'); return finishPage(); }
        Y.sfx('soft'); s.classList.add('no'); setTimeout(() => s.classList.remove('no'), 500); say(j === 1 ? 'kz_c2a' : 'kz_c2b'); return;
      }
      const o = e.target.closest('[data-o]');
      if (o && p.key === 'life') {
        if (o.dataset.o === 'a') { o.classList.add('okc'); return finishPage(); }
        Y.sfx('soft'); o.classList.add('no'); say('kz_x3'); return;
      }
    });
    if (pi < 0) { pi = 2; draw(); body.querySelector('.kz-keys').hidden = true; say('kz_end1'); return; }
    draw();
    if (!Y.has('kz_seen')) { Y.set('kz_seen'); busy = true; body.classList.add('bz'); await say('kz_in'); await Y.talk('yeye', 'kz_in2'); busy = false; body.classList.remove('bz'); }
    say(PG[pi].ask);
  };

  /* ───────── 冰糖葫芦车：给“胡”配偏旁 ───────── */
  const RAD = [
    { id: 'shui', r: '氵', c: '湖', k: 'pz_shui', no: 'pz_no1', art: `<ellipse cx="0" cy="6" rx="26" ry="12" fill="#8fd3ff" ${OL}/><path d="M-16 6 q4 -3 8 0 t8 0 M2 10 q4 -3 8 0" stroke="#fff" stroke-width="2" fill="none"/><path d="M-22 -2 Q-10 -26 4 -8 Q14 -24 24 -2" fill="#9be5b4" ${OL}/>` },
    { id: 'chong', r: '虫', c: '蝴', k: 'pz_chong', no: 'pz_no2', art: `<path d="M0 0 C-10 -22 -28 -12 -20 0 C-28 12 -10 18 0 4 C10 18 28 12 20 0 C28 -12 10 -22 0 0z" fill="#ffb0c4" ${OL}/><circle cx="-12" cy="-8" r="3" fill="#fff"/><circle cx="12" cy="-8" r="3" fill="#fff"/><path d="M0 -10 V12" stroke="${LINE}" stroke-width="3" stroke-linecap="round"/><path d="M-1 -10 q-4 -8 -8 -9 M1 -10 q4 -8 8 -9" stroke="${LINE}" stroke-width="1.4" fill="none"/>` },
    { id: 'mi', r: '米', c: '糊', k: 'pz_mi', no: 'pz_no3', art: `<path d="M0 -26 L20 -4 L0 18 L-20 -4z" fill="#ffd166" ${OL}/><path d="M0 -26 V18 M-20 -4 H20" stroke="#c98d5e" stroke-width="2"/><path d="M0 -26 L20 -4 L0 -4z" fill="#ff8fab" opacity=".75"/><path d="M0 -4 L-20 -4 L0 18z" fill="#8fd3ff" opacity=".75"/><path d="M0 18 q-6 8 0 12 q6 4 0 10" stroke="${LINE}" stroke-width="1.6" fill="none"/><path d="M-3 25 l-5 -2 l2 5z M3 33 l5 -2 l-2 5z" fill="#ff6f96"/>` },
    { id: 'cao', r: '艹', c: '葫', k: 'pz_cao', art: `<path d="M0 -24 q8 -4 10 2" stroke="#7cbf6a" stroke-width="3" fill="none"/><circle cy="-10" r="9" fill="#ffc96b" ${OL}/><ellipse cy="10" rx="15" ry="14" fill="#ffb84d" ${OL}/><path d="M-6 -12 q-2 4 0 6" stroke="#fff" stroke-width="2" fill="none"/><path d="M-12 -22 q-10 -6 -14 4 q8 0 14 -4z" fill="#9be5b4" ${OL}/>` }
  ];
  const openHulu = async () => {
    const body = sheet('松果的冰糖葫芦车', `<div class="pz"><div class="pz-sign">冰糖<b class="pz-gap">${Y.has('c5hu') ? '葫' : '？'}</b>芦</div>
<div class="pz-mid"><div class="pz-rads">${RAD.map(o => `<button class="pz-rad" data-r="${o.id}">${o.r}</button>`).join('')}</div><div class="pz-pot"><svg viewBox="-80 -70 160 130"><ellipse cy="46" rx="70" ry="12" fill="url(#gsh)"/><path d="M-66 -12 H66 Q62 44 0 46 Q-62 44 -66 -12z" fill="#ffd9a8" ${OL}/><ellipse cy="-12" rx="66" ry="14" fill="#fff4dc" ${OL}/><path d="M-66 -4 h-10 M66 -4 h10" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/></svg><div class="pz-word"><i class="pz-l"></i><b>胡</b></div></div></div>
<div class="pz-lamps">${RAD.map(o => `<button class="pz-lamp" data-l="${o.id}"><svg viewBox="-32 -30 64 56">${o.art}</svg><b></b></button>`).join('')}</div><div class="pz-bub"><span class="pz-who">${Y.chara('squ', 80)}</span><p></p><button class="rp sm" aria-label="再听一遍">${Y.SPK}</button></div></div>`, 'hulu');
    let busy = false, asking = false, lastK = 'pz_in', pzGen = 0;
    const say = k => { lastK = k; body.querySelector('.pz-bub p').innerHTML = Y.T(k); Y.hush(); return Y.say(k); };
    const draw = () => RAD.forEach(o => { const l = body.querySelector(`[data-l="${o.id}"]`), on = Y.has('hu_' + o.id); l.classList.toggle('on', on); l.querySelector('b').textContent = on ? o.c : '？'; body.querySelector(`[data-r="${o.id}"]`).classList.toggle('used', on); });
    body.querySelector('.pz-bub .rp').onclick = e => { e.stopPropagation(); Y.hush(); Y.say(lastK); };
    body.addEventListener('click', async e => {
      if (busy) return;
      const r = e.target.closest('[data-r]');
      if (r && !asking) {
        const o = RAD.find(z => z.id === r.dataset.r), g = ++pzGen; busy = true; body.classList.add('bz'); Y.sfx('pop');
        const w = body.querySelector('.pz-word');
        w.querySelector('.pz-l').textContent = o.r; w.className = 'pz-word join' + (o.id === 'cao' ? ' top' : '');
        await wait(650);
        w.className = 'pz-word made'; w.querySelector('.pz-l').textContent = ''; w.querySelector('b').textContent = o.c;
        Y.set('hu_' + o.id); draw(); Y.sfx('ding');
        busy = false; body.classList.remove('bz'); /* 讲解的时候也能接着点下一个偏旁 */
        await say(o.k);
        if (g !== pzGen) return;
        w.className = 'pz-word'; w.querySelector('b').textContent = '胡';
        if (RAD.every(z => Y.has('hu_' + z.id)) && !Y.has('c5hu')) { asking = true; body.querySelector('.pz').classList.add('ask'); say('pz_ask'); }
        return;
      }
      const l = e.target.closest('[data-l]');
      if (l) {
        const o = RAD.find(z => z.id === l.dataset.l);
        if (!Y.has('hu_' + o.id)) { Y.sfx('soft'); say('pz_empty'); return; }
        if (!asking) { Y.sfx('tap'); say(o.k); return; }
        if (o.id !== 'cao') { Y.sfx('soft'); l.classList.remove('no'); void l.offsetWidth; l.classList.add('no'); say(o.no); return; }
        busy = true; body.classList.add('bz'); Y.sfx('win');
        const g = body.querySelector('.pz-gap'); g.textContent = '葫'; g.classList.add('ok');
        await say('pz_ok'); await say('pz_sum');
        Y.addTo('items', 'hulu');
        return done('c5hu', Y.itemIcon('hulu'), '松果送你一串冰糖葫芦！', '已经放进衣橱里，拿在手上甜甜的。');
      }
    });
    draw();
    if (Y.has('c5hu')) { say('pz_sum'); return; }
    if (RAD.every(z => Y.has('hu_' + z.id))) { asking = true; body.querySelector('.pz').classList.add('ask'); say('pz_ask'); return; }
    if (!Y.has('pz_seen')) { Y.set('pz_seen'); busy = true; body.classList.add('bz'); await say('pz_in'); await Y.talk('yeye', 'pz_in2'); busy = false; body.classList.remove('bz'); lastK = 'pz_in2'; body.querySelector('.pz-bub p').innerHTML = Y.T('pz_in2'); return; }
    say('pz_in2');
  };

  /* ───────── 雪人乐园：雪团弟弟和哥哥正好反过来 ───────── */
  /* [哪里, 名字, 和哥哥一样的词, 反过来的词, 念的台词, 先放哪个] */
  const ROWS = [['tall', '个子', '高', '矮', 'sn_p1', 0], ['fat', '身子', '胖', '瘦', 'sn_p2', 1], ['scarf', '围巾', '长', '短', 'sn_p3', 0], ['hat', '帽子', '黑', '白', 'sn_p4', 1], ['eye', '眼睛', '睁', '闭', 'sn_p5', 0]];
  const openSnow = async () => {
    const sn = Y.S.st.sn = Y.S.st.sn || {};
    const desc = Y.T('sn_desc').replace(/(高高|胖胖|长长|黑|睁)/g, (m, w) => `<b data-k="${{ 高高: 'tall', 胖胖: 'fat', 长长: 'scarf', 黑: 'hat', 睁: 'eye' }[w]}">${w}</b>`);
    const body = sheet('刷刷的雪人乐园', `<div class="sn"><div class="sn-l"><svg class="sn-pic" viewBox="0 0 400 300"></svg><p class="sn-desc">${desc}<button class="rp sm" aria-label="再听一遍">${Y.SPK}</button></p><div class="sn-bub"><span class="sn-who">${Y.chara('shua', 72, wearOf('shua'))}</span><p></p></div></div>
<div class="sn-r"><div class="sn-rows">${ROWS.map(([k, n, a, b, , f]) => `<div class="sn-row" data-row="${k}"><span>${n}</span>${(f ? [[b, 0], [a, 1]] : [[a, 1], [b, 0]]).map(([w, v]) => `<button data-v="${v}">${w}</button>`).join('')}</div>`).join('')}</div></div></div>`, 'snow');
    let busy = false;
    const say = k => { body.querySelector('.sn-bub p').innerHTML = Y.T(k); Y.hush(); return Y.say(k); };
    const draw = () => {
      const fin = Y.has('c5sn'), d = fin ? { tall: 0, fat: 0, scarf: 0, hat: 0, eye: 0 } : sn;
      body.querySelector('.sn-pic').innerHTML = `<rect width="400" height="300" rx="16" fill="#eef6ff"/><path d="M0 230 Q200 210 400 230 V300 H0z" fill="#fff"/>${F.snowman(F.BRO, 110, 262)}${F.snowman({ tall: d.tall, fat: d.fat, scarf: d.scarf, hat: d.hat, eye: d.eye }, 290, 262)}${[[110, '哥哥'], [290, '弟弟']].map(([x, t]) => `<g transform="translate(${x} 278)"><rect x="-44" y="-20" width="88" height="40" rx="20" fill="#fff" stroke="#c9dcef" stroke-width="2.4"/><text y="11" text-anchor="middle" font-size="32" fill="#6f6280" font-family="var(--fun)">${t}</text></g>`).join('')}`;
      ROWS.forEach(([k]) => body.querySelectorAll(`[data-row="${k}"] button`).forEach(b => { b.classList.toggle('on', (fin ? 0 : sn[k]) === +b.dataset.v); }));
      body.querySelectorAll('.sn-row').forEach(r => r.classList.toggle('ok', fin || sn[r.dataset.row] === 0));
    };
    body.querySelector('.sn-desc .rp').onclick = e => { e.stopPropagation(); Y.hush(); Y.say('sn_desc'); };
    body.querySelector('.sn-rows').addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b || busy || Y.has('c5sn')) return;
      const row = b.closest('[data-row]').dataset.row, v = +b.dataset.v, R = ROWS.find(r => r[0] === row);
      sn[row] = v; Y.save(); draw();
      if (v === 1) { Y.sfx('soft'); Y.lit(body, row); say('sn_same'); return; }
      Y.sfx('ding'); say(R[4]);
      if (ROWS.every(([k]) => sn[k] === 0)) {
        busy = true; body.classList.add('bz'); await wait(1400); Y.sfx('win');
        await say('sn_ok'); await say('sn_sum');
        Y.addTo('items', 'flake');
        return done('c5sn', Y.itemIcon('flake'), '刷刷送你一个雪花发卡！', '已经放进衣橱里。');
      }
    });
    draw();
    if (Y.has('c5sn')) { say('sn_sum'); return; }
    if (!Y.has('sn_seen')) { Y.set('sn_seen'); busy = true; body.classList.add('bz'); await say('sn_in'); await Y.say('sn_desc'); busy = false; body.classList.remove('bz'); }
    say('sn_go');
  };

  F.open = id => {
    if (id === 'shop') return openShop();
    if (id === 'keys') return openKeys();
    if (id === 'hulu') return openHulu();
    if (id === 'snow') return openSnow();
  };
}
