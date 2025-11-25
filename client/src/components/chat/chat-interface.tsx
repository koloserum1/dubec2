import { useState, useRef, useEffect } from "react";
import { SendHorizontal, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MessageBubble } from "./message-bubble";
import { sendMessage, ChatMode, ChatIntent, UserLevel, ChatResponse } from "@/lib/mock-api";

interface ChatInterfaceProps {
  mode: ChatMode;
  intent: ChatIntent;
  userLevel: UserLevel;
}

interface Message {
  role: "user" | "assistant";
  content: string;
  sources?: ChatResponse["sources"];
  limitationNote?: string;
  suggestions?: ChatResponse["suggestions"];
  interactiveQuestion?: ChatResponse["interactiveQuestion"];
  calculation?: ChatResponse["calculation"];
}

export function ChatInterface({ mode, intent, userLevel }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Ahoj! 👋 Som Dubec ETF mentor.\n\nPomôžem ti zorientovať sa vo svete ETF investovania podľa e-booku **'Investovanie do ETF'**.\n\n**Čo ti môžem pomôcť:**\n• Vysvetliť, čo je ETF\n• Ukázať, ako začať investovať\n• Vypočítať ilustračné scenáre\n• Vždy ukážem, z ktorej časti e-booku čerpám\n\n**Čo nemôžem:**\n• Povedať, kedy kúpiť alebo predať\n• Ak niečo neviem, povedám to priamo\n\nČo by ťa zaujímalo?",
      sources: undefined, // No sources in intro message
      suggestions: [
        { label: "Čo je to ETF?", value: "Čo je to ETF?" },
        { label: "Ako začať investovať?", value: "Ako začať investovať?" },
        { label: "Čo je diverzifikácia?", value: "Čo je diverzifikácia?" }
      ]
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (text: string = input) => {
    const msgToSend = text.trim();
    if (!msgToSend || isLoading) return;

    setInput("");
    setMessages(prev => [...prev, { role: "user", content: msgToSend }]);
    setIsLoading(true);

    try {
      // Build conversation history (exclude intro message)
      const conversationHistory = messages
        .filter(msg => msg.content !== "Ahoj! 👋 Som Dubec ETF mentor.\n\nPomôžem ti zorientovať sa vo svete ETF investovania podľa e-booku **'Investovanie do ETF'**.\n\n**Čo ti môžem pomôcť:**\n• Vysvetliť, čo je ETF\n• Ukázať, ako začať investovať\n• Vypočítať ilustračné scenáre\n• Vždy ukážem, z ktorej časti e-booku čerpám\n\n**Čo nemôžem:**\n• Povedať, kedy kúpiť alebo predať\n• Ak niečo neviem, povedám to priamo\n\nČo by ťa zaujímalo?")
        .map(msg => ({
          role: msg.role,
          content: msg.content,
        }));
      
      const response = await sendMessage(msgToSend, mode, intent, userLevel, conversationHistory);
      setMessages(prev => [...prev, {
        role: "assistant",
        content: response.answer,
        sources: response.sources,
        limitationNote: response.limitationNote,
        suggestions: response.suggestions,
        interactiveQuestion: response.interactiveQuestion,
        calculation: response.calculation
      }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "Prepáč, niečo sa pokazilo. Skús to prosím znova.",
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInteractiveSubmit = async (value: string | number) => {
    const question = messages[messages.length - 1]?.interactiveQuestion;
    if (!question) return;

    let message = "";
    if (question.type === "slider" || question.type === "number") {
      message = `${question.question}: ${value}`;
    } else {
      message = `${question.question}: ${value}`;
    }

    // Add user response to chat
    setMessages(prev => [...prev, { role: "user", content: message }]);
    setIsLoading(true);

    try {
      // Build conversation history (exclude intro message)
      const conversationHistory = messages
        .filter(msg => msg.content !== "Ahoj! 👋 Som Dubec ETF mentor.\n\nPomôžem ti zorientovať sa vo svete ETF investovania podľa e-booku **'Investovanie do ETF'**.\n\n**Čo ti môžem pomôcť:**\n• Vysvetliť, čo je ETF\n• Ukázať, ako začať investovať\n• Vypočítať ilustračné scenáre\n• Vždy ukážem, z ktorej časti e-booku čerpám\n\n**Čo nemôžem:**\n• Povedať, kedy kúpiť alebo predať\n• Ak niečo neviem, povedám to priamo\n\nČo by ťa zaujímalo?")
        .map(msg => ({
          role: msg.role,
          content: msg.content,
        }));
      
      const response = await sendMessage(message, mode, intent, userLevel, conversationHistory);
      setMessages(prev => [...prev, {
        role: "assistant",
        content: response.answer,
        sources: response.sources,
        limitationNote: response.limitationNote,
        suggestions: response.suggestions,
        interactiveQuestion: response.interactiveQuestion,
        calculation: response.calculation
      }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "Prepáč, niečo sa pokazilo. Skús to prosím znova.",
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const getLevelLabel = (level: UserLevel) => {
    switch (level) {
        case "zaciatocnik": return "Začiatočník";
        case "investor": return "Investor";
        case "otazka": return "Len otázka";
        default: return level;
    }
  };

  return (
    <div className="flex-1 flex flex-col h-[100dvh] bg-gradient-to-br from-[#F5F5F5] via-white to-[#FAFAFA] relative">
      {/* Header Mobile - Red gradient */}
      <div className="md:hidden p-4 bg-gradient-to-r from-[#230307] to-[#3D0A0F] sticky top-0 z-10 flex items-center justify-center shadow-lg">
        <div className="flex items-center gap-3">
          <img 
            src="/avatar.png" 
            alt="Dubec ETF Mentor" 
            className="w-8 h-8 rounded-full object-cover ring-2 ring-white/30"
          />
          <span className="font-bold text-white text-base">Dubec ETF Mentor</span>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 md:px-6 scrollbar-hide">
        <div className="max-w-[700px] mx-auto pt-8 md:pt-12 pb-4">
           
           {/* Page Title Style - Book inspired */}
           <div className="mb-10 md:mb-12 px-2 md:px-0 flex flex-col items-center text-center">
             <div className="w-32 h-32 md:w-40 md:h-40 mb-6 flex items-center justify-center relative">
               <div className="absolute inset-0 bg-gradient-to-br from-[#230307] to-[#3D0A0F] rounded-full blur-xl opacity-30"></div>
               <img 
                 src="/avatar.png" 
                 alt="Dubec ETF Mentor" 
                 className="w-full h-full rounded-full object-cover shadow-2xl ring-4 ring-white relative z-10"
               />
             </div>
             <h1 className="text-3xl md:text-4xl font-bold mb-3 text-[#1a1a1a]" style={{ fontFamily: 'serif' }}>
               Dubec ETF Mentor
             </h1>
             <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-[#230307]/10 to-[#3D0A0F]/10 rounded-full border border-[#230307]/20">
               <span className="text-[#230307] text-sm font-semibold">Úroveň: {getLevelLabel(userLevel)}</span>
             </div>
           </div>

           {messages.map((msg, i) => (
             <MessageBubble
               key={i}
               role={msg.role}
               content={msg.content}
               sources={msg.sources}
               limitationNote={msg.limitationNote}
               suggestions={msg.suggestions}
               interactiveQuestion={msg.interactiveQuestion}
               calculation={msg.calculation}
               onSuggestionClick={handleSend}
               onInteractiveSubmit={handleInteractiveSubmit}
             />
           ))}
           
           {isLoading && (
             <div className="flex justify-start mb-6 w-full px-4 md:px-0">
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                   <Loader2 className="w-4 h-4 animate-spin" />
                   <span>Píšem...</span>
                </div>
             </div>
           )}
           <div ref={bottomRef} className="h-32" /> {/* Extra space at bottom */}
        </div>
      </div>

      {/* Input Area - Red gradient inspired */}
      <div className="px-4 pb-6 bg-gradient-to-t from-white via-white to-transparent sticky bottom-0 z-10">
        <div className="max-w-[700px] mx-auto relative shadow-xl rounded-2xl border-2 border-[#230307]/20 bg-white overflow-hidden group focus-within:ring-2 focus-within:ring-[#230307]/30 focus-within:border-[#230307]/40 transition-all">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Opýtaj sa na čokoľvek o ETF..."
            className="min-h-[56px] max-h-[200px] border-0 shadow-none bg-transparent resize-none focus-visible:ring-0 py-4 px-5 text-[15px] placeholder:text-[#999]"
          />
          <div className="flex justify-end items-center px-3 pb-3 bg-white">
            <Button
              size="icon"
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              className={`h-9 w-9 rounded-lg transition-all shadow-md ${
                input.trim() 
                  ? 'bg-gradient-to-r from-[#230307] to-[#3D0A0F] hover:from-[#1A0205] hover:to-[#2D0508] text-white' 
                  : 'bg-gray-200 text-gray-400'
              }`}
            >
              <SendHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="text-center mt-3">
          <p className="text-[11px] text-[#230307]/70 font-medium">
            AI odpovedá na základe e-booku Dubec Academy
          </p>
        </div>
      </div>
    </div>
  );
}
