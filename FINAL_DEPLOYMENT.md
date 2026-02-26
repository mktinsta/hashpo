# HASHPO - Final Deployment Guide

## 🚀 Pre-Deployment Checklist

### Environment Variables
- [ ] `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key
- [ ] `SUPABASE_SERVICE_KEY` - Supabase service role key
- [ ] `DATABASE_URL` - MySQL/TiDB connection string
- [ ] `JWT_SECRET` - Session signing secret
- [ ] `ARWEAVE_WALLET_KEY` - Arweave wallet private key (for Irys)
- [ ] `POLYGON_RPC_URL` - Polygon RPC endpoint
- [ ] `USDC_CONTRACT_POLYGON` - USDC token address on Polygon
- [ ] `CRON_SECRET` - Secret for cron job verification
- [ ] `VITE_APP_ID` - Manus OAuth app ID
- [ ] `OAUTH_SERVER_URL` - Manus OAuth server URL
- [ ] `VITE_OAUTH_PORTAL_URL` - Manus OAuth portal URL

### Database
- [ ] All 25 tables created in Supabase
- [ ] Realtime enabled on: price_history, activityFeed, shares
- [ ] Indexes created for performance
- [ ] RLS policies configured

### Smart Contracts
- [ ] VideoShareToken contract deployed to Polygon
- [ ] Contract address saved in admin settings
- [ ] Verified on Polygonscan
- [ ] Platform wallet address configured

### External Services
- [ ] Arweave/Irys account setup
- [ ] Google Vision API enabled
- [ ] AWS Rekognition configured
- [ ] Bunny.net account setup with paywall enabled
- [ ] RainbowKit configured for Polygon

### Vercel Configuration
- [ ] `vercel.json` configured with cron jobs
- [ ] Cron secret set in Vercel environment
- [ ] Custom domain configured (if applicable)
- [ ] GitHub repository connected

---

## 📋 Feature Checklist

### Core Features
- [x] Video Player (YouTube-like)
- [x] Admin Dashboard
- [x] Wallet Management
- [x] DEX Trading (Uniswap/QuickSwap)
- [x] Smart Contract (ERC-20)
- [x] Paywall System (3 models)
- [x] Boost System ($1-$1,000)
- [x] Rankings
- [x] Ad Spaces

### Web3 & Storage
- [x] Arweave Integration
- [x] Paywall Preview (24h)
- [x] Admin Pages Management
- [x] Pirataria Detection
- [x] Boost Distribution (80/20)
- [x] Cron Jobs

---

## 🔧 Deployment Steps

### 1. Local Testing
```bash
# Install dependencies
pnpm install

# Run database migrations
pnpm db:push

# Start dev server
pnpm dev

# Run tests
pnpm test
```

### 2. Build
```bash
# Build frontend and backend
pnpm build

# Check for errors
pnpm check
```

### 3. Vercel Deployment
```bash
# Push to GitHub
git push origin main

# Vercel will auto-deploy
# Monitor at: https://vercel.com/dashboard
```

### 4. Post-Deployment
- [ ] Test all features in production
- [ ] Verify cron jobs are running
- [ ] Check Realtime updates
- [ ] Test wallet connections
- [ ] Verify DEX integration
- [ ] Test paywall system
- [ ] Monitor error logs

---

## 🔐 Security Checklist

- [ ] All secrets in environment variables (not in code)
- [ ] HTTPS enforced
- [ ] CORS configured properly
- [ ] Rate limiting enabled
- [ ] Input validation on all forms
- [ ] SQL injection prevention (Drizzle ORM)
- [ ] XSS protection enabled
- [ ] Admin routes protected
- [ ] Wallet addresses validated
- [ ] Smart contract audited (if applicable)

---

## 📊 Monitoring

### Logs to Monitor
- Dev server logs: `.manus-logs/devserver.log`
- Browser console: `.manus-logs/browserConsole.log`
- Network requests: `.manus-logs/networkRequests.log`
- Session replay: `.manus-logs/sessionReplay.log`

### Key Metrics
- Video upload success rate
- Paywall conversion rate
- Boost distribution accuracy
- Cron job execution time
- Smart contract transaction success rate
- Arweave upload success rate

---

## 🚨 Troubleshooting

### Common Issues

**Cron jobs not running:**
- Check CRON_SECRET is set in Vercel
- Verify vercel.json configuration
- Check cron logs in Vercel dashboard

**Arweave uploads failing:**
- Verify ARWEAVE_WALLET_KEY is set
- Check Irys account balance
- Verify file size limits

**Paywall not working:**
- Check Bunny.net API key
- Verify paywall configuration in admin
- Test with test account

**DEX integration issues:**
- Verify Polygon RPC URL
- Check USDC contract address
- Test wallet connection

---

## 📞 Support

For issues or questions:
1. Check logs in `.manus-logs/`
2. Review error messages in browser console
3. Test with Vercel preview deployment
4. Check GitHub issues
5. Contact support team

---

## 🎯 Next Steps After Deployment

1. **Marketing**: Promote platform to creators
2. **Community**: Build Discord/Telegram community
3. **Content**: Onboard initial creators
4. **Partnerships**: Partner with video platforms
5. **Analytics**: Monitor user behavior
6. **Improvements**: Iterate based on feedback

---

**Deployment Date**: [INSERT DATE]
**Version**: 1.0.0
**Status**: Production Ready ✅
