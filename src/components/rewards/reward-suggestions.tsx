'use client';

import { useEffect, useState, useTransition } from 'react';
import { WandSparkles } from 'lucide-react';
import { suggestRewardsBasedOnPastBehavior } from '@/ai/flows/suggest-rewards-based-on-past-behavior';
import { useUserStore } from '@/store/use-user-store';
import { REWARD_OBJECTS } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export function RewardSuggestions() {
  const { user } = useUserStore();
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();

  const getSuggestions = () => {
    startTransition(async () => {
      if (!user) return;

      const purchasedItems = Object.entries(user.ownedObjects)
        .filter(([, data]) => data.revealed > 0)
        .map(([id]) => REWARD_OBJECTS.find(obj => obj.id === id)?.name)
        .filter(Boolean) as string[];

      const availableRewards = Object.entries(user.ownedObjects)
        .filter(([, data]) => data.revealed === 0)
        .map(([id]) => REWARD_OBJECTS.find(obj => obj.id === id)?.name)
        .filter(Boolean) as string[];

        // Don't call AI if there's nothing to suggest
        if (availableRewards.length === 0) {
            setSuggestions([]);
            return;
        }

      try {
        const result = await suggestRewardsBasedOnPastBehavior({
          pastPurchases: purchasedItems.length > 0 ? purchasedItems : ['nothing yet'],
          availableRewards,
        });
        setSuggestions(result.suggestions);
      } catch (error) {
        console.error('AI suggestion failed:', error);
        setSuggestions([]);
      }
    });
  };

  useEffect(() => {
    // Initial fetch
    getSuggestions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.ownedObjects]);


  if (isPending) {
    return (
        <Alert>
            <WandSparkles className="h-4 w-4" />
            <AlertTitle>Thinking...</AlertTitle>
            <AlertDescription>
                <Skeleton className="h-4 w-3/4" />
            </AlertDescription>
        </Alert>
    )
  }

  if (suggestions.length === 0) {
    return null; // Don't show if no suggestions
  }

  return (
    <Alert className="border-accent">
      <WandSparkles className="h-4 w-4 text-accent" />
      <AlertTitle className="font-headline text-accent">AI Suggestions</AlertTitle>
      <AlertDescription>
        Based on your collection, you might like these next:{' '}
        <span className="font-semibold">{suggestions.join(', ')}</span>.
      </AlertDescription>
      <Button variant="link" size="sm" onClick={getSuggestions} className="mt-2 p-0 h-auto text-accent">Refresh suggestions</Button>
    </Alert>
  );
}
