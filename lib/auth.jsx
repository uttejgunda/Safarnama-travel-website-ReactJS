// Authentication context and hooks
"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { auth, googleProvider } from "@/lib/firebase"
import { signInWithPopup } from "firebase/auth"

const AuthContext = createContext(undefined)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem("wanderwise_user")
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch {
        localStorage.removeItem("wanderwise_user")
      }
    }
    setLoading(false)
  }, [])

  const persistUser = (profile) => {
    setUser(profile)
    localStorage.setItem("wanderwise_user", JSON.stringify(profile))
  }

  const ensureProfile = (profile) => {
    // Create a profile record if missing (using localStorage as mock DB)
    const users = JSON.parse(localStorage.getItem("wanderwise_users") || "[]")
    const exists = users.find((u) => u.id === profile.id)
    if (!exists) {
      users.push({
        id: profile.id,
        email: profile.email,
        name: profile.name,
        avatar: profile.avatar || null,
        provider: profile.provider || "local",
      })
      localStorage.setItem("wanderwise_users", JSON.stringify(users))
    }
  }

  const signIn = async (email, password) => {
    if (email === "demo@wanderwise.com" && password === "demo123") {
      const profile = { id: "1", email, name: "Demo User", provider: "demo" }
      ensureProfile(profile)
      persistUser(profile)
      return { success: true }
    }

    const existingUsers = JSON.parse(localStorage.getItem("wanderwise_users") || "[]")
    const foundUser = existingUsers.find((u) => u.email === email && u.password === password)

    if (foundUser) {
      const profile = { id: foundUser.id, email: foundUser.email, name: foundUser.name, provider: "local" }
      persistUser(profile)
      return { success: true }
    }

    return { success: false, error: "Invalid email or password" }
  }

  const signUp = async (email, password, name) => {
    const existingUsers = JSON.parse(localStorage.getItem("wanderwise_users") || "[]")
    if (existingUsers.find((u) => u.email === email)) {
      return { success: false, error: "User already exists" }
    }

    const newUser = {
      id: Date.now().toString(),
      email,
      password,
      name: name || email.split("@")[0],
    }

    existingUsers.push(newUser)
    localStorage.setItem("wanderwise_users", JSON.stringify(existingUsers))

    const profile = { id: newUser.id, email: newUser.email, name: newUser.name, provider: "local" }
    ensureProfile(profile)
    persistUser(profile)

    return { success: true }
  }

  const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider)
      const gUser = result.user
      const profile = {
        id: gUser.uid,
        email: gUser.email,
        name: gUser.displayName || gUser.email?.split("@")[0] || "User",
        avatar: gUser.photoURL || null,
        provider: "google",
      }
      ensureProfile(profile)
      persistUser(profile)
      return { success: true }
    } catch (err) {
      return { success: false, error: err?.message || "Google sign-in failed" }
    }
  }

  const signOut = () => {
    setUser(null)
    localStorage.removeItem("wanderwise_user")
  }

  return <AuthContext.Provider value={{ user, signIn, signUp, signOut, signInWithGoogle, loading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}