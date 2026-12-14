import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import onboardingImg from '../assets/images/avro_membership_onboarding_1797212560166.jpg';
import darkTechImg from '../assets/images/avro_pillar3_dark_tech_1797212559430.jpg';
import editorialImg from '../assets/images/editorial_book_spread_1795479631800.jpg';

interface InseqProcessAndStoryProps {
  onJumpToConsult: (presetSolution?: string) => void;
}

const PROCESS_STEPS = [
  {
    num: '01',
    title: '무료 견적 상담',
    desc: '목적·범위 파악 후 24시간 내 맞춤 견적과 일정 제안',
  },
  {
    num: '02',
    title: '전자계약 체결',
    desc: '과업 범위와 마일스톤 확정 후 전담 PM 배정',
  },
  {
    num: '03',
    title: '킥오프 · 협업 세팅',
    desc: 'PMS · Figma · Git · Slack 전용 협업 채널 개설',
  },
  {
    num: '04',
    title: '주간 스프린트 진행',
    desc: '스테이징 링크 상시 공유 및 실시간 피드백 반영',
  },
  {
    num: '05',
    title: '최종 검수 · 운영',
    desc: '정밀 QA·기술 점검 후 원본 소스 이관 및 유지보수',
  },
];

interface StoryItem {
  id: string;
  category: string;
  date: string;
  title: string;
  image: string;
  consultKey: string;
  body: string[];
}

const STORIES: StoryItem[] = [
  {
    id: 'story-heritage-evolution',
    category: 'AVRO 인사이트',
    date: '2025.02',
    title: '이러닝 · 온라인교육 전문가의 10년 현장 경험이 AI·웹 개발의 경쟁력이 된 이유',
    image: onboardingImg,
    consultKey: 'AVRO Web · 이러닝 플랫폼',
    body: [
      '대형 교육·출판사에서 온라인교육과 콘텐츠 실무를 거친 대표의 현장 경험을 바탕으로 2016년 설립된 에이브로는, 지난 10년간 이러닝 플랫폼 운영, 온라인교육 콘텐츠 개발, 웹 유지관리 및 QA 분야에서 꾸준한 신뢰를 쌓아왔습니다.',
      'EBS 7년 연속 협력, 미래엔 브랜드 웹 유지관리 및 AI 디지털교과서 기능 검수 3년 연속 수행, 웅진씽크빅 수학 평가 문항 제작 등 대형 프로젝트를 오래 수행하며 얻은 확신은 분명합니다. 화려한 겉모습보다 중요한 것은 일정 준수, 운영자가 쓰기 쉬운 구조, 그리고 오류를 사전에 잡는 검수(QA) 체계입니다.',
      '새롭게 도약하는 에이브로는 이러닝·온라인교육 현장의 깊은 이해 위에 맞춤형 AI 에이전트와 모던 풀스택 웹 기술을 결합했습니다. 단발성 데모가 아니라, 실제 현장에서 매일 쓰이고 오래 유지되는 프로덕트를 만드는 것이 에이브로의 기준입니다.',
    ],
  },
  {
    id: 'story-ai-qa',
    category: '플랫폼 QA · 최적화',
    date: '2025.02',
    title: 'AI 디지털교과서 기능 검수(QA)와 검색 친화적 기술 세팅이 서비스 신뢰도를 결정합니다',
    image: editorialImg,
    consultKey: '플랫폼 QA · 기술 최적화',
    body: [
      'AI 기능이 들어간 최신 웹 플랫폼일수록 예상치 못한 브라우저·모바일 환경 오류나 응답 지연이 빈번합니다. 미래엔 AI 디지털교과서 플랫폼 기능 검수를 다년간 수행하며 에이브로는 단순 클릭 테스트를 넘어 실제 학습·업무 흐름 기준의 시나리오 QA 프로세스를 정립했습니다.',
      '웹사이트 구축에서도 마찬가지입니다. 개발사가 보장할 수 없는 무리한 검색 순위 약속 대신, 시맨틱 마크업, JSON-LD 구조화 데이터, OpenGraph, Core Web Vitals 속도 튜닝, 서치콘솔·서치어드바이저 색인 점검 등 기술적으로 100% 검증 가능한 기본기를 완벽하게 납품합니다.',
      '탄탄한 QA와 웹 표준 기술 세팅은 서비스 오픈 이후의 유지보수 비용을 줄이고 장기적인 브랜드 신뢰도를 쌓는 가장 확실한 투자입니다.',
    ],
  },
  {
    id: 'story-mathhwp-ai',
    category: 'AI 엔지니어링',
    date: '2025.01',
    title: '수학 문항 데이터에서 수식 AI(MathHWP)까지 — 현업 도메인 기반 AI 자동화 설계기',
    image: darkTechImg,
    consultKey: 'AVRO AI 에이전트',
    body: [
      '생성형 AI가 실제 현업에서 성과를 내려면 모델 성능 못지않게 해당 도메인의 데이터 구조와 작업자의 Pain Point를 정확히 아는 것이 중요합니다.',
      '에이브로는 EBS·웅진씽크빅 문항 개발 현장에서 가장 시간이 많이 걸리는 PDF 수식 재조판 문제를 깊이 이해하고 있었기에, MathHWP(mathhwp.com) 수식 AI 변환 플랫폼의 교육과정 기획과 데이터 정밀 변환 고도화에 전략적 파트너로 참여할 수 있었습니다.',
      '이제 이러한 문서 파싱·변환·검증 노하우를 일반 기업의 사내 문서 RAG 검색, 고객상담 자동화, 반복 리포트 생성 에이전트로 확장해 실질적인 업무 시간 단축을 돕고 있습니다.',
    ],
  },
];

export default function InseqProcessAndStory({ onJumpToConsult }: InseqProcessAndStoryProps) {
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);

  return (
    <>
      {/* SECTION 7: PROCESS — Sleek 5-Step Editorial Timeline */}
      <section id="process" className="bg-[#F8FAFC] py-22 sm:py-26 scroll-mt-[72px]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-[13px] font-semibold text-[#F54090] mb-2.5">Process</div>
              <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.035em] leading-[1.25] text-[#0F172A]">
                투명한 5단계 진행 절차
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onJumpToConsult('프로젝트 턴키 의뢰')}
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0F172A] hover:text-[#F54090] transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>무료 견적 상담 시작하기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-[#E2E8F0]">
            {PROCESS_STEPS.map((item) => (
              <li
                key={item.num}
                className="pt-7 pb-4 lg:pr-6 border-b sm:border-b-0 border-[#EAECEF]"
              >
                <div className="font-display text-[28px] font-light text-[#0F172A]/25 tabular-nums leading-none">
                  {item.num}
                </div>
                <h3 className="mt-4 text-[17px] font-bold tracking-[-0.02em] text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] text-[#64748B] leading-[1.65]">{item.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SECTION 8: STORY — Clean 3-Column Editorial Cards */}
      <section id="story" className="bg-white py-22 sm:py-26 scroll-mt-[72px]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="mb-12">
            <div className="text-[13px] font-semibold text-[#F54090] mb-2.5">Story</div>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.035em] leading-[1.25] text-[#0F172A]">
              에이브로 인사이트
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {STORIES.map((story) => (
              <article
                key={story.id}
                onClick={() => setActiveStory(story)}
                className="group cursor-pointer flex flex-col"
              >
                <div className="aspect-[16/10] rounded-[20px] bg-[#0F172A] overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="pt-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[12.5px] font-semibold text-[#64748B]">
                      <span className="text-[#F54090]">{story.category}</span>
                      <span className="mx-1.5">·</span>
                      <span className="font-display">{story.date}</span>
                    </div>
                    <h3 className="mt-2 text-[18px] font-bold tracking-[-0.025em] leading-[1.48] text-[#0F172A] group-hover:text-[#F54090] transition-colors">
                      {story.title}
                    </h3>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Story Article Reader Modal */}
      {activeStory && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveStory(null)}
        >
          <div
            className="bg-white rounded-[24px] max-w-[640px] w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[200px] sm:h-[230px] shrink-0 bg-[#0F172A]">
              <img
                src={activeStory.image}
                alt={activeStory.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="닫기"
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <div className="text-[12px] font-semibold text-[#F9A8D4]">
                  {activeStory.category} · {activeStory.date}
                </div>
                <h3 className="mt-1 text-[20px] sm:text-[22px] font-extrabold leading-[1.35]">
                  {activeStory.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-4 text-[15px] text-[#334155] leading-[1.85]">
              {activeStory.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}

              <div className="pt-6 mt-6 border-t border-[#F1F5F9] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[13px] font-semibold text-[#64748B]">
                  관련 프로젝트 도입을 고민 중이신가요?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const key = activeStory.consultKey;
                    setActiveStory(null);
                    onJumpToConsult(key);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F54090] hover:bg-[#ED237C] text-white text-[13.5px] font-bold cursor-pointer"
                >
                  <span>관련 솔루션 문의</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
