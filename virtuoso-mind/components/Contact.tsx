"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { apiPost, ApiError } from "@/lib/api";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    // Grab the form now: currentTarget is null after the await below.
    const form = e.currentTarget;
    const data = new FormData(form);

    setLoading(true);
    setError(null);
    setSubmitted(false);

    try {
      await apiPost("/api/contact", {
        name: data.get("name"),
        email: data.get("email"),
        message: data.get("message"),
      });
      setSubmitted(true);
      form.reset();
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-700 bg-[#121826] p-3 focus:border-purple-500 focus:outline-none";

  return (
    <motion.section
      id="contact"
      className="mx-auto max-w-3xl py-20 text-center"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="mb-6 text-3xl font-semibold">Get in Touch</h2>

      <p className="mb-10 text-gray-400">
        Tell us about your business and we’ll help you build the right strategy.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6 text-left">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          maxLength={100}
          className={inputClass}
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          maxLength={254}
          className={inputClass}
        />
        <textarea
          name="message"
          placeholder="Tell us about your business..."
          rows={4}
          required
          maxLength={2000}
          className={inputClass}
        />

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 py-3 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Sending...
            </>
          ) : (
            "Send Message"
          )}
        </button>

        {submitted && (
          <p role="status" className="text-center text-green-400">
            Thanks! We’ll get back to you soon.
          </p>
        )}

        {error && (
          <p role="alert" className="text-center text-red-400">
            {error}
          </p>
        )}
      </form>
    </motion.section>
  );
}