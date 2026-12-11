import { useState, useEffect, useRef } from 'react';
import { MessageCircle, Phone, Mail, X } from 'lucide-react';
import DemoModal from './DemoModal';
import { DEMO_MODE, FLOATING_CHANNELS, type FloatingChannelConfig } from '../../data/links';

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return reduced;
}

const CHANNEL_ICONS = {
  messageCircle: MessageCircle,
  phone: Phone,
  mail: Mail,
} as const;

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState<FloatingChannelConfig | null>(null);
  const [bodyLocked, setBodyLocked] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  // 드로어·모달 활성화(body overflow: hidden) 시 버튼 숨김
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const locked = document.body.style.overflow === 'hidden';
      if (locked) setIsOpen(false);
      setBodyLocked(locked);
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['style'] });
    return () => observer.disconnect();
  }, []);

  // ESC 키로 닫기
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen]);

  // 외부 클릭으로 닫기
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handler);
    return () => document.removeEventListener('pointerdown', handler);
  }, [isOpen]);

  const handleChannelClick = (channel: FloatingChannelConfig) => {
    setIsOpen(false);
    if (DEMO_MODE) {
      setActiveLink(channel);
      return;
    }
    if (!channel.href) return;
    if (channel.type === 'tel') {
      window.location.href = `tel:${channel.href}`;
    } else if (channel.type === 'mailto') {
      window.location.href = `mailto:${channel.href}`;
    } else {
      window.open(channel.href, '_blank', 'noopener,noreferrer');
    }
  };

  // 데모 모드: 전체 표시 / 운영 모드: href 등록된 채널만 표시
  const visibleChannels = FLOATING_CHANNELS.filter(ch => DEMO_MODE || !!ch.href);
  if (visibleChannels.length === 0) return null;

  const n = visibleChannels.length;

  return (
    <>
      {/* 플로팅 컨테이너 */}
      <div
        ref={containerRef}
        className={`
          fixed bottom-6 right-5 z-[200]
          flex flex-col items-end gap-3
          transition-opacity duration-200
          md:bottom-8 md:right-8
          ${bodyLocked ? 'opacity-0 pointer-events-none' : 'opacity-100'}
        `}
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        {/* 메뉴 아이템 목록 */}
        <div
          id="floating-contact-menu"
          className="flex flex-col items-end gap-2.5"
          aria-hidden={!isOpen}
        >
          {visibleChannels.map((channel, index) => {
            const Icon = CHANNEL_ICONS[channel.iconKey];
            // 열릴 때: 아래(버튼 근처)에서 위로 순차 등장
            const openDelay  = reducedMotion ? '0s' : `${(n - 1 - index) * 0.06}s`;
            // 닫힐 때: 위에서 아래로 순차 사라짐
            const closeDelay = reducedMotion ? '0s' : `${index * 0.04}s`;
            const delay = isOpen ? openDelay : closeDelay;
            return (
              // 래퍼 div — opacity + translateY 애니메이션 (stagger 딜레이 적용)
              <div
                key={channel.id}
                className={isOpen
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-3 pointer-events-none'}
                style={{
                  transition: reducedMotion
                    ? 'none'
                    : `opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1) ${delay},
                       transform 0.3s cubic-bezier(0.22, 1, 0.36, 1) ${delay}`,
                }}
              >
                {/* Pill 버튼 — hover/active 인터랙션 */}
                <button
                  onClick={() => handleChannelClick(channel)}
                  tabIndex={isOpen ? 0 : -1}
                  className="
                    flex items-center gap-2.5 bg-white rounded-full
                    pl-4 pr-3.5 h-11
                    text-sm font-medium text-text
                    border border-border/70 shadow-sm
                    hover:border-accent/70 hover:text-accent hover:-translate-y-0.5 hover:shadow
                    active:scale-[0.97]
                    whitespace-nowrap
                    transition-[border-color,color,box-shadow,transform] duration-150
                  "
                  aria-label={channel.label}
                >
                  <span>{channel.label}</span>
                  <Icon size={15} strokeWidth={1.75} aria-hidden={true} />
                </button>
              </div>
            );
          })}
        </div>

        {/* FAB 메인 버튼 */}
        <button
          onClick={() => setIsOpen(prev => !prev)}
          className="
            w-14 h-14 rounded-full bg-primary text-white
            flex items-center justify-center flex-shrink-0
            shadow-[0_4px_16px_rgba(41,69,42,0.30)]
            hover:bg-accent hover:-translate-y-0.5
            active:scale-95
            transition-[background-color,transform,box-shadow] duration-200
            md:w-16 md:h-16
          "
          aria-label={isOpen ? '상담 메뉴 닫기' : '상담 문의'}
          aria-expanded={isOpen}
          aria-controls="floating-contact-menu"
        >
          {/* 말풍선 ↔ X 크로스페이드 */}
          <span className="relative block w-[22px] h-[22px]">
            <MessageCircle
              size={22}
              strokeWidth={2}
              aria-hidden={true}
              className={`absolute inset-0 transition-[opacity,transform] duration-150
                ${isOpen ? 'opacity-0 scale-50' : 'opacity-100 scale-100'}`}
            />
            <X
              size={22}
              strokeWidth={2.5}
              aria-hidden={true}
              className={`absolute inset-0 transition-[opacity,transform] duration-150
                ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
            />
          </span>
        </button>
      </div>

      {/* 데모 모달 */}
      {activeLink && (
        <DemoModal link={activeLink} onClose={() => setActiveLink(null)} />
      )}
    </>
  );
}
