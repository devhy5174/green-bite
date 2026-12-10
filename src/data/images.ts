// 이미지 경로와 대체 텍스트를 함께 관리합니다.
// 이미지 교체 시 src와 alt를 함께 업데이트하세요.
export const IMAGES = {
  hero: {
    src: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200&q=80&auto=format&fit=crop',
    alt: '신선한 샐러드',
  },
  brandStory: {
    src: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=900&q=80&auto=format&fit=crop',
    alt: '신선한 채소와 식재료',
  },
  menu: {
    salad:     { src: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80&auto=format&fit=crop', alt: '시그니처 샐러드' },
    sandwich:  { src: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80&auto=format&fit=crop', alt: '그린 샌드위치'   },
    saladBowl: { src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80&auto=format&fit=crop', alt: '샐러드볼'         },
  },
  space: {
    main: { src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&q=80&auto=format&fit=crop', alt: 'GREEN BITE 매장 전경'   },
    sub1: { src: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=600&q=80&auto=format&fit=crop',  alt: 'GREEN BITE 매장 내부'   },
    sub2: { src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80&auto=format&fit=crop',  alt: 'GREEN BITE 매장 카운터' },
  },
} as const;
