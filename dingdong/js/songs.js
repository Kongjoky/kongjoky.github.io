'use strict';
// 노래. 모두 저작 재산권이 끝난 옛 곡(작곡가 사후 70년 이상, 또는 전래 곡)이거나 이 앱을 위해 새로 지은 곡이다. 가사는 쓰지 않는다.
// 적는 법: 음이름 + 옥타브(없으면 4) + 길이(e 반 박, q 한 박, k 한 박 반, h 두 박, d 세 박, w 네 박). r은 쉼표, l을 앞에 붙이면 왼손, /숫자는 손가락 번호
// r: 오른손(또는 번갈아) 줄, l: 동시에 치는 왼손 줄, c: 선생님 반주 화음(마디마다, /로 반씩)
const SONGS = {
  bunny: { t: '토끼 깡충', by: '딩동쓱싹 새 노래', bpm: 84, ts: 4, r: 'Db Db Eb Eb|Db Eb Dbh|Db Db Eb Eb|Eb Db Dbh', c: 'Gb Gb Gb Gb', fg: { 61: 2, 63: 3 } },
  bear: { t: '곰돌이 산책', by: '딩동쓱싹 새 노래', bpm: 84, ts: 4, r: 'Gb Ab Bbh|Bb Ab Gbh|Gb Gb Ab Ab|Bb Ab Gbh', c: 'Gb Gb Gb Gb', fg: { 66: 2, 68: 3, 70: 4 } },
  hcb: { t: '따끈따끈 빵', by: '영국 전래 (Hot Cross Buns)', bpm: 84, ts: 4, r: 'E D Ch|E D Ch|C C D D|E D Ch', c: 'C/G C C/G G/C' },
  stair: { t: '계단 놀이', by: '딩동쓱싹 새 노래', bpm: 84, ts: 4, r: 'Ch Dh|Eh Dh|C D E D|Cw', c: 'C G C/G C' },
  mary3: { t: '아기 양 (도레미)', by: '미국 전래 (Mary Had a Little Lamb)', bpm: 92, ts: 4, r: 'E D C D|E E Eh|D D Dh|E E Eh|E D C D|E E E E|D D E D|Cw', c: 'C C G C C C G C' },
  mary: { t: '아기 양', by: '미국 전래 (Mary Had a Little Lamb)', bpm: 96, ts: 4, r: 'E D C D|E E Eh|D D Dh|E G Gh|E D C D|E E E E|D D E D|Cw', c: 'C C G C C C G C' },
  hello: { t: '파솔 인사', by: '딩동쓱싹 새 노래', bpm: 88, ts: 4, r: 'C D E F|Gh Gh|G F E D|Ch Gh|C D E F|G G Gh|G F E D|Cw', c: 'C G G C C G G C' },
  lightly: { t: '나풀나풀 나비', by: '독일 전래 (Hänschen klein)', bpm: 96, ts: 4, r: 'G E Eh|F D Dh|C D E F|G G Gh|G E Eh|F D Dh|C E G G|Cw|D D D D|D E Fh|E E E E|E F Gh|G E Eh|F D Dh|C E G G|Cw', c: 'C G C G C G C C G G C C C G C C' },
  ode6: { t: '기쁨의 노래', by: '베토벤 (1824)', bpm: 92, ts: 4, r: 'E E F G|G F E D|C C D E|E D Dh|E E F G|G F E D|C C D E|D C Ch', c: 'C G C G C G C G/C' },
  clair6: { t: '달빛 아래서', by: '프랑스 전래 (Au clair de la lune)', bpm: 88, ts: 4, r: 'C C C D|Eh Dh|C E D D|Cw|C C C D|Eh Dh|C E D D|Cw', c: 'C C/G C/G C C C/G C/G C' },
  snail: { t: '달팽이 산책', by: '딩동쓱싹 새 노래', bpm: 80, ts: 4, r: 'lC lB3 lA3h|lA3 lB3 lCh|lC lB3 lA3 lB3|lCw', c: 'C/G C/G C/G C' },
  twohand: { t: '두 손이 안녕', by: '딩동쓱싹 새 노래', bpm: 84, ts: 4, r: 'C D Eh|lC lB3 lA3h|C D E D|lC lB3 lCh|E D C D|lA3 lB3 lCh|E D Eh|Cw', c: 'C F C G C F G C' },
  oldmac: { t: '농장 아저씨', by: '미국 전래 (Old MacDonald)', bpm: 96, ts: 4, r: 'C C C lG3|lA3 lA3 lG3h|E E D D|Cw|C C C lG3|lA3 lA3 lG3h|E E D D|Cw', c: 'C F/C C/G C C F/C C/G C' },
  read1: { t: '첫 악보', by: '딩동쓱싹 새 노래', bpm: 76, ts: 4, r: 'C C Dh|E E Dh|C D E D|Cw', c: 'C C/G C/G C' },
  read2: { t: '개구리 점프', by: '딩동쓱싹 새 노래', bpm: 80, ts: 4, r: 'C E Gh|G E Ch|D F E D|Ch Gh|C E Gh|G E Ch|D F E D|Cw', c: 'C C G C C C G C' },
  twinkle: { t: '작은 별', by: '프랑스 전래 (1761)', bpm: 92, ts: 4, r: 'C C G G|A A Gh|F F E E|D D Ch|G G F F|E E Dh|G G F F|E E Dh|C C G G|A A Gh|F F E E|D D Ch', c: 'C F/C F/C G/C C/F C/G C/F C/G C F/C F/C G/C' },
  duet: { t: '딩동 종소리', by: '딩동쓱싹 새 노래', bpm: 76, ts: 4, r: 'C+Eh C+Eh|D+Fh D+Fh|E+Gh D+Fh|C+Ew', c: 'C G C/G C' },
  jingle6: { t: '징글벨', by: '피어폰트 (1857)', bpm: 104, ts: 4, r: 'E E Eh|E E Eh|E G C D|Ew|F F F F|F E Eh|E D D E|Dh Gh|E E Eh|E E Eh|E G C D|Ew|F F F F|F E Eh|G G F D|Cw', c: 'C C C C F C G G C C C C F C G C' },
  // ── 조금 더 긴 곡
  ode8: { t: '기쁨의 노래', by: '베토벤 (1824)', bpm: 100, ts: 4, r: 'E E F G|G F E D|C C D E|Ek De Dh|E E F G|G F E D|C C D E|Dk Ce Ch', c: 'C G C G C G C G/C' },
  clair8: { t: '달빛 아래서', by: '프랑스 전래 (Au clair de la lune)', bpm: 92, ts: 4, r: 'C C C D|Eh Dh|C E D D|Cw|D D D D|lA3h lA3h|D C lB3 lA3|lG3w|C C C D|Eh Dh|C E D D|Cw', c: 'C C/G C/G C G F G G C C/G C/G C' },
  waltz3: { t: '빙글빙글 왈츠', by: '딩동쓱싹 새 노래', bpm: 104, ts: 3, r: 'C E G|Gh E|D F F|Ed|C E G|Gh E|D F D|Cd', c: 'C C G C C C G C' },
  bassy: { t: '큰 곰의 걸음', by: '딩동쓱싹 새 노래', bpm: 80, ts: 4, r: 'lC lB3 lA3 lG3|lF3h lG3h|lA3 lB3 lC lB3|lA3w|lC lB3 lA3 lG3|lF3h lG3h|lA3 lF3 lG3 lB3|lCw', c: 'F F F F F F F C' },
  london: { t: '런던 다리', by: '영국 전래 (London Bridge)', bpm: 100, ts: 4, r: 'G A G F|E F Gh|D E Fh|E F Gh|G A G F|E F Gh|Dh Gh|E Cd', c: 'C C G C C C G C' },
  frere: { t: '종이 울려요', by: '프랑스 전래 (Frère Jacques)', bpm: 92, ts: 4, r: 'C D E C|C D E C|E F Gh|E F Gh|Ge Ae Ge Fe E C|Ge Ae Ge Fe E C|C lG3 Ch|C lG3 Ch', c: 'C C C C C C C/G C' },
  jingle8: { t: '징글벨', by: '피어폰트 (1857)', bpm: 108, ts: 4, r: 'E E Eh|E E Eh|E G Ck De|Ew|F F Fk Fe|F E E Ee Ee|E D D E|Dh Gh|E E Eh|E E Eh|E G Ck De|Ew|F F Fk Fe|F E E Ee Ee|G G F D|Cw', c: 'C C C C F C G G C C C C F C G C' },
  surprise: { t: '깜짝 교향곡', by: '하이든 (1791), 쉽게 고침', bpm: 96, ts: 4, r: 'C C E E|G G E r|F F D D|lB3 lB3 lG3 r|C C E E|G G E r|F F lB3 lB3|Cd r', c: 'C C G G C C G C' },
  saints: { t: '성자들의 행진', by: '미국 전래 (When the Saints)', bpm: 112, ts: 4, r: 'r C E F|Gw|r C E F|Gw|r C E F|Gh Eh|Ch Eh|Dw|r E E D|Cd C|Eh Gh|G Fd|rh E F|Gh Eh|Ch Dh|Cw', c: 'C C C C C C C G C C C F F C G C' },
  scale: { t: '도레미 미끄럼틀', by: '다장조 음계', bpm: 92, ts: 4, r: 'C/1 D/2 E/3 F/1|G/2 A/3 B/4 C5/5|C5/5 B/4 A/3 G/2|F/1 E/3 D/2 C/1', c: 'C G C/G G/C' },
  twinkle8: { t: '작은 별', by: '프랑스 전래 (1761)', bpm: 104, ts: 4, r: 'C C G G|A A Gh|F F E E|D D Ch|G G F F|E E Dh|G G F F|E E Dh|C C G G|A A Gh|F F E E|D D Ch', c: 'C F/C F/C G/C C/F C/G C/F C/G C F/C F/C G/C' },
  cancan: { t: '신나는 캉캉', by: '오펜바흐 (1858)', bpm: 112, ts: 4, r: 'Ch/1 De/2 Fe/4 Ee/3 De/2|G/5 G/5 Ge/5 Ae/5 Ee/3 Fe/4|D/2 D/2 De/2 Fe/4 Ee/3 De/2|Ce/1 C5e/5 Be/4 Ae/3 Ge/2 Fe/1 Ee/3 De/2|Ch/1 De/2 Fe/4 Ee/3 De/2|G/5 G/5 Ge/5 Ae/5 Ee/3 Fe/4|D/2 D/2 De/2 Fe/4 Ee/3 De/2|C/1 G/5 Ch/1', c: 'C C G C C C G C' },
  starfall: { t: '별똥별', by: '딩동쓱싹 새 노래', bpm: 84, ts: 4, r: 'D/1 E/2 F#/3 A/5|Ah/5 F#h/3|G/4 F#/3 E/2 D/1|Ew/2|D/1 E/2 F#/3 A/5|Ah/5 F#h/3|G/4 E/2 F#/3 E/2|Dw/1', c: 'D D G/D A D D G/A D' },
  catwalk: { t: '살금살금 고양이', by: '딩동쓱싹 새 노래', bpm: 92, ts: 4, r: 'F/1 G/2 A/3 Bb/4|C5/5 Bb/4 Ah/3|G/2 A/3 Bb/4 G/2|A/3 G/2 Fh/1|F/1 G/2 A/3 Bb/4|C5/5 Bb/4 Ah/3|G/2 Bb/4 A/3 G/2|Fw/1', c: 'F F/C C F F F/C C F' },
  minuet: { t: '미뉴에트', by: '페촐트 (바흐 음악수첩, 1725)', bpm: 96, ts: 3, r: 'D5/5 Ge/1 Ae/2 Be/3 C5e/4|D5/5 G/1 G/1|E5/5 C5e/3 D5e/4 E5e/5 F#5e/5|G5/5 G/1 G/1|C5/4 D5e/5 C5e/4 Be/3 Ae/2|B/3 C5e/4 Be/3 Ae/2 Ge/1|A/2 Be/3 Ae/2 Ge/1 F#e/1|Gd/1', c: 'G G C G Am G D G' },
  chords: { t: '세 화음 행진', by: '딩동쓱싹 새 노래', bpm: 76, ts: 4, r: 'C+E+Gh C+E+Gh|C+F+Ah C+F+Ah|B3+D+Gh B3+D+Gh|C+E+Gw', c: '- - - -', fg: {} },
  odetwo: { t: '기쁨의 노래, 두 손으로', by: '베토벤 (1824)', bpm: 84, ts: 4, r: 'E E F G|G F E D|C C D E|E D Dh|E E F G|G F E D|C C D E|D C Ch', l: 'C3w|G3w|C3w|G3w|C3w|G3w|C3w|G3h C3h', c: '- - - - - - - -', split: 1, pos: 'C3' },
  catwaltz: { t: '고양이 왈츠', by: '딩동쓱싹 새 노래', bpm: 92, ts: 3, r: 'E G G|F E D|E G G|Dd|E G G|F E D|C E D|Cd', l: 'C3d|G3d|C3d|G3d|C3d|F3d|G3d|C3d', c: '- - - - - - - -', split: 1, pos: 'C3' },
  birthday: { t: '생일 축하 노래', by: '힐 자매 (1893)', bpm: 96, ts: 3, r: 'rh Ge/1 Ge/1|A/2 G/1 C5/4|Bh/3 Ge/1 Ge/1|A/2 G/1 D5/5|C5h/4 Ge/1 Ge/1|G5/5 E5/3 C5/1|B/2 A/1 F5e/5 F5e/5|E5/4 C5/2 D5/3|C5d/2', c: '- C G G C C F C/G C' }
};
const LET = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, DUR = { e: .5, q: 1, k: 1.5, h: 2, d: 3, w: 4 };
const RF = { 59: 1, 60: 1, 62: 2, 64: 3, 65: 4, 66: 4, 67: 5, 69: 5 }, LF = { 60: 1, 59: 2, 57: 3, 55: 4, 53: 5 }, LF3 = { 48: 5, 50: 4, 52: 3, 53: 2, 55: 1 };
function nameOf(m) { return SOL[((m % 12) + 12) % 12]; }
function pitch(s) { const k = s.match(/^([A-G])([#b]?)(\d?)$/), o = k[3] ? +k[3] : 4; return { m: 12 * (o + 1) + LET[k[1]] + (k[2] === '#' ? 1 : k[2] === 'b' ? -1 : 0), d: o * 7 + 'CDEFGAB'.indexOf(k[1]), acc: k[2] }; }
function parseSong(id) {
  const S = SONGS[id]; if (S.P) return S.P; const ev = {}, bars = []; let total = 0;
  const read = (str, force) => {
    let t = 0; str.split('|').forEach((bar, bi) => {
      const t0 = t; for (const tok of bar.trim().split(/\s+/)) {
        const k = tok.match(/^(r|[A-Ga-g#b0-9l+]+?)([eqkhdw]?)(?:\/(\d))?$/); if (!k) throw new Error(id + ' ' + tok); const d = DUR[k[2] || 'q'];
        const e = ev[t] || (ev[t] = { t, d: 0, n: [], r: [] });
        if (k[1] === 'r') e.r.push({ d, h: force || 'R' });
        else for (let q of k[1].split('+')) { let h = force || 'R'; if (q[0] === 'l') { h = 'L'; q = q.slice(1); } const p = pitch(q); const f = k[3] ? +k[3] : S.fg ? S.fg[p.m] : h === 'L' ? (S.pos === 'C3' ? LF3 : LF)[p.m] : RF[p.m]; e.n.push({ m: p.m, dia: p.d, acc: p.acc, d, h, f }); }
        t += d;
      }
      if (Math.abs(t - t0 - S.ts) > 1e-6) throw new Error(id + ' 마디 ' + (bi + 1) + ' 박자 ' + (t - t0)); if (!force || force === 'R') bars[bi] = t0;
    }); total = Math.max(total, t);
  };
  read(S.r, S.l ? 'R' : ''); if (S.l) read(S.l, 'L');
  const list = Object.values(ev).sort((a, b) => a.t - b.t); list.forEach(e => { e.d = Math.min(...e.n.concat(e.r).map(a => a.d)); });
  // 도레미파솔 자리 밖으로 손가락이 겹치는 화음은 1-3-5로
  list.forEach(e => { const R = e.n.filter(a => a.h === 'R'); if (R.length === 3) R.sort((a, b) => a.m - b.m).forEach((a, i) => a.f = [1, 3, 5][i]); });
  autoFinger(list);
  const all = list.flatMap(e => e.n), chords = S.c.trim().split(/\s+/); if (chords.length !== bars.length) throw new Error(id + ' 화음 수 ' + chords.length + ' 마디 수 ' + bars.length);
  return S.P = { id, t: S.t, by: S.by, bpm: S.bpm, ts: S.ts, ev: list, bars, total, chords, lo: Math.min(...all.map(a => a.m)), hi: Math.max(...all.map(a => a.m)), two: all.some(a => a.h === 'L'), fast: all.some(a => a.d < 1 || a.d === 1.5), split: S.split, play: list.filter(e => e.n.length) };
}
// 손가락 번호가 없는 음에 오른손 번호를 붙인다: 손을 덜 옮기고 덜 벌리는 길을 고른다
function autoFinger(list) {
  const R = list.map(e => e.n.filter(n => n.h === 'R')).filter(n => n.length === 1).map(n => n[0]); if (!R.length || R.every(n => n.f)) return; const B = m => [1, 3, 6, 8, 10].includes(m % 12) ? 1 : 0;
  const step = (a, f, b, g) => { const d = b - a, k = g - f; if (!d) return k ? 3 : 0; if (d * k > 0) { const w = Math.abs(d) - Math.abs(k) * 1.8; return w > 0 ? w * .8 + (w > 3.5 ? 4 : 0) : -w * .9; } if (d > 0 && g === 1 && f > 1 && f < 5 && !B(b)) return 2.3 + Math.abs(d - 1.5) * .7; if (d < 0 && f === 1 && g > 1 && g < 5 && !B(a)) return 2.3 + Math.abs(-d - 1.5) * .7; return 5 + Math.abs(d) * .4; };
  let P = [1, 2, 3, 4, 5].map(f => ({ c: Math.abs(R[0].m - (58 + f * 1.8)) * .02 + (B(R[0].m) && f === 1 ? 2 : 0), w: [f] })); for (let i = 1; i < R.length; i++) P = [1, 2, 3, 4, 5].map(g => { let b = null; P.forEach((p, q) => { const c = p.c + step(R[i - 1].m, q + 1, R[i].m, g) + (B(R[i].m) && (g === 1 || g === 5) ? 1.4 : 0) + (R[i].f && R[i].f !== g ? .4 : 0); if (!b || c < b.c) b = { c, p }; }); return { c: b.c, w: b.p.w.concat(g) }; });
  const best = P.sort((a, b) => a.c - b.c)[0].w, lost = R.some(n => !n.f); if (lost) R.forEach((n, i) => { n.f = best[i]; });
}
const CH = { C: [0, 4, 7], G: [7, 11, 14], F: [5, 9, 12], D: [2, 6, 9], A: [9, 13, 16], Am: [9, 12, 16], Gb: [6, 10, 13], Dm: [2, 5, 9], '-': null };
// 선생님 반주: 박자 t에서 울릴 음
function accomp(P, t) {
  const b = Math.floor(t / P.ts + 1e-6), q = t - b * P.ts, s = P.chords[b]; if (!s || s === '-') return []; const half = s.split('/'), c = CH[half[half.length > 1 && q >= P.ts / 2 - (P.ts === 3 ? .5 : 0) ? 1 : 0]]; if (!c) return [];
  if (Math.abs(q - Math.round(q)) > .01) return []; const k = Math.round(q);
  if (k === 0 || (P.ts === 4 && k === 2)) return [[(k ? c[2] % 12 : c[0]) + 36 + (k && c[2] % 12 < 5 ? 12 : 0), .42]].concat(half.length > 1 && k === 2 ? [[c[0] % 12 + 36, .42]] : []); return c.map(n => [48 + n % 12, .2]);
}
