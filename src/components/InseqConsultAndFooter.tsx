import { useState, useEffect, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Mail,
  MapPin,
  Clock,
  MessageSquareText,
  ExternalLink,
  Loader2,
} from 'lucide-react';

interface InseqConsultAndFooterProps {
  presetSolution?: string;
  onNavigateArchive: () => void;
  onOpenTerms: () => void;
  onOpenPrivacy: () => void;
  onOpenCareers: () => void;
}

const SOLUTION_OPTIONS = [
  '프로젝트 턴키 의뢰',
  'AVRO AI 에이전트',
  'AVRO Web · 이러닝 플랫폼',
  '플랫폼 QA · 기술 최적화',
  'AVRO UIX 디자인 시스템',
  '온택트 콘텐츠 · 기술 지원',
] as const;

type SolutionKey = (typeof SOLUTION_OPTIONS)[number];

const SOLUTION_BRANCHES: Record<SolutionKey, { label: string; options: string[] }> = {
  '프로젝트 턴키 의뢰': {
    label: '프로젝트 구축 유형',
    options: [
      '신규 웹 · SaaS · 이러닝 구축',
      '기존 브랜드 웹사이트 전면 리뉴얼',
      'AI 기능 통합 및 플랫폼 고도화',
      '연간 플랫폼 운영 · 유지보수',
    ],
  },
  'AVRO AI 에이전트': {
    label: 'AI 도입 분야',
    options: [
      '문서 · 수식 · PDF 정밀 변환 파이프라인',
      '사내 지식베이스 RAG 검색 에이전트',
      '고객상담 · 예약 자동화 워크플로우',
      '커스텀 LLM API · 기존 시스템 연동',
    ],
  },
  'AVRO Web · 이러닝 플랫폼': {
    label: '웹 · 플랫폼 구축 형태',
    options: [
      '기업 · 출판 브랜드 공식 홈페이지',
      '이러닝 · LMS · 교육 포털 운영 대행',
      '관리자 CMS · 콘텐츠 운영 어드민',
      '대용량 트래픽 대응 웹 유지관리',
    ],
  },
  '플랫폼 QA · 기술 최적화': {
    label: 'QA · 기술 최적화 범위',
    options: [
      'AI 디지털교과서 · 웹/앱 시나리오 기능 QA',
      '크로스브라우징 · 디바이스 호환성 검수',
      '서치콘솔 · 서치어드바이저 · JSON-LD 기술 세팅',
      'Core Web Vitals 로딩 속도 · 웹 표준 최적화',
    ],
  },
  'AVRO UIX 디자인 시스템': {
    label: 'UIX 설계 범위',
    options: [
      '컴포넌트 디자인 시스템 구축',
      '반응형 웹 · 모바일 UX 개편',
      'B2B 대시보드 · 어드민 UI 고도화',
      '웹 표준 퍼블리싱 · 프론트 표준화',
    ],
  },
  '온택트 콘텐츠 · 기술 지원': {
    label: '희망 지원 파트',
    options: [
      '수학 평가 문항 · 시험지 · 해설 콘텐츠 제작',
      '이러닝 영상 · 수업지도안 콘텐츠 개발',
      '기획 · UX/UI 디자인 파트 전담 지원',
      '프론트엔드 · 퍼블리싱 · AI 개발 지원',
    ],
  },
};

const BUDGET_OPTIONS = [
  '1,000만원 미만',
  '1,000만 ~ 3,000만원',
  '3,000만 ~ 5,000만원',
  '5,000만원 이상',
  '협의 후 결정',
];

const SCHEDULE_OPTIONS = [
  '즉시 착수 희망',
  '1개월 이내',
  '2~3개월 이내',
  '기획 · 예산 검토 단계',
];

function isValidSolution(val?: string): val is SolutionKey {
  return !!val && (SOLUTION_OPTIONS as readonly string[]).includes(val);
}

export default function InseqConsultAndFooter({
  presetSolution,
  onNavigateArchive,
  onOpenTerms,
  onOpenPrivacy,
  onOpenCareers,
}: InseqConsultAndFooterProps) {
  const [selectedSolution, setSelectedSolution] = useState<SolutionKey>('프로젝트 턴키 의뢰');
  const [engagementType, setEngagementType] = useState<string>(
    SOLUTION_BRANCHES['프로젝트 턴키 의뢰'].options[0]
  );
  const [budget, setBudget] = useState<string>('협의 후 결정');
  const [schedule, setSchedule] = useState<string>('1개월 이내');
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [agreed, setAgreed] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showFloatingTop, setShowFloatingTop] = useState(false);

  useEffect(() => {
    if (isValidSolution(presetSolution)) {
      setSelectedSolution(presetSolution);
      setEngagementType(SOLUTION_BRANCHES[presetSolution].options[0]);
      setSubmitted(false);
    }
  }, [presetSolution]);

  useEffect(() => {
    const onScroll = () => setShowFloatingTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelectSolution = (sol: SolutionKey) => {
    setSelectedSolution(sol);
    setEngagementType(SOLUTION_BRANCHES[sol].options[0]);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!contactName.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg('담당자명, 연락처, 이메일을 모두 입력해 주세요.');
      return;
    }
    if (!agreed) {
      setErrorMsg('개인정보 수집 및 이용에 동의해 주세요.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('https://formsubmit.co/ajax/ceo@avro.co.kr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[AVRO 견적문의] ${selectedSolution} - ${companyName.trim() || contactName.trim()}`,
          _cc: 'apark12321@gmail.com',
          _template: 'table',
          _captcha: 'false',
          문의솔루션: selectedSolution,
          세부도입유형: engagementType,
          예상예산: budget,
          희망일정: schedule,
          회사및기관명: companyName.trim() || '-',
          담당자명: contactName.trim(),
          연락처: phone.trim(),
          이메일: email.trim(),
          문의내용: details.trim() || '-',
        }),
      });

      if (!response.ok) {
        throw new Error('전송 중 일시적인 오류가 발생했습니다.');
      }

      setSubmitted(true);
      setCompanyName('');
      setContactName('');
      setPhone('');
      setEmail('');
      setDetails('');
    } catch {
      setErrorMsg(
        '네트워크 상태를 확인하시거나 ceo@avro.co.kr 로 직접 메일을 보내주시면 빠르게 회신드리겠습니다.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeBranch = SOLUTION_BRANCHES[selectedSolution];

  return (
    <>
      {/* SECTION 9: DYNAMIC BRANCHING CONSULTATION FORM — Clean Obsidian Band */}
      <section id="consult" className="bg-[#090B10] text-white py-24 sm:py-28 scroll-mt-[72px]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Guidance Column */}
            <div className="lg:col-span-5">
              <div className="text-[13px] font-semibold text-[#F54090] mb-3">
                Project Consulting
              </div>
              <h2 className="text-[30px] sm:text-[40px] font-extrabold tracking-[-0.035em] leading-[1.22]">
                프로젝트의 시작,
                <br />
                에이브로와 함께하세요
              </h2>
              <p className="mt-5 text-[15px] text-white/70 leading-[1.75]">
                원하시는 솔루션을 선택하고 간단한 개요를 남겨주시면, 영업일 기준{' '}
                <strong className="text-white font-semibold">24시간 이내</strong>에 맞춤 견적과 진행 방향을 안내해 드립니다.
              </p>

              <div className="mt-8 space-y-4 pt-7 border-t border-white/12">
                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#F54090] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[14px] font-bold text-white">전문가 직통 프로젝트 검토</div>
                    <div className="text-[13px] text-white/65 mt-0.5">
                      이러닝·온라인교육 전문가(대표 박예준)와 시니어 PM·엔지니어가 기술 타당성과 일정을 직접 검토합니다.
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#F54090] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[14px] font-bold text-white">이메일 직접 문의</div>
                    <a
                      href="mailto:ceo@avro.co.kr"
                      className="text-[13.5px] font-display text-white/80 hover:text-[#F54090] transition-colors mt-0.5 inline-block"
                    >
                      ceo@avro.co.kr
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#F54090] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[14px] font-bold text-white">주식회사 에이브로 (AVRO Inc.)</div>
                    <div className="text-[13px] text-white/65 mt-0.5">
                      인천광역시 서구 청라에메랄드로 99
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Branching Form Card */}
            <div className="lg:col-span-7 bg-white text-[#111827] rounded-[20px] p-6 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#FDECF4] text-[#F54090] flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-[24px] font-black tracking-[-0.02em] text-[#111827]">
                    프로젝트 상담 접수가 완료되었습니다
                  </h3>
                  <p className="mt-3 text-[15px] text-[#4B5563] leading-[1.7] max-w-[420px] mx-auto">
                    선택하신 <strong className="text-[#111827]">{selectedSolution}</strong> ({engagementType}) 내용을 확인한 뒤, 영업일 기준 24시간 이내에 담당 PM이 연락드리겠습니다.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-7 px-6 py-3 rounded-xl bg-[#111827] hover:bg-[#1F2937] text-white text-[14px] font-bold cursor-pointer"
                  >
                    추가 문의 작성하기
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Step 1: Solution Selector (Drives Dynamic Branching) */}
                  <div>
                    <label className="block text-[13px] font-extrabold text-[#111827] mb-2.5">
                      01. 어떤 솔루션이 필요하신가요? <span className="text-[#F54090]">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {SOLUTION_OPTIONS.map((sol) => {
                        const isSelected = selectedSolution === sol;
                        return (
                          <button
                            key={sol}
                            type="button"
                            onClick={() => handleSelectSolution(sol)}
                            className={`px-3 py-2.5 rounded-xl text-[13px] font-bold border transition-all cursor-pointer text-center ${
                              isSelected
                                ? 'bg-[#F54090] text-white border-[#F54090] shadow-xs'
                                : 'bg-[#F7F9FC] text-[#374151] border-[#E5E7EB] hover:border-[#F54090]/50'
                            }`}
                          >
                            {sol}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Dynamic Branch Options based on Step 1 */}
                  <div>
                    <label className="block text-[13px] font-extrabold text-[#111827] mb-2.5">
                      02. {activeBranch.label} <span className="text-[#F54090]">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeBranch.options.map((opt) => {
                        const isSelected = engagementType === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setEngagementType(opt)}
                            className={`px-3.5 py-2.5 rounded-xl text-[13px] font-bold border text-left transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#FDECF4] text-[#111827] border-[#F54090]'
                                : 'bg-white text-[#4B5563] border-[#E5E7EB] hover:border-[#D1D5DB]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 3: Budget & Schedule */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="consult-budget"
                        className="block text-[13px] font-extrabold text-[#111827] mb-1.5"
                      >
                        예상 예산
                      </label>
                      <select
                        id="consult-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full rounded-xl border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-[14px] text-[#111827] focus:border-[#F54090] focus:outline-none"
                      >
                        {BUDGET_OPTIONS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="consult-schedule"
                        className="block text-[13px] font-extrabold text-[#111827] mb-1.5"
                      >
                        희망 착수 일정
                      </label>
                      <select
                        id="consult-schedule"
                        value={schedule}
                        onChange={(e) => setSchedule(e.target.value)}
                        className="w-full rounded-xl border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-[14px] text-[#111827] focus:border-[#F54090] focus:outline-none"
                      >
                        {SCHEDULE_OPTIONS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Step 4: Contact Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="consult-company"
                        className="block text-[13px] font-extrabold text-[#111827] mb-1.5"
                      >
                        회사 / 기관명
                      </label>
                      <input
                        id="consult-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="예: 주식회사 에이브로"
                        className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-[14px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#F54090] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="consult-name"
                        className="block text-[13px] font-extrabold text-[#111827] mb-1.5"
                      >
                        담당자명 <span className="text-[#F54090]">*</span>
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="성함 / 직책"
                        className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-[14px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#F54090] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="consult-phone"
                        className="block text-[13px] font-extrabold text-[#111827] mb-1.5"
                      >
                        연락처 <span className="text-[#F54090]">*</span>
                      </label>
                      <input
                        id="consult-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="010-0000-0000"
                        className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-[14px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#F54090] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="consult-email"
                        className="block text-[13px] font-extrabold text-[#111827] mb-1.5"
                      >
                        이메일 <span className="text-[#F54090]">*</span>
                      </label>
                      <input
                        id="consult-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.co.kr"
                        className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-[14px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#F54090] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="consult-details"
                      className="block text-[13px] font-extrabold text-[#111827] mb-1.5"
                    >
                      프로젝트 개요 및 참고 URL
                    </label>
                    <textarea
                      id="consult-details"
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="구축하고자 하는 서비스 내용, 참고 사이트, 주요 일정 등을 자유롭게 작성해 주세요."
                      className="w-full rounded-xl border border-[#D1D5DB] px-3.5 py-2.5 text-[14px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#F54090] focus:outline-none resize-y"
                    />
                  </div>

                  {/* Privacy Agreement */}
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <label className="inline-flex items-center gap-2 text-[13px] text-[#4B5563] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="w-4 h-4 accent-[#F54090] rounded cursor-pointer"
                      />
                      <span>개인정보 수집 및 이용에 동의합니다.</span>
                    </label>
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="text-[12px] font-bold text-[#6B7280] underline hover:text-[#111827] cursor-pointer shrink-0"
                    >
                      내용 보기
                    </button>
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-3 text-[13px] font-medium text-[#B91C1C]">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-xl bg-[#F54090] hover:bg-[#ED237C] disabled:opacity-60 text-white text-[15px] font-extrabold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>상담 내용을 전송 중입니다...</span>
                      </>
                    ) : (
                      <>
                        <span>무료 견적 · 프로젝트 상담 신청하기</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CORPORATE NAVY FOOTER (#111827) */}
      <footer className="bg-[#111827] text-white/70 pt-16 pb-12 border-t border-white/10">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Summary */}
            <div className="md:col-span-5">
              <div className="font-display text-[24px] font-black tracking-[-0.04em] text-white">
                AVRO
              </div>
              <p className="mt-3 text-[14px] text-white/65 leading-[1.7] max-w-[360px]">
                대형 교육·출판사 출신 이러닝·온라인교육 전문가가 2016년 설립한 에이브로는 10년의 플랫폼 운영·검수 역량을 바탕으로 AI 자동화와 맞춤형 웹 솔루션을 제공합니다.
              </p>
              <div className="mt-5">
                <a
                  href="https://mathhwp.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#F9A8D4] hover:text-white transition-colors"
                >
                  <span>자체 서비스 · MathHWP 수식 AI 바로가기</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Sitemap Columns */}
            <div className="md:col-span-2">
              <div className="text-[13px] font-bold text-white mb-3.5">회사 · 메뉴</div>
              <ul className="space-y-2.5 text-[13.5px]">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('#needs')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    회사소개
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('#projects')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    포트폴리오
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('#process')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    진행절차
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('#story')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    스토리
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <div className="text-[13px] font-bold text-white mb-3.5">솔루션</div>
              <ul className="space-y-2.5 text-[13.5px]">
                {SOLUTION_OPTIONS.slice(0, 5).map((sol) => (
                  <li key={sol}>
                    <button
                      type="button"
                      onClick={() => {
                        handleSelectSolution(sol);
                        scrollToSection('#consult');
                      }}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {sol}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <div className="text-[13px] font-bold text-white mb-3.5">지원 · 아카이브</div>
              <ul className="space-y-2.5 text-[13.5px]">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('#consult')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    고객지원 · 견적문의
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenCareers}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    인재채용
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onNavigateArchive}
                    className="text-white/60 hover:text-[#F9A8D4] transition-colors cursor-pointer text-left"
                  >
                    기존 캠페인 (/campaign)
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Corporate Legal Info */}
          <div className="pt-8 flex flex-col md:flex-row md:items-end justify-between gap-6 text-[12.5px] text-white/55 leading-[1.8]">
            <div>
              <div className="text-white/80 font-bold mb-1">주식회사 에이브로 (AVRO Inc.)</div>
              <div>
                대표이사: 박예준 <span className="mx-1.5 opacity-40">|</span> 사업자등록번호: 205-87-00590{' '}
                <span className="mx-1.5 opacity-40">|</span> 이메일: ceo@avro.co.kr
              </div>
              <div>주소: 인천광역시 서구 청라에메랄드로 99</div>
              <div className="mt-2 font-display text-[12px] text-white/40">
                © {new Date().getFullYear()} AVRO Inc. All rights reserved.
              </div>
            </div>

            <div className="flex items-center gap-5 text-[12.5px] font-bold text-white/70 shrink-0">
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="hover:text-white transition-colors cursor-pointer"
              >
                개인정보처리방침
              </button>
              <button
                type="button"
                onClick={onOpenTerms}
                className="hover:text-white transition-colors cursor-pointer"
              >
                이용약관
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Right-Bottom Quick Actions (inseq.co.kr Magenta Quick Button + Back to Top) */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={() => scrollToSection('#consult')}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#F54090] hover:bg-[#ED237C] text-white text-[13px] font-extrabold shadow-[0_10px_24px_rgba(245,64,144,0.38)] transition-transform hover:-translate-y-0.5 cursor-pointer"
          aria-label="견적문의 바로가기"
        >
          <MessageSquareText className="w-4 h-4" />
          <span>견적문의</span>
        </button>

        {showFloatingTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 rounded-full bg-[#171F30] hover:bg-[#000000] text-white border border-white/15 shadow-lg flex items-center justify-center transition-colors cursor-pointer"
            aria-label="맨 위로 이동"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
      </div>
    </>
  );
}
