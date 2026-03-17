import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedDestinations from "@/components/FeaturedDestinations";
import Categories from "@/components/Categories";
import Inspiration from "@/components/Inspiration";
import TopPicks from "@/components/TopPicks";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-offwhite">
      {/* Decorative ambient blobs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[80rem] h-[80rem] bg-accent/5 rounded-full blur-[10rem] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[60rem] h-[60rem] bg-sand/5 rounded-full blur-[8rem] translate-y-1/2 -translate-x-1/2" />
      </div>

      <Navbar />

      <div className="relative z-10">
        <Hero />
        <FeaturedDestinations />
        <Categories />
        <Inspiration />
        <TopPicks />
        <Testimonials />
        <Newsletter />
        <Footer />
      </div>


    </main>
  );
}
