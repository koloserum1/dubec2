import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Source } from "@/lib/mock-api";
import { BookOpen, Info } from "lucide-react";
import avatarUrl from "@assets/generated_images/minimalist_professional_avatar_for_a_financial_mentor_chatbot.png";

interface MessageBubbleProps {
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
  limitationNote?: string;
}

export function MessageBubble({ role, content, sources, limitationNote }: MessageBubbleProps) {
  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex w-full mb-6",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div className={cn("flex max-w-[85%] md:max-w-[75%] gap-3", isUser ? "flex-row-reverse" : "flex-row")}>
        {/* Avatar */}
        <div className="shrink-0">
          {isUser ? (
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary">
              TY
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full overflow-hidden bg-white border border-border shadow-sm">
               <img src={avatarUrl} alt="AI Mentor" className="w-full h-full object-cover p-1" />
            </div>
          )}
        </div>

        {/* Content */}
        <div className={cn(
          "flex flex-col gap-2",
          isUser ? "items-end" : "items-start"
        )}>
          <div
            className={cn(
              "p-4 rounded-2xl text-sm leading-relaxed shadow-sm whitespace-pre-wrap",
              isUser
                ? "bg-primary text-primary-foreground rounded-tr-sm"
                : "bg-white border border-border text-foreground rounded-tl-sm"
            )}
          >
            {content}
          </div>

          {/* Sources (Only for Assistant) */}
          {!isUser && sources && sources.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-1">
              {sources.map((source, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1.5 px-2.5 py-1 bg-secondary/50 border border-border/50 rounded-md text-xs text-muted-foreground hover:bg-secondary hover:text-primary transition-colors cursor-help"
                  title={source.snippet}
                >
                  <BookOpen className="w-3 h-3" />
                  <span>{source.title} {source.page && `(s. ${source.page})`}</span>
                </div>
              ))}
            </div>
          )}

          {/* Limitation Note */}
          {!isUser && limitationNote && (
            <div className="flex items-start gap-2 text-xs text-muted-foreground bg-muted/30 p-2 rounded-md mt-1">
              <Info className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              <span>{limitationNote}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
