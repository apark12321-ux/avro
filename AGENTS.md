# AGENTS.md — Codex Execution Rules

> **Single Source of Truth**: For brand metadata, design tokens, component/state specs, legacy file inventory, expansion roadmap, and production checklists, read [`CODEX_HANDOFF.md`](./CODEX_HANDOFF.md). Do not duplicate or diverge from those specs.

---

## 1. Active Edit Boundary

Only modify the live entry files (`index.html`, `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/vite-env.d.ts`, `vite.config.ts`) and the **12 active components** under `src/components/`:

`SEO.tsx`, `WebNavbar.tsx`, `WebHero.tsx`, `TrackCurriculum.tsx`, `AIPracticeLab.tsx`, `RecommendedWorkbooks.tsx`, `CommunityAndBanners.tsx`, `OnboardingAndDiagnosis.tsx`, `WebFooter.tsx`, `FactsheetContactModal.tsx`, `TermsModal.tsx`, `FloatingSampleButton.tsx`.

- All other files in `src/components/`, `src/data.ts`, and `src/types.ts` are **legacy leftovers**. Never import from them; only touch them when executing cleanup per `CODEX_HANDOFF.md` §4.

---

## 2. Hard Guardrails

1. **Layout & UX**:
   - Preserve the `ebsai.co.kr`-benchmarked section order and visual tokens defined in `CODEX_HANDOFF.md` §2.
   - **Never** add arrival popups on initial page load.
   - **Zero dead clicks**: Every link, search input, card, tab, carousel arrow, tool button, and CTA must trigger a working handler.
2. **Brand & Copy**:
   - Keep Korean headings concise, noun-driven, and scannable.
   - **NEVER** use wordy narrative copy like `"직접 개발하고 운영하는 AI 솔루션"`.
   - **NEVER** expose internal/test URLs (e.g., `growthtap.jefactory.chatgpt.site`) in UI, copy, or metadata.
   - Avoid decorative pulsing dots, fake status telemetry, or static pill badge clusters on cards (use unboxed metadata separated by `·`).
3. **React 19, TypeScript & Styling**:
   - **NEVER** use `JSX.Element`; always import `type ReactNode` from `'react'`.
   - Keep `src/vite-env.d.ts` (`/// <reference types="vite/client" />`) intact so static image imports pass `tsc --noEmit`.
   - Use Tailwind CSS v4 (`@import "tailwindcss";` in `src/index.css`); avoid separate legacy CSS files or inline style hacks.
4. **Security & Browser APIs**:
   - **NEVER** hardcode API keys, payment secrets, or DB credentials in client code; route LLM/auth/payment calls through server-side `/api/*` endpoints and document keys in `.env.example`.
   - Do not use `window.alert`, `window.confirm`, or `window.open` for primary flows; use in-app modals.

---

## 3. Verification Commands (Definition of Done)

Run from repository root after every change:

```bash
npm run dev    # Local Vite server on port 3000
npm run lint   # tsc --noEmit (MUST exit 0)
npm run build  # vite build (MUST exit 0)
```

Before concluding any task, confirm `npm run lint` and `npm run build` both pass with `0` errors and core flows (search, hero spotlight, 30s radar diagnosis, AI workbench, contact modal) remain unbroken.
