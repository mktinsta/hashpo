# HASHPO Development TODO - Compliance Edition

## 🔐 SECURITY - REGENERATE KEYS AFTER DEVELOPMENT!
- [x] Regenerate Supabase Keys
- [x] Regenerate OpenAI API Key
- [x] Regenerate Bunny.net API Key

---

## PHASE 1: Video Player & Admin Panel ✅
- [x] Full-width video player (YouTube-like)
- [x] Keywords header (scrolling tags)
- [x] Admin dashboard with theme customization
- [x] Metamask button (orange, prominent)
- [x] Video moderation interface

## PHASE 2: Boost System & User Profiles ✅
- [x] Boost buttons ($0.50-$50)
- [x] User profiles with valorization
- [x] Share baskets (10/20/30/50 shares)
- [x] Buy/sell profile shares
- [x] Profile boost system

## PHASE 3: Voting & Rankings ✅
- [x] Dual-boost system (Green + Blue)
- [x] Multi-category voting system
- [x] 4 ranking types (videos, creators, angels, producers)
- [x] Content moderation page
- [x] Blockchain transaction explorer
- [ ] REMOVE: Jackpot system (compliance)
- [ ] REMOVE: Random prize draws (compliance)
- [ ] KEEP: Boost for voting only (no prizes)

---

## PHASE 4: DEX Integration & Smart Contracts (12h) 🔄

### Uniswap/QuickSwap Integration
- [ ] Install @uniswap/widgets v4 + wagmi
- [ ] Create DEX modal component
- [ ] Embed Uniswap widget (dark theme)
- [ ] Add "Trade Shares" button to video pages
- [ ] Modal overlay (fixed position, z-index 9999)
- [ ] Close button functionality
- [ ] Customize widget colors to match HASHPO theme

### Smart Contract (ERC-20 VideoShareToken)
- [ ] Write Solidity contract (OpenZeppelin)
- [ ] 70% allocation to creator
- [ ] 30% allocation to platform wallet
- [ ] Deploy to Polygon (chainId 137)
- [ ] Verify contract on PolygonScan
- [ ] Create deployment guide

### Wallet Integration
- [ ] Install RainbowKit + wagmi
- [ ] Setup Polygon network configuration
- [ ] Create wallet connection component
- [ ] Display USDC balance
- [ ] Implement token approval flow
- [ ] Test on Polygon Mumbai testnet

### Share Trading Interface
- [ ] Create trading page with DEX modal
- [ ] Show token price from DEX
- [ ] Display order book (from DEX)
- [ ] Show trade history
- [ ] Add slippage settings
- [ ] Implement error handling

### Admin Panel Updates
- [ ] Add contract address management
- [ ] Add platform wallet address settings
- [ ] Add Polygon RPC URL configuration
- [ ] Add token deployment history

---

## PHASE 5: Compliance & Final Deployment (Final) 📋

### Compliance Changes
- [ ] Remove all jackpot references
- [ ] Remove lottery/random draw functionality
- [ ] Update Terms of Use (DEX-based trading)
- [ ] Add disclaimer: "Trading via Uniswap/QuickSwap"
- [ ] Document 30% platform allocation
- [ ] Create privacy policy (anonymity guaranteed)

### Deployment
- [ ] Deploy smart contract to Polygon mainnet
- [ ] Setup Vercel environment variables
- [ ] Configure Polygon RPC endpoint
- [ ] Setup contract addresses in admin panel
- [ ] Deploy frontend to Vercel
- [ ] Test full trading flow
- [ ] Setup monitoring/alerts

### Testing
- [ ] Unit tests for DEX integration
- [ ] Smart contract tests (Hardhat/Foundry)
- [ ] Integration tests (wallet + DEX + contract)
- [ ] E2E tests (full trading flow)
- [ ] Security audit (contract)

---

## Features Removed (Compliance)
- ❌ Jackpot system (3-tier)
- ❌ Random prize draws
- ❌ Platform fees on trades
- ❌ Boost as lottery tickets
- ❌ Automatic dividend distribution

## Features Kept (Compliant)
- ✅ Boost for voting only (no prizes)
- ✅ DEX-based trading (Uniswap/QuickSwap)
- ✅ 30% platform allocation (via ERC-20 mint)
- ✅ Blockchain transparency
- ✅ User anonymity
- ✅ USDC Polygon payments
- ✅ Rankings & leaderboards
- ✅ Content moderation

---

## Status Summary

| Phase | Status | ETA |
|-------|--------|-----|
| Phase 1 | ✅ Complete | Done |
| Phase 2 | ✅ Complete | Done |
| Phase 3 | ✅ Complete | Done |
| Phase 4 | ⏳ In Progress | 12h |
| Phase 5 | ⏳ Pending | Final |

**Total: 48h Sprint** ⏱️
