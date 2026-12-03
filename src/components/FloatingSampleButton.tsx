import { Compass, Sparkles, MessageCircle, ChevronUp } from 'lucide-react';

interface FloatingSampleButtonProps {
  onOpenDiagnosis: () => void;
  onOpenSampleModal: () => void;
}

export default function FloatingSampleButton({
  onOpenDiagnosis,
  onOpenSampleModal,
}: FloatingSampleButtonProps) {
  const scrollToPractice = () => {
    const el = document.getElementById('practice');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop Right-Edge Vertical Blue Quick Dock (Exact ebsai.co.kr signature floating bar) */}
      <aside
        aria-label="빠른 메뉴"
        className="hidden md:flex fixed right-4 bottom-8 z-40 flex-col items-center gap-2.5"
      >
        <div className="w-[62px] rounded-full bg-gradient-to-b from-[#4464FF] to-[#2F46CC] text-white py-2.5 px-1.5 shadow-[0_10px_28px_rgba(47,70,204,0.34)] flex flex-col items-center gap-2.5 border border-white/20">
          {/* Top White Mini Emblem */}
          <button
            type="button"
            onClick={onOpenSampleModal}
            className="w-11 h-11 rounded-full bg-white text-[#2F46CC] flex flex-col items-center justify-center shadow-xs hover:scale-105 transition-transform cursor-pointer"
            title="1:1 온보딩 센터"
          >
            <span className="text-[10px] font-black leading-none tracking-tighter">AVRO</span>
            <span className="text-[8px] font-bold text-[#64748B] mt-0.5 leading-none">온보딩</span>
          </button>

          {/* Quick Item 1: AI 역량 진단 */}
          <button
            type="button"
            onClick={onOpenDiagnosis}
            className="w-full py-1.5 flex flex-col items-center justify-center gap-1 hover:bg-white/15 rounded-xl transition-colors cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            <span className="text-[10px] font-bold leading-tight text-center">
              AI 역량
              <br />
              진단
            </span>
          </button>

          <div className="w-7 h-px bg-white/20" aria-hidden="true" />

          {/* Quick Item 2: AI 실습실 */}
          <button
            type="button"
            onClick={scrollToPractice}
            className="w-full py-1.5 flex flex-col items-center justify-center gap-1 hover:bg-white/15 rounded-xl transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-[10px] font-bold leading-tight text-center">
              AI 실습
              <br />
              체험
            </span>
          </button>

          <div className="w-7 h-px bg-white/20" aria-hidden="true" />

          {/* Quick Item 3: 무료 상담 */}
          <button
            type="button"
            onClick={onOpenSampleModal}
            className="w-full py-1.5 pb-2 flex flex-col items-center justify-center gap-1 hover:bg-white/15 rounded-xl transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="text-[10px] font-bold leading-tight text-center">
              1:1 무료
              <br />
              상담
            </span>
          </button>
        </div>

        {/* Circular Scroll-To-Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="맨 위로 이동"
          className="w-10 h-10 rounded-full bg-[#303E9F] hover:bg-[#232F80] text-white shadow-md flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      </aside>

      {/* Mobile Compact Floating Button (respects 15% mobile sticky cap) */}
      <div className="md:hidden fixed right-4 bottom-4 z-40">
        <button
          type="button"
          onClick={onOpenSampleModal}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#303E9F] text-white text-xs font-bold shadow-lg cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          1:1 무료 상담
        </button>
      </div>
    </>
  );
}
