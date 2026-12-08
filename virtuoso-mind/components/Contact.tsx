"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  // Phase 1: placeholder handler. Phase 2 will send this to the backend.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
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
          className={inputClass}
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          className={inputClass}
        />
        <textarea
          name="message"
          placeholder="Tell us about your business..."
          rows={4}
          required
          className={inputClass}
        />

        <button
          type="submit"
          className="w-full rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 py-3"
        >
          Send Message
        </button>

        {submitted && (
          <p role="status" className="text-center text-green-400">
            Thanks! We’ll get back to you soon.
          </p>
        )}
      </form>
    </motion.section>
  );
}