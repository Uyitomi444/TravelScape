"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, Trash2, ArrowRight, Plane } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useFavorites } from "@/context/FavoritesContext";
import { destinations } from "@/lib/destinations";

export default function BucketListDrawer({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const { favorites, toggleFavorite } = useFavorites();
  
  const savedDestinations = favorites
    .map(id => destinations[id])
    .filter(Boolean);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-black/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="text-accent fill-accent" size={20} />
                <h2 className="text-xl font-serif font-bold text-dark">Your Bucket List</h2>
                <span className="bg-accent/10 text-accent text-xs font-bold px-2 py-0.5 rounded-full ml-1">
                  {savedDestinations.length}
                </span>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-black/5 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {savedDestinations.length === 0 ? (
                <div className="h-64 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-black/5 rounded-full flex items-center justify-center text-dark/20">
                    <Heart size={32} />
                  </div>
                  <div>
                    <p className="font-bold text-dark">Nothing saved yet</p>
                    <p className="text-sm text-dark/40">Start exploring and heart your favorite spots!</p>
                  </div>
                </div>
              ) : (
                savedDestinations.map((dest) => (
                  <div 
                    key={dest.id}
                    className="group relative bg-[#F6F6F6] rounded-2xl p-3 flex gap-4 border border-black/5 hover:bg-white hover:shadow-lg transition-all"
                  >
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                      <Image 
                        src={dest.image} 
                        alt={dest.name} 
                        fill 
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                      <p className="text-[10px] uppercase tracking-widest text-dark/40 font-bold">{dest.country}</p>
                      <h3 className="font-serif font-bold text-lg text-dark truncate">{dest.name}</h3>
                      <Link 
                        href={`/search?destination=${encodeURIComponent(dest.name)}`}
                        onClick={onClose}
                        className="text-xs text-accent font-semibold flex items-center gap-1 group-hover:gap-2 transition-all mt-1"
                      >
                        Plan Trip <ArrowRight size={10} />
                      </Link>
                    </div>
                    <button 
                      onClick={() => toggleFavorite(dest.id)}
                      className="p-2 self-center hover:bg-red-50 text-dark/20 hover:text-red-500 transition-colors rounded-lg"
                      title="Remove from bucket list"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {savedDestinations.length > 0 && (
              <div className="p-6 border-t border-black/5 bg-[#F6F6F6]/50">
                <button className="w-full bg-dark text-white py-4 rounded-xl flex items-center justify-center gap-2 font-bold hover:bg-dark/90 transition-all active:scale-95 group">
                  <Plane size={18} className="group-hover:translate-x-1 transition-transform" />
                  Compare All Destinations
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
