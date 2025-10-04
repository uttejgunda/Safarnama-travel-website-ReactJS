// All constants and configuration data
export const APP_CONFIG = {
  name: "Safarnama",
  description: "Your Travel Companion",
  version: "1.0.0",
  url: "https://safarnama.com"
}

export const NAVIGATION_ITEMS = [
  { name: "Home", href: "/" },
  { name: "Destinations", href: "/destinations" },
  { name: "Flights", href: "/flights" },
  { name: "Trains", href: "https://www.irctc.co.in/", external: true },
  { name: "Adventure", href: "/adventure" },
  { name: "Handicrafts", href: "/handicrafts" },
  { name: "Festivals", href: "/festivals" }
]

export const DEMO_CREDENTIALS = {
  email: "demo@safarnama.com",
  password: "demo123"
}

export const POPULAR_SEARCHES = [
  "Jaipur", "Goa", "Kerala", "Agra", "Manali", "Udaipur"
]

export const STATS = [
  { label: "States Covered", value: "30+" },
  { label: "Destinations", value: "100+" },
  { label: "Adventures", value: "50+" },
  { label: "Handicrafts", value: "500+" }
]

export const DIFFICULTY_LEVELS = ["all", "easy", "medium", "hard"]
export const CATEGORIES = ["all", "Textiles", "Pottery", "Paintings", "Metalwork", "Woodwork", "Jewelry", "Stonework"]
export const TRIP_TYPES = ["oneway", "return"]

export const AIRLINES = [
  { name: "IndiGo", logo: "/indigo-logo.svg", rating: 4.2 },
  { name: "SpiceJet", logo: "/spicejet-logo.svg", rating: 4.0 },
  { name: "Air India", logo: "/airindia-logo.svg", rating: 3.8 },
  { name: "Vistara", logo: "/vistara-logo.svg", rating: 4.5 },
  { name: "GoAir", logo: "/goair-logo.svg", rating: 3.9 },
  { name: "AirAsia", logo: "/airasia-logo.svg", rating: 4.1 }
]

export const POPULAR_ROUTES = [
  { from: "Delhi", to: "Mumbai", price: "₹4,500", duration: "2h 15m", airline: "IndiGo" },
  { from: "Mumbai", to: "Goa", price: "₹3,200", duration: "1h 30m", airline: "SpiceJet" },
  { from: "Delhi", to: "Jaipur", price: "₹2,800", duration: "1h 20m", airline: "Air India" },
  { from: "Bangalore", to: "Chennai", price: "₹3,500", duration: "1h 10m", airline: "Vistara" },
  { from: "Delhi", to: "Manali", price: "₹8,500", duration: "1h 45m", airline: "IndiGo" },
  { from: "Mumbai", to: "Udaipur", price: "₹5,200", duration: "1h 50m", airline: "SpiceJet" }
]


