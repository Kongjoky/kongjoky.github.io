'use strict';
// 더 많은 노래. 적는 법은 songs.js와 같다. 모두 보호 기간이 끝난 곡이거나 새로 지은 곡이다
// 홍난파(1941년 별세) 곡은 1931, 1933년 조선동요백곡집의 가락을 다장조로 옮겼고, 아리랑과 파랑새는 세종문화회(Sejong Cultural Society) 채보를 보고 적었다
Object.assign(SONGS, {
  // ── 쉬운 곡
  frog6: { t: '개구리 (앞부분)', by: '홍난파 (1933)', bpm: 108, ts: 4, r: 'G G G G|G G Eh|E E E E|Cd r|D D D D|D D Fh|E F E D|Cd r', c: 'C C C C G G C/G C' },
  rocket: { t: '로켓 발사', by: '딩동쓱싹 새 노래', bpm: 92, ts: 4, r: 'C D E F|Gw|C D E F|Gw|G G F F|E E D D|C D E F|G C Ch', c: 'C C C C C/F C/G C G/C' },
  rain: { t: '비 오는 날', by: '딩동쓱싹 새 노래', bpm: 84, ts: 4, r: 'E E D D|C C Dh|E E D D|Cw|G G F F|E E Dh|E E D D|Cw', c: 'C/G C/G C/G C C/F C/G C/G C' },
  moonrabbit: { t: '달나라 토끼', by: '딩동쓱싹 새 노래', bpm: 84, ts: 4, r: 'G E D E|Gh Eh|D E D C|Dw|G E D E|Gh Eh|D E D C|Cw', c: 'C C G G C C G C' },
  train: { t: '칙칙폭폭 기차', by: '딩동쓱싹 새 노래', bpm: 100, ts: 4, r: 'C C G G|E E C C|D D G G|Ew|C C G G|E E C C|D F E D|Cw', c: 'C C G C C C G C' },
  snowman: { t: '눈사람 왈츠', by: '딩동쓱싹 새 노래', bpm: 100, ts: 3, r: 'C C E|Gh E|D D F|Ed|C C E|Gh E|D E D|Cd', c: 'C C G C C C G C' },
  elephant: { t: '코끼리 쿵쿵', by: '딩동쓱싹 새 노래', bpm: 76, ts: 4, r: 'lC lG3 lCh|lA3 lB3 lCh|lC lB3 lA3 lG3|lF3h lG3h|lC lG3 lCh|lA3 lF3 lG3h|lA3 lB3 lC lB3|lCw', c: 'C F/C C/G F/G C F/G F/G C' },
  ghost: { t: '꼬마 유령', by: '딩동쓱싹 새 노래', bpm: 84, ts: 4, fg: { 62: 1, 64: 2, 65: 3, 67: 4, 69: 5 }, r: 'Dh Fh|E D Eh|Dh Fh|Ew|F G A G|F E Dh|E F E D|Dw', c: 'Dm A Dm A Dm Dm A Dm' },
  largo: { t: '집으로 가는 길', by: '드보르자크 (1893)', bpm: 72, ts: 4, r: 'Ek Ge Gh|Ek De Ch|Dk Ee G E|Dw|Ek Ge Gh|Ek De Ch|D E D C|Cw', c: 'C C G G C C G C' },
  rhody: { t: '거위 아줌마', by: '미국 전래 (Go Tell Aunt Rhody), 쉽게 고침', bpm: 88, ts: 4, r: 'E Ee De C C|D D Fe Ee D|G Ge Fe E E|De Ce De Ee Ch', c: 'C G C G/C' },
  mice: { t: '생쥐 세 마리', by: '영국 전래 (Three Blind Mice)', bpm: 126, ts: 3, r: 'Ed|Dd|Cd|rd|Ed|Dd|Cd|rd|Gd|Fh F|Ed|rd|Gd|Fh F|Ed|Dd|Cd', c: 'C G C - C G C - C G C - C G C G C' },
  skip: { t: '폴짝폴짝 친구야', by: '미국 전래 (Skip to My Lou)', bpm: 104, ts: 4, fg: { 59: 1, 60: 2, 62: 3, 64: 4, 65: 5, 67: 5 }, r: 'E E C C|Ee Ee E Gh|D D B3 B3|De De D Fh|E E C C|Ee Ee E Gh|D Ee Fe E D|Ch Ch', c: 'C C G G C C G C' },
  thisold: { t: '할아버지 똑똑똑', by: '영국 전래 (This Old Man)', bpm: 104, ts: 4, r: 'G E Gh|G E Gh|A G F E|D E Fh|Ee Fe Ge Ce Ce Ce C|Ce De Ee Fe Gh|G D D F|E D Ch', c: 'C C F/C G C C G G/C' },
  yankee: { t: '양키 두들', by: '미국 전래 (Yankee Doodle)', bpm: 112, ts: 4, r: 'C C D E|C E D lG3|C C D E|Ch lB3h|C C D E|F E D C|lB3 lG3 lA3 lB3|Ch Ch', c: 'C C/G C C/G C F G C' },
  jolly: { t: '겨울 할아버지', by: '미국 전래 (Jolly Old Saint Nicholas)', bpm: 104, ts: 4, r: 'E E E E|D D Dh|C C C C|Ew|lA3 lA3 lA3 lA3|lG3 lG3 Ch|D C D E|Dw|E E E E|D D Dh|C C C C|Ew|lA3 lA3 lA3 lA3|lG3 lG3 Ch|D C D E|Cw', c: 'C G Am C F C G G C G Am C F C G C' },
  morning: { t: '아침의 기분', by: '그리그 (1875), 쉽게 고침', bpm: 120, ts: 3, r: 'G E D|C D E|G E D|C D E|G E G|A E A|G E D|Cd', c: 'C C C C C F C C' },
  // ── 우리 노래
  frog: { t: '개구리', by: '홍난파 (1933)', bpm: 116, ts: 4, r: 'G G G G|G G Eh|E E E E|Cd r|D D D D|D D Fh|E F E D|Cd r|D D D E|F E Dh|E E E A|Gd r|D D D E|F E Dh|Ek De E A|Gd r|C5 C5 C5 C5|C5 G Eh|D E F G|Ad r|G G G G|Gh A B|C5 C5 C5 C5|C5d r', c: 'C C C C G G C/G C G G C C G G C C C C G F C C/G C C' },
  gohyang: { t: '고향의 봄', by: '홍난파 (1931)', bpm: 84, ts: 4, r: 'G G Ee Fe G|A A Gh|G C5 E5 D5e C5e|D5d r|E5 E5 D5 D5|C5 D5e C5e A A|G G G Ee De|Cd r|D D E C|D D E G|A C5 E5 D5e C5e|D5d r|E5 E5 D5 D5|C5 D5e C5e A A|G G G Ee De|Cd r', c: 'C F/C C G C/G F C/G C G/C G/C F/C G C/G F C/G C' },
  pongdang: { t: '퐁당퐁당', by: '홍난파 (1931)', bpm: 120, ts: 4, r: 'C D E E|C E Ge Ae G|C D E E|C E Ge Ae G|Ah G E|Ah G E|D D C D|E G G r|Ak Ae G A|C5 C5 C5 r|Gk Ge E D|Cd r|Dk Ee C E|G G G r|D Ee Fe E D|Cd r', c: 'C C C C F/C F/C G C F C C/G C G/C C G C' },
  sunny: { t: '햇볕은 쨍쨍', by: '홍난파 (1933)', bpm: 120, ts: 4, r: 'Ck Ee Gh|Gh Gh|E F G E|Ch Ch|C5 B C5 A|G A G E|C5 B C5 A|G A G E|A A G G|E E G G|Dk Ce D E|Ch Ch', c: 'C G C C F C F C F/C C G C' },
  moonwalk: { t: '달마중', by: '홍난파 (1931)', bpm: 92, ts: 4, r: 'Gk Ge E D|C C D E|G G G A|Gd r|Ek Ee G G|A A G G|Ek Ee Ge Ee De Ce|Dd r|C5k C5e A G|C D E A|G F E D|Cd r', c: 'C C C C C F/C C G F C/F C/G C' },
  halfmoon: { t: '낮에 나온 반달', by: '홍난파 (1931)', bpm: 150, ts: 3, r: 'Gh C5|E5h D5|C5h A|Gd|Ah C5|Gh E|Ad|Ah r|Gh A|Gh E5|D5 C5 A|Gd|Eh E|Gh C|Dd|Dh r|Eh E|Dh C|Ah A|Gh G|Ah C5|Ah E|Gd|Gh r|Ah A|Gh A|C5h D5|E5h E5|D5h A|Gh D5|C5d|C5h r', c: 'C C F C F C F F C C G C C C G G C G F C F F C C F C C C G G C C' },
  doremi: { t: '도레미파', by: '홍난파 (1931)', bpm: 120, ts: 4, r: 'Ch Dh|Eh Fh|Gh Ah|Bh C5h|D5 C5 D5 E5|D5 C5 B A|G C5 G E|C E Dh|Ek Fe G G|Ae Ge Ae Be C5 A|G C5 G E|D G Ch', c: 'C/G C/F C/F G/C G G/D C C/G C F C G/C' },
  bluebird: { t: '새야 새야 파랑새야', by: '우리나라 전래', bpm: 96, ts: 3, r: 'A D5 A|Ad|A G D|Dd|G D A|Gd|A G D|Dd|A D5 A|Ad|A G D|Dd|G D A|Gd|A G D|Dd', c: 'Dm Dm G Dm G G G Dm Dm Dm G Dm G G G Dm' },
  arirang: { t: '아리랑', by: '우리나라 전래', bpm: 88, ts: 3, r: 'Ck De Ce De|Fk Ge Fe Ge|A Ge Ae Fe De|Ck De Ce De|Fk Ge Fe Ge|Ae Ge Fe De Ce De|Fk Ge F|Fh r|C5h C5|C5 A G|A Ge Ae Fe De|Ck De Ce De|Fk Ge Fe Ge|Ae Ge Fe De Ce De|Fk Ge F|Fh r', c: 'F F F F F F F F F F F F F F F F' },
  // ── 세계 노래
  row: { t: '노를 저어라', by: '미국 전래 (Row, Row, Row Your Boat)', bpm: 150, ts: 3, r: 'Cd|Cd|Ch D|Ed|Eh D|Eh F|Gd|Gd|C5 C5 C5|G G G|E E E|C C C|Gh F|Eh D|Cd|Cd', c: 'C C C C C C C C C C C C G G C C' },
  spider: { t: '거미가 줄을 타고', by: '미국 전래 (The Itsy Bitsy Spider)', bpm: 150, ts: 3, r: 'rh lG3|Ch C|Ch D|Ed|Eh E|Dh C|Dh E|Cd|Cd|Ed|Eh F|Gd|Gd|Fh E|Fh G|Ed|Ed|Cd|Ch D|Ed|Ed|Dh C|Dh E|Cd|Ch lG3|Ch C|Ch D|Ed|Eh E|Dh C|Dh E|Cd', c: '- C C C C G G C C C C C C G G C C C C C C G G C C C C C C G G C' },
  weasel: { t: '깜짝 족제비', by: '영국 전래 (Pop Goes the Weasel)', bpm: 160, ts: 3, r: 'Ch C|Dh D|E G E|Ch lG3|Ch C|Dh D|Ed|Ch lG3|Ch C|Dh D|E G E|Ch r|Ad|Dh F|Ed|Cd', c: 'C G C C C G C C C G C C F G C C' },
  bingo: { t: '농부네 강아지 빙고', by: '미국 전래 (Bingo)', bpm: 120, ts: 4, r: 'rd lG3|C C lG3 lG3|lA3 lA3 lG3 lG3|C C D D|Eh Ch|E E Fh|D D Eh|C C Dh|lB3 lB3 Ch|lB3 lG3 lA3 lB3|Ch Ch', c: '- C F/C C/G C C/F G/C F/G G/C G C' },
  longago: { t: '옛날 옛적에', by: '베일리 (1833)', bpm: 92, ts: 4, r: 'C Ce De E Ee Fe|G Ae Ge Eh|G Fe Ee Dh|F Ee De Ch|C Ce De E Ee Fe|G Ae Ge Eh|G Fe Ee Dh|F Ee De Ch', c: 'C C G G/C C C G G/C' },
  susanna: { t: '오 수재너', by: '포스터 (1848)', bpm: 112, ts: 4, r: 'rd Ce De|E G Gk Ae|G E Ck De|E E D C|Dd Ce De|E G Gk Ae|G E Ck De|E E D D|Cd r|Fh Fh|A Ah A|G G E C|Dd Ce De|E G Gk Ae|G E Ck De|E E D D|Cw', c: '- C C C G C C C/G C F F C G C C C/G C' },
  camptown: { t: '신나는 경마장', by: '포스터 (1850)', bpm: 116, ts: 4, r: 'G G E G|A G Eh|E Dd|E Dd|G G E G|A G Eh|Dk Ee Dh|Cw|C C E G|C5w|A A C5 A|Gw|G G E E|Ge Ge A G E|D Ee Fe E D|Cw', c: 'C C G G C C G C C C F C C C G C' },
  sailor: { t: '신나는 뱃노래', by: '아일랜드 전래 (Drunken Sailor)', bpm: 112, ts: 4, r: 'A Ae Ae A Ae Ae|A D F A|G Ge Ge G Ge Ge|G C E G|A Ae Ae A Ae Ae|A B C5 D5|C5 A G E|Dh Dh', c: 'Dm Dm C C Dm Dm C Dm' },
  amazing: { t: '놀라운 노래', by: '미국 전래 (New Britain, 1835)', bpm: 84, ts: 3, r: 'rh C|Fh Ae Fe|Ah G|Fh D|Ch C|Fh Ae Fe|Ah G|C5d|C5h A|C5h Ae Fe|Ah G|Fh D|Ch C|Fh Ae Fe|Ah G|Fd', c: '- F F Bb F F Dm C C F F Bb F F C F' },
  greensleeves: { t: '푸른 옷소매', by: '영국 전래 (1580)', bpm: 120, ts: 3, r: 'rh A|C5h D5|E5k F5e E5|D5h B|Gk Ae B|C5h A|Ak G#e A|Bh G#|Eh A|C5h D5|E5k F5e E5|D5h B|Gk Ae B|C5k Be A|G#k F#e G#|Ad|Ad', c: '- Am Am G G Am Am E E Am Am G G Am E Am Am' },
  // ── 겨울 노래
  deck: { t: '반짝반짝 겨울 장식', by: '웨일스 전래 (Deck the Halls)', bpm: 116, ts: 4, r: 'Gk Fe E D|C D E C|De Ee Fe De Ek De|C lB3 Ch|Gk Fe E D|C D E C|De Ee Fe De Ek De|C lB3 Ch|Dk Ee F D|Ek Fe G D|Ee F#e G Ae Be C5|B A Gh|Gk Fe E D|C D E C|Ae Ae Ae Ae Gk Fe|E D Ch', c: 'C C G/C G/C C C G/C G/C G C/G C/D D/G C C F/C G/C' },
  wish: { t: '즐거운 겨울 인사', by: '영국 전래 (We Wish You)', bpm: 126, ts: 3, r: 'rh G|C5 C5e D5e C5e Be|A A A|D5 D5e E5e D5e C5e|B G G|E5 E5e F5e E5e D5e|C5 A Ge Ge|A D5 B|C5d', c: '- C F D G C F G C' },
  silent: { t: '고요한 밤', by: '그루버 (1818)', bpm: 84, ts: 3, r: 'Gk Ae G|Ed|Gk Ae G|Ed|D5h D5|Bd|C5h C5|Gd|Ah A|C5k Be A|Gk Ae G|Ed|Ah A|C5k Be A|Gk Ae G|Ed|D5h D5|F5k D5e B|C5d|E5d|C5 G E|Gk Fe D|Cd|Cd', c: 'C C C C G G C C F F C C F F C C G G C C C G C C' },
  // ── 클래식
  spring: { t: '사계 중 봄', by: '비발디 (1725), 쉽게 고침', bpm: 100, ts: 4, r: 'rd C|E E E De Ce|Gd Ge Fe|E E E De Ce|Gd Ge Fe|E Fe Ge F E|Dh Gh|E Fe Ge F E|Dh Ch', c: '- C C C C C/F G C/F G/C' },
  nacht: { t: '작은 밤 음악', by: '모차르트 (1787), 쉽게 고침', bpm: 112, ts: 4, r: 'C re B3e C re B3e|Ce B3e Ce Ee G r|F re De F re De|Fe De B3e De G r|C re B3e C re B3e|Ce B3e Ce Ee G r|Fe De B3e De F Ee De|Ch C r', c: 'C C G G C C G C' },
  fate: { t: '운명 교향곡', by: '베토벤 (1808), 쉽게 고침', bpm: 100, ts: 4, fg: { 62: 2, 63: 3, 65: 4, 67: 5, 68: 5, 60: 1, 59: 1 }, r: 're Ge Ge Ge Ebh|re Fe Fe Fe Dh|re Ge Ge Ge Ebh|re Abe Abe Abe Gh|re Fe Fe Fe Dh|re Ebe Ebe Ebe Ch|re De De De B3h|Cw', c: 'Cm G Cm Cm G Cm G Cm' },
  lullaby: { t: '브람스의 자장가', by: '브람스 (1868)', bpm: 80, ts: 3, r: 'rh Ee Ee|Gh Ee Ee|Gh Ee Ge|C5 Bk Ae|A G De Ee|F D De Ee|Fh De Fe|Be Ae G B|C5h Ce Ce|C5h Ae Fe|Gh Ee Ce|F G A|Gh Ce Ce|C5h Ae Fe|Gh Ee Ce|F E D|Cd', c: '- C C C G G G G C F C G C F C G C' },
  swan: { t: '백조의 호수', by: '차이콥스키 (1876), 쉽게 고침', bpm: 88, ts: 4, r: 'Ah De Ee Fe Ge|Ak Fe Ak Fe|Ak De Fe De Bb3e Fe|Dd r|Ah De Ee Fe Ge|Ak Fe Ak Fe|Ak De Fe De Bb3e Fe|Dw', c: 'Dm Dm Dm Dm Dm Dm Bb Dm' },
  mountain: { t: '산의 임금님 동굴', by: '그리그 (1875), 쉽게 고침', bpm: 96, ts: 4, r: 'De Ee Fe Ge Ae Fe A|G#e Ee G# Ge D#e G|De Ee Fe Ge Ae Fe Ae D5e|C5e Ae Fe Ae C5h|De Ee Fe Ge Ae Fe A|G#e Ee G# Ge D#e G|De Ee Fe Ge A Ae D5e|Dw', c: 'Dm E Dm F Dm E Dm Dm' },
  tell: { t: '윌리엄 텔', by: '로시니 (1829), 쉽게 고침', bpm: 120, ts: 4, r: 'Ce Ce C Ce Ce C|Ce Ce F G A|Ce Ce C Ce Ce F|Ae Ae G E C|Ce Ce C Ce Ce C|Ce Ce F G A|Fe Ae C5 Bbe Ge E|F A Fh', c: 'F F F C F F C F' },
  canon: { t: '캐논', by: '파헬벨 (1680 무렵), 쉽게 고침', bpm: 88, ts: 4, r: 'E5h D5h|C5h Bh|Ah Gh|Ah Bh|C5h Bh|Ah Gh|Fh Eh|Fh Gh|E5 C5 D5 B|C5 A B G|A F G E|F A B D5|C5w', c: 'C/G Am/Em F/C F/G C/G Am/Em F/C F/G C/G Am/Em F/C F/G C' },
  elise: { t: '엘리제를 위하여', by: '베토벤 (1810), 쉽게 고침', bpm: 72, ts: 3, r: 'rh E5e D#5e|E5e D#5e E5e Be D5e C5e|A re Ce Ee Ae|B re Ee G#e Be|C5 re Ee E5e D#5e|E5e D#5e E5e Be D5e C5e|A re Ce Ee Ae|B re Ee C5e Be|Ah r', c: '- - Am E Am - Am E Am' },
  forest: { t: '비밀의 숲', by: '딩동쓱싹 새 노래', bpm: 84, ts: 4, r: 'A B C5 D5|E5h C5h|D5 C5 B A|Bw|A B C5 D5|E5h C5h|D5 C5 B G#|Aw', c: 'Am Am Dm E Am Am E Am' },
  race: { t: '달리기 시합', by: '딩동쓱싹 새 노래', bpm: 92, ts: 4, r: 'Ce De Ee Fe G G|Ae Ge Fe Ee Dh|De Ee Fe Ge A A|Ge Fe Ee De Eh|Ce De Ee Fe G G|Ae Be C5 Ah|Ge Fe Ee De G G|Ce Ee Ge Ee Ch', c: 'C F/G Dm G/C C F C/G C' },
  // ── 두 손 곡
  london2: { t: '런던 다리, 두 손으로', by: '영국 전래 (London Bridge)', bpm: 84, ts: 4, r: 'G A G F|E F Gh|D E Fh|E F Gh|G A G F|E F Gh|Dh Gh|E Cd', l: 'C3w|C3w|G3w|C3w|C3w|C3w|G3w|C3w', c: '- - - - - - - -', split: 1, pos: 'C3' },
  twinkle2: { t: '작은 별, 두 손으로', by: '프랑스 전래 (1761)', bpm: 76, ts: 4, r: 'C C G G|A A Gh|F F E E|D D Ch|G G F F|E E Dh|G G F F|E E Dh|C C G G|A A Gh|F F E E|D D Ch', l: 'C3w|F3h E3h|D3h C3h|G3h C3h|C3h D3h|E3h G3h|C3h D3h|E3h G3h|C3w|F3h E3h|D3h C3h|G3h C3h', c: '- - - - - - - - - - - -', split: 1, pos: 'C3' },
  rainwaltz: { t: '봄비 왈츠, 두 손으로', by: '딩동쓱싹 새 노래', bpm: 88, ts: 3, r: 'E D C|E D C|F E D|Gd|E D C|E D C|D E D|Cd', l: 'C3d|E3d|F3d|G3d|C3d|E3d|G3d|C3d', c: '- - - - - - - -', split: 1, pos: 'C3' }
});
Object.assign(CH, { Em: [4, 7, 11], E: [4, 8, 11], Bb: [10, 14, 17], Cm: [0, 3, 7] });
// 노래책 차례: [난이도 1~5, 갈래]
const BOOK = {
  bunny: '1n', bear: '1n', hcb: '1w', stair: '1n', mary3: '1w', rocket: '1n', rain: '1n', hello: '1n', read1: '1n', read2: '1n', snail: '1n', frog6: '1k', moonrabbit: '1n', train: '1n', largo: '2c', ode6: '2c', lightly: '2w', clair6: '2w', mary: '2w', rhody: '2w', mice: '2w', snowman: '2n', waltz3: '2n', twohand: '2n', elephant: '2n', bassy: '2n', ghost: '2n', duet: '2n', morning: '2c', oldmac: '2w', twinkle: '2w', jingle6: '2x', skip: '3w', thisold: '3w', yankee: '3w', jolly: '3x', london: '3w', pongdang: '3k', moonwalk: '3k', sunny: '3k', frog: '3k', bluebird: '3k', row: '3w', weasel: '3w', clair8: '3w', twinkle8: '3w', ode8: '3c', spring: '3c', surprise: '3c', saints: '3w', jingle8: '3x', scale: '3n', race: '3n', frere: '3w', bingo: '3w', longago: '3w', camptown: '3w', susanna: '3w', doremi: '4k', gohyang: '4k', halfmoon: '4k', arirang: '4k', spider: '4w', starfall: '4n', catwalk: '4n', forest: '4n', chords: '4n', birthday: '4w', amazing: '4w', sailor: '4w', deck: '4x', wish: '4x', silent: '4x', lullaby: '4c', swan: '4c', tell: '4c', canon: '4c', nacht: '4c', fate: '4c', cancan: '4c', london2: '4w', rainwaltz: '4n', catwaltz: '5n', odetwo: '5c', twinkle2: '5w', minuet: '5c', greensleeves: '5w', mountain: '5c', elise: '5c'
};
