"use client"

import React, { useMemo, useState } from "react"
import Link from "next/link"
import dynamic from "next/dynamic"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { HIDDEN_GEMS, getHiddenGems } from "@/lib/hidden-gems"
import { Input } from "@/components/ui/input"
import { MapPin, Star } from "lucide-react"

// Metadata should be defined in a server component layout or route if needed.

export default function HiddenGemsPage() {
  const PexelsImage = dynamic(() => import("@/components/pexels-image"), { ssr: false })
  const [mood, setMood] = useState("all")
  const [season, setSeason] = useState("all")
  const [query, setQuery] = useState("")

  // Generate consistent prices based on gem name to avoid hydration mismatch
  const getGemPrice = (gemName) => {
    const hash = gemName.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0)
      return a & a
    }, 0)
    return (Math.abs(hash) % 6 + 1) * 750
  }

  const gems = useMemo(() => getHiddenGems(), [])
  // Fixed local hero image path (place this file in /public)
  const HILLS_HERO_IMAGE = "/hidden-gems-hero.jpg"

  const filtered = useMemo(() => {
    let list = gems
    if (mood !== "all") {
      list = list.filter((g) => (g.tags || []).includes(mood))
    }
    if (season !== "all") {
      // Very simple season logic
      if (season === "summer") list = list.filter((g) => (g.tags || []).includes("hills") || (g.tags || []).includes("beach"))
      if (season === "monsoon") list = list.filter((g) => (g.tags || []).includes("monsoon") || (g.tags || []).includes("waterfall"))
      if (season === "winter") list = list.filter((g) => (g.tags || []).includes("desert") || (g.tags || []).includes("history"))
    }
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter((g) => `${g.name} ${g.state} ${g.description} ${g.whyFamous}`.toLowerCase().includes(q))
    }
    return list
  }, [gems, mood, season, query])

  return (
    <>
      {/* Hero Banner */}
      <section className="relative h-[50vh] w-full">
        <PexelsImage
          query="India hidden gems beautiful destinations"
          alt="India's Hidden Gems"
          width={1920}
          height={800}
          className="w-full h-full object-cover object-center"
          perPage={1}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4 text-white text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">India's Hidden Gems</h1>
            <p className="mt-2 max-w-2xl mx-auto text-white/90 text-lg">Discover lesser-known yet breathtaking destinations across India. Uncover secret places waiting to be explored.</p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Explore</h2>
          <p className="text-muted-foreground">Lesser-known, equally stunning destinations to explore</p>
        </div>
        <Badge variant="secondary">{filtered.length} places</Badge>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Mood:</span>
          {[
            { id: "all", label: "All" },
            { id: "hills", label: "Hills" },
            { id: "beach", label: "Beach" },
            { id: "history", label: "History" },
            { id: "wildlife", label: "Wildlife" },
            { id: "culture", label: "Culture" },
          ].map((m) => (
            <Button key={m.id} size="sm" variant={mood === m.id ? "default" : "outline"} onClick={() => setMood(m.id)}>
              {m.label}
            </Button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Season:</span>
          {[
            { id: "all", label: "All" },
            { id: "summer", label: "Summer" },
            { id: "monsoon", label: "Monsoon" },
            { id: "winter", label: "Winter" },
          ].map((s) => (
            <Button key={s.id} size="sm" variant={season === s.id ? "default" : "outline"} onClick={() => setSeason(s.id)}>
              {s.label}
            </Button>
          ))}
        </div>
        <div className="flex-1 min-w-[220px]">
          <Input placeholder="Search places, states or keywords..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted-foreground">No hidden gems found yet. Check back soon!</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((g) => (
            <Card key={g.slug} className="overflow-hidden hover:shadow-xl transition-all duration-300 group bg-card/80 backdrop-blur border border-border/60">
              <div className="relative overflow-hidden">
                <PexelsImage
                  query={g.imageQuery || `${g.name} ${g.state} India destination`}
                  alt={g.name}
                  width={800}
                  height={450}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  perPage={1}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute top-2 left-2">
                  <Badge className="bg-background/80 text-foreground backdrop-blur px-2 py-1" variant="secondary">
                    <MapPin className="inline h-3.5 w-3.5 mr-1 opacity-80" />
                    {g.state}
                  </Badge>
                </div>
                <div className="absolute top-2 right-2">
                  <Badge className="bg-primary/90 text-primary-foreground shadow px-2 py-1">
                    <Star className="inline h-3.5 w-3.5 mr-1" />
                    Hidden Gem
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <CardTitle className="text-lg mb-2 group-hover:text-primary transition-colors">{g.name}</CardTitle>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{g.description}</p>
                <div className="text-xs text-muted-foreground mb-3">
                  <strong>Famous for:</strong> {g.whyFamous}
                </div>
              </CardContent>
              <CardFooter className="border-t pt-3 pb-4">
                <div className="flex items-center justify-between w-full">
                  <div className="flex flex-col">
                    <div className="text-lg font-bold text-primary">
                      ₹{getGemPrice(g.name)}/night
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Starting price
                    </div>
                  </div>
                  <Button asChild size="sm">
                    <Link href={`/hidden-gems/${g.slug}`}>Learn More</Link>
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
    </>
  )
}



