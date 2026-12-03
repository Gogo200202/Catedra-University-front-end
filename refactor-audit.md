# Refactor Audit — `react-best-practices` + `composition-patterns` + `web-design-guidelines`

**Scope:** all 76 `.ts`/`.tsx` files under `src/`. 52 files have findings; 24 pass.
**Context applied:** Vite SPA (not Next.js), React 19.2, React Compiler enabled via `vite.config.ts:9`. Next-only rules (server actions, RSC, `next/dynamic`) are skipped; compiler-managed `memo`/static-JSX hoisting is not flagged.
**Invariant for every rewrite below:** keep the same backend API calls, the same state logic/outcomes, and the same rendered UI behavior. Rewrites are structural, presentational, or caching/deduplication only.

**Priority key**
- **High** — user-visible breakage, data loss/desync, broken validation/actions, or CRITICAL async waterfalls.
- **Medium** — a11y/semantics, form correctness, re-render churn, composition, deduplication, URL state.
- **Low** — bundle-import hygiene, minor typography/copy/formatting.

---

## High

### `src/pages/admin/ProfessorFormPage.tsx`
- ⛔ **BLOCKED BY INVARIANT** `:170-176,181-217,233,302-304,446` — form values are split between `values` state and a `pendingValues` ref; typing writes only the ref, and `structureRevision` is used as `key` on the whole tree to force remounts. Converting to one controlled form state changes the form's state logic.
- ⛔ **BLOCKED BY INVARIANT** `:259-274,325-348` (keys at `:260,326`) — `key={index}` on rows with uncontrolled `defaultValue` inputs reuses the wrong DOM node after a row is deleted. Stable ids + controlled inputs change state logic.
- ⛔ **BLOCKED BY INVARIANT** `:262-270,329-337` — remove-row `IconButton`s delete immediately with no confirmation or undo. Adding a confirm/undo step changes interaction behavior.
- ⛔ **BLOCKED BY INVARIANT** `:181-210` — fetch effect depends on unstable `t`; switching language refetches and resets the form. SWR/provider caching changes fetch count and state timing.
- ⛔ **BLOCKED BY INVARIANT** `:154-164,182,210,380,417,434,447,449,471` — `mode` union + `embedded` boolean + optional `professorId`/`returnTo` form a mode/layout matrix. Explicit variants change the component tree and consumer APIs.
- ⛔ **DEFERRED (behavior-neutral but high-risk)** `:219-372` — six field-factory helpers declared inside the component. Hoisting them to module scope would require threading closure state through props inside the same stateful form; not applied under the strict invariant.

### `src/components/shared/HeadOfDeptCard.tsx`
- ✅ **DONE** `:32-37` — pages 2..N are fetched sequentially in an `await` loop; only page 1 is a prerequisite (N+1 waterfall). **Rewrite:** after `firstPage`, `Promise.all` the remaining page requests and `flatMap` results in order; keep the first call, selection logic, and cancellation guard.

### `src/components/layout/AuthDialog.tsx`
- ⛔ **BLOCKED BY INVARIANT** `:71,82,90` — `{...register(...)}` is spread onto MUI `TextField`; the forwarded ref lands on the root `FormControl`. Switching to `Controller`/`useController` changes form state wiring.
- ⛔ **BLOCKED BY INVARIANT** `:67` — `Dialog` has no `DialogTitle`/`aria-labelledby`. Adding a visible title changes rendered UI.

### `src/utils/exportTablePdf.ts`
- ✅ **DONE** `:29` — `loadRobotoBase64()` is awaited *after* the independent dynamic imports. **Rewrite:** add it as a third entry in the existing `Promise.all` and destructure `font`; keep the same font data and PDF output.

### `src/pages/detail/NewsDetailPage.tsx`
- ⛔ **BLOCKED BY INVARIANT** `:140` — destructive delete confirmation uses the “Back to all news” message instead of naming the destructive action. Changing the confirmation copy changes visible UI.

---

## Medium

### Context, state, and React 19 APIs
- ✅ **DONE** `src/context/UserContext.ts:18` — flat context mixes state and actions; reshape to `{ state, actions, meta }` and adapt `useUser()` back to the current flat consumer API.
- ⛔ **BLOCKED BY INVARIANT** `src/context/UserProvider.tsx:9` — unversioned localStorage keys; version the prefix (e.g. `cst.user.v1.`) and migrate/clear legacy keys, preserving the same fields. Changing the key would change persisted session state.
- ✅ **DONE** `src/context/UserProvider.tsx:51` — mount-only effect reads `user?.jwt` with `[]` deps and an eslint suppression (stale-closure risk); capture the initial JWT in a ref/constant and drop the suppression.
- ✅ **DONE** `src/context/useUser.ts:6`, `src/i18n/useLanguage.ts:5`, `src/theme/useThemeMode.ts:5` — `useContext()` in React 19; replace with `use(...)` and keep the existing null guards.
- ✅ **DONE** `src/i18n/LanguageContext.ts:4`, `src/theme/ThemeContext.ts:5` — flat context interfaces; add `{ state, actions, meta }` contracts and adapters that preserve the current hook APIs.
- ✅ **PARTIAL** / ⛔ **BLOCKED BY INVARIANT** `src/theme/AppThemeProvider.tsx:10,19` — unguarded/unversioned localStorage read and a storage write inside a state-updater function (StrictMode double-invocation). **DONE:** `try/catch` around read/write, pure updater, persist in `useEffect([mode])`, deep imports. **BLOCKED:** versioning the storage key would change persisted theme state.

### Composition / boolean variants
- ⛔ **BLOCKED BY INVARIANT** `src/pages/components/AdminFormShell.tsx:11-12,49` — `embedded` boolean switches the whole layout; extract `EmbeddedAdminFormShell` and `AdminFormShell` over a shared form. Keep `onSubmit`, `submitDisabled`, labels, and children. Splitting the component changes the component tree and consumer imports.
- ⛔ **BLOCKED BY INVARIANT** `src/pages/admin/CreateStudentAccountPage.tsx:15` — `embedded` boolean toggles layout via the shell; expose explicit page/embedded variants. Keep all API and form logic. Changes the rendered component tree.

### Fetch effects without deduplication
Each uses a mount/param-driven `useEffect` fetch with no cache, so remounts and overlapping navigations issue duplicate requests. **Uniform rewrite:** use `useSWR` with the key shown, derive loading/error/empty UI from SWR state, and keep the existing request parameters, mapping, and render branches. **All items below in this section are ⛔ BLOCKED BY INVARIANT:** SWR changes fetch timing/count and state logic.
- ⛔ **BLOCKED** `src/pages/components/ProgrammesLevelPage.tsx:34-49` → `useSWR(['education'], fetchEducation)`.
- ⛔ **BLOCKED** `src/pages/mainPages/NewsPage.tsx:37-53` → `useSWR(['news-issues', page], () => fetchNewsIssues(page, PAGE_SIZE))`.
- ⛔ **BLOCKED** `src/pages/mainPages/ProjectsPage.tsx:30-46` → `useSWR(['projects', q, page], fetchResearchProjects)`.
- ⛔ **BLOCKED** `src/pages/mainPages/PublicationsPage.tsx:35-65` → `useSWR(['publications', q, year, page], fetchPublications)`.
- ⛔ **BLOCKED** `src/pages/mainPages/TeachersPage.tsx:73-90` → `useSWR(['professors', page, debouncedQuery], fetchProfessors)`; keep the debounce effect.
- ⛔ **BLOCKED** `src/pages/detail/EducationDegreeDetailPage.tsx:140-155` → `useSWR(['education'], fetchEducation)`.
- ⛔ **BLOCKED** `src/pages/detail/NewsDetailPage.tsx:19-34` → `useSWR(['news-issue', id], ...)`.
- ⛔ **BLOCKED** `src/pages/detail/ProjectDetailPage.tsx:16-40` → `useSWR(['research-project', id], ...)`.
- ⛔ **BLOCKED** `src/pages/detail/PublicationDetailPage.tsx:16-40` → `useSWR(['publication', id], ...)`.
- ⛔ **BLOCKED** `src/pages/detail/TeacherDetailPage.tsx:100-124` → `useSWR(['professor', id], ...)`.
- ⛔ **BLOCKED** `src/pages/admin/EditEventPage.tsx:44-63` → `useSWR(['newsIssue', id], ...)`; keep `reset({...})` mapping and catch message.
- ⛔ **BLOCKED** `src/components/shared/HeadOfDeptCard.tsx:28-50` → `useSWR('professors:all', fetchAllPages)`, deriving the selected professor during render.

### Other effect/render issues
- ✅ **DONE** `src/components/home/HeroSlider.tsx:45-51` — `activeIndex` in deps tears down and restarts the 6s timer on every slide change; use `[]` deps with the existing functional updater, preserving cleanup and manual `goTo`.
- ⛔ **BLOCKED BY INVARIANT** `src/pages/detail/EducationDegreeDetailPage.tsx:140` — fetch runs even for invalid `config`/`degreeName`; adding an early guard would remove a backend request.
- ✅ **DONE** `src/components/education/ProgrammeLevelSection.tsx:17,21-22` — the same `programmes.filter(...)` runs twice; compute `levelProgrammes` once and reuse for count and map.

### Forms, accessibility, and interaction
- ✅ **PARTIAL** / ⛔ **BLOCKED BY INVARIANT** `src/pages/mainPages/AccountPage.tsx:66-94,106,113,123` — no pending/disabled state during `updateCurrentUser`; inputs lack `autoComplete`, photo URL lacks `type="url"`/`spellCheck=false`. **DONE:** `role="status"` on success, `autoComplete` on name/email/photo, `spellCheck: false` on email/photo. **BLOCKED:** disabling submit during request changes interaction; `type="url"` changes browser validation/UI.
- ✅ **DONE** `src/pages/mainPages/ContactsPage.tsx:107-124` — controls lack `autoComplete`; email lacks `spellCheck=false`. Added attributes and `role="status"` on success; `handleSubmit`/reset unchanged.
- ⛔ **BLOCKED BY INVARIANT** `src/pages/mainPages/CurriculaPage.tsx:209,283-289` — expanded panel state not in URL; `clickable` Chip has no handler (dead interactive control). URL sync changes routing state; removing/wiring the Chip changes interaction.
- ⛔ **BLOCKED BY INVARIANT** `src/pages/mainPages/NewsPage.tsx:32,21-27,88-89,145` — page not in URL; manually assembled date; no empty state; unbounded description. URL sync, date-format change, empty copy, and clamping all change behavior/UI.
- ✅ **PARTIAL** / ⛔ **BLOCKED BY INVARIANT** `src/pages/mainPages/ProjectsPage.tsx:25-26,62-68,123-125` — search/page not in URL; search input lacks `name`/`autoComplete`; long description can overflow. **DONE:** `name`, `aria-label`, `autoComplete="off"` on search. **BLOCKED:** URL sync and visible clamping/breaking.
- ✅ **PARTIAL** / ⛔ **BLOCKED BY INVARIANT** `src/pages/mainPages/PublicationsPage.tsx:29-31,86-92,160-167` — filters/search/page not in URL; search input lacks `name`/`autoComplete`; long row text can overflow. **DONE:** `name`, `aria-label`, `autoComplete="off"` on search, `.toSorted()`. **BLOCKED:** URL sync and visible clamping/breaking.
- ⛔ **BLOCKED BY INVARIANT** `src/pages/mainPages/SchedulesPage.tsx:235` — expanded programme not in URL; syncing `?programme=` changes routing state.
- ✅ **PARTIAL** / ⛔ **BLOCKED BY INVARIANT** `src/pages/mainPages/TeachersPage.tsx:61-64,118-133` — query/position/page not in URL; search is placeholder-only (no label, `name`, or `autoComplete`). **DONE:** `aria-label`, `name`, `autoComplete="off"` via `slotProps.htmlInput`. **BLOCKED:** URL sync changes routing state.
- ✅ **DONE** `src/pages/mainPages/HomePage.tsx:9` — nested `<main>`; `RootLayout.tsx:31` already renders one. Use a plain `Box` and keep section order.
- ✅ **DONE** `src/pages/mainPages/NotFoundPage.tsx:11,22` — two `h1`s. Decorative `404` is now `component="div"` + `aria-hidden`; translated title remains the only `h1`.
- ✅ **DONE** `src/pages/admin/AdminPanelPage.tsx:67` — `variant="h6"` title under the page `h1`; add `component="h2"`.
- ✅ **PARTIAL** / ⛔ **BLOCKED BY INVARIANT** `src/pages/admin/CreateEventPage.tsx:40-44,82-86,93-144,140-144` — submit stays enabled during `createNewsIssue`; success `Alert` is assertive; no inline errors; `imageUrl` lacks `type="url"`/`autoComplete`. **DONE:** `role="status"` on success, `autoComplete="off"` on `imageUrl`. **BLOCKED:** disabling submit, inline error text, `type="url"` (browser validation changes UI).
- ✅ **PARTIAL** / ⛔ **BLOCKED BY INVARIANT** `src/pages/admin/CreateSchedulePage.tsx:42-87,82-87` — `required` fields show no inline errors; `academicYear` lacks `autoComplete`/example placeholder. **DONE:** `autoComplete="off"`. **BLOCKED:** inline error text and placeholder (visible copy).
- ✅ **PARTIAL** / ⛔ **BLOCKED BY INVARIANT** `src/pages/admin/CreateStudentAccountPage.tsx:56,58-70,65-70` — success `Alert` assertive; required fields without inline errors; `facultyNumber` lacks `autoComplete`/`spellCheck`. **DONE:** `role="status"` on success, `autoComplete="off"`, `spellCheck: false`. **BLOCKED:** inline error text.
- ✅ **PARTIAL** / ⛔ **BLOCKED BY INVARIANT** `src/pages/admin/EditEventPage.tsx:44-63,66-70,67,69,108-111,119-170,166-170` — refetch-on-language-change; enabled submit during update; edit screen titled/labelled “Create”; success says “created successfully”; assertive success alert; no inline errors; URL field type. **DONE:** success alert `role="status"`, `autoComplete="off"` on URL field, duplicate imports consolidated (no behavior change). **BLOCKED:** SWR refetch change, disabling submit, visible title/copy changes, inline error text, `type="url"`.
- ✅ **PARTIAL** / ⛔ **BLOCKED BY INVARIANT** `src/pages/admin/ProfessorFormPage.tsx:368,454,456,472-487,219-237,291-308,463,426-428,170-217` — heading skips levels; success/progress alerts assertive; account fields lack `name`/`spellCheck`/inline errors; generated fields lack `name`/`autoComplete`; URL field uses text type; bare spinner with no “Loading…”; no unsaved-changes guard. **DONE:** `component="h2"`, `role="status"` on success/progress, `name`/`autoComplete`/`spellCheck` attributes, `aria-label="Loading…"`. **BLOCKED:** inline errors, `type="url"` (browser validation changes visible behavior), unsaved-changes guard (changes navigation behavior).
- ✅ **DONE** `src/pages/detail/EducationDegreeDetailPage.tsx:180,185` — duplicate `h1` with `PageHero`; set `component="h2"` on the degree title. Styling preserved via `variant="h4"`.
- ✅ **PARTIAL** / ⛔ **BLOCKED BY INVARIANT** `src/pages/detail/ProgrammeDetailPage.tsx:41,44,121` — not-found branch renders `h5` with no `h1`; both back links lack hover feedback. **DONE:** `component="h1"` on the not-found title (styling preserved). **BLOCKED:** hover underline changes visible styling.
- ⛔ **BLOCKED BY INVARIANT** `src/pages/detail/ProjectDetailPage.tsx:57-71,119-123` — failed-state back link lacks hover; no empty state for `paragraphs`. Hover styling and added empty copy change visible UI.
- ⛔ **BLOCKED BY INVARIANT** `src/pages/detail/PublicationDetailPage.tsx:57-71,124-128` — same hover and empty-state fixes; keeping DOI/URL/PDF links unchanged does not offset the visible UI changes.
- ✅ **DONE** `src/components/education/ProgrammeLevelSection.tsx:65` — `subtitle1` renders `h6` under an existing `h2`; add `component="h3"`.
- ⛔ **BLOCKED BY INVARIANT** `src/components/home/HeroSlider.tsx:39,45-51,118` — 6s autoplay has no pause control and no reduced-motion handling; CTA uses `href="#"` (dead target). Adding a pause button changes visible UI; wiring the CTA changes navigation behavior. **DONE separately:** `[]` effect deps and `textWrap: "balance"`.
- ✅ **DONE** `src/components/home/ProgrammesSection.tsx:51,91` — subtitle renders `h6` as a heading; card title `h6` under section `h2`. Add `component="p"` and `component="h3"`.
- ⛔ **BLOCKED BY INVARIANT** `src/components/home/WelcomeSection.tsx:34-43` — `component="a" href="/about"` forces a full SPA reload; using `component={Link}` changes navigation behavior.
- ✅ **PARTIAL** / ⛔ **BLOCKED BY INVARIANT** `src/components/layout/AuthDialog.tsx:76-83,92-94` — identifier lacks `spellCheck=false`; no spinner or pending copy during login. **DONE:** `slotProps={{ htmlInput: { spellCheck: false } }}`. **BLOCKED:** spinner and “Logging in…” copy change visible UI.
- ✅ **PARTIAL** / ⛔ **BLOCKED BY INVARIANT** `src/components/layout/Footer.tsx:52-60,45,65,86,97,101` — social `IconButton`s have labels but no `href`/`onClick` (inert) and no hover; three `h6`s with no `h2` ancestor; phone/email are plain text. **DONE:** `component="h2"` on all three headings. **BLOCKED:** wiring/removing social buttons, hover styling, and `mailto:`/`tel:` links change visible UI/interaction.
- ✅ **PARTIAL** / ⛔ **BLOCKED BY INVARIANT** `src/components/layout/Header.tsx:53,54-56` — search `InputBase` has no accessible label/`name`/`type="search"`; search button has `aria-label` but no handler (control is inert). **DONE:** `aria-label` and `name` via `slotProps.htmlInput`. **BLOCKED:** `type="search"` can add browser-provided UI; adding a submit handler changes behavior.
- ✅ **PARTIAL** / ⛔ **BLOCKED BY INVARIANT** `src/components/layout/NavBar.tsx:165-172,198-205,215,224,140` — dropdown trigger lacks `aria-haspopup/expanded/controls`; active state lacks `aria-current="page"`; drawer lacks `overscroll-behavior: contain`; close handler is on `<List>` (a `<ul>`); `aria-label="menu"` is hardcoded English. **DONE:** all ARIA attributes, `overscrollBehavior: "contain"`, `t("nav.menu")` (with new `nav.menu` key in both locales). **BLOCKED:** moving the close handler from `<List>` to each `ListItemButton` changes the clickable area/behavior.
- ✅ **DONE** `src/components/layout/PageHero.tsx:29-33` — subtitle `variant="subtitle1"` renders `h6` under `h1`; add `component="p"`.
- ✅ **PARTIAL** / ⛔ **BLOCKED BY INVARIANT** `src/components/layout/RootLayout.tsx:31,10-16,21-23` — no skip link and `<main>` has no id; `PageFallback` spinner has no status announcement; scroll-to-top ignores hash targets and the sticky AppBar offset. **DONE:** `aria-label="Loading…"` on the spinner. **BLOCKED:** skip link (visible on focus), `id` without the link, hash-aware scrolling (changes navigation behavior).
- ✅ **PARTIAL** / ⛔ **BLOCKED BY INVARIANT** `src/components/layout/TopBar.tsx:60,63,91-109` — standalone Facebook icon is inert/decorative; `aria-label="Toggle color mode"` is hardcoded English; active language is visual-only. **DONE:** translated theme-mode label (new `theme.toggleMode` key in both locales), `aria-pressed`, and language-button labels. **BLOCKED:** wrapping the Facebook icon in a real link changes visible UI/interaction.
- ✅ **PARTIAL** `src/components/shared/HeadOfDeptCard.tsx:78,81,52-58` — name `h6` and `subtitle2` also render `h6` under a section `h2`; loading spinner unlabeled. **DONE:** `component="h3"`/`"p"`, `aria-label="Loading…"` on the spinner, lazy/intrinsic image attributes. **NOT NEEDED:** `role="status"` wrapper would add no visible change but the labeled spinner already exposes status.

---

## Low

### Cross-cutting: barrel imports (`bundle-barrel-imports`)
In a Vite SPA there is no Next.js `optimizePackageImports`; root imports pull large re-export graphs. **Uniform rewrite:** replace each root import with direct subpath imports, e.g. `import Box from "@mui/material/Box"` and `import Add from "@mui/icons-material/Add"`. JSX, props, and logic stay identical. Named imports from `@mui/x-data-grid` are already fine.

- ✅ **DONE** `src/theme/AppThemeProvider.tsx:2`
- ✅ **DONE** `src/components/education/ProgrammeLevelSection.tsx:1`
- ✅ **DONE** `src/components/home/HeroSlider.tsx:2-3`
- ✅ **DONE** `src/components/home/ProgrammesSection.tsx:1-2`
- ✅ **DONE** `src/components/home/SystemsLinks.tsx:1-2`
- ✅ **DONE** `src/components/home/WelcomeSection.tsx:1-2`
- ✅ **DONE** `src/components/layout/AuthDialog.tsx:3`
- ✅ **DONE** `src/components/layout/Footer.tsx:1-11`
- ✅ **DONE** `src/components/layout/Header.tsx:1-2`
- ✅ **DONE** `src/components/layout/NavBar.tsx:2-19`
- ✅ **DONE** `src/components/layout/PageHero.tsx:1`
- ✅ **DONE** `src/components/layout/RootLayout.tsx:3`
- ✅ **DONE** `src/components/layout/TopBar.tsx:1-2`
- ✅ **DONE** `src/components/shared/HeadOfDeptCard.tsx:2-3`
- ✅ **DONE** `src/pages/components/AdminFormShell.tsx:2`
- ✅ **DONE** `src/pages/components/ProgrammesLevelPage.tsx:2`
- ✅ **DONE** `src/pages/components/SystemServicePage.tsx:1-2`
- ✅ **DONE** `src/pages/mainPages/AboutPage.tsx:1-2`
- ✅ **DONE** `src/pages/mainPages/AccountPage.tsx:2`
- ✅ **DONE** `src/pages/mainPages/CareerCentrePage.tsx:1-2`
- ✅ **DONE** `src/pages/mainPages/ContactsPage.tsx:3-15`
- ✅ **DONE** `src/pages/mainPages/CurriculaPage.tsx:2-13,19`
- ✅ **DONE** `src/pages/mainPages/EducationPage.tsx:1`
- ✅ **DONE** `src/pages/mainPages/EPublishingPage.tsx:1-2`
- ✅ **DONE** `src/pages/mainPages/HomePage.tsx:1`
- ✅ **DONE** `src/pages/mainPages/JournalPage.tsx:1-2`
- ✅ **DONE** `src/pages/mainPages/NewsPage.tsx:2-11`
- ✅ **DONE** `src/pages/mainPages/NotFoundPage.tsx:1`
- ✅ **DONE** `src/pages/mainPages/ProjectsPage.tsx:2-13`
- ✅ **DONE** `src/pages/mainPages/PublicationsPage.tsx:2-14`
- ✅ **DONE** `src/pages/mainPages/SchedulesPage.tsx:2-13,24`
- ✅ **DONE** `src/pages/mainPages/TeachersPage.tsx:2-17`
- ✅ **DONE** `src/pages/detail/EducationDegreeDetailPage.tsx:2-15,18`
- ✅ **DONE** `src/pages/detail/NewsDetailPage.tsx:2-3`
- ✅ **DONE** `src/pages/detail/ProgrammeDetailPage.tsx:2-3`
- ✅ **DONE** `src/pages/detail/ProjectDetailPage.tsx:2-3`
- ✅ **DONE** `src/pages/detail/PublicationDetailPage.tsx:2-3`
- ✅ **DONE** `src/pages/detail/TeacherDetailPage.tsx:3-20`
- ✅ **DONE** `src/pages/admin/AdminPanelPage.tsx:1-2`
- ✅ **DONE** `src/pages/admin/CreateEventPage.tsx:2`
- ✅ **DONE** `src/pages/admin/CreateSchedulePage.tsx:2`
- ✅ **DONE** `src/pages/admin/CreateStudentAccountPage.tsx:2`
- ✅ **DONE** `src/pages/admin/EditEventPage.tsx:2`
- ✅ **DONE** `src/pages/admin/ProfessorFormPage.tsx:18-19`

### Other low-priority items
- ✅ **DONE** `src/pages/mainPages/PublicationsPage.tsx:50,53` and `src/pages/detail/EducationDegreeDetailPage.tsx:175` — in-place `.sort()`; use `.toSorted()` on the already-new arrays.
- ✅ **DONE** `src/components/home/HeroSlider.tsx:90-102` — large `h1` lacks `text-wrap: balance`; add `textWrap: "balance"`.
- ⛔ **BLOCKED BY INVARIANT** `src/components/layout/Footer.tsx:112` — hardcoded `© 2026`; using `new Date().getFullYear()` changes visible copy in future years.
- ⛔ **BLOCKED BY INVARIANT** `src/components/layout/Header.tsx:26-38` — home link lacks hover feedback; adding `&:hover` changes visible styling on hover.
- ⛔ **BLOCKED BY INVARIANT** `src/pages/detail/ProgrammeDetailPage.tsx:44,121`, `src/pages/detail/ProjectDetailPage.tsx:57-71`, `src/pages/detail/PublicationDetailPage.tsx:57-71` — failed-state back links lack hover underline; adding it changes visible hover styling.
- ✅ **DONE** `src/pages/mainPages/TeachersPage.tsx:211-214` and `src/pages/detail/TeacherDetailPage.tsx:241` — `Avatar` images have CSS size but no intrinsic dimensions; add `imgProps={{ width, height }}`.
- ⛔ **BLOCKED BY INVARIANT** `src/pages/detail/TeacherDetailPage.tsx:467` and `src/pages/admin/ProfessorFormPage.tsx:255,321` — numeric counts without `fontVariantNumeric: "tabular-nums"`; adding it changes rendered typography.

---

## Files with no findings (24)

`src/api/authApi.ts`, `src/api/educationApi.ts`, `src/api/newsApi.ts`, `src/api/professorsApi.ts`, `src/api/researchApi.ts`, `src/App.tsx`, `src/main.tsx`, `src/router.tsx`, `src/theme.ts`, `src/data/curricula.ts`, `src/data/department.ts`, `src/data/news.ts`, `src/data/programmes.ts`, `src/data/schedules.ts`, `src/data/systems.ts`, `src/i18n/AppLanguageProvider.tsx`, `src/i18n/translations.ts`, `src/pages/admin/CreateTeacherPage.tsx`, `src/pages/admin/EditTeacherPage.tsx`, `src/pages/components/Redirects.tsx`, `src/pages/mainPages/BachelorProgrammesPage.tsx`, `src/pages/mainPages/DoctoralProgrammesPage.tsx`, `src/pages/mainPages/MasterProgrammesPage.tsx`, `src/pages/mainPages/UmisPage.tsx`.

Out-of-scope observations noted during the audit but not part of the three rule sets: `src/pages/admin/EditEventPage.tsx:7,10` imports the same module twice; `src/pages/admin/CreateSchedulePage.tsx:38` only `console.log`s instead of persisting; `src/pages/admin/EditEventPage.tsx:102`'s navigation timer is not cleared on unmount.
