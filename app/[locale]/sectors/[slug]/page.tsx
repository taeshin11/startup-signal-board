import { notFound } from "next/navigation";
import Link from "next/link";
import sectors from "../../../../data/sectors-fallback.json";
import startups from "../../../../data/startups-fallback.json";
import StartupCard from "../../../../components/StartupCard";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sector = sectors.find((s) => s.slug === slug);
  if (!sector) return {};
  return {
    title: `${sector.name} Startups — Funding 2024-2025`,
    description: sector.description,
  };
}

function formatMillion(n: number): string {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}B`;
  return `$${n}M`;
}

export default async function SectorDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const sector = sectors.find((s) => s.slug === slug);
  if (!sector) notFound();

  const sectorStartups = startups
    .filter((s) => s.sector === sector.name)
    .sort((a, b) => b.amount - a.amount);

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${sector.name} Startups`,
    description: sector.description,
    itemListElement: sectorStartups.slice(0, 10).map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Organization",
        name: s.name,
        description: s.description,
        url: `https://startup-signal-board.vercel.app/${locale}/startups/${s.slug}`,
      },
    })),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Breadcrumb */}
      <nav className="text-xs text-gray-400 mb-6 flex gap-1">
        <Link href={`/${locale}`} className="hover:text-purple-600">Home</Link>
        <span>/</span>
        <Link href={`/${locale}/sectors`} className="hover:text-purple-600">Sectors</Link>
        <span>/</span>
        <span className="text-gray-600">{sector.name}</span>
      </nav>

      {/* Header */}
      <div
        className="rounded-2xl p-8 mb-8"
        style={{ background: "linear-gradient(135deg, #1a0030 0%, #4c1d95 100%)" }}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
              style={{ background: "rgba(255,255,255,0.1)" }}
            >
              {sector.icon}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">{sector.name}</h1>
              <p className="text-purple-300 text-sm mt-1">{sector.dealCount} deals tracked</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 text-center md:text-right">
            <div>
              <p className="text-3xl font-bold font-mono text-white">
                ${(sector.totalFunding2024 / 1000).toFixed(1)}B
              </p>
              <p className="text-purple-300 text-xs mt-0.5">2024 total funding</p>
            </div>
            <div>
              <p className="text-3xl font-bold font-mono text-white">{sectorStartups.length}</p>
              <p className="text-purple-300 text-xs mt-0.5">tracked startups</p>
            </div>
          </div>
        </div>
        <p className="text-purple-200 mt-4 leading-relaxed">{sector.description}</p>
      </div>

      {/* Top funded */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-2" style={{ color: "#1a0030" }}>
          Top Funded in {sector.name}
        </h2>
        <div className="rounded-xl overflow-hidden" style={{ border: "1px solid #e9d5ff" }}>
          {sectorStartups.slice(0, 5).map((s, i) => (
            <Link
              key={s.id}
              href={`/${locale}/startups/${s.slug}`}
              className="flex items-center gap-4 px-5 py-4 hover:bg-purple-50 transition-colors"
              style={{ borderBottom: i < 4 ? "1px solid #f3e8ff" : "none", background: "#fff" }}
            >
              <div className="text-lg font-bold text-gray-300 w-6 text-center shrink-0">
                {i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate" style={{ color: "#1a0030" }}>{s.name}</p>
                <p className="text-xs text-gray-400">{s.fundingRound} · {new Date(s.date).getFullYear()}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold font-mono text-sm" style={{ color: "#9333ea" }}>
                  {s.amount > 0 ? formatMillion(s.amount) : "—"}
                </p>
                {s.valuation > 0 && (
                  <p className="text-xs text-gray-400">{formatMillion(s.valuation)} val</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* All startups in sector */}
      <h2 className="text-xl font-bold mb-4" style={{ color: "#1a0030" }}>
        All {sector.name} Startups
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sectorStartups.map((startup) => (
          <StartupCard
            key={startup.id}
            startup={startup as Parameters<typeof StartupCard>[0]["startup"]}
            locale={locale}
          />
        ))}
      </div>
    </div>
  );
}
