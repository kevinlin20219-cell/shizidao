'use strict';
/* 拾字岛 · 第五单元 观察草地（留心观察）：
   ① 池塘边的小鸟：耐心等它飞来，用放大镜看清羽毛、嘴巴，再看它一眨眼捉鱼的动作；
   ② 说给刷刷听：刷刷照着你说的话画画——说得越仔细，画得越像（“有一只鸟”“很好看”这种话画不出来）；
   ③ 草地变颜色：松果说草地是绿的，刷刷说是金色的。换成早上、中午、傍晚，用放大镜看小花，找到原因。 */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL;
  const MWDEFS = `<linearGradient id="msky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6ff"/><stop offset=".7" stop-color="#e9f7ff"/><stop offset="1" stop-color="#fff6e4"/></linearGradient>
<linearGradient id="mhill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9ecb0"/><stop offset="1" stop-color="#9bd68c"/></linearGradient>
<linearGradient id="mfield" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9de8c"/><stop offset="1" stop-color="#6fbf6a"/></linearGradient>
<linearGradient id="mpond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a6e4f4"/><stop offset="1" stop-color="#5fb9dc"/></linearGradient>
<linearGradient id="mgold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#f6b93b"/></linearGradient>
<radialGradient id="msun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe0"/><stop offset=".55" stop-color="#ffe27a"/><stop offset="1" stop-color="#ffc93c"/></radialGradient>
<radialGradient id="msunG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c4" stop-opacity=".9"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient>
<linearGradient id="mcanvas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#f6ead6"/></linearGradient>
<clipPath id="mloupe"><circle r="86"/></clipPath>`;
  /* 小鸟和画里的颜色：画布、放大镜、场景都用，放进全局 defs */
  Y.DEFS += `<linearGradient id="kback" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fe0b4"/><stop offset="1" stop-color="#22a889"/></linearGradient>
<linearGradient id="kwing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7cc8ff"/><stop offset="1" stop-color="#2f86d6"/></linearGradient>
<linearGradient id="kbelly" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc07a"/><stop offset="1" stop-color="#ff8f45"/></linearGradient>`;

  /* ───────── 翠鸟：o.col 有没有颜色；o.beak 'long' 或 'stub'；o.fish 嘴里叼鱼；o.grey 只是影子 ───────── */
  const kbird = (o = {}) => {
    const g = o.grey, col = o.col && !g;
    const back = col ? 'url(#kback)' : g ? '#cfc8d2' : '#e9e4ea', wing = col ? 'url(#kwing)' : g ? '#bdb5c2' : '#dcd6de', belly = col ? 'url(#kbelly)' : g ? '#d8d2dc' : '#f4f0f4';
    let h = `<ellipse cy="3" rx="22" ry="4" fill="url(#gsh)"/><path d="M-26 -16 L-48 -6 L-44 -20z" fill="${wing}" ${OL}/>`;
    h += `<ellipse cx="-6" cy="-20" rx="24" ry="17" fill="${back}" ${OL}/><path d="M-16 -8 Q0 4 14 -14 Q12 -4 -2 -2 Q-12 -2 -16 -8z" fill="${belly}"/>`;
    h += `<path d="M-28 -24 Q-6 -40 12 -24 Q-6 -10 -28 -14z" fill="${wing}" ${OL}/>${col ? [[-14, -24], [-6, -27], [2, -24], [-10, -18]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#d6f0ff"/>`).join('') : ''}`;
    h += `<circle cx="12" cy="-38" r="16" fill="${back}" ${OL}/>${col ? `<path d="M6 -34 Q16 -30 26 -34 Q20 -26 8 -28z" fill="url(#kbelly)"/><ellipse cx="18" cy="-27" rx="6" ry="3.6" fill="#fff"/>` : ''}`;
    h += `<circle cx="17" cy="-42" r="3" fill="${LINE}"/><circle cx="16" cy="-43.2" r="1.1" fill="#fff"/><ellipse cx="9" cy="-35" rx="3.4" ry="2" fill="#ff9fb8" opacity="${g ? 0 : .7}"/>`;
    if (o.beak === 'long') h += `<path d="M25 -42 L60 -37 Q58 -34 25 -33z" fill="${g ? '#bdb5c2' : '#3a3340'}" ${OL}/><path d="M28 -39 L50 -37" stroke="#fff" stroke-width="1.4" opacity=".6"/>`;
    else h += `<path d="M26 -41 L36 -37 L26 -33z" fill="#cfc8d2" ${OL}/>`;
    if (o.fish) h += `<g transform="translate(52 -34) rotate(18)"><path d="M-8 0 Q2 -7 12 0 Q2 7 -8 0z M12 0 l7 -5 v10z" fill="#c9e7f2" ${OL}/><circle cx="-3" cy="-1" r="1.2" fill="${LINE}"/></g>`;
    h += `<path d="M-8 -3 v4 M0 -3 v4" stroke="${g ? '#bdb5c2' : '#e8463c'}" stroke-width="2.4" stroke-linecap="round"/>`;
    return h;
  };
  /* 小花：open 张开，closed 合着 */
  const flower = (x, y, s, open) => open
    ? `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V-16" stroke="#5fae55" stroke-width="2.4"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse cx="0" cy="-26" rx="3.4" ry="7" fill="#ffd23f" transform="rotate(${a} 0 -20)"/>`).join('')}<circle cy="-20" r="5" fill="#ffb92e" stroke="#e59a1a" stroke-width="1"/></g>`
    : `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V-14" stroke="#5fae55" stroke-width="2.4"/><path d="M-5 -14 Q-6 -26 0 -30 Q6 -26 5 -14z" fill="#7cc66a" stroke="#4f9a4a" stroke-width="1.2"/><path d="M-1 -29 q1 -3 2 0" stroke="#ffd23f" stroke-width="2"/></g>`;

  /* ───────── 观察：三样（看小鸟）和三个时间（看小花） ───────── */
  const OB = { color: ['ob_color', '羽毛', 'cuilv', '翠绿'], beak: ['ob_beak', '嘴巴'], act: ['ob_act', '动作', 'yizhayan', '一眨眼'] };
  const TM = { morn: ['tm_morn', '早上', 0], noon: ['tm_noon', '中午', 1], eve: ['tm_eve', '傍晚', 2, 'helong', '合拢'] };
  const TIMES = ['morn', 'noon', 'eve'];
  const glowed = (k, j, w) => { const t = Y.T(k); return j ? t.replace(w, `<span class="glow${Y.S.jar.includes(j) ? ' got' : ''}" data-j="${j}">${w}</span>`) : t; };

  let root, svg, tip, book, cap, busy = false, phase = '', t = 1, timers = [];
  const later = (ms, fn) => { const h = setTimeout(fn, ms); timers.push(h); return h; };
  const PERCH = [640, 300];

  /* ───────── 画面 ───────── */
  function scene() {
    Y.reseed(53); const rnd = Y.rnd;
    let m = `<rect x="-500" y="-300" width="2024" height="1200" fill="url(#msky)"/>`;
    m += `<g transform="translate(140 80)">${Y.cloudS(.9)}</g><g transform="translate(900 120)">${Y.cloudS(.7)}</g>`;
    m += `<path d="M-500 330 Q-200 240 120 300 Q400 230 700 290 Q960 240 1524 300 V940 H-500z" fill="url(#mhill)"/>`;
    m += [[-120, 300, .9], [60, 296, 1.1], [930, 290, 1], [1080, 300, .9]].map(([x, y, s]) => Y.tree(x, y, s, 'gtree')).join('');
    m += [[180, 316, .9], [300, 306, 1], [420, 300, .8], [720, 300, .9], [820, 306, 1]].map(([x, y, s]) => Y.bush(x, y, s, 'gtree', ['#ff9fb8', '#ffd166', '#fff'][Math.floor(x / 10) % 3])).join('');
    m += `<path d="M-500 360 Q0 330 512 350 Q1000 330 1524 360 V940 H-500z" fill="url(#mfield)"/><path d="M-500 380 Q0 352 512 372 Q1000 352 1524 382" stroke="#c9f0a8" stroke-width="6" fill="none" opacity=".6"/>`;
    for (let i = 0; i < 34; i++) { const x = -160 + rnd() * 1340, y = 450 + rnd() * 190; if (x > 360 && x < 820 && y < 470) continue; m += `<path d="M${x.toFixed(0)} ${y.toFixed(0)} q-4 -14 -8 -18 M${x.toFixed(0)} ${y.toFixed(0)} q0 -16 2 -22 M${x.toFixed(0)} ${y.toFixed(0)} q4 -12 10 -16" stroke="${i % 2 ? '#5fae55' : '#4f9a4a'}" stroke-width="3" fill="none" stroke-linecap="round"/>`; }
    for (let i = 0; i < 10; i++) { const x = -100 + rnd() * 1240, y = 470 + rnd() * 160; m += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${5 + rnd() * 5}" ry="4" fill="#e9e1d6" stroke="#b9a894" stroke-width="1.2"/>`; }
    /* 池塘 */
    m += `<ellipse cx="590" cy="410" rx="220" ry="62" fill="#4f9fc4" opacity=".25"/><ellipse cx="590" cy="404" rx="212" ry="56" fill="url(#mpond)" ${OL}/><ellipse cx="590" cy="398" rx="190" ry="40" fill="none" stroke="#e6f8ff" stroke-width="5" opacity=".7"/><ellipse cx="520" cy="392" rx="60" ry="10" fill="#fff" opacity=".35"/><path d="M640 396 Q636 420 642 440" stroke="#2f7f6a" stroke-width="3" opacity=".25" fill="none"/><path d="M440 396 q30 -8 60 0 M620 420 q30 -8 60 0 M700 392 q20 -6 40 0 M480 420 q20 -6 40 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>`;
    m += [[410, 400], [770, 402], [460, 432], [730, 432]].map(([x, y]) => Y.rock(x, y, .9)).join('');
    m += `<g transform="translate(520 420)"><ellipse rx="22" ry="7" fill="#7cc66a" ${OL}/><path d="M0 0 L14 -4" stroke="#4f9a4a" stroke-width="1.4"/></g><g transform="translate(700 384)"><ellipse rx="16" ry="5" fill="#7cc66a" ${OL}/></g>`;
    /* 芦苇 */
    for (let i = 0; i < 9; i++) { const x = 760 + i * 9 + rnd() * 6, hgt = 70 + rnd() * 40; m += `<path d="M${x} 410 Q${x + 4} ${410 - hgt / 2} ${x - 2} ${410 - hgt}" stroke="#6aa85a" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="${x - 2}" cy="${410 - hgt}" rx="3.4" ry="9" fill="#b9825a"/>`; }
    for (let i = 0; i < 6; i++) { const x = 400 + i * 8 + rnd() * 6, hgt = 50 + rnd() * 30; m += `<path d="M${x} 404 Q${x - 4} ${404 - hgt / 2} ${x + 2} ${404 - hgt}" stroke="#6aa85a" stroke-width="3" fill="none" stroke-linecap="round"/>`; }
    /* 停小鸟的那根芦苇 */
    m += `<path d="M${PERCH[0] + 6} 408 Q${PERCH[0] - 6} 360 ${PERCH[0]} ${PERCH[1]}" stroke="#6aa85a" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="${PERCH[0] + 2}" cy="${PERCH[1] - 2}" rx="4" ry="10" fill="#b9825a"/>`;
    /* 篱笆和小牌子 */
    m += Y.fence(60, 380, 7) + Y.fence(880, 380, 8);
    m += `<g transform="translate(330 380)"><rect x="-4" y="-30" width="8" height="34" rx="2" fill="url(#gwood)" ${OL}/><rect x="-54" y="-58" width="108" height="30" rx="8" fill="#fffaf0" ${OL}/><text y="-37" text-anchor="middle" class="kt sm">观察草地</text></g>`;
    return m;
  }
  /* 画架（画布上的画会变） */
  const easel = () => `<g transform="translate(880 520)"><ellipse cy="6" rx="70" ry="10" fill="url(#gsh)"/><path d="M-46 4 L-14 -150 M46 4 L14 -150 M0 -150 V10" stroke="#b07b52" stroke-width="7" stroke-linecap="round"/><path d="M-46 4 L-14 -150 M46 4 L14 -150 M0 -150 V10" stroke="#e0aa70" stroke-width="3.6" stroke-linecap="round"/><rect x="-60" y="-64" width="120" height="8" rx="3" fill="url(#gwood)" ${OL}/><g class="cvs" transform="translate(-58 -150)"></g></g>`;
  /* 画布里的画：st 是已经说给刷刷的几句；tri 三个时间的草地 */
  const painting = (st, w, h) => {
    const s = w / 400;
    let p = `<rect width="${w}" height="${h}" rx="${4 / s}" fill="url(#mcanvas)" ${OL}/>`;
    if (st.tri) {
      return p + TIMES.map((k, i) => { const x = 8 + i * (w - 16) / 3, ww = (w - 16) / 3 - 4, gold = k === 'noon'; return `<rect x="${x}" y="8" width="${ww}" height="${h - 16}" rx="4" fill="${k === 'morn' ? '#ffe4d6' : k === 'eve' ? '#ffcfa8' : '#d8f0ff'}"/><rect x="${x}" y="${h * .55}" width="${ww}" height="${h * .45 - 8}" fill="${gold ? '#ffd34d' : '#8fd07e'}"/>${[.25, .5, .75].map(f => flower(x + ww * f, h - 14, s * 1.3, gold)).join('')}`; }).join('');
    }
    const any = st.color || st.beak || st.act || st.v1;
    p += `<rect x="8" y="${h * .66}" width="${w - 16}" height="${h * .34 - 8}" rx="4" fill="#bfe6f2" opacity="${any ? 1 : .35}"/>`;
    if (!any) return p + `<path d="M${w * .3} ${h * .5} q${w * .1} -${h * .1} ${w * .2} 0" stroke="#d8c8b8" stroke-width="${2 / s}" fill="none" stroke-dasharray="4 4"/>`;
    p += `<path d="M${w * .74} ${h - 8} Q${w * .7} ${h * .6} ${w * .72} ${h * .38}" stroke="#6aa85a" stroke-width="${3}" fill="none"/>`;
    if (st.act) p += `<g transform="translate(${w * .45} ${h * .7}) scale(${s * 1.7}) rotate(-28)">${kbird({ col: st.color, beak: st.beak ? 'long' : 'stub', fish: true, grey: !st.color && !st.beak })}</g><path d="M${w * .3} ${h * .74} q10 -18 20 0 q10 -14 20 0" stroke="#fff" stroke-width="3" fill="none"/>`;
    else p += `<g transform="translate(${w * .66} ${h * .42}) scale(${s * 1.9})">${kbird({ col: st.color, beak: st.beak ? 'long' : 'stub', grey: !st.color && !st.beak })}</g>`;
    return p;
  };
  const drawEasel = () => {
    const st = { color: Y.has('mp_color'), beak: Y.has('mp_beak'), act: Y.has('mp_act'), v1: Y.has('mp_v1'), tri: Y.has('u5') };
    svg.querySelector('.cvs').innerHTML = painting(st, 116, 86);
  };

  /* 会变的：天色、金色草地、小花、太阳 */
  const SUN = [[180, 150], [512, 70], [844, 150]];
  const SKY = ['#ffd6c8', '#ffffff', '#ff9e6e'];
  const live = () => `<rect class="tint" x="-500" y="-300" width="2024" height="1200" fill="#fff" opacity="0" pointer-events="none" style="transition:opacity .8s,fill .8s"/>
<path class="gold" fill-rule="evenodd" d="M-500 360 Q0 330 512 350 Q1000 330 1524 360 V940 H-500z M374 404 a216 60 0 1 0 432 0 a216 60 0 1 0 -432 0z" fill="url(#mgold)" opacity="0" pointer-events="none" style="transition:opacity 1s"/>
<g class="flw"></g>${[[260, 440, 0], [980, 420, 1.6], [120, 560, .8]].map(([x, y, d], i) => `<g transform="translate(${x} ${y})"><g class="bfly" style="animation-delay:-${d}s"><path d="M0 0 C-14 -16 -22 -2 -10 4 C-20 12 -6 18 0 6 C6 18 20 12 10 4 C22 -2 14 -16 0 0z" fill="${['#ffb3c9', '#c9a8ff', '#ffe27a'][i]}" stroke="#6b4a5a" stroke-width="1.4"/><path d="M0 -4 V8" stroke="#6b4a5a" stroke-width="2" stroke-linecap="round"/></g></g>`).join('')}
<g class="sunstops">${SUN.map(([x, y], i) => `<g data-t="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y + 10}" r="44" fill="#fff" opacity=".001"/><circle cx="${x}" cy="${y}" r="7" fill="#fff" opacity=".85" stroke="#ffd166" stroke-width="2"/><text x="${x}" y="${y + 44}" text-anchor="middle" class="kt" style="font-size:26px">${['早上', '中午', '傍晚'][i]}</text></g>`).join('')}</g>
<path d="M${SUN[0][0]} ${SUN[0][1]} Q512 -10 ${SUN[2][0]} ${SUN[2][1]}" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="6 9" opacity=".7" pointer-events="none"/>
<g class="sun" style="cursor:grab"><circle r="70" fill="url(#msunG)"/><circle r="30" fill="url(#msun)" stroke="#f0a640" stroke-width="2"/><circle cx="-9" cy="-10" r="7" fill="#fff" opacity=".7"/></g>`;
  const FLW = [[560, 520, 1.5], [610, 548, 1.7], [660, 516, 1.4], [700, 556, 1.8], [748, 528, 1.5], [520, 566, 1.6], [790, 560, 1.4], [460, 520, 1.3], [240, 470, 1.2], [300, 500, 1.3], [180, 520, 1.4], [120, 480, 1.2], [960, 480, 1.3], [1010, 530, 1.4], [420, 590, 1.6], [640, 600, 1.7]];
  const setTime = (i, quiet) => {
    t = i; const open = i === 1;
    const [x, y] = SUN[i];
    const sun = svg.querySelector('.sun'); sun.style.transition = 'transform .6s ease-out'; sun.style.transform = `translate(${x}px, ${y}px)`;
    const tint = svg.querySelector('.tint'); tint.setAttribute('fill', SKY[i]); tint.setAttribute('opacity', i === 1 ? 0 : i === 2 ? .46 : .3);
    svg.querySelector('.gold').setAttribute('opacity', open ? .62 : 0);
    svg.querySelector('.flw').innerHTML = FLW.map(([fx, fy, s]) => flower(fx, fy, s, open)).join('') + `<g class="fspot" style="cursor:pointer"><ellipse cx="650" cy="550" rx="170" ry="64" fill="#fff" opacity=".001"/></g>`;
    if (!quiet) { Y.sfx('pop'); if (Y.has('mdq') && !Y.has('u5')) tip.set('md_look'); }
  };

  /* ───────── 放大镜 ───────── */
  const loupe = (inner, px, py, z, k, j, w) => {
    const g = svg.querySelector('.loupe');
    g.innerHTML = `<g transform="translate(512 210)"><circle r="104" fill="#fff" opacity=".35"/><g clip-path="url(#mloupe)"><rect x="-90" y="-90" width="180" height="180" fill="${t === 0 ? '#ffe9de' : t === 2 ? '#ffd3b6' : '#e7f6ff'}"/><g transform="scale(${z}) translate(${-px} ${-py})">${inner}</g></g><circle r="86" fill="none" stroke="#ff9fb8" stroke-width="14"/><circle r="94" fill="none" stroke="${LINE}" stroke-width="2"/><circle r="79" fill="none" stroke="${LINE}" stroke-width="1.4" opacity=".4"/><path d="M-50 -46 Q-30 -66 -4 -70" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/><path d="M62 62 L108 108" stroke="${LINE}" stroke-width="22" stroke-linecap="round"/><path d="M62 62 L108 108" stroke="#c98d5e" stroke-width="16" stroke-linecap="round"/></g>`;
    g.classList.remove('lpop'); void g.getBoundingClientRect(); g.classList.add('lpop'); g.style.display = '';
    showCap(k, j, w);
  };
  const hideLoupe = () => { const g = svg.querySelector('.loupe'); if (g) g.style.display = 'none'; if (cap) cap.hidden = true; };
  const showCap = (k, j, w) => {
    cap.innerHTML = `<p>${glowed(k, j, w)}</p><button class="rp sm" aria-label="再听一遍">${Y.SPK}</button>`; cap.dataset.k = k; cap.hidden = false;
    cap.classList.remove('pop'); void cap.offsetWidth; cap.classList.add('pop');
  };

  /* ───────── 观察本（右上角） ───────── */
  const drawBook = () => {
    const ks = [...Object.keys(OB).map(id => ['o_' + id, OB[id][1], Y.has('mo_' + id)]), ...(Y.has('mp_done') ? TIMES.map(id => ['t_' + id, TM[id][1], Y.has('mt_' + id)]) : [])];
    book.innerHTML = `<b>观察本</b>${ks.map(([id, nm, on]) => `<button class="oc${on ? ' on' : ''}" data-oc="${id}"${on ? '' : ' disabled'}>${on ? nm : '？'}</button>`).join('')}`;
  };

  /* ───────── 小鸟 ───────── */
  let bird;   /* {state:'away'|'perch'|'dive'} */
  const birdG = () => svg.querySelector('.kb');
  const placeBird = (x, y, inner, rot = 0, flip = false) => { const g = birdG(); g.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg) scale(${flip ? -1.25 : 1.25}, 1.25)`; g.querySelector('.kbi').innerHTML = inner; };
  const comeIn = () => new Promise(res => {
    bird.state = 'fly'; Y.sfx('whoosh');
    const g = birdG(); g.style.display = ''; g.style.transition = 'none';
    placeBird(1150, 120, kbird({ col: true, beak: 'long' }), -10);
    void g.getBoundingClientRect(); g.style.transition = 'transform 1.6s cubic-bezier(.3,.7,.4,1)';
    placeBird(PERCH[0] - 4, PERCH[1] - 4, kbird({ col: true, beak: 'long' }));
    later(1650, () => { bird.state = 'perch'; res(); });
  });
  const dive = () => new Promise(res => {
    bird.state = 'dive'; hideLoupe(); const g = birdG();
    g.style.transition = 'transform .45s ease-in'; placeBird(560, 398, kbird({ col: true, beak: 'long' }), 62);
    later(460, () => {
      Y.sfx('pop'); const sp = svg.querySelector('.splash'); sp.classList.remove('go'); void sp.getBoundingClientRect(); sp.classList.add('go');
      g.style.transition = 'transform .7s ease-out'; placeBird(PERCH[0] - 4, PERCH[1] - 4, kbird({ col: true, beak: 'long', fish: true }));
      later(720, () => { bird.state = 'perch'; res(); });
    });
  });

  /* 点小鸟身上：看羽毛 / 嘴巴 */
  const tapBird = (part) => {
    if (bird.state !== 'perch' || busy) return;
    if (!part) { Y.sfx('soft'); tip.set('md_miss'); return; }
    Y.sfx('ding');
    loupe(kbird({ col: true, beak: 'long' }), part === 'beak' ? 40 : -8, part === 'beak' ? -37 : -24, part === 'beak' ? 2.6 : 2.2, OB[part][0], OB[part][2], OB[part][3]);
    Y.say(OB[part][0]);
    if (!Y.has('mo_' + part)) {
      Y.set('mo_' + part); drawBook(); book.classList.remove('pop'); void book.offsetWidth; book.classList.add('pop');
      cap.insertAdjacentHTML('beforeend', `<small class="got">✓ ${OB[part][1]}记进了观察本</small>`);
      if (Y.has('mo_color') && Y.has('mo_beak') && !Y.has('mo_act')) {
        busy = true;
        later(3600, () => { hideLoupe(); tip.set('md_more'); later(3200, async () => { await dive(); Y.set('mo_act'); drawBook(); busy = false; loupe(kbird({ col: true, beak: 'long', fish: true }), 40, -34, 1.9, 'ob_act', 'yizhayan', '一眨眼'); await Y.say('md_saw', 'ob_act'); askPaint(); }); });
      }
    }
  };

  /* ───────── 说给刷刷听：画画 ───────── */
  const SAY = [['color', 'ob_color', 'sh_color'], ['beak', 'ob_beak', 'sh_beak'], ['act', 'ob_act', 'sh_act'], ['v1', 'ob_v1', 'sh_v1'], ['v2', 'ob_v2', 'sh_v2']];
  let pnl = null;
  const askPaint = () => { tip.set('md_paint'); svg.querySelector('.shua').classList.add('want'); };
  const openPaint = () => {
    if (pnl) return;
    hideLoupe();
    const veil = Y.el('div', 'bkv'), bk = Y.el('div', 'bk open paint');
    bk.innerHTML = `<div class="bk-l"></div><div class="bk-r"><p class="qq">${Y.T('md_paint')}</p><div class="obl"></div><div class="onote"></div><div class="bk-nav"></div></div><i class="leaf"></i><button class="bk-x" aria-label="先不说了">✕</button>`;
    root.append(veil, bk); pnl = bk;
    const l = bk.querySelector('.bk-l'), obl = bk.querySelector('.obl'), note = bk.querySelector('.onote'), nav = bk.querySelector('.bk-nav');
    const st = () => ({ color: Y.has('mp_color'), beak: Y.has('mp_beak'), act: Y.has('mp_act'), v1: Y.has('mp_v1') });
    const draw = () => {
      l.innerHTML = `<svg viewBox="0 0 400 300" class="bk-pic">${painting(st(), 400, 300)}<g transform="translate(334 ${296 - Y.CH_H(56)})">${Y.chara('shua', 56, { wear: Y.map.FOLK.shua.wear })}</g></svg>`;
      obl.innerHTML = SAY.map(([id, k]) => `<button class="obs${Y.has('mp_' + id) ? ' used' : ''}${id[0] === 'v' ? ' vague' : ''}" data-say="${id}">${Y.T(k)}${id[0] === 'v' && Y.has('mp_' + id) ? '<i class="qm">画不出来</i>' : ''}</button>`).join('');
      const got = SAY.slice(0, 3).filter(([id]) => Y.has('mp_' + id));
      note.innerHTML = got.length ? `<small>我的观察笔记</small><p>${got.map(([id, k]) => glowed(k, OB[id][2], OB[id][3])).join('')}</p>` : '';
      nav.innerHTML = Y.has('mp_done') ? `<button class="pill" data-v="hang">把画挂起来</button>` : '';
    };
    const close = () => { Y.hush(); veil.remove(); bk.remove(); pnl = null; busy = false; };
    bk.addEventListener('click', async e => {
      e.stopPropagation();
      if (e.target.closest('.bk-x')) { Y.sfx('tap'); close(); drawEasel(); return; }
      const gw = e.target.closest('.glow'); if (gw) { Y.story.jar(gw.dataset.j, gw); return; }
      if (e.target.closest('[data-v="hang"]')) { Y.sfx('win'); close(); drawEasel(); afterPaint(); return; }
      const b = e.target.closest('[data-say]'); if (!b || busy) return;
      const [id, k, sk] = SAY.find(s => s[0] === b.dataset.say);
      if (Y.has('mp_' + id) && id[0] !== 'v') { Y.sfx('soft'); Y.say(k); return; }
      busy = true; bk.classList.add('busy'); Y.hush(); Y.sfx('tap'); b.classList.add('sel');
      await Y.say(k);
      if (pnl !== bk) { busy = false; return; }
      Y.set('mp_' + id); draw(); Y.sfx(id[0] === 'v' ? 'soft' : 'pop');
      const q = bk.querySelector('.qq'); q.innerHTML = `<b>刷刷：</b>${Y.T(sk)}`;
      await Y.say(sk);
      if (['color', 'beak', 'act'].every(i => Y.has('mp_' + i)) && !Y.has('mp_done')) {
        Y.set('mp_done'); Y.sfx('win'); draw(); q.innerHTML = `<b>刷刷：</b>${Y.T('sh_done')}`;
        await Y.say('sh_done'); if (pnl === bk) { q.innerHTML = Y.T('md_note'); await Y.say('md_note'); }
      }
      busy = false; bk.classList.remove('busy');
    });
    draw(); Y.say('md_paint');
  };

  /* ───────── 草地为什么变颜色 ───────── */
  const afterPaint = async () => {
    drawBook();
    if (Y.has('mdq')) { tip.set('md_c'); return; }
    busy = true; svg.querySelector('.shua').classList.remove('want');
    Y.set('mdq');
    await Y.talk('squ', 'md_squ'); await Y.talk('shua', 'sh_q');
    busy = false; svg.querySelector('.sunstops').classList.add('on'); tip.set('md_c');
  };
  const tapFlower = async () => {
    if (busy) return;
    if (!Y.has('mp_done')) { Y.sfx('soft'); return; }
    const id = TIMES[t], [k, nm, , j, w] = TM[id];
    Y.sfx('ding');
    loupe(`${flower(0, 0, 1, t === 1)}`, 0, -20, 3.4, k, j, w);
    if (Y.has('mt_' + id)) { busy = true; await Y.say(k); busy = false; if (!Y.has('u5')) tip.set('tm_again'); return; }
    Y.set('mt_' + id); drawBook(); book.classList.remove('pop'); void book.offsetWidth; book.classList.add('pop');
    cap.insertAdjacentHTML('beforeend', `<small class="got">✓ ${nm}的小花记进了观察本</small>`);
    busy = true; await Y.say(k); busy = false;
    if (TIMES.every(i => Y.has('mt_' + i)) && !Y.has('u5')) finish();
  };
  const finish = async () => {
    busy = true; hideLoupe(); Y.sfx('win');
    await Y.talk('yeye', 'md_cdone'); await Y.talk('shua', 'sh_end');
    Y.set('u5'); Y.addTo('items', 'loupe'); drawEasel();
    const v = await Y.reward({ icon: Y.itemIcon('loupe'), title: '刷刷送你一个放大镜！', where: '你看清了小鸟，又找到了草地变颜色的秘密。放大镜已经放进衣橱里了。', next: Y.story.nextText(), go: '去衣橱拿上', ok: '回小岛', stay: '先留在草地' });
    busy = false;
    if (v === 'stay') { tip.set('md_back'); return; }
    Y.go(v === 'go' ? 'home' : 'map', 'from_meadow');
  };

  /* 拖太阳 */
  const dragSun = () => {
    const sun = svg.querySelector('.sun');
    let on = false;
    sun.addEventListener('pointerdown', e => { if (!Y.has('mdq') || busy) return; on = true; sun.setPointerCapture(e.pointerId); sun.style.transition = 'none'; e.stopPropagation(); });
    sun.addEventListener('pointermove', e => { if (!on) return; const p = Y.svgPt(svg, e), x = Math.max(SUN[0][0], Math.min(SUN[2][0], p.x)), u = (x - SUN[0][0]) / (SUN[2][0] - SUN[0][0]); sun.style.transform = `translate(${x}px, ${150 - Math.sin(u * Math.PI) * 80}px)`; });
    const up = e => { if (!on) return; on = false; const p = Y.svgPt(svg, e); let bi = 0; SUN.forEach(([x], i) => { if (Math.abs(p.x - x) < Math.abs(p.x - SUN[bi][0])) bi = i; }); hideLoupe(); setTime(bi); e.stopPropagation(); };
    sun.addEventListener('pointerup', up); sun.addEventListener('pointercancel', up);
  };

  Y.scenes.meadow = {
    mood: 'day',
    async build(r) {
      root = r;
      svg = Y.newSvg(r, '观察草地：池塘、芦苇、小画家刷刷的画架，草地上开着小花');
      const bg = Y.bake(scene(), -500, -300, 2024, 1200, MWDEFS);
      svg.innerHTML = `<defs>${MWDEFS}</defs>${bg.tag}${live()}<g class="kb" style="display:none;cursor:pointer"><g class="kbi"></g><ellipse data-part="color" cx="-8" cy="-26" rx="38" ry="32" fill="#fff" opacity=".001"/><ellipse data-part="beak" cx="46" cy="-38" rx="30" ry="22" fill="#fff" opacity=".001"/></g>
<g class="splash" transform="translate(570 404)"><path d="M-30 0 q8 -26 16 -4 q6 -30 14 -2 q8 -26 16 4" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse rx="44" ry="10" fill="none" stroke="#fff" stroke-width="3"/></g>
${easel()}<g class="squg"></g><g class="shua" style="cursor:pointer"></g><g class="meg"></g><g class="loupe" style="display:none" pointer-events="none"></g>`;
      tip = Y.yeyeTip(r, 'meadow', null, { fold: true });
      book = Y.el('div', 'obook'); r.appendChild(book);
      cap = Y.el('div', 'mcap'); cap.hidden = true; r.appendChild(cap);
      Y.backBtn(r);
      dragSun();
      cap.addEventListener('click', e => { e.stopPropagation(); const gw = e.target.closest('.glow'); if (gw) { Y.story.jar(gw.dataset.j, gw); return; } if (e.target.closest('.rp')) Y.say(cap.dataset.k); });
      book.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('[data-oc]'); if (!b) return; const [kind, id] = b.dataset.oc.split('_'); const k = kind === 'o' ? OB[id][0] : TM[id][0]; Y.sfx('tap'); Y.hush(); Y.say(k); showCap(k, kind === 'o' ? OB[id][2] : TM[id][3], kind === 'o' ? OB[id][3] : TM[id][4]); });
      svg.addEventListener('click', e => {
        const tg = e.target;
        const st = tg.closest('.sunstops [data-t]'); if (st) { if (!Y.has('mdq') || busy) return; hideLoupe(); setTime(+st.dataset.t); return; }
        if (tg.closest('.kb')) { const p = tg.closest('[data-part]'); tapBird(p ? p.dataset.part : null); return; }
        if (tg.closest('.shua') || tg.closest('.cvs')) {
          if (busy) return;
          if (Y.has('mo_act') && !Y.has('mp_done')) { Y.sfx('page'); openPaint(); return; }
          if (Y.has('mp_done') && !Y.has('mdq')) { Y.sfx('page'); openPaint(); return; }
          Y.sfx('tap'); const a = svg.querySelector('.shua .sa'); a.classList.remove('hop'); void a.getBoundingClientRect(); a.classList.add('hop');
          if (!Y.has('mo_act')) { tip.set(bird.state === 'perch' ? 'md_come' : 'md_in'); return; }
          Y.say(Y.has('u5') ? 'f_shua3' : 'md_c'); return;
        }
        if (tg.closest('.fspot')) { tapFlower(); return; }
        hideLoupe();
      });
      await bg.ready;
    },
    async enter() {
      busy = false; bird = { state: 'away' }; hideLoupe();
      const w = 74, H = Y.CH_H(w);
      svg.querySelector('.meg').innerHTML = `<g transform="translate(${540 - w / 2} ${612 - H})">${Y.me(w)}</g>`;
      const sw = 80, sH = Y.CH_H(sw);
      svg.querySelector('.shua').innerHTML = `<rect x="712" y="${556 - sH}" width="116" height="${sH + 10}" fill="#fff" opacity=".001"/><g transform="translate(${770 - sw / 2} ${560 - sH})"><g class="sa">${Y.chara('shua', sw, { wear: Y.map.FOLK.shua.wear })}</g></g><g transform="translate(770 ${548 - sH})"><g class="want-dot"><circle r="16" fill="#ff7fa3" stroke="#fff" stroke-width="4"/><text y="6" text-anchor="middle" fill="#fff" style="font:700 18px var(--body)">!</text></g></g>`;
      svg.querySelector('.squg').innerHTML = `<g transform="translate(${222 - 34} ${520 - Y.CH_H(68)})">${Y.chara('squ', 68)}</g>`;
      setTime(1, true); drawEasel(); drawBook();
      svg.querySelector('.shua').classList.toggle('want', Y.has('mo_act') && !Y.has('mp_done'));
      svg.querySelector('.sunstops').classList.toggle('on', Y.has('mdq'));
      if (Y.has('u5')) { tip.set('md_back'); later(2500, () => comeIn()); return; }
      if (Y.has('mp_done')) { if (Y.has('mdq')) tip.set('md_c'); else afterPaint(); later(1500, () => comeIn()); return; }
      if (Y.has('mo_act')) { tip.set('md_paint'); svg.querySelector('.shua').classList.add('want'); later(1200, () => comeIn()); return; }
      tip.set('md_in');
      later(4200, async () => {
        await comeIn();
        if (Y.has('mo_color') && Y.has('mo_beak')) { busy = true; tip.set('md_more'); later(2600, async () => { await dive(); Y.set('mo_act'); drawBook(); busy = false; loupe(kbird({ col: true, beak: 'long', fish: true }), 40, -34, 1.9, 'ob_act', 'yizhayan', '一眨眼'); await Y.say('md_saw', 'ob_act'); askPaint(); }); }
        else tip.set('md_come');
      });
    },
    leave() { Y.hush(); timers.forEach(clearTimeout); timers = []; if (pnl) { root.querySelectorAll('.bkv').forEach(e => e.remove()); pnl.remove(); pnl = null; } hideLoupe(); }
  };
}
