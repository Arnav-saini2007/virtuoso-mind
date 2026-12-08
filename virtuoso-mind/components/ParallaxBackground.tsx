"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function ParallaxBackground() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 4000], [0, -300]);
  const y2 = useTransform(scrollY, [0, 4000], [0, -700]);
  const y3 = useTransform(scrollY, [0, 4000], [0, -1100]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <motion.div
        style={{ y: y1 }}
        className="absolute -left-24 top-[10vh] h-96 w-96 rounded-full bg-purple-600/20 blur-3xl"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute -right-24 top-[50vh] h-[28rem] w-[28rem] rounded-full bg-blue-600/20 blur-3xl"
      />
      <motion.div
        style={{ y: y3 }}
        className="absolute left-1/3 top-[90vh] h-80 w-80 rounded-full bg-fuchsia-600/15 blur-3xl"
      />
    </div>
  );
}