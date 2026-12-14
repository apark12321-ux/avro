import { useRef, useState } from 'react';
import { ArrowRight, Play, Pause } from 'lucide-react';

interface InseqHeroAndNeedsProps {
  onJumpToConsult: (presetSolution?: string) => void;
}

const TRUSTED_PARTNERS = [
  { name: 'EBS', note: '7년 연속 협력' },
  { name: '미래엔', note: '3년 연속 웹 · AI QA' },
  { name: '웅진씽크빅', note: '수학 평가 콘텐츠' },
  { name: 'MathHWP', note: '수식 AI 플랫폼' },
];

const CORE_PILLARS = [
  {
    num: '01',
    title: '이러닝 · 온라인교육 현장 전문성',
    desc: '대형 교육·출판사 출신 전문가가 2016년 설립해, 10년간 교육 플랫폼 운영과 콘텐츠 실무를 직접 이끌어왔습니다.',
  },
  {
    num: '02',
    title: '대형 파트너와 검증된 운영 · QA 기준',
    desc: '수년간 이어진 장기 협력을 통해 일정 준수, 무중단 운영, AI 디지털교과서 수준의 정밀 검수 체계를 갖췄습니다.',
  },
  {
    num: '03',
    title: '실무에서 작동하는 AI · 웹 확장',
    desc: '보여주기식 데모가 아니라, 현업 데이터와 업무 흐름에 바로 붙는 맞춤형 AI 자동화와 웹 플랫폼을 구현합니다.',
  },
];

export default function InseqHeroAndNeeds({ onJumpToConsult }: InseqHeroAndNeedsProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleVideoPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      {/* SECTION 1: Clean Editorial Hero + Minimal Partner Proof Bar */}
      <section className="w-full pt-[72px] bg-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-16 sm:pb-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left: Single Crisp Statement + Primary Action */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="text-[13px] font-semibold text-[#F54090] mb-4">
                Since 2016 · EdTech &amp; AI Engineering
              </div>

              <h1 className="text-[36px] sm:text-[46px] lg:text-[52px] font-extrabold text-[#0F172A] leading-[1.18] tracking-[-0.04em] text-balance">
                이러닝 · 온라인교육
                <br />
                현장을 가장 잘 아는 팀,
                <br />
                AI · 웹으로 확장합니다.
              </h1>

              <p className="mt-6 text-[16px] text-[#64748B] leading-[1.7] max-w-[440px]">
                10년간 교육 플랫폼과 콘텐츠를 책임져 온 에이브로가
                검증된 운영·QA 역량에 <strong className="text-[#0F172A] font-semibold">맞춤형 AI·웹 기술</strong>을 더했습니다.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onJumpToConsult('프로젝트 턴키 의뢰')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white text-[14.5px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>견적상담하기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#projects"
                  className="inline-flex items-center px-6 py-3.5 rounded-full border border-[#E2E8F0] hover:border-[#0F172A] text-[#334155] hover:text-[#0F172A] text-[14.5px] font-semibold transition-colors whitespace-nowrap"
                >
                  수행실적 보기
                </a>
              </div>
            </div>

            {/* Right: Clean Real-Motion Showreel Video */}
            <div className="lg:col-span-6">
              <div className="relative w-full h-full min-h-[290px] sm:min-h-[385px] rounded-[24px] overflow-hidden bg-[#0F172A]">
                <video
                  ref={videoRef}
                  src="/videos/avro-hero-reel.mp4?v=3"
                  poster="/videos/avro-hero-poster.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  aria-label="에이브로 쇼릴 영상"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={toggleVideoPlay}
                  aria-label={isPlaying ? '영상 일시정지' : '영상 재생'}
                  className="absolute bottom-5 right-5 w-10 h-10 rounded-full bg-black/45 hover:bg-[#F54090] text-white backdrop-blur-sm border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Ultra-Minimal Partner Proof Bar (4 clean columns, scannable in 1 second) */}
          <div className="mt-16 sm:mt-20 pt-8 border-t border-[#EAECEF] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#EAECEF]">
            {TRUSTED_PARTNERS.map((partner, idx) => (
              <div
                key={partner.name}
                className={idx === 0 ? 'lg:pr-8' : idx === TRUSTED_PARTNERS.length - 1 ? 'lg:pl-8' : 'lg:px-8'}
              >
                <div className="text-[19px] font-extrabold tracking-[-0.03em] text-[#0F172A]">
                  {partner.name}
                </div>
                <div className="mt-1 text-[13px] text-[#64748B]">{partner.note}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Calm Obsidian Mission Band */}
        <div className="w-full bg-[#090B10] text-white py-16 sm:py-20">
          <div className="max-w-[1160px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="text-[13px] font-semibold text-white/45 mb-3">Our Mission</div>
              <h2 className="text-[26px] sm:text-[36px] font-extrabold leading-[1.3] tracking-[-0.035em]">
                <span className="text-inseq-gradient">
                  현장을 아는 전문성으로.
                  <br className="sm:hidden" /> AI 시대의 기술로 확장합니다.
                </span>
              </h2>
            </div>
            <p className="text-[15px] text-white/65 leading-[1.7] max-w-[420px]">
              10년간 검증된 플랫폼 운영·검수 기본기 위에 최신 AI와 웹 엔지니어링을 결합해 오래 쓰이는 결과물을 만듭니다.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: Why AVRO — Clean 3-Column Editorial Summary (Zero Clutter) */}
      <section id="needs" className="w-full bg-white py-24 sm:py-28 scroll-mt-[72px]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-[540px] mb-14">
            <div className="text-[13px] font-semibold text-[#F54090] mb-2.5">Why AVRO</div>
            <h2 className="text-[28px] sm:text-[38px] font-extrabold text-[#0F172A] leading-[1.26] tracking-[-0.035em]">
              교육 현장의 이해와 기술력이
              <br />
              만나는 지점에 있습니다
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 border-t border-[#E2E8F0] pt-10">
            {CORE_PILLARS.map((item) => (
              <div key={item.num}>
                <div className="font-display text-[13px] font-bold text-[#F54090] tabular-nums mb-3.5">
                  {item.num}
                </div>
                <h3 className="text-[19px] font-bold tracking-[-0.025em] text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] text-[#64748B] leading-[1.72]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
