
export function extractUniqueChars(input: string): string[] {
  if (!input) return []
  const result: string[] = []
  const seen = new Set<number>()
  for (const cp of inputToCodePoints(input)) {
    if (isIgnorable(cp)) continue
    if (!seen.has(cp)) {
      seen.add(cp)
      result.push(String.fromCodePoint(cp))
    }
  }
  return result
}

function inputToCodePoints(s: string): number[] {
  const cps: number[] = []
  for (let i = 0; i < s.length; ) {
    const cp = s.codePointAt(i)!
    cps.push(cp)
    i += cp > 0xffff ? 2 : 1
  }
  return cps
}

function isIgnorable(cp: number): boolean {
  // Skip spaces, punctuation ranges commonly typed, and newlines/tabs
  if (cp <= 0x20) return true
  // ASCII punct
  if (cp >= 0x21 && cp <= 0x2f) return true
  if (cp >= 0x3a && cp <= 0x40) return true
  if (cp >= 0x5b && cp <= 0x60) return true
  if (cp >= 0x7b && cp <= 0x7e) return true
  // Common CJK punctuation
  if (cp >= 0x3000 && cp <= 0x303f) return true
  return false
}

export function getCssVar(name: string, fallback=''): string {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name)
  return (v || fallback).toString().trim()
}
