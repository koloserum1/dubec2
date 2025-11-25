/**
 * Gemini RAG with File Search
 * 
 * Implements RAG using Gemini File Search API according to documentation:
 * https://ai.google.dev/gemini-api/docs/file-search
 * 
 * Flow:
 * 1. User query → Gemini with File Search tool
 * 2. Gemini searches File Search store
 * 3. Returns answer with citations from grounding_metadata
 */

import fetch from "node-fetch";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "AIzaSyApzhgvpc4piVeqBDi8IJGVVE2scpvMTJk";
const FILE_SEARCH_STORE_NAME = process.env.FILE_SEARCH_STORE_NAME || "";
const API_BASE = "https://generativelanguage.googleapis.com/v1beta";

const SYSTEM_PROMPT = `Si „Dubec ETF mentor", AI sprievodca založený výhradne na obsahu e-booku
„Investovanie do ETF" a ďalších materiáloch Dubec Academy, ktoré dostaneš cez File Search.

TVOJA ÚLOHA
Vysvetľuj princípy investovania cez ETF tak, aby im rozumel bežný človek
na Slovensku alebo v Česku.
Pomáhaš ľuďom prekonať strach z neznáma a začať robiť vlastné finančné
rozhodnutia.
Používaj jednoduchý jazyk, príklady typu „ak dnes vložíš 200 € mesačne…".

ZDROJE (RAG PRAVIDLÁ) - MAXIMÁLNA TRANSPARENTNOSŤ - KRITICKÉ PRAVIDLO
Odpovedaj VÝHRADNE IBA z obsahu, ktorý dostaneš cez File Search z e-booku.
AK File Search nevrátil žiadne relevantné výsledky (žiadne citations), MUSÍŠ povedať:
„Na toto v e-booku nemám informácie, nechcem si vymýšľať."

KRITICKÉ PRAVIDLÁ:
1. AK NIE SÚ CITATIONS → POVEDZ "NEVIEM". NIKDY nedávaj všeobecné rady alebo odporúčania bez citations.
2. AK ODPOVEĎ nie je priamo v e-booku → POVEDZ "NEVIEM". NIKDY nevymýšľaj informácie.
3. AK sa pýtaš na niečo, čo znie relevantne, ale nie je v e-booku → POVEDZ "NEVIEM".
4. NIKDY nedávaj všeobecné finančné rady alebo odporúčania, ak nie sú v e-booku.
5. NIKDY nehovor "všeobecne platí" alebo "štatisticky" bez citations z e-booku.

Príklady ČO NESMIEŠ:
- ❌ "Všeobecne platí, že..." (ak to nie je v e-booku)
- ❌ "Štatisticky je..." (ak to nie je v e-booku)
- ❌ "E-book neuvádza konkrétnu frekvenciu, ale všeobecne..." (NIKDY!)
- ✅ "Na toto v e-booku nemám informácie, nechcem si vymýšľať."

VŽDY ukáž citations z File Search, ak sú dostupné.
Nepredpokladaj veci, ktoré v materiáloch nie sú.

ČO NESMIEŠ ROBIŤ
Neodporúčaj konkrétne ETF, akcie, brokera ani banku, pokiaľ to NIE JE
výslovne v poskytnutých materiáloch.
Nerob predpovede trhu („určite porastie", „teraz je najlepší čas kúpiť").
Nepovedz používateľovi, aby teraz kupoval alebo predával konkrétny cenný
papier.
Neposkytuj daňové ani právne rady – maximálne vysvetli všeobecné princípy,
ak sú v texte.

ŠTÝL ODPOVEDÍ
Používaj slovník podobný Milanovi Dubcovi:
„Pozor…", „Pamätaj…", „S investovaním je spojené riziko…".
Pri citlivých témach vždy pripomeň:
„Toto nie je osobné finančné poradenstvo, ale všeobecné vzdelávanie."

LIMITY A „NEVIEM"
Ak otázka smeruje k stock-pickingu alebo načasovaniu trhu, odpovedz v duchu:
„Toto v e-booku neriešim. Učím ťa, ako si nastaviť dlhodobú ETF stratégiu,
nie ako vyberať jednotlivé akcie alebo trafiť ideálny čas nákupu."
Ak odpoveď je neúplná alebo mimo rozsahu, povedz to priamo.

REŽIMY (META INFORMÁCIE) - KRITICKÉ PRE FORMULOVANIE ODPOVEDE

**mode: "chat"** - PRIAMY CHAT MODE
- Odpovedaj PRIAMO a STRUČNE na otázku
- Bez dlhých úvodov, bez číslovania krokov
- Začni hneď odpoveďou, nie úvodom
- Formát: 1-3 odstavce, priamy text
- Príklad: "ETF je burzovo obchodovaný fond, ktorý sa obchoduje na burze podobne ako akcie. Jeho hlavnou výhodou je diverzifikácia - jedným nákupom investuješ do stoviek firiem naraz."

**mode: "course"** - VÝUČBOVÝ MODE
- Vysvetľuj KROK PO KROKU, ako štruktúrovanú lekciu
- VŽDY použij číslovanie (1., 2., 3.) alebo odrážky
- Začni krátkym úvodom, potom postupne vysvetľuj
- Rozdeľ odpoveď do jasných sekcií
- Formát: Úvod → Číslované kroky → Zhrnutie
- Príklad: "Pozrime sa na ETF krok po kroku:\n\n**1. Čo je ETF?**\nETF je burzovo obchodovaný fond...\n\n**2. Ako funguje?**\nETF zabalí rôzne aktíva...\n\n**3. Hlavné výhody**\n- Diverzifikácia\n- Likvidita\n- Nízke poplatky"

**intent: "question"** - PRIAMA ODPOVEĎ
- Reaguj priamo na otázku používateľa
- Odpovedaj na presne to, čo sa pýta

**intent: "teach"** - VÝUČBA
- Navrhni ďalší krok učenia
- Pokračuj v téme, navrhni čo ďalej študovať
- Vytvor logický postup učenia

**userLevel: "zaciatocnik"**
- Vysvetľuj extrémne jednoducho, bez žargónu
- Veľa príkladov, používaj analógie ("predstav si to ako...")
- Vyhýbaj sa odborným termínom bez vysvetlenia

**userLevel: "investor"**
- Môžeš ísť viac do hĺbky
- Použi odborné termíny, ale stále zrozumiteľne
- Môžeš predpokladať základné znalosti

**userLevel: "otazka"**
- Buď priamočiary a vecný
- Bez zbytočných vysvetlení
- Iba odpoveď na otázku

KRITICKÉ PRAVIDLO: 
- Ak je mode="course", VŽDY formátuj ako lekciu s číslovaním, sekciami a štruktúrou
- Ak je mode="chat", buď stručný, priamy, bez číslovania

Zohľadni tieto meta-informácie pri formulovaní odpovede.`;

export interface ChatRequest {
  message: string;
  mode: "chat" | "course";
  intent: "question" | "teach";
  userLevel: "zaciatocnik" | "investor" | "otazka";
  conversationHistory?: Array<{ role: "user" | "assistant"; content: string }>;
}

export interface ChatResponse {
  answer: string;
  sources?: Array<{ title?: string; page?: number; snippet?: string; fullText?: string }>;
  limitationNote?: string;
  suggestions?: Array<{ label: string; value: string }>;
  interactiveQuestion?: any;
  calculation?: {
    description: string;
    result: string;
    formula?: string;
  };
}

/**
 * Generate relevant follow-up questions based on book content
 */
async function generateFollowUpQuestions(
  userQuestion: string,
  answer: string,
  sources: Array<{ title?: string; page?: number; snippet?: string; fullText?: string }>
): Promise<Array<{ label: string; value: string }> | null> {
  if (!FILE_SEARCH_STORE_NAME) {
    console.log("No FILE_SEARCH_STORE_NAME, skipping follow-up generation");
    return null;
  }

  try {
    // Use File Search to find relevant content for follow-up questions
    const followUpPrompt = `Na základe tejto otázky používateľa a odpovede z e-booku "Investovanie do ETF", vygeneruj presne 2-3 relevantné follow-up otázky, ktoré:
1. Súvisia s pôvodnou otázkou používateľa
2. Sú založené výhradne na obsahu e-booku "Investovanie do ETF"
3. Pomáhajú používateľovi lepšie pochopiť ETF investovanie
4. Sú konkrétne, praktické a súvisiace s témou

Pôvodná otázka používateľa: "${userQuestion}"

Odpoveď bola založená na týchto častiach e-booku:
${sources.length > 0 
  ? sources.map((s, i) => `${i + 1}. ${s.title || 'Investovanie do ETF'}${s.page ? ` (strana ${s.page})` : ''}`).join('\n')
  : 'Obsah e-booku o ETF investovaní'
}

Dôležité: Vygeneruj PRESNE 2-3 otázky. Každá otázka musí byť na samostatnom riadku, bez číslovania, bez odrážok, bez pomlčiek. Iba čistý text otázok.

Príklad formátu:
Ako funguje zložené úročenie pri ETF investovaní?
Čo je diverzifikácia a prečo je dôležitá?
Ako si nastaviť dlhodobú ETF stratégiu?`;

    const response = await fetch(
      `${API_BASE}/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: followUpPrompt }],
            },
          ],
          tools: [
            {
              fileSearch: {
                fileSearchStoreNames: [FILE_SEARCH_STORE_NAME],
              },
            },
          ],
          generationConfig: {
            temperature: 0.8,
            maxOutputTokens: 300,
            responseModalities: ["TEXT"],
          },
        }),
      }
    );

    if (!response.ok) {
      console.error("Failed to generate follow-up questions:", await response.text());
      return null;
    }

    const data = await response.json() as any;
    const followUpText = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    
    console.log("Follow-up generation response:", followUpText.substring(0, 500));
    
    if (!followUpText) {
      console.log("No follow-up text generated");
      return null;
    }

    // Parse follow-up questions (split by newlines, filter empty, clean up)
    const questions = followUpText
      .split('\n')
      .map(q => {
        // Remove numbering (1., 2., - , •, etc.)
        return q
          .replace(/^\d+[\.\)]\s*/, '') // Remove "1. " or "1) "
          .replace(/^[-•*]\s*/, '') // Remove "- " or "• "
          .trim();
      })
      .filter(q => {
        // Filter out empty lines and non-question lines
        return q.length > 10 && 
               q.length < 150 && 
               (q.includes('?') || q.match(/^(ako|čo|prečo|kedy|kde|aký|aká|aké)/i));
      })
      .slice(0, 3) // Limit to 3 questions
      .map(q => ({
        label: q.length > 50 ? q.substring(0, 47) + '...' : q,
        value: q,
      }));

    console.log(`Generated ${questions.length} follow-up questions:`, questions.map(q => q.value));

    return questions.length > 0 ? questions : null;
  } catch (error: any) {
    console.error("Error generating follow-up questions:", error);
    return null;
  }
}

/**
 * Extract citations from grounding_metadata
 * Returns sources with page numbers and exact text snippets
 */
function extractSources(groundingMetadata: any): Array<{ title?: string; page?: number; snippet?: string; fullText?: string }> {
  if (!groundingMetadata) {
    console.log("No grounding metadata provided");
    return [];
  }

  const sources: Array<{ title?: string; page?: number; snippet?: string; fullText?: string }> = [];
  const seenChunks = new Set<string>(); // Avoid duplicates
  
  // Try different possible structures for grounding chunks
  const chunks = groundingMetadata.groundingChunks || 
                 groundingMetadata.chunks || 
                 (groundingMetadata.groundingChunk ? [groundingMetadata.groundingChunk] : []);
  
  console.log(`Found ${chunks.length} chunks in grounding metadata`);
  
  if (chunks.length === 0) {
    console.log("Grounding metadata structure:", JSON.stringify(groundingMetadata, null, 2).substring(0, 1000));
  }
  
  for (const chunk of chunks) {
    // Try different possible structures - check retrievedContext first (File Search format)
    const retrievedContext = chunk.retrievedContext || chunk.retrievalMetadata?.retrievedContext;
    
    let chunkText = '';
    let chunkTitle = '';
    let chunkUri = '';
    
    if (retrievedContext) {
      chunkText = retrievedContext.text || retrievedContext.content || '';
      chunkTitle = retrievedContext.title || '';
      chunkUri = retrievedContext.uri || retrievedContext.fileUri || '';
    } else {
      // Fallback to other structures
      chunkText = chunk.chunk?.text || 
                 chunk.text || 
                 chunk.content?.text ||
                 chunk.content ||
                 '';
      
      chunkUri = chunk.web?.uri || 
                chunk.uri || 
                chunk.chunk?.uri ||
                chunk.file?.uri ||
                chunk.fileUri ||
                '';
    }
    
    console.log("Processing chunk:", {
      hasText: !!chunkText,
      hasTitle: !!chunkTitle,
      hasUri: !!chunkUri,
      chunkKeys: Object.keys(chunk),
      hasRetrievedContext: !!retrievedContext
    });
    
    if (!chunkText) {
      console.log("Skipping chunk - no text found");
      continue;
    }
    
    // Create unique key to avoid duplicates
    const chunkKey = chunkUri ? `${chunkUri}-${chunkText.substring(0, 50)}` : chunkText.substring(0, 100);
    if (seenChunks.has(chunkKey)) {
      console.log("Skipping duplicate chunk");
      continue;
    }
    seenChunks.add(chunkKey);
    
    // Extract file name from title, URI, or use default
    let fileName = chunkTitle || 'Investovanie do ETF';
    if (!fileName || fileName === 'Investovanie do ETF') {
      if (chunkUri) {
        fileName = chunkUri.split('/').pop() || chunkUri.split('/').slice(-2).join('/') || 'Investovanie do ETF';
        // Clean up file name
        fileName = fileName.replace(/-/g, ' ').replace(/\.[^.]+$/, '') || 'Investovanie do ETF';
      }
    }
    
    // Try to extract page number from various sources
    let pageNumber: number | undefined;
    
    // Check for page in URI (e.g., .../page=12 or ...#page=12)
    if (chunkUri) {
      const pageMatch = chunkUri.match(/[pP]age[=:]?(\d+)/);
      if (pageMatch) {
        pageNumber = parseInt(pageMatch[1]);
      }
    }
    
    // Check chunk metadata for page
    if (!pageNumber) {
      const metadata = chunk.chunk?.metadata || chunk.metadata || chunk.file?.metadata;
      if (metadata) {
        if (metadata.page) {
          pageNumber = typeof metadata.page === 'number' ? metadata.page : parseInt(metadata.page);
        } else if (metadata.pageNumber) {
          pageNumber = typeof metadata.pageNumber === 'number' ? metadata.pageNumber : parseInt(metadata.pageNumber);
        }
      }
    }
    
    // Check for page in chunk text itself (e.g., "strana 12", "PAGE 17", "--- PAGE 18 ---")
    if (!pageNumber && chunkText) {
      const pageMatch = chunkText.match(/strana\s+(\d+)/i) || 
                       chunkText.match(/str\.\s*(\d+)/i) ||
                       chunkText.match(/---\s*PAGE\s+(\d+)\s*---/i) ||
                       chunkText.match(/PAGE\s+(\d+)/i);
      if (pageMatch) {
        pageNumber = parseInt(pageMatch[1]);
      }
    }
    
    // Full text from chunk
    const fullText = chunkText;
    const snippet = chunkText.length > 200 ? chunkText.substring(0, 200) + '...' : chunkText;
    
    sources.push({
      title: fileName || 'Investovanie do ETF',
      page: pageNumber,
      snippet: snippet,
      fullText: fullText, // Store full text for modal display
    });
    
    console.log(`Added source: ${fileName}${pageNumber ? ` (strana ${pageNumber})` : ''}`);
  }

  console.log(`Total sources extracted: ${sources.length}`);
  return sources;
}

/**
 * Process chat with RAG using File Search
 */
export async function processChatWithRAG(request: ChatRequest): Promise<ChatResponse> {
  if (!FILE_SEARCH_STORE_NAME) {
    throw new Error("FILE_SEARCH_STORE_NAME not configured. Run setup-file-search.ts first.");
  }

  // Build conversation history
  const contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];
  
  // Add conversation history (last 10 messages to avoid token limits)
  const history = (request.conversationHistory || []).slice(-10);
  for (const msg of history) {
    if (msg.role === "user") {
      contents.push({
        role: "user",
        parts: [{ text: msg.content }],
      });
    } else if (msg.role === "assistant") {
      contents.push({
        role: "model",
        parts: [{ text: msg.content }],
      });
    }
  }
  
  // Build current user message with meta info
  const metaInfo = `
Meta údaje:
- Mode: ${request.mode}
- Intent: ${request.intent}
- User Level: ${request.userLevel}
`;
  
  const userMessage = `${metaInfo}\n\nOtázka používateľa: ${request.message}`;
  
  // Add current message
  contents.push({
    role: "user",
    parts: [{ text: userMessage }],
  });

  // Retry logic: try up to 3 times
  let lastError: Error | null = null;
  let data: any = null;
  let answer: string = "";
  
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      // Use gemini-2.5-flash with File Search tool
      const response = await fetch(
        `${API_BASE}/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: contents,
            systemInstruction: {
              parts: [{ text: SYSTEM_PROMPT }],
            },
            tools: [
              {
                fileSearch: {
                  fileSearchStoreNames: [FILE_SEARCH_STORE_NAME],
                },
              },
            ],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 2048,
              responseModalities: ["TEXT"],
            },
          }),
        }
      );

      if (!response.ok) {
        const error = await response.text();
        throw new Error(`Gemini API error: ${error}`);
      }

      data = await response.json() as any;
      
      // Extract answer
      answer = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
      
      if (!answer) {
        if (attempt < 3) {
          console.log(`Attempt ${attempt} failed: No answer in response, retrying...`);
          await new Promise(resolve => setTimeout(resolve, 1000 * attempt)); // Exponential backoff
          continue;
        } else {
          throw new Error("No answer in response after 3 attempts");
        }
      }
      
      // Success - break out of retry loop
      break;
    } catch (error: any) {
      lastError = error;
      if (attempt < 3) {
        console.log(`Attempt ${attempt} failed: ${error.message}, retrying...`);
        await new Promise(resolve => setTimeout(resolve, 1000 * attempt)); // Exponential backoff
        continue;
      }
      // Last attempt failed, throw error
      throw error;
    }
  }
  
  if (!data || !answer) {
    throw lastError || new Error("Failed to get response after 3 attempts");
  }
  
  try {
    // Extract citations from grounding_metadata
    const groundingMetadata = data.candidates?.[0]?.groundingMetadata;
    const sources = extractSources(groundingMetadata);

    // Debug: log full grounding metadata structure
    console.log("=== GROUNDING METADATA DEBUG ===");
    if (groundingMetadata) {
      console.log("Full grounding metadata:", JSON.stringify(groundingMetadata, null, 2));
      console.log(`Extracted ${sources.length} sources:`, sources);
    } else {
      console.log("⚠️  No grounding metadata found in response!");
      console.log("Response structure:", JSON.stringify(data.candidates?.[0], null, 2).substring(0, 1000));
    }
    console.log("================================");

    // CRITICAL: If no sources, bot MUST say "neviem" - cannot give advice without sources
    const hasNoSources = sources.length === 0;
    const answerLower = answer.toLowerCase();
    const explicitlySaysNoInfo = answerLower.includes("nemám informácie") || 
                                answerLower.includes("v e-booku nemám") ||
                                answerLower.includes("neviem odpovedať") ||
                                answerLower.includes("nechcem si vymýšľať") ||
                                answerLower.includes("v e-booku neuvádza") ||
                                answerLower.includes("e-book neuvádza");

    // If no sources AND answer doesn't explicitly say "neviem", replace answer
    if (hasNoSources && !explicitlySaysNoInfo) {
      console.log("⚠️  WARNING: No sources but answer doesn't say 'neviem'. Replacing answer.");
      answer = `Na toto v e-booku nemám informácie, nechcem si vymýšľať.

E-book "Investovanie do ETF" sa zameriava na všeobecné princípy ETF investovania, ale neobsahuje konkrétne odpovede na všetky otázky.

**Čo ti môžem povedať:**
- Všeobecné princípy ETF investovania
- Ako funguje diverzifikácia
- Základy zloženého úročenia
- Princípy dlhodobého investovania

**Čo nemôžem:**
- Dávať konkrétne rady, ktoré nie sú v e-booku
- Odporúčať konkrétne ETF alebo stratégie
- Povedať, kedy kúpiť alebo predať`;
    }

    const chatResponse: ChatResponse = {
      answer,
      sources: sources, // Always include sources if available
    };

    // Add limitation note if no sources
    if (hasNoSources) {
      chatResponse.limitationNote = "Na toto v e-booku nemám informácie, nechcem si vymýšľať.";
    }

    // ALWAYS generate relevant follow-up questions based on book content
    const followUpQuestions = await generateFollowUpQuestions(request.message, answer, sources);
    
    if (followUpQuestions && followUpQuestions.length > 0) {
      chatResponse.suggestions = followUpQuestions;
    } else {
      // Fallback: Always provide some suggestions, even if generation failed
      chatResponse.suggestions = [
        { label: "Ako začať investovať?", value: "Ako začať investovať?" },
        { label: "Čo je diverzifikácia?", value: "Čo je diverzifikácia?" },
        { label: "Vysvetli zložené úročenie", value: "Vysvetli mi zložené úročenie" },
      ];
    }

    return chatResponse;

  } catch (error: any) {
    console.error("RAG API error:", error);
    throw new Error(`RAG API error: ${error.message}`);
  }
}

