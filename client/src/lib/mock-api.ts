import { useState } from "react";

export type ChatMode = "chat" | "course";
export type ChatIntent = "question" | "teach";
export type UserLevel = "zaciatocnik" | "investor" | "otazka";

export interface Source {
  title?: string;
  page?: number;
  snippet?: string;
  fullText?: string; // Full text from PDF for modal display
}

export interface Suggestion {
  label: string;
  value: string;
}

export interface InteractiveQuestion {
  type: "choice" | "slider" | "slider-calculator" | "slider-dual-calculator" | "text" | "number";
  question: string;
  options?: Array<{ label: string; value: string }>;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
  placeholder?: string;
  calculationParams?: {
    monthlyAmount: number;
    annualRate: number;
  };
  dualSliderParams?: {
    ageMin?: number;
    ageMax?: number;
    ageDefault?: number;
    amountMin?: number;
    amountMax?: number;
    amountDefault?: number;
    amountStep?: number;
    annualRate: number;
  };
}

export interface ChatResponse {
  answer: string;
  sources: Source[];
  limitationNote?: string;
  suggestions?: Suggestion[];
  interactiveQuestion?: InteractiveQuestion;
  calculation?: {
    description: string;
    result: string;
    formula?: string;
  };
}

/**
 * Send message to real Gemini API backend
 */
export async function sendMessage(
  message: string,
  mode: ChatMode,
  intent: ChatIntent,
  userLevel: UserLevel,
  conversationHistory?: Array<{ role: "user" | "assistant"; content: string }>
): Promise<ChatResponse> {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        mode,
        intent,
        userLevel,
        conversationHistory: conversationHistory || [],
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to get response from server');
    }

    const data: ChatResponse = await response.json();
    return data;
  } catch (error: any) {
    console.error('Chat API error:', error);
    
    // Return error message to user
    return {
      answer: "Prepáč, vyskytla sa chyba pri spracovaní tvojej otázky. Skús to prosím znova.",
      sources: [],
      limitationNote: error.message,
    };
  }
}
