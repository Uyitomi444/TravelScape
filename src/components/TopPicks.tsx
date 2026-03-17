"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star, MapPin } from "lucide-react";

import Link from "next/link";

const topPicks = [
  {
    id: "amalfi-coast",
    name: "Amalfi Coast",
    location: "Italy",
    rating: 4.9,
    bestSeason: "May – September",
    highlight: "Dramatic cliffs meeting the turquoise Tyrrhenian Sea.",
    image: "/amalfi_coast_italy.png",
  },
  {
    id: "swiss-alps",
    name: "Swiss Alps",
    location: "Switzerland",
    rating: 5.0,
    bestSeason: "December – March",
    highlight: "Snow-capped peaks and world-class ski resorts.",
    image: "/swiss_alps_snow.png",
  },
  {
    id: "bora-bora",
    name: "Bora Bora",
    location: "French Polynesia",
    rating: 4.8,
    bestSeason: "April – November",
    highlight: "Luxurious overwater bungalows and coral reefs.",
    image: "/bora_bora_paradise.png",
  },
];

export default function TopPicks() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tight">
              Top Holiday <span className="italic block md:inline">Picks</span>
            </h2>
            <div className="h-1 w-24 bg-accent" />
          </div>
          <p className="max-w-md text-foreground/60 text-lg leading-relaxed italic">
            Curated destinations for our most discerning travelers. Discover the finest experiences the world has to offer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {topPicks.map((pick, idx) => (
            <motion.div
              key={pick.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 1 }}
              className="group"
            >
              <Link href={`/search?destination=${encodeURIComponent(pick.id)}`} className="block h-full cursor-pointer">
                <div className="relative aspect-video overflow-hidden rounded-2xl mb-8 group-hover:shadow-2xl group-hover:shadow-black/20 transition-all duration-500">
                  <Image
                    src={pick.image}
                    alt={pick.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    <Star className="text-sand fill-sand w-4 h-4" />
                    <span className="text-sm font-bold text-dark">{pick.rating}</span>
                  </div>
                </div>
                <div className="space-y-4 px-2">
                  <div className="flex items-center gap-2 text-accent text-xs uppercase tracking-widest font-bold">
                    <MapPin size={14} /> {pick.location}
                  </div>
                  <h3 className="text-3xl font-serif font-bold tracking-tight group-hover:text-accent transition-colors duration-300">
                    {pick.name}
                  </h3>
                  <div className="flex flex-col gap-2">
                    <span className="text-sm font-medium text-dark/40 uppercase tracking-widest">
                      Best Season: <span className="text-dark/80">{pick.bestSeason}</span>
                    </span>
                    <p className="text-foreground/70 leading-relaxed italic font-light">&quot;{pick.highlight}&quot;</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
