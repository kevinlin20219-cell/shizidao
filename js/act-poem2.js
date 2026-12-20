'use strict';
/* 拾字岛 · 第四章（第七单元）古诗山上又亮起三盏诗灯：《鹿柴》《望天门山》《饮湖上初晴后雨》。
   和第二单元一样：读懂一句，画里就多一样东西；读不懂时关键的字会亮起来，不打叉。 */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL;
  Y.DEFS += `<linearGradient id="lusky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dff1e4"/><stop offset="1" stop-color="#fbf6e8"/></linearGradient>
<radialGradient id="lumoss" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#d8f5a8"/><stop offset=".6" stop-color="#9fd27a"/><stop offset="1" stop-color="#6fae5a"/></radialGradient>
<linearGradient id="tnsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe6ff"/><stop offset=".6" stop-color="#ffe6d2"/><stop offset="1" stop-color="#fff3df"/></linearGradient>
<linearGradient id="tnriv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe8dc"/><stop offset="1" stop-color="#5fb8a8"/></linearGradient>
<linearGradient id="tnmt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe6a8"/><stop offset=".55" stop-color="#7fc48a"/><stop offset="1" stop-color="#4f9a78"/></linearGradient>
<linearGradient id="yhsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6eef6"/><stop offset="1" stop-color="#fbf4ec"/></linearGradient>
<linearGradient id="yhsun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd4ff"/><stop offset="1" stop-color="#e8f6ff"/></linearGradient>
<linearGradient id="yhrain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa6bc"/><stop offset="1" stop-color="#d6dce6"/></linearGradient>
<linearGradient id="yhlake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe2e8"/><stop offset="1" stop-color="#7fbcc8"/></linearGradient>
<radialGradient id="p2sun" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="#fffef4"/><stop offset=".55" stop-color="#ffeaa0"/><stop offset="1" stop-color="#ffc861"/></radialGradient>
<radialGradient id="p2sunw" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="#fff6dc"/><stop offset=".55" stop-color="#ffc98a"/><stop offset="1" stop-color="#ff9f6a"/></radialGradient>`;

  const K = () => Y.poemKit;
  const pill = (x, y, w, txt, data, cls) => `<g class="${cls || 'ppl'}" ${data} transform="translate(${x} ${y})" style="cursor:pointer"><rect x="${-w / 2}" y="-22" width="${w}" height="44" rx="22" fill="#fff" stroke="#ffb3c7" stroke-width="3"/><text y="8" text-anchor="middle" class="ptg" font-size="22" fill="#c44a72">${txt}</text></g>`;

  /* ═════════ 鹿柴（王维） ═════════ */
  const LB = [[170, 474], [356, 456], [548, 482]], MOSS = [[150, 536], [292, 552], [440, 540], [572, 524]];
  const LU = {
    id: 'lu', t: '鹿柴', a: '〔唐〕王维', mood: 'poem',
    lines: ['<span data-k="kong">空山</span>不见人', '<span data-k="dan">但</span><span data-k="wen">闻</span>人语响', '<span data-k="fan">返景</span>入深林', '<span data-k="fu">复</span>照青苔上'],
    keys: ['lu_l0', 'lu_l1', 'lu_l2', 'lu_l3'], full: 'lu_full',
    statics: () => {
      Y.reseed(71); let m = '';
      m += `<path d="M62 300 Q160 206 262 262 Q360 186 470 252 Q560 212 622 242 V574 H62z" fill="#cfe6d6"/><path d="M62 372 Q200 298 330 346 Q470 290 622 338 V574 H62z" fill="#a9d3b4"/>`;
      for (let i = 0; i < 16; i++) m += Y.pine(80 + i * 36 + (i % 2) * 10, 330 + (i % 3) * 14 - Math.sin(i) * 10, .32 + (i % 3) * .05);
      m += `<path d="M62 462 Q300 432 622 462 V574 H62z" fill="#8cc49a"/><path d="M62 470 Q300 444 622 470" stroke="#d8f0c8" stroke-width="3" fill="none" opacity=".7"/>`;
      for (let i = 0; i < 6; i++) { const x = 70 + i * 104; m += `<path d="M${x} 574 V${300 + (i % 2) * 40}" stroke="#7a5a44" stroke-width="${10 + (i % 3) * 3}" stroke-linecap="round" opacity=".85"/>`; }
      for (let i = 0; i < 30; i++) m += `<path d="M${(70 + Y.rnd() * 540) | 0} ${(480 + Y.rnd() * 90) | 0} q3 -8 6 0" stroke="#5f9a66" stroke-width="2" fill="none"/>`;
      /* 一只小鹿躲在树后面（鹿柴的“鹿”） */
      m += `<g transform="translate(590 452)"><ellipse cy="8" rx="20" ry="5" fill="#5f8a66" opacity=".3"/><path d="M-14 6 V-12 M10 6 V-12" stroke="#b07b52" stroke-width="4" stroke-linecap="round"/><ellipse cy="-16" rx="18" ry="11" fill="#d9a77c" ${OL}/><circle cx="-6" cy="-18" r="2" fill="#fff"/><circle cx="4" cy="-14" r="2" fill="#fff"/><circle cx="-18" cy="-32" r="10" fill="#d9a77c" ${OL}/><circle cx="-21" cy="-33" r="1.8" fill="${LINE}"/><path d="M-14 -42 l4 -10 l2 6 M-20 -42 l-4 -10" stroke="#a8744c" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
      return m;
    },
    art: () => `<rect x="62" y="66" width="560" height="508" fill="url(#lusky)"/><rect class="lwarm" x="62" y="66" width="560" height="508" fill="#ffb878"/><g transform="translate(520 140)"><g class="sun" style="cursor:pointer"><circle r="80" fill="url(#hsun)"/><circle r="30" fill="url(#p2sun)" ${OL}/><ellipse cx="-10" cy="-11" rx="8" ry="5" fill="#fff" opacity=".8"/><circle r="54" fill="transparent"/></g></g>
@STATIC@
<g class="lbeam"><path d="M140 300 L300 470 L520 520 L600 470 L180 280z" fill="#ffd98a" opacity=".35"/><path d="M150 296 L420 500" stroke="#fff1b8" stroke-width="10" opacity=".5" stroke-linecap="round"/></g>
<g class="voice">${[[300, 312], [420, 290], [360, 270]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><g class="vb" style="animation-delay:${i * .5}s"><path d="M-22 -12 Q-22 -26 0 -26 Q22 -26 22 -12 Q22 2 4 2 L-4 10 L-4 2 Q-22 2 -22 -12z" fill="#fff" opacity=".9" ${OL}/><circle cx="-8" cy="-12" r="2.4" fill="${LINE}"/><circle cx="0" cy="-12" r="2.4" fill="${LINE}"/><circle cx="8" cy="-12" r="2.4" fill="${LINE}"/></g></g>`).join('')}</g>
${LB.map(([x, y], i) => `<g class="lb" data-b="${i}" transform="translate(${x} ${y})" style="cursor:pointer"><g class="lbi">${Y.bush(0, 0, 1.1, 'gtree', '#c8f0b0')}<circle cy="-26" r="40" fill="transparent"/></g><g class="nob"><circle cy="-70" r="18" fill="#fff" ${OL}/><text y="-62" text-anchor="middle" font-size="22" fill="#8a7a8a">？</text></g></g>`).join('')}
${MOSS.map(([x, y], i) => `<g class="ms" data-m="${i}" transform="translate(${x} ${y})" style="cursor:pointer"><ellipse cy="4" rx="34" ry="8" fill="#5f8a66" opacity=".25"/><path d="M-30 2 Q-32 -20 -6 -24 Q20 -28 30 -8 Q34 4 20 6z" fill="url(#gstone)" ${OL}/><path class="mossp" d="M-26 -8 Q-20 -24 0 -24 Q18 -24 26 -12 Q8 -14 -26 -8z" fill="url(#lumoss)"/><g class="mglow"><ellipse cy="-14" rx="40" ry="22" fill="#fff6b0" opacity=".55"/></g><rect x="-40" y="-40" width="80" height="50" fill="transparent"/></g>`).join('')}
<g class="wq">${pill(200, 180, 140, '👂 用耳朵', 'data-w="ear"')}${pill(380, 180, 140, '👃 用鼻子', 'data-w="nose"')}</g>
${K().seal('鹿', '柴')}`,
    reset() { },
    line(i, c) {
      if (i === 0) { c.cls('s0'); c.say('lu_l0', 'lu_t0'); c.tip('lu_t0', true); c.seen = {}; c.wait(); }
      if (i === 1) { c.cls('s1'); c.say('lu_l1', 'lu_t1'); c.tip('lu_t1', true); c.wait(); }
      if (i === 2) { c.say('lu_l2', 'lu_t2'); c.tip('lu_t2', true); c.wait(); }
      if (i === 3) { c.cls('s3'); c.say('lu_l3', 'lu_t3'); c.tip('lu_t3', true); c.red = 0; c.wait(); }
    },
    tap(e, c) {
      if (!c.waiting) return;
      if (c.step === 0) {
        const b = e.target.closest('.lb'); if (!b) { Y.sfx('soft'); c.lit('kong'); c.tip('lu_t0'); return; }
        Y.sfx('rustle'); b.classList.remove('peek'); void b.getBoundingClientRect(); b.classList.add('peek', 'seen'); c.seen[b.dataset.b] = 1;
        if (Object.keys(c.seen).length === LB.length) { c.uncls('s0'); c.cls('quiet'); c.lit('kong'); c.after(700, () => { c.tip('lu_kong'); c.next(); }); }
        return;
      }
      if (c.step === 1) {
        const w = e.target.closest('[data-w]'); if (!w) return;
        if (w.dataset.w === 'nose') { Y.sfx('soft'); c.lit('wen'); c.tip('lu_xnose'); return; }
        c.uncls('s1'); c.cls('heard'); Y.sfx('ding'); c.lit('wen'); Y.story.jar('dan'); c.tip('lu_wen'); c.next(); return;
      }
      if (c.step === 2) {
        if (!e.target.closest('.sun')) { Y.sfx('soft'); c.lit('fan'); c.tip('lu_t2'); return; }
        c.cls('sunset'); Y.sfx('whoosh'); c.lit('fan'); c.after(1300, () => { c.cls('beamOn'); Y.sfx('ding'); c.tip('lu_fan'); c.next(); }); c.waiting = false; return;
      }
      if (c.step === 3) {
        const m = e.target.closest('.ms'); if (!m || m.classList.contains('on')) return;
        m.classList.add('on'); Y.sfx('pop'); c.red++;
        if (c.red === MOSS.length) { c.uncls('s3'); c.lit('fu'); c.tip('lu_fu', true); c.finish('lu_fu'); }
      }
    }
  };

  /* ═════════ 望天门山（李白） ═════════ */
  const TIAN = {
    id: 'tian', t: '望天门山', a: '〔唐〕李白', mood: 'poem',
    lines: ['天门<span data-k="duan">中断</span>楚江<span data-k="kai">开</span>', '<span data-k="bi">碧水</span>东流至此<span data-k="hui">回</span>', '两岸青山<span data-k="chu">相对出</span>', '<span data-k="gu">孤帆</span>一片<span data-k="ri">日边来</span>'],
    keys: ['tn_l0', 'tn_l1', 'tn_l2', 'tn_l3'], full: 'tn_full',
    statics: () => {
      let m = '';
      m += `<path d="M62 262 Q200 250 342 256 Q480 250 622 262 V300 H62z" fill="#cfe8e6"/>`;
      m += `<path d="M62 300 L300 262 Q342 256 384 262 L622 300 V574 H62z" fill="#8fd0a0"/>`;
      m += `<path d="M300 262 Q342 256 384 262 L560 574 H124z" fill="url(#tnriv)" ${OL}/>`;
      for (let i = 0; i < 7; i++) m += `<path d="M${330 - i * 26} ${300 + i * 40} q${12 + i * 3} -6 ${24 + i * 6} 0" stroke="#fff" stroke-width="${2 + i * .4}" fill="none" opacity=".7" stroke-linecap="round"/>`;
      for (let i = 0; i < 8; i++) m += Y.tree(76 + (i % 2) * 22, 330 + i * 32, .32 + i * .03, 'gtree') + Y.tree(606 - (i % 2) * 22, 330 + i * 32, .32 + i * .03, 'gtree');
      return m;
    },
    art: () => `<rect x="62" y="66" width="560" height="508" fill="url(#tnsky)"/><g transform="translate(342 232)"><g class="tsun" style="cursor:pointer"><circle r="74" fill="url(#hsun)"/><circle r="26" fill="url(#p2sunw)" ${OL}/><ellipse cx="-9" cy="-10" rx="7" ry="4.5" fill="#fff" opacity=".8"/><circle r="48" fill="transparent"/></g></g>
@STATIC@
<g class="gufan"><g transform="translate(342 250)"><g class="gf"><path d="M0 -24 L0 6 M0 -22 L16 2 H0z" stroke="${LINE}" stroke-width="1.6" fill="#fff"/><path d="M-12 6 H12 L8 12 H-8z" fill="#c98d5e" ${OL}/></g></g></g>
<g class="riv" style="cursor:pointer"><path d="M300 262 Q342 256 384 262 L560 574 H124z" fill="transparent"/></g>
<g class="tswirl"><g transform="translate(342 330)">${[0, 1, 2].map(i => `<ellipse rx="${46 - i * 14}" ry="${14 - i * 4}" fill="none" stroke="#3f8fa8" stroke-width="6" stroke-dasharray="20 10" opacity=".35" class="sw" style="animation-delay:${-i * .4}s"/><ellipse rx="${46 - i * 14}" ry="${14 - i * 4}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="20 10" class="sw" style="animation-delay:${-i * .4}s"/>`).join('')}</g></g>
${['L', 'R'].map(s => `<g transform="translate(${s === 'L' ? 250 : 434} 300)"><g class="mta${s}"><g class="mt${s}"><path d="${s === 'L' ? 'M-150 40 Q-120 -120 -40 -170 Q0 -190 40 -150 Q80 -80 92 40z' : 'M-92 40 Q-80 -80 -40 -150 Q0 -190 40 -170 Q120 -120 150 40z'}" fill="url(#tnmt)" ${OL}/><path d="${s === 'L' ? 'M-30 -150 Q10 -60 60 30' : 'M30 -150 Q-10 -60 -60 30'}" stroke="#d8f5c8" stroke-width="5" fill="none" opacity=".6"/>${[[-60, -60], [0, -100], [30, -20], [-90, 0]].map(([x, y]) => `<g transform="translate(${s === 'L' ? x : -x} ${y}) scale(.5)">${Y.bush(0, 0, 1, 'gtree', '#d8f5c8')}</g>`).join('')}</g></g></g>`).join('')}
<g class="tlab"><g transform="translate(150 196)"><rect x="-44" y="-16" width="88" height="32" rx="16" fill="#fff" opacity=".9" stroke="#7fc48a" stroke-width="2"/><text class="ptg" y="6" text-anchor="middle" font-size="17" fill="#3f8f72">西梁山</text></g><g transform="translate(534 196)"><rect x="-44" y="-16" width="88" height="32" rx="16" fill="#fff" opacity=".9" stroke="#7fc48a" stroke-width="2"/><text class="ptg" y="6" text-anchor="middle" font-size="17" fill="#3f8f72">东梁山</text></g></g>
<g transform="translate(342 520)"><g class="tboat" style="cursor:pointer"><ellipse cy="10" rx="50" ry="8" fill="#3f8f7a" opacity=".3"/><path d="M-46 0 H46 L34 16 H-34z" fill="#c98d5e" ${OL}/><path d="M0 0 V-70" stroke="#8a5a3a" stroke-width="4"/><path d="M2 -66 Q36 -40 2 -10z" fill="#fff" ${OL}/>${Y.me(36).replace('<svg ', '<svg x="-30" y="-46" ')}<rect x="-56" y="-80" width="112" height="100" fill="transparent"/></g></g>
${K().seal('天', '门')}`,
    reset() { },
    line(i, c) {
      if (i === 0) { c.say('tn_l0', 'tn_t0'); c.tip('tn_t0', true); c.wait(); }
      if (i === 1) { c.say('tn_l1', 'tn_t1'); c.tip('tn_t1', true); c.wait(); }
      if (i === 2) { c.say('tn_l2', 'tn_t2'); c.tip('tn_t2', true); c.wait(); }
      if (i === 3) { c.say('tn_l3', 'tn_t3'); c.tip('tn_t3', true); c.wait(); }
    },
    tap(e, c) {
      if (!c.waiting) return;
      if (c.step === 0) {
        if (!e.target.closest('.riv') && !e.target.closest('.mtL') && !e.target.closest('.mtR')) { Y.sfx('soft'); c.lit('duan'); c.tip('tn_t0'); return; }
        c.cls('open'); Y.sfx('splash'); c.lit('duan'); c.lit('kai'); c.waiting = false; c.after(1100, () => { c.tip('tn_duan'); c.next(); }); return;
      }
      if (c.step === 1) {
        if (!e.target.closest('.riv')) { Y.sfx('soft'); c.lit('hui'); c.tip('tn_t1'); return; }
        c.cls('whirl'); Y.sfx('wave'); c.lit('bi'); c.lit('hui'); Y.story.jar('bishui'); c.tip('tn_hui'); c.next(); return;
      }
      if (c.step === 2) {
        if (!e.target.closest('.tboat')) { Y.sfx('soft'); c.lit('chu'); c.tip('tn_t2'); return; }
        c.cls('sail'); Y.sfx('whoosh'); c.lit('chu'); c.waiting = false; c.after(1600, () => { c.tip('tn_chu'); c.next(); }); return;
      }
      if (c.step === 3) {
        if (!e.target.closest('.tsun')) { Y.sfx('soft'); c.lit('ri'); c.tip('tn_t3'); return; }
        c.cls('fanOn'); Y.sfx('ding'); c.lit('gu'); c.lit('ri'); c.tip('tn_gu', true); c.finish('tn_gu');
      }
    }
  };

  /* ═════════ 饮湖上初晴后雨（苏轼） ═════════ */
  const YIN = {
    id: 'yin', t: '饮湖上初晴后雨', a: '〔宋〕苏轼', mood: 'poem', small: 1,
    lines: ['水光<span data-k="lian">潋滟</span>晴<span data-k="fang">方好</span>', '山色<span data-k="meng">空蒙</span>雨<span data-k="qi">亦奇</span>', '欲把西湖<span data-k="xizi">比西子</span>', '<span data-k="zhuang">淡妆浓抹</span><span data-k="yi">总相宜</span>'],
    keys: ['yh_l0', 'yh_l1', 'yh_l2', 'yh_l3'], full: 'yh_full',
    statics: () => {
      let m = '';
      m += `<path d="M62 268 Q180 210 300 250 Q400 200 520 236 Q580 224 622 236 V330 H62z" fill="#a9c9b8"/><path d="M62 300 Q200 262 340 288 Q480 260 622 282 V330 H62z" fill="#8fbca6"/>`;
      /* 远处的塔 */
      m += `<g transform="translate(470 226)">${[0, 1, 2, 3].map(i => `<path d="M${-16 + i * 2} ${-i * 16} h${32 - i * 4} l4 -6 h${-40 + i * 4}z" fill="#7a8aa0" opacity=".8"/><rect x="${-12 + i * 2}" y="${-i * 16 - 16}" width="${24 - i * 4}" height="10" fill="#8a9ab0" opacity=".8"/>`).join('')}<path d="M0 -84 V-70" stroke="#7a8aa0" stroke-width="2"/></g>`;
      m += `<rect x="62" y="320" width="560" height="254" fill="url(#yhlake)"/><path d="M62 322 Q340 314 622 322" stroke="#fff" stroke-width="2" opacity=".6"/>`;
      /* 长堤和柳树 */
      m += `<path d="M62 424 Q260 400 470 418 Q560 426 622 420 V436 Q520 440 470 434 Q260 418 62 442z" fill="#cfe3b8" ${OL}/>`;
      for (let i = 0; i < 6; i++) { const x = 92 + i * 92; m += `<g transform="translate(${x} ${424 - Math.sin(i) * 6})"><path d="M0 0 V-40" stroke="#8a5a3a" stroke-width="4"/>${[...Array(7)].map((_, j) => `<path d="M0 -40 Q${-16 + j * 5} -30 ${-20 + j * 7} ${-6 + (j % 2) * 6}" stroke="#7fbf6a" stroke-width="2.4" fill="none"/>`).join('')}<ellipse cy="-42" rx="18" ry="10" fill="#9fd88a" opacity=".85"/></g>`; }
      m += `<g transform="translate(200 500)"><path d="M-40 0 H40 L30 12 H-30z" fill="#c98d5e" ${OL}/><path d="M-26 0 Q0 -26 26 0" fill="#ffe9a8" ${OL}/></g>`;
      return m;
    },
    art: () => `<rect x="62" y="66" width="560" height="508" fill="url(#yhsky)"/><g class="skyS"><rect x="62" y="66" width="560" height="270" fill="url(#yhsun)"/></g><g class="skyR"><rect x="62" y="66" width="560" height="270" fill="url(#yhrain)"/></g>
<g transform="translate(520 140)"><g class="ysun" style="cursor:pointer"><circle r="76" fill="url(#hsun)"/><circle r="28" fill="url(#p2sun)" ${OL}/><ellipse cx="-9" cy="-10" rx="8" ry="5" fill="#fff" opacity=".8"/><circle r="50" fill="transparent"/></g></g>
<g transform="translate(220 136)"><g class="ycloud" style="cursor:pointer">${Y.cloudS(.8)}<rect x="-70" y="-50" width="140" height="90" fill="transparent"/></g></g>
@STATIC@
<g class="spk">${[...Array(14)].map((_, i) => `<g transform="translate(${90 + (i * 83) % 520} ${340 + (i * 37) % 200})"><path class="tw" d="M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6z" fill="#fff" style="animation-delay:${-i * .3}s"/></g>`).join('')}</g>
<g class="mist"><ellipse cx="200" cy="270" rx="200" ry="36" fill="#fff" opacity=".6"/><ellipse cx="460" cy="256" rx="200" ry="30" fill="#fff" opacity=".55"/><ellipse cx="330" cy="300" rx="280" ry="24" fill="#fff" opacity=".45"/></g>
<g class="rain">${[...Array(26)].map((_, i) => `<path class="rd" d="M${80 + (i * 61) % 540} ${80 + (i * 29) % 200} l-6 18" stroke="#fff" stroke-width="2" opacity=".8" style="animation-delay:${-i * .07}s"/>`).join('')}</g>
<g class="lake" style="cursor:pointer"><rect x="62" y="320" width="560" height="234" fill="transparent"/></g>
<g class="xz"><path class="rib" d="M330 380 Q420 440 500 476" stroke="#ff8fab" stroke-width="5" fill="none" stroke-dasharray="10 8"/><g transform="translate(516 500)"><rect x="-74" y="-34" width="148" height="68" rx="14" fill="#fffaf0" stroke="#ffb3c7" stroke-width="3"/><text class="ptg" y="-6" text-anchor="middle" font-size="22" fill="#c44a72">西子</text><text class="ptg" y="20" text-anchor="middle" font-size="15" fill="#8a6a7a">古时候的一位美人</text></g></g>
<g class="wx">${pill(250, 548, 110, '☀ 晴', 'data-wx="sun"')}${pill(430, 548, 110, '☂ 雨', 'data-wx="rain"')}</g>
${K().seal('西', '湖')}`,
    reset() { },
    line(i, c) {
      if (i === 0) { c.say('yh_l0', 'yh_t0'); c.tip('yh_t0', true); c.wait(); }
      if (i === 1) { c.say('yh_l1', 'yh_t1'); c.tip('yh_t1', true); c.wait(); }
      if (i === 2) { c.say('yh_l2', 'yh_t2'); c.tip('yh_t2', true); c.wait(); }
      if (i === 3) { c.cls('s3'); c.say('yh_l3', 'yh_t3'); c.tip('yh_t3', true); c.wx = {}; c.wait(); }
    },
    tap(e, c) {
      if (!c.waiting) return;
      if (c.step === 0) {
        if (!e.target.closest('.ysun')) { Y.sfx('soft'); c.lit('lian'); c.tip('yh_t0'); return; }
        c.cls('sunny'); Y.sfx('ding'); c.lit('lian'); Y.story.jar('lianyan'); c.tip('yh_lian'); c.next(); return;
      }
      if (c.step === 1) {
        if (!e.target.closest('.ycloud')) { Y.sfx('soft'); c.lit('meng'); c.tip('yh_t1'); return; }
        c.uncls('sunny'); c.cls('rainy'); Y.sfx('rustle'); c.lit('meng'); c.tip('yh_meng'); c.next(); return;
      }
      if (c.step === 2) {
        if (!e.target.closest('.lake')) { Y.sfx('soft'); c.lit('xizi'); c.tip('yh_t2'); return; }
        c.cls('bi'); Y.sfx('pop'); c.lit('xizi'); c.tip('yh_xizi'); c.next(); return;
      }
      if (c.step === 3) {
        const w = e.target.closest('[data-wx]'); if (!w) return;
        const s = w.dataset.wx; c.wx[s] = 1; Y.sfx('pop');
        c.uncls('sunny'); c.uncls('rainy'); c.cls(s === 'sun' ? 'sunny' : 'rainy');
        w.classList.add('on');
        if (c.wx.sun && c.wx.rain) { c.uncls('s3'); c.lit('yi'); c.lit('zhuang'); c.tip('yh_yi', true); c.finish('yh_yi'); }
        else c.tip(s === 'sun' ? 'yh_wsun' : 'yh_wrain');
      }
    }
  };

  Y.POEMS2 = { lu: LU, tian: TIAN, yin: YIN };
}
