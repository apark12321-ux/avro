# CODEX_HANDOFF.md — AI에이브로 (AVRO AI) 개발 인수인계 명세서

> **문서 목적 (Purpose)**: Google AI Studio Build에서 구축·검증 완료된 **AI에이브로(AVRO AI)** 프론트엔드 프로젝트를 OpenAI Codex 환경에서 문맥 손실 없이 이어받아 유지보수·레거시 정리·백엔드/결제/로그인 확장·운영 배포까지 일관되게 진행하기 위한 종합 기술 청사진입니다.
>
> 에이전트 자동 로딩용 핵심 행동 규칙은 루트의 [`AGENTS.md`](./AGENTS.md)에 정의되어 있습니다.

---

## 1. 프로젝트 개요 및 현재 상태 (Executive Snapshot)

| 항목 | 현재 상태 |
| :--- | :--- |
| **서비스명 / 운영사** | **AI에이브로 (AVRO AI)** / 주식회사 에이브로 (`AVRO Inc.`, 대표 박예준, 사업자등록번호 `205-87-00590`) |
| **핵심 도메인** | 온라인 셀러(스마트스토어·쿠팡), 얼굴 없는 유튜브·쇼츠, 블로그 애드센스·SEO, 전자책 등 **왕초보 AI 수익화 기초 마스터 클래스 & 1:1 온보딩 컨설팅** |
| **UI/UX 벤치마크** | `ebsai.co.kr` (AI이솦) 전체 섹션 구조, 색상 리듬, 카드 비율, 우측 세로형 퀵 독, 2단 라이트 푸터 충실 재현 |
| **프론트엔드 스택** | React `19.0.1`, TypeScript `5.8.2`, Vite `6.2.3`, Tailwind CSS `v4.1.14` (`@tailwindcss/vite`), `lucide-react`, `motion` |
| **백엔드 / 데이터 현황** | 현재 순수 프론트엔드 SPA (상담·신청 폼은 `formsubmit.co/ajax/ceo@avro.co.kr` 직접 연동, 실습실은 규칙 기반 프롬프트 생성) |
| **빌드 / 린트 상태** | `npm run lint` (`tsc --noEmit`) 및 `npm run build` (`vite build`) **0 Errors 검증 완료** |

---

## 2. UI 디자인 시스템 및 디자인 토큰 (Design Tokens & Visual Spec)

`ebsai.co.kr`의 친근하고 신뢰감 있는 에듀테크 포털 톤을 유지하면서, AI 수익화 교육 브랜드에 맞게 정교화한 토큰 체계입니다. 후속 UI 수정 시 아래 토큰을 기준으로 일관성을 유지하세요.

### 2.1 Color Palette Tokens

| 용도 (Role) | HEX / Gradient | 적용 위치 |
| :--- | :--- | :--- |
| **Canvas Neutral (60%)** | `#FFFFFF` | 메인 배경, 헤더, 강좌/특강/실습/커뮤니티 섹션 |
| **Secondary Surface** | `#F5F6F8` / `#FAFAFB` / `#F2F3F5` | 추천 AI 교재 밴드(`#F5F6F8`), 2단 푸터(`#F2F3F5` / `#FAFAFB`) |
| **Hero Band Background** | `from-[#D5E3FF] via-[#E1EBFF] to-[#EBF2FF]` | 히어로 전체 배경 밴드 |
| **Primary Brand Indigo** | `#2C3A8C` / `#303E9F` (`hover: #243082`) | 히어로 중앙 스포트라이트 카드, 주요 CTA 버튼, 진단 진행바 |
| **Accent Royal Blue** | `#3B5BFF` / `from-[#4464FF] to-[#2F46CC]` | 카테고리 키커, 이벤트 링크, 우측 세로형 플로팅 퀵 독 |
| **Top Promo Dual Bar** | Left: `#8E7EF7 → #D8CEFF` / Right: `#0C1022` (`#E6FF4B` 텍스트) | 최상단 듀얼 프로모션 띠배너 |
| **Segmented Dark Tab** | Track: `#F1F3F5` / Active: `#333333` (`#FFFFFF` 텍스트) | 추천 강좌 / 1:1 온보딩 과정 중앙 토글 |
| **Primary / Muted Text** | `#1A1A1A` · `#111827` / `#4B5563` · `#6B7280` | 헤딩, 본문, 메타데이터 |
| **Hairline Border** | `#EAECEF` / `#E5E7EB` / `#DCE4F5` | 카드 경계, 리스트 디바이더, 입력창 테두리 |

### 2.2 Typography & Layout Grid

- **Font Stack (`src/index.css`)**:
  - Primary Sans: `Pretendard Variable`, `Pretendard`, sans-serif (`letter-spacing: -0.02em`, `word-break: keep-all`)
  - Serif (보조): `Noto Serif KR`
  - Monospace / Tabular Data: `JetBrains Mono` (`tabular-nums` — 날짜, 사업자번호, 진단 퍼센트 등 숫자 정렬 필수)
- **Container Widths**:
  - Header: `max-w-[1160px]`
  - Hero 5-Card Row: `max-w-[1440px]` (중앙 스포트라이트 `max-w-[610px]`, 좌우 화이트 카드 각 `w-[196px] h-[306px]`)
  - AI Tools Floating Strip: `max-w-[780px]`
  - Standard Content Sections (강좌, 특강, 교재, 공지/배너, 푸터): `max-w-[1060px]`
  - 5-Item Experience Carousel: `max-w-[1180px]`

---

## 3. 활성 컴포넌트 및 상태 아키텍처 명세 (Active Component & State Map)

### 3.1 전역 상태 흐름 (`src/App.tsx`)

```text
App.tsx (State Hub)
 ├─ searchQuery (string) ───────────▶ WebNavbar (검색 입력) & TrackCurriculum (실시간 필터링)
 ├─ selectedTrack (TrackCategory) ──▶ WebHero / OnboardingAndDiagnosis / WebFooter ──▶ TrackCurriculum
 ├─ selectedHeroTool (AIToolId|null)▶ WebHero (AI 도구 클릭) ──▶ AIPracticeLab (실습창 자동 오픈 & 툴 매핑)
 ├─ isDiagnosisOpen (boolean) ──────▶ WebNavbar / WebHero / CommunityAndBanners / FloatingDock ──▶ OnboardingAndDiagnosis
 ├─ isContactModalOpen + modalMode + modalTrack ──▶ 전 섹션 CTA ──▶ FactsheetContactModal (FormSubmit)
 ├─ modalPolicy ('terms'|'privacy'|null) ─────────▶ WebFooter ──▶ TermsModal
 └─ Dynamic SEO Props ──────────────▶ SEO.tsx (모달 상태에 따라 document.title / meta / JSON-LD 자동 갱신)
```

### 3.2 활성 컴포넌트 상세 명세 (12개)

| 파일 경로 | 섹션 / 역할 | 주요 인터랙션 및 기술 포인트 |
| :--- | :--- | :--- |
| `src/components/SEO.tsx` | 동적 SEO & JSON-LD | `useEffect` 기반 무의존성 메타 태그·Canonical·Schema.org(`Organization` + `ProfessionalService`) 관리 |
| `src/components/WebNavbar.tsx` | 최상단 프로모 + 3단 헤더 | 듀얼 띠배너, 우측 유틸리티 링크, 중앙 `AI에이브로` 로고, 우측 검색창(제출 시 `#curriculum` 스크롤 + 필터), 6개 메인 메뉴, 모바일 드로어 |
| `src/components/WebHero.tsx` | 히어로 5카드 + `AI 도구` 바 | 4개 트랙(`seller`, `youtube`, `blog`, `ebook`) 스포트라이트 전환, 좌측 2번 `AI 역량 진단` SVG 5각 레이더 카드, 하단 5종 AI 도구(`ChatGPT`, `Gemini`, `Claude`, `Midjourney`, `CapCut`) 연동 |
| `src/components/TrackCurriculum.tsx` | 추천 강좌 + 핵심 특강 | 중앙 다크 토글(`AI 수익화 추천 강좌` / `1:1 온보딩 과정`), 4열 그래픽 강좌 카드, 3열 정사각형 `핵심 특강` + `더보기` 토글 확장 |
| `src/components/AIPracticeLab.tsx` | AI 체험형 실습 캐러셀 | 5개 항목 순환 포커스 캐러셀(중앙 확대 + 좌우 화살표), 클릭 시 하단 **실전 프롬프트 실습 워크벤치** 오픈(주제 입력 → 실시간 프롬프트/결과 생성 + 클립보드 복사) |
| `src/components/RecommendedWorkbooks.tsx` | 추천 AI 교재 (6열) | `#F5F6F8` 배경 위 6개 세로형 책 표지(앰버/그린/플럼 페어링), 클릭 시 해당 트랙 사전 선택된 신청 모달 오픈 |
| `src/components/CommunityAndBanners.tsx` | 공지/뉴스 + 이벤트/온보딩 | 2×2 보더 카드, 공지·뉴스 클릭 시 상세 모달 오픈, 이벤트 배너 2장 페이지네이션 도트 전환, 민트색 온보딩 지원 배너 |
| `src/components/OnboardingAndDiagnosis.tsx` | 30초 무료 AI 역량 진단 모달 | 3문항 진행률 바 + 트랙 점수 계산 → 맞춤형 5각 SVG 레이더 차트 및 추천 트랙 산출 → 강좌 필터 이동 또는 1:1 온보딩 신청 연동 |
| `src/components/FactsheetContactModal.tsx` | 1:1 온보딩 / 수강 신청 모달 | 이메일 정규식 검증, `defaultMode`(`'onboarding' \| 'class'`) 및 `defaultTrack` 프리필, `formsubmit.co` AJAX 전송 + 실패 시 백업 이메일 재시도 |
| `src/components/TermsModal.tsx` | 이용약관 / 개인정보처리방침 | 법적 고지 및 개인정보 보호책임자(`박예준`, `ceo@avro.co.kr`) 안내 모달 |
| `src/components/FloatingSampleButton.tsx` | 우측 블루 퀵 독 & 탑 버튼 | 데스크톱 우측 세로형 블루 독(`AVRO 온보딩`, `AI 역량 진단`, `AI 실습 체험`, `1:1 무료 상담`) + 맨 위로 버튼 / 모바일 단일 컴팩트 CTA |
| `src/components/WebFooter.tsx` | 2단 라이트 푸터 | 상단 `#F2F3F5` 유틸리티 링크바 + 하단 `#FAFAFB` 사업자 정보 및 `트랙 바로가기` 셀렉트 박스 |

### 3.3 활성 이미지 에셋 (4개 — 절대 삭제 금지)

- `src/assets/images/course_online_seller_1796300018118.jpg`
- `src/assets/images/course_youtube_creator_1796300018667.jpg`
- `src/assets/images/course_blog_adsense_1796300019245.jpg`
- `src/assets/images/hero_ai_masterclass_1796300015508.jpg`

---

## 4. 미사용 구버전 파일 안전 정리 가이드 (Legacy Cleanup Audit)

초기 수학 문항 조판 / 에이전시 / 슬라이드 덱 버전에서 리뉴얼되며 남은 **미사용 레거시 파일**이 저장소에 공존하고 있습니다. **아래 절차대로 Codex가 참조 여부를 확인한 뒤 일괄 정리하는 것을 강력 권장합니다.**

### 4.1 정리 대상 분류표

| 분류 | 대상 파일 | 상태 / 비고 |
| :--- | :--- | :--- |
| **미사용 컴포넌트 (56개)** | `src/components/` 내 활성 12개 외 모든 `.tsx` 파일 (`FactsheetHero.tsx`, `FactsheetNavbar.tsx`, `FactsheetFeatures.tsx`, `FactsheetFooter.tsx`, `FactsheetFAQ.tsx`, `FactsheetPainPoints.tsx`, `FactsheetReviews.tsx`, `FactsheetWowSection.tsx`, `FactsheetBrochureBanner.tsx`, `FactsheetCTA.tsx`, `Template*.tsx` 15개, `WebFAQ.tsx`, `WebProcess.tsx`, `WebEnterpriseTrust.tsx`, `WebQualityAndReviews.tsx`, `WebServiceOverview.tsx`, `WebWhyAndSolutions.tsx`, `MathHwp*.tsx`, `PortfolioShowcase.tsx`, `IndustryAIShowcase.tsx`, `AICanvas.tsx`, `BlueBloomArtwork.tsx`, `ContactSlide.tsx`, `CoreCapabilities.tsx`, `CursorAura.tsx`, `ExamPaperPreview.tsx`, `GlitchText.tsx`, `GuidesSection.tsx`, `InteractiveComparison.tsx`, `IntroSlide.tsx`, `ProjectsSlide.tsx`, `QualityShowcase.tsx`, `QuickContactForm.tsx`, `QuickQuoteModal.tsx`, `SampleRequestModal.tsx`, `ServicesOverview.tsx`, `SubServicesGrid.tsx`, `TiltCard.tsx`, `TimelineSlide.tsx`, `TrustBar.tsx`, `TrustBento.tsx`) | `src/App.tsx`에서 미참조. **주의: `FactsheetContactModal.tsx`는 현재 활성 파일이므로 절대 삭제 금지!** (필요 시 `OnboardingContactModal.tsx`로 리네이밍 권장) |
| **미사용 루트 데이터/타입** | `src/data.ts`, `src/types.ts` | 과거 슬라이드/에이전시 데이터. `grep`으로 참조 0건 확인 후 삭제 가능 |
| **미사용 이미지 (6개)** | `src/assets/images/ai_studio_hero_1795479785612.jpg`, `editorial_book_spread_1795479631800.jpg`, `hero_editorial_studio_1795479631621.jpg`, `portfolio_growthtap_1795482340584.jpg`, `portfolio_mathhwp_1795482341060.jpg`, `smb_ai_workspace_1795479785858.jpg` | 현재 앱에서 import 없음. 특히 `portfolio_growthtap_*`는 테스트 버전 노출 금지 정책상 배포 전 삭제 권장 |
| **레퍼런스 스크린샷** | `public/assets/aistudio/image_e6ab8a59.png` | `ebsai.co.kr` 벤치마크 캡처 원본. **운영 배포 전 `public/`에서 반드시 제거** (정적 공개 경로 노출 방지) |
| **구버전 메타데이터** | `metadata.json` (`name`/`description`이 구버전 수학 문항 조판 문구로 남아 있음) | AI Studio 외부(Codex/자체 배포)로 이전 시 AI에이브로 설명으로 정리 가능 |

### 4.2 안전한 정리 실행 절차 (Verification Commands)

```bash
# 1. 삭제 전 실제 import 그래프 확인
grep -rnE "from '\./components/|from '\.\./" src/App.tsx src/components/

# 2. 레거시 삭제 후 타입 체크 및 빌드 검증
npm run lint && npm run build
```

---

## 5. 향후 백엔드 · AI · 회원 · 결제 확장 로드맵 (Expansion Roadmap)

현재 프론트엔드 MVP를 실제 수익형 SaaS/에듀테크 서비스로 고도화할 때 권장하는 3단계 로드맵입니다.

### Phase 1: 백엔드 API 전환 & 실제 LLM 실습실 연동 (1~2주)
- **목표**: 정적 규칙 기반이던 `AIPracticeLab`과 `FormSubmit`을 안전한 서버사이드 API로 전환.
- **권장 스택**: `server.ts` (Express + Vite middleware, 이미 `express`·`tsx` 설치됨) 또는 Next.js Route Handlers / Supabase Edge Functions.
- **구현 항목**:
  - `POST /api/practice/generate`: `@google/genai` (서버사이드 `GEMINI_API_KEY`) 또는 OpenAI SDK를 통해 실제 맞춤형 상세페이지 카피·쇼츠 대본·애드센스 SEO 목차 실시간 생성 + Rate Limiting 적용.
  - `POST /api/inquiries`: FormSubmit 의존성 제거 후 DB 저장 + 관리자 이메일(Resend / Nodemailer) 및 **카카오톡 알림톡 / Slack 웹훅** 즉시 발송.
  - `POST /api/diagnosis/save`: 30초 AI 역량 진단 결과 저장 및 이메일 리포트 자동 발송.

### Phase 2: 회원 로그인 · 마이페이지 · 진도 관리 (LMS Core) (2~4주)
- **목표**: `WebNavbar` 우측 유틸리티(`로그인`, `회원가입`, `마이페이지`) 실제 활성화 및 수강생 전용 공간 제공.
- **권장 스택**: Supabase (PostgreSQL + Auth + Storage) 또는 Firebase Auth + Firestore.
- **권장 데이터 모델 (Core Tables)**:
  - `users`: `id`, `email`, `name`, `phone`, `role` (`student` | `mentor` | `admin`), `recommended_track`, `created_at`
  - `courses` & `lessons`: `id`, `track_category`, `tab_type`, `level`, `title`, `video_url`, `workbook_pdf_url`, `sort_order`
  - `enrollments`: `id`, `user_id`, `course_id`, `status`, `progress_percent`, `enrolled_at`
  - `diagnosis_results`: `id`, `user_id`, `answers_json`, `radar_scores_json`, `recommended_track`, `created_at`
  - `onboarding_bookings`: `id`, `user_id`, `track`, `preferred_slot`, `status`, `mentor_notes`
  - `posts`: `id`, `category` (`notice` | `news` | `event`), `title`, `body`, `published_at` (현재 하드코딩된 공지/뉴스를 CMS로 전환)
- **권장 소셜 로그인**: 카카오 로그인(한국 왕초보 타깃 전환율 핵심) + 구글 로그인.

### Phase 3: 결제 · 워크북 다운로드 · 1:1 온보딩 예약 자동화 (4주+)
- **목표**: 수강 신청부터 결제, PDF 교재 다운로드, 1:1 화상 온보딩 캘린더 예약까지 무인 파이프라인 완성.
- **결제 연동**: **토스페이먼츠 (Toss Payments)** 또는 **포트원 (PortOne V2)** — 서버사이드 결제 승인(`confirm`) 및 웹훅 서명 검증 필수.
- **보안 워크북 배포**: `RecommendedWorkbooks` 클릭 시 결제 완료 수강생에게만 Signed URL(유효시간 제한 다운로드 링크) 발급.
- **1:1 온보딩 캘린더**: Google Calendar API 또는 Cal.com 임베드 연동으로 상담 일정 자동 확정.

---

## 6. 운영 배포 · SEO · 문의폼 점검 체크리스트 (Production Checklist)

### 6.1 배포 전 필수 정리 (Pre-Deploy)
- [ ] `public/assets/aistudio/image_e6ab8a59.png` 삭제 (벤치마크 원본 스크린샷 공개 노출 차단)
- [ ] `src/assets/images/portfolio_growthtap_*.jpg` 등 미사용 레거시 에셋 정리
- [ ] `package.json`의 `"name"`을 `"react-example"`에서 `"avro-ai-portal"` 등 실서비스명으로 변경
- [ ] `index.html` 및 `src/components/SEO.tsx`의 `https://avro.co.kr` 실제 도메인 및 `og:image`(1200×630 전용 썸네일) URL 추가
- [ ] `public/robots.txt` 및 `public/sitemap.xml` 생성 후 네이버 서치어드바이저·구글 서치콘솔 등록

### 6.2 문의폼 (`FormSubmit`) 운영 점검
- [ ] 최초 실서버 배포 후 `ceo@avro.co.kr` 및 `apark12321@gmail.com`으로 테스트 문의를 1회 발송하여 **FormSubmit 최초 활성화(Activate Form) 인증 메일** 클릭 완료 확인
- [ ] 스팸 봇 방지를 위해 실운영 시 FormSubmit `_honey` 필드 추가 또는 Phase 1 백엔드 `/api/inquiries` + Turnstile/reCAPTCHA 전환
- [ ] `FactsheetContactModal.tsx` 내부 브랜드 블루 컬러(`#0052CC`)를 메인 인디고(`#303E9F`)와 통일할지 여부 결정

### 6.3 성능 및 호환성 검증
- [ ] `npm run lint` (`tsc --noEmit`) 0 errors
- [ ] `npm run build` (`vite build`) 0 errors 및 `dist/` 정적 호스팅(Vercel / Cloudflare Pages / Cloud Run) 테스트
- [ ] 데스크톱(`1440px`), 태블릿(`768px`), 모바일(`375px`) 뷰포트에서 5카드 히어로·모바일 드로어·우측 퀵 독 겹침 여부 최종 확인

---

## 7. Codex 바로 실행용 스타터 프롬프트 (Copy-Paste Prompts)

Codex에서 이 저장소를 연 뒤 아래 프롬프트를 그대로 복사해 다음 작업을 지시할 수 있습니다.

1. **레거시 파일 정리**:
   > `AGENTS.md`와 `CODEX_HANDOFF.md` 섹션 4를 읽고, 현재 `src/App.tsx`에서 참조되지 않는 레거시 컴포넌트·데이터·미사용 이미지와 `public/assets/aistudio/image_e6ab8a59.png`를 안전하게 제거해줘. `FactsheetContactModal.tsx`는 `OnboardingContactModal.tsx`로 리네이밍하고, 완료 후 `npm run lint`와 `npm run build`를 통과시켜줘.

2. **실제 AI 실습실 백엔드 연동 (Phase 1)**:
   > `CODEX_HANDOFF.md` Phase 1을 참고해 `server.ts`(Express + Vite) 기반 `POST /api/practice/generate` 엔드포인트를 만들고, `AIPracticeLab.tsx`의 워크벤치가 실제 LLM 응답을 스트리밍 또는 로딩 상태로 반환하도록 업그레이드해줘. API 키는 서버 환경변수만 사용해.

3. **회원 로그인 & LMS 확장 (Phase 2)**:
   > `CODEX_HANDOFF.md` Phase 2 데이터 모델에 맞춰 Supabase Auth(카카오/구글 로그인)와 수강신청·진도 관리 페이지를 추가하고, `WebNavbar.tsx` 우측 유틸리티 영역에 로그인/마이페이지 흐름을 연결해줘.
