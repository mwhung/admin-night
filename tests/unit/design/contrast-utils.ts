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
    const withoutComments = block.replace(/\/\*[\s\S]*?\*\//g, '')
    const declaration = /(--[\w-]+)\s*:\s*([^;]+);/g

    let match: RegExpExecArray | null
    while ((match = declaration.exec(withoutComments)) !== null) {
        tokens[match[1]] = match[2].trim()
    }
    return tokens
}

/** Parses `#rrggbb` or comma-syntax `rgb()` / `rgba()` only — no percentages, no space syntax. */
export function parseColor(value: string): Rgba {
    const hex = value.match(/^#([0-9a-fA-F]{6})$/)
    if (hex) {
        const n = parseInt(hex[1], 16)
        return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255, a: 1 }
    }

    const fn = value.match(/^rgba?\(([^)]+)\)$/i)
    if (fn) {
        const rawParts = fn[1].split(',').map((part) => part.trim())
        if (rawParts.some((part) => part.includes('%'))) {
            throw new Error(`unsupported colour format: ${value}`)
        }

        const parts = rawParts.map((part) => Number.parseFloat(part))
        if (parts.length < 3 || parts.some(Number.isNaN)) {
            throw new Error(`unparseable colour: ${value}`)
        }
        if (parts.slice(0, 3).some((channel) => channel < 0 || channel > 255)) {
            throw new Error(`unsupported colour format: ${value}`)
        }

        const alpha = parts[3] ?? 1
        if (alpha < 0 || alpha > 1) {
            throw new Error(`unsupported colour format: ${value}`)
        }
        return { r: parts[0], g: parts[1], b: parts[2], a: alpha }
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
