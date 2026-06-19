"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { getSupabase, type DbProduct } from "@/lib/supabase";
import { randomSvgKey } from "@/lib/mockData";

type Props = {
  onClose: () => void;
  onSuccess: (product: DbProduct) => void;
};

export default function SubmitModal({ onClose, onSuccess }: Props) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [score, setScore] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  function handleOverlayClick(e: React.MouseEvent) {
    if (e.target === overlayRef.current) onClose();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);

    try {
      const supabase = getSupabase();
      const { data, error } = await supabase
        .from("products")
        .insert({
          name_en: name,
          name_vi: name, // bilingual input not yet in the form
          url,
          description_en: "",
          description_vi: "",
          uselessness_score: score,
          svg_key: randomSvgKey(),
        })
        .select()
        .single();

      if (error || !data) throw error ?? new Error("Submission failed");

      const product: DbProduct = { ...(data as DbProduct), vote_count: 0 };
      onSuccess(product);
      onClose();
    } catch (err) {
      setSubmitError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  const scoreColor =
    score >= 9
      ? "text-red-400"
      : score >= 7
        ? "text-orange-400"
        : score >= 5
          ? "text-yellow-400"
          : "text-green-400";

  const threshold = score >= 9 ? 9 : score >= 7 ? 7 : score >= 5 ? 5 : 0;
  const scoreLabel = t.scoreLabels[threshold];

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
    >
      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-900 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-800 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-100">
              {t.modalTitle}
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">{t.modalSubtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-800 hover:text-gray-300 transition-colors"
            aria-label="Close modal"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 px-6 py-5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="project-name"
              className="text-sm font-medium text-gray-300"
            >
              {t.modalNameLabel}
            </label>
            <input
              id="project-name"
              type="text"
              required
              placeholder={t.modalNamePlaceholder}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3.5 py-2.5 text-sm text-gray-100 placeholder-gray-600 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="project-url"
              className="text-sm font-medium text-gray-300"
            >
              {t.modalUrlLabel}
            </label>
            <input
              id="project-url"
              type="url"
              required
              placeholder={t.modalUrlPlaceholder}
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3.5 py-2.5 text-sm text-gray-100 placeholder-gray-600 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="uselessness"
                className="text-sm font-medium text-gray-300"
              >
                {t.modalUselessnessLabel}
              </label>
              <span className={`text-sm font-semibold ${scoreColor}`}>
                {score}/10 — {scoreLabel}
              </span>
            </div>
            <input
              id="uselessness"
              type="range"
              min={1}
              max={10}
              value={score}
              onChange={(e) => setScore(Number(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-600">
              <span>{t.modalScaleMin}</span>
              <span>{t.modalScaleMax}</span>
            </div>
          </div>

          {submitError && (
            <p className="text-xs text-red-400 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2">
              {submitError}
            </p>
          )}

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="flex-1 rounded-lg border border-gray-700 bg-gray-800 px-4 py-2.5 text-sm font-medium text-gray-400 hover:bg-gray-700 hover:text-gray-200 transition-colors disabled:opacity-50"
            >
              {t.modalCancel}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors disabled:opacity-50"
            >
              {submitting ? "…" : t.modalSubmit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
