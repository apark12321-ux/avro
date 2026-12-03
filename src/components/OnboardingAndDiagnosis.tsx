import { useState } from 'react';
import { X, RotateCcw, ArrowRight } from 'lucide-react';
import { type TrackCategory } from './TrackCurriculum';

interface OnboardingAndDiagnosisProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTrack: (track: TrackCategory) => void;
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
}

type AnswerKey = 'seller' | 'youtube' | 'blog' | 'ebook';

interface Question {
  id: string;
  question: string;
  options: { label: string; score: AnswerKey }[];
}

const QUESTIONS: Question[] = [
  {
    id: 'q1',
    question: '하루에 투자할 수 있는 시간과 가장 편한 작업 방식은 무엇인가요?',
    options: [
      { label: '상품을 찾고 상세페이지를 꾸며 판매하는 것이 흥미롭다', score: 'seller' },
      { label: '짧은 영상·쇼츠 기획이나 콘텐츠 제작에 관심이 많다', score: 'youtube' },
      { label: '글쓰기·정보 정리를 통해 꾸준한 검색 유입을 만들고 싶다', score: 'blog' },
      { label: '내 경험이나 실무 노하우를 전자책·템플릿으로 팔고 싶다', score: 'ebook' },
    ],
  },
  {
    id: 'q2',
    question: '현재 AI 도구(ChatGPT, Gemini, Claude 등) 활용 경험은 어느 정도인가요?',
    options: [
      { label: '완전 처음이라 계정 생성부터 하나씩 따라 하고 싶다', score: 'blog' },
      { label: '질문은 해봤지만 수익형 결과물로 연결해 본 적은 없다', score: 'seller' },
      { label: '이미지·영상 제작 도구까지 함께 배워보고 싶다', score: 'youtube' },
      { label: '문서 정리나 기획서 작성에 써봤고 상품화하고 싶다', score: 'ebook' },
    ],
  },
  {
    id: 'q3',
    question: '가장 먼저 달성하고 싶은 첫 수익 목표는 무엇인가요?',
    options: [
      { label: '스마트스토어·쿠팡 첫 주문 및 월 100만원 부업 매출', score: 'seller' },
      { label: '얼굴 없는 유튜브·쇼츠 채널 수익 창출 조건 달성', score: 'youtube' },
      { label: '구글 애드센스 승인 통과 및 자동 달러 광고 수익', score: 'blog' },
      { label: '전자책·디지털 상품 첫 출간 및 자동 판매 세팅', score: 'ebook' },
    ],
  },
];

const TRACK_RESULTS: Record<
  AnswerKey,
  {
    title: string;
    subtitle: string;
    reason: string;
    modalTrack: string;
    polygon: string;
  }
> = {
  seller: {
    title: '온라인 셀러 마스터 트랙',
    subtitle: '스마트스토어 · 쿠팡 AI 상세페이지 & 소싱',
    reason: '빠른 현금 흐름과 실물 상품 판매에 강점이 있습니다. AI 키워드 발굴과 상세페이지 자동화로 4주 안에 첫 판매 구조를 완성하세요.',
    modalTrack: '온라인 셀러 (스마트스토어·쿠팡)',
    polygon: '70,18 106,52 84,88 50,86 30,48',
  },
  youtube: {
    title: '유튜브 · 쇼츠 크리에이터 트랙',
    subtitle: '얼굴 노출 없는 AI 대본 · 보이스 · 편집 자동화',
    reason: '짧은 콘텐츠 기획력과 트렌드 감각이 돋보입니다. 3초 후킹 대본과 AI 편집 템플릿으로 주 5편 쇼츠 발행 루틴을 구축하세요.',
    modalTrack: '유튜브 · 쇼츠 크리에이터',
    polygon: '70,28 114,48 92,94 46,84 36,52',
  },
  blog: {
    title: '블로그 애드센스 · SEO 트랙',
    subtitle: '구글 상위 노출 글쓰기 & 애드센스 승인 완성',
    reason: '차분한 정보 정리와 꾸준한 자산 축적에 가장 잘 맞습니다. 황금 키워드와 SEO 목차 세팅으로 자동 달러 수익 파이프라인을 만드세요.',
    modalTrack: '블로그 애드센스 · SEO 수익화',
    polygon: '70,24 98,54 98,98 44,90 36,48',
  },
  ebook: {
    title: 'AI 전자책 · 디지털 상품 트랙',
    subtitle: '지식 상품 기획 · 출간 · 자동 판매 세팅',
    reason: '기존 경험과 노하우를 무재고 디지털 자산으로 전환하기 좋은 유형입니다. AI 목차·초안 작성으로 첫 전자책 출간을 완성하세요.',
    modalTrack: '전자책 · 디지털 상품 판매',
    polygon: '70,22 100,50 88,92 42,92 28,46',
  },
};

export default function OnboardingAndDiagnosis({
  isOpen,
  onClose,
  onSelectTrack,
  onOpenModal,
}: OnboardingAndDiagnosisProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AnswerKey[]>([]);

  if (!isOpen) return null;

  const isFinished = answers.length === QUESTIONS.length;

  const computeRecommendation = (): AnswerKey => {
    const counts: Record<AnswerKey, number> = {
      seller: 0,
      youtube: 0,
      blog: 0,
      ebook: 0,
    };
    answers.forEach((a) => {
      counts[a] += 1;
    });
    return (Object.keys(counts) as AnswerKey[]).sort((a, b) => counts[b] - counts[a])[0];
  };

  const handleChoose = (score: AnswerKey) => {
    const nextAnswers = [...answers, score];
    setAnswers(nextAnswers);
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    }
  };

  const handleReset = () => {
    setStep(0);
    setAnswers([]);
  };

  const recommendedKey = isFinished ? computeRecommendation() : 'seller';
  const result = TRACK_RESULTS[recommendedKey];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-white p-6 sm:p-7 shadow-2xl border border-[#E5E7EB] max-h-[92vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#F1F5F9]">
          <div>
            <div className="text-xs font-bold text-[#3B5BFF]">30초 무료 AI 역량 진단</div>
            <h2 className="text-[20px] font-extrabold text-[#111827] mt-0.5">
              나에게 맞는 AI 수익화 트랙 찾기
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-[#9CA3AF] hover:text-[#111827] cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isFinished ? (
          <div className="pt-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#64748B] mb-2">
              <span>
                질문 {step + 1} / {QUESTIONS.length}
              </span>
              <span className="font-mono tabular-nums">
                {Math.round(((step + 1) / QUESTIONS.length) * 100)}%
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#EEF2FF] overflow-hidden mb-5">
              <div
                className="h-full bg-[#303E9F] transition-all duration-200"
                style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
              />
            </div>

            <h3 className="text-[16px] font-bold text-[#111827] leading-snug mb-4">
              {QUESTIONS[step].question}
            </h3>

            <div className="space-y-2.5">
              {QUESTIONS[step].options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleChoose(opt.score)}
                  className="w-full text-left px-4 py-3.5 rounded-xl border border-[#E2E8F0] hover:border-[#303E9F] hover:bg-[#F5F7FF] text-[13px] font-semibold text-[#1F2937] transition-all cursor-pointer"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="pt-5">
            <div className="rounded-xl bg-[#F5F7FF] border border-[#DCE4FF] p-5 flex flex-col sm:flex-row items-center gap-5">
              {/* Personalized Pentagon Radar Chart */}
              <svg viewBox="0 0 140 120" className="w-[128px] h-[112px] shrink-0" fill="none" aria-hidden="true">
                <polygon points="70,12 118,46 100,102 40,102 22,46" stroke="#CBD5E1" strokeWidth="1" fill="#FFFFFF" />
                <polygon points="70,27 103,51 91,90 49,90 37,51" stroke="#E2E8F0" strokeWidth="1" />
                <polygon
                  points={result.polygon}
                  fill="#3B5BFF"
                  fillOpacity="0.58"
                  stroke="#2C3A8C"
                  strokeWidth="1.8"
                />
                <text x="70" y="9" textAnchor="middle" fontSize="8" fill="#475569" fontWeight="700">셀러</text>
                <text x="126" y="48" textAnchor="middle" fontSize="8" fill="#475569" fontWeight="700">영상</text>
                <text x="108" y="114" textAnchor="middle" fontSize="8" fill="#475569" fontWeight="700">SEO</text>
                <text x="32" y="114" textAnchor="middle" fontSize="8" fill="#475569" fontWeight="700">기획</text>
                <text x="14" y="48" textAnchor="middle" fontSize="8" fill="#475569" fontWeight="700">실행</text>
              </svg>

              <div>
                <div className="text-xs font-bold text-[#3B5BFF]">추천 AI 수익화 트랙</div>
                <h3 className="text-[19px] font-black text-[#111827] mt-0.5">{result.title}</h3>
                <div className="text-xs font-semibold text-[#475569] mt-0.5">{result.subtitle}</div>
                <p className="text-[13px] text-[#334155] leading-relaxed mt-2.5">{result.reason}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#111827] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                다시 진단하기
              </button>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  onClick={() => {
                    onSelectTrack(recommendedKey);
                    onClose();
                    const el = document.getElementById('curriculum');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="px-4 py-2.5 rounded-lg border border-[#CBD5E1] text-xs font-bold text-[#1F2937] hover:bg-[#F8FAFC] cursor-pointer whitespace-nowrap"
                >
                  추천 강좌 보기
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenModal({ mode: 'onboarding', track: result.modalTrack });
                  }}
                  className="inline-flex items-center gap-1 px-4 py-2.5 rounded-lg bg-[#303E9F] hover:bg-[#243082] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  1:1 온보딩 신청
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
