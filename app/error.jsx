"use client"

import React from "react"
import { Button } from "@/components/ui/button"

export default function GlobalError({ error, reset }) {
  return (
    <html>
      <body>
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-2xl font-bold mb-2">Something went wrong</h1>
          <p className="text-muted-foreground mb-6">{error?.message || "An unexpected error occurred."}</p>
          <Button onClick={() => reset?.()}>Try again</Button>
        </div>
      </body>
    </html>
  )
}
