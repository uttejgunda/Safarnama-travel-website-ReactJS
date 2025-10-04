// Footer component
import Link from "next/link"
import { Compass, Mail, Phone, MapPin } from "lucide-react"
import { APP_CONFIG } from "@/lib/constants"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-bold text-xl text-primary">
              <Compass className="h-6 w-6" />
              {APP_CONFIG.name}
            </div>
            <p className="text-muted-foreground text-sm">
              Your ultimate travel companion for exploring India&apos;s most beautiful destinations.
            </p>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/destinations" className="block text-sm text-muted-foreground hover:text-primary">
                Destinations
              </Link>
              <Link href="/flights" className="block text-sm text-muted-foreground hover:text-primary">
                Flights
              </Link>
              <Link href="/adventure" className="block text-sm text-muted-foreground hover:text-primary">
                Adventures
              </Link>
              <Link href="/handicrafts" className="block text-sm text-muted-foreground hover:text-primary">
                Handicrafts
              </Link>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-semibold">Support</h3>
            <div className="space-y-2">
              <Link href="/help" className="block text-sm text-muted-foreground hover:text-primary">
                Help Center
              </Link>
              <Link href="/contact" className="block text-sm text-muted-foreground hover:text-primary">
                Contact Us
              </Link>
              <Link href="/privacy" className="block text-sm text-muted-foreground hover:text-primary">
                Privacy Policy
              </Link>
              <Link href="/terms" className="block text-sm text-muted-foreground hover:text-primary">
                Terms of Service
              </Link>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-semibold">Contact Info</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>support@safarnama.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 {APP_CONFIG.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}


