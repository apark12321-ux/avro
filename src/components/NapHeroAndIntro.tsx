import heroCrosswalkImg from '../assets/images/napnap_hero_crosswalk_1796389095115.jpg';

interface NapHeroAndIntroProps {
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
}

const PAIN_BUBBLES = [
  {
    id: 'paper',
    text1: '강의는 수십 가지',
    text2: 'AI 툴은 매달 또 달라져?',
    align: 'self-start sm:ml-6 -rotate-[1.4deg]',
  },
  {
    id: 'cloud',
    text1: '혼자 하면 막막하고',
    text2: '초기 세팅부터 지치고',
    align: 'self-end sm:mr-6 rotate-[1.2deg]',
  },
  {
    id: 'clock',
    text1: '퇴근 후 시간은 없는데',
    text2: '매번 놓치지 않게 신경 써야 하는...',
    align: 'self-start sm:ml-10 -rotate-[0.8deg]',
  },
];

function PainIcon({ id }: { id: string }) {
  if (id === 'paper') {
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M14 14l9-6 11 4 6 10-4 12-10 6-11-3-6-10 5-13Z"
          fill="#FFFFFF"
          stroke="#D1D5DB"
          strokeWidth="1.6"
        />
        <path
          d="M15 21l8-4 8 6-3 10-10 1-3-13Z"
          fill="#E5E7EB"
        />
        <path
          d="M23 17l7-5M28 23l8-1M18 30l-5 4"
          stroke="#9CA3AF"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (id === 'cloud') {
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
        <circle cx="19" cy="24" r="9" fill="#CBD5E1" />
        <circle cx="29" cy="21" r="10" fill="#E2E8F0" />
        <circle cx="33" cy="28" r="7" fill="#94A3B8" />
        <circle cx="24" cy="29" r="8" fill="#B6C2D2" />
        <path d="M18 37l2-5M26 39l2-5M34 36l1.5-4" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
      <circle cx="24" cy="26" r="13" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
      <path d="M12 15l5-4M36 15l-5-4" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M24 19v7l5 3" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 37l-2 4M32 37l2 4" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export default function NapHeroAndIntro({ onOpenModal }: NapHeroAndIntroProps) {
  return (
    <>
      {/* 1. Full-Bleed Editorial Hero (Direct napnap.co.kr Crosswalk Lime-Sofa Aesthetic) */}
      <section className="relative w-full min-h-[92vh] lg:min-h-[96vh] bg-[#0A0A0A] overflow-hidden flex flex-col justify-between">
        {/* Background Editorial Campaign Photo */}
        <img
          src={heroCrosswalkImg}
          alt="도심 횡단보도 위 라임 소파에서 여유롭게 웃고 있는 크리에이터"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center sm:object-[center_45%]"
        />
        {/* Measured Top & Bottom Contrast Scrims */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/25 to-black/45"
          aria-hidden="true"
        />

        {/* Upper Stacked Typography Block */}
        <div className="relative z-10 w-full max-w-[1160px] mx-auto px-5 sm:px-8 pt-28 sm:pt-32 lg:pt-36">
          <h1 className="font-black tracking-[-0.04em] leading-[1.08] text-balance">
            <span className="block text-[46px] sm:text-[66px] lg:text-[82px] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
              신경 꺼도
            </span>
            <span className="block text-[46px] sm:text-[66px] lg:text-[82px] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
              모든 걸 누리는
            </span>
            <span className="mt-1 flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3.5">
              <span className="font-brush font-normal text-[#BBFF1A] text-[58px] sm:text-[82px] lg:text-[102px] leading-[0.95] -rotate-2 inline-block drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
                새로운
              </span>
              <span className="text-[46px] sm:text-[66px] lg:text-[82px] text-[#BBFF1A] drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
                수익화
              </span>
            </span>
          </h1>
        </div>

        {/* Lower Quiet Editorial Caption + Quick Action (Desktop & Mobile balanced) */}
        <div className="relative z-10 w-full max-w-[1160px] mx-auto px-5 sm:px-8 pb-10 sm:pb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <p className="text-[14px] sm:text-[16px] font-semibold text-white/90 leading-relaxed max-w-md drop-shadow">
            온라인 셀러 · 얼굴 없는 유튜브 쇼츠 · 블로그 애드센스
            <br />
            왕초보 기초 마스터 클래스 &amp; 1:1 온보딩
          </p>
          <button
            type="button"
            onClick={() => onOpenModal({ mode: 'onboarding' })}
            className="hidden sm:inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#BBFF1A] hover:bg-[#AEF212] text-[#111111] text-[15px] font-black transition-transform hover:scale-[1.02] cursor-pointer whitespace-nowrap shadow-xl"
          >
            1:1 무료 온보딩 사전 신청
          </button>
        </div>
      </section>

      {/* 2. Pain Points Section (Off-White #F4F5F7 + Lime Highlighter + 3 Floating Bubbles) */}
      <section id="pain-points" className="w-full bg-[#F4F5F7] pt-24 sm:pt-32 pb-20 sm:pb-28 scroll-mt-16">
        <div className="max-w-[760px] mx-auto px-5 sm:px-6 text-center">
          <h2 className="text-[30px] sm:text-[44px] lg:text-[50px] font-black text-[#111111] leading-[1.24] tracking-[-0.04em] text-balance">
            AI 수익화, 왜 이렇게 복잡하고
            <br />
            <span className="lime-highlight mt-1">신경 쓸 게 많아?</span>
          </h2>

          {/* 3 Staggered Tilted Speech Bubbles (Exact napnap.co.kr Rhythm) */}
          <div className="mt-14 sm:mt-16 flex flex-col gap-5 sm:gap-6 max-w-[540px] mx-auto">
            {PAIN_BUBBLES.map((bubble) => (
              <div
                key={bubble.id}
                className={`${bubble.align} w-full max-w-[390px] sm:max-w-[430px] rounded-full bg-[#E9ECEF] px-6 sm:px-7 py-4 sm:py-5 flex items-center gap-4 text-left shadow-[0_8px_24px_rgba(0,0,0,0.03)]`}
              >
                <PainIcon id={bubble.id} />
                <div className="text-[15px] sm:text-[17px] font-bold text-[#1A1A1A] leading-[1.38]">
                  <div>{bubble.text1}</div>
                  <div>{bubble.text2}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Dramatic Giant Curved Acid-Lime Arc Reveal (#BBFF1A Dome) */}
      <section className="w-full bg-[#F4F5F7] overflow-hidden pt-4">
        <div className="w-full bg-[#BBFF1A] rounded-t-[50%_110px] sm:rounded-t-[50%_180px] lg:rounded-t-[50%_240px] min-h-[76vh] sm:min-h-[82vh] flex flex-col items-center justify-center text-center px-5 py-28 sm:py-36">
          {/* Tone-on-tone Faded Lead-in ("그래서 탄생했습니다") */}
          <p className="text-[34px] sm:text-[52px] lg:text-[62px] font-black text-[#9EE00F] leading-[1.18] tracking-[-0.04em] select-none mb-20 sm:mb-28">
            그래서
            <br />
            탄생했습니다
          </p>

          {/* Sharp Black Focal Reveal Headline */}
          <h2 className="text-[40px] sm:text-[62px] lg:text-[74px] font-black text-[#111111] leading-[1.14] tracking-[-0.04em] text-balance">
            신경 꺼도 되는
            <br />
            새로운 AI 수익화
          </h2>
        </div>
      </section>
    </>
  );
}
