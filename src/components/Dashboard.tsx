"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import SubmitModal from "@/components/SubmitModal";
import { useLanguage } from "@/context/LanguageContext";
import { getSupabase, type DbProduct } from "@/lib/supabase";
import { getVoterId } from "@/lib/voterId";

function LanguageToggle() {
  const { lang, toggle } = useLanguage();
  return (
    <button
      onClick={toggle}
      className="flex items-center gap-1.5 rounded-lg border border-gray-700 bg-gray-800 px-3 py-1.5 text-sm font-medium text-gray-300 hover:border-gray-600 hover:text-gray-100 transition-colors"
      title={lang === "en" ? "Switch to Vietnamese" : "Chuyển sang tiếng Anh"}
    >
      <span className="text-base leading-none">
        {lang === "en" ? "🇻🇳" : "🇬🇧"}
      </span>
      <span className="font-mono text-xs tracking-wider">
        {lang === "en" ? "VI" : "EN"}
      </span>
    </button>
  );
}

export default function Dashboard() {
  const { t } = useLanguage();

  const [products, setProducts] = useState<DbProduct[]>([]);
  const [votedIds, setVotedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);

      let supabase;
      try {
        supabase = getSupabase();
      } catch (err) {
        setError((err as Error).message);
        setLoading(false);
        return;
      }

      const [{ data: prods, error: prodErr }, { data: votes, error: voteErr }] =
        await Promise.all([
          supabase
            .from("products_with_votes")
            .select("*")
            .order("vote_count", { ascending: false }),
          supabase
            .from("votes")
            .select("product_id")
            .eq("voter_id", getVoterId()),
        ]);

      if (prodErr || voteErr) {
        setError((prodErr ?? voteErr)?.message ?? "Failed to load");
        setLoading(false);
        return;
      }

      setProducts((prods as DbProduct[]) ?? []);
      setVotedIds(new Set(votes?.map((v) => v.product_id) ?? []));
      setLoading(false);
    }

    load();
  }, []);

  function handleNewProduct(product: DbProduct) {
    setProducts((prev) => [product, ...prev]);
  }

  const totalVotes = products.reduce((s, p) => s + p.vote_count, 0);
  const avgUselessness =
    products.length > 0
      ? (
          products.reduce((s, p) => s + p.uselessness_score, 0) /
          products.length
        ).toFixed(1)
      : "—";

  return (
    <main className="flex flex-col min-h-screen bg-gray-950">
      {/* ── Header ── */}
      <header className="sticky top-0 z-40 border-b border-gray-800 bg-gray-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-100">
              {t.siteTitle}{" "}
              <span className="text-gray-600 font-normal text-sm">
                {t.siteTagline}
              </span>
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">{t.siteSubtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <button
              onClick={() => setModalOpen(true)}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
            >
              {t.submitButton}
            </button>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="border-b border-gray-800 bg-gray-900/40 px-4 py-12 text-center sm:px-6">
        <div className="mx-auto max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-400">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
            {t.heroBadge}
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-gray-100 sm:text-4xl">
            {t.heroLine1}{" "}
            <span className="text-indigo-400 italic">{t.heroHighlight}</span>
            {t.heroLine2 ? <> {t.heroLine2}</> : null}
          </h2>
          <p className="mt-4 text-sm text-gray-500 leading-relaxed">
            {t.heroSubtitle}
          </p>

          {/* Stats bar */}
          <div className="mt-8 flex items-center justify-center gap-8 rounded-xl border border-gray-800 bg-gray-900 px-6 py-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-100">
                {loading ? "—" : products.length}
              </div>
              <div className="text-xs text-gray-500 mt-0.5">
                {t.statsProjects}
              </div>
            </div>
            <div className="h-8 w-px bg-gray-800" />
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-100">
                {loading ? "—" : totalVotes.toLocaleString()}
              </div>
              <div className="text-xs text-gray-500 mt-0.5">
                {t.statsUpvotes}
              </div>
            </div>
            <div className="h-8 w-px bg-gray-800" />
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-400">
                {loading ? "—" : avgUselessness}
                {!loading && products.length > 0 && (
                  <span className="text-lg text-gray-600">/10</span>
                )}
              </div>
              <div className="text-xs text-gray-500 mt-0.5">
                {t.statsAvgLabel}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Grid ── */}
      <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
            {t.allProjects}
          </h3>
          {!loading && (
            <span className="rounded-full bg-gray-800 px-2.5 py-0.5 text-xs text-gray-400">
              {products.length} {t.total}
            </span>
          )}
        </div>

        {error && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-400 font-mono">
            ⚠ {error}
          </div>
        )}

        {loading && !error && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-64 rounded-xl border border-gray-800 bg-gray-900 animate-pulse"
              />
            ))}
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                initialVoted={votedIds.has(product.id)}
              />
            ))}
          </div>
        )}
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-800 py-6 text-center text-xs text-gray-600">
        {t.footer}
      </footer>

      {/* ── Modal ── */}
      {modalOpen && (
        <SubmitModal
          onClose={() => setModalOpen(false)}
          onSuccess={handleNewProduct}
        />
      )}
    </main>
  );
}
