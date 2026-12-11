// demoMode: true  → 버튼 클릭 시 안내 모달 표시 (포트폴리오용)
// demoMode: false → href 값으로 실제 이동 (미등록 시 비활성화)
export const DEMO_MODE = true;

export type LinkType = 'url' | 'tel' | 'mailto';

export interface LinkConfig {
  id: string;
  modalTitle: string;
  modalDesc: string;
  type: LinkType;
  href?: string;    // 운영 모드 실제 URL·전화번호. 미입력 시 비활성화
  showInSNS: boolean; // 푸터 SNS 아이콘에 표시 여부
}

export const SITE_LINKS = {
  groupOrder: {
    id: 'groupOrder',
    modalTitle: '단체 주문 문의',
    modalDesc: '카카오톡 상담 또는 전화 문의로 연결됩니다.',
    type: 'tel' as LinkType,
    href: undefined,  // 운영 시: '010-0000-0000'
    showInSNS: false,
  },
  naverPlace: {
    id: 'naverPlace',
    modalTitle: '네이버 플레이스',
    modalDesc: '실제 매장의 네이버 플레이스로 연결됩니다.',
    type: 'url' as LinkType,
    href: undefined,  // 운영 시: 'https://naver.me/...'
    showInSNS: true,
  },
  instagram: {
    id: 'instagram',
    modalTitle: '인스타그램',
    modalDesc: '브랜드의 공식 인스타그램 계정으로 연결됩니다.',
    type: 'url' as LinkType,
    href: undefined,  // 운영 시: 'https://instagram.com/...'
    showInSNS: true,
  },
  youtube: {
    id: 'youtube',
    modalTitle: '유튜브',
    modalDesc: '브랜드의 공식 유튜브 채널로 연결됩니다.',
    type: 'url' as LinkType,
    href: undefined,  // 운영 시: 'https://youtube.com/@...'
    showInSNS: false, // 운영 시 true로 변경
  },
  kakao: {
    id: 'kakao',
    modalTitle: '카카오채널',
    modalDesc: '카카오톡 채널로 연결됩니다. 빠른 상담이 가능합니다.',
    type: 'url' as LinkType,
    href: undefined,  // 운영 시: 'https://pf.kakao.com/...'
    showInSNS: false, // 운영 시 true로 변경
  },
} satisfies Record<string, LinkConfig>;

export type LinkId = keyof typeof SITE_LINKS;

// ── Floating Contact Channels ──────────────────────────────────────────────

export type FloatingIconKey = 'messageCircle' | 'phone' | 'mail';

export interface FloatingChannelConfig extends LinkConfig {
  label: string;
  iconKey: FloatingIconKey;
}

export const FLOATING_CHANNELS: FloatingChannelConfig[] = [
  {
    id: 'floatKakao',
    label: '카카오톡 상담',
    iconKey: 'messageCircle',
    modalTitle: '카카오톡 상담',
    modalDesc: '카카오톡 채널로 연결됩니다. 빠른 상담이 가능합니다.',
    type: 'url',
    href: undefined,  // 운영 시: 'https://pf.kakao.com/...'
    showInSNS: false,
  },
  {
    id: 'floatTel',
    label: '전화 상담',
    iconKey: 'phone',
    modalTitle: '전화 상담',
    modalDesc: '전화로 직접 상담 연결됩니다.',
    type: 'tel',
    href: undefined,  // 운영 시: '010-0000-0000'
    showInSNS: false,
  },
  {
    id: 'floatEmail',
    label: '이메일 문의',
    iconKey: 'mail',
    modalTitle: '이메일 문의',
    modalDesc: '이메일로 문의 사항을 보내실 수 있습니다.',
    type: 'mailto',
    href: undefined,  // 운영 시: 'info@greenbite.co.kr'
    showInSNS: false,
  },
];
