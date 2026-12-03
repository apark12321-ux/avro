import { useState } from 'react';
import { Copy, Check, ArrowRight, RotateCcw } from 'lucide-react';

interface AIPracticeLabProps {
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
}

type LabMode = 'seller' | 'youtube' | 'blog';

interface LabConfig {
  id: LabMode;
  label: string;
  inputLabel: string;
  placeholder: string;
  presets: string[];
  buildOutput: (topic: string) => {
    promptTitle: string;
    promptText: string;
    outputTitle: string;
    sections: Array<{ heading: string; body: string }>;
  };
}

const LAB_MODES: Record<LabMode, LabConfig> = {
  seller: {
    id: 'seller',
    label: '온라인 셀러 상세페이지',
    inputLabel: '판매할 상품명 입력',
    placeholder: '예) 무선 미니 가습기',
    presets: ['무선 미니 가습기', '접이식 캠핑 의자', '저당 그릭요거트 메이커'],
    buildOutput: (topic) => {
      const t = topic.trim() || '무선 미니 가습기';
      return {
        promptTitle: '실습용 AI 프롬프트 구조',
        promptText: `역할: 스마트스토어 전환율 전문 카피라이터\n상품: ${t}\n대상: 실용성과 가성비를 중시하는 3040 직장인\n조건: 1) 첫 화면 3초 후킹 헤드라인 2) 구매 망설임 해소 포인트 3가지 3) 모바일 기준 5단 상세페이지 목차 작성`,
        outputTitle: `${t} — 상세페이지 기획 초안`,
        sections: [
          {
            heading: '01. 메인 후킹 카피',
            body: `"복잡한 관리 없이 버튼 한 번, ${t} 하나로 매일의 불편을 끝내세요."`,
          },
          {
            heading: '02. 구매 전환 핵심 포인트',
            body: `실사용 시간 2배 절약 · 초보자도 10초 세팅 · 위생·안전 인증 스펙 상단 배치`,
          },
          {
            heading: '03. 모바일 상세페이지 흐름',
            body: `문제 공감 → 핵심 스펙 비교표 → 실사용 컷 3장 → 자주 묻는 질문(FAQ) → 리뷰 하이라이트`,
          },
        ],
      };
    },
  },
  youtube: {
    id: 'youtube',
    label: '유튜브 쇼츠 대본',
    inputLabel: '영상 주제 입력',
    placeholder: '예) 50대 스마트폰 부업 3가지',
    presets: ['50대 스마트폰 부업 3가지', '직장인 퇴근 후 AI 활용법', '생활비 아끼는 소비 습관'],
    buildOutput: (topic) => {
      const t = topic.trim() || '50대 스마트폰 부업 3가지';
      return {
        promptTitle: '실습용 AI 프롬프트 구조',
        promptText: `역할: 조회수 100만 쇼츠 PD\n주제: ${t}\n길이: 45초 (약 220자)\n조건: 1) 첫 3초 시선 고정 질문형 오프닝 2) 핵심 3단계 번호 구성 3) 댓글 유도 마무리 문장 포함`,
        outputTitle: `${t} — 45초 쇼츠 대본 구조`,
        sections: [
          {
            heading: '01. 3초 후킹 오프닝',
            body: `"아직도 '${t}' 어렵다고 미루고 계신가요? 오늘 딱 3가지만 기억하세요."`,
          },
          {
            heading: '02. 본론 3스텝 (30초)',
            body: `첫째, 초기 비용 0원 구조 선택 · 둘째, AI 템플릿으로 제작 시간 80% 단축 · 셋째, 주 3회 고정 업로드 루틴`,
          },
          {
            heading: '03. 썸네일 문구 · 댓글 유도',
            body: `썸네일: "왕초보 ${t} 핵심 정리" / 마무리: "더 알고 싶은 단계 번호를 댓글로 남겨주세요."`,
          },
        ],
      };
    },
  },
  blog: {
    id: 'blog',
    label: '블로그 애드센스 SEO',
    inputLabel: '포스팅 키워드 입력',
    placeholder: '예) 자영업자 정부지원금 신청 방법',
    presets: ['자영업자 정부지원금 신청 방법', '가성비 노트북 추천 비교', '종합소득세 절세 체크리스트'],
    buildOutput: (topic) => {
      const t = topic.trim() || '자영업자 정부지원금 신청 방법';
      return {
        promptTitle: '실습용 AI 프롬프트 구조',
        promptText: `역할: 구글 애드센스 SEO 에디터\n메인 키워드: ${t}\n조건: 1) 클릭 유도 검색 제목 2) 검색 의도 충족 H2 소제목 4개 3) 체류시간 높이는 비교표·FAQ 및 광고 배치 가이드`,
        outputTitle: `${t} — 애드센스 SEO 포스팅 설계`,
        sections: [
          {
            heading: '01. 검색 노출용 제목 (Title)',
            body: `${t} 총정리: 자격 조건·신청 절차·주의사항 한눈에 보기`,
          },
          {
            heading: '02. H2 목차 구조',
            body: `핵심 요약표 → 대상별 자격 기준 → 3분 신청 단계별 화면 → 자주 놓치는 반려 사유 FAQ`,
          },
          {
            heading: '03. 애드센스 수익화 포인트',
            body: `요약표 직후 상단 광고 배치 · 절차별 체크리스트로 체류시간 확보 · 관련 내부 링크 2건 연결`,
          },
        ],
      };
    },
  },
};

export default function AIPracticeLab({ onOpenModal }: AIPracticeLabProps) {
  const [mode, setMode] = useState<LabMode>('seller');
  const [topic, setTopic] = useState<string>(LAB_MODES.seller.presets[0]);
  const [copied, setCopied] = useState(false);

  const config = LAB_MODES[mode];
  const result = config.buildOutput(topic);

  const handleModeChange = (nextMode: LabMode) => {
    setMode(nextMode);
    setTopic(LAB_MODES[nextMode].presets[0]);
    setCopied(false);
  };

  const handleCopyPrompt = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(result.promptText).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="practice-lab"
      className="py-18 md:py-24 bg-[#F4F7FB] border-t border-slate-200"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header + Mode Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs font-bold text-[#0052CC] mb-2">AI Practice Lab</div>
            <h2 className="text-2xl sm:text-3xl md:text-[2.15rem] font-extrabold tracking-tight text-slate-900 leading-tight">
              AI 수익화 실습실
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="AI 실습 모드 선택"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white rounded-xl border border-slate-200 self-start lg:self-auto"
          >
            {(Object.keys(LAB_MODES) as LabMode[]).map((key) => {
              const isSelected = mode === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleModeChange(key)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#0052CC] text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {LAB_MODES[key].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Interactive Workbench (ebsai.co.kr integrated practice window pattern) */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Input & Prompt Blueprint */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:border-r border-slate-200 flex flex-col justify-between bg-[#FAFCFF]">
            <div>
              <label
                htmlFor="practice-topic-input"
                className="block text-xs font-bold text-slate-800 mb-2"
              >
                {config.inputLabel}
              </label>

              <div className="flex items-center gap-2 mb-3">
                <input
                  id="practice-topic-input"
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder={config.placeholder}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/15 outline-none bg-white text-sm text-slate-900"
                />
                <button
                  type="button"
                  onClick={() => setTopic(config.presets[0])}
                  aria-label="기본 예시로 초기화"
                  title="기본 예시로 초기화"
                  className="p-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Quick Topic Presets */}
              <div className="flex flex-wrap items-center gap-1.5 mb-6">
                {config.presets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setTopic(preset)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      topic === preset
                        ? 'bg-[#EFF5FF] text-[#0052CC] border border-[#0052CC]/30'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>

              {/* Structured Prompt Template */}
              <div className="bg-slate-900 text-slate-100 rounded-xl p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-800">
                  <span className="text-xs font-semibold text-blue-300">
                    {result.promptTitle}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyPrompt}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>복사됨</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>프롬프트 복사</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="font-mono text-xs leading-relaxed text-slate-200 whitespace-pre-wrap break-words">
                  {result.promptText}
                </pre>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200/80 text-xs text-slate-500">
              실제 클래스에서는 내 아이템·채널 전용 프롬프트 30종을 함께 세팅합니다.
            </div>
          </div>

          {/* Right Live Structured Output Preview */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 border-slate-200">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-slate-200">
                <div>
                  <div className="text-xs font-semibold text-[#0052CC] mb-0.5">
                    실습 결과물 미리보기
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    {result.outputTitle}
                  </h3>
                </div>
                <span className="text-xs text-slate-400 font-mono">실시간 미리보기</span>
              </div>

              <div className="space-y-4">
                {result.sections.map((sec) => (
                  <div
                    key={sec.heading}
                    className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] border border-slate-200/80"
                  >
                    <div className="text-xs font-bold text-[#0052CC] mb-1.5">
                      {sec.heading}
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">{sec.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs text-slate-500">
                ChatGPT · Gemini · Claude 실전 도구 연동 교육 포함
              </span>
              <button
                type="button"
                onClick={() =>
                  onOpenModal({ mode: 'onboarding', track: `${config.label} 1:1 온보딩` })
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0052CC] hover:bg-[#003F9E] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>내 아이템으로 1:1 세팅 받기</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
