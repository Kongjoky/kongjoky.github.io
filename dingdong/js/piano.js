'use strict';
// 건반, 악보, 피아노 레슨
const BLK = m => [1, 3, 6, 8, 10].includes(((m % 12) + 12) % 12), pc = m => ((m % 12) + 12) % 12;
class Kbd {
  constructor(r, o) { this.set(r, o); this.glow = {}; this.down = {}; }
  set(r, o) { this.r = r; this.o = o || {}; this.lo = BLK(r[0]) ? r[0] - 1 : r[0]; this.hi = BLK(r[1]) ? r[1] + 1 : r[1]; this.area = null; }
  place(a) { // 화면에 맞춰 건반 자리를 잡는다. 좁은 세로 화면에서 두 손 곡이면 두 줄로 나눈다
    this.area = a; this.keys = []; const count = (x, y) => { let n = 0; for (let m = x; m <= y; m++) if (!BLK(m)) n++; return n; }, whites = count(this.lo, this.hi);
    const rows = this.o.split && a.w / whites < 46 ? [[60, 67, 'R'], [48, 55, 'L']] : [[this.lo, this.hi, '']]; const gap = rows.length > 1 ? 46 * U : 12, rh = (a.h - gap * (rows.length - 1)) / rows.length;
    rows.forEach((r, i) => { const n = count(r[0], r[1]), kw = Math.min(a.w / n, 96 * U), h = Math.min(rh, kw * 4.4, 330 * U), x0 = a.x + (a.w - kw * n) / 2, y = a.y + i * (rh + gap) + (rh - h) * (rows.length > 1 ? .5 : 1); let c = 0;
      for (let m = r[0]; m <= r[1]; m++) if (!BLK(m)) this.keys.push({ m, x: x0 + kw * c++, y, w: kw, h, row: r[2] });
      c = 0; for (let m = r[0]; m <= r[1]; m++) { if (BLK(m)) { const w = kw * .62; this.keys.push({ m, b: 1, x: x0 + kw * c - w / 2 + ([1, 6].includes(pc(m)) ? -kw * .06 : [3, 10].includes(pc(m)) ? kw * .06 : 0), y, w, h: h * .6 }); } else c++; } });
  }
  at(x, y) { let f = null; for (const k of this.keys || []) if (x >= k.x && x < k.x + k.w && y >= k.y - 6 && y <= k.y + k.h + 14) f = k; return f ? f.m : null; }
  key(m) { return (this.keys || []).find(k => k.m === m); }
  // hint: {건반: 손가락 번호 또는 true}
  draw(hint, label) {
    hint = hint || {}; if (!this.keys.length) return; const ws = this.keys.filter(k => !k.b), rows = [...new Set(ws.map(k => k.y))];
    for (const y of rows) { const r = ws.filter(k => k.y === y), a = r[0], z = r[r.length - 1]; rr(a.x - 9, y - 11, z.x + z.w - a.x + 18, a.h + 22, 15); fill(C.ink); g.fillStyle = C.rose; g.fillRect(a.x, y - 5, z.x + z.w - a.x, 5); if (a.row) txt(a.row === 'R' ? '오른손' : '왼손', a.x + (z.x + z.w - a.x) / 2, y - 22 - 4 * U, 14 * U, { c: a.row === 'R' ? C.rose : '#2f8fc0' }); }
    for (const k of this.keys) { const gl = this.glow[k.m]; if (gl) { gl.t -= dt; if (gl.t <= 0) delete this.glow[k.m]; } }
    const ringOn = k => { const p = calm() ? .8 : .6 + Math.sin(T * 6) * .4; rr(k.x + 3, k.y + 3, k.w - 6, k.h - 8, Math.min(9, k.w * .2)); g.globalAlpha = p; stroke(C.gold, 5); g.globalAlpha = 1; };
    for (const b of [0, 1]) for (const k of this.keys) { if (!!k.b !== !!b) continue;
      const on = this.down[k.m], gl = this.glow[k.m], h = hint[k.m], d = on ? 3 : 0;
      if (!b) {
        rr(k.x + 1.2, k.y + d, k.w - 2.4, k.h - d, Math.min(11, k.w * .18)); fill(gl ? gl.c : on ? '#ffeef2' : h ? '#fff6d8' : '#fffdf8');
        if (!on) { g.save(); g.clip(); g.fillStyle = gl ? shade(gl.c, -.15) : h ? '#f0d68c' : '#e8dccb'; g.fillRect(k.x, k.y + k.h - 7, k.w, 7); g.restore(); }
      } else {
        rr(k.x, k.y - 2, k.w, k.h + d, Math.min(7, k.w * .2)); fill(gl ? gl.c : '#2c1a35'); if (!on) { rr(k.x + k.w * .14, k.y, k.w * .72, k.h * .84, 5); fill(gl ? shade(gl.c, .25) : h ? '#a8802f' : '#4b3357'); }
      }
      if (h) ringOn(k);
    }
    for (const k of this.keys) { // 이름표와 손가락 번호는 맨 위에
      const h = hint[k.m], lab = label === 'all' || (label === 'do' && pc(k.m) === 0);
      if (!k.b && lab) { const r = Math.min(k.w * .36, 21 * U, k.h * .15), y = k.y + k.h - r - Math.min(15, k.h * .08); circ(k.x + k.w / 2, y, r); fill(NC[pc(k.m)]); txt(SOL[pc(k.m)], k.x + k.w / 2, y + r * .05, r * 1.15, { c: '#fff' }); if (k.h > 150 && k.w > 30) txt(ABC[pc(k.m)], k.x + k.w / 2, y - r - 10 * U, 13 * U, { c: C.gray }); }
      if (k.b && label === 'all' && this.o.names && k.w > 22) txt(SOL[pc(k.m)], k.x + k.w / 2, k.y + k.h - 14, Math.min(13 * U, k.w * .36), { c: '#fff' });
      if (h && h !== true) { const r = Math.min(k.w * .33, 17 * U), y = k.b ? k.y + k.h * .5 : k.y + k.h * (k.h < 170 ? .46 : .56) + (calm() ? 0 : Math.sin(T * 6) * 3); circ(k.x + k.w / 2, y, r); fill(C.gold); stroke(C.ink, 2.5); txt(h, k.x + k.w / 2, y + r * .06, r * 1.3); }
    }
  }
  light(m, c, t) { this.glow[m] = { c: c || NC[pc(m)], t: t || .45 }; }
}

// ── 악보 그리기
const P2 = {}; function glyph(k) { return P2[k] || (P2[k] = new Path2D(GLYPH[k])); }
// 오선. a: 자리, P: 곡, o: {cur, x(t) 만들 기준, names, ...}
function geo(P, a, o) {
  const bub = o.v === 'bubble', ppb = (P.fast ? 86 : 64) * U * (bub ? 1 : 1) * (o.zoom || 1); if (bub) return { ppb, left: a.x + a.w * .24 };
  const grand = P.two, rows = grand ? 21.5 : 12.5, sp = Math.min(a.h / rows, 17 * U), body = sp * (grand ? 15 : 4), nh = o.names ? sp * 1.6 : 0, hiN = Math.max(...P.play.flatMap(e => e.n.filter(n => !(grand && n.h === 'L')).map(n => n.dia))), extra = Math.max(0, hiN - 38) * sp / 2;
  const top = a.y + (a.h - body - nh - extra) / 2 + extra; return { ppb, sp, grand, top, tb: top + sp * 4, bt: top + sp * 11, left: a.x + Math.max(a.w * .26, sp * 7.5) };
}
function noteY(G, n) { return G.grand && n.h === 'L' ? G.bt + 4 * G.sp - (n.dia - 18) * G.sp / 2 : G.clefL ? G.top + 4 * G.sp - (n.dia - 18) * G.sp / 2 : G.tb - (n.dia - 30) * G.sp / 2; }
function staffLines(a, G, left) {
  const ys = G.grand ? [G.top, G.bt] : [G.top]; for (const y of ys) for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(a.x, y + i * G.sp); g.lineTo(a.x + a.w, y + i * G.sp); g.strokeStyle = '#b6a3bd'; g.lineWidth = Math.max(1, G.sp * .09); g.stroke(); }
  if (G.grand) { g.beginPath(); g.moveTo(a.x + 1, G.top); g.lineTo(a.x + 1, G.bt + 4 * G.sp); g.strokeStyle = C.ink; g.lineWidth = 2.5; g.stroke(); }
}
function clefs(a, G, ts) {
  const k = G.sp / 250, one = (kind, y) => { g.save(); if (kind === 'G') g.translate(a.x + G.sp * .5, y + 3 * G.sp + k * 250); else g.translate(a.x + G.sp * .6, y + 4 * G.sp); g.scale(k, k); g.fillStyle = C.ink; g.fill(glyph(kind)); g.restore(); if (ts) { txt(ts, a.x + G.sp * 4.5, y + G.sp * 1.05, G.sp * 2.5); txt(4, a.x + G.sp * 4.5, y + G.sp * 3.05, G.sp * 2.5); } };
  if (G.grand) { one('G', G.top); one('F', G.bt); } else one(G.clefL ? 'F' : 'G', G.top);
}
function head(x, y, sp, d, c) { g.save(); g.translate(x, y); g.rotate(d >= 4 ? 0 : -.32); g.beginPath(); g.ellipse(0, 0, sp * (d >= 4 ? .78 : .68), sp * .5, 0, 0, TAU); if (d < 2) { g.fillStyle = c; g.fill(); } else { g.fillStyle = '#fff'; g.fill(); g.strokeStyle = c; g.lineWidth = sp * .2; g.stroke(); } g.restore(); }
function ledger(x, y, n, G) { const base = G.grand && n.h === 'L' || G.clefL ? 18 : 30, top = base + 8, yb = G.grand && n.h === 'L' ? G.bt + 4 * G.sp : G.top + 4 * G.sp; for (let d = base - 2; d >= n.dia; d -= 2) line1(x, yb - (d - base) * G.sp / 2, G.sp); for (let d = top + 2; d <= n.dia; d += 2) line1(x, yb - (d - base) * G.sp / 2, G.sp); }
function line1(x, y, sp) { g.beginPath(); g.moveTo(x - sp * 1.15, y); g.lineTo(x + sp * 1.15, y); g.strokeStyle = C.ink; g.lineWidth = Math.max(1.4, sp * .11); g.stroke(); }
function restSym(x, y, sp, d) { g.fillStyle = C.ink; if (d >= 4) g.fillRect(x - sp * .6, y - sp, sp * 1.2, sp * .5); else if (d >= 2) g.fillRect(x - sp * .6, y - sp * .5, sp * 1.2, sp * .5); else if (d === .5) { circ(x - sp * .25, y - sp * .5, sp * .2); g.fill(); g.beginPath(); g.moveTo(x - sp * .25, y - sp * .32); g.quadraticCurveTo(x + sp * .2, y - sp * .3, x + sp * .35, y - sp * .65); g.lineTo(x, y + sp); stroke(C.ink, sp * .14); } else { g.beginPath(); g.moveTo(x - sp * .25, y - sp * 1.4); g.lineTo(x + sp * .3, y - sp * .65); g.quadraticCurveTo(x - sp * .3, y - sp * .2, x + sp * .35, y + sp * .55); g.quadraticCurveTo(x - sp * .5, y + sp * .25, x - sp * .1, y + sp * 1.25); g.quadraticCurveTo(x - sp * .7, y + sp * .55, x - sp * .1, y + sp * .25); g.lineTo(x - sp * .35, y - sp * .45); g.quadraticCurveTo(x + sp * .05, y - sp * .8, x - sp * .25, y - sp * 1.4); g.closePath(); g.fill(); } }
// 곡 전체. o.pos: 지금 박자(왼쪽 선에 오는 곳), o.state(e): done/now/miss/''
function drawSong(P, a, o) {
  const G = geo(P, a, o), X = t => G.left + (t - o.pos) * G.ppb; g.save(); rr(a.x, a.y, a.w, a.h, 20); fill('#fffdf8'); g.clip();
  if (o.v === 'bubble') {
    const lo = P.lo, hi = P.hi, R = Math.min(25 * U, a.h * .13), ya = a.y + R * 2.1, yb = a.y + a.h - R * 1.35, Y = m => hi === lo ? (ya + yb) / 2 : lerp(yb, ya, (m - lo) / (hi - lo)) * (a.h > 260 ? 1 : 1);
    P.bars.forEach((b, i) => { if (!i) return; const x = X(b) - G.ppb * .5; g.beginPath(); g.setLineDash([3, 7]); g.moveTo(x, a.y + 8); g.lineTo(x, a.y + a.h - 8); stroke('#e5d8e8', 2); g.setLineDash([]); });
    for (const e of P.ev) for (const n of e.n) { const x = X(e.t); if (x < a.x - 300 || x > a.x + a.w + 60) continue; const st = o.state(e), y = Y(n.m), c = NC[pc(n.m)], w = (n.d * G.ppb) - R * .5, now = st === 'now', r = now ? R * (calm() ? 1.08 : 1.08 + Math.sin(T * 6) * .05) : R;
      g.globalAlpha = st === 'miss' ? .3 : st === 'done' ? .5 : 1; if (n.d >= 1) { rr(x - r * .5, y - r * .42, Math.max(w, r), r * .84, r * .42); fill(shade(c, .45)); } circ(x, y, r); fill(c); stroke(now ? C.ink : n.h === 'L' ? '#2f8fc0' : shade(c, -.2), now ? 3.5 : 2.5);
      txt(nameOf(n.m), x, y + r * .05, r * (nameOf(n.m).length > 1 ? .68 : 1.02), { c: '#fff' }); if (st === 'done') { g.globalAlpha = 1; icon('check', x + r * .75, y - r * .75, r * .8, C.mint); }
      else if (n.f) { const fx = x, fy = y - r - 10 * U; txt((n.h === 'L' ? '왼 ' : '') + n.f, fx, fy, 15 * U, { c: n.h === 'L' ? '#2f8fc0' : C.ink }); } g.globalAlpha = 1; }
  } else {
    staffLines(a, G); const yEnd = G.grand ? G.bt + 4 * G.sp : G.tb;
    P.bars.concat(P.total).forEach((b, i) => { if (!i) return; const x = X(b) - G.ppb * .42; if (x < G.left - G.ppb * .6) return; g.beginPath(); g.moveTo(x, G.top); g.lineTo(x, yEnd); g.strokeStyle = b === P.total ? C.ink : '#9c87a5'; g.lineWidth = b === P.total ? 5 : 1.8; g.stroke(); });
    const beam = {}; // 반 박 음표 두 개는 손을 잡는다
    P.ev.forEach((e, i) => { const q = P.ev[i + 1]; if (q && e.n.length === 1 && q.n.length === 1 && e.n[0].d === .5 && q.n[0].d === .5 && Math.floor(e.t) === Math.floor(q.t) && e.n[0].h === q.n[0].h) { beam[e.t] = q; beam[q.t] = e; } });
    for (const e of P.ev) { const x = X(e.t); if (x < a.x - 80 || x > a.x + a.w + 80) continue; const st = o.state(e), now = st === 'now';
      if (now) { rr(x - G.sp * 1.25, G.top - G.sp * 3.4, G.sp * 2.5, yEnd - G.top + G.sp * 6.4, G.sp); g.globalAlpha = .5; fill(C.butter); g.globalAlpha = 1; }
      e.r.forEach(r => restSym(x, G.top + G.sp * 2, G.sp, r.d));
      for (const hnd of ['R', 'L']) { const ns = e.n.filter(n => n.h === hnd); if (!ns.length) continue; const low = G.grand && hnd === 'L' || G.clefL, mid = low ? 22 : 34; ns.sort((p, q) => p.m - q.m); const bm = beam[e.t], avg = bm ? (ns[0].dia + bm.n[0].dia) / 2 : ns.reduce((s, n) => s + n.dia, 0) / ns.length, up = avg < mid;
        const col = n => st === 'done' ? C.mint : st === 'miss' ? '#c9bccd' : o.color ? NC[pc(n.m)] : C.ink; const ys = ns.map(n => noteY(G, n)), c = col(ns[0]);
        ns.forEach((n, i) => { ledger(x, ys[i], n, G); head(x, ys[i], G.sp, n.d, col(n)); if (n.acc) txt(n.acc === '#' ? '♯' : '♭', x - G.sp * 1.35, ys[i], G.sp * 1.9, { c: col(n) }); if (n.d === 1.5 || n.d === 3) { circ(x + G.sp * 1.1, ys[i] - G.sp * .25, G.sp * .17); fill(col(n)); } });
        if (ns[0].d < 4) { const sx = x + (up ? 1 : -1) * G.sp * .6, yA = up ? ys[0] : ys[ys.length - 1]; let yB = (up ? ys[ys.length - 1] - G.sp * 3.3 : ys[0] + G.sp * 3.3);
          if (bm) { const oy = noteY(G, bm.n[0]), y2 = up ? Math.min(ys[0], oy) - G.sp * 3.1 : Math.max(ys[0], oy) + G.sp * 3.1; yB = y2; if (bm.t > e.t) { const ox = X(bm.t) + (up ? 1 : -1) * G.sp * .6; g.beginPath(); g.moveTo(sx, y2); g.lineTo(ox, y2); g.strokeStyle = c; g.lineCap = 'butt'; g.lineWidth = G.sp * .5; g.stroke(); } }
          else if (ns[0].d === .5) { g.beginPath(); g.moveTo(sx, yB); g.quadraticCurveTo(sx + G.sp * .2, yB + (up ? 1 : -1) * G.sp, sx + G.sp * .9, yB + (up ? 1.7 : -1.7) * G.sp); stroke(c, G.sp * .2); }
          g.beginPath(); g.moveTo(sx, yA); g.lineTo(sx, yB); g.strokeStyle = c; g.lineWidth = Math.max(1.6, G.sp * .13); g.stroke(); }
        if (!o.nofinger && ns.length === 1 && ns[0].f) { const fy = low ? yEnd + G.sp * 1.3 : Math.min(G.top - G.sp * .9, ys[0] - G.sp * (up ? 4.3 : 1.4)); if (!(low && o.names)) txt(ns[0].f, x, fy, 14 * U, { c: '#a58fae' }); }
      }
      if (o.names) { const ns = e.n.slice().sort((p, q) => q.m - p.m), y = (G.grand ? yEnd + G.sp * 1.6 : Math.max(yEnd + G.sp * 2.5)); ns.forEach((n, i) => txt(nameOf(n.m), x + (ns.length > 1 ? (i - (ns.length - 1) / 2) * -17 * U : 0), y, (ns.length > 1 ? 14 : 17) * U, { c: shade(NC[pc(n.m)], -.18) })); } }
    const cw = G.left - a.x - G.sp * 1.6, q = g.createLinearGradient(a.x, 0, a.x + cw, 0); q.addColorStop(0, '#fffdf8'); q.addColorStop(.86, '#fffdf8'); q.addColorStop(1, 'rgba(255,253,248,0)'); g.fillStyle = q; g.fillRect(a.x, a.y, cw, a.h); staffLines({ x: a.x, w: cw * .88 }, G); clefs(a, G, P.ts);
  }
  if (o.bar) { g.beginPath(); g.moveTo(G.left, a.y + 10); g.lineTo(G.left, a.y + a.h - 10); g.globalAlpha = .35; stroke(C.rose, 5); g.globalAlpha = 1; }
  g.restore();
}

// ── 레슨 화면
class PianoLesson {
  constructor(L, o) { this.L = L; this.o = o || {}; this.acts = L.acts.slice(); this.i = 0; this.good = 0; this.bad = 0; this.kb = null; this.cap = ''; this.held = {}; this.mood = ''; this.moodT = 0; }
  enter() { this.open(); }
  leave() { Object.values(this.held).forEach(h => h.s && h.s.stop()); this.held = {}; if (this.act && this.act.leave) this.act.leave(); }
  get young() { return Store.who === 'a'; }
  open() { const d = this.acts[this.i]; this.act = ACT[d[0]](this, ...d.slice(1)); this.kb = this.act.r ? new Kbd(this.act.r, { split: this.act.split, names: 1 }) : null; this.resize(); this.T0 = T; if (this.act.start) this.act.start(); }
  next() { if (this.leaving || scene !== this) return; if (this.act.leave) this.act.leave(); this.i++; if (this.i >= this.acts.length) return this.finish(); this.open(); }
  back() { if (!this.leaving) this.open(); } // 잠깐 나갔다 오면 하던 활동을 처음부터
  finish() { this.leaving = 1; if (this.o.onEnd) return this.o.onEnd(this); const n = this.good + this.bad, acc = n ? this.good / n : 1, st = acc >= (this.young ? .7 : .85) ? 3 : acc >= .5 || this.young ? 2 : 1; if (this.L.id) Store.done('p', this.L.id, st); go(new Finish(st, this.L, 'p')); }
  tell(s, then) { if (scene !== this) return; this.cap = s; const a = this.act; say(s, then && (() => { if (scene === this && this.act === a) then(); })); }
  cheer(ok) { this.mood = ok ? 'joy' : ''; this.moodT = .9; }
  miss(m) { const k = pc(m), q = Store.me.miss; q[k] = (q[k] || 0) + 1; }
  resize() { // 자리 나누기
    const land = W > H * 1.05, short = H < 480, tb = this.tb = Math.round((short ? 50 : 58) * (short ? 1 : Math.min(U, 1.3))); this.land = land && short;
    if (this.land) { this.capA = { x: tb * 1.25, y: 4, w: W - tb * 3.9, h: tb - 4 }; } else this.capA = { x: 12, y: tb + 6, w: W - 24, h: clamp(H * .125, 74, 130) * (this.act && this.act.split && W < 560 ? .8 : 1) };
    const y0 = this.land ? tb + 4 : this.capA.y + this.capA.h + 8, rest = H - y0; let kh = 0; if (this.kb || this.act && this.act.pad) { kh = this.land ? rest * .5 : Math.min(rest * (this.act.split && W < 560 ? .52 : .47), 350 * U); }
    this.keyA = { x: 16, y: H - kh - 12, w: W - 32, h: kh - 6 }; this.midA = { x: 12, y: y0, w: W - 24, h: H - y0 - (kh ? kh + 24 : 14) };
    if (!this.land && this.midA.h > 430 * U && kh) { const d = (this.midA.h - 430 * U) * .5; this.midA.y += d * .5; this.midA.h -= d; }
    if (this.kb) { this.kb.place(this.keyA); const top = Math.min(...this.kb.keys.filter(k => !k.b).map(k => k.y)); const two = this.kb.keys[0].row, room = top - 24 - (two ? 18 * U : 0) - this.midA.y; this.midA.h = two ? room : Math.max(this.midA.h, Math.min(room, 430 * U)); }
  }
  update(d) { if (this.moodT > 0) { this.moodT -= d; if (this.moodT <= 0) this.mood = ''; } const m = Mic.poll(); if (m) this.noteOn(m, 'mic'); if (this.act.update) this.act.update(d); }
  draw() {
    g.drawImage(roomBg(this.L.concert ? 's' : 'p'), 0, 0, W, H); const tb = this.tb, b = tb * .78, pad = (tb - b) / 2 + 4, dark = this.L.concert;
    btn('close', pad, pad, b, b, { ic: 'x', fn: () => this.quit() }); btn('say', W - pad - b, pad, b, b, { ic: 'say', c: C.butter, fn: () => this.replay() });
    btn('mic', W - pad * 1.6 - b * 2, pad, b, b, { ic: Mic.on ? 'mic' : Midi.on ? 'keys' : 'mic', c: Mic.on || Midi.on ? C.mint : C.white, ink: Mic.on ? '#fff' : C.ink, fn: () => go(new Connect(this)) });
    if (Mic.on) { circ(W - pad * 1.6 - b * 1.1, pad + b * .1, 4 + clamp(Mic.level * 60, 0, 9)); fill(C.rose); }
    if (!this.land) { const n = this.acts.length, x0 = pad * 2 + b, w = W - b * 3 - pad * 5; for (let i = 0; i < n; i++) { rr(x0 + w * i / n + 3, tb / 2 - 4 + 4, w / n - 6, 10, 5); fill(i < this.i ? C.mint : i === this.i ? C.gold : dark ? 'rgba(255,255,255,.35)' : '#fff'); } }
    // 딩동이의 말
    const A = this.capA, ch = this.land ? 0 : A.h; if (ch) cat(A.x + ch * .42, A.y + A.h - 2, ch * .98, { mood: this.mood, talk: talking && Store.set.voice, arm: this.mood ? 'up' : '', hop: this.mood });
    const bx = A.x + (ch ? ch * .9 : 0), bw = A.w - (ch ? ch * .9 : 0); rr(bx, A.y + (ch ? 4 : 0), bw, A.h - (ch ? 8 : 0), 18); fill('#fff'); if (ch) { poly([[bx + 4, A.y + ch * .5 - 9], [bx - 11, A.y + ch * .52], [bx + 4, A.y + ch * .5 + 9]], 1); fill('#fff'); }
    txt(this.cap, bx + bw / 2, A.y + A.h / 2, ch ? 20 * Math.min(U, 1.35) : 17, { max: bw - 24, rows: ch ? 3 : 2, lh: 1.25 });
    this.act.draw(this.midA); if (this.kb) { this.kb.draw(this.act.hint ? this.act.hint() : null, this.act.label || 'none'); const a = this.kb; hit('keys', this.keyA.x - 10, Math.min(...a.keys.map(k => k.y)) - 14, this.keyA.w + 20, H, null, { scroll: 1, quiet: 1 }); }
  }
  replay() { if (this.act.replay) this.act.replay(); else say(this.cap); }
  quit() { go(new Ask('그만하고 나갈까?', '나갈래', () => go(this.o.back ? this.o.back() : new LessonMap('p')), this)); }
  down(p) { if (this.act.down && this.act.down(p)) return; this.slide(p, 1); }
  slide(p, first) { if (!this.kb) return; const m = this.kb.at(p.x, p.y), h = this.held[p.id]; if (m == null) return; if (h && h.m === m) return; if (!first && !h) return; if (h) this.noteOff(h.m, 'touch', p.id); this.held[p.id] = { m, s: this.act.quietKeys ? null : playNote(m, .85) }; this.noteOn(m, 'touch'); }
  move(p) { if (this.act.move) this.act.move(p); }
  up(p) { const h = this.held[p.id]; if (h) { delete this.held[p.id]; if (h.s) h.s.stop(); this.noteOff(h.m, 'touch'); } if (this.act.up) this.act.up(p); }
  noteOn(m, from) {
    if (from === 'kbd') playNote(m, .85, .5); if (!this.kb) return;
    if (from === 'mic' || from === 'midi') { const ex = this.act.expect ? this.act.expect() : [], hitx = ex.find(e => pc(e) === pc(m)); if (hitx != null) m = hitx; else { while (m < this.kb.lo) m += 12; while (m > this.kb.hi) m -= 12; if (m < this.kb.lo) return; } }
    this.kb.down[m] = 1; if (from === 'mic') setTimeout(() => { delete this.kb.down[m]; }, 250); if (this.act.note) this.act.note(m, from);
  }
  noteOff(m) { if (this.kb) delete this.kb.down[m]; }
}
// 아래쪽 큰 단추
function bigNext(S, a, label, fn, o) { const h = clamp(a.h * .2, 46, 70 * U), w = Math.min(a.w * .8, 250 * U); btn('go', a.x + (a.w - w) / 2, a.y + a.h - h - 8, w, h, Object.assign({ ic: 'next', t: label, c: C.mint, ink: '#fff', pulse: !talking, fn }, o)); return h + 14; }
function small(id, x, y, ic, fn, c) { const s = 46 * Math.min(U, 1.3); btn(id, x, y, s, s, { ic, c: c || '#fff', fn }); return s; }

const ACT = {
  say(S, text, pic) { return { start() { S.tell(text); }, draw(a) { const b = bigNext(S, a, '다음', () => S.next()); rr(a.x, a.y, a.w, a.h - b - 4, 24); fill('#fffdf8'); picture(pic, a.x + a.w / 2, a.y + (a.h - b - 4) / 2, Math.min(a.w * .9, 560 * U), a.h - b - 24); }, replay() { S.tell(text); } }; },

  find(S, r, list, text, o) {
    o = o || {}; let i = 0, miss = 0, lock = 1, ok = 0; const names = () => o.group ? '' : nameOf(list[i]);
    const ask = first => { lock = 1; miss = 0; const s = o.group ? (first ? text : pick(['또 눌러 봐!', '이번엔 저기!', '하나 더!'])) : (first ? text + ' ' : '') + names() + '!'; S.tell(s, () => { lock = 0; }); setTimeout(() => { lock = 0; }, 1500); };
    return { r, label: o.label || (S.young ? 'all' : 'do'), expect: () => [list[i]], start() { ask(1); }, replay() { ask(0); },
      hint() { return (o.group || miss >= 2 || (S.young && miss >= 1)) && i < list.length ? { [list[i]]: o.group ? true : true } : null; },
      note(m) { if (i >= list.length || ok) return; if (m === list[i]) { S.good += miss ? .5 : 1; ok = 1; S.kb.light(m, C.mint, .7); sfx('good'); S.cheer(1); const k = S.kb.key(m); if (k) party(8, k.x + k.w / 2, k.y + k.h / 2); setTimeout(() => { ok = 0; i++; if (i >= list.length) S.next(); else ask(0); }, 750); } else { S.bad += .5; miss++; S.miss(list[i]); S.kb.light(m, '#d9ccd9', .4); if (miss === 2) S.tell(o.group ? '반짝이는 건반이야!' : names() + '는 여기! 반짝이는 건반을 눌러 봐.'); } },
      draw(a) { const n = list.length, R = Math.min(a.h * .3, 78 * U), cy = a.y + a.h * .45, k = Math.min(i, n - 1); if (o.group) { picture(o.group === 2 ? 'g2' : 'g3', a.x + a.w / 2, cy, a.w * .8, a.h * .6); } else { const c = NC[pc(list[k])], s = 1 + (ok ? back(.8) * .15 : 0); circ(a.x + a.w / 2, cy, R * s); fill(c); stroke('#fff', 6); txt(nameOf(list[k]), a.x + a.w / 2, cy - R * .08, R * (nameOf(list[k]).length > 1 ? .62 : 1.05), { c: '#fff' }); txt(ABC[pc(list[k])], a.x + a.w / 2, cy + R * .6, R * .32, { c: '#fff' }); } dots(a, n, i + (ok ? 1 : 0)); } };
  },

  echo(S, r, phr, text) {
    let p = 0, i = 0, st = 'listen', miss = 0, tm = [], lit = -1; const clear = () => { tm.forEach(clearTimeout); tm = []; };
    const demo = first => { clear(); st = 'listen'; i = 0; miss = 0; lit = -1; const run = () => { const q = phr[p]; q.forEach((m, k) => tm.push(setTimeout(() => { lit = k; playNote(m, .7, .5); lastOwn = T; S.kb.light(m, null, .42); }, k * 560))); tm.push(setTimeout(() => { lit = -1; st = 'play'; S.tell('이제 네 차례야!'); }, q.length * 560 + 150)); }; if (first) S.tell(text, run); else { S.cap = '잘 들어 봐!'; tm.push(setTimeout(run, 350)); } };
    return { r, label: 'all', expect: () => [phr[p][i]], start() { demo(1); }, replay() { demo(0); }, leave: clear, hint() { return st === 'play' && (miss >= 2 || (S.young && miss >= 1)) ? { [phr[p][i]]: true } : null; },
      note(m) { if (st !== 'play') return; if (m === phr[p][i]) { S.good += miss ? .5 : 1; miss = 0; S.kb.light(m, null, .4); i++; if (i >= phr[p].length) { st = 'ok'; sfx('good'); S.cheer(1); S.cap = pick(['잘했어!', '똑같아!', '와, 멋지다!']); tm.push(setTimeout(() => { p++; if (p >= phr.length) S.next(); else demo(0); }, 1000)); } } else { S.bad += .5; miss++; S.miss(phr[p][i]); S.kb.light(m, '#d9ccd9', .4); } },
      draw(a) { const q = phr[Math.min(p, phr.length - 1)], lo = Math.min(...q), hi = Math.max(...q), R = Math.min(a.w / (q.length * 2.7), a.h * .14, 36 * U), gp = Math.min(a.w / (q.length + .4), R * 3.1), x0 = a.x + a.w / 2 - gp * (q.length - 1) / 2; rr(a.x, a.y, a.w, a.h, 24); fill('#fffdf8');
        q.forEach((m, k) => { const y = lerp(a.y + a.h * .68, a.y + a.h * .27, hi === lo ? .5 : (m - lo) / (hi - lo)), on = st === 'listen' ? k === lit : k < i || st === 'ok', s = (st === 'listen' && k === lit) || (st === 'play' && k === i) ? 1.18 : 1; circ(x0 + gp * k, y, R * s); g.globalAlpha = on || (st === 'play' && k === i) ? 1 : .38; fill(NC[pc(m)]); if (st === 'play' && k === i) stroke(C.ink, 3.5); txt(nameOf(m), x0 + gp * k, y + 1, R * (nameOf(m).length > 1 ? .75 : 1.05), { c: '#fff' }); g.globalAlpha = 1; if (st !== 'listen' && k < i) icon('check', x0 + gp * k + R * .8, y - R * .8, R * .85, C.mint); });
        icon(st === 'listen' ? 'say' : 'keys', a.x + 30 * U, a.y + 28 * U, 30 * U, C.ink); dots(a, phr.length, p + (st === 'ok' ? 1 : 0)); } };
  },

  beat(S, bpm, pats, text, o) {
    o = o || {}; const ts = o.ts || 4, spb = 60 / bpm, parse = s => { let t = 0; return [...s].map(c => { const d = { e: .5, q: 1, r: 1, k: 1.5, h: 2, d: 3, w: 4 }[c], n = { t, d, rest: c === 'r' }; t += d; return n; }); };
    const seq = pats.flatMap((p, i) => i ? p.split(/(?<=^)/) && [p] : [p]).map(parse); let p = 0, st = 'wait', t0 = 0, last = -99, got = {}, off = [], tries = 0, squash = 0; const total = n => n.reduce((s, a) => s + a.d, 0), syl = n => n.rest ? '쉿' : { .5: '티', 1: '타', 1.5: '타아', 2: '타아', 3: '타아아', 4: '타아아아' }[n.d];
    const begin = mode => { st = mode; t0 = T + .25 + spb * ts; last = -ts - .01; got = {}; off = []; S.cap = mode === 'demo' ? '먼저 잘 들어 봐!' : '이제 같이! 하나, 둘, ' + (ts === 3 ? '셋!' : '셋, 넷!'); };
    return { pad: 1, r: null, start() { S.tell(text, () => begin('demo')); }, replay() { S.tell(text, () => begin('demo')); },
      update() { if (st !== 'demo' && st !== 'play') return; const b = (T - t0) / spb, q = seq[p], len = total(q);
        for (let k = Math.ceil(last - 1e-6); k <= b; k++) if (k > last && k < len) sfx(k < 0 ? 'tick' : (k % ts === 0 ? 'tick' : 'tock')); if (st === 'demo') q.forEach(n => { if (!n.rest && n.t > last && n.t <= b) { sfx('drum'); squash = 1; } }); last = b;
        if (b > len + .3) { if (st === 'demo') begin('play'); else { const need = q.filter(n => !n.rest), ok = need.filter(n => got[n.t]).length; S.good += ok; S.bad += (need.length - ok) * .5; const pass = ok >= need.length * .6; tries++; st = 'end'; if (pass || tries > 1) { sfx('good'); S.cheer(1); S.cap = pass ? pick(['박자가 딱 맞아!', '쿵쿵, 최고야!', '잘했어!']) : '괜찮아, 계속 해 보자!'; tries = 0; setTimeout(() => { if (S.act !== this) return; p++; if (p >= seq.length) S.next(); else begin('demo'); }, 1100); } else { S.tell('한 번만 더 해 볼까?', () => { if (S.act === this) begin('demo'); }); } } } },
      tap() { squash = 1; sfx('drum'); if (st !== 'play') return; const b = (T - t0) / spb; let best = null; for (const n of seq[p]) if (!n.rest && !got[n.t] && Math.abs(n.t - b) < .42 && (!best || Math.abs(n.t - b) < Math.abs(best.t - b))) best = n; if (best) { got[best.t] = 1; S.cheer(1); } },
      due: () => st === 'play' && seq[p].some(n => !n.rest && !got[n.t] && Math.abs(n.t - (T - t0) / spb) < .12),
      draw(a) { const q = seq[Math.min(p, seq.length - 1)], len = total(q), pad = 26 * U, w = a.w - pad * 2, bw = w / len, b = (T - t0) / spb, cy = a.y + a.h * .55, on = st === 'demo' || st === 'play'; rr(a.x, a.y, a.w, a.h, 24); fill('#fffdf8');
        q.forEach(n => { const x = a.x + pad + n.t * bw, ww = n.d * bw - 8, h = Math.min(a.h * .3, 64 * U), hot = on && b >= n.t - .05 && b < n.t + n.d; rr(x + 4, cy - h / 2, ww, h, h * .45); if (n.rest) { g.setLineDash([6, 6]); stroke(C.gray, 3); g.setLineDash([]); } else { fill(got[n.t] ? C.mint : hot ? C.gold : n.d >= 2 ? '#bfe3f5' : n.d < 1 ? '#ffd0dc' : '#ffdf9e'); } txt(syl(n), x + 4 + ww / 2, cy, Math.min(h * .42, ww * .5), { c: got[n.t] ? '#fff' : C.ink }); noteIcon(n, x + 4 + ww / 2, cy - h / 2 - 20 * U, 17 * U); });
        if (on) { const x = a.x + pad + clamp(b, -.4, len) * bw, j = calm() ? 0 : Math.abs(Math.sin(b * Math.PI)) * 26 * U, y = cy + Math.min(a.h * .3, 64 * U) / 2 + 24 * U; if (b < -.05) { circ(a.x + a.w / 2, cy, 34 * U); fill(C.rose); txt(String(Math.max(1, ts + Math.floor(b) + 1)), a.x + a.w / 2, cy, 40 * U, { c: '#fff' }); } else { star(x, y - j * .5 + 8, 13 * U, C.rose); } }
        dots(a, seq.length, p); const k = S.keyA; squash = Math.max(0, squash - dt * 6); const R = Math.min(k.h * .5, k.w * .36), dx = k.x + k.w / 2, dy = k.y + k.h * .5; g.save(); g.translate(dx, dy + R * .1); g.scale(1 + squash * .06, 1 - squash * .08); drumPic(0, 0, R); g.restore();
        hit('drum', dx - R * 1.5, k.y - 6, R * 3, k.h + 12, null, { quiet: 1, hold: () => S.act.tap() }); } };
  },

  quiz(S, kind, n) { return quizAct(S, kind, n); },

  flash(S, r, list, text, o) {
    o = o || {}; let i = 0, miss = 0, ok = 0; const clefL = o.clef === 'L', ask = first => { miss = 0; if (first) S.tell(text); else S.cap = S.young ? '이 음은 뭘까?' : '악보를 읽고 눌러 봐!'; };
    const mk = m => { const k = pc(m), L = { 0: 0, 1: 0, 2: 1, 3: 2, 4: 2, 5: 3, 6: 3, 7: 4, 8: 5, 9: 5, 10: 6, 11: 6 }[k]; return { m, dia: (Math.floor(m / 12) - 1) * 7 + L, acc: k === 6 || k === 1 ? '#' : BLK(m) ? 'b' : '', d: 1, h: clefL ? 'L' : 'R' }; };
    return { r, label: o.names ? 'all' : 'do', expect: () => [list[i]], start() { ask(1); }, hint() { return miss >= 2 ? { [list[i]]: true } : null; },
      note(m) { if (ok || i >= list.length) return; if (m === list[i]) { S.good += miss ? .5 : 1; ok = 1; sfx('good'); S.cheer(1); S.kb.light(m, C.mint, .6); S.cap = nameOf(m) + '! ' + pick(['맞았어!', '잘 읽었어!', '정답!']); setTimeout(() => { ok = 0; i++; if (i >= list.length) S.next(); else ask(0); }, 850); } else { S.bad += .5; miss++; S.miss(list[i]); S.kb.light(m, '#d9ccd9', .4); S.cap = miss >= 2 ? '반짝이는 건반이야!' : '다시 한번 볼까?'; } },
      draw(a) { rr(a.x, a.y, a.w, a.h, 24); fill('#fffdf8'); const nt = mk(list[Math.min(i, list.length - 1)]), sp = Math.min(a.h / 10.5, 22 * U), w = Math.min(a.w - 40, sp * 15), up = Math.max(0, nt.dia - 38) * sp / 2, G = { sp, top: a.y + (a.h - sp * 4) / 2 - sp * .3 + up * .4, clefL }, b = { x: a.x + (a.w - w) / 2, w }; G.tb = G.top + sp * 4; staffLines(b, G); clefs(b, G); const x = b.x + w * .62, y = noteY(G, nt); ledger(x, y, nt, G); const c = ok ? C.mint : o.names ? NC[pc(nt.m)] : C.ink; head(x, y, sp, 1, c); const upS = nt.dia < (clefL ? 22 : 34); g.beginPath(); g.moveTo(x + (upS ? 1 : -1) * sp * .6, y); g.lineTo(x + (upS ? 1 : -1) * sp * .6, y + (upS ? -1 : 1) * sp * 3.3); stroke(c, sp * .13); if (nt.acc) txt(nt.acc === '#' ? '♯' : '♭', x - sp * 1.4, y, sp * 2, { c }); if (ok || miss >= 2) txt(nameOf(nt.m), x + sp * 3.2, y, sp * 1.9, { c: shade(NC[pc(nt.m)], -.1) }); dots(a, list.length, i + (ok ? 1 : 0)); } };
  },

  finger(S, side, n) {
    const q = shuffle([1, 2, 3, 4, 5]).slice(0, n); let i = 0, miss = 0, ok = 0, tips = []; const ask = () => { miss = 0; S.tell((side === 'L' ? '왼손 ' : '') + q[i] + '번 손가락은 어디 있지?'); };
    return { start: ask, replay: ask, draw(a) { rr(a.x, a.y, a.w, a.h, 24); fill('#fffdf8'); const s = Math.min(a.h * .8, a.w * .8, 420 * U); tips = hand(a.x + a.w / 2, a.y + a.h * .47 + s * .1, s, side === 'L', ok || miss >= 2 ? q[Math.min(i, q.length - 1)] : 0, ok || miss || S.young || i < 2); tips.forEach((t, k) => hit('f' + (k + 1), t[0] - s * .09, t[1] - s * .1, s * .18, s * .36, () => this.tap(k + 1), { quiet: 1 })); dots(a, q.length, i + (ok ? 1 : 0)); txt(q[Math.min(i, q.length - 1)] + '번', a.x + 46 * U, a.y + 40 * U, 32 * U, { c: C.rose }); },
      tap(k) { if (ok || i >= q.length) return; if (k === q[i]) { ok = 1; S.good++; sfx('good'); S.cheer(1); playNote(59 + k * 2 - (k > 3 ? 1 : 0), .6, .5); setTimeout(() => { ok = 0; i++; if (i >= q.length) S.next(); else ask(); }, 800); } else { miss++; S.bad += .3; sfx('oops'); S.cap = k + '번이야. 엄지부터 세어 볼까?'; } } };
  },

  free(S, r, key, text, o) {
    o = o || {}; let t0 = 0, beat = -1, parts = [], cnt = 0; const prog = key === 'Gb' ? [[54, 61, 66], [51, 58, 63]] : [[48, 55, 60], [45, 52, 57], [41, 48, 57], [43, 50, 55]];
    return { r, label: o.black ? 'none' : 'all', start() { S.tell(text, () => { t0 = T; }); }, hint() { if (!o.black || cnt > 2) return null; const h = {}; for (let m = S.kb.lo; m <= S.kb.hi; m++) if (BLK(m)) h[m] = true; return h; },
      update() { if (!t0 || Mic.on) return; const b = Math.floor((T - t0) / .62); if (b !== beat) { beat = b; const c = prog[Math.floor(b / 4) % prog.length], k = b % 4; playNote(k === 0 ? c[0] - 0 : c[k === 2 ? 2 : 1], k === 0 ? .32 : .2, .55); } },
      note(m) { cnt++; S.good += .1; S.kb.light(m); const a = S.midA; parts.push({ x: a.x + a.w * (.15 + .7 * (m - S.kb.lo) / Math.max(1, S.kb.hi - S.kb.lo)), y: a.y + a.h * .8, m, t: T, k: cnt % 3 }); if (parts.length > 30) parts.shift(); },
      draw(a) { const b = bigNext(S, a, '다 쳤어!', () => S.next(), { pulse: cnt > 12 }); rr(a.x, a.y, a.w, a.h - b - 4, 24); fill('#fffdf8'); g.save(); rr(a.x, a.y, a.w, a.h - b - 4, 24); g.clip(); if (!parts.length) { const s = Math.min(a.h * .5, 150 * U); cat(a.x + a.w / 2, a.y + (a.h - b) * .5 + s * .5, s, { mood: 'joy', arm: 'up' }); } for (const p of parts) { const k = (T - p.t) / 2.6; if (k > 1) continue; const y = p.y - k * a.h * .75, x = p.x + Math.sin(k * 7 + p.m) * 16, z = (22 + 12 * back(Math.min(1, k * 6))) * U; g.globalAlpha = 1 - k * k; if (p.k === 0) star(x, y, z * .8, NC[pc(p.m)]); else if (p.k === 1) { circ(x, y, z * .6); fill(NC[pc(p.m)]); } else icon('note', x, y, z * 1.5, NC[pc(p.m)]); g.globalAlpha = 1; } g.restore(); } };
  },

  chord(S, r, list, text) {
    let i = 0, when = {}, ok = 0; const need = () => list[Math.min(i, list.length - 1)], lim = .9; // 작은 손은 살짝 엇갈려도 괜찮다
    const chk = () => { if (ok) return; if (need().every(m => T - (when[m] == null ? -9 : when[m]) < lim)) { ok = 1; S.good++; sfx('good'); S.cheer(1); need().forEach(m => S.kb.light(m, C.mint, .8)); when = {}; setTimeout(() => { ok = 0; i++; if (i >= list.length) S.next(); }, 950); } };
    return { r, label: 'all', expect: need, start() { S.tell(text); }, hint() { const h = {}, f = need().length === 3 ? [1, 3, 5] : [1, 3], c = Store.who === 'b'; need().forEach((m, k) => { h[m] = c && need().length === 3 ? ({ '60,64,67': [1, 3, 5], '60,65,69': [1, 3, 5], '59,62,67': [1, 2, 5] }[need().join()] || f)[k] : pc(m) === 0 ? 1 : pc(m) === 2 ? 2 : pc(m) === 4 ? 3 : pc(m) === 5 ? 4 : 5; }); return h; },
      update() { if (Mic.on && !ok && Mic.chord(need()).every(Boolean)) { need().forEach(m => { when[m] = T; }); chk(); } }, note(m, from) { if (need().includes(m)) { when[m] = T; if (from === 'mic') when[m] = T + 1.2; S.kb.light(m, null, .5); chk(); } else { S.bad += .2; S.kb.light(m, '#d9ccd9', .4); } },
      draw(a) { rr(a.x, a.y, a.w, a.h, 24); fill('#fffdf8'); const q = need(), R = Math.min(a.h * .15, 40 * U); q.forEach((m, k) => { const y = a.y + a.h / 2 + ((q.length - 1) / 2 - k) * R * 1.75, on = T - (when[m] == null ? -9 : when[m]) < lim || ok; circ(a.x + a.w / 2, y, R * (on ? 1.1 : 1)); fill(NC[pc(m)]); if (on) stroke(C.ink, 3); txt(nameOf(m), a.x + a.w / 2, y, R * 1.05, { c: '#fff' }); }); rr(a.x + a.w / 2 - R * 1.5, a.y + a.h / 2 - R * 1.75 * q.length / 2 - R * .15, R * 3, R * 1.75 * q.length + R * .3, R * 1.3); stroke('#eadfea', 4); dots(a, list.length, i + ok); } };
  },

  compose(S, r, n) {
    let mel = [], play = -1, tm = []; const stop = () => { tm.forEach(clearTimeout); tm = []; play = -1; }, listen = then => { stop(); mel.forEach((m, k) => tm.push(setTimeout(() => { play = k; playNote(m, .8, .5); S.kb.light(m, null, .4); if (k % 4 === 0) [48, 52, 55].forEach(q => playNote(q + (k >= 4 && mel[k] % 12 !== 0 ? -5 : 0), .22, 1)); }, k * 430))); tm.push(setTimeout(() => { play = -1; if (then) then(); }, mel.length * 430 + 400)); };
    return { r, label: 'all', size: () => mel.length, leave: stop, start() { S.tell('건반을 눌러서 음 ' + n + '개를 골라 봐!'); }, note(m) { if (mel.length < n && play < 0) { mel.push(m); S.good++; S.kb.light(m); if (mel.length === n) { S.cap = '와, 노래가 완성됐어!'; setTimeout(() => listen(() => S.tell('네가 만든 노래야! 정말 멋지다.')), 500); } } },
      draw(a) { const s = 48 * Math.min(U, 1.3), by = a.y + a.h - s - 10; rr(a.x, a.y, a.w, a.h - s - 20, 24); fill('#fffdf8'); const h = a.h - s - 20, gp = Math.min((a.w - 20) / n, 74 * U), x0 = a.x + a.w / 2 - gp * (n - 1) / 2, R = Math.min(gp * .42, h * .12); for (let k = 0; k < n; k++) { const m = mel[k], y = m == null ? a.y + h / 2 : lerp(a.y + h * .8, a.y + h * .2, (m - S.kb.lo) / (S.kb.hi - S.kb.lo)); circ(x0 + gp * k, y, R * (play === k ? 1.25 : 1)); if (m == null) { g.setLineDash([5, 6]); stroke('#d8c9dc', 3); g.setLineDash([]); } else { fill(NC[pc(m)]); txt(nameOf(m), x0 + gp * k, y, R * (nameOf(m).length > 1 ? .7 : 1), { c: '#fff' }); } }
        const mid = a.x + a.w / 2; btn('play', mid - s * 2.7, by, s * 1.5, s, { ic: 'say', c: C.butter, off: !mel.length, fn: () => listen() }); btn('undo', mid - s * .95, by, s * 1.5, s, { ic: 'undo', off: !mel.length || play >= 0, fn: () => { mel.pop(); } }); btn('go', mid + s * .8, by, s * 1.9, s, { ic: 'check', c: C.mint, ink: '#fff', off: mel.length < n, pulse: 1, fn: () => { stop(); S.next(); } }); } };
  },

  pick(S, ids, o) {
    return { start() { S.tell('발표회 시간이야! 어떤 노래를 들려줄래?'); }, draw(a) { const n = ids.length, tall = a.h > a.w * .8, cw = tall ? Math.min(a.w - 20, 420 * U) : (a.w - 20) / n - 14, ch = tall ? Math.min((a.h - 20) / n - 14, 120 * U) : Math.min(a.h - 30, 210 * U); ids.forEach((id, i) => { const P = parseSong(id), x = tall ? a.x + (a.w - cw) / 2 : a.x + 10 + i * (cw + 14), y = tall ? a.y + (a.h - (ch + 14) * n) / 2 + i * (ch + 14) : a.y + (a.h - ch) / 2; btn('s' + i, x, y, cw, ch, { c: [C.butter, '#ffd0dc', '#c4ebf7'][i % 3], r: 26, fn: () => { S.acts[S.i] = ['song', id, Object.assign({ stage: 1 }, o)]; S.open(); }, draw: (w, h) => { if (tall) { icon('notes', h * .55, h / 2, h * .46, C.ink); txt(P.t, h + (w - h * 1.2) / 2, h / 2, 25 * U, { max: w - h * 1.25, rows: 2 }); } else { icon('notes', w / 2, h * .34, h * .36, C.ink); txt(P.t, w / 2, h * .74, 22 * U, { max: w - 20, rows: 2 }); } } }); }); } };
  },

  song(S, id, o) { return songAct(S, id, Object.assign({}, o)); }
};
function dots(a, n, i) { const r = 5 * U, gp = r * 3.4; for (let k = 0; k < n; k++) { circ(a.x + a.w / 2 + (k - (n - 1) / 2) * gp, a.y + a.h - r * 2.6, r); fill(k < i ? C.mint : '#e6dae8'); } }
function noteIcon(n, x, y, s) { if (n.rest) { restSym(x, y, s * .55, 1); return; } const sp = s * .62; head(x, y + s * .5, sp, n.d, C.ink); if (n.d < 4) { g.beginPath(); g.moveTo(x + sp * .6, y + s * .45); g.lineTo(x + sp * .6, y - s * 1); stroke(C.ink, 2); if (n.d === .5) { g.beginPath(); g.moveTo(x + sp * .6, y - s); g.quadraticCurveTo(x + sp * .7, y - s * .5, x + sp * 1.5, y - s * .2); stroke(C.ink, 2); } } if (n.d === 1.5 || n.d === 3) { circ(x + sp * 1.2, y + s * .4, 2.2); fill(C.ink); } }
function drumPic(x, y, R) { const w = R * 1.35, h = R * .62; g.beginPath(); g.moveTo(x - w, y - h * .5); g.lineTo(x - w * .92, y + h * .7); g.bezierCurveTo(x - w * .6, y + h * 1.35, x + w * .6, y + h * 1.35, x + w * .92, y + h * .7); g.lineTo(x + w, y - h * .5); g.closePath(); fill(C.rose); stroke(C.ink, 4); for (let i = -2; i < 3; i++) { g.beginPath(); g.moveTo(x + i * w * .36 - w * .12, y + h * .08 - Math.abs(i) * h * .1); g.lineTo(x + i * w * .34, y + h * 1.05 - Math.abs(i) * h * .12); g.lineTo(x + i * w * .36 + w * .12, y + h * .08 - Math.abs(i) * h * .1); stroke(C.butter, 5); } ell(x, y - h * .5, w, h * .62); fill('#fffdf8'); stroke(C.ink, 4); ell(x, y - h * .5, w * .86, h * .48); stroke('#ffc9d6', 4); icon('star', x, y - h * .5, R * .5, C.gold); }

// ── 노래 활동: 먼저 기다려 주기(맞는 음을 칠 때까지 멈춤), 그다음 반주와 함께
function songAct(S, id, o) {
  const P = parseSong(id), N = P.play.length; let mode = 'wait', i = 0, pos = P.play[0].t - .2, got = {}, miss = 0, idle = 0, t0 = 0, state = {}, last = 0, hits0 = 0, spd = S.young ? .8 : .85, chordT = {}, ended = 0; const r = o.r || [Math.min(P.lo, P.lo >= 60 && P.hi <= 67 ? 60 : P.lo), Math.max(P.hi, P.lo >= 60 && P.hi <= 67 && P.lo < 66 ? (P.hi <= 64 ? 64 : 67) : P.hi)];
  const spb = () => 60 / (P.bpm * spd), cur = () => P.play[i], reset = () => { i = 0; got = {}; miss = 0; state = {}; ended = 0; };
  const A = {
    r, split: P.split, label: o.names || o.v === 'bubble' ? 'all' : 'do', expect: () => mode === 'wait' && cur() ? cur().n.filter(n => !got[n.m]).map(n => n.m) : mode === 'tempo' ? P.play.filter(e => !state[e.t] && Math.abs(e.t - pos) < .2).flatMap(e => e.n.map(n => n.m)) : [],
    start() { reset(); mode = 'wait'; pos = P.play[0].t - .2; S.tell(o.again ? '한 번 더! 이번엔 더 부드럽게.' : o.stage ? P.t + '! 준비되면 시작해 봐.' : P.t + '! 반짝이는 음부터 천천히 쳐 봐.'); }, replay() { this.demo(); }, leave() { mode = 'off'; },
    demo() { hush(); reset(); mode = 'demo'; t0 = T + .5; last = -1; S.cap = '잘 들어 봐!'; }, tempo() { if (Mic.on) { reset(); mode = 'wait'; S.cap = '한 번 더 쳐 보자!'; o.tempo = 0; return; } hush(); reset(); mode = 'tempo'; t0 = T + .4 + P.ts * spb(); last = -P.ts - .01; hits0 = 0; S.cap = '반주에 맞춰 같이 가 보자!'; },
    hint() { if (mode !== 'wait' || !cur()) return mode === 'tempo' ? null : null; if (!(S.young || miss >= 2 || idle > 4 || i < 1 || (P.split && miss >= 1))) return null; if (S.young && o.v === 'staff' && miss < 1 && idle < 2.5 && i > 0) return null; const h = {}; cur().n.forEach(n => { if (!got[n.m]) h[n.m] = n.f || true; }); return h; },
    note(m, from) {
      if (mode === 'wait' && cur()) { const e = cur(), n = e.n.find(a => a.m === m); idle = 0;
        if (n) { if (from === 'mic' && e.n.length > 1) e.n.forEach(a => { got[a.m] = 1; }); else got[m] = 1; S.kb.light(m); if (e.n.every(a => got[a.m])) { S.good += miss ? .5 : 1; miss = 0; state[e.t] = 'done'; if (!Mic.on) this.acc(e); got = {}; i++; if (i >= N) this.end(); } }
        else { S.bad += .5; miss++; S.miss(e.n[0].m); S.kb.light(m, '#d9ccd9', .4); if (miss === 3) S.cap = '괜찮아! 반짝이는 건반을 천천히 봐.'; } }
      else if (mode === 'tempo') { const w = Math.max(.4, .3 / spb()); let b = null; for (const e of P.play) if (!state[e.t] && e.n.some(a => a.m === m && !(chordT[e.t] || {})[m]) && Math.abs(e.t - pos) < w && (!b || Math.abs(e.t - pos) < Math.abs(b.t - pos))) b = e; if (b) { const c = chordT[b.t] = chordT[b.t] || {}; c[m] = 1; S.kb.light(m); if (b.n.every(a => c[a.m])) { state[b.t] = 'done'; hits0++; S.good++; if (hits0 % 4 === 0) S.cheer(1); } } else S.kb.light(m, '#d9ccd9', .25); }
    },
    acc(e) { const nx = P.play[P.play.indexOf(e) + 1], until = nx ? nx.t : P.total; for (let t = Math.ceil(e.t - 1e-6); t < until; t++) { const list = accomp(P, t), dl = (t - e.t) * 60 / P.bpm; list.forEach(q => playNote(q[0], q[1], .7, dl)); } },
    end() { if (ended) return; ended = 1; sfx(o.stage ? 'fan' : 'star'); if (o.stage) sfx('crowd'); S.cheer(1); party(o.stage ? 70 : 26); if (mode === 'wait' && o.tempo && !Mic.on) { S.cap = '잘했어! 이번엔 반주랑 같이 쳐 볼까?'; mode = 'ask'; } else { S.cap = mode === 'tempo' ? N && hits0 / N > .6 ? '와, 박자가 딱딱 맞았어!' : '끝까지 쳤어! 정말 잘했어.' : pick(['끝까지 쳤어! 멋지다!', '와, 예쁜 연주였어!', '최고야! 노래가 됐어!']); mode = 'done'; } },
    update(d) {
      idle += d; if (mode === 'wait') { if (cur()) pos = lerp(pos, cur().t, 1 - Math.pow(.002, d)); if (Mic.on && cur() && cur().n.length > 1 && T - lastOwn > .4 && Mic.chord(cur().n.map(n => n.m)).every(Boolean)) this.note(cur().n[0].m, 'mic'); }
      else if (mode === 'demo' || mode === 'tempo') { const b = (T - t0) / spb(); for (const e of P.ev) if (e.t > last && e.t <= b && mode === 'demo') e.n.forEach(n => { playNote(n.m, .75, n.d * spb() * .95); lastOwn = T; S.kb.light(n.m, null, Math.min(.6, n.d * spb() * .8)); state[e.t] = 'done'; });
        for (let k = Math.ceil(last - 1e-6); k <= b; k++) if (k > last) { if (k < 0) sfx('tick'); else if (k < P.total) accomp(P, k).forEach(q => playNote(q[0], q[1], spb() * 1.1)); } last = b; pos = b;
        if (mode === 'tempo') for (const e of P.play) if (!state[e.t] && b - e.t > Math.max(.45, .32 / spb())) state[e.t] = 'miss';
        if (b > P.total + .2) { if (mode === 'demo') { this.startAgain(); } else { S.bad += (N - hits0) * .15; this.end(); } } }
    },
    startAgain() { reset(); mode = 'wait'; pos = P.play[0].t - .2; S.cap = '이제 네 차례야! 천천히 쳐 봐.'; },
    draw(a) {
      const s = 44 * Math.min(U, 1.3), bar = S.land ? 0 : s + 12, na = { x: a.x, y: a.y, w: a.w, h: a.h - bar }; if (S.land) { na.w -= s + 12; }
      drawSong(P, na, { v: o.v, names: o.names, color: o.color, pos: mode === 'done' || mode === 'ask' ? Math.max(0, pos) : pos, bar: mode === 'tempo' || mode === 'demo', state: e => state[e.t] || (mode === 'wait' && e === cur() ? 'now' : '') });
      if (mode === 'tempo' && pos < 0) { const k = Math.max(1, P.ts + Math.floor(pos) + 1); circ(na.x + na.w / 2, na.y + na.h / 2, 46 * U); fill(C.rose); txt(k, na.x + na.w / 2, na.y + na.h / 2, 52 * U, { c: '#fff' }); }
      if (mode === 'ask' || mode === 'done') { g.globalAlpha = .82; rr(na.x, na.y, na.w, na.h, 20); fill('#fffdf8'); g.globalAlpha = 1; const bh = clamp(na.h * .3, 46, 72 * U), bw = Math.min(na.w * .8, 290 * U), cx = na.x + na.w / 2, cy = na.y + na.h / 2; if (mode === 'ask') { btn('with', cx - bw / 2, cy - bh - 8, bw, bh, { ic: 'drum', t: '반주랑 같이!', c: C.gold, pulse: 1, fn: () => this.tempo() }); btn('go', cx - bw / 2, cy + 8, bw, bh, { ic: 'next', t: '다음으로', fn: () => S.next() }); } else { btn('go', cx - bw / 2, cy - bh - 8, bw, bh, { ic: 'next', t: '다음', c: C.mint, ink: '#fff', pulse: 1, fn: () => S.next() }); btn('redo', cx - bw / 2, cy + 8, bw, bh, { ic: 'redo', t: '다시 칠래', fn: () => { mode = 'wait'; this.startAgain(); } }); } }
      const items = [['listen', 'ear2', () => this.demo()], ['again', 'redo', () => { hush(); this.startAgain(); }], ['skip', 'next', () => { hush(); S.next(); }]];
      if (mode !== 'ask' && mode !== 'done') items.forEach((q, k) => { const x = S.land ? a.x + a.w - s : a.x + a.w / 2 + (k - 1) * (s * 1.9) - s * .75, y = S.land ? a.y + k * (Math.min(s + 6, (a.h - s) / 2)) : a.y + a.h - s - 2, w = S.land ? s : s * 1.5; btn(q[0], x, y, w, Math.min(s, S.land ? (a.h - 12) / 3 : s), { ic: q[1] === 'ear2' ? 'say' : q[1], c: k === 0 ? C.butter : '#fff', r: 16, fn: q[2], is: s * .46 }); });
      if (!S.land && S.midA.h > 330 && !P.two) txt(P.t, na.x + na.w / 2, na.y + 17 * U, 15 * U, { c: '#a58fae' });
    }
  }; return A;
}
