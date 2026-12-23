'use strict';
/* 拾字岛 · 第二单元 古诗山：三盏诗灯，三首古诗。读懂一句，画里就多一样东西 */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL;
  const PDEFS = `<linearGradient id="ptb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8e8d6"/><stop offset="1" stop-color="#efd2b8"/></linearGradient>
<linearGradient id="ppa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffcf4"/><stop offset="1" stop-color="#f6e7d0"/></linearGradient>
<linearGradient id="pday" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4ecff"/><stop offset="1" stop-color="#fff6e6"/></linearGradient>
<linearGradient id="pdusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9e8a"/><stop offset=".5" stop-color="#ffc79c"/><stop offset="1" stop-color="#fff0d2"/></linearGradient>
<linearGradient id="pmt" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#e3e4f7"/><stop offset=".45" stop-color="#b9bfe3"/><stop offset="1" stop-color="#8f98cc"/></linearGradient>
<linearGradient id="pmtL" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#fff6ee"/><stop offset=".45" stop-color="#ecdff0"/><stop offset="1" stop-color="#cdd0ee"/></linearGradient>
<linearGradient id="pfold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d86c0" stop-opacity="0"/><stop offset=".6" stop-color="#7d86c0" stop-opacity=".38"/><stop offset="1" stop-color="#7d86c0" stop-opacity=".1"/></linearGradient>
<radialGradient id="pbush" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="#ffd59a"/><stop offset=".6" stop-color="#f39a5c"/><stop offset="1" stop-color="#d9673f"/></radialGradient>
<radialGradient id="pbush2" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="#fff0a8"/><stop offset=".6" stop-color="#f5c25a"/><stop offset="1" stop-color="#d99a35"/></radialGradient>
<radialGradient id="pgn" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#f4f7c0"/><stop offset=".55" stop-color="#cfe08a"/><stop offset="1" stop-color="#9fbf62"/></radialGradient>
<clipPath id="pcl"><rect x="62" y="66" width="560" height="508" rx="6"/></clipPath>
<linearGradient id="dsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f3b80"/><stop offset=".55" stop-color="#7d70bd"/><stop offset="1" stop-color="#f3c9e4"/></linearGradient>
<linearGradient id="dlake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe8e0"/><stop offset=".5" stop-color="#86cfc0"/><stop offset="1" stop-color="#4fa89c"/></linearGradient>
<radialGradient id="djun" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#bfe9a8"/><stop offset=".6" stop-color="#6fbf8a"/><stop offset="1" stop-color="#3f8f72"/></radialGradient>
<radialGradient id="dmoon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe6" stop-opacity=".9"/><stop offset=".3" stop-color="#fff3c4" stop-opacity=".42"/><stop offset=".62" stop-color="#ffe9a8" stop-opacity=".13"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
<linearGradient id="ysky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2a5c"/><stop offset=".7" stop-color="#4b4a8f"/><stop offset="1" stop-color="#8a6fae"/></linearGradient>
<linearGradient id="yriv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d78b8"/><stop offset="1" stop-color="#3a5594"/></linearGradient>
<linearGradient id="ygr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f6b6a"/><stop offset="1" stop-color="#2c4c56"/></linearGradient>
<radialGradient id="ylamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset=".45" stop-color="#ffc870" stop-opacity=".45"/><stop offset="1" stop-color="#ffb050" stop-opacity="0"/></radialGradient>
<linearGradient id="psky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9b8ef"/><stop offset=".45" stop-color="#ffc3cf"/><stop offset="1" stop-color="#ffe2b8"/></linearGradient>
<linearGradient id="mslope" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe0b8"/><stop offset=".6" stop-color="#f0c08a"/><stop offset="1" stop-color="#d9965e"/></linearGradient>
<radialGradient id="mlan" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#fff6d0"/><stop offset=".6" stop-color="#ffb070"/><stop offset="1" stop-color="#ee6a50"/></radialGradient>`;

  /* ───────── 画框（三首诗共用） ───────── */
  const frame = () => `<rect x="-500" y="-300" width="2024" height="1200" fill="url(#ptb)"/>` + [...Array(14)].map((_, i) => `<path d="M-500 ${-260 + i * 80} Q512 ${-240 + i * 80} 1524 ${-264 + i * 80}" stroke="#e8c9a8" stroke-width="2" fill="none" opacity=".6"/>`).join('') +
    `<ellipse cx="342" cy="618" rx="320" ry="14" fill="url(#gsh)"/><rect x="42" y="46" width="600" height="548" fill="url(#ppa)" stroke="#e2c9a8" stroke-width="2"/><rect x="50" y="54" width="584" height="532" fill="none" stroke="#e8d3b8" stroke-width="1.5"/><rect x="24" y="26" width="636" height="26" rx="13" fill="url(#gwood)" stroke="${LINE}" stroke-width="2"/><rect x="24" y="588" width="636" height="26" rx="13" fill="url(#gwood)" stroke="${LINE}" stroke-width="2"/><path d="M36 33 H648 M36 595 H648" stroke="#fff0d8" stroke-width="3" stroke-linecap="round" opacity=".8"/>` +
    [[16, 39], [668, 39], [16, 601], [668, 601]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#e2656a" stroke="${LINE}" stroke-width="2"/><circle cx="${x - 4}" cy="${y - 4}" r="4" fill="#fff" opacity=".5"/>`).join('') +
    `<g transform="translate(1000 80) scale(.8)">${Y.cloudS(.6)}</g>`;
  const seal = (a, b) => `<g transform="translate(96 104)"><rect x="-17" y="-26" width="34" height="52" rx="4" fill="#e2555c"/><rect x="-14" y="-23" width="28" height="46" rx="3" fill="none" stroke="#fff" stroke-width="1.2" opacity=".7"/><text class="seal" y="-3" text-anchor="middle">${a}</text><text class="seal" y="19" text-anchor="middle">${b}</text></g>`;
  const ring = (x, y, cls, data) => `<g class="${cls}" ${data} transform="translate(${x} ${y})"><g class="pulse"><circle r="30" fill="#fff" opacity=".35"/><circle r="30" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="8 6"/><path d="M0 -10 V10 M-10 0 H10" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g><circle r="40" fill="transparent"/></g>`;

  Y.poemKit = { seal, ring };

  /* ═════════ 山行 ═════════ */
  const SP = 'M300 600 Q330 562 380 545 Q330 505 350 475 Q410 455 402 425 Q352 395 392 356 Q442 336 422 306 Q402 276 442 256 Q468 242 470 222';
  const SPOT = { foot: [154, 528], mid: [580, 450], top: [505, 236] };
  const MP = [[106, 556, .7], [160, 512, .62], [214, 562, .72], [266, 526, .6], [128, 470, .5]];
  const cottage = `<ellipse cy="12" rx="34" ry="7" fill="url(#gsh)"/><rect x="-22" y="-22" width="44" height="34" rx="5" fill="url(#gwall)" stroke="${LINE}" stroke-width="2.2"/><path d="M-32 -18 Q0 -54 32 -18 Q0 -26 -32 -18z" fill="#d9a96a" stroke="${LINE}" stroke-width="2.2"/><path d="M-24 -26 Q0 -44 24 -26" stroke="#f2cf98" stroke-width="3" fill="none"/><rect x="-6" y="-6" width="12" height="18" rx="5" fill="#a8695c"/><circle cx="13" cy="-6" r="5.5" fill="url(#gwin)" stroke="#fff" stroke-width="1.5"/><rect x="-22" y="8" width="44" height="4" fill="#e9dccb"/><g transform="translate(16 -40)">${[0, 1].map(i => `<circle class="smk" r="5" fill="#fff" style="animation-delay:${-i * 1.5}s"/>`).join('')}</g>`;
  const pmap = (x, y, sc, i) => `<g class="pm" data-m="${i}" transform="translate(${x} ${y}) scale(${sc})"><ellipse cy="6" rx="42" ry="10" fill="url(#gsh)"/><path d="M-6 5 Q-3 -16 -7 -30 H7 Q3 -16 6 5z" fill="url(#gwood)" ${OL}/><g class="pg">${Y.crown('pgn')}</g><g class="pr">${Y.crown('gmaple')}</g><circle class="ring2" cy="-44" r="54" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="8 6"/><rect x="-48" y="-90" width="96" height="100" fill="transparent"/></g>`;
  const shanStatic = () => `<path d="M62 300 Q140 230 220 262 Q300 206 380 250 Q460 196 540 240 Q590 220 622 236 V574 H62z" fill="#eef0fa" opacity=".85"/><path d="M62 380 Q160 300 250 330 Q340 270 450 320 Q540 280 622 330 V574 H62z" fill="#e0e1f4" opacity=".95"/>
<path d="M62 600 Q200 330 395 158 Q428 132 458 158 Q560 270 660 600z" fill="url(#pmt)" stroke="${LINE}" stroke-width="2.2"/>
<path d="M426 141 Q446 144 458 158 Q560 270 660 600 L470 600 Q478 430 446 318 Q420 226 426 141z" fill="url(#pmtL)"/>
<path d="M426 141 Q420 226 446 318 Q478 430 470 600" fill="none" stroke="#fffaf2" stroke-width="3" opacity=".75"/>
<path d="M398 166 Q330 252 300 372 Q296 300 318 246 Q350 200 398 166z" fill="url(#pfold)"/><path d="M332 252 Q252 340 216 470 Q214 392 246 336 Q282 286 332 252z" fill="url(#pfold)"/><path d="M276 372 Q214 452 180 584 Q170 498 200 444 Q232 398 276 372z" fill="url(#pfold)"/>
<path d="M452 232 Q500 300 512 380 Q490 330 470 300 Q456 268 452 232z" fill="#a9b0dc" opacity=".35"/><path d="M500 360 Q550 430 566 520 Q540 470 520 430 Q506 398 500 360z" fill="#a9b0dc" opacity=".3"/>
<path d="M76 584 Q210 334 395 162" fill="none" stroke="#fff" stroke-width="4" opacity=".55"/><path d="M462 164 Q560 274 652 584" fill="none" stroke="#ffe7cf" stroke-width="5" opacity=".7"/>
<path d="M395 158 Q428 132 458 158 Q468 168 474 182 Q464 176 455 184 Q446 172 434 182 Q424 170 412 180 Q402 172 388 176 Q390 168 395 158z" fill="#fbfcff" stroke="${LINE}" stroke-width="1.6" stroke-linejoin="round"/><path d="M404 156 Q426 140 446 154" stroke="#fff" stroke-width="3" fill="none" opacity=".9" stroke-linecap="round"/>
${[[262, 470, .9], [470, 470, .8], [318, 300, .7], [552, 352, .7], [214, 540, .8]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="4" rx="18" ry="5" fill="#5a5f94" opacity=".2"/><path d="M-16 3 Q-18 -8 -6 -12 Q6 -16 15 -6 Q19 2 9 5z" fill="#d3d6ee" stroke="${LINE}" stroke-width="1.8"/><path d="M-9 -7 Q-2 -11 6 -9" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`).join('')}
${[[248, 404, 'pbush', .8], [334, 252, 'pbush2', .6], [476, 404, 'pbush', .75], [520, 300, 'pbush2', .62], [292, 488, 'pbush2', .7], [596, 530, 'pbush', .7], [366, 196, 'pbush', .5]].map(([x, y, g, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="6" rx="30" ry="7" fill="#5a5f94" opacity=".22"/>${Y.union([[-16, -6, 14], [0, -14, 17], [16, -6, 13]], `url(#${g})`, 2)}<ellipse cx="-4" cy="-22" rx="8" ry="4" fill="#fff" opacity=".55"/></g>`).join('')}
<path d="M300 330 q14 -6 28 0 M450 300 q12 -5 24 0 M220 440 q16 -6 32 0 M500 420 q14 -5 28 0" stroke="#8c96c9" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/>`;
  const SHAN = {
    id: 'shan', t: '山行', a: '〔唐〕杜牧', seal: ['山', '行'], mood: 'poem',
    lines: ['远上寒山石径<span data-k="xie">斜</span>', '<span data-k="bai">白云生处</span>有人家', '停车<span data-k="zuo">坐</span>爱枫林晚', '霜叶<span data-k="yu">红于</span>二月花'],
    keys: ['l0', 'l1', 'l2', 'l3'], full: 'full',
    art: () => `<rect x="62" y="66" width="560" height="508" fill="url(#pday)"/><g class="dusk"><rect x="62" y="66" width="560" height="508" fill="url(#pdusk)"/><circle cx="560" cy="300" r="80" fill="url(#hsun)"/><circle cx="560" cy="300" r="24" fill="#ffb36b" opacity=".9"/></g><circle class="dayS" cx="566" cy="118" r="80" fill="url(#hsun)"/>
${[[150, 130, 0], [176, 118, -1], [200, 136, -2]].map(([x, y, d]) => `<g transform="translate(${x} ${y})"><g class="flit" style="animation-delay:${d}s"><path d="M-7 0 Q-3.5 -4.5 0 0 Q3.5 -4.5 7 0" stroke="#7a6a8a" stroke-width="2" fill="none" stroke-linecap="round"/></g></g>`).join('')}
@STATIC@<g class="drift"><ellipse cx="210" cy="338" rx="170" ry="13" fill="#fff" opacity=".6"/></g>
<path class="spB" pathLength="100" d="${SP}" fill="none" stroke="#a8977f" stroke-width="13" stroke-linecap="round" opacity=".55"/><path class="spA" pathLength="100" d="${SP}" fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"/>
<g transform="translate(462 196)"><g class="drift">${Y.cloudS(.62)}</g></g><g transform="translate(555 236)"><g class="drift" style="animation-delay:-2.5s">${Y.cloudS(.5)}</g></g><g transform="translate(392 214)"><g class="drift" style="animation-delay:-5s">${Y.cloudS(.4)}</g></g>
${seal('山', '行')}
<g class="phouse" transform="translate(505 236)"><g class="ph">${cottage}</g></g>${MP.map(([x, y, sc], i) => pmap(x, y, sc, i)).join('')}${Object.keys(SPOT).map(id => ring(SPOT[id][0], SPOT[id][1], 'hs', `data-s="${id}"`)).join('')}
<g class="cart"><g transform="scale(.9)"><ellipse cy="2" rx="54" ry="7" fill="url(#gsh)"/><path d="M-36 -26 V-80 Q4 -100 40 -80 V-26" fill="none" stroke="#a8744c" stroke-width="3"/>
<g transform="translate(0 -26)">${Y.me(40).replace('<svg ', '<svg x="-20" y="-58" ')}</g>
<path d="M-40 -80 Q4 -104 44 -80 Q4 -92 -40 -80z" fill="#ff9fb4" stroke="${LINE}" stroke-width="2"/><path d="M-44 -26 H40 V-16 H-44z" fill="url(#gwood)" stroke="${LINE}" stroke-width="2"/><path d="M-44 -22 L-66 -32" stroke="#a8744c" stroke-width="4" stroke-linecap="round"/>
<g transform="translate(6 -14)"><g class="wh"><circle r="17" fill="none" stroke="#8a5a3a" stroke-width="5"/><path d="M-17 0 H17 M0 -17 V17 M-12 -12 L12 12 M12 -12 L-12 12" stroke="#a8744c" stroke-width="2.5"/></g><circle r="4" fill="#8a5a3a"/></g></g></g>
<g class="pb" transform="translate(560 528)"><path d="M40 40 Q10 10 -24 -6 M8 22 Q4 2 16 -14" stroke="#8a5a4a" stroke-width="4" fill="none" stroke-linecap="round"/>${[[-24, -6], [16, -14], [-4, 4], [24, 14]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<circle cx="${(7 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(7 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="6" fill="#ffc6da" stroke="#e88aaa" stroke-width="1"/>`).join('')}<circle r="3" fill="#ffd166"/></g>`).join('')}<g transform="translate(0 -44)"><rect x="-44" y="-17" width="88" height="34" rx="17" fill="#fff" stroke="#f3b9cb" stroke-width="2"/><text class="ptg" y="7" text-anchor="middle">二月花</text></g></g>
<g class="ptag" transform="translate(178 404)"><rect x="-36" y="-17" width="72" height="34" rx="17" fill="#fff" stroke="#f3b9cb" stroke-width="2"/><text class="ptg" y="7" text-anchor="middle">霜叶</text></g>`,
    statics: shanStatic,
    reset(v) { v.querySelector('.phouse').setAttribute('transform', 'translate(505 236)'); },
    line(i, c) {
      if (i === 0) { c.cls('s0'); c.say('l0', 's_t0'); c.tip('s_t0', true); c.after(2600, () => c.next()); }
      if (i === 1) { c.cls('s1'); c.say('l1', 's_t1'); c.tip('s_t1', true); c.wait(); }
      if (i === 2) { c.cls('s2go'); c.say('l2', 's_car'); c.tip('s_car', true); c.wait(); }
      if (i === 3) { c.cls('s3'); c.say('l3', 's_t3'); c.tip('s_t3', true); c.red = 0; c.wait(); }
    },
    tap(e, c) {
      const sp = e.target.closest('.hs');
      if (sp && c.step === 1 && c.has('s1')) {
        const id = sp.dataset.s, [x, y] = SPOT[id], ph = c.v.querySelector('.ph');
        c.v.querySelector('.phouse').setAttribute('transform', `translate(${x} ${y})`);
        ph.classList.remove('land', 'nope'); void ph.getBoundingClientRect();
        if (id === 'top') { ph.classList.add('land'); c.uncls('s1'); Y.sfx('pop'); c.tip('s_tok'); c.next(); }
        else { ph.classList.add('nope'); c.lit('bai'); Y.sfx('soft'); c.tip(id === 'foot' ? 's_tfoot' : 's_tmid'); }
        return;
      }
      /* 第三句：小车一直在走，点它才停——“停车” */
      if (c.step === 2 && c.has('s2go')) {
        if (e.target.closest('.cart')) { c.uncls('s2go'); c.cls('s2'); Y.sfx('pop'); c.lit('zuo'); c.say('s_zuo'); c.after(2300, () => c.tip('s_zuo', true)); c.after(4300, () => { Y.story.jar('zuo'); c.next(); }); }
        else { Y.sfx('soft'); c.tip('s_car'); }
        return;
      }
      const mp = e.target.closest('.pm');
      if (mp && c.step === 3 && !mp.classList.contains('red')) {
        mp.classList.add('red'); Y.sfx('pop'); c.red++;
        if (c.red === MP.length) { c.cls('s4'); c.lit('yu'); Y.story.jar('hongyu'); c.tip('s_yu', true); c.finish('s_yu'); }
      }
    }
  };

  /* ═════════ 望洞庭 ═════════ */
  const DONG = {
    id: 'dong', t: '望洞庭', a: '〔唐〕刘禹锡', mood: 'poem',
    lines: ['湖光秋月<span data-k="he">两相和</span>', '潭面<span data-k="wu">无风</span><span data-k="jing">镜未磨</span>', '<span data-k="yao">遥望</span>洞庭山水翠', '<span data-k="pan">白银盘</span>里一<span data-k="luo">青螺</span>'],
    keys: ['d_l0', 'd_l1', 'd_l2', 'd_l3'], full: 'd_full',
    statics: () => {
      Y.reseed(41); let m = '';
      for (let i = 0; i < 40; i++) m += `<circle cx="${(62 + Y.rnd() * 560) | 0}" cy="${(70 + Y.rnd() * 200) | 0}" r="${(.8 + Y.rnd() * 1.6).toFixed(1)}" fill="#fff" opacity="${(.4 + Y.rnd() * .6).toFixed(2)}"/>`;
      m += `<path d="M62 300 Q140 262 210 290 Q300 256 380 286 Q470 262 560 284 Q600 276 622 282 V320 H62z" fill="#4f8a8c"/><path d="M62 310 Q180 286 300 302 Q440 284 622 300 V320 H62z" fill="#6fae9e"/>`;
      m += `<rect x="62" y="300" width="560" height="280" fill="url(#dlake)"/><path d="M62 302 Q340 292 622 302" stroke="#fff" stroke-width="2" opacity=".6"/>`;
      /* 君山：小小的、青青的，像一只螺 */
      m += `<g transform="translate(190 372)"><ellipse cy="16" rx="70" ry="10" fill="#5a7fb8" opacity=".35"/><path d="M-60 8 Q-48 -30 -14 -48 Q0 -60 14 -48 Q48 -30 60 8 Q0 18 -60 8z" fill="url(#djun)" ${OL}/><path d="M-46 -6 Q0 -18 46 -6 M-34 -24 Q0 -34 34 -24 M-20 -40 Q0 -48 20 -40" stroke="#3f8f72" stroke-width="2" fill="none" opacity=".6"/><path d="M-40 -14 Q-30 -36 -12 -44" stroke="#e6ffd8" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/><g transform="translate(6 -50)"><rect x="-5" y="-8" width="10" height="8" fill="#fff6ee" stroke="${LINE}" stroke-width="1"/><path d="M-9 -8 L0 -14 L9 -8z" fill="#d9534f" stroke="${LINE}" stroke-width="1"/></g><path d="M-60 8 Q0 34 60 8 Q0 26 -60 8z" fill="#3f8f72" opacity=".35"/></g>`;
      /* 近处的岸：石头、芦苇，松果坐在石头上看湖 */
      m += `<path d="M62 540 Q160 520 260 538 Q330 548 380 574 H62z" fill="#6f7fb0"/><path d="M430 574 Q500 536 622 530 V574z" fill="#6f7fb0"/>`;
      for (let i = 0; i < 14; i++) { const x = 70 + i * 14 + (i > 7 ? 360 : 0), h = 40 + (i * 17) % 34; m += `<path d="M${x} 574 Q${x + 4} ${574 - h * .6} ${x - 2} ${574 - h}" stroke="#4f6a5a" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="${x - 2}" cy="${574 - h - 6}" rx="3.4" ry="9" fill="#c9a77a"/>`; }
      return m;
    },
    art: () => `<g class="pz"><rect x="62" y="66" width="560" height="240" fill="url(#dsky)"/>${[...Array(10)].map((_, i) => `<circle class="tw" cx="${80 + i * 54}" cy="${90 + (i * 37) % 160}" r="2" fill="#fff" style="animation-delay:${-i * .4}s"/>`).join('')}
<g class="moon" style="cursor:pointer"><circle cx="520" cy="196" r="70" fill="url(#dmoon)"/><circle cx="520" cy="196" r="28" fill="#fffbe6" ${OL}/><circle cx="512" cy="188" r="5" fill="#f3e6b8"/><circle cx="528" cy="204" r="3.6" fill="#f3e6b8"/><circle cx="520" cy="196" r="44" fill="transparent"/></g>
@STATIC@
<g class="mref">${[...Array(9)].map((_, i) => `<rect x="${520 - 26 + (i % 3) * 6}" y="${314 + i * 24}" width="${52 - (i % 3) * 12}" height="5" rx="2.5" fill="#fffbe6" class="tw" style="animation-delay:${-i * .3}s;opacity:.8"/>`).join('')}<ellipse cx="520" cy="420" rx="60" ry="120" fill="url(#dmoon)" opacity=".5"/></g>
<g class="rip">${[...Array(16)].map((_, i) => `<g transform="translate(${90 + (i * 97) % 500} ${330 + (i * 53) % 200})"><path class="wv" d="M0 0 q10 -7 20 0 t20 0 t20 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" style="animation-delay:${-i * .35}s"/></g>`).join('')}</g>
<g class="haze"><ellipse cx="400" cy="420" rx="260" ry="80" fill="#fff" opacity=".22"/><ellipse cx="300" cy="460" rx="160" ry="40" fill="#fff" opacity=".16"/></g>
<g class="plate"><g transform="translate(-62 -12)"><ellipse cx="400" cy="440" rx="250" ry="104" fill="none" stroke="#fff" stroke-width="7" opacity=".85"/><ellipse cx="400" cy="440" rx="236" ry="96" fill="none" stroke="#dfe8ff" stroke-width="3"/><path d="M200 400 Q300 360 420 356" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/></g></g>
<g class="jlab" transform="translate(190 414)"><rect x="-30" y="-15" width="60" height="30" rx="15" fill="#fff" opacity=".92" stroke="#6fbf8a" stroke-width="2"/><text class="ptg" y="6" text-anchor="middle" fill="#3f8f72" font-size="18">君山</text></g><g class="luo"><path d="M190 352 m-4 0 a4 4 0 1 1 8 0 a8 8 0 1 1 -16 0 a14 14 0 1 1 28 0 a22 22 0 1 1 -44 0" stroke="#e6ffd8" stroke-width="3" fill="none" stroke-linecap="round"/></g>
<g class="wind" style="cursor:pointer"><g class="wd"><g transform="translate(372 404)"><path d="M-30 6 Q-34 -18 -10 -20 Q0 -36 18 -24 Q38 -24 34 0 Q40 18 18 18 H-18 Q-34 18 -30 6z" fill="#f4f8ff" ${OL}/><circle cx="-4" cy="-2" r="2.6" fill="${LINE}"/><circle cx="10" cy="-2" r="2.6" fill="${LINE}"/><ellipse cx="-10" cy="6" rx="5" ry="3" fill="url(#gbl)"/><ellipse cx="18" cy="6" rx="5" ry="3" fill="url(#gbl)"/><circle cx="3" cy="8" r="3.6" fill="#ff9fb8" stroke="${LINE}" stroke-width="1.4"/><path d="M-36 4 q-16 -4 -30 2 M-38 14 q-14 2 -26 10 M-34 -8 q-14 -8 -28 -4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><circle r="46" fill="transparent"/></g></g></g>
<g class="tgt" data-t="lake">${ring(400, 452, '', '')}</g><g class="tgt" data-t="mtn">${ring(190, 338, '', '')}</g>
<g class="tg" data-g="pan" style="transform:translate(330px,540px)"><g class="tgi"><rect x="-48" y="-18" width="96" height="36" rx="18" fill="#fff" stroke="#9fb6e2" stroke-width="3"/><text class="ptg" y="7" text-anchor="middle" fill="#5a7ab8">白银盘</text><rect x="-50" y="-20" width="100" height="40" fill="transparent"/></g></g>
<g class="tg" data-g="luo" style="transform:translate(460px,540px)"><g class="tgi"><rect x="-40" y="-18" width="80" height="36" rx="18" fill="#fff" stroke="#6fbf8a" stroke-width="3"/><text class="ptg" y="7" text-anchor="middle" fill="#3f8f72">青螺</text><rect x="-42" y="-20" width="84" height="40" fill="transparent"/></g></g>
${Y.chara('squ', 50).replace('<svg ', '<svg x="520" y="482" ')}</g>${seal('洞', '庭')}`,
    reset(v) { v.querySelectorAll('.tg').forEach(g => { g.classList.remove('sel', 'put', 'no'); g.style.transform = g.dataset.g === 'pan' ? 'translate(330px,540px)' : 'translate(460px,540px)'; }); },
    line(i, c) {
      if (i === 0) { c.say('d_l0', 'd_t0'); c.tip('d_t0', true); c.wait(); }
      if (i === 1) { c.say('d_l1', 'd_t1'); c.tip('d_t1', true); c.wait(); }
      if (i === 2) { c.say('d_l2', 'd_t2'); c.tip('d_t2', true); c.wait(); }
      if (i === 3) { c.cls('s3'); c.say('d_l3', 'd_t3'); c.tip('d_t3', true); c.put = {}; c.sel = ''; c.wait(); }
    },
    tap(e, c) {
      const v = c.v;
      if (c.step === 0 && c.waiting) { if (e.target.closest('.moon')) { c.cls('lit0'); c.lit('he'); Y.sfx('ding'); c.tip('d_he', true); c.next(); } else { Y.sfx('soft'); c.lit('he'); c.tip('d_xmoon'); } return; }
      if (c.step === 1 && c.waiting) { if (e.target.closest('.wind')) { c.cls('calm'); c.lit('jing'); Y.sfx('whoosh'); c.tip('d_jing', true); c.next(); } else { Y.sfx('soft'); c.lit('wu'); c.tip('d_xwind'); } return; }
      if (c.step === 2 && c.waiting && e.target.closest('.pz')) { c.cls('far'); c.lit('yao'); Y.sfx('whoosh'); Y.story.jar('yaowang'); c.after(1800, () => { c.tip('d_yao', true); c.next(); }); return; }
      if (c.step !== 3 || !c.waiting) return;
      const tg = e.target.closest('.tg');
      if (tg && !tg.classList.contains('put')) { v.querySelectorAll('.tg').forEach(g => g.classList.toggle('sel', g === tg)); c.sel = tg.dataset.g; Y.sfx('tap'); Y.say(tg.dataset.g === 'pan' ? 'd_wpan' : 'd_wluo'); return; }
      const tt = e.target.closest('.tgt');
      if (!tt) return;
      if (!c.sel) { c.tip('d_pick', true); return; }
      const want = { pan: 'lake', luo: 'mtn' }[c.sel], g = v.querySelector(`[data-g="${c.sel}"]`);
      if (tt.dataset.t !== want) { Y.sfx('soft'); g.classList.remove('no'); void g.getBoundingClientRect(); g.classList.add('no'); c.lit(c.sel); c.tip(c.sel === 'pan' ? 'd_xpan' : 'd_xluo', true); return; }
      const [x, y] = want === 'lake' ? [400, 452] : [190, 292];
      g.style.transform = `translate(${x}px,${y}px)`; g.classList.remove('sel'); g.classList.add('put'); Y.sfx('pop');
      c.put[c.sel] = 1; c.cls(want === 'lake' ? 'plateOn' : 'luoOn'); c.sel = '';
      if (c.put.pan && c.put.luo) { c.uncls('s3'); c.tip('d_end', true); c.finish('d_end'); }
      else c.tip(want === 'lake' ? 'd_okpan' : 'd_okluo', true);
    }
  };

  /* ═════════ 夜书所见 ═════════ */
  const GC = [[386, 530], [452, 536], [522, 534], [592, 530]];
  const LS = { river: [300, 334], house: [548, 440], fence: [470, 496] };
  const clump = (x, y, i) => `<g class="ygc" data-g="${i}" transform="translate(${x} ${y})"><rect x="-32" y="-58" width="64" height="74" fill="#fff" opacity=".001"/><ellipse cx="0" cy="7" rx="25" ry="7" fill="#2c5a40" opacity=".55"/>${i === 2 ? `<g class="notes" pointer-events="none"><circle class="nglow" cy="-30" r="34" fill="url(#ylamp)"/>${['♪', '♫', '♪'].map((n, j) => `<text class="ynote" x="${-30 + j * 26}" y="${-50 - (j % 2) * 12}" font-size="36" fill="#ffe08a" text-anchor="middle" style="animation-delay:${j * .4}s">${n}</text>`).join('')}</g><circle class="gring" r="40" cy="-14" fill="none" stroke="#ffe08a" stroke-width="4" stroke-dasharray="8 7"/>` : ''}<g class="gci">${[-16, -8, 0, 8, 16].map((d, j) => `<path d="M${d} 6 Q${d + (j - 2) * 3} -14 ${d + (j - 2) * 8} -${26 + (j % 2) * 8}" stroke="${['#6fae7a', '#8fc98a', '#5e9c6c'][j % 3]}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}</g>${i === 2 ? `<g class="cri"><ellipse cx="2" cy="-6" rx="9" ry="5" fill="#8a5a3a" stroke="${LINE}" stroke-width="1.4"/><circle cx="-7" cy="-8" r="4" fill="#6a4030" stroke="${LINE}" stroke-width="1.2"/><path d="M-9 -11 Q-18 -26 -26 -24 M-8 -12 Q-14 -28 -6 -32" stroke="${LINE}" stroke-width="1.2" fill="none"/><path d="M6 -2 l8 6 M0 -2 l-2 7" stroke="${LINE}" stroke-width="1.4"/></g>` : ''}<rect x="-26" y="-40" width="52" height="50" fill="transparent"/></g>`;
  const YE = {
    id: 'ye', t: '夜书所见', a: '〔宋〕叶绍翁', mood: 'poem',
    lines: ['<span data-k="xiao">萧萧</span>梧叶送寒声', '江上秋风动<span data-k="ke">客情</span>', '知有儿童<span data-k="tiao">挑</span><span data-k="cu">促织</span>', '夜深<span data-k="li">篱落</span>一灯明'],
    keys: ['y_l0', 'y_l1', 'y_l2', 'y_l3'], full: 'y_full',
    statics: () => {
      Y.reseed(53); let m = `<rect x="62" y="66" width="560" height="508" fill="url(#ysky)"/>`;
      for (let i = 0; i < 46; i++) m += `<circle cx="${(62 + Y.rnd() * 560) | 0}" cy="${(70 + Y.rnd() * 200) | 0}" r="${(.8 + Y.rnd() * 1.6).toFixed(1)}" fill="#fff" opacity="${(.4 + Y.rnd() * .6).toFixed(2)}"/>`;
      m += `<g transform="translate(540 126)"><circle r="84" fill="url(#dmoon)"/><path d="M8 -30 A30 30 0 1 0 8 30 A38 38 0 0 1 8 -30z" fill="#fff6c9" stroke="${LINE}" stroke-width="1.8" stroke-linejoin="round"/><path d="M-2 -24 A24 24 0 0 0 -16 10" stroke="#fff" stroke-width="3" fill="none" opacity=".85" stroke-linecap="round"/><path d="M-19 -2 q3.5 3 7 0" stroke="${LINE}" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="-17" cy="7" rx="4.2" ry="2.6" fill="#ffb3c1" opacity=".8"/><circle cx="-9" cy="-14" r="2.2" fill="#f1e2a8"/><circle cx="-6" cy="16" r="1.6" fill="#f1e2a8"/>${Y.sparkle(-40, -30, .6, '#fff6c9')}${Y.sparkle(30, 28, .45, '#fff6c9')}</g>`;
      m += `<path d="M62 270 Q150 236 250 262 Q360 230 460 258 Q560 240 622 252 V300 H62z" fill="#2f3a6e"/>`;
      m += `<path d="M62 288 Q300 276 622 292 V378 Q300 392 62 370z" fill="url(#yriv)"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${530 - i * 3}" y="${296 + i * 16}" width="${26 - i * 3}" height="3.4" rx="1.7" fill="#fff6c9" opacity=".7"/>`).join('')}`;
      m += `<path d="M62 364 Q300 384 622 370 V574 H62z" fill="url(#ygr)"/>`;
      /* 小屋 */
      m += `<g transform="translate(548 448)"><ellipse cy="6" rx="66" ry="9" fill="#000" opacity=".18"/><rect x="-46" y="-44" width="92" height="50" rx="4" fill="#d8c4a8" ${OL}/><path d="M-60 -40 Q0 -96 60 -40 Q0 -52 -60 -40z" fill="#c9a26a" ${OL}/>${[-44, -30, -16, 0, 16, 30, 44].map(x => `<path d="M${x} -46 l-4 -8" stroke="#a8844e" stroke-width="2"/>`).join('')}<rect x="-34" y="-28" width="20" height="34" rx="3" fill="#7a5a4a"/><rect x="6" y="-30" width="26" height="20" rx="3" fill="#3c4466" stroke="${LINE}" stroke-width="1.6"/><path d="M19 -30 V-10 M6 -20 H32" stroke="#8a7a6a" stroke-width="1.6"/></g>`;
      /* 篱笆 */
      m += `<g>${[...Array(18)].map((_, i) => { const x = 366 + i * 14; return `<path d="M${x} 516 V${474 + (i % 3) * 4}" stroke="#9a7a58" stroke-width="5" stroke-linecap="round"/><path d="M${x} 516 V${474 + (i % 3) * 4}" stroke="#c9a77a" stroke-width="2" stroke-linecap="round"/>`; }).join('')}<path d="M360 486 Q480 480 616 488 M360 502 Q480 498 616 504" stroke="#9a7a58" stroke-width="4" fill="none"/></g>`;
      return m;
    },
    art: () => `@STATIC@
<g class="wt" style="cursor:pointer"><g class="wti"><path d="M132 574 Q140 420 128 300 Q126 260 140 230 L156 232 Q148 300 156 420 Q160 520 168 574z" fill="url(#gwood)" ${OL}/><path d="M140 300 Q110 270 96 240 M150 330 Q180 300 200 280" stroke="#a8744c" stroke-width="6" fill="none" stroke-linecap="round"/>
${[[90, 220, 1], [150, 180, 1.2], [210, 222, 1], [120, 268, .9], [190, 276, .9], [150, 236, 1.1], [70, 270, .8], [232, 270, .8]].map(([x, y, s], i) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${(i * 47) % 60 - 30})"><path d="M0 26 C-34 6 -34 -22 -12 -24 Q-4 -24 0 -14 Q4 -24 12 -24 C34 -22 34 6 0 26z" fill="${['#e8b04a', '#d9903a', '#f2c766', '#c97a34'][i % 4]}" ${OL}/><path d="M0 24 V-14 M0 4 L-14 -8 M0 4 L14 -8" stroke="#a8642a" stroke-width="1.4" fill="none"/></g>`).join('')}<rect x="60" y="150" width="200" height="420" fill="transparent"/></g></g>
<g class="fall">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<g class="fl" style="--x:${(i - 4.5) * 26}px;animation-delay:${(i * .12).toFixed(2)}s"><g transform="translate(${100 + i * 14} ${200 + (i % 4) * 22}) scale(.85)"><path d="M0 26 C-34 6 -34 -22 -12 -24 Q-4 -24 0 -14 Q4 -24 12 -24 C34 -22 34 6 0 26z" fill="${['#e8b04a', '#d9903a', '#f2c766'][i % 3]}" stroke="${LINE}" stroke-width="2"/></g></g>`).join('')}</g>
<g class="ke" style="cursor:pointer"><g class="bob"><g transform="translate(372 340)"><path d="M-54 -2 H54 Q46 18 24 20 H-24 Q-46 18 -54 -2z" fill="url(#gwood)" ${OL}/><path d="M-30 -2 Q-34 -20 -20 -22 H20 Q34 -20 30 -2" fill="#c9a26a" ${OL}/>${Y.chara('lizi', 46).replace('<svg ', '<svg x="-23" y="-58" ')}<path d="M-20 -46 L0 -62 L20 -46 Q0 -42 -20 -46z" fill="url(#gstraw)" ${OL}/><path d="M54 -2 L76 -40" stroke="#a8744c" stroke-width="3"/><rect x="-60" y="-70" width="120" height="94" fill="transparent"/></g></g></g>
<g class="think"><g transform="translate(430 196)"><circle cx="-34" cy="70" r="5" fill="#fff"/><circle cx="-22" cy="54" r="8" fill="#fff"/><path d="M-50 20 Q-60 -10 -30 -18 Q-16 -42 14 -30 Q44 -40 54 -10 Q74 6 50 28 Q30 44 0 34 Q-34 44 -50 20z" fill="#fff" ${OL}/><g transform="translate(2 8)"><rect x="-16" y="-10" width="32" height="22" rx="3" fill="url(#gwall)" stroke="${LINE}" stroke-width="1.4"/><path d="M-22 -8 L0 -24 L22 -8z" fill="#ff8a8a" stroke="${LINE}" stroke-width="1.4"/><rect x="-4" y="0" width="8" height="12" rx="2" fill="#c07c70"/><circle cx="10" cy="-2" r="3" fill="#ffe7a8"/>${Y.heartP(26, -14, 1.4, '#ff8fab')}<circle class="smk" cx="14" cy="-22" r="3" fill="#ddd"/></g></g></g>
${GC.map(([x, y], i) => clump(x, y, i)).join('')}
<g class="kids2">${Y.chara('doudou', 44, { wear: { head: 'cap' } }).replace('<svg ', '<svg x="474" y="490" ')}${Y.chara('mianmian', 42).replace('<svg ', '<svg x="548" y="494" ')}<path d="M508 540 Q520 520 530 524" stroke="#b9d88a" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
${Object.keys(LS).map(id => ring(LS[id][0], LS[id][1], 'ls', `data-s="${id}"`)).join('')}
<g class="deep" pointer-events="none"><rect x="62" y="66" width="560" height="508" fill="#0e1430" opacity=".45"/><circle cx="470" cy="496" r="130" fill="url(#ylamp)"/></g>
<g class="lamp" transform="translate(470 496)"><g class="lmi"><circle r="40" fill="url(#ylamp)"/><path d="M0 -26 V-16" stroke="#a8744c" stroke-width="2"/><ellipse rx="11" ry="13" fill="url(#mlan)" stroke="${LINE}" stroke-width="1.6"/><rect x="-6" y="-17" width="12" height="5" rx="2" fill="#d9534f" stroke="${LINE}" stroke-width="1"/><rect x="-6" y="12" width="12" height="5" rx="2" fill="#d9534f" stroke="${LINE}" stroke-width="1"/></g></g>${seal('夜', '书')}`,
    reset() { },
    line(i, c) {
      if (i === 0) { c.say('y_l0', 'y_t0'); c.tip('y_t0', true); c.wait(); }
      if (i === 1) { c.say('y_l1', 'y_t1'); c.tip('y_t1', true); c.wait(); }
      if (i === 2) { c.cls('s2'); c.say('y_l2', 'y_t2'); c.tip('y_t2', true); c.wait(); c.chirp(); }
      if (i === 3) { c.cls('s3'); c.say('y_l3', 'y_t3'); c.tip('y_t3', true); c.wait(); }
    },
    tap(e, c) {
      const v = c.v;
      if (c.step === 0 && c.waiting && e.target.closest('.wt')) { c.cls('shake2'); Y.sfx('rustle'); c.lit('xiao'); Y.story.jar('xiaoxiao'); c.after(900, () => { c.tip('y_xiao', true); c.next(); }); return; }
      if (c.step === 1 && c.waiting && e.target.closest('.ke')) { c.cls('home2'); Y.sfx('ding'); c.lit('ke'); c.tip('y_ke', true); c.next(); return; }
      if (c.step === 2 && c.waiting) {
        let g = e.target.closest('.ygc');
        /* 没正好点在草上（点在篱笆、地面上）：草丛那一带就算点了最近的那丛 */
        if (!g) {
          const m = v.getScreenCTM(); if (!m) return;
          const pt = v.ownerSVGElement.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(m.inverse());
          if (p.x < 340 || p.x > 640 || p.y < 450 || p.y > 580) return;
          let best = 1e9; v.querySelectorAll('.ygc').forEach(k => { const [x, y] = GC[+k.dataset.g], d = Math.hypot(p.x - x, p.y - (y - 18)); if (d < best) { best = d; g = k; } });
          if (!g) return;
        }
        if (g.dataset.g !== '2') { Y.sfx('rustle'); const i = g.querySelector('.gci'); i.classList.remove('rs'); void i.getBoundingClientRect(); i.classList.add('rs'); c.lit('cu'); c.tip('y_no', true); if (++c.miss >= 1) c.cls('hint2'); return; }
        c.stopChirp(); c.uncls('s2'); c.uncls('hint2'); c.cls('found'); Y.sfx('chirp'); c.lit('tiao'); c.lit('cu'); Y.story.jar('cuzhi'); c.after(1200, () => { c.tip('y_tiao', true); c.next(); }); return;
      }
      if (c.step === 3 && c.waiting) {
        const s = e.target.closest('.ls'); if (!s) return;
        const id = s.dataset.s, lp = v.querySelector('.lamp');
        lp.setAttribute('transform', `translate(${LS[id][0]} ${LS[id][1]})`); lp.classList.remove('on', 'off'); void lp.getBoundingClientRect();
        if (id !== 'fence') { lp.classList.add('off'); Y.sfx('soft'); c.lit('li'); c.tip(id === 'river' ? 'y_xriver' : 'y_xhouse', true); return; }
        lp.classList.add('on'); c.uncls('s3'); c.cls('deepOn'); Y.sfx('ding'); c.lit('li'); c.tip('y_end', true); c.finish('y_end');
      }
    }
  };

  /* 一座诗灯坡：cfg 不给就是上册的古诗山；下册的春光坡、节日街用同一套，换诗、换背景 */
  const PALL = { shan: SHAN, dong: DONG, ye: YE };
  Y.poemScene = (scId, cfg) => {
  const mapId = cfg ? 'map2' : 'map';
  const POEMS = cfg ? {} : PALL;
  const ORDER = cfg ? cfg.order : ['shan', 'dong', 'ye'];
  /* 第四章（第七单元）的三盏诗灯，诗在 act-poem2.js */
  const ORDER2 = cfg ? [] : ['lu', 'tian', 'yin'];
  const SETOF = id => ORDER2.includes(id) ? ORDER2 : ORDER;
  const open2 = () => !cfg && Y.has('end3');

  /* ═════════ 诗灯坡（三盏诗灯） ═════════ */
  const LAN = cfg ? cfg.lan : { shan: [250, 498], dong: [520, 372], ye: [800, 246], lu: [300, 626], tian: [650, 528], yin: [904, 438] };
  const menuStatic = cfg ? cfg.menu : () => {
    Y.reseed(61); let m = `<rect x="-500" y="-300" width="2024" height="1200" fill="url(#psky)"/><circle cx="880" cy="120" r="140" fill="url(#hsun)"/>`;
    m += `<g transform="translate(200 90)">${Y.cloudS(.6)}</g><g transform="translate(620 60)">${Y.cloudS(.45)}</g><g transform="translate(-140 160)">${Y.cloudS(.5)}</g>`;
    m += `<path d="M-500 330 Q-200 220 60 280 Q260 190 460 250 Q700 170 900 230 Q1150 180 1524 250 V900 H-500z" fill="#d6c6ee"/><path d="M-500 400 Q-200 320 120 360 Q360 290 600 340 Q820 290 1100 330 Q1300 310 1524 330 V900 H-500z" fill="#e8c9e6"/>`;
    m += `<path d="M-500 900 L-500 640 Q100 640 460 470 Q760 320 980 170 Q1060 120 1140 150 L1524 180 V900z" fill="url(#mslope)" ${OL}/><path d="M-500 652 Q100 650 460 482 Q760 332 990 180" stroke="#fff3de" stroke-width="5" fill="none" opacity=".8"/>`;
    /* 石阶，弯弯曲曲往上走 */
    const steps = [[110, 600], [180, 560], [300, 540], [380, 490], [440, 440], [560, 410], [640, 360], [700, 310], [790, 290], [860, 230]];
    steps.forEach(([x, y], i) => m += `<g transform="translate(${x} ${y})"><ellipse cy="4" rx="${30 - i}" ry="7" fill="url(#gsh)"/><rect x="${-28 + i}" y="-8" width="${56 - 2 * i}" height="12" rx="6" fill="url(#gstone)" ${OL}/><path d="M${-20 + i} -5 H${8 - i}" stroke="#fff" stroke-width="2" opacity=".7"/></g>`);
    m += Y.tree(80, 520, .9, 'gmaple') + Y.tree(400, 380, .7, 'gyel') + Y.tree(660, 470, .8, 'gmaple') + Y.tree(930, 330, .7, 'gmaple') + Y.tree(980, 520, 1, 'gyel') + Y.pine(600, 250, .5) + Y.pine(340, 560, .6);
    m += Y.bush(20, 640, 1, 'gtree', '#ff8fab') + Y.bush(520, 600, .9, 'gtree', '#ffd166') + Y.rock(470, 520, 1) + Y.rock(760, 400, .8);
    for (let i = 0; i < 30; i++) { const x = (Y.rnd() * 1100 - 40) | 0, y = (420 + Y.rnd() * 220) | 0; if (y < 640 - (x / 1000) * 400) continue; m += `<g transform="translate(${x} ${y}) rotate(${(Y.rnd() * 360) | 0}) scale(.3)">${Y.LEAF(20)}</g>`; }
    m += `<rect x="-500" y="-300" width="2024" height="1200" fill="url(#mvg)"/>`;
    return m;
  };
  const lantern = id => {
    const [x, y] = LAN[id], P = POEMS[id];
    return `<g class="lan" data-p="${id}" transform="translate(${x} ${y})" style="cursor:pointer"><ellipse cy="4" rx="40" ry="9" fill="url(#gsh)"/><circle class="lglow" cy="-120" r="90" fill="url(#gwarm)"/>
<rect x="-6" y="-120" width="12" height="122" rx="4" fill="url(#gwood)" ${OL}/><path d="M0 -120 Q20 -140 44 -136" stroke="#a8744c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M40 -136 V-124" stroke="#a8744c" stroke-width="2"/>
<g transform="translate(40 -96)"><rect x="-12" y="-32" width="24" height="7" rx="3" fill="#d9534f" ${OL}/><ellipse class="lp" rx="26" ry="28" fill="#f1e4ea" ${OL}/><path d="M-12 -24 Q-20 0 -12 24 M12 -24 Q20 0 12 24 M0 -28 V28" stroke="#d8c2cc" stroke-width="1.6" fill="none" class="lpl"/><rect x="-12" y="25" width="24" height="7" rx="3" fill="#d9534f" ${OL}/><path d="M0 32 V48" stroke="#ff8fab" stroke-width="3"/><ellipse class="lsh" cx="-9" cy="-10" rx="6" ry="9" fill="#fff" opacity=".5"/></g>
<g transform="translate(-4 -40) scale(${document.querySelector('.small') ? 1.4 : 1})"><rect x="${P.t.length > 4 ? -78 : -46}" y="-18" width="${P.t.length > 4 ? 156 : 92}" height="36" rx="8" fill="#fffaf0" stroke="#c48e60" stroke-width="3"/><text class="tag" y="7" text-anchor="middle"${P.t.length > 4 ? ' style="font-size:17px"' : ''}>${P.t}</text></g>
<g class="ff">${[0, 1, 2, 3].map(i => `<circle class="tw" cx="${30 + Math.cos(i * 1.7) * 50}" cy="${-96 + Math.sin(i * 1.7) * 40}" r="3" fill="#fff7b0" style="animation-delay:${-i * .7}s"/>`).join('')}</g>
<rect x="-56" y="-150" width="130" height="160" fill="transparent"/></g>`;
  };

  /* ═════════ 画面 ═════════ */
  let root, menu, paint, pv, col, colTip, cur = null, ctl = null, chirpT = 0, squTip;
  const allDone = () => ORDER.every(id => Y.has('p_' + id));
  const leftKey = () => {
    if (cfg) { const n = ORDER.filter(id => !Y.has('p_' + id)).length; return cfg.keys[n]; }
    const l = ORDER.filter(id => !Y.has('p_' + id));
    if (l.length || !open2()) return !l.length ? 'pm_done' : l.length === 1 ? 'pm_left_' + l[0] : l.length === 2 ? 'pm_left2' : 'pm_pick';
    const l2 = ORDER2.filter(id => !Y.has('p_' + id));
    return !l2.length ? 'pm2_done' : l2.length === 3 ? 'pm2_new' : 'pm2_left';
  };
  const drawMenu = () => { ORDER.concat(ORDER2).forEach(id => { const g = menu.querySelector(`[data-p="${id}"]`); if (!g) return; g.classList.toggle('lit', Y.has('p_' + id)); if (ORDER2.includes(id)) g.style.display = open2() ? '' : 'none'; }); };

  /* 一首诗的控制器：几步、等待画里的动作、完成 */
  const makeCtl = P => {
    const v = pv;
    const c = {
      v, step: 0, waiting: false, red: 0, miss: 0,
      cls: k => v.classList.add(k), uncls: k => v.classList.remove(k), has: k => v.classList.contains(k),
      say: (...k) => Y.say(...k), tip: (k, quiet) => colTip.set(k, quiet), lit: k => Y.lit(col, k),
      after: (ms, f) => Y.after(ms, f),
      wait: () => { c.waiting = true; },
      next: () => { c.waiting = false; c.step++; setLines(); },
      chirp: () => { clearInterval(chirpT); chirpT = setInterval(() => { Y.sfx('chirp'); const g = v.querySelector('[data-g="2"] .gci'); if (g) { g.classList.remove('rs'); void g.getBoundingClientRect(); g.classList.add('rs'); } }, 1800); },
      stopChirp: () => clearInterval(chirpT),
      finish: k => {
        c.step = 4; c.waiting = false; setLines();
        const first = !Y.has('p_' + P.id); Y.set('p_' + P.id);
        Y.after(400, async () => {
          await Y.say(k); await new Promise(r => setTimeout(r, 400));
          if (cur !== P) return;
          await readAll(); if (cur !== P) return;
          col.querySelector('.pdone').hidden = false;
          if (!first) return;
          /* 一首读完：诗灯亮的庆祝卡，说清还剩几盏、下一步做什么 */
          const left = SETOF(P.id).filter(id => !Y.has('p_' + id)).length;
          const v = await Y.reward({ icon: lampIco, title: `《${P.t}》的诗灯亮了！`, where: left ? `还有 ${left} 盏诗灯没亮。` : (SETOF(P.id) === ORDER2 ? '新的三盏诗灯也全亮啦！' : '三盏诗灯全亮啦！'), next: left ? `下一件事：回${home}，点下一盏灯。` : `下一件事：回${home}，${cfg ? cfg.whoName : '松果'}有话对你说。`, go: '回' + home, ok: '再看看这幅画' });
          if (v === 'go' && cur === P) backMenu();
        });
      }
    };
    return c;
  };
  /* 念全诗：念到哪句，哪句就亮 */
  let readId = 0;
  const readAll = async () => {
    const my = ++readId, P = cur; if (!P) return;
    const bs = col.querySelectorAll('.ln');
    for (let i = 0; i < 4; i++) {
      if (my !== readId || cur !== P) return;
      bs.forEach((b, j) => b.classList.toggle('rd', j === i));
      await Y.say(P.keys[i]);
    }
    if (my === readId) bs.forEach(b => b.classList.remove('rd'));
  };
  const home = cfg ? cfg.home : '诗灯坡';
  let bb = null; const bbt = () => { if (bb) bb.querySelector('span').textContent = cur ? '回' + home : '回小岛'; };
  const lampIco = `<svg viewBox="-40 -46 80 92"><circle r="36" fill="#ffe9a8" opacity=".55"/><path d="M-6 -40 H6 V-30 H-6z" fill="#8a5a3a"/><rect x="-22" y="-30" width="44" height="8" rx="4" fill="#d9604f"/><path d="M-22 -22 Q-30 0 -22 22 H22 Q30 0 22 -22z" fill="#ff8f6b" stroke="#c94f3c" stroke-width="2.5"/><path d="M-8 -22 Q-12 0 -8 22 M8 -22 Q12 0 8 22" stroke="#ffd2a8" stroke-width="2" fill="none"/><ellipse cx="0" cy="0" rx="9" ry="12" fill="#fff6c8"/><rect x="-22" y="22" width="44" height="8" rx="4" fill="#d9604f"/><path d="M0 30 V42" stroke="#e8b04a" stroke-width="3"/></svg>`;
  const setLines = () => col.querySelectorAll('.ln').forEach((b, i) => { b.classList.toggle('on', i === ctl.step); b.classList.toggle('ok', i < ctl.step); });
  const openPoem = async id => {
    const P = POEMS[id]; cur = P; bbt();
    Y.hush(); Y.clearTimers(); clearInterval(chirpT);
    menu.toggleAttribute('hidden', true); paint.toggleAttribute('hidden', false); col.hidden = false; squTip.el.hidden = true;
    const st = Y.bake(P.statics(), 62, 66, 560, 508, PDEFS);
    pv.setAttribute('class', 'pv pv-' + id);
    pv.innerHTML = P.art().replace('@STATIC@', st.tag);
    P.reset(pv);
    ctl = makeCtl(P);
    col.classList.toggle('long', P.t.length > 4);
    col.innerHTML = `<h3>${P.t}</h3><small>${P.a}</small>${P.lines.map((l, i) => `<button class="ln" data-l="${i}">${l}${P.pun ? P.pun[i] : i % 2 ? '。' : '，'}</button>`).join('')}<div class="pdone" hidden><b>诗灯亮了！</b></div><div class="pbtn"><button data-a="all">念全诗</button><button data-a="back">回${home}</button></div>`;
    colTip = Y.yeyeTip(col, 'ptip');
    setLines();
    await st.ready;
    Y.music.mood('poem');
    colTip.set('p_start');
  };
  const backMenu = async () => {
    Y.hush(); Y.clearTimers(); clearInterval(chirpT);
    paint.toggleAttribute('hidden', true); col.hidden = true; menu.toggleAttribute('hidden', false); squTip.el.hidden = false; cur = null;
    drawMenu(); bbt();
    if (cfg) { if (allDone() && !Y.has(cfg.flag)) { Y.set(cfg.flag); squTip.set(cfg.all, true); await Y.say(cfg.all); if (Y.cur === scId) cfg.done(); return; } squTip.set(leftKey()); return; }
    if (allDone() && !Y.has('u2')) {
      squTip.set('pm_all', true);
      await Y.say('pm_all');
      Y.set('u2'); Y.addTo('items', 'maple');
      const v = await Y.reward({ icon: Y.itemIcon('maple'), title: '松果送你一条枫叶围巾！', where: '已经放进衣橱里，点右上角的“衣橱”就能戴上。', next: Y.story.nextText(), go: '去衣橱戴上', ok: '回小岛' });
      Y.go(v === 'go' ? 'home' : 'map', 'from_poem');
      return;
    }
    if (open2() && ORDER2.every(id => Y.has('p_' + id)) && !Y.has('u7p')) {
      squTip.set('pm2_all', true);
      await Y.say('pm2_all');
      Y.set('u7p'); Y.addTo('items', 'lantern');
      const v = await Y.reward({ icon: Y.itemIcon('lantern'), title: '松果送你一盏小灯笼！', where: '六盏诗灯全亮了。小灯笼已经放进衣橱里。', next: Y.story.nextText(), go: '去衣橱拿上', ok: '回小岛' });
      Y.go(v === 'go' ? 'home' : 'map', 'from_poem');
      return;
    }
    squTip.set(leftKey());
  };

  Y.scenes[scId] = {
    mood: 'poem',
    async build(r) {
      root = r;
      Object.assign(POEMS, (cfg ? Y.POEMS3 : Y.POEMS2) || {});
      if (!Y.poemDefs) { Y.poemDefs = true; document.getElementById('gdefs').insertAdjacentHTML('beforeend', PDEFS); }
      menu = Y.newSvg(r, cfg ? cfg.label : (Y.has('end3') ? '诗灯坡：山坡上有六盏诗灯' : '诗灯坡：山坡上有三盏诗灯'));
      const ms = Y.bake(menuStatic(), -500, -300, 2024, 1200, PDEFS);
      menu.innerHTML = `${ms.tag}${ORDER.concat(ORDER2).filter(id => POEMS[id]).map(lantern).join('')}<g class="pme"></g>`;
      paint = Y.newSvg(r, '古诗画卷'); paint.toggleAttribute('hidden', true);
      const fr = Y.bake(frame(), -500, -300, 2024, 1200, PDEFS);
      paint.innerHTML = `${fr.tag}<g clip-path="url(#pcl)"><g class="pv"></g></g>`;
      pv = paint.querySelector('.pv');
      const bx = Y.box(r); col = Y.el('div', 'pcol'); col.hidden = true; bx.appendChild(col);
      squTip = Y.yeyeTip(r, 'squt', cfg ? cfg.who : 'squ', { fold: true });
      bb = Y.backBtn(r, () => { if (cur) backMenu(); else if (cfg) cfg.back(); else Y.go(mapId, 'from_poem'); });
      menu.addEventListener('click', e => { const g = e.target.closest('.lan'); if (g) { Y.sfx('tap'); openPoem(g.dataset.p); } });
      paint.addEventListener('click', e => { if (ctl && cur && ctl.step < 4) cur.tap(e, ctl); });
      col.addEventListener('click', e => {
        e.stopPropagation();
        const b = e.target.closest('.ln');
        if (b) {
          const i = +b.dataset.l;
          if (i !== ctl.step || ctl.waiting) { Y.say(cur.keys[i]); return; }
          Y.sfx('tap'); cur.line(i, ctl); return;
        }
        const a = e.target.closest('[data-a]'); if (!a) return;
        Y.sfx('tap');
        if (a.dataset.a === 'all') readAll();
        if (a.dataset.a === 'back') backMenu();
      });
      await Promise.all([ms.ready, fr.ready]);
    },
    enter() {
      menu.querySelector('.pme').innerHTML = Y.me(92).replace('<svg ', '<svg x="' + (cfg ? 316 : 398) + '" y="' + (cfg ? 424 : 392) + '" class="ch squm"');
      paint.toggleAttribute('hidden', true); col.hidden = true; menu.toggleAttribute('hidden', false); squTip.el.hidden = false; cur = null; bbt();
      drawMenu();
      if (cfg) { if (!Y.has(cfg.seen)) { Y.set(cfg.seen); squTip.set(cfg.hello); } else squTip.set(leftKey()); return; }
      if (!Y.has('pm_seen')) { Y.set('pm_seen'); squTip.set('pm_in'); } else squTip.set(leftKey());
    },
    leave() { clearInterval(chirpT); }
  };
  };
  Y.poemScene('poem');
}
