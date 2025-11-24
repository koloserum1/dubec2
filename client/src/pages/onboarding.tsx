import { useLocation } from "wouter";
import { UserLevel } from "@/lib/mock-api";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { GraduationCap, TrendingUp, HelpCircle, ArrowRight, BookOpen } from "lucide-react";
import avatarUrl from "@assets/generated_images/minimalist_professional_avatar_for_a_financial_mentor_chatbot.png";

export default function Onboarding() {
  const [, setLocation] = useLocation();

  const handleSelect = (level: UserLevel) => {
    setLocation(`/chat?level=${level}`);
  };

  const levels: { id: UserLevel; title: string; desc: string; icon: any }[] = [
    {
      id: "zaciatocnik",
      title: "Začiatočník",
      desc: "Chcem sa naučiť základy.",
      icon: GraduationCap
    },
    {
      id: "investor",
      title: "Investor",
      desc: "Už investujem, chcem stratégiu.",
      icon: TrendingUp
    },
    {
      id: "otazka",
      title: "Mám otázku",
      desc: "Konkrétny dotaz.",
      icon: HelpCircle
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 font-sans text-foreground">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl w-full flex flex-col items-center"
      >
        {/* Notion Cover-like feel */}
        <div className="w-20 h-20 mb-6 text-6xl flex items-center justify-center">
           👋
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-[#37352F] mb-6 tracking-tight text-center">
          Vitaj v Dubec ETF Mentor
        </h1>
        
        <div className="bg-[#F7F7F5] px-4 py-3 rounded text-sm text-[#37352F] mb-12 max-w-lg text-center border border-[#E1E1E0]">
          <span className="font-medium">💡 Poznámka:</span> Som AI vyškolená na e-booku "Investovanie do ETF".
        </div>

        <div className="grid md:grid-cols-3 gap-4 w-full max-w-2xl">
          {levels.map((level, index) => (
            <motion.button
              key={level.id}
              onClick={() => handleSelect(level.id)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index + 0.2 }}
              className="group flex flex-col p-4 bg-white border border-[#E1E1E0] rounded-lg hover:bg-[#F7F7F5] transition-all text-left shadow-sm hover:shadow-md"
            >
              <div className="flex items-center gap-3 mb-3">
                 <div className="w-8 h-8 rounded bg-white border border-[#E1E1E0] flex items-center justify-center text-[#37352F] shadow-sm">
                   <level.icon className="w-4 h-4" />
                 </div>
                 <span className="font-semibold text-[#37352F]">{level.title}</span>
              </div>
              
              <p className="text-sm text-[#9B9A97] mb-4 leading-snug">
                {level.desc}
              </p>
              
              <div className="mt-auto pt-2 border-t border-[#E1E1E0]/50 w-full flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs text-[#9B9A97]">Vybrať</span>
                <ArrowRight className="w-3 h-3 text-[#37352F]" />
              </div>
            </motion.button>
          ))}
        </div>
        
        <div className="mt-12 flex items-center gap-2 text-xs text-[#9B9A97] opacity-60 hover:opacity-100 transition-opacity cursor-default">
          <BookOpen className="w-3 h-3" />
          <span>Powered by Dubec Academy</span>
        </div>
      </motion.div>
    </div>
  );
}
