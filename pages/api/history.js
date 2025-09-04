import axios from "axios";

let cache = {};
let lastFetch = {};

export default async function handler(req, res) {
  const { symbol } = req.query;
  const now = Date.now();

  if (!symbol) {
    return res.status(400).json({ error: "Missing symbol parameter" });
  }

  // Cache history data per symbol (5 min)
  if (cache[symbol] && now - lastFetch[symbol] < 300000) {
    return res.status(200).json(cache[symbol]);
  }

  try {
    const response = await axios.get(
      `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
        symbol
      )}?interval=5m&range=5d`
    );

    const result = response.data.chart.result?.[0];
    if (!result || !result.indicators?.quote?.[0]?.close) {
      console.warn(`⚠️ No history data for ${symbol}`);
      cache[symbol] = [];
      lastFetch[symbol] = now;
      return res.status(200).json([]);
    }

    const closes = result.indicators.quote[0].close.filter(Boolean);
    const history = closes.slice(-20).map((p) => ({ price: p }));

    cache[symbol] = history;
    lastFetch[symbol] = now;

    return res.status(200).json(history);
  } catch (error) {
    console.warn(`⚠️ Failed to fetch history for ${symbol}:`, error.message);
    // Instead of 500, return empty data (prevents frontend crash)
    return res.status(200).json([]);
  }
}