import Head from "next/head";

export default function StocksHome() {
  return (
    <>
      <Head>
        <title>Live Indian Stock Categories - Nifty, BSE, BankNifty | Statly</title>
        <meta
          name="description"
          content="Track live stock prices by categories including Nifty 50, BSE Sensex, and BankNifty."
        />
      </Head>


      <main className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">📊 Live Stock Categories</h1>
        <p className="text-gray-600 mb-6">
          Explore live stock data grouped by popular indices like Nifty 50, BSE Sensex, and BankNifty.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <a href="/stocks/nifty" className="p-6 bg-white shadow rounded-lg hover:bg-blue-50 text-center">
            <h2 className="text-xl font-semibold text-blue-600">📊 Nifty 50</h2>
            <p className="text-gray-500">Top 50 stocks from NSE</p>
          </a>
          <a href="/stocks/bse" className="p-6 bg-white shadow rounded-lg hover:bg-blue-50 text-center">
            <h2 className="text-xl font-semibold text-blue-600">📈 BSE Sensex</h2>
            <p className="text-gray-500">Top 30 stocks from BSE</p>
          </a>
          <a href="/stocks/banknifty" className="p-6 bg-white shadow rounded-lg hover:bg-blue-50 text-center">
            <h2 className="text-xl font-semibold text-blue-600">🏦 BankNifty</h2>
            <p className="text-gray-500">Top banking sector stocks</p>
          </a>
        </div>
      </main>

    </>
  );
}