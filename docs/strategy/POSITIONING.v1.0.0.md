# Admin Night — Positioning & Strategy

> **Version**: v1.0.0
> **Date**: 2026-09-12
> **Status**: Source of truth for positioning. `PRD.md` must align with this document.
> **Downstream**: [`PRD.md`](../../PRD.md), [`docs/design/voice-and-tone.md`](../design/voice-and-tone.md), [`SHADOW_COMMUNITY_PRD`](../prd/features/SHADOW_COMMUNITY_PRD.v1.1.0.md)

---

## 1. Origin

Admin Night started from a real behavior, not a market gap:

> A few friends agree to meet at a café and each grind through their own boring life admin — reimbursements, forms, unopened mail, the email you've been avoiding. Nobody helps anybody. Being in the same room is the whole mechanism.

Two things follow from this origin, and they govern the rest of this document:

1. **The primary social unit is a small group of people who already know each other**, convened ad hoc. Strangers are ambient background, not the main event.
2. **The humor comes from the tasks, not from the people.** Life admin is objectively absurd. That absurdity — bureaucracy, forms, the letter from the government — is the source of the product's voice.

---

## 2. Positioning

> **A nightly ritual for brains that stall.**

Not an ADHD productivity tool. Not a focus app. Not a to-do app.

### 2.1 Who this is for

**Primary**: people whose executive function stalls on low-stakes, high-dread tasks.

This is deliberately broader than any single diagnosis:
- ADHD adults
- Burnout and recovery
- New parents
- Chronic illness, brain fog
- Depression-adjacent avoidance

### 2.2 Why "ADHD" is not in the product name

Three reasons, in order of weight:

1. **No medical claims.** Naming a condition invites an efficacy claim we cannot and should not make. "For brains that stall" describes a state, not a diagnosis.
2. **Larger addressable audience.** The stall state is near-universal under load; the diagnosis is not.
3. **Division of labor.** Precision targeting belongs in the *content channel*. The *product* stays broad enough that nobody has to self-identify with a label to open it.

### 2.3 What we are not

| Not this | Because |
|---|---|
| A productivity tool | We do not optimize output. We reduce the cost of starting. |
| A focus/deep-work app | Admin is shallow, fragmented, and emotionally loaded. Different problem. |
| An accountability tool | No surveillance, no streak punishment, no performance. |
| A B2B product | See §6. Explicitly excluded. |

---

## 3. The B×C Model

The business rests on one structural claim:

> **Content is not marketing for the product. Content is a byproduct of the product.**

### 3.1 Why neither half works alone

**Vertical alone** (compete as an executive-dysfunction app): loses on features and clinical credibility to better-funded incumbents.

**Content alone** (build an audience around the absurdity of life admin): an audience with no business attached.

**Together**: content is the acquisition channel *and* the differentiation. We do not need feature parity with anyone. We need to be the one that sounds like the people we are for.

### 3.2 The loop

```
Content (sourced from real aggregate session data)
  → Identification ("this is me")
  → Join a session (guest mode, no signup)
  → Session produces new aggregate data
  → New content
```

This compounds rather than requiring constant fresh input. Guest mode is load-bearing infrastructure for this loop, not a convenience feature: traffic arriving from content is low-intent, and any signup wall kills the conversion.

### 3.3 Native content sources

The product already generates its own material:

| Source | Implementation | Why it works |
|---|---|---|
| **Intent Wall aggregates** | `CommunityIntent` | "Tonight, 18 people are avoiding reimbursements, 12 are avoiding email, 3 are avoiding a letter from the government." Anonymous, renewable, and nobody else has this data. |
| **Deadpan Facts** | `components/features/community/deadpan-facts.tsx` | Monthly aggregate stats, dryly stated. |
| **Achievement lines** | `lib/achievements/definitions.ts` | Already written as standalone one-liners. |

---

## 4. The Room and the Hallway

The product's most-questioned design choice — anonymous, aggregate, no chat — is correct under this model, not a compromise.

> **The app is the quiet room. The content channel is the loud hallway.**

| Layer | Where | Character |
|---|---|---|
| Identity, peer recognition, talking | Content channel, community space | Loud, expressive, opt-in |
| Doing the actual task | The app | Quiet, anonymous, aggregate |

This resolves the tension between "this audience needs to feel accompanied" and "this audience is shame-sensitive and does not want to be watched." The accompaniment happens outside the session. The session stays safe.

**Consequence**: `PRD.md` §6.2's no-chat non-goal stands permanently. It is not revisited.

**One carve-out — the private room.** "Identity lives outside the app" is about *strangers*. Inside an invite-only pop-up room, participants see each other's nicknames, because §4.1 makes the known small group the primary unit and an invitation you cannot see accepted is not an invitation. This is not a profile and not a social graph: a nickname scoped to one room, with no history, no persistence, and no escape into any aggregate. Full rules in `PRD.md` §7.3.

The principle underneath is narrower than "anonymous": **nobody is ever observed by someone they did not choose to be in a room with.**

### 4.1 Foreground and background

Per §1, the social model has two layers and they are not equal:

- **Foreground — the known small group.** Inviting friends into a pop-up session is the original café behavior, restored. This is the primary experience and the only growth loop that does not violate the privacy stance.
- **Background — the anonymous crowd.** Shadow Community aggregates provide the "others are doing this too" hum. Supporting, not primary.

---

## 5. Session Structure: Pop-up First, Anchored for Newcomers

A fixed weekly time and ad-hoc sessions serve different jobs. We need both, weighted toward ad-hoc.

| Track | Role | Notes |
|---|---|---|
| **Pop-up sessions** | The default and dominant mode | Anyone opens one at any time; invite friends in. Matches the origin behavior. |
| **Anchor sessions** | Cold-start guarantee for newcomers | A small number of recurring fixed windows. **Their purpose is not to serve regulars — it is to guarantee a first-time visitor arriving from content never walks into an empty room.** An empty room kills a new user exactly once. |

Anchor session day/time is a tunable parameter, not a product decision. Set it from data once sessions are running.

---

## 6. Excluded Paths

Recorded so they are not relitigated.

### 6.1 B2B ("Admin Hour" for companies) — excluded

A corporate offering would solve frequency (month-end deadlines), payer (company budget), and cold-start (captive teams). It was considered and rejected: it requires a sales motion, a compliance surface, and a product voice incompatible with §1. Not pursued.

### 6.2 Competitive gamification — excluded

See `PRD.md` §8. Points, streaks, leaderboards, and personal quotas are out. Completion aesthetics are in.

---

## 7. Monetization

> **Status: unvalidated hypothesis. No pricing is specified, and no paywall is to be designed, until the gate in §7.2 is passed.**

### 7.1 Honest assessment of the current build

The shipped feature set is a timer, a task checklist, anonymous counters, and four achievements. **Nobody would pay for that, and we should not pretend otherwise.** Any monetization design done now would be designed against a product that has not yet demonstrated it works.

### 7.2 The gate

Do not design a paywall until both are true:

1. **Relief Rate** (see `PRD.md` §9.4) is measured and positive across a meaningful sample.
2. **Weekly return rate** shows people come back without being pushed.

Rationale: the product's entire premise is an emotional outcome. If that outcome is not demonstrable, there is nothing to sell. Proving it comes first.

### 7.3 Candidate surfaces, when the gate is passed

Ranked by plausible willingness to pay, for later evaluation only:

1. **Cross-session continuity** (Task Drawer, carryover) — turns sessions into a system rather than isolated events
2. **AI clarification** — attacks the single hardest friction: "I don't know how to start"
3. **Private group rooms** — people pay for groups more readily than for solo tools
4. **History and insight depth**

### 7.4 Billing cadence

If and when subscription happens: **annual-first.**

A user who opens the app a few times a month re-evaluates a monthly charge every single month. Annual billing moves that decision from twelve times a year to once. This is a product-structural consequence of low frequency, not a growth tactic.

### 7.5 Out of scope for this repository

Content calendar, channel strategy, merchandise, and paid advertising are not tracked here.

---

## 8. Risks

| Risk | Severity | Mitigation |
|---|---|---|
| **Content cannibalizes the product** | Critical | Content that fully resolves the feeling removes the reason to open the app. Editorial rule: content delivers *recognition*, never *relief*. The pile must still be there when the post ends. See voice guide. |
| **Cold start: no data, no content** | High | Run sessions manually with a seed group for the first weeks. Do not fabricate numbers to compensate (see `SHADOW_COMMUNITY_PRD` §6). |
| **Voice depends on one person** | High | The voice is the moat, so it cannot be outsourced early. This structurally caps growth rate and ties the business to an individual. Accepted cost. |
| **Humor fatigue** | Medium | Jokes decay faster than points. Requires continuous authoring, not a fixed pool. See voice guide. |
| **Empty room on first visit** | Medium | Anchor sessions (§5). |

---

## 9. What Would Falsify This

If after a reasonable trial period:
- Relief Rate is flat or negative, or
- Content produces traffic but sessions produce no return visits

...then the thesis "shared presence reduces the dread of life admin" is wrong, and the product should be reconsidered from §1 rather than iterated on.

---

**End of Positioning**
