import Link from "next/link";
import SignalBadge from "./SignalBadge";
import UnicornBadge from "./UnicornBadge";

interface Startup {
  id: string;
  name: string;
  slug: string;
  sector: string;
  fundingRound: string;
  amount: number;
  valuation: number;
  date: string;
  investors: string[];
  signal: "🚀" | "⚡" | "👀";
  description: string;
}

interface Props {
  startup: Startup;
  locale: string;
}

function formatMillion(n: number): string {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}B`;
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

export default function StartupCard({ startup, locale }: Props) {
  const sectorColor = sectorColors[startup.sector] ?? "bg-slate-100 text-slate-700";

  return (
    <div
      className="rounded-xl p-5 flex flex-col gap-3 hover:shadow-md transition-shadow"
      style={{ background: "#fff", border: "1px solid #e9d5ff" }}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <Link
            href={`/${locale}/startups/${startup.slug}`}
            className="text-base font-bold hover:text-purple-700 transition-colors"
            style={{ color: "#1a0030" }}
          >
            {startup.name}
          </Link>
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sectorColor}`}>
              {startup.sector}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-purple-50 text-purple-700">
              {startup.fundingRound}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1 shrink-0">
          <SignalBadge signal={startup.signal} />
          <UnicornBadge valuation={startup.valuation} />
        </div>
      </div>

      <p className="text-xs leading-relaxed text-gray-500 line-clamp-2">{startup.description}</p>

      <div className="grid grid-cols-2 gap-2">
        {startup.amount > 0 && (
          <div>
            <p className="text-xs text-gray-400">Raised</p>
            <p className="text-sm font-bold font-mono" style={{ color: "#7e22ce" }}>
              {formatMillion(startup.amount)}
            </p>
          </div>
        )}
        {startup.valuation > 0 && (
          <div>
            <p className="text-xs text-gray-400">Valuation</p>
            <p className="text-sm font-bold font-mono" style={{ color: "#1a0030" }}>
              {formatMillion(startup.valuation)}
            </p>
          </div>
        )}
      </div>

      <div className="text-xs text-gray-400 flex justify-between items-center border-t border-purple-50 pt-2">
        <span>{new Date(startup.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</span>
        <Link
          href={`/${locale}/startups/${startup.slug}`}
          className="text-purple-600 hover:text-purple-800 font-medium"
        >
          Details →
        </Link>
      </div>
    </div>
  );
}
