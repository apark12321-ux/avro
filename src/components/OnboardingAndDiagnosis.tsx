import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { TrackCategory } from './TrackCurriculum';

interface OnboardingAndDiagnosisProps {
  onSelectTrack: (track: TrackCategory) => void;
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
}

type StylePref = 'commerce' | 'video' | 'writing';
type DailyTime = '1h' | '2h' | '3h';
type CurrentLevel = 'zero' | 'basic' | 'started';

const RECOMMENDATIONS: Record<
  StylePref,
  {
    trackKey: Exclude<TrackCategory, 'all'>;
    trackName: string;
    recommendedClass: string;
    firstMonthGoal: string;
    checklist: string[];
  }
> = {
  commerce: {
    trackKey: 'seller',
    trackName: '온라인 셀러 트랙',
    recommendedClass: '스마트스토어 · 쿠팡 AI 셀러 기초',
    firstMonthGoal: '4주 내 스토어 개설 · AI 상세페이지 10종 등록 · 첫 주문 달성',
    checklist: [
      '사업자·통신판매업·스토어 입점 화면 공유 세팅',
      'AI 키워드 분석 및 상세페이지 템플릿 적용',
      '초기 검색 노출 SEO 및 리뷰 관리 세팅',
    ],
  },
  video: {
    trackKey: 'youtube',
    trackName: '유튜브 크리에이터 트랙',
    recommendedClass: '얼굴 없는 AI 유튜브 · 쇼츠 입문',
    firstMonthGoal: '4주 내 채널 브랜딩 완료 · AI 쇼츠·롱폼 첫 10편 발행',
    checklist: [
      '수익형 주제 선정 및 유튜브 채널 초기 최적화',
      'AI 대본·음성·자막 제작 파이프라인 세팅',
      '클릭률(CTR) 기준 썸네일 템플릿 구축',
    ],
  },
  writing: {
    trackKey: 'blog',
    trackName: '블로그 애드센스 트랙',
    recommendedClass: '구글 애드센스 · SEO 수익형 블로그',
    firstMonthGoal: '4주 내 수익형 블로그 구축 · SEO 포스팅 20편 발행 · 승인 신청',
    checklist: [
      '티스토리·워드프레스 개설 및 서치콘솔 연동',
      '검색 의도 기반 AI SEO 글쓰기 루틴 세팅',
      '고단가 키워드 발굴 및 애드센스 광고 배치',
    ],
  },
};

export default function OnboardingAndDiagnosis({
  onSelectTrack,
  onOpenModal,
}: OnboardingAndDiagnosisProps) {
  const [stylePref, setStylePref] = useState<StylePref>('commerce');
  const [dailyTime, setDailyTime] = useState<DailyTime>('1h');
  const [currentLevel, setCurrentLevel] = useState<CurrentLevel>('zero');

  const rec = RECOMMENDATIONS[stylePref];

  const levelNote =
    currentLevel === 'zero'
      ? '계정 개설·AI 도구 설치부터 1:1 화면 공유로 시작'
      : currentLevel === 'basic'
      ? '기초 도구 점검 후 바로 실전 콘텐츠·상품 세팅 진행'
      : '기존 채널·스토어 진단 후 전환율·노출 최적화 집중';

  const timeNote =
    dailyTime === '1h'
      ? '하루 1시간 · 주 3회 초압축 루틴 설계'
      : dailyTime === '2h'
      ? '하루 2시간 · 4주 완주 표준 루틴 설계'
      : '하루 3시간 이상 · 빠른 수익화 집중 트랙 설계';

  const onboardingSteps = [
    {
      step: '01',
      title: '수익 트랙 진단',
      desc: '보유 시간·성향에 맞는 최적 수익화 분야 확정',
    },
    {
      step: '02',
      title: '계정 · AI 도구 세팅',
      desc: '스토어·채널·블로그 개설과 AI 툴 1:1 초기 설정',
    },
    {
      step: '03',
      title: '첫 결과물 발행',
      desc: '첫 상품 등록, 첫 쇼츠 업로드, 첫 SEO 포스팅 완수',
    },
    {
      step: '04',
      title: '수익화 피드백',
      desc: '노출·클릭 데이터 점검 및 반복 자동화 루틴 정착',
    },
  ];

  const guarantees = [
    {
      label: '1:1 화면 공유',
      title: '왕초보 눈높이 실습 코칭',
      desc: '복잡한 IT 용어 없이 클릭 하나씩 따라 하며 내 계정과 도구를 직접 세팅합니다.',
    },
    {
      label: '실전 템플릿',
      title: '바로 쓰는 프롬프트·체크리스트',
      desc: '상세페이지·대본·블로그 SEO에 바로 적용하는 검증된 템플릿을 제공합니다.',
    },
    {
      label: '사후 관리',
      title: '수강 후 4주 피드백 지원',
      desc: '수업이 끝난 뒤에도 막히는 설정과 첫 수익 전 점검을 계속 도와드립니다.',
    },
  ];

  return (
    <>
      {/* Section 1: 30-Second Interactive Diagnostic (ebsai.co.kr AI 역량 진단 benchmark) */}
      <section id="diagnosis" className="py-18 md:py-24 bg-white border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="mb-10">
            <div className="text-xs font-bold text-[#0052CC] mb-2">Track Diagnosis</div>
            <h2 className="text-2xl sm:text-3xl md:text-[2.15rem] font-extrabold tracking-tight text-slate-900 leading-tight">
              30초 AI 수익 트랙 진단
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: 3 Quick Selector Questions */}
            <div className="lg:col-span-7 bg-[#F4F7FB] border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
              {/* Q1 */}
              <div>
                <div className="text-xs font-bold text-slate-800 mb-2.5">
                  01. 가장 관심 있거나 편한 방식은?
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { key: 'commerce' as const, label: '상품 판매 · 스토어' },
                    { key: 'video' as const, label: '유튜브 · 쇼츠 영상' },
                    { key: 'writing' as const, label: '블로그 · SEO 글쓰기' },
                  ].map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setStylePref(opt.key)}
                      className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                        stylePref === opt.key
                          ? 'bg-[#0052CC] text-white border-[#0052CC]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Q2 */}
              <div>
                <div className="text-xs font-bold text-slate-800 mb-2.5">
                  02. 하루에 투자 가능한 시간은?
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { key: '1h' as const, label: '하루 1시간' },
                    { key: '2h' as const, label: '하루 2시간' },
                    { key: '3h' as const, label: '3시간 이상' },
                  ].map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setDailyTime(opt.key)}
                      className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                        dailyTime === opt.key
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Q3 */}
              <div>
                <div className="text-xs font-bold text-slate-800 mb-2.5">
                  03. 현재 AI · 온라인 수익화 경험은?
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { key: 'zero' as const, label: '완전 처음 (왕초보)' },
                    { key: 'basic' as const, label: 'ChatGPT만 써봄' },
                    { key: 'started' as const, label: '계정·스토어 보유 중' },
                  ].map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setCurrentLevel(opt.key)}
                      className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                        currentLevel === opt.key
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Instant Tailored Recommendation Card */}
            <div className="lg:col-span-5 bg-white border border-[#0052CC]/30 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="text-xs font-bold text-[#0052CC] mb-1.5">추천 시작 트랙</div>
                <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
                  {rec.trackName}
                </h3>
                <p className="text-sm font-semibold text-slate-700 mb-5">
                  {rec.firstMonthGoal}
                </p>

                <div className="p-4 rounded-xl bg-[#F4F7FB] border border-slate-200/80 mb-5 space-y-1.5 text-xs text-slate-700">
                  <div>
                    <span className="font-bold text-slate-900">추천 과정:</span> {rec.recommendedClass}
                  </div>
                  <div>
                    <span className="font-bold text-slate-900">학습 페이스:</span> {timeNote}
                  </div>
                  <div>
                    <span className="font-bold text-slate-900">온보딩 방식:</span> {levelNote}
                  </div>
                </div>

                <ul className="space-y-2.5 mb-6">
                  {rec.checklist.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#0052CC] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() =>
                    onOpenModal({
                      mode: 'onboarding',
                      track: `${rec.trackName} (${rec.recommendedClass})`,
                    })
                  }
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0052CC] hover:bg-[#003F9E] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>이 트랙으로 1:1 무료 상담</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSelectTrack(rec.trackKey);
                    const el = document.getElementById('tracks');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="px-3.5 py-2.5 rounded-lg border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-700 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  과정 보기
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 1:1 Onboarding Consulting Process */}
      <section
        id="onboarding"
        className="py-18 md:py-24 bg-[#F4F7FB] border-t border-slate-200"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="mb-12">
            <div className="text-xs font-bold text-[#0052CC] mb-2">1:1 Onboarding</div>
            <h2 className="text-2xl sm:text-3xl md:text-[2.15rem] font-extrabold tracking-tight text-slate-900 leading-tight">
              1:1 온보딩 컨설팅
            </h2>
          </div>

          {/* 4-Step Horizontal Flow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-slate-200">
            {onboardingSteps.map((item) => (
              <div key={item.step} className="flex flex-col">
                <div className="flex items-center gap-3 mb-3.5">
                  <span className="font-mono tabular-nums text-xs font-bold text-[#0052CC]">
                    {item.step}
                  </span>
                  <div className="h-px bg-slate-200 flex-1" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* 3-Column Support Guarantees */}
          <div className="pt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {guarantees.map((g) => (
              <div key={g.title}>
                <div className="text-xs font-semibold text-[#0052CC] mb-1.5">{g.label}</div>
                <h3 className="text-base font-bold text-slate-900 mb-1.5">{g.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
