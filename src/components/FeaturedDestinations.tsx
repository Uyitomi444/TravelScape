"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import Link from "next/link";

const destinations = [
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    image: "/bali_resort_lush.png",
    description: "Tropical landscapes and serene energy.",
  },
  {
    id: "santorini",
    name: "Santorini",
    country: "Greece",
    image: "/santorini_view_blue_sea.png",
    description: "Iconic white domes and blue sea views.",
  },
  {
    id: "kyoto",
    name: "Kyoto",
    country: "Japan",
    image: "/kyoto_temple_autumn.png",
    description: "Traditional temples and autumn colors.",
  },
  {
    id: "cape-town",
    name: "Cape Town",
    country: "South Africa",
    image: "/cape_town_mountain_ocean.png",
    description: "Majestic mountains meeting the ocean.",
  },
  {
    id: "maldives",
    name: "Maldives",
    country: "Maldives",
    image: "/maldives_overwater_villa_luxury.png",
    description: "Pristine overwater luxury villas.",
  },
];

export default function FeaturedDestinations() {
  return (
    <section id="destinations" className="py-24 md:py-32 px-6 md:px-12 bg-offwhite">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tight">
              Featured Destinations
            </h2>
            <div className="h-1 w-24 bg-accent" />
          </div>
          <p className="max-w-md text-foreground/60 text-lg leading-relaxed">
            Carefully curated experiences for those who seek the extraordinary. From secluded islands to vibrant cultural hubs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {destinations.map((dest, idx) => (
            <motion.div
              key={dest.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="group"
            >
              <Link href={`/search?destination=${encodeURIComponent(dest.id)}`} className="block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6 shadow-xl shadow-black/5 hover:shadow-black/20 focus-within:ring-2 focus-within:ring-accent transition-all duration-500">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex justify-between items-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="text-white">
                      <span className="text-xs uppercase tracking-[0.2em] font-semibold text-sand-100 opacity-80">{dest.country}</span>
                      <h3 className="text-2xl font-serif font-bold mt-1">{dest.name}</h3>
                    </div>
                    <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white transform scale-0 group-hover:scale-100 transition-transform duration-500">
                      <ArrowUpRight size={24} />
                    </div>
                  </div>
                </div>
              </Link>
              <div className="px-2 space-y-2">
                <p className="text-foreground/70 leading-relaxed italic">&quot;{dest.description}&quot;</p>
                <Link 
                  href={`/search?destination=${encodeURIComponent(dest.id)}`}
                  className="inline-flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-accent hover:gap-4 transition-all duration-300"
                >
                  Explore <ArrowUpRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
