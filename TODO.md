# HASHPO Development TODO - 48 Hour Deadline

## 🔐 SECURITY - REGENERATE KEYS AFTER DEVELOPMENT!
- [ ] Regenerate Supabase Publishable Key (sb_publishable__rPNqX2LyNob2FzQjiYaqg_0QHRf3yF)
- [ ] Regenerate OpenAI API Key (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)

## Phase 1: Setup Infrastructure & Environment
- [x] Upgrade project to web-db-user (backend + database)
- [x] Install Web3 dependencies (RainbowKit, wagmi, ethers, @thirdweb-dev/sdk)
- [x] Install video/streaming dependencies (lightweight-charts, axios)
- [x] Install i18n dependencies (i18next, react-i18next)
- [x] Create admin panel with API key management (OpenAI, Deepseek, Claude, Bunny.net)
- [x] Setup environment variables for Supabase connection

## Phase 2: Design & Plan Database Schema
- [x] Design 25 database tables schema
- [x] Define user roles (admin, creator, trader)
- [x] Plan video/NFT/share data structure
- [x] Plan orderbook/trading data structure
- [x] Document table relationships

## Phase 3: Create Supabase Database Tables
- [x] Create users table
- [x] Create videos table
- [x] Create nft_shares table
- [x] Create orders table (buy/sell)
- [x] Create transactions table
- [x] Create admin_settings table
- [x] Create user_portfolio table
- [x] Create price_history table
- [x] Create rankings/leaderboard tables
- [ ] Setup RLS (Row Level Security) policies
- [ ] Setup indexes for performance

## Phase 4: Build Backend APIs (Node.js)
- [x] User authentication endpoints (via Manus OAuth)
- [x] Video list/get/create/update endpoints
- [x] Trading endpoints (buy/sell orders)
- [x] Portfolio endpoints
- [x] Admin management endpoints
- [x] API key management endpoints
- [ ] NFT minting endpoint
- [ ] Price calculation endpoints
- [ ] Leaderboard/ranking endpoints

## Phase 2: Configure Supabase Realtime & Environment Variables
- [x] Enable Realtime on price_history table (schema created)
- [x] Enable Realtime on activity_feed table (schema created)
- [x] Enable Realtime on shares table (schema created)
- [x] Create Realtime hooks (useSupabaseRealtime)
- [x] Create .env.example with NEXT_PUBLIC_SUPABASE_URL
- [x] Create .env.example with NEXT_PUBLIC_SUPABASE_ANON_KEY
- [x] Create .env.example with USDC_CONTRACT_POLYGON
- [x] Create .env.example with POLYGON_RPC_URL
- [x] Setup Vercel environment variables (vercel.json)

## Phase 3: Setup Vercel Deployment & Cron Jobs
- [x] Create Vercel cron API endpoint (/api/cron/dividends)
- [x] Create vercel.json with cron configuration
- [x] Create DEPLOYMENT.md guide
- [ ] Setup Trigger.dev account (free tier alternative)
- [ ] Configure Vercel Pro for cron jobs
- [ ] Setup GitHub integration with Vercel
- [ ] Test deployment preview

## Phase 5: Implement Web3 Integration
- [ ] Setup RainbowKit wallet connection
- [ ] Configure wagmi for Polygon network
- [ ] Setup USDC contract interaction
- [ ] Create ERC-1155 NFT contract (or use thirdweb)
- [ ] Implement wallet balance checking
- [ ] Implement USDC approval flow
- [ ] Test on Polygon testnet (Mumbai)

## Phase 6: Build Frontend Pages
- [ ] Home page with video grid
- [ ] Video detail/player page
- [ ] Trading dashboard
- [ ] User profile page
- [ ] Portfolio page
- [ ] Ranking/leaderboard page
- [ ] Admin panel (overview)
- [ ] Responsive design (mobile, tablet, desktop)

## Phase 7: Integrate Video System (Bunny.net)
- [ ] Setup Bunny.net CDN
- [ ] Implement video upload to Bunny.net
- [ ] Implement video streaming
- [ ] Setup paywall (for non-owners)
- [ ] Implement video thumbnail generation

## Phase 8: Implement Trading Features
- [ ] Buy shares functionality
- [ ] Sell shares functionality
- [ ] Price calculation algorithm
- [ ] Orderbook display
- [ ] Transaction history
- [ ] Sparkline chart (lightweight-charts)
- [ ] Real-time price updates (WebSocket or polling)

## Phase 9: Create Admin Panel
- [ ] Admin authentication
- [ ] Video management (edit/delete/feature)
- [ ] User management
- [ ] Price/percentage editing
- [ ] Financial parameter management
- [ ] Platform statistics dashboard
- [ ] Moderation tools

## Phase 10: Add i18n Support (18 languages)
- [ ] Setup i18n framework
- [ ] Translate core UI strings
- [ ] Setup language switcher
- [ ] Test major languages (EN, PT, ES, FR, DE, ZH, JA, etc.)

## Phase 11: Testing & Deployment
- [ ] Test video upload flow
- [ ] Test trading flow
- [ ] Test wallet connection
- [ ] Test admin panel
- [ ] Test responsiveness
- [ ] Deploy to Vercel/Netlify
- [ ] Configure hashpo.com domain
- [ ] Final security audit

## MVP Scope (Due to 48-hour deadline)
- ✅ Core video streaming
- ✅ Basic NFT shares (no derivatives)
- ✅ Simple orderbook (no advanced matching)
- ✅ Admin panel (basic)
- ⏭️ Deferred: Advanced derivatives, all AI integrations, complex moderation
