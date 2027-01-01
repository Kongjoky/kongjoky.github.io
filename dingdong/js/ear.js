'use strict';
// 피아노 소리 귀: 언제 쳤는지(소리가 확 커진 때)를 찾고, 그 뒤 0.12초를 보고 무슨 음들인지 가린다
const FFT = {}; // 크기마다 회전값을 한 번만 만든다
function fft(re, im) {
  const n = re.length; let p = FFT[n]; if (!p) { p = FFT[n] = { c: new Float32Array(n / 2), s: new Float32Array(n / 2), r: new Uint32Array(n) }; for (let i = 0; i < n / 2; i++) { p.c[i] = Math.cos(TAU * i / n); p.s[i] = -Math.sin(TAU * i / n); } const b = Math.log2(n); for (let i = 0; i < n; i++) { let r = 0; for (let j = 0; j < b; j++) r |= (i >> j & 1) << b - 1 - j; p.r[i] = r; } }
  for (let i = 0; i < n; i++) { const j = p.r[i]; if (j > i) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (let s = 2; s <= n; s <<= 1) { const h = s >> 1, k = n / s; for (let i = 0; i < n; i += s) for (let j = 0, q = 0; j < h; j++, q += k) { const a = i + j, b = a + h, c = p.c[q], d = p.s[q], x = re[b] * c - im[b] * d, y = re[b] * d + im[b] * c; re[b] = re[a] - x; im[b] = im[a] - y; re[a] += x; im[a] += y; } }
}
function magSpec(buf, from, to, n) { // 창을 씌운 크기 스펙트럼. 길이가 달라도 견줄 수 있게 길이로 나눈다
  const re = new Float32Array(n), im = new Float32Array(n), L = to - from; for (let i = 0; i < L; i++) re[i] = (buf[from + i] || 0) * (.5 - .5 * Math.cos(TAU * i / (L - 1))); fft(re, im); const m = new Float32Array(n / 2); for (let i = 0; i < n / 2; i++) m[i] = Math.sqrt(re[i] * re[i] + im[i] * im[i]) * 4 / L; return m;
}
// 새로 난 소리의 봉우리들 [주파수, 크기]
function newPeaks(buf, on, end, sr) {
  const n = 16384, A = magSpec(buf, on, end, n), pl = Math.min(on, Math.floor(sr * .075)), B = pl > sr * .03 ? magSpec(buf, on - pl, on - Math.floor(sr * .004), n) : null, hz1 = sr / n, out = [], hi = Math.min(n / 2 - 2, Math.floor(5200 / hz1)); let max = 0;
  const D = new Float32Array(hi + 2); for (let i = 2; i <= hi + 1; i++) { let b = 0; if (B) b = Math.max(B[i - 2] || 0, B[i], B[i + 2] || 0) * .92; D[i] = Math.max(0, A[i] - b); if (D[i] > max) max = D[i]; }
  for (let i = Math.floor(75 / hz1); i <= hi; i++) if (D[i] > max * .018 && D[i] > D[i - 1] && D[i] >= D[i + 1] && D[i] >= D[i - 3] && D[i] >= D[i + 3]) { const a = D[i - 1], b = D[i], c = D[i + 1], d = (a - c) / (2 * (a - 2 * b + c) || 1); out.push([(i + d) * hz1, b]); }
  return { pk: out, max };
}
const LOM = 43, HIM = 88;
function scoreNote(pk, m, tune) { // 한 음의 배음이 얼마나 줄지어 있나
  const f0 = 440 * Math.pow(2, (m - 69 + tune) / 12), B = .00035 * Math.pow(2, (m - 60) / 14); let s = 0, odd = 0, even = 0, f1 = 0, got = 0, w = 1, use = [];
  for (let h = 1; h <= 10; h++) { const f = f0 * h * Math.sqrt(1 + B * h * h); if (f > 5000) break; const tol = Math.max(f * .024, 5); let b = null, bd = 9; for (let i = 0; i < pk.length; i++) { const d = Math.abs(pk[i][0] - f) / tol; if (d < 1 && pk[i][1] * (1 - d * .5) > (b == null ? 0 : pk[b][1] * (1 - bd * .5))) { b = i; bd = d; } } if (b != null) { const v = Math.sqrt(pk[b][1]) * w * (1 - bd * bd * .6); s += v; if (h % 2) odd += v; else even += v; if (h === 1) f1 = pk[b][1]; got++; use.push([b, h]); } else s -= .0; w *= .86; }
  const bal = Math.min(1, (odd + .0001) / (even * .75 + .0001)); return { m, s: s * Math.sqrt(bal) * (f1 ? 1 : .72), f1, got, use };
}
function whichNotes(pk0, tune, want) { // want: 지금 악보가 기다리는 음들. 그 음이 또렷하면 먼저 믿는다
  const pk = pk0.map(p => p.slice()), out = []; let first = 0; const all = () => { let b = null; for (let m = LOM; m <= HIM; m++) { const r = scoreNote(pk, m, tune); if (!out.some(o => o.m === m) && (!b || r.s > b.s)) b = r; } return b; };
  const top = all(); if (!top || top.s <= 0) return { notes: [], top: 0, sure: 0 }; first = top.s;
  const eat = r => { for (const [i, h] of r.use) pk[i][1] *= h === 1 ? .02 : .1; }; let b = top; if (want && want.length) { const w = want.map(m => scoreNote(pk, m, tune)).sort((x, y) => y.s - x.s)[0]; if (w.s > top.s * .9 && w.f1) b = w; }
  for (let k = 0; k < 4 && b; k++) { if (k && (b.s < first * .42 || b.got < 2 || !b.f1)) break; out.push(b); eat(b); b = all(); }
  return { notes: out.map(o => o.m), top: out[0].m, sure: first };
}
// 기다리는 음이 들어 있는지: 밑소리(첫 배음)와 전체 줄을 함께 본다
function seesNote(pk, max, m, tune, best) { const r = scoreNote(pk, m, tune); return r.s > best * .34 && r.got >= 2 && (r.f1 > max * .05 || r.s > best * .6); }

class Ear {
  constructor() { this.t = 0; this.prev = []; this.flux = []; this.on = null; this.lastOn = -9; this.floor = .002; this.peak = .05; this.tune = 0; this.nt = 0; this.want = []; this.level = 0; this.ref = 0; this.last = null; this.room = .001; }
  // buf: 마지막 8192개 표본, t: 그 끝의 시각. 새로 친 것이 있으면 {t, notes, top, sees(m), level}
  feed(buf, sr, t) {
    const N = buf.length, hop = Math.round(sr * .0053), ev = []; if (!this.t || t - this.t > .12) { this.t = t - .03; this.prev = []; this.flux = []; }
    let e = 0; for (let i = N - Math.floor(sr * .03); i < N; i++) e += buf[i] * buf[i]; this.level = Math.sqrt(e / (sr * .03)); this.room = this.level < this.room ? lerp2(this.room, this.level, .15) : Math.min(this.room * 1.02 + 1e-6, lerp2(this.room, this.level, this.last && t - this.last.t < 2.5 ? .0006 : .05));
    while (this.t + hop / sr <= t) { this.t += hop / sr; this.hop(buf, sr, N - Math.round((t - this.t) * sr), this.t); if (this.hit) { const h = this.hit; this.hit = null; if (this.on) { const r = this.name(buf, sr, t, Math.min(h.t, t)); if (r) ev.push(r); } this.on = h; } }
    if (this.on && t - this.on.t >= .125) { const r = this.name(buf, sr, t, t); if (r) ev.push(r); this.on = null; }
    return ev;
  }
  hop(buf, sr, end, t) {
    const L = 1024; if (end < L) return; const re = new Float32Array(L), im = new Float32Array(L); let en = 0; for (let i = 0; i < L; i++) { const v = buf[end - L + i]; re[i] = v * (.5 - .5 * Math.cos(TAU * i / (L - 1))); if (i > L / 2) en += v * v; } en = Math.sqrt(en / (L / 2)); fft(re, im);
    const bands = new Float32Array(40), hz1 = sr / L; this.peak = Math.max(this.peak * .9992, en, .01); this.floor = en < this.floor ? lerp2(this.floor, en, .2) : Math.min(this.floor * 1.0025, .03); const g1 = 40 / this.peak;
    for (let i = 2; i < L / 2; i++) { const f = i * hz1; if (f > 6000) break; const b = Math.min(39, Math.floor(12 * Math.log2(f / 80) / 2 + .01)); if (b >= 0) bands[b] += re[i] * re[i] + im[i] * im[i]; }
    if (!this.nb) this.nb = new Float32Array(40).fill(1e-5); // 띠마다 늘 깔려 있는 소음을 빼고 본다
    for (let i = 0; i < 40; i++) { const v = Math.sqrt(bands[i]) / L * 4, q = this.nb[i]; this.nb[i] = v < q ? q + (v - q) * .12 : Math.min(q * 1.006 + 1e-8, q + (v - q) * .02); bands[i] = Math.log(1 + g1 * Math.max(0, v - this.nb[i] * 2.6)); }
    const P = this.prev; let fl = 0; if (P.length >= 4) { const q = P[P.length - 4], q2 = P[P.length - 3]; for (let i = 0; i < 40; i++) { const d = bands[i] - Math.max(q[i], Math.min(q2[i], q[i + 1] || 0)); if (d > 0) fl += d; } } P.push(bands); if (P.length > 8) P.shift();
    const F = this.flux; F.push({ t, v: fl, en }); if (F.length > 60) F.shift(); const n = F.length; if (n < 8) return;
    const c = F[n - 3], past = F.slice(Math.max(0, n - 33), n - 5).map(x => x.v).sort((a, b) => a - b), med = past.length ? past[past.length >> 1] : 0;
    if (c.v > med * 1.6 + 1.35 && c.v >= F[n - 4].v && c.v >= F[n - 5].v && c.v > F[n - 2].v && c.v >= F[n - 1].v && c.en > Math.max(this.floor * 2.2, .0022) && c.t - this.lastOn > .075) { this.lastOn = c.t; this.hit = { t: c.t - .012, v: c.v }; }
  }
  name(buf, sr, t, until) {
    const N = buf.length, on = N - Math.round((t - this.on.t) * sr) + Math.round(sr * .006), end = N - Math.round((t - until) * sr); if (end - on < sr * .04 || on < 0) return null;
    const { pk, max } = newPeaks(buf, on, end, sr); if (!pk.length) return null; const want = this.want[0] || [];
    if (this.nt < 5) { let bt = this.tune, bs = 0; for (let k = -3; k <= 3; k++) { const q = k * .15; let s = 0; for (let m = LOM; m <= HIM; m++) s = Math.max(s, scoreNote(pk, m, q).s); let ws = 0; for (const w of want) ws = Math.max(ws, scoreNote(pk, w, q).s); s *= (1 - Math.abs(q - this.tune) * .12) * (ws > s * .9 ? 1.2 : 1); if (s > bs) { bs = s; bt = q; } } this.tune = bt; }
    const r = whichNotes(pk, this.tune, want); if (!r.notes.length) return null;
    // 배음으로 설명되는 몫이 작으면 말소리, 문소리 같은 것
    let sum = 0, in1 = 0; for (const p of pk) sum += p[1]; const used = new Set(); r.notes.forEach(m => scoreNote(pk, m, this.tune).use.forEach(u => used.add(u[0]))); used.forEach(i => { in1 += pk[i][1]; }); const pure = in1 / sum;
    const mono = detectPitch(buf.subarray(Math.max(on, end - Math.floor(sr * .06)), end), sr), mm = mono.clarity > .9 ? Math.round(69 + 12 * Math.log2(mono.f / 440) - this.tune) : 0; let notes = r.notes, top = r.top;
    if (mm && mono.clarity > .95 && !notes.includes(mm) && mm >= LOM && mm <= HIM && (mm - top) % 12 === 0) { top = mm; notes = [mm].concat(notes.slice(1)); }
    const sees = {}; for (const w of this.want) for (const m of w) sees[m] = notes.includes(m) || seesNote(pk, max, m, this.tune, r.sure); const tk = scoreNote(pk, top, this.tune), low3 = tk.use.filter(u => u[1] <= 4).length, sol = (mm && (mm - top) % 12 === 0) || (low3 >= 3 && tk.got >= 4) || (top > 76 && low3 >= 2); if ((pure < .5 || !sol) && !want.some(m => sees[m])) return null;
    // 집 피아노가 통째로 조금 높거나 낮으면 거기에 맞춘다
    const s1 = scoreNote(pk, top, this.tune).use.filter(u => u[1] <= 3); if (notes.length === 1 && s1.length && pure > .7) { const u = s1[0], c = 12 * Math.log2(pk[u[0]][0] / u[1] / 440) + 69 - top; if (Math.abs(c) < .5) { this.nt++; this.tune = clamp(this.tune + (c - this.tune) * (this.nt < 6 ? .3 : .06), -.45, .45); } }
    let lv = 0; for (let i = on; i < end; i++) lv += buf[i] * buf[i]; lv = Math.sqrt(lv / (end - on)); // 방금 친 음의 메아리나 멀리서 난 작은 소리는 넘긴다
    const L = this.last; if (lv < this.room * 2.2 || lv < this.ref * .16 || (L && this.on.t - L.t < 1.5 && (L.top - top) % 12 === 0 && lv < L.level * .4)) return null; this.ref = this.ref ? this.ref + (lv - this.ref) * .2 : lv; this.last = { t: this.on.t, top, level: lv };
    return { t: this.on.t, notes, top, sees, level: lv, pure, mono: mm };
  }
}
function lerp2(a, b, k) { return a + (b - a) * k; }
