'use strict';
// 그림 자료를 선으로 바꾸고, 색을 채우고, 작은 그림을 만든다. 좌표는 0~100
// 모양 적는 법: c원 x,y,r  e타원 x,y,a,b(,기울기)  d점 x,y,r  f꽃잎 x,y,안,밖,개수(,돌리기)  s별 x,y,밖,안  그 밖은 SVG 길. 앞에 |를 붙이면 좌우로 똑같이 하나 더, #를 붙이면 속을 칠한다
const INK = '#4a2f52', shapeCache = {};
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
function flood(wall, w, h, x, y, out, rgb, spread) {
  x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= w || y >= h) return 0; if (wall[y * w + x] > 90) { let f = 0; for (let r = 1; r < 9 && !f; r++) for (const d of [[r, 0], [-r, 0], [0, r], [0, -r]]) { const a = x + d[0], b = y + d[1]; if (a >= 0 && b >= 0 && a < w && b < h && wall[b * w + a] <= 90) { x = a; y = b; f = 1; break; } } if (!f) return 0; }
  const seen = new Uint8Array(w * h), st = [[x, y]]; let n = 0;
  while (st.length) { const [a, b] = st.pop(); let i = a; const r = b * w; if (seen[r + i]) continue; while (i > 0 && !seen[r + i - 1] && wall[r + i - 1] <= 90) i--; let up = 0, dn = 0; for (; i < w && !seen[r + i] && wall[r + i] <= 90; i++) { seen[r + i] = 1; n++; if (b > 0) { const o = !seen[r - w + i] && wall[r - w + i] <= 90; if (o && !up) st.push([i, b - 1]); up = o; } if (b < h - 1) { const o = !seen[r + w + i] && wall[r + w + i] <= 90; if (o && !dn) st.push([i, b + 1]); dn = o; } } }
  for (let s = 0; s < (spread || 2); s++) { const add = []; for (let b = 1; b < h - 1; b++) for (let a = 1; a < w - 1; a++) { const p = b * w + a; if (!seen[p] && (seen[p - 1] || seen[p + 1] || seen[p - w] || seen[p + w])) add.push(p); } for (const p of add) seen[p] = 1; }
  for (let p = 0; p < w * h; p++) if (seen[p]) { const q = p * 4; out[q] = rgb[0]; out[q + 1] = rgb[1]; out[q + 2] = rgb[2]; out[q + 3] = 255; } return n;
}
const rgbOf = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function alphaOf(c, w, h) { const d = c.getImageData(0, 0, w, h).data, a = new Uint8Array(w * h); for (let i = 0; i < a.length; i++) a[i] = d[i * 4 + 3]; return a; }
// 다 그린 본보기 그림
function thumb(L, size) {
  const z = size || 300, key = '_t' + z; if (L[key]) return L[key]; const a = mkCanvas(z, z), c = a.getContext('2d', { willReadFrequently: true }), k = z / 100, lines = allLines(L); inkLines(c, lines, k, INK, 1.5); const wall = alphaOf(c, z, z), b = mkCanvas(z, z), d = b.getContext('2d'), im = d.createImageData(z, z); L.leak = [];
  (L.fill || '').split(' ').filter(Boolean).forEach(s => { const q = s.split(','), n = flood(wall, z, z, q[0] * k, q[1] * k, im.data, rgbOf(q[2]), z > 400 ? 3 : 1); if (n > z * z * .42 || !n) L.leak.push(s + ' ' + n); }); d.putImageData(im, 0, 0); if (L.shade) d.drawImage(shadeUpTo(L, L.shade.length), 0, 0, z, z); d.drawImage(a, 0, 0); return L[key] = b;
}
