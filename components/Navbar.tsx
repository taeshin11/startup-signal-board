"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const locales = [
  { code: "en", label: "EN" },
  { code: "ko", label: "KO" },
  { code: "ja", label: "JA" },
  { code: "zh", label: "ZH" },
  { code: "es", label: "ES" },
  { code: "fr", label: "FR" },
  { code: "de", label: "DE" },
  { code: "pt", label: "PT" },
];

export default function Navbar({ locale }: { locale: string }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: `/${locale}`, label: "Home" },
    { href: `/${locale}/startups`, label: "Startups" },
    { href: `/${locale}/sectors`, label: "Sectors" },
    { href: `/${locale}/investors`, label: "Investors" },
    { href: `/${locale}/ipos`, label: "IPOs" },
  ];

  function switchLocale(newLocale: string) {
    const segments = pathname.split("/");
    segments[1] = newLocale;
    return segments.join("/");
  }

  return (
    <nav
      style={{ background: "#1a0030", borderBottom: "1px solid #4c1d95" }}
      className="sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
        <Link href={`/${locale}`} className="flex items-center gap-2">
          <span className="text-lg font-bold text-white">
            📊 <span style={{ color: "#c084fc" }}>Startup</span>
            <span className="text-white">SignalBoard</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-purple-200 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Locale switcher */}
        <div className="hidden md:flex items-center gap-1">
          {locales.map((l) => (
            <Link
              key={l.code}
              href={switchLocale(l.code)}
              className={`text-xs px-2 py-1 rounded font-mono transition-colors ${
                l.code === locale
                  ? "bg-purple-700 text-white"
                  : "text-purple-300 hover:text-white hover:bg-purple-800"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            width="20"
            height="20"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: "#1a0030" }} className="md:hidden border-t border-purple-800 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block px-4 py-3 text-sm text-purple-200 hover:text-white hover:bg-purple-900"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-wrap gap-1 px-4 pt-3 border-t border-purple-800 mt-2">
            {locales.map((l) => (
              <Link
                key={l.code}
                href={switchLocale(l.code)}
                className={`text-xs px-2 py-1 rounded font-mono ${
                  l.code === locale
                    ? "bg-purple-700 text-white"
                    : "text-purple-300 hover:text-white"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
