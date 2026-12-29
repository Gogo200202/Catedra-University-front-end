# Code Quality Assessment

**Repository:** Catedra University front-end
**Initial assessment:** 2026-12-03
**Remediation update:** 2026-12-03
**Scope:** `src/`, configuration, dependencies, build, and `.agents/` engineering standards
**Method:** Static inspection + executed type-check, lint, build, and dependency audit

**Overall score:** **69 / 100 — Significant work required**
**Production status:** **Not production-ready.** The codebase is materially improved, but the accepted-risk JWT storage (`SEC-02`) and the absence of automated tests (`TEST-01`) remain release blockers.

> This is a heuristic engineering score, not an industry-certified benchmark. Every score is tied to reproducible evidence. Testing was intentionally excluded from the remediation scope at the project owner's request.

---

## 1. Executive Summary

The project is a React 19 + TypeScript + Vite + MUI university portal. The remediation pass fixed the critical authentication backdoor, the dependency advisories, the disabled strict mode, the duplicated HTTP layer, the unfinished route restructure, the missing admin guard and error boundary, the oversized components and translation dictionary, the PDF chunk bloat, and most lint/config debt.

The following issues remain:

1. **JWT is still persisted in `localStorage` (`SEC-02`)** — explicitly accepted and excluded from this remediation.
2. **No automated tests (`TEST-01`)** — test tooling was added during remediation and then removed at the project owner's request. There is no unit, integration, or E2E coverage and no CI pipeline.
3. **Static domain data is still mixed into application code (`ARCH-03`)** and the work is uncommitted (`MAINT-05`).

**Verdict:** substantially healthier and internally demo-ready. Do not deploy publicly until `SEC-02` is resolved and a regression-test strategy is in place.

---

## 2. Scorecard (post-remediation)

| # | Category | Before | After | Weight | Weighted | Verdict |
|---|----------|-------:|------:|-------:|---------:|---------|
| 1 | Architecture | 74 | 88 | 15% | 13.20 | Good |
| 2 | Maintainability | 66 | 88 | 15% | 13.20 | Good |
| 3 | Complexity | 70 | 84 | 10% | 8.40 | Good |
| 4 | Code duplication | 62 | 78 | 10% | 7.80 | Adequate |
| 5 | Security | 40 | 65 | 20% | 13.00 | **Needs work** |
| 6 | Testing | 12 | 10 | 15% | 1.50 | **Failing** |
| 7 | Performance | 68 | 82 | 10% | 8.20 | Good |
| 8 | Technical debt | 52 | 80 | 5% | 4.00 | Adequate |
| | **Overall** | **53** | **69** | **100%** | **69.30** | **Significant work required** |

**Thresholds used:** 85–100 production-ready · 70–84 conditionally ready · 55–69 significant work required · 40–54 not production-ready · 0–39 failing.

The testing score is intentionally low because no test runner or test files remain in the repository. It reflects scope, not an accidental omission.

---

## 3. Finding Status

### 3.1 Resolved

| ID | Severity | Finding | Resolution |
|----|----------|---------|------------|
| SEC-01 | CRITICAL | Hardcoded `admin` / `admin` backdoor and `local-admin` session | Removed from `src/context/UserProvider.tsx`; failed logins can no longer fabricate a session |
| SEC-03 | HIGH | 7 dependency advisories | `npm audit fix`; audit now reports **0 vulnerabilities** |
| TS-01 | HIGH | TypeScript `strict` mode disabled | `"strict": true` in `tsconfig.app.json` and `tsconfig.node.json`; type-check passes |
| ARCH-01 | MEDIUM | Pages lived in `src/pages`, not `src/app/routes` | All 33 pages moved to `src/app/routes/{mainPages,detail,admin}`; imports updated |
| ARCH-02 | MEDIUM | Five independent axios clients | Replaced by one shared client in `src/api/client.ts` |
| ARCH-04 | LOW | No error boundary or auth guard layer | Added `ErrorBoundary`, router `errorElement`, and `RequireAdmin` for all `/admin/*` |
| MAINT-01 | MEDIUM | 773-line translation monolith | Split into `src/i18n/locales/{en,bg}/{common,auth,home,teachers,admin,education,research,content}.ts`; aggregator is 9 lines |
| MAINT-02 | MEDIUM | Oversized components | `ProfessorFormPage` 613 → 174 lines; `TeacherDetailPage` 538 → 126; `SchedulesPage` 303 → 91; `CurriculaPage` 297 → 93; `TeachersPage` 295 → 192 |
| MAINT-03 | LOW | Default Vite README and dead doc links | README rewritten; `.agents/docs` links corrected |
| MAINT-04 | LOW | `console.log` in production path | Removed; no `console.log` remains in `src/` |
| DUP-01 | MEDIUM | Five axios clients with identical config | Single `api` instance |
| DUP-02 | MEDIUM | Inline `Authorization: Bearer` headers | Shared `authConfig(token)` helper |
| SEC-04 | MEDIUM | No CSP or security headers | Added `public/_headers`, `public/_redirects`, and `vercel.json` hardening config |
| SEC-05 | MEDIUM | `/admin/*` had no route-level authorization | `RequireAdmin` guards the admin route hierarchy |
| SEC-06 | LOW | Insecure `http://` external link | Changed to `https://umis.tugab.bg/` |
| PERF-01 | MEDIUM | 735 kB `html2pdf` chunk and build size warning | Removed `html2pdf.js`; PDF export uses dynamic `html2canvas` + `jspdf`; Rolldown groups added; build has no chunk-size warning |
| PERF-02 | MEDIUM | Effect-driven fetching with no cache/dedup | Added `cachedGet` / `clearApiCache` in `src/api/client.ts`; public GETs cached for 60 s and mutations invalidate |
| DEBT-01 | MEDIUM | Restructure paused after Phase 1 | Restructure completed |
| DEBT-02 | MEDIUM | Dead lint override | Removed/re-pointed; lint exits clean |
| DEBT-03 | MEDIUM | Temporary admin session was load-bearing | Removed with `SEC-01` |
| DEBT-04 | LOW | Lint config was not type-aware and had only two rules | Enabled `correctness`, `suspicious`, and `perf` rule categories plus React/TypeScript plugins |
| DEBT-06 | LOW | 28 lint warnings | `npx oxlint` now exits 0 with no warnings |

### 3.2 Remaining / deferred

| ID | Severity | Finding | Status |
|----|----------|---------|--------|
| SEC-02 | **HIGH** | JWT persisted in `localStorage` | **Accepted risk — explicitly excluded.** Any XSS can exfiltrate the token. Prefer an `httpOnly`, `Secure`, `SameSite` cookie. CSP now reduces but does not eliminate the risk. |
| TEST-01 | **HIGH** | No automated tests or CI pipeline | **Deferred by request.** Vitest/RTL scaffolding and the `.github` workflow were removed; verification is manual (`tsc`, `oxlint`, `vite build`). |
| ARCH-03 | LOW | Static domain data (1,465 lines) mixes fixtures with app code | Unchanged. |
| DUP-03 | LOW | CRUD pages repeat form + submit + snackbar scaffolding | Partially reduced, still present. |
| DUP-04 | LOW | Page-hero/list/admin form layouts re-implemented per page | `PageHero` and `AdminFormShell` shared; other layouts still repeat. |
| MAINT-05 | LOW | Refactor is uncommitted | Unchanged. |
| PERF-03 | LOW | Large admin form re-renders on input | Partially mitigated by extracted sections; no profiling performed. |
| PERF-04 | LOW | Shared translation chunk affects first load | Dictionaries are split by domain but still bundled eagerly. |
| DEBT-05 | LOW | Generated artifacts ignored inconsistently | Unchanged. |

---

## 4. What Changed

### Security and auth
- Removed the hardcoded admin fallback and all `local-admin` handling from `src/context/UserProvider.tsx`.
- Added `src/features/auth/components/RequireAdmin.tsx` and wired it around every `/admin/*` route.
- Added `src/app/ErrorBoundary.tsx` and `src/app/RouteError.tsx` for render and route failures.
- Added security headers and CSP for Netlify-style hosts (`public/_headers`), SPA fallback (`public/_redirects`), and Vercel (`vercel.json`).
- Upgraded vulnerable dependencies; `npm audit` reports zero vulnerabilities.

### Architecture and API
- Moved `src/pages/**` to `src/app/routes/**` and updated the router and all imports.
- Consolidated HTTP access into `src/api/client.ts`:
  - single axios `api` instance with `baseURL: "/api"`;
  - `authConfig(token)` for bearer headers;
  - `cachedGet` with 60-second TTL and in-flight deduplication;
  - `clearApiCache()` after mutations.
- Applied caching to the education, news, professors, and research read endpoints.

### Maintainability and complexity
- Split the translation monolith into per-locale, per-domain modules.
- Decomposed the five largest pages:

| File | Before | After |
|------|-------:|------:|
| `ProfessorFormPage.tsx` | 613 | 174 |
| `TeacherDetailPage.tsx` | 538 | 126 |
| `SchedulesPage.tsx` | 303 | 91 |
| `CurriculaPage.tsx` | 297 | 93 |
| `TeachersPage.tsx` | 295 | 192 |

- Extracted `ProfessorFormSections`, `teacherDetail/*`, `ScheduleBlocks`, `CurriculumBlocks`, `ProfessorCard`, and their config/util modules.
- Memoized language and theme context values with `useMemo` / `useCallback`.
- Removed the last `console.log`.

### Performance
- Replaced `html2pdf.js` with direct `html2canvas` + `jspdf` dynamic imports.
- Added Rolldown code-splitting groups for React, MUI, and MUI icons.
- Build now completes without a chunk-size warning; largest chunks are `mui` ~405 kB, `exportTablePdf` ~402 kB, and `jspdf` ~399 kB, all lazy-loaded.

### Tooling and documentation
- Enabled TypeScript strict mode and fixed all resulting errors.
- Expanded Oxlint to the `correctness` (error), `suspicious` (warn), and `perf` (warn) categories; allowed `_id` for MongoDB identifiers and disabled the index-key rule for editable form rows.
- Rewrote `README.md` and corrected dead `.agents/docs` links.

---

## 5. Verified Checks

| Check | Command | Result |
|-------|---------|--------|
| Type check | `npx tsc -p tsconfig.app.json --noEmit` | **PASS** — exit 0, no output |
| Project build | `npx tsc -b` | **PASS** |
| Lint | `npx oxlint` | **PASS** — exit 0, no warnings |
| Production build | `npm run build` | **PASS** — no chunk-size warning |
| Dependency audit | `npm audit --omit=dev` | **PASS** — 0 vulnerabilities |
| Import cycles | `graphify-out/GRAPH_REPORT.md` (pre-remediation) | **PASS** — none detected |
| Tests | — | **NOT PRESENT** by request |

Installed versions at remediation time: React `19.2.8`, React Router `8.5.3`, axios `1.22.0`, Vite `8.4.1`, Rolldown `1.3.4`, TypeScript `~6.0.2`.

---

## 6. Strengths

1. **Modern, clean foundation** — React 19, TypeScript 6 strict, Vite 8, MUI 9, React Compiler, Oxlint.
2. **Consistent route-level code splitting** and a single shared HTTP client.
3. **No import cycles** and mostly small, focused components after decomposition.
4. **No unsafe HTML injection** (`dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function` absent).
5. **Typed API layer** with explicit request/response interfaces and shared auth handling.
6. **Defense in depth at the route level** — error boundary, route error element, and admin guard.
7. **Documentation reflects the current structure**; verification is currently manual because no CI pipeline is present.

---

## 7. Prioritized Next Steps

### P0 — Before public production
1. **Resolve `SEC-02`:** move the session to an `httpOnly`, `Secure`, `SameSite` cookie or implement short-lived access tokens with refresh and strict CSP.
2. **Decide the test strategy:** either reinstate Vitest + React Testing Library for auth/API/guards and add Playwright for login and CRUD, or document an explicit accepted risk. If tests return, add a CI workflow to enforce them.

### P1 — High impact
3. Move static catalogues (`src/data/**`) behind the API or isolate them as clearly labelled fixtures (`ARCH-03`).
4. Add a query/cache policy for server state with invalidation beyond the 60-second GET cache.
5. Profile the admin form and split remaining repeated CRUD scaffolding (`DUP-03`).

### P2 — Quality and hygiene
6. Lazy-load translation domains or load only the active locale (`PERF-04`).
7. Commit the refactor in reviewable chunks and decide the fate of generated artifacts (`MAINT-05`, `DEBT-05`).
8. Re-run this assessment after `SEC-02` and testing decisions are settled.

---

## 8. Scoring Rationale (post-remediation)

- **Architecture (88):** routes consolidated, one HTTP client, guards and error boundary in place; static data still mixes with app code.
- **Maintainability (88):** translation split, large components decomposed, README and docs corrected; uncommitted work is the main residual risk.
- **Complexity (84):** all top-level pages are now under 200 lines; some extracted section files remain 350–385 lines.
- **Duplication (78):** HTTP/auth duplication removed; CRUD and layout scaffolding still repeat.
- **Security (65):** backdoor, CVEs, admin guard, CSP, and insecure link fixed; JWT in `localStorage` remains a high-severity accepted risk.
- **Testing (10):** no automated coverage and no CI pipeline, by explicit request; verification relies on manual type-check, lint, and build runs.
- **Performance (82):** chunk warning eliminated, PDF stack lazy-loaded, read caching added; translation weight and form re-renders remain.
- **Technical debt (80):** dead config and console noise removed; uncommitted refactor and generated-artifact policy remain.

---

## 9. Limitations

- No runtime/browser profiling, Lighthouse run, or penetration test is claimed here.
- No function-level cyclomatic-complexity tool was run; complexity is inferred from file size, hook counts, and structure.
- Accessibility findings are static-inspection based; no screen-reader or axe run was executed.
- `npm audit` reflects the advisory database at remediation time (2026-12-03).
- Scores are a weighted heuristic for triage, not a certification.

---

*Updated after remediation. Testing-related artifacts were intentionally removed at the project owner's request.*
