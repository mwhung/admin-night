# Carbon Copy — Admin Night Visual System

> Status: Approved design, ready for implementation planning
> Date: 2026-09-12
> Supersedes: the unnamed "frosted workbench / Therapeutic UI" treatment currently in `app/styles/`
> Source of truth for product intent: `PRD.md` (root)

---

## 1. Why this system

Admin Night is not a productivity app. Per `PRD.md` §1.1 and §5, it is a **shared ritual for life maintenance** built on four principles: clarity over completeness, presence over interaction, **relief over achievement**, ritual over optimization.

The current implementation is a frosted-glass workbench: warm grey ground, translucent white panels, `backdrop-blur`, large radii (up to 2.75rem), layered soft shadows, breathing and floating animations. It is competent, but it is the shared visual language of 2020–2024 productivity software. It says "tool." The product needs something that says "paperwork, handled together, at night."

**Carbon Copy** takes its material from the actual subject matter: administrative documents. Flat stock, hairline rules, stamped states, tabular figures, and exactly one ink.

### 1.1 The central conceit

Carbon paper produces two sheets at once:

- **Top Copy** (light theme) — the sheet you hand in. Presentable, addressed to a person, gentle.
- **Carbon Sheet** (dark theme) — the sheet underneath that records what actually happened. Impersonal, clipped, dryly factual.

This directly implements `PRD.md` §11.2 *Visual-Writing Mode Linkage* (light = healing/warm copy, dark = deadpan/factual copy). Switching theme is not a brightness setting; it changes **which copy of the record you are reading**. The metaphor is load-bearing: it earns the dual voice rather than bolting humor onto a colour inversion.

### 1.2 Why the ink is violet

Mimeograph and carbon-copy duplicates printed in purple. It is the literal colour of bureaucratic reproduction, which makes it a *referent* rather than a *brand choice* — the distinction that keeps the palette out of the warm-neutral-plus-terracotta-and-sage range that currently saturates calm/wellness product design.

The violet is deliberately desaturated to `oklch(0.46 0.055 295)`. At this chroma it reads as dark grey in isolation and only resolves as violet against warm paper — which is how faded duplicate ink actually behaves.

---

## 2. Colour

Every value below was computed in OKLCH and verified for WCAG 2.2 contrast. Ratios are stated against the theme ground.

### 2.1 Top Copy (light)

| Token | Value | Role | Contrast |
| --- | --- | --- | --- |
| `--paper` | `#eae8e2` | Page ground | — |
| `--paper-raised` | `#efece8` | Raised sheet, inputs | — |
| `--paper-band` | `rgba(30, 28, 26, 0.035)` | Alternating table rows | — |
| `--rule` | `#d5d1c8` | All hairlines, dividers, borders | — |
| `--ink-muted` | `#615d56` | Secondary text, labels | 5.34 : 1 ✅ AA |
| `--ink` | `#1e1c1a` | Primary text, solid buttons | 13.86 : 1 ✅ AAA |
| `--ink-open` | `#5a5274` | **The one colour.** Unfinished state only | 5.92 : 1 ✅ AA |
| `--ink-open-wash` | `rgba(90, 82, 116, 0.07)` | Row tint behind an open task | — |
| `--ink-danger` | `#8c2e26` | Irreversible actions only (see §2.4) | 6.76 : 1 ✅ AA |

### 2.2 Carbon Sheet (dark)

| Token | Value | Role | Contrast |
| --- | --- | --- | --- |
| `--paper` | `#0e0c12` | Page ground | — |
| `--paper-raised` | `#19171e` | Raised sheet, inputs | — |
| `--paper-band` | `rgba(222, 221, 227, 0.04)` | Alternating table rows | — |
| `--rule` | `#2a2830` | All hairlines, dividers, borders | — |
| `--ink-muted` | `#9997a0` | Secondary text, labels | 6.75 : 1 ✅ AA |
| `--ink` | `#dedde3` | Primary text, solid buttons | 14.41 : 1 ✅ AAA |
| `--ink-open` | `#b9b1d8` | **The one colour.** Unfinished state only | 9.58 : 1 ✅ AAA |
| `--ink-open-wash` | `rgba(185, 177, 216, 0.07)` | Row tint behind an open task | — |
| `--ink-danger` | `#e39287` | Irreversible actions only (see §2.4) | 8.08 : 1 ✅ AAA |

Both themes share hue 295 for the ink and hue 28 for danger. Light and dark are the same pigments at different lightness, not two palettes.

### 2.3 The one-colour rule

`--ink-open` may be used for exactly one meaning: **this is not finished**.

Permitted surfaces: the open-task stamp, the row wash behind an open task, the count of still-open items, the bar representing the current/incomplete period, focus rings, and text links.

**Completion is never coloured.** A filed task desaturates to `--ink-muted` and takes a strikethrough. There is no success green, and no success token exists in the system. This is `PRD.md` §5.3 (relief over achievement) and §6.6 (non-celebratory completion feedback) expressed in colour: finishing something removes emphasis rather than adding it.

Consequence to hold: the eye lands first on what is still open, which is the only thing in the product that wants attention.

### 2.4 The single exception

`--ink-danger` exists solely for **irreversible destructive actions** — in practice, "Purge All History" from `PRD.md` §6.7 *Data Sovereignty*. It is a safety affordance, not an expressive colour.

It may not be used for form validation errors, failed network requests, or any recoverable state; those use `--ink` with an explanatory line in `--ink-muted`. If a reviewer finds `--ink-danger` on anything the user can undo, that is a defect.

### 2.5 Composite contrast

The tables in §2.1 and §2.2 measure each ink against the bare theme ground. That is not sufficient: this system layers inks on tinted rows and on filled stamps, and those compositions are where contrast is actually consumed. Every composition the system produces is therefore measured here, and **§2.1/§2.2 values alone are never a compliance argument for a component.**

| Composition | Resolved ground | Light | Dark |
| --- | --- | --- | --- |
| `--ink-muted` on page | `--paper` | 5.34 ✅ | 6.75 ✅ |
| `--ink-muted` on raised sheet | `--paper-raised` | 5.56 ✅ | 6.16 ✅ |
| `--ink-muted` on banded row | `--paper` + `--paper-band` | 5.01 ✅ | 6.34 ✅ |
| `--ink-muted` on open row | `--paper` + `--ink-open-wash` | 4.87 ✅ | 6.10 ✅ |
| `--ink-muted` on filed-stamp fill | `--rule` | n/a (outlined) | 5.05 ✅ |
| `--paper` on open-stamp fill | `--ink-open` | n/a (outlined) | 9.58 ✅ |
| `--ink-open` on open row | `--paper` + `--ink-open-wash` | 5.40 ✅ | — |

The binding constraint across the whole system is `--ink-muted` on the open-task row (light, 4.87). Both `--ink-muted` values were set from that constraint, not from their appearance against the bare ground — an earlier draft used `#67635c` / `#86858e`, which measure fine on page but fail AA at 4.45 on the light open row and 3.99 on the dark filed stamp respectively.

**Rule for implementation:** any new combination of a tinted ground with a non-`--ink` foreground must be added to this table with a measured ratio before it ships.

---

## 3. Typography

**Families:** IBM Plex Sans (UI) and IBM Plex Mono (figures), replacing Plus Jakarta Sans.

Plex was commissioned as an institutional typeface for corporate and technical documents. It carries the register the product is after, and its mono companion is metrically designed to sit beside it — which matters because this system mixes them constantly.

### 3.1 Division of labour

Plex Mono is not decorative. It owns every element that is **a record rather than a sentence**:

- The session timer
- All numerals in metrics, tables, and charts
- Stamps
- Section labels and column headers (uppercase, `letter-spacing: 0.12em`)
- Record/reference identifiers in the dark theme

Plex Sans owns everything a person reads as language: page titles, task names, body copy, buttons.

### 3.2 Tabular figures, globally

`font-variant-numeric: tabular-nums` is set on `:root` and never overridden. The timer counts down once per second; proportional figures would shift the layout on every tick. This is a functional requirement, not a preference.

### 3.3 Scale

The existing `type-*` utility classes in `app/styles/utilities.css` are kept as the semantic vocabulary (76 usages across 22 files continue to work) and redefined:

| Class | Size | Weight | Notes |
| --- | --- | --- | --- |
| `type-page-title` | `clamp(1.5rem, 2vw, 1.85rem)` | 500 | Reduced from current; the page title is no longer the largest thing on screen |
| `type-page-subtitle` | `clamp(0.95rem, 1.2vw, 1.05rem)` | 400 | `--ink-muted` |
| `type-section-label` | `0.72rem` | 500 | Mono, uppercase, `0.12em` |
| `type-metric-value` | `clamp(1.75rem, 2.6vw, 2.1rem)` | 400 | Mono, tabular |
| `type-block-title` | `0.95rem` | 500 | — |
| `type-body-soft` | `0.9rem` | 400 | `--ink-muted`, line-height 1.55 |
| `type-caption` | `0.75rem` | 400 | `--ink-muted` |
| `type-card-value` | `1.35rem` | 400 | Mono, tabular |
| `type-card-support` | `0.78rem` | 400 | `--ink-muted` |

**The timer is the only large element in the product.** It gets `clamp(3rem, 9vw, 4.5rem)` in Plex Mono at weight 400. Nothing else competes with it. This is `PRD.md` §6.3 (large timer, distraction-reduced interface).

---

## 4. Geometry and surface

| Property | Rule |
| --- | --- |
| Radius | Three steps only: `3px` (stamps, buttons, inputs), `4px` (panels), `6px` (the outermost shell). The current 7-step scale up to `2.75rem` is removed. |
| Shadow | **None.** Shadow tokens are deleted, not set to `none`. |
| Blur | **None.** No `backdrop-filter` anywhere. |
| Gradient | **None** on surfaces. The body ground is a flat colour. |
| Border | `1px solid var(--rule)`. One weight, one colour, everywhere. |

### 4.1 Separate with rules, not cards

The single most important structural rule in this system.

The current design communicates grouping by floating a panel above the ground. Carbon Copy communicates grouping the way a printed form does — by dividing a flat sheet:

- Metric groups are a grid with `1px` gaps, backgrounded by `--rule`, so the gaps read as ruled lines.
- Long lists use alternating row bands (`--paper-band`). This is the green-bar ledger pattern, and it exists for a reason: it stops the eye from skipping rows. `History` and `Community` benefit directly.
- Sections separate with a hairline plus whitespace.

A "card" in this system is a region of the same sheet, not an object resting on it.

### 4.2 Density

The style must survive `History` and `Community`, which are the densest surfaces in the product (see the section components under `components/features/history/sections/` and `components/features/community/sections/`). Because separation costs one pixel instead of a shadow plus a radius plus a padding ring, density improves rather than degrades under this system.

---

## 5. Components

### 5.1 Stamp — the one new component

Replaces `Badge` for task and session state. Mono, uppercase, `0.11em` tracking, `3px` radius, `4px 7px` padding.

**Size floor: `0.6875rem` (11px), never smaller.** Uppercase mono at tight tracking is the easiest element in this system to under-size, and the stamp is the sole carrier of task state (§2.3 removes colour-coded completion), so it cannot be treated as decorative chrome. Where a layout cannot fit an 11px stamp, the layout changes, not the stamp.

| Theme | Open | Filed |
| --- | --- | --- |
| Top Copy | Outlined — `--ink-open` text, `1px` border at 36% alpha | Outlined — `--ink-muted` text, `--rule` border |
| Carbon Sheet | **Solid** — `--ink-open` fill, `--paper` text, weight 600 | **Solid** — `--rule` fill, `--ink-muted` text |

The outline/solid split is the visual half of the dual personality: on the top copy the stamp has not been pressed yet; on the carbon sheet it has.

Stamp labels map to `PRD.md` §6.5 task states:

| State | Top Copy | Carbon Sheet |
| --- | --- | --- |
| Unclarified | `Unclear` | `Unclear` |
| Clarified | `Ready` | `Ready` |
| In Progress | `In circulation` | `In circulation` |
| Resolved | `Filed` | `Filed` |
| Recurring | `Returns` | `Returns` |

### 5.2 Timer

Plain descending figures. **No progress ring, no pulse, no breathing.** An honest number getting smaller is the entire design. Label above it in `type-section-label` reading `Remaining`.

### 5.3 Buttons

Primary is a solid ink block (`--ink` ground, `--paper` text; 13.86 : 1 light, 14.41 : 1 dark), `3px` radius, no shadow. Secondary is text with a `3px`-offset underline. Destructive uses `--ink-danger` and only under §2.4.

Minimum touch target `44 × 44px`. This closes the open `BACKLOG.md` item about `+5m` / `+10m` controls being too small on mobile.

### 5.4 Inputs

`--paper-raised` ground, `1px solid var(--rule)`, `3px` radius. Focus is a `2px` `--ink-open` ring with `2px` offset. This is consistent with §2.3 rather than an exception to it: a field holding focus is a field not yet finished.

### 5.5 Data

Bars, heatmaps, and sparklines use **two steps only**: `--rule` for elapsed or complete, `--ink-open` for current or incomplete. No gradients, no multi-series palettes. If a chart needs more than two categories, the chart is wrong for this product.

---

## 6. Motion

Paper does not breathe, float, or bounce. `animate-breathe`, `animate-float`, and the `bouncy` spring in `lib/motion.ts` are removed.

The replacement language is **state change, not spatial movement**:

| Event | Treatment |
| --- | --- |
| Content enters | Opacity `0 → 1`, 180ms, `ease-out`. No translation. |
| Value updates | Crossfade the figure, 120ms. |
| Task filed | Stamp presses: `scale(1 → 0.96 → 1)` over 120ms, then the row desaturates over 240ms. |
| Hover | Background tint only. No lift, no shadow, no scale. |

Total motion budget per interaction: **≤ 300ms**.

### 6.1 Reduced motion

Every animation ships a `prefers-reduced-motion: reduce` variant that resolves to an instant state change with no transition. This closes the open `BACKLOG.md` item for motion reduction across hourglass, particle, and pulse effects.

The `Progress Particles` feature from `PRD.md` §11.1 remains deferred; when built, it must be opt-in, must use `--ink-open` only, and must be fully suppressed under reduced motion.

---

## 7. Voice

Written as constraints, not as a phrase list, so that new copy can be generated correctly rather than matched against examples.

### 7.1 The two voices

| | Top Copy (light) | Carbon Sheet (dark) |
| --- | --- | --- |
| Person | Second person; addresses the reader | Impersonal; addresses no one |
| Syntax | Complete sentences | Fragments, ending in periods |
| Function | Grants permission | States what is recorded |
| Length | ≤ 12 words | ≤ 6 words |
| Example | `You don't need to think about this for now.` | `Filed. No further action.` |
| Example | `That's enough for tonight.` | `Civilization continues.` |

### 7.2 Theme resolution and voice

Voice is bound to the **resolved** theme, not to the user's stored preference.

`PRD.md` §6.7 offers Focus Aesthetic as Light / Dark / Adaptive, and Adaptive is the shipped default — `components/providers.tsx` sets `defaultTheme="system"` with `enableSystem`, and `lib/hooks/useAestheticMode.ts` already maps `adaptive` onto it. So for most users the voice is chosen by the operating system.

**Decision: Adaptive follows the system, and the voice follows with it.** There is no separate voice preference, and no pinning of voice for the duration of a session.

The consequence is intended and must not be treated as a defect: on a device with automatic appearance switching, the theme can change mid-session — and because Admin Night is an evening ritual, sunset switching will regularly land inside an active session. A user may see the closing line move from `You don't need to think about this for now.` to `Filed. No further action.` while they are working. Under §1.1 this is coherent: the record did not change, only which copy of it is being read.

Two implementation constraints follow:

1. Copy is selected at render time from the resolved theme. Copy strings are never persisted with a task, a session, or a summary — otherwise a stored string would contradict the theme on a later view.
2. A theme change must not re-animate or re-trigger copy that is already on screen. The text swaps in place under §6 (crossfade, 120ms). It must never read as a new notification.

### 7.3 Rules binding both voices

1. Never celebrate. No exclamation marks, no "Great job", no streaks, no counts framed as achievement.
2. Completion language is **release**, not reward (`PRD.md` §6.6).
3. Never imply the user is behind, slow, or avoidant.
4. Never reference other users individually. Presence is aggregate only (`PRD.md` §7.3).

### 7.4 The humour guardrail

**The target of the deadpan voice is always bureaucracy, administration, or civilization — never the user.**

`Civilization continues.` is in register. Anything that jokes about the user's procrastination, backlog size, or avoidance is out, permanently. The secondary audience in `PRD.md` §3.2 includes caregivers and people with mild executive dysfunction; for those readers the difference between deadpan-that-relieves and deadpan-that-shames is the difference between the product working and the product hurting.

Deadpan footnotes appear at 10–20% frequency and are disableable in settings, per the v0.2 PRD note carried in `docs/prd/archive/PRD.v0.2.0-2026-02-03.md`.

---

## 8. Illustration (Phase 2 — constraints only)

No illustration ships with this system. These constraints are recorded now so that later artwork cannot fight the interface:

- **Ink budget:** `--ink` for linework, `--ink-open` for a single accent. No other colour.
- **Technique:** Line only. No fills, no shading, no texture, no gradients.
- **Weight:** One stroke weight, matching the `1px` rule at 1× density.
- **Placement:** Empty states and the session closing screen only. Never adjacent to the timer or a task list.
- **Subject:** Objects and procedures of administration — forms, envelopes, stamps, filing. Never people, never faces, never anthropomorphised tasks.
- **Voice:** Follows §7.4. The joke is about the system, never the user.

---

## 9. Token architecture

The existing three-file split in `app/styles/` is sound and is kept:

- `tokens.css` — values
- `animations.css` — motion
- `utilities.css` — semantic classes

The existing **semantic layout tokens** (`--layout-*`, `--space-workbench-*`) and the layout token architecture described in `docs/design/layout-token-architecture.md` are **unchanged**. That system solves banner offset and safe-area handling correctly and is orthogonal to this change.

### 9.1 Changes by file

| File | Change |
| --- | --- |
| `components/ui/card-layouts.ts` | **Highest-leverage file.** All 11 presets encode blur + shadow + large radius and are consumed app-wide. Rewrite to flat/ruled equivalents; most surfaces convert through this one file. |
| `app/styles/tokens.css` | Replace palette with §2. Collapse radius scale to three steps. **Delete** `--shadow-soft`, `--shadow-panel`, `--shadow-pressed`. Add `--ink-open`, `--ink-open-wash`, `--paper-band`, `--ink-danger`, `--stamp-*`. Remove the `prefers-reduced-transparency` block. It existed to supply opaque fallbacks for the blurred glass surfaces; those surfaces are gone. The alpha values that remain (`--paper-band`, `--ink-open-wash`) are flat tints over a flat ground, so they need no fallback. |
| `app/styles/animations.css` | Remove `breathe`, `breathe-slow`, `float`. Add §6 motion set with reduced-motion variants. |
| `app/styles/utilities.css` | Redefine `type-*` per §3.3. **Delete** `glass-therapeutic` and `hover-lift` — both are defined but have zero usages app-wide. Add `stamp`, `rule-grid`, `banded-rows`. |
| `app/globals.css` | Remove the three-layer radial gradient body background and `background-attachment: fixed`. Flat `--paper` ground. Add global `font-variant-numeric: tabular-nums`. |
| `app/layout.tsx` | Swap `Plus_Jakarta_Sans` for `IBM_Plex_Sans` + `IBM_Plex_Mono`. |
| `lib/motion.ts` | Remove the `bouncy` spring. Retune `soft` and `gentle` to §6 durations. |
| `components/ui/badge.tsx` | Gains a `stamp` variant, or is superseded by a `Stamp` component. Decide during planning. |

### 9.2 Hard-coded styles requiring per-site removal

Measured on the current branch:

| Pattern | Occurrences | Files |
| --- | --- | --- |
| `backdrop-blur*` | 29 | 16 |
| `bg-gradient*` | 24 | 11 |
| `rounded-[calc(var(--radius)…)]` | 20 | 9 |
| `rounded-2xl` / `rounded-3xl` | 14 | 6 |
| `animate-breathe` / `animate-breathe-slow` | 4 | 4 |

**The `calc(var(--radius) …)` sites need particular care: retokenizing is not enough.** Each site adds a fixed offset to the base radius (`+1.2rem`, `+0.9rem`, `−0.125rem`, and so on). `--radius` is currently `1.125rem`; dropping it to the §4 scale leaves `calc(4px + 1.2rem)` ≈ 23px, which is still wrong. Every one of these expressions must be rewritten to a flat value from the three-step scale.

These sites are not confined to `components/ui/`. They also appear in four page files that no other row in this table covers: `app/(app)/history/page.tsx:91`, `app/(app)/community/page.tsx:51`, `app/(auth)/login/page.tsx:16`, and `app/(auth)/register/page.tsx:16`.

### 9.3 What does not change — and what only looks like it

`type-*` classes (**76 usages across 22 files**) are semantic. They are redefined centrally in `utilities.css` per §3.3 and every call site is untouched.

`workbench-*` is not one thing, and must not be counted as one. Of its 68 matches:

| Group | Count | Status |
| --- | --- | --- |
| Spacing utilities — `workbench-pad-*`, `workbench-gap-*` | 25 | **Untouched.** Redefined centrally. |
| `WorkbenchSection` component references | 15 | **Untouched.** Restyled inside the component. |
| Glass surface colour tokens — `bg-workbench-panel` (8), `border-workbench-divider` (8), `bg-workbench-shell` (4), `bg-workbench-rail` (4) | 24 | **Must change.** These name surfaces this system removes. |
| Inline `--workbench-divider` references | 4 | **Must change.** Same reason. |

So the migration is a token-layer change for the spacing and type vocabularies, but the 28 surface-token call sites are real per-site edits and belong in the §9.2 budget rather than here. Counting all 68 as "semantic, untouched" understates the work.

---

## 10. Accessibility

`PRD.md` §7.2 requires keyboard navigability, screen-reader support, and contrast compliance.

- Every colour pair in §2.1 and §2.2 is stated with its measured ratio, and **every composition those inks actually form is measured separately in §2.5**. Compliance is claimed from §2.5, not from the palette tables — an ink that clears AA against the bare ground can still fail on a tinted row or inside a filled stamp, and in an earlier draft of this system two of them did.
- **This change fixes two existing defects**, both measured on the current branch:
  - `--muted-foreground` (`#667685`) measures **3.78 : 1** on `--background` and **4.21 : 1** on `--card`. Both fail AA. `--ink-muted` (`#615d56`) measures **5.34 : 1** on the page and **4.87 : 1** in its worst composition, and passes in both.
  - `--success` (`#4d8f79`) measures **3.08 : 1** on `--background`, a clear AA failure. This system removes the success token entirely (§2.3), so the defect is designed out rather than retuned.

  Together these close the open `BACKLOG.md` item on insufficient contrast for small text and auxiliary colours, including the note that `muted` and `success` both fail on light grounds.
- State is never conveyed by colour alone. Every state carries a stamp with a text label, and filed tasks additionally carry a strikethrough.
- Focus is always visible: `2px` `--ink-open` ring at `2px` offset, never removed.
- Reduced motion is honoured system-wide per §6.1.

---

## 11. Open items carried forward

These are deliberately **not** decided here and belong to implementation planning or later phases:

1. Whether `Stamp` is a new component or a `Badge` variant (§9.1).
2. Visual regression snapshots in `tests/e2e/` will all fail by design; they need regeneration as part of the migration, not treated as breakage.
3. Illustration remains Phase 2 (§8).
4. `Progress Particles` and `Clear 3` (`PRD.md` §11.1) remain deferred; §6.1 records the constraints they must meet when built.

---

## 12. Summary

| Axis | Decision |
| --- | --- |
| Name | Carbon Copy |
| Themes | Top Copy (light, warm, second person) / Carbon Sheet (dark, clipped, impersonal) |
| Ground | `#eae8e2` / `#0e0c12` |
| Accent | `#5a5274` / `#b9b1d8` — one colour, one meaning: unfinished |
| Type | IBM Plex Sans + IBM Plex Mono, tabular figures globally |
| Surface | Flat. No shadow, no blur, no gradient. 1px rules, 3–6px radii |
| Structure | Separate with rules, not cards |
| Motion | State change, not movement. ≤ 300ms |
| Voice | Dual personality bound to the *resolved* theme, Adaptive included; humour targets bureaucracy, never the user |
