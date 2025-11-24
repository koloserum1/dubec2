import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ChatIntent, ChatMode, UserLevel } from "@/lib/mock-api";
import { GraduationCap, MessageSquare, Settings2 } from "lucide-react";

interface SidebarProps {
  mode: ChatMode;
  setMode: (m: ChatMode) => void;
  intent: ChatIntent;
  setIntent: (i: ChatIntent) => void;
  userLevel: UserLevel;
  setUserLevel: (l: UserLevel) => void;
  className?: string;
}

export function Sidebar({
  mode,
  setMode,
  intent,
  setIntent,
  userLevel,
  setUserLevel,
  className
}: SidebarProps) {
  return (
    <aside className={`w-full md:w-80 bg-secondary/30 border-r border-border p-6 flex flex-col gap-8 ${className}`}>
      <div>
        <h2 className="font-heading font-bold text-lg flex items-center gap-2 text-primary mb-1">
          <Settings2 className="w-5 h-5" />
          Nastavenia Mentora
        </h2>
        <p className="text-xs text-muted-foreground">Prispôsob si štýl odpovedí</p>
      </div>

      {/* Mode Selection */}
      <div className="space-y-3">
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Režim</Label>
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant={mode === "chat" ? "default" : "outline"}
            onClick={() => setMode("chat")}
            className="justify-start h-auto py-3 px-4"
          >
            <MessageSquare className="w-4 h-4 mr-2" />
            <div className="text-left">
              <div className="font-medium text-sm">Chat</div>
            </div>
          </Button>
          <Button
            variant={mode === "course" ? "default" : "outline"}
            onClick={() => setMode("course")}
            className="justify-start h-auto py-3 px-4"
          >
            <GraduationCap className="w-4 h-4 mr-2" />
            <div className="text-left">
              <div className="font-medium text-sm">Kurz</div>
            </div>
          </Button>
        </div>
      </div>

      <Separator className="bg-border/50" />

      {/* User Level */}
      <div className="space-y-3">
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tvoja úroveň</Label>
        <RadioGroup value={userLevel} onValueChange={(v) => setUserLevel(v as UserLevel)} className="gap-3">
          <div className="flex items-center space-x-2 bg-white border border-border rounded-lg p-3 hover:border-primary/50 transition-colors">
            <RadioGroupItem value="zaciatocnik" id="r1" />
            <Label htmlFor="r1" className="flex-1 cursor-pointer font-normal">Začiatočník</Label>
          </div>
          <div className="flex items-center space-x-2 bg-white border border-border rounded-lg p-3 hover:border-primary/50 transition-colors">
            <RadioGroupItem value="investor" id="r2" />
            <Label htmlFor="r2" className="flex-1 cursor-pointer font-normal">Investor</Label>
          </div>
          <div className="flex items-center space-x-2 bg-white border border-border rounded-lg p-3 hover:border-primary/50 transition-colors">
            <RadioGroupItem value="otazka" id="r3" />
            <Label htmlFor="r3" className="flex-1 cursor-pointer font-normal">Mám len otázku</Label>
          </div>
        </RadioGroup>
      </div>

      <Separator className="bg-border/50" />

      {/* Intent */}
      <div className="space-y-3">
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Zámer</Label>
        <Select value={intent} onValueChange={(v) => setIntent(v as ChatIntent)}>
          <SelectTrigger className="bg-white">
            <SelectValue placeholder="Vyber zámer" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="question">Chcem odpoveď</SelectItem>
            <SelectItem value="teach">Chcem sa niečo naučiť</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </aside>
  );
}
