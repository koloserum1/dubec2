import { Handler } from "@netlify/functions";
import express from "express";
import serverless from "serverless-http";

// Import Express app
import { app } from "../../server/app";

// Wrap Express app for Netlify
const serverlessApp = serverless(app);

export const handler: Handler = async (event, context) => {
  // Netlify Functions timeout handling
  context.callbackWaitsForEmptyEventLoop = false;
  
  return await serverlessApp(event, context);
};

