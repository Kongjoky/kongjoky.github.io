'use strict';
// 딩동(꼬리가 건반인 고양이)과 쓱싹(꼬리가 붓인 여우), 아이콘, 배경. 모두 직접 그린 그림이다
const LW = .034; // 몸 크기에 대한 테두리 굵기
function eyes(s, mood, t, x1, x2, y) {
  const bl = (t * .37 + x1) % 1 > .965, r = s * .042;
  for (const x of [x1, x2]) {
    if (mood === 'joy') { g.beginPath(); g.arc(x, y + r * .7, r * 1.25, Math.PI * 1.1, Math.PI * 1.9); stroke(C.ink, s * LW); }
    else if (bl) { g.beginPath(); g.moveTo(x - r, y); g.lineTo(x + r, y); stroke(C.ink, s * LW * .8); }
    else { ell(x, y, r, r * 1.3); fill(C.ink); circ(x + r * .35, y - r * .5, r * .4); fill('#fff'); }
  }
  g.globalAlpha *= .55; for (const k of [-1, 1]) { ell((x1 + x2) / 2 + k * (x2 - x1) * .82, y + s * .085, s * .052, s * .032); fill('#ff8fab'); } g.globalAlpha /= .55;
}
function mouth(s, mood, x, y, open) {
  if (open) { ell(x, y + s * .018, s * .032, s * (.018 + .022 * Math.abs(Math.sin(T * 11)))); fill('#a33a55'); stroke(C.ink, s * LW * .6); }
  else { g.beginPath(); g.arc(x - s * .026, y, s * .026, .15, Math.PI * .95); stroke(C.ink, s * LW * .75); g.beginPath(); g.arc(x + s * .026, y, s * .026, .05, Math.PI * .85); stroke(C.ink, s * LW * .75); }
}
// 발끝이 (x, y)에 오고 키가 s
function cat(x, y, s, o) {
  o = o || {}; const t = T + (o.ph || 0), bob = calm() ? 0 : Math.sin(t * 2.4) * s * .008, hop = o.hop && !calm() ? -Math.abs(Math.sin(t * 7)) * s * .09 : 0; g.save(); g.translate(x, y + hop); if (o.flip) g.scale(-1, 1);
  // 건반 꼬리
  const sw = calm() ? 0 : Math.sin(t * 1.9) * .1, P = [[.2, -.1], [.52, -.06], [.5 + sw, -.42], [.38 + sw * 1.6, -.56]], B = k => { const u = 1 - k; return [0, 1].map(i => s * (u * u * u * P[0][i] + 3 * u * u * k * P[1][i] + 3 * u * k * k * P[2][i] + k * k * k * P[3][i])); };
  g.beginPath(); for (let i = 0; i <= 20; i++) { const p = B(i / 20); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } stroke(C.ink, s * .165); stroke('#fff', s * .1);
  for (let i = 1; i < 7; i++) { const k = .16 + i * .125, a = B(k - .02), b = B(k + .02); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.strokeStyle = C.ink; g.lineCap = 'butt'; g.lineWidth = s * .1; g.stroke(); }
  // 몸
  g.beginPath(); g.moveTo(-s * .2, 0); g.bezierCurveTo(-s * .27, -s * .2, -s * .2, -s * .42, 0, -s * .42); g.bezierCurveTo(s * .2, -s * .42, s * .27, -s * .2, s * .2, 0); g.closePath(); fill('#fff'); stroke(C.ink, s * LW);
  for (const k of [-1, 1]) { ell(k * s * .1, -s * .012, s * .075, s * .042); fill('#fff'); stroke(C.ink, s * LW * .85); }
  // 팔
  const up = o.arm === 'up', wv = o.arm === 'wave' && !calm() ? Math.sin(t * 9) * .25 : 0;
  for (const k of [-1, 1]) { const lift = up || (o.arm && o.arm !== 'up' && k > 0 && o.arm === 'wave'); g.save(); g.translate(k * s * .17, -s * .31); g.rotate(k * (lift ? -2.3 + wv : -.35)); ell(0, s * .08, s * .045, s * .1); fill('#fff'); stroke(C.ink, s * LW * .85); g.restore(); }
  // 머리
  g.translate(0, bob);
  for (const k of [-1, 1]) { g.beginPath(); g.moveTo(k * s * .28, -s * .68); g.quadraticCurveTo(k * s * .33, -s * 1.02, k * s * .23, -s * .97); g.quadraticCurveTo(k * s * .1, -s * .9, k * s * .06, -s * .84); g.closePath(); fill('#fff'); stroke(C.ink, s * LW); g.beginPath(); g.moveTo(k * s * .24, -s * .78); g.quadraticCurveTo(k * s * .265, -s * .93, k * s * .22, -s * .9); g.quadraticCurveTo(k * s * .15, -s * .86, k * s * .13, -s * .83); g.closePath(); fill('#ffb3c6'); }
  ell(0, -s * .64, s * .33, s * .255); fill('#fff'); stroke(C.ink, s * LW);
  g.beginPath(); g.ellipse(0, -s * .64, s * .3, s * .225, 0, .25, Math.PI - .25); g.globalAlpha *= .1; stroke('#8d6f9c', s * .03); g.globalAlpha /= .1;
  eyes(s, o.mood, t, -s * .125, s * .125, -s * .64); ell(0, -s * .585, s * .022, s * .015); fill('#ff7d9b'); mouth(s, o.mood, 0, -s * .555, o.talk);
  for (const k of [-1, 1]) for (const d of [0, 1]) { g.beginPath(); g.moveTo(k * s * .23, -s * (.585 - d * .035)); g.lineTo(k * s * .36, -s * (.6 - d * .065)); stroke(C.ink, s * LW * .45); }
  // 방울 목걸이
  g.beginPath(); g.ellipse(0, -s * .405, s * .155, s * .035, 0, .1, Math.PI - .1); stroke(C.rose, s * .045); circ(0, -s * .345, s * .052); fill(C.gold); stroke(C.ink, s * LW * .7); g.beginPath(); g.moveTo(-s * .035, -s * .34); g.lineTo(s * .035, -s * .34); stroke(C.ink, s * LW * .45); circ(0, -s * .318, s * .011); fill(C.ink);
  g.restore();
}
function fox(x, y, s, o) {
  o = o || {}; const t = T + (o.ph || .6), bob = calm() ? 0 : Math.sin(t * 2.1) * s * .008, hop = o.hop && !calm() ? -Math.abs(Math.sin(t * 7)) * s * .09 : 0, F = '#ff9a56', tip = o.tip || C.skyD; g.save(); g.translate(x, y + hop); if (o.flip) g.scale(-1, 1);
  const sw = calm() ? 0 : Math.sin(t * 1.7) * .08;
  // 붓 꼬리: 끝에 물감이 묻어 있다
  g.save(); g.translate(s * .16, -s * .1); g.rotate(.62 + sw);
  g.beginPath(); g.moveTo(0, s * .04); g.bezierCurveTo(-s * .2, -s * .2, -s * .14, -s * .46, 0, -s * .68); g.bezierCurveTo(s * .14, -s * .46, s * .2, -s * .2, 0, s * .04); g.closePath(); fill(F); g.save(); g.clip();
  g.beginPath(); g.moveTo(-s * .2, -s * .4); g.lineTo(-s * .09, -s * .46); g.lineTo(-s * .03, -s * .38); g.lineTo(s * .04, -s * .46); g.lineTo(s * .2, -s * .38); g.lineTo(s * .2, -s * .8); g.lineTo(-s * .2, -s * .8); g.closePath(); fill(tip); g.globalAlpha *= .35; ell(-s * .04, -s * .53, s * .016, s * .06, .2); fill('#fff'); g.globalAlpha /= .35; g.restore();
  g.beginPath(); g.moveTo(0, s * .04); g.bezierCurveTo(-s * .2, -s * .2, -s * .14, -s * .46, 0, -s * .68); g.bezierCurveTo(s * .14, -s * .46, s * .2, -s * .2, 0, s * .04); g.closePath(); stroke(C.ink, s * LW); g.restore();
  g.beginPath(); g.moveTo(-s * .19, 0); g.bezierCurveTo(-s * .26, -s * .2, -s * .18, -s * .42, 0, -s * .42); g.bezierCurveTo(s * .18, -s * .42, s * .26, -s * .2, s * .19, 0); g.closePath(); fill(F); stroke(C.ink, s * LW);
  ell(0, -s * .17, s * .11, s * .14); fill('#fff3e2');
  for (const k of [-1, 1]) { ell(k * s * .1, -s * .012, s * .072, s * .04); fill('#7a4636'); stroke(C.ink, s * LW * .85); }
  for (const k of [-1, 1]) { const lift = o.arm === 'up' || (o.arm === 'wave' && k < 0) || (o.arm === 'pen' && k < 0), wv = o.arm === 'wave' && !calm() ? Math.sin(t * 9) * .25 : 0; g.save(); g.translate(k * s * .165, -s * .31); g.rotate(k * (lift ? -2.1 + wv : -.35)); ell(0, s * .08, s * .043, s * .1); fill(F); stroke(C.ink, s * LW * .85); ell(0, s * .145, s * .04, s * .038); fill('#7a4636'); stroke(C.ink, s * LW * .7);
    if (o.arm === 'pen' && k < 0) { g.translate(0, s * .17); g.rotate(1.5); pencil(0, 0, s * .36, tip); } g.restore(); }
  g.translate(0, bob);
  for (const k of [-1, 1]) { g.beginPath(); g.moveTo(k * s * .3, -s * .66); g.quadraticCurveTo(k * s * .36, -s * 1.03, k * s * .27, -s * 1.0); g.quadraticCurveTo(k * s * .13, -s * .93, k * s * .06, -s * .84); g.closePath(); fill(F); stroke(C.ink, s * LW); g.beginPath(); g.moveTo(k * s * .27, -s * .82); g.quadraticCurveTo(k * s * .31, -s * .97, k * s * .255, -s * .94); g.quadraticCurveTo(k * s * .17, -s * .89, k * s * .15, -s * .84); g.closePath(); fill('#7a4636'); }
  const head = () => { g.beginPath(); g.moveTo(0, -s * .88); g.bezierCurveTo(s * .26, -s * .88, s * .36, -s * .74, s * .34, -s * .6); g.bezierCurveTo(s * .3, -s * .46, s * .12, -s * .395, 0, -s * .395); g.bezierCurveTo(-s * .12, -s * .395, -s * .3, -s * .46, -s * .34, -s * .6); g.bezierCurveTo(-s * .36, -s * .74, -s * .26, -s * .88, 0, -s * .88); g.closePath(); };
  head(); fill(F); g.save(); g.clip(); for (const k of [-1, 1]) { ell(k * s * .2, -s * .49, s * .19, s * .125, k * -.3); fill('#fff3e2'); } ell(0, -s * .45, s * .12, s * .08); fill('#fff3e2'); g.restore(); head(); stroke(C.ink, s * LW);
  eyes(s, o.mood, t, -s * .13, s * .13, -s * .64); ell(0, -s * .555, s * .03, s * .022); fill(C.ink); mouth(s, o.mood, 0, -s * .515, o.talk);
  g.restore();
}
function pencil(x, y, len, c) { g.save(); g.translate(x, y); const w = len * .2; g.beginPath(); g.moveTo(0, 0); g.lineTo(-w / 2, -w * 1.1); g.lineTo(-w / 2, -len); g.lineTo(w / 2, -len); g.lineTo(w / 2, -w * 1.1); g.closePath(); fill(c); g.beginPath(); g.moveTo(0, 0); g.lineTo(-w / 2, -w * 1.1); g.lineTo(w / 2, -w * 1.1); g.closePath(); fill('#ffe3c2'); g.beginPath(); g.moveTo(0, 0); g.lineTo(-w * .2, -w * .44); g.lineTo(w * .2, -w * .44); g.closePath(); fill(shade(c, -.3)); g.fillStyle = '#ff9db4'; g.fillRect(-w / 2, -len - w * .5, w, w * .55); g.beginPath(); g.moveTo(0, 0); g.lineTo(-w / 2, -w * 1.1); g.lineTo(-w / 2, -len - w * .5); g.lineTo(w / 2, -len - w * .5); g.lineTo(w / 2, -w * 1.1); g.closePath(); stroke(C.ink, Math.max(1.5, len * .03)); g.restore(); }

// ── 아이콘: 가운데 (x, y), 크기 s
function icon(k, x, y, s, c) {
  g.save(); g.translate(x, y); const w = s * .12, L = (a, close) => { poly(a.map(p => [p[0] * s, p[1] * s]), close); };
  switch (k) {
    case 'shade': { circ(0, 0, s * .36); const gd = g.createLinearGradient(-s * .3, -s * .3, s * .3, s * .3); gd.addColorStop(0, '#fff'); gd.addColorStop(.35, '#d9cfe6'); gd.addColorStop(1, '#4a3566'); g.fillStyle = gd; g.fill(); circ(0, 0, s * .36); stroke(c, w * .8); break; }
    case 'next': L([[-.22, -.36], [.36, 0], [-.22, .36]], 1); fill(c); stroke(c, w); break;
    case 'back': L([[.16, -.34], [-.2, 0], [.16, .34]]); stroke(c, w * 1.5); break;
    case 'x': L([[-.28, -.28], [.28, .28]]); stroke(c, w * 1.4); L([[.28, -.28], [-.28, .28]]); stroke(c, w * 1.4); break;
    case 'check': L([[-.34, .02], [-.08, .28], [.36, -.26]]); stroke(c, w * 1.6); break;
    case 'home': L([[-.42, .02], [0, -.38], [.42, .02]]); stroke(c, w); rr(-s * .28, -s * .02, s * .56, s * .4, s * .05); fill(c); break;
    case 'say': L([[-.42, -.13], [-.24, -.13], [-.02, -.34], [-.02, .34], [-.24, .13], [-.42, .13]], 1); fill(c); stroke(c, w * .5); for (const r of [.2, .36]) { g.beginPath(); g.arc(s * .04, 0, s * r, -.75, .75); stroke(c, w * .9); } break;
    case 'mute': L([[-.42, -.13], [-.24, -.13], [-.02, -.34], [-.02, .34], [-.24, .13], [-.42, .13]], 1); fill(c); L([[.14, -.14], [.4, .14]]); stroke(c, w); L([[.4, -.14], [.14, .14]]); stroke(c, w); break;
    case 'note': ell(-s * .15, s * .28, s * .17, s * .125, -.35); fill(c); L([[0, .24], [0, -.38]]); stroke(c, w * .8); g.beginPath(); g.moveTo(0, -s * .38); g.bezierCurveTo(s * .06, -s * .18, s * .34, -s * .16, s * .22, s * .12); stroke(c, w * .8); break;
    case 'notes': for (const d of [-.26, .2]) { ell(s * d, s * .28, s * .15, s * .11, -.35); fill(c); L([[d + .12, .26], [d + .12, -.3]]); stroke(c, w * .8); } L([[-.14, -.32], [.32, -.38]]); stroke(c, w * 1.6); break;
    case 'keys': rr(-s * .42, -s * .32, s * .84, s * .64, s * .08); fill('#fff'); stroke(c, w * .7); for (const d of [-.14, .14]) { L([[d, -.3], [d, .3]]); stroke(c, w * .5); g.fillStyle = c; g.fillRect(s * d - s * .075, -s * .3, s * .15, s * .33); } break;
    case 'pen': g.rotate(.7); pencil(0, s * .5, s * .88, C.gold); break;
    case 'brush': g.rotate(.7); rr(-s * .05, -s * .5, s * .1, s * .5, s * .04); fill(C.orange); stroke(c, w * .5); g.beginPath(); g.moveTo(-s * .12, 0); g.quadraticCurveTo(-s * .15, s * .28, 0, s * .46); g.quadraticCurveTo(s * .15, s * .28, s * .12, 0); g.closePath(); fill(C.rose); stroke(c, w * .55); break;
    case 'bucket': g.rotate(-.35); L([[-.3, -.2], [.26, -.2], [.2, .34], [-.24, .34]], 1); fill('#fff'); stroke(c, w * .8); g.beginPath(); g.arc(-s * .02, -s * .2, s * .26, Math.PI, 0); stroke(c, w * .6); g.beginPath(); g.moveTo(s * .2, -s * .22); g.quadraticCurveTo(s * .52, -s * .1, s * .46, s * .28); g.quadraticCurveTo(s * .3, s * .3, s * .34, 0); g.closePath(); fill(C.rose); break;
    case 'eraser': g.rotate(-.5); rr(-s * .38, -s * .2, s * .76, s * .4, s * .09); fill('#ff9db4'); rr(-s * .38, -s * .2, s * .36, s * .4, s * .09); fill('#fff'); rr(-s * .38, -s * .2, s * .76, s * .4, s * .09); stroke(c, w * .7); break;
    case 'undo': g.beginPath(); g.moveTo(-s * .2, -s * .16); g.lineTo(s * .1, -s * .16); g.arc(s * .1, s * .08, s * .24, -Math.PI / 2, Math.PI / 2); g.lineTo(-s * .2, s * .32); stroke(c, w * 1.1); L([[-.14, -.38], [-.42, -.16], [-.14, .06]], 1); fill(c); stroke(c, w * .4); break;
    case 'redo': g.beginPath(); g.arc(0, 0, s * .3, -Math.PI * .1, Math.PI * 1.55); stroke(c, w * 1.1); L([[-.02, -.46], [.24, -.28], [-.04, -.12]], 1); fill(c); break;
    case 'trash': rr(-s * .26, -s * .2, s * .52, s * .6, s * .08); stroke(c, w * .9); L([[-.38, -.24], [.38, -.24]]); stroke(c, w); L([[-.1, -.38], [.1, -.38]]); stroke(c, w); L([[-.08, 0], [-.08, .22]]); stroke(c, w * .7); L([[.08, 0], [.08, .22]]); stroke(c, w * .7); break;
    case 'lock': rr(-s * .3, -s * .06, s * .6, s * .46, s * .09); fill(c); g.beginPath(); g.arc(0, -s * .08, s * .2, Math.PI, 0); stroke(c, w); break;
    case 'gear': for (let i = 0; i < 8; i++) { g.save(); g.rotate(i * Math.PI / 4); g.fillStyle = c; g.fillRect(-s * .08, -s * .44, s * .16, s * .2); g.restore(); } circ(0, 0, s * .3); fill(c); circ(0, 0, s * .13); fill('#fff'); break;
    case 'mic': rr(-s * .14, -s * .44, s * .28, s * .5, s * .14); fill(c); g.beginPath(); g.arc(0, -s * .08, s * .27, .1, Math.PI - .1); stroke(c, w * .8); L([[0, .2], [0, .4]]); stroke(c, w * .8); L([[-.16, .42], [.16, .42]]); stroke(c, w * .8); break;
    case 'pic': rr(-s * .42, -s * .34, s * .84, s * .68, s * .08); fill('#fff'); stroke(c, w * .8); circ(-s * .18, -s * .12, s * .08); fill(C.gold); L([[-.34, .24], [-.1, -.02], [.06, .14], [.2, 0], [.36, .24]], 1); fill(C.mint); break;
    case 'paper': L([[-.3, -.42], [.14, -.42], [.32, -.22], [.32, .42], [-.3, .42]], 1); fill('#fff'); stroke(c, w * .8); g.beginPath(); g.moveTo(-s * .16, s * .2); g.bezierCurveTo(-s * .1, -s * .2, s * .04, s * .3, s * .18, -s * .04); stroke(C.rose, w * .8); break;
    case 'phone': rr(-s * .3, -s * .42, s * .6, s * .84, s * .1); fill('#fff'); stroke(c, w * .8); g.beginPath(); g.moveTo(-s * .16, s * .16); g.bezierCurveTo(-s * .1, -s * .24, s * .04, s * .24, s * .16, -s * .1); stroke(C.rose, w * .8); circ(0, s * .32, s * .035); fill(c); break;
    case 'star': star(0, 0, s * .46, c); break;
    case 'drum': ell(0, s * .2, s * .4, s * .18); fill(C.rose); stroke(c, w * .6); g.fillStyle = C.rose; g.fillRect(-s * .4, -s * .14, s * .8, s * .34); L([[-.4, -.14], [-.4, .2]]); stroke(c, w * .6); L([[.4, -.14], [.4, .2]]); stroke(c, w * .6); ell(0, -s * .14, s * .4, s * .18); fill('#fff'); stroke(c, w * .6); break;
    case 'save': L([[0, -.4], [0, .12]]); stroke(c, w * 1.1); L([[-.2, -.06], [0, .16], [.2, -.06]]); stroke(c, w * 1.1); L([[-.36, .16], [-.36, .38], [.36, .38], [.36, .16]]); stroke(c, w * 1.1); break;
    case 'ear': L([[-.4, -.2], [0, .2], [.4, -.2]]); stroke(c, w); break;
    case 'stage': g.beginPath(); g.moveTo(-s * .44, -s * .38); g.lineTo(s * .44, -s * .38); g.lineTo(s * .44, s * .3); g.quadraticCurveTo(s * .2, s * .1, s * .2, -s * .2); g.lineTo(-s * .2, -s * .2); g.quadraticCurveTo(-s * .2, s * .1, -s * .44, s * .3); g.closePath(); fill(C.rose); stroke(c, w * .6); L([[-.46, .4], [.46, .4]]); stroke(c, w); break;
    case 'dice': rr(-s * .36, -s * .36, s * .72, s * .72, s * .14); fill('#fff'); stroke(c, w * .8); for (const p of [[-.16, -.16], [.16, .16], [0, 0], [.16, -.16], [-.16, .16]]) { circ(p[0] * s, p[1] * s, s * .06); fill(c); } break;
    case 'up': L([[-.34, .16], [0, -.2], [.34, .16]]); stroke(c, w * 1.4); break;
    case 'down': L([[-.34, -.16], [0, .2], [.34, -.16]]); stroke(c, w * 1.4); break;
  }
  g.restore();
}

// ── 배경: 건반 길과 크레용 숲
function cloud(x, y, s) { g.beginPath(); g.arc(x - s * .5, y, s * .32, 0, TAU); g.arc(x - s * .1, y - s * .16, s * .42, 0, TAU); g.arc(x + s * .42, y, s * .34, 0, TAU); g.rect(x - s * .5, y, s * .92, s * .32); g.fill(); }
function crayonTree(x, y, h, c) {
  const w = h * .17; rr(x - w / 2, y - h * .72, w, h * .72, w * .12); fill(c); g.fillStyle = shade(c, -.16); g.fillRect(x + w * .18, y - h * .7, w * .3, h * .7); g.fillStyle = shade(c, .55); g.fillRect(x - w / 2, y - h * .52, w, h * .05); g.fillRect(x - w / 2, y - h * .2, w, h * .05);
  g.beginPath(); g.moveTo(x - w / 2, y - h * .72); g.lineTo(x - w * .16, y - h * .96); g.quadraticCurveTo(x, y - h, x + w * .16, y - h * .96); g.lineTo(x + w / 2, y - h * .72); g.closePath(); fill(shade(c, -.1));
}
function skyBg(w, h, top, low) { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, top); q.addColorStop(1, low); g.fillStyle = q; g.fillRect(0, 0, w, h); }
// 멀어지는 건반 길 한 점: k=0 앞, 1 지평선
function road(w, h, hy, k) { const z = Math.pow(1 - k, 1.7), cx = w * .5 + Math.sin(k * 3.6) * w * .13 * (1 - k * .3); return { x: cx, y: hy + (h - hy) * z, r: (w > h ? h * .34 : w * .3) * (.08 + z * .92) }; }
function world(w, h, hy) {
  skyBg(w, hy + 4, '#a9def5', '#fff0e0'); const m = Math.min(w, h);
  g.fillStyle = 'rgba(255,255,255,.9)'; cloud(w * .16, hy * .3, m * .16); cloud(w * .84, hy * .2, m * .2); cloud(w * .6, hy * .58, m * .1);
  g.globalAlpha = .55; ['#ff8fab', '#ffb36b', '#ffe08a', '#a5e3b5', '#9ed8f2'].forEach((c, i) => { g.beginPath(); g.arc(w * .5, hy + m * .12, m * (.62 - i * .05), Math.PI, 0); g.strokeStyle = c; g.lineWidth = m * .051; g.lineCap = 'butt'; g.stroke(); }); g.globalAlpha = 1;
  const hill = (y, a, c) => { g.beginPath(); g.moveTo(0, h); g.lineTo(0, y); g.bezierCurveTo(w * .25, y - a, w * .35, y + a * .6, w * .55, y - a * .2); g.bezierCurveTo(w * .75, y - a, w * .9, y + a * .4, w, y - a * .5); g.lineTo(w, h); g.closePath(); fill(c); };
  hill(hy, m * .07, '#bfe8b0'); const tc = ['#ff6b7a', '#3fb2e8', '#f7c52b', '#e67fd0', '#58c877', '#8088f5', '#ff9f43'];
  for (let i = 0; i < 9; i++) { const x = w * (.03 + i * .118); if (Math.abs(x - w * .5) < m * .1 || (h > w && (Math.abs(x - w * .27) < w * .09 || Math.abs(x - w * .74) < w * .09))) continue; crayonTree(x, hy + m * .03 + (i % 2) * m * .015, m * (.13 + (i * 37 % 5) * .016), tc[i % 7]); }
  hill(hy + m * .05, m * .03, C.grass);
  const q = g.createLinearGradient(0, hy, 0, h); q.addColorStop(0, 'rgba(111,191,99,0)'); q.addColorStop(1, 'rgba(80,165,84,.55)'); g.fillStyle = q; g.fillRect(0, hy, w, h - hy);
  // 건반 길
  const N = 60, L = [], R = []; for (let i = 0; i <= N; i++) { const p = road(w, h + m * .1, hy + m * .035, i / N); L.push([p.x - p.r, p.y]); R.push([p.x + p.r, p.y]); }
  poly(L.map(p => [p[0] - 2, p[1] + m * .012]).concat(R.map(p => [p[0] + 2, p[1] + m * .012]).reverse(), 1)); fill('#4b8f52'); poly(L.concat(R.slice().reverse()), 1); fill('#fffdf6'); stroke(C.ink, 2.5);
  const K = 15; for (let i = 1; i < K; i++) { const k = i / K, p = road(w, h + m * .1, hy + m * .035, k); g.beginPath(); g.moveTo(p.x - p.r, p.y); g.lineTo(p.x + p.r, p.y); g.strokeStyle = C.ink; g.lineWidth = Math.max(.7, 2.4 * (1 - k)); g.stroke();
    if ([0, 1, 3, 4, 5].includes((i - 1) % 7)) { const a = road(w, h + m * .1, hy + m * .035, k - .018), b = road(w, h + m * .1, hy + m * .035, k + .018); poly([[a.x - a.r, a.y], [a.x + a.r * .12, a.y], [b.x + b.r * .12, b.y], [b.x - b.r, b.y]], 1); fill(C.ink); } }
  // 꽃
  for (let i = 0; i < 26; i++) { const x = (i * 97 % 101) / 101 * w, y = hy + m * .14 + (i * 61 % 97) / 97 * (h - hy - m * .1), p = road(w, h, hy, clamp(1 - Math.pow((y - hy) / (h - hy), 1 / 1.7), 0, 1)); if (Math.abs(x - p.x) < p.r + 16) continue; const s = m * .009 * (1 + (y - hy) / (h - hy) * 1.5); for (let j = 0; j < 5; j++) { circ(x + Math.cos(j * TAU / 5) * s * 1.1, y + Math.sin(j * TAU / 5) * s * 1.1, s * .8); fill(['#fff', '#ffc9d6', '#ffe08a'][i % 3]); } circ(x, y, s * .7); fill(C.gold); }
}
// 피아노 방 / 그림 방 배경
function roomBg(kind) {
  return cached('room' + kind, W, H, (w, h) => {
    if (kind === 'p') { g.fillStyle = '#ffdbe3'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffcfda'; const s = Math.max(w, h) / 9; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) if ((i + j) % 2) { circ(i * s + s / 2, j * s + s / 2, s * .09); g.fill(); } }
    else if (kind === 'd') { g.fillStyle = '#c9ecf6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8e3f0'; g.lineWidth = 2; const s = 46; for (let i = -h; i < w; i += s) { g.beginPath(); g.moveTo(i, h); g.quadraticCurveTo(i + h * .4, h * .55, i + h, 0); g.stroke(); } }
    else { // 무대
      skyBg(w, h, '#5a2746', '#8c3a5a'); const q = g.createRadialGradient(w / 2, h * .1, 10, w / 2, h * .35, Math.max(w, h) * .6); q.addColorStop(0, 'rgba(255,240,200,.75)'); q.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h);
      for (const k of [0, 1]) for (let i = 0; i < 4; i++) { const cw = Math.min(w * .05, 34), x = k ? w - (i + 1) * cw : i * cw; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + cw, 0); g.quadraticCurveTo(x + cw * 1.1, h * .5, x + cw * .8, h); g.lineTo(x, h); g.closePath(); fill(i % 2 ? '#d83a62' : '#f2557e'); }
      for (let x = 0; x < w; x += 46) { g.beginPath(); g.arc(x + 23, 0, 26, 0, Math.PI); fill(x / 46 % 2 ? '#d83a62' : '#f2557e'); stroke('#ffcf5c', 3); }
    }
  });
}
// 손: 손가락 번호 1~5. 손끝 자리도 돌려준다
function hand(x, y, s, left, on, labels) {
  const F = [[-.38, -.02, -.95, .3, .085], [-.2, -.3, -.16, .4, .075], [-.02, -.36, 0, .46, .076], [.15, -.31, .13, .41, .073], [.3, -.2, .32, .31, .066]], tips = [], sk = '#ffd9bf'; g.save(); g.translate(x, y); if (left) g.scale(-1, 1);
  const path = (f, w) => { g.beginPath(); const bx = f[0] * s * .75, by = f[1] * s * .3 + s * .1, tx = bx + Math.sin(f[2]) * f[3] * s, ty = by - Math.cos(f[2]) * f[3] * s; g.moveTo(bx, by); g.lineTo(tx, ty); g.lineCap = 'round'; g.lineWidth = f[4] * 2 * s * w; return [tx, ty]; };
  const palm = w => { rr(-s * .33, -s * .06, s * .62, s * .5, s * .2); };
  F.forEach((f, i) => { const t = path(f, 1.24); g.strokeStyle = C.ink; g.stroke(); tips.push([x + (left ? -t[0] : t[0]), y + t[1]]); }); palm(); stroke(C.ink, s * .04);
  F.forEach((f, i) => { path(f, 1); g.strokeStyle = on === i + 1 ? C.gold : sk; g.stroke(); }); palm(); fill(sk); F.forEach((f, i) => { if (on === i + 1) { path(f, 1); g.strokeStyle = C.gold; g.stroke(); } });
  g.restore(); if (labels !== false) tips.forEach((t, i) => { circ(t[0], t[1], s * .075); fill('#fff'); stroke(C.ink, s * .018); txt(i + 1, t[0], t[1] + s * .005, s * .11); }); return tips;
}
