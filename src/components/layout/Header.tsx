import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { href: '#brand',   label: '브랜드' },
  { href: '#menu',    label: '메뉴' },
  { href: '#space',   label: '공간' },
  { href: '#contact', label: '문의' },
] as const;

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-16 md:h-20 bg-surface/95 backdrop-blur-sm border-b border-border">
        <div className="page-container h-full flex items-center justify-between">
          {/* 로고 */}
          <a
            href="#"
            className="font-display font-black text-xl tracking-tight text-primary"
            aria-label="GREEN BITE 홈"
          >
            GREEN BITE
          </a>

          {/* 데스크톱 내비게이션 */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="주요 메뉴">
            {NAV_LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-sm font-medium text-text hover:text-accent transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* 모바일 햄버거 버튼 */}
          <button
            className="lg:hidden flex flex-col justify-center items-center w-11 h-11 gap-[5px]"
            onClick={() => setIsOpen(true)}
            aria-label="메뉴 열기"
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
          >
            <span className="w-6 h-0.5 bg-text block rounded-full" />
            <span className="w-6 h-0.5 bg-text block rounded-full" />
            <span className="w-4 h-0.5 bg-text block rounded-full self-start" />
          </button>
        </div>
      </header>

      {/*
        모바일 내비게이션 오버레이 — header 바깥에 위치.
        header의 backdrop-filter가 stacking context를 만들어
        내부 fixed 요소가 viewport 전체를 덮지 못하는 문제 방지.
      */}
      {isOpen && (
        <div
          id="mobile-nav"
          className="lg:hidden fixed inset-0 z-[60] bg-surface flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="모바일 메뉴"
        >
          {/* 오버레이 헤더 행 */}
          <div className="page-container h-16 flex items-center justify-between flex-shrink-0 border-b border-border">
            <a
              href="#"
              className="font-display font-black text-xl tracking-tight text-primary"
              onClick={() => setIsOpen(false)}
            >
              GREEN BITE
            </a>
            <button
              className="flex items-center justify-center w-11 h-11 text-text"
              onClick={() => setIsOpen(false)}
              aria-label="메뉴 닫기"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* 내비게이션 링크 */}
          <nav
            className="flex-1 flex flex-col items-center justify-center gap-10"
            aria-label="모바일 주요 메뉴"
          >
            {NAV_LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="font-display text-4xl font-bold text-primary"
                onClick={() => setIsOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
