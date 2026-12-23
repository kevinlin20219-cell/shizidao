'use strict';
/* 拾字岛 · 下册通用的“小屋 + 面板”：
   小屋里有几样能点的东西，每样是一件小事；一件小事分几步，每一步都会让左边的画变一变。
   步子有六种：see 点画里的东西、tap 动手做、pick 选一句、order 排顺序、sort 分一分、end 连起来读。
   选得不合适不打叉：画里先演出来会怎样，再说原因，可以马上再选。做到一半关掉，下次接着做。 */
{
  const Y = window.Y;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const st0 = id => (Y.S.xd[id] = Y.S.xd[id] || { i: 0, on: [], v: {} });

  /* 画面：data-on 有这个状态才出现，data-off 有这个状态就藏起来，data-mv 有这个状态就挪过去 */
  const paint = (svg, on) => {
    const has = k => on.includes(k);
    svg.querySelectorAll('[data-on],[data-off]').forEach(e => {
      const a = e.dataset.on, b = e.dataset.off;
      e.classList.toggle('xh', (a && !a.split(' ').some(has)) || (b && b.split(' ').some(has)) || false);
    });
    svg.querySelectorAll('[data-mv]').forEach(e => {
      let t = ''; e.dataset.mv.split(';').forEach(p => { const [k, m] = p.split(':'); if (has(k)) { const [x, y, r, s] = m.split(',').map(Number); t = `translate(${x}px,${y}px) rotate(${r || 0}deg) scale(${s || 1})`; } });
      e.style.transform = t;
    });
  };
  const T = k => Y.T(k);
  const mix = (n, seed) => { const a = [...Array(n).keys()]; let s = seed || 7; for (let i = n - 1; i > 0; i--) { s = (s * 31 + 17) % 101; const j = s % (i + 1);[a[i], a[j]] = [a[j], a[i]]; } if (n > 1 && a.every((v, i) => v === i)) a.reverse(); return a; };

  /* 开一件小事 */
  Y.xact = (root, id, A, onDone) => {
    const S = st0(id), veil = Y.el('div', 'xpv');
    veil.innerHTML = `<div class="xp" role="dialog" aria-label="${A.t}"><button class="xp-x" aria-label="先收起来">${Y.X || '✕'}</button><div class="xp-l"><svg viewBox="0 0 400 300" class="xpic" overflow="hidden"></svg><div class="xp-t">${A.t}</div></div><div class="xp-r"><button class="xq" aria-label="再听一遍">${Y.SPK}<span></span></button><div class="xb"></div><div class="xn"></div></div></div>`;
    root.appendChild(veil);
    const pic = veil.querySelector('.xpic'), qEl = veil.querySelector('.xq'), qs = qEl.querySelector('span'), body = veil.querySelector('.xb'), nav = veil.querySelector('.xn');
    let dead = false, qk = null, lock = false, base = S.on.slice();
    const save = () => { Y.save(); };
    const draw = () => { pic.innerHTML = A.pic(S.v); paint(pic, S.on); };
    const add = k => { if (!k) return; [].concat(k).forEach(c => { if (c[0] === '-') S.on = S.on.filter(z => z !== c.slice(1)); else if (!S.on.includes(c)) S.on.push(c); }); paint(pic, S.on); };
    const q = (k, tone) => { qk = k; qs.innerHTML = T(k); qEl.className = 'xq' + (tone ? ' ' + tone : ''); };
    const say = (...k) => dead ? Promise.resolve() : Y.say(...k.filter(Boolean));
    const close = () => { if (dead) return; dead = true; Y.hush(); S.on = base; save(); /* 这一步没做完就关：画面退回这一步开头，再打开才对得上 */ veil.classList.add('out'); setTimeout(() => veil.remove(), 220); };
    qEl.addEventListener('click', e => { e.stopPropagation(); if (qk) Y.say(qk); });
    veil.querySelector('.xp-x').addEventListener('click', e => { e.stopPropagation(); Y.sfx('tap'); close(); if (onDone) onDone(false); });
    veil.addEventListener('click', e => e.stopPropagation());
    const next = (label) => new Promise(res => {
      nav.innerHTML = `<button class="pill xgo">${label || '接着来'}</button>`;
      nav.firstChild.addEventListener('click', () => { Y.sfx('tap'); nav.innerHTML = ''; res(); }, { once: true });
      nav.firstChild.scrollIntoView({ block: 'nearest' });
    });
    const val = z => typeof z === 'function' ? z(S.v) : z;

    const RUN = {
      see: s => new Promise(res => {
        const n = s.spots.length, got = new Set();
        body.innerHTML = `<div class="xdots">${s.spots.map(() => '<i></i>').join('')}</div><div class="xsaid"></div>`;
        pic.classList.add('seek');
        pic.onclick = e => {
          const t = e.target.closest('[data-t]'); if (!t) { Y.sfx('soft'); return; }
          const i = +t.dataset.t, sp = s.spots[i]; if (!sp) return;
          if (!got.has(i)) { got.add(i); body.querySelectorAll('.xdots i')[got.size - 1].classList.add('on'); }
          t.classList.add('seen'); add(sp.on); Y.sfx(sp.fx || 'pop'); const k = val(sp.say);
          body.querySelector('.xsaid').innerHTML = T(k); say(k);
          if (got.size === n) { pic.onclick = null; pic.classList.remove('seek'); res(); }
        };
      }),
      tap: s => new Promise(res => {
        let n = 0; body.innerHTML = `<div class="xdots">${s.on.map(() => '<i></i>').join('')}</div><div class="xsaid"></div>`;
        pic.classList.add('seek');
        pic.onclick = e => {
          if (!e.target.closest(`[data-a="${s.a}"]`)) { Y.sfx('soft'); return; }
          add(s.on[n]); Y.sfx(s.fx || 'pop'); body.querySelectorAll('.xdots i')[n].classList.add('on');
          const k = s.says && val(s.says[n]); if (k) { body.querySelector('.xsaid').innerHTML = T(k); say(k); }
          if (++n === s.on.length) { pic.onclick = null; pic.classList.remove('seek'); res(); }
        };
      }),
      pick: s => new Promise(res => {
        let demo = null; const O = val(s.opts), free = O.every(o => o[1] === 2), ord = s.keep || free ? O.map((_, i) => i) : mix(O.length, S.i + O.length * 3);
        body.innerHTML = `<div class="xos${s.txt ? ' xtxt' : ''}">${ord.map(i => `<button class="xo" data-o="${i}">${T(O[i][0])}</button>`).join('')}</div>`;
        body.onclick = async e => {
          const b = e.target.closest('[data-o]'); if (!b || lock) return; const i = +b.dataset.o, [k, ok, rep, cls] = O[i];
          if (demo) demo(); /* 上一句的演示还没完，又点了别的：马上收起来，接受新选的 */
          if (!ok) {
            const keep = S.on.slice(); Y.sfx('soft'); b.classList.add('no'); add(cls); q(rep, 'hint'); say(rep);
            if (cls) { const me = demo = () => { if (demo !== me) return; demo = null; if (dead) return; S.on = keep; paint(pic, S.on); }; setTimeout(me, 1500); }
            return;
          }
          body.onclick = null; if (s.v) S.v[s.v] = i; b.classList.add(ok === 2 ? 'pkd' : 'yes'); body.querySelectorAll('.xo').forEach(z => { if (z !== b) z.classList.add('dim'); });
          if (s.re) draw(); add(cls); Y.sfx('ding'); if (rep) q(rep, 'good');
          res(rep ? say(rep) : say(k));
        };
      }),
      order: s => new Promise(res => {
        const N = s.items.length; let n = 0;
        body.innerHTML = `<div class="xos xord">${mix(N, N * 5 + S.i).map(i => `<button class="xo" data-o="${i}"><i></i><span>${T(s.items[i])}</span></button>`).join('')}</div>`;
        body.onclick = e => {
          const b = e.target.closest('[data-o]'); if (!b || b.classList.contains('yes')) return; const i = +b.dataset.o;
          if (i !== n) { Y.sfx('soft'); b.classList.remove('shk'); void b.offsetWidth; b.classList.add('shk'); const h = s.x[Math.min(n, s.x.length - 1)]; q(h, 'hint'); say(h); return; }
          b.classList.add('yes'); b.style.order = n - N; b.querySelector('i').textContent = n + 1; Y.sfx('pop'); add(s.on && s.on[n]); n++;
          if (n === N) { body.onclick = null; Y.sfx('ding'); q(s.ok, 'good'); res(say(s.ok)); } else say(s.items[i]);
        };
      }),
      sort: s => new Promise(res => {
        let n = 0; const N = s.items.length;
        const show = () => {
          const it = s.items[n];
          body.innerHTML = `<div class="xcard">${T(it[0])}<small>${n + 1} / ${N}</small></div><div class="xbins">${s.bins.map((b, i) => `<button class="xbin" data-b="${i}"><b>${b}</b><span>${s.items.slice(0, n).filter(z => z[1] === i).length || ''}</span></button>`).join('')}</div>`;
        };
        show(); 
        body.onclick = async e => {
          const b = e.target.closest('[data-b]'); if (!b || lock) return; const it = s.items[n];
          if (+b.dataset.b !== it[1]) { Y.sfx('soft'); b.classList.remove('shk'); void b.offsetWidth; b.classList.add('shk'); q(it[2], 'hint'); say(it[2]); return; }
          lock = true; Y.sfx('pop'); b.classList.add('yes'); body.querySelector('.xcard').classList.add('go'); add(it[3]); n++;
          await wait(420); lock = false; if (dead) return;
          if (n === N) { body.onclick = null; Y.sfx('ding'); show2(); q(s.ok, 'good'); res(say(s.ok)); } else { q(s.q); show(); say(s.items[n][0]); }
        };
        const show2 = () => { body.innerHTML = `<div class="xbins full">${s.bins.map((b, i) => `<div class="xbin"><b>${b}</b>${s.items.filter(z => z[1] === i).map(z => `<em>${T(z[0])}</em>`).join('')}</div>`).join('')}</div>`; };
        if (s.read !== false) setTimeout(() => { if (!dead && n === 0 && S.i === s.no) say(s.q, s.items[0][0]); }, 0);
      }),
      end: async s => {
        const ks = val(s.keys);
        body.innerHTML = `<div class="xend">${s.h ? `<b>${s.h}</b>` : ''}${ks.map((k, i) => `<p data-i="${i}">${T(k)}</p>`).join('')}</div>`;
        for (let i = 0; i < ks.length && !dead; i++) { const p = body.querySelector(`[data-i="${i}"]`); if (!p) return; p.classList.add('on'); p.scrollIntoView({ block: 'nearest' }); await say(ks[i]); p.classList.remove('on'); }
      }
    };
    const go = async () => {
      draw();
      while (S.i < A.steps.length) {
        const s = A.steps[S.i]; s.no = S.i; lock = false; body.onclick = null; pic.onclick = null; nav.innerHTML = ''; body.scrollTop = 0;
        q(val(s.q)); if (s.pre) add(s.pre);
        if (s.k === 'end') { say(val(s.q)).then(() => { if (!dead) RUN.end(s); }); await next(s.go || '做好了'); if (dead) return; break; }
        if (s.k !== 'sort') say(val(s.q));
        await RUN[s.k](s); if (dead) return;
        if (s.on2) add(s.on2); if (s.jar) Y.xia.jar(s.jar);
        S.i++; base = S.on.slice(); save();
        await next(S.i === A.steps.length ? '做好了' : ''); if (dead) return;
      }
      /* 做完：下次从头玩 */
      const keep = S.v; delete Y.S.xd[id]; Y.set('xa_' + id); if (A.keep) Y.S.xd['k_' + id] = { i: 0, on: [], v: keep };
      Y.sfx('win'); close(); onDone(true);
    };
    go();
    return { close };
  };

  /* ───────── 小屋 ───────── */
  Y.xroom = (sc, R) => {
    let root, svg, tip, open = null;
    const ids = Object.keys(R.acts), must = ids.filter(id => !R.acts[id].opt);
    const fin = id => Y.has('xa_' + id);
    const back = () => Y.go('map2', 'from_' + R.unit);
    const tags = () => ids.forEach(id => {
      const A = R.acts[id], g = svg.querySelector(`[data-act="${id}"]`), w = [...A.t].length * 20 + 44;
      g.classList.toggle('todo', !fin(id));
      g.querySelector('.xtag').innerHTML = `<g transform="scale(${document.querySelector('.small') ? 1.27 : 1})"><rect x="${-w / 2}" y="-18" width="${w}" height="36" rx="18" fill="${fin(id) ? '#f0fff0' : '#fffaf3'}" stroke="${fin(id) ? '#7fce94' : '#ffb3c7'}" stroke-width="3"/><circle cx="${-w / 2 + 18}" r="12.5" fill="${fin(id) ? '#5fc07e' : A.opt ? '#ffc14f' : '#ff8fab'}"/><text x="${-w / 2 + 18}" y="6.6" text-anchor="middle" fill="#fff" style="font:700 18.5px var(--body)">${fin(id) ? '✓' : A.opt ? '＋' : ids.indexOf(id) + 1}</text><text class="sg" x="13" y="7" text-anchor="middle">${A.t}</text></g>`;
    });
    const after = async id => {
      const all = must.every(fin); tags();
      if (all && !Y.has(R.flag)) { Y.set(R.flag); if (R.after) R.after(); else Y.xia.finish(R.unit, R.item, R.title, R.where); return; }
      const left = must.find(z => !fin(z)); tip.set(left ? R.acts[left].call : R.bye);
    };
    Y.scenes[sc] = {
      mood: R.mood || 'day',
      async build(r) {
        root = r; svg = Y.newSvg(r, R.label);
        const b = Y.bake(R.bg(), -500, -300, 2024, 1240, R.defs || '');
        svg.innerHTML = `${b.tag}${R.live ? R.live() : ''}${ids.map(id => { const A = R.acts[id]; return `<g class="xspot" data-act="${id}" transform="translate(${A.at.join(' ')})" role="button" aria-label="${A.t}"><g class="xsi">${A.icon()}</g><g class="xtag" transform="translate(0 ${A.ty || 30})"></g><rect x="-80" y="${A.top || -120}" width="160" height="${(A.ty || 30) + 24 - (A.top || -120)}" fill="transparent"/></g>`; }).join('')}${(R.who || []).map(([k, x, y, w, wear], i) => `<g transform="translate(${x - w / 2} ${y - Y.CH_H(w)})" pointer-events="none"><g>${Y.chara(k, w, { wear, dl: -i * .7 + 's' })}</g></g>`).join('')}<g class="xme" pointer-events="none"></g>`;
        svg.addEventListener('click', e => { const g = e.target.closest('[data-act]'); if (!g || open) return; Y.sfx('tap'); const id = g.dataset.act; Y.hush(); tip.el.hidden = true; open = Y.xact(root, id, R.acts[id], ok => { open = null; if (ok) after(id); else tip.set(R.acts[id].call, true); }); });
        Y.backBtn(r, () => { if (open) { open.close(); open = null; return; } back(); });
        tip = Y.yeyeTip(r, 'xrt', R.host, { fold: true });
        await b.ready;
      },
      enter() {
        const [x, y, w] = R.me; svg.querySelector('.xme').innerHTML = `<g transform="translate(${x - w / 2} ${y - Y.CH_H(w)})">${Y.me(w)}</g>`;
        tags(); const left = must.find(z => !fin(z)); tip.set(Y.has('xs_' + sc) ? (left ? R.acts[left].call : R.bye) : R.hello); Y.set('xs_' + sc);
      },
      leave() { if (open) { open.close(); open = null; } }
    };
  };
}
