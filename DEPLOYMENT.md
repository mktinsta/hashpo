# HASHPO Deployment Guide

## 🚀 Vercel Deployment Setup

### Step 1: Environment Variables

Add these to Vercel Project Settings → Environment Variables:

#### Supabase
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
DATABASE_URL=mysql://user:password@host:port/database
```

#### Polygon Blockchain
```
NEXT_PUBLIC_USDC_CONTRACT_POLYGON=0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174
NEXT_PUBLIC_POLYGON_RPC_URL=https://polygon-rpc.com
```

#### Web3 Wallet
```
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your-project-id
```

#### Security
```
JWT_SECRET=your-jwt-secret-here
CRON_SECRET=your-cron-secret-here
```

### Step 2: GitHub Integration

1. Push code to GitHub
2. Connect GitHub repo to Vercel
3. Vercel will auto-deploy on push

### Step 3: Database Setup

1. Create Supabase project
2. Run migrations: `pnpm db:push`
3. Enable Realtime on tables:
   - price_history
   - activityFeed
   - shares

### Step 4: Cron Jobs (Dividend Distribution)

**Option A: Vercel Cron (Pro Plan)**
- Already configured in `vercel.json`
- Runs daily at 2 AM UTC
- Requires Vercel Pro subscription

**Option B: Trigger.dev (Free)**
1. Create account at https://trigger.dev
2. Get API key
3. Deploy cron job
4. Set webhook to: `https://your-app.vercel.app/api/cron/dividends`

**Option C: External Service**
- Use Upstash, AWS Lambda, or similar
- Call endpoint: `POST /api/cron/dividends`
- Include header: `Authorization: Bearer $CRON_SECRET`

### Step 5: Polygon Network Setup

#### For Production (Polygon Mainnet)
```
NEXT_PUBLIC_USDC_CONTRACT_POLYGON=0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174
NEXT_PUBLIC_POLYGON_RPC_URL=https://polygon-rpc.com
```

#### For Testing (Mumbai Testnet)
```
NEXT_PUBLIC_USDC_CONTRACT_POLYGON=0x0FA8781a83E46826621b3BC094Ea2A0212e71B23
NEXT_PUBLIC_POLYGON_RPC_URL=https://rpc-mumbai.maticvigil.com
```

Get testnet USDC: https://faucet.polygon.technology/

### Step 6: Supabase Realtime Configuration

Enable Realtime on these tables:

```sql
-- In Supabase SQL Editor
ALTER TABLE price_history REPLICA IDENTITY FULL;
ALTER TABLE activity_feed REPLICA IDENTITY FULL;
ALTER TABLE shares REPLICA IDENTITY FULL;
```

Or via Supabase Dashboard:
1. Go to Table Editor
2. Select table
3. Click "..." → Realtime
4. Enable "Realtime"

## 📋 Pre-Deployment Checklist

- [ ] All environment variables set in Vercel
- [ ] Database migrations applied (`pnpm db:push`)
- [ ] Supabase Realtime enabled on 3 tables
- [ ] GitHub repo connected to Vercel
- [ ] Cron job configured (Vercel Pro or Trigger.dev)
- [ ] Polygon network configured (Mainnet or Mumbai)
- [ ] USDC contract address verified
- [ ] WalletConnect project ID obtained

## 🔍 Troubleshooting

### Deploy fails with "DATABASE_URL not found"
- Check environment variables in Vercel settings
- Ensure DATABASE_URL is set for all environments (Production, Preview, Development)

### Realtime updates not working
- Verify Supabase Realtime is enabled on tables
- Check browser console for connection errors
- Ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are correct

### Cron job not running
- Check Vercel Cron Logs in dashboard
- Verify CRON_SECRET is set
- Test manually: `curl -H "Authorization: Bearer $CRON_SECRET" https://your-app.vercel.app/api/cron/dividends`

### Wallet connection fails
- Verify NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID is set
- Check RainbowKit configuration
- Ensure Polygon RPC URL is accessible

## 📚 Useful Links

- Vercel Docs: https://vercel.com/docs
- Supabase Docs: https://supabase.com/docs
- Polygon Docs: https://polygon.technology/developers
- RainbowKit: https://www.rainbowkit.com
- Trigger.dev: https://trigger.dev
