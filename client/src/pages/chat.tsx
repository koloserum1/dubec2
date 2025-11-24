import { useState, useEffect } from "react";
import { useLocation, useSearch } from "wouter";
import { Layout } from "@/components/layout";
import { Sidebar } from "@/components/chat/sidebar";
import { ChatInterface } from "@/components/chat/chat-interface";
import { PdfViewer } from "@/components/pdf-viewer";
import { ChatMode, ChatIntent, UserLevel } from "@/lib/mock-api";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export default function ChatPage() {
  const [location] = useLocation();
  const search = useSearch();
  
  // Extract level from query params
  const getInitialLevel = (): UserLevel => {
    const params = new URLSearchParams(search);
    const level = params.get("level");
    if (level === "investor") return "investor";
    if (level === "otazka") return "otazka";
    return "zaciatocnik";
  };

  const [mode, setMode] = useState<ChatMode>("chat");
  const [intent, setIntent] = useState<ChatIntent>("question");
  const [userLevel, setUserLevel] = useState<UserLevel>(getInitialLevel);
  const [isPdfOpen, setIsPdfOpen] = useState(false);

  // Update state if URL changes
  useEffect(() => {
    setUserLevel(getInitialLevel());
  }, [search]);

  // Auto-set intent based on mode for simpler UX
  useEffect(() => {
    if (mode === 'course') {
      setIntent('teach');
    } else {
      setIntent('question');
    }
  }, [mode]);

  const handleOpenPdf = () => {
    setIsPdfOpen(true);
  };

  return (
    <Layout>
      {/* Desktop Sidebar */}
      <div className="hidden md:block h-screen sticky top-0">
        <Sidebar
          className="h-full"
          mode={mode}
          setMode={setMode}
          onOpenPdf={handleOpenPdf}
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
              onOpenPdf={() => {
                handleOpenPdf();
                // Close sheet logic would go here if we had access to the sheet state control,
                // but for now the modal will open over it which is fine.
              }}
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

      {/* PDF Viewer Modal */}
      <PdfViewer 
        isOpen={isPdfOpen} 
        onClose={() => setIsPdfOpen(false)} 
        title="Investovanie do ETF.pdf" 
      />
    </Layout>
  );
}
