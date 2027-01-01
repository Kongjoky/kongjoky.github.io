'use strict';
// 그림 자료를 선으로 바꾸고, 색을 채우고, 작은 그림을 만든다. 좌표는 0~100
// 모양 적는 법: c원 x,y,r  e타원 x,y,a,b(,기울기)  d점 x,y,r  f꽃잎 x,y,안,밖,개수(,돌리기)  s별 x,y,밖,안  그 밖은 SVG 길. 앞에 |를 붙이면 좌우로 똑같이 하나 더, #를 붙이면 속을 칠한다
const INK = '#3d3550', LINE = 1.15, shapeCache = {};
// 본보기 색을 차분한 물감색으로 바꾼다
const toned = {}; function tone(hex) {
  if (toned[hex]) return toned[hex]; const n = parseInt(hex.slice(1), 16), r = (n >> 16) / 255, gg = (n >> 8 & 255) / 255, b = (n & 255) / 255, mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), d = mx - mn; let l = (mx + mn) / 2, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0, h = !d ? 0 : mx === r ? ((gg - b) / d + 6) % 6 : mx === gg ? (b - r) / d + 2 : (r - gg) / d + 4; h *= 60;
  if (d < .02 && l > .97) return toned[hex] = '#fdf8ee'; if (h >= 85 && h < 165) { h = lerp(h, 105, .45); s *= .42; l *= .9; } else if (h >= 165 && h < 260) { h = lerp(h, 205, .35); s *= .46; l *= .93; } else if (h >= 260 && h < 325) { h = lerp(h, 275, .2); s *= .4; l *= .94; } else if (h >= 325 || h < 14) { h = (h >= 325 ? h - 360 : h); h = lerp(h, 8, .55); s *= .6; l *= .93; } else if (h < 38) { s *= .66; l *= .95; } else { h = lerp(h, 41, .5); s *= .72; l *= .95; }
  h = (h + 360) % 360; const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(h / 60 % 2 - 1)), m = l - c / 2, q = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][Math.floor(h / 60) % 6].map(v => Math.round((v + m) * 255)); return toned[hex] = '#' + ((1 << 24) + (q[0] << 16) + (q[1] << 8) + q[2]).toString(16).slice(1);
}
// 물감 얼룩: 천천히 변하는 잡티
let blot = null; function blotAt(x, y) { if (!blot) { const R = seeded(13), n = 32, q = new Float32Array(n * n).map(() => R()); blot = new Float32Array(65536); for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) { let v = 0; for (const [f, a] of [[16, .6], [8, .4]]) { const u = i / f, t = j / f, a0 = Math.floor(u), b0 = Math.floor(t), fx = ease(u - a0), fy = ease(t - b0), k = 256 / f, at = (p, o) => q[(o % k % n) * n + p % k % n]; v += a * lerp(lerp(at(a0, b0), at(a0 + 1, b0), fx), lerp(at(a0, b0 + 1), at(a0 + 1, b0 + 1), fx), fy); } blot[j * 256 + i] = v - .5; } } return blot[(y & 255) * 256 + (x & 255)]; }
// 막힌 곳 하나를 물감으로 칠한다: 빛 쪽은 밝게, 반대쪽은 깊게, 가장자리에는 물감이 고인다
function gouache(seen, w, h, rgb, out, flat) {
  let x0 = w, y0 = h, x1 = 0, y1 = 0; for (let y = 0, p = 0; y < h; y++) for (let x = 0; x < w; x++, p++) if (seen[p]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } const bw = x1 - x0 + 1, bh = y1 - y0 + 1; if (bw < 1) return; const r = Math.max(2, Math.round(Math.min(w * .022, Math.min(bw, bh) * .16))), D = 2 * r + 1, A = new Float32Array(bw * bh), B = new Float32Array(bw * bh);
  for (let y = 0; y < bh; y++) { const o = (y + y0) * w + x0; let s = 0; for (let x = -r; x < bw; x++) { if (x + r < bw) s += seen[o + x + r]; if (x - r - 1 >= 0) s -= seen[o + x - r - 1]; if (x >= 0) A[y * bw + x] = s / D; } }
  for (let x = 0; x < bw; x++) { let s = 0; for (let y = -r; y < bh; y++) { if (y + r < bh) s += A[(y + r) * bw + x]; if (y - r - 1 >= 0) s -= A[(y - r - 1) * bw + x]; if (y >= 0) B[y * bw + x] = s / D; } }
  const sc = 420 / w, big = bw > w * .8 && bh > h * .3 ? .35 : 1, lum = (rgb[0] * .3 + rgb[1] * .59 + rgb[2] * .11) / 255, pale = lum > .9 ? .5 : 1; for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) { const p = (y + y0) * w + x + x0; if (!seen[p]) continue; const e = 1 - B[y * bw + x], u = (x / bw - .5) * .6 + (y / bh - .5) * .8, n = blotAt(Math.round((x + x0) * sc), Math.round((y + y0) * sc)); let k = flat ? 0 : (-u * .3 * big + n * (big < 1 ? .07 : .12) - Math.max(0, e - .12) * .2) * pale; const q = p * 4, f = k > 0 ? 1 - k : 1 + k, hi = k > 0 ? k : 0; out[q] = rgb[0] * f + 255 * hi; out[q + 1] = rgb[1] * f + 246 * hi; out[q + 2] = (rgb[2] * f + 226 * hi) * (k < 0 ? 1 + k * -.12 : 1); out[q + 3] = 255; }
}
function pathPts(d) {
  const k = d.match(/[a-zA-Z]|-?\d*\.?\d+/g), out = []; let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, cur = null; const num = () => parseFloat(k[i++]), add = (a, b) => { cur.push([a, b]); x = a; y = b; };
  while (i < k.length) { if (/[a-zA-Z]/.test(k[i])) c = k[i++];
    if (c === 'M') { x = num(); y = num(); sx = x; sy = y; cur = [[x, y]]; out.push(cur); c = 'L'; } else if (c === 'L') { const a = num(), b = num(); seg(cur, x, y, a, b); x = a; y = b; } else if (c === 'H') { const a = num(); seg(cur, x, y, a, y); x = a; } else if (c === 'V') { const b = num(); seg(cur, x, y, x, b); y = b; }
    else if (c === 'Q') { const a = num(), b = num(), e = num(), f = num(), x0 = x, y0 = y; for (let t = 1; t <= 18; t++) { const u = t / 18, v = 1 - u; add(v * v * x0 + 2 * v * u * a + u * u * e, v * v * y0 + 2 * v * u * b + u * u * f); } }
    else if (c === 'C') { const a = num(), b = num(), e = num(), f = num(), p = num(), q = num(), x0 = x, y0 = y; for (let t = 1; t <= 26; t++) { const u = t / 26, v = 1 - u; add(v * v * v * x0 + 3 * v * v * u * a + 3 * v * u * u * e + u * u * u * p, v * v * v * y0 + 3 * v * v * u * b + 3 * v * u * u * f + u * u * u * q); } }
    else if (c === 'A') { let r = num(); num(); num(); const lg = num(), sw = num(), ex = num(), ey = num(), dx = (x - ex) / 2, dy = (y - ey) / 2, h = Math.hypot(dx, dy); r = Math.max(r, h); const q = Math.sqrt(Math.max(0, r * r - h * h)) / (h || 1) * (lg === sw ? -1 : 1), cx = (x + ex) / 2 + q * dy, cy = (y + ey) / 2 - q * dx; let a0 = Math.atan2(y - cy, x - cx), a1 = Math.atan2(ey - cy, ex - cx); if (sw && a1 < a0) a1 += TAU; if (!sw && a1 > a0) a1 -= TAU; for (let t = 1; t <= 24; t++) { const a = a0 + (a1 - a0) * t / 24; add(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } }
    else if (c === 'Z') { seg(cur, x, y, sx, sy); x = sx; y = sy; c = ''; } else throw new Error('길 ' + d); }
  return out;
}
function seg(cur, x, y, a, b) { const n = Math.max(1, Math.round(Math.hypot(a - x, b - y) / 2)); for (let t = 1; t <= n; t++) cur.push([x + (a - x) * t / n, y + (b - y) * t / n]); }
function ring(x, y, a, b, rot) { const p = [], c = Math.cos(rot || 0), s = Math.sin(rot || 0); for (let i = 0; i <= 48; i++) { const t = -Math.PI / 2 + i * TAU / 48, u = Math.cos(t) * a, v = Math.sin(t) * b; p.push([x + u * c - v * s, y + u * s + v * c]); } return p; }
// → [{L: 점들, fill: 속 칠하기}]
function shape(s) {
  if (shapeCache[s]) return shapeCache[s]; let m = 0, f = 0, q = s; if (q[0] === '|') { m = 1; q = q.slice(1); } if (q[0] === '#') { f = 1; q = q.slice(1); } let L; const n = () => q.slice(1).split(',').map(Number);
  if (q[0] === 'c') { const a = n(); L = [ring(a[0], a[1], a[2], a[2])]; } else if (q[0] === 'e') { const a = n(); L = [ring(a[0], a[1], a[2], a[3], (a[4] || 0) * Math.PI / 180)]; } else if (q[0] === 'd') { const a = n(); L = [ring(a[0], a[1], a[2], a[2])]; f = 1; }
  else if (q[0] === 'f') { const a = n(), N = a[4], r0 = (a[5] || 0) * Math.PI / 180; L = []; for (let i = 0; i < N; i++) { const c = -Math.PI / 2 + r0 + i * TAU / N, h = Math.PI / N, P = (r, t) => [a[0] + Math.cos(t) * r, a[1] + Math.sin(t) * r], p0 = P(a[2], c - h), p3 = P(a[2], c + h), R = a[3] * 1.24, p1 = P(R, c - h * 1.02), p2 = P(R, c + h * 1.02), o = [p0]; for (let t = 1; t <= 16; t++) { const u = t / 16, v = 1 - u; o.push([0, 1].map(k => v * v * v * p0[k] + 3 * v * v * u * p1[k] + 3 * v * u * u * p2[k] + u * u * u * p3[k])); } L.push(o); } }
  else if (q[0] === 's') { const a = n(), o = []; L = [[]]; for (let i = 0; i <= 10; i++) { const t = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? a[3] : a[2], x = a[0] + Math.cos(t) * r, y = a[1] + Math.sin(t) * r; if (i) seg(L[0], o[0], o[1], x, y); else L[0].push([x, y]); o[0] = x; o[1] = y; } }
  else L = pathPts(q);
  const r = L.map(l => ({ L: l, f })); if (m) r.push(...L.map(l => ({ L: l.map(p => [100 - p[0], p[1]]), f }))); return shapeCache[s] = r;
}
const stepLines = st => st.slice(1).flatMap(shape), allLines = L => L.steps.flatMap(stepLines);
// c: 대상 캔버스 문맥, k: 배율
function inkLines(c, lines, k, col, w, upto) { c.lineCap = 'round'; c.lineJoin = 'round'; for (const q of lines) { c.beginPath(); const n = upto == null ? q.L.length : Math.max(1, Math.round(q.L.length * upto)); for (let i = 0; i < n; i++) c[i ? 'lineTo' : 'moveTo'](q.L[i][0] * k, q.L[i][1] * k); if (q.f && n === q.L.length) { c.fillStyle = col; c.fill(); } c.strokeStyle = col; c.lineWidth = (q.f ? .5 : w) * k; c.stroke(); } }
// 선으로 막힌 곳까지 색을 붓는다. wall: 선만 있는 그림의 알파. 선 밑으로 조금 더 번지게 해서 틈을 없앤다
function flood(wall, w, h, x, y, out, rgb, spread, max) {
  x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= w || y >= h) return 0; if (wall[y * w + x] > 90) { let f = 0; for (let r = 1; r < 9 && !f; r++) for (const d of [[r, 0], [-r, 0], [0, r], [0, -r]]) { const a = x + d[0], b = y + d[1]; if (a >= 0 && b >= 0 && a < w && b < h && wall[b * w + a] <= 90) { x = a; y = b; f = 1; break; } } if (!f) return 0; }
  const seen = new Uint8Array(w * h), st = [[x, y]]; let n = 0;
  while (st.length) { const [a, b] = st.pop(); let i = a; const r = b * w; if (seen[r + i]) continue; while (i > 0 && !seen[r + i - 1] && wall[r + i - 1] <= 90) i--; let up = 0, dn = 0; for (; i < w && !seen[r + i] && wall[r + i] <= 90; i++) { seen[r + i] = 1; n++; if (b > 0) { const o = !seen[r - w + i] && wall[r - w + i] <= 90; if (o && !up) st.push([i, b - 1]); up = o; } if (b < h - 1) { const o = !seen[r + w + i] && wall[r + w + i] <= 90; if (o && !dn) st.push([i, b + 1]); dn = o; } } }
  if (max && n > max) return n; // 선 틈으로 새면 칠하지 않는다
  for (let s = 0; s < (spread || 2); s++) { const add = []; for (let b = 1; b < h - 1; b++) for (let a = 1; a < w - 1; a++) { const p = b * w + a; if (!seen[p] && (seen[p - 1] || seen[p + 1] || seen[p - w] || seen[p + w])) add.push(p); } for (const p of add) seen[p] = 1; }
  gouache(seen, w, h, rgb, out); return n;
}
const rgbOf = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function alphaOf(c, w, h) { const d = c.getImageData(0, 0, w, h).data, a = new Uint8Array(w * h); for (let i = 0; i < a.length; i++) a[i] = d[i * 4 + 3]; return a; }
// 잉크 선: 살짝 떨리고 굵기가 변한다
function penLines(c, lines, k, col, w) { c.lineCap = c.lineJoin = 'round'; c.strokeStyle = col; c.fillStyle = col; let sd = 1; for (const q of lines) { const R = seeded(++sd), n = q.L.length, ph = R() * 6; if (q.f) { c.beginPath(); q.L.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](p[0] * k, p[1] * k)); c.fill(); continue; } for (let i = 0; i < n - 1; i += 2) { const t = i / n; c.lineWidth = Math.max(.6, w * k * (.72 + Math.sin(t * 5 + ph) * .2 + Math.sin(t * 13 + ph) * .1)); c.beginPath(); c.moveTo(q.L[i][0] * k, q.L[i][1] * k); for (let j = i + 1; j <= Math.min(n - 1, i + 2); j++) c.lineTo(q.L[j][0] * k, q.L[j][1] * k); c.stroke(); } } }
const WASH = ['#ead6c8', '#d8e1d5', '#d5dfe4', '#eee0c0', '#e0d8e2'];
// 작은 본보기는 미리 구워 둔 그림(pics/0~3.webp, 한 칸 300)을 쓴다. 못 불러오면 그 자리에서 그린다
const PIC = [], PZ = 300; let blankPic = null;
function picSheet(lv) { let p = PIC[lv]; if (p) return p; p = PIC[lv] = { st: 0 }; if (typeof location === 'undefined') { p.st = 2; return p; } const im = new Image(); im.onload = () => { p.im = im; p.st = 1; bgCache = {}; }; im.onerror = () => { p.st = 2; bgCache = {}; }; im.src = 'pics/' + lv + '.webp'; setTimeout(() => { if (!p.st) { p.st = 2; bgCache = {}; } }, 9000); return p; }
// 다 그린 본보기 그림
function thumb(L, size) {
  const z = size || 300, key = '_t' + z; if (L[key]) return L[key];
  if (z <= PZ && L.lv != null) { const p = picSheet(L.lv); if (!p.st) return blankPic || (blankPic = mkCanvas(4, 4)); if (p.st === 1) { const a = mkCanvas(z, z); a.getContext('2d').drawImage(p.im, L.n % 6 * PZ, Math.floor(L.n / 6) * PZ, PZ, PZ, 0, 0, z, z); return L[key] = a; } }
  const a = mkCanvas(z, z), c = a.getContext('2d', { willReadFrequently: true }), k = z / 100, lines = allLines(L); inkLines(c, lines, k, INK, 1.2); const wall = alphaOf(c, z, z), b = mkCanvas(z, z), d = b.getContext('2d'), im = d.createImageData(z, z); L.leak = [];
  (L.fill || '').split(' ').filter(Boolean).forEach(s => { const bg = s[0] === '~', q = (bg ? s.slice(1) : s).split(','), n = flood(wall, z, z, q[0] * k, q[1] * k, im.data, rgbOf(tone(q[2])), z > 400 ? 3 : 1, bg ? 0 : z * z * .42); if ((n > z * z * .42 && !bg) || !n) L.leak.push(s + ' ' + n); });
  const f = mkCanvas(z, z), e = f.getContext('2d'); e.putImageData(im, 0, 0);
  // 바탕에 물감이 번진 자국
  const R = seeded((L.t || 'a').charCodeAt(0) + (L.t || 'a').length * 7), wc = WASH[Math.floor(R() * WASH.length)]; if (!L.gray) { d.fillStyle = wc; for (let i = 0; i < 15; i++) { const t = i / 15 * TAU, q = 21 + R() * 10; d.globalAlpha = .3; d.beginPath(); d.ellipse((50 + Math.cos(t) * q) * k, (52 + Math.sin(t) * q * .9) * k, (13 + R() * 8) * k, (10 + R() * 8) * k, R() * 3, 0, TAU); d.fill(); } d.globalAlpha = .55; for (let i = 0; i < 7; i++) { const t = R() * TAU, q = 40 + R() * 8; d.beginPath(); d.arc((50 + Math.cos(t) * q) * k, (50 + Math.sin(t) * q) * k, (.4 + R() * 1.1) * k, 0, TAU); d.fill(); } d.globalAlpha = 1; }
  d.drawImage(f, 0, 0); if (L.shade) d.drawImage(shadeUpTo(L, L.shade.length), 0, 0, z, z); penLines(d, lines, k, INK, LINE); return L[key] = b;
}
