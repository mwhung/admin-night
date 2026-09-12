import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

import { composite, contrastRatio, extractBlock, parseTokens, type TokenMap } from './contrast-utils'

// The stricter normal-text WCAG AA threshold (4.5:1) is applied uniformly to every
// composition, including large-text stamps — deliberately not taking the 3:1 large-text
// allowance, so this is not an oversight.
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

/**
 * The two-layer token scheme rests on two rules that were, until now, recorded
 * only in comments: colour lives in the nine source tokens, everything else is
 * a `var()` alias; and `.dark` restates only those nine. Break either and the
 * system quietly reverts to two hand-maintained palettes — which the contrast
 * assertions above would not catch, because both palettes could still be
 * individually compliant. These check the shape, not the values.
 */
const SOURCE_TOKENS = [
    '--paper',
    '--paper-raised',
    '--paper-band',
    '--rule',
    '--ink-muted',
    '--ink',
    '--ink-open',
    '--ink-open-wash',
    '--ink-danger',
]

describe('token architecture', () => {
    const literalColour = /^(#|rgba?\()/

    it('declares literal colour only in the source tokens', () => {
        const offenders = Object.entries(light)
            .filter(([name]) => !SOURCE_TOKENS.includes(name))
            .filter(([, value]) => literalColour.test(value))
            .map(([name, value]) => `${name}: ${value}`)

        expect(offenders).toEqual([])
    })

    it('restates only the source tokens in the dark theme', () => {
        expect(Object.keys(dark).sort()).toEqual([...SOURCE_TOKENS].sort())
    })

    it('keeps every source token defined in both themes', () => {
        for (const name of SOURCE_TOKENS) {
            expect(light, `light is missing ${name}`).toHaveProperty(name)
            expect(dark, `dark is missing ${name}`).toHaveProperty(name)
        }
    })
})
