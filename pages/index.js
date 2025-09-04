import { useEffect, useState } from "react";
import Head from "next/head";
import Script from "next/script";
import Sparkline from "../components/Sparkline";

// =================== CONFIG ===================
const categories = {
  "🇮🇳 Indian Markets": [
    "^NSEI",
    "^NSEBANK",
    "^BSESN",
    "NIFTY_IT.NS",
    "NIFTY_PHARMA.NS",
    "NIFTY_MIDCAP_100.NS",
    "NIFTY_ENERGY.NS",
  ],
  "🇺🇸 US Markets": ["^DJI", "^NDX", "^GSPC", "^RUT"],
  "🇪🇺 European Markets": ["^FTSE", "^GDAXI", "^FCHI", "^STOXX50E"],
  "🌏 Asian Markets": ["^N225", "^HSI", "000001.SS", "^KS11"],
  "⛽ Commodities": ["GC=F", "SI=F", "CL=F", "NG=F"],
  "💱 Currencies": ["INR=X", "EURUSD=X", "GBPUSD=X", "JPY=X"],
  "📉 Bonds": ["^TNX", "^TYX", "IN10YB.MC"],
  "📈 Indian ADRs": ["INFY", "WIT", "IBN", "HDB"],
};

const indexNames = {
  "^NSEI": "NIFTY 50",
  "^NSEBANK": "BANKNIFTY",
  "^BSESN": "SENSEX",
  "NIFTY_IT.NS": "NIFTY IT",
  "NIFTY_PHARMA.NS": "NIFTY Pharma",
  "NIFTY_MIDCAP_100.NS": "NIFTY Midcap 100",
  "NIFTY_ENERGY.NS": "NIFTY Energy",

  "^DJI": "Dow Jones",
  "^NDX": "Nasdaq 100",
  "^GSPC": "S&P 500",
  "^RUT": "Russell 2000",

  "^FTSE": "FTSE 100",
  "^GDAXI": "DAX (Germany)",
  "^FCHI": "CAC 40 (France)",
  "^STOXX50E": "STOXX 50",

  "^N225": "Nikkei 225",
  "^HSI": "Hang Seng",
  "000001.SS": "Shanghai Composite",
  "^KS11": "KOSPI",

  "GC=F": "Gold",
  "SI=F": "Silver",
  "CL=F": "Crude Oil",
  "NG=F": "Natural Gas",

  "INR=X": "USD/INR",
  "EURUSD=X": "EUR/USD",
  "GBPUSD=X": "GBP/USD",
  "JPY=X": "USD/JPY",

  "^TNX": "US 10Y Bond",
  "^TYX": "US 30Y Bond",
  "IN10YB.MC": "India 10Y Bond",

  INFY: "Infosys ADR",
  WIT: "Wipro ADR",
  IBN: "ICICI Bank ADR",
  HDB: "HDFC Bank ADR",
};

function getIcon(symbol) {
  const icons = {
    "^NSEI": "🇮🇳",
    "^NSEBANK": "🇮🇳",
    "^BSESN": "🇮🇳",
    "NIFTY_IT.NS": "💻",
    "NIFTY_PHARMA.NS": "💊",
    "NIFTY_MIDCAP_100.NS": "📊",
    "NIFTY_ENERGY.NS": "⚡",

    "^DJI": "🇺🇸",
    "^NDX": "🇺🇸",
    "^GSPC": "🇺🇸",
    "^RUT": "🇺🇸",

    "^FTSE": "🇬🇧",
    "^GDAXI": "🇩🇪",
    "^FCHI": "🇫🇷",
    "^STOXX50E": "🇪🇺",

    "^N225": "🇯🇵",
    "^HSI": "🇭🇰",
    "000001.SS": "🇨🇳",
    "^KS11": "🇰🇷",

    "GC=F": "🥇",
    "SI=F": "🥈",
    "CL=F": "🛢️",
    "NG=F": "🔥",

    "INR=X": "🇮🇳",
    "EURUSD=X": "🇪🇺",
    "GBPUSD=X": "🇬🇧",
    "JPY=X": "🇯🇵",

    "^TNX": "🇺🇸",
    "^TYX": "🇺🇸",
    "IN10YB.MC": "🇮🇳",

    INFY: "💻",
    WIT: "💻",
    IBN: "🏦",
    HDB: "🏦",
  };
  return icons[symbol] || "📈";
}

// =================== COMPONENT ===================
export default function Home() {
  const [data, setData] = useState({});
  const [watchlist, setWatchlist] = useState([]);
  const [view, setView] = useState("table");
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("watchlist") || "[]");
    setWatchlist(saved);
  }, []);

  const toggleWatchlist = (symbol) => {
    let updated;
    if (watchlist.includes(symbol)) {
      updated = watchlist.filter((s) => s !== symbol);
    } else {
      updated = [...watchlist, symbol];
    }
    setWatchlist(updated);
    localStorage.setItem("watchlist", JSON.stringify(updated));
  };

  useEffect(() => {
    async function fetchData() {
      const newData = {};
      for (const [section, symbols] of Object.entries(categories)) {
        newData[section] = await Promise.all(
          symbols.map(async (s) => {
            const base = await fetch(
              `/api/yahoo?symbol=${encodeURIComponent(s)}`
            ).then((res) => res.json());
            if (!base.error) {
              base.history = await fetch(
                `/api/history?symbol=${encodeURIComponent(s)}`
              ).then((res) => res.json());
            }
            return base;
          })
        );
      }
      setData(newData);
      setLastUpdated(new Date().toLocaleTimeString());
    }
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  const renderTable = (indices) => (
    <div className="overflow-x-auto">
      <table className="w-full text-xs sm:text-sm text-center border-collapse">
        <thead>
          <tr className="border-b bg-gray-100 text-gray-700">
            <th>Fav</th>
            <th>Name</th>
            <th>LTP</th>
            <th>Change</th>
            <th>% Chg</th>
            <th className="hidden sm:table-cell">Trend</th>
          </tr>
        </thead>
        <tbody>
          {indices.map((idx, i) =>
            idx.error ? null : (
              <tr key={i} className="border-b">
                <td>
                  <button onClick={() => toggleWatchlist(idx.symbol)}>
                    {watchlist.includes(idx.symbol) ? "⭐" : "☆"}
                  </button>
                </td>
                <td className="py-2 flex items-center gap-2 font-medium text-blue-600 hover:underline">
                  <span>{getIcon(idx.symbol)}</span>
                  <a
                    href={`https://finance.yahoo.com/quote/${idx.symbol}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {indexNames[idx.symbol] || idx.symbol}
                  </a>
                </td>
                <td className="px-2">{idx.price}</td>
                <td
                  className={`px-2 ${
                    idx.change >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {idx.change}
                </td>
                <td
                  className={`px-2 ${
                    idx.percent >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {idx.percent}%
                </td>
                <td className="hidden sm:table-cell">
                  {idx.history && <Sparkline data={idx.history} />}
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );

  const renderHeatmap = (indices) => (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
      {indices.map((idx, i) =>
        idx.error ? null : (
          <div
            key={i}
            className={`p-4 rounded text-white text-center ${
              idx.change >= 0 ? "bg-green-500" : "bg-red-500"
            }`}
          >
            <p className="font-semibold">
              {getIcon(idx.symbol)} {indexNames[idx.symbol] || idx.symbol}
            </p>
            <p>{idx.price}</p>
            <p>{idx.percent}%</p>
          </div>
        )
      )}
    </div>
  );

  // =================== SCHEMA ===================
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Statly Global Market Dashboard",
    url: "https://yourdomain.com/",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is the market data real-time?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Data may be delayed depending on the market. Indian indices may have up to 15 minutes delay.",
        },
      },
      {
        "@type": "Question",
        name: "Can I trade using this dashboard?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Statly is for informational and educational purposes only. It is not a trading or brokerage platform.",
        },
      },
      {
        "@type": "Question",
        name: "Which markets are covered?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Statly covers Indian indices, US markets, European markets, Asian markets, commodities, forex, bonds, and Indian ADRs.",
        },
      },
    ],
  };

  // =================== RENDER ===================
  return (
    <>
      <Head>
        <title>
          Statly Global Market Dashboard - Live Indices, Commodities, Currencies
        </title>
        <meta
          name="description"
          content="Track live global market indices, commodities, currencies, bonds, and Indian ADRs with Statly. Free real-time dashboard with watchlist, heatmap, and sparkline charts."
        />
        <meta
          name="keywords"
          content="Global Market Dashboard, Live Indices, Stock Market, Nifty 50, Dow Jones, Commodities, Forex, Bonds, Indian ADRs"
        />
        <link rel="canonical" href="https://yourdomain.com/" />
        <meta name="robots" content="index, follow" />

        <meta property="og:title" content="Statly Global Market Dashboard" />
        <meta
          property="og:description"
          content="Stay updated with live global indices, commodities, currencies, and bonds. Free market dashboard with watchlist and sparkline trends."
        />
        <meta property="og:url" content="https://yourdomain.com/" />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="https://yourdomain.com/og-image.png"
        />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      {/* Inject JSON-LD */}
      <Script
        id="ld-json"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([schemaData, faqSchema]) }}
      />

      <main className="min-h-screen bg-gray-50">
        {/* MAIN DASHBOARD FIRST */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          🌍 Statly Global Market Dashboard
        </h1>
        <p className="text-center max-w-3xl mx-auto text-gray-600 mb-8">
          Monitor <strong>live global stock indices</strong>,{" "}
          <strong>commodities</strong>, <strong>currencies</strong>,{" "}
          <strong>bonds</strong>, and <strong>Indian ADRs</strong>. Create your
          own watchlist, view heatmaps, and track sparkline trends. Updated
          every 30 seconds, <b>free for everyone</b>.
        </p>

        {/* Toggle */}
        <div className="flex justify-center mb-6 space-x-4">
          <button
            onClick={() => setView("table")}
            className={`px-4 py-2 rounded ${
              view === "table" ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            📋 Table View
          </button>
          <button
            onClick={() => setView("heatmap")}
            className={`px-4 py-2 rounded ${
              view === "heatmap" ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            📊 Heatmap View
          </button>
        </div>

        {/* Watchlist */}
        {watchlist.length > 0 && (
          <div className="mb-10 bg-white shadow rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">
              ⭐ My Watchlist
            </h2>
            {view === "table"
              ? renderTable(
                  Object.values(data)
                    .flat()
                    .filter((d) => watchlist.includes(d.symbol))
                )
              : renderHeatmap(
                  Object.values(data)
                    .flat()
                    .filter((d) => watchlist.includes(d.symbol))
                )}
          </div>
        )}

        {/* All Categories */}
        {Object.entries(categories).map(([title, _]) => (
          <div
            key={title}
            className="mb-10 bg-white shadow rounded-lg p-4"
          >
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">
              {title}
            </h2>
            {data[title]
              ? view === "table"
                ? renderTable(data[title])
                : renderHeatmap(data[title])
              : <p>Loading...</p>}
          </div>
        ))}

        {lastUpdated && (
          <p className="text-xs text-gray-500 text-center mt-6">
            ⏱ Last updated: {lastUpdated}
          </p>
        )}

        {/* Why Use Statly */}
        <div className="bg-white shadow rounded-lg p-6 mb-10">
          <h2 className="text-xl font-semibold mb-3">Why Use Statly?</h2>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>
              📊 Live updates of{" "}
              <strong>Nifty 50, Sensex, Dow Jones, Nasdaq, S&P 500</strong>
            </li>
            <li>
              🛢 Track <strong>Gold, Silver, Crude Oil, Natural Gas</strong>
            </li>
            <li>
              💱 Forex updates:{" "}
              <strong>USD/INR, EUR/USD, GBP/USD, USD/JPY</strong>
            </li>
            <li>⭐ Save favorites in a personal watchlist</li>
            <li>🔥 Switch between table and heatmap view</li>
          </ul>
        </div>

        {/* FAQ */}
        <div className="mt-10 bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <h3 className="font-semibold mb-2">
            ❓ Is the market data real-time?
          </h3>
          <p className="mb-4 text-gray-700">
            No. Data is delayed depending on the market. Indian indices may
            have up to 15 minutes delay.
          </p>
          <h3 className="font-semibold mb-2">
            ❓ Can I trade using this dashboard?
          </h3>
          <p className="mb-4 text-gray-700">
            No. Statly is for informational and educational purposes only. It
            is not a trading or brokerage platform.
          </p>
          <h3 className="font-semibold mb-2">❓ Which markets are covered?</h3>
          <p className="text-gray-700">
            Statly covers{" "}
            <strong>
              Indian indices, US markets, European markets, Asian markets,
              commodities, forex, bonds, and Indian ADRs
            </strong>
            .
          </p>
        </div>

        {/* Explore More Links */}
        <div className="mt-12 bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">📌 Explore More Markets</h2>
          <p className="text-gray-600 mb-4">
            Dive deeper into specific regions and assets with our dedicated
            live dashboards:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            <a
              href="/markets/indian"
              className="block p-3 rounded bg-gray-100 hover:bg-blue-50 text-center font-medium text-blue-600"
            >
              🇮🇳 Indian Markets
            </a>
            <a
              href="/markets/us"
              className="block p-3 rounded bg-gray-100 hover:bg-blue-50 text-center font-medium text-blue-600"
            >
              🇺🇸 US Markets
            </a>
            <a
              href="/markets/european"
              className="block p-3 rounded bg-gray-100 hover:bg-blue-50 text-center font-medium text-blue-600"
            >
              🇪🇺 European Markets
            </a>
            <a
              href="/markets/asian"
              className="block p-3 rounded bg-gray-100 hover:bg-blue-50 text-center font-medium text-blue-600"
            >
              🌏 Asian Markets
            </a>
            <a
              href="/markets/commodities"
              className="block p-3 rounded bg-gray-100 hover:bg-blue-50 text-center font-medium text-blue-600"
            >
              ⛽ Commodities
            </a>
            <a
              href="/markets/currencies"
              className="block p-3 rounded bg-gray-100 hover:bg-blue-50 text-center font-medium text-blue-600"
            >
              💱 Currencies
            </a>
            <a
              href="/markets/bonds"
              className="block p-3 rounded bg-gray-100 hover:bg-blue-50 text-center font-medium text-blue-600"
            >
              📉 Bonds
            </a>
            <a
              href="/markets/adrs"
              className="block p-3 rounded bg-gray-100 hover:bg-blue-50 text-center font-medium text-blue-600"
            >
              📈 Indian ADRs
            </a>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 p-4 bg-yellow-50 border-l-4 border-yellow-400 text-sm text-gray-700 rounded">
          ⚠️ <b>Disclaimer:</b> The market data displayed on Statly is for
          informational and educational purposes only. Prices are not provided
          directly by stock exchanges and may be delayed. Data is sourced from
          publicly available APIs (e.g., Yahoo Finance). Statly does not
          guarantee accuracy and accepts no liability for any trading or
          investment decisions made using this information.
        </div>
      </main>
    </>
  );
}