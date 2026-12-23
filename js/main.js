'use strict';
/* 拾字岛 · 选主角（小舞台）和启动 */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL;
  const PK = Y.PICKS;
  const CK = { bun: ['#ffe8ef', '#f7a9c1', '#ff7fa3'], sheep: ['#e6fbf2', '#a0dcc5', '#4fbf9e'], cat: ['#fff5d6', '#ffcf78', '#f0a03a'], dog: ['#efe9ff', '#baa9ef', '#8a74d6'] };
  const X = [180, 405, 630, 855];
  const KDEFS = `<linearGradient id="sbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6ee"/><stop offset=".6" stop-color="#ffd3e1"/><stop offset="1" stop-color="#f9c2d4"/></linearGradient>
<pattern id="swp" width="64" height="64" patternUnits="userSpaceOnUse"><circle cx="16" cy="16" r="3" fill="#fff" opacity=".55"/><path transform="translate(48 48)" d="M0 4 C-6 0 -5 -5 -2 -4.6 Q0 -4.3 0 -2.4 Q0 -4.3 2 -4.6 C5 -5 6 0 0 4z" fill="#fff" opacity=".5"/></pattern>
<radialGradient id="sfl" cx=".5" cy=".2" r=".8"><stop offset="0" stop-color="#fff4ec"/><stop offset="1" stop-color="#f6c9d3"/></radialGradient>
<linearGradient id="ssp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe8" stop-opacity="0"/><stop offset=".15" stop-color="#fffbe8" stop-opacity=".6"/><stop offset="1" stop-color="#fffbe8" stop-opacity="0"/></linearGradient>
<linearGradient id="sfold" x1="0" y1="0" x2="28" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="repeat"><stop offset="0" stop-color="#ec6d95"/><stop offset=".5" stop-color="#ffabc4"/><stop offset="1" stop-color="#ec6d95"/></linearGradient>
<radialGradient id="shalo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe6" stop-opacity=".95"/><stop offset=".55" stop-color="#fff3c4" stop-opacity=".45"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>
<linearGradient id="sgold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2b8"/><stop offset="1" stop-color="#eeb446"/></linearGradient>
<clipPath id="sflc"><ellipse cx="512" cy="660" rx="760" ry="250"/></clipPath>
${PK.map(k => `<linearGradient id="ck_${k}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${CK[k][0]}"/><stop offset=".5" stop-color="${CK[k][1]}"/><stop offset="1" stop-color="${CK[k][2]}"/></linearGradient>`).join('')}`;

  const stageBg = () => {
    Y.reseed(3); const rnd = Y.rnd;
    let s = `<rect x="-500" y="-300" width="2024" height="1200" fill="url(#sbg)"/><rect x="-500" y="-300" width="2024" height="1200" fill="url(#swp)"/>`;
    for (let i = 0; i < 30; i++) s += `<circle cx="${(rnd() * 1024) | 0}" cy="${(110 + rnd() * 300) | 0}" r="${(4 + rnd() * 14).toFixed(1)}" fill="#fff" opacity=".35"/>`;
    let fl = ''; for (let i = -8; i <= 22; i++) fl += `M512 300 L${i * 70 - 60} 900 `;
    s += `<g clip-path="url(#sflc)"><ellipse cx="512" cy="660" rx="760" ry="250" fill="url(#sfl)"/><path d="${fl}" stroke="#f2c0cf" stroke-width="2" opacity=".7"/><ellipse cx="512" cy="468" rx="420" ry="34" fill="#fff" opacity=".35"/></g><path d="M-248 660 A760 250 0 0 1 1272 660" fill="none" stroke="#f0b3c6" stroke-width="3"/>`;
    const SW = 'Q64 110 128 40 Q192 110 256 40 Q320 110 384 40 Q448 110 512 40 Q576 110 640 40 Q704 110 768 40 Q832 110 896 40 Q960 110 1024 40';
    s += `<path d="M-500 -300 H86 Q54 210 106 330 Q62 380 92 900 H-500z" fill="url(#sfold)" ${OL}/><path d="M1524 -300 H938 Q970 210 918 330 Q962 380 932 900 H1524z" fill="url(#sfold)" ${OL}/>`;
    s += [[0, 104, 1], [1024, 920, -1]].map(([x0, x1, d]) => `<path d="M${x0} 318 Q${x0 + d * 60} 344 ${x1} 326" stroke="${LINE}" stroke-width="10.5" fill="none" stroke-linecap="round"/><path d="M${x0} 318 Q${x0 + d * 60} 344 ${x1} 326" stroke="url(#sgold)" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${x1} 328 v12" stroke="#d99a2a" stroke-width="2.5"/><circle cx="${x1}" cy="342" r="6" fill="url(#sgold)" ${OL}/><path d="M${x1 - 6} 346 h12 l-2 20 h-8z" fill="url(#sgold)" ${OL}/>`).join('');
    s += `<path d="M-500 -300 H1524 V40 L-500 40z" fill="url(#sfold)"/><path d="M0 40 ${SW} V-300 H0z" fill="url(#sfold)" ${OL}/><path d="M0 40 ${SW}" fill="none" stroke="url(#sgold)" stroke-width="5"/>`;
    for (let i = 0; i < 8; i++) { const x = 64 + i * 128; s += `<path d="M${x} 74 v8" stroke="#d99a2a" stroke-width="2"/><circle cx="${x}" cy="86" r="6.5" fill="url(#sgold)" ${OL}/><path d="M${x - 4} 91 h8 l-1.5 12 h-5z" fill="url(#sgold)" stroke="${LINE}" stroke-width="1.4" stroke-linejoin="round"/>`; }
    s += `<path d="M110 150 Q512 240 914 150" stroke="#c8a0b4" stroke-width="2" fill="none"/>`;
    return s;
  };
  const rimY = (x, up) => 494 + (up ? -1 : 1) * 22 * Math.sqrt(Math.max(0, 1 - (x / 92) ** 2));
  const cake = (k, i) => {
    Y.reseed(10 + i); const rnd = Y.rnd;
    const x = X[i], [, , ca] = CK[k];
    let c = `<path d="M${x - 92} 494 V530 A92 22 0 0 0 ${x + 92} 530 V494z" fill="url(#ck_${k})" ${OL}/><path d="M${x - 92} 516 A92 22 0 0 0 ${x + 92} 516" stroke="#fff" stroke-width="3.4" fill="none" opacity=".7" stroke-dasharray="0.1 9" stroke-linecap="round"/>`;
    for (let j = 0; j < 14; j++) { const sx = -80 + rnd() * 160, sy = rimY(sx) + 14 + rnd() * 16; c += `<rect x="${(x + sx).toFixed(1)}" y="${sy.toFixed(1)}" width="6" height="2.4" rx="1.2" fill="${['#fff', '#ffd166', '#8fe0c8', '#ff8fab', '#bda6ff'][j % 5]}" transform="rotate(${(rnd() * 180) | 0} ${(x + sx).toFixed(1)} ${sy.toFixed(1)})"/>`; }
    [[-74, 9], [-46, 15], [-18, 8], [12, 13], [40, 9], [68, 14]].forEach(([dx, L]) => { const y0 = rimY(dx) + 5; c += `<path d="M${x + dx - 5} ${y0.toFixed(1)} v${L} a5 5 0 0 0 10 0 v${-L}z" fill="#fffaf6" stroke="${LINE}" stroke-width="1.6"/>`; });
    c += `<path d="M${x - 92} 494 A92 22 0 0 0 ${x + 92} 494 V500 A92 22 0 0 1 ${x - 92} 500z" fill="#fffaf6"/><ellipse cx="${x}" cy="494" rx="92" ry="22" fill="#fffaf6" ${OL}/><ellipse cx="${x}" cy="494" rx="72" ry="13" fill="none" stroke="${ca}" stroke-width="2.6" stroke-dasharray="0.1 9" stroke-linecap="round" opacity=".7"/>`;
    const dol = (dx, up) => { const y = rimY(dx, up) + (up ? 3 : -2); return `<g transform="translate(${x + dx} ${y.toFixed(1)})"><circle r="7.5" fill="#fff" ${OL}/><path d="M-4 -1 q4 -6 8 0" stroke="#f3e3e8" stroke-width="1.6" fill="none"/>${up ? `<circle cy="-7" r="4" fill="${ca}" stroke="${LINE}" stroke-width="1.2"/><circle cx="-1.2" cy="-8.2" r="1.2" fill="#fff"/>` : ''}</g>`; };
    return { back: `<ellipse cx="${x}" cy="550" rx="114" ry="22" fill="url(#gsh)"/>${c}${[-70, -36, 36, 70].map(dx => dol(dx, true)).join('')}`, front: [-78, -52, 52, 78].map(dx => dol(dx, false)).join('') };
  };
  const STARS = [0, 1, 2, 3, 4, 5, 6, 7].map(j => { const a = j * Math.PI / 4; return `<path d="M0 -9 L2.5 -2.5 L9 0 L2.5 2.5 L0 9 L-2.5 2.5 L-9 0 L-2.5 -2.5z" fill="${['#ffd166', '#ff8fab', '#8fe0c8', '#bda6ff'][j % 4]}" transform="translate(${(Math.cos(a) * 90).toFixed(0)} ${(Math.sin(a) * 70).toFixed(0)})"/>`; }).join('');

  let root, svg, form, input, goBtn;
  const pickEl = k => svg.querySelector(`[data-pick="${k}"]`);
  const drawStage = () => {
    PK.forEach((k, i) => {
      const g = pickEl(k), on = Y.S.pick === k;
      g.classList.toggle('on', on);
      g.querySelector('.pkc').innerHTML = Y.chara(k, 170, { dl: (-i * .7) + 's', wear: on ? Y.S.wear : { head: k === 'bun' ? 'leaf' : '' } });
      g.querySelector('.pl').textContent = on ? Y.nameOf() : Y.P[k].nm;
    });
    svg.classList.toggle('chosen', !!Y.S.pick);
    goBtn.disabled = !Y.S.pick;
  };
  const choose = k => {
    Y.S.pick = k; Y.save(); drawStage();
    const g = pickEl(k), ch = g.querySelector('.pkch'), bu = g.querySelector('.burst');
    [ch, bu].forEach(el => { el.classList.remove('hop', 'pop'); void el.getBoundingClientRect(); });
    ch.classList.add('hop'); bu.classList.add('pop'); Y.sfx('pop');
    Y.say('pick');
  };

  Y.scenes.pick = {
    mood: 'home',
    async build(r) {
      root = r;
      svg = Y.newSvg(r, '小舞台：四个小动物站在四块小蛋糕上，选一个当主角');
      const bg = Y.bake(stageBg(), -500, -300, 2024, 1200, KDEFS);
      let s = `<defs>${KDEFS}</defs>${bg.tag}`;
      for (let i = 0; i <= 16; i++) { const t = i / 16, x = (1 - t) ** 2 * 110 + 2 * t * (1 - t) * 512 + t * t * 914, y = (1 - t) ** 2 * 150 + 2 * t * (1 - t) * 240 + t * t * 150; s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle cy="7" r="12" fill="url(#gwarm)" class="bulb" style="animation-delay:${(-i * .37).toFixed(2)}s"/><rect x="-2.5" y="-2" width="5" height="4" rx="1" fill="#b98aa0"/><ellipse cy="7" rx="4.2" ry="5.6" fill="${['#ffb3c9', '#fff0a0', '#b8f0dc', '#d9c8ff'][i % 4]}" stroke="${LINE}" stroke-width="1.2"/><ellipse cx="-1.4" cy="5" rx="1.2" ry="2" fill="#fff" opacity=".85"/></g>`; }
      PK.forEach((k, i) => {
        const x = X[i], c = cake(k, i);
        s += `<g class="pkg" data-pick="${k}" tabindex="0" role="button" aria-label="选${Y.P[k].nm}"><path class="spot" d="M${x - 40} 0 H${x + 40} L${x + 120} 520 H${x - 120}z" fill="url(#ssp)"/>${c.back}<g transform="translate(${x} 380)"><g class="burst">${STARS}</g></g><ellipse class="halo" cx="${x}" cy="420" rx="118" ry="128" fill="url(#shalo)"/><g class="pkz" style="transform-origin:${x}px 498px"><g transform="translate(${x - 85} ${(498 - Y.CH_H(170)).toFixed(1)})"><g class="pkch"><g class="pkc"></g></g></g></g>${c.front}
<g transform="translate(${x} 600)"><g class="plt"><path d="M-86 -13 H-62 V13 H-86 L-77 0z" fill="#ffc2d4" stroke="#e48fab" stroke-width="2" stroke-linejoin="round"/><path d="M86 -13 H62 V13 H86 L77 0z" fill="#ffc2d4" stroke="#e48fab" stroke-width="2" stroke-linejoin="round"/><rect x="-68" y="-19" width="136" height="38" rx="12" fill="#fff" stroke="#f3b9cb" stroke-width="2.5"/><text class="pl" y="8" text-anchor="middle"></text></g></g><rect x="${x - 110}" y="200" width="220" height="420" fill="transparent"/></g>`;
      });
      svg.innerHTML = s;
      form = Y.el('div', 'pform');
      form.innerHTML = `<h2>选一个小伙伴，陪你去拾字岛</h2><div class="prow"><label for="pnm">给它起个名字</label><input id="pnm" maxlength="6" autocomplete="off" placeholder="可以不填"><button class="pill go" disabled>出发！</button></div>`;
      r.appendChild(form);
      input = form.querySelector('input'); goBtn = form.querySelector('.go');
      svg.addEventListener('click', e => { const g = e.target.closest('[data-pick]'); if (g) choose(g.dataset.pick); });
      svg.addEventListener('keydown', e => { const g = e.target.closest('[data-pick]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choose(g.dataset.pick); } });
      input.addEventListener('input', () => { Y.S.name = input.value.trim().slice(0, 6); Y.save(); drawStage(); });
      input.addEventListener('change', () => { if (Y.S.name) Y.say('named'); });
      input.addEventListener('keydown', e => { if (e.key === 'Enter') { input.blur(); if (Y.S.pick) goBtn.click(); } });
      goBtn.addEventListener('click', () => { if (!Y.S.pick) return; Y.sfx('win'); if (Y.S.isle === 2) Y.go('map2'); else Y.go('map', 'intro'); });
      await bg.ready;
    },
    enter() { input.value = Y.S.name; drawStage(); Y.say('p_pick'); }
  };

  /* ───────── 启动 ───────── */
  const boot = async () => {
    document.getElementById('gdefs').innerHTML = Y.DEFS;
    const hot = window.claude && window.claude.hot;
    const fromHot = await new Promise(res => { if (hot && hot.ready) hot.ready(d => res(d)); else res(hot && hot.data); });
    Y.adopt((fromHot && fromHot.S) || Y.readSave());
    try { await Y.loadLines(); } catch (e) { }
    try { await Promise.race([document.fonts && document.fonts.load('20px "ZCOOL KuaiLe"', '拾字岛'), new Promise(r => setTimeout(r, 1500))]); } catch (e) { }
    /* 上次在哪座岛，开始画面后面就是哪座岛 */
    await Y.go(Y.S.pick && Y.S.isle === 2 ? 'map2' : 'map', 'title');
    const b = document.getElementById('boot'); b.classList.add('gone'); setTimeout(() => b.remove(), 600);
  };
  boot();
}
