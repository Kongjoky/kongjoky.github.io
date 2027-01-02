'use strict';
// 내 이름과 내 캐릭터: 사람 캐릭터 그리기, 꾸미기 화면, 내 진도 화면
const SKIN = ['#fbe3d0', '#f3cdae', '#dca67e', '#b57a55', '#7f523a'], HAIRC = ['#332b3c', '#5b3a2c', '#95603a', '#d9aa5e', '#b5543e', '#8d74b4', '#d98aa2'], WEARC = ['#b4526a', '#e0a0b2', '#d98a5e', '#d2a546', '#5c9a68', '#4689a8', '#3b4a80', '#8d79b8'];
const HAIRN = ['단발머리', '긴 머리', '양 갈래', '하나로 묶기', '올림머리', '곱슬머리', '짧은 머리', '뾰족머리', '바가지머리', '옆 가르마'], WEARN = ['원피스', '멜빵바지', '모자 옷', '체조복', '연주회 옷', '줄무늬 티', '축구복', '야구 점퍼'], ACCN = ['없음', '리본', '꽃', '별 핀', '베레모', '안경', '왕관', '고양이 귀', '야구 모자', '헤드폰'];
const AV0 = { g: 0, h: 2, hc: 1, s: 0, w: 0, wc: 0, a: 1 }, AVN = { g: 2, h: HAIRN.length, hc: HAIRC.length, s: SKIN.length, w: WEARN.length, wc: WEARC.length, a: ACCN.length };
const cleanAv = v => { const o = {}; for (const k in AVN) { const n = v && Math.floor(+v[k]); o[k] = n >= 0 && n < AVN[k] ? n : AV0[k]; } return o; }, avKey = v => v.h + '.' + v.hc + '.' + v.s + '.' + v.w + '.' + v.wc + '.' + v.a + '.' + (v.g || 0);
// 여자아이, 남자아이마다 먼저 보여 줄 차례. 무엇이든 골라도 된다. 처음 모습은 앞쪽 몇 개에서 고른다
const PREF = { h: [[2, 0, 1, 3, 4, 5, 6, 8, 9, 7], [7, 6, 9, 8, 5, 0, 1, 3, 4, 2]], w: [[0, 1, 3, 2, 4, 5, 6, 7], [5, 6, 7, 2, 1, 4, 3, 0]], a: [[1, 2, 3, 0, 4, 5, 6, 7, 8, 9], [0, 8, 9, 5, 4, 3, 6, 7, 2, 1]] };
const anyAv = b => { const r = n => Math.floor(Math.random() * n); return { g: b, h: PREF.h[b][r(b ? 5 : 6)], hc: r(b ? 4 : 7), s: r(5), w: PREF.w[b][r(5)], wc: b ? [0, 2, 3, 4, 5, 6][r(6)] : r(8), a: PREF.a[b][r(5)] }; };
// 처음 판의 동물 자리(a~d)는 꾸미기 전까지 그 동물로, 함께 놀 상대(ga~gd)도 동물로 나온다
const aniOf = k => k[0] === 'g' ? k[1] : FACE[k] ? k : 'a', avOf = k => Store.prof[k] && Store.prof[k].av || null;
const whoName = k => Store.prof[k] && Store.prof[k].nm || KIDS[aniOf(k)];
const ga = n => { const c = n.charCodeAt(n.length - 1); return n + (c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 ? '이' : '가'); };
function hero(k, x, y, s, o) { const v = avOf(k); if (v) actor('kid', x, y, s, Object.assign({ av: v }, o)); else actor(FULL[aniOf(k)], x, y, s, o); }

const HEADP = 'M0,-88 C11.6,-88 19.2,-80.6 19.2,-70.4 C19.2,-59.4 10.4,-52 0,-52 C-10.4,-52 -19.2,-59.4 -19.2,-70.4 C-19.2,-80.6 -11.6,-88 0,-88 Z';
const BANG = { a: 'M-20.4,-67 C-23.6,-83 -14,-93.6 0,-93.6 C14,-93.6 23.6,-83 20.4,-67 C19.4,-72 17.6,-76.4 14.6,-79.4 C9,-75.4 -3,-75 -8.6,-80.6 C-11.4,-76.6 -17,-73 -20.4,-67 Z', b: 'M-20.6,-66 C-23.6,-83 -14,-93.6 0,-93.6 C14,-93.6 23.6,-83 20.6,-66 C19.6,-70 18.4,-73.4 17,-75.8 C12,-73.8 8,-74.6 5,-76.2 C1,-73.8 -3,-74 -6,-76.2 C-9,-74.2 -13,-73.8 -17,-75.8 C-18.4,-73.4 -19.6,-70 -20.6,-66 Z', c: 'M-19.8,-70 C-23.4,-84 -14,-94.4 1,-94 C15,-93.6 23,-84 19.8,-70 C18.6,-75 17,-78.4 15,-80.6 C11.6,-78.6 8.6,-79 6.4,-81.4 C2,-77.4 -4,-77 -8,-81 C-11,-77.6 -17,-76 -19.8,-70 Z', d: 'M-20,-69 C-22,-75 -22.4,-80 -20.6,-84 L-25,-89 L-17,-90 L-18,-98 L-9.6,-95 L-5,-103 L1.6,-96.4 L10,-101.6 L11.6,-94 L20,-95 L19,-87.4 L25,-84 L20.6,-80 C21.6,-76 21,-72 20,-69 C19,-74 17,-77.6 15,-79.6 L10,-76 L6,-80.4 L1,-75.6 L-4,-80.4 L-9,-76 L-14,-79.6 C-17,-77 -19,-74 -20,-69 Z', e: 'M-20.8,-63.6 C-24,-84 -14,-94 0,-94 C14,-94 24,-84 20.8,-63.6 C19.6,-66 18.4,-70 18,-74.4 C12,-72.4 -12,-72.4 -18,-74.4 C-18.4,-70 -19.6,-66 -20.8,-63.6 Z', f: 'M-20,-70 C-23,-84 -16,-92.6 -7,-93 C3,-99.6 20,-95 21.8,-82.6 C22.2,-77 21,-73 20,-70 C19,-75 17.6,-78 16,-80 C8,-77.6 -4,-80 -9,-86.4 C-11,-80.4 -17,-76 -20,-70 Z' };
Object.assign(BODY, {
  kid(p) {
    const v = p.av, S = SKIN[v.s], Hc = HAIRC[v.hc], M = WEARC[v.wc], D = '#2a2640', hi = mix(Hc, '#fff0d8', .45), lo = mix(Hc, '#14102a', .5), edge = mix(S, '#6b3a34', .55), hp = (d, b) => paint(d, Hc, b, { hi, lo: '#14102a', a: .42, b: .34 });
    const both = f => { for (const k of [-1, 1]) { g.save(); g.scale(k, 1); f(k); g.restore(); } };
    // 머리 뒤쪽
    if (v.h === 0) hp('M-21.6,-72 C-23,-88 -12,-93.6 0,-93.6 C12,-93.6 23,-88 21.6,-72 C24,-63 23.6,-54 19.6,-48.6 C10,-46 -10,-46 -19.6,-48.6 C-23.6,-54 -24,-63 -21.6,-72 Z', [-24, -94, 24, -46]);
    if (v.h === 1) { hp('M-21.6,-72 C-23,-88 -12,-93.6 0,-93.6 C12,-93.6 23,-88 21.6,-72 C25,-58 25.6,-40 22.4,-25 C14,-20.6 8,-25 0,-24 C-8,-25 -14,-20.6 -22.4,-25 C-25.6,-40 -25,-58 -21.6,-72 Z', [-26, -94, 26, -21]); both(() => hair([[20, -62, 22.6, -44, 19.6, -28], [17, -60, 19, -44, 16, -27]], lo, .6, .5)); }
    if (v.h === 2) both(() => { hp('M17,-76 C26,-82 35.6,-73 34.6,-60 C34,-50 31,-42 26.4,-36.6 C25.4,-42 22.6,-44 22.6,-51 C22.4,-60 22,-68 17,-76 Z', [17, -80, 35, -36]); hair([[22, -75, 30, -66, 27.6, -44], [25, -76, 33, -64, 29, -46]], lo, .6, .5); circ(20.6, -74.6, 2.9); fill(M); });
    if (v.h === 3) { hp('M8,-88 C18,-99 34,-92 36,-76 C37.4,-63 33,-52 26,-44.6 C26.4,-52 23,-56 23.4,-64 C23.8,-74 18,-80 8,-88 Z', [8, -97, 37, -44]); hair([[18, -90, 31, -82, 28, -54], [22, -91, 35, -78, 30.6, -56]], lo, .6, .5); circ(14.6, -88.6, 3.2); fill(M); }
    if (v.h === 4) { hp('M0,-88 C-9,-88 -12.4,-95 -10,-101 C-7,-108 7,-108 10,-101 C12.4,-95 9,-88 0,-88 Z', [-12, -107, 12, -88]); hair([[-7, -96, 0, -106, 7, -97], [-5, -93, 1, -101, 7, -93]], lo, .6, .5); rr(-7, -93.6, 14, 2.8, 1.4); fill(M); }
    if (v.h === 5) { const R = seeded(21); for (let i = 0; i < 24; i++) { const a = Math.PI * (.86 + i / 23 * 1.28), q = 1 + (i % 2) * .1, x = Math.cos(a) * 21 * q, y = -71 + Math.sin(a) * 20 * q; circ(x, y, 6.4 + R() * 1.8); g.fillStyle = rad(x - 2, y - 3, 9.6, [mix(Hc, '#fff0d8', .22), Hc]); g.fill(); } for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { circ(k * (22 - i), -62 + i * 6.4, 6.2 - i * .6); g.fillStyle = rad(k * (22 - i) - 2, -64 + i * 6.4, 9, [mix(Hc, '#fff0d8', .2), Hc]); g.fill(); } }
    // 다리와 신
    const long = v.w === 1 || v.w === 2 || v.w === 7, pant = v.w === 1 || v.w === 7 ? '#4f6a94' : mix(M, '#23203f', .52), shoe = v.w === 5 || v.w === 7 ? '#f4efe4' : v.w === 3 ? '#fbf3ea' : v.w === 4 ? '#2a2640' : mix(M, '#2a2640', .35);
    both(() => { paint('M2.4,-20 L3,-3 L10,-3 L10.4,-20 Z', long ? pant : S, [2, -20, 11, -3], { b: .28 }); if (!long && v.w !== 3) { g.fillStyle = v.w === 6 ? M : '#fbf5ea'; g.fillRect(2.7, v.w === 6 ? -11 : -8, 7.6, v.w === 6 ? 7.6 : 4.6); } paint('M2.4,-4.6 C2,-1 3.4,0 7,0 C11.6,0 13.4,-1.4 11.4,-4 L10.2,-5.2 Z', shoe, [2, -5, 13, 0], { b: .3 }); });
    // 옷
    const A = LIFT[p.arm] || LIFT['']; let arm = M, cuff = 0;
    if (v.w === 0) { paint('M-7.6,-51 C-12.6,-46 -12,-38 -11.4,-34 C-15,-28 -19,-20 -20.6,-13.6 C-11,-9.4 11,-9.4 20.6,-13.6 C19,-20 15,-28 11.4,-34 C12,-38 12.6,-46 7.6,-51 Z', M, [-20, -51, 20, -10], { a: .42, in() { for (let i = 0; i < 12; i++) { circ(-19 + i * 3.5, -12.2 - (i % 2) * .8 + Math.abs(i - 5.5) * -.12, 1); fill('#fff3dd'); } hair([[-7, -33, -11, -24, -12.6, -13], [0, -33, .6, -24, 0, -11], [7, -33, 11, -24, 12.6, -13]], mix(M, '#1c1838', .5), .7, .45); } }); rr(-11.6, -35.6, 23.2, 3.2, 1.4); fill(mix(M, '#fff3dd', .62)); cuff = '#fff3dd'; }
    if (v.w === 1) { paint('M-7.6,-51 C-13,-46 -14.6,-34 -14.6,-26 L14.6,-26 C14.6,-34 13,-46 7.6,-51 Z', M, [-15, -51, 15, -26], { in() { for (let j = 0; j < 4; j++) { g.fillStyle = 'rgba(255,248,232,.42)'; g.fillRect(-20, -49 + j * 6, 40, 2.2); } } }); paint('M-8.6,-42 L8.6,-42 L10,-30 C14,-27 14.8,-20 14,-13 L1,-13 L0,-16 L-1,-13 L-14,-13 C-14.8,-20 -14,-27 -10,-30 Z', pant, [-15, -42, 15, -13], { a: .36 }); both(() => { paint('M5,-41 L8.4,-41 L8.6,-50.6 L6,-51 Z', pant, [5, -51, 9, -41]); circ(6.8, -40, 1.3); fill('#e6c269'); }); rr(-4.6, -37.6, 9.2, 6.6, 1.4); g.fillStyle = 'rgba(255,255,255,.16)'; g.fill(); stroke('rgba(255,255,255,.45)', .5); }
    if (v.w === 2) { paint('M-8,-51 C-14,-46 -16,-30 -16,-17 C-9,-14.6 9,-14.6 16,-17 C16,-30 14,-46 8,-51 Z', M, [-16, -51, 16, -15], { a: .4 }); paint('M-9,-30 L9,-30 L12,-20 L-12,-20 Z', mix(M, '#1c1838', .16), [-12, -30, 12, -20], { b: .16 }); star(0, -38, 4.2, '#fff3dd'); paint('M-12,-51 C-8,-44 8,-44 12,-51 C8,-55 -8,-55 -12,-51 Z', mix(M, '#1c1838', .22), [-12, -55, 12, -44]); cuff = mix(M, '#1c1838', .3); }
    if (v.w === 3) { paint('M-7.4,-51 C-12,-46 -11.4,-38 -10.6,-33 C-11.6,-28 -12,-23 -10.6,-18 L10.6,-18 C12,-23 11.6,-28 10.6,-33 C11.4,-38 12,-46 7.4,-51 Z', M, [-12, -51, 12, -18], { a: .5, in() { g.beginPath(); g.moveTo(-14, -44); g.quadraticCurveTo(2, -40, 14, -28); stroke('#fff3dd', 2); for (const q of [[-5, -35, 1.5], [4, -42, 1.3], [-3, -27, 1.2], [6, -24, 1.4]]) star(q[0], q[1], q[2] * 1.3, '#f6dc96'); } }); paint('M-11.4,-25 C-17,-21 -20,-18.6 -21.4,-15.4 C-12,-19 -8,-13.4 0,-15 C8,-13.4 12,-19 21.4,-15.4 C20,-18.6 17,-21 11.4,-25 Z', mix(M, '#fff3ea', .5), [-21, -25, 21, -14], { b: .2 }); }
    if (v.w === 4) { paint('M-8,-51 C-14,-46 -16.6,-30 -17.4,-15.6 C-10,-12 10,-12 17.4,-15.6 C16.6,-30 14,-46 8,-51 Z', M, [-17, -51, 17, -12], { a: .42, b: .42, in() { hair([[-8, -40, -11, -28, -11.4, -14], [8, -40, 11, -28, 11.4, -14]], mix(M, '#14102a', .6), .7, .4); } }); paint('M-6.2,-51 L0,-34 L6.2,-51 Z', '#fbf5ea', [-6, -51, 6, -34], { b: .16 }); paint('M-8,-51.4 L-1,-33 L-7.2,-38 Z M8,-51.4 L1,-33 L7.2,-38 Z', mix(M, '#fff3dd', .2), [-8, -51, 8, -33], { a: .3 }); for (const y of [-29, -23.5, -18]) { circ(0, y, 1); fill('#e0bb62'); } cuff = '#e0bb62'; }
    if (v.w === 5 || v.w === 6) { const sh = v.w === 6 ? '#fbf5ea' : mix(M, '#23203f', .6), top = v.w === 6 ? M : '#fbf3e2'; paint('M-12,-27 L12,-27 L14,-13 L1.4,-13 L0,-17 L-1.4,-13 L-14,-13 Z', sh, [-14, -27, 14, -13], { b: .24 }); paint('M-8,-51 C-13.4,-46 -14.6,-34 -14,-23 C-8,-21 8,-21 14,-23 C14.6,-34 13.4,-46 8,-51 Z', top, [-15, -51, 15, -22], { a: .4, b: .24, in() { if (v.w === 5) for (let j = 0; j < 4; j++) { g.fillStyle = M; g.fillRect(-20, -47 + j * 6.6, 40, 3); } else { g.fillStyle = 'rgba(255,248,232,.85)'; g.fillRect(-14.6, -52, 3, 32); g.fillRect(11.6, -52, 3, 32); } } }); if (v.w === 6) { star(0, -36, 5, '#fff6e0'); } else arm = M; cuff = v.w === 6 ? '#fbf5ea' : '#fbf3e2'; }
    if (v.w === 7) { paint('M-8,-51 C-14,-46 -15.6,-32 -15,-19 C-8,-17 8,-17 15,-19 C15.6,-32 14,-46 8,-51 Z', M, [-16, -51, 16, -17], { a: .4, b: .32 }); rr(-15, -21.6, 30, 3.6, 1.6); fill(mix(M, '#14102a', .45)); g.fillStyle = '#fbf3e2'; g.fillRect(-14, -20.4, 28, 1); g.beginPath(); g.moveTo(0, -48); g.lineTo(0, -19); stroke(mix(M, '#14102a', .5), .8); for (const y of [-42, -35, -28]) { circ(2.2, y, 1); fill('#fbf3e2'); } star(-7, -40, 3.4, '#f6dc96'); arm = '#f6ecd8'; cuff = mix(M, '#14102a', .3); }
    paint('M-4.4,-56 L-4.6,-50 C-2,-47.4 2,-47.4 4.6,-50 L4.4,-56 Z', mix(S, '#a8604c', .18), [-5, -56, 5, -48], { a: 0, b: .1 });
    sleeve(-1, A[0], arm, S, cuff); sleeve(1, A[1], arm, S, cuff, p.arm === 'pen' ? () => { } : 0);
    if (v.w === 4) { paint('M0,-48.4 C-4,-52 -8,-51.6 -7.6,-48.2 C-7.6,-45 -4,-45 0,-48.4 C4,-45 7.6,-45 7.6,-48.2 C8,-51.6 4,-52 0,-48.4 Z', '#a8455c', [-8, -52, 8, -45], { a: .35 }); circ(0, -48.4, 1.6); fill('#8a3049'); }
    if (v.w === 0) both(() => { paint('M0,-50.4 C4,-51.6 8,-51.4 9.4,-49.6 C8.4,-45.6 3.6,-44.6 .4,-47.4 Z', '#fff8ea', [0, -52, 10, -44], { b: .16 }); });
    // 얼굴
    both(() => { ell(19, -68.4, 3.3, 4.2); fill(S); ell(19.4, -68.2, 1.7, 2.4); g.globalAlpha = .35; fill(edge); g.globalAlpha = 1; });
    paint(HEADP, S, [-20, -88, 20, -52], { a: .4, b: .16, lo: '#7a3a3e' }); g.globalAlpha = .4; g.strokeStyle = edge; g.lineWidth = .6; g.stroke(P2D(HEADP)); g.globalAlpha = 1;
    both(() => { ell(11.8, -62.4, 4, 2.6); g.fillStyle = rad(11.8, -62.4, 4.2, ['rgba(222,104,104,.42)', 'rgba(222,104,104,0)']); g.fill(); });
    eyePair(p, -7.8, 7.8, -67.4, D); if (!v.g && !p.mood && !p.blink) both(() => hair([[10.4, -69.2, 11.4, -69.8, 12, -70.8]], D, .8, 1)); both(() => { g.beginPath(); g.moveTo(5.2, -73.6); g.quadraticCurveTo(8, -75.2, 10.8, -73.8); stroke(mix(Hc, '#3a2a34', .4), v.g ? 1.35 : .8); });
    g.beginPath(); g.arc(0, -63.6, 1.3, Math.PI * .15, Math.PI * .85); g.globalAlpha = .7; stroke(edge, .8); g.globalAlpha = 1;
    if (p.open) { g.beginPath(); g.moveTo(-3.6, -59.8); g.quadraticCurveTo(0, -52.6, 3.6, -59.8); g.closePath(); fill('#8c3b4c'); ell(0, -56.9, 1.7, .9); fill('#dd8a8a'); } else { g.beginPath(); g.moveTo(-3.8, -59.9); g.quadraticCurveTo(0, p.mood === 'joy' ? -55.4 : -56.6, 3.8, -59.9); stroke('#8c3b4c', 1); }
    // 앞머리
    const fr = [BANG.b, BANG.a, BANG.b, BANG.a, BANG.a, '', BANG.c, BANG.d, BANG.e, BANG.f][v.h]; if (fr) { hp(fr, [-22, -96, 22, -66]); if (v.h < 7) hair([[-3, -92, -12, -88, -15.6, -78], [2, -92, -4, -86, -5, -79.6], [5, -92, 13, -88, 16, -79.6]], lo, .6, .45); hair([[-14, -84, -8, -90.4, 1, -90.6]], hi, 1.5, .4); }
    if (v.h === 0 || v.h === 1) both(() => hp('M19.6,-76 C22.4,-70 22.6,-60 20.4,-53 C18.4,-57 17.6,-66 16.6,-74 Z', [16, -76, 23, -53]));
    if (v.h === 5) for (let i = 0; i < 9; i++) { const a = Math.PI * (1.1 + i / 8 * .8), x = Math.cos(a) * 15.6, y = -73.6 + Math.sin(a) * 13.4; circ(x, y, 5 + (i % 3) * .5); g.fillStyle = rad(x - 1.6, y - 2.4, 7.4, [mix(Hc, '#fff0d8', .26), Hc]); g.fill(); }
    // 장식
    const ac = mix(M, '#b4526a', v.a === 1 ? .35 : 0);
    if (v.a === 1) { g.save(); g.translate(11.4, -89); g.rotate(.34); paint('M0,0 C-4,-5.6 -10.4,-5.4 -9.8,0 C-10.4,5.4 -4,5.6 0,0 C4,5.6 10.4,5.4 9.8,0 C10.4,-5.4 4,-5.6 0,0 Z', ac, [-10, -6, 10, 6], { a: .45 }); ell(0, 0, 2.1, 2.5); fill(mix(ac, '#2a1830', .3)); g.restore(); }
    if (v.a === 2) for (const q of [[12.6, -87, 1], [18.4, -81, .7]]) { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - 1.57; circ(q[0] + Math.cos(a) * 3.3 * q[2], q[1] + Math.sin(a) * 3.3 * q[2], 2.6 * q[2]); g.fillStyle = rad(q[0], q[1], 6 * q[2], ['#f6c7cf', '#fff6ee']); g.fill(); stroke('rgba(150,80,96,.3)', .3); } circ(q[0], q[1], 1.9 * q[2]); fill('#d9ae4e'); }
    if (v.a === 3) { star(-13.4, -83.4, 4.8, C.gold); star(-7.4, -87.6, 3, C.gold); }
    if (v.a === 4) { g.save(); g.translate(-2, -87.6); g.rotate(-.13); paint('M-17,2.6 C-22,-4 -13,-12.4 .4,-12.8 C14,-12.8 23,-5.6 17.6,2.6 C9,6 -9,6 -17,2.6 Z', '#2f5d63', [-20, -13, 20, 5], { hi: '#9fd0cf', a: .5, b: .4 }); g.beginPath(); g.moveTo(1, -12.4); g.quadraticCurveTo(1, -15.2, 3, -16.4); stroke('#2f5d63', 1.6); g.restore(); }
    if (v.a === 5) { both(() => { circ(7.8, -67.4, 5.6); g.fillStyle = 'rgba(255,255,255,.2)'; g.fill(); stroke('#7c4a3a', 1.2); g.beginPath(); g.moveTo(13.4, -68); g.lineTo(18.6, -69.4); stroke('#7c4a3a', 1); }); g.beginPath(); g.moveTo(-2.3, -68); g.quadraticCurveTo(0, -69.4, 2.3, -68); stroke('#7c4a3a', 1.1); }
    if (v.a === 6) { g.save(); g.translate(0, v.h === 4 ? -90 : -91.4); paint('M-12,2.6 L-13.6,-8.4 L-7,-3 L0,-11.6 L7,-3 L13.6,-8.4 L12,2.6 C6,4.6 -6,4.6 -12,2.6 Z', '#dcb04c', [-14, -12, 14, 4], { hi: '#fff3c8', lo: '#7a541c', a: .6, b: .4 }); for (const q of [[-13.6, -8.8], [0, -12.2], [13.6, -8.8]]) { circ(q[0], q[1], 1.6); fill('#f3dc9a'); } for (const q of [[-6.6, '#4689a8'], [0, '#b4526a'], [6.6, '#5c9a68']]) { circ(q[0], .6, 1.6); fill(q[1]); } g.restore(); }
    if (v.a === 8) { paint('M-20.6,-78 C-22,-92 -12,-99 0,-99 C12,-99 22,-92 20.6,-78 C12,-81.6 -12,-81.6 -20.6,-78 Z', M, [-21, -99, 21, -78], { a: .45, b: .36, in() { hair([[-9, -98, -12, -90, -11.4, -79], [9, -98, 12, -90, 11.4, -79]], mix(M, '#14102a', .5), .7, .5); } }); paint('M-17,-81.4 C-9,-86 9,-86 17,-81.4 C19,-77.6 15,-75.4 11,-76.4 C4,-78 -4,-78 -11,-76.4 C-15,-75.4 -19,-77.6 -17,-81.4 Z', mix(M, '#14102a', .28), [-19, -85, 19, -75], { a: .4 }); circ(0, -99, 1.7); fill(mix(M, '#14102a', .3)); star(0, -89.4, 4, '#fff3dd'); }
    if (v.a === 9) { g.beginPath(); g.arc(0, -73, 23, Math.PI * 1.04, Math.PI * 1.96); stroke('#3b3a52', 3.4); g.beginPath(); g.arc(0, -73, 23.4, Math.PI * 1.15, Math.PI * 1.6); stroke('rgba(255,255,255,.3)', .9); both(() => { rr(17.4, -76, 8, 14, 3.6); fill(mix(M, '#14102a', .12)); rr(17.4, -76, 3, 14, 1.5); fill('#3b3a52'); }); }
    if (v.a === 7) { both(() => { paint('M5.6,-91.4 C8,-98 12,-103.4 15,-105 C17.6,-100 19,-92 18.4,-84 Z', '#3d3550', [5, -105, 19, -84], { hi: '#b9a8d8' }); paint('M9.4,-92 C11,-96.4 13,-99.4 14.6,-100.6 C16,-97 16.6,-92 16.2,-88 Z', '#e0a0b2', [9, -101, 17, -88]); }); }
  }
});
const kidPic = (key, x, y, r, v) => { const im = cached('kf' + key + avKey(v), r * 2.3, r * 2.3, (w, h) => { g.translate(w / 2, h / 2); circ(0, r * .05, r); fill('rgba(45,43,69,.16)'); circ(0, 0, r); g.save(); g.clip(); const c = WEARC[v.wc]; g.fillStyle = rad(-r * .3, -r * .5, r * 1.9, [mix(c, '#fffaf0', .82), mix(c, '#fffaf0', .48)]); g.fillRect(-r, -r, r * 2, r * 2); const tall = v.h === 4 || v.h === 7 || v.a === 6 || v.a === 7 || v.a === 8, s = r / (tall ? 38 : 34); g.scale(s, s); g.translate(0, tall ? 76 : 71); BODY.kid({ av: v, mood: '', arm: '' }); g.restore(); circ(0, 0, r * .985); stroke('#c9a45a', r * .05); circ(0, 0, r * .93); stroke('rgba(255,250,236,.85)', r * .025); }); g.drawImage(im, x - r * 1.15, y - r * 1.15, r * 2.3, r * 2.3); };
const aniFace = face; face = (k, x, y, r) => { const v = avOf(k); if (v) kidPic('', x, y, r, v); else aniFace(aniOf(k), x, y, r); };
// 함께 놀 상대: 다른 아이들, 모자라면 동물 친구
const mates = () => { const L = WHO.filter(k => k !== Store.who); for (const k of ['ga', 'gb', 'gc', 'gd']) if (L.length < 3 && !WHO.some(w => !avOf(w) && aniOf(w) === k[1])) L.push(k); return L.slice(0, 5); };

// ── 내 이름과 캐릭터 만들기. k가 없으면 새로 추가
const PARTS = [['h', '머리 모양'], ['hc', '머리 색'], ['s', '피부'], ['w', '옷'], ['wc', '옷 색'], ['a', '장식']];
class Maker {
  constructor(k, b) { this.k = k; this.b = b || (() => new Title()); const m = k && Store.prof[k]; this.v = m && m.av ? cleanAv(m.av) : Object.assign({}, AV0); this.nm = m ? whoName(k) : ''; this.tab = 'h'; this.hop = -9; }
  enter() {
    const e = this.el = document.createElement('input'); e.type = 'text'; e.maxLength = 10; e.value = this.nm; e.autocomplete = 'off'; e.spellcheck = false; e.setAttribute('autocapitalize', 'words'); e.enterKeyHint = 'done'; e.placeholder = tr('내 이름'); e.setAttribute('aria-label', tr('내 이름'));
    e.style.cssText = 'position:fixed;z-index:2;box-sizing:border-box;margin:0;border:2px solid #d2a546;background:#fffdf8;color:#2d2b45;text-align:center;font-family:GowunD,sans-serif;outline:none;-webkit-user-select:text;user-select:text;padding:0 10px';
    e.addEventListener('input', () => { this.nm = e.value; this.no = 0; }); e.addEventListener('keydown', q => { q.stopPropagation(); if (q.key === 'Enter' && !q.isComposing) e.blur(); }); e.addEventListener('blur', () => { window.scrollTo(0, 0); setTimeout(resize, 60); });
    document.body.appendChild(e); say(this.k ? '마음껏 꾸며 봐!' : '이름을 적고 내 캐릭터를 꾸며 봐!');
  }
  leave() { if (this.el) { this.el.remove(); this.el = null; } }
  put(x, y, w, h) { const q = [x, y, w, h].map(Math.round).join(); if (q === this.at || !this.el) return; this.at = q; Object.assign(this.el.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', fontSize: Math.max(16, h * .44) + 'px', borderRadius: h / 2 + 'px' }); }
  down() { if (this.el) this.el.blur(); }
  done() {
    const n = this.nm.replace(/\s+/g, ' ').trim().slice(0, 10); if (!n) { this.no = T; sfx('oops'); say('이름을 적어 줘!'); if (this.el) this.el.focus(); return; }
    const k = this.k || Store.add(); Object.assign(Store.prof[k], { nm: n, av: cleanAv(this.v), at: Date.now() }); Store.who = k; Store.names(); Store.save(); bgCache = {}; party(40); sfx('star'); go(this.k ? this.b() : Store.me.lp == null ? new LevelPick('p', 1) : new MyPage());
  }
  draw() {
    const land = W > H * 1.05, s = 46 * Math.min(U, 1.3); g.drawImage(roomBg('d'), 0, 0, W, H); btn('back', 12, 12, s, s, { ic: 'back', fn: () => go(this.b()) }); txt(this.k ? '내 캐릭터 꾸미기' : '내 이름 추가하기', W / 2, 12 + s / 2, 23 * U, { sf: 1, max: W - s * 2.8, rows: 1 });
    const top = 12 + s * 1.25, m = 14, bh = clamp(H * .085, 46, 72), lw = land ? Math.min(W * .36, 440) : W - m * 2, lh = land ? H - top - m : clamp(H * .38, 230, 470), x0 = m, ih = clamp(lh * .14, 40, 58), iw = Math.min(lw - 24, 340);
    card(x0, top, lw, lh, 20, 'rgba(255,253,248,.94)'); const hx = x0 + lw / 2, iy = top + 12; this.put(hx - iw / 2, iy, iw, ih); if (this.no && T - this.no < 3) { rr(hx - iw / 2 - 4, iy - 4, iw + 8, ih + 8, ih / 2 + 4); stroke(C.rose, 3); }
    const ay = top + lh - 14, az = Math.min(lh - ih * 1.92 - 50, lw * 1.25, 560); actor('kid', hx, ay, az, { av: this.v, arm: T - this.hop < 1.2 ? 'up' : T % 7 < 1.4 ? 'wave' : '', mood: T - this.hop < 1.2 ? 'joy' : '', hop: T - this.hop < 1.2 }); const ds = Math.min(s, 56); btn('dice', x0 + lw - ds - 12, top + lh - ds - 12, ds, ds, { ic: 'dice', fn: () => { this.v = anyAv(this.v.g || 0); this.hop = T; } });
    const gw = Math.min((iw - 10) / 2, 170), gh2 = ih * .92, gy0 = iy + ih + 10; [['여자아이', { h: 2, w: 0, wc: 0, a: 1 }], ['남자아이', { h: 7, w: 5, wc: 5, a: 0 }]].forEach((q, i) => { const on = (this.v.g || 0) === i; btn('sex' + i, hx - gw - 5 + i * (gw + 10), gy0, gw, gh2, { t: q[0], z: Math.min(gh2 * .38, 18 * U), c: on ? C.butter : C.white, ring: on ? C.gold : 0, flat: 1, fn: () => { if (on) return; this.v = Object.assign({}, this.v, { g: i }, q[1]); this.hop = T; } }); });
    const rx = land ? x0 + lw + m : m, rw = W - rx - m, ry = land ? top : top + lh + 12, by = H - bh - m, tc = land || rw > 560 ? 6 : 3, th = clamp(H * .06, 38, 54), tr2 = 6 / tc, tw2 = (rw - 8 * (tc - 1)) / tc; PARTS.forEach((q, i) => { const on = this.tab === q[0]; btn('t' + q[0], rx + (i % tc) * (tw2 + 8), ry + Math.floor(i / tc) * (th + 8), tw2, th, { t: q[1], z: Math.min(th * .36, 17 * U), r: 14, c: on ? C.ink : C.white, ink: on ? '#fff6e0' : C.ink, flat: 1, fn: () => { this.tab = q[0]; } }); });
    const gy = ry + tr2 * (th + 8) + 4, gh = by - gy - 12, n = AVN[this.tab], col = /c$|^s$/.test(this.tab); let best = [0, 1]; for (let c = 1; c <= n; c++) { const r = Math.ceil(n / c), z = Math.min((rw - 10 * (c - 1)) / c, (gh - 10 * (r - 1)) / r); if (z > best[0]) best = [z, c]; } const z = Math.min(best[0], col ? 130 : 210), c = best[1], r = Math.ceil(n / c), gx = rx + (rw - z * c - 10 * (c - 1)) / 2, yy = gy + (gh - z * r - 10 * (r - 1)) / 2;
    for (let j = 0; j < n; j++) { const i = PREF[this.tab] ? PREF[this.tab][this.v.g || 0][j] : j, on = this.v[this.tab] === i; btn('o' + i, gx + (j % c) * (z + 10), yy + Math.floor(j / c) * (z + 10), z, z, { r: 18, bare: col, ring: on ? C.gold : 0, c: on ? C.butter : 'rgba(255,253,248,.95)', fn: () => { this.v = Object.assign({}, this.v, { [this.tab]: i }); this.hop = T; }, draw: (w, h) => { const key = this.tab; if (col) { const L = { hc: HAIRC, s: SKIN, wc: WEARC }[key]; circ(w / 2, h / 2, w * .4); fill('rgba(255,253,248,.95)'); if (on) stroke(C.gold, 4); circ(w / 2, h / 2, w * .32); g.fillStyle = rad(w * .4, h * .36, w * .5, [mix(L[i], '#fff6e2', .35), L[i]]); g.fill(); if (on) icon('check', w / 2, h / 2, w * .28, key === 's' && i < 2 ? C.ink : '#fff'); return; } const v = Object.assign({}, this.v, { [key]: i }), nm = { h: HAIRN, w: WEARN, a: ACCN }[key][i]; if (key === 'w') g.drawImage(cached('kw' + avKey(v), w, h, (a, b) => { g.save(); rr(2, 2, a - 4, b - 4, 16); g.clip(); g.translate(a / 2, b * .84); g.scale(b / 72, b / 72); g.translate(0, 4); BODY.kid({ av: v, mood: '', arm: '' }); g.restore(); }), 0, 0, w, h * .84, 0, 0, w, h * .84); else kidPic('o', w / 2, h * .42, h * .34, v); if (key === 'w') { rr(3, h * .8, w - 6, h * .2 - 3, 12); fill(on ? C.butter : '#fffdf8'); } txt(nm, w / 2, h * .9, Math.min(h * .115, 16 * U), { max: w - 10, rows: 1 }); } }); }
    btn('ok', rx, by, rw, bh, { t: this.k ? '다 됐어!' : '이걸로 시작!', z: bh * .36, ic: 'check', is: bh * .36, c: C.mint, ink: '#fff', fn: () => this.done() });
  }
}

// ── 내 진도: 고른 아이가 어디까지 했는지
class MyPage {
  enter() { const m = Store.me, a = ['p', 'd'].map(k => this.cnt(k)); say(a[0] + a[1] ? '어서 와! 피아노는 ' + a[0] + '개, 그림은 ' + a[1] + '개 마쳤어.' : '어서 와! 이제 첫 레슨을 해 볼까?'); }
  cnt(k) { return ORDER[k].reduce((c, L) => c + L.filter(id => Store.me[k][id]).length, 0); }
  draw() {
    const land = W > H * 1.05, s = 46 * Math.min(U, 1.3), m = clamp(W * .02, 12, 26), k0 = Store.who, me = Store.me; g.drawImage(roomBg('p'), 0, 0, W, H); btn('back', 12, 12, s, s, { ic: 'back', fn: () => go(new Title()) }); btn('edit', W - 12 - s * 2.3, 12, s * 2.3, s, { ic: 'brush', is: s * .44, t: '꾸미기', z: 15 * Math.min(U, 1.3), fn: () => go(new Maker(k0, () => new MyPage())) });
    txt('내 진도', W / 2, 12 + s / 2, 23 * U, { sf: 1, max: W - s * 5, rows: 1 }); const top = 12 + s * 1.3, bh = clamp(H * .1, 50, 84), by = H - bh - m, lw = land ? Math.min(W * .28, 360) : W - m * 2, lh = land ? by - top - 12 : clamp(H * .22, 120, 260);
    card(m, top, lw, lh, 20, 'rgba(255,253,248,.95)'); const stars = starsOf(me), days = Object.keys(me.days).length;
    if (land) { const nz = Math.min(lh * .1, 30 * U), az = Math.min(lh * .62, lw * .95); hero(k0, m + lw / 2, top + lh * .68, az, { arm: T % 6 < 1.6 ? 'wave' : '', mood: talking ? 'joy' : '' }); txt(whoName(k0), m + lw / 2, top + lh * .78, nz, { sf: 1, max: lw - 20, rows: 1 }); this.sum(m + lw / 2, top + lh * .9, nz * .62, stars, days); }
    else { hero(k0, m + lh * .46, top + lh * .95, lh * .86, { arm: T % 6 < 1.6 ? 'wave' : '', mood: talking ? 'joy' : '' }); const cx = m + lh * .92 + (lw - lh * .92) / 2; txt(whoName(k0), cx, top + lh * .36, Math.min(lh * .2, 32 * U), { sf: 1, max: lw - lh - 10, rows: 1 }); this.sum(cx, top + lh * .66, Math.min(lh * .11, 17 * U), stars, days); }
    const rx = land ? m + lw + 14 : m, ry = land ? top : top + lh + 12, rw = W - rx - m, rh = by - 12 - ry, ch = (rh - 12) / 2; ['p', 'd'].forEach((k, i) => btn('go' + k, rx, ry + i * (ch + 12), rw, ch, { r: 20, c: 'rgba(255,253,248,.96)', fn: () => go(new LessonMap(k)), draw: (w, h) => this.part(k, w, h) }));
    const n = nextUp(); btn('cont', m, by, W - m * 2, bh, { c: C.mint, ink: '#fff', t: stars ? '이어서 하기' : '시작하기', z: bh * .36, ic: 'next', is: bh * .32, pulse: 1, fn: () => go(new Home(1)) });
  }
  sum(x, y, z, stars, days) { const a = String(stars), b = tr('배운 날 ' + days + '일'), wa = tw(a, z), wb = tw(b, z), w = z * 1.3 + wa + z * 1.4 + wb, x0 = x - w / 2; icon('star', x0 + z * .5, y, z * 1.05, C.gold); txt(a, x0 + z * 1.3, y, z, { align: 'left' }); g.fillStyle = C.line; g.fillRect(x0 + z * 2 + wa, y - z * .5, 1, z); txt(b, x0 + z * 2.7 + wa, y, z, { align: 'left', c: C.dim }); }
  part(k, w, h) {
    const lv = levelOf(k), V = LV[lv], done = LIST(k).filter(l => Store.stars(k, l.id)).length, nx = nextIn(k), pz = Math.min(h * .5, w * .2), z = Math.min(h * .13, 24 * U, w * .06), x = pz + 30;
    rr(12, 12, pz + 6, pz + 6, 14); fill(V.bg); plant(lv, 15 + pz / 2, 15 + pz / 2, pz * .88); txt(tr(k === 'p' ? '피아노' : '그림') + ' · ' + tr(V.t), x, h * .15, z * 1.1, { align: 'left', sf: 1, max: w - x - 60, rows: 1 }); txt(done + ' / ' + PER, w - 18, h * .15, z * .9, { align: 'right', c: V.c }); bar(x, h * .27, w - x - 18, Math.max(8, h * .05), done / PER, V.c);
    txt(nx ? tr('다음 레슨') + ': ' + tr(nx.L.t) : '모든 레슨을 마쳤어!', x, h * .44, z * .86, { align: 'left', max: w - x - 18, rows: 1 }); if (nx) txt(UNIT[k][nx.L.lv][Math.floor(nx.L.n / 4)], x, h * .565, z * .7, { align: 'left', c: C.dim, max: w - x - 18, rows: 1 });
    const q = (w - 24 - 24) / 4, y = h * .69, qh = h * .25; LV.forEach((L, i) => { const c = LIST(k, i).filter(l => Store.stars(k, l.id)).length, X = 12 + i * (q + 8); rr(X, y, q, qh, 12); fill(L.bg); if (i === lv) stroke(L.c, 2); const wide = q > qh * 2.1, zz = Math.min(qh * .3, q * .17, 16 * U); if (wide) { plant(i, X + qh * .5, y + qh / 2, qh * .76); txt(L.t, X + qh + (q - qh) / 2, y + qh * .32, zz, { c: L.c, max: q - qh, rows: 1 }); txt(c + ' / ' + PER, X + qh + (q - qh) / 2, y + qh * .7, zz * .9, { c: C.ink }); } else { txt(L.t, X + q / 2, y + qh * .32, zz, { c: L.c, max: q - 6, rows: 1 }); txt(c + ' / ' + PER, X + q / 2, y + qh * .7, zz * .9); } });
  }
}

// ── 캐릭터 친구들: 단계와 상관없이 언제든 골라 그리는 그림
class Friends {
  enter() { say('마음에 드는 친구를 골라 그려 봐!'); }
  draw() {
    g.drawImage(roomBg('d'), 0, 0, W, H); const s = 46 * Math.min(U, 1.3), top = 12 + s * 1.4, n = FRIEND_ORDER.length, c = W > H ? 4 : 2, r = Math.ceil(n / c), gp = 14, k = 1.2, z = Math.min((W - 32 - gp * (c - 1)) / c, (H - top - 14 - gp * (r - 1)) / r / k), x0 = (W - z * c - gp * (c - 1)) / 2, y0 = top + (H - top - 10 - (z * k + gp) * r + gp) / 2; let made = 0;
    btn('back', 12, 12, s, s, { ic: 'back', fn: () => go(new Home()) }); txt('캐릭터 친구들', W / 2, 12 + s / 2, 24 * U, { sf: 1, max: W - s * 2.8, rows: 1 });
    FRIEND_ORDER.forEach((id, i) => { const L = DRAW[id], st = Store.stars('d', id), ok = L._t300 || !made++; btn('k' + id, x0 + (i % c) * (z + gp), y0 + Math.floor(i / c) * (z * k + gp), z, z * k, { r: 18, fn: () => go(new DrawLesson(L)), draw: (w, h) => { if (ok) g.drawImage(thumb(L, 300), w * .03, w * .03, w * .94, w * .94); txt(L.t, w / 2, h * (st ? .87 : .9), w * .078, { max: w - 12, rows: 1 }); if (st) starRow(w / 2, h * .955, w * .032, st); } }); });
  }
}
const mapOf = L => L.own ? new Friends() : new LessonMap('d', L.lv);

// ── 안드로이드 앱 안에서 열었을 때: 뒤로 단추, 말하기가 끝났다는 알림
const DROID = /Android/i.test(navigator.userAgent || '');
window.ddBack = () => { const h = hits.find(q => q.id === 'back' && q.fn); if (!h) return 0; sfx('tap'); h.fn({ x: 0, y: 0 }); return 1; };
window.ddSpoken = id => { if (say.app && say.app.id === id) say.app.end(); };

Object.assign(EN, {
  '내 이름 추가하기': 'Add my name', '내 이름': 'My name', '여기를 눌러 시작해!': 'Tap here to start!', '이름을 적고 내 캐릭터를 꾸며 봐!': 'Type your name and make your own character!', '마음껏 꾸며 봐!': 'Dress up any way you like!', '이름을 적어 줘!': 'Please type your name!', '내 캐릭터 꾸미기': 'My character', '꾸미기': 'Edit', '머리 모양': 'Hair', '머리 색': 'Hair color', '피부': 'Skin', '옷': 'Outfit', '옷 색': 'Color', '장식': 'Extras',
  '단발머리': 'Bob', '긴 머리': 'Long', '양 갈래': 'Pigtails', '하나로 묶기': 'Ponytail', '올림머리': 'Bun', '곱슬머리': 'Curly', '짧은 머리': 'Short', '원피스': 'Dress', '멜빵바지': 'Overalls', '모자 옷': 'Hoodie', '체조복': 'Gymnast', '연주회 옷': 'Concert', '없음': 'None', '리본': 'Bow', '꽃': 'Flowers', '별 핀': 'Star clips', '베레모': 'Beret', '안경': 'Glasses', '왕관': 'Crown', '고양이 귀': 'Cat ears',
  '다 됐어!': 'All done!', '이걸로 시작!': "Let's go!", '내 진도': 'My progress', '이어서 하기': 'Keep going', '시작하기': 'Start', '다음 레슨': 'Next', '어서 와! 이제 첫 레슨을 해 볼까?': 'Welcome! Ready for your first lesson?', '이름과 캐릭터 꾸미기': 'Edit name and character', '안드로이드 앱 받기': 'Get the Android app', '그림을 사진첩에 담았어!': 'Saved to your photos!',
  '아직 등록한 아이가 없어요. 첫 화면에서 이름을 추가해 주세요.': 'No children yet. Add a name on the first screen.'
});
Object.assign(EN, {
  '광고, 바깥 링크, 회원 가입이 없어요. 아이 이름과 캐릭터, 진도와 그림은 이 기기에 저장돼요. 이름은 별명으로 적어도 돼요. Claude 안에서 열면 이름, 캐릭터, 진도가 본인 계정에도 남아 다른 기기와 이어져요. 마이크 소리는 이 기기에서만 듣고 저장하거나 보내지 않아요.': "There are no ads, outside links or sign-ups. The child's name, character, progress and pictures are saved on this device. A nickname is fine. If you open the app inside Claude, the name, character and progress are also kept in your own account, so they carry over to your other devices. Microphone sound is heard only on this device and is never saved or sent."
});
ENP.unshift(
  [/^배운 날 (\d+)일$/, n => n + (n === '1' ? ' day' : ' days')],
  [/^어서 와! 피아노는 (\d+)개, 그림은 (\d+)개 마쳤어\.$/, (a, b) => 'Welcome back! You finished ' + a + ' piano and ' + b + ' drawing lessons.'],
  [/^(.+?)[이가] 먼저! 마음대로 네 번 쳐 봐\. 친구가 따라 칠 거야\.$/, a => tr(a) + ' goes first! Tap any four keys. Then your friend will copy you.'],
  [/^딱 맞았어! 이번엔 (.+?)[이가] 먼저 쳐 봐\.$/, a => "That's it! Now " + tr(a) + ' goes first.'],
  [/^한 번 더 누르면 (.+) 기록이 모두 사라져요$/, a => 'Tap again to remove ' + tr(a) + ' and all progress'],
  [/^(.+) 지우기$/, a => 'Remove ' + tr(a)]
);
