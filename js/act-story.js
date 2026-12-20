'use strict';
/* 拾字岛 · 第三单元 故事屋：和熊伯伯读《帽子里的小客人》（拾字岛自己编的故事）。
   读到一半先停下来猜，再在书上找出“从哪里看出来的”（题目、插图、前面写的、生活经验）；
   读下去看看猜得对不对，不打叉。最后一页被风吹走了，用上前面出现过的东西，自己接着写结尾。 */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL;
  const RDEFS = `<linearGradient id="rwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9cc"/><stop offset="1" stop-color="#ffd6a8"/></linearGradient>
<pattern id="rstripe" width="56" height="10" patternUnits="userSpaceOnUse"><rect width="26" height="10" fill="#fff6e4" opacity=".8"/><rect x="26" width="2" height="10" fill="#f7c99a" opacity=".5"/></pattern>
<linearGradient id="rfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c08f"/><stop offset="1" stop-color="#dd9862"/></linearGradient>
<linearGradient id="rpanel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdeedd"/><stop offset="1" stop-color="#a2d9c0"/></linearGradient>
<radialGradient id="rfire" cx=".5" cy=".85" r=".75"><stop offset="0" stop-color="#fff6c0"/><stop offset=".4" stop-color="#ffc15a"/><stop offset="1" stop-color="#ff7a5c" stop-opacity="0"/></radialGradient>
<linearGradient id="rbrick" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f9c1ab"/><stop offset="1" stop-color="#e5927a"/></linearGradient>
<linearGradient id="rchair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc1d2"/><stop offset=".6" stop-color="#f290ad"/><stop offset="1" stop-color="#dc6f93"/></linearGradient>
<linearGradient id="rsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a4ddf2"/><stop offset="1" stop-color="#fff1d2"/></linearGradient>
<radialGradient id="rglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3c6" stop-opacity=".9"/><stop offset="1" stop-color="#fff3c6" stop-opacity="0"/></radialGradient>
<linearGradient id="rcurt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffc9d7"/><stop offset=".5" stop-color="#fff1f5"/><stop offset="1" stop-color="#ffbfd0"/></linearGradient>
<linearGradient id="rrug" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2c4"/><stop offset="1" stop-color="#ffd98f"/></linearGradient>`;
  /* 书里插图用的颜色（放在故事屋画面的 defs 里，书页上的小图直接引用） */
  const KDEFS = `<linearGradient id="kfield" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#f2b44c"/></linearGradient>
<linearGradient id="ksky0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fdcf3"/><stop offset="1" stop-color="#fff3d6"/></linearGradient>
<linearGradient id="ksky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6c8e6"/><stop offset="1" stop-color="#eef1f4"/></linearGradient>
<linearGradient id="ksky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f7cc6"/><stop offset=".55" stop-color="#f3a3a8"/><stop offset="1" stop-color="#ffd59a"/></linearGradient>
<linearGradient id="ksky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4d6ee"/><stop offset="1" stop-color="#f6f4f8"/></linearGradient>
<linearGradient id="khat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a4"/><stop offset="1" stop-color="#eebc5a"/></linearGradient>
<linearGradient id="khat2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4c4"/><stop offset="1" stop-color="#f8cf6a"/></linearGradient>
<radialGradient id="ksack" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#fff6de"/><stop offset=".6" stop-color="#f6dcaa"/><stop offset="1" stop-color="#e2bd80"/></radialGradient>
<pattern id="kplaid" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#8ec5f2"/><rect width="7" height="16" fill="#b6dbfa" opacity=".7"/><rect width="16" height="6" fill="#b6dbfa" opacity=".55"/><path d="M0 13 H16" stroke="#fff" stroke-width="1.2" opacity=".6"/></pattern>
<radialGradient id="kbird" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#e4b98c"/><stop offset=".6" stop-color="#c48b5a"/><stop offset="1" stop-color="#9c6a40"/></radialGradient>
<radialGradient id="kgold" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff6b8"/><stop offset=".5" stop-color="#ffd34e"/><stop offset="1" stop-color="#e5a020"/></radialGradient>
<linearGradient id="kpaper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf5"/><stop offset="1" stop-color="#fbedd7"/></linearGradient>`;

  /* ───────── 书里的东西：草帽、稻草人、小麻雀 ───────── */
  /* 草帽：hole 帽檐破洞，nest 洞里塞着干草，peek 洞里探出小麻雀，birds 帽子里睡着几只，feather 露出一根羽毛，fresh 新帽子 */
  const hat = (x, y, s, o = {}) => {
    const g = o.fresh ? 'url(#khat2)' : 'url(#khat)', band = o.fresh ? '#ff6b7f' : '#c9915a';
    let h = `<g transform="translate(${x} ${y}) scale(${s})">`;
    h += `<path d="M-26 -2 Q-26 -32 0 -33 Q26 -32 26 -2z" fill="${g}" ${OL}/><path d="M-18 -26 Q0 -32 18 -26 M-24 -14 Q0 -20 24 -14" stroke="#d9a548" stroke-width="1.3" fill="none"/>`;
    h += `<path d="M-26 -9 Q0 -15 26 -9 L26 -2 Q0 -8 -26 -2z" fill="${band}" stroke="${LINE}" stroke-width="1.4"/>`;
    /* 帽顶破了个洞，小麻雀一家从洞里露出脑袋，前面挡着一圈干草 */
    if (o.birds) h += [[0, -33], [13, -31], [-12, -30]].slice(0, o.birds).map(([dx, dy]) => `<g transform="translate(${dx} ${dy}) scale(.8)">${birdHead(true)}</g>`).join('') + `<path d="M-20 -28 Q2 -22 24 -27" stroke="#e8b850" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-18 -27 l-4 -5 M-8 -25 l-1 -6 M4 -24 l2 -6 M15 -25 l4 -5 M22 -27 l6 -3" stroke="#d99a34" stroke-width="1.6" stroke-linecap="round"/>`;
    if (o.feather) h += `<g transform="translate(18 -10) rotate(-35)"><path d="M0 0 Q-4 -14 0 -26 Q5 -14 0 0z" fill="#c48b5a" stroke="${LINE}" stroke-width="1.3"/><path d="M0 -2 V-22" stroke="#fff" stroke-width="1" opacity=".7"/></g>`;
    h += `<ellipse cx="0" cy="-2" rx="46" ry="10" fill="${g}" ${OL}/><path d="M-38 1 Q0 10 38 1" stroke="#d9a548" stroke-width="1.3" fill="none"/>`;
    h += `<path d="M-22 -24 Q-14 -31 -4 -31" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".75"/>`;
    if (o.hole) h += `<path d="M27 -5 l5 -2 l4 2 l3 -1 l2 3 l-3 3 l-5 1 l-4 -1z" fill="#6b4650" opacity=".85"/>`;
    if (o.nest) h += `<g stroke="#e8b850" stroke-width="2" stroke-linecap="round"><path d="M31 -4 l-6 -9 M34 -4 l1 -11 M37 -3 l7 -7 M33 -2 l10 2 M30 -3 l-9 -3"/></g><g stroke="#c99434" stroke-width="1.4" stroke-linecap="round"><path d="M33 -4 l-3 -12 M36 -3 l5 -9"/></g>`;
    if (o.peek) h += `<g transform="translate(35 -13) scale(.72)">${birdHead()}</g>`;
    return h + '</g>';
  };
  const birdHead = sleep => `<circle r="8.5" fill="url(#kbird)" stroke="${LINE}" stroke-width="1.5"/><path d="M-6 -5 Q0 -10 6 -5" fill="#9c6a40"/>${sleep ? `<path d="M-4.5 0 q2 2 4 0 M1.5 0 q2 2 4 0" stroke="${LINE}" stroke-width="1.3" fill="none"/>` : `<circle cx="-2.6" cy="-.5" r="1.6" fill="${LINE}"/><circle cx="3" cy="-.5" r="1.6" fill="${LINE}"/>`}<path d="M-1.6 2.4 L0 5 L1.6 2.4z" fill="#ffb347"/><ellipse cx="-5.5" cy="3" rx="2" ry="1.2" fill="#ff9fb8" opacity=".8"/><ellipse cx="5.5" cy="3" rx="2" ry="1.2" fill="#ff9fb8" opacity=".8"/>`;
  const bird = (x, y, s, o = {}) => `<g transform="translate(${x} ${y}) scale(${(o.flip ? -1 : 1) * s} ${s})"><ellipse cy="9" rx="13" ry="2.5" fill="url(#gsh)"/><path d="M-12 0 L-22 -4 L-20 3z" fill="#9c6a40" stroke="${LINE}" stroke-width="1.3" stroke-linejoin="round"/><ellipse rx="14" ry="11" fill="url(#kbird)" stroke="${LINE}" stroke-width="1.6"/><ellipse cx="3" cy="4" rx="8" ry="6" fill="#fff1dc"/>${o.up ? `<path d="M-4 -6 Q-10 -26 4 -24 Q4 -14 2 -6z" fill="#b07a4a" stroke="${LINE}" stroke-width="1.4"/>` : `<path d="M-8 -2 Q-2 -8 6 -1 Q-2 6 -8 -2z" fill="#b07a4a" stroke="${LINE}" stroke-width="1.3"/><path d="M-6 -1 Q-1 -4 3 -1" stroke="#f2d2aa" stroke-width="1" fill="none"/>`}<g transform="translate(10 -8)">${birdHead(o.sleep)}</g>${o.straw ? `<path d="M12 -3 L34 4" stroke="#e8b850" stroke-width="2.6" stroke-linecap="round"/><path d="M26 2 l5 -4" stroke="#e8b850" stroke-width="1.6" stroke-linecap="round"/>` : ''}<path d="M-3 10 v4 M3 10 v4" stroke="#e0a050" stroke-width="1.6" stroke-linecap="round"/></g>`;
  const bells = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 0 Q0 6 12 0" stroke="#e0734f" stroke-width="1.6" fill="none"/>${[-10, 0, 10].map(dx => `<g transform="translate(${dx} ${4 + (dx ? 0 : 3)})"><path d="M-5 6 Q-5 -3 0 -3 Q5 -3 5 6z" fill="url(#kgold)" stroke="${LINE}" stroke-width="1.2"/><circle cy="7" r="1.6" fill="#c9861c"/></g>`).join('')}</g>`;
  const strawPile = (x, y, s) => { let h = `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="2" rx="46" ry="7" fill="url(#gsh)"/><path d="M-42 2 Q-40 -30 -10 -38 Q20 -42 38 -22 Q46 -10 42 2z" fill="url(#kfield)" ${OL}/>`; for (let i = 0; i < 12; i++) { const a = -36 + i * 6.5; h += `<path d="M${a} 0 Q${a + 3} -14 ${a + 8 - (i % 3) * 4} ${-26 + Math.abs(i - 6) * 2}" stroke="#d99a34" stroke-width="1.3" fill="none"/>`; } return h + `<path d="M-30 -26 Q-14 -36 4 -36" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".6"/></g>`; };
  const tuft = (x, y, d) => `<g transform="translate(${x} ${y})" stroke="#e8b850" stroke-width="2" stroke-linecap="round">${[-6, -2, 2, 6].map(a => `<path d="M0 0 l${d * 9} ${a}"/>`).join('')}</g>`;
  /* 稻草人阿禾：face smile / oh / stiff；wave 摇袖子；hat 帽子的样子；bell 袖子上挂铃铛；oldArm 胳膊上挂着旧帽子 */
  const scare = (x, y, s, o = {}) => {
    const w = o.wave, rl = w ? -16 : 0, rr = w ? 16 : 0;
    let h = `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="3" rx="44" ry="8" fill="url(#gsh)"/><rect x="-5" y="-150" width="10" height="152" rx="3" fill="url(#gwood)" ${OL}/>`;
    const slv = (d, r) => `<g transform="rotate(${r} ${d * 28} -116)"><path d="M${d * 26} -124 L${d * 82} -118 Q${d * 86} -108 ${d * 82} -98 L${d * 26} -100z" fill="url(#kplaid)" ${OL}/>${tuft(d * 84, -108, d)}${o.bell ? bells(d * 76, -96, .8) : ''}${o.oldArm && d > 0 ? `<path d="M${d * 58} -100 Q${d * 64} -90 ${d * 70} -100" stroke="#c9915a" stroke-width="2.4" fill="none"/><path d="M${d * 64} -95 V-86" stroke="#c9915a" stroke-width="2.4"/>` + hat(d * 64, -76, .42, { hole: true, nest: true, birds: 2 }) : ''}</g>`;
    h += slv(-1, rl) + slv(1, rr);
    if (w) h += `<path d="M-100 -136 q-8 10 0 20 M-110 -128 q-6 6 0 12 M100 -136 q8 10 0 20 M110 -128 q6 6 0 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    h += `<path d="M-34 -124 Q-42 -70 -30 -44 L30 -44 Q42 -70 34 -124 Q0 -134 -34 -124z" fill="url(#kplaid)" ${OL}/><rect x="6" y="-92" width="18" height="16" rx="3" fill="#ffb3c6" stroke="${LINE}" stroke-width="1.4" transform="rotate(8 15 -84)"/><path d="M9 -90 l3 3 M14 -91 l3 3 M19 -90 l3 3" stroke="#fff" stroke-width="1.2" transform="rotate(8 15 -84)"/>`;
    h += `<path d="M-30 -60 Q0 -54 30 -60" stroke="#c9915a" stroke-width="4" fill="none"/>${tuft(-24, -44, -.4)}${tuft(-8, -42, -.15)}${tuft(8, -42, .15)}${tuft(24, -44, .4)}`;
    h += `${tuft(-26, -150, -1)}${tuft(26, -150, 1)}<circle cy="-154" r="30" fill="url(#ksack)" ${OL}/><path d="M-20 -128 Q0 -120 20 -128" stroke="#c9915a" stroke-width="3" fill="none"/><path d="M-22 -173 q4 -4 8 -2 M-27 -140 l4 3" stroke="#e2bd80" stroke-width="1.4" fill="none"/>`;
    const f = o.face || 'smile';
    if (f === 'smile') h += `<circle cx="-11" cy="-158" r="4.2" fill="${LINE}"/><circle cx="11" cy="-158" r="4.2" fill="${LINE}"/><circle cx="-12.4" cy="-159.6" r="1.4" fill="#fff"/><circle cx="9.6" cy="-159.6" r="1.4" fill="#fff"/><path d="M-12 -144 Q0 -134 12 -144" stroke="${LINE}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-8 -142 l-1 4 M0 -139 v4 M8 -142 l1 4" stroke="${LINE}" stroke-width="1.3"/>`;
    if (f === 'oh') h += `<circle cx="-11" cy="-158" r="5" fill="#fff" stroke="${LINE}" stroke-width="1.6"/><circle cx="11" cy="-158" r="5" fill="#fff" stroke="${LINE}" stroke-width="1.6"/><circle cx="-11" cy="-157" r="2.6" fill="${LINE}"/><circle cx="11" cy="-157" r="2.6" fill="${LINE}"/><path d="M-17 -168 q6 -4 11 -1 M6 -169 q6 -3 11 1" stroke="${LINE}" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cy="-141" rx="4" ry="5" fill="${LINE}"/>`;
    if (f === 'stiff') h += `<circle cx="-11" cy="-158" r="4.2" fill="${LINE}"/><circle cx="11" cy="-158" r="4.2" fill="${LINE}"/><circle cx="-12.4" cy="-159.6" r="1.4" fill="#fff"/><circle cx="9.6" cy="-159.6" r="1.4" fill="#fff"/><path d="M-9 -142 h18" stroke="${LINE}" stroke-width="2" stroke-linecap="round"/><path d="M-5 -144 v4 M0 -144 v4 M5 -144 v4" stroke="${LINE}" stroke-width="1.2"/><path d="M28 -170 q4 7 0 10 q-4 -3 0 -10z" fill="#9fd8f7" stroke="${LINE}" stroke-width="1.2"/>`;
    h += `<ellipse cx="-20" cy="-146" rx="6" ry="3.6" fill="url(#gbl)"/><ellipse cx="20" cy="-146" rx="6" ry="3.6" fill="url(#gbl)"/>`;
    const hs = o.hat || { hole: true };
    if (hs !== 'none') h += hat(0, -174, 1, hs);
    return h + '</g>';
  };
  const farmer = (x, y, w, o = {}) => { const H = Y.CH_H(w), g = `<g transform="translate(${x - w / 2} ${y - H})">${Y.chara('nong', w, { wear: { head: 'straw' }, pose: o.pose, dl: '-1s' })}</g>`; return o.flip ? `<g transform="translate(${2 * x} 0) scale(-1 1)">${g}</g>` : g; };
  /* 图里的小放大圈：把帽子里的小东西放大给孩子看 */
  const inset = (x, y, r, inner, fx, fy) => `<g>${[.3, .55, .8].map(k => `<circle cx="${(fx + (x - fx) * k).toFixed(1)}" cy="${(fy + (y - fy) * k).toFixed(1)}" r="${(2 + k * 3).toFixed(1)}" fill="#fff" stroke="${LINE}" stroke-width="1.2"/>`).join('')}<circle cx="${x}" cy="${y}" r="${r + 5}" fill="#fff" stroke="${LINE}" stroke-width="2.2"/><clipPath id="kclip"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#kclip)"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff4dc"/><g transform="translate(${x} ${y})">${inner}</g></g><path d="M${x - r * .6} ${y - r * .55} Q${x - r * .2} ${y - r * .9} ${x + r * .25} ${y - r * .85}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
  const swirl = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"><path d="M-30 0 Q0 -8 18 -2 Q30 4 22 12 Q14 16 10 8"/><path d="M-40 18 Q-10 12 8 16"/></g>`;
  const leafF = (x, y, r, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(.5)">${Y.LEAF(14).replace('url(#gmaple)', c || 'url(#gmaple)')}</g>`;
  const field = (sky, o = {}) => {
    let h = `<rect width="400" height="300" fill="url(#${sky})"/>`;
    if (sky === 'ksky0') h += `<circle cx="340" cy="54" r="40" fill="url(#hsun)"/>`;
    if (sky === 'ksky2') h += `<circle cx="320" cy="62" r="18" fill="#fff6d0"/><circle cx="330" cy="56" r="15" fill="url(#ksky2)" opacity=".001"/>${[[60, 40], [120, 70], [260, 30], [370, 100], [30, 110]].map(([a, b]) => Y.sparkle(a, b, .4, '#fff6d0')).join('')}`;
    /* 左上角有放大圈的那页，云挪到中间，免得被圈挡住 */
    h += o.lens ? `<g transform="translate(196 54)">${Y.cloudS(.36)}</g><g transform="translate(262 104)">${Y.cloudS(.26)}</g>` : `<g transform="translate(70 70)">${Y.cloudS(.42)}</g><g transform="translate(250 96)">${Y.cloudS(.3)}</g>`;
    h += `<path d="M0 196 Q90 160 190 184 Q290 158 400 182 V300 H0z" fill="#c9e7a2" ${OL}/>${Y.tree(46, 192, .5, 'gmaple')}${Y.tree(360, 186, .44, 'gyel')}`;
    h += `<path d="M0 214 Q200 200 400 214 V300 H0z" fill="url(#kfield)" ${OL}/>`;
    Y.reseed(o.seed || 5); for (let i = 0; i < 34; i++) { const a = Y.rnd() * 400, b = 220 + Y.rnd() * 76; h += `<path d="M${a.toFixed(0)} ${b.toFixed(0)} q2 -8 6 -12" stroke="#d99a34" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="${(a + 6).toFixed(0)}" cy="${(b - 13).toFixed(0)}" rx="2.4" ry="4" fill="#f7c958" transform="rotate(30 ${(a + 6).toFixed(0)} ${(b - 13).toFixed(0)})"/>`; }
    return h + Y.fence(300, 236, 8);
  };
  /* 每一页的插图；spots 是书上能点的线索（插图里的） */
  const PIC = {
    0: () => `<rect width="400" height="300" fill="url(#ksky0)"/><circle cx="200" cy="170" r="150" fill="url(#rglow)"/>${swirl(78, 66, 1)}${leafF(120, 58, 20)}${leafF(300, 70, -30, 'url(#gyel)')}${leafF(330, 140, 60)}
<path d="M0 236 Q200 214 400 236 V300 H0z" fill="url(#kfield)" ${OL}/>${hat(200, 214, 2.6, { hole: true, feather: true })}${[[70, 240], [330, 246]].map(([a, b]) => Y.sparkle(a, b, .7, '#fff')).join('')}`,
    1: () => field('ksky0', { seed: 3 }) + strawPile(84, 262, 1) + scare(200, 262, .9, {}) + farmer(322, 268, 62, { flip: true }) + `<path d="M316 150 L308 174 L330 152z" fill="#fff" ${OL}/><ellipse cx="332" cy="116" rx="44" ry="38" fill="#fff" ${OL}/><path d="M312 150 L318 158" stroke="#fff" stroke-width="5"/>` + bells(332, 112, 1.25),
    2: () => field('ksky1', { seed: 8 }) + swirl(60, 60, .9) + swirl(300, 40, .7) + leafF(110, 90, 40) + leafF(350, 120, -20, 'url(#gyel)') + scare(200, 262, .9, {}) + bird(164, 90, 1.35, { straw: true }),
    3: () => field('ksky2', { seed: 9 }) + scare(170, 262, .9, { face: 'stiff', hat: { hole: true, nest: true } }) + inset(318, 92, 60, hat(-44, 34, 2, { hole: true, nest: true }) + bird(36, 0, 1, { straw: true, flip: true }) + `<path d="M8 -30 q6 -6 12 0 M24 -38 q6 -6 12 0" stroke="#c48b5a" stroke-width="2" fill="none"/>`, 204, 104) + `<text x="300" y="186" class="kt">啾</text>`,
    4: () => field('ksky0', { seed: 4, lens: 1 }) + scare(196, 262, .9, { face: 'oh', hat: { hole: true, nest: true, peek: true } }) + farmer(322, 268, 64, { pose: 'raise', flip: true }) + hat(278, 206, .5, { fresh: true }) + inset(78, 82, 52, hat(-30, 32, 1.8, { hole: true, nest: true, peek: true }), 220, 104),
    5: () => field('ksky3', { seed: 6 }) + swirl(60, 60, .9) + scare(170, 262, .9, { face: 'smile', wave: true, hat: { hole: true, nest: true, birds: 3 } }) + farmer(300, 256, 64, { flip: true, pose: 'raise' }) + hat(256, 194, .46, { fresh: true }) + inset(322, 84, 56, hat(0, 48, 2, { hole: true, nest: true, birds: 3 }), 196, 104) + `<text x="226" y="64" text-anchor="middle" class="kt">啾啾啾</text>`,
    hat: () => field('ksky0', { seed: 7 }) + scare(180, 262, .9, { hat: { fresh: true }, oldArm: true }) + farmer(326, 268, 60, { flip: true }) + inset(320, 80, 50, hat(0, 42, 1.8, { hole: true, nest: true, birds: 2 }), 236, 170) + [[150, 60], [250, 44], [210, 30]].map(([a, b]) => Y.heartP(a, b, 2.2, '#ff8fab')).join(''),
    bell: () => field('ksky2', { seed: 2 }) + scare(200, 262, .9, { bell: true, hat: { hole: true, nest: true, birds: 3 } }) + `<text x="96" y="96" class="kt">叮铃铃</text><text x="268" y="96" class="kt">叮铃铃</text>`,
    straw: () => field('ksky3', { seed: 1 }) + strawPile(70, 262, .8) + scare(190, 262, .9, { hat: { hole: true, nest: true, birds: 3 } }) + farmer(318, 268, 62, { flip: true, pose: 'raise' }) + strawPile(296, 214, .34) + `<circle cx="200" cy="80" r="46" fill="url(#rglow)"/>` + [[40, 40], [120, 70], [280, 30], [360, 80], [330, 140], [60, 130]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3" fill="#fff"/>`).join('')
  };
  /* 插图里能点的线索：[页, 编号, x, y, 半径] */
  const PSPOT = { 0: [['p1', 228, 165, 24], ['p2', 78, 70, 30]], 2: [['p3', 236, 104, 18]], 4: [['p4', 78, 82, 52]] };

  /* 猜一猜的小卡片图 */
  const ICON = {
    q0a: `${hat(50, 50, 1, {})}<circle cx="42" cy="56" r="2.4" fill="${LINE}"/><circle cx="54" cy="56" r="2.4" fill="${LINE}"/>`,
    q0b: `${swirl(30, 34, .6)}<g transform="rotate(-24 58 34)">${hat(58, 42, .9, {})}</g>`,
    q0c: `${hat(44, 50, .9, { fresh: true })}<g transform="translate(78 24) rotate(18)"><path d="M-9 -7 H6 L11 0 L6 7 H-9z" fill="#fff" ${OL}/><text x="-1" y="4" text-anchor="middle" class="kt sm">新</text></g>`,
    q1a: `${hat(50, 54, .95, { hole: true, nest: true, peek: true })}`,
    q1b: `${hat(36, 56, .7, { hole: true })}${bird(76, 24, .55, { up: true, flip: true })}<path d="M46 40 Q56 26 66 28" stroke="#fff" stroke-width="2" stroke-dasharray="3 3" fill="none"/>`,
    q1c: `${hat(46, 54, .9, { hole: true })}${bird(74, 34, .55, { flip: true })}<path d="M72 50 l-4 4 M78 52 l-2 5" stroke="#d9a548" stroke-width="2" stroke-linecap="round"/>`,
    q2a: `<g transform="translate(50 68) scale(.36)">${scare(0, 0, 1, { wave: true, face: 'smile' })}</g>`,
    q2b: `<g transform="translate(50 68) scale(.36)">${scare(0, 0, 1, { hat: { fresh: true } })}</g>${Y.sparkle(80, 16, .5, '#ffd166')}`,
    q2c: `${hat(34, 40, .62, { hole: true })}<path d="M50 40 Q66 34 72 48" stroke="${LINE}" stroke-width="2" fill="none" /><path d="M68 44 l5 6 l3 -7" stroke="${LINE}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M62 52 h22 l-3 16 h-16z" fill="#c6d7e6" ${OL}/>`,
    hat: `${hat(50, 48, 1, { fresh: true })}${Y.sparkle(84, 16, .5, '#ffd166')}`,
    bell: `${bells(50, 28, 2)}`,
    straw: `${strawPile(50, 60, .8)}`
  };

  /* ───────── 书页和猜想 ───────── */
  /* spots：书上能点的线索。type：title 题目 / pic 插图 / text 书上写的 / life 生活经验；g：这个线索支持哪个猜想；w：文字里要点的那几个字 */
  const PAGES = [
    { k: 'st_pg0', cover: true, q: 0 },
    { k: 'st_pg1' },
    { k: 'st_pg2', q: 1 },
    { k: 'st_pg3', res: [0, 1] },
    { k: 'st_pg4', q: 2 },
    { k: 'st_pg5', res: [2], end: true }
  ];
  const Q = [
    { k: 'st_q0', a: ['st_q0a', 'st_q0b', 'st_q0c'], ic: ['q0a', 'q0b', 'q0c'], real: 0,
      spots: [{ id: 't1', type: 'title', g: 0, w: '帽子里' }, { id: 't2', type: 'title', g: 0, w: '小客人' }, { id: 'p1', type: 'pic', g: 0 }, { id: 'p2', type: 'pic', g: 1 }] },
    { k: 'st_q1', a: ['st_q1a', 'st_q1b', 'st_q1c'], ic: ['q1a', 'q1b', 'q1c'], real: 0,
      spots: [{ id: 'f0', type: 'prev', g: 0, before: '阿禾戴着一顶旧草帽，帽檐上破了一个小洞。' }, { id: 'x1', type: 'text', g: 0, w: '叼着一根干草' }, { id: 'x2', type: 'text', g: 1, w: '飞累了' }, { id: 'p3', type: 'pic', g: 0 }, { id: 'l1', type: 'life', g: 0, k: 'st_l1' }] },
    { k: 'st_q2', a: ['st_q2a', 'st_q2b', 'st_q2c'], ic: ['q2a', 'q2b', 'q2c'], real: 0,
      spots: [{ id: 'f1', type: 'prev', g: 0, before: '他一动也不敢动，生怕把窝弄坏了。' }, { id: 'x3', type: 'text', g: 2, w: '太破了' }, { id: 'p4', type: 'pic', g: 0 }, { id: 'l2', type: 'life', g: 0, k: 'st_l2a' }, { id: 'l3', type: 'life', g: 1, k: 'st_l2b' }] }
  ];
  const TYPE = { title: '题目', pic: '插图', text: '书上写的', prev: '前面写过', life: '生活经验' };
  const OKK = { title: 'st_ok_title', pic: 'st_ok_pic', text: 'st_ok_text', prev: 'st_ok_prev', life: 'st_ok_life' };
  const ENDK = { hat: 'st_end_hat', bell: 'st_end_bell', straw: 'st_end_straw' };
  const ENDS = [['hat', 'st_e_hat', '第 4 页'], ['bell', 'st_e_bell', '第 1 页'], ['straw', 'st_e_straw', '第 1 页']];
  /* 书上能收进词语罐的词 */
  const JARW = { budong: '一动也不敢动', mang: '忙来忙去', nuan: '暖暖和和' };

  let root, svg, bear, veil, bk, pic, tx, ask, notes, nav, tip;
  let pg = 0, mode = 'read', guess = [], clue = [], phase = '', busy = false, miss = 0;
  const S = () => Y.S;

  /* 把页上的字包上能点的小格子（线索、词语罐里的词） */
  const mark = (text, q, why) => {
    let t = Y.esc(text);
    if (q && why) q.spots.filter(s => s.w).forEach(s => { t = t.replace(Y.esc(s.w), `<span class="clue" data-s="${s.id}">${Y.esc(s.w)}</span>`); });
    for (const j in JARW) t = t.replace(JARW[j], `<span class="glow${S().jar.includes(j) ? ' got' : ''}" data-j="${j}">${JARW[j]}</span>`);
    return t;
  };
  const picSvg = (id, q, why) => {
    const sp = (PSPOT[id] || []).filter(([sid]) => q && q.spots.some(s => s.id === sid));
    return `<svg viewBox="0 0 400 300" class="bk-pic${why ? ' why' : ''}" role="img" aria-label="书上的插图">${PIC[id]()}${sp.map(([sid, x, y, r]) => `<g class="pspot" data-s="${sid}"><circle cx="${x}" cy="${y}" r="${r + 8}" fill="transparent"/><circle class="ring" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="6 5"/></g>`).join('')}</svg>`;
  };
  const noteChip = i => {
    const q = Q[i], g = guess[i]; if (g == null) return '';
    return `<span class="nt" data-n="${i}"><svg viewBox="0 0 100 70">${ICON[q.ic[g]]}</svg><b>猜想${i + 1}</b>${clue[i] ? `<em>${TYPE[clue[i]]}</em>` : ''}${resolved[i] ? `<i class="stamp ${guess[i] === q.real ? 'hit' : 'turn'}">${guess[i] === q.real ? '猜中了' : '拐弯了'}</i>` : ''}</span>`;
  };
  let resolved = [];
  const drawNotes = () => { notes.innerHTML = [0, 1, 2].map(noteChip).join(''); };

  const render = (o = {}) => {
    const P = PAGES[pg] || {}, q = P.q != null ? Q[P.q] : null, why = phase === 'why';
    const picId = o.endPic || pg;
    bk.classList.toggle('qdone', phase === 'done');
    pic.innerHTML = picSvg(picId, phase === 'why' ? q : null, why) + `<span class="pgno">${pg ? pg : ''}</span>`;
    const body = o.endText ? Y.T(o.endText) : Y.T(P.k);
    tx.innerHTML = P.cover && !o.endText
      ? `<div class="cv"><small>故事屋藏书</small><h4>${mark('帽子里的小客人', q, why)}</h4><small>熊伯伯 抄写</small></div>`
      : `<p>${mark(body, q, why)}</p>`;
    tx.insertAdjacentHTML('beforeend', `<button class="rp sm" aria-label="再读一遍">${Y.SPK}</button>`);
    drawNotes();
  };
  /* 右页放不下时（手机横屏），把新出现的问题和按钮滚到眼前 */
  const setAsk = html => { ask.innerHTML = html; ask.hidden = !html; if (html) requestAnimationFrame(() => { const r = ask.parentElement; if (r.scrollHeight > r.clientHeight + 2) r.scrollTop = r.scrollHeight; }); };
  const setNav = (label, v) => { nav.innerHTML = label ? `<button class="pill sm" data-v="${v}">${label}</button>` : ''; };
  const say = (...ks) => Y.say(...ks);

  /* ───────── 一页一页读 ───────── */
  const showPage = async () => {
    const P = PAGES[pg];
    phase = 'read'; miss = 0; render(); setAsk(''); setNav('');
    if (mode === 'again') return againPage();
    const myPg = pg;
    if (P.res) {
      await say(P.k); if (pg !== myPg) return;
      P.res.forEach(i => { resolved[i] = true; }); drawNotes(); Y.sfx('ding');
      const allHit = P.res.every(i => guess[i] === Q[i].real);
      P.res.forEach(i => { const s = notes.querySelector(`[data-n="${i}"] .stamp`); if (s) s.classList.add('pop'); });
      setAsk(`<p class="say">${Y.T(allHit ? 'st_hit' : 'st_turn')}</p>`);
      if (P.end) setNav('接着写结尾', 'end'); else setNav('下一页 ▶', 'next');
      await say(allHit ? 'st_hit' : 'st_turn');
      return;
    }
    if (P.q != null) {
      setNav('');
      await say(P.k); if (pg !== myPg || phase !== 'read') return;
      askGuess();
      return;
    }
    setNav('下一页 ▶', 'next');
    await say(P.k);
  };
  const askGuess = () => {
    const q = Q[PAGES[pg].q];
    phase = 'guess';
    setAsk(`<p class="qq">${Y.T(q.k)}</p><div class="gcards">${q.a.map((k, i) => `<button class="gc" data-g="${i}"><svg viewBox="0 0 100 70">${ICON[q.ic[i]]}</svg><span>${Y.T(k)}</span></button>`).join('')}</div>`);
    say(q.k);
  };
  const pickGuess = g => {
    const qi = PAGES[pg].q; guess[qi] = g; clue[qi] = '';
    Y.sfx('tap'); say(Q[qi].a[g], 'st_why');
    phase = 'why'; miss = 0; render(); whyAsk();
  };
  const whyAsk = (msg, btns) => {
    const q = Q[PAGES[pg].q];
    const extra = q.spots.filter(s => s.type === 'life' || s.before).map(s => s.before
      ? `<button class="clue blk" data-s="${s.id}"><small>前面写过</small>${Y.esc(s.before)}</button>`
      : `<button class="clue lifeb" data-s="${s.id}">💡 ${Y.T(s.k)}</button>`).join('');
    setAsk(`<p class="qq">${msg ? Y.T(msg) : Y.T('st_why')}</p>${extra ? `<div class="extra">${extra}</div>` : ''}${btns ? `<div class="row">${btns}</div>` : ''}`);
  };
  const tapSpot = id => {
    if (phase !== 'why' || busy) return;
    const qi = PAGES[pg].q, q = Q[qi], s = q.spots.find(z => z.id === id); if (!s) return;
    if (s.g === guess[qi]) return goodClue(s);
    Y.sfx('soft'); miss++;
    const own = q.spots.some(z => z.g === guess[qi]);
    const btn = `<button class="pill sm" data-sw="${s.id}">换成“${Y.T(q.a[s.g])}”</button>` + (own && miss < 2 ? `<button class="pill sm alt" data-v="look">再找找</button>` : `<button class="pill sm alt" data-v="keep">就这样猜，读下去</button>`);
    whyAsk(own ? 'st_other' : 'st_none', btn);
    say(...(s.type === 'life' ? [s.k] : []), own ? 'st_other' : 'st_none');
    flash(id);
  };
  const flash = id => bk.querySelectorAll(`[data-s="${id}"]`).forEach(e => { e.classList.remove('lit'); void e.getBoundingClientRect(); e.classList.add('lit'); });
  const goodClue = s => {
    const qi = PAGES[pg].q; clue[qi] = s.type;
    Y.sfx('ding'); flash(s.id);
    bk.querySelectorAll(`[data-s="${s.id}"]`).forEach(e => e.classList.add('found'));
    phase = 'done'; bk.classList.add('qdone'); drawNotes();
    const k = OKK[s.type];
    setAsk(`<p class="say">${Y.T(k)}</p>`); setNav('读下去 ▶', 'next');
    say(...(s.type === 'life' ? [s.k] : []), k);
    const n = notes.querySelector(`[data-n="${qi}"]`); if (n) n.classList.add('pop');
  };
  const turn = async dir => {
    if (busy) return; busy = true; Y.hush(); Y.sfx('page');
    bk.classList.remove('flipL', 'flipR'); void bk.offsetWidth; bk.classList.add(dir < 0 ? 'flipL' : 'flipR');
    await new Promise(r => setTimeout(r, 280));
    pg += dir; busy = false;
    saveAt();
    await showPage();
  };
  const saveAt = () => { if (mode === 'read') { S().st = { pg, g: guess.slice(), c: clue.slice(), r: resolved.slice() }; Y.save(); } };

  /* ───────── 续写结尾 ───────── */
  const askEnd = () => {
    phase = 'end'; bk.classList.add('ending');
    setAsk(`<p class="qq">${Y.T('st_end_ask')}</p><div class="gcards">${ENDS.map(([id, k, at]) => `<button class="gc" data-e="${id}"><svg viewBox="0 0 100 70">${ICON[id]}</svg><span>${Y.T(k)}<small>${at}出现过</small></span></button>`).join('')}</div>`);
    setNav('');
    say('st_end_ask');
  };
  const pickEnd = async id => {
    if (busy) return; busy = true; Y.hush(); Y.sfx('page');
    bk.classList.remove('flipL', 'flipR'); void bk.offsetWidth; bk.classList.add('flipR');
    await new Promise(r => setTimeout(r, 280));
    S().ste = id; Y.save(); bk.classList.remove('ending');
    phase = 'ended'; render({ endPic: id, endText: ENDK[id] }); pic.querySelector('.pgno').textContent = '6';
    setAsk(''); setNav('');
    busy = false;
    await say(ENDK[id]);
    if (phase !== 'ended') return;
    setAsk(`<div class="bsay">${Y.chara('bear', 46)}<p>${Y.T('st_end_ok')}</p></div>`);
    setNav('合上书', 'finish');
    await say('st_end_ok');
  };
  const finish = async () => {
    closeBook();
    const first = !Y.has('u3');
    Y.set('u3'); S().st = {}; Y.save();
    if (!first) return free();
    busy = true;
    await Y.talk('yeye', 'st_sum');
    Y.addTo('items', 'detect');
    const v = await Y.reward({ icon: Y.itemIcon('detect'), title: '熊伯伯送你一顶小侦探帽！', where: '边读边猜，就像当小侦探找线索。帽子已经放进衣橱里了。', next: Y.story.nextText(), go: '去衣橱戴上', ok: '回小岛', stay: '先留在故事屋' });
    busy = false;
    if (v === 'stay') return free();
    Y.go(v === 'go' ? 'home' : 'map', 'from_story');
  };

  /* ───────── 再读一遍（读完以后，从书架上拿） ───────── */
  const againPage = () => {
    const last = pg === PAGES.length;
    if (last) { render({ endPic: S().ste || 'hat', endText: ENDK[S().ste || 'hat'] }); pg = PAGES.length; }
    pic.querySelector('.pgno').textContent = pg || '';
    notes.innerHTML = '';
    nav.innerHTML = `${pg ? '<button class="pill sm alt" data-v="prev">◀ 上一页</button>' : ''}${last ? '<button class="pill sm" data-v="close">合上书</button>' : '<button class="pill sm" data-v="next">下一页 ▶</button>'}`;
    say(last ? ENDK[S().ste || 'hat'] : PAGES[pg].k);
  };
  const againTurn = async d => {
    if (busy) return; busy = true; Y.hush(); Y.sfx('page');
    bk.classList.remove('flipL', 'flipR'); void bk.offsetWidth; bk.classList.add(d < 0 ? 'flipL' : 'flipR');
    await new Promise(r => setTimeout(r, 280));
    pg = Math.max(0, Math.min(PAGES.length, pg + d)); busy = false;
    if (pg < PAGES.length) { phase = 'read'; render(); }
    againPage();
  };

  /* ───────── 打开 / 合上书 ───────── */
  const openBook = m => {
    mode = m; veil.hidden = false; bk.hidden = false; tip.el.hidden = true;
    bk.classList.remove('flipL', 'flipR'); bk.classList.add('open');
    if (m === 'read') {
      const st = S().st || {};
      pg = st.pg || 0; guess = st.g || []; clue = st.c || []; resolved = st.r || [];
      if (PAGES[pg] && PAGES[pg].q != null && guess[PAGES[pg].q] != null && !clue[PAGES[pg].q]) guess[PAGES[pg].q] = null;
    } else { pg = 0; guess = []; clue = []; resolved = []; }
    showPage();
  };
  const closeBook = () => { saveAt(); Y.hush(); bk.classList.remove('ending'); veil.hidden = true; bk.hidden = true; phase = ''; tip.el.hidden = false; };

  /* ───────── 故事屋里面 ───────── */
  function room() {
    let m = `<rect x="-500" y="-300" width="2024" height="760" fill="url(#rwall)"/><rect x="-500" y="-300" width="2024" height="760" fill="url(#rstripe)"/>`;
    /* 上面的木线、挂着的小旗子 */
    m += `<rect x="-500" y="-300" width="2024" height="318" fill="none"/><rect x="-500" y="14" width="2024" height="14" fill="url(#gwood)" stroke="${LINE}" stroke-width="1.6"/>`;
    m += `<path d="M40 40 Q270 92 512 54 Q754 92 984 40" stroke="#a8744c" stroke-width="2" fill="none"/>`;
    for (let i = 0; i < 15; i++) { const t = (i + .5) / 15, x = 40 + t * 944, y = 40 + Math.sin(t * Math.PI * 2) * -2 + (t < .5 ? 52 * Math.sin(t * Math.PI * 2) : 38 * Math.sin((t - .5) * Math.PI * 2)) * .9 + 6, c = ['#ff9fb8', '#ffd166', '#8fe0c8', '#9fc8ff', '#c9a8ff'][i % 5]; m += `<path d="M${(x - 11).toFixed(1)} ${y.toFixed(1)} h22 l-11 20z" fill="${c}" stroke="${LINE}" stroke-width="1.3" stroke-linejoin="round"/><path d="M${(x - 6).toFixed(1)} ${(y + 3).toFixed(1)} h8" stroke="#fff" stroke-width="2" opacity=".7" stroke-linecap="round"/>`; }
    /* 下半截墙板 */
    m += `<rect x="-500" y="300" width="2024" height="140" fill="url(#rpanel)" stroke="${LINE}" stroke-width="2"/><rect x="-500" y="294" width="2024" height="12" rx="4" fill="#fff6ea" stroke="${LINE}" stroke-width="1.6"/>`;
    for (let i = -6; i < 22; i++) m += `<rect x="${i * 76 + 10}" y="322" width="58" height="96" rx="10" fill="none" stroke="#fff" stroke-width="2.4" opacity=".65"/>`;
    /* 地板：木条，往远处收 */
    m += `<path d="M-500 430 H1524 V900 H-500z" fill="url(#rfloor)"/>`;
    for (let i = -14; i <= 14; i++) m += `<path d="M${512 + i * 60} 430 L${512 + i * 150} 900" stroke="#c98a52" stroke-width="2" opacity=".55"/>`;
    [470, 520, 584, 660].forEach((y, i) => { for (let j = -16; j <= 16; j++) { const x = 512 + (j + (i % 2) * .5) * (60 + (y - 430) * .19); m += `<path d="M${x.toFixed(1)} ${y} v${(10 + i * 4)}" stroke="#c98a52" stroke-width="1.6" opacity=".4"/>`; } m += `<path d="M-500 ${y} H1524" stroke="#c98a52" stroke-width="1.6" opacity=".35"/>`; });
    m += `<path d="M-500 430 H1524" stroke="${LINE}" stroke-width="2"/><rect x="-500" y="428" width="2024" height="8" fill="#b9794a" opacity=".55"/>`;
    /* 中间的大圆窗：外面是秋天的稻田 */
    m += `<g transform="translate(512 196)"><circle r="150" fill="url(#rglow)" opacity=".8"/><path d="M-118 112 V-20 A118 118 0 0 1 118 -20 V112z" fill="url(#gwood)" ${OL}/><path d="M-102 104 V-18 A102 102 0 0 1 102 -18 V104z" fill="url(#rsky)" stroke="${LINE}" stroke-width="2"/>
<clipPath id="rwc"><path d="M-102 104 V-18 A102 102 0 0 1 102 -18 V104z"/></clipPath><g clip-path="url(#rwc)"><circle cx="54" cy="-60" r="34" fill="url(#hsun)"/><g transform="translate(-50 -64)">${Y.cloudS(.4)}</g>${Y.union([[-90, 44, 30], [-56, 52, 26], [70, 50, 30], [100, 40, 28]], 'url(#gmaple)', 1.6)}<path d="M-110 70 Q0 52 110 70 V120 H-110z" fill="url(#kfield)" ${OL}/>${[...Array(16)].map((_, i) => `<path d="M${-96 + i * 12} 104 q2 -9 6 -13" stroke="#d99a34" stroke-width="1.6" fill="none"/>`).join('')}</g>
<path d="M0 -120 V104 M-102 30 H102" stroke="#fff" stroke-width="7"/><path d="M-74 -60 Q-56 -86 -26 -94" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/>
<rect x="-132" y="104" width="264" height="16" rx="6" fill="url(#gwood)" ${OL}/>${Y.fbox(-80, 104, 70, ['#ff8fab', '#ffd166', '#c9a8ff'])}${Y.fbox(70, 104, 70, ['#ffd166', '#ff8fab', '#8fe0c8'])}</g>`;
    /* 窗帘 */
    [[-1, 382], [1, 642]].forEach(([d, x]) => m += `<path d="M${x} 20 Q${x + d * 14} 140 ${x - d * 6} 250 Q${x + d * 30} 262 ${x + d * 44} 250 Q${x + d * 40} 120 ${x + d * 56} 20z" fill="url(#rcurt)" ${OL}/><path d="M${x + d * 10} 60 Q${x + d * 18} 150 ${x + d * 8} 240 M${x + d * 30} 50 Q${x + d * 34} 150 ${x + d * 28} 244" stroke="#f3b5c6" stroke-width="2" fill="none"/><path d="M${x - d * 2} 188 Q${x + d * 24} 200 ${x + d * 50} 186" stroke="#ffd166" stroke-width="6" fill="none" stroke-linecap="round"/>`);
    /* 左边的大书架 */
    m += `<g transform="translate(176 428)"><ellipse cy="6" rx="150" ry="18" fill="url(#gsh)"/><rect x="-132" y="-360" width="264" height="364" rx="16" fill="url(#gwood)" ${OL}/><rect x="-116" y="-344" width="232" height="336" rx="8" fill="#a8693c" stroke="${LINE}" stroke-width="1.6"/>`;
    Y.reseed(41);
    for (let r = 0; r < 4; r++) {
      const y = -264 + r * 84; m += `<rect x="-122" y="${y}" width="244" height="12" rx="4" fill="url(#gwood)" stroke="${LINE}" stroke-width="1.4"/>`;
      let x = -110;
      while (x < 96) {
        const w = 15 + Math.round(Y.rnd() * 12), h = 46 + Math.round(Y.rnd() * 24), c = ['#ff9fb8', '#9fc8ff', '#ffd166', '#8fe0c8', '#c9a8ff', '#ffb38a', '#fff3de'][Math.floor(Y.rnd() * 7)];
        if (Y.rnd() < .12 && x < 70) { m += `<g transform="translate(${x + 16} ${y})">${Y.tulip(0, 0, '#ff8fab')}<path d="M-9 0 L-7 -14 H7 L9 0z" fill="#9fd0f7" ${OL}/></g>`; x += 34; continue; }
        const tilt = Y.rnd() < .1 ? 8 : 0;
        m += `<g transform="rotate(${tilt} ${x} ${y})"><rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="3" fill="${c}" stroke="${LINE}" stroke-width="1.4"/><rect x="${x + 2}" y="${y - h + 8}" width="${w - 4}" height="5" fill="#fff" opacity=".55"/><rect x="${x + 2}" y="${y - 16}" width="${w - 4}" height="3" fill="#fff" opacity=".4"/><path d="M${x + 3} ${y - h + 3} v${h - 6}" stroke="#fff" stroke-width="1.6" opacity=".45"/></g>`;
        x += w + 2 + (tilt ? 4 : 0);
      }
    }
    m += `<path d="M-120 -352 Q-122 -200 -118 -12" stroke="#fff" stroke-width="5" fill="none" opacity=".35" stroke-linecap="round"/><rect x="-140" y="-372" width="280" height="22" rx="8" fill="url(#gwood)" ${OL}/></g>`;
    /* 右边的壁炉 */
    m += `<g transform="translate(860 430)"><ellipse cy="6" rx="130" ry="16" fill="url(#gsh)"/><path d="M-110 0 V-190 Q-110 -206 -94 -206 H94 Q110 -206 110 -190 V0z" fill="url(#rbrick)" ${OL}/>`;
    for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) m += `<rect x="${-100 + c * 36 + (r % 2) * 18}" y="${-196 + r * 26}" width="30" height="20" rx="5" fill="#fff" opacity=".18"/>`;
    m += `<path d="M-62 0 V-92 Q-62 -132 0 -132 Q62 -132 62 -92 V0z" fill="#5a3240" ${OL}/><ellipse cy="-6" rx="56" ry="10" fill="#3e2230"/><rect x="-128" y="-226" width="256" height="24" rx="10" fill="url(#gwood)" ${OL}/><path d="M-120 -220 H110" stroke="#fff" stroke-width="3" opacity=".4" stroke-linecap="round"/>`;
    m += `<path d="M-40 -8 L40 -20 M-40 -20 L40 -8" stroke="#a8693c" stroke-width="10" stroke-linecap="round"/><path d="M-40 -8 L40 -20 M-40 -20 L40 -8" stroke="${LINE}" stroke-width="1.4" fill="none" opacity=".5"/>`;
    m += `<g transform="translate(-80 -226)"><path d="M-14 0 L-11 -26 H11 L14 0z" fill="#ffe08a" ${OL}/><path d="M-11 -26 Q0 -40 11 -26" fill="#ff9fb8" ${OL}/><text y="-8" text-anchor="middle" font-size="11" fill="#c97a30">蜜</text></g>${Y.tulip(80, -226, '#ff8fab')}${Y.tulip(90, -226, '#ffd166')}</g>`;
    /* 地毯 */
    m += `<g transform="translate(512 548)"><ellipse cy="6" rx="300" ry="64" fill="#7a3c26" opacity=".12"/><ellipse rx="290" ry="58" fill="url(#rrug)" ${OL}/><ellipse rx="262" ry="46" fill="none" stroke="#ff9fb8" stroke-width="5"/><ellipse rx="236" ry="38" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="3 10"/>${[-180, -90, 0, 90, 180].map(x => Y.heartP(x, 0, 2.2, '#ffb3c9')).join('')}</g>`;
    /* 小圆桌：茶壶、蜂蜜罐、一摞书 */
    m += `<g transform="translate(300 520)"><ellipse cy="6" rx="70" ry="12" fill="url(#gsh)"/><path d="M-8 0 V-50 H8 V0z" fill="url(#gwood)" ${OL}/><ellipse cy="2" rx="30" ry="7" fill="url(#gwood)" ${OL}/><ellipse cy="-54" rx="66" ry="16" fill="#fff6ea" ${OL}/><path d="M-66 -54 Q-66 -42 -50 -40 Q0 -34 50 -40 Q66 -42 66 -54" fill="#ffb3c9" ${OL}/>${[-44, -22, 0, 22, 44].map(x => `<circle cx="${x}" cy="-40" r="3" fill="#fff"/>`).join('')}
<g transform="translate(36 -64)"><rect x="-22" y="-10" width="44" height="10" rx="3" fill="#9fc8ff" ${OL}/><rect x="-18" y="-20" width="38" height="10" rx="3" fill="#ffd166" ${OL}/><rect x="-20" y="-30" width="34" height="10" rx="3" fill="#ff9fb8" ${OL}/></g></g>`;
    /* 落地灯 */
    m += `<g transform="translate(980 600)"><ellipse cy="4" rx="34" ry="8" fill="url(#gsh)"/><ellipse rx="22" ry="6" fill="url(#gwood)" ${OL}/><path d="M0 -4 V-250" stroke="${LINE}" stroke-width="6"/><path d="M0 -4 V-250" stroke="#d9b48a" stroke-width="3"/><circle cy="-260" r="70" fill="url(#rglow)"/><path d="M-36 -248 L-24 -296 H24 L36 -248z" fill="#fff1c2" ${OL}/><path d="M-36 -248 Q0 -238 36 -248" stroke="#ffb3c9" stroke-width="5" fill="none"/></g>`;
    /* 盆栽 */
    m += `<g transform="translate(40 600)"><ellipse cy="4" rx="34" ry="8" fill="url(#gsh)"/><path d="M-24 0 L-20 -36 H20 L24 0z" fill="#ffb38a" ${OL}/><rect x="-26" y="-44" width="52" height="10" rx="4" fill="#ffc9a6" ${OL}/>${Y.union([[-18, -66, 18], [12, -74, 20], [-4, -94, 18], [24, -54, 14]], 'url(#gtree)', 1.8)}</g>`;
    m += `<rect x="-500" y="-300" width="2024" height="1200" fill="url(#mvg)"/>`;
    return m;
  }
  /* 扶手椅：椅背在熊伯伯后面，坐垫和扶手在前面 */
  const chairBack = () => `<g transform="translate(700 520)"><ellipse cy="10" rx="110" ry="18" fill="url(#gsh)"/><path d="M-80 -40 Q-90 -190 0 -196 Q90 -190 80 -40z" fill="url(#rchair)" ${OL}/><path d="M-56 -60 Q-60 -170 0 -172 Q60 -170 56 -60" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 9" opacity=".8"/>${Y.heartP(0, -150, 3, '#fff')}</g>`;
  const chairFront = () => `<g transform="translate(700 520)"><path d="M-76 -10 Q-80 -54 -40 -58 H40 Q80 -54 76 -10 Q0 4 -76 -10z" fill="url(#rchair)" ${OL}/><path d="M-62 -40 Q0 -50 62 -40" stroke="#fff" stroke-width="3" opacity=".55" fill="none" stroke-linecap="round"/>
<path d="M-100 -4 Q-108 -80 -80 -92 Q-60 -96 -56 -76 V-10z" fill="url(#rchair)" ${OL}/><path d="M100 -4 Q108 -80 80 -92 Q60 -96 56 -76 V-10z" fill="url(#rchair)" ${OL}/><circle cx="-80" cy="-84" r="9" fill="#ffd6e2" ${OL}/><circle cx="80" cy="-84" r="9" fill="#ffd6e2" ${OL}/>
<path d="M-90 -4 v16 M90 -4 v16 M-50 0 v12 M50 0 v12" stroke="#a8693c" stroke-width="7" stroke-linecap="round"/></g>`;
  /* 会动的小东西：壁炉的火、水壶的热气、布谷钟、书架上的小猫灯 */
  const live = () => `<g data-o="shelf" style="cursor:pointer"><rect x="44" y="60" width="264" height="300" fill="transparent"/></g><g class="fire" data-o="fire" style="cursor:pointer"><circle cx="860" cy="360" r="70" fill="url(#rfire)" opacity=".8"/><g transform="translate(860 420)"><path class="fl1" d="M-30 0 Q-34 -40 -10 -62 Q-6 -36 4 -30 Q10 -58 28 -70 Q40 -30 30 0z" fill="#ffb347" stroke="${LINE}" stroke-width="1.6"/><path class="fl2" d="M-16 0 Q-18 -24 -4 -38 Q2 -20 8 -18 Q14 -34 20 -40 Q26 -18 18 0z" fill="#fff1a8"/></g><rect x="790" y="300" width="140" height="130" fill="transparent"/></g>
<g data-o="kettle" style="cursor:pointer"><g transform="translate(270 452)"><g class="steam">${[0, 1, 2].map(i => `<circle class="smk" cx="${-4 + i * 4}" cy="-30" r="5" fill="#fff" style="animation-delay:${-i * .9}s"/>`).join('')}</g><path d="M-20 0 Q-26 -26 0 -28 Q26 -26 20 0z" fill="#8fe0c8" ${OL}/><path d="M18 -16 Q34 -22 34 -34" stroke="${LINE}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M18 -16 Q34 -22 34 -34" stroke="#8fe0c8" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-12 -26 Q0 -40 12 -26" stroke="${LINE}" stroke-width="2" fill="#5fc4a4"/><circle cy="-36" r="4" fill="#ffd166" ${OL}/><path d="M-12 -14 Q-10 -22 -2 -24" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></g><rect x="236" y="400" width="80" height="60" fill="transparent"/></g>
<g data-o="clock" style="cursor:pointer"><g transform="translate(860 150)"><path d="M-36 0 V-44 L0 -72 L36 -44 V0z" fill="url(#gwood)" ${OL}/><path d="M-44 -40 L0 -80 L44 -40" stroke="${LINE}" stroke-width="2" fill="#ffb3c9" stroke-linejoin="round"/><circle cy="-22" r="18" fill="#fff8ec" ${OL}/><path d="M0 -22 V-34 M0 -22 L8 -18" stroke="${LINE}" stroke-width="2.2" stroke-linecap="round"/><rect x="-9" y="-62" width="18" height="14" rx="3" fill="#5a3240"/><g class="cuckoo"><g transform="translate(0 -56)">${birdHead()}</g></g><g class="pend"><path d="M0 0 V40" stroke="#c9861c" stroke-width="2"/><circle cy="44" r="7" fill="url(#gyel)" ${OL}/></g></g><rect x="816" y="68" width="88" height="140" fill="transparent"/></g>
<g data-o="cat" style="cursor:pointer"><g transform="translate(250 152)"><circle r="34" fill="url(#rglow)"/><path d="M-16 10 Q-18 -16 0 -16 Q18 -16 16 10z" fill="#fff3c4" ${OL}/><path d="M-14 -10 L-12 -26 L-4 -15z M14 -10 L12 -26 L4 -15z" fill="#fff3c4" ${OL}/><g class="ceye"><path d="M-7 -4 q2 -3 4 0 M3 -4 q2 -3 4 0" stroke="${LINE}" stroke-width="1.8" fill="none" stroke-linecap="round"/></g><ellipse cx="-9" cy="2" rx="3" ry="1.8" fill="#ffb3c9"/><ellipse cx="9" cy="2" rx="3" ry="1.8" fill="#ffb3c9"/></g><rect x="210" y="112" width="80" height="80" fill="transparent"/></g>`;
  const shelfBooks = () => {
    const tl = (S().tales || []).slice(Y.has('u3') ? -2 : -3), n0 = (S().tales || []).length - tl.length;
    const list = (Y.has('u3') ? [['hat', '#ffd166', hat(0, 6, .3, {})]] : []).concat(tl.map((t, i) => ['t' + (n0 + i), ['#8fe0c8', '#c9a8ff', '#ff9fb8'][(n0 + i) % 3], Y.sparkle(0, 2, .9, '#fff')]));
    let h = `<g transform="translate(145 486)"><ellipse cy="6" rx="78" ry="12" fill="url(#gsh)"/>`;
    list.forEach(([id, c, art], i) => { const x = -46 + i * 46; h += `<g class="sbk" data-book="${id}" style="cursor:pointer"><circle class="sbg" cx="${x}" cy="-44" r="30" fill="url(#rglow)"/><g transform="rotate(${(i - 1) * 6} ${x} -20)"><rect x="${x - 15}" y="-66" width="30" height="44" rx="4" fill="${c}" stroke="${LINE}" stroke-width="1.8"/><rect x="${x - 11}" y="-60" width="22" height="6" rx="2" fill="#fff" opacity=".75"/><g transform="translate(${x} -38)">${art}</g></g></g>`; });
    return h + `<path d="M-66 -28 H66 L60 4 H-60z" fill="url(#gwood)" ${OL}/><path d="M-62 -16 H62" stroke="#c48e60" stroke-width="2"/><rect x="-70" y="-32" width="140" height="8" rx="3" fill="#e9b47c" ${OL}/><g transform="translate(0 -13)"><g class="psign"><rect x="-32" y="-11" width="64" height="22" rx="7" fill="#fff6ea" ${OL}/><text y="5.5" text-anchor="middle" font-size="15" font-weight="700" fill="#a0603a">新书箱</text></g></g></g>`;
  };
  const drawRoomPeople = () => {
    svg.querySelector('.shb').innerHTML = shelfBooks();
    svg.querySelector('.rdg').innerHTML = Y.has('u3') && Y.reading ? Y.reading.board() : '';
    const H = Y.CH_H(100);
    bear.innerHTML = `<g transform="translate(650 ${470 - H + 10})">${Y.chara('bear', 100, { wear: { face: 'glasses' }, dl: '-.6s' })}</g><rect x="640" y="${470 - H}" width="120" height="${H}" fill="transparent"/>`;
    const w = 86, h2 = Y.CH_H(w);
    svg.querySelector('.meg').innerHTML = `<g transform="translate(${430 - w / 2} ${590 - h2})">${Y.me(w)}</g>`;
  };
  const bub = (k, x, y) => {
    root.querySelectorAll('.kbub').forEach(b => b.remove());
    const [sx, sy] = Y.toScreen(x, y);
    const b = Y.el('div', 'bub mbub kbub', Y.T(k)); b.style.left = sx + 'px'; b.style.top = sy + 'px'; root.appendChild(b); Y.clampBub(b);
    Y.say(k); setTimeout(() => b.remove(), 4200);
  };
  const OBJ = { shelf: ['st_shelf', 176, 210], fire: ['st_o_fire', 860, 300], kettle: ['st_o_kettle', 280, 400], clock: ['st_o_clock', 860, 70], cat: ['st_o_cat', 250, 110] };
  const tapObj = o => {
    const g = svg.querySelector(`[data-o="${o}"]`); g.classList.remove('poke'); void g.getBoundingClientRect(); g.classList.add('poke');
    Y.sfx(o === 'clock' ? 'ding' : 'tap'); const [k, x, y] = OBJ[o]; bub(k, x, y);
  };
  let bearN = 0;
  const free = () => {
    drawRoomPeople();
    tip.set(!Y.has('u3') ? 'st_way' : Y.reading && !Y.reading.any() ? 'st_rd' : 'st_back', true);
  };

  Y.scenes.story = {
    mood: 'home',
    async build(r) {
      root = r;
      svg = Y.newSvg(r, '故事屋里面：书架、壁炉、熊伯伯坐在扶手椅上');
      const bg = Y.bake(room(), -500, -300, 2024, 1200, RDEFS + KDEFS), cb = Y.bake(chairBack(), 580, 300, 240, 260, RDEFS), cf = Y.bake(chairFront(), 580, 400, 240, 150, RDEFS);
      svg.innerHTML = `<defs>${RDEFS}${KDEFS}</defs>${bg.tag}<g class="shb"></g>${live()}<g class="rdg"></g>${cb.tag}<g class="bearg" style="cursor:pointer"></g>${cf.tag}<g class="meg"></g>`;
      bear = svg.querySelector('.bearg');
      tip = Y.yeyeTip(r, 'story', null, { fold: true });
      veil = Y.el('div', 'bkv'); veil.hidden = true; r.appendChild(veil);
      bk = Y.el('div', 'bk'); bk.hidden = true;
      bk.innerHTML = `<div class="bk-l"></div><div class="bk-r"><div class="bk-notes"></div><div class="bk-tx"></div><div class="bk-ask" hidden></div><div class="bk-nav"></div></div><i class="leaf"></i><button class="bk-x" aria-label="合上书">✕</button>`;
      r.appendChild(bk);
      pic = bk.querySelector('.bk-l'); tx = bk.querySelector('.bk-tx'); ask = bk.querySelector('.bk-ask'); notes = bk.querySelector('.bk-notes'); nav = bk.querySelector('.bk-nav');
      Y.backBtn(r);
      bk.addEventListener('click', e => {
        e.stopPropagation();
        const t = e.target;
        if (t.closest('.bk-x')) { Y.sfx('tap'); closeBook(); if (mode === 'read') free(); return; }
        const gw = t.closest('.glow'); if (gw) { Y.story.jar(gw.dataset.j, gw); return; }
        const sp = t.closest('[data-s]'); if (sp) { tapSpot(sp.dataset.s); return; }
        if (t.closest('.bk-tx .rp')) { Y.say(phase === 'ended' ? ENDK[S().ste] : mode === 'again' && pg === PAGES.length ? ENDK[S().ste || 'hat'] : PAGES[pg].k); return; }
        const gc = t.closest('[data-g]'); if (gc && phase === 'guess') { pickGuess(+gc.dataset.g); return; }
        const ec = t.closest('[data-e]'); if (ec && phase === 'end') { pickEnd(ec.dataset.e); return; }
        const sw = t.closest('[data-sw]'); if (sw && phase === 'why') { const q = Q[PAGES[pg].q], s = q.spots.find(z => z.id === sw.dataset.sw); guess[PAGES[pg].q] = s.g; Y.sfx('tap'); render(); goodClue(s); return; }
        const nt = t.closest('.nt'); if (nt) { const i = +nt.dataset.n; Y.say(Q[i].a[guess[i]]); Y.toast(`猜想${i + 1}：${Y.T(Q[i].a[guess[i]])}`); return; }
        const b = t.closest('[data-v]'); if (!b) return;
        const v = b.dataset.v; Y.sfx('tap');
        if (v === 'look') { whyAsk(); Y.say('st_why'); return; }
        if (v === 'keep') { phase = 'done'; bk.classList.add('qdone'); setAsk(`<p class="say">${Y.T('st_keep')}</p>`); setNav('读下去 ▶', 'next'); say('st_keep'); drawNotes(); return; }
        if (v === 'next') { if (mode === 'again') againTurn(1); else turn(1); return; }
        if (v === 'prev') { againTurn(-1); return; }
        if (v === 'end') { askEnd(); return; }
        if (v === 'finish') { finish(); return; }
        if (v === 'close') { closeBook(); return; }
      });
      svg.addEventListener('click', e => {
        if (busy || !bk.hidden) return;
        if (e.target.closest('.rdb')) { Y.sfx('page'); Y.reading.open(); Y.onSheetClose = () => drawRoomPeople(); return; }
        const o = e.target.closest('[data-o]'); if (o) { tapObj(o.dataset.o); return; }
        const sb = e.target.closest('[data-book]'); if (sb) { Y.sfx('page'); const id = sb.dataset.book; if (id === 'hat') openBook('again'); else Y.tales.read(+id.slice(1)); return; }
        if (e.target.closest('.bearg')) {
          Y.sfx('tap');
          if (!Y.has('u3')) { Y.talk('bear', 'st_in', [['好呀，开始读', 'go'], ['等一会儿', 'no']]).then(v => { if (v === 'go') openBook('read'); }); return; }
          bub(['f_bear2', 'f_bear3', Y.has('u4') ? 'f_bear5' : 'f_bear4'][bearN++ % 3], 700, 300);
        }
      });
      await Promise.all([bg.ready, cb.ready, cf.ready]);
    },
    async enter() {
      busy = false; closeBook(); drawRoomPeople();
      root.querySelectorAll('.kbub').forEach(b => b.remove());
      if (Y.has('u3')) { free(); Y.say(Y.reading && !Y.reading.any() ? 'st_rd' : 'st_back'); return; }
      tip.set('st_way', true);
      const v = await Y.talk('bear', 'st_in', [['好呀，开始读', 'go'], ['先看看屋里', 'no']]);
      if (v === 'go') { openBook('read'); return; }
      free();
    },
    leave() { Y.hush(); closeBook(); }
  };
}
