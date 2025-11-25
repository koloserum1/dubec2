import { useLocation } from "wouter";
import { UserLevel } from "@/lib/mock-api";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { GraduationCap, TrendingUp, HelpCircle, ArrowRight } from "lucide-react";

export default function Onboarding() {
  const [, setLocation] = useLocation();

  const handleSelect = (level: UserLevel) => {
    setLocation(`/chat?level=${level}`);
  };

  const levels: { id: UserLevel; title: string; desc: string; icon: any; number: string }[] = [
    {
      id: "zaciatocnik",
      title: "Začiatočník",
      desc: "Chcem sa naučiť základy investovania.",
      icon: GraduationCap,
      number: "1"
    },
    {
      id: "investor",
      title: "Investor",
      desc: "Už investujem, chcem stratégiu.",
      icon: TrendingUp,
      number: "2"
    },
    {
      id: "otazka",
      title: "Mám otázku",
      desc: "Konkrétny dotaz o ETF.",
      icon: HelpCircle,
      number: "3"
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background - Same red gradient for all devices */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#230307] via-[#3D0A0F] to-[#1A0205]" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6 md:p-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md flex flex-col items-center"
        >
          {/* Avatar - Larger on mobile */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="w-32 h-32 md:w-28 md:h-28 mb-8 md:mb-6 flex items-center justify-center relative z-10"
          >
            <img 
              src="/avatar.png" 
              alt="Dubec ETF Mentor" 
              className="w-full h-full rounded-full object-cover shadow-2xl ring-4 ring-white/20"
            />
          </motion.div>

          {/* Title - Bold, white, large */}
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4 md:mb-6 tracking-tight text-center leading-tight drop-shadow-lg"
            style={{ fontFamily: 'serif' }}
          >
            Vitaj v<br />
            <span className="text-white/90">Dubec ETF Mentor</span>
          </motion.h1>
          
          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-white/80 text-sm md:text-base mb-10 md:mb-12 text-center max-w-sm leading-relaxed"
          >
            AI sprievodca založený na e-booku<br />
            <span className="font-semibold">"Investovanie do ETF"</span>
          </motion.p>

          {/* Level Cards - Vertical stack on mobile */}
          <div className="w-full space-y-4 md:space-y-3 mb-8">
            {levels.map((level, index) => (
              <motion.button
                key={level.id}
                onClick={() => handleSelect(level.id)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                className="group w-full flex items-center gap-4 p-5 md:p-4 bg-white/95 backdrop-blur-sm rounded-xl hover:bg-white transition-all text-left shadow-lg hover:shadow-xl border border-white/20 active:scale-[0.98]"
              >
                {/* Large Number - Like in the book */}
                <div className="flex-shrink-0 w-16 h-16 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-[#230307] to-[#3D0A0F] flex items-center justify-center shadow-md">
                  <span className="text-white text-3xl md:text-2xl font-bold" style={{ fontFamily: 'serif' }}>
                    {level.number}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <level.icon className="w-5 h-5 text-[#230307] flex-shrink-0" />
                    <span className="font-bold text-[#1a1a1a] text-lg md:text-base">
                      {level.title}
                    </span>
                  </div>
                  <p className="text-sm text-[#666] leading-snug">
                    {level.desc}
                  </p>
                </div>

                {/* Arrow */}
                <ArrowRight className="w-5 h-5 text-[#230307] flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.button>
            ))}
          </div>
          
          {/* Footer - Dubec Academy */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex items-center gap-2 text-white/70 text-xs md:text-sm"
          >
            <span className="font-medium">DUBEC ACADEMY</span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
