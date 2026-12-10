# HY STUDIO 홈페이지 템플릿 사용 가이드

이 프로젝트는 카페, 베이커리, 음식점 등 F&B 브랜드의 원페이지 홈페이지를
빠르게 제작할 수 있도록 설계된 HY STUDIO 기본 템플릿입니다.

---

## 1. 프로젝트 복제 방법

```bash
# 1. 이 프로젝트 폴더를 복사
cp -r green-bite new-brand-name

# 2. 의존성 설치
cd new-brand-name
npm install

# 3. 개발 서버 실행
npm run dev
```

> GitHub 저장소로 운영할 경우: 새 저장소를 만든 후 `git remote set-url origin <new-repo-url>` 으로 연결하세요.

---

## 2. 브랜드명 · 슬로건 · 업체 정보 변경

**파일:** `src/data/site.ts`

```ts
export const SITE = {
  name: 'GREEN BITE',        // ← 브랜드명 (헤더, 푸터, 모바일 메뉴, 저작권에 자동 반영)
  slogan: 'Fresh Food, Fresh Mood.', // ← 슬로건

  business: {
    name:         'GREEN BITE (임시)',   // ← 사업자등록증 상호
    ceo:          '홍길동 (임시)',        // ← 대표자
    registration: '000-00-00000 (임시)', // ← 사업자등록번호
    address:      '서울특별시 ...\n1층', // ← \n 으로 카드 내 줄바꿈, 푸터에서는 한 줄로 표시
    tel:          '000-0000-0000',
    email:        'brand@example.com',
  },

  policies: [
    { label: '개인정보처리방침', href: 'https://...' }, // href 미입력 시 클릭 비활성화
    { label: '이용약관',         href: undefined },
  ],
};
```

저작권 연도는 `new Date().getFullYear()`로 자동 반영되므로 별도 수정 불필요합니다.

---

## 3. 브랜드 컬러 · 폰트 변경

**파일:** `src/index.css` → `@theme { }` 블록

```css
@theme {
  --color-primary:    #29452A;  /* 메인 컬러 (헤더 텍스트, 다크 섹션 배경) */
  --color-accent:     #789C20;  /* 포인트 컬러 (레이블, 호버) */
  --color-lime:       #D9FFA8;  /* 다크 섹션 텍스트 색 */
  --color-lime-soft:  #EFFFD8;  /* 밝은 섹션 배경 */
  --color-background: #FAFCF4;  /* 기본 배경 */

  --font-display: "Outfit", "Pretendard", sans-serif; /* 제목 폰트 */
  --font-body:    "Pretendard", sans-serif;            /* 본문 폰트 */
  --font-script:  "Caveat", cursive;                  /* 필기체 레이블 */
}
```

> 폰트 교체 시 `index.html`의 `<link>` 태그에서 Google Fonts URL도 함께 변경하세요.

SignatureMenu 섹션의 배경색은 `src/components/sections/SignatureMenu.tsx`의
`bg-[#eaf4d1]` 값으로 별도 조정합니다.

---

## 4. 섹션별 제목 · 설명 · 버튼 문구 변경

**파일:** `src/data/content.ts`

각 섹션에 해당하는 키를 찾아 텍스트를 수정합니다.
컴포넌트 JSX를 직접 수정할 필요가 없습니다.

```ts
export const CONTENT = {
  hero: {
    eyebrow: 'Farm Fresh',          // 필기체 소제목
    headline: ['FRESH FOOD,', 'FRESH MOOD.'], // 대제목 (배열 순서 = 줄 순서)
    description: ['설명 첫 줄', '설명 둘째 줄'],
    cta: {
      primary:   { label: '메뉴 둘러보기', href: '#menu'  },
      secondary: { label: '브랜드 소개',   href: '#brand' },
    },
    badges: [ /* 하단 뱃지 텍스트 */ ],
  },
  brandStory: {
    eyebrow: 'Brand Story',
    headline: ['제목 첫 줄', '제목 둘째 줄'],
    body: ['본문 단락1', '본문 단락2'],
    values: [
      { iconKey: 'sprout', title: '국내산 채소', subtitle: '100% 국내산 엄선' },
      // iconKey 선택지: 'sprout' | 'sun' | 'drop'
    ],
  },
  // signatureMenu, ourSpace, contact 동일한 패턴
};
```

---

## 5. 이미지 교체

**파일:** `src/data/images.ts`

```ts
export const IMAGES = {
  hero:       { src: 'https://...', alt: '이미지 설명' },
  brandStory: { src: 'https://...', alt: '이미지 설명' },
  menu: {
    salad:     { src: 'https://...', alt: '메뉴명' },
    sandwich:  { src: 'https://...', alt: '메뉴명' },
    saladBowl: { src: 'https://...', alt: '메뉴명' },
  },
  space: {
    main: { src: 'https://...', alt: '매장 전경' },
    sub1: { src: 'https://...', alt: '매장 내부' },
    sub2: { src: 'https://...', alt: '매장 카운터' },
  },
};
```

- 로컬 이미지는 `src/assets/images/` 에 저장 후 `import` 하여 사용합니다.
- 이미지 비율은 컴포넌트에서 `aspect-[]` 클래스로 고정되어 있어 교체해도 레이아웃이 깨지지 않습니다.

---

## 6. 메뉴 추가 · 삭제

**파일:** `src/data/menu.ts`

```ts
export const SIGNATURE_MENU: MenuItem[] = [
  {
    id: 'salad',
    name: '시그니처 샐러드',
    description: '메뉴 설명',
    image: IMAGES.menu.salad.src,
  },
  // 항목을 추가하거나 삭제하면 카드가 자동으로 늘어나거나 줄어듭니다.
  // 카드 개수: 1~3개 권장 (lg:grid-cols-3 레이아웃)
];
```

---

## 7. 섹션 표시 여부 변경

**파일:** `src/data/navigation.ts`

```ts
export const SECTIONS: SectionDef[] = [
  { id: 'hero',    visible: true  },            // Hero는 항상 표시
  { id: 'brand',   visible: true,  nav: { ... } },
  { id: 'menu',    visible: false, nav: { ... } }, // ← false 로 설정하면 섹션 + 메뉴 모두 숨김
  { id: 'space',   visible: true,  nav: { ... } },
  { id: 'contact', visible: true,  nav: { ... } },
];
```

`visible: false` 설정 시:
- 해당 섹션이 화면에서 사라집니다.
- 헤더와 푸터의 내비게이션 메뉴에서도 자동으로 제거됩니다.

---

## 8. 외부 링크 등록 (전화 · 네이버 플레이스 · SNS)

**파일:** `src/data/links.ts`

```ts
export const SITE_LINKS = {
  groupOrder: {
    href: '010-0000-0000', // 전화번호 등록
    // ...
  },
  naverPlace: {
    href: 'https://naver.me/xxxxx', // 네이버 플레이스 URL
    showInSNS: true,
    // ...
  },
  instagram: {
    href: 'https://instagram.com/brand',
    showInSNS: true,
    // ...
  },
  youtube: {
    href: 'https://youtube.com/@brand',
    showInSNS: true, // ← true로 변경하면 푸터 SNS 아이콘에 표시
    // ...
  },
  kakao: {
    href: 'https://pf.kakao.com/xxxxx',
    showInSNS: true,
    // ...
  },
};
```

- `href: undefined` 상태에서 운영 모드(`DEMO_MODE: false`)이면 해당 버튼이 비활성화됩니다.
- `showInSNS: true` + `href` 미등록 → 데모 모드에서는 SNS 아이콘 표시, 운영 모드에서는 숨김.

---

## 9. 데모 모드 ↔ 운영 모드 전환

**파일:** `src/data/links.ts` 맨 위

```ts
export const DEMO_MODE = true;  // ← false 로 변경하면 운영 모드
```

| 모드 | 동작 |
|------|------|
| `true` (데모) | 버튼 클릭 시 "포트폴리오 데모입니다" 안내 팝업 표시 |
| `false` (운영) | `href` 값으로 실제 이동 (미등록 시 버튼 비활성화) |

---

## 10. 헤더 · 푸터 메뉴 관리

헤더와 푸터의 내비게이션은 `src/data/navigation.ts`의 `SECTIONS` 배열을 공통으로 참조합니다.
메뉴 순서나 레이블을 변경하려면 `SECTIONS` 배열을 수정하세요.

```ts
{ id: 'brand', visible: true, nav: { href: '#brand', label: '브랜드', en: 'Brand' } }
//                                                     ↑ 메뉴 한글명        ↑ 모바일 메뉴 영문 소제목
```

---

## 11. Hero 인터랙션 수정 시 주의사항

Hero 섹션의 스크롤 인터랙션(식재료 → 접시 → 완성 샐러드)은
GSAP ScrollTrigger로 구현되어 있습니다.

**수정 가능한 부분:**
- 텍스트 콘텐츠: `src/data/content.ts` → `hero` 키
- 배지(신선한 재료 / 당일 준비): `content.ts` → `hero.badges`

**수정 시 주의할 부분:**
- 식재료 이미지: `src/data/ingredients.ts` (위치·크기·타이밍 값 포함)
- 재료 이미지 파일: `src/assets/images/hero/`
- GSAP 타임라인 코드: `src/components/sections/Hero.tsx`

GSAP 애니메이션 수치(좌표, 크기, 딜레이)를 변경할 때는
`src/data/ingredients.ts`의 각 재료 속성을 조정하세요.
`Hero.tsx` 내 타임라인 로직은 가급적 그대로 유지하는 것을 권장합니다.

---

## 12. 실행 및 빌드

```bash
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # 프로덕션 빌드 → dist/ 폴더 생성
npm run preview  # 빌드 결과물 로컬 미리보기
```

GitHub Pages 배포는 `main` 브랜치에 push하면 자동으로 실행됩니다.
배포 URL: `https://<username>.github.io/green-bite/`

다른 도메인을 사용하는 경우 `vite.config.ts`의 `base` 값을 수정하세요.

---

## 13. 새 브랜드 제작 시 수정 순서

| 순서 | 파일 | 내용 |
|------|------|------|
| 1 | `src/data/site.ts` | 브랜드명, 슬로건, 업체 정보 |
| 2 | `src/index.css` | 컬러, 폰트 |
| 3 | `src/data/images.ts` | 이미지 URL, alt |
| 4 | `src/data/content.ts` | 섹션별 텍스트 |
| 5 | `src/data/menu.ts` | 메뉴 항목 |
| 6 | `src/data/links.ts` | 외부 링크, 데모 모드 |
| 7 | `src/data/navigation.ts` | 섹션 표시 여부, 메뉴명 |
| 8 | `vite.config.ts` | base URL (배포 경로) |

---

## 14. 배포 전 체크리스트

- [ ] `DEMO_MODE = false` 로 변경 (운영 모드 전환)
- [ ] 모든 외부 링크 `href` 등록 완료
- [ ] 임시 주소, 연락처, 사업자 정보 실제 값으로 교체
- [ ] 이미지 교체 완료 (Unsplash 샘플 이미지 사용 금지 — 상업 이용 시 별도 라이선스 확인)
- [ ] 브랜드명, 슬로건 최종 확인
- [ ] PC · 태블릿 · 모바일 화면 확인
- [ ] 모든 버튼 및 링크 동작 확인
- [ ] `npm run build` 오류 없음 확인
- [ ] GitHub Pages 또는 배포 플랫폼 URL 확인
