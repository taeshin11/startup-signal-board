import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await params;
  return {
    title: "Terms of Service — StartupSignalBoard",
    description:
      "StartupSignalBoard terms of service. Funding information is from public sources and is not investment advice. Past funding rounds do not guarantee company success.",
  };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await params;
  const lastUpdated = "April 13, 2025";

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "#1a0030" }}>
          Terms of Service
        </h1>
        <p className="text-sm text-gray-500">Last updated: {lastUpdated}</p>
      </div>

      {/* Important disclaimer banner */}
      <div
        className="rounded-xl p-5 mb-8 border-l-4"
        style={{ background: "#fdf4ff", borderColor: "#9333ea" }}
      >
        <p className="text-sm font-semibold mb-1" style={{ color: "#7e22ce" }}>
          Important Notice
        </p>
        <p className="text-sm text-gray-700">
          The information provided on StartupSignalBoard is sourced from public records and is
          intended for informational purposes only. <strong>Nothing on this site constitutes
          investment advice.</strong> Past funding rounds do not guarantee future company success.
          We are not affiliated with any venture capital firm, startup, or financial institution.
        </p>
      </div>

      <div className="space-y-6 text-gray-700 text-sm leading-relaxed">

        {/* Acceptance */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using StartupSignalBoard (&ldquo;the Service&rdquo;), operated at{" "}
            <strong>startup-signal-board.vercel.app</strong>, you agree to be bound by these Terms
            of Service (&ldquo;Terms&rdquo;). If you do not agree to these Terms, please do not use the
            Service. We reserve the right to update these Terms at any time. Continued use of the
            Service after changes constitutes acceptance of the revised Terms.
          </p>
        </div>

        {/* Description */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            2. Description of Service
          </h2>
          <p className="mb-3">
            StartupSignalBoard is a free, publicly accessible dashboard that aggregates startup
            funding information from public sources including SEC filings, company press releases,
            and publicly available databases. We provide this information to help investors,
            founders, job seekers, and analysts stay informed about the venture capital and startup
            ecosystem.
          </p>
          <p>
            The Service is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. We make no
            warranties, expressed or implied, regarding the accuracy, completeness, timeliness, or
            reliability of any information on the Service.
          </p>
        </div>

        {/* Not Investment Advice */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            3. Not Investment Advice
          </h2>
          <p className="mb-3">
            <strong style={{ color: "#1a0030" }}>The content on StartupSignalBoard does not constitute investment advice,
            financial advice, trading advice, or any other sort of professional advice.</strong>
          </p>
          <p className="mb-3">
            You should not make any investment decision based solely on information obtained from
            this Service. Always conduct your own due diligence and consult with a licensed
            financial advisor, attorney, or other qualified professional before making investment
            decisions.
          </p>
          <p>
            StartupSignalBoard shall not be liable for any investment decisions made based on
            information provided through the Service. Past funding activity does not guarantee
            future company performance, returns, or success.
          </p>
        </div>

        {/* Data Accuracy */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            4. Data Accuracy and Sources
          </h2>
          <p className="mb-3">
            All funding data displayed on StartupSignalBoard is sourced from publicly available
            information. We make reasonable efforts to ensure accuracy, but we cannot guarantee
            that all information is current, complete, or error-free. Funding amounts, valuations,
            and company statuses may change after our data is collected.
          </p>
          <p>
            If you identify inaccurate information, please contact us so we can investigate and
            correct the data as appropriate.
          </p>
        </div>

        {/* No Affiliation */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            5. No Affiliation
          </h2>
          <p>
            StartupSignalBoard is an independent platform. We are not affiliated with, endorsed by,
            or partnered with any venture capital firm, startup, angel investor, investment bank,
            or financial institution featured or mentioned on the Service. Company names, logos, and
            trademarks are the property of their respective owners and are used solely for
            identification and informational purposes under fair use.
          </p>
        </div>

        {/* User Conduct */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            6. Acceptable Use
          </h2>
          <p className="mb-2">By using the Service, you agree not to:</p>
          <ul className="space-y-1 pl-4">
            {[
              "Scrape, crawl, or systematically download data from the Service without prior written consent.",
              "Use the Service for any unlawful purpose or in violation of any applicable laws.",
              "Attempt to gain unauthorized access to any portion of the Service or its related systems.",
              "Use the Service to distribute spam, malware, or other harmful content.",
              "Reproduce or republish our content without attribution and a link back to the original page.",
              "Misrepresent information from the Service as your own proprietary research or data.",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span style={{ color: "#9333ea" }}>·</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Intellectual Property */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            7. Intellectual Property
          </h2>
          <p>
            The Service, including its original design, features, and functionality, is owned by
            StartupSignalBoard and is protected by applicable intellectual property laws. Our
            curated content, editorial selections, and site design may not be copied or reproduced
            without our express written permission. Underlying public data (e.g., SEC filings) is
            not owned by us and remains in the public domain.
          </p>
        </div>

        {/* Limitation of Liability */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            8. Limitation of Liability
          </h2>
          <p className="mb-3">
            To the maximum extent permitted by applicable law, StartupSignalBoard shall not be
            liable for any indirect, incidental, special, consequential, or punitive damages,
            including but not limited to loss of profits, data, or goodwill, arising out of or
            related to your use of the Service.
          </p>
          <p>
            Our total liability for any claims arising from or related to the Service shall not
            exceed one hundred US dollars ($100).
          </p>
        </div>

        {/* Governing Law */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            9. Governing Law
          </h2>
          <p>
            These Terms shall be governed and construed in accordance with applicable law, without
            regard to conflict of law provisions. Any dispute arising from these Terms or your use
            of the Service shall be resolved through good-faith negotiation, and if unresolved,
            through binding arbitration.
          </p>
        </div>

        {/* Contact */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            10. Contact Us
          </h2>
          <p>
            If you have any questions about these Terms of Service, please contact us at:{" "}
            <a
              href="mailto:legal@startup-signal-board.vercel.app"
              className="underline"
              style={{ color: "#7e22ce" }}
            >
              legal@startup-signal-board.vercel.app
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
