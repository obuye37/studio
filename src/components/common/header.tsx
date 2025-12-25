import { SidebarTrigger } from '@/components/ui/sidebar';

type HeaderProps = {
  title: string;
  description?: string;
  children?: React.ReactNode;
};

export function Header({ title, description, children }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <div>
          <h1 className="font-headline text-xl font-bold">{title}</h1>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
      </div>
      <div className="flex items-center gap-4">{children}</div>
    </header>
  );
}
