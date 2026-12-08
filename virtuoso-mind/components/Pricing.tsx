"use client";

import { motion } from "framer-motion";
import { plans } from "@/lib/data";
import TiltCard from "@/components/TiltCard";

export default function Pricing() {
  return (
    <motion.section
      id="pricing"
      className="py-20 text-center"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="mb-12 text-3xl font-semibold">Transparent Pricing</h2>

      <div className="grid gap-8 md:grid-cols-3">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.5 }}
          >
            <TiltCard
              className={`rounded-xl bg-[#121826] p-8 ${
                plan.highlighted
                  ? "border border-purple-500 shadow-lg md:scale-105"
                  : "border border-gray-700"
              }`}
            >
              <h3 className="mb-4 text-xl font-bold">{plan.name}</h3>
              <p className="mb-6 text-gray-400">{plan.tagline}</p>
              <p className="mb-6 text-3xl font-bold">{plan.price}</p>

              <ul className="mb-6 space-y-2 text-sm text-gray-400">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}