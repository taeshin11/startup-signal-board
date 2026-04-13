"use client";
import { useState } from "react";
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
}

interface Props {
  startups: Startup[];
  locale: string;
}

function formatMillion(n: number): string {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}B`;
  if (n === 0) return "—";
  return `$${n}M`;
}

export default function FundingTable({ startups, locale }: Props) {
  const [sortKey, setSortKey] = useState<"amount" | "date" | "valuation">("amount");
  const [sortDir, setSortDir] = useState<"desc" | "asc">("desc");
  const [sectorFilter, setSectorFilter] = useState("All");
  const [search, setSearch] = useState("");

  const sectors = ["All", ...Array.from(new Set(startups.map((s) => s.sector))).sort()];

  function toggleSort(key: typeof sortKey) {
    if (sortKey === key) setSortDir(sortDir === "desc" ? "asc" : "desc");
    else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  const filtered = startups
    .filter((s) => sectorFilter === "All" || s.sector === sectorFilter)
    .filter(
      (s) =>
        !search ||
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.sector.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const mult = sortDir === "desc" ? -1 : 1;
      if (sortKey === "amount") return (a.amount - b.amount) * mult;
      if (sortKey === "valuation") return (a.valuation - b.valuation) * mult;
      return (new Date(a.date).getTime() - new Date(b.date).getTime()) * mult;
    });

  const SortIcon = ({ field }: { field: typeof sortKey }) =>
    sortKey === field ? (
      <span className="ml-1">{sortDir === "desc" ? "↓" : "↑"}</span>
    ) : (
      <span className="ml-1 opacity-30">↕</span>
    );

  return (
    <div>
      {/* Filter bar */}
      <div className="flex flex-wrap gap-3 mb-4">
        <input
          type="text"
          placeholder="Search startups..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-1.5 rounded-lg border text-sm outline-none"
          style={{ borderColor: "#e9d5ff", background: "#faf5ff" }}
        />
        <div className="flex gap-1 overflow-x-auto pb-1">
          {sectors.map((s) => (
            <button
              key={s}
              onClick={() => setSectorFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                sectorFilter === s
                  ? "text-white"
                  : "hover:bg-purple-50 text-gray-600"
              }`}
              style={sectorFilter === s ? { background: "#9333ea" } : { background: "#f3f4f6" }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-gray-400 mb-3">{filtered.length} events</p>

      <div className="overflow-x-auto rounded-xl" style={{ border: "1px solid #e9d5ff" }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: "#f5f0ff", borderBottom: "1px solid #e9d5ff" }}>
              <th className="text-left px-4 py-3 font-semibold text-purple-900 text-xs">Company</th>
              <th className="text-left px-4 py-3 font-semibold text-purple-900 text-xs">Sector</th>
              <th className="text-left px-4 py-3 font-semibold text-purple-900 text-xs">Round</th>
              <th
                className="text-right px-4 py-3 font-semibold text-purple-900 text-xs cursor-pointer hover:text-purple-700"
                onClick={() => toggleSort("amount")}
              >
                Raised <SortIcon field="amount" />
              </th>
              <th
                className="text-right px-4 py-3 font-semibold text-purple-900 text-xs cursor-pointer hover:text-purple-700"
                onClick={() => toggleSort("valuation")}
              >
                Valuation <SortIcon field="valuation" />
              </th>
              <th
                className="text-right px-4 py-3 font-semibold text-purple-900 text-xs cursor-pointer hover:text-purple-700"
                onClick={() => toggleSort("date")}
              >
                Date <SortIcon field="date" />
              </th>
              <th className="text-center px-4 py-3 font-semibold text-purple-900 text-xs">Signal</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr
                key={s.id}
                className="hover:bg-purple-50 transition-colors"
                style={{ borderBottom: i < filtered.length - 1 ? "1px solid #f3e8ff" : "none" }}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/${locale}/startups/${s.slug}`}
                      className="font-semibold hover:text-purple-700 transition-colors"
                      style={{ color: "#1a0030" }}
                    >
                      {s.name}
                    </Link>
                    <UnicornBadge valuation={s.valuation} />
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {s.investors[0]}
                    {s.investors.length > 1 ? ` +${s.investors.length - 1}` : ""}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-purple-50 text-purple-700">
                    {s.sector}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-gray-600">{s.fundingRound}</td>
                <td className="px-4 py-3 text-right font-mono font-semibold text-purple-700 text-sm">
                  {formatMillion(s.amount)}
                </td>
                <td className="px-4 py-3 text-right font-mono text-xs text-gray-500">
                  {formatMillion(s.valuation)}
                </td>
                <td className="px-4 py-3 text-right text-xs text-gray-500">
                  {new Date(s.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                </td>
                <td className="px-4 py-3 text-center">
                  <SignalBadge signal={s.signal} showLabel={false} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400 text-sm">No results found.</div>
        )}
      </div>
    </div>
  );
}
