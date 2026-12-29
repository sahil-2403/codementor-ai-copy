# CodeMentor AI — Project Instructions

These instructions govern all future work in this repository.

## 1. Repository boundary and source of truth

- This repository, `sahil-2403/codementor-ai-copy`, is the only repository to modify for this portfolio-simplification project.
- The original repository, `sahil-2403/codementor-ai`, must remain completely untouched. Do not push to it, open PRs against it, or use it as the destination for changes.
- Treat this repository as the working copy. Inspect its actual current files and Git history before making implementation decisions; do not assume it is identical to a particular historical commit of the original.
- Preserve the existing backend and its API contracts. The planned scope is frontend simplification unless the user explicitly approves a backend change.
- Do not make changes outside the agreed scope. Do not add new product features.

## 2. Project goal

Prepare CodeMentor AI as a focused, credible portfolio project for a junior/fresher React frontend developer role.

The finished frontend should demonstrate that the developer can build and explain:
- React component composition and reusable UI.
- Client-side routing and protected routes.
- Forms and validation.
- API integration and loading/error states.
- Redux Toolkit for genuinely shared application state.
- A coherent learner journey from onboarding through lessons, quizzes and practice.
- Responsive, accessible-enough interfaces and consistent styling.

The project should be smaller and easier to understand, not an enterprise-scale rewrite. Prefer straightforward, readable code that a junior React developer can explain in an interview.

## 3. Non-negotiable working rules

### Git and approvals

- Never commit directly to `main`.
- Do all implementation work on a dedicated feature branch created from the current working branch/main as appropriate. Use descriptive branch and commit names.
- Keep changes focused and reviewable. Prefer small commits grouped by phase.
- Do not force-push, rewrite shared history, delete branches, or overwrite unrelated work.
- Do not merge any branch into `main`, or close/delete recovery branches, without the user's explicit approval.
- Do not create a PR unless the user asks for one.
- Before each phase, inspect the current code and report the actual files and dependencies affected. Do not blindly apply file lists from an earlier review.
- If a recommendation conflicts with the current implementation or backend contract, stop and explain the conflict before changing behavior.

### Scope and implementation style

- Frontend-only changes by default. Do not change backend routes, response shapes, validation contracts, database models, or business logic to make frontend refactoring easier.
- Preserve existing Axios configuration, cookie-based authentication, CSRF handling, refresh-token behavior, and request/response interceptors unless a specific verified bug requires a focused correction.
- Do not introduce TypeScript, RTK Query, another state-management library, unnecessary middleware, or complex abstractions.
- Do not overengineer. Keep names descriptive, functions focused, and data flow easy to follow.
- Reuse existing shared components and styling conventions where practical. Do not create a second design system.
- Do not remove a file just because it appeared in the review's deletion list. Confirm it is unused after the related feature is removed.
- Do not silently change product behavior. Preserve the core learner journey and explain any unavoidable behavior change.

### Explicitly deferred work

Do **not** do any of the following in the current work:
- Do not create or deploy a working/live demo.
- Do not create demo credentials or a demo learner account.
- Do not add automated tests, test files, test frameworks, test scripts, or testing dependencies.
- Do not add GitHub Actions, CI/CD, or automated test workflows.
- Do not spend time on screenshots or a demo section in the README yet.

These items are intentionally deferred. They may be revisited only when the user explicitly asks. Do not interpret this as permission to add them later automatically.

Build and lint checks are not automated tests. They may be used when dependencies and the local environment are available, but never claim a check passed unless it was actually run and its result observed. If local execution is unavailable, give the user exact commands and state that verification remains pending.

## 4. Target product scope

### Keep and polish

Keep the focused learner experience:
- Landing page.
- Registration, login and supported Google authentication.
- Course/catalog browsing.
- Course and level selection.
- Onboarding and roadmap generation.
- Dashboard.
- Roadmap and lesson pages.
- Quiz and result flow.
- Mentor chat.
- Practice tasks/submissions.
- Progress page.

**Keep the Progress page as a separate page.** Do not merge it into the dashboard: the backend may provide links to `/progress` in recommendations and study plans. Verify actual current backend/frontend references before changing its route or behavior.

Keep the existing responsive layout, shared color tokens, CSS variables, Tailwind token mapping, reusable `ui-*` styles, visible focus styles, and useful shared components.

### Remove or hide in planned phases

1. **Admin area:** Remove the admin UI and its frontend-only dependencies, including admin routes, pages, components, API modules and validation schemas, after verifying their references. The review estimated 34 admin routes. Do not change backend admin capabilities or backend seed functionality.
2. **Interview and reports:** Remove the standalone interview and reports feature/pages and their dedicated frontend dependencies where unused. Keep `components/lesson/InterviewQA.jsx` if lessons still use it. Remove report previews/data fetching from Progress only if the current implementation confirms those are part of the reports feature; retain Progress itself.
3. **Skill-check flow:** Remove the three skill-check pages and related frontend API only after verifying the current onboarding/backend contract. For intermediate and advanced learners, use the existing backend-supported skip action where appropriate so roadmap generation can continue. Do not invent a new backend shortcut.
4. **Learning paths:** Hide/remove the learning-path selection and complete-path UI for this focused version. Keep the single-course journey clear. Update copy so the landing page and onboarding do not promise removed features.
5. **Progress summary:** Keep the dedicated Progress page. A small useful summary may also appear on Dashboard, but do not replace the Progress route.

All removals must include route definitions, lazy imports, navbar links, guards, redirects for legacy URLs where needed, associated components, API modules, schemas, constants and stale copy. Check references before deleting files.

## 5. Implementation plan

Work phase by phase. Inspect first, make the smallest safe changes, and summarize the result before proceeding to the next phase.

### Phase 0 — Baseline inspection (required before code changes)

- Inspect repository structure, current branch, latest commit, package scripts and frontend entry points.
- Inspect current routes, navbar, auth flow, Redux store/slices/thunks, API services, Axios interceptors, onboarding guards and the core learner pages.
- Establish the current frontend production-build status if the local environment permits.
- Recheck the review's reported build failure: nine admin editor pages reportedly imported deleted `FormInput.jsx` and `FormTextarea.jsx`. Confirm whether this is still true in this repository before deciding the fix.
- Identify whether the existing shared `Input` and `Textarea` components support React Hook Form's `register` spread and validation error prop. Prefer those shared components over restoring duplicate field components if the admin area is being removed.
- Trace login, registration and Google-auth errors from Axios/API service through thunk or component to the visible form. Record the actual error shape before changing it.
- Do not assume the review's observations are still accurate; it was based on a previous state and a limited inspection.

### Phase 1 — Stabilize auth and remove admin

- Fix wrong-password and registration failures so the user sees a useful server/API error message.
- Verify how `rejectWithValue`, `unwrap()`, Axios errors and interceptors actually interact. Do not assume that removing `rejectWithValue` automatically preserves the backend message. Use a consistent, verified error-handling approach for password and Google authentication.
- Keep API request/response contracts unchanged.
- Remove the admin frontend area and its now-unused frontend dependencies.
- Update routes, navbar links, login redirects, not-found behavior and onboarding guards to remove admin-only behavior.
- Use the backend's existing seed command for content when needed; do not add admin UI back just to manage seeded content.
- Recheck the frontend build after the phase if local execution is available.

### Phase 2 — Remove interview and reports

- Remove the standalone Interview and Reports pages, routes, navbar links, components and dedicated API/schema modules once confirmed unused.
- Keep lesson-level interview question content/components if the lesson experience still depends on them.
- Remove report-specific preview, state, effects, imports and links from Progress, but retain the Progress page and its remaining functionality.
- Recheck references and build.

### Phase 3 — Simplify onboarding by removing skill checks

- Remove the assessment intro, assessment and assessment-report pages and their routes/imports.
- For intermediate and advanced level selection, save the selected level and then call the existing `skipAssessment` API action if that is the correct current backend contract.
- When starting the next level from Roadmap, use the existing skip action if required by the backend workflow before navigating to roadmap generation.
- Add redirects for legacy assessment URLs if existing accounts or backend-generated links can still reach them. Use `Navigate` with `replace` where appropriate.
- Remove assessment-only banners, focus labels, personalization-flow branches and obsolete API references.
- Verify beginner and intermediate/advanced onboarding paths against the actual current API contract. Do not claim runtime verification unless performed.

### Phase 4 — Hide learning paths and align product copy

- Remove learning-path selection/completion UI and associated frontend-only state/constants if unused elsewhere.
- Keep the single-course catalog journey and update empty states accordingly.
- Remove claims about interview preparation, skill checks and learning paths from landing components, previews, onboarding copy, level/generation messages and README wherever those capabilities have been removed.
- Do not leave dead links, badges, navigation items or promises for removed features.

### Phase 5 — Simplify Redux Toolkit

Keep Redux Toolkit focused on shared state. No RTK Query.

#### Auth slice

- Keep one store, the auth slice, thunks that genuinely coordinate shared authentication state, and clear named selectors.
- Keep access/refresh tokens out of Redux and browser local storage. Preserve cookie-based authentication.
- Remove unused state, actions, selectors and hook return values only after searching all usages. The earlier review specifically flagged `error`, `logout`, `updateUser` and `reloadUser` exposed through `useAuth`; verify each before removing it.
- Avoid storing duplicate loading flags. Prefer a single request/session status when it adequately represents the state.
- Registration may call the API service directly if registration does not sign the user in and no shared auth state transition is required. Verify the backend response and current UX before removing a registration thunk.
- Avoid manually duplicating session refresh behavior if the Axios interceptor already owns refresh. Verify initialization and interceptor behavior carefully to prevent duplicate requests or refresh loops.
- Keep Google login and Google registration behavior intact.
- Use `unwrap()` only where the caller needs fulfilled data or a rejected promise. Ensure rejected errors are displayed correctly.

#### Learning slice

- Add a `learning` slice only if inspection confirms onboarding status is genuinely shared across multiple pages/components (the review observed requests from several files).
- The slice may own shared onboarding status/data and its request status/error. Keep form inputs, selections before submission, quiz answers, chat input, dialogs and other page-local/temporary UI state local.
- Fetch onboarding status through one shared thunk/service call rather than repeating the same request across consumers.
- Reset user-specific learning data on logout so a subsequent user cannot see stale onboarding data.
- Avoid duplicate logout/reset pathways. Handle the actual logout action(s) used by the current auth implementation.
- Add a thunk `condition` to prevent duplicate initial session/onboarding fetches only if it fits the real lifecycle and does not block legitimate refetches.
- When onboarding data is deliberately refreshed after level/enrollment/roadmap changes, await the refresh before navigation if the destination depends on the new data.
- Do not unmount a page behind a full-page loader during ordinary background refetches if usable cached data already exists.
- Derive booleans such as authenticated/loading from the minimum stored state where practical.

Do not copy a proposed slice implementation mechanically. Adapt it to the actual current store, action names, response shapes and lifecycle.

### Phase 6 — Remove dead code and improve maintainability

- Remove files only after feature removal and reference searches establish that they are unused.
- The earlier review flagged these candidates; verify each before deletion: `InterviewQuestionForm`, `LessonForm`, `QuestionForm`, `DataTable`, `MetricGrid`, `Skeleton`, `FormActions`, `OnboardingInsightCard`, `LessonRow`, `useDebounce`, and `formatPercent`.
- Remove admin/interview/report/assessment API modules and validation files only when no retained feature imports them.
- Consolidate repeated async loading/error/ignore-stale-response patterns into a small `useAsync` hook only if the repetition is still present and the hook makes the code simpler. Do not create a generic framework.
- Simplify large pages, especially `MentorPage`, `CatalogPage` and `DashboardPage`, by extracting meaningful components or page-specific hooks. Keep state close to where it is used. Do not split files merely to reduce line count.
- Move Axios refresh/interceptor logic into the existing interceptor organization if that improves clarity without changing behavior.
- Standardize button usage: prefer the shared `Button` component for buttons; use shared link styles/classes for links. Avoid mixing raw button classes with the component unnecessarily.
- Remove genuinely unused CSS classes only after searching for dynamic/class-string usage. The review flagged `glass`, `prose-code`, `ui-dialog-backdrop` and `ui-dialog-panel`; verify before deletion.
- Reduce arbitrary default Tailwind palette usage in favor of existing project tokens where this improves consistency. Do not replace working styles with a new styling system.
- Add reduced-motion handling for motion/hover transitions where appropriate.
- Check responsive layouts on retained pages, especially at a narrow mobile width such as 375px, when browser/local verification is available.
- Dark mode is not a requirement for this scope.

### Phase 7 — Documentation (later, not demo work)

- Keep README accurate about the features that remain.
- Add a concise explanation of important frontend decisions (routing, auth/session handling, Redux vs local state, API/service organization) when the implementation is stable.
- Do not add a live demo URL, demo account, screenshots, or demo setup instructions during the current work. Those are explicitly deferred.

## 6. Verification expectations (without automated tests)

Automated tests are out of scope for now. Do not add them.

When local execution is available, use build and lint checks as appropriate:
- Frontend production build.
- ESLint after its configuration is added.
- Manual browser checks for the affected user journeys when possible.

Do not claim manual browser checks were completed unless they were actually performed. Do not claim the backend was tested if only frontend code was inspected.

Important learner journeys to verify manually when possible:
- Register and log in; submit an incorrect password and confirm a useful error is visible.
- Complete beginner onboarding and reach the dashboard.
- Complete intermediate onboarding with the supported assessment-skip path.
- Open a lesson, complete a quiz and submit a practice task.
- Send a mentor message and open the Progress page.
- Complete a level and start the next level.
- Confirm retained navigation has no dead links.
- Inspect retained pages at a narrow mobile viewport.

## 7. Styling and quality baseline

Preserve and build on:
- Existing CSS variables and their Tailwind configuration mapping.
- Reusable `ui-*` classes and shared components.
- Visible keyboard focus indicators.
- Responsive layouts and the established visual identity.

Improve carefully:
- Consistent use of shared Button/Input/Textarea components.
- Remove unused CSS and dead imports.
- Avoid unnecessary default palette classes when project tokens already exist.
- Respect reduced-motion preferences.
- Keep JSX and component structure readable.

Do not redesign the product or introduce a new visual system.

## 8. Progress reporting and decision-making

At the end of each phase, report:
1. What changed.
2. Important files added, modified or removed.
3. Why the change was needed.
4. Any behavior/API assumptions verified.
5. Build/lint/manual checks actually run and their exact outcomes.
6. Known limitations or work deferred.
7. The next planned phase.

Keep a clear checklist in the conversation or project documentation if requested. Do not invent completion percentages.

Ask the user only when a product decision, account permission, or unavoidable local/manual action is required. Make normal implementation decisions independently within these instructions.

## 9. Definition of done for this simplification

The project is ready for a later portfolio-readiness pass when:
- The focused learner journey remains intact.
- Removed features have no orphaned routes, imports, links or misleading product copy.
- Auth errors are visible and session handling remains compatible with the existing backend.
- Redux Toolkit contains only justified shared state and is easy to explain.
- Repeated/dead code has been reduced without adding unnecessary abstractions.
- Styling remains consistent and retained pages are responsive.
- The README accurately describes the current project.

A live demo, demo account, screenshots and automated tests are **not** part of this definition of done yet. They remain deferred until the user explicitly requests that work.
