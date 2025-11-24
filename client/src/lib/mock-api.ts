import { useState } from "react";

export type ChatMode = "chat" | "course";
export type ChatIntent = "question" | "teach";
export type UserLevel = "zaciatocnik" | "investor" | "otazka";

export interface Source {
  title?: string;
  page?: number;
  snippet?: string;
}

export interface ChatResponse {
  answer: string;
  sources: Source[];
  limitationNote?: string;
}

const MOCK_RESPONSES: Record<string, ChatResponse> = {
  default: {
    answer: "Ahoj, som tvoj Dubec ETF mentor. Rád ti pomôžem pochopiť svet ETF investovania. \n\nETF (Exchange Traded Fund) je fond obchodovaný na burze, ktorý ti umožňuje kúpiť 'košík' akcií naraz. Je to jeden z najefektívnejších spôsobov, ako dlhodobo budovať majetok.\n\nČo ťa konkrétne zaujíma? Môžeme sa pozrieť na to, ako začať, alebo ako funguje zložené úročenie.",
    sources: [
      { title: "Investovanie do ETF", page: 12, snippet: "ETF je skratka pre Exchange Traded Fund..." },
      { title: "Investovanie do ETF", page: 45, snippet: "Zložené úročenie je ôsmy div sveta." }
    ]
  },
  course: {
    answer: "**Lekcia 1: Prečo investovať?**\n\nInvestovanie nie je o zbohatnutí cez noc. Je to o ochrane tvojich peňazí pred infláciou a budovaní slobody.\n\n1. **Inflácia:** Ak necháš peniaze na účte, strácajú hodnotu.\n2. **Zložené úročenie:** Úroky z úrokov robia v čase zázraky.\n\nChceš vedieť viac o tom, koľko by si mal mesačne investovať?",
    sources: [
      { title: "Investovanie do ETF", page: 8, snippet: "Inflácia je tichý zlodej." }
    ]
  }
};

export async function sendMessage(
  message: string,
  mode: ChatMode,
  intent: ChatIntent,
  userLevel: UserLevel
): Promise<ChatResponse> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const lowerMsg = message.toLowerCase();
      
      if (mode === 'course') {
         resolve(MOCK_RESPONSES.course);
         return;
      }

      if (lowerMsg.includes("nie") || lowerMsg.includes("neviem")) {
        resolve({
            answer: "To je v poriadku. Nikto nevie všetko hneď na začiatku. Dôležité je začať sa pýtať. Čo ti robí najväčšie starosti pri predstave investovania?",
            sources: []
        });
        return;
      }

      resolve(MOCK_RESPONSES.default);
    }, 1500); // Simulate network delay
  });
}
