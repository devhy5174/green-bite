import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useDemoModal } from '../../hooks/useDemoModal';
import DemoModal from '../ui/DemoModal';

export default function ContactVisit() {
  const ref = useScrollReveal<HTMLElement>();
  const { activeLink, handleLinkClick, closeModal } = useDemoModal();

  return (
    <section ref={ref} id="contact" className="section-padding bg-background">
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* 왼쪽: CTA */}
          <div>
            <span data-reveal className="font-script text-2xl text-accent block">
              Contact &amp; Visit
            </span>
            <h2
              data-reveal
              data-reveal-delay="0.08"
              className="mt-1 font-display font-black leading-tight text-primary text-3xl sm:text-4xl lg:text-5xl break-keep"
            >
              신선한 한 끼를<br />함께 나누세요.
            </h2>
            <p
              data-reveal
              data-reveal-delay="0.14"
              className="mt-5 text-muted leading-relaxed break-keep"
            >
              기업 행사, 회의, 단체 주문까지 GREEN BITE가 함께합니다. 건강하고 맛있는 케이터링 서비스로 특별한 자리를 더욱 풍성하게 만들어드립니다.
            </p>
            <button
              data-reveal
              data-reveal-delay="0.2"
              type="button"
              onClick={() => handleLinkClick('groupOrder')}
              className="mt-8 inline-flex items-center gap-2 bg-primary text-lime px-7 py-4 rounded-button font-display font-semibold text-sm tracking-wide hover:opacity-90 transition-opacity min-h-[44px]"
            >
              단체 주문 문의하기
            </button>
            <div
              data-reveal
              data-reveal-delay="0.26"
              className="mt-4 flex flex-wrap gap-3"
            >
              <button
                type="button"
                onClick={() => handleLinkClick('naverPlace')}
                className="inline-flex items-center gap-2 border border-primary/40 text-primary px-5 py-3 rounded-button text-sm font-medium hover:bg-primary hover:text-lime transition-colors min-h-[44px]"
              >
                네이버 플레이스
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('instagram')}
                className="inline-flex items-center gap-2 border border-primary/40 text-primary px-5 py-3 rounded-button text-sm font-medium hover:bg-primary hover:text-lime transition-colors min-h-[44px]"
              >
                인스타그램
              </button>
            </div>
          </div>

          {/* 오른쪽: 매장 정보 카드 */}
          <div data-reveal data-reveal-delay="0.1" className="bg-primary rounded-card p-8 lg:p-10">

            {/* 주소 */}
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 mt-0.5">
                <svg
                  width="18" height="18" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="1.75"
                  strokeLinecap="round" strokeLinejoin="round"
                  className="text-lime" aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <h3 className="font-display font-semibold text-xs tracking-widest uppercase text-lime/70 mb-2">
                  매장 주소
                </h3>
                <address className="not-italic text-lime-soft/85 leading-relaxed text-sm md:text-base break-keep">
                  서울특별시 강남구 테헤란로 123<br />
                  그린빌딩 1층 (임시 주소)
                </address>
              </div>
            </div>

            <div className="border-t border-white/10 my-7" />

            {/* 영업시간 */}
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 mt-0.5">
                <svg
                  width="18" height="18" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="1.75"
                  strokeLinecap="round" strokeLinejoin="round"
                  className="text-lime" aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <div>
                <h3 className="font-display font-semibold text-xs tracking-widest uppercase text-lime/70 mb-2">
                  영업시간
                </h3>
                <dl className="space-y-2 text-sm md:text-base">
                  <div className="flex gap-4 items-baseline">
                    <dt className="text-lime/60 flex-shrink-0 whitespace-nowrap">평일</dt>
                    <dd className="text-lime-soft/85">오전 10:00 — 오후 9:00</dd>
                  </div>
                  <div className="flex gap-4 items-baseline">
                    <dt className="text-lime/60 flex-shrink-0 whitespace-nowrap">주말 · 공휴일</dt>
                    <dd className="text-lime-soft/85">오전 11:00 — 오후 8:00</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="border-t border-white/10 my-7" />

            {/* 연락처 */}
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 mt-0.5">
                <svg
                  width="18" height="18" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="1.75"
                  strokeLinecap="round" strokeLinejoin="round"
                  className="text-lime" aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.18 2 2 0 0 1 3.62 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 5.49 5.49l.95-.96a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <h3 className="font-display font-semibold text-xs tracking-widest uppercase text-lime/70 mb-2">
                  연락처
                </h3>
                <p className="text-lime-soft/85 text-sm md:text-base">000-0000-0000 (임시)</p>
                <p className="mt-1 text-sm md:text-base text-lime/60">greenbite@example.com (임시)</p>
              </div>
            </div>

          </div>

        </div>
      </div>

      {activeLink && <DemoModal link={activeLink} onClose={closeModal} />}
    </section>
  );
}
