'use strict';
// 네 단계와 마당, 레슨 순서, 아이 고르기, 지난 기록 옮기기
const LV = [
  { t: '씨앗', g: '입문', c: '#a9774f', bg: '#eadfcd', me: { p: '피아노가 처음이야', d: '그림을 이제 시작해' } },
  { t: '새싹', g: '초보', c: '#5f8f63', bg: '#dbe6d4', me: { p: '도레미파솔을 칠 수 있어', d: '동그라미와 네모를 잘 그려' } },
  { t: '꽃송이', g: '중급', c: '#b4526a', bg: '#f0dcdb', me: { p: '악보를 보고 칠 수 있어', d: '동물을 혼자 그릴 수 있어' } },
  { t: '큰나무', g: '고수', c: '#3f6f74', bg: '#d3e1e1', me: { p: '두 손으로 칠 수 있어', d: '그림에 그림자를 넣어 봤어' } }
];
const GOAL = {
  p: ['도레미파솔과 손가락 번호를 익히고, 그림 악보로 짧은 노래를 쳐요.', '오선 악보와 왼손 낮은음자리표를 읽고, 여덟 마디 노래를 쳐요.', '점음표, 샵과 플랫, 화음을 배우고 두 손을 함께 써요.', '왼손 반주, 강약 표현, 변주와 즉흥으로 무대 곡을 완성해요.'],
  d: ['동그라미, 세모, 네모와 굽은 선만으로 사물과 동물 얼굴을 그려요.', '모양을 이어 붙여 몸 전체가 있는 동물과 탈것을 그려요.', '얼굴의 비율, 상자처럼 입체로 그리기, 명암의 기초를 배워요.', '빛과 질감, 멀고 가까움을 살려 정물, 인물, 풍경을 완성해요.']
};
const UNIT = {
  p: [['건반과 인사', '도레미 친구', '다섯 손가락', '소리의 표정', '왼손도 함께', '첫 발표회'], ['오선의 비밀', '악보로 치는 노래', '라와 세 박자', '왼손 악보', '티티와 쉼표', '새싹 발표회'], ['점 하나의 리듬', '한 옥타브 여행', '까만 건반의 색', '화음과 두 손', '이야기 노래', '꽃송이 발표회'], ['왼손이 받쳐 주는 노래', '궁전의 춤곡', '크고 작은 이야기', '변주와 즉흥', '깊은 노래', '졸업 무대']],
  d: [['동그라미', '굽은 선', '네모와 세모', '동물 얼굴', '하늘 위로', '첫 그림자'], ['바다 친구', '앉아 있는 동물', '바퀴와 지붕', '꽃과 간식', '작은 날개', '커다란 동물'], ['사람 얼굴', '상자처럼 그리기', '명암 첫걸음', '춤추는 사람', '물가와 정원', '정물 준비'], ['정물화', '만져질 듯한 느낌', '빛과 인물', '살아 있는 동물', '멀고 가까운 풍경', '이야기가 있는 그림']]
};
const PER = 24, ORDER = { p: PIANO_ORDER, d: DRAW_ORDER }, BYID = { p: PIANO, d: DRAW };
for (const k of ['p', 'd']) ORDER[k].forEach((L, lv) => L.forEach((id, n) => Object.assign(BYID[k][id], { id, lv, n })));
const LIST = (kind, lv) => ORDER[kind][lv == null ? levelOf(kind) : lv].map(id => BYID[kind][id]);
// 아이마다 동물 친구. a와 b는 처음 판부터 쓰던 자리다
const KIDS = { a: '고양이', b: '여우', c: '토끼', d: '부엉이' };
const levelOf = kind => { const v = Store.me['l' + kind]; return v == null ? 0 : v; };
function setLevel(kind, lv) { Store.me['l' + kind] = lv; Store.me.lt = Date.now(); Store.save(); }
// 지난 판의 기록: 없어진 레슨의 별은 같은 내용의 레슨으로 옮기고, 마지막에 하던 곳의 단계에서 이어 간다
function upgrade(m) {
  for (const o in PIANO_WAS) if (m.p[o]) { const n = PIANO_WAS[o]; m.p[n] = Math.max(m.p[n] || 0, m.p[o]); delete m.p[o]; }
  for (const k of ['p', 'd']) { if (m['l' + k] != null) continue; let lv = -1; ORDER[k].forEach((L, i) => { const c = L.filter(id => m[k][id]).length; if (c >= 3 || (lv < 0 && c)) lv = i; }); if (lv >= 0) { while (lv < 3 && ORDER[k][lv].every(id => m[k][id])) lv++; m['l' + k] = lv; } }
  return m;
}
const starsOf = m => ['p', 'd'].reduce((a, k) => a + Object.values(m[k]).reduce((x, y) => x + y, 0), 0);
const isOpen = (kind, L) => L.n && LIST(kind, 3).slice(-1).some(q => Store.stars(kind, q.id)) || Store.set.open || L.n === 0 || !!Store.stars(kind, L.id) || !!Store.stars(kind, ORDER[kind][L.lv][L.n - 1]);
// 그 단계에서 마지막으로 마친 곳의 다음 레슨. 끝까지 갔으면 다음 단계에서
function after(kind, lv) { const L = LIST(kind, lv); let i = L.length; while (i > 0 && !Store.stars(kind, L[i - 1].id)) i--; return L[i]; }
function nextIn(kind) { for (let lv = levelOf(kind); lv < 4; lv++) { const l = after(kind, lv); if (l) return { k: kind, L: l }; } for (let lv = 3; lv >= 0; lv--) { const l = LIST(kind, lv).find(q => !Store.stars(kind, q.id)); if (l) return { k: kind, L: l }; } return null; }
// 오늘 할 것: 피아노와 그림을 번갈아. last는 방금 끝낸 쪽
function nextUp(last) { const a = nextIn('p'), b = nextIn('d'); if (!a || !b) return a || b; if (last) return last === 'p' ? b : a; return a.L.lv * PER + a.L.n - levelOf('p') * PER <= b.L.lv * PER + b.L.n - levelOf('d') * PER ? a : b; }
function openLesson(k, L) { if (L.lv !== levelOf(k)) setLevel(k, L.lv); go(k === 'p' ? new PianoLesson(L) : new DrawLesson(L)); }
