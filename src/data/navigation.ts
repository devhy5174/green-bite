// 섹션 및 내비게이션 관리
// visible: false 로 설정하면 해당 섹션이 숨겨지고 헤더·푸터 메뉴에서도 제거됩니다.

export interface NavItem {
  href: string;
  label: string;
  en: string;
}

export interface SectionDef {
  id: string;
  visible: boolean;
  nav?: NavItem;
}

export const SECTIONS: SectionDef[] = [
  { id: 'hero',    visible: true },
  { id: 'brand',   visible: true, nav: { href: '#brand',   label: '브랜드', en: 'Brand'   } },
  { id: 'menu',    visible: true, nav: { href: '#menu',    label: '메뉴',   en: 'Menu'    } },
  { id: 'space',   visible: true, nav: { href: '#space',   label: '공간',   en: 'Space'   } },
  { id: 'contact', visible: true, nav: { href: '#contact', label: '문의',   en: 'Contact' } },
];

// 헤더·푸터 공통으로 사용하는 내비게이션 링크 목록
export const NAV_LINKS: NavItem[] = SECTIONS
  .filter(s => s.visible && s.nav != null)
  .map(s => s.nav!);
