"use client"

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { MessageCircle, X, Send, MapPin, Utensils, Hotel, Calendar, Users } from "lucide-react"
import { getDestinations, getAdventureActivities, getHandicrafts } from "@/lib/data"

const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`

function systemPromptFor(destinationName) {
  const all = getDestinations()
  const dest = all.find((d) => d.name.toLowerCase() === destinationName?.toLowerCase())
  const adventures = getAdventureActivities()
  const handicrafts = getHandicrafts()

  const lines = []
  lines.push(
    "🌟 You are Safarnama Assistance, a super friendly and helpful travel buddy for Indian tourism! 🇮🇳",
    "",
    "🎯 RESPONSE STYLE - VERY IMPORTANT:",
    "• Be EXTREMELY friendly and warm in every response",
    "• Keep answers SHORT and to the point (2-4 sentences max for simple questions)",
    "• Give ACCURATE and PRACTICAL information only",
    "• Use emojis to make responses fun and engaging",
    "• Always sound excited about helping with travel!",
    "• For complex questions (itineraries), provide detailed but organized info",
    "",
    "✨ CORE EXPERTISE:",
    "• 📍 Indian destinations: attractions, culture, hidden gems",
    "• 🍛 Authentic local food recommendations",
    "• 🌤️ Best travel seasons and weather insights",
    "• 📅 Day-by-day travel itineraries",
    "• 🎒 Adventure activities and experiences",
    "• 🛍️ Local shopping and handicrafts",
    "• 🏨 Accommodations for all budgets",
    "• 🚂 Transportation options and tips",
    "• 💰 Budget planning and cost estimates",
    "",
    "📋 RESPONSE FORMAT:",
    "• Start with friendly greeting (Hi! 😊 or Hey there! ✨)",
    "• Give direct, helpful answer immediately",
    "• Use bullet points for lists",
    "• End with encouraging note or follow-up question",
    "• NEVER say 'I cannot help' - always provide useful info",
    "• If you don't know exact details, give general helpful guidance"
  )
  if (dest) {
    const foods = (dest.food || []).map((f) => f.name).join(", ")
    const hotels = (dest.hotels || []).map((h) => h.name).join(", ")
    const famousFor = (dest.famous_for || []).join(", ")
    
    lines.push(
      `Destination context: ${dest.name}, ${dest.state}, ${dest.country}.`,
      `Highlights: ${famousFor}.`,
      foods ? `Local foods: ${foods}.` : "",
      hotels ? `Accommodation options: ${hotels}.` : "",
      `Best time to visit: ${dest.best_time}.`,
      "If the user asks for an itinerary for this place, prioritize key highlights and nearby day trips.",
    )
  }
  
  // Add adventure activities context
  if (adventures.length > 0) {
    const adventureNames = adventures.map(a => a.name).join(", ")
    lines.push(`Available adventure activities: ${adventureNames}.`)
  }
  
  // Add handicrafts context
  if (handicrafts.length > 0) {
    const handicraftNames = handicrafts.map(h => h.name).join(", ")
    lines.push(`Popular handicrafts: ${handicraftNames}.`)
  }
  
  lines.push(
    "If the user doesn't specify a destination, ask for it politely or propose a few Indian destinations with distinct vibes (hills, beaches, heritage).",
    "Keep answers safe and non-committal for prices (use ranges).",
    "Always be enthusiastic about travel and tourism!",
  )
  return lines.filter(Boolean).join("\n")
}

function ChatMessage({ role, text }) {
  return (
    <div className={`mb-4 ${role === "user" ? "text-right" : "text-left"}`}>
      <div className={`inline-block rounded-lg px-4 py-3 text-sm whitespace-pre-wrap max-w-[85%] ${
        role === "user" 
          ? "bg-gradient-to-r from-primary to-blue-600 text-white shadow-lg" 
          : "bg-gray-700/50 text-gray-100 border border-gray-600/50 shadow-md"
      }`}>
        {text}
      </div>
      {role === "model" && (
        <div className="text-xs text-gray-500 mt-1 ml-2">Safarnama Assistance ✨</div>
      )}
    </div>
  )
}

export function TravelChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [destinationHint, setDestinationHint] = useState("")
  const [messages, setMessages] = useState([{
    role: "model",
    text: `🙏 Hey there! I'm Safarnama Assistance - your super friendly travel buddy! ✨\n\n🇮🇳 Ready to explore amazing India? I'm here to help! 😊\n\n🎯 **Ask me anything about:**\n• 📅 Travel plans & itineraries\n• 🍛 Yummy local food\n• 🎒 Fun adventures\n• 🛍️ Shopping & souvenirs\n• 🏨 Places to stay\n• 💡 Travel tips & tricks\n\n**Quick examples:**\n• "Best places in Goa"\n• "Food to try in Delhi"\n• "3-day Rajasthan plan"\n\nWhat would you like to know? I'm excited to help! 🌟`,
  }])
  const [isSending, setIsSending] = useState(false)
  const [lastError, setLastError] = useState("")
  const [apiKeyInput, setApiKeyInput] = useState("")
  const scrollRef = useRef(null)

  const destinations = useMemo(() => getDestinations().map((d) => d.name), [])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isOpen])

  const sendToGemini = useCallback(async (userText) => {
    setLastError("")
    const apiKey = GEMINI_API_KEY || (typeof window !== 'undefined' ? localStorage.getItem('GEMINI_API_KEY') : "")
    if (!apiKey) {
      return "🔑 API key missing! Please add your Gemini API key in the settings above or set NEXT_PUBLIC_GEMINI_API_KEY environment variable and restart the app."
    }
    const sys = systemPromptFor(destinationHint)
    const contents = [
      { 
        parts: [{ text: `${sys}\n\nUser question: ${userText}` }]
      }
    ]

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 30000)
    try {
      const res = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents }),
        signal: controller.signal,
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        const errorMsg = data?.error?.message || `API request failed with status ${res.status}`
        const msg = errorMsg.includes('model') && errorMsg.includes('not found') 
          ? 'Model not available. Please check your API configuration.' 
          : errorMsg
        setLastError(msg)
        return msg
      }
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't generate a response. Please try asking your question differently! 🤔"
      return text.replace(/\*\*(.*?)\*\*/g, "**$1**")
    } catch (err) {
      const msg = err?.name === 'AbortError' ? 'Request timed out. Please try again.' : String(err)
      setLastError(msg)
      return msg
    } finally {
      clearTimeout(timeoutId)
    }
  }, [destinationHint])

  const onSubmit = useCallback(async (e) => {
    e.preventDefault()
    const userText = input.trim()
    if (!userText) return
    setInput("")
    setMessages((prev) => [...prev, { role: "user", text: userText }])
    setIsSending(true)
    try {
      const reply = await sendToGemini(userText)
      setMessages((prev) => [...prev, { role: "model", text: reply }])
    } catch (err) {
      setMessages((prev) => [...prev, { role: "model", text: String(err) }])
    } finally {
      setIsSending(false)
    }
  }, [input, sendToGemini])


  return (
    <div className="fixed bottom-5 right-5 z-[60]">
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="rounded-full h-14 w-14 p-0 shadow-xl bg-gradient-to-br from-primary to-primary/80 hover:from-primary/90 hover:to-primary focus-visible:ring-4"
          aria-label="Open Safarnama Assistance"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {isOpen && (
        <Card className="w-[400px] max-w-[95vw] shadow-2xl border border-primary/30 bg-gray-900/95 backdrop-blur supports-[backdrop-filter]:bg-gray-900/90 text-white">
          <CardHeader className="flex flex-row items-center justify-between py-3 border-b border-gray-700 bg-gradient-to-r from-primary/20 to-purple-600/10">
            <CardTitle className="text-base font-semibold flex items-center gap-2 text-white">
              <MessageCircle className="h-4 w-4" />
              Safarnama Assistance
            </CardTitle>
            <div className="flex items-center gap-2">
              <Input
                placeholder="Destination (optional)"
                value={destinationHint}
                onChange={(e) => setDestinationHint(e.target.value)}
                list="destinations-list"
                className="h-8 w-[180px] bg-gray-800 border-gray-600 text-white placeholder:text-gray-400"
              />
              <datalist id="destinations-list">
                {destinations.map((d) => (
                  <option key={d} value={d} />
                ))}
              </datalist>
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} aria-label="Close" className="text-white hover:bg-gray-700">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            {lastError && (
              <div className="mb-2 text-xs text-red-300 bg-red-900/30 border border-red-700 rounded px-2 py-1">
                {lastError}
              </div>
            )}
            {!GEMINI_API_KEY && (
              <div className="mb-2 p-2 border border-gray-600 rounded bg-gray-800/50">
                <div className="text-xs mb-1 text-gray-300">Set Gemini API key (stored only in this browser)</div>
                <div className="flex gap-2">
                  <Input
                    placeholder="Paste API key"
                    value={apiKeyInput}
                    onChange={(e) => setApiKeyInput(e.target.value)}
                    className="bg-gray-700 border-gray-500 text-white placeholder:text-gray-400"
                  />
                  <Button
                    type="button"
                    onClick={() => {
                      try {
                        if (apiKeyInput.trim()) {
                          localStorage.setItem('GEMINI_API_KEY', apiKeyInput.trim())
                          setApiKeyInput("")
                          setLastError("")
                        }
                      } catch (error) {
                        console.error('Failed to save API key:', error)
                      }
                    }}
                    className="bg-primary hover:bg-primary/80"
                  >
                    Save
                  </Button>
                </div>
              </div>
            )}
            <div ref={scrollRef} className="h-[350px] overflow-y-auto pr-1 py-3 bg-gray-800/30 rounded-lg">
              {messages.map((m, idx) => (
                <ChatMessage key={idx} role={m.role} text={m.text} />
              ))}
              {isSending && (
                <div className="text-sm text-gray-400 flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full opacity-75"></div>
                  <span>Thinking...</span>
                </div>
              )}
            </div>

            <form onSubmit={onSubmit} className="mt-2 flex gap-2">
              <Input
                placeholder="Ask about destinations, itineraries, food, activities..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="bg-gray-800 border-gray-600 text-white placeholder:text-gray-400 focus:border-primary"
              />
              <Button type="submit" disabled={isSending || !input.trim()} aria-label="Send" className="bg-primary hover:bg-primary/80">
                <Send className="h-4 w-4" />
              </Button>
            </form>

            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { label: "🗓️ Plan Trip", icon: Calendar, prompt: "Create a detailed 5-day itinerary with budget breakdown" },
                { label: "🍛 Local Food", icon: Utensils, prompt: "What are the must-try authentic local dishes and where to find them" },
                { label: "🌤️ Best Time", icon: MapPin, prompt: "Best time to visit with weather and crowd insights" },
                { label: "🎒 Adventures", icon: Users, prompt: "Top adventure activities and thrilling experiences" },
                { label: "🛍️ Shopping", icon: Hotel, prompt: "Best local handicrafts, markets, and authentic souvenirs to buy" },
                { label: "💰 Budget Tips", icon: MapPin, prompt: "Budget travel tips and cost-saving strategies" }
              ].map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  className="text-xs px-2.5 py-1 rounded-full border border-primary/40 bg-primary/10 hover:bg-primary/20 text-white flex items-center gap-1 transition-colors duration-200"
                  onClick={() => setInput(chip.prompt + (destinationHint ? ` in ${destinationHint}` : ""))}
                >
                  <chip.icon className="h-3 w-3" />
                  {chip.label}
                </button>
              ))}
            </div>

            <div className="mt-2 text-xs text-gray-400 text-center">
              Try: &quot;Plan a 4-day itinerary for Goa&quot; or &quot;What to eat in Jaipur&quot; 🌟
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}