'use strict';
/* 拾字岛 · 下册的春夏岛：点哪走哪、八个地方对应下册八个单元、居民、坐船回秋冬岛。
   每个地方做完以前盖着一层薄雾（只是好看，随时能进），做完雾就散开、花就开。 */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL;
  const M = Y.map2 = {};
  const ISL = 'M96 330 C84 220 150 130 262 112 C350 96 420 128 508 104 C620 72 752 78 840 150 C930 222 948 340 916 434 C884 532 780 566 672 566 C590 566 560 612 470 612 C370 612 330 574 250 560 C150 542 104 440 96 330Z';
  const SC = s => `transform="translate(515 345) scale(${s}) translate(-515 -345)"`;

  /* 地方：门口、招牌、第几单元 */
  const PL = M.PL = {
    spring: { n: '春光坡', u: 1, door: [236, 296], sign: [236, 322] },
    fable: { n: '寓言林', u: 2, door: [440, 262], sign: [440, 288] },
    fest: { n: '节日街', u: 3, door: [476, 432], sign: [476, 456] },
    lab: { n: '实验小棚', u: 4, door: [232, 480], sign: [232, 506] },
    cloud: { n: '奇想云台', u: 5, door: [634, 246], sign: [634, 272] },
    lane: { n: '童年巷', u: 6, door: [704, 440], sign: [688, 464] },
    sea: { n: '海底观测站', u: 7, door: [842, 456], sign: [858, 484] },
    stage: { n: '故事戏台', u: 8, door: [816, 276], sign: [816, 302] },
    dock: { n: '回秋冬岛', u: 0, door: [404, 584], sign: [330, 596] }
  };
  /* 每个地方的雾和花的中心 */
  const SPOT = { spring: [214, 226], fable: [440, 204], fest: [476, 376], lab: [232, 424], cloud: [634, 186], lane: [704, 386], sea: [842, 396], stage: [816, 214] };
  const BLK = [[210, 222, 100, 66], [440, 204, 84, 50], [476, 378, 98, 46], [232, 424, 72, 48], [634, 188, 76, 50], [704, 386, 92, 46], [842, 398, 62, 50], [816, 214, 84, 54],
    [352, 372, 34, 18], [648, 554, 14, 8], [346, 470, 14, 10], [560, 366, 12, 8]];

  const cv = document.createElement('canvas').getContext('2d'), isl = new Path2D(ISL);
  const onLand = (x, y) => { cv.setTransform(.965, 0, 0, .965, 515 * .035, 345 * .035); return cv.isPointInPath(isl, x, y); };
  const blocked = (x, y) => BLK.some(([cx, cy, rx, ry]) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1);
  const ok = M.ok = (x, y) => onLand(x, y) && !blocked(x, y);
  const { grid, cell, los, nearestOk, findPath, GW } = Y.walkGrid(ok);

  const DEFS = `<linearGradient id="qsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9f5ee"/><stop offset=".5" stop-color="#83ddda"/><stop offset="1" stop-color="#45b4cf"/></linearGradient>
<radialGradient id="qgr" cx=".4" cy=".32" r=".75"><stop offset="0" stop-color="#e9fbb4"/><stop offset=".6" stop-color="#a9e07f"/><stop offset="1" stop-color="#74c66c"/></radialGradient>
<linearGradient id="qside" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc46a"/><stop offset="1" stop-color="#4f9f59"/></linearGradient>
<linearGradient id="qsand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaea"/><stop offset="1" stop-color="#f8dcae"/></linearGradient>
<linearGradient id="qcliff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0c79b"/><stop offset="1" stop-color="#c98f66"/></linearGradient>
<radialGradient id="qpk" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff4f8"/><stop offset=".55" stop-color="#ffc4d8"/><stop offset="1" stop-color="#f493b4"/></radialGradient>
<radialGradient id="qgn" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#e8fbb8"/><stop offset=".55" stop-color="#9edb80"/><stop offset="1" stop-color="#5fb566"/></radialGradient>
<linearGradient id="qhill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6f9b8"/><stop offset=".55" stop-color="#a4dc82"/><stop offset="1" stop-color="#62b36c"/></linearGradient>
<linearGradient id="qred" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a8c"/><stop offset="1" stop-color="#dd5a5e"/></linearGradient>
<linearGradient id="qteal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8ecdf"/><stop offset="1" stop-color="#4fb9ae"/></linearGradient>
<linearGradient id="qvio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dccbff"/><stop offset="1" stop-color="#a68be6"/></linearGradient>
<linearGradient id="qyel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2b0"/><stop offset="1" stop-color="#ffc757"/></linearGradient>
<radialGradient id="qdome" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#fbffff"/><stop offset=".5" stop-color="#b9ecf7"/><stop offset="1" stop-color="#5cb8d8"/></radialGradient>
<radialGradient id="qfog" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".92"/><stop offset=".6" stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="qvg" cx=".5" cy=".5" r=".6"><stop offset=".7" stop-color="#1f5a63" stop-opacity="0"/><stop offset="1" stop-color="#1f5a63" stop-opacity=".2"/></radialGradient>
<radialGradient id="qsp"><stop offset="0" stop-color="#fff2f6" stop-opacity=".75"/><stop offset="1" stop-color="#fff2f6" stop-opacity="0"/></radialGradient><radialGradient id="qsu"><stop offset="0" stop-color="#4fb358" stop-opacity=".5"/><stop offset="1" stop-color="#4fb358" stop-opacity="0"/></radialGradient><clipPath id="qcg"><path d="${ISL}" ${SC(.925)}/></clipPath>`;

  const FG = [];
  const fg = (id, y, box, art) => FG.push({ id, y, box, art });
  const sh = (rx, ry = 10, y = 6) => `<ellipse cy="${y}" rx="${rx}" ry="${ry}" fill="url(#gsh)"/>`;
  const door = (x, w, h, c) => `<path d="M${x - w / 2} 2 V${-h + w / 2} Q${x} ${-h - w / 3} ${x + w / 2} ${-h + w / 2} V2z" fill="${c}" ${OL}/><circle cx="${x + w / 2 - 5}" cy="${-h / 2 + 4}" r="1.9" fill="#ffd166" stroke="${LINE}" stroke-width=".8"/>`;

  function ground() {
    Y.reseed(207); FG.length = 0; const rnd = Y.rnd;
    let m = `<rect x="-500" y="-300" width="2024" height="1240" fill="url(#qsea)"/>`;
    [[60, 560, 150, 26], [960, 590, 130, 24], [30, 120, 90, 40], [520, 30, 200, 16], [-160, 380, 150, 30], [1180, 260, 160, 30]].forEach(([x, y, rx, ry]) => m += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#eafffb" opacity=".45"/>`);
    m += `<g transform="translate(60 80)">${Y.cloudS(.7)}</g><g transform="translate(-170 200)">${Y.cloudS(.6)}</g><g transform="translate(1150 120)">${Y.cloudS(.7)}</g>`;
    /* 远处是上册的秋冬岛：一座橙红色的小山和灯塔 */
    m += `<g transform="translate(90 598) scale(.62)"><ellipse cy="14" rx="112" ry="24" fill="#dffaf5"/><path d="M-96 8 C-90 -20 -40 -30 0 -28 C50 -28 92 -16 96 8 C70 26 -70 26 -96 8z" fill="url(#qsand)" ${OL}/><path d="M-70 2 Q-50 -50 -20 -54 Q14 -50 30 2z" fill="#f4b07a" ${OL}/>${Y.tree(-64, 6, .4, 'gmaple')}${Y.tree(10, 8, .46, 'gyel')}<path d="M52 4 L56 -46 H68 L72 4z" fill="#fffaf4" ${OL}/><path d="M53 -14 H71 L70 -26 H54z" fill="#ff9fb4"/><path d="M52 -46 Q62 -62 72 -46z" fill="#ff8a8a" ${OL}/></g>`;
    m += `<path d="${ISL}" ${SC(1.085)} fill="#d2f8ef" opacity=".85"/><path d="${ISL}" ${SC(1.04)} fill="#ecfdf4"/><g transform="translate(0 20)"><path d="${ISL}" fill="#1f6d8a" opacity=".15"/></g>`;
    m += `<g transform="translate(0 13)"><path d="${ISL}" fill="url(#qcliff)" stroke="${LINE}" stroke-width="2"/></g><path d="${ISL}" fill="url(#qsand)" stroke="${LINE}" stroke-width="2"/><path d="${ISL}" ${SC(.987)} fill="none" stroke="#fffdf4" stroke-width="3" opacity=".9"/>`;
    m += `<g transform="translate(0 7)"><path d="${ISL}" ${SC(.925)} fill="url(#qside)"/></g><path d="${ISL}" ${SC(.925)} fill="url(#qgr)"/>`;
    /* 左边是春天（嫩绿、粉花），右边慢慢到夏天（浓绿、向日葵） */
    m += `<g clip-path="url(#qcg)"><ellipse cx="230" cy="250" rx="300" ry="230" fill="url(#qsp)"/><ellipse cx="820" cy="350" rx="300" ry="260" fill="url(#qsu)"/></g>`;
    for (let i = 0; i < 120; i++) {
      const x = 130 + rnd() * 760, y = 130 + rnd() * 440; if (!ok(x, y) || ((x - 515) / 385) ** 2 + ((y - 345) / 225) ** 2 > 1) continue;
      const c = x < 520 ? ['#ff9fc0', '#fff', '#ffd166'][i % 3] : ['#ffcf4a', '#ff8f6b', '#fff'][i % 3];
      m += i % 3 ? `<path transform="translate(${x | 0} ${y | 0})" d="M-6 0 q1 -7 3 -2 q1 -8 3 -1 q2 -7 4 0" stroke="#58a85a" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".7"/>`
        : `<g transform="translate(${x | 0} ${y | 0})"><path d="M0 0 V7" stroke="#58a85a" stroke-width="1.6"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${(3.2 * Math.cos(a * .01745)).toFixed(1)}" cy="${(3.2 * Math.sin(a * .01745)).toFixed(1)}" r="2.3" fill="${c}"/>`).join('')}<circle r="1.8" fill="#ffb03a"/></g>`;
    }
    const RD = 'M404 584 Q420 520 500 440 M500 440 Q380 470 232 486 M500 440 Q400 330 236 300 M236 300 Q340 290 440 268 M440 268 Q560 310 500 440 M440 268 Q560 280 634 252 M634 252 Q730 300 816 282 M500 440 Q600 480 690 446 M690 446 Q770 480 842 462 M816 282 Q760 360 690 446';
    m += `<path d="${RD}" fill="none" stroke="#dcb988" stroke-width="27" stroke-linecap="round"/><path d="${RD}" fill="none" stroke="#fdf0d2" stroke-width="20" stroke-linecap="round"/><path d="${RD}" fill="none" stroke="#f2dcb0" stroke-width="9" stroke-dasharray="0 21" stroke-linecap="round"/>`;
    /* 小溪和小石桥，把春天和夏天分开一点 */
    m += `<path d="M330 366 Q352 352 378 366 Q386 378 366 384 Q340 390 326 380 Q320 372 330 366z" fill="#8fe0e4" ${OL}/><path d="M338 370 q10 -6 20 0" stroke="#fff" stroke-width="2.4" fill="none"/>${Y.rock(326, 384, .5)}${Y.rock(382, 380, .4)}`;

    /* ① 春光坡：两座绿山坡、桃花、柳树、草亭 */
    fg('spring', 286, [96, 128, 246, 170], `<path d="M104 284 Q150 176 214 160 Q286 178 330 284z" fill="url(#qhill)" ${OL}/><path d="M214 160 Q286 178 330 284 H262 Q256 214 214 160z" fill="#4f9f63" opacity=".2"/><path d="M150 252 Q214 226 278 250" stroke="#fff" stroke-width="3" opacity=".6" fill="none"/>
${[170, 196, 222, 248].map((y, i) => `<path d="M${200 - i * 8} ${y + 10} h${28 + i * 10}" stroke="#fffbe6" stroke-width="5" stroke-linecap="round" opacity=".85"/>`).join('')}
<g transform="translate(214 172)">${sh(26, 5, 3)}<path d="M-16 2 V-22 M16 2 V-22" stroke="#c98d5e" stroke-width="4"/><path d="M-28 -18 Q0 -48 28 -18 Q0 -24 -28 -18z" fill="url(#qred)" ${OL}/></g>${Y.tree(136, 282, .66, 'qpk')}${Y.tree(172, 290, .48, 'qpk')}${Y.tree(298, 284, .7, 'qpk')}${Y.tree(262, 276, .4, 'qgn')}`);
    /* ② 寓言林：老树桩和一圈大树，树上挂着书页 */
    fg('fable', 254, [310, 112, 262, 158], `${Y.tree(372, 244, .8, 'qgn')}${Y.tree(508, 244, .84, 'qgn')}${Y.tree(410, 218, .62, 'qgn')}${Y.tree(470, 216, .62, 'qgn')}
<g transform="translate(440 250)">${sh(46, 9, 4)}<path d="M-34 4 Q-30 -30 -26 -46 H26 Q30 -30 34 4 Q0 12 -34 4z" fill="#b98258" ${OL}/><path d="M-16 0 Q-12 -20 -14 -40 M14 0 Q12 -20 15 -40" stroke="#8a5a3a" stroke-width="2" fill="none"/><ellipse cy="-46" rx="26" ry="9" fill="#f3d3a4" ${OL}/><ellipse cy="-46" rx="16" ry="5" fill="none" stroke="#c99a6a" stroke-width="1.6"/><ellipse cy="-46" rx="7" ry="2.4" fill="none" stroke="#c99a6a" stroke-width="1.6"/>${door(0, 22, 26, '#8f6248')}</g>
<g transform="translate(410 184) rotate(-8)"><rect x="-9" y="-6" width="18" height="13" rx="2" fill="#fffdf4" ${OL}/><path d="M-5 -2 h10 M-5 2 h7" stroke="#d9a0b0" stroke-width="1.4"/></g><g transform="translate(476 178) rotate(9)"><rect x="-9" y="-6" width="18" height="13" rx="2" fill="#fffdf4" ${OL}/><path d="M-5 -2 h10 M-5 2 h7" stroke="#d9a0b0" stroke-width="1.4"/></g>`);
    /* ③ 节日街：牌楼、三间铺子、灯笼 */
    const shop = (x, g, c) => `<g transform="translate(${x} 0)"><rect x="-26" y="-42" width="52" height="44" rx="5" fill="url(#gwall)" ${OL}/><path d="M-34 -38 Q-26 -56 -18 -60 H18 Q26 -56 34 -38 Q0 -46 -34 -38z" fill="url(#${g})" ${OL}/><path d="M-28 -36 Q0 -43 28 -36" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>${door(0, 20, 26, c)}${Y.win(-17, -22, 5)}${Y.win(17, -22, 5)}</g>`;
    const lan = (x, y, c = '#f0605e') => `<g transform="translate(${x} ${y})"><path d="M0 -10 V-5" stroke="${LINE}" stroke-width="1.4"/><ellipse rx="6.5" ry="6" fill="${c}" stroke="${LINE}" stroke-width="1.3"/><path d="M-2.4 -5.4 Q-4.4 0 -2.4 5.4 M2.4 -5.4 Q4.4 0 2.4 5.4" stroke="#ffd98a" stroke-width="1" fill="none"/><path d="M0 6 v6" stroke="#ffd166" stroke-width="2"/></g>`;
    fg('fest', 424, [368, 314, 216, 122], `<g transform="translate(476 418)">${sh(100, 11)}${shop(-66, 'qteal', '#c07c70')}${shop(66, 'qvio', '#c07c70')}<path d="M-30 4 V-64 M30 4 V-64" stroke="#d9534f" stroke-width="8"/><path d="M-30 4 V-64 M30 4 V-64" stroke="${LINE}" stroke-width="1" opacity=".5"/><rect x="-38" y="-66" width="76" height="16" rx="4" fill="#ffe3a0" ${OL}/><path d="M-50 -64 Q-40 -84 0 -88 Q40 -84 50 -64 Q0 -74 -50 -64z" fill="url(#qred)" ${OL}/>${lan(-18, -38)}${lan(18, -38)}${lan(-66, -66, '#ffb03a')}${lan(66, -66, '#ffb03a')}</g>`);
    /* ④ 实验小棚：玻璃屋顶、烧瓶招牌、一排花盆 */
    fg('lab', 472, [148, 352, 170, 130], `<g transform="translate(232 466)">${sh(74, 11)}<rect x="-52" y="-48" width="104" height="50" rx="8" fill="url(#gwall)" ${OL}/><path d="M-60 -44 L-40 -82 H40 L60 -44z" fill="url(#qdome)" ${OL}/><path d="M-20 -82 L-26 -44 M20 -82 L26 -44 M-50 -63 H50" stroke="#fff" stroke-width="2.4"/>${door(0, 24, 32, '#6fbfa8')}${Y.win(-32, -24, 8)}${Y.win(32, -24, 8)}
<g transform="translate(0 -92)"><path d="M-5 -14 H5 V-4 L14 12 Q14 17 8 17 H-8 Q-14 17 -14 12 L-5 -4z" fill="#fff" ${OL}/><path d="M-9 5 H9 L12 12 Q12 15 8 15 H-8 Q-12 15 -12 12z" fill="#ff9fc0"/><circle cx="3" cy="9" r="1.8" fill="#fff"/></g>${[-66, 64].map(x => `<g transform="translate(${x} 2)"><path d="M-9 0 L-7 -13 H7 L9 0z" fill="#ffb07a" ${OL}/><path d="M0 -13 V-28" stroke="#58a85a" stroke-width="2.4"/><circle cy="-31" r="6" fill="#ff9fc0" ${OL}/></g>`).join('')}</g>`);
    /* ⑤ 奇想云台：云朵托着的圆亭、彩虹、小梯子 */
    fg('cloud', 238, [544, 98, 182, 150], `<g transform="translate(634 232)">${sh(62, 9)}${['#ff9fb0', '#ffd98a', '#a8e6b0', '#a8d4ff', '#cdb6ff'].map((c, i) => `<path d="M${-70 + i * 6} -20 A${70 - i * 6} ${76 - i * 6} 0 0 1 ${70 - i * 6} -20" fill="none" stroke="${c}" stroke-width="6.4"/>`).join('')}
<path d="M-8 4 V-26 M8 4 V-26 M-8 -4 H8 M-8 -12 H8 M-8 -20 H8" stroke="#c98d5e" stroke-width="3.4" stroke-linecap="round"/>${Y.union([[-44, -26, 18], [-20, -36, 22], [8, -34, 22], [36, -28, 20]], '#ffffff', 2)}<g transform="translate(0 -46)"><path d="M-20 0 V-22 M20 0 V-22 M0 0 V-22" stroke="#fff" stroke-width="5"/><path d="M-20 0 V-22 M20 0 V-22" stroke="${LINE}" stroke-width="1.2"/><path d="M-30 -20 Q0 -56 30 -20 Q0 -28 -30 -20z" fill="url(#qvio)" ${OL}/><path d="M0 -42 l2.4 5 5.4 .6 -4 3.8 1 5.4 -4.8 -2.6 -4.8 2.6 1 -5.4 -4 -3.8 5.4 -.6z" transform="translate(0 -10)" fill="#ffe27e" stroke="${LINE}" stroke-width="1.2"/></g></g>`);
    /* ⑥ 童年巷：两间矮屋、晾衣绳、竹蜻蜓、跳房子 */
    fg('lane', 432, [604, 316, 206, 126], `<g transform="translate(704 426) scale(.94)">${sh(98, 11)}${shop(-60, 'qyel', '#8fbfe8')}${shop(60, 'qred', '#8fbfe8')}<path d="M-30 -48 Q0 -34 30 -48" stroke="${LINE}" stroke-width="1.5" fill="none"/><path d="M-20 -43 h12 v14 h-12z" fill="#ffc4d8" ${OL}/><path d="M-2 -40 l5 -2 h6 l5 2 -2 6 -3 -1 v10 h-6 v-10 l-3 1z" fill="#a8d4ff" ${OL}/>
${[0, 1, 2].map(i => `<rect x="-12" y="${-4 - i * 9}" width="24" height="8" rx="2" fill="#fff" opacity=".85" stroke="#e8a3b6" stroke-width="1.4"/>`).join('')}<g transform="translate(-92 -6)"><circle r="8" fill="#ff8f6b" ${OL}/><path d="M-8 0 Q0 -5 8 0 M0 -8 Q4 0 0 8" stroke="#fff" stroke-width="1.6" fill="none"/></g></g>`);
    /* ⑦ 海底观测站：圆玻璃顶、潜望镜、鱼形招牌 */
    fg('sea', 450, [764, 318, 156, 144], `<g transform="translate(842 444)">${sh(66, 11)}<path d="M-46 2 V-26 H46 V2z" fill="#fffaf4" ${OL}/><path d="M-46 -8 H46 V2 H-46z" fill="url(#qteal)" ${OL}/><path d="M-50 -24 Q-48 -84 0 -88 Q48 -84 50 -24z" fill="url(#qdome)" ${OL}/><path d="M-50 -46 Q0 -56 48 -46 M-22 -82 Q-32 -52 -24 -26 M22 -82 Q32 -52 24 -26" stroke="#fff" stroke-width="2.4" fill="none" opacity=".9"/><ellipse cx="-22" cy="-66" rx="9" ry="13" fill="#fff" opacity=".6" transform="rotate(28 -22 -66)"/>
<path d="M30 -78 V-104 H44" stroke="#ffb03a" stroke-width="7" fill="none" stroke-linejoin="round"/><circle cx="46" cy="-104" r="6" fill="#d6f4ff" ${OL}/>${door(0, 24, 30, '#5aa8d8')}<g transform="translate(-34 -34)"><path d="M-9 0 Q0 -8 8 0 Q0 8 -9 0z M8 0 l6 -5 v10z" fill="#ff9f7a" stroke="${LINE}" stroke-width="1.2"/></g></g>`);
    /* ⑧ 故事戏台：翘角屋顶、红柱子、幕布 */
    fg('stage', 268, [716, 118, 200, 162], `<g transform="translate(816 262)">${sh(88, 11)}<rect x="-72" y="-16" width="144" height="18" rx="4" fill="url(#gwood)" ${OL}/><rect x="-60" y="-78" width="120" height="62" fill="#fff0d8" ${OL}/><path d="M-60 -78 Q-36 -44 -52 -16 H-60z M60 -78 Q36 -44 52 -16 H60z" fill="#ff9a8c" ${OL}/><path d="M-60 -16 V-80 M60 -16 V-80 M-34 -80 V-70 M34 -80 V-70" stroke="#d9534f" stroke-width="7"/><path d="M-94 -76 Q-70 -84 -56 -110 Q0 -128 56 -110 Q70 -84 94 -76 Q50 -72 0 -72 Q-50 -72 -94 -76z" fill="url(#qteal)" ${OL}/><path d="M-58 -98 Q0 -114 58 -98 M-68 -86 Q0 -98 68 -86" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/><circle cy="-126" r="5" fill="#ffd166" ${OL}/>${lan(-46, -62)}${lan(46, -62)}<g transform="translate(0 -30)"><ellipse rx="16" ry="6" cy="10" fill="#c98d5e" ${OL}/><path d="M-16 -4 V10 M16 -4 V10" stroke="${LINE}" stroke-width="1.6"/><rect x="-16" y="-6" width="32" height="16" fill="#e0605e"/><ellipse cy="-6" rx="16" ry="6" fill="#fff6e4" ${OL}/></g></g>`);
    /* 小摆设 */
    fg('t1', 562, [610, 458, 76, 112], Y.tree(648, 554, .9, 'qgn', '#ffd166'));
    fg('t2', 372, [526, 296, 70, 84], Y.tree(560, 366, .62, 'qgn', '#ff9a8c'));
    fg('t3', 476, [312, 398, 70, 86], Y.tree(346, 470, .7, 'qpk'));
    fg('lp', 440, [572, 354, 54, 92], Y.lamp(598, 440, .85));
    m += Y.fence(286, 540, 3) + Y.bed(430, 520, 4, ['#ff9fc0', '#ffd166', '#fff', '#c9a8ff']) + Y.bed(744, 520, 4, ['#ffcf4a', '#ff8f6b', '#ffcf4a', '#fff']);
    m += [[772, 498], [796, 510], [884, 322], [898, 344]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M0 0 V-24" stroke="#4f9f59" stroke-width="3"/><path d="M0 -8 q9 -6 11 1 q-6 4 -11 -1" fill="#6fc06a"/>${[...Array(10)].map((_, i) => `<ellipse cx="0" cy="-34" rx="2.8" ry="5" fill="#ffc93a" stroke="#e09a20" stroke-width=".6" transform="rotate(${i * 36} 0 -26)"/>`).join('')}<circle cy="-26" r="5.6" fill="#8a5a3a" stroke="${LINE}" stroke-width="1"/></g>`).join('');
    /* 码头和小船 */
    m += `<g transform="translate(396 580)"><path d="M-9 34 V50 M13 34 V50" stroke="${LINE}" stroke-width="8" stroke-linecap="round"/><path d="M-9 34 V50 M13 34 V50" stroke="#a8744c" stroke-width="5" stroke-linecap="round"/><path d="M-13 0 H13 L18 40 H-16z" fill="url(#gwood)" ${OL}/><path d="M-16 40 H18 V45 H-16z" fill="#b57f55" ${OL}/>${[10, 20, 30].map(y => `<path d="M${-13 - y * .08} ${y} H${13 + y * .12}" stroke="#c48e60" stroke-width="2"/>`).join('')}</g>`;
    m += Y.rock(108, 300, .8) + Y.rock(924, 394, .9) + Y.star5(700, 556, .7, '#ff9f8f') + Y.shell(610, 578) + Y.shell(150, 500);
    m += `<rect x="-500" y="-300" width="2024" height="1240" fill="url(#qvg)"/>`;
    return m;
  }
  const live = () => {
    Y.reseed(29); const rnd = Y.rnd; let m = '';
    for (let i = 0; i < 11; i++) { const x = (rnd() * 1260 - 120) | 0, y = (rnd() * 660 - 10) | 0; if (onLand(x, y) || onLand(x + 30, y)) continue; m += `<g transform="translate(${x} ${y})"><path class="wv" d="M0 0 q8 -6 16 0 t16 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" style="animation-delay:${(-rnd() * 5).toFixed(2)}s"/></g>`; }
    m += `<g transform="translate(0 13)"><path d="${ISL}" ${SC(1.012)} fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="20 14" stroke-linecap="round" class="foam" opacity=".9"/></g>`;
    m += `<g transform="translate(456 617) scale(.36)"><g class="bob">${Y.boatArt('B', 'fish')}</g></g>`;
    [[300, 350, '#ff9fc0'], [600, 350, '#ffcf4a'], [760, 330, '#bda6ff']].forEach(([x, y, c], i) => m += `<g transform="translate(${x} ${y})"><g class="flit" style="animation-delay:${-i * 2}s"><g class="flap"><path d="M0 0 Q-11 -13 -15 -3 Q-13 6 0 0z M0 0 Q11 -13 15 -3 Q13 6 0 0z" fill="${c}" stroke="#fff" stroke-width="1.5"/></g></g></g>`);
    return m;
  };

  /* ───────── 招牌：带“第几单元” ───────── */
  const signArt = id => {
    const p = PL[id], w = [...p.n].length * 20 + (p.u ? 54 : 34), dn = p.u && Y.xia.done(id);
    return `<g class="si"><ellipse cy="21" rx="${w / 2}" ry="6" fill="url(#gsh)"/><rect x="${-w / 2}" y="-17" width="${w}" height="34" rx="17" fill="${dn ? '#f3fff0' : '#fffaf3'}" stroke="${dn ? '#8fd6a0' : '#9ad5c4'}" stroke-width="2.5"/>${p.u ? `<circle cx="${-w / 2 + 18}" r="12" fill="${dn ? '#5fc07e' : '#ff8fab'}"/><text x="${-w / 2 + 18}" y="6" text-anchor="middle" fill="#fff" style="font:700 16px var(--body)">${dn ? '✓' : p.u}</text>` : ''}<text class="sg" x="${p.u ? 11 : 0}" y="7" text-anchor="middle">${p.n}</text></g>`;
  };

  let svg, folkG, markG, root, hud, bubEl = null, bubT = 0, busy = false, target = null, order = '';
  const ents = {};
  const me = M.me = { id: 'me', x: 404, y: 560, path: [], w: 60, face: 1, el: null };
  const FOLK = M.FOLK = {
    xiaoman: { k: 'xiaoman', home: [318, 318], r: 14, w: 46, wear: { hand: 'flower' } },
    baishu: { k: 'baishu', home: [372, 288], r: 8, w: 48, wear: { face: 'glasses' } },
    denden: { k: 'denden', home: [592, 506], r: 12, w: 46 },
    paopao: { k: 'paopao', home: [316, 500], r: 10, w: 44 },
    yuntuan: { k: 'yuntuan', home: [712, 262], r: 10, w: 48 },
    gulu: { k: 'gulu', home: [800, 548], r: 10, w: 46 }
  };
  const mk = (id, y, html, dyn) => { const el = document.createElementNS(Y.NS, 'g'); el.innerHTML = html; folkG.appendChild(el); ents[id] = { el, y, dyn: !!dyn }; return el; };
  const place = f => { const H = Y.CH_H(f.w); f.el.setAttribute('transform', `translate(${(f.x - f.w / 2).toFixed(1)} ${(f.y - H).toFixed(1)})`); f.el.firstChild.setAttribute('transform', f.face < 0 ? `translate(${f.w} 0) scale(-1 1)` : ''); };
  M.redrawMe = () => { if (!folkG) return; if (!me.el) me.el = mk('me', me.y, '', true); me.el.innerHTML = `<g>${Y.me(me.w)}</g>`; place(me); if (hud) { hud.querySelector('.av').innerHTML = Y.me(70); hud.querySelector('.nm').textContent = Y.nameOf(); } };
  const drawFolk = () => Object.keys(FOLK).forEach((id, i) => {
    const f = FOLK[id]; if (f.el) return;
    Object.assign(f, { id, x: f.home[0], y: f.home[1], tx: f.home[0], ty: f.home[1], face: i % 2 ? -1 : 1, wait: 1 + i });
    f.el = mk(id, f.y, `<g>${Y.chara(f.k, f.w, { wear: f.wear, dl: -i * .4 + 's' })}</g><rect x="-6" y="-6" width="${f.w + 12}" height="${Y.CH_H(f.w) + 12}" fill="transparent"/>`, true);
    f.el.dataset.folk = id; f.el.style.cursor = 'pointer'; place(f);
  });
  /* 雾：没做完的地方盖一层，做完散开 */
  M.drawPlaces = () => {
    if (!svg) return;
    Object.keys(PL).forEach(id => { ents['sign_' + id].el.innerHTML = signArt(id); });
    svg.querySelector('.mist').innerHTML = Object.keys(SPOT).filter(id => !Y.xia.done(id)).map((id, i) => { const [x, y] = SPOT[id]; return `<g transform="translate(${x} ${y})"><g class="mst" style="animation-delay:${-i * .9}s"><ellipse cx="-34" cy="12" rx="62" ry="30" fill="url(#qfog)"/><ellipse cx="38" cy="4" rx="64" ry="32" fill="url(#qfog)"/></g></g>`; }).join('');
  };

  const mark = { t: null };
  const updHud = M.updHud = () => {
    if (!hud) return;
    hud.querySelector('.cnt').textContent = Y.xia.count(); hud.querySelector('.mus').textContent = Y.S.music ? '音乐开' : '音乐关';
    const g = Y.xia.goal(); hud.querySelector('.goal').hidden = !g; if (g) hud.querySelector('.gtx').innerHTML = Y.T(g.k); mark.t = g && g.at;
  };
  const markPos = () => { const t = mark.t; if (!t) return null; if (FOLK[t] && FOLK[t].el) return [FOLK[t].x, FOLK[t].y - Y.CH_H(FOLK[t].w) - 2]; if (PL[t]) return [PL[t].door[0], PL[t].door[1] - 70]; return null; };
  const buildHud = () => {
    hud = Y.el('div', 'hud');
    hud.innerHTML = `<button class="mecard" data-t="wear" aria-label="打开衣橱"><span class="av"></span><span><b class="nm"></b><small>下册 完成 <i class="cnt">0</i>/8</small></span></button>
<button class="goal" aria-label="再听一遍现在要做的事"><span class="gico">${Y.SPK}</span><span class="gtx"></span></button>
<div class="tools"><button data-t="jar" aria-label="下册词语罐"><svg viewBox="0 0 40 40"><rect x="11" y="5" width="18" height="6" rx="2" fill="#8fd6b0" stroke="#3f9a78" stroke-width="2"/><path d="M12 11 Q6 18 8 30 Q9 35 14 35 H26 Q31 35 32 30 Q34 18 28 11z" fill="#eafaff" stroke="#3f9a78" stroke-width="2"/><path d="M16 27 l1.6 3.2 3.4 .4 -2.6 2.2z M23 20 l1.6 3.2 3.4 .4 -2.6 2.2z" fill="#ffb03a"/></svg><span>词语罐</span></button>
<button data-t="wear" aria-label="衣橱"><svg viewBox="0 0 40 40"><path d="M20 14 V11 Q20 7 23.5 7 Q27 8 26 11.5" fill="none" stroke="#9b7f8e" stroke-width="2.5" stroke-linecap="round"/><path d="M20 14 L4 26 Q3 29 6 29 H34 Q37 29 36 26z" fill="#c9f0dd" stroke="#4fb89a" stroke-width="2.5" stroke-linejoin="round"/></svg><span>衣橱</span></button>
<button data-t="music" aria-label="音乐开关"><svg viewBox="0 0 40 40"><path d="M15 28 V10 L31 6 V24" fill="none" stroke="#e0789a" stroke-width="3" stroke-linejoin="round"/><circle cx="12" cy="28" r="4.5" fill="#ff9fb8"/><circle cx="28" cy="24" r="4.5" fill="#ff9fb8"/></svg><span class="mus">音乐</span></button></div>`;
    root.appendChild(hud);
    hud.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); Y.sfx('tap');
      if (b.classList.contains('goal')) { const g = Y.xia.goal(); if (g) Y.say(g.k); return; }
      const t = b.dataset.t;
      if (t === 'jar') Y.xia.openJar();
      if (t === 'wear') Y.home.openWardrobe();
      if (t === 'music') { Y.S.music = Y.S.music ? 0 : 1; Y.save(); Y.music.set(!!Y.S.music); updHud(); }
    });
  };
  M.meBubble = (html, ms) => {
    if (bubEl) bubEl.remove(); bubEl = Y.el('div', 'bub mbub', html);
    const [px, py] = Y.toScreen(me.x, me.y - Y.CH_H(me.w) - 6); bubEl.style.left = px + 'px'; bubEl.style.top = py + 'px';
    root.appendChild(bubEl); Y.clampBub(bubEl); clearTimeout(bubT); bubT = setTimeout(() => { if (bubEl) { bubEl.remove(); bubEl = null; } }, ms || 4200);
  };
  M.setBusy = v => { busy = v; };
  M.walkTo = (x, y, tgt) => {
    let b = [x, y]; const [ti, tj] = cell(x, y);
    if (!ok(x, y) || !grid[tj * GW + ti]) { b = nearestOk(x, y); if (!b) return false; }
    const p = findPath([me.x, me.y], b); if (!p) return false; me.path = p; target = tgt || null; return true;
  };
  const arrive = () => {
    const t = target; target = null;
    if (t && t.folk) { const f = FOLK[t.folk]; f.tx = f.x; f.ty = f.y; f.wait = 6; f.face = me.x < f.x ? -1 : 1; me.face = -f.face; place(f); place(me); Y.xia.talkTo(t.folk); return; }
    const pl = t && t.place || Object.keys(PL).find(id => Math.hypot(PL[id].door[0] - me.x, PL[id].door[1] - me.y) < 30);
    if (pl) Y.xia.place(pl);
  };
  const onTap = e => {
    if (busy) return; const q = Y.svgPt(svg, e);
    if (bubEl) { bubEl.remove(); bubEl = null; }
    const ring = Y.el('i', 'ring'), [px, py] = Y.toScreen(q.x, q.y); ring.style.left = px + 'px'; ring.style.top = py + 'px'; root.appendChild(ring); setTimeout(() => ring.remove(), 800);
    const fe = e.target.closest('[data-folk]');
    if (fe) { const f = FOLK[fe.dataset.folk], s = me.x < f.x ? -1 : 1, p = [s, -s].map(k => [f.x + k * 42, f.y + 2]).find(([x, y]) => ok(x, y)) || nearestOk(f.x, f.y + 20); M.walkTo(p[0], p[1], { folk: f.id }); return; }
    const pl = Object.keys(PL).find(id => { const p = PL[id], [sx, sy] = p.sign, w = [...p.n].length * 10 + 30; return (Math.abs(q.x - sx) < w && Math.abs(q.y - sy) < 24) || (SPOT[id] && Math.abs(q.x - SPOT[id][0]) < 86 && q.y > SPOT[id][1] - 74 && q.y < p.door[1] + 8) || (id === 'dock' && Math.hypot(q.x - 440, q.y - 628) < 60); });
    if (pl) { M.walkTo(...PL[pl].door, { place: pl }); return; }
    if (!onLand(q.x, q.y)) { M.meBubble(Y.T('sea')); Y.say('sea'); return; }
    M.walkTo(q.x, q.y);
  };
  const zsort = () => {
    ents.me.y = me.y;
    const list = Object.entries(ents).sort((a, b) => a[1].y - b[1].y), o = list.map(e => e[0]).join();
    if (o !== order) { if (!order) list.forEach(([, e]) => folkG.appendChild(e.el)); else for (let i = list.length - 1, nx = null; i >= 0; i--) { const e = list[i][1]; if (e.dyn && e.el.nextSibling !== nx) folkG.insertBefore(e.el, nx); nx = e.el; } order = o; }
  };
  let raf = 0, last = 0;
  const step = now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    for (const f of [me, ...Object.values(FOLK)]) {
      let mv = false;
      if (f === me) {
        if (me.path.length) {
          const [tx, ty] = me.path[0], dx = tx - me.x, dy = ty - me.y, d = Math.hypot(dx, dy), sp = 160 * dt;
          if (d <= sp) { me.x = tx; me.y = ty; me.path.shift(); if (!me.path.length) { me.el.classList.remove('walk'); place(me); Y.S.at2 = [Math.round(me.x), Math.round(me.y)]; Y.save(); arrive(); continue; } }
          else { me.x += dx / d * sp; me.y += dy / d * sp; }
          if (Math.abs(dx) > 2) me.face = dx < 0 ? -1 : 1; mv = true;
        }
      } else {
        const dx = f.tx - f.x, dy = f.ty - f.y, d = Math.hypot(dx, dy);
        if (d > 1.5) { const st = Math.min(d, 28 * dt); f.x += dx / d * st; f.y += dy / d * st; if (Math.abs(dx) > 2) f.face = dx < 0 ? -1 : 1; mv = true; }
        else if ((f.wait -= dt) <= 0) { const a = Y.rnd() * 6.28, r = Y.rnd() * f.r, nx = f.home[0] + Math.cos(a) * r, ny = f.home[1] + Math.sin(a) * r * .6; if (ok(nx, ny) && los([f.x, f.y], [nx, ny]) && Math.hypot(nx - me.x, ny - me.y) > 40) { f.tx = nx; f.ty = ny; } f.wait = 2 + Y.rnd() * 4; }
        ents[f.id].y = f.y;
      }
      f.el.classList.toggle('walk', mv); if (mv) place(f);
    }
    zsort();
    const mp = markPos(); markG.style.display = mp ? '' : 'none'; if (mp) markG.setAttribute('transform', `translate(${mp[0].toFixed(0)} ${mp[1].toFixed(0)})`);
    raf = requestAnimationFrame(step);
  };

  Y.scenes.map2 = {
    mood: 'day',
    async build(r) {
      root = r; svg = Y.newSvg(r, '春夏岛地图：下册的八个地方');
      const gr = Y.bake(ground(), -500, -300, 2024, 1240, DEFS);
      svg.innerHTML = `<defs>${DEFS}</defs>${gr.tag}<g>${live()}</g><g class="folk"></g><g class="mist" pointer-events="none"></g><g class="mark" pointer-events="none"><g class="mk"><path d="M0 0 L-15 -20 H-6 V-40 H6 V-20 H15z" fill="#ff7fa3" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/></g></g>`;
      folkG = svg.querySelector('.folk'); markG = svg.querySelector('.mark');
      const bk = FG.map(p => { const b = Y.bake(p.art, ...p.box, DEFS); mk('b_' + p.id, p.y, b.tag); return b.ready; });
      Object.keys(PL).forEach(id => { const g = mk('sign_' + id, PL[id].sign[1], ''); g.setAttribute('transform', `translate(${PL[id].sign.join(' ')})`); g.setAttribute('pointer-events', 'none'); });
      [me.x, me.y] = Y.S.at2; if (!ok(me.x, me.y)) [me.x, me.y] = nearestOk(404, 560);
      drawFolk(); M.redrawMe(); buildHud(); svg.addEventListener('click', onTap);
      root.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (!b) return; e.stopPropagation(); Y.sfx('tap'); if (bubEl) { bubEl.remove(); bubEl = null; } Y.xia.enter(b.dataset.go); });
      await Promise.all([gr.ready, ...bk]);
    },
    enter(arg) {
      busy = false; Y.S.isle = 2; Y.save();
      if (typeof arg === 'string' && arg.startsWith('from_')) { const p = PL[arg.slice(5)]; if (p) { [me.x, me.y] = nearestOk(...p.door) || p.door; me.path = []; Y.S.at2 = [me.x, me.y]; Y.save(); } }
      M.drawPlaces(); M.redrawMe(); updHud();
      last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(step);
      Y.xia.onMap(arg);
    },
    leave() { cancelAnimationFrame(raf); if (bubEl) { bubEl.remove(); bubEl = null; } },
    resize() { if (bubEl) { bubEl.remove(); bubEl = null; } }
  };
}
