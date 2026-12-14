import { useState, useEffect, type FormEvent } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

interface FactsheetContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: 'onboarding' | 'class';
  defaultTrack?: string;
}

export default function FactsheetContactModal({
  isOpen,
  onClose,
  defaultMode = 'onboarding',
  defaultTrack = '',
}: FactsheetContactModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    track: defaultTrack || '온라인 셀러 (스마트스토어·쿠팡)',
    programType:
      defaultMode === 'onboarding' ? '1:1 무료 온보딩 진단 상담' : '왕초보 마스터 클래스 수강 신청',
    level: '완전 처음 (왕초보)',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        track: defaultTrack || prev.track,
        programType:
          defaultMode === 'onboarding'
            ? '1:1 무료 온보딩 진단 상담'
            : '왕초보 마스터 클래스 수강 신청',
      }));
      setIsSuccess(false);
      setErrorMessage('');
    }
  }, [isOpen, defaultMode, defaultTrack]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim() || !formData.phone.trim() || !formData.email.trim()) {
      setErrorMessage('성함, 연락처, 이메일을 모두 입력해 주세요.');
      return;
    }

    if (!emailPattern.test(formData.email.trim())) {
      setErrorMessage('올바른 이메일 형식을 입력해 주세요.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const emailPayload = {
        _subject: `[AI 수익화 클래스 문의] ${formData.name}님 - ${formData.programType}`,
        _replyto: formData.email,
        _cc: 'apark12321@gmail.com',
        신청자명: formData.name,
        연락처: formData.phone,
        이메일: formData.email,
        희망_프로그램: formData.programType,
        관심_트랙: formData.track,
        현재_수준: formData.level,
        문의_내용: formData.message || '(추가 내용 없음)',
      };

      const res = await fetch('https://formsubmit.co/ajax/ceo@avro.co.kr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(emailPayload),
      });

      if (!res.ok) {
        await fetch('https://formsubmit.co/ajax/apark12321@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(emailPayload),
        }).catch(() => {});
      }
    } catch (err) {
      console.warn('Direct email API notice:', err);
    } finally {
      setIsSubmitting(false);
      setIsSuccess(true);
    }
  };

  const trackPresets = [
    '온라인 셀러 (스마트스토어·쿠팡)',
    '유튜브 · 쇼츠 크리에이터',
    '블로그 애드센스 · SEO 수익화',
    '전자책 · 디지털 상품 판매',
    '아직 미정 (맞춤 트랙 추천 희망)',
  ];

  const hasCustomTrack = Boolean(defaultTrack && !trackPresets.includes(defaultTrack));

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-200 max-h-[92vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
          aria-label="닫기"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 bg-[#BBFF1A] text-[#111111] flex items-center justify-center mx-auto mb-4 rounded-full">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-[#111111] mb-1.5">
              사전 신청이 접수되었습니다
            </h3>
            <p className="text-sm text-[#52525B] mb-5 leading-relaxed">
              남겨주신 트랙과 현재 수준을 확인한 뒤 24시간 내에 1:1 온보딩 일정을 안내해 드리겠습니다.
            </p>
            <div className="bg-[#F4F5F7] border border-black/8 rounded-xl p-3.5 text-xs text-[#3F3F46] mb-6 text-left space-y-1">
              <div>
                <span className="font-bold text-[#111111]">신청자:</span> {formData.name}
              </div>
              <div>
                <span className="font-bold text-[#111111]">신청 항목:</span> {formData.programType}
              </div>
              <div>
                <span className="font-bold text-[#111111]">관심 트랙:</span> {formData.track}
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-7 py-2.5 bg-[#111111] hover:bg-[#27272A] text-[#BBFF1A] font-black rounded-full text-sm cursor-pointer transition-colors"
            >
              확인
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6 pr-6">
              <div className="inline-block bg-[#BBFF1A] text-[#111111] px-2.5 py-0.5 rounded text-[11px] font-black mb-2">
                {defaultMode === 'onboarding' ? '1:1 무료 온보딩' : '에이브로 마스터 플랜'}
              </div>
              <h2 className="text-[22px] font-black text-[#111111] tracking-tight">
                {defaultMode === 'onboarding'
                  ? '에이브로 사전 신청하기'
                  : '왕초보 마스터 클래스 신청'}
              </h2>
            </div>

            {errorMessage && (
              <div className="mb-4 p-3 rounded-lg bg-rose-50 text-rose-700 text-xs font-medium border border-rose-200">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    성함 <span className="text-[#0052CC]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="홍길동"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/15 outline-none bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    연락처 <span className="text-[#0052CC]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="010-1234-5678"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/15 outline-none bg-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  이메일 <span className="text-[#0052CC]">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/15 outline-none bg-white text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    관심 수익 트랙
                  </label>
                  <select
                    value={formData.track}
                    onChange={(e) => setFormData({ ...formData, track: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-300 focus:border-[#0052CC] outline-none bg-white text-sm"
                  >
                    {hasCustomTrack && <option value={defaultTrack}>{defaultTrack}</option>}
                    {trackPresets.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    현재 경험 수준
                  </label>
                  <select
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-300 focus:border-[#0052CC] outline-none bg-white text-sm"
                  >
                    <option value="완전 처음 (왕초보)">완전 처음 (왕초보)</option>
                    <option value="AI 도구만 조금 써봄">AI 도구만 조금 써봄</option>
                    <option value="채널·스토어 개설 완료">채널·스토어 개설 완료</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  궁금한 점 · 목표 (선택)
                </label>
                <textarea
                  rows={2}
                  placeholder="예) 직장인 저녁 시간 활용해 블로그 애드센스 첫 승인 받고 싶습니다"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/15 outline-none bg-white text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-full bg-[#BBFF1A] hover:bg-[#AEF212] text-[#111111] font-black text-[15px] transition-colors cursor-pointer disabled:opacity-60 shadow-sm"
              >
                {isSubmitting ? '접수 중...' : '사전 신청 완료하기'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
