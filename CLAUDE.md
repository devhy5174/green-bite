# GREEN BITE — HY STUDIO 컨셉 포트폴리오

샐러드 & 샌드위치 브랜드 GREEN BITE의 원페이지 홈페이지.

## 기술 스택

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (`@theme {}` 디자인 토큰, `@utility` 커스텀 클래스)
- GSAP 3 + `@gsap/react` (`useGSAP`, ScrollTrigger)

## 개발 명령어

```bash
npm run dev      # 개발 서버 (localhost:5173)
npm run build    # 프로덕션 빌드 (tsc -b && vite build)
npm run preview  # 빌드 결과 미리보기
```

## 프로젝트 구조

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx       # 고정 헤더 + 모바일 슬라이드 드로어
│   │   └── Footer.tsx       # 중앙 정렬 미니멀 푸터
│   ├── sections/
│   │   ├── Hero.tsx         # GSAP ScrollTrigger 샐러드 조립 인터랙션
│   │   ├── BrandStory.tsx   # 브랜드 소개 (다크 그린 배경)
│   │   ├── SignatureMenu.tsx # 대표 메뉴 3열 카드
│   │   ├── OurSpace.tsx     # 매장 갤러리
│   │   └── ContactVisit.tsx # 문의 + 매장 정보 카드
│   └── ui/
│       └── ImageWithFallback.tsx
├── data/
│   ├── ingredients.ts       # Hero 애니메이션 재료 데이터
│   ├── images.ts
│   └── menu.ts
├── hooks/
│   └── useScrollReveal.ts   # data-reveal 스크롤 페이드업 훅
└── index.css                # 디자인 토큰 + 공통 유틸리티
```

## 디자인 토큰 (index.css)

| 토큰 | 값 | 용도 |
|---|---|---|
| `--color-primary` | `#29452A` | 짙은 초록 — 제목, 다크 섹션 배경 |
| `--color-accent` | `#789C20` | 올리브 — 포인트, 레이블 |
| `--color-lime` | `#D9FFA8` | 연두 — 다크 섹션 텍스트 |
| `--color-lime-soft` | `#EFFFD8` | 소프트 라임 — 밝은 섹션 배경 |
| `--color-background` | `#FAFCF4` | 크림 — 기본 배경 |
| `--color-text` | `#182015` | 다크 — 본문 텍스트 |
| `--color-muted` | `#5a7a35` | 미디엄 그린 — 보조 텍스트 |
| `font-display` | Outfit + Pretendard | 제목 |
| `font-body` | Pretendard | 본문 |
| `font-script` | Caveat | 필기체 레이블 |

## 주요 구현 패턴

### Hero 스크롤 인터랙션
- `pin: true` + `scrub` ScrollTrigger로 섹션 고정
- 재료 이미지 → 접시 위로 날아와 쌓임 → 완성 샐러드 페이드인
- `isMobile = window.innerWidth < 1024` 분기로 모바일 별도 설정
- `invalidateOnRefresh: true` — 주소창 숨김/표시 시 재계산

### 스크롤 리빌
```ts
// data-reveal 속성이 있는 요소에 자동으로 fade-up 애니메이션 적용
useScrollReveal<HTMLElement>()
// data-reveal-delay="0.1" 로 지연 조절
```

### 모바일 드로어
- 항상 DOM에 마운트 + `translate-x-full` ↔ `translate-x-0` CSS transform
- `backdrop-filter` stacking context 회피: 드로어를 `<header>` 바깥 sibling으로 배치

### 반응형 기준
- `lg` (1024px+): 2열 PC 레이아웃
- `md` (768px+): 태블릿 조정
- 기본: 모바일 단열

## 섹션별 배경색

| 섹션 | 배경 |
|---|---|
| Hero | `bg-background` (크림) |
| BrandStory | `bg-primary` (짙은 초록) |
| SignatureMenu | `bg-[#eaf4d1]` (채도 낮춘 소프트 라임) |
| OurSpace | `bg-surface` (흰색) |
| ContactVisit | `bg-background` (크림) |
| Footer | `bg-primary` (짙은 초록) |
