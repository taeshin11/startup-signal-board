import { getTranslations } from "next-intl/server";
import startups from "../../../data/startups-fallback.json";
import FundingTable from "../../../components/FundingTable";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "page.startups" });
  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function StartupsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "page.startups" });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 pb-20">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "#1a0030" }}>
          {t("title")}
        </h1>
        <p className="text-gray-500">{t("description")}</p>
      </div>
      <FundingTable
        startups={startups as Parameters<typeof FundingTable>[0]["startups"]}
        locale={locale}
      />
    </div>
  );
}
