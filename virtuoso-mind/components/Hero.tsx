"use client";

import dynamic from "next/dynamic";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { scrollToSection } from "@/lib/scrollToSection";

// Loaded only in the browser, after the page is interactive.
const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full animate-pulse rounded-xl bg-white/5" />
  ),
});

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 600], [0, -50]);

  return (
    <section className="flex flex-col items-center justify-between gap-10 py-20 md:flex-row">
      <motion.div
        style={reduceMotion ? undefined : { y: textY }}
        className="max-w-xl"
      >
        <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
          Simply Smart Solutions.
        </h1>
        <p className="mb-6 text-lg text-gray-400">
          Virtuoso Mind helps businesses grow with structured strategy,
          branding, and communication — all in one place.
        </p>

        <div className="flex flex-wrap gap-4">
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
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[420px]"
      >
        <div className="relative aspect-square w-full">
          {reduceMotion ? (
            <div className="relative h-full w-full overflow-hidden rounded-xl">
              <Image
                src="/images/hero.jpg"
                alt="Indian startup team"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F1A] via-transparent to-transparent" />
            </div>
          ) : (
            <HeroScene />
          )}
        </div>
      </motion.div>
    </section>
  );
}