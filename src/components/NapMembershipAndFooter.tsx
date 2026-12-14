import { useState } from 'react';
import { ChevronDown, ShoppingBag, Play, Sparkles } from 'lucide-react';
import membershipImg from '../assets/images/napnap_membership_chair_1796389098390.jpg';
import subwayPortraitImg from '../assets/images/napnap_pillar2_subway_1796389100181.jpg';
import { type CountdownState } from '../hooks/useCountdown';

interface NapMembershipAndFooterProps {
  countdown: CountdownState;
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
  onOpenTerms: () => void;
  onOpenPrivacy: () => void;
}

const WEEKLY_TIERS = [
  { step: '1주차', label: '계정·AI 도구', highlight: '100% 세팅' },
  { step: '2~3주차', label: '첫 상품·영상·글', highlight: '10개 발행' },
  { step: '4주차~', label: '검색 최적화', highlight: '수익 구조 완성' },
];

const TRACK_TILES = [
  {
    id: 'seller',
    name: '온라인 셀러',
    sub: '스마트스토어·쿠팡',
    track: '온라인 셀러 (스마트스토어·쿠팡)',
    bg: 'bg-[#121214]',
    iconBg: 'bg-[#FF1F4B]',
    icon: ShoppingBag,
    iconColor: 'text-white',
  },
  {
    id: 'blog',
    name: '애드센스 SEO',
    sub: '블로그 달러 수익',
    track: '블로그 애드센스 · SEO 수익화',
    bg: 'bg-white',
    iconBg: 'bg-gradient-to-br from-[#4285F4] via-[#8B5CF6] to-[#10B981]',
    icon: Sparkles,
    iconColor: 'text-white',
  },
  {
    id: 'youtube',
    name: '유튜브 · 쇼츠',
    sub: '얼굴 없는 채널',
    track: '유튜브 · 쇼츠 크리에이터',
    bg: 'bg-white',
    iconBg: 'bg-[#FF0000]',
    icon: Play,
    iconColor: 'text-white fill-white',
  },
];

const PRE_CHECK_ITEMS = [
  {
    q: '컴퓨터나 AI를 한 번도 안 써본 완전 왕초보도 따라갈 수 있나요?',
    a: '네. 1주차 1:1 원격 온보딩에서 ChatGPT·Gemini·스토어·유튜브·블로그 계정 생성부터 화면 공유로 함께 세팅하므로, 타자 입력과 클릭만 가능하시면 누구나 시작할 수 있습니다.',
  },
  {
    q: '사전 신청 시 제공되는 무료 1:1 온보딩과 프롬프트 100선은 어떻게 받나요?',
    a: '사전 신청서를 남겨주시면 담당 매니저가 24시간 내로 연락드려 성향 진단 일정을 조율하고, 진단 완료 즉시 선택 트랙에 맞는 실전 AI 프롬프트 100선 PDF를 이메일로 발송해 드립니다.',
  },
  {
    q: '직장인이라 평일 낮에는 시간이 없는데 수강이 가능한가요?',
    a: '모든 마스터 클래스 핵심 강의는 짧은 실습 클립으로 제공되며, 1:1 온보딩 세션도 평일 저녁(19:00~22:00) 및 주말 시간대로 유연하게 예약할 수 있습니다.',
  },
];

export default function NapMembershipAndFooter({
  countdown,
  onOpenModal,
  onOpenTerms,
  onOpenPrivacy,
}: NapMembershipAndFooterProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="w-full">
      {/* 1. White Transition Bridge ("그리고 온보딩이 없으면 클래스가 아니니까!") */}
      <section className="w-full bg-white py-24 sm:py-32 px-5 text-center">
        <div className="max-w-[720px] mx-auto">
          <p className="text-[24px] sm:text-[34px] font-medium text-[#52525B] mb-2">
            그리고
          </p>
          <h2 className="text-[34px] sm:text-[50px] lg:text-[56px] font-black text-[#111111] leading-[1.2] tracking-[-0.04em] text-balance">
            끝까지 챙겨주지 않으면
            <br />
            <span className="lime-highlight">온보딩이 아니니까!</span>
          </h2>
        </div>
      </section>

      {/* 2. Dark Membership Benefits Section (#0A0A0A) */}
      <section id="membership" className="w-full bg-[#0A0A0A] text-white scroll-mt-16 pb-20 sm:pb-28">
        {/* Top Full-Bleed Beanbag Photo Stage */}
        <div className="relative w-full min-h-[500px] sm:min-h-[600px] flex flex-col justify-between overflow-hidden">
          <img
            src={membershipImg}
            alt="라임 빈백 체어에 기대어 스마트폰을 보며 활짝 웃는 수강생"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/35 to-[#0A0A0A]"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-[1040px] mx-auto px-5 sm:px-8 pt-16 sm:pt-24">
            <p className="text-[#BBFF1A] text-[15px] sm:text-[18px] font-extrabold mb-2">
              에이브로 플랜 신청만 하면
            </p>
            <h3 className="text-[36px] sm:text-[54px] lg:text-[60px] font-black leading-[1.15] tracking-[-0.04em]">
              알아서 챙겨주는
              <br />
              <span className="text-[#BBFF1A]">에이브로 멤버스 혜택</span>
            </h3>
          </div>
        </div>

        {/* Perk Block A: Weekly Milestones */}
        <div className="max-w-[600px] mx-auto px-5 sm:px-6 pt-8 text-center">
          <span className="inline-block bg-[#BBFF1A] text-[#111111] px-4 py-1.5 rounded-md text-[13px] sm:text-[14px] font-black tracking-tight">
            에이브로 멤버스 · 1:1 밀착 혜택
          </span>

          <h4 className="mt-5 text-[28px] sm:text-[38px] font-black tracking-[-0.04em] leading-tight">
            주차별로 알아서 쌓이는 <span className="text-[#BBFF1A]">실전 자산</span>
          </h4>

          {/* 3 Stacked Tier Rows (Matches 1~5회차 / 6~11회차 / 12회차~) */}
          <div className="mt-9 divide-y divide-white/12 border-t border-b border-white/12">
            {WEEKLY_TIERS.map((item) => (
              <div
                key={item.step}
                className="py-4 sm:py-5 flex items-center justify-center gap-4 sm:gap-6"
              >
                <span className="min-w-[82px] px-3 py-1 rounded-full bg-white text-[#111111] text-[13px] font-black tabular-nums">
                  {item.step}
                </span>
                <div className="text-[18px] sm:text-[22px] font-bold text-white flex items-baseline gap-2">
                  <span className="text-[15px] sm:text-[18px] text-white/80 font-semibold">
                    {item.label}
                  </span>
                  <span className="font-black text-[#BBFF1A] tabular-nums">
                    {item.highlight}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* White Example Testimonial Card */}
          <div className="mt-8 rounded-2xl bg-white text-[#111111] pl-6 pr-3 py-4 sm:pl-7 sm:pr-4 sm:py-5 flex items-center justify-between gap-4 text-left shadow-2xl">
            <p className="text-[14px] sm:text-[17px] font-extrabold leading-[1.45] tracking-[-0.03em]">
              4주 온보딩 코스를 완주한 박에이브로 님은
              <br />
              <span className="underline decoration-[#BBFF1A] decoration-4 underline-offset-4">
                자동 수익 채널 3개
              </span>
              를 직접 운영하고 있어요
            </p>
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden shrink-0 bg-[#F4F5F7]">
              <img
                src={subwayPortraitImg}
                alt="4주 온보딩 완주 사례"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <p className="mt-4 text-[11px] sm:text-[12px] text-[#71717A]">
            신청 즉시 1주차 계정·AI 도구 원격 세팅 일정이 배정됩니다. (4주 커리큘럼 기준)
          </p>

          {/* Giant Acid-Lime Plus Divider */}
          <div
            className="my-12 sm:my-14 text-[#BBFF1A] text-[54px] sm:text-[64px] font-black leading-none select-none"
            aria-hidden="true"
          >
            +
          </div>

          {/* Perk Block B: Choose Your Track Free */}
          <span className="inline-block bg-[#BBFF1A] text-[#111111] px-4 py-1.5 rounded-md text-[13px] sm:text-[14px] font-black tracking-tight">
            에이브로 멤버스 · 맞춤 트랙 특전
          </span>

          <h4 className="mt-5 text-[28px] sm:text-[38px] font-black tracking-[-0.04em] leading-tight">
            원하는 트랙을 골라서 시작해요
          </h4>

          {/* Speech Bubble ("이 중에 하나 무료 진단!") */}
          <div className="mt-7 mb-6 flex justify-center">
            <div className="relative inline-block bg-[#3F3F46] text-white px-5 py-2 rounded-full text-[13px] font-bold">
              이 중에 하나 무료 진단!
              <span
                className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-3 h-3 bg-[#3F3F46] rotate-45"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* 3 Large Rounded-Square App Tiles (Click opens pre-filled Modal) */}
          <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-[460px] mx-auto">
            {TRACK_TILES.map((tile) => {
              const Icon = tile.icon;
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => onOpenModal({ mode: 'onboarding', track: tile.track })}
                  className="group flex flex-col items-center cursor-pointer"
                >
                  <div
                    className={`w-full aspect-square rounded-[24px] sm:rounded-[28px] ${tile.bg} flex items-center justify-center shadow-lg group-hover:-translate-y-1 transition-transform border border-white/10`}
                  >
                    <div
                      className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl ${tile.iconBg} flex items-center justify-center shadow-sm`}
                    >
                      <Icon className={`w-6 h-6 sm:w-8 sm:h-8 ${tile.iconColor}`} />
                    </div>
                  </div>
                  <span className="mt-2.5 text-[13px] sm:text-[15px] font-extrabold text-white group-hover:text-[#BBFF1A] transition-colors">
                    {tile.name}
                  </span>
                  <span className="text-[11px] text-[#A1A1AA] mt-0.5">{tile.sub}</span>
                </button>
              );
            })}
          </div>

          <ul className="mt-8 text-left text-[11px] sm:text-[12px] text-[#71717A] space-y-1.5 max-w-[440px] mx-auto">
            <li>· 온라인 셀러, 유튜브·쇼츠, 블로그 애드센스 중 1개 핵심 트랙을 무료 진단해 드립니다.</li>
            <li>· 1:1 온보딩은 사전 신청 순서대로 일정이 확정되며, 4주 사후 피드백이 포함됩니다.</li>
            <li>· 상세 커리큘럼 및 일정은 하단 &lsquo;신청 전 확인해 주세요&rsquo;를 참고해 주세요.</li>
          </ul>
        </div>
      </section>

      {/* 3. Tilted Lime Sticker TIP Section (Off-White #F4F5F7) */}
      <section className="w-full bg-[#F4F5F7] py-20 sm:py-24 px-5 text-center">
        <div className="max-w-[640px] mx-auto">
          <div className="inline-block bg-[#BBFF1A] text-[#111111] px-5 py-1.5 text-[15px] sm:text-[17px] font-black -rotate-2 shadow-xs mb-5">
            놓치면 아까운 TIP
          </div>
          <p className="text-[16px] sm:text-[20px] font-bold text-[#3F3F46] mb-2">
            동반 신청 혜택? 에이브로도 당연히 있죠
          </p>
          <h3 className="text-[28px] sm:text-[42px] font-black text-[#111111] leading-[1.24] tracking-[-0.04em]">
            지인·가족과 함께 신청하면
            <br />
            전원 <span className="text-[#5A9E00]">1:1 추가 점검 2회</span> 더 받아요
          </h3>
          <p className="mt-4 text-[12px] text-[#71717A]">
            동반 신청 혜택에 대한 자세한 내용은 상담 접수 시 메모란에 남겨주시면 자동 적용됩니다.
          </p>
        </div>
      </section>

      {/* 4. Final Conversion Section (Crisp White + Live Countdown + Big Acid-Lime CTA) */}
      <section id="final-cta" className="w-full bg-white py-24 sm:py-32 px-5 text-center">
        <div className="max-w-[600px] mx-auto">
          <p className="text-[22px] sm:text-[30px] font-medium text-[#52525B] mb-2">
            마지막으로
          </p>
          <h2 className="text-[34px] sm:text-[50px] font-black text-[#111111] leading-[1.22] tracking-[-0.04em] text-balance">
            지금 에이브로에
            <br />
            <span className="lime-highlight">신청해야 할 이유!</span>
          </h2>

          {/* Countdown Tooltip + Full-Width Acid-Lime Pill CTA */}
          <div className="mt-10 flex flex-col items-center">
            <div className="relative bg-[#18181B] text-white px-4 py-1.5 rounded-lg text-[12px] sm:text-[13px] font-bold mb-3 shadow-md">
              <span className="text-[#BBFF1A] tabular-nums">{countdown.formatted}</span>
              <span
                className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-3 h-3 bg-[#18181B] rotate-45"
                aria-hidden="true"
              />
            </div>

            <button
              type="button"
              onClick={() => onOpenModal({ mode: 'onboarding' })}
              className="w-full max-w-[440px] py-4 sm:py-5 rounded-full bg-[#BBFF1A] hover:bg-[#AEF212] text-[#111111] text-[17px] sm:text-[19px] font-black transition-transform hover:scale-[1.01] shadow-[0_12px_32px_rgba(187,255,26,0.35)] cursor-pointer"
            >
              에이브로 사전 신청하기
            </button>

            <p className="mt-4 text-[13px] sm:text-[14px] font-bold text-[#52525B]">
              선착순 기수 마감 전, 1:1 무료 온보딩 + AI 프롬프트 100선 증정
            </p>
          </div>
        </div>
      </section>

      {/* 5. Collapsible Pre-Registration Notice ("신청 전 확인해 주세요") & Minimal Footer */}
      <footer className="w-full bg-[#F4F5F7] border-t border-black/8 pb-28 sm:pb-32">
        <div className="max-w-[780px] mx-auto px-5 sm:px-6 py-12 sm:py-16">
          <h3 className="text-[16px] sm:text-[18px] font-black text-[#111111] mb-4">
            신청 전 확인해 주세요
          </h3>
          <div className="divide-y divide-black/8 border-t border-b border-black/10">
            {PRE_CHECK_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[14px] sm:text-[15px] font-bold text-[#1A1A1A]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#52525B] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-[13px] sm:text-[14px] text-[#52525B] leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quiet Corporate Footer Metadata */}
          <div className="pt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6 text-[12px] text-[#71717A] leading-relaxed">
            <div className="space-y-1">
              <div className="font-brand text-[22px] font-black tracking-[-0.04em] text-[#111111] mb-2">
                avro
              </div>
              <p>주식회사 에이브로 (AVRO Inc.) · 대표이사: 박예준</p>
              <p>
                사업자등록번호: <span className="tabular-nums">205-87-00590</span> · 인천광역시 서구 청라에메랄드로 99
              </p>
              <p>
                문의:{' '}
                <a href="mailto:ceo@avro.co.kr" className="underline underline-offset-2 hover:text-[#111111]">
                  ceo@avro.co.kr
                </a>
              </p>
              <p className="pt-2 text-[11px] text-[#A1A1AA]">
                Copyright © AVRO Inc. All Rights Reserved.
              </p>
            </div>

            <div className="flex items-center gap-4 text-[12px] font-bold text-[#3F3F46] shrink-0">
              <button
                type="button"
                onClick={onOpenTerms}
                className="hover:text-[#111111] cursor-pointer"
              >
                이용약관
              </button>
              <span aria-hidden="true" className="text-[#D4D4D8]">|</span>
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="hover:text-[#111111] cursor-pointer"
              >
                개인정보처리방침
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
