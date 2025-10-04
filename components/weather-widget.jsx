"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Sun, Cloud, CloudRain, SunSnow as Snow, Wind, Thermometer, Droplets, Eye, AlertTriangle, Shield } from "lucide-react"

export function WeatherWidget({ location, latitude, longitude }) {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true);
    const fetchWeather = async () => {
      try {
        const res = await fetch(
          `https://api.weatherapi.com/v1/current.json?key=3ccb66e6b732454f861135624251309&q=${encodeURIComponent(location)}&aqi=yes`
        );
        if (!res.ok) throw new Error("Failed to fetch weather");
        const data = await res.json();
        const weatherData = {
          temperature: data.current.temp_c,
          condition: data.current.condition.text,
          humidity: data.current.humidity,
          windSpeed: data.current.wind_kph,
          feelsLike: data.current.feelslike_c,
          visibility: data.current.vis_km,
          pressure: data.current.pressure_mb,
          airQuality: {
            pm25: data.current.air_quality?.pm2_5 || 0,
            pm10: data.current.air_quality?.pm10 || 0,
            usEpaIndex: data.current.air_quality?.["us-epa-index"] || 0,
            gbDefraIndex: data.current.air_quality?.["gb-defra-index"] || 0,
          },
          uv: data.current.uv || 0,
          lastUpdated: data.current.last_updated,
        };
        setWeather(weatherData);
      } catch (error) {
        console.error("Weather fetch error:", error);
        setWeather(null)
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [location, latitude, longitude])

  const getWeatherIcon = () => {
    if (!weather) return <Sun className="h-10 w-10 text-yellow-400" />
    const condition = weather.condition.toLowerCase()
    if (condition.includes("rain")) return <CloudRain className="h-10 w-10 text-blue-400" />
    if (condition.includes("snow")) return <Snow className="h-10 w-10 text-blue-200" />
    if (condition.includes("cloud")) return <Cloud className="h-10 w-10 text-slate-300" />
    return <Sun className="h-10 w-10 text-yellow-400" />
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Weather</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="text-muted-foreground">Loading weather...</div>
        ) : weather ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div className="flex items-center gap-4">
              {getWeatherIcon()}
              <div>
                <div className="text-3xl font-bold">{weather.temperature}°C</div>
                <div className="text-muted-foreground capitalize">{weather.condition.toLowerCase()}</div>
                <div className="text-xs text-muted-foreground">Updated {weather.lastUpdated}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2"><Thermometer className="h-4 w-4" />Feels like: {weather.feelsLike}°C</div>
              <div className="flex items-center gap-2"><Droplets className="h-4 w-4" />Humidity: {weather.humidity}%</div>
              <div className="flex items-center gap-2"><Wind className="h-4 w-4" />Wind: {weather.windSpeed} km/h</div>
              <div className="flex items-center gap-2"><Eye className="h-4 w-4" />Visibility: {weather.visibility} km</div>
              <div className="flex items-center gap-2"><Shield className="h-4 w-4" />UV Index: {weather.uv}</div>
              <div className="flex items-center gap-2"><AlertTriangle className="h-4 w-4" />PM2.5: {weather.airQuality.pm25} μg/m³</div>
            </div>
          </div>
        ) : (
          <div className="text-destructive">Weather data not available.</div>
        )}
      </CardContent>
    </Card>
  )
}
