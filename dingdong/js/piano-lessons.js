'use strict';
// 피아노 레슨 24개씩. 활동 종류: say 이야기, find 건반 찾기, echo 따라 치기, beat 박자, song 노래, quiz 귀로 맞히기, flash 악보 보고 치기, finger 손가락 번호, free 마음대로, chord 화음, compose 노래 만들기, pick 발표회 곡 고르기
// 건반 범위는 [낮은 음, 높은 음]. o.v: 'bubble' 그림 악보, 'staff' 오선, o.names: 음이름 보이기, o.tempo: 반주와 함께 한 번 더
const CPOS = [60, 67], MPOS = [53, 67], LPOS = [53, 60];
const PIANO = {
  a: [
    // 1주
    { t: '건반이랑 인사해요', ic: 'keys', acts: [['say', '안녕! 난 딩동이야. 오늘부터 같이 피아노를 쳐 보자!', 'hello'], ['free', [48, 72], 'C', '아무 건반이나 콕콕 눌러 봐! 어떤 소리가 나는지 들어 보자.'], ['say', '왼쪽으로 가면 소리가 낮아지고, 오른쪽으로 가면 소리가 높아져!', 'lowhigh'], ['quiz', 'highlow', 5]] },
    { t: '손가락 번호와 까만 건반 둘', ic: 'hand', acts: [['say', '손가락마다 번호가 있어. 엄지가 1번, 새끼손가락이 5번이야!', 'hands'], ['finger', 'R', 5], ['say', '까만 건반을 잘 봐! 두 개 모인 곳이 있고, 세 개 모인 곳이 있어.', 'groups'], ['find', [60, 71], [61, 63, 63, 61], '두 개 모인 까만 건반을 눌러 봐!', { group: 2 }], ['song', 'bunny', { v: 'bubble' }]] },
    // 2주
    { t: '까만 건반 셋', ic: 'keys', acts: [['find', [60, 71], [66, 68, 70, 68], '이번엔 세 개 모인 까만 건반이야!', { group: 3 }], ['echo', [65, 71], [[66, 68], [70, 68], [66, 68, 70]], '딩동이가 친 걸 그대로 따라 쳐 봐!'], ['song', 'bear', { v: 'bubble' }], ['free', [60, 71], 'Gb', '까만 건반으로 마음대로 쳐 봐. 뭘 쳐도 예쁜 노래가 돼!', { black: 1 }]] },
    { t: '쿵쿵, 박자를 타요', ic: 'drum', acts: [['say', '심장처럼 쿵, 쿵, 똑같이 가는 걸 박자라고 해.', 'heart'], ['beat', 76, ['qqqq', 'qqqq'], '북을 쿵쿵 같이 쳐 보자!'], ['say', '짧은 소리는 타, 길게 가는 소리는 타아!', 'longshort'], ['beat', 76, ['qqh', 'hqq'], '타, 타, 타아!'], ['quiz', 'long', 4]] },
    // 3주
    { t: '도를 찾아라!', ic: 'note', acts: [['say', '까만 건반 두 개의 바로 왼쪽 아래! 거기가 도야.', 'findC'], ['find', [60, 71], [60, 60], '도를 찾아서 눌러 봐!', { label: 'do' }], ['say', '도 옆에는 레, 레 옆에는 미가 살아.', 'cde'], ['find', [60, 67], [60, 62, 64, 62, 60, 64], '이름을 듣고 찾아봐!'], ['echo', [60, 64], [[60, 62], [64, 62], [60, 62, 64]], '잘 듣고 따라 쳐 봐!']] },
    { t: '첫 노래, 따끈따끈 빵', ic: 'notes', acts: [['echo', [60, 64], [[64, 62, 60], [60, 62, 64], [64, 62, 60]], '미, 레, 도! 내려가는 소리야.'], ['song', 'hcb', { v: 'bubble' }], ['beat', 80, ['qqh', 'qqqq'], '노래의 박자를 북으로 쳐 보자!'], ['song', 'hcb', { v: 'bubble', again: 1 }]] },
    // 4주
    { t: '길게, 짧게', ic: 'drum', acts: [['say', '동그라미 꼬리가 길면, 소리도 길게 눌러 줘!', 'longshort'], ['beat', 76, ['hh', 'qqh', 'w'], '꼬리 길이를 보고 쳐 봐!'], ['song', 'stair', { v: 'bubble' }], ['quiz', 'long', 4]] },
    { t: '아기 양과 작은 발표회', ic: 'stage', concert: 1, acts: [['echo', [60, 64], [[64, 62, 60, 62], [64, 64, 64]], '노래의 첫 부분이야. 따라 쳐 봐!'], ['song', 'mary3', { v: 'bubble' }], ['pick', ['mary3', 'hcb', 'stair'], { v: 'bubble' }]] },
    // 5주
    { t: '파랑 솔을 만나요', ic: 'note', acts: [['say', '새 친구가 왔어! 미 옆에 파, 파 옆에 솔이야.', 'fg'], ['find', CPOS, [65, 67, 65, 64, 67], '파와 솔을 찾아봐!'], ['echo', CPOS, [[64, 65, 67], [67, 65, 64], [60, 67]], '다섯 손가락을 도레미파솔에 올리고 따라 쳐 봐!'], ['song', 'hello', { v: 'bubble' }]] },
    { t: '나풀나풀 나비', ic: 'notes', acts: [['echo', CPOS, [[67, 64, 64], [65, 62, 62], [60, 62, 64, 65, 67]], '나비처럼 가볍게 따라 쳐 봐!'], ['song', 'lightly', { v: 'bubble' }], ['free', CPOS, 'C', '나비가 날아다니는 소리를 만들어 봐!']] },
    // 6주
    { t: '기쁨의 노래', ic: 'notes', acts: [['quiz', 'dir', 5], ['echo', CPOS, [[64, 64, 65, 67], [67, 65, 64, 62]], '베토벤 할아버지가 만든 노래야!'], ['song', 'ode6', { v: 'bubble', tempo: 1 }]] },
    { t: '올라가요, 내려가요', ic: 'notes', acts: [['say', '그림이 위로 가면 오른쪽 건반으로, 아래로 가면 왼쪽 건반으로!', 'updown'], ['quiz', 'dir', 4], ['song', 'clair6', { v: 'bubble' }], ['find', CPOS, [67, 60, 64, 62, 65], '이름 듣고 빨리 찾기!']] },
    // 7주
    { t: '왼손도 안녕', ic: 'hand', acts: [['say', '왼손도 엄지가 1번이야. 두 손 엄지가 서로 마주 보지?', 'lefthand'], ['finger', 'L', 4], ['say', '왼손 엄지를 도에 올려 봐. 도, 시, 라, 내려가는 계단이야.', 'cba'], ['find', [55, 60], [60, 59, 57, 59, 60], '왼손으로 눌러 봐!'], ['echo', [55, 60], [[60, 59], [57, 59, 60], [60, 59, 57]], '왼손으로 따라 쳐 봐!']] },
    { t: '달팽이 산책', ic: 'notes', acts: [['echo', [55, 60], [[60, 59, 57], [57, 59, 60]], '달팽이처럼 천천히, 왼손으로!'], ['song', 'snail', { v: 'bubble' }], ['song', 'twohand', { v: 'bubble' }]] },
    // 8주
    { t: '낮은 솔까지', ic: 'note', acts: [['say', '라 왼쪽에 낮은 솔이 있어. 왼손 4번 손가락으로 눌러 봐!', 'lowg'], ['find', [55, 64], [55, 57, 60, 55, 64, 59], '왼손이랑 오른손으로 찾아봐!'], ['beat', 88, ['qqqq', 'qqh', 'qqh'], '농장 노래 박자야!'], ['echo', [55, 64], [[60, 60, 60, 55], [57, 57, 55]], '두 손으로 따라 쳐 봐!']] },
    { t: '농장 아저씨와 발표회', ic: 'stage', concert: 1, acts: [['song', 'oldmac', { v: 'bubble' }], ['pick', ['oldmac', 'lightly', 'ode6'], { v: 'bubble' }]] },
    // 9주
    { t: '오선에 사는 음표', ic: 'clef', acts: [['say', '음표들은 다섯 줄 집에 살아. 줄에도 살고, 칸에도 살아!', 'staff'], ['say', '도는 작은 줄 하나를 모자처럼 걸치고, 솔은 둘째 줄에 살아.', 'landmark'], ['flash', CPOS, [60, 67, 60, 67, 67, 60], '도일까, 솔일까?', { names: 1 }], ['quiz', 'line', 4]] },
    { t: '악보 보고 도레미', ic: 'clef', acts: [['flash', CPOS, [60, 62, 64, 62, 64, 60], '음표가 사는 자리를 보고 눌러 봐!', { names: 1 }], ['song', 'read1', { v: 'staff', names: 1, color: 1 }], ['song', 'hcb', { v: 'staff', names: 1, color: 1 }]] },
    // 10주
    { t: '개구리처럼 점프', ic: 'clef', acts: [['flash', CPOS, [64, 65, 67, 62, 67, 65], '파랑 솔도 악보에서 찾아봐!', { names: 1 }], ['echo', CPOS, [[60, 64, 67], [67, 64, 60]], '한 칸씩 건너뛰어! 개구리 점프!'], ['song', 'read2', { v: 'staff', names: 1, color: 1 }]] },
    { t: '작은 별', ic: 'star', acts: [['say', '솔 오른쪽에 라가 있어. 5번 손가락을 쭉 뻗어 봐!', 'a4'], ['find', [60, 69], [69, 67, 69, 60], '라를 찾아봐!'], ['song', 'twinkle', { v: 'staff', names: 1, color: 1, tempo: 1 }]] },
    // 11주
    { t: '둘이 함께 딩동', ic: 'keys', acts: [['say', '두 건반을 한꺼번에 누르면 종소리가 나! 딩동!', 'duo'], ['chord', CPOS, [[60, 64], [62, 65], [64, 67], [60, 64]], '두 개를 같이 눌러 봐!'], ['song', 'duet', { v: 'bubble' }]] },
    { t: '징글벨', ic: 'notes', acts: [['echo', CPOS, [[64, 64, 64], [64, 67, 60, 62, 64]], '딸랑딸랑 징글벨!'], ['song', 'jingle6', { v: 'staff', names: 1, color: 1, tempo: 1 }]] },
    // 12주
    { t: '내 노래 만들기', ic: 'pen', acts: [['say', '오늘은 네가 작곡가야! 음을 골라서 노래를 만들어 봐.', 'compose'], ['compose', CPOS, 8], ['free', [55, 67], 'C', '만든 노래를 이어서 마음대로 쳐 봐!']] },
    { t: '큰 발표회', ic: 'stage', concert: 1, acts: [['quiz', 'dir', 3], ['pick', ['twinkle', 'jingle6', 'ode6'], { v: 'staff', names: 1, color: 1, tempo: 1 }], ['pick', ['lightly', 'oldmac', 'mary3'], { v: 'bubble' }]] }
  ],
  b: [
    // 1주
    { t: '건반 지도와 손가락 번호', ic: 'keys', acts: [['say', '안녕! 난 딩동이야. 먼저 건반 지도를 외워 볼까?', 'groups'], ['finger', 'R', 4], ['say', '까만 건반 두 개의 왼쪽이 도! 여기서부터 도레미파솔이 이어져.', 'findC'], ['find', [60, 71], [60, 62, 64, 65, 67], '도부터 차례로 찾아봐!'], ['find', [60, 71], [64, 60, 67, 62, 65], '이제 섞어서! 이름을 듣고 찾아봐.', { label: 'do' }]] },
    { t: '도레미와 첫 노래', ic: 'notes', acts: [['echo', [60, 64], [[64, 62, 60], [60, 60, 62, 62], [64, 62, 60]], '오른손 1, 2, 3번을 도레미에 올리고 따라 쳐 봐!'], ['beat', 84, ['qqh', 'qqqq', 'qqh'], '까만 음표는 한 박, 하얀 음표는 두 박이야!'], ['song', 'hcb', { v: 'bubble' }], ['song', 'hcb', { v: 'staff', names: 1, tempo: 1 }]] },
    // 2주
    { t: '오선과 높은음자리표', ic: 'clef', acts: [['say', '악보는 다섯 줄이야. 음표는 줄 위에도, 칸 안에도 앉아.', 'staff'], ['say', '기준이 되는 음 두 개! 도는 아래 짧은 줄, 솔은 둘째 줄이야.', 'landmark'], ['flash', CPOS, [60, 67, 67, 60, 67, 60], '도일까, 솔일까?'], ['quiz', 'line', 4], ['flash', CPOS, [62, 64, 60, 62, 64], '도 바로 위가 레, 그 위가 미!', { names: 1 }]] },
    { t: '아기 양', ic: 'notes', acts: [['flash', CPOS, [64, 62, 60, 64, 67], '악보를 읽고 눌러 봐!'], ['echo', CPOS, [[64, 62, 60, 62], [64, 67, 67]], '노래의 두 부분이야.'], ['song', 'mary', { v: 'staff', names: 1, tempo: 1 }]] },
    // 3주
    { t: '파솔까지 다섯 손가락', ic: 'hand', acts: [['say', '손을 동그랗게, 달걀을 쥔 것처럼! 손가락 끝으로 눌러.', 'curve'], ['echo', CPOS, [[60, 62, 64, 65, 67], [67, 65, 64, 62, 60], [60, 64, 67]], '다섯 손가락을 차례로!'], ['flash', CPOS, [65, 67, 64, 65, 62, 67], '파는 첫째 칸, 솔은 둘째 줄!'], ['song', 'lightly', { v: 'staff', names: 1 }]] },
    { t: '기쁨의 노래', ic: 'notes', acts: [['quiz', 'step', 5], ['echo', CPOS, [[64, 64, 65, 67], [67, 65, 64, 62], [60, 60, 62, 64]], '베토벤이 귀가 잘 안 들릴 때 만든 노래야.'], ['song', 'ode6', { v: 'staff', names: 1, tempo: 1 }]] },
    // 4주
    { t: '세 박자 왈츠', ic: 'drum', acts: [['say', '쿵 짝짝, 쿵 짝짝! 세 박자는 춤추는 박자야.', 'waltz'], ['beat', 96, ['qqq', 'hq', 'd'], '첫 박을 조금 세게 쳐 봐!', { ts: 3 }], ['song', 'waltz3', { v: 'staff', names: 1, tempo: 1 }]] },
    { t: '달빛 아래서와 작은 발표회', ic: 'stage', concert: 1, acts: [['flash', CPOS, [60, 64, 62, 67, 65, 60], '이제 이름 없이 읽어 보자!'], ['song', 'clair6', { v: 'staff', tempo: 1 }], ['pick', ['clair6', 'ode6', 'mary'], { v: 'staff', tempo: 1 }]] },
    // 5주
    { t: '왼손과 낮은음자리표', ic: 'clef', acts: [['say', '왼손 악보에는 낮은음자리표가 붙어. 가운데 도는 위쪽 짧은 줄이야.', 'bass'], ['finger', 'L', 4], ['find', LPOS, [60, 59, 57, 55, 53], '왼손 엄지를 도에 놓고, 한 음씩 내려가 봐!'], ['flash', LPOS, [60, 59, 57, 59, 60], '낮은음자리표를 읽어 봐!', { clef: 'L', names: 1 }]] },
    { t: '큰 곰의 걸음', ic: 'notes', acts: [['flash', LPOS, [55, 53, 57, 55, 60, 53], '낮은 솔과 파까지!', { clef: 'L' }], ['echo', LPOS, [[60, 59, 57, 55], [53, 55]], '곰처럼 묵직하게 따라 쳐 봐!'], ['song', 'bassy', { v: 'staff', names: 1, tempo: 1 }]] },
    // 6주
    { t: '런던 다리', ic: 'notes', acts: [['say', '솔 옆에 라! 5번 손가락을 살짝 뻗으면 닿아.', 'a4'], ['find', [60, 69], [69, 67, 69, 65, 69], '라를 찾아봐!'], ['song', 'london', { v: 'staff', names: 1, tempo: 1 }]] },
    { t: '두 손이 이어 부르기', ic: 'hand', acts: [['echo', [55, 64], [[60, 60, 60, 55], [57, 57, 55], [64, 64, 62, 62, 60]], '오른손에서 왼손으로 이어 쳐 봐!'], ['song', 'oldmac', { v: 'staff', names: 1, tempo: 1 }], ['song', 'clair8', { v: 'staff', names: 1 }]] },
    // 7주
    { t: '티티, 반 박 음표', ic: 'drum', acts: [['say', '음표 두 개가 손을 잡으면 티티! 한 박을 둘로 나눠.', 'eighth'], ['beat', 76, ['eeq', 'eeeeqq', 'qeeh'], '티티 타!'], ['echo', [60, 69], [[67, 69, 67, 65, 64, 60]], '빠르게 굴러가는 부분이야.'], ['song', 'frere', { v: 'staff', names: 1 }]] },
    { t: '점 하나의 마법', ic: 'notes', acts: [['say', '음표 옆에 점이 붙으면 절반만큼 더 길어져. 타아, 티!', 'dot'], ['beat', 72, ['keh', 'keqq'], '타아, 티!'], ['song', 'ode8', { v: 'staff', names: 1, tempo: 1 }], ['song', 'jingle8', { v: 'staff', tempo: 1 }]] },
    // 8주
    { t: '쉿! 쉼표', ic: 'note', acts: [['say', '쉼표는 소리를 쉬는 자리야. 쉬는 것도 음악이야!', 'rest'], ['beat', 88, ['qqqr', 'qrqr'], '쉼표에서는 손을 번쩍!'], ['song', 'surprise', { v: 'staff', names: 1, tempo: 1 }]] },
    { t: '행진과 발표회', ic: 'stage', concert: 1, acts: [['song', 'saints', { v: 'staff', tempo: 1 }], ['pick', ['saints', 'jingle8', 'surprise'], { v: 'staff', tempo: 1 }]] },
    // 9주
    { t: '도에서 높은 도까지', ic: 'keys', acts: [['say', '엄지를 3번 손가락 밑으로 쏙! 그러면 높은 도까지 갈 수 있어.', 'thumb'], ['find', [60, 72], [69, 71, 72, 71, 69], '라, 시, 높은 도를 찾아봐!'], ['song', 'scale', { v: 'staff', names: 1, tempo: 1 }], ['flash', [60, 72], [69, 72, 71, 67, 72, 69], '높은 음도 읽어 보자!']] },
    { t: '신나는 캉캉', ic: 'notes', acts: [['flash', [60, 72], [72, 71, 69, 67, 65, 64], '미끄럼틀처럼 내려가!', { names: 1 }], ['song', 'twinkle8', { v: 'staff', tempo: 1 }], ['song', 'cancan', { v: 'staff', names: 1 }]] },
    // 10주
    { t: '샵과 플랫', ic: 'note', acts: [['say', '샵은 바로 오른쪽 까만 건반, 플랫은 바로 왼쪽 까만 건반이야!', 'sharp'], ['find', [60, 72], [66, 70, 66, 70], '파 샵과 시 플랫을 찾아봐!'], ['song', 'starfall', { v: 'staff', names: 1 }], ['song', 'catwalk', { v: 'staff', names: 1 }]] },
    { t: '미뉴에트', ic: 'notes', acts: [['say', '옛날 궁전에서 추던 춤곡이야. 손을 높은 솔 자리로 옮겨 봐!', 'gpos'], ['flash', [66, 79], [67, 74, 71, 76, 79], '더 높은 음들이야!', { names: 1 }], ['song', 'minuet', { v: 'staff', names: 1 }]] },
    // 11주
    { t: '화음 세 친구', ic: 'keys', acts: [['say', '도, 미, 솔을 한꺼번에! 세 음이 모이면 화음이 돼.', 'triad'], ['chord', [59, 69], [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67]], '세 음을 같이 눌러 봐!'], ['song', 'chords', { v: 'staff', names: 1 }], ['quiz', 'mood', 4]] },
    { t: '두 손을 동시에', ic: 'hand', acts: [['say', '왼손은 길게 누르고, 오른손은 노래를 불러. 천천히 해도 괜찮아!', 'both'], ['echo', [48, 55], [[48, 55], [55, 48]], '왼손 5번은 낮은 도, 1번은 낮은 솔!'], ['song', 'odetwo', { v: 'staff', names: 1 }], ['song', 'catwaltz', { v: 'staff', names: 1 }]] },
    // 12주
    { t: '생일 축하 노래와 작곡', ic: 'pen', acts: [['song', 'birthday', { v: 'staff', names: 1 }], ['say', '이번엔 네가 작곡가야! 여덟 음으로 노래를 만들어 봐.', 'compose'], ['compose', [60, 72], 8]] },
    { t: '졸업 발표회', ic: 'stage', concert: 1, acts: [['quiz', 'step', 4], ['pick', ['minuet', 'odetwo', 'cancan'], { v: 'staff', names: 1 }], ['pick', ['saints', 'twinkle8', 'birthday'], { v: 'staff', names: 1, tempo: 1 }]] }
  ]
};
