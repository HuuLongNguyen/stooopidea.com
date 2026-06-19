"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { getSupabase, type DbProduct } from "@/lib/supabase";
import { getVoterId } from "@/lib/voterId";
import ProductSvg from "@/components/ProductSvg";

function UselessnessBadge({ score }: { score: number }) {
  const { t } = useLanguage();

  const color =
    score >= 9
      ? "bg-red-500/20 text-red-400 border-red-500/30"
      : score >= 7
        ? "bg-orange-500/20 text-orange-400 border-orange-500/30"
        : score >= 5
          ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
          : "bg-green-500/20 text-green-400 border-green-500/30";

  const threshold = score >= 9 ? 9 : score >= 7 ? 7 : score >= 5 ? 5 : 0;
  const label = t.scoreLabels[threshold];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium ${color}`}
    >
      <span className="font-bold">{score}/10</span>
      <span className="opacity-80">{label}</span>
    </span>
  );
}

type Props = {
  product: DbProduct;
  initialVoted: boolean;
};

export default function ProductCard({ product, initialVoted }: Props) {
  const { lang, t } = useLanguage();
  const [voteCount, setVoteCount] = useState(product.vote_count);
  const [voted, setVoted] = useState(initialVoted);
  const [pending, setPending] = useState(false);

  async function handleVote() {
    if (pending) return;
    setPending(true);

    // Optimistic update
    const nextVoted = !voted;
    setVoted(nextVoted);
    setVoteCount((c) => (nextVoted ? c + 1 : c - 1));

    try {
      const supabase = getSupabase();
      const voterId = getVoterId();

      if (nextVoted) {
        const { error } = await supabase
          .from("votes")
          .insert({ product_id: product.id, voter_id: voterId });
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("votes")
          .delete()
          .eq("product_id", product.id)
          .eq("voter_id", voterId);
        if (error) throw error;
      }
    } catch {
      // Revert optimistic update on failure
      setVoted(!nextVoted);
      setVoteCount((c) => (nextVoted ? c - 1 : c + 1));
    } finally {
      setPending(false);
    }
  }

  return (
    <article className="flex flex-col rounded-xl border border-gray-800 bg-gray-900 overflow-hidden transition-colors hover:border-gray-700">
      {/* Inline SVG thumbnail */}
      <div className="h-40 w-full overflow-hidden border-b border-gray-800">
        <ProductSvg svgKey={product.svg_key} className="h-full w-full" />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-base font-semibold text-gray-100 leading-snug line-clamp-2">
            {lang === "en" ? product.name_en : product.name_vi}
          </h2>
          <button
            onClick={handleVote}
            disabled={pending}
            className={`flex flex-shrink-0 flex-col items-center justify-center rounded-lg border px-2.5 py-1.5 text-sm font-semibold transition-colors disabled:opacity-60 ${
              voted
                ? "border-indigo-500 bg-indigo-500/20 text-indigo-400"
                : "border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600 hover:text-gray-300"
            }`}
            aria-label={voted ? "Remove upvote" : "Upvote"}
          >
            <svg
              className={`h-3.5 w-3.5 ${voted ? "text-indigo-400" : "text-gray-500"}`}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 4l8 8H4z" />
            </svg>
            {voteCount}
          </button>
        </div>

        <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed flex-1">
          {lang === "en" ? product.description_en : product.description_vi}
        </p>

        <div className="flex items-center justify-between pt-1">
          <UselessnessBadge score={product.uselessness_score} />
          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-500 hover:text-gray-300 transition-colors underline underline-offset-2"
          >
            {t.visit}
          </a>
        </div>
      </div>
    </article>
  );
}
