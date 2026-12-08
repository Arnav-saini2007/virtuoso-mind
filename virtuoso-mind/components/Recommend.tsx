"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Loader2 } from "lucide-react";
import { apiPost, ApiError } from "@/lib/api";
import { scrollToSection } from "@/lib/scrollToSection";

type RecommendResponse = {
  success: boolean;
  data: {
    recommendation: string;
    plan: string;
    next_step: string;
  };
};

const LEVELS = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

const fieldClass =
  "w-full rounded-lg border border-gray-700 bg-[#121826] p-3 focus:border-purple-500 focus:outline-none";

export default function Recommend() {
  const [problem, setProblem] = useState("");
  const [budget, setBudget] = useState("medium");
  const [urgency, setUrgency] = useState("medium");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RecommendResponse["data"] | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await apiPost<RecommendResponse>("/api/recommend", {
        problem,
        budget,
        urgency,
      });
      setResult(res.data);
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
      id="advisor"
      className="mx-auto max-w-3xl py-20"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="mb-10 text-center">
        <Sparkles className="mx-auto mb-3 h-8 w-8 text-purple-400" aria-hidden />
        <h2 className="mb-3 text-3xl font-semibold">Ask the AI Advisor</h2>
        <p className="text-gray-400">
          Describe your business challenge and get a tailored recommendation
          and plan in seconds.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="problem" className="mb-2 block text-sm text-gray-300">
            What do you need help with?
          </label>
          <textarea
            id="problem"
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            rows={4}
            maxLength={1000}
            required
            placeholder="e.g. I'm launching a D2C skincare brand and need a name, logo, and launch strategy..."
            className={fieldClass}
          />
          <p className="mt-1 text-right text-xs text-gray-500">
            {problem.length}/1000
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="budget" className="mb-2 block text-sm text-gray-300">
              Budget
            </label>
            <select
              id="budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className={fieldClass}
            >
              {LEVELS.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="urgency"
              className="mb-2 block text-sm text-gray-300"
            >
              Urgency
            </label>
            <select
              id="urgency"
              value={urgency}
              onChange={(e) => setUrgency(e.target.value)}
              className={fieldClass}
            >
              {LEVELS.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || problem.trim().length === 0}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 py-3 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Thinking...
            </>
          ) : (
            "Get Recommendation"
          )}
        </button>
      </form>

      {error && (
        <p
          role="alert"
          className="mt-6 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300"
        >
          {error}
        </p>
      )}

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 rounded-xl border border-purple-500/40 bg-[#121826] p-6"
          aria-live="polite"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-semibold">Your recommendation</h3>
            <span className="rounded-full bg-purple-500/20 px-3 py-1 text-sm text-purple-300">
              Suggested: {result.plan}
            </span>
          </div>

          <p className="whitespace-pre-wrap leading-relaxed text-gray-300">
            {result.recommendation}
          </p>

          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="mt-6 rounded-lg border border-gray-600 px-5 py-2 hover:bg-white/10"
          >
            {result.next_step}
          </button>
        </motion.div>
      )}
    </motion.section>
  );
}