"use client";

import { scrollToSection } from "@/lib/scrollToSection";

export default function Cta() {
  return (
    <section className="py-20 text-center">
      <h2 className="mb-6 text-3xl font-semibold">
        Ready to Build Your Business the Right Way?
      </h2>

      <p className="mb-8 text-gray-400">
        Start with a plan or create your own — designed for your business needs.
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={() => scrollToSection("pricing")}
          className="group relative overflow-hidden rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-3"
        >
          <span className="relative z-10">View Plans</span>
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 transition duration-300 group-hover:opacity-100" />
        </button>

        <button
          type="button"
          onClick={() => scrollToSection("builder")}
          className="group relative overflow-hidden rounded-lg border border-gray-600 px-6 py-3"
        >
          <span className="relative z-10">Build Your Plan</span>
          <div className="absolute inset-0 bg-white/10 opacity-0 transition duration-300 group-hover:opacity-100" />
        </button>
      </div>
    </section>
  );
}