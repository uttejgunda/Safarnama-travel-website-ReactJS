"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import UnsplashImage from "@/components/unsplash-image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BackButton } from "@/components/ui/back-button"
import { Search, MapPin, Star, ArrowRight } from "lucide-react"
import Link from "next/link"
import { getDestinations, searchDestinations } from "@/lib/data"
import { STATES_UT } from "@/lib/states"
import { slugify } from "@/lib/utils"

export default function DestinationsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [destinations, setDestinations] = useState([])
  const [filteredDestinations, setFilteredDestinations] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("all")

  // Generate consistent prices and ratings based on destination name to avoid hydration mismatch
  const getDestinationPrice = (destinationName) => {
    const hash = destinationName.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0)
      return a & a
    }, 0)
    return (Math.abs(hash) % 10 + 3) * 400
  }

  const getDestinationRating = (destinationName) => {
    const hash = destinationName.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0)
      return a & a
    }, 0)
    return `4.${Math.abs(hash) % 3 + 5}`
  }

  useEffect(() => {
    const fetchDestinations = async () => {
      setLoading(true)
      const data = getDestinations()
      setDestinations(data)
      setFilteredDestinations(data)
      setLoading(false)
    }

    fetchDestinations()
  }, [])

  useEffect(() => {
    let filtered = destinations

    if (filter === "popular") {
      filtered = filtered.filter((dest) => dest.is_popular)
    }

    if (searchQuery.trim()) {
      filtered = searchDestinations(searchQuery).filter((dest) => filter === "all" || dest.is_popular)
    }

    setFilteredDestinations(filtered)
  }, [searchQuery, filter, destinations])

  return (
    <div className="min-h-screen bg-background">

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <BackButton />
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">All Destinations</h1>
          <p className="text-lg text-muted-foreground">Explore amazing destinations around India</p>
        </div>


        {/* Search and Filter */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  placeholder="Search destinations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Button variant={filter === "all" ? "default" : "outline"} onClick={() => setFilter("all")} size="sm">
                  All
                </Button>
                <Button
                  variant={filter === "popular" ? "default" : "outline"}
                  onClick={() => setFilter("popular")}
                  size="sm"
                >
                  Popular
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <div className="w-full h-48 bg-muted animate-pulse" />
                <CardContent className="p-6">
                  <div className="h-4 bg-muted rounded animate-pulse mb-2" />
                  <div className="h-6 bg-muted rounded animate-pulse mb-2" />
                  <div className="h-4 bg-muted rounded animate-pulse" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredDestinations.length > 0 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">
                {filteredDestinations.length} destination{filteredDestinations.length !== 1 ? "s" : ""} found
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDestinations.map((destination) => (
                <Card
                  key={destination.id}
                  className="group overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative overflow-hidden">
                    {destination.image_url ? (
                      <Image
                        src={destination.image_url}
                        alt={destination.name}
                        width={400}
                        height={192}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <UnsplashImage
                        query={destination.name}
                        alt={destination.name}
                        width={800}
                        height={192}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    )}
                    {destination.is_popular && (
                      <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium">
                        Popular
                      </div>
                    )}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{getDestinationRating(destination.name)}</span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{destination.country}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{destination.name}</h3>
                    <p className="text-muted-foreground mb-4 text-sm line-clamp-2">{destination.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex flex-col">
                        <span className="text-lg font-bold text-primary">
                          ₹{getDestinationPrice(destination.name)}/night
                        </span>
                        <span className="text-xs text-muted-foreground">Per person</span>
                      </div>
                    </div>
                    <Button asChild className="w-full">
                      <Link href={`/destination/${destination.name.toLowerCase()}`}>
                        Explore {destination.name}
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No destinations found</h3>
            <p className="text-muted-foreground mb-4">Try searching for a different destination</p>
            <Button
              onClick={() => {
                setSearchQuery("")
                setFilter("all")
              }}
            >
              Clear Search
            </Button>
          </div>
        )}

        {/* States & Union Territories Section */}
        <div className="mt-14">
          <h2 className="text-3xl font-bold text-foreground mb-2">States & Union Territories</h2>
          <p className="text-muted-foreground mb-6">Explore India state-by-state with quick highlights</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STATES_UT.map((state) => (
              <Card key={state.name} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="relative overflow-hidden">
                  <UnsplashImage
                    query={state.name}
                    alt={state.name}
                    width={800}
                    height={192}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    disableRandomFallback
                    fallbackSrc="/beautiful-travel-destination-mountains-and-lake.jpg"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-sm text-muted-foreground">India</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{state.name}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-4">{state.feature}</p>
                  <Button asChild className="w-full">
                    <Link href={`/state/${slugify(state.name)}`}>
                      Explore {state.name}
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
