'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

type AdDialogProps = {
  isOpen: boolean;
  onClose: (adWatched: boolean) => void;
};

const AD_DURATION = 5; // seconds

export function AdDialog({ isOpen, onClose }: AdDialogProps) {
  const [countdown, setCountdown] = useState(AD_DURATION);

  useEffect(() => {
    if (!isOpen) {
      setCountdown(AD_DURATION); // Reset countdown when dialog is closed
      return;
    }

    if (countdown <= 0) {
      return;
    }

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [isOpen, countdown]);

  const canClose = countdown <= 0;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose(false)}>
      <DialogContent className="sm:max-w-[425px]" onPointerDownOutside={(e) => e.preventDefault()} hideCloseButton>
        <DialogHeader>
          <DialogTitle className="text-center text-muted-foreground">Advertisement</DialogTitle>
        </DialogHeader>
        <div className="flex h-60 w-full items-center justify-center rounded-md bg-muted text-center">
          <p className="text-lg font-semibold text-muted-foreground">Your ad content here</p>
        </div>
        <DialogFooter className="sm:justify-center">
          <Button
            type="button"
            onClick={() => onClose(true)}
            disabled={!canClose}
          >
            {canClose ? 'Claim Reward' : `Claim Reward in ${countdown}...`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
