---
name: project-seo-setup
description: GREEN BITE SEO 설정 완료 현황. 추가 필요 항목(og:image) 포함.
metadata:
  type: project
---

2026-12-10에 SEO 전반 개선 완료.

**완료된 항목:**
- `index.html`: lang="ko", viewport, title, meta description(키워드 강화), robots, theme-color, canonical URL, Open Graph(type/site_name/title/description/url/locale), Twitter Card(card/title/description)
- `public/favicon.svg`: 브랜드 컬러(#29452A/D9FFA8) 잎사귀 SVG 파비콘 신규 생성
- `public/robots.txt`: 전체 허용, Sitemap URL 포함
- `public/sitemap.xml`: GitHub Pages URL 기반 단일 페이지 사이트맵

**아직 미완료 — 직접 완성 필요:**
- `og:image` / `twitter:image`: 1200×630 대표 이미지를 `public/og-image.jpg`로 추가 후 index.html 주석 해제
- 운영 도메인 사용 시 canonical URL, og:url, robots.txt Sitemap, sitemap.xml의 URL 모두 업데이트

**Why:** og:image는 실제 이미지 파일이 없어 임의 추가 불가. 주석으로 위치 표시해 둠.

**How to apply:** SEO 관련 추가 작업 시 위 미완료 항목 먼저 확인.

관련: [[project-green-bite]]
