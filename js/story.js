'use strict';
/* 拾字岛 · 剧情：现在要做的事、居民说的话、落叶堆、飘着的字、各个地方能不能进 */
{
  const Y = window.Y;
  const St = Y.story = {};

  /* 风里的字：[台词编号用的拼音, 字本上显示的词] */
  St.CHARS = {
    诗: ['shi', '古诗'], 学: ['xue', '学堂'], 事: ['shi4', '故事'], 话: ['hua', '童话'], 草: ['cao', '草地'], 剧: ['ju', '剧场'], 邮: ['you', '邮局'],
    秋: ['qiu', '秋天'], 枫: ['feng', '枫叶'], 霜: ['shuang', '霜叶'], 径: ['jing', '小径'], 湖: ['hu', '湖面'], 叶: ['ye', '树叶'], 灯: ['deng', '灯笼'], 船: ['chuan', '小船'], 晚: ['wan', '傍晚']
  };
  /* 招牌缺的字 */
  const SIGN = {};
  Object.keys(Y.map.PL).forEach(id => { const p = Y.map.PL[id]; if (p.miss >= 0) SIGN[[...p.n][p.miss]] = id; });

  /* 词语罐：[词, 意思, 还没收到时的提示] */
  St.JAR = {
    feng: ['像一阵风似的', '跑得特别快，像风一样。', '大树学堂的卡片里'],
    qiao: ['悄悄地', '轻轻地，不让别人发现。', '大树学堂的卡片里'],
    pobu: ['迫不及待', '急得一刻也等不了。', '大树学堂的卡片里'],
    zuo: ['坐', '在《山行》里是“因为”。', '古诗山《山行》里'],
    hongyu: ['红于', '比……还红。', '古诗山《山行》里'],
    yaowang: ['遥望', '从很远的地方看。', '古诗山《望洞庭》里'],
    xiaoxiao: ['萧萧', '形容风声，这里是秋风吹梧桐叶的声音。', '古诗山《夜书所见》里'],
    cuzhi: ['促织', '就是蟋蟀。', '古诗山《夜书所见》里'],
    budong: ['一动也不敢动', '形容特别小心，连动都不敢动一下。', '故事屋那本书的第 3 页'],
    mang: ['忙来忙去', '一会儿忙这个，一会儿忙那个。', '故事屋那本书的第 3 页'],
    nuan: ['暖暖和和', '很暖和，很舒服。', '故事屋那本书的第 5 页'],
    rehu: ['热乎乎', '热热的，暖暖的。', '童话森林·小茶壶咕嘟说的话里'],
    gun: ['圆滚滚', '又圆又胖的样子。', '童话森林·橡果圆圆说的话里'],
    cuilv: ['翠绿', '又鲜又亮的绿色，像刚长出来的嫩叶。', '观察草地·小鸟的观察本里'],
    yizhayan: ['一眨眼', '眨一下眼睛那么短的时间，形容特别快。', '观察草地·小鸟的观察本里'],
    helong: ['合拢', '张开的东西合起来，比如花瓣合拢了。', '观察草地·傍晚的小花'],
    shubuqing: ['数不清', '多得数也数不过来。', '海边邮局·珊瑚岛的明信片'],
    shanshan: ['闪闪发亮', '亮晶晶的，好像在闪光。', '海边邮局·海边小镇的明信片'],
    baoku: ['宝库', '放着很多宝贝的地方。这里是说，森林里好东西特别多。', '海边邮局·大森林的明信片'],
    dan: ['但', '在《鹿柴》里是“只”的意思。', '古诗山《鹿柴》里'],
    bishui: ['碧水', '青绿色的水。', '古诗山《望天门山》里'],
    lianyan: ['潋滟', '水波一闪一闪、亮晶晶的样子。', '古诗山《饮湖上初晴后雨》里'],
    shasha: ['沙沙', '风吹树叶的声音。', '古诗山脚下的枫树旁（带着音乐盒去听）'],
    huhu: ['呼呼', '大风吹过的声音。', '春夏岛路牌边的风向袋旁（带着音乐盒去听）'],
    huahua: ['哗哗', '海浪、大水流动的声音。', '沙滩上（带着音乐盒去听）'],
    dingdong: ['叮咚', '水珠滴在石头上、泉水流动的声音。', '小泉眼旁（带着音乐盒去听）'],
    jjzz: ['叽叽喳喳', '很多小鸟一起叫的声音，听起来很热闹。', '故事屋旁边的鸟屋（带着音乐盒去听）'],
    guagua: ['呱呱', '青蛙的叫声。', '观察草地边的小池塘（带着音乐盒去听）'],
    quan: ['蜷成一团', '把身子弯起来，缩成一个圆球。', '冬日集市·旧书摊的书里'],
    mmdd: ['满满当当', '装得很满，一点儿空地方也没有。', '冬日集市·旧书摊的书里'],
    dongjiang: ['冻僵', '冻得发硬，不灵活了。', '冬日集市·旧书摊的书里']
  };
  St.jar = (k, el) => {
    if (el) { el.classList.add('got'); }
    if (Y.addTo('jar', k)) { Y.sfx('ding'); Y.toast(`<b>${St.JAR[k][0]}</b> 收进了词语罐`); if (el) Y.say('j_' + k); }
    else if (el) Y.say('j_' + k);
  };

  /* 衣橱里每件东西去哪儿找（还没找到时显示） */
  const HINT = { pen: '大树学堂·写字课', beanie: '冬日集市·暖心小铺', hulu: '冬日集市·冰糖葫芦车', flake: '冬日集市·雪人乐园', keyn: '冬日集市·旧书摊', press: '海边邮局·小岛日报', leaf: '一开始就有', star: '大树学堂', shell: '码头·嘎嘎婶', maple: '古诗山·松果', bow: '落叶堆里', bowtie: '落叶堆里', wreath: '落叶堆里', detect: '故事屋·熊伯伯', wand: '童话森林', loupe: '观察草地·刷刷', stamp: '海边邮局·蓝蓝', lantern: '古诗山·松果', note: '小剧场·叮叮', idea: '岛长的回信', mic: '小剧场·叮叮', peach: '春夏岛·春光坡', acorn: '春夏岛·寓言林', knot: '春夏岛·节日街', goggle: '春夏岛·实验小棚', cloudp: '春夏岛·奇想云台', kite: '春夏岛·童年巷', snork: '春夏岛·海底观测站', drum: '春夏岛·故事戏台' };
  St.hint = id => HINT[id] || '下一章';
  St.wearable = id => id in HINT;
  const PILE_ITEM = ['bow', 'bowtie', 'wreath'];

  /* ───────── 现在要做的事 ───────── */
  St.goal = () => {
    if (!Y.has('hello')) return null;
    if (!Y.has('u1')) return { k: 'g_school', at: 'school' };
    if (!Y.has('tried')) return { k: 'g_home', at: 'home' };
    if (!Y.has('boat')) return { k: 'g_duck', at: 'duck' };
    if (!Y.has('u2')) return { k: 'g_squ', at: 'squ' };
    if (!Y.has('u3')) return { k: 'g_bear', at: 'story' };
    if (!Y.has('u4')) return { k: 'g_forest', at: 'forest' };
    if (!Y.has('u5')) return { k: 'g_meadow', at: 'meadow' };
    if (!Y.has('u6')) return { k: 'g_post', at: 'post' };
    if (!Y.has('end3')) return { k: 'g_end', at: null };
    /* 第四章 */
    if (!Y.has('u7p')) return { k: 'g_poem2', at: 'poem' };
    if (!Y.has('mbox')) return { k: 'g_ding', at: 'ding' };
    if (!Y.island.allSounds()) { const s = Y.island.SND.find(z => !Y.has('sd_' + z.id)); return { k: 'g_sound', at: 's_' + s.id }; }
    if (!Y.has('u7s')) return { k: 'g_concert', at: 'theater' };
    if (!Y.has('u7i')) { const p = Y.island.PB.find(z => !Y.has('pb_' + z.id)); return { k: 'g_idea', at: 'p_' + p.id }; }
    if (!Y.has('u8s')) return { k: 'g_play', at: 'theater' };
    if (!Y.has('u8w')) return { k: 'g_album', at: 'home' };
    /* 第五章 */
    if (!Y.has('c5w')) return { k: 'g_c5w', at: 'school' };
    if (!Y.has('c5f')) return { k: 'g_c5f', at: 'fair' };
    if (!Y.has('c5n')) return { k: 'g_c5n', at: 'post' };
    if (!Y.has('c5d')) return { k: 'g_c5d', at: 'home' };
    return { k: 'g_end4', at: null };
  };
  St.folkVisible = id => Y.has('hello') && (id !== 'ding' || Y.has('end3'));
  St.nextText = () => { const g = St.goal(); return !g || !g.at ? '下一件事：回小岛四处逛逛，收收飘着的字。' : '下一件事：' + Y.T(g.k).replace(/[。！]$/, '') + '。'; };
  St.allDone = () => Y.has('u1') && Y.has('boat') && Y.has('u2');
  St.allDone2 = () => Y.has('u3') && Y.has('u4');
  St.allDone3 = () => Y.has('u5') && Y.has('u6');
  St.allDone4 = () => ['u7p', 'u7s', 'u7i', 'u8s', 'u8w'].every(f => Y.has(f));
  St.allDone5 = () => ['c5w', 'c5f', 'c5n', 'c5d'].every(f => Y.has(f));
  /* 第一章完成卡：收到了什么、招牌上的“？”怎么补 */
  St.chapterCard = (n = 1) => {
    const nw = Y.S.words.filter(c => St.CHARS[c]).length, nj = Y.S.jar.length, ni = Y.S.items.length;
    const miss = Object.keys(Y.map.PL).filter(id => Y.map.PL[id].miss >= 0 && !Y.has('sg_' + id)).length;
    return Y.reward({ icon: `<span class="chn"><small>第</small><b>${'一二三四五'[n - 1]}</b><small>章</small></span>`, title: `第${'一二三四五'[n - 1]}章完成啦！`, where: [nw && `字本里有 ${nw} 个字`, nj && `词语罐里有 ${nj} 个词`, ni && `衣橱里有 ${ni}\u00a0件东西`].filter(Boolean).join('，') + '。', next: miss ? `招牌上还有 ${miss} 个“？”：天上飘着的枫叶里，有它们缺的字，收回来就能补上。` : '招牌上的字全都补齐啦！', ok: '好的' });
  };

  /* ───────── 飘着的字 ───────── */
  St.nextLeaf = () => {
    if (!Y.has('intro')) return null;
    const all = Object.keys(St.CHARS), miss = Object.keys(SIGN).filter(c => !Y.has('sg_' + SIGN[c]));
    const fresh = all.filter(c => !Y.S.words.includes(c) && !miss.includes(c));
    St.leafN = (St.leafN || 0) + 1;
    if (miss.length && St.leafN % 2) return miss[(St.leafN >> 1) % miss.length];
    if (fresh.length) return fresh[St.leafN % fresh.length];
    if (miss.length) return miss[0];
    return all[Math.floor(Math.random() * all.length)];
  };
  St.gotChar = c => {
    const first = Y.addTo('words', c);
    Y.say('c_' + St.CHARS[c][0]);
    let sign = null;
    if (SIGN[c] && !Y.has('sg_' + SIGN[c])) { sign = SIGN[c]; Y.set('sg_' + sign); }
    if (sign) Y.toast(`<b>${c}</b> 回到了招牌上：${Y.map.PL[sign].n}`, 2600);
    else if (first) Y.toast(`<b>${c}</b> 收进了字本`);
    if (first && Y.S.words.length === 1) Y.after(2200, () => { Y.map.meBubble(Y.T('c_first')); Y.say('c_first'); });
    return { sign };
  };

  /* ───────── 到了某个地方 ───────── */
  const OPEN = { home: 1, school: 1, poem: 1, pier: 1, story: 1, forest: 1, meadow: 1, post: 1 };
  St.place = id => {
    const p = Y.map.PL[id];
    if (id === 'bridge') { Y.map.meBubble(`<b>春夏岛</b>那边是下册的内容，现在就能坐船去。<button class="pill sm" data-go="bridge">坐船去下册</button>`, 60000); Y.say('p_bridge'); return; }
    if (OPEN[id] || (id === 'theater' && Y.has('end3'))) {
      const btn = { home: '进屋', school: '进学堂', poem: '上山', pier: '去码头', story: '进故事屋', forest: '进森林', meadow: '去草地', post: '进邮局', theater: '进剧场' }[id];
      Y.map.meBubble(`<b>${p.n}</b><button class="pill sm" data-go="${id}">${btn}</button>`, 60000);
      Y.say(id === 'theater' ? 'p_theater2' : 'p_' + id);
      return;
    }
    Y.map.meBubble(Y.T('p_' + id), 5200); Y.say('p_' + id);
  };
  St.enter = id => { if (id === 'bridge') return Y.xia.sail(2); Y.go({ fair: 'fair', home: 'home', school: Y.has('c5hi') && !Y.has('c5w') ? 'write' : 'school', poem: 'poem', pier: 'boat', story: 'story', forest: 'forest', meadow: 'meadow', post: 'post', theater: 'theater' }[id]); };

  /* 音乐盒（叮叮交给你的） */
  const MBOX = `<svg viewBox="-50 -46 100 92"><ellipse cy="36" rx="40" ry="7" fill="url(#gsh)"/><rect x="-36" y="-8" width="72" height="42" rx="8" fill="#ffc2d8" stroke="${Y.LINE}" stroke-width="2"/><path d="M-36 -8 L-30 -30 H30 L36 -8z" fill="#ffe0ec" stroke="${Y.LINE}" stroke-width="2"/><rect x="-10" y="6" width="20" height="14" rx="3" fill="#ffd06a" stroke="${Y.LINE}" stroke-width="1.5"/><path d="M18 -40 V-22 L30 -26 V-44z" fill="#a58cf4"/><circle cx="14" cy="-22" r="5" fill="#a58cf4"/><circle cx="26" cy="-26" r="5" fill="#a58cf4"/></svg>`;

  /* 叮叮把音乐盒交给你（地图上和剧场里都可能发生） */
  St.giveMbox = async () => {
    await Y.chat([['ding', 'f_ding1'], ['ding', 'f_ding2']]);
    Y.set('mbox'); if (Y.map.refreshSpots) Y.map.refreshSpots(); Y.map.updHud();
    await Y.reward({ icon: MBOX, title: '叮叮把音乐盒交给你！', where: '音乐盒在你手上了。小岛上有小音符的地方，就藏着大自然的声音，走过去听一听，声音会收进音乐盒。', next: '一共 6 种声音，找齐了回小剧场开音乐会。', ok: '出发去找' });
  };

  /* ───────── 和居民说话 ───────── */
  let chatN = 0;
  St.talkTo = async id => {
    Y.map.setBusy(true);
    try {
      if (id === 'owl') {
        if (Y.has('c5hi') && !Y.has('c5w')) { const v = await Y.talk('owl', 'f_owl5', [['好呀，去写字', 'go'], ['等一会儿', 'no']]); if (v === 'go') return Y.go('write'); }
        else if (Y.has('c5w') && chatN % 3 === 2) { chatN++; await Y.talk('owl', 'f_owl6'); }
        else if (!Y.has('u1')) { const v = await Y.talk('owl', 'f_owl1', [['好呀，进学堂', 'go'], ['等一会儿', 'no']]); if (v === 'go') return Y.go('school'); }
        else await Y.talk('owl', ['f_owl2', 'f_owl3'][chatN++ % 2]);
      }
      if (id === 'duck') {
        if (!Y.has('boat')) { const v = await Y.talk('duck', 'f_duck1', [['我来帮你找', 'go'], ['等一会儿', 'no']]); if (v === 'go') return Y.go('boat'); }
        else await Y.talk('duck', ['f_duck2', 'f_duck3'][chatN++ % 2]);
      }
      if (id === 'squ') {
        if (!Y.has('u2')) { const v = await Y.talk('squ', Y.has('pm_seen') ? 'f_squ2' : 'f_squ1', [['好呀，上山', 'go'], ['等一会儿', 'no']]); if (v === 'go') return Y.go('poem'); }
        else if (Y.has('end3') && !Y.has('u7p')) { const v = await Y.talk('squ', 'f_squ5', [['好呀，上山', 'go'], ['等一会儿', 'no']]); if (v === 'go') return Y.go('poem'); }
        else await Y.talk('squ', [Y.has('u7p') ? 'f_squ6' : 'f_squ3', 'f_squ4'][chatN++ % 2]);
      }
      if (id === 'bear') {
        if (!Y.has('u3')) { const v = await Y.talk('bear', 'f_bear1', [['好呀，进故事屋', 'go'], ['等一会儿', 'no']]); if (v === 'go') return Y.go('story'); }
        else await Y.talk('bear', [Y.has('u4') ? 'f_bear5' : 'f_bear4', 'f_bear2', 'f_bear3'][chatN++ % 3]);
      }
      if (id === 'shua') {
        if (!Y.has('u5')) { const v = await Y.talk('shua', 'f_shua1', [['好呀，去草地', 'go'], ['等一会儿', 'no']]); if (v === 'go') return Y.go('meadow'); }
        else await Y.talk('shua', ['f_shua2', 'f_shua3'][chatN++ % 2]);
      }
      if (id === 'lan') {
        if (Y.paper.want()) { const v = await Y.talk('lan', 'f_lan4', [['好呀，进邮局', 'go'], ['等一会儿', 'no']]); if (v === 'go') return Y.go('post'); }
        else if (!Y.has('u6')) { const v = await Y.talk('lan', 'f_lan1', [['好呀，进邮局', 'go'], ['等一会儿', 'no']]); if (v === 'go') return Y.go('post'); }
        else await Y.talk('lan', ['f_lan2', 'f_lan3'][chatN++ % 2]);
      }
      if (id === 'ding') {
        if (!Y.has('mbox')) await St.giveMbox();
        else if (!Y.island.allSounds()) await Y.talk('ding', 'f_ding3');
        else if (!Y.has('u7s')) { const v = await Y.talk('ding', 'f_ding4', [['好呀，进剧场', 'go'], ['等一会儿', 'no']]); if (v === 'go') return Y.go('theater'); }
        else if (Y.has('u7i') && !Y.has('u8s')) { const v = await Y.talk('ding', 'f_ding5', [['好呀，进剧场', 'go'], ['等一会儿', 'no']]); if (v === 'go') return Y.go('theater'); }
        else await Y.talk('ding', ['f_ding6', 'f_ding7'][chatN++ % 2]);
      }
    } finally { Y.map.setBusy(false); Y.map.updHud(); }
  };

  /* ───────── 落叶堆 ───────── */
  St.pile = i => {
    const it = PILE_ITEM[i];
    if (it && !Y.S.items.includes(it)) {
      Y.addTo('items', it);
      Y.reward({ icon: Y.itemIcon(it), title: `落叶堆里找到了${Y.WEAR[it].nm}！`, where: '已经放进衣橱里。', next: '想戴上，点右上角的“衣橱”就行。', go: '现在戴上', ok: '继续玩' })
        .then(v => { if (v === 'go') Y.home.openWardrobe(); else Y.map.flashTool('wear'); });
      return;
    }
    Y.map.meBubble(Y.T('pile_none')); Y.say('pile_none');
  };

  /* ───────── 回到地图时 ───────── */
  St.onMap = async arg => {
    Y.map.updHud();
    Y.fair.snow(Y.scenes.map.root, Y.has('c5hi'));
    if (arg === 'title') return St.title();
    if (arg === 'intro' || !Y.has('hello')) return St.intro();
    if (arg === 'from_school' && Y.has('u1') && !Y.has('tried')) { await Y.talk('yeye', 'n_school'); }
    if (arg === 'from_boat' && Y.has('boat') && !Y.has('u2')) { await Y.talk('yeye', 'n_boat'); }
    if (arg === 'from_story' && Y.has('u3') && !Y.has('u4')) { await Y.talk('yeye', 'n_story'); }
    if (St.allDone() && !Y.has('end1')) { Y.set('end1'); await Y.chat([['yeye', 'n_end1'], ['yeye', 'n_end2']]); await St.chapterCard(1); }
    if (St.allDone2() && !Y.has('end2')) { Y.set('end2'); await Y.chat([['yeye', 'n_end3'], ['yeye', 'n_end4']]); await St.chapterCard(2); }
    if (arg === 'from_meadow' && Y.has('u5') && !Y.has('u6')) { await Y.talk('yeye', 'n_meadow'); }
    if (St.allDone3() && !Y.has('end3')) { Y.set('end3'); await Y.chat([['yeye', 'n_end5'], ['yeye', 'n_end6']]); await St.chapterCard(3); }
    /* 第四章开始：叮叮来了，古诗山多了三盏灯，故事屋多了学校书单 */
    if (Y.has('end3') && !Y.has('ch4hi')) { Y.set('ch4hi'); Y.map.showFolk(); Y.map.updHud(); await Y.chat([['yeye', 'n_ch4a'], ['yeye', 'n_ch4b']]); }
    if (arg === 'from_theater' && Y.has('u7s') && !Y.has('u7i') && !Y.has('pbhi')) { Y.set('pbhi'); Y.map.refreshSpots(); await Y.talk('yeye', 'n_idea'); }
    if (St.allDone4() && !Y.has('end4')) { Y.set('end4'); await Y.chat([['yeye', 'n_end7'], ['yeye', 'n_end8']]); await St.chapterCard(4); }
    /* 第五章开始：下雪了，小广场上要办冬日集市 */
    if (Y.has('end4') && !Y.has('c5hi')) { Y.set('c5hi'); Y.fair.snow(Y.scenes.map.root, true); await Y.map.winter(); Y.map.refreshSpots(); Y.map.updHud(); await Y.chat([['yeye', 'n_c5a'], ['yeye', 'n_c5b'], ['yeye', 'n_c5c']]); }
    if (St.allDone5() && !Y.has('end5')) { Y.set('end5'); await Y.chat([['yeye', 'n_end9'], ['yeye', 'n_end10']]); await St.chapterCard(5); await Y.chat([['yeye', 'n_fin1'], ['yeye', 'n_fin2']]); }
    Y.map.updHud();
  };
  St.intro = async () => {
    Y.map.setBusy(true);
    await Y.chat([['yeye', 'i_1'], ['yeye', 'i_2']]);
    await Y.map.windIntro();
    await Y.talk('yeye', 'i_3');
    /* 说到枫叶时，天上就真的有两片带字的枫叶；说到箭头时，箭头已经出来了 */
    Y.map.spawnLeaf(.32); Y.after(500, () => Y.map.spawnLeaf(.55));
    await Y.talk('yeye', 'i_4');
    Y.set('hello'); Y.map.updHud();
    await Y.talk('yeye', 'i_5');
    Y.map.showFolk(); Y.map.updHud(); Y.map.setBusy(false);
  };

  /* ───────── 小屋里 ───────── */
  St.onHome = tip => {
    if (Y.has('u1') && !Y.has('tried')) { tip.set(Y.S.wear.head === 'star' ? 'h_star2' : 'h_try'); return; }
    if (!Y.has('home_seen')) { Y.set('home_seen'); tip.set('h_first'); return; }
    if (Y.has('u8s') && !Y.has('u8w')) { tip.set('h_album'); return; }
    if (Y.diary.want()) { tip.set('h_diary'); return; }
    tip.set('h_hi', true);
  };
  St.onWear = id => {
    if (id === 'star' && Y.S.wear.head === 'star' && !Y.has('tried')) {
      Y.set('tried');
      /* 先让孩子看一眼戴上的样子，再关衣橱 */
      Y.after(1400, async () => { Y.closeSheet(); Y.sfx('win'); if (Y.home.tip) Y.home.tip.el.hidden = true; await Y.talk('yeye', Y.has('boat') ? 'h_star3' : 'h_star'); Y.map.updHud(); });
    }
  };

  /* ───────── 标题：上册、下册各有一座岛，随便先去哪座 ───────── */
  St.isleIco = n => `<svg viewBox="0 0 160 96" aria-hidden="true"><ellipse cx="80" cy="82" rx="74" ry="12" fill="#a5e4ea"/><path d="M12 78 Q18 56 80 54 Q142 56 148 78 Q80 94 12 78z" fill="#ffe9c2" stroke="${Y.LINE}" stroke-width="2"/><path d="M22 74 Q30 56 80 56 Q130 56 138 74 Q80 86 22 74z" fill="${n === 1 ? '#f6cf8c' : '#a6df84'}"/>${n === 1 ? Y.tree(46, 72, .7, 'gmaple') + Y.tree(116, 72, .62, 'gyel') + Y.tree(82, 66, .8, 'gmaple') : Y.tree(46, 72, .7, 'mck') + Y.tree(116, 72, .66, 'gtree') + Y.tree(82, 66, .8, 'mck')}</svg>`;
  St.title = () => {
    const here = Y.cur === 'map2' ? Y.map2 : Y.map; here.setBusy(true);
    const t = Y.el('div', 'title');
    const has = !!Y.S.pick;
    t.innerHTML = `<div class="tcard"><div class="tyy">${Y.yeye()}</div><h1>拾字岛</h1><p>三年级语文 · 想去哪座岛？</p><div class="isles"><button class="islb shang${has && Y.S.isle !== 2 ? ' last' : ''}" data-v="go" data-i="1">${St.isleIco(1)}<b>上册</b><span>秋冬岛</span></button><button class="islb xia${has && Y.S.isle === 2 ? ' last' : ''}" data-v="go" data-i="2">${St.isleIco(2)}<b>下册</b><span>春夏岛</span></button></div>${has ? '<button class="stay" data-v="new">从头玩</button>' : ''}<small>进度只存在这台设备上 · 版本 ${Y.VER}<span class="vsave"></span></small></div>`;
    document.getElementById('ui').appendChild(t);
    Y.voiceSaved().then(v => { const sp = t.querySelector('.vsave'); if (v && sp && v[1]) sp.textContent = ` · 配音已存到这台设备 ${Math.floor(v[0] / v[1] * 100)}%`; });
    t.addEventListener('click', async e => {
      const b = e.target.closest('[data-v]'); if (!b) return;
      Y.unlock(); Y.sfx('tap');
      if (b.dataset.v === 'new') {
        const box = t.querySelector('.tcard');
        box.innerHTML = `<h2>真的要从头玩吗？</h2><p>上册、下册的进度都会清空，字本、词语罐和衣橱里的东西也会清空。</p><div class="row"><button class="pill" data-v="yes">从头玩</button><button class="pill alt" data-v="no">不了</button></div>`;
        return;
      }
      if (b.dataset.v === 'no') { t.remove(); return St.title(); }
      if (b.dataset.v === 'yes') { Y.reset(); location.reload(); return; }
      const isle = +b.dataset.i || 1; Y.S.isle = isle; Y.save();
      t.remove(); here.setBusy(false);
      Y.music.set(!!Y.S.music);
      if (!Y.S.pick) Y.go('pick'); else if (Y.cur !== (isle === 2 ? 'map2' : 'map')) Y.go(isle === 2 ? 'map2' : 'map'); else if (isle === 2) Y.xia.onMap(''); else St.onMap('');
    });
  };
}
