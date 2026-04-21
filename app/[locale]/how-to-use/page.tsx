import type { Metadata } from "next";
import Link from "next/link";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await params;
  return {
    title: "How to Use StartupSignalBoard — FAQ & Guide",
    description:
      "Learn how to track startup funding rounds on StartupSignalBoard. FAQ covering funding rounds, VC investing, valuations, unicorn startups, SAFE notes, and finding jobs at well-funded startups.",
  };
}

const faqs = [
  {
    q: "What is a funding round?",
    a: "A funding round is a structured process where a startup raises capital from investors in exchange for equity (ownership shares) or convertible instruments like SAFE notes. Rounds are typically named by stage — Seed, Series A, B, C, etc. — reflecting the company's maturity and the size of capital needed. Each round usually comes with a valuation, a term sheet, and due diligence before closing.",
  },
  {
    q: "What is the difference between Seed and Series A?",
    a: "A Seed round is typically the first formal institutional funding a startup raises, usually ranging from $500K to $5M. The company is often pre-revenue or in early traction, and investors are betting on the team and idea. A Series A is the next stage — usually $5M to $25M — where the startup has demonstrated product-market fit and is ready to scale. Series A investors expect clearer metrics: MAUs, ARR, retention, and a path to profitability.",
  },
  {
    q: "What do VCs look for in startups?",
    a: "Venture capitalists evaluate several factors: (1) Team — the founder's domain expertise, execution track record, and resilience. (2) Market — is the addressable market large enough (ideally $1B+) to produce a venture-scale return? (3) Product — does the solution have strong differentiation and defensibility? (4) Traction — revenue growth, user growth, or engagement metrics. (5) Business model — clear path to monetization. (6) Timing — why is now the right moment for this product?",
  },
  {
    q: "What is pre-money vs post-money valuation?",
    a: "Pre-money valuation is what investors agree the company is worth before the new investment is added. Post-money valuation is the company's value after the investment closes (pre-money + investment amount). For example, if a startup has a $10M pre-money valuation and raises $2M, its post-money valuation is $12M — and investors own 2/12 = 16.7% of the company. SAFE notes often specify a valuation cap, which is effectively the maximum pre-money valuation at which the SAFE converts to equity.",
  },
  {
    q: "What is a unicorn startup?",
    a: "A unicorn is a privately held startup with a valuation of $1 billion or more. The term was coined by venture capitalist Aileen Lee in 2013, when such companies were considered rare. As of 2024, there are over 1,200 unicorns globally. Companies valued at $10B+ are called decacorns, and $100B+ are called hectocorns. Valuation is typically established in the most recent funding round or secondary market transactions.",
  },
  {
    q: "How can I invest in startups?",
    a: "Individual investors can access startup equity through several routes: (1) Equity crowdfunding platforms like Republic, Wefunder, or StartEngine (open to non-accredited investors under Regulation CF). (2) Angel investing syndicates like AngelList, where accredited investors co-invest alongside experienced angels. (3) Venture capital funds that accept LP (limited partner) commitments, though minimums are often $100K–$1M. (4) Secondary markets like Forge or EquityZen for shares in late-stage pre-IPO companies. Note: startup investing is high-risk and illiquid.",
  },
  {
    q: "What is a SAFE note?",
    a: "A SAFE (Simple Agreement for Future Equity) is a financing instrument created by Y Combinator. Instead of giving investors shares immediately, a SAFE gives them the right to receive equity at a future priced round, typically at a discount or subject to a valuation cap. SAFEs are simpler and faster to close than convertible notes (they have no interest rate or maturity date). They are most common in pre-seed and seed rounds. Post-money SAFEs (introduced in 2018) specify dilution on a post-money basis, giving founders clearer cap table math.",
  },
  {
    q: "What sectors are getting funded?",
    a: "As of 2024-2025, the highest-funded sectors include: (1) Artificial Intelligence & Machine Learning — generative AI, AI infrastructure, enterprise AI tooling. (2) Climate Tech & Clean Energy — battery technology, carbon capture, grid modernization. (3) Healthcare & Biotech — GLP-1 drug development, digital health, diagnostics. (4) Fintech — embedded finance, B2B payments, insurance tech. (5) Defense & Dual-Use Tech — autonomous systems, satellite communications, cybersecurity. You can browse StartupSignalBoard's sector pages for detailed breakdowns with funding totals and deal counts.",
  },
  {
    q: "How do I find jobs at well-funded startups?",
    a: "StartupSignalBoard makes this easy: browse our startup pages to find recently funded companies, then click through to their profiles. Well-funded startups are actively hiring after raising capital. Other strategies: (1) Follow announcement posts on LinkedIn after funding news breaks. (2) Check company career pages directly 30-60 days after a funding announcement. (3) Use job boards that filter by funding stage, like Wellfound (formerly AngelList Talent), Pallet, or YC's Work at a Startup. (4) Join VC firm newsletters — firms often blast their portfolio's open roles to subscribers.",
  },
  {
    q: "What is a startup acqui-hire?",
    a: "An acqui-hire (acquisition + hire) is when a larger company acquires a startup primarily to bring on its team, not its product or technology. The acquirer typically shuts down or pivots the startup's product and integrates the founders and engineers into internal teams. Acqui-hires are common when startups fail to reach product-market fit but have strong engineering or AI talent. Investors generally receive a small return; founders may receive retention bonuses tied to employment contracts. The term became widely used during the 2010s talent wars among Big Tech companies.",
  },
];

export default async function HowToUsePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Header */}
      <div
        className="rounded-2xl p-8 mb-8 text-center"
        style={{ background: "linear-gradient(135deg, #1a0030 0%, #4c1d95 50%, #7c3aed 100%)" }}
      >
        <div
          className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
          style={{ background: "rgba(196,181,253,0.2)", color: "#c4b5fd", border: "1px solid rgba(196,181,253,0.3)" }}
        >
          Guide & FAQ
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
          How to Use StartupSignalBoard
        </h1>
        <p className="text-purple-200 text-lg max-w-2xl mx-auto">
          Everything you need to know about tracking startup funding, understanding
          VC terminology, and getting the most out of our platform.
        </p>
      </div>

      {/* Quick Start */}
      <div className="card mb-8">
        <h2 className="text-xl font-bold mb-4" style={{ color: "#1a0030" }}>
          Quick Start Guide
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { step: "1", icon: "🔍", title: "Browse Startups", desc: "Search and filter funding rounds by stage, sector, and amount.", href: `/${locale}/startups` },
            { step: "2", icon: "🏢", title: "Explore Sectors", desc: "See capital flow across AI, Fintech, Climate Tech, and more.", href: `/${locale}/sectors` },
            { step: "3", icon: "🏦", title: "Track Investors", desc: "Follow top VCs and see their latest portfolio activity.", href: `/${locale}/investors` },
          ].map((item) => (
            <Link
              key={item.step}
              href={item.href}
              className="block p-4 rounded-xl text-center hover:shadow-md transition-all hover:-translate-y-0.5"
              style={{ background: "#f5f0ff", border: "1px solid #e9d5ff" }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white mx-auto mb-3"
                style={{ background: "#9333ea" }}
              >
                {item.step}
              </div>
              <div className="text-2xl mb-2">{item.icon}</div>
              <p className="font-semibold text-sm" style={{ color: "#1a0030" }}>{item.title}</p>
              <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <h2 className="text-2xl font-bold mb-6" style={{ color: "#1a0030" }}>
        Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="card">
            <h3 className="font-bold text-base mb-2" style={{ color: "#1a0030" }}>
              <span className="text-purple-400 mr-2">Q:</span>
              {faq.q}
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              <span className="font-semibold" style={{ color: "#7e22ce" }}>A:</span>{" "}
              {faq.a}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div
        className="mt-10 rounded-2xl p-8 text-center"
        style={{ background: "linear-gradient(135deg, #f5f0ff, #ede8f5)" }}
      >
        <h3 className="text-xl font-bold mb-2" style={{ color: "#1a0030" }}>
          Ready to explore funding data?
        </h3>
        <p className="text-gray-600 text-sm mb-4">
          StartupSignalBoard is completely free. No account required.
        </p>
        <Link
          href={`/${locale}/startups`}
          className="inline-block px-8 py-3 rounded-full font-semibold text-white transition-all hover:scale-105"
          style={{ background: "#9333ea" }}
        >
          Browse Funding Rounds →
        </Link>
      </div>
    </div>
  );
}
