import Arweave from "arweave";
import Irys from "@irys/sdk";
import fs from "fs";
import path from "path";

// Initialize Arweave client
const arweave = Arweave.init({
  host: "arweave.net",
  port: 443,
  protocol: "https",
});

// Initialize Irys (formerly Bundlr) for faster uploads
let irysClient: Irys | null = null;

async function initializeIrys() {
  if (irysClient) return irysClient;

  try {
    irysClient = new Irys({
      url: "https://node1.irys.xyz",
      token: "arweave",
      key: process.env.ARWEAVE_WALLET_KEY || "",
    });

    await irysClient.ready();
    return irysClient;
  } catch (error) {
    console.error("Failed to initialize Irys:", error);
    return null;
  }
}

interface UploadOptions {
  contentType?: string;
  tags?: Record<string, string>;
}

/**
 * Upload file to Arweave via Irys (faster and cheaper)
 */
export async function uploadToArweave(
  fileBuffer: Buffer,
  fileName: string,
  options: UploadOptions = {}
): Promise<{ txId: string; url: string }> {
  try {
    const irys = await initializeIrys();

    if (!irys) {
      throw new Error("Irys client not initialized");
    }

    // Build tags array for Irys
    const tagsArray: Array<{ name: string; value: string }> = [
      { name: "Content-Type", value: options.contentType || "video/mp4" },
      { name: "File-Name", value: fileName },
      { name: "Platform", value: "HASHPO" },
      { name: "Timestamp", value: new Date().toISOString() },
    ];

    // Add custom tags
    if (options.tags) {
      Object.entries(options.tags).forEach(([key, value]) => {
        tagsArray.push({ name: key, value });
      });
    }

    // Upload via Irys
    const receipt = await irys.upload(fileBuffer, {
      tags: tagsArray,
    });

    const txId = receipt.id;
    const url = `https://gateway.irys.xyz/${txId}`;

    console.log(`[Arweave] Uploaded ${fileName}: ${txId}`);

    return {
      txId,
      url,
    };
  } catch (error) {
    console.error("[Arweave] Upload failed:", error);
    throw new Error(`Failed to upload to Arweave: ${error}`);
  }
}

/**
 * Upload video to Arweave
 */
export async function uploadVideoToArweave(
  videoPath: string,
  videoTitle: string,
  creatorAddress: string
): Promise<{ txId: string; url: string }> {
  try {
    const fileBuffer = fs.readFileSync(videoPath);
    const fileName = path.basename(videoPath);

    const result = await uploadToArweave(fileBuffer, fileName, {
      contentType: "video/mp4",
      tags: {
        "Video-Title": videoTitle,
        "Creator-Address": creatorAddress,
        "Upload-Type": "Video",
      },
    });

    return result;
  } catch (error) {
    console.error("[Arweave] Video upload failed:", error);
    throw error;
  }
}

/**
 * Get Arweave transaction info
 */
export async function getArweaveTransaction(txId: string) {
  try {
    const tx = await arweave.transactions.get(txId);
    return {
      id: tx.id,
      owner: tx.owner,
      target: tx.target,
      quantity: tx.quantity,
      data: tx.data,
      tags: tx.tags,
      fee: tx.fee,
      timestamp: tx.timestamp,
    };
  } catch (error) {
    console.error("[Arweave] Failed to get transaction:", error);
    throw error;
  }
}

/**
 * Get Arweave file URL
 */
export function getArweaveUrl(txId: string): string {
  return `https://arweave.net/${txId}`;
}

/**
 * Get Irys gateway URL (faster)
 */
export function getIrysUrl(txId: string): string {
  return `https://gateway.irys.xyz/${txId}`;
}

/**
 * Verify Arweave transaction is confirmed
 */
export async function verifyArweaveTransaction(txId: string): Promise<boolean> {
  try {
    const status = await arweave.transactions.getStatus(txId);
    return status.confirmed !== null && status.confirmed !== undefined;
  } catch (error) {
    console.error("[Arweave] Failed to verify transaction:", error);
    return false;
  }
}

/**
 * Get Arweave balance
 */
export async function getArweaveBalance(address: string): Promise<string> {
  try {
    const balance = await arweave.wallets.getBalance(address);
    // Convert Winston to AR (1 AR = 1e12 Winston)
    const ar = parseInt(balance) / 1e12;
    return ar.toString();
  } catch (error) {
    console.error("[Arweave] Failed to get balance:", error);
    throw error;
  }
}

export default {
  uploadToArweave,
  uploadVideoToArweave,
  getArweaveTransaction,
  getArweaveUrl,
  getIrysUrl,
  verifyArweaveTransaction,
  getArweaveBalance,
};
