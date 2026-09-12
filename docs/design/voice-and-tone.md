# Voice & Tone

> **Status**: Governing reference for all user-facing copy.
> **Upstream**: [`docs/strategy/POSITIONING.v1.0.0.md`](../strategy/POSITIONING.v1.0.0.md)
> **Applies to**: UI strings, microcopy, achievement lines, deadpan facts, AI-generated text, empty states, error messages.

Voice is this product's differentiator. Feature parity with other tools is not achievable and not the goal — sounding like the people we are for is. Treat copy as product surface, not decoration.

---

## 1. The One Rule

> **The joke is always about the task. Never about the person.**

Life admin is objectively absurd — forms, bureaucracy, the letter from the government, the reimbursement portal that logs you out. That absurdity is the entire comedic source.

The user's difficulty is never the punchline. Our audience stalls on these tasks; a joke pointed at them lands as contempt, from a product they opened because they felt bad.

| ✅ Aim here | ❌ Never here |
|---|---|
| The form | The user's avoidance |
| The institution | The user's diagnosis |
| The absurdity of the process | How long they procrastinated |
| Bureaucracy as a shared condition | The user's output, pace, or consistency |

```
✅ "Filed. Civilization continues."
✅ "Four forms to prove you exist."
✅ "The portal logged you out again. Of course it did."

❌ "Finally got around to it, huh?"
❌ "Only 1 task? Baby steps."
❌ "Your ADHD brain did a thing!"
```

---

## 2. Grammatical Person

**Default to first-person plural.** We are in this with the user, not evaluating them from outside.

- ✅ "We cleared 42,311 micro-steps this month. Roughly three lifetimes of bureaucracy."
- ⚠️ Second person is permitted only when neutral and factual: "Filed.", "That one's closed."
- ❌ Second person carrying judgment, praise, or assessment — in either direction.

Note the failure mode: `lib/ai/summary-generator.ts` currently seeds the model with `"You have conquered the night, and also your taxes."` That is second-person celebratory and out of bounds under this guide. Flagged for revision.

---

## 3. Two Modes

Mode follows the visual theme (`PRD.md` §11.2). They are two registers of the same voice, not two personalities.

| | **Light — Reassuring** | **Dark — Deadpan** |
|---|---|---|
| Register | Warm, plain, unhurried | Dry, factual, absurdist |
| Function | Removes pressure | Removes weight through absurdity |
| Sentence shape | Short declaratives, soft | Very short. Often fragments. |
| Example | "You don't need to think about this for now." | "Filed. Civilization continues." |

Both must pass §1 and §2. Dark mode is dry, never mean.

---

## 4. Red Lines

Copy that does any of the following does not ship:

1. **Celebrates.** No confetti energy, no exclamation marks, no "Great job!" Completion is release, not performance (`PRD.md` §5).
2. **Assesses.** No praise, no encouragement framed as evaluation, no implicit comparison to a better version of the user.
3. **Advises about the person.** No tips, no techniques, no "try breaking it into smaller steps," no suggestions about focus, habits, or how to be better at this. The audience is saturated with self-improvement advice and starved of company. Withholding it is a differentiator, not an omission.

   **This does not restrict task decomposition.** AI Task Clarification (`PRD.md` §6.4) answers "what is the first step *on this specific task*" — that is the product doing work on the task, which §1 tells us is the correct target. The banned thing is advice aimed at the user's behavior, brain, or process.

   | ✅ Work on the task | ❌ Advice about the person |
   |---|---|
   | "Find last year's tax return" | "Try breaking this into smaller chunks" |
   | "Check the filing deadline" | "Do the hardest thing first" |
   | "Look up the office's opening hours" | "You'll feel better once you start" |
4. **Uplifts.** No motivational closer, no silver lining, no "you've got this."
5. **Applies pressure through numbers.** Personal streaks, scores, quotas, superlatives (*fastest*, *most*, *best*), and comparisons to other users are out (`PRD.md` §8.1).

   **Plain retrospection is allowed.** "You have closed 40 loops" and "here are the nights you showed up" are fine — they state what happened. The banned move is giving the user something to fall short of. See the four tests in `PRD.md` §8.1.
6. **Names a diagnosis in product copy.** Targeting lives in the content channel; the product does not require anyone to self-identify (`POSITIONING` §2.2).

### 4.1 Externally published copy: recognition, not resolution

> ⚠️ **Scope**: this rule applies **only to copy published outside the app** — posts, cards, and aggregates that travel (§6). It does **not** apply to in-session or completion copy.

For published copy:

> Deliver **recognition** ("this is real, and it's absurd"). Never deliver **resolution** ("and now you feel better about it").

Published copy that resolves the feeling removes the reason to open the app. The pile must still be there when the sentence ends. This is the product's most serious business risk (`POSITIONING` §8), and it is enforced at the sentence level.

**Do not confuse this with Relief Rate.** The product's entire purpose is to make people feel lighter *after a session* — that is the primary metric (`PRD.md` §9.4) and the third product principle. Completion copy should absolutely deliver that. The rule here is narrow: **a post must not be a substitute for the session.**

| Surface | Goal |
|---|---|
| Published content | Recognition. The task is still undone. |
| In-session / completion copy | Release. The task is done, and you can stop carrying it. |

---

## 5. Humor Decay

Jokes decay faster than points. A line that lands on first read is dead on second.

**Current state**: `lib/achievements/definitions.ts` holds 4 achievements × 3 lines = 12 total. That is a demo, not a supply.

Rules:
- **Minimum pool**: no achievement ships with fewer than 8 alternates.
- **No repeats within a window**: a user must not see the same line twice in the same month. `UserAchievement.humorSnapshot` persists the selected line — use it to exclude.
- **Continuous authoring**: the pool is a living asset, not a constant. Treat depletion as a backlog item, not an acceptable state.

---

## 6. Two-Way Content Pipeline

Copy flows both directions between the app and the content channel (`POSITIONING` §3).

```
App → Channel:  lines that land in-app become posts
Channel → App:  lines that land externally are added to the pool
```

Practical consequences:
- Write achievement lines and deadpan facts to be **standalone** — they must read correctly with no surrounding UI.
- Aggregate-derived copy must remain anonymous and non-attributable at the sentence level, not just in the database.
- Never publish a number the app would not show a user, and never show a user a number we would not publish.

---

## 7. Where Copy Lives

Voice-bearing copy is currently spread across ~14 files with no single source of truth. Consolidation is tracked in `BACKLOG.md`.

| File | Holds | Note |
|---|---|---|
| `lib/achievements/definitions.ts` | Achievement titles + humor pools | Primary voice asset. Also the content calendar. |
| `lib/ai/summary-generator.ts` | LLM tone spec + few-shot examples | Duplicates tone rules inline; examples violate §2. Must reference this guide. |
| `lib/prompts/clarify.ts` | AI clarification prompt | Steps must stay **on the task**, never on the user (§4, rule 3). Current prompt is correctly task-directed; add the §4 constraints so output cannot drift into encouragement or process coaching. |
| `components/features/community/deadpan-facts.tsx` | Monthly aggregate facts | Content-bound; see §6. |
| `components/features/community/sections/*` | Community section copy | |
| `components/features/history/sections/*` | History section copy | |
| `components/features/achievements/*` | Achievement presentation | |
| `lib/session/` | Setup task suggestion seeds | User-visible task phrasing. |

### 7.1 AI-generated copy

Any prompt that produces user-facing text must:
1. State the §1 rule explicitly — the model will default to complimenting the user otherwise.
2. Forbid second-person praise (§2).
3. Forbid advice and uplift (§4).
4. Carry a fallback string that also satisfies this guide, for timeout and missing-key paths.

---

## 8. Open Item

`AchievementDef.rarity` (`common` → `legendary`) is a collection ladder, which sits uneasily with the anti-gamification stance in `PRD.md` §8. Achievements are retained as **voice carriers**, not as collectibles. The field is kept for now; de-emphasizing or removing its visual treatment is tracked in `BACKLOG.md`.

---

## 9. Review Checklist

Before shipping user-facing copy:

- [ ] Is the joke aimed at the task, not the person? (§1)
- [ ] First-person plural, or neutral second person? (§2)
- [ ] Correct mode for the theme? (§3)
- [ ] Clears all six red lines? (§4)
- [ ] If it will be published outside the app — recognition, not resolution? (§4.1)
- [ ] Pool has ≥ 8 alternates and excludes recent repeats? (§5)
- [ ] Reads correctly standalone, outside the UI? (§6)
