import { getTranslations } from "next-intl/server";
import investors from "../../../data/investors-fallback.json";
import InvestorCard from "../../../components/InvestorCard";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "page.investors" });
  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function InvestorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "page.investors" });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 pb-20">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "#1a0030" }}>
          {t("title")}
        </h1>
        <p className="text-gray-500">{t("description")}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {investors.map((investor) => (
          <InvestorCard key={investor.id} investor={investor} locale={locale} />
        ))}
      </div>
    </div>
  );
}
