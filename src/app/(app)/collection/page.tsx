'use client';

import { useMemo } from 'react';
import { Header } from '@/components/common/header';
import { ObjectCard } from '@/components/rewards/object-card';
import { useUserStore } from '@/store/use-user-store';
import { REWARD_OBJECTS } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Archive } from 'lucide-react';
import Link from 'next/link';

export default function CollectionPage() {
  const { user } = useUserStore();

  const ownedObjects = useMemo(() => {
    if (!user) return [];
    return REWARD_OBJECTS.filter(
      (object) => user.ownedObjects[object.id]?.revealed === 100
    );
  }, [user]);

  return (
    <>
      <Header
        title="My Collection"
        description="A gallery of all the delightful objects you have revealed."
      />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
        {ownedObjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {ownedObjects.map((object) => (
              <ObjectCard key={object.id} object={object} />
            ))}
          </div>
        ) : (
          <Alert>
            <Archive className="h-4 w-4" />
            <AlertTitle>Your Collection is Empty</AlertTitle>
            <AlertDescription>
              You haven&apos;t revealed any objects yet. Visit the{' '}
              <Link href="/rewards" className="font-medium text-primary underline">
                Rewards
              </Link>{' '}
              page to start your collection!
            </AlertDescription>
          </Alert>
        )}
      </main>
    </>
  );
}
