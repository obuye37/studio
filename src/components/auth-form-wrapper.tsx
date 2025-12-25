import { AppLogo } from '@/components/common/app-logo';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type AuthFormWrapperProps = {
  children: React.ReactNode;
  title: string;
  description: string;
};

export function AuthFormWrapper({ children, title, description }: AuthFormWrapperProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="mx-auto w-full max-w-sm">
        <AppLogo className="mb-6 justify-start" />
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </CardHeader>
          <CardContent>{children}</CardContent>
        </Card>
      </div>
    </main>
  );
}
