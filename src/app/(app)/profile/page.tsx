'use client';

import { Header } from '@/components/common/header';
import { PointsDisplay } from '@/components/dashboard/points-display';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useUserStore } from '@/store/use-user-store';
import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ThemeToggle } from '@/components/theme-toggle';

export default function ProfilePage() {
  const { user, logout } = useUserStore();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const handleLogout = () => {
    logout();
    router.push('/login');
  };
  
  const userInitial = user?.email ? user.email.charAt(0).toUpperCase() : '?';

  return (
    <>
      <Header
        title="My Profile"
        description="Manage your account and view your progress."
      />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
        <Card className="mx-auto w-full max-w-lg">
          <CardHeader className="items-center text-center">
            <Avatar className="mb-4 h-24 w-24">
              <AvatarFallback className="text-4xl">{isClient ? userInitial : ''}</AvatarFallback>
            </Avatar>
            <CardTitle className="font-headline text-3xl">{isClient ? user?.email : '...'}</CardTitle>
            <CardDescription>Daily Delights Enthusiast</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="flex items-center justify-center space-x-4 rounded-md border p-4">
              <div className="flex-1 space-y-1 text-center">
                <p className="text-sm font-medium leading-none">Current Points</p>
                <PointsDisplay className="justify-center text-2xl" />
              </div>
            </div>
             <div className="flex items-center justify-between rounded-md border p-4">
               <div className="space-y-1">
                 <p className="text-sm font-medium leading-none">Appearance</p>
                 <p className="text-xs text-muted-foreground">Switch between light and dark mode.</p>
               </div>
               <ThemeToggle />
             </div>
            <Button variant="outline" className="w-full" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
