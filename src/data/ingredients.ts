import avocado from '../assets/images/hero/avocado.png';
import carrot from '../assets/images/hero/carrot.png';
import corn from '../assets/images/hero/corn.png';
import cucumber from '../assets/images/hero/cucumber.png';
import lettuce from '../assets/images/hero/lettuce.png';
import tomato from '../assets/images/hero/tomato.png';
import emptyPlate from '../assets/images/hero/empty-plate.png';
import salad from '../assets/images/hero/salad.png';

export { emptyPlate, salad };

export interface Ingredient {
  id: string;
  src: string;
  alt: string;
  // 최종 위치 (원 중심 기준 %, 양수=오른쪽/아래)
  finalX: number;
  finalY: number;
  // 초기 위치 (원 중심 기준 %)
  startX: number;
  startY: number;
  // 초기 크기 (% of wrapper)
  startSize: number;
  // 최종 크기 (% of wrapper)
  finalSize: number;
  // 초기 회전 (deg)
  startRotation: number;
  // 최종 회전 (deg)
  finalRotation: number;
  // 초기 opacity
  startOpacity: number;
  // 애니메이션 지연 비율 (0~1, ScrollTrigger 타임라인 내 위치)
  delay: number;
}

export const INGREDIENTS: Ingredient[] = [
  {
    id: 'lettuce',
    src: lettuce,
    alt: '상추',
    startX: -85,
    startY: -75,
    finalX: -12,
    finalY: -8,
    startSize: 55,
    finalSize: 62,
    startRotation: -40,
    finalRotation: 0,
    startOpacity: 0,
    delay: 0,
  },
  {
    id: 'tomato',
    src: tomato,
    alt: '방울토마토',
    startX: 85,
    startY: -80,
    finalX: 10,
    finalY: -14,
    startSize: 32,
    finalSize: 36,
    startRotation: 50,
    finalRotation: 0,
    startOpacity: 0,
    delay: 0.08,
  },
  {
    id: 'avocado',
    src: avocado,
    alt: '아보카도',
    startX: 90,
    startY: 20,
    finalX: 8,
    finalY: 10,
    startSize: 36,
    finalSize: 42,
    startRotation: 60,
    finalRotation: 15,
    startOpacity: 0,
    delay: 0.14,
  },
  {
    id: 'cucumber',
    src: cucumber,
    alt: '오이',
    startX: -90,
    startY: 30,
    finalX: -10,
    finalY: 12,
    startSize: 34,
    finalSize: 40,
    startRotation: -55,
    finalRotation: -10,
    startOpacity: 0,
    delay: 0.2,
  },
  {
    id: 'carrot',
    src: carrot,
    alt: '당근',
    startX: 20,
    startY: 95,
    finalX: 6,
    finalY: 14,
    startSize: 30,
    finalSize: 36,
    startRotation: 80,
    finalRotation: 20,
    startOpacity: 0,
    delay: 0.26,
  },
  {
    id: 'corn',
    src: corn,
    alt: '옥수수',
    startX: -20,
    startY: 100,
    finalX: -8,
    finalY: 16,
    startSize: 28,
    finalSize: 32,
    startRotation: -70,
    finalRotation: -15,
    startOpacity: 0,
    delay: 0.32,
  },
];
