# PRD Changelog

## 2026-09-12 — Positioning realignment

A strategy review produced material changes to positioning, target user, and scope. Rationale is recorded alongside each decision so these are not relitigated later.

### New documents
- `docs/strategy/POSITIONING.v1.0.0.md` — **new upstream source of truth**. `PRD.md` now aligns to it.
- `docs/design/voice-and-tone.md` — governs all user-facing copy. Previously ungoverned and spread across ~14 files.

### Versioning
- `PRD.md` → **v1.0**. Numbering was inconsistent: root was labeled v0.1 while the archive held v0.2 with a later date, though root was the newer content. Corrected and renumbered.
- Prior root PRD archived as `docs/prd/archive/PRD.v0.2.1-2026-09-12.md`.
- `SHADOW_COMMUNITY_PRD` → **v1.1.0** (file renamed).

### Position changes — with rationale

**Primary user changed.** Executive dysfunction moved from secondary (§3.2) to primary (§3.1), broadened beyond any single diagnosis to cover ADHD, burnout, new parents, chronic illness, and depression-adjacent avoidance.
*Why*: this is the group with the sharpest need and clearest willingness to pay. Kept diagnosis-free in product copy to avoid medical claims, widen the audience, and let precision targeting live in the content channel instead.

**Origin behavior recorded as governing context.** Friends convening at a café to do their own admin together. Added to §1.1.
*Why*: it establishes that the primary social unit is a **known small group convened ad hoc** (new §3.3), not a crowd of strangers — which reorders the session model and demotes Shadow Community to background.

**Session model changed to dual-track.** Pop-up sessions are the default; a small number of anchor sessions ship in MVP, promoted from "Future Direction."
*Why*: pop-up matches the origin behavior and is the mode users actually want. Anchor sessions exist for one job only — guaranteeing a newcomer never walks into an empty room. Schedule is a tunable parameter, deliberately not decided upfront.

**B2B explicitly excluded.** Recorded in `POSITIONING` §6.1 and `PRD.md` §8.1.
*Why*: it would have solved frequency, payer, and cold-start, but requires a sales motion and a voice incompatible with the product's origin. Considered and rejected, recorded so it stays rejected.

**Gamification stance resolved.** §8 and §11.1 previously contradicted each other — §8 excluded gamification while §11.1 reintroduced particles, quotas, pools, and cards. Resolved as: **no competitive gamification, yes to completion aesthetics.**
- Removed: **Clear 3** (a quota is a quota), **personal Weekly Insight Cards** (a streak by another name)
- Retained: **Progress Particles** (closure feedback), **Community Progress Pool** (collective, non-competitive)
- Flagged: `AchievementDef.rarity` is a collection ladder; achievements are kept as voice carriers, not collectibles

**Chat non-goal made permanent.** Previously a non-goal that read as deferrable.
*Why*: under the "app is the quiet room, content channel is the loud hallway" model, in-app silence is the correct design rather than a compromise.

**Ritual Reminders removed from Out of Scope.** It contradicted §6.7, which already specified a toggle, and anchor sessions do not function without a nudge.

### Additions

**Relief Rate (§9.4) added as the primary success metric**, with a one-tap relief signal at session end (§6.6.1).
*Why*: §9.1–9.3 measured behavior only. Every behavior metric can look healthy while the thesis is false. Relief Rate is the only metric that can falsify the product, and it substitutes for clinical claims we cannot make.

**Data Honesty Principle** (`SHADOW_COMMUNITY_PRD` §6) — every displayed number is real or it is not shown; small numbers ship as-is.
*Why*: promotes an existing case-by-case concern (the Collaboration Energy authenticity and community stats definition work) to a standing constraint. Two independent justifications: the brand premise is honesty, and these aggregates are published as public content.

**Intent Wall reframed** as the product's strongest emotional differentiator and primary content engine, with a publishable output contract.

**Weekly progress bar low-population failure mode** documented; fixed 10,000 target replaced by a derived target.

**Four risks added to `PRD.md` §10**: content cannibalizing the product, cold start with no data, single-author voice dependency, humor fatigue.

### Monetization
Deliberately **not specified**. Recorded as an unvalidated hypothesis gated on Relief Rate and weekly return rate (`POSITIONING` §7). The current feature set does not justify a price, and designing a paywall before the outcome is demonstrated would be designing against an unproven product.

### Other
- `AGENTS.md` — added document hierarchy, copy rules, data rules, and two Done Criteria.
- `BACKLOG.md` — added P0/P1/P2 items from the above.
- `README.md` — replaced create-next-app boilerplate header with product description and a documentation index.

---

### Consistency pass (same day)

A contradiction review of the above found twelve conflicts. Three were docs-versus-shipped-code.

**Resolved by scoping a rule that was drafted too broadly**

- **"No advice" vs. AI Task Clarification.** The voice guide banned advice while §6.4's flagship feature is advice. Narrowed to **no advice about the person**; task decomposition is explicitly permitted. `lib/prompts/clarify.ts` is compliant as written.
- **"Never deliver relief" vs. Relief Rate as primary metric.** Two different senses of one word, in adjacent documents. The content rule now reads **recognition, not resolution**, and is scoped to externally published copy only. In-session copy should deliver release — that is the product.
- **"No personal quantification" vs. the shipped `/history` page.** Narrowed: the rule is against **pressure**, not **retrospection**. Four practical tests added at §8.1 — continuous run, superlative, target, comparison.

**Resolved by decision**

- **Privacy is now layered by surface (§7.3).** A flat aggregate-only rule made §3.3 impossible: invite a friend to a room, cannot see they arrived. Private invite-only rooms show nicknames; public rooms follow the user's setting; every surface above the room stays aggregate-only, always. A nickname is explicitly not a profile — room-scoped, no history, no persistence, and it never escapes into an aggregate.
- **`presence_visibility` given semantics.** The `public | anonymous | private` enum shipped in `app/api/user/preferences/` with no defined meaning. Defined at §6.7 against the new §7.3, default `anonymous`, governing public rooms only.
- **`/history` reworked, not removed (§11.1.1).** `four-week-activity` (density shading reads as a contribution graph) and `rapid-triple-release` (a personal best, and the ghost of the deleted Clear 3) both fail §8.1. Retrospection is worth keeping; only the pressure framing goes. `focus-ledger` passes unchanged.

**Corrected overclaims and stale text**

- §5 Principle 4 said "fixed time" while §6.2 makes pop-up the default — a ritual is a predictable **shape**, not a fixed clock.
- §10 claimed anchor sessions "guarantee" a non-empty room. They concentrate attendance; the seed group provides the guarantee. Both required.
- §9.4 had no denominator for a skippable signal — now **answered** sessions, with response rate tracked separately so skip-rate drift cannot masquerade as falling relief.
- §6.2 said nothing in the build gives a reason to return, contradicting §11.1's claim for the Community Progress Pool — scoped to *currently shipped*.
- §4 Core Use Case described only the anchor path; split into convening (primary) and arriving (secondary).
- §11.3 listed history as a future feature; it ships with ten sections.
- Shadow Community §1.1 called the crowd "background" while §2 called the Intent Wall the strongest differentiator — separated **strongest mechanism** (the known small group) from **strongest differentiator** (the anonymous aggregate).

---

## 2026-02-08
- Established PRD directory structure under `docs/prd/`.
- Archived legacy version file as `docs/prd/archive/PRD.v0.2.0-2026-02-03.md`.
- Moved feature PRD to `docs/prd/features/SHADOW_COMMUNITY_PRD.v1.0.0.md`.
- Kept root `PRD.md` as the primary source of truth.
- Added layout system standard for Admin Mode UI with a dedicated token architecture reference:
  - `docs/design/layout-token-architecture.md`
- Extracted setup task suggestion seeds and pool-building rules into `lib/session` for future user-input expansion.
