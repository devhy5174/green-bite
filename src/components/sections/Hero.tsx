import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INGREDIENTS, emptyPlate, salad } from '../../data/ingredients';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const ingredientRefs = useRef<(HTMLImageElement | null)[]>([]);
  const emptyPlateRef = useRef<HTMLImageElement>(null);
  const saladRef = useRef<HTMLImageElement>(null);
  const [prefersReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useGSAP(() => {
    if (prefersReduced) return;

    const section = sectionRef.current;
    const wrapper = wrapperRef.current;
    if (!section || !wrapper) return;

    const isMobile = window.innerWidth < 860;
    // 고정 헤더 높이 (rem → px)
    const headerH = isMobile ? 64 : 80;

    // ── 초기 상태 세팅 ──────────────────────────────────────────────
    const wSize = wrapper.offsetWidth;

    INGREDIENTS.forEach((ing, i) => {
      const el = ingredientRefs.current[i];
      if (!el) return;
      const size = (ing.startSize / 100) * wSize;
      gsap.set(el, {
        width: size,
        height: size,
        x: (ing.startX / 100) * wSize,
        y: (ing.startY / 100) * wSize,
        rotation: ing.startRotation,
        opacity: ing.startOpacity,
        xPercent: -50,
        yPercent: -50,
        position: 'absolute',
        left: '50%',
        top: '50%',
      });
    });

    gsap.set(emptyPlateRef.current, { opacity: 1 });
    gsap.set(saladRef.current, { opacity: 0 });

    // ── 메인 타임라인 ───────────────────────────────────────────────
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        // 헤더 높이만큼 offset → 페이지 로드 직후부터 핀 활성화, 갑작스러운 jump 방지
        start: `top ${headerH}px`,
        end: isMobile ? '+=100%' : '+=180%',
        pin: true,
        pinSpacing: true,
        scrub: isMobile ? true : 0.6,  // 모바일: 즉각 반응, PC: 부드러운 tween
        invalidateOnRefresh: true,     // 주소창 숨김/표시 시 재계산
      },
    });

    // 각 식재료를 순서대로 접시 위로 이동
    INGREDIENTS.forEach((ing, i) => {
      const el = ingredientRefs.current[i];
      if (!el) return;
      const finalSize = (ing.finalSize / 100) * wSize;

      tl.to(
        el,
        {
          x: (ing.finalX / 100) * wSize,
          y: (ing.finalY / 100) * wSize,
          width: finalSize,
          height: finalSize,
          rotation: ing.finalRotation,
          opacity: 1,
          duration: 0.35,
          ease: 'power2.out',
        },
        ing.delay
      );
    });

    // 마지막: 빈 접시 → 완성 샐러드 페이드
    tl.to(
      emptyPlateRef.current,
      { opacity: 0, duration: 0.2, ease: 'power1.inOut' },
      0.72
    )
      .to(
        ingredientRefs.current.filter(Boolean),
        { opacity: 0, duration: 0.2, ease: 'power1.inOut' },
        0.72
      )
      .to(
        saladRef.current,
        { opacity: 1, duration: 0.25, ease: 'power1.inOut' },
        0.78
      );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      id="home"
      className="
        min-h-[calc(100dvh-4rem)] md:min-h-[calc(100dvh-5rem)]
        flex flex-col justify-center
        py-10 md:py-12
        bg-background
      "
    >
      <div className="page-container">
        <div className="grid grid-cols-1 min-[860px]:grid-cols-[1fr_1.3fr] gap-10 items-center max-w-5xl mx-auto">

          {/* ── 왼쪽: 애니메이션 원형 영역 ── */}
          <div className="flex justify-center py-6">
            <div
              ref={wrapperRef}
              className="relative w-[70%] min-[860px]:w-[85%] max-w-[320px] min-[860px]:max-w-[380px] mx-auto aspect-square"
            >
              {/* 라임 배경 서클 */}
              <div
                className="absolute inset-0 rounded-full bg-lime opacity-70 scale-[1.22] pointer-events-none"
                aria-hidden="true"
              />

              {/* 빈 접시 — z-10 */}
              <div className="absolute inset-0 rounded-full overflow-hidden z-10 shadow-xl">
                {prefersReduced ? (
                  <img src={salad} alt="신선한 샐러드" className="w-full h-full object-cover" />
                ) : (
                  <img
                    ref={emptyPlateRef}
                    src={emptyPlate}
                    alt="빈 접시"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* 식재료들 — z-20, 접시 위에 올라옴 */}
              {!prefersReduced && (
                <div className="absolute inset-0 z-20 pointer-events-none" aria-hidden="true">
                  {INGREDIENTS.map((ing, i) => (
                    <img
                      key={ing.id}
                      ref={(el) => { ingredientRefs.current[i] = el; }}
                      src={ing.src}
                      alt={ing.alt}
                      className="select-none object-contain"
                      style={{ position: 'absolute', left: '50%', top: '50%' }}
                    />
                  ))}
                </div>
              )}

              {/* 완성 샐러드 — z-30, 마지막 페이드인 */}
              {!prefersReduced && (
                <div className="absolute inset-0 rounded-full overflow-hidden z-30 shadow-xl pointer-events-none">
                  <img
                    ref={saladRef}
                    src={salad}
                    alt="신선한 샐러드"
                    className="w-full h-full object-cover"
                    style={{ opacity: 0 }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* ── 오른쪽: 텍스트 콘텐츠 (변경 없음) ── */}
          <div>
            <span className="font-script text-2xl text-accent">
              Farm Fresh
            </span>

            <h1 className="mt-2 font-display font-black leading-none tracking-tight text-primary text-5xl sm:text-6xl lg:text-5xl xl:text-6xl">
              FRESH FOOD,<br />
              FRESH MOOD.
            </h1>

            <p className="mt-5 text-base md:text-[1.05rem] text-muted leading-relaxed">
              신선한 채소와 풍성한 재료로 만드는 건강한 한 끼.<br />
              매일 아침 직접 손질해 준비합니다.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 bg-primary text-lime px-7 py-4 rounded-button font-display font-semibold text-sm tracking-wide hover:opacity-90 transition-opacity min-h-[44px]"
              >
                메뉴 둘러보기
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="3" y1="8" x2="13" y2="8" />
                  <polyline points="9,4 13,8 9,12" />
                </svg>
              </a>
              <a
                href="#brand"
                className="inline-flex items-center border-2 border-primary text-primary px-7 py-4 rounded-button font-display font-semibold text-sm tracking-wide hover:bg-primary hover:text-lime transition-colors min-h-[44px]"
              >
                브랜드 소개
              </a>
            </div>

            <div className="mt-6 pt-6 border-t border-border flex flex-wrap gap-6 md:gap-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-lime flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-primary">신선한 재료</p>
                  <p className="text-xs text-muted mt-0.5">매일 직접 손질</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange/15 flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-primary">당일 준비</p>
                  <p className="text-xs text-muted mt-0.5">아침마다 신선하게</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
