'use strict';
// 피아노 소리(직접 합성), 효과음, 마이크로 음 듣기, MIDI
let AC = null, master = null, revIn = null; const SR = 32000, noteBuf = {};
const hz = m => 440 * Math.pow(2, (m - 69) / 12);

// 피아노 한 음을 만든다: 현의 배음이 저마다 다른 빠르기로 사라지고, 처음에 망치 소리가 살짝 난다
function pianoWave(m, sr) {
  const f = hz(m), len = Math.floor(sr * clamp(3.4 - (m - 48) * .03, 1.6, 3.6)), out = new Float32Array(len), B = .00035 * Math.pow(2, (m - 60) / 14), tau = 1.15 * Math.pow(2, (60 - m) / 26);
  const N = Math.min(16, Math.floor(sr * .46 / f)); let peak = 0;
  for (let n = 1; n <= N; n++) {
    const fn = f * n * Math.sqrt(1 + B * n * n), amp = (Math.abs(Math.sin(n * Math.PI / 7.6)) + .08) / Math.pow(n, .9) * Math.exp(-fn / 3600), t1 = tau / (1 + .28 * (n - 1)), t2 = t1 * 3.6;
    for (let s = -1; s <= 1; s += 2) { // 두 줄이 아주 조금 어긋나 따뜻하게 울린다
      const w = TAU * fn * (1 + s * .00022) / sr, k = 2 * Math.cos(w), d1 = Math.exp(-1 / (t1 * sr)), d2 = Math.exp(-1 / (t2 * sr)); let a = Math.sin(s * .4), b = Math.sin(s * .4 - w), e1 = .74 * amp / 2, e2 = .26 * amp / 2;
      for (let i = 0; i < len; i++) { const y = k * a - b; b = a; a = y; out[i] += b * (e1 + e2); e1 *= d1; e2 *= d2; }
    }
  }
  let lp = 0, seed = m * 7919; for (let i = 0; i < sr * .03; i++) { seed = (seed * 16807) % 2147483647; const r = seed / 1073741823 - 1; lp += (r - lp) * .16; out[i] += lp * .35 * Math.exp(-i / (sr * .006)); }
  for (let i = 0; i < len; i++) { const at = Math.min(1, i / (sr * .0025)), rl = Math.min(1, (len - i) / (sr * .25)); out[i] *= at * rl; if (Math.abs(out[i]) > peak) peak = Math.abs(out[i]); }
  for (let i = 0; i < len; i++) out[i] /= peak; return out;
}
function bufOf(m) { if (!noteBuf[m]) { const d = pianoWave(m, SR), b = AC.createBuffer(1, d.length, SR); b.getChannelData(0).set(d); noteBuf[m] = b; } return noteBuf[m]; }

// 첫 터치에서 소리를 연다
function wake() {
  try {
    if (!AC) {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
      AC = new A({ latencyHint: 'interactive' });
      const comp = AC.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.connect(AC.destination);
      master = AC.createGain(); master.gain.value = .85; master.connect(comp);
      const ir = AC.createBuffer(2, Math.floor(AC.sampleRate * .9), AC.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let l = 0; for (let i = 0; i < d.length; i++) { l += ((Math.random() * 2 - 1) - l) * .35; d[i] = l * Math.pow(1 - i / d.length, 3.2); } }
      const cn = AC.createConvolver(), wet = AC.createGain(); cn.buffer = ir; wet.gain.value = .3; revIn = cn; cn.connect(wet); wet.connect(master);
      let m = 55; const warm = () => { if (m < 80) { bufOf(m++); setTimeout(warm, 8); } }; setTimeout(warm, 60);
    }
    if (AC.state !== 'running') AC.resume();
  } catch (e) { }
}
function out(node, pan) { node.connect(master); if (revIn) node.connect(revIn); }
// 건반 소리. 돌려주는 stop()을 부르면 손을 뗀 것처럼 사라진다
function playNote(m, vel, dur, delay) {
  if (!AC) return { stop() { } };
  try {
    const t = AC.currentTime + (delay || 0), s = AC.createBufferSource(), v = AC.createGain(), f = AC.createBiquadFilter(); vel = vel == null ? .8 : vel;
    s.buffer = bufOf(m); f.type = 'lowpass'; f.frequency.value = 900 + vel * 7000; v.gain.setValueAtTime(vel * .62, t); s.connect(f); f.connect(v); out(v); s.start(t);
    const stop = at => { const e = Math.max(at == null ? AC.currentTime : at, t + .05); try { v.gain.setTargetAtTime(0, e, .13); s.stop(e + .9); } catch (x) { } };
    if (dur) stop(t + dur); return { stop: () => stop() };
  } catch (e) { return { stop() { } }; }
}
function tone(f, t, d, v, type, f2) { const o = AC.createOscillator(), a = AC.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); a.gain.setValueAtTime(0.0001, t); a.gain.linearRampToValueAtTime(v, t + .004); a.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(a); out(a); o.start(t); o.stop(t + d + .05); }
function bell(m, t, v) { const f = hz(m); tone(f, t, .9, v); tone(f * 2.76, t, .35, v * .35); tone(f * 5.4, t, .15, v * .15); }
function noise(t, d, v, lo, hi) { const n = Math.floor(AC.sampleRate * d), b = AC.createBuffer(1, n, AC.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2); const s = AC.createBufferSource(), f = AC.createBiquadFilter(), a = AC.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = Math.sqrt(lo * hi); f.Q.value = .7; a.gain.value = v; s.connect(f); f.connect(a); out(a); s.start(t); }
let sfxLog = null, lastOwn = 0;
function sfx(k) {
  if (sfxLog) sfxLog.push(k); if (!AC) return; lastOwn = T;
  try {
    const t = AC.currentTime + .005;
    if (k === 'tap') tone(620, t, .07, .12, 'sine', 880);
    else if (k === 'good') { bell(84, t, .12); bell(88, t + .07, .1); }
    else if (k === 'star') { bell(79, t, .16); bell(84, t + .1, .16); bell(91, t + .2, .14); }
    else if (k === 'oops') { tone(260, t, .14, .16, 'triangle', 190); }
    else if (k === 'pop') tone(420, t, .09, .2, 'sine', 980);
    else if (k === 'tick') tone(1500, t, .04, .14, 'triangle');
    else if (k === 'tock') tone(1000, t, .04, .12, 'triangle');
    else if (k === 'drum') { tone(170, t, .22, .5, 'sine', 62); noise(t, .05, .25, 400, 2400); }
    else if (k === 'clap') { noise(t, .12, .5, 900, 3200); noise(t + .012, .09, .3, 900, 3200); }
    else if (k === 'page') noise(t, .16, .2, 1800, 6000);
    else if (k === 'fan') { [60, 64, 67, 72].forEach((m, i) => playNote(m, .6, .5, i * .11)); [72, 76, 79].forEach(m => playNote(m, .55, 1.4, .5)); bell(96, t + .55, .1); }
    else if (k === 'crowd') { for (let i = 0; i < 26; i++) noise(t + Math.random() * 1.6, .08, .12 + Math.random() * .1, 900, 3600); }
  } catch (e) { }
}

// ── 음 알아듣기 (McLeod 방식). buf: 소리 조각, sr: 표본 수
function detectPitch(buf, sr) {
  const n = buf.length, lo = Math.floor(sr / 1250), hi = Math.min(Math.floor(sr / 95), n >> 1); let rms = 0; for (let i = 0; i < n; i++) rms += buf[i] * buf[i]; rms = Math.sqrt(rms / n);
  if (rms < .003) return { f: 0, clarity: 0, rms };
  const nsdf = new Float32Array(hi + 2), w = n - hi - 1;
  for (let tau = Math.max(1, lo - 2); tau <= hi; tau++) { let ac = 0, e = 0; for (let i = 0; i < w; i += 1) { const a = buf[i], b = buf[i + tau]; ac += a * b; e += a * a + b * b; } nsdf[tau] = e ? 2 * ac / e : 0; }
  const peaks = []; let max = 0;
  for (let t = lo; t < hi; t++) if (nsdf[t] > 0 && nsdf[t] > nsdf[t - 1] && nsdf[t] >= nsdf[t + 1]) { peaks.push(t); if (nsdf[t] > max) max = nsdf[t]; }
  for (const t of peaks) if (nsdf[t] >= max * .9) { const a = nsdf[t - 1], b = nsdf[t], c = nsdf[t + 1], d = (a - c) / (2 * (a - 2 * b + c) || 1); return { f: sr / (t + d), clarity: b, rms }; }
  return { f: 0, clarity: 0, rms };
}
// 여러 음을 한꺼번에 친 것을 확인한다: 기대하는 음마다 그 자리의 소리가 이웃보다 뚜렷한지 본다
function hasNotes(buf, sr, list) {
  const n = buf.length, pow = f => { const w = TAU * f / sr, k = 2 * Math.cos(w); let a = 0, b = 0; for (let i = 0; i < n; i++) { const h = .5 - .5 * Math.cos(TAU * i / n), y = buf[i] * h + k * a - b; b = a; a = y; } return Math.sqrt(Math.max(0, a * a + b * b - k * a * b)) / n; };
  let rms = 0; for (let i = 0; i < n; i++) rms += buf[i] * buf[i]; rms = Math.sqrt(rms / n); if (rms < .004) return list.map(() => false);
  return list.map(m => { const p = pow(hz(m)), side = Math.max(pow(hz(m - 1)), pow(hz(m + 1))); return p > rms * .035 && p > side * 1.25; });
}
// 소리 조각을 차례로 받아 새로 친 음을 알려 준다
class NoteTracker {
  constructor() { this.env = []; this.wait = 0; this.cand = 0; this.count = 0; this.last = 0; this.lastT = -9; this.sh = 0; this.shN = 0; }
  feed(buf, sr, t) {
    const m = Math.floor(sr * .012); let e = 0; for (let i = buf.length - m; i < buf.length; i++) e += buf[i] * buf[i]; e = Math.sqrt(e / m);
    const past = this.env.filter(a => t - a.t < .14 && t - a.t > .01), low = past.length ? Math.min(...past.map(a => a.e)) : e; this.env.push({ t, e }); while (this.env.length && t - this.env[0].t > .3) this.env.shift();
    if (e > .008 && e > low * 1.5 && t - this.lastT > .09 && !this.wait) { this.wait = t; this.cand = 0; this.count = 0; }
    const need = Math.min(buf.length, Math.floor(sr * .046)), p = detectPitch(buf.subarray(buf.length - need), sr), midi = p.clarity > .8 && p.rms > .006 ? Math.round(69 + 12 * Math.log2(p.f / 440)) : 0;
    if (this.wait && t - this.wait > .04) {
      if (midi && midi === this.cand) this.count++; else { this.cand = midi; this.count = midi ? 1 : 0; }
      if (this.count >= 2) { this.wait = 0; this.last = midi; this.lastT = t; this.sh = midi; this.shN = 0; return midi; }
      if (t - this.wait > .4) this.wait = 0;
    } else if (!this.wait && midi && midi !== this.last) { if (midi === this.sh) this.shN++; else { this.sh = midi; this.shN = 1; } if (this.shN >= 5 && p.clarity > .92 && Math.abs(midi - this.last) % 12) { this.last = midi; this.lastT = t; this.shN = 0; return midi; } }
    return 0;
  }
}
const Mic = {
  on: false, level: 0, why: '', an: null, trk: null, buf: null,
  async start() {
    this.why = '';
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw { name: 'NotFoundError' };
      try { if (navigator.audioSession) navigator.audioSession.type = 'play-and-record'; } catch (e) { }
      this.st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      wake(); this.src = AC.createMediaStreamSource(this.st); this.an = AC.createAnalyser(); this.an.fftSize = 4096; this.src.connect(this.an); this.buf = new Float32Array(4096); this.trk = new NoteTracker(); this.on = true; return true;
    } catch (e) { this.why = e && e.name === 'NotFoundError' ? 'none' : 'deny'; this.stop(); return false; }
  },
  stop() { this.on = false; try { this.st && this.st.getTracks().forEach(t => t.stop()); this.src && this.src.disconnect(); } catch (e) { } this.st = this.src = this.an = null; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { } },
  // 앱이 말하거나 소리를 낼 때는 듣지 않는다
  poll() {
    if (!this.on || !this.an) return 0; this.an.getFloatTimeDomainData(this.buf); let e = 0; for (let i = 2048; i < 4096; i++) e += this.buf[i] * this.buf[i]; this.level = Math.sqrt(e / 2048);
    if (talking || T - talkEnd < .25 || T - lastOwn < .35) { this.trk = new NoteTracker(); return 0; }
    return this.trk.feed(this.buf, AC.sampleRate, T);
  },
  chord(list) { return this.on && !talking && T - lastOwn > .35 ? hasNotes(this.buf, AC.sampleRate, list) : list.map(() => false); }
};
const Midi = {
  on: false, why: '', names: [],
  async start() {
    try {
      if (!navigator.requestMIDIAccess) { this.why = 'no'; return false; }
      const a = await navigator.requestMIDIAccess(), bind = () => { this.names = []; a.inputs.forEach(i => { this.names.push(i.name || 'MIDI'); i.onmidimessage = e => { const d = e.data, k = d[0] & 240; if (k === 144 && d[2]) keyIn(d[1], 'midi'); else if (k === 128 || k === 144) keyOut(d[1], 'midi'); }; }); this.on = this.names.length > 0; this.why = this.on ? '' : 'plug'; };
      a.onstatechange = bind; bind(); return this.on;
    } catch (e) { this.why = 'block'; return false; }
  }
};
// 화면 건반, 마이크, MIDI, 컴퓨터 자판이 모두 이리로 들어온다
function keyIn(m, from) { if (scene && scene.noteOn) scene.noteOn(m, from); }
function keyOut(m, from) { if (scene && scene.noteOff) scene.noteOff(m, from); }
