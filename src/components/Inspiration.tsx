"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Inspiration() {
  return (
    <section id="guides" className="py-24 md:py-32 px-12 md:px-24 bg-offwhite border-b border-sand/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-32">
        <div className="flex-1 space-y-8">
          <motion.h2 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-8xl font-serif font-bold leading-tight"
          >
            Travel is <span className="italic block md:inline">more than</span> visiting places.
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="h-1 bg-accent transform origin-left"
          />
          <h2 className="text-4xl md:text-6xl font-serif font-light text-foreground/60 italic leading-tight">
            It’s about experiencing the world.
          </h2>
        </div>
        <div className="flex-1 space-y-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="space-y-6"
          >
            <p className="text-xl md:text-2xl font-light text-foreground/80 leading-relaxed max-w-lg">
              We believe travel is the ultimate form of self-discovery. Each journey we curate is designed to provoke curiosity, build empathy, and create memories that resonate for a lifetime.
            </p>
            <p className="text-lg text-foreground/60 leading-relaxed max-w-md">
              From the quiet rustle of Balinese palms to the crisp air of the Swiss Alps, our guides help you find the soul of every destination.
            </p>
          </motion.div>
          <Link href="#destinations" className="block w-fit">
            <motion.button 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.6 }}
              className="group flex items-center gap-6 text-2xl font-serif font-bold italic text-accent hover:gap-10 transition-all duration-300"
            >
              View Featured Destinations <ArrowRight size={32} />
            </motion.button>
          </Link>
        </div>
      </div>
    </section>
  );
}
