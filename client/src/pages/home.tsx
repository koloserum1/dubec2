import { useState } from "react";
import { Layout } from "@/components/layout";
import { Sidebar } from "@/components/chat/sidebar";
import { ChatInterface } from "@/components/chat/chat-interface";
import { ChatMode, ChatIntent, UserLevel } from "@/lib/mock-api";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [mode, setMode] = useState<ChatMode>("chat");
  const [intent, setIntent] = useState<ChatIntent>("question");
  const [userLevel, setUserLevel] = useState<UserLevel>("zaciatocnik");

  return (
    <Layout>
      {/* Desktop Sidebar */}
      <div className="hidden md:block h-screen sticky top-0">
        <Sidebar
          className="h-full"
          mode={mode}
          setMode={setMode}
          intent={intent}
          setIntent={setIntent}
          userLevel={userLevel}
          setUserLevel={setUserLevel}
        />
      </div>

      {/* Mobile Sidebar Trigger */}
      <div className="md:hidden absolute top-4 left-4 z-50">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="rounded-full shadow-md bg-white/90 backdrop-blur-sm border-border/50">
              <Menu className="w-5 h-5 text-primary" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-80">
            <Sidebar
              className="h-full border-none"
              mode={mode}
              setMode={setMode}
              intent={intent}
              setIntent={setIntent}
              userLevel={userLevel}
              setUserLevel={setUserLevel}
            />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Chat Area */}
      <ChatInterface
        mode={mode}
        intent={intent}
        userLevel={userLevel}
      />
    </Layout>
  );
}
