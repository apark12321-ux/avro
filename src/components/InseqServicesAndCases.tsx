import { useState, type FC } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import mathhwpImg from '../assets/images/portfolio_mathhwp_1795482341060.jpg';

interface InseqServicesAndCasesProps {
  onJumpToConsult: (presetSolution?: string) => void;
}

interface SolutionDetail {
  id: string;
  num: string;
  label: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  stack: string;
  consultKey: string;
}

const TURNKEY_STEPS = ['01 AI 기획', '02 UX/UI 디자인', '03 웹·어드민 개발', '04 AI·유튜브 연동', '05 QA · 오픈'];

const CORE_SERVICES: SolutionDetail[] = [
  {
    id: 'ai-planning-dev',
    num: '01',
    label: 'AI Planning & Dev',
    title: 'AI 기획 · 에이전트 개발',
    summary: '업무 자동화, 사내 문서 검색(RAG), PDF·수식 변환 AI까지 현업에 바로 붙는 AI 서비스를 기획·개발합니다.',
    description:
      '아이디어 검증과 AI 서비스 기획(IA/흐름 설계)부터 문서·수식 파싱 파이프라인, 사내 지식 검색(RAG), 고객응대 자동화 에이전트까지 실제 현업에서 동작하는 AI를 구축합니다.',
    deliverables: [
      '비즈니스 맞춤형 AI 워크플로우 · 서비스 기획 및 프로토타입 설계',
      'PDF · 문서 · 수식 정밀 인식 및 자동 변환 파이프라인 개발',
      '사내 문서 기반 RAG 검색 · 고객상담 · 반복 업무 자동화 연동',
    ],
    stack: 'TypeScript · Python · LLM / Vision API · RAG · Webhook',
    consultKey: 'AI 기획 · 에이전트 개발',
  },
  {
    id: 'web-admin',
    num: '02',
    label: 'Web & Admin',
    title: '웹사이트 · 어드민 개발',
    summary: '기업·브랜드·학원 반응형 웹사이트와 비개발자도 쉽게 운영하는 맞춤형 관리자 어드민(CMS)을 구축합니다.',
    description:
      '브랜드 공식 홈페이지, 원페이지 랜딩, 교육·이러닝 포털부터 콘텐츠·회원·문의를 손쉽게 관리하는 전용 어드민(CMS)까지 깔끔하게 구축하고 도메인·소스코드를 100% 고객 명의로 이관합니다.',
    deliverables: [
      'PC · 태블릿 · 모바일 반응형 기업·브랜드·학원 웹사이트 구축',
      '권한 관리 · 게시물 · 문의 · 통계를 다루는 맞춤형 어드민(CMS) 개발',
      '네이버·구글 검색 최적화(SEO/메타/JSON-LD) 및 100% 고객 명의 이관',
    ],
    stack: 'React · Next.js · Node.js · PostgreSQL · Cloud Infra',
    consultKey: '웹사이트 · 어드민 개발',
  },
  {
    id: 'ai-youtube',
    num: '03',
    label: 'AI YouTube Onboarding',
    title: 'AI 유튜브 온보딩',
    summary: '채널 기획·초기 세팅부터 AI 대본·썸네일·자막 워크플로우, 강사·기업·시니어 1:1 온보딩까지 지원합니다.',
    description:
      '유튜브를 처음 시작하는 기업·학원·강사·시니어 크리에이터가 시행착오 없이 바로 영상을 올릴 수 있도록 채널 개설·브랜딩 세팅과 AI 기반 제작 워크플로우를 원스톱으로 세팅해 드립니다.',
    deliverables: [
      '유튜브 채널 개설 · 채널아트 · 프로필 · 고정 설명란 초기 브랜딩 세팅',
      'AI 활용 기획 · 대본 작성 · 썸네일 · 자막 · 화면녹화 워크플로우 구축',
      '얼굴 무노출 강의 · 기업 홍보 채널 · 1:1 맞춤형 실전 온보딩 코칭',
    ],
    stack: 'YouTube Studio · AI Script/Thumbnail · OBS · Short-form Workflow',
    consultKey: 'AI 유튜브 온보딩',
  },
  {
    id: 'platform-qa',
    num: '04',
    label: 'QA & Optimization',
    title: '플랫폼 QA · 기술 최적화',
    summary: 'AI 디지털교과서·웹 시나리오 기능 검수(QA), 로딩 속도·검색 기술 세팅 및 장기 유지관리를 책임집니다.',
    description:
      '대형 교육·출판 플랫폼에서 검증된 시나리오 기반 정밀 QA와 크로스브라우징 검수, Core Web Vitals 속도 최적화, 검색엔진 기술 규격 세팅 및 안정적인 장기 유지보수를 제공합니다.',
    deliverables: [
      'AI 디지털교과서 · 웹 · 모바일 시나리오 기반 기능·UI 정밀 검수(QA)',
      '구글 서치콘솔 · 네이버 서치어드바이저 색인 및 구조화 데이터 세팅',
      '로딩 속도 개선 · 웹 표준 점검 및 정기 유지관리(SLA) 지원',
    ],
    stack: 'QA Test Suite · Core Web Vitals · JSON-LD · Search Console',
    consultKey: '플랫폼 QA · 기술 최적화',
  },
];

const TURNKEY_DETAIL: SolutionDetail = {
  id: 'turnkey',
  num: '00',
  label: 'All-in-One Turnkey',
  title: '프로젝트 턴키 의뢰',
  summary: 'AI 기획부터 웹사이트·어드민 개발, 유튜브·AI 연동, 정밀 QA 오픈까지 한 팀이 끝까지 책임집니다.',
  description:
    '2016년부터 대형 파트너 프로젝트를 수행해 온 기획·디자인·개발·QA 체계로 신규 서비스 구축부터 기존 사이트 리뉴얼, 어드민 고도화, AI·유튜브 온보딩 통합 구축까지 흔들림 없이 완수합니다.',
  deliverables: [
    '비즈니스 목표 기반 화면설계서(IA/와이어프레임) 및 기능명세 수립',
    '반응형 웹사이트 · 맞춤형 관리자 어드민(CMS) 통합 개발',
    'AI 자동화 워크플로우 · 유튜브 채널 세팅 및 정밀 QA 검수',
    '오픈 후 안정화 지원 및 원본 소스코드·운영 매뉴얼 100% 이관',
  ],
  stack: 'AI Planning · Full-Stack Web/Admin · YouTube Onboarding · QA',
  consultKey: '프로젝트 턴키 의뢰',
};

type ProjectCategory = '전체' | '플랫폼·운영' | '웹·QA 검수' | 'AI·에듀테크';

interface PortfolioProject {
  id: string;
  category: Exclude<ProjectCategory, '전체'>;
  partner: string;
  partnerLogo: string;
  logoHeight: string;
  showWordmark?: boolean;
  period: string;
  title: string;
  summary: string;
  metrics: string;
  image: string;
  scope: string[];
  stack: string;
  consultKey: string;
}

const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'ebs-platform',
    category: '플랫폼·운영',
    partner: 'EBS',
    partnerLogo: '/logos/ebs.png',
    logoHeight: 'h-[50px]',
    period: '2019 ~ 2025 · 7년 연속',
    title: 'EBS 플랫폼 운영 대행 및 수학 콘텐츠 개발',
    summary:
      '공영 교육방송 EBS와 7년 연속 협력하며 이러닝 플랫폼 운영 대행 및 매일 10분 수학, 수업지도안·문항 개발 전 과정을 안정적으로 수행했습니다.',
    metrics: '7년 연속 협력 · 플랫폼 운영 및 수학 콘텐츠 통합 수행',
    image: '/portfolio/ebs-official.jpg',
    scope: [
      'EBS 이러닝 플랫폼 운영 대행 및 학기별 이슈 대응',
      '매일 10분 수학 및 공교육 맞춤형 수학 콘텐츠·수업지도안 개발',
      '대규모 정기 업데이트 일정 관리 및 품질 검수',
    ],
    stack: 'Platform Operations · Admin/LMS · Math Curriculum',
    consultKey: '웹사이트 · 어드민 개발',
  },
  {
    id: 'miraen-web-qa',
    category: '웹·QA 검수',
    partner: '미래엔',
    partnerLogo: '/logos/miraen.svg',
    logoHeight: 'h-[26px]',
    period: '2023 ~ 2025 · 3년 연속',
    title: '미래엔 브랜드 웹 유지관리 · AI 디지털교과서 QA',
    summary:
      '미래엔 공식 브랜드 홈페이지 유지관리와 함께 차세대 AI 디지털교과서 플랫폼의 정밀 기능 검수(QA)를 3년 연속 수행했습니다.',
    metrics: '3년 연속 파트너십 · AI 디지털교과서 전 기능 정밀 QA',
    image: '/portfolio/miraen-official.jpg',
    scope: [
      '미래엔 공식 브랜드 웹사이트 상시 유지관리 및 콘텐츠 운영',
      'AI 디지털교과서 플랫폼 시나리오별 기능·UI/UX 정밀 검수(QA)',
      '크로스브라우징·디바이스 호환성 및 배포 전 최종 품질 검증',
    ],
    stack: 'Brand Web Maintenance · AI Textbook QA · Cross-Browsing',
    consultKey: '플랫폼 QA · 기술 최적화',
  },
  {
    id: 'woongjin-thinkbig',
    category: 'AI·에듀테크',
    partner: '웅진씽크빅',
    partnerLogo: '/logos/woongjin.svg',
    logoHeight: 'h-[42px]',
    period: '평가 콘텐츠 파트너',
    title: '웅진씽크빅 수학 시험지 · 평가 문항 및 해설 제작',
    summary:
      '웅진씽크빅의 핵심 수학 학습 평가 문항, 시험지 편집 및 정밀 정답·해설 콘텐츠 개발 파트너로 참여하고 있습니다.',
    metrics: '고난도 수식·평가 문항 정밀도 검증 · 체계적 제작 파이프라인',
    image: '/portfolio/woongjin-official.jpg',
    scope: [
      '교육과정 연계 수학 평가 문항 및 시험지 세트 기획·제작',
      '학습자 이해도를 높이는 단계별 정답·해설 원고 집필 및 검수',
      '수식 조판 표준화 및 출판·디지털 멀티포맷 납품',
    ],
    stack: 'Math Assessment · HWPX Publishing · Editorial QA',
    consultKey: '프로젝트 턴키 의뢰',
  },
  {
    id: 'mathhwp-ai',
    category: 'AI·에듀테크',
    partner: 'MathHWP',
    partnerLogo: '/logos/mathhwp.png',
    logoHeight: 'h-[32px]',
    showWordmark: true,
    period: '수식 AI 조판 플랫폼',
    title: 'MathHWP 수식 AI 조판 플랫폼 (PDF → HWPX)',
    summary:
      '축적한 수학 문항·조판 도메인 지식을 AI 기술로 확장하여, PDF 수학 문항을 편집 가능한 아래한글(HWPX) 수식 문서로 변환하는 플랫폼 구축·고도화에 참여했습니다.',
    metrics: '수식 조판 공수 대폭 단축 · AI 수식 변환 플랫폼 고도화',
    image: mathhwpImg,
    scope: [
      '교육과정·수학 문항 구조 기획 및 정밀 변환 알고리즘 자문',
      'PDF/이미지 수식 인식 → HWPX 변환 워크플로우 고도화',
      '교사·강사 실무 환경에 맞춘 웹 UX 검수 및 전략적 파트너십',
    ],
    stack: 'Vision AI · Math HWPX Conversion · Web Platform',
    consultKey: 'AI 기획 · 에이전트 개발',
  },
];

const CLIENT_REVIEWS = [
  {
    role: '공공 · 교육 플랫폼 운영 총괄',
    project: '대형 플랫폼 장기 운영 · 콘텐츠 협력',
    quotePrefix: '수년째 일관된 품질 기준과 안정적인 소통으로 ',
    quoteHighlight: '플랫폼 운영과 콘텐츠를 함께 책임져 주어 장기 파트너로 신뢰',
    quoteSuffix: '하고 있습니다.',
  },
  {
    role: '교육·출판 기업 디지털 플랫폼 PM',
    project: '브랜드 웹 유지관리 · AI 디지털교과서 기능 검수(QA)',
    quotePrefix: '실제 사용자 시나리오와 기기별 예외 케이스까지 꼼꼼하게 잡아내는 ',
    quoteHighlight: '정밀 QA 덕분에 촉박한 일정 속에서도 무사고 오픈',
    quoteSuffix: '을 마칠 수 있었습니다.',
  },
];

interface PortfolioCardProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
}

const PortfolioCard: FC<PortfolioCardProps> = ({ project, onSelect }) => {
  return (
    <article
      onClick={() => onSelect(project)}
      className="group bg-white rounded-[24px] overflow-hidden border border-[#E2E8F0] hover:border-[#0F172A]/25 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)] transition-all duration-300 cursor-pointer flex flex-col"
    >
      {/* Top Zone: Clean Unobstructed Official Partner Showcase Visual */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8FAFC] border-b border-[#F1F5F9]">
        <img
          src={project.image}
          alt={`${project.partner} — ${project.title}`}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      {/* Bottom Zone: Official Partner Logo + Title + Outcome */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3">
            <div className="h-[52px] flex items-center gap-1.5">
              <img
                src={project.partnerLogo}
                alt={`${project.partner} 공식 로고`}
                className={`${project.logoHeight} w-auto max-w-[168px] object-contain object-left`}
              />
              {project.showWordmark && (
                <span className="font-display text-[16.5px] font-extrabold tracking-[-0.03em] text-[#0F172A]">
                  {project.partner}
                </span>
              )}
            </div>
            <span className="text-[13px] font-medium text-[#64748B] shrink-0">{project.period}</span>
          </div>

          <h3 className="mt-4 text-[19px] sm:text-[20px] font-extrabold tracking-[-0.025em] leading-[1.36] text-[#0F172A] group-hover:text-[#F54090] transition-colors">
            {project.title}
          </h3>
        </div>

        <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex items-center justify-between gap-3 text-[14.5px] font-semibold">
          <span className="text-[#64748B] truncate">{project.metrics}</span>
          <span className="inline-flex items-center gap-1 text-[#0F172A] group-hover:text-[#F54090] transition-colors shrink-0">
            <span>상세보기</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
};

export default function InseqServicesAndCases({ onJumpToConsult }: InseqServicesAndCasesProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('전체');
  const [selectedSolution, setSelectedSolution] = useState<SolutionDetail | null>(null);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filteredProjects =
    activeCategory === '전체'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* SECTION 3: CORE SERVICES — Simple Turnkey Banner + 4 Core Cards */}
      <section id="service" className="bg-[#F8FAFC] py-22 sm:py-26 scroll-mt-[72px]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-[14.5px] font-semibold text-[#F54090] mb-2.5">Services</div>
              <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.035em] leading-[1.24] text-[#0F172A]">
                핵심 서비스
              </h2>
            </div>
            <p className="text-[16.5px] text-[#64748B] max-w-[400px] leading-[1.65]">
              AI 기획·개발부터 웹사이트·어드민 구축, AI 유튜브 온보딩, 플랫폼 QA까지 필요한 범위만 선택할 수 있습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Full-Width Turnkey Anchor Card */}
            <div className="md:col-span-2 bg-white rounded-[24px] p-7 sm:p-10 border border-[#E2E8F0]">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-[560px]">
                  <div className="text-[13.5px] font-semibold text-[#F54090] mb-2">All-in-One Turnkey</div>
                  <h3 className="text-[23px] sm:text-[26px] font-extrabold tracking-[-0.03em] text-[#0F172A]">
                    프로젝트 턴키 의뢰
                  </h3>
                  <p className="mt-2.5 text-[16.5px] text-[#475569] leading-[1.68]">
                    AI 기획부터 디자인, 웹·어드민 개발, 유튜브·AI 연동, QA 오픈까지 한 팀이 책임지고 완수합니다.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onJumpToConsult('프로젝트 턴키 의뢰')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white text-[15.5px] font-bold transition-colors cursor-pointer"
                  >
                    <span>턴키 문의하기</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedSolution(TURNKEY_DETAIL)}
                    className="px-5 py-3 rounded-full border border-[#E2E8F0] hover:border-[#0F172A] text-[#334155] text-[15.5px] font-semibold transition-colors cursor-pointer"
                  >
                    상세 보기
                  </button>
                </div>
              </div>

              {/* Clean Hairline 5-Step Flow */}
              <div className="mt-7 pt-5 border-t border-[#EAECEF] flex flex-wrap items-center justify-between gap-4 text-[15px] font-semibold text-[#334155]">
                {TURNKEY_STEPS.map((label, idx) => (
                  <div key={label} className="flex items-center gap-4">
                    <span>{label}</span>
                    {idx < TURNKEY_STEPS.length - 1 && (
                      <span aria-hidden="true" className="hidden sm:inline text-[#CBD5E1]">
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Clean Service Cards */}
            {CORE_SERVICES.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-[24px] p-7 sm:p-9 border border-[#E2E8F0] hover:border-[#0F172A]/25 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="text-[13.5px] font-semibold text-[#64748B] mb-3">
                    <span className="font-display text-[#F54090] font-bold mr-1.5">{item.num}</span>
                    · {item.label}
                  </div>

                  <h3 className="text-[21px] sm:text-[22px] font-extrabold tracking-[-0.03em] text-[#0F172A]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-[16.5px] text-[#475569] leading-[1.68]">{item.summary}</p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#F1F5F9] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onJumpToConsult(item.consultKey)}
                    className="inline-flex items-center gap-1.5 text-[15.5px] font-bold text-[#0F172A] hover:text-[#F54090] transition-colors cursor-pointer"
                  >
                    <span>문의하기</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedSolution(item)}
                    className="text-[14.5px] font-semibold text-[#64748B] hover:text-[#0F172A] transition-colors cursor-pointer"
                  >
                    상세 범위
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: COMPACT METRICS — 3 Clean Numbers */}
      <section id="performance" className="bg-white py-18 sm:py-22">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#EAECEF]">
            <div className="py-6 md:py-2 md:pr-10">
              <div className="font-display tabular-nums text-[44px] sm:text-[52px] font-black tracking-[-0.04em] text-[#0F172A] leading-none">
                2016<span className="text-[#F54090]">~</span>
              </div>
              <div className="mt-3 text-[17px] font-bold text-[#0F172A]">10년 플랫폼 · AI 실무 업력</div>
              <p className="mt-1 text-[15px] text-[#64748B]">기획 · 제작 · 개발 · QA 원스톱 수행</p>
            </div>

            <div className="py-6 md:py-2 md:px-10">
              <div className="font-display tabular-nums text-[44px] sm:text-[52px] font-black tracking-[-0.04em] text-[#0F172A] leading-none">
                7<span className="text-[26px] font-bold ml-1 text-[#F54090]">년 연속</span>
              </div>
              <div className="mt-3 text-[17px] font-bold text-[#0F172A]">EBS 장기 협력 수행</div>
              <p className="mt-1 text-[15px] text-[#64748B]">플랫폼 운영 대행 및 수학 콘텐츠 개발 (2019~2025)</p>
            </div>

            <div className="py-6 md:py-2 md:pl-10">
              <div className="font-display tabular-nums text-[44px] sm:text-[52px] font-black tracking-[-0.04em] text-[#0F172A] leading-none">
                3<span className="text-[26px] font-bold ml-1 text-[#F54090]">년 연속</span>
              </div>
              <div className="mt-3 text-[17px] font-bold text-[#0F172A]">미래엔 웹 유지관리 · AI QA</div>
              <p className="mt-1 text-[15px] text-[#64748B]">브랜드 웹 운영 및 AI 디지털교과서 기능 검수 (2023~2025)</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: PORTFOLIO — 4 Verified Official Partner Showcase Cases */}
      <section id="projects" className="bg-[#F8FAFC] py-22 sm:py-26 scroll-mt-[72px]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-[14.5px] font-semibold text-[#F54090] mb-2.5">Portfolio</div>
              <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.035em] leading-[1.24] text-[#0F172A]">
                주요 수행 실적
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="포트폴리오 필터">
              {(['전체', '플랫폼·운영', '웹·QA 검수', 'AI·에듀테크'] as ProjectCategory[]).map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-[14.5px] font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#0F172A] text-white'
                        : 'bg-white text-[#475569] hover:text-[#0F172A] border border-[#E2E8F0]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <PortfolioCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: CLIENT REVIEWS — 2 Focused Quotes */}
      <section id="reviews" className="bg-white py-20 sm:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="mb-10">
            <div className="text-[14.5px] font-semibold text-[#F54090] mb-2.5">Client Voice</div>
            <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-[-0.035em] leading-[1.25] text-[#0F172A]">
              오래 함께한 파트너의 평가
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLIENT_REVIEWS.map((review) => (
              <div
                key={review.role}
                className="bg-[#F8FAFC] rounded-[24px] p-7 sm:p-9 border border-[#E2E8F0]/80 flex flex-col justify-between"
              >
                <p className="text-[17px] sm:text-[18px] leading-[1.78] text-[#334155]">
                  “{review.quotePrefix}
                  <mark className="bg-[#FDECF4] text-[#0F172A] font-bold px-1 py-0.5 rounded-sm">
                    {review.quoteHighlight}
                  </mark>
                  {review.quoteSuffix}”
                </p>
                <div className="mt-6 pt-5 border-t border-[#E2E8F0]">
                  <div className="text-[15.5px] font-bold text-[#0F172A]">{review.role}</div>
                  <div className="text-[13.5px] text-[#64748B] mt-0.5">{review.project}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {selectedSolution && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedSolution(null)}
        >
          <div
            className="bg-white rounded-[24px] max-w-[560px] w-full p-7 sm:p-9 shadow-2xl max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[13.5px] font-semibold text-[#F54090]">{selectedSolution.label}</div>
                <h3 className="mt-1 text-[23px] font-extrabold tracking-[-0.03em] text-[#0F172A]">
                  {selectedSolution.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSolution(null)}
                aria-label="닫기"
                className="p-2 rounded-lg text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-4 text-[16.5px] text-[#475569] leading-[1.72]">{selectedSolution.description}</p>

            <div className="mt-6 pt-5 border-t border-[#F1F5F9]">
              <div className="text-[14.5px] font-bold text-[#0F172A] mb-3">주요 제공 범위</div>
              <ul className="space-y-2.5 text-[15.5px] text-[#334155]">
                {selectedSolution.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#F54090] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl bg-[#F8FAFC] p-4 text-[14.5px] text-[#475569]">
              <strong className="text-[#0F172A]">적용 기술 · </strong>
              {selectedSolution.stack}
            </div>

            <div className="mt-7 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedSolution(null)}
                className="px-5 py-2.5 rounded-full border border-[#E2E8F0] text-[#475569] text-[15px] font-semibold cursor-pointer"
              >
                닫기
              </button>
              <button
                type="button"
                onClick={() => {
                  const key = selectedSolution.consultKey;
                  setSelectedSolution(null);
                  onJumpToConsult(key);
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F54090] hover:bg-[#ED237C] text-white text-[15px] font-bold cursor-pointer"
              >
                <span>프로젝트 문의하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Portfolio Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-[24px] max-w-[640px] w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full shrink-0 bg-[#F8FAFC] border-b border-[#EAECEF]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover object-center"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="닫기"
                className="absolute top-4 right-4 p-2 rounded-full bg-black/55 text-white hover:bg-black/80 backdrop-blur-xs cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="h-[52px] flex items-center gap-1.5">
                  <img
                    src={selectedProject.partnerLogo}
                    alt={`${selectedProject.partner} 공식 로고`}
                    className={`${selectedProject.logoHeight} w-auto max-w-[168px] object-contain object-left`}
                  />
                  {selectedProject.showWordmark && (
                    <span className="font-display text-[16.5px] font-extrabold tracking-[-0.03em] text-[#0F172A]">
                      {selectedProject.partner}
                    </span>
                  )}
                </div>
                <span className="text-[13.5px] font-semibold text-[#F54090]">{selectedProject.period}</span>
              </div>

              <h3 className="text-[21px] sm:text-[23px] font-extrabold tracking-[-0.025em] text-[#0F172A]">
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-[16.5px] text-[#334155] leading-[1.75]">{selectedProject.summary}</p>

              <div className="mt-5 rounded-xl bg-[#FDECF4] px-4 py-3 text-[15px] font-bold text-[#0F172A]">
                {selectedProject.metrics}
              </div>

              <div className="mt-6">
                <div className="text-[14.5px] font-bold text-[#0F172A] mb-2.5">수행 범위</div>
                <ul className="space-y-2 text-[15.5px] text-[#475569]">
                  {selectedProject.scope.map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#F54090] shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#F1F5F9] flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const key = selectedProject.consultKey;
                    setSelectedProject(null);
                    onJumpToConsult(key);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F54090] hover:bg-[#ED237C] text-white text-[15px] font-bold cursor-pointer"
                >
                  <span>유사 프로젝트 문의</span>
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
