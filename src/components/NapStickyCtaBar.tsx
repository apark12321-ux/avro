import { useState, useEffect } from 'react';
import { type CountdownState } from '../hooks/useCountdown';

interface NapStickyCtaBarProps {
  countdown: CountdownState;
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
}

export default function NapStickyCtaBar({ countdown, onOpenModal }: NapStickyCtaBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const scrollY = window.scrollY;
      const finalCta = document.getElementById('final-cta');
      let isNearFinalCta = false;

      if (finalCta) {
        const rect = finalCta.getBoundingClientRect();
        isNearFinalCta = rect.top < window.innerHeight - 80;
      }

      setVisible(scrollY > 260 && !isNearFinalCta);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-0 inset-x-0 z-30 pointer-events-none px-4 pb-3.5 sm:pb-5 transition-all duration-200 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="max-w-[460px] mx-auto flex flex-col items-center">
        {/* Compact Dark Countdown Speech Bubble (Exact napnap Bottom Sticky Detail) */}
        <div className="relative pointer-events-auto bg-[#18181B]/95 backdrop-blur-md text-white px-3.5 py-1 rounded-lg text-[11px] sm:text-[12px] font-bold mb-2 shadow-lg border border-white/10">
          <span className="text-[#BBFF1A] tabular-nums">{countdown.formatted}</span>
          <span
            className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2.5 h-2.5 bg-[#18181B] rotate-45"
            aria-hidden="true"
          />
        </div>

        {/* Full-Width Acid-Lime Pill CTA */}
        <button
          type="button"
          onClick={() => onOpenModal({ mode: 'onboarding' })}
          className="pointer-events-auto w-full py-3.5 sm:py-4 rounded-full bg-[#BBFF1A] hover:bg-[#AEF212] text-[#111111] text-[15px] sm:text-[16px] font-black shadow-[0_10px_28px_rgba(0,0,0,0.32)] transition-transform active:scale-[0.99] cursor-pointer"
        >
          에이브로 사전 신청하기
        </button>
      </div>
    </div>
  );
}
