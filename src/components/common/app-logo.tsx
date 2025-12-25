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
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="32" height="32" rx="6" fill="#301934" />
        <path
          d="M21.0625 5H11.5V11.3333L21.0625 11.3333V15.5H15.6875V27H25V20.6667L15.6875 20.6667V15.5H21.0625V5Z"
          fill="#FFD700"
        />
        <path
          d="M10.9375 27H20.5V20.6667L10.9375 20.6667V16.5H16.3125V5H7V11.3333L16.3125 11.3333V16.5H10.9375V27Z"
          fill="#FFFFFF"
        />
      </svg>

      <h1 className="text-foreground">Zilla Network</h1>
    </div>
  );
}
