"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { services, BASE_DAYS } from "@/lib/data";

export default function Builder() {
  const [selectedNames, setSelectedNames] = useState<string[]>([]);

  const toggleService = (name: string) => {
    setSelectedNames((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  const selected = services.filter((s) => selectedNames.includes(s.name));
  const totalPrice = selected.reduce((sum, s) => sum + s.price, 0);
  const totalDays = selected.reduce((sum, s) => sum + s.days, BASE_DAYS);

  return (
    <motion.section
      id="builder"
      className="py-20"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="mb-12 text-center text-3xl font-semibold">
        Build Your Own Plan
      </h2>

      <div className="grid gap-10 md:grid-cols-2">
        {/* Left: service list */}
        <div>
          <h3 className="mb-6 text-xl font-semibold">Select Services</h3>

          {services.map((service) => {
            const isSelected = selectedNames.includes(service.name);
            return (
              <button
                key={service.name}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleService(service.name)}
                className={`mb-4 flex w-full cursor-pointer items-center justify-between rounded-lg border p-4 text-left transition ${
                  isSelected
                    ? "border-purple-500 bg-purple-500/10"
                    : "border-gray-700 bg-[#121826]"
                }`}
              >
                <span>{service.name}</span>
                <span>₹{service.price.toLocaleString("en-IN")}</span>
              </button>
            );
          })}
        </div>

        {/* Right: summary */}
        <div className="h-fit rounded-xl border border-gray-700 bg-[#121826] p-6 md:sticky md:top-24">
          <h3 className="mb-4 text-xl font-semibold">Your Plan</h3>

          {selected.length === 0 ? (
            <p className="text-gray-400">No services selected</p>
          ) : (
            selected.map((s) => (
              <div key={s.name} className="mb-2 flex justify-between">
                <span>{s.name}</span>
                <span>₹{s.price.toLocaleString("en-IN")}</span>
              </div>
            ))
          )}

          <hr className="my-4 border-gray-700" />

          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>₹{totalPrice.toLocaleString("en-IN")}</span>
          </div>

          <div className="mt-2 text-gray-400">Delivery: {totalDays} days</div>

          <button
            type="button"
            disabled={selected.length === 0}
            className="mt-6 w-full rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 py-3 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Proceed
          </button>
        </div>
      </div>
    </motion.section>
  );
}