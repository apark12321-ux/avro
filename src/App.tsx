import { useState, useCallback } from 'react';
import SEO from './components/SEO';
import WebNavbar from './components/WebNavbar';
import WebHero, { type AIToolId } from './components/WebHero';
import TrackCurriculum, { type TrackCategory } from './components/TrackCurriculum';
import AIPracticeLab from './components/AIPracticeLab';
import RecommendedWorkbooks from './components/RecommendedWorkbooks';
import CommunityAndBanners from './components/CommunityAndBanners';
import OnboardingAndDiagnosis from './components/OnboardingAndDiagnosis';
import WebFooter from './components/WebFooter';
import FactsheetContactModal from './components/FactsheetContactModal';
import TermsModal from './components/TermsModal';
import FloatingSampleButton from './components/FloatingSampleButton';

export default function App() {
  const [selectedTrack, setSelectedTrack] = useState<TrackCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHeroTool, setSelectedHeroTool] = useState<AIToolId | null>(null);
  const [isDiagnosisOpen, setIsDiagnosisOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'onboarding' | 'class'>('onboarding');
  const [modalTrack, setModalTrack] = useState<string>('');
  const [modalPolicy, setModalPolicy] = useState<'terms' | 'privacy' | null>(null);

  const handleOpenModal = useCallback(
    (options?: { mode?: 'onboarding' | 'class'; track?: string }) => {
      setModalMode(options?.mode ?? 'onboarding');
      setModalTrack(options?.track ?? '');
      setIsContactModalOpen(true);
    },
    []
  );

  const handleSearchSubmit = useCallback((query: string) => {
    setSearchQuery(query);
    const el = document.getElementById('curriculum');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSelectToolFromHero = useCallback((toolId: AIToolId) => {
    setSelectedHeroTool(toolId);
    const el = document.getElementById('practice');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleClearHeroTool = useCallback(() => {
    setSelectedHeroTool(null);
  }, []);

  let seoTitle = 'AI에이브로 — 왕초보 AI 수익화 마스터 클래스 & 1:1 온보딩 컨설팅';
  let seoDescription =
    '온라인 셀러, 얼굴 없는 유튜브·쇼츠, 블로그 애드센스까지. 왕초보도 첫 수익 구조를 완성하는 AI 기초 마스터 클래스, 체험형 실습, 1:1 온보딩 컨설팅을 제공합니다.';

  if (isDiagnosisOpen) {
    seoTitle = '30초 무료 AI 역량 진단 | AI에이브로';
    seoDescription =
      '간단한 3문항 진단으로 온라인 셀러, 유튜브, 블로그 애드센스 중 나에게 가장 잘 맞는 AI 수익화 트랙을 확인하세요.';
  } else if (isContactModalOpen) {
    if (modalMode === 'onboarding') {
      seoTitle = '1:1 무료 온보딩 진단 상담 | AI에이브로';
      seoDescription =
        '보유 시간과 성향에 맞는 AI 수익화 트랙을 진단하고 계정·AI 도구 초기 세팅을 1:1로 안내받으세요.';
    } else {
      seoTitle = '왕초보 마스터 클래스 수강 신청 | AI에이브로';
      seoDescription =
        '온라인 셀러, 유튜브, 블로그 애드센스, 전자책까지 단계별 실습 커리큘럼 수강을 신청하세요.';
    }
  } else if (modalPolicy === 'terms') {
    seoTitle = '이용약관 | AI에이브로';
    seoDescription = '주식회사 에이브로 AI 수익화 마스터 클래스 및 온보딩 컨설팅 이용약관 안내입니다.';
  } else if (modalPolicy === 'privacy') {
    seoTitle = '개인정보처리방침 | AI에이브로';
    seoDescription = '주식회사 에이브로 개인정보처리방침 안내입니다.';
  }

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] font-sans antialiased selection:bg-[#303E9F] selection:text-white">
      <SEO title={seoTitle} description={seoDescription} />

      <WebNavbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onOpenModal={handleOpenModal}
        onOpenDiagnosis={() => setIsDiagnosisOpen(true)}
      />

      <main>
        {/* Band 1: Soft Periwinkle Hero + 5-Card Center Spotlight + White AI 도구 Bar */}
        <WebHero
          onSelectTrack={setSelectedTrack}
          onSelectTool={handleSelectToolFromHero}
          onOpenDiagnosis={() => setIsDiagnosisOpen(true)}
          onOpenModal={handleOpenModal}
        />

        {/* Band 2 & 3: Centered Dark Toggle + 4-Col Recommended Courses + 3-Col 핵심 특강 */}
        <TrackCurriculum
          selectedTrack={selectedTrack}
          searchQuery={searchQuery}
          onSelectTrack={setSelectedTrack}
          onClearSearch={() => setSearchQuery('')}
          onOpenModal={handleOpenModal}
        />

        {/* Band 4: 5-Item Center-Focused AI 체험형 실습 Carousel + Live Prompt Workbench */}
        <AIPracticeLab
          selectedToolFromHero={selectedHeroTool}
          onClearHeroTool={handleClearHeroTool}
          onOpenModal={handleOpenModal}
        />

        {/* Band 5: Soft Gray #F5F6F8 6-Col 추천 AI 교재 */}
        <RecommendedWorkbooks onOpenModal={handleOpenModal} />

        {/* Band 6: 2x2 공지사항 & AI 수익화 뉴스 + 이벤트 & 온보딩 지원 Banners */}
        <CommunityAndBanners
          onOpenDiagnosis={() => setIsDiagnosisOpen(true)}
          onOpenModal={handleOpenModal}
        />
      </main>

      {/* Band 7: Two-Tier Light Gray Footer */}
      <WebFooter
        onOpenModal={handleOpenModal}
        onOpenDiagnosis={() => setIsDiagnosisOpen(true)}
        onSelectTrack={setSelectedTrack}
        onOpenTerms={() => setModalPolicy('terms')}
        onOpenPrivacy={() => setModalPolicy('privacy')}
      />

      {/* Interactive 30-Second AI Competency Diagnostic Modal */}
      <OnboardingAndDiagnosis
        isOpen={isDiagnosisOpen}
        onClose={() => setIsDiagnosisOpen(false)}
        onSelectTrack={setSelectedTrack}
        onOpenModal={handleOpenModal}
      />

      {/* Working 1:1 Onboarding & Class Application Modal */}
      <FactsheetContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        defaultMode={modalMode}
        defaultTrack={modalTrack}
      />

      {/* Terms & Privacy Modal */}
      <TermsModal
        isOpen={modalPolicy !== null}
        type={modalPolicy}
        onClose={() => setModalPolicy(null)}
      />

      {/* Right-Edge Vertical Blue Quick Dock + Scroll-To-Top */}
      <FloatingSampleButton
        onOpenDiagnosis={() => setIsDiagnosisOpen(true)}
        onOpenSampleModal={() => handleOpenModal({ mode: 'onboarding' })}
      />
    </div>
  );
}
