import ImageWithFallback from '../ui/ImageWithFallback';
import { IMAGES } from '../../data/images';
import { CONTENT } from '../../data/content';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const c = CONTENT.brandStory;

// 브랜드 가치 아이콘 맵 — iconKey에 맞는 SVG를 렌더링
const PILLAR_ICONS: Record<string, React.ReactElement> = {
  sprout: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-lime" aria-hidden="true">
      <path d="M12 22V12" />
      <path d="M12 12C10 7 6 4 2 3c0 5 4 9 10 9z" />
      <path d="M12 12C14 7 18 4 22 3c0 5-4 9-10 9z" />
    </svg>
  ),
  sun: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-lime" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="2" x2="12" y2="5" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="4.22" y1="4.22" x2="6.34" y2="6.34" />
      <line x1="17.66" y1="17.66" x2="19.78" y2="19.78" />
      <line x1="2" y1="12" x2="5" y2="12" />
      <line x1="19" y1="12" x2="22" y2="12" />
      <line x1="4.22" y1="19.78" x2="6.34" y2="17.66" />
      <line x1="17.66" y1="6.34" x2="19.78" y2="4.22" />
    </svg>
  ),
  drop: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-lime" aria-hidden="true">
      <path d="M12 3c-3.5 4.5-6 8-6 11a6 6 0 0 0 12 0c0-3-2.5-6.5-6-11z" />
    </svg>
  ),
};

export default function BrandStory() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} id="brand" className="py-10 lg:section-padding bg-primary">
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-16 items-center">

          {/* 이미지 */}
          <div data-reveal className="relative aspect-[2/1] md:aspect-[16/9] lg:aspect-[4/3] rounded-card overflow-hidden bg-white/10">
            <ImageWithFallback
              src={IMAGES.brandStory.src}
              alt={IMAGES.brandStory.alt}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* 텍스트 */}
          <div>
            <span data-reveal className="font-script text-2xl text-lime block">
              {c.eyebrow}
            </span>
            <h2
              data-reveal
              data-reveal-delay="0.08"
              className="mt-2 font-display font-black leading-tight text-white text-3xl sm:text-4xl lg:text-5xl break-keep"
            >
              {c.headline[0]}<br />{c.headline[1]}
            </h2>
            <div
              data-reveal
              data-reveal-delay="0.16"
              className="mt-6 space-y-3 lg:space-y-4 text-lime-soft/80 leading-relaxed lg:leading-[1.9] break-keep"
            >
              {c.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* 브랜드 가치 3가지 */}
            <div
              data-reveal
              data-reveal-delay="0.26"
              className="mt-5 pt-5 lg:mt-10 lg:pt-8 border-t border-white/15 grid grid-cols-3 gap-4 sm:gap-8 text-center"
            >
              {c.values.map((value) => (
                <div key={value.iconKey} className="flex flex-col items-center gap-2.5">
                  {PILLAR_ICONS[value.iconKey]}
                  <p className="font-display font-semibold text-sm md:text-base text-white leading-tight">{value.title}</p>
                  <p className="text-xs md:text-sm text-lime-soft/55 leading-snug">{value.subtitle}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
