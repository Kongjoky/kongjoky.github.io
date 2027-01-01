'use strict';
// 첫 화면, 단계 고르기, 집, 레슨 마당, 마침, 노래책, 자유 연주, 어른 화면
const bar = (x, y, w, h, k, c) => { rr(x, y, w, h, h / 2); fill('rgba(45,43,69,.1)'); if (k > 0) { rr(x, y, Math.max(h, w * k), h, h / 2); fill(c || C.gold); } };
const starRow = (x, y, r, n, gp) => { for (let k = 0; k < 3; k++) star(x + (k - 1) * r * (gp || 2.2), y, r, k < n ? C.gold : 'rgba(45,43,69,.12)'); };

class Title {
  enter() { this.t0 = T; }
  draw() {
    const land = W > H, hy = H * (land ? .5 : .42); g.drawImage(cached('title', W, H, (w, h) => world(w, h, hy)), 0, 0, W, H); const cx = land ? W * .28 : W / 2, z = land ? Math.min(H * .17, W * .085) : Math.min(W * .17, H * .1), y = land ? H * .2 : H * .135;
    g.save(); g.shadowColor = 'rgba(24,22,54,.5)'; g.shadowBlur = z * .35 * DPR; g.shadowOffsetY = z * .05 * DPR; txt('딩동쓱싹', cx, y, z, { c: '#fff6e0', sf: 1 }); g.restore(); const ly = y + z * .78; g.fillStyle = 'rgba(255,240,205,.6)'; g.fillRect(cx - z * 1.7, ly, z * .75, 1); g.fillRect(cx + z * .95, ly, z * .75, 1); txt('피아노와 그림', cx, ly, z * .24, { c: '#fbe8c6' });
    const ph = land ? Math.min(H * .74, 430) : clamp(H * .29, 190, 300), pw = land ? Math.min(W * .4, 470) : Math.min(W - 28, 520), px = land ? W * .74 - pw / 2 : (W - pw) / 2, py = land ? H / 2 - ph / 2 : H - ph - 16 - 44 * Math.min(U, 1.3), fy = land ? H * .95 : py - 6, s = land ? Math.min(H * .5, W * .3) : Math.min(W * .5, (fy - ly) * .74); cat(cx - s * .36, fy, s, { mood: 'joy', arm: 'wave' }); fox(cx + s * .38, fy, s * .95, { arm: 'pen' });
    card(px, py, pw, ph, 20, 'rgba(255,253,248,.95)', { k: 1.6 }); const hz = Math.min(ph * .09, 21 * U); txt('누가 배울까?', px + pw / 2, py + ph * .12, hz, { sf: 1 }); const ks = WHO, two = land, cols = two ? 2 : 4, rows = two ? 2 : 1, cw = (pw - 20) / cols, ch = (ph * .82 - 8) / rows;
    ks.forEach((k, i) => { const x = px + 10 + (i % cols) * cw, yy = py + ph * .19 + Math.floor(i / cols) * ch, n = starsOf(Store.prof[k]); btn('who' + k, x, yy, cw, ch, { bare: 1, fn: () => { Store.who = k; Store.save(); go(Store.me.lp == null ? new LevelPick('p', 1) : Store.me.ld == null ? new LevelPick('d', 1) : new Home(1)); }, draw: (w, h) => { const r = Math.min(w * .43, h * .34); face(k, w / 2, h * .4, r); txt(KIDS[k], w / 2, h * .4 + r + h * .1, Math.min(h * .1, 17 * U, w * .2)); if (n) { icon('star', w / 2 - h * .07 - 4, h * .4 + r + h * .225, h * .075, C.gold); txt(n, w / 2 + h * .03, h * .4 + r + h * .23, Math.min(h * .08, 14 * U), { c: C.dim }); } else txt('새로 시작', w / 2, h * .4 + r + h * .225, Math.min(h * .075, 13 * U), { c: C.dim }); } }); });
    const bw = 116 * Math.min(U, 1.3), bh = 36 * Math.min(U, 1.3); btn('parent', land ? px + pw / 2 - bw / 2 : W / 2 - bw / 2, land ? Math.min(H - bh - 8, py + ph + 10) : H - bh - 12, bw, bh, { t: '어른 화면', z: 15 * Math.min(U, 1.3), c: 'rgba(255,253,248,.9)', fn: () => go(new Gate(this)) });
  }
}

// 피아노와 그림의 단계를 따로 고른다
class LevelPick {
  constructor(k, first, b) { this.k = k; this.first = first; this.b = b; }
  enter() { say(this.k === 'p' ? '피아노는 어디쯤이야? 너랑 비슷한 걸 골라 봐!' : '그림은 어디쯤이야? 너랑 비슷한 걸 골라 봐!'); }
  draw() {
    const p = this.k === 'p', land = W > H * 1.1; g.drawImage(roomBg(this.k), 0, 0, W, H); const s = 46 * Math.min(U, 1.3); btn('back', 12, 12, s, s, { ic: 'back', fn: () => go(this.b ? this.b() : this.first && !p ? new LevelPick('p', 1) : new Title()) });
    txt(p ? '피아노는 어디쯤이야?' : '그림은 어디쯤이야?', W / 2, 12 + s * .5, 23 * U, { sf: 1, max: W - s * 2.6, rows: 1 }); txt('언제든 바꿀 수 있어', W / 2, 12 + s * 1.12, 14 * U, { c: C.dim });
    const top = 12 + s * 1.5, n = 4, gp = 12, cw = land ? Math.min((W - 40 - gp * 3) / 4, 250) : Math.min(W - 28, 520), ch = land ? Math.min(H - top - 24, cw * 1.55) : Math.min((H - top - 20 - gp * 3) / 4, 150 * U), x0 = land ? (W - cw * 4 - gp * 3) / 2 : (W - cw) / 2, y0 = land ? top + (H - top - ch) / 2 - 8 : top + Math.max(0, (H - top - 14 - ch * 4 - gp * 3) / 2), cur = Store.me['l' + this.k];
    LV.forEach((L, i) => btn('lv' + i, x0 + (land ? i * (cw + gp) : 0), y0 + (land ? 0 : i * (ch + gp)), cw, ch, { r: 18, ring: cur === i ? C.gold : 0, fn: () => this.set(i), draw: (w, h) => {
      if (land) { rr(1, 1, w - 2, h * .5, 17); fill(L.bg); g.fillStyle = L.bg; g.fillRect(1, h * .3, w - 2, h * .21); plant(i, w / 2, h * .27, h * .4); txt(L.t, w / 2, h * .62, Math.min(h * .1, w * .15), { sf: 1, c: L.c }); txt(L.me[this.k], w / 2, h * .81, Math.min(h * .065, w * .083), { max: w - 20, rows: 2 }); }
      else { const q = h * 1.05; rr(1, 1, q, h - 2, 17); fill(L.bg); g.fillStyle = L.bg; g.fillRect(q * .5, 1, q * .5, h - 2); plant(i, q / 2, h / 2, h * .78); txt(L.t, q + 18, h * .34, Math.min(h * .25, 26 * U), { align: 'left', sf: 1, c: L.c }); txt(L.me[this.k], q + 18, h * .68, Math.min(h * .16, 16.5 * U), { align: 'left', max: w - q - 30, rows: 2 }); } } }));
  }
  set(i) { setLevel(this.k, i); if (this.first && this.k === 'p') return go(new LevelPick('d', 1)); if (this.first) return go(new Home(1)); go(new LessonMap(this.k)); }
}

class Home {
  constructor(hi) { this.hi = hi; }
  enter() { const n = this.n = nextUp(); if (this.hi) say('안녕! 오늘은 ' + (n ? (n.k === 'p' ? '피아노를 쳐 볼까?' : '그림을 그려 볼까?') : '뭐 하고 놀까?')); }
  draw() {
    const land = W > H, hy = H * (land ? .44 : .3); g.drawImage(cached('home', W, H, (w, h) => world(w, h, hy)), 0, 0, W, H); const s = 44 * Math.min(U, 1.35), p = 12;
    btn('back', p, p, s * 2.1, s, { c: 'rgba(255,253,248,.94)', fn: () => go(new Title()), draw: (w, h) => { face(Store.who, h * .5, h / 2, h * .42); icon('star', h * 1.24, h / 2, h * .36, C.gold); txt(starsOf(Store.me), h * 1.68, h * .52, h * .36); } });
    btn('parent', W - p - s, p, s, s, { ic: 'gear', fn: () => go(new Gate(this)) }); btn('voice', W - p * 1.8 - s * 2, p, s, s, { ic: Store.set.voice ? 'say' : 'mute', fn: () => { Store.set.voice = !Store.set.voice; Store.save(); hush(); if (Store.set.voice) say('목소리를 켰어!'); } });
    const n = this.n, top = p * 2 + s, M = 16, ih = clamp(H * (land ? .17 : .115), 58, 108), iy = H - ih - 14, mid = iy - top - 14;
    const hw = land ? Math.min(W * .36, 440) : Math.min(W - M * 2, 560), hh = land ? mid : clamp(mid * .34, 118, 210), hx = land ? M : (W - hw) / 2; btn('today', hx, top, hw, hh, { r: 20, pulse: 0, fn: () => n ? openLesson(n.k, n.L) : party(60), draw: (w, h) => this.hero(w, h, land) });
    const gy = land ? top : top + hh + 14, gh = land ? mid : mid - hh - 14, gx = land ? hx + hw + 14 : (W - hw) / 2, gw = land ? (W - gx - M - 14) / 2 : (hw - 14) / 2;
    ['p', 'd'].forEach((k, i) => btn('map' + k, gx + i * (gw + 14), gy, gw, gh, { r: 20, fn: () => go(new LessonMap(k)), draw: (w, h) => this.course(k, w, h) }));
    const it = [['free', 'notes', '자유 연주', () => go(new FreePiano())], ['play5', 'dice', '5분 놀이', () => startReview()], ['paint', 'brush', '자유 그림', () => go(new DrawLesson(null))], ['art', 'pic', '내 그림', () => go(new Gallery())]], tw1 = land ? W - M * 2 : hw, x0 = (W - tw1) / 2, iw = (tw1 - 30) / 4;
    it.forEach((k, i) => btn(k[0], x0 + i * (iw + 10), iy, iw, ih, { r: 16, col: 1, ic: k[1], is: ih * .38, t: k[2], z: Math.min(15.5 * U, iw * .19, ih * .2), c: 'rgba(255,253,248,.95)', fn: k[3] }));
  }
  // 오늘 할 것
  hero(w, h, tall) {
    const n = this.n; if (!n) { txt('모든 레슨을 마쳤어!', w / 2, h * .42, h * .15, { sf: 1 }); txt('좋아하는 레슨을 골라 또 해 보자', w / 2, h * .66, h * .09, { c: C.dim }); return; }
    const L = n.L, V = LV[L.lv], ph = tall ? h * .52 : h, pw = tall ? w : h * .98; g.save(); rr(1, 1, w - 2, h - 2, 19); g.clip(); g.fillStyle = V.bg; g.fillRect(0, 0, pw, ph); g.restore(); if (n.k === 'd') { const z = Math.min(pw, ph) * .9; g.drawImage(thumb(L, 300), (pw - z) / 2, (ph - z) / 2, z, z); } else g.drawImage(cached('hp' + tall, pw, ph, (a, b) => grandPiano(a * .5, b * .84, Math.min(a * .72, b * .78))), 0, 0, pw, ph);
    const x = tall ? 22 : pw + 16, bw = w - x - 14, y = tall ? ph : 0, q = tall ? h - ph : h, r = Math.min(q * .2, 30 * U); txt('오늘 할 것', x, y + q * .2, Math.min(q * .1, 15 * U), { align: 'left', c: '#9a6f22' }); txt(L.t, x, y + q * .45, Math.min(q * .17, 25 * U), { align: 'left', max: bw, rows: 2, sf: 1, lh: 1.18 }); txt(V.t + '\n' + UNIT[n.k][L.lv][Math.floor(L.n / 4)], x, y + q * .8, Math.min(q * .095, 14 * U), { align: 'left', c: C.dim, max: bw - r * 2.1, rows: 2, lh: 1.2 });
    circ(w - r - 14, y + q - r - 12, r * (calm() ? 1 : 1 + Math.sin(T * 3) * .03)); g.fillStyle = rad(w - r * 1.3 - 14, y + q - r * 1.4 - 12, r * 1.6, ['#ecc978', '#c9953a']); g.fill(); icon('next', w - r * .95 - 14, y + q - r - 12, r * .85, '#fff');
  }
  course(k, w, h) {
    const lv = levelOf(k), V = LV[lv], done = LIST(k).filter(l => Store.stars(k, l.id)).length, ph = h * .6; g.drawImage(cached('course' + k, w, ph, (a, b) => { rr(1, 1, a - 2, b + 30, 19); g.save(); g.clip(); g.fillStyle = k === 'p' ? lin(0, 0, 0, b, ['#e9d3cc', '#f3e4d8']) : lin(0, 0, 0, b, ['#cfdcd6', '#e8e8d8']); g.fillRect(0, 0, a, b); g.fillStyle = k === 'p' ? 'rgba(122,70,80,.16)' : 'rgba(60,90,80,.16)'; g.fillRect(0, b * .8, a, b * .2); g.restore(); const s = Math.min(b * .84, a * .78); wallDeco(k, a, b * .93 - s * 1.02); if (k === 'p') grandPiano(a * .6, b * .93, s * .82); else easel(a * .64, b * .93, s * .9); }), 0, 0, w, ph);
    const s = Math.min(ph * .8, w * .74); if (k === 'p') cat(w * .24, ph * .96, s, { mood: talking ? 'joy' : '' }); else fox(w * .27, ph * .96, s * .95, { arm: 'pen', flip: 1 }); g.fillStyle = C.white; g.fillRect(1, ph, w - 2, 1);
    const q = h - ph, z = Math.min(q * .22, w * .13); txt(k === 'p' ? '피아노' : '그림', 16, ph + q * .25, z, { align: 'left', sf: 1 }); const pz = q * .38; plant(lv, w - 14 - pz / 2, ph + q * .26, pz); txt(V.t, 16, ph + q * .56, z * .66, { align: 'left', c: V.c }); txt(done + ' / ' + PER, w - 14, ph + q * .57, z * .56, { align: 'right', c: C.dim }); bar(16, ph + q * .76, w - 32, Math.max(5, q * .06), done / PER, V.c);
  }
}

// 레슨 마당: 단계를 고르고, 네 레슨씩 여섯 마당
class LessonMap {
  constructor(k, lv) { this.k = k; this.lv = lv == null ? levelOf(k) : lv; this.v = 0; this.y = null; }
  resize() {
    const s = this.s = 44 * Math.min(U, 1.3); this.hh = s + 20; this.tabH = clamp(66 * U, 62, 96); this.top = this.hh + this.tabH + 10; const cw = this.cw = Math.min(W - 24, 900); this.cols = cw > 560 ? 4 : 2; this.tw = (cw - 12 * (this.cols - 1)) / this.cols; this.th = Math.min(this.tw * (this.k === 'd' ? 1.2 : .92), 250 * U); this.uh = 46 * U + Math.ceil(4 / this.cols) * (this.th + 12) + 10; this.len = this.top + this.uh * 6 + 30;
    if (this.y == null) { const l = after(this.k, this.lv), i = l ? l.n : -1; this.y = i > 3 ? this.uh * Math.floor(i / 4) : 0; } this.y = clamp(this.y, 0, Math.max(0, this.len - H));
  }
  down(p) { this.d = { y: p.y, s: this.y }; this.v = 0; this.ly = p.y; }
  move(p) { if (this.d) { this.y = this.d.s - (p.y - this.d.y); this.v = (this.ly - p.y) / Math.max(dt, .008); this.ly = p.y; } }
  up() { this.d = null; }
  draw() {
    const k = this.k, p = k === 'p', L = LIST(k, this.lv), V = LV[this.lv], x0 = (W - this.cw) / 2, s = this.s; if (!this.d) { this.y += this.v * dt; this.v *= Math.pow(.02, dt); } this.y = clamp(this.y, 0, Math.max(0, this.len - H)); g.drawImage(roomBg(k), 0, 0, W, H); hit('scroll', 0, 0, W, H, null, { scroll: 1, quiet: 1 }); let made = 0; const next = after(k, this.lv);
    for (let u = 0; u < 6; u++) { const y = this.top + u * this.uh - this.y; if (y > H || y + this.uh < this.top - 20) continue; txt(UNIT[k][this.lv][u], x0 + 4, y + 24 * U, 20 * U, { align: 'left', sf: 1 }); const tx = tw(UNIT[k][this.lv][u], 20 * U, 1); g.fillStyle = 'rgba(45,43,69,.16)'; g.fillRect(x0 + tx + 18, y + 24 * U, this.cw - tx - 22, 1);
      for (let j = 0; j < 4; j++) { const l = L[u * 4 + j], op = isOpen(k, l), st = Store.stars(k, l.id), x = x0 + (j % this.cols) * (this.tw + 12), ty = y + 46 * U + Math.floor(j / this.cols) * (this.th + 12); if (ty > H || ty + this.th < this.top - 20) continue;
        btn('n' + l.n, x, ty, this.tw, this.th, { scroll: 1, r: 14, ring: l === next ? C.gold : 0, c: op ? C.white : '#f1ece2', fn: () => { if (op) openLesson(k, l); else { sfx('oops'); say('앞의 레슨을 먼저 하면 열려!'); } }, draw: (w, h) => {
          const th = h * (p ? .58 : .7); if (!p) { const z = Math.min(w, th) * .98, key = '_t200'; if (l[key] || made < 1 || picSheet(l.lv).st < 2) { if (!l[key] && picSheet(l.lv).st === 2) made++; g.globalAlpha *= op ? 1 : .6; g.drawImage(thumb(l, 200), (w - z) / 2, (th - z) / 2 + 3, z, z); g.globalAlpha = 1; } } else { rr(7, 7, w - 14, th - 8, 9); fill(op ? V.bg : '#e7e1d6'); const q = Math.min(w, th) * .44; icon(l.ic, w / 2, th / 2 + 2, q, op ? V.c : '#a9a2b4'); txt(l.n + 1, 20, 21, Math.min(13 * U, h * .1), { c: op ? V.c : '#a9a2b4' }); }
          const q = h - th, z = Math.min(q * .3, 15.5 * U, w * .105); txt(l.t, w / 2, th + q * (st ? .33 : .46), z, { max: w - 14, rows: 2, lh: 1.16, c: op ? C.ink : '#8f899a' }); if (st) starRow(w / 2, th + q * .78, Math.min(q * .12, 8 * U), st); if (!op) { circ(w - 18, 18, 12); fill('#fffdf8'); icon('lock', w - 18, 18, 13, '#8f899a'); }
        } }); } }
    // 위쪽: 이름과 단계
    g.fillStyle = 'rgba(250,245,234,.97)'; g.fillRect(0, 0, W, this.top - 4); g.fillStyle = 'rgba(45,43,69,.1)'; g.fillRect(0, this.top - 4, W, 1); hit('head', 0, 0, W, this.top - 4, null, { quiet: 1 }); btn('back', 12, 10, s, s, { ic: 'back', fn: () => go(new Home()) }); txt(p ? '피아노' : '그림', W / 2, 10 + s / 2, 23 * U, { sf: 1 });
    const bw = s * 2.25; if (p) btn('songs', W - 12 - bw, 10, bw, s, { ic: 'notes', t: '노래책', z: 15 * Math.min(U, 1.3), fn: () => go(new SongBook()) }); else btn('art', W - 12 - bw, 10, bw, s, { ic: 'pic', t: '내 그림', z: 15 * Math.min(U, 1.3), fn: () => go(new Gallery(() => new LessonMap('d', this.lv))) });
    const gp = 8, lw = (this.cw - gp * 3) / 4; LV.forEach((q, i) => btn('lv' + i, x0 + i * (lw + gp), this.hh, lw, this.tabH, { r: 14, c: i === this.lv ? q.bg : C.white, ring: i === this.lv ? q.c : 0, flat: i !== this.lv, fn: () => { this.lv = i; this.y = null; this.resize(); setLevel(k, i); }, draw: (w, h) => { const big = w > h * 1.7; plant(i, big ? h * .5 : w / 2, big ? h / 2 : h * .34, h * (big ? .7 : .58)); txt(q.t, big ? h * .9 + (w - h * .95) / 2 : w / 2, big ? h * .42 : h * .8, Math.min(h * .22, w * .2), { c: q.c }); if (big) txt(LIST(k, i).filter(l => Store.stars(k, l.id)).length + ' / ' + PER, h * .9 + (w - h * .95) / 2, h * .7, Math.min(h * .17, w * .14), { c: C.dim }); } }));
  }
}

class Finish {
  constructor(st, L, k, extra) { this.st = st; this.L = L; this.k = k; this.x = extra || {}; }
  enter() {
    this.t0 = T; this.grow = this.L.lv < 3 && this.L.n === PER - 1 ? this.L.lv + 1 : null; if (this.grow != null) setLevel(this.k, this.grow); this.n = nextUp(this.k); sfx('fan'); party(this.grow != null ? 90 : 46); if (this.L.concert) sfx('crowd');
    say(this.grow != null ? LV[this.L.lv].t + ' 단계를 모두 마쳤어! 이제 ' + LV[this.grow].t + '이야!' : this.k === 'd' ? pick(['세상에 하나뿐인 그림이야! 정말 멋져!', '우아, 네 그림이 정말 좋아!']) : this.st === 3 ? '별 세 개! 정말 잘했어!' : '끝까지 해냈구나! 정말 멋져!');
  }
  draw() {
    const night = this.L.concert && this.k === 'p'; g.drawImage(roomBg(night ? 's' : this.k), 0, 0, W, H); const land = W > H, t = T - this.t0, cx = land ? W * .32 : W / 2, sr = Math.min(land ? W * .055 : W * .1, H * .07), sy = land ? H * .15 : H * .115, ink = night ? '#fff6e0' : C.ink;
    for (let i = 0; i < 3; i++) { const k = back((t - .25 - i * .28) * 2.6), x = cx + (i - 1) * sr * 2.3, y = sy - (i === 1 ? sr * .3 : 0); star(x, y, sr, night ? 'rgba(255,255,255,.18)' : 'rgba(45,43,69,.1)'); if (i < this.st && t > .25 + i * .28) star(x, y, sr * k, C.gold); }
    const by = land ? H * .94 : H * .6;
    if (this.grow != null) { const z = land ? H * .5 : Math.min(W * .62, H * .32), y = land ? H * .52 : H * .38, k = back((t - .6) * 1.6); circ(cx, y, z * .58); fill(LV[this.grow].bg); stroke('#c9a45a', 3); plant(this.grow, cx, y, z * .8 * k); txt(LV[this.grow].t, cx, y + z * .75, 30 * U, { sf: 1, c: night ? '#fff6e0' : LV[this.grow].c }); }
    else if (this.x.img) { const z = land ? Math.min(H * .62, W * .42) : Math.min(W * .74, H * .4), x = cx - z / 2, y = land ? H * .28 : H * .19; g.save(); g.translate(cx, y + z / 2); frameBox(-z / 2, -z / 2, z); g.drawImage(this.x.img, -z / 2, -z / 2, z, z); g.restore(); const q = z * .36; fox(cx + z * .5, y + z + q * .2, q, { mood: 'joy', hop: t < 3, arm: 'up' }); }
    else { const q = land ? H * .56 : Math.min(W * .56, H * .34); cat(cx - q * .32, by, q, { mood: 'joy', arm: 'up', hop: t < 4 }); fox(cx + q * .42, by, q * .9, { mood: 'joy', arm: 'up', hop: t < 4, ph: 1.1 }); }
    const bw = land ? Math.min(W * .34, 340) : Math.min(W - 48, 400), bh = clamp(H * .085, 48, 60 * U), x = land ? W * .8 - bw / 2 : (W - bw) / 2, gp = bh + clamp(H * .02, 9, 16), n = this.n; let y = land ? H / 2 - gp * 1.6 : H * .69; if (this.L.t) txt(this.L.t, land ? x + bw / 2 : W / 2, y - 26 * U, 22 * U, { c: ink, max: bw, rows: 1, sf: 1 });
    if (n) btn('more', x, y, bw, bh, { ic: n.k === 'p' ? 'keys' : 'pen', t: n.k === this.k ? '다음 레슨' : n.k === 'p' ? '이번엔 피아노!' : '이번엔 그림!', c: '#e3bd68', pulse: 1, fn: () => openLesson(n.k, n.L) });
    btn('again', x, y + gp, (bw - 12) / 2, bh, { ic: 'redo', t: '또 하기', z: bh * .32, fn: () => go(this.k === 'p' ? new PianoLesson(this.L) : new DrawLesson(this.L)) }); btn('home', x + (bw + 12) / 2, y + gp, (bw - 12) / 2, bh, { ic: 'home', t: '그만', z: bh * .32, fn: () => go(new Home()) });
    if (this.x.solo) btn('solo', x, y + gp * 2, bw, bh, { ic: 'pen', t: '이제 혼자 그려 보기', z: bh * .33, c: C.mintL, fn: this.x.solo });
  }
}
// 벽 장식: 음악실에는 둥근 창, 화실에는 작은 액자
function wallDeco(k, w, room) {
  if (room < 46) return; const m = Math.min(room * .92, w * .5);
  if (k === 'd') { const z = Math.min(room * .5, w * .22); [['nd5', .2, .5], ['nd3', .5, .42], ['ad2', .8, .52]].forEach(q => { const x = w * q[1] - z / 2, y = room * q[2] - z / 2 + 6; frameBox(x, y, z); g.drawImage(thumb(DRAW[q[0]], 200), x, y, z, z); }); return; }
  const x = w / 2, y = room * .52 + 6, r = m / 2; circ(x, y, r); g.save(); g.clip(); g.fillStyle = lin(0, y - r, 0, y + r, ['#2b3560', '#7a7399', '#e6b79a']); g.fillRect(x - r, y - r, r * 2, r * 2); circ(x + r * .32, y - r * .34, r * .2); fill('#fbeec8'); const R = seeded(5); for (let i = 0; i < 14; i++) { circ(x - r + R() * r * 2, y - r + R() * r, .5 + R() * .8); fill('rgba(255,246,220,.8)'); } hills(w, y + r, y + r * .5, r * .2, '#6f7895', '#8a86a0', 4); g.restore(); circ(x, y, r); stroke('#f6efe0', Math.max(3, r * .09)); for (const q of [[0, -1, 0, 1], [-1, 0, 1, 0]]) { g.beginPath(); g.moveTo(x + q[0] * r, y + q[1] * r); g.lineTo(x + q[2] * r, y + q[3] * r); stroke('#f6efe0', Math.max(1.5, r * .045)); }
}
// 그림 액자
function frameBox(x, y, z) { const f = Math.max(7, z * .035); drop(x - f, y - f, z + f * 2, z + f * 2, 3, 1.6); rr(x - f, y - f, z + f * 2, z + f * 2, 3); g.fillStyle = lin(x - f, y - f, x + z + f, y + z + f, ['#dcbf85', '#a9803f', '#e2c88f', '#97703a']); g.fill(); rr(x - f * .28, y - f * .28, z + f * .56, z + f * .56, 1); fill('#fffaf0'); }
class Ask {
  constructor(q, yes, fn, back) { this.q = q; this.yes = yes; this.fn = fn; this.b = back; }
  draw() { g.drawImage(roomBg('p'), 0, 0, W, H); const s = Math.min(H * .34, W * .5, 300); cat(W / 2, H * .44, s, {}); txt(this.q, W / 2, H * .53, 25 * U, { max: W - 40, sf: 1 }); const bw = Math.min(W * .42, 240), bh = clamp(H * .1, 50, 72); btn('stay', W / 2 - bw - 8, H * .63, bw, bh, { t: '더 할래', c: C.mint, ink: '#fff', z: bh * .34, fn: () => { scene = this.b; trans = 1; hits = []; if (scene.resize) scene.resize(); if (scene.back) scene.back(); } }); btn('leave', W / 2 + 8, H * .63, bw, bh, { t: this.yes, z: bh * .34, fn: () => { const b = this.b; if (b.leave) b.leave(); this.fn(); } }); }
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
    g.drawImage(roomBg('p'), 0, 0, W, H); const s = 48 * Math.min(U, 1.3), land = W > H && H < 520, cw = land ? Math.min(W * .5, 420) : Math.min(W - 32, 560), x = land ? 16 : (W - cw) / 2; btn('back', 12, 12, s, s, { ic: 'back', fn: () => this.ret() }); txt('어떤 피아노로 칠까?', W / 2, 12 + s / 2, 24 * U, { max: W - s * 3, rows: 1, sf: 1 });
    const rows = [['touch', 'keys', '화면 건반', '손가락으로 콕콕', !Mic.on && !Midi.on, () => { Mic.stop(); Midi.on = false; this.set('touch'); this.msg = '화면 건반으로 칠 수 있어!'; }], ['mic', 'mic', '진짜 피아노', '마이크로 듣고 평가해 줘요', Mic.on, async () => { this.msg = '마이크를 켜는 중이야.'; const ok = await Mic.start(); if (ok) this.set('mic'); this.msg = ok ? '피아노 가까이에 놓고 아무 음이나 세 번 쳐 봐!' : Mic.why === 'none' ? '마이크를 찾지 못했어요. 화면 건반으로 해 주세요.' : '이 화면에서는 마이크를 쓸 수 없어요. 크롬이나 사파리로 열고 허용을 눌러 주세요.'; }], ['midi', 'note', '전자 피아노 케이블', 'USB로 이어요', Midi.on, async () => { const ok = await Midi.start(); if (ok) this.set('midi'); this.msg = ok ? '이어졌어! 건반을 눌러 봐.' : Midi.why === 'plug' ? '케이블을 꽂고 한 번 더 눌러 주세요.' : '이 화면에서는 케이블 연결이 안 돼요. 마이크나 화면 건반으로 해 주세요.'; }]];
    const rh = clamp(H * (land ? .2 : .125), 56, 110), y0 = 12 + s + H * .03; rows.forEach((r, i) => btn('c' + r[0], x, y0 + i * (rh + 12), cw, rh, { c: r[4] ? C.mintL : '#fff', r: 18, ring: r[4] ? C.mint : 0, fn: r[5], draw: (w, h) => { icon(r[1], h * .6, h / 2, h * .5, C.ink); txt(r[2], h * 1.15, h * .36, Math.min(h * .27, 24 * U), { align: 'left', max: w - h * 1.7, rows: 1 }); txt(r[3], h * 1.15, h * .7, Math.min(h * .2, 17 * U), { align: 'left', c: '#7d768c', max: w - h * 1.7, rows: 1 }); if (r[4]) icon('check', w - h * .45, h / 2, h * .34, C.mint); } }));
    const A = land ? { x: x + cw + 16, y: y0, w: W - x - cw - 32, h: H - y0 - 12 } : { x, y: y0 + 3 * (rh + 12), w: cw, h: H - (y0 + 3 * (rh + 12)) - 12 }, bh = clamp(H * .09, 46, 66 * U), on = this.heard && T - this.ht < 1.4, mh = A.h - bh - 10, cx = A.x + A.w / 2;
    if (on && mh > 50) { const r = Math.min(mh * .4, 52 * U); circ(cx, A.y + mh * .48, r); fill(NC[pc(this.hm)]); txt(this.heard, cx, A.y + mh * .48, r * (this.heard.length > 1 ? .7 : 1.1), { c: '#fff' }); } else if (this.msg) txt(this.msg, cx, A.y + mh * .42, 18 * U, { max: A.w - 10, rows: 4 });
    if (Mic.on && mh > 60) { rr(cx - 80, A.y + mh - 12, 160, 10, 5); fill('#e4dac8'); rr(cx - 80, A.y + mh - 12, clamp(Math.sqrt(Mic.level) * 320, 8, 160), 10, 5); fill(C.mint); }
    const bw = Math.min(A.w, 300); btn('ok', cx - bw / 2, A.y + A.h - bh - 4, bw, bh, { ic: 'next', t: '이걸로 할래', c: C.gold, pulse: this.cnt > 2, z: bh * .36, fn: () => this.ret() });
  }
}

const KIND = [['', '전부'], ['k', '우리 노래'], ['w', '세계 노래'], ['c', '클래식'], ['x', '겨울 노래'], ['n', '새 노래']], starOf = (v, y) => v >= (y ? 78 : 84) ? 3 : v >= (y ? 50 : 58) ? 2 : v ? 1 : 0;
class SongBook {
  constructor(kind, y) { this.y = y || 0; this.v = 0; this.kind = kind || ''; }
  enter() { this.list = Object.keys(BOOK).filter(k => !this.kind || BOOK[k][1] === this.kind).sort((a, b) => BOOK[a][0] - BOOK[b][0]); }
  down(p) { this.d = { y: p.y, s: this.y }; this.ly = p.y; this.v = 0; } move(p) { if (this.d) { this.y = this.d.s - (p.y - this.d.y); this.v = (this.ly - p.y) / Math.max(dt, .008); this.ly = p.y; } } up() { this.d = null; }
  play(id) { const lv = levelOf('p'), P = parseSong(id), ez = +BOOK[id][0], back = () => new SongBook(this.kind, this.y); go(new PianoLesson({ t: P.t, acts: [['song', id, { v: lv < 1 && ez < 3 ? 'bubble' : 'staff', names: lv < 3 ? 1 : 0, color: lv < 2 ? 1 : 0, menu: 1 }]] }, { back, onEnd: () => go(back()) })); }
  draw() {
    g.drawImage(roomBg('p'), 0, 0, W, H); hit('scroll', 0, 0, W, H, null, { scroll: 1, quiet: 1 }); const yg = levelOf('p') < 2, s = 44 * Math.min(U, 1.3), n = KIND.length, rows = W > 560 ? 1 : 2, th = 38 * Math.min(U, 1.2), h0 = s + 20, hh = h0 + rows * (th + 8) + 6, col = W > 1000 ? 3 : W > 640 ? 2 : 1, cw = Math.min((W - 24 - (col - 1) * 14) / col, 460), rh = 80 * Math.min(U, 1.25), x0 = (W - cw * col - (col - 1) * 14) / 2, len = Math.ceil(this.list.length / col) * rh + hh + 30; if (!this.d) { this.y += this.v * dt; this.v *= Math.pow(.02, dt); } this.y = clamp(this.y, 0, Math.max(0, len - H));
    this.list.forEach((id, i) => { const S = SONGS[id], lv = +BOOK[id][0], x = x0 + (i % col) * (cw + 14), y = hh + 10 + Math.floor(i / col) * rh - this.y; if (y < hh - rh || y > H) return; const st = starOf(Store.me.s[id], yg); btn('g' + i, x, y, cw, rh - 12, { scroll: 1, r: 14, fn: () => this.play(id), draw: (w, h) => { const c = NC[{ n: 9, k: 0, w: 5, c: 7, x: 4 }[BOOK[id][1]]]; circ(h * .55, h / 2, h * .31); fill(shade(c, .78)); icon('note', h * .55, h / 2, h * .36, c); const q = h * .14, rw = q * 7.4; txt(S.t, h * 1.06, h * .35, h * .28, { align: 'left', max: w - h * 1.2 - rw, rows: 1 }); txt(S.by, h * 1.06, h * .7, h * .18, { align: 'left', max: w - h * 1.2 - rw, rows: 1, c: C.dim }); starRow(w - 14 - q * 3.1, h * .34, q, st); for (let k = 0; k < 5; k++) { circ(w - 14 - q * .9 - (4 - k) * q * 1.1, h * .71, q * .3); fill(k < lv ? c : 'rgba(45,43,69,.13)'); } } }); });
    g.fillStyle = 'rgba(250,245,234,.97)'; g.fillRect(0, 0, W, hh); g.fillStyle = 'rgba(45,43,69,.1)'; g.fillRect(0, hh, W, 1); hit('head', 0, 0, W, hh, null, { quiet: 1 }); btn('back', 12, 10, s, s, { ic: 'back', fn: () => go(new LessonMap('p')) }); txt('노래책 ' + Object.keys(BOOK).length + '곡', W / 2, h0 / 2, 22 * U, { sf: 1 }); const per = Math.ceil(n / rows), tw = Math.min((W - 24 - (per - 1) * 6) / per, 150 * U), tx = (W - tw * per - (per - 1) * 6) / 2; KIND.forEach((k, i) => btn('k' + (k[0] || 'all'), tx + (i % per) * (tw + 6), h0 + Math.floor(i / per) * (th + 8), tw, th, { r: th / 2, t: k[1], z: Math.min(th * .4, tw * .16), c: this.kind === k[0] ? C.ink : C.white, ink: this.kind === k[0] ? '#fff6e0' : C.ink, flat: 1, fn: () => { this.kind = k[0]; this.y = 0; this.enter(); } }));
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
    btn('back', p, p, s, s, { ic: 'back', fn: () => go(new Home()) }); const bx = W - p - s; btn('hi', bx, p, s, s, { ic: 'up', off: this.oct >= 72, fn: () => { this.oct += 12; this.resize(); } }); btn('lo', bx - s - 8, p, s, s, { ic: 'down', off: this.oct <= 48, fn: () => { this.oct -= 12; this.resize(); } });
    txt('높게', bx + s / 2, p + s + 13, 13 * U); txt('낮게', bx - s / 2 - 8, p + s + 13, 13 * U); const y = W > H ? p : Math.max(p + s + 40, H * .2), cx = W > H ? W * .46 : W / 2, w = s * 1.55;
    btn('rec', cx - w * 1.6, y, w, s, { c: this.rec ? C.rose : '#fff', fn: () => { if (this.rec) this.rec = null; else { this.stopPlay(); this.tape = []; this.rec = T; } }, draw: (a, b) => { if (this.rec) { rr(a / 2 - b * .17, b / 2 - b * .17, b * .34, b * .34, 4); fill('#fff'); } else { circ(a / 2, b / 2, b * .22); fill(C.rose); } } });
    btn('play', cx - w * .5, y, w, s, { ic: 'say', c: C.butter, off: !this.tape.length || !!this.rec, fn: () => { this.stopPlay(); this.tm = this.tape.map(e => setTimeout(() => { playNote(e[1], .8, .6); this.kb.light(e[1]); }, e[0] * 1000)); } }); btn('name', cx + w * .6, y, w, s, { t: '도레미', z: s * .32, c: Store.set.label ? C.mintL : '#fff', fn: () => { Store.set.label = !Store.set.label; Store.save(); } });
    if (W <= H) { const top = Math.min(...this.kb.keys.map(k => k.y)) - 16, y1 = y + s + 50 * U, z = Math.min(top - y1, H * .3); if (z > 70) cat(W / 2, top, z, { mood: this.fx.length && T - this.fx[this.fx.length - 1].t < .6 ? 'joy' : '', arm: this.fx.length && T - this.fx[this.fx.length - 1].t < .6 ? 'up' : '', hop: this.fx.length && T - this.fx[this.fx.length - 1].t < .6 }); txt(this.rec ? '녹음 중이야! 네모를 누르면 끝나.' : this.tape.length ? '소리 단추를 누르면 다시 들려줄게.' : '빨간 동그라미를 누르면 네 연주를 기억할게.', W / 2, y + s + 28 * U, 16 * U, { max: W - 40 }); }
  }
  replay() { } back() { this.resize(); } down(p) { this.slide(p, 1); } update() { for (const e of Mic.poll()) this.noteOn(e.top, 'mic'); if (this.rec && T - this.rec > 60) this.rec = null; }
}
// 5분 놀이: 배운 것에서 자주 틀린 음을 골라 짧게 복습
function startReview() {
  const lv = levelOf('p'), n = LIST('p').filter(l => Store.stars('p', l.id)).length, r = !lv && n < 9 ? [60, 64] : lv < 2 ? [60, 67] : [60, 72], all = []; for (let m = r[0]; m <= r[1]; m++) if (!BLK(m)) all.push(m); const bad = Object.entries(Store.me.miss).sort((x, y) => y[1] - x[1]).map(x => 60 + +x[0]).filter(m => all.includes(m)).slice(0, 2), q = shuffle(bad.concat(bad, shuffle(all))).slice(0, 5); while (q.length < 5) q.push(pick(all)); const nb = q.filter((m, i) => m !== q[i - 1]);
  const ph = [3, 3, 4].map(k => { let i = Math.floor(Math.random() * all.length); return Array.from({ length: k }, () => { const m = all[i]; i = clamp(i + pick([-1, 1, 1, -1, 0]), 0, all.length - 1); return m; }); }), done = []; for (let v = 0; v <= lv; v++) LIST('p', v).forEach(l => { if (Store.stars('p', l.id)) l.acts.forEach(x => { if (x[0] === 'song') done.push(x); }); });
  const acts = [['quiz', pick([['highlow', 'long', 'loud'], ['dir', 'step', 'line'], ['dir', 'step', 'mood'], ['step', 'mood', 'touch']][lv]), 3], !lv ? ['find', r, nb, '이름을 듣고 찾아봐!'] : ['flash', r, nb, '무슨 음일까?', { names: lv < 2 ? 1 : 0 }], ['echo', r, ph, '잘 듣고 따라 쳐 봐!']]; if (done.length) { const s = pick(done); acts.push(['song', s[1], Object.assign({}, s[2], { tempo: 0 })]); } Store.me.miss = Object.fromEntries(Object.entries(Store.me.miss).map(e => [e[0], Math.floor(e[1] / 2)]).filter(e => e[1]));
  go(new PianoLesson({ t: '5분 놀이', acts }, { back: () => new Home(), onEnd: () => { sfx('fan'); party(50); go(new Home()); say('5분 놀이 끝! 손가락이 똑똑해졌어!'); } }));
}

// 어른 화면 앞: 곱셈 문제로 아이가 우연히 들어가지 않게
class Gate {
  constructor(b) { this.b = b; this.x = 3 + Math.floor(Math.random() * 6); this.y = 6 + Math.floor(Math.random() * 4); const r = this.x * this.y; this.o = shuffle([r, r + this.x, r - this.y, r + 10]); }
  draw() { g.fillStyle = '#f4efe4'; g.fillRect(0, 0, W, H); const s = 46 * Math.min(U, 1.3); btn('back', 12, 12, s, s, { ic: 'back', fn: () => go(this.b) }); txt('어른만 들어갈 수 있어요', W / 2, H * .26, 20 * U, { max: W - 30 }); txt(this.x + ' × ' + this.y + ' = ?', W / 2, H * .38, 42 * U, { sf: 1 }); const bw = Math.min((W - 60) / 2, 200), bh = clamp(H * .1, 50, 74); this.o.forEach((v, i) => btn('m' + i, W / 2 + (i % 2 ? 8 : -bw - 8), H * .52 + Math.floor(i / 2) * (bh + 14), bw, bh, { t: v, z: bh * .4, r: 16, fn: () => { if (v === this.x * this.y) go(new Parent()); else go(new Gate(this.b)); } })); }
}
class Parent {
  constructor() { this.y = 0; this.tab = Store.who; this.v = 0; this.sure = 0; this.k = 'p'; this.lv = null; }
  down(p) { this.d = { y: p.y, s: this.y }; this.ly = p.y; this.v = 0; } move(p) { if (this.d) { this.y = this.d.s - (p.y - this.d.y); this.v = (this.ly - p.y) / Math.max(dt, .008); this.ly = p.y; } } up() { this.d = null; }
  draw() {
    g.fillStyle = '#f6f1e7'; g.fillRect(0, 0, W, H); hit('scroll', 0, 0, W, H, null, { scroll: 1, quiet: 1 }); const s = 44 * Math.min(U, 1.2), hh = s + 20, cw = Math.min(W - 32, 720), x = (W - cw) / 2, z = Math.min(16 * U, 19), dim = '#645d76'; if (!this.d) { this.y += this.v * dt; this.v *= Math.pow(.02, dt); } let y = hh + 16 - this.y;
    const para = (t, c, zz) => { y += txt(t, x, y, zz || z, { align: 'left', max: cw, rows: 60, top: 1, c: c || C.ink, lh: 1.55, thin: 1 }) + 10; }, headl = t => { y += 14; y += txt(t, x, y, z * 1.35, { align: 'left', top: 1, sf: 1 }) + 6; }, B = { scroll: 1, flat: 1, r: 14 };
    const sw = (id, t, on, fn) => { btn(id, x, y, cw, 52, Object.assign({ fn, draw: (w, h) => { txt(t, 16, h / 2, z, { align: 'left', max: w - 100, rows: 1 }); rr(w - 66, h / 2 - 14, 50, 28, 14); fill(on ? C.mint : '#cfc9cf'); circ(w - 66 + (on ? 36 : 14), h / 2, 11); fill('#fff'); } }, B)); y += 62; };
    headl('이렇게 시작하세요'); para('1. 처음 들어가면 피아노와 그림의 단계를 따로 골라요. 잘 모르겠으면 씨앗부터 하면 돼요.\n2. 하루 10분에서 15분이면 충분해요. 「오늘 할 것」을 누르면 피아노와 그림이 번갈아 나와요. 처음 며칠은 옆에 앉아 같이 해 주세요.\n3. 너무 쉬우면 위 단계로, 어려우면 아래 단계로 언제든 옮겨도 돼요. 받은 별은 그대로 남아요.\n4. 그림은 화면에 그려도 되고, 종이에 그려도 돼요. 시작할 때 아이가 골라요.\n5. 진짜 피아노로 칠 때는 기기를 피아노 가까이 두고 조용한 곳에서 쳐 주세요. 옆에서 말하면 그 소리를 음으로 잘못 들을 때가 있어요.');
    headl('네 단계'); LV.forEach((L, i) => { const t1 = '피아노: ' + GOAL.p[i], t2 = '그림: ' + GOAL.d[i], h0 = z * 2.2, mw = cw - 104, a = wrap(t1, z * .92, mw).length, b = wrap(t2, z * .92, mw).length, h = h0 + (a + b) * z * 1.42 + 22; card(x, y, cw, h, 14, C.white, { flat: 1 }); plant(i, x + 42, y + h / 2, 58); txt(L.t + ' · ' + L.g, x + 86, y + z * 1.35, z * 1.12, { align: 'left', sf: 1, c: L.c }); let yy = y + h0; yy += txt(t1, x + 86, yy, z * .92, { align: 'left', max: mw, top: 1, lh: 1.42, thin: 1 }) + 6; txt(t2, x + 86, yy, z * .92, { align: 'left', max: mw, top: 1, lh: 1.42, thin: 1 }); y += h + 10; });
    headl('아이별 진도'); const q = (cw - 30) / 4; WHO.forEach((k, i) => btn('tab' + k, x + i * (q + 10), y, q, 92, Object.assign({ c: this.tab === k ? C.butter : C.white, ring: this.tab === k ? C.gold : 0, fn: () => { this.tab = k; this.sure = 0; this.lv = null; }, draw: (w, h) => { face(k, w / 2, h * .4, Math.min(w * .32, h * .31)); txt(KIDS[k], w / 2, h * .84, Math.min(z * .9, w * .2)); } }, B))); y += 104;
    const P = Store.prof[this.tab], nd = ['p', 'd'].map(k => LV.reduce((a, _, i) => a + LIST(k, i).filter(l => P[k][l.id]).length, 0)); para('마친 레슨은 피아노 ' + nd[0] + '개, 그림 ' + nd[1] + '개이고, 배운 날은 ' + Object.keys(P.days).length + '일이에요.', dim); const ms = Object.entries(P.miss).sort((a, b) => b[1] - a[1]).slice(0, 2).filter(e => e[1] > 2).map(e => SOL[e[0]]); if (ms.length) para('조금 더 연습하면 좋은 음: ' + ms.join(', '), dim); const best = Object.entries(P.s || {}).filter(e => SONGS[e[0]]).sort((a, b) => b[1] - a[1]); if (best.length) para('평가 받은 노래 ' + best.length + '곡. ' + best.slice(0, 5).map(e => SONGS[e[0]].t + ' ' + e[1] + '점').join(', '), dim);
    const kw = (cw - 10) / 2; [['p', '피아노'], ['d', '그림']].forEach((e, i) => btn('kd' + e[0], x + i * (kw + 10), y, kw, 44, Object.assign({ t: e[1], z, c: this.k === e[0] ? C.ink : C.white, ink: this.k === e[0] ? '#fff6e0' : C.ink, fn: () => { this.k = e[0]; this.lv = null; } }, B))); y += 54; const cur = P['l' + this.k] || 0, lv = this.lv == null ? cur : this.lv, lw = (cw - 24) / 4; LV.forEach((L, i) => btn('pl' + i, x + i * (lw + 8), y, lw, 44, Object.assign({ t: L.t, z: z * .95, c: lv === i ? L.bg : C.white, ring: lv === i ? L.c : 0, ink: L.c, fn: () => { this.lv = i; } }, B))); y += 54;
    if (lv !== cur || P['l' + this.k] == null) { btn('setlv', x, y, cw, 46, Object.assign({ t: LV[lv].t + ' 단계에서 배우게 하기', z, c: C.mintL, fn: () => { P['l' + this.k] = lv; P.lt = Date.now(); Store.save(); } }, B)); y += 56; } else para('지금 ' + LV[lv].t + ' 단계에서 배우고 있어요.', dim);
    for (let u = 0; u < 6; u++) { const L = LIST(this.k, lv).slice(u * 4, u * 4 + 4), h = z * 8.1; if (y > hh - h && y < H) { card(x, y, cw, h, 14, C.white, { flat: 1 }); txt(UNIT[this.k][lv][u], x + 16, y + z * 1.35, z * 1.06, { align: 'left', c: LV[lv].c, sf: 1 }); L.forEach((l, j) => { const yy = y + z * (3 + j * 1.35), st = P[this.k][l.id] || 0; txt(l.t, x + 16, yy, z * .95, { align: 'left', max: cw - z * 6, rows: 1, thin: 1 }); for (let n = 0; n < 3; n++) star(x + cw - 18 - (2 - n) * z * 1.15, yy, z * .44, n < st ? C.gold : 'rgba(45,43,69,.1)'); }); } y += h + 10; }
    headl('설정'); sw('open', '모든 레슨 바로 열기', Store.set.open, () => { Store.set.open = !Store.set.open; Store.save(); }); sw('vo', '말로 읽어 주기', Store.set.voice, () => { Store.set.voice = !Store.set.voice; Store.save(); }); btn('conn', x, y, cw, 52, Object.assign({ fn: () => go(new Connect(new Parent())), draw: (w, h) => { txt('진짜 피아노 연결하기', 16, h / 2, z, { align: 'left' }); icon('next', w - 34, h / 2, 16, C.ink); } }, B)); y += 62;
    if (installer) { btn('inst', x, y, cw, 52, Object.assign({ c: C.mintL, t: '이 기기 홈 화면에 설치하기', z, fn: () => { const q = installer; installer = null; try { q.prompt(); } catch (e) { } } }, B)); y += 62; }
    headl('저장과 안전'); para('광고, 바깥 링크, 회원 가입이 없어요. 아이 이름이나 나이도 묻지 않아요. 진도와 그림은 이 기기에 저장돼요. Claude 안에서 열면 진도만 본인 계정에도 남아 다른 기기와 이어져요. 마이크 소리는 이 기기에서만 듣고 저장하거나 보내지 않아요.'); headl('음악과 글꼴'); para('노래는 보호 기간이 끝난 옛 곡이거나 이 앱을 위해 새로 지은 곡이에요. 퐁당퐁당, 고향의 봄, 낮에 나온 반달 같은 홍난파의 노래는 1930년대 악보집 조선동요백곡집의 가락을 옮겼어요. 피아노 소리, 그림, 캐릭터도 새로 만들었어요. 글꼴은 고운돋움과 고운바탕, 음자리표는 Noto Music이고 모두 SIL Open Font License예요.');
    const nm = KIDS[this.tab]; btn('reset', x, y, cw, 50, Object.assign({ c: this.sure ? C.rose : C.white, ink: this.sure ? '#fff' : C.ink, t: this.sure ? '한 번 더 누르면 ' + nm + ' 진도가 지워져요' : nm + ' 진도 처음으로', z, fn: () => { if (!this.sure) { this.sure = 1; return; } this.sure = 0; Store.prof[this.tab] = Object.assign(one(), { t: Date.now() }); Store.save(); } }, B)); y += 80; const len = y + this.y; this.y = clamp(this.y, 0, Math.max(0, len - H));
    g.fillStyle = 'rgba(240,232,216,.98)'; g.fillRect(0, 0, W, hh); g.fillStyle = 'rgba(45,43,69,.1)'; g.fillRect(0, hh, W, 1); hit('head', 0, 0, W, hh, null, { quiet: 1 }); btn('back', 12, 10, s, s, { ic: 'back', fn: () => go(new Title()) }); txt('어른 화면', W / 2, hh / 2, 21 * U, { sf: 1 });
  }
}
