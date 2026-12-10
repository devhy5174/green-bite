import { IMAGES } from './images';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  image: string;
}

export const SIGNATURE_MENU: MenuItem[] = [
  {
    id: 'salad',
    name: '시그니처 샐러드',
    description: '신선한 제철 채소와 특제 드레싱으로 완성한 GREEN BITE의 대표 샐러드',
    image: IMAGES.menu.salad.src,
  },
  {
    id: 'sandwich',
    name: '그린 샌드위치',
    description: '통곡물 브레드에 풍성한 채소와 단백질을 더한 든든한 한 끼',
    image: IMAGES.menu.sandwich.src,
  },
  {
    id: 'saladBowl',
    name: '샐러드볼',
    description: '그레인과 토핑을 직접 선택해 완성하는 나만의 맞춤형 샐러드볼',
    image: IMAGES.menu.saladBowl.src,
  },
];
