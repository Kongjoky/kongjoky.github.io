'use strict';
// 딩동쓱싹 — 화면, 입력, 글자, 목소리, 저장. 모든 화면은 캔버스 하나에 그린다.
const C = { ink: '#2d2b45', pink: '#eed9d0', pinkD: '#c98f84', rose: '#b4526a', cream: '#f7f1e6', butter: '#f1e2bd', gold: '#d2a546',
  sky: '#d3e0e4', skyD: '#5b84a0', mint: '#47806f', mintL: '#d6e5db', white: '#fffdf8', grass: '#8ea887', grassD: '#5f7f66', gray: '#a79fae', orange: '#cf8a55', line: 'rgba(45,43,69,.13)', dim: '#7d768c' };
// 도레미 색 (도, 도#, 레, ...): 보석처럼 차분한 색
const NC = ['#bf4b58', '#9c3c4b', '#d5824a', '#b0653a', '#cfa238', '#5c9a68', '#467a54', '#4689a8', '#376d89', '#6668ab', '#504f8e', '#a5608f'];
const SOL = ['도', '도#', '레', '미♭', '미', '파', '파#', '솔', '라♭', '라', '시♭', '시'];
const ABC = ['C', 'C#', 'D', 'E♭', 'E', 'F', 'F#', 'G', 'A♭', 'A', 'B♭', 'B'];
const FONT = 'GowunD, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif', SERIF = 'GowunB, "Nanum Myeongjo", "AppleMyungjo", serif'; let FF = FONT; // FF: 지금 쓰는 글꼴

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
  const ae = document.activeElement; if (ae && ae.tagName === 'INPUT' && Math.abs((window.innerWidth || 360) - W) < 2) { cv.style.height = H + 'px'; return; } cv.style.height = ''; // 글자판이 올라온 동안은 화면을 그대로 둔다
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
function star(x, y, r, c, line) { // 살짝 부푼 별. line이 있으면 가는 테두리
  g.beginPath(); for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .5 : r, b = a - Math.PI / 10, m = r * .69; const px = x + Math.cos(a) * q, py = y + Math.sin(a) * q; if (!i) g.moveTo(px, py); else g.quadraticCurveTo(x + Math.cos(b) * m, y + Math.sin(b) * m, px, py); } g.closePath(); g.lineJoin = 'round';
  if (c === C.gold) { const q = g.createLinearGradient(x - r, y - r, x + r, y + r); q.addColorStop(0, '#f3dc9a'); q.addColorStop(.5, '#d9ae4e'); q.addColorStop(1, '#a87a2c'); g.fillStyle = q; g.fill(); stroke('rgba(122,84,28,.55)', Math.max(.8, r * .06)); return; } if (c) fill(c); if (line) stroke(line === C.ink ? 'rgba(45,43,69,.3)' : line, Math.max(1, r * .08)); }
function heart(x, y, r, c) { g.beginPath(); g.moveTo(x, y + r * .9); g.bezierCurveTo(x - r * 1.5, y - r * .1, x - r * .8, y - r * 1.1, x, y - r * .35); g.bezierCurveTo(x + r * .8, y - r * 1.1, x + r * 1.5, y - r * .1, x, y + r * .9); fill(c); }
function wrap(s, size, max) {
  s = tr(s);   g.font = size + 'px ' + FF; const out = [];
  for (const para of String(s).split('\n')) {
    let line = '';
    for (const w of para.split(' ')) { const n = line ? line + ' ' + w : w; if (line && g.measureText(n).width > max) { out.push(line); line = w; } else line = n; }
    out.push(line);
  }
  return out;
}
// 글자: max보다 길면 줄을 바꾸고, rows를 넘으면 글자를 줄인다. o.sf: 명조 제목, o.thin: 가늘게. 그린 높이를 돌려준다
function txt(s, x, y, size, o) {
  s = tr(s); o = o || {}; FF = o.sf ? SERIF : FONT; let lines = o.max ? wrap(s, size, o.max) : [String(s)];
  if (o.max) { let n = 0; while (n++ < 24 && (lines.length > (o.rows || 9) || lines.some(l => g.measureText(l).width > o.max + 1))) { size *= .94; lines = wrap(s, size, o.max); } const ln = lines.length; if (ln > 1 && g.measureText(lines[ln - 1]).width < o.max * .2) for (const q of [.95, .9, .85]) { const t = wrap(s, size * q, o.max); if (t.length < ln) { size *= q; lines = t; break; } } }
  g.font = size + 'px ' + FF; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; const c = o.c || C.ink;
  const lh = size * (o.lh || 1.36), y0 = (o.top ? y + lh / 2 : y - (lines.length - 1) * lh / 2) + size * .03;
  lines.forEach((l, i) => { const yy = y0 + i * lh; g.lineJoin = 'round'; if (o.line) { g.strokeStyle = o.line; g.lineWidth = o.lw || size * .22; g.strokeText(l, x, yy); } g.fillStyle = c; g.fillText(l, x, yy); if (!o.sf && !o.thin) { g.strokeStyle = c; g.lineWidth = size * .036; g.strokeText(l, x, yy); } });
  FF = FONT; return lines.length * lh;
}
function tw(s, size, sf) { g.font = size + 'px ' + (sf ? SERIF : FONT); return g.measureText(tr(s)).width; }

// ── 누르는 곳. 손가락을 떼면 실행된다. 화면에 그리는 순간 자리를 등록한다
function hit(id, x, y, w, h, fn, o) { hits.push(Object.assign({ id, x, y, w, h, fn }, o)); }
// 부드러운 그림자: 옅은 판을 겹친다
function drop(x, y, w, h, r, k) { k = k || 1; for (const q of [[6, 5, .035], [3.5, 3, .05], [1.5, 1.2, .07]]) { rr(x - q[1] * .35 * k, y + q[0] * k * .6, w + q[1] * .7 * k, h + q[0] * k * .5, r + q[1] * k * .5); g.fillStyle = 'rgba(45,43,69,' + q[2] + ')'; g.fill(); } }
// 종이 판 하나
function card(x, y, w, h, r, c, o) { o = o || {}; if (!o.flat) drop(x, y, w, h, r, o.k); rr(x, y, w, h, r); fill(c || C.white); if (o.edge !== 0) stroke(o.edge || C.line, 1); }
const PAPER = '#fbf6ea';
// 말풍선. ty가 있으면 왼쪽에 꼬리
function speech(x, y, w, h, ty) { drop(x, y, w, h, 16, .8); if (ty) { poly([[x + 3, ty - 9], [x - 10, ty + 1], [x + 3, ty + 9]], 1); fill(C.white); } rr(x, y, w, h, 16); fill(C.white); }
function btn(id, x, y, w, h, o) {
  const p = pressed[id] ? .965 : o.pulse && !calm() ? 1 + Math.sin(T * 3.4) * .012 : 1, r = o.r == null ? Math.min(w, h) / 2 : Math.min(o.r, h / 2), c = o.c || C.white;
  g.save(); g.translate(x + w / 2, y + h / 2); g.scale(p, p); g.translate(-w / 2, -h / 2);
  if (o.off) g.globalAlpha *= .35;
  if (!o.bare) { if (!o.flat) drop(0, 0, w, h, r, pressed[id] ? .5 : 1); rr(0, 0, w, h, r); fill(c); stroke(o.ring || C.line, o.ring ? 2.5 : 1); }
  const ih = o.t && !o.col ? Math.min(h, w * .36) : h, s = o.ic ? o.is || Math.min(w, ih) * .46 : 0;
  if (o.t && !o.col) { let z = o.z || h * .34; const gp = s * .42, room = w - h * .42 - (s ? s + gp : 0); FF = o.sf ? SERIF : FONT; let tl = tw(o.t, z, o.sf); if (tl > room && (o.rows || 1) < 2) { z *= Math.max(.5, room / tl); tl = tw(o.t, z, o.sf); } FF = FONT; if (o.rows > 1) tl = Math.min(tl, room); const x0 = (w - tl - (s ? s + gp : 0)) / 2; if (s) icon(o.ic, x0 + s / 2, h / 2, s, o.ink || C.ink); txt(o.t, x0 + (s ? s + gp : 0) + tl / 2, h / 2, z, { c: o.ink, sf: o.sf, max: o.rows > 1 ? room : 0, rows: o.rows }); }
  else { if (o.ic) icon(o.ic, w / 2, o.t ? h * .38 : h / 2, s, o.ink || C.ink); if (o.t) txt(o.t, w / 2, h * .79, o.z || h * .2, { c: o.ink, max: w - 6, rows: 1 }); }
  if (o.draw) o.draw(w, h);
  g.restore();
  if (!o.off) hit(id, x, y, w, h + 3, o.fn, o);
}
function shade(hex, k) { if (hex.length === 4) hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3]; const n = parseInt(hex.slice(1), 16), f = v => clamp(Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k), 0, 255); return '#' + ((1 << 24) + (f(n >> 16) << 16) + (f(n >> 8 & 255) << 8) + f(n & 255)).toString(16).slice(1); }

// ── 손가락 입력 (여러 손가락 가능)
const ptr = {};
function pos(e) { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, id: e.pointerId, pressure: e.pressure, type: e.pointerType || '', size: Math.max(e.width || 0, e.height || 0) }; }
let penAt = -99, pens = 0; // 펜을 마지막으로 쓴 때, 지금 닿아 있는 펜. 펜을 쓰는 동안 손바닥은 무시한다
function onDown(e) {
  if (e.preventDefault) e.preventDefault(); wake(); const p = pos(e); if (p.type === 'pen') { penAt = T; pens++; } else if (p.type === 'touch' && pens > 0) return;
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
  if (e.pointerType === 'pen') penAt = T; for (const v of evs) { const p = pos(v); p.id = e.pointerId; if (scene && scene.move) scene.move(p); }
}
function onUp(e, cancel) {
  const q = ptr[e.pointerId]; if (!q) return; delete ptr[e.pointerId]; const p = pos(e); if (p.type === 'pen') { penAt = T; pens = Math.max(0, pens - 1); }
  if (q.b) {
    delete pressed[q.b.id]; const b = q.b; if (b.release) b.release();
    if (!cancel && !q.moved && b.fn && p.x > b.x - 24 && p.x < b.x + b.w + 24 && p.y > b.y - 24 && p.y < b.y + b.h + 24) { if (!b.quiet) sfx('tap'); b.fn(p); }
    if (!b.scroll) return;
  }
  if (scene && scene.up) scene.up(p);
}

// ── 목소리: 기기에 있는 그 언어의 목소리, 없으면 Claude 목소리
let installer = null; // 브라우저가 건네준 설치 창
let reader = null, claudeTts = null, sayId = 0, talking = false, talkEnd = 0;
function findVoice() {
  try {
    const v = speechSynthesis.getVoices(), en = LANG !== 'ko', f = (a, b) => v.find(x => a.test(x.lang) && (!b || b.test(x.name)));
    reader = (en ? f(/^en[-_]?US/i, /samantha|google|aria|jenny|ava/i) || f(/^en[-_]?US/i) || f(/^en/i) : f(/ko/i, /yuna|google|heami|sunhi|유나/i) || f(/^ko/i)) || reader;
  } catch (e) { }
}
const speakable = s => s.replace(/♭/g, tr(' 플랫')).replace(/#/g, tr(' 샵')).replace(/[“”"『』★♪()]/g, ' ').replace(/[·/]/g, ', ').replace(/\s+/g, ' ').trim();
function hush() { sayId++; talking = false; try { if (window.DDApp) DDApp.stop(); } catch (e) { } try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { } try { if (claudeTts) claudeTts.stop(); } catch (e) { } }
// 말하고, 다 말하면 then을 부른다. 목소리가 안 나와도 글 읽을 시간만큼 지나면 이어 간다
function say(s, then) {
  hush(); s = tr(s); const en = LANG !== 'ko', id = sayId, guess = 700 + s.length * (en ? 64 : 135), t0 = Date.now(); let done = false;
  const end = () => { if (done || id !== sayId) return; done = true; talking = false; talkEnd = T; if (then) then(); };
  talking = true; talkEnd = T + guess / 1000;
  if (!Store.set.voice) return setTimeout(end, Math.min(guess * .6, 2600));
  const text = speakable(s);
  if (window.DDApp) { try { if (DDApp.speak(text, en ? 'en' : 'ko', id)) { say.app = { id, end }; setTimeout(end, guess * 2 + 2500); return; } } catch (e) { } }
  const byClaude = () => { if (!claudeTts) return false; claudeTts.speak(text, { language: en ? 'en' : 'ko', rate: .95 }).then(end, () => setTimeout(end, Math.max(0, guess - (Date.now() - t0)))); setTimeout(end, guess * 2.6 + 4000); return true; };
  if (window.speechSynthesis) { if (!reader) findVoice(); }
  if (reader) {
    try {
      const u = new SpeechSynthesisUtterance(text); u.lang = en ? reader.lang : 'ko-KR'; u.voice = reader; u.rate = .95; u.pitch = 1.15; u.volume = 1;
      u.onend = end; u.onerror = () => { if (id === sayId && !byClaude()) setTimeout(end, 400); };
      say.keep = u; speechSynthesis.speak(u); setTimeout(end, guess * 2 + 2500); return;
    } catch (e) { }
  }
  if (!byClaude()) setTimeout(end, guess * .8);
}

// ── 저장: 이 기기. Claude 안에서 열면 본인만 보는 곳에도 진도를 남겨 다른 기기와 이어진다
const one = () => ({ t: 0, p: {}, d: {}, s: {}, miss: {}, days: {} }), NAMES = new Set(); let WHO = []; // WHO: 지금 있는 아이들. 지운 아이는 x만 남겨 다른 기기에서도 사라지게 한다
const used = m => m && !m.x && (m.nm || ['p', 'd', 's', 'days'].some(f => Object.keys(m[f] || {}).length) || m.lp != null || m.ld != null);
const Store = {
  prof: {}, who: '', set: { voice: true, open: false, label: true, tempo: 1, inst: '' }, art: [], doc: null,
  load() {
    try { const s = JSON.parse(localStorage.getItem('dingdong1') || 'null'); if (s) { Object.assign(this.set, s.set); this.who = s.who || ''; for (const k in s.prof || {}) if (s.prof[k].x || used(s.prof[k])) this.prof[k] = Object.assign(one(), s.prof[k]); } } catch (e) { }
    try { this.art = JSON.parse(localStorage.getItem('dingdongArt') || '[]'); } catch (e) { this.art = []; }
    for (const k in this.prof) upgrade(this.prof[k]); this.names();
  },
  get me() { return this.prof[this.who] || (this.nobody = this.nobody || one()); },
  names() { WHO = Object.keys(this.prof).filter(k => !this.prof[k].x).sort((a, b) => (this.prof[a].born || 0) - (this.prof[b].born || 0) || (a < b ? -1 : 1)); if (!WHO.includes(this.who)) this.who = WHO[0] || ''; NAMES.clear(); for (const k of WHO) if (this.prof[k].nm) NAMES.add(this.prof[k].nm); TRC.clear(); },
  add() { const k = 'u' + Date.now().toString(36); this.prof[k] = one(); this.prof[k].born = Date.now(); return k; },
  drop(k) { this.prof[k] = Object.assign(one(), { t: Date.now(), x: 1 }); Pets.wipe(k); this.art = this.art.filter(a => a.w !== k); this.saveArt(); this.names(); this.save(); },
  keep() { try { localStorage.setItem('dingdong1', JSON.stringify({ prof: this.prof, set: this.set, who: this.who })); } catch (e) { } },
  save() { this.keep(); clearTimeout(this.tm); this.tm = setTimeout(() => this.push(), 1500); },
  stars(kind, id) { return this.me[kind][id] || 0; },
  done(kind, id, n, who) { const m = who ? this.prof[who] : this.me; if (!m) return; /* 같이 논 동물 친구는 기록이 없다 */ if (!who || who === this.who) this.fresh = !m[kind][id]; m[kind][id] = Math.max(m[kind][id] || 0, n); const d = new Date(), k = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); m.days[k] = (m.days[k] || 0) + 1; this.save(); },
  addArt(a) { this.art.unshift(a); while (this.art.length > 40) this.art.pop(); this.saveArt(); },
  saveArt() { for (let n = 0; n < 12; n++) { try { localStorage.setItem('dingdongArt', JSON.stringify(this.art)); return true; } catch (e) { if (this.art.length < 2) return false; this.art.pop(); } } return false; },
  // t는 진도를 처음으로 돌린 때. 더 늦게 돌린 쪽을 따른다. lt는 단계를 고른 때
  merge(o) {
    for (const k in o || {}) {
      const q = o[k], t = q && q.t || 0; if (!q || !/^[a-d]$|^u[0-9a-z]+$/.test(k) || (!this.prof[k] && !q.x && !used(q))) continue; if (!this.prof[k]) this.prof[k] = one(); if (t < this.prof[k].t) continue; if (t > this.prof[k].t) { const w = this.prof[k]; this.prof[k] = one(); this.prof[k].t = t; if (q.x) { this.prof[k].x = 1; continue; } for (const f of ['nm', 'av', 'at', 'born']) if (w[f] != null) this.prof[k][f] = w[f]; } const m = this.prof[k]; if (m.x) continue;
      if (typeof q.nm === 'string' && q.nm && (q.at || 0) > (m.at || 0)) { m.nm = q.nm.slice(0, 10); m.av = q.av ? cleanAv(q.av) : m.av; m.at = q.at; } if (+q.born && !m.born) m.born = +q.born;
      for (const f of ['p', 'd', 's', 'days', 'miss']) { const from = q[f] || {}, to = m[f]; for (const i in from) if (typeof from[i] === 'number') to[i] = Math.max(to[i] || 0, from[i]); }
      for (const f of ['lp', 'ld']) if ([0, 1, 2, 3].includes(q[f]) && (m[f] == null || (q.lt || 0) > (m.lt || 0))) m[f] = q[f]; if (+q.rd) m.rd = Math.max(m.rd || 0, +q.rd); m.lt = Math.max(m.lt || 0, +q.lt || 0) || undefined; upgrade(m);
    }
    this.names();
  },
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
function party(n, x, y) { if (calm()) n = Math.min(n, 12); for (let i = 0; i < n; i++) confetti.push({ x: x == null ? Math.random() * W : x, y: y == null ? -20 - Math.random() * H * .4 : y, vx: (Math.random() - .5) * (x == null ? 60 : 420), vy: x == null ? 120 + Math.random() * 120 : -Math.random() * 420, r: Math.random() * 6, s: 4 + Math.random() * 6, c: pick([C.gold, C.gold, '#e9cf8d', C.rose, '#8fb3a5', '#8aa3c0']), k: i % 3, life: 4 }); }
function drawConfetti() {
  confetti = confetti.filter(p => p.life > 0 && p.y < H + 30);
  for (const p of confetti) { p.life -= dt; p.vy += 380 * dt * (p.vy < 160 ? 1 : 0); p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 4; g.save(); g.globalAlpha = clamp(p.life, 0, 1); g.translate(p.x, p.y); g.rotate(p.r); if (p.k === 0) star(0, 0, p.s * .8, p.c); else if (p.k === 1) { circ(0, 0, p.s * .45); fill(p.c); } else { rr(-p.s / 2, -p.s / 3, p.s, p.s * .6, 2); fill(p.c); } g.restore(); }
}
