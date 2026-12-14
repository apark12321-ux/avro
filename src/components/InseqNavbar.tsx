import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';

interface InseqNavbarProps {
  onJumpToConsult: (presetSolution?: string) => void;
  onOpenCareers: () => void;
}

const SOLUTION_GROUPS = [
  {
    group: 'AI · 웹 플랫폼',
    items: [
      {
        title: 'AVRO AI 에이전트',
        desc: '문서·수식·업무 자동화 · 맞춤형 LLM 도입',
        consultKey: 'AVRO AI 에이전트',
        isNew: true,
      },
      {
        title: 'AVRO Web · 이러닝 플랫폼',
        desc: '기업·교육기관 맞춤형 웹 · CMS · LMS 구축·운영',
        consultKey: 'AVRO Web · 이러닝 플랫폼',
        isNew: false,
      },
    ],
  },
  {
    group: 'QA · UX · 콘텐츠 지원',
    items: [
      {
        title: '플랫폼 QA · 기술 최적화',
        desc: 'AI 디지털교과서·웹 기능 검수 · 검색 친화적 기술 세팅',
        consultKey: '플랫폼 QA · 기술 최적화',
        isNew: true,
      },
      {
        title: 'AVRO UIX 디자인 시스템',
        desc: '반응형 · 웹 표준 UI 컴포넌트 고속 표준화',
        consultKey: 'AVRO UIX 디자인 시스템',
        isNew: false,
      },
      {
        title: '온택트 콘텐츠 · 기술 지원',
        desc: '이러닝 문항·콘텐츠 제작 및 기획·디자인·프론트 지원',
        consultKey: '온택트 콘텐츠 · 기술 지원',
        isNew: false,
      },
    ],
  },
  {
    group: '자체 · 파트너 AI 서비스',
    items: [
      {
        title: 'MathHWP 수식 AI',
        desc: '수학 PDF 문항 → 아래한글(HWPX) 정밀 변환 AI 플랫폼',
        href: 'https://mathhwp.com/',
        isNew: true,
      },
    ],
  },
];

export default function InseqNavbar({ onJumpToConsult, onOpenCareers }: InseqNavbarProps) {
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
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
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

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav
          aria-label="주요 메뉴"
          className="hidden lg:flex items-center gap-9 text-[14.5px] font-semibold text-[#374151]"
        >
          <button
            type="button"
            onClick={() => handleScrollTo('#needs')}
            onMouseEnter={() => setMegaOpen(false)}
            className="hover:text-[#111827] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            회사소개
          </button>

          <button
            type="button"
            onClick={() => setMegaOpen((prev) => !prev)}
            onMouseEnter={() => setMegaOpen(true)}
            className={`inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              megaOpen ? 'text-[#F54090]' : 'hover:text-[#111827]'
            }`}
          >
            <span>솔루션</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => handleScrollTo('#projects')}
            onMouseEnter={() => setMegaOpen(false)}
            className="hover:text-[#111827] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            포트폴리오
          </button>

          <button
            type="button"
            onClick={() => handleScrollTo('#story')}
            onMouseEnter={() => setMegaOpen(false)}
            className="hover:text-[#111827] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            스토리
          </button>

          <button
            type="button"
            onClick={() => handleScrollTo('#consult')}
            onMouseEnter={() => setMegaOpen(false)}
            className="hover:text-[#111827] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            고객지원
          </button>

          <button
            type="button"
            onClick={() => {
              setMegaOpen(false);
              onOpenCareers();
            }}
            onMouseEnter={() => setMegaOpen(false)}
            className="hover:text-[#111827] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            채용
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
            className="px-5 py-2.5 rounded-full bg-[#F54090] hover:bg-[#ED237C] text-white text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            견적상담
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

      {/* Desktop 3-Group Mega Dropdown for "솔루션" (Exact inseq.co.kr IA) */}
      {megaOpen && (
        <div className="hidden lg:block w-full bg-white border-t border-[#E5E7EB] shadow-[0_20px_40px_rgba(15,23,42,0.08)]">
          <div className="max-w-[1200px] mx-auto px-6 py-8 grid grid-cols-3 gap-8">
            {SOLUTION_GROUPS.map((col) => (
              <div key={col.group}>
                <div className="text-[12px] font-bold text-[#9CA3AF] mb-3 pb-2 border-b border-[#F3F4F6]">
                  {col.group}
                </div>
                <ul className="space-y-2">
                  {col.items.map((item) =>
                    'href' in item && item.href ? (
                      <li key={item.title}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group block rounded-xl p-3 hover:bg-[#F7F9FC] transition-colors"
                        >
                          <div className="flex items-center gap-1.5 text-[14px] font-bold text-[#111827] group-hover:text-[#F54090]">
                            <span>{item.title}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                          </div>
                          <div className="text-[12px] text-[#6B7280] mt-0.5">{item.desc}</div>
                        </a>
                      </li>
                    ) : (
                      <li key={item.title}>
                        <button
                          type="button"
                          onClick={() => {
                            setMegaOpen(false);
                            handleScrollTo('#service');
                          }}
                          className="w-full text-left group block rounded-xl p-3 hover:bg-[#F7F9FC] transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2 text-[14px] font-bold text-[#111827] group-hover:text-[#F54090]">
                            <span>{item.title}</span>
                            {item.isNew && (
                              <span className="text-[10px] font-display font-extrabold text-[#F54090]">
                                NEW
                              </span>
                            )}
                          </div>
                          <div className="text-[12px] text-[#6B7280] mt-0.5">{item.desc}</div>
                        </button>
                      </li>
                    )
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Full Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E5E7EB] px-5 py-4 space-y-1 shadow-xl max-h-[80vh] overflow-y-auto">
          {[
            { label: '회사소개', target: '#needs' },
            { label: '솔루션', target: '#service' },
            { label: '포트폴리오', target: '#projects' },
            { label: '진행절차', target: '#process' },
            { label: '스토리', target: '#story' },
            { label: '고객지원', target: '#consult' },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleScrollTo(item.target)}
              className="w-full text-left px-3 py-3 rounded-lg text-[15px] font-bold text-[#111827] hover:bg-[#F7F9FC] hover:text-[#F54090] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenCareers();
            }}
            className="w-full text-left px-3 py-3 rounded-lg text-[15px] font-bold text-[#111827] hover:bg-[#F7F9FC] hover:text-[#F54090] transition-colors cursor-pointer"
          >
            채용
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToConsult('프로젝트 턴키 의뢰');
              }}
              className="w-full py-3 rounded-lg bg-[#F54090] hover:bg-[#ED237C] text-white text-[14px] font-bold cursor-pointer"
            >
              무료 견적상담 신청
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
