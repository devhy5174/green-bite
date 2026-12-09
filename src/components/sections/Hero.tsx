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
  const hintRef = useRef<HTMLDivElement>(null);
  const [prefersReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useGSAP(() => {
    if (prefersReduced) return;

    const section = sectionRef.current;
    const wrapper = wrapperRef.current;
    if (!section || !wrapper) return;

    // lg(1024px) 미만은 모바일/태블릿 설정 사용
    const isMobile = window.innerWidth < 1024;
    // 고정 헤더 높이: md(768px) 이상은 h-20(80px), 미만은 h-16(64px)
    const headerH = window.innerWidth >= 768 ? 80 : 64;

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
    gsap.set(hintRef.current, { opacity: 1 });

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

    // 스크롤 시작 즉시 힌트 페이드아웃 (역스크롤 시 자동 복원)
    tl.to(hintRef.current, { opacity: 0, duration: 0.12, ease: 'power1.in' }, 0);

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
        min-h-[calc(100dvh-4rem)] md:min-h-[82vh] lg:min-h-[calc(100dvh-5rem)]
        flex flex-col justify-center
        py-5 md:py-10 lg:py-6
        bg-background
      "
    >
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-14 items-center max-w-5xl mx-auto">

          {/* ── 왼쪽: 애니메이션 원형 영역 ── */}
          <div className="flex justify-center pt-2 pb-12 lg:py-2">
            <div
              ref={wrapperRef}
              className="relative w-[80%] lg:w-[90%] min-w-[240px] max-w-[400px] lg:max-w-[420px] mx-auto aspect-square"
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
                  <>
                    <img
                      ref={emptyPlateRef}
                      src={emptyPlate}
                      alt="빈 접시"
                      className="w-full h-full object-cover"
                    />

                    {/* 스크롤 힌트 — 빈 접시 중앙 */}
                    <div
                      ref={hintRef}
                      className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
                      style={{ zIndex: 15 }}
                      aria-hidden="true"
                    >
                      <span className="font-display font-semibold text-[10px] md:text-[13px] tracking-[0.2em] uppercase text-primary/60">
                        Scroll to discover
                      </span>
                      <span className="font-body text-[10px] md:text-[12px] text-primary/50 mt-1 tracking-tight">
                        스크롤로 신선함을 채워보세요
                      </span>
                      <div className="mt-2 md:mt-3 text-primary/45 animate-bounce">
                        <svg width="14" height="14" className="md:w-4 md:h-4" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="7" y1="1" x2="7" y2="13" />
                          <polyline points="3,9 7,13 11,9" />
                        </svg>
                      </div>
                    </div>
                  </>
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

          {/* ── 오른쪽(태블릿↑에선 아래): 텍스트 콘텐츠 ── */}
          <div className="text-center lg:text-left">
            <span className="font-script text-2xl text-accent">
              Farm Fresh
            </span>

            <h1 className="mt-2 font-display font-black leading-none tracking-tight text-primary text-3xl min-[380px]:text-4xl sm:text-5xl xl:text-6xl">
              FRESH FOOD,<br />
              FRESH MOOD.
            </h1>

            <p className="mt-3 md:mt-5 text-base md:text-[1.05rem] text-muted leading-relaxed">
              신선한 채소와 풍성한 재료로 만드는 건강한 한 끼.<br />
              매일 아침 직접 손질해 준비합니다.
            </p>

            <div className="mt-4 lg:mt-6 flex flex-wrap gap-2 lg:gap-3 justify-center lg:justify-start">
              <a
                href="#menu"
                className="group inline-flex items-center gap-2 bg-primary text-lime px-5 py-2.5 md:px-7 md:py-4 rounded-button font-display font-semibold text-sm tracking-wide hover:opacity-90 transition-opacity min-h-[40px] md:min-h-[44px]"
              >
                메뉴 둘러보기
                <svg
                  width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  <line x1="3" y1="8" x2="13" y2="8" />
                  <polyline points="9,4 13,8 9,12" />
                </svg>
              </a>
              <a
                href="#brand"
                className="inline-flex items-center border-2 border-primary text-primary px-5 py-2.5 md:px-7 md:py-4 rounded-button font-display font-semibold text-sm tracking-wide hover:bg-primary hover:text-lime transition-colors min-h-[40px] md:min-h-[44px]"
              >
                브랜드 소개
              </a>
            </div>

            <div className="mt-4 pt-4 lg:mt-6 lg:pt-6 border-t border-border flex flex-wrap gap-4 lg:gap-10 justify-center lg:justify-start">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-lime flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div>
                  <p className="font-display font-semibold text-sm md:text-base text-primary">신선한 재료</p>
                  <p className="text-xs md:text-sm text-muted mt-0.5">매일 직접 손질</p>
                </div>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-orange/15 flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <p className="font-display font-semibold text-sm md:text-base text-primary">당일 준비</p>
                  <p className="text-xs md:text-sm text-muted mt-0.5">아침마다 신선하게</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
