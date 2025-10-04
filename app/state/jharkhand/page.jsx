"use client"

import { useState } from "react"
import UnsplashImage from "@/components/unsplash-image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { 
  MapPin, 
  Thermometer, 
  Wind, 
  Droplets, 
  Landmark, 
  Mountain, 
  Utensils, 
  TreePine,
  Calendar,
  Users,
  Camera,
  Waves
} from "lucide-react"
import { jharkhandData } from "@/lib/jharkhand-data"

export const dynamic = "force-dynamic"

async function getWeather() {
  try {
    // Ranchi coordinates
    const lat = 23.3441;
    const lon = 85.3096;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,relative_humidity_2m,weather_code&timezone=Asia/Kolkata`;
    
    console.log('Fetching weather from:', url);
    const res = await fetch(url, { 
      cache: "no-store",
      headers: {
        'User-Agent': 'Safarnama-Travel-App'
      }
    })
    
    if (!res.ok) {
      console.error('Weather API error:', res.status, res.statusText);
      return null;
    }
    
    const data = await res.json()
    console.log('Weather data received:', data);
    return data?.current || null
  } catch (error) {
    console.error('Weather fetch error:', error);
    return null
  }
}

function CategoryCard({ title, items, icon: Icon, renderItem }) {
  const [showAll, setShowAll] = useState(false)
  const displayItems = showAll ? items : items.slice(0, 6)
  
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Icon className="h-5 w-5 text-primary" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayItems.map((item, idx) => renderItem(item, idx))}
        </div>
        {items.length > 6 && (
          <div className="mt-4 text-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAll(!showAll)}
              className="text-sm hover:bg-primary hover:text-white transition-colors"
            >
              {showAll ? (
                <>
                  Show Less 📤
                </>
              ) : (
                <>
                  Show {items.length - 6} More Places 🔍
                </>
              )}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function PlaceCard({ place, showCategory = true }) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-32">
        <UnsplashImage
          query={place.imageQuery}
          alt={place.name}
          width={400}
          height={200}
          className="w-full h-full object-cover"
        />
        {showCategory && place.category && (
          <Badge className="absolute top-2 right-2 bg-primary/90 text-white">
            {place.category}
          </Badge>
        )}
      </div>
      <CardContent className="p-3">
        <h4 className="font-semibold text-sm mb-1">{place.name}</h4>
        <div className="flex items-center gap-1 mb-2">
          <MapPin className="h-3 w-3 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">{place.location}</span>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2">
          {place.description}
        </p>
        {place.activities && (
          <div className="flex flex-wrap gap-1 mt-2">
            {place.activities.slice(0, 2).map((activity, idx) => (
              <Badge key={idx} variant="outline" className="text-xs">
                {activity}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function FoodCard({ food }) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-32">
        <UnsplashImage
          query={food.imageQuery}
          alt={food.name}
          width={400}
          height={200}
          className="w-full h-full object-cover"
        />
        <Badge className="absolute top-2 right-2 bg-orange-500/90 text-white">
          {food.type}
        </Badge>
      </div>
      <CardContent className="p-3">
        <h4 className="font-semibold text-sm mb-1">{food.name}</h4>
        <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
          {food.description}
        </p>
        <div className="text-xs text-primary font-medium">
          Best for: {food.occasion}
        </div>
      </CardContent>
    </Card>
  )
}

function FoodSection() {
  const [showAllFood, setShowAllFood] = useState(false)
  const displayFood = showAllFood ? jharkhandData.cuisine : jharkhandData.cuisine.slice(0, 6)
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Utensils className="h-5 w-5 text-primary" />
          Authentic Jharkhand Cuisine
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayFood.map((food, idx) => (
            <FoodCard key={idx} food={food} />
          ))}
        </div>
        {jharkhandData.cuisine.length > 6 && (
          <div className="mt-4 text-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAllFood(!showAllFood)}
              className="text-sm hover:bg-primary hover:text-white transition-colors"
            >
              {showAllFood ? (
                <>
                  Show Less 📤
                </>
              ) : (
                <>
                  Show {jharkhandData.cuisine.length - 6} More Dishes 🍛
                </>
              )}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default async function JharkhandPage() {
  const weather = await getWeather()

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-[50vh] w-full">
        <UnsplashImage
          query="Jharkhand waterfalls forests"
          alt="Jharkhand"
          width={1920}
          height={600}
          className="w-full h-full object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4 text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Jharkhand</h1>
            <p className="text-xl md:text-2xl text-white/90 mb-2">
              Land of Forests, Waterfalls & Tribal Culture
            </p>
            <p className="text-white/80 max-w-2xl">
              Discover the natural beauty of Jharkhand with its magnificent waterfalls, 
              sacred temples, rich tribal heritage, and authentic cuisine.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        {/* Quick Info & Weather */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-10">
          <Card className="lg:col-span-3">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-4">About Jharkhand</h2>
              <p className="text-muted-foreground mb-4">
                Jharkhand, meaning "Land of Forests," is a state rich in natural beauty, 
                mineral resources, and tribal culture. From the sacred Baidyanath Temple 
                to the stunning Hundru Falls, Jharkhand offers diverse experiences for travelers.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">{jharkhandData.temples.length}</div>
                  <div className="text-sm text-muted-foreground">Sacred Temples</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">{jharkhandData.touristPlaces.length}</div>
                  <div className="text-sm text-muted-foreground">Tourist Places</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">{jharkhandData.cuisine.length}</div>
                  <div className="text-sm text-muted-foreground">Local Dishes</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">{jharkhandData.culture.tribes.length}</div>
                  <div className="text-sm text-muted-foreground">Tribal Groups</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Weather Card */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4">Current Weather</h3>
              {weather ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-3">
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Thermometer className="h-5 w-5 text-orange-500" />
                        <span className="text-sm font-medium">Temperature</span>
                      </div>
                      <span className="text-lg font-bold text-primary">{Math.round(weather.temperature_2m)}°C</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Wind className="h-5 w-5 text-blue-500" />
                        <span className="text-sm font-medium">Wind Speed</span>
                      </div>
                      <span className="text-lg font-bold text-primary">{Math.round(weather.wind_speed_10m)} km/h</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Droplets className="h-5 w-5 text-cyan-500" />
                        <span className="text-sm font-medium">Humidity</span>
                      </div>
                      <span className="text-lg font-bold text-primary">{Math.round(weather.relative_humidity_2m)}%</span>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground text-center">
                    📍 Live weather for Ranchi, Jharkhand
                  </div>
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-muted-foreground mb-2">⚠️ Weather data temporarily unavailable</p>
                  <p className="text-xs text-muted-foreground">Please check back in a few minutes</p>
                </div>
              )}
              <div className="mt-4 p-3 bg-muted rounded-lg">
                <div className="text-sm font-medium">Best Time to Visit</div>
                <div className="text-sm text-muted-foreground">
                  {jharkhandData.travelInfo.bestTimeToVisit}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sacred Temples */}
        <div className="mb-10">
          <CategoryCard
            title="Sacred Temples & Religious Sites"
            items={jharkhandData.temples}
            icon={Landmark}
            renderItem={(temple, idx) => (
              <PlaceCard key={idx} place={temple} />
            )}
          />
        </div>

        {/* Natural Attractions */}
        <div className="mb-10">
          <CategoryCard
            title="Natural Attractions & Tourist Places"
            items={jharkhandData.touristPlaces}
            icon={Mountain}
            renderItem={(place, idx) => (
              <PlaceCard key={idx} place={place} />
            )}
          />
        </div>

        {/* Local Cuisine */}
        <div className="mb-10">
          <FoodSection />
        </div>

        {/* Cultural Heritage */}
        <div className="mb-10">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Users className="h-5 w-5 text-primary" />
                Rich Cultural Heritage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Tribal Communities</h4>
                  <div className="flex flex-wrap gap-2">
                    {jharkhandData.culture.tribes.map((tribe, idx) => (
                      <Badge key={idx} variant="outline">{tribe}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Major Festivals</h4>
                  <div className="space-y-2">
                    {jharkhandData.culture.festivals.map((festival, idx) => (
                      <div key={idx} className="text-sm">
                        <div className="font-medium">{festival.name}</div>
                        <div className="text-muted-foreground text-xs">
                          {festival.description} • {festival.time}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Traditional Handicrafts</h4>
                  <div className="flex flex-wrap gap-2">
                    {jharkhandData.culture.handicrafts.map((craft, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {craft}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Travel Information */}
        <div className="mb-10">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <MapPin className="h-5 w-5 text-primary" />
                Travel Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">How to Reach</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-medium">✈️ Airports:</span>
                      <div className="text-muted-foreground ml-4">
                        {jharkhandData.travelInfo.connectivity.airports.join(", ")}
                      </div>
                    </div>
                    <div>
                      <span className="font-medium">🚂 Railways:</span>
                      <div className="text-muted-foreground ml-4">
                        {jharkhandData.travelInfo.connectivity.railways.join(", ")}
                      </div>
                    </div>
                    <div>
                      <span className="font-medium">🛣️ Highways:</span>
                      <div className="text-muted-foreground ml-4">
                        {jharkhandData.travelInfo.connectivity.highways.join(", ")}
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Major Cities</h4>
                  <div className="flex flex-wrap gap-2">
                    {jharkhandData.travelInfo.majorCities.map((city, idx) => (
                      <Badge key={idx} variant="outline" className="text-sm">
                        {city}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-4 p-3 bg-muted rounded-lg">
                    <div className="text-sm font-medium">Climate</div>
                    <div className="text-sm text-muted-foreground">
                      {jharkhandData.travelInfo.climate}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Navigation */}
        <div className="flex justify-center">
          <Button asChild variant="outline">
            <Link href="/destinations">Back to Destinations</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
