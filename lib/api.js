// API utilities and external service integrations
import { getWeatherData } from "./data"

export class APIError extends Error {
  constructor(message: string, public status?: number) {
    super(message)
    this.name = "APIError"
  }
}

export async function fetchWithErrorHandling<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
    })

    if (!response.ok) {
      throw new APIError(`HTTP error! status: ${response.status}`, response.status)
    }

    return await response.json()
  } catch (error) {
    if (error instanceof APIError) {
      throw error
    }
    throw new APIError(`Network error: ${error instanceof Error ? error.message : "Unknown error"}`)
  }
}

export async function searchFlights(params: {
  from: string
  to: string
  departureDate: string
  returnDate?: string
  passengers: number
}) {
  // Mock flight search - in real app, this would call actual flight API
  const mockFlights = [
    {
      id: "1",
      airline: "IndiGo",
      flightNumber: "6E-123",
      from: params.from,
      to: params.to,
      departureTime: "08:30",
      arrivalTime: "10:45",
      duration: "2h 15m",
      price: Math.floor(Math.random() * 10000) + 3000,
      stops: 0,
    },
    {
      id: "2",
      airline: "SpiceJet",
      flightNumber: "SG-456",
      from: params.from,
      to: params.to,
      departureTime: "14:20",
      arrivalTime: "16:35",
      duration: "2h 15m",
      price: Math.floor(Math.random() * 10000) + 3000,
      stops: 0,
    },
  ]

  return mockFlights
}

export async function getWeatherForDestination(city: string) {
  try {
    return await getWeatherData(city)
  } catch (error) {
    console.error("Weather API error:", error)
    return null
  }
}

export async function searchHotels(_params: {
  destination: string
  checkIn: string
  checkOut: string
  guests: number
}) {
  // Mock hotel search
  const mockHotels = [
    {
      id: "1",
      name: "Luxury Resort",
      rating: 4.5,
      price: Math.floor(Math.random() * 20000) + 5000,
      image: "/luxury-resort.png",
      amenities: ["Pool", "Spa", "Restaurant", "WiFi"],
    },
    {
      id: "2",
      name: "Budget Hotel",
      rating: 3.8,
      price: Math.floor(Math.random() * 8000) + 2000,
      image: "/luxury-hotel-exterior.png",
      amenities: ["WiFi", "AC", "Restaurant"],
    },
  ]

  return mockHotels
}

export async function sendContactForm(data: {
  name: string
  email: string
  message: string
}) {
  // Mock contact form submission
  console.log("Contact form submitted:", data)
  return { success: true, message: "Thank you for your message!" }
}

export async function subscribeNewsletter(email: string) {
  // Mock newsletter subscription
  console.log("Newsletter subscription:", email)
  return { success: true, message: "Successfully subscribed to newsletter!" }
}
