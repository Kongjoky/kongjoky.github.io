'use strict';
// 연주 평가: 들은 음들을 악보와 맞춰 보고, 음과 박자와 이어 치기를 따로 본다
// e: {t 초, notes [건반], top, sees {건반: 보임}}
class Judge {
  constructor(P, o) { this.P = P; this.o = o || {}; this.ex = P.play.map(e => ({ t: e.t, ms: [...new Set(e.n.map(n => n.m))] })); this.H = []; this.i = 0; this.st = {}; this.got = {}; this.bad = 0; this.end = 0; if (this.o.from) this.i = this.ex.findIndex(e => e.t >= this.o.from); this.from = this.i; this.to = this.o.to ? this.ex.filter(e => e.t < this.o.to).length : this.ex.length; }
  // 0 아님, .5 화음의 한쪽만, 1 맞음. 옥타브는 따지지 않는다
  fit(i, e) { const x = this.ex[i]; if (!x || i >= this.to) return 0; const n = x.ms.filter(m => (e.sees && e.sees[m]) || e.notes.some(q => (q - m) % 12 === 0)).length; return n === x.ms.length ? 1 : n ? .5 : 0; }
  want() { return [this.i, this.i + 1].map(i => i < this.to && this.ex[i] ? this.ex[i].ms : []); }
  // 치는 동안 바로 보여 줄 답
  hear(e) {
    if (this.i >= this.to) return { k: 'over' }; this.H.push(e); const i = this.i, f = this.fit(i, e), L = this.last; this.last = e;
    if (f) { const r = this.st[i] = this.bad ? 'fix' : f === 1 ? 'ok' : 'part'; this.bad = 0; this.i++; return { k: r, i }; }
    if (this.fit(i + 1, e) === 1 && (this.bad || this.ex[i + 1].ms.length === 1)) { if (!this.st[i]) this.st[i] = 'miss'; this.st[i + 1] = 'ok'; this.bad = 0; this.i += 2; return { k: 'ok', i: i + 1 }; }
    if (i > this.from && this.fit(i - 1, e) && L && e.t - L.t < 1.2) { this.H.pop(); this.last = L; return { k: 'echo', i }; }
    this.bad++; this.st[i] = 'bad'; this.got[i] = e.top; if (this.bad >= 3) { this.bad = 0; this.i++; } return { k: 'bad', i, got: e.top };
  }
  get over() { return this.i >= this.to; }
  // 다 친 뒤 처음부터 끝까지 다시 견주어 가장 그럴듯한 짝을 찾는다
  result() {
    const a = this.from, n = this.to - a, H = this.H, h = H.length, W = h + 1, D = new Float32Array((n + 1) * W), B = new Uint8Array((n + 1) * W), ins = .38;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= h; j++) { if (!i && !j) continue; let c = 1e9, b = 0; if (i && j) { const f = this.fit(a + i - 1, H[j - 1]), q = D[(i - 1) * W + j - 1] + (f === 1 ? 0 : f ? .3 : .95); c = q; b = 1; } if (i) { const q = D[(i - 1) * W + j] + 1; if (q < c) { c = q; b = 2; } } if (j) { const q = D[i * W + j - 1] + ins; if (q < c) { c = q; b = 3; } } D[i * W + j] = c; B[i * W + j] = b; }
    const st = {}, got = {}, at = {}, extra = []; let i = n, j = h; while (i || j) { const b = B[i * W + j]; if (b === 1) { const f = this.fit(a + i - 1, H[j - 1]); st[a + i - 1] = f === 1 ? 'ok' : f ? 'part' : 'bad'; if (!f) got[a + i - 1] = H[j - 1].top; at[a + i - 1] = H[j - 1].t; i--; j--; } else if (b === 2) { st[a + i - 1] = 'miss'; i--; } else { extra.push({ i: a + i, e: H[j - 1] }); j--; } }
    let ok = 0, part = 0; const gaps = []; for (let k = a; k < this.to; k++) { if (st[k] === 'ok') ok++; else if (st[k] === 'part') part++; if (k > a && at[k] != null && at[k - 1] != null) gaps.push({ k, s: at[k] - at[k - 1], b: this.ex[k].t - this.ex[k - 1].t }); }
    // 박자: 아이가 고른 빠르기를 기준으로, 음과 음 사이가 악보의 길이와 맞는지
    const mid = v => { v = v.slice().sort((x, y) => x - y); return v.length ? v[v.length >> 1] : 0; }, all = mid(gaps.map(q => q.s / q.b)) || 1, time = {}, wide = this.o.young ? 1.05 : .9; /* 절반에서 두 배 사이면 맞은 것으로 */ let good = 0, stops = 0;
    gaps.forEach((q, x) => { const near = mid(gaps.slice(Math.max(0, x - 5), x + 6).map(z => z.s / z.b)) || all, want = clamp(near, all * .7, all * 1.4) * q.b, d = Math.log2(q.s / want); if (q.s > want * 2.6 && q.s - want > 1.1) { stops++; time[q.k] = 'stop'; } else if (Math.abs(d) < wide || Math.abs(q.s - want) < .25) { good++; time[q.k] = 'ok'; } else time[q.k] = d > 0 ? 'late' : 'early'; });
    const slips = extra.filter(x => x.i > a && x.i < this.to && x.e.mono !== 0).length, pitch = n ? clamp((ok + part * .6 - Math.min(slips * .2, n * .15)) / n, 0, 1) : 0, beat = gaps.length ? Math.min(1, good / gaps.length * 1.15) : 0, flow = clamp(1 - stops / Math.max(3, n / 7), 0, 1), done = n ? (n - Object.values(st).filter(s => s === 'miss').length) / n : 0;
    const score = Math.round(100 * (pitch * .62 + beat * .26 * Math.min(1, pitch * 1.4) + flow * .12 * Math.min(1, pitch * 1.4))), star = score >= (this.o.young ? 78 : 84) ? 3 : score >= (this.o.young ? 50 : 58) ? 2 : 1;
    // 가장 어려웠던 마디
    const bars = this.P.bars, hard = bars.map((b, q) => { const e1 = bars[q + 1] == null ? this.P.total : bars[q + 1]; let w = 0, c = 0; for (let k = a; k < this.to; k++) if (this.ex[k].t >= b && this.ex[k].t < e1) { c++; w += st[k] === 'bad' || st[k] === 'miss' ? 1 : st[k] === 'part' ? .4 : 0; w += time[k] === 'stop' ? .7 : time[k] && time[k] !== 'ok' ? .35 : 0; } return { q, w: c ? w / Math.sqrt(c) : 0 }; }).sort((x, y) => y.w - x.w)[0];
    return { st, got, at, time, n, ok, part, wrong: Object.values(st).filter(s => s === 'bad').length, miss: Object.values(st).filter(s => s === 'miss').length, slips, pitch, beat, flow, done, score, star, stops, late: Object.values(time).filter(s => s === 'late').length, early: Object.values(time).filter(s => s === 'early').length, hard: hard && hard.w > .6 ? hard.q : -1, bpm: Math.round(60 / all), notes: H.map(e => ({ t: e.t, notes: e.notes })) };
  }
}
