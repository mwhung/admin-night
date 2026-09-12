# Shadow Community (Companionship) — Product Requirement Document (PRD)

> **Version**: v1.1
> **Parent**: [Admin Night PRD](../../../PRD.md)
> **Upstream**: [Positioning](../../strategy/POSITIONING.v1.0.0.md)
> **Goal**: Create a sense of "I'm not alone" (companionship) without the distraction of active social interaction (chat/video).

## 1. Overview

**The "Shadow Community"** addresses the isolation of doing admin tasks by providing lightweight, asynchronous, and aggregated signals of presence. It allows users to feel the momentum of the group without being interrupted by it.

### Core Philosophy
1.  **Presence over Conversation**: We want to feel people, not talk to them.
2.  **Aggregate over Individual**: Focus on the "swarm" movement rather than individual profiles.
3.  **Asynchronous Synchronicity**: Signals should work whether users are online at the exact same second or just in the same "window" (day/week).

### 1.1 Role: Background, Not Foreground

Per [`PRD.md`](../../../PRD.md) §3.3, the primary social unit is **a small group of people who already know each other**, convened ad hoc — the original café behavior.

The Shadow Community is the **background hum**, not the main event:

| Layer | What it is |
|---|---|
| **Foreground** | The known small group in a pop‑up session |
| **Background** | Anonymous aggregate signals from everyone else |

This is a demotion from v1.0, where the anonymous crowd was implicitly the primary experience. It does not reduce the feature's importance — it clarifies what it is for. A stranger crowd cannot carry accompaniment on its own; it can make a room feel inhabited.

**Background is not the same as secondary in value.** Two different things are being ranked:

| | Strongest |
|---|---|
| **Mechanism** — what actually makes someone finish a task | The known small group |
| **Differentiator** — what no competitor can copy | The anonymous aggregate, especially the Intent Wall (§2 A.1) |

Nobody else has the data to say "18 people are avoiding reimbursements tonight." So this feature stays heavily resourced despite being background: it is what gets people in the door and what the product is recognized for, even though the friend in the room is what makes the session work.

### 1.2 Second Role: Content Substrate

The aggregates defined in this document are also the product's **primary content source** ([`POSITIONING`](../../strategy/POSITIONING.v1.0.0.md) §3.3). "Tonight, 18 people are avoiding reimbursements" is a post nobody else can write, renewable indefinitely, and generated as a byproduct of the product working.

This dual role imposes a hard constraint — see §6.

---

## 2. Feature Areas

### A) In-Session Micro-Community (The "Live" Feel)

*Context: Active during a session.*

#### 1. Intent Wall ("Before we start")
*   **Purpose**: Immediate "I'm not alone" validation upon entry.
*   **Strategic weight**: This is the product's **strongest emotional differentiator and its primary content engine**. Everything else here — timer, checklist, counters — is commodity. The three seconds where someone reads "Reimbursements ×18" and realizes they are not the only one who has been putting this off is the moment the product exists for. Resource it accordingly.
*   **Timing**: 3-5 seconds active during session entry/warm-up. Collapsible.
*   **UI Format: Bubble Cloud**
    *   Visual: Floating bubbles representing intent categories.
    *   Data: Category Name + Count (e.g., "Reimbursements x18", "Emails x12").
    *   Animation: Gentle floating/clustering.
*   **Interaction**: Passive viewing.

##### Content Output Contract

Intent aggregates are published externally (§1.2), so the aggregation layer must produce a form that is safe to publish as‑is:

*   **Shape**: `{ windowLabel, items: [{ category, count }], totalParticipants }`
*   **Anonymity at the sentence level, not just the row level**: a category with a count of 1 in a narrow window can identify a person to someone who knows them. Suppress or merge counts below a floor before the value leaves the aggregation layer.
*   **No free text ever leaves the system.** Categories only. If user-entered task titles are ever admitted to the Intent Wall, they are not publishable and must be flagged non-exportable at the type level.
*   **Never publish a number the app would not show a user, and never show a user a number we would not publish.**

#### 2. Ambient Reactions ("Cheering together")
*   **Purpose**: Momentum sharing without distraction.
*   **Timing**:
    *   Start of session (first 10s).
    *   Micro-milestone (Task/Step completion).
    *   Wrap-up (Final 2 mins).
*   **UI Format: Corner Counter**
    *   Visual: Small, persistent but subtle counters in the corner.
    *   Types: 👏 (Cheer), 🔥 (Momentum), 🌿 (Relief).
    *   Behavior: Updates in near real-time (debounced).
    *   **Private Echo**: User sees their own click immediately; community counts update periodically.

---

### B) Explicit Community Achievements (The "Ritual")

*Context: Visible on Dashboard / Community Page. Persistent.*

#### 1. Daily Window ("Today's Swarm")
*   **Goal**: "Someone is doing admin with me today."
*   **Metrics**:
    *   **Today's Progress**: Total micro-steps cleared (e.g., "1,284 steps cleared today").
    *   **Top Categories**: "Reimbursements are trending today."
*   **Badges (Rotating)**:
    *   e.g., "Paperwork Day", "Inbox Zero Day".

#### 2. Weekly Window ("The Clear-out")
*   **Goal**: Steady ritual progress.
*   **Strategic note**: This is a **co-op goal** — collective, non-competitive, no individual exposure. It is the only goal mechanic compatible with `PRD.md` §8.1, and the strongest return motivation in the product. v1.0 specified it as a single bullet; it should be treated as the main event of the Community page, not an ornament.
*   **Metrics**:
    *   **Weekly Progress Bar**: 0 → target community micro-steps.
    *   **Weekly Theme**: Auto-named by dominant category (e.g., "Email Cleanup Week").
*   **Reward**:
    *   Unlocks a shared asset (background, sound, new "deadpan" fact) when 100% is reached.

##### ⚠️ Low-Population Failure Mode

**A fixed 10,000-step target is wrong at launch.** A bar that barely moves is a public announcement that nobody is here — it converts the feature from motivation into evidence of failure, and it is the first thing a visitor arriving from content will see.

The target must therefore be **derived, never hardcoded**. Two acceptable strategies:

| Strategy | When | Behavior |
|---|---|---|
| **Population-scaled target** | Default | Target derived from recent active participants, so the bar completes at a satisfying cadence regardless of size |
| **Session-scoped pool** | Very low density | Drop the goal to a single session ("tonight, this room, 50 steps together"). A small room that fills its own bar beats a global bar at 2% |

Requirement: the target must never be set so that the bar appears stalled, and it must never be inflated to appear healthy (§6).

#### 3. Monthly Window ("The Reflection")
*   **Goal**: Satisfaction and "We did it".
*   **Feature: Deadpan Facts Card**
    *   Humorous, dry stats summary.
    *   *Example*: "This month, we collectively cleared 42,311 micro-steps. That is approximately 3 lifetimes of bureaucracy."

---

## 3. Data Requirements

### Privacy Principles
*   **No PII**: All community stats are aggregated.
*   **No Direct Messaging**: No user-to-user targeting.
*   **Time-Boxing**: Data is buckets by Day/Week/Month, not indefinite individual histories.
*   **Nothing in this document is room-scoped**: every surface defined here sits *above* the room and is therefore aggregate-only, without exception. Nicknames visible inside a private pop-up room (`PRD.md` §7.3) must never reach an Intent Wall category, a reaction count, a milestone total, or any published figure.

### Schema Additions (Conceptual)
*   **CommunityIntent**: Log anonymous intents (Category, Timestamp).
*   **CommunityReaction**: Log reaction events (Type, Timestamp).
*   **CommunityMilestone**: Track aggregate step counts per window.

---

## 4. User Flows

### Flow 1: Joining a Session
1.  User clicks "Start Session".
2.  **Intent Wall** appears overlaying the setup/warm-up screen ("You are joining 42 others working on...").
3.  User selects their task/intent.
4.  Session starts.

### Flow 2: Working & Reacting
1.  User completes a step.
2.  **Corner Counter** increments subtly.
3.  User clicks "🔥" button.
4.  Own count +1 immediately.
5.  Global count updates after short interval.

### Flow 3: Checking Community
1.  User visits "Community" page.
2.  Sees **Weekly Progress Bar** (e.g., 65% full).
3.  Sees **Deadpan Fact** of the month.
4.  Sees locked/unlocked rewards.

---

## 5. Success Metrics

*   **Participation Rate**: % of active sessions logging an intent.
*   **Reaction Density**: Avg reactions per active user per session.
*   **Retention**: Does viewing the Community Page correlate with higher D7 retention?
*   **Relief Rate contribution** (primary, see [`PRD.md`](../../../PRD.md) §9.4): does exposure to the Intent Wall move Relief Rate? This is the direct test of whether the "I'm not alone" moment does what we claim.

---

## 6. Data Honesty Principle 🔴

> **Every number shown in this product is real, or it is not shown.**

This is a hard constraint, not a guideline.

### 6.1 Rules

1. **No inflation.** Never pad counts, never seed fake participants, never apply a multiplier to make a window look busier.
2. **No placeholders in production paths.** Mock or sample values must not be reachable by a real user. A placeholder that ships is indistinguishable from a lie.
3. **Small numbers ship as-is.** "3 people are here tonight" is not a failure state. It is more affecting than "1,284 steps cleared," and it is on-brand.
4. **Derived values must be traceable.** Any displayed statistic must have an identifiable computation over real rows. If nobody can say exactly which rows produce a number, it does not ship.
5. **Absence is shown as absence.** An empty window says the window is empty. It does not borrow from an adjacent window to appear populated.

### 6.2 Why this is non-negotiable

Two independent reasons, either sufficient on its own:

- **The brand premise is honesty.** The product's entire proposition is quiet, non-performative, and unexaggerated. A single inflated statistic invalidates it, and users who suspect inflation do not file a bug — they leave.
- **These numbers are published.** Per §1.2, aggregates go out as public content. Inflated in-app numbers become false public claims.

### 6.3 Status

This principle formalizes a concern already surfaced during development (see the `Collaboration Energy` data-authenticity and `community stats` definition work). It is promoted here from case-by-case correction to a standing constraint that applies to every statistic in `lib/community/aggregation.ts` and every Community and History surface.
