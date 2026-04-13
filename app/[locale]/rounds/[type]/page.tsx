import { notFound } from "next/navigation";
import Link from "next/link";
import startups from "../../../../data/startups-fallback.json";
import StartupCard from "../../../../components/StartupCard";
import type { Metadata } from "next";

const roundTypes = [
  { slug: "seed", label: "Seed", stages: ["seed"], description: "Early-stage seed funding rounds." },
  { slug: "series-a", label: "Series A", stages: ["series-a"], description: "Series A fundraising rounds." },
  { slug: "series-b", label: "Series B", stages: ["series-b"], description: "Series B fundraising rounds." },
  { slug: "series-c", label: "Series C", stages: ["series-c"], description: "Series C fundraising rounds." },
  { slug: "series-d", label: "Series D+", stages: ["series-d"], description: "Series D and beyond rounds." },
  { slug: "growth", label: "Growth", stages: ["growth"], description: "Late-stage growth rounds." },
];

export async function generateStaticParams() {
  return roundTypes.map((r) => ({ type: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string }>;
}): Promise<Metadata> {
  const { type } = await params;
  const roundType = roundTypes.find((r) => r.slug === type);
  if (!roundType) return {};
  return {
    title: `${roundType.label} Funding Rounds — StartupSignalBoard`,
    description: roundType.description,
  };
}

function formatMillion(n: number): string {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}B`;
  if (n === 0) return "—";
  return `$${n}M`;
}

export default async function RoundsPage({
  params,
}: {
  params: Promise<{ locale: string; type: string }>;
}) {
  const { locale, type } = await params;
  const roundType = roundTypes.find((r) => r.slug === type);
  if (!roundType) notFound();

  const roundStartups = startups
    .filter((s) => roundType.stages.includes(s.stage))
    .sort((a, b) => b.amount - a.amount);

  const totalFunding = roundStartups.reduce((acc, s) => acc + s.amount, 0);
  const avgRound = roundStartups.length > 0
    ? Math.round(totalFunding / roundStartups.filter((s) => s.amount > 0).length)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 pb-20">
      {/* Breadcrumb */}
      <nav className="text-xs text-gray-400 mb-6 flex gap-1">
        <Link href={`/${locale}`} className="hover:text-purple-600">Home</Link>
        <span>/</span>
        <span>Rounds</span>
        <span>/</span>
        <span className="text-gray-600">{roundType.label}</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "#1a0030" }}>
          {roundType.label} Funding Rounds
        </h1>
        <p className="text-gray-500">{roundType.description}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Companies", value: roundStartups.length.toString() },
          { label: "Total Funding", value: formatMillion(totalFunding) },
          { label: "Avg Round Size", value: formatMillion(avgRound) },
          { label: "Largest Round", value: roundStartups[0] ? formatMillion(roundStartups[0].amount) : "—" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl p-4"
            style={{ background: "#fff", border: "1px solid #e9d5ff" }}
          >
            <p className="text-xl font-bold font-mono" style={{ color: "#9333ea" }}>{kpi.value}</p>
            <p className="text-xs text-gray-400 mt-1">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Other rounds nav */}
      <div className="flex flex-wrap gap-2 mb-8">
        {roundTypes.map((r) => (
          <Link
            key={r.slug}
            href={`/${locale}/rounds/${r.slug}`}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              r.slug === type ? "text-white" : "hover:bg-purple-50 text-gray-600"
            }`}
            style={r.slug === type ? { background: "#9333ea" } : { background: "#f3f4f6" }}
          >
            {r.label}
          </Link>
        ))}
      </div>

      {roundStartups.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {roundStartups.map((startup) => (
            <StartupCard
              key={startup.id}
              startup={startup as Parameters<typeof StartupCard>[0]["startup"]}
              locale={locale}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-4">📭</p>
          <p>No startups found for this round type.</p>
        </div>
      )}
    </div>
  );
}
