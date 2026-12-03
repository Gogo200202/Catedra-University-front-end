# Code Quality Assessment

**Repository:** Catedra University front-end
**Assessment date:** 2026-12-03
**Scope:** `src/`, configuration, dependencies, build, tests, and `.agents/` engineering standards
**Method:** Static inspection + executed type-check, lint, build, and dependency audit
**Overall score:** **53 / 100 — Not production-ready**

> This is a heuristic engineering score, not an industry-certified benchmark. Every score below is tied to reproducible evidence. No source files were modified during this assessment.

---

## 1. Executive Summary

The project is a functional React 19 + TypeScript + Vite + MUI university portal with a sensible feature-based direction, route-level code splitting, and a typed API layer. The codebase is small (~10.2k lines across 76 TS/TSX files), has **no import cycles**, and compiles cleanly.

However, three issues prevent any production claim:

1. **A hardcoded `admin` / `admin` authentication backdoor exists in shipped client code** (`src/context/UserProvider.tsx:96-107`). Anyone who reads the bundle can obtain an admin session.
2. **There is no automated test suite** — zero test files and no `test` script.
3. **The dependency tree has 7 known vulnerabilities (6 high, 1 low)**, and TypeScript `strict` mode is disabled.

These are compounded by an unfinished restructure (`src/pages` still outside `src/app/routes`), duplicated axios clients, oversized PDF chunks, and no error boundary.

**Verdict:** good prototype / internal-demo quality. Not acceptable for public production deployment until the critical and high findings are resolved.

---

## 2. Scorecard

| # | Category | Score | Weight | Weighted | Verdict |
|---|----------|------:|-------:|---------:|---------|
| 1 | Architecture | 74 | 15% | 11.10 | Adequate, unfinished |
| 2 | Maintainability | 66 | 15% | 9.90 | Needs work |
| 3 | Complexity | 70 | 10% | 7.00 | Acceptable |
| 4 | Code duplication | 62 | 10% | 6.20 | Needs work |
| 5 | Security | 40 | 20% | 8.00 | **Failing** |
| 6 | Testing | 12 | 15% | 1.80 | **Failing** |
| 7 | Performance | 68 | 10% | 6.80 | Needs work |
| 8 | Technical debt | 52 | 5% | 2.60 | High |
| | **Overall** | **53** | **100%** | **53.40** | **Not production-ready** |

**Thresholds used:** 85–100 production-ready · 70–84 conditionally ready · 55–69 significant work required · 40–54 not production-ready · 0–39 failing.

---

## 3. Critical Issues (fix before any release)

| ID | Severity | Issue | Location |
|----|----------|-------|----------|
| SEC-01 | **CRITICAL** | Hardcoded `admin`/`admin` login fallback grants a local admin session | `src/context/UserProvider.tsx:96-107` |
| SEC-02 | **HIGH** | JWT persisted in `localStorage` (XSS-exfiltratable, no `httpOnly` cookie) | `src/context/UserProvider.tsx:15,74` |
| SEC-03 | **HIGH** | 7 dependency advisories, 6 high (`axios`, `react-router`, `vite`, `nanoid`, `source-map-js`, `follow-redirects`, `dompurify`) | `package-lock.json` |
| TS-01 | **HIGH** | TypeScript `strict` mode is not enabled | `tsconfig.app.json` |
| TEST-01 | **HIGH** | No tests, no test script, no CI test gate | repository-wide |

### SEC-01 — Hardcoded admin backdoor (CRITICAL)

```ts
// src/context/UserProvider.tsx:96-107
if (role !== "admin" || identifier !== "admin" || password !== "admin") throw error;
// Temporary local admin session until the backend exposes role-aware admin login.
setUser({
  id: "local-admin",
  ...
  jwt: "local-admin",
});
```

Any failed login with `admin` / `admin` silently succeeds with `role: "admin"`. Because this is client code, the credentials are visible in the production bundle. The comment calls it temporary; it must not ship.

**Fix:** remove the fallback entirely, implement real admin authentication server-side, and add a test that failed logins never produce a session.

### SEC-02 — JWT in `localStorage` (HIGH)

The token is written to `localStorage` (`UserProvider.tsx:74`) and read on boot (`:15`). Any XSS on the origin can read and exfiltrate it. There is currently no CSP, which increases the blast radius.

**Fix:** prefer a short-lived `httpOnly`, `Secure`, `SameSite` cookie; if bearer tokens must remain, add a strict CSP, token expiry/refresh, and sanitize all rendered content.

### SEC-03 — Vulnerable dependencies (HIGH)

`npm audit` result:

```text
7 vulnerabilities (1 low, 6 high)

axios            high   1.0.0 - 1.19.0      (installed 1.19.0)
react-router     high   8.0.0 - 8.5.0       (installed 8.3.0)
vite             high   8.2.0 - 8.2.2       (installed 8.2.0)
nanoid           high   <3.3.18
source-map-js    high   1.0.0 - 1.2.1
follow-redirects high   1.16.0 - 1.16.1
dompurify        low    <=3.4.16
```

All have `fixAvailable: true` via `npm audit fix`. Advisories include XSS in react-router's `escapeHtml`, open redirect, ReDoS, and prototype pollution.

**Fix:** run `npm audit fix`, re-run the build, and pin patched versions. Re-audit in CI.

### TS-01 — Strict mode disabled (HIGH)

`tsconfig.app.json` enables `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, and `erasableSyntaxOnly`, but **not `"strict": true`**. Therefore `strictNullChecks`, `noImplicitAny`, `strictFunctionTypes`, and related checks are off. The code happens to be free of explicit `any` / `@ts-ignore`, but the compiler is not protecting it.

**Fix:** add `"strict": true`, fix the resulting errors, then keep it enforced.

### TEST-01 — No tests (HIGH)

```text
find ... (*.test.*, *.spec.*, vitest.config.*, jest.config.*, playwright.config.*) -> 0 results
package.json scripts -> dev, build, lint, preview  (no test script)
```

There is no unit, integration, or E2E coverage, and no CI configuration. Auth, API pagination, PDF export, and RBAC are all untested.

**Fix:** add Vitest + React Testing Library for units/components and Playwright for critical flows (login, role-gated admin, professor CRUD). Gate CI on `test` and `tsc`.

---

## 4. Detailed Findings by Category

### 4.1 Architecture — 74/100

**Evidence in favor**
- Clear feature grouping: `src/features/{admin,auth,department,education,home,layout,routing,systems}/components`.
- Route-level lazy loading for all pages in `src/app/router.tsx` (33 route entries).
- Context is split into `state` / `actions` / `meta` (`UserProvider.tsx:122-125`), matching the supplied React 19 composition guidance.
- `graphify-out/GRAPH_REPORT.md`: 615 nodes, 1,383 edges, **no import cycles detected**.
- Typed API modules separated under `src/api/` (552 lines across 5 files).

**Findings**

| ID | Severity | Problem | Evidence |
|----|----------|---------|----------|
| ARCH-01 | MEDIUM | Restructure is half-applied: pages live in `src/pages/**`, not the documented `src/app/routes/**`. The app now has two competing hierarchies. | 33 files under `src/pages`; Phase 1 only moved `App.tsx` and `router.tsx` |
| ARCH-02 | MEDIUM | Five independent axios instances instead of one shared client. | `axios.create` at `authApi.ts:4`, `educationApi.ts:3`, `newsApi.ts:3`, `professorsApi.ts:3`, `researchApi.ts:3` |
| ARCH-03 | LOW | Static domain data (1,465 lines) mixes fixtures with application code and partially duplicates API-backed entities. | `src/data/schedules.ts` (648), `programmes.ts` (264), `news.ts` (165), `curricula.ts` (165), `systems.ts` (148), `department.ts` (75) |
| ARCH-04 | LOW | Provider stack is minimal: language + theme only; no error boundary, query cache, or auth guard layer. | `src/main.tsx`, `src/app/app.tsx` |

### 4.2 Maintainability — 66/100

**Evidence in favor**
- Consistent PascalCase components and named exports.
- 712 lines of project documentation in `.agents/docs/`.
- No `any`, `@ts-ignore`, `@ts-expect-error`, or lint-disable comments in `src/`.
- Unused locals/parameters are compiler-enforced.
- Modern toolchain (TS 6.0.3, React 19.2.8, Vite 8.2.0).

**Findings**

| ID | Severity | Problem | Evidence |
|----|----------|---------|----------|
| MAINT-01 | MEDIUM | Single 773-line translation monolith; imported by 86 modules and pulled into a shared 103.69 kB chunk. | `src/i18n/translations.ts` |
| MAINT-02 | MEDIUM | Several oversized components with many responsibilities. | `ProfessorFormPage.tsx` 613 lines; `TeacherDetailPage.tsx` 518; `SchedulesPage.tsx` 303; `CurriculaPage.tsx` 297; `TeachersPage.tsx` 295 |
| MAINT-03 | LOW | `README.md` is the default Vite template; `.agents/docs` links point to `../apps/react-vite/...` paths that do not exist in this repository. | `README.md`, `.agents/docs/*` |
| MAINT-04 | LOW | Debug statement left in production path. | `src/pages/admin/CreateSchedulePage.tsx:39` |
| MAINT-05 | LOW | Refactor is uncommitted; staged renames and later edits are split across the index/worktree, increasing regression risk. | `git status` |

### 4.3 Complexity — 70/100

**Facts**
- 76 TS/TSX files, 10,222 lines → ~134 lines/file average.
- 48 `useState`, 19 `useEffect` (36 occurrences across files), 8 `useMemo`, 4 `useCallback`, 0 `useReducer`.
- No import cycles.
- Custom recursive form helpers (`getAtPath` / `setAtPath` / `mergeDefaults`) concentrate logic in `ProfessorFormPage.tsx:109-154`.

**Assessment:** most leaf components are small and readable. Complexity is concentrated in the admin form and the three largest pages. No function-level cyclomatic analysis was executed, so this score reflects file size and nesting inspection only.

### 4.4 Code Duplication — 62/100

| ID | Severity | Duplication | Evidence |
|----|----------|-------------|----------|
| DUP-01 | MEDIUM | Five axios clients with near-identical config. | `src/api/*.ts` (5 × `axios.create`) |
| DUP-02 | MEDIUM | `Authorization: Bearer` header repeated inline in 6 call sites while two files define their own `authConfig` helper. | `authApi.ts:50,57,74`; `newsApi.ts:55,66,73`; `professorsApi.ts:157`; `researchApi.ts:76` |
| DUP-03 | LOW | Six CRUD pages repeat the same `useForm` + submit + snackbar/error scaffolding. | 6 files import `useForm` |
| DUP-04 | LOW | Page-hero, list-page, and admin-form layouts are re-implemented per page rather than shared. | `src/pages/mainPages/*`, `src/features/admin/components/*` |

A shared `apiClient` with request/response interceptors and a shared `authConfig` would remove most of DUP-01/02 in one change.

### 4.5 Security — 40/100

**Evidence in favor**
- No `dangerouslySetInnerHTML`, `innerHTML`, `eval(`, or `new Function` in `src/`.
- API calls are typed; auth uses explicit bearer headers rather than ambient globals.
- `localStorage` reads/writes are wrapped in `try/catch`.

**Findings**

| ID | Severity | Problem | Evidence |
|----|----------|---------|----------|
| SEC-01 | CRITICAL | Hardcoded admin backdoor | `UserProvider.tsx:96-107` |
| SEC-02 | HIGH | JWT in `localStorage` | `UserProvider.tsx:15,74` |
| SEC-03 | HIGH | 6 high / 1 low dependency advisories | `npm audit` |
| SEC-04 | MEDIUM | No CSP, security headers, or deployment hardening config in the repo. | No `vercel.json`, `netlify.toml`, `nginx.conf`, `Dockerfile`, or headers config |
| SEC-05 | MEDIUM | Router defines `/admin/*` routes with no route-level authorization; any guard must live inside each page. | `src/app/router.tsx` route table |
| SEC-06 | LOW | External system link uses insecure `http://`. | `src/data/systems.ts:17` |

**Note:** the dev proxy target `http://localhost:3000` in `vite.config.ts` is development-only and is not itself a production issue.

### 4.6 Testing — 12/100

- **0** test/spec files.
- **0** test runners configured (no Vitest, Jest, or Playwright config).
- **0** `test` script in `package.json`.
- **0** CI workflows.
- Only `tsc`, `oxlint`, and `vite build` act as gates.

The 12 points reflect that the type-checker and build do catch some classes of defects (as demonstrated by the earlier MUI type error caught only by `npm run build`).

### 4.7 Performance — 68/100

**Evidence in favor**
- Every page is lazy-loaded via `React.lazy` + dynamic import.
- React Compiler (`babel-plugin-react-compiler`) is enabled.
- Heavy PDF libraries are dynamically imported (`TeacherDetailPage.tsx:167`, `utils/exportTablePdf.ts:30-31`).

**Findings**

| ID | Severity | Problem | Evidence |
|----|----------|---------|----------|
| PERF-01 | MEDIUM | Build emits a chunk-size warning; several chunks exceed 600 kB. | `html2pdf` 735.70 kB, `exportTablePdf` 510.31 kB, `jspdf.es.min` 399.38 kB, `index` 367.87 kB |
| PERF-02 | MEDIUM | Fetching is effect-driven with no cache/deduplication layer; graph analysis flags potential waterfalls and missing dedup. | 36 `useEffect` occurrences; `graphify-out/GRAPH_REPORT.md` hyperedges |
| PERF-03 | LOW | Inputs use `onChange`-style validation patterns that can trigger synchronous re-renders across large forms. | `ProfessorFormPage.tsx` (largest form) |
| PERF-04 | LOW | Translations bundle is shared (103.69 kB) and affects first load. | build output `useLanguage-*.js` |

**Fix priority:** lazy-load PDF export behind an explicit user action (already partly done) and verify the 735 kB html2pdf chunk is never imported on initial pages; split `jspdf`/`autotable` into a dedicated export route or worker.

### 4.8 Technical Debt — 52/100

| ID | Severity | Debt | Evidence |
|----|----------|------|----------|
| DEBT-01 | MEDIUM | Restructure paused after Phase 1; documented target not reached. | `src/pages` still present |
| DEBT-02 | MEDIUM | Dead lint override references files that were moved/deleted. | `.oxlintrc.json:10` → `src/router.tsx`, `src/pages/Redirects.tsx` |
| DEBT-03 | MEDIUM | "Temporary" local admin session is load-bearing. | `UserProvider.tsx:97` |
| DEBT-04 | LOW | Lint config is not type-aware; only 2 rules enabled. | `.oxlintrc.json` |
| DEBT-05 | LOW | Generated artifacts and audit files are untracked/ignored inconsistently. | `graphify-out/`, `opencode.json`, `refactor-audit.md` |
| DEBT-06 | LOW | 28 lint warnings remain (all in one file). | `npx oxlint` |

---

## 5. Verified Checks (executed during this assessment)

| Check | Command | Result |
|-------|---------|--------|
| Type check | `npx tsc -p tsconfig.app.json --noEmit` | **PASS** (exit 0, no output) |
| Lint | `npx oxlint` | **PASS with warnings** — 28 warnings, 0 errors; all 28 are `react(only-export-components)` in `src/app/router.tsx` |
| Build | `npm run build` (`tsc -b && vite build`) | **PASS** in 3.30s; chunk-size warning (>600 kB) |
| Dependency audit | `npm audit` | **FAIL** — 7 vulnerabilities (1 low, 6 high); fixes available |
| Tests | `package.json` / file search | **NOT PRESENT** — no runner, script, or test files |
| Import cycles | `graphify-out/GRAPH_REPORT.md` | **PASS** — "None detected" |
| Source inventory | `find src ...` | 76 TS/TSX files, 10,222 lines, 79 total files |
| Type-safety escapes | ripgrep for `any`, `@ts-ignore`, disables | **PASS** — none found in `src/` |

Installed versions: React `19.2.8`, React Router `8.3.0`, axios `1.19.0`, Vite `8.2.0`, TypeScript `6.0.3`.

---

## 6. Strengths

1. **Clean, modern foundation** — React 19, TS 6, Vite 8, MUI, React Compiler, oxlint.
2. **Route-level code splitting** is applied consistently, not just partially.
3. **No import cycles** and mostly small leaf components.
4. **No unsafe HTML injection** (`dangerouslySetInnerHTML` etc. absent).
5. **Typed API layer** with explicit request/response interfaces.
6. **Documentation exists** (`.agents/docs`, 712 lines) and was partially applied.
7. **Context API is structured** as `state` / `actions` / `meta`, which is the right direction for testability.

---

## 7. Prioritized Improvement Plan

### P0 — Blockers (do first)
1. **Remove SEC-01** hardcoded admin fallback and add a negative login test.
2. **Fix SEC-03** with `npm audit fix`; verify `npm run build` still passes.
3. **Add a test harness** (Vitest + RTL) and a `test` script; cover login, role gating, and one API module.
4. **Enable `"strict": true`** and resolve resulting type errors.

### P1 — High impact
5. **Move JWT out of `localStorage`** to an `httpOnly` cookie, or add a strict CSP plus token expiry/refresh.
6. **Add a shared axios client** with interceptors; delete the five duplicates and inline bearer headers.
7. **Add an error boundary and router `errorElement`** so a render failure does not blank the app.
8. **Add route-level auth guards** for `/admin/*`.

### P2 — Quality
9. Finish the restructure: `src/pages/**` → `src/app/routes/**`.
10. Split `translations.ts` by domain and lazy-load locale dictionaries.
11. Decompose `ProfessorFormPage.tsx`, `TeacherDetailPage.tsx`, and `SchedulesPage.tsx`.
12. Reduce the PDF bundle: keep `html2pdf`/`jspdf` out of any initial route; consider a Web Worker.
13. Replace effect-based fetching with a cache layer (TanStack Query or a small dedup hook).

### P3 — Hygiene
14. Fix `.oxlintrc.json` dead override and enable type-aware linting.
15. Add skip link + `<main>` landmark; audit all 27 `IconButton`s for `aria-label`.
16. Sync `<html lang>` with the language provider.
17. Replace the default Vite `README.md`; fix dead paths in `.agents/docs`.
18. Commit or explicitly discard the in-progress refactor and remove stray `console.log`.

---

## 8. Scoring Rationale (summary)

- **Architecture (74):** good feature separation and lazy routes, but two competing directory hierarchies and five API clients.
- **Maintainability (66):** consistent style and docs, offset by a translation monolith, huge components, and a default README.
- **Complexity (70):** small average file size and no cycles, but three 300–600-line components and recursive form helpers.
- **Duplication (62):** repeated axios setup, auth headers, and CRUD scaffolding.
- **Security (40):** a critical auth backdoor, JWT in `localStorage`, six high CVEs, and no hardening config. This category caps the overall score.
- **Testing (12):** effectively absent.
- **Performance (68):** strong code splitting, undermined by 400–735 kB PDF chunks and uncached effect fetching.
- **Technical debt (52):** unfinished restructure, dead config, temporary auth hack, and uncommitted work.

---

## 9. Limitations

- No runtime/browser profiling, Lighthouse run, or penetration test was performed.
- No function-level cyclomatic-complexity tool was run; complexity is inferred from file size, hook counts, and structure.
- Accessibility findings are static-inspection based; no screen-reader or axe run was executed.
- `npm audit` reflects the advisory database at assessment time (2026-12-03).
- Scores are a weighted heuristic for triage, not a certification.

---

*Generated from direct source inspection and executed checks. No application source code was modified.*
