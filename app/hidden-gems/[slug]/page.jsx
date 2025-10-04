import dynamicImport from "next/dynamic"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { MapPin, Landmark, Utensils, Hotel, Trees as Park, Thermometer, Wind, Droplets, ArrowLeft, ExternalLink, Star, Calendar, Users } from "lucide-react"
import { findHiddenGem, getHiddenGems } from "@/lib/hidden-gems"
import { destinations } from "@/lib/data"
import UnsplashImage from "@/components/unsplash-image"

export const dynamic = "force-dynamic"

async function getWeather(lat, lon) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,relative_humidity_2m`
    const res = await fetch(url, { cache: "no-store" })
    if (!res.ok) return null
    const data = await res.json()
    return data?.current || null
  } catch {
    return null
  }
}

function deriveRelated(gem) {
  const sameState = destinations.filter(d => (d.state || "").toLowerCase() === (gem.state || "").toLowerCase())
  // Prefer exact name match for coords
  const exact = destinations.find(d => d.name.toLowerCase() === gem.name.toLowerCase())
  let lat = 20.5937
  let lon = 78.9629
  if (exact && typeof exact.latitude === "number" && typeof exact.longitude === "number") {
    lat = exact.latitude
    lon = exact.longitude
  } else {
    const coords = sameState.filter(d => typeof d.latitude === "number" && typeof d.longitude === "number")
    if (coords.length) {
      lat = coords.reduce((s, d) => s + d.latitude, 0) / coords.length
      lon = coords.reduce((s, d) => s + d.longitude, 0) / coords.length
    }
  }

  const hotels = sameState.flatMap(d => (d.hotels || []).map(h => ({ ...h, city: d.name })))
  const historical = sameState.flatMap(d => (d.famous_for || []).map(name => ({ name, city: d.name })))
  const foods = sameState.flatMap(d => (d.food || []).map(f => ({ name: f.name, city: d.name })))

  // Parks or nature spots (heuristic: famous_for entries containing National Park / Lake / Valley / Garden)
  const parks = sameState.flatMap(d => (d.famous_for || [])
    .filter(n => /(park|lake|valley|garden|sanctuary)/i.test(n))
    .map(name => ({ name, city: d.name })))

  // Very simple crowd level heuristic
  const crowdLevel = "Low"

  return { lat, lon, hotels, historical, foods, parks, crowdLevel }
}

const PexelsImage = dynamicImport(() => import("@/components/pexels-image"), { ssr: false })

export async function generateStaticParams() {
  try {
    const gems = getHiddenGems()
    return gems.map((gem) => ({
      slug: gem.slug,
    }))
  } catch (error) {
    console.error('Error generating static params:', error)
    return []
  }
}

export function generateMetadata({ params }) {
  try {
    const gem = findHiddenGem(params.slug)
    if (!gem) {
      return {
        title: 'Hidden Gem | Safarnama',
        description: 'Discover hidden gems across India'
      }
    }
    return {
      title: `${gem.name}, ${gem.state} | Safarnama`,
      description: gem.description || `Discover ${gem.name} in ${gem.state}`,
    }
  } catch (error) {
    console.error('Error generating metadata:', error)
    return {
      title: 'Hidden Gem | Safarnama',
      description: 'Discover hidden gems across India'
    }
  }
}

export default async function HiddenGemPage({ params }) {
  try {
    const slug = params?.slug
    console.log('Hidden gem slug:', slug) // Debug log
    
    if (!slug) {
      return (
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-3xl font-bold mb-2">Invalid URL</h1>
          <p className="text-muted-foreground mb-6">No slug provided in the URL.</p>
          <Button asChild><Link href="/hidden-gems">Back to Hidden Gems</Link></Button>
        </div>
      )
    }

    const gem = findHiddenGem(slug)
    console.log('Found gem:', gem) // Debug log

    if (!gem) {
      return (
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-3xl font-bold mb-2">Hidden Gem not found</h1>
          <p className="text-muted-foreground mb-6">The page "{slug}" does not exist.</p>
          <Button asChild><Link href="/hidden-gems">Back to Hidden Gems</Link></Button>
        </div>
      )
    }

  const { lat, lon, hotels, historical, foods, parks, crowdLevel } = deriveRelated(gem)
  const weather = await getWeather(lat, lon)

  return (
    <div className="min-h-screen bg-background">
      {/* Top nav */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/hidden-gems">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Hidden Gems
            </Button>
          </Link>
          <div className="text-sm text-muted-foreground">{gem.name}, {gem.state}</div>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative h-[50vh] w-full">
        <PexelsImage
          query={gem.imageQuery || `${gem.name} ${gem.state} India destination`}
          alt={gem.name}
          width={1920}
          height={600}
          className="w-full h-full object-cover"
          perPage={1}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-8 left-8 text-white">
          <Badge className="mb-3 bg-primary/90 text-primary-foreground">
            <Star className="h-3.5 w-3.5 mr-1" />
            Hidden Gem
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">{gem.name}</h1>
          <div className="flex items-center text-lg opacity-90">
            <MapPin className="h-5 w-5 mr-2" />
            {gem.state}, India
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Overview + Weather */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>About {gem.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-3">{gem.description}</p>
              <div className="bg-muted/50 rounded-md p-3 text-sm">
                <span className="font-medium">Famous for:</span> {gem.whyFamous}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Current Weather</CardTitle>
            </CardHeader>
            <CardContent>
              {weather ? (
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Temp</div>
                    <div className="font-medium">{weather.temperature_2m}°C</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Wind</div>
                    <div className="font-medium">{weather.wind_speed_10m} km/h</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Humidity</div>
                    <div className="font-medium">{weather.relative_humidity_2m}%</div>
                  </div>
                </div>
              ) : (
                <div className="text-sm text-muted-foreground">Weather data is currently unavailable.</div>
              )}
              <div className="text-xs text-muted-foreground mt-2">Approximate for representative coordinates.</div>
            </CardContent>
          </Card>
        </div>

        {/* Image Gallery */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              `${gem.name} ${gem.state} landscape`,
              `${gem.name} ${gem.state} nature`,
              `${gem.name} ${gem.state} culture`,
              `${gem.name} ${gem.state} sunrise`,
              `${gem.name} ${gem.state} sunset`,
              `${gem.name} ${gem.state} travel`,
            ].map((q, i) => (
              <div key={q + i} className="relative overflow-hidden rounded-lg group">
                <PexelsImage
                  query={q}
                  alt={`${gem.name} view ${i + 1}`}
                  width={600}
                  height={400}
                  className="w-full h-40 md:h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  perPage={6}
                  selectIndex={i}
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>

        {/* Travel Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Card className="bg-gradient-to-br from-green-50 to-emerald-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="h-5 w-5 text-green-600" />
                Crowd Level
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-medium">
                {crowdLevel}
              </div>
              <p className="text-xs text-muted-foreground mt-2">Perfect for peaceful exploration</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-blue-50 to-cyan-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                Best Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm font-medium text-blue-800">Oct - Mar</div>
              <p className="text-xs text-muted-foreground mt-2">Pleasant weather for sightseeing</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-purple-50 to-pink-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Star className="h-5 w-5 text-purple-600" />
                Experience
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm font-medium text-purple-800">Authentic</div>
              <p className="text-xs text-muted-foreground mt-2">Untouched cultural heritage</p>
            </CardContent>
          </Card>
        </div>

        {/* Historical & Cultural */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Historical Places</h2>
          {historical.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {historical.slice(0, 6).map((h, idx) => (
                <Card key={idx} className="overflow-hidden hover:shadow-lg transition-shadow group">
                  <div className="relative overflow-hidden">
                    <PexelsImage
                      query={`${h.name} ${h.city} historical monument`}
                      alt={h.name}
                      width={600}
                      height={200}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                      perPage={1}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Landmark className="h-4 w-4 text-primary" />
                      <span className="font-medium text-sm">{h.name}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">{h.city}, {gem.state}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No historical places found.</p>
          )}
        </div>

        {/* Local Food */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Local Cuisine</h2>
          {foods.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {foods.slice(0, 8).map((f, idx) => (
                <Card key={idx} className="overflow-hidden hover:shadow-lg transition-shadow group bg-gradient-to-br from-orange-50 to-red-50">
                  <div className="relative overflow-hidden">
                    <PexelsImage
                      query={`${f.name} Indian food cuisine`}
                      alt={f.name}
                      width={400}
                      height={200}
                      className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                      perPage={1}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <CardContent className="p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Utensils className="h-3.5 w-3.5 text-orange-600" />
                      <span className="font-medium text-sm">{f.name}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">{f.city}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No local food items listed.</p>
          )}
        </div>

        {/* Hotels */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Hotels & Accommodation</h2>
          {hotels.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hotels.slice(0, 6).map((h) => (
                <Card key={h.id + h.city} className="overflow-hidden hover:shadow-lg transition-shadow group">
                  <div className="relative overflow-hidden">
                    <PexelsImage
                      query={`${h.name} hotel ${h.city} luxury accommodation`}
                      alt={h.name}
                      width={600}
                      height={200}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                      perPage={1}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-green-600 text-white text-xs px-2 py-1">
                        <Star className="h-3 w-3 mr-1" />
                        {h.type}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Hotel className="h-4 w-4 text-primary" />
                      <span className="font-medium">{h.name}</span>
                    </div>
                    <div className="text-sm text-muted-foreground mb-2">{h.city}, {gem.state}</div>
                    <div className="text-xs text-muted-foreground mb-3">
                      {h.amenities?.slice(0,2)?.join(" • ") || "Premium amenities available"}
                    </div>
                  </CardContent>
                  <CardFooter className="border-t pt-3">
                    <Button asChild size="sm" className="w-full">
                      <Link 
                        href={`https://www.booking.com/searchresults.html?ss=${encodeURIComponent(h.name + ' ' + h.city)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-3.5 w-3.5 mr-1" />
                        View More
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3].map((i) => (
                <Card key={i} className="overflow-hidden hover:shadow-lg transition-shadow group">
                  <div className="relative overflow-hidden">
                    <PexelsImage
                      query={`${gem.name} ${gem.state} hotel accommodation luxury`}
                      alt={`Hotel in ${gem.name}`}
                      width={600}
                      height={200}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                      perPage={3}
                      selectIndex={i-1}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Hotel className="h-4 w-4 text-primary" />
                      <span className="font-medium">Hotels in {gem.name}</span>
                    </div>
                    <div className="text-sm text-muted-foreground mb-2">{gem.state}, India</div>
                    <div className="text-xs text-muted-foreground mb-3">
                      Premium accommodations available
                    </div>
                  </CardContent>
                  <CardFooter className="border-t pt-3">
                    <Button asChild size="sm" className="w-full">
                      <Link 
                        href={`https://www.booking.com/searchresults.html?ss=${encodeURIComponent(gem.name + ' ' + gem.state)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-3.5 w-3.5 mr-1" />
                        View More
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Parks & Nature */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-4">Parks & Nature</h2>
          {parks.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {parks.slice(0, 9).map((p, idx) => (
                <Card key={idx} className="overflow-hidden">
                  <UnsplashImage
                    query={`${p.name} ${p.city}`}
                    alt={p.name}
                    width={600}
                    height={200}
                    className="w-full h-40 object-cover"
                  />
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Park className="h-4 w-4 text-primary" />
                      <span className="font-medium">{p.name}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">{p.city}, {gem.state}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No parks found.</p>
          )}
        </div>

        <div className="flex justify-center">
          <Button asChild variant="outline">
            <Link href="/hidden-gems">Back to Hidden Gems</Link>
          </Button>
        </div>
      </div>
    </div>
  )
  } catch (error) {
    console.error('Error in HiddenGemPage:', error)
    return (
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold mb-2">Something went wrong</h1>
        <p className="text-muted-foreground mb-6">An error occurred while loading this page.</p>
        <Button asChild><Link href="/hidden-gems">Back to Hidden Gems</Link></Button>
      </div>
    )
  }
}
