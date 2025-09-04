import Head from "next/head";

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Privacy Policy - Statly</title>
        <meta
          name="description"
          content="Read Statly's privacy policy regarding data collection, cookies, and Google AdSense usage."
        />
        <meta property="og:title" content="Privacy Policy - Statly" />
        <meta
          property="og:description"
          content="How Statly handles your privacy and data when using our services."
        />
        <meta property="og:url" content="https://statly.in/privacy" />
        <meta property="og:type" content="website" />
      </Head>

      <main className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
        <p className="mb-4">
          At <strong>Statly</strong>, your privacy is important to us. This
          Privacy Policy explains how we collect, use, and protect your personal
          information when you use our website.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Information We Collect</h2>
        <ul className="list-disc pl-6 mb-4">
          <li>
            Non-personal information such as browser type, device, and pages
            visited.
          </li>
          <li>
            If you subscribe to alerts or newsletters, we may collect your email
            address.
          </li>
        </ul>

        <h2 className="text-xl font-semibold mt-6 mb-2">How We Use Information</h2>
        <p className="mb-4">
          We use collected data to improve user experience, provide updates, and
          display personalized content and ads (via Google AdSense or other ad
          partners).
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Cookies</h2>
        <p className="mb-4">
          Statly uses cookies and similar technologies to improve your browsing
          experience and serve relevant ads.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Third-Party Services</h2>
        <p className="mb-4">
          We use Google AdSense and analytics tools. These may collect anonymous
          data in line with their own privacy policies.
        </p>

        <p className="mt-6">
          If you have questions, please contact us at:{" "}
          <strong>support@statly.in</strong>
        </p>
      </main>
    </>
  );
}