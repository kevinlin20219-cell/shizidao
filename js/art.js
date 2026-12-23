'use strict';
/* 拾字岛 · 画法：角色、帮手页页、穿戴、景物小件。
   软萌画法：大脑袋小身子，深可可色细描边；渐变 + 高光 + 轮廓光 + 柔和投影。全部原创角色。 */
{
  const Y = window.Y;
  const LINE = Y.LINE = '#6b4650';

  /* 角色调色板：sp 是哪种小动物；亮面、本色、暗面、耳朵里；c1→c2 衣服，c3 衣服上的线 */
  const P = Y.P = {
    bun: { sp: 'bun', l: '#fff8fb', b: '#ffdbe7', d: '#f2a9c2', inn: '#ff9cbc', c1: '#fff8d2', c2: '#ffd36a', c3: '#f0b040', nm: '小兔' },
    sheep: { sp: 'sheep', l: '#fffdf9', b: '#fff3e2', d: '#ecd3b2', inn: '#ffc3d2', c1: '#e6fcf3', c2: '#93dcc0', c3: '#6fc7a6', nm: '小羊' },
    cat: { sp: 'cat', l: '#fff1d6', b: '#ffc684', d: '#ef9a4c', inn: '#ffb0c0', c1: '#ffffff', c2: '#e2e9f6', c3: '#a8d4f8', nm: '小猫' },
    dog: { sp: 'dog', l: '#ffe9c9', b: '#f8b46b', d: '#df8a3c', inn: '#ffbfa6', c1: '#cbe5ff', c2: '#7aaee6', c3: '#5f97d6', nm: '小狗' },
    duck: { sp: 'duck', l: '#fffef4', b: '#fff2bf', d: '#efd27a', inn: '#ffd0a0', c1: '#fff', c2: '#fff', c3: '#ffb0c4', nm: '嘎嘎婶' },
    bear: { sp: 'bear', l: '#f8dfc4', b: '#d9a77c', d: '#b07b52', inn: '#f6c8a6', c1: '#e6fcf3', c2: '#93dcc0', c3: '#58b892', nm: '熊伯伯' },
    squ: { sp: 'squ', l: '#ffe4c6', b: '#eaa56a', d: '#c97b40', inn: '#ffd3b4', c1: '#e6f7bd', c2: '#a3d27a', c3: '#7fb85a', nm: '松果' },
    owl: { sp: 'owl', l: '#f8f0ff', b: '#d6c4f2', d: '#a48dd2', inn: '#ffe7a8', c1: '#fffaf0', c2: '#f1e2cd', c3: '#e2c9ab', nm: '猫头鹰老师' },
    /* 大树学堂的同学 */
    doudou: { sp: 'dog', l: '#fffaf2', b: '#ffe9cf', d: '#e5c194', inn: '#ffc6b0', c1: '#fff1d6', c2: '#f6c37a', c3: '#d9a050', nm: '豆豆' },
    mili: { sp: 'cat', l: '#fafafd', b: '#dfe1ec', d: '#a9afc6', inn: '#ffc0cc', c1: '#fffbe6', c2: '#ffe08a', c3: '#f2a6bd', nm: '米粒' },
    mianmian: { sp: 'bun', l: '#fffdff', b: '#efe5ff', d: '#c6b2ec', inn: '#ffb8cf', c1: '#e9f6ff', c2: '#a9d5f7', c3: '#7fb6e8', nm: '棉棉' },
    tangdou: { sp: 'bear', l: '#fff2d6', b: '#f5c97f', d: '#d99f4c', inn: '#ffd9b0', c1: '#ffe3ec', c2: '#ffaac4', c3: '#e07a9c', nm: '糖豆' },
    yunduo: { sp: 'sheep', l: '#fffdfb', b: '#ffeef2', d: '#f0c6d2', inn: '#ffc3d2', c1: '#f3ecff', c2: '#c7b2f2', c3: '#a58fe0', nm: '云朵' },
    lizi: { sp: 'squ', l: '#ffe8d0', b: '#d9925a', d: '#b06a36', inn: '#ffd3b4', c1: '#fff3c4', c2: '#ffcf5e', c3: '#e0a43a', nm: '栗子' },
    /* 故事屋那本书里的农夫伯伯 */
    /* 第三章：观察草地的小画家、海边邮局的邮差 */
    shua: { sp: 'cat', l: '#fffaf3', b: '#f3e3d0', d: '#d6b896', inn: '#ffc0cc', c1: '#ffffff', c2: '#ffd6e2', c3: '#ff9fb8', nm: '刷刷' },
    lan: { sp: 'dog', l: '#fdfcff', b: '#e8eef8', d: '#b9c6dc', inn: '#ffc6b0', c1: '#d6ecff', c2: '#6fb2ee', c3: '#4a90d6', nm: '蓝蓝' },
    nong: { sp: 'dog', l: '#fff1dc', b: '#e9b98a', d: '#c98f5c', inn: '#ffc6a6', c1: '#d8ecff', c2: '#8fb8e8', c3: '#5f8fcf', nm: '农夫伯伯' },
    /* 春夏岛（下册）的居民 */
    xiaoman: { sp: 'bun', l: '#fbfff4', b: '#e3f3cf', d: '#aed08e', inn: '#ffc3d2', c1: '#fff3f7', c2: '#ffb9cf', c3: '#ee8fb0', nm: '小满' },
    baishu: { sp: 'owl', l: '#fffaf0', b: '#eadcc4', d: '#bfa27c', inn: '#ffe7a8', c1: '#eaf6e2', c2: '#a9cf95', c3: '#7fae6c', nm: '柏树爷爷' },
    denden: { sp: 'cat', l: '#fff6e6', b: '#f4cf9c', d: '#cf9a5c', inn: '#ffc0c6', c1: '#fff1c8', c2: '#ff9a8c', c3: '#dd6a66', nm: '灯灯' },
    paopao: { sp: 'duck', l: '#ffffff', b: '#e6f5fb', d: '#a9d0e4', inn: '#ffd0a0', c1: '#fff', c2: '#dff6ee', c3: '#7cc7b0', nm: '泡泡博士' },
    yuntuan: { sp: 'sheep', l: '#ffffff', b: '#f1ecff', d: '#c4b8ec', inn: '#ffc9dc', c1: '#eaf4ff', c2: '#b9d4fb', c3: '#8fb2ea', nm: '云团' },
    gulu: { sp: 'bear', l: '#eaf6ff', b: '#a9cbe6', d: '#6f9cc2', inn: '#ffd9c4', c1: '#fff3b8', c2: '#ffcf5a', c3: '#e8a838', nm: '咕噜船长' }
  };
  Y.PICKS = ['bun', 'sheep', 'cat', 'dog'];

  /* ───────── 共用渐变（页面里放一份，烘成图片的画面里也放一份） ───────── */
  let D = `<radialGradient id="gsh"><stop offset="0" stop-color="#5a3448" stop-opacity=".34"/><stop offset="1" stop-color="#5a3448" stop-opacity="0"/></radialGradient>
<radialGradient id="ghi"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="gwarm"><stop offset="0" stop-color="#fff1c9" stop-opacity=".85"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
<radialGradient id="gbl"><stop offset="0" stop-color="#ff7ea3" stop-opacity=".75"/><stop offset="1" stop-color="#ff7ea3" stop-opacity="0"/></radialGradient>
<linearGradient id="geye" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f2026"/><stop offset="1" stop-color="#6a4352"/></linearGradient>
<linearGradient id="gray" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<mask id="mrim" maskContentUnits="objectBoundingBox"><ellipse cx=".5" cy=".5" rx=".5" ry=".5" fill="#fff"/><ellipse cx=".42" cy=".38" rx=".5" ry=".5" fill="#000"/></mask>
<clipPath id="chd"><ellipse cx="60" cy="60" rx="50" ry="43"/></clipPath>
<linearGradient id="gband" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8dcff"/><stop offset="1" stop-color="#4d9fe8"/></linearGradient>
<linearGradient id="gbeak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd88a"/><stop offset="1" stop-color="#ff9a3c"/></linearGradient>
<linearGradient id="gstraw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2cc"/><stop offset="1" stop-color="#f0c374"/></linearGradient>
<linearGradient id="gpage" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#f8e2cf"/></linearGradient>
<linearGradient id="gsail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4e4ff"/><stop offset="1" stop-color="#7fb6ee"/></linearGradient>
<radialGradient id="f_wool" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#fff5e8"/><stop offset="1" stop-color="#e8d5bf"/></radialGradient>
<radialGradient id="gtree" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#d4f5a8"/><stop offset=".55" stop-color="#94d47c"/><stop offset="1" stop-color="#5ea95e"/></radialGradient>
<radialGradient id="gmaple" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffc6a6"/><stop offset=".5" stop-color="#ff8a6a"/><stop offset="1" stop-color="#dc544a"/></radialGradient>
<radialGradient id="gyel" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff3b4"/><stop offset=".5" stop-color="#ffd166"/><stop offset="1" stop-color="#eda241"/></radialGradient>
<radialGradient id="gcloud" cx=".42" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#e3ebf8"/></radialGradient>
<linearGradient id="gwood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4cba0"/><stop offset="1" stop-color="#c98d5e"/></linearGradient>
<linearGradient id="groofP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb8cb"/><stop offset="1" stop-color="#ee7a9c"/></linearGradient>
<linearGradient id="groofR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffbfb0"/><stop offset="1" stop-color="#ec6f6c"/></linearGradient>
<linearGradient id="groofG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9f0b0"/><stop offset="1" stop-color="#7fc27a"/></linearGradient>
<linearGradient id="gwall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fffbf3"/><stop offset="1" stop-color="#f4dfc9"/></linearGradient>
<radialGradient id="gwin" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#fff7cf"/><stop offset=".6" stop-color="#ffd47e"/><stop offset="1" stop-color="#ffaf5a"/></radialGradient>
<radialGradient id="gmush" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffb8b0"/><stop offset=".5" stop-color="#ff6f73"/><stop offset="1" stop-color="#d64a5b"/></radialGradient>
<linearGradient id="gleaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd27e"/><stop offset="1" stop-color="#ff8448"/></linearGradient>
<radialGradient id="mvg" cx=".5" cy=".5" r=".75"><stop offset=".62" stop-color="#6a2f52" stop-opacity="0"/><stop offset="1" stop-color="#6a2f52" stop-opacity=".24"/></radialGradient>
<radialGradient id="hsun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff8d8"/><stop offset=".4" stop-color="#ffe7a8" stop-opacity=".8"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></radialGradient>
<linearGradient id="hsB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d6efff"/><stop offset="1" stop-color="#5ea9ee"/></linearGradient>
<linearGradient id="hsR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd8d0"/><stop offset="1" stop-color="#f26b6b"/></linearGradient>
<radialGradient id="mck" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff0f6"/><stop offset=".55" stop-color="#ffc2da"/><stop offset="1" stop-color="#f293b8"/></radialGradient>
<linearGradient id="gpine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfeaa6"/><stop offset="1" stop-color="#4f9e6a"/></linearGradient>
<linearGradient id="gstone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf8f1"/><stop offset="1" stop-color="#dccfc0"/></linearGradient>
<linearGradient id="gvase" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c6daf6"/></linearGradient>
<radialGradient id="mrock" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fdfaf6"/><stop offset=".6" stop-color="#e1d7cc"/><stop offset="1" stop-color="#bcae9f"/></radialGradient>
<linearGradient id="gglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset=".5" stop-color="#e9f6ff" stop-opacity=".35"/><stop offset="1" stop-color="#ffffff" stop-opacity=".7"/></linearGradient>`;
  for (const k in P) {
    const c = P[k];
    D += `<radialGradient id="f_${k}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="${c.l}"/><stop offset=".55" stop-color="${c.b}"/><stop offset="1" stop-color="${c.d}"/></radialGradient>` +
      `<radialGradient id="i_${k}" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${c.inn}"/></radialGradient>` +
      `<linearGradient id="c_${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.c1}"/><stop offset="1" stop-color="${c.c2}"/></linearGradient>`;
  }
  Y.DEFS = D;
  Y.$('gdefs').innerHTML = D;

  const OL = Y.OL = `stroke="${LINE}" stroke-width="2" stroke-linejoin="round"`;
  /* 几个圆拼成一团，只描外轮廓（树冠、羊毛、灌木都用它） */
  const union = Y.union = (cs, fill, sw) => `<g fill="${LINE}">${cs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + sw}"/>`).join('')}</g><g fill="${fill}">${cs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  const heartP = Y.heartP = (x, y, s, col) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 4 C-6 0 -5 -5 -2 -4.6 Q0 -4.3 0 -2.4 Q0 -4.3 2 -4.6 C5 -5 6 0 0 4z" fill="${col}"/>`;
  const LEAF = Y.LEAF = s => `<g transform="scale(${s / 20})"><path d="M0 18 L0 29" stroke="#c9653a" stroke-width="3" stroke-linecap="round"/><path d="M0 -20 L5 -9 L14 -13 L11 -3 L20 0 L10 5 L13 13 L3 9 L0 20 L-3 9 L-13 13 L-10 5 L-20 0 L-11 -3 L-14 -13 L-5 -9Z" fill="url(#gleaf)" stroke="#e5703a" stroke-width="2.2" stroke-linejoin="round"/><path d="M0 -13 V15 M0 3 L-9 -5 M0 3 L9 -5" stroke="#fff3cf" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>`;
  const S1 = ` stroke="${LINE}" stroke-width="1.4" stroke-linejoin="round"`, S2 = ` stroke="${LINE}" stroke-width="2" stroke-linejoin="round"`;
  const starP = (x, y, s, fill) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -10 L3 -3.5 L10 -3 L4.6 1.6 L6.4 8.6 L0 4.8 L-6.4 8.6 L-4.6 1.6 L-10 -3 L-3 -3.5z" fill="${fill}"${S1}/>`;

  /* ───────── 穿戴：头上、脸上、脖子、手里 ───────── */
  const scarf = (col, dk, extra) => `<path d="M37 99 Q60 108 83 99 L85 109 Q60 119 35 109z" fill="${col}"${S1}/><path d="M43 106 L37 128 Q42 131 48 129 L53 108z" fill="${col}"${S1}/><path d="M38 127 l1 4 M42 129 l.5 4 M46 129 l0 4" stroke="${dk}" stroke-width="1.6" stroke-linecap="round"/><path d="M41 103 Q60 111 79 103" stroke="#fff" stroke-width="1.6" fill="none" opacity=".6"/>${extra || ''}`;
  const W = Y.WEAR = {
    leaf: { slot: 'head', nm: '枫叶发夹', art: () => `<g transform="translate(88 26) rotate(18)">${LEAF(12)}</g>` },
    bow: { slot: 'head', nm: '粉色蝴蝶结', art: () => `<g transform="translate(85 23) rotate(16)"><path d="M0 0 C-6 -11 -18 -9 -16 1 C-14 10 -6 7 0 0z" fill="#ff8fb3"${S1}/><path d="M0 0 C6 -11 18 -9 16 1 C14 10 6 7 0 0z" fill="#ff8fb3"${S1}/><path d="M-11 -3 q4 -2 7 1 M11 -3 q-4 -2 -7 1" stroke="#ffd0e0" stroke-width="1.5" fill="none"/><circle r="3.8" fill="#ff6f96"${S1}/><circle cx="-1" cy="-1.2" r="1" fill="#fff"/></g>` },
    redbow: { slot: 'head', nm: '红蝴蝶结', art: () => `<g transform="translate(85 23) rotate(16)"><path d="M0 0 C-6 -11 -18 -9 -16 1 C-14 10 -6 7 0 0z" fill="#ff5a6a"${S1}/><path d="M0 0 C6 -11 18 -9 16 1 C14 10 6 7 0 0z" fill="#ff5a6a"${S1}/><path d="M-11 -3 q4 -2 7 1 M11 -3 q-4 -2 -7 1" stroke="#ffc0c6" stroke-width="1.5" fill="none"/><circle r="3.8" fill="#e8384c"${S1}/></g>` },
    star: { slot: 'head', nm: '星星发夹', art: () => `<g transform="rotate(14 86 26)">${starP(86, 26, 1.05, 'url(#gyel)')}<circle cx="83.5" cy="23" r="1.4" fill="#fff"/></g><path d="M100 14 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2z" fill="#fff6b0"/>` },
    straw: { slot: 'head', nm: '草帽', art: () => `<ellipse cx="60" cy="31" rx="52" ry="10.5" fill="#f6d27c"${S2}/><path d="M33 31 Q33 2 60 1 Q87 2 87 31z" fill="#ffe29a"${S2}/><path d="M34 24 Q60 18 86 24 L87 31 Q60 25 33 31z" fill="#e0734f" stroke="${LINE}" stroke-width="1.4"/><path d="M42 9 Q60 3 78 9 M18 33 Q60 44 102 33" stroke="#d9a548" stroke-width="1.4" fill="none"/><path d="M40 12 Q48 5 58 5" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".7"/>` },
    cap: { slot: 'head', nm: '蓝帽子', art: () => `<path d="M27 37 Q27 4 60 3 Q93 4 93 37 Q60 28 27 37z" fill="#6fb2ee"${S2}/><path d="M57 33 Q90 27 111 37 Q102 46 70 41z" fill="#4a90d6"${S2}/><path d="M38 15 Q60 5 82 15" stroke="#fff" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/><path d="M60 4 V30" stroke="#4a90d6" stroke-width="1.4" opacity=".6"/><circle cx="60" cy="4" r="3.2" fill="#4a90d6"${S1}/>` },
    wreath: { slot: 'head', nm: '小花环', art: () => { let o = ''; for (let i = 0; i < 7; i++) { const a = (205 + i * 21.7) * Math.PI / 180, x = 60 + 49 * Math.cos(a), y = 58 + 42 * Math.sin(a), col = ['#ff9fbf', '#fff', '#ffd166', '#c9a8ff'][i % 4]; o += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><ellipse cx="-5" cy="3" rx="4" ry="2" fill="#8fd17a" transform="rotate(-30 -5 3)"/>${[0, 72, 144, 216, 288].map(d => `<circle cx="${(3.4 * Math.cos(d * Math.PI / 180)).toFixed(1)}" cy="${(3.4 * Math.sin(d * Math.PI / 180)).toFixed(1)}" r="2.7" fill="${col}" stroke="${LINE}" stroke-width=".8"/>`).join('')}<circle r="1.9" fill="#ffcf4a"/></g>`; } return o; } },
    detect: { slot: 'head', nm: '小侦探帽', art: () => `<path d="M26 35 Q27 2 60 1 Q93 2 94 35 Q60 27 26 35z" fill="#cfa77c"${S2}/><path d="M40 6 Q42 20 38 33 M60 2 V28 M80 6 Q78 20 82 33 M30 20 Q60 12 90 20" stroke="#9e774f" stroke-width="1.5" fill="none" opacity=".8"/><path d="M38 31 Q60 41 82 31 Q74 42 60 43 Q46 42 38 31z" fill="#b88d63"${S1}/><path d="M52 2 q8 -7 16 0" stroke="#9e774f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M36 14 Q48 6 60 6" stroke="#fff" stroke-width="2.4" fill="none" opacity=".45" stroke-linecap="round"/>` },
    glasses: { slot: 'face', nm: '圆眼镜', art: () => `<g fill="#fff" fill-opacity=".16" stroke="#6a4a5a" stroke-width="2.4"><circle cx="44" cy="65" r="10.5"/><circle cx="76" cy="65" r="10.5"/></g><path d="M54.5 63 q5.5 -3.5 11 0 M33.6 62 L19 58 M86.4 62 L101 58" stroke="#6a4a5a" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M37 60 q3 -3 7 -3 M69 60 q3 -3 7 -3" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".9"/>` },
    scarf: { slot: 'neck', nm: '红围巾', art: () => scarf('#ff6b6b', '#c94545', `<path d="M45 112 l6 1 M44 118 l6 1" stroke="#fff" stroke-width="1.6" opacity=".6"/>`) },
    maple: { slot: 'neck', nm: '枫叶围巾', art: () => scarf('#ffa060', '#d9703a', `<g transform="translate(70 107) scale(.32)">${LEAF(20)}</g><g transform="translate(44 116) scale(.26)">${LEAF(20)}</g>`) },
    shell: { slot: 'neck', nm: '贝壳项链', art: () => `<path d="M41 101 Q60 114 79 101" stroke="#fff" stroke-width="2.4" fill="none"/><path d="M41 101 Q60 114 79 101" stroke="${LINE}" stroke-width=".8" fill="none" opacity=".4"/>${[[46, 106, '#ffd6e2'], [52, 109, '#bfe6ff'], [68, 109, '#fff3b0'], [74, 106, '#d8f5c4']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="${c}"${S1}/>`).join('')}<g transform="translate(60 113)"><path d="M0 7 L-8 -1 Q0 -10 8 -1z" fill="#ffe1ea"${S1}/><path d="M0 7 L-3.5 -5 M0 7 V-7 M0 7 L3.5 -5" stroke="#f0a8bd" stroke-width="1"/></g>` },
    bowtie: { slot: 'neck', nm: '蓝领结', art: () => `<path d="M60 104 l-9 -5 q-2 5 0 10z M60 104 l9 -5 q2 5 0 10z" fill="#6fb2ee"${S1}/><circle cx="60" cy="104" r="2.4" fill="#4a90d6"${S1}/>` },
    ball: { slot: 'hand', nm: '足球', art: (r) => { const [x, y] = r ? [97, 80] : [93, 121]; return `<g transform="translate(${x} ${y})"><circle r="10.5" fill="#fff"${S2}/><path d="M0 -4 l3.8 2.8 -1.5 4.4 h-4.6 l-1.5 -4.4z" fill="#5a4450"/><path d="M0 -4 V-10 M3.8 -1.2 L9.6 -3 M2.3 3.2 L6 8 M-2.3 3.2 L-6 8 M-3.8 -1.2 L-9.6 -3" stroke="#5a4450" stroke-width="1.2"/><ellipse cx="-3.5" cy="-5.5" rx="3" ry="1.8" fill="#fff" opacity=".9"/></g>`; } },
    book: { slot: 'hand', nm: '小书', art: (r) => { const [x, y] = r ? [96, 82] : [93, 120]; return `<g transform="translate(${x} ${y}) rotate(-12)"><rect x="-10" y="-12" width="20" height="24" rx="3" fill="#8fc8f5"${S2}/><rect x="-7" y="-9" width="13" height="18" rx="1.5" fill="#fffaf0" opacity=".9"/><path d="M-4 -4 h8 M-4 0 h8 M-4 4 h5" stroke="#c7b8a8" stroke-width="1.2"/><rect x="-10" y="-12" width="4" height="24" rx="2" fill="#5fa2de"/></g>`; } },
    brush: { slot: 'hand', nm: '画笔', art: () => `<path d="M88 128 L103 100" stroke="#c98d5e" stroke-width="4" stroke-linecap="round"/><path d="M103 100 l3 -7 l-1 9z" fill="#ff7fa3"${S1}/><circle cx="104.5" cy="95" r="3" fill="#ff7fa3"/>` },
    wand: { slot: 'hand', nm: '魔法棒', art: (r) => { const [x0, y0, x1, y1] = r ? [92, 84, 100, 62] : [88, 128, 102, 100]; return `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="#fff" stroke-width="4.6" stroke-linecap="round"/><path d="M${x0} ${y0} L${x1} ${y1}" stroke="#c9a8ff" stroke-width="2.2" stroke-linecap="round"/>${starP(x1, y1 - 4, .95, 'url(#gyel)')}<path d="M${x1 + 10} ${y1 - 14} l1 2.4 2.4 1 -2.4 1 -1 2.4 -1 -2.4 -2.4 -1 2.4 -1z M${x1 - 9} ${y1 - 12} l.8 2 2 .8 -2 .8 -.8 2 -.8 -2 -2 -.8 2 -.8z" fill="#fff6b0"/>`; } },
    beret: { slot: 'head', nm: '画家帽', art: () => `<g transform="rotate(-10 60 20)"><ellipse cx="60" cy="20" rx="35" ry="12.5" fill="#ff8fab"${S2}/><ellipse cx="52" cy="15" rx="16" ry="4" fill="#ffc2d2"/><path d="M60 8 q1 -7 7 -6" stroke="${LINE}" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>` },
    loupe: { slot: 'hand', nm: '放大镜', art: (r) => { const [x, y] = r ? [97, 78] : [95, 118]; return `<g transform="translate(${x} ${y}) rotate(-30)"><rect x="-2.8" y="9" width="5.6" height="16" rx="2.8" fill="#c98d5e"${S1}/><circle r="11" fill="#d8f2ff" fill-opacity=".75"/><circle r="11" fill="none" stroke="#ff9fb8" stroke-width="4.4"/><circle r="13.2" fill="none" stroke="${LINE}" stroke-width="1.2"/><circle r="8.8" fill="none" stroke="${LINE}" stroke-width="1" opacity=".5"/><path d="M-5 -3 q2 -4 6 -5" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>`; } },
    stamp: { slot: 'neck', nm: '邮票胸针', art: () => `<path d="M41 101 Q60 112 79 101" stroke="#6fb2ee" stroke-width="2.6" fill="none"/><g transform="translate(60 114) rotate(-6)"><rect x="-9" y="-10" width="18" height="20" rx="1.5" fill="#fff" stroke="#e8a3b6" stroke-width="1.8" stroke-dasharray="2.2 1.4"/><rect x="-5.5" y="-6.5" width="11" height="12" rx="1" fill="#d6ecff"/><circle cx="2" cy="-3" r="2.2" fill="#ffd166"/><path d="M-5.5 5.5 l4 -6 l3 4 l2 -2 l2 4z" fill="#7cc58a"/></g>` },
    /* 下册（春夏岛）的八样奖励 */
    peach: { slot: 'head', nm: '桃花发夹', art: () => `<g transform="translate(87 26)">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-7" rx="5" ry="6.4" fill="#ffc4d8"${S1} transform="rotate(${a})"/>`).join('')}<circle r="3.6" fill="#ffe27e"${S1}/></g>` },
    acorn: { slot: 'neck', nm: '松果胸针', art: () => `<g transform="translate(60 109)"><path d="M-8 -2 Q-8 11 0 13 Q8 11 8 -2z" fill="#d99a5c"${S1}/><path d="M-10 -2 Q-8 -10 0 -10 Q8 -10 10 -2z" fill="#8f6248"${S1}/><path d="M0 -10 v-4" stroke="#8f6248" stroke-width="2.4"/></g>` },
    knot: { slot: 'neck', nm: '红绳结', art: () => `<path d="M41 101 Q60 112 79 101" stroke="#e0484e" stroke-width="3" fill="none"/><g transform="translate(60 113)"><rect x="-7" y="-7" width="14" height="14" rx="2.4" fill="#f0605e"${S1} transform="rotate(45)"/><path d="M-5 0 H5 M0 -5 V5" stroke="#ffd98a" stroke-width="1.6"/><path d="M-2 9 V20 M2 9 V20" stroke="#e0484e" stroke-width="2"/></g>` },
    goggle: { slot: 'face', nm: '实验眼镜', art: () => `<g fill="#bfeee6" fill-opacity=".4" stroke="#4fae98" stroke-width="3"><rect x="31" y="55" width="25" height="20" rx="8"/><rect x="64" y="55" width="25" height="20" rx="8"/></g><path d="M56 63 h8" stroke="#4fae98" stroke-width="3"/><path d="M36 60 l5 -2" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>` },
    cloudp: { slot: 'head', nm: '云朵帽', art: () => `<g${S2}><circle cx="40" cy="24" r="13" fill="#fff"/><circle cx="80" cy="24" r="13" fill="#fff"/><circle cx="60" cy="15" r="17" fill="#fff"/></g><path d="M32 26 Q60 38 88 26 Q84 14 60 12 Q36 14 32 26z" fill="#fff"/><path d="M50 9 q5 -5 11 -3" stroke="#d8e4fa" stroke-width="3" fill="none" stroke-linecap="round"/>` },
    kite: { slot: 'hand', nm: '小风筝', art: () => `<path d="M92 126 Q104 104 100 78" stroke="#a8744c" stroke-width="1.6" fill="none"/><g transform="translate(101 62) rotate(12)"><path d="M0 -18 L13 0 L0 20 L-13 0z" fill="#ff9a8c"${S1}/><path d="M0 -18 V20 M-13 0 H13" stroke="#fff" stroke-width="1.8"/><path d="M0 20 q5 6 0 11 q-5 5 0 9" stroke="#ffd166" stroke-width="2.6" fill="none"/></g>` },
    snork: { slot: 'head', nm: '船长帽', art: () => `<path d="M28 30 Q24 8 60 6 Q96 8 92 30 Q60 22 28 30z" fill="#fff"${S2}/><path d="M28 30 Q60 21 92 30 L91 38 Q60 29 29 38z" fill="#4a90d6"${S2}/><path d="M60 13 v9 M56 16 h8 M55 20 q5 5 10 0" stroke="#e8a838" stroke-width="2.2" fill="none" stroke-linecap="round"/>` },
    drum: { slot: 'hand', nm: '拨浪鼓', art: () => `<path d="M92 130 L98 108" stroke="#c98d5e" stroke-width="4.5" stroke-linecap="round"/><circle cx="101" cy="98" r="12" fill="#f0605e"${S2}/><circle cx="101" cy="98" r="8" fill="#fff6e4"${S1}/><circle cx="87" cy="102" r="3" fill="#ffd166"${S1}/><circle cx="115" cy="96" r="3" fill="#ffd166"${S1}/>` },
    lantern: { slot: 'hand', nm: '小灯笼', art: () => `<path d="M88 126 Q96 112 100 116" stroke="#a8744c" stroke-width="2.2" fill="none"/><circle cx="101" cy="132" r="15" fill="url(#gwarm)"/><ellipse cx="101" cy="132" rx="9" ry="10" fill="#ff9f7a"${S1}/><path d="M101 122 V142 M95 124 Q93 132 95 140 M107 124 Q109 132 107 140" stroke="#e0704f" stroke-width="1.1" fill="none"/><rect x="96.5" y="120" width="9" height="3" rx="1.2" fill="#ffd166"${S1}/><ellipse cx="98" cy="128" rx="2.2" ry="3.6" fill="#fff" opacity=".6"/>` }
  };

  /* ───────── 角色 ───────── */
  function chara(k, w, o) {
    o = o || {};
    const c = P[k] || P.bun, sp = c.sp, F = `url(#f_${k})`, I = `url(#i_${k})`, C = `url(#c_${k})`, L = LINE, wear = o.wear || {}, up = o.pose === 'raise', pt = o.pose === 'point';
    const S = ` stroke="${L}" stroke-width="2.3" stroke-linejoin="round"`;
    let back = '', ears = '', over = '', mz = '', nose = '', cloth = '', under = '', side = '', lash = '', foot = F, bodyF = F, slv = F, cuff = '';
    let bodyD = 'M40 134 Q35 104 60 102 Q85 104 80 134 Q60 142 40 134z';
    const mw = `<path d="M55.5 78.5 q2.25 3 4.5 0 q2.25 3 4.5 0" stroke="${L}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    const fluff = (arr, fill) => union(arr, fill, 1.3) + arr.map(([x, y, r]) => `<circle cx="${(x - r * .35).toFixed(1)}" cy="${(y - r * .4).toFixed(1)}" r="${(r * .32).toFixed(1)}" fill="#fff" opacity=".75"/>`).join('');
    const btn = (x, y, col) => `<circle cx="${x}" cy="${y}" r="2.3" fill="${col}"${S1}/><circle cx="${x - .7}" cy="${y - .7}" r=".7" fill="#fff"/>`;
    const lace = (x0, x1, y0, dip, st) => { let r = ''; for (let x = x0; x <= x1 + .1; x += st) { const t = (x - x0) / (x1 - x0); r += `<circle cx="${x.toFixed(1)}" cy="${(y0 + 4 * dip * t * (1 - t)).toFixed(1)}" r="2.5" fill="#fff"${S1}/>`; } return r; };
    const overall = (fill, seam) => `<path d="M40.5 120 H79.5 Q82 128 80 134 Q60 142 40 134 Q38 128 40.5 120z" fill="${fill}"${S1}/><path d="M48 108 Q60 106 72 108 V121 H48z" fill="${fill}"${S1}/><path d="M48.5 109 L44 104 M71.5 109 L76 104" stroke="${seam}" stroke-width="3.5" stroke-linecap="round"/>` + btn(50.5, 111.5, '#ffd166') + btn(69.5, 111.5, '#ffd166') + `<rect x="54.5" y="112" width="11" height="7" rx="2" fill="none" stroke="${seam}" stroke-width="1" stroke-dasharray="1.6 1.4"/><path d="M60 123 V138" stroke="${seam}" stroke-width="1" stroke-dasharray="1.6 1.4"/>`;
    if (sp === 'bun') {
      const er = (cx, a) => `<g transform="rotate(${a} ${cx} 0)"><ellipse cx="${cx}" cy="0" rx="12.5" ry="31" fill="${F}"${S}/><ellipse cx="${cx}" cy="4" rx="5.8" ry="21" fill="${I}"/><path d="M${cx - 7.5} -17 Q${cx - 10} 0 ${cx - 6.5} 15" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".7"/></g>`;
      ears = `<g class="earL">${er(42, -9)}</g><g class="earR">${er(79, 13)}</g>`;
      back = `<circle cx="85" cy="127" r="7.5" fill="#fffafc"${S}/><circle cx="83" cy="124.5" r="2.6" fill="#fff"/>`;
      nose = `<ellipse cx="60" cy="73.5" rx="3.4" ry="2.5" fill="#f06d98"/><ellipse cx="59" cy="72.7" rx="1.2" ry=".7" fill="#fff" opacity=".85"/>` + mw;
      lash = `<path d="M38.6 61.5 l-3.6 -2.2 M38.4 65 l-4 -.3 M81.4 61.5 l3.6 -2.2 M81.6 65 l4 -.3" stroke="${L}" stroke-width="1.6" stroke-linecap="round"/>`;
      bodyD = 'M36 135 Q39 116 46 105 Q60 101 74 105 Q81 116 84 135 Q60 144 36 135z'; bodyF = C;
      under = lace(37, 83, 135, 4.5, 4.6);
      cloth = [[45, 126], [55, 120], [65, 127], [75, 122], [51, 134], [69, 134], [60, 132]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff" opacity=".9"/>`).join('') +
        `<path d="M60 105 Q50 102.5 44.5 107 Q45 115.5 55 114 Q59.5 112 60 105z" fill="#fff"${S1}/><path d="M60 105 Q70 102.5 75.5 107 Q75 115.5 65 114 Q60.5 112 60 105z" fill="#fff"${S1}/>` +
        `<path d="M60 110 l-6 -3.6 q-1.6 3.6 0 7.2z M60 110 l6 -3.6 q1.6 3.6 0 7.2z" fill="#ff8fab"${S1}/><circle cx="60" cy="110" r="2" fill="#ff6f96"${S1}/>`;
      over = `<path d="M55 18.5 q1 -8 7.5 -6.5 q-3.5 2 -2 6.8" fill="${c.b}"${S1}/>`;
    } else if (sp === 'sheep') {
      ears = `<g class="earL"><ellipse cx="13" cy="58" rx="15" ry="8" transform="rotate(-22 13 58)" fill="${F}"${S}/><ellipse cx="14" cy="58" rx="8.5" ry="3.8" transform="rotate(-22 14 58)" fill="${I}"/></g><g class="earR"><ellipse cx="107" cy="58" rx="15" ry="8" transform="rotate(22 107 58)" fill="${F}"${S}/><ellipse cx="106" cy="58" rx="8.5" ry="3.8" transform="rotate(22 106 58)" fill="${I}"/></g>`;
      over = fluff([[34, 30, 12], [47, 20, 13], [62, 16, 14], [77, 20, 13], [88, 31, 11], [61, 31, 11]], 'url(#f_wool)');
      back = fluff([[86, 126, 6.5], [90, 119, 5]], 'url(#f_wool)');
      nose = `<ellipse cx="60" cy="73.5" rx="3" ry="2.2" fill="#e88aa0"/>` + mw;
      bodyF = slv = C; cuff = c.c1;
      let rib = ''; for (let x = 44; x <= 76; x += 4) { const t = (x - 40) / 40, yb = 134 + 16 * t * (1 - t); rib += `M${x} ${(yb - 6).toFixed(1)} V${(yb - 1.5).toFixed(1)} `; }
      cloth = `<path d="M41.5 128.5 Q60 135.5 78.5 128.5" stroke="${c.c3}" stroke-width="1.4" fill="none"/><path d="${rib}" stroke="${c.c3}" stroke-width="1.3" opacity=".8"/><path d="M60 110 l-3 4 3 4 -3 4 3 4" stroke="${c.c3}" stroke-width="1.6" fill="none" stroke-linejoin="round"/><path d="M52 109 v18 M68 109 v18" stroke="#fff" stroke-width="1.4" opacity=".5"/>` +
        `<rect x="45" y="100" width="30" height="9" rx="4.5" fill="${c.c1}"${S1}/><path d="M50 101.5 v6 M55 101.5 v6 M60 101.5 v6 M65 101.5 v6 M70 101.5 v6" stroke="${c.c3}" stroke-width="1.2" opacity=".6"/>` + heartP(71, 117, 1.1, '#ff9fb8');
    } else if (sp === 'cat') {
      ears = `<g class="earL"><path d="M16 46 Q10 6 28 -1 Q42 6 53 23z" fill="${F}"${S}/><path d="M24 36 Q21 13 29 9 Q38 14 44 23z" fill="${I}"/><path d="M29 24 l3 7 M34 20 l2 8" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".85"/></g><g class="earR"><path d="M104 46 Q110 6 92 -1 Q78 6 67 23z" fill="${F}"${S}/><path d="M96 36 Q99 13 91 9 Q82 14 76 23z" fill="${I}"/><path d="M91 24 l-3 7 M86 20 l-2 8" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".85"/></g>`;
      side = `<path d="M16 62 L3 69.5 L16 77z" fill="${F}"${S}/><path d="M104 62 L117 69.5 L104 77z" fill="${F}"${S}/>`;
      const TP = 'M78 131 Q104 134 106 113 Q107 99 97 96';
      back = `<path d="${TP}" stroke="${L}" stroke-width="12.6" fill="none" stroke-linecap="round"/><path d="${TP}" stroke="${c.b}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="${TP}" stroke="${c.d}" stroke-width="8" fill="none" stroke-dasharray="3.5 7"/><path d="M85 128 Q100 128 101 113" stroke="#fff" stroke-width="2" fill="none" opacity=".55" stroke-linecap="round"/>`;
      mz = `<ellipse cx="60" cy="81" rx="20" ry="13" fill="#fffaf0"/><path d="M51 23 l3 10 M60 20 v11 M69 23 l-3 10" stroke="${c.d}" stroke-width="4" stroke-linecap="round"/><path d="M12 58 h11 M13 67 h9 M108 58 h-11 M107 67 h-9" stroke="${c.d}" stroke-width="3.6" stroke-linecap="round"/>`;
      nose = `<path d="M56 72.5 h8 l-4 4.5z" fill="#ff8fab" stroke="${L}" stroke-width="1.2" stroke-linejoin="round"/><path d="M60 77 q-2.5 4.5 -6.5 2.5 M60 77 q2.5 4.5 6.5 2.5" stroke="${L}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M38 79 h-14 M39 85 l-13 3 M82 79 h14 M81 85 l13 3" stroke="#c9a07a" stroke-width="1.6" stroke-linecap="round"/>`;
      bodyF = slv = C; cuff = c.c3;
      cloth = `<path d="M38 105 Q60 99 82 105 L86 116 Q73 113 60 125 Q47 113 34 116z" fill="url(#gsail)"${S1}/><path d="M37 111 Q48 110.5 60 120.5 Q72 110.5 83 111" stroke="#fff" stroke-width="1.6" fill="none"/>` +
        `<path d="M58 118 l-3 8 M62 118 l3 8" stroke="#ff8fab" stroke-width="3.2" stroke-linecap="round"/><path d="M60 116 l-8 -5 q-2 5 0 10z M60 116 l8 -5 q2 5 0 10z" fill="#ff9fb8"${S1}/><circle cx="60" cy="116" r="2.4" fill="#ff6f96"${S1}/>`;
    } else if (sp === 'dog') {
      ears = `<g class="earL"><path d="M22 46 Q4 8 25 -6 Q43 4 51 26z" fill="${F}"${S}/><path d="M28 36 Q17 11 27 3 Q39 11 43 26z" fill="${I}"/></g><g class="earR"><path d="M98 46 Q116 8 95 -6 Q77 4 69 26z" fill="${F}"${S}/><path d="M92 36 Q103 11 93 3 Q81 11 77 26z" fill="${I}"/></g>`;
      back = `<ellipse cx="87" cy="123" rx="7" ry="9.5" transform="rotate(35 87 123)" fill="${F}"${S}/><ellipse cx="89.5" cy="119.5" rx="3" ry="4.2" transform="rotate(35 89.5 119.5)" fill="#fffaf0"/>`;
      mz = `<path d="M60 22 Q54 40 52 55 Q36 63 37 81 Q44 100 60 101 Q76 100 83 81 Q84 63 68 55 Q66 40 60 22z" fill="#fffaf0"/>`;
      nose = `<ellipse cx="60" cy="73.5" rx="5.6" ry="4" fill="#3d2a33"/><ellipse cx="58.4" cy="72.2" rx="2" ry="1.2" fill="#fff" opacity=".8"/><path d="M54 80 q3 3.5 6 0 q3 3.5 6 0" stroke="${L}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M57.5 82 q2.5 6.5 5 0z" fill="#ff7f9a"/>`;
      cloth = `<ellipse cx="60" cy="108" rx="12" ry="5" fill="#fffaf0"/>` + overall(C, c.c3);
    } else if (sp === 'duck') {
      nose = `<path d="M48 73 Q60 65 72 73 Q71 81 60 83 Q49 81 48 73z" fill="url(#gbeak)"${S}/><path d="M50 75 Q60 79 70 75" stroke="#e0883a" stroke-width="1.6" fill="none"/><ellipse cx="55" cy="70.5" rx="4" ry="1.5" fill="#fff" opacity=".7"/>`;
      lash = `<path d="M38.6 61.5 l-3.6 -2.2 M81.4 61.5 l3.6 -2.2" stroke="${L}" stroke-width="1.6" stroke-linecap="round"/>`;
      over = `<ellipse cx="60" cy="26" rx="44" ry="10" fill="url(#gstraw)"${S}/><path d="M35 26 Q35 0 60 -1 Q85 0 85 26z" fill="url(#gstraw)"${S}/><path d="M40 10 Q60 6 80 10 M37 18 Q60 13 83 18" stroke="#e3b46a" stroke-width="1.2" fill="none" stroke-dasharray="2 2"/><path d="M36 19 Q60 25 84 19 L84 25 Q60 31 36 25z" fill="#ff8fab"/><g transform="translate(82 21)">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="3.4" ry="5.4" transform="rotate(${a}) translate(0 -4.6)" fill="#fff"${S1}/>`).join('')}<circle r="2.8" fill="#ffd166"/></g><ellipse cx="48" cy="8" rx="8" ry="4" fill="#fff" opacity=".6" transform="rotate(-20 48 8)"/>`;
      foot = 'url(#gbeak)';
      back = `<path d="M79 126 q13 -3 13 -13 q-6 5 -13 3z" fill="${F}"${S}/>`;
      cloth = `<path d="M46 109 L50.5 103 M74 109 L69.5 103" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` + lace(44, 76, 130, 3.5, 4) +
        `<path d="M44 108 Q60 113 76 108 L77 130 Q60 137 43 130z" fill="#fff"${S1}/><path d="M54 118 h12 v5 q0 4 -6 4 q-6 0 -6 -4z" fill="#fff" stroke="#ffb0c4" stroke-width="1.4"/>` + heartP(60, 122.5, .9, '#ff9fb8');
    } else if (sp === 'bear') {
      ears = `<circle cx="22" cy="28" r="15" fill="${F}"${S}/><circle cx="22" cy="29" r="7.5" fill="${I}"/><circle cx="98" cy="28" r="15" fill="${F}"${S}/><circle cx="98" cy="29" r="7.5" fill="${I}"/><path d="M13 22 q2 -6 8 -7 M107 22 q-2 -6 -8 -7" stroke="#fff" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/>`;
      mz = `<ellipse cx="60" cy="80" rx="18" ry="13" fill="#f8e6cf"/>`;
      nose = `<ellipse cx="60" cy="73.5" rx="6" ry="4.3" fill="#5a3a2c"/><ellipse cx="58.2" cy="72.2" rx="2" ry="1.2" fill="#fff" opacity=".7"/><path d="M60 77.5 V80.5 M55 82 q5 4 10 0" stroke="${L}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
      cloth = overall(C, c.c3) + `<rect x="66" y="125" width="8" height="7" rx="1.5" fill="#ffd6e2" stroke="#e88aa0" stroke-width="1" stroke-dasharray="1.5 1.2"/>`;
    } else if (sp === 'squ') {
      back = `<path d="M82 136 Q122 126 116 74 Q110 34 84 40 Q100 58 98 84 Q96 108 80 122z" fill="${F}"${S}/><path d="M92 120 Q114 108 110 76 Q106 54 94 48" stroke="${c.l}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>`;
      ears = `<path d="M26 42 Q24 14 36 8 Q44 20 48 32z" fill="${F}"${S}/><path d="M94 42 Q96 14 84 8 Q76 20 72 32z" fill="${F}"${S}/><path d="M36 8 l-2 -7 M84 8 l2 -7" stroke="${c.d}" stroke-width="4" stroke-linecap="round"/>`;
      side = `<path d="M15 66 L6 71 L15 76z" fill="${F}"${S}/><path d="M105 66 L114 71 L105 76z" fill="${F}"${S}/>`;
      mz = `<ellipse cx="60" cy="81" rx="19" ry="12" fill="#fff6ea"/>`;
      nose = `<ellipse cx="60" cy="73.5" rx="4" ry="3" fill="#7a4a3a"/>` + mw;
      cloth = `<path d="M41 106 Q49 103 56 107 L57 133 Q48 136 41 133 Q38 120 41 106z" fill="${C}"${S1}/><path d="M79 106 Q71 103 64 107 L63 133 Q72 136 79 133 Q82 120 79 106z" fill="${C}"${S1}/>` + btn(53.5, 115, '#fff6d6') + btn(53.5, 125, '#fff6d6') +
        `<ellipse cx="70" cy="121" rx="3.4" ry="4" fill="#d99a66"${S1}/><path d="M66 118.5 q4 -4.5 8 0z" fill="#8a5a3a"${S1}/>`;
    } else if (sp === 'owl') {
      ears = `<path d="M24 36 Q12 4 33 10 Q41 20 44 29z" fill="${F}"${S}/><path d="M96 36 Q108 4 87 10 Q79 20 76 29z" fill="${F}"${S}/><path d="M27 26 q2 -9 8 -12 M93 26 q-2 -9 -8 -12" stroke="#fff" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/>`;
      mz = `<ellipse cx="44" cy="65" rx="17" ry="16" fill="#fffaf2"/><ellipse cx="76" cy="65" rx="17" ry="16" fill="#fffaf2"/><path d="M28 47 Q44 41 58 55 M92 47 Q76 41 62 55" stroke="${c.d}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
      nose = `<path d="M54.5 71 Q60 66.5 65.5 71 L60 81z" fill="url(#gbeak)"${S1}/><ellipse cx="58" cy="70.5" rx="2" ry="1" fill="#fff" opacity=".8"/>`;
      foot = 'url(#gbeak)';
      let sc = ''; [[112, [50, 56, 62, 68]], [119, [47, 53, 59, 65, 71]], [126, [50, 56, 62, 68]]].forEach(([y, xs]) => xs.forEach(x => sc += `<path d="M${x - 3} ${y} q3 3.6 6 0" stroke="${c.c3}" stroke-width="1.3" fill="none"/>`));
      cloth = `<path d="M46 106 Q60 101 74 106 Q79 121 74 135 Q60 140 46 135 Q41 121 46 106z" fill="${C}"${S1}/>` + sc;
    }
    /* 穿戴 */
    const wr = s => { const it = W[wear[s]]; return it && it.slot === s ? it.art(up) : ''; };
    const paw = (x, y) => `<circle cx="${x}" cy="${y}" r="5.4" fill="${F}"${S}/><ellipse cx="${x - 1.2}" cy="${y - 1.6}" rx="2.2" ry="1.4" fill="#fff" opacity=".6"/>`;
    const arm = (x, a) => { const cx = x + (a > 0 ? -2.6 : 2.6); return `<ellipse cx="${x}" cy="117" rx="6.6" ry="9" transform="rotate(${a} ${x} 117)" fill="${slv}"${S}/>` + (cuff ? `<ellipse cx="${cx}" cy="122.8" rx="6" ry="2.6" transform="rotate(${a} ${cx} 122.8)" fill="${cuff}"${S1}/>` : ''); };
    const armUp = `<path d="M84 104 Q108 84 113 36" stroke="${L}" stroke-width="15.6" fill="none" stroke-linecap="round"/><path d="M84 104 Q108 84 113 36" stroke="${slv}" stroke-width="11" fill="none" stroke-linecap="round"/>` + (cuff ? `<ellipse cx="112.6" cy="40" rx="6.4" ry="2.6" transform="rotate(-6 112.6 40)" fill="${cuff}"${S1}/>` : '') + paw(113.4, 30);
    const armPt = `<path d="M82 106 Q100 104 116 92" stroke="${L}" stroke-width="15.6" fill="none" stroke-linecap="round"/><path d="M82 106 Q100 104 116 92" stroke="${slv}" stroke-width="11" fill="none" stroke-linecap="round"/>` + (cuff ? `<ellipse cx="112" cy="95" rx="2.6" ry="6.2" transform="rotate(-38 112 95)" fill="${cuff}"${S1}/>` : '') + `<path d="M120 88 L130 82" stroke="${L}" stroke-width="9.2" stroke-linecap="round"/><path d="M120 88 L130 82" stroke="${F}" stroke-width="5.8" stroke-linecap="round"/>` + paw(118, 90.5);
    const feet = `<ellipse cx="48" cy="137.5" rx="9.5" ry="6.5" fill="${foot}"${S}/><ellipse cx="72" cy="137.5" rx="9.5" ry="6.5" fill="${foot}"${S}/><ellipse cx="45.5" cy="135" rx="4" ry="1.8" fill="#fff" opacity=".55"/><ellipse cx="69.5" cy="135" rx="4" ry="1.8" fill="#fff" opacity=".55"/>`;
    const body = feet + under + `<path d="${bodyD}" fill="${bodyF}"${S}/><ellipse cx="49" cy="113" rx="4.5" ry="2.6" fill="#fff" opacity=".45"/>` + cloth + wr('neck') + arm(37, 24) + paw(33.6, 125.6) + (up || pt ? '' : arm(83, -24) + paw(86.4, 125.6));
    const ao = `<ellipse cx="60" cy="104.5" rx="24" ry="5" fill="${L}" opacity=".16"/>`;
    const head = side + `<ellipse cx="60" cy="60" rx="50" ry="43" fill="${F}"${S}/>` + mz +
      `<g clip-path="url(#chd)"><ellipse cx="66" cy="99" rx="50" ry="17" fill="${c.d}" opacity=".26"/><ellipse cx="60" cy="60" rx="47" ry="40" fill="none" stroke="#fff" stroke-width="3" opacity=".22"/></g>` +
      `<ellipse cx="60" cy="60" rx="48.5" ry="41.5" fill="#fff" opacity=".4" mask="url(#mrim)"/><ellipse cx="38" cy="33" rx="18" ry="9" transform="rotate(-26 38 33)" fill="url(#ghi)"/><ellipse cx="27.5" cy="43" rx="3.6" ry="2.1" transform="rotate(-50 27.5 43)" fill="#fff" opacity=".9"/>`;
    const eye = x => `<ellipse cx="${x}" cy="65" rx="5" ry="6.6" fill="url(#geye)"/><circle cx="${x + 1.8}" cy="62" r="2.1" fill="#fff"/><circle cx="${x - 1.6}" cy="68.6" r="1" fill="#fff" opacity=".85"/>`;
    const happy = o.face === 'happy';
    const eyes = happy ? `<path d="M38.5 66 q5.5 -7 11 0 M70.5 66 q5.5 -7 11 0" stroke="${L}" stroke-width="2.8" fill="none" stroke-linecap="round"/>` : `<g class="eye">${eye(44)}${eye(76)}</g>`;
    const blush = `<ellipse cx="29" cy="77" rx="9" ry="5.4" fill="url(#gbl)"/><ellipse cx="91" cy="77" rx="9" ry="5.4" fill="url(#gbl)"/><circle cx="26" cy="75.5" r="1.1" fill="#fff" opacity=".9"/><circle cx="88" cy="75.5" r="1.1" fill="#fff" opacity=".9"/>`;
    const hand = wr('hand');
    return `<svg class="ch" viewBox="0 -32 120 182" width="${w}" height="${Math.round(w * 182 / 120)}" overflow="visible" style="--dl:${o.dl || '0s'}"><ellipse cx="60" cy="144" rx="34" ry="6.5" fill="url(#gsh)"/><g class="bj">${back}${ears}${body}${ao}${head}${eyes}${lash}${blush}${nose}${wr('face')}${over}${wr('head')}${up ? armUp : ''}${pt ? armPt : ''}${hand}</g></svg>`;
  }
  Y.chara = chara;
  Y.CH_H = w => w * 182 / 120 * .967;
  /* 主角：用存档里的样子和穿戴 */
  Y.me = (w, o) => chara(Y.S.pick || 'bun', w, Object.assign({ wear: Y.S.wear }, o || {}));

  /* 帮手“页页”：一本会飞的小书。blank=书页还是空的 */
  Y.yeye = blank => `<svg viewBox="0 0 120 110" overflow="visible"><ellipse cx="60" cy="106" rx="28" ry="4" fill="url(#gsh)"/><g class="drift"><circle cx="60" cy="54" r="54" fill="url(#gwarm)" opacity=".7"/>` +
    `<path d="M60 30 Q36 18 12 26 L14 78 Q38 70 60 82z" fill="url(#gpage)" stroke="${LINE}" stroke-width="2.2" stroke-linejoin="round"/><path d="M60 30 Q84 18 108 26 L106 78 Q82 70 60 82z" fill="url(#gpage)" stroke="${LINE}" stroke-width="2.2" stroke-linejoin="round"/>` +
    `<path d="M12 78 Q38 72 60 84 Q82 72 108 78 L108 85 Q82 79 60 91 Q38 79 12 85z" fill="#ff9fb8" stroke="${LINE}" stroke-width="2.2" stroke-linejoin="round"/>` +
    (blank ? '' : `<path d="M22 38 Q36 34 50 38 M70 38 Q84 34 98 38" stroke="#ecd2bf" stroke-width="2" fill="none"/>`) +
    `<ellipse cx="40" cy="56" rx="4.4" ry="5.8" fill="url(#geye)"/><ellipse cx="80" cy="56" rx="4.4" ry="5.8" fill="url(#geye)"/><circle cx="41.6" cy="53.4" r="1.7" fill="#fff"/><circle cx="81.6" cy="53.4" r="1.7" fill="#fff"/><circle cx="38.8" cy="59" r=".8" fill="#fff"/><circle cx="78.8" cy="59" r=".8" fill="#fff"/>` +
    `<ellipse cx="30" cy="64" rx="6" ry="3.6" fill="url(#gbl)"/><ellipse cx="90" cy="64" rx="6" ry="3.6" fill="url(#gbl)"/><path d="M55 63 q5 5 10 0" stroke="${LINE}" stroke-width="2" fill="none" stroke-linecap="round"/>` +
    `<path d="M60 86 V104 L56 99 L52 104 V88" fill="#ff7fa0" stroke="${LINE}" stroke-width="1.6" stroke-linejoin="round"/>` +
    `<path d="M104 12 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#ffd166"/><path d="M14 8 l1.5 3.5 3.5 1.5 -3.5 1.5 -1.5 3.5 -1.5 -3.5 -3.5 -1.5 3.5 -1.5z" fill="#ff9fb8"/></g></svg>`;

  /* 穿戴的小图（衣橱、奖励卡用） */
  /* 物品小图：按物品自己的大小取景，小东西（星星、蝴蝶结）也画得够大 */
  const VB = {};
  const fitBox = id => {
    if (VB[id]) return VB[id];
    let vb = { head: '18 -16 96 72', face: '14 36 92 60', neck: '22 88 76 50', hand: '70 70 50 76' }[W[id].slot];
    try {
      const t = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      t.setAttribute('style', 'position:absolute;left:-9999px;top:0;width:200px;height:200px;visibility:hidden');
      t.innerHTML = `<g>${W[id].art(false)}</g>`; document.body.appendChild(t);
      const b = t.firstChild.getBBox(); t.remove();
      if (b.width > 0 && b.height > 0) { const m = Math.max(b.width, b.height) * 1.18, cx = b.x + b.width / 2, cy = b.y + b.height / 2; vb = `${(cx - m / 2).toFixed(1)} ${(cy - m / 2).toFixed(1)} ${m.toFixed(1)} ${m.toFixed(1)}`; VB[id] = vb; }
    } catch (e) { }
    return vb;
  };
  Y.itemIcon = id => {
    const it = W[id]; if (!it) return '';
    return `<svg viewBox="${fitBox(id)}" overflow="visible">${it.art(false)}</svg>`;
  };

  /* ───────── 景物 ───────── */
  const CROWN = [[-24, -34, 18], [24, -34, 18], [-13, -57, 21], [14, -58, 21], [0, -38, 22]];
  const crown = Y.crown = g => union(CROWN, `url(#${g})`, 2.2) + `<path d="M-34 -27 q9 6 19 2 M9 -21 q10 4 20 -4 M-7 -45 q8 -5 16 -1" stroke="${LINE}" stroke-width="1.6" fill="none" opacity=".22" stroke-linecap="round"/><ellipse cx="-14" cy="-69" rx="10" ry="5.5" fill="url(#ghi)"/><circle cx="-29" cy="-41" r="4.5" fill="#fff" opacity=".35"/><circle cx="10" cy="-66" r="2.8" fill="#fff" opacity=".55"/>`;
  Y.tree = (x, y, s, g, fr) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="6" rx="42" ry="10" fill="url(#gsh)"/><path d="M-6 5 Q-3 -16 -7 -30 H7 Q3 -16 6 5z" fill="url(#gwood)" ${OL}/><path d="M-1 0 q-2 -7 0 -13" stroke="#b97f52" stroke-width="1.5" fill="none"/>${crown(g)}` +
    (fr ? [[-20, -30], [16, -44], [27, -30], [-4, -62], [-30, -48]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.8" fill="${fr}" stroke="${LINE}" stroke-width="1.2"/><circle cx="${a - 1.2}" cy="${b - 1.2}" r="1.1" fill="#fff"/>`).join('') : '') + `</g>`;
  Y.pine = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="5" rx="26" ry="7" fill="url(#gsh)"/><rect x="-4" y="-12" width="8" height="16" rx="2" fill="url(#gwood)" ${OL}/><path d="M0 -78 L-18 -46 H-9 L-26 -12 H26 L9 -46 H18z" fill="url(#gpine)" ${OL}/><path d="M-1 -70 L-10 -52 M-6 -40 L-16 -20" stroke="#fff" stroke-width="3" opacity=".45" stroke-linecap="round"/></g>`;
  Y.bush = (x, y, s, g, dot) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="3" rx="30" ry="7" fill="url(#gsh)"/>${union([[-14, -10, 13], [12, -10, 13], [0, -19, 15]], `url(#${g})`, 2)}<ellipse cx="-6" cy="-27" rx="7" ry="3.5" fill="url(#ghi)"/>${dot ? [[-14, -12], [2, -22], [14, -8], [5, -7], [-6, -16]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.8" fill="${dot}" stroke="#fff" stroke-width="1"/>`).join('') : ''}</g>`;
  const tulip = Y.tulip = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M0 0 V-12" stroke="#6fb35e" stroke-width="2"/><path d="M0 -4 q-6 -2 -6 -8 q5 1 6 6" fill="#8fd17a"/><path d="M-5 -12 Q-6 -20 -3 -21 L0 -18 L3 -21 Q6 -20 5 -12 Q0 -9 -5 -12z" fill="${c}" stroke="${LINE}" stroke-width="1.2" stroke-linejoin="round"/><ellipse cx="-2" cy="-17" rx="1.2" ry="2.2" fill="#fff" opacity=".6"/></g>`;
  Y.bed = (x, y, n, cols) => { let b = `<g transform="translate(${x} ${y})"><ellipse cx="${(n - 1) * 6}" cy="1" rx="${n * 6 + 5}" ry="5" fill="#c99a6e" opacity=".55"/>`; for (let i = 0; i < n; i++) b += tulip(i * 12, (i % 2) * 2, cols[i % cols.length]); return b + '</g>'; };
  Y.lamp = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="2" rx="12" ry="4" fill="url(#gsh)"/><circle cy="-52" r="28" fill="url(#gwarm)"/><rect x="-2.5" y="-44" width="5" height="46" rx="2" fill="#8a6a7a" ${OL}/><rect x="-7" y="-2" width="14" height="5" rx="2" fill="#8a6a7a"/><path d="M-9 -44 h18 l-3 -14 h-12z" fill="#fff6c9" ${OL}/><path d="M-3 -46 v-9 M3 -46 v-9" stroke="#f3d27a" stroke-width="1.4"/><path d="M-12 -57 Q0 -68 12 -57z" fill="#ff8fab" ${OL}/><circle cy="-67" r="2.6" fill="#ff8fab" ${OL}/></g>`;
  Y.fence = (x, y, n) => { let f = `<g transform="translate(${x} ${y})"><rect x="-3" y="-11" width="${n * 10 + 6}" height="3.5" rx="1.5" fill="#fff" stroke="#dcc6b0" stroke-width="1.2"/><rect x="-3" y="-5" width="${n * 10 + 6}" height="3.5" rx="1.5" fill="#fff" stroke="#dcc6b0" stroke-width="1.2"/>`; for (let i = 0; i <= n; i++) f += `<path d="M${i * 10 - 2.5} 1 V-14 l2.5 -3 l2.5 3 V1z" fill="#fff" stroke="#d2b9a2" stroke-width="1.2" stroke-linejoin="round"/>`; return f + '</g>'; };
  Y.rock = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="5" rx="16" ry="4" fill="url(#gsh)"/><path d="M-14 4 Q-16 -8 -4 -11 Q8 -14 14 -4 Q17 4 8 6z" fill="url(#mrock)" ${OL}/><ellipse cx="-4" cy="-6" rx="5" ry="2.4" fill="#fff" opacity=".7"/></g>`;
  Y.star5 = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -10 L3 -3.5 L10 -3 L4.6 1.6 L6.4 8.6 L0 4.8 L-6.4 8.6 L-4.6 1.6 L-10 -3 L-3 -3.5z" fill="${c}" stroke="#e5786a" stroke-width="1.5" stroke-linejoin="round"/><circle r="1.2" fill="#fff" cx="-2" cy="-3"/><circle r="1" fill="#fff" cx="3" cy="1"/></g>`;
  Y.shell = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 6 L-9 -1 Q0 -11 9 -1z" fill="#ffe1ea" stroke="#e8a3b6" stroke-width="1.3" stroke-linejoin="round"/><path d="M0 6 L-4 -6 M0 6 V-8 M0 6 L4 -6" stroke="#f0b8c8" stroke-width="1"/></g>`;
  Y.bench = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cy="3" rx="24" ry="5" fill="url(#gsh)"/><rect x="-19" y="-21" width="38" height="7" rx="3" fill="url(#gwood)" ${OL}/><path d="M-14 -14 V-9 M14 -14 V-9" stroke="${LINE}" stroke-width="2.5"/><rect x="-21" y="-10" width="42" height="6" rx="3" fill="url(#gwood)" ${OL}/><path d="M-16 -4 V2 M16 -4 V2" stroke="${LINE}" stroke-width="3" stroke-linecap="round"/></g>`;
  Y.win = (x, y, r, fw = 5.5) => `<g transform="translate(${x} ${y})"><circle r="${r + 8}" fill="url(#gwarm)"/><circle r="${r}" fill="url(#gwin)" stroke="${LINE}" stroke-width="${fw}"/><circle r="${r}" fill="none" stroke="#fff" stroke-width="${fw - 2.5}"/><path d="M${-r} 0 H${r} M0 ${-r} V${r}" stroke="#fff" stroke-width="2"/><ellipse cx="${(-r * .38).toFixed(1)}" cy="${(-r * .42).toFixed(1)}" rx="${(r * .3).toFixed(1)}" ry="${(r * .18).toFixed(1)}" fill="#fff" opacity=".85"/></g>`;
  Y.fbox = (x, y, w, cols) => `<g transform="translate(${x} ${y})"><path d="M${-w / 2 + 2} -1 q3 -5 6 0 M${w / 2 - 8} -1 q3 -5 6 0" stroke="#7cbf6a" stroke-width="2" fill="none"/>${cols.map((c, i) => `<circle cx="${(-w / 2 + 4 + i * (w - 8) / (cols.length - 1)).toFixed(1)}" cy="-1.5" r="3.4" fill="${c}" stroke="#fff" stroke-width="1"/>`).join('')}<rect x="${-w / 2}" y="0" width="${w}" height="7" rx="3" fill="url(#gwood)" ${OL}/></g>`;
  Y.scal = (x0, x1, y, st, col) => { let d = `M${x0} ${y}`; for (let x = x0; x < x1 - .1; x += st) d += ` q${(st / 2).toFixed(2)} ${(st * .55).toFixed(2)} ${st.toFixed(2)} 0`; return `<path d="${d}" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round"/>`; };
  Y.hut = (x, y, s, rf) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="5" rx="22" ry="4" fill="url(#gsh)"/><rect x="-14" y="-14" width="28" height="18" rx="3" fill="#fffaf2" ${OL}/><path d="M-19 -12 L0 -28 L19 -12z" fill="${rf}" ${OL}/><rect x="-4" y="-7" width="8" height="11" rx="3" fill="#c98d5e"/><circle cx="8" cy="-5" r="2.6" fill="url(#gwin)"/></g>`;
  Y.cloudS = s => `<g transform="scale(${s})"><ellipse cx="0" cy="18" rx="66" ry="9" fill="#7a9cc0" opacity=".14"/><circle cx="-34" cy="0" r="22" fill="url(#gcloud)"/><circle cx="34" cy="-2" r="22" fill="url(#gcloud)"/><circle cx="0" cy="-14" r="30" fill="url(#gcloud)"/><rect x="-56" y="-4" width="112" height="24" rx="12" fill="url(#gcloud)"/><ellipse cx="-8" cy="-24" rx="14" ry="6" fill="#fff"/></g>`;
  Y.sparkle = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -10 Q1.2 -1.2 10 0 Q1.2 1.2 0 10 Q-1.2 1.2 -10 0 Q-1.2 -1.2 0 -10z" fill="${c || '#fff'}"/>`;
  Y.boatArt = (sl, mk) => {
    const st = sl === 'B' ? '#4a92d8' : '#d9534f';
    return `<ellipse cy="40" rx="76" ry="11" fill="#1f5d7d" opacity=".2"/><ellipse cy="40" rx="88" ry="14" fill="none" stroke="#fff" stroke-width="2" opacity=".35"/>` +
      `<path d="M-64 4 H64 Q58 34 32 39 H-32 Q-58 34 -64 4z" fill="url(#gwood)" stroke="${LINE}" stroke-width="2.4" stroke-linejoin="round"/><path d="M-61 15 Q0 18 61 15 M-54 26 Q0 29 54 26" stroke="#c48e60" stroke-width="1.6" fill="none" opacity=".75"/><rect x="-67" y="-1" width="134" height="8" rx="4" fill="#fff3e2" stroke="${LINE}" stroke-width="2"/>` +
      `<g transform="translate(-40 20)"><circle r="6.5" fill="none" stroke="#fff" stroke-width="4.4"/><circle r="6.5" fill="none" stroke="#ff7a7a" stroke-width="4.4" stroke-dasharray="5.1 5.1"/><circle r="8.7" fill="none" stroke="${LINE}" stroke-width="1.2"/><circle r="4.3" fill="none" stroke="${LINE}" stroke-width="1.2"/></g>` +
      `<path d="M0 -96 L-60 0" stroke="#c9a27a" stroke-width="1.4"/><rect x="-3" y="-98" width="6" height="102" rx="3" fill="#a8744c" stroke="${LINE}" stroke-width="1.6"/><path d="M3 -98 l17 5 l-17 5z" fill="#ffd166" stroke="${LINE}" stroke-width="1.3" stroke-linejoin="round"/>` +
      `<path d="M5 -92 Q54 -60 50 -6 H5z" fill="url(#hs${sl})" stroke="${st}" stroke-width="2.6" stroke-linejoin="round"/><path d="M-5 -80 Q-36 -40 -40 -6 H-5z" fill="url(#hs${sl})" stroke="${st}" stroke-width="2.6" stroke-linejoin="round" opacity=".85"/><path d="M5 -62 Q30 -48 49 -36 M5 -30 Q30 -22 50 -18" stroke="${st}" stroke-width="1.2" fill="none" opacity=".35"/><path d="M11 -84 Q37 -62 41 -40" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>` +
      (mk === 'fish' ? `<g transform="translate(25 -34)"><path d="M-12 0 Q0 -10 10 0 Q0 10 -12 0z M10 0 L18 -7 V7z" fill="#fff"/><circle cx="-5" cy="-1.5" r="1.8" fill="${st}"/></g>` : `<path d="M27 -48 L30.5 -39.5 L39.5 -39 L32.5 -33 L35 -24 L27 -29 L19 -24 L21.5 -33 L14.5 -39 L23.5 -39.5z" fill="#fff"/>`);
  };

  /* 把不会动的画面烘成一张图片（手机上省力）：传入 SVG 内容和要烘的范围 */
  Y.bake = (inner, x, y, w, h, defs) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}"><defs>${Y.DEFS}${defs || ''}</defs>${inner}</svg>`;
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    const img = new Image(); img.src = url;
    const ready = (img.decode ? img.decode() : new Promise(r => { img.onload = r; })).catch(() => { });
    return { tag: `<image href="${url}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" pointer-events="none"/>`, ready, url };
  };
}
