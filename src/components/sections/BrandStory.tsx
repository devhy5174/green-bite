import ImageWithFallback from '../ui/ImageWithFallback';
import { IMAGES } from '../../data/images';

export default function BrandStory() {
  return (
    <section id="brand" className="section-padding bg-primary">
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* 이미지 — 모바일: 위, 데스크톱: 왼쪽 */}
          <div className="relative aspect-[4/3] rounded-card overflow-hidden bg-white/10">
            <ImageWithFallback
              src={IMAGES.brandStory}
              alt="신선한 채소와 식재료"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* 텍스트 — 모바일: 아래, 데스크톱: 오른쪽 */}
          <div>
            <span className="font-script text-2xl text-lime">
              Brand Story
            </span>
            <h2 className="mt-2 font-display font-black leading-tight text-white text-3xl sm:text-4xl lg:text-5xl">
              건강한 한 끼의<br />새로운 기준
            </h2>
            <div className="mt-6 space-y-4 text-white/70 leading-relaxed">
              <p>
                GREEN BITE는 바쁜 일상 속에서도 신선하고 건강한 한 끼를 즐길 수 있어야 한다는 믿음에서 시작했습니다.
              </p>
              <p>
                매일 아침 엄선된 국내산 채소와 신선한 식재료를 직접 손질해 준비합니다. 인공 첨가물 없이 재료 본연의 맛을 살린 드레싱과 함께, 건강하고 맛있는 한 끼를 경험해보세요.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
