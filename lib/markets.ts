export type MarketRow = {
  id: string;
  symbol: string;
  name: string;
  priceUsd: number | null;
  change24hPercent: number | null;
  marketCapUsd: number | null;
};

type CoinGeckoMarket = {
  id: string;
  symbol: string;
  name: string;
  current_price: number | null;
  market_cap: number | null;
  price_change_percentage_24h: number | null;
};

function mapRow(item: CoinGeckoMarket): MarketRow {
  return {
    id: item.id,
    symbol: item.symbol,
    name: item.name,
    priceUsd: item.current_price,
    change24hPercent: item.price_change_percentage_24h,
    marketCapUsd: item.market_cap,
  };
}

export async function fetchMarketRows(): Promise<MarketRow[]> {
  const ids = [
    "bitcoin",
    "ethereum",
    "solana",
    "avalanche-2",
    "cardano",
    "chainlink",
    "ripple",
    "matic-network",
  ];

  const url = new URL("https://api.coingecko.com/api/v3/coins/markets");
  url.searchParams.set("vs_currency", "usd");
  url.searchParams.set("ids", ids.join(","));
  url.searchParams.set("order", "market_cap_desc");
  url.searchParams.set("per_page", "12");
  url.searchParams.set("page", "1");
  url.searchParams.set("sparkline", "false");

  const res = await fetch(url.toString(), {
    next: { revalidate: 60 },
    headers: { accept: "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Market upstream ${res.status}`);
  }

  const raw = (await res.json()) as CoinGeckoMarket[];
  const known = new Set(ids);
  return raw.filter((entry) => known.has(entry.id)).map(mapRow);
}
