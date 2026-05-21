import { getMockMarketObservations } from "./adapters/mockDexAdapter.js";
import { simulateIntent } from "./simulator/simulateIntent.js";
import { toSafeSignal } from "./output/safeSignal.js";

export function generateSafeSignals() {
  return getMockMarketObservations().map(simulateIntent).map(toSafeSignal);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(JSON.stringify(generateSafeSignals(), null, 2));
}
