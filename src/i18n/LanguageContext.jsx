import { createContext, useContext, useState, useCallback } from 'react'

import en from './en.json'
import ru from './ru.json'
import uz from './uz.json'

const translations = { en, ru, uz }

const LanguageContext = createContext()

export const useLanguage = () => useContext(LanguageContext)

export const LanguageProvider = ({ children }) => {
  const [locale, setLocaleState] = useState(() => {
    try {
      return localStorage.getItem('locale') || 'en'
    } catch {
      return 'en'
    }
  })

  const setLocale = useCallback((lang) => {
    setLocaleState(lang)
    try {
      localStorage.setItem('locale', lang)
    } catch {}
  }, [])

  const t = useCallback((key) => {
    const keys = key.split('.')
    let value = translations[locale]
    for (const k of keys) {
      value = value?.[k]
    }
    return value ?? key
  }, [locale])

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
