'use strict';
/* 拾字岛 · 底座：小工具、存档、台词、配音、音乐和音效 */
window.Y = {};
/* 版本号：显示在开始画面，用来确认手机上打开的是不是最新的 */
Y.VER = '12-23c';
{
  const Y = window.Y;
  Y.$ = id => document.getElementById(id);
  Y.NS = 'http://www.w3.org/2000/svg';
  let seed = 11;
  Y.rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  Y.reseed = s => { seed = s; };
  Y.esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  Y.el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  Y.pick = a => a[Math.floor(Y.rnd() * a.length)];

  /* 每个画面自己的计时器，离开画面时一起清掉 */
  let timers = [];
  Y.after = (ms, fn) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  Y.clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

  /* ───────── 存档：只存在这台设备的浏览器里 ───────── */
  const KEY = 'shizi-island-v1';
  const blank = () => ({ v: 1, pick: '', name: '', f: {}, words: [], jar: [], items: ['leaf'], wear: { head: 'leaf' }, music: 1, at: [430, 590], st: {}, ste: '', tales: [], pcs: [], goods: [], album: {}, read: {}, diary: {}, isle: 1, at2: [404, 560], jar2: [], xd: {} });
  Y.S = blank();
  Y.save = () => { try { localStorage.setItem(KEY, JSON.stringify(Y.S)); } catch (e) { } };
  Y.readSave = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  Y.adopt = d => {
    const b = blank();
    if (d && typeof d === 'object' && d.v === 1) for (const k in b) if (k in d && typeof d[k] === typeof b[k] && Array.isArray(d[k]) === Array.isArray(b[k])) b[k] = d[k];
    Y.S = b;
  };
  Y.has = f => !!Y.S.f[f];
  Y.set = f => { if (!Y.S.f[f]) { Y.S.f[f] = 1; Y.save(); } };
  Y.reset = () => { Y.S = blank(); Y.save(); };
  Y.addTo = (list, v) => { if (!Y.S[list].includes(v)) { Y.S[list].push(v); Y.save(); return true; } return false; };
  try { window.claude && window.claude.hot && window.claude.hot.snapshot && window.claude.hot.snapshot(() => ({ S: Y.S })); } catch (e) { }

  /* ───────── 台词：yuwen/lines.json，一句一个编号；配音是同名的 mp3 ───────── */
  Y.LN = {}; Y.SLOW = {}; Y.MUTE = {};
  Y.loadLines = () => fetch('lines.json').then(r => r.json()).then(j => {
    for (const k in j.lines) { const v = j.lines[k]; const t = Array.isArray(v) ? v[0] : v; Y.LN[k] = t; if (Array.isArray(v) && v[1] === '-') Y.MUTE[k] = 1; }
  });
  Y.nameOf = () => Y.S.name || (Y.S.pick === 'bun' || !Y.S.pick ? '派派' : Y.P[Y.S.pick].nm);
  /* 画面上显示的字：{name} 换成孩子起的名字（名字不念出来） */
  Y.T = k => { const t = Y.LN[k]; if (t == null) return k; return t.replace(/\{name\}/g, Y.esc(Y.nameOf())); };
  Y.plain = k => Y.T(k).replace(/<[^>]+>/g, '');

  /* ───────── 配音 ───────── */
  let ac = null, src = null, seq = 0, master = null, vgain = null, stale = false, pend = null;
  const buf = {};
  Y.ac = () => ac;
  const make = () => {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.connect(ac.destination);
    vgain = ac.createGain(); vgain.connect(master);
    Y.music.init();
  };
  Y.unlock = () => {
    try {
      if (!ac) { make(); setTimeout(() => Y.voiceFill(), 8000); }
      else if (stale || (ac.state !== 'running' && ac.state !== 'suspended')) {
        /* 切出去再回来，iPhone 上旧的声音通道常常醒不过来（卡在 interrupted，或显示在跑却没声）：手指一碰就换一个新的 */
        stale = false; Y.hush(); const old = ac; make(); old.close().catch(() => { });
      }
      if (ac.state !== 'running') ac.resume().catch(() => { });
    } catch (e) { }
  };
  ['pointerdown', 'touchend', 'keydown'].forEach(n => addEventListener(n, Y.unlock, true));
  /* 切出去：先停下配音、暂停声音；回来先试着接上，下一次点屏幕再换新通道 */
  const away = () => { if (!ac) return; Y.hush(); stale = true; ac.suspend().catch(() => { }); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) away(); else if (ac) ac.resume().catch(() => { }); });
  addEventListener('pagehide', away);
  /* 录音打成了几十个包（snd/*.mp3，就是把几句 mp3 首尾接在一起），snd/index.json 记着每句在哪个包、从第几个字节开始、有多长 */
  /* 网络慢、不稳时（电脑、国内访问 GitHub）：以前要先下完整个包（几百 KB）才念第一句，孩子一点下一步就没了。
     现在先只下要念的那一句（按字节范围，平均三十几 KB），念起来以后再在后台把整包慢慢下好；下载失败会重试。
     下过的每一句都按“内容指纹”（目录里每句的第 4 项）存进浏览器，下次打开直接读，不用联网；
     重录过的句子指纹不同，不会混用旧录音。空闲时再一个包一个包补齐，玩过几次以后全部配音都在这台设备上 */
  let idx = null, freshIdx = null, fgBusy = 0, bgAbort = null; const whole = {}, warming = {};
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const grab = (url, how, hdr, low) => new Promise((ok, no) => {
    let n = 0;
    const go = () => {
      const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 20000);
      const opt = { signal: ctl.signal }; if (hdr) opt.headers = hdr; if (low) opt.priority = 'low';
      fetch(url, opt).then(r => { if (!r.ok) throw new Error(r.status); return Promise.all([r.status, r[how]()]); })
        .then(v => { clearTimeout(tm); ok(v); }, e => { clearTimeout(tm); if (++n < 3) setTimeout(go, 800 * n); else no(e); });
    };
    go();
  });
  /* 长期存储：浏览器的 Cache 存储（有的地方不让用，比如受限制的小窗口，那就照旧边玩边下） */
  const IDX = 'snd/index.json', clipUrl = h => 'snd/c/' + h + '.mp3';
  const store = (async () => { try { return window.caches ? await caches.open('shizi-voice-v1') : null; } catch (e) { return null; } })();
  const saved = new Set(); let scanned = null;
  const scan = () => scanned || (scanned = store.then(c => c ? c.keys().then(ks => { ks.forEach(r => { const m = r.url.match(/snd\/c\/(\w+)\.mp3$/); if (m) saved.add(m[1]); }); return c; }) : null).catch(() => null));
  const keep = (h, b) => { if (!h || saved.has(h)) return; saved.add(h); const copy = b.slice(0); store.then(c => c && c.put(new Request(clipUrl(h)), new Response(copy, { headers: { 'Content-Type': 'audio/mpeg' } }))).catch(() => saved.delete(h)); };
  const fromStore = h => scan().then(c => c && h && saved.has(h) ? c.match(clipUrl(h)).then(r => r ? r.arrayBuffer() : null) : null).catch(() => null);
  /* 目录：先用存着的（马上能念），同时去网上拿最新的；拿到后存起来、换成新的 */
  const fetchIdx = () => freshIdx || (freshIdx = grab(IDX, 'json').then(([, I]) => {
    idx = Promise.resolve(I);
    store.then(c => c && c.put(new Request(IDX), new Response(JSON.stringify(I), { headers: { 'Content-Type': 'application/json' } }))).catch(() => { });
    return I;
  }).catch(e => { freshIdx = null; throw e; }));
  const getIdx = () => idx || (idx = store.then(c => c ? c.match(IDX) : null).then(r => r ? r.json() : null).catch(() => null)
    .then(I => { const f = fetchIdx(); if (I) { f.catch(() => { }); return I; } return f; }).catch(e => { idx = null; throw e; }));
  /* 整包下好了：把包里每一句按指纹存起来 */
  const split = (p, b, F) => { for (const k in F) { const e = F[k]; if (e[0] === p && b.byteLength >= e[1] + e[2]) keep(e[3], b.slice(e[1], e[1] + e[2])); } };
  const warm = p => {
    if (whole[p] || warming[p]) return; warming[p] = 1;
    grab('snd/' + p + '.mp3', 'arrayBuffer', null, true).then(([, b]) => { whole[p] = b; return (freshIdx || fetchIdx()).then(F => split(p, b, F)); }).catch(() => { warming[p] = 0; });
  };
  const net = ([p, at, len]) => {
    if (whole[p]) return Promise.resolve(whole[p].slice(at, at + len));
    if (bgAbort) bgAbort.abort();             // 后台补齐让路：现在要念的先下
    fgBusy++;
    return grab('snd/' + p + '.mp3', 'arrayBuffer', { Range: `bytes=${at}-${at + len - 1}` }).then(([st, b]) => {
      if (st === 206 && b.byteLength === len) { setTimeout(() => warm(p), 1500); return b; }
      /* 服务器不认字节范围，给了整包：留下来，这个包里别的句子直接切 */
      if (b.byteLength >= at + len) { whole[p] = b; (freshIdx || fetchIdx()).then(F => split(p, b, F)).catch(() => { }); return b.slice(at, at + len); }
      throw new Error('range ' + st);
    }).finally(() => { fgBusy--; });
  };
  let netNote = 0;
  const load = k => buf[k] || (buf[k] = getIdx().then(I => {
    const e = I[k]; if (!e) throw new Error('no ' + k);
    /* 先看这台设备上存没存；没存再上网，用最新的目录（重录后位置可能变了） */
    return fromStore(e[3]).then(b => b || (freshIdx || fetchIdx()).catch(() => I).then(F => { const f = F[k] || e; return net(f).then(d => { keep(f[3], d); return d; }); }));
  }).then(d => new Promise((ok, no) => ac.decodeAudioData(d, ok, no))).catch(e => {
    delete buf[k];
    if (Date.now() - netNote > 60000 && Y.toast) { netNote = Date.now(); Y.toast('网络有点慢，这句配音没下载下来。字都在画面上，可以自己读读看。', 3600); }
    throw e;
  }));
  Y.preload = ks => { if (ac) ks.forEach(k => { if (Y.LN[k] != null && !Y.MUTE[k]) load(k).catch(() => { }); }); };
  /* 空闲时补齐：不在念、没有别的在下载、页面在前面时，才一个包一个包地下；省流量模式不下 */
  let filling = false;
  const bgGet = p => new Promise((ok, no) => {
    const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 90000); bgAbort = ctl;
    fetch('snd/' + p + '.mp3', { signal: ctl.signal, priority: 'low' }).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then(b => { clearTimeout(tm); if (bgAbort === ctl) bgAbort = null; ok(b); }, e => { clearTimeout(tm); if (bgAbort === ctl) bgAbort = null; no(e); });
  });
  Y.voiceFill = async () => {
    if (filling) return; filling = true;
    try {
      const c = await scan(); if (!c) return;
      if (navigator.connection && navigator.connection.saveData) return;
      const F = await (freshIdx || fetchIdx());
      const live = new Set(Object.values(F).map(e => e[3]));
      for (const h of [...saved]) if (!live.has(h)) { saved.delete(h); c.delete(clipUrl(h)).catch(() => { }); }   // 重录后旧的录音删掉
      const packs = [...new Set(Object.values(F).filter(e => !saved.has(e[3])).map(e => e[0]))];
      for (const p of packs) {
        for (let t = 0; t < 4; t++) {
          while (Y.talking || fgBusy > 0 || document.hidden) await sleep(1500);
          if (whole[p]) { split(p, whole[p], F); break; }
          try { split(p, await bgGet(p), F); break; } catch (e) { await sleep(3000 * (t + 1)); }
        }
        await sleep(1200);
      }
    } catch (e) { } finally { filling = false; }
  };
  addEventListener('online', () => { if (ac) Y.voiceFill(); });
  /* 这台设备上存了多少配音（开始画面显示给大人看） */
  Y.voiceSaved = () => scan().then(c => c ? getIdx().then(F => { const hs = new Set(Object.values(F).map(e => e[3])); let n = 0; hs.forEach(h => { if (saved.has(h)) n++; }); return [n, hs.size]; }) : null).catch(() => null);
  /* 一打开就先把“哪句在哪”的小目录拿下来，第一句话少等一会儿 */
  setTimeout(() => getIdx().catch(() => { }), 300);
  Y.talking = false;
  Y.hush = () => { seq++; if (src) { try { src.stop(); } catch (e) { } src = null; } const p = pend; pend = null; if (p) p(); Y.talking = false; Y.music.duck(false); document.documentElement.classList.remove('saying'); };
  /* 一句接一句地念；新的一句会打断还没念完的。返回念完的时刻 */
  Y.sayGap = (gap, ...ks) => new Promise(res => {
    Y.unlock(); Y.hush(); const my = seq;
    /* 停下配音时一定把“念完了”告诉等着的地方；声音通道卡住时也不让游戏干等 */
    let fin = false; const done = () => { if (fin) return; fin = true; if (pend === done) pend = null; res(); };
    pend = done;
    ks = ks.flat().filter(k => k && Y.LN[k] != null && !Y.MUTE[k]);
    if (!ac || !ks.length) return done();
    Y.talking = true; Y.music.duck(true); document.documentElement.classList.add('saying');
    const next = () => {
      if (my !== seq) return done();
      if (!ks.length) { Y.talking = false; Y.music.duck(false); document.documentElement.classList.remove('saying'); return done(); }
      load(ks.shift()).then(b => {
        if (my !== seq) return done();
        const s = src = ac.createBufferSource(), c = ac; s.buffer = b; s.connect(vgain);
        let over = false; const end = () => { if (over) return; over = true; if (my === seq) setTimeout(next, gap); else done(); };
        s.onended = end;
        const t0 = c.currentTime, lim = performance.now() + b.duration * 1000 + 8000; s.start();
        const dog = () => { if (over || my !== seq) return; if (c.state === 'running' && c.currentTime < t0 + b.duration + .3 && performance.now() < lim) return void setTimeout(dog, 800); end(); };
        setTimeout(dog, b.duration * 1000 + 1500);
      }).catch(next);
    };
    next();
  });
  Y.say = (...ks) => Y.sayGap(260, ...ks);

  /* ───────── 音效（现场合成，不占文件） ───────── */
  const tone = (f, t0, dur, type, vol, f2) => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol || .2, t0 + .012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + .02);
  };
  const noise = (t0, dur, f, q, vol, f2) => {
    const n = ac.createBufferSource(), len = Math.ceil(ac.sampleRate * dur), b = ac.createBuffer(1, len, ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    n.buffer = b; const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(f, t0); if (f2) bp.frequency.exponentialRampToValueAtTime(f2, t0 + dur); bp.Q.value = q;
    const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + dur * .3); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    n.connect(bp); bp.connect(g); g.connect(master); n.start(t0); n.stop(t0 + dur);
  };
  /* 青蛙“呱呱”：真蛙叫是一串很快的“咯咯”小脉冲（每秒七八十到一百多下），
     每一声嘴从闭到开（咕→啊），所以用带共鸣的小脉冲一个个拼出来，不用单调的“嘟” */
  let frogBuf = null;
  const mkFrog = () => {
    const sr = ac.sampleRate, len = Math.ceil(sr * .82), b = ac.createBuffer(1, len, sr), d = b.getChannelData(0);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    [[0, .26], [.4, .29]].forEach(([t0, dur], n) => {
      let t = t0;
      while (t < t0 + dur) {
        const u = (t - t0) / dur, open = Math.min(1, u / .3);
        const env = Math.min(1, u / .05) * Math.pow(1 - u, .55);
        const f1 = 360 + 480 * open, f2 = 820 + 520 * open;            // 共鸣：咕(u) → 啊(a)
        const i0 = Math.round(t * sr), pl = Math.round(sr * .012);
        for (let i = 0; i < pl && i0 + i < len; i++) {
          const x = i / sr, k = Math.exp(-x * 430);
          d[i0 + i] += env * k * (.8 * Math.sin(6.2832 * f1 * x) + .55 * Math.sin(6.2832 * f2 * x) + .16 * Math.sin(6.2832 * 2.3 * f2 * x));
        }
        const rate = 72 + 42 * Math.sin(Math.PI * Math.min(1, u * 1.15)) - n * 6;   // 脉冲先密后疏，像“呱——”往下落
        t += (1 + (rnd() - .5) * .12) / rate;
      }
    });
    let m = 0; for (let i = 0; i < len; i++) m = Math.max(m, Math.abs(d[i]));
    for (let i = 0; i < len; i++) d[i] /= m || 1;
    return b;
  };
  Y.sfx = name => {
    if (!ac) return; const t = ac.currentTime + .01;
    try {
      if (name === 'pop') tone(520, t, .12, 'sine', .18, 880);
      else if (name === 'tap') tone(740, t, .07, 'triangle', .1);
      else if (name === 'ding') { tone(1320, t, .7, 'sine', .14); tone(1980, t, .5, 'sine', .06); }
      else if (name === 'win') [523, 659, 784, 1047].forEach((f, i) => { tone(f, t + i * .11, .5, 'triangle', .14); tone(f * 2, t + i * .11, .3, 'sine', .04); });
      else if (name === 'soft') tone(330, t, .25, 'sine', .12, 262);
      else if (name === 'whoosh') noise(t, 1.4, 300, 1.2, .35, 1800);
      else if (name === 'rustle') { for (let i = 0; i < 5; i++) noise(t + i * .13, .22, 2600 + i * 300, 2, .12); }
      else if (name === 'chirp') { for (let i = 0; i < 6; i++) tone(4300, t + i * .07 + (i > 2 ? .25 : 0), .05, 'sine', .07); }
      else if (name === 'splash') { noise(t, .5, 900, .8, .3, 300); tone(300, t, .2, 'sine', .08, 120); }
      else if (name === 'page') noise(t, .3, 3000, .7, .18, 5000);
      /* 第四章·大自然的声音 */
      else if (name === 'leaves') { for (let i = 0; i < 9; i++) noise(t + i * .12, .26, 2600 + (i % 4) * 320, 1.6, .11); }
      else if (name === 'windhu') { noise(t, 2.2, 380, 1.4, .3, 900); noise(t + .7, 1.6, 700, 1.4, .18, 320); }
      else if (name === 'wave') { noise(t, 1.5, 520, .7, .34, 260); noise(t + 1.3, 1.6, 620, .7, .26, 240); }
      else if (name === 'drip') { tone(1400, t, .2, 'sine', .16, 760); tone(1050, t + .34, .24, 'sine', .14, 560); tone(1650, t + .72, .16, 'sine', .1, 900); }
      else if (name === 'birds') { for (let i = 0; i < 10; i++) tone(3000 + ((i * 53) % 9) * 160, t + i * .085 + (i > 4 ? .3 : 0), .06, 'sine', .08, 4300); }
      else if (name === 'frog') {
        if (!frogBuf || frogBuf.sampleRate !== ac.sampleRate) frogBuf = mkFrog();
        const s = ac.createBufferSource(), lp = ac.createBiquadFilter(), g = ac.createGain();
        lp.type = 'lowpass'; lp.frequency.value = 3400; g.gain.value = .34;
        s.buffer = frogBuf; s.connect(lp); lp.connect(g); g.connect(master); s.start(t);
      }
      else if (name === 'bell') { [1568, 1568 * 2.4].forEach((f, i) => tone(f, t, 1.4 - i * .5, 'sine', .12 - i * .05)); tone(1568, t + .35, 1.2, 'sine', .08); }
    } catch (e) { }
  };

  /* ───────── 背景音乐：八音盒小曲，说话时自动变轻 ───────── */
  Y.music = (() => {
    let g = null, on = false, timer = 0, step = 0, next = 0, mood = 'day';
    const SONG = {
      day: { bpm: 96, mel: [67, 0, 72, 0, 76, 74, 72, 0, 69, 0, 72, 0, 67, 0, 0, 0, 65, 0, 69, 0, 72, 71, 69, 0, 67, 0, 64, 0, 62, 0, 0, 0], bass: [48, 48, 45, 45, 41, 41, 43, 43] },
      home: { bpm: 84, mel: [72, 0, 0, 76, 0, 0, 79, 0, 77, 0, 76, 0, 74, 0, 0, 0, 69, 0, 0, 72, 0, 0, 76, 0, 74, 0, 72, 0, 71, 0, 0, 0], bass: [48, 48, 52, 52, 45, 45, 43, 43] },
      poem: { bpm: 72, mel: [69, 0, 72, 0, 74, 0, 76, 0, 74, 0, 72, 0, 69, 0, 0, 0, 67, 0, 69, 0, 72, 0, 74, 0, 72, 0, 69, 0, 67, 0, 0, 0], bass: [45, 45, 43, 43, 41, 41, 43, 43] }
    };
    const hz = m => 440 * Math.pow(2, (m - 69) / 12);
    const note = (m, t, len, v, type) => { const o = ac.createOscillator(), e = ac.createGain(); o.type = type; o.frequency.value = hz(m); e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(v, t + .015); e.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(e); e.connect(g); o.start(t); o.stop(t + len + .05); };
    const pump = () => {
      if (!on || !ac) return;
      const S = SONG[mood], dt = 60 / S.bpm / 2;
      while (next < ac.currentTime + .3) {
        const m = S.mel[step % S.mel.length];
        if (m) { note(m, next, dt * 3.2, .09, 'triangle'); note(m + 12, next, dt * 1.6, .025, 'sine'); }
        if (step % 4 === 0) note(S.bass[(step / 4 | 0) % S.bass.length], next, dt * 3.8, .06, 'sine');
        step++; next += dt;
      }
      timer = setTimeout(pump, 120);
    };
    return {
      init() { g = ac.createGain(); g.gain.value = .55; g.connect(master); next = 0; this.set(!!Y.S.music); },
      set(v) { on = v && !!ac; clearTimeout(timer); if (on) { next = Math.max(next, ac.currentTime + .05); pump(); } },
      mood(m) { if (SONG[m] && m !== mood) { mood = m; step = 0; } },
      duck(d) { if (g && ac) g.gain.setTargetAtTime(d ? .16 : .55, ac.currentTime, .15); }
    };
  })();
}
