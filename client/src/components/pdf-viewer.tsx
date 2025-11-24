import { X, Download, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog";
import { motion } from "framer-motion";

interface PdfViewerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export function PdfViewer({ isOpen, onClose, title }: PdfViewerProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-5xl w-[95vw] h-[90vh] p-0 gap-0 bg-[#323639] border-none shadow-2xl overflow-hidden flex flex-col">
        {/* PDF Toolbar (Chrome-like) */}
        <div className="h-14 bg-[#323639] flex items-center justify-between px-4 shadow-md z-10">
          <div className="flex items-center gap-4 text-white/90">
            <span className="font-medium text-sm truncate max-w-[200px] md:max-w-md">{title}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center bg-[#464a4d] rounded-md overflow-hidden h-8 border border-[#5f6366]">
               <Button variant="ghost" size="icon" className="h-full w-9 hover:bg-white/10 text-white/80">
                  <ZoomOut className="w-4 h-4" />
               </Button>
               <div className="px-2 text-xs text-white/90 font-mono">100%</div>
               <Button variant="ghost" size="icon" className="h-full w-9 hover:bg-white/10 text-white/80">
                  <ZoomIn className="w-4 h-4" />
               </Button>
            </div>
            
            <div className="w-px h-6 bg-white/20 mx-2 hidden md:block" />
            
            <Button variant="ghost" size="icon" className="text-white/80 hover:bg-white/10 hover:text-white">
               <Download className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose} className="text-white/80 hover:bg-white/10 hover:text-white">
               <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* PDF Content Area */}
        <div className="flex-1 bg-[#525659] overflow-y-auto p-4 md:p-8 flex justify-center scrollbar-hide">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white w-full max-w-[800px] min-h-[1100px] shadow-lg relative flex flex-col"
          >
             {/* Mock PDF Page Content */}
             <div className="p-12 md:p-16 flex-1 flex flex-col text-[#37352F]">
                <div className="w-full h-8 bg-primary/10 mb-12 rounded-sm" />
                
                <h1 className="text-4xl font-bold mb-8 text-center text-primary">Investovanie do ETF</h1>
                <h2 className="text-xl text-center text-muted-foreground mb-16">Dubec Academy</h2>
                
                <div className="space-y-6 text-justify leading-relaxed opacity-80">
                   <div className="h-4 bg-gray-200 w-full rounded" />
                   <div className="h-4 bg-gray-200 w-full rounded" />
                   <div className="h-4 bg-gray-200 w-[90%] rounded" />
                   <div className="h-4 bg-gray-200 w-full rounded" />
                   <div className="h-20" /> {/* Spacer */}
                   <h3 className="text-2xl font-bold mb-4">Úvod</h3>
                   <div className="h-4 bg-gray-200 w-full rounded" />
                   <div className="h-4 bg-gray-200 w-full rounded" />
                   <div className="h-4 bg-gray-200 w-[95%] rounded" />
                   <div className="h-4 bg-gray-200 w-full rounded" />
                   <div className="h-4 bg-gray-200 w-[80%] rounded" />
                </div>

                <div className="mt-auto pt-12 flex justify-between text-xs text-gray-400 border-t">
                   <span>Dubec Academy</span>
                   <span>Strana 1 / 45</span>
                </div>
             </div>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
