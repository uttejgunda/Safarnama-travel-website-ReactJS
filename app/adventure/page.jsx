"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import dynamic from "next/dynamic"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { adventureImageQuery, adventureWikiUrl, getAdventures } from "@/lib/adventures"
import { MapPin, ExternalLink } from "lucide-react"

export default function AdventurePage() {
  const PexelsImage = dynamic(() => import("@/components/pexels-image"), { ssr: false })
  const [query, setQuery] = useState("")
  const adventures = useMemo(() => getAdventures(), [])
  
  // Generate consistent prices based on adventure name to avoid hydration mismatch
  const getAdventurePrice = (adventureName) => {
    const hash = adventureName.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0)
      return a & a
    }, 0)
    return (Math.abs(hash) % 8 + 2) * 500
  }
  
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return adventures
    return adventures.filter((a) => `${a.name} ${a.description}`.toLowerCase().includes(q))
  }, [adventures, query])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[46vh] w-full">
        <PexelsImage
          query="adventure travel India mountains river"
          alt="Adventure"
          width={1920}
          height={800}
          className="w-full h-full object-cover object-center"
          perPage={1}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4 text-white">
            <h1 className="text-4xl md:text-5xl font-bold">Find Your Next Adventure</h1>
            <p className="mt-2 max-w-2xl text-white/90">From rafting to trekking, discover thrilling experiences across India.</p>
            <div className="mt-5 max-w-xl">
              <Input
                placeholder="Search adventures, places or activities..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-12 bg-white/90"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Adventures</h2>
          <Badge variant="secondary">{filtered.length} results</Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((a) => (
            <Card key={a.name} className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
              <div className="relative overflow-hidden">
                <PexelsImage
                  query={adventureImageQuery(a)}
                  alt={a.name}
                  width={800}
                  height={450}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  perPage={1}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent" />
                <div className="absolute top-2 right-2">
                  <Badge className="bg-primary/90 text-primary-foreground shadow px-2 py-1">
                    Adventure
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <CardTitle className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{a.name}</CardTitle>
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="text-sm text-muted-foreground">&quot;{a.location || "India"}&quot;</span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{a.description}</p>
              </CardContent>
              <CardFooter className="flex items-center justify-between border-t pt-3">
                <div className="flex flex-col">
                  <div className="text-lg font-bold text-primary">
                    ₹{getAdventurePrice(a.name)}/person
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {a.difficulty ? `${a.difficulty} level` : "Moderate level"}
                  </div>
                </div>
                <Button asChild size="sm">
                  <Link href={adventureWikiUrl(a)} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-1" />
                    Explore
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}


