'use strict';
// 그림 레슨: 고르기(화면/종이) → 한 단계씩 따라 그리기 → 꾸미기. L이 없으면 자유 그림
const Z = 760, K = Z / 100, INKS = [INK, '#f2557e', '#ff8fab', '#ff9a56', '#ffd34d', '#7fd07a', '#2f9e7e', '#7fd3f0', '#3b82d6', '#9a7be0', '#a9694a', '#ffe0c8', '#ffffff', '#9aa0ab'];
class DrawLesson {
  constructor(L, o) { this.L = L; this.o = o || {}; this.free = !L || this.o.solo; this.i = 0; this.ink = mkCanvas(Z, Z); this.mine = mkCanvas(Z, Z); this.paint = mkCanvas(Z, Z); this.hist = []; this.cover = []; this.tool = 'pen'; this.col = INK; this.size = 1; this.tidy = false; this.cap = ''; this.moodT = 0; this.phase = this.free ? 'deco' : 'choose'; this.dirty = 0; }
  get young() { return Store.who === 'a'; }
  tell(s, then) { this.cap = s; say(s, then); }
  enter() { if (this.o.solo) this.tell('작은 그림을 보고 혼자 그려 봐! 조금 달라도 멋져.'); else if (this.free) this.tell('무엇이든 마음대로 그려 봐!'); else this.tell(this.L.t + '! 어디에 그릴까?'); }
  resize() {
    const land = this.land = W > H * 1.02, tb = this.tb = Math.max(52, Math.round(56 * Math.min(U, 1.25)) - (H < 420 ? 8 : 0)), m = 10;
    if (land) { const s = this.s = Math.min(H - tb - m - 4, W * .58); this.px = { x: m + 4, y: tb + (H - tb - m - s) / 2 + 2, s }; const x = this.px.x + s + 14; this.capA = { x, y: tb + 2, w: W - x - 12, h: clamp(H * .22, 62, 130) }; this.ctl = { x, y: this.capA.y + this.capA.h + 10, w: W - x - 12, h: H - this.capA.y - this.capA.h - 20 }; }
    else { const ch = clamp(H * .11, 64, 120), need = clamp(H * .3, 176, 300); const s = this.s = Math.min(W - 20, H - tb - ch - need - 20, 820); this.capA = { x: 10, y: tb + 4, w: W - 20, h: ch }; this.px = { x: (W - s) / 2, y: tb + ch + 12, s }; const y = this.px.y + s + 12; this.ctl = { x: Math.max(10, (W - 640) / 2), y, w: Math.min(W - 20, 640), h: H - y - 10 }; }
  }
  // ── 단계
  begin(mode) { this.mode = mode; this.phase = 'step'; this.i = -1; this.cover = []; this.nextStep(); }
  nextStep() {
    if (this.i >= 0 && this.mode === 'screen') this.close(); this.i++; const st = this.L.steps[this.i]; if (!st) return this.deco();
    this.lines = stepLines(st); this.pts = this.lines.flatMap(q => q.f ? [q.L[0]] : q.L.filter((_, i) => i % 3 === 0 || i === q.L.length - 1)).map(p => [p[0], p[1], 0]); this.okd = !this.pts.length; this.demo = 0; this.nst = 0; sfx('page'); this.tell(st[0]);
  }
  // 덜 그린 단계는 쓱싹이가 마저 그려 준다
  close() { const c = this.cov(); this.cover[this.i] = c; if (this.pts.length && c < .45) { const d = this.ink.getContext('2d'); inkLines(d, this.lines, K, INK, this.young ? 2 : 1.6); } }
  cov() { return this.pts.length ? this.pts.filter(p => p[2]).length / this.pts.length : 1; }
  deco() { this.phase = 'deco'; if (this.mode === 'paper') { this.tell('종이 그림을 색칠해 봐! ' + this.L.idea); return; } this.tool = 'bucket'; this.col = '#ff8fab'; this.hist = []; this.mine = this.ink; this.ink = mkCanvas(Z, Z); this.tell('이제 네 마음대로 꾸며 봐! ' + this.L.idea); }
  // ── 그리기
  at(p) { return [(p.x - this.px.x) / this.px.s * 100, (p.y - this.px.y) / this.px.s * 100]; }
  get canDraw() { return this.phase === 'deco' ? this.mode !== 'paper' : this.phase === 'step' && this.mode === 'screen'; }
  snap(which) { const c = which === 'ink' ? this.ink : this.paint, s = mkCanvas(Z, Z); s.getContext('2d').drawImage(c, 0, 0); this.hist.push({ which, s }); if (which === 'both') { const o = this.hist[this.hist.length - 1]; for (const [k, c] of [['q', this.ink], ['m', this.mine]]) { o[k] = mkCanvas(Z, Z); o[k].getContext('2d').drawImage(c, 0, 0); } } while (this.hist.length > 12) this.hist.shift(); }
  undo() { const h = this.hist.pop(); if (!h) return; const put = (c, s) => { const d = c.getContext('2d'); d.clearRect(0, 0, Z, Z); d.drawImage(s, 0, 0); }; if (h.which === 'ink') put(this.ink, h.s); else put(this.paint, h.s); if (h.q) { put(this.ink, h.q); put(this.mine, h.m); } if (this.phase === 'step') { this.pts.forEach(p => { if (p[2] === this.nst) p[2] = 0; }); this.nst = Math.max(0, this.nst - 1); this.okd = !this.pts.length || this.cov() > .7; } }
  down(p) {
    if (!this.canDraw || this.pid != null) return; const q = this.at(p); if (q[0] < -2 || q[1] < -2 || q[0] > 102 || q[1] > 102) return; const step = this.phase === 'step', t = step ? 'pen' : this.tool; if (step) this.demo = 9; this.dirty = 1;
    if (t === 'bucket') { this.snap('paint'); this.pour(q); return; }
    if (t === 'stamp') { this.snap('paint'); const d = this.paint.getContext('2d'), o = g, r = [5, 8, 12][this.size]; g = d; d.save(); d.scale(K, K); const k = this.stampK = ((this.stampK || 0) + 1) % 3; if (k === 0) star(q[0], q[1], r, this.col); else if (k === 1) heart(q[0], q[1], r * .8, this.col); else { for (let j = 0; j < 5; j++) { circ(q[0] + Math.cos(j * TAU / 5 - 1.57) * r * .5, q[1] + Math.sin(j * TAU / 5 - 1.57) * r * .5, r * .42); fill(this.col); } circ(q[0], q[1], r * .32); fill('#fff6c8'); } d.restore(); g = o; sfx('pop'); return; }
    this.snap(t === 'erase' ? 'both' : t === 'pen' ? 'ink' : 'paint'); this.nst++; this.pid = p.id; this.last = this.mid = q; this.mark(q); this.dab(q, q, q);
  }
  width() { if (this.phase === 'step') return this.young ? 2.1 : 1.7; return { pen: [1.1, 1.8, 3], brush: [3.5, 6.5, 11], erase: [4, 8, 14] }[this.tool][this.size]; }
  dab(a, b, c) { // 부드러운 선: 가운데 점들을 잇는다
    const t = this.phase === 'step' ? 'pen' : this.tool, list = t === 'erase' ? [this.paint, this.ink, this.mine] : [t === 'pen' ? this.ink : this.paint]; for (const cvs of list) { const d = cvs.getContext('2d'); d.globalCompositeOperation = t === 'erase' ? 'destination-out' : 'source-over'; d.strokeStyle = this.phase === 'step' ? INK : this.col; d.lineWidth = this.width() * K; d.lineCap = d.lineJoin = 'round'; d.beginPath(); d.moveTo(a[0] * K, a[1] * K); if (a === c) d.lineTo(a[0] * K + .01, a[1] * K); else d.quadraticCurveTo(b[0] * K, b[1] * K, c[0] * K, c[1] * K); d.stroke(); d.globalCompositeOperation = 'source-over'; }
  }
  move(p) { if (p.id !== this.pid) return; const q = this.at(p), l = this.last; if (Math.hypot(q[0] - l[0], q[1] - l[1]) < .25) return; const m = [(q[0] + l[0]) / 2, (q[1] + l[1]) / 2]; this.dab(this.mid, l, m); const n = Math.ceil(Math.hypot(q[0] - l[0], q[1] - l[1]) / 2); for (let i = 1; i <= n; i++) this.mark([lerp(l[0], q[0], i / n), lerp(l[1], q[1], i / n)]); this.mid = m; this.last = q; }
  up(p) { if (p.id !== this.pid) return; this.pid = null; if (this.mid !== this.last) this.dab(this.mid, this.last, this.last.slice()); if (this.phase === 'step' && !this.okd && this.cov() > .7) { this.okd = true; sfx('good'); this.joy(); this.cap = pick(['잘 그렸어!', '와, 멋진 선이야!', '바로 그거야!', '쓱싹쓱싹, 최고!']); const a = this.px; party(10, a.x + a.s / 2, a.y + a.s / 2); } }
  joy() { this.moodT = 1; }
  mark(q) { if (this.phase !== 'step') return; const r = this.young ? 6.5 : 5; for (const p of this.pts) if (!p[2] && Math.hypot(p[0] - q[0], p[1] - q[1]) < r) p[2] = this.nst; }
  wall() { const a = mkCanvas(Z, Z), c = a.getContext('2d', { willReadFrequently: true }); c.drawImage(this.ink, 0, 0); c.drawImage(this.mine, 0, 0); if (!this.free) c.drawImage(this.clean(), 0, 0); return alphaOf(c, Z, Z); }
  clean() { if (!this.cl) { this.cl = mkCanvas(Z, Z); inkLines(this.cl.getContext('2d'), allLines(this.L), K, INK, 1.5); } return this.cl; }
  pour(q) { const d = this.paint.getContext('2d'), im = d.getImageData(0, 0, Z, Z), n = flood(this.wall(), Z, Z, q[0] * K, q[1] * K, im.data, rgbOf(this.col), 4); if (n) { d.putImageData(im, 0, 0); sfx('pop'); } else this.hist.pop(); }
  compose(z) { const a = mkCanvas(z, z), c = a.getContext('2d'); c.fillStyle = '#fffdf8'; c.fillRect(0, 0, z, z); c.drawImage(this.paint, 0, 0, z, z); c.drawImage(this.tidy ? this.clean() : this.mine, 0, 0, z, z); c.drawImage(this.ink, 0, 0, z, z); return a; }
  finish() {
    let img = null; if (this.mode !== 'paper') { img = this.compose(480); if (this.dirty) { try { Store.addArt({ id: Date.now(), w: Store.who, t: this.L ? this.L.t : '자유 그림', img: img.toDataURL('image/jpeg', .82) }); } catch (e) { } } } else if (this.L) img = (() => { const a = mkCanvas(480, 480), c = a.getContext('2d'); c.fillStyle = '#fffdf8'; c.fillRect(0, 0, 480, 480); c.drawImage(thumb(this.L, 480), 0, 0); return a; })();
    if (this.L && !this.o.solo) Store.done('d', this.L.id, 3); if (!this.L) { go(new Gallery()); return; } go(new Finish(3, this.L, 'd', { img, solo: this.o.solo ? null : () => go(new DrawLesson(this.L, { solo: 1 })) }));
  }
  quit() { if (this.dirty || this.phase === 'step') go(new Ask(this.free ? '그림을 그만 그릴까?' : '그만하고 나갈까?', '나갈래', () => go(this.L ? new LessonMap('d') : new Home()), this)); else go(this.L ? new LessonMap('d') : new Home()); }
  update(d) { if (this.moodT > 0) this.moodT -= d; if (this.phase === 'step' && this.demo < 9) this.demo += d; }
  draw() {
    g.drawImage(roomBg('d'), 0, 0, W, H); const tb = this.tb, b = tb * .8, pad = (tb - b) / 2 + 4, a = this.px;
    btn('close', pad, pad, b, b, { ic: 'x', fn: () => this.quit() }); btn('say', W - pad - b, pad, b, b, { ic: 'say', c: C.butter, fn: () => { this.demo = 0; say(this.cap); if (this.phase === 'step') this.tell(this.L.steps[this.i][0]); } });
    if (!this.free) { const n = this.L.steps.length + 1, k = this.phase === 'choose' ? -1 : this.phase === 'deco' ? n - 1 : this.i, x0 = pad * 2 + b, w = W - b * 2 - pad * 4; for (let i = 0; i < n; i++) { rr(x0 + w * i / n + 2.5, tb / 2 - 1, w / n - 5, 10, 5); fill(i < k ? C.mint : i === k ? C.gold : '#fff'); } } else txt(this.L ? this.L.t : '자유 그림', W / 2, tb / 2 + 2, 22 * U);
    const A = this.capA, fh = A.h; fox(A.x + fh * .4, A.y + fh - 1, fh * .95, { tip: this.phase === 'deco' && this.col !== '#ffffff' ? this.col : C.skyD, mood: this.moodT > 0 ? 'joy' : '', talk: talking && Store.set.voice, hop: this.moodT > 0 });
    const bx = A.x + fh * .95, bw = A.w - fh * .95; rr(bx, A.y + 3, bw, A.h - 6, 18); fill('#fff'); poly([[bx + 4, A.y + fh * .5 - 9], [bx - 10, A.y + fh * .52], [bx + 4, A.y + fh * .5 + 9]], 1); fill('#fff'); txt(this.cap, bx + bw / 2, A.y + A.h / 2, 20 * Math.min(U, 1.3), { max: bw - 20, rows: 3, lh: 1.22 });
    // 종이
    rr(a.x + 3, a.y + 5, a.s, a.s, 12); fill('rgba(61,38,69,.18)'); rr(a.x, a.y, a.s, a.s, 12); fill('#fffdf8'); g.save(); rr(a.x, a.y, a.s, a.s, 12); g.clip(); const k = a.s / 100;
    if (this.phase === 'choose') g.drawImage(thumb(this.L, 760), a.x, a.y, a.s, a.s);
    else if (this.mode === 'paper') { if (this.phase === 'deco') g.drawImage(thumb(this.L, 760), a.x, a.y, a.s, a.s); else { g.translate(a.x, a.y); for (let j = 0; j < this.i; j++) inkLines(g, stepLines(this.L.steps[j]), k, INK, 1.5); this.demoDraw(k, C.rose, true); } }
    else { g.drawImage(this.paint, a.x, a.y, a.s, a.s); g.drawImage(this.tidy ? this.clean() : this.mine, a.x, a.y, a.s, a.s); g.drawImage(this.ink, a.x, a.y, a.s, a.s); if (this.phase === 'step') { g.translate(a.x, a.y); if (!this.okd) this.guide(k); this.demoDraw(k, '#5bb8dd'); } }
    g.restore(); if (this.o.solo) { const r = a.s * .24; rr(a.x + a.s - r - 6, a.y + 6, r, r, 10); fill('#fff'); g.drawImage(thumb(this.L), a.x + a.s - r - 3, a.y + 9, r - 6, r - 6); rr(a.x + a.s - r - 6, a.y + 6, r, r, 10); stroke(C.skyD, 2.5); }
    this[this.phase + 'Ui'](this.ctl);
  }
  // 따라 그릴 점선과 시작점
  guide(k) { g.save(); g.setLineDash([k * 2.2, k * 2.2]); g.lineCap = 'round'; for (const q of this.lines) { g.beginPath(); q.L.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0] * k, p[1] * k)); if (q.f) { g.setLineDash([]); g.fillStyle = 'rgba(91,184,221,.55)'; g.fill(); } g.strokeStyle = '#8fd0ea'; g.lineWidth = k * 1.5; g.stroke(); g.setLineDash([k * 2.2, k * 2.2]); } g.restore(); const r = calm() ? 2 : 2 + Math.sin(T * 5) * .5; this.lines.forEach(q => { if (q.f) return; const p = q.L[0]; circ(p[0] * k, p[1] * k, r * k); g.globalAlpha = .85; fill(C.mint); g.globalAlpha = 1; }); }
  // 연필이 먼저 보여 준다
  demoDraw(k, c, keep) {
    const ls = this.lines, len = ls.map(q => Math.max(6, q.L.length)), tot = len.reduce((x, y) => x + y, 0), dur = clamp(tot / 46, 1.1, 5), t = clamp(this.demo / dur, 0, 1), show = this.demo < dur + .25; if (!show && !keep) return; let left = t * tot; for (let i = 0; i < ls.length; i++) { const u = clamp(left / len[i], 0, 1); left -= len[i]; if (u <= 0) break; inkLines(g, [ls[i]], k, c, 1.8, u); if (u < 1 || (i === ls.length - 1 && show)) { const p = ls[i].L[clamp(Math.round(ls[i].L.length * u) - 1, 0, ls[i].L.length - 1)]; g.save(); g.translate(p[0] * k, p[1] * k); g.rotate(.6); pencil(0, 0, k * 24, C.gold); g.restore(); } }
  }
  chooseUi(c) { const h = Math.min((c.h - 14) / 2, 92 * U), w = Math.min(c.w, 420), x = c.x + (c.w - w) / 2, y = c.y + (c.h - h * 2 - 14) / 2; btn('screen', x, y, w, h, { ic: 'phone', t: '화면에 그릴래', z: h * .3, c: C.gold, pulse: 1, fn: () => this.begin('screen') }); btn('paper', x, y + h + 14, w, h, { ic: 'paper', t: '종이에 그릴래', z: h * .3, c: '#fff', fn: () => this.begin('paper') }); }
  stepUi(c) {
    const pap = this.mode === 'paper', h = Math.min(c.h * (c.h > 190 ? .42 : .46), 78 * U), y = c.y + Math.max(0, (c.h - h * 2 - 14) / 2), s = h, gp = 12, items = pap ? [['demo', 'redo', () => { this.demo = 0; }]] : [['demo', 'pen', () => { this.demo = 0; }], ['undo', 'undo', () => this.undo()]]; if (this.i > 0 && pap) items.unshift(['prev', 'back', () => { this.i -= 2; this.nextStep(); }]); const w = Math.min(s * 1.5, (c.w - gp) / 2), x0 = c.x + c.w / 2 - (w * items.length + gp * (items.length - 1)) / 2;
    items.forEach((q, i) => btn(q[0], x0 + i * (w + gp), y, w, s, { ic: q[1], r: 20, off: q[0] === 'undo' && !this.nst, fn: q[2] })); const nw = Math.min(c.w, 340), last = this.i === this.L.steps.length - 1; btn('next', c.x + (c.w - nw) / 2, y + s + 14, nw, h, { ic: last ? 'brush' : 'next', t: pap ? '그렸어!' : this.okd ? (last ? '꾸미러 가기' : '다음') : '다음', c: this.okd || pap ? C.mint : '#fff', ink: this.okd || pap ? '#fff' : C.ink, pulse: this.okd, fn: () => this.nextStep() });
  }
  decoUi(c) {
    if (this.mode === 'paper') { const h = Math.min(c.h * .44, 84 * U), w = Math.min(c.w, 340); btn('done', c.x + (c.w - w) / 2, c.y + (c.h - h) / 2, w, h, { ic: 'check', t: '다 그렸어!', c: C.mint, ink: '#fff', pulse: 1, fn: () => this.finish() }); return; }
    const tools = [['pen', 'pen'], ['brush', 'brush'], ['bucket', 'bucket'], ['stamp', 'star'], ['erase', 'eraser'], ['undo', 'undo']], n = tools.length, gp = 6, rows = 4, rh = Math.min((c.h - gp * (rows - 1) - 6) / rows, 66 * U), tw1 = (c.w - gp * (n - 1)) / n, tb2 = Math.min(tw1, rh * 1.5), x0 = c.x + (c.w - tb2 * n - gp * (n - 1)) / 2; let y = c.y + Math.max(0, (c.h - rh * rows - gp * (rows - 1)) / 2);
    tools.forEach((t, i) => btn('t' + t[0], x0 + i * (tb2 + gp), y, tb2, rh, { ic: t[1], r: 14, ink: t[1] === 'star' ? C.gold : C.ink, is: rh * .62, c: this.tool === t[0] ? C.butter : '#fff', ring: this.tool === t[0] ? C.ink : 0, off: t[0] === 'undo' && !this.hist.length, fn: () => { if (t[0] === 'undo') return this.undo(); if (t[0] === 'pen' && this.tool !== 'pen') { this.keep = this.col; this.col = INK; } else if (this.tool === 'pen' && t[0] !== 'erase' && this.col === INK) this.col = this.keep || '#ff8fab'; this.tool = t[0]; } })); y += rh + gp;
    const m = 7, cw = Math.min((c.w - gp * (m - 1)) / m, rh * 1.6), cx = c.x + (c.w - cw * m - gp * (m - 1)) / 2; INKS.forEach((q, i) => { const x = cx + (i % m) * (cw + gp), yy = y + Math.floor(i / m) * (rh + gp), on = this.col === q, r = Math.min(cw, rh) * (on ? .5 : .42); circ(x + cw / 2, yy + rh / 2, r); fill(q); stroke(on ? C.ink : q === '#ffffff' ? '#cfc3d3' : shade(q, -.15), on ? 4 : 2); hit('c' + i, x, yy, cw, rh, () => { this.col = q; if (this.tool === 'erase') this.tool = 'brush'; }); }); y += (rh + gp) * 2;
    const sw = Math.min(rh * 1.1, c.w * .13), dn = Math.min(c.w * .5, 200); let x = c.x; if (this.tool !== 'bucket') [0, 1, 2].forEach(i => { btn('z' + i, x + i * (sw + 5), y, sw, rh, { r: 12, c: this.size === i ? C.butter : '#fff', ring: this.size === i ? C.ink : 0, fn: () => { this.size = i; }, draw: (w, h) => { circ(w / 2, h / 2, h * [.09, .16, .26][i]); fill(this.tool === 'erase' ? '#b9a9bd' : this.col === '#ffffff' ? '#ddd' : this.col); } }); }); else if (!this.free) btn('tidy', x, y, sw * 3 + 10, rh, { r: 14, t: this.tidy ? '내 선만' : '깔끔한 선', z: rh * .32, c: this.tidy ? C.mintL : '#fff', fn: () => { this.tidy = !this.tidy; } });
    btn('done', c.x + c.w - dn, y, dn, rh, { ic: 'check', t: '완성!', z: Math.min(rh * .38, dn * .17), is: Math.min(rh * .5, dn * .24), c: C.mint, ink: '#fff', fn: () => this.finish() });
  }
}

class Gallery {
  constructor(back) { this.b = back; this.y = 0; this.v = 0; this.im = {}; this.big = null; }
  enter() { this.list = Store.art; if (!this.list.length) say('아직 그림이 없어. 그림을 그리면 여기에 걸려!'); if (window.claude && claude.use) claude.use('downloads').then(d => { this.dl = d; }, () => { }); }
  img(a) { let i = this.im[a.id]; if (!i) { i = this.im[a.id] = new Image(); i.src = a.img; } return i.complete !== false && i.width ? i : null; }
  down(p) { if (this.big) return; this.d = { y: p.y, s: this.y }; this.ly = p.y; this.v = 0; } move(p) { if (this.d) { this.y = this.d.s - (p.y - this.d.y); this.v = (this.ly - p.y) / Math.max(dt, .008); this.ly = p.y; } } up() { this.d = null; }
  save(a) { const bin = atob(a.img.split(',')[1]), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); const blob = new Blob([u], { type: 'image/jpeg' }), name = '딩동쓱싹_' + a.t.replace(/\s/g, '') + '.jpg'; if (this.dl) { this.dl.save({ filename: name, data: blob }).catch(() => { }); return; } const e = document.createElement('a'); e.href = URL.createObjectURL(blob); e.download = name; e.click(); setTimeout(() => URL.revokeObjectURL(e.href), 4000); }
  draw() {
    g.fillStyle = '#f6e3c8'; g.fillRect(0, 0, W, H); const s = 46 * Math.min(U, 1.3), hh = s + 24, L = this.list;
    if (this.big) { const a = this.big, z = Math.min(W - 48, H - hh - s - 70), x = (W - z) / 2, y = hh + 10, im = this.img(a); rr(x - 10, y - 10, z + 20, z + 20, 8); fill('#a9694a'); rr(x - 3, y - 3, z + 6, z + 6, 3); fill('#fff'); if (im) g.drawImage(im, x, y, z, z); txt(a.t, W / 2, hh / 2, 23 * U); btn('back', 12, 10, s, s, { ic: 'back', fn: () => { this.big = null; } }); const by = y + z + 28, can = this.dl || !(window.claude && claude.use); btn('del', W / 2 - s * (can ? 1.9 : .75), by, s * 1.5, s, { ic: 'trash', fn: () => go(new Ask('이 그림을 지울까?', '지울래', () => { Store.art = Store.art.filter(q => q !== a); Store.saveArt(); go(new Gallery(this.b)); }, this)) }); if (can) btn('dl', W / 2 + s * .4, by, s * 1.5, s, { ic: 'save', c: C.mintL, fn: () => this.save(a) }); return; }
    hit('scroll', 0, 0, W, H, null, { scroll: 1, quiet: 1 }); const n = W > 900 ? 5 : W > 620 ? 4 : W > 430 ? 3 : 2, gp = 22, z = (Math.min(W, 1100) - gp * (n + 1)) / n, x0 = (W - z * n - gp * (n - 1)) / 2, rh = z + 50 * U, len = hh + 20 + Math.ceil((L.length + 1) / n) * rh; if (!this.d) { this.y += this.v * dt; this.v *= Math.pow(.02, dt); } this.y = clamp(this.y, 0, Math.max(0, len - H));
    for (let i = 0; i <= L.length; i++) { const x = x0 + (i % n) * (z + gp), y = hh + 20 + Math.floor(i / n) * rh - this.y; if (y < -rh || y > H) continue; if (!i) { btn('new', x, y, z, z, { scroll: 1, r: 18, c: '#fffdf8', fn: () => go(new DrawLesson(null)), draw: (w, h) => { icon('brush', w / 2, h * .42, h * .42, C.ink); txt('새 그림', w / 2, h * .8, h * .13); } }); continue; } const a = L[i - 1], im = this.img(a); rr(x - 5, y - 5, z + 10, z + 10, 6); fill('#a9694a'); rr(x, y, z, z, 2); fill('#fff'); if (im) g.drawImage(im, x, y, z, z); txt(a.t, x + z / 2, y + z + 22 * U, 15 * U, { max: z, rows: 1 }); if (y > hh - z * .5) hit('a' + i, x, y, z, z, () => { this.big = a; }, { scroll: 1 }); }
    g.fillStyle = '#eccfa6'; g.fillRect(0, 0, W, hh); hit('head', 0, 0, W, hh, null, { quiet: 1 }); btn('back', 12, 10, s, s, { ic: 'back', fn: () => go(this.b ? this.b() : new Home()) }); txt('내 그림 전시관', W / 2, hh / 2, 23 * U);
  }
}
