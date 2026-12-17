import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import webAdminImg from '../assets/images/avro_membership_onboarding_1797212560166.jpg';
import youtubeOnboardingImg from '../assets/images/course_youtube_creator_1796300018667.jpg';
import aiQaWorkspaceImg from '../assets/images/story_ai_textbook_qa_1797262512200.jpg';

interface InseqProcessAndStoryProps {
  onJumpToConsult: (presetSolution?: string) => void;
}

const PROCESS_STEPS = [
  {
    num: '01',
    title: '무료 상담',
    desc: '목표·범위 파악 후 24시간 내 맞춤 견적과 일정 제안',
  },
  {
    num: '02',
    title: '기획 · 설계',
    desc: '화면설계(IA)·어드민 구조·AI/유튜브 워크플로우 확정',
  },
  {
    num: '03',
    title: '제작 · 개발',
    desc: '주간 공유 링크로 작업 현황을 투명하게 확인하며 구현',
  },
  {
    num: '04',
    title: 'QA · 온보딩',
    desc: '시나리오 기능 검수(QA) 및 어드민·유튜브 실전 교육',
  },
  {
    num: '05',
    title: '오픈 · 운영',
    desc: '원본 소스·계정 100% 고객 명의 이관 및 지속 유지보수',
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
    id: 'story-web-admin',
    category: '웹사이트 · 어드민',
    date: '2025.02',
    title: '비개발자도 바로 운영하는 웹사이트와 맞춤형 관리자 어드민(CMS) 설계 기준',
    image: webAdminImg,
    consultKey: '웹사이트 · 어드민 개발',
    body: [
      '웹사이트를 멋지게 만들고도 문구 하나 수정하거나 게시물을 올릴 때마다 매번 외주에 의존해야 한다면 운영 비용이 계속 쌓입니다. 좋은 웹사이트는 처음부터 운영자가 직접 다룰 수 있는 어드민(CMS)까지 함께 설계되어야 합니다.',
      '기업 공식 사이트, 브랜드 랜딩, 학원·교육 포털을 구축할 때 실제 담당자의 업무 흐름에 맞춰 공지·문의·콘텐츠·권한 관리를 단순하게 구성합니다. 불필요한 메뉴를 덜어내고 하루 5분이면 관리할 수 있는 화면을 만드는 것이 핵심입니다.',
      '도메인과 서버, 원본 소스코드는 100% 고객 명의로 투명하게 이관하며, 네이버 서치어드바이저·구글 서치콘솔 색인과 구조화 데이터(JSON-LD)까지 기본으로 세팅해 드립니다.',
    ],
  },
  {
    id: 'story-ai-youtube',
    category: 'AI 유튜브 온보딩',
    date: '2025.02',
    title: 'AI로 시작하는 유튜브 온보딩 — 채널 세팅부터 대본·썸네일·편집 워크플로우까지',
    image: youtubeOnboardingImg,
    consultKey: 'AI 유튜브 온보딩',
    body: [
      '유튜브를 시작하고 싶어도 채널 초기 세팅, 촬영·화면 녹화 환경, 대본 작성과 편집 부담 때문에 첫 영상 업로드에서 멈추는 경우가 많습니다. 특히 기업 홍보 담당자, 학원·강사, 시니어 크리에이터일수록 단순하고 반복 가능한 제작 구조가 필요합니다.',
      '기존 유튜브 개설·코칭 노하우에 최신 AI 도구를 결합해, 주제 기획 → AI 대본 초안 → 썸네일·자막 템플릿 → 얼굴 무노출/화면 녹화 업로드까지 혼자서도 꾸준히 이어갈 수 있는 맞춤형 워크플로우를 세팅합니다.',
      '복잡한 영상 이론 대신 실제 채널 개설, 브랜딩 세팅, 첫 콘텐츠 업로드까지 1:1 실전 온보딩으로 함께 완성해 드립니다.',
    ],
  },
  {
    id: 'story-ai-qa',
    category: 'AI 개발 · 플랫폼 QA',
    date: '2025.01',
    title: '보여주기식 AI 데모가 아닌, 현업에서 안정적으로 돌아가는 AI 개발과 정밀 QA',
    image: aiQaWorkspaceImg,
    consultKey: 'AI 기획 · 에이전트 개발',
    body: [
      '생성형 AI와 웹 플랫폼이 실제 업무에서 성과를 내려면, 모델 성능 못지않게 현업 데이터 구조에 맞춘 기획과 예외 상황을 잡아내는 검수(QA) 체계가 결정적입니다.',
      'EBS 7년 연속 협력, 미래엔 AI 디지털교과서 3년 연속 기능 검수(QA), MathHWP 수식 AI 변환 고도화까지 대형 프로젝트를 수행하며 쌓은 기준으로 사내 문서 RAG 검색, PDF·수식 자동화, 고객응대 에이전트를 설계합니다.',
      '기획 단계에서 불필요한 기능을 덜어내고 핵심 자동화부터 빠르게 적용한 뒤, 크로스브라우징·응답 속도·시나리오 QA까지 마무리해 오래 쓰이는 서비스를 납품합니다.',
    ],
  },
];

export default function InseqProcessAndStory({ onJumpToConsult }: InseqProcessAndStoryProps) {
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);

  return (
    <>
      {/* SECTION 7: PROCESS — Clean 5-Step Editorial Timeline */}
      <section id="process" className="bg-[#F8FAFC] py-20 sm:py-24 scroll-mt-[72px]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-[14.5px] font-semibold text-[#F54090] mb-2.5">Process</div>
              <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.035em] leading-[1.25] text-[#0F172A]">
                심플한 5단계 진행 절차
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onJumpToConsult('프로젝트 턴키 의뢰')}
              className="inline-flex items-center gap-1.5 text-[15.5px] font-bold text-[#0F172A] hover:text-[#F54090] transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>무료 상담 시작하기</span>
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
                <h3 className="mt-4 text-[18px] font-bold tracking-[-0.02em] text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15.5px] text-[#64748B] leading-[1.65]">{item.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SECTION 8: INSIGHTS — 3 Clean Editorial Cards */}
      <section id="story" className="bg-white py-20 sm:py-24 scroll-mt-[72px]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="mb-12">
            <div className="text-[14.5px] font-semibold text-[#F54090] mb-2.5">Insights</div>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.035em] leading-[1.25] text-[#0F172A]">
              실무 인사이트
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
                    <div className="text-[13.5px] font-semibold text-[#64748B]">
                      <span className="text-[#F54090]">{story.category}</span>
                      <span className="mx-1.5">·</span>
                      <span className="font-display">{story.date}</span>
                    </div>
                    <h3 className="mt-2 text-[19px] font-bold tracking-[-0.025em] leading-[1.48] text-[#0F172A] group-hover:text-[#F54090] transition-colors">
                      {story.title}
                    </h3>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Insight Article Reader Modal */}
      {activeStory && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveStory(null)}
        >
          <div
            className="bg-white rounded-[24px] max-w-[640px] w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[230px] sm:h-[275px] shrink-0 bg-[#0F172A]">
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
                <div className="text-[13px] font-semibold text-[#F9A8D4]">
                  {activeStory.category} · {activeStory.date}
                </div>
                <h3 className="mt-1 text-[20px] sm:text-[22px] font-extrabold leading-[1.35]">
                  {activeStory.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-4 text-[16.5px] text-[#334155] leading-[1.85]">
              {activeStory.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}

              <div className="pt-6 mt-6 border-t border-[#F1F5F9] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[14.5px] font-semibold text-[#64748B]">
                  관련 프로젝트 도입을 고민 중이신가요?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const key = activeStory.consultKey;
                    setActiveStory(null);
                    onJumpToConsult(key);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F54090] hover:bg-[#ED237C] text-white text-[15px] font-bold cursor-pointer"
                >
                  <span>관련 서비스 문의</span>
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
