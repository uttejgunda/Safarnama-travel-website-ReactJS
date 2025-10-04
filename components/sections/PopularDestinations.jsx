// Popular destinations section component
"use client"

import Image from "next/image"
import UnsplashImage from "@/components/unsplash-image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Star, ArrowRight } from "lucide-react"
import { getDestinations } from "@/lib/data"

export function PopularDestinations() {
  // Generate consistent prices and ratings based on destination name to avoid hydration mismatch
  const getDestinationPrice = (destinationName) => {
    const hash = destinationName.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0)
      return a & a
    }, 0)
    return (Math.abs(hash) % 8 + 4) * 350
  }

  const getDestinationRating = (destinationName) => {
    const hash = destinationName.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0)
      return a & a
    }, 0)
    return `4.${Math.abs(hash) % 3 + 5}`
  }
  
  const destinations = getDestinations().slice(0, 6)

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Popular Destinations</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the most loved destinations by travelers around the world
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {destinations.map((destination) => (
            <Card key={destination.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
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
                <p className="text-muted-foreground mb-4 text-sm">{destination.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-lg font-bold text-primary">
                      ₹{getDestinationPrice(destination.name)}/night
                    </span>
                    <span className="text-xs text-muted-foreground">Per person</span>
                  </div>
                  <Button asChild size="sm" variant="outline">
                    <Link href={`/destination/${destination.name.toLowerCase()}`}>
                      Explore
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/destinations">
              View All Destinations
              <ArrowRight className="h-5 w-5 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}


