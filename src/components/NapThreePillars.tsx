import pillar1Img from '../assets/images/napnap_pillar1_street_1796389093983.jpg';
import pillar2Img from '../assets/images/napnap_pillar2_subway_1796389100181.jpg';
import pillar3Img from '../assets/images/napnap_pillar3_freedom_1796389099853.jpg';

interface NapThreePillarsProps {
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
}

const TIME_SAVING_ROWS = [
  { task: '스마트스토어 황금 키워드 발굴', result: '3분 완성' },
  { task: '전환율 높은 상세페이지 기획·카피', result: '10분 완성' },
  { task: '상품 썸네일·배너 AI 시안 제작', result: '5분 완성' },
  { task: '얼굴 없는 쇼츠 3초 후킹 대본', result: '2분 완성' },
  { task: 'AI 보이스·자막 쇼츠 편집 템플릿', result: '15분 완성' },
  { task: '유튜브 클릭률 상승 썸네일·제목', result: '3분 완성' },
  { task: '구글 애드센스 SEO 목차·초안 설계', result: '8분 완성' },
  { task: '서치콘솔·블로그 상위 노출 점검', result: '10분 완성' },
  { task: '전자책 50p 목차 및 챕터 초안', result: '30분 완성' },
  { task: '1:1 초기 계정·AI 도구 온보딩 세팅', result: '당일 완료' },
];

export default function NapThreePillars({ onOpenModal }: NapThreePillarsProps) {
  return (
    <div className="w-full">
      {/* Intro Bridge (Crisp White) */}
      <section className="w-full bg-white py-28 sm:py-36 px-5 text-center">
        <div className="max-w-[720px] mx-auto">
          <h2 className="text-[32px] sm:text-[48px] lg:text-[54px] font-black text-[#111111] leading-[1.22] tracking-[-0.04em] text-balance">
            에이브로가
            <br />
            신경 꺼도 되는 클래스인 이유
          </h2>
          <p className="mt-4 text-[22px] sm:text-[32px] font-medium text-[#3F3F46] tracking-[-0.03em]">
            세 가지만 알면 돼요
          </p>
        </div>
      </section>

      {/* ===================================================================
          PILLAR #1 — One Plan / 단 하나의 로드맵 (Dark #0A0A0A)
         =================================================================== */}
      <section id="pillar-1" className="w-full bg-[#0A0A0A] text-white scroll-mt-16">
        {/* Full-Bleed Visual Stage */}
        <div className="relative w-full min-h-[600px] sm:min-h-[680px] lg:min-h-[760px] flex flex-col justify-between overflow-hidden">
          <img
            src={pillar1Img}
            alt="도심 거리 라임 소파에서 여유롭게 스마트폰을 보는 수강생"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/30 to-[#0A0A0A]"
            aria-hidden="true"
          />

          {/* Top Editorial Headline */}
          <div className="relative z-10 w-full max-w-[1040px] mx-auto px-5 sm:px-8 pt-16 sm:pt-24">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-script text-[#BBFF1A] text-[36px] sm:text-[46px] font-bold leading-none">
                #1
              </span>
              <span className="font-script text-[#BBFF1A] text-[24px] sm:text-[32px] font-bold leading-none">
                One Roadmap
              </span>
            </div>
            <h3 className="text-[38px] sm:text-[56px] lg:text-[64px] font-black leading-[1.12] tracking-[-0.04em]">
              <span className="block text-white">왕초보는 기본,</span>
              <span className="block text-[#BBFF1A]">단 하나의 로드맵</span>
            </h3>
            <p className="mt-5 font-brush text-[26px] sm:text-[32px] text-white/90 -rotate-3 inline-block drop-shadow">
              고민할 게 없네
            </p>
          </div>

          {/* Bottom Frosted Glass Plan Summary Card (Exact napnap.co.kr Glass Card) */}
          <div className="relative z-10 w-full max-w-[1040px] mx-auto px-5 sm:px-8 pb-8 sm:pb-12">
            <div
              onClick={() => onOpenModal({ mode: 'class' })}
              className="w-full max-w-[480px] rounded-2xl bg-[#141416]/80 backdrop-blur-md border border-white/15 p-5 sm:p-6 shadow-2xl cursor-pointer hover:border-[#BBFF1A]/50 transition-colors"
            >
              <div className="text-[15px] sm:text-[16px] font-extrabold text-white pb-3.5 border-b border-white/12 flex items-center justify-between">
                <span>에이브로 마스터 플랜</span>
                <span className="text-xs font-bold text-[#BBFF1A]">자세히 보기 →</span>
              </div>
              <dl className="pt-3.5 space-y-2.5 text-[13px] sm:text-[14px]">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#A1A1AA]">핵심 트랙</dt>
                  <dd className="font-bold text-white text-right">
                    온라인 셀러 · 유튜브 · 애드센스 통합
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#A1A1AA]">초기 세팅</dt>
                  <dd className="font-bold text-white text-right">
                    계정 · AI 툴 1:1 원격 온보딩
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#A1A1AA]">실습 지원</dt>
                  <dd className="font-bold text-[#BBFF1A] text-right">
                    첫 수익 구조 완성까지 4주 밀착 코칭
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Centered Massive Punchy Offer Copy on Pure Black */}
        <div className="max-w-[820px] mx-auto px-5 sm:px-8 py-20 sm:py-28 text-center">
          <div className="space-y-16 sm:space-y-24">
            <div>
              <p className="text-[20px] sm:text-[26px] font-bold text-[#D4D4D8] mb-2">
                무료 진단은 기본이죠
              </p>
              <p className="text-[36px] sm:text-[54px] lg:text-[62px] font-black leading-[1.18] tracking-[-0.04em]">
                <span className="text-[#BBFF1A]">지금 신청</span>하면
                <br />
                <span className="text-[#BBFF1A]">1:1 온보딩 무료</span>
              </p>
            </div>

            <div>
              <p className="text-[20px] sm:text-[26px] font-bold text-[#D4D4D8] leading-snug mb-2">
                그래도 써봐야 아니까
                <br />
                실전 AI 프롬프트 100선은
              </p>
              <p className="text-[36px] sm:text-[54px] lg:text-[62px] font-black leading-[1.18] tracking-[-0.04em] text-[#BBFF1A]">
                전액 무료로
                <br />
                드려요
              </p>
            </div>
          </div>

          <p className="mt-14 text-[11px] sm:text-[12px] text-[#71717A] leading-relaxed max-w-md mx-auto">
            &lsquo;1:1 무료 온보딩&rsquo;과 &lsquo;실전 AI 프롬프트 100선 증정&rsquo; 상세 안내는
            페이지 하단 &lsquo;신청 전 확인해 주세요&rsquo;에서 확인할 수 있어요.
          </p>
        </div>
      </section>

      {/* ===================================================================
          PILLAR #2 — 돌려받는 시간과 수익 + Dark Table + Case Card
         =================================================================== */}
      <section id="pillar-2" className="w-full bg-[#0A0A0A] text-white scroll-mt-16">
        {/* Full-Bleed Subway Beanbag Editorial Stage */}
        <div className="relative w-full min-h-[540px] sm:min-h-[640px] lg:min-h-[720px] flex flex-col justify-between overflow-hidden">
          <img
            src={pillar2Img}
            alt="지하철 승강장 라임 빈백에서 편안하게 AI 작업 현황을 확인하는 직장인"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/30 to-[#0A0A0A]"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-[1040px] mx-auto px-5 sm:px-8 pt-16 sm:pt-24">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-script text-[#BBFF1A] text-[36px] sm:text-[46px] font-bold leading-none">
                #2
              </span>
              <span className="text-[#BBFF1A] text-[15px] sm:text-[18px] font-extrabold">
                돌려받는 시간과 수익
              </span>
            </div>
            <h3 className="text-[36px] sm:text-[54px] lg:text-[62px] font-black leading-[1.14] tracking-[-0.04em]">
              <span className="block text-white">하루 1시간 쓰고,</span>
              <span className="block text-white">반복 작업은</span>
              <span className="block text-[#BBFF1A]">AI로 돌려받기</span>
            </h3>
            <p className="mt-4 font-brush text-[26px] sm:text-[32px] text-white/90 rotate-3 inline-block drop-shadow">
              룰루랄라
            </p>
          </div>
        </div>

        {/* Dark Structured Tier Matrix Table (Exact napnap.co.kr Table Rhythm) */}
        <div className="max-w-[680px] mx-auto px-5 sm:px-6 py-16 sm:py-24">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-[22px] sm:text-[30px] font-extrabold text-white leading-snug tracking-[-0.03em]">
              AI 자동화 템플릿으로
            </p>
            <p className="text-[22px] sm:text-[30px] font-extrabold text-white leading-snug tracking-[-0.03em] mt-1">
              매주 <span className="text-[#BBFF1A]">최대 20시간 이상</span> 돌려받아요
            </p>
          </div>

          <div className="border-t border-b border-white/15">
            {/* Table Header */}
            <div className="flex items-center justify-between py-3.5 px-2 text-[12px] sm:text-[13px] font-bold text-[#A1A1AA] border-b border-white/15">
              <span>수익화 실전 작업 항목</span>
              <span>AI 적용 소요 시간</span>
            </div>
            {/* Table Rows */}
            <ul className="divide-y divide-white/10">
              {TIME_SAVING_ROWS.map((row) => (
                <li
                  key={row.task}
                  className="flex items-center justify-between gap-4 py-3.5 px-2 text-[14px] sm:text-[16px]"
                >
                  <span className="font-semibold text-white/95">{row.task}</span>
                  <span className="font-black text-[#BBFF1A] tabular-nums whitespace-nowrap shrink-0">
                    {row.result}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* White Rounded Example Callout Card with Monochrome Portrait (Exact napnap Card) */}
          <div className="mt-8 rounded-2xl bg-white text-[#111111] pl-6 pr-3 py-4 sm:pl-7 sm:pr-4 sm:py-5 flex items-center justify-between gap-4 shadow-2xl overflow-hidden">
            <p className="text-[15px] sm:text-[18px] font-extrabold leading-[1.42] tracking-[-0.03em]">
              퇴근 후 하루 1시간 투자한 김에이브로 님은
              <br />
              <span className="underline decoration-[#BBFF1A] decoration-4 underline-offset-4">
                4주 만에 첫 수익 구조
              </span>
              를 완성했어요
            </p>
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden shrink-0 bg-[#F4F5F7]">
              <img
                src={pillar1Img}
                alt="수강생 성공 사례"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top grayscale contrast-115"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          PILLAR #3 — 내 마음대로 쓰는 AI 도구 + Lime App Icon + Brand Wall
         =================================================================== */}
      <section id="pillar-3" className="w-full bg-[#0A0A0A] text-white scroll-mt-16 pb-20 sm:pb-28">
        {/* Full-Bleed Crosswalk Stretch Visual Stage */}
        <div className="relative w-full min-h-[540px] sm:min-h-[640px] lg:min-h-[720px] flex flex-col justify-between overflow-hidden">
          <img
            src={pillar3Img}
            alt="도심 횡단보도 라임 소파에서 양팔을 뻗고 여유를 누리는 모습"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/30 to-[#0A0A0A]"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-[1040px] mx-auto px-5 sm:px-8 pt-16 sm:pt-24">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-script text-[#BBFF1A] text-[36px] sm:text-[46px] font-bold leading-none">
                #3
              </span>
              <span className="text-[#BBFF1A] text-[15px] sm:text-[18px] font-extrabold">
                내 마음대로 쓰는 AI 도구
              </span>
            </div>
            <h3 className="text-[36px] sm:text-[54px] lg:text-[62px] font-black leading-[1.14] tracking-[-0.04em]">
              <span className="block text-white">상세페이지부터</span>
              <span className="block text-white">쇼츠 · 블로그까지</span>
              <span className="block text-[#BBFF1A]">하나의 워크플로우로 해결</span>
            </h3>
            <p className="mt-4 font-brush text-[24px] sm:text-[30px] text-white/90 -rotate-2 inline-block drop-shadow">
              진심으로 쉬워졌네
            </p>
          </div>
        </div>

        {/* Lime Rounded-Square App Icon + Brand/Platform Logo Wall */}
        <div className="max-w-[760px] mx-auto px-5 sm:px-6 pt-10 text-center">
          {/* Acid-Lime App Icon (Replicates nap/nap green squircle) */}
          <div className="w-[76px] h-[76px] sm:w-[88px] sm:h-[88px] rounded-[22px] bg-[#BBFF1A] text-[#111111] mx-auto flex flex-col items-center justify-center font-brand font-black text-[22px] sm:text-[26px] leading-[0.86] tracking-[-0.05em] shadow-[0_14px_40px_rgba(187,255,26,0.3)] select-none">
            <span>av</span>
            <span>ro</span>
          </div>

          <h4 className="mt-7 text-[26px] sm:text-[36px] font-black leading-[1.24] tracking-[-0.04em]">
            이 모든 AI와 수익 채널을
            <br />
            <span className="text-[#BBFF1A]">에이브로 클래스</span>에서 만나요
          </h4>

          {/* Clean 3-Row Brand & Platform Strip (Mirrors YouTube / Google AI Plus / TVING / Naver Pay strip) */}
          <div className="mt-10 sm:mt-12 space-y-5 sm:space-y-6">
            {/* Row 1: Core AI Engines */}
            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[16px] sm:text-[19px] font-black tracking-tight text-white">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10A37F]" aria-hidden="true" />
                ChatGPT
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-[#60A5FA]" aria-hidden="true">✦</span>
                Google Gemini
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-[#F59E0B]" aria-hidden="true">✳</span>
                Claude
              </span>
            </div>

            {/* Row 2: Monetization Platforms */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[15px] sm:text-[17px] font-extrabold text-white/85">
              <span>
                <span className="text-[#03C75A] font-black mr-1">N</span>스마트스토어
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="text-[#FF0000]">▶</span> YouTube Shorts
              </span>
              <span>Google AdSense</span>
              <span className="tracking-tight font-black">coupang</span>
            </div>

            {/* Row 3: Creator & Automation Tools */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[14px] sm:text-[16px] font-bold text-white/70">
              <span>CapCut</span>
              <span>Midjourney</span>
              <span>Notion</span>
              <span>WordPress</span>
              <span>···</span>
            </div>
          </div>

          <p className="mt-12 text-[14px] sm:text-[16px] text-[#D4D4D8] font-medium leading-relaxed">
            왕초보 신규 기수는 <span className="text-[#BBFF1A] font-extrabold">매주 월요일</span>
            <br />
            1:1 원격 온보딩과 함께 바로 시작할 수 있어요
          </p>
        </div>
      </section>
    </div>
  );
}
