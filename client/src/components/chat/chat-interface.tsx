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
}

export function ChatInterface({ mode, intent, userLevel }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Ahoj, som Dubec ETF mentor. Pomôžem ti zorientovať sa vo svete ETF investovania podľa e-booku 'Investovanie do ETF'. Čo by ťa zaujímalo?",
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await sendMessage(userMsg, mode, intent, userLevel);
      setMessages(prev => [...prev, {
        role: "assistant",
        content: response.answer,
        sources: response.sources,
        limitationNote: response.limitationNote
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

  return (
    <div className="flex-1 flex flex-col h-[100dvh] bg-background/50 relative">
      {/* Header Mobile */}
      <div className="md:hidden p-4 border-b bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <h1 className="font-heading font-bold text-primary">Dubec ETF Mentor</h1>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide">
        <div className="max-w-3xl mx-auto">
           {messages.map((msg, i) => (
             <MessageBubble
               key={i}
               role={msg.role}
               content={msg.content}
               sources={msg.sources}
               limitationNote={msg.limitationNote}
             />
           ))}
           {isLoading && (
             <div className="flex justify-start mb-6 w-full">
                <div className="flex items-center gap-2 text-muted-foreground text-sm p-4">
                   <Loader2 className="w-4 h-4 animate-spin" />
                   <span>Mentor premýšľa...</span>
                </div>
             </div>
           )}
           <div ref={bottomRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 md:p-6 bg-white border-t border-border/50 sticky bottom-0 z-10">
        <div className="max-w-3xl mx-auto relative flex items-end gap-2 bg-secondary/30 p-2 rounded-2xl border border-border focus-within:ring-2 focus-within:ring-primary/10 transition-all">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Napíš svoju otázku o ETF..."
            className="min-h-[50px] max-h-[200px] border-0 shadow-none bg-transparent resize-none focus-visible:ring-0 py-3 text-base"
          />
          <Button
            size="icon"
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="rounded-xl w-10 h-10 mb-1 shrink-0 transition-all hover:scale-105 active:scale-95"
          >
            <SendHorizontal className="w-5 h-5" />
          </Button>
        </div>
        <div className="text-center mt-2">
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest opacity-60">
            AI odpovedá len na základe e-booku Dubec Academy
          </p>
        </div>
      </div>
    </div>
  );
}
