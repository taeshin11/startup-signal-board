import { getTranslations } from "next-intl/server";
import Link from "next/link";
import sectors from "../../../data/sectors-fallback.json";
import startups from "../../../data/startups-fallback.json";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "page.sectors" });
  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function SectorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "page.sectors" });

  const sortedSectors = [...sectors].sort((a, b) => b.totalFunding2024 - a.totalFunding2024);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 pb-20">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "#1a0030" }}>
          {t("title")}
        </h1>
        <p className="text-gray-500">{t("description")}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sortedSectors.map((sector, i) => {
          const sectorStartups = startups.filter((s) => s.sector === sector.name);
          return (
            <Link
              key={sector.id}
              href={`/${locale}/sectors/${sector.slug}`}
              className="rounded-2xl p-6 hover:shadow-lg transition-all hover:-translate-y-0.5 group"
              style={{ background: "#fff", border: "1px solid #e9d5ff" }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ background: "#f5f0ff" }}
                  >
                    {sector.icon}
                  </div>
                  <div>
                    <p
                      className="text-lg font-bold group-hover:text-purple-700 transition-colors"
                      style={{ color: "#1a0030" }}
                    >
                      {sector.name}
                    </p>
                    <p className="text-xs text-gray-400">
                      {sector.dealCount} deals · #{i + 1} ranked
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold font-mono" style={{ color: "#9333ea" }}>
                    ${(sector.totalFunding2024 / 1000).toFixed(1)}B
                  </p>
                  <p className="text-xs text-gray-400">2024 total</p>
                </div>
              </div>

              <p className="text-sm text-gray-500 mb-4 leading-relaxed">{sector.description}</p>

              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  {sectorStartups.slice(0, 3).map((s) => (
                    <span
                      key={s.id}
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: "#f5f0ff", color: "#7e22ce", border: "1px solid #e9d5ff" }}
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-medium" style={{ color: "#9333ea" }}>
                  Explore →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
