// 섹션별 텍스트 콘텐츠 — 제목·설명·버튼 문구를 여기서 관리합니다.
// 아이콘 종류(iconKey)를 변경하면 컴포넌트의 아이콘 맵에서 해당 키를 찾아 렌더링합니다.

export const CONTENT = {

  // ── Hero ──────────────────────────────────────────────────────────
  hero: {
    eyebrow:  'Farm Fresh',
    headline: ['FRESH FOOD,', 'FRESH MOOD.'],
    description: [
      '신선한 채소와 풍성한 재료로 만드는 건강한 한 끼.',
      '매일 아침 직접 손질해 준비합니다.',
    ],
    cta: {
      primary:   { label: '메뉴 둘러보기', href: '#menu'  },
      secondary: { label: '브랜드 소개',   href: '#brand' },
    },
    // bgClass: 아이콘 배경, iconColorClass: 아이콘 텍스트 색
    badges: [
      { iconKey: 'shield', title: '신선한 재료',   subtitle: '매일 직접 손질',   bgClass: 'bg-lime',      iconColorClass: 'text-primary' },
      { iconKey: 'clock',  title: '당일 준비',     subtitle: '아침마다 신선하게', bgClass: 'bg-orange/15', iconColorClass: 'text-orange'  },
    ],
  },

  // ── Brand Story ───────────────────────────────────────────────────
  brandStory: {
    eyebrow:  'Brand Story',
    headline: ['건강한 한 끼의', '새로운 기준'],
    body: [
      'GREEN BITE는 바쁜 일상 속에서도 신선하고 건강한 한 끼를 즐길 수 있어야 한다는 믿음에서 시작했습니다.',
      '매일 아침 엄선된 국내산 채소와 신선한 식재료를 직접 손질해 준비합니다. 인공 첨가물 없이 재료 본연의 맛을 살린 드레싱과 함께, 건강하고 맛있는 한 끼를 경험해보세요.',
    ],
    values: [
      { iconKey: 'sprout', title: '국내산 채소',    subtitle: '100% 국내산 엄선' },
      { iconKey: 'sun',    title: '매일 아침 손질',  subtitle: '당일 직접 준비'   },
      { iconKey: 'drop',   title: '재료 본연의 맛',  subtitle: '무첨가 드레싱'    },
    ],
  },

  // ── Signature Menu ────────────────────────────────────────────────
  signatureMenu: {
    eyebrow:     'Our Menu',
    headline:    'Signature Menu',
    description: [
      '매일 아침 신선한 재료로 준비하는',
      'GREEN BITE의 시그니처 메뉴를 만나보세요.',
    ],
    cta: { label: '전체 메뉴 보기', href: '#contact' },
  },

  // ── Our Space ─────────────────────────────────────────────────────
  ourSpace: {
    eyebrow:  'Our Space',
    headline: 'Our Space',
  },

  // ── Contact & Visit ───────────────────────────────────────────────
  contact: {
    eyebrow:     'Contact & Visit',
    headline:    ['신선한 한 끼를', '함께 나누세요.'],
    description: '기업 행사, 회의, 단체 주문까지 GREEN BITE가 함께합니다. 건강하고 맛있는 케이터링 서비스로 특별한 자리를 더욱 풍성하게 만들어드립니다.',
    cta:         '단체 주문 문의하기',
    buttons:     { naverPlace: '네이버 플레이스', instagram: '인스타그램' },
    store: {
      address: { label: '매장 주소' },
      hours: {
        label:   '영업시간',
        weekday: { label: '평일',           value: '오전 10:00 — 오후 9:00' },
        weekend: { label: '주말 · 공휴일',   value: '오전 11:00 — 오후 8:00' },
      },
      contact: { label: '연락처' },
    },
  },
};
