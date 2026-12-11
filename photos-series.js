/* 인생이라는 필름 — 새 카드 17장의 사진·뷰파인더 메타데이터 (2026-12-12)
   photos.js 의 PHOTOS·EX·프리셋(bTilt·bZoom·bBlow·bDark·bSoft·bFlat·bCenter·aAt)을 그대로 씁니다.
   사진은 assets/img/<카드 id>.jpg (900×600) 이고 카드와 1:1입니다. */

Object.assign(PHOTOS, {
  'thirds-basic': { src: 'assets/img/thirds-basic.jpg', w: 900, h: 600, alt: '해안 산책로 왼쪽 교차점에 작게 선 여행자와 넓은 여백' },
  'vanishing-point': { src: 'assets/img/vanishing-point.jpg', w: 900, h: 600, alt: '조명이 이어지며 한 점으로 모이는 빈 보행 터널' },
  'pattern-break': { src: 'assets/img/pattern-break.jpg', w: 900, h: 600, alt: '같은 창문이 반복되는 아파트 벽면의 붉은 창 하나' },
  'background-blur': { src: 'assets/img/background-blur.jpg', w: 900, h: 600, alt: '옆얼굴 여성과 부드럽게 풀린 거리 배경' },
  'deep-focus': { src: 'assets/img/deep-focus.jpg', w: 900, h: 600, alt: '앞 돌바닥부터 먼 건물까지 선명한 오래된 골목' },
  'silhouette-sky': { src: 'assets/img/silhouette-sky.jpg', w: 900, h: 600, alt: '주황빛 노을 하늘 앞에 선 여성의 검은 실루엣' },
  'bokeh-lights': { src: 'assets/img/bokeh-lights.jpg', w: 900, h: 600, alt: '왼쪽 잎은 선명하고 뒤 밤거리 조명은 빛망울로 풀린 사진' },
  'sun-ray': { src: 'assets/img/sun-ray.jpg', w: 900, h: 600, alt: '소나무 뒤로 숨은 해에서 갈라져 내려오는 빛줄기' },
  'lens-flare': { src: 'assets/img/lens-flare.jpg', w: 900, h: 600, alt: '해를 프레임에 넣어 무지갯빛으로 번진 역광 인물' },
  'night-water-lights': { src: 'assets/img/night-water-lights.jpg', w: 900, h: 600, alt: '강변 다리 불빛과 그 반영이 물에 길게 늘어진 밤' },
  'color-field': { src: 'assets/img/color-field.jpg', w: 900, h: 600, alt: '노랑·주황·파랑 벽이 이어지는 골목을 걷는 여성' },
  'window-profile': { src: 'assets/img/window-profile.jpg', w: 900, h: 600, alt: '카페 창가에서 빛을 한쪽 뺨에 받은 여성의 옆모습' },
  'full-body-margin': { src: 'assets/img/full-body-margin.jpg', w: 900, h: 600, alt: '머리 위와 발밑을 비워 둔 해변의 전신' },
  'waist-height': { src: 'assets/img/waist-height.jpg', w: 900, h: 600, alt: '허리 높이에서 담아 비율이 자연스러운 가로수길 전신' },
  'slight-high': { src: 'assets/img/slight-high.jpg', w: 900, h: 600, alt: '한 뼘 높은 곳에서 살짝 내려다본 계단 위 여성' },
  'look-back': { src: 'assets/img/look-back.jpg', w: 900, h: 600, alt: '걷다가 고개를 돌려 뒤를 보는 여성과 가로수길' },
  'glass-reflection': { src: 'assets/img/glass-reflection.jpg', w: 900, h: 600, alt: '해 진 뒤 쇼윈도에 또렷하게 비친 얼굴과 유리 너머 거리의 불빛' }
});

Object.assign(MEDIA, {
  'thirds-basic': {
    photo: 'thirds-basic', pos: '27% 50%',
    exif: EX('26mm', 'f/4.0', 'ISO 100', '1/500s', 'EV -0.3', 'WB 5600K'),
    before: bCenter(1.18, '주인공이 한가운데 · 여백 없음'),
    after: aAt(27, 55, '왼쪽 교차점에 인물 · 넓은 여백', ['thirds', 'dots'])
  },
  'vanishing-point': {
    photo: 'vanishing-point', pos: '50% 50%',
    exif: EX('26mm', 'f/2.8', 'ISO 640', '1/60s', 'EV -0.7', 'WB 4200K'),
    before: bZoom(1.32, '비스듬히 담아 소실점이 화면 밖'),
    after: aAt(50, 50, '소실점을 중앙에 · 원근 살림', ['thirds', 'dots'])
  },
  'pattern-break': {
    photo: 'pattern-break', pos: '78% 26%',
    exif: EX('50mm', 'f/4.0', 'ISO 100', '1/400s', 'EV -0.3', 'WB 5200K'),
    before: bFlat('반복만 가득 · 볼 곳이 없음'),
    after: aAt(78, 26, '붉은 창 하나로 시선 고정', ['thirds'])
  },
  'background-blur': {
    photo: 'background-blur', pos: '38% 36%',
    exif: EX('50mm', 'f/1.8', 'ISO 100', '1/800s', 'EV 0.3', 'WB 5400K'),
    before: bSoft('배경과 같은 거리 · 산만한 뒤'),
    after: aAt(38, 36, '한 걸음 다가가 배경 흐림', ['thirds'])
  },
  'deep-focus': {
    photo: 'deep-focus', pos: '50% 45%',
    exif: EX('26mm', 'f/4.0', 'ISO 100', '1/320s', 'EV 0.0', 'WB 5600K'),
    before: bSoft('배경까지 흐려 깊이가 사라짐'),
    after: aAt(50, 45, '거리를 두고 앞뒤 모두 선명', ['thirds'])
  },
  'silhouette-sky': {
    photo: 'silhouette-sky', pos: '65% 45%',
    exif: EX('50mm', 'f/2.8', 'ISO 100', '1/1600s', 'EV -1.7', 'WB 6500K'),
    before: bBlow('대상에 노출 · 하늘이 날아감'),
    after: aAt(65, 45, '하늘에 노출 · 검은 윤곽', ['thirds'])
  },
  'bokeh-lights': {
    photo: 'bokeh-lights', pos: '12% 25%',
    exif: EX('50mm', 'f/1.8', 'ISO 800', '1/30s', 'EV -0.7', 'WB 3600K'),
    before: bFlat('조명에 초점 · 전구만 또렷'),
    after: aAt(12, 25, '가까운 잎에 초점 · 빛망울', ['thirds'])
  },
  'sun-ray': {
    photo: 'sun-ray', pos: '45% 38%',
    exif: EX('35mm', 'f/5.6', 'ISO 200', '1/500s', 'EV -0.7', 'WB 5000K'),
    before: bBlow('해를 정면에 넣어 전체가 뿌옇게'),
    after: aAt(45, 38, '해를 나무 뒤로 · 빛줄기', ['thirds'])
  },
  'lens-flare': {
    photo: 'lens-flare', pos: '45% 38%',
    exif: EX('35mm', 'f/2.0', 'ISO 100', '1/2000s', 'EV -0.7', 'WB 5900K'),
    before: bFlat('해를 빼고 담아 무미건조한 역광'),
    after: aAt(66, 32, '얼굴에 노출 · 해는 프레임에', ['thirds'])
  },
  'night-water-lights': {
    photo: 'night-water-lights', pos: '40% 45%',
    exif: EX('26mm', 'f/1.8', 'ISO 400', '1.5s', 'EV -1.0', 'WB 3800K'),
    before: bDark('노출 -1.5 · 물빛 사라짐'),
    after: aAt(40, 45, '불빛과 수면 반영을 함께', ['thirds', 'level'])
  },
  'color-field': {
    photo: 'color-field', pos: '50% 50%',
    exif: EX('26mm', 'f/4.0', 'ISO 100', '1/640s', 'EV 0.0', 'WB 5800K'),
    before: bFlat('색을 빼고 담아 밋밋한 골목'),
    after: aAt(50, 50, '색 면을 그대로 · 채도 유지', ['thirds'])
  },
  'window-profile': {
    photo: 'window-profile', pos: '57% 47%',
    exif: EX('50mm', 'f/2.0', 'ISO 400', '1/125s', 'EV -0.3', 'WB 4600K'),
    before: bCenter(1.22, '창을 정면으로 · 평평한 얼굴'),
    after: aAt(57, 47, '창가 45도 · 한쪽 뺨에 빛', ['thirds'])
  },
  'full-body-margin': {
    photo: 'full-body-margin', pos: '46% 48%',
    exif: EX('26mm', 'f/4.0', 'ISO 100', '1/800s', 'EV 0.0', 'WB 6000K'),
    before: bZoom(1.4, '정수리와 발끝이 잘린 전신'),
    after: aAt(46, 48, '머리 위·발밑 여백 확보', ['thirds'])
  },
  'waist-height': {
    photo: 'waist-height', pos: '52% 45%',
    exif: EX('26mm', 'f/2.8', 'ISO 100', '1/400s', 'EV 0.0', 'WB 5400K'),
    before: bTilt(-3.6, '눈높이에서 내려 찍어 다리가 짧게', 1.1),
    after: aAt(52, 45, '허리 높이 · 수평 0.0°', ['thirds', 'level'])
  },
  'slight-high': {
    photo: 'slight-high', pos: '47% 40%',
    exif: EX('35mm', 'f/2.4', 'ISO 200', '1/500s', 'EV 0.0', 'WB 5200K'),
    before: bCenter(1.2, '눈높이 정면 · 밋밋한 각도'),
    after: aAt(47, 40, '한 뼘 높은 각도 · 부드러운 시선', ['thirds'])
  },
  'look-back': {
    photo: 'look-back', pos: '63% 40%',
    exif: EX('50mm', 'f/2.8', 'ISO 200', '1/500s', 'EV -0.3', 'WB 5600K'),
    before: bSoft('걷는 등만 담아 무미건조'),
    after: aAt(63, 40, '뒤돌아보는 순간을 연속으로', ['thirds'])
  },
  'glass-reflection': {
    photo: 'glass-reflection', pos: '25% 35%',
    exif: EX('26mm', 'f/2.0', 'ISO 640', '1/60s', 'EV -0.7', 'WB 4200K'),
    before: bFlat('유리에 비낀 얼굴이 흐릿'),
    after: aAt(25, 35, '유리 반영과 인물을 함께', ['thirds'])
  }
});
