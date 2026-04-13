import Link from "next/link";

interface Investor {
  id: string;
  name: string;
  slug: string;
  type: string;
  focus: string[];
  portfolioCount: number;
  aum: number;
  hq: string;
  description: string;
  notableInvestments: string[];
}

interface Props {
  investor: Investor;
  locale: string;
}

export default function InvestorCard({ investor, locale }: Props) {
  return (
    <div
      className="rounded-xl p-5 flex flex-col gap-3 hover:shadow-md transition-shadow"
      style={{ background: "#fff", border: "1px solid #e9d5ff" }}
    >
      <div className="flex items-start justify-between">
        <div>
          <Link
            href={`/${locale}/investors/${investor.slug}`}
            className="text-base font-bold hover:text-purple-700 transition-colors"
            style={{ color: "#1a0030" }}
          >
            {investor.name}
          </Link>
          <p className="text-xs text-gray-500 mt-0.5">{investor.type} · {investor.hq}</p>
        </div>
        <span className="text-xs px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 font-medium shrink-0">
          {investor.portfolioCount}+ portfolio
        </span>
      </div>

      <p className="text-xs leading-relaxed text-gray-500 line-clamp-2">{investor.description}</p>

      <div className="flex flex-wrap gap-1">
        {investor.focus.slice(0, 3).map((f) => (
          <span key={f} className="text-xs px-1.5 py-0.5 rounded bg-purple-50 text-purple-700">
            {f}
          </span>
        ))}
      </div>

      <div className="text-xs text-gray-400 border-t border-purple-50 pt-2">
        <span className="font-medium text-gray-600">Notable: </span>
        {investor.notableInvestments.slice(0, 3).join(", ")}
      </div>
    </div>
  );
}
