"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"

const cache = new Map()

export default function PexelsImage({
  query,
  alt,
  width = 800,
  height = 450,
  className = "",
  fallbackSrc = "/beautiful-travel-destination-mountains-and-lake.jpg",
  priority = false,
  orientation = "landscape",
  perPage = 1,
  selectIndex = 0,
}) {
  const [src, setSrc] = useState(null)
  const safeAlt = alt || query || ""
  const apiKey = process.env.NEXT_PUBLIC_PEXELS_API_KEY

  const cacheKey = useMemo(() => `pexels:${query}|${width}x${height}|${perPage}|idx:${selectIndex}`,[query, width, height, perPage, selectIndex])

  useEffect(() => {
    if (!query) {
      setSrc(fallbackSrc)
      return
    }
    if (cache.has(cacheKey)) {
      setSrc(cache.get(cacheKey))
      return
    }

    const controller = new AbortController()
    const run = async () => {
      try {
        if (!apiKey) {
          // No API key; just do a local fallback
          cache.set(cacheKey, fallbackSrc)
          setSrc(fallbackSrc)
          return
        }
        const url = new URL("https://api.pexels.com/v1/search")
        url.searchParams.set("query", query)
        // Ensure we request enough photos to cover the selected index
        const effectivePerPage = Math.max(1, perPage, selectIndex + 1)
        url.searchParams.set("per_page", String(effectivePerPage))
        if (orientation) url.searchParams.set("orientation", orientation)
        const res = await fetch(url.toString(), {
          headers: { Authorization: apiKey },
          signal: controller.signal,
        })
        if (!res.ok) {
          cache.set(cacheKey, fallbackSrc)
          setSrc(fallbackSrc)
          return
        }
        const data = await res.json()
        const photo = data?.photos?.[selectIndex] || data?.photos?.[0]
        const best = photo?.src?.large2x || photo?.src?.large || photo?.src?.landscape || photo?.src?.original || photo?.src?.medium
        if (best) {
          cache.set(cacheKey, best)
          setSrc(best)
        } else {
          cache.set(cacheKey, fallbackSrc)
          setSrc(fallbackSrc)
        }
      } catch (error) {
        console.warn('Pexels API error:', error.message)
        cache.set(cacheKey, fallbackSrc)
        setSrc(fallbackSrc)
      }
    }
    run()
    return () => controller.abort()
  }, [query, apiKey, cacheKey, perPage, orientation, fallbackSrc, selectIndex])

  const finalSrc = src || fallbackSrc

  return (
    <Image
      src={finalSrc}
      alt={safeAlt}
      width={width}
      height={height}
      className={className}
      priority={priority}
    />
  )
}
