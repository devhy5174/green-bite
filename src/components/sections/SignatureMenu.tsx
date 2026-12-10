import { SIGNATURE_MENU } from '../../data/menu';
import ImageWithFallback from '../ui/ImageWithFallback';
import { CONTENT } from '../../data/content';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const c = CONTENT.signatureMenu;

export default function SignatureMenu() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} id="menu" className="py-10 bg-[#eaf4d1]">
      <div className="page-container">

        {/* 헤더 — 중앙 정렬 */}
        <header className="mb-8 text-center">
          <span data-reveal className="font-script text-2xl text-accent block">
            {c.eyebrow}
          </span>
          <h2 data-reveal data-reveal-delay="0.08" className="mt-1 font-display font-black text-primary text-3xl sm:text-4xl lg:text-5xl">
            {c.headline}
          </h2>
          <p data-reveal data-reveal-delay="0.14" className="mt-4 text-sm md:text-base text-primary/65 leading-relaxed max-w-sm mx-auto break-keep">
            {c.description[0]}<br />
            {c.description[1]}
          </p>
        </header>

        {/* 메뉴 카드 — 개방형 레이아웃 */}
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 list-none p-0">
          {SIGNATURE_MENU.map((item, idx) => (
            <li key={item.id} data-reveal data-reveal-delay={`${idx * 0.1}`}>
              <article className="group">

                {/* 이미지 */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-card">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                {/* 텍스트 — 이미지 하단 중앙 정렬 */}
                <div className="mt-4 text-center">
                  <h3 className="font-display font-bold text-primary text-xl">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm md:text-base text-text/75 leading-relaxed break-keep">
                    {item.description}
                  </p>
                </div>

              </article>
            </li>
          ))}
        </ul>

        {/* 전체 메뉴 보기 버튼 */}
        <div data-reveal data-reveal-delay="0.2" className="mt-10 text-center">
          <a
            href={c.cta.href}
            className="inline-flex items-center gap-2 border-2 border-primary text-primary px-8 py-4 rounded-button font-display font-semibold text-sm tracking-wide hover:bg-primary hover:text-lime transition-colors min-h-[44px]"
          >
            {c.cta.label}
          </a>
        </div>

      </div>
    </section>
  );
}
