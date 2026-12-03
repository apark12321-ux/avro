import { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import sellerImg from '../assets/images/course_online_seller_1796300018118.jpg';
import youtubeImg from '../assets/images/course_youtube_creator_1796300018667.jpg';
import blogImg from '../assets/images/course_blog_adsense_1796300019245.jpg';
import heroMasterImg from '../assets/images/hero_ai_masterclass_1796300015508.jpg';

export type TrackCategory = 'all' | 'seller' | 'youtube' | 'blog' | 'ebook';
type TabMode = 'recommended' | 'onboarding';

interface CourseItem {
  id: string;
  tab: TabMode;
  category: Exclude<TrackCategory, 'all'>;
  categoryLabel: string;
  level: string;
  title: string;
  bannerTop: string;
  bannerMain: string;
  bannerSub: string;
  gradient: string;
  accentText: string;
  modalTrack: string;
  keywords: string;
}

const COURSES: CourseItem[] = [
  // Tab 1: AI 수익화 추천 강좌 (4 primary items matching ebsai.co.kr 4-column grid)
  {
    id: 'rec-1',
    tab: 'recommended',
    category: 'seller',
    categoryLabel: '온라인 셀러',
    level: '왕초보',
    title: '[왕초보] 난생처음 AI 스마트스토어 상세페이지 입문',
    bannerTop: '난생처음 온라인 셀러',
    bannerMain: 'AI 상세페이지',
    bannerSub: '초급 · 10분 완성',
    gradient: 'from-[#FFE4EC] via-[#FFF1F5] to-[#E0F2FE]',
    accentText: 'text-[#E11D48]',
    modalTrack: '온라인 셀러 (스마트스토어·쿠팡)',
    keywords: '온라인 셀러 스마트스토어 쿠팡 상세페이지 상품 소싱 왕초보',
  },
  {
    id: 'rec-2',
    tab: 'recommended',
    category: 'youtube',
    categoryLabel: '유튜브 · 쇼츠',
    level: '초급',
    title: '[초급] 얼굴 없는 AI 유튜브 쇼츠 마스터 클래스',
    bannerTop: '크리에이터 입문을 위한',
    bannerMain: 'AI 쇼츠 클래스',
    bannerSub: '대본 · 보이스 · 편집',
    gradient: 'from-[#0B1221] via-[#131C33] to-[#1E293B]',
    accentText: 'text-[#38BDF8]',
    modalTrack: '유튜브 · 쇼츠 크리에이터',
    keywords: '유튜브 쇼츠 크리에이터 영상 대본 편집 수익화',
  },
  {
    id: 'rec-3',
    tab: 'recommended',
    category: 'blog',
    categoryLabel: '블로그 애드센스',
    level: '입문',
    title: '[입문] 검색 상위 노출 블로그 애드센스 수익화 완성',
    bannerTop: 'AI 글쓰기 자동화',
    bannerMain: '애드센스 SEO',
    bannerSub: '승인 · 키워드 설계',
    gradient: 'from-[#EDE9FE] via-[#F3E8FF] to-[#E0E7FF]',
    accentText: 'text-[#6D28D9]',
    modalTrack: '블로그 애드센스 · SEO 수익화',
    keywords: '블로그 애드센스 티스토리 워드프레스 SEO 키워드 글쓰기',
  },
  {
    id: 'rec-4',
    tab: 'recommended',
    category: 'ebook',
    categoryLabel: '디지털 상품',
    level: '초급',
    title: '[초급] AI 전자책·노션 템플릿 진짜 이게 되네',
    bannerTop: '하루 1시간 N잡',
    bannerMain: 'AI 전자책 판매',
    bannerSub: '기획 · 출간 · 자동판매',
    gradient: 'from-[#0C2D57] via-[#0E4A8A] to-[#0284C7]',
    accentText: 'text-[#FDE047]',
    modalTrack: '전자책 · 디지털 상품 판매',
    keywords: '전자책 노션 템플릿 디지털 상품 크몽 부업 N잡',
  },

  // Tab 2: 1:1 온보딩 과정
  {
    id: 'onb-1',
    tab: 'onboarding',
    category: 'seller',
    categoryLabel: '1:1 온보딩',
    level: '밀착 코칭',
    title: '[온보딩] 사업자·스마트스토어 개설부터 첫 상품 등록까지',
    bannerTop: '1:1 초기 세팅 전담',
    bannerMain: '셀러 온보딩',
    bannerSub: '계정 · 키워드 · 1호 등록',
    gradient: 'from-[#FEF3C7] via-[#FFFBEB] to-[#DBEAFE]',
    accentText: 'text-[#B45309]',
    modalTrack: '온라인 셀러 (스마트스토어·쿠팡)',
    keywords: '온보딩 셀러 스마트스토어 사업자 등록 첫 판매',
  },
  {
    id: 'onb-2',
    tab: 'onboarding',
    category: 'youtube',
    categoryLabel: '1:1 온보딩',
    level: '밀착 코칭',
    title: '[온보딩] AI 유튜브 채널 브랜딩·첫 영상 3편 발행 코스',
    bannerTop: '채널 세팅 밀착 지원',
    bannerMain: '유튜브 온보딩',
    bannerSub: '주제 선정 · 템플릿 구축',
    gradient: 'from-[#18181B] via-[#27272A] to-[#3F3F46]',
    accentText: 'text-[#F87171]',
    modalTrack: '유튜브 · 쇼츠 크리에이터',
    keywords: '온보딩 유튜브 채널 브랜딩 첫 영상 쇼츠',
  },
  {
    id: 'onb-3',
    tab: 'onboarding',
    category: 'blog',
    categoryLabel: '1:1 온보딩',
    level: '밀착 코칭',
    title: '[온보딩] 티스토리·워드프레스 SEO 및 애드센스 승인 세팅',
    bannerTop: '검색엔진 최적화',
    bannerMain: '블로그 온보딩',
    bannerSub: '도메인 · 서치콘솔 · 승인',
    gradient: 'from-[#ECFDF5] via-[#F0FDF4] to-[#E0F2FE]',
    accentText: 'text-[#047857]',
    modalTrack: '블로그 애드센스 · SEO 수익화',
    keywords: '온보딩 블로그 애드센스 서치콘솔 SEO 승인',
  },
  {
    id: 'onb-4',
    tab: 'onboarding',
    category: 'ebook',
    categoryLabel: '1:1 온보딩',
    level: '맞춤 진단',
    title: '[온보딩] 왕초보 맞춤 수익 트랙 설계 및 AI 도구 세팅',
    bannerTop: '완전 초보 전용',
    bannerMain: 'AI 툴 온보딩',
    bannerSub: 'ChatGPT · Gemini · Claude',
    gradient: 'from-[#1E1B4B] via-[#312E81] to-[#4338CA]',
    accentText: 'text-[#A5F3FC]',
    modalTrack: '아직 미정 (맞춤 트랙 추천 희망)',
    keywords: '온보딩 왕초보 ChatGPT Gemini Claude 초기 세팅',
  },
];

const SPECIAL_SERIES = [
  {
    id: 'series-seller',
    kicker: 'AI 커머스 석학특강',
    overlayTitle: '온라인 셀러 비전',
    title: '온라인 셀러 비전',
    image: sellerImg,
    track: '온라인 셀러 (스마트스토어·쿠팡)',
    accentColor: 'text-[#C4B5FD]',
  },
  {
    id: 'series-youtube',
    kicker: 'CREATOR SERIES',
    overlayTitle: 'AI 유튜브 사피엔스',
    title: 'AI 유튜브 크리에이터',
    image: youtubeImg,
    track: '유튜브 · 쇼츠 크리에이터',
    accentColor: 'text-[#E2E8F0]',
  },
  {
    id: 'series-blog',
    kicker: '도전! 애드센스 완결',
    overlayTitle: '도전! SEO 수익 해결단',
    title: '도전! SEO 수익 해결단',
    image: blogImg,
    track: '블로그 애드센스 · SEO 수익화',
    accentColor: 'text-[#FDE047]',
  },
];

interface TrackCurriculumProps {
  selectedTrack: TrackCategory;
  searchQuery: string;
  onSelectTrack: (track: TrackCategory) => void;
  onClearSearch: () => void;
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
}

const TRACK_LABELS: Record<TrackCategory, string> = {
  all: '전체 트랙',
  seller: '온라인 셀러',
  youtube: '유튜브 · 쇼츠',
  blog: '블로그 애드센스',
  ebook: '전자책 · N잡 입문',
};

export default function TrackCurriculum({
  selectedTrack,
  searchQuery,
  onSelectTrack,
  onClearSearch,
  onOpenModal,
}: TrackCurriculumProps) {
  const [activeTab, setActiveTab] = useState<TabMode>('recommended');
  const [showAllSpecial, setShowAllSpecial] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCourses = COURSES.filter((course) => {
    const matchesTab = normalizedQuery ? true : course.tab === activeTab;
    const matchesTrack = selectedTrack === 'all' ? true : course.category === selectedTrack;
    const matchesSearch = normalizedQuery
      ? course.title.toLowerCase().includes(normalizedQuery) ||
        course.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        course.keywords.toLowerCase().includes(normalizedQuery)
      : true;
    return matchesTab && matchesTrack && matchesSearch;
  });

  const displayCourses = filteredCourses.length > 0 ? filteredCourses : [];

  return (
    <div id="curriculum" className="bg-white scroll-mt-24">
      {/* Section 1: Recommended Courses (Exact ebsai.co.kr Centered Dark Toggle + 4-Col Grid) */}
      <section className="max-w-[1060px] mx-auto px-4 sm:px-6 pt-12 pb-14">
        {/* Centered Segmented Dark Pill Toggle */}
        <div className="flex flex-col items-center mb-8">
          <div
            role="tablist"
            aria-label="강좌 유형 선택"
            className="inline-flex items-center p-1 rounded-full bg-[#F1F3F5]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'recommended'}
              onClick={() => setActiveTab('recommended')}
              className={`px-6 py-2 rounded-full text-[13px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'recommended'
                  ? 'bg-[#333333] text-white shadow-xs'
                  : 'text-[#555555] hover:text-[#111111]'
              }`}
            >
              AI 수익화 추천 강좌
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'onboarding'}
              onClick={() => setActiveTab('onboarding')}
              className={`px-6 py-2 rounded-full text-[13px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'onboarding'
                  ? 'bg-[#333333] text-white shadow-xs'
                  : 'text-[#555555] hover:text-[#111111]'
              }`}
            >
              1:1 온보딩 과정
            </button>
          </div>

          {/* Active Track or Search Filter Indicator */}
          {(selectedTrack !== 'all' || normalizedQuery) && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#4B5563]">
              {selectedTrack !== 'all' && (
                <span className="inline-flex items-center gap-1.5 text-[#2C3A8C] font-semibold">
                  선택 트랙: {TRACK_LABELS[selectedTrack]}
                  <button
                    type="button"
                    onClick={() => onSelectTrack('all')}
                    className="text-[#6B7280] hover:text-[#111827] cursor-pointer"
                    aria-label="트랙 필터 해제"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              {normalizedQuery && (
                <span className="inline-flex items-center gap-1.5 text-[#2C3A8C] font-semibold">
                  검색어: &ldquo;{searchQuery}&rdquo; ({displayCourses.length}건)
                  <button
                    type="button"
                    onClick={onClearSearch}
                    className="text-[#6B7280] hover:text-[#111827] cursor-pointer"
                    aria-label="검색어 초기화"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
            </div>
          )}
        </div>

        {/* 4-Column Course Cards Grid */}
        {displayCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {displayCourses.map((course) => {
              const isDarkCard =
                course.gradient.includes('#0B1221') ||
                course.gradient.includes('#0C2D57') ||
                course.gradient.includes('#18181B') ||
                course.gradient.includes('#1E1B4B');

              return (
                <article
                  key={course.id}
                  onClick={() =>
                    onOpenModal({
                      mode: course.tab === 'onboarding' ? 'onboarding' : 'class',
                      track: course.modalTrack,
                    })
                  }
                  className="group cursor-pointer flex flex-col"
                >
                  {/* Graphic Thumbnail matching ebsai.co.kr colorful course thumbnails */}
                  <div
                    className={`relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-gradient-to-br ${course.gradient} p-4 flex flex-col justify-between shadow-[0_2px_10px_rgba(15,23,42,0.06)] group-hover:shadow-[0_8px_22px_rgba(15,23,42,0.12)] group-hover:-translate-y-0.5 transition-all`}
                  >
                    <div
                      className={`text-[11px] font-bold tracking-tight ${
                        isDarkCard ? 'text-white/75' : 'text-[#475569]'
                      }`}
                    >
                      {course.bannerTop}
                    </div>
                    <div className="my-auto">
                      <div
                        className={`text-[21px] font-black tracking-tight leading-tight ${course.accentText}`}
                      >
                        {course.bannerMain}
                      </div>
                    </div>
                    <div
                      className={`text-[11px] font-semibold ${
                        isDarkCard ? 'text-white/80' : 'text-[#334155]'
                      }`}
                    >
                      {course.bannerSub}
                    </div>
                  </div>

                  {/* Quiet Unboxed Metadata Line (Zero-Pill discipline) */}
                  <div className="flex items-center gap-1.5 mt-3 text-[11px] font-semibold text-[#64748B]">
                    <span className="text-[#3B5BFF]">{course.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.level}</span>
                  </div>

                  {/* Course Title */}
                  <h3 className="mt-1 text-[14px] font-bold text-[#1A1A1A] leading-snug group-hover:text-[#303E9F] transition-colors line-clamp-2">
                    {course.title}
                  </h3>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="py-12 text-center border border-[#EAECEF] rounded-2xl bg-[#FAFAFB]">
            <p className="text-sm font-semibold text-[#374151] mb-3">
              일치하는 강좌가 없습니다. 다른 키워드나 전체 트랙을 확인해 보세요.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectTrack('all');
                onClearSearch();
              }}
              className="px-4 py-2 rounded-lg bg-[#303E9F] text-white text-xs font-bold cursor-pointer"
            >
              전체 강좌 보기
            </button>
          </div>
        )}
      </section>

      {/* Section 2: Core Special Series ("핵심 특강", matching ebsai.co.kr "교양 강좌") */}
      <section className="max-w-[1060px] mx-auto px-4 sm:px-6 pt-4 pb-16">
        <div className="relative flex items-center justify-center mb-7">
          <h2 className="text-[22px] sm:text-[24px] font-extrabold text-[#1A1A1A] tracking-tight">
            핵심 특강
          </h2>
          <button
            type="button"
            onClick={() => setShowAllSpecial((prev) => !prev)}
            className="absolute right-0 inline-flex items-center gap-0.5 text-xs font-semibold text-[#666666] hover:text-[#111111] transition-colors cursor-pointer"
          >
            <span>{showAllSpecial ? '접기' : '더보기'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SPECIAL_SERIES.map((series) => (
            <article
              key={series.id}
              onClick={() => onOpenModal({ mode: 'class', track: series.track })}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-[#111827] shadow-sm hover:shadow-xl transition-all"
            >
              <img
                src={series.image}
                alt={series.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {/* Measured Contrast Scrim Top & Bottom */}
              <div
                className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/15 to-black/80"
                aria-hidden="true"
              />
              {/* Top Graphic Header inside Square Card (mirrors 넥스트 비전 / SAPIENS / 도전! AI 해결단) */}
              <div className="absolute top-5 inset-x-5 text-center">
                <div className={`text-[11px] font-bold tracking-wide ${series.accentColor}`}>
                  {series.kicker}
                </div>
                <div className="text-[22px] sm:text-[24px] font-black text-white tracking-tight mt-0.5 drop-shadow">
                  {series.overlayTitle}
                </div>
              </div>
              {/* Bottom-left Bold White Title */}
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <h3 className="text-[17px] font-extrabold text-white tracking-tight">
                  {series.title}
                </h3>
                <span className="text-xs font-semibold text-white/85 group-hover:translate-x-0.5 transition-transform">
                  수강 안내 →
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Optional Expanded Special Series Card when clicking 더보기 */}
        {showAllSpecial && (
          <div className="mt-5 rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={heroMasterImg}
                alt="왕초보 AI 수익화 통합 특강"
                referrerPolicy="no-referrer"
                className="w-20 h-14 rounded-lg object-cover shrink-0"
              />
              <div>
                <div className="text-xs font-bold text-[#3B5BFF]">특별 라이브 특강</div>
                <div className="text-sm font-extrabold text-[#111827] mt-0.5">
                  온라인 셀러 · 유튜브 · 애드센스 한눈에 비교하는 왕초보 수익화 로드맵
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenModal({ mode: 'onboarding', track: '아직 미정 (맞춤 트랙 추천 희망)' })
              }
              className="px-4 py-2 rounded-lg bg-[#303E9F] hover:bg-[#253185] text-white text-xs font-bold whitespace-nowrap cursor-pointer shrink-0"
            >
              무료 특강 신청
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
