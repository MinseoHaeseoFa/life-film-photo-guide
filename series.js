/* 인생이라는 필름 — 인스타 사진가 2인의 시리즈 (2026-12-12 추가)
   원문 게시물의 번호와 이름을 그대로 옮기고, 항목마다 이 앱의 카드 하나에 연결했습니다.
   state 값
     'kept'   : 같은 기법 카드가 이미 있어 그 카드로 잇습니다(새 카드를 만들지 않음)
     'merged' : 이미 있던 카드에 이 게시물의 설명을 보강했습니다
     'new'    : 이번에 새로 만든 카드입니다
   두 시리즈의 항목은 20 + 16 = 36가지이고, 카드는 17장 늘었습니다
   (실루엣은 두 게시물에 같은 기법으로 나와 한 카드가 두 항목을 받습니다). */

const SERIES = [
  {
    id: 'elan20',
    by: '@elanvital7 · 박성욱',
    short: '구도·빛 20',
    tag: '구도·빛',
    name: '스마트폰 사진 잘 찍는 법 — 구도와 빛 20가지',
    note: '같은 장소, 같은 스마트폰인데도 어디에 서서 빛을 어떻게 받느냐에 따라 사진이 완전히 달라집니다.',
    url: 'https://www.instagram.com/p/DfzggHxoyAu/',
    items: [
      { no: '01', name: '삼분할', hint: '격자선이 만나는 곳에 두기', card: 'thirds-basic', state: 'new' },
      { no: '02', name: '프레임', hint: '나뭇가지로 테두리 만들기', card: 'frame-in-frame', state: 'kept' },
      { no: '03', name: '반영', hint: '물에 비친 모습까지 한 장에', card: 'symmetry-reflection', state: 'kept' },
      { no: '04', name: '실루엣', hint: '밝은 하늘 앞 대상을 어둡게', card: 'silhouette-sky', state: 'new' },
      { no: '05', name: '선', hint: '길·물가·난간처럼 이어지는 선', card: 'leading-lines', state: 'kept' },
      { no: '06', name: '소실점', hint: '터널·복도·다리 아래 깊이감', card: 'vanishing-point', state: 'new' },
      { no: '07', name: '패턴', hint: '같은 모양이 이어지는 리듬감', card: 'repetition-pattern', state: 'kept' },
      { no: '08', name: '패턴 깨기', hint: '반복 속 하나에 시선 집중', card: 'pattern-break', state: 'new' },
      { no: '09', name: '아웃포커스', hint: '가까이 다가가 배경 흐리게', card: 'background-blur', state: 'new' },
      { no: '10', name: '팬포커스', hint: '거리를 두고 앞뒤 모두 선명하게', card: 'deep-focus', state: 'new' },
      { no: '11', name: '근경·중경·원경', hint: '발밑 풍경 과감하게 넣기', card: 'foreground-depth', state: 'merged' },
      { no: '12', name: '보케', hint: '가까운 곳에 초점 고정 후 조명 찍기', card: 'bokeh-lights', state: 'new' },
      { no: '13', name: '역광', hint: '해를 마주 보고 즐겨 찍기', card: 'backlight-rim', state: 'kept' },
      { no: '14', name: '빛줄기', hint: '강한 해는 나무 뒤에 가리고', card: 'sun-ray', state: 'new' },
      { no: '15', name: '플레어', hint: '해를 화면 안에 넣어 번지는 빛 장식', card: 'lens-flare', state: 'new' },
      { no: '16', name: '그림자', hint: '그림자가 주인공이 되는 사진', card: 'shadow-self', state: 'kept' },
      { no: '17', name: '매직아워', hint: '해 진 뒤 20~30분', card: 'magic-hour-30', state: 'merged' },
      { no: '18', name: '일몰', hint: '일몰 시간 미리 검색해 주황빛 하늘', card: 'sunset-wb', state: 'merged' },
      { no: '19', name: '야경', hint: '조명과 물에 비친 불빛 함께 담기', card: 'night-water-lights', state: 'new' },
      { no: '20', name: '색', hint: '색이 가득한 곳은 일단 찍기', card: 'color-field', state: 'new' }
    ]
  },
  {
    id: 'dating16',
    by: '@zzingoon_photo · 찐군',
    short: '데이트 16',
    tag: '데이트',
    name: '데이트 사진 구도 가이드 — 바로 써보는 16가지',
    note: '카페에서는 창가 옆모습, 산책길에서는 걷다가 뒤돌아보는 순간, 바닷가에서는 풍경 속 작은 모습까지. 16가지를 다 외우지 말고 오늘 마음에 드는 2~3개만 골라 찍어 보세요.',
    url: 'https://www.instagram.com/p/DgHdaa4IE16/',
    items: [
      { no: '01', name: '눈을 위쪽 삼분할에', hint: '얼굴을 중앙에 두지 않기', card: 'eye-thirds', state: 'kept' },
      { no: '02', name: '창가 옆모습', hint: '창가에 앉아 45도 옆얼굴', card: 'window-profile', state: 'new' },
      { no: '03', name: '전신과 위아래 여백', hint: '머리 위와 발밑을 비워 두기', card: 'full-body-margin', state: 'new' },
      { no: '04', name: '나무길 중앙 배치', hint: '길이 이어지는 곳은 가운데로', card: 'center-symmetric', state: 'kept' },
      { no: '05', name: '허리 높이 전신', hint: '눈높이에서 내려 찍지 않기', card: 'waist-height', state: 'new' },
      { no: '06', name: '살짝 내려다보기', hint: '한 뼘 높은 각도로 부드럽게', card: 'slight-high', state: 'new' },
      { no: '07', name: '걷는 쪽에 여백', hint: '걸어가는 방향을 비워 두기', card: 'space', state: 'merged' },
      { no: '08', name: '뒤돌아보는 순간', hint: '걷다가 고개만 돌릴 때', card: 'look-back', state: 'new' },
      { no: '09', name: '앉은 삼각형 구도', hint: '팔과 무릎으로 삼각형 만들기', card: 'seated-pose', state: 'merged' },
      { no: '10', name: '잎사귀를 전경에', hint: '앞쪽 잎을 흐리게 두고 담기', card: 'foreground-depth', state: 'kept' },
      { no: '11', name: '문틀 속 인물', hint: '문·창 안쪽에 사람 두기', card: 'frame-in-frame', state: 'kept' },
      { no: '12', name: '계단의 대각선', hint: '계단을 비껴 담아 리듬 만들기', card: 'stairs-angle', state: 'kept' },
      { no: '13', name: '풍경 속 작은 인물', hint: '사람을 작게, 장소를 크게', card: 'mountain-scale', state: 'merged' },
      { no: '14', name: '얼굴과 손 함께', hint: '컵·옷깃을 쥔 손까지 담기', card: 'hands-role', state: 'kept' },
      { no: '15', name: '노을 실루엣', hint: '해 진 직후, 형체만 남기기', card: 'silhouette-sky', state: 'new' },
      { no: '16', name: '유리창 반영', hint: '쇼윈도에 비친 얼굴까지', card: 'glass-reflection', state: 'new' }
    ]
  }
];
