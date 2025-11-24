import { useLocation } from "wouter";
import { UserLevel } from "@/lib/mock-api";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { GraduationCap, TrendingUp, HelpCircle, ArrowRight } from "lucide-react";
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
      desc: "Chcem sa naučiť základy a začať investovať.",
      icon: GraduationCap
    },
    {
      id: "investor",
      title: "Investor",
      desc: "Už investujem, ale chcem si doladiť stratégiu.",
      icon: TrendingUp
    },
    {
      id: "otazka",
      title: "Mám len otázku",
      desc: "Konkrétny dotaz bez omáčok okolo.",
      icon: HelpCircle
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 font-sans text-foreground relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-secondary rounded-full blur-3xl pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full flex flex-col items-center text-center z-10"
      >
        <div className="w-24 h-24 rounded-full bg-white shadow-xl p-1 mb-8 border border-border/50">
           <img src={avatarUrl} alt="Mentor Avatar" className="w-full h-full object-cover rounded-full" />
        </div>

        <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4 tracking-tight">
          Dubec ETF Mentor
        </h1>
        <p className="text-lg text-muted-foreground mb-12 max-w-lg leading-relaxed">
          Tvoj osobný sprievodca svetom pasívneho investovania. <br className="hidden md:block"/>
          Aby sme začali, povedz mi, ako sa cítiš?
        </p>

        <div className="grid md:grid-cols-3 gap-4 w-full">
          {levels.map((level, index) => (
            <motion.button
              key={level.id}
              onClick={() => handleSelect(level.id)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index + 0.3 }}
              className="group relative flex flex-col items-center p-6 bg-white border border-border rounded-2xl shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 text-left md:text-center h-full"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                <level.icon className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                {level.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-snug mb-4">
                {level.desc}
              </p>
              <div className="mt-auto opacity-0 group-hover:opacity-100 transition-opacity text-primary text-xs font-medium flex items-center gap-1">
                Vybrať <ArrowRight className="w-3 h-3" />
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
