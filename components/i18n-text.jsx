"use client"

import React from "react"
import { useI18n } from "@/lib/i18n/context"

export function I18nText({ ns, k, as: Tag = "span", className = "", fallback = "" }) {
  const { t, mounted } = useI18n()
  
  // Prevent hydration mismatch by showing fallback until mounted
  if (!mounted) {
    return <Tag className={className}>{fallback || k}</Tag>
  }
  
  const text = t(ns, k) || fallback || k
  return <Tag className={className}>{text}</Tag>
}
