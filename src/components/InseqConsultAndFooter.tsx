import { useState, useEffect, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Mail,
  MapPin,
  Clock,
  MessageSquareText,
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
  'AI 기획 · 에이전트 개발',
  '웹사이트 · 어드민 개발',
  'AI 유튜브 온보딩',
  '플랫폼 QA · 기술 최적화',
] as const;

type SolutionKey = (typeof SOLUTION_OPTIONS)[number];

const SOLUTION_BRANCHES: Record<SolutionKey, { label: string; options: string[] }> = {
  '프로젝트 턴키 의뢰': {
    label: '프로젝트 유형',
    options: [
      'AI 서비스 · 웹사이트 · 어드민 통합 구축',
      '기존 웹사이트 전면 리뉴얼 · AI 고도화',
      '브랜드 웹 + AI 유튜브 채널 동시 런칭',
      '연간 플랫폼 운영 · 유지보수',
    ],
  },
  'AI 기획 · 에이전트 개발': {
    label: 'AI 도입 분야',
    options: [
      'AI 서비스 기획 · 프로토타입 설계',
      '문서 · 수식 · PDF 정밀 변환 파이프라인',
      '사내 문서 RAG 검색 · 업무 자동화',
      '고객상담 · 예약 AI 에이전트 연동',
    ],
  },
  '웹사이트 · 어드민 개발': {
    label: '웹 · 어드민 구축 형태',
    options: [
      '기업 · 브랜드 · 학원 공식 웹사이트',
      '맞춤형 관리자 어드민(CMS) · 대시보드',
      '빠른 반응형 원페이지 · 랜딩페이지',
      '이러닝 · 교육 포털 구축 및 운영',
    ],
  },
  'AI 유튜브 온보딩': {
    label: '유튜브 온보딩 범위',
    options: [
      '유튜브 채널 기획 · 브랜딩 초기 세팅',
      'AI 대본 · 썸네일 · 자막 제작 워크플로우',
      '얼굴 무노출 강의 · 화면 녹화 세팅',
      '기업 · 강사 · 시니어 1:1 실전 온보딩',
    ],
  },
  '플랫폼 QA · 기술 최적화': {
    label: 'QA · 최적화 범위',
    options: [
      'AI 디지털교과서 · 웹/앱 시나리오 기능 QA',
      '크로스브라우징 · 디바이스 호환성 검수',
      '네이버 · 구글 검색 기술 세팅 (SEO/JSON-LD)',
      '로딩 속도 개선 · 정기 유지보수',
    ],
  },
};

const BUDGET_OPTIONS = [
  '500만원 미만',
  '500만 ~ 1,500만원',
  '1,500만 ~ 3,000만원',
  '3,000만원 이상',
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
          _subject: `[AVRO 프로젝트 문의] ${selectedSolution} - ${companyName.trim() || contactName.trim()}`,
          _cc: 'apark12321@gmail.com',
          _template: 'table',
          _captcha: 'false',
          문의서비스: selectedSolution,
          세부유형: engagementType,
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
      {/* SECTION 9: CONSULTATION FORM — Clean Obsidian Band */}
      <section id="consult" className="bg-[#090B10] text-white py-22 sm:py-26 scroll-mt-[72px]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Guidance Column */}
            <div className="lg:col-span-5">
              <div className="text-[13px] font-semibold text-[#F54090] mb-3">
                Contact
              </div>
              <h2 className="text-[30px] sm:text-[38px] font-extrabold tracking-[-0.035em] leading-[1.24]">
                아이디어만 있어도
                <br />
                충분합니다
              </h2>
              <p className="mt-5 text-[15px] text-white/70 leading-[1.72]">
                원하시는 서비스를 선택해 남겨주시면 영업일 기준{' '}
                <strong className="text-white font-semibold">24시간 이내</strong>에 맞춤 견적과 진행 방향을 안내해 드립니다.
              </p>

              <div className="mt-8 space-y-4 pt-7 border-t border-white/12">
                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#F54090] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[14px] font-bold text-white">실무 전문가 직접 검토</div>
                    <div className="text-[13px] text-white/65 mt-0.5">
                      기획·개발·QA 실무자가 기술 범위와 일정을 직접 확인하고 회신합니다.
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
                    <div className="text-[14px] font-bold text-white">오피스 위치</div>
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
                    문의 접수가 완료되었습니다
                  </h3>
                  <p className="mt-3 text-[15px] text-[#4B5563] leading-[1.7] max-w-[420px] mx-auto">
                    선택하신 <strong className="text-[#111827]">{selectedSolution}</strong> ({engagementType}) 내용을 확인한 뒤, 영업일 기준 24시간 이내에 연락드리겠습니다.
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
                  {/* Step 1: Service Selector */}
                  <div>
                    <label className="block text-[13px] font-extrabold text-[#111827] mb-2.5">
                      01. 어떤 서비스가 필요하신가요? <span className="text-[#F54090]">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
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

                  {/* Step 2: Dynamic Branch Options */}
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
                        희망 일정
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
                        placeholder="회사명, 학원명 또는 개인"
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
                      문의 내용 및 참고 URL
                    </label>
                    <textarea
                      id="consult-details"
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="만들고 싶은 사이트·어드민·AI 기능이나 유튜브 채널 목표를 편하게 적어주세요."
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
                        <span>무료 견적 · 프로젝트 문의하기</span>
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
                2016년 설립. AI 전문 기획·제작·개발부터 웹사이트·어드민 구축, AI 유튜브 온보딩, 플랫폼 QA까지 바로 쓰는 결과를 만듭니다.
              </p>
            </div>

            {/* Sitemap Columns */}
            <div className="md:col-span-2">
              <div className="text-[13px] font-bold text-white mb-3.5">메뉴</div>
              <ul className="space-y-2.5 text-[13.5px]">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('#needs')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    소개
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('#projects')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    수행실적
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
                    인사이트
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <div className="text-[13px] font-bold text-white mb-3.5">서비스</div>
              <ul className="space-y-2.5 text-[13.5px]">
                {SOLUTION_OPTIONS.map((sol) => (
                  <li key={sol}>
                    <button
                      type="button"
                      onClick={() => {
                        handleSelectSolution(sol);
                        scrollToSection('#consult');
                      }}
                      className="hover:text-white transition-colors cursor-pointer text-left"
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
                    프로젝트 문의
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

      {/* Floating Right-Bottom Quick Actions */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={() => scrollToSection('#consult')}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#F54090] hover:bg-[#ED237C] text-white text-[13px] font-extrabold shadow-[0_10px_24px_rgba(245,64,144,0.38)] transition-transform hover:-translate-y-0.5 cursor-pointer"
          aria-label="프로젝트 문의 바로가기"
        >
          <MessageSquareText className="w-4 h-4" />
          <span>프로젝트 문의</span>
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
