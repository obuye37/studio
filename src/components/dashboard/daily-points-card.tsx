'use client';

import { useState, useEffect } from 'react';
import { Gift } from 'lucide-react';
import { differenceInCalendarDays } from 'date-fns';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useUserStore } from '@/store/use-user-store';
import { useToast } from '@/hooks/use-toast';
import { AdDialog } from './ad-dialog';

const DAILY_POINTS = 100;
const LAST_CLAIMED_KEY = 'zilla_network_last_claimed';

export function DailyPointsCard() {
  const { addPoints } = useUserStore();
  const { toast } = useToast();
  const [canClaim, setCanClaim] = useState(false);
  const [isAdOpen, setIsAdOpen] = useState(false);

  useEffect(() => {
    const lastClaimed = localStorage.getItem(LAST_CLAIMED_KEY);
    if (!lastClaimed || differenceInCalendarDays(new Date(), new Date(lastClaimed)) >= 1) {
      setCanClaim(true);
    }
  }, []);

  const handleClaim = () => {
    if (canClaim) {
      setIsAdOpen(true);
    }
  };

  const handleAdClose = (adWatched: boolean) => {
    setIsAdOpen(false);
    if (adWatched && canClaim) {
      addPoints(DAILY_POINTS);
      localStorage.setItem(LAST_CLAIMED_KEY, new Date().toISOString());
      setCanClaim(false);
      toast({
        title: 'Points Claimed!',
        description: `You've received ${DAILY_POINTS} points. Come back tomorrow for more!`,
      });
    }
  };

  return (
    <>
      <AdDialog isOpen={isAdOpen} onClose={handleAdClose} />
      <Card className="bg-gradient-to-br from-primary/20 to-card">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Your Daily Bonus</CardTitle>
          <CardDescription>
            {canClaim
              ? "Don't forget to claim your daily points!"
              : "You've already claimed your points for today. See you tomorrow!"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-primary/50 bg-primary/5 p-8 text-center">
            <div className="rounded-full bg-primary p-4">
              <Gift className="h-10 w-10 text-primary-foreground" />
            </div>
            <p className="text-4xl font-bold text-primary">{DAILY_POINTS.toLocaleString()}</p>
            <p className="text-muted-foreground">Points await you!</p>
            <Button onClick={handleClaim} disabled={!canClaim} size="lg" className="w-full max-w-xs bg-accent text-accent-foreground hover:bg-accent/90">
              {canClaim ? 'Claim Now' : 'Claimed Today'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
