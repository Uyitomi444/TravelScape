"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Plane, Calendar, Clock, Globe, DollarSign, MapPin, Star, Sun, Utensils, Camera, ChevronRight, Wifi, Sparkles, Coffee, Compass, Heart } from "lucide-react";
import { findDestination, findDestinationsByTag, destinations, Destination } from "@/lib/destinations";
import { calculateFlightCost } from "@/lib/airports";
import { cn } from "@/lib/utils";

import { useFavorites } from "@/context/FavoritesContext";

// ─── Inner component (uses useSearchParams — must be inside Suspense) ─────────
function SearchContent() {
  const params = useSearchParams();
  const router = useRouter();
  const { toggleFavorite, isFavorite } = useFavorites();

  const rawDestination = params.get("destination") ?? "";
  const rawFrom = params.get("from") ?? "";
  const rawDate = params.get("date") ?? "";
  const rawTag = params.get("tag") ?? "";
  const rawTitle = params.get("title") ?? "";

  const [searchFrom, setSearchFrom] = useState(rawFrom);
  const [searchDest, setSearchDest] = useState(rawDestination);
  const [searchDate, setSearchDate] = useState(rawDate);

  const dest: Destination | null = findDestination(rawDestination);
  const taggedDestinations = findDestinationsByTag(rawTag);
  
  const flight = calculateFlightCost(rawFrom, rawDestination);

  const formattedDate = rawDate
    ? new Date(rawDate + "T00:00:00").toLocaleDateString("en-US", {
        weekday: "long", month: "long", day: "numeric", year: "numeric",
      })
    : null;

  const handleRefine = () => {
    const p = new URLSearchParams();
    if (searchDest) p.set("destination", searchDest);
    if (searchFrom) p.set("from", searchFrom);
    if (searchDate) p.set("date", searchDate);
    router.push(`/search?${p.toString()}`);
  };

  const related = Object.values(destinations)
    .filter((d) => d.id !== dest?.id)
    .slice(0, 3);

  // ── Determine cost display ────────────────────────────────────────────────
  const hasFrom = !!rawFrom.trim();
  const costAvailable = hasFrom && flight.found;

  // ── Itinerary Mock Logic (Dynamic-ish) ────────────────────────────────────
  const itinerary = dest ? [
    { day: 1, title: "Immersion", icon: Compass, activity: `Start your journey at ${dest.mustSee[0]}. Explore the local culture and have lunch featuring ${dest.foodHighlights[0]}.` },
    { day: 2, title: "Exploration", icon: Camera, activity: `Visit the breathtaking ${dest.highlights[1] || dest.mustSee[1]}. Spend the afternoon capturing the spirit of ${dest.name}.` },
    { day: 3, title: "Farewell", icon: Star, activity: `A sunrise visit to ${dest.mustSee[2] || dest.highlights[0]}. Finish with a sunset dinner and ${dest.foodHighlights[1] || "local delicacies"}.` },
  ] : [];

  return (
    <div className="min-h-screen bg-[#F6F6F6]" style={{ fontFamily: "var(--font-inter), sans-serif" }}>

      {/* ── Sticky Top Bar ──────────────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-black/5 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center gap-3">
          <Link href="/" className="shrink-0 flex items-center gap-1.5 text-dark hover:text-accent transition-colors group">
            <ArrowLeft size={17} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-semibold hidden sm:inline">Back</span>
          </Link>
          <div className="flex-1 min-w-0 flex items-center gap-2 bg-[#F6F6F6] rounded-full px-4 py-2 border border-black/5 overflow-hidden">
            <Plane size={13} className="text-accent shrink-0" />
            <span className="text-xs sm:text-sm text-dark truncate">
              {rawFrom && <><span className="font-semibold text-dark">{rawFrom}</span><span className="mx-1 text-dark/40">→</span></>}
              <span className="font-semibold text-dark">{rawTitle || rawDestination || rawTag || "Destination"}</span>
              {flight.found && flight.distanceKm > 0 && (
                <span className="text-dark/40 ml-2 hidden sm:inline">· {flight.distanceKm.toLocaleString()} km · {flight.flightHours}</span>
              )}
            </span>
          </div>
          <Link href="/" className="text-xl font-serif font-bold text-dark tracking-tight shrink-0 hidden md:block">
            TravelScape
          </Link>
        </div>
      </header>

      <div className="pt-16">
        {/* ── Hero ──────────────────────────────────────────────────────────── */}
        <div className="relative h-[55vh] min-h-[360px] w-full overflow-hidden">
          {dest ? (
            <Image src={dest.image} alt={dest.name} fill priority className="object-cover" sizes="100vw" />
          ) : taggedDestinations.length > 0 ? (
            <Image src={taggedDestinations[0].image} alt={rawTag} fill priority className="object-cover blur-sm scale-110" sizes="100vw" />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          {/* Hero Actions (Heart) */}
          {dest && (
            <div className="absolute top-8 right-8 z-10">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => toggleFavorite(dest.id)}
                className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all"
              >
                <Heart size={24} className={isFavorite(dest.id) ? "fill-accent text-accent" : ""} />
              </motion.button>
            </div>
          )}

          <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12 max-w-7xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              {dest ? (
                <>
                  <span className="text-xs sm:text-sm font-bold tracking-[0.25em] uppercase text-white/60 mb-2 block">{dest.country}</span>
                  <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold text-white leading-tight">{dest.name}</h1>
                  <p className="mt-3 text-lg sm:text-xl text-white/80 font-light italic">&ldquo;{dest.tagline}&rdquo;</p>
                </>
              ) : (
                <>
                  <span className="text-xs font-bold tracking-[0.3em] uppercase text-white/60 mb-2 block">Curated Collection</span>
                  <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white">{rawTitle || rawTag || "Discover"}</h1>
                  <p className="mt-3 text-lg text-white/70 font-light italic">Handpicked escapes for your next journey</p>
                </>
              )}
            </motion.div>
          </div>
        </div>

        {/* ── Main Grid ─────────────────────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ─── LEFT: Main Content ─────────────────────────────────────────── */}
          <div className="lg:col-span-2 space-y-8">

            {/* If Single Destination, show Flight & Details */}
            {dest && (
              <>
                {/* Flight Cost Card */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
                  className="bg-white rounded-3xl shadow-xl shadow-black/5 overflow-hidden border border-black/5"
                >
                  <div className="bg-gradient-to-r from-[#1a6eb5] to-[#0e4a85] p-6 sm:p-8 text-white">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="bg-white/20 rounded-full p-2"><Plane size={20} /></div>
                      <span className="font-bold text-lg tracking-tight">Estimated Flight Cost</span>
                      {costAvailable && (
                        <span className="ml-auto text-xs bg-white/15 rounded-full px-3 py-1 font-medium">Economy · Round Trip</span>
                      )}
                    </div>

                    {costAvailable ? (
                      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 text-white/70 text-sm mb-2 flex-wrap">
                            <MapPin size={13} />
                            <span className="font-medium text-white">{flight.fromAirport?.city ?? rawFrom}</span>
                            <span className="text-white/40">({flight.fromAirport?.iata})</span>
                            <ChevronRight size={13} className="text-white/40" />
                            <span className="font-medium text-white">{flight.toAirport?.city ?? rawDestination}</span>
                            <span className="text-white/40">({flight.toAirport?.iata})</span>
                          </div>
                          <div className="text-4xl sm:text-5xl font-bold">
                            ${flight.min.toLocaleString()}
                            <span className="text-2xl font-normal text-white/60"> – ${flight.max.toLocaleString()}</span>
                          </div>
                          <p className="text-white/50 text-xs mt-1">
                            Based on {flight.distanceKm.toLocaleString()} km distance · Prices fluctuate
                          </p>
                        </div>
                        {formattedDate && (
                          <div className="bg-white/10 rounded-2xl p-4 border border-white/20 shrink-0">
                            <div className="flex items-center gap-2 text-white/60 text-xs mb-1">
                              <Calendar size={11} />
                              <span className="uppercase tracking-widest font-bold">Departure</span>
                            </div>
                            <p className="font-semibold text-sm">{formattedDate}</p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col gap-3">
                        <p className="text-white/80 text-base">
                          {hasFrom
                            ? `We couldn't find airport data for "${rawFrom}".`
                            : "Add your departure city above to see accurate flight cost estimates."}
                        </p>
                        {!hasFrom && (
                          <div className="flex items-center gap-2">
                            <input
                              className="flex-1 bg-white/15 border border-white/20 rounded-xl px-4 py-2.5 text-white placeholder:text-white/40 text-sm outline-none"
                              placeholder="E.g. London, Lagos, New York..."
                              value={searchFrom}
                              onChange={(e) => setSearchFrom(e.target.value)}
                              onKeyDown={(e) => e.key === "Enter" && handleRefine()}
                            />
                            <button
                              onClick={handleRefine}
                              className="bg-white text-[#0e4a85] px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-white/90 active:scale-95 transition-all"
                            >
                              Check
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="p-5 grid grid-cols-3 divide-x divide-black/5">
                    {[
                      { icon: Clock,      label: "Flight time",   value: costAvailable ? flight.flightHours : "–" },
                      { icon: DollarSign, label: "Budget tip",    value: "Book 6–8 weeks ahead" },
                      { icon: Star,       label: "Best value",    value: "Economy · Premium" },
                    ].map(({ icon: Icon, label, value }) => (
                      <div key={label} className="px-3 text-center">
                        <Icon size={15} className="text-accent mx-auto mb-1.5" />
                        <p className="text-[10px] uppercase tracking-widest font-bold text-dark/40">{label}</p>
                        <p className="text-xs font-semibold text-dark mt-0.5">{value}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* About Section */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-black/5 border border-black/5 space-y-4"
                >
                  <h2 className="text-2xl font-serif font-bold text-dark">About {dest.name}</h2>
                  <p className="text-dark/70 text-lg leading-relaxed">{dest.longDescription}</p>
                </motion.div>

                {/* Itinerary Generator - NEW */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}
                  className="bg-accent/5 rounded-3xl p-6 sm:p-8 border border-accent/10 space-y-6"
                >
                  <div className="flex items-center gap-3">
                    <Sparkles size={20} className="text-accent" />
                    <h2 className="text-2xl font-serif font-bold text-dark">Smart 3-Day Itinerary</h2>
                  </div>
                  <div className="space-y-4">
                    {itinerary.map((item) => (
                      <div key={item.day} className="flex gap-4">
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-10 h-10 rounded-full bg-white border border-accent/20 flex items-center justify-center text-accent font-bold text-sm shrink-0 shadow-sm">
                            0{item.day}
                          </div>
                          {item.day < 3 && <div className="w-0.5 flex-1 bg-accent/10 rounded-full" />}
                        </div>
                        <div className="pb-4">
                          <div className="flex items-center gap-2 mb-1">
                            <item.icon size={14} className="text-accent/60" />
                            <h3 className="font-bold text-dark">{item.title}</h3>
                          </div>
                          <p className="text-dark/60 text-sm leading-relaxed">{item.activity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Highlights */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
                  className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-black/5 border border-black/5"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <Camera size={20} className="text-accent" />
                    <h2 className="text-2xl font-serif font-bold text-dark">Must-See Highlights</h2>
                  </div>
                  <ul className="space-y-3">
                    {dest.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-0.5 w-6 h-6 rounded-full bg-accent/10 text-accent text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                        <span className="text-dark/75 leading-relaxed">{h}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </>
            )}

            {/* If NO Destination but TAG provided, show collection */}
            {!dest && taggedDestinations.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {taggedDestinations.map((d, i) => (
                  <motion.div
                    key={d.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link
                      href={`/search?destination=${encodeURIComponent(d.name)}&from=${encodeURIComponent(rawFrom)}&date=${rawDate}`}
                      className="group block bg-white rounded-3xl overflow-hidden shadow-xl border border-black/5 hover:-translate-y-2 transition-transform duration-500"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image src={d.image} alt={d.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-0 left-0 p-5 text-white">
                          <p className="text-[10px] uppercase tracking-widest text-white/60 mb-1">{d.country}</p>
                          <h3 className="text-2xl font-serif font-bold">{d.name}</h3>
                        </div>
                      </div>
                      <div className="p-5">
                        <p className="text-dark/60 text-sm line-clamp-2 italic">&ldquo;{d.tagline}&rdquo;</p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}

            {/* If NOTHING found */}
            {!dest && taggedDestinations.length === 0 && (
              <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-black/10">
                <Compass size={48} className="text-dark/10 mx-auto mb-4" />
                <h2 className="text-2xl font-serif font-bold text-dark">We couldn't find that one</h2>
                <p className="text-dark/50 mt-2">Try searching for a different city, or explore our collections below.</p>
                <Link href="/" className="mt-6 inline-block text-accent font-bold border-b border-accent/20 hover:border-accent transition-colors">Return Home</Link>
              </div>
            )}
          </div>

          {/* ─── RIGHT: Sidebar ─────────────────────────────────────────────── */}
          <div className="space-y-6">

            {/* Quick Facts */}
            {dest && (
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white rounded-3xl p-8 shadow-sm border border-black/5 space-y-6"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1 h-6 bg-accent rounded-full" />
                  <h3 className="font-serif font-bold text-xl text-dark">Essential Details</h3>
                </div>
                <div className="grid grid-cols-1 gap-6">
                  {[
                    { icon: Sun,       label: "Prime Season",    value: dest.bestTime },
                    { icon: Clock,     label: "Recommended Stay",    value: dest.avgStay },
                    { icon: DollarSign,label: "Local Currency",     value: dest.currency },
                    { icon: Globe,     label: "Primary Language",     value: dest.language },
                    { icon: Wifi,      label: "Time Zone (GMT)",    value: dest.timezone },
                    { icon: Star,      label: "Trip Budget", value: dest.budgetLevel.charAt(0).toUpperCase() + dest.budgetLevel.slice(1) },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center justify-between group">
                      <div className="flex items-center gap-3">
                        <Icon size={16} className="text-dark/30 group-hover:text-accent transition-colors" />
                        <p className="text-xs font-medium text-dark/40 uppercase tracking-wider">{label}</p>
                      </div>
                      <p className="text-sm font-bold text-dark">{value}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Atmosphere (formerly Vibe Check) */}
            {dest && (
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}
                className="bg-[#0A0A0A] rounded-3xl p-8 text-white space-y-6 relative overflow-hidden shadow-2xl"
              >
                {/* Subtle light effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 blur-[60px]" />
                
                <div className="flex items-center justify-between relative z-10">
                  <h3 className="font-serif font-bold text-xl">Atmosphere</h3>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-white/10 rounded-full border border-white/10">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">Live Now</span>
                  </div>
                </div>

                <div className="space-y-6 relative z-10">
                  <div className="space-y-3">
                    <div className="flex justify-between items-end">
                      <span className="text-xs font-semibold text-white/50 uppercase tracking-tighter">Pace of Life</span>
                      <span className="text-sm font-bold text-white">Vibrant</span>
                    </div>
                    <div className="flex gap-1 h-1">
                      {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className={cn("flex-1 rounded-full", i <= 4 ? "bg-accent" : "bg-white/10")} />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-end">
                      <span className="text-xs font-semibold text-white/50 uppercase tracking-tighter">Crowd Level</span>
                      <span className="text-sm font-bold text-white">Moderate</span>
                    </div>
                    <div className="flex gap-1 h-1">
                      {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className={cn("flex-1 rounded-full", i <= 3 ? "bg-accent" : "bg-white/10")} />
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5">
                    <p className="text-xs text-white/40 leading-relaxed font-light italic">
                      “The city currently hums with evening energy. Perfect for street photography and alfresco dining.”
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Entry Requirements (formerly Travel Ease) */}
            {dest && (
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-white rounded-3xl p-8 border border-black/10 shadow-sm space-y-6"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#F6F6F6] flex items-center justify-center border border-black/5">
                    <MapPin size={20} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg text-dark">Entry Pass</h3>
                    <p className="text-[10px] text-dark/40 uppercase tracking-widest font-bold">Passport & Visas</p>
                  </div>
                </div>

                <div className="p-4 bg-accent/5 rounded-2xl border border-accent/10 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-accent flex-shrink-0 flex items-center justify-center text-white text-xs font-black">A+</div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-dark">Hassle-Free Arrival</p>
                    <p className="text-[11px] text-dark/60 leading-snug">
                      Most nationalities enjoy visa-free entry for up to 90 days of leisure travel.
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 pt-2">
                  <div className="w-1 h-1 rounded-full bg-black/10" />
                  <span className="text-[9px] font-bold text-dark/20 uppercase tracking-[0.2em]">Verified Travelscapes</span>
                  <div className="w-1 h-1 rounded-full bg-black/10" />
                </div>
              </motion.div>
            )}

            {/* Refine Search */}
            <motion.div
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-dark rounded-3xl p-6 shadow-xl space-y-4"
            >
              <h3 className="font-serif font-bold text-xl text-white">Refine Search</h3>
              <div className="space-y-3">
                <input value={searchFrom} onChange={(e) => setSearchFrom(e.target.value)}
                  placeholder="Flying from… (city or IATA)"
                  className="w-full bg-white/10 border border-white/10 text-white placeholder:text-white/40 rounded-xl px-4 py-3 text-sm outline-none focus:border-accent/60 transition-colors" />
                <input value={searchDest} onChange={(e) => setSearchDest(e.target.value)}
                  placeholder="Destination…"
                  className="w-full bg-white/10 border border-white/10 text-white placeholder:text-white/40 rounded-xl px-4 py-3 text-sm outline-none focus:border-accent/60 transition-colors" />
                <input type="date" value={searchDate} onChange={(e) => setSearchDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full bg-white/10 border border-white/10 text-white/70 rounded-xl px-4 py-3 text-sm outline-none focus:border-accent/60 transition-colors" />
                <button onClick={handleRefine}
                  className="w-full bg-accent text-white py-3 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-accent/90 active:scale-95 transition-all">
                  Search Again
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ── Related Destinations ───────────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 pb-20 mt-12">
          <h2 className="text-3xl font-serif font-bold text-dark mb-8">You Might Also Love</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((d, i) => (
              <motion.div key={d.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * i, duration: 0.6 }}>
                <Link
                  href={`/search?destination=${encodeURIComponent(d.name)}&from=${encodeURIComponent(rawFrom)}&date=${rawDate}`}
                  className="group block bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={d.image} alt={d.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-4 text-white">
                      <p className="text-[10px] uppercase tracking-widest text-white/70">{d.country}</p>
                      <p className="font-serif font-bold text-lg">{d.name}</p>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <p className="text-xs text-dark/60 italic truncate mr-2">&ldquo;{d.tagline}&rdquo;</p>
                    <ChevronRight size={14} className="text-accent shrink-0 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page root with Suspense for useSearchParams ──────────────────────────────
export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#F6F6F6]">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-dark/60 font-medium">Finding your destination…</p>
        </div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}
