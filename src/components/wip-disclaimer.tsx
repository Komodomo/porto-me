"use client";

import { useEffect, useState } from "react";
import { Construction } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "porto-wip-disclaimer-seen";

export function WipDisclaimer() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const seen = sessionStorage.getItem(STORAGE_KEY);
      if (!seen) {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }
  }, []);

  const handleClose = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // ignore storage errors
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleClose()}>
      <DialogContent className="sm:max-w-md rounded-2xl">
        <DialogHeader className="space-y-3 text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-700 dark:text-amber-400 w-fit">
            <Construction className="w-3.5 h-3.5" />
            <span>Work in Progress</span>
          </div>
          <DialogTitle className="text-xl">
            Heads up before you explore
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed">
            This portfolio is still a work in progress and not 100% finished yet.
            Some projects, certificates, and sections are still being updated—feel
            free to look around anyway!
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="pt-2">
          <Button onClick={handleClose} className="w-full sm:w-auto">
            Got it, let&apos;s explore
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
