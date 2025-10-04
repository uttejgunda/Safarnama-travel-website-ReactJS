import { notFound } from "next/navigation"
import Image from "next/image"
import UnsplashImage from "@/components/unsplash-image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { BackButton } from "@/components/ui/back-button"
import {
  MapPin,
  Star,
  Plane,
  Hotel,
  Utensils,
  Camera,
  ArrowRight,
  ExternalLink,
} from "lucide-react"
import Link from "next/link"
import { getDestinationByName } from "@/lib/data"
import { WeatherWidget } from "@/components/weather-widget"

export default function DestinationPage({ params }) {
  const slug = params?.slug

  const destination = getDestinationByName((slug || "").replace("-", " "))

  if (!destination) {
    notFound()
  }

  const hotels = [
    { name: "Royal Palace Hotel", rating: 4.8, price: "₹3,500", image: "/luxury-hotel-exterior.png", amenities: ["WiFi", "Pool", "Spa", "Restaurant"] },
    { name: "Heritage Grand", rating: 4.6, price: "₹2,800", image: "/placeholder-26ik1.png", amenities: ["WiFi", "Restaurant", "Garden", "AC"] },
    { name: "Luxury Resort", rating: 4.9, price: "₹5,200", image: "/luxury-resort.png", amenities: ["WiFi", "Pool", "Spa", "Gym", "Restaurant"] },
  ]

  const historicalPlaces = [
    { name: "City Palace", description: "Magnificent royal residence with stunning architecture and rich history", image: "/placeholder-pmbe5.png", timings: "9:00 AM - 5:00 PM", entryFee: "₹300" },
    { name: "Amber Fort", description: "Historic hilltop fortress offering panoramic views", image: "/placeholder-35xmt.png", timings: "8:00 AM - 6:00 PM", entryFee: "₹500" },
    { name: "Hawa Mahal", description: "Palace of Winds with unique honeycomb architecture", image: "/placeholder-l95we.png", timings: "9:00 AM - 4:30 PM", entryFee: "₹200" },
  ]

  const famousFood = [
    { name: "Dal Baati Churma", description: "Traditional Rajasthani dish with lentils, wheat balls, and sweet crumbs", image: "/placeholder-d7sqb.png", price: "₹250", spiceLevel: "Medium" },
    { name: "Laal Maas", description: "Spicy mutton curry cooked with red chilies and yogurt", image: "/placeholder-fmj12.png", price: "₹450", spiceLevel: "Very Hot" },
    { name: "Ghewar", description: "Traditional sweet disc-shaped dessert soaked in sugar syrup", image: "/placeholder-z6k0j.png", price: "₹150", spiceLevel: "Sweet" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-96 overflow-hidden">
        {destination.image_url ? (
          <Image src={destination.image_url} alt={destination.name} width={1200} height={400} className="w-full h-full object-cover" />
        ) : (
          <UnsplashImage query={destination.name} alt={destination.name} width={1200} height={400} className="w-full h-full object-cover" />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{destination.name}</h1>
            <div className="flex items-center justify-center gap-2 text-lg">
              <MapPin className="h-5 w-5" />
              <span>{destination.country}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <BackButton />
        </div>

        <div className="mb-8">
          <WeatherWidget location={destination.name} />
        </div>

        <Card className="mb-8">
          <CardContent className="p-6">
            <p className="text-lg text-muted-foreground leading-relaxed">{destination.description}</p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-1">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">4.{Math.floor(Math.random() * 3) + 5}</span>
                <span className="text-muted-foreground">(2,847 reviews)</span>
              </div>
              {destination.is_popular && (
                <Badge variant="secondary" className="bg-accent text-accent-foreground">Popular Destination</Badge>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-12">
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold flex items-center gap-2"><Hotel className="h-8 w-8 text-primary" />Hotels & Accommodation</h2>
              <Button variant="outline" asChild>
                <Link href={`https://www.booking.com/searchresults.html?ss=${encodeURIComponent(destination.name)}`} target="_blank">
                  View All Hotels
                  <ExternalLink className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {hotels.map((hotel, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    {hotel.image ? (
                      <Image src={hotel.image} alt={hotel.name} width={400} height={192} className="w-full h-48 object-cover" />
                    ) : (
                      <UnsplashImage query={`${destination.name} hotel`} alt={hotel.name} width={400} height={192} className="w-full h-48 object-cover" />
                    )}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{hotel.rating}</span>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{hotel.name}</h3>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {hotel.amenities.map((amenity, i) => (
                        <Badge key={i} variant="outline" className="text-xs">{amenity}</Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">{hotel.price}/night</span>
                      <Button size="sm">Book Now</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <Separator />

          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold flex items-center gap-2"><Camera className="h-8 w-8 text-primary" />Historical Places</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {historicalPlaces.map((place, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    {place.image ? (
                      <Image src={place.image} alt={place.name} width={400} height={192} className="w-full h-48 object-cover" />
                    ) : (
                      <UnsplashImage query={`${destination.name} ${place.name}`} alt={place.name} width={400} height={192} className="w-full h-48 object-cover" />
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{place.name}</h3>
                    <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{place.description}</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between"><span className="text-muted-foreground">Timings:</span><span className="font-medium">{place.timings}</span></div>
                      <div className="flex items-center justify-between"><span className="text-muted-foreground">Entry Fee:</span><span className="font-medium text-primary">{place.entryFee}</span></div>
                    </div>
                    <Button className="w-full mt-3 bg-transparent" variant="outline">Get Directions</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <Separator />

          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold flex items-center gap-2"><Utensils className="h-8 w-8 text-primary" />Famous Food</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {famousFood.map((food, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    {food.image ? (
                      <Image src={food.image} alt={food.name} width={400} height={192} className="w-full h-48 object-cover" />
                    ) : (
                      <UnsplashImage query={`${destination.name} ${food.name}`} alt={food.name} width={400} height={192} className="w-full h-48 object-cover" />
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{food.name}</h3>
                    <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{food.description}</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between"><span className="text-muted-foreground">Price:</span><span className="font-medium text-primary">{food.price}</span></div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Spice Level:</span>
                        <Badge variant={food.spiceLevel === "Very Hot" ? "destructive" : food.spiceLevel === "Sweet" ? "secondary" : "outline"}>{food.spiceLevel}</Badge>
                      </div>
                    </div>
                    <Button className="w-full mt-3 bg-transparent" variant="outline">Find Restaurants</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild className="flex-1 max-w-xs">
            <Link href={`https://www.skyscanner.com/flights-to/${destination.name.toLowerCase()}`} target="_blank">
              <Plane className="h-5 w-5 mr-2" />
              Book Flights
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="flex-1 max-w-xs bg-transparent">
            <Link href="/search">
              <ArrowRight className="h-5 w-5 mr-2" />
              Explore More Destinations
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
