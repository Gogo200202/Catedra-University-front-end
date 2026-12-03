# Graph Report - Catedra University front-end  (2026-12-03)

## Corpus Check
- Corpus is ~37,587 words - fits in a single context window. You may not need a graph.

## Summary
- 615 nodes · 1383 edges · 39 communities (28 shown, 11 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Academic Data & Curricula
- Homepage & Shared Components
- Professor Management
- Research Publications
- Schedule Management
- Education Programmes
- Authentication & User Context
- System Service Pages
- Docs & Refactor Audit
- App Shell, Theme & i18n
- Dev Dependencies
- App TypeScript Config
- Admin Forms & Events
- Runtime Dependencies
- News Management
- Node TypeScript Config
- Misc Routes & Pages
- Teachers Directory
- PDF Export Utilities
- Account & Admin Panel
- Social Icon Sprite
- Oxlint Configuration
- Vite Build Configuration
- OpenCode MCP Config
- Favicon Asset
- NPM Scripts
- React Logo Asset
- Vite Logo Asset
- Root TypeScript Config
- Oxc Plugin
- Oxlint Rules
- SWC Plugin
- Accessibility Audit Notes
- Context API Audit
- Programme & Hero Audit
- Hero Image Asset
- Image Dimensions Audit
- Main Landmark Audit

## God Nodes (most connected - your core abstractions)
1. `useLanguage()` - 85 edges
2. `@mui/material` - 47 edges
3. `react` - 38 edges
4. `PageHero()` - 36 edges
5. `react-router` - 29 edges
6. `@mui/icons-material` - 28 edges
7. `Lang` - 25 edges
8. `TranslationKey` - 25 edges
9. `ProfessorFormPage()` - 22 edges
10. `useUser()` - 21 edges

## Surprising Connections (you probably didn't know these)
- `SystemFeature` --references--> `Lang`  [EXTRACTED]
  src/data/systems.ts → src/i18n/translations.ts
- `SystemService` --references--> `Lang`  [EXTRACTED]
  src/data/systems.ts → src/i18n/translations.ts
- `ProgrammeLevelSection()` --calls--> `useLanguage()`  [EXTRACTED]
  src/features/education/components/ProgrammeLevelSection.tsx → src/i18n/useLanguage.ts
- `JobOffer` --references--> `Lang`  [EXTRACTED]
  src/pages/mainPages/CareerCentrePage.tsx → src/i18n/translations.ts
- `NotFoundPage()` --calls--> `useLanguage()`  [EXTRACTED]
  src/pages/mainPages/NotFoundPage.tsx → src/i18n/useLanguage.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Async fetch waterfalls and deduplication under the behavior invariant** — refactor_audit_invariant, refactor_audit_sequential_pagination_waterfall, refactor_audit_pdf_font_loading_waterfall, refactor_audit_fetch_effects_without_deduplication [INFERRED 0.75]
- **React 19 context and persisted-state migration** — refactor_audit_react19_use_api, refactor_audit_context_state_actions_meta, refactor_audit_localstorage_versioning, refactor_audit_scope [INFERRED 0.75]
- **Behavior-preserving refactor constraints that block rewrites** — refactor_audit_invariant, refactor_audit_blocked_by_invariant, refactor_audit_boolean_variant_composition, refactor_audit_url_state_sync, refactor_audit_inert_controls [INFERRED 0.75]
- **Favicon SVG Composition** — public_favicon_svg_root, public_favicon_background_rect, public_favicon_white_building_glyph [EXTRACTED 1.00]
- **Icon sprite symbols** — public_icons_bluesky_icon, public_icons_discord_icon, public_icons_documentation_icon, public_icons_github_icon, public_icons_social_icon, public_icons_x_icon [EXTRACTED 1.00]
- **Social platform icon symbols** — public_icons_bluesky_icon, public_icons_discord_icon, public_icons_github_icon, public_icons_x_icon [INFERRED 0.85]
- **Purple outline stroke icon symbols** — public_icons_documentation_icon, public_icons_social_icon [INFERRED 0.85]
- **Iconify React atom logo asset** — src_assets_react_react_logo, src_assets_react_react, src_assets_react_atom_symbol [INFERRED 0.85]

## Communities (39 total, 11 thin omitted)

### Community 0 - "Academic Data & Curricula"
Cohesion: 0.06
Nodes (43): CurriculaPage, CurriculumCourse, CurriculumSemester, kstBachelorCurriculum, kstDoctoralCurriculum, kstMasterCurriculum, accreditationItems, historyMilestones (+35 more)

### Community 1 - "Homepage & Shared Components"
Cohesion: 0.09
Nodes (39): @mui/icons-material, react-router, fetchProfessors(), AdminFormShellProps, AuthDialog(), handleClose(), handleFormSubmit(), submitLogin() (+31 more)

### Community 2 - "Professor Management"
Cohesion: 0.08
Nodes (43): api, BilingualText, createProfessor(), CreateProfessorPayload, deleteProfessor(), fetchProfessor(), FetchProfessorsParams, PaginatedProfessors (+35 more)

### Community 3 - "Research Publications"
Cohesion: 0.07
Nodes (32): api, authConfig(), createPublication(), createResearchProject(), deletePublication(), deleteResearchProject(), fetchPublication(), fetchPublications() (+24 more)

### Community 4 - "Schedule Management"
Cohesion: 0.07
Nodes (33): CreateSchedulePage, ACADEMIC_YEAR, buildSchedule(), cnsSemesters, ctcsSemesters, DayPlan, kstSemesters, labRooms (+25 more)

### Community 5 - "Education Programmes"
Cohesion: 0.11
Nodes (28): api, EducationClass, EducationDegree, EducationDocument, EducationSemester, EducationStudy, fetchEducation(), getEducationClassName() (+20 more)

### Community 6 - "Authentication & User Context"
Cohesion: 0.11
Nodes (23): api, AuthResponse, CreateAccountPayload, CreatedAccount, fetchCurrentUser(), loginProfessor(), loginUser(), UpdateMePayload (+15 more)

### Community 7 - "System Service Pages"
Cohesion: 0.13
Nodes (21): @mui/material, CareerCentrePage, ContactsPage, EPublishingPage, JournalPage, SystemFeature, SystemId, SystemService (+13 more)

### Community 8 - "Docs & Refactor Audit"
Cohesion: 0.09
Nodes (26): Department of Computer Systems and Technologies — TU Gabrovo site identity, /favicon.svg icon link, /src/main.tsx module script, Roboto web font loading from Google Fonts, #root mount element, Vite HTML entry document, React Compiler enabled in the template, React + TypeScript + Vite minimal template (+18 more)

### Community 9 - "App Shell, Theme & i18n"
Cohesion: 0.11
Nodes (14): react, App(), router, AppLanguageProvider(), AppThemeProvider(), getInitialMode(), createAppTheme(), ThemeActions (+6 more)

### Community 10 - "Dev Dependencies"
Cohesion: 0.13
Nodes (21): devDependencies, @babel/core@^7.29.7, babel-plugin-react-compiler@^1.0.0, oxlint@^1.75.0, @types/babel__core@^7.20.5, @types/node@^24.13.3, @types/react@^19.2.17, @types/react-dom@^19.2.3 (+13 more)

### Community 11 - "App TypeScript Config"
Cohesion: 0.10
Nodes (19): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+11 more)

### Community 12 - "Admin Forms & Events"
Cohesion: 0.17
Nodes (15): react-hook-form@^7.86.0, react-hook-form, createAccount(), createNewsIssue(), updateNewsIssue(), CreateEventPage, CreateStudentAccountPage, EditEventPage (+7 more)

### Community 13 - "Runtime Dependencies"
Cohesion: 0.11
Nodes (18): dependencies, axios@^1.19.0, @emotion/react@^11.14.0, @emotion/styled@^11.14.1, html2pdf.js@^0.14.0, @mui/icons-material@^9.3.1, @mui/material@^9.3.1, @mui/x-data-grid@^9.12.0 (+10 more)

### Community 14 - "News Management"
Cohesion: 0.18
Nodes (13): api, deleteNewsIssue(), fetchNewsIssue(), fetchNewsIssues(), LocalizedText, NewsArticle, NewsIssue, PaginatedResponse (+5 more)

### Community 15 - "Node TypeScript Config"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 16 - "Misc Routes & Pages"
Cohesion: 0.18
Nodes (11): AboutPage, CreateTeacherPage, EducationDegreeDetailPage, HomePage, NewsPage, NotFoundPage, SchedulesPage, UmisPage (+3 more)

### Community 17 - "Teachers Directory"
Cohesion: 0.23
Nodes (9): TeachersPage, avatarColors, localized(), PositionFilter, PositionKey, positionKeys, positionMatches(), professorName() (+1 more)

### Community 18 - "PDF Export Utilities"
Cohesion: 0.22
Nodes (7): jspdf@^4.2.1, jspdf-autotable@^5.0.8, jspdf, jspdf-autotable, exportTablePdf(), loadRobotoBase64(), TablePdfOptions

### Community 19 - "Account & Admin Panel"
Cohesion: 0.27
Nodes (8): updateCurrentUser(), AccountPage, AdminPanelPage, useUser(), actions, AdminPanelPage(), AccountFormValues, AccountPage()

### Community 20 - "Social Icon Sprite"
Cohesion: 0.46
Nodes (8): SVG icon sprite, Bluesky clip path definition, Bluesky icon symbol, Discord icon symbol, Documentation icon symbol, GitHub icon symbol, Social icon symbol, X icon symbol

### Community 21 - "Oxlint Configuration"
Cohesion: 0.29
Nodes (6): overrides, plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 22 - "Vite Build Configuration"
Cohesion: 0.29
Nodes (6): @rolldown/plugin-babel@^0.2.3, vite@^8.2.0, @vitejs/plugin-react@^6.0.4, @rolldown/plugin-babel, vite, @vitejs/plugin-react

### Community 23 - "OpenCode MCP Config"
Cohesion: 0.33
Nodes (5): mcp, playwright, command, type, $schema

### Community 24 - "Favicon Asset"
Cohesion: 0.33
Nodes (6): Rounded Navy Background Rectangle, Favicon SVG Asset, Translated and Scaled Icon Group, SVG Root Element, University or Institutional Identity Symbol, White Classical Building Glyph

### Community 25 - "NPM Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 26 - "React Logo Asset"
Cohesion: 0.50
Nodes (4): Atom Orbit Symbol Motif, Iconify Icon System (logos collection), React JavaScript Library, React Logo SVG Image

### Community 27 - "Vite Logo Asset"
Cohesion: 1.00
Nodes (3): Vite build tool brand, Vite logo SVG asset, Vite (SVG title)

## Ambiguous Edges - Review These
- `Hero image asset (343x361 transparent PNG; content not visually verified)` → `Hero section visual role`  [AMBIGUOUS]
  src/assets/hero.png · relation: conceptually_related_to

## Knowledge Gaps
- **36 isolated node(s):** `@vitejs/plugin-react (Oxc-based)`, `@vitejs/plugin-react-swc (SWC-based)`, `Oxc`, `SWC`, `Oxlint configuration (.oxlintrc.json)` (+31 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 205 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useLanguage()` connect `Homepage & Shared Components` to `Academic Data & Curricula`, `Professor Management`, `Research Publications`, `Schedule Management`, `Education Programmes`, `Authentication & User Context`, `System Service Pages`, `Admin Forms & Events`, `News Management`, `Misc Routes & Pages`, `Teachers Directory`, `Account & Admin Panel`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **What connects `@vitejs/plugin-react (Oxc-based)`, `@vitejs/plugin-react-swc (SWC-based)`, `Oxc` to the rest of the system?**
  _36 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Academic Data & Curricula` be split into smaller, more focused modules?**
  _Cohesion score 0.05764411027568922 - nodes in this community are weakly interconnected._
- **Why does `react` connect `App Shell, Theme & i18n` to `Academic Data & Curricula`, `Homepage & Shared Components`, `Professor Management`, `Research Publications`, `Schedule Management`, `Education Programmes`, `Authentication & User Context`, `System Service Pages`, `Dev Dependencies`, `Admin Forms & Events`, `Runtime Dependencies`, `News Management`, `Misc Routes & Pages`, `Teachers Directory`, `Account & Admin Panel`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `Homepage & Shared Components` be split into smaller, more focused modules?**
  _Cohesion score 0.08735150244584207 - nodes in this community are weakly interconnected._
- **Why does `@mui/material` connect `System Service Pages` to `Academic Data & Curricula`, `Homepage & Shared Components`, `Professor Management`, `Research Publications`, `Schedule Management`, `Education Programmes`, `Authentication & User Context`, `App Shell, Theme & i18n`, `Dev Dependencies`, `Admin Forms & Events`, `Runtime Dependencies`, `News Management`, `Misc Routes & Pages`, `Teachers Directory`, `Account & Admin Panel`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Hero image asset (343x361 transparent PNG; content not visually verified)` and `Hero section visual role`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._