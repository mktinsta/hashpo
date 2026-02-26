# VideoShareToken Smart Contract Deployment Guide

## Overview

The **VideoShareToken** is an ERC-20 token contract deployed on Polygon that represents shares of a video on HASHPO. Each video gets its own token with automatic allocation:

- **70%** to the video creator
- **30%** to the HASHPO platform

All trading happens on Uniswap/QuickSwap DEX, not on the contract itself.

---

## Contract Details

**Network**: Polygon (chainId: 137)  
**Standard**: ERC-20 (OpenZeppelin)  
**File**: `contracts/VideoShareToken.sol`

### Key Features

- ✅ Automatic 70/30 allocation on deployment
- ✅ Burnable tokens (creators can burn their shares)
- ✅ Ownable (admin can update platform wallet)
- ✅ Metadata tracking (video ID, creator, launch date)
- ✅ Transparent allocation functions

---

## Deployment Steps

### 1. Setup Environment

```bash
# Install dependencies
npm install --save-dev hardhat @openzeppelin/contracts

# Initialize Hardhat project
npx hardhat init
```

### 2. Configure Network

Create `hardhat.config.js`:

```javascript
require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.20",
  networks: {
    polygon: {
      url: "https://polygon-rpc.com",
      accounts: [process.env.PRIVATE_KEY],
    },
    mumbai: {
      url: "https://rpc-mumbai.maticvigil.com",
      accounts: [process.env.PRIVATE_KEY],
    },
  },
  etherscan: {
    apiKey: process.env.POLYGONSCAN_API_KEY,
  },
};
```

### 3. Create Deployment Script

Create `scripts/deploy.js`:

```javascript
const hre = require("hardhat");

async function main() {
  const VideoShareToken = await hre.ethers.getContractFactory(
    "VideoShareToken"
  );

  const videoId = "video_123"; // Unique video ID
  const creatorWallet = "0x..."; // Creator's wallet
  const platformWallet = "0x..."; // HASHPO platform wallet
  const initialSupply = hre.ethers.parseEther("1000000"); // 1M tokens
  const tokenName = "Bitcoin Video Share";
  const tokenSymbol = "BVS";

  console.log("Deploying VideoShareToken...");

  const token = await VideoShareToken.deploy(
    videoId,
    creatorWallet,
    platformWallet,
    initialSupply,
    tokenName,
    tokenSymbol
  );

  await token.waitForDeployment();

  console.log("✓ Contract deployed to:", await token.getAddress());
  console.log("✓ Creator allocation: 700,000 tokens (70%)");
  console.log("✓ Platform allocation: 300,000 tokens (30%)");

  // Verify on PolygonScan
  console.log("\nVerifying contract on PolygonScan...");
  await hre.run("verify:verify", {
    address: await token.getAddress(),
    constructorArguments: [
      videoId,
      creatorWallet,
      platformWallet,
      initialSupply,
      tokenName,
      tokenSymbol,
    ],
  });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
```

### 4. Deploy to Polygon

```bash
# Set environment variables
export PRIVATE_KEY="your_private_key"
export POLYGONSCAN_API_KEY="your_api_key"

# Deploy to Polygon mainnet
npx hardhat run scripts/deploy.js --network polygon

# Or test on Mumbai testnet first
npx hardhat run scripts/deploy.js --network mumbai
```

---

## Contract Interaction

### Read Functions

```javascript
// Get token metadata
const metadata = await token.getMetadata();
console.log("Video ID:", metadata._videoId);
console.log("Creator:", metadata._creator);
console.log("Platform:", metadata._platform);

// Get allocations
const creatorAlloc = await token.getCreatorAllocation(); // 70
const platformAlloc = await token.getPlatformAllocation(); // 30
```

### Write Functions

```javascript
// Transfer tokens (creator can send to DEX)
await token.transfer(uniswapRouterAddress, creatorAllocation);

// Burn tokens (reduce supply)
await token.burn(amount);

// Update platform wallet (admin only)
await token.setPlatformWallet(newPlatformWallet);
```

---

## Integration with HASHPO

### 1. After Deployment

Save the contract address in your database:

```sql
INSERT INTO video_contracts (
  video_id,
  token_address,
  creator_wallet,
  platform_wallet,
  initial_supply,
  token_name,
  token_symbol,
  deployed_at
) VALUES (
  'video_123',
  '0x...',
  '0x...',
  '0x...',
  1000000,
  'Bitcoin Video Share',
  'BVS',
  NOW()
);
```

### 2. Setup Uniswap Liquidity Pool

```javascript
// After token deployment, create liquidity pool
const uniswapRouter = new ethers.Contract(
  UNISWAP_ROUTER_ADDRESS,
  UNISWAP_ABI,
  signer
);

// Approve token for router
await token.approve(UNISWAP_ROUTER_ADDRESS, creatorAllocation);

// Add liquidity (USDC/VideoShareToken pair)
await uniswapRouter.addLiquidity(
  token.address, // VideoShareToken
  USDC_ADDRESS, // USDC on Polygon
  creatorAllocation, // Amount of tokens
  initialLiquidityUSDC, // Amount of USDC
  0, // Min token amount
  0, // Min USDC amount
  creatorWallet, // Liquidity provider
  deadline
);
```

### 3. Display in HASHPO Frontend

```tsx
// Show token details on video page
const TokenInfo = ({ contractAddress }) => {
  const [metadata, setMetadata] = useState(null);

  useEffect(() => {
    // Fetch from contract
    const contract = new ethers.Contract(
      contractAddress,
      VIDEO_SHARE_TOKEN_ABI,
      provider
    );
    const data = await contract.getMetadata();
    setMetadata(data);
  }, [contractAddress]);

  return (
    <div>
      <h3>Share Token</h3>
      <p>Name: {metadata?.tokenName}</p>
      <p>Symbol: {metadata?.tokenSymbol}</p>
      <p>Creator Allocation: 70%</p>
      <p>Platform Allocation: 30%</p>
      <button onClick={() => openDexModal(contractAddress)}>
        Trade on Uniswap
      </button>
    </div>
  );
};
```

---

## Security Considerations

✅ **Audited**: Uses OpenZeppelin standard contracts  
✅ **Immutable**: 70/30 allocation is permanent  
✅ **Transparent**: All transactions on blockchain  
✅ **Non-custodial**: Creator controls their tokens  

---

## Cost Estimation

| Operation | Cost (USD) |
|-----------|-----------|
| Deploy contract | $5-15 |
| Verify on PolygonScan | Free |
| Create liquidity pool | $10-30 |
| **Total per video** | **$15-45** |

---

## Troubleshooting

### "Insufficient gas"

Increase gas limit in hardhat.config.js:

```javascript
networks: {
  polygon: {
    gasPrice: 100000000000, // 100 gwei
  },
}
```

### "Contract verification failed"

Ensure source code matches exactly. Use:

```bash
npx hardhat verify --network polygon CONTRACT_ADDRESS CONSTRUCTOR_ARGS
```

### "Token not appearing in wallet"

Add token address to MetaMask manually:
1. Open MetaMask
2. Click "Import tokens"
3. Paste contract address
4. Confirm

---

## Next Steps

1. ✅ Deploy contract to Polygon
2. ✅ Create Uniswap liquidity pool
3. ✅ Integrate DEX modal in frontend
4. ✅ Test full trading flow
5. ✅ Monitor transactions on PolygonScan

---

**Questions?** Check [Polygon Docs](https://polygon.technology/developers) or [OpenZeppelin Docs](https://docs.openzeppelin.com/)
