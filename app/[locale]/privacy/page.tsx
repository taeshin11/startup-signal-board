import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await params;
  return {
    title: "Privacy Policy — StartupSignalBoard",
    description:
      "StartupSignalBoard privacy policy. Learn how we collect, use, and protect your information when you use our startup funding tracker.",
  };
}

export default async function PrivacyPage({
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
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-500">Last updated: {lastUpdated}</p>
      </div>

      <div className="space-y-6 text-gray-700 text-sm leading-relaxed">
        {/* Intro */}
        <div className="card">
          <p>
            StartupSignalBoard (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) operates the website{" "}
            <strong>startup-signal-board.vercel.app</strong> (the &ldquo;Service&rdquo;). This Privacy Policy
            describes how we collect, use, and share information when you use our Service. By
            using StartupSignalBoard, you agree to the collection and use of information in
            accordance with this policy.
          </p>
        </div>

        {/* Information We Collect */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            1. Information We Collect
          </h2>
          <p className="mb-3">
            <strong>Usage Data.</strong> We automatically collect certain information when you visit
            our website, including your IP address, browser type, browser version, the pages you
            visit, the time and date of your visit, the time spent on those pages, and other
            diagnostic data. This data is collected anonymously and used only for analytics purposes.
          </p>
          <p className="mb-3">
            <strong>Cookies.</strong> We use cookies and similar tracking technologies to improve
            your experience. Cookies are small files stored on your device. You can instruct your
            browser to refuse all cookies or to indicate when a cookie is being sent. However, if
            you do not accept cookies, some portions of our Service may not function properly.
          </p>
          <p>
            <strong>Advertising.</strong> We use Google AdSense to display advertisements. Google
            AdSense may use cookies and web beacons to collect data including your IP address,
            browser type, and browsing history to serve relevant ads. Please refer to
            Google&rsquo;s Privacy Policy at{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
              style={{ color: "#7e22ce" }}
            >
              policies.google.com/privacy
            </a>{" "}
            for more information.
          </p>
        </div>

        {/* How We Use Your Information */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            2. How We Use Your Information
          </h2>
          <p className="mb-2">We use the collected data to:</p>
          <ul className="space-y-1 pl-4">
            {[
              "Provide and maintain our Service",
              "Improve, personalize, and expand our Service",
              "Understand and analyze how you use our Service",
              "Detect, prevent, and address technical issues",
              "Serve relevant advertisements via Google AdSense",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span style={{ color: "#9333ea" }}>·</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Third-Party Services */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            3. Third-Party Services
          </h2>
          <p className="mb-3">
            Our Service may contain links to third-party websites or services that are not operated
            by us. We have no control over and assume no responsibility for the content, privacy
            policies, or practices of any third-party sites. We encourage you to review the privacy
            policies of every site you visit.
          </p>
          <p>
            We use the following third-party services that may collect information:
          </p>
          <ul className="mt-2 space-y-1 pl-4">
            {[
              "Google Analytics — website traffic analysis",
              "Google AdSense — advertising",
              "Vercel — website hosting and performance analytics",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span style={{ color: "#9333ea" }}>·</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Data Retention */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            4. Data Retention
          </h2>
          <p>
            We retain usage data for internal analysis purposes for a maximum of 26 months. We do
            not store personally identifiable information unless you contact us directly (e.g., via
            email), in which case we retain your contact information only as long as necessary to
            respond to your inquiry.
          </p>
        </div>

        {/* Your Rights */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            5. Your Rights
          </h2>
          <p className="mb-3">
            Depending on your location, you may have the following rights regarding your personal
            data:
          </p>
          <ul className="space-y-1 pl-4">
            {[
              "The right to access — you can request copies of your personal data.",
              "The right to rectification — you can request that we correct inaccurate data.",
              "The right to erasure — you can request that we delete your personal data.",
              "The right to restrict processing — you can request that we limit how we use your data.",
              "The right to object — you can object to our processing of your personal data.",
              "The right to data portability — you can request that we transfer your data to another organization.",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span style={{ color: "#9333ea" }}>·</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-3">
            To exercise any of these rights, please contact us at the email address below.
          </p>
        </div>

        {/* Children */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            6. Children&apos;s Privacy
          </h2>
          <p>
            Our Service is not directed to individuals under the age of 13. We do not knowingly
            collect personally identifiable information from children under 13. If you are a parent
            or guardian and believe your child has provided us with personal information, please
            contact us so we can take appropriate action.
          </p>
        </div>

        {/* Changes */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            7. Changes to This Privacy Policy
          </h2>
          <p>
            We may update our Privacy Policy from time to time. We will notify you of any changes
            by posting the new Privacy Policy on this page and updating the &ldquo;Last updated&rdquo; date.
            You are advised to review this Privacy Policy periodically for any changes. Changes to
            this Privacy Policy are effective when they are posted on this page.
          </p>
        </div>

        {/* Contact */}
        <div className="card">
          <h2 className="text-lg font-bold mb-3" style={{ color: "#1a0030" }}>
            8. Contact Us
          </h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at:{" "}
            <a
              href="mailto:privacy@startup-signal-board.vercel.app"
              className="underline"
              style={{ color: "#7e22ce" }}
            >
              privacy@startup-signal-board.vercel.app
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
