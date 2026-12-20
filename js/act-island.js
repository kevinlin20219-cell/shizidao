'use strict';
/* 拾字岛 · 第四章（第七单元·我与自然）小岛上的事：
   小剧场的叮叮、带着音乐盒找大自然的声音、三处小麻烦和给岛长的信（习作：我有一个想法） */
{
  const Y = window.Y, M = Y.map, LINE = Y.LINE, OL = Y.OL;
  const S1 = ` stroke="${LINE}" stroke-width="1.4" stroke-linejoin="round"`, S2 = ` stroke="${LINE}" stroke-width="2" stroke-linejoin="round"`;
  const I = Y.island = {};

  /* ───────── 新居民：叮叮（小羊，小剧场的小乐队长） ───────── */
  Y.P.ding = { sp: 'sheep', l: '#fdfbff', b: '#f1e9ff', d: '#c9b6ee', inn: '#ffc3d2', c1: '#fff0f6', c2: '#ffc2d8', c3: '#f08bb0', nm: '叮叮' };
  { const c = Y.P.ding; Y.DEFS += `<radialGradient id="f_ding" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="${c.l}"/><stop offset=".55" stop-color="${c.b}"/><stop offset="1" stop-color="${c.d}"/></radialGradient><radialGradient id="i_ding" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${c.inn}"/></radialGradient><linearGradient id="c_ding" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.c1}"/><stop offset="1" stop-color="${c.c2}"/></linearGradient>`; }

  /* ───────── 第四章的新东西：音符发夹、好主意徽章、小话筒 ───────── */
  Object.assign(Y.WEAR, {
    note: { slot: 'head', nm: '音符发夹', art: () => `<g transform="translate(84 22) rotate(14)"><path d="M-1 5 V-15 L12 -19 V1" fill="none" stroke="#6a4fc4" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M-1 -10 L12 -14" stroke="#6a4fc4" stroke-width="3"/><ellipse cx="-5" cy="6" rx="6" ry="4.6" fill="#a58cf4"${S1} transform="rotate(-22 -5 6)"/><ellipse cx="8" cy="2" rx="6" ry="4.6" fill="#a58cf4"${S1} transform="rotate(-22 8 2)"/><circle cx="-7" cy="4.6" r="1.6" fill="#fff" opacity=".8"/><circle cx="6" cy=".6" r="1.6" fill="#fff" opacity=".8"/></g>` },
    idea: { slot: 'neck', nm: '好主意徽章', art: () => `<path d="M52 101 L48 118 L56 115 L60 120 L58 103z" fill="#ff8fab"${S1}/><path d="M68 101 L72 118 L64 115 L60 120 L62 103z" fill="#ff6f96"${S1}/><circle cx="60" cy="113" r="9.5" fill="#fff3b0"${S2}/><path d="M57 117 h6 M57.5 119.5 h5" stroke="#c9a24a" stroke-width="1.6" stroke-linecap="round"/><path d="M60 106 q-4 0 -4 4 q0 2.4 2.2 4 h3.6 q2.2 -1.6 2.2 -4 q0 -4 -4 -4z" fill="#ffd84a" stroke="#d9a520" stroke-width="1.2"/><circle cx="58.6" cy="108.6" r="1.1" fill="#fff"/>` },
    mic: { slot: 'hand', nm: '小话筒', art: (r) => { const [x, y] = r ? [97, 80] : [94, 120]; return `<g transform="translate(${x} ${y}) rotate(-22)"><rect x="-3.2" y="2" width="6.4" height="18" rx="3.2" fill="#6b5a7a"${S1}/><rect x="-4.6" y="0" width="9.2" height="5" rx="2" fill="#ffd06a"${S1}/><circle cy="-6" r="8.5" fill="#d8dcef"${S2}/><path d="M-6 -9 h12 M-7 -5 h14 M-6 -1 h12" stroke="#9aa2c8" stroke-width="1.2"/><circle cx="-3" cy="-9" r="2" fill="#fff"/></g>`; } }
  });

  M.FOLK.ding = { k: 'ding', home: [782, 452], r: 6, w: 44, wear: { head: 'note', neck: 'bowtie' } };

  /* ───────── 大自然的声音：六个地方 ───────── */
  const SND = I.SND = [
    { id: 'sha', k: 'sd_sha', g: 'wind', x: 212, y: 372, w: '沙沙', fx: 'leaves' },
    { id: 'hu', k: 'sd_hu', g: 'wind', x: 872, y: 366, at: [850, 362], w: '呼呼', fx: 'windhu' },
    { id: 'hua', k: 'sd_hua', g: 'water', x: 430, y: 630, at: [420, 600], w: '哗哗', fx: 'wave' },
    { id: 'dong', k: 'sd_dong', g: 'water', x: 560, y: 560, w: '叮咚', fx: 'drip' },
    { id: 'ji', k: 'sd_ji', g: 'animal', x: 606, y: 336, w: '叽叽喳喳', fx: 'birds' },
    { id: 'gua', k: 'sd_gua', g: 'animal', x: 120, y: 500, w: '呱呱', fx: 'frog' }
  ];
  const JK = { sha: 'shasha', hu: 'huhu', hua: 'huahua', dong: 'dingdong', ji: 'jjzz', gua: 'guagua' };
  I.got = () => SND.filter(s => Y.has('sd_' + s.id)).length;
  I.allSounds = () => I.got() === SND.length;
  const NOTE = `<g class="snote"><circle r="15" fill="#fff" opacity=".92" stroke="#c7b4f4" stroke-width="2.5"/><path d="M-3 6 V-8 L6 -10 V3" fill="none" stroke="#7b5fd0" stroke-width="2.6" stroke-linejoin="round"/><ellipse cx="-5.6" cy="6.6" rx="3.6" ry="2.8" fill="#7b5fd0"/><ellipse cx="3.4" cy="3.6" rx="3.6" ry="2.8" fill="#7b5fd0"/></g>`;
  const sndArt = s => {
    let a = '';
    if (s.id === 'sha') a = `<ellipse cy="4" rx="26" ry="6" fill="url(#gsh)"/>${[[-14, -4, 20], [6, -10, -30], [16, 0, 60], [-4, -22, 120]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(.42)">${Y.LEAF(20)}</g>`).join('')}<path d="M-30 -30 q14 -8 26 0 t26 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>`;
    if (s.id === 'hu') a = `<ellipse cy="3" rx="18" ry="5" fill="url(#gsh)"/><rect x="-2.6" y="-62" width="5.2" height="64" rx="2.6" fill="url(#gwood)" ${OL}/><g class="sock"><path d="M2 -60 L40 -54 L38 -44 L2 -40z" fill="#ff8fab" ${OL}/><path d="M14 -58.4 V-41.8 M26 -56.4 V-43.6" stroke="#fff" stroke-width="4"/></g>`;
    if (s.id === 'hua') a = `<ellipse cy="2" rx="30" ry="7" fill="#fff" opacity=".55"/><path d="M-30 0 q8 -8 16 0 t16 0 t16 0 t16 0" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/>${Y.shell ? `<g transform="translate(-14 -6) scale(.55)">${Y.shell(0, 0, 1, '#ffd2df')}</g>` : ''}`;
    if (s.id === 'dong') a = `<ellipse cy="4" rx="32" ry="10" fill="url(#gsh)"/>${[[-26, -2], [-14, 8], [6, 10], [24, 4], [28, -8], [-24, -12]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="6" fill="url(#gstone)" ${OL}/>`).join('')}<ellipse cy="-2" rx="20" ry="8" fill="#8fd8f0" ${OL}/><ellipse cx="-6" cy="-4" rx="6" ry="2" fill="#fff" opacity=".7"/><g class="drop"><path d="M0 -34 q-5 7 0 10 q5 -3 0 -10z" fill="#bfeeff" ${OL}/></g>`;
    if (s.id === 'ji') a = `<ellipse cy="3" rx="16" ry="5" fill="url(#gsh)"/><rect x="-2.6" y="-50" width="5.2" height="52" rx="2.6" fill="url(#gwood)" ${OL}/><path d="M-18 -50 L0 -66 L18 -50z" fill="#ff9fb4" ${OL}/><rect x="-14" y="-50" width="28" height="22" rx="3" fill="#fff3d6" ${OL}/><circle cy="-40" r="5" fill="#8a5a3a"/>${[[-26, -60, 1], [24, -64, -1]].map(([x, y, f]) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><g class="bob2"><ellipse rx="8" ry="6.4" fill="#ffd166" ${OL}/><circle cx="5" cy="-4" r="4.6" fill="#ffd166" ${OL}/><circle cx="6.4" cy="-4.6" r="1.1" fill="${LINE}"/><path d="M9.4 -4 l3.4 1 l-3.4 1.2z" fill="#ff9a5a"/></g></g>`).join('')}`;
    if (s.id === 'gua') a = `<ellipse cy="0" rx="34" ry="12" fill="#8fd0c8" ${OL}/><ellipse cx="-8" cy="-3" rx="12" ry="3" fill="#fff" opacity=".5"/><path d="M8 -2 a10 6 0 1 0 0.1 0z" fill="#7fca7a" ${OL}/><g transform="translate(-12 -8)"><g class="bob2"><ellipse rx="10" ry="7" fill="#9be07f" ${OL}/><circle cx="-5" cy="-6" r="3.6" fill="#9be07f" ${OL}/><circle cx="5" cy="-6" r="3.6" fill="#9be07f" ${OL}/><circle cx="-5" cy="-6.4" r="1.4" fill="${LINE}"/><circle cx="5" cy="-6.4" r="1.4" fill="${LINE}"/><path d="M-4 1 q4 3 8 0" stroke="${LINE}" stroke-width="1.4" fill="none"/></g></g>`;
    return a + (Y.has('sd_' + s.id) ? '' : `<g transform="translate(0 ${s.id === 'hu' || s.id === 'ji' ? -84 : -46})">${NOTE}</g>`) + `<rect x="-34" y="-70" width="68" height="78" fill="transparent"/>`;
  };
  SND.forEach(s => {
    M.SPOTS['s_' + s.id] = {
      x: s.x, y: s.y, at: s.at || null, h: s.id === 'hu' || s.id === 'ji' ? 110 : 76,
      vis: () => Y.has('mbox'), art: () => sndArt(s),
      arrive: () => hear(s)
    };
  });
  const card = (html, ms) => {
    document.querySelectorAll('.sndcard').forEach(c => c.remove());
    const c = Y.el('div', 'sndcard', html); document.getElementById('ui').appendChild(c);
    c.addEventListener('click', () => c.remove());
    setTimeout(() => { c.classList.add('out'); setTimeout(() => c.remove(), 400); }, ms || 6000);
    return c;
  };
  const hear = async s => {
    Y.sfx(s.fx);
    if (Y.has('sd_' + s.id)) { M.meBubble(Y.T(s.k)); Y.say(s.k); return; }
    Y.set('sd_' + s.id); M.refreshSpots();
    const n = I.got();
    card(`<div class="sc-w">${s.w}</div><p>${Y.T(s.k)}</p><small>♪ 声音收进了音乐盒（${n}/6），“${s.w}”这个词放进了词语罐</small>`, 6500);
    M.setBusy(true);
    await new Promise(r => setTimeout(r, 900));
    await Y.say(s.k);
    Y.story.jar(JK[s.id]);
    M.setBusy(false); M.updHud();
    if (I.allSounds()) { await new Promise(r => setTimeout(r, 600)); await Y.talk('yeye', 'sd_all'); M.updHud(); }
  };
  I.playSound = id => { const s = SND.find(z => z.id === id); if (s) Y.sfx(s.fx); };

  /* ───────── 三处小麻烦（口语交际：身边的小事；习作：我有一个想法） ───────── */
  const PB = I.PB = [
    { id: 'beach', x: 330, y: 606, at: [356, 600], who: 'lan', k: 'pb_beach', ok: 'pb_beach_ok', re: 'lt_re_beach' },
    { id: 'stair', x: 232, y: 330, at: [212, 344], who: 'squ', k: 'pb_stair', ok: 'pb_stair_ok', re: 'lt_re_stair' },
    { id: 'pier', x: 836, y: 610, at: [800, 588], who: 'duck', k: 'pb_pier', ok: 'pb_pier_ok', re: 'lt_re_pier' }
  ];
  /* 信里每一步的三张卡：ok 是能写进信里的那张 */
  /* 每张卡：[卡上的话, 选了它以后的回应]；回应是空的就能写进信里（第一张） */
  const OPTS = {
    beach: [[['lt_b_f1', ''], ['lt_b_f2', 'lt_b_f2x']], [['lt_b_i1', ''], ['lt_b_i2', 'lt_b_i2x'], ['lt_b_i3', 'lt_b_i3x']], [['lt_b_g1', ''], ['lt_b_g2', 'lt_b_g2x']]],
    stair: [[['lt_s_f1', ''], ['lt_s_f2', 'lt_s_f2x']], [['lt_s_i1', ''], ['lt_s_i2', 'lt_s_i2x'], ['lt_s_i3', 'lt_s_i3x']], [['lt_s_g1', ''], ['lt_s_g2', 'lt_s_g2x']]],
    pier: [[['lt_p_f1', ''], ['lt_p_f2', 'lt_p_f2x']], [['lt_p_i1', ''], ['lt_p_i2', 'lt_p_i2x'], ['lt_p_i3', 'lt_p_i3x']], [['lt_p_g1', ''], ['lt_p_g2', 'lt_p_g2x']]]
  };
  const ASK = ['lt_ask0', 'lt_ask1', 'lt_ask2'];
  /* 卡片顺序打乱（同一封信每次一样），能用的那张不总在第一个 */
  const ORD = { beach: [[1, 0], [2, 0, 1], [0, 1]], stair: [[0, 1], [1, 2, 0], [1, 0]], pier: [[1, 0], [0, 2, 1], [1, 0]] };
  I.solved = () => PB.filter(p => Y.has('pb_' + p.id)).length;
  const pbArt = p => {
    const done = Y.has('pb_' + p.id);
    let a = '';
    if (p.id === 'beach') a = done
      ? `<ellipse cy="4" rx="40" ry="8" fill="url(#gsh)"/>${[[-16, '#7fc7f0', '可回收'], [16, '#9be07f', '其他']].map(([x, c]) => `<g transform="translate(${x} 0)"><path d="M-11 0 L-13 -30 H13 L11 0z" fill="${c}" ${OL}/><rect x="-15" y="-35" width="30" height="7" rx="3" fill="${c}" ${OL}/><path d="M-5 -22 h10" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>`).join('')}<g transform="translate(-44 -6)"><rect x="-2" y="-34" width="4" height="34" fill="url(#gwood)" ${OL}/><rect x="-22" y="-52" width="44" height="22" rx="5" fill="#fffaf0" ${OL}/><text y="-37" text-anchor="middle" class="ptg" font-size="10" fill="#6b4650">垃圾进桶</text></g><g transform="translate(36 2)"><ellipse rx="7" ry="5" fill="#ff8f6a" ${OL}/><circle cx="-3" cy="-5" r="1.6" fill="${LINE}"/><circle cx="3" cy="-5" r="1.6" fill="${LINE}"/></g>`
      : `<ellipse cy="3" rx="36" ry="7" fill="url(#gsh)"/><g transform="translate(-14 -4) rotate(-70)"><rect x="-5" y="-14" width="10" height="24" rx="4" fill="#cfeefc" ${OL}/><rect x="-3" y="-18" width="6" height="5" rx="1.5" fill="#7fc7f0" ${OL}/></g>${[[8, -4, '#ff8fab'], [22, 2, '#ffd166'], [-30, 0, '#a58cf4']].map(([x, y, c]) => `<path d="M${x - 6} ${y} l3 -3 h6 l3 3 l-3 3 h-6z" fill="${c}" ${OL}/>`).join('')}<g transform="translate(2 4)"><ellipse rx="7" ry="5" fill="#ff8f6a" ${OL}/><path d="M-6 -3 l-4 -4 M6 -3 l4 -4" stroke="${LINE}" stroke-width="1.6"/><circle cx="-2.6" cy="-4.6" r="1.4" fill="${LINE}"/><circle cx="2.6" cy="-4.6" r="1.4" fill="${LINE}"/></g>`;
    if (p.id === 'stair') a = done
      ? `<ellipse cy="4" rx="34" ry="7" fill="url(#gsh)"/><path d="M-30 -2 V-30 M30 -12 V-40" stroke="#c98d5e" stroke-width="5" stroke-linecap="round"/><path d="M-30 -30 L30 -40" stroke="#e9b47c" stroke-width="6" stroke-linecap="round"/><path d="M-30 -30 L30 -40" stroke="${LINE}" stroke-width="1.4" opacity=".4"/><g transform="translate(-6 -2) rotate(-20)"><rect x="-2" y="-34" width="4" height="30" rx="2" fill="url(#gwood)" ${OL}/><path d="M-9 -4 Q0 6 9 -4 Q0 -8 -9 -4z" fill="#ffd166" ${OL}/></g>`
      : `<ellipse cy="3" rx="32" ry="6" fill="url(#gsh)"/>${[[-20, -2, 20], [-4, 4, -40], [12, -4, 80], [24, 4, 140], [-12, -8, 200]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(.34)">${Y.LEAF(20)}</g>`).join('')}<path d="M-22 6 q4 2 8 0 M6 8 q4 2 8 0" stroke="#8fd0f0" stroke-width="2" fill="none"/>`;
    if (p.id === 'pier') a = done
      ? `<ellipse cy="4" rx="30" ry="6" fill="url(#gsh)"/>${[-14, 14].map(x => `<g transform="translate(${x} 0)"><rect x="-6" y="-30" width="12" height="32" rx="4" fill="url(#gwood)" ${OL}/><ellipse cy="-30" rx="6" ry="2.6" fill="#e9b47c" ${OL}/></g>`).join('')}<path d="M-14 -18 Q0 -10 14 -18 Q24 -14 40 0" stroke="#f6e3c0" stroke-width="3" fill="none"/><path d="M-14 -18 Q0 -10 14 -18 Q24 -14 40 0" stroke="${LINE}" stroke-width="1" fill="none" opacity=".5"/>`
      : `<ellipse cy="3" rx="28" ry="6" fill="url(#gsh)"/><path d="M-20 -4 Q-4 -12 10 -4 T40 -2" stroke="#f6e3c0" stroke-width="3" fill="none"/><path d="M-20 -4 Q-4 -12 10 -4 T40 -2" stroke="${LINE}" stroke-width="1" fill="none" opacity=".5"/><circle cx="-22" cy="-4" r="4" fill="#c98d5e" ${OL}/>`;
    const mark = done ? '' : `<g transform="translate(0 -60)"><g class="pbm"><circle r="16" fill="#fff" stroke="#ff8fab" stroke-width="3"/><text y="7" text-anchor="middle" font-size="22" font-weight="700" fill="#e2577f">!</text></g></g>`;
    return a + mark + `<rect x="-40" y="-80" width="80" height="90" fill="transparent"/>`;
  };
  PB.forEach(p => {
    M.SPOTS['p_' + p.id] = {
      x: p.x, y: p.y, h: 92, at: p.at || (p.id === 'stair' ? [p.x + 30, p.y + 10] : null),
      vis: () => Y.has('u7s'), art: () => pbArt(p),
      arrive: () => trouble(p)
    };
  });
  const trouble = async p => {
    if (Y.has('pb_' + p.id)) { M.meBubble(Y.T(p.ok)); Y.say(p.ok); return; }
    M.setBusy(true);
    try {
      const v = await Y.talk(p.who, p.k, [['给岛长写封信', 'go'], ['等一会儿', 'no']]);
      if (v === 'go') letter(p);
    } finally { M.setBusy(false); M.updHud(); }
  };

  /* 给岛长的信：称呼、问候 → 我发现 → 我的想法 → 好处 → 祝福、署名 */
  const letter = p => {
    const body = Y.sheet('给岛长的信', '', 'letter');
    const pick = [null, null, null];
    let step = 0, busy = false, wrong = '';
    const KEY = (s, o) => OPTS[p.id][s][o][0];
    const draw = () => {
      const lines = [0, 1, 2].map(s => pick[s] == null
        ? (s === step && wrong !== '' ? `<p class="lt-line bad">${Y.T(KEY(s, +wrong))}</p>` : `<p class="lt-line${s === step ? ' cur' : ''}"><i>${['我发现……', '我的想法是……', '这样做的好处是……'][s]}</i></p>`)
        : `<p class="lt-line ok">${Y.T(KEY(s, pick[s]))}</p>`).join('');
      const done = step > 2;
      body.innerHTML = `<div class="lt-paper"><p class="lt-to">岛长：</p><p class="lt-hi">您好！</p>${lines}<p class="lt-end">祝您</p><p class="lt-wish">天天开心！</p><p class="lt-sign">${Y.esc(Y.nameOf())}</p><p class="lt-sign">${new Date().getMonth() + 1}月${new Date().getDate()}日</p></div>
<div class="lt-side">${done ? `<p class="lt-ask">${Y.T('lt_ready')}</p><button class="pill big" data-v="send">投进岛长信箱 ✉</button>`
          : `<p class="lt-ask"><b>${['第一步', '第二步', '第三步'][step]}</b>${Y.T(ASK[step])}</p><div class="lt-opts">${ORD[p.id][step].map(o => `<button class="lt-card${wrong === o + '' ? ' was' : ''}" data-o="${o}">${Y.T(KEY(step, o))}</button>`).join('')}</div>`}
<p class="lt-tip" ${busy ? 'aria-busy="true"' : ''}></p></div>`;
    };
    const tip = (k) => { const t = body.querySelector('.lt-tip'); if (t) t.innerHTML = Y.T(k); return Y.say(k); };
    draw(); Y.say(ASK[0]);
    body.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b || busy) return;
      Y.sfx('tap');
      if (b.dataset.v === 'send') {
        Y.closeSheet(); Y.sfx('page');
        Y.toast('信投进了岛长信箱 ✉');
        M.setBusy(true);
        try {
          await Y.talk('lan', p.re);
          Y.set('pb_' + p.id); M.refreshSpots(); Y.sfx('win');
          const [sx, sy] = Y.toScreen(p.x, p.y - 30); Y.hearts(document.getElementById('ui'), sx, sy, 8, '✦');
          if (I.solved() === PB.length && !Y.has('u7i')) {
            Y.set('u7i'); Y.addTo('items', 'idea');
            const v = await Y.reward({ icon: Y.itemIcon('idea'), title: '岛长送你一枚好主意徽章！', where: '三封信都有回音，小岛变得更好啦。徽章已经放进衣橱里。', next: Y.story.nextText(), go: '去衣橱戴上', ok: '继续逛小岛' });
            if (v === 'go') Y.home.openWardrobe();
          }
        } finally { M.setBusy(false); M.updHud(); }
        return;
      }
      const o = +b.dataset.o; if (isNaN(o)) return;
      /* 点了马上写进信里；一边念，一边就能接着点（新的一句会打断旧的） */
      if (o === 0) { pick[step] = 0; wrong = ''; step++; draw(); Y.sfx('pop'); Y.say(KEY(step - 1, 0), step > 2 ? 'lt_ready' : ASK[step]); return; }
      wrong = o + ''; draw(); const tk = OPTS[p.id][step][o][1], t = body.querySelector('.lt-tip'); if (t) t.innerHTML = Y.T(tk); Y.say(KEY(step, o), tk);
    });
  };
  I.letter = letter;
}
