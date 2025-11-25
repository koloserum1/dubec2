import { X, Download, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogClose, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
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
        {/* Hidden accessibility labels */}
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>PDF viewer pre e-book Investovanie do ETF</DialogDescription>
        </DialogHeader>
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
        <div className="flex-1 bg-[#525659] overflow-hidden flex justify-center">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full h-full"
          >
            <iframe
              src="/investovanie-do-etf.pdf"
              className="w-full h-full border-none"
              title={title}
            />
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
