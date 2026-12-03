import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import sellerImg from '../assets/images/course_online_seller_1796300018118.jpg';
import youtubeImg from '../assets/images/course_youtube_creator_1796300018667.jpg';
import blogImg from '../assets/images/course_blog_adsense_1796300019245.jpg';
import heroMasterImg from '../assets/images/hero_ai_masterclass_1796300015508.jpg';
import { type TrackCategory } from './TrackCurriculum';

export type AIToolId = 'chatgpt' | 'gemini' | 'claude' | 'midjourney' | 'capcut';

interface WebHeroProps {
  onSelectTrack: (track: TrackCategory) => void;
  onSelectTool: (tool: AIToolId) => void;
  onOpenDiagnosis: () => void;
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
}

interface SpotlightTrack {
  id: string;
  trackKey: TrackCategory;
  kicker: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  modalTrack: string;
  previewImage: string;
  miniCards: { label: string; sub: string; bg: string }[];
}

const SPOTLIGHT_TRACKS: SpotlightTrack[] = [
  {
    id: 'seller',
    trackKey: 'seller',
    kicker: '왕초보 · 온라인 커머스',
    title: '온라인 셀러 마스터',
    subtitle: 'AI로 시작하는 첫 스마트스토어·쿠팡 수익 구조',
    ctaLabel: '셀러 커리큘럼 보기',
    modalTrack: '온라인 셀러 (스마트스토어·쿠팡)',
    previewImage: sellerImg,
    miniCards: [
      { label: '상품 소싱', sub: '키워드 발굴', bg: 'from-[#F59E0B] to-[#EA580C]' },
      { label: '상세페이지', sub: 'AI 10분 완성', bg: 'from-[#3B82F6] to-[#1D4ED8]' },
      { label: '첫 주문', sub: '1:1 온보딩', bg: 'from-[#10B981] to-[#047857]' },
    ],
  },
  {
    id: 'youtube',
    trackKey: 'youtube',
    kicker: '얼굴 노출 없는 영상 수익화',
    title: '유튜브 · 쇼츠 크리에이터',
    subtitle: '기획·대본·영상 편집까지 AI로 완성하는 채널 운영',
    ctaLabel: '유튜브 커리큘럼 보기',
    modalTrack: '유튜브 · 쇼츠 크리에이터',
    previewImage: youtubeImg,
    miniCards: [
      { label: '3초 후킹', sub: '쇼츠 대본', bg: 'from-[#EF4444] to-[#B91C1C]' },
      { label: 'AI 보이스', sub: '영상 자동화', bg: 'from-[#8B5CF6] to-[#6D28D9]' },
      { label: '수익 창출', sub: '조회수 설계', bg: 'from-[#F59E0B] to-[#D97706]' },
    ],
  },
  {
    id: 'blog',
    trackKey: 'blog',
    kicker: '글쓰기 · 검색 최적화 수익화',
    title: '블로그 애드센스 완결',
    subtitle: '구글 SEO 최적화 글쓰기로 만드는 자동 달러 수익',
    ctaLabel: '블로그 커리큘럼 보기',
    modalTrack: '블로그 애드센스 · SEO 수익화',
    previewImage: blogImg,
    miniCards: [
      { label: '애드센스', sub: '승인 세팅', bg: 'from-[#10B981] to-[#059669]' },
      { label: '황금 키워드', sub: '검색 유입', bg: 'from-[#0EA5E9] to-[#0369A1]' },
      { label: 'SEO 발행', sub: '자동화 루틴', bg: 'from-[#6366F1] to-[#4338CA]' },
    ],
  },
  {
    id: 'starter',
    trackKey: 'ebook',
    kicker: '직장인 · 시니어 · N잡 입문',
    title: 'AI 부업 첫걸음',
    subtitle: '컴퓨터 기초부터 AI 전자책·디지털 상품 첫 판매까지',
    ctaLabel: '입문 커리큘럼 보기',
    modalTrack: '전자책 · 디지털 상품 판매',
    previewImage: heroMasterImg,
    miniCards: [
      { label: 'AI 기초', sub: '계정 세팅', bg: 'from-[#EC4899] to-[#BE185D]' },
      { label: '전자책', sub: '목차·집필', bg: 'from-[#3B5BFF] to-[#1D4ED8]' },
      { label: '온보딩', sub: '1:1 밀착 코칭', bg: 'from-[#14B8A6] to-[#0F766E]' },
    ],
  },
];

const AI_TOOLS: { id: AIToolId; name: string; color: string; badge: string }[] = [
  { id: 'chatgpt', name: 'ChatGPT', color: '#111827', badge: 'GPT' },
  { id: 'gemini', name: 'Gemini', color: '#2563EB', badge: 'GEM' },
  { id: 'claude', name: 'Claude', color: '#D97757', badge: 'CLD' },
  { id: 'midjourney', name: 'Midjourney', color: '#7C3AED', badge: 'MID' },
  { id: 'capcut', name: 'CapCut', color: '#0F766E', badge: 'CAP' },
];

function ToolGlyph({ id }: { id: AIToolId }) {
  if (id === 'chatgpt') {
    return (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="#111827" strokeWidth="1.8" />
        <path d="M12 6v12M6.8 9l10.4 6M17.2 9L6.8 15" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'gemini') {
    return (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3C12 8.2 15.8 12 21 12C15.8 12 12 15.8 12 21C12 15.8 8.2 12 3 12C8.2 12 12 8.2 12 3Z"
          fill="url(#gemGrad)"
        />
        <defs>
          <linearGradient id="gemGrad" x1="3" y1="3" x2="21" y2="21">
            <stop stopColor="#4285F4" />
            <stop offset="0.5" stopColor="#8B5CF6" />
            <stop offset="1" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
      </svg>
    );
  }
  if (id === 'claude') {
    return (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"
          stroke="#D97757"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (id === 'midjourney') {
    return (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 17C8 14 9 8 11 5c2 3 3 9 2 12H5Z" fill="#7C3AED" />
        <path d="M13 17c1.5-2.5 2-6.5 3.5-9 1.5 2.5 2.5 6.5 2.5 9h-6Z" fill="#EC4899" />
      </svg>
    );
  }
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="6" width="18" height="12" rx="3" stroke="#0F766E" strokeWidth="1.8" />
      <path d="M10 9.5l5 2.5-5 2.5v-5Z" fill="#0F766E" />
    </svg>
  );
}

export default function WebHero({
  onSelectTrack,
  onSelectTool,
  onOpenDiagnosis,
  onOpenModal,
}: WebHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SPOTLIGHT_TRACKS[activeIndex];

  const handleGoToCurriculum = (trackKey: TrackCategory) => {
    onSelectTrack(trackKey);
    const el = document.getElementById('curriculum');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? SPOTLIGHT_TRACKS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === SPOTLIGHT_TRACKS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="hero-tracks"
      className="w-full bg-gradient-to-b from-[#D5E3FF] via-[#E1EBFF] to-[#EBF2FF] pt-7 pb-9 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        {/* 5-Card Horizontal Showcase Row (Exact ebsai.co.kr Hero Geometry) */}
        <div className="flex items-stretch justify-center gap-4 lg:gap-5">
          {/* Card 1 (Far Left): 왕초보 입문 */}
          <button
            type="button"
            onClick={() => setActiveIndex(3)}
            className={`hidden xl:flex flex-col justify-between text-left w-[196px] h-[306px] rounded-2xl bg-white p-5 shadow-[0_6px_20px_rgba(37,56,120,0.07)] hover:-translate-y-1 transition-all cursor-pointer shrink-0 border ${
              activeIndex === 3 ? 'border-[#303E9F] ring-2 ring-[#303E9F]/20' : 'border-white'
            }`}
          >
            <div>
              <div className="text-[11px] font-bold text-[#3B5BFF] mb-1">왕초보 · N잡 입문</div>
              <h2 className="text-[17px] font-extrabold text-[#111827] leading-snug mb-1.5">
                AI 부업 첫걸음
              </h2>
              <p className="text-[12px] text-[#6B7280] leading-relaxed">
                하루 1시간으로 시작하는 AI 수익화 기초
              </p>
            </div>
            {/* Clean Vector Visual */}
            <div className="w-full h-[126px] rounded-xl bg-[#F5F7FF] flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 160 110" className="w-full h-full p-3" fill="none" aria-hidden="true">
                <rect x="22" y="18" width="116" height="72" rx="10" fill="#FFFFFF" stroke="#DBE4FF" strokeWidth="2" />
                <rect x="34" y="32" width="44" height="8" rx="4" fill="#3B5BFF" />
                <rect x="34" y="47" width="90" height="6" rx="3" fill="#CBD5E1" />
                <rect x="34" y="59" width="68" height="6" rx="3" fill="#E2E8F0" />
                <circle cx="116" cy="70" r="14" fill="#FDE68A" />
                <path d="M111 70l3.5 3.5 6.5-6.5" stroke="#B45309" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </button>

          {/* Card 2 (Inner Left): AI 역량 진단 with SVG Pentagon Radar Chart */}
          <button
            type="button"
            onClick={onOpenDiagnosis}
            className="hidden lg:flex flex-col justify-between text-left w-[196px] h-[306px] rounded-2xl bg-white p-5 shadow-[0_6px_20px_rgba(37,56,120,0.07)] hover:-translate-y-1 transition-all cursor-pointer shrink-0 border border-white hover:border-[#3B5BFF]/40"
          >
            <div>
              <div className="text-[11px] font-bold text-[#3B5BFF] mb-1">30초 무료 테스트</div>
              <h2 className="text-[17px] font-extrabold text-[#111827] leading-snug mb-1.5">
                AI 역량 진단
              </h2>
              <p className="text-[12px] text-[#6B7280] leading-relaxed">
                나에게 맞는 AI 수익 트랙의 시작
              </p>
            </div>
            {/* Pentagon Radar Chart SVG (Direct visual match to ebsai.co.kr Card 2) */}
            <div className="w-full h-[132px] flex items-center justify-center">
              <svg viewBox="0 0 140 120" className="w-[132px] h-[116px]" fill="none" aria-hidden="true">
                <polygon points="70,12 118,46 100,102 40,102 22,46" stroke="#CBD5E1" strokeWidth="1" fill="#F8FAFC" />
                <polygon points="70,27 103,51 91,90 49,90 37,51" stroke="#E2E8F0" strokeWidth="1" />
                <polygon points="70,42 88,56 81,78 59,78 52,56" stroke="#E2E8F0" strokeWidth="1" />
                <line x1="70" y1="12" x2="70" y2="62" stroke="#E2E8F0" strokeWidth="1" />
                <line x1="118" y1="46" x2="70" y2="62" stroke="#E2E8F0" strokeWidth="1" />
                <line x1="100" y1="102" x2="70" y2="62" stroke="#E2E8F0" strokeWidth="1" />
                <line x1="40" y1="102" x2="70" y2="62" stroke="#E2E8F0" strokeWidth="1" />
                <line x1="22" y1="46" x2="70" y2="62" stroke="#E2E8F0" strokeWidth="1" />
                {/* Active Blue Data Polygon */}
                <polygon
                  points="70,20 108,52 88,92 48,88 34,50"
                  fill="#4F70FF"
                  fillOpacity="0.62"
                  stroke="#3048D8"
                  strokeWidth="1.8"
                />
                <circle cx="70" cy="20" r="2.8" fill="#3048D8" />
                <circle cx="108" cy="52" r="2.8" fill="#3048D8" />
                <circle cx="88" cy="92" r="2.8" fill="#3048D8" />
                <circle cx="48" cy="88" r="2.8" fill="#3048D8" />
                <circle cx="34" cy="50" r="2.8" fill="#3048D8" />
                <text x="70" y="9" textAnchor="middle" fontSize="8" fill="#64748B" fontWeight="600">셀러</text>
                <text x="126" y="48" textAnchor="middle" fontSize="8" fill="#64748B" fontWeight="600">영상</text>
                <text x="108" y="114" textAnchor="middle" fontSize="8" fill="#64748B" fontWeight="600">SEO</text>
                <text x="32" y="114" textAnchor="middle" fontSize="8" fill="#64748B" fontWeight="600">기획</text>
                <text x="14" y="48" textAnchor="middle" fontSize="8" fill="#64748B" fontWeight="600">실행</text>
              </svg>
            </div>
          </button>

          {/* Card 3 (CENTER SPOTLIGHT): Deep Royal Indigo Wide Showcase Card */}
          <div className="relative w-full max-w-[610px] min-h-[306px] rounded-2xl bg-gradient-to-br from-[#2C3A8C] via-[#3444A5] to-[#4352B8] text-white p-6 sm:p-7 shadow-[0_14px_36px_rgba(44,58,140,0.28)] flex flex-col justify-between overflow-hidden shrink-0">
            {/* Subtle decorative geometric aura inside indigo spotlight */}
            <div
              className="pointer-events-none absolute -right-14 -top-14 w-56 h-56 rounded-full bg-white/8"
              aria-hidden="true"
            />

            {/* Top Row: Text + Carousel Controls */}
            <div className="relative z-10 flex items-start justify-between gap-4">
              <div>
                <div className="text-[12px] font-semibold text-[#C7D2FE] mb-1">
                  {active.kicker}
                </div>
                <h1 className="text-[24px] sm:text-[28px] font-black tracking-tight leading-tight text-white">
                  {active.title}
                </h1>
                <p className="text-[13px] sm:text-[14px] text-[#E0E7FF] mt-1.5 leading-relaxed">
                  {active.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="이전 트랙"
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="다음 트랙"
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Bottom Split inside Indigo Card: Left 3 Mini Track Cards + Right Preview Photo & Actions */}
            <div className="relative z-10 mt-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
              {/* Left 3 mini cards (replicates the 3 vivid mini book/module cards inside ebsai's center indigo box) */}
              <div className="sm:col-span-7 flex flex-col gap-3">
                <div className="grid grid-cols-3 gap-2">
                  {active.miniCards.map((mc) => (
                    <div
                      key={mc.label}
                      className={`rounded-xl bg-gradient-to-br ${mc.bg} p-2.5 text-white shadow-sm`}
                    >
                      <div className="text-[10px] font-medium text-white/85">{mc.sub}</div>
                      <div className="text-[12px] font-extrabold mt-0.5 leading-tight">
                        {mc.label}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleGoToCurriculum(active.trackKey)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-[#2C3A8C] text-xs font-extrabold hover:bg-[#EEF2FF] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {active.ctaLabel}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal({ mode: 'onboarding', track: active.modalTrack })
                    }
                    className="inline-flex items-center px-3.5 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    1:1 온보딩 상담
                  </button>
                </div>
              </div>

              {/* Right Visual Card Preview */}
              <div className="sm:col-span-5 hidden sm:block">
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-white/20 shadow-md bg-[#1E296B]">
                  <img
                    src={active.previewImage}
                    alt={`${active.title} 대표 학습 화면`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 4 (Inner Right): 유튜브 · 쇼츠 */}
          <button
            type="button"
            onClick={() => setActiveIndex(1)}
            className={`hidden lg:flex flex-col justify-between text-left w-[196px] h-[306px] rounded-2xl bg-white p-5 shadow-[0_6px_20px_rgba(37,56,120,0.07)] hover:-translate-y-1 transition-all cursor-pointer shrink-0 border ${
              activeIndex === 1 ? 'border-[#303E9F] ring-2 ring-[#303E9F]/20' : 'border-white'
            }`}
          >
            <div>
              <div className="text-[11px] font-bold text-[#3B5BFF] mb-1">영상 크리에이터</div>
              <h2 className="text-[17px] font-extrabold text-[#111827] leading-snug mb-1.5">
                유튜브 · 쇼츠
              </h2>
              <p className="text-[12px] text-[#6B7280] leading-relaxed">
                얼굴 없이 AI로 제작하는 수익형 채널
              </p>
            </div>
            <div className="w-full h-[126px] rounded-xl bg-[#FFF5F5] flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 160 110" className="w-full h-full p-3" fill="none" aria-hidden="true">
                <rect x="20" y="16" width="120" height="76" rx="12" fill="#FFFFFF" stroke="#FECACA" strokeWidth="2" />
                <rect x="58" y="37" width="44" height="30" rx="8" fill="#EF4444" />
                <polygon points="75,45 89,52 75,59" fill="#FFFFFF" />
                <rect x="34" y="75" width="92" height="5" rx="2.5" fill="#FEE2E2" />
                <rect x="34" y="75" width="54" height="5" rx="2.5" fill="#EF4444" />
              </svg>
            </div>
          </button>

          {/* Card 5 (Far Right): 블로그 애드센스 */}
          <button
            type="button"
            onClick={() => setActiveIndex(2)}
            className={`hidden xl:flex flex-col justify-between text-left w-[196px] h-[306px] rounded-2xl bg-white p-5 shadow-[0_6px_20px_rgba(37,56,120,0.07)] hover:-translate-y-1 transition-all cursor-pointer shrink-0 border ${
              activeIndex === 2 ? 'border-[#303E9F] ring-2 ring-[#303E9F]/20' : 'border-white'
            }`}
          >
            <div>
              <div className="text-[11px] font-bold text-[#3B5BFF] mb-1">검색 유입 · SEO</div>
              <h2 className="text-[17px] font-extrabold text-[#111827] leading-snug mb-1.5">
                블로그 애드센스
              </h2>
              <p className="text-[12px] text-[#6B7280] leading-relaxed">
                AI로 설계하는 자동 달러 수익 파이프라인
              </p>
            </div>
            <div className="w-full h-[126px] rounded-xl bg-[#ECFDF5] flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 160 110" className="w-full h-full p-3" fill="none" aria-hidden="true">
                <rect x="24" y="16" width="112" height="78" rx="10" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="2" />
                <rect x="36" y="28" width="52" height="7" rx="3.5" fill="#10B981" />
                <rect x="36" y="42" width="88" height="5" rx="2.5" fill="#D1FAE5" />
                <rect x="36" y="53" width="76" height="5" rx="2.5" fill="#D1FAE5" />
                <path d="M38 80l22-14 18 8 28-20 16 10" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </button>
        </div>

        {/* Mobile Track Quick Tabs */}
        <div className="flex lg:hidden items-center justify-center gap-2 mt-4 overflow-x-auto pb-1">
          {SPOTLIGHT_TRACKS.map((track, idx) => (
            <button
              key={track.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                activeIndex === idx
                  ? 'bg-[#2C3A8C] text-white'
                  : 'bg-white text-[#374151] border border-[#DCE4F5]'
              }`}
            >
              {track.title}
            </button>
          ))}
          <button
            type="button"
            onClick={onOpenDiagnosis}
            className="px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap bg-[#EFF4FF] text-[#3B5BFF] border border-[#C7D7FE] cursor-pointer"
          >
            AI 역량 진단
          </button>
        </div>

        {/* Centered White Horizontal AI Tools Bar (Exact ebsai.co.kr "AI 도구" strip) */}
        <div className="max-w-[780px] mx-auto mt-6 bg-white rounded-2xl shadow-[0_6px_24px_rgba(44,58,140,0.08)] px-5 sm:px-7 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="w-7 h-7 rounded-lg bg-[#FEF3C7] text-[#D97706] flex items-center justify-center font-black text-xs">
              AI
            </span>
            <span className="text-[14px] font-extrabold text-[#111827] whitespace-nowrap">
              AI 도구
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2 sm:gap-5">
            {AI_TOOLS.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => onSelectTool(tool.id)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-[#F3F6FF] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ToolGlyph id={tool.id} />
                <span className="text-[13px] font-bold text-[#1F2937]">{tool.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
