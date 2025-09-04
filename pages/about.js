import Head from "next/head";

export default function About() {
  return (
    <>
      <Head>
        <title>About Statly - Global Market Dashboard</title>
        <meta
          name="description"
          content="About Statly: a global market dashboard for live indices, commodities, currencies, bonds & ADRs."
        />
        <meta
          property="og:title"
          content="About Statly - Global Market Dashboard"
        />
        <meta
          property="og:description"
          content="Learn about Statly's mission to make global market data accessible."
        />
        <meta property="og:url" content="https://statly.in/about" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://statly.in/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <main className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">About Statly</h1>
        <p className="mb-4">
          Welcome to <strong>Statly</strong> – your one-stop global market
          dashboard. Our mission is to provide users with a clean, fast, and
          reliable way to track global indices, commodities, currencies, bonds,
          and Indian ADRs all in one place.
        </p>
        <p className="mb-4">
          We are passionate about making market information accessible for
          everyone, whether you are a beginner, investor, or professional
          trader. With our watchlist, heatmap, and trend features, Statly helps
          you quickly spot opportunities and stay updated with global financial
          markets.
        </p>
        <p>
          Please note: <strong>Statly does not provide financial advice</strong>.
          All information displayed is for educational and informational
          purposes only.
        </p>
      </main>
    </>
  );
}