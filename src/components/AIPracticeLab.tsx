import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Copy, Check, Play, X } from 'lucide-react';
import { type AIToolId } from './WebHero';

interface ExperienceItem {
  id: string;
  toolId: AIToolId;
  title: string;
  shortDesc: string;
  detailDesc: string;
  placeholder: string;
  defaultInput: string;
  accentBg: string;
  accentColor: string;
  generate: (topic: string) => { prompt: string; output: string[] };
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'keyword',
    toolId: 'gemini',
    title: '황금 키워드 발굴 미션',
    shortDesc: '검색 수요는 높고 경쟁은 낮은 수익형 키워드를 AI로 찾아보세요.',
    detailDesc: '검색량 대비 문서 수가 적은 빈틈 키워드를 10초 만에 발굴해 첫 판매·유입 확률을 높입니다.',
    placeholder: '예) 캠핑 폴딩박스, 직장인 부업, 저당 간식',
    defaultInput: '원룸 접이식 빨래건조대',
    accentBg: 'bg-[#EEF2FF]',
    accentColor: '#3B5BFF',
    generate: (topic) => ({
      prompt: `당신은 커머스·블로그 키워드 분석가입니다. "${topic}" 주제로 초보자가 상위 노출하기 좋은 롱테일 구매·정보 키워드 3가지와 클릭 제목을 설계해 주세요.`,
      output: [
        `1. 추천 롱테일 키워드: "${topic} 내돈내산 비교", "좁은 집 ${topic} 추천", "${topic} 가성비 순위"`,
        `2. 구매 의도 포인트: 공간 절약, 설치 간편성, 실제 사용 1개월 후기 중심 검색량 집중`,
        `3. 실행 전략: 첫 글/상품은 대형 키워드 대신 3단어 세부 키워드 제목으로 즉시 등록`,
      ],
    }),
  },
  {
    id: 'seller-copy',
    toolId: 'chatgpt',
    title: '상세페이지 10분 완성',
    shortDesc: '상품 특징만 입력하면 전환율 높은 스마트스토어 상세페이지를 설계합니다.',
    detailDesc: '고객의 불편을 찌르는 훅 헤드라인부터 핵심 장점 3가지, 구매 전환 CTA까지 한 번에 생성합니다.',
    placeholder: '예) 무선 미니 가습기, 저소음 독서등',
    defaultInput: '무선 미니 탁상 가습기',
    accentBg: 'bg-[#FFF7ED]',
    accentColor: '#EA580C',
    generate: (topic) => ({
      prompt: `당신은 스마트스토어 전환율 전문 카피라이터입니다. "${topic}"의 왕초보 셀러용 상세페이지 도입부 훅, 핵심 장점 3가지, FAQ를 작성해 주세요.`,
      output: [
        `[도입 훅] "건조한 사무실·침실, 선 꼬임 없이 ${topic} 하나로 10초 만에 촉촉하게"`,
        `[핵심 셀링포인트] ① 원터치 간편 세척 구조 ② 도서관보다 조용한 저소음 설계 ③ 한 번 충전으로 최대 8시간 사용`,
        `[신뢰 장치] 오늘 오후 2시 이전 주문 당일 출고 · 불만족 시 7일 100% 반품 보장`,
      ],
    }),
  },
  {
    id: 'shorts-script',
    toolId: 'capcut',
    title: 'AI 유튜브 쇼츠 프로젝트',
    shortDesc: '3초 이탈을 막는 후킹 멘트와 45초 쇼츠 대본을 AI와 함께 완성하세요!',
    detailDesc: '얼굴 노출 없이도 조회수가 터지는 3단계 쇼츠 구조(후킹·반전·저장 유도)를 바로 체험합니다.',
    placeholder: '예) 30대 재테크 실수, AI 무료 도구 TOP 3',
    defaultInput: '직장인 퇴근 후 AI 부업 3가지',
    accentBg: 'bg-[#ECFEFF]',
    accentColor: '#0284C7',
    generate: (topic) => ({
      prompt: `당신은 100만 조회수 쇼츠 기획자입니다. "${topic}" 주제로 0~3초 강력한 후킹, 본론 3포인트, 마지막 저장 유도 멘트를 45초 대본으로 작성해 주세요.`,
      output: [
        `[0~3초 후킹] "아직도 ${topic} 어렵게 찾으세요? 오늘 딱 40초만 투자하면 바로 시작할 수 있습니다."`,
        `[4~35초 핵심] 1단계: 무료 AI 도구 2개만 세팅 / 2단계: 하루 30분 템플릿 반복 / 3단계: 첫 수익 파이프라인 연결`,
        `[36~45초 행동 유도] "실습 프롬프트 모음은 고정 댓글에 남겨두었습니다. 저장해 두고 주말에 바로 따라 해보세요!"`,
      ],
    }),
  },
  {
    id: 'adsense-seo',
    toolId: 'claude',
    title: '블로그 애드센스 SEO 설계',
    shortDesc: '구글 상위 노출과 애드센스 승인을 부르는 체계적인 글 뼈대를 완성합니다.',
    detailDesc: '검색 의도에 딱 맞는 H2·H3 소제목 구조와 체류 시간을 늘리는 요약 박스 구성을 체험합니다.',
    placeholder: '예) 청년 도약계좌 신청방법, 노트북 추천',
    defaultInput: '2026 직장인 연말정산 환급 꿀팁',
    accentBg: 'bg-[#ECFDF5]',
    accentColor: '#059669',
    generate: (topic) => ({
      prompt: `당신은 구글 애드센스 SEO 에디터입니다. "${topic}" 키워드로 클릭률 높은 제목과 H2 소제목 4개, 메타 설명을 작성해 주세요.`,
      output: [
        `[SEO 제목] ${topic} 완벽 정리 — 신청 대상부터 놓치기 쉬운 체크리스트 5가지`,
        `[H2 목차 구조] 1. 핵심 변경사항 요약 → 2. 조건별 혜택 비교표 → 3. 3분 신청 절차 → 4. 자주 묻는 질문(FAQ)`,
        `[메타 설명] "${topic} 핵심 기준과 실제 적용 방법을 표와 체크리스트로 알기 쉽게 정리했습니다."`,
      ],
    }),
  },
  {
    id: 'ebook-plan',
    toolId: 'midjourney',
    title: 'AI 전자책 · 썸네일 기획',
    shortDesc: '나만의 경험과 지식을 팔리는 전자책 목차와 표지 콘셉트로 바꿔보세요.',
    detailDesc: '독자가 지갑을 여는 전자책 목차 5챕터와 시선을 끄는 표지 이미지 프롬프트를 생성합니다.',
    placeholder: '예) 엑셀 단축키 모음, 카페 창업 체크리스트',
    defaultInput: '초보자를 위한 스마트스토어 첫 매출 가이드',
    accentBg: 'bg-[#F5F3FF]',
    accentColor: '#7C3AED',
    generate: (topic) => ({
      prompt: `당신은 베스트셀러 전자책 기획자입니다. "${topic}" 주제로 50페이지 분량의 실전 전자책 목차 4챕터와 표지 비주얼 콘셉트를 제안해 주세요.`,
      output: [
        `[추천 목차] Ch.1 왕초보가 가장 먼저 막히는 3가지 → Ch.2 1시간 만에 끝내는 초기 세팅 → Ch.3 AI 프롬프트 실전 예시 10선 → Ch.4 첫 수익 이후 확장 루틴`,
        `[표지 비주얼 프롬프트] Clean Korean editorial book cover, crisp white and royal indigo layout, minimal geometric upward graph icon, studio lighting`,
        `[판매 팁] 전자책 본문 + 바로 복사해 쓰는 체크리스트 부록 포함 시 전환율 2배 이상 상승`,
      ],
    }),
  },
];

function ExperienceIllustration({ id, isCenter }: { id: string; isCenter: boolean }) {
  const sizeClass = isCenter ? 'w-40 h-40 sm:w-44 sm:h-44' : 'w-24 h-24 sm:w-28 sm:h-28';

  if (id === 'shorts-script') {
    return (
      <svg viewBox="0 0 180 180" className={sizeClass} fill="none" aria-hidden="true">
        <circle cx="90" cy="90" r="76" fill="#E0F7FA" />
        <rect x="46" y="42" width="88" height="72" rx="22" fill="#FFFFFF" stroke="#0891B2" strokeWidth="3.5" />
        <rect x="60" y="58" width="60" height="32" rx="12" fill="#0F172A" />
        <circle cx="77" cy="74" r="5" fill="#38BDF8" />
        <circle cx="103" cy="74" r="5" fill="#38BDF8" />
        <path d="M84 82c3 3 9 3 12 0" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="62" y="118" width="56" height="28" rx="10" fill="#0284C7" />
        <polygon points="86,125 99,132 86,139" fill="#FFFFFF" />
        <circle cx="136" cy="54" r="14" fill="#FDE047" />
        <path d="M131 54h10M136 49v10" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'seller-copy') {
    return (
      <svg viewBox="0 0 180 180" className={sizeClass} fill="none" aria-hidden="true">
        <circle cx="90" cy="90" r="76" fill="#FFF1E6" />
        <rect x="44" y="48" width="92" height="84" rx="14" fill="#FFFFFF" stroke="#EA580C" strokeWidth="3" />
        <path d="M44 74h92" stroke="#FED7AA" strokeWidth="3" />
        <rect x="58" y="88" width="38" height="28" rx="6" fill="#FDBA74" />
        <rect x="104" y="88" width="20" height="8" rx="4" fill="#EA580C" />
        <rect x="104" y="102" width="20" height="6" rx="3" fill="#CBD5E1" />
        <circle cx="62" cy="61" r="4" fill="#FB923C" />
        <circle cx="76" cy="61" r="4" fill="#FBBF24" />
        <circle cx="90" cy="61" r="4" fill="#34D399" />
      </svg>
    );
  }
  if (id === 'adsense-seo') {
    return (
      <svg viewBox="0 0 180 180" className={sizeClass} fill="none" aria-hidden="true">
        <circle cx="90" cy="90" r="76" fill="#ECFDF5" />
        <rect x="46" y="42" width="88" height="96" rx="14" fill="#FFFFFF" stroke="#059669" strokeWidth="3" />
        <rect x="60" y="58" width="44" height="10" rx="5" fill="#10B981" />
        <rect x="60" y="76" width="60" height="7" rx="3.5" fill="#A7F3D0" />
        <rect x="60" y="90" width="52" height="7" rx="3.5" fill="#D1FAE5" />
        <path d="M60 122l18-14 14 7 26-22" stroke="#047857" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === 'keyword') {
    return (
      <svg viewBox="0 0 180 180" className={sizeClass} fill="none" aria-hidden="true">
        <circle cx="90" cy="90" r="76" fill="#EEF2FF" />
        <circle cx="84" cy="84" r="34" fill="#FFFFFF" stroke="#3B5BFF" strokeWidth="4" />
        <line x1="109" y1="109" x2="134" y2="134" stroke="#3B5BFF" strokeWidth="7" strokeLinecap="round" />
        <path d="M68 90l10-12 9 7 13-16" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 180" className={sizeClass} fill="none" aria-hidden="true">
      <circle cx="90" cy="90" r="76" fill="#F3E8FF" />
      <rect x="52" y="38" width="76" height="102" rx="12" fill="#7C3AED" />
      <rect x="62" y="52" width="56" height="36" rx="8" fill="#EDE9FE" />
      <rect x="62" y="98" width="40" height="7" rx="3.5" fill="#DDD6FE" />
      <rect x="62" y="112" width="52" height="7" rx="3.5" fill="#C4B5FD" />
      <circle cx="122" cy="52" r="14" fill="#FDE047" />
    </svg>
  );
}

interface AIPracticeLabProps {
  selectedToolFromHero: AIToolId | null;
  onClearHeroTool: () => void;
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
}

export default function AIPracticeLab({
  selectedToolFromHero,
  onClearHeroTool,
  onOpenModal,
}: AIPracticeLabProps) {
  // Start focused on index 2 ("AI 유튜브 쇼츠 프로젝트") just like ebsai.co.kr's center robot card
  const [centerIndex, setCenterIndex] = useState(2);
  const [isWorkbenchOpen, setIsWorkbenchOpen] = useState(false);
  const [userInput, setUserInput] = useState(EXPERIENCES[2].defaultInput);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!selectedToolFromHero) return;
    const matchIdx = EXPERIENCES.findIndex((item) => item.toolId === selectedToolFromHero);
    if (matchIdx !== -1) {
      setCenterIndex(matchIdx);
      setUserInput(EXPERIENCES[matchIdx].defaultInput);
      setIsWorkbenchOpen(true);
    }
    onClearHeroTool();
  }, [selectedToolFromHero, onClearHeroTool]);

  const activeItem = EXPERIENCES[centerIndex];
  const generated = activeItem.generate(userInput.trim() || activeItem.defaultInput);

  const handleSelectCenter = (idx: number) => {
    setCenterIndex(idx);
    setUserInput(EXPERIENCES[idx].defaultInput);
    setCopied(false);
  };

  const handlePrev = () => {
    const nextIdx = centerIndex === 0 ? EXPERIENCES.length - 1 : centerIndex - 1;
    handleSelectCenter(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = centerIndex === EXPERIENCES.length - 1 ? 0 : centerIndex + 1;
    handleSelectCenter(nextIdx);
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(generated.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  // Compute circular 5-slot display order: [-2, -1, 0, +1, +2]
  const orderedSlots = [-2, -1, 0, 1, 2].map((offset) => {
    const idx = (centerIndex + offset + EXPERIENCES.length) % EXPERIENCES.length;
    return { item: EXPERIENCES[idx], idx, offset };
  });

  return (
    <section id="practice" className="w-full bg-white pb-16 scroll-mt-24">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        {/* Section Heading + Right "더보기 >" */}
        <div className="relative flex items-center justify-center max-w-[1060px] mx-auto mb-10">
          <h2 className="text-[22px] sm:text-[24px] font-extrabold text-[#1A1A1A] tracking-tight">
            AI 체험형 실습
          </h2>
          <button
            type="button"
            onClick={() => setIsWorkbenchOpen((prev) => !prev)}
            className="absolute right-0 inline-flex items-center gap-0.5 text-xs font-semibold text-[#666666] hover:text-[#111111] transition-colors cursor-pointer"
          >
            <span>{isWorkbenchOpen ? '실습창 닫기' : '실습실 열기'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 5-Item Center-Focused Horizontal Carousel (Exact ebsai.co.kr "AI 체험형 콘텐츠") */}
        <div className="relative flex items-center justify-center">
          {/* Left Circular Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="이전 체험 콘텐츠"
            className="absolute left-0 sm:left-4 z-20 w-10 h-10 rounded-full bg-white border border-[#E5E7EB] shadow-md flex items-center justify-center text-[#374151] hover:text-[#111827] hover:border-[#CBD5E1] transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* 5 Items Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 items-center gap-4 sm:gap-5 w-full px-10 sm:px-14">
            {orderedSlots.map(({ item, idx, offset }) => {
              const isCenter = offset === 0;
              const visibilityClass =
                Math.abs(offset) === 2
                  ? 'hidden lg:flex'
                  : Math.abs(offset) === 1
                    ? 'hidden sm:flex'
                    : 'flex';

              return (
                <div
                  key={`${item.id}-${offset}`}
                  onClick={() => {
                    if (isCenter) {
                      setIsWorkbenchOpen(true);
                    } else {
                      handleSelectCenter(idx);
                    }
                  }}
                  className={`${visibilityClass} flex-col items-center text-center cursor-pointer transition-all duration-200 ${
                    isCenter
                      ? 'scale-100 opacity-100 py-2'
                      : 'scale-95 opacity-75 hover:opacity-100 py-4'
                  }`}
                >
                  <div className="mb-3 transition-transform duration-200 hover:scale-105">
                    <ExperienceIllustration id={item.id} isCenter={isCenter} />
                  </div>
                  <h3
                    className={`font-extrabold tracking-tight text-[#111827] ${
                      isCenter ? 'text-[17px] sm:text-[18px]' : 'text-[14px]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-[#6B7280] leading-relaxed ${
                      isCenter ? 'text-[13px] max-w-[240px]' : 'text-[11px] max-w-[165px] line-clamp-2'
                    }`}
                  >
                    {isCenter ? item.detailDesc : item.shortDesc}
                  </p>
                  {isCenter && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsWorkbenchOpen(true);
                      }}
                      className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#303E9F] hover:bg-[#243082] text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      바로 실습 체험하기
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Circular Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="다음 체험 콘텐츠"
            className="absolute right-0 sm:right-4 z-20 w-10 h-10 rounded-full bg-white border border-[#E5E7EB] shadow-md flex items-center justify-center text-[#374151] hover:text-[#111827] hover:border-[#CBD5E1] transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive Live Prompt & Output Workbench (Expands smoothly when user clicks 체험하기 or an AI tool) */}
        {isWorkbenchOpen && (
          <div className="max-w-[1060px] mx-auto mt-8 rounded-2xl border border-[#DCE4F5] bg-[#F8FAFF] p-5 sm:p-7 shadow-sm">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
              <div>
                <div className="text-xs font-bold text-[#3B5BFF]">
                  실전 프롬프트 실습실 · {activeItem.title}
                </div>
                <p className="text-sm text-[#475569] mt-0.5">
                  관심 있는 상품명이나 주제를 입력하면 실전 프롬프트와 AI 결과물 예시가 즉시 생성됩니다.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsWorkbenchOpen(false)}
                className="p-1.5 text-[#64748B] hover:text-[#111827] cursor-pointer"
                aria-label="실습실 닫기"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-5">
              {/* Input & Generated Prompt */}
              <div className="lg:col-span-5 space-y-3">
                <label className="block text-xs font-bold text-[#334155]">
                  내 상품 · 채널 주제 입력
                </label>
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder={activeItem.placeholder}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#CBD5E1] focus:border-[#303E9F] focus:ring-2 focus:ring-[#303E9F]/15 text-sm text-[#111827] outline-none"
                />
                <div className="rounded-xl bg-white border border-[#E2E8F0] p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#475569]">추천 입력 프롬프트</span>
                    <button
                      type="button"
                      onClick={handleCopyPrompt}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#3B5BFF] hover:underline cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> 복사 완료
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> 프롬프트 복사
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-[#334155] leading-relaxed font-mono">
                    {generated.prompt}
                  </p>
                </div>
              </div>

              {/* Simulated Structured AI Result */}
              <div className="lg:col-span-7 rounded-xl bg-white border border-[#E2E8F0] p-5 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold text-[#303E9F] mb-3">
                    AI 생성 결과물 미리보기
                  </div>
                  <ul className="space-y-2.5 text-[13px] text-[#1E293B] leading-relaxed">
                    {generated.output.map((line, i) => (
                      <li key={i} className="p-2.5 rounded-lg bg-[#F8FAFC]">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-4 border-t border-[#F1F5F9] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs text-[#64748B]">
                    내 채널·스토어에 맞는 전용 프롬프트 템플릿은 1:1 온보딩에서 함께 세팅해 드립니다.
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal({ mode: 'onboarding', track: activeItem.title })
                    }
                    className="px-4 py-2 rounded-lg bg-[#303E9F] hover:bg-[#232F80] text-white text-xs font-bold whitespace-nowrap cursor-pointer shrink-0"
                  >
                    1:1 세팅 상담 받기
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
