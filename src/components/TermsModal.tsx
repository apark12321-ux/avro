import { X } from 'lucide-react';

interface TermsModalProps {
  isOpen: boolean;
  type: 'terms' | 'privacy' | null;
  onClose: () => void;
}

export default function TermsModal({ isOpen, type, onClose }: TermsModalProps) {
  if (!isOpen || !type) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl bg-white text-slate-900 rounded-2xl p-6 shadow-xl border border-slate-200 max-h-[85vh] flex flex-col"
      >
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-200">
          <h3 className="text-base font-bold text-slate-900">
            {type === 'terms' ? '서비스 이용약관' : '개인정보처리방침'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="p-1 text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto py-4 text-xs sm:text-sm text-slate-600 space-y-4 leading-relaxed pr-1">
          {type === 'terms' ? (
            <>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">제1조 (목적)</h4>
                <p>
                  본 약관은 주식회사 에이브로(AVRO)가 제공하는 AI 수익화 기초 마스터 클래스 및
                  1:1 온보딩 컨설팅 서비스의 이용 조건과 절차를 규정합니다.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">제2조 (교육 및 컨설팅 제공)</h4>
                <p>
                  1. 회사는 사전 안내된 커리큘럼과 일정에 따라 온라인 셀러·유튜브·블로그 애드센스
                  실습 교육 및 1:1 온보딩을 제공합니다.
                  <br />
                  2. 제공되는 교육 자료 및 프롬프트 템플릿은 수강생 본인의 학습·운영 목적에 한해
                  이용할 수 있습니다.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">제3조 (수익 결과에 대한 안내)</h4>
                <p>
                  본 클래스와 컨설팅은 AI 도구 활용 및 수익화 구조 세팅을 지원하는 실무 교육이며,
                  개별 실행도와 시장 환경에 따라 실제 수익 규모는 달라질 수 있습니다.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">1. 수집 항목 및 이용 목적</h4>
                <p>
                  성함, 연락처, 이메일 주소, 관심 트랙 — 무료 온보딩 진단 상담 및 마스터 클래스
                  수강 안내 목적
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">2. 보유 기간 및 파기</h4>
                <p>
                  상담 및 교육 안내 목적 달성 후 지체 없이 파기하며, 전자적 파일은 복구 불가능한
                  방식으로 안전하게 삭제합니다.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">3. 개인정보 보호 책임자</h4>
                <p>주식회사 에이브로 대표이사 박예준 (ceo@avro.co.kr)</p>
              </div>
            </>
          )}
        </div>

        <div className="pt-3.5 border-t border-slate-200 text-right">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 bg-[#111111] hover:bg-[#27272A] text-[#BBFF1A] text-xs font-black rounded-full transition-colors cursor-pointer"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
}
