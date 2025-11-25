/**
 * Create File Search Store only
 * Then manually upload PDF via Google Cloud Console or use Python SDK
 */

import fetch from "node-fetch";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "AIzaSyApzhgvpc4piVeqBDi8IJGVVE2scpvMTJk";
const API_BASE = "https://generativelanguage.googleapis.com/v1beta";

async function main() {
  console.log("🚀 Creating File Search store...\n");

  try {
    const response = await fetch(
      `${API_BASE}/fileSearchStores?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          displayName: 'dubec-etf-store'
        })
      }
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to create store: ${error}`);
    }

    const result = await response.json() as any;
    console.log("=" .repeat(70));
    console.log("✅ File Search store created!");
    console.log("=" .repeat(70));
    console.log(`\nStore Name: ${result.name}`);
    console.log(`Display Name: ${result.displayName || 'N/A'}\n`);
    console.log("📝 Add this to your .env file:\n");
    console.log(`FILE_SEARCH_STORE_NAME=${result.name}`);
    console.log("\n" + "=".repeat(70));
    console.log("\n⚠️  Next step: Upload PDF to this store");
    console.log("   Option 1: Use Python SDK (recommended)");
    console.log("   Option 2: Use Google Cloud Console");
    console.log("   Option 3: Use REST API with proper multipart format\n");
    
  } catch (error: any) {
    console.error("\n❌ Error:");
    console.error(error.message);
    process.exit(1);
  }
}

main();

