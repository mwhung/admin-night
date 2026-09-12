# Admin Night Agent Instructions

## Project Context

- Product: Admin Night — a nightly ritual for brains that stall. Shared time for boring, dreaded life-admin tasks, with company and without observation.
- Stack: Next.js 16 App Router, React 19, Tailwind CSS 4, Prisma 7, Supabase Auth/Realtime, Vitest, Playwright.

### Document Hierarchy

1. `docs/strategy/POSITIONING.v1.0.0.md` — positioning, target user, excluded paths. Highest authority on *why*.
2. `PRD.md` — product requirements. Must align with the above.
3. `docs/design/voice-and-tone.md` — governs all user-facing copy.
4. `docs/prd/features/` — feature-level PRDs.

## Core Rules

- Respond to users in Traditional Chinese (`zh-TW`).
- Keep code, tests, and technical documentation in English.
- Reuse existing components and hooks before adding new files.
- Keep UI in the "Therapeutic UI" style: clear hierarchy, low noise, subtle motion.
- Use Prisma for all database access.
- Keep authentication on Supabase SSR helpers in `lib/supabase/`.
- Avoid `any` in API contracts and database-facing logic.

### Copy Rules 🔴

- **Read `docs/design/voice-and-tone.md` before writing or editing any user-facing string.** Voice is this product's differentiator, not decoration.
- The joke is always about the task, never about the person.
- No celebration, no assessment, no uplift, no personal quantification.
- **No advice about the person** (habits, focus, how to be better). Task decomposition — "what is the first step on *this task*" — is the product and is allowed. See `voice-and-tone.md` §4, rule 3.
- Never introduce a diagnosis name into product copy.

### Data Rules 🔴

- **Every displayed number is real or it is not shown.** No inflation, no placeholders in production paths, no borrowed values. See `SHADOW_COMMUNITY_PRD` §6.
- Small numbers ship as-is. An empty window renders as empty.

## Specialist Routing

- Use skill `$admin-night-specialists` for coding, debugging, refactor, testing, and review tasks in this repository.
- Choose one primary specialist lane first:
  - `frontend`: `app/(app)/`, `app/(auth)/`, `components/`, `app/styles/`
  - `backend`: `app/api/`, `lib/actions.ts`, `lib/contracts/`, `prisma/`
  - `session`: `app/api/sessions/`, `lib/realtime/`, `components/features/session/`
  - `ai`: `app/api/ai/`, `lib/ai/`, `lib/prompts/` — any prompt producing user-facing text must inherit the red lines in `docs/design/voice-and-tone.md` §7.1, including its fallback strings
  - `devops`: `.github/workflows/`, `tests/`, `playwright.config.ts`, `vitest.config.ts`, `vercel.json`
- For high-focus lanes, call dedicated skills:
  - Use `$admin-night-session-realtime` for session lifecycle, timers, and realtime presence.
  - Use `$admin-night-devops-testing` for CI, test stability, and deployment hardening.

## Done Criteria

1. Run focused validation commands for changed areas.
2. Run `npm run lint` for cross-domain changes.
3. Run `npx tsc --noEmit` for type-sensitive updates.
4. Run related unit/e2e tests when behavior changes.
5. Update `STATUS.md` or `BACKLOG.md` when project status/backlog changes.
6. For user-facing copy changes, walk the checklist in `docs/design/voice-and-tone.md` §9.
7. For any change touching displayed statistics, confirm the value is traceable to real rows (`SHADOW_COMMUNITY_PRD` §6.1.4).

## Legacy References

- Keep using `.agent/agents/*.md` and `.agent/workflows/*.md` as detailed references until fully migrated.
