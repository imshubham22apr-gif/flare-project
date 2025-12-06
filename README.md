
# FlareHorizon 

**The Unified Protocol for Risk, Liquidity, Yield, and Truth on Flare.**

FlareHorizon is a unified "Super App" built for the Flare Network that combines four powerful DeFi primitives into a single, cohesive user experience. It leverages Flare's native protocols—**FTSO (Flare Time Series Oracle)**, **FDC (Flare Data Connector)**, and **State Connector**—to enable trustless, data-driven financial applications.

## 🚀 Modules

### 1. FlareGuard (Flight Insurance) ✈️
**Problem:** Traditional flight insurance is slow, bureaucratic, and relies on manual claims.
**Solution:** A parametric insurance protocol.
**How it works:**
- Users buy a policy for a specific flight.
- The smart contract triggers an FDC attestation request to verify flight status from trusted APIs.
- If a delay >45m is confirmed, the payout is **automatic**.

### 2. Omni-Collateral (Bitcoin Lending) ₿
**Problem:** Bitcoin holders want liquidity without wrapping/bridging to Ethereum-compatible chains (risk of bridge hacks).
**Solution:** Non-custodial lending using native Bitcoin as collateral.
**How it works:**
- Borrowers prove they hold BTC on the Bitcoin network using the FDC.
- The protocol verifies the proof and issues a stablecoin loan on Flare.
- If the BTC moves (collateral withdrawn), the FDC detects it and liquidates the position.

### 3. Auto-Pilot (Yield Aggregator) 🤖
**Problem:** Maximizing yield requires constant manual claiming and re-staking (compounding).
**Solution:** an AI-driven yield optimizer.
**How it works:**
- Users deposit funds (FLR, stablecoins).
- "Strategies" automatically route funds to the highest yield (e.g., FTSO delegation).
- A bot (keeper) calls `autoCompound()` to claim rewards and reinvest them periodically.

### 4. Truth Market (Prediction Markets) 🔮
**Problem:** Centralized betting sites can ban winners; decentralized ones often lack real-world resolution data.
**Solution:** An FDC-verified prediction market.
**How it works:**
- Users bet on outcomes (e.g., "Will BTC > $100k?").
- The market is resolved trustlessly using data attested by the FDC from web2 sources.

## 🛠️ Tech Stack
- **Frontend:** Next.js 15, React, Custom Glassmorphism CSS
- **Smart Contracts:** Solidity v0.8.27
- **Backend/Tooling:** Hardhat, Ethers.js
- **Network:** Flare Network (Coston2 Testnet)

## 📦 Installation

1. Clone the repo:
\`\`\`bash
git clone https://github.com/imshubham22apr-gif/flare-project.git
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
cd backend && npm install
\`\`\`

3. Run local frontend:
\`\`\`bash
npm run dev
\`\`\`

4. Compile contracts:
\`\`\`bash
cd backend
npx hardhat compile
\`\`\`
