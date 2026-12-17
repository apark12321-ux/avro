import { useEffect, useState } from 'react';
import mathhwpImg from '../assets/images/portfolio_mathhwp_1795482341060.jpg';
import { ArrowRight, Play, Pause } from 'lucide-react';

interface InseqHeroAndNeedsProps {
  onJumpToConsult: (presetSolution?: string) => void;
}

const TRUSTED_PARTNERS = [
  {
    name: 'EBS',
    note: '7년 연속 협력',
    logo: '/logos/ebs.png',
    logoHeight: 'h-[56px]',
    showWordmark: false,
  },
  {
    name: '미래엔',
    note: '3년 연속 웹 · AI QA',
    logo: '/logos/miraen.svg',
    logoHeight: 'h-[30px]',
    showWordmark: false,
  },
  {
    name: '웅진씽크빅',
    note: '평가 콘텐츠 파트너',
    logo: '/logos/woongjin.svg',
    logoHeight: 'h-[48px]',
    showWordmark: false,
  },
  {
    name: 'MathHWP',
    note: '수식 AI 플랫폼',
    logo: '/logos/mathhwp.png',
    logoHeight: 'h-[37px]',
    showWordmark: true,
  },
];

const HERO_SLIDES = [
  {
    partner: 'EBS',
    tag: '플랫폼 운영 · 콘텐츠',
    title: '이러닝 플랫폼 운영 대행 및 수학 콘텐츠 개발',
    image: '/portfolio/ebs-official.jpg',
  },
  {
    partner: '미래엔',
    tag: '웹 유지관리 · AI 디지털교과서 QA',
    title: '브랜드 웹 유지관리와 AI 디지털교과서 정밀 QA',
    image: '/portfolio/miraen-official.jpg',
  },
  {
    partner: '웅진씽크빅',
    tag: '평가 콘텐츠',
    title: '수학 시험지 · 평가 문항 및 해설 제작',
    image: '/portfolio/woongjin-official.jpg',
  },
  {
    partner: 'MathHWP',
    tag: '수식 AI 플랫폼',
    title: 'PDF 수학 문항을 HWPX 수식 문서로 변환하는 AI 조판',
    image: mathhwpImg,
  },
];

const CORE_PILLARS = [
  {
    num: '01',
    title: 'AI 기획 · 제작 · 개발 원스톱',
    desc: '아이디어 기획부터 디자인, 웹·어드민 구축, AI 자동화 연동까지 하나의 팀이 끝까지 만듭니다.',
  },
  {
    num: '02',
    title: '10년 플랫폼 운영 · QA 기준',
    desc: '2016년부터 EBS·미래엔 등과 장기 협업하며 다져온 일정 준수와 정밀 검수 체계를 갖췄습니다.',
  },
  {
    num: '03',
    title: '바로 쓰는 실무형 결과물',
    desc: '비개발자도 쉽게 쓰는 어드민(CMS), 업무용 AI 툴, 유튜브 온보딩까지 인수인계 후 즉시 운영 가능합니다.',
  },
];

export default function InseqHeroAndNeeds({ onJumpToConsult }: InseqHeroAndNeedsProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(
    () => typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  return (
    <>
      {/* SECTION 1: AI Planning · Production · Engineering Hero */}
      <section className="w-full pt-[72px] bg-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-16 sm:pb-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left: Clear AI Agency Value Proposition */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="text-[14.5px] font-semibold text-[#F54090] mb-4">
                Since 2016 · AI Planning · Production · Engineering
              </div>

              <h1 className="text-[36px] sm:text-[46px] lg:text-[52px] font-extrabold text-[#0F172A] leading-[1.18] tracking-[-0.04em] text-balance">
                AI 전문 기획부터
                <br />
                제작 · 개발까지,
                <br />
                바로 쓰는 결과를 만듭니다.
              </h1>

              <p className="mt-6 text-[17px] text-[#64748B] leading-[1.7] max-w-[450px]">
                <strong className="text-[#0F172A] font-semibold">AI 에이전트 · 웹사이트 · 어드민 · AI 유튜브 온보딩</strong>까지 —
                10년의 플랫폼 실무 경험으로 단순하고 확실하게 구현합니다.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onJumpToConsult('프로젝트 턴키 의뢰')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white text-[16px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>프로젝트 문의하기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#service"
                  className="inline-flex items-center px-6 py-3.5 rounded-full border border-[#E2E8F0] hover:border-[#0F172A] text-[#334155] hover:text-[#0F172A] text-[16px] font-semibold transition-colors whitespace-nowrap"
                >
                  서비스 살펴보기
                </a>
              </div>
            </div>

            {/* Right: Real Portfolio Showcase */}
            <div className="lg:col-span-6">
              <div className="relative w-full h-full min-h-[320px] sm:min-h-[420px] rounded-[24px] overflow-hidden bg-[#0F172A]">
                {HERO_SLIDES.map((slide, idx) => (
                  <img
                    key={slide.partner}
                    src={slide.image}
                    alt={`${slide.partner} — ${slide.title}`}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1200ms] ease-out ${
                      idx === activeSlide ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
                    }`}
                  />
                ))}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute left-5 right-20 bottom-5 text-white">
                  <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#F54090] text-[12.5px] font-bold">
                    {HERO_SLIDES[activeSlide].tag}
                  </div>
                  <div className="mt-2.5 text-[19px] sm:text-[21px] font-extrabold leading-snug tracking-[-0.02em]">
                    {HERO_SLIDES[activeSlide].partner} · {HERO_SLIDES[activeSlide].title}
                  </div>
                  <div className="mt-3.5 flex items-center gap-1.5">
                    {HERO_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.partner}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`${slide.partner} 실적 보기`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === activeSlide ? 'w-7 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/70'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? '슬라이드 일시정지' : '슬라이드 재생'}
                  className="absolute bottom-5 right-5 w-10 h-10 rounded-full bg-black/45 hover:bg-[#F54090] text-white backdrop-blur-sm border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Official Partner Proof Bar */}
          <div className="mt-16 sm:mt-20 pt-8 border-t border-[#EAECEF] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#EAECEF]">
            {TRUSTED_PARTNERS.map((partner, idx) => (
              <div
                key={partner.name}
                className={idx === 0 ? 'lg:pr-8' : idx === TRUSTED_PARTNERS.length - 1 ? 'lg:pl-8' : 'lg:px-8'}
              >
                <div className="h-[60px] flex items-center gap-2">
                  <img
                    src={partner.logo}
                    alt={`${partner.name} 공식 로고`}
                    className={`${partner.logoHeight} w-auto max-w-[190px] object-contain object-left`}
                  />
                  {partner.showWordmark && (
                    <span className="font-display text-[18px] font-extrabold tracking-[-0.03em] text-[#0F172A]">
                      {partner.name}
                    </span>
                  )}
                </div>
                <div className="mt-2 text-[14.5px] text-[#64748B]">{partner.note}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Calm Obsidian Statement Band */}
        <div className="w-full bg-[#090B10] text-white py-15 sm:py-18">
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="text-[14.5px] font-semibold text-white/45 mb-3">Our Focus</div>
              <h2 className="text-[26px] sm:text-[34px] font-extrabold leading-[1.32] tracking-[-0.035em]">
                <span className="text-inseq-gradient">
                  복잡한 AI와 웹 기술,
                  <br className="sm:hidden" /> 현장에서 바로 쓰이게 만듭니다.
                </span>
              </h2>
            </div>
            <p className="text-[16.5px] text-white/65 leading-[1.7] max-w-[410px]">
              보여주기식 데모가 아니라, 실제 매출과 업무 효율로 이어지는 AI·웹·콘텐츠 시스템을 설계합니다.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: Why Us — Concise 3-Column Strip */}
      <section id="needs" className="w-full bg-white py-22 sm:py-26 scroll-mt-[72px]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-[520px] mb-12">
            <div className="text-[14.5px] font-semibold text-[#F54090] mb-2.5">Why Us</div>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#0F172A] leading-[1.26] tracking-[-0.035em]">
              기획 · 제작 · 개발을
              <br />
              따로 맡길 필요가 없습니다
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 border-t border-[#E2E8F0] pt-10">
            {CORE_PILLARS.map((item) => (
              <div key={item.num}>
                <div className="font-display text-[14.5px] font-bold text-[#F54090] tabular-nums mb-3">
                  {item.num}
                </div>
                <h3 className="text-[20px] font-bold tracking-[-0.025em] text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[16px] text-[#64748B] leading-[1.7]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
