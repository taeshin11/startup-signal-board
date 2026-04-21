import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { routing } from "../../i18n/routing";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import AdPlaceholder from "../../components/AdPlaceholder";
import "../globals.css";
import { FeedbackButton } from '@/components/FeedbackButton';
import { AdSocialBar } from '@/components/ads/AdSocialBar';

type Locale = "en" | "ko" | "ja" | "zh" | "es" | "fr" | "de" | "pt";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: {
      default: "Startup Funding Tracker — VC Rounds & Investments | StartupSignalBoard",
      template: "%s | StartupSignalBoard",
    },
    description:
      "Track startup funding rounds, VC investments, and emerging tech companies. See latest Seed, Series A, B, C rounds updated daily.",
    keywords: [
      "startup funding",
      "VC investment",
      "startup tracker",
      "funding rounds",
      "Series A",
      "unicorn startups",
      "venture capital",
      "startup news",
      "tech startups funded",
    ],
    metadataBase: new URL("https://startup-signal-board.vercel.app"),
    openGraph: {
      siteName: "StartupSignalBoard",
      type: "website",
      title: "Startup Funding Tracker — VC Rounds & Investments | StartupSignalBoard",
      description:
        "Track startup funding rounds, VC investments, and emerging tech companies. See latest Seed, Series A, B, C rounds updated daily.",
      url: "https://startup-signal-board.vercel.app",
      images: [
        {
          url: "https://startup-signal-board.vercel.app/og-image.png",
          width: 1200,
          height: 630,
          alt: "StartupSignalBoard — Startup Funding Tracker",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Startup Funding Tracker — VC Rounds & Investments | StartupSignalBoard",
      description:
        "Track startup funding rounds, VC investments, and emerging tech companies. See latest Seed, Series A, B, C rounds updated daily.",
      images: ["https://startup-signal-board.vercel.app/og-image.png"],
    },
    alternates: {
      canonical: "https://startup-signal-board.vercel.app",
      languages: {
        en: "https://startup-signal-board.vercel.app/en",
        ko: "https://startup-signal-board.vercel.app/ko",
        ja: "https://startup-signal-board.vercel.app/ja",
        zh: "https://startup-signal-board.vercel.app/zh",
        es: "https://startup-signal-board.vercel.app/es",
        fr: "https://startup-signal-board.vercel.app/fr",
        de: "https://startup-signal-board.vercel.app/de",
        pt: "https://startup-signal-board.vercel.app/pt",
      },
    },
    other: {
      "google-adsense-account": "ca-pub-7098271335538021",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7098271335538021" crossOrigin="anonymous"></script>

        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        {routing.locales.map((l) => (
          <link
            key={l}
            rel="alternate"
            hrefLang={l}
            href={`https://startup-signal-board.vercel.app/${l}`}
          />
        ))}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "StartupSignalBoard",
              url: "https://startup-signal-board.vercel.app",
              description: "Free startup funding data, valuations, and signals dashboard.",
              potentialAction: {
                "@type": "SearchAction",
                target: `https://startup-signal-board.vercel.app/${locale}/startups?q={search_term_string}`,
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </head>
      <body style={{ background: "#f5f0ff", color: "#1a0030", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <NextIntlClientProvider messages={messages}>
          <Navbar locale={locale as Locale} />
          <main className="flex-1">{children}</main>
      <AdSocialBar />
      <FeedbackButton siteName="StartupSignalBoard" />
          <Footer />
          <AdPlaceholder type="social" />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
