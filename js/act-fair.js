'use strict';
/* 拾字岛 · 第五章：冬日集市（场景、地图上的集市大门、下雪、灯笼里的日积月累、小火车、新得到的东西）
   四个摊子的玩法在 act-fair2.js */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL, M = Y.map;
  const S1 = ` stroke="${LINE}" stroke-width="1.4" stroke-linejoin="round"`, S2 = ` stroke="${LINE}" stroke-width="2" stroke-linejoin="round"`;
  const F = Y.fair = {};

  /* ───────── 第五章得到的东西 ───────── */
  Object.assign(Y.WEAR, {
    pen: { slot: 'hand', nm: '小毛笔', art: (r) => { const [x0, y0, x1, y1] = r ? [92, 88, 101, 60] : [87, 130, 103, 99]; return `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="${LINE}" stroke-width="6.4" stroke-linecap="round"/><path d="M${x0} ${y0} L${x1} ${y1}" stroke="#ecc77e" stroke-width="4" stroke-linecap="round"/><path d="M${x0 + (x1 - x0) * .4 - 2} ${y0 + (y1 - y0) * .4} h4" stroke="#c99a4c" stroke-width="1.4"/><path d="M${x1} ${y1} q4 -6 1 -13 q-5 5 -4 13z" fill="#3e2b36" stroke="${LINE}" stroke-width="1"/><path d="M${x0} ${y0} q-5 4 -3 9 M${x0} ${y0} q-1 6 2 9" stroke="#ff6f96" stroke-width="2" fill="none" stroke-linecap="round"/>`; } },
    beanie: { slot: 'head', nm: '毛线帽', art: () => `<path d="M26 38 Q25 3 60 2 Q95 3 94 38z" fill="#ff8fab"${S2}/><path d="M38 10 Q40 24 38 36 M50 5 Q51 22 50 36 M70 5 Q69 22 70 36 M82 10 Q80 24 82 36" stroke="#ff6f96" stroke-width="2" fill="none"/><rect x="22" y="30" width="76" height="13" rx="6.5" fill="#fff0f5"${S2}/><path d="M28 36.5 h64" stroke="#ffc2d2" stroke-width="2" stroke-dasharray="3 3"/><circle cx="60" cy="-3" r="9" fill="#fff"${S2}/><circle cx="57" cy="-6" r="3" fill="#fff" stroke="#f3dce4"/>` },
    hulu: { slot: 'hand', nm: '冰糖葫芦', art: (r) => { const [x, y] = r ? [98, 84] : [94, 124]; return `<g transform="translate(${x} ${y}) rotate(14)"><path d="M0 14 V-46" stroke="#c98d5e" stroke-width="2.6" stroke-linecap="round"/>${[0, -12, -24, -36].map(dy => `<circle cy="${dy}" r="6.4" fill="url(#ghulu)"${S1}/><ellipse cx="-2.2" cy="${dy - 2.4}" rx="2" ry="1.3" fill="#fff" opacity=".85"/>`).join('')}<path d="M-6 -40 q6 -6 12 0" stroke="#fff" stroke-width="1.4" fill="none" opacity=".8"/></g>`; } },
    flake: { slot: 'head', nm: '雪花发卡', art: () => `<g transform="translate(86 24) rotate(12)"><circle r="12" fill="#e6f4ff" opacity=".8"/>${[0, 60, 120].map(a => `<path transform="rotate(${a})" d="M0 -11 V11 M-3.5 -8 L0 -5 L3.5 -8 M-3.5 8 L0 5 L3.5 8" stroke="#6fb2ee" stroke-width="2.4" stroke-linecap="round" fill="none"/>`).join('')}<circle r="2.6" fill="#fff" stroke="#6fb2ee" stroke-width="1.2"/></g>` },
    keyn: { slot: 'neck', nm: '钥匙项链', art: () => `<path d="M41 101 Q60 113 79 101" stroke="#d9a840" stroke-width="2.2" fill="none"/><g transform="translate(60 116) rotate(-14)"><circle cy="-4" r="4.6" fill="#ffd166"${S1}/><circle cy="-4" r="1.6" fill="#fff8e0"/><path d="M0 0 V11 M0 6 h3.4 M0 10 h3" stroke="${LINE}" stroke-width="3.6" stroke-linecap="round"/><path d="M0 0 V11 M0 6 h3.4 M0 10 h3" stroke="#ffd166" stroke-width="2" stroke-linecap="round"/></g>` },
    press: { slot: 'neck', nm: '小记者证', art: () => `<path d="M42 100 L56 114 M78 100 L64 114" stroke="#6fb2ee" stroke-width="2.6"/><g transform="translate(60 120) rotate(-5)"><rect x="-11" y="-8" width="22" height="17" rx="3" fill="#fff"${S1}/><rect x="-11" y="-8" width="22" height="5.4" rx="2.5" fill="#ff8fab"/><circle cx="-5" cy="2.4" r="3" fill="#ffd6e2"/><path d="M0 1 h7 M0 4.6 h5" stroke="#b9a2ad" stroke-width="1.3"/></g>` }
  });
  Y.DEFS += `<radialGradient id="ghulu" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff9a9a"/><stop offset=".6" stop-color="#e8404e"/><stop offset="1" stop-color="#b02436"/></radialGradient>`;

  /* ───────── 下雪（地图和集市上） ───────── */
  F.snow = (host, on) => {
    let s = host.querySelector(':scope > .snowfx');
    if (!on) { if (s) s.remove(); return; }
    if (s) return;
    s = Y.el('div', 'snowfx'); host.appendChild(s);
    Y.reseed(77);
    let h = '';
    for (let i = 0; i < 26; i++) { const sz = (5 + Y.rnd() * 7).toFixed(1); h += `<i style="left:${(Y.rnd() * 100).toFixed(1)}%;width:${sz}px;height:${sz}px;--dx:${((Y.rnd() - .5) * 90).toFixed(0)}px;animation-duration:${(9 + Y.rnd() * 9).toFixed(1)}s;animation-delay:${(-Y.rnd() * 18).toFixed(1)}s;opacity:${(.55 + Y.rnd() * .4).toFixed(2)}"></i>`; }
    s.innerHTML = h;
  };

  /* ───────── 地图上的集市大门 ───────── */
  const gate = () => {
    const t = Y.write.signText(0);
    return `<ellipse cy="3" rx="44" ry="8" fill="url(#gsh)"/>${[-34, 34].map(x => `<rect x="${x - 4}" y="-74" width="8" height="76" rx="3" fill="url(#gwood)" ${OL}/><path d="M${x - 6} -76 q6 -8 12 0z" fill="#fff" stroke="#c9d8ee" stroke-width="1.2"/>`).join('')}
<path d="M-40 -70 Q0 -88 40 -70" fill="none" stroke="${LINE}" stroke-width="2"/><rect x="-40" y="-80" width="80" height="26" rx="9" fill="#ff8fab" ${OL}/><rect x="-36" y="-77" width="72" height="20" rx="7" fill="#fff6f9"/><text x="0" y="-61.5" text-anchor="middle" font-size="15" fill="#c44a72" font-family="var(--fun)">${t}</text>
<path d="M-44 -82 q22 -10 44 -6 q22 -4 44 6" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>${[-30, -14, 2, 18, 32].map((x, i) => `<circle cx="${x}" cy="${-52 + (i % 2) * 3}" r="2.8" fill="${['#ffd166', '#ff8fab', '#8fd3ff'][i % 3]}" class="tw"/>`).join('')}`;
  };
  M.SPOTS.fair = {
    x: 582, y: 440, at: [582, 460], h: 100,
    vis: () => Y.has('c5hi'),
    art: gate,
    arrive: () => {
      if (!Y.write.done()) { const k = Y.write.CH.every(c => Y.has('wr_' + c.id)) ? 'fa_thank' : 'fa_shut'; M.meBubble(Y.T(k), 6000); Y.say(k); return; }
      M.meBubble(`<b>冬日集市</b><button class="pill sm" data-go="fair">进集市</button>`, 60000); Y.say('fa_door');
    }
  };

  /* ───────── 集市画面 ───────── */
  const FAIRDEFS = `<linearGradient id="fasky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe4ff"/><stop offset=".6" stop-color="#f3ecff"/><stop offset="1" stop-color="#fff0f5"/></linearGradient>
<linearGradient id="fasnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e4eefc"/></linearGradient>
<linearGradient id="faawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9fb8"/><stop offset="1" stop-color="#f27a9c"/></linearGradient>
<radialGradient id="faglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></radialGradient>`;
  const snowPine = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${Y.pine(0, 0, 1)}<path d="M-16 -40 Q0 -52 16 -40 Q8 -36 0 -40 Q-8 -35 -16 -40z M-20 -20 Q0 -32 20 -20 Q10 -15 0 -19 Q-10 -14 -20 -20z" fill="#fff" stroke="#d6e4f6" stroke-width="1"/></g>`;
  function bg() {
    Y.reseed(55);
    let h = `<rect x="-500" y="-300" width="2024" height="1200" fill="url(#fasky)"/>`;
    h += `<g transform="translate(150 40)">${Y.cloudS(.4)}</g><g transform="translate(860 64)">${Y.cloudS(.34)}</g>`;
    h += `<path d="M-500 262 Q-200 180 100 236 Q330 168 560 230 Q800 172 1100 232 Q1300 196 1524 244 V330 H-500z" fill="#f6f9ff" stroke="${LINE}" stroke-width="2"/><path d="M100 236 Q180 250 240 300 L-40 300z M560 230 Q640 250 700 300 L420 300z" fill="#dfe9fb" opacity=".8"/>`;
    [[-40, 284, .9], [60, 276, .75], [300, 270, .8], [470, 262, .7], [760, 268, .85], [990, 276, .8], [1090, 284, .9]].forEach(([x, y, s]) => h += snowPine(x, y, s));
    h += `<path d="M-500 290 Q512 266 1524 290 V900 H-500z" fill="url(#fasnow)"/><path d="M-500 290 Q512 266 1524 290" stroke="${LINE}" stroke-width="2" fill="none"/>`;
    h += `<path d="M-500 470 Q512 436 1524 470 V530 Q512 500 -500 530z" fill="#f7e6ea" opacity=".75"/>`;
    for (let i = 0; i < 30; i++) h += `<ellipse cx="${(Y.rnd() * 1300 - 140) | 0}" cy="${(310 + Y.rnd() * 300) | 0}" rx="${(4 + Y.rnd() * 10) | 0}" ry="2" fill="#d9e6f8" opacity=".7"/>`;
    for (let i = 0; i < 12; i++) { const x = 60 + i * 80 + Y.rnd() * 30, y = 486 + Math.sin(i) * 8; h += `<ellipse cx="${x}" cy="${y}" rx="4.6" ry="2.6" fill="#e2c9cf"/><ellipse cx="${x + 12}" cy="${y + 5}" rx="4.6" ry="2.6" fill="#e2c9cf"/>`; }
    /* 小火车的铁轨 */
    h += `<path d="M-500 600 H1524" stroke="#b98a64" stroke-width="5"/>${[...Array(40)].map((_, i) => `<rect x="${i * 54 - 520}" y="590" width="10" height="22" rx="2" fill="#c99a6e" ${OL}/>`).join('')}<path d="M-500 594 H1524 M-500 606 H1524" stroke="#8a8a9a" stroke-width="3"/>`;
    return h;
  }

  /* 一串彩灯（二次曲线上的点） */
  const BULB = t => { const x0 = -40, y0 = 92, cx = 512, cy = 150, x1 = 1064, y1 = 92, u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; };
  /* 日积月累：四盏灯笼 */
  const LAMPS = F.LAMPS = [
    { t: .30, ch: '瑞', k: 'rj_1', m: 'rj_1m', col: '#ff7a8a' },
    { t: .45, ch: '麦', k: 'rj_2', m: 'rj_2m', col: '#ffb057' },
    { t: .74, ch: '九', k: 'rj_3', m: 'rj_3m', col: '#ff8fc0' },
    { t: .88, ch: '云', k: 'rj_4', m: 'rj_4m', col: '#b49bff' }
  ];
  const lampArt = (o, i) => {
    const [x, y] = BULB(o.t), on = Y.has('rj' + (i + 1));
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" data-lamp="${i}" style="cursor:pointer"><path d="M0 0 V14" stroke="${LINE}" stroke-width="1.6"/>${on ? `<circle cy="40" r="40" fill="url(#faglow)" class="lglow"/>` : ''}<g class="lsw2" style="animation-delay:${-i * .7}s"><rect x="-10" y="12" width="20" height="6" rx="2" fill="#ffd166" ${OL}/><ellipse cy="40" rx="22" ry="24" fill="${o.col}" ${OL} opacity="${on ? 1 : .62}"/><path d="M0 16 V64 M-12 20 Q-18 40 -12 60 M12 20 Q18 40 12 60" stroke="#00000022" stroke-width="1.4" fill="none"/><ellipse cx="-8" cy="30" rx="4" ry="7" fill="#fff" opacity=".5"/><text y="47" text-anchor="middle" font-size="19" fill="${on ? '#fffdf2' : '#fff'}" font-family="var(--fun)">${o.ch}</text><rect x="-10" y="62" width="20" height="6" rx="2" fill="#ffd166" ${OL}/><path d="M-4 68 V80 M0 68 V82 M4 68 V80" stroke="#ff6f96" stroke-width="2"/></g><rect x="-26" y="8" width="52" height="78" fill="transparent"/></g>`;
  };
  const lights = () => {
    let h = `<path d="M-40 92 Q512 208 1064 92" fill="none" stroke="${LINE}" stroke-width="1.8"/>`;
    for (let i = 0; i <= 26; i++) { const [x, y] = BULB(i / 26); if (LAMPS.some(o => Math.abs(o.t - i / 26) < .03)) continue; h += `<circle cx="${x.toFixed(1)}" cy="${(y + 5).toFixed(1)}" r="5" fill="${['#ffd166', '#ff8fab', '#8fd3ff', '#9be5b4'][i % 4]}" ${OL} class="tw" style="animation-delay:${(-i * .37).toFixed(2)}s"/>`; }
    return h + LAMPS.map(lampArt).join('');
  };
  const banner = () => `<g transform="translate(512 26)" data-ban="1" style="cursor:pointer"><path d="M-150 10 L-170 34 L-150 58z M150 10 L170 34 L150 58z" fill="#e85d8a" ${OL}/><rect x="-150" y="0" width="300" height="66" rx="18" fill="url(#faawn)" ${OL}/><rect x="-140" y="8" width="280" height="50" rx="13" fill="#fff8fa"/><text y="46" text-anchor="middle" font-size="36" letter-spacing="8" fill="#c44a72" font-family="var(--fun)">${Y.write.signText(0)}</text>${Y.sparkle(-124, 33, 1, '#ffd166')}${Y.sparkle(124, 33, 1, '#8fd3ff')}</g>`;
  const signBoard = (x, y, w, txt, col) => `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="-20" width="${w}" height="40" rx="11" fill="${col || '#fffaf0'}" ${OL}/><rect x="${-w / 2 + 5}" y="-15" width="${w - 10}" height="30" rx="8" fill="#fff" opacity=".6"/><text y="9" text-anchor="middle" font-size="24" letter-spacing="2" fill="#8a4a3a" font-family="var(--fun)">${txt}</text></g>`;
  const doneB = (f, x, y) => Y.has(f) ? `<g transform="translate(${x} ${y})" class="fdone"><circle r="16" fill="#5cc98a" stroke="${LINE}" stroke-width="2.2"/><path d="M-7 0 L-2 5.5 L8 -6" stroke="#fff" stroke-width="3.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` : '';
  const charAt = (k, w, x, feet, o) => `<g transform="translate(${(x - w / 2).toFixed(1)} ${(feet - Y.CH_H(w)).toFixed(1)})">${Y.chara(k, w, o)}</g>`;
  const FW = k => Y.map.FOLK[k] && Y.map.FOLK[k].wear ? { wear: Y.map.FOLK[k].wear } : null;

  /* 暖心小铺（嘎嘎婶·量词） */
  F.shopIcons = {};
  const shop = () => `<g transform="translate(150 404)" data-st="shop" style="cursor:pointer"><ellipse cy="6" rx="136" ry="15" fill="url(#gsh)"/>
<rect x="-116" y="-206" width="12" height="206" rx="4" fill="url(#gwood)" ${OL}/><rect x="104" y="-206" width="12" height="206" rx="4" fill="url(#gwood)" ${OL}/>
<rect x="-104" y="-168" width="208" height="108" rx="8" fill="#fff3e2" ${OL}/><path d="M-104 -114 H104" stroke="${LINE}" stroke-width="2"/><rect x="-104" y="-117" width="208" height="6" fill="#e0aa74"/>
${F.shelfArt ? F.shelfArt() : ''}
${charAt('duck', 74, 0, -26, null)}
<path d="M-124 -64 H124 V0 H-124z" fill="#ffd9a8" ${OL}/><path d="M-124 -44 H124 M-124 -22 H124" stroke="#e8b680" stroke-width="2"/><rect x="-130" y="-70" width="260" height="12" rx="5" fill="#f4b98a" ${OL}/>
<path d="M-128 -236 H128 L120 -200 H-120z" fill="#fff" ${OL}/>${[...Array(8)].map((_, i) => `<path d="M${-128 + i * 32} -236 h16 l-2 36 h-14z" fill="url(#faawn)"/>`).join('')}${Y.scal(-120, 120, -200, 20, '#ff8fab')}
${signBoard(0, -258, 168, Y.write.signText(3), '#fff6e8')}${doneB('c5lc', 82, -276)}</g>`;
  /* 旧书摊（熊伯伯·三把钥匙） */
  const books = () => {
    let h = `<g transform="translate(408 420)" data-st="keys" style="cursor:pointer"><ellipse cy="6" rx="118" ry="13" fill="url(#gsh)"/>${charAt('bear', 84, 18, -56, null)}
<path d="M-104 -70 H104 L96 0 H-96z" fill="#8fc8f5" ${OL}/><path d="M-104 -70 H104 V-56 H-104z" fill="#6fb2ee"/>${Y.scal(-100, 100, -56, 14, '#fff')}<rect x="-108" y="-76" width="216" height="10" rx="4" fill="#f4cf9e" ${OL}/>`;
    [[-86, -76, ['#ff9fb8', '#ffd166', '#9be5b4']], [-40, -76, ['#c9a8ff', '#8fd3ff']], [44, -76, ['#ffb057', '#ff8fab', '#8fd3ff', '#fff3b0']]].forEach(([x, y, cs]) => cs.forEach((c, j) => h += `<rect x="${x - 18 + (j % 2) * 3}" y="${y - 9 - j * 9}" width="38" height="9" rx="2" fill="${c}" ${OL}/>`));
    h += `<g transform="translate(0 -82)"><path d="M0 0 Q-16 -6 -30 0 V-4 Q-16 -10 0 -4z M0 0 Q16 -6 30 0 V-4 Q16 -10 0 -4z" fill="#fffaf0" ${OL}/></g>`;
    h += `<g transform="translate(-136 -40)"><path d="M-28 40 L-8 -40 H8 L28 40" fill="none" stroke="#c98d5e" stroke-width="5"/><rect x="-30" y="-40" width="60" height="44" rx="6" fill="#4f8a72" ${OL}/><text y="-10" text-anchor="middle" font-size="19" fill="#fffdf2" font-family="var(--fun)">${Y.write.signText(2)}</text></g>`;
    return h + charAt('mili', 72, -60, 56, { wear: { face: 'glasses', hand: 'book' } }) + doneB('c5kz', -104, -80) + '</g>';
  };
  /* 冰糖葫芦车（松果·拼字） */
  const cart = () => {
    const signed = Y.has('c5hu');
    let h = `<g transform="translate(650 410)" data-st="hulu" style="cursor:pointer"><ellipse cy="8" rx="110" ry="13" fill="url(#gsh)"/>
<rect x="-84" y="-160" width="8" height="110" fill="url(#gwood)" ${OL}/><rect x="76" y="-160" width="8" height="110" fill="url(#gwood)" ${OL}/>
<path d="M-100 -186 Q0 -214 100 -186 L92 -158 H-92z" fill="#fff" ${OL}/>${[...Array(6)].map((_, i) => `<path d="M${-96 + i * 32} -188 q16 -6 16 -6 l-1 32 h-15z" fill="#ff6b6b"/>`).join('')}${Y.scal(-92, 92, -158, 23, '#ff6b6b')}
${signBoard(0, -214, 150, signed ? '冰糖葫芦' : '冰糖？芦', '#fff6e8')}${doneB('c5hu', 74, -232)}
<path d="M-92 -60 H92 L84 -4 H-84z" fill="#f4cf9e" ${OL}/><path d="M-80 -40 H80 M-80 -22 H80" stroke="#e0aa74" stroke-width="2"/><rect x="-98" y="-66" width="196" height="10" rx="4" fill="#e0aa74" ${OL}/>
${[-58, 58].map(x => `<g transform="translate(${x} 0)"><circle r="20" fill="#fff" ${OL}/><circle r="13" fill="none" stroke="#c98d5e" stroke-width="3"/><circle r="4" fill="#c98d5e"/></g>`).join('')}
<g transform="translate(-30 -66)"><rect x="-6" y="-60" width="12" height="64" rx="5" fill="#f6d27c" ${OL}/>${[[-22, -70, -20], [-8, -80, -8], [8, -82, 6], [22, -72, 18], [0, -92, 0]].map(([x, y, r]) => `<g transform="translate(0 -40) rotate(${r})"><path d="M0 0 V${y + 40}" stroke="#c98d5e" stroke-width="2"/>${[0, 1, 2, 3].map(j => `<circle cy="${y + 46 + j * 9}" r="5.4" fill="url(#ghulu)" stroke="${LINE}" stroke-width="1"/>`).join('')}</g>`).join('')}</g>
<g transform="translate(36 -76)"><ellipse rx="24" ry="9" fill="#fff" ${OL}/><text y="5" text-anchor="middle" font-size="14" fill="#c44a72" font-family="var(--fun)">拼字锅</text></g>`;
    return h + charAt('squ', 70, 116, 34, null) + '</g>';
  };
  /* 雪人乐园（刷刷·反义词） */
  const snowman = (o, x, y) => {
    const hgt = o.tall === 1 ? 1.18 : o.tall === 0 ? .78 : 1, wid = o.fat === 1 ? 1.2 : o.fat === 0 ? .8 : 1;
    const r1 = 34 * wid, r2 = 24 * wid, b1 = -34 * hgt, b2 = b1 * 2 - 18 * hgt;
    let h = `<g transform="translate(${x} ${y})"><ellipse cy="4" rx="${r1 + 12}" ry="9" fill="url(#gsh)"/><ellipse cy="${b1}" rx="${r1}" ry="${34 * hgt}" fill="#fff" stroke="#9fb6d6" stroke-width="2"/><ellipse cx="${-r1 * .35}" cy="${b1 - 14 * hgt}" rx="${r1 * .3}" ry="${10 * hgt}" fill="#f2f8ff"/><ellipse cy="${b2}" rx="${r2}" ry="${24 * hgt}" fill="#fff" stroke="#9fb6d6" stroke-width="2"/>`;
    const ey = b2 - 4 * hgt;
    h += o.eye === 0 ? `<path d="M-11 ${ey} q4 4 8 0 M3 ${ey} q4 4 8 0" stroke="#3e2b36" stroke-width="2.4" fill="none" stroke-linecap="round"/>` : o.eye === 1 ? `<circle cx="-8" cy="${ey}" r="4" fill="#3e2b36"/><circle cx="8" cy="${ey}" r="4" fill="#3e2b36"/><circle cx="-6.6" cy="${ey - 1.6}" r="1.3" fill="#fff"/><circle cx="9.4" cy="${ey - 1.6}" r="1.3" fill="#fff"/>` : `<circle cx="-8" cy="${ey}" r="2.6" fill="#3e2b36"/><circle cx="8" cy="${ey}" r="2.6" fill="#3e2b36"/>`;
    h += `<path d="M0 ${ey + 4} l14 3 l-14 3z" fill="#ff9f43" stroke="${LINE}" stroke-width="1.2"/><circle cx="-15" cy="${ey + 8}" r="3.6" fill="#ffb0c4" opacity=".8"/><circle cx="15" cy="${ey + 8}" r="3.6" fill="#ffb0c4" opacity=".8"/>`;
    const ny = b2 + 20 * hgt;
    if (o.scarf != null) h += `<path d="M${-r2 - 2} ${ny - 4} Q0 ${ny + 6} ${r2 + 2} ${ny - 4} L${r2 + 2} ${ny + 4} Q0 ${ny + 14} ${-r2 - 2} ${ny + 4}z" fill="#ff6b6b" ${OL}/><path d="M${r2 * .5} ${ny + 4} l${o.scarf ? 6 : 3} ${o.scarf ? 46 : 16} l10 -2 l-6 ${o.scarf ? -44 : -14}z" fill="#ff6b6b" ${OL}/>`;
    const hy = b2 - 22 * hgt;
    if (o.hat != null) h += `<rect x="-20" y="${hy - 4}" width="40" height="7" rx="3" fill="${o.hat ? '#3e2b36' : '#fff'}" stroke="${o.hat ? LINE : '#9fb6d6'}" stroke-width="2"/><rect x="-13" y="${hy - 30}" width="26" height="28" rx="4" fill="${o.hat ? '#3e2b36' : '#fff'}" stroke="${o.hat ? LINE : '#9fb6d6'}" stroke-width="2"/><rect x="-13" y="${hy - 12}" width="26" height="6" fill="#ff8fab"/>`;
    h += `<path d="M${-r1 + 4} ${b1 - 10} l-26 -18 M${r1 - 4} ${b1 - 10} l26 -18" stroke="#a06a44" stroke-width="3.2" stroke-linecap="round"/>`;
    return h + '</g>';
  };
  F.snowman = snowman;
  F.BRO = { tall: 1, fat: 1, scarf: 1, hat: 1, eye: 1 };
  const park = () => {
    const done = Y.has('c5sn'), di = done ? { tall: 0, fat: 0, scarf: 0, hat: 0, eye: 0 } : null;
    let h = `<g transform="translate(872 420)" data-st="snow" style="cursor:pointer"><ellipse cy="10" rx="124" ry="14" fill="url(#gsh)"/>
<g transform="translate(88 -164)"><rect x="-4" y="0" width="8" height="164" rx="3" fill="url(#gwood)" ${OL}/>${signBoard(0, 0, 120, '雪人乐园', '#eaf4ff')}</g>${doneB('c5sn', 146, -182)}
${snowman(F.BRO, -56, 0)}`;
    h += done ? snowman(di, 22, 6) : `<g transform="translate(22 6)"><ellipse cy="-14" rx="36" ry="18" fill="#fff" stroke="#9fb6d6" stroke-width="2"/><path d="M28 -14 L46 -62" stroke="#c98d5e" stroke-width="4" stroke-linecap="round"/><path d="M38 -60 h18 l-4 -16 h-10z" fill="#8fd3ff" ${OL}/></g>`;
    return h + charAt('shua', 70, 70, 60, FW('shua')) + '</g>';
  };
  /* 小火车：停在右边的小站 */
  const train = () => `<g transform="translate(560 600)" data-train="1" style="cursor:pointer"><g class="trainmv"><ellipse cx="150" cy="4" rx="200" ry="10" fill="url(#gsh)"/>
<g class="rider" style="display:none"><g transform="translate(30 ${(-22 - Y.CH_H(60)).toFixed(1)})"></g></g>
${[[60, '#9be5b4'], [170, '#8fd3ff']].map(([x, c]) => `<g transform="translate(${x} 0)"><rect x="-48" y="-46" width="96" height="40" rx="10" fill="${c}" ${OL}/><rect x="-40" y="-40" width="80" height="12" rx="5" fill="#fff" opacity=".55"/>${[-26, 26].map(w => `<circle cx="${w}" cy="-4" r="9" fill="#5a4a58" ${OL}/><circle cx="${w}" cy="-4" r="3" fill="#ffd166"/>`).join('')}</g>`).join('')}
<g transform="translate(290 0)"><rect x="-56" y="-60" width="80" height="54" rx="10" fill="#ff8fab" ${OL}/><rect x="-46" y="-96" width="44" height="40" rx="8" fill="#ffd6e2" ${OL}/><rect x="-40" y="-90" width="32" height="20" rx="5" fill="#d8f2ff" stroke="${LINE}" stroke-width="1.6"/><path d="M24 -48 H44 Q52 -48 52 -38 V-14 H24z" fill="#ff6f96" ${OL}/><rect x="2" y="-80" width="14" height="24" rx="3" fill="#5a4a58" ${OL}/><rect x="-2" y="-86" width="22" height="8" rx="3" fill="#5a4a58" ${OL}/>${[-36, -6, 30].map(w => `<circle cx="${w}" cy="-4" r="${w === 30 ? 8 : 11}" fill="#5a4a58" ${OL}/><circle cx="${w}" cy="-4" r="3.4" fill="#ffd166"/>`).join('')}<circle cx="44" cy="-30" r="5" fill="#fff3b0" ${OL}/><g class="puffs"><circle cx="9" cy="-96" r="8" fill="#fff" opacity=".9"/><circle cx="20" cy="-112" r="11" fill="#fff" opacity=".7"/><circle cx="36" cy="-128" r="14" fill="#fff" opacity=".5"/></g></g>
</g>
<g transform="translate(-58 -116)">${signBoard(0, 0, 112, Y.write.signText(1), '#fff6e8')}<rect x="-3" y="20" width="6" height="96" fill="url(#gwood)" ${OL}/></g><rect x="-116" y="-140" width="476" height="150" fill="transparent"/></g>`;

  let root, svg, live, tip, card, busy = false, cardT = 0;
  F.draw = () => {
    if (!live) return;
    live.innerHTML = lights() + banner() + shop() + books() + cart() + park() + train() + `<g class="fme">${charAt(Y.S.pick || 'bun', 74, 420, 548, { wear: Y.S.wear })}</g>`;
    const rider = live.querySelector('.rider > g'); if (rider) rider.innerHTML = Y.me(60);
  };

  /* 下一件事是什么 */
  const NEXT = [['c5lc', 'fa_n1'], ['c5kz', 'fa_n2'], ['c5hu', 'fa_n3'], ['c5sn', 'fa_n4']];
  F.allStalls = () => NEXT.every(([f]) => Y.has(f));
  F.check = async () => {
    F.draw();
    if (F.allStalls() && !Y.has('c5f')) { Y.set('c5f'); busy = true; await Y.chat([['yeye', 'fa_all1'], ['yeye', 'fa_all2']]); busy = false; Y.map.updHud(); tip.set(Y.paper.want() ? 'fa_post' : 'fa_back', true); return; }
    const n = NEXT.find(([f]) => !Y.has(f));
    tip.set(n ? n[1] : Y.paper.want() ? 'fa_post' : 'fa_back', !n && !Y.paper.want());
  };

  /* 灯笼：点亮，念一句，再说说意思 */
  const tapLamp = async i => {
    const o = LAMPS[i], first = !Y.has('rj' + (i + 1));
    Y.set('rj' + (i + 1)); Y.sfx('ding');
    if (first) F.draw();
    clearTimeout(cardT);
    card.hidden = false;
    card.innerHTML = `<b>日积月累</b><p class="rj-s">${Y.T(o.k)}</p><p class="rj-m">${Y.T(o.m)}</p><button class="rp sm" aria-label="再听一遍">${Y.SPK}</button>`;
    card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop');
    card.onclick = e => { e.stopPropagation(); if (e.target.closest('.rp')) { Y.hush(); Y.sayGap(500, o.k, o.m); } else { card.hidden = true; Y.hush(); } };
    const g = live.querySelector(`[data-lamp="${i}"]`); if (g) { const [x, y] = BULB(o.t); const [sx, sy] = Y.toScreen(x, y + 40); Y.hearts(root, sx, sy, 6, '✦'); }
    await Y.sayGap(500, o.k, o.m);
    if (first && LAMPS.every((_, j) => Y.has('rj' + (j + 1)))) { await Y.talk('yeye', 'rj_all'); }
    cardT = setTimeout(() => { card.hidden = true; }, 6000);
  };

  /* 小火车：坐一圈 */
  const ride = async () => {
    if (busy) return; busy = true;
    const mv = live.querySelector('.trainmv'), me = live.querySelector('.fme'), rider = live.querySelector('.rider');
    me.style.display = 'none'; rider.style.display = '';
    mv.classList.remove('ride'); void mv.getBoundingClientRect(); mv.classList.add('ride');
    Y.sfx('pop'); Y.say('fa_train');
    await new Promise(r => setTimeout(r, 6200));
    if (Y.cur !== 'fair') { busy = false; return; }
    mv.classList.remove('ride'); me.style.display = ''; rider.style.display = 'none';
    busy = false;
    if (!Y.has('c5ride')) { Y.set('c5ride'); tip.set('fa_train2'); }
  };

  Y.scenes.fair = {
    mood: 'day',
    async build(r) {
      root = r;
      svg = Y.newSvg(r, '下雪的冬日集市：暖心小铺、旧书摊、冰糖葫芦车、雪人乐园，还有一列小火车');
      const b = Y.bake(bg(), -500, -300, 2024, 1200, FAIRDEFS);
      svg.innerHTML = `<defs>${FAIRDEFS}</defs>${b.tag}<g class="flive"></g>`;
      live = svg.querySelector('.flive');
      F.snow(r, true);
      card = Y.el('div', 'rj-card'); card.hidden = true; r.appendChild(card);
      tip = Y.yeyeTip(r, 'fair', null, { fold: true });
      Y.backBtn(r);
      svg.addEventListener('click', e => {
        if (busy) return;
        const l = e.target.closest('[data-lamp]'); if (l) { tapLamp(+l.dataset.lamp); return; }
        if (e.target.closest('[data-ban]')) { Y.sfx('tap'); Y.say('fa_ban'); return; }
        if (e.target.closest('[data-train]')) { ride(); return; }
        const s = e.target.closest('[data-st]'); if (s) { Y.sfx('page'); card.hidden = true; F.open(s.dataset.st); }
      });
      await b.ready;
    },
    async enter() {
      busy = false; F.draw(); card.hidden = true;
      if (!Y.has('fa_seen')) { Y.set('fa_seen'); tip.set('fa_in'); return; }
      F.check();
    },
    leave() { Y.hush(); Y.closeSheet(); clearTimeout(cardT); }
  };
  F.tip = k => tip && tip.set(k);
}
