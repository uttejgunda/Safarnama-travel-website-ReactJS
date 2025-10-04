"use client";

import { useState, useCallback, memo } from "react";
import SOSOverlay from "./sos-overlay";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
  Compass,
  Plane,
  Train,
  Mountain,
  Palette,
  User,
  LogIn,
} from "lucide-react";
import { NAVIGATION_ITEMS, APP_CONFIG } from "@/lib/constants";
import { useI18n } from "@/lib/i18n/context";

// Icon mapping for better performance
const ICON_MAP = {
  Flights: Plane,
  Trains: Train,
  Adventure: Mountain,
  Handicrafts: Palette,
};

// Memoized navigation item component
const NavItem = memo(({ item, label, isMobile = false }) => {
  const IconComponent = ICON_MAP[item.name];
  const iconClass = isMobile ? "h-4 w-4 inline mr-2" : "h-4 w-4 inline mr-1";

  return (
    <Link
      href={item.href}
      className={`${
        isMobile ? "block" : ""
      } text-foreground hover:text-primary transition-colors flex items-center`}
      target={item.external ? "_blank" : undefined}
    >
      {IconComponent && <IconComponent className={iconClass} />}
      {label || item.name}
    </Link>
  );
});

NavItem.displayName = "NavItem";

export const Navbar = memo(function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [sosOpen, setSosOpen] = useState(false);
  const { t, mounted } = useI18n();

  const toggleMobileMenu = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  const openSOS = useCallback(() => setSosOpen(true), []);
  const closeSOS = useCallback(() => setSosOpen(false), []);

  return (
    <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 border-b border-border">
      <SOSOverlay open={sosOpen} onClose={closeSOS} />
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-xl text-primary hover:opacity-80 transition-opacity"
          >
            <Compass className="h-6 w-6" />
            {APP_CONFIG.name}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {NAVIGATION_ITEMS.map((item) => {
              const keyMap = {
                Home: "home",
                Destinations: "destinations",
                Flights: "flights",
                Trains: "trains",
                Adventure: "adventure",
                Handicrafts: "handicrafts",
                Festivals: "festivals",
              };
              const label =
                mounted && keyMap[item.name]
                  ? t("nav", keyMap[item.name])
                  : item.name;
              return <NavItem key={item.name} item={item} label={label} />;
            })}
          </div>

          {/* SOS Button - Desktop */}
          <div className="hidden md:flex items-center mr-4">
            <button
              onClick={openSOS}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded-lg shadow transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-red-400 animate-pulse"
              title="Emergency SOS"
            >
              SOS
            </button>
          </div>
          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="" asChild>
              <Link href="/auth/login" className="flex items-center">
                <LogIn className="h-4 w-4 mr-1" />
                {mounted ? t("nav", "login") : "Login"}
              </Link>
            </Button>
            <Button variant="default" size="sm" className="" asChild>
              <Link href="/auth/signup" className="flex items-center">
                <User className="h-4 w-4 mr-1" />
                {mounted ? t("nav", "signup") : "Sign Up"}
              </Link>
            </Button>
          </div>

          {/* SOS Button - Mobile */}
          <div className="md:hidden flex items-center">
            <button
              onClick={openSOS}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-3 py-1 rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-red-400 animate-pulse mr-2"
              title="Emergency SOS"
            >
              SOS
            </button>
            <Button
              variant="ghost"
              size="sm"
              className=""
              aria-label="Toggle menu"
              onClick={toggleMobileMenu}
            >
              {isOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3" onClick={closeMobileMenu}>
              {NAVIGATION_ITEMS.map((item) => {
                const keyMap = {
                  Home: "home",
                  Destinations: "destinations",
                  Flights: "flights",
                  Trains: "trains",
                  Adventure: "adventure",
                  Handicrafts: "handicrafts",
                  Festivals: "festivals",
                };
                const label =
                  mounted && keyMap[item.name]
                    ? t("nav", keyMap[item.name])
                    : item.name;
                return (
                  <NavItem key={item.name} item={item} label={label} isMobile />
                );
              })}
              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={openSOS}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-3 py-1 rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-red-400 animate-pulse"
                  title="Emergency SOS"
                >
                  SOS
                </button>
                <Link
                  href="/auth/login"
                  className="inline-flex items-center text-sm"
                >
                  <LogIn className="h-4 w-4 mr-1" />
                  {mounted ? t("nav", "login") : "Login"}
                </Link>
                <Link
                  href="/auth/signup"
                  className="inline-flex items-center text-sm text-primary"
                >
                  <User className="h-4 w-4 mr-1" />
                  {mounted ? t("nav", "signup") : "Sign Up"}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
});
