'use strict';
/* 拾字岛 · 底座：小工具、存档、台词、配音、音乐和音效 */
window.Y = {};
/* 版本号：显示在开始画面，用来确认手机上打开的是不是最新的 */
Y.VER = '12-20b';
/* 圆圆的标题字体：放在后面加载，打不开（国内、有的 App 里）也不会让网页一直白屏，用手机自带字体 */
{ const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=ZCOOL+KuaiLe&display=swap'; document.head.appendChild(l); }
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
  const blank = () => ({ v: 1, pick: '', name: '', f: {}, words: [], jar: [], items: ['leaf'], wear: { head: 'leaf' }, music: 1, at: [430, 590], st: {}, ste: '', tales: [], pcs: [], goods: [], album: {}, read: {}, diary: {} });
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
  let ac = null, src = null, seq = 0, master = null, vgain = null;
  const buf = {};
  Y.ac = () => ac;
  Y.unlock = () => {
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        master = ac.createGain(); master.connect(ac.destination);
        vgain = ac.createGain(); vgain.connect(master);
        Y.music.init();
      }
      if (ac.state === 'suspended') ac.resume();
    } catch (e) { }
  };
  addEventListener('pointerdown', Y.unlock, true); addEventListener('keydown', Y.unlock, true);
  /* 录音打成了几十个包（snd/*.mp3，就是把几句 mp3 首尾接在一起），snd/index.json 记着每句在哪个包、从第几个字节开始、有多长 */
  let idx = null; const packs = {};
  const getIdx = () => idx || (idx = fetch('snd/index.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { idx = null; throw e; }));
  const getPack = p => packs[p] || (packs[p] = fetch('snd/' + p + '.mp3').then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).catch(e => { delete packs[p]; throw e; }));
  const load = k => buf[k] || (buf[k] = getIdx().then(I => { const e = I[k]; if (!e) throw new Error('no ' + k); return getPack(e[0]).then(b => b.slice(e[1], e[1] + e[2])); })
    .then(d => new Promise((ok, no) => ac.decodeAudioData(d, ok, no))).catch(e => { delete buf[k]; throw e; }));
  Y.preload = ks => { if (ac) ks.forEach(k => { if (Y.LN[k] != null && !Y.MUTE[k]) load(k).catch(() => { }); }); };
  Y.talking = false;
  Y.hush = () => { seq++; if (src) { try { src.stop(); } catch (e) { } src = null; } Y.talking = false; Y.music.duck(false); document.documentElement.classList.remove('saying'); };
  /* 一句接一句地念；新的一句会打断还没念完的。返回念完的时刻 */
  Y.sayGap = (gap, ...ks) => new Promise(done => {
    Y.unlock(); Y.hush(); const my = seq;
    ks = ks.flat().filter(k => k && Y.LN[k] != null && !Y.MUTE[k]);
    if (!ac || !ks.length) return done();
    Y.talking = true; Y.music.duck(true); document.documentElement.classList.add('saying');
    const next = () => {
      if (my !== seq) return done();
      if (!ks.length) { Y.talking = false; Y.music.duck(false); document.documentElement.classList.remove('saying'); return done(); }
      load(ks.shift()).then(b => {
        if (my !== seq) return done();
        src = ac.createBufferSource(); src.buffer = b; src.connect(vgain);
        src.onended = () => { if (my === seq) setTimeout(next, gap); else done(); };
        src.start();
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
      else if (name === 'frog') { for (let i = 0; i < 2; i++) { tone(190, t + i * .42, .16, 'square', .07, 150); tone(240, t + i * .42 + .05, .12, 'triangle', .06, 180); } }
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
      init() { g = ac.createGain(); g.gain.value = .55; g.connect(master); this.set(!!Y.S.music); },
      set(v) { on = v && !!ac; clearTimeout(timer); if (on) { next = Math.max(next, ac.currentTime + .05); pump(); } },
      mood(m) { if (SONG[m] && m !== mood) { mood = m; step = 0; } },
      duck(d) { if (g && ac) g.gain.setTargetAtTime(d ? .16 : .55, ac.currentTime, .15); }
    };
  })();
}
