import { useState, type FormEvent } from 'react';
import { Search, Menu, X } from 'lucide-react';

interface WebNavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit: (query: string) => void;
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
  onOpenDiagnosis: () => void;
}

const MAIN_NAV = [
  { label: '트랙 안내', href: '#hero-tracks', action: 'scroll' as const },
  { label: '마스터 클래스', href: '#curriculum', action: 'scroll' as const },
  { label: 'AI 실습', href: '#practice', action: 'scroll' as const },
  { label: '역량 진단', href: '#diagnosis', action: 'diagnosis' as const },
  { label: '1:1 온보딩', href: '#community', action: 'onboarding' as const },
  { label: '커뮤니티', href: '#community', action: 'scroll' as const },
];

export default function WebNavbar({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onOpenModal,
  onOpenDiagnosis,
}: WebNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit(searchQuery);
  };

  const handleNavClick = (item: (typeof MAIN_NAV)[number]) => {
    setMobileMenuOpen(false);
    if (item.action === 'diagnosis') {
      onOpenDiagnosis();
      return;
    }
    if (item.action === 'onboarding') {
      onOpenModal({ mode: 'onboarding' });
      return;
    }
    const target = document.querySelector(item.href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="w-full bg-white border-b border-[#E9ECEF] sticky top-0 z-40">
      {/* Top Dual-Tone Promo Banner (ebsai.co.kr signature top bar) */}
      <div className="w-full hidden sm:block">
        <div className="grid grid-cols-12 h-10 text-xs font-bold overflow-hidden">
          <button
            type="button"
            onClick={onOpenDiagnosis}
            className="col-span-7 bg-gradient-to-r from-[#8E7EF7] via-[#B4A7FC] to-[#D8CEFF] text-[#1F1754] px-6 flex items-center justify-end pr-8 hover:brightness-98 transition-all cursor-pointer"
          >
            <span className="truncate">
              왕초보 AI 수익화 무료 진단 오픈 · 나만의 첫 수익 트랙 확인하기
            </span>
          </button>
          <button
            type="button"
            onClick={() => onOpenModal({ mode: 'onboarding' })}
            className="col-span-5 bg-[#0C1022] text-[#E6FF4B] px-6 flex items-center justify-start pl-8 hover:bg-[#141A36] transition-colors cursor-pointer"
          >
            <span className="truncate">
              AI 수익 시대, 1:1 온보딩 컨설팅 신청 →
            </span>
          </button>
        </div>
      </div>

      {/* Main White Header Container */}
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        {/* Row 1: Right-aligned subtle utility links */}
        <div className="hidden md:flex items-center justify-end gap-4 pt-2.5 text-[11px] text-[#6B7280]">
          <button
            type="button"
            onClick={onOpenDiagnosis}
            className="hover:text-[#111827] transition-colors cursor-pointer whitespace-nowrap"
          >
            무료 진단
          </button>
          <button
            type="button"
            onClick={() => onOpenModal({ mode: 'class' })}
            className="hover:text-[#111827] transition-colors cursor-pointer whitespace-nowrap"
          >
            수강 신청
          </button>
          <a
            href="#community"
            className="hover:text-[#111827] transition-colors whitespace-nowrap"
          >
            공지사항
          </a>
          <button
            type="button"
            onClick={() => onOpenModal({ mode: 'onboarding' })}
            className="text-[#3B5BFF] font-semibold hover:underline cursor-pointer whitespace-nowrap"
          >
            이벤트
          </button>
          <a
            href="#footer-info"
            className="hover:text-[#111827] transition-colors whitespace-nowrap"
          >
            AVRO 소개
          </a>
        </div>

        {/* Row 2: Centered Logo + Right Search Bar */}
        <div className="relative flex items-center justify-between md:justify-center py-3 md:py-2.5">
          {/* Brand Wordmark (centered on desktop, left on mobile) */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-baseline gap-1 select-none whitespace-nowrap shrink-0"
            aria-label="AVRO AI 홈"
          >
            <span className="text-[26px] sm:text-[30px] font-black tracking-tighter leading-none bg-gradient-to-r from-[#F59E0B] via-[#F97316] to-[#10B981] bg-clip-text text-transparent">
              AI
            </span>
            <span className="text-[24px] sm:text-[28px] font-black tracking-tight leading-none text-[#1E293B]">
              에이브로
            </span>
          </a>

          {/* Right Rounded Search Input (Desktop) */}
          <form
            onSubmit={handleSubmit}
            className="hidden md:flex items-center absolute right-0 top-1/2 -translate-y-1/2"
          >
            <div className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="검색어 입력"
                aria-label="강좌 검색어 입력"
                className="w-[215px] h-9 pl-4 pr-9 rounded-full bg-[#F3F4F6] text-[13px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#3B5BFF]/30 focus:bg-white border border-transparent focus:border-[#3B5BFF]/40 transition-all"
              />
              <button
                type="submit"
                aria-label="검색"
                className="absolute right-2.5 p-1 text-[#4B5563] hover:text-[#111827] cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 text-[#374151] hover:text-[#111827] cursor-pointer"
            aria-label="메뉴 열기"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Row 3: Centered Primary Navigation Menu */}
        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center justify-center gap-12 lg:gap-16 pb-3.5 pt-1"
        >
          {MAIN_NAV.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item)}
              className="text-[15px] font-bold text-[#222222] hover:text-[#3B5BFF] transition-colors cursor-pointer whitespace-nowrap shrink-0 py-0.5"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Mobile Dropdown Navigation & Search */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5E7EB] bg-white px-4 py-4 space-y-3 shadow-lg">
          <form onSubmit={handleSubmit} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="관심 트랙·강좌 검색"
              className="w-full h-10 pl-4 pr-10 rounded-full bg-[#F3F4F6] text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#3B5BFF]/30"
            />
            <button
              type="submit"
              aria-label="검색"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4B5563]"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
          <div className="grid grid-cols-2 gap-2">
            {MAIN_NAV.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className="text-left px-3 py-2.5 rounded-lg text-sm font-bold text-[#1F2937] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenModal({ mode: 'onboarding' });
            }}
            className="w-full py-2.5 rounded-lg bg-[#303E9F] text-white text-sm font-bold cursor-pointer"
          >
            1:1 무료 온보딩 상담 신청
          </button>
        </div>
      )}
    </header>
  );
}
