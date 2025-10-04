"use client"

import { useState } from "react"
import { WeatherWidget } from "./weather-widget"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin } from "lucide-react"

const popularCities = [
  "Delhi",
  "Mumbai", 
  "Bangalore",
  "Kolkata",
  "Chennai",
  "Hyderabad",
  "Pune",
  "Ahmedabad",
  "Jaipur",
  "Goa"
]

export function WeatherSelector() {
  const [selectedCity, setSelectedCity] = useState("Delhi")

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Weather Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <p className="text-sm text-muted-foreground mb-3">Select a city to view weather:</p>
            <div className="flex flex-wrap gap-2">
              {popularCities.map((city) => (
                <Button
                  key={city}
                  variant={selectedCity === city ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCity(city)}
                >
                  {city}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
      
      <WeatherWidget location={selectedCity} />
    </div>
  )
}

