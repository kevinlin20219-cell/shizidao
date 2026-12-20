'use strict';
/* 拾字岛 · 我的小屋（室内）：衣橱换装、字本、词语罐；能走动，点家具有小反应 */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL;
  const H = Y.home = {};
  const VPX = 512, VPY = -84, BACK = 330;
  /* 地板上的透视：后墙脚下的 x 投到 y 那一行 */
  const px = (xb, y) => VPX + (xb - VPX) * (y - VPY) / (BACK - VPY);
  const rowY = n => VPY + 414 * 10 / (10 - n);

  const HDEFS = `<pattern id="hstripe" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="48" height="48" fill="#ffe3ec"/><rect width="24" height="48" fill="#ffd0de"/><path d="M36 10 C33 8 33.6 5.6 35 5.8 Q36 6 36 7 Q36 6 37 5.8 C38.4 5.6 39 8 36 10z" fill="#fff" opacity=".8"/><circle cx="36" cy="34" r="1.6" fill="#fff" opacity=".8"/><path d="M1 0 V48 M23 0 V48" stroke="#ffc1d3" stroke-width="1"/></pattern>
<pattern id="hstripeS" width="40" height="48" patternUnits="userSpaceOnUse"><rect width="40" height="48" fill="#f7cad9"/><rect width="20" height="48" fill="#efb6c9"/></pattern>
<linearGradient id="hwain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf4"/><stop offset="1" stop-color="#f6e6d8"/></linearGradient>
<linearGradient id="hmint" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dff8ec"/><stop offset=".55" stop-color="#b6ebd6"/><stop offset="1" stop-color="#8fd8bd"/></linearGradient>
<linearGradient id="hmintT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2fffa"/><stop offset="1" stop-color="#c9f2e2"/></linearGradient>
<linearGradient id="hpink" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe6ee"/><stop offset=".55" stop-color="#ffc2d4"/><stop offset="1" stop-color="#f7a3bd"/></linearGradient>
<linearGradient id="hpinkT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4f7"/><stop offset="1" stop-color="#ffd6e2"/></linearGradient>
<linearGradient id="hlil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1e8ff"/><stop offset="1" stop-color="#cdb8f4"/></linearGradient>
<linearGradient id="hmirror" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6fdff"/><stop offset=".5" stop-color="#cdeefc"/><stop offset="1" stop-color="#a9d8f2"/></linearGradient>
<linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fdcf6"/><stop offset=".7" stop-color="#ffe9c8"/><stop offset="1" stop-color="#ffd2a8"/></linearGradient>
<linearGradient id="hbeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></linearGradient>
<linearGradient id="hgold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2b8"/><stop offset="1" stop-color="#eeb446"/></linearGradient>
<radialGradient id="hrug" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#fff6fb"/><stop offset=".7" stop-color="#e9dcff"/><stop offset="1" stop-color="#d3c0fa"/></radialGradient>
<radialGradient id="hvig" cx=".5" cy=".5" r=".7"><stop offset=".65" stop-color="#6a2f52" stop-opacity="0"/><stop offset="1" stop-color="#6a2f52" stop-opacity=".22"/></radialGradient>
<radialGradient id="hlamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff1b8" stop-opacity=".9"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
<linearGradient id="hjar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eafaff" stop-opacity=".9"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".35"/><stop offset="1" stop-color="#c9ecfb" stop-opacity=".9"/></linearGradient>`;

  /* ───────── 墙、地板 ───────── */
  function room() {
    let m = '';
    /* 后墙 */
    m += `<rect x="150" y="-260" width="724" height="${BACK + 260}" fill="url(#hstripe)"/>`;
    m += `<rect x="150" y="-260" width="724" height="${BACK + 260}" fill="url(#hvig)" opacity=".4"/>`;
    /* 两边的墙（透视） */
    const L = `M-500 -260 H150 V${BACK} L${px(150, 900)} 900 H-500z`, R = `M874 -260 H1524 V900 H${px(874, 900)} L874 ${BACK}z`;
    m += `<path d="${L}" fill="url(#hstripeS)"/><path d="${R}" fill="url(#hstripeS)"/>`;
    /* 墙裙：后墙一段、两边透视一段 */
    const wy = 248, wl = (x, y0) => VPY + (y0 - VPY) * (x - VPX) / (150 - VPX);
    m += `<rect x="150" y="${wy}" width="724" height="${BACK - wy}" fill="url(#hwain)" stroke="${LINE}" stroke-width="1.6"/>`;
    for (let i = 0; i < 6; i++) { const x = 162 + i * 118.6; m += `<rect x="${x.toFixed(1)}" y="${wy + 14}" width="104" height="${BACK - wy - 30}" rx="6" fill="none" stroke="#ead5c2" stroke-width="2.4"/><rect x="${(x + 4).toFixed(1)}" y="${wy + 18}" width="96" height="6" rx="3" fill="#fff" opacity=".8"/>`; }
    m += `<rect x="146" y="${wy - 8}" width="732" height="11" rx="4" fill="#fff" stroke="${LINE}" stroke-width="1.6"/>`;
    [[150, -1], [874, 1]].forEach(([x0, d]) => {
      const xf = x0 + d * 380, yTop = VPY + (wy - VPY) * (xf - VPX) / (x0 - VPX), yBot = VPY + (BACK - VPY) * (xf - VPX) / (x0 - VPX);
      m += `<path d="M${x0} ${wy} L${xf} ${yTop.toFixed(1)} L${xf} ${yBot.toFixed(1)} L${x0} ${BACK}z" fill="url(#hwain)" stroke="${LINE}" stroke-width="1.6"/>`;
      m += `<path d="M${x0} ${wy - 8} L${xf} ${(yTop - 8 * (xf - VPX) / (x0 - VPX)).toFixed(1)} L${xf} ${(yTop + 4).toFixed(1)} L${x0} ${wy + 3}z" fill="#fff" stroke="${LINE}" stroke-width="1.6"/>`;
    });
    /* 屋角的线 */
    m += `<path d="M150 -260 V${BACK} M874 -260 V${BACK}" stroke="#d98fab" stroke-width="2" opacity=".6"/>`;
    /* 地板：透视的格子 */
    let fl = '';
    const N = 14, w0 = 724 / 10;
    for (let r = 0; r < 6; r++) {
      const y0 = rowY(r), y1 = Math.min(rowY(r + 1), 1000);
      for (let c = -N; c < 10 + N; c++) {
        const a = 150 + c * w0, b = a + w0;
        const pts = [[px(a, y0), y0], [px(b, y0), y0], [px(b, y1), y1], [px(a, y1), y1]].map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L');
        fl += `<path d="M${pts}z" fill="${(r + c) % 2 ? '#ffd3df' : '#fff7f0'}" stroke="#f4c9d6" stroke-width="1"/>`;
        if ((r + c) % 2 === 0) { const q = [[px(a + 8, y0 + 4), y0 + 4], [px(a + 26, y0 + 4), y0 + 4], [px(a + 8, y0 + 4 + (y1 - y0) * .35), y0 + 4 + (y1 - y0) * .35]]; fl += `<path d="M${q.map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L')}z" fill="#fff" opacity=".55"/>`; }
      }
    }
    m += `<g clip-path="url(#hflc)">${fl}`;
    /* 地板的反光、窗户投下来的光 */
    m += `<path d="M300 ${BACK} H470 L640 760 H330z" fill="url(#hbeam)"/>`;
    m += `<ellipse cx="512" cy="${BACK + 10}" rx="420" ry="26" fill="#7a3c56" opacity=".12"/></g>`;
    m += `<path d="M150 ${BACK} H874" stroke="${LINE}" stroke-width="2"/><rect x="150" y="${BACK - 10}" width="724" height="10" fill="#fff" stroke="${LINE}" stroke-width="1.4"/>`;
    /* 地毯 */
    m += `<g transform="translate(512 522)"><ellipse cy="8" rx="250" ry="62" fill="#7a3c56" opacity=".1"/><path d="${scallopEll(240, 66, 26)}" fill="#fff" ${OL}/><ellipse rx="226" ry="58" fill="url(#hrug)"/><ellipse rx="196" ry="46" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/><ellipse rx="150" ry="34" fill="none" stroke="#c9b2f2" stroke-width="2"/>${[0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3 + .3; return Y.heartP(Math.cos(a) * 172, Math.sin(a) * 40, 2.4, '#ffb3c9'); }).join('')}<g transform="scale(1 .3)">${Y.heartP(0, 0, 7, '#ffc6d8')}</g></g>`;
    return m;
  }
  /* 花边椭圆（地毯边） */
  const scallopEll = (rx, ry, n) => { let d = ''; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, b = (i + .5) / n * Math.PI * 2; const x = Math.cos(a) * rx, y = Math.sin(a) * ry, cx = Math.cos(b) * (rx + 14), cy = Math.sin(b) * (ry + 6); d += i ? ` Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}` : `M${x.toFixed(1)} ${y.toFixed(1)}`; } return d + 'z'; };

  /* ───────── 窗户、架子、挂钟、小灯串 ───────── */
  function wallDeco() {
    let m = '';
    /* 小灯串 */
    m += `<path d="M150 24 Q330 74 512 30 Q694 74 874 24" stroke="#c8a0b4" stroke-width="2" fill="none"/>`;
    for (let i = 0; i <= 18; i++) { const t = i / 18, seg = t < .5 ? t * 2 : (t - .5) * 2, x0 = t < .5 ? 150 : 512, x1 = t < .5 ? 512 : 874, cx = t < .5 ? 330 : 694; const x = (1 - seg) ** 2 * x0 + 2 * seg * (1 - seg) * cx + seg * seg * x1, y = (1 - seg) ** 2 * (t < .5 ? 24 : 30) + 2 * seg * (1 - seg) * 74 + seg * seg * (t < .5 ? 30 : 24); m += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><rect x="-2.5" y="-1" width="5" height="4" rx="1" fill="#b98aa0"/><ellipse cy="8" rx="4.4" ry="6" fill="${['#ffb3c9', '#fff0a0', '#b8f0dc', '#d9c8ff'][i % 4]}" stroke="${LINE}" stroke-width="1.2"/><ellipse cx="-1.4" cy="6" rx="1.2" ry="2" fill="#fff" opacity=".85"/></g>`; }
    /* 窗户：窗外是秋天的小岛 */
    m += `<g transform="translate(380 150)"><path d="M-104 108 V-30 Q-104 -116 0 -116 Q104 -116 104 -30 V108z" fill="#fff" ${OL}/>
<clipPath id="hwc"><path d="M-90 100 V-28 Q-90 -102 0 -102 Q90 -102 90 -28 V100z"/></clipPath>
<g clip-path="url(#hwc)"><rect x="-100" y="-110" width="200" height="220" fill="url(#hsky)"/><circle cx="54" cy="-60" r="44" fill="url(#hsun)"/><circle cx="54" cy="-60" r="14" fill="#fff6c9"/>
<g class="drift"><g transform="translate(-40 -66)">${Y.cloudS(.38)}</g></g>
<path d="M-100 70 Q-50 30 0 50 Q50 24 100 52 V110 H-100z" fill="#7fd0e6"/><path d="M-100 64 Q-50 22 0 42 Q50 18 100 44" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>
<path d="M-100 82 Q-60 50 -20 60 Q20 46 60 62 Q86 56 100 64 V110 H-100z" fill="#b9e08c" stroke="${LINE}" stroke-width="1.6"/>
${Y.tree(-48, 74, .62, 'gmaple')}${Y.tree(10, 66, .5, 'gyel')}${Y.tree(62, 78, .58, 'gmaple')}
<g class="wleaf">${[0, 1, 2, 3].map(i => `<g transform="translate(${-60 + i * 40} ${-30 + (i % 2) * 30}) scale(.4) rotate(${i * 40})">${Y.LEAF(20)}</g>`).join('')}</g></g>
<path d="M0 -102 V100 M-90 0 H90" stroke="#fff" stroke-width="8"/><path d="M0 -102 V100 M-90 0 H90" stroke="${LINE}" stroke-width="1.4" opacity=".35"/>
<path d="M-90 100 V-28 Q-90 -102 0 -102 Q90 -102 90 -28 V100z" fill="none" stroke="${LINE}" stroke-width="2"/>
<path d="M-78 -60 Q-60 -92 -24 -98" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
<rect x="-122" y="104" width="244" height="16" rx="6" fill="#fff" ${OL}/><rect x="-116" y="106" width="232" height="4" rx="2" fill="#fff6ee"/>
${pot(-74, 104, '#ff8fab')}${pot(76, 104, '#ffd166')}
<path d="M-124 -120 Q-112 0 -138 116 L-110 116 Q-92 20 -100 -120z" fill="url(#hpink)" ${OL}/><path d="M124 -120 Q112 0 138 116 L110 116 Q92 20 100 -120z" fill="url(#hpink)" ${OL}/>
<path d="M-120 -40 q14 6 24 0 M120 -40 q-14 6 -24 0" stroke="#ff7fa3" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M-132 -128 H132 V-110 Q118 -92 104 -110 Q90 -92 76 -110 Q62 -92 48 -110 Q34 -92 20 -110 Q6 -92 -8 -110 Q-22 -92 -36 -110 Q-50 -92 -64 -110 Q-78 -92 -92 -110 Q-106 -92 -120 -110 Q-126 -100 -132 -110z" fill="#ffc6d6" ${OL}/>
<rect x="-140" y="-136" width="280" height="10" rx="5" fill="url(#gwood)" ${OL}/><circle cx="-140" cy="-131" r="7" fill="url(#hgold)" ${OL}/><circle cx="140" cy="-131" r="7" fill="url(#hgold)" ${OL}/></g>`;
    /* 挂钟 */
    m += `<g transform="translate(548 92)"><circle r="30" fill="#fff" ${OL}/><circle r="24" fill="#fff8f0" stroke="#ffc6d6" stroke-width="3"/>${[0, 1, 2, 3].map(i => `<circle cx="${(17 * Math.sin(i * Math.PI / 2)).toFixed(1)}" cy="${(-17 * Math.cos(i * Math.PI / 2)).toFixed(1)}" r="2.2" fill="#e48fab"/>`).join('')}<path d="M0 0 V-13 M0 0 L9 5" stroke="${LINE}" stroke-width="2.6" stroke-linecap="round"/><circle r="2.6" fill="#ff7fa3"/><path d="M-20 -24 l-8 -8 M20 -24 l8 -8" stroke="${LINE}" stroke-width="2" stroke-linecap="round"/><circle cx="-29" cy="-33" r="6" fill="url(#hgold)" ${OL}/><circle cx="29" cy="-33" r="6" fill="url(#hgold)" ${OL}/><ellipse cx="-10" cy="-14" rx="8" ry="4" fill="#fff" opacity=".8" transform="rotate(-30 -10 -14)"/></g>`;
    /* 墙上的架子：书、小盆栽、相框 */
    m += `<g transform="translate(720 160)"><path d="M-110 0 H110 V12 H-110z" fill="url(#gwood)" ${OL}/><path d="M-90 12 v14 l10 -14 M90 12 v14 l-10 -14" fill="#e3b58c" ${OL}/>
${[['#9fd0f7', 14, 44], ['#ffb3c9', 12, 50], ['#ffd166', 15, 40], ['#c9a8ff', 11, 46], ['#b8f0dc', 13, 42]].map(([c, w, h], i, a) => { const x = -100 + a.slice(0, i).reduce((s, b) => s + b[1] + 2, 0); return `<rect x="${x}" y="${-h}" width="${w}" height="${h}" rx="3" fill="${c}" stroke="${LINE}" stroke-width="1.6"/><path d="M${x + 2} ${-h + 8} H${x + w - 2} M${x + 2} ${-12} H${x + w - 2}" stroke="#fff" stroke-width="1.6" opacity=".8"/>`; }).join('')}
<g transform="translate(10 0)"><path d="M-16 0 L-13 -22 H13 L16 0z" fill="#ffffff" ${OL}/><path d="M-13 -22 H13 L12 -16 H-12z" fill="#ffc6d6"/>${Y.union([[-8, -32, 9], [6, -36, 10], [0, -46, 9]], 'url(#gtree)', 1.6)}<circle cx="-2" cy="-40" r="2.6" fill="#ff8fab"/></g>
<g transform="translate(70 -4)"><rect x="-26" y="-50" width="52" height="50" rx="6" fill="url(#hgold)" ${OL}/><rect x="-20" y="-44" width="40" height="38" rx="3" fill="#e9f7ff"/><g transform="translate(0 -18)"><path d="M-17 12 Q-6 -4 6 6 Q12 0 17 6 V14 H-17z" fill="#b9e08c"/><circle cx="8" cy="-12" r="5" fill="#ffd166"/></g><g transform="translate(-6 -22) scale(.3)">${Y.LEAF(20)}</g></g></g>`;
    return m;
  }
  const pot = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M-14 0 L-11 -20 H11 L14 0z" fill="${c}" ${OL}/><rect x="-13" y="-24" width="26" height="6" rx="3" fill="#fff" ${OL}/>${[[-8, -34, '#ff6f96'], [0, -40, '#fff'], [8, -34, '#c9a8ff']].map(([a, b, f]) => `<path d="M${a} -24 V${b + 4}" stroke="#6fb35e" stroke-width="2"/>${[0, 72, 144, 216, 288].map(r => `<circle cx="${(a + 4 * Math.cos(r * Math.PI / 180)).toFixed(1)}" cy="${(b + 4 * Math.sin(r * Math.PI / 180)).toFixed(1)}" r="3.4" fill="${f}" stroke="${LINE}" stroke-width=".8"/>`).join('')}<circle cx="${a}" cy="${b}" r="2.2" fill="#ffd166"/>`).join('')}</g>`;

  /* ───────── 家具 ───────── */
  /* 衣橱：薄荷绿，门上有一面椭圆镜子 */
  const wardrobe = () => `<g class="hit" data-h="wardrobe" transform="translate(246 396)"><ellipse cy="4" rx="104" ry="16" fill="url(#gsh)"/>
<rect x="-84" y="-18" width="12" height="20" rx="4" fill="url(#hgold)" ${OL}/><rect x="72" y="-18" width="12" height="20" rx="4" fill="url(#hgold)" ${OL}/>
<path d="M-90 -14 V-244 Q-90 -262 -72 -262 H72 Q90 -262 90 -244 V-14 Q90 -4 80 -4 H-80 Q-90 -4 -90 -14z" fill="url(#hmint)" ${OL}/>
<path d="M-90 -244 Q-90 -262 -72 -262 H72 Q90 -262 90 -244 V-236 H-90z" fill="url(#hmintT)"/>
<path d="M-60 -262 Q-40 -298 0 -296 Q40 -298 60 -262z" fill="url(#hmint)" ${OL}/>${Y.heartP(0, -278, 2.6, '#ff8fab')}<path d="M-46 -268 Q0 -296 46 -268" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>
<path d="M0 -236 V-30" stroke="${LINE}" stroke-width="2"/><rect x="-80" y="-236" width="160" height="206" rx="10" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>
<g transform="translate(-40 -134)"><ellipse rx="30" ry="74" fill="#fff" ${OL}/><ellipse rx="24" ry="67" fill="url(#hmirror)"/><path d="M-14 -40 Q-18 -6 -10 30" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"/><path d="M-4 -52 Q-6 -36 -2 -24" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></g>
<g transform="translate(40 -134)"><rect x="-28" y="-80" width="56" height="150" rx="14" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/><path d="M-16 -54 Q0 -66 16 -54 M-16 -40 Q0 -52 16 -40" stroke="#7ecdb0" stroke-width="2" fill="none"/>${Y.heartP(0, 10, 3, '#ffffff')}</g>
<g transform="translate(-10 -134)">${Y.heartP(0, 0, 1.6, '#ffd166')}</g><g transform="translate(10 -134)">${Y.heartP(0, 0, 1.6, '#ffd166')}</g>
<rect x="-90" y="-30" width="180" height="26" rx="6" fill="url(#hmintT)" ${OL}/><rect x="-20" y="-22" width="40" height="8" rx="4" fill="url(#hgold)" stroke="${LINE}" stroke-width="1.2"/>
<path d="M-80 -250 Q-82 -150 -76 -40" stroke="#fff" stroke-width="5" fill="none" opacity=".65" stroke-linecap="round"/>
<g transform="translate(92 -170)"><path d="M0 0 h10 v6 h-10" fill="none" stroke="${LINE}" stroke-width="2"/><path d="M10 3 Q24 0 22 -10" stroke="#c48e60" stroke-width="2" fill="none"/></g>
<g transform="translate(110 -60)"><rect x="-10" y="-28" width="22" height="30" rx="5" fill="#ffd166" ${OL}/><path d="M-10 -20 H12" stroke="#fff" stroke-width="2"/><path d="M-6 -28 Q1 -40 8 -28" stroke="${LINE}" stroke-width="2" fill="none"/></g>
<rect class="hz" x="-100" y="-300" width="200" height="304" fill="transparent"/></g>`;

  /* 书桌：上面放着字本和词语罐，还有一盏台灯 */
  const desk = () => `<g transform="translate(700 404)"><ellipse cy="6" rx="112" ry="16" fill="url(#gsh)"/>
<path d="M-92 -70 V0 M92 -70 V0 M-78 -60 V-4 M78 -60 V-4" stroke="${LINE}" stroke-width="9" stroke-linecap="round"/><path d="M-92 -70 V0 M92 -70 V0 M-78 -60 V-4 M78 -60 V-4" stroke="#ffc6d6" stroke-width="5" stroke-linecap="round"/>
<path d="M-96 -76 H96 V-104 H-96z" fill="url(#hpink)" ${OL}/>${[-46, 46].map(x => `<rect x="${x - 34}" y="-100" width="68" height="20" rx="5" fill="#fff4f7" stroke="${LINE}" stroke-width="1.4"/>${Y.heartP(x, -89, 1.5, '#ff8fab')}`).join('')}
<path d="M-106 -104 L-90 -124 H90 L106 -104z" fill="url(#hpinkT)" ${OL}/><path d="M-96 -112 L-86 -121 H86" stroke="#fff" stroke-width="3" fill="none" opacity=".8" stroke-linecap="round"/>
<g class="hit" data-h="lamp" transform="translate(70 -118)"><ellipse cy="0" rx="16" ry="5" fill="#fff" ${OL}/><path d="M0 -2 Q-4 -40 -24 -52" stroke="${LINE}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M0 -2 Q-4 -40 -24 -52" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><circle class="lampglow" cx="-36" cy="-36" r="46" fill="url(#hlamp)"/><path d="M-50 -38 Q-40 -74 -6 -62 L-12 -44z" fill="#ffd166" ${OL}/><ellipse cx="-31" cy="-41" rx="20" ry="5" transform="rotate(20 -31 -41)" fill="#fff6c9" stroke="${LINE}" stroke-width="1.6"/><path d="M-40 -62 Q-30 -70 -18 -64" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/><rect x="-60" y="-86" width="80" height="90" fill="transparent"/></g>
<g class="hit" data-h="book" transform="translate(-44 -122)"><rect x="-58" y="-40" width="92" height="66" fill="transparent"/><g class="hlab" transform="translate(0 30)"><rect x="-26" y="-13" width="52" height="26" rx="13" fill="#fff" stroke="#f3b9cb" stroke-width="2"/><text y="6" text-anchor="middle">字本</text></g><path d="M0 -4 Q-22 -16 -46 -8 L-50 4 Q-24 -4 0 6z" fill="#fffdf6" ${OL}/><path d="M0 -4 Q22 -16 46 -8 L50 4 Q24 -4 0 6z" fill="#fffdf6" ${OL}/><path d="M-50 4 Q-24 -2 0 8 Q24 -2 50 4 L50 8 Q24 2 0 12 Q-24 2 -50 8z" fill="#5f9fdc" ${OL}/><text class="sg" x="-24" y="-2" text-anchor="middle" font-size="14" transform="skewY(-8)">字</text><text class="sg" x="24" y="4" text-anchor="middle" font-size="14" fill="#c94f70" transform="skewY(8)">本</text><g class="hspark">${Y.sparkle(-40, -22, .7, '#ffd166')}${Y.sparkle(38, -24, .55, '#ff9fb8')}</g><rect x="-56" y="-34" width="112" height="46" fill="transparent"/></g>
<g class="hit" data-h="jar" transform="translate(22 -122)"><rect x="-30" y="-62" width="64" height="88" fill="transparent"/><g class="hlab" transform="translate(0 30)"><rect x="-32" y="-13" width="64" height="26" rx="13" fill="#fff" stroke="#f3b9cb" stroke-width="2"/><text y="6" text-anchor="middle">词语罐</text></g><ellipse cy="2" rx="22" ry="5" fill="url(#gsh)"/><path d="M-18 -4 Q-24 -30 -16 -48 H16 Q24 -30 18 -4 Q0 4 -18 -4z" fill="#f4fbff" fill-opacity=".55" ${OL}/>
${[['#ffb3c9', -10, -14, -20], ['#fff0a0', 6, -18, 16], ['#b8f0dc', -4, -28, 8], ['#d9c8ff', 8, -32, -30], ['#ffd6a8', -9, -36, 26]].map(([c, x, y, r]) => `<rect x="${x - 7}" y="${y - 3}" width="14" height="7" rx="1.5" fill="${c}" stroke="${LINE}" stroke-width="1" transform="rotate(${r} ${x} ${y})"/>`).join('')}
<path d="M-18 -4 Q-24 -30 -16 -48 H16 Q24 -30 18 -4 Q0 4 -18 -4z" fill="url(#hjar)" opacity=".55"/><rect x="-19" y="-58" width="38" height="11" rx="4" fill="#ff9fb8" ${OL}/><path d="M-19 -52 H19" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M-12 -40 Q-16 -26 -12 -10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/><g class="hspark">${Y.sparkle(20, -54, .6, '#ffd166')}</g><rect x="-30" y="-64" width="60" height="70" fill="transparent"/></g>
</g>
<g transform="translate(700 452)"><ellipse cy="4" rx="40" ry="9" fill="url(#gsh)"/><path d="M-22 0 V-30 M22 0 V-30" stroke="${LINE}" stroke-width="6" stroke-linecap="round"/><path d="M-22 0 V-30 M22 0 V-30" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><ellipse cy="-34" rx="34" ry="12" fill="#ff9fb8" ${OL}/><ellipse cy="-38" rx="30" ry="9" fill="#ffc6d6"/><ellipse cx="-10" cy="-40" rx="10" ry="3" fill="#fff" opacity=".7"/></g>`;

  /* 床：靠在右边墙角，床头是一颗心 */
  /* 地上的小东西：坐垫、一摞书、小球（让屋子满一点） */
  const floorProps = () => `<g class="hit" data-h="cushion" transform="translate(668 596)"><ellipse cy="10" rx="50" ry="10" fill="url(#gsh)"/><ellipse cy="0" rx="46" ry="16" fill="#ffc6d6" ${OL}/><ellipse cy="-6" rx="42" ry="12" fill="#ffe0ea"/><path d="M-30 -6 Q0 -16 30 -6" stroke="#fff" stroke-width="3" fill="none" opacity=".8" stroke-linecap="round"/>${Y.heartP(0, -6, 1.3, '#ff8fab')}</g>
<g class="hit" data-h="books" transform="translate(862 606)"><ellipse cy="6" rx="44" ry="8" fill="url(#gsh)"/>${[['#9fd0f7', 0, 0], ['#ffd166', -4, -13], ['#c9a8ff', 3, -26]].map(([c, dx, y]) => `<g transform="translate(${dx} ${y})"><rect x="-34" y="-12" width="68" height="14" rx="4" fill="${c}" ${OL}/><path d="M-28 -5 H26" stroke="#fff" stroke-width="2" opacity=".7"/></g>`).join('')}</g>
<g class="hit" data-h="ball" transform="translate(944 622)"><ellipse cy="12" rx="18" ry="5" fill="url(#gsh)"/><g class="bl"><circle r="15" fill="#fff" ${OL}/><path d="M-15 0 Q0 -8 15 0 M-6 -14 Q4 0 -6 14" stroke="#ff8fab" stroke-width="3" fill="none"/></g><ellipse cx="-5" cy="-6" rx="4" ry="2.5" fill="#fff" opacity=".9" pointer-events="none"/></g>`;
  /* 床：按地板的透视画（床在右边，所以能看到它的左侧面），床头的爱心立在床的后面 */
  const bed = () => {
    const A = 752, B = 852, YB = 410, YF = 520, HM = 42, HQ = 20, HF = 6;
    const sc = y => (y - VPY) / (BACK - VPY);
    const P = (xb, y, h = 0) => { const k = sc(y); return [VPX + (xb - VPX) * k, y - h * k]; };
    const f = ([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
    const quad = (a, b, c, d) => `M${f(a)} L${f(b)} L${f(c)} L${f(d)}z`;
    const kB = sc(YB), kF = sc(YF), [hx] = P((A + B) / 2, YB);
    /* 床底的影子 */
    let g = `<path d="${quad(P(A - 10, YB - 6), P(B + 10, YB - 6), P(B + 14, YF + 10), P(A - 14, YF + 10))}" fill="url(#gsh)"/>`;
    /* 床头板：和后墙平行，所以不变形；上沿是两个圆鼓鼓的弧，像半颗爱心 */
    { const [L] = P(A - 4, YB), [R] = P(B + 4, YB), m = (L + R) / 2, base = P(0, YB, HQ)[1], top = P(0, YB, HM)[1] - 64;
      g += `<path d="M${L.toFixed(1)} ${base.toFixed(1)} V${(top + 30).toFixed(1)} C${L.toFixed(1)} ${(top - 4).toFixed(1)} ${(m - 22).toFixed(1)} ${(top - 10).toFixed(1)} ${m.toFixed(1)} ${(top + 10).toFixed(1)} C${(m + 22).toFixed(1)} ${(top - 10).toFixed(1)} ${R.toFixed(1)} ${(top - 4).toFixed(1)} ${R.toFixed(1)} ${(top + 30).toFixed(1)} V${base.toFixed(1)}z" fill="url(#hpink)" ${OL}/>`
        + `<path d="M${(L + 8).toFixed(1)} ${(top + 34).toFixed(1)} C${(L + 8).toFixed(1)} ${(top + 10).toFixed(1)} ${(m - 30).toFixed(1)} ${(top + 2).toFixed(1)} ${(m - 12).toFixed(1)} ${(top + 12).toFixed(1)}" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/>`
        + `<path d="M${(L + 10).toFixed(1)} ${(top + 40).toFixed(1)} H${(R - 10).toFixed(1)}" stroke="#fff" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round" opacity=".9"/>`
        + Y.heartP(m, top + 26, 2.6, '#fff') + Y.heartP(L + 18, top + 22, 1.2, '#ffe6ee') + Y.heartP(R - 18, top + 22, 1.2, '#ffe6ee'); }
    /* 床脚 */
    g += [[A, YB], [A, YF], [B, YF]].map(([x, y]) => { const [a, b] = P(x + (x === A ? 6 : -6), y), [, t] = P(x, y, HF + 2); return `<path d="M${f([a, t])} L${f([a, b])}" stroke="${LINE}" stroke-width="${(7 * sc(y)).toFixed(1)}" stroke-linecap="round"/><path d="M${f([a, t])} L${f([a, b - 2])}" stroke="#ffc6d6" stroke-width="${(3.6 * sc(y)).toFixed(1)}" stroke-linecap="round"/>`; }).join('');
    /* 白色的床架：左侧面、正面 */
    g += `<path d="${quad(P(A, YF, HF), P(A, YB, HF), P(A, YB, HQ + 2), P(A, YF, HQ + 2))}" fill="#f3e6ee" ${OL}/>`;
    g += `<path d="${quad(P(A, YF, HF), P(B, YF, HF), P(B, YF, HQ + 2), P(A, YF, HQ + 2))}" fill="#fff" ${OL}/>`;
    /* 被子：垂下来的左侧、正面，再是床面 */
    g += `<path d="${quad(P(A - 2, YF + 2, HQ), P(A - 2, YB, HQ), P(A - 2, YB, HM), P(A - 2, YF + 2, HM))}" fill="#c9b2f0" ${OL}/>`;
    g += `<path d="${quad(P(A - 2, YF + 2, HQ), P(B + 2, YF + 2, HQ), P(B + 2, YF + 2, HM), P(A - 2, YF + 2, HM))}" fill="url(#hlil)" ${OL}/>`;
    g += `<path d="${quad(P(A - 2, YB, HM), P(B + 2, YB, HM), P(B + 2, YF + 2, HM), P(A - 2, YF + 2, HM))}" fill="url(#hlil)" ${OL}/>`;
    /* 被子边上的白绒球 */
    for (let i = 0; i <= 8; i++) { const [x, y] = P(A + (B - A) * i / 8, YF + 2, HQ); g += `<circle cx="${x.toFixed(1)}" cy="${(y + 1).toFixed(1)}" r="${(3.8 * kF).toFixed(1)}" fill="#fff" ${OL}/>`; }
    for (let i = 1; i <= 5; i++) { const y0 = YF + 2 - (YF + 2 - YB) * i / 6, [x, y] = P(A - 2, y0, HQ); g += `<circle cx="${x.toFixed(1)}" cy="${(y + 1).toFixed(1)}" r="${(3.8 * sc(y0)).toFixed(1)}" fill="#fff" ${OL}/>`; }
    /* 被子上的小爱心、正面的缝线 */
    g += [[770, 476], [806, 470], [838, 482], [784, 500], [822, 504], [800, 488]].map(([x, y]) => { const [a, b] = P(x, y, HM); return Y.heartP(a, b, 1.15 * sc(y), '#fff'); }).join('');
    { const [a, b] = P(A + 4, YF + 2, (HM + HQ) / 2), [c] = P(B - 4, YF + 2); g += `<path d="M${a.toFixed(1)} ${b.toFixed(1)} H${c.toFixed(1)}" stroke="#fff" stroke-width="2" stroke-dasharray="4 5" opacity=".8"/>`; }
    /* 翻过来的白床单 */
    g += `<path d="${quad(P(A - 2, YB + 22, HM + 1), P(B + 2, YB + 22, HM + 1), P(B + 2, YB + 38, HM + 1), P(A - 2, YB + 38, HM + 1))}" fill="#fffafc" ${OL}/>`;
    { const [a, b] = P(A + 4, YB + 34, HM + 1), [c] = P(B - 4, YB + 34); g += `<path d="M${a.toFixed(1)} ${b.toFixed(1)} H${c.toFixed(1)}" stroke="#ffb3c8" stroke-width="2.2" stroke-dasharray="1 5" stroke-linecap="round"/>`; }
    /* 枕头和月亮抱枕 */
    const [px0, py0] = P((A + B) / 2, YB + 12, HM + 6), pw = 44 * kB;
    g += `<path d="M${(px0 - pw).toFixed(1)} ${py0.toFixed(1)} Q${(px0 - pw - 4).toFixed(1)} ${(py0 - 16).toFixed(1)} ${(px0 - pw + 16).toFixed(1)} ${(py0 - 15).toFixed(1)} H${(px0 + pw - 16).toFixed(1)} Q${(px0 + pw + 4).toFixed(1)} ${(py0 - 16).toFixed(1)} ${(px0 + pw).toFixed(1)} ${py0.toFixed(1)} Q${(px0 + pw + 4).toFixed(1)} ${(py0 + 14).toFixed(1)} ${(px0 + pw - 16).toFixed(1)} ${(py0 + 12).toFixed(1)} H${(px0 - pw + 16).toFixed(1)} Q${(px0 - pw - 4).toFixed(1)} ${(py0 + 14).toFixed(1)} ${(px0 - pw).toFixed(1)} ${py0.toFixed(1)}z" fill="#fff" ${OL}/><path d="M${(px0 - pw + 12).toFixed(1)} ${(py0 - 8).toFixed(1)} Q${px0.toFixed(1)} ${(py0 - 12).toFixed(1)} ${(px0 + pw - 20).toFixed(1)} ${(py0 - 9).toFixed(1)}" stroke="#f3dbe5" stroke-width="2" fill="none"/>`;
    g += `<g transform="translate(${(px0 + 18).toFixed(1)} ${(py0 - 10).toFixed(1)}) rotate(-12)"><path d="M4 -17 A17 17 0 1 0 4 17 A22 22 0 0 1 4 -17z" fill="url(#gyel)" ${OL}/><path d="M-10.5 -3 q2.2 2.2 4.4 0" stroke="${LINE}" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="-7" cy="4" r="2" fill="#ffb3c8" opacity=".85"/><circle cx="-6" cy="-9" r="1.4" fill="#fff" opacity=".9"/></g>`;
    return `<g class="hit" data-h="bed">${g}<rect class="hz" x="${(P(A, YB)[0] - 10).toFixed(1)}" y="${(P(0, YB, HM)[1] - 70).toFixed(1)}" width="${(P(B, YF)[0] - P(A, YB)[0] + 20).toFixed(1)}" height="${(YF + 8 - P(0, YB, HM)[1] + 70).toFixed(1)}" fill="transparent"/></g>`;
  };

  /* 角落的大盆栽和音乐盒 */
  const plants = () => `<g transform="translate(92 610)"><ellipse cy="6" rx="58" ry="12" fill="url(#gsh)"/><path d="M-34 0 L-28 -56 H28 L34 0z" fill="#fff" ${OL}/><path d="M-30 -40 H30" stroke="#ffc6d6" stroke-width="6"/><rect x="-36" y="-64" width="72" height="12" rx="5" fill="#fff" ${OL}/>${[[-46, -140, -30], [-10, -176, -6], [30, -150, 24], [-30, -110, -50], [40, -106, 40]].map(([x, y, r]) => `<path d="M0 -60 Q${x / 2} ${(y - 60) / 2} ${x} ${y}" stroke="#5ea95e" stroke-width="3" fill="none"/><ellipse cx="${x}" cy="${y}" rx="22" ry="34" transform="rotate(${r} ${x} ${y})" fill="url(#gtree)" ${OL}/><path d="M${x} ${y + 26} L${x} ${y - 24}" transform="rotate(${r} ${x} ${y})" stroke="#e8f8c8" stroke-width="2"/>`).join('')}</g>
<g class="hit" data-h="musicbox" transform="translate(540 232)"><rect x="-44" y="-56" width="88" height="70" fill="transparent"/><ellipse cy="2" rx="30" ry="6" fill="url(#gsh)"/><rect x="-26" y="-26" width="52" height="28" rx="6" fill="url(#hlil)" ${OL}/><path d="M-26 -14 H26" stroke="#fff" stroke-width="2"/><path d="M-28 -26 Q0 -44 28 -26z" fill="#e9dcff" ${OL}/>${Y.heartP(0, -8, 1.6, '#ff8fab')}<path d="M26 -12 h8 M34 -16 v8" stroke="${LINE}" stroke-width="2.4" stroke-linecap="round"/><g class="hnotes"></g><rect x="-34" y="-50" width="76" height="56" fill="transparent"/></g>`;

  /* ───────── 画面 ───────── */
  let root, svg, meG, live, tip, night = false;
  const me = { x: 512, y: 540, face: 1, path: null };
  const ME_W = 104;
  const placeMe = () => { const Hh = Y.CH_H(ME_W); meG.setAttribute('transform', `translate(${(me.x - ME_W / 2).toFixed(1)} ${(me.y - Hh).toFixed(1)})`); meG.firstChild.setAttribute('transform', me.face < 0 ? `translate(${ME_W} 0) scale(-1 1)` : ''); };
  H.redrawMe = () => { if (meG) { meG.innerHTML = `<g>${Y.me(ME_W)}</g>`; placeMe(); } };
  /* 能站的地方：地毯一圈，别撞到床 */
  const clampPt = (x, y) => { y = Math.max(436, Math.min(612, y)); const lo = px(150, y) + 40, hi = px(874, y) - 40; x = Math.max(lo, Math.min(hi, x)); if (x > 800 && y < 520) y = 520; return [x, y]; };
  let raf = 0, last = 0, onArrive = null;
  const walk = (x, y, then) => { [x, y] = clampPt(x, y); me.path = [x, y]; onArrive = then || null; };
  const step = t => {
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    if (me.path) {
      const [tx, ty] = me.path, dx = tx - me.x, dy = ty - me.y, d = Math.hypot(dx, dy), sp = 230 * dt;
      if (d <= sp) { me.x = tx; me.y = ty; me.path = null; meG.classList.remove('walk'); const f = onArrive; onArrive = null; placeMe(); if (f) f(); }
      else { me.x += dx / d * sp; me.y += dy / d * sp; if (Math.abs(dx) > 2) me.face = dx < 0 ? -1 : 1; meG.classList.add('walk'); placeMe(); }
    }
    raf = requestAnimationFrame(step);
  };
  const bubble = (k, ms) => {
    const old = root.querySelector('.mbub'); if (old) old.remove();
    const b = Y.el('div', 'bub mbub', Y.T(k)); const [sx, sy] = Y.toScreen(me.x, me.y - Y.CH_H(ME_W) - 4);
    b.style.left = sx + 'px'; b.style.top = sy + 'px'; root.appendChild(b); Y.say(k);
    setTimeout(() => b.remove(), ms || 3600);
  };
  const playBox = () => {
    Y.sfx('bell'); const g = svg.querySelector('.hnotes');
    for (let i = 0; i < 4; i++) setTimeout(() => { const n = document.createElementNS(Y.NS, 'text'); n.setAttribute('class', 'mnote'); n.setAttribute('x', -10 + i * 8); n.setAttribute('y', -40); n.textContent = '♪♫'[i % 2]; g.appendChild(n); setTimeout(() => n.remove(), 1800); }, i * 260);
  };
  const ACT = {
    wardrobe: { at: [262, 446], go: () => H.openWardrobe() },
    book: { at: [640, 470], go: () => H.openBook() },
    jar: { at: [716, 476], go: () => H.openJar() },
    lamp: { at: [760, 470], go: () => { night = !night; svg.classList.toggle('night', night); Y.sfx('tap'); bubble(night ? 'h_lampoff' : 'h_lampon'); } },
    bed: { at: [842, 560], go: () => { const b = meG.querySelector('.bj'); if (b) { b.classList.remove('hop'); void b.getBoundingClientRect(); b.classList.add('hop'); setTimeout(() => b.classList.remove('hop'), 850); } Y.sfx('pop'); const [sx, sy] = Y.toScreen(me.x, me.y - 120); Y.hearts(root, sx, sy, 6); bubble('h_bed'); } },
    musicbox: { at: [540, 456], go: () => { playBox(); bubble('h_music'); } },
    cushion: { at: [610, 604], go: () => { Y.sfx('pop'); bubble('h_cushion'); } },
    books: { at: [812, 612], go: () => { Y.sfx('page'); bubble('h_books'); } },
    ball: { at: [890, 616], go: () => { const g = svg.querySelector('[data-h="ball"]'); g.classList.remove('roll'); void g.getBoundingClientRect(); g.classList.add('roll'); setTimeout(() => g.classList.remove('roll'), 1600); Y.sfx('pop'); bubble('h_ball'); } },
    album: { at: [660, 470], go: () => Y.album.open() },
    diary: { at: [622, 480], go: () => Y.diary.open() },
    window: { at: [400, 452], go: () => { svg.classList.remove('blow'); void svg.getBoundingClientRect(); svg.classList.add('blow'); Y.sfx('rustle'); bubble('h_window'); } }
  };

  Y.scenes.home = {
    mood: 'home',
    async build(r) {
      root = r;
      svg = Y.newSvg(r, '我的小屋，屋里有衣橱、书桌、床和一扇窗');
      const st = Y.bake(room() + wallDeco() + plants().replace(/<g class="hit" data-h="musicbox"[\s\S]*$/, ''), -500, -260, 2024, 1160, HDEFS + `<clipPath id="hflc"><path d="M150 ${BACK} H874 L${px(874, 900)} 900 H${px(150, 900)}z"/></clipPath>`);
      svg.innerHTML = `<defs>${HDEFS}</defs>${st.tag}<g class="hlive">${Y.album ? Y.album.wall() : ''}${Y.diary ? Y.diary.winter() : ''}<g class="hit" data-h="window"><rect x="276" y="34" width="208" height="224" fill="transparent"/><g class="wl2" pointer-events="none">${[0, 1, 2, 3, 4].map(i => `<g class="wlf" style="--dx:${60 + i * 50}px;--dy:${120 + (i % 3) * 60}px;animation-delay:${i * .12}s"><g transform="translate(${340 + i * 20} ${110 + (i % 2) * 40}) scale(.5) rotate(${i * 50})">${Y.LEAF(20)}</g></g>`).join('')}</g></g>${[...Array(10)].map((_, i) => `<circle class="tw" cx="${330 + (i * 37) % 200}" cy="${360 + (i * 53) % 200}" r="${2 + (i % 3)}" fill="#fff8d0" style="animation-delay:${-i * .5}s"/>`).join('')}</g>${plants().match(/<g class="hit" data-h="musicbox"[\s\S]*$/)[0]}${wardrobe()}${desk()}${bed()}${floorProps()}<g class="hme"></g><rect class="nightv" x="-500" y="-260" width="2024" height="1160" fill="#2a1a4a" pointer-events="none"/><g class="nightl" pointer-events="none"><circle cx="634" cy="250" r="140" fill="url(#hlamp)"/></g>`;
      /* 日记本最后画，压在小凳子上面，才点得到 */
      meG = svg.querySelector('.hme');
      if (Y.diary) meG.insertAdjacentHTML('beforebegin', Y.diary.art());
      Y.backBtn(r);
      tip = H.tip = Y.yeyeTip(r, 'home');
      svg.addEventListener('click', e => {
        const q = Y.svgPt(svg, e), h = e.target.closest('[data-h]');
        Y.sfx('tap');
        if (h && ACT[h.dataset.h]) { const a = ACT[h.dataset.h]; walk(a.at[0], a.at[1], a.go); return; }
        walk(q.x, q.y);
      });
      await st.ready;
    },
    enter() {
      me.x = 512; me.y = 600; me.face = 1; H.redrawMe();
      const aw = svg.querySelector('.albw'); if (aw) { aw.style.display = Y.has('end3') ? '' : 'none'; aw.classList.toggle('fresh', Y.has('u8s') && !Y.has('u8w')); }
      const hs = svg.querySelector('.hsnow'); if (hs) hs.style.display = Y.has('c5hi') ? '' : 'none';
      const dy = svg.querySelector('.dyb'); if (dy) { dy.style.display = Y.has('c5n') ? '' : 'none'; dy.classList.toggle('fresh', Y.diary.want()); }
      last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(step);
      walk(512, 540);
      Y.story.onHome(tip);
    },
    leave() { cancelAnimationFrame(raf); Y.closeSheet(); }
  };

  /* ───────── 衣橱 ───────── */
  const SLOTS = [['head', '头上'], ['face', '脸上'], ['neck', '脖子上'], ['hand', '手里']];
  H.openWardrobe = () => {
    const body = Y.sheet('衣橱', '', 'wd');
    const draw = () => {
      const S = Y.S;
      body.innerHTML = `<div class="wd-l"><div class="wd-me">${Y.me(170)}</div><p>点一件试试，再点一下就摘下来。</p></div><div class="wd-r">` + SLOTS.map(([sl, nm]) => {
        const ids = Object.keys(Y.WEAR).filter(id => Y.WEAR[id].slot === sl && Y.story.wearable(id));
        if (!ids.length) return '';
        return `<div class="wd-row"><b>${nm}</b><div class="wd-its">` + ids.map(id => {
          const own = S.items.includes(id), on = S.wear[sl] === id;
          return own ? `<button class="it${on ? ' on' : ''}" data-it="${id}" aria-pressed="${on}"><span>${Y.itemIcon(id)}</span><small>${Y.WEAR[id].nm}</small></button>`
            : `<span class="it lock" title="${Y.story.hint(id)}"><span>?</span><small>${Y.story.hint(id)}</small></span>`;
        }).join('') + `</div></div>`;
      }).join('') + `</div>`;
    };
    draw();
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-it]'); if (!b) return;
      const id = b.dataset.it, sl = Y.WEAR[id].slot;
      if (Y.S.wear[sl] === id) delete Y.S.wear[sl]; else Y.S.wear[sl] = id;
      Y.save(); Y.sfx('pop'); draw(); H.redrawMe(); if (Y.map && Y.map.redrawMe) Y.map.redrawMe();
      Y.story.onWear(id);
    });
  };

  /* ───────── 字本 ───────── */
  const PY = { 诗: 'shī', 学: 'xué', 事: 'shì', 话: 'huà', 草: 'cǎo', 剧: 'jù', 邮: 'yóu', 秋: 'qiū', 枫: 'fēng', 霜: 'shuāng', 径: 'jìng', 湖: 'hú', 叶: 'yè', 灯: 'dēng', 船: 'chuán', 晚: 'wǎn' };
  H.openBook = () => {
    const body = Y.sheet('字本', '', 'zb');
    const CH = Y.story.CHARS, got = Y.S.words;
    body.innerHTML = `<p class="sh-sub">从风里收回来的字都在这里。点一个字，听听它的读法和组词。</p><div class="zcard" hidden></div><div class="zb-grid">` + Object.keys(CH).map(c => got.includes(c)
      ? `<button class="zc" data-c="${c}"><b>${c}</b><small>${CH[c][1]}</small></button>`
      : `<span class="zc no"><b>?</b><small>还在风里</small></span>`).join('') + `</div><p class="sh-foot">收回了 ${got.filter(c => CH[c]).length} 个字。天上飘着的枫叶，点一下就能收回来。</p>`;
    body.addEventListener('click', e => {
      const zc = body.querySelector('.zcard');
      if (e.target.closest('.zcard')) { zc.hidden = true; return; }
      const b = e.target.closest('[data-c]'); if (!b) return;
      const c = b.dataset.c, w = CH[c][1];
      zc.innerHTML = `<b>${c}</b><span><i>${PY[c] || ''}</i><em>${w.replace(c, `<u>${c}</u>`)}</em></span><button class="rp" aria-label="再听一遍">${Y.SPK}</button>`;
      zc.hidden = false; zc.classList.remove('pp'); void zc.offsetWidth; zc.classList.add('pp');
      Y.say('c_' + CH[c][0]); b.classList.remove('pp'); void b.offsetWidth; b.classList.add('pp');
    });
  };

  /* ───────── 词语罐：左边是装着纸星星的玻璃罐，右边是一张大词卡，可以翻 ───────── */
  const jarArt = n => {
    const SPOT = [[-42, 84, -14], [-6, 92, 10], [30, 86, -6], [54, 74, 18], [-52, 56, 8], [-16, 62, -18], [20, 58, 12], [50, 44, -10]];
    const COL = ['#ff9fb8', '#ffd166', '#8fe0c8', '#c9a8ff', '#ffb27a'];
    const star = (x, y, r, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(1.5)"><path d="M0 -10 L3 -3.2 L10 -2.2 L5 3 L6.4 10 L0 6.4 L-6.4 10 L-5 3 L-10 -2.2 L-3 -3.2z" fill="${c}" stroke="${Y.LINE}" stroke-width="1.3" stroke-linejoin="round"/><path d="M-3 -2 L0 -7" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/></g>`;
    return `<svg viewBox="-100 -132 200 256" aria-hidden="true"><defs><linearGradient id="jrg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dff6ff" stop-opacity=".95"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".45"/><stop offset="1" stop-color="#bfe6f8" stop-opacity=".95"/></linearGradient></defs>
<ellipse cy="112" rx="80" ry="11" fill="#c98aa0" opacity=".25"/>
<path d="M-60 -66 Q-84 -36 -80 22 Q-78 98 -48 108 H48 Q78 98 80 22 Q84 -36 60 -66z" fill="#eaf8ff" opacity=".6"/>
${SPOT.slice(0, n).map(([x, y, r], i) => star(x, y, r, COL[i % 5])).join('')}
<path d="M-60 -66 Q-84 -36 -80 22 Q-78 98 -48 108 H48 Q78 98 80 22 Q84 -36 60 -66z" fill="url(#jrg)" stroke="${Y.LINE}" stroke-width="2.4" stroke-linejoin="round" opacity=".9"/>
<path d="M-60 -40 Q-70 10 -62 64" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".75"/><path d="M-44 76 Q-40 88 -30 94" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
<rect x="-56" y="-86" width="112" height="22" rx="9" fill="url(#jrg)" stroke="${Y.LINE}" stroke-width="2.2"/>
<path d="M-72 -86 Q-76 -114 0 -118 Q76 -114 72 -86 Q36 -76 0 -79 Q-36 -76 -72 -86z" fill="#ff9fb8" stroke="${Y.LINE}" stroke-width="2.2" stroke-linejoin="round"/>
${[[-44, -100], [-14, -108], [18, -104], [48, -96], [-28, -90], [32, -88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff" opacity=".85"/>`).join('')}
<path d="M-66 -82 Q0 -70 66 -82" stroke="#e0628a" stroke-width="4" fill="none" stroke-linecap="round"/>
<g transform="translate(46 -78)"><path d="M0 0 Q-16 -14 -18 -2 Q-16 8 0 0z M0 0 Q16 -14 18 -2 Q16 8 0 0z" fill="#ff7fa3" stroke="${Y.LINE}" stroke-width="1.8" stroke-linejoin="round"/><circle r="4" fill="#ff7fa3" stroke="${Y.LINE}" stroke-width="1.6"/><path d="M-2 3 L-6 18 M2 3 L7 17" stroke="#ff7fa3" stroke-width="3.4" stroke-linecap="round"/></g>
<g transform="translate(-50 -56) rotate(-12)"><path d="M0 0 Q-2 -4 2 -4 H30 Q34 -4 34 0 V22 Q34 26 30 26 H2 Q-2 26 0 22z" fill="#fffaf0" stroke="${Y.LINE}" stroke-width="1.8"/><text x="17" y="17" text-anchor="middle" font-size="16" fill="#c94f70" font-family="ZCOOL KuaiLe,sans-serif">词</text></g>
${n ? '' : `<text y="40" text-anchor="middle" font-size="15" fill="#b9a2b0">还空着</text>`}</svg>`;
  };
  H.openJar = () => {
    const body = Y.sheet('词语罐', '', 'jr');
    const J = Y.story.JAR, keys = Object.keys(J), got = keys.filter(k => Y.S.jar.includes(k));
    let cur = got.length ? Y.S.jar.filter(k => J[k]).slice(-1)[0] : null, hint = null;
    const ci = k => keys.indexOf(k) % 5;
    const cardHtml = () => {
      if (hint) return `<div class="jcard cx"><div class="jc-in"><b>？？</b><p>这个词还没收到。</p><small>去${J[hint][2]}找找看。</small></div></div>`;
      if (!cur) return `<div class="jcard cx"><div class="jc-in"><b>空空的罐子</b><p>读到会闪光的词，点一下，它就会飞进罐子里。</p></div></div>`;
      const n = got.indexOf(cur);
      return `<div class="jcard c${ci(cur)}"><button class="jnav" data-d="-1" aria-label="上一张"${n > 0 ? '' : ' disabled'}>‹</button><div class="jc-in"><div class="jc-w"><b>${J[cur][0]}</b><button class="rp" aria-label="再听一遍">${Y.SPK}</button></div><p>${J[cur][1]}</p><small>在${J[cur][2]}读到的 · 第 ${n + 1} 张，共 ${got.length} 张</small></div><button class="jnav" data-d="1" aria-label="下一张"${n < got.length - 1 ? '' : ' disabled'}>›</button></div>`;
    };
    const chips = () => keys.map(k => got.includes(k)
      ? `<button class="slip c${ci(k)}${J[k][0].length > 4 ? ' lw' : ''}${k === cur && !hint ? ' on' : ''}" data-j="${k}"><b>${J[k][0]}</b></button>`
      : `<button class="slip no${k === hint ? ' on' : ''}" data-h="${k}" aria-label="还没收到的词"><b>？？</b></button>`).join('');
    body.innerHTML = `<div class="jr-l"><div class="jr-jar">${jarArt(got.length)}</div><p class="jr-n">罐子里有 <b>${got.length}</b> 个词</p></div><div class="jr-r"><div class="jr-c">${cardHtml()}</div><p class="sh-sub">点一张纸条，听听它是什么意思。</p><div class="jr-list">${chips()}</div></div>`;
    const redraw = () => {
      body.querySelector('.jr-c').innerHTML = cardHtml(); body.querySelector('.jr-list').innerHTML = chips();
      const c = body.querySelector('.jcard'); c.classList.remove('pp'); void c.offsetWidth; c.classList.add('pp');
    };
    const show = k => { cur = k; hint = null; redraw(); Y.say('j_' + k); };
    body.addEventListener('click', e => {
      const nav = e.target.closest('.jnav'); if (nav) { Y.sfx('tap'); show(got[got.indexOf(cur) + +nav.dataset.d]); return; }
      if (e.target.closest('.jcard .rp')) { if (cur && !hint) Y.say('j_' + cur); return; }
      const b = e.target.closest('[data-j]'); if (b) { Y.sfx('tap'); show(b.dataset.j); return; }
      const h = e.target.closest('[data-h]'); if (h) { Y.sfx('soft'); hint = h.dataset.h; redraw(); }
    });
  };
}
