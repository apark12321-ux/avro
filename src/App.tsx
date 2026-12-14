import { useState, useEffect, useCallback } from 'react';
import { X, ArrowRight, Mail, Check } from 'lucide-react';
import SEO from './components/SEO';
import InseqNavbar from './components/InseqNavbar';
import InseqHeroAndNeeds from './components/InseqHeroAndNeeds';
import InseqServicesAndCases from './components/InseqServicesAndCases';
import InseqProcessAndStory from './components/InseqProcessAndStory';
import InseqConsultAndFooter from './components/InseqConsultAndFooter';
import TermsModal from './components/TermsModal';
import CampaignArchivePage from './pages/CampaignArchivePage';

type ActiveRoute = 'home' | 'campaign';

function resolveRoute(): ActiveRoute {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path.startsWith('/campaign') || hash.startsWith('#/campaign')) {
    return 'campaign';
  }
  return 'home';
}

const OPEN_ROLES = [
  {
    team: 'AI · 풀스택 엔지니어링',
    title: '시니어 풀스택 · AI 엔지니어',
    summary: 'React/TypeScript, Node.js/Python, LLM RAG 및 API 파이프라인 설계·구축',
    type: '정규직 · 프로젝트 파트너',
  },
  {
    team: '프로덕트 디자인',
    title: 'UX/UI 디자이너 · 디자인 시스템 리드',
    summary: 'B2B SaaS, 기업 브랜드 웹, Figma 컴포넌트 시스템 설계 및 고도화',
    type: '정규직 · 온택트 협업',
  },
  {
    team: '프로젝트 매니지먼트',
    title: 'IT 프로젝트 매니저 (PM / 기획)',
    summary: '클라이언트 요구사항 분석, IA/화면설계서 작성, 주간 스프린트 리딩',
    type: '정규직 · 경력 5년 이상',
  },
];

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>(() => resolveRoute());
  const [presetSolution, setPresetSolution] = useState<string>('');
  const [modalPolicy, setModalPolicy] = useState<'terms' | 'privacy' | null>(null);
  const [isCareersOpen, setIsCareersOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const onRouteChange = () => {
      setRoute(resolveRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onRouteChange);
    window.addEventListener('hashchange', onRouteChange);
    return () => {
      window.removeEventListener('popstate', onRouteChange);
      window.removeEventListener('hashchange', onRouteChange);
    };
  }, []);

  const navigateTo = useCallback((target: ActiveRoute) => {
    const nextPath = target === 'campaign' ? '/campaign' : '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleJumpToConsult = useCallback((solution?: string) => {
    if (solution) {
      setPresetSolution(solution);
    }
    const el = document.getElementById('consult');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCopyCareersEmail = async () => {
    try {
      await navigator.clipboard.writeText('ceo@avro.co.kr');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  if (route === 'campaign') {
    return <CampaignArchivePage onBackHome={() => navigateTo('home')} />;
  }

  let seoTitle = 'AVRO — 이러닝 · 온라인교육 전문가의 AI · 웹 · 플랫폼 QA 솔루션';
  let seoDescription =
    '대형 교육·출판사 출신 이러닝·온라인교육 전문가가 2016년 설립한 주식회사 에이브로(AVRO). 10년의 플랫폼 운영·콘텐츠·QA 노하우를 바탕으로 AI 자동화 및 맞춤형 웹 솔루션을 제공합니다.';

  if (modalPolicy === 'terms') {
    seoTitle = '이용약관 | AVRO';
    seoDescription = '주식회사 에이브로(AVRO) 웹사이트 및 서비스 이용약관 안내입니다.';
  } else if (modalPolicy === 'privacy') {
    seoTitle = '개인정보처리방침 | AVRO';
    seoDescription = '주식회사 에이브로(AVRO) 개인정보처리방침 안내입니다.';
  } else if (isCareersOpen) {
    seoTitle = '인재채용 | AVRO';
    seoDescription = '주식회사 에이브로(AVRO)와 함께 AI·웹 프로덕트를 만들어갈 동료를 찾습니다.';
  }

  return (
    <div className="min-h-screen bg-white text-[#111827] font-sans antialiased selection:bg-[#F54090] selection:text-white">
      <SEO title={seoTitle} description={seoDescription} />

      <InseqNavbar
        onJumpToConsult={handleJumpToConsult}
        onOpenCareers={() => setIsCareersOpen(true)}
      />

      <main>
        <InseqHeroAndNeeds onJumpToConsult={handleJumpToConsult} />
        <InseqServicesAndCases onJumpToConsult={handleJumpToConsult} />
        <InseqProcessAndStory onJumpToConsult={handleJumpToConsult} />
        <InseqConsultAndFooter
          presetSolution={presetSolution}
          onNavigateArchive={() => navigateTo('campaign')}
          onOpenTerms={() => setModalPolicy('terms')}
          onOpenPrivacy={() => setModalPolicy('privacy')}
          onOpenCareers={() => setIsCareersOpen(true)}
        />
      </main>

      <TermsModal
        isOpen={modalPolicy !== null}
        type={modalPolicy}
        onClose={() => setModalPolicy(null)}
      />

      {/* AVRO Careers Modal */}
      {isCareersOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsCareersOpen(false)}
        >
          <div
            className="bg-white rounded-[20px] max-w-[620px] w-full p-7 sm:p-9 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-display text-[12px] font-extrabold tracking-[0.18em] text-[#F54090] uppercase">
                  CAREERS AT AVRO
                </div>
                <h2 className="mt-1.5 text-[24px] sm:text-[26px] font-black tracking-[-0.03em] text-[#111827]">
                  에이브로와 함께 성장할
                  <br />
                  실무 동료를 찾습니다
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCareersOpen(false)}
                aria-label="채용 안내 닫기"
                className="p-2 rounded-lg text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-3 text-[14.5px] text-[#4B5563] leading-[1.7]">
              불필요한 보고보다 본질적인 문제 해결과 프로덕트 완성도에 집중하는 시니어 중심의 유연한 온택트 협업 문화를 지향합니다.
            </p>

            <div className="mt-6 space-y-3">
              {OPEN_ROLES.map((role) => (
                <div
                  key={role.title}
                  className="rounded-xl border border-[#E5E7EB] bg-[#F7F9FC] p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-bold">
                    <span className="text-[#F54090]">{role.team}</span>
                    <span className="text-[#6B7280]">{role.type}</span>
                  </div>
                  <div className="mt-1 text-[16px] font-black text-[#111827]">{role.title}</div>
                  <p className="mt-1 text-[13.5px] text-[#4B5563]">{role.summary}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl bg-[#171F30] text-white p-5">
              <div className="text-[13px] font-bold text-[#F9A8D4]">지원 및 파트너십 안내</div>
              <p className="mt-1 text-[13.5px] text-white/80 leading-[1.6]">
                자유 양식의 이력서 또는 포트폴리오 링크를 아래 이메일로 보내주시면 검토 후 빠르게 회신드립니다.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href="mailto:ceo@avro.co.kr?subject=[AVRO%20채용지원]%20포지션%20지원"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F54090] hover:bg-[#ED237C] text-white text-[13px] font-bold"
                >
                  <Mail className="w-4 h-4" />
                  <span>ceo@avro.co.kr 로 지원하기</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyCareersEmail}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[13px] font-bold cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-[#F9A8D4]" />
                      <span>이메일 복사됨</span>
                    </>
                  ) : (
                    <span>이메일 주소 복사</span>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsCareersOpen(false);
                  handleJumpToConsult('온택트 콘텐츠 · 기술 지원');
                }}
                className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#4B5563] hover:text-[#111827] cursor-pointer"
              >
                <span>외부 파트너 · 프로젝트 협업 문의</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
