'use strict';
/* 拾字岛 · 第四单元 童话森林：童话里什么都会说话——吹开雾，叫醒小茶壶、蘑菇和橡果（它们会说话、有心情，还各送一样宝物）；
   再到树墩工坊编一个童话：主角、时间、地点、遇到的麻烦、用宝物帮忙、结尾，做成一本自己的小书，放上故事屋的书架。 */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL;
  const FDEFS = `<linearGradient id="fsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7d6ee"/><stop offset=".55" stop-color="#d9efe6"/><stop offset="1" stop-color="#bfe6c9"/></linearGradient>
<linearGradient id="fgrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe8a0"/><stop offset="1" stop-color="#85c97a"/></linearGradient>
<radialGradient id="ffar" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#d3efe2"/><stop offset="1" stop-color="#9fd2bd"/></radialGradient>
<radialGradient id="fpink" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffe6f0"/><stop offset=".6" stop-color="#ffbfd6"/><stop offset="1" stop-color="#f08fb2"/></radialGradient>
<linearGradient id="fstump" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9824f"/><stop offset=".45" stop-color="#e0aa70"/><stop offset="1" stop-color="#a8703f"/></linearGradient>
<radialGradient id="fring" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe7bd"/><stop offset="1" stop-color="#f2c88e"/></radialGradient>
<radialGradient id="fmist" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".6" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="fglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff7c4" stop-opacity=".95"/><stop offset="1" stop-color="#fff7c4" stop-opacity="0"/></radialGradient>
<linearGradient id="fpath" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1d6"/><stop offset="1" stop-color="#f6d6a8"/></linearGradient>`;
  /* 小书插图的颜色：只放进小书那一张图里 */
  /* 朋友和宝物的颜色：森林、卡片、宝物袋、小书都要用，放进全局 defs，只放一份 */
  Y.DEFS += `<radialGradient id="tpot" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffe2ea"/><stop offset=".6" stop-color="#ffaac2"/><stop offset="1" stop-color="#ec7f9f"/></radialGradient>
<radialGradient id="tcap" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffb0a8"/><stop offset=".6" stop-color="#f66c6c"/><stop offset="1" stop-color="#d84a56"/></radialGradient>
<radialGradient id="tnut" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffe2b4"/><stop offset=".6" stop-color="#e9ad6a"/><stop offset="1" stop-color="#c98443"/></radialGradient>
<radialGradient id="tglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6b8" stop-opacity=".95"/><stop offset="1" stop-color="#fff6b8" stop-opacity="0"/></radialGradient>`;
  const TDEFS = `<linearGradient id="tmorn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9c2"/><stop offset="1" stop-color="#fff5dc"/></linearGradient>
<linearGradient id="train" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9a2cc"/><stop offset="1" stop-color="#e7dff0"/></linearGradient>
<linearGradient id="tstar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f7a"/><stop offset="1" stop-color="#7a74b8"/></linearGradient>
<linearGradient id="triver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fe0f0"/><stop offset="1" stop-color="#58b6dc"/></linearGradient>
<linearGradient id="tgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c6eba6"/><stop offset="1" stop-color="#8fd07e"/></linearGradient>
<radialGradient id="twarm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffc59e" stop-opacity=".8"/><stop offset="1" stop-color="#ffc59e" stop-opacity="0"/></radialGradient>`;

  /* ───────── 会说话的小伙伴 ───────── */
  const face = (y, awake, s = 1) => awake
    ? `<g transform="translate(0 ${y}) scale(${s})"><circle cx="-9" cy="0" r="3.6" fill="${LINE}"/><circle cx="9" cy="0" r="3.6" fill="${LINE}"/><circle cx="-10.2" cy="-1.4" r="1.3" fill="#fff"/><circle cx="7.8" cy="-1.4" r="1.3" fill="#fff"/><path d="M-4 6 Q0 10 4 6" stroke="${LINE}" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="-16" cy="6" rx="5" ry="3" fill="url(#gbl)"/><ellipse cx="16" cy="6" rx="5" ry="3" fill="url(#gbl)"/></g>`
    : `<g transform="translate(0 ${y}) scale(${s})"><path d="M-12 0 q3 3 6 0 M6 0 q3 3 6 0" stroke="${LINE}" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="0" cy="7" r="2" fill="${LINE}" opacity=".6"/><ellipse cx="-16" cy="6" rx="5" ry="3" fill="url(#gbl)"/><ellipse cx="16" cy="6" rx="5" ry="3" fill="url(#gbl)"/></g>`;
  const pot = (a, pc = 'url(#tpot)') => `<ellipse cy="4" rx="40" ry="8" fill="url(#gsh)"/><path d="M30 -22 Q50 -24 46 -6 Q42 6 28 0" stroke="${LINE}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M30 -22 Q50 -24 46 -6 Q42 6 28 0" stroke="#ffc2d2" stroke-width="3.6" fill="none" stroke-linecap="round"/>
<path d="M-28 -14 Q-46 -18 -52 -40 Q-40 -38 -30 -26" fill="#ffc2d2" ${OL}/><path d="M-34 0 Q-40 -42 0 -44 Q40 -42 34 0 Q0 8 -34 0z" fill="${pc}" ${OL}/>${[[-18, -30], [16, -34], [2, -16], [-22, -10], [22, -12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#fff" opacity=".9"/>`).join('')}
<path d="M-22 -42 Q0 -54 22 -42z" fill="#ffd6e2" ${OL}/><circle cy="-54" r="5" fill="url(#gyel)" ${OL}/><path d="M-24 -30 Q-20 -38 -10 -40" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>${face(-22, a)}`;
  const mush = a => `<ellipse cy="4" rx="40" ry="8" fill="url(#gsh)"/><path d="M-18 0 Q-22 -34 -14 -40 H14 Q22 -34 18 0 Q0 6 -18 0z" fill="#fff6ea" ${OL}/>${face(-18, a, .9)}
<path d="M-50 -38 Q-48 -84 0 -86 Q48 -84 50 -38 Q0 -26 -50 -38z" fill="url(#tcap)" ${OL}/>${[[-28, -58, 8], [6, -72, 9], [32, -52, 7], [-6, -48, 5], [-38, -44, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('')}<path d="M-34 -64 Q-24 -78 -8 -80" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>`;
  const nut = a => `<ellipse cy="4" rx="34" ry="7" fill="url(#gsh)"/><path d="M-28 -24 Q-30 4 0 6 Q30 4 28 -24z" fill="url(#tnut)" ${OL}/>${face(-12, a, .85)}<path d="M-34 -24 Q-34 -50 0 -52 Q34 -50 34 -24 Q0 -16 -34 -24z" fill="#a8703f" ${OL}/><path d="M-26 -40 l8 8 M-12 -46 l10 10 M4 -48 l10 10 M18 -44 l10 10 M-24 -28 l10 -10 M-8 -30 l12 -12 M8 -30 l12 -12" stroke="#7d4f2a" stroke-width="1.4"/><path d="M0 -52 Q2 -62 8 -64" stroke="${LINE}" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M-22 -14 Q-20 -2 -10 2" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".6"/>`;
  const zzz = `<g class="zz"><text x="26" y="-70" class="kt">Z</text><text x="40" y="-88" class="kt sm">z</text></g>`;
  /* 宝物 */
  const dand = () => `<path d="M0 0 Q-2 -20 2 -34" stroke="#7cbf6a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cy="-44" r="22" fill="url(#tglow)"/><circle cy="-44" r="13" fill="#fff" stroke="#e8d8c8" stroke-width="1.4"/>${[...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<path d="M0 -44 L${(17 * Math.cos(a)).toFixed(1)} ${(-44 + 17 * Math.sin(a)).toFixed(1)}" stroke="#fff" stroke-width="1.6"/><circle cx="${(18 * Math.cos(a)).toFixed(1)}" cy="${(-44 + 18 * Math.sin(a)).toFixed(1)}" r="2.2" fill="#fff"/>`; }).join('')}<circle cy="-44" r="4" fill="#ffd9a0"/>`;
  const leafT = () => `<g transform="translate(0 -26)">${Y.LEAF(26)}</g>`;
  const lamp = () => `<circle cy="-26" r="26" fill="url(#tglow)"/><path d="M-12 -46 Q0 -60 12 -46" stroke="${LINE}" stroke-width="2.4" fill="none"/><rect x="-13" y="-46" width="26" height="8" rx="3" fill="#c9a8ff" ${OL}/><path d="M-12 -38 Q-16 -18 -10 -4 H10 Q16 -18 12 -38z" fill="#fffbe0" fill-opacity=".85" ${OL}/>${[[-4, -26], [5, -18], [2, -32], [-6, -14]].map(([x, y], i) => `<circle class="ffly" cx="${x}" cy="${y}" r="2.6" fill="#ffe24d" style="animation-delay:${-i * .4}s"/>`).join('')}<path d="M-8 -34 Q-10 -22 -6 -12" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const FRIENDS = {
    pot: { at: [944, 446], art: pot, gift: 'dand', k: 'fr_pot', k2: 'fr_pot2', nm: '小茶壶咕嘟', jar: ['热乎乎', 'rehu'] },
    mush: { at: [822, 494], art: mush, gift: 'leaf', k: 'fr_mush', k2: 'fr_mush2', nm: '蘑菇伞伞' },
    acorn: { at: [652, 372], art: nut, gift: 'lamp', k: 'fr_acorn', k2: 'fr_acorn2', nm: '橡果圆圆', jar: ['圆滚滚', 'gun'] }
  };
  const GIFT = { dand: ['暖风蒲公英', dand], leaf: ['会变大的枫叶', leafT], lamp: ['萤火小灯', lamp] };

  /* ───────── 编童话：每一步的选项（台词编号写全，方便检查） ───────── */
  const ROLE = [['pot', 'ft_r_pot'], ['mush', 'ft_r_mush'], ['acorn', 'ft_r_acorn']];
  const TIME = [['morn', 'ft_t_morn'], ['rain', 'ft_t_rain'], ['star', 'ft_t_star']];
  const PLACE = [['river', 'ft_p_river', 'ft_q_river'], ['wood', 'ft_p_wood', 'ft_q_wood'], ['hill', 'ft_p_hill', 'ft_q_hill']];
  const ITEM = [['dand', 'ft_i_dand'], ['leaf', 'ft_i_leaf'], ['lamp', 'ft_i_lamp']];
  const END = [['friend', 'ft_e_friend'], ['smile', 'ft_e_smile'], ['wind', 'ft_e_wind']];
  const HELP = {
    river: { dand: 'ft_h_river_dand', leaf: 'ft_h_river_leaf', lamp: 'ft_h_river_lamp' },
    wood: { dand: 'ft_h_wood_dand', leaf: 'ft_h_wood_leaf', lamp: 'ft_h_wood_lamp' },
    hill: { dand: 'ft_h_hill_dand', leaf: 'ft_h_hill_leaf', lamp: 'ft_h_hill_lamp' }
  };
  const TITLE = {
    pot: { dand: 'ft_b_pot_dand', leaf: 'ft_b_pot_leaf', lamp: 'ft_b_pot_lamp' },
    mush: { dand: 'ft_b_mush_dand', leaf: 'ft_b_mush_leaf', lamp: 'ft_b_mush_lamp' },
    acorn: { dand: 'ft_b_acorn_dand', leaf: 'ft_b_acorn_leaf', lamp: 'ft_b_acorn_lamp' }
  };
  const STEPS = [['r', ROLE, 'fr_s1', '主角'], ['t', TIME, 'fr_s2', '时间'], ['p', PLACE, 'fr_s3', '地点'], ['i', ITEM, 'fr_s4', '宝物'], ['e', END, 'fr_s5', '结尾']];
  const key = (list, id) => (list.find(o => o[0] === id) || [])[1];

  /* ───────── 小书里的画 ───────── */
  const fish = (x, y, s, cold) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0 Q0 -10 12 0 Q0 10 -14 0z" fill="#ffb36b" stroke="${LINE}" stroke-width="1.4"/><path d="M-14 0 L-22 -6 L-22 6z" fill="#ff9a5c" stroke="${LINE}" stroke-width="1.2" stroke-linejoin="round"/><circle cx="5" cy="-2" r="1.6" fill="${LINE}"/>${cold ? `<path d="M-6 -12 l2 -4 M0 -13 l0 -4 M6 -12 l-2 -4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>` : `<circle cx="18" cy="-8" r="3" fill="none" stroke="#fff" stroke-width="1.4"/><circle cx="24" cy="-16" r="2" fill="none" stroke="#fff" stroke-width="1.2"/>`}</g>`;
  const hog = (x, y, s, sad) => { let h = `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="3" rx="22" ry="4" fill="url(#gsh)"/>`; for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + i * .11); h += `<path d="M${(14 * Math.cos(a)).toFixed(1)} ${(-10 + 14 * Math.sin(a)).toFixed(1)} L${(26 * Math.cos(a)).toFixed(1)} ${(-10 + 24 * Math.sin(a)).toFixed(1)} L${(14 * Math.cos(a + .2)).toFixed(1)} ${(-10 + 14 * Math.sin(a + .2)).toFixed(1)}z" fill="#9c6a40" stroke="${LINE}" stroke-width="1.2" stroke-linejoin="round"/>`; } return h + `<path d="M-20 0 Q-22 -22 0 -24 Q18 -22 22 -6 L30 -4 Q30 2 22 2 Q0 6 -20 0z" fill="#e9c49a" stroke="${LINE}" stroke-width="1.5"/><circle cx="30" cy="-2" r="2.4" fill="${LINE}"/><circle cx="12" cy="-10" r="2" fill="${LINE}"/>${sad ? `<path d="M12 -6 q-2 6 0 8 q2 -2 0 -8z" fill="#8fd0f7"/>` : `<path d="M14 -4 q4 3 8 0" stroke="${LINE}" stroke-width="1.3" fill="none"/>`}<ellipse cx="16" cy="-4" rx="3" ry="1.8" fill="#ff9fb8" opacity=".8"/></g>`; };
  const ant = (x, y, s, sad) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="4" rx="14" ry="3" fill="url(#gsh)"/><path d="M-10 0 l-4 6 M-4 0 l-2 7 M2 0 l2 7 M8 0 l4 6" stroke="${LINE}" stroke-width="1.6" stroke-linecap="round"/><circle cx="-10" cy="-4" r="6" fill="#8a5a48" stroke="${LINE}" stroke-width="1.3"/><circle cx="0" cy="-5" r="4.5" fill="#8a5a48" stroke="${LINE}" stroke-width="1.3"/><circle cx="10" cy="-8" r="6.5" fill="#a06a54" stroke="${LINE}" stroke-width="1.3"/><path d="M12 -14 q2 -8 8 -8 M8 -14 q-2 -8 2 -10" stroke="${LINE}" stroke-width="1.3" fill="none"/><circle cx="13" cy="-9" r="1.4" fill="#fff"/>${sad ? `<path d="M15 -6 q-1 4 0 5 q1 -1 0 -5z" fill="#8fd0f7"/>` : ''}</g>`;
  const sky = t => {
    let h = `<rect width="400" height="300" fill="url(#t${t})"/>`;
    if (t === 'morn') h += `<circle cx="320" cy="70" r="30" fill="url(#hsun)"/><g transform="translate(110 60)">${Y.cloudS(.36)}</g>`;
    if (t === 'rain') { h += `<g transform="translate(120 50)">${Y.cloudS(.5)}</g><g transform="translate(300 40)">${Y.cloudS(.42)}</g>`; for (let i = 0; i < 26; i++) h += `<path d="M${(i * 37) % 400} ${70 + (i * 53) % 170} l-5 12" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`; }
    if (t === 'star') { h += `<circle cx="330" cy="54" r="20" fill="#fff6d0"/><circle cx="340" cy="48" r="17" fill="url(#tstar)"/>`; for (let i = 0; i < 18; i++) h += Y.sparkle((i * 71) % 400, 20 + (i * 43) % 130, .35 + (i % 3) * .12, '#fff6d0'); }
    return h;
  };
  const place = (p, t) => {
    const dim = t === 'star' ? `<rect width="400" height="300" fill="#1c1f4a" opacity=".34"/>` : '';
    if (p === 'river') return `<path d="M0 170 Q100 150 200 166 Q300 150 400 164 V300 H0z" fill="url(#tgr)" ${OL}/><path d="M0 214 Q200 196 400 214 V264 Q200 248 0 264z" fill="url(#triver)" ${OL}/>${[40, 130, 220, 310].map(x => `<path d="M${x} 236 q10 -6 20 0 t20 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>`).join('')}${Y.tree(40, 176, .5, 'gmaple')}${Y.tree(370, 170, .46, 'gyel')}${[[80, 286], [320, 290]].map(([a, b]) => Y.tulip(a, b, '#ff8fab')).join('')}${dim}`;
    if (p === 'wood') return `<path d="M0 190 Q200 176 400 190 V300 H0z" fill="url(#tgr)" ${OL}/>${[30, 90, 300, 360].map((x, i) => Y.pine(x, 196 - i % 2 * 8, 1.6 + i % 2 * .3)).join('')}${Y.tree(200, 186, .7, 'gtree')}<path d="M160 300 Q190 240 210 200" stroke="#fff1d6" stroke-width="26" fill="none" stroke-linecap="round" opacity=".8"/>${dim}`;
    return `<path d="M0 160 Q120 120 260 150 Q340 166 400 150 V300 H0z" fill="url(#tgr)" ${OL}/><ellipse cx="220" cy="240" rx="110" ry="28" fill="url(#triver)" ${OL}/><path d="M150 236 q10 -5 20 0 M240 246 q10 -5 20 0" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/><g transform="translate(34 246)"><path d="M0 -20 V-40" stroke="${LINE}" stroke-width="1.6"/><path d="M0 -40 L13 -36 L0 -31z" fill="#ff8fab" stroke="${LINE}" stroke-width="1.2"/><path d="M-22 0 Q0 -30 22 0z" fill="#c98443" ${OL}/><path d="M-5 0 V-7 Q0 -12 5 -7 V0z" fill="#5a3240"/></g>${Y.tree(360, 154, .5, 'gtree', '#ff8fab')}${dim}`;
  };
  const FP = p => p === 'river' ? [62, 298, .86] : p === 'hill' ? [128, 274, 1] : [96, 270, 1];
  const BANG = { river: [236, 204], wood: [240, 206], hill: [336, 194] };
  const fr = T => { const [x, y, s] = FP(T.p); return friendAt(T.r, x, y, s); };
  /* 帮完忙以后，遇到麻烦的朋友在哪里 */
  const helped = (p, i) => p === 'wood' && i === 'leaf' ? '' : p === 'hill' ? ant(...(i === 'leaf' ? [222, 222, 1.1] : i === 'dand' ? [226, 190, 1.2] : [240, 234, 1.1]), false) : creature(p, false);
  const friendAt = (r, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${FRIENDS[r].art(true)}</g>`;
  const creature = (p, sad) => p === 'river' ? fish(170, 240, 1, sad) + fish(250, 232, .8, sad) + fish(300, 246, .9, sad) : p === 'wood' ? hog(240, 262, 1.1, sad) : ant(330, 236, 1.3, sad);
  const effect = (p, i) => {
    if (i === 'dand') return `<circle cx="200" cy="200" r="120" fill="url(#twarm)"/>${[[120, 150], [170, 120], [230, 136], [290, 110], [340, 150]].map(([a, b], k) => `<g transform="translate(${a} ${b}) rotate(${k * 30})"><path d="M0 0 V-10" stroke="#fff" stroke-width="1.4"/><circle cy="-12" r="3" fill="#fff"/></g>`).join('')}<path d="M100 180 Q180 150 260 186 Q320 210 360 180" stroke="#ffb38a" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="10 8"/>`;
    /* 小河：灯挂在岸边树枝上，亮光洒满河面；水坑：萤火虫飞出来，停在小石头上 */
    if (i === 'lamp' && p === 'river') return `<ellipse cx="230" cy="238" rx="180" ry="42" fill="url(#tglow)" opacity=".9"/><circle cx="330" cy="166" r="64" fill="url(#tglow)"/><path d="M376 138 Q352 128 330 136" stroke="#9a6a48" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M330 136 V146" stroke="${LINE}" stroke-width="1.6"/><g transform="translate(330 190) scale(.85)">${lamp()}</g>`;
    if (i === 'lamp' && p === 'hill') return `<circle cx="150" cy="184" r="52" fill="url(#tglow)"/><g transform="translate(150 206) scale(.75)">${lamp()}</g>${[[164, 244], [202, 236], [240, 246], [278, 238]].map(([x, y]) => `<circle cx="${x}" cy="${y - 4}" r="13" fill="url(#tglow)"/><ellipse cx="${x}" cy="${y}" rx="10" ry="4.5" fill="#d6cfc6" ${OL}/><circle cx="${x + 2}" cy="${y - 9}" r="2.3" fill="#fff36a"/>`).join('')}${[[178, 206], [214, 198], [252, 210]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="url(#tglow)"/><circle cx="${x}" cy="${y}" r="2.4" fill="#fff36a"/>`).join('')}`;
    if (i === 'lamp') return `${[[168, 282, 34], [186, 252, 32], [200, 226, 30], [212, 204, 28]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#tglow)"/>`).join('')}<g transform="translate(148 256) scale(.8)">${lamp()}</g>`;
    if (p === 'river') return `<g opacity=".82"><path d="M112 214 Q150 190 230 192 Q318 192 350 212 Q318 232 230 234 Q150 236 112 214z" fill="#ff8a6a" ${OL}/><path d="M122 213 H342 M170 213 l-18 -12 M170 213 l-18 12 M230 213 l-20 -14 M230 213 l-20 14 M290 213 l-18 -12 M290 213 l-18 12" stroke="#ffd2bc" stroke-width="2.4" fill="none" stroke-linecap="round"/></g><path d="M350 212 l16 2" stroke="#9a5a3c" stroke-width="4" stroke-linecap="round"/>`;
    if (p === 'wood') return `<g transform="translate(250 110) rotate(80) scale(1.8)">${Y.LEAF(20)}</g>${hog(250, 104, .7, false)}`;
    return `<path d="M92 252 Q220 214 350 246" stroke="${LINE}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M92 252 Q220 214 350 246" stroke="#ff8a6a" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M100 250 Q220 216 342 244" stroke="#ffd2bc" stroke-width="2.4" fill="none"/>`;
  };
  /* n：0 封面 1 开头 2 麻烦 3 帮忙 4 结尾 */
  const talePic = (T, n) => {
    let h = sky(T.t || 'morn') + place(T.p || 'river', T.t);
    if (n === 'pre') h = sky(T.t || 'morn') + `<path d="M0 200 Q200 180 400 200 V300 H0z" fill="url(#tgr)" ${OL}/>` + friendAt(T.r, 200, 266, 1.3) + Y.sparkle(300, 90, 1.2, '#fff');
    else if (n === 0) h = sky(T.t) + `<circle cx="200" cy="170" r="140" fill="url(#tglow)"/>` + friendAt(T.r, 170, 236, 1.5) + `<g transform="translate(272 236) scale(1.4)">${GIFT[T.i][1]()}</g>`;
    else if (n === 1) { const [x, y] = FP(T.p); h += fr(T) + `<path d="M${x + 50} ${y - 12} q20 -10 40 0" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="4 6"/>`; }
    else if (n === 2) h += creature(T.p, true) + fr(T) + `<text x="${BANG[T.p][0]}" y="${BANG[T.p][1]}" text-anchor="middle" class="kt">!</text>`;
    else if (n === 3) h += (T.p === 'river' && T.i === 'leaf' ? creature(T.p, false) + effect(T.p, T.i) : effect(T.p, T.i) + helped(T.p, T.i)) + fr(T); /* 枫叶被子盖在小鱼上面；小刺猬坐在枫叶上飞；小蚂蚁在桥上、风里、石头上 */
    else { const [x, y] = FP(T.p); h += (T.p === 'hill' ? ant(72, 250, 1.2, false) : creature(T.p, false)) + fr(T) + `<g transform="translate(${x + 54} ${y - 2}) scale(.55)">${GIFT[T.i][1]()}</g>`; } h += (n !== 4 ? '' : T.e === 'wind' ? `<g transform="translate(300 90) rotate(-12)"><rect x="-18" y="-12" width="36" height="24" rx="3" fill="#fff" ${OL}/><path d="M-18 -12 L0 2 L18 -12" stroke="${LINE}" stroke-width="1.6" fill="none"/></g><path d="M160 120 Q220 80 280 96" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="6 6"/>` : [[150, 140], [210, 112], [270, 140], [240, 170]].map(([a, b]) => Y.heartP(a, b, 2.4, '#ff8fab')).join(''));
    return `<svg viewBox="0 0 400 300" class="bk-pic" role="img" aria-label="童话小书的插图"><defs>${TDEFS}</defs>${h}</svg>`;
  };
  /* 选项卡片上的小图 */
  const ICON = {
    pot: `<g transform="translate(50 62) scale(.62)">${pot(true)}</g>`, mush: `<g transform="translate(50 66) scale(.6)">${mush(true)}</g>`, acorn: `<g transform="translate(50 64) scale(.7)">${nut(true)}</g>`,
    morn: `<circle cx="50" cy="40" r="21" fill="url(#hsun)" stroke="#f0a060" stroke-width="2"/><path d="M14 60 H86" stroke="#ffb38a" stroke-width="3" stroke-linecap="round"/>`,
    rain: `<rect x="14" y="6" width="72" height="58" rx="14" fill="#dfe8f6"/><g transform="translate(50 30)">${Y.cloudS(.3)}</g>${[30, 46, 62].map(x => `<path d="M${x} 48 l-3 8" stroke="#7fb6e8" stroke-width="2.6" stroke-linecap="round"/>`).join('')}`,
    star: `<circle cx="44" cy="36" r="16" fill="#ffe7a0"/><circle cx="52" cy="31" r="14" fill="#fffaf0"/>${Y.sparkle(72, 22, .5, '#ffd166')}${Y.sparkle(26, 56, .4, '#ffd166')}`,
    river: `<path d="M8 40 Q50 30 92 40 V58 Q50 48 8 58z" fill="#8fd6ef" ${OL}/>${fish(50, 49, .7, false)}`,
    wood: `${Y.pine(30, 62, .64)}${Y.pine(70, 62, .74)}${hog(50, 64, .5, false)}`,
    hill: `<ellipse cx="50" cy="50" rx="36" ry="10" fill="#8fd6ef" ${OL}/>${ant(76, 46, .7, false)}`,
    dand: `<g transform="translate(50 64) scale(.9)">${dand()}</g>`, leaf: `<g transform="translate(50 64)">${leafT()}</g>`, lamp: `<g transform="translate(50 66) scale(1)">${lamp()}</g>`,
    friend: `${Y.heartP(38, 38, 3, '#ff8fab')}${Y.heartP(62, 34, 2.4, '#ffb3c9')}`,
    smile: `<circle cx="50" cy="36" r="20" fill="#ffe08a" ${OL}/><circle cx="43" cy="32" r="2.6" fill="${LINE}"/><circle cx="57" cy="32" r="2.6" fill="${LINE}"/><path d="M40 40 Q50 50 60 40" stroke="${LINE}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    wind: `<g transform="translate(58 34) rotate(-12)"><rect x="-16" y="-11" width="32" height="22" rx="3" fill="#fff" ${OL}/><path d="M-16 -11 L0 2 L16 -11" stroke="${LINE}" stroke-width="1.6" fill="none"/></g><path d="M10 50 Q30 40 44 46" stroke="#9fc8ff" stroke-width="3" fill="none" stroke-linecap="round"/>`
  };
  const card = (id, k) => `<svg viewBox="0 0 100 70">${ICON[id]}</svg><span>${Y.T(k)}</span>`;

  /* 小书每一页的字和要念的台词 */
  const pageOf = (T, n) => {
    if (n === 0) return { html: `<div class="cv"><small>童话小书</small><h4>${Y.T(TITLE[T.r][T.i])}</h4><small>作者：${Y.esc(Y.nameOf())}</small></div>`, say: [TITLE[T.r][T.i]] };
    if (n === 1) { const ks = [key(TIME, T.t), key(ROLE, T.r), 'ft_to', key(PLACE, T.p)]; return { html: `<p>${ks.map(Y.T).join('')}</p>`, say: ks }; }
    if (n === 2) { const k = PLACE.find(o => o[0] === T.p)[2]; return { html: `<p>${Y.T(k)}</p>`, say: [k] }; }
    if (n === 3) { const ks = [key(ROLE, T.r), HELP[T.p][T.i]]; return { html: `<p>${ks.map(Y.T).join('')}</p>`, say: ks }; }
    const k = key(END, T.e); return { html: `<p>${Y.T(k)}</p>`, say: [k] };
  };

  /* ───────── 一本小书（编好以后读，也给故事屋的书架用） ───────── */
  let book = null;
  const openTale = (T, o = {}) => new Promise(done => {
    const host = Y.scenes[Y.cur].root;
    const veil = Y.el('div', 'bkv'), bk = Y.el('div', 'bk open tale');
    bk.innerHTML = `<div class="bk-l"></div><div class="bk-r"><div class="bk-tx"></div><div class="bk-ask" hidden></div><div class="bk-nav"></div></div><i class="leaf"></i><button class="bk-x" aria-label="合上书">✕</button>`;
    host.append(veil, bk);
    let n = 0, busy = false;
    const l = bk.querySelector('.bk-l'), tx = bk.querySelector('.bk-tx'), nav = bk.querySelector('.bk-nav'), ask = bk.querySelector('.bk-ask');
    const show = () => {
      const pg = pageOf(T, n);
      l.innerHTML = talePic(T, n) + `<span class="pgno">${n || ''}</span>`;
      tx.innerHTML = pg.html + `<button class="rp sm" aria-label="再读一遍">${Y.SPK}</button>`;
      const last = n === 4;
      nav.innerHTML = `${n ? '<button class="pill sm alt" data-v="prev">◀ 上一页</button>' : ''}${last ? `<button class="pill sm" data-v="done">${o.doneLabel || '合上书'}</button>` : '<button class="pill sm" data-v="next">下一页 ▶</button>'}`;
      if (last && o.lastSay) { ask.hidden = false; ask.innerHTML = `<p class="say">${Y.T(o.lastSay)}</p>`; } else ask.hidden = true;
      Y.sayGap(90, ...pg.say).then(() => { if (last && o.lastSay && book === bk) Y.say(o.lastSay); });
    };
    const close = v => { Y.hush(); veil.remove(); bk.remove(); book = null; done(v); };
    bk.addEventListener('click', async e => {
      e.stopPropagation();
      if (e.target.closest('.bk-x')) { Y.sfx('tap'); return close('x'); }
      if (e.target.closest('.bk-tx .rp')) { Y.sayGap(90, ...pageOf(T, n).say); return; }
      const b = e.target.closest('[data-v]'); if (!b || busy) return;
      const v = b.dataset.v; Y.sfx('tap');
      if (v === 'done') return close('done');
      busy = true; Y.hush(); Y.sfx('page');
      bk.classList.remove('flipL', 'flipR'); void bk.offsetWidth; bk.classList.add(v === 'prev' ? 'flipL' : 'flipR');
      await new Promise(r => setTimeout(r, 280));
      n += v === 'prev' ? -1 : 1; busy = false; show();
    });
    book = bk; show();
  });
  Y.tales = { read: i => { const T = (Y.S.tales || [])[i]; if (T) openTale(T); } };

  /* ───────── 树墩工坊：一步一步编 ───────── */
  let root, svg, tip, bag, bubEl, maker = null;
  let draft = {};   /* 编到一半关掉，下次接着编 */
  const builder = () => {
    if (maker) return;
    const host = root, T = draft;
    const veil = Y.el('div', 'bkv'), bk = Y.el('div', 'bk open maker');
    bk.innerHTML = `<div class="bk-l"></div><div class="bk-r"><div class="slots"></div><div class="bk-ask"></div><div class="bk-nav"></div></div><i class="leaf"></i><button class="bk-x" aria-label="先不编了">✕</button>`;
    host.append(veil, bk); maker = bk;
    const l = bk.querySelector('.bk-l'), slots = bk.querySelector('.slots'), ask = bk.querySelector('.bk-ask'), nav = bk.querySelector('.bk-nav');
    let step = 0, wait = false;
    const filled = () => STEPS.every(([f]) => T[f]);
    const preview = () => {
      const n = !T.r ? -1 : T.e ? 4 : T.i ? 3 : T.p ? 2 : 1;
      l.innerHTML = n < 0 ? `<svg viewBox="0 0 400 300" class="bk-pic"><rect width="400" height="300" fill="url(#fsky)"/><circle cx="200" cy="150" r="120" fill="url(#fglow)"/>${Y.sparkle(200, 150, 3, '#fff')}<text x="200" y="250" text-anchor="middle" class="kt">一本空白的小书</text></svg>`
        : talePic({ r: T.r, t: T.t || 'morn', p: T.p || 'river', i: T.i || 'dand', e: T.e }, n === 1 ? 'pre' : n);
    };
    const drawSlots = () => {
      slots.innerHTML = STEPS.map(([f, list, , nm], i) => `<button class="slot${T[f] ? ' on' : ''}${i === step && !filled() ? ' cur' : ''}" data-st="${i}"${!T[f] && i > step ? ' disabled' : ''}>${T[f] ? `<svg viewBox="0 0 100 70">${ICON[T[f]]}</svg>` : '<b>？</b>'}<small>${nm}</small></button>`).join('');
    };
    const showStep = () => {
      drawSlots(); preview();
      if (step >= STEPS.length) {
        ask.innerHTML = `<p class="qq">${Y.T('fr_make')}</p>`;
        nav.innerHTML = `<button class="pill" data-v="make">做成小书</button>`;
        Y.say('fr_make'); return;
      }
      const [f, list, k] = STEPS[step];
      let pre = '';
      if (f === 'i') { const q = PLACE.find(o => o[0] === T.p)[2]; pre = `<p class="prob">${Y.T(q)}</p>`; }
      ask.innerHTML = `${pre}<p class="qq">${Y.T(k)}</p><div class="gcards">${list.map(o => `<button class="gc${T[f] === o[0] ? ' sel' : ''}" data-o="${o[0]}">${card(o[0], o[1])}</button>`).join('')}</div>`;
      nav.innerHTML = '';
      if (f === 'i') Y.say(PLACE.find(o => o[0] === T.p)[2], k); else Y.say(k);
    };
    const close = () => { Y.hush(); veil.remove(); bk.remove(); maker = null; };
    bk.addEventListener('click', async e => {
      e.stopPropagation();
      if (e.target.closest('.bk-x')) { Y.sfx('tap'); close(); return; }
      if (wait) return;
      const st = e.target.closest('[data-st]'); if (st && !st.disabled) { Y.sfx('tap'); step = +st.dataset.st; showStep(); return; }
      const o = e.target.closest('[data-o]');
      if (o && step < STEPS.length) {
        const [f, list] = STEPS[step]; if (!list.some(x => x[0] === o.dataset.o)) return;
        T[f] = o.dataset.o; Y.sfx('pop'); o.classList.add('sel'); wait = true;
        Y.hush(); Y.say(key(list, T[f]));
        step = STEPS.findIndex(([ff]) => !T[ff]); if (step < 0) step = STEPS.length;
        await new Promise(r => setTimeout(r, 900)); wait = false;
        if (maker === bk) showStep();
        return;
      }
      if (e.target.closest('[data-v="make"]')) {
        Y.sfx('win'); close();
        const tale = { r: T.r, t: T.t, p: T.p, i: T.i, e: T.e }; draft = {};
        const v = await openTale(tale, { doneLabel: '放进新书箱', lastSay: 'fr_done' });
        maker = null;   /* 读完点 ✕ 也算放进新书箱，不让编好的童话丢掉 */
        Y.S.tales = (Y.S.tales || []).concat([tale]).slice(-6); Y.save();
        if (!Y.has('u4')) {
          Y.set('u4'); Y.addTo('items', 'wand');
          const r = await Y.reward({ icon: Y.itemIcon('wand'), title: '童话森林送你一根魔法棒！', where: '你的童话小书放进了故事屋的新书箱，魔法棒放进了衣橱里。', next: Y.story.nextText(), go: '去衣橱戴上', ok: '回小岛', stay: '先留在森林' });
          if (r === 'stay') { tip.set('fr_more'); return; }
          Y.go(r === 'go' ? 'home' : 'map', 'from_forest');
        } else { Y.toast('小书放进了故事屋的新书箱'); tip.set('fr_more'); }
      }
    });
    step = STEPS.findIndex(([f]) => !T[f]); if (step < 0) step = STEPS.length; showStep();
  };

  /* ───────── 森林画面 ───────── */
  function wood() {
    Y.reseed(77); const rnd = Y.rnd;
    let m = `<rect x="-500" y="-300" width="2024" height="1200" fill="url(#fsky)"/><circle cx="512" cy="120" r="260" fill="url(#fglow)" opacity=".7"/>`;
    /* 远处的树：一层淡淡的 */
    for (let i = 0; i < 16; i++) { const x = -200 + i * 96 + rnd() * 30, y = 250 + rnd() * 20, r = 60 + rnd() * 30; m += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="url(#ffar)" opacity=".85"/>`; }
    m += `<path d="M-500 300 Q512 270 1524 300 V900 H-500z" fill="url(#fgrass)"/><path d="M-500 300 Q512 270 1524 300" stroke="${LINE}" stroke-width="2" fill="none" opacity=".5"/>`;
    /* 小路 */
    m += `<path d="M420 900 Q470 600 520 420 Q560 330 600 300 L640 300 Q600 340 590 420 Q560 600 620 900z" fill="url(#fpath)" opacity=".95"/>`;
    for (let i = 0; i < 14; i++) { const t = i / 14, x = 500 + Math.sin(t * 5) * 20 + t * 60, y = 640 - t * 330; m += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(14 - t * 8).toFixed(1)}" ry="${(5 - t * 2.4).toFixed(1)}" fill="#fff8ea" stroke="#e6c79c" stroke-width="1.2"/>`; }
    /* 大树：两边各几棵，粉色的花树 */
    const big = (x, y, s, g) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="6" rx="70" ry="14" fill="url(#gsh)"/><path d="M-16 4 Q-10 -80 -22 -150 H22 Q10 -80 16 4z" fill="url(#gwood)" ${OL}/><path d="M-8 -40 q6 -6 12 0 M-6 -96 q6 -6 12 0" stroke="#a8693c" stroke-width="2" fill="none"/>${Y.union([[-60, -170, 52], [0, -210, 64], [60, -168, 54], [-30, -128, 40], [36, -126, 42]], `url(#${g})`, 2)}${[[-40, -200], [22, -232], [60, -180], [-6, -158]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="7" fill="#fff" opacity=".55"/>`).join('')}</g>`;
    m += big(60, 330, 1.1, 'gtree') + big(960, 330, 1.15, 'fpink') + big(230, 300, .8, 'fpink') + big(800, 300, .78, 'gtree') + big(-60, 420, 1.3, 'gmaple') + big(1090, 430, 1.3, 'gyel');
    /* 背景的蘑菇小屋 */
    const house = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="6" rx="50" ry="10" fill="url(#gsh)"/><path d="M-30 4 Q-34 -40 -26 -50 H26 Q34 -40 30 4z" fill="#fff6ea" ${OL}/><path d="M-8 4 V-20 Q0 -30 8 -20 V4z" fill="#c07c70" ${OL}/>${Y.win(16, -30, 6, 3.5)}<path d="M-64 -46 Q-60 -104 0 -108 Q60 -104 64 -46 Q0 -30 -64 -46z" fill="url(#${c})" ${OL}/>${[[-34, -70, 9], [6, -90, 11], [38, -64, 8]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#fff"/>`).join('')}</g>`;
    m += house(372, 318, .7, 'gmush') + house(890, 344, .62, 'fpink');
    /* 一串小彩灯 */
    m += `<path d="M120 170 Q330 250 512 196 Q700 250 910 170" stroke="#8a6a5a" stroke-width="2" fill="none"/>`;
    /* 花和三叶草 */
    for (let i = 0; i < 70; i++) { const x = (rnd() * 1300 - 140) | 0, y = (330 + rnd() * 300) | 0; if (Math.abs(x - 512) < 90 && y > 400 && y < 540) continue; const c = ['#ff9fbf', '#fff', '#ffd166', '#c9a8ff'][i % 4]; m += `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<circle cx="${(3 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(3 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="2.6" fill="${c}"/>`).join('')}<circle r="1.6" fill="#ffb347"/></g>`; }
    for (let i = 0; i < 18; i++) { const x = (rnd() * 1200 - 90) | 0, y = (360 + rnd() * 260) | 0; m += `<g transform="translate(${x} ${y})"><path d="M0 0 q-6 -10 -12 -4 M0 0 q6 -10 12 -4 M0 0 q0 -12 0 -14" stroke="#6fbf6a" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>`; }
    /* 中间的树墩工坊 */
    m += `<g transform="translate(512 470)"><ellipse cy="40" rx="150" ry="24" fill="url(#gsh)"/><path d="M-108 30 Q-122 42 -134 42 M108 30 Q122 44 136 42 M-40 42 Q-44 52 -56 56 M46 42 Q52 54 66 56" stroke="${LINE}" stroke-width="21" stroke-linecap="round" fill="none"/><path d="M-108 30 Q-122 42 -134 42 M108 30 Q122 44 136 42 M-40 42 Q-44 52 -56 56 M46 42 Q52 54 66 56" stroke="#c48e60" stroke-width="16" stroke-linecap="round" fill="none"/>
<path d="M-116 -20 V30 Q0 56 116 30 V-20z" fill="url(#fstump)" ${OL}/>${[-90, -56, -20, 18, 56, 90].map(x => `<path d="M${x} -10 Q${x + 4} 14 ${x - 2} 40" stroke="#9a6638" stroke-width="2.4" fill="none" opacity=".6"/>`).join('')}
<ellipse cy="-20" rx="116" ry="30" fill="url(#fring)" ${OL}/>${[96, 74, 52, 30].map((r, i) => `<ellipse cy="-20" rx="${r}" ry="${(r * .26).toFixed(1)}" fill="none" stroke="#dca46c" stroke-width="2" opacity="${.5 + i * .1}"/>`).join('')}
<g transform="translate(-6 -30)"><path d="M-68 8 Q-30 -6 0 4 Q30 -6 68 8 L64 22 Q30 12 0 20 Q-30 12 -64 22z" fill="#ff9fb8" ${OL}/><path d="M-62 4 Q-30 -10 0 0 Q30 -10 62 4 L58 16 Q30 6 0 14 Q-30 6 -58 16z" fill="#fffdf6" ${OL}/><path d="M0 0 V14" stroke="${LINE}" stroke-width="1.6"/><path d="M-50 4 Q-30 -4 -8 2 M8 2 Q30 -4 50 4" stroke="#f2d9c2" stroke-width="1.6" fill="none"/></g>
<g transform="translate(78 -40)"><path d="M-10 0 Q-12 14 0 16 Q12 14 10 0z" fill="#5f6fd6" ${OL}/><ellipse rx="10" ry="3.6" fill="#3e4ba8" ${OL}/><path d="M2 -2 Q14 -40 30 -56 Q22 -30 6 -2z" fill="#fff" ${OL}/><path d="M4 -6 Q14 -30 24 -46" stroke="#ffb3c9" stroke-width="1.4" fill="none"/></g>
<g transform="translate(-92 -36)"><path d="M-12 0 L-10 -16 H10 L12 0z" fill="#ffd6e2" ${OL}/>${Y.sparkle(0, -26, .8, '#ffd166')}</g></g>`;
    m += `<g transform="translate(512 586)"><rect x="-4" y="-30" width="8" height="34" rx="2" fill="url(#gwood)" ${OL}/><rect x="-60" y="-56" width="120" height="30" rx="8" fill="#fffaf0" ${OL}/><text y="-35" text-anchor="middle" class="kt sm">童话工坊</text></g>`;
    m += `<rect x="-500" y="-300" width="2024" height="1200" fill="url(#mvg)"/>`;
    return m;
  }
  const live = () => {
    Y.reseed(31); const rnd = Y.rnd; let h = '';
    const pts = []; for (let i = 0; i <= 18; i++) { const t = i / 18, x = 120 + t * 790, y = t < .5 ? 170 + 26 * Math.sin(t * 2 * Math.PI) * 2 * .8 + t * 52 : 196 + 54 * Math.sin((t - .5) * 2 * Math.PI) - (t - .5) * 52; pts.push([x, y]); }
    h += `<g class="bulb">${pts.slice(1, -1).map(([x, y], i) => `<circle cx="${x.toFixed(0)}" cy="${(y + 6).toFixed(0)}" r="5" fill="${['#ffe24d', '#ff9fb8', '#9fe0ff', '#c9a8ff'][i % 4]}" stroke="${LINE}" stroke-width="1.2"/>`).join('')}</g>`;
    for (let i = 0; i < 18; i++) h += `<circle class="ffly" cx="${(rnd() * 1100 - 40) | 0}" cy="${(160 + rnd() * 380) | 0}" r="${(2 + rnd() * 2).toFixed(1)}" fill="#fff3a0" style="animation-delay:${(-rnd() * 4).toFixed(2)}s"/>`;
    return h;
  };
  const drawFriend = id => {
    const f = FRIENDS[id], g = svg.querySelector(`[data-f="${id}"]`), awake = Y.has('fw_' + id), cleared = Y.has('ff_' + id);
    g.querySelector('.fa').innerHTML = `<g class="${awake ? 'fbob' : ''}">${f.art(awake)}</g>${!awake ? zzz : ''}${awake && id === 'pot' ? `<g class="steam">${[0, 1, 2].map(i => `<circle class="smk" cx="${-36 + i * 3}" cy="-48" r="5" fill="#fff" style="animation-delay:${-i * .9}s"/>`).join('')}</g>` : ''}<rect x="-60" y="-96" width="120" height="110" fill="transparent"/>`;
    g.querySelector('.fogc').style.display = cleared ? 'none' : '';
  };
  const mistLevel = () => { const n = Object.keys(FRIENDS).filter(id => Y.has('fw_' + id)).length; svg.querySelector('.mist').style.opacity = (3 - n) / 3 * .4; svg.querySelector('.stg').classList.toggle('on', n === 3); };
  const drawBag = () => {
    bag.innerHTML = `<b>宝物袋</b>${Object.keys(FRIENDS).map(id => { const gi = FRIENDS[id].gift, has = Y.has('fw_' + id); return `<span class="bs${has ? ' on' : ''}" title="${has ? GIFT[gi][0] : '还没找到'}">${has ? `<svg viewBox="-30 -70 60 80">${GIFT[gi][1]()}</svg>` : '<i>？</i>'}</span>`; }).join('')}`;
  };
  const fbub = (id, k) => {
    if (bubEl) bubEl.remove();
    const f = FRIENDS[id], [sx, sy] = Y.toScreen(f.at[0], f.at[1] - 100);
    let t = Y.esc(Y.T(k)); if (f.jar) t = t.replace(f.jar[0], `<span class="glow${Y.S.jar.includes(f.jar[1]) ? ' got' : ''}" data-j="${f.jar[1]}">${f.jar[0]}</span>`);
    bubEl = Y.el('div', 'bub mbub fbub', `<b>${f.nm}</b>${t}`); bubEl.style.left = sx + 'px'; bubEl.style.top = sy + 'px'; root.appendChild(bubEl); Y.clampBub(bubEl);
    bubEl.addEventListener('click', e => { e.stopPropagation(); const gw = e.target.closest('.glow'); if (gw) Y.story.jar(gw.dataset.j, gw); });
    return Y.say(k);
  };
  let busy = false;
  const tapFriend = async id => {
    if (maker || book) return;
    const g = svg.querySelector(`[data-f="${id}"]`), f = FRIENDS[id];
    if (!Y.has('ff_' + id)) {
      Y.set('ff_' + id); Y.sfx('whoosh');
      const fg = g.querySelector('.fogc'); fg.classList.add('puff'); setTimeout(() => { fg.style.display = 'none'; fg.classList.remove('puff'); }, 700);
      if (!busy) tip.set('fr_sleep'); return;
    }
    if (busy) { const a = g.querySelector('.fa'); a.classList.remove('hop'); void a.getBoundingClientRect(); a.classList.add('hop'); Y.sfx('soft'); return; }
    if (!Y.has('fw_' + id)) {
      busy = true; tip.el.hidden = true; Y.set('fw_' + id); Y.sfx('ding'); drawFriend(id); mistLevel();
      const [sx, sy] = Y.toScreen(f.at[0], f.at[1] - 60); Y.hearts(root, sx, sy, 7, '✦');
      await fbub(id, f.k);
      drawBag(); bag.classList.remove('pop'); void bag.offsetWidth; bag.classList.add('pop');
      Y.toast(`<b>${GIFT[f.gift][0]}</b> 放进了宝物袋`);
      busy = false;
      if (Object.keys(FRIENDS).every(i => Y.has('fw_' + i))) { if (bubEl) { bubEl.remove(); bubEl = null; } tip.set('fr_woke'); }
      return;
    }
    Y.sfx('tap'); const a = g.querySelector('.fa'); a.classList.remove('hop'); void a.getBoundingClientRect(); a.classList.add('hop');
    fbub(id, f.k2);
  };
  const tapStump = () => {
    if (busy || maker || book) return;
    if (!Object.keys(FRIENDS).every(i => Y.has('fw_' + i))) { Y.sfx('soft'); tip.set('fr_wait'); return; }
    if (bubEl) { bubEl.remove(); bubEl = null; }
    Y.sfx('page'); builder();
  };

  Y.scenes.forest = {
    mood: 'day',
    async build(r) {
      root = r;
      svg = Y.newSvg(r, '童话森林：大树、蘑菇小屋，中间有一个树墩工坊');
      const bg = Y.bake(wood(), -500, -300, 2024, 1200, FDEFS);
      svg.innerHTML = `<defs>${FDEFS}</defs>${bg.tag}<g>${live()}</g><g class="stg" style="cursor:pointer"><ellipse cx="512" cy="450" rx="150" ry="60" fill="url(#fglow)" class="sglow"/><g class="sarrow"><path d="M512 404 l-20 -22 h12 v-26 h16 v26 h12z" fill="#ff7fa3" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/></g><rect x="396" y="410" width="232" height="110" fill="transparent"/></g>
${Object.keys(FRIENDS).map(id => { const [x, y] = FRIENDS[id].at; return `<g data-f="${id}" transform="translate(${x} ${y})" style="cursor:pointer"><g class="fa"></g><g class="fogc">${[[-40, -40, 50], [30, -56, 54], [0, -10, 56], [-56, 0, 40], [56, -6, 42], [6, -84, 40]].map(([a, b, c], i) => `<circle cx="${a}" cy="${b}" r="${c}" fill="url(#fmist)" style="animation-delay:${-i * .7}s"/>`).join('')}<rect x="-90" y="-130" width="180" height="160" fill="transparent"/></g></g>`; }).join('')}
<g class="meg"></g><rect class="mist" x="-500" y="-300" width="2024" height="1200" fill="#fff" pointer-events="none" style="transition:opacity 1.2s"/>`;
      tip = Y.yeyeTip(r, 'forest', null, { fold: true });
      bag = Y.el('div', 'tbag'); r.appendChild(bag);
      Y.backBtn(r);
      svg.addEventListener('click', e => {
        const f = e.target.closest('[data-f]'); if (f) { tapFriend(f.dataset.f); return; }
        if (e.target.closest('.stg')) { tapStump(); return; }
        if (bubEl) { bubEl.remove(); bubEl = null; }
      });
      await bg.ready;
    },
    async enter() {
      busy = false; maker = null;
      Object.keys(FRIENDS).forEach(drawFriend); mistLevel(); drawBag();
      const w = 80, H = Y.CH_H(w);
      svg.querySelector('.meg').innerHTML = `<g transform="translate(${676 - w / 2} ${640 - H})">${Y.me(w)}</g>`;
      if (Y.has('u4')) { tip.set('fr_back'); return; }
      if (Object.keys(FRIENDS).every(i => Y.has('fw_' + i))) { tip.set('fr_woke'); return; }
      tip.set('fr_in');
    },
    leave() { Y.hush(); if (bubEl) { bubEl.remove(); bubEl = null; } root.querySelectorAll('.bk,.bkv').forEach(e => e.remove()); maker = null; book = null; }
  };
}
