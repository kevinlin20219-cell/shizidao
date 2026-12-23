'use strict';
/* 拾字岛 · 下册（春夏岛）的剧情：现在做什么、居民说什么、下册词语罐、两座岛来回坐船。
   八个单元互相独立，没有先后门槛：箭头只是建议下一个去哪里。新课本到了，在 UNITS 里增删、换顺序就行。 */
{
  const Y = window.Y;
  const X = Y.xia = {};
  /* 地点、完成标记、画面编号 */
  X.UNITS = [
    { id: 'spring', f: 'x1', sc: 'xspring', go: '读春天的诗', two: ['xplant', '去小花圃'], folk: 'xiaoman' },
    { id: 'fable', f: 'x2', sc: 'xfable', go: '进树林', folk: 'baishu' },
    { id: 'fest', f: 'x3', sc: 'xfest', go: '读节日的诗', two: ['xfeast', '去过节'], folk: null },
    { id: 'lab', f: 'x4', sc: 'xlab', go: '进小棚', folk: 'paopao' },
    { id: 'cloud', f: 'x5', sc: 'xcloud', go: '上云台', folk: 'yuntuan' },
    { id: 'lane', f: 'x6', sc: 'xlane', go: '进巷子', folk: 'denden' },
    { id: 'sea', f: 'x7', sc: 'xsea', go: '下海底', folk: 'gulu' },
    { id: 'stage', f: 'x8', sc: 'xstage', go: '看戏去', folk: null }
  ];
  const U = id => X.UNITS.find(u => u.id === id);
  X.done = id => { const u = U(id); return !!u && Y.has(u.f); };
  X.count = () => X.UNITS.filter(u => Y.has(u.f)).length;
  X.next = () => X.UNITS.find(u => !Y.has(u.f) && Y.scenes[u.sc]);
  X.goal = () => { if (!Y.has('xhi')) return null; const u = X.next(); return u ? { k: 'qg_' + u.id, at: u.id } : { k: 'qg_end', at: null }; };
  X.nextText = () => { const g = X.goal(); return !g || !g.at ? '下一件事：在春夏岛上四处逛逛。' : '下一件事：' + Y.T(g.k).replace(/[。！]$/, '') + '。'; };

  /* 下册词语罐：[词, 意思, 去哪儿找] */
  X.JAR = {};
  X.words = o => Object.assign(X.JAR, o);
  X.jar = (k, el) => {
    if (el) el.classList.add('got');
    if (Y.addTo('jar2', k)) { Y.sfx('ding'); Y.toast(`<b>${X.JAR[k][0]}</b> 收进了下册词语罐`); }
    if (el) Y.say('qj_' + k);
  };
  X.openJar = () => {
    const ks = Object.keys(X.JAR), got = k => Y.S.jar2.includes(k);
    const n = ks.filter(got).length;
    const b = Y.sheet('下册词语罐', `<p class="sh-sub">收到了 ${n} 个，一共 ${ks.length} 个。点一个词，听听它是什么意思。</p><div class="xj">${ks.map(k => `<button class="xjw${got(k) ? '' : ' no'}" data-w="${k}">${got(k) ? X.JAR[k][0] : '？'}</button>`).join('')}</div><div class="xjc">还没收到的词，点一下会告诉你去哪里找。</div>`, 'xjar');
    b.addEventListener('click', e => {
      const w = e.target.closest('[data-w]'); if (!w) return; const k = w.dataset.w, [t, m, at] = X.JAR[k];
      b.querySelectorAll('.xjw').forEach(x => x.classList.toggle('sel', x === w));
      if (got(k)) { b.querySelector('.xjc').innerHTML = `<b>${t}</b>${m}`; Y.say('qj_' + k); } else { Y.sfx('soft'); b.querySelector('.xjc').textContent = '去这里找：' + at; }
    });
  };

  /* 做完一个单元：只在第一次给奖励，说清得到什么、放在哪、下一步 */
  X.finish = async (id, item, title, where) => {
    const u = U(id), first = !Y.has(u.f); Y.set(u.f);
    if (!first) { Y.go('map2', 'from_' + id); return; }
    Y.addTo('items', item);
    const v = await Y.reward({ icon: Y.itemIcon(item), title, where: (where || '') + '它已经放进衣橱里。', next: X.nextText(), go: '现在戴上', ok: '回春夏岛' });
    if (v === 'go') { const w = Y.WEAR[item]; Y.S.wear[w.slot] = item; Y.save(); }
    Y.go('map2', 'from_' + id);
  };

  X.place = id => {
    if (id === 'dock') { Y.map2.meBubble(`<b>码头</b>坐船回上册的秋冬岛<button class="pill sm" data-go="dock">开船</button>`, 60000); Y.say('qp_dock'); return; }
    const u = U(id), p = Y.map2.PL[id];
    if (!Y.scenes[u.sc]) { Y.map2.meBubble(`<b>${p.n}</b>雾还很浓，过几天再来。`); return; }
    Y.map2.meBubble(`<b>${p.n}</b><span class="xtwo"><button class="pill sm${u.two && Y.has(PAIR[id][0]) ? ' okd' : ''}" data-go="${id}">${u.go}</button>${u.two ? `<button class="pill sm${Y.has(PAIR[id][1]) ? ' okd' : ''}" data-go="${u.two[0]}">${u.two[1]}</button>` : ''}</span>`, 60000); Y.say('qp_' + id);
  };
  /* 坐船 */
  X.sail = async to => {
    Y.sfx('whoosh');
    const v = Y.el('div', 'xsail', `<svg viewBox="0 0 400 220"><path d="M0 150 q25 -14 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V220 H0z" fill="#6fd0dc"/><g class="xsb${to === 1 ? ' rev' : ''}"><g transform="translate(200 148)">${Y.boatArt('B', 'fish')}</g></g><path d="M0 172 q25 -14 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V220 H0z" fill="#a8ecec"/></svg><b>${to === 1 ? '开往上册 · 秋冬岛' : '开往下册 · 春夏岛'}</b>`);
    document.getElementById('ui').appendChild(v);
    await new Promise(r => setTimeout(r, 1500));
    if (to === 1) { Y.S.isle = 1; Y.save(); await Y.go('map', 'from_bridge'); } else await Y.go('map2', 'from_dock');
    v.classList.add('out'); setTimeout(() => v.remove(), 450);
  };
  X.enter = id => { if (id === 'dock') return X.sail(1); const u = U(id); Y.go(u ? u.sc : id); };
  /* 一个地方有两件事（诗灯 + 小花圃 / 过节）：都做完才算完成，先做哪件都行 */
  const PAIR = { spring: ['xa_po1', 'xa_pl', 'peach', '春光坡的雾散开了！', '桃花发夹到手啦，'], fest: ['xa_po3', 'xa_fe', 'knot', '节日街亮起来了！', '红绳结到手啦，'] };
  X.pair = (id, f, other) => { const [a, b, item, t, w] = PAIR[id]; if (Y.has(a) && Y.has(b)) X.finish(id, item, t, w); else Y.go(other); };

  X.words({
    nuan: ['沙暖', '沙滩被太阳晒得暖暖的。', '春光坡《绝句》'], xianzhi: ['先知', '最先知道。', '春光坡《惠崇春江晚景》'], tiande: ['添得', '多了，增加了。', '春光坡《三衢道中》'],
    chu: ['触', '撞到，碰到。', '寓言林《守株待兔》'], aoman: ['傲慢', '看不起别人，对人没有礼貌。', '寓言林“小伞和小扇”'], zancheng: ['赞成', '同意别人的看法或做法。', '寓言林“小岛讨论会”'],
    tongtong: ['曈曈', '太阳刚出来，又亮又暖的样子。', '节日街《元日》'], yaozhi: ['遥指', '指向很远的地方。', '节日街《清明》'], beisi: ['倍思亲', '加倍地想念亲人。', '节日街《九月九日忆山东兄弟》'], tuanyuan: ['团圆', '分开的一家人又聚在一起。', '节日街“点亮节日灯”'],
    manman: ['慢慢地', '不快，一点一点地。', '实验小棚“让鸡蛋浮起来”'], qimiao: ['奇妙', '又新奇，又美妙。', '奇想云台“想象接龙”'], rexin: ['热心肠', '总是乐意帮助别人。', '童年巷“有特点的人”'],
    yinyue: ['隐隐约约', '看不清楚，或者听不清楚。', '海底观测站“海底记录”'], quangao: ['劝告', '用道理让别人愿意改正。', '海底观测站“好好劝一劝”'], yichuan: ['一传十，十传百', '一句话传来传去，很多人都知道了。', '故事戏台“咚咚怪”']
  });

  let cn = 0;
  X.talkTo = async id => {
    Y.map2.setBusy(true);
    try {
      const u = X.UNITS.find(z => z.folk === id);
      if (u && !Y.has(u.f) && Y.scenes[u.sc]) { const v = await Y.talk(id, `qf_${id}1`, [['好呀，去看看', 'go'], ['等一会儿', 'no']]); if (v === 'go') { Y.map2.setBusy(false); return Y.go(u.sc); } }
      else await Y.talk(id, `qf_${id}${2 + cn++ % 2}`);
    } finally { Y.map2.setBusy(false); }
  };
  X.onMap = async arg => {
    if (arg === 'title') return Y.story.title();
    if (!Y.has('xhi')) {
      Y.map2.setBusy(true);
      await Y.chat([['yeye', 'qn_1'], ['yeye', 'qn_2'], ['yeye', 'qn_3']]);
      Y.set('xhi'); Y.map2.setBusy(false); Y.map2.updHud(); return;
    }
    if (X.count() === 8 && !Y.has('xend')) { Y.set('xend'); Y.map2.setBusy(true); await Y.chat([['yeye', 'qn_e1'], ['yeye', 'qn_e2']]); Y.map2.setBusy(false); }
  };
}
