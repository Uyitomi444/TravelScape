"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Menu, X, Heart, Sparkles } from "lucide-react";
import { useFavorites } from "@/context/FavoritesContext";
import BucketListDrawer from "./BucketListDrawer";

import { getRandomDestination } from "@/lib/destinations";
import { useRouter } from "next/navigation";

const navLinks = [
  { name: "Destinations", href: "/#destinations" },
  { name: "Travel Guides", href: "/#guides" },
  { name: "About", href: "/#about" },
];

export default function Navbar() {
  const router = useRouter();
  // ... (rest of state)
  const handleRandom = () => {
    const random = getRandomDestination();
    router.push(`/search?destination=${encodeURIComponent(random.name)}`);
  };
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { favorites } = useFavorites();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-12 py-4 md:py-6",
          isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link
            href="/"
            className={cn(
              "text-xl md:text-2xl font-serif font-bold tracking-tight transition-colors duration-300",
              isScrolled ? "text-dark" : "text-white"
            )}
          >
            TravelScape
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm font-medium hover:text-accent transition-colors duration-200",
                  isScrolled ? "text-dark/80" : "text-white/90"
                )}
              >
                {link.name}
              </Link>
            ))}
            
            <button 
              onClick={() => setIsDrawerOpen(true)}
              className={cn(
                "relative p-2 rounded-full transition-all hover:bg-black/5",
                isScrolled ? "text-dark" : "text-white"
              )}
            >
              <Heart size={20} className={favorites.length > 0 ? "fill-accent text-accent" : ""} />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-in zoom-in">
                  {favorites.length}
                </span>
              )}
            </button>

            <button 
              onClick={handleRandom}
              className={cn(
                "flex items-center gap-1.5 text-sm font-medium hover:text-accent transition-colors duration-200",
                isScrolled ? "text-dark/80" : "text-white/90"
              )}
            >
              <Sparkles size={14} className="text-accent" />
              Surprise Me
            </button>

            <Link
              href="#destinations"
              className={cn(
                "px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95",
                isScrolled
                  ? "bg-dark text-white hover:bg-accent"
                  : "bg-white text-dark hover:bg-white/90"
              )}
            >
              Book a Trip
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button 
              onClick={() => setIsDrawerOpen(true)}
              className={cn("p-2 transition-colors", isScrolled ? "text-dark" : "text-white")}
            >
              <Heart size={20} className={favorites.length > 0 ? "fill-accent text-accent" : ""} />
            </button>
            <button
              aria-label="Toggle menu"
              className={cn("p-2 transition-colors rounded-md", isScrolled ? "text-dark" : "text-white")}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 flex flex-col p-6 space-y-2 md:hidden shadow-xl animate-in fade-in slide-in-from-top-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-base font-medium py-3 px-2 text-dark hover:text-accent border-b border-gray-50 last:border-0 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={() => { handleRandom(); setMobileMenuOpen(false); }}
              className="text-base font-medium py-3 px-2 text-dark hover:text-accent border-b border-gray-50 flex items-center gap-2 transition-colors w-full text-left"
            >
              <Sparkles size={16} className="text-accent" />
              Surprise Me
            </button>
            <Link
              href="#destinations"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 w-full bg-dark text-white py-4 rounded-xl text-base font-semibold tracking-wide hover:bg-accent transition-all duration-300 active:scale-95 block text-center"
            >
              Book a Trip
            </Link>
          </div>
        )}
      </nav>

      <BucketListDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </>
  );
}
