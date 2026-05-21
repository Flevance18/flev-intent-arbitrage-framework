export type ChainId = "base" | "ethereum" | "arbitrum" | "optimism";

export type SignalIntent = "monitor" | "simulate" | "ignore";

export type RiskLevel = "low" | "medium" | "high";

export type SignalMode = "simulation_only";

export interface MarketObservation {
  chain: ChainId;
  pair: string;
  referencePrice: number;
  venuePrice: number;
  liquidityUsd: number;
  timestamp: string;
}

export interface SafeArbitrageSignal {
  chain: ChainId;
  pair: string;
  intent: SignalIntent;
  spreadBps: number;
  confidence: number;
  risk: RiskLevel;
  mode: SignalMode;
  updatedAt: string;
}
