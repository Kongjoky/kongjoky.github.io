'use strict';
// 딩동(피아노 치는 고양이)과 쓱싹(그림 그리는 여우), 아이콘, 배경. 테두리 없이 물감으로 칠한 그림책처럼, 모두 직접 그린 그림이다
function seeded(n) { let a = n * 9301 + 49297; return () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; }
// 종이 결: 작은 무늬를 한 번 만들어 그림 위에만 덮는다
let grainTile = null;
function grain(w, h, k, atop) {
  if (!grainTile) { const c = grainTile = mkCanvas(160, 160), d = c.getContext('2d'), im = d.createImageData(160, 160), R = seeded(7); for (let i = 0; i < im.data.length; i += 4) { const v = R(), q = v > .5 ? 255 : 30; im.data[i] = q; im.data[i + 1] = q - (v > .5 ? 6 : 0); im.data[i + 2] = q - (v > .5 ? 18 : -14); im.data[i + 3] = Math.abs(v - .5) * 52; } d.putImageData(im, 0, 0); d.globalAlpha = .5; d.drawImage(c, 0, 0, 80, 80, 0, 0, 160, 160); }
  g.save(); g.globalAlpha = k == null ? 1 : k; if (atop) g.globalCompositeOperation = 'source-atop'; g.fillStyle = g.createPattern(grainTile, 'repeat'); g.fillRect(0, 0, w, h); g.restore();
}
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; };
function mix(a, b, t) { const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16), f = s => Math.round(lerp(x >> s & 255, y >> s & 255, t)); return '#' + ((1 << 24) + (f(16) << 16) + (f(8) << 8) + f(0)).toString(16).slice(1); }
function lin(x0, y0, x1, y1, st) { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((c, i) => q.addColorStop(Array.isArray(c) ? c[0] : i / (st.length - 1), Array.isArray(c) ? c[1] : c)); return q; }
function rad(x, y, r, st, r0) { const q = g.createRadialGradient(x, y, r0 || 0, x, y, r); st.forEach((c, i) => q.addColorStop(Array.isArray(c) ? c[0] : i / (st.length - 1), Array.isArray(c) ? c[1] : c)); return q; }
// 한 덩어리 칠하기: 바탕색 + 왼쪽 위 빛 + 오른쪽 아래 그늘. d는 SVG 길, b는 [왼, 위, 오른, 아래]
const PC = {}; const P2D = d => PC[d] || (PC[d] = new Path2D(d));
function paint(d, c, b, o) {
  o = o || {}; const p = P2D(d); g.fillStyle = c; g.fill(p); g.save(); g.clip(p); const x = b[0], y = b[1], w = b[2] - x, h = b[3] - y;
  g.fillStyle = lin(x + w * .1, y, x + w * .95, y + h, [[0, rgba(o.hi || '#fff6e2', o.a == null ? .42 : o.a)], [.45, rgba(o.hi || '#fff6e2', 0)], [.55, rgba(o.lo || '#2b2550', 0)], [1, rgba(o.lo || '#2b2550', o.b == null ? .3 : o.b)]]); g.fillRect(x - 2, y - 2, w + 4, h + 4); if (o.in) o.in(); g.restore();
}
function hair(pts, c, w, a) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.globalAlpha = a || 1; g.beginPath(); for (const q of pts) { g.moveTo(q[0], q[1]); g.quadraticCurveTo(q[2], q[3], q[4], q[5]); } g.stroke(); g.globalAlpha = 1; }
// 결을 따라 짧은 털
function furry(cx, cy, rx, ry, a0, a1, n, len, c, w, sd) { const R = seeded(sd || 3), L = []; for (let i = 0; i < n; i++) { const a = lerp(a0, a1, (i + R() * .8) / n), q = .8 + R() * .22, x = cx + Math.cos(a) * rx * q, y = cy + Math.sin(a) * ry * q, l = len * (.6 + R() * .7), t = a + .5 - R() * .5; L.push([x, y, x + Math.cos(t) * l * .5, y + Math.sin(t) * l * .5 + l * .12, x + Math.cos(t) * l, y + Math.sin(t) * l + l * .3]); } hair(L, c, w, .5); }
function eyePair(p, x1, x2, y, c) {
  for (const x of [x1, x2]) { const k = x < (x1 + x2) / 2 ? -1 : 1;
    if (p.mood === 'joy') { g.beginPath(); g.arc(x, y + 1.3, 2.9, Math.PI * 1.12, Math.PI * 1.88); stroke(c, 1); }
    else if (p.blink) { g.beginPath(); g.arc(x, y - 1, 2.7, Math.PI * .15, Math.PI * .85); stroke(c, .9); }
    else { ell(x, y, 2, 2.75, k * .1); fill(c); circ(x - .55, y - 1, .68); fill('#fff'); g.beginPath(); g.arc(x, y + .2, 3.1, Math.PI * (k < 0 ? 1.12 : 1.25), Math.PI * (k < 0 ? 1.75 : 1.88)); stroke(c, .7); } }
}
function sleeve(k, lift, c, paw, cuff, o) { // 어깨에서 내려오는 팔. lift 0 내림 .. 1 올림
  g.save(); g.translate(k * 11.5, -46.5); g.rotate(k * lerp(-.3, -2.45, lift)); paint('M-4.2,-2 C-5.4,6 -5,14 -4.2,20 L4.2,20 C5,13 5,5 3.6,-2.4 C1,-4.4 -2.2,-4.2 -4.2,-2 Z', c, [-6, -4, 6, 21], c === paw ? { a: .25, b: .12, lo: '#7a3a3e' } : { a: .2, b: .34 });
  if (cuff) { rr(-4.9, 18, 9.8, 3.1, 1.4); fill(cuff); } else if (c === paw) { g.fillStyle = c; g.fillRect(-4.1, 19, 8.2, 2.6); } paint('M-3.9,20.8 C-5,25 -3.6,28.6 0,28.8 C3.6,28.6 5,25 3.9,20.8 Z', paw, [-5, 20, 5, 29], { a: .3, b: .2 }); if (o) o(); g.restore();
}
const LIFT = { up: [1, 1], wave: [0, .92], wave2: [0, .78], pen: [.62, 0], '': [0, 0] };
const BODY = {
  cat(p) {
    const IV = '#f1e5d2', SH = '#a3918f', NV = '#2f3a63', D = '#2a2640';
    // 꼬리: 끝에 건반 무늬
    const B = k => { const u = 1 - k, q = [[9, -9], [40, -2], [34, -34], [25, -48]]; return [0, 1].map(i => u * u * u * q[0][i] + 3 * u * u * k * q[1][i] + 3 * u * k * k * q[2][i] + k * k * k * q[3][i]); };
    for (const [c, w, dx] of [[SH, 8, .5], [IV, 6.8, 0]]) { g.beginPath(); for (let i = 0; i <= 24; i++) { const q = B(i / 24); g[i ? 'lineTo' : 'moveTo'](q[0] + dx, q[1] + dx * .6); } stroke(c, w); }
    for (let i = 0; i < 6; i++) { const k = .5 + i * .078, a = B(k), b = B(k + .012), t = Math.atan2(b[1] - a[1], b[0] - a[0]); g.save(); g.translate(a[0], a[1]); g.rotate(t); g.fillStyle = i % 3 === 2 ? 'rgba(42,38,64,.35)' : D; g.fillRect(-.9, i % 3 === 2 ? -3.4 : -3.5, i % 3 === 2 ? .5 : 1.9, i % 3 === 2 ? 6.8 : 4.4); g.restore(); }
    // 다리와 발
    for (const k of [-1, 1]) { g.save(); g.scale(k, 1); paint('M2.2,-20 L2.6,-4 C2.4,-1.2 3.4,0 6.4,0 C10.4,0 12.2,-1.4 10.6,-4.2 L10.6,-20 Z', IV, [2, -20, 12, 0], { b: .28 }); g.restore(); }
    // 벨벳 외투
    paint('M-8,-51 C-14,-46 -17.5,-28 -18.5,-15.5 C-10,-11.4 10,-11.4 18.5,-15.5 C17.5,-28 14,-46 8,-51 Z', NV, [-18, -51, 18, -12], { hi: '#8c9bd0', a: .5, b: .45, in() { hair([[-9, -42, -12, -28, -12.5, -15], [9, -40, 12, -28, 12, -15], [4.5, -33, 6, -24, 6, -14]], '#161c3c', .7, .4); } });
    paint('M-6.4,-51 L0,-34 L6.4,-51 Z', '#fbf5ea', [-6, -51, 6, -34], { b: .16 });
    paint('M-8,-51.4 L-1,-33 L-7.2,-38 Z M8,-51.4 L1,-33 L7.2,-38 Z', '#3d4a7c', [-8, -51, 8, -33], { a: .3 });
    for (const y of [-29, -23.5, -18]) { circ(0, y, 1); fill('#d9b25c'); }
    const A = LIFT[p.arm] || LIFT['']; sleeve(-1, A[0], NV, IV, '#d9b25c'); sleeve(1, A[1], NV, IV, '#d9b25c');
    // 리본
    paint('M0,-48.6 C-4,-53 -9,-52.4 -8.6,-48.4 C-8.6,-44.4 -4,-44.6 0,-48.6 C4,-44.6 8.6,-44.4 8.6,-48.4 C9,-52.4 4,-53 0,-48.6 Z', '#a8455c', [-9, -53, 9, -44], { a: .35 }); ell(0, -48.6, 1.9, 2.2); fill('#8a3049');
    // 귀와 머리
    for (const k of [-1, 1]) { g.save(); g.scale(k, 1); paint('M7,-85.6 C9.4,-92 13.6,-98.4 16.6,-100.6 C18.4,-101.4 19.2,-100 19.3,-98 C19.8,-90 19.2,-82 17.6,-76 Z', IV, [7, -101, 20, -76], { b: .2 }); g.strokeStyle = 'rgba(112,88,98,.5)'; g.lineWidth = .7; g.stroke(P2D('M7,-85.6 C9.4,-92 13.6,-98.4 16.6,-100.6 C18.4,-101.4 19.2,-100 19.3,-98 C19.8,-90 19.2,-82 17.6,-76')); paint('M10.6,-86 C12.4,-91 14.8,-95 16.5,-96.6 C17.2,-91 17,-84 15.8,-79.6 Z', '#d9a49b', [10, -97, 17, -79], { b: .3 }); hair([[11, -83, 12.4, -88, 14.4, -91], [12.6, -82, 14, -87, 15.6, -89]], '#fff8ec', .7, .8); g.restore(); }
    paint('M0,-88.6 C12,-88.8 20.8,-81.6 21.6,-71.4 C22.2,-61.2 13,-52.8 0,-52.6 C-13,-52.8 -22.2,-61.2 -21.6,-71.4 C-20.8,-81.6 -12,-88.8 0,-88.6 Z', IV, [-22, -89, 22, -52], { a: .6, b: .24, lo: '#5a4468', in() { ell(0, -54, 17, 5); g.fillStyle = 'rgba(90,68,104,.12)'; g.fill(); ell(0, -62.5, 8.6, 6); g.fillStyle = 'rgba(255,252,244,.7)'; g.fill(); } });
    { g.strokeStyle = 'rgba(112,88,98,.5)'; g.lineWidth = .7; g.stroke(P2D('M0,-88.6 C12,-88.8 20.8,-81.6 21.6,-71.4 C22.2,-61.2 13,-52.8 0,-52.6 C-13,-52.8 -22.2,-61.2 -21.6,-71.4 C-20.8,-81.6 -12,-88.8 0,-88.6 Z')); }
    furry(0, -71, 21.4, 17.6, .15, 1.15, 12, 2.6, '#8f7c80', .55, 5); furry(0, -71, 21.4, 17.6, 2, 3, 12, 2.6, '#8f7c80', .55, 9);
    hair([[-3, -87, -2.6, -84, -2.8, -81.4], [0, -87.6, 0, -84, 0, -80.6], [3, -87, 2.6, -84, 2.8, -81.4]], '#c9b3a4', 1, .8);
    eyePair(p, -9.4, 9.4, -69.4, D); for (const k of [-1, 1]) { ell(k * 13.6, -63.6, 3.6, 2.2); g.fillStyle = rad(k * 13.6, -63.6, 3.8, ['rgba(214,128,118,.34)', 'rgba(214,128,118,0)']); g.fill(); }
    poly([[-1.7, -65.6], [1.7, -65.6], [0, -63.7]], 1); g.lineJoin = 'round'; fill('#b8696a'); stroke('#b8696a', .7); muzzle(p, -63.4, D); hair([[-10, -62.6, -18, -64.6, -25.5, -64], [-10, -61, -18, -61, -25, -58.8], [10, -62.6, 18, -64.6, 25.5, -64], [10, -61, 18, -61, 25, -58.8]], '#9c8c94', .42, .9);
  },
  fox(p) {
    const RU = '#c4683a', DR = '#8f4326', CR = '#f6e7d2', D = '#2d2233', LN = '#e9dfcd', tip = p.tip || '#3f7f8c';
    // 붓 같은 꼬리
    g.save(); g.translate(9, -11); g.rotate(.62); paint('M-1,5 C-13,-4 -18,-20 -13,-34 C-10.6,-43 -4,-50 1.6,-59 C5,-49 13.4,-42 14,-30 C14.6,-16 9,-2 3,5 Z', RU, [-16, -59, 15, 5], { in() { paint('M-15.5,-32 C-11,-38 -9.4,-33 -6,-38.4 C-3.4,-33 0,-39.4 3,-34 C6,-39.4 8.6,-33.4 15.5,-36 L15,-62 L-15,-62 Z', tip, [-15, -60, 15, -32], { a: .5 }); const R = seeded(4), L = []; for (let i = 0; i < 26; i++) { const x = -10 + R() * 20, y = -4 - R() * 44; L.push([x * .7, y, x * .8, y - 3, x * .78, y - 6.4]); } hair(L, '#fff0d8', .55, .32); } }); g.restore();
    for (const k of [-1, 1]) { g.save(); g.scale(k, 1); paint('M2.4,-20 L2.8,-4 C2.6,-1.2 3.4,0 6.4,0 C10.2,0 12,-1.4 10.2,-4.2 L10,-20 Z', '#4a2f33', [2, -20, 12, 0], { hi: '#a9786a' }); g.restore(); }
    // 화가 작업복
    paint('M-8,-51 C-14,-45 -16.6,-28 -18,-15 C-10,-11.6 10,-11.6 18,-15 C16.6,-28 14,-45 8,-51 Z', LN, [-18, -51, 18, -12], { b: .28, lo: '#4b3f63', in() { hair([[-8, -42, -11, -28, -11.4, -14], [8.6, -40, 11, -28, 11.4, -14], [0, -40, .6, -26, 0, -13]], '#a5967f', .6, .55); for (const q of [[-9, -24, 1.7, '#b4526a'], [-5.6, -20.4, 1.1, '#d2a546'], [7.6, -19.6, 1.8, '#47806f'], [10.6, -26, 1, '#4689a8'], [4.2, -24.6, .8, '#b4526a']]) { ell(q[0], q[1], q[2], q[2] * .8, .4); g.globalAlpha = .8; fill(q[3]); g.globalAlpha = 1; } } });
    rr(-5.6, -32, 11.2, 7, 1.6); g.fillStyle = 'rgba(120,103,90,.16)'; g.fill(); stroke('rgba(120,103,90,.4)', .5);
    const A = LIFT[p.arm] || LIFT['']; sleeve(1, A[1], LN, '#4a2f33'); sleeve(-1, A[0], LN, '#4a2f33', 0, p.arm === 'pen' ? () => { g.translate(0, 26); g.rotate(1.9); brushPic(38, tip); } : 0);
    // 목도리
    paint('M-10.6,-54 C-6,-49 6,-49 10.6,-54 C13,-51 12.4,-47.6 9,-45.8 C3,-43 -3,-43 -9,-45.8 C-12.4,-47.6 -13,-51 -10.6,-54 Z', '#cf9a3a', [-13, -54, 13, -43], { a: .4 }); paint('M4,-46.4 C7.6,-40 8,-35 7.6,-30.4 L12.6,-31.4 C12.8,-38 11.4,-43 9,-47 Z', '#bb8730', [4, -47, 13, -30], { a: .3 }); hair([[8.4, -30.8, 8.4, -29, 8.2, -28.2], [10, -31, 10.2, -29.4, 10.2, -28.6], [11.8, -31.4, 12, -30, 12.2, -29]], '#bb8730', .7, 1);
    for (const k of [-1, 1]) { g.save(); g.scale(k, 1); paint('M6.6,-83 C10,-92 15.4,-100 19,-103.4 C20.8,-104.6 21.8,-103.4 21.9,-101 C22.4,-92 21,-83 18,-75 Z', RU, [6, -104, 22, -75]); paint('M11,-85 C13.6,-91.6 16.8,-97 19,-99.4 C19.6,-92 18.6,-85 16.8,-79.6 Z', '#3f2831', [11, -100, 20, -79], { hi: '#b98a78', a: .3 }); hair([[11.6, -81.4, 13.4, -87.4, 15.8, -91.4], [13.6, -80.4, 15.4, -86, 17, -89]], CR, .8, .85); g.restore(); }
    const head = 'M0,-87.4 C10.6,-87.4 19,-82 21.4,-73 C23.4,-71 24.6,-67 23.4,-64.6 C17,-62.4 10.6,-55 4.4,-52 C1.6,-50.8 -1.6,-50.8 -4.4,-52 C-10.6,-55 -17,-62.4 -23.4,-64.6 C-24.6,-67 -23.4,-71 -21.4,-73 C-19,-82 -10.6,-87.4 0,-87.4 Z';
    paint(head, RU, [-24, -88, 24, -51], { a: .4, b: .26, in() { for (const k of [-1, 1]) { g.save(); g.scale(k, 1); paint('M25,-66 C17,-71.6 8,-67.6 3.4,-60 C1.4,-56.6 0,-52 0,-49 L25,-49 Z', CR, [0, -70, 25, -50], { b: .22 }); g.restore(); } } });
    furry(0, -69, 22, 16.6, -.1, .8, 9, 3, CR, .6, 6); furry(0, -69, 22, 16.6, 2.34, 3.24, 9, 3, CR, .6, 8); hair([[-4, -84, -3, -80, -3.4, -76.6], [0, -85, 0, -80, 0, -75.6], [4, -84, 3, -80, 3.4, -76.6]], DR, .8, .4);
    eyePair(p, -9.6, 9.6, -69.2, D); ell(0, -57.6, 2.5, 1.9); fill(D); ell(-.7, -58.2, .8, .45); fill('rgba(255,255,255,.55)'); muzzle(p, -55.9, D);
    // 베레모
    g.save(); g.translate(-3, -84.6); g.rotate(-.13); paint('M-15,1.6 C-19,-4 -12,-11.6 .4,-12 C13,-12 20.6,-5.4 15.6,1.6 C8,5 -8,5 -15,1.6 Z', '#2f5d63', [-18, -12, 18, 4], { hi: '#9fd0cf', a: .5, b: .4 }); g.beginPath(); g.moveTo(1, -11.6); g.quadraticCurveTo(1, -14.4, 3, -15.6); stroke('#2f5d63', 1.6); g.restore();
  }
};
// 얼굴만 있는 친구들: 토끼와 부엉이
Object.assign(BODY, {
  rabbit() {
    const F = '#d9cdbf', D = '#2d2740'; paint('M-22,-40 C-21,-50 -10,-54 0,-54 C10,-54 21,-50 22,-40 L24,-30 L-24,-30 Z', '#7f78a8', [-24, -54, 24, -30]); paint('M-11,-54 C-6,-47 6,-47 11,-54 C8,-58 -8,-58 -11,-54 Z', '#f5eee0', [-11, -58, 11, -47]);
    for (const k of [-1, 1]) { g.save(); g.scale(k, 1); g.translate(8, -84); g.rotate(k < 0 ? .1 : .16); paint('M-5.4,2 C-7.6,-10 -6,-26 -.4,-31 C6,-27 7.4,-10 5.4,2 Z', F, [-7, -31, 7, 2]); paint('M-2.8,0 C-4,-10 -3,-22 0,-26 C3.4,-21 4,-9 2.8,0 Z', '#d3a39a', [-4, -26, 4, 0], { b: .3 }); g.restore(); }
    paint('M0,-87 C12,-87 19.6,-79 20,-69.6 C20.4,-59.6 12,-52.6 0,-52.4 C-12,-52.6 -20.4,-59.6 -20,-69.6 C-19.6,-79 -12,-87 0,-87 Z', F, [-20, -87, 20, -52], { a: .6, b: .26, in() { ell(0, -60.6, 9.6, 7); g.fillStyle = 'rgba(255,251,242,.85)'; g.fill(); for (const k of [-1, 1]) { ell(k * 9.4, -69.4, 5, 5.6); g.fillStyle = 'rgba(255,251,242,.4)'; g.fill(); } } });
    furry(0, -70, 19.6, 17, .1, 1.1, 11, 2.6, '#a08f86', .55, 5); furry(0, -70, 19.6, 17, 2.05, 3.05, 11, 2.6, '#a08f86', .55, 9); eyePair({}, -9.4, 9.4, -69, D); poly([[-1.8, -64.6], [1.8, -64.6], [0, -62.4]], 1); fill('#b8696a'); stroke('#b8696a', .7); muzzle({ mood: '' }, -62.2, D); hair([[-9, -61, -17, -63, -24, -62], [-9, -59.6, -17, -59.6, -23.4, -57], [9, -61, 17, -63, 24, -62], [9, -59.6, 17, -59.6, 23.4, -57]], '#94858a', .42, .9);
  },
  owl() {
    const F = '#8c6a50', D = '#2b2236', L = '#efe0c6'; paint('M-22,-34 C-23,-50 -12,-56 0,-56 C12,-56 23,-50 22,-34 L24,-28 L-24,-28 Z', F, [-24, -56, 24, -28]); paint('M-12,-52 C-6,-56 6,-56 12,-52 L14,-28 L-14,-28 Z', L, [-14, -56, 14, -28], { in() { for (let j = 0; j < 4; j++) hair([-9, -4.5, 0, 4.5, 9].map(x => [x - 1.6 + (j % 2) * 2, -48 + j * 5, x + (j % 2) * 2, -45.6 + j * 5, x + 1.6 + (j % 2) * 2, -48 + j * 5]), '#8c6a50', .9, .75); } });
    paint('M-17,-96 C-15,-90 -9,-88 0,-88 C9,-88 15,-90 17,-96 C20,-88 21.4,-78 21,-70 C20.4,-58 11,-51.6 0,-51.4 C-11,-51.6 -20.4,-58 -21,-70 C-21.4,-78 -20,-88 -17,-96 Z', F, [-21, -96, 21, -51], { a: .42 }); furry(0, -72, 20.6, 19, 3.5, 5.9, 20, 3, '#5d4334', .7, 4);
    for (const k of [-1, 1]) { g.save(); g.scale(k, 1); paint('M0,-78 C4,-84.6 15,-84.6 17.6,-75 C19.4,-65 12,-57.6 5,-58.4 C1.6,-59 0,-62 0,-66 Z', L, [0, -84, 18, -58], { b: .26 }); g.restore(); }
    for (const k of [-1, 1]) { circ(k * 8.6, -71, 6); g.fillStyle = rad(k * 8.6 - 1.6, -73, 8, ['#f5cf73', '#c9862c']); g.fill(); stroke('#6b452a', .8); circ(k * 8.6, -71, 3.5); fill(D); circ(k * 8.6 - 1.2, -72.6, 1.2); fill('#fff'); } paint('M-3,-66.6 C-1.4,-68.4 1.4,-68.4 3,-66.6 C2.4,-62.6 1,-60.4 0,-59.4 C-1,-60.4 -2.4,-62.6 -3,-66.6 Z', '#c98f3c', [-3, -68, 3, -59], { a: .5 });
  }
});
// 둥근 액자 속 얼굴. k: a 고양이, b 여우, c 토끼, d 부엉이
const FACE = { a: ['cat', '#c9d3e4', '#8d9fc0'], b: ['fox', '#d3e1d4', '#86a893'], c: ['rabbit', '#ddd8ea', '#a29ac4'], d: ['owl', '#efe0c0', '#c9a764'] };
let face = function (k, x, y, r) { const f = FACE[k], im = cached('face' + k, r * 2.2, r * 2.2, (w, h) => { g.translate(w / 2, h / 2); circ(0, r * .05, r); fill('rgba(45,43,69,.16)'); circ(0, 0, r); g.save(); g.clip(); g.fillStyle = rad(-r * .3, -r * .5, r * 1.9, [f[1], f[2]]); g.fillRect(-r, -r, r * 2, r * 2); const s = r / (k === 'c' ? 39 : 33); g.scale(s, s); g.translate(0, k === 'c' ? 82 : 74); BODY[f[0]]({ mood: '', arm: '' }); g.restore(); circ(0, 0, r * .985); stroke('#c9a45a', r * .05); circ(0, 0, r * .93); stroke('rgba(255,250,236,.85)', r * .025); }); g.drawImage(im, x - r * 1.1, y - r * 1.1, r * 2.2, r * 2.2); }
// 단계 그림: 씨앗, 새싹, 꽃송이, 큰나무. (x, y)는 가운데, s는 높이
function plant(lv, x, y, s) { const im = cached('plant' + lv, s * 1.2, s * 1.2, w => { g.translate(w / 2, w / 2); g.scale(s / 100, s / 100); PLANT[lv](); }); g.drawImage(im, x - s * .6, y - s * .6, s * 1.2, s * 1.2); }
const SOIL = () => { paint('M-36,38 C-30,26 -14,24 0,25 C16,24 30,27 36,38 C24,46 -24,46 -36,38 Z', '#7c5a44', [-36, 24, 36, 46], { a: .35 }); dabs(18, 5, R => { ell(-28 + R() * 56, 32 + R() * 8, 1 + R() * 2, .8 + R()); g.fillStyle = R() > .5 ? 'rgba(255,230,190,.25)' : 'rgba(40,24,30,.3)'; g.fill(); }); };
const PLANT = [
  () => { SOIL(); g.save(); g.rotate(.22); paint('M0,-30 C15,-20 21,0 16,15 C12,26 -12,26 -16,15 C-21,0 -15,-20 0,-30 Z', '#b07a48', [-20, -30, 20, 26], { a: .6, b: .42 }); hair([[0, -28, 2, -4, 0, 23], [-5, -24, -11, -4, -8, 20], [5, -24, 12, -4, 8, 20], [-9, -16, -17, -2, -12.6, 14], [9, -16, 17, -2, 12.6, 14]], '#6d4328', .9, .55); ell(-6, -8, 2.4, 8, .2); g.fillStyle = 'rgba(255,246,222,.5)'; g.fill(); g.restore(); g.beginPath(); g.moveTo(3, -29); g.quadraticCurveTo(2, -37, 9, -41); stroke('#8fa86a', 3); paint('M8,-41 C12,-48 20,-48 24,-45 C21,-39 14,-37 8,-41 Z', '#9db77c', [8, -48, 24, -37]); },
  () => { SOIL(); g.beginPath(); g.moveTo(0, 30); g.quadraticCurveTo(-3, 6, 1, -12); stroke('#6f9461', 4.4); paint('M1,-10 C-6,-32 -26,-40 -40,-34 C-38,-18 -20,-4 1,-10 Z', '#7fa66b', [-40, -40, 1, -4], { a: .55 }); paint('M1,-12 C4,-36 24,-48 40,-42 C40,-24 22,-8 1,-12 Z', '#8fb574', [1, -48, 40, -8], { a: .55 }); hair([[0, -11, -18, -20, -35, -31], [2, -13, 18, -26, 35, -38]], '#f2f0cf', 1.1, .7); },
  () => { g.beginPath(); g.moveTo(0, 44); g.quadraticCurveTo(-4, 20, 0, 0); stroke('#5f8560', 4); paint('M-2,26 C-12,10 -28,8 -36,14 C-30,28 -16,34 -2,30 Z', '#7fa66b', [-36, 8, -2, 34]); paint('M-1,34 C8,18 24,16 32,20 C28,34 14,40 -1,38 Z', '#6d9662', [-1, 16, 32, 40]); for (const [a, l, c] of [[-1.35, 34, '#a8475d'], [1.35, 34, '#a8475d'], [-.75, 40, '#b9586b'], [.75, 40, '#b9586b'], [-.28, 42, '#c96f7e'], [.3, 42, '#c96f7e']]) { g.save(); g.translate(0, 2); g.rotate(a); paint(`M0,2 C-15,-${l * .3} -13,-${l * .86} 0,-${l} C13,-${l * .86} 15,-${l * .3} 0,2 Z`, c, [-13, -l, 13, 2], { a: .5, b: .34 }); hair([[0, 0, 0, -l * .4, 0, -l * .78], [-2, 0, -6, -l * .4, -5, -l * .66], [2, 0, 6, -l * .4, 5, -l * .66]], '#7d2c44', .6, .4); g.restore(); } g.save(); g.translate(0, 3); paint('M0,0 C-11,-9 -9,-24 0,-31 C9,-24 11,-9 0,0 Z', '#dd8e94', [-9, -31, 9, 0], { a: .6 }); g.restore(); },
  () => { ell(0, 42, 32, 4); g.fillStyle = 'rgba(40,34,60,.18)'; g.fill(); paint('M-9,42 C-5,28 -6,14 -8,0 L8,0 C6,14 5,28 11,42 C4,39 -3,39 -9,42 Z', '#7a5a46', [-10, 0, 11, 42]); const R = seeded(12); for (let i = 0; i < 230; i++) { const a = R() * TAU, q = Math.sqrt(R()), px = Math.cos(a) * q * 38, py = -14 + Math.sin(a) * q * 30, li = clamp(.5 - px / 38 * .32 - (py + 14) / 30 * .42 + (R() - .5) * .3, 0, 1); ell(px, py, 3.4 + R() * 3, 2.2 + R() * 2, R() * 3); g.globalAlpha = .86; fill(mix(mix('#4f7d68', '#1e3138', .4), mix('#6fa07c', '#f2e2aa', .5), li)); } g.globalAlpha = 1; for (let i = 0; i < 9; i++) { circ(-26 + R() * 52, -32 + R() * 38, 1.8); fill('#d98a6a'); } }
];
function muzzle(p, y, c) { if (p.open) { g.beginPath(); g.moveTo(-3, y + 1); g.quadraticCurveTo(0, y + 7, 3, y + 1); g.quadraticCurveTo(0, y + 2.4, -3, y + 1); g.closePath(); fill('#8c3b4c'); } g.beginPath(); g.moveTo(0, y); g.lineTo(0, y + 1.2); g.moveTo(-3.6, y + (p.mood === 'joy' ? .6 : 1.2)); g.quadraticCurveTo(-2, y + 3.2, 0, y + 1.4); g.quadraticCurveTo(2, y + 3.2, 3.6, y + (p.mood === 'joy' ? .6 : 1.2)); stroke(c, .75); }
// 그림 붓: 끝이 (0,0)
function brushPic(len, c) { const w = len * .07; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-w * 1.3, -len * .1, -w * .8, -len * .19); g.lineTo(w * .8, -len * .19); g.quadraticCurveTo(w * 1.3, -len * .1, 0, 0); fill(c); g.fillStyle = '#cdbb8d'; g.fillRect(-w * .8, -len * .3, w * 1.6, len * .115); g.beginPath(); g.moveTo(-w * .75, -len * .3); g.quadraticCurveTo(-w * 1.1, -len * .55, -w * .3, -len); g.lineTo(w * .3, -len); g.quadraticCurveTo(w * 1.1, -len * .55, w * .75, -len * .3); g.closePath(); fill('#6b4636'); }
function actor(kind, x, y, s, o) {
  o = o || {}; const t = T + (o.ph || (kind === 'fox' ? .6 : 0)), still = calm(), pose = { mood: o.mood || '', arm: o.arm === 'wave' && !still && Math.sin(t * 7) < 0 ? 'wave2' : o.arm || '', av: o.av, open: o.talk && Math.sin(T * 12) > 0 ? 1 : 0, blink: !still && (t * .27) % 1 > .965 ? 1 : 0, tip: o.tip };
  const key = ['act', kind, pose.mood, pose.arm, pose.open, pose.blink, pose.tip || '', o.av ? avKey(o.av) : ''].join(), cw = s * 1.5, ch = s * 1.3; let im = cached(key, cw, ch, (w, h) => { g.save(); g.translate(w / 2, h * .95); g.scale(s / 105, s / 105); BODY[kind](pose); g.restore(); grain(w, h, .8, 1); });
  const hop = o.hop && !still ? -Math.abs(Math.sin(t * 5.6)) * s * .06 : 0, br = still ? 1 : 1 + Math.sin(t * 2.1) * .006; g.save(); ell(x, y, s * .2, s * .024); g.fillStyle = 'rgba(38,32,60,.2)'; g.fill(); g.translate(x, y + hop); g.scale(o.flip ? -1 : 1, br); g.drawImage(im, -cw / 2, -ch * .95, cw, ch); g.restore();
}
const cat = (x, y, s, o) => actor('cat', x, y, s, o), fox = (x, y, s, o) => actor('fox', x, y, s, o);
function pencil(x, y, len, c) { g.save(); g.translate(x, y); const w = len * .13; g.beginPath(); g.moveTo(0, 0); g.lineTo(-w / 2, -w * 1.5); g.lineTo(w / 2, -w * 1.5); g.closePath(); fill('#ecd3b0'); g.beginPath(); g.moveTo(0, 0); g.lineTo(-w * .17, -w * .5); g.lineTo(w * .17, -w * .5); g.closePath(); fill('#3a3550'); g.fillStyle = c; g.fillRect(-w / 2, -len, w, len - w * 1.5); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(-w / 2, -len, w * .3, len - w * 1.5); g.fillStyle = 'rgba(30,24,60,.22)'; g.fillRect(w * .2, -len, w * .3, len - w * 1.5); g.fillStyle = '#cdbb8d'; g.fillRect(-w / 2, -len - w * .5, w, w * .55); rr(-w / 2, -len - w * 1.1, w, w * .7, w * .2); fill('#b86b6f'); g.restore(); }

// ── 아이콘: 가는 선으로 그린다. 가운데 (x, y), 크기 s
function icon(k, x, y, s, c) {
  g.save(); g.translate(x, y); g.scale(s / 24, s / 24); const q = (d, f, w) => { const p = P2D(d); if (f) { g.fillStyle = f === 1 ? c : f; g.fill(p); } if (f !== 1 || w) { g.strokeStyle = c; g.lineWidth = w || 1.7; g.lineCap = g.lineJoin = 'round'; g.stroke(p); } }, O = (a, b, r, f) => { circ(a, b, r); if (f) fill(f === 1 ? c : f); else stroke(c, 1.7); };
  switch (k) {
    case 'shade': O(0, 0, 8.6, '#fff'); g.fillStyle = lin(-7, -7, 7, 7, [[0, 'rgba(58,44,92,0)'], [.35, 'rgba(58,44,92,.16)'], [1, 'rgba(58,44,92,.95)']]); circ(0, 0, 8.6); g.fill(); O(0, 0, 8.6); break;
    case 'next': q('M-5.5,-8.6 L8.6,0 L-5.5,8.6 Z', 1, 1.8); break;
    case 'back': q('M3.6,-7.6 L-4.4,0 L3.6,7.6', 0, 2.1); break;
    case 'x': q('M-6.2,-6.2 L6.2,6.2 M6.2,-6.2 L-6.2,6.2', 0, 2); break;
    case 'check': q('M-8,.4 L-2.4,6.2 L8.4,-5.8', 0, 2.3); break;
    case 'home': q('M-9.4,.2 L0,-8.8 L9.4,.2 M-6.6,-2 V8.6 H6.6 V-2 M-2,8.6 V2.6 H2 V8.6'); break;
    case 'say': q('M-10,-3 H-6.4 L-.6,-8 V8 L-6.4,3 H-10 Z M3.4,-3.6 A5,5 0 0 1 3.4,3.6 M6.4,-6.6 A9.4,9.4 0 0 1 6.4,6.6'); break;
    case 'mute': q('M-10,-3 H-6.4 L-.6,-8 V8 L-6.4,3 H-10 Z M4,-3 L10,3 M10,-3 L4,3'); break;
    case 'note': q('M-.4,6.4 V-9.4 C1,-5.6 6.4,-5 5.4,.4'); g.save(); g.translate(-3.5, 6.7); g.rotate(-.35); ell(0, 0, 3.6, 2.6); fill(c); g.restore(); break;
    case 'notes': q('M-3.6,6.4 V-6.8 L7.6,-9 V4.4 M-3.6,-3 L7.6,-5.2'); for (const e of [[-6.4, 6.7], [4.8, 4.7]]) { g.save(); g.translate(e[0], e[1]); g.rotate(-.35); ell(0, 0, 3.2, 2.35); fill(c); g.restore(); } break;
    case 'keys': rr(-10, -7.4, 20, 14.8, 2); fill('#fffdf8'); stroke(c, 1.6); q('M-3.4,1 V7.2 M3.4,1 V7.2', 0, 1.2); for (const d of [-3.4, 3.4]) { rr(d - 1.9, -7.2, 3.8, 8.6, .8); fill(c); } break;
    case 'pen': g.rotate(.72); pencil(0, 11.4, 21, '#c98f3c'); break;
    case 'brush': g.rotate(.72); g.translate(0, 11.4); brushPic(23, '#b4526a'); break;
    case 'bucket': q('M-7.4,-1.6 L1,-9.4 L8.6,-1 L.2,7 Z'); q('M-6,-.6 H8.2 L.2,7 Z', rgba('#b4526a', .8), .6); q('M-3.4,-5.4 V-10'); q('M9.4,3 C11.6,6 11,8.6 9.2,8.6 C7.4,8.6 7.2,6 9.4,3 Z', '#b4526a', .6); break;
    case 'eraser': g.rotate(-.6); rr(-9, -4.4, 18, 8.8, 1.8); fill('#fffdf8'); g.save(); g.clip(); g.fillStyle = '#c98f84'; g.fillRect(1, -5, 9, 10); g.restore(); rr(-9, -4.4, 18, 8.8, 1.8); stroke(c, 1.6); q('M1,-4.4 V4.4', 0, 1.4); break;
    case 'undo': q('M-4.6,-8.4 L-9,-4 L-4.6,.4 M-8.4,-4 H2.4 A5.6,5.6 0 0 1 2.4,7.4 H-4', 0, 1.9); break;
    case 'redo': q('M7.8,-3.6 A8,8 0 1 0 8,2.6 M8.6,-8.6 V-3.2 H3.2', 0, 1.9); break;
    case 'trash': q('M-8.4,-6 H8.4 M-3.2,-6 V-9 H3.2 V-6 M-6.4,-6 L-5.4,9 H5.4 L6.4,-6 M-2,-2 V5 M2,-2 V5', 0, 1.6); break;
    case 'lock': rr(-6.6, -1.6, 13.2, 10, 2.2); fill(c); q('M-4,-1.6 V-5 A4,4 0 0 1 4,-5 V-1.6', 0, 1.8); O(0, 3, 1.3, '#fffdf8'); break;
    case 'gear': q('M-9,-5.6 H9 M-9,0 H9 M-9,5.6 H9', 0, 1.6); for (const e of [[-4, -5.6], [4, 0], [-1.4, 5.6]]) { O(e[0], e[1], 2.5, '#fffdf8'); O(e[0], e[1], 2.5); } break;
    case 'mic': rr(-3.4, -10, 6.8, 12, 3.4); fill(c); q('M-6.8,-1.4 A6.8,6.8 0 0 0 6.8,-1.4 M0,5.4 V9 M-3.6,9.4 H3.6', 0, 1.7); break;
    case 'pic': rr(-10, -8, 20, 16, 1.6); fill('#fffdf8'); stroke(c, 1.6); O(-4.4, -3, 1.8, C.gold); q('M-9.4,6.6 L-3.4,.6 L.6,4 L4.4,-1 L9.4,4.8', 0, 1.5); break;
    case 'paper': q('M-7,-10 H3 L7.4,-5.4 V10 H-7 Z M3,-10 V-5.4 H7.4', '#fffdf8', 1.6); q('M-3.6,4 C-2,-4 .8,6 3.8,-.6', 0, 1.5); break;
    case 'phone': rr(-6.6, -10.4, 13.2, 20.8, 2.4); fill('#fffdf8'); stroke(c, 1.6); g.beginPath(); g.moveTo(-3.6, 3.6); g.bezierCurveTo(-2, -6, 1, 5.6, 3.6, -3); stroke('#b4526a', 1.6); O(0, 7.6, .7, 1); break;
    case 'star': star(0, .6, 10.4, c); break;
    case 'drum': q('M-9.4,-3.6 V4.4 C-9.4,8.4 9.4,8.4 9.4,4.4 V-3.6', '#fffdf8', 1.6); ell(0, -3.6, 9.4, 3.8); fill('#e7d2a4'); stroke(c, 1.6); q('M-9,-1 L-4.6,7 L0,.2 L4.6,7 L9,-1', 0, .9); break;
    case 'save': q('M0,-10 V3.4 M-5,-1.4 L0,3.6 L5,-1.4 M-9,4 V9 H9 V4', 0, 1.8); break;
    case 'ear': q('M-5.4,-2 C-5.4,-12 7.4,-11.6 7,-2.6 C6.8,2 2.6,3 2.4,7 C2,11 -3,10.6 -3.2,7 M-2,-2 C-2,-6.6 3.4,-6.6 3.4,-2.8 C3.4,0 .4,.4 .4,3', 0, 1.7); break;
    case 'stage': q('M-10,-9 H10 V7.4 C6.4,4.6 4.6,-1 4.4,-5.6 H-4.4 C-4.6,-1 -6.4,4.6 -10,7.4 Z', '#b4526a', 1.2); q('M-10.4,9.4 H10.4', 0, 1.8); break;
    case 'dice': rr(-8.6, -8.6, 17.2, 17.2, 3.4); fill('#fffdf8'); stroke(c, 1.6); for (const e of [[-4, -4], [4, 4], [0, 0], [4, -4], [-4, 4]]) O(e[0], e[1], 1.4, 1); break;
    case 'hand': q('M-6.6,1.6 V-3.4 A1.7,1.7 0 0 1 -3.2,-3.4 V-7.4 A1.7,1.7 0 0 1 .2,-7.4 V-8.6 A1.7,1.7 0 0 1 3.6,-8.6 V-6 A1.7,1.7 0 0 1 7,-6 V3 C7,8 4.4,10.4 .4,10.4 C-3.4,10.4 -5,8.6 -7,5.6 L-10,1.4 A1.6,1.6 0 0 1 -7.6,-.6 L-5.4,2', '#fffdf8', 1.5); q('M-3.2,-3.6 V1 M.2,-7 V.6 M3.6,-6 V1', 0, 1.3); break;
    case 'clef': { const k2 = 22 / 1740; g.save(); g.translate(-4.6, 4.6); g.scale(k2, k2); g.fillStyle = c; g.fill(P2D(GLYPH.G)); g.restore(); break; }
    case 'up': q('M-7.6,3.8 L0,-4 L7.6,3.8', 0, 2.1); break;
    case 'down': q('M-7.6,-3.8 L0,4 L7.6,-3.8', 0, 2.1); break;
    case 'plus': q('M0,-8 V8 M-8,0 H8', 0, 2); break;
    case 'swap': q('M-8,-4 H7 M3,-8 L7.4,-4 L3,0 M8,5 H-7 M-3,1 L-7.4,5 L-3,9', 0, 1.7); break;
  }
  g.restore();
}

// ── 배경: 해 질 녘의 정원과 유리 온실, 음악실, 화실
function dabs(n, sd, f) { const R = seeded(sd); for (let i = 0; i < n; i++) f(R, i); }
// 붓 자국을 모아 만든 나무
function tree(x, y, h, c, o) {
  o = o || {}; const R = seeded(Math.round(x * 7 + h)), tw = h * .05; g.beginPath(); g.moveTo(x - tw, y); g.quadraticCurveTo(x - tw * .3, y - h * .3, x - tw * .5, y - h * .55); g.lineTo(x + tw * .5, y - h * .55); g.quadraticCurveTo(x + tw * .4, y - h * .3, x + tw * 1.1, y); g.closePath(); fill(o.trunk || mix(c, '#241f38', .55));
  const tall = o.tall, rx = h * (tall ? .13 : .3), ry = h * (tall ? .46 : .31), cy = y - h * (tall ? .54 : .67); for (let i = 0; i < (tall ? 90 : 130); i++) { const a = R() * TAU, q = Math.sqrt(R()), k = tall ? 1 - clamp((Math.sin(a) * -q + .2) * .8, 0, .9) : 1, px = x + Math.cos(a) * q * rx * k, py = cy + Math.sin(a) * q * ry, li = clamp(.5 - (px - x) / rx * .32 - (py - cy) / ry * .42 + (R() - .5) * .35, 0, 1); ell(px, py, h * (.035 + R() * .035), h * (.02 + R() * .022), R() * 3); g.globalAlpha = .8; fill(mix(mix(c, '#1e2138', .42), mix(c, o.light || '#f2dca6', .5), li)); } g.globalAlpha = 1;
}
function hills(w, h, y, a, c0, c1, sd) { const R = seeded(sd), p = [R(), R(), R()]; g.beginPath(); g.moveTo(0, h); for (let i = 0; i <= 48; i++) { const t = i / 48; g.lineTo(t * w, y - a * (Math.sin(t * 5 + p[0] * 6) * .5 + Math.sin(t * 9.5 + p[1] * 6) * .28 + Math.sin(t * 17 + p[2] * 6) * .09)); } g.lineTo(w, h); g.closePath(); g.fillStyle = lin(0, y - a, 0, y + a * 3.4, [c0, c1]); g.fill(); }
// 꽃 한 송이: 꽃잎은 물감 한 번씩
function bloom(x, y, r, c, k, o) {
  const n = k === 1 ? 5 : k === 2 ? 11 : 7; for (let i = 0; i < n; i++) { const a = i * TAU / n + x, q = k === 2 ? r * .95 : r * .62; g.save(); g.translate(x + Math.cos(a) * q * .8, y + Math.sin(a) * q * .62); g.rotate(a); ell(0, 0, k === 2 ? r * .46 : r * .55, k === 2 ? r * .17 : r * .42); fill(i % 2 ? c : mix(c, '#fff4dc', .22)); g.restore(); } ell(x, y, r * .3, r * .24); fill(o || '#d9a441'); ell(x + r * .05, y + r * .06, r * .16, r * .11); g.fillStyle = 'rgba(90,50,40,.35)'; g.fill();
}
function sprig(x, y, h, c, lean, kind) { // 잎이 달린 줄기
  const tx = x + lean * h * .5, ty = y - h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + lean * h * .05, y - h * .6, tx, ty); stroke(c, Math.max(.8, h * .016)); const n = kind ? 9 : 7; for (let i = 1; i <= n; i++) { const t = i / (n + .4), u = 1 - t, px = u * u * x + 2 * u * t * (x + lean * h * .05) + t * t * tx, py = u * u * y + 2 * u * t * (y - h * .6) + t * t * ty, l = h * (kind ? .05 : .15) * (1.1 - t * .6); for (const k of [-1, 1]) { g.save(); g.translate(px, py); g.rotate(k * (kind ? .5 : .95) + lean * .6); if (kind) { ell(0, -l * .5, l * .42, l * .62); fill(mix(kind, '#ffffff', i % 2 ? .15 : 0)); } else { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-l * .34, -l * .5, 0, -l); g.quadraticCurveTo(l * .34, -l * .5, 0, 0); fill(mix(c, k > 0 ? '#1f2440' : '#f0e2b4', .18)); } g.restore(); } }
}
function road(w, h, hy, k) { const z = Math.pow(1 - k, 1.7), cx = w * .5 + Math.sin(k * 3.6) * w * .13 * (1 - k * .3); return { x: cx, y: hy + (h - hy) * z, r: (w > h ? h * .3 : w * .25) * (.06 + z * .94) }; }
// 유리 온실: 안에서 불빛이 새어 나온다
function glasshouse(x, y, s) {
  const arch = (cx, hw, top, bot) => { g.beginPath(); g.moveTo(cx - hw, bot); g.lineTo(cx - hw, top + hw * 1.05); g.bezierCurveTo(cx - hw, top + hw * .3, cx - hw * .4, top, cx, top - hw * .1); g.bezierCurveTo(cx + hw * .4, top, cx + hw, top + hw * .3, cx + hw, top + hw * 1.05); g.lineTo(cx + hw, bot); g.closePath(); };
  g.fillStyle = rad(x, y - s * .3, s * 1.1, ['rgba(255,214,140,.42)', 'rgba(255,214,140,0)']); g.fillRect(x - s * 1.2, y - s * 1.5, s * 2.4, s * 2);
  for (const [cx, hw, top] of [[x - s * .46, s * .24, y - s * .5], [x + s * .46, s * .24, y - s * .5], [x, s * .3, y - s * .82]]) {
    arch(cx, hw, top, y); g.fillStyle = lin(0, top, 0, y, ['#8fa3ad', '#f0c987', '#f7dda0']); g.fill(); g.save(); g.clip(); dabs(16, Math.round(cx), R => { const px = cx + (R() - .5) * hw * 2, hh = s * (.12 + R() * .26); sprig(px, y, hh, mix('#4d7a5e', '#22334a', R() * .5), (R() - .5) * .8); }); g.fillStyle = lin(cx - hw, 0, cx + hw, 0, [[0, 'rgba(255,255,255,.28)'], [.3, 'rgba(255,255,255,0)'], [.7, 'rgba(255,255,255,0)'], [1, 'rgba(40,40,90,.22)']]); g.fillRect(cx - hw, top - hw, hw * 2, y - top + hw);
    for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(cx - hw + hw * 2 * i / 4, top - hw); g.lineTo(cx - hw + hw * 2 * i / 4, y); stroke('rgba(250,246,232,.85)', s * .008); } for (const q of [.34, .62]) { g.beginPath(); g.moveTo(cx - hw, lerp(top, y, q)); g.lineTo(cx + hw, lerp(top, y, q)); stroke('rgba(250,246,232,.85)', s * .008); } g.restore(); arch(cx, hw, top, y); stroke('#f6f0e0', s * .016);
  }
  rr(x - s * .78, y - s * .035, s * 1.56, s * .05, 1); fill('#e9dfcb'); g.beginPath(); g.moveTo(x, y - s * .85); g.lineTo(x, y - s * .97); stroke('#f6f0e0', s * .012); circ(x, y - s * .98, s * .018); fill('#e5c270');
}
// 그랜드 피아노 옆모습
function grandPiano(x, y, s, o) {
  o = o || {}; g.save(); g.translate(x, y); g.scale((o.flip ? -1 : 1) * s / 100, s / 100); ell(2, 0, 58, 4.6); g.fillStyle = 'rgba(25,20,45,.28)'; g.fill(); const K = '#1f1f36';
  for (const q of [-34, 2, 42]) paint(`M${q - 2.6},-26 L${q - 1.4},-5 L${q + 1.4},-5 L${q + 2.6},-26 Z`, '#2a2944', [q - 3, -26, q + 3, -4]), circ(q, -3, 2.2), fill('#b98f45');
  paint('M-40,-58 C-30,-88 22,-104 52,-92 C60,-88 52,-70 36,-62 L-34,-50 Z', K, [-40, -100, 56, -50], { hi: '#7d86c4', a: .55, b: .2 }); paint('M-34,-56.6 C-24,-82 20,-97 47,-88.6 C52,-86 46,-72 32,-65 L-29,-52 Z', '#a87a39', [-34, -96, 50, -52], { a: .5, b: .4 });
  for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(-26 + i * 7, -53.6 - i * .9); g.lineTo(-8 + i * 6, -76 - i * 1.6); stroke('rgba(255,236,190,.35)', .5); }
  paint('M-46,-42 C-46,-49 -42,-51 -36,-51 L40,-51 C52,-51 56,-45 55,-37 C54,-29 46,-26 36,-26 L-36,-26 C-42,-26 -46,-30 -46,-42 Z', K, [-46, -51, 56, -26], { hi: '#8d96d0', a: .5, b: .5 }); g.beginPath(); g.moveTo(-34, -28.4); g.lineTo(40, -28.4); stroke('rgba(214,180,106,.75)', .8);
  paint('M-58,-41 L-40,-44 L-40,-36 L-58,-36 Z', '#f3ead8', [-58, -44, -40, -36], { b: .2 }); paint('M-59,-36 L-38,-36 L-38,-30 L-56,-30 Z', K, [-59, -36, -38, -30]); for (let i = 0; i < 5; i++) { g.fillStyle = '#26253f'; g.fillRect(-56 + i * 3.6, -41.4 - i * .5, 1.7, 3); } paint('M-38,-51 L-36,-66 L-24,-68 L-26,-52 Z', '#f6efe0', [-38, -68, -24, -51], { b: .25 }); for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-34, -63 + i * 3); g.lineTo(-27, -64.2 + i * 3); stroke('rgba(60,50,80,.4)', .5); }
  g.beginPath(); g.moveTo(24, -50); g.lineTo(34, -74); stroke('#b98f45', 1); g.restore();
}
function easel(x, y, s, im) {
  g.save(); g.translate(x, y); g.scale(s / 100, s / 100); ell(0, 0, 34, 3.4); g.fillStyle = 'rgba(25,20,45,.25)'; g.fill(); const wd = '#9a6b48'; for (const q of ['M-3,-96 L-27,0 L-23.6,0 L1,-94 Z', 'M3,-96 L27,0 L23.6,0 L-1,-94 Z', 'M-1.4,-100 L-1.4,-10 L1.4,-10 L1.4,-100 Z']) paint(q, wd, [-27, -100, 27, 0]); paint('M-29,-82 L29,-82 L29,-32 L-29,-32 Z', '#fbf5e8', [-29, -82, 29, -32], { b: .14 });
  g.save(); g.beginPath(); g.rect(-27, -80, 54, 46); g.clip(); if (im) im(); else { g.fillStyle = lin(0, -80, 0, -34, ['#cfdfe2', '#f4dcc0']); g.fillRect(-27, -80, 54, 46); circ(10, -66, 6); fill('#f0c27a'); g.beginPath(); g.moveTo(-27, -46); g.quadraticCurveTo(-10, -62, 4, -48); g.quadraticCurveTo(16, -58, 27, -48); g.lineTo(27, -34); g.lineTo(-27, -34); fill('#8ea887'); g.beginPath(); g.moveTo(-27, -40); g.quadraticCurveTo(0, -50, 27, -40); g.lineTo(27, -34); g.lineTo(-27, -34); fill('#5f7f66'); } g.restore(); paint('M-32,-32 L32,-32 L32,-28 L-32,-28 Z', wd, [-32, -32, 32, -28]); g.restore();
}
// 정원 풍경. hy: 지평선
function world(w, h, hy, o) {
  o = o || {}; const m = Math.min(w, h), land = w > h; g.fillStyle = lin(0, 0, 0, hy + m * .06, [[0, '#2b3560'], [.34, '#5b5f8d'], [.62, '#a98a9f'], [.84, '#e6b79a'], [1, '#f6dcb4']]); g.fillRect(0, 0, w, hy + m * .1);
  dabs(70, 11, R => { const y = R() * hy * .62, a = (1 - y / (hy * .62)) * (.3 + R() * .6); circ(R() * w, y, (.5 + R() * .9) * m / 420); g.fillStyle = 'rgba(255,248,226,' + a + ')'; g.fill(); });
  const mx = w * (land ? .9 : .84), my = hy * .2, mr = m * .05; g.fillStyle = rad(mx, my, mr * 7, [[0, 'rgba(255,240,205,.5)'], [.3, 'rgba(255,236,205,.2)'], [.65, 'rgba(255,232,205,.05)'], [1, 'rgba(255,232,205,0)']]); g.fillRect(mx - mr * 7, my - mr * 7, mr * 14, mr * 14); circ(mx, my, mr); g.fillStyle = rad(mx - mr * .3, my - mr * .3, mr * 1.5, ['#fffaf0', '#f3dfb6']); g.fill(); for (const q of [[.3, .1, .2], [-.25, .35, .14], [.05, -.4, .12]]) { circ(mx + q[0] * mr, my + q[1] * mr, q[2] * mr); g.fillStyle = 'rgba(200,170,130,.3)'; g.fill(); }
  dabs(26, 21, R => { const x = R() * w, y = hy * (.42 + R() * .46), l = w * (.1 + R() * .2); ell(x, y, l, m * (.004 + R() * .011)); g.fillStyle = 'rgba(' + (R() > .5 ? '255,226,200' : '190,150,175') + ',' + (.08 + R() * .2) + ')'; g.fill(); });
  hills(w, h, hy - m * .05, m * .075, '#8f86a6', '#dcb7a8', 3); hills(w, h, hy - m * .005, m * .05, '#6f7895', '#bda4a5', 8);
  dabs(13, 31, (R, i) => { const x = w * (i + R()) / 13; if (Math.abs(x - w * .5) < m * .2) return; tree(x, hy + m * .035, m * (.09 + R() * .09), mix('#55708a', '#4f7068', R()), { tall: R() > .45, light: '#f0c9a4' }); });
  if (!o.nohouse) glasshouse(w * (land ? .5 : .5), hy + m * .04, m * (land ? .3 : .3));
  hills(w, h, hy + m * .05, m * .02, '#6d8a74', '#4b6b62', 5); g.fillStyle = lin(0, hy + m * .05, 0, h, [[0, 'rgba(240,205,150,.3)'], [.16, 'rgba(70,104,92,0)'], [1, 'rgba(24,34,66,.62)']]); g.fillRect(0, hy + m * .04, w, h);
  // 달빛을 받은 건반 길
  const hh = h + m * .1, y0 = hy + m * .062, N = 60, L = [], Q = []; for (let i = 0; i <= N; i++) { const p = road(w, hh, y0, i / N); L.push([p.x - p.r, p.y]); Q.push([p.x + p.r, p.y]); } poly(L.map(p => [p[0] - m * .008, p[1] + m * .008]).concat(Q.map(p => [p[0] + m * .008, p[1] + m * .008]).reverse()), 1); g.fillStyle = 'rgba(20,26,50,.35)'; g.fill(); poly(L.concat(Q.slice().reverse()), 1); g.fillStyle = lin(0, y0, 0, h, ['#f7dfb8', '#efe3d2', '#c9c2d2']); g.fill();
  const K = 17; for (let i = 1; i < K; i++) { const k = i / K, p = road(w, hh, y0, k); g.beginPath(); g.moveTo(p.x - p.r, p.y); g.lineTo(p.x + p.r, p.y); stroke('rgba(64,56,92,.45)', Math.max(.5, 1.5 * (1 - k) * m / 400)); if ([0, 1, 3, 4, 5].includes((i - 1) % 7)) { const a = road(w, hh, y0, k - .016), b = road(w, hh, y0, k + .016); poly([[a.x - a.r, a.y], [a.x + a.r * .16, a.y], [b.x + b.r * .16, b.y], [b.x - b.r, b.y]], 1); g.fillStyle = lin(a.x - a.r, 0, a.x + a.r * .2, 0, ['#2b2a48', '#45446c']); g.fill(); } }
  // 풀과 꽃
  const off = (x, y) => { const p = road(w, hh, y0, clamp(1 - Math.pow(Math.max(0, y - y0) / (hh - y0), 1 / 1.7), 0, 1)); return Math.abs(x - p.x) > p.r + m * .02; };
  dabs(260, 41, R => { const q = Math.pow(R(), .8), y = hy + m * .1 + q * (h - hy), x = R() * w; if (!off(x, y)) return; const l = m * (.012 + q * .03); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l * .1, y - l * .6, x + (R() - .5) * l, y - l); stroke(mix(R() > .5 ? '#7d9c7c' : '#35544f', '#1e2a44', q * .4), Math.max(.6, l * .09)); });
  dabs(44, 53, (R, i) => { const q = Math.pow((i + R()) / 44, 1.05), y = hy + m * .11 + q * (h - hy - m * .08), x = R() * w; if (!off(x, y)) return; const s = m * (.007 + q * .017), k = i % 4; if (k === 3) sprig(x, y + s * 3, s * 7, '#557a68', (R() - .5) * .6, mix('#8a7fb8', '#c9b4d8', R())); else { g.beginPath(); g.moveTo(x, y); g.lineTo(x + s * .2, y + s * 2.6); stroke('#48695d', Math.max(.6, s * .13)); bloom(x, y, s * 1.15, ['#f3e6cf', '#c4685f', '#e0a98f'][k], k === 0 ? 2 : 1); } });
  g.fillStyle = rad(w * .5, hy, Math.max(w, h) * .95, [[0, 'rgba(20,20,50,0)'], [.62, 'rgba(20,20,50,0)'], [1, 'rgba(20,20,50,.42)']]); g.fillRect(0, 0, w, h); grain(w, h, .55);
}
// 실내: p 음악실, d 화실, s 무대
function roomBg(kind) {
  return cached('room' + kind, W, H, (w, h) => {
    const m = Math.max(w, h), e = Math.min(w, h); if (kind === 's') {
      g.fillStyle = lin(0, 0, 0, h, ['#241f3d', '#3a2b4e', '#2a2140']); g.fillRect(0, 0, w, h); g.fillStyle = rad(w / 2, h * .06, m * .72, ['rgba(255,226,170,.6)', 'rgba(255,214,150,.16)', 'rgba(255,214,150,0)']); g.fillRect(0, 0, w, h); g.fillStyle = lin(0, h * .8, 0, h, ['rgba(140,92,60,0)', 'rgba(150,98,62,.55)']); g.fillRect(0, h * .8, w, h * .2);
      const cw = clamp(w * .035, 12, 34); for (const k of [0, 1]) for (let i = 0; i < 4; i++) { const x = k ? w - (i + 1) * cw : i * cw; g.fillStyle = lin(x, 0, x + cw, 0, ['#4f1f35', '#9c3f55', '#5c253c']); g.beginPath(); g.moveTo(x, 0); g.lineTo(x + cw, 0); g.quadraticCurveTo(x + cw * 1.1, h * .5, x + cw * .86, h); g.lineTo(x, h); g.fill(); }
      const sw = Math.min(90, w / 5); for (let x = -sw * .2; x < w; x += sw) { g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + sw / 2, sw * .62, x + sw, 0); g.closePath(); g.fillStyle = lin(0, 0, 0, sw * .34, ['#7c3148', '#a8475c']); g.fill(); g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + sw / 2, sw * .62, x + sw, 0); stroke('#d2a546', 1.4); } grain(w, h, .5); return; }
    const A = kind === 'p' ? ['#f1e4da', '#e8d6cb', '#b9756b'] : ['#e9ebe1', '#dbe2d8', '#5f8a7c']; g.fillStyle = lin(0, 0, w * .4, h, [A[0], A[1]]); g.fillRect(0, 0, w, h);
    // 창으로 들어온 빛
    g.save(); g.translate(w * .62, -h * .02); g.transform(1, 0, -.42, 1, 0, 0); for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2]]) { const q = e * .3; rr(i * q * 1.08, j * q * 1.16, q, q * 1.08, 3); g.fillStyle = 'rgba(255,250,232,' + (.5 - j * .1) + ')'; g.fill(); } g.restore();
    // 벽의 잎 무늬
    const R = seeded(kind === 'p' ? 5 : 9); g.globalAlpha = .13; for (const [x, y, l, t] of [[0, h, .62, .35], [w * .1, h, .44, .7], [w, h, .58, -.4], [w * .9, h, .4, -.75], [w * 1.02, h * .42, .3, -1.4], [-w * .02, h * .5, .3, 1.3]]) { g.save(); g.translate(x, y); g.rotate(t * .5); sprig(0, 0, e * l * 1.3, A[2], t * .4 + (R() - .5) * .2); g.restore(); } g.globalAlpha = 1; grain(w, h, .5);
  });
}
// 손: 손가락 번호 1~5. 손끝 자리도 돌려준다
function hand(x, y, s, left, on, labels) {
  const F = [[-.38, -.02, -.95, .3, .08], [-.2, -.3, -.16, .41, .068], [-.02, -.36, 0, .47, .07], [.15, -.31, .13, .42, .066], [.3, -.2, .32, .32, .058]], tips = [], sk = '#e9c3a6', ed = '#b98468'; g.save(); g.translate(x, y); if (left) g.scale(-1, 1);
  const path = (f, w, dx) => { g.beginPath(); const bx = f[0] * s * .75, by = f[1] * s * .3 + s * .1, tx = bx + Math.sin(f[2]) * f[3] * s, ty = by - Math.cos(f[2]) * f[3] * s; g.moveTo(bx + (dx || 0), by); g.lineTo(tx + (dx || 0), ty); g.lineCap = 'round'; g.lineWidth = f[4] * 2 * s * w; return [tx, ty]; }, palm = () => { g.beginPath(); g.moveTo(-s * .3, s * .02); g.bezierCurveTo(-s * .36, s * .26, -s * .22, s * .4, -s * .16, s * .5); g.lineTo(s * .2, s * .5); g.bezierCurveTo(s * .28, s * .36, s * .32, s * .16, s * .29, -s * .01); g.bezierCurveTo(s * .1, -s * .1, -s * .12, -s * .1, -s * .3, s * .02); g.closePath(); };
  F.forEach(f => { const t = path(f, 1.1); g.strokeStyle = ed; g.stroke(); tips.push([x + (left ? -t[0] : t[0]), y + t[1]]); }); palm(); stroke(ed, s * .016); F.forEach((f, i) => { path(f, 1); g.strokeStyle = on === i + 1 ? C.gold : sk; g.stroke(); path(f, .4, -s * .016); g.strokeStyle = 'rgba(255,246,230,.45)'; g.stroke(); }); palm(); g.fillStyle = lin(-s * .3, 0, s * .3, s * .5, ['#f2d2b8', '#dcae90']); g.fill(); g.beginPath(); g.moveTo(-s * .2, s * .1); g.quadraticCurveTo(-s * .04, s * .2, -s * .08, s * .4); stroke('rgba(150,96,76,.35)', s * .012);
  g.restore(); if (labels !== false) tips.forEach((t, i) => { circ(t[0], t[1], s * .07); fill(C.white); stroke(on === i + 1 ? C.gold : C.line, s * .014); txt(i + 1, t[0], t[1], s * .1); }); return tips;
}
