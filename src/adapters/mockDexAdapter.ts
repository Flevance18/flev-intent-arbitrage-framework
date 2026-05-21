import type { MarketObservation } from "../schemas/signal.js";

export function getMockMarketObservations(): MarketObservation[] {
  return [
    {
      chain: "base",
      pair: "WETH/USDC",
      referencePrice: 3600.0,
      venuePrice: 3605.11,
      liquidityUsd: 1250000,
      timestamp: new Date("2026-01-01T00:00:00.000Z").toISOString()
    },
    {
      chain: "base",
      pair: "cbBTC/USDC",
      referencePrice: 102000.0,
      venuePrice: 101990.0,
      liquidityUsd: 520000,
      timestamp: new Date("2026-01-01T00:00:00.000Z").toISOString()
    }
  ];
}
