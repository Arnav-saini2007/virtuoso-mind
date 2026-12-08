"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { serviceCards } from "@/lib/data";
import TiltCard from "@/components/TiltCard";

export default function Services() {
  return (
    <motion.section
      id="services"
      className="py-20"
      initial={{ opacity: 0.8 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="mb-12 text-center text-3xl font-semibold">What We Do</h2>

      <div className="grid gap-8 md:grid-cols-2">
        {serviceCards.map((service, i) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
            >
              <TiltCard className="group relative h-[220px] cursor-pointer overflow-hidden rounded-xl border border-gray-700 transition-shadow duration-300 hover:shadow-[0_20px_60px_rgba(108,99,255,0.25)]">
                {/* Default gradient / doodle layer */}
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10" />
                  <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-purple-500/20 blur-2xl" />
                  <div className="absolute bottom-0 right-0 h-32 w-32 rounded-full bg-blue-500/20 blur-2xl" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] bg-[length:20px_20px] opacity-10" />
                </div>

                {/* Image shown on hover */}
                <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                  <Image
                    src={service.img}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/60" />
                </div>

                {/* Content */}
                <div className="relative flex h-full flex-col justify-end p-6">
                  <Icon className="mb-3 h-7 w-7 text-purple-400" aria-hidden />
                  <h3 className="z-10 mb-2 text-2xl font-semibold">
                    {service.title}
                  </h3>
                  <p className="translate-y-4 text-sm text-gray-300 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {service.desc}
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}