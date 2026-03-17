"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    quote: "This platform helped me discover the most beautiful places I've ever visited. The travel guides are truly exceptional.",
    author: "Elena Rossi",
    country: "Italy",
    avatar: "/bali_resort_lush.png", // Using destination for now
  },
  {
    quote: "Expertly curated destinations that actually live up to the hype. TravelScape is my go-to for planning luxury escapes.",
    author: "James Mitchell",
    country: "United States",
    avatar: "/santorini_view_blue_sea.png", // Using destination for now
  },
  {
    quote: "The attention to detail in their destination reports is unmatched. A true magazine-style experience for explorers.",
    author: "Satoshi Tanaka",
    country: "Japan",
    avatar: "/kyoto_temple_autumn.png", // Using destination for now
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 bg-offwhite">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <Quote className="mx-auto w-12 h-12 text-accent/20" />
        
        <div className="relative min-h-[300px] flex items-center justify-center">
          <div className="w-full">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-12"
            >
              <h3 className="text-2xl md:text-3xl font-serif font-light leading-relaxed italic text-foreground/80">
                &quot;{testimonials[current].quote}&quot;
              </h3>
              
              <div className="flex items-center justify-center gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden shadow-xl ring-2 ring-white ring-offset-4 ring-offset-offwhite">
                  <Image
                    src={testimonials[current].avatar}
                    alt={testimonials[current].author}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="text-left">
                  <p className="font-bold text-dark text-lg font-serif tracking-tight">{testimonials[current].author}</p>
                  <p className="text-sm font-medium text-accent uppercase tracking-widest">{testimonials[current].country}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-8 pt-8">
          <button
            onClick={prev}
            className="p-4 rounded-full border border-dark/10 hover:border-dark hover:bg-dark hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-200"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <div
                key={idx}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  idx === current ? "bg-accent w-8" : "bg-dark/10"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="p-4 rounded-full border border-dark/10 hover:border-dark hover:bg-dark hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-200"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
