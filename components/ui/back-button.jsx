// Reusable back button component
"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export function BackButton({ className, variant = "outline", size = "default" }) {
  const router = useRouter()

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back()
    } else {
      router.push("/")
    }
  }

  return (
    <Button
      onClick={handleBack}
      variant={variant}
      size={size}
      className={`gap-2 ${className || ""}`}
    >
      <ArrowLeft className="h-4 w-4" />
      Back
    </Button>
  )
}


