import { ChevronRight } from 'lucide-react';

interface WorkbookItem {
  id: string;
  series: string;
  coverTitle: string;
  coverSub: string;
  level: string;
  title: string;
  theme: 'amber' | 'green' | 'plum';
  track: string;
}

const WORKBOOKS: WorkbookItem[] = [
  {
    id: 'wb-1',
    series: 'AVRO AI 역량 교재',
    coverTitle: '난생처음\nAI 수익화',
    coverSub: '왕초보 기초 세팅편',
    level: '초급',
    title: '난생처음 AI 수익화 (초급)',
    theme: 'amber',
    track: '아직 미정 (맞춤 트랙 추천 희망)',
  },
  {
    id: 'wb-2',
    series: 'AVRO AI 역량 교재',
    coverTitle: '난생처음\nAI 수익화',
    coverSub: '실전 파이프라인편',
    level: '중급',
    title: '난생처음 AI 수익화 (중급)',
    theme: 'amber',
    track: '전자책 · 디지털 상품 판매',
  },
  {
    id: 'wb-3',
    series: 'AVRO 커머스 워크북',
    coverTitle: '스마트스토어\nAI 셀러 탐험기',
    coverSub: '소싱 · 상세페이지',
    level: '초급',
    title: '스마트스토어 AI 셀러 탐험기 (초급)',
    theme: 'green',
    track: '온라인 셀러 (스마트스토어·쿠팡)',
  },
  {
    id: 'wb-4',
    series: 'AVRO 커머스 워크북',
    coverTitle: '스마트스토어\nAI 셀러 탐험기',
    coverSub: '광고 · 매출 확장',
    level: '중급',
    title: '스마트스토어 AI 셀러 탐험기 (중급)',
    theme: 'green',
    track: '온라인 셀러 (스마트스토어·쿠팡)',
  },
  {
    id: 'wb-5',
    series: 'AVRO 크리에이터 교재',
    coverTitle: 'AI ON\n유튜브·애드센스',
    coverSub: '채널 · SEO 입문',
    level: '초급',
    title: 'AI ON 유튜브·애드센스 (초급)',
    theme: 'plum',
    track: '유튜브 · 쇼츠 크리에이터',
  },
  {
    id: 'wb-6',
    series: 'AVRO 크리에이터 교재',
    coverTitle: 'AI ON\n유튜브·애드센스',
    coverSub: '수익 자동화 실전',
    level: '중급',
    title: 'AI ON 유튜브·애드센스 (중급)',
    theme: 'plum',
    track: '블로그 애드센스 · SEO 수익화',
  },
];

function BookCover({ item }: { item: WorkbookItem }) {
  if (item.theme === 'amber') {
    return (
      <div className="relative aspect-[3/4] w-full rounded-lg overflow-hidden bg-gradient-to-b from-[#FDE68A] via-[#FDBA74] to-[#FB923C] p-3 flex flex-col justify-between shadow-[0_4px_12px_rgba(15,23,42,0.09)] group-hover:-translate-y-1 transition-transform">
        {/* Book Spine Shading */}
        <div className="absolute inset-y-0 left-0 w-2 bg-black/10" aria-hidden="true" />
        <div className="flex items-center justify-between text-[9px] font-bold text-[#9A3412]">
          <span>AVRO</span>
          <span>{item.series.replace('AVRO ', '')}</span>
        </div>
        <div className="my-auto text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#EA580C]/90 flex flex-col items-center justify-center text-white shadow-inner px-1">
            <span className="text-[11px] font-black leading-tight whitespace-pre-line">
              {item.coverTitle}
            </span>
          </div>
          <div className="mt-2 text-[10px] font-bold text-[#7C2D12]">{item.coverSub}</div>
        </div>
        <div className="flex items-center justify-between text-[9px] font-extrabold text-[#7C2D12]">
          <span>PDF · 워크북</span>
          <span className="px-1.5 py-0.5 rounded bg-white/85 text-[#C2410C]">{item.level}</span>
        </div>
      </div>
    );
  }

  if (item.theme === 'green') {
    return (
      <div className="relative aspect-[3/4] w-full rounded-lg overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#ECFDF5] to-[#6EE7B7] p-3 flex flex-col justify-between shadow-[0_4px_12px_rgba(15,23,42,0.09)] border border-[#E2E8F0] group-hover:-translate-y-1 transition-transform">
        <div className="absolute inset-y-0 left-0 w-2 bg-black/8" aria-hidden="true" />
        <div className="flex items-center justify-between text-[9px] font-bold text-[#065F46]">
          <span>AVRO</span>
          <span>커머스 실전</span>
        </div>
        <div className="my-auto text-center">
          <div className="w-[74px] h-[74px] mx-auto rounded-2xl bg-[#10B981] flex flex-col items-center justify-center text-white shadow-sm px-1.5">
            <span className="text-[11px] font-black leading-tight whitespace-pre-line">
              {item.coverTitle}
            </span>
          </div>
          <div className="mt-2 text-[10px] font-bold text-[#065F46]">{item.coverSub}</div>
        </div>
        <div className="flex items-center justify-between text-[9px] font-extrabold text-[#064E3B]">
          <span>실습 템플릿</span>
          <span className="px-1.5 py-0.5 rounded bg-white/90 text-[#047857]">{item.level}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[3/4] w-full rounded-lg overflow-hidden bg-gradient-to-b from-[#3B2654] via-[#4C2F6F] to-[#26183D] p-3 flex flex-col justify-between shadow-[0_4px_12px_rgba(15,23,42,0.14)] group-hover:-translate-y-1 transition-transform">
      <div className="absolute inset-y-0 left-0 w-2 bg-white/10" aria-hidden="true" />
      <div className="flex items-center justify-between text-[9px] font-bold text-[#DDD6FE]">
        <span>AVRO</span>
        <span>크리에이터</span>
      </div>
      <div className="my-auto text-center">
        <div className="w-[74px] h-[74px] mx-auto rounded-full bg-[#A78BFA]/25 border border-[#C4B5FD]/40 flex flex-col items-center justify-center text-white px-1.5">
          <span className="text-[11px] font-black leading-tight whitespace-pre-line">
            {item.coverTitle}
          </span>
        </div>
        <div className="mt-2 text-[10px] font-semibold text-[#E9D5FF]">{item.coverSub}</div>
      </div>
      <div className="flex items-center justify-between text-[9px] font-extrabold text-[#DDD6FE]">
        <span>프롬프트북</span>
        <span className="px-1.5 py-0.5 rounded bg-[#7C3AED] text-white">{item.level}</span>
      </div>
    </div>
  );
}

interface RecommendedWorkbooksProps {
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
}

export default function RecommendedWorkbooks({ onOpenModal }: RecommendedWorkbooksProps) {
  return (
    <section className="w-full bg-[#F5F6F8] py-14">
      <div className="max-w-[1060px] mx-auto px-4 sm:px-6">
        {/* Centered Heading + Right 더보기 > (Exact ebsai.co.kr "추천 AI 교재") */}
        <div className="relative flex items-center justify-center mb-8">
          <h2 className="text-[22px] sm:text-[24px] font-extrabold text-[#1A1A1A] tracking-tight">
            추천 AI 교재
          </h2>
          <button
            type="button"
            onClick={() => onOpenModal({ mode: 'class' })}
            className="absolute right-0 inline-flex items-center gap-0.5 text-xs font-semibold text-[#666666] hover:text-[#111111] transition-colors cursor-pointer"
          >
            <span>더보기</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 6-Column Book Cover Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {WORKBOOKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                onOpenModal({
                  mode: 'class',
                  track: item.track,
                })
              }
              className="group text-center flex flex-col items-center cursor-pointer"
            >
              <BookCover item={item} />
              <span className="mt-2.5 text-[12px] font-bold text-[#1F2937] leading-snug group-hover:text-[#303E9F] transition-colors">
                {item.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
