import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Source, Suggestion } from "@/lib/mock-api";
import { BookOpen, Info, Sparkles } from "lucide-react";
import avatarUrl from "@assets/generated_images/minimalist_professional_avatar_for_a_financial_mentor_chatbot.png";

interface MessageBubbleProps {
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
  limitationNote?: string;
  suggestions?: Suggestion[];
  onSuggestionClick?: (value: string) => void;
}

export function MessageBubble({ 
  role, 
  content, 
  sources, 
  limitationNote, 
  suggestions,
  onSuggestionClick 
}: MessageBubbleProps) {
  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "flex w-full mb-4 group", // Notion spacing is tighter
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div className={cn("flex max-w-3xl w-full gap-4", isUser ? "flex-row-reverse" : "flex-row")}>
        {/* Avatar - Notion style square with rounded corners or simple icon */}
        <div className="shrink-0 pt-1">
          {isUser ? (
            <div className="w-6 h-6 rounded-sm bg-[#9B9A97] flex items-center justify-center text-[10px] font-bold text-white">
              TY
            </div>
          ) : (
            <div className="w-6 h-6 rounded-sm overflow-hidden bg-transparent">
               <img src={avatarUrl} alt="AI" className="w-full h-full object-cover" />
            </div>
          )}
        </div>

        {/* Content */}
        <div className={cn(
          "flex flex-col gap-1 min-w-0", // min-w-0 prevents overflow
          isUser ? "items-end" : "items-start"
        )}>
          <div className={cn(
            "text-[15px] leading-7 whitespace-pre-wrap font-sans text-foreground",
            isUser ? "bg-secondary/50 px-3 py-2 rounded-md" : ""
          )}>
            {isUser ? content : (
              <div className="markdown-content">
                {/* Simple rendering of bold text for now */}
                {content.split('\n').map((line, i) => (
                  <p key={i} className={line.startsWith('**') || line.startsWith('#') ? "font-semibold mb-2 mt-4 first:mt-0" : "mb-2 last:mb-0"}>
                    {line.replace(/\*\*/g, '')}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* Sources (Notion Callout Style) */}
          {!isUser && sources && sources.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {sources.map((source, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1.5 px-2 py-1 bg-transparent border border-border rounded hover:bg-secondary transition-colors cursor-pointer text-xs text-muted-foreground"
                  title={source.snippet}
                >
                  <BookOpen className="w-3 h-3 opacity-70" />
                  <span className="font-medium">{source.title}</span>
                  {source.page && <span className="opacity-50">p. {source.page}</span>}
                </div>
              ))}
            </div>
          )}

          {/* Suggestions (Interactive Chips) */}
          {!isUser && suggestions && suggestions.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3 animate-slide-up">
              {suggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => onSuggestionClick?.(suggestion.value)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-border rounded-full shadow-sm hover:bg-secondary hover:border-muted-foreground/30 transition-all text-sm text-foreground text-left"
                >
                  <Sparkles className="w-3.5 h-3.5 text-yellow-600/70" />
                  {suggestion.label}
                </button>
              ))}
            </div>
          )}

          {/* Limitation Note */}
          {!isUser && limitationNote && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded mt-1">
              <Info className="w-3.5 h-3.5" />
              <span>{limitationNote}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
