import { NAV_LINKS } from '../../data/navigation';
import { SITE } from '../../data/site';
import { SITE_LINKS, DEMO_MODE, type LinkId } from '../../data/links';
import { useDemoModal } from '../../hooks/useDemoModal';
import DemoModal from '../ui/DemoModal';

// 푸터 SNS 아이콘 맵 (14×14)
const SNS_ICONS: Record<string, React.ReactElement> = {
  naverPlace: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  instagram: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  ),
  youtube: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.97C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.97A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" />
    </svg>
  ),
  kakao: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3C6.48 3 2 6.48 2 10.8c0 2.72 1.52 5.11 3.84 6.56L4.5 21l4.08-2.1c.46.07.93.1 1.42.1 5.52 0 10-3.48 10-7.8C20 6.48 17.52 3 12 3z" />
    </svg>
  ),
};

// 주소 한 줄 표시 (줄바꿈 제거)
const addressOneLiner = SITE.business.address.replace(/\n/g, ' ');

// 표시할 SNS 링크: showInSNS가 true이고, 데모모드이거나 href가 있는 것
const SNS_LINKS = Object.values(SITE_LINKS).filter(
  link => link.showInSNS && (DEMO_MODE || link.href),
);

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
            aria-label={`${SITE.name} 홈`}
          >
            {SITE.name}
          </a>

          {/* 슬로건 */}
          <p className="mt-2 font-script text-lg text-lime/65">
            {SITE.slogan}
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

          {/* SNS 아이콘 — 표시할 항목이 있을 때만 렌더링 */}
          {SNS_LINKS.length > 0 && (
            <div className="mt-5 flex gap-2.5">
              {SNS_LINKS.map(link => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id as LinkId)}
                  className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-lime/60 hover:text-lime hover:border-lime/40 transition-colors"
                  aria-label={link.modalTitle}
                >
                  {SNS_ICONS[link.id]}
                </button>
              ))}
            </div>
          )}

          {/* 구분선 */}
          <div className="mt-8 w-full border-t border-white/10" />

          {/* 사업자 정보 + 연락처 */}
          <address className="mt-5 not-italic max-w-xl w-full">
            <p className="text-xs text-lime-soft/60 leading-relaxed">
              상호: {SITE.business.name}&ensp;·&ensp;대표자: {SITE.business.ceo}&ensp;·&ensp;사업자등록번호: {SITE.business.registration}
            </p>
            <p className="mt-1.5 text-xs text-lime-soft/60 leading-relaxed">
              {addressOneLiner}&ensp;·&ensp;
              <a href={`tel:${SITE.business.tel}`} className="hover:text-lime-soft transition-colors">{SITE.business.tel}</a>&ensp;·&ensp;
              <a href={`mailto:${SITE.business.email}`} className="hover:text-lime-soft transition-colors">{SITE.business.email}</a>
            </p>
          </address>

          {/* 저작권 + 약관 */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-lime-soft/40">
            {SITE.policies.map((policy, i) => (
              <span key={policy.label} className="contents">
                {i > 0 && (
                  <span className="text-white/15 select-none" aria-hidden="true">|</span>
                )}
                {policy.href ? (
                  <a href={policy.href} className="hover:text-lime-soft/70 transition-colors">
                    {policy.label}
                  </a>
                ) : (
                  <button type="button" className="hover:text-lime-soft/70 transition-colors">
                    {policy.label}
                  </button>
                )}
              </span>
            ))}
            <span className="text-white/15 select-none" aria-hidden="true">|</span>
            <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
          </div>

        </div>
      </div>

      {activeLink && <DemoModal link={activeLink} onClose={closeModal} />}
    </footer>
  );
}
