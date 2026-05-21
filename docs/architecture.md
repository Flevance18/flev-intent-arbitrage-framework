# Architecture

The framework is designed as a public-safe signal generator. It demonstrates the shape of an intent-arbitrage pipeline without exposing production execution logic.

## Modules

- `src/adapters/mockDexAdapter.ts` — deterministic mock observations.
- `src/simulator/simulateIntent.ts` — simulation-only opportunity detection.
- `src/scoring/publicRiskScore.ts` — simple public risk labels.
- `src/schemas/signal.ts` — typed safe signal contract.
- `src/output/safeSignal.ts` — converts internal simulation data into dashboard-safe JSON.

## Integration Pattern

`ayasa-command-center` should consume only sanitized signals, never raw strategy logic.
