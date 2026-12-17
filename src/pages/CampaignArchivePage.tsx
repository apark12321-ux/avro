import { useState, useCallback } from 'react';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';
import NapNavbar from '../components/NapNavbar';
import NapHeroAndIntro from '../components/NapHeroAndIntro';
import NapThreePillars from '../components/NapThreePillars';
import NapMembershipAndFooter from '../components/NapMembershipAndFooter';
import NapStickyCtaBar from '../components/NapStickyCtaBar';
import FactsheetContactModal from '../components/FactsheetContactModal';
import TermsModal from '../components/TermsModal';
import { useCountdown } from '../hooks/useCountdown';

interface CampaignArchivePageProps {
  onBackHome: () => void;
}

export default function CampaignArchivePage({ onBackHome }: CampaignArchivePageProps) {
  const countdown = useCountdown();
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

  return (
    <div className="min-h-screen bg-white text-[#111111] font-sans antialiased selection:bg-[#BBFF1A] selection:text-[#111111]">
      <SEO
        title="avro 캠페인 아카이브 (/campaign) — AI 수익화 마스터 클래스"
        description="기존 AVRO 캠페인 버전 랜딩 페이지 보관 주소입니다."
        ogUrl="https://www.avro.co.kr/campaign"
        canonicalUrl="https://www.avro.co.kr/campaign"
        robots="noindex, follow"
      />

      <NapNavbar countdown={countdown} onOpenModal={handleOpenModal} />

      <main>
        <NapHeroAndIntro onOpenModal={handleOpenModal} />
        <NapThreePillars onOpenModal={handleOpenModal} />
        <NapMembershipAndFooter
          countdown={countdown}
          onOpenModal={handleOpenModal}
          onOpenTerms={() => setModalPolicy('terms')}
          onOpenPrivacy={() => setModalPolicy('privacy')}
        />
      </main>

      <NapStickyCtaBar countdown={countdown} onOpenModal={handleOpenModal} />

      {/* Subtle Bottom-Left Return Button to Main Homepage (/) */}
      <button
        type="button"
        onClick={onBackHome}
        className="fixed left-4 bottom-4 z-40 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#111111]/90 hover:bg-[#111111] text-white text-[12px] font-bold border border-white/15 shadow-lg backdrop-blur-md transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5 text-[#BBFF1A]" />
        <span>메인 홈 (/)</span>
      </button>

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
    </div>
  );
}
