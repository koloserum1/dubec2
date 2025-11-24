import { Button } from "@/components/ui/button";
import { ChatMode } from "@/lib/mock-api";
import { GraduationCap, MessageSquare, BookOpen, FileText } from "lucide-react";

interface SidebarProps {
  mode: ChatMode;
  setMode: (m: ChatMode) => void;
  className?: string;
}

export function Sidebar({
  mode,
  setMode,
  className
}: SidebarProps) {
  return (
    <aside className={`w-full md:w-64 bg-[#F7F7F5] border-r border-[#E1E1E0] flex flex-col font-sans text-[#37352F] ${className}`}>
      {/* Header - Notion Style */}
      <div className="p-4 hover:bg-[#EFEFEE] transition-colors cursor-pointer mb-2">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-[#E1E1E0] rounded flex items-center justify-center text-xs font-bold text-[#37352F]">D</div>
          <span className="font-medium text-sm truncate">Dubec ETF Mentor</span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-2 space-y-0.5">
        <div className="px-2 py-1 text-xs font-semibold text-[#9B9A97] mt-2 mb-1">ZÁKLADNÉ</div>
        
        <button
          onClick={() => setMode("chat")}
          className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-sm text-sm transition-colors ${
            mode === "chat" ? "bg-[#EFEFEE] font-medium" : "hover:bg-[#EFEFEE] text-[#37352F]"
          }`}
        >
          <MessageSquare className="w-4 h-4 text-[#9B9A97]" />
          <span>Chat</span>
        </button>

        <button
          onClick={() => setMode("course")}
          className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-sm text-sm transition-colors ${
            mode === "course" ? "bg-[#EFEFEE] font-medium" : "hover:bg-[#EFEFEE] text-[#37352F]"
          }`}
        >
          <GraduationCap className="w-4 h-4 text-[#9B9A97]" />
          <span>Nauč ma</span>
        </button>

        <div className="px-2 py-1 text-xs font-semibold text-[#9B9A97] mt-6 mb-1">ZDROJE</div>
        
        <div className="w-full flex items-center gap-2 px-2 py-1.5 rounded-sm text-sm hover:bg-[#EFEFEE] cursor-default text-[#37352F]">
          <BookOpen className="w-4 h-4 text-[#9B9A97]" />
          <span className="truncate">Investovanie do ETF</span>
        </div>
        <div className="w-full flex items-center gap-2 px-2 py-1.5 rounded-sm text-sm hover:bg-[#EFEFEE] cursor-default text-[#37352F]">
          <FileText className="w-4 h-4 text-[#9B9A97]" />
          <span className="truncate">Slovník pojmov</span>
        </div>
      </div>
    </aside>
  );
}
