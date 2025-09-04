import Head from "next/head";
import Script from "next/script";
import PriceCell from "../../components/PriceCell";
import Sparkline from "../../components/Sparkline";
import { useEffect, useState } from "react";

const stockCategories = {
  nifty: [
    "RELIANCE.NS", "TCS.NS", "HDFCBANK.NS", "INFY.NS", "ICICIBANK.NS",
    "SBIN.NS", "KOTAKBANK.NS", "AXISBANK.NS", "LT.NS", "BHARTIARTL.NS",
  ],
  bse: [
    "RELIANCE.BO", "TCS.BO", "HDFCBANK.BO", "INFY.BO", "ICICIBANK.BO",
    "SBIN.BO", "KOTAKBANK.BO", "AXISBANK.BO", "LT.BO", "BHARTIARTL.BO",
  ],
  banknifty: [
    "HDFCBANK.NS", "ICICIBANK.NS", "SBIN.NS", "KOTAKBANK.NS", "AXISBANK.NS",
    "PNB.NS", "BANKBARODA.NS", "IDFCFIRSTB.NS", "INDUSINDBK.NS", "FEDERALBNK.NS",
  ],
};

const seoConfig = {
  nifty: {
    title: "Top Nifty 50 Stocks Live - Reliance, TCS, HDFC, Infosys | Statly",
    description:
      "Track top Nifty 50 stocks live including Reliance, TCS, HDFC Bank, Infosys, ICICI Bank and more.",
  },
  bse: {
    title: "Top BSE Sensex Stocks Live - Reliance, TCS, HDFC | Statly",
    description:
      "Track top BSE Sensex stocks live including Reliance, TCS, HDFC Bank, Infosys, ICICI Bank and more.",
  },
  banknifty: {
    title: "Top BankNifty Stocks Live - HDFC, ICICI, SBI | Statly",
    description:
      "Track top BankNifty stocks live including HDFC Bank, ICICI Bank, SBI, Kotak Bank, Axis Bank and more.",
  },
};

export default function StocksCategory({ category }) {
  const [data, setData] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    if (!category) return;

    async function fetchData() {
      const symbols = stockCategories[category] || [];
      const results = await Promise.all(
        symbols.map(async (s) => {
          try {
            const base = await fetch(`/api/yahoo?symbol=${encodeURIComponent(s)}`).then((res) =>
              res.json()
            );
            if (!base.error) {
              base.history = await fetch(
                `/api/history?symbol=${encodeURIComponent(s)}`
              ).then((res) => res.json());
            }
            return base;
          } catch {
            return { symbol: s, error: true };
          }
        })
      );
      setData(results);
      setLastUpdated(new Date().toLocaleTimeString());
    }

    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [category]);

  const seo = seoConfig[category] || {
    title: "Live Stocks - Statly",
    description: "Track live stock prices across major categories.",
  };

  return (
    <>
      <Head>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={`https://yourdomain.com/stocks/${category}`} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://yourdomain.com/stocks/${category}`} />
        <meta property="og:image" content="https://yourdomain.com/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      {/* Breadcrumb Schema */}
      <Script
        id="ld-breadcrumb-stocks"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://yourdomain.com/" },
              { "@type": "ListItem", position: 2, name: "Stocks", item: "https://yourdomain.com/stocks" },
              { "@type": "ListItem", position: 3, name: category, item: `https://yourdomain.com/stocks/${category}` },
            ],
          }),
        }}
      />


      <main className="max-w-6xl mx-auto p-6">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-600 mb-4">
          <a href="/" className="text-blue-600 hover:underline">Home</a> ›{" "}
          <a href="/stocks" className="text-blue-600 hover:underline">Stocks</a> ›{" "}
          <span className="font-semibold capitalize">{category}</span>
        </div>

        <h1 className="text-3xl font-bold mb-4">{seo.title}</h1>
        <p className="text-gray-600 mb-6">{seo.description}</p>

        {/* Desktop Table */}
        <div className="bg-white shadow rounded-lg overflow-x-auto hidden sm:block">
          <table className="w-full text-sm text-center border-collapse">
            <thead>
              <tr className="border-b bg-gray-100 text-gray-700">
                <th className="py-2">Name</th>
                <th className="py-2">LTP</th>
                <th className="py-2">Change</th>
                <th className="py-2">% Chg</th>
                <th className="py-2">Trend</th>
              </tr>
            </thead>
            <tbody>
              {data.map((stock, i) =>
                stock.error ? null : (
                  <tr key={i} className="border-b hover:bg-gray-50">
                    <td className="py-2 px-2 font-medium text-blue-600">
                      <a
                        href={`https://finance.yahoo.com/quote/${stock.symbol}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {stock.symbol}
                      </a>
                    </td>
                  <td>
  <PriceCell value={idx.price} />
</td>
                    <td className={stock.change >= 0 ? "text-green-600" : "text-red-600"}>
                      {stock.change}
                    </td>
                    <td className={stock.percent >= 0 ? "text-green-600" : "text-red-600"}>
                      {stock.percent}%
                    </td>
                    <td>{stock.history && <Sparkline data={stock.history} />}</td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="sm:hidden grid gap-4">
          {data.map(
            (stock, i) =>
              !stock.error && (
                <div key={i} className="bg-white shadow rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-blue-600">{stock.symbol}</h3>
                    <span className={stock.percent >= 0 ? "text-green-600" : "text-red-600"}>
                      {stock.percent}%
                    </span>
                  </div>
                  <p className="text-lg font-bold">{stock.price}</p>
                  <p className={stock.change >= 0 ? "text-green-600" : "text-red-600"}>{stock.change}</p>
                  {stock.history && <div className="w-full h-12"><Sparkline data={stock.history} /></div>}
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
          ⚠️ <b>Disclaimer:</b> Stock data is for informational and educational purposes only. 
          Prices may be delayed and differ from actual exchange prices. 
          Statly accepts no liability for trading or investment decisions made using this information.
        </div>
      </main>

    </>
  );
}