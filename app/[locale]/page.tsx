import { getTranslations } from "next-intl/server";
import Link from "next/link";
import startups from "../../data/startups-fallback.json";
import sectors from "../../data/sectors-fallback.json";
import investors from "../../data/investors-fallback.json";
import StartupCard from "../../components/StartupCard";
import InvestorCard from "../../components/InvestorCard";
import SectorChart from "../../components/SectorChart";
import AdPlaceholder from "../../components/AdPlaceholder";
import type { Metadata } from "next";

import { AdsterraNativeBanner } from '@/components/ads/AdsterraNativeBanner';
import { AdsterraDisplay } from '@/components/ads/AdsterraDisplay';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });
  return {
    title: "StartupSignalBoard — Startup Funding & Signals Dashboard",
    description: t("subtitle"),
  };
}

function formatMillion(n: number): string {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}B`;
  return `$${n}M`;
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const tHero = await getTranslations({ locale, namespace: "hero" });
  const tSection = await getTranslations({ locale, namespace: "section" });
  const tKpi = await getTranslations({ locale, namespace: "kpi" });

  const topRounds = [...startups]
    .filter((s) => s.amount > 0)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 9);

  const ipoStartups = startups.filter((s) => s.stage === "ipo" || s.fundingRound === "IPO");
  const unicorns = startups.filter((s) => s.valuation >= 1000).length;
  const totalFunding = startups.reduce((acc, s) => acc + s.amount, 0);
  const avgRound = Math.round(totalFunding / startups.filter((s) => s.amount > 0).length);

  const kpiSector = [...sectors].sort((a, b) => b.totalFunding2024 - a.totalFunding2024)[0];

  return (
    <div className="pb-16">
      {/* Hero */}
      <section
        className="py-16 px-4 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1a0030 0%, #4c1d95 50%, #7c3aed 100%)" }}
      >
        <div className="max-w-4xl mx-auto relative z-10">
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
            style={{
              background: "rgba(196, 181, 253, 0.2)",
              color: "#c4b5fd",
              border: "1px solid rgba(196,181,253,0.3)",
            }}
          >
            📊 Live Funding Signals · 2024-2025
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
            {tHero("title")}
          </h1>
          <p className="text-lg text-purple-200 mb-8 max-w-2xl mx-auto">
            {tHero("subtitle")}
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href={`/${locale}/startups`}
              className="px-6 py-3 rounded-full font-semibold text-sm transition-all hover:scale-105"
              style={{ background: "#9333ea", color: "white" }}
            >
              {tHero("cta")} →
            </Link>
            <Link
              href={`/${locale}/sectors`}
              className="px-6 py-3 rounded-full font-semibold text-sm border text-purple-200 hover:text-white hover:bg-purple-900 transition-all"
              style={{ borderColor: "rgba(196,181,253,0.3)" }}
            >
              Browse Sectors
            </Link>
          </div>
        </div>
      </section>

      {/* KPI Bar */}
      <section className="max-w-7xl mx-auto px-4 -mt-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: tKpi("totalRounds"), value: `${startups.length}`, icon: "📈" },
            { label: tKpi("avgRoundSize"), value: formatMillion(avgRound), icon: "💰" },
            { label: tKpi("topSector"), value: kpiSector.name, icon: "🏆" },
            { label: tKpi("unicorns"), value: `${unicorns}`, icon: "🦄" },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl p-4 shadow-sm"
              style={{ background: "#fff", border: "1px solid #e9d5ff" }}
            >
              <div className="text-2xl mb-1">{kpi.icon}</div>
              <div className="text-xl font-bold font-mono" style={{ color: "#7e22ce" }}>
                {kpi.value}
              </div>
              <div className="text-xs text-gray-500 mt-0.5">{kpi.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Ad */}
      <div className="max-w-7xl mx-auto px-4">
        <AdPlaceholder type="native" />
      </div>

      {/* Recent Big Rounds */}
      <section className="max-w-7xl mx-auto px-4 mt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold" style={{ color: "#1a0030" }}>
            {tSection("recentRounds")}
          </h2>
          <Link
            href={`/${locale}/startups`}
            className="text-sm font-medium hover:underline"
            style={{ color: "#9333ea" }}
          >
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {topRounds.map((startup) => (
            <StartupCard
              key={startup.id}
              startup={startup as Parameters<typeof StartupCard>[0]["startup"]}
              locale={locale}
            />
          ))}
        </div>
      </section>

      {/* Sector Breakdown Chart */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <h2 className="text-2xl font-bold mb-6" style={{ color: "#1a0030" }}>
          {tSection("sectorBreakdown")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-xl p-6" style={{ background: "#fff", border: "1px solid #e9d5ff" }}>
            <h3 className="text-sm font-semibold text-gray-600 mb-4">Funding Distribution (2024)</h3>
            <SectorChart sectors={sectors} type="doughnut" />
          </div>
          <div className="rounded-xl p-6" style={{ background: "#fff", border: "1px solid #e9d5ff" }}>
            <h3 className="text-sm font-semibold text-gray-600 mb-4">Total Funding by Sector ($M)</h3>
            <SectorChart sectors={sectors} type="bar" />
          </div>
        </div>

        {/* Sector cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {sectors.map((sector) => (
            <Link
              key={sector.id}
              href={`/${locale}/sectors/${sector.slug}`}
              className="rounded-xl p-4 hover:shadow-md transition-all hover:-translate-y-0.5"
              style={{ background: "#fff", border: "1px solid #e9d5ff" }}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{sector.icon}</span>
                <div>
                  <p className="font-semibold text-sm" style={{ color: "#1a0030" }}>
                    {sector.name}
                  </p>
                  <p className="text-xs text-gray-500">{sector.dealCount} deals</p>
                </div>
                <div className="ml-auto text-right">
                  <p className="font-bold font-mono text-sm" style={{ color: "#7e22ce" }}>
                    ${(sector.totalFunding2024 / 1000).toFixed(1)}B
                  </p>
                  <p className="text-xs text-gray-400">2024</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* IPO Tracker */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold" style={{ color: "#1a0030" }}>
            {tSection("ipoTracker")}
          </h2>
          <Link
            href={`/${locale}/ipos`}
            className="text-sm font-medium hover:underline"
            style={{ color: "#9333ea" }}
          >
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ipoStartups.map((s) => (
            <Link
              key={s.id}
              href={`/${locale}/startups/${s.slug}`}
              className="rounded-xl p-4 flex items-center gap-4 hover:shadow-md transition-all"
              style={{ background: "#fff", border: "1px solid #e9d5ff" }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                style={{ background: "#f3e8ff" }}
              >
                🏛️
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate" style={{ color: "#1a0030" }}>
                  {s.name}
                </p>
                <p className="text-xs text-gray-500">{s.sector}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold font-mono text-sm" style={{ color: "#7e22ce" }}>
                  {s.amount > 0 ? formatMillion(s.amount) : "Public"}
                </p>
                <span className="text-xs px-1.5 py-0.5 rounded bg-green-100 text-green-700 font-medium">
                  IPO
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Top Investors */}
      <section className="max-w-7xl mx-auto px-4 mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold" style={{ color: "#1a0030" }}>
            {tSection("topInvestors")}
          </h2>
          <Link
            href={`/${locale}/investors`}
            className="text-sm font-medium hover:underline"
            style={{ color: "#9333ea" }}
          >
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {investors.slice(0, 6).map((investor) => (
            <InvestorCard key={investor.id} investor={investor} locale={locale} />
          ))}
        </div>
      </section>
      <AdsterraNativeBanner />
      <AdsterraDisplay />

      {/* Ad display */}
      <div className="max-w-7xl mx-auto px-4 mt-12 flex justify-center">
        <AdPlaceholder type="display" />
      </div>
    </div>
  );
}
