'use client';

import { REWARD_OBJECTS } from '@/lib/data';
import { Header } from '@/components/common/header';
import { ObjectCard } from '@/components/rewards/object-card';
import { RewardSuggestions } from '@/components/rewards/reward-suggestions';

export default function RewardsPage() {
  return (
    <>
      <Header
        title="Rewards"
        description="Use your points to reveal delightful objects."
      />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
        <RewardSuggestions />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {REWARD_OBJECTS.map((object) => (
            <ObjectCard key={object.id} object={object} />
          ))}
        </div>
      </main>
    </>
  );
}
