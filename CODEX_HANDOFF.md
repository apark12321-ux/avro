# CODEX_HANDOFF.md — AI에이브로 (AVRO AI) 개발 인수인계 명세서

> Codex 실행 규칙·금지 가드레일·검증 명령은 [`AGENTS.md`](./AGENTS.md)에 정의되어 있으며, 본 문서는 **디자인 토큰, 활성 아키텍처, 레거시 정리 대상, 확장 로드맵, 운영 배포 체크리스트**의 단일 기준서(Single Source of Truth)입니다.

---

## 1. 프로젝트 및 사업자 메타데이터 (Executive Snapshot)

| 항목 | 상세 내용 |
| :--- | :--- |
| **서비스명 / 운영사** | **AI에이브로 (AVRO AI)** / 주식회사 에이브로 (`AVRO Inc.`) |
| **사업자 정보** | 대표 `박예준` · 사업자등록번호 `205-87-00590` · 주소 `인천광역시 서구 청라에메랄드로 99` |
| **이메일 / 문의 수신** | 대표 `ceo@avro.co.kr` (FormSubmit CC 및 백업: `apark12321@gmail.com`) |
| **핵심 도메인 (4대 트랙)** | ① 온라인 셀러(스마트스토어·쿠팡) ② 얼굴 없는 유튜브·쇼츠 ③ 블로그 애드센스·SEO ④ 전자책·디지털 상품 & AI 부업 입문 |
| **UI/UX 벤치마크** | `ebsai.co.kr` (AI이솦) 섹션 구조, 색상 리듬, 카드 비율, 우측 퀵 독, 2단 라이트 푸터 재현 |
| **기술 스택** | React `19.0.1`, TypeScript `5.8.2`, Vite `6.2.3`, Tailwind CSS `v4.1.14`, `lucide-react`, `motion` |
| **현재 연동 상태** | 순수 프론트엔드 SPA (`formsubmit.co/ajax/ceo@avro.co.kr` 연동, 실습실은 규칙 기반 프롬프트 생성) |

---

## 2. UI 디자인 토큰 및 레이아웃 규격 (Design Tokens)

### 2.1 Color Palette

| 역할 (Role) | HEX / Gradient | 적용 위치 |
| :--- | :--- | :--- |
| **Canvas Neutral** | `#FFFFFF` | 메인 배경, 헤더, 강좌·특강·실습·커뮤니티 섹션 |
| **Secondary Surface** | `#F5F6F8` / `#F2F3F5` / `#FAFAFB` | 추천 AI 교재 밴드(`#F5F6F8`), 2단 푸터(`#F2F3F5`·`#FAFAFB`) |
| **Hero Band** | `from-[#D5E3FF] via-[#E1EBFF] to-[#EBF2FF]` | 히어로 전체 배경 |
| **Brand Indigo** | `#2C3A8C` / `#303E9F` (`hover: #243082`) | 히어로 중앙 스포트라이트, 주요 CTA, 진단 진행바 |
| **Accent Royal Blue** | `#3B5BFF` / `from-[#4464FF] to-[#2F46CC]` | 카테고리 키커, 이벤트 강조, 우측 세로형 퀵 독 |
| **Top Promo Dual Bar** | Left: `#8E7EF7 → #D8CEFF` / Right: `#0C1022` (`#E6FF4B`) | 최상단 듀얼 프로모션 띠배너 |
| **Segmented Dark Tab** | Track: `#F1F3F5` / Active: `#333333` (`#FFFFFF`) | 추천 강좌 / 1:1 온보딩 중앙 토글 |
| **Text / Border** | `#1A1A1A`·`#4B5563`·`#6B7280` / `#EAECEF`·`#E5E7EB` | 본문 타이포, 카드 테두리, 디바이더 |

### 2.2 Typography & Container Scale

- **Fonts (`src/index.css`)**: `Pretendard Variable` (본문, `letter-spacing: -0.02em`, `word-break: keep-all`), `Noto Serif KR` (보조), `JetBrains Mono` (`tabular-nums` 숫자·날짜 정렬)
- **Containers**: 헤더 `1160px`, 히어로 5카드 `1440px` (중앙 `610px`, 좌우 `196×306px`), `AI 도구` 바 `780px`, 일반 섹션/푸터 `1060px`, 체험 캐러셀 `1180px`

---

## 3. 활성 컴포넌트 및 상태 아키텍처 (Active Architecture)

### 3.1 전역 상태 흐름 (`src/App.tsx`)

```text
App.tsx (State Hub)
 ├─ searchQuery ──────────────▶ WebNavbar (검색) ──▶ TrackCurriculum (실시간 필터)
 ├─ selectedTrack ────────────▶ WebHero / OnboardingAndDiagnosis / WebFooter ──▶ TrackCurriculum
 ├─ selectedHeroTool ─────────▶ WebHero (AI 도구 클릭) ──▶ AIPracticeLab (워크벤치 자동 오픈)
 ├─ isDiagnosisOpen ──────────▶ Header / Hero 레이더 카드 / 배너 / 퀵 독 ──▶ OnboardingAndDiagnosis
 ├─ isContactModalOpen + mode/track ──▶ 전 섹션 CTA ──▶ FactsheetContactModal (FormSubmit)
 ├─ modalPolicy ──────────────▶ WebFooter ──▶ TermsModal
 └─ Dynamic SEO Props ────────▶ SEO.tsx (뷰·모달별 title / meta / JSON-LD 자동 갱신)
```

### 3.2 활성 컴포넌트 명세 (`src/components/`, 12개)

| 파일 | 섹션 / 역할 | 핵심 기능 및 포인트 |
| :--- | :--- | :--- |
| `SEO.tsx` | 동적 SEO & JSON-LD | `useEffect` 기반 메타·Canonical·Schema.org(`Organization`, `ProfessionalService`) 관리 |
| `WebNavbar.tsx` | 프로모 + 3단 헤더 | 듀얼 띠배너, 유틸리티 링크, 중앙 `AI에이브로` 로고, 검색창(`#curriculum` 스크롤), 6개 메뉴, 모바일 드로어 |
| `WebHero.tsx` | 히어로 5카드 + `AI 도구` | 4트랙 스포트라이트 전환, 좌측 2번 `AI 역량 진단` SVG 5각 레이더 카드, 하단 5종 AI 도구(`ChatGPT`, `Gemini`, `Claude`, `Midjourney`, `CapCut`) |
| `TrackCurriculum.tsx` | 추천 강좌 + 핵심 특강 | 중앙 다크 토글(`AI 수익화 추천 강좌` / `1:1 온보딩 과정`), 4열 강좌 카드, 3열 정사각형 `핵심 특강` + `더보기` 확장 |
| `AIPracticeLab.tsx` | AI 체험형 실습 | 5항목 중앙 확대 캐러셀 + 하단 확장형 실전 프롬프트 워크벤치(주제 입력 → 결과 생성 + 클립보드 복사) |
| `RecommendedWorkbooks.tsx` | 추천 AI 교재 (6열) | `#F5F6F8` 밴드, 앰버·그린·플럼 페어링 세로형 책 표지 6권(클릭 시 트랙 프리필 신청 모달) |
| `CommunityAndBanners.tsx` | 공지/뉴스 + 이벤트/온보딩 | 2×2 보더 카드, 공지·뉴스 상세 모달, 이벤트 2슬라이드 도트 전환, 민트색 온보딩 지원 배너 |
| `OnboardingAndDiagnosis.tsx` | 30초 AI 역량 진단 모달 | 3문항 점수 계산 → 맞춤형 5각 SVG 레이더 차트·추천 트랙 산출 → 강좌 필터 또는 1:1 상담 연동 |
| `FactsheetContactModal.tsx` | 1:1 온보딩·수강 신청 | 이메일 검증, `defaultMode`/`defaultTrack` 프리필, `formsubmit.co` AJAX 전송 + 백업 이메일 재시도 |
| `TermsModal.tsx` | 이용약관·개인정보처리방침 | 법적 고지 및 개인정보 보호책임자 안내 모달 |
| `FloatingSampleButton.tsx` | 우측 퀵 독 & 탑 버튼 | 데스크톱 우측 세로형 블루 퀵 독 + 맨 위로 버튼 / 모바일 단일 컴팩트 CTA |
| `WebFooter.tsx` | 2단 라이트 푸터 | 상단 유틸리티 바 + 하단 사업자 정보 및 `트랙 바로가기` 셀렉트 박스 |

### 3.3 활성 이미지 에셋 (`src/assets/images/`, 4개 — 삭제 금지)

`course_online_seller_1796300018118.jpg`, `course_youtube_creator_1796300018667.jpg`, `course_blog_adsense_1796300019245.jpg`, `hero_ai_masterclass_1796300015508.jpg`

---

## 4. 미사용 구버전 파일 안전 정리 가이드 (Legacy Cleanup Audit)

| 분류 | 정리 대상 | 주의사항 |
| :--- | :--- | :--- |
| **미사용 컴포넌트 (56개)** | `src/components/` 내 활성 12개 외 모든 `.tsx` (`Factsheet*.tsx` 중 모달 제외, `Template*.tsx`, `WebFAQ/Process/EnterpriseTrust/QualityAndReviews/ServiceOverview/WhyAndSolutions.tsx`, `MathHwp*.tsx`, `PortfolioShowcase.tsx`, `IndustryAIShowcase.tsx`, 기타 슬라이드/유틸 컴포넌트) | **`FactsheetContactModal.tsx`는 활성 파일이므로 삭제 금지** (정리 시 `OnboardingContactModal.tsx`로 리네이밍 권장) |
| **미사용 데이터/타입** | `src/data.ts`, `src/types.ts` | `grep`으로 import 0건 확인 후 삭제 |
| **미사용 이미지 (6개)** | `src/assets/images/` 내 활성 4개 외 전부 (`portfolio_growthtap_*`, `portfolio_mathhwp_*`, `ai_studio_hero_*`, `smb_ai_workspace_*`, `editorial_book_spread_*`, `hero_editorial_studio_*`) | `portfolio_growthtap_*`는 테스트 버전 노출 금지 정책상 배포 전 삭제 권장 |
| **레퍼런스 원본 캡처** | `public/assets/aistudio/image_e6ab8a59.png` | 정적 공개 경로 노출 방지를 위해 **운영 배포 전 필수 제거** |
| **구버전 메타파일** | `metadata.json` (구버전 문항 조판 문구 잔존) | 자체 배포 전환 시 AI에이브로 설명으로 갱신 |

```bash
# 정리 전 참조 검증
grep -rnE "from '\./components/|from '\.\./" src/App.tsx src/components/
```

---

## 5. 향후 백엔드 · AI · 로그인 · 결제 확장 로드맵 (Roadmap)

### Phase 1: 서버사이드 API & 실제 LLM 실습실 (1~2주)
- **스택**: `server.ts` (Express + Vite middleware — `express`, `tsx` 기설치) 또는 Serverless Functions.
- **API 엔드포인트**:
  - `POST /api/practice/generate`: `@google/genai` (`GEMINI_API_KEY`) 또는 OpenAI SDK로 `AIPracticeLab` 실전 생성 + Rate Limit 적용.
  - `POST /api/inquiries`: FormSubmit 대체 — DB 저장 + 이메일(Resend/Nodemailer) + 카카오 알림톡/Slack 웹훅.
  - `POST /api/diagnosis/save`: 30초 진단 결과 저장 및 이메일 리포트 발송.

### Phase 2: 회원 로그인 · 마이페이지 · LMS (2~4주)
- **스택**: Supabase (PostgreSQL + Auth + Storage) 또는 Firebase Auth + Firestore.
- **소셜 로그인**: 카카오 로그인(핵심 전환 채널) + 구글 로그인 → `WebNavbar` 유틸리티(`로그인`, `마이페이지`) 연결.
- **핵심 스키마**: `users`, `courses`, `lessons`, `enrollments`, `diagnosis_results`, `onboarding_bookings`, `posts` (공지/뉴스/이벤트 CMS 전환).

### Phase 3: 결제 · 교재 배포 · 1:1 예약 자동화 (4주+)
- **결제**: 토스페이먼츠(Toss Payments) 또는 포트원(PortOne V2) — 서버사이드 승인(`confirm`) 및 웹훅 검증 필수.
- **교재 보안 배포**: `RecommendedWorkbooks` 결제 수강생 전용 Signed URL PDF 다운로드.
- **온보딩 예약**: Google Calendar API 또는 Cal.com 임베드 연동.

---

## 6. 운영 배포 · SEO · 문의폼 체크리스트 (Production Checklist)

- [ ] `public/assets/aistudio/image_e6ab8a59.png` 및 미사용 레거시 파일 정리 완료
- [ ] `package.json`의 `"name"`을 실서비스명(`avro-ai-portal` 등)으로 변경
- [ ] `index.html`·`SEO.tsx`에 실제 운영 도메인(`https://avro.co.kr`) 및 `og:image`(1200×630) 등록
- [ ] `public/robots.txt`, `public/sitemap.xml` 추가 후 네이버 서치어드바이저·구글 서치콘솔 제출
- [ ] 실서버 배포 직후 `ceo@avro.co.kr`·`apark12321@gmail.com`으로 테스트 문의 1회 발송 → **FormSubmit 최초 활성화 인증 메일** 클릭 확인
- [ ] FormSubmit 스팸 방지용 `_honey` 필드 추가 (또는 Phase 1 `/api/inquiries` + Turnstile 전환)
- [ ] `FactsheetContactModal.tsx` 내부 블루(`#0052CC`)를 메인 인디고(`#303E9F`)로 통일 검토
- [ ] `1440px` / `768px` / `375px` 반응형 검증 및 `AGENTS.md` §3 검증 명령 통과 확인

---

## 7. Codex 바로 실행용 스타터 프롬프트

1. **레거시 파일 정리**:
   > `AGENTS.md`와 `CODEX_HANDOFF.md` §4 기준으로 미사용 레거시 컴포넌트·데이터·이미지 및 `public/assets/aistudio/image_e6ab8a59.png`를 안전하게 삭제하고, `FactsheetContactModal.tsx`를 `OnboardingContactModal.tsx`로 리네이밍한 뒤 `npm run lint && npm run build`를 통과시켜줘.
2. **실제 AI 실습실 백엔드 연동 (Phase 1)**:
   > `CODEX_HANDOFF.md` §5 Phase 1에 따라 `server.ts`에 `POST /api/practice/generate`를 구현하고 `AIPracticeLab.tsx`가 실제 LLM 응답을 로딩 상태와 함께 보여주도록 연결해줘.
3. **회원 로그인 & LMS 확장 (Phase 2)**:
   > `CODEX_HANDOFF.md` §5 Phase 2 스키마 기준으로 Supabase Auth(카카오/구글)와 마이페이지·수강 진도 기능을 추가하고 `WebNavbar.tsx` 유틸리티 영역에 연결해줘.
