import Head from "next/head";

export default function Disclaimer() {
  return (
    <>
      <Head>
        <title>Disclaimer - Statly</title>
        <meta
          name="description"
          content="Disclaimer: Statly provides market data for informational purposes only. Not for trading or financial advice."
        />
        <meta property="og:title" content="Disclaimer - Statly" />
        <meta
          property="og:description"
          content="Market data on Statly is derived and may not be accurate or real-time."
        />
        <meta property="og:url" content="https://statly.in/disclaimer" />
        <meta property="og:type" content="website" />
      </Head>

      <main className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">Disclaimer</h1>
        <p className="mb-4">
          The market data displayed on <strong>Statly</strong> is provided for
          informational and educational purposes only. We do not guarantee the
          accuracy, completeness, or timeliness of the information presented.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">No Financial Advice</h2>
        <p className="mb-4">
          Statly does not provide financial, investment, or trading advice. Users
          should consult with licensed financial professionals before making any
          decisions.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Market Data</h2>
        <p className="mb-4">
          Derived prices are not provided by exchanges. They are derived from
          third-party sources such as Yahoo Finance, market makers, or CFD OTC
          markets. Prices are indicative only and may differ from actual exchange
          values.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Liability</h2>
        <p className="mb-4">
          Statly is not responsible for any trading losses or damages incurred
          from using this data. Please use official exchange data for trading.
        </p>

        <p className="mt-6">By using this website, you agree to this disclaimer.</p>
      </main>
    </>
  );
}