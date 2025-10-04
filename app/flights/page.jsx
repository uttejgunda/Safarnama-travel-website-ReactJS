"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { BackButton } from "@/components/ui/back-button"
import { Plane, Calendar, Users, ArrowRight, ExternalLink, MapPin, Clock } from "lucide-react"

export default function FlightsPage() {
  const [fromCity, setFromCity] = useState("")
  const [toCity, setToCity] = useState("")
  const [departDate, setDepartDate] = useState("")
  const [returnDate, setReturnDate] = useState("")
  const [passengers, setPassengers] = useState("1")
  const [tripType, setTripType] = useState("return")

  const handleFlightSearch = () => {
    // Redirect to Skyscanner with search parameters
    const skyscannerUrl = new URL("https://www.skyscanner.com/transport/flights/")

    // Format cities for Skyscanner (remove spaces, make lowercase)
    const fromFormatted = fromCity.toLowerCase().replace(/\s+/g, "")
    const toFormatted = toCity.toLowerCase().replace(/\s+/g, "")

    // Build Skyscanner URL
    let searchUrl = `${skyscannerUrl}${fromFormatted}/${toFormatted}/`

    if (departDate) {
      const formattedDepartDate = departDate.replace(/-/g, "")
      searchUrl += formattedDepartDate
    }

    if (tripType === "return" && returnDate) {
      const formattedReturnDate = returnDate.replace(/-/g, "")
      searchUrl += `/${formattedReturnDate}`
    }

    searchUrl += `?adults=${passengers}&children=0&adultsv2=${passengers}&childrenv2=&infants=0&cabinclass=economy&rtn=${tripType === "return" ? "1" : "0"}&preferdirects=false&outboundaltsenabled=false&inboundaltsenabled=false`

    window.open(searchUrl, "_blank")
  }

  const popularRoutes = [
    { from: "Delhi", to: "Mumbai", price: "₹4,500", duration: "2h 15m", airline: "IndiGo" },
    { from: "Mumbai", to: "Goa", price: "₹3,200", duration: "1h 30m", airline: "SpiceJet" },
    { from: "Delhi", to: "Jaipur", price: "₹2,800", duration: "1h 20m", airline: "Air India" },
    { from: "Bangalore", to: "Chennai", price: "₹3,500", duration: "1h 10m", airline: "Vistara" },
    { from: "Delhi", to: "Manali", price: "₹8,500", duration: "1h 45m", airline: "IndiGo" },
    { from: "Mumbai", to: "Udaipur", price: "₹5,200", duration: "1h 50m", airline: "SpiceJet" },
  ]

  const airlines = [
    { name: "IndiGo", logo: "/indigo-logo.svg", rating: 4.2 },
    { name: "SpiceJet", logo: "/spicejet-logo.svg", rating: 4.0 },
    { name: "Air India", logo: "/airindia-logo.svg", rating: 3.8 },
    { name: "Vistara", logo: "/vistara-logo.svg", rating: 4.5 },
    { name: "GoAir", logo: "/goair-logo.svg", rating: 3.9 },
    { name: "AirAsia", logo: "/airasia-logo.svg", rating: 4.1 },
  ]

  return (
    <div className="min-h-screen bg-background">

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <BackButton />
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4 flex items-center justify-center gap-3">
            <Plane className="h-10 w-10 text-primary" />
            Book Your Flight
          </h1>
          <p className="text-lg text-muted-foreground">
            Find and book the best flights with our Skyscanner integration
          </p>
        </div>

        {/* Flight Search Form */}
        <Card className="mb-8 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plane className="h-6 w-6 text-primary" />
              Search Flights
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Trip Type */}
            <div className="flex gap-4">
              <Button
                variant={tripType === "oneway" ? "default" : "outline"}
                onClick={() => setTripType("oneway")}
                size="sm"
              >
                One Way
              </Button>
              <Button
                variant={tripType === "return" ? "default" : "outline"}
                onClick={() => setTripType("return")}
                size="sm"
              >
                Round Trip
              </Button>
            </div>

            {/* Search Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="from">From</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    id="from"
                    placeholder="Delhi"
                    value={fromCity}
                    onChange={(e) => setFromCity(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="to">To</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    id="to"
                    placeholder="Mumbai"
                    value={toCity}
                    onChange={(e) => setToCity(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="depart">Departure</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    id="depart"
                    type="date"
                    value={departDate}
                    onChange={(e) => setDepartDate(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {tripType === "return" && (
                <div className="space-y-2">
                  <Label htmlFor="return">Return</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      id="return"
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="passengers">Passengers</Label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    id="passengers"
                    type="number"
                    min="1"
                    max="9"
                    value={passengers}
                    onChange={(e) => setPassengers(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>

            <Button onClick={handleFlightSearch} size="lg" className="w-full md:w-auto" disabled={!fromCity || !toCity}>
              <ExternalLink className="h-5 w-5 mr-2" />
              Search on Skyscanner
            </Button>
          </CardContent>
        </Card>

        {/* Popular Routes */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Popular Routes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularRoutes.map((route, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-medium">{route.from}</div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      <div className="text-sm font-medium">{route.to}</div>
                    </div>
                    <Badge variant="secondary">{route.airline}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {route.duration}
                      </div>
                    </div>
                    <div className="text-lg font-bold text-primary">{route.price}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Airlines */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Popular Airlines</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {airlines.map((airline, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <Image
                    src={airline.logo || "/placeholder.svg"}
                    alt={airline.name}
                    width={48}
                    height={48}
                    className="w-12 h-12 mx-auto mb-2 rounded"
                  />
                  <div className="font-medium text-sm">{airline.name}</div>
                  <div className="text-xs text-muted-foreground flex items-center justify-center gap-1 mt-1">
                    <span>★</span>
                    <span>{airline.rating}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Info Card */}
        <Card className="mt-8 bg-primary/5 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <ExternalLink className="h-6 w-6 text-primary mt-1" />
              <div>
                <h3 className="font-semibold mb-2">Powered by Skyscanner</h3>
                <p className="text-sm text-muted-foreground">
                  We partner with Skyscanner to provide you with the best flight deals and options. When you click
                  &quot;Search on Skyscanner&quot;, you&apos;ll be redirected to their platform to complete your booking.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
