'use client';

import { DailyPointsCard } from '@/components/dashboard/daily-points-card';
import { useUserStore } from '@/store/use-user-store';
import { Header } from '@/components/common/header';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const user = useUserStore((state) => state.user);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const userName = isClient ? user?.email.split('@')[0] : '...';

  return (
    <>
      <Header
        title="Dashboard"
        description={`Welcome back, ${userName}!`}
      />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
            <DailyPointsCard />
        </div>
      </main>
    </>
  );
}
