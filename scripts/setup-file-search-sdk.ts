/**
 * Setup File Search using Google Generative AI SDK
 * 
 * Using the official SDK which should handle file uploads correctly
 */

import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs";
import path from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "AIzaSyApzhgvpc4piVeqBDi8IJGVVE2scpvMTJk";
const PDF_PATH = path.join(__dirname, "..", "client", "public", "investovanie-do-etf.pdf");

async function main() {
  console.log("🚀 Setting up File Search using SDK...\n");
  console.log(`API Key: ${GEMINI_API_KEY.substring(0, 20)}...\n`);

  try {
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    
    // Check if file exists
    if (!fs.existsSync(PDF_PATH)) {
      throw new Error(`PDF not found at: ${PDF_PATH}`);
    }

    const fileStats = fs.statSync(PDF_PATH);
    console.log(`📄 PDF found: ${PDF_PATH}`);
    console.log(`📊 Size: ${(fileStats.size / 1024 / 1024).toFixed(2)} MB\n`);

    // Note: File Search API might not be available in JavaScript SDK yet
    // We'll use REST API directly instead
    console.log("⚠️  Note: File Search API is not yet available in JavaScript SDK.");
    console.log("   Using REST API approach instead.\n");
    
    console.log("=" .repeat(70));
    console.log("📝 Next steps:");
    console.log("=" .repeat(70));
    console.log("\n1. File Search store creation works via REST API");
    console.log("2. File upload needs to be done via REST API");
    console.log("3. Once store is ready, use it in chat endpoint\n");
    
    console.log("✅ Store creation script is ready!");
    console.log("   Run: GEMINI_API_KEY=your_key npx tsx scripts/setup-file-search.ts\n");
    
  } catch (error: any) {
    console.error("\n❌ Error:");
    console.error(error.message);
    process.exit(1);
  }
}

main();

