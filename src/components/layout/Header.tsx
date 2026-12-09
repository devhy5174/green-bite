import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { href: '#brand',   label: '브랜드', en: 'Brand' },
  { href: '#menu',    label: '메뉴',   en: 'Menu' },
  { href: '#space',   label: '공간',   en: 'Space' },
  { href: '#contact', label: '문의',   en: 'Contact' },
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
      {/* ── 헤더 ── */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 md:h-20 bg-background/95 backdrop-blur-sm">
        <div className="page-container h-full flex items-center justify-between">
          <a
            href="#"
            className="font-display font-black text-xl tracking-tight text-primary hover:text-accent transition-colors duration-300"
            aria-label="GREEN BITE 홈"
          >
            GREEN BITE
          </a>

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

          <button
            className="lg:hidden flex flex-col justify-center items-center w-11 h-11 gap-[5px]"
            onClick={() => setIsOpen(true)}
            aria-label="메뉴 열기"
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
          >
            <span className="w-6 h-0.5 bg-text block rounded-full" />
            <span className="w-6 h-0.5 bg-text block rounded-full" />
            <span className="w-6 h-0.5 bg-text block rounded-full" />
          </button>
        </div>
      </header>

      {/*
        드로어 — header 바깥에 위치 (backdrop-filter stacking context 회피).
        항상 DOM에 존재하고 transform으로 열고 닫음 → 슬라이드 트랜지션 가능.
      */}

      {/* 백드롭 */}
      <div
        className={`lg:hidden fixed inset-0 z-[59] bg-primary/20 backdrop-blur-[2px]
          transition-opacity duration-300
          ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* 드로어 패널 */}
      <div
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="모바일 메뉴"
        aria-hidden={!isOpen}
        className={`lg:hidden fixed top-0 right-0 h-full z-[60] w-72 sm:w-80
          bg-background flex flex-col
          transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* 드로어 헤더 */}
        <div className="h-16 md:h-20 flex items-center justify-between px-6 flex-shrink-0">
          <a
            href="#"
            className="font-display font-black text-lg tracking-tight text-primary"
            onClick={() => setIsOpen(false)}
          >
            GREEN BITE
          </a>
          <button
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-lime/50 text-primary transition-colors"
            onClick={() => setIsOpen(false)}
            aria-label="메뉴 닫기"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* 구분선 */}
        <div className="mx-6 h-px bg-border" />

        {/* 내비게이션 링크 */}
        <nav className="flex-1 flex flex-col px-6 pt-12 space-y-8 overflow-y-auto" aria-label="모바일 주요 메뉴">
          {NAV_LINKS.map(({ href, label, en }) => (
            <a
              key={href}
              href={href}
              className="group hover:pl-2 transition-all duration-200"
              onClick={() => setIsOpen(false)}
            >
              <p className="font-display font-bold text-2xl text-primary group-hover:text-accent transition-colors leading-tight">
                {label}
              </p>
              <p className="font-display text-xs text-muted tracking-widest uppercase mt-0.5">
                {en}
              </p>
            </a>
          ))}
        </nav>

        {/* 드로어 하단 */}
        <div className="px-6 py-8 flex-shrink-0">
          <div className="h-px bg-border mb-6" />
          <p className="font-script text-lg text-accent">Fresh Food, Fresh Mood.</p>
          <p className="text-xs text-muted/50 mt-1">© 2026 GREEN BITE</p>
        </div>
      </div>
    </>
  );
}
