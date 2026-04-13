import { notFound } from "next/navigation";
import Link from "next/link";
import startups from "../../../../data/startups-fallback.json";
import investors from "../../../../data/investors-fallback.json";
import SignalBadge from "../../../../components/SignalBadge";
import UnicornBadge from "../../../../components/UnicornBadge";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return startups.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const startup = startups.find((s) => s.slug === slug);
  if (!startup) return {};
  return {
    title: `${startup.name} Funding History`,
    description: startup.description,
    openGraph: {
      title: `${startup.name} — ${startup.fundingRound} · StartupSignalBoard`,
      description: startup.description,
    },
  };
}

function formatMillion(n: number): string {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}B`;
  if (n === 0) return "—";
  return `$${n}M`;
}

const sectorColors: Record<string, string> = {
  "AI/ML": "bg-purple-100 text-purple-800",
  "Fintech": "bg-blue-100 text-blue-800",
  "Climate/Energy": "bg-green-100 text-green-800",
  "Defense Tech": "bg-red-100 text-red-800",
  "Health": "bg-cyan-100 text-cyan-800",
  "Consumer/SaaS": "bg-amber-100 text-amber-800",
};

export default async function StartupDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const startup = startups.find((s) => s.slug === slug);
  if (!startup) notFound();

  const sectorColor = sectorColors[startup.sector] ?? "bg-slate-100 text-slate-700";

  // Related startups in same sector
  const related = startups
    .filter((s) => s.sector === startup.sector && s.slug !== startup.slug)
    .slice(0, 4);

  // Find any investors in the data
  const matchedInvestors = investors.filter((inv) =>
    startup.investors.some((name) =>
      inv.name.toLowerCase().includes(name.toLowerCase()) ||
      name.toLowerCase().includes(inv.name.toLowerCase().split(" ")[0])
    )
  ).slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: startup.name,
    description: startup.description,
    address: { "@type": "PostalAddress", addressLocality: startup.hq },
    url: `https://startup-signal-board.vercel.app/${locale}/startups/${startup.slug}`,
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Breadcrumb */}
      <nav className="text-xs text-gray-400 mb-6 flex gap-1">
        <Link href={`/${locale}`} className="hover:text-purple-600">Home</Link>
        <span>/</span>
        <Link href={`/${locale}/startups`} className="hover:text-purple-600">Startups</Link>
        <span>/</span>
        <span className="text-gray-600">{startup.name}</span>
      </nav>

      {/* Header */}
      <div className="rounded-2xl p-8 mb-8" style={{ background: "#fff", border: "1px solid #e9d5ff" }}>
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex items-start gap-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shrink-0"
              style={{ background: "linear-gradient(135deg, #9333ea, #7c3aed)" }}
            >
              {startup.name[0]}
            </div>
            <div>
              <h1 className="text-3xl font-bold" style={{ color: "#1a0030" }}>
                {startup.name}
              </h1>
              <p className="text-gray-500 text-sm mt-1">{startup.hq}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${sectorColor}`}>
                  {startup.sector}
                </span>
                <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-purple-100 text-purple-700">
                  {startup.fundingRound}
                </span>
                <SignalBadge signal={startup.signal as "🚀" | "⚡" | "👀"} />
                <UnicornBadge valuation={startup.valuation} />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 md:text-right">
            {startup.amount > 0 && (
              <div>
                <p className="text-xs text-gray-400">Total Raised</p>
                <p className="text-2xl font-bold font-mono" style={{ color: "#9333ea" }}>
                  {formatMillion(startup.amount)}
                </p>
              </div>
            )}
            {startup.valuation > 0 && (
              <div>
                <p className="text-xs text-gray-400">Valuation</p>
                <p className="text-2xl font-bold font-mono" style={{ color: "#1a0030" }}>
                  {formatMillion(startup.valuation)}
                </p>
              </div>
            )}
          </div>
        </div>

        <p className="mt-6 text-gray-600 leading-relaxed">{startup.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Funding Details */}
        <div className="md:col-span-2 space-y-6">
          {/* Round details */}
          <div className="rounded-xl p-6" style={{ background: "#fff", border: "1px solid #e9d5ff" }}>
            <h2 className="text-lg font-bold mb-4" style={{ color: "#1a0030" }}>Funding Details</h2>
            <table className="w-full text-sm">
              <tbody>
                {[
                  { label: "Round", value: startup.fundingRound },
                  { label: "Amount", value: startup.amount > 0 ? formatMillion(startup.amount) : "Undisclosed" },
                  { label: "Valuation", value: startup.valuation > 0 ? formatMillion(startup.valuation) : "Undisclosed" },
                  { label: "Date", value: new Date(startup.date).toLocaleDateString("en-US", { month: "long", year: "numeric" }) },
                  { label: "Stage", value: startup.stage },
                  { label: "Headquarters", value: startup.hq },
                ].map((row) => (
                  <tr key={row.label} style={{ borderBottom: "1px solid #f3e8ff" }}>
                    <td className="py-2.5 text-gray-400 font-medium text-xs w-32">{row.label}</td>
                    <td className="py-2.5 font-semibold text-xs" style={{ color: "#1a0030" }}>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Investors */}
          <div className="rounded-xl p-6" style={{ background: "#fff", border: "1px solid #e9d5ff" }}>
            <h2 className="text-lg font-bold mb-4" style={{ color: "#1a0030" }}>Investors</h2>
            <div className="flex flex-wrap gap-2">
              {startup.investors.map((inv) => (
                <span
                  key={inv}
                  className="px-3 py-1.5 rounded-full text-xs font-medium"
                  style={{ background: "#f5f0ff", color: "#7e22ce", border: "1px solid #e9d5ff" }}
                >
                  {inv}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Signal info */}
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #e9d5ff" }}>
            <h3 className="text-sm font-bold mb-3" style={{ color: "#1a0030" }}>Signal</h3>
            <div className="text-center py-4">
              <div className="text-4xl mb-2">{startup.signal}</div>
              <SignalBadge signal={startup.signal as "🚀" | "⚡" | "👀"} />
              <p className="text-xs text-gray-400 mt-2">
                {startup.signal === "🚀"
                  ? "Hot — $100M+ round"
                  : startup.signal === "⚡"
                  ? "Watch — $10-100M round"
                  : "Early — <$10M round"}
              </p>
            </div>
          </div>

          {/* Related sector link */}
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #e9d5ff" }}>
            <h3 className="text-sm font-bold mb-3" style={{ color: "#1a0030" }}>Sector</h3>
            <Link
              href={`/${locale}/sectors/${startup.sector.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-")}`}
              className="flex items-center gap-2 p-3 rounded-lg hover:bg-purple-50 transition-colors"
            >
              <span className="text-xl">
                {startup.sector === "AI/ML" ? "🤖" : startup.sector === "Fintech" ? "💰" :
                  startup.sector === "Climate/Energy" ? "🌱" : startup.sector === "Defense Tech" ? "🛡️" :
                  startup.sector === "Health" ? "🏥" : "💻"}
              </span>
              <span className="text-sm font-semibold" style={{ color: "#7e22ce" }}>{startup.sector}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Related startups */}
      {related.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4" style={{ color: "#1a0030" }}>
            More in {startup.sector}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((s) => (
              <Link
                key={s.id}
                href={`/${locale}/startups/${s.slug}`}
                className="rounded-xl p-4 hover:shadow-md transition-all"
                style={{ background: "#fff", border: "1px solid #e9d5ff" }}
              >
                <p className="font-semibold text-sm" style={{ color: "#1a0030" }}>{s.name}</p>
                <p className="text-xs text-gray-400 mt-1">{s.fundingRound}</p>
                <p className="text-sm font-bold font-mono mt-1" style={{ color: "#9333ea" }}>
                  {s.amount > 0 ? formatMillion(s.amount) : "—"}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
