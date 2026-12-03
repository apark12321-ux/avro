# AGENTS.md — AI에이브로 (AVRO AI) Engineering Rules for Codex

> **Read First**: For detailed design tokens, active component specifications, legacy cleanup audit, backend/payment/auth expansion roadmap, and production checklists, always consult [`CODEX_HANDOFF.md`](./CODEX_HANDOFF.md).

---

## 1. Product Identity & Domain Scope

- **Brand**: **AI에이브로 (AVRO AI)** — Operated by **주식회사 에이브로 (AVRO Inc.)**
- **Product Concept**: Beginner-friendly AI monetization masterclass & 1:1 onboarding consulting portal modeled closely after the layout architecture of `ebsai.co.kr` (AI이솦).
- **Target Tracks**:
  1. 온라인 셀러 (스마트스토어 · 쿠팡 AI 상세페이지 & 소싱)
  2. 유튜브 · 쇼츠 크리에이터 (얼굴 노출 없는 AI 대본 · 보이스 · 편집)
  3. 블로그 애드센스 · SEO 수익화 (구글 상위 노출 & 애드센스 승인)
  4. 전자책 · 디지털 상품 판매 & AI 부업 입문
- **Corporate Metadata (Single Source of Truth)**:
  - Company: `주식회사 에이브로 (AVRO Inc.)`
  - CEO: `박예준`
  - Business Reg No.: `205-87-00590`
  - Address: `인천광역시 서구 청라에메랄드로 99`
  - Contact Email: `ceo@avro.co.kr` (FormSubmit CC / fallback: `apark12321@gmail.com`)

---

## 2. Active Codebase Boundary (DO NOT Edit Legacy Files by Mistake)

This repository went through prior design iterations. Only the **12 active components** mounted from `src/App.tsx` are part of the live application:

- **Entry & Config**: `index.html`, `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/vite-env.d.ts`, `vite.config.ts`, `tsconfig.json`
- **Active Components (`src/components/`)**:
  - `SEO.tsx` — Dynamic `<title>`, meta tags, canonical, Schema.org JSON-LD
  - `WebNavbar.tsx` — Dual-tone top promo strip, utility bar, centered `AI에이브로` wordmark, search bar, 6-item main nav
  - `WebHero.tsx` — Pastel periwinkle hero band, 5-card spotlight showcase (with SVG pentagon radar card), white horizontal `AI 도구` strip
  - `TrackCurriculum.tsx` — Centered dark pill toggle (`AI 수익화 추천 강좌` | `1:1 온보딩 과정`), 4-col course grid, 3-col square `핵심 특강`
  - `AIPracticeLab.tsx` — 5-item center-focused `AI 체험형 실습` carousel + expandable interactive prompt workbench
  - `RecommendedWorkbooks.tsx` — `#F5F6F8` light gray band with 6 vertical book covers (`추천 AI 교재`)
  - `CommunityAndBanners.tsx` — 2×2 bordered cards (`공지사항`, `AI 수익화 뉴스`, `이벤트` slider, `온보딩 지원`) + post detail modal
  - `OnboardingAndDiagnosis.tsx` — Interactive 3-step 30-second AI track diagnostic modal with live SVG radar chart
  - `WebFooter.tsx` — Two-tier light gray footer (`#F2F3F5` utility bar + `#FAFAFB` corporate block + track jump select)
  - `FactsheetContactModal.tsx` — Live FormSubmit modal (`ceo@avro.co.kr`, CC `apark12321@gmail.com`)
  - `TermsModal.tsx` — Terms of Service & Privacy Policy modal
  - `FloatingSampleButton.tsx` — Desktop right-edge vertical blue quick dock + scroll-to-top; mobile compact CTA
- **Legacy Files**: All other ~56 files in `src/components/`, plus `src/data.ts`, `src/types.ts`, and unused images in `src/assets/images/`, are **unreferenced legacy files**. Do NOT import from them or confuse them with active UI. See `CODEX_HANDOFF.md` Section 4 before running cleanup.

---

## 3. Hard Guardrails & Non-Negotiable Rules

1. **Preserve the `ebsai.co.kr` Visual Rhythm**:
   - Keep the exact vertical section order: Dual-tone promo + white 3-row header → Soft blue hero (`#D5E3FF`–`#EBF2FF`) with 5-card royal indigo spotlight (`#2C3A8C` / `#303E9F`) + white `AI 도구` bar → White recommended courses (centered dark `#333333` pill toggle + 4-col grid) → 3-col square `핵심 특강` → 5-item center-focused `AI 체험형 실습` → `#F5F6F8` 6-col `추천 AI 교재` → White 2×2 notices & event/onboarding banners → Light gray 2-tier footer + right vertical blue dock.
   - **Never add arrival popups** on initial page load.
2. **Copy & Brand Discipline**:
   - Keep headlines concise, noun-driven, and scannable in Korean.
   - **NEVER** use wordy narrative lead-ins such as `"직접 개발하고 운영하는 AI 솔루션"`.
   - **NEVER** expose internal/test URLs (e.g., `growthtap.jefactory.chatgpt.site`) anywhere in UI, copy, or metadata.
   - Avoid decorative pulsing dots, fake system telemetry/status banners, or static pill badge clusters on cards (use quiet unboxed metadata separated by `·`).
3. **Zero Dead Clicks**:
   - Every navigation link, search input, card, carousel control, tool icon, notice item, banner, and CTA MUST trigger a working state change, scroll target, or modal.
4. **React 19 & TypeScript 5.8 Rules**:
   - **NEVER** use `JSX.Element` (breaks under React 19 `tsc --noEmit`); always import and use `type ReactNode` from `'react'`.
   - Keep `src/vite-env.d.ts` (`/// <reference types="vite/client" />`) intact so static `.jpg`/`.png` imports pass `tsc --noEmit`.
   - Use Tailwind CSS v4 (`@import "tailwindcss";` in `src/index.css`). Do not introduce separate legacy CSS files or inline style hacks.
5. **Security & Secrets**:
   - **NEVER** hardcode API keys, payment secrets, or database credentials in client code.
   - When upgrading `AIPracticeLab` to call real LLMs (Gemini/OpenAI) or adding auth/payments, route all secret-bearing requests through a server-side API layer (`/api/*` via Express `server.ts` or serverless functions) and document env vars in `.env.example`.
   - Do not use `window.alert`, `window.confirm`, or `window.open` for core flows; use in-app modals.

---

## 4. Local Development & Verification Commands

Run these commands from the repository root after every meaningful change:

```bash
# 1. Install dependencies (if needed)
npm install

# 2. Start dev server (Port 3000)
npm run dev

# 3. TypeScript strict type-check (MUST pass with 0 errors)
npm run lint

# 4. Production Vite bundle check (MUST pass with 0 errors)
npm run build
```

**Definition of Done**: Both `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) must exit with status `0`, and all interactive flows (search filter, hero spotlight switch, 30s diagnosis radar modal, AI tool → workbench pre-select, FormSubmit modal validation) must remain functional.
