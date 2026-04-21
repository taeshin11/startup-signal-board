"use client";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function Footer() {
  const params = useParams();
  const locale = (params?.locale as string) || "en";

  const links = [
    { label: "About", href: `/${locale}/about` },
    { label: "How to Use", href: `/${locale}/how-to-use` },
    { label: "Privacy Policy", href: `/${locale}/privacy` },
    { label: "Terms of Service", href: `/${locale}/terms` },
  ];

  return (
    <footer
      style={{ background: "#ede8f5", borderTop: "1px solid #ddd6fe" }}
      className="mt-auto"
    >
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold" style={{ color: "#1a0030" }}>
              📊 StartupSignalBoard
            </p>
            <p className="text-xs mt-1" style={{ color: "#6b21a8" }}>
              Free startup funding data and signals dashboard.
            </p>
          </div>
          <div className="text-center">
            <div className="text-xs font-mono" style={{ color: "#7e22ce" }}>
              <span>Visitors today: 1,247</span>
              <span className="mx-2">·</span>
              <span>Total: 89,412</span>
            </div>
          </div>
          <div className="flex gap-4 text-xs" style={{ color: "#7e22ce" }}>
            <span>Data sourced from public reports</span>
          </div>
        </div>

        {/* Navigation links */}
        <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs hover:underline transition-colors"
              style={{ color: "#7e22ce" }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-purple-200 text-center text-xs" style={{ color: "#9ca3af" }}>
          © {new Date().getFullYear()} StartupSignalBoard. All data from public sources. Not investment advice.
        </div>
      </div>
    </footer>
  );
}
