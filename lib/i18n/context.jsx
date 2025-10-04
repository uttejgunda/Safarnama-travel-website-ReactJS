"use client"

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { en } from "./en"
import { hi } from "./hi"

const I18nContext = createContext({
  lang: "en",
  setLang: () => {},
  toggle: () => {},
  t: (ns, key) => key,
  mounted: false,
})

const dictionaries = { en, hi }

export function I18nProvider({ children }) {
  const [lang, setLang] = useState("en")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("lang") : null
    if (saved === "en" || saved === "hi") setLang(saved)
    setMounted(true)
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("lang", lang)
      document.documentElement.lang = lang === "hi" ? "hi" : "en"
    }
  }, [lang])

  const toggle = useCallback(() => setLang((l) => (l === "en" ? "hi" : "en")), [])

  const dict = dictionaries[lang] || en

  const t = useCallback(
    (ns, key) => {
      // Access like t('nav','home') => dict.nav.home
      try {
        return key.split(".").reduce((acc, k) => acc?.[k], dict?.[ns]) || key
      } catch (_) {
        return key
      }
    },
    [dict]
  )

  const value = useMemo(() => ({ lang, setLang, toggle, t, mounted }), [lang, toggle, t, mounted])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}
