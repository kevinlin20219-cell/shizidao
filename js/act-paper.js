'use strict';
/* 拾字岛 · 第五章：海边邮局的《小岛日报》集市特刊（语文园地：修改符号；换近义词）
   先听一句，点出读起来怪怪的地方，再选修改符号：删除号、增补号、调换号、改正号 */
{
  const Y = window.Y, LINE = Y.LINE;
  const P = Y.paper = {};
  P.want = () => Y.has('c5f') && !Y.has('c5n');

  const TOOLS = [
    ['del', '删除号', 'np_tdel', `<path d="M3 13 H24 q7 0 7 -6 q0 -5 -4 -4 q-4 1 -1 6" stroke="#e24b6b" stroke-width="2.6" fill="none" stroke-linecap="round"/><text x="13" y="17" text-anchor="middle" font-size="13" fill="#9a8a94">字</text>`],
    ['add', '增补号', 'np_tadd', `<path d="M8 24 L16 12 L24 24" stroke="#e24b6b" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="16" y="10" text-anchor="middle" font-size="11" fill="#e24b6b">字</text>`],
    ['swap', '调换号', 'np_tswap', `<text x="9" y="19" text-anchor="middle" font-size="11" fill="#9a8a94">甲</text><text x="25" y="19" text-anchor="middle" font-size="11" fill="#9a8a94">乙</text><path d="M2 9 C6 4 13 4 16 14 S26 25 32 19" stroke="#e24b6b" stroke-width="2.2" fill="none" stroke-linecap="round"/>`],
    ['fix', '改正号', 'np_tfix', `<circle cx="11" cy="20" r="8" stroke="#e24b6b" stroke-width="2.4" fill="none"/><path d="M17 14 L24 7" stroke="#e24b6b" stroke-width="2.2"/><text x="27" y="9" text-anchor="middle" font-size="10" fill="#e24b6b">字</text><text x="11" y="24" text-anchor="middle" font-size="11" fill="#9a8a94">宇</text>`]
  ];
  /* 稿子：几段话、哪里不对（点哪几段都算找到了）、该用哪个符号 */
  const ROWS = [
    { seg: ['今天，小岛上的冬日集市开张了。大家都来了，', '真', '热闹', '热闹', '。'], hit: [2, 3], at: 3, tool: 'del', k: 'np_r1', ok: 'np_c1' },
    { seg: ['刷刷堆了两个', '雪人', '可爱的', '。'], hit: [1, 2], at: 1, tool: 'swap', k: 'np_r2', ok: 'np_c2' },
    { seg: ['猫头鹰老师教小朋友写招牌上的', '宇', '。'], hit: [1], at: 1, tool: 'fix', to: '字', k: 'np_r3', ok: 'np_c3' },
    { seg: ['松果的冰糖葫芦', '又红', '又', '。'], hit: [2, 3], at: 2, tool: 'add', add: '甜', k: 'np_r4', ok: 'np_c4' },
    { seg: ['灯笼很', '好看', '，雪人很', '好看', '，雪景也很', '好看', '。'], syn: [3, 5], k: 'np_r5', ok: 'np_c5' }
  ];
  const SYN = ['漂亮', '美丽', '难看'];

  let body, ri = 0, sel = -1, busy = false, syn = {};
  const say = (k, who) => { body.querySelector('.np-bub p').innerHTML = Y.T(k); body.querySelector('.np-bub').dataset.k = k; Y.hush(); return Y.say(k); };
  const fixed = i => Y.has('np' + (i + 1));
  const rowHtml = (r, i) => {
    const on = i === ri && !fixed(i), f = fixed(i);
    let segs = r.seg.map((t, j) => ({ t, j }));
    let h = '';
    segs.forEach(({ t, j }, n) => {
      let cls = 'nps' + (t.length <= 6 ? ' nw' : ''), inner = t; /* 短的词不折到两行 */
      if (f && r.tool === 'del' && j === r.at) cls += ' m-del';
      if (f && r.tool === 'fix' && j === r.at) { cls += ' m-fix'; inner = `${t}<i>${r.to}</i>`; }
      if (f && r.syn && r.syn.includes(j)) { cls += ' m-fix wide'; inner = `${t}<i>${syn[j] || (j === 3 ? '漂亮' : '美丽')}</i>`; }
      if (on && sel === j) cls += ' sel';
      const one = `<span class="${cls}" data-j="${j}">${inner}</span>`;
      /* 调换号：在原来的顺序上画一条 S 形线，从前一个词上面绕到后一个词下面 */
      if (f && r.tool === 'swap' && n === 1) { h += `<span class="m-swapw">${one}`; return; }
      if (f && r.tool === 'swap' && n === 2) { h += `${one}<svg class="swp" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M1 6 C22 -2 44 0 50 20 S78 42 99 34"/></svg></span>`; return; }
      h += one;
      if (f && r.tool === 'add' && j === r.at) h += `<span class="m-add"><i>${r.add}</i></span>`;
    });
    return `<p class="np-row${on ? ' now' : ''}${f ? ' done' : ''}" data-r="${i}">${h}${on ? `<button class="rp sm" data-read="${i}" aria-label="再读一遍">${Y.SPK}</button>` : ''}</p>`;
  };
  const draw = () => {
    body.querySelector('.np-text').innerHTML = ROWS.map(rowHtml).join('');
    const r = ROWS[ri];
    body.querySelectorAll('.np-tool').forEach(b => { b.disabled = !r || !!r.syn || sel < 0 || fixed(ri); });
    body.querySelector('.np-tools').hidden = !!(r && r.syn);
    body.querySelector('.np-syn').hidden = !(r && r.syn && sel >= 0 && !fixed(ri));
  };
  const next = async () => {
    sel = -1;
    ri = ROWS.findIndex((_, i) => !fixed(i));
    draw();
    if (ri < 0) return finish();
    if (ROWS[ri].syn) { await say('np_syn'); return; }
    say(ROWS[ri].k);
  };
  const finish = async () => {
    busy = true; body.classList.add('bz');
    body.querySelector('.np-paper').classList.add('printed');
    Y.sfx('win');
    await say('np_done');
    await Y.talk('yeye', 'np_sum');
    Y.set('c5n'); Y.addTo('items', 'press');
    Y.closeSheet();
    const v = await Y.reward({ icon: Y.itemIcon('press'), title: '蓝蓝送你一张小记者证！', where: '已经放进衣橱里。《小岛日报》集市特刊印好了，明天一早送到大家家里。', next: Y.story.nextText(), go: '回小屋', ok: '留在邮局' });
    busy = false; body.classList.remove('bz');
    if (v === 'go') Y.go('home'); else if (Y.cur === 'post' && Y.scenes.post.enter) Y.scenes.post.enter();
  };
  const tapSeg = j => {
    const r = ROWS[ri];
    if (r.syn) {
      if (syn[j]) return;
      if (j === 1) { Y.sfx('soft'); say('np_syn1'); return; }
      if (!r.syn.includes(j)) { Y.sfx('soft'); say('np_here'); return; }
      sel = j; Y.sfx('tap'); drawSyn(); body.querySelector('.np-syn').hidden = false; say('np_synpick'); return;
    }
    if (!r.hit.includes(j)) { Y.sfx('soft'); sel = -1; draw(); say('np_here'); return; }
    sel = j; Y.sfx('tap'); draw(); say('np_tool');
  };
  const useTool = async t => {
    const r = ROWS[ri];
    if (t !== r.tool) { Y.sfx('soft'); const T = TOOLS.find(z => z[0] === t); Y.hush(); await say(T[2]); say('np_try'); return; }
    busy = true; body.classList.add('bz'); Y.sfx('ding'); Y.set('np' + (ri + 1)); sel = -1; draw();
    const p = body.querySelector(`[data-r="${ri}"]`); if (p) { p.classList.add('flash'); }
    await say(r.ok);
    busy = false; body.classList.remove('bz'); next();
  };
  const pickSyn = async w => {
    const r = ROWS[ri];
    if (!r.syn.includes(sel)) { Y.sfx('soft'); say('np_syn'); return; }
    if (w === '难看') { Y.sfx('soft'); const nb = body.querySelector('[data-w="难看"]'); nb.classList.remove('no'); void nb.offsetWidth; nb.classList.add('no'); say('np_synno'); return; }
    if (Object.values(syn).includes(w)) { Y.sfx('soft'); say('np_syn2'); return; }
    syn[sel] = w; Y.S.st.np = syn; Y.save(); Y.sfx('ding');
    const left = r.syn.filter(j => !syn[j]);
    if (left.length) { sel = -1; drawSyn(); say('np_synmore'); return; }
    busy = true; body.classList.add('bz'); Y.set('np' + (ri + 1)); sel = -1; draw();
    await say('np_synok'); await say(syn[3] === '美丽' ? 'np_c5b' : 'np_c5');
    busy = false; body.classList.remove('bz'); next();
  };
  /* 换词时，先把换好的词写在上面 */
  const drawSyn = () => {
    draw();
    const r = ROWS[ri];
    r.syn.forEach(j => { if (!syn[j]) return; const s = body.querySelector(`[data-r="${ri}"] [data-j="${j}"]`); if (s) { s.classList.add('m-fix', 'wide'); s.innerHTML = `${r.seg[j]}<i>${syn[j]}</i>`; } });
  };

  P.open = async () => {
    syn = {}; const SJ = ROWS.find(r => r.syn).syn; Object.entries(Y.S.st.np || {}).forEach(([j, w]) => { if (SJ.includes(+j)) syn[j] = w; });
    body = Y.sheet('《小岛日报》编辑台', `<div class="np"><div class="np-paper"><h4>小岛日报 <small>冬日集市特刊</small></h4><div class="np-text"></div><b class="np-stamp">印好啦</b></div>
<div class="np-side"><div class="np-bub"><span class="np-who">${Y.chara('lan', 80, { wear: { head: 'cap' } })}</span><p></p><button class="rp sm" aria-label="再听一遍">${Y.SPK}</button></div>
<div class="np-tools">${TOOLS.map(([id, n, , ic]) => `<button class="np-tool" data-t="${id}"><svg viewBox="0 0 34 28">${ic}</svg><span>${n}</span></button>`).join('')}</div>
<div class="np-syn" hidden><p>换成哪个词？</p>${SYN.map(w => `<button class="pill sm alt" data-w="${w}">${w}</button>`).join('')}</div></div></div>`, 'paper' + (Y.view.k < .75 ? ' small' : ''));
    busy = false; body.classList.remove('bz'); sel = -1;
    ri = ROWS.findIndex((_, i) => !fixed(i));
    body.querySelector('.np-bub .rp').onclick = e => { e.stopPropagation(); Y.hush(); Y.say(body.querySelector('.np-bub').dataset.k); };
    body.addEventListener('click', e => {
      if (busy) return;
      const rd = e.target.closest('[data-read]'); if (rd) { e.stopPropagation(); Y.hush(); Y.say(ROWS[+rd.dataset.read].k); return; }
      const t = e.target.closest('[data-t]'); if (t) { useTool(t.dataset.t); return; }
      const w = e.target.closest('[data-w]'); if (w) { pickSyn(w.dataset.w); return; }
      let s = e.target.closest('.np-row.now [data-j]');
      /* 手指点在两个字中间，也算点中离得最近的那一段 */
      if (!s && e.target.closest('.np-row.now')) {
        let best = 1e9;
        e.target.closest('.np-row.now').querySelectorAll('[data-j]').forEach(z => { const b = z.getBoundingClientRect(), dx = Math.max(b.left - e.clientX, 0, e.clientX - b.right), dy = Math.max(b.top - e.clientY, 0, e.clientY - b.bottom), d = dx * dx + dy * dy; if (d < best) { best = d; s = z; } });
      }
      if (s) { tapSeg(+s.dataset.j); return; }
    });
    if (ri < 0) { draw(); body.querySelector('.np-paper').classList.add('printed'); say('np_back'); return; }
    if (ROWS[ri].syn) drawSyn(); else draw();
    if (!Y.has('np_seen')) { Y.set('np_seen'); busy = true; body.classList.add('bz'); await say('np_in'); await Y.talk('yeye', 'np_in2'); busy = false; body.classList.remove('bz'); }
    if (ROWS[ri].syn) { say('np_syn'); return; }
    say(ROWS[ri].k);
  };
}
