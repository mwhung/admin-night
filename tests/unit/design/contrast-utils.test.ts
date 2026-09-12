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

describe('contrastRatio', () => {
    it('matches a known-good ratio for muted ink on page', () => {
        expect(contrastRatio('#eae8e2', '#615d56')).toBeCloseTo(5.34, 2)
    })

    it('matches a known-good ratio for dark-theme ink', () => {
        expect(contrastRatio('#2a2830', '#9997a0')).toBeCloseTo(5.05, 2)
    })

    it('matches the maximum ratio for black on white', () => {
        expect(contrastRatio('#ffffff', '#000000')).toBeCloseTo(21, 2)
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
})
