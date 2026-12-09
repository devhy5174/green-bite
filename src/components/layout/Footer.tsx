import { useDemoModal } from '../../hooks/useDemoModal';
import DemoModal from '../ui/DemoModal';

const NAV_LINKS = [
  { href: '#brand',   label: '브랜드 소개' },
  { href: '#menu',    label: '대표 메뉴' },
  { href: '#space',   label: '매장 공간' },
  { href: '#contact', label: '방문 및 문의' },
];

export default function Footer() {
  const { activeLink, handleLinkClick, closeModal } = useDemoModal();

  return (
    <footer className="bg-primary">
      <div className="page-container py-10 md:py-14">
        <div className="flex flex-col items-center text-center">

          {/* 로고 */}
          <a
            href="#"
            className="font-display font-black text-2xl tracking-tight text-lime hover:text-lime/80 transition-colors"
            aria-label="GREEN BITE 홈"
          >
            GREEN BITE
          </a>

          {/* 슬로건 */}
          <p className="mt-2 font-script text-lg text-lime/65">
            Fresh Food, Fresh Mood.
          </p>

          {/* 메뉴 링크 */}
          <nav
            className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2"
            aria-label="푸터 주요 메뉴"
          >
            {NAV_LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-sm text-lime-soft/80 hover:text-lime transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* SNS 아이콘 */}
          <div className="mt-5 flex gap-2.5">
            <button
              type="button"
              onClick={() => handleLinkClick('instagram')}
              className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-lime/60 hover:text-lime hover:border-lime/40 transition-colors"
              aria-label="인스타그램"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4.5" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('naverPlace')}
              className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-lime/60 hover:text-lime hover:border-lime/40 transition-colors"
              aria-label="네이버 플레이스"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </button>
          </div>

          {/* 구분선 */}
          <div className="mt-8 w-full border-t border-white/10" />

          {/* 사업자 정보 + 연락처 */}
          <address className="mt-5 not-italic max-w-xl w-full">
            <p className="text-xs text-lime-soft/60 leading-relaxed">
              상호: GREEN BITE (임시)&ensp;·&ensp;대표자: 홍길동 (임시)&ensp;·&ensp;사업자등록번호: 000-00-00000 (임시)
            </p>
            <p className="mt-1.5 text-xs text-lime-soft/60 leading-relaxed">
              서울특별시 강남구 테헤란로 123 그린빌딩 1층 (임시)&ensp;·&ensp;<a href="tel:000-0000-0000" className="hover:text-lime-soft transition-colors">000-0000-0000 (임시)</a>&ensp;·&ensp;<a href="mailto:greenbite@example.com" className="hover:text-lime-soft transition-colors">greenbite@example.com (임시)</a>
            </p>
          </address>

          {/* 저작권 + 약관 */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-lime-soft/40">
            <button
              type="button"
              className="hover:text-lime-soft/70 transition-colors"
            >
              개인정보처리방침
            </button>
            <span className="text-white/15 select-none" aria-hidden="true">|</span>
            <button
              type="button"
              className="hover:text-lime-soft/70 transition-colors"
            >
              이용약관
            </button>
            <span className="text-white/15 select-none" aria-hidden="true">|</span>
            <span>© 2026 GREEN BITE. All rights reserved.</span>
          </div>

        </div>
      </div>

      {activeLink && <DemoModal link={activeLink} onClose={closeModal} />}
    </footer>
  );
}
