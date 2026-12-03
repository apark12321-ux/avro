import { useState, type ReactNode } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Youtube,
  FileText,
  UserCheck,
  GraduationCap,
} from 'lucide-react';
import type { TrackCategory } from './TrackCurriculum';

interface WebHeroProps {
  onSelectTrack: (track: TrackCategory) => void;
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
}

interface HeroSlide {
  id: string;
  kicker: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  ctaLabel: string;
  ctaAction: 'tracks' | 'onboarding' | 'lab';
  secondaryLabel: string;
  secondaryTarget: string;
  image: string;
  imageAlt: string;
  meta: string[];
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'masterclass',
    kicker: 'AI 수익화 마스터 클래스',
    titleLine1: '왕초보도 첫 수익까지,',
    titleLine2: 'AI 수익화 기초 마스터',
    subtitle: '온라인 셀러 · 유튜브 · 블로그 애드센스 실전 커리큘럼',
    ctaLabel: '맞춤 클래스 보기',
    ctaAction: 'tracks',
    secondaryLabel: '30초 트랙 진단',
    secondaryTarget: 'diagnosis',
    image: '/src/assets/images/hero_ai_masterclass_1796300015508.jpg',
    imageAlt: 'AI 수익화 마스터 클래스 학습 및 수익 성장 대시보드',
    meta: ['왕초보 눈높이 3단계', '실습 템플릿 제공', '1:1 온보딩 연계'],
  },
  {
    id: 'onboarding',
    kicker: '1:1 온보딩 컨설팅',
    titleLine1: '계정 세팅부터 첫 발행까지,',
    titleLine2: '화면 보며 함께 완성',
    subtitle: '도구 설치·스토어 개설·채널 세팅·애드센스 승인 밀착 코칭',
    ctaLabel: '무료 온보딩 상담',
    ctaAction: 'onboarding',
    secondaryLabel: '진행 절차 확인',
    secondaryTarget: 'onboarding',
    image: '/src/assets/images/course_online_seller_1796300018118.jpg',
    imageAlt: '온라인 셀러 상세페이지 및 스토어 1:1 온보딩 실습 환경',
    meta: ['초기 세팅 대행·코칭', '실전 과제 피드백', '수익 구조 점검'],
  },
  {
    id: 'lab',
    kicker: 'AI 수익화 실습실',
    titleLine1: '이론보다 바로 실전,',
    titleLine2: '수익화 프롬프트 워크벤치',
    subtitle: '상세페이지 카피·유튜브 대본·애드센스 SEO 글쓰기 즉시 체험',
    ctaLabel: '실습실 체험하기',
    ctaAction: 'lab',
    secondaryLabel: '전체 커리큘럼',
    secondaryTarget: 'tracks',
    image: '/src/assets/images/course_blog_adsense_1796300019245.jpg',
    imageAlt: '블로그 애드센스 SEO 글쓰기 및 AI 수익화 실습 화면',
    meta: ['상세페이지 구조화', '쇼츠·롱폼 대본', 'SEO 포스팅 설계'],
  },
];

export default function WebHero({ onSelectTrack, onOpenModal }: WebHeroProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const currentSlide = HERO_SLIDES[slideIndex];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePrimaryCta = (action: HeroSlide['ctaAction']) => {
    if (action === 'onboarding') {
      onOpenModal({ mode: 'onboarding' });
    } else if (action === 'lab') {
      scrollTo('practice-lab');
    } else {
      scrollTo('tracks');
    }
  };

  const prevSlide = () =>
    setSlideIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  const nextSlide = () =>
    setSlideIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));

  const quickTracks: Array<{
    title: string;
    desc: string;
    icon: ReactNode;
    onClick: () => void;
  }> = [
    {
      title: '온라인 셀러',
      desc: '소싱 · 상세페이지 · AI 마케팅',
      icon: <ShoppingBag className="w-5 h-5 text-[#0052CC]" />,
      onClick: () => {
        onSelectTrack('seller');
        scrollTo('tracks');
      },
    },
    {
      title: '유튜브 크리에이터',
      desc: '무노출 쇼츠 · 대본 · AI 영상',
      icon: <Youtube className="w-5 h-5 text-[#0052CC]" />,
      onClick: () => {
        onSelectTrack('youtube');
        scrollTo('tracks');
      },
    },
    {
      title: '블로그 애드센스',
      desc: 'SEO 글쓰기 · 승인 · 수익화',
      icon: <FileText className="w-5 h-5 text-[#0052CC]" />,
      onClick: () => {
        onSelectTrack('blog');
        scrollTo('tracks');
      },
    },
    {
      title: '1:1 온보딩 컨설팅',
      desc: '왕초보 초기 세팅 밀착 코칭',
      icon: <UserCheck className="w-5 h-5 text-[#0052CC]" />,
      onClick: () => onOpenModal({ mode: 'onboarding' }),
    },
  ];

  return (
    <section className="pt-22 pb-14 md:pt-24 md:pb-16 bg-[#F4F7FB]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Main Banner Frame (ebsai.co.kr signature carousel card) */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Copy Zone */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="text-xs font-bold text-[#0052CC] tracking-tight">
                    {currentSlide.kicker}
                  </span>
                  <span className="font-mono tabular-nums text-xs text-slate-400">
                    0{slideIndex + 1} / 0{HERO_SLIDES.length}
                  </span>
                </div>

                <h1 className="text-[2rem] sm:text-[2.6rem] lg:text-[2.95rem] font-extrabold tracking-tight text-slate-900 leading-[1.18] text-balance mb-4">
                  {currentSlide.titleLine1}
                  <br />
                  <span className="text-[#0052CC]">{currentSlide.titleLine2}</span>
                </h1>

                <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed mb-7">
                  {currentSlide.subtitle}
                </p>

                {/* Primary CTA + Text Secondary */}
                <div className="flex flex-wrap items-center gap-4 mb-8">
                  <button
                    type="button"
                    onClick={() => handlePrimaryCta(currentSlide.ctaAction)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0052CC] hover:bg-[#003F9E] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{currentSlide.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollTo(currentSlide.secondaryTarget)}
                    className="text-sm font-semibold text-slate-700 hover:text-[#0052CC] underline underline-offset-4 decoration-slate-300 hover:decoration-[#0052CC] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {currentSlide.secondaryLabel}
                  </button>
                </div>
              </div>

              {/* Bottom Unboxed Metadata + Carousel Controls */}
              <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                  {currentSlide.meta.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      <span>{item}</span>
                      {idx < currentSlide.meta.length - 1 && (
                        <span aria-hidden="true" className="text-slate-300">·</span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="이전 배너"
                    className="w-8 h-8 rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="다음 배너"
                    className="w-8 h-8 rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Editorial Visual Zone */}
            <div className="lg:col-span-6 bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200 min-h-[240px] sm:min-h-[320px] lg:min-h-[400px] relative">
              {!failedImages[currentSlide.id] ? (
                <img
                  src={currentSlide.image}
                  alt={currentSlide.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [currentSlide.id]: true }))
                  }
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-slate-400">
                  <GraduationCap className="w-10 h-10 mb-2 text-slate-300" />
                  <span className="text-sm font-medium text-slate-500">AVRO AI Master Class</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4-Column Quick Track Launch Bar (ebsai.co.kr quick curation strip) */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {quickTracks.map((qt) => (
            <button
              key={qt.title}
              type="button"
              onClick={qt.onClick}
              className="group bg-white hover:bg-[#F8FAFF] border border-slate-200 hover:border-[#0052CC]/40 rounded-xl p-4 sm:p-5 text-left transition-all flex items-center justify-between gap-3 cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#EFF5FF] flex items-center justify-center shrink-0">
                  {qt.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 group-hover:text-[#0052CC] transition-colors truncate">
                    {qt.title}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5 truncate">{qt.desc}</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#0052CC] group-hover:translate-x-0.5 transition-all shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
