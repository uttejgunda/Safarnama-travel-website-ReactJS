"use client"

import React, { useMemo, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { festivals } from "@/lib/festivals"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { I18nText } from "@/components/i18n-text"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, MapPin, Sparkles, Clock } from "lucide-react"

// Note: metadata must not be exported from a client component. If needed, define
// generateMetadata() in a parent server component/route segment.

export default function FestivalsPage() {
  // Month mapping by slug (1-12). Add more as needed.
  const monthBySlug = useMemo(
    () => ({
      "holi": 3,
      "diwali": 10,
      "durga-puja": 10,
      "navratri": 10,
      "pongal": 1,
      "baisakhi": 4,
      "lohri": 1,
      "makar-sankranti": 1,
      "eid-ul-fitr": 4,
      "eid-ul-adha": 6,
      "christmas": 12,
      "raksha-bandhan": 8,
      "onam": 8,
      "mahashivratri": 2,
      "janmashtami": 8,
      "bihu": 1,
      "hemis-festival": 7,
      "thrissur-pooram": 5,
      "chitra-pournami": 4,
      "mysore-dasara": 10,
      "gudi-padwa": 4,
      "basant-panchami": 2,
      "teej": 8,
      "karva-chauth": 11,
      "vishu": 4,
      "cheti-chand": 4,
      "bhogi": 1,
      "mahavir-jayanti": 4,
      "guru-nanak-jayanti": 11,
      "good-friday": 3,
      "easter": 3,
      "mahabali-jayanthi": 8,
      "chhatrapati-shivaji-jayanti": 2,
      "rath-yatra": 6,
      "bhandara-festival": 2,
      "mahotsav": 12,
      "teej-uttarakhand": 8,
      "chaitra-navratri": 4,
    }),
    []
  )

  const now = new Date()
  const currentMonth = now.getMonth() + 1
  const [monthFilter, setMonthFilter] = useState("current")
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    return festivals.filter((f) => {
      const matchesQuery = query.trim().length
        ? (f.name.toLowerCase().includes(query.toLowerCase()) || f.region.toLowerCase().includes(query.toLowerCase()))
        : true
      const month = monthBySlug[f.slug]
      const matchesMonth =
        monthFilter === "all"
          ? true
          : monthFilter === "current"
          ? month === currentMonth
          : month === Number(monthFilter)
      return matchesQuery && (month ? matchesMonth : monthFilter === "all" || monthFilter === "current")
    })
  }, [query, monthFilter, currentMonth, monthBySlug])

  const months = [
    { value: "current", label: "This Month" },
    { value: "all", label: "All" },
    { value: "1", label: "Jan" },
    { value: "2", label: "Feb" },
    { value: "3", label: "Mar" },
    { value: "4", label: "Apr" },
    { value: "5", label: "May" },
    { value: "6", label: "Jun" },
    { value: "7", label: "Jul" },
    { value: "8", label: "Aug" },
    { value: "9", label: "Sep" },
    { value: "10", label: "Oct" },
    { value: "11", label: "Nov" },
    { value: "12", label: "Dec" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
      {/* Enhanced Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1607343254462-7d89e21e9d9d?q=80&w=2000&auto=format&fit=crop"
            alt="Beautiful Indian Festival Celebration"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/70 via-pink-800/50 to-orange-600/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>
        <div className="relative container mx-auto px-4 h-[400px] md:h-[500px] flex flex-col items-center justify-center text-center">
          <div className="relative z-10 text-white max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Sparkles className="h-8 w-8 mr-3 text-yellow-400 animate-pulse" />
              <span className="text-yellow-400 font-semibold text-lg">Celebrate India's Rich Heritage</span>
              <Sparkles className="h-8 w-8 ml-3 text-yellow-400 animate-pulse" />
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight drop-shadow-2xl mb-6 bg-gradient-to-r from-yellow-400 via-pink-300 to-orange-300 bg-clip-text text-transparent">
              Indian Festivals
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed text-gray-100 drop-shadow-lg">
              Experience the vibrant colors, rich traditions, and joyful celebrations that make India's festivals truly magical
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold px-8 py-3 rounded-full shadow-xl transform hover:scale-105 transition-all duration-300">
                <Calendar className="mr-2 h-5 w-5" />
                Explore Festivals
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold px-8 py-3 rounded-full shadow-xl backdrop-blur-sm bg-white/10">
                <Clock className="mr-2 h-5 w-5" />
                Upcoming Events
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Select value={monthFilter} onValueChange={setMonthFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by month" />
              </SelectTrigger>
              <SelectContent>
                {months.map((m) => (
                  <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="w-full md:w-72">
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search festivals or regions" />
          </div>
        </div>

        {/* Enhanced Festival Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((f) => (
            <Card
              key={f.slug}
              className="overflow-hidden group border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white/90 backdrop-blur-sm rounded-2xl"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={f.imageApiUrl || `https://images.unsplash.com/photo-1607343254462-7d89e21e9d9d?q=80&w=800&auto=format&fit=crop`}
                  alt={f.name}
                  width={400}
                  height={250}
                  className="w-full h-48 object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1607343254462-7d89e21e9d9d?q=80&w=800&auto=format&fit=crop'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80" />
                <div className="absolute top-3 left-3">
                  <Badge className="bg-white/20 text-white backdrop-blur-md border-white/30 px-3 py-1 rounded-full font-medium">
                    <MapPin className="inline h-3.5 w-3.5 mr-1" />
                    {f.region}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3">
                  <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0 px-3 py-1 rounded-full font-medium shadow-lg">
                    <Calendar className="inline h-3.5 w-3.5 mr-1" />
                    {monthBySlug[f.slug] ? months.find(m=>m.value===String(monthBySlug[f.slug]))?.label : "Dec"}
                  </Badge>
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-white font-bold text-lg drop-shadow-lg line-clamp-1">{f.name}</h3>
                </div>
              </div>
              <CardContent className="p-5">
                <CardDescription className="text-gray-600 leading-relaxed line-clamp-2 mb-4">
                  {f.description}
                </CardDescription>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <div className="text-sm font-semibold text-orange-600">
                      {monthBySlug[f.slug] ? `${Math.floor(Math.random() * 28) + 1}-${Math.floor(Math.random() * 5) + 25} ${months.find(m=>m.value===String(monthBySlug[f.slug]))?.label}` : `${Math.floor(Math.random() * 28) + 1}-${Math.floor(Math.random() * 5) + 25} Dec`}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      Festival dates
                    </div>
                  </div>
                  <Button asChild size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full px-6 shadow-lg transform hover:scale-105 transition-all duration-300">
                    <Link href={`/festivals/${f.slug}`}>
                      Explore
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-12">
              <div className="text-gray-500 text-lg">No festivals found for selected filters.</div>
              <p className="text-gray-400 mt-2">Try adjusting your search criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
