import type { SafeArbitrageSignal } from "../schemas/signal.js";
import type { SimulatedIntent } from "../simulator/simulateIntent.js";
import { publicConfidence, publicRiskScore } from "../scoring/publicRiskScore.js";

export function toSafeSignal(simulated: SimulatedIntent): SafeArbitrageSignal {
  const { observation, spreadBps, intent } = simulated;
  return {
    chain: observation.chain,
    pair: observation.pair,
    intent,
    spreadBps,
    confidence: publicConfidence(spreadBps, observation.liquidityUsd),
    risk: publicRiskScore(spreadBps, observation.liquidityUsd),
    mode: "simulation_only",
    updatedAt: observation.timestamp
  };
}
