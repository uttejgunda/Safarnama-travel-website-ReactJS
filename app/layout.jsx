import React from "react"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/lib/auth"
import { APP_CONFIG } from "@/lib/constants"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/common/Footer"
import { TravelChatbot } from "@/components/travel-chatbot"
import { I18nProvider } from "@/lib/i18n/context"
import { LanguageToggle } from "@/components/language-toggle"
import ErrorBoundary from "@/components/error-boundary"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
})

export const metadata = {
  title: APP_CONFIG.name,
  description: APP_CONFIG.description,
  generator: 'v0.app'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
      <body>
        <ErrorBoundary fallback="Something went wrong. Please refresh the page.">
          <AuthProvider>
            <I18nProvider>
              <Navbar />
              <main className="min-h-screen">
                <ErrorBoundary fallback="Page content failed to load.">
                  {children}
                </ErrorBoundary>
              </main>
              <LanguageToggle />
              <Footer />
              <TravelChatbot />
            </I18nProvider>
          </AuthProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}
