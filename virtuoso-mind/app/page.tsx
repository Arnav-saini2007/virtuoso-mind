"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Lightbulb, Palette, Megaphone, FileText } from "lucide-react";


type Service = {
  name: string;
  price: number;
  days: number;
};

const services: Service[] = [
  { name: "Concept Development", price: 3000, days: 2 },
  { name: "Logo Design", price: 5000, days: 3 },
  { name: "Communication Strategy", price: 6000, days: 3 },
  { name: "Social Media Pack", price: 4000, days: 2 },
];

export default function Home() {
  const [selected, setSelected] = useState<Service[]>([]);

  const toggleService = (service: Service) => {
    setSelected((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  const totalPrice = selected.reduce((sum, s) => sum + s.price, 0);
  const totalDays = selected.reduce((sum, s) => sum + s.days, 5);
  const serviceData = [
  {
    title: "Strategy",
    desc: "Concept development, business direction, and positioning.",
    img: "/images/strategy.jpg",
  },
  {
    title: "Branding",
    desc: "Logo design, identity systems, and visual storytelling.",
    img: "/images/branding.jpg",
  },
  {
    title: "Communication",
    desc: "Messaging strategy, campaigns, and creative direction.",
    img: "/images/communication.jpg",
  },
  {
    title: "Content",
    desc: "Social media, documents, and marketing materials.",
    img: "/images/content.jpg",
  },
];
const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

useEffect(() => {
  const handleMouseMove = (e: MouseEvent) => {
    setMousePosition({
      x: e.clientX,
      y: e.clientY,
    });
  };

  window.addEventListener("mousemove", handleMouseMove);
  return () => window.removeEventListener("mousemove", handleMouseMove);
}, []);

  return (
    <main className="bg-[#0B0F1A] text-white min-h-screen p-6 relative">
      <div
  className="pointer-events-none fixed top-0 left-0 w-full h-full z-0"
  style={{
    background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(108,99,255,0.15), transparent 80%)`,
  }}
/>
       {/* GLOW BACKGROUND */}
  <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-r from-purple-500/10 to-blue-500/10 blur-3xl -z-10"></div>

      
      
      {/* NAVBAR */}
<nav className="sticky top-0 z-50 backdrop-blur-md bg-[#0B0F1A]/70 border-b border-gray-800 flex justify-between items-center px-6 py-4">
  <h1 className="text-xl font-bold">Virtuoso Mind</h1>
  <div className="flex gap-6 text-gray-300">
  <span
    onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
    className="cursor-pointer hover:text-white"
  >
    Services
  </span>

  <span
    onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
    className="cursor-pointer hover:text-white"
  >
    Pricing
  </span>

  <span
    onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
    className="cursor-pointer hover:text-white"
  >
    Contact
  </span>
</div>
</nav>

{/* HERO */}
<section className="flex flex-col md:flex-row items-center justify-between py-20">
  <div className="max-w-xl">
    <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
  Build Smarter Businesses.
  <br />
  Communicate Better Brands.
</h1>
    <p className="text-gray-400 mb-6 text-lg">
  Virtuoso Mind helps businesses grow with structured strategy, branding, and communication — all in one place.
</p>

    <div className="flex gap-4">
      <button
  onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
  className="relative overflow-hidden px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 group"
>
  <span className="relative z-10">View Plans</span>

  {/* HOVER OVERLAY */}
  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition duration-300"></div>
</button>
      <button
  onClick={() => document.getElementById("builder")?.scrollIntoView({ behavior: "smooth" })}
  className="relative overflow-hidden px-6 py-3 rounded-lg border border-gray-600 group"
>
  <span className="relative z-10 group-hover:text-white transition duration-300">
    Build Your Plan
  </span>

  {/* HOVER BACKGROUND */}
  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition duration-300"></div>
</button>
    </div>
  </div>

  {/* VISUAL SIDE */}
  <motion.div
  initial={{ opacity: 0, x: 100 }}
  animate={{ opacity: 1, x: 0 }}
  className="mt-12 md:mt-0"
>
  <div className="relative w-[350px] h-[350px] rounded-xl overflow-hidden">
    
    <Image
      src="/images/hero.jpg"
      alt="Indian startup team"
      fill
      className="object-cover"
    />

    {/* DARK OVERLAY */}
    <div className="absolute inset-0 bg-black/30"></div>

    {/* GRADIENT OVERLAY */}
    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F1A] via-transparent to-transparent"></div>

  </div>
</motion.div>
</section>
      {/* SERVICES */}
      <motion.section
  id="services"
  className="py-20"
  initial={{ opacity: 0.8 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.4 }}
>
  <h2 className="text-3xl font-semibold mb-12 text-center">
    What We Do
  </h2>

  <div className="grid md:grid-cols-2 gap-8">

    {serviceData.map((service, i) => (
      <motion.div
  key={i}
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ delay: i * 0.15, duration: 0.5 }}

  whileHover={{
    y: -8,
    scale: 1.02
  }}

  className="relative h-[220px] rounded-xl overflow-hidden border border-gray-700 group cursor-pointer transition-all duration-300 hover:shadow-[0_20px_60px_rgba(108,99,255,0.25)]"
>

        {/* DEFAULT DOODLE / GRADIENT */}
        <div className="absolute inset-0 overflow-hidden">

  {/* BASE GRADIENT */}
  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10"></div>

  {/* DOODLE SHAPE 1 */}
  <div className="absolute -top-10 -left-10 w-40 h-40 bg-purple-500/20 rounded-full blur-2xl"></div>

  {/* DOODLE SHAPE 2 */}
  <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl"></div>

  {/* DOODLE LINE */}
  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] bg-[length:20px_20px]"></div>

</div>

        {/* IMAGE (HIDDEN INITIALLY) */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
          <Image
            src={service.img}
            alt={service.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* CONTENT */}
        <div className="relative p-6 h-full flex flex-col justify-end">

          {/* TITLE */}
          <h3 className="text-2xl font-semibold mb-2 z-10">
            {service.title}
          </h3>
          <p className="text-gray-300 text-sm opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition duration-300">
  {service.desc}
</p>

          

        </div>

      </motion.div>
    ))}

  </div>
</motion.section>
      {/* PRICING PREVIEW */}
      <motion.section
  id="pricing"
  className="py-20 text-center"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>
  <h2 className="text-3xl font-semibold mb-12">
    Transparent Pricing
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

  {/* STARTER */}
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0 * 0.2, duration: 0.5 }}
    whileHover={{ scale: 1.05 }}
    className="bg-[#121826] p-8 rounded-xl border border-gray-700"
  >
    <h3 className="text-xl font-bold mb-4">Starter</h3>
    <p className="text-gray-400 mb-6">Best for early-stage founders</p>
    <p className="text-3xl font-bold mb-6">₹4,999</p>

    <ul className="text-gray-400 text-sm space-y-2 mb-6">
      <li>Logo Design</li>
      <li>Basic Brand Kit</li>
      <li>5 Social Media Posts</li>
    </ul>
  </motion.div>

  {/* GROWTH */}
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 1 * 0.2, duration: 0.5 }}
    whileHover={{ scale: 1.08 }}
    className="bg-[#121826] p-8 rounded-xl border border-purple-500 scale-105 shadow-lg"
  >
    <h3 className="text-xl font-bold mb-4">Growth</h3>
    <p className="text-gray-400 mb-6">Most popular</p>
    <p className="text-3xl font-bold mb-6">₹12,999</p>

    <ul className="text-gray-400 text-sm space-y-2 mb-6">
      <li>Everything in Starter</li>
      <li>Concept Development</li>
      <li>Communication Strategy</li>
    </ul>
  </motion.div>

  {/* PREMIUM */}
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 2 * 0.2, duration: 0.5 }}
    whileHover={{ scale: 1.05 }}
    className="bg-[#121826] p-8 rounded-xl border border-gray-700"
  >
    <h3 className="text-xl font-bold mb-4">Premium</h3>
    <p className="text-gray-400 mb-6">Full solution</p>
    <p className="text-3xl font-bold mb-6">₹29,999</p>

    <ul className="text-gray-400 text-sm space-y-2 mb-6">
      <li>Full Branding</li>
      <li>Business Strategy</li>
      <li>Content + Campaigns</li>
    </ul>
  </motion.div>

</div>

</motion.section>

  {/* CUSTOM BUILDER */}
      <motion.section
  id="builder"
  className="py-20"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>
  <h2 className="text-3xl font-semibold mb-12 text-center">
    Build Your Own Plan
  </h2>

  <div className="grid md:grid-cols-2 gap-10">

    {/* LEFT SIDE - SERVICES */}
    <div>
      <h3 className="text-xl font-semibold mb-6">Select Services</h3>

      {services.map((service, i) => (
        <div
          key={i}
          onClick={() => toggleService(service)}
          className={`flex justify-between items-center p-4 mb-4 rounded-lg cursor-pointer border transition 
          ${
            selected.includes(service)
              ? "border-purple-500 bg-purple-500/10"
              : "border-gray-700 bg-[#121826]"
          }`}
        >
          <span>{service.name}</span>
          <span>₹{service.price}</span>
        </div>
      ))}
    </div>

    {/* RIGHT SIDE - SUMMARY */}
    <div className="bg-[#121826] p-6 rounded-xl border border-gray-700 sticky top-10">
      <h3 className="text-xl font-semibold mb-4">Your Plan</h3>

      {selected.length === 0 ? (
        <p className="text-gray-400">No services selected</p>
      ) : (
        selected.map((s, i) => (
          <div key={i} className="flex justify-between mb-2">
            <span>{s.name}</span>
            <span>₹{s.price}</span>
          </div>
        ))
      )}

      <hr className="my-4 border-gray-700" />

      <div className="flex justify-between text-lg font-bold">
        <span>Total</span>
        <span>₹{totalPrice}</span>
      </div>

      <div className="text-gray-400 mt-2">
        Delivery: {totalDays} days
      </div>

      <button className="mt-6 w-full bg-gradient-to-r from-purple-500 to-blue-500 py-3 rounded-lg">
        Proceed
      </button>
    </div>

  </div>
</motion.section>
{/* FINAL CTA */}
<section className="py-20 text-center">
  <h2 className="text-3xl font-semibold mb-6">
    Ready to Build Your Business the Right Way?
  </h2>

  <p className="text-gray-400 mb-8">
    Start with a plan or create your own — designed for your business needs.
  </p>

  <div className="flex justify-center gap-4">
    <button
  onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
  className="relative overflow-hidden px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 group"
>
  <span className="relative z-10">View Plans</span>

  {/* HOVER OVERLAY */}
 <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition duration-300"></div>
</button>
    <button
  onClick={() => document.getElementById("builder")?.scrollIntoView({ behavior: "smooth" })}
  className="relative overflow-hidden px-6 py-3 rounded-lg border border-gray-600 group"
>
  <span className="relative z-10 group-hover:text-white transition duration-300">
    Build Your Plan
  </span>

  {/* HOVER BACKGROUND */}
  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition duration-300"></div>
</button>
  </div>
</section>

{/* FOOTER */}
{/* CONTACT FORM */}
<motion.section
  className="py-20 max-w-3xl mx-auto text-center"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>
  <h2 className="text-3xl font-semibold mb-6">
    Get in Touch
  </h2>

  <p className="text-gray-400 mb-10">
    Tell us about your business and we’ll help you build the right strategy.
  </p>

  <form className="space-y-6 text-left">

    <input
      type="text"
      placeholder="Your Name"
      className="w-full p-3 rounded-lg bg-[#121826] border border-gray-700 focus:outline-none focus:border-purple-500"
    />

    <input
      type="email"
      placeholder="Your Email"
      className="w-full p-3 rounded-lg bg-[#121826] border border-gray-700 focus:outline-none focus:border-purple-500"
    />

    <textarea
      placeholder="Tell us about your business..."
      rows={4}
      className="w-full p-3 rounded-lg bg-[#121826] border border-gray-700 focus:outline-none focus:border-purple-500"
    ></textarea>

    <button
      type="submit"
      className="w-full bg-gradient-to-r from-purple-500 to-blue-500 py-3 rounded-lg"
    >
      Send Message
    </button>

  </form>
</motion.section>
<footer id="contact" className="border-t border-gray-800 pt-10 pb-6 text-center text-gray-400 text-sm">
  <p className="mb-4 text-white font-semibold">Virtuoso Mind</p>

  <div className="flex justify-center gap-6 mb-4">
    <span className="hover:text-white cursor-pointer">Services</span>
    <span className="hover:text-white cursor-pointer">Pricing</span>
    <span className="hover:text-white cursor-pointer">Contact</span>
  </div>

  <p>© 2026 Virtuoso Mind. All rights reserved.</p>
</footer>
    </main>
  );
}