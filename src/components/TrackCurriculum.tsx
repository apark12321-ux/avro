import { useState } from 'react';
import { ArrowUpRight, BookOpen, ChevronDown } from 'lucide-react';

export type TrackCategory = 'all' | 'seller' | 'youtube' | 'blog' | 'digital';
type LevelFilter = 'all' | 'beginner' | 'setup' | 'scale';

interface CourseItem {
  id: string;
  track: Exclude<TrackCategory, 'all'>;
  trackLabel: string;
  level: Exclude<LevelFilter, 'all'>;
  levelLabel: string;
  duration: string;
  title: string;
  outcome: string;
  modules: string[];
  image: string;
  imageAlt: string;
}

const COURSES: CourseItem[] = [
  {
    id: 'seller-starter',
    track: 'seller',
    trackLabel: '온라인 셀러',
    level: 'beginner',
    levelLabel: '1단계 왕초보 입문',
    duration: '4주 · 실습',
    title: '스마트스토어 · 쿠팡 AI 셀러 기초',
    outcome: '사업자·입점부터 AI 상품 소싱, 첫 주문 발생까지 완성',
    modules: [
      '스마트스토어·쿠팡 입점 및 카테고리 키워드 발굴',
      'AI 활용 팔리는 상세페이지 카피·이미지 구성',
      '첫 상품 10개 등록 및 초기 노출 SEO 세팅',
    ],
    image: '/src/assets/images/course_online_seller_1796300018118.jpg',
    imageAlt: '온라인 셀러 AI 상세페이지 및 스토어 입문 클래스',
  },
  {
    id: 'youtube-starter',
    track: 'youtube',
    trackLabel: '유튜버',
    level: 'beginner',
    levelLabel: '1단계 왕초보 입문',
    duration: '4주 · 실습',
    title: '얼굴 없는 AI 유튜브 · 쇼츠 입문',
    outcome: '채널 개설부터 AI 대본·음성·편집으로 첫 10편 업로드',
    modules: [
      '수익형 주제 선정 및 채널 브랜딩·초기 설정',
      'AI 쇼츠·롱폼 3초 후킹 대본 및 보이스 생성',
      '클릭률 높이는 썸네일 제작과 업로드 루틴 구축',
    ],
    image: '/src/assets/images/course_youtube_creator_1796300018667.jpg',
    imageAlt: '얼굴 없는 AI 유튜브 쇼츠 및 영상 제작 입문 클래스',
  },
  {
    id: 'blog-adsense',
    track: 'blog',
    trackLabel: '블로그 애드센스',
    level: 'beginner',
    levelLabel: '1단계 왕초보 입문',
    duration: '4주 · 실습',
    title: '구글 애드센스 · SEO 수익형 블로그',
    outcome: '도메인·티스토리/워드프레스 세팅부터 애드센스 승인까지',
    modules: [
      '승인 구조에 맞는 블로그 개설 및 서치콘솔 연동',
      '검색 의도 기반 AI SEO 글쓰기 및 저품질 방지 원칙',
      '애드센스 광고 배치 최적화와 고단가 키워드 공략',
    ],
    image: '/src/assets/images/course_blog_adsense_1796300019245.jpg',
    imageAlt: '구글 애드센스 SEO 수익형 블로그 입문 클래스',
  },
  {
    id: 'seller-detail',
    track: 'seller',
    trackLabel: '온라인 셀러',
    level: 'setup',
    levelLabel: '2단계 실전 세팅',
    duration: '3주 · 실습',
    title: '전환율 높이는 AI 상세페이지 · 광고 세팅',
    outcome: '상품별 고객 리뷰 분석과 클릭 전환 상세페이지 템플릿 구축',
    modules: [
      '경쟁 상품 리뷰 데이터 AI 요약 및 소구점 도출',
      '모바일 가독성 기준 상세페이지 블록 설계',
      '네이버 쇼핑 검색 최적화 및 소액 테스트 광고 운영',
    ],
    image: '/src/assets/images/course_online_seller_1796300018118.jpg',
    imageAlt: '온라인 셀러 상세페이지 전환 최적화 실전 클래스',
  },
  {
    id: 'youtube-automation',
    track: 'youtube',
    trackLabel: '유튜버',
    level: 'scale',
    levelLabel: '3단계 수익 자동화',
    duration: '4주 · 프로젝트',
    title: 'AI 영상 제작 파이프라인 · 다채널 확장',
    outcome: '주 3편 이상 안정 발행하는 템플릿과 제휴·광고 수익 다각화',
    modules: [
      '주제 발굴→대본→음성→자막 표준 작업 템플릿',
      '조회수·시청 지속시간 지표 분석 및 리메이크 전략',
      '유튜브 쇼핑·제휴 링크·브랜디드 수익 구조 연결',
    ],
    image: '/src/assets/images/course_youtube_creator_1796300018667.jpg',
    imageAlt: 'AI 유튜브 다채널 확장 및 수익 자동화 클래스',
  },
  {
    id: 'digital-ebook',
    track: 'digital',
    trackLabel: '전자책 · 디지털 상품',
    level: 'setup',
    levelLabel: '2단계 실전 세팅',
    duration: '3주 · 프로젝트',
    title: 'AI 전자책 · 노션 템플릿 판매 마스터',
    outcome: '내 경험·지식을 디지털 상품으로 제작해 크몽·스토어 자동 판매',
    modules: [
      '수요 검증된 전자책·템플릿 주제 기획 및 목차 설계',
      'AI 보조 초안 작성과 출판급 PDF 레이아웃 편집',
      '상세페이지·블로그·유튜브 유입 깔때기 연결',
    ],
    image: '/src/assets/images/hero_ai_masterclass_1796300015508.jpg',
    imageAlt: 'AI 전자책 및 디지털 상품 제작 판매 마스터 클래스',
  },
];

const TRACK_TABS: Array<{ key: TrackCategory; label: string }> = [
  { key: 'all', label: '전체 트랙' },
  { key: 'seller', label: '온라인 셀러' },
  { key: 'youtube', label: '유튜버' },
  { key: 'blog', label: '블로그 애드센스' },
  { key: 'digital', label: '전자책 · 디지털' },
];

const LEVEL_FILTERS: Array<{ key: LevelFilter; label: string }> = [
  { key: 'all', label: '전체 단계' },
  { key: 'beginner', label: '1단계 왕초보 입문' },
  { key: 'setup', label: '2단계 실전 세팅' },
  { key: 'scale', label: '3단계 수익 자동화' },
];

interface TrackCurriculumProps {
  selectedTrack: TrackCategory;
  onSelectTrack: (track: TrackCategory) => void;
  onOpenModal: (options?: { mode?: 'onboarding' | 'class'; track?: string }) => void;
}

export default function TrackCurriculum({
  selectedTrack,
  onSelectTrack,
  onOpenModal,
}: TrackCurriculumProps) {
  const [selectedLevel, setSelectedLevel] = useState<LevelFilter>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredCourses = COURSES.filter((c) => {
    const matchTrack = selectedTrack === 'all' || c.track === selectedTrack;
    const matchLevel = selectedLevel === 'all' || c.level === selectedLevel;
    return matchTrack && matchLevel;
  });

  return (
    <section id="tracks" className="py-18 md:py-24 bg-white border-t border-slate-200">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="text-xs font-bold text-[#0052CC] mb-2">Master Class</div>
            <h2 className="text-2xl sm:text-3xl md:text-[2.15rem] font-extrabold tracking-tight text-slate-900 leading-tight">
              수익화 마스터 클래스
            </h2>
          </div>

          {/* Track Segmented Tabs (ebsai.co.kr group selector pattern) */}
          <div
            role="tablist"
            aria-label="수익화 트랙 필터"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F4F7FB] rounded-xl border border-slate-200 self-start lg:self-auto"
          >
            {TRACK_TABS.map((tab) => {
              const isSelected = selectedTrack === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectTrack(tab.key)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#0052CC] text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Difficulty Sub-Filter Row (3-level progression like ebsai.co.kr) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-2">
            {LEVEL_FILTERS.map((lvl) => {
              const isActive = selectedLevel === lvl.key;
              return (
                <button
                  key={lvl.key}
                  type="button"
                  onClick={() => setSelectedLevel(lvl.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
                  }`}
                >
                  {lvl.label}
                </button>
              );
            })}
          </div>

          <div className="text-xs text-slate-500 font-mono tabular-nums">
            총 <span className="font-bold text-slate-900">{filteredCourses.length}</span>개 과정
          </div>
        </div>

        {/* Course Cards Grid */}
        {filteredCourses.length === 0 ? (
          <div className="py-14 text-center bg-[#F4F7FB] rounded-2xl border border-slate-200">
            <p className="text-sm font-semibold text-slate-700 mb-3">
              선택한 조건의 과정이 없습니다.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectTrack('all');
                setSelectedLevel('all');
              }}
              className="px-4 py-2 rounded-lg bg-[#0052CC] text-white text-xs font-semibold cursor-pointer"
            >
              전체 과정 보기
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const isExpanded = expandedId === course.id;
              const isImgFailed = failedImages[course.id];

              return (
                <article
                  key={course.id}
                  className="bg-white border border-slate-200 hover:border-[#0052CC]/40 rounded-2xl overflow-hidden flex flex-col justify-between transition-colors"
                >
                  <div>
                    {/* 4:3 Editorial Thumbnail */}
                    <div className="aspect-[4/3] w-full bg-slate-100 border-b border-slate-200 overflow-hidden">
                      {!isImgFailed ? (
                        <img
                          src={course.image}
                          alt={course.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [course.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-slate-400">
                          <BookOpen className="w-8 h-8 mb-2 text-slate-300" />
                          <span className="text-xs font-medium text-slate-500">
                            {course.trackLabel}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Clean Unboxed Metadata + Title */}
                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-2.5">
                        <span className="font-semibold text-[#0052CC]">{course.trackLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{course.levelLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{course.duration}</span>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 tracking-tight leading-snug mb-2">
                        {course.title}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed">
                        {course.outcome}
                      </p>

                      {/* Expandable Syllabus */}
                      {isExpanded && (
                        <ol className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-700">
                          {course.modules.map((mod, idx) => (
                            <li key={idx} className="flex items-start gap-2 leading-relaxed">
                              <span className="font-mono tabular-nums font-bold text-[#0052CC] shrink-0">
                                0{idx + 1}
                              </span>
                              <span>{mod}</span>
                            </li>
                          ))}
                        </ol>
                      )}
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="px-6 py-4 bg-[#F8FAFC] border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : course.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>{isExpanded ? '커리큘럼 닫기' : '커리큘럼 보기'}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenModal({ mode: 'class', track: `${course.trackLabel} — ${course.title}` })
                      }
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0052CC] hover:text-[#003F9E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>수강 · 상담 신청</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
