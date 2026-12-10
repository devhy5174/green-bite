// 브랜드 기본 정보 — 새 브랜드 제작 시 이 파일부터 수정하세요.
export const SITE = {
  name: 'GREEN BITE',
  slogan: 'Fresh Food, Fresh Mood.',

  business: {
    name:         'GREEN BITE (임시)',
    ceo:          '홍길동 (임시)',
    registration: '000-00-00000 (임시)',
    // \n 으로 줄바꿈 — ContactVisit 카드에서는 두 줄, 푸터에서는 한 줄로 표시
    address:      '서울특별시 강남구 테헤란로 123\n그린빌딩 1층 (임시 주소)',
    tel:          '000-0000-0000 (임시)',
    email:        'greenbite@example.com (임시)',
  },

  // 미등록 시 href: undefined → 버튼으로만 표시 (클릭 불가)
  policies: [
    { label: '개인정보처리방침', href: undefined as string | undefined },
    { label: '이용약관',         href: undefined as string | undefined },
  ],
};
