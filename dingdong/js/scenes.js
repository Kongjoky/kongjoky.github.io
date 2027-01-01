'use strict';
// 첫 화면, 집, 레슨 길, 마침, 그림첩, 노래책, 자유 연주, 어른 화면
const COURSE = { a: { t: '만 6세', s: '처음 만나는 피아노와 그림' }, b: { t: '만 8세', s: '악보를 읽고 더 멋지게' } };
const lid = (who, i) => who + (i + 1);
for (const w of ['a', 'b']) PIANO[w].forEach((l, i) => { l.id = lid(w, i); l.n = i; });
const LIST = kind => (kind === 'p' ? PIANO : DRAW)[Store.who];
// 둘째 단계(13주, 24번째)의 첫 레슨은 언제나 열려 있다
const STAGE = 24, WEEKS = 24;
const isOpen = (kind, i) => Store.set.open || i === 0 || i === STAGE || !!Store.stars(kind, LIST(kind)[i - 1].id) || !!Store.stars(kind, LIST(kind)[i].id);
// 오늘 할 것: 한 주에 피아노, 그림, 피아노, 그림 순서
function nextUp(from) { const N = WEEKS * 2, s = from != null ? from : Store.set['go2' + Store.who] ? STAGE : 0; for (let j = 0; j < N; j++) { const i = (s + j) % N; for (const k of ['p', 'd']) if (!Store.stars(k, LIST(k)[i].id)) return { k, i, L: LIST(k)[i] }; } return null; }
function openLesson(k, i) { go(k === 'p' ? new PianoLesson(LIST('p')[i]) : new DrawLesson(LIST('d')[i])); }

class Title {
  enter() { this.t0 = T; }
  draw() {
    const land = W > H, m = Math.min(W, H), hy = H * (land ? .5 : .4); g.drawImage(cached('title', W, H, (w, h) => world(w, h, hy)), 0, 0, W, H);
    const L = ['딩', '동', '쓱', '싹'], z = land ? Math.min(H * .2, W * .12) : Math.min(W * .22, H * .13), cx = land ? W * .3 : W / 2, y = land ? H * .22 : H * .15;
    L.forEach((c, i) => { const b = calm() ? 0 : Math.sin(T * 2.2 + i * .7) * z * .04; g.save(); g.translate(cx + (i - 1.5) * z * .98, y + b); g.rotate([-.07, .05, -.04, .08][i]); txt(c, 0, z * .06, z * 1.12, { c: C.ink, line: C.ink, lw: z * .24 }); txt(c, 0, 0, z * 1.12, { c: ['#ff8fab', '#ffd34d', '#6fd0f0', '#8ee0a8'][i], line: '#fff', lw: z * .12 }); g.restore(); });
    const cw = land ? Math.min(W * .36, 380) : Math.min(W - 40, 460), ch = land ? Math.min(H * .32, 170) : Math.min(H * .14, 130), s = land ? H * .5 : Math.min(W * .48, H * .28), fy = land ? H * .95 : Math.min(H * .58, H - 24 - 40 * U - ch * 2 - 50); cat(cx - s * .48, fy, s, { mood: 'joy', arm: 'wave' }); fox(cx + s * .5, fy, s * .95, { arm: 'pen' });
    const x = land ? W * .8 - cw / 2 : (W - cw) / 2, y0 = land ? H * .5 - ch - 24 : H - 24 - 40 * U - ch * 2 - 18 - H * .015;
    ['a', 'b'].forEach((k, i) => btn('who' + k, x, y0 + i * (ch + 18), cw, ch, { c: i ? '#c4ebf7' : '#ffd0dc', r: 30, pulse: 0, fn: () => { Store.who = k; Store.save(); go(new Home(1)); }, draw: (w, h) => { const r = h * .34; circ(h * .56, h / 2, r); fill('#fff'); (i ? star(h * .56, h / 2, r * .72, C.gold, C.ink) : heart(h * .56, h / 2, r * .58, C.rose)); txt(COURSE[k].t, h * 1.1, h * .36, h * .3, { align: 'left' }); txt(COURSE[k].s, h * 1.1, h * .69, h * .165, { align: 'left', max: w - h * 1.2, rows: 1 }); } }));
    if (!land || H > 420) btn('parent', land ? x + cw / 2 - 62 : W / 2 - 62 * U, H - (land ? 48 : 12 + 38 * U), land ? 124 : 124 * U, land ? 40 : 38 * U, { t: '어른 화면', z: land ? 16 : 16 * U, c: '#fffdf8', fn: () => go(new Gate(this)) });
  }
}

class Home {
  constructor(hi) { this.hi = hi; }
  enter() { const n = nextUp(); this.n = n; if (this.hi) say('안녕! 오늘은 ' + (n ? (n.k === 'p' ? '피아노를 쳐 볼까?' : '그림을 그려 볼까?') : '뭐 하고 놀까?')); }
  draw() {
    const land = W > H, m = Math.min(W, H), hy = H * (land ? .42 : .34); g.drawImage(cached('home', W, H, (w, h) => world(w, h, hy)), 0, 0, W, H);
    const s = 46 * Math.min(U, 1.35), p = 12; btn('back', p, p, s, s, { ic: 'back', fn: () => go(new Title()) }); btn('parent', W - p - s, p, s, s, { ic: 'gear', fn: () => go(new Gate(this)) }); btn('voice', W - p * 2 - s * 2, p, s, s, { ic: Store.set.voice ? 'say' : 'mute', fn: () => { Store.set.voice = !Store.set.voice; Store.save(); hush(); if (Store.set.voice) say('목소리를 켰어!'); } });
    const stars = ['p', 'd'].reduce((a, k) => a + LIST(k).reduce((b, l) => b + Store.stars(k, l.id), 0), 0); rr(p * 2 + s, p + s * .1, s * 2, s * .8, s * .4); fill('#fff'); icon('star', p * 2 + s * 1.45, p + s / 2, s * .56, C.gold); txt(stars, p * 2 + s * 2.2, p + s * .52, s * .46);
    const n = this.n, bw = land ? Math.min(W * .46, 520) : Math.min(W - 32, 520), bh = land ? Math.min(H * .27, 170) : Math.min(H * .15, 140), bx = (W - bw) / 2, by = land ? H * .2 : H * .135;
    if (n) btn('today', bx, by, bw, bh, { c: C.gold, r: 34, pulse: 1, fn: () => openLesson(n.k, n.i), draw: (w, h) => { circ(h * .55, h / 2, h * .33); fill('#fff'); icon('next', h * .57, h / 2, h * .36, C.rose); txt('오늘 할 것', h * 1.02, h * .3, h * .17, { align: 'left', c: '#8a5a12' }); txt(n.L.t, h * 1.02, h * .62, h * .27, { align: 'left', max: w - h * 1.25, rows: 1 }); } });
    else btn('today', bx, by, bw, bh, { c: C.gold, r: 34, t: '모든 레슨을 마쳤어!', z: bh * .24, fn: () => party(60) });
    const q = land ? H * .36 : Math.min(H * .2, W * .4), fy = land ? H * .93 : H * .525; if (!land) { cat(W * .3, fy, q, { mood: talking ? 'joy' : '' }); fox(W * .72, fy, q * .95, {}); }
    const gw = land ? Math.min(W * .24, 260) : (Math.min(W - 32, 560) - 16) / 2, gh = land ? Math.min(H * .36, 210) : Math.min(H * .19, 210), gy = land ? H * .55 : H * .545, gx = land ? [W * .5 - gw - 10, W * .5 + 10] : [(W - gw * 2 - 16) / 2, (W - gw * 2 - 16) / 2 + gw + 16];
    if (land) { const z = Math.min(H < 480 ? H * .33 : H * .42, (W / 2 - gw - 20) * .9); cat(gx[0] - z * .5, H * .93, z, { mood: talking ? 'joy' : '' }); fox(gx[1] + gw + z * .48, H * .93, z * .95, {}); }
    [['p', '피아노', 'keys', '#ffd0dc'], ['d', '그림', 'pen', '#c4ebf7']].forEach((k, i) => { const done = LIST(k[0]).filter(l => Store.stars(k[0], l.id)).length; btn('map' + k[0], gx[i], gy, gw, gh, { c: k[3], r: 34, fn: () => go(new LessonMap(k[0])), draw: (w, h) => { icon(k[2], w / 2, h * .36, Math.min(w, h) * .5, C.ink); txt(k[1], w / 2, h * .74, h * .17); rr(w * .14, h * .88 - 5, w * .72, 9, 5); fill('rgba(61,38,69,.16)'); rr(w * .14, h * .88 - 5, Math.max(9, w * .72 * done / LIST(k[0]).length), 9, 5); if (done) fill(C.mint); } }); });
    const it = [['free', 'notes', '자유 연주', () => go(new FreePiano())], ['play5', 'dice', '5분 놀이', () => startReview()], ['paint', 'brush', '자유 그림', () => go(new DrawLesson(null))], ['art', 'pic', '내 그림', () => go(new Gallery())]], iy = land ? H * .93 - 0 : gy + gh + H * .03, iw = (Math.min(W - 24, 580)) / 4, ih = land ? 0 : Math.min(H - iy - 16, 120 * U, iw * 1.15);
    if (!land) it.forEach((k, i) => btn(k[0], (W - iw * 4) / 2 + iw * i + 5, iy, iw - 10, ih, { c: '#fffdf8', r: 22, col: 1, ic: k[1], is: ih * .42, t: k[2], z: Math.min(17 * U, iw * .2), fn: k[3] }));
    else { const w4 = Math.min(W * .115, 100 * U), h4 = Math.min(H * .2, 84 * U); it.forEach((k, i) => btn(k[0], i < 2 ? p + 0 : W - p - w4, H * .2 + (i % 2) * (h4 + 12), w4, h4, { c: '#fffdf8', r: 20, col: 1, ic: k[1], is: h4 * .42, t: k[2], z: Math.min(h4 * .19, w4 * .18), fn: k[3] })); }
  }
}

// 레슨 길: 아래로 끌어 내리며 본다
class LessonMap {
  constructor(k, at) { this.k = k; this.v = 0; this.y = null; this.at2 = at; }
  enter() { let i = LIST(this.k).findIndex(l => !Store.stars(this.k, l.id)); if (i < 0) i = LIST(this.k).length - 1; if (Store.set['go2' + Store.who] && i < STAGE) { const j = LIST(this.k).findIndex((l, q) => q >= STAGE && !Store.stars(this.k, l.id)); if (j > 0) i = j; } if (this.at2 != null) i = this.at2; this.cur = i; }
  resize() { const c = Math.min(W - 24, 640); this.cw = c; this.rh = 204 * U; this.top = 74 * Math.min(U, 1.25); this.len = this.top + this.rh * WEEKS + 90 + (this.gap = 86 * U); const want = this.wy(Math.floor(this.cur / 2)) - H * .3; this.y = clamp(want, 0, Math.max(0, this.len - H)); }
  wy(w) { return this.top + w * this.rh + (w >= STAGE / 2 ? this.gap : 0); }
  down(p) { this.d = { y: p.y, s: this.y }; this.v = 0; this.ly = p.y; }
  move(p) { if (this.d) { this.y = this.d.s - (p.y - this.d.y); this.v = (this.ly - p.y) / Math.max(dt, .008); this.ly = p.y; } }
  up() { this.d = null; }
  update(d) { if (!this.d) { this.y += this.v * d; this.v *= Math.pow(.02, d); } this.y = clamp(this.y, 0, Math.max(0, this.len - H)); }
  draw() {
    const p = this.k === 'p', X0 = (W - this.cw) / 2, L = LIST(this.k); g.drawImage(roomBg(this.k), 0, 0, W, H); hit('scroll', 0, 0, W, H, null, { scroll: 1, quiet: 1 });
    const node = i => { const w = Math.floor(i / 2), s = i % 2, flip = w % 2; return { x: X0 + this.cw * ((s ^ flip) ? .74 : .28), y: this.wy(w) + this.rh * (s ? .68 : .42) - this.y }; };
    const pts = L.map((_, i) => node(i)); g.beginPath(); pts.forEach((q, i) => { if (!i) g.moveTo(q.x, q.y); else { const a = pts[i - 1], my = (a.y + q.y) / 2; g.bezierCurveTo(a.x, my + (i % 2 ? 0 : this.rh * .08), q.x, my, q.x, q.y); } }); g.lineCap = 'round'; g.strokeStyle = p ? '#fff' : '#fff'; g.lineWidth = 26 * U; g.stroke(); g.setLineDash([2, 20 * U]); g.strokeStyle = p ? '#ff9db4' : '#7cc9e4'; g.lineWidth = 7 * U; g.stroke(); g.setLineDash([]);
    { const y = this.wy(STAGE / 2) - this.y - this.gap * .46, bw = Math.min(this.cw, 380 * U); if (y > -60 && y < H + 60) { rr(X0 + (this.cw - bw) / 2, y - 27 * U, bw, 54 * U, 27 * U); fill(C.gold); stroke(C.ink, 3); txt(p ? '둘째 단계, 더 많은 노래와 평가' : '둘째 단계, 빛과 그림자', W / 2, y + 1, 19 * U, { max: bw - 36, rows: 1 }); } }
    for (let w = 0; w < WEEKS; w++) { const y = this.wy(w) - this.y + 16 * U; if (y < -40 || y > H + 60) continue; const all = [0, 1].every(s => Store.stars(this.k, L[w * 2 + s].id)), x = X0 + (w % 2 ? this.cw * .8 : this.cw * .2); pill(W / 2, y, 84 * U, 30 * U, all ? C.mint : '#fffdf8', ''); txt(w + 1 + '주', W / 2, y + 1, 17 * U, { c: all ? '#fff' : C.ink }); }
    L.forEach((l, i) => { const q = pts[i]; if (q.y < -90 || q.y > H + 90) return; const st = Store.stars(this.k, l.id), op = isOpen(this.k, i), now = i === this.cur && op, r = Math.min(40 * U, this.cw * .115), R = now && !calm() ? r * (1.06 + Math.sin(T * 4) * .04) : r;
      if (now) { circ(q.x, q.y, R + 9); g.globalAlpha = .6; fill(C.gold); g.globalAlpha = 1; } circ(q.x, q.y + 5, R); fill('rgba(61,38,69,.22)'); circ(q.x, q.y, R); fill(!op ? '#efe6ee' : st ? (p ? '#ffe08a' : '#ffe08a') : '#fff'); stroke(op ? C.ink : '#cdbfd0', 3);
      if (p) { const c = op ? C.ink : '#cdbfd0'; if (l.ic === 'hand') hand(q.x, q.y + r * .1, r * 1.1, false, 0, false); else if (l.ic === 'clef') { g.save(); g.translate(q.x - r * .36, q.y + r * .3); g.scale(r * .00092, r * .00092); g.fillStyle = c; g.fill(glyph('G')); g.restore(); } else icon(l.ic, q.x, q.y, r * 1.05, l.ic === 'star' ? C.orange : c); } else if (l.steps) { const t = thumb(l); g.save(); circ(q.x, q.y, R - 3); g.clip(); g.globalAlpha = op ? 1 : .35; g.drawImage(t, q.x - r * .86, q.y - r * .86, r * 1.72, r * 1.72); g.restore(); } else icon('pen', q.x, q.y, r, C.ink);
      if (!op) { circ(q.x + r * .72, q.y + r * .6, r * .32); fill('#fff'); icon('lock', q.x + r * .72, q.y + r * .6, r * .36, '#a58fae'); } const ly = q.y + r + 15 * U; txt(l.t, q.x, ly, 15.5 * U, { max: this.cw * .46, rows: 2, top: 0, line: p ? '#ffdbe3' : '#c9ecf6', lw: 5, c: op ? C.ink : '#a08ea6', lh: 1.15 });
      if (st) for (let k = 0; k < 3; k++) star(q.x + (k - 1) * r * .5, q.y - r * .98 - (k === 1 ? r * .12 : 0), r * .24, k < st ? C.gold : '#fff', C.ink);
      if (q.y > this.top * .6) hit('n' + i, q.x - r - 8, q.y - r - 8, r * 2 + 16, r * 2 + 34 * U, () => { if (op) openLesson(this.k, i); else { sfx('oops'); say('앞의 레슨을 먼저 하면 열려!'); } }, { scroll: 1 }); });
    const s = 46 * Math.min(U, 1.3), hh = this.top - 8; g.fillStyle = p ? '#ffc4d2' : '#aee0f0'; g.fillRect(0, 0, W, hh); hit('head', 0, 0, W, hh, null, { quiet: 1 }); btn('back', 12, (hh - s) / 2 - 2, s, s, { ic: 'back', fn: () => go(new Home()) }); txt(p ? '피아노 길' : '그림 길', W / 2, hh / 2, 24 * U);
    if (p) btn('songs', W - 12 - s * 2.3, (hh - s) / 2 - 2, s * 2.3, s, { ic: 'notes', t: '노래책', z: 16 * Math.min(U, 1.3), c: C.butter, fn: () => go(new SongBook()) }); else btn('art', W - 12 - s * 2.3, (hh - s) / 2 - 2, s * 2.3, s, { ic: 'pic', t: '내 그림', z: 16 * Math.min(U, 1.3), c: C.butter, fn: () => go(new Gallery(() => new LessonMap('d'))) });
    const mid = this.wy(STAGE / 2) - H * .5, dn = this.y < mid, jw = 168 * U, jh = 46 * U; btn('jump', W - jw - 12, H - jh - 14, jw, jh, { r: jh / 2, c: C.butter, ic: dn ? 'down' : 'up', t: dn ? '둘째 단계' : '첫 단계', z: 17 * U, fn: () => { this.v = 0; this.y = clamp(dn ? this.wy(STAGE / 2) - this.top - this.gap : 0, 0, this.len - H); } });
  }
}

class Finish {
  constructor(st, L, k, extra) { this.st = st; this.L = L; this.k = k; this.x = extra || {}; }
  enter() { this.t0 = T; this.n = nextUp(this.L.n); sfx('fan'); party(60); if (this.L.concert) sfx('crowd'); say(this.k === 'd' ? pick(['세상에 하나뿐인 그림이야! 정말 멋져!', '우아, 네 그림이 정말 좋아!']) : this.st === 3 ? '별 세 개! 정말 잘했어!' : '끝까지 해냈구나! 정말 멋져!'); }
  draw() {
    g.drawImage(roomBg(this.L.concert && this.k === 'p' ? 's' : this.k), 0, 0, W, H); const land = W > H, t = T - this.t0, m = Math.min(W, H), dark = this.L.concert && this.k === 'p', cx = land ? W * .32 : W / 2, sr = Math.min(land ? W * .07 : W * .12, H * .09), sy = land ? H * .2 : H * .14;
    for (let i = 0; i < 3; i++) { const k = back((t - .25 - i * .28) * 2.6), x = cx + (i - 1) * sr * 2.15, y = sy - (i === 1 ? sr * .3 : 0); star(x, y, sr, dark ? 'rgba(255,255,255,.25)' : '#fff', dark ? 'rgba(255,255,255,.4)' : '#e4d2e0'); if (i < this.st && t > .25 + i * .28) star(x, y, sr * k, C.gold, C.ink); }
    if (this.x.img) { const z = land ? Math.min(H * .62, W * .44) : Math.min(W * .74, H * .44 - 52 * U), x = cx - z / 2, y = land ? H * .32 : H * .24; g.save(); g.translate(cx, y + z / 2); g.rotate(-.02); rr(-z / 2 - 10, -z / 2 - 10, z + 20, z + 20, 10); fill('#fff'); stroke('#d8c9dc', 2); g.drawImage(this.x.img, -z / 2, -z / 2, z, z); g.restore(); const q = z * .36; fox(cx + z * .5, y + z + q * .2, q, { mood: 'joy', hop: t < 3, arm: 'up' }); }
    else { const q = land ? H * .56 : Math.min(W * .55, H * .34); cat(cx - q * .32, land ? H * .92 : H * .58, q, { mood: 'joy', arm: 'up', hop: t < 4 }); fox(cx + q * .42, land ? H * .92 : H * .58, q * .86, { mood: 'joy', arm: 'up', hop: t < 4, ph: 1.1 }); }
    const bw = land ? Math.min(W * .34, 340) : Math.min(W - 48, 400), bh = clamp(H * .095, 50, 62 * U), x = land ? W * .8 - bw / 2 : (W - bw) / 2; let y = land ? H * .2 : H * .68; const gp = bh + clamp(H * .025, 10, 18), n = this.n;
    if (land) y = H / 2 - gp * 1.6; if (this.L.t) txt(this.L.t, land ? x + bw / 2 : W / 2, y - 24 * U, 21 * U, { c: dark ? '#fff' : C.ink, max: bw, rows: 1 });
    if (n) btn('more', x, y, bw, bh, { ic: n.k === 'p' ? 'keys' : 'pen', t: n.k === this.k ? '다음 레슨' : n.k === 'p' ? '이번엔 피아노!' : '이번엔 그림!', c: C.gold, pulse: 1, fn: () => openLesson(n.k, n.i) });
    btn('again', x, y + gp, (bw - 12) / 2, bh, { ic: 'redo', t: '또 하기', z: bh * .32, fn: () => go(this.k === 'p' ? new PianoLesson(this.L) : new DrawLesson(this.L)) }); btn('home', x + (bw + 12) / 2, y + gp, (bw - 12) / 2, bh, { ic: 'home', t: '그만', z: bh * .32, fn: () => go(new Home()) });
    if (this.x.solo) btn('solo', x, y + gp * 2, bw, bh, { ic: 'pen', t: '이제 혼자 그려 보기', z: bh * .33, c: C.mintL, fn: this.x.solo });
  }
}
class Ask {
  constructor(q, yes, fn, back) { this.q = q; this.yes = yes; this.fn = fn; this.b = back; }
  draw() { g.fillStyle = '#ffe3ea'; g.fillRect(0, 0, W, H); const s = Math.min(H * .34, W * .5, 300); cat(W / 2, H * .44, s, {}); txt(this.q, W / 2, H * .53, 26 * U, { max: W - 40 }); const bw = Math.min(W * .42, 240), bh = clamp(H * .12, 52, 80); btn('stay', W / 2 - bw - 8, H * .64, bw, bh, { t: '더 할래', c: C.mint, ink: '#fff', z: bh * .36, fn: () => { scene = this.b; trans = 1; hits = []; if (scene.resize) scene.resize(); if (scene.back) scene.back(); } }); btn('leave', W / 2 + 8, H * .64, bw, bh, { t: this.yes, z: bh * .36, fn: () => { const b = this.b; if (b.leave) b.leave(); this.fn(); } }); }
}

// 진짜 피아노 연결: 마이크, MIDI
class Connect {
  constructor(back, first) { this.b = back; this.first = first; this.msg = ''; this.heard = ''; this.cnt = 0; }
  enter() { if (this.first) say('어떤 피아노로 칠까? 진짜 피아노가 있으면 소리를 들려줘!'); }
  noteOn(m) { this.heard = nameOf(m); this.ht = T; this.hm = m; this.cnt++; if (this.cnt === 3) { sfx('good'); this.msg = '잘 들려! 이제 시작해 볼까?'; } }
  update() { for (const e of Mic.poll()) this.noteOn(e.top); }
  ret() { if (!Store.set.inst) Store.set.inst = 'touch'; Store.save(); const b = this.b; if (b instanceof PianoLesson) { scene = b; trans = 1; hits = []; hush(); if (this.first) b.enter(); else b.back(); if (b.resize) b.resize(); } else go(b); }
  set(k) { Store.set.inst = k; Store.save(); this.cnt = 0; }
  draw() {
    g.fillStyle = '#fff3e0'; g.fillRect(0, 0, W, H); const s = 48 * Math.min(U, 1.3), land = W > H && H < 520, cw = land ? Math.min(W * .5, 420) : Math.min(W - 32, 560), x = land ? 16 : (W - cw) / 2; btn('back', 12, 12, s, s, { ic: 'back', fn: () => this.ret() }); txt('어떤 피아노로 칠까?', W / 2, 12 + s / 2, 24 * U, { max: W - s * 3, rows: 1 });
    const rows = [['touch', 'keys', '화면 건반', '손가락으로 콕콕', !Mic.on && !Midi.on, () => { Mic.stop(); Midi.on = false; this.set('touch'); this.msg = '화면 건반으로 칠 수 있어!'; }], ['mic', 'mic', '진짜 피아노', '마이크로 듣고 평가해 줘요', Mic.on, async () => { this.msg = '마이크를 켜는 중이야.'; const ok = await Mic.start(); if (ok) this.set('mic'); this.msg = ok ? '피아노 가까이에 놓고 아무 음이나 세 번 쳐 봐!' : Mic.why === 'none' ? '마이크를 찾지 못했어요. 화면 건반으로 해 주세요.' : '이 화면에서는 마이크를 쓸 수 없어요. 크롬이나 사파리로 열고 허용을 눌러 주세요.'; }], ['midi', 'note', '전자 피아노 케이블', 'USB로 이어요', Midi.on, async () => { const ok = await Midi.start(); if (ok) this.set('midi'); this.msg = ok ? '이어졌어! 건반을 눌러 봐.' : Midi.why === 'plug' ? '케이블을 꽂고 한 번 더 눌러 주세요.' : '이 화면에서는 케이블 연결이 안 돼요. 마이크나 화면 건반으로 해 주세요.'; }]];
    const rh = clamp(H * (land ? .2 : .125), 56, 110), y0 = 12 + s + H * .03; rows.forEach((r, i) => btn('c' + r[0], x, y0 + i * (rh + 12), cw, rh, { c: r[4] ? C.mintL : '#fff', r: 24, ring: r[4] ? C.mint : 0, fn: r[5], draw: (w, h) => { icon(r[1], h * .6, h / 2, h * .5, C.ink); txt(r[2], h * 1.15, h * .36, Math.min(h * .27, 24 * U), { align: 'left', max: w - h * 1.7, rows: 1 }); txt(r[3], h * 1.15, h * .7, Math.min(h * .2, 17 * U), { align: 'left', c: '#8d7896', max: w - h * 1.7, rows: 1 }); if (r[4]) icon('check', w - h * .45, h / 2, h * .34, C.mint); } }));
    const A = land ? { x: x + cw + 16, y: y0, w: W - x - cw - 32, h: H - y0 - 12 } : { x, y: y0 + 3 * (rh + 12), w: cw, h: H - (y0 + 3 * (rh + 12)) - 12 }, bh = clamp(H * .09, 46, 66 * U), on = this.heard && T - this.ht < 1.4, mh = A.h - bh - 10, cx = A.x + A.w / 2;
    if (on && mh > 50) { const r = Math.min(mh * .4, 52 * U); circ(cx, A.y + mh * .48, r); fill(NC[pc(this.hm)]); txt(this.heard, cx, A.y + mh * .48, r * (this.heard.length > 1 ? .7 : 1.1), { c: '#fff' }); } else if (this.msg) txt(this.msg, cx, A.y + mh * .42, 18 * U, { max: A.w - 10, rows: 4 });
    if (Mic.on && mh > 60) { rr(cx - 80, A.y + mh - 12, 160, 10, 5); fill('#eedfcc'); rr(cx - 80, A.y + mh - 12, clamp(Math.sqrt(Mic.level) * 320, 8, 160), 10, 5); fill(C.mint); }
    const bw = Math.min(A.w, 300); btn('ok', cx - bw / 2, A.y + A.h - bh - 4, bw, bh, { ic: 'next', t: '이걸로 할래', c: C.gold, pulse: this.cnt > 2, z: bh * .36, fn: () => this.ret() });
  }
}

const KIND = [['', '전부'], ['k', '우리 노래'], ['w', '세계 노래'], ['c', '클래식'], ['x', '겨울 노래'], ['n', '새 노래']], starOf = (v, y) => v >= (y ? 78 : 84) ? 3 : v >= (y ? 50 : 58) ? 2 : v ? 1 : 0;
class SongBook {
  constructor(kind, y) { this.y = y || 0; this.v = 0; this.kind = kind || ''; }
  enter() { this.list = Object.keys(BOOK).filter(k => !this.kind || BOOK[k][1] === this.kind).sort((a, b) => BOOK[a][0] - BOOK[b][0]); }
  down(p) { this.d = { y: p.y, s: this.y }; this.ly = p.y; this.v = 0; } move(p) { if (this.d) { this.y = this.d.s - (p.y - this.d.y); this.v = (this.ly - p.y) / Math.max(dt, .008); this.ly = p.y; } } up() { this.d = null; }
  play(id) { const yg = Store.who === 'a', P = parseSong(id), lv = +BOOK[id][0], back = () => new SongBook(this.kind, this.y); go(new PianoLesson({ t: P.t, acts: [['song', id, { v: yg && lv === 1 ? 'bubble' : 'staff', names: 1, color: yg ? 1 : 0, menu: 1 }]] }, { back, onEnd: () => go(back()) })); }
  draw() {
    g.drawImage(roomBg('p'), 0, 0, W, H); hit('scroll', 0, 0, W, H, null, { scroll: 1, quiet: 1 }); const yg = Store.who === 'a', s = 46 * Math.min(U, 1.3), n = KIND.length, rows = W > 560 ? 1 : 2, th = 40 * Math.min(U, 1.2), h0 = s + 20, hh = h0 + rows * (th + 8) + 6, col = W > 1000 ? 3 : W > 640 ? 2 : 1, cw = Math.min((W - 24 - (col - 1) * 14) / col, 460), rh = 84 * Math.min(U, 1.25), x0 = (W - cw * col - (col - 1) * 14) / 2, len = Math.ceil(this.list.length / col) * rh + hh + 30; if (!this.d) { this.y += this.v * dt; this.v *= Math.pow(.02, dt); } this.y = clamp(this.y, 0, Math.max(0, len - H));
    this.list.forEach((id, i) => { const S = SONGS[id], lv = +BOOK[id][0], x = x0 + (i % col) * (cw + 14), y = hh + 10 + Math.floor(i / col) * rh - this.y; if (y < hh - rh || y > H) return; const st = starOf(Store.me.s[id], yg); btn('g' + i, x, y, cw, rh - 14, { scroll: 1, c: '#fffdf8', r: 22, fn: () => this.play(id), draw: (w, h) => { circ(h * .55, h / 2, h * .32); fill(NC[{ n: 9, k: 0, w: 5, c: 7, x: 4 }[BOOK[id][1]]]); icon('note', h * .55, h / 2, h * .38, '#fff'); const q = h * .17, rw = q * 6.8; txt(S.t, h * 1.08, h * .35, h * .29, { align: 'left', max: w - h * 1.2 - rw, rows: 1 }); txt(S.by, h * 1.08, h * .71, h * .18, { align: 'left', max: w - h * 1.2 - rw, rows: 1, c: '#9a86a2' }); for (let k = 0; k < 3; k++) star(w - 14 - q * .9 - (2 - k) * q * 2.1, h * .33, q, k < st ? C.gold : '#efe6f0', k < st ? C.ink : '#d6c8d8'); for (let k = 0; k < 5; k++) { circ(w - 14 - q * .6 - (4 - k) * q * 1.3, h * .72, q * .42); fill(k < lv ? C.rose : '#eaddec'); } } }); });
    g.fillStyle = '#ffc4d2'; g.fillRect(0, 0, W, hh); hit('head', 0, 0, W, hh, null, { quiet: 1 }); btn('back', 12, 10, s, s, { ic: 'back', fn: () => go(new LessonMap('p')) }); txt('노래책 ' + Object.keys(BOOK).length + '곡', W / 2, h0 / 2, 23 * U); const per = Math.ceil(n / rows), tw = Math.min((W - 24 - (per - 1) * 6) / per, 150 * U), tx = (W - tw * per - (per - 1) * 6) / 2; KIND.forEach((k, i) => btn('k' + (k[0] || 'all'), tx + (i % per) * (tw + 6), h0 + Math.floor(i / per) * (th + 8), tw, th, { r: th / 2, t: k[1], z: Math.min(th * .42, tw * .17), c: this.kind === k[0] ? C.gold : '#fffdf8', flat: 1, fn: () => { this.kind = k[0]; this.y = 0; this.enter(); } }));
  }
}

// 자유 연주: 녹음해서 다시 듣기
class FreePiano extends PianoLesson {
  constructor() { super({ t: '', acts: [['say', '', 'hello']] }, { plain: 1 }); this.oct = 60; this.rec = null; this.tape = []; this.fx = []; }
  enter() { this.act = { r: 1, draw() { }, note: m => { this.kb.light(m); if (this.rec) this.tape.push([T - this.rec, m]); const k = this.kb.key(m); if (k) this.fx.push({ x: k.x + k.w / 2, y: k.y - 20, m, t: T }); if (this.fx.length > 24) this.fx.shift(); } }; this.resize(); }
  resize() { const n = W > 900 ? 24 : W > 620 ? 16 : W > H ? 16 : 12; this.kb = new Kbd([this.oct, this.oct + n - (n === 16 ? 0 : n === 12 ? 0 : 0)], { names: 0 }); this.act.r = 1; const t = 70 * Math.min(U, 1.3); this.keyA = { x: 16, y: H * .42, w: W - 32, h: H * .58 - 20 }; if (W > H) this.keyA = { x: 16, y: t + H * .12, w: W - 32, h: H * .88 - t - 18 }; this.kb.place(this.keyA); }
  stopPlay() { (this.tm || []).forEach(clearTimeout); this.tm = null; }
  leave() { super.leave(); this.stopPlay(); }
  draw() {
    g.drawImage(roomBg('p'), 0, 0, W, H); const s = 48 * Math.min(U, 1.3), p = 12; for (const f of this.fx) { const k = (T - f.t) / 2; if (k > 1) continue; g.globalAlpha = 1 - k; icon('note', f.x + Math.sin(k * 8) * 12, f.y - k * H * .3, 34 * U, NC[pc(f.m)]); g.globalAlpha = 1; } this.kb.draw(null, Store.set.label ? 'all' : 'do'); hit('keys', 0, Math.min(...this.kb.keys.map(k => k.y)) - 14, W, H, null, { scroll: 1, quiet: 1 });
    btn('back', p, p, s, s, { ic: 'back', fn: () => go(new Home()) }); const bx = W - p - s; btn('hi', bx, p, s, s, { draw: (w, h) => bird(w / 2, h / 2, w * .62), off: this.oct >= 72, fn: () => { this.oct += 12; this.resize(); } }); btn('lo', bx - s - 8, p, s, s, { draw: (w, h) => bearPic(w / 2, h / 2, w * .6), off: this.oct <= 48, fn: () => { this.oct -= 12; this.resize(); } });
    txt('높게', bx + s / 2, p + s + 13, 13 * U); txt('낮게', bx - s / 2 - 8, p + s + 13, 13 * U); const y = W > H ? p : Math.max(p + s + 40, H * .2), cx = W > H ? W * .46 : W / 2, w = s * 1.55;
    btn('rec', cx - w * 1.6, y, w, s, { c: this.rec ? C.rose : '#fff', fn: () => { if (this.rec) this.rec = null; else { this.stopPlay(); this.tape = []; this.rec = T; } }, draw: (a, b) => { if (this.rec) { rr(a / 2 - b * .17, b / 2 - b * .17, b * .34, b * .34, 4); fill('#fff'); } else { circ(a / 2, b / 2, b * .22); fill(C.rose); } } });
    btn('play', cx - w * .5, y, w, s, { ic: 'say', c: C.butter, off: !this.tape.length || !!this.rec, fn: () => { this.stopPlay(); this.tm = this.tape.map(e => setTimeout(() => { playNote(e[1], .8, .6); this.kb.light(e[1]); }, e[0] * 1000)); } }); btn('name', cx + w * .6, y, w, s, { t: '도레미', z: s * .32, c: Store.set.label ? C.mintL : '#fff', fn: () => { Store.set.label = !Store.set.label; Store.save(); } });
    if (W <= H) { const top = Math.min(...this.kb.keys.map(k => k.y)) - 16, y1 = y + s + 50 * U, z = Math.min(top - y1, H * .3); if (z > 70) cat(W / 2, top, z, { mood: this.fx.length && T - this.fx[this.fx.length - 1].t < .6 ? 'joy' : '', arm: this.fx.length && T - this.fx[this.fx.length - 1].t < .6 ? 'up' : '', hop: this.fx.length && T - this.fx[this.fx.length - 1].t < .6 }); txt(this.rec ? '녹음 중이야! 네모를 누르면 끝나.' : this.tape.length ? '노란 단추를 누르면 다시 들려줄게.' : '빨간 동그라미를 누르면 네 연주를 기억할게.', W / 2, y + s + 28 * U, 16 * U, { max: W - 40 }); }
  }
  replay() { } back() { this.resize(); } down(p) { this.slide(p, 1); } update() { for (const e of Mic.poll()) this.noteOn(e.top, 'mic'); if (this.rec && T - this.rec > 60) this.rec = null; }
}
// 5분 놀이: 배운 것에서 자주 틀린 음을 골라 짧게 복습
function startReview() {
  const a = Store.who === 'a', L = LIST('p'); let n = L.filter(l => Store.stars('p', l.id)).length; const w = Math.floor(n / 2); const r = w < 4 ? [60, 64] : w < 9 || a ? [60, 67] : [60, 72], all = []; for (let m = r[0]; m <= r[1]; m++) if (!BLK(m)) all.push(m); const bad = Object.entries(Store.me.miss).sort((x, y) => y[1] - x[1]).map(x => 60 + +x[0]).filter(m => all.includes(m)).slice(0, 2), q = shuffle(bad.concat(bad, shuffle(all))).slice(0, 5); while (q.length < 5) q.push(pick(all)); const nb = q.filter((m, i) => m !== q[i - 1]);
  const ph = [3, 3, 4].map(k => { let i = Math.floor(Math.random() * all.length); return Array.from({ length: k }, () => { const m = all[i]; i = clamp(i + pick([-1, 1, 1, -1, 0]), 0, all.length - 1); return m; }); }), done = []; L.forEach(l => { if (Store.stars('p', l.id)) l.acts.forEach(x => { if (x[0] === 'song') done.push(x); }); });
  const acts = [['quiz', pick(w < 3 ? ['highlow', 'long'] : a ? ['dir', 'highlow', 'long'] : ['dir', 'step']), 3], (a && w < 9) || w < 1 ? ['find', r, nb, '이름을 듣고 찾아봐!'] : ['flash', r, nb, '무슨 음일까?', { names: a ? 1 : 0 }], ['echo', r, ph, '잘 듣고 따라 쳐 봐!']]; if (done.length) { const s = pick(done); acts.push(['song', s[1], Object.assign({}, s[2], { tempo: 0 })]); } Store.me.miss = Object.fromEntries(Object.entries(Store.me.miss).map(e => [e[0], Math.floor(e[1] / 2)]).filter(e => e[1]));
  go(new PianoLesson({ t: '5분 놀이', acts }, { back: () => new Home(), onEnd: () => { sfx('fan'); party(50); go(new Home()); say('5분 놀이 끝! 손가락이 똑똑해졌어!'); } }));
}

// 어른 화면 앞: 곱셈 문제로 아이가 우연히 들어가지 않게
class Gate {
  constructor(b) { this.b = b; this.x = 3 + Math.floor(Math.random() * 6); this.y = 6 + Math.floor(Math.random() * 4); const r = this.x * this.y; this.o = shuffle([r, r + this.x, r - this.y, r + 10]); }
  draw() { g.fillStyle = '#eef3f4'; g.fillRect(0, 0, W, H); const s = 48 * Math.min(U, 1.3); btn('back', 12, 12, s, s, { ic: 'back', fn: () => go(this.b) }); txt('어른만 들어갈 수 있어요', W / 2, H * .26, 20 * U, { max: W - 30 }); txt(this.x + ' × ' + this.y + ' = ?', W / 2, H * .38, 44 * U); const bw = Math.min((W - 60) / 2, 200), bh = clamp(H * .11, 50, 80); this.o.forEach((v, i) => btn('m' + i, W / 2 + (i % 2 ? 8 : -bw - 8), H * .52 + Math.floor(i / 2) * (bh + 16), bw, bh, { t: v, z: bh * .42, fn: () => { if (v === this.x * this.y) go(new Parent()); else go(new Gate(this.b)); } })); }
}
class Parent {
  constructor() { this.y = 0; this.tab = Store.who; this.v = 0; this.sure = 0; }
  down(p) { this.d = { y: p.y, s: this.y }; this.ly = p.y; this.v = 0; } move(p) { if (this.d) { this.y = this.d.s - (p.y - this.d.y); this.v = (this.ly - p.y) / Math.max(dt, .008); this.ly = p.y; } } up() { this.d = null; }
  draw() {
    g.fillStyle = '#f4f6f5'; g.fillRect(0, 0, W, H); hit('scroll', 0, 0, W, H, null, { scroll: 1, quiet: 1 }); const s = 46 * Math.min(U, 1.2), hh = s + 22, cw = Math.min(W - 32, 720), x = (W - cw) / 2, z = Math.min(16 * U, 19); if (!this.d) { this.y += this.v * dt; this.v *= Math.pow(.02, dt); } let y = hh + 18 - this.y;
    const para = (t, c, zz) => { y += txt(t, x, y, zz || z, { align: 'left', max: cw, rows: 40, top: 1, c: c || C.ink, lh: 1.5 }) + 10; }, headl = t => { y += 12; y += txt(t, x, y, z * 1.35, { align: 'left', top: 1 }) + 6; };
    const sw = (id, t, on, fn) => { btn(id, x, y, cw, 52, { scroll: 1, flat: 1, c: '#fff', r: 16, fn, draw: (w, h) => { txt(t, 16, h / 2, z, { align: 'left', max: w - 100, rows: 1 }); rr(w - 66, h / 2 - 14, 50, 28, 14); fill(on ? C.mint : '#d5d0d8'); circ(w - 66 + (on ? 36 : 14), h / 2, 11); fill('#fff'); } }); y += 62; };
    headl('이렇게 시작하세요'); para('1. 만 6세는 하루 10분, 만 8세는 하루 15분이면 충분해요. 첫 주는 옆에 앉아 같이 해 주세요.\n2. 첫 화면의 노란 단추 「오늘 할 것」만 누르면 순서대로 이어져요.\n3. 그림은 화면에 그려도 되고, 종이에 그려도 돼요. 시작할 때 아이가 골라요.\n4. 진짜 피아노로 칠 때는 기기를 피아노 가까이 두고 조용한 곳에서 쳐 주세요. 옆에서 말하면 그 소리를 음으로 잘못 들을 때가 있어요.\n5. 이미 기초를 아는 아이는 아래에서 둘째 단계부터 시작하게 할 수 있어요. 둘째 단계 그림에서는 명암을 배워요.');
    headl('설정'); sw('open', '모든 레슨 바로 열기', Store.set.open, () => { Store.set.open = !Store.set.open; Store.save(); }); sw('vo', '말로 읽어 주기', Store.set.voice, () => { Store.set.voice = !Store.set.voice; Store.save(); }); btn('conn', x, y, cw, 52, { scroll: 1, flat: 1, c: '#fff', r: 16, fn: () => go(new Connect(new Parent())), draw: (w, h) => { txt('진짜 피아노 연결하기', 16, h / 2, z, { align: 'left' }); icon('next', w - 34, h / 2, 20, C.ink); } }); y += 62;
    if (installer) { btn('inst', x, y, cw, 52, { scroll: 1, flat: 1, c: C.mintL, r: 16, t: '이 기기 홈 화면에 설치하기', z, fn: () => { const q = installer; installer = null; try { q.prompt(); } catch (e) { } } }); y += 62; }
    headl('진도와 커리큘럼'); const tw2 = (cw - 12) / 2; ['a', 'b'].forEach((k, i) => btn('tab' + k, x + i * (tw2 + 12), y, tw2, 46, { scroll: 1, t: COURSE[k].t, z, c: this.tab === k ? C.butter : '#fff', fn: () => { this.tab = k; } })); y += 62;
    const P = Store.prof[this.tab], k7 = Object.keys(P.days).slice(-7), tot = PIANO[this.tab].filter(l => P.p[l.id]).length + DRAW[this.tab].filter(l => P.d[l.id]).length; para('마친 레슨 ' + tot + '개 / ' + WEEKS * 4 + '개, 배운 날 ' + Object.keys(P.days).length + '일', '#5f5168'); const ms = Object.entries(P.miss).sort((a, b) => b[1] - a[1]).slice(0, 2).filter(e => e[1] > 2).map(e => SOL[e[0]]); if (ms.length) para('조금 더 연습하면 좋은 음: ' + ms.join(', '), '#5f5168');
    sw('go2', COURSE[this.tab].t + '는 둘째 단계(13주)부터', Store.set['go2' + this.tab], () => { const q = 'go2' + this.tab; Store.set[q] = !Store.set[q]; Store.save(); });
    const best = Object.entries(P.s || {}).filter(e => SONGS[e[0]]).sort((a, b) => b[1] - a[1]); if (best.length) para('평가 받은 노래 ' + best.length + '곡. ' + best.slice(0, 5).map(e => SONGS[e[0]].t + ' ' + e[1] + '점').join(', '), '#5f5168');
    for (let w = 0; w < WEEKS; w++) { const h = z * 7.6; if (y > hh - h && y < H) { rr(x, y, cw, h, 16); fill('#fff'); txt(w + 1 + '주', x + 16, y + z * 1.1, z * 1.1, { align: 'left', c: C.rose }); [['p', PIANO], ['d', DRAW]].forEach((q, j) => [0, 1].forEach(s2 => { const l = q[1][this.tab][w * 2 + s2], st = P[q[0]][l.id] || 0, yy = y + z * (2.5 + j * 2.4 + s2 * 1.2); txt(s2 ? '' : j ? '그림' : '피아노', x + 16, yy, z * .88, { align: 'left', c: '#9a86a2' }); txt(l.t, x + 16 + z * 3.6, yy, z * .95, { align: 'left', max: cw - z * 8.6, rows: 1 }); for (let n = 0; n < 3; n++) star(x + cw - 18 - (2 - n) * z * 1.15, yy, z * .46, n < st ? C.gold : '#e6e0e8'); })); } y += z * 7.6 + 12; }
    headl('저장과 안전'); para('광고, 바깥 링크, 회원 가입이 없어요. 아이 이름도 묻지 않아요. 진도와 그림은 이 기기에 저장돼요. Claude 안에서 열면 진도만 본인 계정에도 남아 다른 기기와 이어져요. 마이크 소리는 이 기기에서만 듣고 저장하거나 보내지 않아요.'); headl('음악과 글꼴'); para('노래는 보호 기간이 끝난 옛 곡이거나 이 앱을 위해 새로 지은 곡이에요. 퐁당퐁당, 고향의 봄, 낮에 나온 반달 같은 홍난파의 노래는 1930년대 악보집 조선동요백곡집의 가락을 옮겼어요. 피아노 소리, 그림, 캐릭터도 새로 만들었어요. 글꼴은 Jua, 음자리표는 Noto Music(SIL Open Font License)이에요.');
    btn('reset', x, y, cw, 50, { scroll: 1, flat: 1, c: this.sure ? C.rose : '#fff', ink: this.sure ? '#fff' : C.ink, r: 16, t: this.sure ? '한 번 더 누르면 ' + COURSE[this.tab].t + ' 진도가 지워져요' : COURSE[this.tab].t + ' 진도 처음으로', z, fn: () => { if (!this.sure) { this.sure = 1; return; } this.sure = 0; Store.prof[this.tab] = Object.assign(blank().a, { t: Date.now() }); Store.save(); } }); y += 80; const len = y + this.y; this.y = clamp(this.y, 0, Math.max(0, len - H));
    g.fillStyle = '#e3eae8'; g.fillRect(0, 0, W, hh); hit('head', 0, 0, W, hh, null, { quiet: 1 }); btn('back', 12, 9, s, s, { ic: 'back', fn: () => go(new Title()) }); txt('어른 화면', W / 2, hh / 2, 22 * U);
  }
}
