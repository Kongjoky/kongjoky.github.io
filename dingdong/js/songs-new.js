'use strict';
// 새 단계를 위해 더한 노래와 편곡. 적는 법은 songs.js와 같다
Object.assign(SONGS, {
  echo1: { t: '메아리', by: '딩동쓱싹 새 노래', bpm: 84, ts: 4, r: 'E E Gh|E E Gh|D D Fh|D D Fh|C D E F|Gh Eh|C D E F|Gh Ch', c: 'C C G G C C C G/C' },
  pop1: { t: '빗방울 톡톡', by: '딩동쓱싹 새 노래', bpm: 88, ts: 4, r: 'C E G E|C E Gh|D F D F|Eh Ch|C E G E|C E Gh|G F E D|Cw', c: 'C C G C C C G C' },
  gwalk: { t: '언덕 위 산책', by: '딩동쓱싹 새 노래', bpm: 92, ts: 4, r: 'G A B D5|D5h Bh|A B A F#|Gd r|G A B D5|E5h D5h|C5 A F# A|Gw', c: 'G G D G G C D G' },
  mary2: { t: '아기 양, 왼손 화음과 함께', by: '미국 전래 (Mary Had a Little Lamb)', bpm: 80, ts: 4, r: 'E D C D|E E Eh|D D Dh|E G Gh|E D C D|E E E E|D D E D|Cw', l: 'C3+G3w|C3+G3w|D3+G3w|C3+G3w|C3+G3w|C3+G3w|D3+G3w|C3+G3w', c: '- - - - - - - -', split: 1, pos: 'C3' },
  odealb: { t: '기쁨의 노래, 펼친 화음', by: '베토벤 (1824), 반주는 새로 붙임', bpm: 72, ts: 4, r: 'E E F G|G F E D|C C D E|E D Dh|E E F G|G F E D|C C D E|D C Ch', l: 'C3 G3 E3 G3|D3 G3 F3 G3|C3 G3 E3 G3|D3 G3 F3 G3|C3 G3 E3 G3|D3 G3 F3 G3|C3 G3 E3 G3|D3 G3 C3h', c: '- - - - - - - -', split: 1, pos: 'C3' },
  starwaltz: { t: '별빛 무도회 왈츠', by: '딩동쓱싹 새 노래', bpm: 92, ts: 3, r: 'Eh G|C5h G|F A F|Ed|Dh F|Ah G|F E D|Cd', l: 'C3 E3+G3 E3+G3|C3 E3+G3 E3+G3|C3 F3 F3|C3 E3+G3 E3+G3|D3 F3+G3 F3+G3|D3 F3+G3 F3+G3|D3 F3+G3 F3+G3|C3d', c: '- - - - - - - -', split: 1, pos: 'C3' },
  twinkvar: { t: '작은 별 변주곡', by: '프랑스 전래 (1761), 변주는 새로 지음', bpm: 72, ts: 4, r: 'Ce Ee Ge Ee Ge Ee Ge Ee|Ae Fe Ae C5e Ge Ee G|Fe Ae Fe De Ee Ge Ee Ce|De Fe De B3e Ch|Ge Be Ge De Fe Ae Fe De|Ee Ge Ee Ce De Ee D|Ge Be Ge De Fe Ae Fe De|Ee Ge Ee Ce De Ee D|Ce Ee Ge Ee Ge Ee Ge Ee|Ae Fe Ae C5e Ge Ee G|Fe Ae Fe De Ee Ge Ee Ce|De Fe Ee De Ch', c: 'C F/C G/C G/C G C/G G C/G C F/C G/C G/C' },
  hanon: { t: '손가락 체조', by: '하농 (1873), 쉽게 고침', bpm: 66, ts: 4, r: 'Ce Ee Fe Ge Ae Ge Fe Ee|De Fe Ge Ae Be Ae Ge Fe|Ee Ge Ae Be C5e Be Ae Ge|Fe Ae Be C5e D5e C5e Be Ae|C5e Be Ae Ge Fe Ee De Ee|Cw', c: 'C G C G C C' }
});
Object.assign(BOOK, { echo1: '1n', pop1: '1n', gwalk: '4n', mary2: '4w', odealb: '5c', starwaltz: '5n', twinkvar: '5w', hanon: '4c' });
