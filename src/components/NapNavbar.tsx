import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { type CountdownState } from '../hooks/useCountdown';

interface NapNavbarProps {
  countdown: CountdownState;
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
}

const NAV_LINKS = [
  { label: '왜 에이브로인가', href: '#pain-points' },
  { label: '단일 로드맵', href: '#pillar-1' },
  { label: '수익 구간', href: '#pillar-2' },
  { label: 'AI 도구', href: '#pillar-3' },
  { label: '멤버스 혜택', href: '#membership' },
];

export default function NapNavbar({ countdown, onOpenModal }: NapNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setDrawerOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-black/8 text-[#111111]'
            : 'bg-gradient-to-b from-black/65 via-black/30 to-transparent text-white'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Clean Single-Element Geometric Brand Wordmark (mirrors lowercase napnap) */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-brand text-[26px] sm:text-[28px] font-black tracking-[-0.04em] leading-none whitespace-nowrap shrink-0 select-none"
            aria-label="avro 홈"
          >
            avro
          </a>

          {/* Zone 2: Desktop Concise Single-Line Nav Links */}
          <nav
            aria-label="주요 메뉴"
            className="hidden md:flex items-center gap-7 text-[14px] font-bold"
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className={`transition-opacity hover:opacity-70 cursor-pointer whitespace-nowrap shrink-0 ${
                  scrolled ? 'text-[#222222]' : 'text-white/95'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Single Primary Acid-Lime CTA + Countdown Tooltip (on hero) + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 shrink-0 relative">
            <div className="relative">
              <button
                type="button"
                onClick={() => onOpenModal({ mode: 'onboarding' })}
                className="px-4 sm:px-5 py-2 rounded-full bg-[#BBFF1A] hover:bg-[#AEF212] text-[#111111] text-[13px] font-extrabold transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
              >
                에이브로 사전 신청
              </button>

              {/* Floating Live Countdown Tooltip below Header CTA (Exact napnap Hero Header Detail) */}
              {!scrolled && (
                <div className="pointer-events-none absolute right-0 top-[calc(100%+10px)] flex flex-col items-end">
                  <div className="relative bg-[#161618]/92 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap shadow-lg border border-white/10">
                    <span
                      className="absolute -top-1.5 right-6 w-3 h-3 bg-[#161618]/92 rotate-45 border-l border-t border-white/10"
                      aria-hidden="true"
                    />
                    <span className="relative z-10 text-[#BBFF1A] tabular-nums">
                      {countdown.formatted}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="메뉴 열기"
              className={`md:hidden p-2 rounded-lg transition-colors cursor-pointer ${
                scrolled
                  ? 'text-[#111111] hover:bg-black/5'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Over Navigation Drawer (Mobile / Quick Menu) */}
      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[320px] bg-[#0A0A0A] text-white h-full p-6 flex flex-col justify-between border-l border-white/10"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <span className="font-brand text-[26px] font-black tracking-[-0.04em] text-white">
                  avro
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="메뉴 닫기"
                  className="p-1.5 text-white/70 hover:text-white cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="py-6 space-y-2">
                {NAV_LINKS.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className="w-full flex items-center justify-between px-3 py-3.5 rounded-xl text-left text-[17px] font-extrabold text-white/90 hover:bg-white/8 hover:text-[#BBFF1A] transition-colors cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50" />
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-white/10 space-y-3">
              <div className="text-center text-xs font-bold text-[#BBFF1A] tabular-nums">
                {countdown.formatted}
              </div>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenModal({ mode: 'onboarding' });
                }}
                className="w-full py-3.5 rounded-full bg-[#BBFF1A] hover:bg-[#AEF212] text-[#111111] text-[15px] font-black cursor-pointer transition-colors"
              >
                에이브로 사전 신청하기
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
