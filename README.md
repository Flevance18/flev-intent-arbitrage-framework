# Flev Intent Arbitrage Framework

Simulation-first DeFi intent arbitrage signal framework for safe dashboard integration.

> Public-safe research layer. This repository does **not** execute trades, store wallet keys, include proprietary scoring formulas, or ship production RPC/API credentials.

## Purpose

Flev Intent Arbitrage Framework provides a minimal, typed signal pipeline for:

- normalizing mock market observations,
- simulating intent-based arbitrage opportunities,
- producing sanitized JSON signals for dashboards such as `ayasa-command-center`,
- documenting a clean security boundary between public research code and private strategy infrastructure.

## Safety Boundary

This public repository intentionally excludes:

- wallet/private key handling,
- real execution routes,
- proprietary alpha scoring,
- private thresholds,
- MEV avoidance implementation details,
- premium RPC/API endpoints,
- Telegram bot tokens or deployment credentials.

Everything runs in `simulation_only` mode.

## Quick Start

```bash
npm install
npm run dev
npm test
npm run build
npm run audit:secrets
```

Example output:

```json
{
  "chain": "base",
  "pair": "WETH/USDC",
  "intent": "monitor",
  "spreadBps": 14.2,
  "confidence": 0.68,
  "risk": "medium",
  "mode": "simulation_only"
}
```

## Architecture

```text
Mock DEX Adapter
      ↓
Intent Simulator
      ↓
Public Risk Score
      ↓
Sanitized Signal Output
      ↓
Dashboard / JSON consumer
```

See [`docs/safety-boundary.md`](docs/safety-boundary.md) and [`docs/architecture.md`](docs/architecture.md).

## License

MIT
