import { Button } from "@/components/ui/button";
import { ChatMode } from "@/lib/mock-api";
import { GraduationCap, MessageSquare, FileText } from "lucide-react";

interface SidebarProps {
  mode: ChatMode;
  setMode: (m: ChatMode) => void;
  onOpenPdf: () => void;
  className?: string;
}

export function Sidebar({
  mode,
  setMode,
  onOpenPdf,
  className
}: SidebarProps) {
  return (
    <aside className={`w-full md:w-64 bg-gradient-to-b from-white to-[#FAFAFA] border-r border-[#E5E5E5] flex flex-col ${className}`}>
      {/* Header - Red gradient */}
      <div className="p-4 bg-gradient-to-r from-[#230307] to-[#3D0A0F] mb-2">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <img 
              src="/avatar.png" 
              alt="Dubec ETF Mentor" 
              className="w-12 h-12 rounded-full object-cover ring-2 ring-white/30 shadow-lg"
            />
            <div className="flex flex-col">
              <span className="font-bold text-white text-sm truncate">Dubec ETF Mentor</span>
              <span className="text-xs text-white/80">Úroveň: Investor</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
        <div className="px-3 py-2 text-xs font-bold text-[#230307] uppercase tracking-wider mt-2 mb-2">Základné</div>
        
        <button
          onClick={() => setMode("chat")}
          className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition-all ${
            mode === "chat" 
              ? "bg-gradient-to-r from-[#230307] to-[#3D0A0F] text-white shadow-md font-semibold" 
              : "hover:bg-[#230307]/10 text-[#1a1a1a] font-medium"
          }`}
        >
          <MessageSquare className={`w-5 h-5 ${mode === "chat" ? "text-white" : "text-[#230307]"}`} />
          <span>Chat</span>
        </button>

        <button
          onClick={() => setMode("course")}
          className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition-all ${
            mode === "course" 
              ? "bg-gradient-to-r from-[#230307] to-[#3D0A0F] text-white shadow-md font-semibold" 
              : "hover:bg-[#230307]/10 text-[#1a1a1a] font-medium"
          }`}
        >
          <GraduationCap className={`w-5 h-5 ${mode === "course" ? "text-white" : "text-[#230307]"}`} />
          <span>Nauč ma</span>
        </button>

        <div className="px-3 py-2 text-xs font-bold text-[#230307] uppercase tracking-wider mt-4 mb-2">Zdroje</div>
        
        <button 
          onClick={onOpenPdf}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm hover:bg-[#230307]/10 transition-all text-[#1a1a1a] group font-medium"
        >
          <FileText className="w-5 h-5 text-[#230307] group-hover:text-[#3D0A0F]" />
          <span className="truncate">Investovanie do ETF.pdf</span>
        </button>
      </div>
    </aside>
  );
}
