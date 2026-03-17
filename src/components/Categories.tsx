"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const categories = [
  { name: "Beach Escapes", tag: "beach", image: "/beach_escape.png" },
  { name: "Mountain Adventures", tag: "nature", image: "/mountain_adventure.png" },
  { name: "City Breaks", tag: "urban", image: "/city_break.png" },
  { name: "Nature Retreats", tag: "nature", image: "/bali_resort_lush.png" },
  { name: "Island Destinations", tag: "islands", image: "/maldives_overwater_villa_luxury.png" },
  { name: "Cultural Experiences", tag: "culture", image: "/kyoto_temple_autumn.png" },
];

export default function Categories() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-dark">
      <div className="max-w-7xl mx-auto mb-16 space-y-4">
        <h2 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight">
          Where Do You <span className="italic block md:inline">Want To Go?</span>
        </h2>
        <div className="h-1 w-24 bg-sand" />
      </div>

      <div className="relative overflow-x-auto scrollbar-hide pb-12 cursor-grab active:cursor-grabbing">
        <div className="flex gap-6 md:gap-8 w-max px-2">
          {categories.map((cat, idx) => (
            <Link 
              key={cat.name} 
              href={`/search?tag=${cat.tag}&title=${encodeURIComponent(cat.name)}`}
              className="block"
            >
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
                className="relative w-64 md:w-80 h-96 md:h-[30rem] overflow-hidden rounded-2xl group shadow-2xl shadow-black/40"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:via-black/40 transition-all duration-500" />
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <h3 className="text-white text-2xl md:text-3xl font-serif font-bold text-center tracking-tight group-hover:scale-110 transition-transform duration-500">
                    {cat.name}
                  </h3>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
