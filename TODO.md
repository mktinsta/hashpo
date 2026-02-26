# HASHPO - Final Implementation TODO

## PHASE 5: Arweave Integration (2h)
- [ ] Install Arweave SDK (@irys/sdk)
- [ ] Create Arweave upload component
- [ ] Store Arweave TX ID in database
- [ ] Display Arweave link on video page
- [ ] Embed Arweave player with contract info
- [ ] Test upload and retrieval

## PHASE 6: Paywall Preview System (2h)
- [ ] Add embed URL field to video upload form
- [ ] Create preview player component
- [ ] Implement 24h preview expiration logic
- [ ] Show preview only to non-buyers
- [ ] Hide preview after 24h (buyers only)
- [ ] Add preview URL to database schema
- [ ] Test preview expiration

## PHASE 7: Pirataria Detection APIs (1h)
- [ ] Integrate Google Vision API
- [ ] Integrate AWS Rekognition
- [ ] Create moderation report system
- [ ] Admin panel: view detection reports
- [ ] Flag videos for pirataria
- [ ] Automated content removal workflow

## PHASE 8: Admin Pages Management (1h)
- [ ] Create pages CRUD interface
- [ ] Rich text editor (TipTap or similar)
- [ ] Image upload in pages
- [ ] Publish/unpublish pages
- [ ] Page routing (/pages/:slug)
- [ ] SEO metadata per page

## PHASE 9: Boost 80/20 Distribution (1h)
- [ ] Update boost payment logic: 80% site, 20% creator
- [ ] Create distribution transaction
- [ ] Record in blockchain
- [ ] Update admin panel to show distribution
- [ ] Test with mock payments

## PHASE 10: Cron Jobs & Final Polish (1h)
- [ ] Setup ranking decay cron (-100/day)
- [ ] Setup preview expiration cron (24h)
- [ ] Setup boost expiration cron
- [ ] Database cleanup jobs
- [ ] Error handling and logging
- [ ] Final testing and deployment

---

## COMPLETED FEATURES ✅
- [x] Video Player (YouTube-like)
- [x] Admin Panel (theme customization)
- [x] Wallet Management (Polygon)
- [x] DEX Trading (Uniswap/QuickSwap)
- [x] Smart Contract (ERC-20, 70/30)
- [x] Paywall Config (3 models)
- [x] Boost System ($1-$1,000)
- [x] Rankings (videos, creators)
- [x] Ad Spaces (6 placements)
- [x] Navigation Header
- [x] DEX Price Feed

---

## REMOVED FEATURES ❌
- [x] Índice Futuro (removed)
- [x] Trading Perfis (removed)
- [x] Votação/Awards (removed)
- [x] Jackpots (removed)

---

## DEPLOYMENT CHECKLIST
- [ ] All environment variables set
- [ ] Database migrations complete
- [ ] Smart contracts deployed to Polygon
- [ ] Arweave account setup
- [ ] APIs configured (Google Vision, AWS Rekognition)
- [ ] Bunny.net paywall configured
- [ ] Vercel cron jobs configured
- [ ] GitHub repository ready
- [ ] Final testing complete
- [ ] Ready for production launch
