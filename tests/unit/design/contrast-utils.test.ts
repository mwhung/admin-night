import { describe, expect, it } from 'vitest'

import { composite, contrastRatio, parseColor, parseTokens } from './contrast-utils'

describe('parseTokens', () => {
    it('ignores commented-out declarations', () => {
        const block = `
            /* --old-ink: #445566; */
            --ink: #112233;
        `
        const tokens = parseTokens(block)

        expect(tokens['--old-ink']).toBeUndefined()
        expect(tokens['--ink']).toBe('#112233')
    })

    it('still picks up a live declaration', () => {
        const tokens = parseTokens('--paper: #eae8e2;')

        expect(tokens['--paper']).toBe('#eae8e2')
    })
})

describe('composite', () => {
    it('flattens a translucent foreground over an opaque background', () => {
        expect(composite('#eae8e2', 'rgba(90, 82, 116, 0.07)')).toBe('#e0deda')
    })

    it('flattens a near-transparent foreground over an opaque background', () => {
        expect(composite('#eae8e2', 'rgba(30, 28, 26, 0.035)')).toBe('#e3e1db')
    })
})

/**
 * `toBeCloseTo(x, n)` passes within 10^-n / 2, so how much margin an assertion
 * has depends on where the true value happens to round — 5.342026 uses 5% of
 * the band at 3 digits while 5.045335 uses 67%. These anchors exist to catch a
 * broken formula, which would be wrong by far more than a hundredth, so assert
 * an explicit tolerance instead of inheriting a rounding artefact.
 */
function expectRatio(actual: number, expected: number): void {
    expect(Math.abs(actual - expected)).toBeLessThan(0.01)
}

describe('contrastRatio', () => {
    it('matches a known-good ratio for muted ink on page', () => {
        expectRatio(contrastRatio('#eae8e2', '#615d56'), 5.342)
    })

    it('matches a known-good ratio for dark-theme ink', () => {
        expectRatio(contrastRatio('#2a2830', '#9997a0'), 5.045)
    })

    it('matches the maximum ratio for black on white', () => {
        expectRatio(contrastRatio('#ffffff', '#000000'), 21)
    })

    it('is symmetric', () => {
        const a = '#eae8e2'
        const b = '#615d56'

        expect(contrastRatio(a, b)).toBe(contrastRatio(b, a))
    })
})

describe('parseColor', () => {
    it('rejects percentage rgb() components instead of silently misreading them', () => {
        expect(() => parseColor('rgb(50% 20% 10%)')).toThrow('unsupported colour format: rgb(50% 20% 10%)')
    })

    it('rejects comma-syntax percentages too', () => {
        expect(() => parseColor('rgb(50%, 20%, 10%)')).toThrow('unsupported colour format: rgb(50%, 20%, 10%)')
    })

    it('rejects an out-of-range alpha rather than compositing with it', () => {
        expect(() => parseColor('rgba(0, 0, 0, 2)')).toThrow('unsupported colour format: rgba(0, 0, 0, 2)')
    })
})
