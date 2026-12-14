import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';
import mathhwpImg from '../assets/images/portfolio_mathhwp_1795482341060.jpg';
import nomadLoungeImg from '../assets/images/avro_pillar1_nomad_lounge_1797212559143.jpg';
import darkTechImg from '../assets/images/avro_pillar3_dark_tech_1797212559430.jpg';
import editorialStudioImg from '../assets/images/hero_editorial_studio_1795479631621.jpg';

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

const TURNKEY_STEPS = ['01 기획', '02 UX/UI', '03 웹 개발', '04 AI 연동', '05 QA · 오픈'];

const BENTO_SOLUTIONS: SolutionDetail[] = [
  {
    id: 'ai-agent',
    num: '01',
    label: 'AI 자동화',
    title: 'AVRO AI 에이전트',
    summary: '문서·PDF 수식 변환부터 사내 검색(RAG)과 고객상담 자동화까지 현업에 맞춘 AI 워크플로우를 구축합니다.',
    description:
      'PDF·문항·사내 문서 정밀 변환 파이프라인부터 RAG 기반 사내 검색, 고객상담·예약 자동화까지 현업 워크플로우에 맞춘 AI 시스템을 구축합니다.',
    deliverables: [
      '문서·수식·PDF 데이터 정밀 파싱 및 변환 파이프라인 구축',
      '사내 지식베이스 기반 RAG 검색 · 상담 에이전트 개발',
      '기존 관리자(CMS)·슬랙·이메일 업무 흐름 API 연동',
    ],
    stack: 'TypeScript · Python · Vision/LLM API · RAG · Webhook',
    consultKey: 'AVRO AI 에이전트',
  },
  {
    id: 'web-platform',
    num: '02',
    label: '웹 · 이러닝',
    title: 'AVRO Web · 이러닝 플랫폼',
    summary: '기업 공식 웹사이트, 이러닝·LMS 포털, 직관적인 맞춤형 CMS를 설계하고 장기적으로 안정 운영합니다.',
    description:
      '대규모 학습자 트래픽과 지속적인 콘텐츠 업데이트가 필요한 브랜드 웹사이트, 이러닝·LMS 포털, 직관적인 관리자 시스템을 설계하고 안정적으로 운영합니다.',
    deliverables: [
      'PC · 태블릿 · 모바일 반응형 브랜드 웹 및 온라인교육 포털 구축',
      '비개발자도 쉽게 관리하는 맞춤형 CMS · 운영 어드민',
      '장기 유지관리(SLA) · 정기 보안 및 기능 고도화 지원',
    ],
    stack: 'React · Next.js · Node.js · PostgreSQL · Cloud Infra',
    consultKey: 'AVRO Web · 이러닝 플랫폼',
  },
  {
    id: 'platform-qa',
    num: '03',
    label: 'QA · 기술 최적화',
    title: '플랫폼 QA · 기술 최적화',
    summary: 'AI 디지털교과서·웹 시나리오 기능 검수(QA)와 검색엔진 친화적 기술 규격(JSON-LD·속도)을 완벽히 세팅합니다.',
    description:
      '개발사가 100% 책임질 수 있는 정밀 기능 검수(QA), 크로스브라우징, 성능 튜닝, 검색엔진 기술 규격(JSON-LD·메타·색인)을 완벽히 세팅합니다.',
    deliverables: [
      'AI 디지털교과서 · 온라인교육·웹 시나리오 기반 기능·UI 정밀 QA',
      '구글 서치콘솔 · 네이버 서치어드바이저 색인 및 구조화 데이터 세팅',
      'Core Web Vitals 로딩 속도 · 웹 표준·접근성 기술 최적화',
    ],
    stack: 'QA Test Suite · Core Web Vitals · JSON-LD · Search Console',
    consultKey: '플랫폼 QA · 기술 최적화',
  },
  {
    id: 'ontact-supporters',
    num: '04',
    label: '콘텐츠 · 파트 지원',
    title: '온택트 콘텐츠 · 기술 지원',
    summary: '수학 평가 문항·이러닝 콘텐츠 제작부터 기획·디자인·프론트 실무 파트까지 유연하게 지원합니다.',
    description:
      '교육·평가 콘텐츠(수학 문항·해설·지도안·영상) 제작 역량과 웹·UIX 실무 인력을 프로젝트 단계에 맞춰 유연하게 투입하는 온택트 지원 모델입니다.',
    deliverables: [
      '초·중·고 수학 평가 문항 · 시험지 · 해설 및 이러닝 콘텐츠 제작',
      'UIX 디자인 시스템 표준화 · 프론트엔드 퍼블리싱 파트 지원',
      'Figma · Git · 전용 PMS 기반 투명한 주간 산출물 공유',
    ],
    stack: 'EdTech Authoring · HWPX · Figma · GitHub · PMS',
    consultKey: '온택트 콘텐츠 · 기술 지원',
  },
];

const TURNKEY_DETAIL: SolutionDetail = {
  id: 'turnkey',
  num: '00',
  label: '턴키 구축',
  title: '프로젝트 턴키 의뢰',
  summary: '기획부터 UX/UI, 웹·AI 개발, 정밀 QA 오픈까지 하나의 전담팀이 끝까지 책임집니다.',
  description:
    '2016년부터 대형 파트너 프로젝트를 수행해 온 PM·기획·디자인·개발·QA 체계로 신규 서비스 구축부터 기존 플랫폼 리뉴얼·AI 고도화까지 흔들림 없이 완수합니다.',
  deliverables: [
    '비즈니스 목표 기반 화면설계서(IA/와이어프레임) 및 기능명세서 수립',
    '브랜드 맞춤형 UI 디자인 시스템 및 반응형 프론트엔드 구현',
    '백엔드 · CMS · AI 워크플로우 통합 개발 및 정밀 QA 검수',
    '오픈 후 안정화 모니터링 및 소스코드·운영 매뉴얼 투명 이관',
  ],
  stack: 'Full-Stack Web · AI Integration · Enterprise QA · Cloud',
  consultKey: '프로젝트 턴키 의뢰',
};

type ProjectCategory = '전체' | '플랫폼·운영' | '웹·QA 검수' | 'AI·에듀테크';

interface PortfolioProject {
  id: string;
  category: Exclude<ProjectCategory, '전체'>;
  partner: string;
  period: string;
  title: string;
  summary: string;
  metrics: string;
  image: string;
  liveUrl?: string;
  scope: string[];
  stack: string;
  consultKey: string;
}

const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'ebs-platform',
    category: '플랫폼·운영',
    partner: 'EBS',
    period: '2019 ~ 2025 · 7년 연속',
    title: 'EBS 플랫폼 운영 대행 및 수학 콘텐츠 개발',
    summary:
      '공영 교육방송 EBS와 7년 연속 협력하며 이러닝 플랫폼 운영 대행 및 매일 10분 수학, 수업지도안·문항 개발 전 과정을 안정적으로 수행했습니다.',
    metrics: '7년 연속 협력 · 플랫폼 운영 및 수학 콘텐츠 통합 수행',
    image: nomadLoungeImg,
    scope: [
      'EBS 이러닝 플랫폼 운영 대행 및 학기별 이슈 대응',
      '매일 10분 수학 및 공교육 맞춤형 수학 콘텐츠·수업지도안 개발',
      '대규모 정기 업데이트 일정 관리 및 품질 검수',
    ],
    stack: 'EdTech Operations · LMS Management · Math Curriculum',
    consultKey: 'AVRO Web · 이러닝 플랫폼',
  },
  {
    id: 'miraen-web-qa',
    category: '웹·QA 검수',
    partner: '미래엔',
    period: '2023 ~ 2025 · 3년 연속',
    title: '미래엔 브랜드 웹 유지관리 · AI 디지털교과서 QA',
    summary:
      '미래엔 공식 브랜드 홈페이지 유지관리와 함께 차세대 AI 디지털교과서 플랫폼의 정밀 기능 검수(QA)를 3년 연속 수행했습니다.',
    metrics: '3년 연속 파트너십 · AI 디지털교과서 전 기능 정밀 QA',
    image: darkTechImg,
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
    period: '평가 콘텐츠 파트너',
    title: '웅진씽크빅 수학 시험지 · 평가 문항 및 해설 제작',
    summary:
      '웅진씽크빅의 핵심 수학 학습 평가 문항, 시험지 편집 및 정밀 정답·해설 콘텐츠 개발 파트너로 참여하고 있습니다.',
    metrics: '고난도 수식·평가 문항 정밀도 검증 · 체계적 제작 파이프라인',
    image: editorialStudioImg,
    scope: [
      '교육과정 연계 수학 평가 문항 및 시험지 세트 기획·제작',
      '학습자 이해도를 높이는 단계별 정답·해설 원고 집필 및 검수',
      '수식 조판 표준화 및 출판·디지털 멀티포맷 납품',
    ],
    stack: 'Math Assessment · HWPX Publishing · Editorial QA',
    consultKey: '온택트 콘텐츠 · 기술 지원',
  },
  {
    id: 'mathhwp-ai',
    category: 'AI·에듀테크',
    partner: 'MathHWP',
    period: 'AI EdTech SaaS',
    title: 'MathHWP 수식 AI 조판 플랫폼 (PDF → HWPX)',
    summary:
      '축적한 수학 문항·조판 도메인 지식을 AI 기술로 확장하여, PDF 수학 문항을 편집 가능한 아래한글(HWPX) 수식 문서로 변환하는 플랫폼 구축·고도화에 참여했습니다.',
    metrics: '수식 조판 공수 대폭 단축 · 라이브 AI 서비스 운영',
    image: mathhwpImg,
    liveUrl: 'https://mathhwp.com/',
    scope: [
      '교육과정·수학 문항 구조 기획 및 정밀 변환 알고리즘 자문',
      'PDF/이미지 수식 인식 → HWPX 변환 워크플로우 고도화',
      '교사·강사 실무 환경에 맞춘 웹 UX 검수 및 전략적 파트너십',
    ],
    stack: 'Vision AI · Math HWPX Conversion · Web Platform',
    consultKey: 'AVRO AI 에이전트',
  },
];

const CLIENT_REVIEWS = [
  {
    role: '공공 · 교육 플랫폼 운영 총괄',
    project: '대형 이러닝 플랫폼 장기 운영 · 콘텐츠 협력',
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
      {/* SECTION 3: SOLUTIONS — Spacious Minimalist Bento */}
      <section id="service" className="bg-[#F8FAFC] py-24 sm:py-28 scroll-mt-[72px]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-14">
            <div>
              <div className="text-[13px] font-semibold text-[#F54090] mb-2.5">Solutions</div>
              <h2 className="text-[28px] sm:text-[38px] font-extrabold tracking-[-0.035em] leading-[1.24] text-[#0F172A]">
                에이브로의 핵심 솔루션
              </h2>
            </div>
            <p className="text-[15px] text-[#64748B] max-w-[400px] leading-[1.65]">
              턴키 구축부터 AI 자동화, 플랫폼 운영·QA까지 필요한 범위에 맞춰 선택할 수 있습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Full-Width Turnkey Anchor Card */}
            <div className="md:col-span-2 bg-white rounded-[24px] p-8 sm:p-11 border border-[#E2E8F0]">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-[560px]">
                  <div className="text-[12.5px] font-semibold text-[#F54090] mb-2">All-in-One Turnkey</div>
                  <h3 className="text-[24px] sm:text-[28px] font-extrabold tracking-[-0.03em] text-[#0F172A]">
                    프로젝트 턴키 의뢰
                  </h3>
                  <p className="mt-3 text-[15.5px] text-[#475569] leading-[1.68]">
                    기획부터 UX/UI, 웹·AI 개발, 정밀 QA 오픈까지 하나의 전담팀이 처음부터 끝까지 책임집니다.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onJumpToConsult('프로젝트 턴키 의뢰')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white text-[14px] font-bold transition-colors cursor-pointer"
                  >
                    <span>턴키 문의하기</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedSolution(TURNKEY_DETAIL)}
                    className="px-5 py-3 rounded-full border border-[#E2E8F0] hover:border-[#0F172A] text-[#334155] text-[14px] font-semibold transition-colors cursor-pointer"
                  >
                    상세 보기
                  </button>
                </div>
              </div>

              {/* Clean Hairline 5-Step Flow (Zero Nested Cards) */}
              <div className="mt-8 pt-6 border-t border-[#EAECEF] flex flex-wrap items-center justify-between gap-4 text-[13.5px] font-semibold text-[#334155]">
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

            {/* 4 Clean Bento Cards (Concise face, rich modal on click) */}
            {BENTO_SOLUTIONS.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-[24px] p-8 sm:p-9 border border-[#E2E8F0] hover:border-[#0F172A]/25 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="text-[12.5px] font-semibold text-[#64748B] mb-3">
                    <span className="font-display text-[#F54090] font-bold mr-1.5">{item.num}</span>
                    · {item.label}
                  </div>

                  <h3 className="text-[22px] font-extrabold tracking-[-0.03em] text-[#0F172A]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[15px] text-[#475569] leading-[1.7]">{item.summary}</p>
                </div>

                <div className="mt-8 pt-5 border-t border-[#F1F5F9] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onJumpToConsult(item.consultKey)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0F172A] hover:text-[#F54090] transition-colors cursor-pointer"
                  >
                    <span>문의하기</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedSolution(item)}
                    className="text-[13px] font-semibold text-[#64748B] hover:text-[#0F172A] transition-colors cursor-pointer"
                  >
                    상세 스펙
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: COMPACT METRICS — 3 Clean Numbers */}
      <section id="performance" className="bg-white py-20 sm:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#EAECEF]">
            <div className="py-6 md:py-2 md:pr-10">
              <div className="font-display tabular-nums text-[44px] sm:text-[52px] font-black tracking-[-0.04em] text-[#0F172A] leading-none">
                2016<span className="text-[#F54090]">~</span>
              </div>
              <div className="mt-3 text-[15.5px] font-bold text-[#0F172A]">이러닝 · 에듀테크 10년 업력</div>
              <p className="mt-1 text-[13.5px] text-[#64748B]">플랫폼 운영에서 AI·웹 솔루션으로 확장</p>
            </div>

            <div className="py-6 md:py-2 md:px-10">
              <div className="font-display tabular-nums text-[44px] sm:text-[52px] font-black tracking-[-0.04em] text-[#0F172A] leading-none">
                7<span className="text-[26px] font-bold ml-1 text-[#F54090]">년 연속</span>
              </div>
              <div className="mt-3 text-[15.5px] font-bold text-[#0F172A]">EBS 장기 협력 수행</div>
              <p className="mt-1 text-[13.5px] text-[#64748B]">플랫폼 운영 대행 및 수학 콘텐츠 개발 (2019~2025)</p>
            </div>

            <div className="py-6 md:py-2 md:pl-10">
              <div className="font-display tabular-nums text-[44px] sm:text-[52px] font-black tracking-[-0.04em] text-[#0F172A] leading-none">
                3<span className="text-[26px] font-bold ml-1 text-[#F54090]">년 연속</span>
              </div>
              <div className="mt-3 text-[15.5px] font-bold text-[#0F172A]">미래엔 웹 유지관리 · AI QA</div>
              <p className="mt-1 text-[13.5px] text-[#64748B]">브랜드 웹 운영 및 AI 디지털교과서 기능 검수 (2023~2025)</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: PORTFOLIO — 4 Verified Flagship Cases in Clean 2x2 Gallery */}
      <section id="projects" className="bg-[#F8FAFC] py-24 sm:py-28 scroll-mt-[72px]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-[13px] font-semibold text-[#F54090] mb-2.5">Portfolio</div>
              <h2 className="text-[28px] sm:text-[38px] font-extrabold tracking-[-0.035em] leading-[1.24] text-[#0F172A]">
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
                    className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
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
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group relative h-[360px] sm:h-[400px] rounded-[24px] overflow-hidden bg-[#0F172A] cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/35 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8 flex flex-col justify-end text-white">
                  <div className="text-[12.5px] font-semibold text-[#F9A8D4] mb-2">
                    {project.partner} · {project.period}
                  </div>
                  <h3 className="text-[21px] sm:text-[23px] font-extrabold tracking-[-0.025em] leading-[1.3]">
                    {project.title}
                  </h3>
                  <div className="mt-4 pt-4 border-t border-white/15 flex items-center justify-between gap-3 text-[13px] font-semibold">
                    <span className="text-white/80 truncate">{project.metrics}</span>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-[#F9A8D4] hover:text-white shrink-0"
                      >
                        <span>사이트 보기</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-white/80 group-hover:text-[#F9A8D4] transition-colors shrink-0">
                        <span>상세보기</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: CLIENT REVIEWS — 2 Focused Editorial Quotes */}
      <section id="reviews" className="bg-white py-22 sm:py-26">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="mb-12">
            <div className="text-[13px] font-semibold text-[#F54090] mb-2.5">Client Voice</div>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold tracking-[-0.035em] leading-[1.25] text-[#0F172A]">
              오래 함께한 파트너의 평가
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLIENT_REVIEWS.map((review) => (
              <div
                key={review.role}
                className="bg-[#F8FAFC] rounded-[24px] p-8 sm:p-10 border border-[#E2E8F0]/80 flex flex-col justify-between"
              >
                <p className="text-[16px] sm:text-[17px] leading-[1.78] text-[#334155]">
                  “{review.quotePrefix}
                  <mark className="bg-[#FDECF4] text-[#0F172A] font-bold px-1 py-0.5 rounded-sm">
                    {review.quoteHighlight}
                  </mark>
                  {review.quoteSuffix}”
                </p>
                <div className="mt-7 pt-5 border-t border-[#E2E8F0]">
                  <div className="text-[14px] font-bold text-[#0F172A]">{review.role}</div>
                  <div className="text-[12.5px] text-[#64748B] mt-0.5">{review.project}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Detail Modal */}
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
                <div className="text-[12.5px] font-semibold text-[#F54090]">{selectedSolution.label}</div>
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

            <p className="mt-4 text-[15px] text-[#475569] leading-[1.72]">{selectedSolution.description}</p>

            <div className="mt-6 pt-5 border-t border-[#F1F5F9]">
              <div className="text-[13px] font-bold text-[#0F172A] mb-3">주요 제공 범위</div>
              <ul className="space-y-2.5 text-[14px] text-[#334155]">
                {selectedSolution.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#F54090] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl bg-[#F8FAFC] p-4 text-[13px] text-[#475569]">
              <strong className="text-[#0F172A]">적용 기술 · </strong>
              {selectedSolution.stack}
            </div>

            <div className="mt-7 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedSolution(null)}
                className="px-5 py-2.5 rounded-full border border-[#E2E8F0] text-[#475569] text-[13.5px] font-semibold cursor-pointer"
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
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F54090] hover:bg-[#ED237C] text-white text-[13.5px] font-bold cursor-pointer"
              >
                <span>견적 문의하기</span>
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
            className="bg-white rounded-[24px] max-w-[620px] w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[220px] sm:h-[250px] shrink-0 bg-[#0F172A]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="닫기"
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <div className="text-[12.5px] font-semibold text-[#F9A8D4]">
                  {selectedProject.partner} · {selectedProject.period}
                </div>
                <h3 className="mt-1 text-[21px] sm:text-[23px] font-extrabold tracking-[-0.025em]">
                  {selectedProject.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto">
              <p className="text-[15px] text-[#334155] leading-[1.75]">{selectedProject.summary}</p>

              <div className="mt-5 rounded-xl bg-[#FDECF4] px-4 py-3 text-[13.5px] font-bold text-[#0F172A]">
                {selectedProject.metrics}
              </div>

              <div className="mt-6">
                <div className="text-[13px] font-bold text-[#0F172A] mb-2.5">수행 범위</div>
                <ul className="space-y-2 text-[14px] text-[#475569]">
                  {selectedProject.scope.map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#F54090] shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#F1F5F9] flex flex-wrap items-center justify-end gap-3">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white text-[13.5px] font-bold"
                  >
                    <span>실제 사이트 방문</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    const key = selectedProject.consultKey;
                    setSelectedProject(null);
                    onJumpToConsult(key);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F54090] hover:bg-[#ED237C] text-white text-[13.5px] font-bold cursor-pointer"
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
