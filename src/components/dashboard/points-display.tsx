'use client';

import * as React from 'react';
import { useUserStore } from '@/store/use-user-store';
import { Coins } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

export function PointsDisplay({ className }: { className?: string }) {
  const user = useUserStore((state) => state.user);
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient || !user) {
    return (
      <div className={cn('flex items-center gap-2', className)}>
        <Skeleton className="h-6 w-6 rounded-full" />
        <Skeleton className="h-6 w-16" />
      </div>
    );
  }

  return (
    <div className={cn('flex items-center gap-2 text-lg font-semibold', 'font-headline', className)}>
      <Coins className="h-6 w-6 text-primary" />
      <span>{user.points.toLocaleString()}</span>
    </div>
  );
}
