import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface WebNavbarProps {
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
}

export default function WebNavbar({ onOpenModal }: WebNavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200'
            : 'bg-white border-b border-slate-100'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element clean wordmark */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-xl font-extrabold tracking-tight text-[#0052CC] whitespace-nowrap shrink-0 cursor-pointer"
          >
            AVRO
          </button>

          {/* Zone 2: 5 concise single-line menu links (ebsai.co.kr learning IA) */}
          <nav
            aria-label="주요 메뉴"
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600"
          >
            <button
              type="button"
              onClick={() => scrollTo('tracks')}
              className="hover:text-[#0052CC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              마스터 클래스
            </button>
            <button
              type="button"
              onClick={() => scrollTo('practice-lab')}
              className="hover:text-[#0052CC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              AI 실습실
            </button>
            <button
              type="button"
              onClick={() => scrollTo('diagnosis')}
              className="hover:text-[#0052CC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              트랙 진단
            </button>
            <button
              type="button"
              onClick={() => scrollTo('onboarding')}
              className="hover:text-[#0052CC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              1:1 온보딩
            </button>
            <button
              type="button"
              onClick={() => scrollTo('faq')}
              className="hover:text-[#0052CC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              FAQ
            </button>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal({ mode: 'onboarding' })}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#0052CC] hover:bg-[#003F9E] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              무료 온보딩 상담
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-700 hover:text-slate-900 cursor-pointer"
              aria-label="메뉴 열기"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-x-0 top-16 z-40 bg-white border-b border-slate-200 px-5 py-5 md:hidden shadow-lg">
          <nav className="flex flex-col gap-3 text-sm font-semibold text-slate-700">
            <button
              type="button"
              onClick={() => scrollTo('tracks')}
              className="text-left py-2 hover:text-[#0052CC] cursor-pointer"
            >
              마스터 클래스
            </button>
            <button
              type="button"
              onClick={() => scrollTo('practice-lab')}
              className="text-left py-2 hover:text-[#0052CC] cursor-pointer"
            >
              AI 실습실
            </button>
            <button
              type="button"
              onClick={() => scrollTo('diagnosis')}
              className="text-left py-2 hover:text-[#0052CC] cursor-pointer"
            >
              트랙 진단
            </button>
            <button
              type="button"
              onClick={() => scrollTo('onboarding')}
              className="text-left py-2 hover:text-[#0052CC] cursor-pointer"
            >
              1:1 온보딩
            </button>
            <button
              type="button"
              onClick={() => scrollTo('faq')}
              className="text-left py-2 hover:text-[#0052CC] cursor-pointer"
            >
              FAQ
            </button>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenModal({ mode: 'onboarding' });
              }}
              className="mt-2 w-full py-2.5 rounded-lg bg-[#0052CC] text-white text-sm font-semibold text-center cursor-pointer"
            >
              무료 온보딩 상담
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
