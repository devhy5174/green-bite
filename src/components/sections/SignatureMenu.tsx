import { SIGNATURE_MENU } from '../../data/menu';
import ImageWithFallback from '../ui/ImageWithFallback';

export default function SignatureMenu() {
  return (
    <section id="menu" className="section-padding bg-lime-soft">
      <div className="page-container">

        {/* 섹션 헤더 */}
        <header className="mb-12 lg:mb-16">
          <span className="font-script text-2xl text-accent">
            Our Menu
          </span>
          <h2 className="mt-1 font-display font-black text-primary text-3xl sm:text-4xl lg:text-5xl">
            Signature Menu
          </h2>
        </header>

        {/* 메뉴 그리드: 모바일 1열 → 태블릿 2열 → PC 3열 */}
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 list-none p-0">
          {SIGNATURE_MENU.map((item) => (
            <li key={item.id}>
              <article className="group bg-surface rounded-card overflow-hidden border border-border h-full flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden bg-border flex-shrink-0">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display font-bold text-primary text-xl">{item.name}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed flex-1">{item.description}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {/* 전체 메뉴 보기 CTA */}
        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border-2 border-primary text-primary px-8 py-4 rounded-button font-display font-semibold text-sm tracking-wide hover:bg-primary hover:text-lime transition-colors min-h-[44px]"
          >
            전체 메뉴 보기
          </a>
        </div>

      </div>
    </section>
  );
}
