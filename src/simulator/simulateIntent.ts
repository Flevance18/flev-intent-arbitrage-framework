import type { MarketObservation, SignalIntent } from "../schemas/signal.js";

export interface SimulatedIntent {
  observation: MarketObservation;
  spreadBps: number;
  intent: SignalIntent;
}

export function simulateIntent(observation: MarketObservation): SimulatedIntent {
  const spreadBps = Math.abs((observation.venuePrice - observation.referencePrice) / observation.referencePrice) * 10_000;
  const roundedSpread = Number(spreadBps.toFixed(2));

  return {
    observation,
    spreadBps: roundedSpread,
    intent: roundedSpread >= 10 ? "monitor" : "ignore"
  };
}
