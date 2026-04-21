import type { Metadata } from "next";
import Link from "next/link";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await params;
  return {
    title: "About StartupSignalBoard — Startup Funding Tracker",
    description:
      "StartupSignalBoard tracks startup funding rounds (Seed, Series A–E, Pre-IPO), VC investments, and emerging technology companies. Data from SEC filings, Crunchbase, and company press releases.",
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Header */}
      <div
        className="rounded-2xl p-8 mb-8 text-center"
        style={{ background: "linear-gradient(135deg, #1a0030 0%, #4c1d95 50%, #7c3aed 100%)" }}
      >
        <div
          className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
          style={{ background: "rgba(196,181,253,0.2)", color: "#c4b5fd", border: "1px solid rgba(196,181,253,0.3)" }}
        >
          About Us
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
          About StartupSignalBoard
        </h1>
        <p className="text-purple-200 text-lg max-w-2xl mx-auto">
          The free dashboard for tracking startup funding rounds, VC investments,
          and emerging technology companies — updated daily.
        </p>
      </div>

      {/* Mission */}
      <div className="card mb-6">
        <h2 className="text-xl font-bold mb-3" style={{ color: "#1a0030" }}>
          Our Mission
        </h2>
        <p className="text-gray-700 leading-relaxed mb-3">
          StartupSignalBoard was built to democratize access to startup funding intelligence.
          Historically, venture capital data lived behind expensive paywalls or scattered across
          dozens of sources. We aggregate publicly available funding signals into one clean,
          searchable dashboard — free for everyone.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Whether you are an investor scouting the next unicorn, a founder benchmarking your raise,
          a job seeker targeting well-funded companies, or a market analyst studying capital flows,
          StartupSignalBoard gives you the signals you need without the subscription fees.
        </p>
      </div>

      {/* What We Track */}
      <div className="card mb-6">
        <h2 className="text-xl font-bold mb-4" style={{ color: "#1a0030" }}>
          What We Track
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: "🌱", stage: "Seed Rounds", desc: "Pre-revenue or early-traction raises from angels and micro-VCs." },
            { icon: "🅰️", stage: "Series A", desc: "First institutional VC rounds, typically $2M–$20M." },
            { icon: "🅱️", stage: "Series B & C", desc: "Growth-stage rounds scaling proven business models." },
            { icon: "📈", stage: "Series D & E", desc: "Late-stage rounds for market expansion and pre-IPO growth." },
            { icon: "🏛️", stage: "Pre-IPO Rounds", desc: "SPAC, direct listings, and traditional IPO-prep raises." },
            { icon: "💼", stage: "VC Investments", desc: "Portfolio activity from leading venture capital firms." },
          ].map((item) => (
            <div
              key={item.stage}
              className="flex gap-3 p-3 rounded-xl"
              style={{ background: "#f5f0ff", border: "1px solid #e9d5ff" }}
            >
              <span className="text-2xl">{item.icon}</span>
              <div>
                <p className="font-semibold text-sm" style={{ color: "#1a0030" }}>{item.stage}</p>
                <p className="text-xs text-gray-600 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Data Sources */}
      <div className="card mb-6">
        <h2 className="text-xl font-bold mb-3" style={{ color: "#1a0030" }}>
          Our Data Sources
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          All data on StartupSignalBoard is sourced exclusively from public records. We do not
          pay for proprietary data feeds or accept payments to feature any company or investor.
        </p>
        <ul className="space-y-2">
          {[
            { source: "SEC EDGAR Filings", detail: "Form D filings, S-1 registration statements, and 8-K disclosures." },
            { source: "Crunchbase Public Data", detail: "Publicly visible funding rounds and company profiles." },
            { source: "Company Press Releases", detail: "Official announcements from startups and their investors." },
            { source: "Financial News Outlets", detail: "TechCrunch, Bloomberg, Reuters, and sector-specific publications." },
          ].map((item) => (
            <li key={item.source} className="flex gap-2 text-sm text-gray-700">
              <span className="text-purple-600 font-bold shrink-0">·</span>
              <span><strong style={{ color: "#1a0030" }}>{item.source}:</strong> {item.detail}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Who Uses Us */}
      <div className="card mb-6">
        <h2 className="text-xl font-bold mb-4" style={{ color: "#1a0030" }}>
          Who Uses StartupSignalBoard
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { icon: "💰", label: "Investors", desc: "Scout deals and track portfolio activity." },
            { icon: "🚀", label: "Founders", desc: "Benchmark raises and find co-investors." },
            { icon: "👔", label: "Job Seekers", desc: "Target well-funded employers." },
            { icon: "📊", label: "Analysts", desc: "Study capital flows and sector trends." },
          ].map((user) => (
            <div key={user.label} className="p-4 rounded-xl" style={{ background: "#f5f0ff", border: "1px solid #e9d5ff" }}>
              <div className="text-3xl mb-2">{user.icon}</div>
              <p className="font-semibold text-sm" style={{ color: "#1a0030" }}>{user.label}</p>
              <p className="text-xs text-gray-500 mt-1">{user.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div
        className="rounded-xl p-5 mb-8 text-sm text-gray-600"
        style={{ background: "#fdf4ff", border: "1px solid #e9d5ff" }}
      >
        <strong style={{ color: "#7e22ce" }}>Disclaimer:</strong> StartupSignalBoard provides
        funding information from public sources for informational purposes only. Nothing on this
        site constitutes investment advice. Past funding rounds do not guarantee future company
        success. We are not affiliated with any venture capital firm or startup.
      </div>

      {/* CTA */}
      <div className="text-center">
        <Link
          href={`/${locale}/startups`}
          className="inline-block px-8 py-3 rounded-full font-semibold text-white transition-all hover:scale-105"
          style={{ background: "#9333ea" }}
        >
          Browse Funding Rounds →
        </Link>
        <span className="mx-3 text-gray-400">or</span>
        <Link
          href={`/${locale}/how-to-use`}
          className="inline-block px-8 py-3 rounded-full font-semibold transition-all border"
          style={{ color: "#7e22ce", borderColor: "#e9d5ff" }}
        >
          Learn How to Use →
        </Link>
      </div>
    </div>
  );
}
