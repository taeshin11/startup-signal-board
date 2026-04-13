import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { routing } from "../../i18n/routing";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import AdPlaceholder from "../../components/AdPlaceholder";
import "../globals.css";

type Locale = "en" | "ko" | "ja" | "zh" | "es" | "fr" | "de" | "pt";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: {
      default: "StartupSignalBoard — Startup Funding & Signals",
      template: "%s | StartupSignalBoard",
    },
    description: "Free startup funding data, valuations, and signals dashboard.",
    metadataBase: new URL("https://startup-signal-board.vercel.app"),
    openGraph: {
      siteName: "StartupSignalBoard",
      type: "website",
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
          <Footer />
          <AdPlaceholder type="social" />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
