'use strict';
// 피아노 레슨 25~48: 13주부터. 노래를 더 많이 배우고, 어플이 듣고 평가해 준다
PIANO.a.push(
  // 13주
  { t: '개구리 합창', ic: 'notes', acts: [['say', '이제부터 네 연주를 귀 기울여 듣고 별을 줄 거야. 준비됐어?', 'ear'], ['echo', CPOS, [[67, 67, 67, 67], [64, 64, 64, 60], [64, 65, 64, 62, 60]], '개굴개굴! 따라 쳐 봐!'], ['song', 'frog6', { v: 'bubble' }]] },
  { t: '로켓 발사', ic: 'star', acts: [['echo', CPOS, [[60, 62, 64, 65, 67], [67, 67, 65, 65]], '하나, 둘, 셋, 발사! 차례로 올라가.'], ['song', 'rocket', { v: 'staff', names: 1, color: 1 }]] },
  // 14주
  { t: '비 오는 날', ic: 'note', acts: [['quiz', 'dir', 4], ['flash', CPOS, [64, 62, 60, 67, 65, 64], '빗방울 음표를 찾아봐!', { names: 1 }], ['song', 'rain', { v: 'staff', names: 1, color: 1 }]] },
  { t: '칙칙폭폭 기차', ic: 'drum', acts: [['beat', 92, ['qqqq', 'qqqq', 'qqh'], '기차처럼 똑같은 빠르기로!'], ['song', 'train', { v: 'staff', names: 1, color: 1, tempo: 1 }]] },
  // 15주
  { t: '달나라 토끼', ic: 'star', acts: [['echo', CPOS, [[67, 64, 62, 64], [60, 64, 67]], '토끼처럼 깡충! 한 칸 건너뛰어 봐.'], ['song', 'moonrabbit', { v: 'staff', names: 1, color: 1 }]] },
  { t: '집으로 가는 길', ic: 'notes', acts: [['say', '긴 소리와 짧은 소리가 같이 나와. 길게, 짧게!', 'longshort'], ['echo', CPOS, [[64, 67, 67], [64, 62, 60]], '천천히, 노을을 보는 것처럼.'], ['song', 'largo', { v: 'bubble' }]] },
  // 16주
  { t: '거위 아줌마', ic: 'notes', acts: [['beat', 76, ['qeeqq', 'qqeeq'], '타 티티 타 타!'], ['song', 'rhody', { v: 'bubble' }]] },
  { t: '친구들과 발표회', ic: 'stage', concert: 1, acts: [['find', CPOS, [67, 60, 65, 62, 64], '손을 풀어 볼까? 이름 듣고 찾기!'], ['pick', ['frog6', 'train', 'moonrabbit'], { v: 'staff', names: 1, color: 1 }]] },
  // 17주
  { t: '세 박자 춤', ic: 'drum', acts: [['say', '쿵 짝짝, 쿵 짝짝! 세 박자는 춤추는 박자야.', 'waltz'], ['beat', 92, ['qqq', 'hq', 'd'], '첫 박을 조금 세게 쳐 봐!', { ts: 3 }], ['song', 'snowman', { v: 'staff', names: 1, color: 1, tempo: 1 }]] },
  { t: '생쥐 세 마리', ic: 'notes', acts: [['echo', CPOS, [[64, 62, 60], [67, 65, 65, 64]], '살금살금 생쥐처럼!'], ['song', 'mice', { v: 'staff', names: 1, color: 1 }]] },
  // 18주
  { t: '코끼리 쿵쿵', ic: 'hand', acts: [['find', LPOS, [60, 55, 57, 53, 59], '왼손으로 낮은 음을 찾아봐!'], ['echo', LPOS, [[60, 55, 60], [57, 59, 60]], '코끼리처럼 묵직하게, 왼손으로!'], ['song', 'elephant', { v: 'bubble' }]] },
  { t: '겨울 할아버지', ic: 'notes', acts: [['echo', [55, 64], [[64, 64, 62, 62], [57, 57, 55, 55, 60]], '오른손에서 왼손으로 이어 쳐 봐!'], ['song', 'jolly', { v: 'bubble' }]] },
  // 19주
  { t: '꼬마 유령', ic: 'note', acts: [['say', '밝은 소리와 어두운 소리가 있어. 들어 보면 마음이 달라져!', 'mood'], ['quiz', 'mood', 4], ['song', 'ghost', { v: 'staff', names: 1, color: 1 }]] },
  { t: '폴짝폴짝 친구야', ic: 'notes', acts: [['find', [59, 67], [59, 60, 62, 59, 67], '도 왼쪽의 시를 찾아봐!'], ['song', 'skip', { v: 'staff', names: 1, color: 1 }]] },
  // 20주
  { t: '양키 두들', ic: 'drum', acts: [['beat', 96, ['qqqq', 'qqh'], '행진하듯이 씩씩하게!'], ['song', 'yankee', { v: 'bubble' }]] },
  { t: '겨울 발표회', ic: 'stage', concert: 1, acts: [['quiz', 'step', 3], ['pick', ['skip', 'snowman', 'jolly'], { v: 'staff', names: 1, color: 1 }]] },
  // 21주
  { t: '할아버지 똑똑똑', ic: 'notes', acts: [['find', [60, 69], [67, 69, 64, 69, 65], '라까지 쭉 뻗어 봐!'], ['echo', [60, 69], [[67, 64, 67], [69, 67, 65, 64, 62]], '똑똑똑, 따라 쳐 봐!'], ['song', 'thisold', { v: 'bubble' }]] },
  { t: '아침의 기분', ic: 'star', acts: [['say', '해가 떠오르는 모습을 음악으로 만들었대. 눈을 감고 들어 봐!', 'waltz'], ['song', 'morning', { v: 'staff', names: 1, color: 1 }]] },
  // 22주
  { t: '높은 도를 만나요', ic: 'keys', acts: [['say', '엄지를 3번 손가락 밑으로 쏙! 그러면 높은 도까지 갈 수 있어.', 'thumb'], ['find', [60, 72], [67, 69, 71, 72, 60], '높은 도까지 올라가 봐!'], ['song', 'scale', { v: 'staff', names: 1, color: 1 }]] },
  { t: '퐁당퐁당', ic: 'notes', acts: [['echo', [60, 72], [[60, 62, 64, 64], [69, 67, 64], [72, 72, 72]], '돌을 던지자! 퐁당!'], ['song', 'pongdang', { v: 'bubble' }]] },
  // 23주
  { t: '세 음이 모이면', ic: 'keys', acts: [['say', '도, 미, 솔을 한꺼번에! 세 음이 모이면 화음이 돼.', 'triad'], ['chord', [59, 69], [[60, 64], [64, 67], [60, 64, 67], [60, 65, 69]], '같이 눌러 봐!'], ['song', 'duet', { v: 'staff', names: 1, color: 1 }]] },
  { t: '노를 저어라', ic: 'notes', acts: [['beat', 120, ['d', 'd', 'hq', 'd'], '배가 흔들흔들, 세 박자야.', { ts: 3 }], ['song', 'row', { v: 'bubble' }]] },
  // 24주
  { t: '내 노래 또 만들기', ic: 'pen', acts: [['say', '오늘은 네가 작곡가야! 음을 골라서 노래를 만들어 봐.', 'compose'], ['compose', [60, 69], 8], ['free', [60, 72], 'F', '이번엔 반주가 달라졌어. 마음대로 쳐 봐!']] },
  { t: '졸업 발표회', ic: 'stage', concert: 1, acts: [['quiz', 'dir', 3], ['pick', ['thisold', 'pongdang', 'yankee'], { v: 'bubble' }], ['pick', ['morning', 'ghost', 'mice'], { v: 'staff', names: 1, color: 1 }]] }
);
PIANO.b.push(
  // 13주
  { t: '듣고 별 주기', ic: 'star', acts: [['say', '노래를 혼자 치면 음, 박자, 이어 치기를 듣고 별을 줄게!', 'ear'], ['echo', CPOS, [[64, 64, 64, 62, 60], [67, 67, 65]], '비발디의 봄이야. 새가 지저귀는 것처럼!'], ['song', 'spring', { v: 'staff', names: 1, tempo: 1 }]] },
  { t: '달리기 시합', ic: 'drum', acts: [['beat', 84, ['eeeeqq', 'eeeeh', 'eeeeqq'], '티티티티 타 타!'], ['echo', [60, 69], [[60, 62, 64, 65, 67], [69, 67, 65, 64, 62]], '손가락이 달리기를 해!'], ['song', 'race', { v: 'staff', names: 1, tempo: 1 }]] },
  // 14주
  { t: '퐁당퐁당', ic: 'notes', acts: [['echo', [60, 72], [[67, 69, 67], [69, 69, 67, 69, 72]], '홍난파 선생님이 만든 우리 동요야.'], ['song', 'pongdang', { v: 'staff', names: 1, tempo: 1 }]] },
  { t: '달마중', ic: 'star', acts: [['say', '점이 붙은 음표는 절반만큼 더 길게. 타아, 티!', 'dot'], ['beat', 76, ['keqq', 'qqqq', 'keqq'], '타아, 티, 타, 타!'], ['song', 'moonwalk', { v: 'staff', names: 1, tempo: 1 }]] },
  // 15주
  { t: '햇볕은 쨍쨍', ic: 'notes', acts: [['echo', [60, 72], [[72, 71, 72, 69], [67, 69, 67, 64]], '높은 도에서 내려오는 부분이야.'], ['song', 'sunny', { v: 'staff', names: 1, tempo: 1 }]] },
  { t: '개구리 노래', ic: 'notes', acts: [['flash', [60, 72], [67, 64, 62, 72, 69, 65], '이름 없이 읽어 보자!'], ['song', 'frog', { v: 'staff', names: 1 }]] },
  // 16주
  { t: '새야 새야 파랑새야', ic: 'note', acts: [['say', '우리나라 옛 노래는 음을 몇 개만 써도 마음이 전해져.', 'mood'], ['find', [60, 76], [62, 67, 69, 74, 62], '레, 솔, 라만 있으면 돼!'], ['song', 'bluebird', { v: 'staff', names: 1 }]] },
  { t: '우리 노래 발표회', ic: 'stage', concert: 1, acts: [['quiz', 'step', 4], ['pick', ['pongdang', 'sunny', 'moonwalk'], { v: 'staff', names: 1, tempo: 1 }]] },
  // 17주
  { t: '노를 저어라', ic: 'notes', acts: [['beat', 132, ['d', 'hq', 'hq', 'd'], '배가 흔들리듯이, 하나 둘 셋!', { ts: 3 }], ['song', 'row', { v: 'staff', names: 1, tempo: 1 }]] },
  { t: '깜짝 족제비', ic: 'notes', acts: [['song', 'weasel', { v: 'staff', names: 1 }], ['song', 'spider', { v: 'staff', names: 1 }]] },
  // 18주
  { t: '한 박 먼저, 오 수재너', ic: 'note', acts: [['say', '쉼표로 시작하는 노래도 있어. 쉬었다가 가볍게 들어가!', 'rest'], ['beat', 92, ['hree', 'qqke', 'qqke'], '쉬고, 쉬고, 티티!'], ['song', 'susanna', { v: 'staff', names: 1, tempo: 1 }]] },
  { t: '옛날 옛적에', ic: 'notes', acts: [['echo', [60, 69], [[60, 60, 62, 64, 64, 65, 67], [69, 67, 64]], '이야기를 들려주듯이 쳐 봐.'], ['song', 'longago', { v: 'staff', names: 1, tempo: 1 }]] },
  // 19주
  { t: '백조의 호수', ic: 'star', acts: [['say', '밝은 소리는 장조, 어두운 소리는 단조라고 해.', 'mood'], ['quiz', 'mood', 4], ['song', 'swan', { v: 'staff', names: 1 }]] },
  { t: '푸른 옷소매', ic: 'notes', acts: [['find', [64, 77], [69, 72, 76, 77, 68], '더 높은 미와 파, 솔 샵까지!'], ['song', 'greensleeves', { v: 'staff', names: 1 }]] },
  // 20주
  { t: '고향의 봄', ic: 'notes', acts: [['echo', [60, 76], [[67, 67, 64, 65, 67], [69, 69, 67], [67, 72, 76, 74, 72, 74]], '꽃이 핀 마을을 떠올려 봐.'], ['song', 'gohyang', { v: 'staff', names: 1, tempo: 1 }]] },
  { t: '봄 발표회', ic: 'stage', concert: 1, acts: [['quiz', 'step', 4], ['pick', ['gohyang', 'swan', 'susanna'], { v: 'staff', names: 1 }]] },
  // 21주
  { t: '윌리엄 텔 행진', ic: 'drum', acts: [['beat', 104, ['eeqeeq', 'eeqqq'], '말발굽처럼! 티티 타!'], ['find', [60, 72], [65, 70, 69, 70, 72], '시 플랫을 찾아봐!'], ['song', 'tell', { v: 'staff', names: 1, tempo: 1 }]] },
  { t: '아리랑', ic: 'notes', acts: [['say', '우리나라 사람이라면 누구나 아는 노래야. 세 박자로 물결치듯이!', 'waltz'], ['echo', [60, 72], [[60, 62, 60, 62, 65], [67, 65, 67, 69]], '부드럽게 이어서 쳐 봐.'], ['song', 'arirang', { v: 'staff', names: 1, tempo: 1 }]] },
  // 22주
  { t: '운명이 문을 두드려', ic: 'drum', acts: [['say', '플랫은 바로 왼쪽 까만 건반! 미 플랫과 라 플랫이 나와.', 'sharp'], ['echo', [59, 68], [[67, 67, 67, 63], [65, 65, 65, 62]], '빠바바 밤! 세게 쳐 봐.'], ['song', 'fate', { v: 'staff', names: 1 }]] },
  { t: '브람스의 자장가', ic: 'star', acts: [['echo', [60, 72], [[64, 64, 67], [64, 67, 72, 71, 69, 69, 67]], '아기가 깨지 않게 살살!'], ['song', 'lullaby', { v: 'staff', names: 1, tempo: 1 }]] },
  // 23주
  { t: '두 손으로 런던 다리', ic: 'hand', acts: [['say', '왼손은 길게 누르고, 오른손은 노래를 불러. 천천히 해도 괜찮아!', 'both'], ['song', 'rainwaltz', { v: 'staff', names: 1 }], ['song', 'london2', { v: 'staff', names: 1 }]] },
  { t: '두 손으로 작은 별', ic: 'hand', acts: [['echo', [48, 55], [[48, 53, 52], [50, 48, 55, 48]], '왼손 먼저 연습해 보자!'], ['song', 'twinkle2', { v: 'staff', names: 1 }]] },
  // 24주
  { t: '엘리제를 위하여', ic: 'notes', acts: [['echo', [60, 76], [[76, 75, 76, 75, 76], [71, 74, 72, 69]], '미와 미 플랫이 번갈아 나와!'], ['song', 'elise', { v: 'staff', names: 1 }], ['song', 'canon', { v: 'staff', names: 1, tempo: 1 }]] },
  { t: '졸업 콘서트', ic: 'stage', concert: 1, acts: [['compose', [60, 72], 8], ['pick', ['elise', 'gohyang', 'arirang'], { v: 'staff', names: 1 }], ['pick', ['canon', 'twinkle2', 'greensleeves'], { v: 'staff', names: 1 }]] }
);
