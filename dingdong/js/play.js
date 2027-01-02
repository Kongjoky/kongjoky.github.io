'use strict';
// 꾸준히 놀러 오고 싶은 것들: 우리 정원, 달빛 그림책, 둘이 함께, 마당 선물. 모두 배운 기록에서 바로 만든다. 쉬어도 줄지 않는다
const FULL = { a: 'cat', b: 'fox', c: 'rabbitF', d: 'owlF' }, allDone = (k, id) => WHO.filter(w => Store.prof[w][k][id]);
// 토끼와 부엉이의 온몸
Object.assign(BODY, {
  rabbitF(p) {
    const F = '#d9cdbf', V = '#7f78a8'; ell(13, -14, 6, 5.6); fill('#f5eee0'); for (const k of [-1, 1]) { g.save(); g.scale(k, 1); paint('M2.2,-20 L2.6,-4 C2.4,-1 3.6,0 7,0 C12,0 13.4,-1.6 11,-4.6 L10.6,-20 Z', F, [2, -20, 13, 0], { b: .28 }); g.restore(); }
    paint('M-9,-50 C-15,-44 -18,-28 -20,-14 C-10,-9.6 10,-9.6 20,-14 C18,-28 15,-44 9,-50 Z', V, [-20, -50, 20, -10], { a: .4, b: .4, in() { for (let j = 0; j < 9; j++) { circ(-16 + j * 4, -15 + (j % 2) * 1.2, 1); fill('#f1e2bd'); } hair([[-8, -40, -12, -26, -13, -14], [8, -40, 12, -26, 13, -14], [0, -36, 1, -24, 0, -12]], '#4f4a78', .6, .5); } });
    const A = LIFT[p.arm] || LIFT['']; sleeve(-1, A[0], V, F, '#f1e2bd'); sleeve(1, A[1], V, F, '#f1e2bd'); g.save(); g.beginPath(); g.rect(-60, -140, 120, 92); g.clip(); BODY.rabbit(p); g.restore();
  },
  owlF(p) {
    const F = '#8c6a50'; for (const k of [-1, 1]) for (const j of [-1, 0, 1]) { g.beginPath(); g.moveTo(k * 7, -7); g.lineTo(k * 7 + j * 3.4, -.6); stroke('#c98f3c', 2.4); }
    paint('M-13,-52 C-22,-44 -25,-26 -19,-12 C-12,-4 12,-4 19,-12 C25,-26 22,-44 13,-52 Z', F, [-24, -52, 24, -4], { a: .4, b: .4 }); paint('M-9,-50 C-15,-40 -16,-22 -11,-11 C-6,-6 6,-6 11,-11 C16,-22 15,-40 9,-50 Z', '#efe0c6', [-16, -50, 16, -6], { in() { for (let j = 0; j < 6; j++) hair([-10, -5, 0, 5, 10].map(x => [x - 1.8 + (j % 2) * 2.4, -44 + j * 6, x + (j % 2) * 2.4, -41 + j * 6, x + 1.8 + (j % 2) * 2.4, -44 + j * 6]), '#a98a66', .8, .8); } });
    const A = LIFT[p.arm] || LIFT['']; for (const k of [-1, 1]) { g.save(); g.translate(k * 15, -45); g.rotate(k * lerp(.1, -2.1, A[k < 0 ? 0 : 1])); g.scale(k, 1); paint('M-3,-3 C7,-2 10,14 4,31 C-1,27 -6,12 -3,-3 Z', '#74543d', [-6, -3, 10, 31], { a: .35, b: .4 }); hair([[1, 6, 4, 14, 3, 24], [-1, 8, 0, 15, 1, 22]], '#4d3526', .7, .6); g.restore(); }
    g.save(); g.beginPath(); g.rect(-60, -140, 120, 88); g.clip(); BODY.owl(p); g.restore(); paint('M-11,-53.4 C-6,-49 6,-49 11,-53.4 L9,-48 C4,-45.6 -4,-45.6 -9,-48 Z', '#47806f', [-11, -54, 11, -45], { a: .4 });
  }
});

// ── 악기 소리: 마당 선물로 늘어난다
const INST = [['piano', '피아노'], ['box', '오르골'], ['mari', '마림바'], ['harp', '하프'], ['bells', '종'], ['flute', '피리'], ['guitar', '기타'], ['organ', '오르간'], ['glass', '유리잔']];
function synth(f, v, at, dec, parts, type) { const t = AC.currentTime + .002, a = AC.createGain(); a.gain.setValueAtTime(.0001, t); a.gain.linearRampToValueAtTime(v, t + at); a.gain.exponentialRampToValueAtTime(.0001, t + at + dec); out(a); for (const [k, w, d] of parts) { const o = AC.createOscillator(), b = AC.createGain(); o.type = type || 'sine'; o.frequency.value = f * k; b.gain.setValueAtTime(w, t); if (d) b.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(b); b.connect(a); o.start(t); o.stop(t + at + dec + .05); } return { stop() { try { a.gain.cancelScheduledValues(AC.currentTime); a.gain.setTargetAtTime(.0001, AC.currentTime, .09); } catch (e) { } } }; }
function voice(kind, m) {
  if (!AC || !kind || kind === 'piano') return playNote(m, .85); const f = hz(m); try {
    if (kind === 'box') return synth(f * 2, .3, .003, 1.9, [[1, 1], [3.01, .22, .5], [5.4, .1, .18]]);
    if (kind === 'mari') return synth(f, .5, .003, .8, [[1, 1], [3.93, .3, .12], [9.2, .08, .05]]);
    if (kind === 'harp') return synth(f, .34, .004, 1.7, [[1, 1], [2, .5, .9], [3, .24, .5], [4, .12, .3]], 'triangle');
    if (kind === 'bells') return synth(f, .28, .003, 2.6, [[1, 1], [2.76, .5, 1.2], [5.4, .28, .6], [.5, .3]]);
    if (kind === 'flute') return synth(f, .26, .07, 1.5, [[1, 1], [2, .16], [3, .05]]);
    if (kind === 'guitar') return synth(f, .3, .003, 1.4, [[1, 1, 1.2], [2, .6, .6], [3, .4, .35], [4, .2, .2], [5, .12, .15]], 'triangle');
    if (kind === 'organ') return synth(f, .16, .03, 1.9, [[1, 1], [2, .7], [4, .4], [.5, .5]]);
    return synth(f * 2, .2, .12, 2.4, [[1, 1], [1.006, .7], [2.01, .12]]);
  } catch (e) { return { stop() { } }; }
}

// ── 마당 선물: 단계마다 둘째, 넷째, 여섯째 마당을 마치면 받는다. 무엇을 받을지 미리 보인다
const GIFT = {
  p: [[['inst', 'box'], ['room', 'forest'], ['inst', 'mari']], [['inst', 'harp'], ['room', 'sea'], ['inst', 'bells']], [['inst', 'flute'], ['room', 'dusk'], ['inst', 'guitar']], [['inst', 'organ'], ['room', 'night'], ['inst', 'glass']]],
  d: [[['bg', 'sky', 'meadow'], ['brush', 'rain'], ['bg', 'forest', 'garden']], [['bg', 'sea', 'waves'], ['brush', 'spark'], ['bg', 'snow', 'party']], [['bg', 'stage', 'dusk'], ['brush', 'crayon'], ['bg', 'room']], [['bg', 'space'], ['brush', 'bubble'], ['bg', 'night']]]
};
const BRUSHN = { soft: '붓', rain: '무지개 붓', spark: '반짝이 붓', crayon: '크레용', bubble: '비눗방울 붓' };
const giftName = q => q[0] === 'inst' ? INST.find(i => i[0] === q[1])[1] + ' 소리' : q[0] === 'room' ? SCENE[q[1]][0] + ' 무대' : q[0] === 'bg' ? SCENE[q[1]][0] + ' 배경' : BRUSHN[q[1]];
const giftIcon = q => q[0] === 'inst' ? 'notes' : q[0] === 'room' ? 'stage' : q[0] === 'bg' ? 'pic' : 'brush';
const unitDone = (k, lv, u, m) => { m = m || Store.me; return LIST(k, lv).slice(u * 4, u * 4 + 4).every(l => m[k][l.id]); };
const giftAt = (k, lv, u) => u % 2 ? GIFT[k][lv][(u - 1) / 2] : null;
function gifts(type) { const out = []; for (const k of ['p', 'd']) GIFT[k].forEach((L, lv) => L.forEach((q, i) => { if (q[0] === type && (Store.set.open || unitDone(k, lv, i * 2 + 1))) out.push(...q.slice(1)); })); return out; }

// 아직 못 받은 선물을 어디서 받는지
function howGift(type, id) { for (const k of ['p', 'd']) for (let lv = 0; lv < 4; lv++) for (let i = 0; i < 3; i++) { const q = GIFT[k][lv][i]; if (q[0] === type && q.slice(1).includes(id)) return LV[lv].t + ' 단계의 ‘' + UNIT[k][lv][i * 2 + 1] + '’ 마당을 마치면 받을 수 있어!'; } return ''; }

// ── 그림 보관함: 아이가 그린 그림을 오려서 이 기기에 둔다 (정원에서 쓴다)
const Pets = {
  m: {}, db: null,
  open() { try { const r = indexedDB.open('dingdong', 1); r.onupgradeneeded = () => r.result.createObjectStore('pets'); r.onsuccess = () => { this.db = r.result; const c = this.db.transaction('pets').objectStore('pets').openCursor(); c.onsuccess = () => { const q = c.result; if (q) { this.load(q.key, q.value); q.continue(); } }; }; } catch (e) { } },
  load(k, url) { try { const im = new Image(); im.onload = () => { this.m[k] = im; }; im.src = url; } catch (e) { } },
  put(w, id, cvs) { const k = w + ':' + id; this.m[k] = cvs; try { const u = cvs.toDataURL('image/webp', .8); if (this.db) this.db.transaction('pets', 'readwrite').objectStore('pets').put(u, k); } catch (e) { } },
  wipe(w) { for (const k of Object.keys(this.m)) if (k.split(':')[0] === w) { delete this.m[k]; try { if (this.db) this.db.transaction('pets', 'readwrite').objectStore('pets').delete(k); } catch (e) { } } }
};

// ── 우리 정원: 피아노 레슨은 그 노래를 부르는 꽃으로, 그림 레슨은 살아 움직이는 친구로 자란다. 네 아이가 함께 가꾼다
const SKYP = 'ad2 ad1 ad13 nd3 ad26 ad30 nd5 bd18'.split(' '), SEAP = 'ad8 bd1 ad40 ad39 nd4 bd22 ad46'.split(' '), FRAMEP = 'ad16 ad24 bd9 bd10 nd8 ad35 bd20 bd25 bd26 bd30 bd35 bd37 nd9 bd36 bd42 bd44 bd40 ad48 bd48'.split(' ');
const HABIT = id => SKYP.includes(id) ? 'sky' : SEAP.includes(id) ? 'sea' : FRAMEP.includes(id) ? 'frame' : 'ground';
const grown = () => WHO.reduce((a, w) => a + ['p', 'd'].reduce((b, k) => b + ORDER[k].reduce((c, L) => c + L.filter(id => Store.prof[w][k][id]).length, 0), 0), 0);
// 함께 마친 레슨 수로 늘어나는 정원 장식. 자리는 [뜰, 가로, 세로]
const DECO = [[3, '긴 의자', 0, .17, .5], [6, '나비 떼', 0, .5, .4], [12, '등불 줄', 0, .5, .3], [20, '새집', 1, .14, .5], [30, '분수', 0, .46, .84], [45, '그네', 1, .86, .5], [65, '풍차', 2, .5, .5], [90, '회전목마', 3, .5, .5], [130, '무지개 다리', 2, .53, .84], [170, '관람차', 3, .16, .5]];
const DRAWD = {
  '긴 의자'() { for (const x of [-26, 22]) { rr(x, -14, 4, 14, 1); fill('#6a4636'); } for (const y of [-32, -25]) { rr(-30, y, 60, 5, 2); g.fillStyle = lin(0, y, 0, y + 5, ['#c08a5c', '#99673f']); g.fill(); } rr(-32, -17, 64, 5, 2); fill('#b27d50'); for (const x of [-24, 20]) { rr(x, -33, 3, 18, 1); fill('#8a5f47'); } },
  '새집'() { rr(-2, -40, 4, 40, 1); fill('#8a5f47'); rr(-15, -68, 30, 30, 3); g.fillStyle = lin(-15, 0, 15, 0, ['#f0e2c4', '#cdb48e']); g.fill(); poly([[-20, -66], [0, -86], [20, -66]], 1); g.fillStyle = lin(-20, 0, 20, 0, ['#c9647a', '#96405a']); g.fill(); circ(0, -54, 6); fill('#4a3340'); rr(-1.5, -45, 3, 7, 1); fill('#8a5f47'); },
  '분수'() { ell(0, 0, 44, 11); fill('#8f93a8'); ell(0, -3, 44, 11); fill('#d9d8dc'); ell(0, -3, 38, 8.6); g.fillStyle = lin(-38, 0, 38, 0, ['#a9dcea', '#6fb2cc']); g.fill(); rr(-4, -32, 8, 30, 2); g.fillStyle = lin(-4, 0, 4, 0, ['#eceaea', '#a9aabc']); g.fill(); ell(0, -31, 19, 5); fill('#c4c5d0'); ell(0, -32.5, 19, 5); fill('#e6e4e6'); ell(0, -32.5, 15, 3.6); fill('#8fcbdd'); for (let j = 0; j < 9; j++) { const a = (j - 4) * .19, k = calm() ? .5 : (T * .9 + j * .31) % 1, v = 15; circ(a * 46 * k, -36 - Math.sin(k * Math.PI) * v + k * 30, 1.5); fill('rgba(214,241,250,.9)'); circ(a * 46 * ((k + .5) % 1), -36 - Math.sin(((k + .5) % 1) * Math.PI) * v + ((k + .5) % 1) * 30, 1.2); fill('rgba(255,255,255,.8)'); } },
  '그네'() { const a = calm() ? 0 : Math.sin(T * 1.6) * .22; for (const x of [-26, 26]) { g.beginPath(); g.moveTo(x - 8, 0); g.lineTo(x * .9, -76); g.lineTo(x + 8, 0); stroke('#9a6b48', 4); } g.beginPath(); g.moveTo(-28, -76); g.lineTo(28, -76); stroke('#b27d50', 5); g.save(); g.translate(0, -75); g.rotate(a); for (const x of [-9, 9]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 52); stroke('#6a5a66', 1.4); } rr(-13, 51, 26, 5, 2); fill('#c9647a'); g.restore(); },
  '풍차'() { poly([[-17, 0], [-10, -62], [10, -62], [17, 0]], 1); g.fillStyle = lin(-16, 0, 16, 0, ['#f6ead2', '#c9b290']); g.fill(); poly([[-13, -60], [0, -80], [13, -60]], 1); fill('#b4526a'); rr(-5, -18, 10, 18, 5); fill('#8a5f47'); circ(0, -36, 4); fill('#7fb0c8'); g.save(); g.translate(0, -62); g.rotate(calm() ? .4 : T * .5); for (let i = 0; i < 4; i++) { g.rotate(TAU / 4); rr(-1.4, -42, 2.8, 42, 1); fill('#8a5f47'); rr(1.4, -41, 10, 30, 1); g.fillStyle = 'rgba(255,250,236,.94)'; g.fill(); stroke('#c7ad8a', .8); } circ(0, 0, 3.4); fill('#d2a546'); g.restore(); },
  '회전목마'() { ell(0, 0, 50, 9); fill('#8f6a72'); ell(0, -4, 50, 9); fill('#e9d3ad'); const t = calm() ? 0 : T * .5, H4 = Array.from({ length: 6 }, (_, i) => { const a = t + i * TAU / 6; return [Math.sin(a) * 38, Math.cos(a), i]; }).sort((a, b) => a[1] - b[1]); rr(-4, -64, 8, 60, 1); fill('#d2a546'); for (const q of H4) { const y = -22 + Math.sin(t * 3 + q[2] * 2) * 4 + q[1] * 4, s = .8 + q[1] * .16; g.beginPath(); g.moveTo(q[0], -62); g.lineTo(q[0], -6 + q[1] * 4); stroke('#c9a45a', 1.3); g.save(); g.translate(q[0], y); g.scale(s, s); const c = ['#f4efe8', '#e8a0ae', '#a9c8dc', '#f0cd7c', '#c3b2e0', '#a8d0b0'][q[2]]; ell(0, 0, 9, 5); fill(c); poly([[5, -2], [11, -13], [15, -11], [13, -7], [9, 2]], 1); fill(c); for (const x of [-6, -2, 3, 6]) { rr(x, 2, 2, 8, 1); fill(shade(c, -.12)); } g.restore(); } for (let i = 0; i < 8; i++) { const x0 = -54 + i * 13.5; poly([[0, -92], [x0, -62], [x0 + 13.5, -62]], 1); fill(i % 2 ? '#fbf3e2' : '#b4526a'); } for (let i = 0; i < 8; i++) { circ(-47 + i * 13.5, -61, 6.7); fill(i % 2 ? '#b4526a' : '#fbf3e2'); } circ(0, -94, 3.6); fill('#d2a546'); },
  '무지개 다리'() { ['#c9596a', '#dd8f5a', '#e8c462', '#7fae78', '#5f9fc0', '#8a78b8'].forEach((c, i) => { g.beginPath(); g.ellipse(0, 6, 92 - i * 3.6, 40 - i * 3.6, 0, Math.PI, TAU); stroke(c, 3.9); }); g.beginPath(); g.ellipse(0, 6, 70, 18.4, 0, Math.PI, TAU); stroke('#b27d50', 3); },
  '관람차'() { for (const k of [-1, 1]) { g.beginPath(); g.moveTo(0, -58); g.lineTo(k * 24, 0); stroke('#8a6a8c', 4); } const t = calm() ? 0 : T * .16; circ(0, -58, 42); stroke('#d9b8c6', 3); circ(0, -58, 34); stroke('#e9d8de', 1.6); for (let i = 0; i < 8; i++) { const a = t + i * TAU / 8, x = Math.cos(a) * 42, y = -58 + Math.sin(a) * 42; g.beginPath(); g.moveTo(0, -58); g.lineTo(x, y); stroke('#d9b8c6', 1.4); rr(x - 7, y, 14, 12, 4); fill(['#c9647a', '#d2a546', '#5f9a7a', '#5f8fb8'][i % 4]); rr(x - 5, y + 2, 10, 5, 2); fill('#fdf6e4'); } circ(0, -58, 5); fill('#d2a546'); }
};
class Garden {
  constructor(hi) { this.hi = hi; this.x = null; this.v = 0; this.pop = null; this.fx = []; }
  enter() { const n = grown(); this.n = n; say(this.hi ? (this.hi.k === 'p' ? '새 꽃이 피었어! 톡 건드리면 노래를 불러.' : '네 그림이 정원에 놀러 왔어! 톡 건드려 봐.') : n ? '우리 정원이야. 꽃이랑 그림 친구를 톡톡 건드려 봐!' : '아직 새싹뿐이야. 레슨을 하나 마치면 꽃이 피고 그림 친구가 놀러 와!'); this.t0 = T; }
  leave() { (this.tm || []).forEach(clearTimeout); }
  resize() {
    const s = this.S = clamp(Math.min(H * .165, W * .24), 58, 156), Z = this.ZW = Math.max(s * 9.6, W > H ? W * .98 : 0); this.len = Z * 4; this.it = []; const M = this.top = 12 + 46 * Math.min(U, 1.3); this.hz = Math.max(H * .4, M + s * 1.5);
    const gy = k => lerp(this.hz, H, k); for (let lv = 0; lv < 4; lv++) {
      const X = lv * Z, by = { sky: [], sea: [], frame: [], ground: [] }; LIST('d', lv).forEach(L => by[HABIT(L.id)].push(L));
      const spot = (L, x, y, k, t) => this.it.push({ k: 'd', L, lv, x: X + x * Z, y, s: s * k, t, ph: (L.n * 1.7) % 6 });
      by.sky.forEach((L, i, a) => spot(L, (i + .5) / a.length + (i % 2 ? .02 : -.02), lerp(M + s * .55, this.hz - s * .55, i % 2 ? .82 : .12), .92, 'sky'));
      by.frame.forEach((L, i, a) => spot(L, lerp(.07, .93, a.length < 2 ? .5 : i / (a.length - 1)), this.hz + s * .28 - (a.length > 6 && i % 2 ? s * .0 : 0), a.length > 8 ? .66 : .74, 'frame'));
      by.sea.forEach((L, i, a) => spot(L, (lv ? .53 : .6) + (i - (a.length - 1) / 2) * .1, gy(.68) + (i % 2 ? s * .22 : 0), .84, 'sea'));
      const G = by.ground, r1 = Math.min(7, Math.ceil(G.length * .44)); G.forEach((L, i) => { if (i < r1) return spot(L, (i + .5) / r1, gy(.37), .86, 'ground'); const j = i - r1, c = j % 6, r = Math.floor(j / 6); spot(L, [.055, .15, .245, .8, .885, .965][c], gy(r ? .99 : .7), r ? 1.08 : .98, 'ground'); });
      LIST('p', lv).forEach((L, i) => { const a = i < 12, q = a ? (i + .5) / 12 : 0, t = a ? 0 : Math.PI * (1.06 - (i - 12) / 11 * 1.12), R = seeded(i + lv * 40); this.it.push({ k: 'p', L, lv, x: X + (a ? q * Z + (R() - .5) * s * .3 : .53 * Z + Math.cos(t) * Z * .235), y: a ? gy(.47) + (R() - .5) * s * .16 : gy(.74) + Math.abs(Math.sin(t)) * (H - this.hz) * .235, s: s * (a ? .56 : .6), t: 'flower', c: NC[[0, 2, 4, 5, 7, 9, 11][(i * 3 + lv) % 7]], kd: (i + lv) % 3 }); });
    }
    const n = grown(); DECO.forEach(q => { if (n >= q[0] && DRAWD[q[1]]) this.it.push({ k: 'x', d: q, x: (q[2] + q[3]) * Z, y: ['회전목마', '관람차', '풍차'].includes(q[1]) ? this.hz + s * .16 : q[4] === .5 ? gy(.2) : q[4] === .84 ? gy(.72) : gy(0), s: s * (q[1] === '분수' ? 1 : q[1] === '무지개 다리' ? 1.15 : ['회전목마', '관람차', '풍차'].includes(q[1]) ? 1.9 : .95), t: 'deco' }); });
    const face1 = Store.who; this.it.push({ k: 'who', w: face1, x: (levelOf('p') + .36) * Z, y: gy(.62), s: s * 1.35, t: 'me' });
    this.it.sort((a, b) => a.y - b.y); if (this.x == null) { const h = this.hi && this.it.find(i => i.k === this.hi.k && i.L === this.hi.L); this.f = h; this.x = h ? h.x - W / 2 : levelOf('p') * Z + Z * .5 - W / 2; } this.x = clamp(this.x, 0, Math.max(0, this.len - W)); this.bg = null; this.lawn = null;
  }
  down(p) { this.d = { x: p.x, s: this.x }; this.v = 0; this.lx = p.x; this.to = null; } move(p) { if (this.d) { this.x = this.d.s - (p.x - this.d.x); this.v = (this.lx - p.x) / Math.max(dt, .008); this.lx = p.x; } } up() { this.d = null; }
  // 시각에 따라 하늘이 바뀐다
  sky() { const h = new Date().getHours(), k = h < 6 || h >= 20 ? 'night' : h < 9 ? 'dawn' : h < 17 ? 'day' : 'dusk'; this.night = k === 'night'; return { night: ['#232b55', '#4b5688', '#a590a8', '#4f6a74', '#3a5560', '#2f4a50'], dawn: ['#a9c0dc', '#ecd3cc', '#fbe9cb', '#b7c9b8', '#9fbf94', '#6f9a6a'], day: ['#a3cbe0', '#cfe3e6', '#f6ecd2', '#b4cbb8', '#a2c48e', '#6f9f66'], dusk: ['#8580b4', '#d99fa0', '#f8d4a2', '#a98fa4', '#a3a873', '#6c8257'] }[k]; }
  base() { if (this.bg) return this.bg; const a = this.bg = mkCanvas(W, H), o = g, c = this.sky(), y = this.hz; g = a.getContext('2d'); g.fillStyle = lin(0, 0, 0, y, c.slice(0, 3)); g.fillRect(0, 0, W, y + 2); if (this.night) { dabs(90, 4, R => { circ(R() * W, R() * y * .8, .6 + R() * 1.2); g.fillStyle = 'rgba(255,246,220,' + (.3 + R() * .6) + ')'; g.fill(); }); moon(W * .82, y * .42, Math.min(W, H) * .045); } else clouds([[W * .2, y * .36, W * .09], [W * .62, y * .24, W * .07], [W * .88, y * .5, W * .08]], .62); hills(W, y + 4, y - H * .05, H * .07, c[3], shade(c[3], .2), 3); hills(W, y + 30, y - H * .01, H * .035, shade(c[4], -.08), c[4], 8); g.fillStyle = lin(0, y, 0, H, [c[4], c[5]]); g.fillRect(0, y + 4, W, H); grain(W, H, .5); g = o; return a; }
  who(i) { return i.L ? allDone(i.k, i.L.id) : []; }
  img(i) { const ws = this.who(i), mine = ws.filter(w => Pets.m[w + ':' + i.L.id]), w = mine.length ? mine[(i.turn || 0) % mine.length] : null; i.by = w; return w ? Pets.m[w + ':' + i.L.id] : i.t === 'frame' ? thumb(i.L, 200) : cut(i.L); }
  flower(i, on) {
    const s = i.s, n = this.who(i).length; if (!n) { const im = cached('sprt' + Math.round(s), s, s, w => { g.translate(w / 2, w * .96); g.scale(w / 100, w / 100); ell(0, 0, 17, 5); g.fillStyle = 'rgba(92,66,50,.55)'; g.fill(); paint('M0,-2 C-5,-14 -18,-20 -25,-16 C-22,-6 -11,1 0,-2 Z', '#7fa66b', [-25, -20, 0, 0]); paint('M0,-2 C4,-16 16,-23 23,-19 C21,-8 11,0 0,-2 Z', '#8fb574', [0, -23, 23, 0]); }); g.globalAlpha = .8; g.drawImage(im, i.x - s / 2, i.y - s * .96, s, s); g.globalAlpha = 1; return; }
    const im = cached('flw' + i.c + i.kd + Math.round(s) + n, s * 1.4, s * 1.5, (w, h) => { g.translate(w / 2, h * .97); g.scale(s / 100, s / 100); ell(0, 0, 22, 5); g.fillStyle = 'rgba(30,40,50,.2)'; g.fill(); const P = n < 2 ? [[0, -92, 1]] : n < 3 ? [[-17, -74, .8], [13, -98, .95]] : [[-26, -66, .72], [24, -74, .74], [0, -104, .95]]; for (const [x, y] of P) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(x * .1, y * .5, x, y); stroke('#4f7d55', 4.4); } paint('M0,-8 C-8,-30 -28,-36 -38,-28 C-34,-12 -16,-2 0,-8 Z', '#6d9662', [-38, -36, 0, -2]); paint('M0,-14 C8,-34 26,-40 36,-34 C32,-18 16,-8 0,-14 Z', '#7fa66b', [0, -40, 36, -8]); for (const [x, y, k] of P) { const c = i.c, N = i.kd === 1 ? 5 : i.kd === 2 ? 12 : 8, r = 30 * k; for (let j = 0; j < N; j++) { g.save(); g.translate(x, y); g.rotate(j * TAU / N); ell(0, -r * .66, r * (i.kd === 1 ? .46 : i.kd === 2 ? .2 : .3), r * .56); g.fillStyle = lin(0, -r * 1.2, 0, 0, [shade(c, .45), c]); g.fill(); stroke(rgba('#3d3550', .35), 1.2); g.restore(); } circ(x, y, r * .34); g.fillStyle = rad(x - 3, y - 4, r * .5, ['#ffe9a8', '#d2a040']); g.fill(); stroke(rgba('#3d3550', .35), 1.2); } });
    const a = calm() ? 0 : Math.sin(T * 1.3 + i.x) * .035 + (on ? Math.sin(T * 14) * .09 : 0), q = this.f === i ? back((T - this.t0 - .4) * 1.4) : 1; g.save(); g.translate(i.x, i.y); g.rotate(a); g.scale(q, q); g.drawImage(im, -s * .7, -s * 1.455, s * 1.4, s * 1.5); g.restore();
  }
  pet(i, on) {
    const n = this.who(i).length, s = i.s, t = calm() ? 0 : T, q = this.f === i ? back((T - this.t0 - .4) * 1.4) : 1; if (i.t === 'frame') { const y = i.y - s, sw = Math.sin(t * .9 + i.ph) * .02 + (on ? Math.sin(t * 12) * .05 : 0); g.save(); g.translate(i.x, y); g.rotate(sw); if (n) { const im = this.img(i); g.scale(q, q); drop(-s / 2, 4, s, s, 3, 1); rr(-s / 2, 4, s, s, 3); fill('#fffdf6'); g.drawImage(im, -s * .46, 4 + s * .04, s * .92, s * .92); } else { rr(-s / 2, 4, s, s, 3); g.fillStyle = 'rgba(255,253,246,.3)'; g.fill(); g.setLineDash([5, 5]); stroke('rgba(255,253,246,.75)', 1.4); g.setLineDash([]); } rr(-3, -4, 6, 14, 2); fill('#c98f5c'); g.restore(); return; }
    if (!n) return; const im = this.img(i); let dx = 0, dy = 0, r = 0; if (i.t === 'sky') { dx = Math.sin(t * .35 + i.ph) * s * .22; dy = Math.sin(t * .8 + i.ph) * s * .07; r = Math.sin(t * .6 + i.ph) * .05; } else if (i.t === 'sea') { dx = Math.sin(t * .4 + i.ph) * s * .3; dy = Math.sin(t * 1.2 + i.ph) * s * .05; r = Math.sin(t * 1.2 + i.ph) * .04; } else { r = Math.sin(t * 1.4 + i.ph) * .018; } if (on) { dy -= Math.abs(Math.sin((T - this.pop.t) * 7)) * s * .2; r += Math.sin((T - this.pop.t) * 14) * .05; }
    i.dx = dx; i.dy = dy; if (i.t === 'ground') { ell(i.x, i.y - s * .05, s * .36, s * .06); g.fillStyle = 'rgba(28,36,52,.22)'; g.fill(); } g.save(); g.translate(i.x + dx, i.y + dy - (i.t === 'ground' ? 0 : -s * .5)); g.rotate(r); g.scale(q, q); g.drawImage(im, -s / 2, -s, s, s); g.restore();
  }
  tap(i) {
    this.f = null; i.turn = (i.turn || 0) + 1; const ws = this.who(i); this.pop = { i, t: T };
    if (i.k === 'who') { say(pick(['나랑 같이 구경하자!', '오늘도 놀러 와 줘서 고마워!', '정원이 점점 예뻐지고 있어!'])); sfx('pop'); return; }
    if (i.k === 'x') { sfx('star'); this.pop.s = i.d[1]; return; }
    if (!ws.length) { sfx('pop'); this.pop.s = i.k === 'p' ? i.L.t : i.L.t; this.pop.no = 1; return; }
    if (i.k === 'd') { this.img(i); sfx('good'); this.pop.s = i.L.t; this.pop.w = i.by ? [i.by] : ws; this.spark(i.x + (i.dx || 0), i.y - i.s * .5, '#f0cd7c'); return; }
    const so = i.L.acts.filter(a => a[0] === 'song'), id = so.length ? so[0][1] : null; (this.tm || []).forEach(clearTimeout); this.pop.w = ws; this.pop.s = id ? SONGS[id].t : i.L.t; const N = []; if (id) { const P = parseSong(id), k = 60 / Math.max(80, P.bpm); for (const e of P.play) { if (e.t >= 8 || N.length > 15) break; const r = e.n.filter(n => n.h === 'R'); (r.length ? r : e.n).forEach(n => N.push([e.t * k, n.m])); } } else { const b = 60 + [0, 2, 4, 5, 7][i.L.n % 5]; [0, 4, 7, 12].forEach((d, j) => N.push([j * .22, b + d])); }
    const ins = gifts('inst'), kind = ins.length ? ins[i.L.n % ins.length] : 'box'; this.tm = N.map(([t, m]) => setTimeout(() => { if (scene !== this) return; voice(kind, m); this.fx.push({ x: i.x + (Math.random() - .5) * i.s, y: i.y - i.s * 1.3, t: T, c: NC[pc(m)] }); }, t * 1000)); this.pop.end = T + (N.length ? N[N.length - 1][0] : 0) + 1.4;
  }
  spark(x, y, c) { for (let k = 0; k < 7; k++) this.fx.push({ x: x + (Math.random() - .5) * this.S * .8, y: y + (Math.random() - .5) * this.S * .6, t: T - Math.random() * .3, c, star: 1 }); }
  draw() {
    if (!this.d) { if (this.to != null) { this.x += (this.to - this.x) * Math.min(1, dt * 5); if (Math.abs(this.to - this.x) < 1) this.to = null; } else { this.x += this.v * dt; this.v *= Math.pow(.03, dt); } } this.x = clamp(this.x, 0, Math.max(0, this.len - W)); const S = this.S, Z = this.ZW, hz = this.hz; g.drawImage(this.base(), 0, 0, W, H); hit('scroll', 0, 0, W, H, null, { scroll: 1, quiet: 1 });
    g.save(); g.translate(-this.x, 0); const a = this.x - S * 1.2, b = this.x + W + S * 1.2, n = this.n;
    for (let z = 0; z < 4; z++) { const X = z * Z; if (X > b || X + Z < a) continue;
      const lw = this.lawn || (this.lawn = []); if (!lw[z]) { const h = H - hz, k = lw[z] = mkCanvas(Z, h + S * .3), o = g; g = k.getContext('2d'); g.translate(0, S * .3); dabs(Math.round(Z * h / 2600), 31 + z, R => { const q = Math.pow(R(), .8), x = R() * Z, y = 8 + q * (h - 8), l = 5 + q * 12; for (const e of [-.5, 0, .5]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * l * .3, y - l * .6, x + e * l, y - l * (1 - Math.abs(e) * .3)); stroke(R() > .5 ? 'rgba(66,110,76,.5)' : 'rgba(190,214,150,.5)', 1 + q * .8); } }); dabs(Math.round(Z * h / 9000), 71 + z, (R, i) => { const q = R(), x = R() * Z, y = 14 + q * (h - 20), r = 2.2 + q * 3.6, c = ['#fff6e6', '#f3c7cf', '#f4dc92', '#cdbfe6'][(i + z) % 4]; for (let j = 0; j < 6; j++) { circ(x + Math.cos(j * 1.047) * r, y + Math.sin(j * 1.047) * r * .8, r * .62); fill(c); } circ(x, y, r * .5); fill('#d8a640'); }); for (let i = 0; i < 9; i++) { const R = seeded(i * 7 + z * 50 + 3); R(); const x = (i + R()) / 9 * Z, w = S * (.35 + R() * .4), y = 6 + R() * S * .12; for (let j = 0; j < 16; j++) { ell(x + (R() - .5) * w, y - R() * w * .34, w * .13, w * .09, R()); g.globalAlpha = .8; fill(mix('#5f8f63', ['#a8c48a', '#3f6a58'][j % 2], R() * .8)); } g.globalAlpha = 1; } g = o; } g.drawImage(lw[z], X, hz - S * .2);
      for (const [x, k, h, kd] of [[.005, 0, 2.1, 0], [.3, 1, 1.5, 1], [.7, 2, 1.7, 1], [.995, 3, 2.2, 0]]) { const th = S * h, im = cached('gt' + z + k, th, th * 1.1, (w, hh) => tree(w / 2, hh * .96, hh * .9, this.night ? '#4f7a78' : ['#7f9f76', '#9dae78', '#c98f9c', '#7a9a8a'][z], { tall: kd })); g.drawImage(im, X + x * Z - th / 2, hz + S * .12 - th * 1.05, th, th * 1.1); }
      if (z === 0) { const q = S * 1.7; g.drawImage(cached('gh', q * 1.9, q * 1.5, (w, h) => glasshouse(w / 2, h * .96, q * .9)), X + Z * .5 - q * .95, hz + S * .1 - q * 1.44, q * 1.9, q * 1.5); }
      // 그림을 거는 줄
      if (this.it.some(i => i.lv === z && i.t === 'frame')) { const fs = this.it.filter(i => i.lv === z && i.t === 'frame'), y = fs[0].y - fs[0].s; for (const x of [.015, .985]) { rr(X + x * Z - 3, y - 12, 6, hz + S * .3 - y + 12, 2); fill('#9a6b48'); } g.beginPath(); g.moveTo(X + Z * .015, y - 6); g.quadraticCurveTo(X + Z * .5, y + 6, X + Z * .985, y - 6); stroke('#e9dcc0', 2); }
      // 연못
      const px = X + Z * .53, py = lerp(hz, H, .74), rx = Z * .215, ry = (H - hz) * .2; ell(px, py, rx + 7, ry + 6); fill(this.night ? '#56727a' : '#c9bf94'); ell(px, py, rx, ry); g.fillStyle = lin(0, py - ry, 0, py + ry, this.night ? ['#6f88b0', '#2f4a78'] : ['#bfe2ea', '#6fb0c8']); g.fill(); for (let k = 0; k < 5; k++) { const t = calm() ? 0 : Math.sin(T * .8 + k * 2) * 8; ell(px + (k - 2) * rx * .34 + t, py + ((k * 37) % 5 - 2) * ry * .26, rx * .1, 1.3); g.fillStyle = 'rgba(255,255,255,.5)'; g.fill(); }
    }
    if (n >= 12) for (let k = 0; k < Math.ceil(this.len / (S * 1.1)); k++) { const x = k * S * 1.1; if (x < a || x > b) continue; const y = this.top + S * .2 + Math.sin(k * Math.PI / 2 + .6) * S * .1; g.beginPath(); g.moveTo(x - S * .55, y - 8); g.quadraticCurveTo(x, y + 2, x + S * .55, y - 8); stroke('rgba(90,70,80,.5)', 1.2); const c = ['#f0cd7c', '#e8a0ae', '#a9c8dc', '#a8d0b0'][k % 4]; if (this.night) { g.fillStyle = rad(x, y + 9, 26, [rgba(c, .7), rgba(c, 0)]); g.fillRect(x - 26, y - 17, 52, 52); } ell(x, y + 9, 7, 9); fill(c); rr(x - 3, y - 1, 6, 3, 1); fill('#8a5f47'); }
    for (const i of this.it) { if (i.x < a || i.x > b) continue; const on = this.pop && this.pop.i === i && T - this.pop.t < (this.pop.end ? this.pop.end - this.pop.t : 1.1); if (i.k === 'p') this.flower(i, on); else if (i.k === 'd') this.pet(i, on); else if (i.k === 'who') hero(i.w, i.x, i.y, i.s, { arm: on ? 'up' : T % 9 < 1.6 ? 'wave' : '', mood: on ? 'joy' : '', hop: on }); else { g.save(); g.translate(i.x, i.y); g.scale(i.s / 100, i.s / 100); DRAWD[i.d[1]](); g.restore(); }
      const c = i.t === 'flower' ? [i.x, i.y - i.s * .7, i.s * .5, i.s * .8] : i.k === 'd' ? [i.x + (i.dx || 0), i.y + (i.dy || 0) - (i.t === 'ground' || i.t === 'frame' ? i.s * .5 : 0), i.s * .5, i.s * .5] : [i.x, i.y - i.s * .5, i.s * .4, i.s * .5]; if (i.k === 'd' && i.t !== 'frame' && !this.who(i).length) continue; if (i.y > this.top + 10) hit('i' + this.it.indexOf(i), c[0] - c[2] - this.x, c[1] - c[3], c[2] * 2, c[3] * 2, () => this.tap(i), { scroll: 1, quiet: 1 }); }
    if (n >= 6 && !calm()) for (let k = 0; k < 7; k++) { const x = this.x + ((k * 211 + T * 16 * (1 + k % 3 * .3)) % (W + 80)) - 40, y = hz + Math.sin(T * .9 + k * 2) * S * .5 + (k % 3) * S * .4, f = Math.abs(Math.sin(T * 9 + k)); for (const m of [-1, 1]) { g.save(); g.translate(x, y); g.scale(m * (.3 + f * .7), 1); ell(4, -2, 4, 5.4, .5); fill(['#e8a0ae', '#f0cd7c', '#a9c8dc'][k % 3]); ell(3, 3.6, 2.8, 3.4, -.4); fill('#fff3de'); g.restore(); } }
    this.fx = this.fx.filter(f => T - f.t < 1.6); for (const f of this.fx) { const k = (T - f.t) / 1.6; g.globalAlpha = 1 - k; if (f.star) star(f.x, f.y - k * S * .5, S * .07, f.c); else icon('note', f.x + Math.sin(k * 7) * 9, f.y - k * S * .9, S * .28, f.c); g.globalAlpha = 1; }
    const P = this.pop; if (P && P.s && T - P.t < (P.end ? P.end - P.t : 2.6)) { const i = P.i, z = Math.min(17 * U, 24), ws = P.w || [], no = P.no ? (i.k === 'p' ? '이 레슨을 마치면 꽃이 피어' : '이 그림을 그리면 여기 걸려') : '', w = Math.max(tw(P.s, z), no ? tw(no, z * .72) : 0) + 34 + ws.length * z * 1.5, h = z * (no ? 2.9 : 2.1), x = clamp(i.x + (i.dx || 0), this.x + w / 2 + 8, this.x + W - w / 2 - 8), y = Math.max(this.top + h + 10, (i.t === 'flower' ? i.y - i.s * 1.5 : i.t === 'sky' || i.t === 'sea' ? i.y - i.s * .55 : i.y - i.s * 1.04)); card(x - w / 2, y - h, w, h, 14, C.white, { k: 1.2 }); ws.forEach((q, j) => face(q, x - w / 2 + 12 + z * .6 + j * z * 1.4, y - h / 2, z * .62)); txt(P.s, x + ws.length * z * .7, y - h * (no ? .66 : .5), z); if (no) txt(no, x, y - h * .27, z * .72, { c: C.dim }); }
    g.restore();
    // 위쪽 막대: 뜰 바로 가기와 다음 장식
    const s = 46 * Math.min(U, 1.3); btn('back', 12, 12, s, s, { ic: 'back', fn: () => go(new Home()) }); LV.forEach((q, i) => btn('z' + i, 22 + s + i * (s + 6), 12, s, s, { c: Math.round((this.x + W / 2) / Z - .5) === i ? q.bg : 'rgba(255,253,248,.92)', ring: Math.round((this.x + W / 2) / Z - .5) === i ? q.c : 0, fn: () => { this.to = clamp(i * Z + Z / 2 - W / 2, 0, this.len - W); this.v = 0; }, draw: (w, h) => plant(i, w / 2, h / 2, h * .66) }));
    const nx = DECO.find(q => q[0] > n), x0 = 34 + s * 5 + 24, bw = Math.min(W - x0 - 12, 360); if (nx && bw > 120) { const pv = (DECO[DECO.indexOf(nx) - 1] || [0])[0]; card(W - 12 - bw, 12, bw, s, s / 2, 'rgba(255,253,248,.92)'); txt('다음 장식 ' + nx[1] + '까지 ' + (nx[0] - n) + '개', W - 12 - bw / 2, 12 + s * .36, Math.min(s * .28, bw * .062), { max: bw - 24, rows: 1 }); bar(W - bw + 8, 12 + s * .64, bw - 40, s * .14, (n - pv) / (nx[0] - pv), C.mint); } else if (!nx && bw > 120) { card(W - 12 - bw, 12, bw, s, s / 2, 'rgba(255,253,248,.92)'); txt('장식을 모두 모았어!', W - 12 - bw / 2, 12 + s / 2, s * .3, { max: bw - 20, rows: 1 }); }
  }
}

// ── 달빛 그림책: 배우러 온 날마다 한 장씩 열린다. 쉬어도 그 자리에서 이어진다
// [배경, 나오는 친구들, 글, 음]. 친구: [이름, 가로, 세로, 크기, 더하기]. 이름이 레슨 번호면 그 그림이 나온다. art는 아이가 그린 그림
SCENE.nomoon = ['', () => { wash0(['#26305c', '#4a5488', '#9a86a8']); stars(60, 7, 74); ridge(78, 6, '#56608c', 3); ridge(88, 4, '#39456c', 8, '#2c3557'); }];
const TALE = [
  ['dusk', [['cat', 38, 92, 44], ['fox', 66, 92, 42, { arm: 'wave' }]], '해가 지는 언덕에 고양이 딩동이와 여우 쓱싹이가 살았어. 딩동이는 피아노를, 쓱싹이는 그림을 좋아했지.'],
  ['nomoon', [['moon', 74, 30, 30], ['cat', 24, 94, 34], ['fox', 44, 94, 33]], '어느 밤, 달님이 훌쩍였어. “내 노래를 잃어버렸어. 노래가 없으니 별들이 잠들지 못해.”'],
  ['room', [['cat', 32, 92, 46, { arm: 'up', mood: 'joy' }], ['fox', 68, 92, 44, { arm: 'up' }]], '“우리가 찾아 줄게!” 딩동이는 악보 가방을, 쓱싹이는 물감 상자를 챙겼어.'],
  ['garden', [['nd1', 62, 92, 56], ['cat', 24, 92, 40], ['orb', 62, 30, 8, 60]], '정원 문 앞에서 첫 번째 음을 만났어. 튤립 속에 빨간 도가 숨어 있었거든.', 60],
  ['garden', [['fox', 26, 92, 42, { arm: 'pen' }], ['cat', 74, 92, 42, { mood: 'joy', arm: 'up' }], ['orb', 50, 44, 11, 60]], '도를 톡 건드리자 딩동 소리가 났어. 음은 반짝이며 가방 속으로 쏙 들어왔지.', 60],
  ['meadow', [['art', 52, 42, 44], ['fox', 22, 94, 38, { mood: 'joy' }], ['cat', 80, 94, 38]], '길을 잃지 않으려고 쓱싹이는 네가 그린 그림을 깃발로 달았어. 멀리서도 아주 잘 보였지!'],
  ['forest', [['ad7', 58, 94, 56], ['cat', 20, 92, 36]], '숲에서 달팽이가 말했어. “서두르지 않아도 돼. 노래는 천천히 가는 친구를 기다려 주거든.”'],
  ['forest', [['rabbitF', 54, 92, 52, { arm: 'wave' }], ['nd2', 82, 94, 28], ['cat', 18, 94, 34]], '나무 뒤에서 토끼가 귀를 쫑긋 세웠어. “나는 작은 소리도 잘 들어. 같이 가도 될까?”'],
  ['night', [['fire', 50, 92, 24], ['cat', 22, 92, 34, { mood: 'joy' }], ['rabbitF', 78, 92, 34], ['fox', 92, 95, 30], ['orb', 50, 50, 10, 62]], '모닥불 앞에서 주황색 레를 찾았어. 레는 따뜻한 목소리로 잘 자라고 노래했어.', 62],
  ['waves', [['cat', 22, 94, 34], ['fox', 44, 94, 33], ['rabbitF', 66, 94, 33]], '아침이 되자 바다가 나왔어. 파도가 철썩, 철썩. 누가 박자를 치고 있을까?'],
  ['waves', [['ad39', 54, 92, 72], ['orb', 24, 30, 8, 64]], '커다란 고래였어! “내 등에 타렴. 노란 미는 바닷속에 있단다.”', 64],
  ['sea', [['ad8', 30, 46, 34], ['bd1', 72, 60, 36], ['ad8', 52, 88, 26]], '바닷속에서는 물고기들이 춤을 추고 있었어. 빠르게, 느리게, 빠르게, 느리게.'],
  ['sea', [['ad40', 50, 78, 62], ['orb', 46, 20, 11, 64]], '거북이가 등에 미를 얹고 왔어. “떨어뜨리지 않으려고 백 년이나 연습했지.”', 64],
  ['sea', [['art', 50, 50, 52], ['ad40', 20, 94, 32], ['ad8', 82, 92, 28]], '고마운 마음에 네 그림을 선물했더니, 거북이는 그 그림을 조개 액자에 걸었어.'],
  ['waves', [['bd22', 46, 82, 62], ['rabbitF', 72, 40, 26, { arm: 'up', mood: 'joy' }]], '돌고래가 모두를 하늘로 휙 던졌어. 우아, 구름까지 닿을 것 같아!'],
  ['sky', [['nd3', 52, 92, 82], ['owlF', 84, 40, 26, { arm: 'wave' }]], '떨어지는 줄 알았는데 열기구가 받아 줬어. 운전사는 부엉이였지.'],
  ['sky', [['owlF', 44, 92, 58], ['orb', 76, 48, 11, 65]], '“나는 밤에만 일하는데 오늘은 특별히!” 부엉이는 하품을 하며 초록색 파를 꺼냈어.', 65],
  ['sky', [['ad1', 50, 78, 78], ['nd3', 78, 98, 28]], '무지개가 속삭였어. 빨강은 도, 주황은 레, 노랑은 미. 색깔도 노래를 하는구나!'],
  ['snow', [['owlF', 26, 92, 36], ['cat', 50, 94, 36], ['fox', 74, 94, 35]], '눈 나라는 아주 조용했어. 쉿, 조용한 것도 음악이야. 그걸 쉼표라고 해.'],
  ['snow', [['ad20', 56, 94, 54], ['orb', 24, 72, 11, 67]], '펭귄이 미끄러지며 파란 솔을 밀고 왔어. “받아! 차갑지만 예쁜 소리야.”', 67],
  ['snow', [['ad37', 64, 94, 56], ['cat', 24, 94, 42, { mood: 'joy', talk: 1 }]], '눈사람은 노래를 몰랐어. 딩동이가 도레미파솔을 들려주자 눈사람 눈이 반짝였어.', 67],
  ['snow', [['ad38', 50, 92, 66], ['orb', 13, 42, 6, 60], ['orb', 27, 23, 6, 62], ['orb', 50, 12, 6, 64], ['orb', 73, 23, 6, 65], ['orb', 87, 42, 6, 67]], '다섯 음이 모였어. 다섯 음만 있어도 노래를 아주 많이 부를 수 있대!', 67],
  ['room', [['art', 50, 40, 46], ['rabbitF', 20, 94, 34], ['owlF', 82, 94, 34]], '추운 밤, 오두막 벽에 네 그림을 걸었더니 방 안이 봄처럼 환해졌어.'],
  ['dusk', [['bd43', 60, 92, 74], ['fox', 14, 94, 30]], '언덕 너머 성에서 이상한 소리가 났어. 쿵, 쿵, 쿵. 거인일까?'],
  ['dusk', [['bd47', 54, 94, 74], ['orb', 18, 44, 10, 69]], '용이었어! 용은 보라색 라를 안고 훌쩍였지. “내 노래는 너무 커서 다들 도망가.”', 69],
  ['dusk', [['bd47', 64, 94, 62], ['rabbitF', 22, 94, 44, { arm: 'wave' }]], '“크게 치는 것도, 작게 치는 것도 모두 음악이야.” 토끼가 용의 발을 꼭 잡았어.'],
  ['night', [['bd47', 42, 94, 58], ['cat', 82, 94, 34, { mood: 'joy' }], ['orb', 76, 46, 10, 69]], '용은 아주 작은 소리로 노래했어. 그러자 라가 스르르 가방으로 들어왔지.', 69],
  ['space', [['ad30', 52, 92, 74], ['fox', 14, 96, 28, { arm: 'pen' }]], '마지막 시는 별나라에 있대. 쓱싹이가 로켓을 그리자, 로켓이 진짜로 부릉!'],
  ['space', [['cat', 50, 82, 46, { mood: 'joy', arm: 'up' }], ['bd18', 20, 44, 28], ['bd18', 84, 40, 22]], '별들이 물었어. “틀리면 어떡해?” 딩동이가 웃었어. “다시 치면 되지. 나는 오늘도 세 번 틀렸는걸.”'],
  ['space', [['orb', 50, 46, 17, 71], ['cat', 22, 92, 32], ['rabbitF', 80, 92, 32]], '그 말을 듣고 시가 반짝 나타났어. 틀릴까 봐 숨어 있었던 거래.', 71],
  ['nomoon', [['art', 34, 50, 40], ['moon', 80, 26, 28], ['owlF', 78, 94, 36]], '일곱 음이 모두 모였어! 달님에게 가는 길에는 네 그림이 등불처럼 걸려 있었지.', 71],
  ['nomoon', [['moon', 52, 36, 44], ['cat', 18, 95, 30], ['fox', 82, 95, 30]], '“그런데 내 노래가 어떤 순서였더라?” 달님이 머리를 긁적였어. 모두 서로를 쳐다봤지.'],
  ['stage', [['piano', 60, 92, 62], ['cat', 20, 92, 42, { arm: 'up' }]], '“그럼 새로 만들면 돼!” 딩동이가 건반에 손을 올렸어. 친구들이 한 음씩 골랐지.'],
  ['stage', [['fox', 18, 92, 36, { arm: 'pen' }], ['rabbitF', 40, 92, 36, { arm: 'up' }], ['owlF', 62, 92, 36, { arm: 'up' }], ['bd47', 86, 92, 36]], '토끼는 높은 음을, 부엉이는 낮은 음을, 용은 아주 작게 박수를 쳤어. 쓱싹이는 노래를 색깔로 그렸어.'],
  ['nomoon', [['moon', 50, 34, 46, { joy: 1 }], ['cat', 20, 95, 28, { mood: 'joy' }], ['fox', 40, 95, 28, { mood: 'joy' }], ['rabbitF', 60, 95, 28, { mood: 'joy' }], ['owlF', 80, 95, 28]], '새 노래가 밤하늘에 퍼지자 별들이 하나둘 잠들었어. 달님도 빙그레 웃었지.', 72],
  ['garden', [['art', 72, 36, 36], ['cat', 24, 94, 42, { arm: 'wave', mood: 'joy' }], ['fox', 50, 94, 40, { arm: 'wave' }]], '노래의 마지막 음은 네 자리야. 언제든 건반을 톡 눌러 줘. 그러면 달님이 “잘 자” 하고 대답할 거야.', 72]
];
const pagesOf = m => Math.min(TALE.length, Object.keys(m.days).length), newPage = () => pagesOf(Store.me) > (Store.me.rd || 0);
const artCache = {}; function myArt(k) { const L = Store.art.filter(a => a.w === Store.who), a = L[k % Math.max(1, L.length)]; if (!a) return null; let i = artCache[a.id]; if (!i) { i = artCache[a.id] = new Image(); i.src = a.img; } return i.width ? i : null; }
class Tale {
  constructor(i, b) { const n = pagesOf(Store.me); this.i = clamp(i == null ? Math.min(Store.me.rd || 0, Math.max(0, n - 1)) : i, 0, TALE.length - 1); this.b = b; }
  enter() { this.open(1); }
  open(first) { this.t0 = T; const n = pagesOf(Store.me); this.lock = this.i >= n; if (!first) sfx('page'); if (this.lock) { say(n ? '다음 장은 다음에 배우러 오는 날 열려. 언제 와도 기다리고 있을게!' : '레슨을 하나 마치면 첫 장이 열려!'); return; } if (this.i >= (Store.me.rd || 0)) { Store.me.rd = this.i + 1; Store.save(); } say(TALE[this.i][2]); }
  turn(k) { const j = this.i + k; if (j < 0 || j >= TALE.length || (k > 0 && this.lock)) return; this.i = j; this.open(); }
  picture(x, y, z) {
    const P = TALE[this.i], t = T - this.t0; g.save(); rr(x, y, z, z, 10); g.clip(); g.drawImage(sceneBg(P[0], Math.min(900, Math.round(z * Math.min(DPR, 1.5))), 1), x, y, z, z); g.translate(x, y); const k = z / 100;
    P[1].forEach((q, n) => { const [id, px, py, s, o] = q, w = s * k, a = calm() ? 0 : Math.sin(T * 1.2 + n * 2), on = back((t - .15 - n * .12) * 2.2), X = px * k, Y = py * k; g.save(); if (BODY[id]) { g.translate(X, Y); g.scale(1, clamp(on, 0, 1.2)); g.translate(-X, -Y); actor(id, X, Y, w, Object.assign({ ph: n }, o)); }
      else if (id === 'moon') { const r = w / 2, joy = o && o.joy || this.i > 33; g.fillStyle = rad(X, Y, r * 2.4, ['rgba(255,240,205,.5)', 'rgba(255,240,205,0)']); g.fillRect(X - r * 3, Y - r * 3, r * 6, r * 6); circ(X, Y, r); g.fillStyle = rad(X - r * .3, Y - r * .3, r * 1.5, ['#fffaf0', '#f3dba4']); g.fill(); for (const e of [-1, 1]) { g.beginPath(); if (joy) g.arc(X + e * r * .34, Y, r * .13, Math.PI, TAU); else g.arc(X + e * r * .34, Y - r * .06, r * .13, 0, Math.PI); stroke('#8a6a4a', r * .055); ell(X + e * r * .52, Y + r * .24, r * .13, r * .08); fill('rgba(226,140,120,.45)'); } g.beginPath(); if (joy) g.arc(X, Y + r * .16, r * .2, .15 * Math.PI, .85 * Math.PI); else g.arc(X, Y + r * .48, r * .15, 1.15 * Math.PI, 1.85 * Math.PI); stroke('#8a6a4a', r * .055); if (!joy) { const d = calm() ? .3 : (T * .5) % 1; ell(X + r * .4, Y + r * (.16 + d * .7), r * .05, r * .08); g.globalAlpha = 1 - d; fill('#8fc4e0'); } }
      else if (id === 'orb') { const r = w * (1 + a * .05) * clamp(on, 0, 1.2), c = NC[pc(o)]; g.fillStyle = rad(X, Y, r * 2.3, [rgba(c, .5), rgba(c, 0)]); g.fillRect(X - r * 3, Y - r * 3, r * 6, r * 6); circ(X, Y + a * k, r); g.fillStyle = rad(X - r * .3, Y - r * .4, r * 1.6, [shade(c, .5), c]); g.fill(); txt(SOL[pc(o)], X, Y + a * k, r * 1.05, { c: '#fff' }); }
      else if (id === 'fire') { for (const e of [-1, 1]) { g.save(); g.translate(X, Y); g.rotate(e * .35); rr(-w * .42, -w * .1, w * .84, w * .16, 4); fill(e < 0 ? '#7a5240' : '#8f6248'); g.restore(); } g.fillStyle = rad(X, Y - w * .4, w * 2, ['rgba(255,190,110,.45)', 'rgba(255,190,110,0)']); g.fillRect(X - w * 2, Y - w * 2.4, w * 4, w * 4); for (const [s2, c] of [[1, '#e0703c'], [.7, '#f2a845'], [.4, '#ffe08a']]) { g.beginPath(); g.moveTo(X, Y - w * 1.1 * s2 + a * 2); g.bezierCurveTo(X + w * .5 * s2, Y - w * .5 * s2, X + w * .36 * s2, Y, X, Y); g.bezierCurveTo(X - w * .36 * s2, Y, X - w * .5 * s2, Y - w * .5 * s2, X, Y - w * 1.1 * s2 + a * 2); fill(c); } }
      else if (id === 'piano') grandPiano(X, Y, w);
      else if (id === 'art') { const im = myArt(Math.floor(this.i / 8)); g.translate(X, Y); g.rotate(a * .015 - .03); frameBox(-w / 2, -w / 2, w); if (im) g.drawImage(im, -w / 2, -w / 2, w, w); else g.drawImage(thumb(DRAW.ad2, 300), -w / 2, -w / 2, w, w); }
      else { g.translate(X, Y); g.rotate(a * .02); g.scale(clamp(on, 0, 1.15), clamp(on, 0, 1.15)); g.drawImage(cut(DRAW[id]), -w / 2, -w, w, w); } g.restore(); });
    g.restore(); rr(x, y, z, z, 10); stroke('rgba(90,70,60,.28)', 1.5);
  }
  draw() {
    g.drawImage(roomBg('s'), 0, 0, W, H); const land = W > H * 1.1, s = 46 * Math.min(U, 1.3), top = s + 22, n = pagesOf(Store.me), P = TALE[this.i], m = 14, bw = land ? Math.min(W - s * 2 - 60, (H - top - 20) * 1.86) : Math.min(W - 24, (H - top - s - 40) * .78), bh = land ? Math.min(H - top - 16, bw / 1.86) : Math.min(H - top - s - 40, bw * 1.5), bx = (W - bw) / 2, by = top + (H - top - (land ? 12 : s + 30) - bh) / 2;
    btn('back', 12, 11, s, s, { ic: 'back', fn: () => go(this.b ? this.b() : new Home()) }); txt('달빛 그림책', W / 2, 11 + s / 2, 22 * U, { sf: 1, c: '#fff6e0' }); btn('say', W - 12 - s, 11, s, s, { ic: 'say', c: C.butter, off: this.lock, fn: () => say(P[2]) });
    drop(bx - 8, by - 6, bw + 16, bh + 12, 14, 2.4); rr(bx - 8, by - 6, bw + 16, bh + 12, 14); g.fillStyle = lin(bx, by, bx + bw, by + bh, ['#3f4a7c', '#2c3460']); g.fill(); for (let k = 2; k >= 0; k--) { rr(bx + k * 2 - 2, by + k - 1, bw - k * 4 + 4, bh - k * 2 + 4, 8); fill(k ? '#e5dac4' : '#fbf5e7'); }
    const z = land ? Math.min(bh - m * 2, bw / 2 - m * 1.6) : bw - m * 2, ix = land ? bx + (bw / 2 - z) / 2 : bx + m, iy = land ? by + (bh - z) / 2 : by + m, A = land ? { x: bx + bw / 2 + m * 1.6, y: by + m, w: bw / 2 - m * 3.2, h: bh - m * 2 } : { x: bx + m * 1.5, y: iy + z + 6, w: bw - m * 3, h: by + bh - iy - z - 12 };
    if (land) { g.fillStyle = lin(bx + bw / 2 - 26, 0, bx + bw / 2 + 26, 0, ['rgba(90,70,60,0)', 'rgba(90,70,60,.2)', 'rgba(90,70,60,0)']); g.fillRect(bx + bw / 2 - 26, by, 52, bh); }
    if (this.lock) { rr(ix, iy, z, z, 10); g.fillStyle = lin(ix, iy, ix, iy + z, ['#2b3560', '#5b5f8d']); g.fill(); dabs(40, 6, R => { circ(ix + R() * z, iy + R() * z, .7 + R() * 1.4); fill('rgba(255,246,220,.7)'); }); circ(ix + z / 2, iy + z * .46, z * .2); g.fillStyle = rad(ix + z * .44, iy + z * .4, z * .3, ['#fffaf0', '#ecd399']); g.fill(); txt('?', ix + z / 2, iy + z * .47, z * .2, { sf: 1, c: '#8a6a3a' }); txt(n ? '다음 장은\n다음에 배우러 오는 날 열려.\n언제 와도 기다리고 있을게!' : '레슨을 하나 마치면\n첫 장이 열려!', A.x + A.w / 2, A.y + A.h / 2, Math.min(26 * U, A.w * .068, A.h * .15), { max: A.w, sf: 1, lh: 1.6, rows: 6 }); }
    else { this.picture(ix, iy, z); txt(P[2], A.x, A.y + A.h * (land ? .47 : .48), Math.min(land ? 27 * U : 22 * U, A.w * (land ? .078 : .062), A.h * .2), { align: 'left', max: A.w, sf: 1, lh: 1.62, rows: land ? 9 : 6 }); hit('pic', ix, iy, z, z, () => { const u = P[3] || 60; [0, 4, 7, 12].forEach((d, i) => setTimeout(() => { if (scene === this) voice('box', i < 1 ? u : u + d); }, i * 170)); party(8, ix + z / 2, iy + z * .4); }); }
    txt(this.i + 1 + ' / ' + TALE.length, land ? A.x + A.w : W / 2, land ? by + bh - 16 : by + bh + 26, 14 * Math.min(U, 1.3), { c: land ? C.dim : '#d9cfe2', align: land ? 'right' : 'center' }); const ab = s * 1.15, ay = land ? by + bh / 2 - ab / 2 : H - ab - 12;
    btn('prev', land ? Math.max(8, bx - ab - 16) : W * .2 - ab / 2, ay, ab, ab, { ic: 'back', off: !this.i, fn: () => this.turn(-1) }); btn('nextp', land ? Math.min(W - ab - 8, bx + bw + 16) : W * .8 - ab / 2, ay, ab, ab, { ic: 'next', c: C.gold, off: this.lock || this.i >= TALE.length - 1, pulse: this.i + 1 < n, fn: () => this.turn(1) });
  }
}

// ── 둘이 함께: 번갈아 치기, 메아리 놀이, 같이 그리기. 점수는 없다
const DUOSONG = ['hcb', 'stair', 'mary3', 'hello', 'lightly', 'ode6', 'clair6', 'echo1', 'frog6', 'pop1'];
class Duo {
  constructor(w) { this.w = w; }
  enter() { say(this.w ? '무엇을 하고 놀까?' : '누구랑 같이 할까?'); }
  draw() {
    const land = W > H * 1.05; g.drawImage(roomBg(this.w ? 'p' : 'd'), 0, 0, W, H); const s = 46 * Math.min(U, 1.3); btn('back', 12, 12, s, s, { ic: 'back', fn: () => go(this.w ? new Duo() : new Home()) }); txt(this.w ? '무엇을 하고 놀까?' : '누구랑 같이 할까?', W / 2, 12 + s / 2, 24 * U, { sf: 1, max: W - s * 2.8, rows: 1 });
    const top = 12 + s * 1.5; if (!this.w) { const L = mates(), nn = L.length, cw = Math.min((W - 32 - 16 * (nn - 1)) / nn, 250), ch = Math.min(H * .5, cw * 1.35), x0 = (W - cw * nn - 16 * (nn - 1)) / 2, y0 = top + (H - top - ch) / 2; L.forEach((k, i) => btn('w' + k, x0 + i * (cw + 16), y0, cw, ch, { r: 20, fn: () => go(new Duo(k)), draw: (w, h) => { face(k, w / 2, h * .42, Math.min(w * .36, h * .32)); txt(whoName(k), w / 2, h * .86, Math.min(w * .13, h * .1), { sf: 1, max: w - 10, rows: 1 }); } })); return; }
    const me = Store.who, it = [['turn', '번갈아 치기', '한 소절씩 나눠 쳐서 한 곡을 완성해', '#eadfcd', () => go(new DuoPiano(me, this.w, 'turn'))], ['echo', '메아리 놀이', '친구가 친 소리를 듣고 따라 쳐', '#dbe6d4', () => go(new DuoPiano(me, this.w, 'echo'))], ['draw', '같이 그리기', '한 단계씩 번갈아 한 그림을 그려', '#f0dcdb', () => go(new DuoDraw(me, this.w))]];
    const cw = land ? Math.min((W - 72) / 3, 380) : Math.min(W - 32, 620), ch = land ? Math.min(H - top - 30, cw * 1.25) : Math.min((H - top - 50) / 3, 270), x0 = land ? (W - cw * 3 - 36) / 2 : (W - cw) / 2, y0 = land ? top + (H - top - ch) / 2 - 8 : top + (H - top - ch * 3 - 32) / 2;
    it.forEach((q, i) => btn(q[0], x0 + (land ? i * (cw + 18) : 0), y0 + (land ? 0 : i * (ch + 16)), cw, ch, { r: 20, fn: q[4], draw: (w, h) => { const pw = land ? w : Math.min(h * 1.25, w * .46), ph = land ? h * .62 : h; g.save(); rr(1, 1, w - 2, h - 2, 19); g.clip(); g.fillStyle = q[3]; g.fillRect(0, 0, pw, ph); const r = Math.min(pw * .86, ph); if (q[0] === 'draw') { easel(pw / 2, ph * .96, r * .84); face(me, pw * .17, ph * .72, r * .13); face(this.w, pw * .83, ph * .72, r * .13); } else { const kw = r * .1, kh = r * .36; for (const e of [0, 1]) { const X = pw / 2 + (e ? r * .06 : -r * .06 - kw * 5), Y = ph * .5; drop(X, Y, kw * 5, kh, 4, .8); for (let j = 0; j < 5; j++) { rr(X + j * kw, Y, kw - 1, kh, 2); fill(j === (e ? 3 : 1) ? (e ? '#8fbf9c' : '#f0cd7c') : '#fffdf8'); } for (const j of [1, 2, 4]) { g.fillStyle = '#26253f'; g.fillRect(X + j * kw - kw * .28, Y, kw * .56, kh * .56); } face(e ? this.w : me, X + kw * 2.5, ph * .28, r * .15); } if (q[0] === 'echo') icon('say', pw / 2, ph * .28, r * .16, C.ink); } g.restore(); if (land) { txt(q[1], w / 2, ph + (h - ph) * .32, Math.min(w * .085, 26 * U), { sf: 1 }); txt(q[2], w / 2, ph + (h - ph) * .68, Math.min(w * .055, 16 * U), { max: w - 28, rows: 2, c: C.dim }); } else { txt(q[1], pw + 20, h * .34, Math.min(h * .15, 26 * U, (w - pw) * .13), { align: 'left', sf: 1 }); txt(q[2], pw + 20, h * .64, Math.min(h * .1, 16 * U), { align: 'left', max: w - pw - 34, rows: 3, c: C.dim }); } } }));
  }
}
class DuoPiano {
  constructor(a, b, mode) { this.w = [a, b]; this.mode = mode; this.t = 0; this.held = {}; this.kb = [0, 1].map(() => new Kbd([60, 67], { names: 0 })); this.kb.forEach(k => { k.hi = 67; }); this.song = this.song || 0; }
  enter() { this.start(); }
  start() {
    this.over = 0; this.fx = []; if (this.mode === 'turn') { this.id = DUOSONG[this.song % DUOSONG.length]; const P = this.P = parseSong(this.id); this.N = P.play.map(e => ({ m: (e.n.find(n => n.h === 'R') || e.n[0]).m, p: Math.floor(Math.floor(e.t / P.ts + 1e-6) / 2) % 2, t: e.t, d: e.d })); this.i = 0; say(SONGS[this.id].t + '! ' + whoName(this.w[0]) + '부터 시작해. 반짝이는 건반을 눌러 봐.'); }
    else { this.round = 0; this.lead = 0; this.tape = []; this.ph = 'make'; say(ga(whoName(this.w[0])) + ' 먼저! 마음대로 네 번 쳐 봐. 친구가 따라 칠 거야.'); } this.resize();
  }
  leave() { (this.tm || []).forEach(clearTimeout); }
  get p() { return this.over ? -1 : this.mode === 'turn' ? this.N[this.i].p : this.ph === 'make' ? this.lead : 1 - this.lead; }
  resize() { const top = this.topH = 12 + 46 * Math.min(U, 1.3) + 12, side = this.side = W > 560, gp = 26, kh = side ? Math.min(H * .46, 340 * U) : (H - top) * .29; this.A = [0, 1].map(i => side ? { x: 20 + i * ((W - 40 + gp) / 2), y: H - kh - 18, w: (W - 40 - gp) / 2, h: kh } : { x: 16, y: i ? H - kh - 14 : H - kh * 2 - 64, w: W - 32, h: kh }); this.kb.forEach((k, i) => k.place(this.A[i])); }
  down(p) { for (const i of [0, 1]) { const m = this.kb[i].at(p.x, p.y); if (m != null) { this.held[p.id] = { i, m, s: playNote(m, .85) }; this.kb[i].down[m] = 1; this.hit1(i, m); return; } } }
  move() { } up(p) { const h = this.held[p.id]; if (h) { delete this.held[p.id]; delete this.kb[h.i].down[h.m]; if (h.s) h.s.stop(); } }
  noteOn(m) { const i = this.p; if (i < 0) return; playNote(m, .85, .5); this.hit1(i, m); }
  hit1(i, m) {
    if (this.over || i !== this.p) return; const k = this.kb[i].key(m), pop = () => { this.kb[i].light(m); if (k) this.fx.push({ x: k.x + k.w / 2, y: k.y - 14, m, t: T }); };
    if (this.mode === 'turn') { if (pc(m) !== pc(this.N[this.i].m)) return; pop(); const was = this.N[this.i].p; this.i++; if (this.i >= this.N.length) return this.win('둘이 한 곡을 완성했어! 같이 들어 볼까?', () => this.playback()); if (this.N[this.i].p !== was) { sfx('star'); } return; }
    if (this.ph === 'make') { pop(); this.tape.push(m); if (this.tape.length >= 4) { this.ph = 'wait'; this.at = T + .7; } return; }
    if (this.ph === 'copy') { if (m === this.tape[this.j]) { pop(); this.j++; if (this.j >= 4) { sfx('star'); party(20, W / 2, H * .35); this.round++; if (this.round >= 4) return this.win('메아리가 딱 맞았어! 둘이 귀가 정말 좋구나!'); this.lead = 1 - this.lead; this.tape = []; this.ph = 'make'; say('딱 맞았어! 이번엔 ' + ga(whoName(this.w[this.lead])) + ' 먼저 쳐 봐.'); } } else { this.j = 0; say('한 번 더 들어 봐!'); this.ph = 'wait'; this.at = T + .9; } }
  }
  update() { if (this.ph === 'wait' && T > this.at) { this.ph = 'play'; this.tape.forEach((m, i) => (this.tm = this.tm || []).push(setTimeout(() => { if (scene !== this) return; playNote(m, .8, .5); this.kb[this.lead].light(m); this.now = i; }, i * 480))); this.tm.push(setTimeout(() => { if (scene !== this) return; this.ph = 'copy'; this.j = 0; say(whoName(this.w[1 - this.lead]) + ' 차례! 똑같이 쳐 봐.'); }, 4 * 480 + 200)); } for (const e of Mic.poll()) this.noteOn(e.top); }
  win(s, then) { this.over = 1; this.ph = ''; sfx('fan'); party(70); say(s, then); }
  playback() { if (scene !== this) return; const k = 60 / Math.max(90, this.P.bpm); this.tm = this.N.map(n => setTimeout(() => { if (scene !== this) return; playNote(n.m, .8, n.d * k); this.kb[n.p].light(n.m); }, n.t * k * 1000)); }
  draw() {
    g.drawImage(roomBg('p'), 0, 0, W, H); const s = 46 * Math.min(U, 1.3), p = this.p; btn('back', 12, 12, s, s, { ic: 'back', fn: () => go(new Duo(this.w[1])) }); txt(this.mode === 'turn' ? SONGS[this.id].t : '메아리 놀이', W / 2, 12 + s / 2, 23 * U, { sf: 1, max: W - s * 5, rows: 1 }); if (this.mode === 'turn') btn('chg', W - 12 - s * 2.3, 12, s * 2.3, s, { ic: 'swap', t: '다른 노래', z: 14 * Math.min(U, 1.3), fn: () => { this.leave(); this.song++; this.start(); } });
    const y1 = Math.min(...this.kb[0].keys.map(k => k.y)), top = this.topH, mh = (this.side ? y1 : y1) - top - 24;
    const R = Math.min(this.side ? mh * .14 : mh * .24, 40 * U, W * (W > H ? .05 : .062)), ry = top + R * 2 + 2;
    const tight = this.side && mh - R * 4 < 62; if (tight) { } else if (this.side) { const fs = clamp((mh - R * 4 - 26) * .5, 26, 96); [0, 1].forEach(i => { const A = this.A[i], cx = A.x + A.w / 2, on = p === i; if (on) { rr(A.x - 12, top + mh - fs * 1.9, A.w + 24, H - top - mh + fs * 1.9 - 4, 20); fill('rgba(255,250,232,.5)'); } const hop = on && !calm() ? Math.abs(Math.sin(T * 4)) * 6 : 0; face(this.w[i], cx, top + mh - fs - 4 - hop, fs * (on ? .95 : .74)); if (on) { const t = '내 차례!', z = 17 * U; card(cx + fs, top + mh - fs * 1.35, tw(t, z) + 26, z * 2, z, C.butter); txt(t, cx + fs + 13 + tw(t, z) / 2, top + mh - fs * 1.35 + z, z); } }); }
    else [0, 1].forEach(i => { const y = Math.min(...this.kb[i].keys.map(k => k.y)) - 16, on = p === i; face(this.w[i], 34, y - 14, on ? 21 : 16); if (on) txt('내 차례!', 62, y - 14, 17 * U, { align: 'left' }); });
    // 악보 띠: 누가 칠지 색으로
    card(16, ry - R * 2, W - 32, R * 4, 18, C.white); g.save(); g.beginPath(); g.rect(18, ry - R * 2, W - 36, R * 4); g.clip();
    if (this.mode === 'turn') { const gp = R * 2.25, cur = Math.min(this.i, this.N.length - 1); this.sx = this.sx == null ? cur : lerp(this.sx, cur, Math.min(1, dt * 8)); const x0 = W * .34 - this.sx * gp; this.N.forEach((n, i) => { const x = x0 + i * gp; if (x < -R || x > W + R) return; const done = i < this.i, y = ry - (n.m - 63.5) * R * .11; if (!i || this.N[i - 1].p !== n.p) { const L = this.N.slice(i).findIndex(q => q.p !== n.p), c = L < 0 ? this.N.length - i : L; rr(x - R * 1.06, ry - R * 1.8, c * gp - R * .1, R * 3.6, 14); fill(n.p ? 'rgba(95,154,122,.16)' : 'rgba(210,165,70,.18)'); face(this.w[n.p], x - R * .55, ry - R * 1.35, R * .42); } circ(x, y, R * (i === this.i && !calm() ? .86 + Math.sin(T * 6) * .05 : .8)); g.globalAlpha = done ? .35 : 1; fill(NC[pc(n.m)]); txt(SOL[pc(n.m)], x, y, R * .8, { c: '#fff' }); g.globalAlpha = 1; }); }
    else for (let i = 0; i < 4; i++) { const x = W / 2 + (i - 1.5) * R * 2.6, m = this.tape[i], see = this.ph === 'copy' ? i < this.j : m != null; circ(x, ry, R); if (see) { fill(NC[pc(m)]); txt(SOL[pc(m)], x, ry, R * .95, { c: '#fff' }); } else { fill(this.ph === 'copy' ? '#efe6d3' : '#f4eee0'); stroke('rgba(45,43,69,.16)', 1.5); if (this.ph === 'copy') txt('?', x, ry, R, { c: C.dim }); } }
    g.restore(); if (tight) [0, 1].forEach(i => { const on = p === i, x = i ? W - 18 - R * 1.7 : 18 + R * 1.7; if (on) { circ(x, ry, R * 1.55); fill(C.gold); } face(this.w[i], x, ry, R * (on ? 1.35 : 1.05)); }); this.kb.forEach((k, i) => { g.globalAlpha = p === i || this.over || this.ph === 'play' && i === this.lead ? 1 : .55; k.draw(this.mode === 'turn' && p === i ? { [this.N[this.i].m]: true } : null, 'all'); g.globalAlpha = 1; });
    for (const f of this.fx) { const k = (T - f.t) / 1.6; if (k > 1) continue; g.globalAlpha = 1 - k; icon('note', f.x + Math.sin(k * 8) * 10, f.y - k * H * .2, 30 * U, NC[pc(f.m)]); g.globalAlpha = 1; } hit('keys', 0, this.topH, W, H, null, { scroll: 1, quiet: 1 });
    if (this.over) { const bw = Math.min(W * .28, 250), bh = clamp(H * .08, 48, 70), y = this.side ? top + mh * .5 : top + 6, x = W / 2; btn('again', x - bw - 8, y, bw, bh, { ic: 'redo', t: this.mode === 'turn' ? '다음 노래' : '또 하기', c: C.gold, pulse: 1, fn: () => { this.leave(); this.song++; this.sx = null; this.start(); } }); btn('fin', x + 8, y, bw, bh, { ic: 'home', t: '그만', fn: () => go(new Home()) }); }
  }
}
// 같이 그릴 그림 고르기
class DuoDraw {
  constructor(a, b) { this.w = [a, b]; const lv = Math.min(...[a, b].map(k => (Store.prof[k] || Store.me).ld || 0)), L = LIST('d', lv); this.L = [0, 3, 7, 12, 16, 20].map((q, i) => L[(q + Math.floor(Math.random() * 3)) % 24]); }
  enter() { say('어떤 그림을 같이 그릴까?'); }
  draw() { g.drawImage(roomBg('d'), 0, 0, W, H); const s = 46 * Math.min(U, 1.3), top = 12 + s * 1.4; btn('back', 12, 12, s, s, { ic: 'back', fn: () => go(new Duo(this.w[1])) }); txt('어떤 그림을 같이 그릴까?', W / 2, 12 + s / 2, 23 * U, { sf: 1, max: W - s * 2.8, rows: 1 }); const c = W > H ? 3 : 2, r = 6 / c, z = Math.min((W - 40 - 14 * (c - 1)) / c, (H - top - 20 - 14 * (r - 1)) / r / 1.18), x0 = (W - z * c - 14 * (c - 1)) / 2, y0 = top + (H - top - (z * 1.18 + 14) * r) / 2; this.L.forEach((l, i) => btn('q' + i, x0 + (i % c) * (z + 14), y0 + Math.floor(i / c) * (z * 1.18 + 14), z, z * 1.18, { r: 18, fn: () => go(new DrawLesson(l, { duo: this.w })), draw: (w, h) => { g.drawImage(thumb(l, 300), w * .04, w * .04, w * .92, w * .92); txt(l.t, w / 2, h * .9, w * .085, { max: w - 12, rows: 1 }); } })); }
}
