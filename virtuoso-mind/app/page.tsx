import CursorGlow from "@/components/CursorGlow";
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
    <main className="relative min-h-screen bg-[#0B0F1A] p-6 text-white">
      <CursorGlow />

      {/* Glow background */}
      <div className="absolute left-0 top-0 -z-10 h-[500px] w-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 blur-3xl" />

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