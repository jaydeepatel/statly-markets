/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://yourdomain.com", // 🔥 replace with your actual domain (e.g. https://statly.in)
  generateRobotsTxt: true,
  sitemapSize: 7000,
  changefreq: "daily",
  priority: 0.7,
  exclude: ["/api/*"],

  // ✅ Ensure extra routes (dynamic pages) are included
  additionalPaths: async (config) => {
    const paths = [];

    // Static pages
    const staticPages = ["/about", "/privacy", "/terms", "/disclaimer"];
    staticPages.forEach((p) =>
      paths.push({
        loc: p,
        changefreq: "monthly",
        priority: 0.5,
        lastmod: new Date().toISOString(),
      })
    );

    // Markets
    const marketCategories = [
      "indian",
      "us",
      "european",
      "asian",
      "commodities",
      "currencies",
      "bonds",
      "adrs",
    ];
    marketCategories.forEach((cat) =>
      paths.push({
        loc: `/markets/${cat}`,
        changefreq: "daily",
        priority: 0.8,
        lastmod: new Date().toISOString(),
      })
    );

    // Stocks
    const stockCategories = ["nifty", "bse", "banknifty"];
    stockCategories.forEach((cat) =>
      paths.push({
        loc: `/stocks/${cat}`,
        changefreq: "daily",
        priority: 0.8,
        lastmod: new Date().toISOString(),
      })
    );

    return paths;
  },

  // ✅ Robots.txt options
  robotsTxtOptions: {
    policies: [
      { userAgent: "*", allow: "/" },
      { userAgent: "*", disallow: "/api/*" }, // don’t expose APIs
    ],
  },
};