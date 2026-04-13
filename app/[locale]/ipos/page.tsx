import { getTranslations } from "next-intl/server";
import Link from "next/link";
import startups from "../../../data/startups-fallback.json";
import SignalBadge from "../../../components/SignalBadge";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "page.ipos" });
  return {
    title: t("title"),
    description: t("description"),
  };
}

function formatMillion(n: number): string {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}B`;
  if (n === 0) return "Public";
  return `$${n}M`;
}

export default async function IposPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "page.ipos" });

  const ipoStages = ["ipo", "public"];
  const ipoStartups = startups
    .filter((s) => ipoStages.includes(s.stage) || s.fundingRound === "IPO")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const lateStage = startups
    .filter((s) => s.stage === "growth" && s.valuation >= 5000 && !ipoStages.includes(s.stage))
    .sort((a, b) => b.valuation - a.valuation)
    .slice(0, 8);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 pb-20">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "#1a0030" }}>
          {t("title")}
        </h1>
        <p className="text-gray-500">{t("description")}</p>
      </div>

      {/* 2024 IPOs */}
      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4" style={{ color: "#1a0030" }}>
          2024-2025 IPOs &amp; Public Listings
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ipoStartups.map((s) => (
            <Link
              key={s.id}
              href={`/${locale}/startups/${s.slug}`}
              className="rounded-xl p-5 hover:shadow-md transition-all group"
              style={{ background: "#fff", border: "1px solid #e9d5ff" }}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p
                    className="font-bold text-base group-hover:text-purple-700 transition-colors"
                    style={{ color: "#1a0030" }}
                  >
                    {s.name}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{s.sector}</p>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold bg-green-100 text-green-700 shrink-0">
                  {s.fundingRound === "IPO" ? "IPO" : "Public"}
                </span>
              </div>

              <p className="text-xs text-gray-500 mb-3 line-clamp-2">{s.description}</p>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <p className="text-gray-400">Raised</p>
                  <p className="font-bold font-mono" style={{ color: "#9333ea" }}>
                    {formatMillion(s.amount)}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400">Valuation</p>
                  <p className="font-bold font-mono" style={{ color: "#1a0030" }}>
                    {s.valuation > 0 ? formatMillion(s.valuation) : "—"}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-3 pt-3 border-t border-purple-50">
                <span className="text-xs text-gray-400">
                  {new Date(s.date).toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </span>
                <SignalBadge signal={s.signal as "🚀" | "⚡" | "👀"} showLabel={false} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* IPO Pipeline */}
      <section>
        <h2 className="text-xl font-bold mb-2" style={{ color: "#1a0030" }}>
          2025 IPO Pipeline
        </h2>
        <p className="text-sm text-gray-500 mb-4">
          Late-stage unicorns with $5B+ valuations — potential IPO candidates.
        </p>
        <div className="rounded-xl overflow-hidden" style={{ border: "1px solid #e9d5ff" }}>
          {lateStage.map((s, i) => (
            <Link
              key={s.id}
              href={`/${locale}/startups/${s.slug}`}
              className="flex items-center gap-4 px-5 py-4 hover:bg-purple-50 transition-colors"
              style={{
                background: "#fff",
                borderBottom: i < lateStage.length - 1 ? "1px solid #f3e8ff" : "none",
              }}
            >
              <div className="text-lg font-bold text-gray-200 w-6 text-center shrink-0">
                {i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm" style={{ color: "#1a0030" }}>
                  {s.name}
                </p>
                <p className="text-xs text-gray-400">
                  {s.sector} · {s.fundingRound}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold font-mono text-sm" style={{ color: "#9333ea" }}>
                  {formatMillion(s.valuation)} val
                </p>
              </div>
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 font-medium shrink-0">
                Watch
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
