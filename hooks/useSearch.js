// Custom hooks for search functionality
"use client"

import { useState, useEffect, useCallback } from "react"
import { searchDestinations, getAdventureActivities, getHandicrafts } from "@/lib/data"

export function useSearch(query) {
  const [results, setResults] = useState({ destinations: [], adventures: [], handicrafts: [] })
  const [loading, setLoading] = useState(false)

  const search = useCallback(async (searchQuery) => {
    if (!searchQuery.trim()) {
      setResults({ destinations: [], adventures: [], handicrafts: [] })
      return
    }

    setLoading(true)
    try {
      const destinations = searchDestinations(searchQuery)
      const adventures = getAdventureActivities().filter((activity) =>
        activity.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.location.toLowerCase().includes(searchQuery.toLowerCase())
      )
      const handicrafts = getHandicrafts().filter((handicraft) =>
        handicraft.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        handicraft.origin.toLowerCase().includes(searchQuery.toLowerCase())
      )

      setResults({ destinations, adventures, handicrafts })
    } catch (error) {
      console.error("Search error:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      search(query)
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [query, search])

  return { results, loading, search }
}

export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === "undefined") {
      return initialValue
    }
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error)
      return initialValue
    }
  })

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
      }
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error)
    }
  }

  return [storedValue, setValue]
}
