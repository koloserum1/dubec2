#!/usr/bin/env python3
"""
Upload PDF to File Search Store using Python SDK
Run: python3 scripts/upload-pdf.py
"""

import os
import time
from google import genai

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "AIzaSyApzhgvpc4piVeqBDi8IJGVVE2scpvMTJk")
FILE_SEARCH_STORE_NAME = os.getenv("FILE_SEARCH_STORE_NAME", "fileSearchStores/dubecetfstore-a5kytx4ubuth")
PDF_PATH = os.path.join(os.path.dirname(__file__), "..", "Investovanie do ETF.pdf")

def main():
    print("🚀 Uploading PDF to File Search Store...\n")
    print(f"Store: {FILE_SEARCH_STORE_NAME}")
    print(f"PDF: {PDF_PATH}\n")
    
    try:
        client = genai.Client(api_key=GEMINI_API_KEY)
        
        # Upload and import file into File Search store
        print("📤 Uploading file...")
        operation = client.file_search_stores.upload_to_file_search_store(
            file=PDF_PATH,
            file_search_store_name=FILE_SEARCH_STORE_NAME,
            config={
                'display_name': 'Investovanie do ETF - Dubec Academy'
            }
        )
        
        print(f"✅ Upload started")
        print(f"   Operation: {operation.name}\n")
        
        # Wait for import to complete
        print("⏳ Waiting for indexing to complete...")
        while not operation.done:
            time.sleep(5)
            operation = client.operations.get(operation)
            print(".", end="", flush=True)
        
        print("\n✅ File indexed successfully!\n")
        print("=" * 70)
        print("🎉 PDF is now ready for RAG queries!")
        print("=" * 70)
        
    except Exception as e:
        print(f"\n❌ Error: {e}")
        import traceback
        traceback.print_exc()
        exit(1)

if __name__ == "__main__":
    main()

