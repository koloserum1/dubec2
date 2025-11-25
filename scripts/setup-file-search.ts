/**
 * Setup File Search Store for RAG
 * 
 * This script:
 * 1. Creates a File Search store
 * 2. Uploads PDF to File Search store
 * 3. Waits for indexing to complete
 * 4. Outputs store name for .env
 * 
 * Based on Gemini File Search documentation:
 * https://ai.google.dev/gemini-api/docs/file-search
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from 'url';
import FormData from 'form-data';
import fetch from 'node-fetch';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "AIzaSyApzhgvpc4piVeqBDi8IJGVVE2scpvMTJk";
const API_BASE = "https://generativelanguage.googleapis.com/v1beta";
const PDF_PATH = path.join(__dirname, "..", "client", "public", "investovanie-do-etf.pdf");

async function waitForOperation(operationName: string): Promise<void> {
  console.log("⏳ Waiting for operation to complete...");
  
  let attempts = 0;
  const maxAttempts = 120; // 10 minutes max
  
  while (attempts < maxAttempts) {
    const response = await fetch(
      `${API_BASE}/${operationName}?key=${GEMINI_API_KEY}`
    );
    
    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to check operation: ${error}`);
    }
    
    const operation = await response.json() as any;
    
    if (operation.done) {
      if (operation.error) {
        throw new Error(`Operation failed: ${JSON.stringify(operation.error)}`);
      }
      console.log("✅ Operation completed!\n");
      return;
    }
    
    process.stdout.write(".");
    await new Promise(resolve => setTimeout(resolve, 5000));
    attempts++;
  }
  
  throw new Error("Operation timeout");
}

async function createFileSearchStore(): Promise<string> {
  console.log("📦 Step 1: Creating File Search store...");
  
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
  console.log(`✅ Store created: ${result.name}`);
  console.log(`   Display name: ${result.displayName || 'N/A'}\n`);
  
  return result.name;
}

async function uploadFile(): Promise<string> {
  console.log("📤 Step 2a: Uploading PDF file...");
  
  if (!fs.existsSync(PDF_PATH)) {
    throw new Error(`PDF not found at: ${PDF_PATH}`);
  }

  const fileStats = fs.statSync(PDF_PATH);
  console.log(`   File: ${PDF_PATH}`);
  console.log(`   Size: ${(fileStats.size / 1024 / 1024).toFixed(2)} MB`);

  const fileBuffer = fs.readFileSync(PDF_PATH);
  const formData = new FormData();
  formData.append('file', fileBuffer, {
    filename: 'investovanie-do-etf.pdf',
    contentType: 'application/pdf',
    knownLength: fileBuffer.length
  });

  const headers = formData.getHeaders();
  headers['X-Goog-Upload-Protocol'] = 'multipart';

  const response = await fetch(
    `${API_BASE}/files?key=${GEMINI_API_KEY}`,
    {
      method: 'POST',
      body: formData,
      headers: headers
    }
  );
  
  console.log(`Response status: ${response.status} ${response.statusText}`);

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`File upload failed: ${error}`);
  }

  const fileData = await response.json() as any;
  console.log("Upload response:", JSON.stringify(fileData, null, 2).substring(0, 1000));
  
  const fileName = fileData.file?.name || fileData.name || fileData.fileName;
  
  if (!fileName) {
    console.error("Full response:", JSON.stringify(fileData, null, 2));
    throw new Error("No file name in upload response");
  }
  
  console.log(`✅ File uploaded: ${fileName}\n`);
  
  // Wait for file to be processed
  console.log("⏳ Waiting for file to be processed...");
  let fileStatus = await fetch(`${API_BASE}/${fileName}?key=${GEMINI_API_KEY}`).then(r => r.json());
  
  while (fileStatus.state === "PROCESSING") {
    process.stdout.write(".");
    await new Promise(resolve => setTimeout(resolve, 2000));
    fileStatus = await fetch(`${API_BASE}/${fileName}?key=${GEMINI_API_KEY}`).then(r => r.json());
  }
  
  if (fileStatus.state !== "ACTIVE") {
    throw new Error(`File processing failed: ${fileStatus.state}`);
  }
  
  console.log("\n✅ File processed and ready!\n");
  
  return fileName;
}

async function importFileToStore(storeName: string, fileName: string): Promise<void> {
  console.log("📥 Step 2b: Importing file into File Search store...");
  
  const response = await fetch(
    `${API_BASE}/${storeName}:importFile?key=${GEMINI_API_KEY}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        fileName: fileName
      })
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Import failed: ${error}`);
  }

  const operation = await response.json() as any;
  const operationName = operation.name;
  
  if (!operationName) {
    throw new Error("No operation name in import response");
  }
  
  console.log(`✅ Import started`);
  console.log(`   Operation: ${operationName}\n`);
  
  // Wait for import to complete
  await waitForOperation(operationName);
}

async function main() {
  console.log("🚀 Setting up File Search for RAG...\n");
  console.log(`API Key: ${GEMINI_API_KEY.substring(0, 20)}...\n`);

  try {
    // Step 1: Create File Search store
    const storeName = await createFileSearchStore();
    
    // Step 2a: Upload PDF file
    const fileName = await uploadFile();
    
    // Step 2b: Import file into File Search store
    await importFileToStore(storeName, fileName);
    
    // Success!
    console.log("=" .repeat(70));
    console.log("🎉 SUCCESS! File Search store is ready!");
    console.log("=" .repeat(70));
    console.log("\n📝 Add this to your .env file:\n");
    console.log(`FILE_SEARCH_STORE_NAME=${storeName}`);
    console.log("\n" + "=".repeat(70));
    console.log("\n✅ Your PDF is now indexed and ready for RAG queries!\n");
    
  } catch (error: any) {
    console.error("\n❌ Error during setup:");
    console.error(error.message);
    if (error.stack) {
      console.error("\nStack:", error.stack);
    }
    process.exit(1);
  }
}

main();

