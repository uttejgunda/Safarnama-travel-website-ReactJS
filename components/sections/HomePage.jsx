// Complete home page component
"use client"

import React, { useState } from "react"
import UnsplashImage from "@/components/unsplash-image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Search, MapPin, Train, Mountain, Palette, Gem, Brain } from "lucide-react"
import { PopularDestinations } from "./PopularDestinations"
import { STATS, APP_CONFIG } from "@/lib/constants"
import Link from "next/link"

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`
    }
  }

  return (
    <>
      {/* Hidden Gems circular button under navbar, left side */}
      <div className="fixed top-20 left-4 z-40">
        <Link href="/hidden-gems" className="group inline-flex items-center">
          <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg transition-all duration-200 group-hover:w-40 overflow-hidden">
            <div className="flex items-center gap-2 px-3">
              <Gem className="h-5 w-5 flex-shrink-0" />
              <span className="whitespace-nowrap hidden group-hover:inline text-sm font-medium">Hidden Gems</span>
            </div>
          </div>
        </Link>
      </div>

      {/* Travel Quiz floating button under navbar, right side */}
      <div className="fixed top-20 right-4 z-40">
        <a href="/travel-quiz.html" target="_blank" className="group inline-flex items-center">
          <div className="h-12 w-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white flex items-center justify-center shadow-lg transition-all duration-200 group-hover:w-36 overflow-hidden animate-pulse">
            <div className="flex items-center gap-2 px-3">
              <Brain className="h-5 w-5 flex-shrink-0" />
              <span className="whitespace-nowrap hidden group-hover:inline text-sm font-medium">Travel Quiz</span>
            </div>
          </div>
        </a>
      </div>
      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <UnsplashImage
            query="travel mountains lake"
            alt="Beautiful travel destination"
            width={1920}
            height={1080}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white text-balance">
                Explore the World with <span className="text-cyan-400 drop-shadow-lg">{APP_CONFIG.name}</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 text-pretty max-w-2xl mx-auto drop-shadow-md">
                Discover amazing destinations, book flights &amp; trains, experience adventures, and explore local handicrafts
              </p>
            </div>

            <Card className="p-6 bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                    <Input
                      type="text"
                      placeholder="Where do you want to go?"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 h-12 text-lg"
                    />
                  </div>
                  <Button type="submit" size="lg" className="h-12 px-8 text-lg">
                    <Search className="h-5 w-5 mr-2" />
                    Search
                  </Button>
                </div>
              </form>
            </Card>

            <div className="flex flex-wrap justify-center gap-4">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
              >
                <a href="https://www.irctc.co.in/" target="_blank" rel="noopener noreferrer">
                  <Train className="h-5 w-5 mr-2" />
                  Book Trains
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
              >
                <a href="/adventure">
                  <Mountain className="h-5 w-5 mr-2" />
                  Adventures
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
              >
                <a href="/handicrafts">
                  <Palette className="h-5 w-5 mr-2" />
                  Handicrafts
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-500 backdrop-blur-sm border-cyan-300/50 text-white hover:from-cyan-600 hover:to-blue-600 shadow-lg"
              >
                <a href="/travel-quiz.html" target="_blank">
                  <Brain className="h-5 w-5 mr-2" />
                  Travel Quiz
                </a>
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {STATS.map((stat, index) => (
                <div key={index} className="text-center text-white">
                  <div className="text-2xl md:text-3xl font-bold drop-shadow-md">{stat.value}</div>
                  <div className="text-sm md:text-base text-white/80 drop-shadow-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* Popular Destinations Section */}
      <PopularDestinations />
    </>
  )
}


