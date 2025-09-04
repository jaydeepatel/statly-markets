import Header from "./Header";
import Footer from "./Footer";
import Head from "next/head";

export default function Layout({ children, title, description }) {
  const defaultTitle = "Statly Global Market Dashboard";
  const defaultDescription =
    "Track live global market indices, commodities, currencies, bonds, and Indian ADRs. Free real-time dashboard with watchlist, heatmaps, and sparkline charts.";

  return (
    <>
      <Head>
        <title>{title ? `${title} | Statly` : defaultTitle}</title>
        <meta
          name="description"
          content={description ? description : defaultDescription}
        />
        <meta property="og:title" content={title || defaultTitle} />
        <meta
          property="og:description"
          content={description || defaultDescription}
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourdomain.com/" />
        <meta property="og:image" content="https://yourdomain.com/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <Header />

      <main className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>

      <Footer />
    </>
  );
}