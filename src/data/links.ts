// demoMode: true  → 버튼 클릭 시 안내 모달 표시
// demoMode: false → href 값으로 실제 이동 (미등록 시 비활성화)
export const DEMO_MODE = true;

export type LinkType = 'url' | 'tel' | 'mailto';

export interface LinkConfig {
  id: string;
  modalTitle: string;
  modalDesc: string;
  type: LinkType;
  href?: string; // 운영 모드 실제 URL. 미입력 시 비활성화
}

export const SITE_LINKS = {
  groupOrder: {
    id: 'groupOrder',
    modalTitle: '단체 주문 문의',
    modalDesc: '카카오톡 상담 또는 전화 문의로 연결됩니다.',
    type: 'tel' as LinkType,
    href: undefined, // 운영 시: '010-0000-0000'
  },
  naverPlace: {
    id: 'naverPlace',
    modalTitle: '네이버 플레이스',
    modalDesc: '실제 매장의 네이버 플레이스로 연결됩니다.',
    type: 'url' as LinkType,
    href: undefined, // 운영 시: 'https://naver.me/...'
  },
  instagram: {
    id: 'instagram',
    modalTitle: '인스타그램',
    modalDesc: '브랜드의 공식 인스타그램 계정으로 연결됩니다.',
    type: 'url' as LinkType,
    href: undefined, // 운영 시: 'https://instagram.com/...'
  },
} satisfies Record<string, LinkConfig>;

export type LinkId = keyof typeof SITE_LINKS;
