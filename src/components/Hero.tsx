"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Search, Calendar, MapPin, Sparkles } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { getRandomDestination } from "@/lib/destinations";

export default function Hero() {
  const [from, setFrom] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const dateInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleExplore = () => {
    if (!destination.trim()) {
      // If no destination, just scroll down
      document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const params = new URLSearchParams();
    params.set("destination", destination.trim());
    if (from.trim()) params.set("from", from.trim());
    if (travelDate) params.set("date", travelDate);
    router.push(`/search?${params.toString()}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleExplore();
  };

  const handleSurprise = () => {
    const random = getRandomDestination();
    const params = new URLSearchParams();
    params.set("destination", random.name);
    if (from.trim()) params.set("from", from.trim());
    if (travelDate) params.set("date", travelDate);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-24 pb-40">
      {/* Cinematic Background */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/bali_resort_lush.png"
          alt="Luxury Bali Resort"
          fill
          sizes="100vw"
          className="object-cover brightness-75 contrast-90"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/30" />
      </motion.div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-4xl mx-auto space-y-6 md:space-y-8"
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight drop-shadow-md">
            Discover The World&apos;s Best{" "}
            <span className="italic block md:inline">Holiday Destinations</span>
          </h1>

          <p className="text-base sm:text-lg md:text-2xl font-light text-white/90 max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
            Explore breathtaking places, hidden gems, and unforgettable travel experiences across the globe.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full">
            <button
              onClick={() => document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" })}
              className="w-full sm:w-auto bg-white text-dark px-8 sm:px-10 py-3.5 sm:py-4 rounded-md font-semibold text-base sm:text-lg hover:bg-sand hover:text-white transition-all duration-300 shadow-xl shadow-black/20 hover:shadow-black/40 hover:-translate-y-1 active:scale-95 group overflow-hidden relative"
            >
              <span className="relative z-10">Explore Destinations</span>
              <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
            <button
              onClick={() => document.getElementById("guides")?.scrollIntoView({ behavior: "smooth" })}
              className="w-full sm:w-auto bg-transparent border border-white/50 text-white backdrop-blur-sm px-8 sm:px-10 py-3.5 sm:py-4 rounded-md font-semibold text-base sm:text-lg hover:bg-white hover:text-dark transition-all duration-300 active:scale-95"
            >
              Watch Travel Stories
            </button>
          </div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 md:mt-12 w-full max-w-4xl mx-auto"
          >
            <div className="bg-black/30 backdrop-blur-3xl border border-white/20 p-2 rounded-2xl flex flex-col md:flex-row items-stretch gap-2 shadow-2xl ring-1 ring-white/10 transition-all duration-500 hover:bg-black/40">

              {/* From input */}
              <div className="flex-1 flex items-center px-4 sm:px-5 py-3 gap-3 md:border-r border-white/10">
                <MapPin className="w-4 h-4 text-white/60 shrink-0" />
                <input
                  type="text"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Flying from…"
                  className="bg-transparent border-none focus:ring-0 text-white placeholder:text-white/50 w-full outline-none text-sm sm:text-base font-light"
                />
              </div>

              {/* Destination input */}
              <div className="flex-1 flex items-center px-4 sm:px-5 py-3 gap-3 md:border-r border-white/10">
                <Search className="w-4 h-4 text-white/60 shrink-0" />
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Where do you want to go?"
                  className="bg-transparent border-none focus:ring-0 text-white placeholder:text-white/50 w-full outline-none text-sm sm:text-base font-light"
                />
              </div>

              {/* Date input */}
              <div
                className="flex-1 flex items-center px-4 sm:px-5 py-3 gap-3 cursor-pointer md:border-r border-white/10"
                onClick={() => dateInputRef.current?.showPicker()}
              >
                <Calendar className="w-4 h-4 text-white/60 shrink-0" />
                <div className="relative w-full">
                  <input
                    ref={dateInputRef}
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full"
                  />
                  <span className={`text-sm sm:text-base font-light ${travelDate ? "text-white" : "text-white/50"}`}>
                    {travelDate
                      ? new Date(travelDate + "T00:00:00").toLocaleDateString("en-US", {
                          month: "short", day: "numeric", year: "numeric",
                        })
                      : "When?"}
                  </span>
                </div>
              </div>

              {/* Explore button */}
              <div className="flex flex-row gap-2 w-full md:w-auto">
                <button
                  onClick={handleExplore}
                  className="flex-1 md:flex-none bg-accent text-white px-6 sm:px-8 py-3.5 rounded-xl font-bold uppercase tracking-widest hover:bg-white hover:text-dark transition-all duration-300 shadow-lg active:scale-95 text-sm shrink-0"
                >
                  Explore Now
                </button>
                <button
                  onClick={handleSurprise}
                  title="Surprise Me"
                  className="bg-white/10 backdrop-blur-md border border-white/20 text-white p-3.5 rounded-xl hover:bg-white hover:text-dark transition-all duration-300 shadow-lg active:scale-95 shrink-0"
                >
                  <Sparkles size={20} />
                </button>
              </div>
            </div>
            <p className="mt-3 text-white/40 text-xs text-center">
              Type any destination — city, country, or region — to see flights & details
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-white/60 text-xs tracking-widest uppercase font-medium">Scroll down</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-white/80 w-6 h-6" />
        </motion.div>
      </motion.div>
    </section>
  );
}
