'use client';

import Image from 'next/image';
import { Sparkles, Minus, Plus } from 'lucide-react';
import { useUserStore } from '@/store/use-user-store';
import type { RewardObject } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';

type ObjectCardProps = {
  object: RewardObject;
};

const SPEND_AMOUNT = 10;

export function ObjectCard({ object }: ObjectCardProps) {
  const { user, spendPoints } = useUserStore();
  const { toast } = useToast();
  const revealProgress = user?.ownedObjects[object.id]?.revealed ?? 0;

  const handleSpendPoints = () => {
    if (!user || user.points < SPEND_AMOUNT) {
      toast({
        variant: 'destructive',
        title: 'Not enough points',
        description: `You need at least ${SPEND_AMOUNT} points to contribute.`,
      });
      return;
    }
    const success = spendPoints(object.id, SPEND_AMOUNT);
    if (success) {
      toast({
        title: 'Points Spent!',
        description: `You spent ${SPEND_AMOUNT} points on revealing the ${object.name}.`,
      });
    }
  };

  const isRevealed = revealProgress >= 100;

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <CardHeader>
        <CardTitle className="font-headline flex items-center justify-between">
          <span>{object.name}</span>
          {isRevealed && <Sparkles className="h-5 w-5 text-primary" />}
        </CardTitle>
        <CardDescription>{object.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="relative aspect-video w-full overflow-hidden rounded-md border">
          <Image
            src={object.imageId}
            alt={`A placeholder for ${object.name}`}
            width={600}
            height={400}
            className="h-full w-full object-cover blur-md"
            data-ai-hint={object.imageHint}
          />
          <div
            className="absolute inset-0 transition-all duration-500"
            style={{
              clipPath: `inset(${100 - revealProgress}% 0 0 0)`,
            }}
          >
            <Image
              src={object.imageId}
              alt={object.name}
              width={600}
              height={400}
              className="h-full w-full object-cover"
              data-ai-hint={object.imageHint}
            />
          </div>
           {!isRevealed && (
             <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
           )}
        </div>
        <div className="mt-4 space-y-2">
          <Progress value={revealProgress} className="h-2" />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Progress</span>
            <span>{Math.floor(revealProgress)}%</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={handleSpendPoints}
          disabled={isRevealed || !user || user.points < SPEND_AMOUNT}
          className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
        >
          {isRevealed ? (
            'Fully Revealed!'
          ) : (
            <>
              <Plus className="mr-2 h-4 w-4" />
              Spend {SPEND_AMOUNT} Points
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
