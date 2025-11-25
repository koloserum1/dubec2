import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { processChat, type ChatRequest, type ChatResponse } from "./gemini";
import { processChatWithRAG } from "./gemini-rag";

export async function registerRoutes(app: Express): Promise<Server> {
  // Chat endpoint with Gemini API
  app.post("/api/chat", async (req, res) => {
    try {
      const request = req.body as ChatRequest;
      
      // Validate request
      if (!request.message || !request.mode || !request.intent || !request.userLevel) {
        return res.status(400).json({ 
          error: "Missing required fields: message, mode, intent, userLevel" 
        });
      }
      
      // Use RAG if FILE_SEARCH_STORE_NAME is configured, otherwise use demo mode
      const useRAG = !!process.env.FILE_SEARCH_STORE_NAME;
      const response = useRAG 
        ? await processChatWithRAG(request)
        : await processChat(request);
      
      res.json(response);
    } catch (error: any) {
      console.error("Chat error:", error);
      res.status(500).json({ 
        error: "Internal server error", 
        message: error.message 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
