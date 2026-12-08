import CursorGlow from "@/components/CursorGlow";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import ParallaxBackground from "@/components/ParallaxBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Recommend from "@/components/Recommend";
import Builder from "@/components/Builder";
import Cta from "@/components/Cta";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative isolate min-h-screen bg-[#0B0F1A] p-6 text-white">
      <SmoothScroll />
      <ScrollProgress />
      <ParallaxBackground />
      <CursorGlow />

      <Navbar />
      <Hero />
      <Services />
      <Pricing />
      <Recommend />
      <Builder />
      <Cta />
      <Contact />
      <Footer />
    </main>
  );
}