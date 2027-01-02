'use strict';
// ── 노래 활동
// menu 고르기 → wait 맞는 음을 칠 때까지 기다림 → judge 혼자 치면 듣고 평가 / tempo 반주와 함께 / demo 들어 보기
function songAct(S, id, o) {
  const P = parseSong(id), N = P.play.length; let mode = 'wait', i = 0, pos = P.play[0].t - .2, got = {}, miss = 0, idle = 0, t0 = 0, state = {}, last = 0, hits0 = 0, spd = S.young ? .8 : .85, chordT = {}, ended = 0, J = null, pend = null, lo = 0, hi = N, heard = null, doneT = 0;
  const r = o.r || [Math.min(P.lo, P.lo >= 60 && P.hi <= 67 ? 60 : P.lo), Math.max(P.hi, P.lo >= 60 && P.hi <= 67 && P.lo < 66 ? (P.hi <= 64 ? 64 : 67) : P.hi)], real = () => Mic.on || Midi.on;
  const spb = () => 60 / (P.bpm * spd), cur = () => i < hi ? P.play[i] : null, reset = () => { i = lo; got = {}; miss = 0; state = {}; ended = 0; J = null; pend = null; heard = null; }, whole = () => { lo = 0; hi = N; }, jst = { ok: 'done', fix: 'done', part: 'part', bad: 'bad', miss: 'miss' };
  // 지금 친 음이 아니라 어느 쪽인지 알려 준다
  const where = (m, want) => { let d = want - m; while (d > 6) d -= 12; while (d < -6) d += 12; return nameOf(m) + ' 소리가 났어. ' + nameOf(want) + (d > 0 ? '는 더 오른쪽!' : '는 더 왼쪽!'); };
  const A = {
    r, sheet: 1, split: P.split, get label() { return o.names || o.v === 'bubble' ? 'all' : 'do'; },
    expect: () => mode === 'judge' ? (J.over ? [] : J.want()[0]) : mode === 'wait' && cur() ? cur().n.filter(n => !got[n.m]).map(n => n.m) : mode === 'tempo' ? P.play.filter(e => !state[e.t] && Math.abs(e.t - pos) < .2).flatMap(e => e.n.map(n => n.m)) : [],
    want: () => mode === 'judge' ? J.want() : mode === 'wait' && cur() ? [cur().n.map(n => n.m), P.play[i + 1] ? P.play[i + 1].n.map(n => n.m) : []] : [[]],
    mode: () => mode, get J() { return J; },
    start() { whole(); reset(); pos = P.play[0].t - .2; if (o.menu) { mode = 'menu'; S.tell(P.t + '! 어떻게 해 볼까?'); return; } mode = 'wait'; S.tell(o.again ? '한 번 더! 이번엔 더 부드럽게.' : o.stage ? P.t + '! 준비되면 시작해 봐.' : P.t + '! 반짝이는 음부터 천천히 쳐 봐.'); }, replay() { this.demo(); }, leave() { mode = 'off'; },
    demo() { hush(); whole(); reset(); mode = 'demo'; t0 = T + .5; last = -1; S.cap = '잘 들어 봐!'; },
    tempo() { hush(); whole(); reset(); mode = 'tempo'; t0 = T + .4 + P.ts * spb(); last = -P.ts - .01; hits0 = 0; S.cap = '반주에 맞춰 같이 가 보자!'; },
    follow() { hush(); reset(); mode = 'wait'; pos = P.play[lo].t - .2; S.cap = lo || hi < N ? '이 마디만 천천히 해 보자!' : '이제 네 차례야! 천천히 쳐 봐.'; },
    bar(q) { const a = P.bars[q], b = q + 1 < P.bars.length ? P.bars[q + 1] : P.total; lo = Math.max(0, P.play.findIndex(e => e.t >= a)); hi = P.play.filter(e => e.t < b).length; this.follow(); }, // 어려웠던 마디만
    judge() { hush(); whole(); reset(); mode = 'judge'; J = new Judge(P, { young: S.young }); pos = P.play[0].t - .2; idle = 0; doneT = 0; S.resize(); S.tell(real() ? '듣고 있을게. 처음부터 끝까지 쳐 봐!' : '처음부터 끝까지 쳐 봐. 다 치면 알려 줄게!'); },
    hint() { if (mode !== 'wait' || !cur()) return null; if (!(S.young || miss >= 2 || idle > 4 || i < 1 || (P.split && miss >= 1))) return null; if (S.young && o.v === 'staff' && miss < 1 && idle < 2.5 && i > 0) return null; const h = {}; cur().n.forEach(n => { if (!got[n.m]) h[n.m] = n.f || true; }); return h; },
    // 평가할 때: 들은 소리 하나를 악보와 맞춰 본다
    take(e) { if (J.over || mode !== 'judge') return; idle = 0; const a = J.hear(e), x = P.play[a.i]; if (a.k === 'echo' || a.k === 'over') return; P.play.forEach((q, k) => { if (J.st[k]) state[q.t] = jst[J.st[k]]; }); if (a.k === 'bad') { heard = { m: a.got, t: T }; S.kb.light(S.kb.key(a.got) ? a.got : a.got, '#d79aa4', .5); } else { if (x) x.n.forEach(n => S.kb.light(n.m, C.mint, .4)); S.cheer(1); } if (J.over) doneT = T; },
    hear(e) {
      if (mode === 'judge') return this.take(e); if (mode !== 'wait' || !cur()) return; const c = cur(), seen = c.n.filter(n => (e.sees && e.sees[n.m]) || e.notes.some(q => pc(q) === pc(n.m)));
      if (seen.length) { if (seen.length >= c.n.length - (c.n.length > 2 ? 1 : 0)) c.n.forEach(n => { got[n.m] = 1; }); else seen.forEach(n => { got[n.m] = 1; }); c.n.forEach(n => { if (got[n.m]) S.kb.light(n.m); }); this.step(); } else this.wrong(e.top, 1);
    },
    step() { const e = cur(); idle = 0; if (!e.n.every(a => got[a.m])) return; S.good += miss ? .5 : 1; miss = 0; state[e.t] = 'done'; heard = null; if (!real()) this.acc(e); got = {}; i++; if (i >= hi) this.end(); },
    wrong(m, mic) { const e = cur(); S.bad += .5; miss++; idle = 0; S.miss(e.n[0].m); S.kb.light(m, '#cfc8cf', .4); heard = { m, t: T }; if (miss === 3) S.cap = '괜찮아! 반짝이는 건반을 천천히 봐.'; else if (mic && miss < 3) S.cap = where(m, e.n[e.n.length - 1].m); },
    note(m, from) {
      if (mode === 'judge') { const now = { t: T, notes: [m], top: m }; if (pend && T - pend.t < .14) pend.notes.push(m); else { if (pend) this.take(pend); pend = now; } if (pend && J.fit(J.i, pend) === 1 && pend.notes.length >= J.ex[J.i].ms.length) { const p = pend; pend = null; this.take(p); } return; }
      if (mode === 'wait' && cur()) { const n = cur().n.find(a => a.m === m); if (n) { got[m] = 1; S.kb.light(m); this.step(); } else this.wrong(m); }
      else if (mode === 'tempo') { const w = Math.max(.8, .55 / spb()); let b = null; for (const e of P.play) if (!state[e.t] && e.n.some(a => a.m === m && !(chordT[e.t] || {})[m]) && Math.abs(e.t - pos) < w && (!b || Math.abs(e.t - pos) < Math.abs(b.t - pos))) b = e; if (b) { const c = chordT[b.t] = chordT[b.t] || {}; c[m] = 1; S.kb.light(m); if (b.n.every(a => c[a.m])) { state[b.t] = 'done'; hits0++; S.good++; if (hits0 % 4 === 0) S.cheer(1); } } else S.kb.light(m, '#cfc8cf', .25); }
    },
    acc(e) { const nx = P.play[P.play.indexOf(e) + 1], until = nx ? nx.t : P.total; for (let t = Math.ceil(e.t - 1e-6); t < until; t++) { const list = accomp(P, t), dl = (t - e.t) * 60 / P.bpm; list.forEach(q => playNote(q[0], q[1], .7, dl)); } },
    end() {
      if (ended) return; ended = 1; S.cheer(1); sfx(o.stage && mode === 'tempo' ? 'fan' : 'star'); party(26); const part = lo || hi < N;
      S.cap = mode === 'tempo' ? (hits0 / N > .5 ? '와, 박자가 딱딱 맞았어!' : '끝까지 쳤어! 정말 잘했어.') : part ? '그 마디, 이제 됐어! 처음부터 다시 쳐 볼까?' : '끝까지 쳤어! 이제 혼자 쳐 보고 별을 받아 볼까?'; mode = 'ask';
    },
    finish() { if (pend) { this.take(pend); pend = null; } if (!J || !J.H.length) { S.cap = '아직 소리가 안 들렸어. 한번 쳐 봐!'; idle = 0; return; } const r = J.result(); S.good += r.ok + r.part * .5; S.bad += (r.n - r.ok) * .5; const s = Store.me.s, old = s[id] || 0; s[id] = Math.max(old, r.score); Store.save(); mode = 'ask'; scene = new Report(S, this, P, r, o, old); trans = 1; hits = []; scene.enter(); },
    update(d) {
      idle += d; if (mode === 'wait') { if (cur()) pos = lerp(pos, cur().t, 1 - Math.pow(.002, d)); }
      else if (mode === 'judge') {
        if (talking || (Mic.on && T - lastOwn < .3)) idle = 0; if (pend && T - pend.t > .14) { const p = pend; pend = null; this.take(p); }
        const e = P.play[Math.min(J.i, N - 1)]; pos = lerp(pos, e.t, 1 - Math.pow(.002, d)); if (J.over ? T - doneT > .9 : idle > (J.i > N * .5 ? 5 : 9) && J.H.length) this.finish(); else if (!J.H.length && idle > 7) { S.cap = Mic.on ? (Mic.level < .004 ? '소리가 잘 안 들려. 피아노 가까이에 놓아 줘!' : '첫 음부터 쳐 봐. 듣고 있어!') : '첫 음부터 쳐 봐!'; idle = 0; }
      }
      else if (mode === 'demo' || mode === 'tempo') { const b = (T - t0) / spb(); for (const e of P.ev) if (e.t > last && e.t <= b && mode === 'demo') e.n.forEach(n => { playNote(n.m, .75, n.d * spb() * .95); lastOwn = T; S.kb.light(n.m, null, Math.min(.6, n.d * spb() * .8)); state[e.t] = 'done'; });
        for (let k = Math.ceil(last - 1e-6); k <= b; k++) if (k > last) { if (k < 0) sfx('tick'); else if (k < P.total) { lastOwn = T; accomp(P, k).forEach(q => playNote(q[0], q[1], spb() * 1.1)); } } last = b; pos = b;
        if (mode === 'tempo') for (const e of P.play) if (!state[e.t] && b - e.t > Math.max(.85, .6 / spb())) state[e.t] = 'miss';
        if (b > P.total + (mode === 'tempo' ? .8 : .2)) { if (mode === 'demo') { if (o.menu) { reset(); mode = 'menu'; pos = P.play[0].t - .2; S.cap = '이제 쳐 볼까?'; } else this.follow(); } else { S.bad += (N - hits0) * .15; this.end(); } } }
    },
    draw(a) {
      const s = 44 * Math.min(U, 1.3), ask = mode === 'ask' || mode === 'menu', bar = S.land ? 0 : s + 12, na = { x: a.x, y: a.y, w: a.w, h: a.h - bar }; const cols = S.land && o.v === 'staff' && mode !== 'judge' && !ask ? 2 : 1; if (S.land) na.w -= (s + 8) * cols + 4;
      drawSong(P, na, { v: o.v, names: o.names, color: o.color, pos: Math.max(mode === 'ask' ? 0 : -9, pos), bar: mode === 'tempo' || mode === 'demo', got: e => mode === 'judge' && J && J.got[P.play.indexOf(e)], state: e => state[e.t] || ((mode === 'wait' && e === cur()) || (mode === 'judge' && e === P.play[J.i]) ? 'now' : '') });
      if (mode === 'tempo' && pos < 0) { const k = Math.max(1, P.ts + Math.floor(pos) + 1); circ(na.x + na.w / 2, na.y + na.h / 2, 46 * U); fill(C.rose); txt(k, na.x + na.w / 2, na.y + na.h / 2, 52 * U, { c: '#fff' }); }
      if (mode === 'judge') { const w = 74 * U, x = na.x + na.w - w - 8, y = na.y + 8; rr(x, y, w, 26 * U, 13 * U); fill(C.rose); circ(x + 14 * U, y + 13 * U, (calm() ? 5 : 5 + Math.sin(T * 5) * 1.2) * U); fill('#fff'); txt(Mic.on ? '듣는 중' : '평가 중', x + 45 * U, y + 13.5 * U, 13 * U, { c: '#fff', max: 48 * U, rows: 1 }); if (Mic.on) { rr(x, y + 30 * U, w, 6, 3); fill('#e9e2da'); rr(x, y + 30 * U, clamp(Math.sqrt(Mic.level) * w * 2, 4, w), 6, 3); fill(C.mint); } }
      if (heard && T - heard.t < 1.5 && (mode === 'judge' || (mode === 'wait' && real())) && na.h > 90) { const q = 17 * U, x = na.x + 12 + q, y = na.y + 12 + q; circ(x, y, q); fill('#fff'); circ(x, y, q); stroke('#c43d55', 3); txt(nameOf(heard.m), x, y, q * (nameOf(heard.m).length > 1 ? .8 : 1.15), { c: '#c43d55' }); }
      if (ask) {
        g.globalAlpha = .84; rr(na.x, na.y, na.w, na.h, 18); fill('#fffdf8'); g.globalAlpha = 1;
        const L = []; if (mode === 'menu') L.push(['demo', 'say', '들어 보기', '#fff', () => this.demo()], ['follow', 'keys', '따라 치기', C.mintL, () => { whole(); this.follow(); }]); L.push(['judge', 'star', '평가 받기', C.gold, () => this.judge()]); if ((mode === 'ask' && o.tempo || o.menu) && !Mic.on) L.push(['with', 'drum', '반주랑 같이', '#fff', () => this.tempo()]); if (mode === 'ask') L.push(['go', 'next', o.menu ? '노래책으로' : '다음', C.mint, () => S.next()]);
        const n = L.length, wide = na.w > na.h * 2.1, gp = 10, bw = wide ? Math.min((na.w - gp * (n + 1)) / n, 210 * U) : Math.min(na.w * .82, 300 * U), bh = wide ? Math.min(na.h * .62, 110 * U) : Math.min((na.h - gp * (n + 1)) / n, 66 * U), x0 = na.x + (na.w - (wide ? bw * n + gp * (n - 1) : bw)) / 2, y0 = na.y + (na.h - (wide ? bh : bh * n + gp * (n - 1))) / 2;
        L.forEach((q, k) => btn(q[0], x0 + (wide ? k * (bw + gp) : 0), y0 + (wide ? 0 : k * (bh + gp)), bw, bh, { ic: q[1], t: q[2], z: Math.min(bh * .34, bw * .13, 21 * U), c: q[3], ink: q[3] === C.mint ? '#fff' : C.ink, pulse: q[0] === 'judge', fn: q[4] }));
      }
      const items = mode === 'judge' ? [['again', 'redo', () => this.judge()], ['end', 'check', () => this.finish()]] : [['listen', 'say', () => this.demo()], ['again', 'redo', () => { hush(); this.follow(); }], o.menu ? ['judge2', 'star', () => this.judge()] : ['skip', 'next', () => { hush(); S.next(); }]]; if (o.v === 'staff' && mode !== 'judge') items.push(['nm', '', () => { o.names = o.names ? 0 : 1; }]);
      if (!ask) items.forEach((q, k) => { const n = items.length, rows = Math.ceil(n / cols), hh = S.land ? Math.min(s, (a.h - 6 * (rows - 1)) / rows) : s, gp = Math.min(s * 1.9, (a.w - 6) / n), w = S.land ? s : Math.min(s * 1.5, gp - 8), x = S.land ? a.x + a.w - s - (cols - 1 - k % cols) * (s + 8) : a.x + a.w / 2 + (k - (n - 1) / 2) * gp - w / 2, y = S.land ? a.y + Math.floor(k / cols) * (hh + 6) : a.y + a.h - s - 2; btn(q[0], x, y, w, hh, { ic: q[1], t: q[1] ? '' : '도레미', z: Math.min(hh * .32, w * .25), c: q[0] === 'nm' ? (o.names ? C.mintL : C.white) : k === 0 && mode !== 'judge' ? C.butter : q[0] === 'end' ? C.mintL : q[0] === 'judge2' ? C.gold : C.white, r: 14, fn: q[2], is: hh * .46 }); });
      if (!S.land && H > W && S.midA.h > 330 && !P.two && mode !== 'judge') txt(P.t, na.x + na.w / 2, na.y + 20 * U, 15 * U, { c: '#7d768c', sf: 1, max: na.w - 150 * U, rows: 1 });
    }
  }; return A;
}

// ── 평가 결과: 별, 세 가지 막대, 색칠한 악보
const praise = (r, y) => {
  const a = []; if (r.star === 3) a.push(pick(['와, 정말 멋진 연주였어!', '별 세 개! 최고야!', '앙코르! 한 번 더 듣고 싶어!'])); else if (r.star === 2) a.push(pick(['잘했어! 거의 다 왔어!', '좋아! 조금만 더 하면 별 세 개야!'])); else a.push(pick(['끝까지 친 게 정말 멋져!', '시작이 좋아! 천천히 또 해 보자.']));
  if (r.pitch >= .97) a.push('음을 모두 맞혔어!'); else if (r.pitch >= .8) a.push(r.wrong ? '빨간 음만 다시 보면 돼.' : '회색 음은 안 들렸어. 조금 더 또렷하게 쳐 봐.'); else a.push('빨간 음이 어디인지 같이 볼까?');
  if (r.pitch > .6) { if (r.stops > 1) a.push('멈추지 않고 이어 가면 더 좋아.'); else if (r.beat < .75) a.push(r.early > r.late ? '조금 급했어. 긴 음은 끝까지 기다려 줘.' : '조금 느려진 곳이 있어. 천천히, 똑같이 가 보자.'); else if (r.beat > .92) a.push('박자도 딱 맞았어!'); } if (Mic.on && r.slips > r.n * .15) a.splice(1, 0, '다른 소리가 섞인 것 같아. 조용할 때 다시 해 보자.'); return y ? a.slice(0, 2).join(' ') : a.join(' ');
};
class Report {
  constructor(S, A, P, r, o, old) { Object.assign(this, { S, A, P, r, o, old, y: 0, v: 0, tm: [] }); this.t0 = T; this.msg = praise(r, S.young); this.at = -1; }
  enter() { this.t0 = T; sfx('fan'); if (this.o.stage) sfx('crowd'); party(this.r.star * 18); say(this.msg); }
  stopAll() { this.tm.forEach(clearTimeout); this.tm = []; this.at = -1; }
  leave() { this.stopAll(); hush(); }
  back2(fn) { this.stopAll(); hush(); scene = this.S; trans = 1; hits = []; pressed = {}; this.S.resize(); fn(); }
  play() { if (this.tm.length) { this.stopAll(); return; } hush(); const N = this.r.notes, t0 = N[0].t; N.forEach((e, k) => { const nx = N[k + 1]; this.tm.push(setTimeout(() => { this.at = e.t; lastOwn = T; e.notes.forEach(m => playNote(m, .75, clamp(nx ? nx.t - e.t : 1, .2, 1.6))); }, (e.t - t0) * 1000 + 80)); }); this.tm.push(setTimeout(() => this.stopAll(), (N[N.length - 1].t - t0) * 1000 + 1500)); }
  down(p) { this.d = { y: p.y, s: this.y }; } move(p) { if (this.d) this.y = this.d.s - (p.y - this.d.y); } up() { this.d = null; }
  draw() {
    const r = this.r, land = W > H, y8 = !this.S.young, t = T - this.t0, pd = 12; g.drawImage(roomBg('p'), 0, 0, W, H); const L = land ? { x: pd, y: pd, w: Math.min(W * .36, 380), h: H - pd * 2 } : { x: pd, y: pd, w: W - pd * 2, h: Math.min(H * .36, 300 * U) };
    card(L.x, L.y, L.w, L.h, 18); const sr = Math.min(L.w * .1, L.h * .11), sy = L.y + sr * 1.45; for (let i = 0; i < 3; i++) { const x = L.x + L.w / 2 + (i - 1) * sr * 2.3, k = back((t - .2 - i * .25) * 2.6); star(x, sy, sr, 'rgba(45,43,69,.1)'); if (i < r.star && k > 0) star(x, sy, sr * Math.min(1.15, k), C.gold, C.ink); }
    const my = sy + sr * 1.35, mh = Math.min((L.y + L.h - my) * .17, 30 * U), ms = [['음', r.pitch, y8 ? r.ok + ' / ' + r.n : '', C.rose], ['박자', r.beat, '', C.skyD], ['이어 치기', r.flow, '', C.mint]]; ms.forEach((m, i) => { const y = my + i * (mh + 8), lx = L.x + 16, lw = 84 * Math.min(U, 1.3), bw = L.w - lw - 36 - (y8 ? 46 * Math.min(U, 1.3) : 0), k = clamp((t - .5 - i * .15) * 1.4, 0, 1); txt(m[0], lx, y + mh / 2, Math.min(mh * .72, 17 * U), { align: 'left' }); rr(lx + lw, y + mh * .18, bw, mh * .64, mh * .32); fill('#ebe4da'); rr(lx + lw, y + mh * .18, Math.max(mh * .64, bw * m[1] * k), mh * .64, mh * .32); fill(m[3]); if (m[2]) txt(m[2], L.x + L.w - 12, y + mh / 2, Math.min(mh * .6, 15 * U), { align: 'right' }); });
    const ty = my + 3 * (mh + 8) + 2, th = L.y + L.h - ty - 6; txt(this.msg, L.x + L.w / 2, ty + th / 2, Math.min(18 * Math.min(U, 1.3), th * .34), { max: L.w - 26, rows: land ? 6 : 3, lh: 1.25 });
    // 단추
    const has = r.hard >= 0 && r.star < 3, B = [['hear', this.tm.length ? 'x' : 'say', this.tm.length ? '그만 듣기' : '내 연주 듣기', '#fff', () => this.play()], has ? ['hard', 'note', '어려운 마디만', C.mintL, () => this.back2(() => this.A.bar(r.hard))] : ['retry', 'redo', '한 번 더', '#fff', () => this.back2(() => this.A.judge())], has ? ['retry', 'redo', '한 번 더', '#fff', () => this.back2(() => this.A.judge())] : null, ['next', 'next', this.o.menu ? '노래책으로' : '다음', C.mint, () => this.back2(() => this.S.next())]].filter(Boolean);
    const ax = land ? L.x + L.w + pd : pd, aw = W - ax - pd, n = B.length, cols = aw > 560 ? n : 2, rows = Math.ceil(n / cols), bh = clamp(H * (land ? .13 : .075), 42, 62 * U), by = H - pd - rows * (bh + 9) + 2, bw = (aw - 9 * (cols - 1)) / cols;
    // 악보: 네 마디씩 한 줄
    const top = land ? pd : L.y + L.h + pd, area = { x: ax, y: top, w: aw, h: by - top - 8 }; card(area.x, area.y, area.w, area.h, 18); g.save(); rr(area.x, area.y, area.w, area.h, 20); g.clip(); hit('scroll', area.x, area.y, area.w, area.h, null, { scroll: 1, quiet: 1 });
    const P = this.P, per = area.w > 620 ? 4 : area.w > 430 ? 3 : 2, ln = Math.ceil(P.bars.length / per), lh = (P.two && this.o.v !== 'bubble' ? 190 : 118) * Math.min(U, 1.2), len = ln * lh + 10; this.y = clamp(this.y, 0, Math.max(0, len - area.h)); let cy = null;
    for (let q = 0; q < ln; q++) { const y = area.y + 5 + q * lh - this.y, b0 = P.bars[q * per], b1 = P.bars[(q + 1) * per] == null ? b0 + per * P.ts : P.bars[(q + 1) * per]; const nowIn = this.at >= 0 && P.play.some((e, k) => r.at[k] === this.at && e.t >= b0 && e.t < b1); if (nowIn) cy = q; if (y > area.y + area.h || y + lh < area.y) continue; this.line(P, { x: area.x + 4, y, w: area.w - 8, h: lh - 4 }, b0, b1); }
    g.restore(); if (cy != null && !this.d) this.y = lerp(this.y, clamp(cy * lh - area.h / 2 + lh / 2, 0, Math.max(0, len - area.h)), .12);
    if (len > area.h + 8 && this.y < len - area.h - 8) { circ(area.x + area.w - 24, area.y + area.h - 24, 15); fill(C.butter); icon('down', area.x + area.w - 24, area.y + area.h - 24, 18, C.ink); }
    B.forEach((q, k) => btn(q[0], ax + (k % cols) * (bw + 9), by + Math.floor(k / cols) * (bh + 9), bw, bh, { ic: q[1], t: q[2], c: q[3], ink: q[3] === C.mint ? '#fff' : C.ink, z: Math.min(bh * .36, bw * .12), fn: q[4] }));
  }
  line(P, a, b0, b1) { // 한 줄 악보. 초록 맞음, 빨강 다른 음(위에 난 소리), 회색 안 들림, 주황 한쪽만
    let tagX = -999; const r = this.r, bub = this.o.v === 'bubble', lo = Math.min(...P.play.map(e => Math.min(...e.n.map(n => n.m)))), hi = P.hi, left = a.x + (bub ? 22 : Math.min(a.h * .52, 62 * U)), pw = (a.x + a.w - left - 8) / (b1 - b0), X = t => left + (t - b0 + .42) * pw, grand = P.two, sp = Math.min(a.h / (grand ? 20.5 : 12.5), 10 * U), G = bub ? null : { sp, grand, top: a.y + (a.h - sp * (grand ? 15 : 4)) / 2 + sp * .6, ppb: pw, left }; if (G) { G.tb = G.top + sp * 4; G.bt = G.top + sp * 11; staffLines(a, G); clefs(a, G); }
    const yE = G ? (grand ? G.bt + 4 * sp : G.tb) : a.y + a.h - 10; for (const b of P.bars) if (b > b0 && b < b1) { g.beginPath(); const x = X(b) - pw * .42; g.moveTo(x, G ? G.top : a.y + 10); g.lineTo(x, yE); g.strokeStyle = '#cfc5bb'; g.lineWidth = 1.5; g.stroke(); }
    if (!bub) P.ev.forEach(e => { if (e.t >= b0 && e.t < b1 && !grand) e.r.forEach(q => restSym(X(e.t), G.top + sp * 2, sp, q.d)); });
    P.play.forEach((e, k) => { if (e.t < b0 || e.t >= b1) return; const s = r.st[k], x = X(e.t), c = s === 'ok' ? C.mint : s === 'bad' ? '#c43d55' : s === 'part' ? C.orange : '#c4bdc6', on = this.at >= 0 && r.at[k] === this.at; let topY = 1e9;
      e.n.forEach(n => { const y = G ? noteY(G, n) : lerp(a.y + a.h - 24, a.y + 30, hi === lo ? .5 : (n.m - lo) / (hi - lo)); topY = Math.min(topY, y); if (on) { circ(x, y, G ? sp * 1.5 : 17 * U); g.globalAlpha = .5; fill(C.gold); g.globalAlpha = 1; } if (G) { ledger(x, y, n, G); head(x, y, sp, n.d, c); if (n.acc) txt(n.acc === '#' ? '♯' : '♭', x - sp * 1.4, y, sp * 1.8, { c }); if (n.d === 1.5 || n.d === 3) { circ(x + sp * 1.1, y - sp * .25, sp * .17); fill(c); } if (n.d < 4) { const low = grand && n.h === 'L', up = n.dia < (low ? 22 : 34); g.beginPath(); g.moveTo(x + (up ? 1 : -1) * sp * .6, y); g.lineTo(x + (up ? 1 : -1) * sp * .6, y + (up ? -1 : 1) * sp * 3); stroke(c, Math.max(1.4, sp * .13)); } } else { circ(x, y, 12 * U); fill(c); txt(nameOf(n.m), x, y, 12 * U * (nameOf(n.m).length > 1 ? .7 : 1), { c: '#fff' }); } });
      if (s === 'bad' && r.got[k]) txt(nameOf(r.got[k]), x, Math.max(a.y + 9, topY - (G ? sp * 3.9 : 21 * U)), 12.5 * U, { c: '#c43d55' });
      const m = r.time[k]; if (m && m !== 'ok' && s === 'ok' && x - tagX > 25 * U) { tagX = x; txt(m === 'early' ? '급해' : m === 'late' ? '느려' : '멈춤', x, yE + (G ? sp * 1.9 : 4), 11 * U, { c: '#7d768c' }); } });
  }
}
