import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { DEFAULT_LANG, LANGS, pick } from './lib/i18n.js'

const STORAGE_KEY = 'polkar-lang'

const TITLES = {
  en: 'Polkar.ke — Sourcing & shipping to Kenya',
  zh: 'Polkar.ke — 中国到肯尼亚的采购与空运',
}

const DESCRIPTIONS = {
  en: 'Polkar.ke — sourcing and shipping from China to Kenya. You approve every cost before we spend.',
  zh: 'Polkar.ke — 从中国到肯尼亚的采购与空运服务。每一笔费用都经您确认后我们才支出。',
}

const I18nContext = createContext({
  lang: DEFAULT_LANG,
  setLang: () => {},
  t: (value) => pick(value, DEFAULT_LANG),
})

function detectLang() {
  if (typeof window === 'undefined') return DEFAULT_LANG
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (LANGS.some((item) => item.id === saved)) return saved
  } catch {
    /* storage blocked — fall through to the browser language */
  }
  const nav = typeof navigator !== 'undefined' ? navigator.language || '' : ''
  return nav.toLowerCase().startsWith('zh') ? 'zh' : DEFAULT_LANG
}

export function I18nProvider({ children, initialLang }) {
  const [lang, setLang] = useState(() => initialLang ?? detectLang())

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    document.title = TITLES[lang] ?? TITLES.en
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', DESCRIPTIONS[lang] ?? DESCRIPTIONS.en)
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* storage blocked — the choice just won't persist */
    }
  }, [lang])

  const value = useMemo(
    () => ({ lang, setLang, t: (text) => pick(text, lang) }),
    [lang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}
