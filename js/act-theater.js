'use strict';
/* 拾字岛 · 小剧场（第四章）
   第七单元：大自然音乐会——把找来的声音交给对的乐队，再给每支乐队挑一句生动的报幕词（积累好句子）。
   第八单元：排演文言文《司马光》——一句一句弄懂，再演出来；最后说说司马光是个怎样的孩子。 */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL;
  const TDEFS = `<linearGradient id="tcur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2577f"/><stop offset=".45" stop-color="#ff8fab"/><stop offset="1" stop-color="#d94a72"/></linearGradient>
<linearGradient id="twall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b3f78"/><stop offset="1" stop-color="#8a64a8"/></linearGradient>
<linearGradient id="tfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b47c"/><stop offset="1" stop-color="#c98a52"/></linearGradient>
<radialGradient id="tspot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d0" stop-opacity=".75"/><stop offset=".6" stop-color="#fff0c0" stop-opacity=".25"/><stop offset="1" stop-color="#fff0c0" stop-opacity="0"/></radialGradient>
<linearGradient id="tsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3ff"/><stop offset="1" stop-color="#fff2f6"/></linearGradient>
<linearGradient id="tcourt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf1e2"/><stop offset="1" stop-color="#f3dcc4"/></linearGradient>
<linearGradient id="tvat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a5a44"/><stop offset=".35" stop-color="#b88a64"/><stop offset=".6" stop-color="#9c7050"/><stop offset="1" stop-color="#6a4a36"/></linearGradient>
<radialGradient id="twater" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#d6f4ff"/><stop offset="1" stop-color="#7cc4e8"/></radialGradient>`;

  /* ───────── 舞台（两出戏共用） ───────── */
  const stage = () => {
    let m = `<rect x="-500" y="-300" width="2024" height="1200" fill="url(#twall)"/>`;
    for (let i = 0; i < 26; i++) m += `<circle cx="${-480 + i * 80}" cy="${-260 + (i % 3) * 30}" r="2" fill="#fff" opacity=".35"/>`;
    m += `<path d="M-500 560 H1524 V900 H-500z" fill="#6a4a6a"/>`;
    m += `<path d="M90 470 H934 L1010 600 H14z" fill="url(#tfloor)" ${OL}/>` + [...Array(9)].map((_, i) => `<path d="M${120 + i * 98} 470 L${60 + i * 113} 600" stroke="#c98a52" stroke-width="2" opacity=".6"/>`).join('');
    m += `<path d="M14 600 H1010 V622 H14z" fill="#a8693c" ${OL}/>` + [...Array(10)].map((_, i) => `<g transform="translate(${70 + i * 98} 610)"><ellipse rx="14" ry="5" fill="#fff6c0" opacity=".9"/><ellipse rx="26" ry="9" fill="#fff6c0" opacity=".25"/></g>`).join('');
    /* 观众席：一排圆圆的小脑袋剪影 */
    m += [...Array(14)].map((_, i) => `<g transform="translate(${-30 + i * 80} ${672 + (i % 2) * 6})"><circle r="26" fill="#4a3358"/><circle cx="-14" cy="-22" r="9" fill="#4a3358"/><circle cx="14" cy="-22" r="9" fill="#4a3358"/></g>`).join('');
    return m;
  };
  const curtains = () => {
    const side = s => `<g transform="${s < 0 ? '' : 'translate(1024 0) scale(-1 1)'}"><path d="M-500 -300 H150 Q120 120 150 470 Q60 560 -500 600z" fill="url(#tcur)" ${OL}/>${[0, 1, 2, 3].map(i => `<path d="M${40 + i * 26} -300 Q${30 + i * 24} 120 ${46 + i * 22} 500" stroke="#c93f66" stroke-width="4" fill="none" opacity=".5"/>`).join('')}<path d="M150 260 Q100 300 40 290" stroke="#ffd06a" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="40" cy="292" r="11" fill="#ffd06a" ${OL}/><path d="M34 302 L30 330 M40 304 V334 M46 302 L50 330" stroke="#f0b040" stroke-width="3"/></g>`;
    return side(-1) + side(1) + `<path d="M-500 -300 H1524 V64 Q1400 100 1280 64 Q1160 100 1040 64 Q920 100 800 64 Q680 100 560 64 Q440 100 320 64 Q200 100 80 64 Q-40 100 -160 64 Q-280 100 -500 64z" fill="url(#tcur)" ${OL}/><path d="M-500 52 H1524" stroke="#ffd06a" stroke-width="6"/>`;
  };
  const bulbs = () => `<g class="bulb">${[...Array(15)].map((_, i) => `<circle cx="${80 + i * 62}" cy="58" r="5" fill="#fff4b0" stroke="${LINE}" stroke-width="1.2" style="animation-delay:${(i % 3) * .4}s"/>`).join('')}</g>`;

  /* ───────── 音乐会的布景和乐手 ───────── */
  const BANDS = { wind: { x: 270, nm: '风的乐队', c: '#bfe3ff' }, water: { x: 512, nm: '水的乐队', c: '#bff0e6' }, animal: { x: 754, nm: '小动物合唱团', c: '#ffe2b8' } };
  const SAYS = {
    wind: [['th_v_wind', 1], ['th_p_wind', 0]],
    water: [['th_p_water', 0], ['th_v_water', 1]],
    animal: [['th_v_animal', 1], ['th_p_animal', 0]]
  };
  const WRONG = { wind: 'th_x_wind', water: 'th_x_water', animal: 'th_x_animal' };
  const musicSet = () => {
    let m = `<rect x="150" y="80" width="724" height="390" rx="20" fill="url(#tsky)" ${OL}/>`;
    m += `<g transform="translate(260 150)">${Y.cloudS(.7)}</g><g transform="translate(720 130)">${Y.cloudS(.55)}</g><g transform="translate(500 110)">${Y.cloudS(.4)}</g>`;
    m += `<path d="M150 400 Q300 330 470 380 Q640 320 874 390 V470 H150z" fill="#bfe8a8" ${OL}/><path d="M150 430 Q360 390 560 420 Q720 400 874 430 V470 H150z" fill="#9fd88a"/>`;
    m += [[176, 352], [850, 344]].map(([x, y]) => Y.tree(x, y + 60, .5, 'gmaple')).join('');
    return m;
  };
  const player = id => {
    if (id === 'sha') return `<g><g class="bob2">${[[-8, 0, 20], [8, -6, -30]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(.5)">${Y.LEAF(20)}</g>`).join('')}<circle cx="-3" cy="-2" r="1.6" fill="${LINE}"/><circle cx="5" cy="-6" r="1.6" fill="${LINE}"/></g></g>`;
    if (id === 'hu') return `<g><g class="bob2"><path d="M-22 4 Q-26 -14 -8 -16 Q0 -28 14 -18 Q30 -18 26 0 Q30 14 14 14 H-14 Q-26 14 -22 4z" fill="#f4f8ff" ${OL}/><circle cx="-4" cy="-2" r="2.2" fill="${LINE}"/><circle cx="8" cy="-2" r="2.2" fill="${LINE}"/><ellipse cx="2" cy="6" rx="3" ry="2.4" fill="#ff9fb4"/></g></g>`;
    if (id === 'hua' || id === 'dong') return `<g><g class="bob2"><path d="M0 -26 Q-18 -2 -14 8 Q-8 20 0 20 Q8 20 14 8 Q18 -2 0 -26z" fill="${id === 'hua' ? '#8fd0f0' : '#bfeeff'}" ${OL}/><ellipse cx="-5" cy="-4" rx="3" ry="5" fill="#fff" opacity=".7"/><circle cx="-4" cy="6" r="1.8" fill="${LINE}"/><circle cx="5" cy="6" r="1.8" fill="${LINE}"/><path d="M-2 11 q2 2 4 0" stroke="${LINE}" stroke-width="1.4" fill="none"/></g></g>`;
    if (id === 'ji') return `<g><g class="bob2"><ellipse rx="14" ry="11" fill="#ffd166" ${OL}/><circle cx="9" cy="-8" r="8" fill="#ffd166" ${OL}/><circle cx="11" cy="-9" r="1.8" fill="${LINE}"/><path d="M16 -8 l6 2 l-6 2z" fill="#ff9a5a" ${OL}/><path d="M-6 -2 q-8 -8 -16 -2 q8 6 16 2z" fill="#ffb84a" ${OL}/></g></g>`;
    if (id === 'gua') return `<g><g class="bob2"><ellipse rx="16" ry="11" fill="#9be07f" ${OL}/><circle cx="-8" cy="-10" r="6" fill="#9be07f" ${OL}/><circle cx="8" cy="-10" r="6" fill="#9be07f" ${OL}/><circle cx="-8" cy="-10.6" r="2.2" fill="${LINE}"/><circle cx="8" cy="-10.6" r="2.2" fill="${LINE}"/><path d="M-7 2 q7 5 14 0" stroke="${LINE}" stroke-width="1.6" fill="none"/></g></g>`;
    return '';
  };
  const stand = g => {
    const B = BANDS[g];
    return `<g class="band" data-band="${g}" transform="translate(${B.x} 450)" style="cursor:pointer"><ellipse cy="14" rx="104" ry="16" fill="url(#gsh)"/><ellipse class="bglow" cy="-60" rx="110" ry="100" fill="url(#tspot)"/><path d="M-116 -2 Q-116 -14 -102 -14 H102 Q116 -14 116 -2 V6 Q116 16 102 16 H-102 Q-116 16 -116 6z" fill="${B.c}" ${OL}/><path d="M-108 -8 H108" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>
<rect x="-90" y="-160" width="180" height="170" rx="24" fill="#fff" opacity=".001"/>
<g class="bslots"></g>
<g transform="translate(0 -136)"><rect x="-94" y="-20" width="188" height="40" rx="20" fill="#fffaf0" stroke="${B.c}" stroke-width="5"/><text y="9" text-anchor="middle" class="ptg" font-size="24" fill="#6b4650">${B.nm}</text></g></g>`;
  };

  /* ───────── 《司马光》的布景和演员 ───────── */
  const courtSet = () => {
    let m = `<rect x="150" y="80" width="530" height="390" rx="20" fill="url(#tcourt)" ${OL}/>`;
    m += `<path d="M150 150 H680 V340 H150z" fill="#f6e6d4"/><path d="M140 150 L415 104 L690 150 Q415 132 140 150z" fill="#8a96b8" ${OL}/>` + [...Array(14)].map((_, i) => `<path d="M${160 + i * 37} 148 Q${170 + i * 37} 134 ${180 + i * 37} 146" stroke="#6f7aa0" stroke-width="3" fill="none"/>`).join('');
    m += `<circle cx="540" cy="260" r="74" fill="#dff0e0" ${OL}/><circle cx="540" cy="260" r="64" fill="#cfe8d8"/>${Y.tree(540, 320, .55, 'gtree')}`;
    m += `<g transform="translate(220 340)"><path d="M0 0 Q-20 -80 10 -150" stroke="#8a5a3a" stroke-width="10" fill="none" stroke-linecap="round"/>${[[10, -150], [-24, -110], [30, -100], [0, -80], [-30, -140]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<circle cx="${(7 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(7 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="5.4" fill="#ffc2d4" ${OL}/>`).join('')}<circle r="3" fill="#ffe07a"/></g>`).join('')}</g>`;
    m += `<path d="M150 340 H680 V470 H150z" fill="#e8cfb2"/>` + [...Array(6)].map((_, i) => `<path d="M${150 + i * 90} 470 L${180 + i * 90} 340" stroke="#d6b994" stroke-width="2"/>`).join('');
    return m;
  };
  const VX = 450, VY = 478;   /* 大缸的位置（缸底中间） */
  const vat = () => `<g class="vat" transform="translate(${VX} ${VY})" style="cursor:pointer"><ellipse cy="6" rx="96" ry="16" fill="url(#gsh)"/>
<path d="M-62 -150 Q-100 -90 -78 -20 Q-60 6 0 8 Q60 6 78 -20 Q100 -90 62 -150z" fill="url(#tvat)" ${OL}/>
<path d="M-70 -100 Q0 -86 70 -100 M-80 -50 Q0 -36 80 -50" stroke="#6a4a36" stroke-width="3" fill="none" opacity=".6"/><path d="M-52 -130 Q-70 -80 -58 -30" stroke="#d6aa82" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/>
<ellipse cy="-150" rx="66" ry="16" fill="#8a6448" ${OL}/><ellipse class="wtop" cy="-148" rx="56" ry="11" fill="url(#twater)"/>
<g class="crack"><path d="M18 -96 L30 -74 L20 -60 L36 -40 L26 -24" stroke="${LINE}" stroke-width="3" fill="none"/><path d="M30 -74 L48 -70 M20 -60 L6 -50" stroke="${LINE}" stroke-width="2"/></g>
<g class="gush"><path d="M30 -60 Q90 -40 120 10 Q80 0 40 -20z" fill="#9fdcf6" opacity=".85"/><path d="M28 -44 Q70 -10 90 30" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>${[0, 1, 2, 3, 4].map(i => `<circle class="spr" cx="${80 + i * 14}" cy="${-10 + (i % 2) * 14}" r="${5 - i * .6}" fill="#bfeeff" style="animation-delay:${i * .12}s"/>`).join('')}</g>
<g class="bubbles">${[0, 1, 2].map(i => `<circle class="bb" cx="${-14 + i * 14}" cy="-150" r="${4 - i}" fill="#fff" style="animation-delay:${i * .4}s"/>`).join('')}</g>
<rect x="-96" y="-176" width="192" height="190" fill="transparent"/></g>`;
  const stone = () => `<g class="stone" transform="translate(296 520)" style="cursor:pointer"><ellipse cy="6" rx="34" ry="8" fill="url(#gsh)"/><path d="M-26 4 Q-30 -18 -8 -24 Q14 -30 26 -12 Q32 6 10 8z" fill="url(#gstone)" ${OL}/><path d="M-14 -14 q8 -6 16 -2" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/><rect x="-40" y="-40" width="80" height="56" fill="transparent"/></g>`;
  const KIDS = [['doudou', 360, 520], ['mili', 580, 530], ['mianmian', 634, 504], ['tangdou', 250, 478]];
  const kid = ([k, x, y]) => { const w = 66, H = Y.CH_H(w); return `<g class="kid k-${k}" style="transform:translate(${x - w / 2}px,${y - H}px)"><g class="kj">${Y.chara(k, w, { dl: (-Y.rnd() * 2).toFixed(2) + 's' })}</g></g>`; };
  const ME_X = 206, ME_Y = 566;
  const meKid = () => { const w = 74, H = Y.CH_H(w); return `<g class="kid k-me" style="transform:translate(${ME_X - w / 2}px,${ME_Y - H}px)"><g class="kj">${Y.me(w)}</g><g class="hold"><g transform="translate(${w - 6} ${H * .55})"><path d="M-14 2 Q-16 -12 -4 -16 Q8 -20 14 -8 Q18 4 6 6z" fill="url(#gstone)" ${OL}/></g></g></g>`; };

  /* 《司马光》每一句：文言（带注释的字）、念的台词、提示 */
  const SM = [
    { h: '<span data-k="qun">群儿</span><i class="ps">/</i><span data-k="xi">戏</span><span data-k="yu">于庭</span>', k: 'sm_l0', t: 'sm_t0' },
    { h: '一儿<i class="ps">/</i><span data-k="deng">登</span><span data-k="weng">瓮</span>', k: 'sm_l1', t: 'sm_t1' },
    { h: '<span data-k="zu">足跌</span><i class="ps">/</i><span data-k="mo">没</span>水中', k: 'sm_l2', t: 'sm_t2' },
    { h: '<span data-k="zhong">众</span><i class="ps">/</i><span data-k="jie">皆</span><span data-k="qi">弃去</span>', k: 'sm_l3', t: 'sm_t3' },
    { h: '光<i class="ps">/</i><span data-k="chi">持</span>石<i class="ps">/</i><span data-k="ji">击</span>瓮<i class="ps">/</i>破<span data-k="zhi">之</span>', k: 'sm_l4', t: 'sm_t4' },
    { h: '水<i class="ps">/</i><span data-k="beng">迸</span>', k: 'sm_l5', t: 'sm_t5' },
    { h: '儿<i class="ps">/</i><span data-k="huo">得活</span>', k: 'sm_l6', t: 'sm_t6' }
  ];
  const GL = { qun: 'sm_g_qun', xi: 'sm_g_xi', yu: 'sm_g_yu', deng: 'sm_g_deng', weng: 'sm_g_weng', zu: 'sm_g_zu', mo: 'sm_g_mo', zhong: 'sm_g_zhong', jie: 'sm_g_jie', qi: 'sm_g_qi', chi: 'sm_g_chi', ji: 'sm_g_ji', zhi: 'sm_g_zhi', beng: 'sm_g_beng', huo: 'sm_g_huo' };
  const TILES = [['a', '一群孩子'], ['b', '玩耍'], ['c', '在院子里']];
  /* 选一个词，再到课文里找出看得出来的那一句（第 5 句：光持石击瓮破之） */
  const QUAL = [['jz', '机智', 'sm_q_jz', 1, 'sm_qa_jz'], ['lj', '冷静', 'sm_q_lj', 1, 'sm_qa_lj'], ['dx', '胆小', 'sm_q_dx', 0], ['yg', '勇敢', 'sm_q_yg', 1, 'sm_qa_yg'], ['cx', '粗心', 'sm_q_cx', 0]];
  const PROOF = 4;

  /* ───────── 画面 ───────── */
  let root, svg, live, col, colTip, tip, show = null, st = {};
  /* 说完再往下走：提示泡里先放字，再等它念完 */
  const tsay = async (tp, k) => { tp.set(k, true); await Y.say(k); };
  const busyOn = v => { st.busy = v; root.classList.toggle('thbusy', v); };
  const stars = (x, y, n) => { const [sx, sy] = Y.toScreen(x, y); Y.hearts(document.getElementById('ui'), sx, sy, n || 8, '✦'); };
  const notes = (x, y) => { for (let i = 0; i < 5; i++) { const n = document.createElementNS(Y.NS, 'text'); n.setAttribute('class', 'mnote'); n.setAttribute('x', x - 30 + i * 14); n.setAttribute('y', y); n.style.animationDelay = (i * .12) + 's'; n.textContent = '♪♫'[i % 2]; live.appendChild(n); setTimeout(() => n.remove(), 2200); } };

  /* ═════════ 音乐会 ═════════ */
  const music = () => {
    show = 'music'; st = { sel: '', put: {}, said: {}, phase: 'sort' };
    col.hidden = true; tip.el.hidden = false;
    live.innerHTML = `<g class="set">${musicSet()}</g>${Object.keys(BANDS).map(stand).join('')}<g class="cards"></g><g class="ctl"></g>`;
    drawCards(); drawBands();
    tip.set('th_sort');
  };
  const drawBands = () => {
    for (const g in BANDS) {
      const el = live.querySelector(`[data-band="${g}"]`), on = Y.island.SND.filter(s => s.g === g && st.put[s.id]);
      el.querySelector('.bslots').innerHTML = [0, 1].map(i => { const s = on[i], x = (i - .5) * 112, fz = s && s.w.length > 2 ? 20 : 24, lw = s ? s.w.length * fz + 22 : 0; return s ? `<g transform="translate(${x} 0)"><ellipse cy="-2" rx="34" ry="7" fill="#000" opacity=".12"/><g transform="translate(0 -44) scale(2.1)">${player(s.id)}</g><g transform="translate(0 28)"><g class="lz"><rect x="${-lw / 2}" y="-16" width="${lw}" height="32" rx="16" fill="#fff" stroke="${BANDS[g].c}" stroke-width="3"/><text y="${fz / 3}" text-anchor="middle" class="ptg" font-size="${fz}" fill="#6b4650">${s.w}</text></g></g></g>` : `<g transform="translate(${x} 0)"><ellipse cy="-2" rx="28" ry="6" fill="#000" opacity=".08"/><circle cy="-40" r="27" fill="#fff" fill-opacity=".7" stroke="#bfaed6" stroke-width="3" stroke-dasharray="7 5"/><text y="-30" text-anchor="middle" class="ptg" font-size="28" fill="#a995c4">？</text></g>`; }).join('');
      el.classList.toggle('full', on.length === 2); el.classList.toggle('vivid', !!st.said[g]); el.classList.toggle('dull', st.said[g] === 0);
    }
  };
  const drawCards = () => {
    const left = Y.island.SND.filter(s => !st.put[s.id]);
    live.querySelector('.cards').innerHTML = left.map((s, i) => `<g class="scd${st.sel === s.id ? ' sel' : ''}" data-snd="${s.id}" transform="translate(${512 + (i - (left.length - 1) / 2) * 140} 560)" style="cursor:pointer"><g class="scdi"><rect x="-64" y="-30" width="128" height="60" rx="30" fill="#fff" stroke="#c7b4f4" stroke-width="4"/><text y="9" text-anchor="middle" class="ptg" font-size="${s.w.length > 2 ? 24 : 26}" fill="#6a4fc4">${s.w}</text></g></g>`).join('');
  };
  const musicTap = async e => {
    if (st.busy) return;
    if (st.phase === 'sort') {
      const c = e.target.closest('[data-snd]');
      if (c) { st.sel = c.dataset.snd; Y.island.playSound(st.sel); drawCards(); return; }
      const b = e.target.closest('[data-band]'); if (!b) return;
      if (!st.sel) { tip.set('th_pick'); return; }
      const s = Y.island.SND.find(z => z.id === st.sel), g = b.dataset.band;
      if (s.g !== g) { Y.sfx('soft'); const c2 = live.querySelector(`[data-snd="${s.id}"] .scdi`); if (c2) { c2.classList.remove('no'); void c2.getBoundingClientRect(); c2.classList.add('no'); } tip.set(WRONG[s.g]); return; }
      st.put[s.id] = 1; st.sel = ''; Y.sfx('pop'); drawCards(); drawBands(); notes(BANDS[g].x, 330);
      if (Y.island.SND.every(z => st.put[z.id])) { st.phase = 'say'; st.g = 'wind'; busyOn(true); await tsay(tip, 'th_sayin'); busyOn(false); askSay(); }
      else tip.set('th_ok', true);
      return;
    }
    if (st.phase === 'say') {
      const p = e.target.closest('[data-say]'); if (!p) return;
      const [k, good] = SAYS[st.g][+p.dataset.say];
      busyOn(true); live.querySelector('.ctl').innerHTML = '';
      tip.set(k, true);
      await Y.say(k);
      st.said[st.g] = good; drawBands();
      const ss = Y.island.SND.filter(z => z.g === st.g);
      if (!good) { Y.sfx('soft'); await tsay(tip, 'th_dull'); busyOn(false); askSay(); return; }
      for (const s of ss) { Y.island.playSound(s.id); notes(BANDS[st.g].x, 320); await new Promise(r => setTimeout(r, 1300)); }
      Y.addTo('goods', k); Y.toast('好句子收进了回忆相册的“好句”页（在小屋墙上的照片绳那里）');
      const nx = { wind: 'water', water: 'animal', animal: '' }[st.g];
      if (nx) { st.g = nx; await tsay(tip, 'th_good'); busyOn(false); askSay(); return; }
      live.querySelectorAll('[data-band]').forEach(b => b.classList.remove('now'));
      st.phase = 'all'; await tsay(tip, 'th_good2'); busyOn(false);
      live.querySelector('.ctl').innerHTML = `<g class="baton" data-all="1" transform="translate(512 560)" style="cursor:pointer"><rect x="-130" y="-32" width="260" height="64" rx="32" fill="#ff8fab" stroke="#fff" stroke-width="5"/><text y="10" text-anchor="middle" class="ptg" font-size="28" fill="#fff">♪ 开始大合奏</text></g>`;
      tip.set('th_all');
      return;
    }
    if (st.phase === 'all' && e.target.closest('[data-all]')) {
      busyOn(true); live.querySelector('.ctl').innerHTML = ''; live.classList.add('allplay');
      for (const s of Y.island.SND) { Y.island.playSound(s.id); notes(BANDS[s.g].x, 320); await new Promise(r => setTimeout(r, 900)); }
      Y.sfx('win'); stars(512, 300, 12);
      live.classList.remove('allplay');
      await tsay(tip, 'th_end');
      st.phase = 'done'; busyOn(false);
      const first = !Y.has('u7s'); Y.set('u7s');
      if (first) {
        Y.addTo('items', 'note');
        const v = await Y.reward({ icon: Y.itemIcon('note'), title: '叮叮送你一个音符发夹！', where: '音乐会成功啦！发夹放进了衣橱；三句好句子收进了回忆相册的“好句”页，相册就在小屋墙上的照片绳那里。', next: Y.story.nextText(), go: '回小岛', ok: '再待一会儿' });
        if (v === 'go') Y.go('map', 'from_theater');
      }
    }
  };
  const askSay = () => {
    const g = st.g;
    live.querySelectorAll('[data-band]').forEach(b => b.classList.toggle('now', b.dataset.band === g));
    tip.set({ wind: 'th_ask_wind', water: 'th_ask_water', animal: 'th_ask_animal' }[g], true);
    live.querySelector('.ctl').innerHTML = `<g transform="translate(512 556)"><rect x="-470" y="-62" width="940" height="128" rx="26" fill="#fffaf0" stroke="#ffc2d4" stroke-width="4"/>${SAYS[g].map(([k], i) => `<g class="sayc" data-say="${i}" transform="translate(${(i - .5) * 460} 2)" style="cursor:pointer"><rect x="-222" y="-52" width="444" height="104" rx="20" fill="#fff" stroke="#c7b4f4" stroke-width="3"/><foreignObject x="-210" y="-46" width="420" height="92"><div xmlns="http://www.w3.org/1999/xhtml" class="saytx">${Y.T(k)}</div></foreignObject></g>`).join('')}</g>`;
  };

  /* ═════════ 《司马光》 ═════════ */
  const sima = () => {
    show = 'sima'; st = { step: 0, waiting: false, order: [], hold: false };
    tip.el.hidden = true; col.hidden = false;
    live.innerHTML = `<g class="set">${courtSet()}</g>${stone()}${vat()}<g class="kids">${KIDS.map(kid).join('')}${meKid()}</g><g class="tiles"></g><g class="ctl"></g>`;
    col.innerHTML = `<h3>司马光</h3><small>选自《宋史·司马光传》</small>${SM.map((l, i) => `<button class="ln sm" data-l="${i}">${l.h}${i === 6 ? '。' : '，'}</button>`).join('')}<div class="pdone" hidden><b>演出成功！</b></div><div class="pbtn"><button data-a="all">念全文</button><button data-a="again">再演一次</button></div>`;
    colTip = Y.yeyeTip(col, 'ptip', 'ding');
    setLines(); colTip.set('sm_in');
  };
  const setLines = () => col.querySelectorAll('.ln').forEach((b, i) => { b.classList.toggle('on', i === st.step && !st.waiting); b.classList.toggle('ok', i < st.step); });
  const K = k => live.querySelector('.k-' + k);
  const moveKid = (k, x, y, ms) => { const el = K(k), w = k === 'me' ? 74 : 66, H = Y.CH_H(w); el.style.transition = `transform ${ms || 700}ms ease-in-out`; el.style.transform = `translate(${x - w / 2}px,${y - H}px)`; };
  const next = () => { st.waiting = false; st.step++; setLines(); };
  const lineGo = async i => {
    const L = SM[i];
    st.waiting = true; setLines();
    Y.lit(col, Object.keys(GL).find(k => L.h.includes(`"${k}"`)));
    if (i === 0) { await Y.say(L.k); colTip.set(L.t); drawTiles(); return; }
    if (i === 1 || i === 2) { await Y.say(L.k); colTip.set(L.t); return; }
    if (i === 3) {
      await Y.say(L.k);
      ['mili', 'mianmian', 'tangdou'].forEach((k, j) => setTimeout(() => moveKid(k, 930 + j * 34, 500, 1300), j * 150));
      live.classList.add('run'); Y.sfx('whoosh');
      await tsay(colTip, L.t);
      live.querySelector('.ctl').innerHTML = [['run', '我也跑开', 310], ['stay', '我留下来想办法', 548]].map(([v, t, x]) => `<g class="pillg" data-c="${v}" transform="translate(${x} 290)" style="cursor:pointer"><rect x="-120" y="-30" width="240" height="60" rx="30" fill="#fff" stroke="#ff8fab" stroke-width="4"/><text y="9" text-anchor="middle" class="ptg" font-size="24" fill="#e2577f">${t}</text></g>`).join('');
      return;
    }
    if (i === 4) { await Y.say(L.k); colTip.set(L.t); return; }
    if (i === 5) {
      await Y.say(L.k);
      live.classList.add('gush'); Y.sfx('splash'); setTimeout(() => Y.sfx('wave'), 300);
      await tsay(colTip, L.t); next(); return;
    }
    if (i === 6) {
      await Y.say(L.k);
      live.classList.add('saved'); moveKid('doudou', 520, 540, 900);
      ['mili', 'mianmian', 'tangdou'].forEach((k, j) => setTimeout(() => moveKid(k, [600, 650, 270][j], [520, 506, 500][j], 1000), 300 + j * 150));
      Y.sfx('win'); stars(VX, 360, 10);
      await tsay(colTip, L.t); st.step = 7; setLines(); finish();
    }
  };
  const drawTiles = () => {
    const used = st.order;
    live.querySelector('.tiles').innerHTML = `<g transform="translate(415 140)"><rect x="-256" y="-40" width="512" height="80" rx="24" fill="#fffaf0" stroke="#ffc2d4" stroke-width="4"/>${[0, 1, 2].map(i => `<rect x="${-240 + i * 162}" y="-28" width="156" height="56" rx="16" fill="${used[i] ? '#fff' : '#f6eee6'}" stroke="#e8d2bf" stroke-width="2" stroke-dasharray="${used[i] ? 0 : '6 5'}"/>${used[i] ? `<text x="${-162 + i * 162}" y="9" text-anchor="middle" class="ptg" font-size="${TILES.find(t => t[0] === used[i])[1].length > 3 ? 23 : 26}" fill="#6b4650">${TILES.find(t => t[0] === used[i])[1]}</text>` : ''}`).join('')}</g>
${TILES.filter(t => !used.includes(t[0])).map((t, i, a) => `<g class="tile" data-t="${t[0]}" transform="translate(${415 + (i - (a.length - 1) / 2) * 168} 226)" style="cursor:pointer"><g class="tli"><rect x="-78" y="-28" width="156" height="56" rx="28" fill="#fff" stroke="#a58cf4" stroke-width="4"/><text y="9" text-anchor="middle" class="ptg" font-size="${t[1].length > 3 ? 23 : 26}" fill="#6a4fc4">${t[1]}</text></g></g>`).join('')}`;
  };
  const simaTap = async e => {
    if (st.busy || !st.waiting) return;
    const i = st.step;
    if (i === 0) {
      const t = e.target.closest('[data-t]'); if (!t) return;
      Y.sfx('tap'); st.order.push(t.dataset.t); drawTiles();
      if (st.order.length < 3) return;
      busyOn(true);
      if (st.order[2] !== 'b') { Y.sfx('soft'); await tsay(colTip, 'sm_x0'); st.order = []; drawTiles(); busyOn(false); return; }
      live.querySelector('.tiles').classList.add('done'); Y.sfx('pop');
      live.classList.add('play'); await tsay(colTip, 'sm_ok0');
      live.querySelector('.tiles').innerHTML = ''; busyOn(false); next(); return;
    }
    if (i === 1) {
      if (!e.target.closest('.vat')) { Y.sfx('soft'); Y.lit(col, 'weng'); colTip.set('sm_t1'); return; }
      live.classList.remove('play'); moveKid('doudou', VX - 20, VY - 150, 900); Y.sfx('pop'); next(); return;
    }
    if (i === 2) {
      if (!e.target.closest('.k-doudou')) { Y.sfx('soft'); Y.lit(col, 'zu'); colTip.set('sm_t2'); return; }
      busyOn(true); moveKid('doudou', VX, VY - 110, 500); live.classList.add('fallen'); setTimeout(() => Y.sfx('splash'), 350);
      await new Promise(r => setTimeout(r, 900)); busyOn(false); next(); return;
    }
    if (i === 3) {
      const c = e.target.closest('[data-c]'); if (!c) return;
      if (c.dataset.c === 'run') { Y.sfx('soft'); await tsay(colTip, 'sm_x3'); return; }
      live.querySelector('.ctl').innerHTML = ''; Y.sfx('pop'); moveKid('me', 340, 546, 900);
      await tsay(colTip, 'sm_ok3'); next(); return;
    }
    if (i === 4) {
      if (!st.hold) {
        if (e.target.closest('.stone')) { st.hold = true; live.classList.add('hold'); Y.sfx('pop'); Y.lit(col, 'chi'); colTip.set('sm_hold'); return; }
        if (e.target.closest('.vat')) { Y.sfx('soft'); Y.lit(col, 'chi'); colTip.set('sm_x4'); }
        return;
      }
      if (!e.target.closest('.vat')) return;
      busyOn(true); moveKid('me', VX - 78, 536, 600); await new Promise(r => setTimeout(r, 650));
      live.classList.add('hit'); Y.sfx('soft'); setTimeout(() => Y.sfx('pop'), 160);
      await new Promise(r => setTimeout(r, 500)); live.classList.add('cracked'); Y.lit(col, 'zhi'); colTip.set('sm_g_zhi');
      busyOn(false); next(); return;
    }
  };
  /* 演完：一句一句、慢慢念一遍（念到哪句哪句亮），再说说司马光是个怎样的孩子 */
  const readAll = async () => {
    const bs = col.querySelectorAll('.ln'), my = st.read = (st.read || 0) + 1;
    for (let i = 0; i < SM.length; i++) { if (st.read !== my || show !== 'sima') return; bs.forEach((b, j) => b.classList.toggle('rd', j === i)); await Y.say(SM[i].k); }
    bs.forEach(b => b.classList.remove('rd'));
  };
  const finish = async () => {
    busyOn(true);
    col.classList.add('slash');
    await tsay(colTip, 'sm_end');
    await readAll();
    await tsay(colTip, 'sm_q');
    busyOn(false); st.phase = 'q';
    live.querySelector('.ctl').innerHTML = `<g transform="translate(415 300)"><rect x="-262" y="-60" width="524" height="120" rx="28" fill="#fffaf0" stroke="#ffc2d4" stroke-width="4"/>${QUAL.map(([id, w], i) => `<g class="pillg" data-q="${id}" transform="translate(${(i - 2) * 102} 0)" style="cursor:pointer"><rect x="-46" y="-32" width="92" height="64" rx="32" fill="#fff" stroke="#a58cf4" stroke-width="4"/><text y="10" text-anchor="middle" class="ptg" font-size="26" fill="#6a4fc4">${w}</text></g>`).join('')}</g>`;
  };
  const qTap = async e => {
    const q = e.target.closest('[data-q]'); if (!q || st.busy) return;
    const [, , k, ok] = QUAL.find(z => z[0] === q.dataset.q);
    busyOn(true); Y.sfx(ok ? 'ding' : 'soft');
    if (!ok) { q.classList.add('tried'); await tsay(colTip, k); busyOn(false); return; }
    st.qual = q.dataset.q; st.miss = 0;
    live.querySelectorAll('[data-q]').forEach(g => g.classList.toggle('picked', g === q));
    await tsay(colTip, QUAL.find(z => z[0] === st.qual)[4]); busyOn(false);
    st.phase = 'proof'; col.classList.add('proof');
  };
  /* 在课文里点出证据那一句 */
  const proofTap = async i => {
    if (st.busy) return;
    if (i !== PROOF) { Y.sfx('soft'); busyOn(true); await tsay(colTip, st.miss++ ? 'sm_pf_x2' : 'sm_pf_x'); busyOn(false); return; }
    Y.sfx('ding'); busyOn(true); col.classList.remove('proof');
    col.querySelectorAll('.ln').forEach((b, j) => b.classList.toggle('pf', j === PROOF));
    await tsay(colTip, QUAL.find(z => z[0] === st.qual)[2]); busyOn(false);
    live.querySelector('.ctl').innerHTML = ''; st.phase = 'done'; col.querySelector('.pdone').hidden = false;
    const first = !Y.has('u8s'); Y.set('u8s');
    if (first) {
      Y.addTo('items', 'mic');
      const v = await Y.reward({ icon: Y.itemIcon('mic'), title: '叮叮送你一个小话筒！', where: '《司马光》演出成功！小话筒放进了衣橱。', next: Y.story.nextText(), go: '回小岛', ok: '再待一会儿' });
      if (v === 'go') Y.go('map', 'from_theater');
    }
  };

  /* ═════════ 进门：看现在能演哪一出 ═════════ */
  const lobby = async () => {
    show = null; col.hidden = true; tip.el.hidden = false;
    live.innerHTML = `<g class="set">${musicSet()}</g>${Y.chara('ding', 120).replace('<svg ', `<svg x="452" y="${470 - Y.CH_H(120)}" `)}<g class="ctl"></g>`;
    const can = [];
    if (Y.island.allSounds()) can.push(['music', '大自然音乐会']);
    if (Y.has('u7i')) can.push(['sima', '小戏《司马光》']);
    if (!Y.has('mbox')) { tip.set('th_hi'); await Y.story.giveMbox(); tip.set('th_wait'); return; }
    if (!can.length) { tip.set(Y.has('u7s') ? 'th_wait2' : 'th_wait'); return; }
    if (can.length === 1 && !Y.has(can[0][0] === 'music' ? 'u7s' : 'u8s')) { return can[0][0] === 'music' ? music() : sima(); }
    tip.set('th_pickshow', true);
    live.querySelector('.ctl').innerHTML = can.map(([id, nm], i) => `<g class="pillg" data-show="${id}" transform="translate(${512 + (i - (can.length - 1) / 2) * 300} 560)" style="cursor:pointer"><rect x="-130" y="-34" width="260" height="68" rx="34" fill="#fff" stroke="#ff8fab" stroke-width="5"/><text y="10" text-anchor="middle" class="ptg" font-size="26" fill="#e2577f">${nm}</text></g>`).join('');
  };

  Y.scenes.theater = {
    mood: 'home',
    async build(r) {
      root = r;
      document.getElementById('gdefs').insertAdjacentHTML('beforeend', TDEFS);
      svg = Y.newSvg(r, '小剧场：舞台、幕布和台下的观众席');
      const bg = Y.bake(stage(), -500, -300, 2024, 1200, TDEFS), fg = Y.bake(curtains(), -500, -300, 2024, 1200, TDEFS);
      svg.innerHTML = `${bg.tag}<g class="tlive"></g>${fg.tag}${bulbs()}`;
      live = svg.querySelector('.tlive');
      const bx = Y.box(r); col = Y.el('div', 'pcol tcol'); col.hidden = true; bx.appendChild(col);
      tip = Y.yeyeTip(r, 'thtip', 'ding');
      Y.backBtn(r, () => { if (show && st.phase !== 'done' && show === 'sima' && st.step < 7) { lobby(); return; } Y.go('map', 'from_theater'); });
      svg.addEventListener('click', e => {
        const sw = e.target.closest('[data-show]'); if (sw) { Y.sfx('tap'); if (sw.dataset.show === 'music') music(); else sima(); return; }
        if (show === 'music') musicTap(e);
        else if (show === 'sima') { if (st.phase === 'q') qTap(e); else simaTap(e); }
      });
      col.addEventListener('click', e => {
        e.stopPropagation();
        const w = e.target.closest('[data-k]'), b = e.target.closest('.ln');
        if (b) {
          const i = +b.dataset.l;
          if (st.phase === 'proof') { Y.sfx('tap'); proofTap(i); return; }
          if (i === st.step && !st.waiting && !st.busy) { Y.sfx('tap'); lineGo(i); return; }
          if (w && i <= st.step) { Y.lit(col, w.dataset.k); Y.say(GL[w.dataset.k]); colTip.set(GL[w.dataset.k], true); return; }
          Y.say(SM[i].k); return;
        }
        const a = e.target.closest('[data-a]'); if (!a || st.busy) return;
        Y.sfx('tap');
        if (a.dataset.a === 'all') { if (st.step >= 7) readAll(); else Y.say('sm_full'); }
        if (a.dataset.a === 'again') sima();
      });
      await Promise.all([bg.ready, fg.ready]);
    },
    enter() { Y.music.mood('home'); lobby(); },
    leave() { Y.hush(); st.read = -1; }
  };
}
