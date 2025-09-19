import { Logo } from '@/components/logo';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center p-4 bg-background">
       <div className="absolute top-8 z-10">
            <Logo />
        </div>
      <div className="w-full max-w-sm z-10">
        {children}
      </div>
    </div>
  );
}
