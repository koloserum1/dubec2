import { useState } from "react";

export type ChatMode = "chat" | "course";
export type ChatIntent = "question" | "teach";
export type UserLevel = "zaciatocnik" | "investor" | "otazka";

export interface Source {
  title?: string;
  page?: number;
  snippet?: string;
}

export interface Suggestion {
  label: string;
  value: string;
}

export interface ChatResponse {
  answer: string;
  sources: Source[];
  limitationNote?: string;
  suggestions?: Suggestion[];
}

const MOCK_RESPONSES: Record<string, ChatResponse> = {
  default: {
    answer: "Ahoj, som tvoj Dubec ETF mentor. Rád ti pomôžem pochopiť svet ETF investovania. \n\nETF (Exchange Traded Fund) je fond obchodovaný na burze, ktorý ti umožňuje kúpiť 'košík' akcií naraz. Je to jeden z najefektívnejších spôsobov, ako dlhodobo budovať majetok.",
    sources: [
      { title: "Investovanie do ETF", page: 12, snippet: "ETF je skratka pre Exchange Traded Fund..." },
      { title: "Investovanie do ETF", page: 45, snippet: "Zložené úročenie je ôsmy div sveta." }
    ],
    suggestions: [
      { label: "Ako začať?", value: "Ako mám začať investovať?" },
      { label: "Čo je zložené úročenie?", value: "Vysvetli mi zložené úročenie" },
      { label: "Aké sú riziká?", value: "Aké sú riziká pri ETF?" }
    ]
  },
  course: {
    answer: "**Lekcia 1: Prečo investovať?**\n\nInvestovanie nie je o zbohatnutí cez noc. Je to o ochrane tvojich peňazí pred infláciou a budovaní slobody.\n\n1. **Inflácia:** Ak necháš peniaze na účte, strácajú hodnotu.\n2. **Zložené úročenie:** Úroky z úrokov robia v čase zázraky.",
    sources: [
      { title: "Investovanie do ETF", page: 8, snippet: "Inflácia je tichý zlodej." }
    ],
    suggestions: [
      { label: "Koľko investovať mesačne?", value: "Koľko by som mal mesačne investovať?" },
      { label: "Pokračovať na Lekciu 2", value: "Daj mi ďalšiu lekciu" }
    ]
  },
  investing: {
    answer: "Pri investovaní je kľúčová pravidelnosť. Aj malá suma, napríklad 50€ mesačne, môže vďaka zloženému úročeniu narásť na zaujímavú sumu.",
    sources: [],
    suggestions: [
      { label: "Ukáž mi príklad", value: "Môžeš mi dať príklad výpočtu?" },
      { label: "Kde si otvoriť účet?", value: "Kde si môžem otvoriť investičný účet?" }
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

      if (lowerMsg.includes("invest")) {
        resolve(MOCK_RESPONSES.investing);
        return;
      }

      if (lowerMsg.includes("nie") || lowerMsg.includes("neviem")) {
        resolve({
            answer: "To je v poriadku. Nikto nevie všetko hneď na začiatku. Dôležité je začať sa pýtať. Čo ti robí najväčšie starosti pri predstave investovania?",
            sources: [],
            suggestions: [
              { label: "Bojím sa straty", value: "Bojím sa, že prídem o peniaze" },
              { label: "Nerozumiem grafom", value: "Nerozumiem tým grafom a číslam" }
            ]
        });
        return;
      }

      resolve(MOCK_RESPONSES.default);
    }, 1000); // Faster response for snappy feel
  });
}
