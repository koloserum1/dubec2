/**
 * Demo Chat Backend - Animated Scenarios
 * 
 * This module provides demo chat functionality with pre-defined scenarios
 * and animations. No AI API calls - pure demo mode.
 */

// Demo mode - no AI prompts needed

export interface ChatRequest {
  message: string;
  mode: "chat" | "course";
  intent: "question" | "teach";
  userLevel: "zaciatocnik" | "investor" | "otazka";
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
  sources?: Array<{ title?: string; page?: number; snippet?: string }>;
  limitationNote?: string;
  suggestions?: Array<{ label: string; value: string }>;
  interactiveQuestion?: InteractiveQuestion;
  calculation?: {
    description: string;
    result: string;
    formula?: string;
  };
}

/**
 * Process chat request using Gemini API
 */
/**
 * Extract numbers from message (age, monthly amount, etc.)
 */
function extractNumbers(message: string): { age?: number; monthlyAmount?: number; years?: number } {
  const ageMatch = message.match(/(\d+)\s*(rokov|roky|rok)/i);
  const amountMatch = message.match(/(\d+)\s*€?\s*(mesačne|mesiac)/i);
  const yearsMatch = message.match(/(\d+)\s*(rokov|roky|rok)/i);
  
  return {
    age: ageMatch ? parseInt(ageMatch[1]) : undefined,
    monthlyAmount: amountMatch ? parseInt(amountMatch[1]) : undefined,
    years: yearsMatch ? parseInt(yearsMatch[1]) : undefined,
  };
}

/**
 * Calculate compound interest (illustrative)
 * Based on formula from book: FV = PMT * (((1 + r)^n - 1) / r)
 * Where: PMT = monthly payment, r = monthly rate, n = number of months
 */
function calculateFutureValue(monthlyAmount: number, years: number, annualRate: number = 0.12): number {
  const monthlyRate = annualRate / 12;
  const months = years * 12;
  const futureValue = monthlyAmount * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate));
  return Math.round(futureValue);
}

export async function processChat(request: ChatRequest): Promise<ChatResponse> {
  const messageLower = request.message.toLowerCase();
  const numbers = extractNumbers(request.message);
  
  // Simulate API delay for realistic demo
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
  
  // SCENARIO 1: "Čo je to ETF?" - Basic question with sources
  if (messageLower.includes("čo je") && messageLower.includes("etf")) {
    return {
      answer: `ETF (Exchange Traded Fund) je fond obchodovaný na burze, ktorý ti umožňuje kúpiť "košík" akcií naraz.

**Ako to funguje:**
Keď kúpiš ETF, vlastníš malý podiel z veľkého portfólia akcií. Napríklad ak kúpiš ETF na S&P 500, vlastníš malý kúsok z 500 najväčších amerických firiem naraz.

**Výhody:**
- **Diverzifikácia:** Okamžite vlastníš stovky akcií
- **Nízke náklady:** Oveľa lacnejšie ako aktívne spravované fondy
- **Jednoduchosť:** Kúpiš ako akciu na burze

**Pozor:** S investovaním je spojené riziko. Toto nie je osobné finančné poradenstvo, ale všeobecné vzdelávanie.`,
      sources: [
        {
          title: "Investovanie do ETF - Dubec Academy",
          page: 12,
          snippet: "ETF je skratka pre Exchange Traded Fund - fond obchodovaný na burze..."
        },
        {
          title: "Investovanie do ETF - Dubec Academy",
          page: 15,
          snippet: "Výhody ETF: diverzifikácia, nízke náklady, jednoduchosť..."
        }
      ],
      suggestions: [
        { label: "Ako začať investovať?", value: "Ako začať investovať do ETF?" },
        { label: "Aké sú riziká?", value: "Aké sú riziká pri ETF?" },
        { label: "Koľko to stojí?", value: "Koľko stojí investovanie do ETF?" }
      ]
    };
  }
  
  // Removed automatic age detection - user will use sliders instead
  
  // SCENARIO 3: "Neviem" - Question outside scope
  if (messageLower.includes("kúpiť") && (messageLower.includes("teraz") || messageLower.includes("konkrétne"))) {
    return {
      answer: `Na toto v e-booku nemám informácie, nechcem si vymýšľať.

E-book sa zameriava na všeobecné princípy ETF investovania a dlhodobú stratégiu, nie na konkrétne odporúčania kúpiť teraz alebo konkrétne ETF.

**Čo ti môžem povedať:**
- Ako si nastaviť dlhodobú ETF stratégiu
- Princípy diverzifikácie
- Ako funguje zložené úročenie
- Základy rizika a odmeny`,
      sources: [],
      limitationNote: "Na toto v e-booku nemám informácie, nechcem si vymýšľať.",
      suggestions: [
        { label: "Ako si nastaviť stratégiu?", value: "Ako si nastaviť dlhodobú ETF stratégiu?" },
        { label: "Čo je diverzifikácia?", value: "Čo je diverzifikácia?" }
      ]
    };
  }
  
  // SCENARIO 4: "Ako začať investovať?"
  if (messageLower.includes("ako začať") || messageLower.includes("začať investovať")) {
    return {
      answer: `Skvelá otázka! Podľa e-booku je začiatok jednoduchší, ako si myslíš.

**Krok 1: Urči si cieľ**
- Na čo chceš investovať? (dôchodok, dom, vzdelanie...)
- Aký je tvoj časový horizont?

**Krok 2: Začni malou sumou**
- Nemusíš začať s veľkou sumou
- Aj 50-100 € mesačne má zmysel
- Dôležitá je pravidelnosť

**Krok 3: Vyber si brokera**
- E-book odporúča vybrať si brokera s nízkymi poplatkami
- Porovnaj si podmienky

**Pamätaj:** S investovaním je spojené riziko. Toto nie je osobné finančné poradenstvo.`,
      sources: [
        {
          title: "Investovanie do ETF - Dubec Academy",
          page: 28,
          snippet: "Začiatok investovania - krok za krokom"
        },
        {
          title: "Investovanie do ETF - Dubec Academy",
          page: 32,
          snippet: "Výber brokera - čo hľadať"
        }
      ],
      suggestions: [
        { label: "Koľko investovať mesačne?", value: "Koľko by som mal investovať mesačne?" },
        { label: "Ktorého brokera vybrať?", value: "Ktorého brokera mám vybrať?" }
      ]
    };
  }
  
  // SCENARIO 5: "Výpočet scenára" - Dual slider calculator
  if (messageLower.includes("výpočet scenára") || messageLower.includes("vypocet scenara") || messageLower.includes("scenár")) {
    return {
      answer: `Výborne! Pomôžem ti vypočítať, koľko by si mohol zarobiť pri pravidelnej investícii do ETF.

**Ako to funguje:**
1. Vyber si svoj vek
2. Nastav, koľko môžeš mesačne investovať
3. Zvoľ investičný horizont (do dôchodku)
4. Uvidíš live výpočet výsledku pri 12% ročnom úročení

**Pozor:** Toto je ilustračný výpočet na základe predpokladov z e-booku. Skutočný výnos môže byť iný. Investovanie nesie riziko.`,
      sources: [{
        title: "Investovanie do ETF - Dubec Academy",
        page: 45,
        snippet: "Tabuľka: 200 € mesačne pri 11 % ročne - zložené úročenie"
      }],
      interactiveQuestion: {
        type: "slider-dual-calculator",
        question: "Nastav svoje parametre:",
        dualSliderParams: {
          ageMin: 18,
          ageMax: 65,
          ageDefault: 25,
          amountMin: 50,
          amountMax: 1000,
          amountDefault: 150,
          amountStep: 10,
          annualRate: 0.12, // 12% ročne
        },
      },
    };
  }
  
  // SCENARIO 6: Default response
  return {
    answer: `Ďakujem za otázku! Som tu, aby som ti pomohol pochopiť ETF investovanie na základe e-booku "Investovanie do ETF".

**Čo ti môžem pomôcť:**
- Vysvetliť, čo je ETF
- Ukázať, ako začať investovať
- Vypočítať ilustračné scenáre
- Vysvetliť princípy z e-booku

**Čo nemôžem:**
- Odporučiť konkrétne ETF (ak to nie je v e-booku)
- Povedať, kedy kúpiť alebo predať
- Poskytnúť daňové alebo právne rady

Opýtaj sa ma na čokoľvek o ETF investovaní!`,
    sources: [{
      title: "Investovanie do ETF - Dubec Academy",
      snippet: "Úvod do ETF investovania"
    }],
    suggestions: [
      { label: "Čo je to ETF?", value: "Čo je to ETF?" },
      { label: "Ako začať?", value: "Ako začať investovať?" },
      { label: "Výpočet scenára", value: "Výpočet scenára" }
    ]
  };
}

