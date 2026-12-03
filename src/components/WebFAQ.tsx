import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function WebFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: '컴퓨터나 AI를 한 번도 안 다뤄본 왕초보도 따라갈 수 있나요?',
      a: '네. ChatGPT·Gemini 가입부터 계정 개설, 스토어·블로그·유튜브 기본 설정까지 1:1 화면 공유로 천천히 함께 진행합니다.',
    },
    {
      q: '온라인 셀러·유튜브·블로그 중 무엇을 시작할지 아직 못 정했습니다.',
      a: '상단 30초 트랙 진단과 무료 온보딩 상담을 통해 하루 투자 시간과 성향에 가장 빠른 첫 수익 트랙을 함께 선정해 드립니다.',
    },
    {
      q: '유료 AI 구독이나 비싼 촬영 장비가 꼭 필요한가요?',
      a: '아니요. 무료 AI 도구와 보유 중인 PC·스마트폰만으로 시작할 수 있도록 세팅하며, 수익이 발생한 뒤 필요한 도구만 선택 확장합니다.',
    },
    {
      q: '블로그 애드센스 승인이나 스마트스토어 첫 등록까지 도와주나요?',
      a: '네. 이론 강의로 끝나지 않고 애드센스 승인용 SEO 구조 세팅, 첫 상세페이지 등록, 첫 쇼츠 업로드까지 결과물을 함께 완성합니다.',
    },
    {
      q: '직장인·주부·시니어도 저녁이나 주말에 수강할 수 있나요?',
      a: '네. 녹화 복습 자료와 함께 평일 저녁·주말 1:1 온보딩 일정을 유연하게 조율해 드립니다.',
    },
  ];

  return (
    <section id="faq" className="py-18 md:py-24 bg-white border-t border-slate-200">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="text-xs font-bold text-[#0052CC] mb-2">FAQ</div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight mb-3">
              자주 묻는 질문
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              왕초보 마스터 클래스 및 1:1 온보딩 안내
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 hover:text-[#0052CC] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-900">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0052CC]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="pb-5 text-sm text-slate-600 leading-relaxed pr-8">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
