import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

interface InseqNavbarProps {
  onJumpToConsult: (presetSolution?: string) => void;
  onOpenCareers: () => void;
}

const SERVICE_ITEMS = [
  {
    num: '01',
    title: 'AI 기획 · 에이전트 개발',
    desc: '업무 자동화 · RAG 검색 · 문서·수식 변환 AI',
    consultKey: 'AI 기획 · 에이전트 개발',
  },
  {
    num: '02',
    title: '웹사이트 · 어드민 개발',
    desc: '기업·학원 반응형 웹 · 맞춤형 관리자 어드민(CMS)',
    consultKey: '웹사이트 · 어드민 개발',
  },
  {
    num: '03',
    title: 'AI 유튜브 온보딩',
    desc: '채널 초기 세팅 · AI 제작 워크플로우 · 1:1 온보딩',
    consultKey: 'AI 유튜브 온보딩',
  },
  {
    num: '04',
    title: '플랫폼 QA · 기술 최적화',
    desc: 'AI 디지털교과서·웹 기능 QA · 검색·속도 최적화',
    consultKey: '플랫폼 QA · 기술 최적화',
  },
];

export default function InseqNavbar({ onJumpToConsult }: InseqNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTo = (selector: string) => {
    setMobileOpen(false);
    setMegaOpen(false);
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      onMouseLeave={() => setMegaOpen(false)}
      className={`fixed top-0 inset-x-0 z-50 bg-white/92 backdrop-blur-xl transition-all duration-200 ${
        scrolled ? 'border-b border-[#E5E7EB]' : 'border-b border-transparent'
      }`}
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Clean Brand Wordmark */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-[21px] font-black tracking-[-0.04em] text-[#111827] whitespace-nowrap shrink-0 select-none"
          aria-label="AVRO 홈"
        >
          AVRO
        </a>

        {/* Zone 2: Minimal Single-Line Navigation */}
        <nav
          aria-label="주요 메뉴"
          className="hidden lg:flex items-center gap-9 text-[16px] font-semibold text-[#374151]"
        >
          <button
            type="button"
            onClick={() => handleScrollTo('#needs')}
            onMouseEnter={() => setMegaOpen(false)}
            className="hover:text-[#111827] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            소개
          </button>

          <button
            type="button"
            onClick={() => setMegaOpen((prev) => !prev)}
            onMouseEnter={() => setMegaOpen(true)}
            className={`inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              megaOpen ? 'text-[#F54090]' : 'hover:text-[#111827]'
            }`}
          >
            <span>서비스</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}
            />
          </button>

          <button
            type="button"
            onClick={() => handleScrollTo('#projects')}
            onMouseEnter={() => setMegaOpen(false)}
            className="hover:text-[#111827] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            수행실적
          </button>

          <button
            type="button"
            onClick={() => handleScrollTo('#process')}
            onMouseEnter={() => setMegaOpen(false)}
            className="hover:text-[#111827] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            진행절차
          </button>

          <button
            type="button"
            onClick={() => handleScrollTo('#story')}
            onMouseEnter={() => setMegaOpen(false)}
            className="hover:text-[#111827] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            인사이트
          </button>
        </nav>

        {/* Zone 3: Single Primary CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMegaOpen(false);
              onJumpToConsult('프로젝트 턴키 의뢰');
            }}
            className="px-5 py-2.5 rounded-full bg-[#F54090] hover:bg-[#ED237C] text-white text-[14.5px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            프로젝트 문의
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? '전체메뉴 닫기' : '전체메뉴 열기'}
            className="lg:hidden p-2 text-[#111827] hover:bg-[#F3F4F6] rounded-lg transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Compact 4-Service Dropdown */}
      {megaOpen && (
        <div className="hidden lg:block w-full bg-white border-t border-[#E5E7EB] shadow-[0_20px_40px_rgba(15,23,42,0.08)]">
          <div className="max-w-[1160px] mx-auto px-8 py-7 grid grid-cols-4 gap-5">
            {SERVICE_ITEMS.map((item) => (
              <button
                key={item.num}
                type="button"
                onClick={() => {
                  setMegaOpen(false);
                  handleScrollTo('#service');
                }}
                className="text-left group rounded-xl p-4 hover:bg-[#F8FAFC] transition-colors cursor-pointer"
              >
                <div className="font-display text-[12.5px] font-bold text-[#F54090] tabular-nums">
                  {item.num}
                </div>
                <div className="mt-1 text-[16px] font-bold text-[#0F172A] group-hover:text-[#F54090] transition-colors">
                  {item.title}
                </div>
                <div className="text-[13.5px] text-[#64748B] mt-1 leading-[1.5]">{item.desc}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E5E7EB] px-5 py-4 space-y-1 shadow-xl">
          {[
            { label: '소개', target: '#needs' },
            { label: '서비스', target: '#service' },
            { label: '수행실적', target: '#projects' },
            { label: '진행절차', target: '#process' },
            { label: '인사이트', target: '#story' },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleScrollTo(item.target)}
              className="w-full text-left px-3 py-3 rounded-lg text-[16.5px] font-bold text-[#111827] hover:bg-[#F8FAFC] hover:text-[#F54090] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToConsult('프로젝트 턴키 의뢰');
              }}
              className="w-full py-3 rounded-lg bg-[#F54090] hover:bg-[#ED237C] text-white text-[15.5px] font-bold cursor-pointer"
            >
              무료 프로젝트 문의
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
