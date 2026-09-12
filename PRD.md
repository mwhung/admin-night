# Admin Night — Product Requirement Document (PRD)

> Version: v1.0 (MVP)
>
> Product Type: Web App (PWA‑ready)
>
> Upstream source of truth: [`docs/strategy/POSITIONING.v1.0.0.md`](docs/strategy/POSITIONING.v1.0.0.md)
>
> Copy standard: [`docs/design/voice-and-tone.md`](docs/design/voice-and-tone.md)
>
> Product Goal: Give people whose executive function stalls a shared ritual for getting through life admin — together, at the same time, without being watched.

> **Version note**: previous files were numbered v0.1 (root) and v0.2 (archive) inconsistently; the root document was in fact the newer one. Numbering is corrected here and continues from v1.0.

## Operation Modes

1. **Guest Mode (Anonymous)**
   - No registration/login required.
   - Can create and join sessions in real time.
   - Can view community information.
   - No task recommendations, personal history, task drawer, or other cumulative features.
   - Records are not persisted across devices or sessions.

2. **Registered Mode (User)**
   - Full features enabled.
   - Personalized task recommendations and task drawer.
   - Comprehensive history and insights.
   - Data persists across all devices.

## Account & Authentication UI (2026 Trends)

- **Banner/Header**: Top-right corner provides "Sign In", "Sign Out", and "Register" options.
- **Settings Integration**: Dedicated "Account" section for managing profile, security, and data transparency.
- **Design Philosophy**: 2026 Therapeutic UI - minimalist, adaptive, and privacy-focused.

---

## 1. Product Overview

### 1.1 Product Vision

Admin Night is a **ritual container** for life maintenance.

It comes from a real behavior: a few friends agree to meet at a café and each grind through their own boring admin. Nobody helps anybody. Being in the same room is the whole mechanism. The product restores that on demand — and provides a room already occupied for anyone without a café, or without friends free that night.

Instead of pushing users to be more productive, the product focuses on:
- Reducing mental load
- Lowering task‑starting friction
- Providing companionship without observation

> *“You don’t need to do everything — you just need to stop carrying it.”*

---

### 1.2 One‑Sentence Value Proposition

> **A nightly ritual for brains that stall — shared time for the boring, dreaded tasks, with company and without being watched.**

This is not a productivity tool, a focus app, or an accountability tool. See [`POSITIONING`](docs/strategy/POSITIONING.v1.0.0.md) §2.3.

---

## 2. Problem Definition

### 2.1 Target Problems

Admin tasks are:
- Vague and emotionally heavy
- Easy to postpone
- Poorly handled by traditional to‑do apps

Users often:
- Know *that* they need to do something
- But not *how to start*
- And avoid doing it alone

---

### 2.2 Why Existing Solutions Fail

| Solution | Limitation |
|-------|-----------|
| To‑do apps | Assume task clarity and motivation |
| Calendar blocking | Too rigid, no emotional support |
| Focus apps | Designed for deep work, not admin |

---

## 3. Target Users

### 3.1 Primary Users

**People whose executive function stalls on low‑stakes, high‑dread tasks.**

Deliberately broader than any single diagnosis:
- ADHD adults
- Burnout and recovery
- New parents
- Chronic illness, brain fog
- Depression‑adjacent avoidance

The product never asks anyone to self‑identify with a label, and no diagnosis appears in product copy. Precision targeting lives in the content channel, not the app. See [`POSITIONING`](docs/strategy/POSITIONING.v1.0.0.md) §2.2.

### 3.2 Secondary Users
- Knowledge workers under high cognitive load
- Designers, engineers, researchers
- Freelancers
- Caregivers

### 3.3 Primary Social Unit

**A small group of people who already know each other, convened ad hoc.** Strangers are ambient background, not the main event. This follows directly from the origin behavior in §1.1 and governs the session model in §6.2.

---

## 4. Core Use Cases

Two paths, in order of expected volume. They map to the two tracks in §6.2.

**Primary — convening (pop‑up)**
> **“I have a pile of annoying life tasks. I'll open a room tonight and tell the group chat — whoever shows up, shows up. At least I won't be doing it alone.”**

**Secondary — arriving (anchor)**
> **“I have several annoying life tasks I’ve been avoiding. There’s an Admin Night session tonight. I’ll join and clear at least one thing.”**

The secondary path is how most people arrive the first time, including everyone who comes from content. The primary path is what keeps them.

---

## 5. Product Principles

1. **Clarity over completeness**  
   The goal is to clarify the first step, not plan everything.

2. **Presence over interaction**  
   Users feel others, without needing to talk.

3. **Relief over achievement**  
   Completion should feel like release, not performance.

4. **Ritual over optimization**  
   Predictable shape, predictable flow. The *session* is always the same; the *clock* is not.

   Under the dual‑track model (§6.2) a ritual is something you can drop into without deciding anything — same setup, same timer, same wrap‑up, every time. Anchor sessions add a fixed clock time for people who need one, but a fixed schedule is not what makes this a ritual.

---

## 6. Functional Requirements (MVP)

### 6.1 Admin Inbox (Deferred to Post‑MVP)

**Description**  
A low‑friction inbox to capture admin‑type tasks without clarification.

**Status: Descope for MVP (Confirmed)**
- Functionality absorbed by **6.3 Admin Mode UI** during the "Setup" phase.
- Users capture tasks directly when starting a session.
- Captured tasks for registered users will be stored in a "Task Drawer" (conceptual) to be automatically surfaced in the next session.
- Outside of active sessions, there is currently no separate entry point for task capture in MVP.

---

### 6.2 Admin Night Sessions

**Description**  
Shared time blocks where users work on admin tasks together.

**Requirements**
- Real-time create / join / leave session flow (Guest + Registered)
- Show live participant count
- Session timer (custom 15–60 min)
- **Dual-track session model (see below)**

#### Session Model: Pop‑up First, Anchored for Newcomers

| Track | Role | Status |
|----|----|----|
| **Pop‑up sessions** | The default and dominant mode. Anyone opens one at any time and invites friends in. Matches the origin behavior in §1.1. | MVP |
| **Anchor sessions** | A small number of recurring fixed windows. **Their purpose is not to serve regulars — it is to guarantee that a first‑time visitor arriving from content never walks into an empty room.** An empty room kills a new user exactly once. | MVP |

Anchor day/time is a **tunable parameter, not a product decision**. Ship the mechanism; set the schedule from data once sessions are running.

Rationale for promoting this from "Future Direction" to MVP: the ritual is the product. Every other feature assumes the user comes back, and **nothing currently shipped gives them a reason to.** (The Community Progress Pool in §11.1 is the other candidate, but it is Post‑MVP and needs population to work.)

**Non‑Goals (permanent)**
- Chat
- Video or audio between users

These are not deferred. The app is the quiet room; identity and conversation live in the content channel. See [`POSITIONING`](docs/strategy/POSITIONING.v1.0.0.md) §4.

---

### 6.3 Admin Mode UI

**Description**  
A distraction‑reduced interface activated during sessions.

**Requirements**
- Minimal color palette
- Large timer
- Current task focus view
- Optional ambient sound toggle

**Layout System Standard (2026)**
- Session layout spacing must use semantic layout tokens, not page-local magic numbers.
- Sticky banner offset and safe-area handling must be resolved through runtime + derived tokens.
- Reference implementation: `docs/design/layout-token-architecture.md`

---

### 6.4 AI Task Clarification (Future Phase)

**Description**  
AI suggests a small set of concrete first steps for vague tasks.

**Status: Deferred**
- Will be implemented in the next major update.
- Focus for MVP is on the core ritual and basic task management.

---

### 6.5 Task States

Tasks must support the following states:

| State | Meaning |
|----|----|
| Unclarified | Captured but vague |
| Clarified | First step defined |
| In Progress | Actively working |
| Resolved | No longer needs attention |
| Recurring | Returns later |

---

### 6.6 Completion Feedback

**Description**  
Provide emotional closure when a task or step is completed.

**Requirements**
- Subtle visual transition
- Optional soft sound / haptic
- Short reassuring message (non‑celebratory)

Example copy:
> “You don’t need to think about this for now.”

All copy must satisfy [`docs/design/voice-and-tone.md`](docs/design/voice-and-tone.md).

---

### 6.6.1 Relief Signal

**Description**
A single tap at the end of a session capturing the only outcome the product actually promises.

**Requirements**
- One question, one tap, skippable: **lighter / same / heavier**
- No follow-up, no free text, no "tell us more"
- Available to Guest and Registered users
- Feeds §9.4

**Why this exists**
Every other metric in §9 measures behavior. This is the only one that measures the promise. It also serves as the product's outcome evidence in place of any clinical claim, and as the single most useful public statistic we could own.

---

### 6.7 User Preferences & Settings

**Description**  
Provide users with granular control over their therapeutic environment and data.

**Requirements**
- **Ritual & Session**:
    - Default Session Duration (25/45/60 min)
    - Ritual Reminders toggle (preference is captured in MVP; web push delivery ships immediately after — see §8)
- **Therapeutic Environment**:
    - Focus Aesthetic (Light/Dark/Adaptive)
    - Ambient Soundscapes toggle
    - Task Sounds (auditory feedback) toggle
- **Privacy & Presence**:
    - **Presence Visibility (Public/Anonymous/Private)** — governs **public rooms only**. Previously shipped (`presence_visibility` in `app/api/user/preferences/`) without defined semantics; defined here against §7.3:
        - `public` — nickname visible to others in a public room
        - `anonymous` — counted in the participant total, no nickname (**default**)
        - `private` — not counted in the participant total at all
      Private invite‑only rooms always show nicknames and ignore this setting; joining one is itself the consent.
    - History Data Detail (Basic/Detailed/Deep)
- **Data Sovereignty**:
    - Export Footprint: Download all personal data (tasks, preferences) in JSON format.
    - Purge All History: Irreversibly delete all task history and session participation data.

---

## 7. Non‑Functional Requirements

### 7.1 Performance
- Session join latency target (production): < 2 seconds
- Session join smoke benchmark (development/E2E): < 6 seconds
- AI response < 5 seconds (acceptable)

### 7.2 Accessibility
- Keyboard navigable
- Screen reader friendly
- Color contrast compliant

### 7.3 Privacy

Privacy is **layered by surface**, not uniform. A flat "aggregate numbers only" rule would make §3.3 impossible — if you invite a friend into a room and cannot see they arrived, the invitation is pointless.

| Surface | Who is visible | Rule |
|----|----|----|
| **Private pop‑up room** (invite‑only) | Nicknames of people in the room | You already know these people; that is why you invited them. Nickname only — no profile, no history, no cross‑session identity. |
| **Public room** | Governed by each user's Presence Visibility (§6.7) | Default is anonymous. |
| **Everything above the room** — community pages, Intent Wall, history, all published content | Nobody | Aggregate only, always. No exceptions. |

**Invariants at every layer**
- **No public profiles.** A nickname in a room is not a profile: it is not clickable, not persistent across sessions, and carries no history.
- **No task sharing between users.** Task content never leaves its owner, in any room type.
- **No user-to-user targeting.** No direct messaging, no follow, no mention.
- **Identity never escapes the room.** A nickname visible inside a private room must not appear in any aggregate, export, or published surface.

---

## 8. Out of Scope

### 8.1 Permanently excluded

**Competitive gamification.** Points, streaks, leaderboards, personal quotas, and comparative stats. Anything that turns completion into a score or creates a debt the user can default on.

**Completion aesthetics are explicitly *in* scope** — closure feedback, dissolve animations, sound, the satisfaction of an item leaving the list. The line is:

> **No competitive gamification. Yes to completion aesthetics.**

The distinction: we instrument *closure*, never *score*.

#### What this rule is actually against

The objection is to **pressure**, not to **retrospection**. Looking back at what you did is fine and often the point; being measured against a target, a record, or a past self is not.

| ✅ Retrospection | ❌ Pressure |
|----|----|
| "Here are the nights you showed up." | A streak that breaks |
| "You have closed 40 loops." | "You're 2 short of last week" |
| "This session closed three tasks." | "Your fastest ever was 12 minutes" |
| Remaining open loops, stated plainly | A target number of loops to close |

Practical tests — **a surface showing one user their own activity** fails if it:
1. Implies a **continuous run** that can be broken
2. Names a **personal best** or any superlative (*fastest*, *most*, *best*)
3. States a **target** the user can fall short of
4. Compares the user to **other users**

**Collective surfaces are exempt from test 3.** The Community Progress Pool (§11.1) has a target by design, and that is fine: no individual can fall short of it, nobody's contribution is attributed, and not reaching it costs no one anything. A shared goal is not a personal quota. The exemption covers test 3 only — tests 1, 2 and 4 still apply, so no community streaks and no contributor rankings.

**Compliance note**: `/history` shipped before this rule and fails tests 1 and 2 in two places. It is being reworked rather than removed — see §11.1 and `BACKLOG.md`.

**Public or private chat.** See §6.2 Non‑Goals.

**B2B / team offerings.** Considered and rejected — see [`POSITIONING`](docs/strategy/POSITIONING.v1.0.0.md) §6.1.

**Diagnosis‑based product copy or medical claims.** See §3.1.

### 8.2 Deferred (MVP only)

- Mobile native apps
- Deep third‑party integrations (Gmail, Slack)

### 8.3 Removed from this list

- **Ritual Reminders** — previously listed as out of scope, which contradicted §6.7 and undermined the anchor sessions in §6.2. Anchor sessions without a nudge do not function. Preference capture is MVP; web push delivery follows immediately.

---

## 9. Success Metrics (MVP)

> §9.1–9.3 measure behavior. §9.4 measures the promise. **§9.4 is the primary metric**; the others are diagnostics for it.

### 9.1 Activation Metrics
- % of users who join at least one Admin Night

### 9.2 Engagement Metrics
- Avg tasks resolved per session
- Session completion rate

### 9.3 Retention Signals
- Weekly return rate
- Re‑joining shared sessions week over week

### 9.4 Outcome Metric — Relief Rate 🔑

**Definition**: of sessions where the signal was **answered**, the % answering **lighter**.

The signal is skippable (§6.6.1), so the denominator is answered sessions, not completed sessions — otherwise a rise in skip rate reads as a fall in relief. **Track response rate as a separate health check**: if it drops, the metric is no longer representative and a falling Relief Rate cannot be distinguished from people not wanting to answer.

**Why it is primary**: the product's thesis is that shared presence reduces the dread of life admin. Behavior metrics can all look healthy while the thesis is false — people can show up, complete tasks, and still feel exactly as bad. Relief Rate is the only number that can falsify the product.

**Downstream uses**:
- Gate on any monetization work ([`POSITIONING`](docs/strategy/POSITIONING.v1.0.0.md) §7.2)
- Outcome evidence in place of clinical claims
- The single statistic most worth publishing

**Secondary cut**: Relief Rate for *pop‑up sessions with invited friends* vs. *anonymous sessions*. This directly tests §3.3 — whether the known small group really is the stronger unit.

---

## 10. Risks & Mitigations

| Risk | Mitigation |
|----|-----------|
| Low session attendance | Anchor sessions (§6.2) **concentrate** scattered attendance into a predictable window — they do not by themselves guarantee anyone shows up. The guarantee comes from staffing the early anchors with a seed group (see the cold‑start row below). Both are required; neither works alone |
| AI suggestions feel wrong | Allow easy skip / edit |
| Users expect chat | Clear positioning & copy |
| **Content cannibalizes the product** | Content that resolves the feeling removes the reason to open the app. Editorial rule: deliver recognition, never relief. See [`voice-and-tone.md`](docs/design/voice-and-tone.md) §4.1 |
| **Cold start: no sessions, no data, no content** | Run sessions manually with a seed group for the first weeks. **Never fabricate numbers to compensate** — see [`SHADOW_COMMUNITY_PRD`](docs/prd/features/SHADOW_COMMUNITY_PRD.v1.1.0.md) §6 |
| **Voice depends on one author** | The voice is the moat and cannot be outsourced early. Structurally caps growth rate. Accepted cost, recorded so it is not discovered later |
| **Humor fatigue** | Jokes decay faster than points. Minimum pool sizes and no‑repeat rules in [`voice-and-tone.md`](docs/design/voice-and-tone.md) §5 |

---

## 11. Future Considerations (Post‑MVP)

### 11.1 Completion Aesthetics & Collective Progress

> Rewritten to match the §8.1 stance. Personal quantification is removed; closure feedback and collective progress remain.

**Retained**
- **Progress Particles**: Soft “light points” visual feedback upon step completion. Pure completion aesthetics — no accumulation, no total.
- **Community Progress Pool**: Aggregate steps completed by everyone, no personal data revealed. Collective and non‑competitive by construction — the only "goal" mechanic compatible with §8.1, and the strongest return motivation available to us. Underbuilt relative to its value; see [`SHADOW_COMMUNITY_PRD`](docs/prd/features/SHADOW_COMMUNITY_PRD.v1.1.0.md) §2 B.2.

**Removed**
- ~~**Clear 3**~~ — a quota is still a quota, even a gentle one. Setting a number the user can fall short of contradicts "relief over achievement."
- ~~**Weekly Insight Cards (personal)**~~ — personal quantification of ritual consistency is a streak by another name. Community‑level summary cards survive under §11.1 Retained and the monthly Deadpan Facts card.

**Open item**
- `AchievementDef.rarity` (`common` → `legendary`) is a collection ladder. Achievements are kept as **voice carriers, not collectibles**; de‑emphasizing the rarity treatment is tracked in `BACKLOG.md`.

### 11.1.1 History Compliance Rework

`/history` shipped before the §8.1 rule existed. Two sections fail it. **Decision: rework, not remove** — the retrospection is worth keeping; only the pressure framing has to go.

**Status: done.**

| Section | Failed | Rework as shipped |
|----|----|----|
| `four-week-activity-section.tsx` | Test 1 — a density‑shaded grid reads as a contribution graph, and a contribution graph is a streak | Retitled **"Nights You Showed Up"** / "Last 4 weeks. On or off." Opacity scaling by session count removed; a night is now binary. Tooltip no longer exposes a per‑day count. No consecutive‑day highlighting exists or may be added. |
| `rapid-triple-release-section.tsx` → `cleared-night-section.tsx` | Test 2 — "your quickest session" is a personal best, and the three‑task bar is the deleted Clear 3 | Retitled **"Cleared Night"** / "The last session that closed a few things." Selection changed from *fastest* to **most recent**; the Clear‑3 bar dropped to "more than one task"; `durationMinutes` removed from the contract so speed cannot be re‑surfaced. Hero value is the task count, support is the date. |
| `focus-ledger-section.tsx` | — passes | Counts and remaining load, no target and no comparison. Unchanged. |

The qualifying threshold (`CLEARED_NIGHT_MIN_TASKS`) is a display filter only and is never shown to the user as a bar to clear. The empty state says "Nothing to recall yet," not what would qualify.

Renamed throughout, no compatibility shim: `FastestTripleReleaseSession` → `ClearedNightSession`, `buildFastestTripleReleaseSession` → `buildClearedNightSession`, `formatFastestTripleRelease` → `formatClearedNight`, `RapidTripleReleaseSection` → `ClearedNightSection`.

Copy for both passes [`voice-and-tone.md`](docs/design/voice-and-tone.md) §9.

### 11.2 Atmosphere & Tone
- **Time-box Themes**: Switchable timer skins (e.g., Tea Timer, Hourglass) that adjust visuals, microcopy, and ambient soundscapes.
- **Visual-Writing Mode Linkage**: Link the visual theme to the microcopy's personality.
    - **Light Mode (Healing Style)**: Accompanied by therapeutic, reassuring, and warm text.
    - **Dark Mode (Dead Humor Style)**: Accompanied by deadpan, factual, and dryly humorous text (e.g., "Filed.", "Civilization continues.").

### 11.3 Extended Features
- iOS app for ritual reminders.
- ~~Admin history & mental load insights.~~ **Already shipped** — `/history` carries ten sections. Remaining work on this surface is a compliance review against §8.1, not new features; see §11.1 Open item and `BACKLOG.md`.
- **Task Drawer:** Automatically carry over unfinished tasks from the previous session to the next "Setup" screen.
- **AI Clarification:** Integrated agent to help break down overwhelming tasks during the setup phase.
- Light integrations (email forwarding, browser extension).

---

## 12. Open Questions

### Resolved
- ~~When should Community Day fixed shared windows launch?~~ → Replaced by the dual‑track model in §6.2. Pop‑up is the default; anchor sessions ship in MVP with schedule as a tunable parameter.
- ~~Is gamification in or out?~~ → §8.1. No competitive gamification, yes to completion aesthetics.
- ~~Who is the primary user?~~ → §3.1. Executive function that stalls, broader than any diagnosis.

### Open
- What should the default session length be within the 15–60 min range?
- Should users pick a task before joining?
- **Anchor schedule**: which days and times, and how many per week? Set from data, not upfront.
- **Invite flow for pop‑up sessions**: what is the lowest‑friction way to pull a friend into a room? Constraint set by §7.3 — a room link needs no account, no profile, and no social graph, and the nickname it grants is scoped to that room only. This is the only growth loop compatible with §7.3 and the most direct expression of §3.3.
- **Nickname source for Guests**: a guest in a private room needs something to be called. Assigned, self-chosen at the door, or per-room? Must not become an identity that persists across rooms (§7.3).
- **Community Progress Pool scaling**: a bar that does not move is a public signal that nobody is here. Scale the threshold to live population, or scope it to a single session in early days? See [`SHADOW_COMMUNITY_PRD`](docs/prd/features/SHADOW_COMMUNITY_PRD.v1.1.0.md) §2 B.2.
- **Monetization** is deliberately not an open question yet — it is gated on §9.4. See [`POSITIONING`](docs/strategy/POSITIONING.v1.0.0.md) §7.

---

**End of PRD**
