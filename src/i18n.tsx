import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { english } from './translations'
import { chinese, japanese } from './translations.cjk'

export type Language = 'ko' | 'en' | 'ja' | 'zh'
export const languages: [Language, string][] = [
  ['ko', '한국어'],
  ['en', 'English'],
  ['ja', '日本語'],
  ['zh', '简体中文'],
]
const dictionaries = { en: english, ja: japanese, zh: chinese }
// www.gnuinu.com의 다른 페이지와 함께 쓰는 자리입니다. 예전에 이 앱에서만 고른 언어도 읽습니다.
const storageKey = 'gnuinu:lang'
const oldKey = 'viz-atlas-language'
function valid(value: string | null): value is Language {
  return languages.some(([id]) => id === value)
}
function browserLanguage(): Language {
  // 검색 로봇에게는 원래의 한국어 화면을 보여 줍니다.
  if (/bot|crawl|spider|preview/i.test(navigator.userAgent)) return 'ko'
  const mine = (navigator.languages ?? [navigator.language]).map((tag) =>
    tag.slice(0, 2).toLowerCase(),
  )
  return mine.includes('ko') ? 'ko' : (mine.find(valid) ?? 'en')
}
function storedLanguage(): Language {
  try {
    const saved = localStorage.getItem(storageKey) ?? localStorage.getItem(oldKey)
    return valid(saved) ? saved : browserLanguage()
  } catch {
    return browserLanguage()
  }
}
function initialLanguage(): Language {
  const query = new URLSearchParams(location.search).get('lang')
  return valid(query) ? query : storedLanguage()
}
export function translate(language: Language, message: string, ...values: (string | number)[]) {
  const key = message.trim().replace(/\s+/g, ' ')
  const text = language === 'ko' ? message : (dictionaries[language][key] ?? message)
  return text.replace(/\{(\d+)\}/g, (placeholder, index) =>
    String(values[Number(index)] ?? placeholder),
  )
}
export function languageSearch(search: string, language: Language) {
  const params = new URLSearchParams(search)
  params.set('lang', language)
  return params.toString()
}
const LanguageContext = createContext<{
  language: Language
  setLanguage: (language: Language) => void
  t: (message: string, ...values: (string | number)[]) => string
} | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, updateLanguage] = useState<Language>(initialLanguage)
  const setLanguage = (next: Language) => {
    updateLanguage(next)
    try {
      localStorage.setItem(storageKey, next)
    } catch {
      // Language changes still work when browser storage is restricted.
    }
  }
  useLayoutEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-Hans' : language
    document.querySelector('meta[name="description"]')?.setAttribute(
      'content',
      {
        ko: 'Viz Atlas — 실제값과 예측값을 탐색하는 인터랙티브 데이터 시각화 실험실. 오차, 불확실성, 설비별 성능을 비교하세요.',
        en: 'Viz Atlas — An interactive lab for actual vs. predicted values. Explore errors, uncertainty, and machine-level performance.',
        ja: 'Viz Atlas：実測値と予測値を探索するデータ可視化の実験室。誤差、不確実性、設備別の性能を比べられます。',
        zh: 'Viz Atlas：探索实际值与预测值的交互式数据可视化实验室。比较误差、不确定性和各设备表现。',
      }[language],
    )
  }, [language])
  useEffect(() => {
    const onPop = () => updateLanguage(initialLanguage())
    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) updateLanguage(storedLanguage())
    }
    window.addEventListener('popstate', onPop)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('storage', onStorage)
    }
  }, [])
  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (message: string, ...values: (string | number)[]) =>
        translate(language, message, ...values),
    }),
    [language],
  )
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
export function useTranslation() {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useTranslation must be used within LanguageProvider')
  return value
}
