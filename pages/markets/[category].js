import Head from "next/head";
import Script from "next/script";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Sparkline from "../../components/Sparkline";
import PriceCell from "../../components/PriceCell"; // ✅ NEW
import { categories, indexNames, getIcon } from "../../utils/markets";
import axios from "axios";

const seoConfig = {
  indian: {
    title: "Indian Stock Market Live - Nifty 50, Sensex, BankNifty | Statly",
    description:
      "Track Indian stock indices including Nifty 50, Sensex, BankNifty, IT, Pharma, Midcap and more with live updates.",
    keywords: "Nifty 50, Sensex, BankNifty, Indian stock market live, Nifty Midcap",
  },
  us: {
    title: "US Stock Market Live - Dow Jones, Nasdaq, S&P 500 | Statly",
    description:
      "Track US stock indices including Dow Jones, Nasdaq 100, S&P 500, Russell 2000 with live updates.",
    keywords: "Dow Jones, Nasdaq, S&P 500, Russell 2000, US stock market live",
  },
  european: {
    title: "European Stock Market Live - FTSE, DAX, CAC 40 | Statly",
    description:
      "Track European stock indices including FTSE 100, DAX, CAC 40, STOXX 50 with live updates.",
    keywords: "FTSE 100, DAX, CAC 40, STOXX 50, European markets",
  },
  asian: {
    title: "Asian Stock Market Live - Nikkei, Hang Seng, Shanghai | Statly",
    description:
      "Track Asian stock indices including Nikkei 225, Hang Seng, Shanghai Composite, KOSPI with live updates.",
    keywords: "Nikkei 225, Hang Seng, Shanghai Composite, KOSPI, Asian stock market",
  },
  commodities: {
    title: "Live Commodities - Gold, Silver, Crude Oil, Natural Gas | Statly",
    description:
      "Track live commodities including Gold, Silver, Crude Oil, and Natural Gas with real-time market updates.",
    keywords: "Gold price, Silver price, Crude Oil price, Natural Gas price",
  },
  currencies: {
    title: "Forex Live - USD/INR, EUR/USD, GBP/USD, USD/JPY | Statly",
    description:
      "Track live forex currency pairs including USD/INR, EUR/USD, GBP/USD, and USD/JPY with updated rates.",
    keywords: "USD/INR, EUR/USD, GBP/USD, USD/JPY, forex live",
  },
  bonds: {
    title: "Live Bonds - US 10Y, US 30Y, India 10Y Bond | Statly",
    description:
      "Track live bond yields including US 10Y, US 30Y, and India 10Y Government Bonds.",
    keywords: "US 10Y bond, US 30Y bond, India 10Y bond, bond yields",
  },
  adrs: {
    title: "Indian ADRs Live - Infosys, Wipro, ICICI, HDFC Bank | Statly",
    description:
      "Track live Indian ADRs including Infosys, Wipro, ICICI Bank, and HDFC Bank traded in US markets.",
    keywords: "Infosys ADR, Wipro ADR, ICICI Bank ADR, HDFC Bank ADR",
  },
};

export default function MarketCategory({ category, data, lastUpdated }) {
  const seo = seoConfig[category] || {
    title: "Global Markets Live Dashboard | Statly",
    description:
      "Track live global markets including indices, commodities, currencies, and bonds.",
    keywords: "global markets, live indices, commodities, forex, bonds",
  };

  return (
    <>
      <Head>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords} />
        <link rel="canonical" href={`https://yourdomain.com/markets/${category}`} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://yourdomain.com/markets/${category}`} />
        <meta property="og:image" content="https://yourdomain.com/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      {/* JSON-LD Breadcrumb Schema */}
      <Script
        id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://yourdomain.com/" },
              { "@type": "ListItem", position: 2, name: "Markets", item: "https://yourdomain.com/markets" },
              { "@type": "ListItem", position: 3, name: category, item: `https://yourdomain.com/markets/${category}` },
            ],
          }),
        }}
      />


      <main className="max-w-6xl mx-auto p-6">
        {/* Breadcrumb visible */}
        <div className="text-sm text-gray-600 mb-4">
          <a href="/" className="text-blue-600 hover:underline">Home</a> ›{" "}
          <a href="/markets" className="text-blue-600 hover:underline">Markets</a> ›{" "}
          <span className="font-semibold capitalize">{category}</span>
        </div>

        <h1 className="text-3xl font-bold mb-4">{seo.title}</h1>
        <p className="text-gray-600 mb-6">{seo.description}</p>

        {/* Desktop Table */}
        <div className="bg-white shadow rounded-lg overflow-x-auto hidden sm:block">
          <table className="w-full text-sm text-center border-collapse">
            <thead>
              <tr className="border-b bg-gray-100 text-gray-700">
                <th className="py-2">Status</th>
                <th className="py-2">Name</th>
                <th className="py-2">LTP</th>
                <th className="py-2">Change</th>
                <th className="py-2">% Chg</th>
                <th className="py-2">Trend</th>
              </tr>
            </thead>
            <tbody>
              {data.map((idx, i) =>
                idx.error ? null : (
                  <tr key={i} className="border-b hover:bg-gray-50">
                     {/* ✅ New Status column */}
  <td>
    <span
      className={
        idx.marketStatus === "Open"
          ? "text-green-600 font-semibold"
          : idx.marketStatus === "Pre-Market"
          ? "text-yellow-600 font-semibold"
          : idx.marketStatus === "Post-Market"
          ? "text-orange-600 font-semibold"
          : "text-gray-500"
      }
    >
      {idx.marketStatus}
    </span>
  </td>
                    <td className="py-2 px-2 flex items-center gap-2 font-medium text-blue-600">
                      <span>{getIcon(idx.symbol)}</span>
                      <a
                        href={`https://finance.yahoo.com/quote/${idx.symbol}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {indexNames[idx.symbol] || idx.symbol}
                      </a>
                    </td>

                    <td>
  <PriceCell value={idx.price} />
</td>

                    {/* Change */}
                    <td className={idx.change >= 0 ? "text-green-600" : "text-red-600"}>
                      {idx.change}
                    </td>

                    {/* Percent */}
                    <td className={idx.percent >= 0 ? "text-green-600" : "text-red-600"}>
                      {idx.percent}%
                    </td>

                    {/* Sparkline */}
                    <td>{idx.history && <Sparkline data={idx.history} />}</td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="sm:hidden grid gap-4">
          {data.map(
            (idx, i) =>
              !idx.error && (
                <div key={i} className="bg-white shadow rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-blue-600 flex items-center gap-2">
                      {getIcon(idx.symbol)} {indexNames[idx.symbol] || idx.symbol}
                    </h3>
                    <span className={idx.change >= 0 ? "text-green-600" : "text-red-600"}>
                      {idx.percent}%
                    </span>
                  </div>
                  {/* ✅ Add flicker animation for mobile price too */}
                  <p className="text-lg font-bold">
                    <span className="inline-block">
                      <PriceCell value={idx.price} />
                    </span>
                  </p>
                  <p className={idx.change >= 0 ? "text-green-600" : "text-red-600"}>{idx.change}</p>
                  {idx.history && <div className="w-full h-12"><Sparkline data={idx.history} /></div>}
                </div>
              )
          )}
        </div>

        {lastUpdated && (
          <p className="text-xs text-gray-500 text-center mt-6">
            ⏱ Last updated: {lastUpdated}
          </p>
        )}

        {/* Disclaimer */}
        <div className="mt-10 p-4 bg-yellow-50 border-l-4 border-yellow-400 text-sm text-gray-700 rounded">
          ⚠️ <b>Disclaimer:</b> The market data displayed on Statly is for informational and educational purposes only. 
          Prices are derived from Yahoo Finance and may be delayed. Data may differ from actual market prices. 
          Statly accepts no liability for trading or investment decisions made using this information.
        </div>
      </main>

    </>
  );
}

// ✅ Pre-render all market pages
export async function getStaticPaths() {
  const paths = Object.keys(categories).map((c) => ({ params: { category: c } }));
  return { paths, fallback: false };
}

// ✅ Fetch live data at build-time & revalidate every 60s
export async function getStaticProps({ params }) {
  const { category } = params;
  const symbols = categories[category] || [];

  const results = await Promise.all(
    symbols.map(async (s) => {
      try {
        const res = await axios.get(
          `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(s)}`
        );
        const result = res.data.chart.result?.[0];
        if (!result) return { symbol: s, error: true };

const price = result.meta.regularMarketPrice;
const prevClose = result.meta.chartPreviousClose;
const change = (price - prevClose).toFixed(2);
const percent = ((change / prevClose) * 100).toFixed(2);

// ✅ Market Status
let marketStatus = "Closed";
const now = Math.floor(Date.now() / 1000);

if (result.meta.currentTradingPeriod) {
  const { pre, regular, post } = result.meta.currentTradingPeriod;
  if (now >= pre.start && now < pre.end) marketStatus = "Pre-Market";
  else if (now >= regular.start && now < regular.end) marketStatus = "Open";
  else if (now >= post.start && now < post.end) marketStatus = "Post-Market";
}

        return {
          symbol: s,
          price: price.toFixed(2),
          change,
          percent,
        };
      } catch {
        return { symbol: s, error: true };
      }
    })
  );

  return {
    props: {
      category,
      data: results,
      lastUpdated: new Date().toLocaleTimeString(),
    },
    revalidate: 60, // ISR: Refresh every 60s
  };
}