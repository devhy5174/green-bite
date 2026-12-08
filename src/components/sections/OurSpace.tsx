import { IMAGES } from '../../data/images';
import ImageWithFallback from '../ui/ImageWithFallback';

export default function OurSpace() {
  return (
    <section id="space" className="section-padding bg-surface">
      <div className="page-container">

        {/* 섹션 헤더 */}
        <header className="mb-12 lg:mb-16">
          <span className="font-script text-2xl text-accent">
            Our Space
          </span>
          <h2 className="mt-1 font-display font-black text-primary text-3xl sm:text-4xl lg:text-5xl">
            Our Space
          </h2>
        </header>

        {/*
          갤러리 레이아웃
          - 모바일: 1열 세로 스택
          - 태블릿(md): 2열, 대표 이미지 full-width + 서브 2개 나란히
          - 데스크톱(lg): 3열 그리드, 대표 이미지가 2열×2행 차지
        */}
        <div className="
          grid gap-4
          grid-cols-1
          md:grid-cols-2 md:gap-5
          lg:grid-cols-3 lg:grid-rows-2 lg:gap-5 lg:h-[540px]
        ">
          {/* 대표 이미지 — 데스크톱에서 col 2칸 × row 2칸 */}
          <div className="
            relative overflow-hidden rounded-card bg-border
            aspect-[4/3]
            md:col-span-2 md:aspect-[16/9]
            lg:col-span-2 lg:row-span-2 lg:aspect-auto
          ">
            <ImageWithFallback
              src={IMAGES.space.main}
              alt="GREEN BITE 매장 전경"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* 서브 이미지 1 */}
          <div className="
            relative overflow-hidden rounded-card bg-border
            aspect-[4/3]
            lg:aspect-auto
          ">
            <ImageWithFallback
              src={IMAGES.space.sub1}
              alt="GREEN BITE 매장 내부"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* 서브 이미지 2 */}
          <div className="
            relative overflow-hidden rounded-card bg-border
            aspect-[4/3]
            lg:aspect-auto
          ">
            <ImageWithFallback
              src={IMAGES.space.sub2}
              alt="GREEN BITE 매장 카운터"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
