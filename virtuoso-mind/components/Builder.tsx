"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { services, BASE_DAYS } from "@/lib/data";
import { apiPost, ApiError } from "@/lib/api";
import { scrollToSection } from "@/lib/scrollToSection";

type QuoteResponse = {
  success: boolean;
  data: {
    reference: string;
    services: string[];
    totalPrice: number;
    totalDays: number;
  };
};

export default function Builder() {
  const [selectedNames, setSelectedNames] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [quote, setQuote] = useState<QuoteResponse["data"] | null>(null);

  const toggleService = (name: string) => {
    setQuote(null);
    setError(null);
    setSelectedNames((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  const selected = services.filter((s) => selectedNames.includes(s.name));
  const totalPrice = selected.reduce((sum, s) => sum + s.price, 0);
  const totalDays = selected.reduce((sum, s) => sum + s.days, BASE_DAYS);

  const handleProceed = async () => {
    if (loading || selected.length === 0) return;

    setLoading(true);
    setError(null);

    try {
      const res = await apiPost<QuoteResponse>("/api/quote", {
        services: selectedNames,
      });
      setQuote(res.data);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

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
                className={`mb-4 flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border p-4 text-left transition ${
                  isSelected
                    ? "border-purple-500 bg-purple-500/10"
                    : "border-gray-700 bg-[#121826]"
                }`}
              >
                <span>{service.name}</span>
                <span className="shrink-0">
                  ₹{service.price.toLocaleString("en-IN")}
                </span>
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
              <div key={s.name} className="mb-2 flex justify-between gap-3">
                <span>{s.name}</span>
                <span className="shrink-0">
                  ₹{s.price.toLocaleString("en-IN")}
                </span>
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
            onClick={handleProceed}
            disabled={selected.length === 0 || loading || quote !== null}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 py-3 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                Sending...
              </>
            ) : (
              "Proceed"
            )}
          </button>

          {error && (
            <p
              role="alert"
              className="mt-4 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300"
            >
              {error}
            </p>
          )}

          {quote && (
            <div
              aria-live="polite"
              className="mt-4 rounded-lg border border-green-500/40 bg-green-500/10 p-4 text-sm text-green-300"
            >
              <p className="font-semibold">Quote saved. Ref: {quote.reference}</p>
              <p className="mt-1">
                ₹{quote.totalPrice.toLocaleString("en-IN")} • {quote.totalDays}{" "}
                days
              </p>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="mt-3 underline hover:text-green-200"
              >
                Contact us to confirm
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}