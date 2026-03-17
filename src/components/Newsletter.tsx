"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";

export default function Newsletter() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        <svg
          className="w-full h-full text-accent"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          stroke="currentColor"
          fill="none"
        >
          <path d="M0,50 Q25,55 50,50 T100,50" opacity="0.5" />
          <path d="M0,60 Q25,65 50,60 T100,60" opacity="0.3" />
          <path d="M0,40 Q25,45 50,40 T100,40" opacity="0.4" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10 space-y-12">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
           className="space-y-4"
        >
          <h2 className="text-4xl md:text-7xl font-serif font-bold tracking-tight text-dark leading-tight">
            Get Weekly Travel <span className="italic block md:inline text-accent">Inspiration</span>
          </h2>
          <p className="text-lg md:text-2xl font-light text-foreground/60 max-w-2xl mx-auto leading-relaxed">
            Join our exclusive community of world explorers and receive curated travel guides, hidden gems, and special offers directly in your inbox.
          </p>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1, delay: 0.5 }}
           className="bg-offwhite p-1 md:p-2 rounded-2xl md:rounded-full border border-dark/5 shadow-2xl flex flex-col md:flex-row max-w-2xl mx-auto gap-2 group transition-all duration-500 hover:border-accent/40"
        >
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 bg-transparent px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg placeholder:text-dark/20 text-dark outline-none transition-all duration-300 rounded-2xl md:rounded-full focus:bg-white focus:shadow-inner"
            required
          />
          <button className="w-full md:w-auto bg-dark text-white px-8 sm:px-10 py-4 sm:py-6 rounded-2xl md:rounded-full text-base sm:text-lg font-bold tracking-widest uppercase hover:bg-accent hover:shadow-xl hover:shadow-accent/20 transition-all duration-300 flex items-center justify-center gap-3 active:scale-95 group overflow-hidden relative">
             <span className="relative z-10 flex items-center gap-3">Subscribe <Send size={20} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
             <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </motion.div>

        <p className="text-sm font-medium text-foreground/30 uppercase tracking-[0.2em] animate-pulse">
           No spam. Only curated beauty.
        </p>
      </div>
    </section>
  );
}
