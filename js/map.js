'use strict';
/* 拾字岛 · 小岛地图：点哪走哪（会绕开房子）、居民溜达、招牌缺字、飘着的字叶、落叶堆 */
{
  const Y = window.Y, $ = Y.$, LINE = Y.LINE, OL = Y.OL;
  const M = Y.map = {};
  const ISL = 'M110 250 C120 140 230 92 330 92 C430 92 470 70 580 76 C700 82 820 100 860 210 C900 300 900 420 860 500 C820 580 720 612 560 612 C420 612 300 618 200 580 C100 545 80 450 90 360 C95 310 100 280 110 250Z';
  const SC = s => `transform="translate(500 345) scale(${s}) translate(-500 -345)"`;

  /* ───────── 地方：门口（站在这儿就算到了）、招牌、哪个字被风吹走了 ───────── */
  const PL = M.PL = {
    poem: { n: '古诗山', door: [230, 318], sign: [200, 352], miss: 1 },
    school: { n: '大树学堂', door: [352, 474], sign: [292, 486], miss: 2 },
    story: { n: '故事屋', door: [495, 336], sign: [495, 360], miss: 1 },
    forest: { n: '童话森林', door: [690, 294], sign: [742, 308], miss: 1 },
    meadow: { n: '观察草地', door: [186, 470], sign: [172, 512], miss: 2 },
    theater: { n: '小剧场', door: [725, 456], sign: [725, 474], miss: 1 },
    home: { n: '我的小屋', door: [470, 566], sign: [470, 592], miss: -1 },
    post: { n: '海边邮局', door: [712, 586], sign: [712, 608], miss: 2 },
    pier: { n: '码头', door: [800, 588], sign: [884, 612], miss: -1 },
    bridge: { n: '春夏岛', door: [842, 232], sign: [902, 238], miss: -1 }
  };
  /* 挡路的地方（房子、山、树林），用椭圆表示 */
  const BLK = [[262, 206, 162, 116], [352, 384, 70, 76], [496, 256, 80, 72], [712, 198, 120, 86], [727, 372, 90, 72], [468, 488, 98, 66], [712, 522, 74, 54], [835, 438, 34, 74],
    [560, 398, 12, 10], [395, 488, 12, 10], [600, 527, 12, 10], [300, 520, 26, 10], [372, 550, 22, 10], [235, 430, 22, 18]];

  /* ───────── 能不能走：在沙滩和草地上、不在房子里 ───────── */
  const cv = document.createElement('canvas').getContext('2d');
  const isl = new Path2D(ISL);
  const onLand = (x, y) => { cv.setTransform(.975, 0, 0, .975, 500 * .025, 345 * .025); return cv.isPointInPath(isl, x, y); };
  const blocked = (x, y) => BLK.some(([cx, cy, rx, ry]) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1);
  const ok = (x, y) => onLand(x, y) && !blocked(x, y);
  M.ok = ok;
  /* 格子地图 + A* 找路，再把路拉直 */
  const G = 10, GW = 103, GH = 65, grid = new Uint8Array(GW * GH);
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) grid[j * GW + i] = ok(i * G + 5, j * G + 5) ? 1 : 0;
  const cell = (x, y) => [Math.max(0, Math.min(GW - 1, Math.floor(x / G))), Math.max(0, Math.min(GH - 1, Math.floor(y / G)))];
  const los = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(d / 5); for (let i = 1; i < n; i++) { const t = i / n; if (!ok(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)) return false; } return true; };
  const nearestOk = (x, y) => {
    const [ci, cj] = cell(x, y);
    for (let r = 0; r < 30; r++) for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
      if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
      const i = ci + di, j = cj + dj; if (i >= 0 && j >= 0 && i < GW && j < GH && grid[j * GW + i]) return [i * G + 5, j * G + 5];
    }
    return null;
  };
  const findPath = (a, b) => {
    if (los(a, b)) return [b];
    const [si, sj] = cell(...a), [ti, tj] = cell(...b), N = GW * GH;
    const gS = new Float32Array(N).fill(1e9), came = new Int32Array(N).fill(-1), closed = new Uint8Array(N), open = [];
    const h = (i, j) => { const dx = Math.abs(i - ti), dy = Math.abs(j - tj); return Math.max(dx, dy) + .41 * Math.min(dx, dy); };
    const s = sj * GW + si; gS[s] = 0; open.push([h(si, sj), s]);
    let found = false, guard = 0;
    while (open.length && guard++ < 9000) {
      let bi = 0; for (let q = 1; q < open.length; q++) if (open[q][0] < open[bi][0]) bi = q;
      const [, cur] = open.splice(bi, 1)[0]; if (closed[cur]) continue; closed[cur] = 1;
      const ci = cur % GW, cj = (cur / GW) | 0;
      if (ci === ti && cj === tj) { found = true; break; }
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue; const ni = ci + di, nj = cj + dj; if (ni < 0 || nj < 0 || ni >= GW || nj >= GH) continue;
        const nx = nj * GW + ni; if (!grid[nx] || closed[nx]) continue;
        if (di && dj && (!grid[cj * GW + ni] || !grid[nj * GW + ci])) continue;
        const g2 = gS[cur] + (di && dj ? 1.41 : 1); if (g2 < gS[nx]) { gS[nx] = g2; came[nx] = cur; open.push([g2 + h(ni, nj), nx]); }
      }
    }
    if (!found) return null;
    let pts = [], c = tj * GW + ti; while (c !== -1 && c !== s) { pts.push([(c % GW) * G + 5, ((c / GW) | 0) * G + 5]); c = came[c]; }
    pts.reverse(); pts[pts.length - 1] = b;
    /* 拉直：能直接走到的点就跳过中间的 */
    const out = []; let from = a, i = 0;
    while (i < pts.length) { let j = pts.length - 1; while (j > i && !los(from, pts[j])) j--; out.push(pts[j]); from = pts[j]; i = j + 1; }
    return out;
  };

  /* ───────── 画地图（不会动的部分烘成一张图） ───────── */
  let svg, ground, live, signsG, folkG, fxG, leavesG, markG, hud, root;
  const rnd = Y.rnd;
  /* 房子单独烘成一块块，放进“按脚的位置排前后”的那一层：主角走到房子后面会被挡住 */
  const FG = [], FGL = {};
  /* 第五章下雪以后，小岛换成冬天：草地盖上雪，树顶、松树、山尖、蘑菇顶都积了雪 */
  let WIN = false;
  const SNOW = `fill="#fbfdff" stroke="${LINE}" stroke-width="1.8" stroke-linejoin="round"`;
  const capT = (x, y, s) => WIN ? `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-33 -60 Q-31 -79 -13 -79 Q-3 -79 0 -73 Q5 -81 15 -80 Q32 -78 34 -60 Q28 -55 23 -61 Q17 -54 10 -60 Q3 -53 -4 -60 Q-11 -54 -18 -60 Q-26 -54 -33 -60z" ${SNOW}/><path d="M-41 -40 Q-38 -52 -27 -52 Q-30 -45 -34 -46 Q-37 -40 -41 -40z M41 -40 Q38 -52 27 -52 Q30 -45 34 -46 Q37 -40 41 -40z" ${SNOW}/><path d="M-22 -72 q8 -4 16 -1" stroke="#dbe8f6" stroke-width="2" fill="none" stroke-linecap="round"/></g>` : '';
  const tree = (x, y, s, g, fr) => Y.tree(x, y, s, g, fr) + capT(x, y, s);
  const pine = (x, y, s) => Y.pine(x, y, s) + (WIN ? `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -78 L-11 -58 Q-6 -54 -2 -58 Q2 -53 6 -57 Q9 -54 11 -58z" ${SNOW}/><path d="M-9 -46 L-15 -34 Q-9 -30 -4 -34 Q1 -29 6 -33 Q11 -30 15 -34 L9 -46z" ${SNOW}/></g>` : '');
  const fg = (id, base, box, art) => { FG.push({ id, y: base, box, art }); return ''; };
  function drawGround() {
    Y.reseed(11); FG.length = 0;
    let m = `<rect x="-500" y="-300" width="2024" height="1240" fill="url(#msea)"/>`;
    [[130, 606, 130, 24], [905, 606, 110, 22], [52, 150, 70, 42], [560, 28, 170, 16], [-120, 420, 140, 30], [1150, 300, 150, 30]].forEach(([x, y, rx, ry]) => m += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#dafcfb" opacity=".4"/>`);
    [[48, 205, 1], [985, 430, -1], [612, 24, 1], [300, 632, -1], [-80, 300, 1], [1110, 520, -1]].forEach(([x, y, d]) => m += `<path transform="translate(${x} ${y}) scale(${d} 1)" d="M-10 0 Q0 -6 9 0 Q0 6 -10 0z M9 0 L15 -5 V5z" fill="#1f6f99" opacity=".22"/>`);
    m += `<g transform="translate(90 560)">${Y.cloudS(.7)}</g><g transform="translate(-140 120)">${Y.cloudS(.6)}</g><g transform="translate(1160 600)">${Y.cloudS(.6)}</g>`;
    /* 远处的春夏岛（下册），雾还没散，桥断了 */
    const FAR = 'M-80 10 C-80 -40 -30 -70 20 -66 C70 -62 100 -30 96 10 C92 50 40 70 -10 66 C-60 62 -80 40 -80 10z';
    m += `<g transform="translate(985 158) scale(.78)"><path d="${FAR}" fill="#d4f7ef" transform="scale(1.14)"/><g transform="translate(0 8)"><path d="${FAR}" fill="url(#mcliff)" ${OL}/></g><path d="${FAR}" fill="url(#msd)" ${OL}/><path d="${FAR}" fill="#cdf2ae" transform="scale(.86)"/>${tree(-30, 12, .55, 'mck')}${Y.hut(22, -26, .9, '#ffb3c9')}${tree(48, 28, .5, 'mck')}${tree(-6, 42, .45, 'gtree')}</g>`;
    const plank = (x, y) => `<rect x="${x - 10}" y="${y - 5}" width="20" height="10" rx="3" fill="url(#gwood)" stroke="${LINE}" stroke-width="1.5" transform="rotate(71 ${x} ${y})"/>`;
    m += `<path d="M848 214 L886 201 M928 186 L911 192" stroke="#a8744c" stroke-width="2"/>` + [[852, 213], [864, 208], [876, 204], [912, 192], [924, 187]].map(p => plank(...p)).join('');
    /* 主岛：浅水 → 岛下的影子 → 岛的厚度 → 沙滩 → 草地的厚度 → 草地 */
    m += `<path d="${ISL}" ${SC(1.09)} fill="#c7f4ef" opacity=".85"/><path d="${ISL}" ${SC(1.045)} fill="#e2fbf3"/><g transform="translate(0 20)"><path d="${ISL}" fill="#1f6d8a" opacity=".16"/></g>`;
    m += `<g transform="translate(0 13)"><path d="${ISL}" fill="url(#mcliff)" stroke="${LINE}" stroke-width="2"/></g>`;
    m += `<path d="${ISL}" fill="url(#msd)" stroke="${LINE}" stroke-width="2"/><path d="${ISL}" ${SC(.988)} fill="none" stroke="#fffaf0" stroke-width="3" opacity=".9"/>`;
    m += `<g transform="translate(0 7)"><path d="${ISL}" ${SC(.93)} fill="url(#${WIN ? 'mgsidew' : 'mgside'})"/></g><path d="${ISL}" ${SC(.93)} fill="url(#${WIN ? 'mgrw' : 'mgr'})"/>`;
    m += `<g clip-path="url(#mcg)"><ellipse cx="255" cy="215" rx="190" ry="120" fill="${WIN ? '#ffffff' : '#ffd9a2'}" opacity="${WIN ? .8 : .55}"/><ellipse cx="705" cy="190" rx="160" ry="95" fill="${WIN ? '#e6f0fb' : '#ffe2b4'}" opacity=".5"/><ellipse cx="190" cy="440" rx="120" ry="75" fill="${WIN ? '#f7fbff' : '#eefbbe'}" opacity=".85"/><rect width="1024" height="640" fill="url(#mlt)"/><rect width="1024" height="640" fill="url(#mdk)"/></g><path d="${ISL}" ${SC(.93)} fill="none" stroke="#f3ffd8" stroke-width="3" opacity=".8"/>`;
    let tf = '';
    for (let i = 0; i < 90; i++) { const x = 140 + rnd() * 720, y = 120 + rnd() * 470; if (((x - 490) / 345) ** 2 + ((y - 352) / 235) ** 2 > 1) continue; tf += i % 3 ? `<path transform="translate(${x.toFixed(0)} ${y.toFixed(0)})" d="M-6 0 q1 -7 3 -2 q1 -8 3 -1 q2 -7 4 0" stroke="${WIN ? '#a9c2d8' : '#6fb35e'}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="${WIN ? .55 : .7}"/>` : WIN ? `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><circle r="2.6" fill="#fff" stroke="#c9dcef" stroke-width="1"/></g>` : `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><circle r="2.8" fill="${['#fff', '#ffd6e2', '#fff3b0'][(i >> 2) % 3]}"/><circle r="1.1" fill="#ffc94f"/></g>`; }
    m += tf;
    /* 小路 */
    const RD = 'M470 560 Q468 420 495 345 M495 345 Q400 318 300 330 M470 560 Q330 525 215 470 M470 560 Q600 560 712 586 M495 345 Q600 300 690 292 M495 345 Q610 380 725 456 M415 470 Q450 420 495 345 M712 586 Q760 590 800 588';
    m += `<path d="${RD}" fill="none" stroke="#dcb27e" stroke-width="28" stroke-linecap="round"/><path d="${RD}" fill="none" stroke="#fbe7c4" stroke-width="20" stroke-linecap="round"/><path d="${RD}" fill="none" stroke="#f1d3a2" stroke-width="10" stroke-dasharray="0 22" stroke-linecap="round"/><path d="${RD}" fill="none" stroke="#fffaf0" stroke-width="4" stroke-dasharray="0 22" stroke-dashoffset="1.6" stroke-linecap="round"/>`;
    /* 古诗山：石径斜斜，白云里有人家，山脚是枫林 */
    m += `<path d="M108 312 Q150 200 196 170 Q228 150 256 176 Q290 210 322 312z" fill="#f7dcc8" ${OL}/><path d="M150 318 Q205 200 262 122 Q288 100 312 124 Q362 196 414 318z" fill="url(#mmt)" ${OL}/><path d="M290 110 Q302 108 312 124 Q362 196 414 318 L336 318 Q326 226 290 110z" fill="#d27e56" opacity=".26"/><path d="M158 310 Q206 204 262 126" fill="none" stroke="#fff5e6" stroke-width="4" stroke-linecap="round" opacity=".9"/>`;
    if (WIN) m += `<path d="M236 158 Q256 128 268 116 Q288 98 306 118 Q322 138 338 162 Q328 156 318 164 Q308 152 297 162 Q286 150 275 162 Q264 152 253 164 Q244 154 236 158z" ${SNOW}/><path d="M178 186 Q196 166 214 158 Q236 152 250 170 Q241 166 233 175 Q223 166 213 176 Q201 168 191 180 Q184 177 178 186z" ${SNOW}/>`;
    m += `<path d="M216 206 q12 -6 24 0 M332 186 q10 -5 20 0 M190 268 q14 -6 28 0 M352 262 q12 -5 24 0" stroke="#d98b62" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"/>`;
    m += pine(318, 200, .32) + pine(236, 250, .42) + pine(150, 236, .36);
    m += `<path d="M276 316 L304 284 L266 254 L298 220 L270 190 L292 160 L280 142" fill="none" stroke="#c99a72" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/><path d="M276 316 L304 284 L266 254 L298 220 L270 190 L292 160 L280 142" fill="none" stroke="#fff7ea" stroke-width="6" stroke-dasharray="6 5" stroke-linecap="round" stroke-linejoin="round"/>`;
    m += `<ellipse cx="282" cy="238" rx="96" ry="9" fill="#fff" opacity=".5"/>`;
    m += `<g transform="translate(288 132) scale(.36)"><ellipse cy="12" rx="34" ry="7" fill="url(#gsh)"/><rect x="-22" y="-22" width="44" height="34" rx="5" fill="url(#gwall)" stroke="${LINE}" stroke-width="3"/><path d="M-32 -18 Q0 -54 32 -18 Q0 -26 -32 -18z" fill="#ff8a8a" stroke="${LINE}" stroke-width="3"/><rect x="-14" y="-6" width="11" height="18" rx="4" fill="#c07c70"/><circle cx="10" cy="-4" r="6" fill="url(#gwin)" stroke="#fff" stroke-width="2"/></g>`;
    m += `<g transform="translate(258 150)">${Y.cloudS(.5)}</g><g transform="translate(332 132)">${Y.cloudS(.4)}</g>`;
    /* 山脚的枫树、诗亭、路灯、长椅：和房子一样参与前后排序，主角走到它们后面就会被挡住 */
    const tr = (id, x, y, k, g) => fg(id, y, [x - 48 * k, y - 86 * k, 96 * k, 104 * k].map(Math.round), tree(x, y, k, g));
    m += tr('mp1', 212, 302, .5, 'gmaple') + tr('mp2', 172, 312, .62, 'gmaple') + tr('mp3', 240, 320, .42, 'gmaple');
    /* 诗亭：山脚下的小亭子 */
    m += fg('pav', 326, [220, 280, 84, 54], `<g transform="translate(262 326)"><ellipse cy="4" rx="26" ry="6" fill="url(#gsh)"/><rect x="-18" y="-26" width="5" height="30" rx="2" fill="#d9534f" ${OL}/><rect x="13" y="-26" width="5" height="30" rx="2" fill="#d9534f" ${OL}/><path d="M-30 -24 Q0 -44 30 -24 Q24 -20 0 -22 Q-24 -20 -30 -24z" fill="url(#groofG)" ${OL}/><path d="M-30 -24 l-5 -5 M30 -24 l5 -5" stroke="${LINE}" stroke-width="2" stroke-linecap="round"/><rect x="-10" y="-20" width="20" height="9" rx="2" fill="#fff6e0" stroke="#d9a96a" stroke-width="1.2"/></g>`);
    /* 童话森林：大蘑菇房子 */
    const mush = (x, y, s, h) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="6" rx="62" ry="12" fill="url(#gsh)"/><path d="M-28 4 Q-32 -36 -22 -52 H22 Q32 -36 28 4z" fill="url(#gwall)" ${OL}/>` +
      (h ? `<path d="M-11 4 V-14 Q0 -26 11 -14 V4z" fill="#c07c70" ${OL}/><path d="M-3.5 3 V-22 M3.5 3 V-22" stroke="#a5635a" stroke-width="1.3"/><circle cx="6.5" cy="-6" r="1.8" fill="#ffd166"/><ellipse cy="9" rx="15" ry="3.6" fill="url(#gstone)" ${OL}/>${Y.win(0, -35, 6, 4)}` + [[-34, 2, '#ff8fab'], [-40, -2, '#fff'], [34, 2, '#ffd166'], [40, -2, '#c9a8ff']].map(([a, b, c]) => `<circle cx="${a}" cy="${b}" r="3.4" fill="${c}" stroke="#fff" stroke-width="1"/>`).join('') : '') +
      `<ellipse cy="-41" rx="56" ry="8" fill="#ffe9da" ${OL}/><path d="M-40 -38 v-4 M-26 -36 v-5 M-12 -35 v-5 M0 -35 v-5 M12 -35 v-5 M26 -36 v-5 M40 -38 v-4" stroke="#f1c9b2" stroke-width="1.4"/>` +
      `<path d="M-66 -46 Q-62 -110 0 -114 Q62 -110 66 -46 Q0 -32 -66 -46z" fill="url(#gmush)" ${OL}/><circle cx="-36" cy="-70" r="10" fill="#fff"/><circle cx="6" cy="-92" r="12" fill="#fff"/><circle cx="40" cy="-64" r="9" fill="#fff"/><circle cx="-8" cy="-58" r="6" fill="#fff"/><circle cx="24" cy="-80" r="4.5" fill="#fff"/><path d="M-44 -64 a10 10 0 0 0 16 0 M30 -60 a9 9 0 0 0 16 0" stroke="#ffc6c6" stroke-width="2" fill="none"/><ellipse cx="-30" cy="-94" rx="16" ry="8" fill="#fff" opacity=".45" transform="rotate(-25 -30 -94)"/></g>`;
    m += tree(735, 160, .7, 'gyel') + tree(770, 205, .9, 'gtree', '#ff7a8a') + tree(640, 232, .75, 'gyel') + tree(600, 262, .6, 'gtree', '#ffd166') + tree(815, 262, .7, 'gmaple');
    const mushW = (x, y, k, h) => mush(x, y, k, h) + (WIN ? `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-54 -82 Q-46 -108 0 -113 Q46 -108 54 -82 Q47 -76 39 -82 Q29 -74 19 -82 Q9 -74 -1 -82 Q-11 -74 -21 -82 Q-31 -74 -41 -82 Q-48 -76 -54 -82z" ${SNOW}/></g>` : '');
    m += fg('forest', 274, [596, 136, 204, 170], mushW(700, 268, 1, true) + mushW(648, 292, .42) + mushW(756, 290, .36));
    /* 故事屋：叠起来的书，屋顶是一本打开的书 */
    m += fg('story', 318, [372, 136, 248, 236], `<g transform="translate(495 312)"><ellipse cy="10" rx="95" ry="16" fill="url(#gsh)"/><circle cx="0" cy="-60" r="110" fill="url(#gwarm)" opacity=".5"/>
<rect x="-72" y="-32" width="144" height="40" rx="9" fill="url(#mbP)" ${OL}/><rect x="58" y="-28" width="10" height="32" rx="3" fill="#fff8ec"/><path d="M60 -20 h6 M60 -12 h6 M60 -4 h6" stroke="#ead7c4" stroke-width="1.5"/><path d="M-62 -32 V8 M-56 -32 V8 M46 -32 V8" stroke="#e4789a" stroke-width="2"/>
<rect x="-62" y="-70" width="124" height="40" rx="9" fill="url(#mbB)" ${OL}/><rect x="-58" y="-66" width="10" height="32" rx="3" fill="#fff8ec"/><path d="M-56 -58 h6 M-56 -50 h6 M-56 -42 h6" stroke="#ead7c4" stroke-width="1.5"/><path d="M48 -70 V-30 M54 -70 V-30" stroke="#5f9fdc" stroke-width="2"/><rect x="-16" y="-58" width="32" height="14" rx="4" fill="#fffaf0" stroke="#5f9fdc" stroke-width="1.5"/><path d="M-10 -53 h20 M-10 -49 h13" stroke="#b9cfe6" stroke-width="1.5"/>
<rect x="-50" y="-104" width="100" height="36" rx="9" fill="url(#mbY)" ${OL}/><path d="M-40 -104 V-68 M-34 -104 V-68 M34 -104 V-68 M40 -104 V-68" stroke="#e8b44a" stroke-width="2"/>
<path d="M-74 -100 Q-38 -136 0 -114 Q38 -136 74 -100 L74 -92 Q38 -126 0 -104 Q-38 -126 -74 -92z" fill="url(#mbP)" ${OL}/>
<path d="M-68 -100 Q-36 -128 0 -108 Q36 -128 68 -100 Q36 -122 0 -102 Q-36 -122 -68 -100z" fill="#fffdf6" stroke="#e7c3a6" stroke-width="2"/><path d="M-56 -106 Q-36 -120 -12 -110 M-50 -103 Q-34 -114 -16 -106 M12 -110 Q36 -120 56 -106 M16 -106 Q34 -114 50 -103" stroke="#ecd5c3" stroke-width="1.4" fill="none"/>
<path d="M-13 8 V-12 Q0 -29 13 -12 V8z" fill="#c07c70" ${OL}/><path d="M-4.5 7 V-20 M4.5 7 V-20" stroke="#a5635a" stroke-width="1.3"/><circle cx="8.5" cy="-2" r="2" fill="#ffd166" stroke="${LINE}" stroke-width="1"/><ellipse cy="13" rx="18" ry="4" fill="url(#gstone)" ${OL}/>
${Y.win(-34, -50, 9)}${Y.win(34, -50, 9)}${Y.win(0, -86, 8)}
<path d="M44 -104 v38 l-7 -6 l-7 6 v-38z" fill="#ff7fa0" ${OL}/><ellipse cx="-44" cy="-24" rx="18" ry="5" fill="#fff" opacity=".4"/>
<g transform="translate(-34 8)"><rect x="-9" y="-5" width="18" height="5" rx="1.5" fill="#9fd0f7" stroke="${LINE}" stroke-width="1.2"/><rect x="-7" y="-10" width="15" height="5" rx="1.5" fill="#ffd166" stroke="${LINE}" stroke-width="1.2"/><rect x="-8" y="-15" width="13" height="5" rx="1.5" fill="#ff9fb8" stroke="${LINE}" stroke-width="1.2"/></g></g>`);
    /* 大树学堂：一棵大树，树上有小教室，树枝上挂着铃铛 */
    m += fg('school', 456, [232, 250, 240, 228], `<g transform="translate(352 456)"><ellipse cy="4" rx="80" ry="15" fill="url(#gsh)"/>
<path d="M-26 2 Q-14 -10 -14 -46 L-8 -78 H8 L14 -46 Q14 -10 26 2 Q12 -2 0 4 Q-12 -2 -26 2z" fill="url(#gwood)" ${OL}/><path d="M-4 -6 q-3 -16 0 -34 M6 -14 q2 -10 0 -20" stroke="#b97f52" stroke-width="2" fill="none"/><path d="M-26 2 q-10 4 -18 0 M26 2 q10 4 18 0" stroke="#a8744c" stroke-width="4" stroke-linecap="round"/>
${Y.union([[-58, -112, 34], [58, -112, 34], [-34, -146, 38], [30, -150, 40], [0, -120, 40], [-70, -80, 22], [72, -80, 22]], 'url(#gyel)', 2.3)}
<path d="M-80 -100 q14 10 30 4 M40 -92 q16 8 34 -4 M-30 -168 q14 -8 30 0" stroke="${LINE}" stroke-width="1.6" fill="none" opacity=".2"/><ellipse cx="-38" cy="-170" rx="16" ry="8" fill="url(#ghi)"/><circle cx="-74" cy="-108" r="6" fill="#fff" opacity=".35"/>
${[[-50, -128, '#ff8a6a'], [44, -136, '#ff8a6a'], [-14, -160, '#ffb36b'], [64, -100, '#ff8a6a'], [-66, -94, '#ffb36b']].map(([a, b, c]) => `<circle cx="${a}" cy="${b}" r="4.2" fill="${c}" stroke="${LINE}" stroke-width="1.1"/>`).join('')}
${WIN ? `<path d="M-68 -158 Q-64 -187 -34 -185 Q-14 -185 -4 -177 Q6 -193 30 -191 Q63 -189 70 -158 Q62 -150 54 -158 Q44 -148 34 -156 Q24 -148 14 -156 Q4 -148 -6 -156 Q-16 -148 -26 -156 Q-36 -148 -46 -156 Q-57 -150 -68 -158z" ${SNOW}/><path d="M-90 -112 Q-86 -134 -64 -136 Q-66 -126 -74 -126 Q-80 -116 -90 -112z M90 -112 Q86 -134 64 -136 Q66 -126 74 -126 Q80 -116 90 -112z" ${SNOW}/>` : ''}
<rect x="-46" y="-84" width="92" height="9" rx="3" fill="url(#gwood)" ${OL}/>${[-40, -28, -16, -4, 8, 20, 32, 44].map(x => `<path d="M${x} -84 V-96" stroke="#c98d5e" stroke-width="2.4" stroke-linecap="round"/>`).join('')}<path d="M-44 -96 H44" stroke="#c98d5e" stroke-width="2.4"/>
<path d="M-30 -84 V-118 Q-30 -124 -24 -124 H24 Q30 -124 30 -118 V-84z" fill="url(#gwall)" ${OL}/><path d="M-38 -120 L0 -146 L38 -120z" fill="url(#groofG)" ${OL}/>${WIN ? `<path d="M-37 -121 L0 -146 L37 -121 Q29 -115 22 -121 Q14 -115 7 -121 Q0 -115 -7 -121 Q-14 -115 -22 -121 Q-29 -115 -37 -121z" ${SNOW}/>` : ''}${Y.scal(-30, 30, -128, 10, '#e2f7cf')}
<rect x="-22" y="-116" width="26" height="18" rx="3" fill="#4f7a6a" stroke="#c98d5e" stroke-width="3"/><path d="M-18 -110 h10 M-18 -105 h16" stroke="#fff" stroke-width="1.4" opacity=".8"/>${Y.win(17, -104, 6.5, 4)}
<path d="M-8 -76 V2 M8 -76 V2" stroke="#a8744c" stroke-width="2"/>${[-66, -54, -42, -30, -18, -6].map(y => `<path d="M-8 ${y} H8" stroke="#c98d5e" stroke-width="3" stroke-linecap="round"/>`).join('')}
<path d="M54 -96 V-80" stroke="#a8744c" stroke-width="1.6"/></g>`);
    /* 观察草地：小花、蒲公英、放大镜、蝴蝶 */
    for (let i = 0; i < 46; i++) { const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()), x = 190 + Math.cos(a) * r * 110, y = 440 + Math.sin(a) * r * 62, col = ['#ff9fbf', '#ffe07a', '#ffffff', '#c9a8ff'][i % 4]; m += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><path d="M0 0 v5" stroke="#7cbf6a" stroke-width="1.5"/>${[0, 72, 144, 216, 288].map(a2 => `<circle cx="${(3 * Math.cos(a2 * Math.PI / 180)).toFixed(1)}" cy="${(3 * Math.sin(a2 * Math.PI / 180)).toFixed(1)}" r="2.3" fill="${col}"/>`).join('')}<circle r="1.6" fill="#ffcf4a"/></g>`; }
    [[140, 410], [250, 470], [205, 395]].forEach(([x, y]) => m += `<g transform="translate(${x} ${y})"><path d="M0 0 V22" stroke="#7cbf6a" stroke-width="2.5"/><circle r="10" fill="#fff" opacity=".92" stroke="#e1e9ee" stroke-width="1.5"/>${[...Array(10)].map((_, j) => `<path d="M0 0 L${(9 * Math.cos(j * .628)).toFixed(1)} ${(9 * Math.sin(j * .628)).toFixed(1)}" stroke="#eef2f4" stroke-width="1"/>`).join('')}<circle r="3" fill="#f3f7e8"/></g>`);
    m += `<g transform="translate(232 428) rotate(-24)"><ellipse cx="6" cy="72" rx="20" ry="5" fill="url(#gsh)"/><rect x="-6" y="24" width="12" height="48" rx="6" fill="url(#gwood)" ${OL}/><path d="M-6 40 h12 M-6 56 h12" stroke="#c48e60" stroke-width="1.5"/><circle r="28" fill="#e6f8ff" opacity=".75"/><circle r="28" fill="none" stroke="#f2b35e" stroke-width="9"/><circle r="28" fill="none" stroke="#ffdc9a" stroke-width="3"/><circle r="33" fill="none" stroke="${LINE}" stroke-width="2"/><circle r="23" fill="none" stroke="${LINE}" stroke-width="1.4"/><ellipse cx="-9" cy="-10" rx="11" ry="6" fill="#fff" opacity=".9" transform="rotate(-35 -9 -10)"/></g>`;
    m += Y.bed(222, 500, 4, ['#ff8fab', '#ffd166', '#c9a8ff', '#ffb3c9']);
    /* 小剧场：台上摆着一口大缸（《司马光》） */
    m += fg('theater', 444, [616, 280, 220, 172], `<g transform="translate(725 432)"><ellipse cy="14" rx="96" ry="14" fill="url(#gsh)"/><path d="M-84 0 H84 L74 18 H-74z" fill="url(#gwood)" ${OL}/><path d="M-80 6 H80" stroke="#c48e60" stroke-width="1.5"/><rect x="-72" y="-72" width="144" height="74" rx="6" fill="#ffeef3" ${OL}/><circle cx="0" cy="-30" r="44" fill="url(#gwarm)"/>
<g><ellipse cy="1" rx="20" ry="4" fill="url(#gsh)"/><path d="M-16 0 Q-24 -18 -14 -32 H14 Q24 -18 16 0z" fill="url(#gvase)" ${OL}/><path d="M-17 -16 q8 -6 17 0 q9 6 17 0" stroke="#7fb0ea" stroke-width="2" fill="none"/><path d="M-12 -7 q6 -4 12 0 q6 4 12 0" stroke="#a9c9f2" stroke-width="1.6" fill="none"/><ellipse cy="-32" rx="15" ry="4" fill="#a8e2f3" ${OL}/><ellipse cx="-8" cy="-21" rx="3" ry="6" fill="#fff" opacity=".8"/></g>
<path d="M-72 -72 Q-36 -30 -56 2 H-72z" fill="#ff7fa0" ${OL}/><path d="M72 -72 Q36 -30 56 2 H72z" fill="#ff7fa0" ${OL}/><path d="M-66 -64 Q-44 -34 -58 -4 M66 -64 Q44 -34 58 -4" stroke="#ffb3c9" stroke-width="2.5" fill="none"/>
<path d="M-64 -40 l2 4 4.4 .6 -3.2 3 .8 4.4 -4 -2.2 -4 2.2 .8 -4.4 -3.2 -3 4.4 -.6z M64 -40 l2 4 4.4 .6 -3.2 3 .8 4.4 -4 -2.2 -4 2.2 .8 -4.4 -3.2 -3 4.4 -.6z" fill="#fff3a8"/>
<path d="M-90 -68 L0 -120 L90 -68z" fill="#fff" ${OL}/><path d="M0 -120 L-54 -68 H-36z M0 -120 L-18 -68 H0z M0 -120 L18 -68 H36z M0 -120 L54 -68 H72z" fill="#ff9fb8"/>
<path d="M-90 -68 q11.25 14 22.5 0 q11.25 14 22.5 0 q11.25 14 22.5 0 q11.25 14 22.5 0 q11.25 14 22.5 0 q11.25 14 22.5 0 q11.25 14 22.5 0 q11.25 14 22.5 0z" fill="#ff8fab" ${OL}/>
<path d="M0 -120 V-142" stroke="#a8744c" stroke-width="3"/><path d="M0 -142 L18 -136 L0 -130z" fill="#ffd166" stroke="${LINE}" stroke-width="1.5" stroke-linejoin="round"/></g>`);
    /* 灯塔 */
    m += fg('light', 508, [764, 330, 120, 194], `<g transform="translate(835 505)"><ellipse cy="6" rx="38" ry="8" fill="url(#gsh)"/>${Y.rock(-26, 4, .9)}${Y.rock(25, 6, .7)}<path d="M-20 0 L-13 -112 H13 L20 0z" fill="#fffaf4" ${OL}/><path d="M-18.6 -22 Q0 -16 18.6 -22 L17.2 -44 Q0 -38 -17.2 -44z M-15.8 -66 Q0 -60 15.8 -66 L14.4 -88 Q0 -82 -14.4 -88z" fill="#ff9fb4"/><path d="M-9 -106 L-13 -6" stroke="#fff" stroke-width="4" opacity=".7"/>
<path d="M-7 0 V-14 Q0 -21 7 -14 V0z" fill="#8fbfe8" ${OL}/><rect x="-4" y="-58" width="8" height="10" rx="4" fill="url(#gwin)" stroke="${LINE}" stroke-width="1.5"/>
<rect x="-14" y="-140" width="28" height="24" rx="5" fill="#fff6c9" ${OL}/><path d="M-5 -140 V-116 M5 -140 V-116" stroke="#e8c878" stroke-width="1.5"/><circle cx="0" cy="-128" r="38" fill="url(#gwarm)"/>
<rect x="-21" y="-116" width="42" height="6" rx="2.5" fill="#ff8a8a" ${OL}/><path d="M-18 -116 V-124 M-12 -116 V-124 M-6 -116 V-124 M0 -116 V-124 M6 -116 V-124 M12 -116 V-124 M18 -116 V-124 M-19.5 -124 H19.5" stroke="${LINE}" stroke-width="1.4" stroke-linecap="round"/>
<path d="M-19 -138 Q0 -164 19 -138z" fill="#ff8a8a" ${OL}/><circle cy="-158" r="3" fill="#ffd166" ${OL}/></g>`);
    const lp = (id, x, y) => fg(id, y, [x - 26, y - 80, 52, 86], Y.lamp(x, y, .8));
    m += lp('lp1', 560, 398) + lp('lp2', 395, 488) + lp('lp3', 600, 527) + fg('bench', 524, [272, 496, 56, 34], Y.bench(300, 524)) + fg('bush1', 552, [342, 526, 60, 32], Y.bush(372, 552, .8, 'gtree', '#ff8fab'));
    /* 主角的小屋 */
    m += fg('home', 550, [352, 410, 238, 160], `<g transform="translate(470 545)"><ellipse cy="9" rx="88" ry="15" fill="url(#gsh)"/>
<rect x="22" y="-120" width="18" height="36" rx="3" fill="#eeb294" ${OL}/><path d="M22 -110 h18 M22 -100 h18 M31 -120 v10 M26 -110 v10 M35 -110 v10 M31 -100 v10" stroke="#cf8f70" stroke-width="1.2"/><rect x="18.5" y="-125" width="25" height="7" rx="3" fill="#e3a282" ${OL}/>
<path d="M-50 2 V-48 Q-50 -62 -36 -62 H36 Q50 -62 50 -48 V2z" fill="url(#gwall)" ${OL}/><path d="M-50 -24 H50 M-50 -38 H50" stroke="#efe0cf" stroke-width="1.6"/>
<rect x="-50" y="-9" width="100" height="11" fill="url(#gstone)" ${OL}/>${[-41, -27, 27, 41].map(x => `<ellipse cx="${x}" cy="-3.5" rx="5.5" ry="2.6" fill="#fff" opacity=".8"/>`).join('')}
<path d="M-64 -54 Q-62 -120 0 -124 Q62 -120 64 -54 Q0 -40 -64 -54z" fill="url(#groofP)" ${OL}/>${Y.scal(-58, 58, -72, 9.67, '#ffd3de')}${Y.scal(-52, 52, -89, 9.45, '#ffd3de')}${Y.scal(-42, 42, -104, 9.33, '#ffd3de')}${Y.scal(-28, 28, -116, 9.33, '#ffd3de')}<ellipse cx="-26" cy="-104" rx="18" ry="8" fill="#fff" opacity=".4" transform="rotate(-20 -26 -104)"/>
<path d="M-64 -54 q8 12 16 0 q8 12 16 0 q8 12 16 0 q8 12 16 0 q8 12 16 0 q8 12 16 0 q8 12 16 0 q8 12 16 0" fill="#ffe0e8" ${OL}/>
<path d="M-13 2 V-20 Q0 -36 13 -20 V2z" fill="#c07c70" ${OL}/><path d="M-4.5 1 V-29 M4.5 1 V-29" stroke="#a5635a" stroke-width="1.4"/><circle cx="8.5" cy="-9" r="2" fill="#ffd166" stroke="${LINE}" stroke-width="1"/>${Y.heartP(0, -21, 1, '#ffd0dc')}
<ellipse cx="0" cy="8" rx="17" ry="4.2" fill="url(#gstone)" ${OL}/><ellipse cx="-5" cy="16" rx="9" ry="3.2" fill="url(#gstone)" stroke="#cdbfb2" stroke-width="1.2"/>
<g transform="translate(-28 -32)"><circle r="26" fill="url(#gwarm)"/><path d="M0 10 C-16 0 -12 -14 -4 -11 Q0 -10 0 -6 Q0 -10 4 -11 C12 -14 16 0 0 10z" fill="url(#gwin)" stroke="${LINE}" stroke-width="5.5" stroke-linejoin="round"/><path d="M0 10 C-16 0 -12 -14 -4 -11 Q0 -10 0 -6 Q0 -10 4 -11 C12 -14 16 0 0 10z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M0 -6 V9 M-11 -2 H11" stroke="#fff" stroke-width="2"/><path d="M-9 -10 q3 7 1 13 M9 -10 q-3 7 -1 13" stroke="#ff9fb8" stroke-width="3" fill="none" stroke-linecap="round"/></g>
${Y.fbox(-28, -20, 30, ['#ff8fab', '#ffd166', '#fff', '#ff8fab'])}${Y.win(28, -32, 10)}${Y.fbox(28, -20, 24, ['#c9a8ff', '#ff8fab', '#ffd166'])}
<g transform="translate(-100 2)"><rect x="-2.5" y="-26" width="5" height="28" fill="#b07a4e" ${OL}/><path d="M-13 -24 V-34 Q-13 -42 0 -42 Q13 -42 13 -34 V-24z" fill="#ff9fb4" ${OL}/><path d="M-8 -31 h16" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M13 -36 V-49 h8 v5 h-8" fill="#ffd166" stroke="${LINE}" stroke-width="1.3" stroke-linejoin="round"/></g>
${Y.fence(-84, 4, 2)}${Y.fence(58, 4, 2)}${Y.bed(-46, 15, 3, ['#ff8fab', '#ffd166', '#c9a8ff'])}${Y.bed(22, 15, 3, ['#ffb3c9', '#fff', '#ff8fab'])}</g>`);
    /* 海边邮局 */
    const awn = [...Array(5)].map((_, i) => { const a = -20 + i * 8, b = -23 + i * 9.2; return `<path d="M${a} -42 H${a + 8} L${(b + 9.2).toFixed(1)} -33 H${b.toFixed(1)}z" fill="${i % 2 ? '#fff' : '#ff9fb8'}"/><path d="M${b.toFixed(1)} -33 a4.6 4.6 0 0 0 9.2 0z" fill="${i % 2 ? '#fff' : '#ff9fb8'}" stroke="${LINE}" stroke-width="1.4"/>`; }).join('');
    m += fg('post', 572, [616, 462, 192, 124], `<g transform="translate(712 568)"><ellipse cy="8" rx="80" ry="12" fill="url(#gsh)"/>
<g transform="translate(-64 2)"><rect x="-12" y="-18" width="24" height="18" rx="2" fill="#f2d1a8" ${OL}/><path d="M0 -18 V0 M-12 -9 H12" stroke="#d9a86a" stroke-width="2"/><rect x="-8" y="-32" width="16" height="14" rx="2" fill="#f8e0bd" ${OL}/><path d="M0 -32 V-18" stroke="#d9a86a" stroke-width="2"/></g>
<rect x="-50" y="-58" width="100" height="60" rx="8" fill="url(#gwall)" ${OL}/><path d="M-50 -40 H50 M-50 -24 H50" stroke="#efe0cf" stroke-width="1.6"/><rect x="-50" y="-8" width="100" height="10" fill="url(#gstone)" ${OL}/>
<path d="M-64 -52 L0 -98 L64 -52z" fill="url(#groofR)" ${OL}/>${Y.scal(-48, 48, -62, 9.6, '#ffd8cf')}${Y.scal(-32, 32, -74, 9.14, '#ffd8cf')}${Y.scal(-16, 16, -86, 8, '#ffd8cf')}
<circle cx="0" cy="-68" r="12.5" fill="#fff" ${OL}/><g transform="translate(0 -68)"><rect x="-7" y="-5" width="14" height="10" rx="1.5" fill="#fff" stroke="#e0646c" stroke-width="1.6"/><path d="M-7 -5 L0 1 L7 -5" fill="none" stroke="#e0646c" stroke-width="1.6"/></g>
<path d="M-12 2 V-16 Q-12 -27 0 -27 Q12 -27 12 -16 V2z" fill="#8fbfe8" ${OL}/><rect x="-6" y="-21" width="12" height="9" rx="4" fill="#d8efff" stroke="#fff" stroke-width="1.5"/><circle cx="7.5" cy="-6" r="1.8" fill="#ffd166"/>${awn}<rect x="-21" y="-45" width="42" height="4" rx="2" fill="#ff8fab" ${OL}/>
<g transform="translate(-31 -30)"><rect x="-10" y="-9" width="20" height="18" rx="5" fill="url(#gwin)" stroke="${LINE}" stroke-width="5"/><rect x="-10" y="-9" width="20" height="18" rx="5" fill="none" stroke="#fff" stroke-width="2.6"/><path d="M0 -9 V9 M-10 0 H10" stroke="#fff" stroke-width="2"/></g>${Y.fbox(-31, -19, 26, ['#ff8fab', '#fff', '#ffd166'])}${Y.win(31, -30, 8.5, 5)}${Y.fbox(31, -19, 22, ['#c9a8ff', '#ff8fab', '#fff'])}
<g transform="translate(66 2)"><rect x="-10" y="-30" width="20" height="30" rx="3" fill="#ff7a7a" ${OL}/><path d="M-10 -24 Q-10 -37 0 -37 Q10 -37 10 -24z" fill="#ff8f8f" ${OL}/><rect x="-6" y="-22" width="12" height="3" rx="1.5" fill="#7a3a3a"/><rect x="-6" y="-14" width="12" height="7" rx="1.5" fill="#fff"/><ellipse cx="-5" cy="-29" rx="2" ry="3.4" fill="#fff" opacity=".6"/></g></g>`);
    m += `<g transform="translate(790 590) rotate(18)"><rect x="0" y="-12" width="120" height="24" rx="4" fill="url(#gwood)" ${OL}/>${[20, 40, 60, 80, 100].map(x => `<path d="M${x} -12 V12" stroke="#c48e60" stroke-width="2"/><circle cx="${x - 10}" cy="-7" r="1.4" fill="#a8744c"/><circle cx="${x - 10}" cy="7" r="1.4" fill="#a8744c"/>`).join('')}<rect x="104" y="12" width="6" height="16" fill="#a8744c"/><rect x="8" y="12" width="6" height="14" fill="#a8744c"/><rect x="108" y="-22" width="9" height="16" rx="3" fill="url(#gwood)" ${OL}/><path d="M108 -16 q4.5 3 9 0" stroke="#e8c48a" stroke-width="2.5" fill="none"/></g>`;
    m += Y.rock(895, 352, 1) + Y.rock(884, 380, .7) + Y.rock(97, 318, .9) + Y.rock(106, 342, .6) + Y.rock(588, 82, .7) + Y.star5(368, 601, .8, '#ff9f8f') + Y.star5(116, 488, .7, '#ffb36b') + Y.shell(640, 598) + Y.shell(197, 137);
    m += `<rect x="-500" y="-300" width="2024" height="1240" fill="url(#mvg2)"/>`;
    return m;
  }
  const MDEFS = `<linearGradient id="msea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8f1f5"/><stop offset=".5" stop-color="#76d3e9"/><stop offset="1" stop-color="#43a9dd"/></linearGradient>
<radialGradient id="mgrw" cx=".4" cy=".36" r=".72"><stop offset="0" stop-color="#ffffff"/><stop offset=".62" stop-color="#eef5fd"/><stop offset="1" stop-color="#d4e4f5"/></radialGradient><linearGradient id="mgsidew" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c7d9ea"/><stop offset="1" stop-color="#a5bfd6"/></linearGradient><radialGradient id="mgr" cx=".4" cy=".36" r=".72"><stop offset="0" stop-color="#e6f8b6"/><stop offset=".62" stop-color="#b6e28d"/><stop offset="1" stop-color="#8fc874"/></radialGradient>
<linearGradient id="msd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6e2"/><stop offset="1" stop-color="#f4d29e"/></linearGradient>
<clipPath id="mcg"><path d="${ISL}" ${SC(.93)}/></clipPath>
<radialGradient id="mlt" cx=".22" cy=".18" r=".65"><stop offset="0" stop-color="#fffbe2" stop-opacity=".7"/><stop offset="1" stop-color="#fffbe2" stop-opacity="0"/></radialGradient>
<radialGradient id="mdk" cx=".85" cy=".92" r=".6"><stop offset="0" stop-color="#2f5e33" stop-opacity=".28"/><stop offset="1" stop-color="#2f5e33" stop-opacity="0"/></radialGradient>
<linearGradient id="mmt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffeedd"/><stop offset=".5" stop-color="#f9c494"/><stop offset="1" stop-color="#e99a6a"/></linearGradient>
<linearGradient id="mbP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc7d6"/><stop offset="1" stop-color="#f28aa8"/></linearGradient>
<linearGradient id="mbB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8e8ff"/><stop offset="1" stop-color="#7cb6ec"/></linearGradient>
<linearGradient id="mbY" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b8"/><stop offset="1" stop-color="#ffcd5e"/></linearGradient>
<linearGradient id="mbeam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fffbe0" stop-opacity=".75"/><stop offset="1" stop-color="#fffbe0" stop-opacity="0"/></linearGradient>
<linearGradient id="mcliff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eec193"/><stop offset="1" stop-color="#c88a5e"/></linearGradient>
<linearGradient id="mgside" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec46f"/><stop offset="1" stop-color="#6aa85a"/></linearGradient>
<radialGradient id="mvg2" cx=".5" cy=".5" r=".6"><stop offset=".7" stop-color="#6a2f52" stop-opacity="0"/><stop offset="1" stop-color="#6a2f52" stop-opacity=".2"/></radialGradient>`;

  /* 会动的小东西（数量控制住，手机上不卡） */
  function drawLive() {
    Y.reseed(5);
    let m = '';
    for (let i = 0; i < 14; i++) { const x = (rnd() * 1300 - 140) | 0, y = (rnd() * 680 - 20) | 0; if (onLand(x, y)) continue; m += `<circle class="tw" cx="${x}" cy="${y}" r="${(1.8 + rnd() * 2.2).toFixed(1)}" fill="#fff" style="animation-delay:${(-rnd() * 4).toFixed(2)}s"/>`; }
    for (let i = 0; i < 12; i++) { const x = (rnd() * 1260 - 120) | 0, y = (rnd() * 660 - 10) | 0; if (onLand(x, y) || onLand(x + 30, y)) continue; m += `<g transform="translate(${x} ${y})"><path class="wv" d="M0 0 q8 -6 16 0 t16 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" style="animation-delay:${(-rnd() * 5).toFixed(2)}s"/></g>`; }
    m += `<g transform="translate(0 13)"><path d="${ISL}" ${SC(1.012)} fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="20 14" stroke-linecap="round" class="foam" opacity=".9"/></g>`;
    [[930, 70, 40], [982, 102, 46], [900, 122, 34], [1010, 50, 40], [962, 142, 36], [1004, 152, 30]].map(([x, y, r]) => [985 + (x - 965) * .78, 158 + (y - 95) * .78, r * .8]).forEach(([x, y, r], i) => m += `<circle class="fog" cx="${x}" cy="${y}" r="${r}" fill="#fff" style="animation-delay:${-i * 1.3}s"/>`);
    [[150, 64, 0], [640, 44, -3]].forEach(([x, y, d]) => m += `<g transform="translate(${x} ${y})"><g class="flit" style="animation-delay:${d}s"><path d="M-11 0 Q-6 -7 0 0 Q6 -7 11 0" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-11 0 Q-6 -7 0 0 Q6 -7 11 0" stroke="${LINE}" stroke-width="1" fill="none" opacity=".35"/></g></g>`);
    FGL.forest = ''; [[660, 200], [720, 186], [782, 238], [690, 236], [640, 270], [760, 150]].forEach(([x, y], i) => FGL.forest += `<circle class="tw" cx="${x}" cy="${y}" r="3.2" fill="#fff7b0" style="animation-delay:${-i * .6}s"/>`);
    [[160, 400, '#ff9fc0'], [230, 476, '#bda6ff']].forEach(([x, y, c], i) => m += `<g transform="translate(${x} ${y})"><g class="flit" style="animation-delay:${-i * 2}s"><g class="flap"><path d="M0 0 Q-11 -13 -15 -3 Q-13 6 0 0z M0 0 Q11 -13 15 -3 Q13 6 0 0z" fill="${c}" stroke="#fff" stroke-width="1.5"/><path d="M0 0 Q-8 8 -10 4 M0 0 Q8 8 10 4" stroke="${c}" stroke-width="3" stroke-linecap="round"/></g></g></g>`);
    FGL.home = `<g transform="translate(502 420)">${[0, 1, 2].map(i => `<circle class="smk" r="8" fill="#fff" style="animation-delay:${-i * 1.1}s"/>`).join('')}</g>`;
    FGL.theater = `<g class="bulb">${[-78.75, -56.25, -33.75, -11.25, 11.25, 33.75, 56.25, 78.75].map(x => `<circle cx="${725 + x}" cy="372" r="3.4" fill="#fff4b0" stroke="${LINE}" stroke-width="1"/>`).join('')}</g>`;
    FGL.school = `<g transform="translate(406 360)"><g class="sway"><path d="M0 0 V14" stroke="#a8744c" stroke-width="1.6"/><path d="M-8 26 Q-8 12 0 12 Q8 12 8 26z" fill="url(#gyel)" stroke="${LINE}" stroke-width="1.6"/><circle cy="27" r="2.4" fill="#e0a020"/><ellipse cx="-3" cy="17" rx="1.6" ry="3" fill="#fff" opacity=".7"/></g></g>`;
    FGL.light = `<g transform="translate(835 377)"><g class="beam"><path d="M0 0 L250 -46 L250 46z" fill="url(#mbeam)"/></g></g>`;
    m += `<g transform="translate(948 618) scale(.42)"><g class="bob">${Y.boatArt('B', 'fish')}</g></g><g transform="translate(988 556) scale(.36)"><g class="bob" style="animation-delay:-1.4s">${Y.boatArt('R', 'star')}</g></g>`;
    return m;
  }
  const TOP = `<ellipse class="cs" rx="140" ry="50" fill="#244657" opacity=".1" style="--y:220px"/><ellipse class="cs" rx="110" ry="40" fill="#244657" opacity=".08" style="--y:430px;animation-delay:-22s"/><g class="rays"><path d="M-20 0 H150 L520 640 H330z" fill="url(#gray)"/><path d="M230 0 H300 L700 640 H600z" fill="url(#gray)"/></g>`;

  /* ───────── 招牌：缺的字是一个虚线框，找回来就补上 ───────── */
  const signArt = id => {
    const p = PL[id], t = [...p.n], n = t.length, w = n * 20 + 34, gone = p.miss >= 0 && Y.has('intro') && !Y.has('sg_' + id);
    let chars = '';
    t.forEach((c, i) => {
      const cx = -n * 10 + 10 + i * 20;
      if (gone && i === p.miss) chars += `<rect x="${cx - 9}" y="-11" width="18" height="20" rx="4" fill="#fff" stroke="#e8a3b6" stroke-width="1.6" stroke-dasharray="3 2.4"/><text class="sg" x="${cx}" y="5" text-anchor="middle" fill="#f0b8c8" font-size="13">?</text>`;
      else chars += `<text class="sg" x="${cx}" y="7" text-anchor="middle" data-c="${i}">${c}</text>`;
    });
    return `<g class="si"><ellipse cy="21" rx="${w / 2}" ry="6" fill="url(#gsh)"/><rect x="${-w / 2}" y="-17" width="${w}" height="34" rx="17" fill="#fffaf3" stroke="#e9bd98" stroke-width="2.5"/><rect x="${-w / 2 + 4}" y="-13" width="${w - 8}" height="26" rx="13" fill="none" stroke="#f6c3d2" stroke-width="1.5" stroke-dasharray="3 3"/><rect x="${-w / 2 + 9}" y="-11" width="${w - 18}" height="6" rx="3" fill="#fff" opacity=".9"/>${chars}</g>`;
  };
  M.drawSigns = () => { Object.keys(PL).forEach(id => { const g = ents['sign_' + id]; if (g) g.el.innerHTML = signArt(id); }); };

  /* ───────── 角色和会挡人的东西，按前后排好 ───────── */
  const ents = {}; let order = '';
  const me = M.me = { id: 'me', x: 440, y: 592, path: [], w: 60, face: 1, el: null, walking: false };
  /* 居民：家在哪、溜达多远 */
  const FOLK = M.FOLK = {
    owl: { k: 'owl', home: [296, 462], r: 10, w: 48, wear: { face: 'glasses', hand: 'book' } },
    squ: { k: 'squ', home: [124, 352], r: 8, w: 44 },
    duck: { k: 'duck', home: [818, 582], r: 14, w: 46 },
    bear: { k: 'bear', home: [628, 480], r: 26, w: 50 },
    shua: { k: 'shua', home: [150, 456], r: 10, w: 46, wear: { head: 'beret', face: 'glasses', hand: 'brush' } },
    lan: { k: 'lan', home: [600, 600], r: 12, w: 46, wear: { head: 'cap' } }
  };
  const mkEnt = (id, y, html, dyn) => { const el = document.createElementNS(Y.NS, 'g'); el.innerHTML = html; folkG.appendChild(el); ents[id] = { el, y, dyn: !!dyn }; return el; };
  const placeChar = f => { const H = Y.CH_H(f.w); f.el.setAttribute('transform', `translate(${(f.x - f.w / 2).toFixed(1)} ${(f.y - H).toFixed(1)})`); f.el.firstChild.setAttribute('transform', f.face < 0 ? `translate(${f.w} 0) scale(-1 1)` : ''); };
  const drawFolk = id => {
    const f = FOLK[id];
    if (!f.el) { f.id = id; f.x = f.home[0]; f.y = f.home[1]; f.tx = f.x; f.ty = f.y; f.face = 1; f.wait = 1 + Y.rnd() * 3; f.el = mkEnt(id, f.y, '', true); f.el.dataset.folk = id; f.el.style.cursor = 'pointer'; }
    f.el.innerHTML = `<g>${Y.chara(f.k, f.w, { wear: f.wear, dl: (-Y.rnd() * 2).toFixed(2) + 's' })}</g><rect x="-6" y="-6" width="${f.w + 12}" height="${Y.CH_H(f.w) + 12}" fill="transparent"/>`;
    placeChar(f);
  };
  M.redrawMe = () => {
    if (!me.el) { me.el = mkEnt('me', me.y, '', true); }
    me.el.innerHTML = `<g>${Y.me(me.w)}</g>`; placeChar(me);
    if (hud) { hud.querySelector('.av').innerHTML = Y.me(70); hud.querySelector('.nm').textContent = Y.nameOf(); }
  };
  M.showFolk = () => { for (const id in FOLK) { const f = FOLK[id], v = Y.story.folkVisible(id); if (v && !f.el) drawFolk(id); if (f.el) f.el.style.display = v ? '' : 'none'; f.vis = v; } };

  /* ───────── 落叶堆（纯玩：跳进去，有时能找到东西） ───────── */
  const PILES = M.PILES = [[590, 512], [226, 566], [606, 406]];   // 第二堆往左挪了 30：海滩“垃圾投放”的牌子会压住它
  /* 下雪后集市大门立在第三堆前面，把它挡住了（点它会被当成点大门）：挪到大门左边的空地上 */
  const PILE3 = { fall: [606, 406], snow: [508, 434] };
  const placePiles = () => { PILES[2] = (WIN ? PILE3.snow : PILE3.fall).slice(); const e = ents.pile2; if (e) { e.el.setAttribute('transform', `translate(${PILES[2][0]} ${PILES[2][1]})`); e.y = PILES[2][1] - 30; } };
  const pileArt = (i, flat) => { let o = `<ellipse cy="4" rx="34" ry="9" fill="url(#gsh)"/>`; Y.reseed(30 + i); for (let j = 0; j < (flat ? 10 : 22); j++) { const a = Y.rnd() * Math.PI, r = Y.rnd(), x = Math.cos(a) * r * 30, y = -Math.sin(a) * r * (flat ? 6 : 20); o += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(Y.rnd() * 360) | 0}) scale(${(.38 + Y.rnd() * .2).toFixed(2)})"><path d="M0 -20 L5 -9 L14 -13 L11 -3 L20 0 L10 5 L13 13 L3 9 L0 20 L-3 9 L-13 13 L-10 5 L-20 0 L-11 -3 L-14 -13 L-5 -9Z" fill="${['#ff8a5c', '#ffb347', '#ff6f61', '#ffd166', '#e9744c'][j % 5]}" stroke="#c9653a" stroke-width="2"/></g>`; } return o; };

  /* ───────── 第四章起：地图上的小地点（声音、小麻烦、改好的东西），别的文件登记进来 ─────────
     { x, y：脚下的位置；at：主角站到哪里；h：箭头高度；vis()：现在有没有；art()：画法；arrive()：走到了做什么；deco：只是摆设，不能点 } */
  const SPOTS = M.SPOTS = {};
  M.refreshSpots = () => {
    let added = false;
    for (const id in SPOTS) {
      const s = SPOTS[id], v = !!s.vis(), key = 'sp_' + id;
      s.id = id;
      if (!ents[key]) { if (!v) continue; const g = mkEnt(key, s.y + (s.dz || 0), ''); g.setAttribute('transform', `translate(${s.x} ${s.y})`); if (s.deco) g.setAttribute('pointer-events', 'none'); else { g.dataset.spot = id; g.style.cursor = 'pointer'; } added = true; }
      const e = ents[key], html = v ? s.art() : '';
      if (e.html !== html) { e.el.innerHTML = html; e.html = html; }
      e.el.style.display = v ? '' : 'none';
    }
    if (added) order = '';
  };
  M.ok = (x, y) => ok(x, y);

  /* ───────── 飘着的字叶：抓住就收进字本；招牌缺的字也在里面 ───────── */
  let leafN = 0;
  const spawnLeaf = at => {
    if (!leavesG || leavesG.childElementCount >= 5) return;
    const c = Y.story.nextLeaf(); if (!c) return;
    const g = document.createElementNS(Y.NS, 'g'); g.setAttribute('class', 'leaf');
    /* 飘得慢（40–50 秒横穿），字不跟着转；手机上叶子放大，点的范围也大 */
    const y = 100 + Y.rnd() * 400, dur = 40 + Y.rnd() * 10, s = Y.view.k < .75 ? 1.45 : 1.1;
    g.style.cssText = `--y:${(at ? 200 + Y.rnd() * 160 : y).toFixed(0)}px;animation-duration:${dur.toFixed(1)}s` + (at ? `;animation-delay:${(-dur * at).toFixed(1)}s` : '');
    g.dataset.c = c; g.innerHTML = `<g transform="scale(${s})"><circle r="46" fill="transparent"/><g class="lsw" style="animation-delay:${(-Y.rnd() * 3).toFixed(1)}s">${Y.LEAF(20)}</g><text class="lc" y="6.5" text-anchor="middle">${c}</text></g>`;
    leavesG.appendChild(g); leafN++;
    setTimeout(() => g.remove(), dur * (1 - (at || 0)) * 1000);
  };
  M.spawnLeaf = spawnLeaf;

  /* ───────── 画面上方：头像、现在要做的事、工具 ───────── */
  const buildHud = () => {
    hud = Y.el('div', 'hud');
    hud.innerHTML = `<button class="mecard" data-t="wear" aria-label="打开衣橱"><span class="av"></span><span><b class="nm"></b><small>字本 <i class="cnt">0</i> 个字</small></span></button>
<button class="goal" aria-label="再听一遍现在要做的事"><span class="gico">${Y.SPK}</span><span class="gtx"></span></button>
<div class="tools"><button data-t="book" aria-label="字本"><svg viewBox="0 0 40 40"><path d="M20 10 Q12 5 5 8 V32 Q12 29 20 34z" fill="#c4e5ff" stroke="#5f9fdc" stroke-width="2" stroke-linejoin="round"/><path d="M20 10 Q28 5 35 8 V32 Q28 29 20 34z" fill="#ffd6e2" stroke="#e0789a" stroke-width="2" stroke-linejoin="round"/><circle cx="20" cy="20.5" r="12.5" fill="#fff" stroke="#5f9fdc" stroke-width="2"/><text x="20" y="27" text-anchor="middle" font-size="19" font-weight="700" fill="#4a7fb8" font-family="var(--fun)">字</text></svg><span>字本</span></button>
<button data-t="wear" aria-label="衣橱"><svg viewBox="0 0 40 40"><path d="M20 14 V11 Q20 7 23.5 7 Q27 8 26 11.5" fill="none" stroke="#9b7f8e" stroke-width="2.5" stroke-linecap="round"/><path d="M20 14 L4 26 Q3 29 6 29 H34 Q37 29 36 26z" fill="#c9f0dd" stroke="#4fb89a" stroke-width="2.5" stroke-linejoin="round"/></svg><span>衣橱</span></button>
<button data-t="music" aria-label="音乐开关"><svg viewBox="0 0 40 40"><path d="M15 28 V10 L31 6 V24" fill="none" stroke="#e0789a" stroke-width="3" stroke-linejoin="round"/><circle cx="12" cy="28" r="4.5" fill="#ff9fb8"/><circle cx="28" cy="24" r="4.5" fill="#ff9fb8"/></svg><span class="mus">音乐</span></button></div>`;
    root.appendChild(hud);
    hud.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); Y.sfx('tap');
      if (b.classList.contains('goal')) { const g = Y.story.goal(); if (g) Y.say(g.k); pulseMark(); return; }
      const t = b.dataset.t;
      if (t === 'book') Y.home.openBook();
      if (t === 'wear') Y.home.openWardrobe();
      if (t === 'music') { Y.S.music = Y.S.music ? 0 : 1; Y.save(); Y.music.set(!!Y.S.music); updHud(); }
    });
  };
  M.flashTool = t => { const b = hud && hud.querySelector(`.tools [data-t="${t}"]`); if (!b) return; b.classList.remove('flash'); void b.offsetWidth; b.classList.add('flash'); setTimeout(() => b.classList.remove('flash'), 3000); };
  const updHud = () => {
    if (!hud) return;
    hud.querySelector('.cnt').textContent = Y.S.words.length;
    hud.querySelector('.mus').textContent = Y.S.music ? '音乐开' : '音乐关';
    const g = Y.story.goal();
    hud.querySelector('.goal').hidden = !g;
    if (g) hud.querySelector('.gtx').innerHTML = Y.T(g.k);
    mark.t = g && g.at;
  };
  M.updHud = updHud;

  /* 目标上方的小箭头 */
  const mark = { t: null, el: null };
  const pulseMark = () => { if (mark.el) { mark.el.classList.remove('pp'); void mark.el.getBoundingClientRect(); mark.el.classList.add('pp'); } };
  const markPos = () => {
    const t = mark.t; if (!t) return null;
    if (FOLK[t] && FOLK[t].el && FOLK[t].vis) { const f = FOLK[t]; return [f.x, f.y - Y.CH_H(f.w) - 2]; }
    if (PL[t]) return [PL[t].door[0], PL[t].door[1] - 70];
    if (t.startsWith('pile')) { const p = PILES[+t.slice(4)]; return [p[0], p[1] - 40]; }
    if (SPOTS[t] && SPOTS[t].vis()) { const s = SPOTS[t]; return [s.x, s.y - (s.h || 56)]; }
    return null;
  };

  /* ───────── 小气泡：到了哪里 / 进去 ───────── */
  let bubEl = null, bubT = 0;
  const bubble = (x, y, html, ms) => {
    if (bubEl) bubEl.remove();
    bubEl = Y.el('div', 'bub mbub', html);
    const [px, py] = Y.toScreen(x, y); bubEl.style.left = px + 'px'; bubEl.style.top = py + 'px';
    root.appendChild(bubEl); Y.clampBub(bubEl); clearTimeout(bubT);
    bubT = setTimeout(() => { if (bubEl) { bubEl.remove(); bubEl = null; } }, ms || 4200);
    return bubEl;
  };
  M.bubble = bubble;
  M.meBubble = (html, ms) => bubble(me.x, me.y - Y.CH_H(me.w) - 6, html, ms);

  /* ───────── 走路 ───────── */
  let target = null, busy = false;
  M.busy = v => { busy = v; };
  M.walkTo = (x, y, tgt) => {
    let b = [x, y];
    /* 目标点能走、但它所在的格子被挡住时（贴着房子边），也换到最近能走的格子，不然寻路找不到 */
    const [ti, tj] = cell(x, y);
    if (!ok(x, y) || !grid[tj * GW + ti]) { b = nearestOk(x, y); if (!b) return false; }
    const p = findPath([me.x, me.y], b);
    if (!p) return false;
    me.path = p; target = tgt || null; return true;
  };
  const besideFolk = f => { const side = me.x < f.x ? -1 : 1; for (const s of [side, -side]) { const x = f.x + s * 42, y = f.y + 2; if (ok(x, y)) return [x, y]; } return nearestOk(f.x, f.y + 20) || [f.x, f.y]; };
  const pileOf = el => PILES.findIndex((_, i) => ents['pile' + i] && ents['pile' + i].el.contains(el));
  const solid = el => el.getAttribute && el.getAttribute('fill') !== 'transparent' && !!(el.closest('[data-spot],[data-folk]') || pileOf(el) >= 0);
  const onTap = e => {
    if (busy) return;
    const q = Y.svgPt(svg, e);
    /* 点在叶子附近也算抓到（叶子在动，孩子手指不一定点得准） */
    let lf = e.target.closest('.leaf'), tg = e.target;
    /* 叶子外面那圈透明的大圈只是帮手指点中叶子：点的地方离叶子中心远、下面又是任务点或居民时，让给任务点 */
    if (lf) {
      const r = lf.getBoundingClientRect();
      if (Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY) > r.width * .24) {
        const under = document.elementsFromPoint(e.clientX, e.clientY).find(el => !el.closest('.leaf') && (el.closest('[data-spot],[data-folk]') || pileOf(el) >= 0));
        if (under) { lf = null; tg = under; }
      }
    }
    /* 任务点、居民外面那圈透明的框只是帮手指点中：下面压着看得见的叶堆、居民、任务点时，让给下面那个（“叮咚”的框盖住叶堆事故） */
    if (!lf && tg.getAttribute && tg.getAttribute('fill') === 'transparent') {
      const under = document.elementsFromPoint(e.clientX, e.clientY).find(el => el !== tg && !el.closest('.leaf') && solid(el));
      const host = tg.closest('[data-spot],[data-folk]');
      if (under) tg = under;
      else if (host) {
        /* 下面是空地（点在叶子缝里）：离叶堆中心比离这个任务点、居民更近，就算叶堆 */
        const h = host.dataset.spot ? SPOTS[host.dataset.spot] : FOLK[host.dataset.folk];
        const hd = h ? Math.hypot(q.x - h.x, q.y - (h.y - 20)) : 1e9;
        const pi = PILES.findIndex(([x, y]) => Math.hypot(q.x - x, q.y - (y - 8)) < Math.min(40, hd));
        if (pi >= 0 && ents['pile' + pi]) tg = ents['pile' + pi].el;
      }
    }
    /* 点在任务点、居民、叶堆身上时，先管它们，不让飘过的叶子抢走 */
    if (!lf && leavesG && !tg.closest('[data-spot],[data-folk]') && pileOf(tg) < 0) {
      const R = Math.max(30, 44 * Y.view.k); let best = R;
      for (const l of leavesG.children) { const r = l.getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY); if (d < best) { best = d; lf = l; } }
    }
    if (lf) { catchLeaf(lf, q); return; }
    if (bubEl) { bubEl.remove(); bubEl = null; }
    const ring = Y.el('i', 'ring'); const [px, py] = Y.toScreen(q.x, q.y); ring.style.left = px + 'px'; ring.style.top = py + 'px'; root.appendChild(ring); setTimeout(() => ring.remove(), 800);
    const fg = tg.closest('[data-folk]');
    if (fg) { const f = FOLK[fg.dataset.folk]; const [x, y] = besideFolk(f); M.walkTo(x, y, { folk: f.id }); return; }
    const sgEl = tg.closest('[data-spot]');
    /* 手指点在叶堆身上，就是叶堆；都没点中时，叶堆和任务点谁离得近算谁（以前任务点总是先抢走） */
    const pHit = pileOf(tg);
    let pile = pHit, pd = 40;
    if (pile < 0) PILES.forEach(([x, y], i) => { const d = Math.hypot(q.x - x, q.y - (y - 8)); if (d < pd) { pd = d; pile = i; } });
    let sg = sgEl ? SPOTS[sgEl.dataset.spot] : null;
    if (!sg && pHit < 0) { let sd = pd; Object.values(SPOTS).forEach(s => { if (s.deco || !s.vis()) return; const d = Math.hypot(q.x - s.x, q.y - (s.y - 20)); if (d < sd) { sd = d; sg = s; } }); }
    if (sg) { const [x, y] = sg.at || [sg.x + 36, sg.y + 6]; M.walkTo(x, y, { spot: sg.id }); return; }
    if (pile >= 0) { M.walkTo(PILES[pile][0] + 34, PILES[pile][1] + 6, { pile }); return; }
    const pl = Object.keys(PL).find(id => { const [x, y] = PL[id].door; return Math.hypot(q.x - x, q.y - y + 30) < 46; }) || (blocked(q.x, q.y) && Object.keys(PL).find(id => { const [x, y] = PL[id].door; return Math.hypot(q.x - x, q.y - y) < 150 && q.y < y; }));
    if (pl) { const [x, y] = PL[pl].door; M.walkTo(x, y, { place: pl }); return; }
    if (!onLand(q.x, q.y)) { M.meBubble(Y.T('sea')); Y.say('sea'); return; }
    if (!M.walkTo(q.x, q.y)) return;
  };
  const arrive = () => {
    const t = target; target = null;
    if (!t) { const pl = Object.keys(PL).find(id => Math.hypot(PL[id].door[0] - me.x, PL[id].door[1] - me.y) < 34); if (pl) Y.story.place(pl); return; }
    if (t.folk) { const f = FOLK[t.folk]; f.tx = f.x; f.ty = f.y; f.wait = 6; f.face = me.x < f.x ? -1 : 1; me.face = -f.face; placeChar(f); placeChar(me); Y.story.talkTo(t.folk); }
    else if (t.place) Y.story.place(t.place);
    else if (t.pile != null) jumpPile(t.pile);
    else if (t.spot) { const s = SPOTS[t.spot]; me.face = s.x < me.x ? -1 : 1; placeChar(me); s.arrive(); }
  };
  const jumpPile = async i => {
    busy = true; me.face = -1; placeChar(me);
    const inner = me.el.firstChild.querySelector('.bj'); inner && inner.classList.add('hop');
    Y.sfx('rustle');
    await new Promise(r => setTimeout(r, 420));
    const pg = ents['pile' + i].el; pg.innerHTML = pileArt(i, true);
    for (let j = 0; j < 10; j++) { const b = document.createElementNS(Y.NS, 'g'); b.setAttribute('class', 'lburst'); b.style.cssText = `--dx:${(Math.cos(j * .63) * 60).toFixed(0)}px;--dy:${(-30 - Math.sin(j * 1.3) * 40).toFixed(0)}px;animation-delay:${j * .02}s`; b.innerHTML = `<g transform="translate(${PILES[i][0]} ${PILES[i][1] - 10}) scale(.5)"><path d="M0 -20 L5 -9 L14 -13 L11 -3 L20 0 L10 5 L13 13 L3 9 L0 20 L-3 9 L-13 13 L-10 5 L-20 0 L-11 -3 L-14 -13 L-5 -9Z" fill="${['#ff8a5c', '#ffd166', '#ff6f61'][j % 3]}"/></g>`; fxG.appendChild(b); setTimeout(() => b.remove(), 1300); }
    await new Promise(r => setTimeout(r, 500));
    setTimeout(() => inner && inner.classList.remove('hop'), 400);
    busy = false;
    Y.after(9000, () => { if (ents['pile' + i]) ents['pile' + i].el.innerHTML = pileArt(i); });
    Y.story.pile(i);
  };
  const catchLeaf = (lf, q) => {
    const c = lf.dataset.c; lf.remove(); Y.sfx('ding');
    const got = Y.story.gotChar(c);
    const pop = document.createElementNS(Y.NS, 'g'); pop.setAttribute('class', 'cpop'); pop.innerHTML = `<g transform="translate(${q.x.toFixed(0)} ${q.y.toFixed(0)})"><circle r="26" fill="#fff" stroke="#ffb3c7" stroke-width="3"/><text class="sg" y="8" text-anchor="middle" font-size="26">${c}</text></g>`; fxG.appendChild(pop); setTimeout(() => pop.remove(), 1200);
    if (got && got.sign) flyToSign(c, q, got.sign);
    updHud();
  };
  const flyToSign = (c, q, id) => {
    const p = PL[id], n = [...p.n].length, cx = p.sign[0] - n * 10 + 10 + p.miss * 20, cy = p.sign[1];
    const t = document.createElementNS(Y.NS, 'text'); t.setAttribute('class', 'sg flyc'); t.setAttribute('text-anchor', 'middle'); t.setAttribute('font-size', '30'); t.textContent = c;
    t.setAttribute('x', 0); t.setAttribute('y', 0);
    t.style.cssText = `--x0:${q.x}px;--y0:${q.y}px;--x1:${cx}px;--y1:${cy + 7}px`;
    fxG.appendChild(t);
    setTimeout(() => { t.remove(); M.drawSigns(); const s = ents['sign_' + id]; if (s) { s.el.classList.remove('signpop'); void s.el.getBoundingClientRect(); s.el.classList.add('signpop'); setTimeout(() => s.el.classList.remove('signpop'), 800); } Y.sfx('win'); }, 1100);
  };

  /* 主角走到房子后面：房子变淡一点，孩子还能看见自己（按房子图上真正有颜色的地方判断） */
  const mask = (p, url) => { const img = new Image(); img.onload = () => { try { const c = document.createElement('canvas'); c.width = p.box[2]; c.height = p.box[3]; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, c.width, c.height); p.mask = x.getImageData(0, 0, c.width, c.height).data; } catch (e) { } }; img.src = url; };
  const seeThrough = () => {
    const H = Y.CH_H(me.w), l = me.x - me.w * .3, r = me.x + me.w * .3, t = me.y - H * .8;
    for (const p of FG) {
      if (!p.el) continue;
      let hide = false;
      if (me.y < p.y - 2 && p.mask) {
        const [x, y, w, h] = p.box, A = (px, py) => { px = (px - x) | 0; py = (py - y) | 0; return px >= 0 && py >= 0 && px < w && py < h ? p.mask[(py * w + px) * 4 + 3] : 0; };
        hide = [[me.x, me.y - H * .3], [me.x, me.y - H * .62], [l, me.y - H * .45], [r, me.y - H * .45], [me.x, t]].some(([px, py]) => A(px, py) > 150);
      }
      if (hide !== !!p.see) { p.see = hide; p.el.classList.toggle('seeth', hide); }
    }
  };
  /* 前后遮挡：按脚的位置排，先后顺序变了才挪 */
  const zsort = M.zsort = () => {
    ents.me && (ents.me.y = me.y);
    const list = Object.entries(ents).sort((a, b) => a[1].y - b[1].y), o = list.map(e => e[0]).join();
    if (o !== order) {
      /* 第一次全部排好；以后只挪走动的角色，房子和招牌不动（挪动会让它们的动画重来） */
      if (!order) list.forEach(([, e]) => folkG.appendChild(e.el));
      else for (let i = list.length - 1, nx = null; i >= 0; i--) { const e = list[i][1]; if (e.dyn && e.el.nextSibling !== nx) folkG.insertBefore(e.el, nx); nx = e.el; }
      order = o;
    }
    seeThrough();
  };
  /* ───────── 每一帧 ───────── */
  let raf = 0, last = 0;
  const step = now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const walkers = [me, ...Object.values(FOLK).filter(f => f.el && f.vis)];
    for (const f of walkers) {
      let moving = false;
      if (f === me) {
        if (me.path.length) {
          const [tx, ty] = me.path[0], dx = tx - me.x, dy = ty - me.y, d = Math.hypot(dx, dy), sp = 160 * dt;
          if (d <= sp) { me.x = tx; me.y = ty; me.path.shift(); if (!me.path.length) { me.el.classList.remove('walk'); placeChar(me); Y.S.at = [Math.round(me.x), Math.round(me.y)]; arrive(); continue; } }
          else { me.x += dx / d * sp; me.y += dy / d * sp; }
          if (Math.abs(dx) > 2) me.face = dx < 0 ? -1 : 1;
          moving = true;
        }
      } else {
        const dx = f.tx - f.x, dy = f.ty - f.y, d = Math.hypot(dx, dy);
        if (d > 1.5) { const st = Math.min(d, 30 * dt); f.x += dx / d * st; f.y += dy / d * st; if (Math.abs(dx) > 2) f.face = dx < 0 ? -1 : 1; moving = true; }
        else if ((f.wait -= dt) <= 0) {
          const a = Y.rnd() * Math.PI * 2, r = Y.rnd() * f.r, nx = f.home[0] + Math.cos(a) * r, ny = f.home[1] + Math.sin(a) * r * .6;
          if (ok(nx, ny) && los([f.x, f.y], [nx, ny]) && Math.hypot(nx - me.x, ny - me.y) > 40) { f.tx = nx; f.ty = ny; }
          f.wait = 2 + Y.rnd() * 4;
        }
      }
      f.el.classList.toggle('walk', moving);
      if (moving) placeChar(f);
      ents[f.id].y = f.y;
    }
    zsort();
    const mp = markPos();
    if (mp) { mark.el.style.display = ''; mark.el.setAttribute('transform', `translate(${mp[0].toFixed(0)} ${mp[1].toFixed(0)})`); } else mark.el.style.display = 'none';
    raf = requestAnimationFrame(step);
  };

  /* 第五章开始下雪：重新画一张冬天的地面和前景，画好以后再换上（不闪） */
  M.winter = async () => {
    if (WIN) return; WIN = true;
    if (!svg) return;
    placePiles();
    const old = FG.slice(), gr = Y.bake(drawGround(), -500, -300, 2024, 1240, MDEFS);
    const bs = FG.map(p => Y.bake(p.art, ...p.box, MDEFS));
    await Promise.all([gr.ready, ...bs.map(b => b.ready)]);
    const img = svg.querySelector(':scope > image'); if (img) img.setAttribute('href', gr.url);
    FG.forEach((p, i) => { const o = old.find(q => q.id === p.id); if (!o || !o.el) return; o.el.innerHTML = bs[i].tag + (FGL[p.id] || ''); p.el = o.el; p.see = o.see; mask(p, bs[i].url); });
    svg.setAttribute('aria-label', '下雪的小岛地图');
  };

  /* ───────── 画面 ───────── */
  Y.scenes.map = {
    mood: 'day',
    async build(r) {
      root = r;
      WIN = Y.has('c5hi');
      svg = Y.newSvg(r, WIN ? '下雪的小岛地图' : '秋天的小岛地图');
      const gr = Y.bake(drawGround(), -500, -300, 2024, 1240, MDEFS);
      svg.innerHTML = `<defs>${MDEFS}</defs>${gr.tag}<g class="live">${drawLive()}</g><g class="piles"></g><g class="folk"></g><g class="leaves"></g><g class="fx"></g><g class="mark"><g class="mk"><ellipse cy="64" rx="22" ry="7" fill="#fff" opacity=".55"/><path d="M-13 -12 H13 L0 6z" fill="#ff7fa3" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><circle cy="-22" r="9" fill="#ff7fa3" stroke="#fff" stroke-width="3"/></g></g><g pointer-events="none">${TOP}</g>`;
      folkG = svg.querySelector('.folk'); fxG = svg.querySelector('.fx'); leavesG = svg.querySelector('.leaves'); markG = svg.querySelector('.mark'); mark.el = markG;
      const pg = svg.querySelector('.piles');
      placePiles();
      PILES.forEach(([x, y], i) => { const g = mkEnt('pile' + i, y - 30, pileArt(i)); g.setAttribute('transform', `translate(${x} ${y})`); g.style.cursor = 'pointer'; });
      Object.keys(PL).forEach(id => { const p = PL[id]; const g = mkEnt('sign_' + id, p.sign[1], ''); g.setAttribute('transform', `translate(${p.sign[0]} ${p.sign[1]})`); g.setAttribute('pointer-events', 'none'); g.setAttribute('class', 'signg'); });
      if (pg) pg.remove();
      const bk = FG.map(p => { const b = Y.bake(p.art, ...p.box, MDEFS); mask(p, b.url); p.el = mkEnt('b_' + p.id, p.y, b.tag + (FGL[p.id] || '')); p.el.setAttribute('class', 'bld'); p.see = false; return b.ready; });
      M.drawSigns();
      me.x = Y.S.at[0]; me.y = Y.S.at[1]; if (!ok(me.x, me.y)) [me.x, me.y] = [440, 592];
      M.redrawMe();
      buildHud();
      svg.addEventListener('click', onTap);
      root.addEventListener('click', e => {
        const b = e.target.closest('[data-go]'); if (!b) return; e.stopPropagation(); Y.sfx('tap'); if (bubEl) { bubEl.remove(); bubEl = null; }
        Y.story.enter(b.dataset.go);
      });
      await Promise.all([gr.ready, ...bk]);
    },
    enter(arg) {
      if (typeof arg === 'string' && arg.startsWith('from_')) { const p = PL[{ boat: 'pier' }[arg.slice(5)] || arg.slice(5)]; if (p) { const d = nearestOk(p.door[0], p.door[1] + 14) || p.door; me.x = d[0]; me.y = d[1]; me.path = []; Y.S.at = [me.x, me.y]; Y.save(); } }
      M.showFolk(); M.drawSigns(); M.redrawMe(); M.refreshSpots(); updHud();
      last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(step);
      clearInterval(M.lt); M.lt = setInterval(spawnLeaf, 6000); setTimeout(spawnLeaf, 600);
      Y.story.onMap(arg);
    },
    leave() { cancelAnimationFrame(raf); clearInterval(M.lt); if (bubEl) { bubEl.remove(); bubEl = null; } },
    resize() { if (bubEl) { bubEl.remove(); bubEl = null; } }
  };

  /* 开场：天黑下来，一阵怪风把招牌上的字卷走 */
  M.windIntro = () => new Promise(res => {
    busy = true;
    svg.classList.add('dusk');
    setTimeout(() => {
      Y.sfx('whoosh');
      const sw = document.createElementNS(Y.NS, 'g'); sw.setAttribute('class', 'swirl');
      sw.innerHTML = `<g transform="translate(520 330) scale(2.4)"><g class="spin">${[0, 1, 2, 3].map(i => `<path d="M0 0 C${20 + i * 14} -${30 + i * 10} ${60 + i * 16} ${10 + i * 6} ${30 + i * 12} ${50 + i * 8}" stroke="#fff" stroke-width="${6 - i}" fill="none" stroke-linecap="round" opacity="${.9 - i * .15}" transform="rotate(${i * 90})"/>`).join('')}</g></g>`;
      fxG.appendChild(sw);
      Object.keys(PL).forEach((id, i) => {
        const p = PL[id]; if (p.miss < 0) return;
        const n = [...p.n].length, x = p.sign[0] - n * 10 + 10 + p.miss * 20, y = p.sign[1] + 7;
        setTimeout(() => {
          const t = document.createElementNS(Y.NS, 'text'); t.setAttribute('class', 'sg blown'); t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('text-anchor', 'middle'); t.textContent = p.n[p.miss];
          fxG.appendChild(t);
          Y.set('intro'); M.drawSigns();
          setTimeout(() => t.remove(), 2600);
        }, 500 + i * 180);
      });
      setTimeout(() => { sw.remove(); svg.classList.remove('dusk'); busy = false; res(); }, 3400);
    }, 900);
  });
  M.setBusy = v => { busy = v; };
}
