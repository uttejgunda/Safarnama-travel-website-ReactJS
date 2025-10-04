"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n/context"

export function LanguageToggle() {
  const { t, toggle, mounted } = useI18n()
  
  if (!mounted) {
    return (
      <div className="w-full border-t border-border bg-background/70">
        <div className="container mx-auto px-4 py-3 flex items-center justify-center">
          <Button variant="outline" size="sm" aria-label="Toggle language">
            हिं/EN
          </Button>
        </div>
      </div>
    )
  }
  
  return (
    <div className="w-full border-t border-border bg-background/70">
      <div className="container mx-auto px-4 py-3 flex items-center justify-center">
        <Button variant="outline" size="sm" onClick={toggle} aria-label="Toggle language">
          {t("nav", "language_toggle")}
        </Button>
      </div>
    </div>
  )
}
