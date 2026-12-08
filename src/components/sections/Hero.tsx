import ImageWithFallback from '../ui/ImageWithFallback';
import { IMAGES } from '../../data/images';

export default function Hero() {
  return (
    <section
      id="home"
      className="
        min-h-[calc(100dvh-4rem)] md:min-h-[calc(100dvh-5rem)]
        flex flex-col justify-center
        py-10 md:py-12
        bg-background
      "
    >
      <div className="page-container">
        {/*
          max-w-5xl mx-auto 로 콘텐츠를 가운데 압축
          grid-cols-[1fr_1.3fr] : 원형 이미지 < 텍스트 비율
        */}
        {/*
          min-[860px]: 에서 2단 전환 — lg(1024px) 대신 낮춰서
          1000px 이하 단일컬럼 문제 해소
        */}
        <div className="grid grid-cols-1 min-[860px]:grid-cols-[1fr_1.3fr] gap-10 items-center max-w-5xl mx-auto">

          {/* ── 왼쪽: 원형 이미지 ── */}
          <div className="flex justify-center py-6">
            {/*
              통합 래퍼: 이 div 크기를 기준으로
              라임 서클과 음식 이미지를 동시에 비례 조정.
              이전 버그: 라임 서클이 컬럼 전체 너비 기준 w-[90%]여서
              단일 컬럼 너비가 커질수록 혼자 비대해졌음.
            */}
            <div className="relative w-[70%] min-[860px]:w-[85%] max-w-[320px] min-[860px]:max-w-[380px] mx-auto aspect-square">
              {/* 라임 배경 서클 — 래퍼 기준 scale-[1.22] */}
              <div
                className="absolute inset-0 rounded-full bg-lime opacity-70 scale-[1.22] pointer-events-none"
                aria-hidden="true"
              />
              {/* 음식 이미지 — 래퍼를 가득 채움 */}
              <div className="absolute inset-0 rounded-full overflow-hidden z-10 shadow-xl">
                <ImageWithFallback
                  src={IMAGES.hero}
                  alt="신선한 샐러드"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* ── 오른쪽: 텍스트 콘텐츠 ── */}
          <div>
            {/* 스크립트 레이블 */}
            <span className="font-script text-2xl text-accent">
              Farm Fresh
            </span>

            {/* 헤드라인 */}
            <h1 className="mt-2 font-display font-black leading-none tracking-tight text-primary text-5xl sm:text-6xl lg:text-5xl xl:text-6xl">
              FRESH FOOD,<br />
              FRESH MOOD.
            </h1>

            {/* 서브텍스트 */}
            <p className="mt-5 text-base md:text-[1.05rem] text-muted leading-relaxed">
              신선한 채소와 풍성한 재료로 만드는 건강한 한 끼.<br />
              매일 아침 직접 손질해 준비합니다.
            </p>

            {/* 버튼 */}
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

            {/* 기능 뱃지 */}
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
