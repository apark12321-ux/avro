import { type ChangeEvent } from 'react';
import { type TrackCategory } from './TrackCurriculum';

interface WebFooterProps {
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
  onOpenDiagnosis: () => void;
  onSelectTrack: (track: TrackCategory) => void;
  onOpenTerms: () => void;
  onOpenPrivacy: () => void;
}

export default function WebFooter({
  onOpenModal,
  onOpenDiagnosis,
  onSelectTrack,
  onOpenTerms,
  onOpenPrivacy,
}: WebFooterProps) {
  const handleQuickJump = (e: ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value as TrackCategory | '';
    if (!val) return;
    onSelectTrack(val);
    const el = document.getElementById('curriculum');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    e.target.value = '';
  };

  return (
    <footer id="footer-info" className="w-full text-[#6B7280]">
      {/* Tier 1: Light Gray Utility Link Bar (Exact ebsai.co.kr top footer bar) */}
      <div className="w-full bg-[#F2F3F5] border-t border-[#E5E7EB]">
        <div className="max-w-[1060px] mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-center sm:justify-between gap-x-6 gap-y-2 text-[12px]">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-[#4B5563] hover:text-[#111827] cursor-pointer whitespace-nowrap"
          >
            AVRO 소개
          </button>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-[#3B5BFF] font-bold hover:underline cursor-pointer whitespace-nowrap"
          >
            개인정보 처리방침
          </button>
          <button
            type="button"
            onClick={onOpenTerms}
            className="text-[#4B5563] hover:text-[#111827] cursor-pointer whitespace-nowrap"
          >
            이용약관
          </button>
          <button
            type="button"
            onClick={onOpenDiagnosis}
            className="text-[#4B5563] hover:text-[#111827] cursor-pointer whitespace-nowrap"
          >
            AI 역량 진단
          </button>
          <button
            type="button"
            onClick={() => onOpenModal({ mode: 'onboarding' })}
            className="text-[#4B5563] hover:text-[#111827] cursor-pointer whitespace-nowrap"
          >
            1:1 온보딩 상담
          </button>
          <button
            type="button"
            onClick={() => onOpenModal({ mode: 'class' })}
            className="text-[#4B5563] hover:text-[#111827] cursor-pointer whitespace-nowrap"
          >
            수강 문의
          </button>
        </div>
      </div>

      {/* Tier 2: Clean Light Corporate Info Block */}
      <div className="w-full bg-[#FAFAFB] border-t border-[#ECEEF1]">
        <div className="max-w-[1060px] mx-auto px-4 sm:px-6 py-8">
          {/* Top Brand & Track Dropdown Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#ECEEF1]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="text-[19px] font-black tracking-tight text-[#1E293B]">
                AVRO <span className="text-[#3B5BFF]">AI</span>
              </span>
              <span className="text-[12px] text-[#6B7280]">
                왕초보 AI 수익화 마스터 클래스 · 1:1 온보딩 컨설팅
              </span>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="footer-track-select" className="sr-only">
                트랙 바로가기
              </label>
              <select
                id="footer-track-select"
                defaultValue=""
                onChange={handleQuickJump}
                className="h-9 px-3 rounded-lg border border-[#D1D5DB] bg-white text-xs font-medium text-[#374151] outline-none focus:border-[#303E9F] cursor-pointer"
              >
                <option value="" disabled>
                  트랙 바로가기
                </option>
                <option value="seller">온라인 셀러 (스마트스토어·쿠팡)</option>
                <option value="youtube">유튜브 · 쇼츠 크리에이터</option>
                <option value="blog">블로그 애드센스 · SEO</option>
                <option value="ebook">전자책 · 디지털 상품</option>
              </select>
            </div>
          </div>

          {/* Bottom Corporate Metadata */}
          <div className="pt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-[12px] leading-relaxed text-[#6B7280]">
            <div className="space-y-1">
              <p>
                인천광역시 서구 청라에메랄드로 99 · 주식회사 에이브로 (AVRO Inc.)
              </p>
              <p>
                대표자: 박예준 · 사업자등록번호:{' '}
                <span className="font-mono tabular-nums">205-87-00590</span> · 이메일:{' '}
                <a href="mailto:ceo@avro.co.kr" className="hover:text-[#111827] underline underline-offset-2">
                  ceo@avro.co.kr
                </a>
              </p>
              <p className="text-[11px] text-[#9CA3AF] pt-2">
                Copyright © AVRO Inc. All Rights Reserved.
              </p>
            </div>

            <div className="text-[11px] text-[#9CA3AF] sm:text-right shrink-0">
              <div className="font-semibold text-[#4B5563]">AVRO 온보딩 지원센터</div>
              <div>평일 10:00 – 19:00 · 온라인 1:1 진단 상시 접수</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
