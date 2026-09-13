# Carbon Copy Visual System Migration — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the frosted-glass "workbench" treatment with the Carbon Copy visual system defined in `docs/superpowers/specs/2026-09-12-carbon-copy-visual-system-design.md`, without changing any product behaviour.

**Architecture:** The palette becomes a set of domain tokens (`--paper`, `--ink`, `--ink-open`, `--rule`) in `app/styles/tokens.css`; the existing shadcn/Tailwind token names (`--background`, `--foreground`, `--card`, …) become one-directional aliases onto them, so the ~100 existing call sites keep working. A vitest suite parses `tokens.css` and asserts every colour composition from spec §2.5 meets WCAG AA, so contrast regressions fail CI rather than shipping. `components/ui/card-layouts.ts` is the single biggest lever: its 11 presets encode blur + shadow + large radius and are consumed app-wide, so rewriting that one file converts most surfaces. The remaining work is mechanical per-site removal of hard-coded glass styling.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind CSS 4 (`@theme inline`), next-themes, Vitest + jsdom, Playwright.

---

## Progress

Updated 2026-09-13. Branch `mwhung/ui-aesthetic-style`, worktree `/Users/minweih/orca/workspaces/admin_night/ui-aesthetic-style`.

| Task | State | Commit |
| --- | --- | --- |
| Prereq — `npx prisma generate` | ✅ done (worktree-local, redo in a fresh worktree) | — |
| 1 — Contrast guard | ✅ done, both reviews passed | `e463ce9` |
| 2 — Rewrite the palette | ✅ done, both reviews passed | `8c4063d` |
| 3 — Swap the typefaces | ✅ done, review passed | `873d491` |
| 4 — Flatten the page ground | ✅ done, review passed | `356d982` |
| 5–18 | ⬜ not started | — |

Extra hardening landed beyond the original plan: `0e96d9c` adds three token-architecture shape invariants (see §9.4).

**Gates are green and the baseline is genuinely zero:** `npx vitest run` 105 passing, `npm run lint` clean, `npx tsc --noEmit` 0 errors.

**Outstanding violations of the spec's own bans** — these are the Definition of Done greps, run against `app/` and `components/` today. They are expected at this stage; Tasks 11–13 and 16 remove them. Use these numbers to confirm progress:

| Pattern | Remaining | Removed by |
| --- | --- | --- |
| `shadow-[` | 33 | Tasks 10, 12 |
| `surface-elevated` / `workbench-divider` | 32 | Task 13 |
| `backdrop-blur` | 29 | Tasks 10, 12 |
| `bg-gradient` | 24 | Task 12 |
| `(bg\|text\|border\|ring)-success` | 24 | Task 12 step 1b |
| `calc(var(--radius)` | 20 | Tasks 7, 10, 11 |
| `rounded-2xl` / `rounded-3xl` | 14 | Tasks 10, 12 |
| `font-bold` | 13 | Task 12 step 1c |
| `background-warm` | 3 | Task 12 |
| `animate-breathe` / `animate-float` | 2 | Task 6 |

## Read before starting

- Spec: `docs/superpowers/specs/2026-09-12-carbon-copy-visual-system-design.md` — especially §2.5 (composite contrast), §5.1 (Stamp), §7.2 (theme-resolved voice), §9 (token architecture).
- Layout tokens: `docs/design/layout-token-architecture.md` — **unchanged by this work.** Do not touch `--layout-*` or `--space-workbench-*`.
- Repo conventions: `AGENTS.md`. Code and tests in English. Reuse existing components before adding files.

## A failure mode this plan has already hit three times

Task lists in this plan were originally derived **from files** (which files contain `backdrop-blur`?), while the spec is written as a set of **bans** (no shadows, no success colour, no weight 700). Those two do not line up, and every gap found so far has the same shape: the spec removed something, and no task was assigned to migrate its call sites.

Three instances, all caught only because someone questioned a report rather than trusting it:

- Spec §2.3 removed the success colour → 24 `bg-success` sites generated no CSS at all, with `participant-count.tsx` in no task's scope.
- Spec §4 banned surface gradients → `--background-warm` left 3 dangling references, with `loading.tsx` in no task's scope.
- Spec §3.3 capped the weight ladder at 600 → 14 `font-bold` sites silently rendering lighter, with three files in no task's scope.

None of these turn lint, tsc or the unit suite red. **Derive verification from the spec's bans, not from a file list** — that is what the Definition of Done greps are for, and why the Progress table above tracks them by count.

## Prerequisite: generate the Prisma client

**Do this once, before Task 1, in every fresh worktree.**

```bash
npx prisma generate
```

Without it `npx tsc --noEmit` reports 45 errors across `app/api/**`, `lib/auth-utils.ts`, `lib/db.ts` and `prisma/seed.ts` — `Module '"@prisma/client"' has no exported member 'Prisma'` plus cascading implicit-`any` parameters on Prisma callbacks. None of them are real; they are all the un-generated client. After generating, tsc reports **0 errors**.

This matters more than it looks: the typecheck gate below is worthless against a 45-error baseline, because a genuine type error introduced by this migration would be indistinguishable from the noise.

## Prerequisite: Supabase env vars for `npm run build`

Several tasks in this plan use `npm run build` as a gate, because it is the only check that resolves fonts, Tailwind class generation and CSS imports — lint, tsc and the unit suite are all blind to those. But the build fails at static prerender with `Error: Missing Supabase credentials` unless credentials are present, and this worktree has only `.env.example`.

Supply placeholders for the gate to run:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://placeholder.supabase.co \
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=placeholder \
npm run build
```

This is a pre-existing worktree gap, not something this migration introduced. It only matters because this plan promotes `build` to a gate.

## Ground rules for every task

- Run `npm run lint` and `npx tsc --noEmit` before each commit. Both must be **completely clean** — the baseline is zero, so any error is yours.
- Never touch `--layout-*` or `--space-workbench-*` spacing tokens.
- Never introduce a colour that is not in spec §2.1/§2.2.
- Commit at the end of every task. Small commits.

## File map

**Create**

| Path | Responsibility |
| --- | --- |
| `tests/unit/design/contrast-utils.ts` | Pure colour maths: parse CSS tokens, alpha-composite, WCAG ratio |
| `tests/unit/design/tokens-contrast.test.ts` | Asserts spec §2.5 composite table against the real `tokens.css` |
| `tests/unit/design/contrast-utils.test.ts` | Direct coverage of the colour maths against known-good values |
| `components/ui/stamp.tsx` | The Stamp component — sole carrier of task state |
| `tests/unit/ui/stamp.test.tsx` | State→label mapping and open/filed variant |
| `lib/copy/voice.ts` | Dual-voice copy dictionary + resolver + `useVoice` hook |
| `tests/unit/copy/voice.test.ts` | Enforces spec §7.1/§7.3 constraints on every string |

**Modify**

| Path | Change |
| --- | --- |
| `app/styles/tokens.css` | Full palette rewrite; radius collapse; delete shadow tokens |
| `app/styles/utilities.css` | Retune `type-*`; add `.stamp`, `.banded-rows`, `.rule-grid`; delete `glass-therapeutic`, `hover-lift` |
| `app/styles/animations.css` | Delete `breathe`, `breathe-slow`, `float`; add §6 motion set |
| `app/globals.css` | Flat ground; global tabular figures |
| `app/layout.tsx` | Plus Jakarta Sans → IBM Plex Sans + IBM Plex Mono |
| `lib/motion.ts` | Delete `bouncy`; retune durations |
| `components/ui/card-layouts.ts` | Rewrite all 11 presets flat |
| `components/ui/{card,button,input,badge,progress}.tsx` | Remove blur/shadow; flat radii; two-step progress |
| `components/shared/task-item.tsx` | Badge → Stamp |
| 22 feature/page files | Per-site sweep (Tasks 11–13) — list derived in Task 12 as the union of four patterns, not the blur set alone |
| 6 timer/data/list components | Apply timer, two-step and banded rules (Task 16) |
| `tests/e2e/visual_regression.spec.ts-snapshots/*` | Regenerate (5 files) |

---

## Task 1: Contrast guard (test first, no implementation)

This task deliberately lands a **failing** test. Task 2 makes it pass. This is the guardrail that caught two AA failures during spec review; it must exist before the palette changes.

**Files:**
- Create: `tests/unit/design/contrast-utils.ts`
- Create: `tests/unit/design/tokens-contrast.test.ts`

- [ ] **Step 1: Write the colour utilities**

Create `tests/unit/design/contrast-utils.ts`:

```ts
export type TokenMap = Record<string, string>

type Rgba = { r: number; g: number; b: number; a: number }

/** Returns the body of the first `selector { ... }` block, brace-balanced. */
export function extractBlock(css: string, selector: string): string {
    const start = css.indexOf(selector)
    if (start === -1) throw new Error(`selector not found: ${selector}`)

    const open = css.indexOf('{', start)
    if (open === -1) throw new Error(`no block opens after: ${selector}`)

    let depth = 0
    for (let i = open; i < css.length; i += 1) {
        if (css[i] === '{') depth += 1
        else if (css[i] === '}') {
            depth -= 1
            if (depth === 0) return css.slice(open + 1, i)
        }
    }
    throw new Error(`unbalanced braces after: ${selector}`)
}

/** Collects `--name: value;` declarations from a block body, ignoring comments. */
export function parseTokens(block: string): TokenMap {
    const tokens: TokenMap = {}
    // A token file mid-rewrite will contain commented-out declarations.
    // Without this, the guard would validate against a dead value.
    const withoutComments = block.replace(/\/\*[\s\S]*?\*\//g, '')
    const declaration = /(--[\w-]+)\s*:\s*([^;]+);/g

    let match: RegExpExecArray | null
    while ((match = declaration.exec(withoutComments)) !== null) {
        tokens[match[1]] = match[2].trim()
    }
    return tokens
}

/** Accepts `#rrggbb` and comma-syntax `rgb()` / `rgba()` only. */
export function parseColor(value: string): Rgba {
    const hex = value.match(/^#([0-9a-fA-F]{6})$/)
    if (hex) {
        const n = parseInt(hex[1], 16)
        return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255, a: 1 }
    }

    const fn = value.match(/^rgba?\(([^)]+)\)$/i)
    if (fn) {
        const rawParts = fn[1].split(',')
        // Number.parseFloat('50%') returns 50, not 127.5. Percentage syntax is
        // legal CSS, so reject it loudly rather than compute a wrong ratio.
        if (rawParts.some((part) => part.includes('%'))) {
            throw new Error(`unsupported colour format: ${value}`)
        }
        const parts = rawParts.map((part) => Number.parseFloat(part.trim()))
        if (parts.length < 3 || parts.some(Number.isNaN)) {
            throw new Error(`unparseable colour: ${value}`)
        }
        return { r: parts[0], g: parts[1], b: parts[2], a: parts[3] ?? 1 }
    }

    throw new Error(`unsupported colour format: ${value}`)
}

function toHex({ r, g, b }: Omit<Rgba, 'a'>): string {
    return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`
}

/** Flattens a translucent foreground over an opaque background. */
export function composite(background: string, foreground: string): string {
    const bg = parseColor(background)
    const fg = parseColor(foreground)
    const mix = (b: number, f: number) => Math.round(b * (1 - fg.a) + f * fg.a)

    return toHex({ r: mix(bg.r, fg.r), g: mix(bg.g, fg.g), b: mix(bg.b, fg.b) })
}

function channelLuminance(channel: number): number {
    const c = channel / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

function relativeLuminance(color: string): number {
    const { r, g, b } = parseColor(color)
    return 0.2126 * channelLuminance(r) + 0.7152 * channelLuminance(g) + 0.0722 * channelLuminance(b)
}

export function contrastRatio(a: string, b: string): number {
    const la = relativeLuminance(a)
    const lb = relativeLuminance(b)
    const [hi, lo] = la > lb ? [la, lb] : [lb, la]

    return (hi + 0.05) / (lo + 0.05)
}
```

- [ ] **Step 2: Write the failing contrast test**

Create `tests/unit/design/tokens-contrast.test.ts`:

```ts
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

import { composite, contrastRatio, extractBlock, parseTokens, type TokenMap } from './contrast-utils'

// Normal-text threshold, applied uniformly on purpose. Large text is
// allowed 3:1 by WCAG; this guard deliberately does not take that break.
const WCAG_AA = 4.5

const css = readFileSync(resolve(process.cwd(), 'app/styles/tokens.css'), 'utf8')
const light = parseTokens(extractBlock(css, ':root'))
const dark = parseTokens(extractBlock(css, '.dark'))

function token(map: TokenMap, name: string): string {
    const value = map[name]
    if (!value) throw new Error(`missing token: ${name}`)
    return value
}

/** Every composition spec §2.5 says the system produces. */
function compositions(t: TokenMap) {
    const paper = token(t, '--paper')
    const band = composite(paper, token(t, '--paper-band'))
    const wash = composite(paper, token(t, '--ink-open-wash'))

    return [
        { name: 'ink-muted on page', bg: paper, fg: token(t, '--ink-muted') },
        { name: 'ink-muted on raised sheet', bg: token(t, '--paper-raised'), fg: token(t, '--ink-muted') },
        { name: 'ink-muted on banded row', bg: band, fg: token(t, '--ink-muted') },
        { name: 'ink-muted on open row', bg: wash, fg: token(t, '--ink-muted') },
        { name: 'ink on page', bg: paper, fg: token(t, '--ink') },
        { name: 'ink-open on page', bg: paper, fg: token(t, '--ink-open') },
        { name: 'ink-danger on page', bg: paper, fg: token(t, '--ink-danger') },
    ]
}

describe.each([
    ['Top Copy (light)', light],
    ['Carbon Sheet (dark)', dark],
])('%s composite contrast', (_label, tokens) => {
    it.each(compositions(tokens))('$name meets WCAG AA', ({ bg, fg }) => {
        expect(contrastRatio(bg, fg)).toBeGreaterThanOrEqual(WCAG_AA)
    })
})

describe('Carbon Sheet stamp fills', () => {
    it('filed stamp text on its own fill meets AA', () => {
        expect(contrastRatio(token(dark, '--rule'), token(dark, '--ink-muted'))).toBeGreaterThanOrEqual(WCAG_AA)
    })

    it('open stamp text on its own fill meets AA', () => {
        expect(contrastRatio(token(dark, '--ink-open'), token(dark, '--paper'))).toBeGreaterThanOrEqual(WCAG_AA)
    })
})

describe('system invariants', () => {
    it('defines no success colour in either theme', () => {
        expect(Object.keys(light).some((k) => k.includes('success'))).toBe(false)
        expect(Object.keys(dark).some((k) => k.includes('success'))).toBe(false)
    })

    it('defines no shadow tokens in either theme', () => {
        const keys = [...Object.keys(light), ...Object.keys(dark)]
        expect(keys.some((k) => k.startsWith('--shadow'))).toBe(false)
    })
})
```

- [ ] **Step 3: Run the test to verify it fails**

Run: `npx vitest run tests/unit/design/tokens-contrast.test.ts`

Expected: FAIL. `tokens.css` has no `--paper` token yet, so `token()` throws `missing token: --paper`. The `no success colour` and `no shadow tokens` invariants also fail, because the current file defines `--success` and `--shadow-soft`.

- [ ] **Step 4: Give the colour maths direct coverage**

The suite above only exercises the maths through `tokens.css`. If someone later "optimises" the luminance curve, nothing would catch it. Create `tests/unit/design/contrast-utils.test.ts` asserting these independently verified values:

```ts
import { describe, expect, it } from 'vitest'

import { composite, contrastRatio, parseColor, parseTokens } from './contrast-utils'

describe('composite()', () => {
    it('flattens the open-row wash onto paper', () => {
        expect(composite('#eae8e2', 'rgba(90, 82, 116, 0.07)')).toBe('#e0deda')
    })

    it('flattens the banded-row tint onto paper', () => {
        expect(composite('#eae8e2', 'rgba(30, 28, 26, 0.035)')).toBe('#e3e1db')
    })
})

/**
 * `toBeCloseTo(x, n)` passes within 10^-n / 2, so an assertion's margin depends
 * on where the true value happens to round — 5.342026 uses 5% of the band at
 * 3 digits while 5.045335 uses 67%. These anchors exist to catch a broken
 * formula, which would be wrong by far more than a hundredth, so assert an
 * explicit tolerance rather than inherit a rounding artefact.
 */
function expectRatio(actual: number, expected: number): void {
    expect(Math.abs(actual - expected)).toBeLessThan(0.01)
}

describe('contrastRatio()', () => {
    it('returns 21 for black on white', () => {
        expectRatio(contrastRatio('#ffffff', '#000000'), 21)
    })

    it('is symmetric', () => {
        expect(contrastRatio('#eae8e2', '#615d56')).toBe(contrastRatio('#615d56', '#eae8e2'))
    })

    it('matches the verified light muted ratio', () => {
        expectRatio(contrastRatio('#eae8e2', '#615d56'), 5.342)
    })

    it('matches the verified dark filed-stamp ratio', () => {
        expectRatio(contrastRatio('#2a2830', '#9997a0'), 5.045)
    })
})

describe('parseTokens()', () => {
    it('ignores commented-out declarations', () => {
        const tokens = parseTokens('/* --dead: #445566; */ --live: #123456;')
        expect(tokens['--dead']).toBeUndefined()
        expect(tokens['--live']).toBe('#123456')
    })
})

describe('parseColor()', () => {
    it('rejects percentage syntax rather than miscomputing it', () => {
        expect(() => parseColor('rgb(50% 20% 10%)')).toThrow(/unsupported colour format/)
        expect(() => parseColor('rgb(50%, 20%, 10%)')).toThrow(/unsupported colour format/)
    })

    it('rejects out-of-range channels and alpha', () => {
        expect(() => parseColor('rgb(300, 0, 0)')).toThrow(/unsupported colour format/)
        expect(() => parseColor('rgba(0, 0, 0, 2)')).toThrow(/unsupported colour format/)
    })
})
```

Run: `npx vitest run tests/unit/design/contrast-utils.test.ts`
Expected: PASS. Unlike `tokens-contrast.test.ts`, this file must be green immediately — it does not depend on the new palette.

- [ ] **Step 5: Commit the failing guard**

```bash
git add tests/unit/design/
git commit -m "test: add WCAG composite contrast guard for Carbon Copy tokens"
```

---

## Task 2: Rewrite the palette

**Files:**
- Modify: `app/styles/tokens.css`

- [ ] **Step 1: Replace the `:root` and `.dark` colour blocks**

In `app/styles/tokens.css`, keep the `@theme inline` block's structure and **keep every `--layout-*` and `--space-workbench-*` declaration exactly as it is**. Replace the colour declarations in `:root` with:

```css
:root {
    --font-therapeutic: var(--font-plex-sans), system-ui, -apple-system, sans-serif;
    --font-record: var(--font-plex-mono), ui-monospace, SFMono-Regular, Menlo, monospace;
    --radius: 4px;

    /* ---- Carbon Copy — Top Copy. Source of truth. ---- */
    --paper: #eae8e2;
    --paper-raised: #efece8;
    --paper-band: rgba(30, 28, 26, 0.035);
    --rule: #d5d1c8;
    --ink-muted: #615d56;
    --ink: #1e1c1a;
    --ink-open: #5a5274;
    --ink-open-wash: rgba(90, 82, 116, 0.07);
    --ink-danger: #8c2e26;

    /* ---- Stamp ---- */
    --stamp-size: 0.6875rem;
    --stamp-tracking: 0.11em;
    --stamp-pad: 4px 7px;

    /* ---- shadcn/Tailwind interface. Aliases only — never given literal values. ---- */
    --background: var(--paper);
    --foreground: var(--ink);
    --card: var(--paper-raised);
    --card-foreground: var(--ink);
    --popover: var(--paper-raised);
    --popover-foreground: var(--ink);
    --primary: var(--ink);
    --primary-foreground: var(--paper);
    --secondary: var(--paper-raised);
    --secondary-foreground: var(--ink);
    --muted: var(--paper-raised);
    --muted-foreground: var(--ink-muted);
    --accent: var(--paper-raised);
    --accent-foreground: var(--ink);
    --border: var(--rule);
    --input: var(--paper-raised);
    --ring: var(--ink-open);
    --destructive: var(--ink-danger);

    --sidebar: var(--paper-raised);
    --sidebar-foreground: var(--ink);
    --sidebar-primary: var(--ink);
    --sidebar-primary-foreground: var(--paper);
    --sidebar-accent: var(--paper-raised);
    --sidebar-accent-foreground: var(--ink);
    --sidebar-border: var(--rule);
    --sidebar-ring: var(--ink-open);

    /* ---- Legacy surface names, flattened onto paper ---- */
    --surface-1: var(--paper);
    --surface-2: var(--paper-raised);
    --surface-3: var(--paper-raised);
    --surface-elevated: var(--paper-raised);
    --surface-active-soft: var(--paper-band);
    --workbench-shell: var(--paper);
    --workbench-panel: var(--paper-raised);
    --workbench-rail: var(--paper-raised);
    --workbench-divider: var(--rule);
    --task-selected-bg-soft: var(--ink-open-wash);
    --task-selected-bg: var(--ink-open-wash);
    --task-selected-bg-strong: var(--ink-open-wash);
    --task-selected-border: var(--ink-open);
    --task-selected-border-strong: var(--ink-open);
    --task-selected-ring: var(--ink-open);
    --task-selected-handle: var(--ink-open);
    --stroke-soft: var(--rule);
    --stroke-subtle: var(--rule);
}
```

> The legacy `--surface-*` / `--workbench-*` / `--task-selected-*` aliases exist so the app keeps rendering between Task 2 and Task 12. Task 12 removes their call sites, and Task 13 deletes the aliases.

Replace the `.dark` block with:

```css
.dark {
    --paper: #0e0c12;
    --paper-raised: #19171e;
    --paper-band: rgba(222, 221, 227, 0.04);
    --rule: #2a2830;
    --ink-muted: #9997a0;
    --ink: #dedde3;
    --ink-open: #b9b1d8;
    --ink-open-wash: rgba(185, 177, 216, 0.07);
    --ink-danger: #e39287;
}
```

Everything else in `.dark` is deleted: the aliases in `:root` resolve against whichever `--paper` / `--ink` is in scope, so they never need restating.

- [ ] **Step 2: Delete the removed token groups**

Delete from the file entirely:
- `--success`, `--success-foreground` (both themes)
- `--shadow-soft`, `--shadow-panel`, `--shadow-pressed` (both themes)
- `--radius-sm` … `--radius-4xl` from `@theme inline`, replaced by:

```css
    --radius-sm: 3px;
    --radius-md: 4px;
    --radius-lg: 6px;
```

- The entire `@media (prefers-reduced-transparency: reduce)` block (spec §9.1).
- `--color-success` and `--color-success-foreground` from `@theme inline`.

- [ ] **Step 3: Add the new tokens to `@theme inline`**

So Tailwind generates utilities for them:

```css
    --color-paper: var(--paper);
    --color-paper-raised: var(--paper-raised);
    --color-rule: var(--rule);
    --color-ink: var(--ink);
    --color-ink-muted: var(--ink-muted);
    --color-ink-open: var(--ink-open);
    --color-ink-danger: var(--ink-danger);
    --font-sans: var(--font-plex-sans), sans-serif;
    --font-mono: var(--font-plex-mono), ui-monospace, monospace;
```

- [ ] **Step 4: Run the contrast guard**

Run: `npx vitest run tests/unit/design/tokens-contrast.test.ts`

Expected: PASS, all 16 assertions green.

- [ ] **Step 5: Commit**

```bash
git add app/styles/tokens.css
git commit -m "feat(style): replace palette with Carbon Copy tokens"
```

---

## Task 3: Swap the typefaces

**Files:**
- Modify: `app/layout.tsx:2`, `app/layout.tsx:6-9`, `app/layout.tsx:34-36`

- [ ] **Step 1: Replace the font imports and variables**

In `app/layout.tsx`, replace the `Plus_Jakarta_Sans` import and constant with:

```tsx
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});
```

- [ ] **Step 2: Apply both variables to `<body>`**

Replace the `className` on `<body>`:

```tsx
      <body
        className={`${plexSans.variable} ${plexMono.variable} antialiased`}
      >
```

- [ ] **Step 3: Verify no stale references remain**

Run: `grep -rn "plus-jakarta\|Plus_Jakarta" app components lib`
Expected: no output.

- [ ] **Step 4: Typecheck and commit**

```bash
npx tsc --noEmit
git add app/layout.tsx
git commit -m "feat(style): swap Plus Jakarta Sans for IBM Plex Sans + Mono"
```

---

## Task 4: Flatten the page ground

**Files:**
- Modify: `app/globals.css:20-33`

- [ ] **Step 1: Replace the `body` rule**

In `app/globals.css`, replace the entire `body { … }` rule inside `@layer base` with:

```css
  body {
    @apply text-foreground;
    font-family: var(--font-therapeutic);
    background-color: var(--paper);
    font-variant-numeric: tabular-nums;
    line-height: 1.45;
  }
```

The three radial/linear gradient layers, `background-attachment: fixed`, and the colour transition are all removed (spec §4).

- [ ] **Step 2: Replace the selection rule**

```css
  ::selection {
    background: var(--ink-open-wash);
    color: var(--ink);
  }
```

- [ ] **Step 3: Verify the gradient is gone**

Run: `grep -n "radial-gradient\|background-attachment" app/globals.css`
Expected: no output.

- [ ] **Step 4: Commit**

```bash
git add app/globals.css
git commit -m "feat(style): flatten page ground, enable global tabular figures"
```

---

## Task 5: Retune the type scale and add the new utilities

**Files:**
- Modify: `app/styles/utilities.css`

- [ ] **Step 1: Delete the dead and obsolete utilities**

Delete these rules entirely — `glass-therapeutic` and `hover-lift` have **zero call sites app-wide** (verified across `app/`, `components/`, `lib/`, `tests/`), and `shadow-therapeutic` references a deleted token:

- `.shadow-therapeutic` and `.dark .shadow-therapeutic`
- `.glass-therapeutic` and `.dark .glass-therapeutic`
- `.hover-lift` and `.hover-lift:hover`

- [ ] **Step 2: Replace the typographic rhythm block**

Replace every `.type-*` rule with:

```css
.type-page-title {
    font-size: clamp(1.5rem, 2vw, 1.85rem);
    line-height: 1.15;
    letter-spacing: -0.01em;
    font-weight: 500;
    color: var(--ink);
}

.type-page-subtitle {
    font-size: clamp(0.95rem, 1.2vw, 1.05rem);
    line-height: 1.5;
    font-weight: 400;
    color: var(--ink-muted);
}

.type-section-label {
    font-family: var(--font-record);
    font-size: 0.72rem;
    line-height: 1;
    letter-spacing: 0.12em;
    font-weight: 500;
    text-transform: uppercase;
    color: var(--ink-muted);
}

.type-metric-value {
    font-family: var(--font-record);
    font-size: clamp(1.75rem, 2.6vw, 2.1rem);
    line-height: 1;
    font-weight: 400;
    color: var(--ink);
}

.type-block-title {
    font-size: 0.95rem;
    line-height: 1.25;
    font-weight: 500;
    color: var(--ink);
}

.type-body-soft {
    font-size: 0.9rem;
    line-height: 1.55;
    color: var(--ink-muted);
}

.type-caption {
    font-size: 0.75rem;
    line-height: 1.4;
    color: var(--ink-muted);
}

.type-card-value {
    font-family: var(--font-record);
    font-size: 1.35rem;
    line-height: 1;
    font-weight: 400;
    color: var(--ink);
}

.type-card-support {
    font-size: 0.78rem;
    line-height: 1.45;
    color: var(--ink-muted);
}

.type-timer {
    font-family: var(--font-record);
    font-size: clamp(3rem, 9vw, 4.5rem);
    line-height: 1.02;
    letter-spacing: -0.03em;
    font-weight: 400;
    color: var(--ink);
}
```

- [ ] **Step 3: Add the structural utilities**

Append to the file:

```css
/* ============================================
   Carbon Copy structure
   ============================================ */

/* Stamp — sole carrier of task state (spec §5.1) */
.stamp {
    font-family: var(--font-record);
    font-size: var(--stamp-size);
    letter-spacing: var(--stamp-tracking);
    text-transform: uppercase;
    padding: var(--stamp-pad);
    border-radius: var(--radius-sm);
    white-space: nowrap;
    display: inline-block;
}

.stamp-open {
    color: var(--ink-open);
    border: 1px solid color-mix(in srgb, var(--ink-open) 36%, transparent);
}

.stamp-filed {
    color: var(--ink-muted);
    border: 1px solid var(--rule);
}

/* Dark theme presses the stamp: outlined becomes solid */
.dark .stamp-open {
    color: var(--paper);
    background: var(--ink-open);
    border-color: transparent;
    font-weight: 600;
}

.dark .stamp-filed {
    color: var(--ink-muted);
    background: var(--rule);
    border-color: transparent;
}

/* Alternating rows — stops the eye skipping lines in long lists */
.banded-rows > *:nth-child(even) {
    background: var(--paper-band);
}

/* Metric groups separated by 1px gutters, not by cards */
.rule-grid {
    display: grid;
    gap: 1px;
    background: var(--rule);
    border: 1px solid var(--rule);
}

.rule-grid > * {
    background: var(--paper);
}

/* The open task's row */
.row-open {
    background: var(--ink-open-wash);
}
```

- [ ] **Step 4: Verify the deleted utilities have no call sites**

Run: `grep -rn "glass-therapeutic\|hover-lift\|shadow-therapeutic" app components lib tests`
Expected: no output.

- [ ] **Step 5: Commit**

```bash
git add app/styles/utilities.css
git commit -m "feat(style): retune type scale, add stamp and ruled-structure utilities"
```

---

## Task 6: Replace the motion language

**Files:**
- Modify: `app/styles/animations.css`
- Modify: `lib/motion.ts:10-15`

- [ ] **Step 1: Delete the spatial animations**

In `app/styles/animations.css`, delete the `@keyframes breathe`, `.animate-breathe`, `.animate-breathe-slow`, `@keyframes float`, `.animate-float`, and `.animate-float-delayed` rules.

- [ ] **Step 2: Add the state-change motion set**

Append to `app/styles/animations.css`:

```css
/* ============================================
   Carbon Copy motion — state change, not movement
   ============================================ */

@keyframes record-in {
    from { opacity: 0; }
    to { opacity: 1; }
}

.animate-record-in {
    animation: record-in 180ms ease-out both;
}

@keyframes stamp-press {
    0% { transform: scale(1); }
    45% { transform: scale(0.96); }
    100% { transform: scale(1); }
}

.animate-stamp-press {
    animation: stamp-press 120ms ease-out;
}

.transition-filed {
    transition: color 240ms ease-out, background-color 240ms ease-out;
}

@media (prefers-reduced-motion: reduce) {
    .animate-record-in,
    .animate-stamp-press {
        animation: none;
    }

    .transition-filed {
        transition: none;
    }
}
```

- [ ] **Step 3: Retune `lib/motion.ts`**

Replace the `transitions` constant:

```ts
export const transitions = {
    soft: { type: "tween", ease: [0.25, 0.46, 0.45, 0.94], duration: 0.18 },
    snappy: { type: "tween", ease: [0.25, 0.46, 0.45, 0.94], duration: 0.12 },
    gentle: { type: "tween", ease: [0.25, 0.46, 0.45, 0.94], duration: 0.24 },
} as const
```

The `bouncy` spring is deleted. Then replace `fadeInUp` and `scaleIn` so nothing translates or scales on entry:

```ts
export const fadeInUp: Variants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: transitions.soft },
    exit: { opacity: 0, transition: transitions.soft },
}

export const scaleIn: Variants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: transitions.soft },
    exit: { opacity: 0, transition: transitions.soft },
}
```

Both names are kept so their 17 consuming files need no edit; only their behaviour changes.

- [ ] **Step 4: Verify no consumer references the deleted spring**

Run: `grep -rn "transitions.bouncy\|animate-breathe\|animate-float" app components lib`
Expected: no output. If `animate-breathe` still appears, replace those two call sites with `animate-record-in`.

- [ ] **Step 5: Typecheck and commit**

```bash
npx tsc --noEmit
git add app/styles/animations.css lib/motion.ts
git commit -m "feat(style): replace spatial motion with state-change motion"
```

---

## Task 7: Rewrite the surface presets

This is the highest-leverage file in the migration: all 11 presets are consumed app-wide, and 9 of the 20 `calc(var(--radius) …)` sites live here.

**Files:**
- Modify: `components/ui/card-layouts.ts`

- [ ] **Step 1: Replace the whole file**

```ts
export const cardLayout = {
  workbenchShell: "bg-paper border border-rule rounded-[6px]",
  workbenchShellFrosted: "bg-paper border border-rule rounded-[6px]",
  workbenchPrimary: "bg-paper-raised border border-rule rounded-[4px]",
  workbenchSecondary: "bg-paper-raised border border-rule rounded-[4px]",
  workbenchRail: "bg-paper-raised border border-rule rounded-[4px]",
  metricStrip: "bg-paper border border-rule rounded-[4px]",
  metric: "bg-paper border border-rule rounded-[4px]",
  insight: "bg-paper-raised border border-rule rounded-[4px] overflow-hidden",
  dataSurface: "bg-paper-raised border border-rule rounded-[4px] overflow-hidden",
  interactive: "transition-[background-color,border-color] duration-150 hover:bg-paper-band",
} as const
```

`workbenchShellFrosted` keeps its name but is now identical to `workbenchShell`; Task 13 collapses the duplicate after its call sites are checked.

- [ ] **Step 2: Verify no blur or shadow survives in this file**

Run: `grep -n "backdrop-blur\|shadow-\|supports-\[" components/ui/card-layouts.ts`
Expected: no output.

- [ ] **Step 3: Commit**

```bash
git add components/ui/card-layouts.ts
git commit -m "feat(style): flatten all surface presets"
```

---

## Task 8: Build the Stamp component

**Files:**
- Create: `components/ui/stamp.tsx`
- Create: `tests/unit/ui/stamp.test.tsx`

**Spec ambiguity resolved here:** spec §5.1 lists a label for `RECURRING` but does not say which variant it takes. `RESOLVED` is the only state where nothing is waiting on the user, so **`RESOLVED` is the only filed state**; every other state renders as open. Record this in the component's comment.

- [ ] **Step 1: Write the failing test**

Create `tests/unit/ui/stamp.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Stamp } from '@/components/ui/stamp'

describe('Stamp', () => {
    it.each([
        ['UNCLARIFIED', 'Unclear'],
        ['CLARIFIED', 'Ready'],
        ['IN_PROGRESS', 'In circulation'],
        ['RESOLVED', 'Filed'],
        ['RECURRING', 'Returns'],
    ] as const)('renders %s as "%s"', (state, label) => {
        render(<Stamp state={state} />)
        expect(screen.getByText(label)).toBeInTheDocument()
    })

    it('marks only RESOLVED as filed', () => {
        const { rerender } = render(<Stamp state="RESOLVED" />)
        expect(screen.getByText('Filed')).toHaveAttribute('data-state', 'filed')

        rerender(<Stamp state="RECURRING" />)
        expect(screen.getByText('Returns')).toHaveAttribute('data-state', 'open')
    })

    it('applies the stamp variant class matching its state', () => {
        render(<Stamp state="IN_PROGRESS" />)
        const el = screen.getByText('In circulation')
        expect(el).toHaveClass('stamp')
        expect(el).toHaveClass('stamp-open')
    })
})
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run tests/unit/ui/stamp.test.tsx`
Expected: FAIL — `Failed to resolve import "@/components/ui/stamp"`.

- [ ] **Step 3: Write the component**

Create `components/ui/stamp.tsx`:

```tsx
import { cn } from "@/lib/utils"

export type TaskState =
  | 'UNCLARIFIED'
  | 'CLARIFIED'
  | 'IN_PROGRESS'
  | 'RESOLVED'
  | 'RECURRING'

const STAMP_LABEL: Record<TaskState, string> = {
  UNCLARIFIED: 'Unclear',
  CLARIFIED: 'Ready',
  IN_PROGRESS: 'In circulation',
  RESOLVED: 'Filed',
  RECURRING: 'Returns',
}

// RESOLVED is the only state where nothing is waiting on the user.
// A recurring task is not finished, it is merely not now.
function isFiled(state: TaskState): boolean {
  return state === 'RESOLVED'
}

interface StampProps {
  state: TaskState
  className?: string
}

export function Stamp({ state, className }: StampProps) {
  const filed = isFiled(state)

  return (
    <span
      data-state={filed ? 'filed' : 'open'}
      className={cn('stamp', filed ? 'stamp-filed' : 'stamp-open', className)}
    >
      {STAMP_LABEL[state]}
    </span>
  )
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npx vitest run tests/unit/ui/stamp.test.tsx`
Expected: PASS, 7 assertions.

- [ ] **Step 5: Commit**

```bash
git add components/ui/stamp.tsx tests/unit/ui/stamp.test.tsx
git commit -m "feat(ui): add Stamp component for task state"
```

---

## Task 9: Adopt the Stamp where task state is rendered

**Files:**
- Modify: `components/shared/task-item.tsx`

- [ ] **Step 1: Replace the Badge with the Stamp**

Rewrite `components/shared/task-item.tsx`:

```tsx
import { Card, CardContent } from "@/components/ui/card"
import { Stamp, type TaskState } from "@/components/ui/stamp"

interface TaskProps {
    task: {
        id: string
        title: string
        state: TaskState
    }
}

export function TaskItem({ task }: TaskProps) {
    return (
        <Card className="mb-2">
            <CardContent className="p-4 flex items-center justify-between">
                <span className="font-medium">{task.title}</span>
                <Stamp state={task.state} />
            </CardContent>
        </Card>
    )
}
```

This also removes the raw `UNCLARIFIED` enum value from the UI, which was being rendered to users verbatim.

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`

Expected: PASS. If a caller passes `state: string`, narrow it at the call site to `TaskState` rather than widening the prop.

- [ ] **Step 3: Commit**

```bash
git add components/shared/task-item.tsx
git commit -m "feat(ui): render task state as a Stamp"
```

> The other five `Badge` consumers (`settings/account/page.tsx`, `history/sections/session-log-section.tsx`, `session/session-card.tsx`, `session/session-scheduler.tsx`, `navigation/site-header.tsx`) show session or account state, not task state. They keep `Badge`; Task 10 restyles it.

---

## Task 10: Flatten the UI primitives

**Files:**
- Modify: `components/ui/card.tsx:10`
- Modify: `components/ui/button.tsx:8,28,29,31`
- Modify: `components/ui/input.tsx:11`
- Modify: `components/ui/badge.tsx:8-26`

- [ ] **Step 1: Flatten `card.tsx`**

Replace the base class string on line 10 with:

```tsx
        "bg-card text-card-foreground flex flex-col gap-6 rounded-[4px] border border-rule py-6",
```

- [ ] **Step 2: Flatten `button.tsx`**

In the base `cva` string, replace `rounded-[calc(var(--radius)-0.125rem)]` with `rounded-[3px]`, and remove `transform` from the `transition-[…]` list. In the `size` variants replace every `rounded-[calc(var(--radius)…)]` with `rounded-[3px]`.

Then set the minimum touch target (spec §5.3) by replacing the `sm` and `icon-xs` size variants:

```tsx
        sm: "h-11 rounded-[3px] gap-1.5 px-3 has-[>svg]:px-2.5",
        "icon-xs": "size-11 rounded-[3px] [&_svg:not([class*='size-'])]:size-3",
```

- [ ] **Step 3: Flatten `input.tsx`**

Replace the base class string on line 11 with:

```tsx
        "file:text-foreground placeholder:text-ink-muted selection:bg-ink-open selection:text-paper border border-rule h-11 w-full min-w-0 rounded-[3px] bg-paper-raised px-3.5 py-2 text-[0.95rem] transition-[color,background-color,border-color] outline-none focus-visible:ring-2 focus-visible:ring-ink-open focus-visible:ring-offset-2 focus-visible:ring-offset-paper file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
```

- [ ] **Step 4: Flatten `badge.tsx`**

Replace the base `cva` string and the `default` / `destructive` variants:

```tsx
  "inline-flex items-center justify-center rounded-[3px] border border-rule bg-paper-raised px-2.5 py-1 text-xs font-medium text-foreground w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] transition-[color,background-color,border-color] overflow-hidden",
```

```tsx
        default: "bg-primary text-primary-foreground border-transparent [a&]:hover:bg-primary/92",
        destructive:
          "bg-destructive text-paper border-transparent [a&]:hover:bg-destructive/92",
```

Also change `rounded-full` → `rounded-[3px]` (done above) and delete both `shadow-[…]` fragments.

- [ ] **Step 5: Flatten `progress.tsx`**

Replace the two class strings in `components/ui/progress.tsx`. The track is the elapsed/complete step and the fill is the open step, matching the convention used for the accumulation bars in Task 16 (spec §5.5):

```tsx
            "relative h-2 w-full overflow-hidden rounded-[2px] bg-rule",
```

```tsx
            className={cn("h-full w-full flex-1 bg-ink-open transition-all", indicatorClassName)}
```

`components/ui/separator.tsx` needs no change: it already paints `bg-border`, which now aliases `--rule`.

- [ ] **Step 6: Verify no shadows or blur remain in `components/ui/`**

Run: `grep -rn "shadow-\[\|backdrop-blur\|rounded-full\|calc(var(--radius)" components/ui/`
Expected: no output.

- [ ] **Step 7: Run the full unit suite, lint, typecheck**

```bash
npx vitest run
npm run lint
npx tsc --noEmit
```

Expected: all pass.

- [ ] **Step 8: Commit**

```bash
git add components/ui/
git commit -m "feat(ui): flatten card, button, input, badge, progress primitives"
```

---

## Task 11: Sweep the remaining `calc(var(--radius) …)` sites

Nine of the twenty sites were handled by Task 7 and four more by Task 10. These six files hold the rest. **Retokenizing is not enough** — each expression adds a fixed offset that no longer makes sense (spec §9.2).

**Files:**
- Modify: `app/(app)/history/page.tsx:91` — offset `+1.2rem` → `rounded-[6px]`
- Modify: `app/(app)/community/page.tsx:51` — offset `+1.2rem` → `rounded-[6px]`
- Modify: `app/(auth)/login/page.tsx:16` — offset `+0.75rem` → `rounded-[4px]`
- Modify: `app/(auth)/register/page.tsx:16` — offset `+0.75rem` → `rounded-[4px]`
- Modify: `components/features/session/admin-mode-workflow.tsx:243` — offset `−0.125rem` → `rounded-[3px]`

- [ ] **Step 1: Apply the replacements**

Mapping rule: outermost shell → `rounded-[6px]`; panel → `rounded-[4px]`; control or row → `rounded-[3px]`.

For example, `app/(auth)/login/page.tsx:16` becomes:

```tsx
                <Card className="border border-rule bg-card overflow-hidden relative p-8 md:p-10 rounded-[4px]">
```

and `components/features/session/admin-mode-workflow.tsx:243` becomes:

```tsx
                "flex items-center justify-between p-3 rounded-[3px] border transition-colors",
```

- [ ] **Step 2: Verify every site is gone**

Run: `grep -rn "calc(var(--radius)" app components`
Expected: no output.

- [ ] **Step 3: Commit**

```bash
git add app components
git commit -m "refactor(style): replace radius calc offsets with flat scale"
```

---

## Task 12: Sweep hard-coded glass styling

**How this list was built — do not shorten it.** An earlier draft of this plan listed only the files containing `backdrop-blur`, on the mistaken assumption that the `bg-gradient`, `rounded-2xl` and `shadow-[` sites were a subset of those. They are not: eleven files carry one of the other patterns without carrying `backdrop-blur`. The list below is the true union of all four patterns, minus the five `components/ui/` files that Tasks 7 and 10 already own.

**Files (26):**

```
app/(app)/sessions/[sessionId]/loading.tsx
app/(app)/settings/account/page.tsx
app/(app)/settings/page.tsx
app/(auth)/login/page.tsx
app/(auth)/register/page.tsx
components/features/achievements/achievement-card.tsx
components/features/achievements/achievement-toast.tsx
components/features/achievements/session-summary.tsx
components/features/auth/auth-form.tsx
components/features/auth/guest-placeholder.tsx
components/features/community/collective-exhale.tsx
components/features/community/completion-feed.tsx
components/features/community/deadpan-facts.tsx
components/features/community/milestone-progress.tsx
components/features/history/sections/quiet-markers-section.tsx
components/features/session/active-session-view.tsx
components/features/session/admin-mode-workflow.tsx
components/features/session/hourglass-timer.tsx
components/features/session/intent-wall.tsx
components/features/session/participant-count.tsx
components/features/session/session-pause-bubble.tsx
components/features/session/timer-logic/timer.tsx
components/features/session/youtube-player.tsx
components/layout/navigation/floating-nav.tsx
components/layout/navigation/site-header.tsx
components/ui/typography.tsx
```

`components/ui/card-layouts.ts`, `card.tsx`, `input.tsx`, `badge.tsx` and `button.tsx` are handled in Tasks 7 and 10 — do not touch them here.

`timer-logic/timer.tsx` also appears in Task 16, which changes its type size. Here you only remove its `shadow-[…]`; leave sizing alone.

### The `--background-warm` orphan

Task 2 deleted `--background-warm`, which three of these files still reference through `via-background-warm`:

- `app/(app)/sessions/[sessionId]/loading.tsx:5`
- `components/features/session/admin-mode-workflow.tsx:1123`
- `components/features/session/admin-mode-workflow.tsx:1359`

(A fourth reference, `app/globals.css:32`, is removed by Task 4.)

All three are `bg-gradient-to-b from-background via-background-warm to-…` full-bleed backgrounds. The fix is **not** to reintroduce the token — spec §4 bans gradients on surfaces. Replace each whole gradient with the flat ground:

```tsx
className="min-h-screen bg-paper …"
```

```tsx
<div className="fixed inset-0 -z-10 bg-paper" />
```

Verify afterwards that the token is truly gone: `grep -rn "background-warm" app components lib` must return nothing.

- [ ] **Step 1: Apply the replacement table to every file above**

| Found | Replace with |
| --- | --- |
| `backdrop-blur-*`, `backdrop-saturate-*` | *(delete the class)* |
| `supports-[backdrop-filter]:*` | *(delete the class)* |
| `bg-gradient-to-*` plus its `from-*` / `via-* `/ `to-*` | `bg-paper-raised` |
| `shadow-[…]`, `shadow-lg`, `shadow-xl` | *(delete the class)* |
| `rounded-2xl`, `rounded-3xl` | `rounded-[4px]` |
| `rounded-full` on a container (not an avatar or dot) | `rounded-[3px]` |
| `border-white/*` | `border-rule` |
| `bg-white/*`, `bg-card/78` and similar alpha surfaces | `bg-paper-raised` |

Leave `rounded-full` alone on presence dots and avatars — those are circles by intent, not by styling drift.

- [ ] **Step 1b: Retire the deleted success colour**

Spec §2.3 removes the success colour outright — completion desaturates rather than turning green — and Task 2 deleted `--success`, `--success-foreground` and their `--color-*` entries. But 24 call sites still reference it, and **no task previously covered them**. Because `--color-success` no longer exists, `bg-success` / `text-success` / `border-success` now generate no CSS at all — these are not falling back to a colour, they are rendering as nothing. Lint, tsc and the unit suite are all blind to it.

| File | Sites |
| --- | --- |
| `components/features/session/task-checklist.tsx` | 9 |
| `components/features/session/admin-mode-workflow.tsx` | 7 |
| `components/ui/button.tsx` | 4 |
| `app/(app)/settings/account/page.tsx` | 3 |
| `components/features/session/participant-count.tsx` | 1 |

Two replacement rules, from spec §2.3:

1. **Completion / success states → `--ink-muted`.** Finishing something removes emphasis rather than adding it, so a completed item desaturates to the muted ink. Never `--ink-open`: that colour means *unfinished*, and putting it on a completed thing inverts the system's only semantic.
2. **Live presence indicators → `--ink` when live, `--ink-muted` when not.** `participant-count.tsx:48` uses `bg-success` for a connected-status dot. Presence is not completion and not "unfinished", so it takes neither the muted-completion treatment nor the open ink — a live dot is simply solid ink, a dormant one is muted.

`components/ui/button.tsx` is otherwise owned by Task 10; fix only its `success` classes here and leave its radii and shadows to that task.

- [ ] **Step 1c: Retire weight 700**

The type scale in spec §3.3 uses only 400 and 500; §5.1 adds 600 for the pressed dark-theme stamp. **Weight 700 does not exist in this system.** Task 3 accordingly loaded IBM Plex Sans at 400/500/600 and IBM Plex Mono at 400/500.

Fourteen `font-bold` call sites survive across nine files. They are not a font-loading mistake — they are old styling the migration is supposed to remove. Left alone they degrade silently: when a requested weight has no matching `@font-face` and the family has other usable faces, the browser does not synthesise a bold, it substitutes the nearest declared weight. So every one of these renders lighter than its author intended, most visibly on the session timer digits, and nothing in lint, tsc or the unit suite says a word.

Replace `font-bold` with `font-medium` (500) at every site:

| File | Sites |
| --- | --- |
| `components/features/session/admin-mode-workflow.tsx` | 6 |
| `components/features/community/collective-exhale.tsx` | 1 |
| `components/features/session/active-session-view.tsx` | 1 |
| `components/features/session/intent-wall.tsx` | 1 |
| `components/features/session/participant-count.tsx` | 1 |
| `components/features/session/timer-logic/session-timer.tsx` | 1 |
| `components/features/session/timer-logic/timer.tsx` | 1 |
| `components/layout/navigation/site-header.tsx` | 1 |

Do not promote them to `font-semibold`: 600 is the pressed stamp's weight, and keeping the ladder at 400 / 500 / 600-for-stamps is what stops the scale drifting back open.

`font-semibold` on the **sans** family is fine — 600 is loaded. But `components/ui/typography.tsx:15` applies `font-mono text-sm font-semibold`, and Plex Mono has no 600 face. Change that one to `font-medium`.

The timer files also appear in Task 16, which sets their type size. Here you only change the weight class.

- [ ] **Step 2: Verify the patterns are gone**

```bash
grep -rn "backdrop-blur\|backdrop-saturate\|supports-\[backdrop-filter\]" app components
grep -rn "bg-gradient" app components
grep -rn "rounded-2xl\|rounded-3xl" app components
grep -rn "shadow-\[" app components
grep -rnE "(bg|text|border|ring)-success" app components
grep -rn "background-warm" app components lib
grep -rn "font-bold" app components
```

Expected: no output from any of the seven.

- [ ] **Step 3: Lint, typecheck, unit tests**

```bash
npm run lint
npx tsc --noEmit
npx vitest run
```

Expected: all pass.

- [ ] **Step 4: Commit**

```bash
git add app components
git commit -m "refactor(style): remove blur, gradient and shadow call sites"
```

---

## Task 13: Retire the legacy surface aliases

The compatibility aliases added in Task 2 exist only to keep the app rendering mid-migration. Now that no call site depends on their old meaning, collapse them.

**Files:**
- Modify: `app/styles/tokens.css`
- Modify: `components/ui/card-layouts.ts`

- [ ] **Step 1: Replace the surface-token call sites**

Run: `grep -rn "workbench-shell\|workbench-panel\|workbench-rail\|workbench-divider\|surface-1\|surface-2\|surface-3\|surface-elevated" app components`

Apply: `bg-workbench-shell` → `bg-paper`; `bg-workbench-panel`, `bg-workbench-rail`, `bg-surface-*` → `bg-paper-raised`; `border-workbench-divider` → `border-rule`.

Leave `workbench-pad-*`, `workbench-gap-*` and `WorkbenchSection` untouched — those are spacing and structure, not colour.

- [ ] **Step 2: Delete `workbenchShellFrosted`**

It is now byte-identical to `workbenchShell`. Remove the key from `components/ui/card-layouts.ts` and point its call sites at `workbenchShell`:

Run: `grep -rn "workbenchShellFrosted" app components` and replace each hit with `workbenchShell`.

- [ ] **Step 3: Delete the alias block from `tokens.css`**

Remove the `/* ---- Legacy surface names, flattened onto paper ---- */` block in full, including the `--task-selected-*`, `--stroke-*`, `--surface-*` and `--workbench-*` declarations, and their `--color-*` entries in `@theme inline`.

- [ ] **Step 4: Verify nothing references the deleted tokens**

```bash
grep -rn "surface-1\|surface-2\|surface-3\|surface-elevated\|workbench-shell\|workbench-panel\|workbench-rail\|workbench-divider\|task-selected\|stroke-soft\|stroke-subtle" app components
```

Expected: no output.

- [ ] **Step 5: Lint, typecheck, unit tests, commit**

```bash
npm run lint && npx tsc --noEmit && npx vitest run
git add app components
git commit -m "refactor(style): retire legacy surface aliases"
```

---

## Task 14: Build the dual-voice copy module

**Files:**
- Create: `lib/copy/voice.ts`
- Create: `tests/unit/copy/voice.test.ts`

- [ ] **Step 1: Write the failing test**

The test encodes spec §7.1 and §7.3 as executable constraints, so bad copy fails CI rather than review.

Create `tests/unit/copy/voice.test.ts`:

```ts
import { describe, expect, it } from 'vitest'

import { VOICE, voice, type VoiceKey } from '@/lib/copy/voice'

const keys = Object.keys(VOICE) as VoiceKey[]

function wordCount(text: string): number {
    return text.trim().split(/\s+/).length
}

describe('voice()', () => {
    it('resolves a string for every key in both modes', () => {
        for (const key of keys) {
            expect(voice(key, 'light')).toBeTruthy()
            expect(voice(key, 'dark')).toBeTruthy()
        }
    })
})

describe('Top Copy constraints (spec §7.1)', () => {
    it.each(keys)('%s is at most 12 words', (key) => {
        expect(wordCount(voice(key, 'light'))).toBeLessThanOrEqual(12)
    })
})

describe('Carbon Sheet constraints (spec §7.1)', () => {
    it.each(keys)('%s is at most 6 words', (key) => {
        expect(wordCount(voice(key, 'dark'))).toBeLessThanOrEqual(6)
    })

    it.each(keys)('%s addresses no one', (key) => {
        expect(voice(key, 'dark')).not.toMatch(/\byou(r|rs)?\b/i)
    })
})

describe('rules binding both voices (spec §7.3)', () => {
    it.each(keys)('%s never celebrates', (key) => {
        for (const mode of ['light', 'dark'] as const) {
            const text = voice(key, mode)
            expect(text).not.toContain('!')
            expect(text).not.toMatch(/\b(great|nice|awesome|well done|congrat\w*|streak)\b/i)
        }
    })
})
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run tests/unit/copy/voice.test.ts`
Expected: FAIL — `Failed to resolve import "@/lib/copy/voice"`.

- [ ] **Step 3: Write the module**

Create `lib/copy/voice.ts`:

```ts
'use client'

import { useAestheticMode, type ResolvedAestheticMode } from '@/lib/hooks/useAestheticMode'

/**
 * Copy is bound to the RESOLVED theme, never to the stored preference
 * (spec §7.2). Strings are selected at render time and must never be
 * persisted with a task, session or summary.
 */
export const VOICE = {
    taskFiled: {
        light: "You don't need to think about this for now.",
        dark: 'Filed. No further action.',
    },
    sessionClosed: {
        light: "That's enough for tonight.",
        dark: 'Civilization continues.',
    },
    nothingOpen: {
        light: 'Nothing is waiting on you right now.',
        dark: 'Queue empty.',
    },
    sessionLeftEarly: {
        light: 'You can come back to this another night.',
        dark: 'Session closed early. Record kept.',
    },
} as const satisfies Record<string, Record<ResolvedAestheticMode, string>>

export type VoiceKey = keyof typeof VOICE

export function voice(key: VoiceKey, mode: ResolvedAestheticMode): string {
    return VOICE[key][mode]
}

export function useVoice(): (key: VoiceKey) => string {
    const { resolvedMode } = useAestheticMode({ syncFromServer: false })
    return (key: VoiceKey) => voice(key, resolvedMode)
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npx vitest run tests/unit/copy/voice.test.ts`
Expected: PASS, 17 assertions.

- [ ] **Step 5: Commit**

```bash
git add lib/copy/voice.ts tests/unit/copy/voice.test.ts
git commit -m "feat(copy): add theme-resolved dual-voice copy module"
```

---

## Task 15: Wire the voice into completion and closing copy

**Files:**
- Modify: `components/features/session/active-session-view.tsx`
- Modify: `components/features/achievements/session-summary.tsx`

- [ ] **Step 1: Find the hard-coded reassurance strings**

Run: `grep -rn "don't need to think\|enough for tonight\|No further action\|Civilization" app components`

- [ ] **Step 2: Replace each with a `useVoice()` lookup**

In each component, add the import and hook, then substitute the literal. For example:

```tsx
import { useVoice } from '@/lib/copy/voice'

export function SessionSummary(/* … */) {
    const t = useVoice()
    // …
    return <p className="type-body-soft">{t('sessionClosed')}</p>
}
```

Both files are already Client Components (`'use client'`). If a target turns out to be a Server Component, pass the resolved string down from the nearest client parent rather than making the whole tree client-side.

- [ ] **Step 3: Confirm no literal survives**

Run the Step 1 grep again.
Expected: hits only inside `lib/copy/voice.ts`.

- [ ] **Step 4: Lint, typecheck, unit tests, commit**

```bash
npm run lint && npx tsc --noEmit && npx vitest run
git add app components
git commit -m "feat(copy): bind completion and closing copy to resolved theme"
```

---

## Task 16: Apply the structural rules to timer, data and lists

Tasks 5 defined `.type-timer`, `.banded-rows` and `.rule-grid` but nothing consumes them yet, and the charts still use a multi-step `bg-primary/NN` alpha ramp. This task closes spec §5.2, §5.5 and §4.1.

**Files:**
- Modify: `components/features/session/timer-logic/timer.tsx:57-61,66-73`
- Modify: `components/features/session/timer-logic/session-timer.tsx:106`
- Modify: `components/features/history/sections/four-week-activity-section.tsx:32-38`
- Modify: `components/features/history/sections/task-type-accumulation-section.tsx:39-41`
- Modify: `components/features/history/sections/session-log-section.tsx:43,46,57`
- Modify: `components/features/community/ritual-heatmap.tsx:16,25,43`
- Modify: `components/features/history/sections/focus-ledger-section.tsx:21`
- Modify: `components/features/session/task-checklist.tsx`

- [ ] **Step 1: Make the timer the only large element (spec §5.2)**

In `components/features/session/timer-logic/timer.tsx`, replace the size map and the display classes. The timer must not be bold, must not change colour as it runs, and must carry no glow:

```tsx
    const sizeClasses = {
        sm: 'text-2xl font-mono',
        md: 'text-4xl font-mono',
        lg: 'type-timer',
    }
```

```tsx
            <div
                className={cn('tabular-nums', sizeClasses[size], className)}
                role="timer"
                aria-live="polite"
```

Delete the `isUrgent`, `isWarning` and `isComplete` colour branches from this element along with the `drop-shadow-[…]` — under spec §2.3 colour means "unfinished", so a running timer must not borrow it. Remove the now-unused `isUrgent` and `isWarning` constants (lines 54-55) if nothing else references them; `npx tsc --noEmit` will report them.

In `components/features/session/timer-logic/session-timer.tsx:106`, replace the span's classes:

```tsx
                    <span className="type-timer">
```

- [ ] **Step 2: Reduce the activity grid to two steps (spec §5.5)**

In `components/features/history/sections/four-week-activity-section.tsx`, replace the cell className and delete the `style={{ opacity: … }}` line entirely — a continuous opacity ramp is exactly the multi-step scale the spec forbids:

```tsx
                                className={cn(
                                    'size-7 rounded-[3px] border transition-colors duration-150',
                                    count > 0
                                        ? 'border-ink-open bg-ink-open'
                                        : 'border-rule bg-paper-raised'
                                )}
```

- [ ] **Step 3: Reduce the accumulation bars to two steps**

In `components/features/history/sections/task-type-accumulation-section.tsx`, replace the track and fill:

```tsx
                                <div className="h-2 rounded-[2px] bg-rule">
                                    <div
                                        className="h-2 rounded-[2px] bg-ink-open"
```

- [ ] **Step 4: Band the session log and flatten its chips**

In `components/features/history/sections/session-log-section.tsx`, add `.banded-rows` to the list container that wraps the `<article>` elements, and replace the two tinted chips on lines 46 and 57:

```tsx
                                    <div className="rounded-[3px] border border-rule px-2 py-1">
                                        <p className="type-caption uppercase tracking-[0.1em] text-ink-muted">
```

```tsx
                                    <Badge
                                        variant="outline"
                                        className="border border-rule px-2.5 type-section-label"
                                    >
```

Also replace the `<article>` class on line 43 so rows read as rows, not cards:

```tsx
                                className="border-b border-rule workbench-pad-card-tight"
```

- [ ] **Step 5: Flatten the heatmap**

In `components/features/community/ritual-heatmap.tsx`, replace every `bg-primary/NN` with either `bg-rule` (no activity) or `bg-ink-open` (activity), and delete the `blur-[1px]` on line 43. Keep `rounded-full` here — these are dots by intent.

- [ ] **Step 6: Separate the metric group with rules, not cards (spec §4.1)**

In `components/features/history/sections/focus-ledger-section.tsx:21`, replace the metric grid container so the three figures are divided by 1px gutters rather than sitting in separate cards:

```tsx
            <div className="rule-grid sm:grid-cols-3">
```

Then remove any `cardLayout.metric` / `border` / `rounded` classes from the three children — `.rule-grid > *` already paints them `var(--paper)`, and the gutters supply the separation.

- [ ] **Step 7: Tint the open task's row**

In `components/features/session/task-checklist.tsx`, find the row element rendered for each task and add `row-open` when the task is not resolved:

```tsx
                className={cn(
                    'flex items-center justify-between workbench-pad-card-tight',
                    task.state !== 'RESOLVED' && 'row-open'
                )}
```

Import `cn` from `@/lib/utils` if the file does not already use it. This is the only place `--ink-open-wash` is consumed, and it is what makes the eye land on unfinished work first (spec §2.3).

- [ ] **Step 8: Verify no alpha ramps survive in data components**

Run: `grep -rn "bg-primary/\|border-primary/\|text-primary/" components/features/history components/features/community`
Expected: no output.

- [ ] **Step 9: Lint, typecheck, unit tests**

```bash
npm run lint && npx tsc --noEmit && npx vitest run
```

Expected: all pass.

- [ ] **Step 10: Confirm every utility defined in Task 5 now has a consumer**

Run: `grep -rn "type-timer\|banded-rows\|rule-grid\|row-open" app components`
Expected: at least one hit for each of the four. A utility with no consumer is dead CSS and must be deleted from `utilities.css` rather than left in place.

- [ ] **Step 11: Commit**

```bash
git add components/features
git commit -m "feat(style): apply timer, two-step data, ruled and banded structure"
```

---

## Task 17: Regenerate visual baselines and verify end to end

The five existing snapshots **will all fail by design** — they are baselines of the system being replaced. This is the expected outcome, not a regression (spec §11.2).

**Files:**
- Modify: `tests/e2e/visual_regression.spec.ts-snapshots/admin-mode-setup-chromium-darwin.png`
- Modify: `tests/e2e/visual_regression.spec.ts-snapshots/admin-mode-setup-firefox-darwin.png`
- Modify: `tests/e2e/visual_regression.spec.ts-snapshots/admin-mode-setup-webkit-darwin.png`
- Modify: `tests/e2e/visual_regression.spec.ts-snapshots/login-page-chromium-darwin.png`
- Modify: `tests/e2e/visual_regression.spec.ts-snapshots/register-page-chromium-darwin.png`

- [ ] **Step 1: Confirm the old baselines fail**

Run: `npx playwright test tests/e2e/visual_regression.spec.ts`
Expected: FAIL on all three chromium tests with screenshot comparison errors.

- [ ] **Step 2: Inspect the diff images before accepting**

Open `playwright-report/` and look at each diff. Confirm the change is the intended restyle — flat paper ground, hairline rules, mono figures — and not a broken layout (overlapping text, collapsed containers, invisible controls). **If anything is structurally broken, fix it before regenerating; do not bake a layout bug into the baseline.**

- [ ] **Step 3: Regenerate the baselines**

Run: `npx playwright test tests/e2e/visual_regression.spec.ts --update-snapshots`

- [ ] **Step 4: Run the whole suite**

```bash
npx vitest run
npm run lint
npx tsc --noEmit
npx playwright test
```

Expected: all green.

- [ ] **Step 5: Commit**

```bash
git add tests/e2e/visual_regression.spec.ts-snapshots/
git commit -m "test: regenerate visual baselines for Carbon Copy"
```

---

## Task 18: Manual verification pass

Automated tests cannot confirm the design intent. Walk the app in both themes.

- [ ] **Step 1: Start the dev server**

Ask the user to run `npm run dev` — per project policy, do not start dev servers unprompted.

- [ ] **Step 2: Check each surface in both themes**

Toggle Focus Aesthetic in Settings between Light, Dark and Adaptive, and on each of `/focus`, `/sessions/[id]`, `/history`, `/community`, `/settings`, `/login` confirm:

| Check | Expectation |
| --- | --- |
| Shadows / blur | None anywhere |
| Radii | Nothing larger than 6px |
| Colour | `--ink-open` appears only on unfinished things; nothing is green |
| Timer | Largest element on screen; mono; does not shift width as it ticks |
| Stamps | Outlined in light, solid in dark; never smaller than 11px |
| Lists | Long lists show alternating row bands |
| Focus | Visible ring on every interactive element via keyboard only |
| Voice | Copy switches personality with the theme, in place, without re-animating |

- [ ] **Step 3: Check reduced motion**

Enable *Reduce Motion* in macOS System Settings → Accessibility → Display, reload, and file a task. Expect the stamp press and fade to resolve instantly with no animation.

- [ ] **Step 4: Update project status**

Per `AGENTS.md`, record the change in `BACKLOG.md`: tick the two accessibility items this closes (small-text/auxiliary contrast, and `prefers-reduced-motion` coverage) and the mobile touch-target item from Task 10.

- [ ] **Step 5: Commit**

```bash
git add BACKLOG.md
git commit -m "docs: close accessibility backlog items resolved by Carbon Copy"
```

---

## Definition of done

- [ ] `npx vitest run` green, including the contrast guard and the voice constraints
- [ ] `npm run lint` and `npx tsc --noEmit` clean
- [ ] `npx playwright test` green with regenerated baselines
- [ ] These greps all return nothing across `app/` and `components/`:
      `backdrop-blur`, `bg-gradient`, `shadow-[`, `rounded-2xl`, `rounded-3xl`, `calc(var(--radius)`, `surface-elevated`, `workbench-divider`, `animate-breathe`, `animate-float`, `-success`, `background-warm`, `font-bold`
- [ ] No `--success` token anywhere in `app/styles/`
- [ ] Manual pass in Task 17 complete in both themes
