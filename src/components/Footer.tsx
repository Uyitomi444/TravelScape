import Link from "next/link";
import { Instagram, Youtube, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-24 md:py-32 px-12 md:px-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-16 md:gap-32">
        <div className="space-y-12 flex-1">
          <Link href="/" className="text-4xl md:text-6xl font-serif font-bold tracking-tight text-white hover:text-sand transition-colors duration-300">
            TravelScape
          </Link>
          <p className="text-xl md:text-2xl font-light text-white/50 max-w-sm leading-relaxed italic">
            &quot;Explore the extraordinary and rediscover the world through our curated experiences.&quot;
          </p>
          <div className="flex gap-8">
            <Link href="#" className="p-4 rounded-full border border-white/10 hover:border-accent hover:bg-accent/10 transition-all duration-300 group">
              <Instagram className="w-6 h-6 group-hover:scale-125 transition-transform" />
            </Link>
            <Link href="#" className="p-4 rounded-full border border-white/10 hover:border-accent hover:bg-accent/10 transition-all duration-300 group">
              <Youtube className="w-6 h-6 group-hover:scale-125 transition-transform" />
            </Link>
            <Link href="#" className="p-4 rounded-full border border-white/10 hover:border-accent hover:bg-accent/10 transition-all duration-300 group">
              <Twitter className="w-6 h-6 group-hover:scale-125 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24 flex-1">
          <div className="space-y-6">
            <h4 className="text-sm font-bold tracking-widest uppercase text-sand/50">Discover</h4>
            <div className="flex flex-col gap-4">
              <Link href="#destinations" className="text-lg hover:text-sand transition-colors duration-200">Destinations</Link>
              <Link href="#guides" className="text-lg hover:text-sand transition-colors duration-200">Travel Guides</Link>
              <Link href="#" className="text-lg hover:text-sand transition-colors duration-200">Trip Planner</Link>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="text-sm font-bold tracking-widest uppercase text-sand/50">Company</h4>
            <div className="flex flex-col gap-4">
              <Link href="#about" className="text-lg hover:text-sand transition-colors duration-200">About</Link>
              <Link href="#" className="text-lg hover:text-sand transition-colors duration-200">Press</Link>
              <Link href="#" className="text-lg hover:text-sand transition-colors duration-200">Careers</Link>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="text-sm font-bold tracking-widest uppercase text-sand/50">Contact</h4>
            <div className="flex flex-col gap-4">
              <Link href="#contact" className="text-lg hover:text-sand transition-colors duration-200">Get in Touch</Link>
              <Link href="#" className="text-lg hover:text-sand transition-colors duration-200">Support</Link>
              <Link href="#" className="text-lg hover:text-sand transition-colors duration-200">Newsletter</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 md:mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-white/30 text-xs font-bold tracking-[0.3em] uppercase">
        <p>&copy; 2026 TravelScape. All Rights Reserved.</p>
        <div className="flex gap-8">
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
