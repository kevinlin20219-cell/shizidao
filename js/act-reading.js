'use strict';
/* 拾字岛 · 故事屋里的“学校书单”：学校这学期的课外阅读计划（四个阶段八本书 + 总结期的阅读成长手册）。
   游戏里不放书的原文，只帮孩子读完真书以后想一想、理一理：每本书一张“想一想卡”，对着学校的任务准备。
   孩子打的字只存在这台设备上，不念出来，也不发给任何地方。 */
{
  const Y = window.Y, LINE = Y.LINE, OL = Y.OL;
  const R = Y.reading = {};
  const STAGES = [
    { n: 1, nm: '第一阶段', wk: '第 3–6 周' }, { n: 2, nm: '第二阶段', wk: '第 7–9 周' },
    { n: 3, nm: '第三阶段', wk: '第 10–13 周' }, { n: 4, nm: '第四阶段', wk: '第 14–17 周' }, { n: 5, nm: '总结期', wk: '第 18–20 周' }
  ];
  /* kind：想一想卡的样子。about：人物故事书讲的是谁 */
  const BOOKS = [
    { id: 'ats', st: 1, t: '安徒生童话', a: '〔丹麦〕安徒生', must: 1, c: '#ffb3c7', task: 'rd_t_ats', kind: 'hero' },
    { id: 'szs', st: 1, t: '少年孙中山', about: '孙中山少年时', c: '#9fd4ff', task: 'rd_t_szs', kind: 'learn' },
    { id: 'gl', st: 2, t: '格林童话', a: '〔德〕格林兄弟', must: 1, c: '#c7b4f4', task: 'rd_t_gl', kind: 'tell' },
    { id: 'dcr', st: 2, t: '稻草人', a: '叶圣陶', c: '#ffe08a', task: 'rd_t_dcr', kind: 'like' },
    { id: 'bhl', st: 3, t: '宝葫芦的秘密', a: '张天翼', must: 1, c: '#9be07f', task: 'rd_t_bhl', kind: 'two' },
    { id: 'hl', st: 3, t: '了不起的狐狸爸爸', a: '〔英〕罗尔德·达尔', c: '#ffb07a', task: 'rd_t_hl', kind: 'trait' },
    { id: 'mo', st: 4, t: '木偶奇遇记', a: '〔意〕科洛迪', must: 1, c: '#8fd8c8', task: 'rd_t_mo', kind: 'sort' },
    { id: 'tdz', st: 4, t: '童第周的故事', about: '科学家童第周', c: '#ffc2d4', task: 'rd_t_tdz', kind: 'pick' }
  ];
  const HOW = { hero: 'rd_h_hero', learn: 'rd_h_learn', tell: 'rd_h_tell', like: 'rd_h_like', two: 'rd_h_two', trait: 'rd_h_trait', sort: 'rd_h_sort', pick: 'rd_h_pick' };
  /* 安徒生童话里的人物，和每个人物可以想到的道理（两条都对，挑自己更同意的，或者自己写） */
  const HERO = [
    ['丑小鸭', ['别人笑话你的时候，也不要放弃自己。', '经历了很多困难，也能长成美丽的样子。']],
    ['卖火柴的小女孩', ['要关心身边需要帮助的人。', '我们今天温暖的生活，很值得珍惜。']],
    ['拇指姑娘', ['善良地帮助别人，别人也会来帮助你。', '遇到困难的时候，不要灰心。']],
    ['坚定的锡兵', ['遇到危险也不退缩，就是勇敢。', '心里坚定，就能站得稳稳的。']],
    ['《皇帝的新装》里的小孩', ['要敢说真话。', '不要因为怕别人笑话，就跟着说假话。']]
  ];
  const GRIMM = ['小红帽', '白雪公主', '灰姑娘', '青蛙王子', '不来梅的音乐家'];
  const TIPS = ['声音响亮', '按顺序讲', '加上动作和表情', '讲完问问：你最喜欢哪里？'];
  const Q_SUN = ['好问', '勇敢', '爱思考', '有主见', '坚持'];
  const Q_LIKE = ['善良', '有同情心', '勇敢', '想帮别人', '尽心尽力'];
  const Q_FOX = ['聪明', '勇敢', '爱家人', '会想办法', '不怕困难'];
  const BHL_WHY = ['想要的东西，要靠自己努力得来。', '不劳而获的东西，会带来更多麻烦。'];
  const MO = [['说谎', 0], ['心地善良', 1], ['贪玩、逃学', 0], ['爱爸爸', 1], ['轻易相信坏人', 0], ['后来变得勤劳', 1]];
  const WHY_TDZ = ['故事很感人', '能学到好品质', '写得生动有趣', '能多懂一些科学知识', '和我们的生活有联系'];

  const D = () => Y.S.read || (Y.S.read = {});
  const done = id => !!(D()[id] && D()[id].ok);
  R.any = () => Object.keys(D()).length > 0;

  /* 故事屋小桌上的书立（点它打开书单） */
  R.board = () => `<g class="rdb${R.any() ? '' : ' fresh'}" style="cursor:pointer"><g transform="translate(372 424)"><ellipse cy="4" rx="40" ry="7" fill="url(#gsh)"/><circle class="rdglow" cy="-40" r="50" fill="url(#rglow)"/><path d="M-30 0 V-56 M30 0 V-56" stroke="#a8744c" stroke-width="4" stroke-linecap="round"/><rect x="-40" y="-50" width="80" height="50" rx="7" fill="#e9b47c" ${OL}/><rect x="-34" y="-44" width="68" height="40" rx="4" fill="#c98d5e" opacity=".55"/>${['#ffb3c7', '#9fd4ff', '#ffe08a', '#9be07f'].map((c, i) => `<rect x="${-28 + i * 14}" y="${-42 + (i % 2) * 4}" width="12" height="${40 - (i % 2) * 4}" rx="2" fill="${c}" ${OL}/><rect x="${-26 + i * 14}" y="${-36 + (i % 2) * 4}" width="8" height="3" rx="1" fill="#fff" opacity=".7"/>`).join('')}<rect x="-44" y="-6" width="88" height="12" rx="4" fill="url(#gwood)" ${OL}/><g transform="translate(0 -70)"><g class="psign"><rect x="-44" y="-16" width="88" height="32" rx="10" fill="#fffaf0" stroke="#ff8fab" stroke-width="2.5"/><text y="6" text-anchor="middle" class="ptg" font-size="17" fill="#c44a72">学校书单</text></g></g><rect x="-50" y="-92" width="100" height="100" fill="transparent"/></g></g>`;

  /* ───────── 书单 ───────── */
  let body, st = 1, cur = null, tmp = null;
  R.open = () => {
    body = Y.sheet('学校书单 · 三年级上学期', '', 'reading');
    st = 1; cur = null;
    for (const s of [1, 2, 3, 4]) if (!BOOKS.filter(b => b.st === s).every(b => done(b.id))) { st = s; break; }
    list(); Y.say(R.any() ? 'rd_back' : 'rd_in');
    body.addEventListener('click', onClick);
    body.addEventListener('input', onInput);
  };
  const cover = b => `<svg viewBox="0 0 60 78"><rect x="4" y="2" width="52" height="72" rx="5" fill="${b.c}" ${OL}/><rect x="4" y="2" width="9" height="72" rx="3" fill="#fff" opacity=".45"/><rect x="18" y="14" width="32" height="26" rx="4" fill="#fffaf0" opacity=".85"/><circle cx="34" cy="27" r="7" fill="${b.c}"/>${done(b.id) ? '<circle cx="48" cy="62" r="10" fill="#3fae7a" stroke="#fff" stroke-width="2.5"/><path d="M43 62 l4 4 l7 -8" stroke="#fff" stroke-width="3" fill="none"/>' : ''}</svg>`;
  const tabs = () => `<div class="rd-tabs">${STAGES.map(s => `<button class="${s.n === st ? 'on' : ''}" data-st="${s.n}"><b>${s.nm}</b><small>${s.wk}</small></button>`).join('')}</div>`;
  const list = () => {
    cur = null;
    if (st === 5) { book5(); return; }
    body.innerHTML = tabs() + `<div class="rd-books">${BOOKS.filter(b => b.st === st).map(b => `<button class="rd-book" data-b="${b.id}"><span class="rd-cv">${cover(b)}</span><span class="rd-inf"><em class="${b.must ? 'must' : 'rec'}">${b.must ? '必读书' : '推荐书'}</em><b>《${b.t}》</b><small>${b.a || ('讲的是' + b.about + '的故事')}</small><i>${done(b.id) ? '✓ 想一想卡做好了' : '点开，读完真书来想一想'}</i></span></button>`).join('')}</div>${OUT[st] ? `<p class="rd-out"><b>学校还要做</b>${Y.T(OUT[st])}<button class="rp sm" data-say="${OUT[st]}" aria-label="再听一遍">${Y.SPK}</button></p>` : ''}<p class="rd-note">${Y.T('rd_note')}</p>`;
  };
  const OUT = { 1: 'rd_out1', 3: 'rd_out3' };
  const chips = (arr, sel, key, multi) => `<div class="rd-chips">${arr.map((w, i) => `<button class="chip${(multi ? (sel || []).includes(i) : sel === i) ? ' on' : ''}" data-ch="${key}" data-i="${i}">${w}</button>`).join('')}</div>`;
  const inp = (key, ph, v) => `<input class="rd-in" data-in="${key}" maxlength="40" placeholder="${ph}" value="${Y.esc(v || '')}">`;
  const open = id => {
    const b = BOOKS.find(z => z.id === id); cur = b;
    tmp = JSON.parse(JSON.stringify(D()[id] || {}));
    draw(); Y.say(b.task);
  };
  const draw = () => {
    const b = cur, v = tmp;
    let h = `<button class="rd-back" data-v="list">‹ 回书单</button><div class="rd-head"><span class="rd-cv">${cover(b)}</span><div><b>《${b.t}》</b><small>${b.a || ('讲的是' + b.about + '的故事')}</small><p class="rd-task">${Y.T(b.task)}<button class="rp sm" data-say="${b.task}" aria-label="再听一遍">${Y.SPK}</button></p></div></div><div class="rd-card"><p class="rd-how">${Y.T(HOW[b.kind])}</p>`;
    if (b.kind === 'hero') {
      h += `<h5>① 我最喜欢的童话人物</h5>${chips(HERO.map(x => x[0]), v.hero, 'hero')}`;
      if (v.hero != null) h += `<h5>② 用三句话说说这个故事</h5>${inp('s1', '谁？', v.s1)}${inp('s2', '遇到了什么事？', v.s2)}${inp('s3', '最后怎样了？', v.s3)}<h5>③ 一句话道理</h5>${chips(HERO[v.hero][1], v.why, 'why')}${inp('own', '也可以写自己想到的道理', v.own)}`;
    }
    if (b.kind === 'learn') h += `<p class="rd-link">${Y.T('rd_link_szs')}</p><h5>① 我向孙中山学（可以选几个）</h5>${chips(Q_SUN, v.q, 'q', 1)}<h5>② 书里哪件事让我看出来？</h5>${inp('ev', '用一两句话写下来', v.ev)}`;
    if (b.kind === 'tell') h += `<h5>① 我要讲哪一个故事</h5>${chips(GRIMM, v.story, 'story')}<h5>② 讲故事的顺序</h5>${inp('s1', '开头：从前，有……', v.s1)}${inp('s2', '遇到了什么麻烦？', v.s2)}${inp('s3', '是怎么解决的？', v.s3)}${inp('s4', '结尾怎样了？', v.s4)}<h5>③ 讲之前对一对小妙招</h5>${chips(TIPS, v.tips, 'tips', 1)}`;
    if (b.kind === 'like') h += `<h5>① 我最喜欢的人物</h5>${inp('who', '写下人物的名字', v.who)}<h5>② 我觉得他（她）……（可以选几个）</h5>${chips(Q_LIKE, v.q, 'q', 1)}<h5>③ 因为书里写到……</h5>${inp('ev', '写一件书里的事', v.ev)}`;
    if (b.kind === 'two') {
      const col = (k, nm) => `<div class="rd-col"><b>${nm}</b>${(v[k] || []).map((x, i) => `<p class="rd-it">${Y.esc(x)}<button class="x2" data-del="${k}" data-i="${i}" aria-label="删掉">✕</button></p>`).join('')}${(v[k] || []).length < 4 ? `<div class="rd-add">${inp(k + 'n', '写一条', '')}<button class="pill sm" data-add="${k}">加上</button></div>` : ''}</div>`;
      h += `<h5>① 宝葫芦带来了什么</h5><div class="rd-two">${col('good', '😊 幸福')}${col('bad', '😣 烦恼')}</div><h5>② 我明白了</h5>${chips(BHL_WHY, v.why, 'why')}${inp('own', '也可以写自己想到的', v.own)}`;
    }
    if (b.kind === 'trait') h += `<h5>① 这是一个怎样的狐狸爸爸（可以选几个）</h5>${chips(Q_FOX, v.q, 'q', 1)}<h5>② 书里哪件事能看出来？</h5>${inp('ev', '写一件书里的事', v.ev)}`;
    if (b.kind === 'sort') {
      const put = v.put || {};
      h += `<h5>① 把卡片放进对的一边：先点卡片，再点“优点”或“缺点”</h5><div class="rd-cards">${MO.map(([w], i) => put[i] == null ? `<button class="chip${tmp.sel === i ? ' on' : ''}" data-mo="${i}">${w}</button>` : '').join('')}</div><div class="rd-two">${[[1, '👍 优点'], [0, '👎 缺点']].map(([g, nm]) => `<button class="rd-col rd-drop" data-g="${g}"><b>${nm}</b>${MO.map(([w], i) => put[i] === g ? `<p class="rd-it">${w}</p>` : '').join('')}</button>`).join('')}</div><h5>② 是什么让他变成了真正的小男孩？</h5>${inp('ev', '因为他改掉了……，变得……', v.ev)}`;
    }
    if (b.kind === 'pick') h += `<p class="rd-link">${Y.T('rd_link_tdz')}</p><h5>① 我想把哪一篇放进语文书</h5>${inp('pick', '写下篇名', v.pick)}<h5>② 理由（至少选两条）</h5>${chips(WHY_TDZ, v.q, 'q', 1)}${inp('own', '还可以写自己的理由', v.own)}`;
    h += `</div><div class="row rd-save"><p class="rd-say"></p><button class="pill" data-v="save">做好了，收进手册</button></div>`;
    body.innerHTML = h;
  };
  /* 每张卡做到什么程度算“做好了”：选了该选的，打字的地方不强求 */
  const ready = () => {
    const v = tmp;
    switch (cur.kind) {
      case 'hero': return v.hero != null && (v.why != null || (v.own || '').trim());
      case 'learn': case 'like': case 'trait': return (v.q || []).length > 0;
      case 'tell': return v.story != null && (v.tips || []).length === TIPS.length;
      case 'two': return (v.good || []).length > 0 && (v.bad || []).length > 0;
      case 'sort': return Object.keys(v.put || {}).length === MO.length;
      case 'pick': return (v.q || []).length >= 2;
    }
    return false;
  };
  const NEED = { hero: 'rd_need_hero', learn: 'rd_need_q', like: 'rd_need_q', trait: 'rd_need_q', tell: 'rd_need_tell', two: 'rd_need_two', sort: 'rd_need_sort', pick: 'rd_need_pick' };
  const say = k => { const p = body.querySelector('.rd-say'); if (p) { p.innerHTML = Y.T(k); p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop'); } Y.say(k); };
  /* 还没做好时，把要补的那一块滚到眼前，闪一下 */
  const NEED_AT = { hero: v => v.hero == null ? '[data-ch="hero"]' : '[data-ch="why"]', tell: v => v.story == null ? '[data-ch="story"]' : '[data-ch="tips"]', two: () => '.rd-two', sort: () => '.rd-cards', learn: () => '[data-ch="q"]', like: () => '[data-ch="q"]', trait: () => '[data-ch="q"]', pick: () => '[data-ch="q"]' };
  const need = () => {
    const sel = NEED_AT[cur.kind] && NEED_AT[cur.kind](tmp), el = sel && body.querySelector(sel);
    const box = el && (el.closest('.rd-chips') || el);
    if (!box) return;
    box.scrollIntoView({ block: 'center', behavior: 'smooth' });
    box.classList.remove('need'); void box.offsetWidth; box.classList.add('need');
  };

  /* 总结期：阅读成长手册 */
  const book5 = () => {
    const v = D()._hb || {}, n = BOOKS.filter(b => done(b.id)).length;
    body.innerHTML = tabs() + `<div class="rd-hb"><div class="rd-cover"><small>我的</small><b>阅读成长手册</b><span>${Y.esc(Y.nameOf())}</span><i>已经做好 ${n} / 8 张想一想卡</i></div><div class="rd-card"><p class="rd-how">${Y.T('rd_h_hb')}</p><h5>① 我最喜欢的书</h5>${chips(BOOKS.map(b => '《' + b.t + '》'), v.fav, 'fav')}<h5>② 我的收获</h5>${inp('gain', '读完这些书，我学到了……', v.gain)}<h5>③ 我想对作者说</h5>${inp('say', '写一句想对作者说的话', v.say)}<div class="row rd-save"><p class="rd-say"></p><button class="pill" data-v="hb">写好了</button></div></div><div class="rd-list">${BOOKS.filter(b => done(b.id)).map(b => `<p>✓ 《${b.t}》的想一想卡</p>`).join('')}</div></div>`;
    tmp = JSON.parse(JSON.stringify(v));
  };

  let busy = false;
  const onInput = e => { const i = e.target.closest('[data-in]'); if (!i || !tmp) return; tmp[i.dataset.in] = i.value.slice(0, 40); };
  const onClick = async e => {
    const b = e.target.closest('button'); if (!b || busy) return;
    Y.sfx('tap');
    if (b.dataset.st) { st = +b.dataset.st; list(); if (st === 5) Y.say('rd_h_hb'); return; }
    if (b.dataset.b) { open(b.dataset.b); return; }
    if (b.dataset.say) { Y.say(b.dataset.say); return; }
    if (b.dataset.v === 'list') { list(); return; }
    if (b.dataset.ch) {
      const k = b.dataset.ch, i = +b.dataset.i, multi = ['q', 'tips'].includes(k);
      if (multi) { const a = tmp[k] || (tmp[k] = []); const j = a.indexOf(i); if (j >= 0) a.splice(j, 1); else a.push(i); }
      else tmp[k] = tmp[k] === i ? null : i;
      if (k === 'hero') tmp.why = null;
      if (st === 5 && !cur) { body.querySelectorAll(`[data-ch="${k}"]`).forEach(c => c.classList.toggle('on', +c.dataset.i === tmp[k])); return; }
      draw(); return;
    }
    if (b.dataset.add) { const k = b.dataset.add, t = (tmp[k + 'n'] || '').trim(); if (!t) return; (tmp[k] || (tmp[k] = [])).push(t); tmp[k + 'n'] = ''; draw(); return; }
    if (b.dataset.del) { tmp[b.dataset.del].splice(+b.dataset.i, 1); draw(); return; }
    if (b.dataset.mo) { tmp.sel = +b.dataset.mo; draw(); return; }
    if (b.dataset.g != null && cur && cur.kind === 'sort') {
      if (tmp.sel == null) { say('rd_mo_pick'); return; }
      const [, g] = MO[tmp.sel];
      if (g !== +b.dataset.g) { Y.sfx('soft'); say(g ? 'rd_mo_x1' : 'rd_mo_x0'); return; }
      (tmp.put || (tmp.put = {}))[tmp.sel] = g; tmp.sel = null; Y.sfx('pop'); draw(); return;
    }
    if (b.dataset.v === 'save') {
      if (!ready()) { Y.sfx('soft'); say(NEED[cur.kind]); need(); return; }
      delete tmp.sel; tmp.ok = 1; D()[cur.id] = tmp; Y.save(); Y.sfx('win');
      busy = true; say('rd_saved'); busy = false;
      const all = BOOKS.every(z => done(z.id));
      setTimeout(() => { if (cur) { list(); if (all) Y.say('rd_all'); } }, 900);
      return;
    }
    if (b.dataset.v === 'hb') {
      if (tmp.fav == null) { Y.sfx('soft'); say('rd_need_hb'); return; }
      D()._hb = tmp; Y.save(); Y.sfx('win'); say('rd_hb_ok');
    }
  };
}
