import { describe, expect, it } from "vitest";
import { simulateIntent } from "../src/simulator/simulateIntent.js";
import { toSafeSignal } from "../src/output/safeSignal.js";

describe("simulation-only signal pipeline", () => {
  it("emits a sanitized monitor signal without execution fields", () => {
    const signal = toSafeSignal(simulateIntent({
      chain: "base",
      pair: "WETH/USDC",
      referencePrice: 100,
      venuePrice: 100.2,
      liquidityUsd: 1_500_000,
      timestamp: "2026-01-01T00:00:00.000Z"
    }));

    expect(signal.intent).toBe("monitor");
    expect(signal.mode).toBe("simulation_only");
    expect(Object.keys(signal)).not.toContain("wallet");
    expect(Object.keys(signal)).not.toContain("privateKey");
    expect(Object.keys(signal)).not.toContain("execute");
  });
});
