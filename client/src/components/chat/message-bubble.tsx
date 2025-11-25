import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Source, Suggestion } from "@/lib/mock-api";
import { BookOpen, Info, Sparkles, Calculator, X } from "lucide-react";
import { InteractiveQuestion, InteractiveQuestionProps } from "./interactive-question";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Markdown } from "@/lib/markdown";

interface MessageBubbleProps {
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
  limitationNote?: string;
  suggestions?: Suggestion[];
  interactiveQuestion?: InteractiveQuestionProps["question"];
  calculation?: {
    description: string;
    result: string;
    formula?: string;
  };
  onSuggestionClick?: (value: string) => void;
  onInteractiveSubmit?: (value: string | number) => void;
}

export function MessageBubble({ 
  role, 
  content, 
  sources, 
  limitationNote, 
  suggestions,
  interactiveQuestion,
  calculation,
  onSuggestionClick,
  onInteractiveSubmit
}: MessageBubbleProps) {
  const isUser = role === "user";
  const [selectedSource, setSelectedSource] = useState<Source | null>(null);
  const [showSources, setShowSources] = useState(false);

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
      <div className={cn("flex max-w-[85%] md:max-w-3xl w-full gap-3", isUser ? "flex-row-reverse ml-auto" : "flex-row")}>
        {/* Avatar */}
        <div className="shrink-0 pt-1">
          {isUser ? (
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#230307] to-[#3D0A0F] flex items-center justify-center text-xs font-bold text-white shadow-md">
              TY
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-[#230307]/20 shadow-md">
               <img src="/avatar.png" alt="AI" className="w-full h-full object-cover" />
            </div>
          )}
        </div>

        {/* Content */}
        <div className={cn(
          "flex flex-col gap-2 min-w-0 flex-1",
          isUser ? "items-end" : "items-start"
        )}>
          <div className={cn(
            "text-[15px] leading-relaxed whitespace-pre-wrap rounded-2xl px-4 py-3 shadow-sm",
            isUser 
              ? "bg-gradient-to-r from-[#230307] to-[#3D0A0F] text-white" 
              : "bg-white border border-[#E5E5E5] text-[#1a1a1a]"
          )}>
            {isUser ? (
              <span className="text-white">{content}</span>
            ) : (
              <Markdown content={content} className="text-[#1a1a1a]" />
            )}
          </div>

          {/* Sources - Collapsible (but not for intro message) */}
          {!isUser && sources && sources.length > 0 && content !== "Ahoj! 👋 Som Dubec ETF mentor.\n\nPomôžem ti zorientovať sa vo svete ETF investovania podľa e-booku **'Investovanie do ETF'**.\n\n**Čo ti môžem pomôcť:**\n• Vysvetliť, čo je ETF\n• Ukázať, ako začať investovať\n• Vypočítať ilustračné scenáre\n• Vždy ukážem, z ktorej časti e-booku čerpám\n\n**Čo nemôžem:**\n• Povedať, kedy kúpiť alebo predať\n• Ak niečo neviem, povedám to priamo\n\nČo by ťa zaujímalo?" && (
            <div className="mt-2">
              {!showSources ? (
                <button
                  onClick={() => setShowSources(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#230307]/10 to-[#3D0A0F]/10 border border-[#230307]/20 rounded-lg hover:from-[#230307]/20 hover:to-[#3D0A0F]/20 hover:border-[#230307]/40 transition-all cursor-pointer text-sm active:scale-95"
                >
                  <BookOpen className="w-4 h-4 text-[#230307]" />
                  <span className="font-semibold text-[#230307]">
                    Zobraziť presné citované zdroje ({sources.length})
                  </span>
                </button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2"
                >
                  <button
                    onClick={() => setShowSources(false)}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#230307]/10 to-[#3D0A0F]/10 border border-[#230307]/20 rounded-lg hover:from-[#230307]/20 hover:to-[#3D0A0F]/20 hover:border-[#230307]/40 transition-all cursor-pointer text-sm active:scale-95 mb-2"
                  >
                    <BookOpen className="w-4 h-4 text-[#230307]" />
                    <span className="font-semibold text-[#230307]">
                      Skryť citované zdroje ({sources.length})
                    </span>
                  </button>
                  <div className="flex flex-wrap gap-2">
                    {sources.map((source, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedSource(source)}
                        className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-[#230307]/10 to-[#3D0A0F]/10 border border-[#230307]/20 rounded-lg hover:from-[#230307]/20 hover:to-[#3D0A0F]/20 hover:border-[#230307]/40 transition-all cursor-pointer text-xs active:scale-95"
                        title={source.snippet || "Klikni pre zobrazenie citácie"}
                      >
                        <BookOpen className="w-3.5 h-3.5 text-[#230307]" />
                        <span className="font-semibold text-[#230307]">{source.title || "Investovanie do ETF"}</span>
                        {source.page && <span className="text-[#230307]/70">• strana {source.page}</span>}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {/* Limitation Note - Only show if NO sources */}
          {!isUser && limitationNote && (!sources || sources.length === 0) && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2 px-3 py-2 bg-[#230307]/5 border border-[#230307]/20 rounded-lg mt-2"
            >
              <Info className="w-4 h-4 text-[#230307] mt-0.5 flex-shrink-0" />
              <p className="text-xs text-[#230307]/80 leading-relaxed">{limitationNote}</p>
            </motion.div>
          )}

          {/* Suggestions - Red gradient buttons */}
          {!isUser && suggestions && suggestions.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {suggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => onSuggestionClick?.(suggestion.value)}
                  className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-[#230307]/30 rounded-full shadow-md hover:bg-gradient-to-r hover:from-[#230307] hover:to-[#3D0A0F] hover:text-white hover:border-[#230307] transition-all text-sm font-medium text-[#230307] active:scale-95"
                >
                  <Sparkles className="w-4 h-4" />
                  {suggestion.label}
                </button>
              ))}
            </div>
          )}

          {/* Calculation - Highlighted box */}
          {!isUser && calculation && (
            <div className="mt-3 p-4 bg-gradient-to-br from-[#230307]/15 to-[#3D0A0F]/15 border-2 border-[#230307]/30 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Calculator className="w-5 h-5 text-[#230307]" />
                <span className="font-bold text-[#230307] text-sm">Ilustračný výpočet</span>
              </div>
              <p className="text-sm text-[#1a1a1a] mb-2">{calculation.description}</p>
              <div className="bg-white/80 px-3 py-2 rounded-lg border border-[#230307]/20">
                <p className="text-lg font-bold text-[#230307]">{calculation.result}</p>
              </div>
              {calculation.formula && (
                <p className="text-xs text-[#666] mt-2 italic">Vzorec: {calculation.formula}</p>
              )}
            </div>
          )}

          {/* Interactive Question */}
          {!isUser && interactiveQuestion && onInteractiveSubmit && (
            <InteractiveQuestion question={interactiveQuestion} onSubmit={onInteractiveSubmit} />
          )}
        </div>
      </div>

      {/* Citation Modal */}
      <Dialog open={!!selectedSource} onOpenChange={(open) => !open && setSelectedSource(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[#230307]">
              <BookOpen className="w-5 h-5" />
              <span>
                {selectedSource?.title || "Investovanie do ETF"}
                {selectedSource?.page && ` • Strana ${selectedSource.page}`}
              </span>
            </DialogTitle>
            <DialogDescription className="text-sm text-[#666] mt-1">
              Presný text citácie z e-booku
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <div className="bg-[#230307]/5 border border-[#230307]/20 rounded-lg p-4">
              <p className="text-sm text-[#1a1a1a] leading-relaxed whitespace-pre-wrap">
                {selectedSource?.fullText || selectedSource?.snippet || "Citácia nie je k dispozícii."}
              </p>
            </div>
            <p className="text-xs text-[#666] mt-3 italic">
              Presný text z e-booku "Investovanie do ETF"
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
