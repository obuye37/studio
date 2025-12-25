import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AppLogo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'flex items-center justify-center gap-2 text-2xl font-bold text-primary',
        'font-headline',
        className
      )}
    >
      <Sparkles className="h-6 w-6" />
      <h1 className="text-foreground">Daily Delights</h1>
    </div>
  );
}
