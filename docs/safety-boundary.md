# Safety Boundary

This repository is safe for public GitHub because it only contains simulation code and mock data.

## Allowed

- Type definitions
- Mock adapters
- Simulation-only outputs
- Example JSON signals
- High-level architecture documentation

## Blocked

- Secrets and `.env` files
- Wallet/private key logic
- Real trade execution
- Private scoring formula
- Premium RPC/API endpoints
- Production thresholds

## Operational Rule

If a module requires credentials, execution, wallet access, or private strategy knowledge, it belongs outside this public repository.
