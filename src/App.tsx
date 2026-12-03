import { useState } from 'react';
import SEO from './components/SEO';
import WebNavbar from './components/WebNavbar';
import WebHero from './components/WebHero';
import TrackCurriculum, { type TrackCategory } from './components/TrackCurriculum';
import AIPracticeLab from './components/AIPracticeLab';
import OnboardingAndDiagnosis from './components/OnboardingAndDiagnosis';
import WebFAQ from './components/WebFAQ';
import WebFooter from './components/WebFooter';
import FactsheetContactModal from './components/FactsheetContactModal';
import TermsModal from './components/TermsModal';
import FloatingSampleButton from './components/FloatingSampleButton';

export default function App() {
  const [selectedTrack, setSelectedTrack] = useState<TrackCategory>('all');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'onboarding' | 'class'>('onboarding');
  const [modalTrack, setModalTrack] = useState<string>('');
  const [modalPolicy, setModalPolicy] = useState<'terms' | 'privacy' | null>(null);

  const handleOpenModal = (options?: { mode?: 'onboarding' | 'class'; track?: string }) => {
    setModalMode(options?.mode ?? 'onboarding');
    setModalTrack(options?.track ?? '');
    setIsContactModalOpen(true);
  };

  let seoTitle = 'AVRO — AI 수익화 왕초보 마스터 클래스 & 1:1 온보딩 컨설팅';
  let seoDescription =
    '온라인 셀러, 얼굴 없는 유튜브·쇼츠, 블로그 애드센스까지. 왕초보도 첫 수익 구조를 완성하는 AI 기초 마스터 클래스와 1:1 밀착 온보딩 컨설팅을 제공합니다.';

  if (isContactModalOpen) {
    if (modalMode === 'onboarding') {
      seoTitle = '1:1 무료 온보딩 진단 상담 | AVRO AI 수익화 클래스';
      seoDescription =
        '보유 시간과 성향에 맞는 AI 수익화 트랙을 진단하고 계정·AI 도구 초기 세팅을 1:1로 안내받으세요.';
    } else {
      seoTitle = '왕초보 마스터 클래스 수강 신청 | AVRO AI 수익화 클래스';
      seoDescription =
        '온라인 셀러, 유튜브, 블로그 애드센스, 전자책까지 단계별 실습 커리큘럼 수강을 신청하세요.';
    }
  } else if (modalPolicy === 'terms') {
    seoTitle = '이용약관 | AVRO';
    seoDescription = '주식회사 에이브로 AI 수익화 마스터 클래스 및 온보딩 컨설팅 이용약관 안내입니다.';
  } else if (modalPolicy === 'privacy') {
    seoTitle = '개인정보처리방침 | AVRO';
    seoDescription = '주식회사 에이브로 개인정보처리방침 안내입니다.';
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-[#0052CC] selection:text-white">
      <SEO title={seoTitle} description={seoDescription} />
      <WebNavbar onOpenModal={handleOpenModal} />

      <main>
        <WebHero
          onSelectTrack={setSelectedTrack}
          onOpenModal={handleOpenModal}
        />
        <TrackCurriculum
          selectedTrack={selectedTrack}
          onSelectTrack={setSelectedTrack}
          onOpenModal={handleOpenModal}
        />
        <AIPracticeLab onOpenModal={handleOpenModal} />
        <OnboardingAndDiagnosis
          onSelectTrack={setSelectedTrack}
          onOpenModal={handleOpenModal}
        />
        <WebFAQ />
      </main>

      <WebFooter
        onOpenModal={handleOpenModal}
        onOpenTerms={() => setModalPolicy('terms')}
        onOpenPrivacy={() => setModalPolicy('privacy')}
      />

      <FactsheetContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        defaultMode={modalMode}
        defaultTrack={modalTrack}
      />

      <TermsModal
        isOpen={modalPolicy !== null}
        type={modalPolicy}
        onClose={() => setModalPolicy(null)}
      />

      <FloatingSampleButton
        onOpenSampleModal={() => handleOpenModal({ mode: 'onboarding' })}
      />
    </div>
  );
}
