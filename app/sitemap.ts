import type { MetadataRoute } from "next";
import startups from "../data/startups-fallback.json";
import sectors from "../data/sectors-fallback.json";
import investors from "../data/investors-fallback.json";

const base = "https://startup-signal-board.vercel.app";
const locales = ["en", "ko", "ja", "zh", "es", "fr", "de", "pt"];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [];

  // Homepages
  locales.forEach((locale) => {
    routes.push({
      url: `${base}/${locale}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    });
  });

  // Static content pages
  const staticPages = ["about", "how-to-use", "privacy", "terms"];
  staticPages.forEach((page) => {
    locales.forEach((locale) => {
      routes.push({
        url: `${base}/${locale}/${page}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.5,
      });
    });
  });

  // Startup pages
  startups.forEach((startup) => {
    locales.forEach((locale) => {
      routes.push({
        url: `${base}/${locale}/startups/${startup.slug}`,
        lastModified: new Date(startup.date),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    });
  });

  // Sector pages
  sectors.forEach((sector) => {
    locales.forEach((locale) => {
      routes.push({
        url: `${base}/${locale}/sectors/${sector.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    });
  });

  // Investor pages
  investors.forEach((investor) => {
    locales.forEach((locale) => {
      routes.push({
        url: `${base}/${locale}/investors/${investor.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    });
  });

  return routes;
}
