import type { RiskLevel } from "../schemas/signal.js";

export function publicRiskScore(spreadBps: number, liquidityUsd: number): RiskLevel {
  if (liquidityUsd < 250_000 || spreadBps > 50) return "high";
  if (liquidityUsd < 1_000_000 || spreadBps > 20) return "medium";
  return "low";
}

export function publicConfidence(spreadBps: number, liquidityUsd: number): number {
  const spreadComponent = Math.min(spreadBps / 25, 1);
  const liquidityComponent = Math.min(liquidityUsd / 2_000_000, 1);
  return Number(((spreadComponent * 0.55) + (liquidityComponent * 0.45)).toFixed(2));
}
