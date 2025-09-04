import axios from "axios";

let cache = {};
let lastFetch = {};

export default async function handler(req, res) {
  const { symbol } = req.query;
  const now = Date.now();

  if (!symbol) {
    return res.status(400).json({ error: "Missing symbol parameter" });
  }

  // Per-symbol cache (30s)
  if (cache[symbol] && now - lastFetch[symbol] < 30000) {
    return res.status(200).json(cache[symbol]);
  }

  try {
    const response = await axios.get(
      `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}`
    );

    const result = response.data.chart.result?.[0];
    if (!result) {
      throw new Error("Invalid symbol data");
    }

    const price = result.meta.regularMarketPrice;
    const prevClose = result.meta.chartPreviousClose;
    const change = (price - prevClose).toFixed(2);
    const percent = ((change / prevClose) * 100).toFixed(2);

    cache[symbol] = {
      symbol,
      exchange: result.meta.exchangeName || "Unknown",
      price: price.toFixed(2),
      prevClose: prevClose.toFixed(2),
      change,
      percent,
    };

    lastFetch[symbol] = now;

    return res.status(200).json(cache[symbol]);
  } catch (error) {
    console.error(`Error fetching data for ${symbol}:`, error.message);
    return res.status(500).json({ error: "Failed to fetch data" });
  }
}