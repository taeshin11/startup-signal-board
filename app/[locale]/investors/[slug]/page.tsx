import { notFound } from "next/navigation";
import Link from "next/link";
import investors from "../../../../data/investors-fallback.json";
import startups from "../../../../data/startups-fallback.json";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return investors.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const investor = investors.find((i) => i.slug === slug);
  if (!investor) return {};
  return {
    title: `${investor.name} Portfolio — StartupSignalBoard`,
    description: investor.description,
  };
}

function formatMillion(n: number): string {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}B`;
  if (n === 0) return "—";
  return `$${n}M`;
}

export default async function InvestorDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const investor = investors.find((i) => i.slug === slug);
  if (!investor) notFound();

  // Find startups where this investor participated
  const portfolioStartups = startups.filter((s) =>
    s.investors.some(
      (inv) =>
        inv.toLowerCase().includes(investor.name.split(" ")[0].toLowerCase()) ||
        investor.name.toLowerCase().includes(inv.toLowerCase().split(" ")[0])
    )
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: investor.name,
    description: investor.description,
    address: { "@type": "PostalAddress", addressLocality: investor.hq },
    foundingDate: investor.founded.toString(),
    url: `https://startup-signal-board.vercel.app/${locale}/investors/${investor.slug}`,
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
        <Link href={`/${locale}/investors`} className="hover:text-purple-600">Investors</Link>
        <span>/</span>
        <span className="text-gray-600">{investor.name}</span>
      </nav>

      {/* Header */}
      <div className="rounded-2xl p-8 mb-8" style={{ background: "#fff", border: "1px solid #e9d5ff" }}>
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex items-start gap-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shrink-0"
              style={{ background: "linear-gradient(135deg, #9333ea, #7c3aed)" }}
            >
              {investor.name[0]}
            </div>
            <div>
              <h1 className="text-3xl font-bold" style={{ color: "#1a0030" }}>
                {investor.name}
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                {investor.type} · Founded {investor.founded} · {investor.hq}
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {investor.focus.map((f) => (
                  <span
                    key={f}
                    className="text-xs px-2.5 py-1 rounded-full font-medium bg-purple-100 text-purple-700"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 md:text-right">
            <div>
              <p className="text-xs text-gray-400">Portfolio</p>
              <p className="text-2xl font-bold font-mono" style={{ color: "#9333ea" }}>
                {investor.portfolioCount}+
              </p>
            </div>
            {investor.aum > 0 && (
              <div>
                <p className="text-xs text-gray-400">AUM</p>
                <p className="text-2xl font-bold font-mono" style={{ color: "#1a0030" }}>
                  {formatMillion(investor.aum)}
                </p>
              </div>
            )}
          </div>
        </div>

        <p className="mt-6 text-gray-600 leading-relaxed">{investor.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          {/* Notable investments */}
          <div className="rounded-xl p-6" style={{ background: "#fff", border: "1px solid #e9d5ff" }}>
            <h2 className="text-lg font-bold mb-4" style={{ color: "#1a0030" }}>
              Notable Investments
            </h2>
            <div className="flex flex-wrap gap-2">
              {investor.notableInvestments.map((company) => (
                <span
                  key={company}
                  className="px-3 py-1.5 rounded-full text-xs font-medium"
                  style={{ background: "#f5f0ff", color: "#7e22ce", border: "1px solid #e9d5ff" }}
                >
                  {company}
                </span>
              ))}
            </div>
          </div>

          {/* Portfolio startups from our data */}
          {portfolioStartups.length > 0 && (
            <div className="rounded-xl p-6" style={{ background: "#fff", border: "1px solid #e9d5ff" }}>
              <h2 className="text-lg font-bold mb-4" style={{ color: "#1a0030" }}>
                Recent Portfolio Activity
              </h2>
              <div className="space-y-3">
                {portfolioStartups.map((s) => (
                  <Link
                    key={s.id}
                    href={`/${locale}/startups/${s.slug}`}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-purple-50 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate" style={{ color: "#1a0030" }}>{s.name}</p>
                      <p className="text-xs text-gray-400">{s.sector} · {s.fundingRound}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-bold font-mono text-sm" style={{ color: "#9333ea" }}>
                        {s.amount > 0 ? formatMillion(s.amount) : "—"}
                      </p>
                      <p className="text-xs text-gray-400">
                        {new Date(s.date).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #e9d5ff" }}>
            <h3 className="text-sm font-bold mb-3" style={{ color: "#1a0030" }}>Details</h3>
            {[
              { label: "Type", value: investor.type },
              { label: "Founded", value: investor.founded.toString() },
              { label: "HQ", value: investor.hq },
              { label: "Portfolio Size", value: `${investor.portfolioCount}+ companies` },
              { label: "AUM", value: investor.aum > 0 ? formatMillion(investor.aum) : "Undisclosed" },
            ].map((row) => (
              <div key={row.label} className="py-2 border-b border-purple-50 last:border-0">
                <p className="text-xs text-gray-400">{row.label}</p>
                <p className="text-sm font-semibold mt-0.5" style={{ color: "#1a0030" }}>{row.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
