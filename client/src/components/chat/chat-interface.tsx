import { useState, useRef, useEffect } from "react";
import { SendHorizontal, Loader2, Plus } from "lucide-react";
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
}

export function ChatInterface({ mode, intent, userLevel }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Ahoj, som Dubec ETF mentor. \n\nPomôžem ti zorientovať sa vo svete ETF investovania podľa e-booku **'Investovanie do ETF'**. Čo by ťa zaujímalo?",
      suggestions: [
        { label: "Čo je to ETF?", value: "Čo je to ETF?" },
        { label: "Ako začať investovať?", value: "Ako začať investovať?" },
        { label: "Vysvetli mi riziko", value: "Aké sú riziká?" }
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
      const response = await sendMessage(msgToSend, mode, intent, userLevel);
      setMessages(prev => [...prev, {
        role: "assistant",
        content: response.answer,
        sources: response.sources,
        limitationNote: response.limitationNote,
        suggestions: response.suggestions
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
    <div className="flex-1 flex flex-col h-[100dvh] bg-background relative font-sans text-foreground">
      {/* Header Mobile */}
      <div className="md:hidden p-3 border-b border-border bg-background sticky top-0 z-10 flex items-center justify-center">
        <span className="font-medium text-sm">Dubec ETF Mentor</span>
      </div>

      {/* Messages Area - Notion-like: narrower, centered, clean */}
      <div className="flex-1 overflow-y-auto px-4 md:px-0 scrollbar-hide">
        <div className="max-w-[700px] mx-auto pt-12 pb-4">
           
           {/* Page Title Style */}
           <div className="mb-12 px-4 md:px-0">
             <div className="text-4xl md:text-5xl mb-6">
               {mode === 'course' ? '🎓' : '💬'}
             </div>
             <h1 className="text-3xl md:text-4xl font-bold mb-2 text-[#37352F]">
               Dubec ETF Mentor
             </h1>
             <div className="flex items-center gap-2 text-[#9B9A97] text-sm">
               <span>Úroveň: {getLevelLabel(userLevel)}</span>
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
               onSuggestionClick={handleSend}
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

      {/* Input Area - Floating Notion-like */}
      <div className="px-4 pb-6 bg-gradient-to-t from-background via-background to-transparent sticky bottom-0 z-10">
        <div className="max-w-[700px] mx-auto relative shadow-lg rounded-xl border border-[#E1E1E0] bg-white overflow-hidden group focus-within:ring-1 focus-within:ring-[#2383E2]/50 transition-all">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Opýtaj sa na čokoľvek o ETF..."
            className="min-h-[50px] max-h-[200px] border-0 shadow-none bg-transparent resize-none focus-visible:ring-0 py-3 px-4 text-[15px] placeholder:text-[#9B9A97]"
          />
          <div className="flex justify-between items-center px-2 pb-2 bg-white">
            <Button variant="ghost" size="icon" className="h-7 w-7 rounded hover:bg-[#EFEFEE] text-[#9B9A97]">
              <Plus className="w-4 h-4" />
            </Button>
            <Button
              size="icon"
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              className={`h-7 w-7 rounded transition-all ${
                input.trim() ? 'bg-[#2383E2] hover:bg-[#2383E2]/90 text-white' : 'bg-transparent text-[#9B9A97]'
              }`}
            >
              <SendHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="text-center mt-2">
          <p className="text-[11px] text-[#9B9A97]">
            AI odpovedá na základe e-booku Dubec Academy
          </p>
        </div>
      </div>
    </div>
  );
}
