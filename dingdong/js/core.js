'use strict';
// 딩동쓱싹 — 화면, 입력, 글자, 목소리, 저장. 모든 화면은 캔버스 하나에 그린다.
const C = { ink: '#3d2645', pink: '#ffc9d6', pinkD: '#ff8fab', rose: '#f2557e', cream: '#fff9ee', butter: '#ffe08a', gold: '#ffb92e',
  sky: '#bfe8f7', skyD: '#5bb8dd', mint: '#3dbf9f', mintL: '#c9f2e3', white: '#ffffff', grass: '#9fdc8c', grassD: '#6fbf63', gray: '#b9a9bd', orange: '#ff9950' };
// 도레미 색 (도, 도#, 레, ...)
const NC = ['#ff6b7a', '#d9586a', '#ff9f43', '#de8632', '#f7c52b', '#58c877', '#45ab62', '#3fb2e8', '#3296c8', '#8088f5', '#6a71d8', '#e67fd0'];
const SOL = ['도', '도#', '레', '미♭', '미', '파', '파#', '솔', '라♭', '라', '시♭', '시'];
const ABC = ['C', 'C#', 'D', 'E♭', 'E', 'F', 'F#', 'G', 'A♭', 'A', 'B♭', 'B'];
const FONT = 'Jua, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif';

const cv = document.getElementById('c'); let g = cv.getContext('2d');
let W = 360, H = 640, DPR = 1, T = 0, dt = 0, U = 1; // U: 화면 크기에 맞춘 배율
let hits = [], scene = null, pressed = {}, trans = 0, confetti = [], errors = [];
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, TAU = Math.PI * 2;
const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t), back = t => { t = clamp(t, 0, 1) - 1; return t * t * (2.7 * t + 1.7) + 1; };
const pick = a => a[Math.floor(Math.random() * a.length)], portrait = () => H > W;
const calm = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function mkCanvas(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }

function resize() {
  const w = window.innerWidth || 360, h = window.innerHeight || 640;
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = w; H = h; U = clamp(Math.min(W, H) / 390, .82, 1.75);
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  bgCache = {}; if (scene && scene.resize) scene.resize();
}
let bgCache = {};
// 자주 안 바뀌는 그림은 한 번만 그려 둔다
function cached(key, w, h, fn) {
  const k = key + '|' + Math.round(w) + 'x' + Math.round(h);
  let c = bgCache[k];
  if (!c) { c = mkCanvas(w * DPR, h * DPR); const o = g; g = c.getContext('2d'); g.scale(DPR, DPR); fn(w, h); g = o; bgCache[k] = c; }
  return c;
}
function go(s) {
  hush(); if (scene && scene.leave) scene.leave();
  scene = s; trans = 1; pressed = {}; hits = []; confetti = []; if (s.enter) s.enter(); if (s.resize) s.resize();
}
function frame(now) {
  const t = now / 1000; dt = clamp(t - T, 0, .1); T = t;
  hits = [];
  g.setTransform(DPR, 0, 0, DPR, 0, 0); g.globalAlpha = 1;
  if (scene) { if (scene.update) scene.update(dt); scene.draw(); }
  drawConfetti();
  if (trans > 0) { trans -= dt * 3.2; if (trans > 0) { g.globalAlpha = clamp(trans, 0, 1); g.fillStyle = C.cream; g.fillRect(0, 0, W, H); g.globalAlpha = 1; } }
}

// ── 그리기 도우미
function fill(c) { g.fillStyle = c; g.fill(); }
function stroke(c, w) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
function rr(x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function circ(x, y, r) { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); }
function ell(x, y, a, b, r) { g.beginPath(); g.ellipse(x, y, Math.max(0, a), Math.max(0, b), r || 0, 0, TAU); }
function poly(pts, close) { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); if (close) g.closePath(); }
function star(x, y, r, c, line) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .52 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.lineJoin = 'round'; if (c) fill(c); if (line) stroke(line, r * .16); }
function heart(x, y, r, c) { g.beginPath(); g.moveTo(x, y + r * .9); g.bezierCurveTo(x - r * 1.5, y - r * .1, x - r * .8, y - r * 1.1, x, y - r * .35); g.bezierCurveTo(x + r * .8, y - r * 1.1, x + r * 1.5, y - r * .1, x, y + r * .9); fill(c); }
function wrap(s, size, max) {
  g.font = size + 'px ' + FONT; const out = [];
  for (const para of String(s).split('\n')) {
    let line = '';
    for (const w of para.split(' ')) { const n = line ? line + ' ' + w : w; if (line && g.measureText(n).width > max) { out.push(line); line = w; } else line = n; }
    out.push(line);
  }
  return out;
}
// 글자: max보다 길면 줄을 바꾸고, rows를 넘으면 글자를 줄인다. 그린 높이를 돌려준다
function txt(s, x, y, size, o) {
  o = o || {}; let lines = o.max ? wrap(s, size, o.max) : [String(s)];
  if (o.max) { let n = 0; while (n++ < 24 && (lines.length > (o.rows || 9) || lines.some(l => g.measureText(l).width > o.max + 1))) { size *= .94; lines = wrap(s, size, o.max); } }
  g.font = size + 'px ' + FONT; g.textAlign = o.align || 'center'; g.textBaseline = 'middle';
  const lh = size * (o.lh || 1.32), y0 = o.top ? y + lh / 2 : y - (lines.length - 1) * lh / 2;
  lines.forEach((l, i) => { if (o.line) { g.strokeStyle = o.line; g.lineWidth = o.lw || size * .22; g.lineJoin = 'round'; g.strokeText(l, x, y0 + i * lh); } g.fillStyle = o.c || C.ink; g.fillText(l, x, y0 + i * lh); });
  return lines.length * lh;
}
function tw(s, size) { g.font = size + 'px ' + FONT; return g.measureText(s).width; }

// ── 누르는 곳. 손가락을 떼면 실행된다. 화면에 그리는 순간 자리를 등록한다
function hit(id, x, y, w, h, fn, o) { hits.push(Object.assign({ id, x, y, w, h, fn }, o)); }
function btn(id, x, y, w, h, o) {
  const p = pressed[id] ? .94 : o.pulse && !calm() ? 1 + Math.sin(T * 5) * .025 : 1, r = o.r == null ? Math.min(w, h) / 2 : o.r, c = o.c || C.white, d = Math.min(h * .09, 7);
  g.save(); g.translate(x + w / 2, y + h / 2); g.scale(p, p); g.translate(-w / 2, -h / 2);
  if (o.off) g.globalAlpha *= .4;
  if (!o.flat) { rr(0, d, w, h, r); fill(o.d || shade(c, -.22)); }
  rr(0, 0, w, h, r); fill(c); if (o.ring) stroke(o.ring, 4);
  const ih = o.t && !o.col ? Math.min(h, w * .36) : h; if (o.ic) { const s = o.is || Math.min(w, ih) * .52; icon(o.ic, o.t ? (o.col ? w / 2 : ih * .55) : w / 2, o.t && o.col ? h * .4 : h / 2, s, o.ink || C.ink); }
  if (o.t) { const z = o.z || h * .4; if (o.col) txt(o.t, w / 2, h * .82, z, { c: o.ink, max: w - 6, rows: 1 }); else txt(o.t, o.ic ? ih * .85 + (w - ih * 1.15) / 2 : w / 2, h / 2 + z * .04, z, { c: o.ink, max: o.ic ? w - ih * 1.1 : w - h * .4, rows: o.rows || 1 }); }
  if (o.draw) o.draw(w, h);
  g.restore();
  if (!o.off) hit(id, x, y, w, h + d, o.fn, o);
}
function shade(hex, k) { if (hex.length === 4) hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3]; const n = parseInt(hex.slice(1), 16), f = v => clamp(Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k), 0, 255); return '#' + ((1 << 24) + (f(n >> 16) << 16) + (f(n >> 8 & 255) << 8) + f(n & 255)).toString(16).slice(1); }

// ── 손가락 입력 (여러 손가락 가능)
const ptr = {};
function pos(e) { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, id: e.pointerId, pressure: e.pressure }; }
function onDown(e) {
  if (e.preventDefault) e.preventDefault(); wake(); const p = pos(e);
  try { cv.setPointerCapture(e.pointerId); } catch (x) { }
  for (let i = hits.length - 1; i >= 0; i--) { const b = hits[i]; if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { ptr[p.id] = { b, x: p.x, y: p.y }; pressed[b.id] = 1; if (b.hold) b.hold(p); if (!b.scroll) return; break; } }
  if (!ptr[p.id]) ptr[p.id] = { x: p.x, y: p.y };
  if (scene && scene.down) scene.down(p);
}
function onMove(e) {
  const q = ptr[e.pointerId]; if (!q) return; if (e.preventDefault) e.preventDefault();
  const list = e.getCoalescedEvents ? e.getCoalescedEvents() : null, evs = list && list.length ? list : [e];
  if (q.b && !q.b.scroll) return;
  if (q.b && Math.hypot(pos(e).x - q.x, pos(e).y - q.y) > 12) { delete pressed[q.b.id]; q.moved = 1; }
  for (const v of evs) { const p = pos(v); p.id = e.pointerId; if (scene && scene.move) scene.move(p); }
}
function onUp(e, cancel) {
  const q = ptr[e.pointerId]; if (!q) return; delete ptr[e.pointerId]; const p = pos(e);
  if (q.b) {
    delete pressed[q.b.id]; const b = q.b; if (b.release) b.release();
    if (!cancel && !q.moved && b.fn && p.x > b.x - 24 && p.x < b.x + b.w + 24 && p.y > b.y - 24 && p.y < b.y + b.h + 24) { if (!b.quiet) sfx('tap'); b.fn(p); }
    if (!b.scroll) return;
  }
  if (scene && scene.up) scene.up(p);
}

// ── 목소리: 기기의 한국어 목소리, 없으면 Claude 목소리
let installer = null; // 브라우저가 건네준 설치 창
let koVoice = null, claudeTts = null, sayId = 0, talking = false, talkEnd = 0;
function findVoice() { try { const v = speechSynthesis.getVoices(); koVoice = v.find(a => /ko/i.test(a.lang) && /yuna|google|heami|sunhi|유나/i.test(a.name)) || v.find(a => /^ko/i.test(a.lang)) || koVoice; } catch (e) { } }
const speakable = s => s.replace(/♭/g, ' 플랫').replace(/#/g, ' 샵').replace(/[“”"『』★♪()]/g, ' ').replace(/[·/]/g, ', ').replace(/\s+/g, ' ').trim();
function hush() { sayId++; talking = false; try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { } try { if (claudeTts) claudeTts.stop(); } catch (e) { } }
// 말하고, 다 말하면 then을 부른다. 목소리가 안 나와도 글 읽을 시간만큼 지나면 이어 간다
function say(s, then) {
  hush(); const id = sayId, guess = 700 + s.length * 135, t0 = Date.now(); let done = false;
  const end = () => { if (done || id !== sayId) return; done = true; talking = false; talkEnd = T; if (then) then(); };
  talking = true; talkEnd = T + guess / 1000;
  if (!Store.set.voice) return setTimeout(end, Math.min(guess * .6, 2600));
  const text = speakable(s);
  const byClaude = () => { if (!claudeTts) return false; claudeTts.speak(text, { language: 'ko', rate: .95 }).then(end, () => setTimeout(end, Math.max(0, guess - (Date.now() - t0)))); setTimeout(end, guess * 2.6 + 4000); return true; };
  if (window.speechSynthesis) { if (!koVoice) findVoice(); }
  if (koVoice) {
    try {
      const u = new SpeechSynthesisUtterance(text); u.lang = 'ko-KR'; u.voice = koVoice; u.rate = .95; u.pitch = 1.15; u.volume = 1;
      u.onend = end; u.onerror = () => { if (id === sayId && !byClaude()) setTimeout(end, 400); };
      say.keep = u; speechSynthesis.speak(u); setTimeout(end, guess * 2 + 2500); return;
    } catch (e) { }
  }
  if (!byClaude()) setTimeout(end, guess * .8);
}

// ── 저장: 이 기기. Claude 안에서 열면 본인만 보는 곳에도 진도를 남겨 다른 기기와 이어진다
const blank = () => ({ a: { t: 0, p: {}, d: {}, s: {}, miss: {}, days: {} }, b: { t: 0, p: {}, d: {}, s: {}, miss: {}, days: {} } });
const Store = {
  prof: blank(), who: 'a', set: { voice: true, open: false, label: true, tempo: 1, inst: '' }, art: [], doc: null,
  load() {
    try { const s = JSON.parse(localStorage.getItem('dingdong1') || 'null'); if (s) { for (const k of ['a', 'b']) Object.assign(this.prof[k], s.prof[k]); Object.assign(this.set, s.set); this.who = s.who || 'a'; } } catch (e) { }
    try { this.art = JSON.parse(localStorage.getItem('dingdongArt') || '[]'); } catch (e) { this.art = []; }
  },
  get me() { return this.prof[this.who]; },
  keep() { try { localStorage.setItem('dingdong1', JSON.stringify({ prof: this.prof, set: this.set, who: this.who })); } catch (e) { } },
  save() { this.keep(); clearTimeout(this.tm); this.tm = setTimeout(() => this.push(), 1500); },
  stars(kind, id) { return this.me[kind][id] || 0; },
  done(kind, id, n) { const m = this.me; m[kind][id] = Math.max(m[kind][id] || 0, n); const d = new Date(), k = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); m.days[k] = (m.days[k] || 0) + 1; this.save(); },
  addArt(a) { this.art.unshift(a); while (this.art.length > 40) this.art.pop(); this.saveArt(); },
  saveArt() { for (let n = 0; n < 12; n++) { try { localStorage.setItem('dingdongArt', JSON.stringify(this.art)); return true; } catch (e) { if (this.art.length < 2) return false; this.art.pop(); } } return false; },
  // t는 진도를 처음으로 돌린 때. 더 늦게 돌린 쪽을 따른다
  merge(o) { for (const k of ['a', 'b']) { const q = o && o[k], t = q && q.t || 0; if (!q || t < this.prof[k].t) continue; if (t > this.prof[k].t) { this.prof[k] = blank().a; this.prof[k].t = t; } for (const f of ['p', 'd', 's', 'days', 'miss']) { const from = q[f] || {}, to = this.prof[k][f]; for (const i in from) if (typeof from[i] === 'number') to[i] = Math.max(to[i] || 0, from[i]); } } },
  async link() {
    try {
      if (!window.claude || !claude.use) return;
      claude.use('tts').then(t => { claudeTts = t; }, () => { });
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return;
      const id = await user.id(); if (!id) return;
      const doc = db.doc('data/users/' + id + '/dingdong'), s = await doc.get(); if (!s.exists && s.metadata && s.metadata.fromCache) return;
      if (s.exists) this.merge(s.data().prof); this.doc = doc; this.save();
    } catch (e) { }
  },
  async push() { // 다른 기기가 먼저 남긴 진도를 합친 뒤에 남긴다
    if (!this.doc) return; if (this.busy) { this.more = 1; return; } this.busy = true;
    try { const s = await this.doc.get(); if (s.exists) { this.merge(s.data().prof); this.keep(); } await this.doc.set({ prof: JSON.parse(JSON.stringify(this.prof)) }); } catch (e) { }
    this.busy = false; if (this.more) { this.more = 0; this.save(); }
  }
};

// ── 축하 종이
function party(n, x, y) { if (calm()) n = Math.min(n, 12); for (let i = 0; i < n; i++) confetti.push({ x: x == null ? Math.random() * W : x, y: y == null ? -20 - Math.random() * H * .4 : y, vx: (Math.random() - .5) * (x == null ? 60 : 420), vy: x == null ? 120 + Math.random() * 120 : -Math.random() * 420, r: Math.random() * 6, s: 6 + Math.random() * 8, c: pick([C.rose, C.gold, C.mint, C.skyD, '#8088f5', C.orange]), k: i % 3, life: 4 }); }
function drawConfetti() {
  confetti = confetti.filter(p => p.life > 0 && p.y < H + 30);
  for (const p of confetti) { p.life -= dt; p.vy += 380 * dt * (p.vy < 160 ? 1 : 0); p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 4; g.save(); g.globalAlpha = clamp(p.life, 0, 1); g.translate(p.x, p.y); g.rotate(p.r); if (p.k === 0) star(0, 0, p.s * .8, p.c); else if (p.k === 1) { circ(0, 0, p.s * .45); fill(p.c); } else { rr(-p.s / 2, -p.s / 3, p.s, p.s * .6, 2); fill(p.c); } g.restore(); }
}
