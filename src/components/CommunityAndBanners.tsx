import { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';

interface PostItem {
  id: string;
  category: '공지사항' | 'AI 수익화 뉴스';
  title: string;
  date: string;
  summary: string;
}

const NOTICES: PostItem[] = [
  {
    id: 'n-1',
    category: '공지사항',
    title: '2026 왕초보 AI 수익화 마스터 클래스 신규 기수 사전 등록 안내',
    date: '2026.05.12',
    summary:
      '온라인 셀러, 얼굴 없는 유튜브 쇼츠, 블로그 애드센스 왕초보 과정을 대상으로 1:1 계정 초기 세팅 및 프롬프트 워크북이 함께 제공됩니다.',
  },
  {
    id: 'n-2',
    category: '공지사항',
    title: '[공지] 무료 AI 역량 진단 및 1:1 온보딩 상담 일정 확대 안내',
    date: '2026.05.08',
    summary:
      '직장인과 개인사업자 수강생분들을 위해 평일 저녁 및 주말 1:1 온라인 온보딩 진단 세션을 확대 운영합니다.',
  },
  {
    id: 'n-3',
    category: '공지사항',
    title: '[공지] AVRO AI 실습 워크벤치 상세페이지·SEO 템플릿 업데이트',
    date: '2026.05.03',
    summary:
      'ChatGPT, Gemini, Claude 최신 모델에 맞춘 스마트스토어 상세페이지 카피 및 구글 애드센스 SEO 구조 템플릿이 반영되었습니다.',
  },
];

const NEWS_ITEMS: PostItem[] = [
  {
    id: 'news-1',
    category: 'AI 수익화 뉴스',
    title: '1인 온라인 셀러가 AI로 상세페이지 제작 시간을 90% 줄이는 방법',
    date: '2026.05.11',
    summary:
      '상품 특징 3줄 입력만으로 전환율 중심의 카피와 이미지 배치 구조를 완성해 초보 셀러도 하루 1시간 내 등록이 가능해졌습니다.',
  },
  {
    id: 'news-2',
    category: 'AI 수익화 뉴스',
    title: '얼굴 노출 없이 AI 보이스·쇼츠로 수익화 채널을 키우는 3가지 공식',
    date: '2026.05.09',
    summary:
      '초반 3초 후킹 대본과 일관된 정보형 템플릿을 결합해 왕초보 크리에이터도 주 5편 이상 안정적으로 쇼츠를 발행하고 있습니다.',
  },
  {
    id: 'news-3',
    category: 'AI 수익화 뉴스',
    title: '구글 애드센스 승인 통과율을 높이는 AI 기반 SEO 목차 설계 전략',
    date: '2026.05.05',
    summary:
      '단순 AI 복붙 글이 아닌 검색 의도 기반 소제목 설계와 서치콘솔 인덱싱 최적화로 장기 유입 자산을 구축하는 핵심 원칙을 정리했습니다.',
  },
];

const EVENT_SLIDES = [
  {
    badge: 'AVRO 신규 수강생 무료 이벤트',
    headline: '무료 역량 진단하고 첫 수익 트랙을 받아보세요!',
    cta: '30초 진단 시작',
    action: 'diagnosis' as const,
    bg: 'from-[#E8E4FF] via-[#DCE7FF] to-[#F3E2FF]',
    textAccent: 'text-[#3B5BFF]',
  },
  {
    badge: '왕초보 첫 수익 챌린지',
    headline: '1:1 온보딩 신청 시 AI 프롬프트 가이드북 증정',
    cta: '온보딩 신청하기',
    action: 'onboarding' as const,
    bg: 'from-[#E0F2FE] via-[#EEF2FF] to-[#EDE9FE]',
    textAccent: 'text-[#2C3A8C]',
  },
];

interface CommunityAndBannersProps {
  onOpenDiagnosis: () => void;
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
}

export default function CommunityAndBanners({
  onOpenDiagnosis,
  onOpenModal,
}: CommunityAndBannersProps) {
  const [selectedPost, setSelectedPost] = useState<PostItem | null>(null);
  const [eventSlide, setEventSlide] = useState(0);

  const activeEvent = EVENT_SLIDES[eventSlide];

  return (
    <section id="community" className="w-full bg-white py-14 scroll-mt-24">
      <div className="max-w-[1060px] mx-auto px-4 sm:px-6 space-y-6">
        {/* Row 1: 공지사항 & AI 수익화 뉴스 (Exact ebsai.co.kr 2-column bordered cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 공지사항 Card */}
          <div className="rounded-2xl border border-[#EAECEF] bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[17px] font-extrabold text-[#1A1A1A]">공지사항</h2>
              <button
                type="button"
                onClick={() => setSelectedPost(NOTICES[0])}
                className="inline-flex items-center gap-0.5 text-[12px] font-medium text-[#6B7280] hover:text-[#111827] cursor-pointer"
              >
                <span>더보기</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <ul className="divide-y divide-[#F3F4F6]">
              {NOTICES.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedPost(item)}
                    className="w-full py-2.5 flex items-center justify-between gap-4 text-left group cursor-pointer"
                  >
                    <span className="text-[13px] text-[#374151] group-hover:text-[#303E9F] truncate transition-colors">
                      {item.title}
                    </span>
                    <span className="text-[12px] text-[#9CA3AF] font-mono tabular-nums shrink-0">
                      {item.date}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* AI 수익화 뉴스 Card */}
          <div className="rounded-2xl border border-[#EAECEF] bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[17px] font-extrabold text-[#1A1A1A]">AI 수익화 뉴스</h2>
              <button
                type="button"
                onClick={() => setSelectedPost(NEWS_ITEMS[0])}
                className="inline-flex items-center gap-0.5 text-[12px] font-medium text-[#6B7280] hover:text-[#111827] cursor-pointer"
              >
                <span>더보기</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <ul className="divide-y divide-[#F3F4F6]">
              {NEWS_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedPost(item)}
                    className="w-full py-2.5 flex items-center justify-between gap-4 text-left group cursor-pointer"
                  >
                    <span className="text-[13px] text-[#374151] group-hover:text-[#303E9F] truncate transition-colors">
                      {item.title}
                    </span>
                    <span className="text-[12px] text-[#9CA3AF] font-mono tabular-nums shrink-0">
                      {item.date}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Row 2: 이벤트 & 온보딩 지원 (Matches ebsai.co.kr "이벤트" & "정책사업" banners) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 이벤트 Card */}
          <div className="rounded-2xl border border-[#EAECEF] bg-white p-6">
            <h2 className="text-[17px] font-extrabold text-[#1A1A1A] mb-4">이벤트</h2>
            <button
              type="button"
              onClick={() => {
                if (activeEvent.action === 'diagnosis') {
                  onOpenDiagnosis();
                } else {
                  onOpenModal({ mode: 'onboarding' });
                }
              }}
              className={`w-full rounded-xl bg-gradient-to-r ${activeEvent.bg} px-6 py-6 text-center hover:brightness-98 transition-all cursor-pointer`}
            >
              <div className="text-[11px] font-bold text-[#4F46E5] mb-1">
                {activeEvent.badge}
              </div>
              <div className={`text-[18px] sm:text-[20px] font-black tracking-tight ${activeEvent.textAccent}`}>
                {activeEvent.headline}
              </div>
              <div className="mt-2.5 inline-block text-xs font-bold text-[#1E1B4B] underline underline-offset-4">
                {activeEvent.cta} →
              </div>
            </button>

            {/* Pagination Dots (exact ebsai.co.kr subtle center dots) */}
            <div className="flex items-center justify-center gap-2 mt-3.5">
              {EVENT_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setEventSlide(idx)}
                  aria-label={`이벤트 슬라이드 ${idx + 1}`}
                  className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                    eventSlide === idx ? 'bg-[#3B5BFF]' : 'bg-[#D1D5DB] hover:bg-[#9CA3AF]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* 온보딩 지원 Card (matches ebsai.co.kr "정책사업" mint banner) */}
          <div className="rounded-2xl border border-[#EAECEF] bg-white p-6">
            <h2 className="text-[17px] font-extrabold text-[#1A1A1A] mb-4">온보딩 지원</h2>
            <button
              type="button"
              onClick={() => onOpenModal({ mode: 'onboarding' })}
              className="w-full rounded-xl bg-gradient-to-r from-[#D8F3EC] via-[#E6FAF5] to-[#D6EFFA] px-6 py-6 flex items-center justify-between gap-4 text-left hover:brightness-98 transition-all cursor-pointer"
            >
              <div>
                <div className="text-[11px] font-bold text-[#0F766E] mb-1">
                  AVRO 1:1 왕초보 정착 지원 프로그램
                </div>
                <div className="text-[18px] sm:text-[20px] font-black text-[#0F172A] leading-snug tracking-tight">
                  1:1 AI 수익화 초기 세팅
                  <br />
                  온보딩 컨설팅 센터
                </div>
              </div>
              {/* Clean Mint Illustration Accent */}
              <div className="hidden sm:flex w-24 h-20 rounded-xl bg-white/80 items-center justify-center shrink-0">
                <svg viewBox="0 0 80 64" className="w-16 h-14" fill="none" aria-hidden="true">
                  <rect x="8" y="10" width="64" height="44" rx="8" fill="#0D9488" fillOpacity="0.14" stroke="#0D9488" strokeWidth="2" />
                  <path d="M22 34l10 10 26-24" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </button>
            <p className="mt-3 text-[12px] text-[#6B7280]">
              스마트스토어·유튜브·애드센스 계정 개설부터 첫 발행까지 1:1로 밀착 지원합니다.
            </p>
          </div>
        </div>
      </div>

      {/* Clean Notice / News Detail Modal */}
      {selectedPost && (
        <div
          onClick={() => setSelectedPost(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-[#E5E7EB]"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="text-xs font-bold text-[#3B5BFF]">
                {selectedPost.category} ·{' '}
                <span className="font-mono tabular-nums text-[#6B7280]">{selectedPost.date}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="text-[#9CA3AF] hover:text-[#111827] cursor-pointer"
                aria-label="닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <h3 className="text-[17px] font-extrabold text-[#111827] leading-snug mb-3">
              {selectedPost.title}
            </h3>
            <p className="text-[14px] text-[#4B5563] leading-relaxed mb-6">
              {selectedPost.summary}
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="px-4 py-2 rounded-lg border border-[#D1D5DB] text-xs font-bold text-[#374151] hover:bg-[#F9FAFB] cursor-pointer"
              >
                닫기
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selectedPost.title;
                  setSelectedPost(null);
                  onOpenModal({ mode: 'onboarding', track: title });
                }}
                className="px-4 py-2 rounded-lg bg-[#303E9F] hover:bg-[#243082] text-white text-xs font-bold cursor-pointer"
              >
                관련 1:1 상담 신청
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
