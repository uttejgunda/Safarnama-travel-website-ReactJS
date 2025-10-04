"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"

const cache = new Map()

export default function UnsplashImage({
  query,
  alt,
  width = 800,
  height = 450,
  className = "",
  fallbackSrc = "/beautiful-travel-destination-mountains-and-lake.jpg",
  priority = false,
  disableRandomFallback = false,
  // Optional: if provided, call this Unsplash Random Photo API endpoint (JSON) and use returned image
  // Example: "https://api.unsplash.com/photos/random?query=Rishikesh&client_id=..."
  apiRandomUrl,
}) {
  const [src, setSrc] = useState(null)
  const safeAlt = alt || query || ""
  const accessKey = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY

  const cacheKey = useMemo(() => `${query}|${width}x${height}`, [query, width, height])

  useEffect(() => {
    if (!query) return
    if (cache.has(cacheKey)) {
      setSrc(cache.get(cacheKey))
      return
    }

    const controller = new AbortController()
    const run = async () => {
      try {
        // If an explicit Random Photo API endpoint is provided, use it (it already includes client_id)
        if (apiRandomUrl) {
          const res = await fetch(apiRandomUrl, { signal: controller.signal })
          if (!res.ok) return
          const data = await res.json()
          const best = data?.urls?.regular || data?.urls?.small || data?.urls?.raw
          if (best) {
            cache.set(cacheKey, best)
            setSrc(best)
            return
          }
        }

        if (accessKey) {
          const url = new URL("https://api.unsplash.com/search/photos")
          url.searchParams.set("query", query)
          url.searchParams.set("per_page", "1")
          url.searchParams.set("orientation", "landscape")
          const res = await fetch(url.toString(), {
            headers: { Authorization: `Client-ID ${accessKey}` },
            signal: controller.signal,
          })
          if (!res.ok) return
          const data = await res.json()
          const first = data?.results?.[0]
          const best = first?.urls?.regular || first?.urls?.small || first?.urls?.raw
          if (best) {
            cache.set(cacheKey, best)
            setSrc(best)
          }
        } else {
          // If no access key, either use a static local fallback (preferred when disableRandomFallback)
          // or fallback to Source Unsplash (random) if allowed
          if (disableRandomFallback) {
            cache.set(cacheKey, fallbackSrc)
            setSrc(fallbackSrc)
          } else {
            const fallbackUrl = `https://source.unsplash.com/${width}x${height}/?${encodeURIComponent(query)}`
            cache.set(cacheKey, fallbackUrl)
            setSrc(fallbackUrl)
          }
        }
      } catch (_) {
        // ignore
      }
    }
    run()
    return () => controller.abort()
  }, [query, accessKey, cacheKey])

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


