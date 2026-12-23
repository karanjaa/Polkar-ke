// Tiny translation helpers shared by React components and pure lib modules.
// Kept in a .js file (no JSX) so node scripts can import it directly.

export const LANGS = [
  { id: 'en', label: 'EN', name: 'English' },
  { id: 'zh', label: '中文', name: '中文' },
]

export const DEFAULT_LANG = 'en'

/**
 * Text values are either plain strings or { en, zh } objects.
 * pick() returns the string for the active language, falling back to English.
 */
export function pick(value, lang = DEFAULT_LANG) {
  if (value == null) return ''
  if (typeof value === 'string') return value
  return value[lang] ?? value.en ?? value.zh ?? ''
}
