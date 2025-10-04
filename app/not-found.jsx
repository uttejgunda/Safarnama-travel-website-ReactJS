import React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h1 className="text-3xl font-bold mb-2">Page not found</h1>
      <p className="text-muted-foreground mb-6">The page you are looking for does not exist.</p>
      <Button asChild>
        <Link href="/">Go to Home</Link>
      </Button>
    </div>
  )
}
