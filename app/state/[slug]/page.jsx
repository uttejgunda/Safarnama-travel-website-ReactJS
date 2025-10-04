import UnsplashImage from "@/components/unsplash-image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { MapPin, Thermometer, Wind, Droplets, Landmark } from "lucide-react"
import { STATES_UT } from "@/lib/states"
import { destinations } from "@/lib/data"
import { slugify } from "@/lib/utils"

export const dynamic = "force-dynamic"

async function getWeather(lat, lon) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,relative_humidity_2m,weather_code`;
    const res = await fetch(url, { cache: "no-store" })
    if (!res.ok) return null
    const data = await res.json()
    return data?.current || null
  } catch {
    return null
  }
}

function aggregateForState(stateName) {
  const list = destinations.filter(d => (d.state || "").toLowerCase() === stateName.toLowerCase())
  // Coordinates: average of available destinations, fallback to India center
  let lat = 20.5937
  let lon = 78.9629
  const coords = list.filter(d => typeof d.latitude === "number" && typeof d.longitude === "number")
  if (coords.length) {
    lat = coords.reduce((s, d) => s + d.latitude, 0) / coords.length
    lon = coords.reduce((s, d) => s + d.longitude, 0) / coords.length
  }
  // Hotels: flatten with source city info
  const hotels = list.flatMap(d => (d.hotels || []).map(h => ({ ...h, city: d.name })))
  // Historical places: from famous_for entries
  const historical = list.flatMap(d => (d.famous_for || []).map(name => ({ name, city: d.name })))
  return { list, lat, lon, hotels, historical }
}

export default async function StatePage({ params }) {
  const slug = params?.slug
  const stateEntry = STATES_UT.find(s => slugify(s.name) === slug)
  if (!stateEntry) {
    return (
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold mb-2">State not found</h1>
        <p className="text-muted-foreground mb-6">The state you are looking for does not exist.</p>
        <Button asChild><Link href="/destinations">Back to Destinations</Link></Button>
      </div>
    )
  }

  const { list, lat, lon, hotels, historical } = aggregateForState(stateEntry.name)
  const weather = await getWeather(lat, lon)

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative h-[40vh] w-full">
        <UnsplashImage
          query={stateEntry.name}
          alt={stateEntry.name}
          width={1920}
          height={600}
          className="w-full h-full object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4 text-white">
            <h1 className="text-4xl md:text-5xl font-bold">{stateEntry.name}</h1>
            <p className="text-white/90 mt-2 max-w-2xl">{stateEntry.feature}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        {/* Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <Card className="lg:col-span-2">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-4">About {stateEntry.name}</h2>
              <p className="text-muted-foreground">
                Discover popular cities and highlights from {stateEntry.name}. We aggregate places, hotels, and cultural
                sites from our destinations database to help you plan your trip.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {list.map(d => (
                  <span key={d.id} className="inline-flex items-center px-3 py-1 rounded-full bg-muted text-sm">
                    <MapPin className="h-3.5 w-3.5 mr-1" /> {d.name}
                  </span>
                ))}
                {list.length === 0 && (
                  <span className="text-sm text-muted-foreground">No cities added yet for this state</span>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Weather */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4">Current Weather</h3>
              {weather ? (
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex items-center gap-2">
                    <Thermometer className="h-5 w-5 text-primary" />
                    <div>
                      <div className="text-sm text-muted-foreground">Temp</div>
                      <div className="font-medium">{weather.temperature_2m}°C</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wind className="h-5 w-5 text-primary" />
                    <div>
                      <div className="text-sm text-muted-foreground">Wind</div>
                      <div className="font-medium">{weather.wind_speed_10m} km/h</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplets className="h-5 w-5 text-primary" />
                    <div>
                      <div className="text-sm text-muted-foreground">Humidity</div>
                      <div className="font-medium">{weather.relative_humidity_2m}%</div>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-muted-foreground">Weather data is currently unavailable.</p>
              )}
              <p className="text-xs text-muted-foreground mt-3">Approximate for representative coordinates in this state.</p>
            </CardContent>
          </Card>
        </div>

        {/* Historical places */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Historical & Cultural Highlights</h2>
          {historical.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {historical.slice(0, 9).map((h, idx) => (
                <Card key={idx} className="overflow-hidden">
                  <div className="relative">
                    <UnsplashImage
                      query={`${h.name} ${h.city}`}
                      alt={h.name}
                      width={600}
                      height={200}
                      className="w-full h-40 object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Landmark className="h-4 w-4 text-primary" />
                      <h3 className="font-medium">{h.name}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground">{h.city}, {stateEntry.name}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No historical places listed yet.</p>
          )}
        </div>

        {/* Hotels */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-4">Hotels</h2>
          {hotels.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hotels.slice(0, 9).map(h => (
                <Card key={h.id + h.city} className="overflow-hidden">
                  <div className="relative">
                    <UnsplashImage
                      query={`${h.name} hotel ${h.city}`}
                      alt={h.name}
                      width={600}
                      height={200}
                      className="w-full h-40 object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-1">{h.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{h.type} • {h.city}</p>
                    <div className="text-xs text-muted-foreground">{h.amenities?.slice(0,3)?.join(" • ")}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No hotels listed yet.</p>
          )}
        </div>

        <div className="flex justify-center">
          <Button asChild variant="outline">
            <Link href="/destinations">Back to Destinations</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
