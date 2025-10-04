"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth"

export const dynamic = 'force-dynamic'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plane, Search, Heart, Clock, MapPin, Thermometer } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const { user, signOut, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login")
    }
  }, [user, loading, router])

  const handleSignOut = () => {
    signOut()
    router.push("/")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Plane className="h-8 w-8 text-primary animate-pulse mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <header className="border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Plane className="h-6 w-6 text-primary" />
            <span className="font-bold text-primary">Wander Wise</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Welcome, {user?.name}</span>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground text-lg">Ready to explore your next destination?</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
          <Link href="/search">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-primary/20 hover:border-primary/40">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Search className="h-6 w-6 text-primary" />
                  <CardTitle className="text-lg">Quick Search</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>Find your next destination quickly and easily</CardDescription>
              </CardContent>
            </Card>
          </Link>

          <Link href="/destinations">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-accent/20 hover:border-accent/40">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <MapPin className="h-6 w-6 text-accent" />
                  <CardTitle className="text-lg">Popular Destinations</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>Explore trending travel destinations in India</CardDescription>
              </CardContent>
            </Card>
          </Link>

          <Link href="/flights">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-secondary/20 hover:border-secondary/40">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Plane className="h-6 w-6 text-secondary" />
                  <CardTitle className="text-lg">Book Flights</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>Find and book the best flight deals</CardDescription>
              </CardContent>
            </Card>
          </Link>

          <Card className="border-muted/40">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <Heart className="h-6 w-6 text-red-500" />
                <CardTitle className="text-lg">My Favorites</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>View your saved destinations and places</CardDescription>
            </CardContent>
          </Card>

          <Card className="border-muted/40">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <Clock className="h-6 w-6 text-orange-500" />
                <CardTitle className="text-lg">Recent Searches</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>Continue where you left off</CardDescription>
            </CardContent>
          </Card>

          <Link href="/handicrafts">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-purple-200 hover:border-purple-400">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Thermometer className="h-6 w-6 text-purple-600" />
                  <CardTitle className="text-lg">Handicrafts</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>Discover traditional Indian handicrafts and their history</CardDescription>
              </CardContent>
            </Card>
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <div className="bg-primary/10 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-primary">50+</div>
            <div className="text-sm text-muted-foreground">Destinations</div>
          </div>
          <div className="bg-accent/10 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-accent">1000+</div>
            <div className="text-sm text-muted-foreground">Hotels</div>
          </div>
          <div className="bg-secondary/10 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-secondary">24/7</div>
            <div className="text-sm text-muted-foreground">Support</div>
          </div>
          <div className="bg-green-100 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600">100%</div>
            <div className="text-sm text-muted-foreground">Satisfaction</div>
          </div>
        </div>
      </div>
    </div>
  )
}
