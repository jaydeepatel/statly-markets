// utils/markets.js

// Category → Yahoo symbols
export const categories = {
  indian: ["^NSEI", "^BSESN", "^NSEBANK", "NIFTY_IT.NS", "NIFTY_PHARMA.NS", "NIFTY_MIDCAP_100.NS", "NIFTY_ENERGY.NS"],
  us: ["^DJI", "^GSPC", "^IXIC", "^RUT"],
  european: ["^FTSE", "^FCHI", "^GDAXI", "^STOXX50E"],
  asian: ["^N225", "^HSI", "000001.SS", "^KS11", "^TWII", "^STI", "^JKSE"],
  commodities: ["GC=F", "SI=F", "CL=F", "NG=F"],
  currencies: ["INR=X", "EURUSD=X", "GBPUSD=X", "JPY=X"],
  bonds: ["^TNX", "^TYX", "IN10YB.MC"],
  adrs: ["INFY", "WIT", "IBN", "HDB"],
};

// Symbol → Display Names
export const indexNames = {
  "^NSEI": "Nifty 50",
  "^BSESN": "Sensex",
  "^NSEBANK": "Bank Nifty",
  "NIFTY_IT.NS": "Nifty IT",
  "NIFTY_PHARMA.NS": "Nifty Pharma",
  "NIFTY_MIDCAP_100.NS": "Nifty Midcap 100",
  "NIFTY_ENERGY.NS": "Nifty Energy",

  "^DJI": "Dow Jones",
  "^GSPC": "S&P 500",
  "^IXIC": "Nasdaq 100",
  "^RUT": "Russell 2000",

  "^FTSE": "FTSE 100",
  "^FCHI": "CAC 40",
  "^GDAXI": "DAX",
  "^STOXX50E": "STOXX 50",

  "^N225": "Nikkei 225",
  "^HSI": "Hang Seng",
  "000001.SS": "Shanghai Composite",
  "^KS11": "KOSPI",
  "^TWII": "Taiwan Weighted",
  "^STI": "Straits Times",
  "^JKSE": "Jakarta Composite",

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

  "INFY": "Infosys ADR",
  "WIT": "Wipro ADR",
  "IBN": "ICICI Bank ADR",
  "HDB": "HDFC Bank ADR",
};

// Symbol → Icon/Flag
export function getIcon(symbol) {
  const map = {
    "^NSEI": "🇮🇳",
    "^BSESN": "🇮🇳",
    "^NSEBANK": "🏦",
    "NIFTY_IT.NS": "💻",
    "NIFTY_PHARMA.NS": "💊",
    "NIFTY_MIDCAP_100.NS": "📊",
    "NIFTY_ENERGY.NS": "⚡",

    "^DJI": "🇺🇸",
    "^GSPC": "🇺🇸",
    "^IXIC": "🇺🇸",
    "^RUT": "🇺🇸",

    "^FTSE": "🇬🇧",
    "^FCHI": "🇫🇷",
    "^GDAXI": "🇩🇪",
    "^STOXX50E": "🇪🇺",

    "^N225": "🇯🇵",
    "^HSI": "🇭🇰",
    "000001.SS": "🇨🇳",
    "^KS11": "🇰🇷",
    "^TWII": "🇹🇼",
    "^STI": "🇸🇬",
    "^JKSE": "🇮🇩",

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

    "INFY": "💻",
    "WIT": "💻",
    "IBN": "🏦",
    "HDB": "🏦",
  };

  return map[symbol] || "📈";
}